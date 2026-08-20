/* ============================================================
   CopyField — click the value to copy it.

   Vanilla port of the design system's CopyField component. Same
   markup, classes and timing: the value IS the surface, and a copy
   swaps the icon for a check plus a "Copied" label for 1600ms.

   Progressive enhancement: the markup in index.html is complete and
   readable without this script. It only wires up the click.
   ============================================================ */
(function () {
  'use strict';

  var RESET_MS = 1600;

  var COPY_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
    ' stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>' +
    '<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>' +
    '</svg>';

  var CHECK_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
    ' stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M20 6 9 17l-5-5"></path></svg>';

  /* Clipboard API needs a secure context; fall back to a throwaway textarea
     so the button still works over plain http and in older browsers. */
  function writeText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return Promise.reject();
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {
      /* Nothing more to try — the value stays visible and selectable. */
    }
    ta.remove();
  }

  function init(field) {
    var action = field.querySelector('.vx-copy-act');
    var value = field.getAttribute('data-copy-value');
    var timer;

    if (!action || value === null) return;

    function confirm() {
      field.classList.add('is-copied');
      action.innerHTML = CHECK_ICON + '<span class="vx-copy-txt">Copied</span>';

      clearTimeout(timer);
      timer = setTimeout(function () {
        field.classList.remove('is-copied');
        action.innerHTML = COPY_ICON;
      }, RESET_MS);
    }

    field.addEventListener('click', function () {
      writeText(value).then(confirm, function () {
        legacyCopy(value);
        confirm();
      });
    });
  }

  function initAll() {
    var fields = document.querySelectorAll('.vx-copy[data-copy-value]');
    for (var i = 0; i < fields.length; i++) init(fields[i]);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
