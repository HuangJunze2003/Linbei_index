# 项目维护指南

> 本文档为下一个接手此项目的开发者提供快速上手指南

## 项目概况

这是一个基于 Hugo 的个人主页网站，已完成基础开发。主要特点：
- 卡片式布局，支持拖拽
- Canvas 动态背景
- 日历组件
- 博客系统
- 响应式设计

## 当前开发状态

### ✅ 已完成
- [x] Hugo 项目结构搭建
- [x] 基础布局模板（baseof.html, index.html）
- [x] 样式系统（CSS 变量、卡片样式）
- [x] 卡片拖拽功能（localStorage 保存位置）
- [x] 三个功能卡片（个人介绍、社交链接、日历）
- [x] Canvas 动态背景动画
- [x] 博客文章系统（列表页、详情页）
- [x] GitHub Actions 自动部署配置
- [x] 响应式移动端适配
- [x] 访客统计集成（不蒜子）
- [x] Live2D 框架集成（需用户提供模型）

### ⚠️ 需要用户配置
- [ ] 替换默认头像（当前为占位 SVG）
- [ ] 添加 Live2D 模型文件
- [ ] 修改个人信息（config.toml）
- [ ] 添加真实社交链接
- [ ] 创建更多博客文章

### 🔧 可优化项
- [ ] 深色模式切换
- [ ] 更多卡片类型（天气、音乐播放器等）
- [ ] SEO 优化（meta 标签、sitemap）
- [ ] 图片懒加载
- [ ] PWA 支持
- [ ] 代码高亮优化
- [ ] 文章搜索功能
- [ ] 评论系统集成

## 关键文件位置

### 配置
- `config.toml` - 网站主配置
- `data/social.json` - 社交链接数据

### 模板
- `layouts/_default/baseof.html` - 基础模板
- `layouts/index.html` - 首页
- `layouts/partials/cards/*.html` - 卡片组件

### 样式
- `assets/css/main.css` - 主样式文件

### 脚本
- `assets/js/cards.js` - 拖拽逻辑
- `assets/js/background.js` - 背景动画
- `assets/js/calendar.js` - 日历功能

### 部署
- `.github/workflows/deploy.yml` - GitHub Actions 配置

## 快速测试

```bash
# 启动开发服务器
hugo server -D

# 访问 http://localhost:1313
```

## 常见修改任务

### 1. 添加新卡片
```html
<!-- 在 layouts/partials/cards/ 创建新文件 -->
<div class="card" data-card="新卡片ID" style="left: 800px; top: 100px;">
  <!-- 卡片内容 -->
</div>
```

然后在 `layouts/index.html` 中引入：
```html
{{ partial "cards/新卡片.html" . }}
```

### 2. 修改颜色主题
编辑 `assets/css/main.css` 的 `:root` 变量

### 3. 添加博客文章
在 `content/posts/` 创建 `.md` 文件：
```markdown
---
title: "标题"
date: 2026-03-18
tags: ["标签"]
---
内容...
```

### 4. 修改社交链接
编辑 `data/social.json`

## 技术架构说明

### 卡片系统
- 每个卡片有唯一的 `data-card` 属性
- 位置保存在 `localStorage` 中，key 为 `card-{ID}`
- 移动端通过 CSS 媒体查询自动切换为垂直布局

### 背景动画
- 使用 Canvas API 绘制
- 5个渐变色圆形随机移动
- requestAnimationFrame 驱动动画循环

### 响应式策略
- 桌面端：`position: absolute` + 拖拽
- 移动端：`position: relative` + flex 布局

## 部署说明

### 首次部署
1. 修改 `config.toml` 中的 `baseURL`
2. 推送到 GitHub
3. 在仓库设置中启用 Pages（Source: GitHub Actions）
4. 等待 Actions 完成

### 后续更新
直接推送代码到 main 分支，自动触发部署

## 调试技巧

### 卡片位置重置
在浏览器控制台执行：
```javascript
localStorage.clear()
location.reload()
```

### 查看构建日志
GitHub 仓库 > Actions 标签页

### 本地构建测试
```bash
hugo --minify
# 检查 public/ 目录
```

## 注意事项

1. **Hugo Extended 版本**：必须使用 Extended 版本才能处理 SCSS
2. **路径问题**：静态资源路径以 `/` 开头（如 `/images/avatar.svg`）
3. **草稿文章**：`draft: true` 的文章不会在生产环境显示
4. **baseURL**：部署前务必修改为正确的 URL
5. **Live2D**：需要用户自行下载模型文件

## 下一步建议

如果要继续开发，建议优先级：
1. **高优先级**：SEO 优化（meta 标签、Open Graph）
2. **中优先级**：深色模式、更多卡片类型
3. **低优先级**：PWA、评论系统

## 联系与反馈

项目文档：
- README.md - 用户使用指南
- DEVELOPMENT.md - 详细开发文档
- MAINTENANCE.md - 本文档

---

**最后更新**: 2026-03-18
**项目状态**: 基础功能完成，可正常使用
