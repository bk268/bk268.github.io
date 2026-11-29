// ===================================
// 深色玻璃拟态风格 - 交互脚本
// ===================================

// 标记 JS 已就绪（CSS 据此启用入场动画，避免脚本加载失败导致整页空白）
document.documentElement.classList.add('js-ready');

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

  // 动态统计文章总数
  const postCount = document.querySelectorAll('#recent-posts .recent-post-item').length;

  const hero = document.createElement('section');
  hero.id = 'hero-card';
  hero.className = 'hero-card animate-rise';
  hero.setAttribute('aria-label', '个人介绍');
  hero.innerHTML =
    '<div class="hero-glow hero-glow-sky" aria-hidden="true"></div>' +
    '<div class="hero-glow hero-glow-fuchsia" aria-hidden="true"></div>' +
    '<div class="hero-inner">' +
    '  <img class="hero-avatar" src="/img/avatar.svg" alt="头像" loading="lazy">' +
    '  <div class="hero-body">' +
    '    <p class="hero-eyebrow">Personal Blog</p>' +
    '    <h1 class="hero-title">kmrx-blog</h1>' +
    '    <p class="hero-subtitle">分享技术，记录生活</p>' +
    '    <p class="hero-desc">个人技术博客，记录学习与生活日常。</p>' +
    '  </div>' +
    '</div>' +
    '<div class="hero-actions">' +
    '  <span class="hero-badge"><span class="hero-dot" aria-hidden="true"></span>共 ' + postCount + ' 篇文章</span>' +
    '  <a class="hero-btn" href="/about/"><span>关于我</span><span class="hero-btn-arrow" aria-hidden="true">→</span></a>' +
    '</div>';

  recentPosts.parentNode.insertBefore(hero, recentPosts);

  // 在文章列表上方注入 "Latest 最新文章" 区块标题
  const sectionHead = document.createElement('div');
  sectionHead.className = 'section-head';
  sectionHead.innerHTML =
    '<div><p class="section-eyebrow">Latest</p><h2 class="section-title">最新文章</h2></div>' +
    '<a class="section-more" href="/archives/">全部文章 →</a>';
  recentPosts.parentNode.insertBefore(sectionHead, recentPosts);
});

// ===================================
// 关于页封面卡（参照 fishmo.top 关于页）
// ===================================
document.addEventListener('DOMContentLoaded', function () {
  if (window.location.pathname.indexOf('/about/') !== 0) return;

  const container = document.querySelector('.page #article-container, #article-container');
  if (!container) return;
  if (document.getElementById('about-cover')) return;

  const cover = document.createElement('div');
  cover.id = 'about-cover';
  cover.className = 'about-cover';
  cover.innerHTML =
    '<div class="about-cover-img"><img src="/img/banner.svg" alt="封面"></div>' +
    '<img class="about-avatar" src="/img/avatar.svg" alt="头像">' +
    '<div class="about-body">' +
    '  <h1 class="about-name">你好，我是 bk268</h1>' +
    '  <p class="about-eyebrow">Personal Blog · Hexo</p>' +
    '</div>';

  container.parentNode.insertBefore(cover, container);
});

// ===================================
// 留言板占位（参照 fishmo.top 留言板结构）
// ===================================
document.addEventListener('DOMContentLoaded', function () {
  if (window.location.pathname.indexOf('/link/') !== 0) return;

  const container = document.querySelector('.page #article-container, #article-container');
  if (!container) return;
  if (document.getElementById('guestbook-placeholder')) return;

  const gb = document.createElement('div');
  gb.id = 'guestbook-placeholder';
  gb.className = 'guestbook-placeholder';
  gb.innerHTML =
    '<p style="margin:0 0 8px;font-size:15px;color:var(--text);">Guestbook · 留言板</p>' +
    '<p style="margin:0;">登录后即可留言，随时可以删除自己的留言或回复。</p>' +
    '<p style="margin:12px 0 0;color:var(--text-faint);font-size:12px;">静态站演示，暂未接入后端留言功能。</p>';

  container.parentNode.insertBefore(gb, container);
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
