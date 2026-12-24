/* HSC Locale: ja */
(function (root) {
  root.__HSC_LOCALES__ = root.__HSC_LOCALES__ || {};
  root.__HSC_LOCALES__['ja'] = {
    appTitleFull: "加熱矯正計算機 (Heat Straightening Calculator)",
    appTitleShort: "加熱矯正計算機",
    manualAndHelp: "作業マニュアル・技術ガイド",
    closeModal: "✕ 閉じる",
    darkModeToggle: "テーマ切替",
    offlineSupported: "オフライン対応",
    proBadgeTitle: "HSC Pro v1.2",

    secProjectTitle: "プロジェクト・部材情報",
    secProjectBadge: "A4 報告書連動",
    lblProject: "プロジェクト",
    lblBlockNo: "ブロック / 部材",
    lblDrawingNo: "図面番号",

    colorBlack: "黒熱 · 低温 (< 290°C)",
    colorBlue: "青熱脆性域 (290~380°C · 加工禁止)",
    colorFaintRed: "暗黒赤色 · 予熱 (380~520°C)",
    colorDarkRed: "暗赤色 · 適正矯正 (520~600°C)",
    colorDullRed: "濃暗赤色 · 上限付近 (600~650°C)",
    colorOverheat: "明赤色 · 過熱危険 (> 650°C)",
    colorDuplexSafe: "二相STS 上限内 (≤ 300°C · 機械矯正優先)",
    colorDuplex475: "二相STS 475°C α′ 脆化危険 (> 300°C · 加熱禁止)",
    colorDuplexSigma: "二相STS σ・χ 析出高危険 (≥ 600°C · 火炎加熱禁止)",
    lblTorchTip: "🔥 推奨トーチ火口",
    lblLineSpeed: "🚀 線状加熱 推奨速度",
    lblWorkTime: "⏱️ 予想所要時間",
    unitMin: "分",
    lblTotal: "合計",
    lblHeatCool: "加熱+冷却",

    secStructTitle: "構造形式および板厚",
    secStructBadge: "拘束度自動推奨",
    lblRestraintLevel: "拘束条件 (現場適用基準)",
    optRestraintLow: "Low Restraint (低拘束 · 自由な移動が可能 · ×1.00)",
    optRestraintMedium: "Medium Restraint (中拘束 · 構造物取付で移動制限 · ×1.20)",
    optRestraintHigh: "High Restraint (高拘束 · ほぼ完全拘束/厚板補修 · ×1.45)",
    lblStructType: "構造形式",
    lblThickness: "板厚 (t)",
    lblThickFlange: "フランジ厚 (tf)",
    lblWebThickness: "ウェブ厚 (tw)",
    optFree: "自由端鋼板 (Edge / Free plate)",
    optPanel: "補強パネル (Deck / Bulkhead)",
    optTjoint: "T継手 (片面矯正専用)",
    optFlange: "フランジ折れ矯正 (T-Bar · H形鋼)",
    optTbar: "Tバー (ビルトアップロンジ)",
    optHbeam: "H形鋼 / I形鋼 (H-Beam)",
    optTubular: "円筒閉鎖断面 (Monopile)",
    optBox: "ボックスガーダー (閉鎖断面)",
    optClamped: "強制拘束状態 (Strongback)",

    secDimTitle: "部材寸法および初期たわみ",
    secDimBadge: "単位: mm",
    lblDimL: "全長 (L)",
    lblMemberWidth: "部材幅 (B)",
    lblDimLFlange: "フランジ幅 (Bf)",
    lblDimLPanel: "補強材間隔 (s)",
    lblDimD: "溶接位置 (D)",
    lblWeldCenter: "中央",
    lblDimInit: "初期たわみ (δ₀)",
    lblWeldSide: "溶接位置面 (変形方向)",
    optWeldTop: "上面溶接 (Top / 補強材側 → 中央下向き)",
    optWeldBottom: "下面溶接 (Bottom / 反対側 → 中央上向き)",
    lblLeverArm: "中立軸〜加熱面距離 e (mm)",
    hintLeverArm: "梁・閉鎖断面は必須です。矯正量 ∝ 1/e",
    lblHeatLength: "線状加熱長さ (mm, 任意)",
    lblCustomAllowable: "許容変形限度 (mm, 任意)",
    lblToleranceStd: "許容変形規格基準",
    optTolEnC2: "EN 1090-2 Class 2 (精密 · L/1000 · Bf/150)",
    optTolEnC1: "EN 1090-2 Class 1 (一般 · L/1000 · Bf/100)",
    optTolAws: "AWS D1.1 Cl. 7.22 / 5.22 (直進度 · s/150)",
    optTolIacs: "IACS Rec. 47 (造船 · 補強板 4 mm)",
    optTolCustom: "直接入力 (Project / Spec)",
    placeholderBeamH: "断面高さ H (mm)",
    btnApplyHalfH: "H/2 適用",
    errInvalid: "正しい値を入力してください",
    errMin: "{min} 以上である必要があります",

    secHeatTitle: "加熱および冷却条件",
    secHeatBadge: "AWS D1.1 · DNV",
    lblSteelGrade: "鋼種 (許容温度基準)",
    optSteelCarbon: "一般炭素鋼 (≤ 650°C · AWS D1.1)",
    optSteelTmcp: "TMCP 造船・海洋鋼 (≤ 600°C · DNV)",
    optSteelQt: "Q&T 高張力鋼 (≤ 590°C · AWS D1.1)",
    optSteelDuplex: "二相 / スーパー二相STS",
    lblHeatPattern: "加熱パターン (Heating Pattern)",
    optHeatLine: "線状加熱 (Line Heating · 角変形)",
    optHeatVee: "くさび加熱 (Vee Heating · 曲げ/形鋼)",
    optHeatSpot: "点加熱 (Spot Heating · 局部凹凸)",
    lblVeeDepth: "くさび深さ (d_vee)",
    lblRestraint: "拘束係数 (c)",
    lblTemp: "目標温度 (°C)",
    lblWidth: "加熱幅 (W, mm)",
    lblWidthVee: "くさび底幅 (W, mm)",
    lblWidthSpot: "スポット径 (ØW, mm)",
    lblCooling: "冷却方式",
    optAir: "空冷 (Normal Air Cooling)",
    optWater: "水冷 (315°C 未満で散水)",
    optTrailing: "追従水冷 (Trailing Water)",
    lblSpeed: "移動速度 (mm/min)",
    lblDelay: "冷却遅延 (分)",
    hintTrailingNoMult: "※ 参考記録用：第1段階(保守的)は冷却倍率 ×1.0 固定、第2段階(×1.30)・第3段階(×1.40)で現場冷却倍率を反映します。",

    secSketchTitle: "矯正挙動の視覚化スケッチ",
    secSketchBadge: "リアルタイム図面",
    secResultTitle: "リアルタイム予測結果",
    secResultBadge: "熱弾塑性解析",

    safeTemp: "✔️ 温度規格適合 (AWS 基準 ≤ 650°C)",
    warnTemp: "⚠️ [警告] 最高許容温度(650°C)超過！脆化の危険があります。",
    warnTempOverLimit: "目標温度が鋼種上限 ({limit}°C) を超えています",
    warnBlueHeat: "青熱脆性域であり加熱効果が低い範囲です。目標温度を再検討してください",
    warnTrailingWater315: "追従水冷は 315°C 未満水冷原則と矛盾する可能性があります。適用基準を確認してください",
    warnWaterCool315: "鋼材が 315°C 未満に冷却されてから散水してください",
    warnOverCorrection: "予測残存たわみが ±許容値帯域を超えています（過矯正）",
    warnStepTooCoarse: "1回矯正量が許容値の 2 倍を超えています。加熱幅・温度・拘束度を調整してください",
    warnCyclesExceed: "推奨加熱回数が過大です。矯正方法を再検討してください",
    warnNoEffect: "現在の入力では矯正効果がありません（拘束度・加熱幅を確認）",
    warnCClamped: "拘束係数が 0〜1 の範囲に制限されました",
    warnDClamped: "溶接位置が 0〜L の範囲に制限されました",
    warnRotationExceed: "1回回転角が許容限度を超えています",
    noteColorGuide: "参考用：温度確認はサーモチョークまたは赤外線温度計で行ってください",
    distPassFmt: "✔️ 合格 (初期たわみ {init} mm ≤ 許容 {allow} mm) — 加熱矯正不要",
    distFailFmt: "⚠️ 不合格 (初期たわみ {init} mm > 許容 {allow} mm) — 加熱矯正必要",
    distFailDuplexFmt: "⚠️ 不合格 (初期たわみ {init} mm > 許容 {allow} mm) — 機械矯正優先 (承認済の限定的熱間矯正のみ可)",
    distPassBasisFmt: "根拠: {std} 許容値 {expr} = {allow} mm (余裕 +{margin} mm)",
    distFailBasisFmt: "根拠: {std} 許容値 {expr} = {allow} mm (超過 {margin} mm)",
    resShrink: "線収縮量 (ΔL)",
    resSingle: "片面加熱 垂直矯正量 (Δδ)",
    resSingleVee: "1回くさび直線度矯正量 (Δδ)",
    resSingleSpot: "1スポット平面度矯正量 (Δδ)",
    resBoth: "両側Toe加熱 垂直矯正量 (Δδ)",
    cycleRec: "推奨加熱回数",
    cycleUnit: "回",
    cycleRecSpot: "推奨スポット個数",
    cycleRecVee: "推奨くさび加熱回数 (サイクル)",
    spotUnit: "点",
    spotLayoutFmt: "(約 {rows}列 × {cols}点)",
    remain: "完了後の予測残存たわみ",
    lblLastPassW: "最終パス推奨加熱幅 (残留0目標)",
    warnOver: "🔥 [注意] 逆反り(過矯正)が予測されます。<br>加熱幅(W)を狭めるか片面加熱で微調整してください。",
    noteTjoint: "※ T継手は構造上、反対側の片面加熱のみ適用されます。",
    noteFlange: "※ フランジ折れ矯正はウェブ反対側のフランジ外面中央への片面線状加熱のみ適用されます。",
    noteVeeSpot: "※ くさび加熱・点加熱は1パス基準の矯正量(Δδ)として算出されます。",
    veeInfoFmt: "※ くさび加熱(直線度矯正): 深さ {depth} mm · 頂角 {deg}° (推奨 15°~60°)",
    fhwaVeeRefFmt: "FHWA-IF-99-004 参考: φ_b ≈ {mrad} mrad · Δδ ≈ {dv} mm",
    spotInfoFmt: "※ 点加熱(平面度矯正): 直径 Ø{dia} mm · 推奨千鳥ピッチ ≈ {pitch} mm",

    cvsWeld: "溶接部",
    cvsDist: "位置",
    cvsLen: "長さ",
    cvsInit: "初期",
    cvsRemain: "残存",
    cvsFlangeWidth: "フランジ幅 (Bf)",
    cvsHeatLine: "線状加熱 (Line Heating)",
    cvsVeeZone: "V加熱",
    cvsTopView: "平面図 (スポット配列)",
    cvsSideView: "断面図 (平面度回復)",
    cvsSpotPitch: "ピッチ",

    btnSaveRecord: "💾 結果を保存",
    btnLoadLast: "📂 前回値を読込",
    btnShareQr: "📲 QR 共有",
    hintShareQr: "現在の入力条件をQRコード・リンクで共有 (PRO専用)",
    qrShareModalTitle: "📲 QRコード・リンク共有",
    qrShareModalHint: "相手がQRをスキャンするかリンクを開くと、現在の入力条件と3Dビューがそのまま復元されます。<br>※ データはサーバーに保存されず、受信端末でもPro有効化が必要です。",
    btnCopyShareUrl: "📋 リンクをコピー",
    btnDownloadQrPng: "💾 QR画像を保存",
    btnNativeShare: "📤 今すぐ共有",
    alertShareUrlCopied: "✅ 共有リンクをコピーしました。",
    proSampleQrShareTitle: "🔒 リアルタイムQR共有 (PRO専用)",
    proSampleQrShareDesc: "印刷前に現在の入力条件をQRコード・リンク・PNG画像で共有する機能はPRO専用です。<br>上はサンプルプレビューです。",
    btnPrintA4: "🖨️ 作業指示書印刷",
    btnExportCSV: "📊 CSV 出力",
    btnExportJSON: "📤 JSON バックアップ",
    btnImportJSON: "📥 JSON 復元",
    btnClearAll: "🗑 全削除",

    recordsTitle: "保存された計算履歴",
    colTime: "保存日時",
    colProject: "プロジェクト / 部材",
    colStruct: "構造",
    colThick: "板厚(t)",
    colTemp: "温度(°C)",
    colWidth: "加熱幅(W)",
    colDeltaL: "収縮量(ΔL)",
    colCycles: "推奨回数",
    colAction: "管理",
    btnApply: "読込",
    btnDelete: "削除",
    noSaved: "保存された計算履歴はありません。",

    alertSave: "計算結果を保存しました。",
    alertLoad: "前回保存したデータを読み込みました。",
    alertNoData: "保存されたデータがありません。",
    confirmClearAll: "保存された履歴をすべて削除しますか？",
    alertImportOk: "バックアップデータを復元しました。",
    alertImportErr: "無効な JSON バックアップファイルです。",
    placeholderTargetCorr: "目標1回矯正量 (mm)",
    btnSolveWidth: "W 逆算適用",
    btnApplyRecWidth: "推奨 W 適用 ({w}mm)",
    alertSolveWidthErr: "現在の条件では加熱幅を逆算できません。入力値を確認してください。",
    placeholderSearchRec: "プロジェクト / ブロック / 構造を検索...",
    printQcTitle: "5. 作業前後 QC 点検",
    printQcTemp: "温度計測 (チョーク / IR)",
    printQcCool: "315°C 未満冷却後散水",
    printQcNdt: "矯正後 VT · MT/PT 検査",
    alertFreeSaveLimit: "無料版は最大 {max} 件まで保存できます。Pro 版では 300 件まで保存可能です。",
    settings_title: "HSC Pro ライセンス · バージョン比較・認証",
    settings_banner_title: "HSC Pro ライセンス認証",
    settings_banner_desc: "全構造形式・標準形鋼プリセット・3Dビュー・A4作業指示書とQRコード・最大300件保存を解除します。",
    settings_dev_id_lbl: "端末固有ID (Device ID)",
    btn_copy_dev_id: "📋 ID をコピー",
    settings_dev_id_note: "認証コードは端末ID ({dev}) に紐づいて発行されます。",
    settings_compare_title: "📌 Free vs Pro 機能比較",
    settings_compare_free: "Free: 自由端鋼板 · フランジ折れ · 低/中拘束 · 線状加熱 · 空冷 · 2D · 保存5件",
    settings_compare_pro: "Pro: 全構造 · 標準形鋼 · 高拘束 · くさび/点 · 水冷/追従 · 3D · A4印刷 · QR · ロゴ · 保存300件",
    pwaInstallGuideText: "📱 ブラウザのメニュー（⋮ または共有ボタン）から<b>ホーム画面に追加</b>すると、オフラインでもアプリのように起動できます。",
    proBadgeOnly: "PRO専用 · サンプル",
    btnUpgradePro: "Pro を有効化",
    proSampleHighMsg: "高拘束(High Restraint)は PRO 専用機能です。サンプル値(t=20, L=2000, δ₀=10 mm)でプレビュー中です。",
    proSampleStructMsg: "この構造形式は PRO 専用機能です。サンプル値(t=20, L=2000, δ₀=10 mm)でプレビュー中です。",
    proSample3dMsg: "3D ビューは PRO 専用機能です。サンプル部材(H-Beam)でプレビュー中です。",
    proSamplePrintTitle: "🔒 A4 作業指示書印刷・QRコード (PRO専用)",
    proSamplePrintDesc: "実際の入力値による A4 作業指示書印刷・PDF 出力および現場スキャン用 QR コード生成・復元は PRO 専用機能です。<br>上はサンプルプレビューです。",
    proSampleBrandTitle: "🔒 会社名/ロゴ変更 (PRO専用)",
    proSampleBrandDesc: "帳票ヘッダーの会社名・ロゴ変更は PRO 専用機能です。<br>上はサンプルプレビューです。",
    proSampleCalcDesc: "選択した機能は PRO 専用です。無料版ではサンプル値のみプレビュー表示され、Pro 有効化で実測入力の無制限計算が可能です。",
    btnExpand: "▼ 開く",
    btnCollapse: "▲ 閉じる",
    lblBeamPreset: "標準形鋼プリセット (KS · JIS · ASTM)",
    optBeamPresetNone: "-- 標準形鋼を選択 (tf · tw · B · e 自動入力) --",
    hintBeamPreset: "※ PRO専用: 標準形鋼を選ぶとフランジ厚(tf)・ウェブ厚(tw)・幅(B)・中立軸距離(e)を自動入力します。<br>無料版では規格寸法とサンプル計算値のみプレビュー表示されます。",
    hintCalcMode: "第1段階は公式検査基準(冷却 ×1.0)、<br>第2・3段階は現場経験・水冷倍率を反映します。",
    hintPrintQr: "A4 作業指示書出力および現場条件・3D復元用 QR コード挿入 (PRO専用)",
    proSampleQrMsg: "A4 作業指示書の QR コードスキャン・条件復元は PRO 専用機能です。<br>Pro 有効化後にスキャンすると入力条件と 3D ビューが自動復元されます。",
    proSampleBeamPresetDesc: "KS/JIS/ASTM 標準形鋼(H-Beam · T-Bar)の自動入力は PRO 専用機能です。無料版では規格寸法とサンプル計算値のみプレビュー表示されます。",
    lblPrintQrHint: "QR · 条件/3D",
    step1_title: "ステップ1: メールで即時発行申請",
    step1_my_dev: "端末ID",
    step1_applicant_name: "お名前",
    ph_applicant_name: "山田太郎",
    step1_email_label: "メールアドレス",
    ph_email: "name@example.com",
    step1_btn_get: "コード発行",
    step1_guide: "お名前とメールアドレスを入力すると、端末ID用の認証コードが送信されます。",
    step1_spam_notice: "※ メールが届かない場合は迷惑メールフォルダをご確認ください。",
    step2_title: "ステップ2: サポート・お問い合わせ",
    step2_kakaopay: "💛 KakaoPay",
    step2_buymeacoffee: "☕ Buy Me a Coffee",
    step2_inquiry: "ライセンスお問い合わせ",
    step2_kakao_chat: "KakaoTalk 相談",
    step3_title: "ステップ3: 認証コード入力・有効化",
    step3_desc: "取得したコードを入力して [Pro 有効化] を押してください。",
    btn_activate_pro: "🔓 Pro 有効化",
    btn_close_x: "閉じる",
    err_name_required: "お名前を入力してください。",
    err_email_invalid: "正しいメールアドレスを入力してください。",
    status_sending: "送信中...",
    status_processing_title: "コード発行処理中",
    status_sending_mail: "{email} へ認証コードを送信しています。",
    err_sheet_log_failed: "サーバーに接続できません。しばらくしてから再度お試しください。",
    btn_resend: "再送信",
    status_sent_title: "{email} へ送信完了",
    status_sent_line1: "発行コード: <b>{code}</b>",
    status_sent_line2: "下のステップ3に自動入力されました。[Pro 有効化] を押してください。",
    status_sent_spam: "届かない場合は迷惑メールフォルダをご確認ください。",
    alert_dev_id_copied: "端末ID ({dev}) をコピーしました。",
    alert_kakao_copied: "端末ID ({dev}) をコピーしました。KakaoTalk を開きます。",
    msg_kakao_user_prefix: "申請者: {name}",
    msg_kakao_copy_template: "[HSC Pro] {user} / 端末ID: {dev}",
    err_reg_name_req: "お名前を入力してください。(端末: {dev})",
    err_reg_code_fmt: "コード形式が正しくありません。(例: HEAT-{dev}-XXXXX-XXXXX)",
    msg_pro_verified: "✅ {holder}Pro 認証が完了しました！(端末: {dev})",
    err_pro_dev_mismatch: "別端末 ({codeDev}) 用のコードです。現在の端末: {currentDev}",
    err_app_mismatch: "このアプリでは使用できないコード ({prefix}) です。",
    err_pro_invalid: "無効または失効したコードです。",
    err_pro_exception: "コード検証中にエラーが発生しました。",
    status_pro_active: "✅ Pro 有効 · 端末: {dev} {holder}",
    status_free_mode: "ℹ️ 現在 Free 版を使用中 · 端末: {dev}",
    btn_pwa_install_guide: "📱 PWA オフライン案内",
    btn_offline_bundle: "📦 オフラインバンドル案内",
    msg_offline_bundle_guide: "PWA インストールでオフライン環境でも同様に利用できます。",
    msg_offline_bundle_locked: "スタンドアロン版は承認済み端末でのみ利用可能です。",
    msg_offline_bundle_working: "生成中...",
    msg_offline_bundle_done: "完了しました。",
    lblCalcMode: "計算ロジック段階 (補正基準)",
    optCalcConservative: "第1段階: 保守的 (規格安全基準 · 既定)",
    optCalcStandard: "第2段階: 標準 (一般現場経験値)",
    optCalcAggressive: "第3段階: 積極的 (熟練 · 集中加熱)",
    warnCalcModeEmpirical: "現場経験補正モードが適用されています。公式提出・船級検査時は第1段階(保守的)でご確認ください。",
    warnVeeExceedsWidth: "くさび深さ (d_vee) が部材幅 (B) を超えています。寸法を確認してください。",
    warnDuplexBanner: "⛔ [二相STS] 通常の火炎加熱禁止！機械矯正優先・承認された限定的熱間矯正のみ可",
    warnDuplexFlameProhibited: "二相/スーパー二相ステンレス鋼に炭素鋼同様の無制限な火炎加熱は禁止です。機械矯正を優先し、熱間矯正は手順書および発注者/第三者承認後のみ限定実施してください。",
    warnDuplexSigmaRisk: "σ(シグマ)・χ相析出の危険域(600〜1,000°C)！衝撃靭性と耐食性が急低下します(25Cr スーパー二相鋼は特に敏感)。",
    warnDuplex475Risk: "475°C 脆化(α′析出)および炭・窒化物析出リスク域(300〜600°C)！フェライト脆化・粒界腐食感受性が高まります。",
    warnDuplexElasticNoEffect: "二相STS(2205・2507)は 300°C 以下でも降伏強度が高く大半が弾性復元するため、火炎矯正効果は極めて限定的です。機械矯正を適用してください。",
    duplexCycleHeld: "保留（機械矯正優先）",
    duplexRemainHeld: "機械矯正後に再測定",
    duplexAdvisoryHtml: `<strong>⛔ 二相 / スーパー二相STS 矯正指針（機械矯正優先）</strong><ul><li><b>冶金学的リスク：</b>600〜1,000°C σ・χ相析出、475°C α′脆化・炭/窒化物、局部加熱による相バランス(F/A)崩壊、CAC-A/鉄系工具による炭素・鉄汚染。</li><li><b>優先順位：</b>予防（治具・逆歪み・バランスパス・入熱管理）→ <b>第1位 機械矯正</b>（油圧プレス・ジャッキ・ローラー）→ <b>第2位 限定的熱間矯正</b>（別途手順書・発注者/第三者承認必須）。</li><li><b>現場・QA/QC：</b>IR/熱電対/温度チョークで局部温度・滞留時間を監視、STS専用ブラシ/ディスクで清掃、PT/VT(必要時 UT)・寸法再測定・フェライト量/ASTM A923/CVN 検討および NCR・熱履歴記録。</li></ul>`,
    printNoteBodyDuplex: "• <b>通常火炎加熱禁止：</b>二相/スーパー二相STSは σ・χ相析出(600〜1,000°C)、475°C α′脆化、相バランス崩壊、鉄汚染のリスクがあるため無制限な火炎矯正を禁止します。<br>• <b>優先順位：</b>予防（治具・逆歪み・入熱管理）→ 第1位 機械矯正 → 第2位 承認済の限定的熱間矯正（別途手順書・発注者/第三者承認必須）。<br>• <b>作業管理：</b>IR/熱電対/温度チョークで局部過熱と滞留時間を監視し、CAC-A・鉄系工具を禁止し STS 専用工具で前後清掃してください。",
    printQcDuplexApproval: "手順書・発注者/第三者事前承認",
    printQcDuplexTemp: "局部温度・滞留時間監視 (IR/TC)",
    printQcDuplexClean: "STS専用清掃・鉄汚染防止",
    printQcDuplexDim: "平坦度・直進度・隣接部再測定",
    printQcDuplexNdt: "矯正後 PT/VT（必要時 UT）",
    printQcDuplexMeta: "フェライト・A923/CVN確認・NCR記録",
    btnView3D: "3D ビュー",
    btnView2D: "2D 図面",
    tag3DView: "3D インタラクティブ",
    hint3DDrag: "ドラッグ: 回転 · ホイール: 拡大",

    printTitle: "加熱矯正作業計算書",
    printSubtitle: "Heat Straightening Work Sheet · AWS D1.1 / EN 1090-2",
    signOperator: "矯正作業者",
    signPrepared: "作成",
    signReviewed: "照査",
    signApproved: "承認",
    printDate: "出力日時",
    printSpecs: "1. 対象部材および加熱条件",
    printResults: "2. 力学計算および矯正予測結果",
    printSketch: "3. 矯正挙動概略図",
    printNotes: "4. 現場安全基準 (AWS D1.1 / DNV)",
    printNoteBody: "• 炭素鋼 ≤ 650°C (1200°F)、TMCP ≤ 600°C、Q&T ≤ 590°C を厳守してください。<br>• 水ミスト・濡れ布・強制送風は鋼材温度 315°C (600°F) 未満に冷却後のみ許容されます。追従水冷は適用基準を事前確認してください。<br>• 許容変形限度は選択した適用規格（EN 1090-2・AWS D1.1・IACS Rec. 47）に基づきます。承認済み手順書に従い、冷却後の VT/MT/PT 検査を推奨します。",

    theorySummary: "📐 理論的根拠 · 計算ロジックおよび適用規格ガイド",
    theoryTitle: "加熱矯正(Heat Straightening)の力学原理と計算ロジック",
    theoryHtml: `
      <p>加熱矯正は熱弾塑性アプセット理論に基づきます。局所加熱時に周囲の低温部が熱膨張を拘束して<b>圧縮塑性変形</b>を生じ、<br>冷却過程で永久的な<b>残留収縮(Residual Shrinkage)</b>が形成されます。</p>
      <ul>
        <li><b>1. 線収縮量 (ΔL)</b>: <code>ΔL = c × α × ΔT × W</code><br>
        • <code>c</code> (拘束係数, 0~1): 構造形式・板厚線形補間(10~15mm, 30~35mm)および現場適用基準の拘束条件(×1.00 / 1.20 / 1.45)より推奨。<br>
        • <code>α = 1.2 × 10⁻⁵ /°C</code>、<code>ΔT = T_target - 20°C</code>、<code>W</code>: 加熱幅(mm)（点加熱は経験定数 0.85/0.65 適用）。</li>
        <li><b>2. 角変形および垂直矯正量 (Δδ)</b>: <code>θ = ΔL / e</code>、<code>Δδ = θ × [D(L - D) / L]</code><br>
        • 板材は <code>e = t</code>、梁・閉鎖断面(<code>T-Bar · H-Beam · Box · Tubular</code>)は中立軸距離 <code>e ≥ t</code> が必須、くさび加熱は <code>θ = ΔL / d_vee</code> を使用します。<br>
        • <code>T-Bar · H-Beam</code> はフランジ厚(<code>tf</code>)・ウェブ厚(<code>tw</code>)の断面剛性補正(<code>webFactor</code>)を反映し、標準形鋼選択時は非対称 <code>T-Bar</code> の中立軸距離(<code>e</code>)を自動算出します。</li>
        <li><b>3. 冷却原則</b>: 第1段階(保守的)では冷却加算係数を適用せず(×1.0固定)、第2段階標準(水冷 ×1.15・追従 ×1.30)・第3段階積極的(水冷 ×1.20・追従 ×1.40)では現場冷却倍率が反映されます。水冷は <b>315°C (600°F) 未満</b>のみ許容し、追従水冷は適用基準を事前確認してください。</li>
        <li><b>4. 許容規格値と温度管理</b>: 許容変形限度は選択した国際規格（EN 1090-2・AWS D1.1・IACS Rec. 47）または仕様書と照合してください。色見本・青熱案内は参考用とし、サーモチョーク・赤外線温度計で確認してください。</li>
        <li><b>5. FHWA 文献参考 (FHWA-IF-99-004 · Avent &amp; Mukai)</b>: くさび加熱の基本塑性回転角は <code>φ_b = 0.0147 × sin(ψ/3)</code>、ジャッキ拘束係数は <code>F_l = 0.6 + 2(M_j/M_p)</code> であり、くさび加熱時に参考比較値を併記します。</li>
        <li><b>6. 線状加熱実験・火炎矯正根拠 (DTU · KoreaScience · ArcelorMittal · Dillinger · AWS C4.4)</b>: 10~20mm 鋼板実測角変形（10mm <code>0.8°~2.5°</code>、15mm <code>0.4°~1.5°</code>、20mm <code>0.2°~0.9°</code>）および <code>θ = m·q_s/t²</code> を参照し、第2・3段階（×2.8 / ×4.2）を校正しています。</li>
      </ul>
    `,

    manualHtml: `
      <h4>📌 1. 安全および温度・冷却要件</h4>
      <ul>
        <li><b>最高目標温度:</b> 炭素鋼 ≤ <b>650°C</b>、TMCP ≤ <b>600°C</b>、Q&amp;T ≤ <b>590°C</b>（適用規格・版ごとの条項を確認）。</li>
        <li><b>加速冷却の制限 (315°C / 600°F):</b> 水ミスト・濡れ布・強制送風は鋼材が <b>315°C (600°F) 未満</b>に冷却された後のみ使用できます。</li>
        <li><b>許容変形規格:</b> 国際規格である <b>EN 1090-2 Class 2(既定)</b>・Class 1・AWS D1.1・IACS Rec. 47 または直接入力を選択して合否判定を行います。</li>
        <li><b>手順および検査:</b> 承認済み手順書を遵守し、サーモチョーク・赤外線温度計で温度を確認し、矯正後は VT・MT/PT 検査を推奨します。</li>
      </ul>
      <h4>📌 2. 計算公式</h4>
      <ul>
        <li><b>線収縮量 (ΔL):</b> <code>ΔL = c × α × ΔT × W</code>（c は 0~1 に制限、拘束条件倍数は現場適用基準）</li>
        <li><b>垂直矯正量 (Δδ):</b> <code>Δδ = (ΔL / e) × [D(L-D) / L]</code>（板材 <code>e = t</code>、梁・閉鎖断面 <code>e = leverArm</code>、くさび <code>d_vee</code>）</li>
        <li><b>断面剛性補正 (tf · tw):</b> <code>T-Bar · H形鋼</code> はフランジ厚(<code>tf</code>)とウェブ厚(<code>tw</code>)を反映して剛性補正を行います。</li>
        <li><b>過矯正判定:</b> 予測残存たわみが <code>±許容値</code> 帯域を外れた場合に警告します。</li>
      </ul>
      <h4>📌 3. 3段階計算ロジックと冷却倍率</h4>
      <ul>
        <li><b>3段階モード:</b> 公式検査用の<b>1段階 保守的(×1.0 · 冷却 ×1.0)</b>に加え、実測文献に基づく<b>2段階 標準(×2.8)</b>・<b>3段階 積極的(×4.2)</b>を選択できます。</li>
        <li><b>水冷:</b> <b>315°C (600°F) 未満</b>に冷却後のみ適用し、1段階 ×1.0、2段階 ×1.15、3段階 ×1.20 を反映します。</li>
        <li><b>追従水冷:</b> 315°C 未満水冷原則と矛盾する可能性があるため、適用規格および施工承認を事前確認してください（1段階 ×1.0、2段階 ×1.30、3段階 ×1.40）。</li>
      </ul>
      <h4>📌 4. 標準形鋼プリセット (PRO) とフランジ折れ矯正</h4>
      <ul>
        <li><b>KS · JIS · ASTM プリセット (PRO):</b> 24種の H形鋼・W形鋼・Tバーから選ぶと <code>tf · tw · B · e</code> を自動入力し、非対称 Tバーは中立軸距離(<code>e</code>)も自動計算します。</li>
        <li><b>手動入力:</b> フランジ厚(<code>tf</code>)・ウェブ厚(<code>tw</code>)・中立軸距離(<code>e</code>)を入力すると、断面剛性とレバーアームを反映して矯正量を算出します。</li>
        <li><b>フランジ折れ矯正:</b> ウェブ反対側の<b>フランジ外面中心線</b>に沿って長手方向に片面線状加熱し、<code>L = Bf</code>、<code>D = Bf / 2</code>、<code>t = tf</code> を入力してください。</li>
      </ul>
      <h4>📌 5. インタラクティブ3Dビュー・A4作業指示書・QRコード (PRO)</h4>
      <ul>
        <li><b>3DビューとA4印刷:</b> 3D回転・拡大・リセットと2D寸法図面をワンクリックで切替可能で、A4印刷時は自動的に2D図面へ切り替わります。</li>
        <li><b>A4 QRコード (PRO):</b> 印刷用紙右上にオフライン QR コードを自動挿入します。<br>現場でスキャンすると印刷時の入力条件と3Dビューを即時復元できます（無料版はサンプルQRとPro案内を表示）。</li>
        <li><b>リアルタイムQR共有 (PRO):</b> 下部の <b>[QR 共有]</b> ボタンから印刷前でもQRポップアップを開き、リンクコピー・PNG画像保存・モバイル共有ができます。</li>
        <li><b>履歴管理:</b> 履歴横の<b>開く/閉じる</b>ボタンで開閉でき、検索および CSV/JSON バックアップ・復元に対応します。</li>
      </ul>
      <h4>📌 6. Free / Pro 機能案内</h4>
      <ul>
        <li><b>Free:</b> 自由端鋼板・フランジ折れ、低/中拘束、線状加熱、空冷、2D図面、最大5件保存（Pro機能はサンプルプレビュー表示）。</li>
        <li><b>Pro:</b> 全9構造、二相/スーパー二相STS管理・QA/QCチェックリスト、KS/JIS/ASTM 標準形鋼プリセット、高拘束、くさび/点加熱、水冷/追従水冷、インタラクティブ3Dビュー、A4印刷・QRコード復元、会社名/ロゴ設定、最大300件保存。</li>
      </ul>
      <h4>📌 7. 参考文献・規格 (References)</h4>
      <ul>
        <li><b>AWS D1.1 / D1.1M:</b> Structural Welding Code — Steel（適用版ごとの条項を確認）</li>
        <li><b>Stewart, J. P.:</b> <i>Flame Straightening Technology</i>, LaSalle, QUE, 1981</li>
        <li><b>AWS C4.4 / C4.4M:</b> Recommended Practices for Heat Shaping and Straightening</li>
        <li><b>ArcelorMittal · Dillinger:</b> 鋼構造火炎矯正技術ガイド (<code>θ = m·q_s/t²</code>)</li>
        <li><b>DTU · KoreaScience:</b> 10~20mm 造船鋼板の線状加熱角変形実測論文</li>
        <li><b>FHWA:</b> <i>Heat-Straightening Repairs of Damaged Steel Bridges</i></li>
        <li><b>EN 1090-2 / ASTM A6 / ISO 10721-2:</b> 鋼構造物製作公差および熱間加工基準</li>
      </ul>
      <h4>📌 8. 二相 / スーパー二相STS 矯正ガイド</h4>
      <ul>
        <li><b>1) 冶金学的リスク：</b>600〜1,000°C <b>σ・χ相析出</b>（靭性・耐食性急低下）、<b>475°C α′脆化</b>・炭/窒化物、<b>相バランス崩壊</b>（通常PWHT不適）、CAC-A・鉄系工具による<b>炭素・鉄汚染</b>。</li>
        <li><b>2) 推奨優先順位：</b>予防（治具・逆歪み・入熱管理）→ <b>第1位 機械矯正</b>（プレス・ジャッキ・ローラー）→ <b>第2位 限定的熱間矯正</b>（別途手順書・発注者/第三者承認、厳格な温度/時間監視）＋ STS専用工具で前後清掃。</li>
        <li><b>3) 矯正後 QA/QC 確認：</b>寸法・隣接変形再測定、PT/VT（必要時 UT）、仕様要求時のフェライト量/ASTM A923/CVN 検討、NCR・熱履歴・使用機器・承認履歴保管。</li>
      </ul>
      <h4>📌 9. バージョン履歴</h4>
      <ul>
        <li><b>v1.3:</b> 二相/スーパー二相ステンレス鋼オプション（PRO 専用）追加、火炎矯正禁止・σ/475°C/弾性警告と回数保留、機械矯正優先ガイド、A4 専用6項目 QA/QC チェックリストおよびマニュアル拡充。</li>
        <li><b>v1.2:</b> KS/JIS/ASTM 標準形鋼(H形鋼・Tバー)プリセット自動入力(PRO)、A4 作業指示書オフライン QR コード挿入および下部 [QR 共有] によるリアルタイム共有・PNG保存・3D復元(PRO)、Tバー・H形鋼フランジ(tf)/ウェブ(tw)厚反映と3D溶接部・加熱パターン高度化、国際許容変形規格(既定 EN 1090-2 Class 2・AWS D1.1・IACS Rec. 47)整備と拘束条件(現場適用基準)表記改善、第2・3段階水冷/追従水冷倍率反映、履歴の開く/閉じるボタン、Free/Pro 機能区分とサンプルプレビューを追加。</li>
        <li><b>v1.1:</b> インタラクティブ3D回転ビュー（印刷時2D自動切替）、3段階現場補正モード、梁・閉鎖断面レバーアーム(e)入力、トーチ別推奨加熱幅提案、入力検証・警告を追加。</li>
        <li><b>v1.0:</b> ISKorea 標準 UI 適用、14言語対応、オフライン PWA および A4 印刷機能追加。</li>
      </ul>
      <h4>📌 10. 法的告知 (Legal Notice)</h4>
      <ul>
        <li>1. 本プログラムの加熱矯正計算ロジックは AWS D1.1、DNV、EN 1090-2、IACS Rec. 47、FHWA 等の工学原理と文献に基づく現場参考用です。<br>実際の作業時は承認済み手順書、責任技術者の確認、温度計測（チョーク/IR）および矯正後非破壊検査（VT・MT/PT）を実施してください。計算結果の単純適用により生じた結果について、開発者は法的責任を負いません。</li>
        <li>2. Free 版は非商用・基本用途に限り無料提供され、PRO 機能は有効期限のないライセンス（当該メジャーバージョンおよび端末寿命期間内）で有効化されます。<br>クラウド・ホスティング環境の変化に伴うオンラインサービス継続義務は免責されます。</li>
        <li>3. 本プログラムの無断修正、複製、逆コンパイル・デバッグ、商用再配布を禁じます。</li>
      </ul>
    `
  };
})(typeof window !== 'undefined' ? window : globalThis);
