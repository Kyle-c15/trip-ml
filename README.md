# 槟城 × 吉隆坡四天旅行手册

可直接部署到 GitHub Pages 的静态 HTML 项目，不需要 npm、打包或后端。

## 本地查看

直接用浏览器打开 index.html。页面中的 60 个地点、筛选、排序和收藏均可使用；Google 地图链接需要网络。

## 部署到 GitHub Pages

1. 新建 GitHub 仓库，将本目录的文件放到仓库根目录并推送到 main 分支。
2. 打开仓库的 Settings > Pages。
3. 在 Build and deployment 里选 Deploy from a branch。
4. Branch 选 main，目录选 /(root)，保存。
5. 等待 GitHub Pages 提供站点地址。

也可以将本目录放在现有仓库的 docs/，然后把 Pages 发布目录设为 /docs。所有本地资源使用相对路径，支持项目子路径。

## 内容和数据

- index.html：页面结构与资料来源
- styles.css：桌面和移动端样式
- app.js：四天路线、60 个地点与交互
- assets/：页面图片及本地 Lucide 图标脚本
- .nojekyll：跳过 GitHub Pages 的 Jekyll 处理
- THIRD_PARTY_NOTICES.md：图片和图标署名

Google 评分与评价数是 2026 年 12 月整理的公开页面快照，并非实时地图接口。变更地点或评分请编辑 app.js 的 places 数组。
