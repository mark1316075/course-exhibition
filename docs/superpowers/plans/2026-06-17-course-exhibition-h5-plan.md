# 设计专业课程成果展示 H5 — 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个深色主题、全屏翻页的 H5 展示页面，包含封面、数据看板、作品画廊、3D 展区和关于课程 5 个版块，部署到免费静态托管平台，支持微信扫码访问。

**Architecture:** 纯静态单页面应用（SPA），通过原生 JavaScript 全屏翻页控制器串联 5 个版块。Three.js 和 Chart.js 通过 CDN 加载，减少构建步骤。所有数据通过 JS 常量配置，便于替换。

**Tech Stack:** HTML5 + CSS3 + Vanilla JS + Three.js (CDN) + Chart.js (CDN)

---

## 文件结构

```
h5-exhibition/
├── index.html                # 主入口，5个全屏 section
├── css/
│   └── style.css             # 全局样式（深色主题 #0a0a1a +#e0c080 金色）
├── js/
│   ├── main.js               # 翻页导航控制器 + 入场动画
│   ├── particles.js          # Canvas 动态粒子背景
│   ├── charts.js             # Chart.js 雷达图 + 数据卡片
│   ├── gallery.js            # 作品网格 + 分类筛选 + 详情弹层 + 轮播
│   └── data.js               # 所有可配置数据（作品列表、课程信息、图表数据）
├── js/3d/
│   └── viewer.js             # Three.js 3D 模型查看器
├── models/                   # 存放 .glb 模型文件（需用户自行导出放置）
├── images/                   # 存放作品图片（需用户自行放置）
└── README.md                 # 部署说明
```

---

### Task 1: 项目初始化 + 目录结构 + README

**Files:**
- Create: `D:\h5-exhibition\README.md`
- Create: `D:\h5-exhibition\images\.gitkeep`
- Create: `D:\h5-exhibition\models\.gitkeep`

- [ ] **Step 1: 创建目录结构**

```bash
mkdir -p "D:\h5-exhibition\css" "D:\h5-exhibition\js\3d" "D:\h5-exhibition\models" "D:\h5-exhibition\images"
```

- [ ] **Step 2: 创建 README.md**

```markdown
# 设计专业课程成果展示 H5

课程成果展示微网站，通过微信扫码在展会现场展示。

## 快速开始

直接在浏览器打开 `index.html` 即可本地预览（推荐用 Live Server 或直接双击）。

## 内容替换

所有展示数据集中在 `js/data.js` 中，替换后刷新即可生效：

| 文件 | 内容 |
|------|------|
| `js/data.js` | 作品列表、课程信息、图表数据 |
| `images/` | 作品缩略图、详情图、导师头像 |
| `models/` | `.glb` 3D 模型文件 |

## 部署

推荐 Cloudflare Pages 或 Vercel，将本项目目录直接连接 Git 仓库自动部署。
```

- [ ] **Step 3: 创建占位文件**

```bash
touch "D:\h5-exhibition\images\.gitkeep"
touch "D:\h5-exhibition\models\.gitkeep"
```

- [ ] **Step 4: 初始化 Git 并提交**

```bash
cd "D:\h5-exhibition"
git init
git add -A
git commit -m "chore: initialize project structure"
```

---

### Task 2: CSS 深色主题

**Files:**
- Create: `D:\h5-exhibition\css\style.css`

- [ ] **Step 1: 创建 style.css**

```css
/* === CSS Reset & Base === */
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --bg-primary: #0a0a1a;
  --bg-secondary: #1a1a2e;
  --bg-card: rgba(255,255,255,0.04);
  --accent: #e0c080;
  --accent-dim: rgba(224,192,128,0.15);
  --text-primary: #f5f5f5;
  --text-secondary: rgba(255,255,255,0.6);
  --text-muted: rgba(255,255,255,0.3);
  --border-subtle: rgba(255,255,255,0.08);
}

html, body {
  height: 100%;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
  -webkit-font-smoothing: antialiased;
}

/* === Full-screen sections === */
.section {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem;
  position: relative;
  overflow: hidden;
  scroll-snap-align: start;
}

.section-inner {
  width: 100%;
  max-width: 420px;
  z-index: 1;
  position: relative;
}

/* === Scroll container === */
#app {
  height: 100vh;
  overflow-y: scroll;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
}

/* === Indicator dots === */
#nav-dots {
  position: fixed;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 100;
}
.nav-dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}
.nav-dot.active {
  background: var(--accent);
  box-shadow: 0 0 6px rgba(224,192,128,0.5);
  transform: scale(1.3);
}

/* === Typography === */
h1 {
  font-size: 2.2rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
}
h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}
h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.3rem;
}
.subtitle {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}
.accent-label {
  font-size: 0.75rem;
  letter-spacing: 3px;
  color: var(--accent);
  margin-bottom: 1rem;
}
.gold-line {
  width: 50px;
  height: 2px;
  background: var(--accent);
  margin: 1rem 0;
}

/* === Cards === */
.card-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}
.stat-card {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 1rem;
  text-align: center;
  border: 1px solid var(--border-subtle);
}
.stat-card .number {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--accent);
}
.stat-card .label {
  font-size: 0.7rem;
  color: var(--text-muted);
  margin-top: 0.2rem;
}

/* === Gallery === */
.filter-tabs {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  margin-bottom: 1rem;
  -webkit-overflow-scrolling: touch;
}
.filter-tab {
  background: rgba(255,255,255,0.06);
  color: var(--text-secondary);
  padding: 0.3rem 0.9rem;
  border-radius: 14px;
  font-size: 0.7rem;
  white-space: nowrap;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.2s;
}
.filter-tab.active {
  background: var(--accent-dim);
  color: var(--accent);
  border-color: var(--accent);
}

.gallery-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}
.gallery-item {
  border-radius: 10px;
  overflow: hidden;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  cursor: pointer;
  transition: transform 0.2s;
}
.gallery-item:active { transform: scale(0.97); }
.gallery-item img {
  width: 100%;
  height: 110px;
  object-fit: cover;
  display: block;
}
.gallery-item .info {
  padding: 0.5rem;
}
.gallery-item .title {
  font-size: 0.75rem;
  font-weight: 600;
}
.gallery-item .category {
  font-size: 0.6rem;
  color: var(--text-muted);
}

/* === Detail Modal === */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.95);
  z-index: 200;
  display: none;
  flex-direction: column;
  overflow-y: auto;
}
.modal-overlay.open { display: flex; }
.modal-close {
  position: fixed;
  top: 16px; right: 16px;
  width: 36px; height: 36px;
  border-radius: 50%;
  background: rgba(255,255,255,0.1);
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  z-index: 210;
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-carousel {
  width: 100%;
  aspect-ratio: 4/3;
  overflow: hidden;
  position: relative;
}
.modal-carousel img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.modal-content {
  padding: 1.5rem;
  flex: 1;
}
.modal-content h2 { margin-bottom: 0.3rem; }
.modal-content .category-tag {
  display: inline-block;
  background: var(--accent-dim);
  color: var(--accent);
  padding: 0.2rem 0.7rem;
  border-radius: 10px;
  font-size: 0.7rem;
  margin-bottom: 1rem;
}
.modal-content p {
  font-size: 0.85rem;
  line-height: 1.7;
  color: var(--text-secondary);
}

/* === 3D viewer === */
#three-container {
  width: 88vw;
  height: 55vh;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--border-subtle);
  background: radial-gradient(circle at center, #1a2a3e, #0a0a1a);
  position: relative;
}
.three-controls {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 10;
}
.three-btn {
  background: rgba(0,0,0,0.5);
  border: 1px solid rgba(224,192,128,0.2);
  color: var(--accent);
  width: 36px; height: 36px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.three-label {
  font-size: 0.65rem;
  color: var(--text-muted);
}
.auto-rotate-btn {
  position: absolute;
  top: 10px; right: 10px;
  background: rgba(0,0,0,0.5);
  border: 1px solid rgba(224,192,128,0.2);
  color: var(--accent);
  padding: 0.3rem 0.7rem;
  border-radius: 14px;
  font-size: 0.6rem;
  cursor: pointer;
  z-index: 10;
}
.model-thumbnails {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-top: 10px;
}
.model-thumb {
  width: 44px; height: 44px;
  border-radius: 8px;
  background: var(--bg-card);
  border: 2px solid transparent;
  cursor: pointer;
  overflow: hidden;
  font-size: 0.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
}
.model-thumb.active { border-color: var(--accent); }

/* === Animations === */
.fade-in-up {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.fade-in-up.visible {
  opacity: 1;
  transform: translateY(0);
}
.stagger-1 { transition-delay: 0.1s; }
.stagger-2 { transition-delay: 0.2s; }
.stagger-3 { transition-delay: 0.3s; }
.stagger-4 { transition-delay: 0.4s; }

/* === Loading / Placeholder === */
.loading-spinner {
  width: 32px; height: 32px;
  border: 3px solid rgba(255,255,255,0.1);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* === About section === */
.avatar-list {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
}
.avatar-item {
  text-align: center;
  flex-shrink: 0;
}
.avatar {
  width: 48px; height: 48px;
  border-radius: 50%;
  margin-bottom: 0.3rem;
  background: linear-gradient(135deg, var(--accent), #c0a060);
}
.avatar-name { font-size: 0.65rem; color: var(--text-secondary); }
.avatar-role { font-size: 0.55rem; color: var(--text-muted); }

.cta-box {
  background: var(--accent-dim);
  border-radius: 12px;
  padding: 1.2rem;
  text-align: center;
  border: 1px solid rgba(224,192,128,0.2);
  margin-top: 1.5rem;
}
.cta-box .email { font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 0.8rem; }
.cta-btn {
  display: inline-block;
  background: transparent;
  border: 1px solid var(--accent);
  color: var(--accent);
  padding: 0.4rem 1.2rem;
  border-radius: 20px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
}
.cta-btn:active { background: var(--accent-dim); }

/* === Scrollbar hidden === */
#app::-webkit-scrollbar { display: none; }
#app { -ms-overflow-style: none; scrollbar-width: none; }

/* === Responsive === */
@media (min-width: 600px) {
  .section { padding: 3rem 4rem; }
  .gallery-grid { grid-template-columns: repeat(3, 1fr); }
  #three-container { width: 600px; height: 380px; }
}
```

- [ ] **Step 2: 验证**

验证文件已创建且 CSS 语法正确（无 IDE 错误提示即可）。

- [ ] **Step 3: 提交**

```bash
cd "D:\h5-exhibition"
git add css/style.css
git commit -m "feat: add dark theme CSS with gold accent"
```

---

### Task 3: 数据层 — data.js

**Files:**
- Create: `D:\h5-exhibition\js\data.js`

- [ ] **Step 1: 创建 data.js**

```javascript
// data.js — 所有可配置数据，替换此处即可更新展示内容
const COURSE_DATA = {
  title: '数字设计创新实践',
  subtitle: '2025 · 课程成果展',
  tagline: '30位学员 · 25件作品 · 6位导师',
  stats: [
    { label: '作品总数', value: 25 },
    { label: '平均评分', value: '4.6' },
    { label: '课程方向', value: 6 },
    { label: '满意度', value: '92%' },
  ],
  radarLabels: ['建模', '渲染', '交互设计', '动效', '插画', '用户体验'],
  radarData: [85, 62, 55, 73, 68, 80],
  categories: ['全部', '3D建模', 'UI设计', '动效', '插画'],
};

// 示例作品数据 — 替换为真实作品
const GALLERY_ITEMS = [
  { id: 1, title: '未来城市', category: '3D建模', desc: '基于参数化设计的未来城市概念模型，探索数字化建筑的可能性。作品展示了多层次城市结构与生态融合的设计理念。', images: ['placeholder-1.jpg'], author: '张三' },
  { id: 2, title: '自然韵律', category: '插画', desc: '以自然生态为灵感的数字插画系列，融合传统水墨与现代矢量风格。', images: ['placeholder-2.jpg'], author: '李四' },
  { id: 3, title: '生活App', category: 'UI设计', desc: '面向Z世代的健康生活管理应用，涵盖饮食、运动、睡眠三大模块。', images: ['placeholder-3.jpg'], author: '王五' },
  { id: 4, title: '流体动画', category: '动效', desc: '基于物理模拟的流体粒子动画，探索数字艺术中的动态美学。', images: ['placeholder-4.jpg'], author: '赵六' },
  { id: 5, title: '机械生物', category: '3D建模', desc: '科幻风格的机械生物角色设计，结合有机形态与机械结构。', images: ['placeholder-5.jpg'], author: '钱七' },
  { id: 6, title: '品牌视觉', category: 'UI设计', desc: '完整品牌视觉识别系统设计，包含Logo、配色、字体及应用延展。', images: ['placeholder-6.jpg'], author: '孙八' },
  { id: 7, title: '梦境空间', category: '3D建模', desc: '超现实主义室内空间设计，探索虚拟与现实边界的沉浸式体验。', images: ['placeholder-7.jpg'], author: '周九' },
  { id: 8, title: '字体实验', category: '插画', desc: '创意字体设计实验，将汉字结构与抽象图形融合。', images: ['placeholder-8.jpg'], author: '吴十' },
];

const ABOUT_DATA = {
  description: '本课程聚焦数字设计前沿领域，涵盖3D建模、UI/UX设计、动效设计等方向，致力于培养具有创新思维和实践能力的复合型设计人才。',
  email: 'design@university.edu.cn',
  mentors: [
    { name: '张教授', role: '3D方向' },
    { name: '李老师', role: 'UI/UX' },
    { name: '王老师', role: '动效' },
    { name: '陈老师', role: '插画' },
  ],
};

// 3D模型列表 — 替换为真实 .glb 文件路径
const MODELS_3D = [
  { id: 'm1', name: '未来城市', file: 'models/work-01.glb' },
  { id: 'm2', name: '机械生物', file: 'models/work-02.glb' },
  { id: 'm3', name: '梦境空间', file: 'models/work-03.glb' },
];
```

- [ ] **Step 2: 提交**

```bash
cd "D:\h5-exhibition"
git add js/data.js
git commit -m "feat: add configurable data layer"
```

---

### Task 4: 粒子背景 — particles.js

**Files:**
- Create: `D:\h5-exhibition\js\particles.js`

- [ ] **Step 1: 创建 particles.js**

```javascript
// particles.js — Canvas 动态粒子背景
(function() {
  'use strict';

  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrameId;
  let mouseX = 0, mouseY = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.5 + 1;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      // Mouse influence
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        this.x -= dx * 0.002;
        this.y -= dy * 0.002;
      }
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(224, 192, 128, ${this.opacity})`;
      ctx.fill();
    }
  }

  function initParticles() {
    const count = Math.min(Math.floor(canvas.width * canvas.height / 8000), 80);
    particles = Array.from({ length: count }, () => new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(224, 192, 128, ${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    animFrameId = requestAnimationFrame(animate);
  }

  function start() {
    resize();
    initParticles();
    animate();
  }

  window.addEventListener('resize', () => { resize(); initParticles(); });
  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

  // Start when page loads
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);

  // Expose cleanup
  window.stopParticles = () => cancelAnimationFrame(animFrameId);
})();
```

- [ ] **Step 2: 提交**

```bash
cd "D:\h5-exhibition"
git add js/particles.js
git commit -m "feat: add canvas particle background with mouse interaction"
```

---

### Task 5: 全屏翻页导航 — main.js

**Files:**
- Create: `D:\h5-exhibition\js\main.js`

- [ ] **Step 1: 创建 main.js**

```javascript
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
```

- [ ] **Step 2: 提交**

```bash
cd "D:\h5-exhibition"
git add js/main.js
git commit -m "feat: add full-screen navigation controller"
```

---

### Task 6: 数据看板 — charts.js

**Files:**
- Create: `D:\h5-exhibition\js\charts.js`

- [ ] **Step 1: 创建 charts.js**

```javascript
// charts.js — 数据看板雷达图（Chart.js）
(function() {
  'use strict';

  let radarChart = null;
  let hasRendered = false;

  // 渲染数据卡片（由 index.html 调用填充）
  function renderStatCards() {
    const container = document.getElementById('stat-cards');
    if (!container) return;
    container.innerHTML = COURSE_DATA.stats.map(s => `
      <div class="stat-card fade-in-up stagger-${COURSE_DATA.stats.indexOf(s) + 1}">
        <div class="number" data-count="${s.value}">${s.value}</div>
        <div class="label">${s.label}</div>
      </div>
    `).join('');
  }

  // 渲染雷达图（仅一次）
  function renderCharts() {
    const canvas = document.getElementById('radar-chart');
    if (!canvas || hasRendered) return;
    hasRendered = true;

    const ctx = canvas.getContext('2d');
    radarChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: COURSE_DATA.radarLabels,
        datasets: [{
          label: '技能掌握度',
          data: COURSE_DATA.radarData,
          backgroundColor: 'rgba(224, 192, 128, 0.12)',
          borderColor: '#e0c080',
          borderWidth: 2,
          pointBackgroundColor: '#e0c080',
          pointBorderColor: '#1a1a2e',
          pointBorderWidth: 2,
          pointRadius: 4,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: {
              stepSize: 20,
              color: 'rgba(255,255,255,0.3)',
              font: { size: 10 },
            },
            grid: { color: 'rgba(255,255,255,0.08)' },
            angleLines: { color: 'rgba(255,255,255,0.08)' },
            pointLabels: {
              color: 'rgba(255,255,255,0.7)',
              font: { size: 11 },
            },
          }
        }
      }
    });
  }

  // 暴露给 main.js 调用
  window.renderCharts = renderCharts;
  window.renderStatCards = renderStatCards;

  // 页面加载时先渲染数据卡片
  if (document.readyState === 'complete') renderStatCards();
  else window.addEventListener('load', renderStatCards);
})();
```

- [ ] **Step 2: 提交**

```bash
cd "D:\h5-exhibition"
git add js/charts.js
git commit -m "feat: add Chart.js radar chart and stat cards"
```

---

### Task 7: 作品画廊 — gallery.js

**Files:**
- Create: `D:\h5-exhibition\js\gallery.js`

- [ ] **Step 1: 创建 gallery.js**

```javascript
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
```

- [ ] **Step 2: 提交**

```bash
cd "D:\h5-exhibition"
git add js/gallery.js
git commit -m "feat: add gallery with filtering and detail modal"
```

---

### Task 8: 3D 模型查看器 — viewer.js

**Files:**
- Create: `D:\h5-exhibition\js\3d\viewer.js`

- [ ] **Step 1: 创建 viewer.js**

```javascript
// viewer.js — Three.js 3D 模型查看器
(function() {
  'use strict';

  let scene, camera, renderer, controls;
  let currentModel = null;
  let modelIndex = 0;
  let autoRotate = true;
  let initialized = false;
  let loadAttempted = false;

  function initThreeViewer() {
    const container = document.getElementById('three-container');
    if (!container || initialized) return;
    initialized = true;

    const rect = container.getBoundingClientRect();
    const width = container.clientWidth || rect.width || 300;
    const height = container.clientHeight || rect.height || 300;

    // Scene
    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2, 1.5, 3);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2.0;
    controls.minDistance = 1.5;
    controls.maxDistance = 8;
    controls.target.set(0, 0, 0);

    // Lights
    const ambient = new THREE.AmbientLight(0x404060, 0.6);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xe0c080, 1.2);
    dirLight.position.set(2, 4, 3);
    scene.add(dirLight);
    const fillLight = new THREE.DirectionalLight(0x4466aa, 0.5);
    fillLight.position.set(-2, 1, -2);
    scene.add(fillLight);

    // Environmental light
    const hemi = new THREE.HemisphereLight(0x4466aa, 0x0a0a1a, 0.6);
    scene.add(hemi);

    // 占位几何体（无模型时显示）
    loadPlaceholderModel();

    // Handle resize
    window.addEventListener('resize', onResize);

    // Start loop
    animate();

    // 渲染缩略图
    renderThumbnails();

    document.getElementById('auto-rotate-btn')?.addEventListener('click', toggleAutoRotate);
    document.getElementById('prev-model')?.addEventListener('click', () => switchModel(-1));
    document.getElementById('next-model')?.addEventListener('click', () => switchModel(1));
  }

  function loadPlaceholderModel() {
    if (currentModel) { scene.remove(currentModel); currentModel = null; }
    const geo = new THREE.TorusKnotGeometry(0.8, 0.3, 100, 16);
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xe0c080,
      metalness: 0.8,
      roughness: 0.2,
      envMapIntensity: 1.0,
    });
    currentModel = new THREE.Mesh(geo, mat);
    currentModel.castShadow = true;
    scene.add(currentModel);
    document.getElementById('model-loading')?.classList.add('hidden');
  }

  function loadGLBModel(index) {
    if (!MODELS_3D[index]) { loadPlaceholderModel(); return; }

    const modelData = MODELS_3D[index];
    document.getElementById('model-loading')?.classList.remove('hidden');
    document.getElementById('model-name')?.classList.add('hidden');

    // Remove current
    if (currentModel) { scene.remove(currentModel); currentModel = null; }

    // Try to load .glb — if fails, fallback to placeholder
    const loader = new THREE.GLTFLoader();
    loader.load(
      modelData.file,
      (gltf) => {
        if (currentModel) scene.remove(currentModel);
        currentModel = gltf.scene;
        currentModel.scale.set(1, 1, 1);
        scene.add(currentModel);
        document.getElementById('model-loading')?.classList.add('hidden');
        document.getElementById('model-name')?.classList.remove('hidden');
        document.getElementById('model-name').textContent = modelData.name;
      },
      undefined,
      (err) => {
        console.warn('Failed to load 3D model, using placeholder:', err);
        loadPlaceholderModel();
        document.getElementById('model-loading')?.classList.add('hidden');
      }
    );
  }

  function switchModel(dir) {
    if (!MODELS_3D.length) return;
    modelIndex = (modelIndex + dir + MODELS_3D.length) % MODELS_3D.length;
    loadGLBModel(modelIndex);
    updateThumbnails();
  }

  function toggleAutoRotate() {
    autoRotate = !autoRotate;
    if (controls) controls.autoRotate = autoRotate;
    document.getElementById('auto-rotate-btn').textContent = autoRotate ? '⟳ 自动旋转' : '⟳ 已暂停';
  }

  function animate() {
    requestAnimationFrame(animate);
    if (controls) controls.update();
    if (renderer && scene && camera) renderer.render(scene, camera);
  }

  function onResize() {
    const container = document.getElementById('three-container');
    if (!container || !renderer) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function renderThumbnails() {
    const container = document.getElementById('model-thumbnails');
    if (!container) return;
    container.innerHTML = MODELS_3D.map((m, i) => `
      <div class="model-thumb ${i === modelIndex ? 'active' : ''}" data-index="${i}">${m.name.slice(0, 2)}</div>
    `).join('');

    container.querySelectorAll('.model-thumb').forEach(el => {
      el.addEventListener('click', () => {
        modelIndex = parseInt(el.dataset.index);
        loadGLBModel(modelIndex);
        updateThumbnails();
      });
    });
  }

  function updateThumbnails() {
    document.querySelectorAll('.model-thumb').forEach((el, i) => {
      el.classList.toggle('active', i === modelIndex);
    });
  }

  window.initThreeViewer = initThreeViewer;
})();
```

- [ ] **Step 2: 提交**

```bash
cd "D:\h5-exhibition"
git add js/3d/viewer.js
git commit -m "feat: add Three.js 3D model viewer with OrbitControls"
```

---

### Task 9: 主入口 — index.html

**Files:**
- Create: `D:\h5-exhibition\index.html`

- [ ] **Step 1: 创建 index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="format-detection" content="telephone=no">
  <title>数字设计创新实践 · 课程成果展</title>
  <link rel="stylesheet" href="css/style.css">
  <!-- Chart.js CDN -->
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js" defer></script>
  <!-- Three.js CDN -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
  <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js" defer></script>
  <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js" defer></script>
</head>
<body>
  <!-- 侧边导航点 -->
  <div id="nav-dots"></div>

  <!-- 滚动容器 -->
  <div id="app">

    <!-- === Section 1: 封面 === -->
    <section class="section" id="section-cover">
      <canvas id="particle-canvas" style="position:absolute;inset:0;z-index:0;"></canvas>
      <div class="section-inner" style="text-align:center;z-index:1;">
        <div class="accent-label fade-in-up">2025 · 课程成果展</div>
        <h1 class="fade-in-up stagger-1" style="margin-bottom:0.5rem;">数字设计<br>创新实践</h1>
        <div class="gold-line fade-in-up stagger-2" style="margin:1.5rem auto;"></div>
        <p class="subtitle fade-in-up stagger-2">30位学员 · 25件作品 · 6位导师</p>
        <div class="fade-in-up stagger-3" style="margin-top:2rem;">
          <span style="border:1px solid var(--accent);color:var(--accent);padding:0.4rem 1.2rem;border-radius:20px;font-size:0.8rem;">👇 下滑浏览</span>
        </div>
      </div>
    </section>

    <!-- === Section 2: 数据看板 === -->
    <section class="section" id="section-dashboard">
      <div class="section-inner">
        <div class="accent-label fade-in-up">课程数据</div>
        <h2 class="fade-in-up stagger-1">成果看板</h2>
        <div id="stat-cards" class="card-grid" style="margin:1.5rem 0;"></div>
        <div class="fade-in-up stagger-4" style="margin-top:1rem;background:rgba(255,255,255,0.02);border-radius:12px;padding:1rem;border:1px solid rgba(255,255,255,0.06);">
          <div style="font-size:0.75rem;color:var(--text-muted);text-align:center;margin-bottom:0.5rem;">技能雷达图</div>
          <canvas id="radar-chart" style="width:100%;height:auto;max-height:220px;"></canvas>
        </div>
      </div>
    </section>

    <!-- === Section 3: 作品画廊 === -->
    <section class="section" id="section-gallery">
      <div class="section-inner">
        <div class="accent-label fade-in-up">学生作品</div>
        <h2 class="fade-in-up stagger-1">作品画廊</h2>
        <div id="filter-tabs" class="filter-tabs fade-in-up stagger-2"></div>
        <div id="gallery-grid" class="gallery-grid fade-in-up stagger-3"></div>
      </div>
    </section>

    <!-- === Section 4: 3D 展区 === -->
    <section class="section" id="section-3d">
      <div class="section-inner" style="display:flex;flex-direction:column;align-items:center;">
        <div class="accent-label fade-in-up">3D 体验</div>
        <h2 class="fade-in-up stagger-1">三维作品展区</h2>
        <div class="fade-in-up stagger-2" style="margin-top:0.8rem;position:relative;width:100%;display:flex;flex-direction:column;align-items:center;">
          <div id="three-container">
            <div id="model-loading" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(10,10,26,0.8);z-index:5;transition:opacity 0.3s;">
              <div class="loading-spinner"></div>
            </div>
            <button id="auto-rotate-btn" class="auto-rotate-btn">⟳ 自动旋转</button>
            <div class="three-controls">
              <button id="prev-model" class="three-btn">◀</button>
              <span id="model-name" style="font-size:0.75rem;color:var(--text-secondary);min-width:60px;text-align:center;">占位模型</span>
              <button id="next-model" class="three-btn">▶</button>
            </div>
          </div>
          <div id="model-thumbnails" class="model-thumbnails fade-in-up stagger-3"></div>
          <p style="font-size:0.6rem;color:var(--text-muted);margin-top:0.5rem;">🖱️ 拖拽旋转 · 双指缩放</p>
        </div>
      </div>
    </section>

    <!-- === Section 5: 关于课程 === -->
    <section class="section" id="section-about">
      <div class="section-inner">
        <div class="accent-label fade-in-up">关于课程</div>
        <h2 class="fade-in-up stagger-1">了解更多</h2>
        <div class="fade-in-up stagger-2" style="font-size:0.85rem;color:var(--text-secondary);line-height:1.7;margin-bottom:1.5rem;" id="course-desc">
          本课程聚焦数字设计前沿领域，涵盖3D建模、UI/UX设计、动效设计等方向，致力于培养具有创新思维和实践能力的复合型设计人才。
        </div>
        <div class="accent-label fade-in-up stagger-2" style="font-size:0.7rem;">导师团队</div>
        <div id="mentor-list" class="avatar-list fade-in-up stagger-3" style="margin-bottom:1.5rem;"></div>
        <div class="cta-box fade-in-up stagger-4">
          <div style="font-size:0.85rem;color:var(--accent);margin-bottom:0.3rem;">📧 联系我们</div>
          <div class="email" id="contact-email">design@university.edu.cn</div>
          <button class="cta-btn" onclick="alert('了解更多功能即将上线')">了解更多 →</button>
        </div>
      </div>
    </section>

  </div>

  <!-- 作品详情弹层 -->
  <div class="modal-overlay" id="detail-modal">
    <button class="modal-close" id="modal-close">✕</button>
    <div class="modal-carousel" id="modal-carousel"></div>
    <div class="modal-content">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
        <h2 id="modal-title"></h2>
        <span style="font-size:0.7rem;color:var(--text-muted);" id="modal-counter"></span>
      </div>
      <span class="category-tag" id="modal-category"></span>
      <p id="modal-desc"></p>
      <p style="font-size:0.75rem;color:var(--text-muted);margin-top:0.5rem;" id="modal-author"></p>
      <div style="display:flex;gap:1rem;justify-content:center;margin-top:1.5rem;">
        <button id="prev-btn" class="cta-btn" style="padding:0.3rem 1rem;">← 上一个</button>
        <button id="next-btn" class="cta-btn" style="padding:0.3rem 1rem;">下一个 →</button>
      </div>
    </div>
  </div>

  <!-- Scripts: 按加载顺序，data.js 最先 -->
  <script src="js/data.js"></script>
  <script src="js/particles.js"></script>
  <script src="js/charts.js"></script>
  <script src="js/gallery.js"></script>
  <script src="js/3d/viewer.js"></script>
  <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 2: 提交**

```bash
cd "D:\h5-exhibition"
git add index.html
git commit -m "feat: add main entry with all 5 sections and detail modal"
```

---

### Task 10: 集成验证及部署配置

**Files:**
- Modify: `D:\h5-exhibition\index.html`
- Create: `D:\h5-exhibition\js\main.js` (修改)

- [ ] **Step 1: 验证所有 JS 加载顺序和依赖**

确认 HTML 中 script 标签顺序正确：
1. `data.js` — 数据常量（无依赖）
2. `particles.js` — Canvas（依赖 DOM，无外部库）
3. `charts.js` — Chart.js（依赖 Chart.js CDN + data.js）
4. `gallery.js` — 画廊（依赖 data.js）
5. `viewer.js` — Three.js（依赖 Three.js CDN + data.js）
6. `main.js` — 导航控制器（依赖所有上述模块）

CDN 外部依赖（已 defer）：
- Chart.js 4.4.0
- Three.js r128 + OrbitControls + GLTFLoader

- [ ] **Step 2: 本地预览验证**

```bash
cd "D:\h5-exhibition"
# 用 Python 启动一个简单 HTTP 服务器（否则 Three.js 加载模型会因 CORS 失败）
python -m http.server 8080
# 手动在浏览器打开 http://localhost:8080
```

验证清单：
- [ ] 5 个全屏版块可上下滑动
- [ ] 侧边导航点可点击跳转
- [ ] 封面粒子动画正常
- [ ] 数据看板雷达图显示
- [ ] 作品画廊分类筛选可用
- [ ] 点击作品打开详情弹层
- [ ] 详情弹层上下切换
- [ ] 3D 展区显示占位模型
- [ ] 3D 拖拽旋转/缩放正常
- [ ] 自动旋转开关可用
- [ ] 底部关于版块正常显示
- [ ] 手机视图适配正常

- [ ] **Step 3: 创建 Cloudflare Pages 部署配置**

```bash
# 在项目根目录创建 wrangler.toml（Cloudflare Pages 兼容）
cat > "D:\h5-exhibition\wrangler.toml" << 'EOF'
name = "course-exhibition"
compatibility_date = "2024-01-01"
pages_build_output_dir = "."
EOF
```

- [ ] **Step 4: 最终提交**

```bash
cd "D:\h5-exhibition"
git add -A
git commit -m "chore: add deployment config and finalize"
```

- [ ] **Step 5: 生成二维码（界面操作）**

1. 将项目推送到 GitHub（`gh repo create` 或手动创建仓库）
2. 在 Cloudflare Dashboard → Pages → 连接 Git 仓库 → 自动部署
3. 部署完成后获得 HTTPS URL（如 `https://course-exhibition.pages.dev`）
4. 访问 [草料二维码](https://cli.im/) 或微信原生二维码工具，将 URL 转为二维码
5. 打印二维码贴到展会展位

---

## Spec 覆盖检查

| Spec 需求 | 对应任务 |
|-----------|----------|
| 深色主题 + 金色点缀 | Task 2 — CSS 主题变量 |
| 封面 + 粒子背景 | Task 4 — particles.js + Task 9 — index.html section 1 |
| 数据看板 + 雷达图 | Task 6 — charts.js (Chart.js) |
| 作品画廊 + 分类筛选 | Task 7 — gallery.js |
| 作品详情弹层 + 轮播 | Task 7 — gallery.js modal |
| 3D 模型查看器 | Task 8 — viewer.js (Three.js + OrbitControls + GLTFLoader) |
| 全屏翻页导航 | Task 5 — main.js (scroll-snap + scrollIntoView) |
| 侧边导航点 | Task 5 — nav-dots |
| 入场动画 | Task 5 — triggerEntryAnimations + CSS fade-in-up |
| 关于课程 + 导师 + CTA | Task 9 — index.html section 5 |
| 可配置数据 | Task 3 — data.js |
| Cloudflare Pages 部署 | Task 10 — wrangler.toml + 部署步骤 |

## 已知待办（用户自行完成）

1. **替换作品图片**：将真实图片放入 `images/` 目录，文件名需与 `GALLERY_ITEMS` 中的 `images` 字段匹配
2. **替换 3D 模型**：从 SketchUp/3DS Max 导出 `.glb` 文件放入 `models/` 目录，文件名需与 `MODELS_3D` 中的 `file` 字段匹配
3. **替换课程数据**：编辑 `js/data.js` 中的 `COURSE_DATA`、`GALLERY_ITEMS`、`ABOUT_DATA`、`MODELS_3D`
4. **部署自有域名**（可选）：在 Cloudflare Pages 绑定自定义域名
