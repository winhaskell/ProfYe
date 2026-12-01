document.addEventListener('DOMContentLoaded', function () {
  // 1. 移动端菜单切换
  var menuBtn = document.getElementById('menuBtn');
  var navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  // 2. 一键复制导师电子邮箱
  var copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = 'yening@njupt.edu.cn';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyBtn.textContent = '✅ 已复制邮箱';
          setTimeout(function () {
            copyBtn.textContent = '📋 复制联系邮箱';
          }, 2200);
        });
      } else {
        prompt('请复制叶宁教授电子邮箱：', email);
      }
    });
  }
});
