/* Bridge for the same-origin Brevo HTML embed. No email or consent data leaves the frame here. */
(function () {
  'use strict';
  var panel = document.getElementById('success-message');
  if (!panel || window.parent === window) return;
  var notified = false;
  function accepted() {
    // Brevo's official script sets this class only for its successful AJAX response.
    // Clicks, client validation, CAPTCHA failures and server errors never set it.
    if (notified || !panel.classList.contains('sib-form-message-panel--active')) return;
    notified = true;
    observer.disconnect();
    window.parent.postMessage({ type: 'babyguard:newsletter-submitted' }, location.origin);
  }
  var observer = new MutationObserver(accepted);
  observer.observe(panel, { attributes: true, attributeFilter: ['class'] });
  accepted();
})();
