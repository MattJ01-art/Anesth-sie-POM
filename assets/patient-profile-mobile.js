/* Mobile-friendly patient-profile presentation tweaks.
 * Keep birthday calculation in the original patient-profile handlers; this
 * helper must not replace the manual day/month/year fields or dispatch events
 * into the age inputs. */
(function () {
  'use strict';

  function init() {
    var male = document.getElementById('hpm-bm');
    var female = document.getElementById('hpm-bf');

    function symbolsOnly() {
      if (male) {
        male.setAttribute('aria-label', 'Male');
        male.title = 'Male';
        if (male.textContent.trim() !== '♂') male.textContent = '♂';
        male.style.minWidth = '44px';
        male.style.minHeight = '44px';
        male.style.fontSize = '22px';
        male.style.padding = '6px 12px';
      }
      if (female) {
        female.setAttribute('aria-label', 'Female');
        female.title = 'Female';
        if (female.textContent.trim() !== '♀') female.textContent = '♀';
        female.style.minWidth = '44px';
        female.style.minHeight = '44px';
        female.style.fontSize = '22px';
        female.style.padding = '6px 12px';
      }
    }

    symbolsOnly();
    if (male || female) {
      var observer = new MutationObserver(symbolsOnly);
      if (male) observer.observe(male, { childList: true, characterData: true, subtree: true });
      if (female) observer.observe(female, { childList: true, characterData: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
