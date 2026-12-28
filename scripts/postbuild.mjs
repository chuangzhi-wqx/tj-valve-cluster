/* 构建后处理（GitHub Pages 专用）
   GitHub Pages 没有 Netlify 的 redirects 规则，而本站 vue-router
   用的是 history 模式。二级路径（/data、/trade/TJ-B-2701）直接打开
   或刷新时，Pages 找不到对应文件会返回 404。

   这里为每个已知路由在 dist 下生成一个真实目录（内含 index.html），
   让直链与刷新都返回 200，同时保留 404.html 兜住未枚举的路径。

   .nojekyll 让 Pages 跳过 Jekyll 处理，避免下划线开头的文件被吞。 */
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const dist = resolve(root, 'dist')

/* 一级静态路由（与 src/router/index.js 保持一致） */
const STATIC = [
  'history', 'chain', 'data', 'firms', 'trade', 'trade/publish', 'markets',
  'export', 'services', 'join', 'finance', 'chain-leader', 'finance/apply',
  'about', 'contact', 'login', 'register'
]

/* 动态路由的 id 直接从数据源读，避免和页面数据脱节。
   企业 id 只在 FIRMS 数组里取，避免把资讯等同为数字 id 的数组算进来。 */
const readIds = (file, re, slice) => {
  let txt = readFileSync(resolve(root, 'src/data', file), 'utf8')
  if (slice) {
    const m = txt.match(slice)
    if (!m) throw new Error(`${file} 中找不到 ${slice}`)
    txt = m[1]
  }
  return [...txt.matchAll(re)].map(m => m[1])
}
const firmIds = readIds('industry.js', /id: (\d+),/g, /export const FIRMS = \[([\s\S]*?)\n\]/)
const tradeIds = readIds('trade.js', /id: '(TJ-[A-Z]-\d+)'/g)

const paths = [
  ...STATIC,
  ...firmIds.map(id => `firms/${id}`),
  ...tradeIds.map(id => `trade/${id}`)
]

const indexHtml = readFileSync(resolve(dist, 'index.html'))
let made = 0
for (const p of paths) {
  try {
    const dir = resolve(dist, p)
    mkdirSync(dir, { recursive: true })
    writeFileSync(resolve(dir, 'index.html'), indexHtml)
    made++
  } catch (e) {
    console.error(`postbuild: 生成 ${p} 失败 —— ${e.message}`)
  }
}

try {
  writeFileSync(resolve(dist, '404.html'), indexHtml)
  writeFileSync(resolve(dist, '.nojekyll'), '')
  console.log(`postbuild: ${made} 条路由入口 / 404.html / .nojekyll 已生成`)
} catch (e) {
  console.error('postbuild 失败：' + e.message)
  process.exit(1)
}
