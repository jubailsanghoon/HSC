/**
 * HSC - Manual & Help Modal Renderer (Accordion UI)
 */
(function (root) {
  'use strict';

  function buildAccordionHtml(rawHtml) {
    if (!rawHtml) return '';
    const temp = document.createElement('div');
    temp.innerHTML = rawHtml;

    const container = document.createElement('div');
    container.className = 'manual-accordion-list';

    let currentDetails = null;
    let currentBody = null;
    let idx = 0;

    Array.from(temp.childNodes).forEach((node) => {
      if (node.nodeType === 1 && node.tagName === 'H4') {
        currentDetails = document.createElement('details');
        currentDetails.className = 'manual-accordion';
        if (idx === 0) currentDetails.setAttribute('open', '');
        idx += 1;

        const summary = document.createElement('summary');
        summary.className = 'manual-accordion-sum';
        summary.innerHTML = `<span>${node.innerHTML}</span><span class="manual-caret" aria-hidden="true">▼</span>`;

        currentBody = document.createElement('div');
        currentBody.className = 'manual-accordion-body';

        currentDetails.appendChild(summary);
        currentDetails.appendChild(currentBody);
        container.appendChild(currentDetails);
      } else if (currentBody) {
        currentBody.appendChild(node.cloneNode(true));
      } else if (node.nodeType === 1 || (node.nodeType === 3 && node.textContent.trim())) {
        container.appendChild(node.cloneNode(true));
      }
    });

    return container.outerHTML;
  }

  function openManualModal(dict) {
    const modal = document.getElementById('subPageModal');
    const titleEl = document.getElementById('subPageTitle');
    const bodyEl = document.getElementById('subPageBody');
    if (!modal || !bodyEl) return;

    if (titleEl) titleEl.textContent = dict.manualAndHelp || 'Manual';
    const closeLabel = (dict.closeModal || '닫기').replace(/^✕\s*/, '');
    bodyEl.innerHTML = `
      <div class="manual-content">
        ${buildAccordionHtml(dict.manualHtml || '')}
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:14px; padding-top:10px; border-top:1px solid var(--border-light, #e2e8f0);">
          <button type="button" id="hscManualTopBtn" aria-label="Scroll to top" style="width:36px; height:36px; border-radius:50%; padding:0; display:inline-flex; align-items:center; justify-content:center; background:var(--bg-card, #ffffff); color:var(--text-primary, #111827); border:1px solid var(--border-light, #e2e8f0); box-shadow:0 2px 8px rgba(15,23,42,0.12); cursor:pointer;"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg></button>
          <button type="button" id="hscManualCloseBtn" style="padding:7px 16px; border-radius:8px; border:none; background:var(--brand-primary, #be123c); color:#fff; font-size:12.5px; font-weight:800; cursor:pointer;">${closeLabel}</button>
        </div>
      </div>
    `;

    const topBtn = document.getElementById('hscManualTopBtn');
    if (topBtn) {
      topBtn.addEventListener('click', () => {
        let el = topBtn;
        while (el) {
          if (el.scrollTop > 0) {
            if (typeof el.scrollTo === 'function') el.scrollTo({ top: 0, behavior: 'smooth' });
            else el.scrollTop = 0;
          }
          el = el.parentElement;
        }
      });
    }
    const bottomClose = document.getElementById('hscManualCloseBtn');
    if (bottomClose) {
      bottomClose.addEventListener('click', closeManualModal);
    }

    const accordions = Array.from(bodyEl.querySelectorAll('.manual-accordion'));
    accordions.forEach((acc) => {
      acc.addEventListener('toggle', () => {
        if (!acc.open) return;
        accordions.forEach((other) => {
          if (other !== acc && other.open) other.removeAttribute('open');
        });
      });
    });

    modal.classList.remove('hidden');
  }

  function closeManualModal() {
    const modal = document.getElementById('subPageModal');
    if (modal) modal.classList.add('hidden');
  }

  root.HSCManual = {
    open: openManualModal,
    close: closeManualModal
  };
})(typeof window !== 'undefined' ? window : globalThis);
