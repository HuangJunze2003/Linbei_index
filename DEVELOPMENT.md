# 个人主页开发记录

## 项目概述
基于 Hugo 的个人主页网站，参考 https://lvyovo-wiki.tech/ 的设计风格

## 技术栈
- Hugo Extended (静态网站生成器)
- Tailwind CSS (样式框架)
- 原生 JavaScript (交互逻辑)
- GitHub Pages (托管)

## 开发进度

### 2026-03-18 项目初始化
- [x] 创建项目结构
- [x] 配置 Hugo 基础文件
- [ ] 开发基础布局模板
- [ ] 实现卡片拖拽系统
- [ ] 开发功能卡片
- [ ] Canvas 动态背景
- [ ] Live2D 集成
- [ ] 博客系统
- [ ] 部署配置

## 项目结构说明

```
my_index/
├── config.toml              # Hugo 主配置
├── data/
│   └── social.json         # 社交链接数据
├── content/
│   ├── _index.md           # 首页内容
│   └── posts/              # 博客文章
├── layouts/
│   ├── _default/
│   │   ├── baseof.html    # 基础模板
│   │   ├── list.html      # 列表页
│   │   └── single.html    # 单页
│   ├── partials/          # 组件片段
│   │   ├── head.html
│   │   ├── cards/         # 卡片组件
│   │   └── background.html
│   └── index.html         # 首页模板
├── assets/
│   ├── css/               # 样式文件
│   ├── js/                # JavaScript
│   └── images/            # 图片资源
└── static/                # 静态资源
```

## 核心功能实现

### 1. 卡片拖拽系统
- 使用原生 Drag API
- localStorage 保存位置
- 触摸设备支持

### 2. Canvas 动态背景
- requestAnimationFrame 动画循环
- 渐变色圆形元素
- 高斯模糊效果

### 3. 响应式设计
- 桌面端：自由拖拽布局
- 移动端：垂直堆叠布局

## 配置说明

### 修改个人信息
编辑 `config.toml` 中的 `[params]` 部分

### 修改社交链接
编辑 `data/social.json` 文件

### 自定义颜色
修改 `assets/css/main.css` 中的 CSS 变量

## 本地开发

```bash
# 安装 Hugo Extended
# 启动开发服务器
hugo server -D

# 访问 http://localhost:1313
```

## 部署到 GitHub Pages

1. 推送代码到 GitHub 仓库
2. GitHub Actions 自动构建部署
3. 在仓库设置中启用 Pages

## 核心文件说明

### 配置文件
- `config.toml` - Hugo 主配置，包含网站基本信息和参数
- `data/social.json` - 社交链接数据配置

### 布局模板
- `layouts/_default/baseof.html` - 基础模板，所有页面的骨架
- `layouts/index.html` - 首页模板
- `layouts/_default/single.html` - 文章详情页模板
- `layouts/_default/list.html` - 文章列表页模板
- `layouts/404.html` - 404 错误页面

### 组件片段
- `layouts/partials/head.html` - HTML head 部分
- `layouts/partials/footer.html` - 页脚，包含访客统计
- `layouts/partials/background.html` - Canvas 背景容器
- `layouts/partials/live2d.html` - Live2D 看板娘加载
- `layouts/partials/cards/profile.html` - 个人介绍卡片
- `layouts/partials/cards/social.html` - 社交链接卡片
- `layouts/partials/cards/calendar.html` - 日历卡片

### 样式文件
- `assets/css/main.css` - 主样式文件，包含所有 CSS 变量和组件样式

### JavaScript 文件
- `assets/js/main.js` - 主入口文件
- `assets/js/cards.js` - 卡片拖拽系统实现
- `assets/js/background.js` - Canvas 动态背景动画
- `assets/js/calendar.js` - 日历组件逻辑
- `assets/js/live2d.js` - Live2D 模型加载

### 静态资源
- `static/images/avatar.svg` - 默认头像（需替换为真实图片）
- `static/images/cursor.svg` - 自定义鼠标光标
- `static/live2d/` - Live2D 模型文件目录（需用户自行添加）

## 功能实现细节

### 1. 卡片拖拽系统 (cards.js)
- 使用原生 mousedown/mousemove/mouseup 事件
- 计算鼠标相对卡片的偏移量
- 实时更新卡片位置
- 拖拽结束后保存到 localStorage
- 页面加载时从 localStorage 恢复位置
- 移动端自动禁用拖拽，改为垂直布局

### 2. Canvas 动态背景 (background.js)
- 创建多个渐变色圆形（Orb 类）
- 每个圆形有随机的位置、大小、速度和颜色
- 使用 requestAnimationFrame 实现流畅动画
- 圆形碰到边界时反弹
- 使用径向渐变创建柔和的光晕效果
- 响应窗口大小变化

### 3. 日历组件 (calendar.js)
- 自动获取当前年月
- 计算每月第一天是星期几
- 计算当月天数
- 生成日历网格（7列）
- 高亮显示当天日期
- 中文星期显示

### 4. 响应式设计
- 桌面端（>768px）：卡片绝对定位，可拖拽
- 移动端（≤768px）：卡片相对定位，垂直堆叠
- 使用 CSS Grid 布局社交链接
- 使用媒体查询适配不同屏幕

## 自定义指南

### 修改颜色主题
编辑 `assets/css/main.css` 中的 CSS 变量：
```css
:root {
  --color-brand: #35bfab;           /* 品牌主色 */
  --color-primary: #334f52;         /* 主要文字 */
  --color-secondary: #7b888e;       /* 次要文字 */
  --color-brand-secondary: #1fc9e7; /* 品牌副色 */
  --color-bg: #eeeeee;              /* 背景色 */
}
```

### 添加新卡片
1. 在 `layouts/partials/cards/` 创建新的 HTML 文件
2. 在 `layouts/index.html` 中引入该卡片
3. 为卡片添加 `data-card="唯一ID"` 属性
4. 设置初始位置 `style="left: Xpx; top: Ypx;"`

### 修改卡片初始位置
编辑对应卡片的 HTML 文件，修改 style 属性：
- profile 卡片：`left: 100px; top: 100px;`
- social 卡片：`left: 450px; top: 100px;`
- calendar 卡片：`left: 100px; top: 400px;`

### 更换头像
将图片文件放到 `static/images/` 目录，然后在 `config.toml` 中修改：
```toml
avatar = "/images/你的头像.png"
```

### 添加 Live2D 模型
1. 下载 Live2D Cubism 模型文件
2. 解压到 `static/live2d/` 目录
3. 确保有 `model.json` 文件
4. 在 `config.toml` 中启用：
```toml
[params.live2d]
  enabled = true
  model = "/live2d/model.json"
```

### 禁用某些功能
在 `config.toml` 中设置：
```toml
[params.background]
  enabled = false  # 禁用动态背景

[params.live2d]
  enabled = false  # 禁用 Live2D

[params.analytics]
  enabled = false  # 禁用访客统计
```

## 部署流程

### GitHub Pages 部署步骤
1. 创建 GitHub 仓库
2. 将代码推送到仓库
3. 在仓库设置中启用 Pages：
   - Settings > Pages
   - Source: GitHub Actions
4. 修改 `config.toml` 中的 baseURL：
   ```toml
   baseURL = "https://你的用户名.github.io/仓库名/"
   ```
5. 推送代码，GitHub Actions 自动构建部署

### 本地构建
```bash
# 构建生产版本
hugo --minify

# 输出在 public/ 目录
```

## 常见问题

### Q: 卡片位置无法保存？
A: 检查浏览器是否禁用了 localStorage，或清除浏览器缓存后重试。

### Q: 动态背景不显示？
A: 检查 `config.toml` 中 `params.background.enabled` 是否为 true。

### Q: 移动端卡片重叠？
A: 移动端会自动禁用拖拽并垂直排列，检查 CSS 媒体查询是否生效。

### Q: Live2D 模型不显示？
A: 确保模型文件路径正确，且 `config.toml` 中已启用 Live2D。

### Q: 博客文章不显示？
A: 检查文章的 `draft` 字段是否为 false，或使用 `hugo server -D` 预览草稿。

## 性能优化建议

1. 压缩图片资源
2. 使用 WebP 格式图片
3. 减少 Canvas 背景中的圆形数量
4. 使用 CDN 加速静态资源
5. 启用 Hugo 的 minify 选项

## 待优化项
- [ ] 添加深色模式切换
- [ ] 更多卡片类型（天气、音乐等）
- [ ] SEO 优化
- [ ] 图片懒加载
- [ ] PWA 支持
