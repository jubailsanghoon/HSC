/**
 * shared-header-kit/header-kit.js
 * 공용 표준 상단 헤더 키트 자바스크립트 모듈 (v1.0)
 */

const HeaderKit = (() => {
    let _config = {
        version: "v2.4",
        isPro: false,
        defaultLang: "ko",
        onThemeChange: null,
        onLanguageChange: null,
        onLicenseClick: null,
        onHelpClick: null
    };

    let _currentLang = "ko";
    let _isPro = false;
    let _theme = "light";

    const LANG_FLAGS = {
        ko: "shared-header-kit/icons/flag_ko.png",
        en: "shared-header-kit/icons/flag_en.png",
        zh: "shared-header-kit/icons/flag_zh.png",
        ja: "shared-header-kit/icons/flag_ja.png",
        es: "shared-header-kit/icons/flag_es.png",
        vi: "shared-header-kit/icons/flag_vi.svg",
        id: "shared-header-kit/icons/flag_id.svg",
        th: "shared-header-kit/icons/flag_th.svg",
        hi: "shared-header-kit/icons/flag_hi.svg",
        bn: "shared-header-kit/icons/flag_bn.svg",
        pt: "shared-header-kit/icons/flag_pt.svg",
        tr: "shared-header-kit/icons/flag_tr.svg",
        de: "shared-header-kit/icons/flag_de.svg",
        pl: "shared-header-kit/icons/flag_pl.svg"
    };

    const NET_STATUS_I18N = {
        ko: { online: "🌐 온라인 연결됨 (오프라인 실행 자동 지원)", offline: "📴 오프라인 실행 모드 작동 중" },
        en: { online: "🌐 Online (Offline Mode Ready)", offline: "📴 Running in Offline Mode" },
        zh: { online: "🌐 已联网（支持离线自动运行）", offline: "📴 正在离线模式下运行" },
        ja: { online: "🌐 オンライン接続中（オフライン対応）", offline: "📴 オフラインモードで動作中" },
        es: { online: "🌐 En línea (Modo sin conexión listo)", offline: "📴 Ejecutando en modo sin conexión" },
        vi: { online: "🌐 Đã kết nối (Sẵn sàng ngoại tuyến)", offline: "📴 Đang chạy chế độ ngoại tuyến" },
        id: { online: "🌐 Terhubung (Siap mode luring)", offline: "📴 Berjalan dalam mode luring" },
        th: { online: "🌐 เชื่อมต่อแล้ว (พร้อมใช้งานออฟไลน์)", offline: "📴 กำลังทำงานในโหมดออฟไลน์" },
        hi: { online: "🌐 ऑनलाइन (ऑफ़लाइन मोड तैयार)", offline: "📴 ऑफ़लाइन मोड में चल रहा है" },
        bn: { online: "🌐 অনলাইন (অফলাইন মোড প্রস্তুত)", offline: "📴 অফলাইন মোডে চলছে" },
        pt: { online: "🌐 Online (Modo offline pronto)", offline: "📴 Executando no modo offline" },
        tr: { online: "🌐 Çevrimiçi (Çevrimdışı mod hazır)", offline: "📴 Çevrimdışı modda çalışıyor" },
        de: { online: "🌐 Online (Offline-Modus bereit)", offline: "📴 Läuft im Offline-Modus" },
        pl: { online: "🌐 Online (Tryb offline gotowy)", offline: "📴 Działa w trybie offline" }
    };

    const LANG_DOWNLOAD_I18N = {
        ko: { loading: "🌐 초기 언어팩을 다운로드하고 있습니다... (최초 1회)", done: "✅ 언어팩 다운로드 완료 (오프라인 저장됨)", error: "⚠️ 언어팩 로드 실패 — 기본 언어로 표시됩니다" },
        en: { loading: "🌐 Downloading initial language pack... (one-time)", done: "✅ Language pack ready (cached offline)", error: "⚠️ Failed to load language pack — using fallback" },
        zh: { loading: "🌐 正在下载初始语言包...（仅首次）", done: "✅ 语言包下载完成（已离线缓存）", error: "⚠️ 语言包加载失败 — 使用默认语言" },
        ja: { loading: "🌐 初回言語パックをダウンロード中...（初回のみ）", done: "✅ 言語パック適用完了（オフライン保存済）", error: "⚠️ 言語パックの読み込みに失敗しました" },
        es: { loading: "🌐 Descargando paquete de idioma inicial... (única vez)", done: "✅ Idioma listo (guardado sin conexión)", error: "⚠️ Error al cargar idioma — usando respaldo" },
        vi: { loading: "🌐 Đang tải gói ngôn ngữ ban đầu... (chỉ 1 lần)", done: "✅ Đã tải xong gói ngôn ngữ (lưu ngoại tuyến)", error: "⚠️ Tải gói ngôn ngữ thất bại — dùng ngôn ngữ mặc định" },
        id: { loading: "🌐 Mengunduh paket bahasa awal... (sekali saja)", done: "✅ Paket bahasa siap (tersimpan luring)", error: "⚠️ Gagal memuat paket bahasa — menggunakan cadangan" },
        th: { loading: "🌐 กำลังดาวน์โหลดชุดภาษาเริ่มต้น... (ครั้งเดียว)", done: "✅ ชุดภาษาพร้อมใช้งานแล้ว (บันทึกออฟไลน์)", error: "⚠️ โหลดชุดภาษาไม่สำเร็จ — ใช้ภาษาสำรอง" },
        hi: { loading: "🌐 प्रारंभिक भाषा पैक डाउनलोड हो रहा है... (केवल एक बार)", done: "✅ भाषा पैक तैयार (ऑफ़लाइन सहेजा गया)", error: "⚠️ भाषा पैक लोड विफल — डिफ़ॉल्ट भाषा उपयोग में" },
        bn: { loading: "🌐 প্রাথমিক ভাষা প্যাক ডাউনলোড হচ্ছে... (শুধু প্রথমবার)", done: "✅ ভাষা প্যাক প্রস্তুত (অফলাইনে সংরক্ষিত)", error: "⚠️ ভাষা প্যাক লোড ব্যর্থ — বিকল্প ভাষা ব্যবহৃত হচ্ছে" },
        pt: { loading: "🌐 Baixando pacote de idioma inicial... (apenas 1 vez)", done: "✅ Pacote de idioma pronto (salvo offline)", error: "⚠️ Falha ao carregar idioma — usando padrão" },
        tr: { loading: "🌐 İlk dil paketi indiriliyor... (tek seferlik)", done: "✅ Dil paketi hazır (çevrimdışı önbelleklendi)", error: "⚠️ Dil paketi yüklenemedi — varsayılan kullanılıyor" },
        de: { loading: "🌐 Initiales Sprachpaket wird geladen... (einmalig)", done: "✅ Sprachpaket bereit (offline gespeichert)", error: "⚠️ Sprachpaket konnte nicht geladen werden" },
        pl: { loading: "🌐 Pobieranie początkowego pakietu języka... (jednorazowo)", done: "✅ Pakiet języka gotowy (zapisano offline)", error: "⚠️ Nie udało się pobrać pakietu języka" }
    };

    let _langToastTimer = null;
    const notifyLangDownload = (lang, state = 'loading') => {
        const code = (lang || _currentLang || 'en').slice(0, 2).toLowerCase();
        const dict = LANG_DOWNLOAD_I18N[code] || LANG_DOWNLOAD_I18N.en;
        const msg = dict[state] || dict.loading;
        let t = document.getElementById('hkLangDownloadToast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'hkLangDownloadToast';
            t.style.cssText = 'position:fixed;bottom:20px;right:16px;z-index:99999;padding:10px 16px;border-radius:10px;font-size:12.5px;font-weight:700;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,0.28);transition:opacity 0.25s ease;pointer-events:none;max-width:90vw;';
            document.body.appendChild(t);
        }
        t.style.backgroundColor = state === 'error' ? '#dc2626' : (state === 'done' ? '#059669' : '#1e3a8a');
        t.textContent = msg;
        t.style.opacity = '1';
        if (_langToastTimer) clearTimeout(_langToastTimer);
        if (state !== 'loading') {
            _langToastTimer = setTimeout(() => { t.style.opacity = '0'; }, 2400);
        }
    };

    let _netToastTimer = null;
    const showDefaultNetToast = () => {
        const lang = (_currentLang || localStorage.getItem('HI_LANG') || 'ko').slice(0, 2);
        const dict = NET_STATUS_I18N[lang] || NET_STATUS_I18N.ko;
        const isOnline = navigator.onLine !== false;
        const msg = isOnline ? dict.online : dict.offline;
        let t = document.getElementById('hkNetStatusToast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'hkNetStatusToast';
            t.style.cssText = 'position:fixed;top:64px;right:14px;z-index:99999;padding:8px 14px;border-radius:10px;font-size:12px;font-weight:800;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,0.24);transition:opacity 0.2s ease;pointer-events:none;';
            document.body.appendChild(t);
        }
        t.style.backgroundColor = isOnline ? '#2563eb' : '#ea580c';
        t.textContent = msg;
        t.style.opacity = '1';
        if (_netToastTimer) clearTimeout(_netToastTimer);
        _netToastTimer = setTimeout(() => { t.style.opacity = '0'; }, 2400);
    };

    const init = (cfg = {}) => {
        _config = Object.assign({}, _config, cfg);
        _currentLang = _config.defaultLang || localStorage.getItem('HI_LANG') || 'ko';
        _isPro = Boolean(_config.isPro);
        
        setVersion(_config.version || "v2.4");
        setProStatus(_isPro);
        setLanguage(_currentLang, false);
        setNetStatus(navigator.onLine !== false);
        window.addEventListener('online', () => setNetStatus(true));
        window.addEventListener('offline', () => setNetStatus(false));
        bindEvents();
    };

    const bindEvents = () => {
        // 1. 라이선스 뱃지 클릭
        const proBadge = document.getElementById('proBadge');
        if (proBadge) {
            proBadge.onclick = (e) => {
                e.stopPropagation();
                if (typeof _config.onLicenseClick === 'function') {
                    _config.onLicenseClick(_isPro);
                }
            };
        }

        // 2. 다크모드 토글
        const btnDark = document.getElementById('btnDarkMode');
        if (btnDark) {
            btnDark.onclick = (e) => {
                e.stopPropagation();
                toggleTheme();
            };
        }

        // 3. 원형 국기 언어 드롭다운 토글
        const btnLang = document.getElementById('btnLangDropdown');
        const menuLang = document.getElementById('langDropdownMenu');
        const wrapLang = document.querySelector('.lang-dropdown-wrap');

        if (btnLang && menuLang) {
            btnLang.onclick = (e) => {
                e.stopPropagation();
                const isOpen = !menuLang.classList.contains('hidden');
                if (isOpen) {
                    menuLang.classList.add('hidden');
                    if (wrapLang) wrapLang.classList.remove('open');
                } else {
                    menuLang.classList.remove('hidden');
                    if (wrapLang) wrapLang.classList.add('open');
                }
            };

            document.addEventListener('click', (e) => {
                if (!menuLang.contains(e.target) && !btnLang.contains(e.target)) {
                    menuLang.classList.add('hidden');
                    if (wrapLang) wrapLang.classList.remove('open');
                }
            });

            const items = menuLang.querySelectorAll('.lang-item');
            items.forEach(item => {
                item.onclick = (e) => {
                    e.stopPropagation();
                    const lang = item.getAttribute('data-lang');
                    menuLang.classList.add('hidden');
                    if (wrapLang) wrapLang.classList.remove('open');
                    setLanguage(lang, true);
                };
            });
        }

        // 4. 도움말 버튼
        const btnManual = document.getElementById('btnManual');
        if (btnManual) {
            btnManual.onclick = (e) => {
                e.stopPropagation();
                if (typeof _config.onHelpClick === 'function') {
                    _config.onHelpClick();
                }
            };
        }

        // 5. WiFi 통신 상태 뱃지 클릭
        const netBadge = document.getElementById('netStatusBadge');
        if (netBadge) {
            netBadge.onclick = (e) => {
                e.stopPropagation();
                if (typeof _config.onNetClick === 'function') {
                    _config.onNetClick(navigator.onLine !== false);
                } else if (typeof MainController !== 'undefined' && typeof MainController.handleNetBadgeClick === 'function') {
                    MainController.handleNetBadgeClick();
                } else {
                    showDefaultNetToast();
                }
            };
        }

        // 6. 앱 아이콘 클릭 시 페이지 상단 이동 + 로고 크게 보기
        const logoBox = document.querySelector('.app-logo-box');
        if (logoBox) {
            logoBox.style.cursor = 'pointer';
            logoBox.onclick = (e) => {
                e.stopPropagation();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                const img = logoBox.querySelector('img');
                if (img && img.src) {
                    showLogoPreview(img.src, img.alt || 'App Logo');
                }
            };
        }
    };

    let _logoPreviewTimer = null;

    const showLogoPreview = (src, alt) => {
        let overlay = document.getElementById('hkLogoPreviewOverlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'hkLogoPreviewOverlay';
            overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.62);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(2px);';
            overlay.innerHTML = `
                <div style="background:#ffffff;border-radius:18px;padding:18px;box-shadow:0 18px 48px rgba(0,0,0,0.32);max-width:340px;width:90%;text-align:center;">
                    <img id="hkLogoPreviewImg" src="" alt="" style="width:240px;height:240px;object-fit:contain;border-radius:14px;display:block;margin:0 auto;" />
                    <div style="margin-top:12px;">
                        <button type="button" id="hkLogoPreviewClose" style="padding:6px 18px;border:none;border-radius:8px;background:var(--brand-orange, var(--pro-orange, var(--hk-brand-orange, #005F73)));color:#fff;font-weight:800;font-size:12.5px;cursor:pointer;">닫기 / Close</button>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);
            overlay.addEventListener('click', (ev) => {
                if (ev.target === overlay || ev.target.id === 'hkLogoPreviewClose') {
                    if (_logoPreviewTimer) clearTimeout(_logoPreviewTimer);
                    overlay.style.display = 'none';
                }
            });
            document.addEventListener('keydown', (ev) => {
                if (ev.key === 'Escape' && overlay.style.display !== 'none') {
                    if (_logoPreviewTimer) clearTimeout(_logoPreviewTimer);
                    overlay.style.display = 'none';
                }
            });
        }
        const imgEl = document.getElementById('hkLogoPreviewImg');
        if (imgEl) {
            imgEl.src = src;
            imgEl.alt = alt;
        }
        overlay.style.display = 'flex';
        if (_logoPreviewTimer) clearTimeout(_logoPreviewTimer);
        _logoPreviewTimer = setTimeout(() => {
            overlay.style.display = 'none';
        }, 2000);
    };

    const setVersion = (ver) => {
        const el = document.getElementById('appVersionBadge');
        if (el) el.innerText = ver;
    };

    const setProStatus = (isPro, customText = null, mode = 'auto') => {
        _isPro = Boolean(isPro);
        const el = document.getElementById('proBadge');
        if (!el) return;

        el.classList.remove('is-pro', 'is-trial', 'is-free');

        if (customText) {
            el.innerText = customText;
        } else {
            el.innerText = _isPro ? "Pro" : "Free";
        }

        if (mode === 'trial' || (customText && customText.includes('체험'))) {
            el.classList.add('is-trial');
            el.style.backgroundColor = '#f59f00';
            el.style.color = '#ffffff';
        } else if (_isPro) {
            el.classList.add('is-pro');
            el.style.backgroundColor = 'var(--hk-pro-bg, var(--hk-brand-orange))';
            el.style.color = '#ffffff';
        } else {
            el.classList.add('is-free');
            el.style.backgroundColor = 'var(--hk-btn-bg)';
            el.style.color = 'var(--hk-text)';
        }
    };

    const setNetStatus = (isOnline, title = "온라인") => {
        const el = document.getElementById('netStatusBadge');
        if (!el) return;
        el.classList.toggle('online', Boolean(isOnline));
        el.classList.toggle('offline', !isOnline);
        el.title = title || (isOnline ? "온라인" : "오프라인");
    };

    const SEO_GUIDE_I18N = {
        wps: {
            ko: {
                docTitle: "용접절차시방서 자동 산출기 (WPSBuilder Pro) | AWS D1.1 · ASME IX · ISO 15614-1",
                sum: "📐 적용 국제 규격 · 핵심 계산 공식 및 WPS 자동 산출 기준 (AWS D1.1 · ASME IX · ISO 15614-1)",
                h2: "WPSBuilder Pro 엔지니어링 규격 및 공식 요약",
                p: "PQR 패스별 실측 데이터와 모재·용가재 필수변수를 입력하면 국제 용접 규격에 따른 적격 범위와 최적 용접조건을 자동 산출합니다.<br>극단조합 입열량 검증을 거쳐 표준 2페이지 A4 WPS 문서를 생성합니다.",
                li1: "<strong>적용 규격</strong>: AWS D1.1/D1.1M (Clause 6, Table 6.2/6.5/6.7, Annex B), ASME BPVC Section IX (QW-250, QW-403~410, QW-451), EN ISO 15614-1.",
                li2: "<strong>탄소당량 및 입열량 공식</strong>: CE(IIW) = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15 · Pcm = C + Si/30 + (Mn+Cu+Cr)/20 + Ni/60 + Mo/15 + V/10 + 5B · HI(kJ/mm) = η × V × A × 60 / (1000 × S).",
                li3: "<strong>최적 조건 검증</strong>: Root·Hot·Fill·Cap 그룹별 허용 변동폭 내에서 최대 전류·최대 전압·최소 속도의 극단조합 입열량이 PQR 적격 상한을 초과하지 않도록 자동 축소(Shrink)합니다.",
                detailLbl: "📖 상세 기능 소개 보기",
                homeLbl: "🏠 ISKorea 전체 엔지니어링 웹앱 포털"
            },
            en: {
                docTitle: "WPSBuilder Pro · Automated WPS Generator | AWS D1.1 · ASME IX · ISO 15614-1",
                sum: "📐 Applied Welding Codes, Formulas & Qualification Basis (AWS D1.1 · ASME IX · ISO 15614-1)",
                h2: "WPSBuilder Pro Engineering Standards & Formula Summary",
                p: "Enter pass-by-pass PQR measurements and base/filler metal variables to automatically derive code-qualified ranges and optimal welding parameters.<br>Generates ready-to-review 2-page A4 WPS documents.",
                li1: "<strong>Supported Codes</strong>: AWS D1.1/D1.1M (Clause 6, Annex B), ASME Section IX (QW-250, QW-451), and EN ISO 15614-1.",
                li2: "<strong>Key Formulas</strong>: CE(IIW) = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15 · Pcm & Annex B preheat · Heat Input HI(kJ/mm) = η × V × A × 60 / (1000 × S).",
                li3: "<strong>Extreme-Combination Optimization</strong>: Verifies Root, Hot, Fill, and Cap parameter windows so max-V, max-A, min-speed combinations never exceed qualified PQR/CVN heat input limits.",
                detailLbl: "📖 Full Feature Guide",
                homeLbl: "🏠 ISKorea Engineering Web Apps Portal"
            },
            zh: {
                docTitle: "焊接工艺规程自动生成器 (WPSBuilder Pro) | AWS D1.1 · ASME IX · ISO 15614-1",
                sum: "📐 适用国际焊接规范、核心公式与 WPS 自动评定基准 (AWS D1.1 · ASME IX · ISO 15614-1)",
                h2: "WPSBuilder Pro 工程规范与计算公式摘要",
                p: "输入 PQR 各焊道实测数据与母材·焊材重要变素，即可自动推导国际标准合格范围与分组最优焊接参数。<br>支持一键生成双页 A4 WPS 标准报告。",
                li1: "<strong>适用标准</strong>：AWS D1.1/D1.1M (Clause 6, Annex B)、ASME Section IX (QW-250, QW-451)、EN ISO 15614-1。",
                li2: "<strong>核心公式</strong>：CE(IIW) = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15 · Pcm 碳当量预热计算 · 热输入 HI(kJ/mm) = η × V × A × 60 / (1000 × S)。",
                li3: "<strong>极限组合优化</strong>：对 Root·Hot·Fill·Cap 分组参数自动收缩校验，确保最大电压、最大电流、最小焊速组合不超出 PQR 合格热输入上限。",
                detailLbl: "📖 查看功能详情介绍",
                homeLbl: "🏠 ISKorea 工业工程网页应用门户"
            },
            ja: {
                docTitle: "溶接施工要領書 自動算出機 (WPSBuilder Pro) | AWS D1.1 · ASME IX · ISO 15614-1",
                sum: "📐 適用国際規格・主要計算式および WPS 自動算出基準 (AWS D1.1 · ASME IX · ISO 15614-1)",
                h2: "WPSBuilder Pro 技術規格・計算式サマリー",
                p: "PQR の各パス実測データと母材・溶材変数を入力すると、国際規格に基づく適格範囲と最適溶接条件を自動算出します。<br>公式 2ページ A4 WPS 文書の出力に対応しています。",
                li1: "<strong>対応規格</strong>：AWS D1.1/D1.1M (Clause 6, Annex B)、ASME Section IX (QW-250, QW-451)、EN ISO 15614-1。",
                li2: "<strong>主要計算式</strong>：CE(IIW) = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15 ・ Pcm 予熱温度計算 ・ 入熱量 HI(kJ/mm) = η × V × A × 60 / (1000 × S)。",
                li3: "<strong>極限組合せ検証</strong>：Root・Hot・Fill・Cap の許容変動幅を自動最適化し、最大電流・最大電圧・最小速度でも PQR 上限入熱量を超えない範囲を導出します。",
                detailLbl: "📖 詳細機能ガイドを見る",
                homeLbl: "🏠 ISKorea エンジニアリングWebアプリ一覧"
            },
            es: {
                docTitle: "Generador Automático de WPS (WPSBuilder Pro) | AWS D1.1 · ASME IX · ISO 15614-1",
                sum: "📐 Normas Internacionales, Fórmulas y Base de Calificación WPS (AWS D1.1 · ASME IX · ISO 15614-1)",
                h2: "Resumen de Normas y Fórmulas de WPSBuilder Pro",
                p: "Ingrese datos reales por pasada PQR y variables de metal base y aporte para calcular rangos calificados y parámetros óptimos.<br>Genera documentos WPS A4 oficiales de 2 páginas listos para revisión.",
                li1: "<strong>Normas Soportadas</strong>: AWS D1.1/D1.1M (Cláusula 6, Anexo B), ASME Sección IX (QW-250, QW-451) y EN ISO 15614-1.",
                li2: "<strong>Fórmulas Clave</strong>: CE(IIW) = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15 · Precalentamiento Pcm · Aporte Térmico HI(kJ/mm) = η × V × A × 60 / (1000 × S).",
                li3: "<strong>Optimización Extrema</strong>: Ajusta automáticamente corriente, voltaje y velocidad por grupo (Root, Hot, Fill, Cap) sin exceder el aporte térmico máximo del PQR.",
                detailLbl: "📖 Ver guía detallada",
                homeLbl: "🏠 Portal de Aplicaciones ISKorea"
            }
        },
        wqm: {
            ko: {
                docTitle: "용접사 자격 관리 시스템 (WQM · Welder Qualification Management) | ISO 9606 · ASME IX · AWS D1.1",
                sum: "📐 국제 규격별 용접사 자격 유효기간 · 6개월 연속성 기준 및 주요 기능 안내",
                h2: "WQM 용접사 자격 관리 국제 규격 기준 요약",
                p: "현장 용접사의 WPQ/WQT 자격 만료일과 6개월 연속성(Continuity) 확인 기한을 자동 계산하여 미자격자 오투입을 예방합니다.<br>증명사진과 QR/바코드가 포함된 공식 용접사 자격 카드(PDF·Excel)를 즉시 발행합니다.",
                li1: "<strong>지원 국제 규격</strong>: ISO 9606-1 (3년 유효·연장 규칙), ASME BPVC Section IX QW-322 (6개월 연속성 유지 시 계속 유효), AWS D1.1, EN ISO 14732 (자동·기계화 용접 6년).",
                li2: "<strong>연속성 및 적격 판별</strong>: 최근 용접 확인일 + 6개월(183일) 기한 자동 산출(D-30 임박 경고) 및 공정·자세·이음부(BW/FW)·두께·외경 기반 즉시 적격자 필터링(Fit-Check).",
                li3: "<strong>현장 출력·연동</strong>: 안전모 부착용 QR/CODE128 바코드 라벨 인쇄, 모바일 카메라 스캔 조회, NDE 불량률 관리 및 입열량 계산기(HEAT) 명단 양방향 연동.",
                detailLbl: "📖 상세 기능 소개 보기",
                homeLbl: "🏠 ISKorea 전체 엔지니어링 웹앱 포털"
            },
            en: {
                docTitle: "Welder Qualification Management (WQM) | ISO 9606-1 · ASME IX · AWS D1.1",
                sum: "📐 International Welder Qualification & 6-Month Continuity Rules (ISO · ASME · AWS)",
                h2: "WQM Welder Qualification Standards & Continuity Summary",
                p: "Automatically tracks WPQ/WQT expiration dates and 6-month continuity deadlines to prevent unqualified weld assignments.<br>Exports official photo & QR/barcode welder qualification cards in PDF and Excel.",
                li1: "<strong>Supported Standards</strong>: ISO 9606-1 (3-year validity & revalidation), ASME Section IX QW-322 (indefinite with 6-month continuity), AWS D1.1, and EN ISO 14732 (6-year welding operators).",
                li2: "<strong>Continuity & Fit-Check</strong>: Computes next 6-month (183-day) continuity due dates with 30-day alerts and filters qualified welders by process, position, joint, thickness, and OD.",
                li3: "<strong>Field Labels & Sync</strong>: Prints helmet QR/CODE128 barcode stickers, supports mobile camera scan lookup, tracks NDE reject rates, and syncs rosters with Heat Input Calculator.",
                detailLbl: "📖 Full Feature Guide",
                homeLbl: "🏠 ISKorea Engineering Web Apps Portal"
            },
            zh: {
                docTitle: "焊工资格管理系统 (WQM) | ISO 9606-1 · ASME IX · AWS D1.1",
                sum: "📐 国际标准焊工资格有效期与 6 个月延续性规则说明 (ISO · ASME · AWS)",
                h2: "WQM 焊工资格管理国际规范摘要",
                p: "自动追踪焊工 WPQ/WQT 证书到期日与 6 个月延续性确认期限，防止无证或超期上岗。<br>支持一键导出含证件照与二维码/条码的焊工资格卡(PDF·Excel)。",
                li1: "<strong>支持标准</strong>：ISO 9606-1（3 年有效期）、ASME Section IX QW-322（保持 6 个月延续性长期有效）、AWS D1.1、EN ISO 14732（操作工 6 年）。",
                li2: "<strong>延续性与适岗筛选</strong>：按最近焊接确认日 +183 天自动计算下次延续期限（提前 30 天预警），并按工艺·位置·板厚·管径快速筛选适岗焊工。",
                li3: "<strong>现场扫码与联动</strong>：支持安全帽 QR/CODE128 标签批量打印、手机扫码核验、NDE 不合格率统计及与热输入计算器(HEAT)双向同步名单。",
                detailLbl: "📖 查看功能详情介绍",
                homeLbl: "🏠 ISKorea 工业工程网页应用门户"
            },
            ja: {
                docTitle: "溶接士資格管理システム (WQM) | ISO 9606-1 · ASME IX · AWS D1.1",
                sum: "📐 国際規格別の溶接士資格有効期限・6か月連続性基準のご案内 (ISO · ASME · AWS)",
                h2: "WQM 溶接士資格管理 規格ルール概要",
                p: "溶接士の WPQ/WQT 有効期限と 6か月連続性(Continuity)確認期限を自動追跡し、資格切れによる誤配置を防止します。<br>顔写真・QR/バーコード付き公式資格カード(PDF・Excel)を即時出力できます。",
                li1: "<strong>対応国際規格</strong>：ISO 9606-1（3年有効・更新規則）、ASME Section IX QW-322（6か月連続性維持で継続有効）、AWS D1.1、EN ISO 14732（6年）。",
                li2: "<strong>連続性＆適格者判定</strong>：直近確認日＋183日で次回連続性期限を自動算出（30日前警告）し、溶接法・姿勢・板厚・外径から有資格者を即時抽出(Fit-Check)します。",
                li3: "<strong>現場ラベル＆連携</strong>：ヘルメット用 QR/CODE128 ステッカー一括印刷、スマホカメラスキャン照会、NDE 不良率管理および入熱量計算機(HEAT)との名簿連携に対応。",
                detailLbl: "📖 詳細機能ガイドを見る",
                homeLbl: "🏠 ISKorea エンジニアリングWebアプリ一覧"
            },
            es: {
                docTitle: "Gestión de Calificación de Soldadores (WQM) | ISO 9606-1 · ASME IX · AWS D1.1",
                sum: "📐 Reglas Internacionales de Calificación y Continuidad Semestral (ISO · ASME · AWS)",
                h2: "Resumen de Normas de Calificación de Soldadores WQM",
                p: "Rastrea automáticamente vencimientos WPQ/WQT y plazos de continuidad de 6 meses para evitar asignaciones fuera de rango.<br>Genera tarjetas oficiales con foto y código QR/barras en PDF y Excel.",
                li1: "<strong>Normas Soportadas</strong>: ISO 9606-1 (3 años), ASME Sección IX QW-322 (vigencia continua con verificación cada 6 meses), AWS D1.1 y EN ISO 14732 (6 años).",
                li2: "<strong>Continuidad y Fit-Check</strong>: Calcula el próximo vencimiento a +183 días (alerta D-30) y filtra al instante soldadores aptos por proceso, posición, espesor y diámetro.",
                li3: "<strong>Etiquetas y Sincronización</strong>: Impresión de etiquetas QR/CODE128 para casco, escaneo con cámara móvil, control de rechazo END y sincronización TSV con HEAT.",
                detailLbl: "📖 Ver guía detallada",
                homeLbl: "🏠 Portal de Aplicaciones ISKorea"
            }
        },
        heat: {
            ko: {
                docTitle: "용접 입열량 계산기 (Welding Heat Input Calculator) | AWS D1.1 · ASME · ISO EN 1011-1",
                sum: "📐 용접 입열량 계산 공식 · 공정별 열효율 계수(k) 및 WPS 판정 기준 (AWS · ASME · ISO)",
                h2: "용접 입열량(Heat Input) 국제 규격 계산 공식 요약",
                p: "전압(V), 전류(A), 용접 길이(L)와 시간(T)을 입력하면 용접 속도와 단위 길이당 입열량을 실시간으로 계산하고 WPS 허용 범위와 비교 판정합니다.<br>현장 측정 이력을 저장하여 CSV 및 Excel·PDF 일일보고서로 자동 출력할 수 있습니다.",
                li1: "<strong>AWS D1.1 / ASME Sec. IX 공식</strong>: 아크 에너지 기준(열효율 k = 1.0) — HI(kJ/mm) = (V × A × T) / (1000 × L) = (V × A × 60) / (1000 × v[mm/min]), 인치 단위 선택 시 kJ/in 자동 환산.",
                li2: "<strong>ISO / EN 1011-1 공식 (열효율 k 반영)</strong>: SAW(1.0), SMAW·GMAW·FCAW·PAW(0.8), GTAW·LBW·EBW(0.6) 등 공정별 열효율 계수 k를 곱한 순수 입열량 HI = k × V × A × T / (1000 × L) 산출.",
                li3: "<strong>현장 품질관리 연동</strong>: WPS별 최소·최대 허용 입열량 프리셋 판정(PASS/FAIL), 용접사 헬멧 QR·바코드 카메라 스캔 입력 및 오프라인 현장 기록 보존.",
                detailLbl: "📖 상세 기능 소개 보기",
                homeLbl: "🏠 ISKorea 전체 엔지니어링 웹앱 포털"
            },
            en: {
                docTitle: "Welding Heat Input Calculator | AWS D1.1 · ASME IX · ISO EN 1011-1",
                sum: "📐 Welding Heat Input Formulas, Thermal Efficiency (k) & WPS Limits (AWS · ASME · ISO)",
                h2: "Welding Heat Input Standards & Formula Reference",
                p: "Enter voltage (V), amperage (A), weld length (L), and time (T) to compute travel speed and heat input in real time against WPS limits.<br>Save field inspection logs offline and export CSV, Excel, or PDF daily welding reports.",
                li1: "<strong>AWS D1.1 / ASME Sec. IX Formula</strong>: Arc energy basis (k = 1.0) — HI(kJ/mm) = (V × A × T) / (1000 × L) = (V × A × 60) / (1000 × v[mm/min]), with instant kJ/in toggle.",
                li2: "<strong>ISO / EN 1011-1 Formula (Thermal Efficiency k)</strong>: Applies process factor k — SAW (1.0), SMAW·GMAW·FCAW (0.8), GTAW (0.6) — computing HI = k × V × A × T / (1000 × L).",
                li3: "<strong>Field QA/QC Workflow</strong>: Instant PASS/FAIL judgment against WPS min/max presets, helmet QR/barcode camera scan, and formatted daily inspection reports.",
                detailLbl: "📖 Full Feature Guide",
                homeLbl: "🏠 ISKorea Engineering Web Apps Portal"
            },
            zh: {
                docTitle: "焊接热输入计算器 (Welding Heat Input Calculator) | AWS D1.1 · ASME · ISO EN 1011-1",
                sum: "📐 焊接热输入计算公式、热效率系数(k)与 WPS 判定标准 (AWS · ASME · ISO)",
                h2: "焊接热输入国际规范与计算公式摘要",
                p: "输入电压(V)、电流(A)、焊缝长度(L)与时间(T)，即可实时计算焊接速度与热输入并对比 WPS 合格区间。<br>支持离线保存检验记录并自动导出 CSV、Excel 与 PDF 每日报告。",
                li1: "<strong>AWS D1.1 / ASME IX 公式</strong>：按电弧能量计算(k = 1.0) — HI(kJ/mm) = (V × A × T) / (1000 × L)，支持 kJ/mm 与 kJ/in 一键切换。",
                li2: "<strong>ISO / EN 1011-1 公式（计入热效率系数 k）</strong>：SAW(1.0)、SMAW·GMAW·FCAW(0.8)、GTAW(0.6)，计算净热输入 HI = k × V × A × T / (1000 × L)。",
                li3: "<strong>现场质检功能</strong>：按 WPS 预设上下限实时判定 PASS/FAIL，支持焊工安全帽二维码/条码扫描录入与日报导出。",
                detailLbl: "📖 查看功能详情介绍",
                homeLbl: "🏠 ISKorea 工业工程网页应用门户"
            },
            ja: {
                docTitle: "溶接入熱量計算機 (Welding Heat Input Calculator) | AWS D1.1 · ASME · ISO EN 1011-1",
                sum: "📐 溶接入熱量の計算式・熱効率係数(k)および WPS 判定基準 (AWS · ASME · ISO)",
                h2: "溶接入熱量 国際規格・計算式サマリー",
                p: "電圧(V)・電流(A)・溶接長(L)・時間(T)を入力すると、溶接速度と入熱量をリアルタイムに計算し WPS 許容範囲を自動判定します。<br>現場履歴の保存から CSV・Excel・PDF 日報作成まで対応しています。",
                li1: "<strong>AWS D1.1 / ASME IX 計算式</strong>：アークエネルギー基準(k = 1.0) — HI(kJ/mm) = (V × A × T) / (1000 × L)、kJ/in 単位切替に対応。",
                li2: "<strong>ISO / EN 1011-1 計算式（熱効率係数 k 適用）</strong>：SAW(1.0)、SMAW・GMAW・FCAW(0.8)、GTAW(0.6) 等の係数 k を反映し HI = k × V × A × T / (1000 × L) を算出。",
                li3: "<strong>現場品質管理</strong>：WPS プリセットによる PASS/FAIL 即時判定、ヘルメット QR/バーコードスキャン入力、オフライン記録保持に対応。",
                detailLbl: "📖 詳細機能ガイドを見る",
                homeLbl: "🏠 ISKorea エンジニアリングWebアプリ一覧"
            },
            es: {
                docTitle: "Calculadora de Aporte Térmico de Soldadura | AWS D1.1 · ASME · ISO EN 1011-1",
                sum: "📐 Fórmulas de Aporte Térmico, Eficiencia Térmica (k) y Límites WPS (AWS · ASME · ISO)",
                h2: "Resumen de Normas y Fórmulas de Aporte Térmico",
                p: "Ingrese voltaje (V), amperaje (A), longitud (L) y tiempo (T) para calcular velocidad y aporte térmico en tiempo real frente al WPS.<br>Guarde registros sin conexión y genere informes diarios en CSV, Excel y PDF.",
                li1: "<strong>Fórmula AWS D1.1 / ASME IX</strong>: Energía de arco (k = 1.0) — HI(kJ/mm) = (V × A × T) / (1000 × L), con conversión instantánea a kJ/in.",
                li2: "<strong>Fórmula ISO / EN 1011-1 (Factor térmico k)</strong>: Aplica k por proceso — SAW (1.0), SMAW·GMAW·FCAW (0.8), GTAW (0.6) — calculando HI = k × V × A × T / (1000 × L).",
                li3: "<strong>Control QA/QC en Obra</strong>: Verificación PASS/FAIL por WPS, escaneo de códigos QR/barras en cascos e informes diarios automatizados.",
                detailLbl: "📖 Ver guía detallada",
                homeLbl: "🏠 Portal de Aplicaciones ISKorea"
            }
        },
        toa: {
            ko: {
                docTitle: "강관 진원도 · 터닝롤러 분석기 (Tubular Ovality & Roller Analysis) | API 2B · ISO 19902 · DNV",
                sum: "📐 대형 강관 진원도 해석 이론(Roark·Castigliano·Hertz) 및 국제 규격 허용치 안내",
                h2: "강관 진원도(Ovality) 및 터닝롤러 엔지니어링 기준 요약",
                p: "대형 박육 강관(Φ3,000~15,000mm)의 자중 처짐 및 터닝롤러 지지 상태 진원도를 탄성 링 이론으로 예측하고 최적 롤러 세트를 산출합니다.<br>현장 실측 외경(D_min/D_max)과 보강 도면을 연동한 1차 엔지니어링 검토 도구입니다.",
                li1: "<strong>적용 국제 규격</strong>: API Spec 2B, ISO 19902 (D/t &gt; 120 박육관 기준 포함), API 5L (본체/관단 허용차), DNV-OS-C401 (일반 및 피로 민감 부위).",
                li2: "<strong>핵심 수식 및 이론</strong>: Ovality(%) = (D_max − D_min) / D × 100 · Roark 9th Ed. &amp; Castigliano 부정정 링 적분 · Hertz 선접촉 응력(경강 vs 우레탄 롤러) 및 Brazier 좌굴 한계 검토.",
                li3: "<strong>지지 조건 및 롤러 선정</strong>: 자연상태, 120° 새들, TR2, TR4 4롤러, 더블롤러 등 7종 지지 해석 및 축방향 처짐·Girth Weld 수 기반 최소 롤러 세트 산출.",
                detailLbl: "📖 상세 기능 소개 보기",
                homeLbl: "🏠 ISKorea 전체 엔지니어링 웹앱 포털"
            },
            en: {
                docTitle: "Tubular Ovality & Turning Roller Analysis (TOA) | API 2B · ISO 19902 · DNV",
                sum: "📐 Elastic Ring Theory (Roark · Castigliano · Hertz) & International Ovality Code Limits",
                h2: "Tubular Ovality & Turning Roller Engineering Reference",
                p: "Predicts self-weight and roller-supported ovality for large-diameter steel cans/piles (Φ3,000–15,000mm) and recommends minimum turning roller sets.<br>Supports real-time field OD (D_min/D_max) overlay and spider/ring stiffener diagrams.",
                li1: "<strong>Design Codes</strong>: API Spec 2B, ISO 19902 (thin-wall D/t &gt; 120 criteria), API 5L (pipe body &amp; end tolerances), and DNV-OS-C401 (general &amp; fatigue-sensitive).",
                li2: "<strong>Core Theory &amp; Formulas</strong>: Ovality(%) = (D_max − D_min) / D × 100 · Roark 9th Ed. &amp; Castigliano indeterminate ring solution · Hertz line-contact stress (Steel vs Urethane) &amp; Brazier buckling check.",
                li3: "<strong>Support &amp; Span Optimization</strong>: Analyzes 7 support modes (Natural, 120° Saddle, TR2, TR4, Double Roller) and determines roller set counts from span deflection and girth welds.",
                detailLbl: "📖 Full Feature Guide",
                homeLbl: "🏠 ISKorea Engineering Web Apps Portal"
            },
            zh: {
                docTitle: "大口径钢管圆度与滚轮架分析仪 (TOA) | API 2B · ISO 19902 · DNV",
                sum: "📐 大口径钢管弹性圆环解析理论 (Roark·卡氏定理·赫兹接触) 与国际规范圆度限值",
                h2: "钢管椭圆度与滚轮架布置工程规范摘要",
                p: "预测大型薄壁钢管(Φ3,000~15,000mm)在自重及滚轮支撑下的椭圆度变形，并计算最小推荐滚轮架组数。<br>支持现场实测外径(D_min/D_max)同步叠加与加强圈/米字撑图纸查看。",
                li1: "<strong>适用国际标准</strong>：API Spec 2B、ISO 19902（含 D/t &gt; 120 薄壁要求）、API 5L（管体与管端公差）、DNV-OS-C401。",
                li2: "<strong>核心理论与公式</strong>：椭圆度 Ovality(%) = (D_max − D_min) / D × 100 · Roark 第9版与卡氏静不定圆环积分 · 赫兹线接触应力（钢轮/聚氨酯轮）与 Brazier 屈曲校核。",
                li3: "<strong>支撑模型与跨度优化</strong>：涵盖自然状态、120° 鞍座、TR2、TR4 四滚轮及双滚轮 7 种支撑方式，结合轴向挠度与环缝数量优化滚轮组数。",
                detailLbl: "📖 查看功能详情介绍",
                homeLbl: "🏠 ISKorea 工业工程网页应用门户"
            },
            ja: {
                docTitle: "鋼管真円度・ターニングローラー解析 (TOA) | API 2B · ISO 19902 · DNV",
                sum: "📐 大口径鋼管の弾性リング解析理論 (Roark・Castigliano・Hertz) および国際規格許容値",
                h2: "鋼管真円度(Ovality)およびターニングローラー技術基準サマリー",
                p: "大口径薄肉鋼管(Φ3,000〜15,000mm)の自重・ローラー支持時の真円度を弾性リング理論で予測し、最小推奨ローラーセット数を算出します。<br>実測外径(D_min/D_max)の断面オーバーレイと補強リング図面に対応しています。",
                li1: "<strong>対応国際規格</strong>：API Spec 2B、ISO 19902（D/t &gt; 120 薄肉基準含む）、API 5L（管体・管端公差）、DNV-OS-C401。",
                li2: "<strong>主要理論・計算式</strong>：Ovality(%) = (D_max − D_min) / D × 100 ・ Roark 第9版＆Castigliano 不静定リング積分 ・ Hertz 線接触応力（鋼製/ウレタン）および Brazier 座屈照査。",
                li3: "<strong>支持方式＆スパン最適化</strong>：自然状態・120°サドル・TR2・TR4・ダブルローラーの 7 方式を解析し、軸方向たわみと周継手数からローラー台数を決定します。",
                detailLbl: "📖 詳細機能ガイドを見る",
                homeLbl: "🏠 ISKorea エンジニアリングWebアプリ一覧"
            },
            es: {
                docTitle: "Análisis de Ovalidad Tubular y Rodillos (TOA) | API 2B · ISO 19902 · DNV",
                sum: "📐 Teoría Elástica de Anillo (Roark · Castigliano · Hertz) y Límites Normativos de Ovalidad",
                h2: "Resumen de Ingeniería de Ovalidad Tubular y Rodillos",
                p: "Predice la ovalidad bajo peso propio y rodillos viradores en grandes tubulares de acero (Φ3,000–15,000mm) y calcula el número mínimo de juegos de rodillos.<br>Incluye superposición de mediciones reales (D_min/D_max) y planos de rigidizadores.",
                li1: "<strong>Normas Internacionales</strong>: API Spec 2B, ISO 19902 (criterio pared delgada D/t &gt; 120), API 5L (cuerpo y extremos) y DNV-OS-C401.",
                li2: "<strong>Fórmulas y Teoría</strong>: Ovalidad(%) = (D_max − D_min) / D × 100 · Solución hiperestática Roark 9ª Ed. y Castigliano · Contacto lineal Hertz (Acero vs Uretano) y pandeo de Brazier.",
                li3: "<strong>Optimización de Soportes</strong>: Evalúa 7 configuraciones (Natural, Cuna 120°, TR2, TR4, Doble Rodillo) según deflexión axial y soldaduras circunferenciales.",
                detailLbl: "📖 Ver guía detallada",
                homeLbl: "🏠 Portal de Aplicaciones ISKorea"
            }
        }
    };
    SEO_GUIDE_I18N.toab = SEO_GUIDE_I18N.toa;

    const applySeoGuide = (lang) => {
        try {
            const code = (lang || 'ko').slice(0, 2).toLowerCase();
            if (/^(ko|en|zh|ja|es)$/.test(code)) {
                document.documentElement.setAttribute('lang', code);
            }
            const guideEl = document.querySelector('.isk-seo-guide[data-seo-app]');
            if (!guideEl) return;
            const appKey = guideEl.getAttribute('data-seo-app');
            const appDict = SEO_GUIDE_I18N[appKey];
            if (!appDict) return;
            const d = appDict[code] || appDict.en || appDict.ko;
            if (d.docTitle) document.title = d.docTitle;
            const sumEl = guideEl.querySelector('.isk-seo-sum');
            if (sumEl) sumEl.textContent = d.sum;
            const h2El = guideEl.querySelector('[data-seo-k="h2"]');
            if (h2El) h2El.textContent = d.h2;
            const pEl = guideEl.querySelector('[data-seo-k="p"]');
            if (pEl) pEl.innerHTML = d.p;
            const l1 = guideEl.querySelector('[data-seo-k="li1"]');
            if (l1) l1.innerHTML = d.li1;
            const l2 = guideEl.querySelector('[data-seo-k="li2"]');
            if (l2) l2.innerHTML = d.li2;
            const l3 = guideEl.querySelector('[data-seo-k="li3"]');
            if (l3) l3.innerHTML = d.li3;
            const aDet = guideEl.querySelector('[data-seo-k="detail"]');
            if (aDet) aDet.textContent = d.detailLbl;
            const aHome = guideEl.querySelector('[data-seo-k="home"]');
            if (aHome) aHome.textContent = d.homeLbl;
        } catch (e) {}
    };

    const setLanguage = (lang, triggerCallback = true) => {
        if (!lang) return;
        _currentLang = lang;
        localStorage.setItem('HI_LANG', lang);

        const flagEl = document.getElementById('currentFlagIcon');
        const flagSrc = LANG_FLAGS[lang] || LANG_FLAGS.ko;
        if (flagEl) {
            flagEl.innerHTML = `<img src="${flagSrc}" alt="${lang.toUpperCase()}" />`;
        }

        const menuLang = document.getElementById('langDropdownMenu');
        if (menuLang) {
            menuLang.querySelectorAll('.lang-item').forEach(item => {
                item.classList.toggle('active', item.getAttribute('data-lang') === lang);
            });
        }

        if (triggerCallback && typeof _config.onLanguageChange === 'function') {
            _config.onLanguageChange(lang);
        }
        applySeoGuide(lang);
    };

    const setTitle = (fullTitle, shortTitle) => {
        const fullEl = document.querySelector('#appTitle .title-full');
        const shortEl = document.querySelector('#appTitle .title-short');
        if (fullEl && fullTitle) fullEl.innerText = fullTitle;
        if (shortEl && shortTitle) shortEl.innerText = shortTitle;
    };

    const toggleTheme = () => {
        const isDark = document.documentElement.classList.toggle('dark');
        _theme = isDark ? 'dark' : 'light';
        document.documentElement.style.colorScheme = _theme;
        localStorage.setItem('HI_THEME', _theme);
        localStorage.setItem('HI_DARK_MODE', isDark ? 'true' : 'false');
        if (typeof _config.onThemeChange === 'function') {
            _config.onThemeChange(_theme);
        }
    };

    let _alertTimer = null;
    const closeAutoAlert = () => {
        const ov = document.getElementById('hkAutoAlertOverlay');
        if (!ov) return;
        if (_alertTimer) { clearTimeout(_alertTimer); _alertTimer = null; }
        ov.style.opacity = '0';
        setTimeout(() => {
            if (ov.style.opacity === '0') ov.style.display = 'none';
        }, 180);
    };

    const showAutoAlert = (message, durationMs = 2000) => {
        const text = message === undefined || message === null ? '' : String(message);
        if (!document.body) {
            if (typeof window.__hkNativeAlert === 'function') window.__hkNativeAlert(text);
            return;
        }
        const isDark = document.documentElement.classList.contains('dark') ||
                       document.documentElement.getAttribute('data-theme') === 'dark';

        let ov = document.getElementById('hkAutoAlertOverlay');
        if (!ov) {
            ov = document.createElement('div');
            ov.id = 'hkAutoAlertOverlay';
            ov.style.cssText = 'position:fixed;inset:0;z-index:100000;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,0.35);backdrop-filter:blur(2px);opacity:0;transition:opacity 0.18s ease;';
            ov.innerHTML = `
                <div id="hkAutoAlertCard" style="max-width:360px;width:100%;border-radius:14px;padding:18px 20px 14px;box-shadow:0 16px 40px rgba(0,0,0,0.28);text-align:center;font-family:inherit;">
                    <div id="hkAutoAlertMsg" style="font-size:14px;font-weight:700;line-height:1.55;white-space:pre-line;word-break:keep-all;margin-bottom:14px;"></div>
                    <div style="height:3px;width:100%;border-radius:99px;background:rgba(148,163,184,0.25);overflow:hidden;margin-bottom:12px;">
                        <div id="hkAutoAlertBar" style="height:100%;width:100%;background:#ff7f00;transform-origin:left;"></div>
                    </div>
                    <button type="button" id="hkAutoAlertBtn" style="padding:7px 22px;border-radius:8px;border:none;background:#ff7f00;color:#fff;font-size:13px;font-weight:800;cursor:pointer;">OK</button>
                </div>
            `;
            document.body.appendChild(ov);
            ov.addEventListener('click', (e) => {
                if (e.target === ov || e.target.id === 'hkAutoAlertBtn') closeAutoAlert();
            });
        }

        const card = document.getElementById('hkAutoAlertCard');
        const msgEl = document.getElementById('hkAutoAlertMsg');
        const barEl = document.getElementById('hkAutoAlertBar');
        if (card) {
            card.style.background = isDark ? '#1e293b' : '#ffffff';
            card.style.color = isDark ? '#f8fafc' : '#111827';
            card.style.border = isDark ? '1px solid #334155' : '1px solid #e5e7eb';
        }
        if (msgEl) msgEl.textContent = text;
        if (barEl) {
            barEl.style.transition = 'none';
            barEl.style.transform = 'scaleX(1)';
            void barEl.offsetWidth;
            barEl.style.transition = `transform ${durationMs}ms linear`;
            barEl.style.transform = 'scaleX(0)';
        }

        ov.style.display = 'flex';
        requestAnimationFrame(() => { ov.style.opacity = '1'; });

        if (_alertTimer) clearTimeout(_alertTimer);
        _alertTimer = setTimeout(closeAutoAlert, durationMs);
    };

    if (typeof window !== 'undefined' && !window.__hkAlertPatched) {
        window.__hkAlertPatched = true;
        window.__hkNativeAlert = window.alert ? window.alert.bind(window) : null;
        window.alert = (msg) => showAutoAlert(msg, 2000);
    }

    return {
        init,
        setVersion,
        setProStatus,
        setNetStatus,
        setLanguage,
        setTitle,
        toggleTheme,
        notifyLangDownload,
        showToast: showAutoAlert,
        closeToast: closeAutoAlert
    };
})();

(function applyOfflineModeLogoBadge() {
    const detectPwaMode = () => {
        try {
            if (/[?&](pwa=1|mode=pwa|source=pwa)\b/i.test(window.location.search || '')) {
                try { sessionStorage.setItem('ISK_PWA_MODE', '1'); } catch (e) {}
                return true;
            }
            try { if (sessionStorage.getItem('ISK_PWA_MODE') === '1') return true; } catch (e) {}
            if (window.navigator.standalone === true) return true;
            if (document.referrer && document.referrer.startsWith('android-app://')) return true;
            if (window.matchMedia) {
                if (window.matchMedia('(display-mode: standalone)').matches) return true;
                if (window.matchMedia('(display-mode: fullscreen)').matches) return true;
                if (window.matchMedia('(display-mode: minimal-ui)').matches) return true;
                if (window.matchMedia('(display-mode: window-controls-overlay)').matches) return true;
            }
        } catch (e) {}
        return false;
    };

    const run = () => {
        try {
            const isSingle = window.location.protocol === 'file:' || Boolean(window.__OFFLINE_SINGLE_BUNDLE__);
            const isPwa = !isSingle && detectPwaMode();
            if (!isSingle && !isPwa) return;
            const badgeText = isSingle ? 'PC' : 'PWA';
            const badgeColor = isSingle ? '#059669' : '#2563eb';
            const logoBox = document.querySelector('.app-logo-box');
            if (logoBox && !logoBox.querySelector('.hk-offline-mode-badge')) {
                logoBox.style.setProperty('position', 'relative', 'important');
                logoBox.style.setProperty('overflow', 'visible', 'important');
                const imgInside = logoBox.querySelector('img');
                if (imgInside) imgInside.style.borderRadius = '10px';
                const sp = document.createElement('span');
                sp.className = 'hk-offline-mode-badge';
                sp.textContent = badgeText;
                sp.style.cssText = 'position:absolute;bottom:-3px;right:-5px;padding:2px 5px;border-radius:5px;background:' + badgeColor + ';color:#fff;font-size:9.5px;font-weight:900;line-height:1;border:1.5px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,0.32);pointer-events:none;z-index:99;letter-spacing:0.2px;';
                logoBox.appendChild(sp);
            }
            const logoImg = logoBox ? logoBox.querySelector('img') : null;
            if (logoImg) {
                const drawFav = () => {
                    try {
                        const cnv = document.createElement('canvas');
                        cnv.width = 64; cnv.height = 64;
                        const ctx = cnv.getContext('2d');
                        if (!ctx) return;
                        ctx.drawImage(logoImg, 0, 0, 64, 64);
                        const bw = isSingle ? 30 : 40;
                        const bh = 20;
                        const bx = 64 - bw - 1;
                        const by = 64 - bh - 1;
                        ctx.fillStyle = '#ffffff';
                        ctx.beginPath();
                        ctx.roundRect ? ctx.roundRect(bx - 1.5, by - 1.5, bw + 3, bh + 3, 5) : ctx.rect(bx - 1.5, by - 1.5, bw + 3, bh + 3);
                        ctx.fill();
                        ctx.fillStyle = badgeColor;
                        ctx.beginPath();
                        ctx.roundRect ? ctx.roundRect(bx, by, bw, bh, 4) : ctx.rect(bx, by, bw, bh);
                        ctx.fill();
                        ctx.fillStyle = '#ffffff';
                        ctx.font = '900 12px sans-serif';
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        ctx.fillText(badgeText, bx + bw / 2, by + bh / 2 + 0.5);
                        const url = cnv.toDataURL('image/png');
                        document.querySelectorAll('link[rel*="icon"]').forEach(lk => lk.remove());
                        const lk = document.createElement('link');
                        lk.rel = 'icon';
                        lk.type = 'image/png';
                        lk.href = url;
                        document.head.appendChild(lk);
                    } catch (e) {}
                };
                if (logoImg.complete && logoImg.naturalWidth > 0) drawFav();
                else logoImg.addEventListener('load', drawFav, { once: true });
            }
        } catch (e) {}
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
    window.addEventListener('load', run);
    try {
        if (window.matchMedia) {
            const mq = window.matchMedia('(display-mode: standalone)');
            if (mq && mq.addEventListener) mq.addEventListener('change', run);
        }
    } catch (e) {}
    setTimeout(run, 100);
    setTimeout(run, 500);
})();
