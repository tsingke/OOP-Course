/* 首页数据看板：雷达图、条形动画与数字滚动 */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 维度：封装 / 继承 / 多态 / 类与对象 / C++ 语法 / 程序设计 */
  var LABELS = ['封装', '继承', '多态', '类与对象', 'C++ 语法', '程序设计'];
  var BANK = [72, 68, 75, 92, 86, 64];       // 题库知识分布（相对覆盖度）
  var CHAPTERS = [33, 51, 64, 100, 94, 48];   // 章节篇幅覆盖（相对）

  var svg = document.getElementById('radarSvg');
  var cx = 160, cy = 152, R = 104, N = 6;

  function point(i, r) {
    var a = -Math.PI / 2 + i * 2 * Math.PI / N;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  }
  function poly(values) {
    return values.map(function (v, i) {
      var p = point(i, R * v / 100);
      return p[0].toFixed(1) + ',' + p[1].toFixed(1);
    }).join(' ');
  }
  function el(name, attrs, parent) {
    var node = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }

  function drawRadar(bank, chapters) {
    if (!svg) return;
    svg.innerHTML = '';
    var gGrid = el('g', {}, svg);
    [0.25, 0.5, 0.75, 1].forEach(function (k) {
      el('polygon', {
        points: [0, 1, 2, 3, 4, 5].map(function (i) {
          var p = point(i, R * k);
          return p[0].toFixed(1) + ',' + p[1].toFixed(1);
        }).join(' '),
        fill: 'none',
        stroke: 'var(--radar-grid)',
        'stroke-width': 1
      }, gGrid);
    });
    [0, 1, 2, 3, 4, 5].forEach(function (i) {
      var p = point(i, R);
      el('line', {
        x1: cx, y1: cy, x2: p[0], y2: p[1],
        stroke: 'var(--radar-axis)', 'stroke-width': 1
      }, gGrid);
    });

    // 章节覆盖（紫色底层）
    el('polygon', {
      points: poly(chapters),
      fill: 'var(--radar-alt-fill)',
      stroke: 'var(--radar-alt)',
      'stroke-width': 1.6
    }, svg).style.opacity = reduce ? 1 : 0;

    // 题库分布（青色主线）
    var area = el('polygon', {
      points: poly(bank),
      fill: 'var(--radar-main-fill)',
      stroke: 'var(--radar-main)',
      'stroke-width': 2
    }, svg);
    area.style.opacity = reduce ? 1 : 0;

    // 数据点与标签
    bank.forEach(function (v, i) {
      var p = point(i, R * v / 100);
      el('circle', {
        cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 3,
        fill: '#ffffff', stroke: 'var(--radar-main)', 'stroke-width': 1.8
      }, svg);
    });
    var wrap = document.querySelector('.radar-wrap');
    if (wrap) {
      wrap.querySelectorAll('.radar-label').forEach(function (n) { n.remove(); });
      LABELS.forEach(function (label, i) {
        var p = point(i, R + 24);
        var span = document.createElement('span');
        span.className = 'radar-label';
        span.textContent = label;
        span.style.left = (p[0] / 320 * 100).toFixed(2) + '%';
        span.style.top = (p[1] / 300 * 100).toFixed(2) + '%';
        wrap.appendChild(span);
      });
    }

    if (!reduce) {
      var shapes = svg.querySelectorAll('polygon');
      shapes.forEach(function (shape, idx) {
        if (idx < 4) return;
        shape.style.transformOrigin = cx + 'px ' + cy + 'px';
        shape.style.transform = 'scale(0.2)';
        requestAnimationFrame(function () {
          shape.style.transition = 'opacity .7s ease, transform .9s cubic-bezier(.2,.7,.3,1)';
          shape.style.opacity = 1;
          shape.style.transform = 'scale(1)';
        });
      });
    }
  }

  drawRadar(BANK, CHAPTERS);

  /* 数字滚动 */
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduce) { el.textContent = target; return; }
    var t0 = null, dur = 1200;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased);
      if (k < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  var dash = document.getElementById('dashboard');
  if (dash && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          counters.forEach(countUp);
          io.disconnect();
        }
      });
    }, { threshold: 0.25 });
    io.observe(dash);
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
  }
})();
