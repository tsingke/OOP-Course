/* Markdown 与 LaTeX 数学公式渲染（自托管 KaTeX + marked + DOMPurify） */
(function () {
  'use strict';

  var DELIMS = [
    { left: '$$', right: '$$', display: true },
    { left: '\\[', right: '\\]', display: true },
    { left: '$', right: '$', display: false },
    { left: '\\(', right: '\\)', display: false }
  ];

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function sanitize(html) {
    if (window.DOMPurify) {
      return window.DOMPurify.sanitize(html, {
        USE_PROFILES: { html: true },
        ADD_ATTR: ['target', 'rel']
      });
    }
    return html;
  }

  function md(text) {
    if (text == null || text === '') return '';
    if (!window.marked) return escapeHtml(text).replace(/\n/g, '<br>');
    var raw;
    try {
      raw = window.marked.parse(String(text), { breaks: true, gfm: true, headerIds: false, mangle: false });
    } catch (e) {
      raw = escapeHtml(text).replace(/\n/g, '<br>');
    }
    return sanitize(raw);
  }

  function math(root) {
    if (!root || !window.renderMathInElement) return;
    try {
      window.renderMathInElement(root, {
        delimiters: DELIMS,
        throwOnError: false,
        strict: false,
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'],
        ignoredClasses: ['katex']
      });
    } catch (e) { /* 公式解析失败时保留原文 */ }
  }

  function inline(text) {
    var html = md(text).trim();
    var m = html.match(/^<p>([\s\S]*)<\/p>$/);
    return m ? m[1] : html;
  }

  function render(el, text) {
    if (!el) return;
    el.innerHTML = md(text);
    math(el);
  }

  function scan(root) {
    if (!root) return;
    math(root);
  }

  window.Rich = { md: md, inline: inline, math: math, render: render, scan: scan, escapeHtml: escapeHtml };
})();
