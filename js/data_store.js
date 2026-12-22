/**
 * HSC - LocalStorage State, History & CSV Export Manager
 */
(function (root) {
  'use strict';

  const STATE_KEY = 'hsc_last_state_v1';
  const RECORDS_KEY = 'hsc_records_v1';
  const LEGACY_KEY = 'heatStraighteningData';
  const MAX_RECORDS_FREE = 5;
  const MAX_RECORDS_PRO = 300;

  function getMaxRecords(isPro) {
    return isPro ? MAX_RECORDS_PRO : MAX_RECORDS_FREE;
  }

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveLastState(stateObj) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(stateObj));
    } catch (e) {}
  }

  function getLastState() {
    const current = safeParse(localStorage.getItem(STATE_KEY), null);
    if (current) return current;
    return safeParse(localStorage.getItem(LEGACY_KEY), null);
  }

  function getRecords() {
    const list = safeParse(localStorage.getItem(RECORDS_KEY), []);
    return Array.isArray(list) ? list : [];
  }

  function canAddRecord(isPro) {
    return getRecords().length < getMaxRecords(isPro);
  }

  function addRecord(record, isPro) {
    const list = getRecords();
    const max = getMaxRecords(isPro);
    list.unshift(record);
    if (list.length > max) list.length = max;
    try {
      localStorage.setItem(RECORDS_KEY, JSON.stringify(list));
    } catch (e) {}
    return list;
  }

  function deleteRecord(index) {
    const list = getRecords();
    if (index >= 0 && index < list.length) {
      list.splice(index, 1);
      try {
        localStorage.setItem(RECORDS_KEY, JSON.stringify(list));
      } catch (e) {}
    }
    return list;
  }

  function clearRecords() {
    try {
      localStorage.removeItem(RECORDS_KEY);
    } catch (e) {}
    return [];
  }

  function exportCSV(records, currentSnapshot) {
    const rows = (records && records.length > 0) ? records : (currentSnapshot ? [currentSnapshot] : []);
    if (!rows || rows.length === 0) return false;

    const headers = [
      'savedAt', 'projectName', 'blockNo', 'drawingNo', 'restraintLevel', 'structureType', 'steelGrade', 'calcMode', 'weldSide', 'heatingPattern', 'leverArm_mm', 'heatLength_mm', 'toleranceStandard', 'customAllowable_mm', 'veeDepth_mm', 'thickness_mm', 'webThickness_mm', 'totalLength_mm', 'memberWidth_mm',
      'weldPosition_mm', 'initialDistortion_mm', 'restraintFactor',
      'targetTemp_C', 'heatWidth_mm', 'coolingMethod',
      'deltaL_mm', 'deltaVerticalSingle_mm', 'deltaVerticalBoth_mm',
      'recommendedCycles', 'remainingDistortion_mm'
    ];

    const lines = [headers.join(',')];
    rows.forEach((r) => {
      const vals = headers.map((h) => {
        const v = r[h] !== undefined && r[h] !== null ? String(r[h]) : '';
        return `"${v.replace(/"/g, '""')}"`;
      });
      lines.push(vals.join(','));
    });

    const csvContent = '\uFEFF' + lines.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const now = new Date();
    const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;

    const link = document.createElement('a');
    link.href = url;
    link.download = `HSC_Data_${dateStr}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  }

  function exportJSON(records) {
    const list = Array.isArray(records) ? records : getRecords();
    const payload = JSON.stringify({ app: 'HSC', version: '1.2', exportedAt: new Date().toISOString(), records: list }, null, 2);
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const now = new Date();
    const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    const link = document.createElement('a');
    link.href = url;
    link.download = `HSC_Backup_${dateStr}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function importJSON(jsonText, isPro) {
    const parsed = safeParse(jsonText, null);
    const incoming = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.records) ? parsed.records : null);
    if (!incoming) return null;
    const validRows = incoming.filter((r) => r && typeof r === 'object' && r.structureType && r.thickness_mm !== undefined);
    const merged = validRows.concat(getRecords()).slice(0, getMaxRecords(isPro));
    try {
      localStorage.setItem(RECORDS_KEY, JSON.stringify(merged));
    } catch (e) {}
    return merged;
  }

  root.HSCDataStore = {
    MAX_RECORDS_FREE,
    MAX_RECORDS_PRO,
    getMaxRecords,
    canAddRecord,
    saveLastState,
    getLastState,
    getRecords,
    addRecord,
    deleteRecord,
    clearRecords,
    exportCSV,
    exportJSON,
    importJSON
  };
})(typeof window !== 'undefined' ? window : globalThis);
