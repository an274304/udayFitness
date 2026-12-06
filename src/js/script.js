$(function () {

  /* ── PROGRESS BAR ─────────────────────────────────── */
  $(window).on('scroll.prog', function () {
    var s = $(this).scrollTop();
    var h = $(document).height() - $(window).height();
    if (h > 0) $('#prog').css('width', (s / h * 100) + '%');
  });

  /* ── NAV: solid on scroll ─────────────────────────── */
  $(window).on('scroll.nav', function () {
    $(this).scrollTop() > 30
      ? $('#nav').addClass('solid')
      : $('#nav').removeClass('solid');
  }).trigger('scroll.nav');

  /* ── Footer: scroll to top show/hide ─────────────────────────── */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 300) { $('#scroll_to_top').css('display', 'flex'); }
    else { $('#scroll_to_top').hide(); }
  });

  // Scroll to top 
  $('#scroll_to_top').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  /* ── STICKY CTA hide near contact ────────────────────
     (index.html only — #contact may not exist on services) */
  if ($('#contact').length) {
    $(window).on('scroll.scta', function () {
      var sb = $(window).scrollTop() + $(window).height();
      sb > ($('#contact').offset().top + 80)
        ? $('#scta').fadeOut(180)
        : $('#scta').fadeIn(180);
    });
  }

  /* ── REVEAL on scroll ────────────────────────────── */
  function doReveal() {
    var sb = $(window).scrollTop() + $(window).height();
    $('.reveal:not(.vis)').each(function () {
      if ($(this).offset().top < sb - 45) $(this).addClass('vis');
    });
  }
  $(window).on('scroll.reveal', doReveal);
  doReveal();

  /* ── HAMBURGER ───────────────────────────────────── */
  var menuOpen = false;
  $('#hmb').on('click', function () {
    menuOpen = !menuOpen;
    menuOpen ? $('#mmenu').slideDown(200) : $('#mmenu').slideUp(180);
    $(this).find('.hbar').eq(0).css('transform', menuOpen ? 'translateY(6px) rotate(45deg)' : '');
    $(this).find('.hbar').eq(1).css('opacity', menuOpen ? 0 : 1);
    $(this).find('.hbar').eq(2).css('transform', menuOpen ? 'translateY(-6px) rotate(-45deg)' : '');
  });

  function closeMenu() {
    menuOpen = false;
    $('#mmenu').slideUp(180);
    $('#hmb .hbar').css({ transform: '', opacity: '' });
  }
  $('.mma').on('click', closeMenu);

  /* ── SCROLL OFFSET HELPER ────────────────────────── */
  function scrollOffset() {
    // Fixed nav = 64px. Mobile tabs bar adds ~44px on small screens.
    var offset = 64;
    if ($(window).width() < 768 && $('#mob-tabs').is(':visible')) offset = 116;
    return offset;
  }

  /* ── SMOOTH SCROLL (generic, excludes sidebar links) ── */
  $('a[href^="#"]').not('.sid-sub-link').not('.sid-cat-btn').on('click', function (e) {
    var target = $(this.getAttribute('href'));
    if (!target.length) return;
    e.preventDefault();
    $('html,body').animate({ scrollTop: target.offset().top - scrollOffset() }, 420);
    closeMenu();
  });

  /* ── FAQ ─────────────────────────────────────────── */
  $('.faq-trigger').on('click', function () {
    var $item = $(this).closest('.faq-item');
    var isOpen = $item.hasClass('open');
    $('.faq-item').removeClass('open').find('.faq-body').removeClass('open');
    if (!isOpen) $item.addClass('open').find('.faq-body').addClass('open');
    $('.faq-trigger').attr('aria-expanded', 'false'); if (!isOpen) $(this).attr('aria-expanded', 'true');
  });

  /* ── CONTACT FORM → WhatsApp (no backend: opens a pre-filled chat) ── */
  $('#cf').on('submit', function (e) {
    e.preventDefault();
    var ok = true;
    $('#cf .ferr').hide();
    if (!$('#fn').val().trim()) { $('#fn').closest('div').find('.ferr').show(); ok = false; }
    if ($('#ph').val().replace(/\D/g, '').length < 10) { $('#ph').closest('div').find('.ferr').show(); ok = false; }
    if (!ok) return;
    var msg = [
      "Hi Uday, I'd like to book a free consultation.",
      'Name: ' + ($('#fn').val().trim() + ' ' + $('#ln').val().trim()).trim(),
      'Phone: ' + $('#ph').val().trim(),
      'Interested in: ' + ($('#svc').val() || 'Not sure'),
      'Location: ' + ($('#city').val() || 'Not specified'),
      'Goal: ' + ($('#goal').val().trim() || '-')
    ].join('\n');
    window.open('https://wa.me/917275813710?text=' + encodeURIComponent(msg), '_blank');
    $('#sbtn').hide();
    $('#ok').removeClass('hidden');
  });

  $('.fi')
    .on('focus', function () { $(this).css('border-color', 'rgba(192,57,43,.55)'); })
    .on('blur', function () { $(this).css('border-color', 'rgba(255,255,255,.1)'); });

  /* ── HERO HEADLINE: typewriter ─────────────────────────────────────
     Progressive enhancement: the full headline stays in the HTML (SEO, no-JS,
     screen readers). JS splits it into "typed" + "not yet typed" (transparent),
     so the layout never shifts while typing. Add data-typewriter to any <h1>.
     Skipped when the visitor prefers reduced motion. */
  (function () {
    var h = document.querySelector('[data-typewriter]');
    if (!h || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var START = 800, MIN = 45, JITTER = 40, LINE_PAUSE = 380, CARET_MS = 2500;
    var chars = [];                                   // '\n' stands for <br>
    $.each(h.childNodes, function (_, n) {
      if (n.nodeType === 3) chars = chars.concat(n.textContent.replace(/\s+/g, ' ').split(''));
      else if (n.nodeName === 'BR') chars.push('\n');
    });
    var html = function (a) {
      return a.join('').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
    };

    h.setAttribute('aria-label', chars.join('').replace(/\s+/g, ' ').trim());
    h.innerHTML =
      '<span aria-hidden="true"></span>' +
      '<span aria-hidden="true" style="position:relative"><span style="position:absolute;left:2px;top:.2em;' +
      'width:3px;height:.7em;background:#f47b00;animation:blink .7s step-end infinite"></span></span>' +
      '<span aria-hidden="true" style="color:transparent"></span>';
    var parts = h.children, i = 0;

    function render() {
      parts[0].innerHTML = html(chars.slice(0, i));
      parts[2].innerHTML = html(chars.slice(i));
    }
    function step() {
      i++;
      render();
      if (i >= chars.length) { setTimeout(function () { $(parts[1]).remove(); }, CARET_MS); return; }
      setTimeout(step, chars[i - 1] === '\n' ? LINE_PAUSE : MIN + Math.random() * JITTER);
    }
    render();
    setTimeout(step, START);
  })();

  /* ── PARTICLE CANVAS (index.html hero) ───────────── */
  var cv = document.getElementById('hero-canvas');
  if (cv) {
    var ctx = cv.getContext('2d'), W, H, pts = [];
    function rsz() { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; }
    rsz();
    $(window).on('resize', rsz);
    for (var i = 0; i < 65; i++) {
      pts.push({
        x: Math.random() * 1400, y: Math.random() * 800,
        r: Math.random() * 1.3 + .3,
        vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .18,
        a: Math.random() * .45 + .08
      });
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(244,123,0,' + p.a + ')';
        ctx.fill();
      });
      for (var i = 0; i < pts.length; i++) {
        for (var j = i + 1; j < pts.length; j++) {
          var dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = 'rgba(192,57,43,' + (.1 * (1 - d / 110)) + ')';
            ctx.lineWidth = .45;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ════════════════════════════════════════════════════
     SERVICES PAGE — only runs when sidebar exists
  ═══════════════════════════════════════════════════ */
  if (!$('#side-nav').length) return;

  var cats = [
    'personal-training',
    'fitness-assessments',
    'specialized-programs',
    'nutrition-coaching',
    'corporate-services'
  ];
  var catColors = {
    'personal-training': '#f47b00',
    'fitness-assessments': '#39d353',
    'specialized-programs': '#e87060',
    'nutrition-coaching': '#00c4d8',
    'corporate-services': '#a09aec'
  };

  /* --- Sidebar sub-link click (scroll to specific service) --- */
  $('.sid-sub-link').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    var $target = $($(this).attr('href'));
    if (!$target.length) return;

    $('html,body').animate({ scrollTop: $target.offset().top - scrollOffset() }, 420);

    // Update active state immediately for better UX
    $('.sid-sub-link').removeClass('active');
    $(this).addClass('active');

    // Update URL hash without jumping
    if (history.pushState) {
      history.pushState(null, null, $(this).attr('href'));
    }
  });

  /* --- Sidebar category header click (scroll to category) --- */
  $('.sid-cat-btn').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    var cat = $(this).closest('.sid-cat').data('cat');
    var $target = $('#' + cat);
    if (!$target.length) return;

    $('html,body').animate({ scrollTop: $target.offset().top - scrollOffset() }, 420);
  });

  /* --- Sidebar active state on scroll --- */
  function updateSidebar() {
    var scrollY = $(window).scrollTop() + 160;
    var activeCat = '';

    cats.forEach(function (id) {
      var el = $('#' + id);
      if (el.length && el.offset().top <= scrollY) activeCat = id;
    });
    if (!activeCat) activeCat = cats[0];

    /* Update category buttons */
    $('.sid-cat').each(function () {
      var cat = $(this).data('cat');
      var isAct = (cat === activeCat);
      var btn = $(this).find('.sid-cat-btn');
      var lbl = $(this).find('.sid-cat-label');
      var ind = $(this).find('.sid-indicator');

      btn.toggleClass('active', isAct);
      btn.css('background', isAct ? 'rgba(244,123,0,.08)' : 'transparent');
      lbl.css('color', isAct ? catColors[cat] : 'rgba(255,255,255,.5)');
      ind.css('opacity', isAct ? 1 : 0);
      isAct ? $(this).addClass('open') : $(this).removeClass('open');
    });

    /* Active sub-link */
    var allSubs = [];
    $('.svc-sub').each(function () { allSubs.push($(this).attr('id')); });
    var activeSub = '';
    allSubs.forEach(function (id) {
      var el = $('#' + id);
      if (el.length && el.offset().top <= scrollY) activeSub = id;
    });
    $('.sid-sub-link').removeClass('active');
    if (activeSub) $('[href="#' + activeSub + '"]').addClass('active');

    /* Hero category pills */
    $('.cat-pill').each(function () {
      var href = $(this).attr('href').replace('#', '');
      var isA = (href === activeCat);
      $(this).css({
        'background': isA ? 'rgba(244,123,0,.16)' : 'rgba(255,255,255,.06)',
        'color': isA ? catColors[activeCat] : 'rgba(255,255,255,.6)',
        'border-color': isA ? 'rgba(244,123,0,.32)' : 'rgba(255,255,255,.12)'
      });
    });

    /* Mobile tab active styling */
    $('.mob-tab').each(function () {
      var t = $(this).data('target');
      var isA = (t === activeCat);
      $(this).css({
        'background': isA ? 'rgba(244,123,0,.18)' : '#1c1c1c',
        'color': isA ? catColors[t] : 'rgba(255,255,255,.6)',
        'border-color': isA ? 'rgba(244,123,0,.3)' : 'rgba(255,255,255,.08)'
      });
    });
  }

  $(window).on('scroll.sidebar', updateSidebar);
  updateSidebar();

  /* --- Mobile tab click --- */
  $('.mob-tab').on('click', function () {
    var t = $(this).data('target');
    var el = $('#' + t);
    if (el.length) {
      $('html,body').animate({ scrollTop: el.offset().top - 116 }, 420);
    }
  });

});