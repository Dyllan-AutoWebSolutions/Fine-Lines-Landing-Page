/* Fine Lines: page behaviour shared by the mockup and the live site.
   Load after the page markup (and after mockup.js on mockup pages). */

/* Shop page: filter products by skin concern */
(function () {
  var el = document.querySelector('#products');
  if (!el || !el.querySelector('.filter')) return;
  var buttons = el.querySelectorAll('.filter');
  var cards = el.querySelectorAll('.prod');
  var count = el.querySelector('.count');
  function apply(f) {
    var n = 0;
    cards.forEach(function (c) {
      var show = f === 'All' || c.getAttribute('data-concerns').split('|').indexOf(f) > -1;
      c.hidden = !show;
      if (show) n++;
    });
    count.textContent = n + ' product' + (n === 1 ? '' : 's');
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      buttons.forEach(function (x) { x.classList.toggle('on', x === b); });
      apply(b.getAttribute('data-f'));
    });
  });
  apply('All');
})();

/* Lamelle banner: logo fades in, then the products drop into place once, when the banner comes into view */
(function () {
  var banner = document.querySelector('.lam-banner');
  if (!banner || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var r = banner.getBoundingClientRect();
  if (r.top < window.innerHeight * 0.6 && r.bottom > 0) return; // already on screen at load: leave it settled
  banner.classList.add('lam-anim');
  var io = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    banner.classList.add('is-in');
    io.disconnect();
  }, { threshold: 0.45 });
  io.observe(banner);
})();
