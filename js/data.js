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
