/* HSC Locale: ko */
(function (root) {
  root.__HSC_LOCALES__ = root.__HSC_LOCALES__ || {};
  root.__HSC_LOCALES__['ko'] = {
    appTitleFull: "가열 교정 계산기 (Heat Straightening Calculator)",
    appTitleShort: "가열 교정 계산기",
    manualAndHelp: "작업 매뉴얼 및 기술 안내",
    closeModal: "✕ 닫기",
    darkModeToggle: "주/야간 테마 변경",
    offlineSupported: "오프라인 실행 지원",
    proBadgeTitle: "HSC Pro v1.2",

    secProjectTitle: "프로젝트 및 부재 정보",
    secProjectBadge: "A4 보고서 연동",
    lblProject: "프로젝트",
    lblBlockNo: "블록 / 부재",
    lblDrawingNo: "도면 번호",

    colorBlack: "흑열 · 저온 (< 290°C)",
    colorBlue: "청열 취성 구간 (290~380°C · 가공 금지)",
    colorFaintRed: "암흑적색 · 예비 가열 (380~520°C)",
    colorDarkRed: "암적색 · 적정 교정 온도 (520~600°C)",
    colorDullRed: "진암적색 · 상한 근접 (600~650°C)",
    colorOverheat: "명적색/주황 · 과열 위험 (> 650°C)",
    colorDuplexSafe: "듀플렉스 상한 이내 (≤ 300°C · 기계교정 우선)",
    colorDuplex475: "듀플렉스 475°C α′ 취성 위험 (> 300°C · 가열 금지)",
    colorDuplexSigma: "듀플렉스 σ·χ 석출 고위험 (≥ 600°C · 화염가열 금지)",
    lblTorchTip: "🔥 권장 토치 화구",
    lblLineSpeed: "🚀 선상 가열 권장 속도",
    lblWorkTime: "⏱️ 예상 소요 시간",
    unitMin: "분",
    lblTotal: "총",
    lblHeatCool: "가열+냉각",

    secStructTitle: "구조물 형상 및 판 두께",
    secStructBadge: "구속도 자동 추천",
    lblRestraintLevel: "구속 조건 (현장 적용 기준)",
    optRestraintLow: "Low Restraint (저구속 · 부재 이동 자유로움 · ×1.00)",
    optRestraintMedium: "Medium Restraint (중구속 · 구조물 부착으로 이동 제한 · ×1.20)",
    optRestraintHigh: "High Restraint (고구속 · 거의 완전 구속/후판·보수 · ×1.45)",
    lblStructType: "구조물 형상",
    lblThickness: "판 두께 (t)",
    lblThickFlange: "플랜지 두께 (tf)",
    lblWebThickness: "웨브 두께 (tw)",
    optFree: "자유단 철판 (Edge / Free plate)",
    optPanel: "보강재 부착 패널 (Deck / Bulkhead)",
    optTjoint: "T-joint (1면 교정 전용)",
    optFlange: "플랜지 꺾임 교정 (T-Bar · H-Beam Flange)",
    optTbar: "T-Bar (빌트업 론지 / T형강)",
    optHbeam: "H-Beam / I-Beam (형강)",
    optTubular: "원통형 폐쇄 단면 (Monopile)",
    optBox: "Box Girder (폐쇄 박스 단면)",
    optClamped: "강제 구속 상태 (Strongback 적용)",

    secDimTitle: "부재 치수 및 초기 변형",
    secDimBadge: "mm 기준",
    lblDimL: "전체 길이 (L)",
    lblMemberWidth: "부재 폭 (B)",
    lblDimLFlange: "플랜지 폭 (Bf)",
    lblDimLPanel: "보강재 간격 (s)",
    lblDimD: "용접부 위치 (D)",
    lblWeldCenter: "중앙",
    lblDimInit: "초기 처짐 (δ₀)",
    lblWeldSide: "용접부 위치 면 (변형 방향)",
    optWeldTop: "상면 용접 (Top / Stiffener 측 → 중앙 하향 처짐)",
    optWeldBottom: "하면 용접 (Bottom / 반대측 → 중앙 상향 솟음)",
    lblLeverArm: "중립축~가열면 거리 e (mm)",
    hintLeverArm: "보·폐쇄단면은 필수입니다. 교정량 ∝ 1/e",
    lblHeatLength: "선상 가열 길이 (mm, 선택)",
    lblCustomAllowable: "허용 변형 한계 (mm, 선택)",
    lblToleranceStd: "허용 변형 규격 기준",
    optTolEnC2: "EN 1090-2 Class 2 (정밀 · L/1000 · Bf/150)",
    optTolEnC1: "EN 1090-2 Class 1 (일반 · L/1000 · Bf/100)",
    optTolAws: "AWS D1.1 Cl. 7.22 / 5.22 (보 직진도 · s/150)",
    optTolIacs: "IACS Rec. 47 (조선 · 보강판 4 mm)",
    optTolCustom: "직접 입력 (Project / Spec)",
    placeholderBeamH: "단면 높이 H (mm)",
    btnApplyHalfH: "H/2 적용",
    errInvalid: "올바른 값을 입력하세요",
    errMin: "{min} 이상이어야 합니다",

    secHeatTitle: "가열 및 냉각 조건",
    secHeatBadge: "AWS D1.1 · DNV",
    lblSteelGrade: "강종 (허용 온도 기준)",
    optSteelCarbon: "일반 탄소강 (≤ 650°C · AWS D1.1)",
    optSteelTmcp: "TMCP 조선·해양강 (≤ 600°C · DNV)",
    optSteelQt: "Q&T 고장력강 (≤ 590°C · AWS D1.1)",
    optSteelDuplex: "듀플렉스 / 슈퍼듀플렉스 STS",
    lblHeatPattern: "가열 패턴 (Heating Pattern)",
    optHeatLine: "선상 가열 (Line Heating · 각변형)",
    optHeatVee: "쐐기형 가열 (Vee Heating · 굽힘/형강)",
    optHeatSpot: "점 가열 (Spot Heating · 국부 요철)",
    lblVeeDepth: "쐐기 깊이 (d_vee)",
    lblRestraint: "구속도 계수 (c)",
    lblTemp: "목표 온도 (°C)",
    lblWidth: "가열 폭 (W, mm)",
    lblWidthVee: "쐐기 밑변 폭 (W, mm)",
    lblWidthSpot: "스폿 직경 (ØW, mm)",
    lblCooling: "냉각 방식",
    optAir: "공랭 (Normal Air Cooling)",
    optWater: "수랭 (강재 315°C 미만 냉각 후 분사)",
    optTrailing: "직후행 수랭 (Trailing Water)",
    lblSpeed: "이동 속도 (mm/min)",
    lblDelay: "냉각 지연 (분)",
    hintTrailingNoMult: "※ 참고 기록용: 1단계(보수적)는 냉각 배수 ×1.0 고정, 2단계(×1.30)·3단계(×1.40)에 현장 냉각 배수가 반영됩니다.",

    secSketchTitle: "교정 거동 시각화 스케치",
    secSketchBadge: "실시간 도면",
    secResultTitle: "실시간 예측 결과",
    secResultBadge: "열탄소성 해석",

    safeTemp: "✔️ 온도 규격 만족 (AWS D1.1 기준 ≤ 650°C)",
    warnTemp: "⚠️ [경고] 최대 허용 온도(650°C) 초과! 취성 및 조직 손상 위험",
    warnTempOverLimit: "목표 온도가 강종 상한({limit}°C)을 초과했습니다",
    warnBlueHeat: "청열 취성 구간이면서 가열 효과가 낮습니다. 목표 온도를 재검토하세요",
    warnTrailingWater315: "직후행 수랭은 315°C 미만 수랭 원칙과 충돌할 수 있습니다. 적용 기준을 확인하세요",
    warnWaterCool315: "강재 315°C 미만으로 냉각된 뒤 물을 적용하세요",
    warnOverCorrection: "예상 잔류 처짐이 ±허용치 대역을 벗어납니다(과교정)",
    warnStepTooCoarse: "1회 교정량이 허용치의 2배를 넘습니다. 가열 폭·온도·구속도를 조정하세요",
    warnCyclesExceed: "권장 가열 횟수가 과다합니다. 교정 방식을 재검토하세요",
    warnNoEffect: "현재 입력으로는 교정 효과가 없습니다(구속도·가열 폭 확인)",
    warnCClamped: "구속도 계수가 0~1 범위로 제한되었습니다",
    warnDClamped: "용접부 위치가 0~L 범위로 제한되었습니다",
    warnRotationExceed: "1회 회전각이 허용 한도를 초과합니다",
    noteColorGuide: "참고용: 온도 확인은 온도 지시 크레용·적외선 온도계로 수행하세요",
    distPassFmt: "✔️ 규격 합격 (초기 변형 {init} mm ≤ 허용 {allow} mm) — 가열 교정 불필요",
    distFailFmt: "⚠️ 규격 초과 (초기 변형 {init} mm > 허용 {allow} mm) — 가열 교정 필요",
    distFailDuplexFmt: "⚠️ 규격 초과 (초기 변형 {init} mm > 허용 {allow} mm) — 기계적 교정 우선 (승인된 제한적 열간교정만 허용)",
    distPassBasisFmt: "근거: {std} 기준 허용치 {expr} = {allow} mm (여유치 +{margin} mm 확보)",
    distFailBasisFmt: "근거: {std} 기준 허용치 {expr} = {allow} mm (초과량 {margin} mm)",
    resShrink: "선형 수축량 (ΔL)",
    resSingle: "1단면 가열 수직 교정량 (Δδ)",
    resSingleVee: "1회 쐐기 직선도 교정량 (Δδ)",
    resSingleSpot: "1스폿 평탄도 교정량 (Δδ)",
    resBoth: "Toe 양쪽 가열 수직 교정량 (Δδ)",
    cycleRec: "권장 가열 횟수",
    cycleUnit: "회",
    cycleRecSpot: "권장 스폿 갯수",
    cycleRecVee: "권장 쐐기 가열 횟수 (사이클)",
    spotUnit: "개",
    spotLayoutFmt: "(약 {rows}열 × {cols}개)",
    remain: "완료 후 예상 잔류 처짐",
    lblLastPassW: "마지막 회차 권장 가열폭 (잔류 0 목표)",
    warnOver: "🔥 [주의] 역변형(과교정) 발생이 예상됩니다.<br>가열 폭(W)을 줄이거나 1면 가열로 미세 조정하십시오.",
    noteTjoint: "※ T-joint 구조는 반대편 1면 가열만 적용됩니다.",
    noteFlange: "※ 플랜지 꺾임 교정은 웨브 반대쪽 플랜지 외면 중앙 1면 직선 가열만 적용됩니다.",
    noteVeeSpot: "※ 쐐기형·점 가열은 1패스(1회 가열) 기준 교정량(Δδ)으로 산출됩니다.",
    veeInfoFmt: "※ 쐐기형 가열(직선도 교정): 쐐기 깊이 {depth} mm · 정점각 {deg}° (권장 15°~60°) 기준 1회 교정량",
    fhwaVeeRefFmt: "FHWA-IF-99-004 참고: φ_b ≈ {mrad} mrad · Δδ ≈ {dv} mm",
    spotInfoFmt: "※ 점 가열(평탄도 교정): 스폿 직경 Ø{dia} mm · 권장 지그재그 피치 ≈ {pitch} mm 기준 1스폿당 교정량",

    cvsWeld: "용접부",
    cvsDist: "거리",
    cvsLen: "길이",
    cvsInit: "초기",
    cvsRemain: "잔류",
    cvsFlangeWidth: "플랜지 폭 (Bf)",
    cvsHeatLine: "직선 가열 (Line Heating)",
    cvsVeeZone: "V-가열",
    cvsTopView: "평면도 (스폿 배열)",
    cvsSideView: "단면도 (평탄도 회복)",
    cvsSpotPitch: "피치",

    btnSaveRecord: "💾 계산 결과 저장",
    btnLoadLast: "📂 최근 값 불러오기",
    btnShareQr: "📲 QR 공유",
    hintShareQr: "현재 입력 조건을 QR 코드·링크로 공유 (PRO 전용)",
    qrShareModalTitle: "📲 QR 코드 · 링크 공유",
    qrShareModalHint: "상대방 스마트폰으로 QR을 스캔하거나 링크를 열면 현재 입력 조건과 3D 뷰가 그대로 복원됩니다.<br>※ 데이터는 별도 서버에 저장되지 않으며, 수신 기기도 Pro 활성화가 필요합니다.",
    btnCopyShareUrl: "📋 링크 복사",
    btnDownloadQrPng: "💾 QR 이미지 저장",
    btnNativeShare: "📤 바로 공유",
    alertShareUrlCopied: "✅ 공유 링크가 복사되었습니다.",
    proSampleQrShareTitle: "🔒 QR 코드 실시간 공유 (PRO 전용)",
    proSampleQrShareDesc: "인쇄 전 현재 입력 조건을 QR 코드·링크·이미지로 바로 공유하는 기능은 PRO 전용입니다.<br>위 화면은 샘플 미리보기입니다.",
    btnPrintA4: "🖨️ 작업지시서 인쇄",
    btnExportCSV: "📊 CSV 내보내기",
    btnExportJSON: "📤 JSON 백업",
    btnImportJSON: "📥 JSON 복원",
    btnClearAll: "🗑 전체 삭제",

    recordsTitle: "저장된 가열 교정 이력",
    colTime: "저장 시간",
    colProject: "프로젝트 / 부재",
    colStruct: "구조물",
    colThick: "두께(t)",
    colTemp: "온도(°C)",
    colWidth: "가열폭(W)",
    colDeltaL: "수축량(ΔL)",
    colCycles: "권장 횟수",
    colAction: "관리",
    btnApply: "불러오기",
    btnDelete: "삭제",
    noSaved: "저장된 계산 이력이 없습니다.",

    alertSave: "계산 결과가 저장되었습니다.",
    alertLoad: "최근 저장된 데이터를 불러왔습니다.",
    alertNoData: "저장된 데이터가 없습니다.",
    confirmClearAll: "저장된 모든 이력을 삭제하시겠습니까?",
    alertImportOk: "백업 데이터를 복원했습니다.",
    alertImportErr: "올바른 JSON 백업 파일이 아닙니다.",
    placeholderTargetCorr: "목표 1회 교정량 (mm)",
    btnSolveWidth: "W 역산 적용",
    btnApplyRecWidth: "권장 W 적용 ({w}mm)",
    alertSolveWidthErr: "현재 조건에서 가열폭을 역산할 수 없습니다. 입력값을 확인하세요.",
    placeholderSearchRec: "프로젝트 / 블록 / 구조물 검색...",
    printQcTitle: "5. 작업 전/후 QC 점검",
    printQcTemp: "온도 계측 (크레용 / IR)",
    printQcCool: "315°C 미만 냉각 후 수랭",
    printQcNdt: "교정 후 VT · MT/PT 점검",
    alertFreeSaveLimit: "무료 버전은 최대 {max}건까지 저장됩니다. Pro 버전에서 300건까지 저장할 수 있습니다.",
    settings_title: "HSC Pro 라이선스 · 버전 비교 및 인증",
    settings_banner_title: "HSC Pro 라이선스 인증",
    settings_banner_desc: "모든 구조물 형상·구속도·표준 형강 프리셋·3D 뷰·A4 작업지시서 및 QR 코드·최대 300건 저장을 잠금 해제합니다.",
    settings_dev_id_lbl: "내 기기 고유번호 (Device ID)",
    btn_copy_dev_id: "📋 기기번호 복사",
    settings_dev_id_note: "리딤 코드는 기기 고유번호({dev})에 귀속되어 발급됩니다.",
    settings_compare_title: "📌 Free vs Pro 기능 비교",
    settings_compare_free: "Free: 자유단 철판 · 플랜지 꺾임 · 저/중구속 · 선상 가열 · 공랭 · 2D · 저장 5건",
    settings_compare_pro: "Pro: 모든 형상 · 표준 형강 프리셋 · 고구속 · 쐐기/점 · 수랭/직후행 · 3D · A4 인쇄 · QR · 로고 · 300건",
    pwaInstallGuideText: "📱 브라우저 메뉴(⋮ 또는 공유 버튼)에서 <b>[홈 화면에 추가]</b>를 선택하시면 오프라인에서도 앱처럼 바로 실행됩니다.",
    proBadgeOnly: "PRO 전용 · 샘플",
    btnUpgradePro: "Pro 활성화",
    proSampleHighMsg: "고구속(High Restraint)은 PRO 전용 기능입니다. 현재 샘플값(t=20, L=2000, δ₀=10 mm)으로 미리보기 중입니다.",
    proSampleStructMsg: "해당 구조물 형상은 PRO 전용 기능입니다. 현재 샘플값(t=20, L=2000, δ₀=10 mm)으로 미리보기 중입니다.",
    proSample3dMsg: "3D 뷰는 PRO 전용 기능입니다. 현재 샘플 부재(H-Beam)로 미리보기 중입니다.",
    proSamplePrintTitle: "🔒 A4 작업지시서 인쇄 및 QR 코드 (PRO 전용)",
    proSamplePrintDesc: "실제 입력값 기반 A4 작업지시서 인쇄·PDF 출력 및 현장 스캔용 QR 코드 생성·복원은 PRO 전용 기능입니다.<br>위 화면은 샘플 미리보기입니다.",
    proSampleBrandTitle: "🔒 회사명/로고 변경 (PRO 전용)",
    proSampleBrandDesc: "보고서 헤더에 표시되는 회사명과 로고 커스터마이징은 PRO 전용 기능입니다.<br>위 화면은 샘플 미리보기입니다.",
    proSampleCalcDesc: "선택하신 기능은 PRO 전용입니다. 프리버전에서는 위 샘플값만 미리보기로 제공되며, Pro 활성화 시 실제 입력값으로 무제한 계산할 수 있습니다.",
    btnExpand: "▼ 펼치기",
    btnCollapse: "▲ 닫기",
    lblBeamPreset: "표준 형강 프리셋 (KS · JIS · ASTM)",
    optBeamPresetNone: "-- 표준 형강 선택 (tf · tw · B · e 자동 입력) --",
    hintBeamPreset: "※ PRO 전용: 표준 형강 선택 시 플랜지(tf)·웨브(tw)·폭(B)·중립축 거리(e)가 자동 입력됩니다.<br>프리버전에서는 규격 치수와 샘플 계산값만 미리보기로 제공됩니다.",
    hintCalcMode: "1단계는 공식 검사 기준(냉각 ×1.0),<br>2·3단계는 현장 경험·수랭 배수가 반영됩니다.",
    hintPrintQr: "A4 작업지시서 출력 및 현장 조건·3D 복원용 QR 코드 삽입 (PRO 전용)",
    proSampleQrMsg: "A4 작업지시서 QR 코드 스캔·조건 복원은 PRO 전용 기능입니다.<br>Pro 활성화 후 스캔하면 입력 조건과 3D 뷰가 자동 복원됩니다.",
    proSampleBeamPresetDesc: "KS/JIS/ASTM 표준 형강(H-Beam · T-Bar) 자동 입력은 PRO 전용 기능입니다. 프리버전에서는 규격 치수 및 샘플 계산값만 미리보기로 제공됩니다.",
    lblPrintQrHint: "QR · 조건/3D",
    step1_title: "1단계: 이메일로 즉시 발급 신청",
    step1_my_dev: "기기번호",
    step1_applicant_name: "신청자 성함",
    ph_applicant_name: "홍길동",
    step1_email_label: "이메일 주소",
    ph_email: "name@example.com",
    step1_btn_get: "코드 발급",
    step1_guide: "성함과 이메일을 입력하면 기기번호 기준 인증 코드가 발송됩니다.",
    step1_spam_notice: "※ 메일이 보이지 않으면 스팸/프로모션함을 확인해 주세요.",
    step2_title: "2단계: 후원 및 문의",
    step2_kakaopay: "💛 카카오페이 후원",
    step2_buymeacoffee: "☕ Buy Me a Coffee",
    step2_inquiry: "발급·라이선스 문의",
    step2_kakao_chat: "카카오톡 1:1 문의",
    step3_title: "3단계: 리딤 코드 입력 및 활성화",
    step3_desc: "발급받은 인증 코드를 입력하고 Pro 활성화 버튼을 누르세요.",
    btn_activate_pro: "🔓 Pro 활성화",
    btn_close_x: "닫기",
    err_name_required: "신청자 성함을 입력해 주세요.",
    err_email_invalid: "올바른 이메일 주소를 입력해 주세요.",
    status_sending: "발송 중...",
    status_processing_title: "코드 발급 요청 처리 중",
    status_sending_mail: "{email} 로 인증 코드를 발송하고 있습니다.",
    err_sheet_log_failed: "서버 응답을 확인할 수 없습니다. 잠시 후 다시 시도해 주세요.",
    btn_resend: "재발송",
    status_sent_title: "{email} 발송 완료",
    status_sent_line1: "발급 코드: <b>{code}</b>",
    status_sent_line2: "아래 3단계 입력란에 자동 채워졌으니 [Pro 활성화]를 눌러 주세요.",
    status_sent_spam: "메일함이 비어 있으면 스팸함을 확인해 주세요.",
    alert_dev_id_copied: "기기번호({dev})가 복사되었습니다.",
    alert_kakao_copied: "기기번호({dev})가 복사되었습니다. 카카오톡 문의창으로 이동합니다.",
    msg_kakao_user_prefix: "신청자: {name}",
    msg_kakao_copy_template: "[HSC Pro 문의] {user} / 기기번호: {dev}",
    err_reg_name_req: "성함을 입력해 주세요. (기기번호: {dev})",
    err_reg_code_fmt: "코드 형식이 올바르지 않습니다. (예: HEAT-{dev}-XXXXX-XXXXX)",
    msg_pro_verified: "✅ {holder}Pro 인증이 완료되었습니다! (기기: {dev})",
    err_pro_dev_mismatch: "다른 기기({codeDev})용 코드입니다. 현재 기기: {currentDev}",
    err_app_mismatch: "이 앱에서 사용할 수 없는 코드({prefix})입니다.",
    err_pro_invalid: "유효하지 않거나 해지된 코드입니다.",
    err_pro_exception: "코드 검증 중 오류가 발생했습니다.",
    status_pro_active: "✅ Pro 활성화 완료 · 기기: {dev} {holder}",
    status_free_mode: "ℹ️ 현재 Free 버전 사용 중 · 기기: {dev}",
    btn_pwa_install_guide: "📱 홈 화면에 추가(PWA) 안내",
    btn_offline_bundle: "📦 오프라인 실행 파일 안내",
    msg_offline_bundle_guide: "PWA 설치를 통해 오프라인 환경에서도 동일하게 사용할 수 있습니다.",
    msg_offline_bundle_locked: "오프라인 단일 HTML 번들은 별도 승인된 기기에서만 제공됩니다.",
    msg_offline_bundle_working: "생성 중...",
    msg_offline_bundle_done: "완료되었습니다.",
    lblCalcMode: "계산 로직 단계 (보정 기준)",
    optCalcConservative: "1단계: 보수적 (규격 안전 기준 · 기본)",
    optCalcStandard: "2단계: 표준 (일반 현장 경험치)",
    optCalcAggressive: "3단계: 적극적 (숙련 · 집중 가열)",
    warnCalcModeEmpirical: "현장 경험 보정 모드가 적용되었습니다. 공식 검사·선급 제출 시 1단계(보수적) 기준으로 확인하세요.",
    warnVeeExceedsWidth: "쐐기 깊이(d_vee)가 부재 폭(B)을 초과합니다. 치수를 확인하세요.",
    warnDuplexBanner: "⛔ [듀플렉스 STS] 일반 화염가열 금지! 기계적 교정 우선 · 승인된 제한적 열간교정만 허용",
    warnDuplexFlameProhibited: "듀플렉스/슈퍼듀플렉스 스테인리스강은 탄소강처럼 무분별한 화염가열을 적용하면 안 됩니다. 기계적 교정을 우선 적용하고, 열간교정은 절차서·발주처 승인 후 제한적으로만 수행하십시오.",
    warnDuplexSigmaRisk: "시그마(σ)·치(χ) 상 석출 위험 구간(600~1,000°C)! 충격인성과 내식성이 급락하며 특히 25Cr 슈퍼듀플렉스는 극도로 민감합니다.",
    warnDuplex475Risk: "475°C 취성(α′ 석출) 및 탄·질화물 석출 위험 구간(300~600°C)! 페라이트 취화·입계 부식 감수성이 증가합니다.",
    warnDuplexElasticNoEffect: "듀플렉스(2205·2507)는 300°C 이하에서 항복강도가 높아 대부분 탄성 복원되므로 실제 화염교정 효과가 극미합니다. 기계적 교정을 적용하세요.",
    duplexCycleHeld: "보류 (기계적 교정 우선)",
    duplexRemainHeld: "기계적 교정 후 재측정",
    duplexAdvisoryHtml: `<strong>⛔ 듀플렉스 / 슈퍼듀플렉스 STS 교정 수칙 (기계적 교정 우선)</strong><ul><li><b>야금학적 리스크:</b> 600~1,000°C σ·χ 상 석출(인성·내식성 급락), 475°C α′ 취성·탄/질화물, 현장 국부가열에 의한 상비(F/A) 붕괴 및 CAC-A·일반 철계 공구에 의한 탄소 픽업·철분 오염.</li><li><b>교정 우선순위:</b> 예방(구속 지그·역변형·균형 패스·입열/층간온도 관리) → <b>1순위 기계적 교정</b>(유압 프레스·잭·롤러 등 점진 교정) → <b>2순위 제한적 열간교정</b>(별도 절차서·발주처/제3자 승인 필수).</li><li><b>현장·사후 QA/QC:</b> 비접촉 온도계·열전대·템피스틱으로 국부 과열/체류시간 감시, STS 전용 브러시/디스크 세정(철분 교차오염 차단), 교정 후 PT/VT(필요 시 UT)·치수 재측정·페라이트 함량·ASTM A923/CVN 연계 및 NCR·열이력 문서화.</li></ul>`,
    printNoteBodyDuplex: "• <b>일반 화염가열 금지:</b> 듀플렉스/슈퍼듀플렉스 STS는 600~1,000°C σ·χ 상 석출, 475°C α′ 취성, 상비(F/A) 붕괴 및 철분 오염 위험으로 무분별한 화염교정을 금지합니다.<br>• <b>우선순위:</b> 예방(지그·역변형·입열 관리) → 1순위 기계적 교정(프레스/잭/롤러) → 2순위 승인된 제한적 열간교정(별도 WPS/절차서 및 발주처·제3자 승인 필수).<br>• <b>작업 통제:</b> 비접촉 온도계·열전대·템피스틱으로 국부 과열 및 체류시간을 감시하고, CAC-A·철계 공구 사용을 금지하며 STS 전용 브러시/디스크로 전·후 세정하십시오.",
    printQcDuplexApproval: "절차서·발주처/제3자 사전 승인",
    printQcDuplexTemp: "국부 온도·체류시간 감시 (IR/열전대)",
    printQcDuplexClean: "STS 전용 세정 · 철분 오염 차단",
    printQcDuplexDim: "평탄도·직진도·인접부 재측정",
    printQcDuplexNdt: "교정 후 PT/VT (필요 시 UT)",
    printQcDuplexMeta: "페라이트·A923/CVN 검토 및 NCR 기록",
    btnView3D: "3D 뷰",
    btnView2D: "2D 도면",
    tag3DView: "3D 인터랙티브",
    hint3DDrag: "드래그: 회전 · 휠: 확대",

    printTitle: "가열 교정 작업 계산서",
    printSubtitle: "Heat Straightening Work Sheet · AWS D1.1 / EN 1090-2",
    signOperator: "교정작업자",
    signPrepared: "작성자",
    signReviewed: "검토",
    signApproved: "승인",
    printDate: "출력 일시",
    printSpecs: "1. 대상 부재 및 가열 조건",
    printResults: "2. 역학 계산 및 교정 예측 결과",
    printSketch: "3. 교정 거동 개략도",
    printNotes: "4. 현장 작업 안전 수칙 (AWS D1.1 / DNV 기준)",
    printNoteBody: "• 탄소강 최대 가열 온도는 650°C(1200°F), TMCP 600°C, Q&T 590°C를 초과할 수 없습니다.<br>• 물 분무·젖은 헝겊·강제 송풍 등 가속 냉각은 강재 315°C(600°F) 미만 냉각 후에만 허용되며, 직후행 수랭은 적용 기준을 사전 확인하십시오.<br>• 허용 변형 한계는 선택한 적용 규격(EN 1090-2 · AWS D1.1 · IACS Rec. 47) 기준입니다. 승인된 절차서를 준수하고 교정 후 육안·MT/PT 점검을 권장합니다.",

    theorySummary: "📐 이론적 근거 · 역학 계산 로직 및 적용 규격 안내",
    theoryTitle: "가열 교정(Heat Straightening) 역학 원리 및 계산 로직",
    theoryHtml: `
      <p>가열 교정은 국부 영역을 가열할 때 주변의 차가운 강재가 열팽창을 구속하여 <b>고온 압축 소성 변형(Upsetting)</b>이 발생하고,<br>냉각 과정에서 영구적인 <b>잔류 수축(Residual Shrinkage)</b>이 형성되는 열탄소성 원리를 이용합니다.</p>
      <ul>
        <li><b>1. 선형 수축량 (ΔL)</b>: <code>ΔL = c × α × ΔT × W</code><br>
        • <code>c</code> (구속도 계수, 0~1): 구조물 형상·두께 선형 보간(10~15mm, 30~35mm) 및 현장 적용 기준 구속 조건(×1.00 / 1.20 / 1.45)을 반영합니다.<br>
        • <code>α</code>: 탄소강 평균 선팽창계수 <code>1.2 × 10⁻⁵ /°C</code>, <code>ΔT = T_target - 20°C</code>, <code>W</code>: 가열 폭(mm). (점 가열은 경험 상수 0.85/0.65 적용)</li>
        <li><b>2. 각변형 및 수직 교정량 (Δδ)</b>: <code>θ = ΔL / e</code>, <code>Δδ = θ × [D(L - D) / L]</code><br>
        • 판 형상은 <code>e = t</code>, 보·폐쇄단면(<code>T-Bar · H-Beam · Box · Tubular</code>)은 중립축~가열면 거리 <code>e ≥ t</code> 입력이 필수이며, 쐐기형 가열(Vee)은 <code>θ = ΔL / d_vee</code>를 사용합니다.<br>
        • <code>T-Bar · H-Beam</code>은 플랜지 두께(<code>tf</code>)와 웨브 두께(<code>tw</code>)를 함께 반영해 단면 강성 보정(<code>webFactor</code>)을 수행하며, 표준 형강 선택 시 비대칭 <code>T-Bar</code>의 중립축 거리(<code>e</code>)가 자동 산출됩니다.</li>
        <li><b>3. 냉각 원칙</b>: 1단계 보수적 모드에서는 냉각 가산 배수를 두지 않으며(×1.0 고정), 2단계 표준(수랭 ×1.15 · 직후행 ×1.30)·3단계 적극적(수랭 ×1.20 · 직후행 ×1.40) 모드에서는 현장 냉각 배수가 반영됩니다. 물 분무·젖은 헝겊·강제 송풍은 <b>315°C(600°F) 미만</b> 냉각 후에만 적용하며, 직후행 수랭은 적용 기준과의 정합성을 사전 확인하십시오.</li>
        <li><b>4. 허용 변형 한계 및 온도 확인</b>: 허용 변형 한계는 선택한 국제 규격(EN 1090-2 · AWS D1.1 · IACS Rec. 47) 또는 프로젝트 시방서 기준을 적용하십시오. 가열 색상·청열 구간 안내는 참고용이며 온도 지시 크레용·적외선 온도계로 측정하십시오.</li>
        <li><b>5. T-Bar · H-Beam 플랜지 꺾임(Flange Cupping)</b>: 웨브 반대쪽 <b>플랜지 외면 중앙선</b>을 따라 1면 직선 가열하며, <code>L = Bf</code>, <code>D = Bf / 2</code>, <code>t = tf</code>를 입력합니다.</li>
        <li><b>6. FHWA 문헌 참고 (FHWA-IF-99-004 · Avent &amp; Mukai)</b>: 쐐기형 가열의 기본 판 1회 소성 회전각은 <code>φ_b = 0.0147 × sin(ψ/3)</code> (<code>ψ</code>: 정점각), 기계적 잭 구속 계수는 <code>F_l = 0.6 + 2(M_j/M_p)</code>로 제시되며, 본 앱은 쐐기 가열 시 <code>φ_b</code> 기반 참고 비교값을 함께 제공합니다.</li>
        <li><b>7. 선상 가열 실측·화염 교정 문헌 근거 (DTU · KoreaScience · ArcelorMittal · Dillinger · AWS C4.4)</b>: 10~20mm 강판(500~700°C) 실험에서 1회 각변형은 10mm <code>0.8°~2.5°</code>, 15mm <code>0.4°~1.5°</code>, 20mm <code>0.2°~0.9°</code> 범위이며, 강구조 화염 교정식 <code>θ = m·q_s/t²</code>(연강 <code>m≈0.0033</code>, 고장력강 <code>m≈0.0028</code>)을 참고해 2·3단계 현장 보정(×2.8 / ×4.2)을 구성했습니다.</li>
      </ul>
    `,

    manualHtml: `
      <h4>📌 1. 안전 및 온도·냉각 요구사항</h4>
      <ul>
        <li><b>최대 목표 온도 제한:</b> 강재 성분·템퍼링 이력에 따라 탄소강 <b>650°C(1200°F)</b>, TMCP <b>600°C</b>, Q&amp;T <b>590°C</b> 이하로 제한합니다 (적용 규격·판본별 조항 확인).</li>
        <li><b>가속 냉각 제한 (315°C / 600°F):</b> 물 분무·젖은 헝겊·강제 송풍 등 가속 냉각은 강재가 <b>315°C 미만</b>으로 자연 냉각된 후에만 허용됩니다.</li>
        <li><b>허용 변형 규격 기준:</b> 국제 규격인 <b>EN 1090-2 Class 2(기본)</b>, Class 1, AWS D1.1, IACS Rec. 47 또는 직접 입력을 선택해 합/부 판정을 수행합니다.</li>
        <li><b>절차서 및 사후 검사(NDT):</b> 승인된 가열 절차서를 준수하고 온도 지시 크레용·적외선 온도계로 온도를 확인하며, 교정 후 육안(VT) 및 MT/PT 점검을 권장합니다.</li>
      </ul>
      <h4>📌 2. 역학 계산 공식</h4>
      <ul>
        <li><b>선형 수축량 (ΔL):</b> <code>ΔL = c × α × ΔT × W</code> (c는 0~1 범위 제한, 구속 조건 배수는 현장 적용 기준)</li>
        <li><b>수직 교정량 (Δδ):</b> <code>Δδ = (ΔL / e) × [D(L-D) / L]</code> (판 형상 <code>e = t</code>, 보·폐쇄단면 <code>e = leverArm</code>, 쐐기 가열 <code>d_vee</code>)</li>
        <li><b>형강 강성 보정 (tf · tw):</b> <code>T-Bar · H-Beam</code> 입력 시 플랜지 두께(<code>tf</code>)와 웨브 두께(<code>tw</code>)를 반영해 단면 강성 보정을 적용합니다.</li>
        <li><b>과교정 판정:</b> 예상 잔류 처짐이 <code>±허용치</code> 대역을 벗어날 때 경고합니다.</li>
      </ul>
      <h4>📌 3. 3단계 계산 로직 및 냉각 배수</h4>
      <ul>
        <li><b>3단계 계산 모드:</b> 공식 검사용 <b>1단계 보수적(×1.0 · 냉각 ×1.0)</b> 외에 실측·문헌 기반 <b>2단계 표준(×2.8)</b>, <b>3단계 적극적(×4.2)</b> 모드를 선택할 수 있습니다.</li>
        <li><b>수랭 (Water Cooling):</b> 강재 <b>315°C(600°F) 미만</b> 냉각 후 적용하며, 1단계 ×1.0, 2단계 ×1.15, 3단계 ×1.20 배수가 반영됩니다.</li>
        <li><b>직후행 수랭 (Trailing Water):</b> 315°C 미만 수랭 원칙과 충돌할 수 있으므로 적용 기준(AWS·선급 등) 및 절차 승인을 사전 확인하십시오 (1단계 ×1.0, 2단계 ×1.30, 3단계 ×1.40 반영).</li>
      </ul>
      <h4>📌 4. T-Bar · H-Beam 표준 형강 프리셋(PRO) 및 플랜지 꺾임 교정</h4>
      <ul>
        <li><b>표준 형강 프리셋 (KS · JIS · ASTM, PRO):</b> 24종의 표준 H-Beam · W-Shape · T-Bar 중 선택하면 <code>tf · tw · B · e</code> 값이 자동 입력되며, 비대칭 T-Bar는 중립축 거리(<code>e</code>)가 자동 계산됩니다.</li>
        <li><b>형강 수동 입력:</b> 직접 치수를 입력할 경우 플랜지 두께(<code>tf</code>), 웨브 두께(<code>tw</code>), 중립축~가열면 거리(<code>e</code>)를 입력하면 단면 강성과 레버암을 반영해 교정량과 권장 횟수를 산출합니다.</li>
        <li><b>플랜지 꺾임 교정:</b> 웨브 반대쪽 <b>플랜지 외면 중앙선</b>을 따라 길이 방향으로 1면 직선 가열하며, <b>'플랜지 꺾임 교정'</b> 선택 후 <code>L = Bf</code>, <code>D = Bf / 2</code>, <code>t = tf</code>를 입력하십시오.</li>
      </ul>
      <h4>📌 5. 인터랙티브 3D 뷰 · A4 작업지시서 및 QR 코드(PRO)</h4>
      <ul>
        <li><b>3D 뷰 및 A4 인쇄:</b> 스케치 상단 버튼으로 3D 회전·확대·초기화와 2D 치수 도면을 전환할 수 있으며, A4 작업지시서 인쇄 시에는 자동으로 2D 도면으로 전환되어 출력됩니다.</li>
        <li><b>A4 작업지시서 QR 코드 (PRO):</b> 출력물 우측 상단에 오프라인 QR 코드가 자동 삽입됩니다.<br>현장 스마트폰으로 QR 코드를 스캔하면 인쇄 당시의 입력 조건과 3D 뷰가 즉시 복원됩니다(Free 기기는 샘플 QR 표시 및 Pro 활성화 안내).</li>
        <li><b>실시간 QR 공유 (PRO):</b> 하단 <b>[QR 공유]</b> 버튼으로 인쇄 전에도 현재 입력 조건의 QR 팝업을 열어 링크 복사, QR 이미지(PNG) 저장 및 모바일 바로 공유를 할 수 있습니다.</li>
        <li><b>이력 관리:</b> 저장된 가열 교정 이력 옆 <b>펼치기/닫기</b> 버튼으로 목록을 여닫을 수 있으며, 검색 및 CSV/JSON 백업·복원을 지원합니다.</li>
      </ul>
      <h4>📌 6. Free / Pro 버전 기능 안내</h4>
      <ul>
        <li><b>Free:</b> 자유단 철판 · 플랜지 꺾임, 저/중구속, 선상 가열, 공랭, 2D 스케치, 이력 저장 최대 5건 (Pro 기능 선택 시 샘플 미리보기 제공).</li>
        <li><b>Pro:</b> 전체 9종 형상, 듀플렉스/슈퍼듀플렉스 STS 교정 제어·QA/QC 체크리스트, KS/JIS/ASTM 표준 형강 프리셋, 고구속, 쐐기/점 가열, 수랭/직후행 수랭, 인터랙티브 3D 뷰, A4 작업지시서 인쇄 및 QR 코드 복원, 회사명/로고 설정, 이력 저장 최대 300건.</li>
      </ul>
      <h4>📌 7. 참고 규격 및 문헌 (References)</h4>
      <ul>
        <li><b>AWS D1.1 / D1.1M:</b> Structural Welding Code — Steel (적용 판본별 해당 조항 확인)</li>
        <li><b>Stewart, J. P.:</b> <i>Flame Straightening Technology</i>, LaSalle, QUE, 1981</li>
        <li><b>AWS C4.4 / C4.4M:</b> Recommended Practices for Heat Shaping and Straightening with Oxyfuel Gas Heating Torches</li>
        <li><b>ArcelorMittal · Dillinger:</b> Structural Steel Flame Straightening Technical Guides (<code>θ = m·q_s/t²</code>)</li>
        <li><b>DTU · KoreaScience (선상 가열 실험 논문):</b> 10~20mm 선박 강판 선상 가열 각변형 실측 연구</li>
        <li><b>FHWA:</b> <i>Heat-Straightening Repairs of Damaged Steel Bridges</i></li>
        <li><b>EN 1090-2 / ASTM A6 / ISO 10721-2:</b> 강구조물 제작 공차 및 열간가공 기준</li>
      </ul>
      <h4>📌 8. 듀플렉스 / 슈퍼듀플렉스 STS 교정 가이드</h4>
      <ul>
        <li><b>1) 야금학적 리스크 (탄소강 방식 금지 사유):</b><br>• <b>σ(시그마)·χ(치) 상 석출:</b> 600~1,000°C 체류·서냉 시 취성 금속간화합물 석출로 충격인성·내식성 급락(25Cr 슈퍼듀플렉스는 특히 민감).<br>• <b>475°C 취성(α′) 및 탄·질화물 석출:</b> 중·저온 열이력 누적 시 페라이트 취화·입계 부식 감수성 증가.<br>• <b>상비(F/A) 붕괴:</b> 일반 PWHT는 부적합하며 현장 국부가열로는 고용화열처리 수준 복구 불가.<br>• <b>오염 리스크:</b> CAC-A·일반 철계 공구 사용 시 탄소 픽업·철분 오염으로 공식/SCC 기점 발생.</li>
        <li><b>2) 권장 교정 우선순위 및 현장 절차:</b><br>• <b>예방 우선:</b> 구속 지그·스트롱백, 역변형, 균형 패스, 층간온도·입열 관리.<br>• <b>1순위 — 기계적 교정:</b> 유압 프레스·잭·롤러 등 승인 장비로 점진 교정 후 균열·잔류응력 확인.<br>• <b>2순위 — 제한적 열간교정:</b> 기계 교정 불가 시 별도 절차서·발주처/제3자 승인 후 비접촉 온도계·열전대·템피스틱으로 국부 과열·체류시간 엄격 감시.<br>• <b>교차오염 차단:</b> STS 전용 브러시/디스크로 전·후 세정.</li>
        <li><b>3) 교정 후 QA/QC 확인 표:</b><div style="overflow-x:auto; margin-top:4px;"><table style="width:100%; border-collapse:collapse; font-size:11.5px;"><thead><tr style="background:var(--bg-soft);"><th style="border:1px solid var(--border-light); padding:4px 6px;">항목</th><th style="border:1px solid var(--border-light); padding:4px 6px;">확인 포인트</th></tr></thead><tbody><tr><td style="border:1px solid var(--border-light); padding:4px 6px; font-weight:700;">치수·형상</td><td style="border:1px solid var(--border-light); padding:4px 6px;">평탄도·직진도·각변형 및 인접 용접부 2차 변형 재측정</td></tr><tr><td style="border:1px solid var(--border-light); padding:4px 6px; font-weight:700;">비파괴검사(NDT)</td><td style="border:1px solid var(--border-light); padding:4px 6px;">PT/VT(필요 시 UT)로 미세균열·표면 결함 확인</td></tr><tr><td style="border:1px solid var(--border-light); padding:4px 6px; font-weight:700;">조직·상비·인성</td><td style="border:1px solid var(--border-light); padding:4px 6px;">사양 요구 시 페라이트 함량, 금속현미경/부식시험(ASTM A923 등), CVN 검토</td></tr><tr><td style="border:1px solid var(--border-light); padding:4px 6px; font-weight:700;">문서화</td><td style="border:1px solid var(--border-light); padding:4px 6px;">NCR/Deviation 기록, 열이력·사용 장비·승인자 이력 보관</td></tr></tbody></table></div></li>
      </ul>
      <h4>📌 9. 버전 히스토리</h4>
      <ul>
        <li><b>v1.3:</b> 듀플렉스/슈퍼듀플렉스 스테인리스강 강종 옵션(PRO 전용) 추가, 화염교정 금지·시그마(σ)/475°C 취성·탄성 복원 경고 및 권장 횟수 보류 처리, 기계적 교정 우선 가이드 카드, A4 전용 QA/QC 6항목 체크리스트 및 도움말 매뉴얼 보강.</li>
        <li><b>v1.2:</b> KS/JIS/ASTM 표준 형강(H-Beam·T-Bar) 프리셋 자동 입력(PRO), A4 작업지시서 오프라인 QR 코드 삽입 및 하단 [QR 공유] 실시간 QR·링크 공유(PNG 저장·모바일 공유·3D 뷰 복원, PRO), T-Bar·H-Beam 플랜지(tf)·웨브(tw) 두께 반영 및 3D 용접부·가열 패턴 고도화, 국제 허용 변형 규격(EN 1090-2 Class 2 기본·AWS D1.1·IACS Rec. 47) 정비 및 구속 조건(현장 적용 기준) 표기 개선, 2·3단계 수랭·직후행 수랭 현장 배수 반영, 저장 이력 펼치기/닫기 버튼 및 Free/Pro 기능 구분·샘플 미리보기 제공.</li>
        <li><b>v1.1:</b> 인터랙티브 3D 회전 뷰(인쇄 시 2D 자동 전환), 3단계 현장 보정 모드, 보/폐쇄단면 레버암(e) 입력, 토치 팁 기반 가열폭 자동 제안, 입력 검증·경고 시스템 추가.</li>
        <li><b>v1.0:</b> ISKorea 표준 UI 적용, 14개국 다국어 지원, 오프라인 PWA 및 A4 작업지시서 인쇄 기능 추가.</li>
      </ul>
      <h4>📌 10. 법적 고지 (Legal Notice)</h4>
      <ul>
        <li>1. 본 프로그램의 가열 교정 계산 로직은 AWS D1.1, DNV, EN 1090-2, IACS Rec. 47, FHWA 등 공학 원리와 문헌을 기반으로 설계된 현장 참고용입니다.<br>실제 작업 시 반드시 승인된 절차서와 책임 엔지니어 검토, 온도 계측(크레용/IR) 및 사후 비파괴검사(VT·MT/PT)를 거쳐야 하며, 계산 결과의 단순 적용으로 발생한 결과에 대해 개발자는 법적 책임을 지지 않습니다.</li>
        <li>2. 본 프로그램의 Free 버전은 비상업적인(기본) 용도에 한해 무료로 제공되며, PRO 기능은 만료일 없는 라이선스(해당 메이저 버전 및 기기 수명 주기 내 제공)로 활성화됩니다.<br>단, 클라우드·호스팅 환경 변화에 따른 온라인 서비스 지속 의무는 면책됩니다.</li>
        <li>3. 본 프로그램을 무단으로 수정, 복제, 역설계(디버깅)하거나 상업적으로 재배포하는 행위를 금지합니다.</li>
      </ul>
    `
  };
})(typeof window !== 'undefined' ? window : globalThis);
