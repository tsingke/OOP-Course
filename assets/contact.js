/* 联系我们：主题、表单邮件与复制邮箱 */
(function () {
  'use strict';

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

  var MESSAGES_ENDPOINT = (window.OOP_MESSAGES_ENDPOINT || '').trim();
  var submitBtn = form.querySelector('button[type="submit"]');
  if (MESSAGES_ENDPOINT && submitBtn) submitBtn.textContent = '提交留言';

  form.addEventListener('submit', async function (e) {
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

    if (MESSAGES_ENDPOINT) {
      var label = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = '正在提交…'; }
      try {
        var res = await fetch(MESSAGES_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: type, name: name, sid: sid, contact: contact, content: content, page: location.href })
        });
        if (!res.ok) throw new Error('submit failed');
        toast('留言已提交，教师将在后台统一查看');
        form.reset();
      } catch (err) {
        errorEl.textContent = '提交失败，请稍后重试，或直接发送邮件至 tsingke@sdnu.edu.cn。';
        errorEl.hidden = false;
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = label || '提交留言'; }
      }
      return;
    }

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
        var nameInput = form.querySelector('input[name="name"]');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 320);
    }
  }
  function focusForm(type, e) {
    if (e && e.preventDefault) e.preventDefault();
    var card = document.querySelector('.form-card');
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    selectType(type, true);
    if (card) {
      card.classList.remove('flash');
      void card.offsetWidth;
      card.classList.add('flash');
      setTimeout(function () { card.classList.remove('flash'); }, 1400);
    }
  }
  var coop = document.getElementById('toCoop');
  if (coop) coop.addEventListener('click', function (e) { focusForm('咨询合作', e); });
  var corr = document.getElementById('toCorrection');
  if (corr) corr.addEventListener('click', function (e) { focusForm('勘误建议', e); });
  var plat = document.getElementById('toPlatform');
  if (plat) plat.addEventListener('click', function (e) { focusForm('平台建议', e); });
})();
