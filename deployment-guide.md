# 个人主页部署指南 - GitHub Pages

本文档详细介绍如何将 Hugo 个人主页部署到 GitHub Pages。

---

## 目录

1. [前置准备](#一前置准备)
2. [创建 GitHub 仓库](#二创建-github-仓库)
3. [上传代码到 GitHub](#三上传代码到-github)
4. [配置 GitHub Pages](#四配置-github-pages)
5. [自动部署流程](#五自动部署流程)
6. [自定义域名（可选）](#六自定义域名可选)
7. [更新网站内容](#七更新网站内容)
8. [常见问题排查](#八常见问题排查)

---

## 一、前置准备

### 1.1 需要的账号和工具

| 项目 | 说明 | 获取方式 |
|------|------|----------|
| GitHub 账号 | 代码托管平台 | https://github.com 注册 |
| Git | 版本控制工具 | https://git-scm.com/downloads |
| Hugo Extended | 本地预览工具 | https://gohugo.io/installation/ |

### 1.2 验证 Git 安装

```bash
# 检查 Git 是否已安装
git --version

# 配置 Git 用户信息（首次使用需要）
git config --global user.name "你的用户名"
git config --global user.email "你的邮箱"
```

---

## 二、创建 GitHub 仓库

### 2.1 方式一：创建用户主页仓库（推荐）

> 仓库地址将变为：`https://你的用户名.github.io`

1. 登录 GitHub，点击右上角 **+** → **New repository**
2. 仓库名称填写：`你的用户名.github.io`（例如：`zhangsan.github.io`）
3. 选择 **Public**（公开）
4. 勾选 **Add a README file**
5. 点击 **Create repository**

### 2.2 方式二：创建项目仓库

> 仓库地址将变为：`https://你的用户名.github.io/仓库名`

1. 仓库名称自定义（例如：`my-homepage`）
2. 其他步骤同上

---

## 三、上传代码到 GitHub

### 3.1 初始化本地仓库

在你的 Hugo 项目目录中执行：

```bash
# 进入项目目录
cd my-homepage

# 初始化 Git 仓库
git init

# 添加所有文件到暂存区
git add .

# 提交更改
git commit -m "Initial commit: 个人主页项目"
```

### 3.2 关联远程仓库

```bash
# 关联 GitHub 仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/你的用户名.github.io.git

# 或者使用 SSH（需要先配置 SSH 密钥）
git remote add origin git@github.com:你的用户名/你的用户名.github.io.git

# 推送代码到 GitHub
git branch -M main
git push -u origin main
```

### 3.3 后续更新代码

```bash
# 添加修改的文件
git add .

# 提交更改
git commit -m "更新个人主页内容"

# 推送到 GitHub
git push
```

---

## 四、配置 GitHub Pages

### 4.1 开启 GitHub Pages

1. 进入你的 GitHub 仓库页面
2. 点击 **Settings**（设置）
3. 左侧菜单找到 **Pages**
4. 在 **Source** 下拉框选择：
   - **GitHub Actions**（推荐，自动部署）
   - 或 **Deploy from a branch** → 选择 `main` 分支 → `/ (root)` 文件夹

### 4.2 配置 Hugo baseURL

修改项目根目录的 `hugo.toml`（或 `config.toml`）：

```toml
# 用户主页仓库
baseURL = "https://你的用户名.github.io/"

# 项目仓库（注意末尾要有仓库名）
baseURL = "https://你的用户名.github.io/仓库名/"
```

---

## 五、自动部署流程

### 5.1 GitHub Actions 工作流

项目已包含 `.github/workflows/deploy.yml` 文件，推送代码后会自动触发部署。

文件内容：
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:  # 允许手动触发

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

### 5.2 查看部署状态

1. 进入 GitHub 仓库
2. 点击 **Actions** 标签
3. 查看工作流运行状态
4. 显示绿色 ✓ 表示部署成功

### 5.3 部署时间

- 首次部署：约 2-3 分钟
- 后续更新：约 1-2 分钟

---

## 六、自定义域名（可选）

### 6.1 购买域名

推荐域名注册商：
- 国内：阿里云、腾讯云、Namesilo
- 国外：Namecheap、Google Domains、Cloudflare

### 6.2 配置 DNS 解析

在域名服务商处添加 DNS 记录：

| 类型 | 名称 | 值 |
|------|------|-----|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | 你的用户名.github.io |

### 6.3 GitHub 配置自定义域名

1. 进入仓库 **Settings** → **Pages**
2. 在 **Custom domain** 输入你的域名
3. 勾选 **Enforce HTTPS**（强制 HTTPS）
4. 等待 DNS 检查通过

### 6.4 更新 Hugo 配置

```toml
baseURL = "https://你的域名.com/"
```

### 6.5 添加 CNAME 文件

在项目 `static/` 目录下创建 `CNAME` 文件，内容为你的域名：
```
你的域名.com
```

---

## 七、更新网站内容

### 7.1 本地修改流程

```bash
# 1. 本地预览（可选）
hugo server -D
# 浏览器访问 http://localhost:1313

# 2. 修改内容后提交
git add .
git commit -m "更新内容描述"
git push

# 3. GitHub Actions 自动重新部署
```

### 7.2 修改个人信息

编辑 `hugo.toml` 或 `config/_default/params.toml`：

```toml
[params]
  author = "你的真实名字"
  nickname = "昵称"
  avatar = "/images/avatar.png"
  description = "你的个人简介"
```

### 7.3 更换头像

1. 将新头像放入 `static/images/` 目录
2. 重命名为 `avatar.png`（或更新配置中的路径）
3. 提交推送

### 7.4 添加博客文章

```bash
# 创建新文章
hugo new posts/my-first-post.md

# 编辑文章内容
# 文件位于 content/posts/my-first-post.md

# 提交推送
git add .
git commit -m "添加新文章"
git push
```

---

## 八、常见问题排查

### 8.1 网站显示空白或 404

**原因**：baseURL 配置错误

**解决**：
```toml
# 检查 hugo.toml 中的 baseURL
# 用户主页仓库
baseURL = "https://用户名.github.io/"

# 项目仓库（注意末尾斜杠）
baseURL = "https://用户名.github.io/项目名/"
```

### 8.2 样式/图片加载失败

**原因**：资源路径问题

**解决**：
- 图片放在 `static/` 目录下
- 引用路径使用 `/images/xxx.png`（绝对路径）
- 检查 baseURL 是否正确

### 8.3 GitHub Actions 部署失败

**排查步骤**：
1. 进入 **Actions** 查看错误日志
2. 常见错误：
   - Hugo 版本不兼容 → 修改 deploy.yml 中的版本
   - 子模块问题 → 检查 themes 目录
   - 配置文件语法错误 → 检查 toml/json 格式

### 8.4 页面更新不生效

**解决**：
```bash
# 清除本地缓存重新构建
rm -rf public/
rm -rf resources/
hugo --cleanDestinationDir

# 强制推送
git add .
git commit -m "Force rebuild"
git push
```

### 8.5 自定义域名无法访问

**排查**：
1. DNS 解析是否生效（使用 `nslookup` 或 `dig` 命令）
2. GitHub Pages 是否已验证域名
3. 等待 DNS 传播（最多 48 小时）

---

## 快速命令参考

```bash
# ===== 本地开发 =====
hugo server -D          # 本地预览
hugo                    # 构建静态文件

# ===== Git 操作 =====
git init                # 初始化仓库
git add .               # 添加所有文件
git commit -m "描述"    # 提交更改
git push                # 推送到 GitHub
git pull                # 拉取最新代码

# ===== 新建文章 =====
hugo new posts/文章名.md

# ===== 清理缓存 =====
rm -rf public/ resources/
```

---

## 部署成功检查清单

- [ ] GitHub 仓库已创建
- [ ] 代码已推送到 main 分支
- [ ] GitHub Pages 已启用
- [ ] GitHub Actions 显示绿色 ✓
- [ ] 网站 URL 可以访问
- [ ] 样式和图片正常显示
- [ ] 社交链接可以点击
- [ ] 移动端显示正常

---

## 需要帮助？

如果部署过程中遇到问题：

1. 查看 GitHub Actions 日志
2. 检查本指南的常见问题部分
3. 在项目 GitHub 仓库创建 Issue

祝你部署顺利！🎉
