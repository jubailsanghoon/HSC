/**
 * HSC - Pure JS Offline QR Code Generator (ISO/IEC 18004, Byte Mode, ECC Level L, V1~V10)
 * & Compact Share URL Encoder/Decoder (?s=<token>)
 */
(function (root) {
  'use strict';

  // GF(256) with primitive polynomial 0x11d
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = new Uint8Array([1]);
    for (let i = 0; i < degree; i++) {
      const next = new Uint8Array(poly.length + 1);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, eccLen) {
    const gen = rsGeneratorPoly(eccLen);
    const rem = new Uint8Array(eccLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      rem.copyWithin(0, 1);
      rem[eccLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < eccLen; j++) {
          rem[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  // ISO/IEC 18004 Table 9 — ECC Level L, Versions 1..10
  // blocks: array of [count, dataCodewordsPerBlock]
  const VERSION_SPECS = [
    null,
    { v: 1,  size: 21, totalData: 19,  eccLen: 7,  blocks: [[1, 19]],           align: [] },
    { v: 2,  size: 25, totalData: 34,  eccLen: 10, blocks: [[1, 34]],           align: [6, 18] },
    { v: 3,  size: 29, totalData: 55,  eccLen: 15, blocks: [[1, 55]],           align: [6, 22] },
    { v: 4,  size: 33, totalData: 80,  eccLen: 20, blocks: [[1, 80]],           align: [6, 26] },
    { v: 5,  size: 37, totalData: 108, eccLen: 26, blocks: [[1, 108]],          align: [6, 30] },
    { v: 6,  size: 41, totalData: 136, eccLen: 18, blocks: [[2, 68]],           align: [6, 34] },
    { v: 7,  size: 45, totalData: 156, eccLen: 20, blocks: [[2, 78]],           align: [6, 22, 38] },
    { v: 8,  size: 49, totalData: 194, eccLen: 24, blocks: [[2, 97]],           align: [6, 24, 42] },
    { v: 9,  size: 53, totalData: 232, eccLen: 30, blocks: [[2, 116]],          align: [6, 26, 46] },
    { v: 10, size: 57, totalData: 274, eccLen: 18, blocks: [[2, 68], [2, 69]],  align: [6, 28, 50] }
  ];

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(str);
    }
    const enc = unescape(encodeURIComponent(str));
    const out = new Uint8Array(enc.length);
    for (let i = 0; i < enc.length; i++) out[i] = enc.charCodeAt(i);
    return out;
  }

  function pickVersion(byteLen) {
    for (let v = 1; v <= 10; v++) {
      const lenBits = v <= 9 ? 8 : 16;
      const capBytes = Math.floor((VERSION_SPECS[v].totalData * 8 - 4 - lenBits) / 8);
      if (byteLen <= capBytes) return VERSION_SPECS[v];
    }
    return null;
  }

  function encodeDataAndEcc(bytes, spec) {
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    // Byte mode indicator (0100) + char count
    pushBits(0b0100, 4);
    pushBits(bytes.length, spec.v <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    const maxBits = spec.totalData * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);

    const data = new Uint8Array(spec.totalData);
    let idx = 0;
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let k = 0; k < 8; k++) b = (b << 1) | bits[i + k];
      data[idx++] = b;
    }
    const padBytes = [0xec, 0x11];
    let p = 0;
    while (idx < spec.totalData) {
      data[idx++] = padBytes[p++ & 1];
    }

    // Split into blocks & compute RS ECC
    const dataBlocks = [];
    const eccBlocks = [];
    let offset = 0;
    spec.blocks.forEach(([count, len]) => {
      for (let i = 0; i < count; i++) {
        const blk = data.slice(offset, offset + len);
        offset += len;
        dataBlocks.push(blk);
        eccBlocks.push(rsComputeRemainder(blk, spec.eccLen));
      }
    });

    // Interleave data codewords + ECC codewords
    const out = [];
    const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) out.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < spec.eccLen; i++) {
      for (let b = 0; b < eccBlocks.length; b++) {
        out.push(eccBlocks[b][i]);
      }
    }
    return out;
  }

  function bchFormatBits(mask) {
    // ECC Level L = 01
    const data = (0b01 << 3) | mask;
    let rem = data << 10;
    for (let i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) rem ^= (0x537 << (i - 10));
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function bchVersionBits(version) {
    let rem = version << 12;
    for (let i = 17; i >= 12; i--) {
      if ((rem >>> i) & 1) rem ^= (0x1f25 << (i - 12));
    }
    return (version << 12) | rem;
  }

  function maskBit(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2 + (r * c) % 3) === 0;
      case 6: return (((r * c) % 2 + (r * c) % 3) % 2) === 0;
      case 7: return (((r + c) % 2 + (r * c) % 3) % 2) === 0;
      default: return false;
    }
  }

  function computePenalty(mat, n) {
    let score = 0;
    // Rule 1: runs in rows & cols
    for (let r = 0; r < n; r++) {
      let run = 1;
      for (let c = 1; c < n; c++) {
        if (mat[r][c] === mat[r][c - 1]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else {
          run = 1;
        }
      }
    }
    for (let c = 0; c < n; c++) {
      let run = 1;
      for (let r = 1; r < n; r++) {
        if (mat[r][c] === mat[r - 1][c]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else {
          run = 1;
        }
      }
    }
    // Rule 2: 2x2 blocks
    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = mat[r][c];
        if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) {
          score += 3;
        }
      }
    }
    // Rule 4: dark ratio
    let dark = 0;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) dark += mat[r][c];
    }
    const pct = (dark * 100) / (n * n);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function buildBaseMatrix(spec) {
    const n = spec.size;
    const mat = Array.from({ length: n }, () => new Uint8Array(n));
    const isFunc = Array.from({ length: n }, () => new Uint8Array(n));

    const setMod = (r, c, val) => {
      if (r < 0 || c < 0 || r >= n || c >= n) return;
      mat[r][c] = val ? 1 : 0;
      isFunc[r][c] = 1;
    };

    // Finder patterns + separators
    const drawFinder = (top, left) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark = inOuter && (
            dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
          );
          setMod(top + dr, left + dc, dark ? 1 : 0);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, n - 7);
    drawFinder(n - 7, 0);

    // Alignment patterns
    const pos = spec.align;
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        const cr = pos[i], cc = pos[j];
        if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) {
          continue;
        }
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setMod(cr + dr, cc + dc, dark ? 1 : 0);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < n - 8; i++) {
      const bit = i % 2 === 0 ? 1 : 0;
      setMod(6, i, bit);
      setMod(i, 6, bit);
    }

    // Dark module + reserve format info
    setMod(n - 8, 8, 1);
    for (let i = 0; i <= 8; i++) {
      if (!isFunc[8][i]) setMod(8, i, 0);
      if (!isFunc[i][8]) setMod(i, 8, 0);
    }
    for (let i = n - 8; i < n; i++) {
      if (!isFunc[8][i]) setMod(8, i, 0);
    }
    for (let i = n - 7; i < n; i++) {
      if (!isFunc[i][8]) setMod(i, 8, 0);
    }

    // Version info (V7+)
    if (spec.v >= 7) {
      const vBits = bchVersionBits(spec.v);
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >>> i) & 1;
        const r = Math.floor(i / 3);
        const c = (n - 11) + (i % 3);
        setMod(r, c, bit);
        setMod(c, r, bit);
      }
    }

    return { mat, isFunc };
  }

  function writeFormatInfo(mat, n, mask) {
    const bits = bchFormatBits(mask);
    for (let i = 0; i <= 5; i++) mat[8][i] = (bits >>> (14 - i)) & 1;
    mat[8][7] = (bits >>> 8) & 1;
    mat[8][8] = (bits >>> 7) & 1;
    mat[7][8] = (bits >>> 6) & 1;
    for (let i = 0; i <= 5; i++) mat[5 - i][8] = (bits >>> (5 - i)) & 1;

    for (let i = 0; i <= 7; i++) mat[8][n - 1 - i] = (bits >>> i) & 1;
    for (let i = 0; i <= 6; i++) mat[n - 1 - i][8] = (bits >>> (14 - i)) & 1;
  }

  function generateMatrix(text) {
    if (typeof text !== 'string' || text.length === 0) return null;
    const bytes = utf8Bytes(text);
    const spec = pickVersion(bytes.length);
    if (!spec) return null;

    const codewords = encodeDataAndEcc(bytes, spec);
    const { mat: base, isFunc } = buildBaseMatrix(spec);
    const n = spec.size;

    // Place data bits in zig-zag order
    const dataBits = [];
    for (let i = 0; i < codewords.length; i++) {
      for (let b = 7; b >= 0; b--) dataBits.push((codewords[i] >>> b) & 1);
    }
    let bi = 0;
    let upward = true;
    for (let right = n - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < n; vert++) {
        const r = upward ? (n - 1 - vert) : vert;
        for (let k = 0; k < 2; k++) {
          const c = right - k;
          if (!isFunc[r][c]) {
            base[r][c] = bi < dataBits.length ? dataBits[bi++] : 0;
          }
        }
      }
      upward = !upward;
    }

    // Choose best mask (0..7)
    let bestMask = 0;
    let bestScore = Infinity;
    let bestMat = null;
    for (let m = 0; m < 8; m++) {
      const cand = base.map((row) => new Uint8Array(row));
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (!isFunc[r][c] && maskBit(m, r, c)) cand[r][c] ^= 1;
        }
      }
      writeFormatInfo(cand, n, m);
      const sc = computePenalty(cand, n);
      if (sc < bestScore) {
        bestScore = sc;
        bestMask = m;
        bestMat = cand;
      }
    }

    return { version: spec.v, size: n, mask: bestMask, modules: bestMat };
  }

  function toSvg(text, sizePx) {
    const qr = generateMatrix(text);
    if (!qr) return '';
    const quiet = 4;
    const total = qr.size + quiet * 2;
    const px = Number(sizePx) > 0 ? Number(sizePx) : 96;
    const cmds = [];
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          cmds.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${px}" height="${px}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${cmds.join('')}" fill="#000000"/></svg>`;
  }

  function toDataUrl(text, sizePx) {
    if (typeof document === 'undefined' || !document.createElement) return '';
    const qr = generateMatrix(text);
    if (!qr) return '';
    const quiet = 4;
    const total = qr.size + quiet * 2;
    const target = Number(sizePx) > 0 ? Number(sizePx) : 180;
    const cell = Math.max(2, Math.floor(target / total));
    const dim = total * cell;
    const canvas = document.createElement('canvas');
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return '';
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, dim, dim);
    ctx.fillStyle = '#000000';
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          ctx.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
        }
      }
    }
    try {
      return canvas.toDataURL('image/png');
    } catch (e) {
      return '';
    }
  }

  // UTF-8 safe Base64URL helpers
  function bytesToBase64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    const b64 = (typeof btoa === 'function')
      ? btoa(bin)
      : Buffer.from(bytes).toString('base64');
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToBytes(str) {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    if (typeof atob === 'function') {
      const bin = atob(b64);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    }
    return new Uint8Array(Buffer.from(b64, 'base64'));
  }

  function utf8Decode(bytes) {
    if (typeof TextDecoder !== 'undefined') {
      return new TextDecoder().decode(bytes);
    }
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return decodeURIComponent(escape(bin));
  }

  const KEY_MAP = [
    ['restraintLevel', 'rl'],
    ['structureType', 'st'],
    ['steelGrade', 'sg'],
    ['calcMode', 'cm'],
    ['thickness', 't'],
    ['webThickness', 'tw'],
    ['totalLength', 'L'],
    ['memberWidth', 'B'],
    ['weldPosition', 'D'],
    ['currentDistortion', 'd0'],
    ['weldSide', 'ws'],
    ['heatingPattern', 'hp'],
    ['veeDepth', 'vd'],
    ['leverArm', 'e'],
    ['heatLengthMm', 'hl'],
    ['toleranceStandard', 'ts'],
    ['customAllowable', 'ca'],
    ['restraintFactor', 'c'],
    ['targetTemp', 'T'],
    ['heatWidth', 'W'],
    ['coolingMethod', 'cl'],
    ['travelSpeed', 'sp'],
    ['delayTime', 'dt'],
    ['projectName', 'pn'],
    ['blockNo', 'bn'],
    ['drawingNo', 'dn']
  ];

  const SHARE_DEFAULTS = {
    restraintLevel: 'low',
    structureType: 'free',
    steelGrade: 'carbon',
    calcMode: 'conservative',
    weldSide: 'bottom',
    heatingPattern: 'line',
    toleranceStandard: 'en1090_c2',
    coolingMethod: 'air',
    projectName: '',
    blockNo: '',
    drawingNo: ''
  };

  function encodeShareParams(params, dropMeta) {
    if (!params || typeof params !== 'object') return '';
    const hp = params.heatingPattern || 'line';
    const st = params.structureType || 'free';
    const cl = params.coolingMethod || 'air';
    const parts = KEY_MAP.map(([full]) => {
      const v = params[full];
      if (v === undefined || v === null || v === '') return '';
      const sv = String(v).trim();
      if (!sv) return '';
      if (full === 'projectName' || full === 'blockNo' || full === 'drawingNo') {
        return dropMeta ? '' : encodeURIComponent(sv.slice(0, 16));
      }
      if (full === 'veeDepth' && hp !== 'vee') return '';
      if (full === 'webThickness' && st !== 'tbar' && st !== 'hbeam') return '';
      if ((full === 'travelSpeed' || full === 'delayTime') && cl !== 'trailingWater') return '';
      if (SHARE_DEFAULTS[full] !== undefined && SHARE_DEFAULTS[full] === sv) return '';
      return encodeURIComponent(sv);
    });
    while (parts.length && parts[parts.length - 1] === '') parts.pop();
    return parts.length ? `1.${parts.join('~')}` : '';
  }

  function decodeShareParams(token) {
    if (typeof token !== 'string' || !token.trim()) return null;
    const raw = token.trim();
    if (raw.startsWith('1.')) {
      try {
        const parts = raw.slice(2).split('~');
        const out = Object.assign({}, SHARE_DEFAULTS);
        for (let i = 0; i < Math.min(parts.length, KEY_MAP.length); i++) {
          if (parts[i] !== '') out[KEY_MAP[i][0]] = decodeURIComponent(parts[i]);
        }
        return out;
      } catch (e) {
        return null;
      }
    }
    try {
      const json = utf8Decode(base64UrlToBytes(raw));
      const parsed = JSON.parse(json);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
      const out = Object.assign({}, SHARE_DEFAULTS);
      KEY_MAP.forEach(([full, short]) => {
        if (parsed[short] !== undefined && parsed[short] !== null) {
          out[full] = String(parsed[short]);
        }
      });
      return out;
    } catch (e) {
      return null;
    }
  }

  function buildShareUrl(params, baseUrl) {
    const base = baseUrl || 'https://hsc.iskorea.org/';
    const token = encodeShareParams(params, false);
    if (!token) return base;
    const sep = base.includes('?') ? '&' : '?';
    const fullUrl = `${base}${sep}s=${token}`;
    if (utf8Bytes(fullUrl).length <= 265) return fullUrl;
    const compactToken = encodeShareParams(params, true);
    if (compactToken) {
      const compactUrl = `${base}${sep}s=${compactToken}`;
      if (utf8Bytes(compactUrl).length <= 265) return compactUrl;
    }
    return base;
  }

  const api = {
    generateMatrix,
    toSvg,
    toDataUrl,
    encodeShareParams,
    decodeShareParams,
    buildShareUrl
  };
  root.HSCQrCode = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
