/* Shared floating navigation for Anesthésie POM GitHub Pages.
 * Include this script on each page to add Home and Back controls. */
(function () {
  'use strict';
  if (document.getElementById('hug-floating-nav')) return;

  var homeUrl = '/Anesth-sie-POM/';
  var style = document.createElement('style');
  style.textContent = [
    '#hug-floating-nav{position:fixed;z-index:9999;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:6px;padding:7px;background:rgba(255,255,255,.96);border:1px solid rgba(103,80,164,.18);border-radius:999px;box-shadow:0 6px 24px rgba(29,27,32,.22);font:500 14px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;max-width:calc(100vw - 24px);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}',
    '#hug-floating-nav a,#hug-floating-nav button{appearance:none;-webkit-appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:0 16px;border:0;border-radius:999px;background:transparent;color:#49454f;text-decoration:none;font:inherit;white-space:nowrap;cursor:pointer}',
    '#hug-floating-nav a:hover,#hug-floating-nav button:hover{background:#f1edfa}',
    '#hug-floating-nav .hug-home{background:#6750a4;color:#fff;font-weight:700}',
    '#hug-floating-nav .hug-home:hover{background:#55418f}',
    '@media(max-width:420px){#hug-floating-nav{gap:3px;padding:6px}#hug-floating-nav a,#hug-floating-nav button{min-height:44px;padding:0 14px;font-size:13px}}',
    'body{padding-bottom:max(78px,calc(68px + env(safe-area-inset-bottom)))}',
    '#sh-cat{bottom:calc(82px + env(safe-area-inset-bottom));max-height:calc(85vh - 82px);overflow-y:auto;-webkit-overflow-scrolling:touch}'
  ].join('\n');
  document.head.appendChild(style);

  var nav = document.createElement('nav');
  nav.id = 'hug-floating-nav';
  nav.setAttribute('aria-label', 'Navigation');

  var home = document.createElement('a');
  home.className = 'hug-home';
  home.href = homeUrl;
  home.setAttribute('aria-label', 'Retour à l’accueil');
  home.innerHTML = '<span aria-hidden="true">⌂</span><span>Accueil</span>';
  nav.appendChild(home);

  var back = document.createElement('button');
  back.type = 'button';
  back.setAttribute('aria-label', 'Retour à la page précédente');
  back.innerHTML = '<span aria-hidden="true">←</span><span>Retour</span>';
  back.addEventListener('click', function () {
    var cameFromSameSite = false;
    if (document.referrer) {
      try {
        cameFromSameSite = new URL(document.referrer).origin === window.location.origin;
      } catch (error) {
        cameFromSameSite = false;
      }
    }
    if (window.history.length > 1 && cameFromSameSite) {
      window.history.back();
    } else {
      window.location.href = homeUrl;
    }
  });
  nav.appendChild(back);
  document.body.appendChild(nav);
})();
