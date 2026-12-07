/* 单页视图路由：导航固定，内容区切换 */
(function () {
  'use strict';
  var root = document.documentElement;
  var KEY = 'oop-landing-theme';

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = saved || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);

  var MOON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 13.2A8.4 8.4 0 0 1 10.8 3.2a8.4 8.4 0 1 0 10 10Z"/><path d="M17.8 4.2v2M16.8 5.2h2"/></svg>';
  var SUN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.7 4.7l1.4 1.4M17.9 17.9l1.4 1.4M2.5 12h2M19.5 12h2M6.1 17.9l-1.4 1.4M19.3 4.7l-1.4 1.4"/></svg>';
  function paintThemeIcon() {
    var btn = document.getElementById('themeBtn');
    if (btn) btn.innerHTML = theme === 'dark' ? SUN_SVG : MOON_SVG;
    var label = document.getElementById('themeToggleLabel');
    if (label) label.textContent = theme === 'dark' ? '浅色模式' : '深色模式';
  }
  function setTheme(t) {
    theme = t;
    root.setAttribute('data-theme', t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    paintThemeIcon();
  }
  paintThemeIcon();
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  });
  var themeToggle = document.getElementById('themeToggleItem');
  if (themeToggle) themeToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    setTheme(theme === 'dark' ? 'light' : 'dark');
  });

  /* 多配色主题 */
  var CKEY = 'oop-color-theme';
  var COLORS = ['qingjin', 'cangjia', 'zichen', 'qinglan', 'yuanshan'];
  var colorTheme = 'qingjin';
  try { colorTheme = localStorage.getItem(CKEY) || 'qingjin'; } catch (e) {}
  var ALIAS = { blue: 'qingjin', teal: 'cangjia', violet: 'zichen', navy: 'zichen', xiangye: 'yuanshan' };
  if (ALIAS[colorTheme]) colorTheme = ALIAS[colorTheme];
  if (COLORS.indexOf(colorTheme) < 0) colorTheme = 'qingjin';
  function applyColor(name) {
    colorTheme = name;
    root.setAttribute('data-color-theme', name);
    try { localStorage.setItem(CKEY, name); } catch (e) {}
    document.querySelectorAll('[data-color-theme-set]').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-color-theme-set') === name);
    });
  }
  applyColor(colorTheme);

  var paletteBtn = document.getElementById('paletteBtn');
  var paletteMenu = document.getElementById('paletteMenu');
  if (paletteBtn && paletteMenu) {
    paletteBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      paletteMenu.hidden = !paletteMenu.hidden;
    });
    document.addEventListener('click', function (e) {
      if (!paletteMenu.hidden && !paletteMenu.contains(e.target) && e.target !== paletteBtn) {
        paletteMenu.hidden = true;
      }
    });
    paletteMenu.querySelectorAll('[data-color-theme-set]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        applyColor(b.getAttribute('data-color-theme-set'));
        paletteMenu.hidden = true;
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') paletteMenu.hidden = true;
    });
  }

  var VIEWS = { home: 1, library: 1, practice: 1, stats: 1, contact: 1 };

  function parse() {
    var h = (location.hash || '').replace(/^#/, '');
    if (!h) return { view: 'home', sub: '' };
    var parts = h.split('/');
    return { view: VIEWS[parts[0]] ? parts[0] : 'home', sub: parts[1] || '' };
  }

  function showView(view) {
    var target = view === 'stats' ? 'practice' : view;
    document.querySelectorAll('.spa-view').forEach(function (el) {
      el.hidden = el.id !== 'spa-' + target;
    });
  }

  function highlight(view) {
    document.querySelectorAll('.mainnav .nav-item').forEach(function (el) {
      el.classList.remove('is-active');
    });
    var map = { home: '#home', library: '#library', practice: '#practice', stats: '#stats', contact: '#contact' };
    var link = document.querySelector('.mainnav a[href="' + (map[view] || '#home') + '"]');
    if (link) {
      var item = link.classList.contains('nav-item') ? link : link.parentElement;
      if (item) item.classList.add('is-active');
    }
  }

  function apply() {
    var st = parse();
    document.body.dataset.spaView = st.view;
    showView(st.view);
    if (st.view === 'library') {
      if (window.Library) window.Library.setCategory(st.sub || 'all');
    } else if (st.view === 'practice') {
      if (st.sub && window.__startPart) window.__startPart(st.sub);
      else if (window.__showPracticeHome) window.__showPracticeHome();
    } else if (st.view === 'stats') {
      if (window.__showStats) window.__showStats();
    } else if (st.view === 'contact' && st.sub) {
      setTimeout(function () {
        var el = document.getElementById(st.sub);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
    highlight(st.view);
    window.scrollTo({ top: 0, behavior: 'auto' });
    var nav = document.getElementById('mainnav');
    if (nav) nav.classList.remove('is-open');
  }

  window.addEventListener('hashchange', apply);

  /* 顶栏搜索：跳转资料库并填入关键词 */
  var topSearchForm = document.getElementById('topSearchForm');
  if (topSearchForm) {
    topSearchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = document.getElementById('topSearchInput');
      var q = (input && input.value || '').trim();
      if (!q) return;
      if (location.hash !== '#library') location.hash = '#library';
      setTimeout(function () {
        var libSearch = document.getElementById('libSearch');
        if (libSearch) {
          libSearch.value = q;
          libSearch.dispatchEvent(new Event('input', { bubbles: true }));
          libSearch.focus();
          var body = document.querySelector('.lib-body');
          if (body) body.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 360);
    });
  }

  window.SPA = {
    apply: apply,
    setNav: function (v) { highlight(v); },
    navigate: function (hash) { location.hash = hash; }
  };

  // 等首屏脚本完成初始化后再应用路由
  if (document.readyState === 'complete') apply();
  else window.addEventListener('load', apply);
})();
