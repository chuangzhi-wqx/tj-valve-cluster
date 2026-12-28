<template>
  <div class="home">
    <!-- ========== 1. 首屏：整屏实景背景 + 墨绿蒙层 + 左文右三大板块面板 + 底部轮播指示 ==========
         布局参考自行车站：整屏实景大图做背景、深色蒙层、标题与搜索叠在图上，
         右侧一块半透明数据面板。差异在内容与配色：
         自行车站右侧是「四区产能」，本站右侧是「三大板块分工」——
         津南小站（中低压阀门核心）、北辰（通用阀配套）、滨海（港口外贸特种阀），
         这是阀门集群最核心的空间事实，与自行车「四区各吃一块产能」同构。 -->
    <section class="hero">
      <div class="hero-bg" aria-hidden="true">
        <div v-for="(sl, i) in SLIDES" :key="sl.src" class="bg-slide" :class="{ on: slide === i }">
          <img :src="BASE + sl.src" :alt="sl.alt" :loading="i === 0 ? 'eager' : 'lazy'" />
        </div>
      </div>

      <div class="wrap hero-in">
        <div class="hero-grid">
          <div class="hero-lt">
            <div class="hero-tag">工业和信息化部 · 国家级中小企业特色产业集群（中低压阀门）</div>

            <h1>天津阀门<br />产业集群<br /><em>数字化运营平台</em></h1>

            <p class="hero-sub">
              以产业数据为基础，以企业服务为纽带，以金融资源为支撑。连接津南区 227 家阀门企业、
              全国中低压阀门市场占有率 15% 以上的产能，把分散的铸造、机加工、装配与试压能力，
              组织成整条产业链可用的资源。
            </p>

            <form class="hero-search" role="search" @submit.prevent="doSearch">
              <QxIcon name="search" class="hs-ic" />
              <input
                v-model="kw"
                type="search"
                aria-label="搜索阀门企业、产品或采购需求"
                placeholder="搜索品类、工序或企业，如「蝶阀」"
              />
              <button type="submit" class="hs-btn">检索<QxIcon name="arrow" /></button>
            </form>

            <div class="hero-hot">
              <span>热门搜索</span>
              <button v-for="k in HOT_KW" :key="k" type="button" @click="quickSearch(k)">{{ k }}</button>
            </div>

            <div class="hero-cta">
              <router-link to="/join" class="btn btn-accent">企业入驻<QxIcon name="arrow" /></router-link>
              <router-link to="/data" class="btn btn-ghost"><QxIcon name="chart" />查看产业数据</router-link>
            </div>
          </div>

          <!-- 右侧：三大板块分工面板 -->
          <aside class="hero-rt" aria-label="三大板块分工">
            <div class="hr-hd">
              <span class="t">三大板块分工</span>
              <span class="s">津南小站 · 北辰 · 滨海</span>
            </div>
            <router-link
              v-for="a in PLATES"
              :key="a.key"
              :to="{ path: '/about#scope' }"
              class="hr-row"
            >
              <span class="nm">{{ a.name }}</span>
              <span class="bar"><i :style="{ width: a.pct + '%' }"></i></span>
              <span class="v">{{ a.stat }}</span>
            </router-link>
            <div class="hr-ft">
              <span>集群合计</span>
              <b>227</b><span class="u">家阀门企业</span>
              <b>15%</b><span class="u">以上全国份额</span>
            </div>
          </aside>
        </div>
      </div>

      <!-- 轮播指示 + 当前图注：压在首屏底沿 -->
      <div class="hero-bar">
        <div class="wrap hero-bar-in">
          <span class="idx">{{ String(slide + 1).padStart(2, '0') }}<i>/{{ String(SLIDES.length).padStart(2, '0') }}</i></span>
          <span class="tx">{{ SLIDES[slide].title }}</span>
          <span class="ds">{{ SLIDES[slide].desc }}</span>
          <span class="sp"></span>
          <div class="hero-dots">
            <button
              v-for="(sl, i) in SLIDES"
              :key="'d' + i"
              :class="{ on: slide === i }"
              :aria-label="'切换到：' + sl.title"
              @click="goSlide(i)"
            ></button>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== 2. 关键指标带：独立成段的白底数字带 ========== -->
    <section class="kpi-band">
      <div class="wrap">
        <div class="kpi">
          <div v-for="k in KPI" :key="k.k" class="kpi-cell">
            <div class="v">{{ k.v }}<small>{{ k.u }}</small></div>
            <div class="k">{{ k.k }}</div>
            <div class="src">{{ k.src }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== 3. 集群概览 ========== -->
    <section class="sec">
      <div class="wrap">
        <div class="sec-hd" v-reveal>
          <div class="lt">
            <div class="eyebrow">集群概览 · Overview</div>
            <h2>中低压阀门的全国性产区</h2>
            <p class="desc">铸造与机加工在小站，通用阀配套在北辰，港口外贸特种阀在滨海。三大板块各守一段，形成完整的中低压阀门产业链。</p>
          </div>
          <div class="rt">
            <router-link to="/about#scope" class="sec-more arrow-shift">数据口径<QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="facts-row" v-reveal.stagger>
          <div class="facts-lead">
            <h3>一个镇，握住了全国中低压阀门的一成半</h3>
            <p>
              津南区小站镇集聚 227 家阀门企业中的约 80%，覆盖闸阀、蝶阀、截止阀、球阀等
              30 多类、200 多个系列、4000 余种规格。全国中低压阀门市场占有率 15% 以上，
              蝶阀单品 30%—40%。北辰区承接通用阀配套加工，滨海新区依托天津港承接外贸与特种工况阀门。
            </p>
          </div>
          <div class="facts-g">
            <div v-for="r in READS" :key="r.k" class="fact">
              <div class="v">{{ r.v }}<i>{{ r.u }}</i></div>
              <div class="k">{{ r.k }}</div>
              <div class="n">{{ r.note }}</div>
            </div>
          </div>
        </div>

        <div class="honors" v-reveal>
          <span v-for="h in HONORS" :key="h" class="honor">
            <QxIcon name="check" />{{ h }}
          </span>
        </div>
      </div>
    </section>

    <!-- ========== 4. 产业史横带 ========== -->
    <section class="sec deep">
      <div class="wrap">
        <div class="sec-hd" v-reveal>
          <div class="lt">
            <div class="eyebrow">产业史 · History</div>
            <h2>产业发展历程</h2>
            <p class="desc">
              1940 年当地已有阀门生产，1956 年塘沽阀门厂建厂，1958 年天津市阀门厂设立
              并诞生中国第一台球阀，1980 年引进中线蝶阀技术。此后在津南区小站镇形成集群。
            </p>
          </div>
          <div class="rt">
            <router-link to="/history" class="sec-more arrow-shift">完整产业史<QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="hist" v-reveal.stagger>
          <div v-for="h in HIST_BAND" :key="h.y" class="hist-it" :class="{ hi: h.hi }">
            <div class="y">{{ h.y }}</div>
            <div class="t">{{ h.t }}</div>
            <div class="d">{{ h.d }}</div>
          </div>
        </div>

        <div class="hist-note" v-reveal>
          <b>四个技术节点决定了这个集群的品类结构。</b>
          1956 年塘沽阀门厂建厂，阀门生产从作坊转向工业化；
          1958 年天津市阀门厂设立，中国第一台球阀在此诞生；
          1980 年引进美国马克公司中线蝶阀技术，研制出国内第一台工业化中线蝶阀，
          蝶阀此后成为天津阀门的优势品类。
        </div>
      </div>
    </section>

    <!-- ========== 5. 产业链 ========== -->
    <section class="sec">
      <div class="wrap">
        <div class="sec-hd" v-reveal>
          <div class="lt">
            <div class="eyebrow">产业链 · Value Chain</div>
            <h2>四段链条，铸密封面定生死</h2>
            <p class="desc">
              产业链分铸造与阀体毛坯、机加工与密封面、装配与试压、检测认证与外贸四层。
              铸造与机加工两层的企业数量最多，也是 30 公里当日直送半径最直接的体现。
            </p>
          </div>
          <div class="rt">
            <router-link to="/chain" class="sec-more arrow-shift">查看完整产业链<QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="chain-tb" v-reveal.stagger>
          <router-link
            v-for="c in CHAIN"
            :key="c.id"
            :to="`/chain#${c.id}`"
            class="ch-row"
            :class="{ hi: c.highlight }"
          >
            <span class="no">{{ c.no }}</span>
            <span class="nm">
              <strong>{{ c.name }}</strong>
              <small>{{ c.en }}</small>
            </span>
            <span class="ds">{{ c.desc }}</span>
            <span class="fg">{{ c.firms }}<i>{{ c.id === 'trade' ? '家机构' : '家' }}</i></span>
            <span class="arr"><QxIcon name="chev" /></span>
          </router-link>
        </div>

        <div class="note info" style="margin-top: 14px" v-reveal>
          <QxIcon name="info" />
          <span>
            <b>铸造与机加工列在前两层的原因：</b>阀门是承压件，阀体壁厚均匀性与密封面精度
            决定耐压等级与泄漏量。铸造与机加工两段占集群企业数量的六成以上，
            也是小站镇「铸造—机加工—装配—试压」四段分工中最集中的两段。
          </span>
        </div>
      </div>
    </section>

    <!-- ========== 6. 空间格局 · 三大板块 ========== -->
    <section class="sec bg2">
      <div class="wrap">
        <div class="sec-hd" v-reveal>
          <div class="lt">
            <div class="eyebrow">空间格局 · Region</div>
            <h2>三大板块，各守一段</h2>
            <p class="desc">天津阀门产业沿「津南小站—北辰—滨海」分布，各板块定位不同。点击进入对应板块，可查看该区域的阀门企业、产能与在谈需求。</p>
          </div>
          <div class="rt">
            <router-link to="/firms" class="sec-more arrow-shift">全部企业名录<QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="plate-grid" v-reveal.stagger>
          <router-link v-for="r in REGIONS" :key="r.name" :to="'/firms'" class="plate card-hover">
            <div class="plate-hd">
              <div class="nm">{{ r.name }}</div>
              <span class="bd">{{ r.role }}</span>
            </div>
            <div class="plate-stat">{{ r.stat }}</div>
            <div class="plate-desc">{{ r.desc }}</div>
            <div class="plate-open">进入该板块<QxIcon name="chev" /></div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ========== 7. 重点企业 ========== -->
    <section class="sec">
      <div class="wrap">
        <div class="sec-hd" v-reveal>
          <div class="lt">
            <div class="eyebrow">重点企业 · Key Enterprises</div>
            <h2>重点企业</h2>
            <p class="desc">按产品口径、标准参与度与出口规模筛选。企业档案完整度越高，可获得的撮合与金融服务越精准。</p>
          </div>
          <div class="rt">
            <router-link to="/firms" class="sec-more arrow-shift">企业名录<QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="firm-grid" v-reveal.stagger>
          <router-link v-for="f in FIRMS" :key="f.id" :to="`/firms/${f.id}`" class="fm">
            <div class="fm-hd">
              <span class="fm-layer" :class="f.layer">{{ f.layerName }}</span>
              <span class="fm-origin">{{ f.origin }}</span>
            </div>
            <h4>{{ f.short }}</h4>
            <p>{{ f.brief }}</p>
            <div class="fm-ft">
              <span>{{ f.founded }}</span>
              <span class="go">档案 <QxIcon name="chev" /></span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ========== 8. 产品与场景 ========== -->
    <section class="sec deep">
      <div class="wrap">
        <div class="sec-hd" v-reveal>
          <div class="lt">
            <div class="eyebrow">产品与应用 · Applications</div>
            <h2>产品应用</h2>
            <p class="desc">从闸阀、截止阀到蝶阀、球阀，从市政给排水到特种工况，天津的阀门产品覆盖中低压管路的主要品类。</p>
          </div>
          <div class="rt">
            <router-link to="/markets" class="sec-more arrow-shift">产品谱系<QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="scenes" v-reveal.stagger>
          <router-link v-for="s in SCENES" :key="s.name" to="/markets" class="sc">
            <div class="sc-hd">
              <span class="ic"><QxIcon :name="s.icon" /></span>
              <strong>{{ s.name }}</strong>
            </div>
            <p>{{ s.desc }}</p>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ========== 9. 供需大厅 ========== -->
    <section class="sec hv">
      <div class="wrap">
        <div class="sec-hd" v-reveal>
          <div class="lt">
            <div class="eyebrow">供需大厅 · Supply &amp; Demand</div>
            <h2>配套供需</h2>
            <p class="desc">阀门配套需求须列出公称通径、压力等级、材质、密封形式、执行标准与检验要求六项。任一项缺失，配套厂无法报价。</p>
          </div>
          <div class="rt">
            <router-link to="/trade" class="sec-more arrow-shift">进入供需大厅<QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="hv-in" v-reveal>
          <!-- 左：同心半径圈 -->
          <div class="hv-ring">
            <div class="hv-rg-hd">
              <span>挂单分布 · 按配套半径</span>
              <b>{{ TOTAL }} 条</b>
            </div>
            <svg class="hv-svg" viewBox="0 0 300 300" role="img" aria-label="挂单按配套半径分布">
              <circle cx="150" cy="150" r="132" class="rg-3" />
              <circle cx="150" cy="150" r="92" class="rg-2" />
              <circle cx="150" cy="150" r="52" class="rg-1" />
              <circle cx="150" cy="150" r="2.5" class="rg-dot" />
              <line x1="150" y1="150" x2="150" y2="98" class="rg-ln" />
              <line x1="150" y1="150" x2="238" y2="150" class="rg-ln" />
              <line x1="150" y1="150" x2="66" y2="66" class="rg-ln" />
              <text x="150" y="86" class="rg-t">30</text>
              <text x="150" y="74" class="rg-ts">公里内 · {{ CNT.near }}</text>
              <text x="252" y="147" class="rg-t">60</text>
              <text x="240" y="161" class="rg-ts">公里内 · {{ CNT.mid }}</text>
              <text x="26" y="54" class="rg-t">京津冀</text>
              <text x="26" y="68" class="rg-ts">{{ CNT.in }} 条</text>
            </svg>
            <div class="hv-rg-ft">
              <QxIcon name="route" />
              <span>
                <b>半径决定的不只是物流，更是库存与节拍。</b>
                30 公里内可按批次直送装线，整机企业不必为阀体毛坯设安全库存。
              </span>
            </div>
          </div>

          <!-- 右：规格行 -->
          <div class="hv-list">
            <div class="hv-l-hd">
              <span>图纸号</span>
              <span>需求 / 供应</span>
              <span>材质 · 公差</span>
              <span>半径</span>
              <span>用量</span>
            </div>
            <router-link v-for="d in HOT" :key="d.id" :to="`/trade/${d.id}`" class="hv-row">
              <span class="hv-draw mono">{{ d.draw }}</span>
              <span class="hv-main">
                <em>{{ d.cat }}<i v-if="d.tags[0]">{{ d.tags[0].t }}</i></em>
                <b>{{ d.title }}</b>
                <u>{{ d.org }} · {{ d.pub }}</u>
              </span>
              <span class="hv-spec">
                <b>{{ d.material }}</b>
                <em class="mono">{{ d.tol }}</em>
              </span>
              <span class="hv-rad" :class="{ near: d.radius === '60 公里内' || d.radius === '30 公里内' }">{{ d.radius }}</span>
              <span class="hv-qty mono">{{ d.qty }}</span>
            </router-link>

            <div class="hv-ft">
              <QxIcon name="info" />
              <span>
                目标价为整机企业或一级配套期望价，非成交价；平台不代报价、不收居间费。
                <router-link to="/trade">看全部 {{ TOTAL }} 条 →</router-link>
              </span>
              <router-link to="/trade/publish" class="hv-pub">发布需求 <QxIcon name="arrow" /></router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== 10. 检测与出海 ========== -->
    <section class="sec">
      <div class="wrap">
        <div class="sec-hd" v-reveal>
          <div class="lt">
            <div class="eyebrow">检测与出海 · Testing &amp; Export</div>
            <h2>检测、通道与出口</h2>
            <p class="desc">津南区两家阀门检验检测机构承担型式试验与出厂检验，滨海新区依托天津港承接外向型订单与特种工况阀门出口。</p>
          </div>
          <div class="rt">
            <router-link to="/export" class="sec-more arrow-shift">出海通道<QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="g3" v-reveal.stagger>
          <div class="pnl">
            <div class="pnl-hd"><h3>阀门检验检测</h3><span class="sub">津南区 2 家</span></div>
            <div class="pnl-bd">
              <p>津南区产品质量监督检验所、天津卓越检验检测两家机构承担阀门型式试验与出厂检验，覆盖壳体强度试验、密封试验与材质复验，按 GB/T 13927 执行。</p>
            </div>
          </div>
          <div class="pnl">
            <div class="pnl-hd"><h3>港口外贸通道</h3><span class="sub">滨海新区</span></div>
            <div class="pnl-bd">
              <p>滨海新区依托天津港承接外向型高端阀门与特种工况订单。高压锻钢清管阀、全焊接球阀已纳入天津市首台（套）重大技术装备推广应用指导目录（2025 版）。</p>
            </div>
          </div>
          <div class="pnl">
            <div class="pnl-hd"><h3>区域品牌与商会</h3><span class="sub">小站阀门</span></div>
            <div class="pnl-bd">
              <p>津南区正筹建小站阀门产业商会，并推动「小站阀门」集体商标注册，以区域品牌承接集群企业的对外订单。代表企业出口 100 多个国家和地区。</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== 11. 产业资讯 ========== -->
    <section class="sec bg2">
      <div class="wrap">
        <div class="sec-hd" v-reveal>
          <div class="lt">
            <div class="eyebrow">产业资讯 · News</div>
            <h2>产业资讯</h2>
            <p class="desc">行业动态、政策公告与集群事件。内容标注来源与日期。</p>
          </div>
          <div class="rt">
            <router-link to="/about" class="sec-more arrow-shift">更多资讯<QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="news-grid" v-reveal.stagger>
          <router-link v-for="n in NEWS" :key="n.id" to="/about" class="news-item row-slide">
            <div class="ttl">{{ n.title }}</div>
            <div class="meta"><span class="cat">{{ n.cat }}</span><span>{{ n.date }}</span></div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ========== 12. 底部行动区 ========== -->
    <section class="cta">
      <div class="wrap cta-in">
        <div>
          <h3>让企业档案变成可用的产业资源</h3>
          <p>入驻并完善企业档案后，可发布供需、申请产业服务、提交融资需求。档案完整度越高，可获得的撮合与资金对接越精准。</p>
        </div>
        <div class="acts">
          <router-link to="/trade/publish" class="btn btn-primary btn-lg">发布需求<QxIcon name="arrow" /></router-link>
          <router-link to="/join" class="btn btn-ghost btn-lg">企业入驻</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { B, CHAIN, READS, FIRMS, SCENES, HONORS, REGIONS, NEWS } from '@/data/industry'
import { TABS, BUY, SELL, PROC, EQP } from '@/data/trade'

const BASE = import.meta.env.BASE_URL
const router = useRouter()

const kw = ref('')
const HOT_KW = ['蝶阀', '球铁阀体', '密封面', '试压', '球体', '闸阀']

function doSearch () {
  const q = kw.value.trim()
  router.push({ path: '/trade', query: q ? { q } : {} })
}
function quickSearch (k) {
  kw.value = k
  router.push({ path: '/trade', query: { q: k } })
}

/* 首页只挂四条：两条整机企业找配套、一条配套接单、一条外协。 */
const HOT = [BUY[0], BUY[1], SELL[0], PROC[0]]

const TOTAL = TABS.reduce((a, b) => a + b.count, 0)

const CNT = computed(() => {
  const all = [...BUY, ...SELL, ...PROC, ...EQP]
  return {
    near: all.filter(d => d.radius === '30 公里内').length,
    mid: all.filter(d => d.radius === '60 公里内').length,
    in: all.filter(d => d.radius === '京津冀').length
  }
})

const HIST_BAND = [
  { y: '1940', t: '当地已有阀门生产', d: '天津地区出现阀门生产作坊' },
  { y: '1956', t: '塘沽阀门厂建厂', d: '天津第一家专业阀门厂建立' },
  { y: '1958', t: '中国第一台球阀', d: '机械工业部在天津设立天津市阀门厂', hi: true },
  { y: '1980', t: '引进中线蝶阀技术', d: '研制国内第一台工业化中线蝶阀', hi: true },
  { y: '2023', t: '入选国家级集群', d: '津南区中低压阀门集群 227 家企业' },
  { y: '2026', t: '通过工信部复核', d: '83 家阀门企业为有效高新技术企业' }
]

/* 首屏 KPI 数字带：独立成段，严格对齐自行车站的「白底数字带」格式 */
const KPI = [
  { v: '227', u: '家', k: '集群阀门企业', src: '2026 · 工信部复核' },
  { v: '15', u: '% 以上', k: '全国中低压阀门份额', src: '行业协会测算' },
  { v: '30—40', u: '%', k: '蝶阀单品份额', src: '行业协会测算' },
  { v: '4000', u: '余种', k: '产品规格', src: '30 多类 · 200 多个系列' },
  { v: '60', u: '余年', k: '产业沿革', src: '1940 年起 · 津南区' }
]

/* 首屏右侧三大板块：pct 按相对规模折算，只表达「各板块体量」，
   数字与 REGIONS 数据源保持一致，不另造口径 */
const PLATES = [
  { key: 'xiaozhan', name: '津南 · 小站镇', stat: '227 家 · 份额 15%+', pct: 100 },
  { key: 'beichen', name: '北辰 · 通用阀配套', stat: '标准化产品 · 响应快', pct: 68 },
  { key: 'binhai', name: '滨海 · 港口外贸', stat: '出口 100 多个国家', pct: 46 }
]

/* 首屏主视觉轮播：铸造 → 机加工 → 装配 → 试压，四段各一张实景 */
const SLIDES = [
  { src: 'img/shot-1.jpg', title: '铸造与阀体毛坯', desc: '小站镇 · 砂型铸造与精密铸造现场', alt: '阀门铸造车间熔炼与造型作业' },
  { src: 'img/shot-2.jpg', title: '机加工与密封面', desc: '法兰面 · 阀座密封面数控加工', alt: '阀门机加工数控车间实景' },
  { src: 'img/shot-3.jpg', title: '装配与试压', desc: '整机装配 · 壳体强度与密封试验', alt: '阀门装配与试压岗位' },
  { src: 'img/shot-5.jpg', title: '成品与发运', desc: '成品阀门涂装 · 仓储与发运', alt: '成品阀门仓储与发运' }
]

const DURATION = 5200
const slide = ref(0)
const paused = ref(false)
let slideTimer = null

function goSlide (i) { slide.value = i; restartTimer() }
function restartTimer () {
  clearInterval(slideTimer)
  if (!paused.value) slideTimer = setInterval(() => {
    slide.value = (slide.value + 1) % SLIDES.length
  }, DURATION)
}

onMounted(() => {
  restartTimer()
  const el = document.querySelector('.hero')
  if (el) {
    el.addEventListener('mouseenter', () => { paused.value = true; clearInterval(slideTimer) })
    el.addEventListener('mouseleave', () => { paused.value = false; restartTimer() })
  }
})
onUnmounted(() => clearInterval(slideTimer))
</script>
