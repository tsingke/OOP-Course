/* 代码配色主题切换（练习页与知识库共用） */
(function () {
  'use strict';
  var KEY = 'oop-code-theme';
  var root = document.documentElement;
  var THEMES = {
    ocean: '深海',
    midnight: '暗夜',
    nord: '北境',
    gruvbox: '复古',
    'tokyo-night': '东京夜',
    catppuccin: '摩卡',
    'one-dark': '石墨',
    monokai: '森语',
    kanagawa: '神奈川',
    light: '浅色',
    paper: '纸张',
    solarized: '日光',
    'one-light': '素雅',
    xcode: 'Xcode'
  };

  function current() { return root.getAttribute('data-code-theme') || 'ocean'; }

  function apply(name) {
    if (!THEMES[name]) name = 'ocean';
    root.setAttribute('data-code-theme', name);
    try { localStorage.setItem(KEY, name); } catch (e) {}
    document.querySelectorAll('[data-code-theme-set]').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-code-theme-set') === name);
    });
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved || 'ocean');

  function closeMenus() {
    document.querySelectorAll('.theme-list').forEach(function (m) { m.hidden = true; });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.theme-btn');
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      var list = btn.parentElement.querySelector('.theme-list');
      var willOpen = list.hidden;
      closeMenus();
      list.hidden = !willOpen;
      return;
    }
    var opt = e.target.closest('[data-code-theme-set]');
    if (opt) {
      e.preventDefault();
      apply(opt.getAttribute('data-code-theme-set'));
      closeMenus();
      return;
    }
    if (!e.target.closest('.theme-list')) closeMenus();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenus();
  });

  window.CodeTheme = { apply: apply, current: current };
})();
