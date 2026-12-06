/* 课程知识库 · 交互逻辑 */
(function () {
  'use strict';

  var DATA = null;
  var activeCat = 'all';
  var pendingCat = null;
  var query = '';
  var libSections = document.getElementById('libSections');
  var libEmpty = document.getElementById('libEmpty');
  var searchInput = document.getElementById('libSearch');
  var clearBtn = document.getElementById('clearSearch');

  /* ---------- 工具 ---------- */
  function $(s, root) { return (root || document).querySelector(s); }
  function $$(s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtSize(bytes) {
    if (!bytes) return '';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + ' KB';
    return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  }
  function cleanName(name) { return name.replace(/_/g, ' ').replace(/\s+/g, ' ').trim(); }

  /* ---------- 主题 ---------- */
  (function theme() {
    var key = 'oop-landing-theme';
    var root = document.documentElement;
    var saved = null;
    try { saved = localStorage.getItem(key); } catch (e) {}
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.setAttribute('data-theme', saved || (prefersDark ? 'dark' : 'light'));
    var btn = document.getElementById('themeBtn');
    if (btn) btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(key, next); } catch (e) {}
    });
  })();

  /* ---------- 渲染 ---------- */
  function cardHTML(item) {
    var meta = [];
    if (item.pages) meta.push('<span><b>' + item.pages + '</b> 页</span>');
    if (item.size) meta.push('<span>' + fmtSize(item.size) + '</span>');
    return '' +
      '<article class="lib-card" data-id="' + item.id + '">' +
        '<div class="thumb">' +
          '<img src="' + item.thumb + '" alt="' + esc(item.title) + '" loading="lazy">' +
          (item.chapter ? '<span class="chip-ch">第 ' + item.chapter + ' 章</span>' : '') +
          '<div class="play"><span><svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7Z"/></svg></span></div>' +
        '</div>' +
        '<div class="card-body">' +
          '<h3 class="card-title">' + esc(item.title) + '</h3>' +
          '<p class="card-desc">' + esc(item.desc || '') + '</p>' +
          '<div class="card-meta">' + meta.join('') + '</div>' +
          '<div class="card-btns">' +
            '<button class="mini-btn primary" data-open="' + item.id + '">在线预览</button>' +
            '<a class="mini-btn" href="' + item.file + '" download>下载</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function featureHTML(item, kind) {
    return '' +
      '<article class="feature-card" data-id="' + item.id + '">' +
        '<div class="fthumb"><img src="' + item.thumb + '" alt="" loading="lazy"></div>' +
        '<div class="fbody">' +
          '<span class="fbadge">' + (kind === 'mindmap' ? 'MIND MAP' : 'REVIEW GUIDE') + '</span>' +
          '<h3>' + esc(item.title) + '</h3>' +
          '<p>' + esc(item.desc || '') + '</p>' +
          '<div class="card-meta"><span><b>' + item.pages + '</b> 页</span><span>' + fmtSize(item.size) + '</span></div>' +
          '<div class="card-btns">' +
            '<button class="mini-btn primary" data-open="' + item.id + '">在线预览</button>' +
            '<a class="mini-btn" href="' + item.file + '" download>下载 PDF</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function readingHTML(item) {
    return '' +
      '<article class="reading-card" data-id="' + item.id + '">' +
        '<img src="' + item.thumb + '" alt="' + esc(item.title) + '" loading="lazy">' +
        '<div class="rbody">' +
          '<span class="fbadge">REFERENCE</span>' +
          '<h3>' + esc(item.title) + '</h3>' +
          '<p>' + esc(item.desc || '') + '</p>' +
          '<div class="card-btns"><button class="mini-btn primary" data-open="' + item.id + '">查看大图</button>' +
          '<a class="mini-btn" href="' + item.file + '" download>下载图片</a></div>' +
        '</div>' +
      '</article>';
  }

  function codeHTML(item) {
    var total = item.chapters.reduce(function (n, c) { return n + c.files.length; }, 0);
    return '' +
      '<article class="code-card" data-id="' + item.id + '">' +
        '<div class="cc-top">' +
          '<div class="cc-icon"><svg viewBox="0 0 24 24"><path d="m8 9-3 3 3 3M16 9l3 3-3 3M13 6l-2 12"/></svg></div>' +
          '<span class="cc-label">SOURCE CODE</span>' +
        '</div>' +
        '<h3>' + esc(item.title) + '</h3>' +
        '<p>' + esc(item.desc || '') + '</p>' +
        '<div class="cc-meta"><span><b>' + item.chapters.length + '</b> 章</span><span><b>' + total + '</b> 个源文件</span><span>' + fmtSize(item.size) + '</span></div>' +
        '<span class="cc-open">打开源码浏览器 →</span>' +
      '</article>';
  }

  function sectionHTML(catId, title, desc, innerHTML) {
    return '' +
      '<section class="lib-sec" data-cat="' + catId + '">' +
        '<div class="lib-sec-head"><div><h2>' + title + '</h2><p>' + desc + '</p></div>' +
        '<span class="lib-count">' + innerHTML.count + ' 项</span></div>' +
        innerHTML.html +
      '</section>';
  }

  function matches(item) {
    if (activeCat !== 'all' && item.category !== activeCat) return false;
    if (!query) return true;
    var hay = [item.title, item.desc, item.category].join(' ');
    if (item.chapters) hay += ' ' + item.chapters.map(function (c) { return c.name; }).join(' ');
    return hay.toLowerCase().indexOf(query.toLowerCase()) >= 0;
  }

  function render() {
    if (!DATA) return;
    var items = DATA.items.filter(matches);
    var html = '';
    var slides = items.filter(function (i) { return i.category === 'slides'; });
    var mind = items.filter(function (i) { return i.category === 'mindmap'; });
    var review = items.filter(function (i) { return i.category === 'review'; });
    var reading = items.filter(function (i) { return i.category === 'reading'; });
    var code = items.filter(function (i) { return i.category === 'code'; });

    if (slides.length) html += sectionHTML('slides', '课件讲义', '按章节顺序编排的课堂讲义，支持在线阅读', { count: slides.length, html: '<div class="slide-grid">' + slides.map(cardHTML).join('') + '</div>' });
    if (mind.length || review.length) {
      html += sectionHTML('focus', '知识总览', '一张图看清知识结构，一份文档覆盖期末考点', { count: mind.length + review.length, html: '<div class="feature-grid">' + mind.map(function (i) { return featureHTML(i, 'mindmap'); }).join('') + review.map(function (i) { return featureHTML(i, 'review'); }).join('') + '</div>' });
    }
    if (reading.length) html += sectionHTML('reading', '推荐阅读', '课程教材与延伸参考', { count: reading.length, html: '<div class="reading-grid">' + reading.map(readingHTML).join('') + '</div>' });
    if (code.length) html += sectionHTML('code', '范例代码', '教材配套源代码，支持逐文件查看与整包下载', { count: code.length, html: '<div class="code-grid">' + code.map(codeHTML).join('') + '</div>' });

    libSections.innerHTML = html;
    libEmpty.hidden = items.length > 0;
    bindCards();
  }

  function bindCards() {
    $$('.lib-card, .feature-card, .reading-card, .code-card', libSections).forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        var item = itemById(card.dataset.id);
        if (!item) return;
        if (item.type === 'code') openCode(item);
        else if (item.type === 'image') openLightbox(item);
        else openPdf(item);
      });
    });
  }

  function itemById(id) {
    return DATA.items.filter(function (i) { return i.id === id; })[0];
  }

  /* ---------- 分类与搜索 ---------- */
  $$('.lib-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      activeCat = tab.dataset.cat;
      $$('.lib-tab').forEach(function (t) { t.classList.toggle('is-on', t === tab); });
      render();
    });
  });

  searchInput.addEventListener('input', function () {
    query = searchInput.value.trim();
    clearBtn.hidden = !query;
    render();
  });
  clearBtn.addEventListener('click', function () {
    searchInput.value = ''; query = ''; clearBtn.hidden = true; render(); searchInput.focus();
  });

  /* ---------- PDF 查看器 ---------- */
  var pdfState = { doc: null, task: null, page: 1, zoom: 1, fit: 1, item: null, renderTask: null };
  var viewer = $('#viewer'), stage = $('#viewerStage'), scrollBox = $('#viewerScroll');
  var canvas = $('#pdfCanvas'), pageInput = $('#pageInput'), pageTotal = $('#pageTotal');
  var zoomLabel = $('#zoomLabel'), stateBox = $('#viewerState'), stateText = $('#viewerStateText');

  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdfjs/pdf.worker.min.js';
  }

  function showViewer(item) {
    pdfState.item = item;
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#viewerTitle').textContent = item.title;
    $('#viewerDownload').href = item.file;
    $('#viewerDownload').setAttribute('download', '');
    $('#viewerNewtab').href = item.file;
    pageInput.value = '1';
    pageTotal.textContent = item.pages || '?';
    zoomLabel.textContent = '100%';
    stateBox.hidden = false;
    stateText.textContent = '正在加载资料…';
    canvas.width = 0; canvas.height = 0;
    loadPdf(item.file);
  }

  function loadPdf(url) {
    if (!window.pdfjsLib) {
      stateText.textContent = '阅读器脚本未能加载，请刷新页面后重试。';
      return;
    }
    if (pdfState.task) { try { pdfState.task.destroy(); } catch (e) {} }
    pdfState.page = 1; pdfState.zoom = 1;
    pdfState.task = window.pdfjsLib.getDocument(url);
    pdfState.task.promise.then(function (doc) {
      pdfState.doc = doc;
      pageTotal.textContent = doc.numPages;
      stateBox.hidden = true;
      renderPage();
    }).catch(function () {
      stateText.textContent = '资料加载失败，可点击右上角「新窗口打开」或下载后查看。';
    });
  }

  function renderPage() {
    var doc = pdfState.doc;
    if (!doc) return;
    if (pdfState.renderTask) { try { pdfState.renderTask.cancel(); } catch (e) {} }
    var pageNum = Math.min(Math.max(pdfState.page, 1), doc.numPages);
    pdfState.page = pageNum;
    pageInput.value = pageNum;
    doc.getPage(pageNum).then(function (page) {
      var unscaled = page.getViewport({ scale: 1 });
      var avail = scrollBox.clientWidth - 32;
      pdfState.fit = Math.max(avail / unscaled.width, 0.2);
      var viewport = page.getViewport({ scale: pdfState.fit * pdfState.zoom });
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(viewport.width * dpr);
      canvas.height = Math.round(viewport.height * dpr);
      canvas.style.width = Math.round(viewport.width) + 'px';
      canvas.style.height = Math.round(viewport.height) + 'px';
      var ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var task = page.render({ canvasContext: ctx, viewport: viewport });
      pdfState.renderTask = task;
      task.promise.then(function () {
        zoomLabel.textContent = Math.round(pdfState.zoom * 100) + '%';
      }).catch(function () {});
    });
  }

  function closeViewer() {
    viewer.hidden = true;
    document.body.style.overflow = '';
    if (pdfState.task) { try { pdfState.task.destroy(); } catch (e) {} }
    pdfState.doc = null; pdfState.task = null;
  }

  function stepPage(delta) {
    if (!pdfState.doc) return;
    var next = pdfState.page + delta;
    if (next < 1 || next > pdfState.doc.numPages) return;
    pdfState.page = next;
    renderPage();
  }

  function setZoom(delta) {
    var next = Math.min(Math.max(pdfState.zoom * delta, 0.6), 3);
    pdfState.zoom = next;
    zoomLabel.textContent = Math.round(next * 100) + '%';
    renderPage();
  }

  function openPdf(item) { showViewer(item); }

  $('#zoomIn').addEventListener('click', function () { setZoom(1.15); });
  $('#zoomOut').addEventListener('click', function () { setZoom(1 / 1.15); });
  $('#prevPage').addEventListener('click', function () { stepPage(-1); });
  $('#nextPage').addEventListener('click', function () { stepPage(1); });
  $('#viewerClose').addEventListener('click', closeViewer);
  pageInput.addEventListener('change', function () {
    var n = parseInt(pageInput.value, 10);
    if (!isNaN(n) && pdfState.doc) { pdfState.page = Math.min(Math.max(n, 1), pdfState.doc.numPages); renderPage(); }
  });
  viewer.addEventListener('click', function (e) { if (e.target === viewer) closeViewer(); });

  var touchX = 0, touchY = 0;
  stage.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    touchX = e.touches[0].clientX; touchY = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (!e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) stepPage(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- 图片灯箱 ---------- */
  var lightbox = $('#lightbox');
  function openLightbox(item) {
    $('#lightboxImg').src = item.file;
    $('#lightboxImg').alt = item.title;
    $('#lightboxCaption').textContent = item.title + ' · ' + (item.desc || '');
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }
  $('#lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });

  /* ---------- 代码浏览器 ---------- */
  var codeModal = $('#codeModal');
  var codeChapters = $('#codeChapters'), codeFiles = $('#codeFiles');
  var codeContent = $('#codeContent'), codeFilename = $('#codeFilename');
  var codeCopy = $('#codeCopy'), codeDownloadOne = $('#codeDownloadOne');
  var currentCode = { item: null, chapter: null, file: null };

  function openCode(item) {
    currentCode = { item: item, chapter: null, file: null };
    $('#codeTitle').textContent = item.title;
    var zip = $('#codeZip'); zip.href = item.zip;
    zip.setAttribute('download', '');
    codeChapters.innerHTML = item.chapters.map(function (c, i) {
      return '<button data-ch="' + i + '">' + esc(cleanName(c.name)) + ' <span style="color:var(--faint);font-size:11px">(' + c.files.length + ')</span></button>';
    }).join('');
    codeModal.hidden = false;
    document.body.style.overflow = 'hidden';
    codeContent.textContent = '从左侧选择章节与文件查看源码。';
    codeFilename.textContent = '请选择文件';
    codeCopy.hidden = true; codeDownloadOne.hidden = true;
    selectChapter(0);
  }

  function selectChapter(i) {
    var item = currentCode.item;
    if (!item) return;
    currentCode.chapter = item.chapters[i];
    $$('#codeChapters button').forEach(function (b) { b.classList.toggle('is-on', +b.dataset.ch === i); });
    codeFiles.innerHTML = currentCode.chapter.files.map(function (f, fi) {
      return '<button data-file="' + fi + '">' + esc(f.name) + '</button>';
    }).join('');
    if (currentCode.chapter.files.length) selectFile(0);
    else { codeContent.textContent = '本章暂无源码文件。'; codeFilename.textContent = '空'; }
  }

  function selectFile(fi) {
    var item = currentCode.item;
    var file = currentCode.chapter.files[fi];
    currentCode.file = file;
    $$('#codeFiles button').forEach(function (b) { b.classList.toggle('is-on', +b.dataset.file === fi); });
    codeFilename.textContent = file.name;
    codeContent.textContent = '正在加载…';
    codeCopy.hidden = true; codeDownloadOne.hidden = true;
    fetch(file.path).then(function (r) {
      if (!r.ok) throw new Error('load failed');
      return r.arrayBuffer();
    }).then(function (buf) {
      var text;
      try {
        text = new TextDecoder('utf-8', { fatal: true }).decode(buf);
      } catch (e) {
        text = new TextDecoder('gbk').decode(buf);
      }
      var lines = text.replace(/\r\n/g, '\n');
      codeContent.textContent = lines;
      codeContent.className = 'language-cpp';
      codeContent.removeAttribute('data-highlighted');
      if (window.Prism) window.Prism.highlightElement(codeContent);
      codeCopy.hidden = false;
      codeCopy.dataset.code = lines;
      codeDownloadOne.hidden = false;
      codeDownloadOne.href = file.path;
      codeDownloadOne.setAttribute('download', file.name);
    }).catch(function () {
      codeContent.textContent = '文件加载失败，请下载整包源码查看。';
    });
  }

  codeChapters.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-ch]');
    if (btn) selectChapter(+btn.dataset.ch);
  });
  codeFiles.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-file]');
    if (btn) selectFile(+btn.dataset.file);
  });
  codeCopy.addEventListener('click', function () {
    var text = codeCopy.dataset.code || '';
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { codeCopy.textContent = '已复制'; setTimeout(function () { codeCopy.textContent = '复制代码'; }, 1400); });
  });
  function closeCode() {
    codeModal.hidden = true;
    document.body.style.overflow = '';
  }
  $('#codeClose').addEventListener('click', closeCode);
  codeModal.addEventListener('click', function (e) { if (e.target === codeModal) closeCode(); });

  /* ---------- 键盘 ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      if (e.key === 'Escape') e.target.blur();
      return;
    }
    if (e.key === 'Escape') {
      if (!viewer.hidden) closeViewer();
      else if (!lightbox.hidden) closeLightbox();
      else if (!codeModal.hidden) closeCode();
      return;
    }
    if (!viewer.hidden) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); stepPage(1); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); stepPage(-1); }
      if (e.key === '+' || e.key === '=') { e.preventDefault(); setZoom(1.15); }
      if (e.key === '-') { e.preventDefault(); setZoom(1 / 1.15); }
    } else {
      if (e.key === '/' && document.activeElement !== searchInput) { e.preventDefault(); searchInput.focus(); }
    }
  });

  /* ---------- 启动 ---------- */
  fetch('library/data.json').then(function (r) {
    if (!r.ok) throw new Error('data');
    return r.json();
  }).then(function (data) {
    DATA = data;
    var meta = data.meta || {};
    var stats = $$('.hstat strong');
    if (stats.length === 4) {
      stats[0].textContent = data.categories.filter(function (c) { return c.id === 'slides'; }).length ? '6' : '6';
      stats[1].textContent = (meta.pages || 499);
      stats[2].textContent = data.items.length;
      stats[3].textContent = '2';
    }
    render();
    window.Library = {
      setCategory: function (cat) {
        if (!DATA) { pendingCat = cat; return; }
        if (['slides', 'mindmap', 'review', 'reading', 'code'].indexOf(cat) < 0) cat = 'all';
        activeCat = cat;
        $$('.lib-tab').forEach(function (t) { t.classList.toggle('is-on', t.dataset.cat === cat); });
        render();
      }
    };
    if (pendingCat) window.Library.setCategory(pendingCat);
  }).catch(function () {
    libSections.innerHTML = '<div class="lib-empty"><h3>资料清单加载失败</h3><p>请检查网络后刷新页面重试。</p></div>';
    libEmpty.hidden = true;
  });
})();
