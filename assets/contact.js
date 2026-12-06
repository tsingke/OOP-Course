/* 联系我们：主题、表单邮件与复制邮箱 */
(function () {
  'use strict';

  var key = 'oop-landing-theme';
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem(key); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', saved || (prefersDark ? 'dark' : 'light'));
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem(key, next); } catch (e) {}
  });

  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  var copyBtn = document.getElementById('copyEmail');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var email = 'tsingke@sdnu.edu.cn';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(function () {
        copyBtn.textContent = '已复制';
        setTimeout(function () { copyBtn.textContent = '复制邮箱'; }, 1600);
        toast('邮箱已复制：' + email);
      }).catch(function () { toast('请手动复制：' + email); });
    } else {
      toast('邮箱：' + email);
    }
  });

  var form = document.getElementById('contactForm');
  var errorEl = document.getElementById('cfError');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errorEl.hidden = true;
    var data = new FormData(form);
    var name = (data.get('name') || '').trim();
    var content = (data.get('content') || '').trim();
    var type = data.get('type') || '课程咨询';
    var sid = (data.get('sid') || '').trim();
    var contact = (data.get('contact') || '').trim();

    if (!name) { errorEl.textContent = '请填写你的姓名。'; errorEl.hidden = false; return; }
    if (content.length < 5) { errorEl.textContent = '请填写不少于 5 个字的信息内容。'; errorEl.hidden = false; return; }

    var subject = '【课程反馈】' + type + ' · ' + name;
    var body = [
      '反馈类型：' + type,
      '姓名：' + name,
      '学号：' + (sid || '未填写'),
      '联系方式：' + (contact || '未填写'),
      '提交页面：' + location.pathname + location.search,
      '',
      content
    ].join('\n');

    var mailto = 'mailto:tsingke@sdnu.edu.cn?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    window.location.href = mailto;
    toast('已打开邮件客户端，请确认发送');
  });
})();

/* 子菜单入口：预选反馈类型 */
(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  function selectType(val, focus) {
    var sel = form.querySelector('select[name="type"]');
    if (sel) sel.value = val;
    if (focus) {
      setTimeout(function () {
        var ta = form.querySelector('textarea[name="content"]');
        if (ta) ta.focus({ preventScroll: true });
      }, 320);
    }
  }
  var coop = document.getElementById('toCoop');
  if (coop) coop.addEventListener('click', function () { selectType('课程咨询', true); });
  var corr = document.getElementById('toCorrection');
  if (corr) corr.addEventListener('click', function () { selectType('习题勘误', true); });
  var plat = document.getElementById('toPlatform');
  if (plat) plat.addEventListener('click', function () { selectType('平台建议', true); });
})();
