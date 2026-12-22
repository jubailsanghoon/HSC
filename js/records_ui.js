/**
 * HSC - Records Table, CSV Export & A4 Print UI Controller
 */
(function (root) {
  'use strict';

  function escapeHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getStructLabel(type, dict) {
    const d = dict || {};
    const map = {
      free: d.optFree,
      panel: d.optPanel,
      tjoint: d.optTjoint,
      flange: d.optFlange,
      tbar: d.optTbar,
      hbeam: d.optHbeam,
      tubular: d.optTubular,
      box: d.optBox,
      clamped: d.optClamped
    };
    return map[type] || type;
  }

  function renderRecords(records, dict, onLoadRecord, onDeleteRecord, searchQuery, maxLimit) {
    const tbody = document.getElementById('recordsTbody');
    const countBadge = document.getElementById('recordsCountBadge');
    if (!tbody) return;

    const d = dict || {};
    const list = Array.isArray(records) ? records : [];
    const q = String(searchQuery || '').trim().toLowerCase();

    const indexed = list.map((r, idx) => ({ r, idx })).filter(({ r }) => {
      if (!q) return true;
      const hay = [
        r.projectName, r.blockNo, r.drawingNo, r.savedAt,
        r.structureType, getStructLabel(r.structureType, d)
      ].filter(Boolean).join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (countBadge) {
      const lim = maxLimit ? `/${maxLimit}` : '';
      countBadge.textContent = q ? `${indexed.length}/${list.length}${lim}` : `${list.length}${lim}`;
    }

    if (indexed.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9" class="empty-records">${escapeHtml(d.noSaved || '')}</td></tr>`;
      return;
    }

    tbody.innerHTML = indexed.map(({ r, idx }) => {
      const meta = [r.projectName, r.blockNo].filter(Boolean).join(' / ');
      const thickTxt = (r.webThickness_mm !== undefined && r.webThickness_mm !== null && String(r.webThickness_mm).trim() !== '')
        ? `${escapeHtml(r.thickness_mm)} / ${escapeHtml(r.webThickness_mm)} mm`
        : `${escapeHtml(r.thickness_mm)} mm`;
      return `
      <tr>
        <td>${escapeHtml(r.savedAt || '')}</td>
        <td>${escapeHtml(meta || '-')}</td>
        <td>${escapeHtml(getStructLabel(r.structureType, d))}</td>
        <td class="num">${thickTxt}</td>
        <td class="num">${escapeHtml(r.targetTemp_C)} °C</td>
        <td class="num">${escapeHtml(r.heatWidth_mm)} mm</td>
        <td class="num">${escapeHtml(r.deltaL_mm)} mm</td>
        <td class="num"><strong>${escapeHtml(r.recommendedCycles)}</strong></td>
        <td class="actions-cell">
          <button type="button" class="tbl-btn load" data-idx="${idx}">${escapeHtml(d.btnApply || 'Load')}</button>
          <button type="button" class="tbl-btn del" data-idx="${idx}">${escapeHtml(d.btnDelete || 'Del')}</button>
        </td>
      </tr>
    `;
    }).join('');

    tbody.querySelectorAll('.tbl-btn.load').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-idx'));
        if (typeof onLoadRecord === 'function') onLoadRecord(i);
      });
    });

    tbody.querySelectorAll('.tbl-btn.del').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-idx'));
        if (typeof onDeleteRecord === 'function') onDeleteRecord(i);
      });
    });
  }

  function printA4Sheet() {
    const dateEl = document.getElementById('printDateVal');
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleString();
    }
    if (root.HSCApp && typeof root.HSCApp.syncCompanyBrandUI === 'function') {
      root.HSCApp.syncCompanyBrandUI();
    }
    window.print();
  }

  root.HSCRecordsUI = {
    getStructLabel,
    renderRecords,
    printA4Sheet
  };
})(typeof window !== 'undefined' ? window : globalThis);
