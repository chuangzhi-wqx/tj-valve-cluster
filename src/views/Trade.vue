<template>
  <div class="trade">
    <header class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>供需大厅</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>供需大厅</h1>
            <p>
              整机企业与一级配套采购阀门按图纸执行，需明确公称压力、材质、试验标准、年用量与配套半径。
              每条需求均标注<b>图纸号、材质、公差、试验标准、用量、半径</b>六项，
              规格以图纸号为准。
            </p>
          </div>
          <div class="pg-actions">
            <router-link to="/trade/publish" class="btn btn-accent">
              发布需求 <QxIcon name="arrow" />
            </router-link>
          </div>
        </div>
      </div>
    </header>

    <!-- ============ 规格检索条 ============
         顶部横条 + 配套半径刻度尺。阀门按管路配套，
         供货半径是排产与交付节拍的前提条件，优先级高于品类，
         因此把半径刻度尺放在品类筛选之上。 -->
    <section class="qstrip">
      <div class="wrap">
        <div class="qs-top">
          <div class="qs-tabs">
            <button
              v-for="t in TABS"
              :key="t.key"
              class="qs-tab"
              :class="{ on: tab === t.key }"
              @click="tab = t.key"
            >
              {{ t.label }}<span>{{ t.count }}</span>
            </button>
          </div>
          <div class="qs-srch">
            <QxIcon name="search" />
            <input
              v-model="kwInput"
              type="text"
              placeholder="搜图纸号、材质或工序，回车确认"
              @keyup.enter="applyKw"
            />
            <button class="qs-go" @click="applyKw">检索</button>
          </div>
        </div>

        <!-- 配套半径刻度尺：不是普通 radio，画成一把尺 -->
        <div class="radius">
          <span class="rd-lb">
            <QxIcon name="route" />
            配套半径
          </span>
          <div class="rd-scale">
            <button
              v-for="r in RADII"
              :key="r"
              class="rd-b"
              :class="{ on: radius === r }"
              @click="radius = r"
            >
              {{ r }}
            </button>
            <i class="rd-rule" aria-hidden="true" />
          </div>
          <span class="rd-note">
            小站镇 <b>30 公里</b>最优供货半径，覆盖津南、北辰、滨海三大板块
          </span>
        </div>

        <!-- 品类：横排 chips。九个品类竖排会占掉大半屏，横排刚好两行 -->
        <div class="cats">
          <button
            v-for="c in CATS"
            :key="c"
            class="cat-b"
            :class="{ on: cat === c }"
            @click="cat = c"
          >
            {{ c }}
            <em v-if="c !== '全部'">{{ catCount(c) }}</em>
          </button>
        </div>
      </div>
    </section>

    <!-- ============ 规格表 ============ -->
    <section class="body">
      <div class="wrap">
        <div class="tbar">
          <span class="tb-cnt">
            共 <b>{{ filtered.length }}</b> 条 · {{ tabLabel }}
            <template v-if="radius !== '全部'"> · {{ radius }}</template>
            <template v-if="cat !== '全部'"> · {{ cat }}</template>
          </span>
          <button v-if="dirty" class="tb-reset" @click="reset">清除筛选</button>
          <span class="tb-hint">
            目标价为整机厂期望价，不是成交价；平台不代报价、不收居间费
          </span>
        </div>

        <div v-if="paged.length" class="tbl">
          <!-- 表头：像零件清单一样列清字段 -->
          <div class="tbl-hd">
            <span class="c-draw">图纸号</span>
            <span class="c-main">需求 / 规格</span>
            <span class="c-qty">用量</span>
            <span class="c-tol">公差</span>
            <span class="c-r">半径</span>
            <span class="c-st">状态</span>
          </div>

          <router-link v-for="d in paged" :key="d.id" :to="`/trade/${d.id}`" class="tbl-row">
            <span class="c-draw">
              <b class="mono">{{ d.draw }}</b>
              <em>{{ d.id }}</em>
            </span>

            <span class="c-main">
              <span class="r-top">
                <i class="r-cat">{{ d.cat }}</i>
                <i v-for="t in d.tags" :key="t.t" class="r-tag" :class="TAGC[t.c]">{{ t.t }}</i>
              </span>
              <b class="r-title">{{ d.title }}</b>
              <span class="r-meta">
                <span><em>材质</em>{{ d.material }}</span>
                <span><em>认证</em>{{ d.cert }}</span>
                <span><em>批次</em>{{ d.batch }}</span>
              </span>
              <span class="r-org">
                <QxIcon name="factory" />{{ d.org }}
                <i>·</i>{{ d.town }}
                <i>·</i>{{ d.pub }}
                <i>·</i>{{ d.views }} 次浏览
              </span>
            </span>

            <span class="c-qty">
              <b class="mono">{{ d.qty }}</b>
              <em>{{ d.delivery }}</em>
            </span>

            <span class="c-tol">
              <b class="mono">{{ d.tol }}</b>
            </span>

            <span class="c-r">
              <b class="rad" :class="{ near: d.radius === '30 公里内' }">{{ d.radius }}</b>
            </span>

            <span class="c-st">
              <i class="st" :class="TAGC[d.tags[0].c]">{{ d.tags[0].t }}</i>
              <QxIcon name="chev" />
            </span>
          </router-link>
        </div>

        <div v-else class="empty">
          <span class="ic"><QxIcon name="search" /></span>
          <h4>没有符合条件的挂单</h4>
          <p>
            当前筛选：{{ filterDesc }}<br />
            可以放宽半径，或换一个阀门品类。
          </p>
          <button class="btn btn-outline btn-sm" style="margin-top: 14px" @click="reset">清除筛选</button>
        </div>

        <div v-if="totalPages > 1" class="pager">
          <button :disabled="page === 1" @click="go(page - 1)">上一页</button>
          <button v-for="n in pageNums" :key="n" :class="{ on: n === page }" @click="go(n)">{{ n }}</button>
          <button :disabled="page === totalPages" @click="go(page + 1)">下一页</button>
          <span class="pg-info">第 {{ page }} / {{ totalPages }} 页</span>
        </div>

        <!-- 半径说明：解释供货半径作为首要参数的原因 -->
        <div class="rad-note">
          <div class="rn-l">
            <span class="rn-t">半径作为核心参数的原因</span>
            <p>
              津南区小站镇 30 公里半径内聚集 227 家集群阀门企业。对整机企业来说，
              这一半径支持按交付节点拉动供货、当日送样与图纸变更同步；
              对配套厂来说，就近布点减少了在途库存与包装周转。
              <b>半径直接决定在途库存与响应时效。</b>
            </p>
          </div>
          <div class="rn-r">
            <div v-for="s in RADSTAT" :key="s.k" class="rn-c">
              <b class="mono">{{ s.v }}</b>
              <span>{{ s.k }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="pubband">
      <div class="wrap pb-in">
        <div>
          <h3>需求须写清四项参数</h3>
          <p>
            <b>图纸号、公称压力、材质与试验标准、年用量</b>四项参数不完整，配套厂无法报价。
            行业中最常见的返工源于双方对密封面要求与试验标准的理解不一致。
          </p>
        </div>
        <router-link to="/trade/publish" class="btn btn-accent">
          发布需求 <QxIcon name="arrow" />
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import QxIcon from '@/components/QxIcon.vue'
import { B } from '@/data/industry'
import { TABS, CATS, RADII, LISTS, CAT_KEYS } from '@/data/trade'

const route = useRoute()
const TAGC = { ok: 'ok', warn: 'warn', info: 'info', '': '', dim: 'dim' }

const tab = ref(TABS.some(t => t.key === route.query.tab) ? route.query.tab : 'buy')
const cat = ref('全部')
const radius = ref('全部')
const page = ref(1)
const PAGE = 5
/* 关键词支持从地址栏带入（?q=蝶阀）。
   首页首屏与页头的检索框都跳到这里，不在各自页面另造一套结果页。
   注意：进入时关键词直接落值，不要等用户再点一次「搜索」——
   用户是从搜索框跳过来的，意图已经表达完了。 */
const kwInput = ref(String(route.query.q || ''))
const kw = ref(String(route.query.q || ''))

/* 同一路由下换关键词（比如在页头再搜一次）时组件不会重建，
   所以要监听 query 变化把关键词同步进来，否则地址变了、列表不动。 */
watch(() => route.query.q, (v) => {
  const q = String(v || '')
  kwInput.value = q
  kw.value = q
  page.value = 1
})

const tabLabel = computed(() => TABS.find(t => t.key === tab.value)?.label || '')

function matchCat (d) {
  if (cat.value === '全部') return true
  const keys = CAT_KEYS[cat.value] || []
  const hay = d.title + ' ' + d.desc + ' ' + d.cat + ' ' + d.material
  return keys.some(k => hay.includes(k))
}
function matchRadius (d) {
  if (radius.value === '全部') return true
  return d.radius === radius.value
}
function matchKw (d) {
  if (!kw.value) return true
  const k = kw.value.toLowerCase()
  return (d.title + d.desc + d.draw + d.material + d.org + d.cat).toLowerCase().includes(k)
}

const filtered = computed(() =>
  (LISTS[tab.value] || []).filter(d => matchCat(d) && matchRadius(d) && matchKw(d))
)
const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / PAGE)))
const pageNums = computed(() => Array.from({ length: totalPages.value }, (_, i) => i + 1))
const paged = computed(() => filtered.value.slice((page.value - 1) * PAGE, page.value * PAGE))

function catCount (c) {
  const keys = CAT_KEYS[c] || []
  return (LISTS[tab.value] || []).filter(d => {
    const hay = d.title + ' ' + d.desc + ' ' + d.cat + ' ' + d.material
    return keys.some(k => hay.includes(k))
  }).length
}

const dirty = computed(() => cat.value !== '全部' || radius.value !== '全部' || !!kw.value)
const filterDesc = computed(() => {
  const p = []
  if (radius.value !== '全部') p.push('半径：' + radius.value)
  if (cat.value !== '全部') p.push('品类：' + cat.value)
  if (kw.value) p.push('关键词：' + kw.value)
  return p.length ? p.join('　·　') : '全部内容'
})

/* 半径统计：从数据实时算，不写死 */
const RADSTAT = computed(() => {
  const all = [...LISTS.buy, ...LISTS.sell, ...LISTS.proc, ...LISTS.eqp]
  const near = all.filter(d => d.radius === '30 公里内').length
  return [
    { v: '30', k: '公里最优供货半径' },
    { v: B.firms, k: '家集群阀门企业' },
    { v: String(near), k: '条挂单在 30 公里内' },
    { v: '4000', k: '余种产品规格' }
  ]
})

watch([tab, cat, radius, kw], () => { page.value = 1 })
function applyKw () { kw.value = kwInput.value.trim() }
function go (n) { if (n >= 1 && n <= totalPages.value) page.value = n }
function reset () {
  cat.value = '全部'; radius.value = '全部'; kw.value = ''; kwInput.value = ''; page.value = 1
}
</script>

<style lang="scss" scoped>
/* ---------- 检索条 ---------- */
.qstrip {
  background: var(--surface);
  border-bottom: 1px solid var(--line-2);
}
.qs-top {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 11px 0 0;
  border-bottom: 1px solid var(--line);
}
.qs-tabs { display: flex; gap: 0; overflow-x: auto; scrollbar-width: none; }
.qs-tabs::-webkit-scrollbar { display: none; }
.qs-tab {
  position: relative;
  padding: 0 15px 11px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-500);
  white-space: nowrap;
  transition: color .15s;
}
.qs-tab:hover { color: var(--primary); }
.qs-tab.on { color: var(--primary); font-weight: 700; }
.qs-tab.on::after {
  content: '';
  position: absolute;
  left: 15px; right: 15px; bottom: -1px;
  height: 2px;
  background: var(--primary);
}
.qs-tab span {
  font-family: var(--mono);
  font-size: 9.5px;
  margin-left: 5px;
  color: var(--ink-400);
}
.qs-tab.on span { color: var(--accent-ink); }

.qs-srch {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 272px;
  height: 30px;
  margin-left: auto;
  margin-bottom: 8px;
  padding: 0 3px 0 9px;
  border: 1px solid var(--line-2);
  background: var(--bg);
}
.qs-srch .qx-icon { width: 12px; height: 12px; color: var(--ink-400); }
.qs-srch input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: none;
  outline: none;
  font-family: inherit;
  font-size: 12px;
  color: var(--ink-900);
}
.qs-go {
  height: 24px;
  padding: 0 10px;
  background: var(--primary);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  flex-shrink: 0;
}
.qs-go:hover { background: var(--primary-2); }

/* ---------- 半径刻度尺 ---------- */
.radius {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 0;
  border-bottom: 1px solid var(--line);
  flex-wrap: wrap;
}
.rd-lb {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .8px;
  color: var(--ink-400);
  flex-shrink: 0;
}
.rd-lb .qx-icon { width: 12px; height: 12px; color: var(--accent-ink); }
.rd-scale {
  position: relative;
  display: flex;
  gap: 0;
  padding-bottom: 7px;
}
/* 底部一条短刻度：每档 12px 一格，暗示这是把尺 */
.rd-rule {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 4px;
  background-image: repeating-linear-gradient(
    90deg, var(--line-3) 0, var(--line-3) 1px, transparent 1px, transparent 12px
  );
  opacity: .6;
}
.rd-b {
  padding: 3px 11px 4px;
  font-size: 12px;
  color: var(--ink-600);
  border: 1px solid var(--line-2);
  border-right: 0;
  background: var(--bg);
  transition: all .14s;
}
.rd-b:first-child { border-radius: 0; }
.rd-b:last-of-type { border-right: 1px solid var(--line-2); }
.rd-b:hover { color: var(--primary); background: var(--primary-050); }
.rd-b.on {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
  font-weight: 600;
}
.rd-note {
  margin-left: auto;
  font-size: 11px;
  color: var(--ink-400);
}
.rd-note b { color: var(--accent-ink); font-family: var(--mono); }

/* ---------- 品类 chips ---------- */
.cats {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding: 10px 0 11px;
}
.cat-b {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  font-size: 11.5px;
  color: var(--ink-600);
  border: 1px solid var(--line-2);
  background: var(--bg);
  transition: all .13s;
}
.cat-b em {
  font-style: normal;
  font-family: var(--mono);
  font-size: 9px;
  color: var(--ink-400);
}
.cat-b:hover { color: var(--primary); border-color: var(--primary-200); }
.cat-b.on {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
  font-weight: 600;
}
.cat-b.on em { color: rgba(255, 255, 255, .55); }

/* ---------- 主体 ---------- */
.body { padding: 18px 0 44px; }
.tbar {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-bottom: 9px;
  flex-wrap: wrap;
}
.tb-cnt { font-size: 12px; color: var(--ink-500); }
.tb-cnt b { font-family: var(--mono); font-size: 15px; color: var(--primary); }
.tb-reset {
  font-size: 11.5px;
  color: var(--primary);
  border-bottom: 1px solid var(--primary-200);
}
.tb-reset:hover { border-bottom-color: var(--primary); }
.tb-hint {
  margin-left: auto;
  font-size: 10.5px;
  color: var(--ink-400);
}

/* ---------- 规格表 ---------- */
.tbl { border: 1px solid var(--line-2); background: var(--surface); }

/* 列宽：图纸号 | 主栏 | 用量 | 公差 | 半径 | 状态
   六个字段就是 B2B 零件采购要看的全部，一个不多一个不少。 */
.tbl-hd,
.tbl-row {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr) 92px 84px 76px 62px;
  gap: 12px;
  align-items: center;
}
.tbl-hd {
  padding: 8px 14px;
  background: var(--deep);
  color: rgba(255, 255, 255, .5);
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: 1px;
}
.tbl-row {
  padding: 13px 14px;
  border-bottom: 1px solid var(--line);
  transition: background .14s;
  position: relative;
}
.tbl-row:last-child { border-bottom: 0; }
.tbl-row::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 2px;
  background: var(--accent);
  transform: scaleY(0);
  transform-origin: top;
  transition: transform .18s;
}
.tbl-row:hover { background: var(--bg); }
.tbl-row:hover::before { transform: scaleY(1); }

.c-draw {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.c-draw b {
  font-size: 11px;
  font-weight: 700;
  color: var(--primary);
  letter-spacing: -.2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.c-draw em {
  font-style: normal;
  font-family: var(--mono);
  font-size: 9px;
  color: var(--ink-400);
}

.c-main { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.r-top { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
.r-cat {
  font-style: normal;
  font-size: 9.5px;
  padding: 1px 5px;
  background: var(--primary-050);
  color: var(--primary);
  font-weight: 600;
}
.r-tag {
  font-style: normal;
  font-size: 9.5px;
  padding: 1px 5px;
  background: var(--bg-3);
  color: var(--ink-600);
}
.r-tag.ok { background: var(--ok-050); color: var(--ok); }
.r-tag.warn { background: var(--warn-050); color: var(--warn); }
.r-tag.info { background: var(--info-050); color: var(--info); }
.r-tag.dim { background: var(--bg-3); color: var(--ink-400); }
.r-title {
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: -.2px;
  line-height: 1.5;
  color: var(--ink-900);
}
.tbl-row:hover .r-title { color: var(--primary); }
.r-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  font-size: 10.5px;
  color: var(--ink-500);
}
.r-meta em {
  font-style: normal;
  font-family: var(--mono);
  font-size: 9px;
  color: var(--ink-400);
  margin-right: 4px;
  letter-spacing: .3px;
}
.r-org {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  color: var(--ink-400);
  flex-wrap: wrap;
}
.r-org .qx-icon { width: 10px; height: 10px; }
.r-org i { font-style: normal; color: var(--line-3); }

.c-qty { display: flex; flex-direction: column; gap: 2px; }
.c-qty b { font-size: 12px; font-weight: 700; color: var(--ink-900); letter-spacing: -.3px; }
.c-qty em { font-style: normal; font-size: 9.5px; color: var(--ink-400); }

.c-tol b { font-size: 11px; color: var(--ink-700); letter-spacing: -.2px; }

.rad {
  display: inline-block;
  font-size: 10px;
  padding: 2px 6px;
  background: var(--bg-3);
  color: var(--ink-600);
  font-family: var(--mono);
  white-space: nowrap;
}
/* 30 公里内为最近一档半径，单独给高光色 */
.rad.near { background: var(--accent-050); color: var(--accent-ink); font-weight: 700; }

.c-st { display: flex; align-items: center; gap: 5px; justify-content: flex-end; }
.st {
  font-style: normal;
  font-size: 9.5px;
  padding: 2px 5px;
  white-space: nowrap;
}
.st.ok { background: var(--ok-050); color: var(--ok); }
.st.warn { background: var(--warn-050); color: var(--warn); }
.st.info { background: var(--info-050); color: var(--info); }
.st.dim, .st:not([class*='ok']):not([class*='warn']):not([class*='info']) {
  background: var(--bg-3);
  color: var(--ink-600);
}
.c-st .qx-icon { width: 9px; height: 9px; color: var(--ink-400); flex-shrink: 0; }
.tbl-row:hover .c-st .qx-icon { color: var(--accent-ink); }

/* ---------- 分页 ---------- */
.pager {
  display: flex;
  align-items: center;
  gap: 3px;
  padding-top: 14px;
}
.pager button {
  min-width: 28px;
  height: 28px;
  padding: 0 9px;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--ink-600);
  border: 1px solid var(--line-2);
  background: var(--surface);
  transition: all .13s;
}
.pager button:hover:not(:disabled) { border-color: var(--primary); color: var(--primary); }
.pager button.on { background: var(--primary); border-color: var(--primary); color: #fff; font-weight: 700; }
.pager button:disabled { opacity: .38; cursor: default; }
.pg-info { margin-left: 9px; font-family: var(--mono); font-size: 10.5px; color: var(--ink-400); }

/* ---------- 半径说明 ---------- */
.rad-note {
  margin-top: 22px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr);
  gap: 26px;
  padding: 20px 22px;
  background: var(--deep);
  align-items: center;
}
.rn-t {
  display: block;
  font-size: 15px;
  font-weight: 900;
  letter-spacing: -.4px;
  color: #fff;
  margin-bottom: 8px;
}
.rn-l p {
  font-size: 12px;
  line-height: 1.85;
  color: rgba(255, 255, 255, .52);
}
.rn-l p b { color: var(--accent); }
.rn-r {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: rgba(255, 255, 255, .1);
}
.rn-c {
  background: var(--deep);
  padding: 11px 13px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.rn-c b {
  font-size: 19px;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: -1px;
}
.rn-c span { font-size: 10px; color: rgba(255, 255, 255, .5); }

/* ---------- 发布引导 ---------- */
.pubband {
  background: var(--bg-2);
  border-top: 1px solid var(--line-2);
  padding: 24px 0;
}
.pb-in {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}
.pb-in h3 { font-size: 17px; letter-spacing: -.4px; }
.pb-in p {
  margin-top: 6px;
  font-size: 12px;
  line-height: 1.72;
  color: var(--ink-500);
  max-width: 640px;
}
.pb-in p b { color: var(--primary); }

/* ---------- 断点 ---------- */
@media (max-width: 1000px) {
  .tbl-hd, .tbl-row { grid-template-columns: 84px minmax(0, 1fr) 82px 72px 62px; }
  .c-tol { display: none; }
}
@media (max-width: 900px) {
  /* 900 是主预览宽度。这里不把表折成卡片，
     而是先砍掉「公差」再砍「用量」——B2B 看表就是因为能横着扫，
     一折成卡片就没有清单感了。 */
  .tbl-hd, .tbl-row { grid-template-columns: 80px minmax(0, 1fr) 78px 58px; gap: 10px; }
  .c-qty { display: none; }
  .qs-srch { width: 210px; }
  .rd-note { display: none; }
  .rad-note { grid-template-columns: minmax(0, 1fr); gap: 16px; padding: 17px 18px; }
  .r-meta { font-size: 10px; gap: 3px 10px; }
  .r-title { font-size: 12.5px; }
}
@media (max-width: 720px) {
  .qs-top { flex-wrap: wrap; gap: 0; }
  .qs-srch { width: 100%; margin: 0 0 9px; order: 2; }
  .tbl-hd { display: none; }
  .tbl-row {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: 'main st' 'draw draw';
    gap: 7px;
    padding: 12px 13px;
  }
  .c-main { grid-area: main; }
  .c-st { grid-area: st; align-self: start; }
  .c-draw { grid-area: draw; flex-direction: row; align-items: center; gap: 7px; }
  .c-r { display: none; }
  .cats { max-height: 96px; overflow-y: auto; }
}
</style>
