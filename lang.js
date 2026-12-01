/* ============================================================================
   ĐỔI NGÔN NGỮ: Tiếng Việt · English · 日本語 · 한국어 · 中文
   Dịch tự động bằng Google Translate, nút chọn ngôn ngữ tự thiết kế.
   Dùng chung cho index.html, tin-tuc.html, bai-viet.html
   ============================================================================ */
(function () {
  'use strict';

  var LANGS = [
    { c: 'vi',    n: 'Tiếng Việt', s: 'VI' },
    { c: 'en',    n: 'English',    s: 'EN' },
    { c: 'ja',    n: '日本語',      s: 'JA' },
    { c: 'ko',    n: '한국어',      s: 'KO' },
    { c: 'zh-CN', n: '中文',        s: 'ZH' }
  ];
  var COOKIE = 'googtrans';

  /* ---------- cookie ---------- */
  function getCookie(n) {
    var m = document.cookie.match('(?:^|; )' + n + '=([^;]*)');
    return m ? decodeURIComponent(m[1]) : '';
  }
  function setCookie(n, v, days) {
    var d = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = n + '=' + v + ';expires=' + d + ';path=/';
  }
  function delCookie(n) {
    var past = 'Thu, 01 Jan 1970 00:00:00 GMT', h = location.hostname;
    document.cookie = n + '=;expires=' + past + ';path=/';
    document.cookie = n + '=;expires=' + past + ';path=/;domain=' + h;
    document.cookie = n + '=;expires=' + past + ';path=/;domain=.' + h;
  }
  function isLang(c) { return LANGS.some(function (l) { return l.c === c; }); }
  function current() {
    var m = /^\/[\w-]+\/([\w-]+)$/.exec(getCookie(COOKIE));
    return m && isLang(m[1]) ? m[1] : 'vi';
  }
  function setLang(c) {
    if (c === 'vi') delCookie(COOKIE); else setCookie(COOKIE, '/vi/' + c, 365);
    location.reload();
  }

  // Link dạng ...?lang=en sẽ tự chọn ngôn ngữ đó
  var q = new URLSearchParams(location.search).get('lang');
  if (q === 'zh') q = 'zh-CN';
  if (q && isLang(q)) { if (q === 'vi') delCookie(COOKIE); else setCookie(COOKIE, '/vi/' + q, 365); }

  /* ---------- CSS ---------- */
  var GLOBE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>';
  var CHEV = '<svg class="lang-chev" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  var css = '' +
    '.lang{position:relative}' +
    '.lang-btn{display:inline-flex;align-items:center;gap:6px;height:44px;padding:0 13px;border:1.5px solid var(--border2,#D6C088);border-radius:999px;background:transparent;font:700 12.5px/1 var(--sans,sans-serif);letter-spacing:.08em;color:var(--ink,#2A2113);cursor:pointer;transition:border-color .3s,background .3s}' +
    '.lang-btn:hover,.lang.open .lang-btn{border-color:var(--gold,#C9A235);background:rgba(201,162,53,.1)}' +
    '.lang-chev{transition:transform .25s}.lang.open .lang-chev{transform:rotate(180deg)}' +
    '.lang-menu{position:absolute;right:0;top:calc(100% + 8px);min-width:172px;margin:0;padding:6px;list-style:none;background:var(--white,#FFFEF9);border:1.5px solid var(--border,#E4D3A5);border-radius:14px;box-shadow:0 18px 40px -14px rgba(96,74,20,.45);opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .2s,transform .2s,visibility .2s;z-index:2000}' +
    '.lang.open .lang-menu{opacity:1;visibility:visible;transform:none}' +
    '.lang-menu button{display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;padding:10px 14px;border:0;border-radius:9px;background:none;font:600 14.5px/1.2 var(--sans,sans-serif);color:var(--ink,#2A2113);cursor:pointer;text-align:left}' +
    '.lang-menu button small{font-size:11px;letter-spacing:.12em;color:var(--ink3,#8A7D5F)}' +
    '.lang-menu button:hover{background:rgba(201,162,53,.14);color:var(--maroon,#8E1F2F)}' +
    '.lang-menu button[aria-current="true"]{color:var(--maroon,#8E1F2F);background:rgba(142,31,47,.07)}' +
    /* header gọn lại một chút ở màn hình vừa để đủ chỗ cho nút ngôn ngữ */
    '@media(min-width:1020px) and (max-width:1359px){#nav{gap:0}#nav a{padding:9px 11px;letter-spacing:.06em;font-size:12px;white-space:nowrap}#nav a::after{left:11px;right:11px}.hd-cta{gap:8px}.hd-cta .btn.sm{padding:12px 16px;letter-spacing:.06em}}' +
    '@media(max-width:560px){.lang-btn{height:42px;padding:0 10px;gap:5px;font-size:12px}.lang-menu{min-width:160px;max-width:calc(100vw - 24px)}}' +
    /* ẩn thanh và hiệu ứng mặc định của Google Translate */
    '#google_translate_element{position:absolute;left:-9999px;top:0;width:1px;height:1px;overflow:hidden}' +
    '.goog-te-banner-frame,iframe.goog-te-banner-frame,.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf,.VIpgJd-ZVi9od-aZ2wEe-OiiCO{display:none!important}' +
    'body{top:0!important}' +
    '#goog-gt-tt,.goog-tooltip,.goog-tooltip:hover{display:none!important}' +
    '.goog-text-highlight{background:none!important;box-shadow:none!important}';

  var st = document.createElement('style');
  st.id = 'hn-lang-css';
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- Google Translate (chỉ tải khi chọn ngôn ngữ khác tiếng Việt) ---------- */
  function loadGoogle() {
    var box = document.createElement('div');
    box.id = 'google_translate_element';
    box.className = 'notranslate';
    box.setAttribute('aria-hidden', 'true');
    document.body.appendChild(box);
    window.hnGoogleInit = function () {
      new google.translate.TranslateElement({
        pageLanguage: 'vi',
        includedLanguages: 'en,ja,ko,zh-CN',
        autoDisplay: false
      }, 'google_translate_element');
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=hnGoogleInit';
    s.async = true;
    document.head.appendChild(s);
  }

  /* ---------- Nút chọn ngôn ngữ ---------- */
  function build() {
    var cta = document.querySelector('.hd-cta');
    if (!cta) return;
    var cur = current();
    var curL = LANGS.filter(function (l) { return l.c === cur; })[0];

    // Giữ nguyên tên thương hiệu, không cho dịch
    [].forEach.call(document.querySelectorAll('.logo, .ft-brand .nm'), function (el) { el.classList.add('notranslate'); });

    var wrap = document.createElement('div');
    wrap.className = 'lang notranslate';
    wrap.setAttribute('translate', 'no');
    wrap.innerHTML =
      '<button class="lang-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Ngôn ngữ / Language">' +
        GLOBE + '<span class="lang-cur">' + curL.s + '</span>' + CHEV +
      '</button>' +
      '<ul class="lang-menu">' +
      LANGS.map(function (l) {
        return '<li><button type="button" data-l="' + l.c + '" lang="' + l.c + '"' + (l.c === cur ? ' aria-current="true"' : '') + '>' + l.n + '<small>' + l.s + '</small></button></li>';
      }).join('') +
      '</ul>';

    var book = cta.querySelector('.btn');
    if (book) book.insertAdjacentElement('afterend', wrap); else cta.insertBefore(wrap, cta.firstChild);

    var btn = wrap.querySelector('.lang-btn');
    function toggle(open) {
      wrap.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); toggle(!wrap.classList.contains('open')); });
    wrap.querySelector('.lang-menu').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-l]') : null;
      if (!b) return;
      var c = b.getAttribute('data-l');
      toggle(false);
      if (c !== cur) setLang(c);
    });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) toggle(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });

    if (cur !== 'vi') loadGoogle();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();