/* Shared floating navigation for Anesthésie POM GitHub Pages. Add this script to each page/template. */
(function () {
  'use strict';
  if (document.getElementById('hug-floating-nav')) return;

  var root = '/Anesth-sie-POM/';
  var style = document.createElement('style');
  style.textContent = [
    '#hug-floating-nav{position:fixed;z-index:9999;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:4px;padding:7px;background:rgba(255,255,255,.96);border:1px solid rgba(103,80,164,.18);border-radius:999px;box-shadow:0 6px 24px rgba(29,27,32,.22);font:500 13px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;max-width:calc(100vw - 24px);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}',
    '#hug-floating-nav a,#hug-floating-nav button{appearance:none;-webkit-appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:0 14px;border:0;border-radius:999px;background:transparent;color:#49454f;text-decoration:none;font:inherit;white-space:nowrap;cursor:pointer}',
    '#hug-floating-nav a:hover,#hug-floating-nav button:hover{background:#f1edfa}',
    '#hug-floating-nav .hug-home{background:#6750a4;color:#fff;font-weight:700}',
    '#hug-floating-nav .hug-home:hover{background:#55418f}',
    '#hug-floating-nav .hug-menu{position:relative}',
    '#hug-floating-nav .hug-pop{display:none;position:absolute;bottom:calc(100% + 12px);left:50%;transform:translateX(-50%);width:min(330px,calc(100vw - 32px));max-height:min(65vh,480px);overflow:auto;padding:8px;background:#fff;border:1px solid #e7e0ec;border-radius:18px;box-shadow:0 8px 28px rgba(29,27,32,.22)}',
    '#hug-floating-nav .hug-pop.open{display:block}',
    '#hug-floating-nav .hug-pop a{display:flex;justify-content:flex-start;min-height:42px;padding:10px 12px;border-radius:12px;white-space:normal}',
    '@media(max-width:420px){#hug-floating-nav{gap:1px;padding:5px}#hug-floating-nav a,#hug-floating-nav button{min-height:42px;padding:0 11px;font-size:12px}#hug-floating-nav .hug-back-label{display:none}}',
    'body{padding-bottom:max(78px,calc(68px + env(safe-area-inset-bottom)))}'
  ].join('\n');
  document.head.appendChild(style);

  var pages = [
    ['Anesthésie pédiatrique','anesthesie-pediatrique/'],['Prise en charge','prise-en-charge/'],['Organisation','organisation/'],
    ['Analgésie PCA IV','antalgie-pca-iv/'],['Urgences pédiatriques','urgences/'],['Anesthésie locale','anesthesie-locale/'],
    ['Chirurgie cardiaque','chir-cardiaque/'],['Sédation','sedation/'],['Médicaments','medicaments-dexdor-iv-rocuronium/'],
    ['Convertisseur / Calculateur','convertisseur-calculateur/'],['Info Narcotrend','info-narcotrend/'],['Labo','labo/'],
    ['Gynéco-Obstétrique','gyneco-obst/'],['Prise en charge obstétricale','prise-en-charge-1/'],['SWIFT','swift/'],
    ['Rachi et péridurale','rachi-et-peridural/'],['Urgences obstétricales','urgences-1/'],['Autre','autre/'],['TCI simulator','tci-simmulator/']
  ];
  var nav = document.createElement('nav');
  nav.id = 'hug-floating-nav';
  nav.setAttribute('aria-label','Navigation du site');
  var home = document.createElement('a');
  home.className = 'hug-home'; home.href = root; home.setAttribute('aria-label','Retour à l’accueil');
  home.innerHTML = '<span aria-hidden="true">⌂</span><span>Accueil</span>';
  nav.appendChild(home);

  var back = document.createElement('button');
  back.type = 'button'; back.setAttribute('aria-label','Retour à la page précédente');
  back.innerHTML = '<span aria-hidden="true">←</span><span class="hug-back-label">Retour</span>';
  back.addEventListener('click',function(){
    if (window.history.length > 1 && document.referrer && new URL(document.referrer).origin === location.origin) window.history.back();
    else location.href = root;
  });
  nav.appendChild(back);

  var wrap = document.createElement('div'); wrap.className = 'hug-menu';
  var toggle = document.createElement('button'); toggle.type = 'button'; toggle.setAttribute('aria-expanded','false');
  toggle.innerHTML = '<span aria-hidden="true">☰</span><span>Sections</span>';
  var pop = document.createElement('div'); pop.className = 'hug-pop';
  pages.forEach(function (item) {
    var a = document.createElement('a'); a.href = root + item[1]; a.textContent = item[0]; pop.appendChild(a);
  });
  toggle.addEventListener('click',function(e){e.stopPropagation();var open=pop.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
  document.addEventListener('click',function(e){if(!wrap.contains(e.target)){pop.classList.remove('open');toggle.setAttribute('aria-expanded','false');}});
  wrap.appendChild(toggle); wrap.appendChild(pop); nav.appendChild(wrap);
  document.body.appendChild(nav);
})();
