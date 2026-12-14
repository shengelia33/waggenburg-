(function () {
  /* ===== მობილური მენიუ ===== */
  var menu = document.getElementById('mn');
  document.getElementById('bg').onclick = function () { menu.classList.toggle('open'); };
  menu.onclick = function () { menu.classList.remove('open'); };

  /* ===== გამოჩენა სქროლზე (ყველა დეტალზე) ===== */
  var rv = document.querySelectorAll(
    '.scal,.about h2,.pups h2,.pups .sub,.pups > .wrap > .btn,.quotes h2,.fwrap,.qtxt,' +
    '.commit h2,.cbox,footer .wrap > *'
  );
  rv.forEach(function (e) { e.classList.add('rv'); });
  document.querySelectorAll('.hero h1,.about h2,.pups h2,.quotes h2,.commit h2')
    .forEach(function (e) { e.classList.add('echo'); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (x) {
        if (x.isIntersecting) {
          x.target.classList.add('in');
          if (x.target.classList.contains('echo')) x.target._b = 45; // შემოსვლის ექო
          io.unobserve(x.target);
        }
      });
    }, { threshold: 0.15 });
    rv.forEach(function (e) { io.observe(e); });
  } else {
    rv.forEach(function (e) { e.classList.add('in'); });
  }

  /* ===== ელემენტები ===== */
  var nav = document.querySelector('.nav');
  var prog = document.querySelector('.prog');
  var hero = document.querySelector('.hero');
  var echoes = document.querySelectorAll('.echo');
  var pin = document.querySelector('.pin');
  var stage = document.querySelector('.stick-c');
  var row = document.querySelector('.cards');
  var cards = document.querySelectorAll('.card');
  var lastY = window.scrollY, v = 0;

  var h1 = document.querySelector('.hero h1');
  if (h1) h1._b = 60; // სათაურის ექო გახსნისას

  /* ===== ბარათების 3D კარუსელი (სქროლზე მიბმული) ===== */
  function updateCards(speed) {
    var W = stage.clientWidth, H = window.innerHeight;
    var r = pin.getBoundingClientRect();
    var p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - H))); // პროგრესი 0..1
    var n = cards.length;
    var first = cards[0].offsetLeft + cards[0].offsetWidth / 2;
    var last = cards[n - 1].offsetLeft + cards[n - 1].offsetWidth / 2;
    var tx = W / 2 - (first + p * (last - first));                      // რიგის წანაცვლება
    row.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,0,0)';

    for (var k = 0; k < n; k++) {
      var c = cards[k], w = c.offsetWidth;
      var d = (tx + c.offsetLeft + w / 2 - W / 2) / (w * 1.05);         // დაშორება ცენტრიდან
      d = Math.max(-1.6, Math.min(1.6, d));
      c.style.transform = 'perspective(1100px) translateZ(' + (-Math.abs(d) * 140).toFixed(0) +
        'px) rotateY(' + (-d * 48).toFixed(1) + 'deg) scale(' + (1 - Math.abs(d) * 0.08).toFixed(3) + ')';
      c.style.setProperty('--v', speed.toFixed(1));
    }
  }

  /* ===== მთავარი ციკლი: სქროლის სიჩქარე, პარალაქსი, ზოლი ===== */
  function frame() {
    var y = window.scrollY, d = y - lastY;
    lastY = y;
    v += (Math.max(-70, Math.min(70, d * 1.6)) - v) * 0.25;

    echoes.forEach(function (e) {
      var b = e._b || 0;
      e._b = b * 0.92;
      e.style.setProperty('--v', (v + b).toFixed(1));
    });

    updateCards(v);
    nav.classList.toggle('scrolled', y > 40);
    if (y < window.innerHeight * 1.3) hero.style.setProperty('--py', (y * 0.3).toFixed(1) + 'px');
    var max = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ===== შეფასებების სლაიდერი ===== */
  var slides = document.querySelectorAll('.slide');
  var i = 0;
  function go(n) {
    slides[i].classList.remove('on');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('on');
  }
  document.getElementById('nx').onclick = function () { go(i + 1); };
  document.getElementById('pv').onclick = function () { go(i - 1); };
})();