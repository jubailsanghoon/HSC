/**
 * HSC - Standard Structural Section Presets (KS / JIS / ASTM H-Beam · T-Bar)
 * Neutral axis lever arm (e) calculated from cross-section geometry.
 */
(function (root) {
  'use strict';

  /**
   * 단면 치수로부터 중립축~가열면 거리(레버암 e, mm) 계산
   * - H-Beam: 대칭 단면이므로 e = H / 2
   * - T-Bar: 플랜지 외면 기준 도심 y_c 산출 후 웨브 자유단까지 거리 e = H - y_c
   */
  function computeNeutralAxis(type, H, B, tw, tf) {
    const h = Number(H);
    const b = Number(B);
    const w = Number(tw);
    const f = Number(tf);
    if (!Number.isFinite(h) || !Number.isFinite(b) || !Number.isFinite(w) || !Number.isFinite(f)) {
      return null;
    }
    if (h <= 0 || b <= 0 || w <= 0 || f <= 0 || h <= f) {
      return null;
    }
    if (type === 'hbeam') {
      return Math.max(f, Math.round(h / 2));
    }
    if (type === 'tbar') {
      const af = b * f;
      const hw = h - f;
      const aw = hw * w;
      const yc = (af * (f / 2) + aw * (f + hw / 2)) / (af + aw);
      return Math.max(f, Math.round(h - yc));
    }
    return null;
  }

  const RAW_PRESETS = [
    // KS / JIS H-Beam (KS D 3502 / JIS G 3192)
    { id: 'ks_h150',     type: 'hbeam', std: 'KS/JIS', label: 'H-150×150×7×10',      H: 150, B: 150, tw: 7,    tf: 10 },
    { id: 'ks_h200',     type: 'hbeam', std: 'KS/JIS', label: 'H-200×200×8×12',      H: 200, B: 200, tw: 8,    tf: 12 },
    { id: 'ks_h250',     type: 'hbeam', std: 'KS/JIS', label: 'H-250×250×9×14',      H: 250, B: 250, tw: 9,    tf: 14 },
    { id: 'ks_h300x150', type: 'hbeam', std: 'KS/JIS', label: 'H-300×150×6.5×9',     H: 300, B: 150, tw: 6.5,  tf: 9 },
    { id: 'ks_h300',     type: 'hbeam', std: 'KS/JIS', label: 'H-300×300×10×15',     H: 300, B: 300, tw: 10,   tf: 15 },
    { id: 'ks_h350',     type: 'hbeam', std: 'KS/JIS', label: 'H-350×175×7×11',      H: 350, B: 175, tw: 7,    tf: 11 },
    { id: 'ks_h400',     type: 'hbeam', std: 'KS/JIS', label: 'H-400×200×8×13',      H: 400, B: 200, tw: 8,    tf: 13 },
    { id: 'ks_h500',     type: 'hbeam', std: 'KS/JIS', label: 'H-500×200×10×16',     H: 500, B: 200, tw: 10,   tf: 16 },
    { id: 'ks_h600',     type: 'hbeam', std: 'KS/JIS', label: 'H-600×200×11×17',     H: 600, B: 200, tw: 11,   tf: 17 },

    // ASTM Wide-Flange (ASTM A6, mm 환산)
    { id: 'astm_w8x31',  type: 'hbeam', std: 'ASTM',   label: 'W8×31 (203×203×7.2×11.0)',  H: 203, B: 203, tw: 7.2,  tf: 11.0 },
    { id: 'astm_w10x49', type: 'hbeam', std: 'ASTM',   label: 'W10×49 (254×254×8.6×14.2)', H: 254, B: 254, tw: 8.6,  tf: 14.2 },
    { id: 'astm_w12x50', type: 'hbeam', std: 'ASTM',   label: 'W12×50 (310×205×9.4×16.3)', H: 310, B: 205, tw: 9.4,  tf: 16.3 },
    { id: 'astm_w14x68', type: 'hbeam', std: 'ASTM',   label: 'W14×68 (356×255×10.5×18.3)',H: 356, B: 255, tw: 10.5, tf: 18.3 },
    { id: 'astm_w16x67', type: 'hbeam', std: 'ASTM',   label: 'W16×67 (415×260×10.0×16.9)',H: 415, B: 260, tw: 10.0, tf: 16.9 },
    { id: 'astm_w18x76', type: 'hbeam', std: 'ASTM',   label: 'W18×76 (463×280×10.8×17.3)',H: 463, B: 280, tw: 10.8, tf: 17.3 },
    { id: 'astm_w24x84', type: 'hbeam', std: 'ASTM',   label: 'W24×84 (612×229×11.9×19.6)',H: 612, B: 229, tw: 11.9, tf: 19.6 },

    // KS / JIS / 조선 빌트업 & ASTM T-Bar
    { id: 'ks_ct150',    type: 'tbar',  std: 'KS/JIS', label: 'CT-150×150×7×10',            H: 150, B: 150, tw: 7,    tf: 10 },
    { id: 'ks_ct200',    type: 'tbar',  std: 'KS/JIS', label: 'CT-200×200×8×12',            H: 200, B: 200, tw: 8,    tf: 12 },
    { id: 'ship_t250',   type: 'tbar',  std: 'KS/JIS', label: 'T-250×125×10×14 (Ship Longi)', H: 250, B: 125, tw: 10, tf: 14 },
    { id: 'ship_t300',   type: 'tbar',  std: 'KS/JIS', label: 'T-300×150×10×16 (Ship Longi)', H: 300, B: 150, tw: 10, tf: 16 },
    { id: 'ship_t400',   type: 'tbar',  std: 'KS/JIS', label: 'T-400×150×12×18 (Ship Longi)', H: 400, B: 150, tw: 12, tf: 18 },
    { id: 'ship_t500',   type: 'tbar',  std: 'KS/JIS', label: 'T-500×180×12×20 (Ship Girder)', H: 500, B: 180, tw: 12, tf: 20 },
    { id: 'astm_wt8x33', type: 'tbar',  std: 'ASTM',   label: 'WT8×33.5 (207×260×10.0×16.9)', H: 207, B: 260, tw: 10.0, tf: 16.9 },
    { id: 'astm_wt12x42',type: 'tbar',  std: 'ASTM',   label: 'WT12×42 (306×229×11.9×19.6)',  H: 306, B: 229, tw: 11.9, tf: 19.6 }
  ];

  const PRESETS = RAW_PRESETS.map((p) => Object.assign({}, p, {
    e: computeNeutralAxis(p.type, p.H, p.B, p.tw, p.tf)
  }));

  function getPresets(type) {
    if (!type) return PRESETS.slice();
    return PRESETS.filter((p) => p.type === type);
  }

  function findById(id) {
    if (!id) return null;
    return PRESETS.find((p) => p.id === id) || null;
  }

  const api = { PRESETS, computeNeutralAxis, getPresets, findById };
  root.HSCBeamPresets = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
