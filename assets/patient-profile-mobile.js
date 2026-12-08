/* Mobile-friendly patient-profile controls for the homepage patient sheet. */
(function () {
  'use strict';

  function dispatchFieldEvents(field) {
    ['input', 'change'].forEach(function (type) {
      var event;
      try { event = new Event(type, { bubbles: true }); }
      catch (e) {
        event = document.createEvent('Event');
        event.initEvent(type, true, true);
      }
      field.dispatchEvent(event);
    });
  }

  function init() {
    var dateLabel = document.getElementById('lbl-dob') || document.getElementById('hpm-ldob');
    var dobRow = document.querySelector('.dob');
    var day = document.getElementById('hpm-dd');
    var month = document.getElementById('hpm-dm');
    var year = document.getElementById('hpm-dy');
    var male = document.getElementById('hpm-bm');
    var female = document.getElementById('hpm-bf');

    if (dateLabel && dobRow && day && month && year && !document.getElementById('hpm-date-fluid')) {
      var date = document.createElement('input');
      date.type = 'date';
      date.id = 'hpm-date-fluid';
      date.setAttribute('aria-label', dateLabel.textContent.replace(/^\s*🎂\s*/, '').trim());
      date.setAttribute('autocomplete', 'bday');
      date.style.cssText = 'display:block;width:100%;min-height:44px;margin:6px 0 8px;padding:10px 12px;border:2px solid #DDD6FE;border-radius:12px;background:#fff;color:#1D1B20;font:inherit;font-size:16px;';
      var today = new Date();
      date.max = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
      dobRow.parentNode.insertBefore(date, dobRow);
      dobRow.style.display = 'none';

      date.addEventListener('change', function () {
        if (!date.value) {
          day.value = month.value = year.value = '';
          [day, month, year].forEach(dispatchFieldEvents);
          return;
        }
        var parts = date.value.split('-');
        year.value = parts[0];
        month.value = parts[1];
        day.value = parts[2];
        // The age calculator listens to the legacy date fields. Fire both
        // event types so its recalculation still runs with the native picker.
        [day, month, year].forEach(dispatchFieldEvents);
      });
    }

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
