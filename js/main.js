// main.js — 全屏翻页导航 + 入场动画控制
(function() {
  'use strict';

  const app = document.getElementById('app');
  const sections = document.querySelectorAll('.section');
  const navDots = document.getElementById('nav-dots');
  let currentIndex = 0;
  let isScrolling = false;

  // 创建导航点
  function initNavDots() {
    sections.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'nav-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `跳转到第${i + 1}屏`);
      dot.dataset.index = i;
      dot.addEventListener('click', () => goTo(i));
      navDots.appendChild(dot);
    });
  }

  // 跳转到指定屏
  function goTo(index) {
    if (index < 0 || index >= sections.length || isScrolling) return;
    isScrolling = true;
    currentIndex = index;
    sections[index].scrollIntoView({ behavior: 'smooth' });
    updateDots();
    triggerEntryAnimations(index);
    setTimeout(() => { isScrolling = false; }, 600);
  }

  // 更新导航点状态
  function updateDots() {
    document.querySelectorAll('.nav-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  // 触发入场动画
  function triggerEntryAnimations(index) {
    const section = sections[index];
    if (!section) return;
    const animEls = section.querySelectorAll('.fade-in-up');
    animEls.forEach(el => el.classList.add('visible'));

    // 数据看板特殊处理：触发图表渲染
    if (index === 1 && typeof renderCharts === 'function') {
      renderCharts();
    }
    // 3D展区特殊处理：Three.js 初始化
    if (index === 3 && typeof initThreeViewer === 'function') {
      initThreeViewer();
    }
  }

  // 监听滚动位置，更新当前屏
  function onScroll() {
    let closest = 0;
    let minDist = Infinity;
    const center = window.innerHeight / 2;
    sections.forEach((sec, i) => {
      const rect = sec.getBoundingClientRect();
      const dist = Math.abs(rect.top + rect.height / 2 - center);
      if (dist < minDist) { minDist = dist; closest = i; }
    });
    if (closest !== currentIndex) {
      currentIndex = closest;
      updateDots();
      triggerEntryAnimations(currentIndex);
    }
  }

  // 初始化第一屏动画
  function initFirstScreen() {
    setTimeout(() => triggerEntryAnimations(0), 200);
  }

  // 键盘支持（演示时用）
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') goTo(currentIndex + 1);
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') goTo(currentIndex - 1);
  });

  // 启动
  initNavDots();
  app.addEventListener('scroll', onScroll);
  window.addEventListener('load', initFirstScreen);
  window.goTo = goTo;

  // 修复：如果某些屏在加载后已经是可见的
  setTimeout(onScroll, 300);
})();
