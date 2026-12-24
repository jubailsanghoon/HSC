const assert = require('assert');
const calc = require('../js/calculator.js');

const BASE = {
  structureType: 'free', thickness: 15, totalLength: 2000, weldPosition: 1000,
  currentDistortion: 10, restraintFactor: 0.15, targetTemp: 600, heatWidth: 50, coolingMethod: 'air'
};
const run = (o) => calc.calculateStraightening({ ...BASE, ...o });
const has = (res, code) => res.warnings.some((w) => w.code === code);
const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;

// 1. 구속도 매트릭스 추천 (기존 유지)
assert.strictEqual(calc.getRecommendedRestraint('free', 10), 0.10);
assert.strictEqual(calc.getRecommendedRestraint('free', 15), 0.15);
assert.strictEqual(calc.getRecommendedRestraint('free', 15, 'low'), 0.15);
assert.strictEqual(calc.getRecommendedRestraint('free', 15, 'medium'), 0.18);
assert.strictEqual(calc.getRecommendedRestraint('free', 15, 'high'), 0.22);
assert.strictEqual(calc.getRecommendedRestraint('tbar', 20), 0.38);
assert.strictEqual(calc.getRecommendedRestraint('flange', 20), 0.35);
assert.strictEqual(calc.getRecommendedRestraint('hbeam', 20), 0.40);
assert.strictEqual(calc.getRecommendedRestraint('box', 35), 0.60);
assert.strictEqual(calc.getRecommendedRestraint('clamped', 35), 0.85);
assert.strictEqual(calc.getRecommendedRestraint('unknown', 20), 0.15);

// 1-b. [FIX-06] 두께 경계 연속성 (구간 점프 금지)
assert.ok(Math.abs(calc.getRecommendedRestraint('free', 14.9) - calc.getRecommendedRestraint('free', 15)) <= 0.01);
assert.ok(Math.abs(calc.getRecommendedRestraint('free', 30) - calc.getRecommendedRestraint('free', 30.1)) <= 0.01);
const mid = calc.getRecommendedRestraint('free', 12.5);
assert.ok(mid > 0.10 && mid < 0.15, 'interpolated between thin and medium');

// 2. [FIX-02] 냉각 계수: 방식과 무관하게 1.0
['air', 'water', 'trailingWater'].forEach((m) => {
  assert.strictEqual(calc.getCoolingMultiplier(m, 150, 0.5), 1.0);
  assert.strictEqual(calc.getCoolingMultiplier(m, 225, 0.1), 1.0);
});
const cAir = run({ coolingMethod: 'air' });
const cWater = run({ coolingMethod: 'water' });
const cTrail = run({ coolingMethod: 'trailingWater' });
assert.strictEqual(cAir.deltaVertical, cWater.deltaVertical);
assert.strictEqual(cAir.deltaVertical, cTrail.deltaVertical);
assert.ok(has(cTrail, 'TRAILING_WATER_315'), 'trailing water must warn (315C rule)');
assert.ok(has(cWater, 'WATER_COOL_315'));
assert.ok(!has(cAir, 'TRAILING_WATER_315'));

// 3. 기본 역학 계산 (기존 기댓값 유지)
const res = calc.calculateStraightening({
  structureType: 'free', thickness: 15, totalLength: 2000, weldPosition: 500,
  currentDistortion: 10, restraintFactor: 0.15, targetTemp: 600, heatWidth: 50, coolingMethod: 'air'
});
assert.strictEqual(res.valid, true);
assert.strictEqual(res.isTempSafe, true);
assert.strictEqual(res.weldSide, 'top');
assert.strictEqual(res.steelGrade, 'carbon');
assert.strictEqual(res.maxTempLimit, 650);
assert.strictEqual(res.deltaT, 580);
assert.ok(near(res.deltaL, 0.0522));
assert.ok(near(res.deltaVertical, 1.305));
assert.strictEqual(res.recCycles, 3);
assert.strictEqual(res.isOverCorrection, false);

// 3-b. [FIX-05] 과교정 판정은 허용 대역(±허용치) 기준
const band = run({});                       // D=1000: 1회 3.48mm, 3회 후 잔류 -0.44mm (허용 ±3.0 이내)
assert.strictEqual(band.recCycles, 3);
assert.ok(near(band.remainDistortion, -0.44, 1e-2));
assert.strictEqual(band.isOverCorrection, false);
assert.ok(!has(band, 'OVER_CORRECTION'));

const coarse = run({ currentDistortion: 5, restraintFactor: 0.6, thickness: 6, heatWidth: 100 });
assert.strictEqual(coarse.isStepTooCoarse, true);
assert.strictEqual(coarse.isOverCorrection, true);
assert.ok(has(coarse, 'STEP_TOO_COARSE') && has(coarse, 'OVER_CORRECTION'));

const many = run({ currentDistortion: 40, restraintFactor: 0.10, thickness: 30 });
assert.ok(many.recCycles > calc.MAX_CYCLES_WARN);
assert.ok(has(many, 'CYCLES_EXCEED'));

const noEffect = run({ restraintFactor: 0 });
assert.strictEqual(noEffect.recCycles, 0);
assert.ok(has(noEffect, 'NO_EFFECT'));

// 강종별 온도 제한 + 경계값 (상한 정확히 / +1°C)
[['carbon', 650], ['tmcp', 600], ['qt', 590]].forEach(([g, lim]) => {
  assert.strictEqual(run({ steelGrade: g, targetTemp: lim }).isTempSafe, true, `${g} @${lim}`);
  assert.strictEqual(run({ steelGrade: g, targetTemp: lim + 1 }).isTempSafe, false, `${g} @${lim + 1}`);
  assert.strictEqual(run({ steelGrade: g }).maxTempLimit, lim);
});
assert.ok(has(run({ steelGrade: 'tmcp', targetTemp: 620 }), 'TEMP_OVER_LIMIT'));

// ISO 청열 구간 판정 + 색상
const resBlue = run({ targetTemp: 340 });
assert.strictEqual(resBlue.isBlueHeatRange, true);
assert.strictEqual(resBlue.heatColor.key, 'blue');
assert.strictEqual(calc.getSteelHeatColor(600).key, 'darkRed');
assert.strictEqual(calc.getSteelHeatColor(700).key, 'overheat');

// 토치 팁 / 시간 / 속도
assert.ok(res.workEst.tipSpec.includes('Tip #4~#5'));
assert.ok(res.workEst.totalEstMin > 0);
assert.strictEqual(res.workEst.lineSpeedRec, 160);
assert.strictEqual(res.workEst.lineSpeedRange, '120~180 mm/min');

// 3-c. [FIX-07] 권장 속도는 항상 자기 범위 안, 선상 길이 입력 시 시간 연동
for (let t = 6; t <= 45; t += 0.5) {
  const w = calc.getTorchAndTimeEstimate(t, 'air', 1, 'line');
  const [lo, hi] = calc.getLineSpeedBounds(t);
  assert.ok(w.lineSpeedRec >= lo && w.lineSpeedRec <= hi, `speed in range @t=${t}`);
  assert.strictEqual(w.lineSpeedRange, `${lo}~${hi} mm/min`);
}
const wl = calc.getTorchAndTimeEstimate(15, 'air', 2, 'line', 2000);
assert.strictEqual(wl.heatTimeBasis, 'length');
assert.strictEqual(wl.heatMin, Math.ceil(2000 / 160));
assert.strictEqual(calc.getTorchAndTimeEstimate(15, 'air', 2, 'line').heatTimeBasis, 'heuristic');

// 4. T-joint: 실제 로직 검증 (D=중앙) + D>L 클램핑은 별도 검증
const tj = run({ structureType: 'tjoint', restraintFactor: 0.35 });
assert.strictEqual(tj.isTjoint, true);
assert.strictEqual(tj.isSingleSide, true);
assert.ok(near(tj.deltaVertical, 4.06, 1e-3));
assert.ok(near(tj.applyVertical, tj.deltaVertical));
assert.strictEqual(tj.recCycles, 2);

const resT = run({ structureType: 'tjoint', weldPosition: 2500, currentDistortion: 0,
  restraintFactor: 0.35, targetTemp: 700, coolingMethod: 'water' });
assert.strictEqual(resT.isTempSafe, false);
assert.strictEqual(resT.D, 2000);
assert.ok(has(resT, 'D_CLAMPED'));
assert.strictEqual(resT.deltaVertical, 0);
assert.strictEqual(resT.recCycles, 0);

// D 경계: 0 / L 에서 기하 계수 0
assert.strictEqual(run({ weldPosition: 0 }).geomFactor, 0);
assert.strictEqual(run({ weldPosition: 2000 }).geomFactor, 0);

// 5. 쐐기 / 점 가열 (기존 유지)
const resVee = run({ structureType: 'hbeam', heatingPattern: 'vee', veeDepth: 150, restraintFactor: 0.40 });
assert.strictEqual(resVee.heatingPattern, 'vee');
assert.strictEqual(resVee.isSingleSide, true);
assert.ok(resVee.deltaVertical > 0 && resVee.veeAngleDeg > 10);
assert.strictEqual(run({ heatingPattern: 'vee', veeDepth: 10 }).valid, false);   // veeDepth min 20

const resSpot = run({ heatingPattern: 'spot', thickness: 10, currentDistortion: 5, heatWidth: 40 });
assert.strictEqual(resSpot.heatingPattern, 'spot');
assert.strictEqual(resSpot.isSingleSide, true);
assert.ok(resSpot.deltaL > 0 && resSpot.deltaVertical > 0 && resSpot.spotPitchMm === 100);

// 5-b. [FIX-01] 보 형상: 레버암 e 필수, e 가 클수록 교정량 감소 (θ = ΔL / e)
const beamNoE = run({ structureType: 'hbeam', thickness: 20, restraintFactor: 0.40 });
assert.strictEqual(beamNoE.valid, false);
assert.ok(beamNoE.errors.some((e) => e.field === 'leverArm'));
const beamE20 = run({ structureType: 'hbeam', thickness: 20, restraintFactor: 0.40, leverArm: 20 });
const beamE200 = run({ structureType: 'hbeam', thickness: 20, restraintFactor: 0.40, leverArm: 200 });
assert.strictEqual(beamE200.valid, true);
assert.ok(near(beamE20.deltaVertical / beamE200.deltaVertical, 10, 1e-6));
assert.strictEqual(run({ structureType: 'hbeam', thickness: 20, leverArm: 10 }).valid, false); // e < t
['tbar', 'box', 'tubular'].forEach((s) => assert.strictEqual(run({ structureType: s }).valid, false, `${s} needs leverArm`));
// 판 형상은 e 불필요(= t)
assert.strictEqual(run({ structureType: 'panel' }).valid, true);
assert.strictEqual(run({ structureType: 'panel' }).leverArm, 15);

// 5-c. [FIX-03] 입력 검증: 조용한 치환 금지
[
  ['heatWidth', 0], ['heatWidth', ''], ['targetTemp', ''], ['targetTemp', 50],
  ['thickness', 0], ['thickness', 5], ['totalLength', 0], ['totalLength', undefined],
  ['currentDistortion', -1], ['currentDistortion', ''], ['weldPosition', ''], ['restraintFactor', '']
].forEach(([f, v]) => {
  const r = run({ [f]: v });
  assert.strictEqual(r.valid, false, `${f}=${String(v)} must be invalid`);
  assert.ok(r.errors.some((e) => e.field === f), `${f} listed in errors`);
});

// 5-d. [FIX-04] c 상한 clamp
const cBig = run({ restraintFactor: 2.5 });
assert.strictEqual(cBig.c, 1);
assert.ok(has(cBig, 'C_CLAMPED'));
assert.ok(near(cBig.deltaVertical, run({ restraintFactor: 1 }).deltaVertical), 'c=2.5 behaves as c=1 (no 29mm blow-up)');

// 6. 허용 변형 (기본 규격: EN 1090-2 Class 2)
assert.strictEqual(calc.getAllowableDistortion('free', 2000), 3.0);
assert.strictEqual(calc.getAllowableDistortion('flange', 450), 3.0);
assert.strictEqual(calc.getAllowableDetail('free', 2000).isProvisional, false);
assert.strictEqual(calc.getAllowableDetail('free', 2000).stdCode, 'EN 1090-2 (Class 2)');
assert.ok(!has(run({}), 'ALLOWABLE_PROVISIONAL'));
assert.strictEqual(run({ toleranceStandard: 'provisional' }).toleranceStandard, 'en1090_c2');

const resPass = run({ currentDistortion: 2.5 });
assert.strictEqual(resPass.isDistortionPass, true);
assert.strictEqual(resPass.recCycles, 0);

// 6-b. 사용자 지정 허용치(customAllowable) 및 마지막 패스 권장 가열폭(lastPassWidthMm)
const resCustom = run({ currentDistortion: 4.5, toleranceStandard: 'custom', customAllowable: 5.0 });
assert.strictEqual(resCustom.allowableDistortion, 5.0);
assert.strictEqual(resCustom.distortionIsProvisional, false);
assert.strictEqual(resCustom.isDistortionPass, true);
assert.ok(!has(resCustom, 'ALLOWABLE_PROVISIONAL'));

// 6-c. 국제 규격 프리셋 (EN 1090-2 Class 1/2, AWS D1.1)
const resEnC2 = run({ toleranceStandard: 'en1090_c2', structureType: 'flange', totalLength: 450 });
assert.strictEqual(resEnC2.allowableDistortion, 3.0);
assert.strictEqual(resEnC2.distortionIsProvisional, false);
assert.ok(!has(resEnC2, 'ALLOWABLE_PROVISIONAL'));

const resEnC1 = run({ toleranceStandard: 'en1090_c1', currentDistortion: 4.5 });
assert.strictEqual(resEnC1.allowableDistortion, 5.0);
assert.strictEqual(resEnC1.isDistortionPass, true);

const resAws = run({ toleranceStandard: 'aws_d11', totalLength: 4000 });
assert.strictEqual(resAws.allowableDistortion, 4.0);
assert.strictEqual(resAws.distortionIsProvisional, false);

// 6-d. custom 미입력 오류 검증 & 가열폭(W) 역산
const resCustomEmpty = run({ toleranceStandard: 'custom', customAllowable: '' });
assert.strictEqual(resCustomEmpty.valid, false);
assert.ok(resCustomEmpty.errors.some((e) => e.field === 'customAllowable'));

const solvedW = calc.solveHeatWidthForTarget(BASE, 3.48);
assert.ok(near(solvedW, 50, 0.2), `expected ~50mm, got ${solvedW}`);
assert.strictEqual(calc.solveHeatWidthForTarget(BASE, 0), null);

// 6-e. 보강재 부착 패널(panel) 보강재 간격(s) 기준 규격별 평탄도
assert.strictEqual(calc.getAllowableDistortion('panel', 800, undefined, 'en1090_c2'), 4.0);
assert.strictEqual(calc.getAllowableDistortion('panel', 900, undefined, 'en1090_c1'), 6.0);
assert.strictEqual(calc.getAllowableDistortion('panel', 900, undefined, 'aws_d11'), 6.0);
assert.strictEqual(calc.getAllowableDistortion('panel', 800, undefined, 'iacs_47'), 4.0);

// 6-f. 3단계 계산 로직 (보수적 / 표준 / 적극적)
const mCon = run({ calcMode: 'conservative', coolingMethod: 'water' });
const mStd = run({ calcMode: 'standard', coolingMethod: 'water' });
const mAgg = run({ calcMode: 'aggressive', coolingMethod: 'water' });
assert.ok(!has(mCon, 'CALC_MODE_EMPIRICAL'));
assert.ok(has(mStd, 'CALC_MODE_EMPIRICAL'));
assert.ok(has(mAgg, 'CALC_MODE_EMPIRICAL'));
assert.ok(mAgg.deltaVertical > mStd.deltaVertical && mStd.deltaVertical > mCon.deltaVertical);
assert.ok(mAgg.recCycles <= mStd.recCycles && mStd.recCycles <= mCon.recCycles);

// 6-g. 쐐기 가열 FHWA-IF-99-004 참고 비교값 (φ_b = 0.0147 * sin(ψ/3))
const veeRef = run({ structureType: 'hbeam', heatingPattern: 'vee', veeDepth: 150, heatWidth: 80, restraintFactor: 0.40 });
assert.ok(veeRef.fhwaVeeRef && veeRef.fhwaVeeRef.phiMrad > 0 && veeRef.fhwaVeeRef.deltaV > 0);
assert.strictEqual(run({}).fhwaVeeRef, null);

// 6-h. 점 가열(spot) 권장 스폿 개수 및 지그재그 배열(spotLayout)
const spotRes = run({ heatingPattern: 'spot', thickness: 10, currentDistortion: 8, heatWidth: 40 });
assert.ok(spotRes.spotLayout && spotRes.spotLayout.totalSpots === spotRes.recCycles);
assert.ok(spotRes.spotLayout.rows >= 1 && spotRes.spotLayout.spotsPerRow >= 1);
assert.strictEqual(run({}).spotLayout, null);

// 6-i. 부재 폭(memberWidth): 선상 가열 시간 연동 및 쐐기 깊이 초과 경고
const mwLine = run({ memberWidth: 1600 });
assert.strictEqual(mwLine.memberWidth, 1600);
assert.strictEqual(mwLine.workEst.heatTimeBasis, 'length');
assert.strictEqual(mwLine.workEst.heatMin, Math.ceil(1600 / 160));
const mwVeeWarn = run({ heatingPattern: 'vee', veeDepth: 200, memberWidth: 150 });
assert.ok(has(mwVeeWarn, 'VEE_EXCEEDS_WIDTH'));

// 6-j. 두께·토치 팁 기준 권장 가열폭(W) 자동 제안
assert.strictEqual(calc.getRecommendedHeatWidth(8, 'line').rec, 30);
assert.strictEqual(calc.getRecommendedHeatWidth(15, 'line').rec, 50);
assert.strictEqual(calc.getRecommendedHeatWidth(25, 'line').rec, 75);
assert.strictEqual(calc.getRecommendedHeatWidth(40, 'line').rec, 110);
assert.strictEqual(calc.getRecommendedHeatWidth(15, 'spot').rec, 45);

const resLastW = run({}); // D=1000: 1회 3.48mm, 3회 후 잔류 -0.44mm → 3회차 잔류 0 목표 가열폭 역산
assert.ok(resLastW.lastPassWidthMm > 0 && resLastW.lastPassWidthMm < 50);

// 6-k. T-Bar / H-Beam 플랜지(tf) 및 웨브 두께(tw) 입력 영향 검증
const beamThinWeb = run({ structureType: 'hbeam', thickness: 20, webThickness: 10, leverArm: 100, restraintFactor: 0.40 });
const beamEqualWeb = run({ structureType: 'hbeam', thickness: 20, webThickness: 20, leverArm: 100, restraintFactor: 0.40 });
const beamThickWeb = run({ structureType: 'hbeam', thickness: 20, webThickness: 30, leverArm: 100, restraintFactor: 0.40 });
assert.ok(beamThinWeb.valid && beamEqualWeb.valid && beamThickWeb.valid);
assert.strictEqual(beamEqualWeb.webFactor, 1.0);
assert.ok(beamThinWeb.deltaVertical > beamEqualWeb.deltaVertical && beamEqualWeb.deltaVertical > beamThickWeb.deltaVertical);
assert.strictEqual(run({ structureType: 'tbar', thickness: 15, webThickness: 3, leverArm: 80 }).valid, false);
assert.ok(calc.getRecommendedRestraint('hbeam', 20, 'low', 10) <= calc.getRecommendedRestraint('hbeam', 20, 'low', 30));

// 6-l. 표준 형강 프리셋 (KS / JIS / ASTM H-Beam · T-Bar) 단위 테스트
const beamPresets = require('../js/beam_presets.js');
assert.strictEqual(beamPresets.computeNeutralAxis('hbeam', 400, 200, 8, 13), 200);
const tbarE = beamPresets.computeNeutralAxis('tbar', 300, 150, 10, 16);
assert.ok(tbarE > 150 && tbarE < 300 && tbarE >= 16, `unexpected tbar lever arm: ${tbarE}`);
assert.strictEqual(beamPresets.computeNeutralAxis('hbeam', 0, 200, 8, 13), null);
assert.strictEqual(beamPresets.computeNeutralAxis('tbar', 16, 150, 10, 16), null);
assert.strictEqual(beamPresets.computeNeutralAxis('hbeam', NaN, 200, 8, 13), null);
assert.ok(beamPresets.getPresets('hbeam').length >= 10);
assert.ok(beamPresets.getPresets('tbar').length >= 6);
const pH400 = beamPresets.findById('ks_h400');
const pW12 = beamPresets.findById('astm_w12x50');
const pT300 = beamPresets.findById('ship_t300');
assert.ok(pH400 && pW12 && pT300);
const resPreset = run({
  structureType: pH400.type,
  thickness: pH400.tf,
  webThickness: pH400.tw,
  memberWidth: pH400.B,
  leverArm: pH400.e
});
assert.ok(resPreset.valid && resPreset.leverArm === 200);

// 6-m. 오프라인 QR 코드 생성기 & 공유 URL 인코딩/디코딩 검증
const qrCode = require('../js/qr_code.js');
const shareInput = {
  projectName: '선체 블록 테스트',
  blockNo: 'B-104',
  drawingNo: 'DWG-01',
  structureType: 'hbeam',
  thickness: '13',
  webThickness: '8',
  leverArm: '200',
  totalLength: '2000',
  memberWidth: '200',
  weldPosition: '1000',
  currentDistortion: '10',
  targetTemp: '600',
  heatWidth: '50'
};
const token = qrCode.encodeShareParams(shareInput);
assert.ok(token && !token.includes('+') && !token.includes('/') && !token.includes('='));
const decoded = qrCode.decodeShareParams(token);
assert.strictEqual(decoded.projectName, '선체 블록 테스트');
assert.strictEqual(decoded.structureType, 'hbeam');
assert.strictEqual(decoded.leverArm, '200');
assert.strictEqual(qrCode.decodeShareParams('invalid!!!'), null);
assert.strictEqual(qrCode.decodeShareParams(''), null);

const shareUrl = qrCode.buildShareUrl(shareInput, 'https://hsc.iskorea.org/');
assert.ok(shareUrl.startsWith('https://hsc.iskorea.org/?s='));
const qrMat = qrCode.generateMatrix(shareUrl);
assert.ok(qrMat && qrMat.version >= 1 && qrMat.version <= 10);
assert.strictEqual(qrMat.size, qrMat.version * 4 + 17);
// 좌상/우상/좌하 파인더 모서리 검증
[[0, 0], [0, qrMat.size - 7], [qrMat.size - 7, 0]].forEach(([tr, lc]) => {
  assert.strictEqual(qrMat.modules[tr][lc], 1);
  assert.strictEqual(qrMat.modules[tr + 3][lc + 3], 1);
  assert.strictEqual(qrMat.modules[tr + 1][lc + 1], 0);
});
// 타이밍 패턴 교번 검증
for (let i = 8; i < qrMat.size - 8; i++) {
  assert.strictEqual(qrMat.modules[6][i], i % 2 === 0 ? 1 : 0);
  assert.strictEqual(qrMat.modules[i][6], i % 2 === 0 ? 1 : 0);
}
const qrSvg = qrCode.toSvg(shareUrl, 44);
assert.ok(qrSvg.startsWith('<svg') && qrSvg.includes('<path'));
const fallbackUrl = qrCode.buildShareUrl({}, 'https://hsc.iskorea.org/');
assert.strictEqual(fallbackUrl, 'https://hsc.iskorea.org/');
assert.ok(qrCode.toSvg(fallbackUrl, 52).startsWith('<svg'));
const fullShareInput = {
  projectName: 'HULL-2026-001', blockNo: 'BLOCK-104-A', drawingNo: 'DWG-2026-001',
  restraintLevel: 'high', structureType: 'hbeam', steelGrade: 'tmcp', calcMode: 'standard',
  thickness: '15', webThickness: '10', totalLength: '2000', memberWidth: '1000',
  weldPosition: '1000', currentDistortion: '10.0', weldSide: 'top', heatingPattern: 'vee',
  leverArm: '200', heatLengthMm: '1000', toleranceStandard: 'en1090_c2',
  veeDepth: '180', restraintFactor: '0.40', targetTemp: '600', heatWidth: '50',
  coolingMethod: 'trailingWater', travelSpeed: '180', delayTime: '0.8'
};
const fullToken = qrCode.encodeShareParams(fullShareInput, false);
const fullDecoded = qrCode.decodeShareParams(fullToken);
assert.strictEqual(fullDecoded.structureType, 'hbeam');
assert.strictEqual(fullDecoded.restraintLevel, 'high');
assert.strictEqual(fullDecoded.heatingPattern, 'vee');
assert.strictEqual(fullDecoded.veeDepth, '180');
assert.strictEqual(fullDecoded.coolingMethod, 'trailingWater');
assert.strictEqual(fullDecoded.travelSpeed, '180');
assert.strictEqual(fullDecoded.delayTime, '0.8');
const fullProUrl = qrCode.buildShareUrl(fullShareInput, 'https://hsc.iskorea.org/');
assert.ok(qrCode.toSvg(fullProUrl, 44).startsWith('<svg'), 'full Pro params QR should fit in V10');
assert.strictEqual(qrCode.generateMatrix(''), null);
assert.strictEqual(qrCode.toSvg('x'.repeat(500), 44), '');

// 6-b. 듀플렉스 / 슈퍼듀플렉스 스테인리스강 강종 및 야금학적 경고 로직 검증
const dup250 = run({ steelGrade: 'duplex', targetTemp: 250 });
assert.strictEqual(dup250.isDuplex, true);
assert.strictEqual(dup250.isThermalCalcHeld, true);
assert.strictEqual(dup250.maxTempLimit, 300);
assert.strictEqual(dup250.isTempSafe, true);
assert.ok(has(dup250, 'DUPLEX_FLAME_PROHIBITED'));
assert.ok(has(dup250, 'DUPLEX_ELASTIC_NO_EFFECT'));
assert.ok(!has(dup250, 'DUPLEX_475_RISK'));
assert.ok(!has(dup250, 'DUPLEX_SIGMA_RISK'));
assert.strictEqual(calc.STEEL_GRADES.duplex.alpha, 0.000013);
assert.strictEqual(run({}).isThermalCalcHeld, false);

const dup475 = run({ steelGrade: 'duplex', targetTemp: 475 });
assert.strictEqual(dup475.isTempSafe, false);
assert.ok(has(dup475, 'DUPLEX_FLAME_PROHIBITED'));
assert.ok(!has(dup475, 'DUPLEX_ELASTIC_NO_EFFECT'));
assert.ok(has(dup475, 'DUPLEX_475_RISK'));
assert.ok(has(dup475, 'TEMP_OVER_LIMIT'));
assert.ok(!has(dup475, 'BLUE_HEAT_RANGE'));

const dup650 = run({ steelGrade: 'duplex', targetTemp: 650 });
assert.strictEqual(dup650.isTempSafe, false);
assert.ok(has(dup650, 'DUPLEX_FLAME_PROHIBITED'));
assert.ok(has(dup650, 'DUPLEX_SIGMA_RISK'));
assert.ok(has(dup650, 'TEMP_OVER_LIMIT'));

// 7. 14개 로케일 키 누락 검증 (신규 키 포함)
const langs = ['ko', 'en', 'zh', 'ja', 'es', 'vi', 'id', 'th', 'hi', 'bn', 'pt', 'tr', 'de', 'pl'];
langs.forEach((l) => require(`../locales/${l}.js`));
const locales = globalThis.__HSC_LOCALES__;
const requiredKeys = Object.keys(locales.ko);
langs.forEach((l) => {
  const missing = requiredKeys.filter((k) => locales[l][k] === undefined);
  assert.strictEqual(missing.length, 0, `Missing keys in ${l}: ${missing.join(', ')}`);
});

console.log(`ALL_UNIT_TESTS_PASSED (${langs.length} locales, ${requiredKeys.length} keys)`);
