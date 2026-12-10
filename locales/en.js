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
    proBadgeTitle: "HSC Pro v1.1",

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
    lblTorchTip: "🔥 Recommended Torch Tip",
    lblLineSpeed: "🚀 Rec. Line Heating Speed",
    lblWorkTime: "⏱️ Est. Work Time",
    unitMin: "min",
    lblTotal: "Total",
    lblHeatCool: "Heat+Cool",

    secStructTitle: "Structure Type & Plate Thickness",
    secStructBadge: "Auto Restraint",
    lblRestraintLevel: "Restraint Level (Empirical · In-house)",
    optRestraintLow: "Low Restraint (Reasonable freedom of movement · ×1.00)",
    optRestraintMedium: "Medium Restraint (Reduced freedom, attached to structure · ×1.20)",
    optRestraintHigh: "High Restraint (Almost no freedom / Thick or repair · ×1.45)",
    lblStructType: "Structure Type",
    lblThickness: "Plate Thickness (t)",
    lblThickFlange: "Flange Thickness (tf)",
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
    optTolProvisional: "Provisional In-House (max 3.0, L/1000)",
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
    hintTrailingNoMult: "※ Reference record only: v1.1 uses a conservative 1.0 cooling factor.",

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
    warnAllowableProvisional: "Allowable distortion is a provisional (in-house) criterion. Verify against the governing standard",
    noteColorGuide: "For reference only: verify temperature with temperature-indicating crayons or IR",
    distPassFmt: "✔️ PASS (Distortion {init} mm ≤ Limit {allow} mm) — No Straightening Required",
    distFailFmt: "⚠️ FAIL (Distortion {init} mm > Limit {allow} mm) — Straightening Required",
    distPassBasisFmt: "Basis: {std} limit {expr} = {allow} mm (Margin: +{margin} mm)",
    distFailBasisFmt: "Basis: {std} limit {expr} = {allow} mm (Excess: {margin} mm)",
    resShrink: "Linear Shrinkage (ΔL)",
    resSingle: "Vertical Correction (1 Pass, Δδ)",
    resSingleVee: "Straightness Correction (1 Vee, Δδ)",
    resSingleSpot: "Flatness Correction (1 Spot, Δδ)",
    resBoth: "Vertical Correction (Both Toes, Δδ)",
    cycleRec: "Recommended Cycles",
    cycleUnit: "cycles",
    remain: "Expected Remaining Deflection",
    lblLastPassW: "Rec. Last-Pass Width (Zero Target)",
    warnOver: "🔥 [CAUTION] Over-correction expected.<br>Reduce heating width (W) or heat single side to fine-tune.",
    noteTjoint: "※ T-joint structure uses single-sided heating only.",
    noteFlange: "※ Flange cupping uses single-sided line heating on the outer flange opposite the web.",
    noteVeeSpot: "※ Vee and Spot heating display single-pass vertical correction (Δδ).",
    veeInfoFmt: "※ Vee Heating (Straightness): Depth {depth} mm · Apex Angle {deg}° (Rec. 15°~60°), single-pass correction",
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
    btnPrintA4: "🖨️ Print A4 Sheet",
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
    alertSolveWidthErr: "Unable to solve heat width with current inputs.",
    placeholderSearchRec: "Search project / block / structure...",
    printQcTitle: "5. Pre/Post-Work QC Checklist",
    printQcTemp: "Temp Check (Crayon / IR)",
    printQcCool: "Water Cooling Below 315°C",
    printQcNdt: "Post-Work VT · MT/PT Inspection",
    alertFreeSaveLimit: "Free version saves up to {max} records. Upgrade to Pro for up to 300 records.",
    settings_title: "HSC Pro License · Plan & Activation",
    settings_banner_title: "HSC Pro License Activation",
    settings_banner_desc: "Unlock all structure types, restraint levels, weld sides, and up to 300 saved records.",
    settings_dev_id_lbl: "Your Device ID",
    btn_copy_dev_id: "📋 Copy ID",
    settings_dev_id_note: "Redeem codes are bound to your Device ID ({dev}).",
    settings_compare_title: "📌 Free vs Pro Comparison",
    settings_compare_free: "Free: Low Restraint · Free Plate · Flange Cupping · Bottom Weld · 5 saved records",
    settings_compare_pro: "Pro: All Features (All Structures · Restraint Tiers · Top/Bottom Weld) · 300 saved records",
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

    printTitle: "Heat Straightening Work Sheet",
    printSubtitle: "AWS D1.1 · Engineering Calculation Sheet (Provisional Criterion)",
    signOperator: "Operator",
    signPrepared: "Prepared by",
    signReviewed: "Reviewed by",
    signApproved: "Approved by",
    printDate: "Printed At",
    printSpecs: "1. Member Specs & Heating Conditions",
    printResults: "2. Calculation & Prediction Results",
    printSketch: "3. Straightening Schematic",
    printNotes: "4. Field Safety Rules (AWS D1.1 / DNV)",
    printNoteBody: "• Max target temp: Carbon steel ≤ 650°C (1200°F), TMCP ≤ 600°C, Q&T ≤ 590°C.<br>• Apply water mist, wet rags, or forced air ONLY below 315°C (600°F); verify governing standard for trailing water.<br>• Allowable distortion is a provisional (in-house) criterion. Follow qualified procedure and inspect VT/MT/PT after cooling.",

    theorySummary: "📐 Theoretical Basis · Calculation Logic & Provisional Criteria",
    theoryTitle: "Heat Straightening Mechanics & Calculation Logic",
    theoryHtml: `
      <p>Heat straightening utilizes thermo-elastic-plastic upsetting: surrounding cold metal restrains local thermal expansion during heating,<br>inducing compressive plastic yielding and permanent <b>residual shrinkage</b> upon cooling.</p>
      <ul>
        <li><b>1. Linear Shrinkage (ΔL)</b>: <code>ΔL = c × α × ΔT × W</code><br>
        • <code>c</code> (Restraint Factor, 0~1): Recommended empirically by shape, interpolated thickness (10~15mm, 30~35mm), and in-house restraint tier multipliers (×1.00 / 1.20 / 1.45).<br>
        • <code>α = 1.2 × 10⁻⁵ /°C</code>, <code>ΔT = T_target - 20°C</code>, <code>W</code>: Heating width (mm). (Spot heating applies empirical 0.85/0.65 factors)</li>
        <li><b>2. Angular Distortion &amp; Vertical Correction (Δδ)</b>: <code>θ = ΔL / e</code>, <code>Δδ = θ × [D(L - D) / L]</code><br>
        • Plates use <code>e = t</code>; beam/closed sections (<code>T-Bar · H-Beam · Box · Tubular</code>) require lever arm <code>e ≥ t</code>; Vee heating uses <code>θ = ΔL / d_vee</code>.</li>
        <li><b>3. Cooling Rules</b>: No speculative cooling multiplier is added (conservative 1.0). Apply water cooling only below <b>315°C (600°F)</b>; confirm governing standards before using trailing water.</li>
        <li><b>4. Provisional Allowable &amp; Temp Monitoring</b>: Allowable distortion limits are provisional (in-house) criteria. Color/blue-heat guides are for reference only; verify temperatures using crayons or IR.</li>
      </ul>
    `,

    manualHtml: `
      <h4>📌 1. Standards &amp; Safety Requirements</h4>
      <ul>
        <li><b>Max Target Temp:</b> Carbon steel ≤ <b>650°C (1200°F)</b>, TMCP ≤ <b>600°C</b>, Q&amp;T ≤ <b>590°C</b> (verify exact clause per governing edition).</li>
        <li><b>Cooling Limit (315°C):</b> Accelerated cooling (water mist, wet rags, forced air) is allowed ONLY after steel cools <b>below 315°C (600°F)</b>.</li>
        <li><b>Procedure &amp; Inspection:</b> Follow qualified procedures, verify temperature via crayons/IR, and inspect VT/MT/PT after straightening.</li>
      </ul>
      <h4>📌 2. Calculation Formulas</h4>
      <ul>
        <li><b>Linear Shrinkage (ΔL):</b> <code>ΔL = c × α × ΔT × W</code> (c clamped to 0–1; tier multipliers are empirical in-house values)</li>
        <li><b>Vertical Correction (Δδ):</b> <code>Δδ = (ΔL / e) × [D(L-D) / L]</code> (<code>e = t</code> for plates, <code>e = leverArm</code> for beams/closed sections, <code>d_vee</code> for Vee heating)</li>
        <li><b>Over-correction:</b> Triggered when residual deflection exits the <code>±allowable</code> band.</li>
      </ul>
      <h4>📌 3. Water Cooling &amp; Trailing Water</h4>
      <ul>
        <li><b>Water Cooling:</b> Apply only below <b>315°C (600°F)</b>; calculated conservatively with no extra shrinkage multiplier.</li>
        <li><b>Trailing Water:</b> May conflict with below-315°C water cooling practice; verify governing standard and procedure qualification beforehand.</li>
      </ul>
      <h4>📌 4. T-Bar · H-Beam Flange Cupping Correction</h4>
      <ul>
        <li><b>Correction:</b> Apply single-sided longitudinal line heating along the <b>outer flange centerline</b> opposite the web.</li>
        <li><b>Input Guide:</b> Select <b>Flange Cupping</b>, enter <code>L = flange width (Bf)</code>, <code>D = Bf / 2</code>, and <code>t = flange thickness (tf)</code>.</li>
      </ul>
      <h4>📌 5. References</h4>
      <ul>
        <li><b>AWS D1.1 / D1.1M:</b> Structural Welding Code — Steel (verify exact clauses per edition)</li>
        <li><b>Stewart, J. P.:</b> <i>Flame Straightening Technology</i>, LaSalle, QUE, 1981</li>
        <li><b>FHWA:</b> <i>Heat-Straightening Repairs of Damaged Steel Bridges</i></li>
        <li><b>EN 1090-2 / ASTM A6 / ISO 10721-2:</b> Structural steel fabrication tolerances and thermal guidelines</li>
      </ul>
      <h4>📌 6. Version History</h4>
      <ul>
        <li><b>v1.1:</b> Mandatory lever arm (e) for beams/closed sections, strict input validation &amp; warnings, conservative cooling (1.0), and ±allowable over-correction check.</li>
        <li><b>v1.0:</b> Unified ISKorea standard UI, 14-language support, offline PWA, and A4 work sheet printing.</li>
      </ul>
    `
  };
})(typeof window !== 'undefined' ? window : globalThis);
