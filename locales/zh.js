/* HSC Locale: zh */
(function (root) {
  root.__HSC_LOCALES__ = root.__HSC_LOCALES__ || {};
  root.__HSC_LOCALES__['zh'] = {
    appTitleFull: "加热矫正计算器 (Heat Straightening Calculator)",
    appTitleShort: "加热矫正计算器",
    manualAndHelp: "作业手册与技术指南",
    closeModal: "✕ 关闭",
    darkModeToggle: "切换日/夜主题",
    offlineSupported: "支持离线运行",
    proBadgeTitle: "HSC Pro v1.2",

    secProjectTitle: "项目与构件信息",
    secProjectBadge: "联动 A4 报告",
    lblProject: "项目名称",
    lblBlockNo: "分段 / 构件",
    lblDrawingNo: "图纸编号",

    colorBlack: "黑热 · 低温 (< 290°C)",
    colorBlue: "蓝脆区间 (290~380°C · 禁加工)",
    colorFaintRed: "暗红初显 (380~520°C)",
    colorDarkRed: "暗红色 · 最佳矫正 (520~600°C)",
    colorDullRed: "深暗红 · 接近上限 (600~650°C)",
    colorOverheat: "亮红/橙色 · 过热风险 (> 650°C)",
    colorDuplexSafe: "双相钢上限内 (≤ 300°C · 机械矫直优先)",
    colorDuplex475: "双相钢 475°C α′ 脆化风险 (> 300°C · 禁止加热)",
    colorDuplexSigma: "双相钢 σ·χ 析出高危 (≥ 600°C · 严禁加热)",
    lblTorchTip: "🔥 推荐割嘴/火口",
    lblLineSpeed: "🚀 线状加热推荐速度",
    lblWorkTime: "⏱️ 预计耗时",
    unitMin: "分",
    lblTotal: "总计",
    lblHeatCool: "加热+冷却",

    secStructTitle: "结构形式与板厚",
    secStructBadge: "自动推荐约束",
    lblRestraintLevel: "约束条件 (现场适用基准)",
    optRestraintLow: "Low Restraint (低约束 · 构件可自由移动 · ×1.00)",
    optRestraintMedium: "Medium Restraint (中约束 · 附着于结构，移动受限 · ×1.20)",
    optRestraintHigh: "High Restraint (高约束 · 几乎完全固定/厚板修补 · ×1.45)",
    lblStructType: "结构形式",
    lblThickness: "板厚 (t)",
    lblThickFlange: "翼缘厚度 (tf)",
    lblWebThickness: "腹板厚度 (tw)",
    optFree: "自由端钢板 (Edge / Free plate)",
    optPanel: "加筋板 (Deck / Bulkhead)",
    optTjoint: "T型接头 (仅单面矫正)",
    optFlange: "翼缘折弯矫正 (T-Bar · H-Beam Flange)",
    optTbar: "T型材 (组合纵骨 / T-Bar)",
    optHbeam: "H型钢 / 工字钢 (H-Beam)",
    optTubular: "管状封闭截面 (Monopile)",
    optBox: "箱型梁 (Box Girder)",
    optClamped: "强制约束状态 (Strongback)",

    secDimTitle: "构件尺寸与初始变形",
    secDimBadge: "单位: mm",
    lblDimL: "总长度 (L)",
    lblMemberWidth: "构件宽度 (B)",
    lblDimLFlange: "翼缘宽度 (Bf)",
    lblDimLPanel: "加强筋间距 (s)",
    lblDimD: "焊缝位置 (D)",
    lblWeldCenter: "居中",
    lblDimInit: "初始下挠 (δ₀)",
    lblWeldSide: "焊缝位置面 (变形方向)",
    optWeldTop: "上面焊接 (Top / 加强筋侧 → 中部下挠)",
    optWeldBottom: "下面焊接 (Bottom / 背面 → 中部上拱)",
    lblLeverArm: "中性轴至加热面距离 e (mm)",
    hintLeverArm: "梁/封闭截面必填。矫正量 ∝ 1/e",
    lblHeatLength: "线状加热长度 (mm, 可选)",
    lblCustomAllowable: "允许变形限值 (mm, 可选)",
    lblToleranceStd: "允许变形标准",
    optTolEnC2: "EN 1090-2 Class 2 (精密 · L/1000 · Bf/150)",
    optTolEnC1: "EN 1090-2 Class 1 (常规 · L/1000 · Bf/100)",
    optTolAws: "AWS D1.1 Cl. 7.22 / 5.22 (直线度 · s/150)",
    optTolIacs: "IACS Rec. 47 (造船 · 加筋板 4 mm)",
    optTolCustom: "自定义输入 (Project / Spec)",
    placeholderBeamH: "截面高度 H (mm)",
    btnApplyHalfH: "应用 H/2",
    errInvalid: "请输入有效数值",
    errMin: "必须不小于 {min}",

    secHeatTitle: "加热与冷却条件",
    secHeatBadge: "AWS D1.1 · DNV",
    lblSteelGrade: "钢种 (温度上限标准)",
    optSteelCarbon: "普通碳钢 (≤ 650°C · AWS D1.1)",
    optSteelTmcp: "TMCP 船海钢 (≤ 600°C · DNV)",
    optSteelQt: "Q&T 高强钢 (≤ 590°C · AWS D1.1)",
    optSteelDuplex: "双相 / 超级双相不锈钢",
    lblHeatPattern: "加热模式 (Heating Pattern)",
    optHeatLine: "线状加热 (Line Heating · 角变形)",
    optHeatVee: "楔形加热 (Vee Heating · 弯曲/型钢)",
    optHeatSpot: "点状加热 (Spot Heating · 局部凹凸)",
    lblVeeDepth: "楔形深度 (d_vee)",
    lblRestraint: "约束系数 (c)",
    lblTemp: "目标温度 (°C)",
    lblWidth: "加热宽度 (W, mm)",
    lblWidthVee: "楔形底宽 (W, mm)",
    lblWidthSpot: "点状直径 (ØW, mm)",
    lblCooling: "冷却方式",
    optAir: "空冷 (Normal Air Cooling)",
    optWater: "水冷 (降至 315°C 以下喷水)",
    optTrailing: "随动水冷 (Trailing Water)",
    lblSpeed: "移动速度 (mm/min)",
    lblDelay: "冷却延迟 (分)",
    hintTrailingNoMult: "※ 仅作记录参考：第1级(保守)固定冷却倍数为 ×1.0，第2级(×1.30)与第3级(×1.40)反映现场冷却倍数。",

    secSketchTitle: "矫正变形可视化草图",
    secSketchBadge: "实时示意图",
    secResultTitle: "实时预测结果",
    secResultBadge: "热弹塑性分析",

    safeTemp: "✔️ 温度符合规范 (AWS 标准 ≤ 650°C)",
    warnTemp: "⚠️ [警告] 超过最高允许温度(650°C)！存在脆化风险。",
    warnTempOverLimit: "目标温度超过钢种上限 ({limit}°C)",
    warnBlueHeat: "处于蓝脆区间且加热效果较低，请重新核定目标温度",
    warnTrailingWater315: "随动水冷可能与 315°C 以下水冷原则冲突，请确认适用规范",
    warnWaterCool315: "请待钢材冷却至 315°C 以下后再施水",
    warnOverCorrection: "预计残余变形超出 ±允许值范围（过矫正）",
    warnStepTooCoarse: "单次矫正量超过允许值的 2 倍，请调整加热宽度、温度或约束系数",
    warnCyclesExceed: "推荐加热次数过多，请重新评估矫正方案",
    warnNoEffect: "当前输入无法产生矫正效果（请检查约束系数与加热宽度）",
    warnCClamped: "约束系数已限制在 0~1 范围内",
    warnDClamped: "焊缝位置已限制在 0~L 范围内",
    warnRotationExceed: "单次转角超过允许限值",
    noteColorGuide: "仅供参考：请使用测温笔或红外测温仪确认温度",
    distPassFmt: "✔️ 合格 (初始变形 {init} mm ≤ 允许 {allow} mm) — 无需加热矫正",
    distFailFmt: "⚠️ 超标 (初始变形 {init} mm > 允许 {allow} mm) — 需要加热矫正",
    distFailDuplexFmt: "⚠️ 超标 (初始变形 {init} mm > 允许 {allow} mm) — 机械矫直优先 (仅允许经审批的受限热矫直)",
    distPassBasisFmt: "依据: {std} 允许值 {expr} = {allow} mm (余量 +{margin} mm)",
    distFailBasisFmt: "依据: {std} 允许值 {expr} = {allow} mm (超出 {margin} mm)",
    resShrink: "线收缩量 (ΔL)",
    resSingle: "单面加热垂直矫正量 (Δδ)",
    resSingleVee: "单次楔形直线度矫正量 (Δδ)",
    resSingleSpot: "单点平面度矫正量 (Δδ)",
    resBoth: "焊趾双侧加热垂直矫正量 (Δδ)",
    cycleRec: "推荐加热次数",
    cycleUnit: "次",
    cycleRecSpot: "推荐点状数量",
    cycleRecVee: "推荐楔形加热次数 (循环)",
    spotUnit: "点",
    spotLayoutFmt: "(约 {rows}排 × {cols}点)",
    remain: "完成后预计残余下挠",
    lblLastPassW: "末道次推荐加热宽度 (零残余目标)",
    warnOver: "🔥 [注意] 预计将发生反向变形。<br>请减小加热宽度(W)或采用单面加热进行微调。",
    noteTjoint: "※ T型接头结构仅适用背面单侧加热。",
    noteFlange: "※ 翼缘折弯矫正仅适用腹板背面翼缘外侧中心线的单面直线加热。",
    noteVeeSpot: "※ 楔形与点状加热按单道次(1次)矫正量(Δδ)计算。",
    veeInfoFmt: "※ 楔形加热(直线度矫正): 深度 {depth} mm · 顶角 {deg}° (推荐 15°~60°)",
    fhwaVeeRefFmt: "FHWA-IF-99-004 参考: φ_b ≈ {mrad} mrad · Δδ ≈ {dv} mm",
    spotInfoFmt: "※ 点状加热(平面度矫正): 直径 Ø{dia} mm · 推荐交错间距 ≈ {pitch} mm",

    cvsWeld: "焊缝",
    cvsDist: "位置",
    cvsLen: "长度",
    cvsInit: "初始",
    cvsRemain: "残余",
    cvsFlangeWidth: "翼缘宽度 (Bf)",
    cvsHeatLine: "直线加热 (Line Heating)",
    cvsVeeZone: "V形加热",
    cvsTopView: "平面图 (点状阵列)",
    cvsSideView: "截面图 (平面度恢复)",
    cvsSpotPitch: "间距",

    btnSaveRecord: "💾 保存结果",
    btnLoadLast: "📂 加载上次",
    btnShareQr: "📲 QR 分享",
    hintShareQr: "通过二维码/链接分享当前输入条件 (PRO 专属)",
    qrShareModalTitle: "📲 二维码与链接分享",
    qrShareModalHint: "对方扫码或打开链接即可完整恢复当前输入条件与 3D 视图。<br>※ 数据不存储在服务器，接收设备同样需要激活 Pro。",
    btnCopyShareUrl: "📋 复制链接",
    btnDownloadQrPng: "💾 保存二维码图片",
    btnNativeShare: "📤 立即分享",
    alertShareUrlCopied: "✅ 分享链接已复制。",
    proSampleQrShareTitle: "🔒 实时二维码分享 (PRO 专属)",
    proSampleQrShareDesc: "打印前通过二维码、链接或 PNG 图片分享当前输入条件为 PRO 专属功能。<br>上方为示例预览。",
    btnPrintA4: "🖨️ 打印作业单",
    btnExportCSV: "📊 导出 CSV",
    btnExportJSON: "📤 JSON 备份",
    btnImportJSON: "📥 JSON 恢复",
    btnClearAll: "🗑 全部删除",

    recordsTitle: "已保存的计算历史",
    colTime: "保存时间",
    colProject: "项目 / 构件",
    colStruct: "结构",
    colThick: "板厚(t)",
    colTemp: "温度(°C)",
    colWidth: "宽度(W)",
    colDeltaL: "收缩量(ΔL)",
    colCycles: "推荐次数",
    colAction: "管理",
    btnApply: "加载",
    btnDelete: "删除",
    noSaved: "暂无已保存的计算历史。",

    alertSave: "计算结果已保存。",
    alertLoad: "已加载上次保存的数据。",
    alertNoData: "暂无已保存的数据。",
    confirmClearAll: "确定要删除所有已保存的历史记录吗？",
    alertImportOk: "备份数据已恢复。",
    alertImportErr: "无效的 JSON 备份文件。",
    placeholderTargetCorr: "目标单次矫正量 (mm)",
    btnSolveWidth: "反算 W",
    btnApplyRecWidth: "应用推荐 W ({w}mm)",
    alertSolveWidthErr: "当前条件下无法反算加热宽度，请检查输入。",
    placeholderSearchRec: "搜索项目 / 分段 / 结构...",
    printQcTitle: "5. 作业前后 QC 检查",
    printQcTemp: "测温确认 (测温笔 / IR)",
    printQcCool: "315°C 以下冷却后喷水",
    printQcNdt: "矫正后 VT · MT/PT 检查",
    alertFreeSaveLimit: "免费版最多可保存 {max} 条记录。升级到 Pro 版可保存 300 条。",
    settings_title: "HSC Pro 许可证 · 版本对比与激活",
    settings_banner_title: "HSC Pro 许可证激活",
    settings_banner_desc: "解锁全部结构形式、标准型钢预设、3D 视图、A4 作业单及 QR 二维码和最多 300 条记录保存。",
    settings_dev_id_lbl: "设备唯一编号 (Device ID)",
    btn_copy_dev_id: "📋 复制编号",
    settings_dev_id_note: "激活码将绑定到您的设备编号 ({dev})。",
    settings_compare_title: "📌 Free 与 Pro 功能对比",
    settings_compare_free: "Free: 自由端钢板 · 翼缘折弯 · 低/中约束 · 直线加热 · 空冷 · 2D · 保存5条",
    settings_compare_pro: "Pro: 全部形式 · 标准型钢预设 · 高约束 · 楔形/点 · 水冷/随动 · 3D · A4打印 · QR · 徽标 · 300条",
    pwaInstallGuideText: "📱 在浏览器菜单（⋮ 或分享按钮）中选择<b>添加到主屏幕</b>，即可离线像应用一样使用。",
    proBadgeOnly: "PRO 专属 · 示例",
    btnUpgradePro: "激活 Pro",
    proSampleHighMsg: "高约束(High Restraint)为 PRO 专属功能，当前显示示例值（t=20, L=2000, δ₀=10 mm）预览。",
    proSampleStructMsg: "该结构形式为 PRO 专属功能，当前显示示例值（t=20, L=2000, δ₀=10 mm）预览。",
    proSample3dMsg: "3D 视图为 PRO 专属功能，当前显示示例构件（H-Beam）预览。",
    proSamplePrintTitle: "🔒 A4 作业单打印与 QR 二维码 (PRO 专属)",
    proSamplePrintDesc: "基于实际输入值的 A4 作业单打印/PDF 导出以及现场扫码 QR 二维码生成与恢复为 PRO 专属功能。<br>上方为示例预览。",
    proSampleBrandTitle: "🔒 公司名/徽标设置 (PRO 专属)",
    proSampleBrandDesc: "自定义报告页眉中的公司名称与徽标为 PRO 专属功能。<br>上方为示例预览。",
    proSampleCalcDesc: "所选功能为 PRO 专属。免费版仅提供以上示例值预览，激活 Pro 后可使用实际输入值无限计算。",
    btnExpand: "▼ 展开",
    btnCollapse: "▲ 收起",
    lblBeamPreset: "标准型钢预设 (KS · JIS · ASTM)",
    optBeamPresetNone: "-- 选择标准型钢（自动填入 tf · tw · B · e）--",
    hintBeamPreset: "※ PRO 专属：选择标准型钢后自动填入翼缘(tf)、腹板(tw)、宽度(B)及中性轴距离(e)。<br>免费版仅提供规格尺寸与示例计算预览。",
    hintCalcMode: "第1级为正式报检基准（冷却 ×1.0），<br>第2、3级反映现场经验与水冷倍数。",
    hintPrintQr: "打印 A4 作业单并嵌入现场条件/3D 恢复用 QR 二维码（PRO 专属）",
    proSampleQrMsg: "A4 作业单 QR 二维码扫码恢复条件为 PRO 专属功能。<br>激活 Pro 后扫码即可自动恢复输入条件与 3D 视图。",
    proSampleBeamPresetDesc: "KS/JIS/ASTM 标准型钢（H-Beam · T-Bar）自动填入为 PRO 专属功能，免费版仅提供规格尺寸与示例计算预览。",
    lblPrintQrHint: "QR · 条件/3D",
    step1_title: "第1步：通过电子邮件即时申请激活码",
    step1_my_dev: "设备编号",
    step1_applicant_name: "申请人姓名",
    ph_applicant_name: "张三",
    step1_email_label: "电子邮箱",
    ph_email: "name@example.com",
    step1_btn_get: "获取激活码",
    step1_guide: "输入姓名与邮箱后，将发送对应设备编号的激活码。",
    step1_spam_notice: "※ 若未收到邮件，请检查垃圾邮件箱。",
    step2_title: "第2步：支持与咨询",
    step2_kakaopay: "💛 KakaoPay",
    step2_buymeacoffee: "☕ Buy Me a Coffee",
    step2_inquiry: "许可证咨询",
    step2_kakao_chat: "KakaoTalk 客服",
    step3_title: "第3步：输入激活码并启用 Pro",
    step3_desc: "输入收到的激活码并点击启用按钮。",
    btn_activate_pro: "🔓 启用 Pro",
    btn_close_x: "关闭",
    err_name_required: "请输入申请人姓名。",
    err_email_invalid: "请输入有效的电子邮箱。",
    status_sending: "发送中...",
    status_processing_title: "正在处理激活码请求",
    status_sending_mail: "正在向 {email} 发送激活码。",
    err_sheet_log_failed: "无法连接许可服务器，请稍后再试。",
    btn_resend: "重新发送",
    status_sent_title: "已发送至 {email}",
    status_sent_line1: "激活码：<b>{code}</b>",
    status_sent_line2: "已自动填入下方第3步，请点击 [启用 Pro]。",
    status_sent_spam: "若未收到请检查垃圾邮件箱。",
    alert_dev_id_copied: "已复制设备编号 ({dev})。",
    alert_kakao_copied: "已复制设备编号 ({dev})，正在打开 KakaoTalk。",
    msg_kakao_user_prefix: "申请人: {name}",
    msg_kakao_copy_template: "[HSC Pro] {user} / 设备编号: {dev}",
    err_reg_name_req: "请输入姓名。(设备: {dev})",
    err_reg_code_fmt: "激活码格式不正确。(例: HEAT-{dev}-XXXXX-XXXXX)",
    msg_pro_verified: "✅ {holder}Pro 激活成功！(设备: {dev})",
    err_pro_dev_mismatch: "此激活码属于其他设备 ({codeDev})。当前设备: {currentDev}",
    err_app_mismatch: "此激活码前缀 ({prefix}) 不适用于本应用。",
    err_pro_invalid: "激活码无效或已吊销。",
    err_pro_exception: "验证激活码时发生错误。",
    status_pro_active: "✅ Pro 已激活 · 设备: {dev} {holder}",
    status_free_mode: "ℹ️ 当前为 Free 免费版 · 设备: {dev}",
    btn_pwa_install_guide: "📱 安装 PWA 离线指南",
    btn_offline_bundle: "📦 离线包信息",
    msg_offline_bundle_guide: "安装 PWA 后可在离线环境下正常使用。",
    msg_offline_bundle_locked: "独立离线包需经服务器批准后提供。",
    msg_offline_bundle_working: "生成中...",
    msg_offline_bundle_done: "已完成。",
    lblCalcMode: "计算逻辑等级 (修正基准)",
    optCalcConservative: "第1级：保守 (规范安全基准 · 默认)",
    optCalcStandard: "第2级：标准 (常规现场经验)",
    optCalcAggressive: "第3级：积极 (熟练 · 集中加热)",
    warnCalcModeEmpirical: "当前启用现场经验修正模式。正式报检或提交船级社时请以第1级（保守）为准。",
    warnVeeExceedsWidth: "楔形深度 (d_vee) 超过构件宽度 (B)，请核对尺寸。",
    warnDuplexBanner: "⛔ [双相不锈钢] 严禁普通火焰加热！机械矫直优先 · 仅允许经审批的受限热矫直",
    warnDuplexFlameProhibited: "双相/超级双相不锈钢严禁像碳钢一样无控制火焰矫直。请优先采用机械矫直，仅在单独规程及业主/第三方批准后方可实施受限热矫直。",
    warnDuplexSigmaRisk: "σ(西格玛)/χ相析出高危区间(600~1,000°C)！冲击韧性与耐蚀性骤降，25Cr 超级双相钢尤为敏感。",
    warnDuplex475Risk: "475°C 脆化(α′析出)及碳/氮化物析出风险区间(300~600°C)！增加铁素体脆化与晶间腐蚀风险。",
    warnDuplexElasticNoEffect: "双相钢(2205·2507)在 300°C 以下仍具高屈服强度，基本处于弹性恢复区间，火焰矫直几乎无效。请采用机械矫直。",
    duplexCycleHeld: "暂缓（机械矫直优先）",
    duplexRemainHeld: "机械矫直后复测",
    duplexAdvisoryHtml: `<strong>⛔ 双相 / 超级双相不锈钢矫直守则（机械矫直优先）</strong><ul><li><b>冶金风险：</b>600~1,000°C σ·χ相析出、475°C α′脆化与碳/氮化物、局部加热导致铁素体/奥氏体相比例失衡、CAC-A/碳钢工具引起的增碳与铁污染。</li><li><b>矫直优先级：</b>预防（工装/反变形/平衡焊道/热输入控制）→ <b>第1位 机械矫直</b>（液压机/千斤顶/滚轮）→ <b>第2位 受限热矫直</b>（必须单独规程并经业主/第三方审批）。</li><li><b>现场与QA/QC：</b>IR/热电偶/测温笔监控局部温度与停留时间，仅用不锈钢专用刷/砂轮清洁；矫直后执行 PT/VT(必要时 UT)、尺寸复测、铁素体含量/ASTM A923/CVN 核查并归档 NCR 及热历史记录。</li></ul>`,
    printNoteBodyDuplex: "• <b>严禁无控制火焰加热：</b>双相/超级双相不锈钢存在 σ·χ 相析出(600~1,000°C)、475°C α′ 脆化、相比例失衡与铁污染风险。<br>• <b>优先级：</b>预防（工装/反变形/热输入控制）→ 第1位 机械矫直（液压机/千斤顶/滚轮）→ 第2位 经审批的受限热矫直。<br>• <b>过程控制：</b>使用 IR/热电偶/测温笔监控局部温度与停留时间；禁用 CAC-A 及普通铁系工具，前后使用不锈钢专用工具清洁。",
    printQcDuplexApproval: "规程及业主/第三方事前审批",
    printQcDuplexTemp: "局部温度·停留时间监控 (IR/TC)",
    printQcDuplexClean: "不锈钢专用清洁 · 防铁污染",
    printQcDuplexDim: "平整度·直线度·邻近焊缝复测",
    printQcDuplexNdt: "矫直后 PT/VT（必要时 UT）",
    printQcDuplexMeta: "铁素体·A923/CVN 审核及 NCR",
    btnView3D: "3D 视图",
    btnView2D: "2D 图纸",
    tag3DView: "3D 交互视图",
    hint3DDrag: "拖拽: 旋转 · 滚轮: 缩放",

    printTitle: "加热矫正作业计算单",
    printSubtitle: "Heat Straightening Work Sheet · AWS D1.1 / EN 1090-2",
    signOperator: "矫正作业人员",
    signPrepared: "编制",
    signReviewed: "审核",
    signApproved: "批准",
    printDate: "打印日期",
    printSpecs: "1. 构件规格与加热条件",
    printResults: "2. 力学计算与矫正预测结果",
    printSketch: "3. 矫正变形示意图",
    printNotes: "4. 现场安全规范 (AWS D1.1 / DNV)",
    printNoteBody: "• 碳钢最高目标温度 ≤ 650°C (1200°F)，TMCP ≤ 600°C，Q&T ≤ 590°C。<br>• 水雾、湿布或强制吹风仅允许在钢材冷却至 315°C (600°F) 以下后使用；随动水冷须事先确认适用规范。<br>• 允许变形限值按所选适用规范（EN 1090-2 · AWS D1.1 · IACS Rec. 47）执行。请遵循批准的工艺规程并在冷却后进行 VT/MT/PT 检查。",

    theorySummary: "📐 理论依据 · 力学计算逻辑及适用规范说明",
    theoryTitle: "加热矫正(Heat Straightening)力学原理与计算逻辑",
    theoryHtml: `
      <p>加热矫正利用热弹塑性镦粗原理：局部受热时，周围冷区钢材约束其热膨胀而产生<b>高温压缩塑性变形</b>，<br>随后在冷却过程中形成永久的<b>残余收缩(Residual Shrinkage)</b>。</p>
      <ul>
        <li><b>1. 线收缩量 (ΔL)</b>: <code>ΔL = c × α × ΔT × W</code><br>
        • <code>c</code> (约束系数, 0~1): 根据结构形式、厚度线性插值(10~15mm, 30~35mm)及现场适用基准约束条件(×1.00 / 1.20 / 1.45)推荐。<br>
        • <code>α = 1.2 × 10⁻⁵ /°C</code>，<code>ΔT = T_target - 20°C</code>，<code>W</code>: 加热宽度(mm)（点状加热采用经验系数 0.85/0.65）。</li>
        <li><b>2. 角变形与垂直矫正量 (Δδ)</b>: <code>θ = ΔL / e</code>，<code>Δδ = θ × [D(L - D) / L]</code><br>
        • 板材取 <code>e = t</code>；梁/封闭截面(<code>T-Bar · H-Beam · Box · Tubular</code>)须输入中性轴距离 <code>e ≥ t</code>；楔形加热取 <code>θ = ΔL / d_vee</code>。<br>
        • <code>T-Bar · H-Beam</code> 结合翼缘厚度(<code>tf</code>)与腹板厚度(<code>tw</code>)进行截面刚度修正(<code>webFactor</code>)，选择标准型钢时自动计算非对称 <code>T-Bar</code> 中性轴距离(<code>e</code>)。</li>
        <li><b>3. 冷却原则</b>: 1级保守模式不附加冷却放大系数（固定 ×1.0），2级标准（水冷 ×1.15 · 随动水冷 ×1.30）与 3级积极（水冷 ×1.20 · 随动水冷 ×1.40）模式则反映现场冷却倍数。仅允许在 <b>315°C (600°F)</b> 以下施水；随动水冷须事先确认适用标准。</li>
        <li><b>4. 规范允许值与测温</b>: 允许变形限值按所选国际规范（EN 1090-2 · AWS D1.1 · IACS Rec. 47）或项目规范核对。色温与蓝脆提示仅供参考，须用测温笔或红外测温仪确认。</li>
        <li><b>5. FHWA 文献参考 (FHWA-IF-99-004 · Avent &amp; Mukai)</b>: 楔形加热基准塑性转角为 <code>φ_b = 0.0147 × sin(ψ/3)</code>，顶推约束系数 <code>F_l = 0.6 + 2(M_j/M_p)</code>；楔形模式下同步显示参考对比值。</li>
        <li><b>6. 线状加热实验与火焰矫正依据 (DTU · KoreaScience · ArcelorMittal · Dillinger · AWS C4.4)</b>: 10~20mm 钢板实测单次角变形范围为 10mm <code>0.8°~2.5°</code>、15mm <code>0.4°~1.5°</code>、20mm <code>0.2°~0.9°</code>，结合 <code>θ = m·q_s/t²</code> 关系校准第2/3级现场模式（×2.8 / ×4.2）。</li>
      </ul>
    `,

    manualHtml: `
      <h4>📌 1. 安全与温度·冷却要求</h4>
      <ul>
        <li><b>最高温度限制:</b> 碳钢 ≤ <b>650°C</b>、TMCP ≤ <b>600°C</b>、Q&amp;T ≤ <b>590°C</b>（请按适用规范版本核对条款）。</li>
        <li><b>加速冷却限制 (315°C / 600°F):</b> 水雾、湿布、强制吹风仅允许在钢材冷却至 <b>315°C (600°F) 以下</b> 后使用。</li>
        <li><b>允许变形标准:</b> 可选国际规范 <b>EN 1090-2 Class 2（默认）</b>、Class 1、AWS D1.1、IACS Rec. 47 或自定义输入进行判定。</li>
        <li><b>工艺与检测:</b> 遵循批准的工艺规程，使用测温笔或红外测温仪测温，矫正后建议进行 VT 及 MT/PT 检查。</li>
      </ul>
      <h4>📌 2. 计算公式</h4>
      <ul>
        <li><b>线收缩量 (ΔL):</b> <code>ΔL = c × α × ΔT × W</code>（c 限制在 0~1，约束条件倍数为现场适用基准）</li>
        <li><b>垂直矫正量 (Δδ):</b> <code>Δδ = (ΔL / e) × [D(L-D) / L]</code>（板材 <code>e = t</code>，梁/封闭截面 <code>e = leverArm</code>，楔形 <code>d_vee</code>）</li>
        <li><b>截面刚度修正 (tf · tw):</b> <code>T-Bar · H-Beam</code> 反映翼缘厚度(<code>tf</code>)与腹板厚度(<code>tw</code>)进行刚度修正。</li>
        <li><b>过矫正判定:</b> 当预计残余变形超出 <code>±允许值</code> 范围时发出警告。</li>
      </ul>
      <h4>📌 3. 三级计算逻辑与冷却倍数</h4>
      <ul>
        <li><b>三级计算模式:</b> 支持正式提交用 <b>1级保守 (×1.0 · 冷却 ×1.0)</b>，以及基于实测文献的 <b>2级标准 (×2.8)</b> 与 <b>3级积极 (×4.2)</b> 现场校准模式。</li>
        <li><b>水冷:</b> 仅在 <b>315°C (600°F) 以下</b> 使用；1级 ×1.0、2级 ×1.15、3级 ×1.20。</li>
        <li><b>随动水冷:</b> 可能与 315°C 以下水冷原则冲突，使用前请确认适用规范与工艺评定（1级 ×1.0、2级 ×1.30、3级 ×1.40）。</li>
      </ul>
      <h4>📌 4. 标准型钢预设 (PRO) 与翼缘折弯矫正</h4>
      <ul>
        <li><b>KS · JIS · ASTM 标准型钢预设 (PRO):</b> 内置 24 种 H-Beam · W-Shape · T-Bar 规格，选择后自动填入 <code>tf · tw · B · e</code>，并自动计算非对称 T-Bar 中性轴距离。</li>
        <li><b>手动输入型钢:</b> 直接输入翼缘厚度 (<code>tf</code>)、腹板厚度 (<code>tw</code>) 及中性轴距离 (<code>e</code>)，即可结合截面刚度与力臂计算矫正量。</li>
        <li><b>翼缘折弯矫正:</b> 沿腹板背面的<b>翼缘外表面中心线</b>进行单面纵向直线加热；选择<b>翼缘折弯矫正</b>后输入 <code>L = Bf</code>、<code>D = Bf / 2</code>、<code>t = tf</code>。</li>
      </ul>
      <h4>📌 5. 交互式 3D 视图 · A4 作业单与 QR 二维码 (PRO)</h4>
      <ul>
        <li><b>3D 视图与 A4 打印:</b> 可随时在 3D 旋转缩放复位与 2D 尺寸图之间切换，A4 作业单打印时将自动切换为 2D 图纸输出。</li>
        <li><b>A4 作业单 QR 二维码 (PRO):</b> 打印页右上角自动嵌入离线 QR 二维码。<br>现场扫码即可恢复打印时的输入条件与 3D 视图（免费版显示示例 QR 与 Pro 提示）。</li>
        <li><b>实时 QR 分享 (PRO):</b> 点击底部 <b>[QR 分享]</b> 按钮即可在打印前生成 QR 弹窗，支持复制链接、保存 PNG 图片与手机直接分享。</li>
        <li><b>历史记录管理:</b> 可通过历史记录旁的<b>展开/收起</b>按钮控制列表显示，并支持搜索与 CSV/JSON 备份恢复。</li>
      </ul>
      <h4>📌 6. Free / Pro 功能对比</h4>
      <ul>
        <li><b>Free:</b> 自由端钢板 · 翼缘折弯、低/中约束、直线加热、空冷、2D 草图、最多保存 5 条（Pro 功能提供示例预览）。</li>
        <li><b>Pro:</b> 全部 9 种结构、双相/超级双相不锈钢控制与 QA/QC 检查表、KS/JIS/ASTM 标准型钢预设、高约束、楔形/点加热、水冷/随动水冷、交互式 3D 视图、A4 打印及 QR 二维码恢复、公司名/徽标设置、最多保存 300 条。</li>
      </ul>
      <h4>📌 7. 参考标准与文献 (References)</h4>
      <ul>
        <li><b>AWS D1.1 / D1.1M:</b> Structural Welding Code — Steel（按适用版本核对条款）</li>
        <li><b>Stewart, J. P.:</b> <i>Flame Straightening Technology</i>, LaSalle, QUE, 1981</li>
        <li><b>AWS C4.4 / C4.4M:</b> Recommended Practices for Heat Shaping and Straightening</li>
        <li><b>ArcelorMittal · Dillinger:</b> 钢结构火焰矫正技术指南 (<code>θ = m·q_s/t²</code>)</li>
        <li><b>DTU · KoreaScience:</b> 10~20mm 船用钢板线状加热角变形实测论文</li>
        <li><b>FHWA:</b> <i>Heat-Straightening Repairs of Damaged Steel Bridges</i></li>
        <li><b>EN 1090-2 / ASTM A6 / ISO 10721-2:</b> 钢结构制造公差与热加工指南</li>
      </ul>
      <h4>📌 8. 双相 / 超级双相不锈钢矫直指南</h4>
      <ul>
        <li><b>1) 冶金风险：</b>600~1,000°C <b>σ·χ相析出</b>（韧性与耐蚀性急降）、<b>475°C α′脆化</b>及碳/氮化物析出、<b>相比例失衡</b>（常规 PWHT 不适用）、CAC-A 及铁系工具导致的<b>碳/铁污染</b>。</li>
        <li><b>2) 推荐优先级：</b>预防（夹具/反变形/热输入控制）→ <b>第1位 机械矫直</b>（液压机/千斤顶/滚轮）→ <b>第2位 受限热矫直</b>（独立规程及业主/第三方审批，严格控温控时）+ 不锈钢专用工具前后清洁。</li>
        <li><b>3) 矫直后 QA/QC 核查：</b>尺寸与邻近变形复测、PT/VT（必要时 UT）、按规范评估铁素体含量/ASTM A923/CVN、保管 NCR/热历史/设备/审批记录。</li>
      </ul>
      <h4>📌 9. 版本历史</h4>
      <ul>
        <li><b>v1.3:</b> 新增双相/超级双相不锈钢选项（PRO 专享）、禁止火焰矫直及 σ/475°C/弹性警示与次数暂缓、机械矫直优先提示卡、A4 专用 6 项 QA/QC 检查表及手册指南。</li>
        <li><b>v1.2:</b> 新增 KS/JIS/ASTM 标准型钢(H-Beam·T-Bar)预设自动填入(PRO)、A4 作业单离线 QR 二维码及底部 [QR 分享] 实时链接/PNG/手机分享与 3D 恢复(PRO)、T-Bar·H-Beam 翼缘(tf)/腹板(tw)厚度修正及 3D 焊缝/加热效果升级、国际允许变形标准(默认 EN 1090-2 Class 2·AWS D1.1·IACS Rec. 47)与约束条件(现场适用基准)标注优化、第2/3级水冷及随动水冷现场倍数、历史记录展开/收起按钮以及 Free/Pro 功能分级与示例预览。</li>
        <li><b>v1.1:</b> 新增交互式 3D 视图（打印自动切换 2D 图纸）、三级现场校准模式、梁/封闭截面力臂 e 输入、焊嘴推荐加热宽度及输入验证警告。</li>
        <li><b>v1.0:</b> 应用 ISKorea 标准界面，支持14国语言、离线 PWA 及 A4 作业单打印。</li>
      </ul>
      <h4>📌 10. 法律声明 (Legal Notice)</h4>
      <ul>
        <li>1. 本程序的加热矫正计算逻辑基于 AWS D1.1、DNV、EN 1090-2、IACS Rec. 47 及 FHWA 等工程原理与文献设计，仅供现场参考。<br>实际施工须经批准的工艺规程、责任工程师审核、温度监测（测温笔/红外）及事后无损检测（VT·MT/PT）；对于直接套用计算结果所产生的后果，开发者不承担法律责任。</li>
        <li>2. 本程序 Free 版本仅限非商业性基础用途免费提供，PRO 功能通过无到期日许可证激活（在当前主版本及设备生命周期内提供）。<br>因云端或托管环境变更导致的在线服务持续义务予以免责。</li>
        <li>3. 严禁未经授权修改、复制、逆向工程（调试）或进行商业性二次分发。</li>
      </ul>
    `
  };
})(typeof window !== 'undefined' ? window : globalThis);
