<template>
  <div class="page">
    <div class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>检测与出海</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>检测、通道与出口</h1>
            <p>
              阀门出海依赖三类基础设施：可采信的检验检测机构、可直达海外市场的港口通道、
              可对接整机厂与境外采购商的展会与外贸渠道。天津在这三项上均有布局。
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="wrap py">
      <!-- 出口数据 -->
      <div class="exp-top">
        <div class="et-main">
          <span class="lb">2025 年集群阀门产品出口额（集群口径估算）</span>
          <div class="vv">
            <b>72</b>
            <span class="u">亿元</span>
            <span class="ch">连续五年上行</span>
          </div>
          <p class="bs">
            产品经天津港发运，覆盖 {{ B.exportCountries }} 余个国家和地区。
            出口以中低压闸阀、截止阀、蝶阀与球阀为主，特种工况阀门随整机与工程总包出口。
          </p>
        </div>
        <div class="et-side">
          <div class="es">
            <span class="k">出口国家和地区</span>
            <b>{{ B.exportCountries }}+</b>
            <i>个 · 代表企业口径</i>
          </div>
          <div class="es">
            <span class="k">产品规格</span>
            <b>{{ B.specs }}+</b>
            <i>种 · 30 多类 200 多个系列</i>
          </div>
          <div class="es">
            <span class="k">检验检测机构</span>
            <b>{{ B.testBodies }}</b>
            <i>家 · 津南区型式试验机构</i>
          </div>
        </div>
      </div>

      <!-- 三条通道 -->
      <div class="channels">
        <div class="chn">
          <div class="chn-no">01</div>
          <h3>检验检测</h3>
          <p>
            津南区两家阀门检验检测机构承担集群企业的型式试验与出厂检验。
            壳体强度试验、密封性能试验、材质复验与无损检测均可在本地完成，
            对应 GB/T 13927、GB/T 12385 与 API 598 等标准，企业不必将样件外送。
          </p>
          <div class="chn-tags">
            <span>壳体强度试验</span><span>密封性能试验</span><span>材质复验</span>
          </div>
        </div>
        <div class="chn">
          <div class="chn-no">02</div>
          <h3>港口通道</h3>
          <p>
            天津港是京津冀及三北地区的海上门户，集装箱与件杂货码头承接阀门产品出运。
            阀门按普通工业品申报，按整柜或拼箱发运，重货按重量计费。
            滨海新区的港口外贸企业承接特种阀门的出口代理与海外售后。
          </p>
          <div class="chn-tags">
            <span>集装箱与件杂货</span><span>整柜 / 拼箱</span><span>港口外贸代理</span>
          </div>
        </div>
        <div class="chn">
          <div class="chn-no">03</div>
          <h3>展会与外贸</h3>
          <p>
            阀门企业通过国际流体机械展、水处理展与境外专业展会承接订单，
            并由外贸代理与境外采购商对接。集群筹建小站阀门产业商会、
            推动「小站阀门」集体商标注册，以区域品牌统一对外承接订单。
          </p>
          <div class="chn-tags">
            <span>专业展会</span><span>外贸代理</span><span>小站阀门集体商标</span>
          </div>
        </div>
      </div>

      <!-- 出海路线 -->
      <div class="route-box">
        <div class="rb-hd">
          <span class="sec-no">出海路线</span>
          <h2>从阀门工厂到海外市场</h2>
        </div>
        <div class="route">
          <div v-for="(r, i) in ROUTE" :key="r.n" class="rt">
            <div class="rt-n">{{ String(i + 1).padStart(2, '0') }}</div>
            <strong>{{ r.n }}</strong>
            <p>{{ r.d }}</p>
          </div>
        </div>
      </div>

      <!-- 市场分布 -->
      <div class="mkts">
        <div class="mk-hd">
          <span class="sec-no">市场结构</span>
          <h2>出口市场</h2>
          <p>以下为公开报道中反复出现的区域方向，非精确份额统计。</p>
        </div>
        <div class="mk-g">
          <div v-for="m in MARKETS" :key="m.n" class="mk">
            <span class="mn">{{ m.n }}</span>
            <span class="md">{{ m.d }}</span>
          </div>
        </div>
      </div>

      <div class="note info" style="margin-top: 22px">
        <QxIcon name="info" />
        <span>
          <b>口径说明：</b>72 亿元为集群阀门企业出口额估算值（集群口径），
          100 余个国家和地区为代表企业出口覆盖范围（企业口径），两者统计范围不同，不可互推。
          出口额仅用于说明外销范围扩大趋势，具体年份以海关正式统计为准。
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
import { B } from '@/data/industry'

const ROUTE = [
  { n: '出厂检验', d: '阀门在工厂完成壳体强度与密封试验，样件可就近送津南区检测机构做型式试验。' },
  { n: '包装与集港', d: '阀门按口径与重量选用木箱或托盘包装，经公路运抵天津港集装箱或件杂货码头。' },
  { n: '报关出运', d: '按普通工业品报关，整柜或拼箱发运；特种工况阀门随工程总包设备一并出运。' },
  { n: '海外交付', d: '经天津港航线通达欧洲、中东、东南亚、非洲与南美等 100 余个国家和地区。' }
]

const MARKETS = [
  { n: '欧洲', d: '蝶阀、闸阀与暖通配套阀门' },
  { n: '中东', d: '石油与天然气用球阀、闸阀' },
  { n: '东南亚', d: '给排水与市政管网阀门' },
  { n: '非洲', d: '基础设施配套闸阀、截止阀' },
  { n: '南美', d: '工业管路用球阀与止回阀' },
  { n: '中亚', d: '供热与输油管线配套阀门' }
]
</script>

<style lang="scss" scoped>
.py { padding: 24px 0 54px; }

.exp-top {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.et-main { background: var(--surface); padding: 20px 24px 18px; }
.et-main .lb { font-family: var(--mono); font-size: 10.5px; letter-spacing: 1.1px; color: var(--ink-400); }
.et-main .vv { display: flex; align-items: baseline; gap: 8px; margin-top: 8px; }
.et-main .vv b {
  font-family: var(--mono);
  font-size: 42px;
  font-weight: 700;
  letter-spacing: -2px;
  line-height: 1;
  color: var(--primary);
}
.et-main .vv .u { font-size: 13px; color: var(--ink-500); }
.et-main .vv .ch {
  font-family: var(--mono);
  font-size: 12px;
  padding: 2px 7px;
  background: var(--accent-050);
  color: var(--accent-ink);
  font-weight: 700;
}
.et-main .bs { margin-top: 11px; font-size: 12px; line-height: 1.75; color: var(--ink-500); max-width: 460px; }

.et-side {
  background: var(--surface);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background-color: var(--line);
}
.es { background: var(--surface); padding: 16px 14px; }
.es .k { display: block; font-size: 10.5px; color: var(--ink-400); line-height: 1.4; }
.es b {
  display: block;
  margin-top: 7px;
  font-family: var(--mono);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -1px;
  color: var(--ink-900);
}
.es i { display: block; margin-top: 3px; font-style: normal; font-size: 9.5px; color: var(--ink-400); }

/* 三条通道 */
.channels {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.chn { background: var(--surface); padding: 19px 20px 17px; }
.chn-no {
  font-family: var(--mono);
  font-size: 11px;
  font-weight: 700;
  color: var(--accent-ink);
  letter-spacing: .5px;
}
.chn h3 { margin-top: 8px; font-size: 16px; letter-spacing: -.4px; }
.chn p { margin-top: 9px; font-size: 12px; line-height: 1.84; color: var(--ink-500); }
.chn-tags { margin-top: 12px; display: flex; flex-wrap: wrap; gap: 5px; }
.chn-tags span {
  font-family: var(--mono);
  font-size: 9.5px;
  padding: 2px 6px;
  background: var(--bg-2);
  border: 1px solid var(--line);
  color: var(--ink-600);
}

/* 路线 */
.route-box { margin-top: 32px; }
.rb-hd .sec-no {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 1.4px;
  color: var(--accent-ink);
  margin-bottom: 8px;
  font-weight: 600;
}
.rb-hd .sec-no::before { content: ''; width: 16px; height: 2px; background: var(--accent); }
.rb-hd h2 { font-size: 22px; letter-spacing: -.7px; }

.route {
  margin-top: 15px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.rt {
  background: var(--surface);
  padding: 15px 16px 14px;
  position: relative;
}
.rt-n {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-400);
  letter-spacing: .6px;
}
.rt strong {
  display: block;
  margin-top: 6px;
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: -.3px;
  color: var(--ink-900);
}
.rt p { margin-top: 7px; font-size: 11.5px; line-height: 1.72; color: var(--ink-500); }

/* 市场 */
.mkts { margin-top: 32px; }
.mk-hd .sec-no {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 1.4px;
  color: var(--accent-ink);
  margin-bottom: 8px;
  font-weight: 600;
}
.mk-hd .sec-no::before { content: ''; width: 16px; height: 2px; background: var(--accent); }
.mk-hd h2 { font-size: 22px; letter-spacing: -.7px; }
.mk-hd p { margin-top: 7px; font-size: 12px; color: var(--ink-400); }

.mk-g {
  margin-top: 15px;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.mk { background: var(--surface); padding: 13px 12px; }
.mk .mn { display: block; font-size: 13px; font-weight: 800; letter-spacing: -.2px; color: var(--ink-900); }
.mk .md { display: block; margin-top: 4px; font-size: 10.5px; line-height: 1.55; color: var(--ink-400); }

@media (max-width: 980px) {
  .py { padding: 16px 0 44px; }
  .exp-top { grid-template-columns: minmax(0, 1fr); }
  .et-main { padding: 16px 18px 15px; }
  .et-main .vv b { font-size: 34px; }
  .channels { grid-template-columns: minmax(0, 1fr); }
  .chn { padding: 15px 16px 14px; }
  .route { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .mk-g { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .rb-hd h2, .mk-hd h2 { font-size: 19px; }
}
@media (max-width: 680px) {
  .et-side { grid-template-columns: minmax(0, 1fr); }
  .route { grid-template-columns: minmax(0, 1fr); }
  .mk-g { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
