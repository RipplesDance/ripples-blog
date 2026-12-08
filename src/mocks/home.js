// Local presentation data. Replace these records with API responses when the backend is ready.
export const homeImages = {
  hero: 'home/hero-lavender-night.jpg',
  heroSmall: 'home/hero-lavender-night-small.jpg',
};

export const homeCopy = {
  en: {
    pageTitle: 'Ripples | Developer Notes',
    pageDescription: 'Notes on frontend development, APIs and databases. Learning, building and sharing with Ripples.',
    heroTitle: 'blog by ripples',
    heroSubtitle: 'Learning, building and connecting the full stack.',
    heroAlt: 'A moonlit lavender field beneath a deep blue sky',
    mainLabel: 'Homepage content',
    mockNotice: 'Sample content · Frontend preview',
    featured: 'Featured notes',
    latest: 'Recent writing',
    categories: 'Explore topics',
  },
  'zh-CN': {
    pageTitle: 'Ripples | 开发者笔记',
    pageDescription: '记录前端开发、后端接口与数据库的学习实践，与 Ripples 一起学习、构建和分享。',
    heroTitle: 'Ripples 的开发笔记',
    heroSubtitle: '从前端界面到后端接口，再到数据库，持续学习与构建。',
    heroAlt: '深蓝夜空下的月光薰衣草花田',
    mainLabel: '主页内容',
    mockNotice: '模拟内容 · 前端界面展示',
    featured: '精选笔记',
    latest: '最新记录',
    categories: '内容分类',
  },
};

export const mockArticles = [
  {
    id: 'one-request-three-layers',
    featured: true,
    date: '2026-12-05',
    image: 'home/post-request-trail.jpg',
    category: { en: 'Architecture', 'zh-CN': '系统设计' },
    title: { en: 'From interface to database: following one request', 'zh-CN': '从界面到数据库：跟踪一次请求' },
    description: { en: 'Connecting a React interface, an API contract and database records, starting with predictable mock responses.', 'zh-CN': '从可预测的模拟响应出发，梳理 React 界面、API 约定与数据库记录之间的数据流。' },
  },
  {
    id: 'mock-first',
    featured: true,
    date: '2026-12-01',
    image: 'home/post-mock-meadow.jpg',
    category: { en: 'Workflow', 'zh-CN': '开发流程' },
    title: { en: 'Mock first, integrate with confidence', 'zh-CN': '先用模拟数据，让接口对接更从容' },
    description: { en: 'Designing realistic sample records and useful empty states before connecting a frontend to a live API.', 'zh-CN': '在连接真实接口之前，先设计接近实际的数据记录与空状态，让界面开发更有依据。' },
  },
  {
    id: 'focused-react-components',
    featured: false,
    date: '2026-11-27',
    image: 'home/post-react-forest.jpg',
    category: { en: 'Frontend', 'zh-CN': '前端开发' },
    title: { en: 'Small React components, clearer responsibilities', 'zh-CN': '拆小 React 组件，理清每一份职责' },
    description: { en: 'Organising a homepage into focused components with clear props, shared styles and practical boundaries.', 'zh-CN': '用清晰的 props、共享样式与适度的组件边界，整理一个容易理解和维护的主页。' },
  },
  {
    id: 'clear-api-contracts',
    featured: false,
    date: '2026-11-23',
    image: 'home/post-api-clearing.jpg',
    category: { en: 'API design', 'zh-CN': '接口设计' },
    title: { en: 'An API contract the frontend can rely on', 'zh-CN': '让前端可以依赖的 API 约定' },
    description: { en: 'Planning consistent response shapes for success, empty results and errors to make integration easier to reason about.', 'zh-CN': '为成功响应、空列表和错误定义一致的数据结构，减少前后端对接过程中的猜测。' },
  },
  {
    id: 'tables-and-relationships',
    featured: false,
    date: '2026-11-18',
    image: 'home/post-database-lavender.jpg',
    category: { en: 'Databases', 'zh-CN': '数据库' },
    title: { en: 'Making sense of tables, keys and relationships', 'zh-CN': '把数据表、主键和关系讲清楚' },
    description: { en: 'Using posts, authors and categories to explore a small data model that is easy to understand and extend.', 'zh-CN': '从文章、作者和分类出发，练习设计一个容易理解、也方便继续扩展的数据模型。' },
  },
  {
    id: 'everyday-ui-checks',
    featured: false,
    date: '2026-11-12',
    image: 'home/post-ui-hillside.jpg',
    category: { en: 'Quality', 'zh-CN': '质量与测试' },
    title: { en: 'A testing checklist for everyday UI changes', 'zh-CN': '给日常界面改动一份测试清单' },
    description: { en: 'Checking responsive layouts, keyboard access and translated content as part of a small, repeatable review routine.', 'zh-CN': '将响应式布局、键盘操作和翻译内容纳入日常检查，建立一套简单、可重复的验证习惯。' },
  },
];

export const mockCategories = [
  {
    id: 'full-stack',
    image: 'home/topic-full-stack.jpg',
    title: { en: 'Full-stack notes', 'zh-CN': '全栈开发笔记' },
    description: { en: 'Interfaces, APIs and data, connected.', 'zh-CN': '连接界面、接口与数据。' },
  },
  {
    id: 'learning',
    image: 'home/topic-learning.jpg',
    title: { en: 'Learning in public', 'zh-CN': '公开学习记录' },
    description: { en: 'Small experiments and lessons worth keeping.', 'zh-CN': '小小的实践，值得留下的收获。' },
  },
];
