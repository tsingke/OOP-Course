/* 单页外壳路由：固定导航，内容 iframe 自动加载 */
(function () {
  'use strict';
  var frame = document.getElementById('viewFrame');
  var frameWrap = document.querySelector('.shell-frame');
  var KEY = 'oop-landing-theme';
  var root = document.documentElement;

  /* 主题：外壳与内嵌页面同步 */
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = saved || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);
  function setTheme(t) {
    theme = t;
    root.setAttribute('data-theme', t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    try {
      var doc = frame.contentDocument;
      if (doc) doc.documentElement.setAttribute('data-theme', t);
      if (frame.contentWindow && frame.contentWindow.__setTheme) frame.contentWindow.__setTheme(t);
    } catch (e) {}
  }
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  });

  var VIEWS = {
    home: { src: 'home.html', nav: 'home' },
    library: { src: 'library.html', nav: 'library' },
    practice: { src: 'practice.html', nav: 'practice' },
    stats: { src: 'practice.html', nav: 'stats' },
    contact: { src: 'contact.html', nav: 'contact' }
  };

  function parse() {
    var h = (location.hash || '').replace(/^#/, '');
    if (!h) return { view: 'home', sub: '' };
    var parts = h.split('/');
    var view = VIEWS[parts[0]] ? parts[0] : 'home';
    return { view: view, sub: parts[1] || '' };
  }

  function srcFor(view, sub) {
    if (view === 'library') return 'library.html?embed=1' + (sub ? '#' + sub : '');
    if (view === 'practice') return 'practice.html?embed=1' + (sub ? '&part=' + sub : '');
    if (view === 'stats') return 'practice.html?embed=1#stats';
    if (view === 'contact') return 'contact.html?embed=1' + (sub ? '#' + sub : '');
    return 'home.html?embed=1';
  }

  function highlight(view) {
    var items = document.querySelectorAll('.mainnav .nav-item');
    items.forEach(function (el) { el.classList.remove('is-active'); });
    var map = {
      home: '#home',
      library: '#library',
      practice: '#practice',
      stats: '#stats',
      contact: '#contact'
    };
    var target = map[view] || '#home';
    var link = document.querySelector('.mainnav a[href="' + target + '"]');
    if (link) {
      var item = link.classList.contains('nav-item') ? link : link.parentElement;
      if (item) item.classList.add('is-active');
    }
  }

  var lastSrc = '';
  function apply() {
    var st = parse();
    var src = srcFor(st.view, st.sub);
    if (src !== lastSrc) {
      lastSrc = src;
      frame.src = src;
    }
    highlight(st.view);
    // 切换视图后回到内容顶部（iframe 内部）
    if (frame.contentWindow) {
      try { frame.contentWindow.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) {}
    }
    // 移动端关闭菜单
    var nav = document.getElementById('mainnav');
    if (nav) nav.classList.remove('is-open');
  }

  frame.addEventListener('load', function () {
    try {
      var doc = frame.contentDocument;
      if (doc) doc.documentElement.setAttribute('data-theme', theme);
      if (frame.contentWindow && frame.contentWindow.__setTheme) frame.contentWindow.__setTheme(theme);
    } catch (e) {}
  });

  window.addEventListener('hashchange', apply);
  apply();
})();
