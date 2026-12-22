/**
 * shared-header-kit/company-brand.js
 * 공용 회사명 & 회사 로고 저장/모달/보고서 헤더 모듈 (5개국어 지원)
 */
(function (root) {
    'use strict';

    const BRAND_KEY = 'ISKOREA_COMPANY_BRAND_V1';
    const DEFAULT_COMPANY_NAME = 'ISKorea Solutions';
    const DEFAULT_COMPANY_LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAABHjSURBVHhe7VsLdFNVut7No3of8nKN46h37lqu6zgqo66l6/pCASm0SfpIm0eTPpO+Cy1N0qRp0QF1HB3HqwjyKlAQEEGEAWV8zHKccUDEuUh5a0vf75SCzggo11G+u/69kzTZTdrAiOs63m+tf52zd87Z5+xv//+///2fHXb+/PkkAL/6vgo7f/78InyPQQQ8IVd+n/CdIeD8+fNy1TeC7wwBlwpRCSDGDx06hAMHGnH40EEcIjl4QIi/TPX0+8GDB/H111/LTVwwPvzwQzQ27scBWQ40orGxEXv27MH777+PTz/9VL71ohGVgN7eXpjMZlhMRhhSdTCkJodLGh11sJqNMBpN6O7ulpuIGaTdi55biGxzOkz6FJjSU2FKTxOiT4HRYIA504rHHnsMd911F9rb2+UmLhpRCejp6UGpPRtXJc6HOudNXGbZhsusvwmRbbz+ypnzUZRnRVdXl9xERLulOrl+yeJFsFn0+PfkRxCf84Z4VuZWflTb/wD2wJPQ6tLgcbtw7NixYDuhiNRuLIhKQF9fHwqzMjAxcx3Y/HNQ1p6AovYElHVCFN5BsJ9/gfHWl2CzpMesAfJLLlu6BAWWNFyrWQDm7ENc7RB/jsLrQ9zDZ8DsHyLR6sTsEjv27dsXdm8o5HZjxRgEGDDJWI+4ulNQVXdA6WoPk7jak5hgXgO7NQM9PbEREIr6FctRkmvCdUnzwBw9UNX0QlXdDhW1P+8UWO4ezEjNQ0VRDvcPlwKjE5BtxCTjSsTVnYTS5SfA2caPRAjVXywBa9Y0oDBLjx8necGcvVDV9PA2iQDSAJb7HhIySlBZnIO9ez+Qb//GMAoBvSjMIgLqwWpPQuHsgtLZASWNEH/RDig4AWthtxq4zyDIqhjJNhsaVqM4x4DrdXVgczug9PRygqnzyrohrvZTUwow227B3r17w9q6UIx1z6gEFGQZMJFMwHsSKv6C4SJMYC1sloyIPiBS5zdsWI8S6vwsB1hlJ5Q1vVA6SbP8nc//M+5PLsScwmz86U+7orYj10UrR7ovFKMQIExgIpmAd4jbZagfoDJpwMSgBoQTID+IsHHjRhRn6/ETXQ1YpRh5hYtMqg3K2kGwgkZMSStHWZ4Jf/zju/LtlwRjEGDABIuYBWi0We0pTobCewKKuiHELfgS4y0v8ilMJkDG5s2bUW7LxI1JVWCzj0NZ08+J5ASQzRcewN26Ysy2Z+Kdd96Rb79kiEpAb28PSmzZ+MGseVBlvQq1eTPUps38GG/ejMsyX4Y6ayeuTHgIhbkWdHePjAMC2LZtK0rzjLgpqRKsvAUqdx9UjjaoyKF6B8AKD+Hu1ApO0Fu/+518+yVFVALIqeXk5KC4wIY8i1GI1YS8LBPy6WghMaK4IB+5eXkRAyHC9u3bUZZnxGRNJVjxR1BV90I9txWqqlaoPP1ghYdxp64M5TYz3njjjeB9sgnJ5WiQr4tUDq0bQUDoBT6fD/19ffD5BoIyGDgfEMeB/n74fIPBe0Ox49VXUZZvwm2a2WBFR6Hy+KCqaoM60PmiI7gjuZJ3/rXXXgveJ7cjv7RcjrVOLhNGEBDA2bNnsfj557Fy+WKsWvIsVi9bGJRVS+n4HFYvfRYrly3Gc4sW4fTp02H302iSSt+eVMxVnDqscLRB6WiF0tMHVnwMt+sqUZ5vxo4dO8LulSG/dKSyXBcrohLQ1dWJ3Gwr7kmyYvJMO26dZcOtM2342cx83EoyKx8/m1WIuxKzkG3NDFugUOfLbGbcmVwOVnSQd5g6rnC2QlHTD1byEW7TVnKHt3Xr1rDnftuISgDFAeTdL9M9D+bwgZU3g5UfFzKbpBmsagDqtNXIt6Sjxx8H/P6dd/jI35lkA7Pvh7LGBwXvfBsUnh6w0ibcmlzNTePll18OPk8ewUjlsdQ5UC+XR7tvVAJoLTDBuBLMewoKZwcUrg4oKAKs7hRH7wmMMzWgMNvETWb37t2YY7fi3tRSMPs+KD0DUJLa03RX3QlW0YrJSRWoLsvF1q2vBJ8V60sH6uTyxdQFMIKAwI+BQEgQMBSM/5XVbXzu5iNaO4hxptUot2dj06ZNcJbl415NLpjtA75aFCPfygMdIiyushU3aNyYU2DBli3Doy9jtBeWfw+Ux6qTfw9gBAEBBAMhWgsQARSncwLoSCPaDlZ7ApOyX0SmXgu7NR0zDKVgee8hzusTBPkDHX5Oc767C6yqE9drvSjITMGmTS/Jj70oROtcLBiTAFoLMFqjB5bBRIBbHGntfrl+BV5auRDTzZVgeXsQR2t5/6iTtihdpAWBJXQrFJ5esNmt+A+NB0XZGdi8eZP86G8VUQmglFgoAcN5AH/szvMBQ7g8dRm2r1uKnya7weZ08g7SkplGXuVshdrZAiWJi6QdCkcHFO5esDmtuCHRyUl45ZUtYc+W1Te0fqzyWHVyeQQBgR/7ggQIHxAYRUWID2DeE3ytUGrLQmFWOm5KqQOb0waFuzuo9ipnC1Su41C5WsS5X5SeTj6z/GTWXBRY9TxiDH2H0V5aLkeqk8vR6kYQEECYCXgHufoGRp7bNhFQO4TxmS+gwGrAL3/5OHdu12s8YBWdfhKo8y1QBztPRDRD7WqGytkEBfmEso9wk6YKRVnp2Llzp/waMUPuWKwYgwCaBVaAeX1+FaZRFZ2PcwkNuMLUgIJsI06f/gwbX9zAVfp63cNgFeT0OqB2HedmQCQEhcpOqm+GsqYbrPQYbkmqQFGWHq+/8br8KpcUMRBACRGfGMXAaLpagiYwzrQG+ZYMHjcQ1jSshj0zBT/W1IFVdUHlbucjT0TEO5sRT+eOFqgdoqx2NgkSSo5gclI5inMy8NZbb8mvEzMuVBNGISCQEVrOM7SB0Yv32/MwAWs5AaEZoZX1y1GQlY7rNA+Dze3kJAhNOI543vEWTkSAEKqjnCArOYpbE0u4Fr399tvB9gK2G4uNy+Wx6kYhoA8F5AMMK6CoHSYgIEECeErMMCIltnzZUtjMqbhO9yiYo4vn+2jU1Y4mLqLz4cJJKDqE2xOLedrs3XdjzwrJHY1WJyMqAbQMHvYBA0H1p5FUOo9D4WrlgdA48xqeE4yUEVq+bAls5jT8SPcLMGe30CDqvKM5IhFqB5HQC1bUiDt0pSjJNWLX7t1ys98oohLANYCvBYQTJM/P53VuAq18KqTZgdYCkXKCASxZ/Bxsmem4SvsLMFefyPs7WrlfiHcOE0Cdj+dxQzNUtb1ghR/izqQClOQZ8d57e+RmvzGMScBE4wqethKeu1U4MXpJmudrBjHetAa2UQggLHzmaeRn6vGD5F+BuUibOoQ/8DtG0Xm/P+DlJqhq+sBsf8adifkos2Xigw9i+zYgq71s8zLGJsAgCBCjQwQIz63m+bxBjDc3hBEgO6rA8dlnfo08Uxqu1DwF5upHfHUr77jaIUY93vkx4vnsIAhRVxEJPWAF/427NXZuDvv8X4eidUp+9ljXEKISQD5AOMF6vrJTV7fxVDgFMYKEVihrfRhnJhMwjqoBhK++/hpPP/UEckypmJTyLFh1P9Q8XBaRYjxvVzjJwLSpdnwsNCF3N+7V5KOiOAf7Gxvlpv8uRCegP/BdoJ7H/GIl2AGVU/gCHhHW+rgGjOYDQvG3r77Cf/36SeSY0jAxeSFY9UBwkcRNwu8XiBg1kU1EVzVB6e0Hs+3FfZpslNksOHT4sNz0RWNUAijCE1+GxGJIHVjVEREUGpMJmOjbYGwEEL788m944vFHkWVIxfjkRWCeE1ybgqrPzYue1TZc5/CTkP0HPKDLRXlhDo4ePSo3fVGISsBwHFAPBb0k5fEdw1+GVQ5a0JzAeJP4MiTHAQHINkc4d+5/8Pij85Fl1OMK3SKwamqf7P9jf4dDO0/1TVBXfcw/prC89zE1JR+F+VkjNkpEepZcJ5ejEhA0AUM9lDWDUFeJhRAXWuU5aBY4gfEUB4xCgIzAC3xx7hwe+XkdrBl6/GvKcjD3gOh4VSuPDNXkFPmMQL5AHBU1A1BYd2JqohFetxP9/f0YHBQp+dC2RyvLdaMSwE2AzwI+Hr5yEyDvT+pJ0yCPBP3TYIwEhOLs55/jsQUPITM9Bf+iXwXmFpomQm4igDpP2tAKRd0pKC2/xfQZWszzVOHs51/g6aeehD0vG21/x5aZqASQCdj5NFgPRe2AmLP5y9CH0TbxKdtLJnDxBBBOnzmDp554DLlZFkzQL4fK3Qu1q8NPOIkgWmF5DQlJ6ZjnnovTZ85iyeJnMWOmFrr0HFSUFqCjs1NuOiZEJYBPg/7P4xTw0EjE05zNR4hmgjZuGhPIB2QNEyCrWCTI17xOH1Fy0nBj0lzEOXu4pvFnVbVA6T2JOOubmJaQDPfcUpw5+znqlz2PxGlT8M9pK8GMv0VSihnVlSXo7hZ7FC4EUQkIC4Q8Pu4D+KjQesDRLj5v1Qz4d4gYeArtYrBr1y6eDJk8qxis5BDUrm7+LGqfnCyzvIkHEw2oqSrDX//6Ge+8JmEarkhegrjqPv5ZPc6yE4naDFSVF6K/fyDYtkx0pLqoBHAf4DcBigRFRscfClMsT+IdwETzGuSZ9WhpOY5z585dkNBqr8CahskJdt55ladXOEByeN4hsKy3cf+MNDhmF+Kz06extqEeSdPvwxXaZ8Dcg4h30aAc5z4qzrAV2hQDPI7ZGPD55O5ExZgETOJOsF+sBkPWArQapL084w0r4S40oaIwG65yO1zlNi7OMjpSWQiVnfy3QJ0NxZZk3DaLOn8Q6hrRed6hWh9Y9u8xNckMx+wCfPqXv2BtwyroEh7ABN1CMHc/4slR8rwCrTCPi51lmduh1ek5CUNDJ+UuRcToBFgDBIjlMI/U/GEraQN3WLa3ca32IVyX8giuSV6Aa3R0FOfXkugCx0dwjW6BqKc67Xz8kHIFRfugrukT0x0tsmi/QO67uD/RhMqSPHzyySfYsGEdNA9OwYSkJ8HcPv86IpBgESRQ6EyZK2XGJqSmGTGvpgonT52SuzUCUQkIzAK0SYrmX1J5kcYSOT6KA8hJqd0dYB4fD2tpkUMxPo0Qc/eJcy4h51TPpR/MMwi1q4vvF+BqTyOfuwtTZhpRUZSL3r4+bFi/HtqE6RiX9DSPGmkGUhL5flMh4dpJRFS1QOE9CbVhC5J1KahzV3HtCcUF+QA7bZQ0roSidojbm9rVKjZLOTtE2UHTVTviq9tFmeIDOlbTOWWAOvnagXt1CqUpK0RCKTK6hoSH2B1ijxB1XpODcrsVzc3N/D3om4Fel4irZ9Fewi4o3d2cAJ5UJQL8pkmOU+w6aUEcLd70G6BPzcDDXhd3ngFcAAH9/KPnP+kW891crOyIkFK/lB0GKz3qL9O5X6ie/0biv4eL/9pyvwTrj4DNaeKdvycpB6V5JjQ1N4W9y44d22HQTsO/0YbKqm6o3DQAFCwFfIBIslLWWgRRpAlDuCx9PVK0Wix4yIszZ86GtRlAVAIotDWbjPjPaam4eYoek6ek4ZYper+k4Zb7Sahe/DaZl+kaklR+5HW8PCyinXC5+f403DNNi6L8rKiLHCLBnJyAaxI8PNus9nSJQMlvltw0Xa1+YihzRZowgMuNLyFZb8FDtTURd5lHJYCmqVWrVuOFhpVY37CCy7rVy4PnYbKGpH5kfSziv29V/VI0NYWPvIxtW7fAoJmGazXzwRyUXusUGhA6I5CQk6T0Pa0gCw/jjgcz+d6mSOuViATIdvJtQ160hJ5v/802pGum4+oZtWBVvVC5O/1hOi2iaJoWqXs13312ADffZ+Rp+6Ym4VPkvkUkIBTyy0RDLNd8U9jy8makJ07FjzSP8h3mNBMJM/DHKZRFKj6EW6blIs+UHNWsCGMS8H8V27a+An3iVPxw5sMix+gRmsBHvuwYbpxiQY5BiyNHj8i3huE7SwBh86aNnISrNY/zlLuybpB/Z/zpdDuyMzT8bzZjIWYCIqm4XCebi1werU6GXCeXAyASUmbch6u0T4KVHMcNU+2wpCZg//798qUccjsRCZAvivbSsXRWhlwXy31jXbNxwzpokzS460EzjKmasC32YyEiAd9FrF/3AtJ0s/i/yi4E/zAEECh6vVD8QxFwMfh/Ar7v/x7/Xy2muPJOcqd2AAAAAElFTkSuQmCC";

    const I18N_MAP = {
        ko: {
            btn: '🏢 회사명/로고 설정',
            title: '보고서 회사명 & 로고 설정',
            desc: '등록한 회사명과 로고는 PDF 및 Excel 보고서 상단에 자동 배치됩니다.',
            nameLbl: '회사 / 조직명 (Organization)',
            logoLbl: '회사 로고 이미지 (PNG / JPG / SVG)',
            pickBtn: '🖼️ 로고 첨부',
            noFile: '선택된 파일 없음',
            clearBtn: '로고 제거',
            none: '등록된 로고가 없습니다.',
            close: '닫기',
            save: '저장',
            saved: '회사명 및 로고 설정이 저장되었습니다.'
        },
        en: {
            btn: '🏢 Company / Logo',
            title: 'Report Company Name & Logo',
            desc: 'Your company name and logo are automatically placed on PDF & Excel reports.',
            nameLbl: 'Company / Organization Name',
            logoLbl: 'Company Logo Image (PNG / JPG / SVG)',
            pickBtn: '🖼️ Upload Logo',
            noFile: 'No file chosen',
            clearBtn: 'Remove Logo',
            none: 'No logo uploaded.',
            close: 'Close',
            save: 'Save',
            saved: 'Company name and logo saved.'
        },
        zh: {
            btn: '🏢 公司名/徽标设置',
            title: '报告公司名称及徽标设置',
            desc: '设置后的公司名称与徽标将自动显示在 PDF 与 Excel 报告顶部。',
            nameLbl: '公司 / 组织名称',
            logoLbl: '公司徽标图片 (PNG / JPG / SVG)',
            pickBtn: '🖼️ 上传徽标',
            noFile: '未选择文件',
            clearBtn: '清除徽标',
            none: '尚未上传徽标。',
            close: '关闭',
            save: '保存',
            saved: '公司名称与徽标设置已保存。'
        },
        ja: {
            btn: '🏢 会社名/ロゴ設定',
            title: '報告書 会社名＆ロゴ設定',
            desc: '登録した会社名とロゴは PDF・Excel 報告書の上部に自動配置されます。',
            nameLbl: '会社名 / 組織名',
            logoLbl: '会社ロゴ画像 (PNG / JPG / SVG)',
            pickBtn: '🖼️ ロゴ添付',
            noFile: 'ファイル未選択',
            clearBtn: 'ロゴ削除',
            none: '登録されたロゴはありません。',
            close: '閉じる',
            save: '保存',
            saved: '会社名とロゴ設定を保存しました。'
        },
        es: {
            btn: '🏢 Empresa / Logo',
            title: 'Nombre de Empresa y Logo para Reportes',
            desc: 'El nombre y logo se colocarán automáticamente en reportes PDF y Excel.',
            nameLbl: 'Nombre de Empresa / Organización',
            logoLbl: 'Imagen de Logo (PNG / JPG / SVG)',
            pickBtn: '🖼️ Subir Logo',
            noFile: 'Ningún archivo seleccionado',
            clearBtn: 'Quitar Logo',
            none: 'No hay logo registrado.',
            close: 'Cerrar',
            save: 'Guardar',
            saved: 'Nombre de empresa y logo guardados.'
        }
    };

    function get() {
        try {
            const raw = JSON.parse(localStorage.getItem(BRAND_KEY) || 'null');
            if (raw && typeof raw === 'object') {
                const name = (typeof raw.companyName === 'string' && raw.companyName.trim()) ? raw.companyName.trim() : DEFAULT_COMPANY_NAME;
                const logo = typeof raw.companyLogo === 'string'
                    ? (raw.companyLogo === '' && raw._logoCleared ? '' : (raw.companyLogo || DEFAULT_COMPANY_LOGO))
                    : DEFAULT_COMPANY_LOGO;
                return { companyName: name, companyLogo: logo };
            }
        } catch (e) {}
        return { companyName: DEFAULT_COMPANY_NAME, companyLogo: DEFAULT_COMPANY_LOGO };
    }

    function set(companyName, companyLogo) {
        const cur = get();
        const nextName = typeof companyName === 'string' ? (companyName.trim() || DEFAULT_COMPANY_NAME) : cur.companyName;
        const nextLogo = typeof companyLogo === 'string' ? companyLogo : cur.companyLogo;
        const next = {
            companyName: nextName,
            companyLogo: nextLogo,
            _logoCleared: nextLogo === ''
        };
        try { localStorage.setItem(BRAND_KEY, JSON.stringify(next)); } catch (e) {}
        return { companyName: nextName, companyLogo: nextLogo };
    }

    function getDict(lang) {
        return I18N_MAP[lang] || I18N_MAP.en || I18N_MAP.ko;
    }

    function btnLabel(lang) {
        return getDict(lang).btn;
    }

    function readLogo(file, cb) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const maxSide = 240;
                let w = img.width, h = img.height;
                if (w > maxSide || h > maxSide) {
                    const sc = Math.min(maxSide / w, maxSide / h);
                    w = Math.round(w * sc);
                    h = Math.round(h * sc);
                }
                const c = document.createElement('canvas');
                c.width = w; c.height = h;
                c.getContext('2d').drawImage(img, 0, 0, w, h);
                cb(c.toDataURL('image/png'));
            };
            img.src = String(reader.result || '');
        };
        reader.readAsDataURL(file);
    }

    function openModal(lang, onSave) {
        const d = getDict(lang);
        const cur = get();
        let tempLogo = cur.companyLogo || '';

        let overlay = document.getElementById('cbBrandOverlay');
        if (overlay) overlay.remove();
        overlay = document.createElement('div');
        overlay.id = 'cbBrandOverlay';
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;';
        overlay.innerHTML = `
            <div style="width:100%;max-width:480px;background:#fff;color:#111;border-radius:14px;padding:18px 20px;box-shadow:0 16px 40px rgba(0,0,0,0.28);font-family:'Malgun Gothic',sans-serif;">
                <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #1e3a8a;padding-bottom:10px;margin-bottom:12px;">
                    <h3 style="margin:0;font-size:15px;font-weight:900;">${d.title}</h3>
                    <button type="button" id="cbBtnX" style="width:28px;height:28px;border:none;border-radius:7px;background:#1e3a8a;color:#fff;font-weight:900;cursor:pointer;">✕</button>
                </div>
                <p style="margin:0 0 12px 0;font-size:12px;color:#555;">${d.desc}</p>
                <label style="display:block;font-size:11.5px;font-weight:800;color:#444;margin-bottom:4px;">${d.nameLbl}</label>
                <input type="text" id="cbCompName" value="${(cur.companyName || '').replace(/"/g, '&quot;')}" placeholder="${DEFAULT_COMPANY_NAME}" style="width:100%;padding:8px 10px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:13px;font-weight:700;box-sizing:border-box;margin-bottom:12px;" />
                <label style="display:block;font-size:11.5px;font-weight:800;color:#444;margin-bottom:4px;">${d.logoLbl}</label>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <label style="padding:7px 12px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f1f5f9;font-size:12px;font-weight:800;cursor:pointer;">${d.pickBtn}<input type="file" id="cbLogoFile" accept="image/*" style="display:none;" /></label>
                    <span id="cbFileName" style="flex:1;font-size:11.5px;color:#64748b;">${d.noFile}</span>
                    <button type="button" id="cbClearBtn" style="padding:7px 10px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f1f5f9;font-size:12px;font-weight:800;cursor:pointer;">${d.clearBtn}</button>
                </div>
                <div id="cbPreview" style="margin-top:12px;padding:12px;border-radius:8px;background:#f8fafc;border:1px dashed #cbd5e1;text-align:center;">
                    ${tempLogo ? `<img src="${tempLogo}" style="max-height:54px;max-width:200px;object-fit:contain;" />` : `<span style="font-size:12px;color:#64748b;">${d.none}</span>`}
                </div>
                <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
                    <button type="button" id="cbCloseBtn" style="padding:8px 14px;border:none;border-radius:8px;background:#1e3a8a;color:#fff;font-weight:800;cursor:pointer;">${d.close}</button>
                    <button type="button" id="cbSaveBtn" style="padding:8px 16px;border:none;border-radius:8px;background:#ff7f00;color:#fff;font-weight:800;cursor:pointer;">${d.save}</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        const close = () => overlay.remove();
        overlay.onclick = (e) => { if (e.target === overlay) close(); };
        document.getElementById('cbBtnX').onclick = close;
        document.getElementById('cbCloseBtn').onclick = close;
        document.getElementById('cbLogoFile').onchange = (e) => {
            const f = e.target.files && e.target.files[0];
            if (f) document.getElementById('cbFileName').textContent = f.name;
            readLogo(f, (dataUrl) => {
                tempLogo = dataUrl;
                document.getElementById('cbPreview').innerHTML = `<img src="${dataUrl}" style="max-height:54px;max-width:200px;object-fit:contain;" />`;
            });
        };
        document.getElementById('cbClearBtn').onclick = () => {
            tempLogo = '';
            document.getElementById('cbFileName').textContent = d.noFile;
            document.getElementById('cbPreview').innerHTML = `<span style="font-size:12px;color:#64748b;">${d.none}</span>`;
        };
        document.getElementById('cbSaveBtn').onclick = () => {
            const saved = set(document.getElementById('cbCompName').value, tempLogo);
            close();
            if (typeof onSave === 'function') onSave(saved);
            alert(d.saved);
        };
    }

    function headerHtml(defaultTitle) {
        const b = get();
        if (!b.companyLogo && !b.companyName) return '';
        const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
        let logoSrc = b.companyLogo || '';
        if (logoSrc && !/^(data:|blob:|https?:|file:|\/)/i.test(logoSrc) && root.location && root.location.href) {
            try { logoSrc = new URL(logoSrc, root.location.href).href; } catch (e) {}
        }
        return `
            <div class="isk-brand-header" style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
                ${logoSrc ? `<img src="${logoSrc}" alt="Logo" style="height:36px;max-width:130px;object-fit:contain;" />` : ''}
                ${b.companyName ? `<span style="font-size:15px;font-weight:900;color:#111;">${esc(b.companyName)}</span>` : (defaultTitle ? `<span style="font-size:14px;font-weight:800;color:#333;">${esc(defaultTitle)}</span>` : '')}
            </div>
        `;
    }

    root.CompanyBrand = { get, set, getDict, btnLabel, openModal, headerHtml };
})(typeof window !== 'undefined' ? window : globalThis);
