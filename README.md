# EuroStay - 欧洲深度旅行网站

## 📋 项目概述

这是一个"欧洲深度旅行 + AI攻略助手 + 换宿 + 体验团"的综合旅行平台网站。网站旨在为用户提供个性化的欧洲旅行规划服务，结合AI技术、换宿体验和本地深度游，打造独特的旅行体验。

## 🚀 快速开始

### 环境要求
- Node.js 18+ 
- npm 或 yarn

### 安装依赖
```bash
npm install
# 或
yarn install
```

### 运行开发服务器
```bash
npm run dev
# 或
yarn dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本
```bash
npm run build
npm start
```

## 🎯 核心功能

1. **AI旅行助手** - 智能生成个性化旅行路线
2. **路线探索** - 精选欧洲深度游路线
3. **换宿体验** - 用技能换住宿的深度体验
4. **本地体验团** - 与当地人一起的真实体验
5. **社区分享** - 用户游记和攻略分享

## 📁 项目结构

```
├── app/                    # Next.js App Router
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   └── ai-planner/        # AI规划页面
├── components/            # React组件
│   ├── Header.tsx         # 网站头部
│   └── Footer.tsx         # 网站底部
├── design-system.md       # 设计系统规范
├── content-structure.md   # 文案结构
├── wireframes-*.md        # 线框图设计
└── README.md             # 项目说明
```

## 🎨 设计系统

### 颜色方案
- **主色**: #2C5F2D (深绿色)
- **辅助色**: #8B4513 (棕色)
- **强调色**: #D4AF37 (金色)
- **背景色**: #F8F6F1 (米白色)

### 字体系统
- **标题**: Playfair Display (Serif)
- **正文**: Inter (Sans-serif)

### 响应式设计
- Mobile-First 设计
- 支持桌面、平板、手机多端

## 🛠️ 技术栈

- **前端框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS
- **图标**: Lucide React
- **动画**: Framer Motion
- **状态管理**: Zustand
- **表单处理**: React Hook Form

## 📱 页面功能

### 首页 (/)
- Hero区域展示
- 热门路线推荐
- AI助手预览
- 换宿体验展示
- 本地体验团展示
- 社区故事分享
- 订阅功能

### AI旅行助手 (/ai-planner)
- 多步骤表单设计
- 基本信息收集
- 旅行偏好选择
- 换宿偏好设置
- 体验团偏好设置
- 自然语言输入

## 🔧 开发说明

### 组件开发
- 使用 TypeScript
- 遵循设计系统规范
- 支持响应式设计
- 注重无障碍访问

### 样式开发
- 使用 Tailwind CSS
- 遵循设计系统颜色和间距
- 支持深色模式（待实现）

### 状态管理
- 使用 React Hooks
- 复杂状态考虑使用 Zustand

## 📊 性能优化

- 图片懒加载
- 代码分割
- 静态生成
- CDN优化

## 🔒 安全考虑

- 用户数据加密
- 支付安全
- XSS防护
- CSRF防护

## 🚀 部署

### Vercel (推荐)
```bash
npm install -g vercel
vercel
```

### 其他平台
- Netlify
- AWS
- 阿里云

## 📞 联系方式

如有任何问题或需要进一步的设计细节，请联系项目团队。

---

*本文档将持续更新，请关注最新版本。* 