/**
 * GrowCheck Cookie Consent
 * - Fonts sind self-hosted (kein Google Fonts nötig)
 * - Speichert Cookie-Präferenz in localStorage
 * - Stellt window.showCookieSettings() bereit (für Footer-Link)
 */
(function () {
  const KEY = 'growcheck_consent';

  function getConsent() { return localStorage.getItem(KEY); }
  function setConsent(val) { localStorage.setItem(KEY, val); }

  function injectCSS() {
    if (document.getElementById('gc-consent-css')) return;
    const s = document.createElement('style');
    s.id = 'gc-consent-css';
    s.textContent = `
      .gc-cookie-banner {
        position: fixed; bottom: 0; left: 0; right: 0; z-index: 9999;
        background: #0f3d24; color: rgba(255,255,255,0.88);
        padding: 14px 24px; box-shadow: 0 -4px 24px rgba(0,0,0,0.3);
        display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        font-size: 0.82rem; line-height: 1.5;
        transform: translateY(100%); transition: transform 0.35s cubic-bezier(.4,0,.2,1);
      }
      .gc-cookie-banner.gc-visible { transform: translateY(0); }
      .gc-cookie-text { flex: 1; min-width: 240px; }
      .gc-cookie-text a { color: #2ecc71; text-decoration: underline; }
      .gc-cookie-btns { display: flex; gap: 10px; flex-shrink: 0; flex-wrap: wrap; }
      .gc-btn-accept {
        background: #2ecc71; color: #0f3d24; border: none;
        padding: 9px 22px; border-radius: 8px; font-weight: 700;
        font-size: 0.82rem; cursor: pointer;
        font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        transition: background 0.2s; white-space: nowrap;
      }
      .gc-btn-accept:hover { background: #27ae60; color: #fff; }
      .gc-btn-essential {
        background: none; color: rgba(255,255,255,0.72);
        border: 1px solid rgba(255,255,255,0.28); padding: 9px 22px;
        border-radius: 8px; font-size: 0.82rem; cursor: pointer;
        font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        transition: all 0.2s; white-space: nowrap;
      }
      .gc-btn-essential:hover { border-color: rgba(255,255,255,0.65); color: #fff; }
    `;
    document.head.appendChild(s);
  }

  function buildBanner() {
    if (document.getElementById('gc-cookie-banner')) return;
    const el = document.createElement('div');
    el.className = 'gc-cookie-banner';
    el.id = 'gc-cookie-banner';
    el.innerHTML =
      '<div class="gc-cookie-text">' +
        '🍪 Wir verwenden Cookies (z. B. für den Merkzettel und Preiswecker). ' +
        'Details in unserer <a href="datenschutz.html">Datenschutzerklärung</a>.' +
      '</div>' +
      '<div class="gc-cookie-btns">' +
        '<button class="gc-btn-essential" onclick="growcheckConsent(\'essential\')">Nur notwendige</button>' +
        '<button class="gc-btn-accept" onclick="growcheckConsent(\'all\')">Alle akzeptieren ✓</button>' +
      '</div>';
    document.body.appendChild(el);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { el.classList.add('gc-visible'); });
    });
  }

  function hideBanner() {
    var el = document.getElementById('gc-cookie-banner');
    if (el) {
      el.classList.remove('gc-visible');
      setTimeout(function () { el.remove(); }, 400);
    }
  }

  /* Globale Funktion — wird von Banner-Buttons aufgerufen */
  window.growcheckConsent = function (val) {
    setConsent(val);
    hideBanner();
  };

  /* Globale Funktion — wird vom Footer "Cookie-Einstellungen" Link aufgerufen */
  window.showCookieSettings = function () {
    // Consent zurücksetzen und Banner erneut zeigen
    localStorage.removeItem(KEY);
    buildBanner();
  };

  /* ── Init ── */
  injectCSS();
  if (!getConsent()) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', buildBanner);
    } else {
      buildBanner();
    }
  }
})();
