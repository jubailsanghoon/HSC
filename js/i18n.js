/**
 * HSC - Dynamic Multilingual Locale Loader
 */
const I18N = {};
(function (root) {
  'use strict';
  const sync = () => {
    const map = root.__HSC_LOCALES__ || {};
    Object.keys(map).forEach((k) => { I18N[k] = map[k]; });
  };
  sync();
  const _loadingLocales = {};
  root.HSCI18n = {
    ensureLocale(lang) {
      const l = (lang || 'ko').slice(0, 2).toLowerCase();
      if (!/^(ko|en|zh|ja|es|vi|id|th|hi|bn|pt|tr|de|pl)$/.test(l)) return Promise.resolve('ko');
      const map = root.__HSC_LOCALES__ = root.__HSC_LOCALES__ || {};
      if (map[l]) { I18N[l] = map[l]; return Promise.resolve(l); }
      if (typeof document === 'undefined') return Promise.resolve(l);
      if (_loadingLocales[l]) return _loadingLocales[l];
      if (typeof HeaderKit !== 'undefined' && HeaderKit.notifyLangDownload) {
        HeaderKit.notifyLangDownload(l, 'loading');
      }
      _loadingLocales[l] = new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = 'locales/' + l + '.js?v=1.2.16';
        s.async = true;
        s.onload = () => {
          if (map[l]) I18N[l] = map[l];
          if (typeof HeaderKit !== 'undefined' && HeaderKit.notifyLangDownload) {
            HeaderKit.notifyLangDownload(l, 'done');
          }
          resolve(l);
        };
        s.onerror = () => {
          if (typeof HeaderKit !== 'undefined' && HeaderKit.notifyLangDownload) {
            HeaderKit.notifyLangDownload(l, 'error');
          }
          resolve('ko');
        };
        (document.head || document.documentElement).appendChild(s);
      });
      return _loadingLocales[l];
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined') { module.exports = I18N; }
