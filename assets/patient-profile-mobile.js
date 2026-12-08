/* Mobile-friendly patient-profile presentation tweaks.
 * DOB calculation and shared patient broadcasts remain owned by the original
 * patient-profile code in index.html. */
(function () {
  'use strict';

  function init() {
    var patientSheet = document.getElementById('sh-pat');
    var dobRow = patientSheet && patientSheet.querySelector('.dob');
    var staleDatePicker = document.getElementById('hpm-date-fluid');

    // Keep the original day/month/year fields visible; do not replace them
    // with the experimental native date field from an earlier helper version.
    if (staleDatePicker) staleDatePicker.remove();
    if (dobRow) dobRow.style.display = '';

    // Some mobile browsers apply a green autofill/text color to form controls.
    // Force readable dark text without changing input values or event handlers.
    if (patientSheet) {
      var inputs = patientSheet.querySelectorAll('input');
      Array.prototype.forEach.call(inputs, function (input) {
        input.style.setProperty('color', '#1D1B20', 'important');
        input.style.setProperty('-webkit-text-fill-color', '#1D1B20', 'important');
        input.style.setProperty('caret-color', '#1D1B20', 'important');
      });
    }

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
