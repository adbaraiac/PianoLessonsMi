/* PorchNote site switches. Edit the values here; every page reads this one file.
 *
 * OPS_APP_URL       Address of the new operations app ("https://app.porchnotemusic.com" once it's live).
 *                   EMPTY = /apply/ goes to the existing /careers/ form and /get-started/ goes to the
 *                   existing /#contact form, so nothing breaks before the app is live.
 * FIRST_NOTES_LIVE  Shows the First Notes nav link and product card. Owner decision (2026-11-23):
 *                   keep false until First Notes paid sales open.
 * TEACH_PAY         Teacher pay shown on /teach/. `confirmed: false` = the page does NOT show a number.
 *                   Always per completed lesson; never hourly; never a promise of students.
 *                   Owner decision 2026-12-24: generally $30–$40, set individually per teacher.
 */
window.PN_SITE = {
  OPS_APP_URL: '',
  FIRST_NOTES_LIVE: false,
  FIRST_NOTES_URL: 'https://learn.porchnotemusic.com/',
  TEACH_PAY: { confirmed: true, min: 30, max: 40, unit: 'per completed 30-minute lesson' },
};

(function () {
  var cfg = window.PN_SITE;
  function apply() {
    if (cfg.FIRST_NOTES_LIVE) {
      document.querySelectorAll('[data-requires="firstNotesLive"]').forEach(function (el) { el.hidden = false; });
      document.querySelectorAll('[data-hide-when="firstNotesLive"]').forEach(function (el) { el.hidden = true; });
    }
    document.querySelectorAll('[data-config-href="firstNotesUrl"]').forEach(function (a) { a.href = cfg.FIRST_NOTES_URL; });
    var pay = cfg.TEACH_PAY;
    if (pay && pay.confirmed) {
      var range = pay.min === pay.max ? '$' + pay.min : '$' + pay.min + '–$' + pay.max;
      document.querySelectorAll('[data-teach-pay]').forEach(function (el) {
        el.textContent = 'Generally ' + range + ' ' + pay.unit + ', set individually based on experience. Pay depends on the lessons you complete; we can’t guarantee a number of students.';
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();

/* Where a short link should send someone, keeping the query string (utm tags) intact. */
window.PN_SITE.destination = function (kind) {
  var app = (window.PN_SITE.OPS_APP_URL || '').replace(/\/$/, '');
  var q = location.search;
  if (kind === 'apply') return app ? app + '/apply' + q : '/careers/' + q + '#apply';
  if (kind === 'get-started') return app ? app + '/get-started' + q : '/' + q + '#contact';
  return '/';
};
