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
    bodyEl.innerHTML = `<div class="manual-content">${buildAccordionHtml(dict.manualHtml || '')}</div>`;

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
