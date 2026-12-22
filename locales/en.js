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
    settings_banner_desc: "Unlock all structure types, restraint levels, weld sides, and up to 300 saved records.",
    settings_dev_id_lbl: "Your Device ID",
    btn_copy_dev_id: "📋 Copy ID",
    settings_dev_id_note: "Redeem codes are bound to your Device ID ({dev}).",
    settings_compare_title: "📌 Free vs Pro Comparison",
    settings_compare_free: "Free: Free Plate · Flange Cupping · Low/Med · Line · Air · 2D · 5 records",
    settings_compare_pro: "Pro: All shapes · Beam presets · High · Vee/Spot · Water/Trailing · 3D · A4 · Logo · 300 records",
    pwaInstallGuideText: "📱 Open your browser menu (⋮ or Share) and select <b>Add to Home Screen</b> to launch offline like an app.",
    proBadgeOnly: "PRO ONLY · SAMPLE",
    btnUpgradePro: "Activate Pro",
    proSampleHighMsg: "High Restraint is a PRO-only feature. Showing sample preview (t=20, L=2000, δ₀=10 mm).",
    proSampleStructMsg: "This structure type is a PRO-only feature. Showing sample preview (t=20, L=2000, δ₀=10 mm).",
    proSample3dMsg: "3D View is a PRO-only feature. Showing sample H-Beam preview.",
    proSamplePrintTitle: "🔒 A4 Work Sheet Print (PRO Only)",
    proSamplePrintDesc: "Printing and PDF export with your real inputs are PRO-only features.<br>Above is a sample preview.",
    proSampleBrandTitle: "🔒 Company Name / Logo (PRO Only)",
    proSampleBrandDesc: "Customizing the company name and logo on report headers is a PRO-only feature.<br>Above is a sample preview.",
    proSampleCalcDesc: "This option is a PRO-only feature. Free version shows sample values only; activate Pro for unlimited real calculations.",
    btnExpand: "▼ Expand",
    btnCollapse: "▲ Collapse",
    lblBeamPreset: "Standard Beam Presets (KS · JIS · ASTM)",
    optBeamPresetNone: "-- Select Standard Section (Auto tf · tw · B · e) --",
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
        • Plates use <code>e = t</code>; beam/closed sections (<code>T-Bar · H-Beam · Box · Tubular</code>) require lever arm <code>e ≥ t</code>; Vee heating uses <code>θ = ΔL / d_vee</code>.</li>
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
        <li><b>Procedure &amp; Inspection:</b> Follow qualified procedures, verify temperature via crayons/IR, and inspect VT/MT/PT after straightening.</li>
      </ul>
      <h4>📌 2. Calculation Formulas</h4>
      <ul>
        <li><b>Linear Shrinkage (ΔL):</b> <code>ΔL = c × α × ΔT × W</code> (c clamped to 0–1; restraint condition multipliers follow field practice)</li>
        <li><b>Vertical Correction (Δδ):</b> <code>Δδ = (ΔL / e) × [D(L-D) / L]</code> (<code>e = t</code> for plates, <code>e = leverArm</code> for beams/closed sections, <code>d_vee</code> for Vee heating)</li>
        <li><b>Over-correction:</b> Triggered when residual deflection exits the <code>±allowable</code> band.</li>
      </ul>
      <h4>📌 3. Water Cooling &amp; Trailing Water</h4>
      <ul>
        <li><b>Water Cooling:</b> Apply only below <b>315°C (600°F)</b>; Tier 1 (Conservative) uses ×1.0, while Tier 2 Standard (×1.15) and Tier 3 Aggressive (×1.20) apply field cooling multipliers.</li>
        <li><b>Trailing Water:</b> May conflict with below-315°C water cooling practice; verify governing standard and procedure qualification beforehand (Tier 1 ×1.0, Tier 2 ×1.30, Tier 3 ×1.40).</li>
      </ul>
      <h4>📌 4. T-Bar · H-Beam Sections &amp; Flange Cupping</h4>
      <ul>
        <li><b>Beam Straightening (T-Bar · H-Beam):</b> Enter flange thickness (<code>tf</code>), web thickness (<code>tw</code>), and neutral-axis distance (<code>e</code>) to reflect section stiffness and lever arm in the correction calculation.</li>
        <li><b>Flange Cupping:</b> Apply single-sided longitudinal line heating along the <b>outer flange centerline</b> opposite the web. Select <b>Flange Cupping</b>, enter <code>L = Bf</code>, <code>D = Bf / 2</code>, and <code>t = tf</code>.</li>
      </ul>
      <h4>📌 5. Calculation Modes &amp; Interactive 3D View</h4>
      <ul>
        <li><b>3-Tier Modes:</b> Choose between <b>Conservative (×1.0)</b> for formal inspection, <b>Standard (×2.8)</b>, and <b>Aggressive (×4.2)</b> field-calibrated modes.</li>
        <li><b>3D View &amp; A4 Print:</b> Toggle 3D orbit/zoom and 2D dimensioned sketch anytime; A4 printing automatically switches to the 2D dimensioned view.</li>
      </ul>
      <h4>📌 6. References</h4>
      <ul>
        <li><b>AWS D1.1 / D1.1M:</b> Structural Welding Code — Steel (verify exact clauses per edition)</li>
        <li><b>Stewart, J. P.:</b> <i>Flame Straightening Technology</i>, LaSalle, QUE, 1981</li>
        <li><b>AWS C4.4 / C4.4M:</b> Recommended Practices for Heat Shaping and Straightening with Oxyfuel Gas Heating Torches</li>
        <li><b>ArcelorMittal · Dillinger:</b> Structural Steel Flame Straightening Technical Guides (<code>θ = m·q_s/t²</code>)</li>
        <li><b>DTU · KoreaScience:</b> Experimental Line-Heating Angular Distortion Studies on 10–20 mm Marine Steel Plates</li>
        <li><b>FHWA:</b> <i>Heat-Straightening Repairs of Damaged Steel Bridges</i></li>
        <li><b>EN 1090-2 / ASTM A6 / ISO 10721-2:</b> Structural steel fabrication tolerances and thermal guidelines</li>
      </ul>
      <h4>📌 7. Version History</h4>
      <ul>
        <li><b>v1.1:</b> Interactive 3D orbit view (auto-2D for A4 printing), 3-tier field calibration modes, T-Bar/H-Beam flange (tf) &amp; web (tw) thickness and lever arm (e) inputs, torch-tip heat width suggestion, and input validation/warnings.</li>
        <li><b>v1.0:</b> Unified ISKorea standard UI, 14-language support, offline PWA, and A4 work sheet printing.</li>
      </ul>
    `
  };
})(typeof window !== 'undefined' ? window : globalThis);
