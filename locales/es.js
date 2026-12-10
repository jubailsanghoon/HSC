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
    proBadgeTitle: "HSC Pro v1.1",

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
    lblTorchTip: "🔥 Boquilla Recomendada",
    lblLineSpeed: "🚀 Velocidad Rec. (Lineal)",
    lblWorkTime: "⏱️ Tiempo Estimado",
    unitMin: "min",
    lblTotal: "Total",
    lblHeatCool: "Calor+Enfr.",

    secStructTitle: "Estructura y Espesor",
    secStructBadge: "Restricción Auto",
    lblRestraintLevel: "Nivel de Restricción (Empírico · Interno)",
    optRestraintLow: "Low Restraint (Baja · Libertad de movimiento · ×1.00)",
    optRestraintMedium: "Medium Restraint (Media · Unido a estructura · ×1.20)",
    optRestraintHigh: "High Restraint (Alta · Sin libertad / Espesor alto · ×1.45)",
    lblStructType: "Tipo de Estructura",
    lblThickness: "Espesor (t)",
    lblThickFlange: "Espesor Ala (tf)",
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
    optTolProvisional: "Criterio Provisional (max 3.0, L/1000)",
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
    hintTrailingNoMult: "※ Solo registro de referencia: v1.1 usa un factor de enfriamiento conservador de 1.0.",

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
    warnAllowableProvisional: "El límite de distorsión es un criterio provisional (interno). Verifique contra la norma aplicable",
    noteColorGuide: "Solo referencia: confirme la temperatura con crayones térmicos o pirómetro IR",
    distPassFmt: "✔️ APTO (Deformación {init} mm ≤ Límite {allow} mm) — No requiere enderezado",
    distFailFmt: "⚠️ NO APTO (Deformación {init} mm > Límite {allow} mm) — Requiere enderezado",
    distPassBasisFmt: "Base: {std} límite {expr} = {allow} mm (Margen: +{margin} mm)",
    distFailBasisFmt: "Base: {std} límite {expr} = {allow} mm (Exceso: {margin} mm)",
    resShrink: "Contracción Lineal (ΔL)",
    resSingle: "Corrección Vertical (1 Pase, Δδ)",
    resSingleVee: "Corrección Rectitud (1 V, Δδ)",
    resSingleSpot: "Corrección Planitud (1 Punto, Δδ)",
    resBoth: "Corrección Vertical (Ambos Lados, Δδ)",
    cycleRec: "Ciclos Recomendados",
    cycleUnit: "ciclos",
    remain: "Deflexión Restante Esperada",
    lblLastPassW: "Ancho rec. última pasada (meta 0)",
    warnOver: "🔥 [PRECAUCIÓN] Posible sobrecorrección.<br>Reduzca el ancho (W) para ajustar.",
    noteTjoint: "※ La unión en T solo admite calentamiento por una cara.",
    noteFlange: "※ El plegado de ala aplica calentamiento lineal en una sola cara exterior opuesta al alma.",
    noteVeeSpot: "※ El calentamiento en V y por puntos muestra la corrección de 1 pasada (Δδ).",
    veeInfoFmt: "※ Calentamiento en V (Rectitud): Prof. {depth} mm · Ángulo {deg}° (Rec. 15°~60°)",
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
    btnPrintA4: "🖨️ Imprimir A4",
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
    alertSolveWidthErr: "No se puede calcular el ancho W con las entradas actuales.",
    placeholderSearchRec: "Buscar proyecto / bloque / estructura...",
    printQcTitle: "5. Control QC Pre/Post Trabajo",
    printQcTemp: "Medición Temp. (Crayón / IR)",
    printQcCool: "Agua solo bajo 315°C",
    printQcNdt: "Inspección VT · MT/PT",

    printTitle: "Hoja de Trabajo de Enderezado por Calor",
    printSubtitle: "Heat Straightening Work Sheet (Criterio Provisional)",
    signOperator: "Operador",
    signPrepared: "Elaborado por",
    signReviewed: "Revisado por",
    signApproved: "Aprobado por",
    printDate: "Fecha de Impresión",
    printSpecs: "1. Especificaciones y Condiciones",
    printResults: "2. Resultados de Cálculo",
    printSketch: "3. Esquema de Corrección",
    printNotes: "4. Normas de Seguridad (AWS D1.1 / DNV)",
    printNoteBody: "• Temp. máx.: Acero al carbono ≤ 650°C (1200°F), TMCP ≤ 600°C, Q&T ≤ 590°C.<br>• Aplique agua pulverizada, paños húmedos o aire forzado SOLO bajo 315°C (600°F); verifique la norma antes de usar agua de arrastre.<br>• El límite de distorsión es un criterio provisional (interno). Siga un procedimiento calificado e inspeccione VT/MT/PT tras enfriar.",

    theorySummary: "📐 Base Teórica · Lógica de Cálculo y Criterio Provisional",
    theoryTitle: "Principio Mecánico y Lógica de Cálculo del Enderezado por Calor",
    theoryHtml: `
      <p>El enderezado por calor aprovecha el recalcado termo-elastoplástico: el acero frío circundante restringe la expansión térmica,<br>generando fluencia plástica a compresión y una <b>contracción residual</b> permanente al enfriarse.</p>
      <ul>
        <li><b>1. Contracción Lineal (ΔL)</b>: <code>ΔL = c × α × ΔT × W</code><br>
        • <code>c</code> (Restricción, 0~1): Recomendado empíricamente por forma, espesor interpolado (10~15mm, 30~35mm) y niveles internos (×1.00 / 1.20 / 1.45).<br>
        • <code>α = 1.2 × 10⁻⁵ /°C</code>, <code>ΔT = T_target - 20°C</code>, <code>W</code>: Ancho de calentamiento (mm). (Puntos usa factores empíricos 0.85/0.65)</li>
        <li><b>2. Distorsión Angular y Corrección (Δδ)</b>: <code>θ = ΔL / e</code>, <code>Δδ = θ × [D(L - D) / L]</code><br>
        • Placas usan <code>e = t</code>; vigas/secciones cerradas (<code>T-Bar · H-Beam · Box · Tubular</code>) requieren brazo <code>e ≥ t</code>; en V usa <code>θ = ΔL / d_vee</code>.</li>
        <li><b>3. Reglas de Enfriamiento</b>: No se aplica multiplicador especulativo de enfriamiento (conservador 1.0). Aplique agua solo bajo <b>315°C (600°F)</b>; verifique la norma para agua de arrastre.</li>
        <li><b>4. Criterio Provisional y Temperatura</b>: Los límites de distorsión son provisionales (internos). Las guías de color/fragilidad azul son de referencia; verifique con crayones térmicos o IR.</li>
      </ul>
    `,

    manualHtml: `
      <h4>📌 1. Requisitos de Seguridad y Temperatura</h4>
      <ul>
        <li><b>Temp. Máxima:</b> Carbono ≤ <b>650°C</b>, TMCP ≤ <b>600°C</b>, Q&amp;T ≤ <b>590°C</b> (verifique la cláusula según la edición vigente).</li>
        <li><b>Enfriamiento Acelerado (315°C / 600°F):</b> Agua pulverizada, paños húmedos o aire forzado solo se permiten <b>por debajo de 315°C (600°F)</b>.</li>
        <li><b>Procedimiento y END:</b> Siga un procedimiento calificado, verifique temperatura con crayones/IR e inspeccione VT y MT/PT tras enfriar.</li>
      </ul>
      <h4>📌 2. Fórmulas</h4>
      <ul>
        <li><b>Contracción (ΔL):</b> <code>ΔL = c × α × ΔT × W</code> (c limitado a 0–1; niveles internos empíricos)</li>
        <li><b>Corrección Vertical (Δδ):</b> <code>Δδ = (ΔL / e) × [D(L-D) / L]</code> (<code>e = t</code> en placas, <code>e = leverArm</code> en vigas/cajón, <code>d_vee</code> en V)</li>
        <li><b>Sobrecorrección:</b> Se advierte cuando la deflexión residual sale de la banda <code>±admisible</code>.</li>
      </ul>
      <h4>📌 3. Agua y Agua de Arrastre</h4>
      <ul>
        <li><b>Agua:</b> Aplicar solo bajo <b>315°C (600°F)</b>; cálculo conservador sin multiplicador adicional (1.0).</li>
        <li><b>Agua de Arrastre:</b> Puede entrar en conflicto con el principio bajo 315°C; confirme la norma aplicable antes de su uso.</li>
      </ul>
      <h4>📌 4. Corrección de Plegado de Ala (T-Bar · Viga H)</h4>
      <ul>
        <li><b>Corrección:</b> Aplique calentamiento lineal en una cara por el <b>centro exterior del ala</b> opuesto al alma.</li>
        <li><b>Guía:</b> Seleccione <b>Plegado de Ala</b> e ingrese <code>L = ancho del ala(Bf)</code>, <code>D = Bf / 2</code> y <code>t = espesor del ala(tf)</code>.</li>
      </ul>
      <h4>📌 5. Referencias Técnicas</h4>
      <ul>
        <li><b>AWS D1.1 / D1.1M:</b> Structural Welding Code — Steel (verifique cláusulas por edición)</li>
        <li><b>Stewart, J. P.:</b> <i>Flame Straightening Technology</i>, LaSalle, QUE, 1981</li>
        <li><b>FHWA:</b> <i>Heat-Straightening Repairs of Damaged Steel Bridges</i></li>
        <li><b>EN 1090-2 / ASTM A6 / ISO 10721-2:</b> Tolerancias de fabricación y pautas térmicas en acero estructural</li>
      </ul>
      <h4>📌 6. Historial de Versiones</h4>
      <ul>
        <li><b>v1.1:</b> Brazo de palanca (e) obligatorio en vigas/secciones cerradas, validación estricta y alertas, enfriamiento conservador (1.0) y control ±admisible.</li>
        <li><b>v1.0:</b> Diseño estándar ISKorea, soporte de 14 idiomas, PWA offline e impresión A4.</li>
      </ul>
    `
  };
})(typeof window !== 'undefined' ? window : globalThis);
