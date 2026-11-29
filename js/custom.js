// ===================================
// 深色玻璃拟态风格 - 交互脚本
// ===================================

document.addEventListener('DOMContentLoaded', function () {
  // 控制台欢迎信息
  console.log(
    '%c 写点东西，留给时间 ',
    'background: linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%); color: #020617; font-size: 16px; padding: 8px 16px; border-radius: 8px; font-weight: 600;'
  );
  console.log('%c 用 Hexo + Butterfly 搭建 ', 'color: #77d4ff; font-size: 12px;');
});

// ===================================
// 首页 Hero 个人卡（参照 fishmo.top 的首页顶部卡）
// ===================================
document.addEventListener('DOMContentLoaded', function () {
  // 仅首页存在 #recent-posts，用它判断即可
  const recentPosts = document.getElementById('recent-posts');
  if (!recentPosts) return;

  // 若已注入过则跳过
  if (document.getElementById('hero-card')) return;

  const hero = document.createElement('section');
  hero.id = 'hero-card';
  hero.className = 'hero-card animate-rise';
  hero.setAttribute('aria-label', '个人介绍');
  hero.innerHTML =
    '<div class="hero-glow hero-glow-sky" aria-hidden="true"></div>' +
    '<div class="hero-glow hero-glow-fuchsia" aria-hidden="true"></div>' +
    '<div class="hero-inner">' +
    '  <img class="hero-avatar" src="/img/avatar.jpg" alt="头像" loading="lazy">' +
    '  <div class="hero-body">' +
    '    <p class="hero-eyebrow">Personal Blog</p>' +
    '    <h1 class="hero-title">kmrx-blog</h1>' +
    '    <p class="hero-subtitle">分享技术，记录生活</p>' +
    '    <p class="hero-desc">个人技术博客，记录学习与生活日常。</p>' +
    '  </div>' +
    '</div>' +
    '<div class="hero-actions">' +
    '  <span class="hero-badge"><span class="hero-dot" aria-hidden="true"></span>共 2 篇文章</span>' +
    '  <a class="hero-btn" href="/about/"><span>关于我</span><span class="hero-btn-arrow" aria-hidden="true">→</span></a>' +
    '</div>';

  recentPosts.parentNode.insertBefore(hero, recentPosts);
});

// ===================================
// 文章卡片逐卡入场动画（对应 animate-rise）
// ===================================
document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('#recent-posts .recent-post-item');

  if (!cards.length) return;

  // 尊重减少动效偏好
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cards.forEach((c) => c.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const index = Array.prototype.indexOf.call(cards, card);
          // 逐卡 70ms 延迟，最多 8 档（与 fishmo 一致）
          card.style.transitionDelay = Math.min(index, 8) * 70 + 'ms';
          card.classList.add('is-visible');
          obs.unobserve(card);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  cards.forEach((card) => observer.observe(card));
});

// ===================================
// 导航栏滚动隐藏/显示
// ===================================
let lastScrollTop = 0;
const nav = document.getElementById('nav');

window.addEventListener(
  'scroll',
  function () {
    if (!nav) return;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 140) {
      nav.style.transform = 'translateY(-110%)';
    } else {
      nav.style.transform = 'translateY(0)';
    }
    lastScrollTop = scrollTop;
  },
  { passive: true }
);

// ===================================
// 复制代码附加来源信息
// ===================================
document.addEventListener('DOMContentLoaded', function () {
  const codeBlocks = document.querySelectorAll('.highlight');

  codeBlocks.forEach((block) => {
    block.addEventListener('copy', function (e) {
      const selection = document.getSelection().toString();
      const copyright = '\n\n/* 转载自: ' + window.location.href + ' */';
      e.clipboardData.setData('text/plain', selection + copyright);
      e.preventDefault();
    });
  });
});
