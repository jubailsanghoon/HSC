/**
 * HSC - Straightening Behavior Visualization Sketch (Canvas)
 * Renders structure-specific geometry and distortion/heating direction
 * based on structureType and weldSide ('top' | 'bottom').
 */
(function (root) {
  'use strict';

  function drawHeatArrow(ctx, x, y, dir, color) {
    // dir: 1 (위->아래 가열), -1 (아래->위 가열)
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;

    const tipY = y;
    const baseY = y - dir * 16;
    ctx.beginPath();
    ctx.moveTo(x, tipY);
    ctx.lineTo(x - 5.5, tipY - dir * 8);
    ctx.lineTo(x + 5.5, tipY - dir * 8);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x, tipY - dir * 7);
    ctx.lineTo(x, baseY);
    ctx.stroke();
    ctx.restore();
  }

  function drawHeatingPatternMark(ctx, pattern, x, y, dirSign, isDark) {
    if (pattern !== 'vee' && pattern !== 'spot') return;
    const heatColor = isDark ? '#fb923c' : '#ea580c';
    const heatFill = isDark ? 'rgba(251, 146, 60, 0.32)' : 'rgba(234, 88, 12, 0.25)';

    ctx.save();
    ctx.fillStyle = heatFill;
    ctx.strokeStyle = heatColor;
    ctx.lineWidth = 2;

    if (pattern === 'vee') {
      // V자 쐐기형 가열 영역 (볼록한 면에서 반대편을 향해 쐐기 형성)
      const baseDir = -dirSign;
      const baseY = y + baseDir * 16;
      ctx.beginPath();
      ctx.moveTo(x - 15, baseY);
      ctx.lineTo(x + 15, baseY);
      ctx.lineTo(x, y - baseDir * 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (pattern === 'spot') {
      // 원형 점 가열 (Spot Heating)
      [-16, 0, 16].forEach((dx) => {
        ctx.beginPath();
        ctx.arc(x + dx, y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    }
    ctx.restore();
  }

  function drawStructureOverlay(ctx, type, params) {
    const {
      padX, drawWidth, midY, weldX, peakY,
      weldSide, dirSign, isDark, colorWeld
    } = params;

    const structStroke = isDark ? '#94a3b8' : '#475569';
    const structFill = isDark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(71, 85, 105, 0.16)';
    const clampFill = isDark ? '#64748b' : '#334155';
    const heatColor = isDark ? '#fb923c' : '#ea580c';

    // 용접부가 top(dirSign=+1, 아래로 처짐)이면 가열은 볼록한 하면(아래->위, -1)
    // 용접부가 bottom(dirSign=-1, 위로 솟음)이면 가열은 볼록한 상면(위->아래, +1)
    const heatDir = -dirSign;
    const heatTipY = peakY + dirSign * 4;
    const stiffDir = weldSide === 'bottom' ? 1 : -1; // 보강재/웨브가 뻗는 방향

    ctx.save();

    if (type === 'free') {
      const drawSupport = (sx) => {
        ctx.beginPath();
        ctx.fillStyle = structFill;
        ctx.strokeStyle = structStroke;
        ctx.lineWidth = 1.6;
        ctx.moveTo(sx, midY + 2);
        ctx.lineTo(sx - 7, midY + 14);
        ctx.lineTo(sx + 7, midY + 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      };
      drawSupport(padX);
      drawSupport(padX + drawWidth);
      drawHeatArrow(ctx, weldX - 10, heatTipY, heatDir, heatColor);
      drawHeatArrow(ctx, weldX + 10, heatTipY, heatDir, heatColor);
    } else if (type === 'panel') {
      ctx.fillStyle = structFill;
      ctx.strokeStyle = structStroke;
      ctx.lineWidth = 1.8;

      const webTop = stiffDir < 0 ? peakY - 34 : peakY;
      const flangeY = stiffDir < 0 ? peakY - 39 : peakY + 34;
      ctx.fillRect(weldX - 4, webTop, 8, 34);
      ctx.strokeRect(weldX - 4, webTop, 8, 34);
      ctx.fillRect(weldX - 14, flangeY, 28, 5);
      ctx.strokeRect(weldX - 14, flangeY, 28, 5);

      [padX + drawWidth * 0.15, padX + drawWidth * 0.85].forEach((sx) => {
        if (Math.abs(sx - weldX) > 45) {
          const sy = stiffDir < 0 ? midY - 22 : midY + 2;
          ctx.fillRect(sx - 3, sy, 6, 20);
          ctx.strokeRect(sx - 3, sy, 6, 20);
        }
      });

      drawHeatArrow(ctx, weldX - 12, heatTipY, heatDir, heatColor);
      drawHeatArrow(ctx, weldX + 12, heatTipY, heatDir, heatColor);
    } else if (type === 'tjoint') {
      ctx.fillStyle = structFill;
      ctx.strokeStyle = structStroke;
      ctx.lineWidth = 1.8;

      const webY = stiffDir < 0 ? peakY - 38 : peakY;
      ctx.fillRect(weldX - 6, webY, 12, 38);
      ctx.strokeRect(weldX - 6, webY, 12, 38);

      // 좌/우 필렛 용접 비드
      ctx.fillStyle = colorWeld;
      [ -1, 1 ].forEach((side) => {
        ctx.beginPath();
        ctx.moveTo(weldX + side * 6, peakY);
        ctx.lineTo(weldX + side * 13, peakY);
        ctx.lineTo(weldX + side * 6, peakY + stiffDir * 7);
        ctx.closePath();
        ctx.fill();
      });

      // 반대면 1면 가열 전용
      drawHeatArrow(ctx, weldX, heatTipY, heatDir, heatColor);
    } else if (type === 'tbar') {
      ctx.fillStyle = structFill;
      ctx.strokeStyle = structStroke;
      ctx.lineWidth = 1.6;
      ctx.fillRect(padX, midY - 24, drawWidth, 6);
      ctx.strokeRect(padX, midY - 24, drawWidth, 6);
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(padX, midY - 18, drawWidth, 24);
      ctx.setLineDash([]);

      // 길이 방향 연속 용접선 (플랜지-웨브 접합 라인)
      ctx.strokeStyle = colorWeld;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(padX, midY - 18);
      ctx.lineTo(padX + drawWidth, midY - 18);
      ctx.stroke();

      const cx = padX + drawWidth + 46;
      const cy = midY - 2;
      const twVis = Math.max(4, Math.min(10, Math.round((params.webThickness || params.t || 10) * 0.4)));
      ctx.fillStyle = structStroke;
      ctx.fillRect(cx - twVis / 2, cy - 11, twVis, 26);

      // 플랜지 꺾임(Cupping) 단면 표현
      ctx.strokeStyle = structStroke;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(cx - 17, cy - 12);
      ctx.lineTo(cx, cy - 16);
      ctx.lineTo(cx + 17, cy - 12);
      ctx.stroke();

      // 단면 필렛 용접점 및 플랜지 외면 가열 화살표
      ctx.fillStyle = colorWeld;
      ctx.beginPath();
      ctx.arc(cx - 4, cy - 11, 2.5, 0, Math.PI * 2);
      ctx.arc(cx + 4, cy - 11, 2.5, 0, Math.PI * 2);
      ctx.fill();
      drawHeatArrow(ctx, cx, cy - 19, 1, heatColor);

      drawHeatArrow(ctx, weldX - 9, heatTipY, heatDir, heatColor);
      drawHeatArrow(ctx, weldX + 9, heatTipY, heatDir, heatColor);
    } else if (type === 'hbeam') {
      ctx.fillStyle = structFill;
      ctx.strokeStyle = structStroke;
      ctx.lineWidth = 1.6;
      ctx.fillRect(padX, midY - 24, drawWidth, 5);
      ctx.strokeRect(padX, midY - 24, drawWidth, 5);
      ctx.fillRect(padX, midY + 19, drawWidth, 5);
      ctx.strokeRect(padX, midY + 19, drawWidth, 5);

      // 길이 방향 연속 용접선 (상·하 플랜지-웨브 접합 라인, weldSide 측 강조)
      const topLineY = midY - 19;
      const botLineY = midY + 19;
      ctx.strokeStyle = colorWeld;
      ctx.lineWidth = weldSide === 'top' ? 3 : 1.6;
      ctx.beginPath();
      ctx.moveTo(padX, topLineY);
      ctx.lineTo(padX + drawWidth, topLineY);
      ctx.stroke();

      ctx.lineWidth = weldSide === 'bottom' ? 3 : 1.6;
      ctx.beginPath();
      ctx.moveTo(padX, botLineY);
      ctx.lineTo(padX + drawWidth, botLineY);
      ctx.stroke();

      const cx = padX + drawWidth + 46;
      const cy = midY - 2;
      const twVis = Math.max(4, Math.min(10, Math.round((params.webThickness || params.t || 10) * 0.4)));
      ctx.fillStyle = structStroke;
      ctx.fillRect(cx - twVis / 2, cy - 11, twVis, 22);

      // 상·하 플랜지 꺾임(Cupping) 단면 표현
      ctx.strokeStyle = structStroke;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy - 11);
      ctx.lineTo(cx, cy - 15);
      ctx.lineTo(cx + 16, cy - 11);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy + 11);
      ctx.lineTo(cx, cy + 15);
      ctx.lineTo(cx + 16, cy + 11);
      ctx.stroke();

      drawHeatArrow(ctx, cx, cy - 18, 1, heatColor);

      drawHeatArrow(ctx, weldX - 10, heatTipY, heatDir, heatColor);
      drawHeatArrow(ctx, weldX + 10, heatTipY, heatDir, heatColor);
    } else if (type === 'box') {
      ctx.fillStyle = structFill;
      ctx.strokeStyle = structStroke;
      ctx.lineWidth = 1.8;
      ctx.fillRect(padX, midY - 24, drawWidth, 48);
      ctx.strokeRect(padX, midY - 24, drawWidth, 48);

      // 길이 방향 모서리 연속 용접선 (상·하부 심 용접선)
      ctx.strokeStyle = colorWeld;
      ctx.lineWidth = weldSide === 'top' ? 3 : 1.8;
      ctx.beginPath();
      ctx.moveTo(padX, midY - 24);
      ctx.lineTo(padX + drawWidth, midY - 24);
      ctx.stroke();

      ctx.lineWidth = weldSide === 'bottom' ? 3 : 1.8;
      ctx.beginPath();
      ctx.moveTo(padX, midY + 24);
      ctx.lineTo(padX + drawWidth, midY + 24);
      ctx.stroke();

      const cx = padX + drawWidth + 46;
      const cy = midY - 2;
      ctx.strokeStyle = structStroke;
      ctx.lineWidth = 3.5;
      ctx.strokeRect(cx - 15, cy - 15, 30, 30);

      drawHeatArrow(ctx, weldX - 9, heatTipY, heatDir, heatColor);
      drawHeatArrow(ctx, weldX + 9, heatTipY, heatDir, heatColor);
    } else if (type === 'tubular') {
      ctx.strokeStyle = structStroke;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(padX, midY - 24, drawWidth, 48);
      ctx.setLineDash([]);

      ctx.strokeStyle = colorWeld;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(weldX, midY - 24);
      ctx.lineTo(weldX, midY + 24);
      ctx.stroke();

      const cx = padX + drawWidth + 46;
      const cy = midY - 2;
      ctx.beginPath();
      ctx.strokeStyle = structStroke;
      ctx.lineWidth = 3.2;
      ctx.arc(cx, cy, 17, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = heatColor;
      ctx.lineWidth = 3.2;
      const arcStart = dirSign > 0 ? Math.PI * 0.3 : -Math.PI * 0.7;
      const arcEnd = dirSign > 0 ? Math.PI * 0.7 : -Math.PI * 0.3;
      ctx.arc(cx, cy, 17, arcStart, arcEnd);
      ctx.stroke();

      drawHeatArrow(ctx, weldX - 9, heatTipY, heatDir, heatColor);
      drawHeatArrow(ctx, weldX + 9, heatTipY, heatDir, heatColor);
    } else if (type === 'clamped') {
      ctx.fillStyle = clampFill;
      ctx.strokeStyle = structStroke;
      ctx.lineWidth = 1.5;

      const beamY = dirSign > 0 ? midY - 40 : Math.min(peakY - 28, midY - 40);
      ctx.fillRect(padX - 6, beamY, drawWidth + 12, 7);

      [padX + 6, padX + drawWidth - 14].forEach((cx) => {
        ctx.fillRect(cx, beamY + 7, 8, midY - (beamY + 7));
      });

      drawHeatArrow(ctx, weldX - 10, heatTipY, heatDir, heatColor);
      drawHeatArrow(ctx, weldX + 10, heatTipY, heatDir, heatColor);
    }

    ctx.restore();
  }

  function drawFlangeCuppingSketch(ctx, result, labels, isDark, dims) {
    const { logicalW, logicalH } = dims;
    const L = result.L || 300;
    const initialMm = result.initDistortion || 0;
    const remainingMm = result.remainDistortion !== undefined ? result.remainDistortion : initialMm;
    const weldSide = result.weldSide === 'bottom' ? 'bottom' : 'top';

    const colorLine = isDark ? '#64748b' : '#3b82f6';
    const colorText = isDark ? '#f8fafc' : '#111827';
    const colorInit = isDark ? '#ff6b6b' : '#e11d48';
    const colorRem = isDark ? '#4ade80' : '#16a34a';
    const colorWeld = isDark ? '#fb923c' : '#d35400';
    const heatColor = isDark ? '#fb923c' : '#ea580c';
    const structStroke = isDark ? '#94a3b8' : '#475569';
    const structFill = isDark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(71, 85, 105, 0.16)';
    const bgLabel = isDark ? '#1e293b' : '#ffffff';
    const borderLabel = isDark ? '#475569' : '#cbd5e1';

    const cx = logicalW / 2;
    const halfSpan = 185;
    const leftX = cx - halfSpan;
    const rightX = cx + halfSpan;
    // weldSide === 'top': 웨브가 아래에 있고 플랜지가 상단에 위치, 양 날개가 아래(웨브 쪽)로 꺾임
    // weldSide === 'bottom': 웨브가 위에 있고 플랜지가 하단에 위치, 양 날개가 위(웨브 쪽)로 꺾임
    const webDown = weldSide !== 'bottom';
    const bendDir = webDown ? 1 : -1;
    const baseY = webDown ? 128 : 178;

    const maxAbsMm = Math.max(Math.abs(initialMm), Math.abs(remainingMm), 4);
    const yScale = Math.min(5.2, 58 / maxAbsMm);

    // 1. 평탄 목표 기준선 (파란 점선)
    ctx.beginPath();
    ctx.strokeStyle = colorLine;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 6]);
    ctx.moveTo(leftX, baseY);
    ctx.lineTo(rightX, baseY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. 중앙 수직 웨브 (Web) 및 필렛 용접 비드
    ctx.fillStyle = structFill;
    ctx.strokeStyle = structStroke;
    ctx.lineWidth = 1.8;
    const webW = 18;
    const webH = 92;
    const webTop = webDown ? baseY : baseY - webH;
    ctx.fillRect(cx - webW / 2, webTop, webW, webH);
    ctx.strokeRect(cx - webW / 2, webTop, webW, webH);

    // 좌/우 필렛 용접 비드
    ctx.fillStyle = colorWeld;
    [-1, 1].forEach((side) => {
      ctx.beginPath();
      ctx.moveTo(cx + side * (webW / 2), baseY);
      ctx.lineTo(cx + side * (webW / 2 + 13), baseY);
      ctx.lineTo(cx + side * (webW / 2), baseY + bendDir * 13);
      ctx.closePath();
      ctx.fill();
    });

    // 3. 플랜지 꺾임(Cupping) 곡선
    function drawFlangeWing(mm, color, width, isDashed) {
      const tipY = baseY + bendDir * (mm * yScale);
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (isDashed) ctx.setLineDash([6, 4]);
      ctx.moveTo(leftX, tipY);
      ctx.lineTo(cx, baseY);
      ctx.lineTo(rightX, tipY);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    drawFlangeWing(initialMm, colorInit, 4, false);
    if (Math.abs(remainingMm - initialMm) > 0.0001) {
      drawFlangeWing(remainingMm, colorRem, 2.5, true);
    }

    // 4. 웨브 반대쪽 플랜지 외면 중앙 직선 가열 화살표
    const heatDir = webDown ? 1 : -1; // 위에서 아래로 또는 아래에서 위로
    const heatTipY = baseY - bendDir * 6;
    drawHeatArrow(ctx, cx, heatTipY, heatDir, heatColor);

    const heatLbl = labels.cvsHeatLine || '직선 가열 (Line Heating)';
    ctx.font = 'bold 13px "Pretendard", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    const heatBoxW = Math.max(120, ctx.measureText(heatLbl).width + 18);
    const heatLblY = webDown ? heatTipY - 46 : heatTipY + 24;
    ctx.fillStyle = bgLabel;
    ctx.strokeStyle = heatColor;
    ctx.lineWidth = 1.4;
    ctx.fillRect(cx - heatBoxW / 2, heatLblY, heatBoxW, 23);
    ctx.strokeRect(cx - heatBoxW / 2, heatLblY, heatBoxW, 23);
    ctx.fillStyle = heatColor;
    ctx.fillText(heatLbl, cx, heatLblY + 16);

    // 5. 플랜지 폭 (B_f = L) 치수선
    const dimY = webDown ? 255 : 44;
    ctx.beginPath();
    ctx.strokeStyle = colorText;
    ctx.fillStyle = colorText;
    ctx.lineWidth = 1.5;
    ctx.moveTo(leftX, dimY);
    ctx.lineTo(rightX, dimY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(leftX, dimY); ctx.lineTo(leftX + 8, dimY - 4); ctx.lineTo(leftX + 8, dimY + 4); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(rightX, dimY); ctx.lineTo(rightX - 8, dimY - 4); ctx.lineTo(rightX - 8, dimY + 4); ctx.fill();

    const lenText = `${labels.cvsFlangeWidth || '플랜지 폭 (Bf)'}: ${L} mm`;
    const lenW = ctx.measureText(lenText).width + 20;
    ctx.fillStyle = bgLabel;
    ctx.strokeStyle = borderLabel;
    ctx.fillRect(cx - lenW / 2, dimY - 13, lenW, 26);
    ctx.strokeRect(cx - lenW / 2, dimY - 13, lenW, 26);
    ctx.fillStyle = colorText;
    ctx.fillText(lenText, cx, dimY + 5);

    // 6. 좌측 초기 꺾임량 및 우측 잔류 꺾임량 라벨
    const initTipY = baseY + bendDir * (initialMm * yScale);
    ctx.strokeStyle = colorInit;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(leftX - 8, baseY);
    ctx.lineTo(leftX - 8, initTipY);
    ctx.stroke();

    ctx.fillStyle = colorInit;
    ctx.textAlign = 'right';
    ctx.font = 'bold 13.5px "Pretendard", "Segoe UI", sans-serif';
    ctx.fillText(`${labels.cvsInit || '초기'}: ${initialMm.toFixed(1)} mm`, leftX - 14, (baseY + initTipY) / 2 + 5);

    if (Math.abs(remainingMm - initialMm) > 0.0001) {
      ctx.fillStyle = colorRem;
      ctx.textAlign = 'left';
      ctx.font = 'bold 12.5px "Pretendard", "Segoe UI", sans-serif';
      ctx.fillText(`${labels.cvsRemain || '잔류'}: ${remainingMm.toFixed(2)} mm`, rightX + 12, baseY + bendDir * 14);
    }
  }

  function drawVeeStraighteningSketch(ctx, result, labels, isDark, dims) {
    const { logicalW, logicalH } = dims;
    const L = result.L || 2000;
    const D = result.D || 1000;
    const W = result.W_heat || 50;
    const dVee = result.veeDepth || 150;
    const veeDeg = result.veeAngleDeg || 0;
    const initialMm = result.initDistortion || 0;
    const remainingMm = result.remainDistortion !== undefined ? result.remainDistortion : initialMm;
    const weldSide = result.weldSide === 'bottom' ? 'bottom' : 'top';

    const colorLine = isDark ? '#64748b' : '#3b82f6';
    const colorText = isDark ? '#f8fafc' : '#111827';
    const colorInit = isDark ? '#ff6b6b' : '#e11d48';
    const colorRem = isDark ? '#4ade80' : '#16a34a';
    const heatColor = isDark ? '#fb923c' : '#ea580c';
    const heatFill = isDark ? 'rgba(251, 146, 60, 0.34)' : 'rgba(234, 88, 12, 0.25)';
    const beamFill = isDark ? 'rgba(148, 163, 184, 0.16)' : 'rgba(71, 85, 105, 0.12)';
    const bgLabel = isDark ? '#1e293b' : '#ffffff';
    const borderLabel = isDark ? '#475569' : '#cbd5e1';

    const padX = 118;
    const drawWidth = logicalW - padX * 2;
    const ratioD = Math.max(0.08, Math.min(0.92, D / L));
    const veeX = padX + drawWidth * ratioD;
    const dirSign = weldSide === 'top' ? 1 : -1; // +1: 아래 볼록, -1: 위 볼록
    const midY = dirSign > 0 ? 136 : 178;

    const maxAbsMm = Math.max(Math.abs(initialMm), Math.abs(remainingMm), 5);
    const yScale = Math.min(4.2, 54 / maxAbsMm);
    const beamH = 44;

    // 1. 목표 직선도 기준선 (파란 점선)
    ctx.beginPath();
    ctx.strokeStyle = colorLine;
    ctx.lineWidth = 2.2;
    ctx.setLineDash([8, 6]);
    ctx.moveTo(padX, midY);
    ctx.lineTo(padX + drawWidth, midY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. 굽은 부재(Camber/Sweep) 밴드 및 중심선
    const ctrlY = midY + dirSign * (initialMm * yScale * 1.35);
    ctx.beginPath();
    ctx.moveTo(padX, midY - beamH / 2);
    ctx.quadraticCurveTo(veeX, ctrlY - beamH / 2, padX + drawWidth, midY - beamH / 2);
    ctx.lineTo(padX + drawWidth, midY + beamH / 2);
    ctx.quadraticCurveTo(veeX, ctrlY + beamH / 2, padX, midY + beamH / 2);
    ctx.closePath();
    ctx.fillStyle = beamFill;
    ctx.fill();
    ctx.strokeStyle = colorInit;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // 잔류 굽힘 중심선
    if (Math.abs(remainingMm - initialMm) > 0.0001) {
      const remCtrlY = midY + dirSign * (remainingMm * yScale * 1.35);
      ctx.beginPath();
      ctx.strokeStyle = colorRem;
      ctx.lineWidth = 2.4;
      ctx.setLineDash([6, 4]);
      ctx.moveTo(padX, midY);
      ctx.quadraticCurveTo(veeX, remCtrlY, padX + drawWidth, midY);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 3. 볼록한 외측 변에서 내측 정점을 향하는 V자 쐐기 가열 영역
    const peakCenterY = midY + dirSign * (initialMm * yScale * 0.68);
    const outerEdgeY = peakCenterY + dirSign * (beamH / 2);
    const apexY = peakCenterY - dirSign * (beamH * 0.36);
    const halfW = Math.max(14, Math.min(34, W * 0.36));

    ctx.beginPath();
    ctx.moveTo(veeX - halfW, outerEdgeY);
    ctx.lineTo(veeX + halfW, outerEdgeY);
    ctx.lineTo(veeX, apexY);
    ctx.closePath();
    ctx.fillStyle = heatFill;
    ctx.fill();
    ctx.strokeStyle = heatColor;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // 가열 화살표 (외측 -> 정점)
    drawHeatArrow(ctx, veeX, outerEdgeY + dirSign * 4, -dirSign, heatColor);

    // 4. 상단 V-가열 정보 박스
    const veeLbl = `${labels.cvsVeeZone || 'V-가열'} (W=${W}, d=${dVee}mm, θ=${veeDeg}°)`;
    ctx.font = 'bold 12.5px "Pretendard", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    const boxW = Math.max(180, ctx.measureText(veeLbl).width + 18);
    const boxX = Math.max(padX + boxW / 2 - 40, Math.min(logicalW - boxW / 2 - 12, veeX));
    const boxY = 14;
    ctx.fillStyle = bgLabel;
    ctx.strokeStyle = heatColor;
    ctx.lineWidth = 1.4;
    ctx.fillRect(boxX - boxW / 2, boxY, boxW, 24);
    ctx.strokeRect(boxX - boxW / 2, boxY, boxW, 24);
    ctx.fillStyle = heatColor;
    ctx.fillText(veeLbl, boxX, boxY + 16);

    // 5. 하단 전체 길이 치수선
    const botY = 266;
    ctx.beginPath();
    ctx.strokeStyle = colorText;
    ctx.fillStyle = colorText;
    ctx.lineWidth = 1.5;
    ctx.moveTo(padX, botY);
    ctx.lineTo(padX + drawWidth, botY);
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(padX, botY); ctx.lineTo(padX + 8, botY - 4); ctx.lineTo(padX + 8, botY + 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(padX + drawWidth, botY); ctx.lineTo(padX + drawWidth - 8, botY - 4); ctx.lineTo(padX + drawWidth - 8, botY + 4); ctx.fill();

    const lenText = `${labels.cvsLen || '길이'}: ${L} mm (D=${D})`;
    const lenW = ctx.measureText(lenText).width + 20;
    ctx.fillStyle = bgLabel;
    ctx.strokeStyle = borderLabel;
    ctx.fillRect(logicalW / 2 - lenW / 2, botY - 13, lenW, 26);
    ctx.strokeRect(logicalW / 2 - lenW / 2, botY - 13, lenW, 26);
    ctx.fillStyle = colorText;
    ctx.fillText(lenText, logicalW / 2, botY + 5);

    // 6. 좌측 초기 굽힘 & 우측 잔류 굽힘 라벨
    ctx.fillStyle = colorInit;
    ctx.textAlign = 'right';
    ctx.font = 'bold 13px "Pretendard", "Segoe UI", sans-serif';
    ctx.fillText(`${labels.cvsInit || '초기'}: ${initialMm.toFixed(1)} mm`, padX - 12, peakCenterY + 4);

    if (Math.abs(remainingMm - initialMm) > 0.0001) {
      ctx.fillStyle = colorRem;
      ctx.textAlign = 'left';
      ctx.font = 'bold 12.5px "Pretendard", "Segoe UI", sans-serif';
      ctx.fillText(`${labels.cvsRemain || '잔류'}: ${remainingMm.toFixed(2)} mm`, padX + drawWidth + 10, midY + 4);
    }
  }

  function drawSpotFlatnessSketch(ctx, result, labels, isDark, dims) {
    const { logicalW, logicalH } = dims;
    const W = result.W_heat || 50;
    const pitch = result.spotPitchMm || Math.round(W * 2.5);
    const initialMm = result.initDistortion || 0;
    const remainingMm = result.remainDistortion !== undefined ? result.remainDistortion : initialMm;

    const colorLine = isDark ? '#64748b' : '#3b82f6';
    const colorText = isDark ? '#f8fafc' : '#111827';
    const colorInit = isDark ? '#ff6b6b' : '#e11d48';
    const colorRem = isDark ? '#4ade80' : '#16a34a';
    const heatColor = isDark ? '#fb923c' : '#ea580c';
    const heatFill = isDark ? 'rgba(251, 146, 60, 0.36)' : 'rgba(234, 88, 12, 0.28)';
    const plateFill = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(71, 85, 105, 0.09)';
    const plateStroke = isDark ? '#94a3b8' : '#475569';
    const bgLabel = isDark ? '#1e293b' : '#ffffff';
    const borderLabel = isDark ? '#475569' : '#cbd5e1';

    // === 좌측: 평면도 (Top View - 배부름 영역 + 지그재그 스폿 배열) ===
    const pX = 36, pY = 48, pW = 290, pH = 195;
    ctx.fillStyle = plateFill;
    ctx.strokeStyle = plateStroke;
    ctx.lineWidth = 1.8;
    ctx.fillRect(pX, pY, pW, pH);
    ctx.strokeRect(pX, pY, pW, pH);

    // 배부름 등고선 타원
    const pCx = pX + pW / 2;
    const pCy = pY + pH / 2;
    [ [108, 68], [68, 42] ].forEach(([rx, ry]) => {
      ctx.beginPath();
      ctx.strokeStyle = colorInit;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 4]);
      ctx.ellipse(pCx, pCy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // 계산된 권장 스폿 개수 기반 지그재그 원형 스폿 가열 패턴
    const totalSpots = (result.spotLayout && result.spotLayout.totalSpots > 0)
      ? result.spotLayout.totalSpots
      : Math.max(0, result.recCycles || 0);
    const drawCount = Math.min(totalSpots, 24);
    const spots = [];
    if (drawCount === 1) {
      spots.push([pCx, pCy]);
    } else if (drawCount === 2) {
      spots.push([pCx - 38, pCy], [pCx + 38, pCy]);
    } else if (drawCount === 3) {
      spots.push([pCx, pCy - 22], [pCx - 40, pCy + 18], [pCx + 40, pCy + 18]);
    } else if (drawCount === 4) {
      spots.push(
        [pCx - 36, pCy - 20], [pCx + 36, pCy - 20],
        [pCx - 18, pCy + 20], [pCx + 54, pCy + 20]
      );
      // 중앙 정렬 보정
      spots.forEach((pt) => { pt[0] -= 9; });
    } else if (drawCount > 4) {
      const rows = Math.min(4, Math.max(2, Math.round(Math.sqrt(drawCount / 1.6))));
      const baseCols = Math.ceil(drawCount / rows);
      const xSpan = Math.min(180, (baseCols - 1) * 44);
      const ySpan = Math.min(104, (rows - 1) * 34);
      const dx = baseCols > 1 ? xSpan / (baseCols - 1) : 0;
      const dy = rows > 1 ? ySpan / (rows - 1) : 0;
      let left = drawCount;
      for (let r = 0; r < rows && left > 0; r++) {
        const cnt = Math.min(left, Math.ceil(left / (rows - r)));
        const rowW = (cnt - 1) * dx;
        const stagger = (r % 2 === 1 && cnt < baseCols) ? 0 : (r % 2 === 1 ? dx * 0.22 : -dx * 0.11);
        const startX = pCx - rowW / 2 + stagger;
        const sy = pCy - ySpan / 2 + r * dy;
        for (let c = 0; c < cnt; c++) {
          spots.push([startX + c * dx, sy]);
        }
        left -= cnt;
      }
    }
    const spotR = drawCount > 12 ? 7 : 9.5;
    spots.forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.fillStyle = heatFill;
      ctx.strokeStyle = heatColor;
      ctx.lineWidth = 2;
      ctx.arc(sx, sy, spotR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // 평면도 제목 및 스폿 치수 라벨
    ctx.font = 'bold 13px "Pretendard", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = colorText;
    ctx.fillText(labels.cvsTopView || '평면도 (스폿 배열)', pCx, 30);

    const cntTxt = totalSpots > 0 ? ` · ${totalSpots}${labels.spotUnit ? ' ' + labels.spotUnit : ''}` : '';
    const pitchLbl = `Ø${W} mm · ${labels.cvsSpotPitch || '피치'} ≈ ${pitch} mm${cntTxt}`;
    const pitchW = ctx.measureText(pitchLbl).width + 16;
    ctx.fillStyle = bgLabel;
    ctx.strokeStyle = heatColor;
    ctx.lineWidth = 1.2;
    ctx.fillRect(pCx - pitchW / 2, pY + pH + 14, pitchW, 24);
    ctx.strokeRect(pCx - pitchW / 2, pY + pH + 14, pitchW, 24);
    ctx.fillStyle = heatColor;
    ctx.fillText(pitchLbl, pCx, pY + pH + 30);

    // === 우측: 단면도 (Side View - 배부름 요철 및 평탄도 회복) ===
    const sX = 375, sW = 285, baseY = 188;
    const sCx = sX + sW / 2;
    const maxAbsMm = Math.max(Math.abs(initialMm), Math.abs(remainingMm), 5);
    const yScale = Math.min(5.0, 74 / maxAbsMm);

    ctx.fillStyle = colorText;
    ctx.font = 'bold 13px "Pretendard", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(labels.cvsSideView || '단면도 (평탄도 회복)', sCx, 30);

    // 평탄 기준선
    ctx.beginPath();
    ctx.strokeStyle = colorLine;
    ctx.lineWidth = 2.2;
    ctx.setLineDash([8, 6]);
    ctx.moveTo(sX, baseY);
    ctx.lineTo(sX + sW, baseY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 초기 배부름 곡선 (적색 실선)
    const initCtrlY = baseY - initialMm * yScale * 1.45;
    ctx.beginPath();
    ctx.strokeStyle = colorInit;
    ctx.lineWidth = 3.5;
    ctx.moveTo(sX, baseY);
    ctx.quadraticCurveTo(sCx, initCtrlY, sX + sW, baseY);
    ctx.stroke();

    // 잔류 요철 곡선 (초록 점선)
    if (Math.abs(remainingMm - initialMm) > 0.0001) {
      const remCtrlY = baseY - remainingMm * yScale * 1.45;
      ctx.beginPath();
      ctx.strokeStyle = colorRem;
      ctx.lineWidth = 2.4;
      ctx.setLineDash([6, 4]);
      ctx.moveTo(sX, baseY);
      ctx.quadraticCurveTo(sCx, remCtrlY, sX + sW, baseY);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 상부 볼록면 스폿 가열 화살표 3개
    const peakY = Math.max(66, baseY - initialMm * yScale * 0.72);
    [-34, 0, 34].forEach((dx) => {
      drawHeatArrow(ctx, sCx + dx, peakY - 4, 1, heatColor);
    });

    // 초기/잔류 라벨
    const infoY = baseY + 34;
    const initTxt = `${labels.cvsInit || '초기'}: ${initialMm.toFixed(1)} mm`;
    const remTxt = `${labels.cvsRemain || '잔류'}: ${remainingMm.toFixed(2)} mm`;
    ctx.font = 'bold 12.5px "Pretendard", "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = colorInit;
    ctx.fillText(initTxt, sX + 8, infoY);

    ctx.textAlign = 'right';
    ctx.fillStyle = colorRem;
    ctx.fillText(remTxt, sX + sW - 8, infoY);
  }

  function drawStraighteningSketch(canvas, result, labels, isDark) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const logicalW = 700;
    const logicalH = 305;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (canvas.width !== logicalW * dpr || canvas.height !== logicalH * dpr) {
      canvas.width = logicalW * dpr;
      canvas.height = logicalH * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, logicalW, logicalH);

    if (result.heatingPattern === 'vee') {
      drawVeeStraighteningSketch(ctx, result, labels, isDark, { logicalW, logicalH });
      ctx.restore();
      return;
    }
    if (result.heatingPattern === 'spot') {
      drawSpotFlatnessSketch(ctx, result, labels, isDark, { logicalW, logicalH });
      ctx.restore();
      return;
    }
    if (result.structureType === 'flange') {
      drawFlangeCuppingSketch(ctx, result, labels, isDark, { logicalW, logicalH });
      ctx.restore();
      return;
    }

    const L = result.L || 2000;
    const D = result.D || 0;
    const initialMm = result.initDistortion || 0;
    const remainingMm = result.remainDistortion !== undefined ? result.remainDistortion : initialMm;
    const structType = result.structureType || 'free';
    const weldSide = result.weldSide === 'bottom' ? 'bottom' : 'top';

    // 상면 용접('top'): 상부 수축 -> 중앙 하향 처짐 (+1, Sagging)
    // 하면 용접('bottom'): 하부 수축 -> 중앙 상향 솟음 (-1, Hogging)
    const dirSign = weldSide === 'top' ? 1 : -1;
    const isDownward = dirSign > 0;

    const padX = 125;
    const drawWidth = logicalW - (padX * 2);
    const midY = isDownward ? 142 : 206;
    const ratioD = Math.max(0, Math.min(1, D / L));
    const weldX = padX + (drawWidth * ratioD);

    const maxAbsMm = Math.max(Math.abs(initialMm), Math.abs(remainingMm), 5);
    const yScale = Math.min(4.6, 68 / maxAbsMm);

    const colorLine = isDark ? '#64748b' : '#3b82f6';
    const colorText = isDark ? '#f8fafc' : '#111827';
    const colorInit = isDark ? '#ff6b6b' : '#e11d48';
    const colorRem = isDark ? '#4ade80' : '#16a34a';
    const colorWeld = isDark ? '#fb923c' : '#d35400';
    const bgLabel = isDark ? '#1e293b' : '#ffffff';
    const borderLabel = isDark ? '#475569' : '#cbd5e1';

    // 1. 기준선 (Zero Line)
    ctx.beginPath();
    ctx.strokeStyle = colorLine;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 6]);
    ctx.moveTo(padX, midY);
    ctx.lineTo(padX + drawWidth, midY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. 처짐 곡선
    function drawDeflection(mm, color, width, isDashed) {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (isDashed) ctx.setLineDash([6, 4]);
      ctx.moveTo(padX, midY);
      const ctrlY = midY + dirSign * (mm * yScale * 1.45);
      ctx.quadraticCurveTo(weldX, ctrlY, padX + drawWidth, midY);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    drawDeflection(initialMm, colorInit, 3.5, false);
    if (Math.abs(remainingMm - initialMm) > 0.0001) {
      drawDeflection(remainingMm, colorRem, 2.5, true);
    }

    const rawPeakY = midY + dirSign * (initialMm * yScale * 0.72);
    const peakY = isDownward
      ? Math.min(220, Math.max(midY + 10, rawPeakY))
      : Math.max(82, Math.min(midY - 12, rawPeakY));

    // 3. 구조물 형상별 오버레이 & 가열 방향 화살표
    drawStructureOverlay(ctx, structType, {
      padX, drawWidth, midY, weldX, peakY,
      weldSide, dirSign, isDark, colorWeld,
      webThickness: result.webThickness, t: result.t
    });

    // 4. 용접부 포인트 마커 (연속 용접선 구조물인 tbar/hbeam/box는 점 대신 가열 밴드 라인으로 표시)
    const isLineWeldStruct = (structType === 'tbar' || structType === 'hbeam' || structType === 'box');
    const heatingPattern = result.heatingPattern || 'line';
    if (isLineWeldStruct) {
      ctx.beginPath();
      ctx.strokeStyle = colorWeld;
      ctx.lineWidth = 4;
      ctx.moveTo(weldX - 14, peakY);
      ctx.lineTo(weldX + 14, peakY);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.fillStyle = colorWeld;
      ctx.strokeStyle = isDark ? '#ffffff' : '#111827';
      ctx.lineWidth = 2;
      ctx.arc(weldX, peakY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    drawHeatingPatternMark(ctx, heatingPattern, weldX, peakY, dirSign, isDark);

    // 5. 용접부 텍스트 박스
    const labelTopY = isDownward ? 12 : Math.max(12, peakY - 68);
    const weldLabel = labels.cvsWeld || '용접부';
    ctx.font = 'bold 13.5px "Pretendard", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    const weldBoxW = Math.max(62, ctx.measureText(weldLabel).width + 16);
    ctx.fillStyle = bgLabel;
    ctx.strokeStyle = borderLabel;
    ctx.lineWidth = 1.2;
    ctx.fillRect(weldX - weldBoxW / 2, labelTopY, weldBoxW, 23);
    ctx.strokeRect(weldX - weldBoxW / 2, labelTopY, weldBoxW, 23);
    ctx.fillStyle = colorText;
    ctx.fillText(weldLabel, weldX, labelTopY + 16);

    // 6. 상단 용접부 거리 치수선
    if (weldX - padX > 24) {
      const dimY = labelTopY + 34;
      ctx.beginPath();
      ctx.strokeStyle = colorText;
      ctx.fillStyle = colorText;
      ctx.lineWidth = 1.4;
      ctx.moveTo(padX, dimY);
      ctx.lineTo(weldX, dimY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(padX, dimY);
      ctx.lineTo(padX + 7, dimY - 3.5);
      ctx.lineTo(padX + 7, dimY + 3.5);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(weldX, dimY);
      ctx.lineTo(weldX - 7, dimY - 3.5);
      ctx.lineTo(weldX - 7, dimY + 3.5);
      ctx.fill();

      const distText = `${labels.cvsDist || '거리'}: ${D} mm`;
      ctx.font = 'bold 12px "Pretendard", "Segoe UI", sans-serif';
      const distWidth = ctx.measureText(distText).width + 12;
      const distX = padX + (weldX - padX) / 2;
      ctx.fillStyle = bgLabel;
      ctx.fillRect(distX - distWidth / 2, dimY - 9, distWidth, 18);
      ctx.fillStyle = colorText;
      ctx.fillText(distText, distX, dimY + 4);
    }

    // 7. 하단 전체 길이 치수선
    const botY = isDownward ? Math.max(midY + 46, peakY + 44) : midY + 42;
    ctx.beginPath();
    ctx.strokeStyle = colorText;
    ctx.fillStyle = colorText;
    ctx.lineWidth = 1.5;
    ctx.moveTo(padX, botY);
    ctx.lineTo(padX + drawWidth, botY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(padX, botY);
    ctx.lineTo(padX + 8, botY - 4);
    ctx.lineTo(padX + 8, botY + 4);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(padX + drawWidth, botY);
    ctx.lineTo(padX + drawWidth - 8, botY - 4);
    ctx.lineTo(padX + drawWidth - 8, botY + 4);
    ctx.fill();

    const lenText = `${labels.cvsLen || '길이'}: ${L} mm`;
    ctx.font = 'bold 13px "Pretendard", "Segoe UI", sans-serif';
    const lenWidth = ctx.measureText(lenText).width + 20;
    ctx.fillStyle = bgLabel;
    ctx.strokeStyle = borderLabel;
    ctx.fillRect(padX + drawWidth / 2 - lenWidth / 2, botY - 13, lenWidth, 26);
    ctx.strokeRect(padX + drawWidth / 2 - lenWidth / 2, botY - 13, lenWidth, 26);
    ctx.fillStyle = colorText;
    ctx.fillText(lenText, padX + drawWidth / 2, botY + 5);

    // 8. 좌측 초기 처짐 및 우측 잔류 처짐 라벨
    ctx.fillStyle = colorInit;
    ctx.textAlign = 'right';
    ctx.font = 'bold 13.5px "Pretendard", "Segoe UI", sans-serif';
    ctx.fillText(`${labels.cvsInit || '초기'}: ${initialMm.toFixed(1)} mm`, padX - 14, peakY + 4);
    ctx.beginPath();
    ctx.strokeStyle = colorInit;
    ctx.lineWidth = 2.5;
    ctx.moveTo(padX - 7, midY);
    ctx.lineTo(padX - 7, peakY);
    ctx.stroke();

    if (Math.abs(remainingMm - initialMm) > 0.0001) {
      ctx.fillStyle = colorRem;
      ctx.textAlign = 'left';
      ctx.font = 'bold 12.5px "Pretendard", "Segoe UI", sans-serif';
      const hasInset = (structType === 'tubular' || structType === 'tbar' || structType === 'hbeam' || structType === 'box');
      const remY = hasInset ? midY + 34 : midY + (isDownward ? 14 : -6);
      ctx.fillText(`${labels.cvsRemain || '잔류'}: ${remainingMm.toFixed(2)} mm`, padX + drawWidth + 10, remY);
    }

    ctx.restore();
  }

  root.HSCSketch = { draw: drawStraighteningSketch };
})(typeof window !== 'undefined' ? window : globalThis);
