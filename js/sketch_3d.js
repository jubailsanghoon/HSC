/**
 * HSC - Interactive 3D Straightening Behavior Renderer
 * Pure HTML5 Canvas 3D engine (zero external dependencies, offline PWA ready)
 * Supports mouse/touch 360-deg orbit rotation, wheel zoom, and all 9 structure types.
 */
(function (root) {
  'use strict';

  function rotPoint(p, yaw, pitch) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = p[0] * cy + p[2] * sy;
    const z1 = -p[0] * sy + p[2] * cy;
    const y1 = p[1];
    const y2 = y1 * cp - z1 * sp;
    const z2 = y1 * sp + z1 * cp;
    return [x1, y2, z2];
  }

  function project(p, cx, cy, scale, dist) {
    const d = dist || 520;
    const f = d / Math.max(80, d - p[2]);
    return [cx + p[0] * scale * f, cy + p[1] * scale * f, p[2]];
  }

  function addQuad(faces, pts3d, fill, stroke, zBias) {
    const z = (pts3d[0][2] + pts3d[1][2] + pts3d[2][2] + pts3d[3][2]) / 4 + (zBias || 0);
    faces.push({ type: 'quad', pts: pts3d, fill, stroke, z });
  }

  function addBox(faces, x0, x1, y0, y1, z0, z1, fill, stroke, zBias) {
    const v = [
      [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
      [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]
    ];
    const quads = [
      [0, 1, 2, 3], [4, 5, 6, 7],
      [0, 1, 5, 4], [3, 2, 6, 7],
      [0, 3, 7, 4], [1, 2, 6, 5]
    ];
    quads.forEach((q) => addQuad(faces, q.map((i) => v[i]), fill, stroke, zBias));
  }

  function bendOffset(x, halfLen, weldX, dirSign, bendAmp) {
    const t = (x + halfLen) / (2 * halfLen);
    const w = (weldX + halfLen) / (2 * halfLen);
    let shape = 0;
    if (w <= 0.01 || w >= 0.99) {
      shape = Math.sin(Math.PI * t);
    } else if (t <= w) {
      shape = Math.sin((Math.PI / 2) * (t / w));
    } else {
      shape = Math.sin((Math.PI / 2) * ((1 - t) / (1 - w)));
    }
    return dirSign * bendAmp * shape;
  }

  function buildBentBeamBox(faces, halfLen, yOff0, yOff1, z0, z1, weldX, dirSign, bendAmp, fill, stroke, segs) {
    const n = segs || 10;
    const rings = [];
    for (let i = 0; i <= n; i++) {
      const x = -halfLen + (2 * halfLen * i) / n;
      const dy = bendOffset(x, halfLen, weldX, dirSign, bendAmp);
      rings.push([
        [x, dy + yOff0, z0], [x, dy + yOff0, z1],
        [x, dy + yOff1, z1], [x, dy + yOff1, z0]
      ]);
    }
    for (let i = 0; i < n; i++) {
      const r0 = rings[i], r1 = rings[i + 1];
      addQuad(faces, [r0[0], r1[0], r1[1], r0[1]], fill, stroke); // top
      addQuad(faces, [r0[3], r1[3], r1[2], r0[2]], fill, stroke); // bottom
      addQuad(faces, [r0[1], r1[1], r1[2], r0[2]], fill, stroke); // front
      addQuad(faces, [r0[0], r1[0], r1[3], r0[3]], fill, stroke); // back
    }
    addQuad(faces, rings[0], fill, stroke);
    addQuad(faces, rings[n], fill, stroke);
  }

  function addBentLine(faces, halfLen, yOff, zPos, weldX, dirSign, bendAmp, stroke, width, zBias, steps = 10) {
    for (let i = 0; i < steps; i++) {
      const x0 = -halfLen + (2 * halfLen * i) / steps;
      const x1 = -halfLen + (2 * halfLen * (i + 1)) / steps;
      const dy0 = bendOffset(x0, halfLen, weldX, dirSign, bendAmp);
      const dy1 = bendOffset(x1, halfLen, weldX, dirSign, bendAmp);
      faces.push({
        type: 'line',
        p0: [x0, yOff + dy0, zPos],
        p1: [x1, yOff + dy1, zPos],
        stroke,
        width: width || 3,
        z: zBias || 6
      });
    }
  }

  function buildFlangeCupping3D(faces, halfLen, halfW, thick, dirSign, cupAmp, fill, stiffFill, stroke) {
    // 플랜지 꺾임(Flange Cupping): X축 길이 방향, Z축 폭(Bf) 방향으로 양 날개가 꺾인 형태
    const segsZ = 10;
    const topPts = [];
    const botPts = [];
    for (let j = 0; j <= segsZ; j++) {
      const z = -halfW + (2 * halfW * j) / segsZ;
      const norm = Math.abs(z) / halfW; // 중앙 0 -> 양 날개 1
      const dy = dirSign * cupAmp * norm;
      topPts.push([[-halfLen, dy - thick / 2, z], [halfLen, dy - thick / 2, z]]);
      botPts.push([[-halfLen, dy + thick / 2, z], [halfLen, dy + thick / 2, z]]);
    }
    for (let j = 0; j < segsZ; j++) {
      addQuad(faces, [topPts[j][0], topPts[j][1], topPts[j + 1][1], topPts[j + 1][0]], fill, stroke);
      addQuad(faces, [botPts[j][0], botPts[j][1], botPts[j + 1][1], botPts[j + 1][0]], fill, stroke);
      addQuad(faces, [topPts[j][1], topPts[j + 1][1], botPts[j + 1][1], botPts[j][1]], fill, stroke);
      addQuad(faces, [topPts[j][0], topPts[j + 1][0], botPts[j + 1][0], botPts[j][0]], fill, stroke);
    }
    addQuad(faces, [topPts[0][0], topPts[0][1], botPts[0][1], botPts[0][0]], fill, stroke);
    addQuad(faces, [topPts[segsZ][0], topPts[segsZ][1], botPts[segsZ][1], botPts[segsZ][0]], fill, stroke);

    // 중앙 웨브 (꺾임 쪽)
    const webY0 = dirSign > 0 ? thick / 2 : -thick / 2 - 34;
    const webY1 = dirSign > 0 ? thick / 2 + 34 : -thick / 2;
    addBox(faces, -halfLen, halfLen, webY0, webY1, -5, 5, stiffFill, stroke);
  }

  function buildCylinder(faces, halfLen, radius, weldX, dirSign, bendAmp, fill, stroke) {
    const segsX = 10;
    const segsR = 16;
    const rings = [];
    for (let i = 0; i <= segsX; i++) {
      const x = -halfLen + (2 * halfLen * i) / segsX;
      const dy = bendOffset(x, halfLen, weldX, dirSign, bendAmp);
      const ring = [];
      for (let j = 0; j <= segsR; j++) {
        const ang = (Math.PI * 2 * j) / segsR;
        ring.push([x, dy + Math.sin(ang) * radius, Math.cos(ang) * radius]);
      }
      rings.push(ring);
    }
    for (let i = 0; i < segsX; i++) {
      for (let j = 0; j < segsR; j++) {
        addQuad(faces, [rings[i][j], rings[i + 1][j], rings[i + 1][j + 1], rings[i][j + 1]], fill, stroke);
      }
    }
  }

  function draw(canvas, result, labels, isDark, viewState) {
    if (!canvas || !result) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? Math.min(window.devicePixelRatio, 2) : 1;
    const rect = canvas.getBoundingClientRect();
    const logicalW = rect.width > 50 ? rect.width : 640;
    const logicalH = 260;

    if (canvas.width !== Math.round(logicalW * dpr) || canvas.height !== Math.round(logicalH * dpr)) {
      canvas.width = Math.round(logicalW * dpr);
      canvas.height = Math.round(logicalH * dpr);
      canvas.style.height = logicalH + 'px';
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, logicalW, logicalH);

    const yaw = (viewState && typeof viewState.yaw === 'number') ? viewState.yaw : -0.52;
    const pitch = (viewState && typeof viewState.pitch === 'number') ? viewState.pitch : 0.42;
    const zoom = (viewState && typeof viewState.zoom === 'number') ? viewState.zoom : 1.0;

    const cx = logicalW / 2;
    const cy = logicalH / 2 + 4;
    const scale = Math.min(logicalW / 320, 1.35) * zoom;

    const structType = result.structureType || 'free';
    const pattern = result.heatingPattern || 'line';
    const dirSign = result.weldSide === 'bottom' ? -1 : 1;
    const L = result.L || 2000;
    const D = result.D !== undefined ? result.D : L / 2;
    const halfLen = 115;
    const widthRatio = result.memberWidth ? Math.max(0.35, Math.min(0.85, result.memberWidth / L)) : 0.5;
    const halfW = structType === 'flange' ? 62 : Math.round(halfLen * widthRatio);
    const thick = Math.max(9, Math.min(24, (result.t || 15) * 0.72));
    const weldX = -halfLen + (2 * halfLen * Math.max(0, Math.min(1, D / L)));
    const bendAmp = Math.min(22, Math.max(5, (result.initDistortion || 10) * 1.3));

    const steelFill = isDark ? 'rgba(100, 116, 139, 0.85)' : 'rgba(203, 213, 225, 0.92)';
    const steelStroke = isDark ? '#94a3b8' : '#475569';
    const stiffFill = isDark ? 'rgba(71, 85, 105, 0.92)' : 'rgba(148, 163, 184, 0.92)';
    const clampFill = isDark ? '#64748b' : '#334155';
    const heatFill = isDark ? 'rgba(251, 146, 60, 0.72)' : 'rgba(234, 88, 12, 0.68)';
    const heatStroke = '#ea580c';
    const weldColor = '#e11d48';
    const colorText = isDark ? '#f8fafc' : '#111827';
    const colorMuted = isDark ? '#94a3b8' : '#64748b';

    const faces = [];

    if (structType === 'tubular') {
      buildCylinder(faces, halfLen, 40, weldX, dirSign, bendAmp * 0.65, steelFill, steelStroke);
    } else if (structType === 'box') {
      const boxH = 54;
      buildBentBeamBox(faces, halfLen, -boxH / 2, -boxH / 2 + 9, -halfW, halfW, weldX, dirSign, bendAmp * 0.6, steelFill, steelStroke);
      buildBentBeamBox(faces, halfLen, boxH / 2 - 9, boxH / 2, -halfW, halfW, weldX, dirSign, bendAmp * 0.6, steelFill, steelStroke);
      buildBentBeamBox(faces, halfLen, -boxH / 2 + 9, boxH / 2 - 9, -halfW, -halfW + 9, weldX, dirSign, bendAmp * 0.6, stiffFill, steelStroke);
      buildBentBeamBox(faces, halfLen, -boxH / 2 + 9, boxH / 2 - 9, halfW - 9, halfW, weldX, dirSign, bendAmp * 0.6, stiffFill, steelStroke);
    } else if (structType === 'hbeam' || structType === 'tbar') {
      const beamH = 54;
      const tfPx = Math.max(5, Math.min(16, (result.t || 15) * 0.5));
      const twHalf = Math.max(2, Math.min(9, ((result.webThickness || result.t || 10) * 0.55) / 2));
      if (structType === 'hbeam') {
        buildBentBeamBox(faces, halfLen, -beamH / 2, -beamH / 2 + tfPx, -halfW, halfW, weldX, dirSign, bendAmp * 0.65, steelFill, steelStroke);
      }
      const webTop = structType === 'hbeam' ? -beamH / 2 + tfPx : -beamH / 2;
      buildBentBeamBox(faces, halfLen, webTop, beamH / 2 - tfPx, -twHalf, twHalf, weldX, dirSign, bendAmp * 0.65, stiffFill, steelStroke);
      buildBentBeamBox(faces, halfLen, beamH / 2 - tfPx, beamH / 2, -halfW, halfW, weldX, dirSign, bendAmp * 0.65, steelFill, steelStroke);
    } else if (structType === 'flange') {
      // 플랜지 꺾임: Z축 양 날개가 웨브 쪽(-stiffDir)으로 꺾이는 거동
      const cupDir = result.weldSide === 'bottom' ? 1 : -1;
      buildFlangeCupping3D(faces, halfLen, halfW, thick, cupDir, Math.min(18, bendAmp * 0.85), steelFill, stiffFill, steelStroke);
    } else {
      // free, panel, tjoint, clamped
      buildBentBeamBox(faces, halfLen, -thick / 2, thick / 2, -halfW, halfW, weldX, dirSign, bendAmp, steelFill, steelStroke, 12);
      if (structType === 'panel') {
        const ribDir = result.weldSide === 'bottom' ? 1 : -1;
        const ribY0 = ribDir > 0 ? thick / 2 : -thick / 2 - 20;
        const ribY1 = ribDir > 0 ? thick / 2 + 20 : -thick / 2;
        [-halfW * 0.55, halfW * 0.55].forEach((rz) => {
          buildBentBeamBox(faces, halfLen, ribY0, ribY1, rz - 3, rz + 3, weldX, dirSign, bendAmp, stiffFill, steelStroke, 12);
        });
      } else if (structType === 'tjoint') {
        const ribDir = result.weldSide === 'bottom' ? 1 : -1;
        const dy = bendOffset(weldX, halfLen, weldX, dirSign, bendAmp);
        const ribY0 = ribDir > 0 ? dy + thick / 2 : dy - thick / 2 - 34;
        const ribY1 = ribDir > 0 ? dy + thick / 2 + 34 : dy - thick / 2;
        addBox(faces, weldX - 5, weldX + 5, ribY0, ribY1, -halfW, halfW, stiffFill, steelStroke, 1);
      } else if (structType === 'clamped') {
        // Strongback 강제 구속 지그 (양 끝단 고정 클램프 블록 + 상부 구속 빔)
        [-halfLen + 14, halfLen - 14].forEach((cxPos) => {
          addBox(faces, cxPos - 7, cxPos + 7, -thick / 2 - 16, thick / 2 + 10, -halfW - 4, halfW + 4, clampFill, steelStroke, 2);
        });
        addBox(faces, -halfLen + 6, halfLen - 6, -thick / 2 - 22, -thick / 2 - 14, -10, 10, clampFill, steelStroke, 2);
      }
    }

    // 가열 영역 및 용접선 3D 오버레이
    let hy = 0;
    let wy = 0;
    if (structType === 'flange') {
      const cupDir = result.weldSide === 'bottom' ? 1 : -1;
      // 웨브 반대쪽 플랜지 외면 중앙선 가열
      hy = cupDir > 0 ? (-thick / 2 - 1) : (thick / 2 + 1);
      wy = -hy;
      addQuad(faces, [
        [-halfLen + 6, hy, -8], [halfLen - 6, hy, -8],
        [halfLen - 6, hy, 8], [-halfLen + 6, hy, 8]
      ], heatFill, heatStroke, 5);
      [-5.5, 5.5].forEach((zs) => {
        faces.push({
          type: 'line',
          p0: [-halfLen, wy, zs],
          p1: [halfLen, wy, zs],
          stroke: weldColor,
          width: 3,
          z: 6
        });
      });
    } else {
      const baseAmp = (structType === 'box') ? bendAmp * 0.6 : (structType === 'hbeam' || structType === 'tbar' || structType === 'tubular') ? bendAmp * 0.65 : bendAmp;
      const baseDy = bendOffset(weldX, halfLen, weldX, dirSign, baseAmp);
      const surfOffset = (structType === 'box' || structType === 'hbeam' || structType === 'tbar') ? 28 : (structType === 'tubular' ? 41 : thick / 2 + 1.5);
      hy = baseDy + (dirSign > 0 ? surfOffset : -surfOffset);
      wy = baseDy + (dirSign > 0 ? -surfOffset : surfOffset);

      if (pattern === 'line') {
        if (structType === 'tbar') {
          const twHalf = Math.max(2, Math.min(9, ((result.webThickness || result.t || 10) * 0.55) / 2));
          const steps = 8;
          const xStart = -halfLen + 10;
          const xEnd = halfLen - 10;
          for (let i = 0; i < steps; i++) {
            const x0 = xStart + ((xEnd - xStart) * i) / steps;
            const x1 = xStart + ((xEnd - xStart) * (i + 1)) / steps;
            const dy0 = bendOffset(x0, halfLen, weldX, dirSign, baseAmp);
            const dy1 = bendOffset(x1, halfLen, weldX, dirSign, baseAmp);
            if (dirSign < 0) {
              // 웨브 상단 자유단 모서리 및 양 측면을 따라 길이 방향 선상 가열
              const yTop0 = -27 + dy0;
              const yTop1 = -27 + dy1;
              [-twHalf - 0.6, twHalf + 0.6].forEach((zs) => {
                addQuad(faces, [
                  [x0, yTop0, zs], [x1, yTop1, zs],
                  [x1, yTop1 + 7, zs], [x0, yTop0 + 7, zs]
                ], heatFill, heatStroke, 6);
              });
              addQuad(faces, [
                [x0, yTop0 - 0.6, -twHalf], [x1, yTop1 - 0.6, -twHalf],
                [x1, yTop1 - 0.6, twHalf], [x0, yTop0 - 0.6, twHalf]
              ], heatFill, heatStroke, 6);
            } else {
              // 하단 플랜지 외면을 따라 길이 방향 선상 가열
              const yBot0 = 27.6 + dy0;
              const yBot1 = 27.6 + dy1;
              addQuad(faces, [
                [x0, yBot0, -10], [x1, yBot1, -10],
                [x1, yBot1, 10], [x0, yBot0, 10]
              ], heatFill, heatStroke, 6);
            }
          }
        } else if (structType === 'hbeam' || structType === 'box') {
          const steps = 8;
          const xStart = -halfLen + 10;
          const xEnd = halfLen - 10;
          const yOff = dirSign < 0 ? -27.6 : 27.6;
          for (let i = 0; i < steps; i++) {
            const x0 = xStart + ((xEnd - xStart) * i) / steps;
            const x1 = xStart + ((xEnd - xStart) * (i + 1)) / steps;
            const dy0 = bendOffset(x0, halfLen, weldX, dirSign, baseAmp);
            const dy1 = bendOffset(x1, halfLen, weldX, dirSign, baseAmp);
            addQuad(faces, [
              [x0, yOff + dy0, -10], [x1, yOff + dy1, -10],
              [x1, yOff + dy1, 10], [x0, yOff + dy0, 10]
            ], heatFill, heatStroke, 6);
          }
        } else {
          addQuad(faces, [
            [weldX - 8, hy, -halfW + 4], [weldX + 8, hy, -halfW + 4],
            [weldX + 8, hy, halfW - 4], [weldX - 8, hy, halfW - 4]
          ], heatFill, heatStroke, 4);
        }
      } else if (pattern === 'vee') {
        if (structType === 'tbar' || structType === 'hbeam' || structType === 'box') {
          const tfPx = Math.max(5, Math.min(16, (result.t || 15) * 0.5));
          const twHalf = Math.max(2, Math.min(9, ((result.webThickness || result.t || 10) * 0.55) / 2));
          const webTopY = structType === 'tbar' ? -27 : (-27 + tfPx);
          const webBotY = 27 - tfPx;
          const webH = Math.max(14, webBotY - webTopY);
          const vH = Math.min(webH, Math.max(webH * 0.65, webH * ((result.veeDepth || 150) / 250)));
          const yBaseOff = dirSign < 0 ? webTopY : webBotY;
          const yApexOff = dirSign < 0 ? (webTopY + vH) : (webBotY - vH);
          const veeCount = Math.min(3, Math.max(1, Math.round(result.recCycles || 1)));
          const offsets = veeCount === 1 ? [0] : (veeCount === 2 ? [-18, 18] : [-32, 0, 32]);
          const zSides = structType === 'box' ? [-(halfW + 0.6), halfW + 0.6] : [-(twHalf + 0.6), twHalf + 0.6];
          offsets.forEach((off) => {
            const vx = Math.max(-halfLen + 16, Math.min(halfLen - 16, weldX + off));
            const vdy = bendOffset(vx, halfLen, weldX, dirSign, baseAmp);
            zSides.forEach((zs) => {
              addQuad(faces, [
                [vx - 11, yBaseOff + vdy, zs],
                [vx + 11, yBaseOff + vdy, zs],
                [vx + 1, yApexOff + vdy, zs],
                [vx - 1, yApexOff + vdy, zs]
              ], heatFill, heatStroke, 6);
            });
          });
        } else {
          const vDepth = Math.min(halfW * 1.65, Math.max(24, (result.veeDepth || 150) * 0.35));
          addQuad(faces, [
            [weldX - 16, hy, halfW - 2], [weldX + 16, hy, halfW - 2],
            [weldX + 1, hy, halfW - 2 - vDepth], [weldX - 1, hy, halfW - 2 - vDepth]
          ], heatFill, heatStroke, 5);
        }
      } else if (pattern === 'spot') {
        const spotCount = Math.min(9, Math.max(1, (result.spotLayout && result.spotLayout.totalSpots) || result.recCycles || 4));
        const twHalf = Math.max(2, Math.min(9, ((result.webThickness || result.t || 10) * 0.55) / 2));
        for (let i = 0; i < spotCount; i++) {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const sx = Math.max(-halfLen + 10, Math.min(halfLen - 10, weldX + (col - 1) * 26 + (row % 2 === 1 ? 10 : -5)));
          const sdy = bendOffset(sx, halfLen, weldX, dirSign, baseAmp);
          if (structType === 'tbar' && dirSign < 0) {
            const sy = -27 + sdy + row * 12 + 4;
            [-twHalf - 0.6, twHalf + 0.6].forEach((zs) => {
              addQuad(faces, [
                [sx - 5, sy - 5, zs], [sx + 5, sy - 5, zs],
                [sx + 5, sy + 5, zs], [sx - 5, sy + 5, zs]
              ], heatFill, heatStroke, 6);
            });
          } else if (structType === 'tbar' || structType === 'hbeam' || structType === 'box') {
            const sy = (dirSign < 0 ? -27.6 : 27.6) + sdy;
            const sz = (row - 1) * Math.min(20, halfW * 0.4);
            addQuad(faces, [
              [sx - 6, sy, sz - 6], [sx + 6, sy, sz - 6],
              [sx + 6, sy, sz + 6], [sx - 6, sy, sz + 6]
            ], heatFill, heatStroke, 6);
          } else {
            const sy = sdy + (dirSign > 0 ? surfOffset : -surfOffset);
            const sz = (row - 1) * Math.min(24, halfW * 0.45);
            addQuad(faces, [
              [sx - 6, sy, sz - 6], [sx + 6, sy, sz - 6],
              [sx + 6, sy, sz + 6], [sx - 6, sy, sz + 6]
            ], heatFill, heatStroke, 5);
          }
        }
      }

      // 용접 비드 기준선
      if (structType === 'hbeam') {
        const tfPx = Math.max(5, Math.min(16, (result.t || 15) * 0.5));
        const twHalf = Math.max(2, Math.min(9, ((result.webThickness || result.t || 10) * 0.55) / 2));
        const weldY = result.weldSide === 'bottom' ? (27 - tfPx) : (-27 + tfPx);
        addBentLine(faces, halfLen, weldY, -(twHalf + 0.5), weldX, dirSign, bendAmp * 0.65, weldColor, 3, 6);
        addBentLine(faces, halfLen, weldY, twHalf + 0.5, weldX, dirSign, bendAmp * 0.65, weldColor, 3, 6);
      } else if (structType === 'tbar') {
        const tfPx = Math.max(5, Math.min(16, (result.t || 15) * 0.5));
        const twHalf = Math.max(2, Math.min(9, ((result.webThickness || result.t || 10) * 0.55) / 2));
        const weldY = 27 - tfPx;
        addBentLine(faces, halfLen, weldY, -(twHalf + 0.5), weldX, dirSign, bendAmp * 0.65, weldColor, 3, 6);
        addBentLine(faces, halfLen, weldY, twHalf + 0.5, weldX, dirSign, bendAmp * 0.65, weldColor, 3, 6);
      } else if (structType === 'box') {
        const weldY = result.weldSide === 'bottom' ? 18 : -18;
        addBentLine(faces, halfLen, weldY, -halfW, weldX, dirSign, bendAmp * 0.6, weldColor, 3, 6);
        addBentLine(faces, halfLen, weldY, halfW, weldX, dirSign, bendAmp * 0.6, weldColor, 3, 6);
      } else {
        faces.push({
          type: 'line',
          p0: [weldX, wy, -halfW],
          p1: [weldX, wy, halfW],
          stroke: weldColor,
          width: 3,
          z: 6
        });
      }
    }

    // 3D 회전 변환 + Z-정렬
    const rendered = faces.map((f) => {
      if (f.type === 'line') {
        const r0 = rotPoint(f.p0, yaw, pitch);
        const r1 = rotPoint(f.p1, yaw, pitch);
        return {
          type: 'line',
          p0: project(r0, cx, cy, scale),
          p1: project(r1, cx, cy, scale),
          stroke: f.stroke,
          width: f.width,
          z: (r0[2] + r1[2]) / 2 + (f.z || 0)
        };
      }
      const rPts = f.pts.map((p) => rotPoint(p, yaw, pitch));
      const pPts = rPts.map((p) => project(p, cx, cy, scale));
      const avgZ = (rPts[0][2] + rPts[1][2] + rPts[2][2] + rPts[3][2]) / 4 + (f.z || 0);
      return { type: 'quad', pts: pPts, fill: f.fill, stroke: f.stroke, z: avgZ };
    });

    rendered.sort((a, b) => a.z - b.z);

    rendered.forEach((item) => {
      if (item.type === 'line') {
        ctx.beginPath();
        ctx.strokeStyle = item.stroke;
        ctx.lineWidth = item.width;
        ctx.moveTo(item.p0[0], item.p0[1]);
        ctx.lineTo(item.p1[0], item.p1[1]);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(item.pts[0][0], item.pts[0][1]);
        for (let i = 1; i < item.pts.length; i++) {
          ctx.lineTo(item.pts[i][0], item.pts[i][1]);
        }
        ctx.closePath();
        ctx.fillStyle = item.fill;
        ctx.fill();
        ctx.strokeStyle = item.stroke;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    });

    // 상/하단 조작 힌트 및 범례
    ctx.font = 'bold 11px "Pretendard", "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = colorText;
    ctx.fillText(`🧊 ${labels.tag3DView || '3D Interactive'}`, 12, 20);

    ctx.font = '11px "Pretendard", "Segoe UI", sans-serif';
    ctx.fillStyle = colorMuted;
    ctx.textAlign = 'right';
    ctx.fillText(labels.hint3DDrag || 'Drag: Rotate · Wheel: Zoom', logicalW - 12, 20);

    ctx.textAlign = 'left';
    ctx.fillStyle = weldColor;
    ctx.fillText(`● ${labels.cvsWeld || 'Weld'}`, 12, logicalH - 10);
    ctx.fillStyle = heatStroke;
    ctx.fillText(`● ${labels.cvsHeatLine || 'Heat'}`, 78, logicalH - 10);

    if (viewState && viewState.isSample) {
      const badgeTxt = `🔒 ${labels.proBadgeOnly || 'PRO ONLY · SAMPLE'}`;
      ctx.font = 'bold 11px "Pretendard", "Segoe UI", sans-serif';
      const tw = ctx.measureText(badgeTxt).width;
      const bx = logicalW - tw - 22;
      const by = logicalH - 28;
      ctx.fillStyle = 'rgba(190, 18, 60, 0.90)';
      ctx.fillRect(bx, by, tw + 12, 20);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'left';
      ctx.fillText(badgeTxt, bx + 6, by + 14);
    }
  }

  root.HSCSketch3D = { draw };
})(typeof window !== 'undefined' ? window : globalThis);
