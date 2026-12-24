/* HSC Locale: en */
(function (root) {
  root.__HSC_LOCALES__ = root.__HSC_LOCALES__ || {};
  root.__HSC_LOCALES__['en'] = {
    appTitleFull: "Heat Straightening Calculator (HSC)",
    appTitleShort: "Heat Straightening",
    manualAndHelp: "Manual & Engineering Guide",
    closeModal: "✕ Close",
    darkModeToggle: "Toggle Dark/Light Theme",
    offlineSupported: "Offline Ready",
    proBadgeTitle: "HSC Pro v1.2",

    secProjectTitle: "Project & Member Info",
    secProjectBadge: "A4 Report Link",
    lblProject: "Project",
    lblBlockNo: "Block / Part",
    lblDrawingNo: "Drawing No.",

    colorBlack: "Black Heat (< 290°C)",
    colorBlue: "Blue Heat Brittleness (290~380°C)",
    colorFaintRed: "Faint Dark Red (380~520°C)",
    colorDarkRed: "Dark Red · Optimal (520~600°C)",
    colorDullRed: "Dull Red · Upper Limit (600~650°C)",
    colorOverheat: "Bright Red · Overheat (> 650°C)",
    colorDuplexSafe: "Within Duplex Limit (≤ 300°C · Mechanical First)",
    colorDuplex475: "Duplex 475°C α′ Embrittlement Risk (> 300°C · Avoid)",
    colorDuplexSigma: "Duplex σ/χ Precipitation High Risk (≥ 600°C · Prohibited)",
    lblTorchTip: "🔥 Recommended Torch Tip",
    lblLineSpeed: "🚀 Rec. Line Heating Speed",
    lblWorkTime: "⏱️ Est. Work Time",
    unitMin: "min",
    lblTotal: "Total",
    lblHeatCool: "Heat+Cool",

    secStructTitle: "Structure Type & Plate Thickness",
    secStructBadge: "Auto Restraint",
    lblRestraintLevel: "Restraint Condition (Field Practice)",
    optRestraintLow: "Low Restraint (Reasonable freedom of movement · ×1.00)",
    optRestraintMedium: "Medium Restraint (Reduced freedom, attached to structure · ×1.20)",
    optRestraintHigh: "High Restraint (Almost no freedom / Thick or repair · ×1.45)",
    lblStructType: "Structure Type",
    lblThickness: "Plate Thickness (t)",
    lblThickFlange: "Flange Thickness (tf)",
    lblWebThickness: "Web Thickness (tw)",
    optFree: "Free Edge Plate",
    optPanel: "Stiffened Panel (Deck / Bulkhead)",
    optTjoint: "T-joint (Single-side only)",
    optFlange: "Flange Cupping (T-Bar · H-Beam Flange)",
    optTbar: "T-Bar (Built-up Longitudinal)",
    optHbeam: "H-Beam / I-Beam",
    optTubular: "Tubular Closed Section (Monopile)",
    optBox: "Box Girder (Closed Box Section)",
    optClamped: "Clamped (Strongback)",

    secDimTitle: "Dimensions & Initial Distortion",
    secDimBadge: "Unit: mm",
    lblDimL: "Plate Length (L)",
    lblMemberWidth: "Member Width (B)",
    lblDimLFlange: "Flange Width (Bf)",
    lblDimLPanel: "Stiffener Spacing (s)",
    lblDimD: "Weld Position (D)",
    lblWeldCenter: "Center",
    lblDimInit: "Initial Deflection (δ₀)",
    lblWeldSide: "Weld Side (Distortion Direction)",
    optWeldTop: "Top Weld (Top / Stiffener Side → Center Sagging)",
    optWeldBottom: "Bottom Weld (Opposite Side → Center Hogging)",
    lblLeverArm: "Distance e from neutral axis to heated face (mm)",
    hintLeverArm: "Required for beam/closed sections. Correction ∝ 1/e",
    lblHeatLength: "Line-heat length (mm, optional)",
    lblCustomAllowable: "Allowable Distortion Limit (mm, optional)",
    lblToleranceStd: "Tolerance Standard",
    optTolEnC2: "EN 1090-2 Class 2 (Tight · L/1000 · Bf/150)",
    optTolEnC1: "EN 1090-2 Class 1 (Standard · L/1000 · Bf/100)",
    optTolAws: "AWS D1.1 Cl. 7.22 / 5.22 (Sweep · s/150)",
    optTolIacs: "IACS Rec. 47 (Marine · Panel 4 mm)",
    optTolCustom: "Custom Input (Project / Spec)",
    placeholderBeamH: "Section height H (mm)",
    btnApplyHalfH: "Apply H/2",
    errInvalid: "Enter a valid value",
    errMin: "Must be at least {min}",

    secHeatTitle: "Heating & Cooling Conditions",
    secHeatBadge: "AWS D1.1 · DNV",
    lblSteelGrade: "Steel Grade (Temp Limit)",
    optSteelCarbon: "Carbon Steel (≤ 650°C · AWS D1.1)",
    optSteelTmcp: "TMCP Marine Steel (≤ 600°C · DNV)",
    optSteelQt: "Q&T High-Strength (≤ 590°C · AWS D1.1)",
    optSteelDuplex: "Duplex / Super Duplex SS",
    lblHeatPattern: "Heating Pattern",
    optHeatLine: "Line Heating (Angular Distortion)",
    optHeatVee: "Vee / Wedge Heating (Bending / Beams)",
    optHeatSpot: "Spot Heating (Local Buckling)",
    lblVeeDepth: "Vee Depth (d_vee)",
    lblRestraint: "Restraint Factor (c)",
    lblTemp: "Target Temp (°C)",
    lblWidth: "Heating Width (W, mm)",
    lblWidthVee: "Vee Base Width (W, mm)",
    lblWidthSpot: "Spot Diameter (ØW, mm)",
    lblCooling: "Cooling Method",
    optAir: "Air Cooling (Normal)",
    optWater: "Water Cooling (Apply only below 315°C / 600°F)",
    optTrailing: "Trailing Water Cooling",
    lblSpeed: "Torch Speed (mm/min)",
    lblDelay: "Cooling Delay (min)",
    hintTrailingNoMult: "※ Reference record only: Tier 1 (Conservative) fixes the cooling factor at ×1.0; Tier 2 (×1.30) and Tier 3 (×1.40) apply field cooling multipliers.",

    secSketchTitle: "Visualization Schematic",
    secSketchBadge: "Live Sketch",
    secResultTitle: "Real-time Prediction",
    secResultBadge: "Thermo-Plastic",

    safeTemp: "✔️ Safe Temp (AWS D1.1 Compliant ≤ 650°C)",
    warnTemp: "⚠️ [WARNING] Exceeds 650°C limit! Risk of embrittlement.",
    warnTempOverLimit: "Target temperature exceeds the grade limit ({limit}°C)",
    warnBlueHeat: "Blue-brittleness range with low heating effectiveness. Review the target temperature",
    warnTrailingWater315: "Trailing water may conflict with the below-315°C water-cooling practice. Confirm the governing standard",
    warnWaterCool315: "Apply water only after the steel has cooled below 315°C",
    warnOverCorrection: "Predicted residual deflection is outside the ±allowable band (over-correction)",
    warnStepTooCoarse: "Per-heat correction exceeds twice the allowable. Review heat width, temperature, restraint factor",
    warnCyclesExceed: "Recommended heat count is high. Reconsider the straightening method",
    warnNoEffect: "No correction effect with these inputs (check restraint factor and heat width)",
    warnCClamped: "Restraint factor was limited to the 0–1 range",
    warnDClamped: "Weld position was limited to the 0–L range",
    warnRotationExceed: "Per-heat rotation exceeds the limit",
    noteColorGuide: "For reference only: verify temperature with temperature-indicating crayons or IR",
    distPassFmt: "✔️ PASS (Distortion {init} mm ≤ Limit {allow} mm) — No Straightening Required",
    distFailFmt: "⚠️ FAIL (Distortion {init} mm > Limit {allow} mm) — Straightening Required",
    distFailDuplexFmt: "⚠️ FAIL (Distortion {init} mm > Limit {allow} mm) — Mechanical Straightening First (Approved Limited Thermal Only)",
    distPassBasisFmt: "Basis: {std} limit {expr} = {allow} mm (Margin: +{margin} mm)",
    distFailBasisFmt: "Basis: {std} limit {expr} = {allow} mm (Excess: {margin} mm)",
    resShrink: "Linear Shrinkage (ΔL)",
    resSingle: "Vertical Correction (1 Pass, Δδ)",
    resSingleVee: "Straightness Correction (1 Vee, Δδ)",
    resSingleSpot: "Flatness Correction (1 Spot, Δδ)",
    resBoth: "Vertical Correction (Both Toes, Δδ)",
    cycleRec: "Recommended Cycles",
    cycleUnit: "cycles",
    cycleRecSpot: "Recommended Spots",
    cycleRecVee: "Recommended Vee Cycles",
    spotUnit: "spots",
    spotLayoutFmt: "(~{rows} row × {cols})",
    remain: "Expected Remaining Deflection",
    lblLastPassW: "Rec. Last-Pass Width (Zero Target)",
    warnOver: "🔥 [CAUTION] Over-correction expected.<br>Reduce heating width (W) or heat single side to fine-tune.",
    noteTjoint: "※ T-joint structure uses single-sided heating only.",
    noteFlange: "※ Flange cupping uses single-sided line heating on the outer flange opposite the web.",
    noteVeeSpot: "※ Vee and Spot heating display single-pass vertical correction (Δδ).",
    veeInfoFmt: "※ Vee Heating (Straightness): Depth {depth} mm · Apex Angle {deg}° (Rec. 15°~60°), single-pass correction",
    fhwaVeeRefFmt: "FHWA-IF-99-004 ref: φ_b ≈ {mrad} mrad · Δδ ≈ {dv} mm",
    spotInfoFmt: "※ Spot Heating (Flatness): Diameter Ø{dia} mm · Rec. Staggered Pitch ≈ {pitch} mm, per-spot correction",

    cvsWeld: "Weld",
    cvsDist: "Dist",
    cvsLen: "Len",
    cvsInit: "Init.",
    cvsRemain: "Rem.",
    cvsFlangeWidth: "Flange Width (Bf)",
    cvsHeatLine: "Line Heating",
    cvsVeeZone: "Vee Heat",
    cvsTopView: "Top View (Spot Pattern)",
    cvsSideView: "Side View (Flatness)",
    cvsSpotPitch: "Pitch",

    btnSaveRecord: "💾 Save Result",
    btnLoadLast: "📂 Load Last",
    btnShareQr: "📲 Share QR",
    hintShareQr: "Share current inputs via QR code & link (PRO only)",
    qrShareModalTitle: "📲 Share QR Code & Link",
    qrShareModalHint: "Scanning this QR code or opening the link restores the exact inputs and 3D view on another device.<br>※ No data is stored on any server; the receiving device also needs Pro active.",
    btnCopyShareUrl: "📋 Copy Link",
    btnDownloadQrPng: "💾 Save QR PNG",
    btnNativeShare: "📤 Share Now",
    alertShareUrlCopied: "✅ Share link copied to clipboard.",
    proSampleQrShareTitle: "🔒 Live QR Code Sharing (PRO Only)",
    proSampleQrShareDesc: "Sharing your live inputs via QR code, link, or PNG image before printing is a PRO-only feature.<br>Above is a sample preview.",
    btnPrintA4: "🖨️ Print Work Sheet",
    btnExportCSV: "📊 Export CSV",
    btnExportJSON: "📤 JSON Backup",
    btnImportJSON: "📥 JSON Restore",
    btnClearAll: "🗑 Clear All",

    recordsTitle: "Saved Calculation History",
    colTime: "Saved At",
    colProject: "Project / Part",
    colStruct: "Structure",
    colThick: "Thick(t)",
    colTemp: "Temp(°C)",
    colWidth: "Width(W)",
    colDeltaL: "Shrink(ΔL)",
    colCycles: "Cycles",
    colAction: "Action",
    btnApply: "Load",
    btnDelete: "Delete",
    noSaved: "No saved calculation history.",

    alertSave: "Calculation result saved.",
    alertLoad: "Loaded last saved data.",
    alertNoData: "No saved data found.",
    confirmClearAll: "Delete all saved history?",
    alertImportOk: "Backup data restored.",
    alertImportErr: "Invalid JSON backup file.",
    placeholderTargetCorr: "Target 1-pass corr. (mm)",
    btnSolveWidth: "Solve W",
    btnApplyRecWidth: "Apply Rec. W ({w}mm)",
    alertSolveWidthErr: "Unable to solve heat width with current inputs.",
    placeholderSearchRec: "Search project / block / structure...",
    printQcTitle: "5. Pre/Post-Work QC Checklist",
    printQcTemp: "Temp Check (Crayon / IR)",
    printQcCool: "Water Cooling Below 315°C",
    printQcNdt: "Post-Work VT · MT/PT Inspection",
    alertFreeSaveLimit: "Free version saves up to {max} records. Upgrade to Pro for up to 300 records.",
    settings_title: "HSC Pro License · Plan & Activation",
    settings_banner_title: "HSC Pro License Activation",
    settings_banner_desc: "Unlock all structure types, standard beam presets, 3D view, A4 work sheet & QR code, and up to 300 saved records.",
    settings_dev_id_lbl: "Your Device ID",
    btn_copy_dev_id: "📋 Copy ID",
    settings_dev_id_note: "Redeem codes are bound to your Device ID ({dev}).",
    settings_compare_title: "📌 Free vs Pro Comparison",
    settings_compare_free: "Free: Free Plate · Flange Cupping · Low/Med · Line · Air · 2D · 5 records",
    settings_compare_pro: "Pro: All shapes · Beam presets · High · Vee/Spot · Water/Trailing · 3D · A4 · QR · Logo · 300 records",
    pwaInstallGuideText: "📱 Open your browser menu (⋮ or Share) and select <b>Add to Home Screen</b> to launch offline like an app.",
    proBadgeOnly: "PRO ONLY · SAMPLE",
    btnUpgradePro: "Activate Pro",
    proSampleHighMsg: "High Restraint is a PRO-only feature. Showing sample preview (t=20, L=2000, δ₀=10 mm).",
    proSampleStructMsg: "This structure type is a PRO-only feature. Showing sample preview (t=20, L=2000, δ₀=10 mm).",
    proSample3dMsg: "3D View is a PRO-only feature. Showing sample H-Beam preview.",
    proSamplePrintTitle: "🔒 A4 Work Sheet Print & QR Code (PRO Only)",
    proSamplePrintDesc: "Printing/PDF export with your real inputs and field-scan QR code generation/restoration are PRO-only features.<br>Above is a sample preview.",
    proSampleBrandTitle: "🔒 Company Name / Logo (PRO Only)",
    proSampleBrandDesc: "Customizing the company name and logo on report headers is a PRO-only feature.<br>Above is a sample preview.",
    proSampleCalcDesc: "This option is a PRO-only feature. Free version shows sample values only; activate Pro for unlimited real calculations.",
    btnExpand: "▼ Expand",
    btnCollapse: "▲ Collapse",
    lblBeamPreset: "Standard Beam Presets (KS · JIS · ASTM)",
    optBeamPresetNone: "-- Select Standard Section (Auto tf · tw · B · e) --",
    hintBeamPreset: "※ PRO only: Selecting a standard section auto-fills flange (tf), web (tw), width (B), and neutral-axis distance (e).<br>Free shows section dimensions and sample calculations only.",
    hintCalcMode: "Tier 1 follows code-safe defaults (cooling ×1.0);<br>Tiers 2–3 apply field-practice & cooling multipliers.",
    hintPrintQr: "Print A4 work sheet with offline QR code for field condition & 3D restoration (PRO only)",
    proSampleQrMsg: "Scanning and restoring conditions via A4 work-sheet QR code is a PRO-only feature.<br>Activate Pro to automatically restore inputs and 3D view from the QR code.",
    proSampleBeamPresetDesc: "Auto-filling KS/JIS/ASTM standard sections (H-Beam · T-Bar) is a PRO-only feature. Free version shows section dimensions and sample calculations only.",
    lblPrintQrHint: "QR · 3D/Specs",
    step1_title: "Step 1: Request Code via Email",
    step1_my_dev: "Device ID",
    step1_applicant_name: "Your Name",
    ph_applicant_name: "John Doe",
    step1_email_label: "Email Address",
    ph_email: "name@example.com",
    step1_btn_get: "Get Code",
    step1_guide: "Enter your name and email to receive an activation code for your Device ID.",
    step1_spam_notice: "※ Check your spam/promotions folder if you do not see the email.",
    step2_title: "Step 2: Support & Inquiry",
    step2_kakaopay: "💛 KakaoPay",
    step2_buymeacoffee: "☕ Buy Me a Coffee",
    step2_inquiry: "License Support",
    step2_kakao_chat: "KakaoTalk Chat",
    step3_title: "Step 3: Enter & Activate Redeem Code",
    step3_desc: "Enter your code and click Activate Pro.",
    btn_activate_pro: "🔓 Activate Pro",
    btn_close_x: "Close",
    err_name_required: "Please enter your name.",
    err_email_invalid: "Please enter a valid email address.",
    status_sending: "Sending...",
    status_processing_title: "Processing Code Request",
    status_sending_mail: "Sending activation code to {email}.",
    err_sheet_log_failed: "Unable to reach the license server. Please try again later.",
    btn_resend: "Resend",
    status_sent_title: "Sent to {email}",
    status_sent_line1: "Issued Code: <b>{code}</b>",
    status_sent_line2: "Filled in Step 3 below. Click [Activate Pro].",
    status_sent_spam: "Check your spam folder if not received.",
    alert_dev_id_copied: "Device ID ({dev}) copied.",
    alert_kakao_copied: "Device ID ({dev}) copied. Opening KakaoTalk.",
    msg_kakao_user_prefix: "Name: {name}",
    msg_kakao_copy_template: "[HSC Pro] {user} / Device: {dev}",
    err_reg_name_req: "Please enter your name. (Device: {dev})",
    err_reg_code_fmt: "Invalid code format. (e.g. HEAT-{dev}-XXXXX-XXXXX)",
    msg_pro_verified: "✅ {holder}Pro activated! (Device: {dev})",
    err_pro_dev_mismatch: "Code is for another device ({codeDev}). Current: {currentDev}",
    err_app_mismatch: "Code prefix ({prefix}) is not valid for this app.",
    err_pro_invalid: "Invalid or revoked code.",
    err_pro_exception: "An error occurred while verifying the code.",
    status_pro_active: "✅ Pro Active · Device: {dev} {holder}",
    status_free_mode: "ℹ️ Using Free Edition · Device: {dev}",
    btn_pwa_install_guide: "📱 Install PWA Guide",
    btn_offline_bundle: "📦 Offline Bundle Info",
    msg_offline_bundle_guide: "Install as a PWA for full offline support.",
    msg_offline_bundle_locked: "Standalone offline bundle requires server approval.",
    msg_offline_bundle_working: "Generating...",
    msg_offline_bundle_done: "Done.",
    lblCalcMode: "Calculation Mode (Calibration Tier)",
    optCalcConservative: "Tier 1: Conservative (Code-Safe Default)",
    optCalcStandard: "Tier 2: Standard (General Field Practice)",
    optCalcAggressive: "Tier 3: Aggressive (Experienced / Concentrated)",
    warnCalcModeEmpirical: "Field-calibrated calculation mode is active. Verify with Tier 1 (Conservative) for formal submissions.",
    warnVeeExceedsWidth: "Vee depth (d_vee) exceeds member width (B). Check dimensions.",
    warnDuplexBanner: "⛔ [Duplex SS] Uncontrolled flame heating prohibited! Mechanical straightening first · Approved limited thermal only",
    warnDuplexFlameProhibited: "Do not apply uncontrolled carbon-steel flame straightening to Duplex/Super Duplex SS. Prioritize mechanical straightening and perform thermal straightening only with approved procedures and client/TPI sign-off.",
    warnDuplexSigmaRisk: "Sigma (σ) / Chi (χ) precipitation risk zone (600–1,000°C)! Toughness and corrosion resistance drop sharply, especially in 25Cr Super Duplex.",
    warnDuplex475Risk: "475°C embrittlement (α′ precipitation) & carbide/nitride risk zone (300–600°C)! Increases ferrite embrittlement and intergranular corrosion risk.",
    warnDuplexElasticNoEffect: "Below 300°C, Duplex SS (2205/2507) retains high yield strength and stays mostly elastic, so flame straightening has negligible effect. Use mechanical straightening.",
    duplexCycleHeld: "Held (Mechanical First)",
    duplexRemainHeld: "Re-measure after mechanical",
    duplexAdvisoryHtml: `<strong>⛔ Duplex / Super Duplex SS Straightening Rules (Mechanical First)</strong><ul><li><b>Metallurgical Risks:</b> σ/χ precipitation at 600–1,000°C (severe toughness &amp; corrosion drop), 475°C α′ embrittlement &amp; carbides/nitrides, Ferrite/Austenite balance loss under local heating, and carbon/iron contamination from CAC-A or carbon-steel tools.</li><li><b>Priority:</b> Prevention (jigs, presetting, balanced passes, HI/interpass control) → <b>1st Mechanical</b> (hydraulic press, jack, roller) → <b>2nd Limited Thermal</b> (approved procedure &amp; client/TPI approval required).</li><li><b>QA/QC:</b> Monitor local peak temp &amp; dwell time (IR/thermocouple/tempstick), clean with dedicated SS brushes/discs only, verify PT/VT (UT if required), dimensions, ferrite content, ASTM A923/CVN if specified, and archive NCR &amp; thermal records.</li></ul>`,
    printNoteBodyDuplex: "• <b>No Uncontrolled Flame Heating:</b> Duplex/Super Duplex SS risks σ/χ precipitation (600–1,000°C), 475°C α′ embrittlement, phase balance loss, and iron contamination.<br>• <b>Priority:</b> Prevention (jigs/presetting/HI control) → 1st Mechanical (press/jack/roller) → 2nd Limited Thermal (separate WPS/procedure &amp; client/TPI approval required).<br>• <b>Field Control:</b> Monitor temperature/dwell time with IR/thermocouple/tempstick; ban CAC-A and carbon-steel tools; clean before/after with dedicated SS brushes/discs.",
    printQcDuplexApproval: "Procedure & Client/TPI approval",
    printQcDuplexTemp: "Temp & dwell monitoring (IR/TC)",
    printQcDuplexClean: "Dedicated SS cleaning (no Fe contam.)",
    printQcDuplexDim: "Flatness/straightness/adjacent check",
    printQcDuplexNdt: "Post-straightening PT/VT (UT if req.)",
    printQcDuplexMeta: "Ferrite/A923/CVN review & NCR log",
    btnView3D: "3D View",
    btnView2D: "2D Sketch",
    tag3DView: "3D Interactive",
    hint3DDrag: "Drag: Rotate · Wheel: Zoom",

    printTitle: "Heat Straightening Work Sheet",
    printSubtitle: "AWS D1.1 · EN 1090-2 · Engineering Calculation Sheet",
    signOperator: "Operator",
    signPrepared: "Prepared by",
    signReviewed: "Reviewed by",
    signApproved: "Approved by",
    printDate: "Printed At",
    printSpecs: "1. Member Specs & Heating Conditions",
    printResults: "2. Calculation & Prediction Results",
    printSketch: "3. Straightening Schematic",
    printNotes: "4. Field Safety Rules (AWS D1.1 / DNV)",
    printNoteBody: "• Max target temp: Carbon steel ≤ 650°C (1200°F), TMCP ≤ 600°C, Q&T ≤ 590°C.<br>• Apply water mist, wet rags, or forced air ONLY below 315°C (600°F); verify governing standard for trailing water.<br>• Allowable distortion follows the selected standard (EN 1090-2 / AWS D1.1 / IACS Rec. 47). Follow qualified procedure and inspect VT/MT/PT after cooling.",

    theorySummary: "📐 Theoretical Basis · Calculation Logic & Governing Standards",
    theoryTitle: "Heat Straightening Mechanics & Calculation Logic",
    theoryHtml: `
      <p>Heat straightening utilizes thermo-elastic-plastic upsetting: surrounding cold metal restrains local thermal expansion during heating,<br>inducing compressive plastic yielding and permanent <b>residual shrinkage</b> upon cooling.</p>
      <ul>
        <li><b>1. Linear Shrinkage (ΔL)</b>: <code>ΔL = c × α × ΔT × W</code><br>
        • <code>c</code> (Restraint Factor, 0~1): Recommended empirically by shape, interpolated thickness (10~15mm, 30~35mm), and field-practice restraint condition multipliers (×1.00 / 1.20 / 1.45).<br>
        • <code>α = 1.2 × 10⁻⁵ /°C</code>, <code>ΔT = T_target - 20°C</code>, <code>W</code>: Heating width (mm). (Spot heating applies empirical 0.85/0.65 factors)</li>
        <li><b>2. Angular Distortion &amp; Vertical Correction (Δδ)</b>: <code>θ = ΔL / e</code>, <code>Δδ = θ × [D(L - D) / L]</code><br>
        • Plates use <code>e = t</code>; beam/closed sections (<code>T-Bar · H-Beam · Box · Tubular</code>) require lever arm <code>e ≥ t</code>; Vee heating uses <code>θ = ΔL / d_vee</code>.<br>
        • <code>T-Bar · H-Beam</code> include flange (<code>tf</code>) and web (<code>tw</code>) thickness stiffness correction (<code>webFactor</code>), and standard presets auto-compute the asymmetric <code>T-Bar</code> neutral-axis distance (<code>e</code>).</li>
        <li><b>3. Cooling Rules</b>: Tier 1 (Conservative) applies no cooling multiplier (fixed ×1.0), while Tier 2 Standard (water ×1.15 · trailing ×1.30) and Tier 3 Aggressive (water ×1.20 · trailing ×1.40) apply field cooling multipliers. Apply water cooling only below <b>315°C (600°F)</b>; confirm governing standards before using trailing water.</li>
        <li><b>4. Allowable Standards &amp; Temp Monitoring</b>: Allowable distortion follows the selected standard (EN 1090-2 / AWS D1.1 / IACS Rec. 47) or project spec. Color/blue-heat guides are for reference only; verify temperatures using crayons or IR.</li>
        <li><b>5. FHWA Reference (FHWA-IF-99-004 · Avent &amp; Mukai)</b>: For Vee heating, basic plate plastic rotation per cycle is modeled as <code>φ_b = 0.0147 × sin(ψ/3)</code> (<code>ψ</code>: vee angle) with jacking restraint factor <code>F_l = 0.6 + 2(M_j/M_p)</code>; displayed as a reference comparison in Vee mode.</li>
        <li><b>6. Experimental &amp; Flame-Straightening Basis (DTU · KoreaScience · ArcelorMittal · Dillinger · AWS C4.4)</b>: Measured single-pass line-heating distortion (500–700°C) spans <code>0.8°–2.5°</code> (10mm), <code>0.4°–1.5°</code> (15mm), and <code>0.2°–0.9°</code> (20mm), aligned with <code>θ = m·q_s/t²</code> (mild steel <code>m≈0.0033</code>, high-strength <code>m≈0.0028</code>) to calibrate Tier 2/3 field modes (×2.8 / ×4.2).</li>
      </ul>
    `,

    manualHtml: `
      <h4>📌 1. Standards &amp; Safety Requirements</h4>
      <ul>
        <li><b>Max Target Temp:</b> Carbon steel ≤ <b>650°C (1200°F)</b>, TMCP ≤ <b>600°C</b>, Q&amp;T ≤ <b>590°C</b> (verify exact clause per governing edition).</li>
        <li><b>Cooling Limit (315°C):</b> Accelerated cooling (water mist, wet rags, forced air) is allowed ONLY after steel cools <b>below 315°C (600°F)</b>.</li>
        <li><b>Tolerance Standards:</b> Evaluate pass/fail using international standards — <b>EN 1090-2 Class 2 (default)</b>, Class 1, AWS D1.1, IACS Rec. 47, or custom input.</li>
        <li><b>Procedure &amp; Inspection:</b> Follow qualified procedures, verify temperature via crayons/IR, and inspect VT/MT/PT after straightening.</li>
      </ul>
      <h4>📌 2. Calculation Formulas</h4>
      <ul>
        <li><b>Linear Shrinkage (ΔL):</b> <code>ΔL = c × α × ΔT × W</code> (c clamped to 0–1; restraint condition multipliers follow field practice)</li>
        <li><b>Vertical Correction (Δδ):</b> <code>Δδ = (ΔL / e) × [D(L-D) / L]</code> (<code>e = t</code> for plates, <code>e = leverArm</code> for beams/closed sections, <code>d_vee</code> for Vee heating)</li>
        <li><b>Section Stiffness (tf · tw):</b> <code>T-Bar · H-Beam</code> apply flange (<code>tf</code>) and web (<code>tw</code>) thickness stiffness correction.</li>
        <li><b>Over-correction:</b> Triggered when residual deflection exits the <code>±allowable</code> band.</li>
      </ul>
      <h4>📌 3. 3-Tier Calculation Modes &amp; Cooling Multipliers</h4>
      <ul>
        <li><b>3-Tier Modes:</b> Choose between <b>Tier 1 Conservative (×1.0 · cooling ×1.0)</b> for formal inspection, <b>Tier 2 Standard (×2.8)</b>, and <b>Tier 3 Aggressive (×4.2)</b> field-calibrated modes.</li>
        <li><b>Water Cooling:</b> Apply only below <b>315°C (600°F)</b>; Tier 1 uses ×1.0, Tier 2 ×1.15, and Tier 3 ×1.20.</li>
        <li><b>Trailing Water:</b> May conflict with below-315°C water cooling practice; verify governing standard and procedure qualification beforehand (Tier 1 ×1.0, Tier 2 ×1.30, Tier 3 ×1.40).</li>
      </ul>
      <h4>📌 4. Standard Beam Presets (PRO) &amp; Flange Cupping</h4>
      <ul>
        <li><b>KS · JIS · ASTM Presets (PRO):</b> Choose from 24 standard H-Beam, W-Shape, and T-Bar profiles to auto-fill <code>tf · tw · B · e</code>, including automatic neutral-axis calculation for asymmetric T-Bars.</li>
        <li><b>Manual Beam Input:</b> Enter flange thickness (<code>tf</code>), web thickness (<code>tw</code>), and neutral-axis distance (<code>e</code>) to reflect section stiffness and lever arm.</li>
        <li><b>Flange Cupping:</b> Apply single-sided longitudinal line heating along the <b>outer flange centerline</b> opposite the web. Select <b>Flange Cupping</b>, enter <code>L = Bf</code>, <code>D = Bf / 2</code>, and <code>t = tf</code>.</li>
      </ul>
      <h4>📌 5. Interactive 3D View · A4 Sheet &amp; QR Code (PRO)</h4>
      <ul>
        <li><b>3D View &amp; A4 Print:</b> Toggle 3D orbit/zoom/reset and 2D dimensioned sketch anytime; A4 printing automatically switches to the 2D dimensioned view.</li>
        <li><b>A4 Work-Sheet QR Code (PRO):</b> An offline QR code is embedded at the top-right of printed sheets.<br>Scanning it on a field device immediately restores the inputs and 3D view (Free displays a sample QR and Pro prompt).</li>
        <li><b>Live QR Sharing (PRO):</b> Use the bottom <b>[Share QR]</b> button before printing to open the QR popup, copy the share link, save a PNG image, or share directly on mobile.</li>
        <li><b>History Management:</b> Use the <b>Expand/Collapse</b> button on saved history, plus search and CSV/JSON backup &amp; restore.</li>
      </ul>
      <h4>📌 6. Free vs Pro Overview</h4>
      <ul>
        <li><b>Free:</b> Free Plate &amp; Flange Cupping, Low/Med restraint, Line heating, Air cooling, 2D sketch, up to 5 saved records (sample previews for Pro features).</li>
        <li><b>Pro:</b> All 9 shapes, Duplex/Super Duplex SS controls &amp; QA/QC checklist, KS/JIS/ASTM beam presets, High restraint, Vee/Spot heating, Water/Trailing cooling, interactive 3D view, A4 print &amp; QR code restoration, company name/logo, up to 300 records.</li>
      </ul>
      <h4>📌 7. References</h4>
      <ul>
        <li><b>AWS D1.1 / D1.1M:</b> Structural Welding Code — Steel (verify exact clauses per edition)</li>
        <li><b>Stewart, J. P.:</b> <i>Flame Straightening Technology</i>, LaSalle, QUE, 1981</li>
        <li><b>AWS C4.4 / C4.4M:</b> Recommended Practices for Heat Shaping and Straightening with Oxyfuel Gas Heating Torches</li>
        <li><b>ArcelorMittal · Dillinger:</b> Structural Steel Flame Straightening Technical Guides (<code>θ = m·q_s/t²</code>)</li>
        <li><b>DTU · KoreaScience:</b> Experimental Line-Heating Angular Distortion Studies on 10–20 mm Marine Steel Plates</li>
        <li><b>FHWA:</b> <i>Heat-Straightening Repairs of Damaged Steel Bridges</i></li>
        <li><b>EN 1090-2 / ASTM A6 / ISO 10721-2:</b> Structural steel fabrication tolerances and thermal guidelines</li>
      </ul>
      <h4>📌 8. Duplex / Super Duplex SS Straightening Guide</h4>
      <ul>
        <li><b>1) Metallurgical Risks:</b><br>• <b>σ/χ Phase Precipitation (600–1,000°C):</b> Sharp drop in impact toughness and corrosion resistance (25Cr Super Duplex is especially sensitive).<br>• <b>475°C Embrittlement (α′) &amp; Carbides/Nitrides:</b> Increases ferrite embrittlement and intergranular corrosion susceptibility.<br>• <b>Phase Balance Loss:</b> Conventional PWHT is unsuitable; local heating cannot restore solution-annealed microstructure.<br>• <b>Contamination:</b> CAC-A or carbon-steel tools cause carbon pickup and iron contamination initiating pitting/SCC.</li>
        <li><b>2) Recommended Priority &amp; Procedure:</b><br>• <b>Prevention:</b> Strongbacks/jigs, presetting, balanced weld sequence, interpass &amp; heat input control.<br>• <b>1st — Mechanical Straightening:</b> Gradual correction with approved press, jack, or roller; inspect for cracks/residual stress.<br>• <b>2nd — Limited Thermal:</b> Only with separate procedure and client/TPI approval; strictly monitor peak temp and dwell time.<br>• <b>Cleaning:</b> Use dedicated stainless brushes/discs before and after work.</li>
        <li><b>3) Post-Straightening QA/QC Checklist:</b><div style="overflow-x:auto; margin-top:4px;"><table style="width:100%; border-collapse:collapse; font-size:11.5px;"><thead><tr style="background:var(--bg-soft);"><th style="border:1px solid var(--border-light); padding:4px 6px;">Item</th><th style="border:1px solid var(--border-light); padding:4px 6px;">Verification Point</th></tr></thead><tbody><tr><td style="border:1px solid var(--border-light); padding:4px 6px; font-weight:700;">Dimensions</td><td style="border:1px solid var(--border-light); padding:4px 6px;">Re-measure flatness, straightness, angular distortion &amp; adjacent welds</td></tr><tr><td style="border:1px solid var(--border-light); padding:4px 6px; font-weight:700;">NDT</td><td style="border:1px solid var(--border-light); padding:4px 6px;">PT/VT (UT if required) for micro-cracks &amp; surface defects</td></tr><tr><td style="border:1px solid var(--border-light); padding:4px 6px; font-weight:700;">Microstructure</td><td style="border:1px solid var(--border-light); padding:4px 6px;">Ferrite content, metallography/corrosion (ASTM A923), CVN if specified</td></tr><tr><td style="border:1px solid var(--border-light); padding:4px 6px; font-weight:700;">Records</td><td style="border:1px solid var(--border-light); padding:4px 6px;">NCR/Deviation, thermal log, equipment &amp; approval archive</td></tr></tbody></table></div></li>
      </ul>
      <h4>📌 9. Version History</h4>
      <ul>
        <li><b>v1.3:</b> Added Duplex/Super Duplex SS grade option (PRO exclusive), flame-heating prohibition &amp; σ/475°C/elastic warnings with cycle hold, mechanical-first advisory card, dedicated 6-item A4 QA/QC checklist, and manual guide.</li>
        <li><b>v1.2:</b> KS/JIS/ASTM standard beam presets (H-Beam·T-Bar, PRO), A4 work-sheet offline QR code &amp; bottom [Share QR] live link/PNG/mobile sharing with 3D view restoration (PRO), T-Bar/H-Beam flange (tf) &amp; web (tw) stiffness and upgraded 3D weld/heating visuals, EN 1090-2 Class 2 default international tolerance standards &amp; field-practice restraint labels, Tier 2/3 water &amp; trailing cooling multipliers, history expand/collapse button, and Free/Pro feature gating with sample previews.</li>
        <li><b>v1.1:</b> Interactive 3D orbit view (auto-2D for A4 printing), 3-tier field calibration modes, lever arm (e) input for beam/closed sections, torch-tip heat width suggestion, and input validation/warnings.</li>
        <li><b>v1.0:</b> Unified ISKorea standard UI, 14-language support, offline PWA, and A4 work sheet printing.</li>
      </ul>
      <h4>📌 10. Legal Notice</h4>
      <ul>
        <li>1. Heat straightening calculations are designed for field reference based on engineering principles and literature including AWS D1.1, DNV, EN 1090-2, IACS Rec. 47, and FHWA.<br>Actual work must follow an approved procedure, responsible engineer review, temperature monitoring (crayon/IR), and post-work NDT (VT·MT/PT); the developer assumes no legal liability for outcomes arising from direct reliance on calculated results.</li>
        <li>2. The Free version is provided at no charge for basic non-commercial use, while PRO features are activated with a non-expiring license (provided within the current major version and device lifecycle).<br>Obligations to maintain continuous online services despite cloud or hosting environment changes are disclaimed.</li>
        <li>3. Unauthorized modification, copying, reverse engineering (debugging), or commercial redistribution of this program is prohibited.</li>
      </ul>
    `
  };
})(typeof window !== 'undefined' ? window : globalThis);
