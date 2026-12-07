/* 首页滚动入场动画 */
(function () {
  'use strict';
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { io.observe(el); });
})();

/* 首页章节卡片：点击直接打开课件阅读器，不跳转资料库 */
(function () {
  'use strict';
  document.querySelectorAll('.chapter-card[data-slide]').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (!window.Library || typeof window.Library.open !== 'function') return; /* 回退：按 href 进入资料库 */
      e.preventDefault();
      window.Library.open(card.dataset.slide);
    });
  });
})();
