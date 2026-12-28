<template>
  <div class="page">
    <div class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>产业链</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>产业链</h1>
            <p>
              阀门按管路配套，阀体毛坯、密封面加工、装配试压三段衔接，任一环节的精度不足都会影响整机出厂合格率。
              小站镇 30 公里半径内，铸造与机加工企业可在当日送样、次日批量交付。
            </p>
          </div>
          <div class="pg-actions">
            <router-link to="/firms" class="btn btn-outline btn-sm">
              <QxIcon name="search" />按环节找企业
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div class="wrap py">
      <!-- 总览：横向四段 + 配比 -->
      <div class="ov">
        <div class="ov-bar">
          <div
            v-for="(c, i) in CHAIN"
            :key="c.id"
            class="ov-seg"
            :class="{ hi: c.highlight }"
            :style="{ flex: SEG[i] }"
            @click="jump(c.id)"
          >
            <span class="no">{{ c.no }}</span>
            <strong>{{ c.name }}</strong>
            <span class="fg">{{ c.firms }} 家</span>
          </div>
        </div>
        <div class="ov-note">
          <QxIcon name="info" />
          <span>
            条宽按各层主体数量示意，<b>非产值占比</b>。检测与外贸层以检测机构与外贸服务为主，
            与生产企业的口径不同，单列说明。
          </span>
        </div>
      </div>

      <!-- 分层详解 -->
      <section
        v-for="c in CHAIN"
        :id="c.id"
        :key="c.id"
        class="layer"
        :class="{ hi: c.highlight }"
      >
        <div class="ly-hd">
          <div class="ly-t">
            <span class="no">{{ c.no }}</span>
            <h2>{{ c.name }}</h2>
            <span class="en">{{ c.en }}</span>
          </div>
          <div class="ly-fg">
            <b>{{ c.firms }}</b>
            <i>家企业</i>
          </div>
        </div>

        <p class="ly-d">{{ c.desc }}</p>

        <div class="ly-items">
          <span v-for="it in c.items" :key="it">{{ it }}</span>
        </div>

        <div class="ly-key">
          <span class="kl">关键位</span>
          <strong>{{ c.key }}</strong>
        </div>

        <div v-if="c.id === 'casting'" class="ly-extra">
          <div class="ex-card">
            <span class="ex-lb">主要工艺</span>
            <strong>砂型铸造 / 精密铸造 / 消失模</strong>
            <p>灰铸铁、球墨铸铁与铸钢阀体毛坯，壁厚均匀性与内部缺陷控制决定耐压等级。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">材质体系</span>
            <strong>HT250 / QT450-10 / WCB</strong>
            <p>市政与建筑管路以灰铸铁与球墨铸铁为主，工业与油气管路采用铸钢与锻钢。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">半径</span>
            <strong>小站镇 30 公里供货半径</strong>
            <p>覆盖津南区小站镇、北闸口与津南区其他区域，铸件当日可送样。</p>
          </div>
        </div>

        <div v-if="c.id === 'machining'" class="ly-extra">
          <div class="ex-card">
            <span class="ex-lb">关键工序</span>
            <strong>法兰面 / 阀座密封面 / 阀杆孔</strong>
            <p>密封面粗糙度 Ra0.8、同轴度 ±0.02mm 是零泄漏的核心指标。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">设备配置</span>
            <strong>卧式加工中心与专用机床</strong>
            <p>大口径阀体采用落地镗铣，中小口径采用数控车铣复合与专用密封面磨床。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">分工</span>
            <strong>北辰区承接通用阀配套加工</strong>
            <p>北辰区以通用阀的配套加工与工序协作为主，与津南小站形成上下游衔接。</p>
          </div>
        </div>

        <div v-if="c.id === 'assembly'" class="ly-extra">
          <div class="ex-card">
            <span class="ex-lb">试验标准</span>
            <strong>GB/T 13927 / GB/T 12385</strong>
            <p>壳体强度试验与密封试验按标准逐台进行，蝶阀与球阀对应 API 598 亦可执行。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">记录留存</span>
            <strong>逐台试压并留存记录</strong>
            <p>每台阀门出厂前留存试压曲线与出厂编号，用于追溯与工程验收。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">品类覆盖</span>
            <strong>闸阀 / 蝶阀 / 截止阀 / 球阀</strong>
            <p>止回阀与市政配套阀门同步装配，口径覆盖 DN40—DN2000。</p>
          </div>
        </div>

        <div v-if="c.id === 'trade'" class="ly-extra">
          <div class="ex-card">
            <span class="ex-lb">检测</span>
            <strong>津南区两家检验检测机构</strong>
            <p>津南区产品质量监督检验所、天津卓越检验检测承担型式试验与材质复验。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">外贸</span>
            <strong>滨海新区港口外贸与特种阀</strong>
            <p>依托天津港承接外向型订单，高压锻钢清管阀与全焊接球阀纳入首台（套）目录。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">品牌</span>
            <strong>小站阀门集体商标</strong>
            <p>集群筹建小站阀门产业商会并推动集体商标注册，以区域品牌统一对外承接订单。</p>
          </div>
        </div>
      </section>

      <!-- 60 公里配套圈 -->
      <div class="circle">
        <div class="cc-l">
          <span class="sec-no">半径优势</span>
          <h2>小站镇 30 公里最优供货半径</h2>
          <p>
            一套阀门需要的配套里，大到 DN2000 阀体毛坯、蝶板与支架，小到密封圈、阀杆螺母与紧固件，
            30 公里半径内都能找到配套企业。
          </p>
          <p>
            这个半径覆盖津南区小站镇、北闸口，60 公里内延伸至北辰区与滨海新区。
            半径之内可按工程交付节拍多批次直送装配现场，整机企业不必设大额备件库存。
          </p>
        </div>
        <div class="cc-r">
          <div class="ring">
            <div class="ring-in">
              <div class="ri-c">
                <b>{{ B.firms }}</b>
                <span>家集群企业</span>
                <em>本地配套</em>
              </div>
            </div>
            <span class="rl rl-1">阀体毛坯</span>
            <span class="rl rl-2">密封面加工</span>
            <span class="rl rl-3">阀杆</span>
            <span class="rl rl-4">蝶板</span>
            <span class="rl rl-5">密封圈</span>
            <span class="rl rl-6">紧固件</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import QxIcon from '@/components/QxIcon.vue'
import { CHAIN, B } from '@/data/industry'

const SEG = [1.45, 1.1, 0.9, 0.95]
const route = useRoute()

function jump (id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
  if (route.hash) {
    setTimeout(() => {
      document.querySelector(route.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }
})
</script>

<style lang="scss" scoped>
.py { padding: 24px 0 54px; }

/* 总览 */
.ov { margin-bottom: 30px; }
.ov-bar {
  display: flex;
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.ov-seg {
  background: var(--surface);
  padding: 14px 16px 13px;
  cursor: pointer;
  min-width: 0;
  transition: background .15s;
}
.ov-seg:hover { background: var(--bg-2); }
.ov-seg .no {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-400);
  letter-spacing: .6px;
}
.ov-seg strong {
  display: block;
  margin-top: 5px;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -.4px;
  color: var(--ink-900);
}
.ov-seg .fg {
  display: block;
  margin-top: 5px;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--ink-400);
}
.ov-seg.hi { background: var(--primary); }
/* 压在 primary #1B5E4A 上的两行小字。
   原来 .52 / .62：primary 上分别只有 3.17 和 3.84 —— 都读不清。
   这个色块是全页唯一的强调格（表示「这一层是本地最强的环节」），
   它里面的字更需要看清，不能比周围更糊。
   提到 .72（4.60）/ .75（4.85）：一个刚好过线，一个留余量。 */
.ov-seg.hi .no { color: rgba(255, 255, 255, .72); }
.ov-seg.hi strong { color: #fff; }
.ov-seg.hi .fg { color: rgba(255, 255, 255, .78); }
.ov-seg.hi:hover { background: var(--primary-2); }

.ov-note {
  margin-top: 10px;
  display: flex;
  gap: 8px;
  font-size: 11.5px;
  line-height: 1.7;
  color: var(--ink-400);
}
.ov-note .qx-icon { width: 13px; height: 13px; flex-shrink: 0; margin-top: 2px; }
.ov-note b { color: var(--ink-700); }

/* 分层 */
.layer {
  background: var(--surface);
  border: 1px solid var(--line-2);
  padding: 20px 22px 18px;
  margin-bottom: 14px;
  scroll-margin-top: 74px;
}
.layer.hi { border-color: var(--primary-200); border-left: 3px solid var(--primary); }

.ly-hd {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}
.ly-t { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
.ly-t .no {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--accent-ink);
  font-weight: 700;
}
.ly-t h2 { font-size: 21px; letter-spacing: -.7px; }
.ly-t .en {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .9px;
  text-transform: uppercase;
  color: var(--ink-400);
}
.ly-fg { text-align: right; flex-shrink: 0; }
.ly-fg b {
  font-family: var(--mono);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -1px;
  color: var(--primary);
  line-height: 1;
}
.ly-fg i {
  display: block;
  margin-top: 3px;
  font-style: normal;
  font-size: 10.5px;
  color: var(--ink-400);
}

.ly-d {
  margin-top: 12px;
  font-size: 13px;
  line-height: 1.86;
  color: var(--ink-600);
  max-width: 780px;
}

.ly-items {
  margin-top: 13px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ly-items span {
  padding: 3px 9px;
  background: var(--bg-2);
  border: 1px solid var(--line);
  font-size: 11.5px;
  color: var(--ink-600);
}

.ly-key {
  margin-top: 13px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.ly-key .kl {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .6px;
  padding: 2px 7px;
  background: var(--accent);
  color: #0c2b22;
  font-weight: 700;
}
.ly-key strong { font-size: 12.5px; font-weight: 700; color: var(--ink-800); }

.ly-extra {
  margin-top: 16px;
  padding-top: 15px;
  border-top: 1px dashed var(--line-2);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.ex-card { border-left: 2px solid var(--accent); padding-left: 11px; }
.ex-lb {
  display: block;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .7px;
  color: var(--accent-ink);
  margin-bottom: 5px;
}
.ex-card strong { display: block; font-size: 12.5px; font-weight: 700; color: var(--ink-900); line-height: 1.45; }
.ex-card p { margin-top: 5px; font-size: 11.5px; line-height: 1.7; color: var(--ink-500); }

/* 小站镇 30 公里最优供货半径 */
.circle {
  margin-top: 30px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 34px;
  align-items: center;
  padding: 26px 28px;
  background: var(--deep);
  color: rgba(255, 255, 255, .6);
}
.cc-l .sec-no {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 1.4px;
  color: var(--accent);
  margin-bottom: 8px;
  font-weight: 600;
}
.cc-l .sec-no::before { content: ''; width: 16px; height: 2px; background: var(--accent); }
.cc-l h2 { font-size: 22px; letter-spacing: -.8px; color: #fff; }
.cc-l p {
  margin-top: 10px;
  font-size: 12.5px;
  line-height: 1.85;
  color: rgba(255, 255, 255, .52);
  max-width: 520px;
}

.ring {
  position: relative;
  width: 240px;
  height: 240px;
  margin: 0 auto;
  border-radius: 50%;
  border: 1px dashed rgba(47, 143, 114, .35);
  display: grid;
  place-items: center;
}
.ring::before {
  content: '';
  position: absolute;
  inset: 26px;
  border-radius: 50%;
  border: 1px solid rgba(47, 143, 114, .18);
}
.ring-in {
  width: 118px; height: 118px;
  border-radius: 50%;
  background: rgba(47, 143, 114, .14);
  border: 1px solid rgba(47, 143, 114, .45);
  display: grid;
  place-items: center;
  text-align: center;
}
.ri-c b {
  display: block;
  font-family: var(--mono);
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -1.5px;
  color: var(--accent);
  line-height: 1;
}
.ri-c span { display: block; font-size: 11px; color: rgba(255, 255, 255, .7); margin-top: 4px; }
.ri-c em {
  display: block;
  font-style: normal;
  font-size: 9.5px;
  letter-spacing: .7px;
  color: rgba(255, 255, 255, .5);
  margin-top: 2px;
}
.rl {
  position: absolute;
  font-size: 10.5px;
  color: rgba(255, 255, 255, .62);
  padding: 2px 7px;
  background: rgba(255, 255, 255, .07);
  border: 1px solid rgba(255, 255, 255, .12);
  white-space: nowrap;
}
.rl-1 { top: 4px; left: 50%; transform: translateX(-50%); }
.rl-2 { top: 50px; right: -10px; }
.rl-3 { bottom: 50px; right: -6px; }
.rl-4 { bottom: 4px; left: 50%; transform: translateX(-50%); }
.rl-5 { bottom: 50px; left: -4px; }
.rl-6 { top: 50px; left: -10px; }

@media (max-width: 980px) {
  .py { padding: 18px 0 44px; }
  .ov-seg { flex: 1 1 46% !important; }
  .layer { padding: 16px 16px 15px; }
  .ly-t h2 { font-size: 18px; }
  .ly-fg b { font-size: 20px; }
  .ly-d { font-size: 12.5px; line-height: 1.8; }
  .ly-extra { grid-template-columns: minmax(0, 1fr); gap: 10px; }
  .circle { grid-template-columns: minmax(0, 1fr); gap: 22px; padding: 20px; }
  .cc-l h2 { font-size: 19px; }
  .ring { width: 210px; height: 210px; }
}
@media (max-width: 680px) {
  .ov-seg { flex: 1 1 100% !important; }
  .ring { width: 186px; height: 186px; }
  .ring-in { width: 96px; height: 96px; }
  .ri-c b { font-size: 26px; }
}
</style>
