export const profileCopy = {
  en: {
    profileLabel: "About Ripples",
    avatarAlt: "A watercolor forest, used as the Ripples avatar",
    profileRole: "Developer · blogger · reader",
    profileIntro:
      "Notes on web development, useful tools, reading and everyday life.",
    profileSocials: "Social platforms",
    profileCategories: "Categories",
    profileTags: "Tags",
  },
  "zh-CN": {
    profileLabel: "关于 Ripples",
    avatarAlt: "水彩森林插画，作为 Ripples 的头像",
    profileRole: "开发者 · 博客作者 · 阅读者",
    profileIntro: "记录 Web 开发、实用工具、阅读与日常生活。",
    profileSocials: "社交平台",
    profileCategories: "分类",
    profileTags: "标签",
  },
};

export const mockProfile = {
  name: "Ripples",
  avatar: "home/avatar-forest.jpg",
  socials: [
    {
      id: "github",
      label: { en: "GitHub", "zh-CN": "GitHub" },
      src: "/images/icons/github.svg",
      href: "https://github.com/RipplesDance",
    },
    {
      id: "email",
      label: { en: "Email", "zh-CN": "邮箱" },
      src: "/images/icons/poste.svg",
      href: "mailto:ripplesdance10@gmail.com",
    },
    {
      id: "linkedin",
      label: { en: "LinkedIn", "zh-CN": "LinkedIn" },
      src: "/images/icons/linkedin.svg",
      href: "https://www.linkedin.com/in/wenbo-liang-14bb58435/",
    },
    {
      id: "x",
      label: { en: "X", "zh-CN": "X" },
      src: "/images/icons/x.svg",
      href: "https://x.com/Ripples395626",
    },
  ],
  categories: [
    { id: "tech", label: { en: "Tech", "zh-CN": "技术" }, count: 9 },
    { id: "life", label: { en: "Life", "zh-CN": "生活" }, count: 5 },
    { id: "reading", label: { en: "Reading", "zh-CN": "阅读" }, count: 4 },
    { id: "notes", label: { en: "Notes", "zh-CN": "笔记" }, count: 3 },
  ],
  tags: [
    { id: "react", label: { en: "React", "zh-CN": "React" } },
    { id: "javascript", label: { en: "JavaScript", "zh-CN": "JavaScript" } },
    { id: "css", label: { en: "CSS", "zh-CN": "CSS" } },
    { id: "api", label: { en: "APIs", "zh-CN": "接口" } },
    { id: "reading", label: { en: "Reading", "zh-CN": "阅读" } },
    { id: "life", label: { en: "Life", "zh-CN": "生活" } },
  ],
};
