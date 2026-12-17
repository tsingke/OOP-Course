/* 课程知识库 · 交互逻辑 */
(function () {
  'use strict';

  var DATA = null;
  var activeCat = 'all';
  var pendingCat = null;
  var pendingOpen = null;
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
  function richInline(text) { return window.Rich ? window.Rich.inline(text) : esc(text); }
  function cleanName(name) { return name.replace(/_/g, ' ').replace(/\s+/g, ' ').trim(); }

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
          '<h3 class="card-title">' + richInline(item.title) + '</h3>' +
          '<p class="card-desc">' + richInline(item.desc || '') + '</p>' +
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
          '<h3>' + richInline(item.title) + '</h3>' +
          '<p>' + richInline(item.desc || '') + '</p>' +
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
          '<h3>' + richInline(item.title) + '</h3>' +
          '<p>' + richInline(item.desc || '') + '</p>' +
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
        '<h3>' + richInline(item.title) + '</h3>' +
        '<p>' + richInline(item.desc || '') + '</p>' +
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
    if (window.Rich) window.Rich.scan(libSections);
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

  /* ---------- PDF 查看器：缩略图 + 连续滚动 ---------- */
  var pdfState = {
    doc: null, task: null, zoom: 1, item: null,
    pageEls: [], thumbEls: [], rendered: new Set(), thumbRendered: new Set(),
    pageIO: null, thumbIO: null, baseW: 0, baseH: 0, current: 1,
    startPage: 1, startRatio: 0, startZoom: 1, startRestore: false, gen: 0
  };

  /* ---------- 阅读位置记忆与本地 PDF 缓存 ---------- */
  /* 每份资料按 id + 文件大小记住上次阅读页码；课件重编后 size 变化，旧位置自动失效 */
  var POS_PREFIX = 'oop-pdf-pos:';
  var posSaveTimer = null;

  /* NAS 版通过 NasStore 按登录账号隔离阅读位置与文档缓存；GitHub 版无此对象，scope 为空 */
  function readerScope() {
    try {
      if (window.NasStore && typeof window.NasStore.owner === 'function') {
        return String(window.NasStore.owner() || '');
      }
    } catch (e) {}
    return '';
  }

  function posKey(item) {
    if (!item) return '';
    var scope = readerScope();
    return (scope ? scope + ':' : '') + item.id + ':' + (item.size || '0');
  }

  function loadReadingPos(item) {
    if (!item) return null;
    try {
      var raw = localStorage.getItem(POS_PREFIX + posKey(item));
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (!obj || !(parseInt(obj.page, 10) > 0)) return null;
      return {
        page: parseInt(obj.page, 10),
        ratio: typeof obj.ratio === 'number' && isFinite(obj.ratio) ? obj.ratio : 0,
        zoom: typeof obj.zoom === 'number' && obj.zoom > 0 ? obj.zoom : 1
      };
    } catch (e) { return null; }
  }

  function saveReadingPosNow() {
    if (posSaveTimer) { clearTimeout(posSaveTimer); posSaveTimer = null; }
    if (!pdfState.item || !pdfState.doc) return;
    /* 记录当前页 + 页内相对偏移 + 缩放比例，保证恢复到退出前的同一画面 */
    var page = pdfState.current || 1;
    var ratio = 0;
    var pe = pdfState.pageEls[page - 1];
    if (!presenting && pe && pe.offsetHeight) {
      ratio = (pdfPages.scrollTop - pe.offsetTop) / pe.offsetHeight;
      if (!isFinite(ratio)) ratio = 0;
      ratio = Math.min(Math.max(ratio, -0.5), 1);
    }
    try {
      localStorage.setItem(POS_PREFIX + posKey(pdfState.item), JSON.stringify({
        page: page, ratio: +ratio.toFixed(4), zoom: +pdfState.zoom.toFixed(3),
        total: pdfState.doc.numPages, ts: Date.now()
      }));
    } catch (e) {}
  }

  function saveReadingPosSoon() {
    if (!pdfState.item || !pdfState.doc) return;
    if (posSaveTimer) clearTimeout(posSaveTimer);
    posSaveTimer = setTimeout(saveReadingPosNow, 350);
  }

  /* 用 Cache Storage 缓存整份 PDF，再次打开时直接从本地内存解析，不再等待网络。
     缓存键附带 size 作为版本标识，课件更新后自动重新缓存。 */
  var PDF_CACHE_NAME = 'oop-pdf-v1';
  var PDF_CACHE_META_KEY = 'oop-pdf-cache-meta';
  var PDF_CACHE_MAX_BYTES = 180 * 1024 * 1024;
  var pdfLoadSeq = 0;

  function pdfCacheSupported() {
    return typeof window.caches !== 'undefined' && window.isSecureContext !== false;
  }

  function pdfCacheKey(item) {
    var scope = readerScope();
    try {
      var u = new URL(item.file, location.href);
      u.searchParams.set('v', String(item.size || '0'));
      if (scope) u.searchParams.set('u', scope);
      return u.href;
    } catch (e) {
      var k = item.file + '?v=' + (item.size || '0');
      return scope ? k + '&u=' + encodeURIComponent(scope) : k;
    }
  }

  function readCacheMeta() {
    try { return JSON.parse(localStorage.getItem(PDF_CACHE_META_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }

  function writeCacheMeta(meta) {
    try { localStorage.setItem(PDF_CACHE_META_KEY, JSON.stringify(meta)); } catch (e) {}
  }

  function touchCacheMeta(key, size) {
    var meta = readCacheMeta();
    meta[key] = { size: size || 0, ts: Date.now() };
    writeCacheMeta(meta);
  }

  function prunePdfCache(keepKey) {
    var meta = readCacheMeta();
    var keys = Object.keys(meta);
    var total = keys.reduce(function (s, k) { return s + (meta[k].size || 0); }, 0);
    if (total <= PDF_CACHE_MAX_BYTES) return;
    keys.sort(function (a, b) { return (meta[a].ts || 0) - (meta[b].ts || 0); });
    var victims = [];
    for (var i = 0; i < keys.length && total > PDF_CACHE_MAX_BYTES; i++) {
      if (keys[i] === keepKey) continue;
      total -= meta[keys[i]].size || 0;
      victims.push(keys[i]);
      delete meta[keys[i]];
    }
    writeCacheMeta(meta);
    if (victims.length && pdfCacheSupported()) {
      window.caches.open(PDF_CACHE_NAME).then(function (cache) {
        victims.forEach(function (k) { cache.delete(k).catch(function () {}); });
      }).catch(function () {});
    }
  }

  function deleteCachedPdf(key) {
    if (!pdfCacheSupported()) return;
    window.caches.open(PDF_CACHE_NAME).then(function (cache) { return cache.delete(key); }).catch(function () {});
    var meta = readCacheMeta();
    if (meta[key]) { delete meta[key]; writeCacheMeta(meta); }
  }

  var persistAsked = false;
  /* 申请持久化存储，降低浏览器在存储紧张时清掉课件缓存的概率 */
  function requestPersistentStorage() {
    if (persistAsked) return;
    persistAsked = true;
    try {
      if (navigator.storage && navigator.storage.persist) {
        navigator.storage.persist().catch(function () {});
      }
    } catch (e) {}
  }

  /* 网络加载成功后后台缓存整份 PDF：不阻塞当前渲染，失败静默忽略。
     优先复用 PDF.js 已下载的完整字节（doc.getData），避免二次下载占用带宽；
     取不到时再回退到独立 fetch。文档解析完成即启动（只让出一帧首屏绘制时间），
     避免用户看完快速关页时缓存还没写完。 */
  function cachePdfInBackground(item, key, doc) {
    if (!pdfCacheSupported()) return;
    setTimeout(function () {
      var p = doc && doc.getData ? doc.getData() : Promise.reject(new Error('no getData'));
      p.then(function (bytes) {
        if (!bytes || !bytes.length) throw new Error('empty data');
        var blob = new Blob([bytes], { type: 'application/pdf' });
        var res = new Response(blob, { headers: { 'Content-Type': 'application/pdf' } });
        return window.caches.open(PDF_CACHE_NAME).then(function (cache) {
          return cache.put(key, res);
        });
      }).catch(function () {
        if (!window.fetch) return Promise.reject(new Error('no fetch'));
        return fetch(item.file).then(function (res) {
          if (!res.ok) throw new Error('fetch failed');
          return window.caches.open(PDF_CACHE_NAME).then(function (cache) {
            return cache.put(key, res);
          });
        });
      }).then(function () {
        touchCacheMeta(key, item.size);
        prunePdfCache(key);
        requestPersistentStorage();
      }).catch(function () {});
    }, 200);
  }
  var viewer = $('#viewer'), viewerBody = $('#viewerBody');
  var pdfPages = $('#pdfPages'), pdfThumbs = $('#pdfThumbs');
  var thumbToggle = $('#thumbToggle'), thumbBackdrop = $('#thumbBackdrop');
  var pageInput = $('#pageInput'), pageTotal = $('#pageTotal');
  var zoomLabel = $('#zoomLabel'), stateBox = $('#viewerState'), stateText = $('#viewerStateText');

  function isNarrowViewer() {
    return window.matchMedia && window.matchMedia('(max-width: 680px)').matches;
  }

  /* 移动端缩略图侧滑抽屉 */
  function setThumbsOpen(open) {
    viewer.classList.toggle('thumbs-open', open);
    if (thumbToggle) thumbToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (thumbBackdrop) thumbBackdrop.hidden = !open;
    if (open) renderThumbsVisible();
  }
  function closeThumbs() {
    if (viewer.classList.contains('thumbs-open')) setThumbsOpen(false);
  }

  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdfjs/pdf.worker.min.js';
  }

  function showViewer(item) {
    /* 切换资料前把上一份的页码落盘 */
    saveReadingPosNow();
    pdfState.item = item;
    pdfLoadSeq++;
    pdfState.gen++;
    viewer.hidden = false;
    setThumbsOpen(false);
    document.body.style.overflow = 'hidden';
    $('#viewerTitle').textContent = item.title;
    $('#viewerDownload').href = item.file;
    $('#viewerDownload').setAttribute('download', '');
    $('#viewerNewtab').href = item.file;
    var saved = loadReadingPos(item);
    pdfState.startPage = saved ? saved.page : 1;
    pdfState.startRatio = saved ? saved.ratio : 0;
    pdfState.startZoom = saved ? Math.min(Math.max(saved.zoom, 0.6), 2.2) : 1;
    pdfState.startRestore = !!saved;
    pageInput.value = pdfState.startPage;
    pageTotal.textContent = item.pages || '?';
    zoomLabel.textContent = Math.round(pdfState.startZoom * 100) + '%';
    var oldTip = viewer.querySelector('.pdf-resume-tip');
    if (oldTip) oldTip.parentNode.removeChild(oldTip);
    stateBox.hidden = false;
    stateText.textContent = '正在加载资料…';
    pdfPages.innerHTML = ''; pdfThumbs.innerHTML = '';
    pdfState.pageEls = []; pdfState.thumbEls = [];
    pdfState.rendered.clear(); pdfState.thumbRendered.clear();
    pdfState.zoom = pdfState.startZoom; pdfState.current = 1;
    loadPdf(item);
  }

  function loadPdf(item) {
    if (!window.pdfjsLib) {
      stateText.textContent = '阅读器脚本未能加载，请刷新页面后重试。';
      return;
    }
    if (pdfState.task) { try { pdfState.task.destroy(); } catch (e) {} }
    var seq = ++pdfLoadSeq;
    var url = item.file;
    var key = pdfCacheKey(item);

    function openFromSource(source, fromCache) {
      if (seq !== pdfLoadSeq) return;
      var opts = source
        ? { data: source }
        : {
            url: url,
            /* 线性化 PDF 配合自动预取（Range 请求），首屏快且后续页数据已就绪，
               避免快速翻页时 getPage 数据未加载而渲染失败导致白屏 */
            disableAutoFetch: false,
            disableStream: false,
            rangeChunkSize: 65536
          };
      var task = window.pdfjsLib.getDocument(opts);
      pdfState.task = task;
      task.promise.then(function (doc) {
        if (seq !== pdfLoadSeq) { try { doc.destroy(); } catch (e) {} return; }
        pdfState.doc = doc;
        pageTotal.textContent = doc.numPages;
        buildPages(doc);
        stateBox.hidden = true;
        if (fromCache) touchCacheMeta(key, item.size);
        else cachePdfInBackground(item, key, doc);
      }).catch(function () {
        if (seq !== pdfLoadSeq) return;
        if (fromCache) {
          /* 缓存损坏：清掉后回退到网络加载 */
          deleteCachedPdf(key);
          openFromSource(null, false);
          return;
        }
        stateText.textContent = '资料加载失败，可点击右上角「新窗口打开」或下载后查看。';
      });
    }

    /* 优先读本地缓存；没有或不可用时走网络流式加载 */
    if (pdfCacheSupported()) {
      window.caches.open(PDF_CACHE_NAME).then(function (cache) {
        return cache.match(key);
      }).then(function (res) {
        if (seq !== pdfLoadSeq) return;
        if (!res) { openFromSource(null, false); return; }
        return res.arrayBuffer().then(function (buf) {
          if (seq !== pdfLoadSeq) return;
          openFromSource(buf, true);
        });
      }).catch(function () {
        if (seq !== pdfLoadSeq) return;
        openFromSource(null, false);
      });
    } else {
      openFromSource(null, false);
    }
  }

  function buildPages(doc) {
    doc.getPage(1).then(function (page) {
      var vp = page.getViewport({ scale: 1 });
      pdfState.baseW = vp.width;
      pdfState.baseH = vp.height;
      var fragP = document.createDocumentFragment();
      var fragT = document.createDocumentFragment();
      for (var i = 1; i <= doc.numPages; i++) {
        var pe = document.createElement('div');
        pe.className = 'pdf-page';
        pe.dataset.page = i;
        var c = document.createElement('canvas');
        pe.appendChild(c);
        var no = document.createElement('span');
        no.className = 'pdf-pno';
        no.textContent = i;
        pe.appendChild(no);
        fragP.appendChild(pe);
        pdfState.pageEls.push(pe);

        var te = document.createElement('button');
        te.type = 'button';
        te.className = 'pdf-thumb';
        te.dataset.page = i;
        var tc = document.createElement('canvas');
        /* 未渲染时也用页面宽高比撑出正确高度，保证 offsetTop 准确，
           缩略图居中定位不会因懒加载而偏移 */
        if (pdfState.baseW && pdfState.baseH) {
          tc.style.aspectRatio = (pdfState.baseW / pdfState.baseH).toFixed(4);
        }
        te.appendChild(tc);
        var tn = document.createElement('span');
        tn.textContent = i;
        te.appendChild(tn);
        te.addEventListener('click', function () { gotoPage(+this.dataset.page); });
        fragT.appendChild(te);
        pdfState.thumbEls.push(te);
      }
      pdfPages.appendChild(fragP);
      pdfThumbs.appendChild(fragT);
      layoutPages();
      /* 恢复到上次退出时的页码、页内偏移与缩放（越界则落到末页 / 第 1 页） */
      var start = Math.min(Math.max(pdfState.startPage || 1, 1), doc.numPages);
      var ratio = pdfState.startRatio || 0;
      var restored = pdfState.startRestore && (start > 1 || Math.abs(ratio) > 0.0001);
      pdfState.startPage = 1; pdfState.startRatio = 0; pdfState.startRestore = false;
      if (restored) {
        var pe = pdfState.pageEls[start - 1];
        var top = pe ? pe.offsetTop + ratio * pe.offsetHeight : 0;
        pdfPages.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
        pdfState.current = start;
        pageInput.value = start;
        updateThumbActive();
        centerThumb(start);
        renderPage(start);
      }
      setupObservers();
      if (restored) {
        renderVisible();
        showResumeTip(start);
      } else {
        pdfState.current = 1;
        pageInput.value = 1;
        renderPage(1);
        updateThumbActive();
      }
    });
  }

  function showResumeTip(page) {
    if (!viewer) return;
    var tip = document.createElement('div');
    tip.className = 'pdf-resume-tip';
    tip.textContent = '已回到上次阅读的第 ' + page + ' 页';
    viewer.appendChild(tip);
    setTimeout(function () { tip.classList.add('out'); }, 2200);
    setTimeout(function () { if (tip.parentNode) tip.parentNode.removeChild(tip); }, 2800);
  }

  function layoutPages() {
    var cs = window.getComputedStyle(pdfPages);
    var avail = pdfPages.clientWidth
      - (parseFloat(cs.paddingLeft) || 0)
      - (parseFloat(cs.paddingRight) || 0);
    avail = Math.max(avail, 160);
    var width = Math.min(avail, 880) * pdfState.zoom;
    pdfState.pageEls.forEach(function (pe) {
      pe.style.width = Math.round(width) + 'px';
      pe.style.height = Math.round(width * pdfState.baseH / pdfState.baseW) + 'px';
    });
  }

  /* 按视口范围渲染：当前屏上下各预加载约 0.8 屏，滚动时不再出现大片空白页 */
  function renderVisible() {
    if (!pdfState.doc || !pdfState.pageEls.length || presenting) return;
    var top = pdfPages.scrollTop;
    var vh = pdfPages.clientHeight || 600;
    var pre = vh * 0.8;
    var n = pdfState.pageEls.length;
    var first = 1, last = 1;
    for (var i = 0; i < n; i++) {
      var pe = pdfState.pageEls[i];
      if (pe.offsetTop + pe.offsetHeight >= top - pre) { first = i + 1; break; }
    }
    for (var j = first - 1; j < n; j++) {
      var pj = pdfState.pageEls[j];
      if (pj.offsetTop > top + vh + pre) break;
      last = j + 1;
    }
    for (var k = first; k <= last; k++) renderPage(k);
  }

  function renderThumbsVisible() {
    if (!pdfState.doc || !pdfState.thumbEls.length) return;
    /* 移动端抽屉未展开时不渲染缩略图，把首屏性能留给正文 */
    if (isNarrowViewer() && !viewer.classList.contains('thumbs-open')) return;
    /* 按缩略图栏当前可视区域渲染，前后各留约 200px 缓冲；
       这样向上/向下滚动缩略图时不会出现空白缩略图。 */
    var top = pdfThumbs.scrollTop;
    var vh = pdfThumbs.clientHeight || 600;
    var pre = 200;
    var n = pdfState.thumbEls.length;
    var first = 1, last = 1;
    for (var i = 0; i < n; i++) {
      var te = pdfState.thumbEls[i];
      if (te.offsetTop + te.offsetHeight >= top - pre) { first = i + 1; break; }
    }
    for (var j = first - 1; j < n; j++) {
      if (pdfState.thumbEls[j].offsetTop > top + vh + pre) break;
      last = j + 1;
    }
    var from = Math.max(1, first - 2);
    var to = Math.min(n, last + 2);
    for (var k = from; k <= to; k++) renderThumb(k);
    /* 当前页附近始终保持可用，便于翻页后快速定位 */
    var cur = pdfState.current || 1;
    for (var m = Math.max(1, cur - 2); m <= Math.min(n, cur + 2); m++) renderThumb(m);
  }

  function setupObservers() {
    /* 首屏只渲染正文可视页；缩略图延后到主页面画好后再按可视区域渲染，
       避免恢复深页码时先渲染第 1~8 页缩略图，和正文抢渲染资源 */
    renderVisible();
    setTimeout(function () { renderVisible(); renderThumbsVisible(); }, 120);
  }

  function clearRendered() {
    pdfState.gen++;
    pdfState.rendered.clear();
    pdfState.pageEls.forEach(function (pe) {
      pe.classList.remove('rendered');
      var c = pe.querySelector('canvas');
      cancelCanvasTask(c);
      if (c) {
        c.width = 0; c.height = 0;
        c.style.width = ''; c.style.height = '';
        c._presentReady = false;
      }
    });
  }

  function cancelCanvasTask(canvas) {
    if (!canvas || !canvas._renderTask) return;
    try { canvas._renderTask.cancel(); } catch (e) {}
    canvas._renderTask = null;
  }

  /* 统一绘制入口：同一 canvas 的渲染任务串行执行。
     先请求取消旧任务，再等旧任务真正结束后才开始新任务，
     避免 PDF.js 在同一 canvas 上并发渲染而抛错，导致页面永久空白。
     返回值约定：true 表示本 canvas 已真正画好；false 表示被更新的请求取代
     或被取消（此时画布可能是空白/半成品），调用方不得据此认定“已就绪”。 */
  function paintPage(page, canvas, vp, dpr) {
    if (!canvas) return Promise.resolve(false);
    cancelCanvasTask(canvas);
    var gen = (canvas._paintGen || 0) + 1;
    canvas._paintGen = gen;
    var queue = canvas._paintQueue || Promise.resolve();
    var job = queue.catch(function () {}).then(function () {
      if (gen !== canvas._paintGen) return false; /* 已被更新的绘制请求取代 */
      canvas.width = Math.round(vp.width * dpr);
      canvas.height = Math.round(vp.height * dpr);
      canvas.style.width = Math.round(vp.width) + 'px';
      canvas.style.height = Math.round(vp.height) + 'px';
      var ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var task;
      try {
        task = page.render({ canvasContext: ctx, viewport: vp });
      } catch (e) {
        throw e;
      }
      canvas._renderTask = task;
      return task.promise.then(function () {
        if (canvas._renderTask === task) canvas._renderTask = null;
        return true;
      }, function (err) {
        if (canvas._renderTask === task) canvas._renderTask = null;
        if (err && err.name === 'RenderingCancelledException') return false;
        throw err;
      });
    });
    canvas._paintQueue = job.catch(function () {});
    return job;
  }

  function renderPage(n) {
    var doc = pdfState.doc;
    if (!doc || pdfState.rendered.has(n) || presenting) return;
    var pe = pdfState.pageEls[n - 1];
    if (!pe) return;
    pdfState.rendered.add(n);
    var gen = pdfState.gen;
    doc.getPage(n).then(function (page) {
      if (gen !== pdfState.gen) return null;
      var width = pe.clientWidth || 700;
      var scale = width / pdfState.baseW;
      var vp = page.getViewport({ scale: scale });
      var canvas = pe.querySelector('canvas');
      /* 手机上降低像素比，显著减少单页渲染耗时 */
      var dpr = Math.min(window.devicePixelRatio || 1, isNarrowViewer() ? 1.25 : 1.5);
      return paintPage(page, canvas, vp, dpr);
    }).then(function (painted) {
      if (gen !== pdfState.gen) return;
      /* 被后续绘制请求取代时画布尚未画好，不能标记为已渲染，
         否则骨架层会撤掉而露出空白画布，形成“白屏” */
      if (painted) pe.classList.add('rendered');
      else pdfState.rendered.delete(n);
    }).catch(function () {
      pdfState.rendered.delete(n);
      /* 渲染失败：清空 canvas 并自动重试一次，避免永久白屏 */
      var canvas = pe.querySelector('canvas');
      cancelCanvasTask(canvas);
      if (canvas) { canvas.width = 0; canvas.height = 0; canvas.style.width = ''; canvas.style.height = ''; }
      var tries = (canvas && canvas._retry || 0);
      if (tries < 2) {
        if (canvas) canvas._retry = tries + 1;
        setTimeout(function () {
          if (pdfState.doc && !presenting && !pdfState.rendered.has(n)) renderPage(n);
        }, 300);
      }
    });
  }

  function renderThumb(n) {
    if (pdfState.thumbRendered.has(n) || !pdfState.doc) return;
    pdfState.thumbRendered.add(n);
    var te = pdfState.thumbEls[n - 1];
    if (!te) return;
    pdfState.doc.getPage(n).then(function (page) {
      var vp = page.getViewport({ scale: 1 });
      /* 用缩略图按钮的实际宽度渲染，填满侧栏且清晰（按 DPR 提采样） */
      var tw = te.clientWidth || (isNarrowViewer() ? 92 : 120);
      var v = page.getViewport({ scale: tw / vp.width });
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      return paintPage(page, te.querySelector('canvas'), v, dpr);
    }).then(function (painted) {
      if (!painted) pdfState.thumbRendered.delete(n);
    }).catch(function () {
      pdfState.thumbRendered.delete(n);
      var c = te.querySelector('canvas');
      cancelCanvasTask(c);
      if (c) { c.width = 0; c.height = 0; }
    });
  }

  function gotoPage(n) {
    if (!pdfState.doc) return;
    n = Math.min(Math.max(n, 1), pdfState.doc.numPages);
    var pe = pdfState.pageEls[n - 1];
    /* 用 instant 定位：容器有 scroll-behavior:smooth，直接赋值 scrollTop
       会变成平滑滚动，滚动过程中 current 被滚动监听覆盖成中间页。
       这里必须显式 instant 才能精确落到目标页。 */
    if (pe) pdfPages.scrollTo({ top: pe.offsetTop, behavior: 'instant' });
    pdfState.current = n;
    pageInput.value = n;
    updateThumbActive();
    centerThumb(n);
    renderPage(n);
    saveReadingPosSoon();
  }

  /* 让指定页码的缩略图滚动到侧栏中间，方便继续点选前后页 */
  function centerThumb(n) {
    var te = pdfState.thumbEls[n - 1];
    if (!te) return;
    var h = pdfThumbs.clientHeight;
    var target = Math.max(0, te.offsetTop - h / 2 + te.offsetHeight / 2);
    pdfThumbs.scrollTo({ top: target, behavior: 'auto' });
  }

  function updateThumbActive() {
    pdfState.thumbEls.forEach(function (te) {
      te.classList.toggle('active', +te.dataset.page === pdfState.current);
    });
  }

  function closeViewer() {
    if (presenting) exitPresent();
    saveReadingPosNow();
    pdfLoadSeq++;
    closeThumbs();
    viewer.hidden = true;
    document.body.style.overflow = '';
    if (pdfState.task) { try { pdfState.task.destroy(); } catch (e) {} }
    pdfState.doc = null; pdfState.task = null;
  }

  function setZoom(delta) {
    if (presenting) return;
    var next = Math.min(Math.max(pdfState.zoom * delta, 0.6), 2.2);
    if (Math.abs(next - pdfState.zoom) < 0.001) return;
    pdfState.zoom = next;
    zoomLabel.textContent = Math.round(next * 100) + '%';
    clearRendered();
    layoutPages();
    renderVisible();
    renderPage(pdfState.current);
    saveReadingPosSoon();
  }

  /* 屏幕宽度变化（旋转/分屏）后按新宽度重排页面 */
  var relayoutTimer = null, lastViewerWidth = 0;
  function relayoutViewer() {
    if (viewer.hidden) return;
    clearRendered();
    pdfState.thumbRendered.clear();
    pdfState.thumbEls.forEach(function (te) {
      var c = te.querySelector('canvas');
      if (c) { c.width = 0; c.height = 0; }
    });
    layoutPages();
    renderVisible();
    renderThumbsVisible();
    renderPage(pdfState.current);
  }

  var scrollTick = false;
  function currentPageFromScroll() {
    if (presenting || !pdfState.pageEls.length) return;
    var top = pdfPages.scrollTop + 60;
    var best = 1;
    for (var i = 0; i < pdfState.pageEls.length; i++) {
      if (pdfState.pageEls[i].offsetTop <= top) best = i + 1; else break;
    }
    if (best !== pdfState.current) {
      pdfState.current = best;
      pageInput.value = best;
      updateThumbActive();
      /* 正文滚动翻页时，左侧缩略图栏同步跟随并居中当前页缩略图 */
      centerThumb(best);
      saveReadingPosSoon();
    }
  }
  var thumbTick = false;
  var renderTimer = null;
  pdfPages.addEventListener('scroll', function () {
    if (presenting) return;
    if (laserOn && laserPos) { laserPos = null; drawLaser(); }
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      currentPageFromScroll();
      clearTimeout(renderTimer);
      renderTimer = setTimeout(renderVisible, 180);
    });
  }, { passive: true });
  pdfThumbs.addEventListener('scroll', function () {
    if (thumbTick) return;
    thumbTick = true;
    requestAnimationFrame(function () { thumbTick = false; renderThumbsVisible(); });
  }, { passive: true });

  function openPdf(item) { showViewer(item); }

  /* ---------- 全屏演示与激光笔 ---------- */
  var presentBtn = $('#presentBtn'), laserBtn = $('#laserBtn');
  var presentHud = $('#presentHud'), presentPageEl = $('#presentPage');
  var presentTotalEl = $('#presentTotal'), presentClose = $('#presentClose');
  var laserCanvas = $('#laserCanvas'), laserCtx = laserCanvas ? laserCanvas.getContext('2d') : null;
  var presenting = false, laserOn = false, laserPoints = [], laserRAF = null, usingFullscreen = false;

  function resizeLaser() {
    if (!laserCanvas) return;
    var w = viewer.clientWidth, h = viewer.clientHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    laserCanvas.width = Math.round(w * dpr);
    laserCanvas.height = Math.round(h * dpr);
    laserCanvas.style.width = w + 'px';
    laserCanvas.style.height = h + 'px';
    laserCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  var laserPos = null;

  function drawLaser() {
    if (!laserCtx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    laserCtx.clearRect(0, 0, laserCanvas.width / dpr, laserCanvas.height / dpr);
    if (!laserPos) return;
    var p = laserPos;
    var r = 11;
    var g = laserCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 2);
    g.addColorStop(0, 'rgba(255,70,70,.95)');
    g.addColorStop(0.35, 'rgba(255,40,60,.5)');
    g.addColorStop(1, 'rgba(255,0,0,0)');
    laserCtx.fillStyle = g;
    laserCtx.beginPath();
    laserCtx.arc(p.x, p.y, r * 2, 0, Math.PI * 2);
    laserCtx.fill();
    laserCtx.fillStyle = 'rgba(255,235,235,.95)';
    laserCtx.beginPath();
    laserCtx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    laserCtx.fill();
  }

  function setLaser(on) {
    laserOn = !!on;
    if (laserBtn) laserBtn.classList.toggle('active', laserOn);
    viewer.classList.toggle('laser', laserOn);
    laserPos = null;
    if (laserOn) resizeLaser();
    drawLaser();
  }

  /* 计算演示模式下某页适配视口的渲染参数 */
  function presentViewport(doc, n, cb) {
    var availW = Math.max(200, pdfPages.clientWidth - 24);
    var availH = Math.max(200, pdfPages.clientHeight - 24);
    doc.getPage(n).then(function (page) {
      var base = page.getViewport({ scale: 1 });
      var scale = Math.min(availW / base.width, availH / base.height);
      var vp = page.getViewport({ scale: scale });
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cb(page, vp, dpr);
    }).catch(function () {});
  }

  function renderPresentPage(n, force) {
    var pe = pdfState.pageEls[n - 1];
    if (!pe || !pdfState.doc) return;
    var canvas = pe.querySelector('canvas');
    /* 已预渲染就绪且非强制重绘时直接复用，翻页零等待 */
    if (!force && canvas && canvas._presentReady === n) return;
    presentViewport(pdfState.doc, n, function (page, vp, dpr) {
      if (!presenting || pdfState.current !== n) return;
      paintPage(page, canvas, vp, dpr).then(function (painted) {
        /* 画面真正画好才标记就绪并撤掉加载骨架。
           被更新请求取代（false）时什么都不做，交给取代它的那次绘制收尾 */
        if (!painted) return;
        canvas._presentReady = n;
        canvas._retry = 0;
        pe.classList.add('rendered');
      }).catch(function () {
        canvas._presentReady = false;
        cancelCanvasTask(canvas);
        canvas.width = 0; canvas.height = 0;
        canvas.style.width = ''; canvas.style.height = '';
        /* 演示渲染失败自动重试，避免快速翻页时留下白屏 */
        var tries = canvas._retry || 0;
        if (tries < 2) {
          canvas._retry = tries + 1;
          setTimeout(function () {
            if (presenting && pdfState.current === n) renderPresentPage(n, true);
          }, 300);
        }
      });
    });
  }

  /* 静默预渲染前后各 5 页：快速翻页时直接命中，避免白屏 */
  var PREFETCH_RADIUS = 5;
  var prefetchQueue = [], prefetchTimer = null;

  function isPresentReady(n) {
    var pe = pdfState.pageEls[n - 1];
    if (!pe) return false;
    var c = pe.querySelector('canvas');
    return !!(c && c.width && c._presentReady === n);
  }

  function prefetchPage(n) {
    var pe = pdfState.pageEls[n - 1];
    if (!pe || !pdfState.doc || !presenting) return Promise.resolve();
    var canvas = pe.querySelector('canvas');
    if (isPresentReady(n)) return Promise.resolve();
    return new Promise(function (resolve) {
      presentViewport(pdfState.doc, n, function (page, vp, dpr) {
        if (!presenting) { resolve(); return; }
        paintPage(page, canvas, vp, dpr).then(function (painted) {
          if (!painted) { resolve(); return; }
          canvas._presentReady = n;
          pe.classList.add('rendered');
          resolve();
        }).catch(function () {
          canvas._presentReady = false;
          cancelCanvasTask(canvas);
          canvas.width = 0; canvas.height = 0;
          canvas.style.width = ''; canvas.style.height = '';
          resolve();
        });
      });
    });
  }

  function schedulePrefetch() {
    if (!presenting || !pdfState.doc) return;
    var center = pdfState.current || 1;
    var order = [];
    for (var d = 1; d <= PREFETCH_RADIUS; d++) {
      order.push(center + d, center - d);
    }
    prefetchQueue = order.filter(function (n) {
      return n >= 1 && n <= pdfState.doc.numPages && !isPresentReady(n);
    });
    if (prefetchTimer) clearTimeout(prefetchTimer);
    /* 留出约 120ms 让当前页先完成渲染，再开始后台预取 */
    prefetchTimer = setTimeout(drainPrefetch, 120);
  }

  function drainPrefetch() {
    if (!presenting) { prefetchQueue = []; return; }
    if (!prefetchQueue.length) return;
    var n = prefetchQueue.shift();
    prefetchPage(n).then(function () {
      if (!presenting || !prefetchQueue.length) return;
      /* 逐张渲染，间隔 30ms 让出主线程，避免抢占当前页渲染 */
      prefetchTimer = setTimeout(drainPrefetch, 30);
    });
  }

  function setPresentPage(n) {
    if (!pdfState.doc) return;
    n = Math.min(Math.max(n, 1), pdfState.doc.numPages);
    pdfState.current = n;
    pageInput.value = n;
    if (presentPageEl) presentPageEl.textContent = n;
    pdfState.pageEls.forEach(function (pe, i) { pe.classList.toggle('current', i + 1 === n); });
    renderPresentPage(n);
    schedulePrefetch();
    updateThumbActive();
    centerThumb(n);
    saveReadingPosSoon();
  }

  function enterPresent() {
    if (presenting) return;
    if (!pdfState.doc) {
      stateText.textContent = '资料加载中，请稍候再进入演示…';
      stateBox.hidden = false;
      return;
    }
    presenting = true;
    closeThumbs();
    viewer.classList.add('presenting');
    if (presentBtn) {
      presentBtn.classList.add('active');
      presentBtn.title = '退出演示';
      presentBtn.setAttribute('aria-label', '退出演示');
    }
    if (presentTotalEl) presentTotalEl.textContent = pdfState.doc.numPages;
    setPresentPage(pdfState.current || 1);
    resizeLaser();
    showBar();
    /* 移动端不进入系统全屏：viewer 本身已是固定全屏布局，
       这样能彻底规避 iOS 从上往下滑动退出全屏的手势，避免意外退出；
       桌面端仍申请系统全屏以获得沉浸式体验。 */
    usingFullscreen = false;
    if (!isNarrowViewer() && viewer.requestFullscreen) {
      try {
        var p = viewer.requestFullscreen();
        if (p && p.then) {
          p.then(function () { usingFullscreen = true; }).catch(function () { usingFullscreen = false; });
        }
      } catch (e) { usingFullscreen = false; }
    }
  }

  function exitPresent() {
    if (!presenting) return;
    presenting = false;
    usingFullscreen = false;
    prefetchQueue = [];
    if (prefetchTimer) { clearTimeout(prefetchTimer); prefetchTimer = null; }
    if (presentResizeTimer) { clearTimeout(presentResizeTimer); presentResizeTimer = null; }
    viewer.classList.remove('presenting');
    viewer.classList.remove('bar-visible');
    clearTimeout(barHideTimer);
    setLaser(false);
    if (presentBtn) {
      presentBtn.classList.remove('active');
      presentBtn.title = '全屏演示';
      presentBtn.setAttribute('aria-label', '全屏演示');
    }
    if (document.fullscreenElement && document.exitFullscreen) {
      var p = document.exitFullscreen();
      if (p && p.catch) p.catch(function () {});
    }
    clearRendered();
    pdfState.pageEls.forEach(function (pe) { pe.classList.remove('current'); });
    layoutPages();
    /* 回到进入演示时的页面，而不是停在首屏 */
    var curPe = pdfState.pageEls[pdfState.current - 1];
    if (curPe) pdfPages.scrollTo({ top: curPe.offsetTop, behavior: 'instant' });
    pageInput.value = pdfState.current;
    renderPage(pdfState.current);
    renderVisible();
    renderThumbsVisible();
    centerThumb(pdfState.current);
  }

  if (presentBtn) presentBtn.addEventListener('click', function () { presenting ? exitPresent() : enterPresent(); });
  if (presentClose) presentClose.addEventListener('click', exitPresent);
  if (laserBtn) laserBtn.addEventListener('click', function () { setLaser(!laserOn); });
  document.addEventListener('fullscreenchange', function () {
    if (!document.fullscreenElement && presenting && usingFullscreen) exitPresent();
  });
  var barHideTimer = null;
  function showBar() {
    if (!presenting) return;
    viewer.classList.add('bar-visible');
    clearTimeout(barHideTimer);
    barHideTimer = setTimeout(function () { viewer.classList.remove('bar-visible'); }, 3600);
  }
  viewer.addEventListener('pointermove', function (e) {
    /* 触摸滑动不自动弹菜单，顶部轻点才是唯一入口，避免翻页时菜单闪烁 */
    if (presenting && e.pointerType !== 'touch') showBar();
    if (!laserOn) return;
    var r = laserCanvas.getBoundingClientRect();
    laserPos = { x: e.clientX - r.left, y: e.clientY - r.top };
    drawLaser();
  });
  viewer.addEventListener('pointerdown', function (e) {
    if (!laserOn) return;
    var r = laserCanvas.getBoundingClientRect();
    laserPos = { x: e.clientX - r.left, y: e.clientY - r.top };
    drawLaser();
  });
  /* 全屏演示手势：
     - 轻点顶部边缘（约 72px）调出 / 刷新工具栏
     - 轻点上半屏上一页、下半屏下一页
     - 上滑下一页、下滑上一页
     - 激光笔开启时只绘制光点，不翻页
     触摸事件自己处理翻页并抑制合成 click，避免“滑一次翻两页”。 */
  var touchStart = null, suppressPresentClickUntil = 0;
  var TAP_MOVE = 12, SWIPE_MIN = 42, TOP_ZONE = 72;

  function presentPageByY(clientY) {
    var r = pdfPages.getBoundingClientRect();
    if (clientY - r.top < r.height / 2) setPresentPage(pdfState.current - 1);
    else setPresentPage(pdfState.current + 1);
  }

  function presentTopZone(clientY) {
    var r = pdfPages.getBoundingClientRect();
    return clientY - r.top <= Math.min(TOP_ZONE, r.height * 0.16);
  }

  function presentTapAt(clientY) {
    if (presentTopZone(clientY)) { showBar(); return; }
    presentPageByY(clientY);
  }

  pdfPages.addEventListener('click', function (e) {
    if (!presenting) return;
    if (laserOn) {
      /* 激光笔模式下轻点顶部仍可调出工具栏，避免无法关闭激光笔 */
      if (presentTopZone(e.clientY)) showBar();
      return;
    }
    if (Date.now() < suppressPresentClickUntil) return;
    presentTapAt(e.clientY);
  });

  pdfPages.addEventListener('touchstart', function (e) {
    if (!presenting || e.touches.length !== 1) return;
    var t = e.touches[0];
    touchStart = { x: t.clientX, y: t.clientY, time: Date.now() };
  }, { passive: true });

  pdfPages.addEventListener('touchmove', function (e) {
    if (!presenting || laserOn || !touchStart || e.touches.length !== 1) return;
    var t = e.touches[0];
    var dx = t.clientX - touchStart.x;
    var dy = t.clientY - touchStart.y;
    /* 纵向滑动时阻止浏览器下拉刷新 / 页面回弹 */
    if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) e.preventDefault();
  }, { passive: false });

  pdfPages.addEventListener('touchend', function (e) {
    if (!presenting || !touchStart) return;
    var t = e.changedTouches[0];
    var dx = t.clientX - touchStart.x;
    var dy = t.clientY - touchStart.y;
    var dt = Date.now() - touchStart.time;
    touchStart = null;
    if (laserOn) {
      if (Math.abs(dx) <= TAP_MOVE && Math.abs(dy) <= TAP_MOVE && presentTopZone(t.clientY)) showBar();
      return;
    }
    /* 只要发生过触摸，就抑制随后的合成 click，翻页只由这里决定 */
    suppressPresentClickUntil = Date.now() + 700;
    if (Math.abs(dy) >= SWIPE_MIN && Math.abs(dy) > Math.abs(dx) * 1.15) {
      e.preventDefault();
      setPresentPage(pdfState.current + (dy < 0 ? 1 : -1));
      return;
    }
    if (Math.abs(dx) <= TAP_MOVE && Math.abs(dy) <= TAP_MOVE && dt < 700) {
      e.preventDefault();
      presentTapAt(t.clientY);
    }
  }, { passive: false });

  pdfPages.addEventListener('touchcancel', function () { touchStart = null; });
  /* 演示模式下的尺寸变化（桌面进入/退出系统全屏时 resize 会连发几十次）。
     逐帧重绘会互相取消，反而长时间停留在空白画布上；
     这里等尺寸稳定后再统一重绘一次。 */
  var presentResizeTimer = null;
  window.addEventListener('resize', function () {
    if (viewer.hidden) return;
    resizeLaser();
    if (!isNarrowViewer()) closeThumbs();
    var w = pdfPages.clientWidth;
    if (presenting) {
      lastViewerWidth = w;
      if (presentResizeTimer) clearTimeout(presentResizeTimer);
      presentResizeTimer = setTimeout(function () {
        presentResizeTimer = null;
        if (!presenting) return;
        /* 尺寸变化后旧预渲染已失效，清除就绪标记，重新渲染当前页并重新预取 */
        pdfState.pageEls.forEach(function (pe) {
          var c = pe.querySelector('canvas');
          if (c) c._presentReady = false;
        });
        renderPresentPage(pdfState.current, true);
        schedulePrefetch();
      }, 150);
      return;
    }
    if (w && w !== lastViewerWidth) {
      lastViewerWidth = w;
      clearTimeout(relayoutTimer);
      relayoutTimer = setTimeout(relayoutViewer, 160);
    }
  });

  $('#zoomIn').addEventListener('click', function () { setZoom(1.15); });
  $('#zoomOut').addEventListener('click', function () { setZoom(1 / 1.15); });
  $('#prevPage').addEventListener('click', function () {
    if (presenting) setPresentPage(pdfState.current - 1);
    else gotoPage(pdfState.current - 1);
  });
  $('#nextPage').addEventListener('click', function () {
    if (presenting) setPresentPage(pdfState.current + 1);
    else gotoPage(pdfState.current + 1);
  });
  $('#viewerClose').addEventListener('click', closeViewer);
  if (thumbToggle) thumbToggle.addEventListener('click', function () {
    setThumbsOpen(!viewer.classList.contains('thumbs-open'));
  });
  if (thumbBackdrop) thumbBackdrop.addEventListener('click', closeThumbs);
  pageInput.addEventListener('change', function () {
    var n = parseInt(pageInput.value, 10);
    if (isNaN(n)) return;
    if (presenting) {
      setPresentPage(n);
      pageInput.blur();
    } else {
      gotoPage(n);
    }
  });
  viewer.addEventListener('click', function (e) { if (e.target === viewer) closeViewer(); });
  /* 关闭标签页 / 切到后台 / 刷新时立即落盘阅读位置 */
  window.addEventListener('pagehide', saveReadingPosNow);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') saveReadingPosNow();
  });

  /* ---------- 图片灯箱 ---------- */
  var lightbox = $('#lightbox');
  var lbZoom = 1;
  function applyLbZoom() {
    $('#lightboxImg').style.width = Math.round(lbZoom * 100) + '%';
    $('#lbZoomLabel').textContent = Math.round(lbZoom * 100) + '%';
  }
  function openLightbox(item) {
    lbZoom = 1;
    $('#lightboxImg').src = item.file;
    $('#lightboxImg').alt = item.title;
    $('#lightboxCaption').textContent = item.title + (item.desc ? ' · ' + item.desc : '');
    var dl = $('#lbDownload');
    dl.href = item.file;
    dl.setAttribute('download', '');
    applyLbZoom();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }
  $('#lbZoomIn').addEventListener('click', function () { lbZoom = Math.min(lbZoom * 1.25, 2.5); applyLbZoom(); });
  $('#lbZoomOut').addEventListener('click', function () { lbZoom = Math.max(lbZoom / 1.25, 0.5); applyLbZoom(); });
  $('#lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox || e.target.id === 'lbStage') closeLightbox();
  });

  /* ---------- 代码浏览器 ---------- */
  var codeModal = $('#codeModal'), codeShell = $('#codeShell');
  var codeChapters = $('#codeChapters'), codeFiles = $('#codeFiles');
  var codeContent = $('#codeContent'), codeFilename = $('#codeFilename');
  var codeCopy = $('#codeCopy'), codeDownloadOne = $('#codeDownloadOne');
  var codeCrumbChapter = $('#codeCrumbChapter'), codeFileMeta = $('#codeFileMeta');
  var codeFileCount = $('#codeFileCount'), codeScroll = $('#codeScroll');
  var codePre = codeContent && codeContent.closest('.code-pre');
  var codeNavToggle = $('#codeNavToggle'), codeSideClose = $('#codeSideClose');
  var codeSideScrim = $('#codeSideScrim'), codeCloseBtn = $('#codeClose');
  var codeMobile = window.matchMedia('(max-width:760px)');
  var currentCode = { item: null, chapter: null, file: null, chapterIndex: 0 };
  var codeQuery = '';
  var codeLoadSeq = 0;
  var codeSidePref = 'open';
  try { if (localStorage.getItem('oop-code-side') === 'closed') codeSidePref = 'closed'; } catch (e) {}

  function codeIsMobile() { return codeMobile.matches; }

  function setCodeSide(open) {
    if (codeIsMobile()) {
      codeShell.classList.toggle('side-open', !!open);
    } else {
      codeShell.classList.toggle('side-collapsed', !open);
      codeSidePref = open ? 'open' : 'closed';
      try { localStorage.setItem('oop-code-side', codeSidePref); } catch (e) {}
    }
    if (codeNavToggle) codeNavToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function syncCodeLayout() {
    if (codeIsMobile()) codeShell.classList.remove('side-collapsed');
    else codeShell.classList.remove('side-open');
  }

  function openCode(item) {
    currentCode = { item: item, chapter: null, file: null, chapterIndex: 0 };
    codeQuery = '';
    codeLoadSeq++;
    if ($('#codeSearch')) $('#codeSearch').value = '';
    $('#codeTitle').textContent = item.title;
    var zip = $('#codeZip'); zip.href = item.zip;
    zip.setAttribute('download', '');
    codeChapters.innerHTML = item.chapters.map(function (c, i) {
      return '<button data-ch="' + i + '">' + esc(cleanName(c.name)) + ' <span style="color:var(--faint);font-size:11px">(' + c.files.length + ')</span></button>';
    }).join('');
    codeModal.hidden = false;
    document.body.style.overflow = 'hidden';
    codeShell.classList.remove('side-open');
    codeShell.classList.toggle('side-collapsed', !codeIsMobile() && codeSidePref === 'closed');
    codeContent.textContent = '从左侧选择章节与文件查看源码。';
    codeFilename.textContent = '请选择文件';
    if (codeCrumbChapter) codeCrumbChapter.textContent = '请选择章节';
    if (codeFileMeta) codeFileMeta.textContent = '';
    codeCopy.hidden = true; codeDownloadOne.hidden = true;
    if (codePre) { codePre.scrollTop = 0; codePre.scrollLeft = 0; }
    selectChapter(0);
    if (codeCloseBtn) codeCloseBtn.focus();
  }

  function selectChapter(i) {
    var item = currentCode.item;
    if (!item) return;
    currentCode.chapter = item.chapters[i];
    currentCode.chapterIndex = i;
    if (codeCrumbChapter) codeCrumbChapter.textContent = cleanName(currentCode.chapter.name);
    $$('#codeChapters button').forEach(function (b) { b.classList.toggle('is-on', +b.dataset.ch === i); });
    var files = currentCode.chapter.files;
    var list = [];
    files.forEach(function (f, fi) {
      if (codeQuery && f.name.toLowerCase().indexOf(codeQuery) < 0) return;
      list.push('<button data-file="' + fi + '">' + esc(f.name) + '</button>');
    });
    if (codeFileCount) codeFileCount.textContent = list.length + ' 个';
    codeFiles.innerHTML = list.length ? list.join('') : '<p class="code-empty">没有匹配的文件</p>';
    if (files.length && !codeQuery) selectFile(0);
    else {
      codeContent.textContent = codeQuery ? '没有匹配的文件，试试其他关键词。' : '本章暂无源码文件。';
      codeFilename.textContent = codeQuery ? '搜索结果为空' : '空';
      if (codeFileMeta) codeFileMeta.textContent = '';
    }
  }

  function selectFile(fi) {
    var item = currentCode.item;
    var file = currentCode.chapter.files[fi];
    var seq = ++codeLoadSeq;
    currentCode.file = file;
    $$('#codeFiles button').forEach(function (b) { b.classList.toggle('is-on', +b.dataset.file === fi); });
    codeFilename.textContent = file.name;
    codeContent.textContent = '正在加载…';
    if (codeFileMeta) codeFileMeta.textContent = '';
    codeCopy.hidden = true; codeDownloadOne.hidden = true;
    if (codePre) { codePre.scrollTop = 0; codePre.scrollLeft = 0; }
    if (codeIsMobile()) setCodeSide(false);
    fetch(file.path).then(function (r) {
      if (!r.ok) throw new Error('load failed');
      return r.arrayBuffer();
    }).then(function (buf) {
      if (seq !== codeLoadSeq) return;
      var text, encoding = 'UTF-8';
      try {
        text = new TextDecoder('utf-8', { fatal: true }).decode(buf);
      } catch (e) {
        text = new TextDecoder('gbk').decode(buf);
        encoding = 'GBK';
      }
      var lines = text.replace(/\r\n/g, '\n');
      codeContent.textContent = lines;
      codeContent.className = 'language-cpp';
      codeContent.removeAttribute('data-highlighted');
      if (window.Prism) window.Prism.highlightElement(codeContent);
      var lineCount = lines.split('\n').length;
      var size = buf.byteLength < 1024 ? buf.byteLength + ' B' : (buf.byteLength / 1024).toFixed(1) + ' KB';
      if (codeFileMeta) codeFileMeta.textContent = lineCount + ' 行 · ' + size + ' · ' + encoding;
      codeCopy.hidden = false;
      codeCopy.dataset.code = lines;
      codeDownloadOne.hidden = false;
      codeDownloadOne.href = file.path;
      codeDownloadOne.setAttribute('download', file.name);
      if (codePre) { codePre.scrollTop = 0; codePre.scrollLeft = 0; }
    }).catch(function () {
      if (seq !== codeLoadSeq) return;
      codeContent.textContent = '文件加载失败，请下载整包源码查看。';
      if (codeFileMeta) codeFileMeta.textContent = '';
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
  var codeSearchEl = $('#codeSearch');
  if (codeSearchEl) {
    codeSearchEl.addEventListener('input', function () {
      codeQuery = codeSearchEl.value.trim().toLowerCase();
      if (currentCode.item) selectChapter(currentCode.chapterIndex);
    });
  }
  codeCopy.addEventListener('click', function () {
    var text = codeCopy.dataset.code || '';
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { codeCopy.textContent = '已复制'; setTimeout(function () { codeCopy.textContent = '复制代码'; }, 1400); });
  });
  if (codeNavToggle) codeNavToggle.addEventListener('click', function () {
    if (codeIsMobile()) {
      codeShell.classList.toggle('side-open');
      codeNavToggle.setAttribute('aria-expanded', codeShell.classList.contains('side-open') ? 'true' : 'false');
    } else {
      setCodeSide(true);
    }
  });
  if (codeSideClose) codeSideClose.addEventListener('click', function () { setCodeSide(false); });
  if (codeSideScrim) codeSideScrim.addEventListener('click', function () { setCodeSide(false); });
  if (codeMobile.addEventListener) codeMobile.addEventListener('change', syncCodeLayout);
  function closeCode() {
    codeModal.hidden = true;
    document.body.style.overflow = '';
    codeShell.classList.remove('side-open');
  }
  codeCloseBtn.addEventListener('click', closeCode);
  codeModal.addEventListener('click', function (e) { if (e.target === codeModal) closeCode(); });

  /* ---------- 键盘 ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      if (e.key === 'Escape') e.target.blur();
      return;
    }
    if (e.key === 'Escape') {
      if (!viewer.hidden && viewer.classList.contains('thumbs-open')) { closeThumbs(); return; }
      if (!viewer.hidden && presenting) { exitPresent(); return; }
      if (!viewer.hidden) closeViewer();
      else if (!lightbox.hidden) closeLightbox();
      else if (!codeModal.hidden) closeCode();
      return;
    }
    if (!viewer.hidden) {
      if (presenting) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
          e.preventDefault(); setPresentPage(pdfState.current + 1); return;
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
          e.preventDefault(); setPresentPage(pdfState.current - 1); return;
        }
        if (e.key === 'Escape') { exitPresent(); return; }
        if (e.key === 'l' || e.key === 'L') { setLaser(!laserOn); return; }
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); gotoPage(pdfState.current + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); gotoPage(pdfState.current - 1); }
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
      },
      /* 直接打开某份资料的阅读器（首页章节卡片用） */
      open: function (id) {
        if (!DATA) { pendingOpen = id; return; }
        var item = itemById(id);
        if (item) openPdf(item);
      }
    };
    if (pendingCat) window.Library.setCategory(pendingCat);
    if (pendingOpen) { var pid = pendingOpen; pendingOpen = null; window.Library.open(pid); }
  }).catch(function () {
    libSections.innerHTML = '<div class="lib-empty"><h3>资料清单加载失败</h3><p>请检查网络后刷新页面重试。</p></div>';
    libEmpty.hidden = true;
  });
})();
