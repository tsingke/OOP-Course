/* 全站导航交互与页内路由 */
(function () {
  'use strict';
  var nav = document.getElementById('mainnav');
  var toggle = document.getElementById('menuToggle');

  function closeNav() { if (nav) nav.classList.remove('is-open'); }

  if (toggle && nav) {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('is-open') ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && e.target !== toggle) closeNav();
    });
  }

  // 移动端：首次点击父级链接展开子菜单，再次点击进入页面
  document.querySelectorAll('.mainnav .has-menu > .nav-link').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (window.innerWidth > 980) return;
      var item = link.parentElement;
      if (!item.classList.contains('is-expanded')) {
        e.preventDefault();
        document.querySelectorAll('.mainnav .has-menu').forEach(function (i) {
          if (i !== item) i.classList.remove('is-expanded');
        });
        item.classList.add('is-expanded');
      }
    });
  });

  // 练习应用页内：直接切换到题型 / 统计，不整页刷新
  var isPractice = /practice\.html$/.test(location.pathname);
  if (isPractice) {
    document.querySelectorAll('.mainnav a[href*="practice.html"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href') || '';
        var m = href.match(/[?&]part=([a-z]+)/);
        if (m && window.__startPart) {
          e.preventDefault();
          window.__startPart(m[1]);
          closeNav();
          return;
        }
        if (href.indexOf('#stats') >= 0 && window.__showStats) {
          e.preventDefault();
          window.__showStats();
          closeNav();
        }
      });
    });
  }

  window.NavMenu = { close: closeNav };
})();
