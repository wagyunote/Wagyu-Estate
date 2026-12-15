(function () {
  var nav = document.getElementById('nav');
  var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Static hosting has no form backend: compose the inquiry as an email
  // in the visitor's own mail app instead of silently dropping it.
  var form = document.getElementById('inquiryForm');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var d = new FormData(form);
      var lang = document.documentElement.lang.indexOf('en') === 0 ? 'en' : 'zh';
      var labels = lang === 'en'
        ? { name: 'Name', company: 'Company', email: 'Email', interest: 'Interested in', message: 'Message',
            subject: 'Wagyu Estate inquiry', status: 'Your mail app should open with the inquiry ready to send. If it does not, please email us directly.' }
        : { name: '姓名', company: '公司', email: 'Email', interest: '詢問項目', message: '訊息',
            subject: '和牛莊園詢價', status: '已為你開啟郵件程式，內容填好後按下寄出即可。若沒有開啟，請直接寄信給我們。' };
      var lines = [
        labels.name + ': ' + (d.get('name') || ''),
        labels.company + ': ' + (d.get('company') || ''),
        labels.email + ': ' + (d.get('email') || ''),
        labels.interest + ': ' + (d.get('interest') || ''),
        '',
        labels.message + ':',
        d.get('message') || ''
      ];
      var to = form.getAttribute('data-email');
      window.location.href = 'mailto:' + to +
        '?subject=' + encodeURIComponent(labels.subject + ' — ' + (d.get('name') || '')) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      var status = document.getElementById('formStatus');
      if (status) status.textContent = labels.status;
    });
  }
})();
