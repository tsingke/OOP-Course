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

  // 移动端：父级链接直接进入模块；右侧箭头单独展开子菜单
  document.querySelectorAll('.mainnav .has-menu > .nav-link .chev').forEach(function (chev) {
    chev.addEventListener('click', function (e) {
      if (window.innerWidth > 980) return;
      e.preventDefault();
      e.stopPropagation();
      var item = chev.closest('.nav-item');
      var was = item.classList.contains('is-expanded');
      document.querySelectorAll('.mainnav .has-menu').forEach(function (i) {
        if (i !== item) i.classList.remove('is-expanded');
      });
      item.classList.toggle('is-expanded', !was);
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


  // 点击任意导航链接后收起二级菜单：短时间内不展开，鼠标移动或离开后恢复
  if (nav) {
    var clickedItem = null;
    var suppressed = false;
    var suppressTimer = null;
    function clearSuppress() {
      suppressed = false;
      clickedItem = null;
      nav.classList.remove('nav-suppressed');
      clearTimeout(suppressTimer);
    }
    function suppress(item) {
      suppressed = true;
      clickedItem = item;
      nav.classList.add('nav-suppressed');
      clearTimeout(suppressTimer);
      suppressTimer = setTimeout(clearSuppress, 1800);
    }
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented) return; // 父级菜单首次点击用于展开，不在此处收起
      var a = e.target.closest ? e.target.closest('.mainnav a') : null;
      if (!a) return;
      suppress(a.closest('.nav-item'));
      nav.querySelectorAll('.has-menu').forEach(function (i) { i.classList.remove('is-expanded'); });
      nav.classList.remove('is-open');
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    });
    document.addEventListener('mousemove', function (e) {
      if (!suppressed) return;
      if (!nav.contains(e.target)) { clearSuppress(); return; }
      var item = e.target.closest ? e.target.closest('.nav-item') : null;
      if (item && item !== clickedItem) clearSuppress();
    });
  }

  window.NavMenu = { close: closeNav };
  window.__navLoaded = 'v6';
})();
