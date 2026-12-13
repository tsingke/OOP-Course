/* OOP 习题集 · 在线练习 —— 零依赖前端应用 */
(() => {
  'use strict';

  const STORE = 'oop-quiz-v1';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s = '') => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let DATA = null, Q = [], BY_ID = {};
  let view = 'home';
  let list = [], index = 0;
  let filters = { diff: new Set(), status: new Set(), search: '' };
  let state = { answers: {}, bookmarks: [], theme: 'light' };
  /* 随机测试 = 一次新的自测会话：只显示本次会话内的作答，隐藏历史痕迹 */
  let sessionMode = false;
  let sessionAnswered = new Set();
  const API = '';
  let auth = { token: localStorage.getItem('oop-token') || '', user: null };
  try { auth.user = JSON.parse(localStorage.getItem('oop-user') || 'null'); } catch (e) { auth.user = null; }
  let classesData = [];
  let backendOnline = false;

  async function api(path, opts = {}) {
    const headers = Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {});
    if (auth.token) headers.Authorization = 'Bearer ' + auth.token;
    const res = await fetch(API + path, Object.assign({}, opts, { headers }));
    let data = {};
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) throw Object.assign(new Error(data.error || '请求失败'), { status: res.status });
    return data;
  }
  function persistAuth() {
    if (auth.token) localStorage.setItem('oop-token', auth.token); else localStorage.removeItem('oop-token');
    if (auth.user) localStorage.setItem('oop-user', JSON.stringify(auth.user)); else localStorage.removeItem('oop-user');
  }
  function renderUserBox() {
    const box = $('#userBox'); if (!box) return;
    if (!backendOnline && !auth.user) {
      box.innerHTML = '';
      return;
    }
    if (auth.user) {
      const initial = (auth.user.name || '学').slice(0, 1);
      box.innerHTML = `<div class="user-chip" title="${esc(auth.user.name)} · ${esc(auth.user.class)}">
        <span class="user-avatar">${esc(initial)}</span>
        <span><b>${esc(auth.user.name)}</b><small>${esc(auth.user.class)}</small></span>
      </div>
      <button class="icon-btn" id="logoutBtn" title="退出登录" aria-label="退出登录">
        <svg viewBox="0 0 24 24"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/></svg>
      </button>`;
      $('#logoutBtn').onclick = async () => {
        try { await api('/api/logout', { method: 'POST' }); } catch (e) {}
        auth = { token: '', user: null }; persistAuth(); renderUserBox();
        toast('已退出登录'); if (view === 'stats') renderStats();
      };
    } else {
      box.innerHTML = `<button class="btn ghost" id="loginBtn">登录 / 注册</button>`;
      $('#loginBtn').onclick = () => openAuth('login');
    }
  }
  function openAuth(tab = 'login') {
    $('#authModal').hidden = false; $('#authError').textContent = '';
    $$('.auth-tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    $('#loginForm').hidden = tab !== 'login';
    $('#registerForm').hidden = tab !== 'register';
  }
  async function checkBackend() {
    try { const r = await fetch('/api/health'); backendOnline = r.ok; } catch (e) { backendOnline = false; }
    if (backendOnline) initAuth(); else { renderUserBox(); }
  }
  async function initAuth() {
    renderUserBox();
    if (!auth.token) return;
    try {
      const { user } = await api('/api/me');
      auth.user = user; persistAuth(); renderUserBox();
      await syncAnswers();
    } catch (e) {
      auth = { token: '', user: null }; persistAuth(); renderUserBox();
    }
  }
  async function syncAnswers() {
    if (!auth.token) return;
    try {
      const { answers } = await api('/api/answers');
      const remote = Object.fromEntries(answers.map(a => [a.question_id, a]));
      const push = [];
      Object.entries(remote).forEach(([id, a]) => {
        const local = state.answers[id];
        if (!local || a.ts > local.ts) state.answers[id] = { value: a.value, correct: a.correct, ts: a.ts };
      });
      Object.entries(state.answers).forEach(([id, a]) => {
        const r = remote[id];
        if (!r || a.ts > r.ts) push.push({ question_id: id, value: a.value, correct: a.correct });
      });
      for (const item of push) await api('/api/answers', { method: 'POST', body: JSON.stringify(item) });
      save(); updateGlobalStats(); refreshPartBars();
      if (view === 'practice') renderPractice();
    } catch (e) { /* ignore */ }
  }

  /* ---------------- store ---------------- */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE);
      if (raw) state = Object.assign(state, JSON.parse(raw));
    } catch (e) { /* ignore */ }
    document.documentElement.dataset.theme = state.theme || 'light';
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  const answered = id => state.answers[id];
  const isBookmarked = id => state.bookmarks.includes(id);
  /* 当前题目应展示的作答：随机自测会话中，未在本次会话作答的题一律视为未作答 */
  const cardAnswer = id => {
    if (!state.answers[id]) return null;
    if (sessionMode && !sessionAnswered.has(id)) return null;
    return state.answers[id];
  };

  /* ---------------- data ---------------- */
  async function boot() {
    loadState();
    try {
      const res = await fetch('data/questions.json', { cache: 'no-store' });
      DATA = await res.json();
    } catch (e) {
      $('#cardHost').innerHTML = `<div class="empty"><strong>题库加载失败</strong>请通过本地服务器或 GitHub Pages 访问本站（直接双击打开 index.html 时浏览器会阻止读取题库）。<br>例如在目录中运行 <code>python3 -m http.server 8080</code>。</div>`;
      return;
    }
    Q = DATA.questions; BY_ID = Object.fromEntries(Q.map(q => [q.id, q]));
    renderHome();
    bind();
    updateGlobalStats();
    checkBackend();
    loadClasses();
    if (state.lastId && BY_ID[state.lastId]) {
      /* 记住上次位置但不强制跳转 */
    }
  }

  /* ---------------- stats ---------------- */
  function stats() {
    const ids = Object.keys(state.answers);
    const graded = ids.filter(id => BY_ID[id] && !['program', 'reading'].includes(BY_ID[id].type));
    const correct = graded.filter(id => state.answers[id].correct).length;
    const wrong = ids.filter(id => BY_ID[id] && state.answers[id].correct === false).length;
    const done = ids.length;
    const total = Q.length;
    const pct = total ? Math.round(done / total * 100) : 0;
    const acc = graded.length ? Math.round(correct / graded.length * 100) : null;
    const days = new Set(ids.map(id => new Date(state.answers[id].ts).toDateString()));
    let streak = 0;
    const d = new Date();
    while (days.has(d.toDateString())) { streak++; d.setDate(d.getDate() - 1); }
    const byPart = {};
    DATA.parts.forEach(p => {
      const qs = Q.filter(q => q.part === p.id);
      const dn = qs.filter(q => state.answers[q.id]).length;
      byPart[p.id] = { done: dn, total: qs.length, pct: qs.length ? Math.round(dn / qs.length * 100) : 0 };
    });
    return { done, total, pct, acc, correct, graded: graded.length, wrong, streak, byPart };
  }

  function updateGlobalStats() {
    if (!DATA) return;
    const s = stats();
    $('#sideRing').style.setProperty('--p', s.pct);
    $('#sideRing span').textContent = s.pct + '%';
    $('#doneCount').textContent = s.done;
    $('#wrongCount').textContent = s.wrong;
    $('#bookmarkCount').textContent = state.bookmarks.length;
    if ($('#statDone')) {
      $('#statDone').textContent = `${s.done} / ${s.total}`;
      $('#statAcc').textContent = s.acc === null ? '—' : s.acc + '%';
      $('#statStreak').textContent = s.streak;
      $('#statWrong').textContent = s.wrong;
      renderRing('#heroRing', s.pct);
      renderRing('#statsRing', s.pct);
    }
  }
  function renderRing(sel, pct) {
    const el = $(sel); if (!el) return;
    el.style.setProperty('--p', pct);
    const sp = el.querySelector('span'); if (sp) sp.textContent = pct + '%';
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    const grid = $('#partGrid'); if (!grid) return;
    grid.innerHTML = DATA.parts.map((p, i) => `
      <button class="part-card" data-part="${p.id}">
        <div class="pnum">PART ${String(i + 1).padStart(2, '0')}</div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="pbar"><i data-bar="${p.id}"></i></div>
        <div class="pmeta"><span>${p.count} 题</span><span data-pmeta="${p.id}">0%</span></div>
      </button>`).join('');
    $$('.part-card').forEach(c => c.addEventListener('click', () => startPart(c.dataset.part)));
    refreshPartBars();
  }

  function refreshPartBars() {
    const s = stats();
    DATA.parts.forEach(p => {
      const pct = s.byPart[p.id].pct;
      const bar = $(`[data-bar="${p.id}"]`); if (bar) bar.style.width = pct + '%';
      const meta = $(`[data-pmeta="${p.id}"]`); if (meta) meta.textContent = pct + '%';
    });
  }

  /* ---------------- navigation ---------------- */
  function setView(v) {
    if (v !== 'practice' && window.__closeQnav) window.__closeQnav();
    const fabView = document.getElementById('qnavFab');
    if (fabView && v !== 'practice') fabView.style.display = 'none';
    view = v;
    $$('.view').forEach(el => el.hidden = el.id !== 'view-' + v);
    $$('.navlink').forEach(b => b.classList.toggle('is-active', b.dataset.view === v));
    /* 练习子视图（题型/模式）的激活态由 startPart/startMode 管理，此处不要清空 */
    if (v !== 'practice') $$('#sideNav .side-link').forEach(b => b.classList.toggle('is-active', b.dataset.view === v));
    /* 同步单页外壳导航高亮 */
    if (window.SPA && window.SPA.setNav) window.SPA.setNav(v === 'stats' ? 'stats' : 'practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (v === 'stats') renderStats();
    if (v === 'home') { renderHome(); updateGlobalStats(); }
  }

  function isMobileLayout() { return window.innerWidth <= 980; }
  function scrollToCard() {
    if (!isMobileLayout()) return;
    const el = document.querySelector('#cardHost .qcard') || document.querySelector('.practice-main');
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }
  function initQnavSheet() {
    const panel = document.querySelector('.qgrid-panel');
    if (!panel || document.getElementById('qnavFab')) return;
    const fab = document.createElement('button');
    fab.id = 'qnavFab'; fab.className = 'qnav-fab';
    fab.innerHTML = '题目导航 <b id="qnavFabCount">0/0</b>';
    const backdrop = document.createElement('div');
    backdrop.id = 'qnavBackdrop'; backdrop.className = 'qnav-backdrop';
    document.body.append(backdrop, fab);
    const close = () => { panel.classList.remove('open'); backdrop.classList.remove('show'); document.body.classList.remove('qnav-open'); };
    const open = () => { panel.classList.add('open'); backdrop.classList.add('show'); document.body.classList.add('qnav-open'); requestAnimationFrame(() => setTimeout(scrollQGridToCurrent, 30)); };
    window.__closeQnav = close;
    fab.onclick = () => panel.classList.contains('open') ? close() : open();
    backdrop.onclick = close;
    const head = panel.querySelector('.qgrid-head');
    if (head) {
      const btn = document.createElement('button');
      btn.className = 'qnav-close'; btn.textContent = '收起'; btn.onclick = close;
      head.appendChild(btn);
    }
    const actions = document.createElement('div');
    actions.className = 'qnav-actions';
    actions.innerHTML = '<button data-mode="random">随机 20 题</button><button data-mode="wrong">错题本</button><button data-mode="bookmark">我的收藏</button>';
    const legend = panel.querySelector('.qgrid-legend');
    if (legend) legend.after(actions); else panel.appendChild(actions);
    actions.querySelectorAll('button').forEach(b => b.onclick = () => {
      close(); startMode(b.dataset.mode); scrollToCard();
    });
    window.addEventListener('resize', () => { if (!isMobileLayout()) close(); });
  }

  function startPart(part) {
    sessionMode = false;
    $$('.side-link').forEach(b => b.classList.toggle('is-active', b.dataset.part === part));
    filters = { diff: new Set(), status: new Set(), search: '' };
    $('#searchInput').value = '';
    list = Q.filter(q => q.part === part);
    index = Math.max(0, list.findIndex(q => !answered(q.id)));
    if (index < 0) index = 0;
    setView('practice');
    renderPractice();
    scrollToCard();
  }

  function startMode(mode) {
    sessionMode = mode === 'random';
    sessionAnswered = new Set();
    $$('.side-link').forEach(b => b.classList.toggle('is-active', b.dataset.mode === mode));
    filters = { diff: new Set(), status: new Set(), search: '' };
    $('#searchInput').value = '';
    if (mode === 'random') {
      list = [...Q].sort(() => Math.random() - .5).slice(0, 20);
      toast('已生成 20 道随机题目');
    } else if (mode === 'wrong') {
      list = Q.filter(q => answered(q.id) && state.answers[q.id].correct === false);
      if (!list.length) { toast('错题本还是空的，先去练习吧'); return; }
    } else if (mode === 'bookmark') {
      list = Q.filter(q => isBookmarked(q.id));
      if (!list.length) { toast('还没有收藏题目'); return; }
    }
    index = 0; setView('practice'); renderPractice(); scrollToCard();
  }

  /* ---------------- practice list ---------------- */
  function buildList(keepPart = true) {
    const part = list.length ? list[0].part : null;
    let base = keepPart && part ? Q.filter(q => q.part === part) : Q;
    if (filters.search) {
      const s = filters.search.toLowerCase();
      base = base.filter(q => (q.stem + ' ' + (q.options || []).join(' ') + ' ' + q.knowledge).toLowerCase().includes(s));
    }
    if (filters.diff.size) base = base.filter(q => filters.diff.has(String(q.difficulty)));
    if (filters.status.size) {
      base = base.filter(q => {
        const a = cardAnswer(q.id);
        return [...filters.status].some(st =>
          st === 'todo' ? !a : st === 'wrong' ? !!a && a.correct === false : st === 'done' ? !!a : st === 'bookmark' ? isBookmarked(q.id) : true
        );
      });
    }
    return base;
  }

  function applyFilters() {
    const currentId = list[index] && list[index].id;
    const part = list.length ? list[0].part : null;
    let base = part ? Q.filter(q => q.part === part) : Q;
    if (filters.search) {
      const s = filters.search.toLowerCase();
      base = base.filter(q => (q.stem + ' ' + (q.options || []).join(' ') + ' ' + q.knowledge).toLowerCase().includes(s));
    }
    if (filters.diff.size) base = base.filter(q => filters.diff.has(String(q.difficulty)));
    if (filters.status.size) {
      base = base.filter(q => {
        const a = cardAnswer(q.id);
        return [...filters.status].some(st =>
          st === 'todo' ? !a : st === 'wrong' ? !!a && a.correct === false : st === 'done' ? !!a : st === 'bookmark' ? isBookmarked(q.id) : true
        );
      });
    }
    list = base.length ? base : [];
    const pos = currentId ? list.findIndex(q => q.id === currentId) : 0;
    index = pos >= 0 ? pos : 0;
    renderPractice();
    scrollToCard();
  }

  function renderPractice() {
    if (!list.length) {
      $('#cardHost').innerHTML = `<div class="empty"><strong>没有符合条件的题目</strong>试试减少筛选条件，或切换一个题型。</div>`;
      $('#pagerInfo').textContent = '0 / 0';
      $('#crumbs').innerHTML = '练习';
      $('#listProgress').style.width = '0%';
      const fabEmpty = document.getElementById('qnavFab'); if (fabEmpty) fabEmpty.style.display = 'none';
      return;
    }
    const q = list[index];
    const part = DATA.parts.find(p => p.id === q.part);
    $('#crumbs').innerHTML = `<b>${part.name}</b> · 第 ${q.number} 题 · <span>${q.knowledge}</span>`;
    $('#pagerInfo').textContent = `${index + 1} / ${list.length}`;
    $('#listProgress').style.width = ((index + 1) / list.length * 100) + '%';
    state.lastId = q.id; save();
    renderCard(q);
    renderQGrid(q);
    const fab = document.getElementById('qnavFab'); if (fab) fab.style.display = '';
  }

  function scrollQGridToCurrent() {
    const grid = $('#qgrid');
    if (!grid) return;
    const cur = grid.querySelector('.qbtn.cur');
    if (!cur) return;
    const gr = grid.getBoundingClientRect();
    const cr = cur.getBoundingClientRect();
    const view = grid.clientHeight;
    if (!view) return;
    const target = grid.scrollTop + (cr.top - gr.top) - view / 2 + cr.height / 2;
    const max = Math.max(0, grid.scrollHeight - view);
    const y = Math.max(0, Math.min(max, target));
    if (Math.abs(grid.scrollTop - y) > 2) {
      grid.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  function renderQGrid(cur) {
    const grid = $('#qgrid'); if (!grid) return;
    const part = cur.part;
    const qs = Q.filter(q => q.part === part);
    const done = qs.filter(q => cardAnswer(q.id)).length;
    $('#qgridMeta').textContent = `${done}/${qs.length}`;
    const fab = document.getElementById('qnavFab');
    if (fab) { const cnt = fab.querySelector('b'); if (cnt) cnt.textContent = `${done}/${qs.length}`; fab.style.display = ''; }
    grid.innerHTML = qs.map(q => {
      const a = cardAnswer(q.id);
      const cls = ['qbtn'];
      if (a) cls.push(a.correct ? 'ok' : 'bad');
      if (q.id === cur.id) cls.push('cur');
      return `<button class="${cls.join(' ')}" data-qid="${q.id}" title="第 ${q.number} 题">${q.number}</button>`;
    }).join('');
    $$('#qgrid .qbtn').forEach(btn => btn.onclick = () => {
      const qs2 = Q.filter(q => q.part === part);
      const idx = qs2.findIndex(q => q.id === btn.dataset.qid);
      if (idx < 0) return;
      /* 从题目导航跳转即回到常规练习，恢复历史作答显示 */
      sessionMode = false;
      filters = { diff: new Set(), status: new Set(), search: '' };
      $('#searchInput').value = '';
      $$('#filters .chip').forEach(c => c.classList.remove('is-on'));
      list = qs2; index = idx; renderPractice();
      if (window.__closeQnav) window.__closeQnav();
      setTimeout(scrollToCard, 60);
    });
    requestAnimationFrame(scrollQGridToCurrent);
  }

  /* ---------------- question card ---------------- */
  function diffDots(n) {
    return `<span class="diff" title="难度 ${n}/3">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
  }

  function richInline(text) {
    return window.Rich ? Rich.inline(text) : esc(text);
  }
  function richBlock(text) {
    return window.Rich ? Rich.md(text) : esc(text).replace(/\n/g, '<br>');
  }
  function givenHTML(q) {
    if (!q.given || !q.given.length) return '';
    return `<div class="given-wrap">${q.given.map(c => codeBlockHTML(c, '题目代码')).join('')}</div>`;
  }
  function stemHTML(q) {
    var raw = String(q.stem || '').replace(/\{\{blank\}\}/g, ' <span class="blank">?</span> ');
    if (window.Rich) return Rich.md(raw);
    return esc(q.stem).replace(/\{\{blank\}\}/g, '<span class="blank">?</span>').replace(/\n/g, '<br>');
  }

  function renderCard(q) {
    const a = cardAnswer(q.id);
    const part = DATA.parts.find(p => p.id === q.part).name;
    const typeLabel = { choice: '单选题', fill: '填空题', tf: '判断题', program: '程序设计题', reading: '程序阅读题' }[q.type];
    const badgeCls = q.type === 'tf' ? 'tf' : ['program', 'reading'].includes(q.type) ? 'program' : '';
    let body = '';

    if (q.type === 'choice') {
      body = `<div class="options">${q.options.map((o, i) => {
        const L = 'ABCD'[i];
        let cls = 'opt';
        if (a) {
          if (q.answer === L) cls += ' is-correct';
          else if (a.value === L) cls += ' is-wrong';
        }
        return `<button class="${cls}" data-opt="${L}" ${a ? 'disabled' : ''}>
          <span class="letter">${L}</span><span>${esc(o)}</span></button>`;
      }).join('')}</div>`;
    } else if (q.type === 'fill') {
      const pieces = q.stem.split('{{blank}}');
      const vals = a && Array.isArray(a.value) ? a.value : [];
      body = `<div class="fill-row" id="fillRow">${pieces.map((p, i) => `${richInline(p)}${i < pieces.length - 1 ? `<input class="fill-input" data-idx="${i}" placeholder="第 ${i + 1} 空" value="${esc(vals[i] || '')}" ${a ? 'disabled' : ''}>` : ''}`).join('')}</div>
        ${a ? '' : '<div style="margin-top:16px"><button class="btn primary" id="submitFill">提交答案</button></div>'}`;
    } else if (q.type === 'tf') {
      body = `<div class="tf-row">
        <button class="tf-btn ${a ? (q.answer === true ? 'is-correct' : (a.value === true ? 'is-wrong' : '')) : ''}" data-tf="true" ${a ? 'disabled' : ''}>正确<small>TRUE</small></button>
        <button class="tf-btn ${a ? (q.answer === false ? 'is-correct' : (a.value === false ? 'is-wrong' : '')) : ''}" data-tf="false" ${a ? 'disabled' : ''}>错误<small>FALSE</small></button>
      </div>`;
    } else if (q.type === 'reading') {
      const given = (q.given || []).map(c => codeBlockHTML(c, '阅读程序')).join('');
      body = `${given ? `<div class="given-wrap">${given}</div>` : ''}<div class="program-hint">
        <div class="hint-head" id="hintHead">✦ 阅读提示 <span style="margin-left:auto;font-size:11px;color:var(--faint)">点击展开</span></div>
        <div class="hint-body" id="hintBody" hidden>${richBlock(q.hint)}</div>
      </div>
      <div id="solutionHost">${a ? readingSolutionHTML(q) : `<div class="self-mark">
        <p>先阅读程序并写出运行结果，再完成自评以查看参考输出与解析。</p>
        <button class="btn primary sm" data-mark="mastered">我已独立完成</button>
        <button class="btn ghost sm" data-mark="review">标记为待复习</button>
      </div>`}</div>`;
    } else {
      const given = (q.given || []).map(c => codeBlockHTML(c, '题目代码')).join('');
      body = `${given ? `<div class="given-wrap">${given}</div>` : ''}<div class="program-hint">
        <div class="hint-head" id="hintHead">✦ 思路提示 <span style="margin-left:auto;font-size:11px;color:var(--faint)">点击展开</span></div>
        <div class="hint-body" id="hintBody" hidden>${richBlock(q.hint)}</div>
      </div>
      <div id="solutionHost">${a ? solutionHTML(q) : `<div class="self-mark">
        <p>先独立完成本题（编写并运行程序），再完成自评以解锁参考实现与解析。</p>
        <button class="btn primary sm" data-mark="mastered">我已独立完成</button>
        <button class="btn ghost sm" data-mark="review">标记为待复习</button>
      </div>`}</div>`;
    }

    const selfType = ['program', 'reading'].includes(q.type);
    const fb = a ? (selfType
      ? `<span class="feedback ${a.correct ? 'ok' : 'bad'}">${a.correct ? '已标记为掌握' : '已加入待复习'}</span>`
      : `<span class="feedback ${a.correct ? 'ok' : 'bad'}">${a.correct ? '回答正确' : '回答错误'}${q.type === 'choice' ? ' · 正确答案 ' + q.answer : ''}</span>`) : '';

    /* 程序设计题与阅读题的解析已包含在 solutionHTML / readingSolutionHTML 中，避免重复 */
    const explain = a && !['program', 'reading'].includes(q.type) ? explainHTML(q) : '';

    $('#cardHost').innerHTML = `
      <article class="qcard" data-id="${q.id}">
        <div class="qhead">
          <span class="badge ${badgeCls}">${typeLabel}</span>
          <span class="qno">No. ${String(q.number).padStart(2, '0')}</span>
          <span class="knowledge" title="${esc(q.knowledge)}">${richInline(q.knowledge)}</span>
          ${diffDots(q.difficulty)}
          <button class="bookmark-btn ${isBookmarked(q.id) ? 'on' : ''}" id="bookmarkBtn" title="收藏">
            <svg viewBox="0 0 24 24"><path d="M6 4h12v17l-6-4-6 4V4Z"/></svg>
          </button>
        </div>
        ${q.type === 'fill' ? '' : `<div class="stem">${stemHTML(q)}</div>`}
        ${['program', 'reading'].includes(q.type) ? '' : givenHTML(q)}
        ${body}
        <div class="actions-row">
          ${fb}
          ${a || ['program', 'reading'].includes(q.type) ? '' : `<button class="btn ghost sm" disabled title="请先作答本题">作答后查看解析</button>`}
          <span class="spacer"></span>
          ${a ? `<button class="btn ghost sm" id="redoBtn">重做本题</button>` : ''}
        </div>
        <div id="explainHost">${explain}</div>
      </article>`;

    bindCard(q, a);
    if (window.Prism) window.Prism.highlightAllUnder($('#cardHost'));
    if (window.Rich) window.Rich.math($('#cardHost'));
  }

  function bindCard(q, a) {
    $('#bookmarkBtn').onclick = () => {
      if (isBookmarked(q.id)) state.bookmarks = state.bookmarks.filter(x => x !== q.id);
      else state.bookmarks.push(q.id);
      save(); updateGlobalStats();
      $('#bookmarkBtn').classList.toggle('on', isBookmarked(q.id));
      toast(isBookmarked(q.id) ? '已加入收藏' : '已取消收藏');
    };
    const redo = $('#redoBtn');
    if (redo) redo.onclick = () => { delete state.answers[q.id]; save(); updateGlobalStats(); renderCard(q); };
    bindExplain(q);

    if (q.type === 'choice' && !a) {
      $$('.opt', $('#cardHost')).forEach(btn => btn.onclick = () => {
        const pick = btn.dataset.opt;
        record(q, pick, pick === q.answer);
        renderCard(q);
        if (pick === q.answer) { confetti(); autoNext(); }
      });
    }
    if (q.type === 'tf' && !a) {
      $$('.tf-btn', $('#cardHost')).forEach(btn => btn.onclick = () => {
        const val = btn.dataset.tf === 'true';
        record(q, val, val === q.answer);
        renderCard(q);
        if (val === q.answer) { confetti(); autoNext(); }
      });
    }
    if (q.type === 'fill' && !a) {
      const submit = $('#submitFill');
      if (submit) submit.onclick = () => {
        const vals = $$('.fill-input').map(i => i.value);
        const norm = x => (x || '').replace(/\s+/g, '').replace(/[，。；：、,;]/g, '').toLowerCase();
        const match = (v, a) => String(a || '').split('|').some(x => norm(v) === norm(x));
        const ok = vals.every((v, i) => match(v, q.answers[i]));
        record(q, vals, ok);
        renderCard(q);
        if (ok) { confetti(); autoNext(1400); }
      };
    }
    if (q.type === 'program' || q.type === 'reading') {
      const head = $('#hintHead'), bodyEl = $('#hintBody');
      if (head) head.onclick = () => { bodyEl.hidden = !bodyEl.hidden; };
      const rev = $('#revealSolution');
      if (rev) rev.onclick = () => {
        $('#solutionHost').innerHTML = solutionHTML(q);
        const tgl = $('#toggleExplain'); if (tgl) tgl.remove();
        bindSolution(q);
      };
      bindSolution(q);
    }
  }

  function bindSolution(q) {
    $$('.code-block', $('#cardHost')).forEach(block => {
      const copy = block.querySelector('[data-copy]');
      const dl = block.querySelector('[data-download]');
      const codeEl = block.querySelector('code');
      const code = codeEl ? codeEl.textContent : '';
      if (copy) copy.onclick = () => { navigator.clipboard.writeText(code).then(() => toast('代码已复制')); };
      if (dl) dl.onclick = () => download(block.dataset.name || 'code.cpp', code, 'text/plain');
    });
    $$('[data-zoom]', $('#cardHost')).forEach(img => img.onclick = () => {
      const box = $('#imgLightbox');
      if (!box) return;
      box.hidden = false;
      $('#imgLightboxImg').src = img.dataset.zoom || img.src;
      $('#imgLightboxImg').alt = img.alt;
      document.body.style.overflow = 'hidden';
    });
    $$('[data-mark]', $('#cardHost')).forEach(btn => btn.onclick = () => {
      const ok = btn.dataset.mark === 'mastered';
      state.answers[q.id] = { value: ok ? 'mastered' : 'review', correct: ok, ts: Date.now(), self: true };
      sessionAnswered.add(q.id);
      save(); updateGlobalStats(); renderCard(q);
      if (ok) confetti();
    });
  }

  function record(q, value, correct) {
    state.answers[q.id] = { value, correct: !!correct, ts: Date.now() };
    sessionAnswered.add(q.id);
    save(); updateGlobalStats();
    refreshPartBars();
    if (auth.token) {
      api('/api/answers', { method: 'POST', body: JSON.stringify({ question_id: q.id, value, correct: !!correct }) })
        .catch(() => toast('同步失败，已保存在本机'));
    }
  }

  /* 答对后自动进入下一题；答错停留在本页 */
  let nextTimer = null;
  function autoNext(delay = 1100) {
    clearTimeout(nextTimer);
    nextTimer = setTimeout(() => {
      if (index < list.length - 1) {
        index++;
        renderPractice();
        scrollToCard();
      } else {
        toast('本节题目已全部完成');
      }
    }, delay);
  }
  function cancelAutoNext() { clearTimeout(nextTimer); }

  function explainHTML(q) {
    let ans = '';
    if (q.type === 'choice') ans = `<span class="ans-badge">${q.answer}</span>`;
    else if (q.type === 'fill') ans = `<span class="ans-badge">${q.answers.map(a => esc(String(a).split('|').join(' / '))).join(' / ')}</span>`;
    else if (q.type === 'tf') ans = `<span class="ans-badge">${q.answer ? '正确' : '错误'}</span>`;
    return `<div class="explain">
      <div class="explain-head">
        <div class="explain-label"><i class="explain-dot"></i>答案解析</div>
        <em>EXPLANATION</em>
      </div>
      <div class="explain-body">
        ${ans ? `<div class="answer-row"><span class="answer-caption">正确答案</span>${ans}</div>` : ''}
        <div class="explain-item"><h4>考察知识点</h4><div class="rich-text">${richBlock(q.knowledge)}</div></div>
        <div class="explain-item"><h4>答案解析</h4><div class="rich-text">${richBlock(q.explanation)}</div></div>
        ${q.extension ? `<div class="explain-item"><h4>范例拓展</h4><div class="rich-text">${richBlock(q.extension)}</div></div>` : ''}
      </div>
    </div>`;
  }
  function bindExplain(q) { /* 静态内容，无需绑定 */ }

  function codeBlockHTML(c, label) {
    return `<div class="code-block" data-name="${esc(c.name)}">
      <div class="code-head">
        <span class="code-title"><i class="code-dot"></i>${esc(label || '参考代码')}<em>${esc(c.name)}</em></span>
        <span class="code-actions">
          <span class="theme-pick">
            <button class="theme-btn" title="切换代码配色">配色</button>
            <span class="theme-list" hidden>
              <span class="theme-group-label">深色</span>
              <button data-code-theme-set="ocean"><i class="theme-swatch ocean"></i>深海</button>
              <button data-code-theme-set="midnight"><i class="theme-swatch midnight"></i>暗夜</button>
              <button data-code-theme-set="nord"><i class="theme-swatch nord"></i>北境</button>
              <button data-code-theme-set="gruvbox"><i class="theme-swatch gruvbox"></i>复古</button>
              <button data-code-theme-set="tokyo-night"><i class="theme-swatch tokyo-night"></i>东京夜</button>
              <button data-code-theme-set="catppuccin"><i class="theme-swatch catppuccin"></i>摩卡</button>
              <button data-code-theme-set="one-dark"><i class="theme-swatch one-dark"></i>石墨</button>
              <button data-code-theme-set="monokai"><i class="theme-swatch monokai"></i>森语</button>
              <button data-code-theme-set="kanagawa"><i class="theme-swatch kanagawa"></i>神奈川</button>
              <span class="theme-group-label">浅色</span>
              <button data-code-theme-set="light"><i class="theme-swatch light"></i>浅色</button>
              <button data-code-theme-set="paper"><i class="theme-swatch paper"></i>纸张</button>
              <button data-code-theme-set="solarized"><i class="theme-swatch solarized"></i>日光</button>
              <button data-code-theme-set="one-light"><i class="theme-swatch one-light"></i>素雅</button>
              <button data-code-theme-set="xcode"><i class="theme-swatch xcode"></i>Xcode</button>
            </span>
          </span>
          <button data-copy>复制</button><button data-download>下载</button>
        </span>
      </div>
      <pre class="line-numbers"><code class="language-cpp">${esc(c.content)}</code></pre>
    </div>`;
  }

  function solutionHTML(q) {
    const codes = (q.code || []).map(c => codeBlockHTML(c, '参考实现')).join('');
    const shot = q.result ? q.result + (q.result.indexOf('?') < 0 ? '?v=202612167' : '') : '';
    const result = q.result ? `<figure class="result-figure">
        <figcaption><span>运行结果</span><em>PROGRAM OUTPUT</em><b>点击放大</b></figcaption>
        <img src="${shot}" alt="程序运行结果截图" loading="lazy" data-zoom="${shot}">
      </figure>` : '';
    return `<div class="explain solution">
      <div class="explain-head">
        <div class="explain-label"><i class="explain-dot amber"></i>参考实现与解析</div>
        <em>SOLUTION</em>
      </div>
      <div class="explain-body">
        ${codes || '<p class="muted-line">本题为概念分析题，无参考代码。</p>'}
        ${result}
        <div class="explain-item"><h4>考察知识点</h4><div class="rich-text">${richBlock(q.knowledge)}</div></div>
        <div class="explain-item"><h4>答案解析</h4><div class="rich-text">${richBlock(q.explanation)}</div></div>
        ${q.extension ? `<div class="explain-item"><h4>范例拓展</h4><div class="rich-text">${richBlock(q.extension)}</div></div>` : ''}
        <div class="solution-mark">
          <span>完成自评，记录本题学习状态</span>
          <button class="btn primary sm" data-mark="mastered">已掌握</button>
          <button class="btn ghost sm" data-mark="review">加入待复习</button>
        </div>
      </div></div>`;
  }

  function readingSolutionHTML(q) {
    const out = q.output
      ? codeBlockHTML({ name: 'output.txt', content: q.output }, '参考输出')
      : '<p class="muted-line">本题以文字说明为主，请结合解析核对。</p>';
    return `<div class="explain solution">
      <div class="explain-head">
        <div class="explain-label"><i class="explain-dot amber"></i>参考输出与解析</div>
        <em>SOLUTION</em>
      </div>
      <div class="explain-body">
        ${out}
        <div class="explain-item"><h4>考察知识点</h4><div class="rich-text">${richBlock(q.knowledge)}</div></div>
        <div class="explain-item"><h4>答案解析</h4><div class="rich-text">${richBlock(q.explanation)}</div></div>
        ${q.extension ? `<div class="explain-item"><h4>范例拓展</h4><div class="rich-text">${richBlock(q.extension)}</div></div>` : ''}
        <div class="solution-mark">
          <span>完成自评，记录本题学习状态</span>
          <button class="btn primary sm" data-mark="mastered">已掌握</button>
          <button class="btn ghost sm" data-mark="review">加入待复习</button>
        </div>
      </div></div>`;
  }

  /* ---------------- stats view ---------------- */
  function renderStats() {
    const s = stats();
    $('#statsDone').textContent = `${s.done} / ${s.total}`;
    $('#statsAcc').textContent = s.acc === null ? '—' : s.acc + '%';
    $('#statsBookmark').textContent = state.bookmarks.length;
    $('#statsWrong').textContent = s.wrong;
    renderRing('#statsRing', s.pct);
    $('#partBars').innerHTML = DATA.parts.map(p => {
      const b = s.byPart[p.id];
      return `<div class="bar-row"><span>${p.name}</span><div class="bar-track"><i style="width:${b.pct}%"></i></div><span>${b.done}/${b.total}</span></div>`;
    }).join('');
    const diffs = [1, 2, 3];
    $('#diffBars').innerHTML = diffs.map(d => {
      const qs = Q.filter(q => q.difficulty === d);
      const dn = qs.filter(q => answered(q.id)).length;
      const pct = qs.length ? Math.round(dn / qs.length * 100) : 0;
      return `<div class="bar-row"><span>${'★'.repeat(d)}</span><div class="bar-track"><i style="width:${pct}%"></i></div><span>${dn}/${qs.length}</span></div>`;
    }).join('');
    const recent = Object.entries(state.answers).sort((a, b) => b[1].ts - a[1].ts).slice(0, 8);
    $('#recentList').innerHTML = recent.length ? recent.map(([id, a]) => {
      const q = BY_ID[id]; if (!q) return '';
      return `<div class="recent-item"><span class="st ${a.correct ? 'ok' : 'bad'}"></span><span>${esc(q.stem.slice(0, 42))}${q.stem.length > 42 ? '…' : ''}</span><time>${new Date(a.ts).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}</time></div>`;
    }).join('') : '<div class="recent-item">还没有作答记录</div>';
    if (auth.user) loadClassStats(); else $('#classPanel').hidden = true;
  }

  async function loadClasses() {
    try {
      const res = await fetch('data/classes.json');
      const data = await res.json();
      classesData = data.classes || [];
      const sel = $('#registerClass');
      if (sel) sel.innerHTML = '<option value="">请选择班级</option>' + classesData.map(c => `<option value="${esc(c.name)}">${esc(c.name)}（${c.count} 人）</option>`).join('');
      if (auth.user) { const rs = $('#registerClass'); if (rs) rs.value = auth.user.class; }
    } catch (e) { /* ignore */ }
  }

  async function loadClassStats() {
    const panel = $('#classPanel'); if (!panel) return;
    panel.hidden = false;
    try {
      const { classes } = await api('/api/stats/classes');
      const sel = $('#classSelect');
      const cur = sel.value || (auth.user && auth.user.class) || (classes[0] && classes[0].class) || '';
      sel.innerHTML = classes.map(c => `<option value="${esc(c.class)}">${esc(c.class)}（${c.students} 人）</option>`).join('');
      sel.value = cur && classes.some(c => c.class === cur) ? cur : (classes[0] && classes[0].class) || '';
      sel.onchange = () => loadClassDetail(sel.value);
      if (sel.value) await loadClassDetail(sel.value);
    } catch (e) {
      panel.hidden = true;
    }
  }

  async function loadClassDetail(cls) {
    const st = await api('/api/stats/class?class=' + encodeURIComponent(cls));
    $('#classSummary').innerHTML = `
      <div class="cs"><p>班级人数</p><b>${st.students}</b></div>
      <div class="cs"><p>参与人数</p><b>${st.active}</b></div>
      <div class="cs"><p>作答次数</p><b>${st.answers}</b></div>
      <div class="cs"><p>正确率</p><b>${st.accuracy === null ? '—' : st.accuracy + '%'}</b></div>`;
    const rows = (st.questions || []).sort((a, b) => a.qid.localeCompare(b.qid));
    $('#classTable').innerHTML = rows.length ? `<table><thead><tr><th>题目</th><th>作答</th><th>正确</th><th>正确率</th></tr></thead><tbody>${
      rows.map(r => `<tr data-qid="${esc(r.qid)}"><td>${esc(r.qid)}</td><td>${r.attempts}</td><td>${r.correct}</td>
        <td><span class="acc"><span class="acc-bar"><i style="width:${r.accuracy}%"></i></span>${r.accuracy}%</span></td></tr>`).join('')}</tbody></table>`
      : '<div class="recent-item">本班暂无作答数据</div>';
    $$('#classTable tbody tr').forEach(tr => tr.onclick = () => loadQuestionCompare(tr.dataset.qid));
    $('#qCompare').innerHTML = '';
  }

  async function loadQuestionCompare(qid) {
    try {
      const data = await api('/api/stats/question?qid=' + encodeURIComponent(qid));
      $('#qCompare').innerHTML = `<b>${esc(qid)}</b> 跨班级对比：<table><thead><tr><th>班级</th><th>作答</th><th>正确</th><th>正确率</th></tr></thead><tbody>${
        data.classes.map(c => `<tr><td>${esc(c.class)}</td><td>${c.attempts}</td><td>${c.correct}</td><td>${c.accuracy}%</td></tr>`).join('')}</tbody></table>`;
    } catch (e) { $('#qCompare').textContent = '对比数据加载失败'; }
  }

  /* ---------------- export ---------------- */
  const TYPE_CN = { choice: '选择题', fill: '填空题', tf: '判断题', program: '程序设计题', reading: '程序阅读题' };
  const PART_ORDER = ['choice', 'fill', 'tf', 'reading', 'program'];
  function fmtTime(ts) {
    const d = new Date(ts);
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }
  function answerText(q, a) {
    if (!a) return '—';
    if (q.type === 'choice') return String(a.value);
    if (q.type === 'tf') return a.value === true ? '正确' : '错误';
    if (q.type === 'fill') return Array.isArray(a.value) ? a.value.join(' / ') : String(a.value);
    if (q.type === 'program' || q.type === 'reading') return a.value === 'mastered' ? '已掌握' : '待复习';
    return String(a.value);
  }
  function answeredList() {
    return Q.filter(q => state.answers[q.id]).sort((a, b) => {
      const pa = PART_ORDER.indexOf(a.part), pb = PART_ORDER.indexOf(b.part);
      return pa === pb ? a.number - b.number : pa - pb;
    });
  }

  function exportData(fmt) {
    const s = stats();
    const stamp = new Date().toISOString().slice(0, 10);
    const list = answeredList();

    if (fmt === 'json') {
      download(`oop-answers-${stamp}.json`, JSON.stringify({ exportedAt: new Date().toISOString(), stats: s, answers: state.answers, bookmarks: state.bookmarks }, null, 2), 'application/json');
    } else if (fmt === 'csv') {
      const rows = [['题目ID', '题号', '题型', '知识点', '作答', '结果', '时间']];
      list.forEach(q => {
        const a = state.answers[q.id];
        rows.push([
          q.id,
          q.number,
          TYPE_CN[q.type] || q.type,
          q.knowledge,
          answerText(q, a),
          a.correct ? '✅ 正确' : '❌ 错误',
          fmtTime(a.ts)
        ]);
      });
      const csv = '\ufeff' + rows.map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\r\n');
      download(`oop-answers-${stamp}.csv`, csv, 'text/csv');
    } else {
      const lines = [];
      lines.push('# 面向对象程序设计 · 学习记录', '');
      lines.push(`> 导出时间：${fmtTime(Date.now())}`, '');
      lines.push('## 学习概览', '');
      lines.push('| 指标 | 数值 |', '| --- | --- |');
      lines.push(`| 已完成 | ${s.done} / ${s.total}（${s.pct}%） |`);
      lines.push(`| 正确率 | ${s.acc === null ? '—' : s.acc + '%'}（${s.graded} 题已判分） |`);
      lines.push(`| 错题 | ${s.wrong} |`);
      lines.push(`| 收藏 | ${state.bookmarks.length} |`);
      lines.push(`| 连续学习 | ${s.streak} 天 |`, '');

      lines.push('## 分题型统计', '');
      lines.push('| 题型 | 完成 | 正确 | 错误 | 正确率 |', '| --- | --- | --- | --- | --- |');
      PART_ORDER.forEach(part => {
        const partQs = Q.filter(q => q.part === part);
        const doneQs = partQs.filter(q => state.answers[q.id]);
        const ok = doneQs.filter(q => state.answers[q.id].correct).length;
        const bad = doneQs.length - ok;
        const acc = doneQs.length ? Math.round(ok / doneQs.length * 100) + '%' : '—';
        lines.push(`| ${TYPE_CN[part]} | ${doneQs.length} / ${partQs.length} | ${ok} | ${bad} | ${acc} |`);
      });
      lines.push('');

      lines.push('## 答题明细', '');
      PART_ORDER.forEach(part => {
        const partList = list.filter(q => q.part === part);
        if (!partList.length) return;
        lines.push(`### ${TYPE_CN[part]}`, '');
        if (part === 'program' || part === 'reading') {
          lines.push('| 题号 | 知识点 | 自评 | 状态 | 时间 |', '| --- | --- | --- | --- | --- |');
          partList.forEach(q => {
            const a = state.answers[q.id];
            lines.push(`| ${q.number} | ${mdCell(q.knowledge)} | ${a.value === 'mastered' ? '已掌握' : '待复习'} | **${a.correct ? '✅ 已掌握' : '❌ 待复习'}** | ${fmtTime(a.ts)} |`);
          });
        } else {
          lines.push('| 题号 | 知识点 | 作答 | 结果 | 时间 |', '| --- | --- | --- | --- | --- |');
          partList.forEach(q => {
            const a = state.answers[q.id];
            lines.push(`| ${q.number} | ${mdCell(q.knowledge)} | ${mdCell(answerText(q, a))} | **${a.correct ? '✅ 正确' : '❌ 错误'}** | ${fmtTime(a.ts)} |`);
          });
        }
        lines.push('');
      });
      if (!list.length) lines.push('_暂无作答记录_', '');
      lines.push('---', '', '✅ 正确 · ❌ 错误（程序题与程序阅读题为自评状态）');
      download(`oop-report-${stamp}.md`, lines.join('\n'), 'text/markdown');
    }
    toast('已导出学习记录');
  }
  function mdCell(v) { return String(v == null ? '' : v).replace(/\|/g, '\\|').replace(/\n/g, ' '); }

  function download(name, content, type) {
    const blob = new Blob([content], { type: type + ';charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ---------------- toast & confetti ---------------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
  }
  function confetti() {
    const cv = $('#confetti'), ctx = cv.getContext('2d');
    cv.width = innerWidth; cv.height = innerHeight;
    const colors = ['#155eef', '#0ea5e9', '#f59e0b', '#10b981', '#8b5cf6'];
    const ps = Array.from({ length: 90 }, () => ({
      x: innerWidth / 2 + (Math.random() - .5) * 260,
      y: innerHeight * .38 + (Math.random() - .5) * 80,
      vx: (Math.random() - .5) * 9, vy: Math.random() * -9 - 3,
      r: Math.random() * 5 + 2, c: colors[Math.floor(Math.random() * colors.length)], a: 1
    }));
    let t0 = performance.now();
    (function frame(t) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += .28; p.vx *= .99; p.a -= .012;
        ctx.globalAlpha = Math.max(p.a, 0); ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (t - t0 < 1400) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, cv.width, cv.height);
    })(t0);
  }

  /* ---------------- bindings ---------------- */
  function bind() {
    $$('.navlink').forEach(b => b.onclick = () => setView(b.dataset.view));
    $$('#sideNav .side-link').forEach(b => b.onclick = () => {
      if (b.dataset.view) setView(b.dataset.view);
      else if (b.dataset.part) startPart(b.dataset.part);
      else if (b.dataset.mode) startMode(b.dataset.mode);
    });
    $$('[data-mode]').forEach(b => b.addEventListener('click', () => startMode(b.dataset.mode)));
    const brandEl = $('#brand');
    if (brandEl) brandEl.onclick = e => { e.preventDefault(); location.href = 'index.html'; };
    $('#startBtn').onclick = () => startPart('choice');
    $('#prevBtn').onclick = () => { cancelAutoNext(); if (index > 0) { index--; renderPractice(); scrollToCard(); } };
    $('#nextBtn').onclick = () => { cancelAutoNext(); if (index < list.length - 1) { index++; renderPractice(); scrollToCard(); } else toast('已经是最后一题'); };
    $('#filterBtn').onclick = () => { $('#filters').hidden = !$('#filters').hidden; };
    $$('#filters .chip').forEach(ch => ch.onclick = () => {
      const key = ch.dataset.diff ? 'diff' : 'status';
      const val = ch.dataset.diff || ch.dataset.status;
      if (filters[key].has(val)) filters[key].delete(val); else filters[key].add(val);
      ch.classList.toggle('is-on');
      applyFilters();
    });
    let sTimer;
    $('#searchInput').oninput = e => {
      clearTimeout(sTimer);
      sTimer = setTimeout(() => { filters.search = e.target.value.trim(); applyFilters(); }, 200);
    };
    $$('.auth-tabs button').forEach(b => b.onclick = () => openAuth(b.dataset.tab));
    $('#loginForm').onsubmit = async e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        const data = await api('/api/login', { method: 'POST', body: JSON.stringify({
          student_id: fd.get('student_id'), password: fd.get('password') }) });
        auth.token = data.token; auth.user = data.user; persistAuth(); renderUserBox();
        $('#authModal').hidden = true; toast('登录成功'); await syncAnswers();
        if (view === 'stats') renderStats();
      } catch (err) { $('#authError').textContent = err.message; }
    };
    $('#registerForm').onsubmit = async e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        const data = await api('/api/register', { method: 'POST', body: JSON.stringify({
          name: fd.get('name'), student_id: fd.get('student_id'), phone: fd.get('phone'),
          class: fd.get('class'), password: fd.get('password') }) });
        auth.token = data.token; auth.user = data.user; persistAuth(); renderUserBox();
        $('#authModal').hidden = true; toast('注册成功，已自动登录'); await syncAnswers();
      } catch (err) { $('#authError').textContent = err.message; }
    };
    $('#authModal').addEventListener('click', e => { if (e.target.id === 'authModal') e.currentTarget.hidden = true; });
    const exportBtn = $('#exportBtn');
    if (exportBtn) exportBtn.onclick = () => { $('#exportModal').hidden = false; };
    $('#closeExport').onclick = () => { $('#exportModal').hidden = true; };
    $$('.export-opt').forEach(b => b.onclick = () => { exportData(b.dataset.format); $('#exportModal').hidden = true; });
    $('#exportModal').addEventListener('click', e => { if (e.target.id === 'exportModal') e.currentTarget.hidden = true; });
    document.addEventListener('keydown', e => {
      if (view !== 'practice' || !list.length) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const q = list[index];
      if (q.type === 'choice' && !cardAnswer(q.id)) {
        const i = 'ABCD'.indexOf(e.key.toUpperCase());
        if (i >= 0 && q.options[i]) {
          const pick = 'ABCD'[i];
          record(q, pick, pick === q.answer); renderCard(q);
          if (pick === q.answer) { confetti(); autoNext(); }
        }
      }
      if (['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','Enter'].includes(e.key)) e.preventDefault();
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'Enter') {
        cancelAutoNext();
        if (index < list.length - 1) { index++; renderPractice(); }
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { cancelAutoNext(); if (index > 0) { index--; renderPractice(); } }
      if (e.key.toLowerCase() === 'f') $('#bookmarkBtn') && $('#bookmarkBtn').click();
    });

    const lb = $('#imgLightbox');
    if (lb) {
      const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; };
      $('#imgLightboxClose').onclick = closeLb;
      lb.onclick = e => { if (e.target === lb) closeLb(); };
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });
    }

    /* 题目导航高度与题卡列同步，底部对齐且不压缩中间模块 */
    var mainEl = $('.practice-main'), panelEl = $('.qgrid-panel');
    if (mainEl && panelEl && 'ResizeObserver' in window) {
      var syncPanel = function () {
        if (innerWidth < 981) { panelEl.style.height = ''; return; }
        var h = Math.max(420, Math.round(mainEl.getBoundingClientRect().height));
        panelEl.style.height = h + 'px';
      };
      var ro = new ResizeObserver(syncPanel);
      ro.observe(mainEl);
      window.addEventListener('resize', syncPanel);
      syncPanel();
    }

    initQnavSheet();

    /* 供单页外壳路由调用 */
    window.__startPart = part => { if (['choice', 'fill', 'tf', 'program', 'reading'].includes(part)) startPart(part); };
    window.__showStats = () => setView('stats');
    window.__showPracticeHome = () => setView('home');
    /* 数据就绪后重新应用当前路由（防止首屏 hash 早于模块初始化） */
    if (window.SPA && window.SPA.apply) window.SPA.apply();
  }

  boot();

  /* 数据加载后重放当前 hash 路由，避免直接打开 #practice/xxx 时早于数据就绪 */
  window.addEventListener('load', () => {
    setTimeout(() => { if (window.SPA && window.SPA.apply) window.SPA.apply(); }, 300);
  });
})();
