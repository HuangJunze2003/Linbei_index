# 个人主页

基于 Hugo 的精美个人主页网站，具有卡片式布局、动态背景和交互功能。

## 功能特点

- 🎨 精美的卡片式设计，毛玻璃效果
- 🖱️ 桌面端支持卡片拖拽，位置自动保存
- 🌈 Canvas 动态渐变背景
- 📅 实时日历组件
- 🔗 社交链接展示
- 📝 博客文章系统
- 📱 完全响应式设计
- 👾 Live2D 看板娘支持

## 快速开始

### 本地预览

1. 安装 Hugo Extended (>= 0.120.0)
2. 克隆项目并进入目录
3. 运行开发服务器：

```bash
hugo server -D
```

4. 访问 http://localhost:1313

### 自定义配置

#### 修改个人信息

编辑 `config.toml`：

```toml
[params]
  author = "你的名字"
  nickname = "昵称"
  avatar = "/images/avatar.png"
  description = "一句话介绍"
  welcomeMessage = "Good Morning, I'm"
```

#### 修改社交链接

编辑 `data/social.json`，添加或修改链接：

```json
{
  "links": [
    {
      "name": "GitHub",
      "url": "https://github.com/你的用户名",
      "icon": "github",
      "color": "#333"
    }
  ]
}
```

#### 添加头像

将头像图片放到 `static/images/avatar.png`

#### 发布博客文章

在 `content/posts/` 目录创建新的 Markdown 文件：

```markdown
---
title: "文章标题"
date: 2026-03-18
tags: ["标签1", "标签2"]
---

文章内容...
```

## 部署到 GitHub Pages

1. 在 GitHub 创建新仓库
2. 推送代码到仓库
3. 在仓库设置中：
   - 进入 Settings > Pages
   - Source 选择 "GitHub Actions"
4. 推送代码后自动部署
5. 访问 `https://你的用户名.github.io/仓库名/`

## 项目结构

```
my_index/
├── config.toml           # 主配置文件
├── data/
│   └── social.json      # 社交链接数据
├── content/
│   ├── _index.md        # 首页内容
│   └── posts/           # 博客文章
├── layouts/             # 模板文件
├── assets/
│   ├── css/            # 样式文件
│   └── js/             # JavaScript
└── static/             # 静态资源
```

## 自定义样式

编辑 `assets/css/main.css` 修改颜色变量：

```css
:root {
  --color-brand: #35bfab;        /* 主色调 */
  --color-primary: #334f52;      /* 文字颜色 */
  --color-bg: #eeeeee;           /* 背景色 */
}
```

## Live2D 配置

1. 下载 Live2D 模型文件
2. 放置到 `static/live2d/` 目录
3. 在 `config.toml` 中配置模型路径

## 技术栈

- Hugo Extended - 静态网站生成器
- Tailwind CSS - 样式框架
- 原生 JavaScript - 交互逻辑
- GitHub Pages - 托管平台

## 开发文档

详细的开发记录和维护说明请查看 [DEVELOPMENT.md](DEVELOPMENT.md)

## License

MIT
