// Adds previous/next buttons, dots and arrow keys to every .carousel on the page.
document.querySelectorAll('.carousel').forEach(function (root) {
  var track = root.querySelector('.carousel-track');
  var slides = Array.prototype.slice.call(track.querySelectorAll('.carousel-slide'));
  if (slides.length < 2) return;

  function btn(cls, label, text) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'carousel-btn ' + cls;
    b.setAttribute('aria-label', label); b.textContent = text;
    root.appendChild(b); return b;
  }
  var prev = btn('prev', 'Previous figure', '‹');
  var next = btn('next', 'Next figure', '›');

  var dots = document.createElement('div');
  dots.className = 'carousel-dots';
  slides.forEach(function (s, i) {
    var d = document.createElement('button');
    d.type = 'button';
    d.setAttribute('aria-label', 'Figure ' + (i + 1) + ' of ' + slides.length);
    d.addEventListener('click', function () { go(i); });
    dots.appendChild(d);
  });
  root.appendChild(dots);

  var idx = 0, timer = null;           // target slide; follows manual scrolling once it settles
  function current() { return idx; }
  function go(i) {
    idx = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: idx * track.clientWidth });
    update();
  }
  function update() {
    var i = idx;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
    Array.prototype.forEach.call(dots.children, function (d, k) {
      d.setAttribute('aria-current', k === i ? 'true' : 'false');
    });
  }
  prev.addEventListener('click', function () { go(current() - 1); });
  next.addEventListener('click', function () { go(current() + 1); });
  track.addEventListener('scroll', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { idx = Math.round(track.scrollLeft / track.clientWidth); update(); }, 150);
  });
  track.setAttribute('tabindex', '0');
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
  });
  window.addEventListener('resize', update);
  update();
});
