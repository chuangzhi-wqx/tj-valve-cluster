<template>
  <div class="data">
    <header class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">首页</router-link><i>/</i><span>产业数据</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>产业数据</h1>
            <p class="ds">
              津南区中低压阀门产业集群现有企业 227 家，约 80% 集中在小站镇。以下依次列出区域分工结构、企业规模与出口覆盖、出口与创新主体数据。
            </p>
          </div>
          <div class="rt">
            <span class="upd">数据更新至 2026 年 12 月</span>
          </div>
        </div>
      </div>
    </header>

    <!-- ---------- 一、核心指标 ---------- -->
    <section class="blk">
      <div class="wrap">
        <div class="blk-hd">
          <h2>核心指标<small>Key Metrics</small></h2>
          <span class="blk-note">每项均标注来源与口径，不混用</span>
        </div>

        <div class="metrics">
          <div v-for="k in KPI" :key="k.k" class="metric" :class="{ hi: k.hi }">
            <div class="metric-k">{{ k.k }}</div>
            <div class="metric-v">{{ k.v }}<small>{{ k.u }}</small></div>
            <div class="metric-d">
              <em>{{ k.d }}</em>
              <span>{{ k.dt }}</span>
            </div>
            <div class="metric-spark">
              <i v-for="(s, i) in k.spark.split(',')" :key="i" :style="{ height: barH(k.spark, i) }" />
            </div>
            <div class="metric-src">{{ k.src }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ---------- 二、配套结构（这一站最重要的板块） ---------- -->
    <section class="blk deep">
      <div class="wrap">
        <div class="blk-hd">
          <h2>本地配套结构<small>Local Supply Structure</small></h2>
          <span class="blk-note">按区域拆 · 7 个板块 / 集群阀门企业 227 家</span>
        </div>

        <div class="loc">
          <div class="loc-hd">
            <span class="c-n">区域</span>
            <span class="c-k">配套企业数</span>
            <span class="c-r">本地配套率</span>
            <span class="c-f">规上企业</span>
            <span class="c-d">距小站镇</span>
          </div>
          <div v-for="l in LOCALIZE" :key="l.name" class="loc-row">
            <span class="c-n">{{ l.name }}</span>
            <span class="c-k">
              <i class="bar" :style="{ width: (l.kinds / 200 * 100) + '%' }" />
              <b class="mono">{{ l.kinds }}</b> 家
            </span>
            <!-- 配套率是这一页的主角：低于 90% 的打红，因为那是缺口 -->
            <span class="c-r">
              <b class="mono" :class="{ gap: l.rate < 90 }">{{ l.rate }}%</b>
            </span>
            <span class="c-f mono">{{ l.firms }} 家</span>
            <span class="c-d mono">{{ l.dist }} km</span>
          </div>
        </div>

        <div class="loc-ft">
          <QxIcon name="info" />
          <span>
            <b>本地配套率按企业数量加权</b>，不按采购金额加权。配套率低于 90% 的区域以红字标出，表示该区域存在配套缺口；
            阀门铸件、密封面加工与装配三个环节的本地配套程度差异较大，
            特种工况阀门所需的高压锻钢件与耐磨耐蚀材料仍有外购。
            区域数据为各区公开口径，合计与全市数据不可直接对应。
          </span>
        </div>
      </div>
    </section>

    <!-- ---------- 三、产值与产能 ------------------------
         两个量纲不画在一根轴上。双轴图是这行业最常见的误导手法，
         这里给两条独立序列，各自用相对高度表示，不叠加。 -->
    <section class="blk">
      <div class="wrap">
        <div class="blk-hd">
          <h2>企业规模与出口覆盖<small>Firm Scale & Export Coverage</small></h2>
          <span class="blk-note">两条序列分别归一 · 不做双轴叠加</span>
        </div>

        <div class="ser">
          <div class="ser-l">
            <div class="ser-t">
              <span class="ser-n">集群阀门企业数</span>
              <span class="ser-au">家 · 津南区口径</span>
            </div>
            <div class="ser-body">
              <div v-for="(s, i) in SERIES" :key="s.y" class="ser-it">
                <span class="ser-v mono">{{ s.out }}</span>
                <i class="ser-bar" :style="{ height: (s.out / 240 * 130) + 'px' }" />
                <span class="ser-x mono">{{ s.y }}</span>
              </div>
            </div>
          </div>

          <div class="ser-l">
            <div class="ser-t">
              <span class="ser-n">出口国家和地区数</span>
              <span class="ser-au">个 · 代表企业口径</span>
            </div>
            <div class="ser-body">
              <div v-for="(s, i) in SERIES" :key="s.y" class="ser-it">
                <span class="ser-v mono">{{ s.veh }}</span>
                <i class="ser-bar acc" :style="{ height: (s.veh / 110 * 130) + 'px' }" />
                <span class="ser-x mono">{{ s.y }}</span>
              </div>
            </div>
          </div>
        </div>

        <p class="ser-note">
          <QxIcon name="info" />
          <span>
            企业数与出口覆盖是两个量纲，分别归一为相对高度，不做双轴叠加。
            左侧为集群阀门企业数（家，津南区口径），右侧为代表企业出口覆盖的国家和地区数（个），
            两者同向变动但不构成换算关系。
          </span>
        </p>
      </div>
    </section>

    <!-- ---------- 四、出口与用工 ---------- -->
    <section class="blk bg2">
      <div class="wrap">
        <div class="blk-hd">
          <h2>出口与创新主体<small>Export & Innovation</small></h2>
          <span class="blk-note">出口增长与创新主体的变化</span>
        </div>

        <div class="two">
          <div class="pnl">
            <div class="pnl-hd">
              <h3>出口额与出口国数</h3>
              <span class="sub">趋势对照</span>
            </div>
            <div class="pnl-bd">
              <div class="ex">
                <div v-for="(y, i) in EXPORT.years" :key="y" class="ex-c">
                  <div class="ex-bars">
                    <i class="ex-a" :style="{ height: (EXPORT.amt[i] / 72 * 72) + 'px' }" />
                    <i class="ex-c2" :style="{ height: (EXPORT.countries[i] / 100 * 72) + 'px' }" />
                  </div>
                  <span class="ex-y mono">{{ y }}</span>
                  <span class="ex-v mono">{{ EXPORT.amt[i] }}</span>
                </div>
              </div>
              <div class="ex-lb">
                <span><i class="sq a" />出口额（亿元）</span>
                <span><i class="sq b" />出口国数（个）</span>
              </div>
              <p class="ex-n">
                出口额连续五年上行，出口国数同步增加。
                增长主要来自中低压阀门与蝶阀品类的海外订单，经天津港与外贸代理渠道发运。
              </p>
              <p class="pnl-ft">{{ EXPORT.note }}</p>
            </div>
          </div>

          <div class="lab">
            <div v-for="l in LABOR" :key="l.k" class="lab-c">
              <span class="lab-k">{{ l.k }}</span>
              <b class="lab-v">{{ l.v }}<small>{{ l.u }}</small></b>
              <span class="lab-n">{{ l.note }}</span>
            </div>
            <div class="lab-note">
              <QxIcon name="info" />
              <span>以上为津南区阀门产业集群口径，含铸造、机加工、装配与外贸企业；企业数为 2025 年统计，专精特新与高新技术企业为 2025 年有效口径。</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ---------- 五、调研报告 ---------- -->
    <section class="blk">
      <div class="wrap">
        <div class="blk-hd">
          <h2>调研报告<small>Research Reports</small></h2>
          <span class="blk-note">深度调研全文 · 可下载</span>
        </div>

        <!-- v-if / v-else 这对分支在报告发布前是真的会用到的：
             数据层把 REPORTS 置空，这里就落回 REPORT_ASK 的空态，
             不用改模板。三站模板这一处完全同构，改版时可整体替换。 -->
        <div v-if="REPORTS.length" class="rpt-list">
          <article v-for="r in REPORTS" :key="r.id" class="rpt">
            <div class="rpt-ic">
              <QxIcon name="doc" />
            </div>
            <div class="rpt-bd">
              <div class="rpt-meta">
                <span class="rpt-id mono">{{ r.id }}</span>
                <span v-for="t in r.tags" :key="t" class="rpt-tag">{{ t }}</span>
                <span class="rpt-free" v-if="r.free">免费下载</span>
              </div>
              <h3>{{ r.title }}</h3>
              <p class="rpt-abs">{{ r.abs }}</p>
              <div class="rpt-ft">
                <span>{{ r.org }}</span><i>·</i>
                <span class="mono">{{ r.date }}</span><i>·</i>
                <span>{{ r.pages }} 页</span><i>·</i>
                <span class="mono">PDF {{ r.size }}</span>
              </div>
            </div>
            <div class="rpt-act">
              <!-- target="_blank" 与 download 并存是刻意的：
                   支持 download 的浏览器直接落盘；不支持的（部分移动端内置浏览器）
                   会返回空白页，加 _blank 至少还能在新标签里正常预览 PDF。
                   rel="noopener" 是 _blank 的标配，不加会让新页拿到 window.opener。 -->
              <a :href="BASE + r.file" download target="_blank" rel="noopener" class="btn btn-primary btn-sm">
                下载全文 <QxIcon name="arrow" />
              </a>
            </div>
          </article>
        </div>

        <!-- 空态：REPORTS 为空时落这里，不留一块空白。
             三站这一段结构一致，只是配色变量不同。 -->
        <div v-else class="rpt-empty">
          <div class="re-ic"><QxIcon name="doc" /></div>
          <h4>{{ REPORT_ASK.t }}</h4>
          <p>{{ REPORT_ASK.d }}</p>
          <div class="re-acts">
            <router-link v-for="a in REPORT_ASK.acts" :key="a.t" :to="a.to" class="btn btn-sm"
              :class="a.to === '/services' ? 'btn-primary' : 'btn-outline'">
              {{ a.t }} <QxIcon name="chev" />
            </router-link>
          </div>
        </div>

      </div>
    </section>

    <!-- ---------- 六、口径对照 ---------- -->
    <section class="blk deep">
      <div class="wrap">
        <div class="blk-hd">
          <h2>数据口径对照<small>Caliber Notes</small></h2>
          <span class="blk-note">同一指标有多个说法时，这里说明取哪个</span>
        </div>

        <div class="cal">
          <div v-for="c in CALIBER" :key="c.k" class="cal-c">
            <div class="cal-k">{{ c.k }}</div>
            <div class="cal-v">
              <div class="cv"><span class="cv-t">采用口径</span><b>{{ c.a }}</b></div>
              <div class="cv alt"><span class="cv-t">另有说法</span><b>{{ c.b }}</b></div>
            </div>
            <p class="cal-n">{{ c.note }}</p>
          </div>
        </div>

        <p class="cal-end">
          本页所有数据均为公开来源整理。涉及企业经营数据不在本页展示，
          需企业单独授权。数据如与最新公报不一致，以官方发布为准。
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
import { KPI, LOCALIZE, SERIES, EXPORT, LABOR, REPORTS, REPORT_ASK, CALIBER } from '@/data/stats'

const BASE = import.meta.env.BASE_URL

/* 迷你走势柱高：按本组最大值归一，最低给 3px 保底，否则最后一根会消失 */
function barH (str, i) {
  const arr = str.split(',').map(Number)
  const max = Math.max(...arr)
  const min = Math.min(...arr)
  const span = max - min || 1
  return (3 + ((arr[i] - min) / span) * 19) + 'px'
}
</script>

<style lang="scss" scoped>
.pg-head {
  background: var(--surface);
  border-bottom: 1px solid var(--line-2);
  padding: 18px 0 22px;
}
.pg-crumb { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--ink-400); margin-bottom: 13px; }
.pg-crumb a { color: var(--ink-500); }
.pg-crumb a:hover { color: var(--primary); }
.pg-crumb i { font-style: normal; color: var(--ink-400); }
.pg-head-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }
.pg-head h1 { font-size: 27px; font-weight: 900; letter-spacing: -.9px; }
.pg-head .ds { margin-top: 7px; font-size: 12.5px; line-height: 1.72; color: var(--ink-500); max-width: 560px; }
.upd {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--accent-ink);
  padding: 4px 9px;
  border: 1px solid var(--primary-100);
  background: var(--accent-050);
  white-space: nowrap;
}

/* ---------- 板块骨架 ---------- */
.blk { padding: 34px 0; }
.blk.bg2 { background: var(--bg-2); }
.blk.deep { background: var(--deep); color: rgba(255, 255, 255, .6); }
.blk-hd {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 18px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line-2);
}
.blk.deep .blk-hd { border-bottom-color: rgba(255, 255, 255, .5); }
.blk-hd h2 { font-size: 17px; font-weight: 900; letter-spacing: -.5px; color: var(--ink-900); }
.blk.deep .blk-hd h2 { color: #fff; }
.blk-hd h2 small {
  margin-left: 8px;
  font-family: var(--mono);
  font-size: 9.5px;
  font-weight: 400;
  letter-spacing: .8px;
  color: var(--ink-400);
  text-transform: uppercase;
}
.blk.deep .blk-hd h2 small { color: rgba(255, 255, 255, .5); }
.blk-note { margin-left: auto; font-size: 10.5px; color: var(--ink-400); }
.blk.deep .blk-note { color: rgba(255, 255, 255, .5); }

/* ---------- 核心指标 ---------- */
.metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.metric {
  position: relative;
  background: var(--surface);
  padding: 22px 24px 20px;
  border: 1px solid var(--line-2);
  border-radius: 12px;
}
.metric.hi { background: var(--primary-050); }
.metric.hi::before {
  content: '';
  position: absolute;
  left: 0; top: 18px; bottom: 18px;
  width: 3px;
  background: var(--accent);
  border-radius: 0 3px 3px 0;
}
.metric-k { font-size: 13px; color: var(--ink-600); letter-spacing: .2px; font-weight: 600; }
.metric-v {
  margin-top: 14px;
  font-family: var(--mono);
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -1.5px;
  color: var(--ink-900);
  line-height: 1;
}
.metric.hi .metric-v { color: var(--primary); }
.metric-v small {
  font-family: var(--font);
  font-size: 13px;
  font-weight: 400;
  margin-left: 5px;
  letter-spacing: 0;
  color: var(--ink-400);
}
.metric-d { display: flex; flex-direction: column; gap: 3px; margin-top: 12px; }
.metric-d em { font-style: normal; font-size: 13px; font-weight: 600; color: var(--ink-700); line-height: 1.4; }
.metric-d span { font-size: 11.5px; color: var(--ink-400); line-height: 1.4; }
.metric-spark {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 26px;
  margin-top: 16px;
}
.metric-spark i { flex: 1; background: var(--primary-200); border-radius: 2px 2px 0 0; }
.metric.hi .metric-spark i { background: var(--accent-2); opacity: .5; }
.metric-spark i:last-child { opacity: 1; background: var(--primary); }
.metric.hi .metric-spark i:last-child { background: var(--accent); opacity: 1; }
.metric-src {
  margin-top: 14px;
  padding-top: 11px;
  border-top: 1px solid var(--line);
  font-size: 11px;
  color: var(--ink-400);
  font-family: var(--mono);
  letter-spacing: .1px;
}

/* ---------- 配套结构 ---------- */
.loc { border: 1px solid rgba(255, 255, 255, .1); }
.loc-hd,
.loc-row {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr) 82px 78px 72px;
  gap: 14px;
  align-items: center;
}
.loc-hd {
  background: rgba(255, 255, 255, .05);
  padding: 8px 14px;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: .9px;
  color: rgba(255, 255, 255, .5);
  text-transform: uppercase;
}
.loc-row { padding: 10px 14px; border-top: 1px solid rgba(255, 255, 255, .07); }
.loc-row:hover { background: rgba(255, 255, 255, .035); }
.c-n { font-size: 12px; color: rgba(255, 255, 255, .82); }
.c-k { display: flex; align-items: center; gap: 8px; font-size: 11px; color: rgba(255, 255, 255, .52); }
.c-k .bar {
  height: 5px;
  background: var(--accent);
  opacity: .5;
  min-width: 3px;
  max-width: 100%;
}
.c-k b { color: #fff; font-size: 12px; font-weight: 700; }
.c-r { text-align: right; }
.c-r b { font-size: 13px; font-weight: 700; color: var(--accent); }
/* 配套率低于 90% 的标红：那是缺口，不是成绩。
   【对比度】这里原来写的 #E5484D 是「浅底上的红」——它压在白底上是 3.8，
   压在深底上更差。而这张表整块在 --deep 深色底上（.loc 段落），
   实测 #E5484D / deep = 4.49，差 0.01 过不了 4.5，属于「看着像红但读不出」。
   改 #FF6B6F：deep 上 6.35、deep-2 上 5.40，两端都稳。
   这不是把红变浅了 —— 深底上的红本来就该比浅底上的红更亮，
   同一个红号在两种底上不可能都对。 */
.c-r b.gap { color: #FF6B6F; }
.c-f, .c-d { font-size: 11px; color: rgba(255, 255, 255, .5); text-align: right; }
.loc-ft {
  display: flex;
  gap: 8px;
  margin-top: 12px;
  font-size: 11px;
  line-height: 1.72;
  color: rgba(255, 255, 255, .52);
}
.loc-ft .qx-icon { width: 12px; height: 12px; flex-shrink: 0; margin-top: 3px; color: var(--accent); }
.loc-ft b { color: rgba(255, 255, 255, .8); }

/* ---------- 产值与产能 ---------- */
.ser { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.ser-l { border: 1px solid var(--line-2); background: var(--surface); padding: 13px 15px 10px; }
.ser-t {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line);
}
.ser-n { font-size: 12.5px; font-weight: 700; color: var(--ink-800); }
.ser-au { font-family: var(--mono); font-size: 9.5px; color: var(--ink-400); }
.ser-body {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 6px;
  height: 168px;
  padding-top: 14px;
}
.ser-it { display: flex; flex-direction: column; align-items: center; gap: 5px; flex: 1; }
.ser-v { font-size: 10px; font-weight: 700; color: var(--ink-700); }
.ser-bar {
  width: 100%;
  max-width: 38px;
  background: var(--primary-200);
  transition: background .15s;
}
.ser-bar.acc { background: var(--accent); opacity: .45; }
.ser-it:last-child .ser-bar { background: var(--primary); }
.ser-it:last-child .ser-bar.acc { background: var(--accent); opacity: 1; }
.ser-x { font-size: 9.5px; color: var(--ink-400); }

.ser-note {
  display: flex;
  gap: 8px;
  margin-top: 12px;
  padding: 10px 13px;
  background: var(--warn-050);
  border-left: 2px solid var(--warn);
  font-size: 11px;
  line-height: 1.72;
  color: var(--ink-600);
}
.ser-note .qx-icon { width: 13px; height: 13px; flex-shrink: 0; margin-top: 2px; color: var(--warn); }
.ser-note b { color: var(--ink-900); }

/* ---------- 出口与用工 ---------- */
.two { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 16px; align-items: start; }
.ex { display: flex; align-items: flex-end; justify-content: space-between; gap: 8px; height: 96px; }
.ex-c { display: flex; flex-direction: column; align-items: center; gap: 4px; flex: 1; }
.ex-bars { display: flex; align-items: flex-end; gap: 3px; height: 72px; }
.ex-a { width: 13px; background: var(--primary); }
.ex-c2 { width: 13px; background: var(--accent); opacity: .55; }
.ex-y { font-size: 9.5px; color: var(--ink-400); }
.ex-v { font-size: 9.5px; font-weight: 700; color: var(--ink-600); }
.ex-lb { display: flex; gap: 14px; margin-top: 11px; font-size: 10.5px; color: var(--ink-500); }
.ex-lb span { display: inline-flex; align-items: center; gap: 5px; }
.sq { width: 8px; height: 8px; }
.sq.a { background: var(--primary); }
.sq.b { background: var(--accent); opacity: .55; }
.ex-n {
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid var(--line);
  font-size: 11.5px;
  line-height: 1.7;
  color: var(--ink-700);
}
.pnl-ft { margin-top: 8px; font-size: 10px; line-height: 1.65; color: var(--ink-400); }

.lab { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; background: var(--line-2); border: 1px solid var(--line-2); }
.lab-c { background: var(--surface); padding: 12px 13px 11px; }
.lab-k { font-size: 10.5px; color: var(--ink-500); }
.lab-v { display: block; margin-top: 3px; font-size: 19px; font-weight: 900; letter-spacing: -.6px; color: var(--ink-900); }
.lab-v small { margin-left: 2px; font-size: 10px; font-weight: 500; color: var(--ink-400); }
.lab-n { display: block; margin-top: 3px; font-size: 9.5px; line-height: 1.5; color: var(--ink-400); }
.lab-note {
  grid-column: span 2;
  display: flex;
  gap: 7px;
  padding: 9px 13px;
  background: var(--bg-2);
  font-size: 10.5px;
  line-height: 1.62;
  color: var(--ink-500);
}
.lab-note .qx-icon { width: 12px; height: 12px; flex-shrink: 0; margin-top: 2px; }

/* ---------- 调研报告 ---------- */
.rpt-list { display: flex; flex-direction: column; gap: 10px; }
.rpt {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) 118px;
  gap: 14px;
  align-items: start;
  padding: 15px 16px;
  background: var(--surface);
  border: 1px solid var(--line-2);
  transition: border-color .15s;
}
.rpt:hover { border-color: var(--primary-200); }
.rpt-ic {
  width: 40px; height: 46px;
  display: grid; place-items: center;
  background: var(--primary-050);
  border: 1px solid var(--primary-100);
  color: var(--primary);
}
.rpt-ic .qx-icon { width: 18px; height: 18px; }
.rpt-meta { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; margin-bottom: 6px; }
.rpt-id { font-size: 9.5px; color: var(--ink-400); letter-spacing: .2px; }
.rpt-tag {
  font-size: 9.5px;
  padding: 1px 6px;
  background: var(--bg-2);
  color: var(--ink-600);
}
.rpt-free {
  font-size: 9.5px;
  padding: 1px 6px;
  background: var(--accent-050);
  color: var(--accent-ink);
  font-weight: 600;
}
.rpt h3 { font-size: 14px; font-weight: 700; letter-spacing: -.2px; color: var(--ink-900); line-height: 1.45; }
.rpt-abs { margin-top: 6px; font-size: 11.5px; line-height: 1.72; color: var(--ink-500); }
.rpt-ft { display: flex; align-items: center; gap: 6px; margin-top: 9px; font-size: 10px; color: var(--ink-400); }
.rpt-ft i { font-style: normal; color: var(--ink-400); }
.rpt-act { display: flex; justify-content: flex-end; }

/* 空态：REPORTS 为空时用。这一段的变量取法与站内其它空态一致——
   底用 --bg-2 而不是 --bg-3，因为它本身就是「一块空地方」，
   再压深一档会跟隔壁的在研小卡片抢注意力。 */
.rpt-empty {
  padding: 24px 22px 22px;
  background: var(--bg-2);
  border: 1px dashed var(--line-3);
  text-align: center;
}
.re-ic {
  width: 42px; height: 42px;
  margin: 0 auto 11px;
  display: grid; place-items: center;
  background: var(--bg-3);
  color: var(--ink-300);
}
.re-ic .qx-icon { width: 20px; height: 20px; }
.rpt-empty h4 { font-size: 15px; font-weight: 700; color: var(--ink-900); }
.rpt-empty p {
  max-width: 520px;
  margin: 8px auto 0;
  font-size: 11.5px;
  line-height: 1.8;
  color: var(--ink-500);
}
.re-acts { display: flex; justify-content: center; gap: 9px; margin-top: 14px; flex-wrap: wrap; }

/* ---------- 口径 ---------- */
.cal { display: flex; flex-direction: column; gap: 1px; background: rgba(255, 255, 255, .08); }
.cal-c { background: var(--deep); padding: 13px 15px; display: grid; grid-template-columns: 78px minmax(0, 1fr) minmax(0, 1.1fr); gap: 14px; align-items: start; }
.cal-k { font-family: var(--mono); font-size: 11px; color: var(--accent); letter-spacing: .3px; padding-top: 1px; }
.cal-v { display: flex; flex-direction: column; gap: 5px; }
.cv { display: flex; gap: 7px; align-items: baseline; }
.cv-t {
  flex-shrink: 0;
  width: 52px;
  font-size: 9px;
  letter-spacing: .3px;
  color: rgba(255, 255, 255, .5);
}
.cv b { font-size: 11.5px; font-weight: 600; color: rgba(255, 255, 255, .9); }
.cv.alt b { color: rgba(255, 255, 255, .5); font-weight: 400; }
.cal-n { font-size: 10.5px; line-height: 1.68; color: rgba(255, 255, 255, .5); }
.cal-end {
  margin-top: 13px;
  font-size: 10.5px;
  line-height: 1.72;
  color: rgba(255, 255, 255, .5);
}

/* ---------- 断点 ---------- */
@media (max-width: 980px) {
  .blk { padding: 26px 0; }
  .pg-head { padding: 15px 0 18px; }
  .pg-head h1 { font-size: 23px; }
  .pg-head .ds { font-size: 12px; max-width: 100%; }
  .upd { display: none; }

  .metrics { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
  .metric { padding: 20px 20px 18px; }
  .metric-v { font-size: 30px; }
  .metric-spark { height: 22px; margin-top: 14px; }

  .loc-hd, .loc-row { grid-template-columns: 112px minmax(0, 1fr) 64px 56px; gap: 10px; }
  .c-d { display: none; }
  .loc-hd .c-d { display: none; }

  .ser { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .ser-body { height: 140px; }

  .two { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .cal-c { grid-template-columns: 62px minmax(0, 1fr); gap: 10px; }
  .cal-n { grid-column: span 2; }
}
@media (max-width: 700px) {
  .metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .rpt { grid-template-columns: 34px minmax(0, 1fr); }
  .rpt-act { grid-column: span 2; justify-content: flex-start; margin-top: 4px; }
  .loc-hd, .loc-row { grid-template-columns: 100px minmax(0, 1fr) 56px; }
  .c-f { display: none; }
  .lab { grid-template-columns: minmax(0, 1fr); }
  .lab-note { grid-column: span 1; }
}
</style>
