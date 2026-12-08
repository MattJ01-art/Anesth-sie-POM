/* Shared floating navigation for Anesthésie POM GitHub Pages.
 * Include this script on each page to add Home and Back controls.
 * The homepage category catalog is also built here. */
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
    '#sh-cat.sheet,#sh-pat.sheet{position:fixed;left:12px;right:12px;width:auto;max-width:640px;margin:0 auto;bottom:calc(86px + env(safe-area-inset-bottom));z-index:50;display:flex;flex-direction:column;max-height:calc(88vh - 86px - env(safe-area-inset-bottom));overflow:hidden;border-radius:24px;box-shadow:0 12px 36px rgba(29,27,32,.24);visibility:hidden;pointer-events:none;transform:translateY(calc(100% + 24px));transition:transform .25s ease,visibility 0s linear .25s}',
    '#sh-cat.sheet.show,#sh-pat.sheet.show{visibility:visible;pointer-events:auto;transform:translateY(0);transition:transform .25s ease,visibility 0s}',
    '#sh-cat .sb,#sh-pat .sb{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-bottom:24px}',
    '.scrim{opacity:0;transition:opacity .25s ease}',
    '.scrim.show{opacity:1}'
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
    // Back on the homepage is intentionally a no-op; going back could leave
    // the site and display an empty page in browsers with an external history.
    var currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    var homePath = new URL(homeUrl, window.location.origin).pathname.replace(/\/+$/, '') || '/';
    if (currentPath === homePath) return;

    var sameSite = false;
    if (document.referrer) {
      try { sameSite = new URL(document.referrer).origin === window.location.origin; }
      catch (error) { sameSite = false; }
    }
    if (window.history.length > 1 && sameSite) window.history.back();
    else window.location.href = homeUrl;
  });
  nav.appendChild(back);
  document.body.appendChild(nav);

  var pedGrid = document.getElementById('ped-grid');
  var obsGrid = document.getElementById('obs-grid');
  var catSheet = document.getElementById('sh-cat');
  if (!pedGrid || !obsGrid || !catSheet) return;

  var groups = [
    {sec:'ped',icon:'🧒',title:'Anesthésie pédiatrique — Annuaire & Consultation',pages:[['Anesthésie pédiatrique','anesthesie-pediatrique/'],['Annuaire Pédiatrie','anesthesie-pediatrique/annuaire-pediatrie-new/'],['Consultation et Prémédication','anesthesie-pediatrique/consultation-premedication/']]},
    {sec:'ped',icon:'🧠',title:'Neuromonitoring',pages:[['Narcotrend V2','prise-en-charge/narcotrend-v2-new/'],['Examen Neuro','prise-en-charge/examen-neuro-new/']]},
    {sec:'ped',icon:'📋',title:'Prise En Charge',pages:[['Prise En Charge','prise-en-charge/'],['Protocoles Pédiatriques','prise-en-charge/protocoles-pediatriques/'],['Induction','prise-en-charge/induction/'],['Equipement et Constantes','prise-en-charge/equipement-constantes/'],['Antibiotiques','prise-en-charge/antibiotiques/'],['Préparation Bébé 5 kg','prise-en-charge/preparation-bebe-5kg/'],['Compensation Hydrique','prise-en-charge/compensation-hydrique-perioperatoire-new/'],['Antalgie Post op','prise-en-charge/antalgie-post-op-new/'],['PAED','prise-en-charge/paed/'],['Antalgie','prise-en-charge/antalgie/']]},
    {sec:'ped',icon:'🗂️',title:'Organisation',pages:[['ISA de Garde','organisation/isa-de-garde/'],['IRM','organisation/irm/']]},
    {sec:'ped',icon:'💊',title:'Antalgie PCA IV',pages:[['Antalgie PCA IV','antalgie-pca-iv/']]},
    {sec:'ped',icon:'🚨',title:'Urgences',pages:[['Urgences','urgences/'],['Med Urgence','urgences/med-urgence/'],['Laryngospasme','urgences/laryngospasme/'],['Intubation difficile','urgences/intubation-difficile-new/'],['Protocole Aérosol SSPI','urgences/protocol-aerosol-sspi-new/'],['Hyperthermie maligne','urgences/hyperthermie-maligne-agilus/'],['Pertes Sanguines','urgences/pertes-sanguines-transfusion-new/'],['Score Glasgow','urgences/score-de-glasgow-pediatrique-new/']]},
    {sec:'ped',icon:'💉',title:'Anesthésie Locale',pages:[['Anesthésie Locale','anesthesie-locale/'],['Anesthésie Caudale','anesthesie-locale/anesthesie-caudale/'],['PCEA / PCNA','anesthesie-locale/pcea-pcna/'],['Anesthésiques locaux','anesthesie-locale/anesthesiques-locaux/']]},
    {sec:'ped',icon:'🫀',title:'Chir Cardiaque',pages:[['Chir Cardiaque','chir-cardiaque/'],['Médicaments Cœur','chir-cardiaque/medicaments-coeur/'],['CHD','chir-cardiaque/chd/'],['PAC 6','chir-cardiaque/pac-6/']]},
    {sec:'ped',icon:'😴',title:'Sédation',pages:[['Sédation','sedation/'],['Kétamine intranasale','sedation/ketamine-intranasal/'],['Fentanyl intranasal','sedation/fentanyl-intranasale/'],['Dexmédétomidine intranasale','sedation/dexmedetomidine-intranasal/']]},
    {sec:'ped',icon:'💊',title:'Médicaments',pages:[['Dexdor / Rocuronium','medicaments-dexdor-iv-rocuronium/'],['Dexmédétomidine IV','medicaments-dexdor-iv-rocuronium/dexmedetomidine-iv/'],['Rocuronium','medicaments-dexdor-iv-rocuronium/rocuronium/']]},
    {sec:'ped',icon:'🧮',title:'Calculateur',pages:[['Convertisseur','convertisseur-calculateur/'],['DrugDose','convertisseur-calculateur/drugdose/'],['Morphine / Hydromorphone','convertisseur-calculateur/conversion-morphine-hydromorphone/'],['OpioCalc','convertisseur-calculateur/opiocalc/']]},
    {sec:'ped',icon:'📈',title:'Narcotrend',pages:[['Info Narcotrend','info-narcotrend/'],['Installation','info-narcotrend/installation-narcotrend/'],['Galerie DSA','info-narcotrend/galerie-images-dsa/'],['Littérature EEG','info-narcotrend/litterature-eeg/']]},
    {sec:'ped',icon:'🧪',title:'Labo',pages:[['Labo','labo/'],['TEG','labo/teg/'],['TEG Waveform','labo/teg-waveform-new/'],['Calculateur NO','labo/calculateur-no/'],['Blood Gas','labo/blood-gas/'],['NIRS','labo/nirs/'],['Massimo O3','labo/massimo-o3/']]},
    {sec:'obs',icon:'🤰',title:'Gynéco-Obst — Annuaire & Consultation',pages:[['Gynéco-Obst','gyneco-obst/'],['Annuaire Gynéco','gyneco-obst/annuaire-gyneco/'],['Consultation','gyneco-obst/consultation/']]},
    {sec:'obs',icon:'📋',title:'Prise en charge obstétricale',pages:[['Prise en charge','prise-en-charge-1/'],['Jeûne préopératoire','prise-en-charge-1/jeune-preoperatoire/'],['Protocoles Gynéco','prise-en-charge-1/protocoles-gyneco/'],['Anesthésie Obstétricale','prise-en-charge-1/anesthesie-obstetricale/'],['Césarienne','prise-en-charge-1/cesarienne/'],['Curarisation','prise-en-charge-1/curarisation/'],['Antibioprophylaxie','prise-en-charge-1/antibioprophylaxie-gyneco/']]},
    {sec:'obs',icon:'⚡',title:'SWIFT',pages:[['SWIFT','swift/']]},
    {sec:'obs',icon:'🩺',title:'Rachi et Péridurale',pages:[['Rachi et Péridurale','rachi-et-peridural/'],['Rachi adjuvants','rachi-et-peridural/rachi-adjuvants/'],['Péridurale et alternatives','rachi-et-peridural/peridurale-alternatives/'],['CI / Risques','rachi-et-peridural/ci-risques-alr/'],['Péridurale déambulatoire','rachi-et-peridural/peridurale-deambulatoire/'],['Péridurale thoracique','rachi-et-peridural/peridurale-thoracique/'],['Céphalées post-partum','rachi-et-peridural/cephalees-post-partum/'],['Brèche','rachi-et-peridural/breche/']]},
    {sec:'obs',icon:'🚨',title:'Urgences obstétriques',pages:[['Urgences','urgences-1/'],['Césarienne urgence','urgences-1/cesarienne-urgence/'],['Anaphylaxie obstétrique','urgences-1/anaphylaxie-en-obstetrique/'],['Pré-éclampsie','urgences-1/pre-eclampsie/'],['Hémorragie massive','urgences-1/hemorragie-massive/'],['Pertes sanguines','urgences-1/pertes-sanguines-transfusion/'],['Réanimation néonatale','urgences-1/reanimation-neonatale/'],['RCP femme enceinte','urgences-1/rcp-femme-enceinte/'],['RCP adulte','urgences-1/rcp-adulte/']]},
    {sec:'obs',icon:'💊',title:'Médicaments obstétriques',pages:[['Noradrénaline / Nalador / Pabal','medicamemts-noradrenaline-nalador-pabal/'],['Noradrénaline','medicamemts-noradrenaline-nalador-pabal/protocole-noradrenaline/'],['Nalador','medicamemts-noradrenaline-nalador-pabal/nalador/'],['Pabal','medicamemts-noradrenaline-nalador-pabal/pabal/']]},
    {sec:'obs',icon:'📚',title:'Autre',pages:[['Autre','autre/'],['Livret de l’Interne','autre/livret-de-l-intern-new/'],['Hypnose','autre/hypnose/']]},
    {sec:'obs',icon:'📈',title:'TCI',pages:[['TCI simulator','tci-simmulator/']]}
  ];

  var scrim = document.getElementById('scrim');
  function closeCategory() {
    if (scrim) scrim.classList.remove('show');
    catSheet.classList.remove('show');
  }
  function openCategory(group) {
    document.getElementById('cat-t').textContent = group.title.replace(/ — Annuaire & Consultation$/, '');
    var list = document.getElementById('cat-l');
    list.replaceChildren();
    group.pages.forEach(function (page) {
      var link = document.createElement('a');
      link.href = homeUrl + page[1];
      link.textContent = page[0];
      list.appendChild(link);
    });
    if (scrim) scrim.classList.add('show');
    catSheet.classList.add('show');
  }
  pedGrid.replaceChildren();
  obsGrid.replaceChildren();
  groups.forEach(function (group) {
    var tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile';
    tile.innerHTML = '<span class="ic"></span><span></span>';
    tile.querySelector('.ic').textContent = group.icon;
    tile.querySelector('span:last-child').textContent = group.title;
    tile.addEventListener('click', function () { openCategory(group); });
    (group.sec === 'ped' ? pedGrid : obsGrid).appendChild(tile);
  });
  document.querySelectorAll('#sh-cat [data-close]').forEach(function (button) {
    button.addEventListener('click', closeCategory);
  });
  if (scrim) scrim.addEventListener('click', closeCategory);
})();
