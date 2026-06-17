// gallery.js — 作品网格 + 分类筛选 + 详情弹层 + 轮播
(function() {
  'use strict';

  let currentFilter = '全部';
  let currentIndex = 0;

  // 渲染筛选标签
  function renderFilters() {
    const container = document.getElementById('filter-tabs');
    if (!container) return;
    container.innerHTML = COURSE_DATA.categories.map(c => `
      <span class="filter-tab ${c === currentFilter ? 'active' : ''}"
            data-category="${c}">${c}</span>
    `).join('');

    container.addEventListener('click', e => {
      const tab = e.target.closest('.filter-tab');
      if (!tab) return;
      currentFilter = tab.dataset.category;
      container.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderGallery();
    });
  }

  // 渲染作品网格
  function renderGallery() {
    const container = document.getElementById('gallery-grid');
    if (!container) return;

    const filtered = currentFilter === '全部'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter(item => item.category === currentFilter);

    if (filtered.length === 0) {
      container.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:2rem 0;">暂无该分类作品</p>';
      return;
    }

    container.innerHTML = filtered.map(item => `
      <div class="gallery-item" data-id="${item.id}">
        <div style="height:110px;background:linear-gradient(135deg,#1a2a3e,#2a1a3e);display:flex;align-items:center;justify-content:center;font-size:2rem;">
          ${item.category === '3D建模' ? '🏗️' : item.category === 'UI设计' ? '📱' : item.category === '动效' ? '🌀' : '🎨'}
        </div>
        <div class="info">
          <div class="title">${item.title}</div>
          <div class="category">${item.category}</div>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.gallery-item').forEach(el => {
      el.addEventListener('click', () => {
        const id = parseInt(el.dataset.id);
        openDetail(id);
      });
    });
  }

  // 打开作品详情
  function openDetail(id) {
    const idx = GALLERY_ITEMS.findIndex(item => item.id === id);
    if (idx === -1) return;
    currentIndex = idx;
    renderDetail();
    document.getElementById('detail-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  // 关闭详情
  function closeDetail() {
    document.getElementById('detail-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

  // 渲染详情内容
  function renderDetail() {
    const item = GALLERY_ITEMS[currentIndex];
    if (!item) return;

    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-category').textContent = item.category;
    document.getElementById('modal-desc').textContent = item.desc;
    document.getElementById('modal-author').textContent = `作者：${item.author}`;

    const carousel = document.getElementById('modal-carousel');
    if (item.images.length > 0) {
      carousel.innerHTML = `<img src="images/${item.images[0]}" alt="${item.title}" onerror="this.style.display='none';this.parentElement.innerHTML='<div style=\\'height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#1a2a3e,#2a1a3e);color:var(--text-muted);font-size:0.85rem;\\'>📷 图片待替换</div>'">`;
    }

    // 导航按钮状态
    document.getElementById('prev-btn').style.display = currentIndex > 0 ? '' : 'none';
    document.getElementById('next-btn').style.display = currentIndex < GALLERY_ITEMS.length - 1 ? '' : 'none';
    document.getElementById('modal-counter').textContent = `${currentIndex + 1} / ${GALLERY_ITEMS.length}`;
  }

  function prevItem() {
    if (currentIndex > 0) { currentIndex--; renderDetail(); }
  }
  function nextItem() {
    if (currentIndex < GALLERY_ITEMS.length - 1) { currentIndex++; renderDetail(); }
  }

  // Touch 滑动支持
  let touchStartX = 0;
  function onTouchStart(e) { touchStartX = e.touches[0].clientX; }
  function onTouchEnd(e) {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextItem() : prevItem();
    }
  }

  // 初始化
  function init() {
    renderFilters();
    renderGallery();

    const modal = document.getElementById('detail-modal');
    if (!modal) return;

    document.getElementById('modal-close')?.addEventListener('click', closeDetail);
    document.getElementById('prev-btn')?.addEventListener('click', prevItem);
    document.getElementById('next-btn')?.addEventListener('click', nextItem);

    // 点击背景关闭
    modal.addEventListener('click', e => { if (e.target === modal) closeDetail(); });

    // 触摸滑动切换作品
    const carousel = document.getElementById('modal-carousel');
    carousel?.addEventListener('touchstart', onTouchStart);
    carousel?.addEventListener('touchend', onTouchEnd);
  }

  if (document.readyState === 'complete') init();
  else window.addEventListener('load', init);
})();
