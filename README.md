# 天津阀门产业集群平台

天津阀门产业集群数字服务平台源码。口径为全市三大板块：津南区小站镇中低压阀门（227 家企业，约 80% 集中在小站镇）、北辰区通用阀配套加工、滨海新区港口外贸特种阀。

## 运行

```bash
npm install
npm run dev      # 本地开发 http://127.0.0.1:5282
npm run build    # 构建到 dist，并执行 scripts/postbuild.mjs
npm run preview
```

## 部署

部署在 GitHub Pages：

- 仓库：`chuangzhi-wqx/tj-valve-cluster`
- 源码分支：`main`
- 发布分支：`gh-pages`（`dist/` 内容）
- 线上地址：`https://chuangzhi-wqx.github.io/tj-valve-cluster/`

`vite.config.js` 的 `base` 与仓库名一致（`/tj-valve-cluster/`）；路由使用 `createWebHistory(import.meta.env.BASE_URL)`，图片路径通过 `import.meta.env.BASE_URL` 拼接。

`scripts/postbuild.mjs` 为每条已知路由（含 `firms/:id` 与 `trade/:id`）在 `dist/` 下生成真实目录与 `index.html`，使直链与刷新返回 200，同时生成 `404.html` 与 `.nojekyll`。

## 数据与图片

数据层在 `src/data/`：`industry.js`（集群口径、产业链四层、企业、沿革、服务）、`stats.js`（指标、区域分工、出口、调研报告）、`trade.js`（供需挂单 33 条）。实景图片在 `public/img/shot-1.jpg … shot-10.jpg`。
