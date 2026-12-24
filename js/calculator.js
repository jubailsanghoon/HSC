/**
 * HSC - Heat Straightening Mechanics Calculator
 * Pure calculation module (Browser & Node.js compatible)
 *
 * v1.1 fix-pack (review items P0-1 ~ P2-x). Encoding: UTF-8 (no BOM).
 * Changes vs v1.0 are marked with [FIX-xx] tags.
 */
(function (root) {
  'use strict';

  const ALPHA = 0.000012;       // 탄소강 선팽창계수 (/°C)
  const MAX_TEMP_LIMIT = 650;   // 기본 최대 허용 온도 (°C)
  const AMBIENT_TEMP = 20;      // 기준 상온 (°C)

  // 강종별 최대 허용 가열 온도 (AWS D1.1 가열 교정 조항 · 선급 기준). 조항 번호는 판본별 확인 필요
  const STEEL_GRADES = {
    carbon: { maxTemp: 650, alpha: 0.000012 },
    tmcp:   { maxTemp: 600, alpha: 0.000012 },
    qt:     { maxTemp: 590, alpha: 0.000012 },
    duplex: { maxTemp: 300, alpha: 0.000013, flameProhibited: true }
  };

  const RESTRAINT_MATRIX = {
    free:    { thin: 0.10, medium: 0.15, thick: 0.20 },
    panel:   { thin: 0.20, medium: 0.30, thick: 0.40 },
    tjoint:  { thin: 0.25, medium: 0.35, thick: 0.45 },
    flange:  { thin: 0.25, medium: 0.35, thick: 0.45 },
    tbar:    { thin: 0.28, medium: 0.38, thick: 0.48 },
    hbeam:   { thin: 0.30, medium: 0.40, thick: 0.50 },
    tubular: { thin: 0.35, medium: 0.45, thick: 0.55 },
    box:     { thin: 0.40, medium: 0.50, thick: 0.60 },
    clamped: { thin: 0.60, medium: 0.70, thick: 0.85 }
  };

  // 구속도 등급 보정 계수 (경험적 · 사내 기준). 규격 조항 근거 미확인 → 규격값으로 표기하지 말 것
  const RESTRAINT_LEVEL_MULTIPLIER = {
    low:    1.00,
    medium: 1.20,
    high:   1.45
  };

  // [FIX-01] 보 형상: 선상/점 가열 시 레버암 e(중립축~가열면 거리) 입력 필수
  const BEAM_TYPES = ['tbar', 'hbeam', 'box', 'tubular'];

  // [FIX-03] 입력 최소값 (UI min 속성과 일치)
  const INPUT_MIN = { totalLength: 100, thickness: 6, targetTemp: 100, heatWidth: 10 };

  // [FIX-05] 경고 임계값. null 은 "문헌값 확정 전 비활성" 을 의미
  const MAX_CYCLES_WARN = 10;               // 잠정값: 사내 기준으로 조정
  const MAX_ROTATION_PER_HEAT_RAD = null;   // TODO: FHWA-IF-08-999 등 문헌 확인 후 입력

  // [FIX-09] 점 가열 경험 상수 (출처 미확인 · 명명만 분리)
  const SPOT = { efficiency: 0.85, angleFactor: 0.65, pitchFactor: 2.5, minPitch: 25 };

  // 3단계 계산 로직 프리셋 (보수적 기본값은 v1.1 규격 안전 기준, 2·3단계는 선상가열 실측 논문 보정)
  const CALC_MODES = {
    conservative: { eff: 1.00, cool: { air: 1.00, water: 1.00, trailingWater: 1.00 } },
    standard:     { eff: 2.80, cool: { air: 1.00, water: 1.15, trailingWater: 1.30 } },
    aggressive:   { eff: 4.20, cool: { air: 1.00, water: 1.20, trailingWater: 1.40 } }
  };

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function num(v) {
    const n = typeof v === 'number' ? v : parseFloat(v);
    return Number.isFinite(n) ? n : NaN;
  }

  /**
   * [FIX-06] 두께 구간 경계 불연속 제거: 10→15mm, 30→35mm 구간을 선형 보간
   */
  function interpolateTier(row, t) {
    if (t <= 10) return row.thin;
    if (t < 15) return row.thin + (row.medium - row.thin) * (t - 10) / 5;
    if (t <= 30) return row.medium;
    if (t < 35) return row.medium + (row.thick - row.medium) * (t - 30) / 5;
    return row.thick;
  }

  /**
   * 구조물 형상, 판 두께(플랜지/웨브), 구속도 등급에 따른 구속도 계수(c) 추천값
   */
  function getRecommendedRestraint(structureType, thickness, restraintLevel, webThickness) {
    const t = parseFloat(thickness) || 6;
    const tw = parseFloat(webThickness);
    const tEff = ((structureType === 'tbar' || structureType === 'hbeam') && Number.isFinite(tw) && tw > 0)
      ? (t + tw) / 2
      : t;
    const row = RESTRAINT_MATRIX[structureType] || RESTRAINT_MATRIX.free;
    const levelMult = RESTRAINT_LEVEL_MULTIPLIER[restraintLevel] || 1.0;
    return Number(clamp(interpolateTier(row, tEff) * levelMult, 0.05, 0.95).toFixed(2));
  }

  /**
   * 허용 변형 한계(mm) — 국제 규격 프리셋(기본: EN 1090-2 Class 2) 및 직접 입력 지원
   */
  function getAllowableDetail(structureType, lengthMm, customAllowable, toleranceStandard) {
    const std = (toleranceStandard && toleranceStandard !== 'provisional') ? toleranceStandard : 'en1090_c2';
    if (std === 'custom') {
      const custom = num(customAllowable);
      if (Number.isFinite(custom) && custom > 0) {
        const limit = Number(custom.toFixed(2));
        return {
          limit,
          stdCode: 'Project / Spec',
          isProvisional: false,
          formulaExpr: `Spec = ${limit.toFixed(2)}`
        };
      }
    }
    const L = Math.max(1, parseFloat(lengthMm) || 2000);
    if (std === 'en1090_c1') {
      if (structureType === 'flange') {
        const ratioVal = L / 100;
        const limit = Number(Math.max(3.0, ratioVal).toFixed(2));
        return { limit, stdCode: 'EN 1090-2 (Class 1)', isProvisional: false, formulaExpr: `max(3.0, Bf/100 = ${ratioVal.toFixed(2)})` };
      }
      if (structureType === 'panel') {
        const ratioVal = L / 150;
        const limit = Number(Math.max(3.0, ratioVal).toFixed(2));
        return { limit, stdCode: 'EN 1090-2 (Class 1)', isProvisional: false, formulaExpr: `max(3.0, s/150 = ${ratioVal.toFixed(2)})` };
      }
      const ratioVal = L / 1000;
      const limit = Number(Math.max(5.0, ratioVal).toFixed(2));
      return { limit, stdCode: 'EN 1090-2 (Class 1)', isProvisional: false, formulaExpr: `max(5.0, L/1000 = ${ratioVal.toFixed(2)})` };
    }
    if (std === 'aws_d11') {
      if (structureType === 'flange') {
        const ratioVal = L / 100;
        const limit = Number(Math.max(2.0, ratioVal).toFixed(2));
        return { limit, stdCode: 'AWS D1.1 (Cl. 7.22 / 5.22)', isProvisional: false, formulaExpr: `max(2.0, Bf/100 = ${ratioVal.toFixed(2)})` };
      }
      if (structureType === 'panel') {
        const ratioVal = L / 150;
        const limit = Number(Math.max(3.0, ratioVal).toFixed(2));
        return { limit, stdCode: 'AWS D1.1 (Cl. 7.22 / 5.22)', isProvisional: false, formulaExpr: `max(3.0, s/150 = ${ratioVal.toFixed(2)})` };
      }
      const ratioVal = L / 1000;
      const limit = Number(Math.max(3.0, ratioVal).toFixed(2));
      return { limit, stdCode: 'AWS D1.1 (Cl. 7.22 / 5.22)', isProvisional: false, formulaExpr: `max(3.0, L/1000 = ${ratioVal.toFixed(2)})` };
    }
    if (std === 'iacs_47') {
      if (structureType === 'panel') {
        return { limit: 4.0, stdCode: 'IACS Rec. 47 (Table 6.10)', isProvisional: false, formulaExpr: 'Standard = 4.00 (Limit 8.00)' };
      }
      if (structureType === 'flange') {
        const ratioVal = L / 100;
        const limit = Number(Math.max(2.0, ratioVal).toFixed(2));
        return { limit, stdCode: 'IACS Rec. 47', isProvisional: false, formulaExpr: `max(2.0, Bf/100 = ${ratioVal.toFixed(2)})` };
      }
      const ratioVal = L / 1000;
      const limit = Number(Math.max(3.0, ratioVal).toFixed(2));
      return { limit, stdCode: 'IACS Rec. 47', isProvisional: false, formulaExpr: `max(3.0, L/1000 = ${ratioVal.toFixed(2)})` };
    }
    // 기본값: EN 1090-2 (Class 2)
    if (structureType === 'flange') {
      const ratioVal = L / 150;
      const limit = Number(Math.max(2.0, ratioVal).toFixed(2));
      return { limit, stdCode: 'EN 1090-2 (Class 2)', isProvisional: false, formulaExpr: `max(2.0, Bf/150 = ${ratioVal.toFixed(2)})` };
    }
    if (structureType === 'panel') {
      const ratioVal = L / 200;
      const limit = Number(Math.max(2.0, ratioVal).toFixed(2));
      return { limit, stdCode: 'EN 1090-2 (Class 2)', isProvisional: false, formulaExpr: `max(2.0, s/200 = ${ratioVal.toFixed(2)})` };
    }
    const ratioVal = L / 1000;
    const limit = Number(Math.max(3.0, ratioVal).toFixed(2));
    return { limit, stdCode: 'EN 1090-2 (Class 2)', isProvisional: false, formulaExpr: `max(3.0, L/1000 = ${ratioVal.toFixed(2)})` };
  }

  function getAllowableDistortion(structureType, lengthMm, customAllowable, toleranceStandard) {
    return getAllowableDetail(structureType, lengthMm, customAllowable, toleranceStandard).limit;
  }

  /**
   * [FIX-02] 냉각 계수: 기본(보수적) 모드는 항상 1.0. 현장 모드(standard/aggressive)에서는 단계별 배수 적용
   */
  function getCoolingMultiplier(coolingMethod, travelSpeed, delayTime, calcMode) {
    const mode = CALC_MODES[calcMode] ? calcMode : 'conservative';
    const coolMap = CALC_MODES[mode].cool;
    return coolMap[coolingMethod] !== undefined ? coolMap[coolingMethod] : 1.0;
  }

  /**
   * 목표 온도별 강재 발광 색상 가이드 (참고용 · 온도 판정은 크레용/IR 계측)
   */
  function getSteelHeatColor(targetTemp) {
    const T = parseFloat(targetTemp) || 0;
    if (T < 290) return { key: 'black', hex: '#475569', pct: Math.max(0, Math.min(25, (T / 290) * 25)) };
    if (T <= 380) return { key: 'blue', hex: '#2563eb', pct: 25 + ((T - 290) / 90) * 18 };
    if (T <= 520) return { key: 'faintRed', hex: '#7f1d1d', pct: 43 + ((T - 380) / 140) * 17 };
    if (T <= 600) return { key: 'darkRed', hex: '#b91c1c', pct: 60 + ((T - 520) / 80) * 15 };
    if (T <= 650) return { key: 'dullRed', hex: '#dc2626', pct: 75 + ((T - 600) / 50) * 12 };
    return { key: 'overheat', hex: '#f97316', pct: Math.min(100, 87 + ((T - 650) / 150) * 13) };
  }

  /** [FIX-07] 두께별 선상 가열 속도 범위 [lo, hi] (mm/min) */
  function getLineSpeedBounds(t) {
    if (t < 10) return [250, 350];
    if (t < 15) return [180, 250];
    if (t <= 25) return [120, 180];
    if (t <= 35) return [80, 120];
    return [50, 80];
  }

  /**
   * 판 두께·가열 패턴별 권장 토치 화구 기준 경험적 가열 폭(W, mm) 제안
   */
  function getRecommendedHeatWidth(thickness, heatingPattern) {
    const t = Math.max(1, parseFloat(thickness) || 15);
    if (heatingPattern === 'spot') {
      const rec = Math.round(clamp(t * 3, 25, 100) / 5) * 5;
      const min = Math.max(20, rec - 10);
      const max = Math.min(120, rec + 10);
      return { rec, min, max, range: `${min}~${max} mm` };
    }
    if (t < 10) return { rec: 30, min: 25, max: 40, range: '25~40 mm' };
    if (t < 20) return { rec: 50, min: 40, max: 60, range: '40~60 mm' };
    if (t < 35) return { rec: 75, min: 60, max: 90, range: '60~90 mm' };
    return { rec: 110, min: 90, max: 130, range: '90~130 mm' };
  }

  /**
   * 판 두께·냉각 방식·패턴 기반 권장 토치 화구 및 예상 작업 시간
   * [FIX-07] 권장 속도를 표시 범위 안으로 clamp, 선상 가열 길이 입력 시 시간 연동
   */
  function getTorchAndTimeEstimate(thickness, coolingMethod, recCycles, heatingPattern, heatLengthMm) {
    const t = Math.max(1, parseFloat(thickness) || 15);
    let tipSpec = 'Tip #4~#5 (Medium Rosebud)';
    if (t < 10) tipSpec = 'Tip #2~#3 (Small Rosebud)';
    else if (t >= 35) tipSpec = 'Tip #8~#10 (Heavy Multi-Flame)';
    else if (t >= 20) tipSpec = 'Tip #6~#8 (Large Rosebud)';
    const recW = getRecommendedHeatWidth(t, heatingPattern);

    const [lo, hi] = getLineSpeedBounds(t);
    const lineSpeedRange = `${lo}~${hi} mm/min`;
    const lineSpeedRec = Math.round(clamp(2400 / t, lo, hi));

    let heatMin = Math.max(2, Math.round((t * 0.25) + (heatingPattern === 'vee' ? 3 : 1)));
    let heatTimeBasis = 'heuristic';
    const len = num(heatLengthMm);
    if (heatingPattern === 'line' && Number.isFinite(len) && len > 0) {
      heatMin = Math.max(1, Math.ceil(len / lineSpeedRec));
      heatTimeBasis = 'length';
    }

    let coolMin = Math.max(8, Math.round(t * 0.8));
    if (coolingMethod === 'water') coolMin = Math.max(5, Math.round(t * 0.45));
    else if (coolingMethod === 'trailingWater') coolMin = Math.max(3, Math.round(t * 0.25));

    const cycleMin = heatMin + coolMin;
    const cycles = Math.max(0, parseInt(recCycles, 10) || 0);

    return {
      tipSpec,
      heatMin,
      coolMin,
      cycleMin,
      heatTimeBasis,
      totalEstMin: cycles > 0 ? cycleMin * cycles : 0,
      lineSpeedRange,
      lineSpeedRec,
      recWidthMm: recW.rec,
      recWidthRange: recW.range
    };
  }

  /**
   * 가열 교정 역학 계산
   * 반환: { valid:false, errors, warnings } 또는 { valid:true, ...결과, warnings }
   */
  function calculateStraightening(params) {
    const structureType = params.structureType || 'free';
    const heatingPattern = ['line', 'vee', 'spot'].includes(params.heatingPattern) ? params.heatingPattern : 'line';

    // ---------- [FIX-03] 입력 검증 (조용한 기본값 치환 금지) ----------
    const errors = [];
    const check = (field, min) => {
      const v = num(params[field]);
      if (!Number.isFinite(v)) { errors.push({ field, code: 'invalid' }); return NaN; }
      if (min !== undefined && v < min) { errors.push({ field, code: 'min', min }); return v; }
      return v;
    };
    const L = check('totalLength', INPUT_MIN.totalLength);
    const t = check('thickness', INPUT_MIN.thickness);
    const T_target = check('targetTemp', INPUT_MIN.targetTemp);
    const W_heat = check('heatWidth', INPUT_MIN.heatWidth);
    const cRaw = check('restraintFactor', 0);
    const initDistortion = check('currentDistortion', 0);
    const Draw = check('weldPosition');

    let veeDepth = 150;
    if (heatingPattern === 'vee') {
      const vd = check('veeDepth', 20);
      if (Number.isFinite(vd)) veeDepth = vd;
    }

    // T-Bar / H-Beam 플랜지-웨브 두께 (webThickness 미전달 시 기존 호환성을 위해 t와 동일 처리)
    const isFlangeWebBeam = (structureType === 'tbar' || structureType === 'hbeam');
    let webThickness = Number.isFinite(t) ? t : NaN;
    if (isFlangeWebBeam && params.webThickness !== undefined && params.webThickness !== null && params.webThickness !== '') {
      const tw = num(params.webThickness);
      if (!Number.isFinite(tw)) errors.push({ field: 'webThickness', code: 'invalid' });
      else if (tw < 4) errors.push({ field: 'webThickness', code: 'min', min: 4 });
      else webThickness = tw;
    }

    // [FIX-01] 보 형상 레버암
    let leverArm = Number.isFinite(t) ? t : NaN;
    if (BEAM_TYPES.includes(structureType) && heatingPattern !== 'vee') {
      const e = num(params.leverArm);
      if (!Number.isFinite(e)) errors.push({ field: 'leverArm', code: 'invalid' });
      else if (Number.isFinite(t) && e < t) errors.push({ field: 'leverArm', code: 'min', min: t });
      else leverArm = e;
    }

    const toleranceStandard = ['en1090_c2', 'en1090_c1', 'aws_d11', 'iacs_47', 'custom'].includes(params.toleranceStandard)
      ? params.toleranceStandard
      : 'en1090_c2';
    if (toleranceStandard === 'custom') {
      check('customAllowable', 0.5);
    }

    if (errors.length) return { valid: false, errors, warnings: [] };

    const warnings = [];
    const warn = (code, level) => warnings.push({ code, level: level || 'warn' });

    let D = Draw;
    if (D < 0) { D = 0; warn('D_CLAMPED'); }
    if (D > L) { D = L; warn('D_CLAMPED'); }

    // [FIX-04] c 상한: 자유 열팽창량을 넘는 수축은 물리적으로 불가
    const c = clamp(cRaw, 0, 1);
    if (c !== cRaw) warn('C_CLAMPED');

    const coolMethod = params.coolingMethod || 'air';
    const calcMode = CALC_MODES[params.calcMode] ? params.calcMode : 'conservative';
    const modeSpec = CALC_MODES[calcMode];
    const restraintLevel = ['low', 'medium', 'high'].includes(params.restraintLevel) ? params.restraintLevel : 'low';
    const weldSide = params.weldSide === 'bottom' ? 'bottom' : 'top';
    const steelGrade = STEEL_GRADES[params.steelGrade] ? params.steelGrade : 'carbon';
    const gradeSpec = STEEL_GRADES[steelGrade];
    const maxTempLimit = gradeSpec.maxTemp;
    const alpha = gradeSpec.alpha;
    const isDuplex = Boolean(gradeSpec.flameProhibited);
    const travelSpeed = parseFloat(params.travelSpeed);
    const delayTime = parseFloat(params.delayTime);

    const isTempSafe = T_target <= maxTempLimit;
    const isBlueHeatRange = T_target >= 290 && T_target <= 380;
    const deltaT = Math.max(0, T_target - AMBIENT_TEMP);
    const coolMult = getCoolingMultiplier(coolMethod, travelSpeed, delayTime, calcMode);

    if (isDuplex) {
      warn('DUPLEX_FLAME_PROHIBITED');
      if (T_target >= 600) warn('DUPLEX_SIGMA_RISK');
      else if (T_target > 300) warn('DUPLEX_475_RISK');
      else warn('DUPLEX_ELASTIC_NO_EFFECT');
    }
    if (!isTempSafe) warn('TEMP_OVER_LIMIT');
    if (isBlueHeatRange && !isDuplex) warn('BLUE_HEAT_RANGE');
    if (coolMethod === 'trailingWater') warn('TRAILING_WATER_315');
    else if (coolMethod === 'water') warn('WATER_COOL_315', 'info');
    if (calcMode !== 'conservative') warn('CALC_MODE_EMPIRICAL', 'info');

    // 1) 기본 선형 수축량
    const deltaLBase = Math.max(0, c * alpha * deltaT * W_heat * coolMult * modeSpec.eff);
    const deltaL = heatingPattern === 'spot' ? deltaLBase * SPOT.efficiency : deltaLBase;

    // 2) 패턴별 각변형률 (θ, rad) — T-Bar/H-Beam 웨브 두께(tw) 대비 플랜지 두께(tf=t) 강성·열저항 보정
    const webFactor = (isFlangeWebBeam && Number.isFinite(t) && t > 0 && Number.isFinite(webThickness) && webThickness > 0)
      ? clamp(1 / (0.85 + 0.15 * (webThickness / t)), 0.75, 1.20)
      : 1.0;
    let angularDistortionRad = 0;
    let veeAngleDeg = 0;
    let spotPitchMm = 0;
    if (heatingPattern === 'vee') {
      angularDistortionRad = (deltaL / veeDepth) * webFactor;
      veeAngleDeg = Number((2 * Math.atan((W_heat / 2) / veeDepth) * (180 / Math.PI)).toFixed(1));
    } else if (heatingPattern === 'spot') {
      angularDistortionRad = (deltaL / leverArm) * SPOT.angleFactor * webFactor;
      spotPitchMm = Math.round(Math.max(SPOT.minPitch, W_heat * SPOT.pitchFactor));
    } else {
      angularDistortionRad = (deltaL / leverArm) * webFactor;
    }
    if (MAX_ROTATION_PER_HEAT_RAD !== null && angularDistortionRad > MAX_ROTATION_PER_HEAT_RAD) {
      warn('ROTATION_EXCEED');
    }
    const geomFactor = (D * (L - D)) / L;

    // 3) 1회 수직 교정량
    const deltaVertical = angularDistortionRad * geomFactor;

    // FHWA-IF-99-004 (Avent & Mukai) 쐐기 가열 기본 회전각 참고 비교값: φ_b = 0.0147 * sin(ψ/3)
    let fhwaVeeRef = null;
    if (heatingPattern === 'vee' && veeAngleDeg > 0) {
      const phiRad = 0.0147 * Math.sin(((veeAngleDeg / 3) * Math.PI) / 180);
      fhwaVeeRef = {
        phiRad,
        phiMrad: Number((phiRad * 1000).toFixed(2)),
        deltaV: Number((phiRad * geomFactor).toFixed(3))
      };
    }

    const isTjoint = structureType === 'tjoint';
    const isSingleSide = isTjoint || structureType === 'flange' || heatingPattern !== 'line';
    const applyVertical = isSingleSide ? deltaVertical : deltaVertical * 2;

    const allowDetail = getAllowableDetail(structureType, L, params.customAllowable, toleranceStandard);
    const allowableDistortion = allowDetail.limit;
    const isDistortionPass = initDistortion <= allowableDistortion;
    const distortionMargin = Number((allowableDistortion - initDistortion).toFixed(2));

    // 4) 횟수 · 잔류 처짐
    let recCycles = 0;
    let remainDistortion = initDistortion;
    let isOverCorrection = false;
    let isStepTooCoarse = false;
    let lastPassWidthMm = null;

    if (!isDistortionPass) {
      if (applyVertical > 0) {
        const excess = initDistortion - allowableDistortion;
        recCycles = Math.max(1, Math.ceil(excess / applyVertical));
        remainDistortion = initDistortion - recCycles * applyVertical;
        // 마지막 패스 후 역변형(<0) 시 잔류 0mm 목표 권장 가열폭 역산
        if (remainDistortion < 0 && recCycles >= 1) {
          const prevRemain = initDistortion - (recCycles - 1) * applyVertical;
          if (prevRemain > 0) {
            lastPassWidthMm = Number(Math.max(1, W_heat * (prevRemain / applyVertical)).toFixed(1));
          }
        }
        // [FIX-05] 과교정은 허용 대역(±허용치) 이탈 기준
        isOverCorrection = remainDistortion < -allowableDistortion;
        isStepTooCoarse = applyVertical > 2 * allowableDistortion;
        if (isOverCorrection) warn('OVER_CORRECTION');
        if (isStepTooCoarse) warn('STEP_TOO_COARSE');
        if (recCycles > MAX_CYCLES_WARN) warn('CYCLES_EXCEED');
      } else {
        warn('NO_EFFECT');
      }
    }

    const memberWidthRaw = num(params.memberWidth);
    const memberWidth = (Number.isFinite(memberWidthRaw) && memberWidthRaw > 0) ? memberWidthRaw : null;
    if (heatingPattern === 'vee' && memberWidth !== null && veeDepth > memberWidth) {
      warn('VEE_EXCEEDS_WIDTH');
    }

    const heatColor = getSteelHeatColor(T_target);
    const effHeatLen = (params.heatLengthMm !== undefined && params.heatLengthMm !== null && String(params.heatLengthMm).trim() !== '')
      ? params.heatLengthMm
      : (heatingPattern === 'line' && memberWidth !== null ? memberWidth : undefined);
    const workEst = getTorchAndTimeEstimate(t, coolMethod, recCycles, heatingPattern, effHeatLen);

    let spotLayout = null;
    if (heatingPattern === 'spot') {
      const totalSpots = recCycles;
      const maxPerRow = Math.max(1, Math.floor(Math.max(0, L - W_heat) / Math.max(1, spotPitchMm)) + 1);
      const spotsPerRow = totalSpots > 0 ? Math.min(totalSpots, maxPerRow) : 0;
      const rows = totalSpots > 0 ? Math.max(1, Math.ceil(totalSpots / spotsPerRow)) : 0;
      spotLayout = { totalSpots, rows, spotsPerRow, pitchMm: spotPitchMm };
    }

    return {
      valid: true,
      warnings,
      L, D, memberWidth, initDistortion, allowableDistortion, toleranceStandard,
      distortionStdCode: allowDetail.stdCode,
      distortionIsProvisional: allowDetail.isProvisional === true,
      distortionFormulaExpr: allowDetail.formulaExpr,
      distortionMargin, isDistortionPass,
      t, webThickness, webFactor, T_target, W_heat, c, coolMethod, calcMode, structureType, restraintLevel,
      weldSide, steelGrade, isDuplex, isThermalCalcHeld: isDuplex, heatingPattern,
      veeDepth, veeAngleDeg, spotPitchMm, spotLayout, fhwaVeeRef,
      leverArm,
      deltaT, coolMult, angularDistortionRad, geomFactor,
      isTempSafe, isBlueHeatRange, maxTempLimit,
      heatColor, workEst,
      deltaL, deltaVertical, applyVertical,
      isTjoint, isSingleSide,
      recCycles, remainDistortion, isOverCorrection, isStepTooCoarse, lastPassWidthMm
    };
  }

  /**
   * 목표 1회 교정량(mm)을 얻기 위한 권장 가열폭 W(mm) 역산
   */
  function solveHeatWidthForTarget(params, targetCorrectionMm) {
    const target = num(targetCorrectionMm);
    if (!Number.isFinite(target) || target <= 0) return null;
    const probe = calculateStraightening(Object.assign({}, params, { heatWidth: 50 }));
    if (!probe || !probe.valid || probe.applyVertical <= 0) return null;
    const w = 50 * (target / probe.applyVertical);
    if (!Number.isFinite(w) || w <= 0) return null;
    return Number(Math.max(INPUT_MIN.heatWidth, w).toFixed(1));
  }

  const HSCCalculator = {
    ALPHA,
    MAX_TEMP_LIMIT,
    AMBIENT_TEMP,
    STEEL_GRADES,
    RESTRAINT_MATRIX,
    RESTRAINT_LEVEL_MULTIPLIER,
    BEAM_TYPES,
    INPUT_MIN,
    MAX_CYCLES_WARN,
    CALC_MODES,
    getRecommendedRestraint,
    getAllowableDistortion,
    getAllowableDetail,
    getCoolingMultiplier,
    getSteelHeatColor,
    getLineSpeedBounds,
    getRecommendedHeatWidth,
    getTorchAndTimeEstimate,
    calculateStraightening,
    solveHeatWidthForTarget
  };

  root.HSCCalculator = HSCCalculator;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = HSCCalculator;
  }
})(typeof window !== 'undefined' ? window : globalThis);
