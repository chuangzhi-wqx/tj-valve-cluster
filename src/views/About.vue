<template>
  <div class="page">
    <div class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>关于平台</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>关于天津阀门产业集群平台</h1>
            <p>
              天津阀门产业同时存在集群企业总数、区域分布比例与细分品类份额三组口径：
              津南区阀门企业 227 家，约 80% 集中在小站镇，全国中低压阀门市场占有率 15% 以上。
              三者统计范围不同。以下先列口径说明，再展开各项指标。
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="wrap py">
      <div class="cols">
        <div class="main-c">
          <div class="blk">
            <div class="blk-hd"><span class="no">01</span><h2>平台内容组织方式</h2></div>
            <p class="lead">
              天津阀门产业的形成跨越六十余年，起点是 1940 年当地已有阀门生产，1956 年塘沽阀门厂成立带入标准体系，
              1958 年天津市阀门厂研制出中国第一台球阀，1980 年引进中线蝶阀技术形成蝶阀优势品类。
              产业史置于集群概览之后，用于说明各项指标的来源与沿革。
            </p>
            <p class="lead">
              产业链按「铸造与阀体毛坯 → 机加工与密封面 → 装配与试压 → 检测与外贸」四层排列，
              并把铸造与阀体毛坯层设为高亮。该层企业数量最多、处于链条最上游，
              阀体铸件的耐压等级决定整条链条的产品上限。
            </p>
          </div>

          <div class="blk" id="scope">
            <div class="blk-hd"><span class="no">02</span><h2>数据口径</h2></div>
            <p class="lead">
              阀门产业数据最易混淆的是「集群企业总数」「区域分布比例」「细分品类份额」三种统计范围。平台的处理原则：
              <b>一个指标只取一个口径、注明其他口径，不同范围的数据不作加总、不作互推。</b>
            </p>
            <div class="rules">
              <div v-for="r in CAVEATS" :key="r.k" class="rule">
                <div class="rule-k">{{ r.k }}</div>
                <div class="rule-v">
                  <span class="cur">{{ r.cur }}</span>
                  <span v-if="r.other" class="oth">另有口径：{{ r.other }}</span>
                </div>
                <p>{{ r.note }}</p>
              </div>
            </div>
          </div>

          <div class="blk">
            <div class="blk-hd"><span class="no">03</span><h2>资料来源</h2></div>
            <ul class="srcs">
              <li>工业和信息化部中小企业特色产业集群名单（2023 年入选、2026 年复核）</li>
              <li>天津市工业和信息化局关于中小企业特色产业集群与专精特新企业名单的公开信息</li>
              <li>津南区人民政府关于小站镇阀门产业集群的公开口径（企业数、市场占有率、产品规格）</li>
              <li>天津日报、天津广播电视台关于塘沽阀门厂、天津市阀门厂与第一台球阀的报道</li>
              <li>行业协会关于全国中低压阀门与蝶阀单品市场占有率的测算</li>
              <li>天津市首台（套）重大技术装备推广应用指导目录（2025 版）</li>
            </ul>
            <div class="note" style="margin-top: 13px">
              <QxIcon name="info" />
              <span>
                平台内容以公开可核实信息为准，不含推测数据。企业档案中的经营数据以企业
                及主管部门最新公开口径为准，如与最新披露不一致，以官方发布为准。
              </span>
            </div>
          </div>

          <div class="blk" id="contact">
            <div class="blk-hd"><span class="no">04</span><h2>联系我们</h2></div>
            <div class="cinfo">
              <div class="cr"><span>运营单位</span><b>天津阀门产业集群相关服务机构</b></div>
              <div class="cr"><span>地址</span><b>天津市津南区 · 小站镇</b></div>
              <div class="cr"><span>服务半径</span><b>小站镇 30 公里 · 覆盖津南、北辰、滨海三大板块</b></div>
              <div class="cr"><span>邮箱</span><b>service@tj-valve.cn</b></div>
            </div>
          </div>
        </div>

        <aside class="side-c">
          <div class="card">
            <div class="card-hd">
              <span class="bm">
                <svg viewBox="0 0 30 30" aria-hidden="true">
                  <path d="M15 4.6l9 5.2v10.4l-9 5.2-9-5.2V9.8z" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" />
                  <circle cx="15" cy="15" r="3.4" fill="none" stroke="#7FD1B5" stroke-width="1.7" />
                  <path d="M15 7.6v4.2M15 18.2v4.2M8.4 11.4l3.3 1.9M18.3 16.7l3.3 1.9M21.6 11.4l-3.3 1.9M11.7 16.7l-3.3 1.9" stroke="#fff" stroke-width="1.5" stroke-linecap="round" />
                </svg>
              </span>
              <div>
                <strong>天津阀门产业集群</strong>
                <small>中国阀门之乡 · 小站</small>
              </div>
            </div>
            <div class="card-bd">
              <div class="kv"><span>集群阀门企业</span><b>{{ B.firms }} 家</b></div>
              <div class="kv"><span>全国中低压阀门份额</span><b>{{ B.share }}% 以上</b></div>
              <div class="kv"><span>蝶阀单品份额</span><b>{{ B.butterfly }}%</b></div>
              <div class="kv"><span>产品规格</span><b>{{ B.specs }} 余种</b></div>
              <div class="kv"><span>产业沿革</span><b>{{ B.history }} 余年</b></div>
            </div>
          </div>

          <div class="nav-card">
            <h4>平台板块</h4>
            <router-link v-for="n in LINKS" :key="n.to" :to="n.to">
              <QxIcon name="chev" />{{ n.label }}
            </router-link>
          </div>

          <div class="disclaimer">
            本站为产业集群数字服务平台，内容用于产业展示与信息对接，
            不作为交易合约或投资建议的依据。
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
import { B, CAVEATS } from '@/data/industry'

const LINKS = [
  { to: '/history', label: '产业史' },
  { to: '/chain', label: '产业链' },
  { to: '/firms', label: '企业名录' },
  { to: '/markets', label: '产品与场景' },
  { to: '/export', label: '检测与出海' },
  { to: '/services', label: '产业服务' }
]
</script>

<style lang="scss" scoped>
.py { padding: 24px 0 54px; }
.cols { display: grid; grid-template-columns: minmax(0, 1fr) 294px; gap: 26px; align-items: start; }

.blk { margin-bottom: 30px; }
.blk:last-child { margin-bottom: 0; }
.blk-hd {
  display: flex;
  align-items: baseline;
  gap: 9px;
  margin-bottom: 12px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line-2);
}
.blk-hd .no { font-family: var(--mono); font-size: 10px; color: var(--accent-ink); font-weight: 700; }
.blk-hd h2 { font-size: 18px; letter-spacing: -.5px; }

.lead { font-size: 13.5px; line-height: 1.95; color: var(--ink-600); }
.lead + .lead { margin-top: 12px; }
.lead b { color: var(--ink-900); font-weight: 700; }

.rules { display: flex; flex-direction: column; gap: 1px; background: var(--line); border: 1px solid var(--line-2); }
.rule { background: var(--surface); padding: 14px 16px 13px; }
.rule-k { font-size: 13px; font-weight: 800; letter-spacing: -.2px; color: var(--ink-900); }
.rule-v { margin-top: 7px; display: flex; align-items: center; gap: 9px; flex-wrap: wrap; }
.rule-v .cur {
  font-family: var(--mono);
  font-size: 11.5px;
  padding: 2px 7px;
  background: var(--primary-050);
  color: var(--primary);
  font-weight: 600;
}
.rule-v .oth { font-size: 11px; color: var(--ink-400); }
.rule p { margin-top: 8px; font-size: 12px; line-height: 1.8; color: var(--ink-500); }

.srcs { display: flex; flex-direction: column; gap: 8px; }
.srcs li {
  position: relative;
  padding-left: 14px;
  font-size: 12.5px;
  line-height: 1.72;
  color: var(--ink-600);
}
.srcs li::before {
  content: '';
  position: absolute;
  left: 0; top: 8px;
  width: 3px; height: 3px;
  background: var(--accent);
}

.cinfo { display: flex; flex-direction: column; gap: 1px; background: var(--line); border: 1px solid var(--line-2); }
.cr { background: var(--surface); display: flex; align-items: baseline; gap: 18px; padding: 11px 15px; }
.cr span { font-size: 11.5px; color: var(--ink-400); width: 76px; flex-shrink: 0; }
.cr b { font-size: 12.5px; font-weight: 600; color: var(--ink-800); }

.side-c { display: flex; flex-direction: column; gap: 12px; position: sticky; top: 74px; }
.card { background: var(--surface); border: 1px solid var(--line-2); overflow: hidden; }
.card-hd { display: flex; align-items: center; gap: 9px; padding: 14px 15px; background: var(--primary); color: #fff; }
.card-hd .bm {
  width: 28px; height: 28px;
  display: grid; place-items: center;
  background: rgba(255, 255, 255, .14);
  flex-shrink: 0;
}
.card-hd .bm svg { width: 21px; height: 21px; }
.card-hd strong { display: block; font-size: 13.5px; font-weight: 800; letter-spacing: -.2px; }
/* card-hd 压在 --primary #1B5E4A 上。小字为卡片的定性说明
   （中国阀门之乡 · 小站），保持 .78 的透明度以保证可读性。 */
.card-hd small { display: block; margin-top: 2px; font-size: 9.5px; color: rgba(255, 255, 255, .78); }
.card-bd { padding: 11px 15px 12px; display: flex; flex-direction: column; gap: 8px; }
.kv { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.kv span { font-size: 11px; color: var(--ink-400); }
.kv b { font-family: var(--mono); font-size: 12px; font-weight: 700; color: var(--ink-800); }

.nav-card { background: var(--surface); border: 1px solid var(--line-2); padding: 13px 15px 11px; }
.nav-card h4 {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--ink-400);
  margin-bottom: 8px;
}
.nav-card a {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  font-size: 12px;
  color: var(--ink-600);
  border-top: 1px solid var(--line);
}
.nav-card a:first-of-type { border-top: 0; }
.nav-card a .qx-icon { width: 9px; height: 9px; color: var(--ink-400); }
.nav-card a:hover { color: var(--primary); }

.disclaimer {
  padding: 11px 13px;
  background: var(--bg-2);
  border-left: 2px solid var(--line-3);
  font-size: 10.5px;
  line-height: 1.72;
  color: var(--ink-400);
}

@media (max-width: 980px) {
  .py { padding: 16px 0 44px; }
  .cols { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .side-c { position: static; }
  .blk-hd h2 { font-size: 16px; }
  .lead { font-size: 12.5px; line-height: 1.88; }
}
</style>
