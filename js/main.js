/**
 * HSC - Main UI Application Controller
 */
(function (root) {
  'use strict';

  const LANG_STORAGE_KEY = 'hsc_lang_v1';
  const FREE_ALLOWED = {
    restraintLevel: ['low', 'medium'],
    structureType: ['free', 'flange'],
    steelGrade: ['carbon', 'tmcp', 'qt'],
    heatingPattern: ['line'],
    coolingMethod: ['air']
  };
  const FREE_DEFAULTS = {
    restraintLevel: 'low',
    structureType: 'free',
    steelGrade: 'carbon',
    heatingPattern: 'line',
    coolingMethod: 'air'
  };
  const PRO_SAMPLE_3D = {
    restraintLevel: 'low', structureType: 'hbeam', steelGrade: 'carbon', calcMode: 'conservative',
    thickness: 15, webThickness: 10, leverArm: 100, totalLength: 2000, memberWidth: 1000, weldPosition: 1000,
    currentDistortion: 10, weldSide: 'bottom', heatingPattern: 'line',
    toleranceStandard: 'en1090_c2', restraintFactor: 0.35, targetTemp: 600, heatWidth: 50, coolingMethod: 'air'
  };
  const PRO_SAMPLE_PRINT = {
    projectName: 'HULL-SAMPLE-01 (PRO SAMPLE)',
    blockNo: 'B-104 / Girder',
    drawingNo: 'HSC-SAMPLE-001',
    restraintLevel: 'low',
    structureType: 'free',
    steelGrade: 'carbon',
    calcMode: 'conservative',
    thickness: 20,
    totalLength: 2000,
    memberWidth: 1000,
    weldPosition: 1000,
    currentDistortion: 10.0,
    weldSide: 'bottom',
    heatingPattern: 'line',
    heatLengthMm: 1000,
    toleranceStandard: 'en1090_c2',
    restraintFactor: 0.20,
    targetTemp: 600,
    heatWidth: 50,
    coolingMethod: 'air'
  };
  function getProSampleParams(overrides) {
    const ov = (overrides && typeof overrides === 'object') ? overrides : {};
    const st = ov.structureType || 'free';
    const pat = ov.heatingPattern || 'line';
    const cool = ov.coolingMethod || 'air';
    const isBeam = ['tbar', 'hbeam', 'box', 'tubular'].includes(st);
    return {
      restraintLevel: ov.restraintLevel === 'high' ? 'high' : (ov.restraintLevel || 'low'),
      structureType: st,
      steelGrade: 'carbon',
      calcMode: 'conservative',
      thickness: 20,
      webThickness: 10,
      leverArm: isBeam ? 100 : undefined,
      totalLength: 2000,
      memberWidth: 1000,
      weldPosition: 1000,
      currentDistortion: 10,
      weldSide: 'bottom',
      heatingPattern: pat,
      veeDepth: pat === 'vee' ? 150 : 150,
      toleranceStandard: 'en1090_c2',
      restraintFactor: isBeam ? 0.35 : 0.29,
      targetTemp: 600,
      heatWidth: 50,
      coolingMethod: cool,
      travelSpeed: cool === 'trailingWater' ? 150 : undefined,
      delayTime: cool === 'trailingWater' ? 0.5 : undefined
    };
  }

  const App = {
    LICENSE_KEY: 'HI_PRO_LICENSE_V2',
    LICENSE_API_URL_KEY: 'HI_LICENSE_API_URL_V23',
    DEFAULT_LICENSE_API_URL: 'https://script.google.com/macros/s/AKfycbz7faV34mKhuxFQzeqz3Bu9mm7he3xda2radbREnxRupJo5kUhGJ64lZZromr4WX2vn/exec',
    state: {
      lang: 'ko',
      theme: 'light',
      records: [],
      lastResult: null,
      sketchMode: '2d',
      view3d: { yaw: -0.52, pitch: 0.42, zoom: 1.0 }
    },
    _sketchRafId: null,
    _saveTimer: null,
    _heatLenManual: false,
    _lastAllowed: { ...FREE_DEFAULTS },

    getDict(lang) {
      const l = lang || this.state.lang || 'ko';
      return (typeof I18N !== 'undefined' && (I18N[l] || I18N.en || I18N.ko)) || {};
    },

    t(key, vars) {
      const d = this.getDict();
      let txt = d[key] !== undefined ? String(d[key]) : key;
      if (vars && typeof vars === 'object') {
        Object.keys(vars).forEach((k) => {
          txt = txt.replace(new RegExp(`\\{${k}\\}`, 'g'), String(vars[k]));
        });
      }
      return txt;
    },

    escapeHtmlAttr(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    },

    closeModal() {
      if (root.HSCManual && typeof root.HSCManual.close === 'function') {
        root.HSCManual.close();
      } else {
        const modal = document.getElementById('subPageModal');
        if (modal) modal.classList.add('hidden');
      }
    },

    triggerPwaInstallInline() {
      const el = document.getElementById('pwaInstallInlineGuide');
      if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
    },

    openLicenseModal() {
      const modal = document.getElementById('subPageModal');
      const title = document.getElementById('subPageTitle');
      const body = document.getElementById('subPageBody');
      if (!modal || !title || !body) return;

      const devCode = typeof this.getDeviceCode === 'function' ? this.getDeviceCode() : 'HSC00';
      const prevNameEl = document.getElementById('proRegName');
      const prevCodeEl = document.getElementById('proRegCode');
      const rawPrevCode = prevCodeEl ? prevCodeEl.value : '';
      const prevNameVal = prevNameEl ? this.escapeHtmlAttr(prevNameEl.value) : '';
      const prevCodeVal = (typeof this._isDevProCode === 'function' && this._isDevProCode(rawPrevCode)) ? '' : this.escapeHtmlAttr(rawPrevCode);

      title.textContent = this.t('settings_title');
      body.innerHTML = `
        <div style="background:linear-gradient(135deg,#e11d48,#881337); padding:15px; border-radius:10px; color:#fff; font-weight:800; margin-bottom:14px;">
          <h3 style="margin:0 0 4px 0; font-size:15px;">${this.t('settings_banner_title')}</h3>
          <p style="font-size:12px; font-weight:normal; margin:0; opacity:0.95;">${this.t('settings_banner_desc')}</p>
        </div>

        <div style="border:2px solid var(--brand-primary); border-radius:10px; padding:12px 14px; margin-bottom:14px; background:var(--bg-soft);">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
            <div>
              <div style="font-size:11px; font-weight:800; color:var(--text-muted); margin-bottom:2px;">${this.t('settings_dev_id_lbl')}</div>
              <div id="myDeviceCodeTxt" style="font-family:monospace; font-size:20px; font-weight:900; color:var(--brand-primary); letter-spacing:1.5px;">${devCode}</div>
            </div>
            <button type="button" style="background:#111827; color:#fff; border:none; border-radius:8px; padding:9px 13px; font-size:12px; font-weight:800; cursor:pointer;" onclick="HSCApp.copyMyDeviceCode(false)">
              ${this.t('btn_copy_dev_id')}
            </button>
          </div>
          <p style="margin:8px 0 0 0; font-size:11px; color:var(--text-muted); line-height:1.45;">
            ${this.t('settings_dev_id_note', { dev: devCode })}
          </p>
        </div>

        <div style="background:var(--bg-soft); padding:12px 14px; border-radius:10px; font-size:12px; margin-bottom:14px; line-height:1.55;">
          <b style="font-size:13px; color:var(--text-primary);">${this.t('settings_compare_title')}</b>
          <ul style="margin:6px 0 0 0; padding-left:18px; color:var(--text-muted);">
            <li style="margin-bottom:4px;">${this.t('settings_compare_free')}</li>
            <li><strong style="color:var(--text-primary);">${this.t('settings_compare_pro')}</strong></li>
          </ul>
        </div>

        <div style="background:#e7f5ff; border:1.5px solid #74c0fc; border-radius:12px; padding:13px; margin-bottom:12px; color:#212529;">
          <div style="font-size:13px; font-weight:900; color:#1864ab; margin-bottom:9px;">📧 ${this.t('step1_title')}</div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">
            <div>
              <label style="display:block; font-size:11px; font-weight:800; color:#495057; margin-bottom:3px;">${this.t('step1_my_dev')}</label>
              <input type="text" id="myDevDisplay" value="${devCode}" readonly style="width:100%; padding:8px; font-family:monospace; font-size:15px; font-weight:900; color:#be123c; background:#f8f9fa; border:1.5px solid #ced4da; border-radius:8px; text-align:center;">
            </div>
            <div>
              <label style="display:block; font-size:11px; font-weight:800; color:#495057; margin-bottom:3px;">${this.t('step1_applicant_name')} <span style="color:#e03131;">*</span></label>
              <input type="text" id="proRegName" value="${prevNameVal}" placeholder="${this.t('ph_applicant_name')}" style="width:100%; padding:8px; font-size:13px; font-weight:700; border:1.5px solid #adb5bd; border-radius:8px; background:#fff; color:#111827;">
            </div>
          </div>
          <div>
            <label style="display:block; font-size:11px; font-weight:800; color:#495057; margin-bottom:3px;">${this.t('step1_email_label')} <span style="color:#e03131;">*</span></label>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <input type="email" id="emailApplyInput" placeholder="${this.t('ph_email')}" style="flex:1; min-width:170px; padding:9px 11px; font-size:13px; font-weight:700; border:1.5px solid #adb5bd; border-radius:8px; background:#fff; color:#111827;">
              <button type="button" id="btnApplyEmail" onclick="HSCApp.applyByEmail()" style="background:#1864ab; color:#fff; border:none; border-radius:8px; padding:9px 14px; font-size:12.5px; font-weight:900; cursor:pointer; white-space:nowrap;">${this.t('step1_btn_get')}</button>
            </div>
            <div id="emailApplyStatus" style="margin-top:8px; font-size:11.5px; color:#495057; line-height:1.45;">
              ${this.t('step1_guide')}<br><span style="color:#e03131; font-weight:700;">${this.t('step1_spam_notice')}</span>
            </div>
          </div>
        </div>

        <div style="border:1.5px solid var(--border-light); border-radius:12px; padding:12px; margin-bottom:12px; background:var(--bg-card);">
          <div style="font-size:13px; font-weight:900; color:var(--text-primary); margin-bottom:8px;">${this.t('step2_title')}</div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">
            <a href="https://qr.kakaopay.com/FLfFztgIX5dc01361" target="_blank" rel="noopener" style="display:flex; align-items:center; justify-content:center; gap:6px; background:#FEE500; color:#191919; text-decoration:none; padding:10px 8px; border-radius:8px; font-size:12.5px; font-weight:900;">${this.t('step2_kakaopay')}</a>
            <a href="https://buymeacoffee.com/iskorea" target="_blank" rel="noopener" style="display:flex; align-items:center; justify-content:center; gap:6px; background:#FFDD00; color:#000000; text-decoration:none; padding:10px 8px; border-radius:8px; font-size:12.5px; font-weight:900;">${this.t('step2_buymeacoffee')}</a>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-soft); padding:7px 11px; border-radius:8px; font-size:11.5px;">
            <span style="color:var(--text-muted);">${this.t('step2_inquiry')}</span>
            <a href="https://pf.kakao.com/_hALxeX/chat" target="_blank" rel="noopener" style="color:var(--brand-primary); font-weight:800; text-decoration:underline;">${this.t('step2_kakao_chat')}</a>
          </div>
        </div>

        <div style="background:var(--bg-soft); border:1.5px solid var(--border-light); border-radius:12px; padding:13px;">
          <div style="font-size:13px; font-weight:900; color:var(--text-primary); margin-bottom:4px;">${this.t('step3_title')}</div>
          <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:8px;">${this.t('step3_desc')}</div>
          <input type="text" id="proRegCode" style="font-family:monospace; font-weight:900; font-size:14px; letter-spacing:1.2px; text-align:center; color:#065f46; background:#fff; padding:11px; border:1.5px solid #adb5bd; border-radius:8px; width:100%; margin-bottom:10px;" value="${prevCodeVal}" placeholder="HEAT-${devCode}-XXXXX-XXXXX" oninput="this.value = this.value.toUpperCase()">
          <div style="display:flex; gap:8px;">
            <button type="button" style="flex:1; background:linear-gradient(135deg,#e11d48,#881337); color:#fff; border:none; padding:12px; border-radius:8px; font-size:14px; font-weight:900; cursor:pointer;" onclick="HSCApp.verifyRedeemCode()">${this.t('btn_activate_pro')}</button>
          </div>
        </div>
        <div id="proAuthMessage" style="margin-top:10px; font-size:12.5px; font-weight:800; text-align:center;"></div>
        <div id="currentLicenseHolder" style="margin-top:8px; font-size:12px; text-align:center; color:var(--text-muted);"></div>
        <div style="margin-top:12px;">
          <button type="button" style="width:100%; background:#111827; color:#fff; border:none; padding:12px; border-radius:8px; font-size:13.5px; font-weight:800; cursor:pointer;" onclick="HSCApp.closeModal()">${this.t('btn_close_x')}</button>
        </div>
      `;
      modal.classList.remove('hidden');
      if (typeof this.renderLicenseBoxInSettings === 'function') {
        this.renderLicenseBoxInSettings();
      }
    },

    openProSamplePreview(kind, chosenVal, chosenLabel) {
      const modal = document.getElementById('subPageModal');
      const title = document.getElementById('subPageTitle');
      const body = document.getElementById('subPageBody');
      if (!modal || !title || !body) return;

      const stamp = `🔒 ${this.t('proBadgeOnly')}`;
      let previewHtml = '';
      if (kind === 'print') {
        title.textContent = this.t('proSamplePrintTitle');
        previewHtml = `
          <div class="pro-sample-modal-card">
            <span class="pro-sample-stamp">${stamp}</span>
            <div style="font-size:14px; font-weight:900; color:var(--text-primary); margin-bottom:8px;">${this.t('printTitle')}</div>
            <div class="pro-sample-sheet-grid">
              <div><strong>${this.t('lblProject')}:</strong> HULL-SAMPLE-01</div>
              <div><strong>${this.t('lblBlockNo')}:</strong> B-104 / Girder</div>
              <div><strong>L × B × t:</strong> 2000 × 1000 × 20 mm</div>
              <div><strong>${this.t('lblTemp')}:</strong> 600 °C (W = 50 mm)</div>
              <div><strong>${this.t('cycleRec')}:</strong> 3 ${this.t('cycleUnit')}</div>
              <div><strong>${this.t('remain')}:</strong> -0.44 mm</div>
            </div>
          </div>
          <p style="font-size:12.5px; color:var(--text-muted); line-height:1.55; margin:0 0 14px 0;">${this.t('proSamplePrintDesc')}</p>
        `;
      } else if (kind === 'qrShare') {
        title.textContent = this.t('proSampleQrShareTitle');
        const sampleUrl = (root.HSCQrCode && root.HSCQrCode.buildShareUrl(PRO_SAMPLE_PRINT, 'https://hsc.iskorea.org/')) || 'https://hsc.iskorea.org/';
        const samplePng = (root.HSCQrCode && typeof root.HSCQrCode.toDataUrl === 'function') ? root.HSCQrCode.toDataUrl(sampleUrl, 200) : '';
        const sampleSvg = (!samplePng && root.HSCQrCode) ? root.HSCQrCode.toSvg(sampleUrl, 196) : '';
        const qrMarkup = samplePng
          ? `<img src="${samplePng}" alt="Sample QR" class="qr-share-img" />`
          : sampleSvg;
        previewHtml = `
          <div class="pro-sample-modal-card" style="text-align:center;">
            <span class="pro-sample-stamp">${stamp}</span>
            <div class="qr-share-img-wrap" style="margin-top:4px;">${qrMarkup}</div>
            <div class="qr-share-summary">
              <span class="qr-share-chip">HULL-SAMPLE-01</span>
              <span class="qr-share-chip">2000 × 1000 × 20 mm</span>
              <span class="qr-share-chip">600°C · W=50mm</span>
            </div>
          </div>
          <p style="font-size:12.5px; color:var(--text-muted); line-height:1.55; margin:0 0 14px 0;">${this.t('proSampleQrShareDesc')}</p>
        `;
      } else if (kind === 'brand') {
        title.textContent = this.t('proSampleBrandTitle');
        previewHtml = `
          <div class="pro-sample-modal-card">
            <span class="pro-sample-stamp">${stamp}</span>
            <div class="pro-sample-brand-preview">
              <div class="pro-sample-brand-logo">IS</div>
              <div>
                <div style="font-size:15px; font-weight:900; color:var(--text-primary);">ISKorea Solutions</div>
                <div style="font-size:11.5px; color:var(--text-muted);">${this.t('printSubtitle')}</div>
              </div>
            </div>
          </div>
          <p style="font-size:12.5px; color:var(--text-muted); line-height:1.55; margin:0 0 14px 0;">${this.t('proSampleBrandDesc')}</p>
        `;
      } else if (kind === 'beamPreset') {
        const preset = root.HSCBeamPresets && root.HSCBeamPresets.findById(chosenVal);
        const pLabel = preset ? preset.label : String(chosenLabel || chosenVal || 'Beam');
        title.textContent = `🔒 ${pLabel} (PRO)`;
        const sampleParams = preset
          ? Object.assign(getProSampleParams({ structureType: preset.type }), {
            thickness: preset.tf,
            webThickness: preset.tw,
            memberWidth: preset.B,
            leverArm: preset.e
          })
          : getProSampleParams({ structureType: 'hbeam' });
        const sampleRes = (typeof HSCCalculator !== 'undefined')
          ? HSCCalculator.calculateStraightening(sampleParams)
          : null;
        previewHtml = `
          <div class="pro-sample-modal-card">
            <span class="pro-sample-stamp">${stamp}</span>
            <div style="font-size:14px; font-weight:900; color:var(--text-primary); margin-bottom:8px;">${this.escapeHtmlAttr(pLabel)}</div>
            <div class="pro-sample-sheet-grid">
              <div><strong>H × B:</strong> ${preset ? `${preset.H} × ${preset.B} mm` : '-'}</div>
              <div><strong>tf / tw / e:</strong> ${preset ? `${preset.tf} / ${preset.tw} / ${preset.e} mm` : '-'}</div>
              <div><strong>${this.t('resShrink')}:</strong> ${sampleRes && sampleRes.valid ? sampleRes.deltaL.toFixed(3) : '-'} mm</div>
              <div><strong>${this.t('resSingle')}:</strong> ${sampleRes && sampleRes.valid ? sampleRes.deltaVertical.toFixed(3) : '-'} mm</div>
              <div><strong>${this.t('cycleRec')}:</strong> ${sampleRes && sampleRes.valid ? sampleRes.recCycles : '-'} ${this.t('cycleUnit')}</div>
              <div><strong>${this.t('remain')}:</strong> ${sampleRes && sampleRes.valid ? sampleRes.remainDistortion.toFixed(2) : '-'} mm</div>
            </div>
          </div>
          <p style="font-size:12.5px; color:var(--text-muted); line-height:1.55; margin:0 0 14px 0;">${this.t('proSampleBeamPresetDesc')}</p>
        `;
      } else if (kind === 'steelGrade' && chosenVal === 'duplex') {
        const cleanLabel = String(chosenLabel || 'Duplex / Super Duplex SS').replace(/^🔒\s*/, '').replace(/\s*\(PRO\)$/, '');
        title.textContent = `🔒 ${cleanLabel} (PRO)`;
        const qcItems = [
          this.t('printQcDuplexApproval'),
          this.t('printQcDuplexTemp'),
          this.t('printQcDuplexClean'),
          this.t('printQcDuplexDim'),
          this.t('printQcDuplexNdt'),
          this.t('printQcDuplexMeta')
        ].filter(Boolean).map((txt) => `<div>☐ ${this.escapeHtmlAttr(txt)}</div>`).join('');
        previewHtml = `
          <div class="pro-sample-modal-card">
            <span class="pro-sample-stamp">${stamp}</span>
            <div style="font-size:13.5px; font-weight:900; color:#b91c1c; margin-bottom:6px;">${this.t('warnDuplexBanner')}</div>
            <div class="pro-sample-sheet-grid" style="margin-bottom:8px;">
              <div><strong>Max Temp:</strong> 300 °C (α = 13×10⁻⁶/°C)</div>
              <div><strong>${this.t('cycleRec')}:</strong> ${this.t('duplexCycleHeld')}</div>
              <div><strong>${this.t('remain')}:</strong> ${this.t('duplexRemainHeld')}</div>
              <div><strong>Risk:</strong> σ/χ (600–1,000°C) · 475°C α′</div>
            </div>
            <div style="font-size:11.5px; line-height:1.45; color:var(--text-primary); border-top:1px dashed #cbd5e1; padding-top:6px;">
              ${qcItems}
            </div>
          </div>
          <p style="font-size:12.5px; color:var(--text-muted); line-height:1.55; margin:0 0 14px 0;">${this.t('proSampleCalcDesc')}</p>
        `;
      } else {
        const cleanLabel = String(chosenLabel || chosenVal || 'PRO').replace(/^🔒\s*/, '').replace(/\s*\(PRO\)$/, '');
        title.textContent = `🔒 ${cleanLabel} (PRO)`;
        const sampleParams = getProSampleParams({ [kind]: chosenVal });
        const sampleRes = (typeof HSCCalculator !== 'undefined')
          ? HSCCalculator.calculateStraightening(sampleParams)
          : null;
        const unit = sampleRes && sampleRes.heatingPattern === 'spot' ? this.t('spotUnit') : this.t('cycleUnit');
        previewHtml = `
          <div class="pro-sample-modal-card">
            <span class="pro-sample-stamp">${stamp}</span>
            <div style="font-size:14px; font-weight:900; color:var(--text-primary); margin-bottom:8px;">${this.escapeHtmlAttr(cleanLabel)}</div>
            <div class="pro-sample-sheet-grid">
              <div><strong>L × B × t:</strong> 2000 × 1000 × 20 mm</div>
              <div><strong>${this.t('lblTemp')}:</strong> 600 °C (W = 50 mm)</div>
              <div><strong>${this.t('resShrink')}:</strong> ${sampleRes && sampleRes.valid ? sampleRes.deltaL.toFixed(3) : '0.203'} mm</div>
              <div><strong>${this.t('resSingle')}:</strong> ${sampleRes && sampleRes.valid ? sampleRes.deltaVertical.toFixed(3) : '1.305'} mm</div>
              <div><strong>${this.t('cycleRec')}:</strong> ${sampleRes && sampleRes.valid ? sampleRes.recCycles : 3} ${unit}</div>
              <div><strong>${this.t('remain')}:</strong> ${sampleRes && sampleRes.valid ? sampleRes.remainDistortion.toFixed(2) : '-0.44'} mm</div>
            </div>
          </div>
          <p style="font-size:12.5px; color:var(--text-muted); line-height:1.55; margin:0 0 14px 0;">${this.t('proSampleCalcDesc')}</p>
        `;
      }

      body.innerHTML = `
        ${previewHtml}
        <div style="display:flex; gap:8px;">
          <button type="button" style="flex:1; background:linear-gradient(135deg,#e11d48,#881337); color:#fff; border:none; padding:12px; border-radius:8px; font-size:13.5px; font-weight:900; cursor:pointer;" onclick="HSCApp.openLicenseModal()">${this.t('btnUpgradePro')}</button>
          <button type="button" style="background:#111827; color:#fff; border:none; width:90px; padding:12px; border-radius:8px; font-size:13px; font-weight:800; cursor:pointer;" onclick="HSCApp.closeModal()">${this.t('btn_close_x')}</button>
        </div>
      `;
      modal.classList.remove('hidden');
    },

    isProSampleState(params) {
      if (this.isPro) return false;
      const p = params || this.readFormValues();
      return !FREE_ALLOWED.restraintLevel.includes(p.restraintLevel)
        || !FREE_ALLOWED.structureType.includes(p.structureType)
        || !FREE_ALLOWED.steelGrade.includes(p.steelGrade)
        || !FREE_ALLOWED.heatingPattern.includes(p.heatingPattern)
        || !FREE_ALLOWED.coolingMethod.includes(p.coolingMethod);
    },

    applyProRestrictions(opts) {
      const isPro = Boolean(this.isPro);
      const skipReset = Boolean(opts && opts.skipReset);
      ['restraintLevel', 'structureType', 'steelGrade', 'heatingPattern', 'coolingMethod'].forEach((id) => {
        const sel = document.getElementById(id);
        if (!sel) return;
        const allowed = FREE_ALLOWED[id] || [];
        Array.from(sel.options).forEach((opt) => {
          if (!opt.dataset.origLabel) opt.dataset.origLabel = opt.textContent;
          const orig = opt.dataset.origLabel;
          const locked = !isPro && !allowed.includes(opt.value);
          opt.textContent = locked ? `🔒 ${orig} (PRO)` : orig;
        });
        if (!isPro && !skipReset && !allowed.includes(sel.value)) {
          sel.value = FREE_DEFAULTS[id];
        }
        if (allowed.includes(sel.value) || isPro) {
          this._lastAllowed[id] = sel.value;
        }
      });
      const weldSel = document.getElementById('weldSide');
      if (weldSel) {
        Array.from(weldSel.options).forEach((opt) => {
          if (opt.dataset.origLabel) opt.textContent = opt.dataset.origLabel;
        });
      }
      const printBtn = document.getElementById('btnPrintA4');
      if (printBtn) {
        if (!printBtn.dataset.origLabel) printBtn.dataset.origLabel = printBtn.textContent;
        const orig = printBtn.dataset.origLabel;
        printBtn.textContent = isPro ? orig : `🔒 ${orig} (PRO)`;
      }
      const qrShareBtn = document.getElementById('btnShareQr');
      if (qrShareBtn) {
        if (!qrShareBtn.dataset.origLabel) qrShareBtn.dataset.origLabel = qrShareBtn.textContent;
        const orig = qrShareBtn.dataset.origLabel;
        qrShareBtn.textContent = isPro ? orig : `🔒 ${orig} (PRO)`;
      }
      const wm = document.getElementById('printProWatermark');
      if (wm) wm.classList.toggle('hidden', isPro);
      this.populateBeamPresets();
      this.syncCompanyBrandUI();
      if (typeof this._sync3dButtons === 'function') this._sync3dButtons();
    },

    populateBeamPresets() {
      const sel = document.getElementById('beamPresetSelect');
      const lbl = document.getElementById('lblBeamPreset');
      const isPro = Boolean(this.isPro);
      const d = this.getDict();
      if (lbl) {
        const origLbl = d.lblBeamPreset || lbl.dataset.origLabel || lbl.textContent;
        lbl.dataset.origLabel = origLbl;
        lbl.textContent = isPro ? origLbl : `🔒 ${origLbl} (PRO)`;
      }
      if (!sel || !root.HSCBeamPresets) return;
      const prevVal = sel.value;
      const noneTxt = d.optBeamPresetNone || '-- Select Standard Section (Auto tf · tw · B · e) --';
      sel.innerHTML = '';
      const noneOpt = document.createElement('option');
      noneOpt.value = '';
      noneOpt.textContent = noneTxt;
      sel.appendChild(noneOpt);

      const groups = [
        { label: 'KS / JIS H-Beam', items: root.HSCBeamPresets.getPresets('hbeam').filter((p) => p.std === 'KS/JIS') },
        { label: 'ASTM W-Shape', items: root.HSCBeamPresets.getPresets('hbeam').filter((p) => p.std === 'ASTM') },
        { label: 'KS / JIS / ASTM T-Bar', items: root.HSCBeamPresets.getPresets('tbar') }
      ];
      groups.forEach((g) => {
        if (!g.items.length) return;
        const og = document.createElement('optgroup');
        og.label = g.label;
        g.items.forEach((p) => {
          const opt = document.createElement('option');
          opt.value = p.id;
          opt.dataset.origLabel = p.label;
          opt.textContent = isPro ? `${p.label} (e=${p.e})` : `🔒 ${p.label} (PRO)`;
          og.appendChild(opt);
        });
        sel.appendChild(og);
      });
      sel.value = isPro ? prevVal : '';
    },

    onProStatusChanged() {
      if (this.isPro && this._pendingQrParams) {
        const pending = this._pendingQrParams;
        this._pendingQrParams = null;
        this._showQrProNotice = false;
        this.applyFormValues(pending, { skipProReset: true });
      }
      if (this.isPro) {
        this.state.sketchMode = '3d';
      } else {
        this.state.sketchMode = '2d';
      }
      this.applyProRestrictions();
      this.togglePatternInputs();
      this.updateRestraintIfNeeded(false);
      this.updateAll();
      this.renderRecords();
    },

    init() {
      // 1. 테마 초기화
      const savedTheme = localStorage.getItem('HI_DARK_MODE');
      this.state.theme = savedTheme === 'true' ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', this.state.theme === 'dark');
      document.documentElement.setAttribute('data-theme', this.state.theme);

      // 2. 언어 초기화
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY) || localStorage.getItem('HI_LANG') || 'ko';
      this.state.lang = savedLang;

      // 3. 저장된 이력 로드 및 QR 공유(?s=) 토큰 사전 파싱
      if (typeof HSCDataStore !== 'undefined') {
        this.state.records = HSCDataStore.getRecords();
      }
      let sharedParams = null;
      if (root.HSCQrCode && typeof location !== 'undefined') {
        try {
          const sToken = new URLSearchParams(location.search).get('s');
          if (sToken) {
            sharedParams = root.HSCQrCode.decodeShareParams(sToken);
          }
        } catch (e) {}
      }

      // 4. HeaderKit 연동
      if (typeof HeaderKit !== 'undefined') {
        HeaderKit.init({
          version: 'v1.3',
          isPro: Boolean(this.isPro),
          defaultLang: this.state.lang,
          onThemeChange: (theme) => {
            this.state.theme = theme;
            document.documentElement.setAttribute('data-theme', theme);
            this.updateAll();
          },
          onLanguageChange: async (lang) => {
            if (root.HSCI18n && typeof root.HSCI18n.ensureLocale === 'function') {
              await root.HSCI18n.ensureLocale(lang);
            }
            this.state.lang = lang;
            localStorage.setItem(LANG_STORAGE_KEY, lang);
            localStorage.setItem('HI_LANG', lang);
            this.applyI18n();
            this.updateAll();
            this.renderRecords();
          },
          onLicenseClick: () => {
            this.openLicenseModal();
          },
          onHelpClick: () => {
            if (root.HSCManual) root.HSCManual.open(this.getDict());
          }
        });
      }

      // 5. 언어팩 보장 후 초기 렌더링 (checkProStatus 우선 확정 후 ?s= 또는 저장 상태 복원)
      const finalizeInit = () => {
        if (typeof this.checkProStatus === 'function') this.checkProStatus();
        if (sharedParams && this.isPro) {
          this.applyFormValues(sharedParams, { skipProReset: true });
        } else {
          if (sharedParams) {
            this._pendingQrParams = sharedParams;
            this._showQrProNotice = true;
          }
          if (typeof HSCDataStore !== 'undefined') {
            const last = HSCDataStore.getLastState();
            if (last) this.applyFormValues(last);
          }
        }
        this.applyI18n();
        this.bindEvents();
        if (typeof this.syncRemoteLicenseStatus === 'function') this.syncRemoteLicenseStatus();
        const centerChk = document.getElementById('chkWeldCenter');
        const lenEl = document.getElementById('totalLength');
        const weldEl = document.getElementById('weldPosition');
        if (centerChk && lenEl && weldEl) {
          const L = parseFloat(lenEl.value) || 0;
          const D = parseFloat(weldEl.value) || 0;
          centerChk.checked = Math.abs(D - L / 2) < 0.01;
        }
        this.state.sketchMode = this.isPro ? '3d' : '2d';
        this.applyProRestrictions();
        this.syncHeatLengthFromWidth(false);
        this.togglePatternInputs();
        this.toggleTrailingInputs();
        this.updateRestraintIfNeeded(false);
        this.updateAll();
        this.renderRecords();
      };

      if (root.HSCI18n && typeof root.HSCI18n.ensureLocale === 'function') {
        root.HSCI18n.ensureLocale(this.state.lang).then(finalizeInit);
      } else {
        finalizeInit();
      }
    },

    bindEvents() {
      const calcIds = [
        'projectName', 'blockNo', 'drawingNo',
        'currentDistortion', 'leverArm', 'customAllowable',
        'restraintFactor', 'targetTemp', 'heatWidth',
        'veeDepth', 'travelSpeed', 'delayTime'
      ];
      calcIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', () => {
          this._showQrProNotice = false;
          this.updateAll();
        });
      });

      const widthEl = document.getElementById('memberWidth');
      const heatLenEl = document.getElementById('heatLength');
      if (widthEl) {
        widthEl.addEventListener('input', () => {
          this.syncHeatLengthFromWidth(false);
          this.updateAll();
        });
      }
      if (heatLenEl) {
        heatLenEl.addEventListener('input', () => {
          this._heatLenManual = String(heatLenEl.value || '').trim() !== '';
          this.updateAll();
        });
      }

      const lenEl = document.getElementById('totalLength');
      const weldEl = document.getElementById('weldPosition');
      const centerChk = document.getElementById('chkWeldCenter');

      if (lenEl) {
        lenEl.addEventListener('input', () => {
          if (centerChk && centerChk.checked && weldEl) {
            const L = parseFloat(lenEl.value) || 0;
            weldEl.value = Math.round(L / 2);
          }
          this.updateAll();
        });
      }

      if (weldEl) {
        weldEl.addEventListener('input', () => {
          if (centerChk && lenEl) {
            const L = parseFloat(lenEl.value) || 0;
            const D = parseFloat(weldEl.value) || 0;
            centerChk.checked = Math.abs(D - L / 2) < 0.01;
          }
          this.updateAll();
        });
      }

      if (centerChk) {
        centerChk.addEventListener('change', () => {
          if (centerChk.checked && lenEl && weldEl) {
            const L = parseFloat(lenEl.value) || 0;
            weldEl.value = Math.round(L / 2);
            this.updateAll();
          }
        });
      }

      const levelEl = document.getElementById('restraintLevel');
      const structEl = document.getElementById('structureType');
      const thickEl = document.getElementById('thickness');
      if (levelEl) {
        levelEl.addEventListener('change', () => {
          if (!this.isPro && !FREE_ALLOWED.restraintLevel.includes(levelEl.value)) {
            const chosenVal = levelEl.value;
            const chosenLabel = (levelEl.selectedOptions[0]?.dataset.origLabel || levelEl.selectedOptions[0]?.textContent || chosenVal);
            levelEl.value = this._lastAllowed.restraintLevel || FREE_DEFAULTS.restraintLevel;
            this.openProSamplePreview('restraintLevel', chosenVal, chosenLabel);
            return;
          }
          this._lastAllowed.restraintLevel = levelEl.value;
          this.updateRestraintIfNeeded(true);
          this.updateAll();
        });
      }
      if (structEl) {
        structEl.addEventListener('change', () => {
          if (!this.isPro && !FREE_ALLOWED.structureType.includes(structEl.value)) {
            const chosenVal = structEl.value;
            const chosenLabel = (structEl.selectedOptions[0]?.dataset.origLabel || structEl.selectedOptions[0]?.textContent || chosenVal);
            structEl.value = this._lastAllowed.structureType || FREE_DEFAULTS.structureType;
            this.openProSamplePreview('structureType', chosenVal, chosenLabel);
            return;
          }
          this._lastAllowed.structureType = structEl.value;
          this.syncHeatLengthFromWidth(false);
          this.togglePatternInputs();
          const beamTypes = (typeof HSCCalculator !== 'undefined' && HSCCalculator.BEAM_TYPES)
            ? HSCCalculator.BEAM_TYPES
            : ['tbar', 'hbeam', 'box', 'tubular'];
          const leverEl = document.getElementById('leverArm');
          if (beamTypes.includes(structEl.value) && leverEl && String(leverEl.value || '').trim() === '') {
            const tVal = parseFloat(document.getElementById('thickness')?.value) || 15;
            leverEl.value = String(Math.max(Math.round(tVal * 5), 100));
          }
          this.updateRestraintIfNeeded(true);
          this.updateAll();
        });
      }
      if (thickEl) {
        thickEl.addEventListener('input', () => {
          this.togglePatternInputs();
          this.updateRestraintIfNeeded(true);
          this.updateAll();
        });
      }
      const webThickEl = document.getElementById('webThickness');
      if (webThickEl) {
        webThickEl.addEventListener('input', () => {
          this.updateRestraintIfNeeded(true);
          this.updateAll();
        });
      }

      const tolStdEl = document.getElementById('toleranceStandard');
      if (tolStdEl) {
        tolStdEl.addEventListener('change', () => {
          this.togglePatternInputs();
          this.updateAll();
        });
      }

      const calcModeEl = document.getElementById('calcMode');
      if (calcModeEl) {
        calcModeEl.addEventListener('change', () => this.updateAll());
      }

      const steelEl = document.getElementById('steelGrade');
      if (steelEl) {
        steelEl.addEventListener('change', () => {
          if (!this.isPro && !FREE_ALLOWED.steelGrade.includes(steelEl.value)) {
            const chosenVal = steelEl.value;
            const chosenLabel = (steelEl.selectedOptions[0]?.dataset.origLabel || steelEl.selectedOptions[0]?.textContent || chosenVal);
            steelEl.value = this._lastAllowed.steelGrade || FREE_DEFAULTS.steelGrade;
            this.openProSamplePreview('steelGrade', chosenVal, chosenLabel);
            return;
          }
          this._lastAllowed.steelGrade = steelEl.value;
          this.updateAll();
        });
      }

      const patternEl = document.getElementById('heatingPattern');
      if (patternEl) {
        patternEl.addEventListener('change', () => {
          if (!this.isPro && !FREE_ALLOWED.heatingPattern.includes(patternEl.value)) {
            const chosenVal = patternEl.value;
            const chosenLabel = (patternEl.selectedOptions[0]?.dataset.origLabel || patternEl.selectedOptions[0]?.textContent || chosenVal);
            patternEl.value = this._lastAllowed.heatingPattern || FREE_DEFAULTS.heatingPattern;
            this.openProSamplePreview('heatingPattern', chosenVal, chosenLabel);
            return;
          }
          this._lastAllowed.heatingPattern = patternEl.value;
          this.togglePatternInputs();
          this.updateAll();
        });
      }

      const coolEl = document.getElementById('coolingMethod');
      if (coolEl) {
        coolEl.addEventListener('change', () => {
          if (!this.isPro && !FREE_ALLOWED.coolingMethod.includes(coolEl.value)) {
            const chosenVal = coolEl.value;
            const chosenLabel = (coolEl.selectedOptions[0]?.dataset.origLabel || coolEl.selectedOptions[0]?.textContent || chosenVal);
            coolEl.value = this._lastAllowed.coolingMethod || FREE_DEFAULTS.coolingMethod;
            this.openProSamplePreview('coolingMethod', chosenVal, chosenLabel);
            return;
          }
          this._lastAllowed.coolingMethod = coolEl.value;
          this.toggleTrailingInputs();
          this.updateAll();
        });
      }

      const recordsAcc = document.getElementById('recordsAccordion');
      if (recordsAcc) {
        recordsAcc.addEventListener('toggle', () => this.syncRecordsToggleLabel());
      }
      this.syncRecordsToggleLabel();

      const beamPresetEl = document.getElementById('beamPresetSelect');
      if (beamPresetEl) {
        beamPresetEl.addEventListener('change', () => {
          const preset = root.HSCBeamPresets && root.HSCBeamPresets.findById(beamPresetEl.value);
          if (!preset) return;
          if (!this.isPro) {
            beamPresetEl.value = '';
            this.openProSamplePreview('beamPreset', preset.id, preset.label);
            return;
          }
          const stEl = document.getElementById('structureType');
          const tfEl = document.getElementById('thickness');
          const twEl = document.getElementById('webThickness');
          const mwEl = document.getElementById('memberWidth');
          const lvEl = document.getElementById('leverArm');
          const bhEl = document.getElementById('beamHeightHelper');
          if (stEl) {
            stEl.value = preset.type;
            this._lastAllowed.structureType = preset.type;
          }
          if (tfEl) tfEl.value = String(preset.tf);
          if (twEl) twEl.value = String(preset.tw);
          if (mwEl) mwEl.value = String(preset.B);
          if (lvEl) lvEl.value = String(preset.e);
          if (bhEl) bhEl.value = String(preset.H);
          this.togglePatternInputs();
          this.updateRestraintIfNeeded(true);
          this.updateAll();
        });
      }

      const weldSideEl = document.getElementById('weldSide');
      if (weldSideEl) {
        weldSideEl.addEventListener('change', () => {
          this._lastAllowed.weldSide = weldSideEl.value;
          this.updateAll();
        });
      }

      const bindBtn = (id, fn) => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', fn);
      };

      bindBtn('btnSaveRecord', () => this.saveCurrentRecord());
      bindBtn('btnLoadLast', () => this.loadLastSaved());
      bindBtn('btnCompanyBrandHsc', () => {
        if (!this.isPro) {
          this.openProSamplePreview('brand');
          return;
        }
        if (root.CompanyBrand) {
          root.CompanyBrand.openModal(this.state.lang, () => this.syncCompanyBrandUI());
        }
      });
      bindBtn('btnShareQr', () => this.openQrShareModal());
      bindBtn('btnPrintA4', () => this.printA4Sheet());
      bindBtn('btnExportCSV', () => this.exportRecordsCSV());
      bindBtn('btnExportJSON', () => this.exportRecordsJSON());
      bindBtn('btnImportJSON', () => {
        const inp = document.getElementById('importJsonFile');
        if (inp) inp.click();
      });
      const importInp = document.getElementById('importJsonFile');
      if (importInp) {
        importInp.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (file) this.importRecordsJSON(file);
          importInp.value = '';
        });
      }
      bindBtn('btnApplyHalfH', () => {
        const hEl = document.getElementById('beamHeightHelper');
        const leverEl = document.getElementById('leverArm');
        const h = parseFloat(hEl ? hEl.value : '');
        if (Number.isFinite(h) && h > 0 && leverEl) {
          leverEl.value = String(Math.round(h / 2));
          this.updateAll();
        }
      });
      bindBtn('btnSolveWidth', () => {
        if (typeof HSCCalculator === 'undefined' || !HSCCalculator.solveHeatWidthForTarget) return;
        const targetEl = document.getElementById('targetCorrHelper');
        const widthEl = document.getElementById('heatWidth');
        const targetVal = parseFloat(targetEl ? targetEl.value : '');
        const solved = HSCCalculator.solveHeatWidthForTarget(this.readFormValues(), targetVal);
        if (solved !== null && widthEl) {
          widthEl.value = String(solved);
          this.updateAll();
        } else {
          alert(this.getDict().alertSolveWidthErr || 'Unable to calculate heat width');
        }
      });
      bindBtn('btnApplyRecWidth', () => {
        if (typeof HSCCalculator === 'undefined' || !HSCCalculator.getRecommendedHeatWidth) return;
        const t = parseFloat(document.getElementById('thickness')?.value) || 15;
        const pat = document.getElementById('heatingPattern')?.value || 'line';
        const widthEl = document.getElementById('heatWidth');
        const rec = HSCCalculator.getRecommendedHeatWidth(t, pat);
        if (rec && widthEl) {
          widthEl.value = String(rec.rec);
          this.updateAll();
        }
      });
      const recSearchEl = document.getElementById('recordSearchInput');
      if (recSearchEl) {
        recSearchEl.addEventListener('input', () => this.renderRecords());
      }
      bindBtn('btnClearAll', () => this.clearAllRecords());
      bindBtn('closeModalBtn', () => {
        if (root.HSCManual) root.HSCManual.close();
      });

      const modal = document.getElementById('subPageModal');
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal && root.HSCManual) root.HSCManual.close();
        });
      }

      window.addEventListener('resize', () => {
        this.syncRestraintOptionLabels();
        this.applyProRestrictions();
        if (this.state.lastResult) this.scheduleSketchRender(this.state.lastResult);
      });
      window.addEventListener('beforeprint', () => this.switchSketchForPrint(true));
      window.addEventListener('afterprint', () => this.switchSketchForPrint(false));

      const btn3d = document.getElementById('btnToggle3D');
      const btnReset3d = document.getElementById('btnReset3D');
      const cvs = document.getElementById('straighteningSketch');

      const sync3dButtons = () => {
        const d = this.getDict();
        const is3d = this.state.sketchMode === '3d';
        const isPro = Boolean(this.isPro);
        if (btn3d) {
          if (is3d) {
            btn3d.textContent = d.btnView2D || '2D Sketch';
          } else {
            const label = d.btnView3D || '3D View';
            btn3d.textContent = isPro ? label : `🔒 ${label} (PRO)`;
          }
          btn3d.classList.toggle('active', is3d);
        }
        if (btnReset3d) {
          btnReset3d.classList.toggle('hidden', !is3d);
        }
        if (cvs) {
          cvs.classList.toggle('is-3d', is3d);
        }
        const sample3dBanner = document.getElementById('pro3dSampleBanner');
        if (sample3dBanner) {
          const showSample = is3d && !isPro;
          sample3dBanner.classList.toggle('hidden', !showSample);
          if (showSample) {
            sample3dBanner.innerHTML = `<span>🔒 ${this.t('proSample3dMsg')}</span><button type="button" class="pro-upgrade-pill" onclick="HSCApp.openLicenseModal()">${this.t('btnUpgradePro')}</button>`;
          }
        }
      };
      this._sync3dButtons = sync3dButtons;
      sync3dButtons();

      if (btn3d) {
        btn3d.addEventListener('click', () => {
          this.state.sketchMode = this.state.sketchMode === '3d' ? '2d' : '3d';
          sync3dButtons();
          if (this.state.lastResult) this.scheduleSketchRender(this.state.lastResult);
        });
      }
      if (btnReset3d) {
        btnReset3d.addEventListener('click', () => {
          this.state.view3d.yaw = -0.52;
          this.state.view3d.pitch = 0.42;
          this.state.view3d.zoom = 1.0;
          if (this.state.lastResult) this.scheduleSketchRender(this.state.lastResult);
        });
      }
      if (cvs) {
        let orbitDrag = false;
        let lastX = 0, lastY = 0;
        cvs.addEventListener('pointerdown', (e) => {
          if (this.state.sketchMode !== '3d') return;
          orbitDrag = true;
          lastX = e.clientX;
          lastY = e.clientY;
          if (cvs.setPointerCapture) {
            try { cvs.setPointerCapture(e.pointerId); } catch (err) {}
          }
        });
        cvs.addEventListener('pointermove', (e) => {
          if (!orbitDrag || this.state.sketchMode !== '3d') return;
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          this.state.view3d.yaw += dx * 0.012;
          this.state.view3d.pitch = Math.max(-1.35, Math.min(1.35, this.state.view3d.pitch + dy * 0.012));
          if (this.state.lastResult) this.scheduleSketchRender(this.state.lastResult);
        });
        const endOrbit = (e) => {
          if (!orbitDrag) return;
          orbitDrag = false;
          if (cvs.releasePointerCapture) {
            try { cvs.releasePointerCapture(e.pointerId); } catch (err) {}
          }
        };
        cvs.addEventListener('pointerup', endOrbit);
        cvs.addEventListener('pointercancel', endOrbit);
        cvs.addEventListener('wheel', (e) => {
          if (this.state.sketchMode !== '3d') return;
          e.preventDefault();
          const factor = e.deltaY < 0 ? 1.08 : 0.92;
          this.state.view3d.zoom = Math.max(0.65, Math.min(1.8, this.state.view3d.zoom * factor));
          if (this.state.lastResult) this.scheduleSketchRender(this.state.lastResult);
        }, { passive: false });
      }

      const spectrumEl = document.getElementById('steelColorSpectrum');
      const tempInputEl = document.getElementById('targetTemp');
      if (spectrumEl && tempInputEl) {
        const pctToTemp = (pct) => {
          const p = Math.max(0, Math.min(100, pct));
          let t = 0;
          if (p <= 25) t = (p / 25) * 290;
          else if (p <= 43) t = 290 + ((p - 25) / 18) * 90;
          else if (p <= 60) t = 380 + ((p - 43) / 17) * 140;
          else if (p <= 75) t = 520 + ((p - 60) / 15) * 80;
          else if (p <= 87) t = 600 + ((p - 75) / 12) * 50;
          else t = 650 + ((p - 87) / 13) * 150;
          return Math.max(100, Math.min(800, Math.round(t)));
        };

        const applyPointerTemp = (clientX) => {
          const rect = spectrumEl.getBoundingClientRect();
          if (!rect.width) return;
          const pct = ((clientX - rect.left) / rect.width) * 100;
          tempInputEl.value = String(pctToTemp(pct));
          this.updateAll();
        };

        let dragging = false;
        spectrumEl.addEventListener('pointerdown', (e) => {
          dragging = true;
          spectrumEl.classList.add('dragging');
          if (spectrumEl.setPointerCapture) {
            try { spectrumEl.setPointerCapture(e.pointerId); } catch (err) {}
          }
          applyPointerTemp(e.clientX);
        });
        spectrumEl.addEventListener('pointermove', (e) => {
          if (dragging) applyPointerTemp(e.clientX);
        });
        const stopDrag = (e) => {
          if (!dragging) return;
          dragging = false;
          spectrumEl.classList.remove('dragging');
          if (spectrumEl.releasePointerCapture) {
            try { spectrumEl.releasePointerCapture(e.pointerId); } catch (err) {}
          }
        };
        spectrumEl.addEventListener('pointerup', stopDrag);
        spectrumEl.addEventListener('pointercancel', stopDrag);
        spectrumEl.addEventListener('keydown', (e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
          e.preventDefault();
          const cur = parseFloat(tempInputEl.value) || 600;
          const step = e.shiftKey ? 20 : 5;
          const next = Math.max(100, Math.min(800, Math.round(cur + (e.key === 'ArrowRight' ? step : -step))));
          tempInputEl.value = String(next);
          this.updateAll();
        });
      }

      const scrollTopBtn = document.getElementById('btnScrollTop');
      if (scrollTopBtn) {
        const toggleScrollBtn = () => {
          scrollTopBtn.classList.toggle('hidden', window.scrollY < 180);
        };
        window.addEventListener('scroll', toggleScrollBtn, { passive: true });
        toggleScrollBtn();
        scrollTopBtn.addEventListener('click', () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    },

    readFormValues() {
      const val = (id, def) => {
        const el = document.getElementById(id);
        return el ? el.value : def;
      };
      const heatLenRaw = val('heatLength', '');
      const customAllowRaw = val('customAllowable', '');
      return {
        projectName: val('projectName', ''),
        blockNo: val('blockNo', ''),
        drawingNo: val('drawingNo', ''),
        restraintLevel: val('restraintLevel', 'low'),
        structureType: val('structureType', 'free'),
        thickness: val('thickness', '15'),
        webThickness: (val('structureType', 'free') === 'tbar' || val('structureType', 'free') === 'hbeam')
          ? val('webThickness', '10')
          : undefined,
        totalLength: val('totalLength', '2000'),
        memberWidth: val('memberWidth', '1000'),
        weldPosition: val('weldPosition', '1000'),
        currentDistortion: val('currentDistortion', '10.0'),
        weldSide: val('weldSide', 'top'),
        steelGrade: val('steelGrade', 'carbon'),
        calcMode: val('calcMode', 'conservative'),
        heatingPattern: val('heatingPattern', 'line'),
        leverArm: val('leverArm', ''),
        heatLengthMm: String(heatLenRaw).trim() === '' ? undefined : heatLenRaw,
        toleranceStandard: val('toleranceStandard', 'en1090_c2'),
        customAllowable: String(customAllowRaw).trim() === '' ? undefined : customAllowRaw,
        veeDepth: val('veeDepth', '150'),
        restraintFactor: val('restraintFactor', '0.15'),
        targetTemp: val('targetTemp', '600'),
        heatWidth: val('heatWidth', '50'),
        coolingMethod: val('coolingMethod', 'air'),
        travelSpeed: val('travelSpeed', '150'),
        delayTime: val('delayTime', '0.5')
      };
    },

    applyFormValues(data, opts) {
      if (!data) return;
      const fields = [
        'projectName', 'blockNo', 'drawingNo',
        'restraintLevel', 'structureType', 'steelGrade', 'calcMode', 'thickness', 'totalLength', 'memberWidth', 'weldPosition',
        'currentDistortion', 'weldSide', 'heatingPattern', 'veeDepth', 'toleranceStandard',
        'restraintFactor', 'targetTemp', 'heatWidth', 'coolingMethod', 'travelSpeed', 'delayTime'
      ];
      fields.forEach((key) => {
        const el = document.getElementById(key);
        if (el && data[key] !== undefined && data[key] !== null) {
          el.value = data[key];
        }
      });
      const tolEl = document.getElementById('toleranceStandard');
      if (tolEl && (!tolEl.value || data.toleranceStandard === 'provisional')) {
        tolEl.value = 'en1090_c2';
      }
      const webEl = document.getElementById('webThickness');
      if (webEl && data.webThickness !== undefined && data.webThickness !== null && data.webThickness !== '') {
        webEl.value = data.webThickness;
      }
      const leverEl = document.getElementById('leverArm');
      if (leverEl) {
        leverEl.value = (data.leverArm !== undefined && data.leverArm !== null) ? data.leverArm : '';
      }
      const heatLenEl = document.getElementById('heatLength');
      if (heatLenEl) {
        const hasHeatLen = data.heatLengthMm !== undefined && data.heatLengthMm !== null && String(data.heatLengthMm).trim() !== '';
        heatLenEl.value = hasHeatLen ? data.heatLengthMm : '';
        this._heatLenManual = hasHeatLen;
      }
      const customAllowEl = document.getElementById('customAllowable');
      if (customAllowEl) {
        customAllowEl.value = (data.customAllowable !== undefined && data.customAllowable !== null) ? data.customAllowable : '';
      }
      const centerChk = document.getElementById('chkWeldCenter');
      const lenEl = document.getElementById('totalLength');
      const weldEl = document.getElementById('weldPosition');
      if (centerChk && lenEl && weldEl) {
        const L = parseFloat(lenEl.value) || 0;
        const D = parseFloat(weldEl.value) || 0;
        centerChk.checked = Math.abs(D - L / 2) < 0.01;
      }
      this.state.sketchMode = this.isPro ? '3d' : '2d';
      this.applyProRestrictions({ skipReset: Boolean(opts && opts.skipProReset) });
      this.syncHeatLengthFromWidth(false);
      this.togglePatternInputs();
      this.toggleTrailingInputs();
    },

    syncHeatLengthFromWidth(force) {
      const structType = document.getElementById('structureType')?.value || 'free';
      const plateTypes = ['free', 'panel', 'tjoint', 'clamped'];
      if (!plateTypes.includes(structType)) return;
      const widthEl = document.getElementById('memberWidth');
      const heatLenEl = document.getElementById('heatLength');
      if (!widthEl || !heatLenEl) return;
      if (!force && this._heatLenManual && String(heatLenEl.value || '').trim() !== '') return;
      const w = String(widthEl.value || '').trim();
      if (w) heatLenEl.value = w;
    },

    updateRestraintIfNeeded(force) {
      const el = document.getElementById('restraintFactor');
      if (!el || typeof HSCCalculator === 'undefined') return;
      if (!force && el.value) return;
      const level = document.getElementById('restraintLevel')?.value || 'low';
      const structType = document.getElementById('structureType')?.value || 'free';
      const thickness = document.getElementById('thickness')?.value || 15;
      const webThickness = document.getElementById('webThickness')?.value;
      el.value = HSCCalculator.getRecommendedRestraint(structType, thickness, level, webThickness).toFixed(2);
    },

    togglePatternInputs() {
      const pattern = document.getElementById('heatingPattern')?.value || 'line';
      const structType = document.getElementById('structureType')?.value || 'free';
      const t = parseFloat(document.getElementById('thickness')?.value) || 6;

      const veeGrp = document.getElementById('veeGroup');
      const widthVeeRow = document.getElementById('widthAndVeeRow');
      if (veeGrp) veeGrp.classList.toggle('hidden', pattern !== 'vee');
      if (widthVeeRow) widthVeeRow.classList.toggle('single-col', pattern === 'spot');

      const isFlangeWeb = (structType === 'tbar' || structType === 'hbeam');
      const webGrp = document.getElementById('webThicknessGroup');
      if (webGrp) webGrp.classList.toggle('hidden', !isFlangeWeb);

      const beamTypes = (typeof HSCCalculator !== 'undefined' && HSCCalculator.BEAM_TYPES)
        ? HSCCalculator.BEAM_TYPES
        : ['tbar', 'hbeam', 'box', 'tubular'];
      const needLever = beamTypes.includes(structType) && pattern !== 'vee';
      const leverGrp = document.getElementById('leverArmGroup');
      const leverEl = document.getElementById('leverArm');
      if (leverGrp) leverGrp.classList.toggle('hidden', !needLever);
      if (leverEl) leverEl.min = String(t);

      this.syncDynamicLabels({ structureType: structType, heatingPattern: pattern });

      const heatLenGrp = document.getElementById('heatLengthGroup');
      if (heatLenGrp) heatLenGrp.classList.toggle('hidden', pattern !== 'line');

      const tolStd = document.getElementById('toleranceStandard')?.value || 'en1090_c2';
      const customAllowGrp = document.getElementById('customAllowableGroup');
      const tolRow = document.getElementById('toleranceRow');
      if (customAllowGrp) customAllowGrp.classList.toggle('hidden', tolStd !== 'custom');
      if (tolRow) tolRow.classList.toggle('single-col', tolStd !== 'custom');
    },

    toggleTrailingInputs() {
      const method = document.getElementById('coolingMethod')?.value;
      const group = document.getElementById('trailingGroup');
      if (group) {
        group.classList.toggle('hidden', method !== 'trailingWater');
      }
    },

    applyI18n() {
      const d = this.getDict();
      if (d.appTitleFull) {
        document.title = `${d.appTitleFull} | AWS D1.1`;
      }
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (d[key] !== undefined) {
          el.textContent = d[key];
          if (el.tagName === 'OPTION') {
            el.dataset.origLabel = d[key];
          }
        }
      });
      document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = el.getAttribute('data-i18n-html');
        if (d[key] !== undefined) el.innerHTML = d[key];
      });
      document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const key = el.getAttribute('data-i18n-title');
        if (d[key] !== undefined) el.setAttribute('title', d[key]);
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (d[key] !== undefined) el.setAttribute('placeholder', d[key]);
      });
      this.syncRestraintOptionLabels();
      const printBtn = document.getElementById('btnPrintA4');
      if (printBtn && d.btnPrintA4) printBtn.dataset.origLabel = d.btnPrintA4;
      const qrShareBtn = document.getElementById('btnShareQr');
      if (qrShareBtn && d.btnShareQr) qrShareBtn.dataset.origLabel = d.btnShareQr;
      const beamLbl = document.getElementById('lblBeamPreset');
      if (beamLbl && d.lblBeamPreset) beamLbl.dataset.origLabel = d.lblBeamPreset;
      this.applyProRestrictions();
      this.syncRecordsToggleLabel();
    },

    syncRecordsToggleLabel() {
      const acc = document.getElementById('recordsAccordion');
      const btn = document.getElementById('recordsToggleBtn');
      if (!acc || !btn) return;
      const d = this.getDict();
      btn.textContent = acc.open ? (d.btnCollapse || '▲ 닫기') : (d.btnExpand || '▼ 펼치기');
    },

    syncCompanyBrandUI() {
      if (!root.CompanyBrand) return;
      const brandBtn = document.getElementById('btnCompanyBrandHsc');
      if (brandBtn) {
        const label = root.CompanyBrand.btnLabel(this.state.lang);
        brandBtn.textContent = this.isPro ? label : `🔒 ${label} (PRO)`;
      }
      const box = document.getElementById('printCompanyBrand');
      if (box) {
        const b = root.CompanyBrand.get();
        const safeName = (b.companyName || '').replace(/[<>&"]/g, '');
        const imgHtml = b.companyLogo ? `<img src="${b.companyLogo}" alt="${safeName}" />` : '';
        box.innerHTML = `${imgHtml}<span>${safeName}</span>`;
      }
    },

    syncRestraintOptionLabels() {
      const sel = document.getElementById('restraintLevel');
      if (!sel) return;
      const d = this.getDict();
      const isNarrow = window.innerWidth <= 600 || (sel.clientWidth > 0 && sel.clientWidth < 360);
      const shortMap = {
        low: 'Low Restraint',
        medium: 'Medium Restraint',
        high: 'High Restraint'
      };
      const fullMap = {
        low: d.optRestraintLow || shortMap.low,
        medium: d.optRestraintMedium || shortMap.medium,
        high: d.optRestraintHigh || shortMap.high
      };
      Array.from(sel.options).forEach((opt) => {
        if (shortMap[opt.value]) {
          const baseTxt = isNarrow ? shortMap[opt.value] : fullMap[opt.value];
          opt.dataset.origLabel = baseTxt;
          opt.textContent = baseTxt;
        }
      });
    },

    clearValidationErrors() {
      document.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
      document.querySelectorAll('.field-error-msg').forEach((el) => el.remove());
    },

    renderValidationErrors(errors) {
      const d = this.getDict();
      const setTxt = (id, txt) => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
      };
      setTxt('calcShrinkage', '-');
      setTxt('calcVertical', '-');
      setTxt('calcVerticalBoth', '-');

      ['tempSafetyBanner', 'distortionJudgmentBanner', 'cycleResultBox', 'warningsList', 'torchTimeInfo'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });

      ['btnSaveRecord', 'btnPrintA4', 'btnShareQr'].forEach((id) => {
        const btn = document.getElementById(id);
        if (btn) btn.disabled = true;
      });
      const csvBtn = document.getElementById('btnExportCSV');
      if (csvBtn) csvBtn.disabled = this.state.records.length === 0;

      (errors || []).forEach((err) => {
        const inputEl = document.getElementById(err.field);
        if (!inputEl) return;
        const box = inputEl.closest('.input-box') || inputEl;
        box.classList.add('is-invalid');
        const fieldWrap = inputEl.closest('.form-field');
        if (fieldWrap) {
          const msgEl = document.createElement('div');
          msgEl.className = 'field-error-msg';
          msgEl.textContent = err.code === 'min'
            ? (d.errMin || 'Must be at least {min}').replace('{min}', String(err.min))
            : (d.errInvalid || 'Enter a valid value');
          fieldWrap.appendChild(msgEl);
        }
      });
    },

    renderWarnings(res) {
      const box = document.getElementById('warningsList');
      if (!box) return;
      const d = this.getDict();
      const map = {
        TEMP_OVER_LIMIT: 'warnTempOverLimit',
        BLUE_HEAT_RANGE: 'warnBlueHeat',
        TRAILING_WATER_315: 'warnTrailingWater315',
        WATER_COOL_315: 'warnWaterCool315',
        OVER_CORRECTION: 'warnOverCorrection',
        STEP_TOO_COARSE: 'warnStepTooCoarse',
        CYCLES_EXCEED: 'warnCyclesExceed',
        NO_EFFECT: 'warnNoEffect',
        C_CLAMPED: 'warnCClamped',
        D_CLAMPED: 'warnDClamped',
        ROTATION_EXCEED: 'warnRotationExceed',
        CALC_MODE_EMPIRICAL: 'warnCalcModeEmpirical',
        VEE_EXCEEDS_WIDTH: 'warnVeeExceedsWidth',
        DUPLEX_FLAME_PROHIBITED: 'warnDuplexFlameProhibited',
        DUPLEX_SIGMA_RISK: 'warnDuplexSigmaRisk',
        DUPLEX_475_RISK: 'warnDuplex475Risk',
        DUPLEX_ELASTIC_NO_EFFECT: 'warnDuplexElasticNoEffect'
      };
      const items = (res.warnings || []).filter((w) => map[w.code]);
      if (items.length === 0) {
        box.classList.add('hidden');
        box.innerHTML = '';
        return;
      }
      box.classList.remove('hidden');
      box.innerHTML = items.map((w) => {
        const raw = d[map[w.code]] || w.code;
        const txt = raw
          .replace('{limit}', String(res.maxTempLimit || 650))
          .replace('{n}', String(res.recCycles || 0));
        const cls = w.level === 'info' ? 'info' : 'warn';
        const icon = w.level === 'info' ? 'ℹ️ ' : '⚠️ ';
        return `<div class="warn-item ${cls}">${icon}${txt}</div>`;
      }).join('');
    },

    updateAll() {
      if (typeof HSCCalculator === 'undefined') return;
      this.clearValidationErrors();
      const params = this.readFormValues();
      const isHighSample = !this.isPro && !FREE_ALLOWED.restraintLevel.includes(params.restraintLevel);
      const isStructSample = !this.isPro && !FREE_ALLOWED.structureType.includes(params.structureType);
      const isProSample = isHighSample || isStructSample;
      const showQrNotice = !this.isPro && Boolean(this._showQrProNotice);
      const showBanner = isProSample || showQrNotice;
      const highBanner = document.getElementById('proHighSampleBanner');
      if (highBanner) {
        highBanner.classList.toggle('hidden', !showBanner);
        if (showBanner) {
          const msg = isStructSample
            ? this.t('proSampleStructMsg')
            : (isHighSample ? this.t('proSampleHighMsg') : this.t('proSampleQrMsg'));
          highBanner.innerHTML = `<span>🔒 ${msg}</span><button type="button" class="pro-upgrade-pill" onclick="HSCApp.openLicenseModal()">${this.t('btnUpgradePro')}</button>`;
        }
      }
      const res = HSCCalculator.calculateStraightening(
        isProSample ? getProSampleParams({ structureType: params.structureType, restraintLevel: params.restraintLevel }) : params
      );

      if (!res.valid) {
        this.state.lastResult = null;
        this.syncPrintProjectMeta(params);
        this.renderValidationErrors(res.errors);
        return;
      }

      ['tempSafetyBanner', 'distortionJudgmentBanner', 'torchTimeInfo'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('hidden');
      });
      ['btnSaveRecord', 'btnPrintA4', 'btnShareQr', 'btnExportCSV'].forEach((id) => {
        const btn = document.getElementById(id);
        if (btn) btn.disabled = false;
      });

      this.state.lastResult = res;
      if (!isProSample && typeof HSCDataStore !== 'undefined') {
        if (this._saveTimer) clearTimeout(this._saveTimer);
        this._saveTimer = setTimeout(() => {
          HSCDataStore.saveLastState(params);
        }, 250);
      }

      this.renderResults(res);
      this.renderWarnings(res);
      this.syncPrintProjectMeta(params);
      this.syncDynamicLabels(res);
      this.scheduleSketchRender(res);
    },

    renderPrintQr(params, isSample) {
      const box = document.getElementById('printQrBox');
      const cap = document.getElementById('printQrCaption');
      if (!box || !root.HSCQrCode) return;
      const srcParams = params || this.readFormValues();
      const url = root.HSCQrCode.buildShareUrl(srcParams, 'https://hsc.iskorea.org/') || 'https://hsc.iskorea.org/';
      const png = (typeof root.HSCQrCode.toDataUrl === 'function')
        ? root.HSCQrCode.toDataUrl(url, 180)
        : '';
      if (png) {
        box.innerHTML = `<img src="${png}" alt="QR Code" class="print-qr-img" />`;
      } else {
        box.innerHTML = root.HSCQrCode.toSvg(url, 52);
      }
      if (cap) {
        cap.textContent = isSample ? 'SAMPLE · PRO' : (this.getDict().lblPrintQrHint || 'QR · 3D/Specs');
      }
    },

    syncPrintProjectMeta(params) {
      const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = (val && String(val).trim()) ? String(val).trim() : '-';
      };
      setTxt('printProjectVal', params.projectName);
      setTxt('printBlockVal', params.blockNo);
      setTxt('printDrawingVal', params.drawingNo);
      if (this.isPro) {
        this.renderPrintQr(params, false);
      } else {
        this.renderPrintQr(PRO_SAMPLE_PRINT, true);
      }
    },

    syncDynamicLabels(res) {
      const d = this.getDict();
      const setTxt = (id, txt) => {
        const el = document.getElementById(id);
        if (el && txt) el.textContent = txt;
      };
      // 형상별 치수 라벨 정합화
      if (res.structureType === 'flange') {
        setTxt('lblDimL', d.lblDimLFlange || d.cvsFlangeWidth || d.lblDimL);
        setTxt('lblThickness', d.lblThickFlange || d.lblThickness);
      } else if (res.structureType === 'tbar' || res.structureType === 'hbeam') {
        setTxt('lblDimL', d.lblDimL);
        setTxt('lblThickness', d.lblThickFlange || d.lblThickness);
      } else if (res.structureType === 'panel') {
        setTxt('lblDimL', d.lblDimLPanel || d.lblDimL);
        setTxt('lblThickness', d.lblThickness);
      } else {
        setTxt('lblDimL', d.lblDimL);
        setTxt('lblThickness', d.lblThickness);
      }
      // 가열 패턴별 폭·결과 라벨 정합화
      if (res.heatingPattern === 'vee') {
        setTxt('lblWidth', d.lblWidthVee || d.lblWidth);
        setTxt('lblResSingle', d.resSingleVee || d.resSingle);
      } else if (res.heatingPattern === 'spot') {
        setTxt('lblWidth', d.lblWidthSpot || d.lblWidth);
        setTxt('lblResSingle', d.resSingleSpot || d.resSingle);
      } else {
        setTxt('lblWidth', d.lblWidth);
        setTxt('lblResSingle', d.resSingle);
      }
    },

    scheduleSketchRender(res) {
      if (this._sketchRafId !== null && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(this._sketchRafId);
      }
      if (typeof requestAnimationFrame === 'function') {
        this._sketchRafId = requestAnimationFrame(() => {
          this._sketchRafId = null;
          this.renderSketch(res);
        });
      } else {
        this.renderSketch(res);
      }
    },

    renderResults(res) {
      const d = this.getDict();

      // 온도 안전 배너 (강종별 허용 온도 · 듀플렉스 금지 경고 · 청열 취성 구간 동적 반영)
      const bannerEl = document.getElementById('tempSafetyBanner');
      if (bannerEl) {
        if (res.isDuplex) {
          bannerEl.className = 'status-banner fail';
          bannerEl.textContent = d.warnDuplexBanner || (d.warnTemp || '').replace(/650/g, String(res.maxTempLimit || 300));
        } else if (!res.isTempSafe) {
          bannerEl.className = 'status-banner fail';
          bannerEl.textContent = (d.warnTemp || '').replace(/650/g, String(res.maxTempLimit || 650));
        } else if (res.isBlueHeatRange) {
          bannerEl.className = 'status-banner fail';
          bannerEl.textContent = d.warnBlueHeat || '';
        } else {
          bannerEl.className = 'status-banner pass';
          bannerEl.textContent = (d.safeTemp || '').replace(/650/g, String(res.maxTempLimit || 650));
        }
      }

      // 듀플렉스 전용 교정 우선순위·야금학적 주의 안내 카드
      const duplexCard = document.getElementById('duplexAdvisoryCard');
      if (duplexCard) {
        duplexCard.classList.toggle('hidden', !res.isDuplex);
        duplexCard.innerHTML = res.isDuplex ? (d.duplexAdvisoryHtml || '') : '';
      }

      // A4 출력물 안전 수칙 및 작업 전/후 QC 체크리스트 강종별 동적 전환
      const printNoteBody = document.getElementById('printNoteBody');
      if (printNoteBody) {
        printNoteBody.innerHTML = res.isDuplex ? (d.printNoteBodyDuplex || d.printNoteBody || '') : (d.printNoteBody || '');
      }
      const printQcGrid = document.getElementById('printQcGrid');
      if (printQcGrid) {
        printQcGrid.classList.toggle('print-qc-duplex', Boolean(res.isDuplex));
        if (res.isDuplex) {
          printQcGrid.innerHTML = [
            d.printQcDuplexApproval,
            d.printQcDuplexTemp,
            d.printQcDuplexClean,
            d.printQcDuplexDim,
            d.printQcDuplexNdt,
            d.printQcDuplexMeta
          ].filter(Boolean).map((txt) => `<span>☐ ${txt}</span>`).join('');
        } else {
          printQcGrid.innerHTML = [d.printQcTemp, d.printQcCool, d.printQcNdt]
            .filter(Boolean).map((txt) => `<span>☐ ${txt}</span>`).join('');
        }
      }

      // 강재 발광 색상 가이드 갱신
      if (res.heatColor) {
        const chip = document.getElementById('steelColorChip');
        const txt = document.getElementById('steelColorText');
        const marker = document.getElementById('steelColorMarker');
        const colorLabelMap = {
          black: d.colorBlack || 'Black Heat (< 290°C)',
          blue: d.colorBlue || 'Blue Heat (290~380°C)',
          faintRed: d.colorFaintRed || 'Faint Dark Red (380~520°C)',
          darkRed: d.colorDarkRed || 'Dark Red · Optimal (520~600°C)',
          dullRed: d.colorDullRed || 'Dull Red · Upper Limit (600~650°C)',
          overheat: d.colorOverheat || 'Bright Red · Overheat (> 650°C)'
        };
        if (res.isDuplex) {
          const dupColor = res.T_target >= 600
            ? { hex: '#dc2626', label: d.colorDuplexSigma || colorLabelMap.overheat }
            : res.T_target > 300
              ? { hex: '#ea580c', label: d.colorDuplex475 || colorLabelMap.overheat }
              : { hex: '#475569', label: d.colorDuplexSafe || colorLabelMap.black };
          if (chip) chip.style.backgroundColor = dupColor.hex;
          if (txt) txt.textContent = `${res.T_target}°C — ${dupColor.label}`;
        } else {
          if (chip) chip.style.backgroundColor = res.heatColor.hex;
          if (txt) txt.textContent = `${res.T_target}°C — ${colorLabelMap[res.heatColor.key] || ''}`;
        }
        if (marker) marker.style.left = `${res.heatColor.pct}%`;
        const spectrumEl = document.getElementById('steelColorSpectrum');
        if (spectrumEl) spectrumEl.setAttribute('aria-valuenow', String(Math.round(res.T_target)));
      }

      // 국제 규격 초기 변형 합/부 판정 배너 (구체적 근거 포함)
      const judgeEl = document.getElementById('distortionJudgmentBanner');
      if (judgeEl) {
        judgeEl.className = 'status-banner ' + (res.isDistortionPass ? 'pass' : 'fail');
        const tpl = res.isDistortionPass
          ? (d.distPassFmt || '')
          : (res.isDuplex ? (d.distFailDuplexFmt || d.distFailFmt || '') : (d.distFailFmt || ''));
        const mainMsg = tpl
          .replace('{init}', res.initDistortion.toFixed(1))
          .replace('{allow}', res.allowableDistortion.toFixed(1));
        const basisTpl = res.isDistortionPass ? (d.distPassBasisFmt || '') : (d.distFailBasisFmt || '');
        const basisMsg = basisTpl
          .replace('{std}', res.distortionStdCode || '')
          .replace('{expr}', res.distortionFormulaExpr || '')
          .replace('{allow}', res.allowableDistortion.toFixed(2))
          .replace('{margin}', Math.abs(res.distortionMargin || 0).toFixed(2));
        judgeEl.innerHTML = `<div>${mainMsg}</div>${basisMsg ? `<div class="judge-basis">${basisMsg}</div>` : ''}`;
      }

      // 수치 결과
      const setTxt = (id, txt) => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
      };
      setTxt('calcShrinkage', res.deltaL.toFixed(3));
      setTxt('calcVertical', res.deltaVertical.toFixed(3));
      setTxt('calcVerticalBoth', res.applyVertical.toFixed(3));

      const bothCard = document.getElementById('bothToesCard');
      const tjointNote = document.getElementById('tjointNote');
      const singleOnly = Boolean(res.isSingleSide || res.isTjoint);
      if (bothCard) bothCard.classList.toggle('hidden', singleOnly);
      if (tjointNote) {
        tjointNote.classList.toggle('hidden', !singleOnly);
        if (res.heatingPattern === 'vee') {
          let veeTxt = (d.veeInfoFmt || d.noteVeeSpot || '')
            .replace('{deg}', String(res.veeAngleDeg || 0))
            .replace('{depth}', String(res.veeDepth || 150));
          if (res.fhwaVeeRef && d.fhwaVeeRefFmt) {
            veeTxt += ' · ' + d.fhwaVeeRefFmt
              .replace('{mrad}', String(res.fhwaVeeRef.phiMrad))
              .replace('{dv}', res.fhwaVeeRef.deltaV.toFixed(3));
          }
          tjointNote.textContent = veeTxt;
        } else if (res.heatingPattern === 'spot') {
          let spotTxt = (d.spotInfoFmt || d.noteVeeSpot || '')
            .replace('{dia}', String(res.W_heat || 50))
            .replace('{pitch}', String(res.spotPitchMm || 125));
          if (res.spotLayout && res.spotLayout.totalSpots > 0) {
            const layoutNote = (d.spotLayoutFmt || '({rows}x{cols})')
              .replace('{rows}', String(res.spotLayout.rows))
              .replace('{cols}', String(res.spotLayout.spotsPerRow));
            spotTxt += ` · ${d.cycleRecSpot || 'Spots'}: ${res.spotLayout.totalSpots} ${d.spotUnit || ''} ${layoutNote}`;
          }
          tjointNote.textContent = spotTxt;
        } else if (res.structureType === 'flange') {
          tjointNote.textContent = d.noteFlange || d.noteTjoint || '';
        } else {
          tjointNote.textContent = d.noteTjoint || '';
        }
      }

      // 권장 가열 횟수 및 잔류 처짐 (규격 합격 시 교정 불필요하므로 숨김)
      const cycleBox = document.getElementById('cycleResultBox');
      if (cycleBox) {
        if (!res.isDistortionPass && res.applyVertical > 0 && res.initDistortion > 0) {
          cycleBox.classList.remove('hidden');
          if (res.isDuplex) {
            setTxt('lblCycleRec', d.cycleRec || 'Recommended Cycles');
            setTxt('recCyclesVal', d.duplexCycleHeld || '보류 (기계적 교정 우선)');
            setTxt('remainDistVal', d.duplexRemainHeld || '기계적 교정 후 재측정');
            const lastWRow = document.getElementById('lastPassWidthRow');
            if (lastWRow) lastWRow.classList.add('hidden');
            const warnEl = document.getElementById('overCorrectWarn');
            if (warnEl) warnEl.classList.add('hidden');
          } else {
            if (res.heatingPattern === 'spot' && res.spotLayout) {
              setTxt('lblCycleRec', d.cycleRecSpot || d.cycleRec || 'Recommended Spots');
              const layoutNote = (d.spotLayoutFmt || '({rows}x{cols})')
                .replace('{rows}', String(res.spotLayout.rows))
                .replace('{cols}', String(res.spotLayout.spotsPerRow));
              setTxt('recCyclesVal', `${res.spotLayout.totalSpots} ${d.spotUnit || ''} ${layoutNote}`);
            } else if (res.heatingPattern === 'vee') {
              setTxt('lblCycleRec', d.cycleRecVee || d.cycleRec || 'Recommended Vee Cycles');
              setTxt('recCyclesVal', `${res.recCycles} ${d.cycleUnit || ''}`);
            } else {
              setTxt('lblCycleRec', d.cycleRec || 'Recommended Cycles');
              setTxt('recCyclesVal', `${res.recCycles} ${d.cycleUnit || ''}`);
            }
            setTxt('remainDistVal', `${res.remainDistortion.toFixed(3)} mm`);
            const lastWRow = document.getElementById('lastPassWidthRow');
            if (lastWRow) {
              const showLastW = res.lastPassWidthMm !== null && res.lastPassWidthMm !== undefined;
              lastWRow.classList.toggle('hidden', !showLastW);
              if (showLastW) {
                setTxt('lastPassWidthVal', `${res.lastPassWidthMm} mm`);
              }
            }
            const warnEl = document.getElementById('overCorrectWarn');
            if (warnEl) {
              warnEl.classList.toggle('hidden', !res.isOverCorrection);
              warnEl.innerHTML = d.warnOver || '';
            }
          }
        } else {
          cycleBox.classList.add('hidden');
        }
      }

      // 권장 토치 화구, 선상 가열 권장 속도 및 예상 소요 시간 갱신
      if (res.workEst) {
        const recWTxt = res.workEst.recWidthRange ? ` · W≈${res.workEst.recWidthRange}` : '';
        setTxt('torchTipVal', `${res.workEst.tipSpec}${recWTxt}`);
        const recWBtn = document.getElementById('btnApplyRecWidth');
        if (recWBtn && res.workEst.recWidthMm) {
          recWBtn.textContent = (d.btnApplyRecWidth || 'Apply Rec. W ({w}mm)').replace('{w}', String(res.workEst.recWidthMm));
        }
        const speedRow = document.getElementById('lineSpeedRow');
        if (speedRow) {
          const isLine = res.heatingPattern === 'line';
          speedRow.classList.toggle('hidden', !isLine);
          if (isLine) {
            setTxt('lineSpeedVal', `${res.workEst.lineSpeedRec} mm/min (${res.workEst.lineSpeedRange})`);
          }
        }
        const minUnit = d.unitMin || 'min';
        const timeTxt = res.workEst.totalEstMin > 0
          ? `${res.workEst.cycleMin} ${minUnit}/cycle · ${d.lblTotal || 'Total'} ~${res.workEst.totalEstMin} ${minUnit}`
          : `${res.workEst.cycleMin} ${minUnit}/cycle (${d.lblHeatCool || 'Heat+Cool'})`;
        setTxt('workTimeVal', timeTxt);
      }
    },

    renderSketch(res) {
      const canvas = document.getElementById('straighteningSketch');
      const d = this.getDict();
      const isDark = this.state.theme === 'dark';
      if (this.state.sketchMode === '3d' && typeof HSCSketch3D !== 'undefined') {
        if (!this.isPro && typeof HSCCalculator !== 'undefined') {
          const sampleRes = HSCCalculator.calculateStraightening(PRO_SAMPLE_3D);
          HSCSketch3D.draw(canvas, sampleRes.valid ? sampleRes : res, d, isDark, { ...this.state.view3d, isSample: true });
          return;
        }
        HSCSketch3D.draw(canvas, res, d, isDark, this.state.view3d);
        return;
      }
      if (typeof HSCSketch !== 'undefined') {
        HSCSketch.draw(canvas, res, d, isDark);
      }
    },

    buildRecordSnapshot() {
      const params = this.readFormValues();
      const res = this.state.lastResult || HSCCalculator.calculateStraightening(params);
      if (!res || !res.valid) return null;
      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const savedAt = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

      return {
        savedAt,
        projectName: params.projectName || '',
        blockNo: params.blockNo || '',
        drawingNo: params.drawingNo || '',
        restraintLevel: res.restraintLevel,
        structureType: params.structureType,
        steelGrade: res.steelGrade,
        calcMode: res.calcMode || 'conservative',
        weldSide: res.weldSide,
        heatingPattern: res.heatingPattern,
        leverArm_mm: res.leverArm,
        heatLength_mm: params.heatLengthMm || '',
        toleranceStandard: res.toleranceStandard || 'en1090_c2',
        customAllowable_mm: params.customAllowable || '',
        veeDepth_mm: res.veeDepth,
        thickness_mm: res.t,
        webThickness_mm: (params.structureType === 'tbar' || params.structureType === 'hbeam') ? res.webThickness : '',
        totalLength_mm: res.L,
        memberWidth_mm: res.memberWidth || '',
        weldPosition_mm: res.D,
        initialDistortion_mm: res.initDistortion,
        restraintFactor: res.c,
        targetTemp_C: res.T_target,
        heatWidth_mm: res.W_heat,
        coolingMethod: res.coolMethod,
        deltaL_mm: res.deltaL.toFixed(3),
        deltaVerticalSingle_mm: res.deltaVertical.toFixed(3),
        deltaVerticalBoth_mm: res.applyVertical.toFixed(3),
        recommendedCycles: res.recCycles,
        remainingDistortion_mm: res.remainDistortion.toFixed(3),
        rawParams: params
      };
    },

    saveCurrentRecord() {
      if (typeof HSCDataStore === 'undefined') return;
      if (this.isProSampleState()) {
        this.openLicenseModal();
        return;
      }
      if (!this.state.lastResult || !this.state.lastResult.valid) return;
      if (!HSCDataStore.canAddRecord(this.isPro)) {
        alert(this.t('alertFreeSaveLimit', { max: HSCDataStore.getMaxRecords(false) }));
        this.openLicenseModal();
        return;
      }
      const snap = this.buildRecordSnapshot();
      HSCDataStore.saveLastState(snap.rawParams);
      this.state.records = HSCDataStore.addRecord(snap, this.isPro);
      this.renderRecords();
      alert(this.getDict().alertSave || 'Saved');
    },

    loadLastSaved() {
      if (typeof HSCDataStore === 'undefined') return;
      const last = HSCDataStore.getLastState();
      if (!last) {
        alert(this.getDict().alertNoData || 'No saved data');
        return;
      }
      this.applyFormValues(last);
      this.updateAll();
      alert(this.getDict().alertLoad || 'Loaded');
    },

    exportRecordsCSV() {
      if (typeof HSCDataStore === 'undefined') return;
      if (this.isProSampleState() && !this.state.records.length) {
        this.openLicenseModal();
        return;
      }
      const snap = this.buildRecordSnapshot();
      if (!this.state.records.length && !snap) {
        alert(this.getDict().alertNoData || 'No data');
        return;
      }
      HSCDataStore.exportCSV(this.state.records, snap);
    },

    exportRecordsJSON() {
      if (typeof HSCDataStore === 'undefined') return;
      HSCDataStore.exportJSON(this.state.records);
    },

    importRecordsJSON(file) {
      if (typeof HSCDataStore === 'undefined' || !file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const merged = HSCDataStore.importJSON(String(reader.result || ''), this.isPro);
        if (!merged) {
          alert(this.getDict().alertImportErr || 'Invalid JSON file');
          return;
        }
        this.state.records = merged;
        this.renderRecords();
        alert(this.getDict().alertImportOk || 'Backup restored');
      };
      reader.readAsText(file, 'utf-8');
    },

    clearAllRecords() {
      if (typeof HSCDataStore === 'undefined') return;
      if (!confirm(this.getDict().confirmClearAll || 'Delete all?')) return;
      this.state.records = HSCDataStore.clearRecords();
      this.renderRecords();
    },

    renderRecords() {
      if (!root.HSCRecordsUI) return;
      const q = document.getElementById('recordSearchInput')?.value || '';
      root.HSCRecordsUI.renderRecords(
        this.state.records,
        this.getDict(),
        (i) => {
          const rec = this.state.records[i];
          if (rec && rec.rawParams) {
            this.applyFormValues(rec.rawParams);
            this.updateAll();
          }
        },
        (i) => {
          this.state.records = HSCDataStore.deleteRecord(i);
          this.renderRecords();
        },
        q,
        typeof HSCDataStore !== 'undefined' ? HSCDataStore.getMaxRecords(this.isPro) : 5
      );
    },

    switchSketchForPrint(entering) {
      if (entering) {
        if (this.state.sketchMode === '3d') {
          this._restore3dAfterPrint = true;
          this.state.sketchMode = '2d';
          if (typeof this._sync3dButtons === 'function') this._sync3dButtons();
        }
        if (!this.isPro && !this._isSamplePrinting && typeof HSCCalculator !== 'undefined') {
          this._savedBeforeSamplePrint = this.readFormValues();
          this._isSamplePrinting = true;
          this.applyFormValues(PRO_SAMPLE_PRINT);
          const sampleRes = HSCCalculator.calculateStraightening(PRO_SAMPLE_PRINT);
          if (sampleRes && sampleRes.valid) {
            this.renderResults(sampleRes);
            this.renderWarnings(sampleRes);
            this.syncPrintProjectMeta(PRO_SAMPLE_PRINT);
            try { this.renderPrintQr(PRO_SAMPLE_PRINT, true); } catch (e) {}
            this.syncDynamicLabels(sampleRes);
            try { this.renderSketch(sampleRes); } catch (e) {}
          }
          const wm = document.getElementById('printProWatermark');
          if (wm) wm.classList.remove('hidden');
        } else if (this.isPro && this.state.lastResult) {
          try { this.renderPrintQr(this.readFormValues(), false); } catch (e) {}
          try { this.renderSketch(this.state.lastResult); } catch (e) {}
        }
      } else {
        if (this._isSamplePrinting) {
          this._isSamplePrinting = false;
          const prev = this._savedBeforeSamplePrint;
          this._savedBeforeSamplePrint = null;
          if (prev) this.applyFormValues(prev);
          this.updateAll();
        }
        if (this._restore3dAfterPrint) {
          this._restore3dAfterPrint = false;
          this.state.sketchMode = '3d';
          if (typeof this._sync3dButtons === 'function') this._sync3dButtons();
          if (this.state.lastResult) this.scheduleSketchRender(this.state.lastResult);
        }
      }
    },

    openQrShareModal() {
      if (!this.isPro) {
        this.openProSamplePreview('qrShare');
        return;
      }
      if (!root.HSCQrCode || !this.state.lastResult || !this.state.lastResult.valid) return;
      const modal = document.getElementById('subPageModal');
      const title = document.getElementById('subPageTitle');
      const body = document.getElementById('subPageBody');
      if (!modal || !title || !body) return;

      const d = this.getDict();
      const params = this.readFormValues();
      const res = this.state.lastResult;
      const url = root.HSCQrCode.buildShareUrl(params, 'https://hsc.iskorea.org/') || 'https://hsc.iskorea.org/';
      const png = (typeof root.HSCQrCode.toDataUrl === 'function')
        ? root.HSCQrCode.toDataUrl(url, 240)
        : '';
      const svg = !png ? root.HSCQrCode.toSvg(url, 196) : '';
      const qrMarkup = png
        ? `<img src="${png}" alt="QR Code" class="qr-share-img" />`
        : svg;

      const structSel = document.getElementById('structureType');
      const rawStruct = structSel && structSel.selectedOptions && structSel.selectedOptions[0]
        ? (structSel.selectedOptions[0].dataset.origLabel || structSel.selectedOptions[0].textContent || res.structureType)
        : res.structureType;
      const structLabel = String(rawStruct || '').replace(/^🔒\s*/, '').replace(/\s*\(PRO\)$/, '').trim();
      const chips = [];
      if (params.projectName && String(params.projectName).trim()) {
        chips.push(String(params.projectName).trim());
      }
      if (params.blockNo && String(params.blockNo).trim()) {
        chips.push(String(params.blockNo).trim());
      }
      if (structLabel) chips.push(structLabel);
      if (params.structureType === 'tbar' || params.structureType === 'hbeam') {
        chips.push(`L=${res.L} · tf=${res.t} · tw=${res.webThickness || res.t} mm`);
      } else {
        chips.push(`${res.L} × ${res.memberWidth || '-'} × ${res.t} mm`);
      }
      chips.push(`${res.T_target}°C · W=${res.W_heat}mm`);
      if (!res.isDistortionPass && res.applyVertical > 0 && res.initDistortion > 0) {
        if (res.heatingPattern === 'spot' && res.spotLayout) {
          chips.push(`${res.spotLayout.totalSpots} ${d.spotUnit || ''}`.trim());
        } else {
          chips.push(`${res.recCycles} ${d.cycleUnit || ''}`.trim());
        }
      }
      const chipHtml = chips.map((c) => `<span class="qr-share-chip">${this.escapeHtmlAttr(c)}</span>`).join('');
      const summaryText = chips.join(' | ');
      const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

      title.textContent = this.t('qrShareModalTitle');
      body.innerHTML = `
        <div class="qr-share-card">
          <div class="qr-share-img-wrap">${qrMarkup}</div>
          <div class="qr-share-summary">${chipHtml}</div>
        </div>
        <input type="text" id="qrShareUrlInput" class="qr-share-url-input" readonly value="${this.escapeHtmlAttr(url)}" aria-label="Share URL" />
        <div class="qr-share-actions">
          <button type="button" id="btnCopyShareUrl" class="qr-act-btn primary">${this.t('btnCopyShareUrl')}</button>
          ${png ? `<button type="button" id="btnDownloadQrPng" class="qr-act-btn">${this.t('btnDownloadQrPng')}</button>` : ''}
          ${canNativeShare ? `<button type="button" id="btnNativeShare" class="qr-act-btn">${this.t('btnNativeShare')}</button>` : ''}
        </div>
        <div id="qrShareStatus" class="qr-share-status"></div>
        <p class="qr-share-hint">${this.t('qrShareModalHint')}</p>
        <button type="button" style="background:#111827; color:#fff; border:none; width:100%; padding:11px; border-radius:8px; font-size:13px; font-weight:800; cursor:pointer;" onclick="HSCApp.closeModal()">${this.t('btn_close_x')}</button>
      `;

      const statusEl = document.getElementById('qrShareStatus');
      const urlInput = document.getElementById('qrShareUrlInput');
      const copyBtn = document.getElementById('btnCopyShareUrl');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const done = () => {
            if (statusEl) statusEl.textContent = this.t('alertShareUrlCopied');
          };
          const fallbackCopy = () => {
            if (urlInput) {
              urlInput.focus();
              urlInput.select();
              try {
                document.execCommand('copy');
                done();
              } catch (e) {}
            }
          };
          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(url).then(done).catch(fallbackCopy);
          } else {
            fallbackCopy();
          }
        });
      }
      const dlBtn = document.getElementById('btnDownloadQrPng');
      if (dlBtn && png) {
        dlBtn.addEventListener('click', () => {
          const now = new Date();
          const pad = (n) => String(n).padStart(2, '0');
          const dStr = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
          const metaRaw = String(params.blockNo || params.projectName || res.structureType || 'HSC')
            .trim()
            .replace(/[^a-zA-Z0-9_-]+/g, '_')
            .slice(0, 24) || 'HSC';
          const a = document.createElement('a');
          a.href = png;
          a.download = `HSC_QR_${metaRaw}_${dStr}.png`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      }
      const nativeBtn = document.getElementById('btnNativeShare');
      if (nativeBtn && canNativeShare) {
        nativeBtn.addEventListener('click', () => {
          navigator.share({
            title: this.t('appTitleShort'),
            text: summaryText,
            url
          }).catch(() => {});
        });
      }
      modal.classList.remove('hidden');
    },

    printA4Sheet() {
      if (this.isPro && (!this.state.lastResult || !this.state.lastResult.valid)) return;
      this.switchSketchForPrint(true);
      if (root.HSCRecordsUI) root.HSCRecordsUI.printA4Sheet();
    }
  };

  if (root.__HSC_MODULES__ && root.__HSC_MODULES__.authLicense) {
    root.__HSC_MODULES__.authLicense.apply(App);
  }
  root.HSCApp = App;
  root.MainController = App;
  document.addEventListener('DOMContentLoaded', () => App.init());
})(typeof window !== 'undefined' ? window : globalThis);
