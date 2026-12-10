/**
 * HSC - Main UI Application Controller
 */
(function (root) {
  'use strict';

  const LANG_STORAGE_KEY = 'hsc_lang_v1';

  const App = {
    state: {
      lang: 'ko',
      theme: 'light',
      records: [],
      lastResult: null
    },
    _sketchRafId: null,
    _saveTimer: null,

    getDict(lang) {
      const l = lang || this.state.lang || 'ko';
      return (typeof I18N !== 'undefined' && (I18N[l] || I18N.en || I18N.ko)) || {};
    },

    init() {
      // 1. 테마 초기화
      const savedTheme = localStorage.getItem('HI_DARK_MODE');
      this.state.theme = savedTheme === 'true' ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', this.state.theme === 'dark');
      document.documentElement.setAttribute('data-theme', this.state.theme);

      // 2. 언어 초기화
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY) || localStorage.getItem('HI_LANG') || 'ko';
      this.state.lang = savedLang;

      // 3. 저장된 이력 및 마지막 입력값 복원
      if (typeof HSCDataStore !== 'undefined') {
        this.state.records = HSCDataStore.getRecords();
        const last = HSCDataStore.getLastState();
        if (last) this.applyFormValues(last);
      }

      // 4. HeaderKit 연동
      if (typeof HeaderKit !== 'undefined') {
        HeaderKit.init({
          version: 'v1.1',
          isPro: true,
          defaultLang: this.state.lang,
          onThemeChange: (theme) => {
            this.state.theme = theme;
            document.documentElement.setAttribute('data-theme', theme);
            this.updateAll();
          },
          onLanguageChange: async (lang) => {
            if (root.HSCI18n && typeof root.HSCI18n.ensureLocale === 'function') {
              await root.HSCI18n.ensureLocale(lang);
            }
            this.state.lang = lang;
            localStorage.setItem(LANG_STORAGE_KEY, lang);
            localStorage.setItem('HI_LANG', lang);
            this.applyI18n();
            this.updateAll();
            this.renderRecords();
          },
          onLicenseClick: () => {
            const d = this.getDict();
            alert(d.proBadgeTitle || 'HSC Pro v1.1');
          },
          onHelpClick: () => {
            if (root.HSCManual) root.HSCManual.open(this.getDict());
          }
        });
      }

      // 5. 언어팩 보장 후 초기 렌더링
      const finalizeInit = () => {
        this.applyI18n();
        this.bindEvents();
        const centerChk = document.getElementById('chkWeldCenter');
      const lenEl = document.getElementById('totalLength');
      const weldEl = document.getElementById('weldPosition');
      if (centerChk && lenEl && weldEl) {
        const L = parseFloat(lenEl.value) || 0;
        const D = parseFloat(weldEl.value) || 0;
        centerChk.checked = Math.abs(D - L / 2) < 0.01;
      }
      this.togglePatternInputs();
      this.toggleTrailingInputs();
        this.updateRestraintIfNeeded(false);
        this.updateAll();
        this.renderRecords();
      };

      if (root.HSCI18n && typeof root.HSCI18n.ensureLocale === 'function') {
        root.HSCI18n.ensureLocale(this.state.lang).then(finalizeInit);
      } else {
        finalizeInit();
      }
    },

    bindEvents() {
      const calcIds = [
        'projectName', 'blockNo', 'drawingNo',
        'currentDistortion', 'leverArm', 'heatLength', 'customAllowable',
        'restraintFactor', 'targetTemp', 'heatWidth',
        'veeDepth', 'travelSpeed', 'delayTime'
      ];
      calcIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', () => this.updateAll());
      });

      const lenEl = document.getElementById('totalLength');
      const weldEl = document.getElementById('weldPosition');
      const centerChk = document.getElementById('chkWeldCenter');

      if (lenEl) {
        lenEl.addEventListener('input', () => {
          if (centerChk && centerChk.checked && weldEl) {
            const L = parseFloat(lenEl.value) || 0;
            weldEl.value = Math.round(L / 2);
          }
          this.updateAll();
        });
      }

      if (weldEl) {
        weldEl.addEventListener('input', () => {
          if (centerChk && lenEl) {
            const L = parseFloat(lenEl.value) || 0;
            const D = parseFloat(weldEl.value) || 0;
            centerChk.checked = Math.abs(D - L / 2) < 0.01;
          }
          this.updateAll();
        });
      }

      if (centerChk) {
        centerChk.addEventListener('change', () => {
          if (centerChk.checked && lenEl && weldEl) {
            const L = parseFloat(lenEl.value) || 0;
            weldEl.value = Math.round(L / 2);
            this.updateAll();
          }
        });
      }

      const levelEl = document.getElementById('restraintLevel');
      const structEl = document.getElementById('structureType');
      const thickEl = document.getElementById('thickness');
      if (levelEl) {
        levelEl.addEventListener('change', () => {
          this.updateRestraintIfNeeded(true);
          this.updateAll();
        });
      }
      if (structEl) {
        structEl.addEventListener('change', () => {
          this.togglePatternInputs();
          this.updateRestraintIfNeeded(true);
          this.updateAll();
        });
      }
      if (thickEl) {
        thickEl.addEventListener('input', () => {
          this.togglePatternInputs();
          this.updateRestraintIfNeeded(true);
          this.updateAll();
        });
      }

      const tolStdEl = document.getElementById('toleranceStandard');
      if (tolStdEl) {
        tolStdEl.addEventListener('change', () => {
          this.togglePatternInputs();
          this.updateAll();
        });
      }

      const steelEl = document.getElementById('steelGrade');
      if (steelEl) {
        steelEl.addEventListener('change', () => this.updateAll());
      }

      const patternEl = document.getElementById('heatingPattern');
      if (patternEl) {
        patternEl.addEventListener('change', () => {
          this.togglePatternInputs();
          this.updateAll();
        });
      }

      const coolEl = document.getElementById('coolingMethod');
      if (coolEl) {
        coolEl.addEventListener('change', () => {
          const centerChk = document.getElementById('chkWeldCenter');
      const lenEl = document.getElementById('totalLength');
      const weldEl = document.getElementById('weldPosition');
      if (centerChk && lenEl && weldEl) {
        const L = parseFloat(lenEl.value) || 0;
        const D = parseFloat(weldEl.value) || 0;
        centerChk.checked = Math.abs(D - L / 2) < 0.01;
      }
      this.togglePatternInputs();
      this.toggleTrailingInputs();
          this.updateAll();
        });
      }

      const weldSideEl = document.getElementById('weldSide');
      if (weldSideEl) {
        weldSideEl.addEventListener('change', () => this.updateAll());
      }

      const bindBtn = (id, fn) => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', fn);
      };

      bindBtn('btnSaveRecord', () => this.saveCurrentRecord());
      bindBtn('btnLoadLast', () => this.loadLastSaved());
      bindBtn('btnCompanyBrandHsc', () => {
        if (root.CompanyBrand) {
          root.CompanyBrand.openModal(this.state.lang, () => this.syncCompanyBrandUI());
        }
      });
      bindBtn('btnPrintA4', () => this.printA4Sheet());
      bindBtn('btnExportCSV', () => this.exportRecordsCSV());
      bindBtn('btnExportJSON', () => this.exportRecordsJSON());
      bindBtn('btnImportJSON', () => {
        const inp = document.getElementById('importJsonFile');
        if (inp) inp.click();
      });
      const importInp = document.getElementById('importJsonFile');
      if (importInp) {
        importInp.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (file) this.importRecordsJSON(file);
          importInp.value = '';
        });
      }
      bindBtn('btnApplyHalfH', () => {
        const hEl = document.getElementById('beamHeightHelper');
        const leverEl = document.getElementById('leverArm');
        const h = parseFloat(hEl ? hEl.value : '');
        if (Number.isFinite(h) && h > 0 && leverEl) {
          leverEl.value = String(Math.round(h / 2));
          this.updateAll();
        }
      });
      bindBtn('btnSolveWidth', () => {
        if (typeof HSCCalculator === 'undefined' || !HSCCalculator.solveHeatWidthForTarget) return;
        const targetEl = document.getElementById('targetCorrHelper');
        const widthEl = document.getElementById('heatWidth');
        const targetVal = parseFloat(targetEl ? targetEl.value : '');
        const solved = HSCCalculator.solveHeatWidthForTarget(this.readFormValues(), targetVal);
        if (solved !== null && widthEl) {
          widthEl.value = String(solved);
          this.updateAll();
        } else {
          alert(this.getDict().alertSolveWidthErr || 'Unable to calculate heat width');
        }
      });
      const recSearchEl = document.getElementById('recordSearchInput');
      if (recSearchEl) {
        recSearchEl.addEventListener('input', () => this.renderRecords());
      }
      bindBtn('btnClearAll', () => this.clearAllRecords());
      bindBtn('closeModalBtn', () => {
        if (root.HSCManual) root.HSCManual.close();
      });

      const modal = document.getElementById('subPageModal');
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal && root.HSCManual) root.HSCManual.close();
        });
      }

      window.addEventListener('resize', () => {
        this.syncRestraintOptionLabels();
        if (this.state.lastResult) this.scheduleSketchRender(this.state.lastResult);
      });

      const spectrumEl = document.getElementById('steelColorSpectrum');
      const tempInputEl = document.getElementById('targetTemp');
      if (spectrumEl && tempInputEl) {
        const pctToTemp = (pct) => {
          const p = Math.max(0, Math.min(100, pct));
          let t = 0;
          if (p <= 25) t = (p / 25) * 290;
          else if (p <= 43) t = 290 + ((p - 25) / 18) * 90;
          else if (p <= 60) t = 380 + ((p - 43) / 17) * 140;
          else if (p <= 75) t = 520 + ((p - 60) / 15) * 80;
          else if (p <= 87) t = 600 + ((p - 75) / 12) * 50;
          else t = 650 + ((p - 87) / 13) * 150;
          return Math.max(100, Math.min(800, Math.round(t)));
        };

        const applyPointerTemp = (clientX) => {
          const rect = spectrumEl.getBoundingClientRect();
          if (!rect.width) return;
          const pct = ((clientX - rect.left) / rect.width) * 100;
          tempInputEl.value = String(pctToTemp(pct));
          this.updateAll();
        };

        let dragging = false;
        spectrumEl.addEventListener('pointerdown', (e) => {
          dragging = true;
          spectrumEl.classList.add('dragging');
          if (spectrumEl.setPointerCapture) {
            try { spectrumEl.setPointerCapture(e.pointerId); } catch (err) {}
          }
          applyPointerTemp(e.clientX);
        });
        spectrumEl.addEventListener('pointermove', (e) => {
          if (dragging) applyPointerTemp(e.clientX);
        });
        const stopDrag = (e) => {
          if (!dragging) return;
          dragging = false;
          spectrumEl.classList.remove('dragging');
          if (spectrumEl.releasePointerCapture) {
            try { spectrumEl.releasePointerCapture(e.pointerId); } catch (err) {}
          }
        };
        spectrumEl.addEventListener('pointerup', stopDrag);
        spectrumEl.addEventListener('pointercancel', stopDrag);
        spectrumEl.addEventListener('keydown', (e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
          e.preventDefault();
          const cur = parseFloat(tempInputEl.value) || 600;
          const step = e.shiftKey ? 20 : 5;
          const next = Math.max(100, Math.min(800, Math.round(cur + (e.key === 'ArrowRight' ? step : -step))));
          tempInputEl.value = String(next);
          this.updateAll();
        });
      }

      const scrollTopBtn = document.getElementById('btnScrollTop');
      if (scrollTopBtn) {
        const toggleScrollBtn = () => {
          scrollTopBtn.classList.toggle('hidden', window.scrollY < 180);
        };
        window.addEventListener('scroll', toggleScrollBtn, { passive: true });
        toggleScrollBtn();
        scrollTopBtn.addEventListener('click', () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    },

    readFormValues() {
      const val = (id, def) => {
        const el = document.getElementById(id);
        return el ? el.value : def;
      };
      const heatLenRaw = val('heatLength', '');
      const customAllowRaw = val('customAllowable', '');
      return {
        projectName: val('projectName', ''),
        blockNo: val('blockNo', ''),
        drawingNo: val('drawingNo', ''),
        restraintLevel: val('restraintLevel', 'low'),
        structureType: val('structureType', 'free'),
        thickness: val('thickness', '15'),
        totalLength: val('totalLength', '2000'),
        weldPosition: val('weldPosition', '1000'),
        currentDistortion: val('currentDistortion', '10.0'),
        weldSide: val('weldSide', 'top'),
        steelGrade: val('steelGrade', 'carbon'),
        heatingPattern: val('heatingPattern', 'line'),
        leverArm: val('leverArm', ''),
        heatLengthMm: String(heatLenRaw).trim() === '' ? undefined : heatLenRaw,
        toleranceStandard: val('toleranceStandard', 'provisional'),
        customAllowable: String(customAllowRaw).trim() === '' ? undefined : customAllowRaw,
        veeDepth: val('veeDepth', '150'),
        restraintFactor: val('restraintFactor', '0.15'),
        targetTemp: val('targetTemp', '600'),
        heatWidth: val('heatWidth', '50'),
        coolingMethod: val('coolingMethod', 'air'),
        travelSpeed: val('travelSpeed', '150'),
        delayTime: val('delayTime', '0.5')
      };
    },

    applyFormValues(data) {
      if (!data) return;
      const fields = [
        'projectName', 'blockNo', 'drawingNo',
        'restraintLevel', 'structureType', 'steelGrade', 'thickness', 'totalLength', 'weldPosition',
        'currentDistortion', 'weldSide', 'heatingPattern', 'veeDepth', 'toleranceStandard',
        'restraintFactor', 'targetTemp', 'heatWidth', 'coolingMethod', 'travelSpeed', 'delayTime'
      ];
      fields.forEach((key) => {
        const el = document.getElementById(key);
        if (el && data[key] !== undefined && data[key] !== null) {
          el.value = data[key];
        }
      });
      const leverEl = document.getElementById('leverArm');
      if (leverEl) {
        leverEl.value = (data.leverArm !== undefined && data.leverArm !== null) ? data.leverArm : '';
      }
      const heatLenEl = document.getElementById('heatLength');
      if (heatLenEl) {
        heatLenEl.value = (data.heatLengthMm !== undefined && data.heatLengthMm !== null) ? data.heatLengthMm : '';
      }
      const customAllowEl = document.getElementById('customAllowable');
      if (customAllowEl) {
        customAllowEl.value = (data.customAllowable !== undefined && data.customAllowable !== null) ? data.customAllowable : '';
      }
      const centerChk = document.getElementById('chkWeldCenter');
      const lenEl = document.getElementById('totalLength');
      const weldEl = document.getElementById('weldPosition');
      if (centerChk && lenEl && weldEl) {
        const L = parseFloat(lenEl.value) || 0;
        const D = parseFloat(weldEl.value) || 0;
        centerChk.checked = Math.abs(D - L / 2) < 0.01;
      }
      this.togglePatternInputs();
      this.toggleTrailingInputs();
    },

    updateRestraintIfNeeded(force) {
      const el = document.getElementById('restraintFactor');
      if (!el || typeof HSCCalculator === 'undefined') return;
      if (!force && el.value) return;
      const level = document.getElementById('restraintLevel')?.value || 'low';
      const structType = document.getElementById('structureType')?.value || 'free';
      const thickness = document.getElementById('thickness')?.value || 15;
      el.value = HSCCalculator.getRecommendedRestraint(structType, thickness, level).toFixed(2);
    },

    togglePatternInputs() {
      const pattern = document.getElementById('heatingPattern')?.value || 'line';
      const structType = document.getElementById('structureType')?.value || 'free';
      const t = parseFloat(document.getElementById('thickness')?.value) || 6;

      const veeGrp = document.getElementById('veeGroup');
      if (veeGrp) veeGrp.classList.toggle('hidden', pattern !== 'vee');

      const beamTypes = (typeof HSCCalculator !== 'undefined' && HSCCalculator.BEAM_TYPES)
        ? HSCCalculator.BEAM_TYPES
        : ['tbar', 'hbeam', 'box', 'tubular'];
      const needLever = beamTypes.includes(structType) && pattern !== 'vee';
      const leverGrp = document.getElementById('leverArmGroup');
      const leverEl = document.getElementById('leverArm');
      if (leverGrp) leverGrp.classList.toggle('hidden', !needLever);
      if (leverEl) leverEl.min = String(t);

      const heatLenGrp = document.getElementById('heatLengthGroup');
      if (heatLenGrp) heatLenGrp.classList.toggle('hidden', pattern !== 'line');

      const tolStd = document.getElementById('toleranceStandard')?.value || 'provisional';
      const customAllowGrp = document.getElementById('customAllowableGroup');
      const tolRow = document.getElementById('toleranceRow');
      if (customAllowGrp) customAllowGrp.classList.toggle('hidden', tolStd !== 'custom');
      if (tolRow) tolRow.classList.toggle('single-col', tolStd !== 'custom');
    },

    toggleTrailingInputs() {
      const method = document.getElementById('coolingMethod')?.value;
      const group = document.getElementById('trailingGroup');
      if (group) {
        group.classList.toggle('hidden', method !== 'trailingWater');
      }
    },

    applyI18n() {
      const d = this.getDict();
      if (d.appTitleFull) {
        document.title = `${d.appTitleFull} | AWS D1.1`;
      }
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (d[key] !== undefined) el.textContent = d[key];
      });
      document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = el.getAttribute('data-i18n-html');
        if (d[key] !== undefined) el.innerHTML = d[key];
      });
      document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const key = el.getAttribute('data-i18n-title');
        if (d[key] !== undefined) el.setAttribute('title', d[key]);
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (d[key] !== undefined) el.setAttribute('placeholder', d[key]);
      });
      this.syncRestraintOptionLabels();
      this.syncCompanyBrandUI();
    },

    syncCompanyBrandUI() {
      if (!root.CompanyBrand) return;
      const brandBtn = document.getElementById('btnCompanyBrandHsc');
      if (brandBtn) {
        brandBtn.textContent = root.CompanyBrand.btnLabel(this.state.lang);
      }
      const box = document.getElementById('printCompanyBrand');
      if (box) {
        const b = root.CompanyBrand.get();
        const safeName = (b.companyName || '').replace(/[<>&"]/g, '');
        const imgHtml = b.companyLogo ? `<img src="${b.companyLogo}" alt="${safeName}" />` : '';
        box.innerHTML = `${imgHtml}<span>${safeName}</span>`;
      }
    },

    syncRestraintOptionLabels() {
      const sel = document.getElementById('restraintLevel');
      if (!sel) return;
      const d = this.getDict();
      const isNarrow = window.innerWidth <= 600 || (sel.clientWidth > 0 && sel.clientWidth < 360);
      const shortMap = {
        low: 'Low Restraint',
        medium: 'Medium Restraint',
        high: 'High Restraint'
      };
      const fullMap = {
        low: d.optRestraintLow || shortMap.low,
        medium: d.optRestraintMedium || shortMap.medium,
        high: d.optRestraintHigh || shortMap.high
      };
      Array.from(sel.options).forEach((opt) => {
        if (shortMap[opt.value]) {
          opt.textContent = isNarrow ? shortMap[opt.value] : fullMap[opt.value];
        }
      });
    },

    clearValidationErrors() {
      document.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
      document.querySelectorAll('.field-error-msg').forEach((el) => el.remove());
    },

    renderValidationErrors(errors) {
      const d = this.getDict();
      const setTxt = (id, txt) => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
      };
      setTxt('calcShrinkage', '-');
      setTxt('calcVertical', '-');
      setTxt('calcVerticalBoth', '-');

      ['tempSafetyBanner', 'distortionJudgmentBanner', 'cycleResultBox', 'warningsList', 'torchTimeInfo'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });

      ['btnSaveRecord', 'btnPrintA4'].forEach((id) => {
        const btn = document.getElementById(id);
        if (btn) btn.disabled = true;
      });
      const csvBtn = document.getElementById('btnExportCSV');
      if (csvBtn) csvBtn.disabled = this.state.records.length === 0;

      (errors || []).forEach((err) => {
        const inputEl = document.getElementById(err.field);
        if (!inputEl) return;
        const box = inputEl.closest('.input-box') || inputEl;
        box.classList.add('is-invalid');
        const fieldWrap = inputEl.closest('.form-field');
        if (fieldWrap) {
          const msgEl = document.createElement('div');
          msgEl.className = 'field-error-msg';
          msgEl.textContent = err.code === 'min'
            ? (d.errMin || 'Must be at least {min}').replace('{min}', String(err.min))
            : (d.errInvalid || 'Enter a valid value');
          fieldWrap.appendChild(msgEl);
        }
      });
    },

    renderWarnings(res) {
      const box = document.getElementById('warningsList');
      if (!box) return;
      const d = this.getDict();
      const map = {
        TEMP_OVER_LIMIT: 'warnTempOverLimit',
        BLUE_HEAT_RANGE: 'warnBlueHeat',
        TRAILING_WATER_315: 'warnTrailingWater315',
        WATER_COOL_315: 'warnWaterCool315',
        OVER_CORRECTION: 'warnOverCorrection',
        STEP_TOO_COARSE: 'warnStepTooCoarse',
        CYCLES_EXCEED: 'warnCyclesExceed',
        NO_EFFECT: 'warnNoEffect',
        C_CLAMPED: 'warnCClamped',
        D_CLAMPED: 'warnDClamped',
        ROTATION_EXCEED: 'warnRotationExceed',
        ALLOWABLE_PROVISIONAL: 'warnAllowableProvisional'
      };
      const items = (res.warnings || []).filter((w) => map[w.code]);
      if (items.length === 0) {
        box.classList.add('hidden');
        box.innerHTML = '';
        return;
      }
      box.classList.remove('hidden');
      box.innerHTML = items.map((w) => {
        const raw = d[map[w.code]] || w.code;
        const txt = raw
          .replace('{limit}', String(res.maxTempLimit || 650))
          .replace('{n}', String(res.recCycles || 0));
        const cls = w.level === 'info' ? 'info' : 'warn';
        const icon = w.level === 'info' ? 'ℹ️ ' : '⚠️ ';
        return `<div class="warn-item ${cls}">${icon}${txt}</div>`;
      }).join('');
    },

    updateAll() {
      if (typeof HSCCalculator === 'undefined') return;
      this.clearValidationErrors();
      const params = this.readFormValues();
      const res = HSCCalculator.calculateStraightening(params);

      if (!res.valid) {
        this.state.lastResult = null;
        this.syncPrintProjectMeta(params);
        this.renderValidationErrors(res.errors);
        return;
      }

      ['tempSafetyBanner', 'distortionJudgmentBanner', 'torchTimeInfo'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('hidden');
      });
      ['btnSaveRecord', 'btnPrintA4', 'btnExportCSV'].forEach((id) => {
        const btn = document.getElementById(id);
        if (btn) btn.disabled = false;
      });

      this.state.lastResult = res;
      if (typeof HSCDataStore !== 'undefined') {
        if (this._saveTimer) clearTimeout(this._saveTimer);
        this._saveTimer = setTimeout(() => {
          HSCDataStore.saveLastState(params);
        }, 250);
      }

      this.renderResults(res);
      this.renderWarnings(res);
      this.syncPrintProjectMeta(params);
      this.syncDynamicLabels(res);
      this.scheduleSketchRender(res);
    },

    syncPrintProjectMeta(params) {
      const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = (val && String(val).trim()) ? String(val).trim() : '-';
      };
      setTxt('printProjectVal', params.projectName);
      setTxt('printBlockVal', params.blockNo);
      setTxt('printDrawingVal', params.drawingNo);
    },

    syncDynamicLabels(res) {
      const d = this.getDict();
      const setTxt = (id, txt) => {
        const el = document.getElementById(id);
        if (el && txt) el.textContent = txt;
      };
      // 형상별 치수 라벨 정합화
      if (res.structureType === 'flange') {
        setTxt('lblDimL', d.lblDimLFlange || d.cvsFlangeWidth || d.lblDimL);
        setTxt('lblThickness', d.lblThickFlange || d.lblThickness);
      } else if (res.structureType === 'panel') {
        setTxt('lblDimL', d.lblDimLPanel || d.lblDimL);
        setTxt('lblThickness', d.lblThickness);
      } else {
        setTxt('lblDimL', d.lblDimL);
        setTxt('lblThickness', d.lblThickness);
      }
      // 가열 패턴별 폭·결과 라벨 정합화
      if (res.heatingPattern === 'vee') {
        setTxt('lblWidth', d.lblWidthVee || d.lblWidth);
        setTxt('lblResSingle', d.resSingleVee || d.resSingle);
      } else if (res.heatingPattern === 'spot') {
        setTxt('lblWidth', d.lblWidthSpot || d.lblWidth);
        setTxt('lblResSingle', d.resSingleSpot || d.resSingle);
      } else {
        setTxt('lblWidth', d.lblWidth);
        setTxt('lblResSingle', d.resSingle);
      }
    },

    scheduleSketchRender(res) {
      if (this._sketchRafId !== null && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(this._sketchRafId);
      }
      if (typeof requestAnimationFrame === 'function') {
        this._sketchRafId = requestAnimationFrame(() => {
          this._sketchRafId = null;
          this.renderSketch(res);
        });
      } else {
        this.renderSketch(res);
      }
    },

    renderResults(res) {
      const d = this.getDict();

      // 온도 안전 배너 (강종별 허용 온도 및 ISO 청열 취성 구간 동적 반영)
      const bannerEl = document.getElementById('tempSafetyBanner');
      if (bannerEl) {
        if (!res.isTempSafe) {
          bannerEl.className = 'status-banner fail';
          bannerEl.textContent = (d.warnTemp || '').replace(/650/g, String(res.maxTempLimit || 650));
        } else if (res.isBlueHeatRange) {
          bannerEl.className = 'status-banner fail';
          bannerEl.textContent = d.warnBlueHeat || '';
        } else {
          bannerEl.className = 'status-banner pass';
          bannerEl.textContent = (d.safeTemp || '').replace(/650/g, String(res.maxTempLimit || 650));
        }
      }

      // 강재 발광 색상 가이드 갱신
      if (res.heatColor) {
        const chip = document.getElementById('steelColorChip');
        const txt = document.getElementById('steelColorText');
        const marker = document.getElementById('steelColorMarker');
        const colorLabelMap = {
          black: d.colorBlack || 'Black Heat (< 290°C)',
          blue: d.colorBlue || 'Blue Heat (290~380°C)',
          faintRed: d.colorFaintRed || 'Faint Dark Red (380~520°C)',
          darkRed: d.colorDarkRed || 'Dark Red · Optimal (520~600°C)',
          dullRed: d.colorDullRed || 'Dull Red · Upper Limit (600~650°C)',
          overheat: d.colorOverheat || 'Bright Red · Overheat (> 650°C)'
        };
        if (chip) chip.style.backgroundColor = res.heatColor.hex;
        if (txt) txt.textContent = `${res.T_target}°C — ${colorLabelMap[res.heatColor.key] || ''}`;
        if (marker) marker.style.left = `${res.heatColor.pct}%`;
        const spectrumEl = document.getElementById('steelColorSpectrum');
        if (spectrumEl) spectrumEl.setAttribute('aria-valuenow', String(Math.round(res.T_target)));
      }

      // 국제 규격 초기 변형 합/부 판정 배너 (구체적 근거 포함)
      const judgeEl = document.getElementById('distortionJudgmentBanner');
      if (judgeEl) {
        judgeEl.className = 'status-banner ' + (res.isDistortionPass ? 'pass' : 'fail');
        const tpl = res.isDistortionPass ? (d.distPassFmt || '') : (d.distFailFmt || '');
        const mainMsg = tpl
          .replace('{init}', res.initDistortion.toFixed(1))
          .replace('{allow}', res.allowableDistortion.toFixed(1));
        const basisTpl = res.isDistortionPass ? (d.distPassBasisFmt || '') : (d.distFailBasisFmt || '');
        const basisMsg = basisTpl
          .replace('{std}', res.distortionStdCode || '')
          .replace('{expr}', res.distortionFormulaExpr || '')
          .replace('{allow}', res.allowableDistortion.toFixed(2))
          .replace('{margin}', Math.abs(res.distortionMargin || 0).toFixed(2));
        judgeEl.innerHTML = `<div>${mainMsg}</div>${basisMsg ? `<div class="judge-basis">${basisMsg}</div>` : ''}`;
      }

      // 수치 결과
      const setTxt = (id, txt) => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
      };
      setTxt('calcShrinkage', res.deltaL.toFixed(3));
      setTxt('calcVertical', res.deltaVertical.toFixed(3));
      setTxt('calcVerticalBoth', res.applyVertical.toFixed(3));

      const bothCard = document.getElementById('bothToesCard');
      const tjointNote = document.getElementById('tjointNote');
      const singleOnly = Boolean(res.isSingleSide || res.isTjoint);
      if (bothCard) bothCard.classList.toggle('hidden', singleOnly);
      if (tjointNote) {
        tjointNote.classList.toggle('hidden', !singleOnly);
        if (res.heatingPattern === 'vee') {
          tjointNote.textContent = (d.veeInfoFmt || d.noteVeeSpot || '')
            .replace('{deg}', String(res.veeAngleDeg || 0))
            .replace('{depth}', String(res.veeDepth || 150));
        } else if (res.heatingPattern === 'spot') {
          tjointNote.textContent = (d.spotInfoFmt || d.noteVeeSpot || '')
            .replace('{dia}', String(res.W_heat || 50))
            .replace('{pitch}', String(res.spotPitchMm || 125));
        } else if (res.structureType === 'flange') {
          tjointNote.textContent = d.noteFlange || d.noteTjoint || '';
        } else {
          tjointNote.textContent = d.noteTjoint || '';
        }
      }

      // 권장 가열 횟수 및 잔류 처짐 (규격 합격 시 교정 불필요하므로 숨김)
      const cycleBox = document.getElementById('cycleResultBox');
      if (cycleBox) {
        if (!res.isDistortionPass && res.applyVertical > 0 && res.initDistortion > 0) {
          cycleBox.classList.remove('hidden');
          setTxt('recCyclesVal', `${res.recCycles} ${d.cycleUnit || ''}`);
          setTxt('remainDistVal', `${res.remainDistortion.toFixed(3)} mm`);
          const lastWRow = document.getElementById('lastPassWidthRow');
          if (lastWRow) {
            const showLastW = res.lastPassWidthMm !== null && res.lastPassWidthMm !== undefined;
            lastWRow.classList.toggle('hidden', !showLastW);
            if (showLastW) {
              setTxt('lastPassWidthVal', `${res.lastPassWidthMm} mm`);
            }
          }
          const warnEl = document.getElementById('overCorrectWarn');
          if (warnEl) {
            warnEl.classList.toggle('hidden', !res.isOverCorrection);
            warnEl.innerHTML = d.warnOver || '';
          }
        } else {
          cycleBox.classList.add('hidden');
        }
      }

      // 권장 토치 화구, 선상 가열 권장 속도 및 예상 소요 시간 갱신
      if (res.workEst) {
        setTxt('torchTipVal', res.workEst.tipSpec);
        const speedRow = document.getElementById('lineSpeedRow');
        if (speedRow) {
          const isLine = res.heatingPattern === 'line';
          speedRow.classList.toggle('hidden', !isLine);
          if (isLine) {
            setTxt('lineSpeedVal', `${res.workEst.lineSpeedRec} mm/min (${res.workEst.lineSpeedRange})`);
          }
        }
        const minUnit = d.unitMin || 'min';
        const timeTxt = res.workEst.totalEstMin > 0
          ? `${res.workEst.cycleMin} ${minUnit}/cycle · ${d.lblTotal || 'Total'} ~${res.workEst.totalEstMin} ${minUnit}`
          : `${res.workEst.cycleMin} ${minUnit}/cycle (${d.lblHeatCool || 'Heat+Cool'})`;
        setTxt('workTimeVal', timeTxt);
      }
    },

    renderSketch(res) {
      if (typeof HSCSketch === 'undefined') return;
      const canvas = document.getElementById('straighteningSketch');
      const d = this.getDict();
      const isDark = this.state.theme === 'dark';
      HSCSketch.draw(canvas, res, d, isDark);
    },

    buildRecordSnapshot() {
      const params = this.readFormValues();
      const res = this.state.lastResult || HSCCalculator.calculateStraightening(params);
      if (!res || !res.valid) return null;
      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const savedAt = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

      return {
        savedAt,
        projectName: params.projectName || '',
        blockNo: params.blockNo || '',
        drawingNo: params.drawingNo || '',
        restraintLevel: res.restraintLevel,
        structureType: params.structureType,
        steelGrade: res.steelGrade,
        weldSide: res.weldSide,
        heatingPattern: res.heatingPattern,
        leverArm_mm: res.leverArm,
        heatLength_mm: params.heatLengthMm || '',
        toleranceStandard: res.toleranceStandard || 'provisional',
        customAllowable_mm: params.customAllowable || '',
        veeDepth_mm: res.veeDepth,
        thickness_mm: res.t,
        totalLength_mm: res.L,
        weldPosition_mm: res.D,
        initialDistortion_mm: res.initDistortion,
        restraintFactor: res.c,
        targetTemp_C: res.T_target,
        heatWidth_mm: res.W_heat,
        coolingMethod: res.coolMethod,
        deltaL_mm: res.deltaL.toFixed(3),
        deltaVerticalSingle_mm: res.deltaVertical.toFixed(3),
        deltaVerticalBoth_mm: res.applyVertical.toFixed(3),
        recommendedCycles: res.recCycles,
        remainingDistortion_mm: res.remainDistortion.toFixed(3),
        rawParams: params
      };
    },

    saveCurrentRecord() {
      if (typeof HSCDataStore === 'undefined') return;
      if (!this.state.lastResult || !this.state.lastResult.valid) return;
      const snap = this.buildRecordSnapshot();
      HSCDataStore.saveLastState(snap.rawParams);
      this.state.records = HSCDataStore.addRecord(snap);
      this.renderRecords();
      alert(this.getDict().alertSave || 'Saved');
    },

    loadLastSaved() {
      if (typeof HSCDataStore === 'undefined') return;
      const last = HSCDataStore.getLastState();
      if (!last) {
        alert(this.getDict().alertNoData || 'No saved data');
        return;
      }
      this.applyFormValues(last);
      this.updateAll();
      alert(this.getDict().alertLoad || 'Loaded');
    },

    exportRecordsCSV() {
      if (typeof HSCDataStore === 'undefined') return;
      const snap = this.buildRecordSnapshot();
      if (!this.state.records.length && !snap) {
        alert(this.getDict().alertNoData || 'No data');
        return;
      }
      HSCDataStore.exportCSV(this.state.records, snap);
    },

    exportRecordsJSON() {
      if (typeof HSCDataStore === 'undefined') return;
      HSCDataStore.exportJSON(this.state.records);
    },

    importRecordsJSON(file) {
      if (typeof HSCDataStore === 'undefined' || !file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const merged = HSCDataStore.importJSON(String(reader.result || ''));
        if (!merged) {
          alert(this.getDict().alertImportErr || 'Invalid JSON file');
          return;
        }
        this.state.records = merged;
        this.renderRecords();
        alert(this.getDict().alertImportOk || 'Backup restored');
      };
      reader.readAsText(file, 'utf-8');
    },

    clearAllRecords() {
      if (typeof HSCDataStore === 'undefined') return;
      if (!confirm(this.getDict().confirmClearAll || 'Delete all?')) return;
      this.state.records = HSCDataStore.clearRecords();
      this.renderRecords();
    },

    renderRecords() {
      if (!root.HSCRecordsUI) return;
      const q = document.getElementById('recordSearchInput')?.value || '';
      root.HSCRecordsUI.renderRecords(
        this.state.records,
        this.getDict(),
        (i) => {
          const rec = this.state.records[i];
          if (rec && rec.rawParams) {
            this.applyFormValues(rec.rawParams);
            this.updateAll();
          }
        },
        (i) => {
          this.state.records = HSCDataStore.deleteRecord(i);
          this.renderRecords();
        },
        q
      );
    },

    printA4Sheet() {
      if (!this.state.lastResult || !this.state.lastResult.valid) return;
      if (root.HSCRecordsUI) root.HSCRecordsUI.printA4Sheet();
    }
  };

  root.HSCApp = App;
  document.addEventListener('DOMContentLoaded', () => App.init());
})(typeof window !== 'undefined' ? window : globalThis);
