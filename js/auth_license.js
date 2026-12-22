/**
 * js/auth_license.js
 * 기기 식별 코드 생성, PRO 리딤 코드 검증, 원격 라이선스 동기화 및 오프라인 번들 내보내기
 */
(function (root) {
    const _B32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
    // XOR 난독화된 시크릿 및 마스크 솔트
    const _SC_ENC = [157, 225, 147, 231, 152, 250, 158, 251, 146, 248];
    const _MS_ENC = [226, 227, 158, 154, 245, 231, 235, 249, 225, 245, 252, 158, 154];
    const _decBytes = arr => arr.map(b => String.fromCharCode(b ^ 0xAA)).join('');

    // 비보안 컨텍스트(file://, http://)에서도 동일하게 작동하는 순수 JS SHA-256 폴백
    const _pureSha256 = ascii => {
        const rightRotate = (v, a) => (v >>> a) | (v << (32 - a));
        const mathPow = Math.pow, maxWord = mathPow(2, 32);
        let i, j, result = '';
        const words = [], asciiBitLength = ascii.length * 8;
        let hash = [
            0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
            0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
        ];
        const k = [
            0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
            0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
            0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
            0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
            0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
            0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
            0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
            0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
        ];
        ascii += '\x80';
        while (ascii.length % 64 - 56) ascii += '\x00';
        for (i = 0; i < ascii.length; i++) {
            j = ascii.charCodeAt(i);
            if (j >> 8) return new Uint8Array(32);
            words[i >> 2] |= j << ((3 - i) % 4) * 8;
        }
        words[words.length] = ((asciiBitLength / maxWord) | 0);
        words[words.length] = (asciiBitLength);
        for (j = 0; j < words.length;) {
            const w = words.slice(j, j += 16);
            const oldHash = hash.slice(0);
            for (i = 0; i < 64; i++) {
                const i2 = i + j;
                const w15 = w[i - 15], w2 = w[i - 2];
                const a = hash[0], e = hash[4];
                const temp1 = hash[7]
                    + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
                    + ((e & hash[5]) ^ ((~e) & hash[6]))
                    + k[i]
                    + (w[i] = (i < 16) ? w[i] : (
                        w[i - 16]
                        + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
                        + w[i - 7]
                        + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
                    ) | 0);
                const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
                    + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
                hash = [(temp1 + temp2) | 0].concat(hash);
                hash[4] = (hash[4] + temp1) | 0;
                hash.pop();
            }
            for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
        }
        const out = new Uint8Array(32);
        for (i = 0; i < 8; i++) {
            out[i * 4] = (hash[i] >>> 24) & 0xff;
            out[i * 4 + 1] = (hash[i] >>> 16) & 0xff;
            out[i * 4 + 2] = (hash[i] >>> 8) & 0xff;
            out[i * 4 + 3] = hash[i] & 0xff;
        }
        return out;
    };

    const _sha256Bytes = async ascii => {
        try {
            if (typeof crypto !== 'undefined' && crypto.subtle && typeof crypto.subtle.digest === 'function') {
                const data = new TextEncoder().encode(ascii);
                const hashBuffer = await crypto.subtle.digest('SHA-256', data);
                return new Uint8Array(hashBuffer);
            }
        } catch (e) {}
        return _pureSha256(ascii);
    };

    const _DEVICE_KEY = 'HI_DEVICE_ID_V27';
    const _getDeviceCode = () => {
        try {
            // 1. 이미 활성화된 PRO 라이선스가 있는 경우 해당 기기번호를 최우선 유지 (기존 활성 사용자 보호)
            const savedLic = JSON.parse(localStorage.getItem('HI_PRO_LICENSE_V2') || 'null');
            if (savedLic && savedLic.code && typeof savedLic.code === 'string') {
                const parts = savedLic.code.split('-');
                if (parts.length >= 2 && /^[0-9A-Z]{5}$/.test(parts[1]) && !parts[1].startsWith('VIP')) {
                    localStorage.setItem(_DEVICE_KEY, parts[1]);
                    return parts[1];
                }
            }
            // 2. 이미 발급되어 저장된 V27 기기번호가 있으면 재사용
            const saved = (localStorage.getItem(_DEVICE_KEY) || '').trim().toUpperCase();
            if (/^[0-9A-Z]{5}$/.test(saved) && !saved.startsWith('VIP')) return saved;
        } catch (e) {}

        // 3. 순수 하드웨어 스펙 기반 100% 결정적(Deterministic) 고유 지문 생성 (브라우저 변경/난수 무관)
        let glRenderer = '';
        try {
            const cnv = document.createElement('canvas');
            const gl = cnv.getContext('webgl') || cnv.getContext('experimental-webgl');
            if (gl) {
                const dbg = gl.getExtension('WEBGL_debug_renderer_info');
                glRenderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : String(gl.getParameter(gl.RENDERER) || '');
            }
        } catch (e) {}

        // 화면 회전(가로/세로 모드)에 영향받지 않도록 짧은 축과 긴 축으로 정규화
        let scrDim = '';
        try {
            if (typeof screen !== 'undefined') {
                const sw = Math.min(screen.width || 0, screen.height || 0);
                const sh = Math.max(screen.width || 0, screen.height || 0);
                scrDim = `${sw}x${sh}x${screen.colorDepth || 24}`;
            }
        } catch (e) {}

        const dpr = typeof window !== 'undefined' ? (window.devicePixelRatio || 1).toFixed(2) : '1.00';
        const navHw = typeof navigator !== 'undefined' ? [
            navigator.platform || '',
            navigator.hardwareConcurrency || 4,
            navigator.maxTouchPoints || 0
        ].join('|') : '';

        // 캔버스 2D 서브픽셀/GPU 렌더링 핑거프린트
        let canvasFp = '';
        try {
            const c2 = document.createElement('canvas');
            c2.width = 160; c2.height = 30;
            const ctx = c2.getContext('2d');
            if (ctx) {
                ctx.textBaseline = 'top';
                ctx.font = '14px Arial, sans-serif';
                ctx.fillStyle = '#ff7f00';
                ctx.fillRect(0, 0, 80, 20);
                ctx.fillStyle = '#12b886';
                ctx.fillText('HIC-2027', 10, 4);
                canvasFp = c2.toDataURL();
            }
        } catch (e) {}

        const hwRaw = [scrDim, dpr, navHw, glRenderer, canvasFp].join('||');
        const hwHash = _pureSha256('HIC27_HW_' + hwRaw);

        // 난수(Random)를 완전 배제하고 5자리 모두 하드웨어 해시로부터 추출
        let code = '';
        for (let i = 0; i < 5; i++) {
            code += _B32[hwHash[i] & 31];
        }
        if (code.startsWith('VIP')) code = 'V1P' + code.slice(3);

        try { localStorage.setItem(_DEVICE_KEY, code); } catch (e) {}
        return code;
    };

    const _REVOKED_KEY = 'HI_REVOKED_CODES_V23';

    const _isCodeRevoked = rawCode => {
        try {
            const list = JSON.parse(localStorage.getItem(_REVOKED_KEY) || '[]');
            return Array.isArray(list) && list.includes(rawCode);
        } catch (e) {
            return false;
        }
    };

    
    const _generateDeviceCode = (appPrefix, dev) => {
        const prefix = appPrefix || 'HEAT';
        const devCode = (dev || _getDeviceCode()).toUpperCase();
        const secretCore = _decBytes(_SC_ENC);
        const maskSalt = _decBytes(_MS_ENC);
        const saltInput = maskSalt + prefix + devCode;
        const mask = _pureSha256(saltInput);
        let g23 = "";
        for (let i = 0; i < 10; i++) {
            const idx = _B32.indexOf(secretCore.charAt(i)) ^ (mask[i] & 31);
            g23 += _B32.charAt(idx);
        }
        return `${prefix}-${devCode}-${g23.slice(0, 5)}-${g23.slice(5, 10)}`;
    };

    const _verifyCodeDetailSync = rawCode => {
        if (!rawCode || !/^([A-Z0-9]{3,5})-[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}$/.test(rawCode)) {
            return { ok: false, reason: 'FORMAT' };
        }
        const parts = rawCode.split('-');
        const prefix = parts[0];
        const g1 = parts[1];
        const g23 = parts[2] + parts[3];
        const devCode = _getDeviceCode();

        // 앱 식별자 검증: 본 입열량 계산기에서는 'HEAT' (표준) 및 'HI40' (레거시 호환)만 수용
        if (prefix !== 'HEAT' && prefix !== 'HI40') {
            return { ok: false, reason: 'APP_MISMATCH', prefix, codeDevice: g1, currentDevice: devCode };
        }

        try {
            const secretCore = _decBytes(_SC_ENC);
            const maskSalt = _decBytes(_MS_ENC);

            // HI40은 레거시 호환 (maskSalt + g1), HEAT는 신규 표준 (maskSalt + 'HEAT' + g1)
            const saltInput = (prefix === 'HI40') ? (maskSalt + g1) : (maskSalt + 'HEAT' + g1);
            const mask = _pureSha256(saltInput);
            for (let i = 0; i < 10; i++) {
                const expectedIdx = _B32.indexOf(secretCore[i]) ^ (mask[i] & 31);
                if (_B32[expectedIdx] !== g23[i]) return { ok: false, reason: 'SIGNATURE' };
            }
            if (g1 !== devCode && !g1.startsWith('VIP')) {
                return { ok: false, reason: 'DEVICE_MISMATCH', codeDevice: g1, currentDevice: devCode };
            }
            if (_isCodeRevoked(rawCode)) {
                return { ok: false, reason: 'REVOKED', codeDevice: g1, currentDevice: devCode };
            }
            return { ok: true, reason: 'OK', prefix, codeDevice: g1, currentDevice: devCode };
        } catch (e) {
            return { ok: false, reason: 'ERROR' };
        }
    };

    const _DEV_PRO_HASH = '9220ee1266ca98a0088339bc5bfb03c2209264a44c31e44a5e22a056dd380c04';
    const _isDevProCode = code => {
        try {
            const c = String(code || '').trim().toUpperCase();
            if (!c) return false;
            const bytes = _pureSha256(c);
            let hex = '';
            for (let i = 0; i < bytes.length; i++) hex += ('0' + bytes[i].toString(16)).slice(-2);
            return hex === _DEV_PRO_HASH;
        } catch (e) { return false; }
    };

    const _verifyCodeDetail = async rawCode => {
        if (_isDevProCode(rawCode)) return { ok: true, reason: 'DEV', prefix: 'HEAT', codeDevice: _getDeviceCode(), currentDevice: _getDeviceCode() };
        return _verifyCodeDetailSync(rawCode);
    };

    const _verifyCodeInternal = async rawCode => {
        const res = _verifyCodeDetailSync(rawCode);
        return res.ok;
    };

    const _checkProSynchronous = () => {
        try {
            const raw = localStorage.getItem('HI_PRO_LICENSE_V2');
            if (!raw) return false;
            const parsed = JSON.parse(raw);
            if (!parsed || !parsed.code) return false;
            if (_isDevProCode(parsed.code)) return true;
            const res = _verifyCodeDetailSync(parsed.code);
            return Boolean(res && res.ok === true);
        } catch (e) {
            return false;
        }
    };
    let _proVerifiedState = _checkProSynchronous();

    const methods = {
        get isPro() { return Boolean(_proVerifiedState); },
        set isPro(_val) { /* 외부 콘솔에서의 강제 할당(MainController.isPro = true) 무시 */ },
        _isDevProCode: function(code) { return _isDevProCode(code); },
    getDeviceCode: function() {
        return _getDeviceCode();
    },

    
    applyByEmail: async function() {
        const emailInp = document.getElementById('emailApplyInput');
        const statusEl = document.getElementById('emailApplyStatus');
        const nameInp = document.getElementById('proRegName');
        const btn = document.getElementById('btnApplyEmail');
        const email = (emailInp ? emailInp.value : '').trim();
        const name = (nameInp && nameInp.value ? nameInp.value : '').trim();
        const dev = _getDeviceCode();

        if (!name) {
            if (statusEl) {
                statusEl.innerHTML = `
                    <div style="background:#fff5f5; border:1.5px solid #ff8787; border-radius:8px; padding:10px 12px; color:#c92a2a; font-weight:800; font-size:12px;">
                        ${this.t('err_name_required')}
                    </div>
                `;
            }
            if (nameInp) nameInp.focus();
            return;
        }

        if (!email || !email.includes('@')) {
            if (statusEl) {
                statusEl.innerHTML = `
                    <div style="background:#fff5f5; border:1.5px solid #ff8787; border-radius:8px; padding:10px 12px; color:#c92a2a; font-weight:800; font-size:12px;">
                        ${this.t('err_email_invalid')}
                    </div>
                `;
            }
            if (emailInp) emailInp.focus();
            return;
        }

        // 1. 서버 시트 기록 확인 후 코드 입력 (미기록 방지)
        const instantCode = _generateDeviceCode('HEAT', dev);
        const codeInp = document.getElementById('proRegCode');

        // 버튼 상태 변경 (중복 클릭 방지)
        if (btn) {
            btn.disabled = true;
            btn.style.opacity = '0.7';
            btn.innerHTML = this.t('status_sending');
        }

        // 2. 실시간 발송 진행 상황 안내 박스 즉시 출력
        if (statusEl) {
            statusEl.innerHTML = `
                <div style="background:#e7f5ff; border:1.5px solid #339af0; border-radius:10px; padding:12px 14px; box-shadow:0 2px 8px rgba(51,154,240,0.15);">
                    <div style="font-size:13px; font-weight:900; color:#1864ab; margin-bottom:6px; display:flex; align-items:center; gap:8px;">
                        <span style="display:inline-block; font-size:16px;">⏳</span> ${this.t('status_processing_title')}
                    </div>
                    <div style="font-size:12px; color:#343a40; line-height:1.6;">
                        ${this.t('status_sending_mail', { email: email })}<br>
                        <div style="margin-top:6px; color:#e03131; font-size:11.5px; font-weight:800; background:#fff5f5; padding:4px 8px; border-radius:6px; border:1px solid #ffc9c9;">
                            ${this.t('step1_spam_notice')}
                        </div>
                    </div>
                </div>
            `;
        }

        const apiUrl = (localStorage.getItem('PRO_ADMIN_GAS_URL') || localStorage.getItem(this.LICENSE_API_URL_KEY) || this.DEFAULT_LICENSE_API_URL || '').trim();
        if (!apiUrl) {
            if (btn) {
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.innerHTML = this.t('step1_btn_get');
            }
            if (statusEl) {
                statusEl.innerHTML = `
                    <div style="background:#fff5f5; border:1.5px solid #ff8787; border-radius:8px; padding:10px 12px; color:#c92a2a; font-weight:800; font-size:12px; line-height:1.55;">
                        ${this.t('err_sheet_log_failed')}
                    </div>
                `;
            }
            return;
        }

        const cleanUrl = apiUrl.split('?')[0].trim();
        const sep = cleanUrl.includes('?') ? '&' : '?';
        let geoCountry = '';
        try {
            const cachedCc = (localStorage.getItem('ISK_GEO_COUNTRY') || '').trim().toUpperCase();
            if (/^[A-Z]{2}$/.test(cachedCc)) geoCountry = cachedCc;
            else {
                const ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
                const tid = ac ? setTimeout(() => ac.abort(), 1500) : null;
                const gr = await fetch('https://stats.iskorea.org/geo', { cache: 'no-store', signal: ac ? ac.signal : undefined });
                if (tid) clearTimeout(tid);
                if (gr && gr.ok) {
                    const gd = await gr.json();
                    const cc = String((gd && gd.country) || '').trim().toUpperCase();
                    if (/^[A-Z]{2}$/.test(cc)) { geoCountry = cc; try { localStorage.setItem('ISK_GEO_COUNTRY', cc); } catch (e) {} }
                }
            }
        } catch (e) {}
        if (!geoCountry) {
            try {
                const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
                if (tz === 'Asia/Seoul') geoCountry = 'KR';
                else if (tz === 'Asia/Tokyo') geoCountry = 'JP';
                else if ((navigator.language || '').includes('-')) geoCountry = navigator.language.split('-')[1].toUpperCase().slice(0, 2);
            } catch (e) {}
        }
        const reqUrl = `${cleanUrl}${sep}action=emailApply&email=${encodeURIComponent(email)}&dev=${encodeURIComponent(dev)}&name=${encodeURIComponent(name)}&app=HEAT&country=${encodeURIComponent(geoCountry)}&t=${Date.now()}`;

        let isCompleted = false;
        const markSuccess = (emailSent, serverCode) => {
            if (isCompleted) return;
            isCompleted = true;
            const finalCode = serverCode || instantCode;
            if (codeInp) codeInp.value = finalCode;
            if (btn) {
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.innerHTML = this.t('btn_resend');
            }
            if (statusEl) {
                statusEl.innerHTML = `
                    <div style="background:#ebfbee; border:1.5px solid #38d9a9; border-radius:10px; padding:12px 14px; box-shadow:0 2px 8px rgba(56,217,169,0.15);">
                        <div style="font-size:13px; font-weight:900; color:#0ca678; margin-bottom:6px; display:flex; align-items:center; gap:6px;">
                            <span>🎉</span> <strong>${this.t('status_sent_title', { email: email })}</strong>
                        </div>
                        <div style="font-size:12px; color:#212529; line-height:1.6;">
                            ${this.t('status_sent_line1', { code: finalCode })}<br>
                            ${this.t('status_sent_line2')}<br>
                            <div style="margin-top:8px; background:#fff9db; border:1.5px solid #fcc419; border-radius:6px; padding:6px 10px; font-size:11.5px; color:#d9480f; font-weight:800;">
                                ${this.t('status_sent_spam')}
                            </div>
                        </div>
                    </div>
                `;
            }
        };

        const markTimeoutOrError = () => {
            if (isCompleted) return;
            isCompleted = true;
            if (btn) {
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.innerHTML = this.t('step1_btn_get');
            }
            if (statusEl) {
                statusEl.innerHTML = `
                    <div style="background:#fff5f5; border:1.5px solid #ff8787; border-radius:10px; padding:12px 14px; margin-top:6px;">
                        <div style="font-size:12px; font-weight:800; color:#c92a2a; line-height:1.6;">
                            ${this.t('err_sheet_log_failed')}
                        </div>
                    </div>
                `;
            }
        };

        // 12초 타임아웃 타이머 설정
        const timer = setTimeout(markTimeoutOrError, 12000);

        try {
            const res = await fetch(reqUrl, { method: 'GET', cache: 'no-store' });
            const data = await res.json();
            clearTimeout(timer);
            if (data && (data.ok || data.success)) {
                markSuccess(data.emailSent, data.code);
            } else {
                markTimeoutOrError();
            }
        } catch(err) {
            // JSONP Fallback
            const cbName = 'email_cb_' + Date.now();
            const s = document.createElement('script');
            window[cbName] = (data) => {
                clearTimeout(timer);
                if (s.parentNode) s.parentNode.removeChild(s);
                delete window[cbName];
                if (data && (data.ok || data.success)) {
                    markSuccess(data.emailSent, data.code);
                } else {
                    markTimeoutOrError();
                }
            };
            s.onerror = () => {
                clearTimeout(timer);
                if (s.parentNode) s.parentNode.removeChild(s);
                delete window[cbName];
                markTimeoutOrError();
            };
            s.src = reqUrl + '&callback=' + cbName;
            document.body.appendChild(s);
        }
    },

    copyMyDeviceCode: function(openKakao = false) {
        const devCode = _getDeviceCode();
        const nameEl = document.getElementById('proRegName');
        const userTxt = nameEl && nameEl.value ? nameEl.value.trim() : '';
        const userPart = userTxt ? (this.t('msg_kakao_user_prefix') + userTxt) : '';
        const copyTxt = openKakao
            ? this.t('msg_kakao_copy_template', { user: userPart, dev: devCode })
            : devCode;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(copyTxt).catch(() => {});
        }
        try {
            const STORAGE_KEY = 'PRO_ADMIN_APP_LIST_V27';
            let list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            if (!Array.isArray(list)) list = [];
            const nowStr = new Date().toLocaleString('ko-KR', { month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit' });
            if (!list.some(r => r.dev === devCode)) {
                list.unshift({
                    dev: devCode,
                    name: userTxt || '카톡 신청자',
                    app: 'HEAT',
                    status: 'PENDING',
                    code: '',
                    time: nowStr,
                    ts: Date.now()
                });
                localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
            }
        } catch(e) {}
        if (openKakao) {
            alert(this.t('alert_kakao_copied', { dev: devCode }));
            window.open('https://pf.kakao.com/_hALxeX', '_blank');
        } else {
            alert(this.t('alert_dev_id_copied', { dev: devCode }));
        }
    },    switchToFreeModeForTesting: async function() {
        localStorage.removeItem(this.LICENSE_KEY);
        _proVerifiedState = false;
        if (typeof document !== 'undefined' && document.body) {
            document.body.classList.add('is-free-mode');
        }
        const badge = document.getElementById('proBadge');
        if (badge) {
            badge.innerText = 'Free';
            badge.style.backgroundColor = '';
            badge.style.color = '';
        }
        if (typeof HeaderKit !== 'undefined') {
            HeaderKit.setProStatus(false, 'Free', 'free');
        }
        await this.checkProStatus();
        this.renderLicenseBoxInSettings();
        if (typeof PresetManager !== 'undefined') PresetManager.updateCounts();
        const msgEl = document.getElementById('proAuthMessage');
        if (msgEl) {
            msgEl.style.color = '#e03131';
            msgEl.innerText = '🔄 [테스트 모드] PRO 인증이 해제되어 FREE(무료) 모드로 전환되었습니다.';
        }
        const codeInput = document.getElementById('proRegCode');
        if (codeInput) codeInput.value = '';
        alert('🔄 FREE(무료) 모드로 성공적으로 전환되었습니다.\n프리 버전의 기능 제한 및 블러 처리를 테스트하실 수 있습니다.\n(언제든 정식 리딤 코드를 다시 입력하면 PRO로 복구됩니다.)');
    },

    verifyRedeemCode: async function() {
        const nameInput = document.getElementById('proRegName');
        const codeInput = document.getElementById('proRegCode');
        const msgEl = document.getElementById('proAuthMessage');
        const holderName = (nameInput && nameInput.value ? nameInput.value : "").trim();
        const rawCode = (codeInput ? codeInput.value : "").trim().toUpperCase();
        const devCode = _getDeviceCode();

        // 🧪 [관리자 비공개 테스트] PRO -> FREE 원클릭 전환 비밀 코드 (일반 사용자 비노출)
        if (rawCode === 'FREEADMINTEST' || rawCode === 'FREE-ADMIN-TEST' || rawCode === 'ISKFREE723233') {
            await this.switchToFreeModeForTesting();
            return;
        }

        const isDevMaster = _isDevProCode(rawCode);
        const effName = holderName || (isDevMaster ? 'Developer' : '');
        if (!effName) {
            msgEl.style.color = '#e03131';
            msgEl.innerText = this.t('err_reg_name_req', { dev: devCode });
            if (nameInput) nameInput.focus();
            return;
        }

        if (!isDevMaster && !/^([A-Z0-9]{3,5})-[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}$/.test(rawCode)) {
            msgEl.style.color = '#e03131';
            msgEl.innerText = this.t('err_reg_code_fmt', { dev: devCode });
            return;
        }

        try {
            const detail = await _verifyCodeDetail(rawCode);
            if (detail.ok) {
                const prevLic = JSON.parse(localStorage.getItem(this.LICENSE_KEY) || 'null');
                const keepApproved = Boolean(
                    isDevMaster ||
                    (detail.codeDevice && String(detail.codeDevice).startsWith('VIP')) ||
                    (prevLic && prevLic.code === rawCode && prevLic.serverApproved === true)
                );
                localStorage.setItem(this.LICENSE_KEY, JSON.stringify({
                    name: effName,
                    code: rawCode,
                    device: devCode,
                    serverApproved: keepApproved
                }));
                if (isDevMaster && codeInput) codeInput.value = '';
                msgEl.style.color = '#12b886';
                msgEl.innerText = this.t('msg_pro_verified', {
                    holder: effName ? `${effName} / ` : '',
                    dev: devCode
                });
                _proVerifiedState = true;
                await this.checkProStatus();
                this.renderLicenseBoxInSettings();
                if(typeof PresetManager !== 'undefined') PresetManager.updateCounts();
                if (navigator.onLine !== false) {
                    this.syncRemoteLicenseStatus();
                }
            } else if (detail.reason === 'APP_MISMATCH') {
                msgEl.style.color = '#e03131';
                msgEl.innerText = this.t('err_app_mismatch', { prefix: detail.prefix || 'UNKNOWN' });
            } else if (detail.reason === 'DEVICE_MISMATCH') {
                msgEl.style.color = '#e03131';
                msgEl.innerText = this.t('err_pro_dev_mismatch', {
                    codeDev: detail.codeDevice,
                    curDev: detail.currentDevice
                });
            } else {
                msgEl.style.color = '#e03131';
                msgEl.innerText = this.t('err_pro_invalid');
            }
        } catch(e) {
            msgEl.style.color = '#e03131';
            msgEl.innerText = this.t('err_pro_exception');
        }
    },

    checkProStatus: async function() {
        const badge = document.getElementById('proBadge');
        this._welderPoolCache = null;
        if (typeof DataStore !== 'undefined') {
            DataStore._wpsCache = null;
            DataStore._welderCache = null;
        }
        try {
            const saved = JSON.parse(localStorage.getItem(this.LICENSE_KEY));
            if (saved && saved.code) {
                const detail = await _verifyCodeDetail(saved.code);
                if (detail.ok) {
                    _proVerifiedState = true;
                    if (typeof document !== 'undefined' && document.body) {
                        document.body.classList.remove('is-free-mode');
                    }
                    if (badge) {
                        badge.innerText = 'Pro';
                        badge.style.backgroundColor = '';
                        badge.style.color = '';
                    }
                    if (typeof HeaderKit !== 'undefined') {
                        HeaderKit.setProStatus(true, 'Pro', 'pro');
                    }
                    if (typeof this.onProStatusChanged === 'function') this.onProStatusChanged(true);
                    return;
                }
            }
        } catch (e) {}
        _proVerifiedState = false;
        if (typeof document !== 'undefined' && document.body) {
            document.body.classList.add('is-free-mode');
        }
        if (badge) {
            badge.innerText = 'Free';
            badge.style.backgroundColor = '';
            badge.style.color = '';
        }
        if (typeof HeaderKit !== 'undefined') {
            HeaderKit.setProStatus(false, 'Free', 'free');
        }
        if (typeof this.onProStatusChanged === 'function') this.onProStatusChanged(false);
    },

    syncRemoteLicenseStatus: async function() {
        try {
            if (navigator.onLine === false) return;
            const apiUrl = (localStorage.getItem('PRO_ADMIN_GAS_URL') || localStorage.getItem(this.LICENSE_API_URL_KEY) || this.DEFAULT_LICENSE_API_URL || '').trim();
            if (!apiUrl) return;
            const saved = JSON.parse(localStorage.getItem(this.LICENSE_KEY) || 'null');
            let revList = [];
            try { revList = JSON.parse(localStorage.getItem(_REVOKED_KEY) || '[]'); } catch (e) {}
            const hasRevoked = Array.isArray(revList) && revList.length > 0;
            const hasLocal = Boolean((saved && saved.code) || hasRevoked);
            const missKey = 'ISK_REMOTE_MISS_HSC';
            if (!hasLocal) {
                try {
                    const lastMiss = Number(localStorage.getItem(missKey) || 0);
                    if (lastMiss && (Date.now() - lastMiss) < 30 * 60 * 1000) return;
                } catch (e) {}
            }
            const devCode = _getDeviceCode();
            if (!devCode) return;
            const curCode = (saved && saved.code) ? saved.code : (hasRevoked ? (revList[revList.length - 1] || '') : '');
            if (curCode && _isDevProCode(curCode)) return;
            let geoCc = '';
            try { geoCc = (localStorage.getItem('ISK_GEO_COUNTRY') || '').trim().toUpperCase(); } catch (e) {}
            if (!/^[A-Z]{2}$/.test(geoCc)) {
                try {
                    const gr = await fetch('https://stats.iskorea.org/geo', { cache: 'no-store' });
                    if (gr && gr.ok) {
                        const gd = await gr.json();
                        const cc = String((gd && gd.country) || '').trim().toUpperCase();
                        if (/^[A-Z]{2}$/.test(cc)) { geoCc = cc; try { localStorage.setItem('ISK_GEO_COUNTRY', cc); } catch (e) {} }
                    }
                } catch (e) {}
            }
            const url = `${apiUrl}${apiUrl.includes('?') ? '&' : '?'}action=check&dev=${encodeURIComponent(devCode)}&code=${encodeURIComponent(curCode)}&app=HEAT&country=${encodeURIComponent(geoCc)}`;
            const res = await fetch(url, { method: 'GET', cache: 'no-store' });
            if (!res.ok) return;
            const data = await res.json();
            if (!data || !data.status) return;

            if (data.status === 'APPROVED') {
                try { localStorage.removeItem(missKey); } catch (e) {}
                const permCode = data.permanentCode || curCode || _generateDeviceCode('HEAT', devCode);
                try {
                    const filtered = Array.isArray(revList)
                        ? revList.filter(c => c !== curCode && c !== permCode)
                        : [];
                    localStorage.setItem(_REVOKED_KEY, JSON.stringify(filtered));
                } catch (e) {}
                const permDetail = await _verifyCodeDetail(permCode);
                if (permDetail.ok) {
                    localStorage.setItem(this.LICENSE_KEY, JSON.stringify({
                        name: (saved && saved.name) || localStorage.getItem(_REVOKED_KEY + '_NAME') || devCode,
                        code: permCode,
                        initialCode: (saved && (saved.initialCode || saved.code)) || permCode,
                        device: devCode,
                        serverApproved: true
                    }));
                    await this.checkProStatus();
                    this.renderLicenseBoxInSettings();
                }
            } else if (data.status === 'NOT_FOUND') {
                try { localStorage.setItem(missKey, String(Date.now())); } catch (e) {}
            } else if (data.status === 'REVOKED') {
                if (saved && saved.name) try { localStorage.setItem(_REVOKED_KEY + '_NAME', saved.name); } catch (e) {}
                const revArr = Array.isArray(revList) ? revList : [];
                if (saved && saved.code && !revArr.includes(saved.code)) revArr.push(saved.code);
                if (saved && saved.initialCode && !revArr.includes(saved.initialCode)) revArr.push(saved.initialCode);
                localStorage.setItem(_REVOKED_KEY, JSON.stringify(revArr));
                localStorage.removeItem(this.LICENSE_KEY);
                await this.checkProStatus();
                this.renderLicenseBoxInSettings();
            }
        } catch (e) {}
    },

    isApprovedForOfflineBundle: function() {
        try {
            const saved = JSON.parse(localStorage.getItem(this.LICENSE_KEY) || 'null');
            if (!saved || !saved.code || !_proVerifiedState) return false;
            if (_isDevProCode(saved.code)) return true;
            const parts = String(saved.code).toUpperCase().split('-');
            if (parts.length >= 2 && parts[1].startsWith('VIP')) return true;
            return saved.serverApproved === true;
        } catch (e) {
            return false;
        }
    },

    exportOfflineSingleHtmlBundle: async function() {
        if (!this.isApprovedForOfflineBundle()) {
            alert(this.t('msg_offline_bundle_locked').replace(/<br\s*\/?>/gi, '\n'));
            return;
        }
        const btn = document.getElementById('btnExportOfflineHtml');
        const origHtml = btn ? btn.innerHTML : '';
        if (btn) {
            btn.disabled = true;
            btn.style.opacity = '0.7';
            btn.innerHTML = this.t('msg_offline_bundle_working');
        }
        try {
            // 1. 스냅샷 수집 (HI_* / ISK_* 키)
            const snapshot = {};
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && (k.startsWith('HI_') || k.startsWith('ISK_'))) {
                    snapshot[k] = localStorage.getItem(k);
                }
            }
            if (snapshot[this.LICENSE_KEY]) {
                try {
                    const licObj = JSON.parse(snapshot[this.LICENSE_KEY]);
                    if (licObj && _isDevProCode(licObj.code)) {
                        licObj.code = _generateDeviceCode('HEAT', licObj.device || _getDeviceCode());
                        licObj.serverApproved = true;
                        snapshot[this.LICENSE_KEY] = JSON.stringify(licObj);
                    }
                } catch (e) {}
            }
            const safeSnapshotJson = JSON.stringify(snapshot).replace(/<\/script/gi, '<\\/script');
            const closeTag = '<' + '/script>';
            const bootstrapScript = `<script id="offlineBundleSnapshot">
(function(){
  try {
    if (window.location.protocol === 'file:' || window.__OFFLINE_SINGLE_BUNDLE__) {
      window.__OFFLINE_SINGLE_BUNDLE__ = true;
      var snap = ${safeSnapshotJson};
      var hasLic = !!localStorage.getItem('HI_PRO_LICENSE_V2');
      Object.keys(snap).forEach(function(k) {
        if (localStorage.getItem(k) === null || (!hasLic && (k === 'HI_PRO_LICENSE_V2' || k === 'HI_DEVICE_ID_V27'))) {
          localStorage.setItem(k, snap[k]);
        }
      });
    }
  } catch (e) {}
})();
${closeTag}`;

            let finalHtml = '';
            if (window.location.protocol === 'file:' && window.__OFFLINE_SINGLE_BUNDLE__) {
                // 이미 단일 HTML에서 실행 중인 경우 스냅샷만 최신화하여 재저장
                const cloned = document.documentElement.cloneNode(true);
                const oldSnap = cloned.querySelector('#offlineBundleSnapshot');
                if (oldSnap) oldSnap.remove();
                const head = cloned.querySelector('head');
                if (head) head.insertAdjacentHTML('afterbegin', bootstrapScript);
                finalHtml = '<!DOCTYPE html>\n' + cloned.outerHTML;
            } else if (window.location.protocol === 'file:') {
                const fileErrMap = {
                    ko: '⚠️ 로컬 파일(file://) 직접 실행 상태에서는 브라우저 보안 정책상 JS/CSS 파일을 읽어올 수 없습니다.\n배포된 웹 주소(https://...) 또는 로컬 서버(http://)에서 백업을 생성해 주세요.',
                    en: '⚠️ Due to browser security restrictions on file:// URLs, please generate the Single-File backup from the live web URL (https://...) or a local HTTP server.',
                    zh: '⚠️ 由于浏览器对 file:// 本地路径的安全限制，请通过正式网页地址 (https://...) 或本地 HTTP 服务器点击生成备份。',
                    ja: '⚠️ ブラウザの file:// セキュリティ制限により、ローカル直接起動時は生成できません。公開URL（https://...）またはHTTPサーバー上で実行してください。',
                    es: '⚠️ Por seguridad del navegador en rutas file://, genere el respaldo desde la URL web (https://...) o un servidor HTTP local.'
                };
                const curL = (localStorage.getItem('HI_LANG') || 'ko').toLowerCase().slice(0, 2);
                alert(fileErrMap[curL] || fileErrMap.en || fileErrMap.ko);
                return;
            } else {
                const resp = await fetch('index.html?t=' + Date.now(), { cache: 'no-store' });
                if (!resp.ok) throw new Error('index.html fetch failed');
                let rawHtml = await resp.text();

                const readTextSafe = async (url) => {
                    const r = await fetch(url, { cache: 'no-store' });
                    if (!r.ok) throw new Error('Fetch failed: ' + url);
                    return await r.text();
                };
                const readDataUriSafe = async (url) => {
                    try {
                        const r = await fetch(url, { cache: 'no-store' });
                        if (!r.ok) return null;
                        const blob = await r.blob();
                        return await new Promise((res) => {
                            const fr = new FileReader();
                            fr.onload = () => res(fr.result);
                            fr.onerror = () => res(null);
                            fr.readAsDataURL(blob);
                        });
                    } catch (e) { return null; }
                };

                // 2. CSS <link rel="stylesheet" href="..."> 인라인화
                const cssMatches = [...rawHtml.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi)];
                for (const m of cssMatches) {
                    const cssText = await readTextSafe(m[1]);
                    rawHtml = rawHtml.replace(m[0], () => `<style>\n${cssText}\n</style>`);
                }

                // 3. JS <script src="..."></script> 인라인화
                const jsMatches = [...rawHtml.matchAll(/<script\b[^>]*src=["']([^"']+)["'][^>]*>\s*<\/script>/gi)];
                for (const m of jsMatches) {
                    const jsText = await readTextSafe(m[1]);
                    const escapedJs = jsText.replace(/<\/script/gi, '<\\/script');
                    rawHtml = rawHtml.replace(m[0], () => `<script>\n${escapedJs}\n${closeTag}`);
                }


                // Extra locale packs (en, zh, ja, es) for offline language switching
                let extraLocalesHtml = '';
                for (const lc of ['en', 'zh', 'ja', 'es']) {
                    try {
                        const lTxt = await readTextSafe('locales/' + lc + '.js?t=' + Date.now());
                        extraLocalesHtml += '<script>\n' + lTxt.replace(/<\/script/gi, '<\\/script') + '\n<' + '/script>\n';
                    } catch (e) {}
                }
                if (extraLocalesHtml) {
                    rawHtml = rawHtml.replace(/<\/head>/i, () => extraLocalesHtml + '</head>');
                }

                // 4. 이미지 / 아이콘 Base64 인라인화
                const assetPaths = [
                    'hi-logo.png', 'hi-logo.svg',
                    'shared-header-kit/icons/app-logo.png',
                    'shared-header-kit/icons/iskorea-logo.png',
                    'shared-header-kit/icons/flag_ko.png',
                    'shared-header-kit/icons/flag_en.png',
                    'shared-header-kit/icons/flag_zh.png',
                    'shared-header-kit/icons/flag_ja.png',
                    'shared-header-kit/icons/flag_es.png'
                ];
                for (const ap of assetPaths) {
                    const dataUri = await readDataUriSafe(ap);
                    if (dataUri) {
                        const escAp = ap.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                        rawHtml = rawHtml.replace(new RegExp(`(["'])${escAp}(\\?[^"']*)?\\1`, 'g'), () => `"${dataUri}"`);
                    }
                }

                // 5. manifest 링크 제거 및 스냅샷 부트스트랩 삽입
                rawHtml = rawHtml.replace(/<link\b[^>]*rel=["']manifest["'][^>]*>/gi, '');
                rawHtml = rawHtml.replace(/<head([^>]*)>/i, (_, attrs) => `<head${attrs}>\n${bootstrapScript}`);
                finalHtml = rawHtml;
            }

            const dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, '');
            const blob = new Blob([finalHtml], { type: 'text/html;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `HeatInput_PRO_Offline_${dateTag}.html`;
            document.body.appendChild(a);
            a.click();
            setTimeout(() => {
                URL.revokeObjectURL(a.href);
                if (a.parentNode) a.parentNode.removeChild(a);
            }, 1500);
            this.showSyncToast(this.t('msg_offline_bundle_done'), 'online-sync', 5000);
        } catch (err) {
            alert('❌ Offline bundle failed: ' + (err && err.message ? err.message : err));
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.innerHTML = origHtml || this.t('btn_offline_bundle');
            }
        }
    },    renderLicenseBoxInSettings: function() {
        const statusEl = document.getElementById('currentLicenseHolder');
        if (!statusEl) return;
        const devCode = _getDeviceCode();
        const saved = JSON.parse(localStorage.getItem(this.LICENSE_KEY) || 'null');
        if (_proVerifiedState && saved && saved.code) {
            const approved = typeof this.isApprovedForOfflineBundle === 'function' ? this.isApprovedForOfflineBundle() : false;
            const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '') || (window.innerWidth <= 768 && ('ontouchstart' in window || navigator.maxTouchPoints > 0));
            const isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
            const curLang = (localStorage.getItem('HI_LANG') || 'ko').toLowerCase().slice(0, 2);
            const pwaReadyMap = {
                ko: '✅ 모바일 PWA 오프라인 실행 준비 완료',
                en: '✅ Mobile PWA Offline Ready',
                zh: '✅ 移动端 PWA 离线就绪',
                ja: '✅ モバイル PWA オフライン準備完了',
                es: '✅ PWA móvil listo sin conexión'
            };
            const actionBtnHtml = isMobile
                ? (isStandalone
                    ? `<div style="padding:7px 10px; border-radius:8px; background:#ebfbee; border:1px solid #8ce99a; color:#2b8a3e; font-size:12px; font-weight:800; text-align:center;">${pwaReadyMap[curLang] || pwaReadyMap.en || pwaReadyMap.ko}</div>`
                    : `<button type="button" onclick="HSCApp.triggerPwaInstallInline()" style="width:100%; padding:9px 10px; border-radius:8px; border:1px solid #339af0; background:#e7f5ff; color:#1864ab; font-size:12px; font-weight:800; cursor:pointer;">${this.t('btn_pwa_install_guide')}</button><div id="pwaInstallInlineGuide" style="display:none; margin-top:8px; padding:9px 11px; background:#e7f5ff; border:1px solid #74c0fc; border-radius:8px; font-size:11.5px; color:#1864ab; font-weight:700; line-height:1.5;">${this.t('pwaInstallGuideText')}</div>`)
                : `<button type="button" id="btnExportOfflineHtml" ${approved ? 'onclick="HSCApp.exportOfflineSingleHtmlBundle()"' : 'disabled'} style="width:100%; padding:9px 10px; border-radius:8px; border:none; background:${approved ? '#0ca678' : '#adb5bd'}; color:#fff; font-size:12px; font-weight:800; cursor:${approved ? 'pointer' : 'not-allowed'}; opacity:${approved ? '1' : '0.8'};">${this.t('btn_offline_bundle')}</button>`;
            statusEl.style.display = 'block';
            statusEl.style.fontWeight = '800';
            statusEl.style.color = '#12b886';
            statusEl.innerHTML = `
                <div>${this.t('status_pro_active', { dev: devCode, holder: saved.name ? `(${saved.name})` : '' })}</div>
                <div style="margin-top:10px; padding:10px 12px; background:var(--bg-soft, #f8f9fa); border:1.5px solid var(--border-light, #dee2e6); border-radius:10px; color:var(--text-primary, #212529); font-weight:500;">
                    <div style="font-size:11.5px; line-height:1.55; margin-bottom:8px;">${this.t('msg_offline_bundle_guide')}</div>
                    <div>${actionBtnHtml}</div>
                    ${(!isMobile && !approved) ? `<div style="margin-top:6px; font-size:11px; color:#d9480f; font-weight:700; line-height:1.45;">${this.t('msg_offline_bundle_locked')}</div>` : ''}
                </div>
            `;
        } else {
            statusEl.style.display = 'block';
            statusEl.style.color = 'var(--text-muted)';
            statusEl.innerText = this.t('status_free_mode', { dev: devCode });
        }
    },
    };

    root.__HSC_MODULES__ = root.__HSC_MODULES__ || {};
    root.__HSC_MODULES__.authLicense = {
        apply: function (target) {
            const descriptors = Object.getOwnPropertyDescriptors(methods);
            Object.defineProperties(target, descriptors);
        }
    };
})(typeof window !== 'undefined' ? window : globalThis);
