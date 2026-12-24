/* HSC Locale: es */
(function (root) {
  root.__HSC_LOCALES__ = root.__HSC_LOCALES__ || {};
  root.__HSC_LOCALES__['es'] = {
    appTitleFull: "Calculadora de Enderezado por Calor (HSC)",
    appTitleShort: "Enderezado Calor",
    manualAndHelp: "Manual y Guía Técnica",
    closeModal: "✕ Cerrar",
    darkModeToggle: "Cambiar Tema",
    offlineSupported: "Modo Sin Conexión",
    proBadgeTitle: "HSC Pro v1.2",

    secProjectTitle: "Proyecto y Miembro",
    secProjectBadge: "Enlace A4",
    lblProject: "Proyecto",
    lblBlockNo: "Bloque / Pieza",
    lblDrawingNo: "N° Plano",

    colorBlack: "Calor Negro (< 290°C)",
    colorBlue: "Zona Frágil Azul (290~380°C)",
    colorFaintRed: "Rojo Oscuro Tenue (380~520°C)",
    colorDarkRed: "Rojo Oscuro · Óptimo (520~600°C)",
    colorDullRed: "Rojo Apagado · Límite (600~650°C)",
    colorOverheat: "Rojo Brillante · Sobrecalent. (> 650°C)",
    colorDuplexSafe: "Dentro de límite Dúplex (≤ 300°C · Mecánico 1.°)",
    colorDuplex475: "Riesgo fragilización Dúplex 475°C (> 300°C · Evitar)",
    colorDuplexSigma: "Alto riesgo σ/χ Dúplex (≥ 600°C · Prohibido)",
    lblTorchTip: "🔥 Boquilla Recomendada",
    lblLineSpeed: "🚀 Velocidad Rec. (Lineal)",
    lblWorkTime: "⏱️ Tiempo Estimado",
    unitMin: "min",
    lblTotal: "Total",
    lblHeatCool: "Calor+Enfr.",

    secStructTitle: "Estructura y Espesor",
    secStructBadge: "Restricción Auto",
    lblRestraintLevel: "Condición de Restricción (Práctica de Campo)",
    optRestraintLow: "Low Restraint (Baja · Libertad de movimiento · ×1.00)",
    optRestraintMedium: "Medium Restraint (Media · Unido a estructura · ×1.20)",
    optRestraintHigh: "High Restraint (Alta · Sin libertad / Espesor alto · ×1.45)",
    lblStructType: "Tipo de Estructura",
    lblThickness: "Espesor (t)",
    lblThickFlange: "Espesor Ala (tf)",
    lblWebThickness: "Espesor Alma (tw)",
    optFree: "Placa Borde Libre",
    optPanel: "Panel Reforzado (Deck / Mamparo)",
    optTjoint: "Unión en T (Solo 1 cara)",
    optFlange: "Plegado de Ala (T-Bar · Viga H)",
    optTbar: "Perfil en T (T-Bar)",
    optHbeam: "Viga H / Viga I",
    optTubular: "Sección Tubular (Monopile)",
    optBox: "Viga Cajón (Box Girder)",
    optClamped: "Sujeción Fija (Strongback)",

    secDimTitle: "Dimensiones y Deflexión Inicial",
    secDimBadge: "Unidad: mm",
    lblDimL: "Longitud Total (L)",
    lblMemberWidth: "Ancho Miembro (B)",
    lblDimLFlange: "Ancho Ala (Bf)",
    lblDimLPanel: "Separación Refuerzos (s)",
    lblDimD: "Posición Soldadura (D)",
    lblWeldCenter: "Centro",
    lblDimInit: "Deflexión Inicial (δ₀)",
    lblWeldSide: "Lado de Soldadura (Dirección)",
    optWeldTop: "Cara Superior (Top → Flecha hacia abajo)",
    optWeldBottom: "Cara Inferior (Bottom → Flecha hacia arriba)",
    lblLeverArm: "Distancia e del eje neutro a la cara calentada (mm)",
    hintLeverArm: "Obligatorio en vigas/secciones cerradas. Corrección ∝ 1/e",
    lblHeatLength: "Longitud de calentamiento lineal (mm, opcional)",
    lblCustomAllowable: "Límite de distorsión admisible (mm, opcional)",
    lblToleranceStd: "Norma de Tolerancia",
    optTolEnC2: "EN 1090-2 Class 2 (Estrecha · L/1000 · Bf/150)",
    optTolEnC1: "EN 1090-2 Class 1 (Estándar · L/1000 · Bf/100)",
    optTolAws: "AWS D1.1 Cl. 7.22 / 5.22 (Rectitud · s/150)",
    optTolIacs: "IACS Rec. 47 (Naval · Panel 4 mm)",
    optTolCustom: "Entrada Manual (Project / Spec)",
    placeholderBeamH: "Altura sección H (mm)",
    btnApplyHalfH: "Aplicar H/2",
    errInvalid: "Ingrese un valor válido",
    errMin: "Debe ser al menos {min}",

    secHeatTitle: "Condiciones de Calentamiento y Enfriamiento",
    secHeatBadge: "AWS D1.1 · DNV",
    lblSteelGrade: "Grado de Acero (Límite Temp.)",
    optSteelCarbon: "Acero al Carbono (≤ 650°C · AWS D1.1)",
    optSteelTmcp: "Acero Marino TMCP (≤ 600°C · DNV)",
    optSteelQt: "Acero Alta Resist. Q&T (≤ 590°C)",
    optSteelDuplex: "Inox Dúplex / Súper Dúplex",
    lblHeatPattern: "Patrón de Calentamiento",
    optHeatLine: "Calentamiento Lineal (Distorsión Angular)",
    optHeatVee: "Calentamiento en V / Cuña (Flexión)",
    optHeatSpot: "Calentamiento por Puntos (Spot)",
    lblVeeDepth: "Profundidad V (d_vee)",
    lblRestraint: "Factor de Restricción (c)",
    lblTemp: "Temp. Objetivo (°C)",
    lblWidth: "Ancho de Calentamiento (W, mm)",
    lblWidthVee: "Ancho Base V (W, mm)",
    lblWidthSpot: "Diámetro Punto (ØW, mm)",
    lblCooling: "Método de Enfriamiento",
    optAir: "Enfriamiento por Aire",
    optWater: "Agua (Solo bajo 315°C / 600°F)",
    optTrailing: "Agua de Arrastre",
    lblSpeed: "Velocidad (mm/min)",
    lblDelay: "Retraso (min)",
    hintTrailingNoMult: "※ Solo registro de referencia: Nivel 1 (Conservador) fija el enfriamiento en ×1.0; Nivel 2 (×1.30) y Nivel 3 (×1.40) aplican multiplicadores de campo.",

    secSketchTitle: "Esquema Visual de Corrección",
    secSketchBadge: "Dibujo en Vivo",
    secResultTitle: "Predicción en Tiempo Real",
    secResultBadge: "Termoplástico",

    safeTemp: "✔️ Temp. Segura (AWS D1.1 ≤ 650°C)",
    warnTemp: "⚠️ [ALERTA] ¡Excede 650°C! Riesgo de fragilización.",
    warnTempOverLimit: "La temperatura objetivo excede el límite del grado ({limit}°C)",
    warnBlueHeat: "Rango de fragilidad azul con baja eficacia térmica. Revise la temperatura objetivo",
    warnTrailingWater315: "El agua de arrastre puede entrar en conflicto con el principio de enfriar bajo 315°C. Verifique la norma aplicable",
    warnWaterCool315: "Aplique agua solo después de que el acero enfríe por debajo de 315°C",
    warnOverCorrection: "La deflexión residual prevista queda fuera de la banda ±admisible (sobrecorrección)",
    warnStepTooCoarse: "La corrección por pasada supera el doble del límite admisible. Revise ancho, temperatura o restricción",
    warnCyclesExceed: "El número de ciclos recomendado es elevado. Reevalúe el método de enderezado",
    warnNoEffect: "Sin efecto de corrección con estas entradas (verifique restricción y ancho)",
    warnCClamped: "El factor de restricción se limitó al rango 0–1",
    warnDClamped: "La posición de soldadura se limitó al rango 0–L",
    warnRotationExceed: "La rotación por pasada excede el límite permitido",
    noteColorGuide: "Solo referencia: confirme la temperatura con crayones térmicos o pirómetro IR",
    distPassFmt: "✔️ APTO (Deformación {init} mm ≤ Límite {allow} mm) — No requiere enderezado",
    distFailFmt: "⚠️ NO APTO (Deformación {init} mm > Límite {allow} mm) — Requiere enderezado",
    distFailDuplexFmt: "⚠️ NO APTO (Deformación {init} mm > Límite {allow} mm) — Enderezado Mecánico Primero (Solo Térmico Aprobado)",
    distPassBasisFmt: "Base: {std} límite {expr} = {allow} mm (Margen: +{margin} mm)",
    distFailBasisFmt: "Base: {std} límite {expr} = {allow} mm (Exceso: {margin} mm)",
    resShrink: "Contracción Lineal (ΔL)",
    resSingle: "Corrección Vertical (1 Pase, Δδ)",
    resSingleVee: "Corrección Rectitud (1 V, Δδ)",
    resSingleSpot: "Corrección Planitud (1 Punto, Δδ)",
    resBoth: "Corrección Vertical (Ambos Lados, Δδ)",
    cycleRec: "Ciclos Recomendados",
    cycleUnit: "ciclos",
    cycleRecSpot: "Puntos Recomendados",
    cycleRecVee: "Ciclos en V Recomendados",
    spotUnit: "puntos",
    spotLayoutFmt: "(~{rows} fila × {cols})",
    remain: "Deflexión Restante Esperada",
    lblLastPassW: "Ancho rec. última pasada (meta 0)",
    warnOver: "🔥 [PRECAUCIÓN] Posible sobrecorrección.<br>Reduzca el ancho (W) para ajustar.",
    noteTjoint: "※ La unión en T solo admite calentamiento por una cara.",
    noteFlange: "※ El plegado de ala aplica calentamiento lineal en una sola cara exterior opuesta al alma.",
    noteVeeSpot: "※ El calentamiento en V y por puntos muestra la corrección de 1 pasada (Δδ).",
    veeInfoFmt: "※ Calentamiento en V (Rectitud): Prof. {depth} mm · Ángulo {deg}° (Rec. 15°~60°)",
    fhwaVeeRefFmt: "Ref. FHWA-IF-99-004: φ_b ≈ {mrad} mrad · Δδ ≈ {dv} mm",
    spotInfoFmt: "※ Calentamiento por Puntos (Planitud): Diám. Ø{dia} mm · Paso rec. ≈ {pitch} mm",

    cvsWeld: "Soldadura",
    cvsDist: "Pos.",
    cvsLen: "Long.",
    cvsInit: "Inic.",
    cvsRemain: "Rest.",
    cvsFlangeWidth: "Ancho del Ala (Bf)",
    cvsHeatLine: "Calentamiento Lineal",
    cvsVeeZone: "Calor V",
    cvsTopView: "Vista Superior (Puntos)",
    cvsSideView: "Vista Lateral (Planitud)",
    cvsSpotPitch: "Paso",

    btnSaveRecord: "💾 Guardar",
    btnLoadLast: "📂 Cargar Último",
    btnShareQr: "📲 Compartir QR",
    hintShareQr: "Compartir entradas actuales por QR y enlace (solo PRO)",
    qrShareModalTitle: "📲 Compartir Código QR y Enlace",
    qrShareModalHint: "Al escanear el código QR o abrir el enlace se restauran las entradas y la vista 3D en otro dispositivo.<br>※ No se guardan datos en servidor; el receptor también requiere Pro activo.",
    btnCopyShareUrl: "📋 Copiar Enlace",
    btnDownloadQrPng: "💾 Guardar PNG QR",
    btnNativeShare: "📤 Compartir",
    alertShareUrlCopied: "✅ Enlace de uso compartido copiado.",
    proSampleQrShareTitle: "🔒 Compartir QR en Vivo (Solo PRO)",
    proSampleQrShareDesc: "Compartir sus entradas actuales mediante código QR, enlace o imagen PNG antes de imprimir es exclusivo PRO.<br>Arriba se muestra una vista previa.",
    btnPrintA4: "🖨️ Imprimir Hoja",
    btnExportCSV: "📊 Exportar CSV",
    btnExportJSON: "📤 Respaldo JSON",
    btnImportJSON: "📥 Restaurar JSON",
    btnClearAll: "🗑 Borrar Todo",

    recordsTitle: "Historial Guardado",
    colTime: "Fecha",
    colProject: "Proyecto / Pieza",
    colStruct: "Estructura",
    colThick: "Espesor(t)",
    colTemp: "Temp(°C)",
    colWidth: "Ancho(W)",
    colDeltaL: "Contrac.(ΔL)",
    colCycles: "Ciclos",
    colAction: "Acción",
    btnApply: "Cargar",
    btnDelete: "Borrar",
    noSaved: "No hay historial guardado.",

    alertSave: "Resultado guardado.",
    alertLoad: "Últimos datos cargados.",
    alertNoData: "No hay datos guardados.",
    confirmClearAll: "¿Eliminar todo el historial guardado?",
    alertImportOk: "Respaldo restaurado correctamente.",
    alertImportErr: "Archivo JSON de respaldo no válido.",
    placeholderTargetCorr: "Corrección objetivo (mm)",
    btnSolveWidth: "Calcular W",
    btnApplyRecWidth: "Aplicar W rec. ({w}mm)",
    alertSolveWidthErr: "No se puede calcular el ancho W con las entradas actuales.",
    placeholderSearchRec: "Buscar proyecto / bloque / estructura...",
    printQcTitle: "5. Control QC Pre/Post Trabajo",
    printQcTemp: "Medición Temp. (Crayón / IR)",
    printQcCool: "Agua solo bajo 315°C",
    printQcNdt: "Inspección VT · MT/PT",
    alertFreeSaveLimit: "La versión gratuita guarda hasta {max} registros. Actualiza a Pro para guardar hasta 300.",
    settings_title: "Licencia HSC Pro · Comparación y Activación",
    settings_banner_title: "Activación de Licencia HSC Pro",
    settings_banner_desc: "Desbloquea todas las estructuras, perfiles estándar, vista 3D, hoja A4 con código QR y hasta 300 registros.",
    settings_dev_id_lbl: "ID de Dispositivo (Device ID)",
    btn_copy_dev_id: "📋 Copiar ID",
    settings_dev_id_note: "El código de activación se vincula a tu Device ID ({dev}).",
    settings_compare_title: "📌 Comparación Free vs Pro",
    settings_compare_free: "Free: Placa libre · Plegado ala · Baja/media · Lineal · Aire · 2D · 5 registros",
    settings_compare_pro: "Pro: Todas formas · Perfiles estándar · Alta · V/Punto · Agua · 3D · A4 · QR · Logo · 300 reg.",
    pwaInstallGuideText: "📱 Abre el menú del navegador (⋮ o Compartir) y selecciona <b>Añadir a pantalla de inicio</b> para usarla sin conexión.",
    proBadgeOnly: "SOLO PRO · MUESTRA",
    btnUpgradePro: "Activar Pro",
    proSampleHighMsg: "Alta Restricción es función exclusiva PRO. Mostrando vista de muestra (t=20, L=2000, δ₀=10 mm).",
    proSampleStructMsg: "Este tipo de estructura es exclusivo PRO. Mostrando vista de muestra (t=20, L=2000, δ₀=10 mm).",
    proSample3dMsg: "La Vista 3D es exclusiva PRO. Mostrando viga H de muestra.",
    proSamplePrintTitle: "🔒 Impresión A4 y Código QR (Solo PRO)",
    proSamplePrintDesc: "La impresión A4/PDF con datos reales y la generación/restauración mediante código QR son exclusivas PRO.<br>Arriba se muestra una vista previa.",
    proSampleBrandTitle: "🔒 Empresa / Logo (Solo PRO)",
    proSampleBrandDesc: "Personalizar el nombre y logo de la empresa en el informe es exclusivo PRO.<br>Arriba se muestra una vista previa.",
    proSampleCalcDesc: "Esta opción es exclusiva PRO. La versión gratuita solo muestra valores de muestra; active Pro para cálculos reales ilimitados.",
    btnExpand: "▼ Abrir",
    btnCollapse: "▲ Cerrar",
    lblBeamPreset: "Perfiles Estándar (KS · JIS · ASTM)",
    optBeamPresetNone: "-- Seleccionar Perfil (Auto tf · tw · B · e) --",
    hintBeamPreset: "※ Solo PRO: Al elegir un perfil estándar se completan ala (tf), alma (tw), ancho (B) y eje neutro (e).<br>La versión gratuita solo muestra dimensiones y valores de muestra.",
    hintCalcMode: "Nivel 1 usa criterios seguros de norma (enfriamiento ×1.0);<br>Niveles 2–3 aplican calibración y agua de campo.",
    hintPrintQr: "Imprimir hoja A4 con código QR para restaurar datos y vista 3D (solo PRO)",
    proSampleQrMsg: "Escanear y restaurar datos mediante el código QR A4 es exclusivo PRO.<br>Active Pro para restaurar automáticamente las entradas y la vista 3D.",
    proSampleBeamPresetDesc: "El relleno automático de perfiles estándar KS/JIS/ASTM (H-Beam · T-Bar) es exclusivo PRO. La versión gratuita solo muestra dimensiones y valores de muestra.",
    lblPrintQrHint: "QR · 3D/Datos",
    step1_title: "Paso 1: Solicitar código por correo",
    step1_my_dev: "Device ID",
    step1_applicant_name: "Nombre",
    ph_applicant_name: "Juan Pérez",
    step1_email_label: "Correo electrónico",
    ph_email: "name@example.com",
    step1_btn_get: "Obtener código",
    step1_guide: "Ingresa tu nombre y correo para recibir un código para tu dispositivo.",
    step1_spam_notice: "※ Revisa la carpeta de spam si no ves el correo.",
    step2_title: "Paso 2: Apoyo y Consultas",
    step2_kakaopay: "💛 KakaoPay",
    step2_buymeacoffee: "☕ Buy Me a Coffee",
    step2_inquiry: "Soporte de Licencia",
    step2_kakao_chat: "Chat KakaoTalk",
    step3_title: "Paso 3: Ingresar y Activar Código",
    step3_desc: "Ingresa el código recibido y pulsa Activar Pro.",
    btn_activate_pro: "🔓 Activar Pro",
    btn_close_x: "Cerrar",
    err_name_required: "Por favor ingresa tu nombre.",
    err_email_invalid: "Por favor ingresa un correo válido.",
    status_sending: "Enviando...",
    status_processing_title: "Procesando solicitud",
    status_sending_mail: "Enviando código a {email}.",
    err_sheet_log_failed: "No se pudo contactar al servidor. Intenta más tarde.",
    btn_resend: "Reenviar",
    status_sent_title: "Enviado a {email}",
    status_sent_line1: "Código emitido: <b>{code}</b>",
    status_sent_line2: "Completado abajo en el Paso 3. Pulsa [Activar Pro].",
    status_sent_spam: "Revisa tu carpeta de spam si no llega.",
    alert_dev_id_copied: "Device ID ({dev}) copiado.",
    alert_kakao_copied: "Device ID ({dev}) copiado. Abriendo KakaoTalk.",
    msg_kakao_user_prefix: "Nombre: {name}",
    msg_kakao_copy_template: "[HSC Pro] {user} / Device: {dev}",
    err_reg_name_req: "Ingresa tu nombre. (Device: {dev})",
    err_reg_code_fmt: "Formato inválido. (Ej: HEAT-{dev}-XXXXX-XXXXX)",
    msg_pro_verified: "✅ {holder}¡Pro activado! (Device: {dev})",
    err_pro_dev_mismatch: "Código para otro dispositivo ({codeDev}). Actual: {currentDev}",
    err_app_mismatch: "Prefijo de código ({prefix}) no válido para esta app.",
    err_pro_invalid: "Código inválido o revocado.",
    err_pro_exception: "Error al verificar el código.",
    status_pro_active: "✅ Pro Activo · Dispositivo: {dev} {holder}",
    status_free_mode: "ℹ️ Usando Versión Gratuita · Dispositivo: {dev}",
    btn_pwa_install_guide: "📱 Guía de Instalación PWA",
    btn_offline_bundle: "📦 Paquete Offline",
    msg_offline_bundle_guide: "Instala como PWA para uso sin conexión.",
    msg_offline_bundle_locked: "El paquete offline requiere aprobación del servidor.",
    msg_offline_bundle_working: "Generando...",
    msg_offline_bundle_done: "Completado.",
    lblCalcMode: "Modo de Cálculo (Nivel de Calibración)",
    optCalcConservative: "Nivel 1: Conservador (Seguro · Predet.)",
    optCalcStandard: "Nivel 2: Estándar (Práctica de Campo)",
    optCalcAggressive: "Nivel 3: Agresivo (Avanzado / Concentrado)",
    warnCalcModeEmpirical: "Modo calibrado de campo activo. Verifique con Nivel 1 (Conservador) para presentaciones formales.",
    warnVeeExceedsWidth: "La profundidad V (d_vee) excede el ancho del miembro (B). Verifique las dimensiones.",
    warnDuplexBanner: "⛔ [Inox Dúplex] ¡Prohibido calentamiento a llama libre! Mecánico primero · Solo térmico aprobado",
    warnDuplexFlameProhibited: "No aplique enderezado a llama libre en acero inoxidable Dúplex/Súper Dúplex. Priorice el enderezado mecánico y use térmico solo con procedimiento aprobado y visto bueno del cliente/TPI.",
    warnDuplexSigmaRisk: "¡Zona de precipitación σ/χ (600–1,000°C)! Caída severa de tenacidad y corrosión (especialmente en Súper Dúplex 25Cr).",
    warnDuplex475Risk: "¡Riesgo de fragilización a 475°C (α′) y carburos/nitruros (300–600°C)! Mayor sensibilidad a corrosión intergranular.",
    warnDuplexElasticNoEffect: "Por debajo de 300°C, el Inox Dúplex (2205/2507) mantiene alto límite elástico y se recupera elásticamente; el enderezado a llama es casi nulo. Use enderezado mecánico.",
    duplexCycleHeld: "En espera (Mecánico 1.°)",
    duplexRemainHeld: "Re-medir tras mecánico",
    duplexAdvisoryHtml: `<strong>⛔ Reglas para Inox Dúplex / Súper Dúplex (Enderezado Mecánico Primero)</strong><ul><li><b>Riesgos Metalúrgicos:</b> precipitación σ/χ (600–1,000°C), fragilización α′ a 475°C, pérdida del balance Ferrita/Austenita y contaminación por C/Fe (CAC-A o herramientas de acero al carbono).</li><li><b>Prioridad:</b> Prevención (plantillas, pre-deformación, control térmico) → <b>1.° Mecánico</b> (prensa, gato, rodillo) → <b>2.° Térmico Limitado</b> (procedimiento y aprobación cliente/TPI obligatorios).</li><li><b>QA/QC:</b> Control de temperatura/tiempo (IR/termopar/tempstick), limpieza exclusiva inox, PT/VT (UT si aplica), re-medición dimensional, ferrita/ASTM A923/CVN según espec. y registro NCR/historial térmico.</li></ul>`,
    printNoteBodyDuplex: "• <b>Prohibido llama sin control:</b> Riesgo de precipitación σ/χ (600–1,000°C), fragilización 475°C, pérdida de balance de fases y contaminación por hierro.<br>• <b>Prioridad:</b> Prevención → 1.° Mecánico (prensa/gato/rodillo) → 2.° Térmico limitado con WPS/procedimiento y aprobación cliente/TPI.<br>• <b>Control:</b> Monitorear temperatura/tiempo con IR/termopar/tempstick; prohibido CAC-A y herramientas de acero al carbono; limpiar con cepillos/discos dedicados para inox.",
    printQcDuplexApproval: "Aprobación procedimiento y cliente/TPI",
    printQcDuplexTemp: "Control temp. y tiempo (IR/TC)",
    printQcDuplexClean: "Limpieza dedicada inox (sin Fe)",
    printQcDuplexDim: "Re-medición planitud/rectitud",
    printQcDuplexNdt: "PT/VT posterior (UT si aplica)",
    printQcDuplexMeta: "Ferrita/A923/CVN y registro NCR",
    btnView3D: "Vista 3D",
    btnView2D: "Esquema 2D",
    tag3DView: "3D Interactivo",
    hint3DDrag: "Arrastrar: Rotar · Rueda: Zoom",

    printTitle: "Hoja de Trabajo de Enderezado por Calor",
    printSubtitle: "Heat Straightening Work Sheet · AWS D1.1 / EN 1090-2",
    signOperator: "Operador",
    signPrepared: "Elaborado por",
    signReviewed: "Revisado por",
    signApproved: "Aprobado por",
    printDate: "Fecha de Impresión",
    printSpecs: "1. Especificaciones y Condiciones",
    printResults: "2. Resultados de Cálculo",
    printSketch: "3. Esquema de Corrección",
    printNotes: "4. Normas de Seguridad (AWS D1.1 / DNV)",
    printNoteBody: "• Temp. máx.: Acero al carbono ≤ 650°C (1200°F), TMCP ≤ 600°C, Q&T ≤ 590°C.<br>• Aplique agua pulverizada, paños húmedos o aire forzado SOLO bajo 315°C (600°F); verifique la norma antes de usar agua de arrastre.<br>• El límite de distorsión sigue la norma seleccionada (EN 1090-2 / AWS D1.1 / IACS Rec. 47). Siga un procedimiento calificado e inspeccione VT/MT/PT tras enfriar.",

    theorySummary: "📐 Base Teórica · Lógica de Cálculo y Normas Aplicables",
    theoryTitle: "Principio Mecánico y Lógica de Cálculo del Enderezado por Calor",
    theoryHtml: `
      <p>El enderezado por calor aprovecha el recalcado termo-elastoplástico: el acero frío circundante restringe la expansión térmica,<br>generando fluencia plástica a compresión y una <b>contracción residual</b> permanente al enfriarse.</p>
      <ul>
        <li><b>1. Contracción Lineal (ΔL)</b>: <code>ΔL = c × α × ΔT × W</code><br>
        • <code>c</code> (Restricción, 0~1): Recomendado empíricamente por forma, espesor interpolado (10~15mm, 30~35mm) y condiciones de restricción de práctica de campo (×1.00 / 1.20 / 1.45).<br>
        • <code>α = 1.2 × 10⁻⁵ /°C</code>, <code>ΔT = T_target - 20°C</code>, <code>W</code>: Ancho de calentamiento (mm). (Puntos usa factores empíricos 0.85/0.65)</li>
        <li><b>2. Distorsión Angular y Corrección (Δδ)</b>: <code>θ = ΔL / e</code>, <code>Δδ = θ × [D(L - D) / L]</code><br>
        • Placas usan <code>e = t</code>; vigas/secciones cerradas (<code>T-Bar · H-Beam · Box · Tubular</code>) requieren brazo <code>e ≥ t</code>; en V usa <code>θ = ΔL / d_vee</code>.<br>
        • <code>T-Bar · H-Beam</code> aplican corrección de rigidez por espesor de ala (<code>tf</code>) y alma (<code>tw</code>) (<code>webFactor</code>), y los perfiles estándar calculan automáticamente <code>e</code> para <code>T-Bar</code> asimétrico.</li>
        <li><b>3. Reglas de Enfriamiento</b>: El Nivel 1 (Conservador) no aplica multiplicador de enfriamiento (×1.0 fijo), mientras que el Nivel 2 Estándar (agua ×1.15 · arrastre ×1.30) y Nivel 3 Agresivo (agua ×1.20 · arrastre ×1.40) aplican multiplicadores de campo. Aplique agua solo bajo <b>315°C (600°F)</b>; verifique la norma para agua de arrastre.</li>
        <li><b>4. Normas Admisibles y Temperatura</b>: Los límites de distorsión siguen la norma seleccionada (EN 1090-2 / AWS D1.1 / IACS Rec. 47) o especificación del proyecto. Las guías de color/fragilidad azul son de referencia; verifique con crayones térmicos o IR.</li>
        <li><b>5. Referencia FHWA (FHWA-IF-99-004 · Avent &amp; Mukai)</b>: Para calentamiento en V, la rotación plástica básica es <code>φ_b = 0.0147 × sin(ψ/3)</code> con factor de restricción <code>F_l = 0.6 + 2(M_j/M_p)</code>; se muestra como referencia comparativa.</li>
        <li><b>6. Base Experimental y Guías Técnicas (DTU · KoreaScience · ArcelorMittal · Dillinger · AWS C4.4)</b>: Los rangos experimentales de distorsión angular (10mm <code>0.8°–2.5°</code>, 15mm <code>0.4°–1.5°</code>, 20mm <code>0.2°–0.9°</code>) y la relación <code>θ = m·q_s/t²</code> respaldan la calibración de los niveles 2 y 3 (×2.8 / ×4.2).</li>
      </ul>
    `,

    manualHtml: `
      <h4>📌 1. Requisitos de Seguridad y Temperatura</h4>
      <ul>
        <li><b>Temp. Máxima:</b> Carbono ≤ <b>650°C</b>, TMCP ≤ <b>600°C</b>, Q&amp;T ≤ <b>590°C</b> (verifique la cláusula según la edición vigente).</li>
        <li><b>Enfriamiento Acelerado (315°C / 600°F):</b> Agua pulverizada, paños húmedos o aire forzado solo se permiten <b>por debajo de 315°C (600°F)</b>.</li>
        <li><b>Normas de Tolerancia:</b> Evalúe conformidad con normas internacionales — <b>EN 1090-2 Class 2 (predet.)</b>, Class 1, AWS D1.1, IACS Rec. 47 o entrada manual.</li>
        <li><b>Procedimiento y END:</b> Siga un procedimiento calificado, verifique temperatura con crayones/IR e inspeccione VT y MT/PT tras enfriar.</li>
      </ul>
      <h4>📌 2. Fórmulas</h4>
      <ul>
        <li><b>Contracción (ΔL):</b> <code>ΔL = c × α × ΔT × W</code> (c limitado a 0–1; multiplicadores de restricción de práctica de campo)</li>
        <li><b>Corrección Vertical (Δδ):</b> <code>Δδ = (ΔL / e) × [D(L-D) / L]</code> (<code>e = t</code> en placas, <code>e = leverArm</code> en vigas/cajón, <code>d_vee</code> en V)</li>
        <li><b>Rigidez de Sección (tf · tw):</b> <code>T-Bar · H-Beam</code> incorporan espesor de ala (<code>tf</code>) y alma (<code>tw</code>).</li>
        <li><b>Sobrecorrección:</b> Se advierte cuando la deflexión residual sale de la banda <code>±admisible</code>.</li>
      </ul>
      <h4>📌 3. 3 Niveles de Cálculo y Multiplicadores de Enfriamiento</h4>
      <ul>
        <li><b>3 Niveles:</b> Elija entre <b>Nivel 1 Conservador (×1.0 · enfriamiento ×1.0)</b> para inspección formal, <b>Nivel 2 Estándar (×2.8)</b> o <b>Nivel 3 Agresivo (×4.2)</b> calibrado en campo.</li>
        <li><b>Agua:</b> Aplicar solo bajo <b>315°C (600°F)</b>; Nivel 1 ×1.0, Nivel 2 ×1.15 y Nivel 3 ×1.20.</li>
        <li><b>Agua de Arrastre:</b> Puede entrar en conflicto con el principio bajo 315°C; confirme la norma aplicable antes de su uso (Nivel 1 ×1.0, Nivel 2 ×1.30, Nivel 3 ×1.40).</li>
      </ul>
      <h4>📌 4. Perfiles Estándar (PRO) y Plegado de Ala</h4>
      <ul>
        <li><b>Perfiles KS · JIS · ASTM (PRO):</b> 24 perfiles H-Beam, W-Shape y T-Bar que completan automáticamente <code>tf · tw · B · e</code>, incluido el eje neutro en T-Bar asimétrico.</li>
        <li><b>Entrada Manual:</b> Ingrese el espesor de ala (<code>tf</code>), espesor de alma (<code>tw</code>) y distancia al eje neutro (<code>e</code>) para reflejar la rigidez y el brazo de palanca.</li>
        <li><b>Plegado de Ala:</b> Aplique calentamiento lineal por el <b>centro exterior del ala</b> opuesto al alma; seleccione <b>Plegado de Ala</b> con <code>L = Bf</code>, <code>D = Bf / 2</code> y <code>t = tf</code>.</li>
      </ul>
      <h4>📌 5. Vista 3D Interactiva · Hoja A4 y Código QR (PRO)</h4>
      <ul>
        <li><b>Vista 3D e Impresión A4:</b> Alterne entre rotación 3D/zoom/reinicio y esquema 2D acotado; al imprimir en A4 cambia automáticamente al plano 2D con cotas.</li>
        <li><b>Código QR A4 (PRO):</b> Un código QR offline se incrusta arriba a la derecha de la hoja impresa.<br>Al escanearlo en campo se restauran al instante las entradas y la vista 3D (Free muestra QR de muestra y aviso Pro).</li>
        <li><b>Compartir QR en Vivo (PRO):</b> Use el botón inferior <b>[Compartir QR]</b> antes de imprimir para abrir el QR, copiar el enlace, guardar PNG o compartir desde el móvil.</li>
        <li><b>Historial:</b> Use el botón <b>Abrir/Cerrar</b> para desplegar el historial, con búsqueda y respaldo/restauración CSV/JSON.</li>
      </ul>
      <h4>📌 6. Comparación Free / Pro</h4>
      <ul>
        <li><b>Free:</b> Placa libre y plegado de ala, restricción baja/media, lineal, aire, esquema 2D y hasta 5 registros (vistas de muestra para funciones Pro).</li>
        <li><b>Pro:</b> Las 9 formas, control Dúplex/Súper Dúplex y lista QA/QC, perfiles estándar KS/JIS/ASTM, alta restricción, V/punto, agua/arrastre, vista 3D interactiva, impresión A4 con restauración QR, empresa/logo y hasta 300 registros.</li>
      </ul>
      <h4>📌 7. Referencias Técnicas</h4>
      <ul>
        <li><b>AWS D1.1 / D1.1M:</b> Structural Welding Code — Steel (verifique cláusulas por edición)</li>
        <li><b>Stewart, J. P.:</b> <i>Flame Straightening Technology</i>, LaSalle, QUE, 1981</li>
        <li><b>AWS C4.4 / C4.4M:</b> Recommended Practices for Heat Shaping and Straightening</li>
        <li><b>ArcelorMittal · Dillinger:</b> Guías Técnicas de Enderezado por Llama (<code>θ = m·q_s/t²</code>)</li>
        <li><b>DTU · KoreaScience:</b> Estudios experimentales de distorsión angular en placas de 10–20 mm</li>
        <li><b>FHWA:</b> <i>Heat-Straightening Repairs of Damaged Steel Bridges</i></li>
        <li><b>EN 1090-2 / ASTM A6 / ISO 10721-2:</b> Tolerancias de fabricación y pautas térmicas en acero estructural</li>
      </ul>
      <h4>📌 8. Guía de Enderezado Dúplex / Súper Dúplex</h4>
      <ul>
        <li><b>1) Riesgos Metalúrgicos:</b> precipitación <b>σ/χ (600–1,000°C)</b>, fragilización <b>475°C (α′)</b> y carburos/nitruros, pérdida de balance F/A (PWHT convencional no apto) y contaminación por C/Fe con CAC-A o herramientas comunes.</li>
        <li><b>2) Prioridad Recomendada:</b> Prevención (plantillas, pre-deformación, control de aporte térmico) → <b>1.° Mecánico</b> (prensa/gato/rodillo) → <b>2.° Térmico Limitado</b> (procedimiento y aprobación cliente/TPI, control estricto de temperatura/tiempo) + limpieza exclusiva inox.</li>
        <li><b>3) Verificación QA/QC Posterior:</b> re-medición dimensional y zonas adyacentes, PT/VT (UT si aplica), revisión de ferrita/ASTM A923/CVN si se exige, y archivo de NCR/historial térmico/equipos/aprobaciones.</li>
      </ul>
      <h4>📌 9. Historial de Versiones</h4>
      <ul>
        <li><b>v1.3:</b> Se añadió la opción Dúplex/Súper Dúplex (PRO), alertas de prohibición de llama y fragilización σ/475°C/elástica con retención de ciclos, tarjeta guía mecánica, lista QA/QC de 6 ítems en A4 y sección en el manual.</li>
        <li><b>v1.2:</b> Perfiles estándar KS/JIS/ASTM (H-Beam·T-Bar, PRO), código QR offline en hoja A4 y botón [Compartir QR] con enlace/PNG/móvil y vista 3D (PRO), espesores ala/alma (tf/tw) y mejoras 3D de soldadura/patrones, normas internacionales por defecto (EN 1090-2 Class 2 · AWS D1.1 · IACS Rec. 47) y etiquetas de práctica de campo, multiplicadores de agua/arrastre en niveles 2–3, botón abrir/cerrar historial y niveles Free/Pro con vista de muestra.</li>
        <li><b>v1.1:</b> Vista 3D interactiva (cambio automático a 2D al imprimir), modos de calibración en 3 niveles, brazo (e) en perfiles y cajones, sugerencia de ancho W por boquilla y validación con alertas.</li>
        <li><b>v1.0:</b> Diseño estándar ISKorea, soporte de 14 idiomas, PWA offline e impresión A4.</li>
      </ul>
      <h4>📌 10. Aviso Legal (Legal Notice)</h4>
      <ul>
        <li>1. La lógica de cálculo de enderezado por calor se basa en principios de ingeniería y literatura como AWS D1.1, DNV, EN 1090-2, IACS Rec. 47 y FHWA, únicamente como referencia de campo.<br>El trabajo real debe contar con procedimiento aprobado, revisión de ingeniero responsable, control térmico (crayón/IR) y END posterior (VT·MT/PT); el desarrollador no asume responsabilidad legal por el uso directo de los resultados.</li>
        <li>2. La versión Free se ofrece gratuitamente para uso básico no comercial, y las funciones PRO se activan mediante licencia sin caducidad (dentro de la versión principal actual y ciclo de vida del dispositivo).<br>Se exime la obligación de continuidad del servicio en línea ante cambios en la nube o alojamiento.</li>
        <li>3. Se prohíbe la modificación, copia, ingeniería inversa (depuración) o redistribución comercial no autorizada.</li>
      </ul>
    `
  };
})(typeof window !== 'undefined' ? window : globalThis);
