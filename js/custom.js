// ===================================
// fishmo.top 1:1 复刻 - 交互脚本
// ===================================

// 标记 JS 已就绪（CSS 据此启用入场动画，避免脚本加载失败导致整页空白）
document.documentElement.classList.add('js-ready');

document.addEventListener('DOMContentLoaded', function () {
  console.log('%c 写点东西，留给时间 ', 'background: linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%); color: #020617; font-size: 16px; padding: 8px 16px; border-radius: 8px; font-weight: 600;');
});

// ===================================
// 全屏固定背景层（对应 fishmo: div.fixed.inset-0.-z-10）
// ===================================
document.addEventListener('DOMContentLoaded', function () {
  if (document.getElementById('bg-layer')) return;
  const bg = document.createElement('div');
  bg.id = 'bg-layer';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML =
    '<img src="/img/background.svg" alt="">' +
    '<div class="bg-dim"></div>' +
    '<div class="bg-glow"></div>' +
    '<div class="bg-fade"></div>';
  document.body.appendChild(bg);
});

// ===================================
// 导航副标题注入（对应 fishmo header 的副标题）
// Butterfly 已自带 logo(.site-icon) + 站点名(.site-name)，只需补副标题
// ===================================
document.addEventListener('DOMContentLoaded', function () {
  const menus = document.querySelector('#nav #menus');
  if (!menus) return;
  if (menus.querySelector('.nav-subtitle')) return;

  const sub = document.createElement('span');
  sub.className = 'nav-subtitle';
  sub.textContent = '写点东西，留给时间';
  // 插到 menus_items 之前
  const menusItems = menus.querySelector('.menus_items');
  if (menusItems) {
    menus.insertBefore(sub, menusItems);
  } else {
    menus.insertBefore(sub, menus.firstChild);
  }
});

// ===================================
// 首页 Hero 个人卡 + 区块标题（对应 fishmo 首页）
// ===================================
document.addEventListener('DOMContentLoaded', function () {
  const recentPosts = document.getElementById('recent-posts');
  if (!recentPosts) return;
  if (document.getElementById('hero-card')) return;

  const postCount = document.querySelectorAll('#recent-posts .recent-post-item').length;

  const hero = document.createElement('section');
  hero.id = 'hero-card';
  hero.className = 'hero-card';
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

  // 区块标题（Latest 最新文章 + 右侧 全部文章→ 与计数）
  const sectionHead = document.createElement('div');
  sectionHead.className = 'section-head';
  sectionHead.innerHTML =
    '<div><p class="section-eyebrow">Latest</p><h2 class="section-title">最新文章</h2></div>' +
    '<div class="section-right">' +
    '  <a class="section-more" href="/archives/">全部文章 →</a>' +
    '  <span class="section-count">' + postCount + ' 篇</span>' +
    '</div>';
  recentPosts.parentNode.insertBefore(sectionHead, recentPosts);
});

// ===================================
// 文章详情页：阅读进度条 + 返回按钮（对应 fishmo）
// ===================================
document.addEventListener('DOMContentLoaded', function () {
  // 判断是否文章详情页（有 post-meta 且路径含年份）
  const isPost = document.querySelector('#post') && /\/\d{4}\//.test(window.location.pathname);
  if (!isPost) return;

  // 阅读进度条
  if (!document.getElementById('read-progress')) {
    const bar = document.createElement('div');
    bar.id = 'read-progress';
    bar.innerHTML = '<div id="read-progress-fill"></div>';
    document.body.appendChild(bar);
  }

  // 返回首页按钮（插入到文章标题前）
  const title = document.querySelector('#post > #article-container > h1:first-child');
  if (title && !document.getElementById('back-home')) {
    const back = document.createElement('div');
    back.id = 'back-home';
    back.className = 'back-home';
    back.innerHTML = '<a href="/"><span>←</span><span>返回首页</span></a>';
    title.parentNode.insertBefore(back, title);
  }
});

// 阅读进度条更新
window.addEventListener('scroll', function () {
  const fill = document.getElementById('read-progress-fill');
  if (!fill) return;
  const doc = document.documentElement;
  const scrollable = doc.scrollHeight - doc.clientHeight;
  const progress = scrollable > 0 ? (doc.scrollTop / scrollable) * 100 : 0;
  fill.style.width = progress + '%';
}, { passive: true });

// ===================================
// 关于页封面卡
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
// 留言板占位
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
    '<p style="margin:12px 0 0;color:var(--text-30);font-size:12px;">静态站演示，暂未接入后端留言功能。</p>';
  container.parentNode.insertBefore(gb, container);
});

// ===================================
// 文章卡片逐卡入场动画（animate-rise + 70ms 延迟）
// ===================================
document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('#recent-posts .recent-post-item');
  if (!cards.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cards.forEach(function (c) { c.classList.add('is-visible'); });
    return;
  }

  const observer = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const card = entry.target;
        const index = Array.prototype.indexOf.call(cards, card);
        card.style.transitionDelay = Math.min(index, 8) * 70 + 'ms';
        card.classList.add('is-visible');
        obs.unobserve(card);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  cards.forEach(function (card) { observer.observe(card); });
});

// ===================================
// 复制代码附加来源信息
// ===================================
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.highlight').forEach(function (block) {
    block.addEventListener('copy', function (e) {
      const selection = document.getSelection().toString();
      const copyright = '\n\n/* 转载自: ' + window.location.href + ' */';
      e.clipboardData.setData('text/plain', selection + copyright);
      e.preventDefault();
    });
  });
});
