# 个人主页网站开发提示词

请帮我开发一个精美的个人主页网站，参考设计风格类似于 https://lvyovo-wiki.tech/

## 一、技术栈要求

- **静态网站生成器**: Hugo (Extended 版本)
- **前端框架**: 原生 HTML/CSS/JavaScript + Tailwind CSS
- **托管平台**: GitHub Pages
- **版本控制**: Git

## 二、设计要求

### 2.1 配色方案
```css
/* 主色调 - 青绿色系 */
--color-brand: #35bfab;           /* 品牌主色 */
--color-primary: #334f52;         /* 主要文字 */
--color-secondary: #7b888e;       /* 次要文字 */
--color-brand-secondary: #1fc9e7; /* 品牌副色 */
--color-bg: #eeeeee;              /* 背景色 */
--color-border: #ffffff;          /* 边框色 */
--color-card: #ffffff66;          /* 卡片背景(半透明) */
--color-article: #ffffffcc;       /* 文章背景 */
```

### 2.2 视觉风格
- 卡片式布局，圆角设计 (rounded-2xl 或 32px)
- 毛玻璃效果 (backdrop-blur)
- 自定义鼠标光标样式
- 渐变色文字效果
- 柔和阴影
- 动态 Canvas 背景动画

### 2.3 响应式设计
- 桌面端: 卡片自由布局，支持拖拽
- 移动端: 卡片垂直排列，居中显示

## 三、功能模块

### 3.1 个人介绍卡片 (必需)
- 圆形头像展示
- 名字/昵称显示
- 欢迎语/简介
- 头像点击可触发 Live2D 交互

### 3.2 社交链接卡片 (必需)
支持的社交平台图标:
- Bilibili (B站)
- 小红书
- GitHub
- Twitter/X
- 微博
- 邮箱
- 个人博客
- 其他自定义链接

### 3.3 卡片布局系统 (核心)
- 桌面端: 卡片可在页面上自由定位
- 支持拖拽移动卡片位置
- 卡片位置记忆 (LocalStorage)
- 卡片入场动画效果
- 悬浮时的微动画反馈

### 3.4 动态背景 (Canvas)
- 流动的渐变色彩球体
- 模糊效果营造氛围感
- 颜色与主题色协调
- 性能优化，不影响页面流畅度

### 3.5 日历组件
- 显示当前月份日历
- 高亮当天日期
- 显示农历日期（可选）
- 周数显示

### 3.6 Live2D 看板娘
- 加载 Live2D 模型
- 支持鼠标跟随眼睛
- 点击互动反馈
- 可切换模型/隐藏
- 不遮挡主要内容

### 3.7 博客文章系统
- 文章列表页面
- 文章详情页面
- 文章分类/标签
- 文章归档
- 阅读时间估算
- 代码高亮
- Markdown 渲染

### 3.8 访客统计
- 页面访问量统计 (PV)
- 独立访客数 (UV)
- 可使用不蒜子或自建统计
- 页面底部小字显示

## 四、Hugo 项目结构

```
my-homepage/
├── archetypes/
│   └── default.md
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   ├── components.css
│   │   └── animations.css
│   ├── js/
│   │   ├── main.js
│   │   ├── cards.js          # 卡片拖拽逻辑
│   │   ├── background.js     # Canvas背景
│   │   ├── calendar.js       # 日历组件
│   │   └── live2d.js         # Live2D加载
│   └── images/
│       └── (placeholder images)
├── content/
│   ├── posts/
│   │   ├── _index.md
│   │   └── example-post.md
│   └── _index.md
├── data/
│   └── social.json           # 社交链接配置
├── layouts/
│   ├── _default/
│   │   ├── baseof.html
│   │   ├── list.html
│   │   └── single.html
│   ├── partials/
│   │   ├── head.html
│   │   ├── header.html
│   │   ├── footer.html
│   │   ├── cards/
│   │   │   ├── profile.html
│   │   │   ├── social.html
│   │   │   ├── calendar.html
│   │   │   └── artwork.html
│   │   ├── background.html
│   │   ├── live2d.html
│   │   └── analytics.html
│   ├── index.html
│   └── 404.html
├── static/
│   ├── images/
│   │   ├── avatar.png        # 头像图片
│   │   ├── cursor.svg        # 自定义光标
│   │   └── artworks/         # 装饰图片
│   ├── live2d/
│   │   ├── model.json
│   │   └── (model files)
│   └── favicon.ico
├── themes/
│   └── (如使用主题)
├── config.toml               # Hugo配置
├── config/
│   └── _default/
│       ├── config.toml
│       ├── params.toml       # 网站参数配置
│       └── menus.toml
└── README.md
```

## 五、配置文件设计

### 5.1 config.toml (主要配置)
```toml
baseURL = "https://yourusername.github.io/"
languageCode = "zh-cn"
title = "我的个人主页"
theme = ""  # 自建主题

[params]
  # 个人信息
  author = "你的名字"
  nickname = "Nickname"
  avatar = "/images/avatar.png"
  description = "一句话介绍自己"
  welcomeMessage = "Good Morning, I'm"
  
  # 品牌色
  brandColor = "#35bfab"
  
  # Live2D配置
  [params.live2d]
    enabled = true
    model = "/live2d/model.json"
  
  # 背景动画
  [params.background]
    enabled = true
    blur = 50
  
  # 访客统计
  [params.analytics]
    enabled = true
    provider = "busuanzi"  # 或 "custom"
```

### 5.2 data/social.json (社交链接)
```json
{
  "links": [
    {
      "name": "Bilibili",
      "url": "https://space.bilibili.com/YOUR_ID",
      "icon": "bilibili",
      "color": "#EC5D85"
    },
    {
      "name": "GitHub",
      "url": "https://github.com/YOUR_USERNAME",
      "icon": "github",
      "color": "#333"
    },
    {
      "name": "小红书",
      "url": "https://xhslink.com/YOUR_LINK",
      "icon": "xiaohongshu",
      "color": "#FF2442"
    },
    {
      "name": "邮箱",
      "url": "mailto:your@email.com",
      "icon": "email",
      "color": "#35bfab"
    }
  ]
}
```

## 六、核心代码实现要求

### 6.1 卡片拖拽系统
```javascript
// 功能要求:
// 1. 鼠标拖拽移动卡片
// 2. 位置保存到 localStorage
// 3. 页面加载时恢复位置
// 4. 触摸设备支持
// 5. 拖拽时的视觉反馈
```

### 6.2 Canvas 动态背景
```javascript
// 功能要求:
// 1. 多个渐变色圆形
// 2. 缓慢移动和变形
// 3. 高斯模糊效果
// 4. 响应窗口大小变化
// 5. 性能优化 requestAnimationFrame
```

### 6.3 日历组件
```javascript
// 功能要求:
// 1. 自动计算月份日历
// 2. 高亮当前日期
// 3. 周一到周日排列
// 4. 支持中文显示
```

### 6.4 Live2D 集成
```javascript
// 使用 live2d-widget 或 pixi-live2d-display
// 功能要求:
// 1. 加载 Live2D Cubism 模型
// 2. 鼠标追踪眼球
// 3. 点击交互
// 4. 可配置模型路径
```

## 七、GitHub Pages 部署配置

### 7.1 .github/workflows/deploy.yml
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        with:
          submodules: true
          fetch-depth: 0

      - name: Setup Hugo
        uses: peaceiris/actions-hugo@v2
        with:
          hugo-version: '0.120.0'
          extended: true

      - name: Build
        run: hugo --minify

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./public

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

## 八、默认占位内容

请使用以下默认内容填充（后续用户可修改）：

### 个人信息
- 名字: "Demo User"
- 昵称: "Demo"
- 头像: 生成一个默认占位头像图片
- 简介: "Welcome to my personal homepage!"

### 社交链接
- GitHub: https://github.com/example
- Bilibili: https://space.bilibili.com/
- 邮箱: demo@example.com

### 示例博客文章
创建 1-2 篇示例文章，展示博客功能

## 九、开发步骤

请按以下顺序开发：

1. **初始化 Hugo 项目结构**
   - 创建基础目录和配置文件

2. **开发基础布局**
   - baseof.html 基础模板
   - 首页布局
   - CSS 基础样式

3. **实现卡片系统**
   - 卡片 HTML 结构
   - 拖拽 JavaScript 逻辑
   - 位置存储功能

4. **开发各功能卡片**
   - 个人介绍卡片
   - 社交链接卡片
   - 日历卡片

5. **实现动态背景**
   - Canvas 动画
   - 性能优化

6. **集成 Live2D**
   - 加载模型
   - 交互功能

7. **博客系统**
   - 文章列表页
   - 文章详情页
   - Markdown 渲染

8. **访客统计**
   - 集成统计代码

9. **响应式适配**
   - 移动端布局
   - 触摸交互

10. **部署配置**
    - GitHub Actions 工作流
    - README 部署说明

## 十、输出要求

1. 生成完整可运行的 Hugo 项目代码
2. 所有文件都需要有清晰的注释
3. 配置文件中预留清晰的修改位置
4. 提供 README.md 说明如何:
   - 本地预览
   - 修改个人信息
   - 部署到 GitHub Pages
   - 自定义样式和功能

5. 代码组织良好，易于维护和扩展

---

请开始开发，确保代码完整、可运行，并且有良好的代码注释。
