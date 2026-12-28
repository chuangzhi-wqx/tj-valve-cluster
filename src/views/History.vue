<template>
  <div class="page">
    <div class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>产业史</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>产业发展历程</h1>
            <p>
              天津阀门工业起于 1940 年当地的阀门生产作坊，经塘沽阀门厂、天津市阀门厂，
              形成以球阀与中线蝶阀为技术源头的产品体系。以下按时间顺序列出影响产业走向的关键事件。
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="wrap py">
      <!-- 三个阶段摘要 -->
      <div class="phases">
        <div v-for="p in PHASES" :key="p.t" class="ph" :class="p.tone">
          <span class="yr">{{ p.yr }}</span>
          <strong>{{ p.t }}</strong>
          <p>{{ p.d }}</p>
        </div>
      </div>

      <!-- 纵向时间线 -->
      <div class="tl">
        <div class="tl-line" />
        <div
          v-for="(h, i) in HISTORY"
          :key="h.y + i"
          class="tl-it"
          :class="h.tone"
        >
          <div class="tl-y">
            <span>{{ h.y }}</span>
          </div>
          <div class="tl-b">
            <h3>{{ h.t }}</h3>
            <p>{{ h.d }}</p>
          </div>
        </div>
      </div>

      <!-- 读法 -->
      <div class="read-note">
        <div class="rn-hd">
          <span class="sec-no">阶段特征</span>
          <h2>三个阶段的产业含义</h2>
        </div>
        <div class="g3">
          <div class="pnl">
            <div class="pnl-hd"><h3>标准化起点与球阀技术源头</h3></div>
            <div class="pnl-bd">
              <p class="rnp">
                1956 年塘沽阀门厂成立，阀门生产从作坊转向工业化；1958 年天津市阀门厂设立，
                中国第一台球阀在此诞生。这一阶段奠定了天津阀门的产品标准与球阀技术源头，
                企业数量少，但技术路线由此确立。
              </p>
            </div>
          </div>
          <div class="pnl">
            <div class="pnl-hd"><h3>蝶阀优势品类与集群聚集</h3></div>
            <div class="pnl-bd">
              <p class="rnp">
                1980 年引进美国马克公司中线蝶阀技术，研制出国内第一台工业化中线蝶阀，
                蝶阀此后成为天津阀门的优势品类。1990 年代小站镇一批阀门企业相继成立，
                铸造、机加工、装配的分工逐步形成，集群雏形出现。
              </p>
            </div>
          </div>
          <div class="pnl">
            <div class="pnl-hd"><h3>专精特新培育与国家级集群认定</h3></div>
            <div class="pnl-bd">
              <p class="rnp">
                2010 年代起集群企业陆续申报专精特新、高新技术企业与市级著名商标，产品向中高端与特种工况延伸。
                2023 年入选工业和信息化部中小企业特色产业集群，2026 年通过复核，
                集群企业 227 家，约 80% 集中在小站镇。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
import { HISTORY } from '@/data/industry'

const PHASES = [
  { yr: '1940—1957', t: '作坊起步与工业化建厂', tone: 'up', d: '当地出现阀门生产作坊，1956 年塘沽阀门厂成立，生产转向工业化。' },
  { yr: '1958—1989', t: '球阀源头与蝶阀引进', tone: 'down', d: '1958 年中国第一台球阀诞生，1980 年引进中线蝶阀技术形成优势品类。' },
  { yr: '1990—2026', t: '集群聚集与国家级认定', tone: 'turn', d: '小站镇企业聚集，2023 年入选国家级中小企业特色产业集群，2026 年通过复核。' }
]
</script>

<style lang="scss" scoped>
.py { padding: 26px 0 54px; }

/* 三阶段 */
.phases {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
  margin-bottom: 34px;
}
.ph { background: var(--surface); padding: 16px 18px 15px; border-top: 2px solid var(--line-3); }
.ph.up { border-top-color: var(--ok); }
.ph.down { border-top-color: var(--warn); }
.ph.turn { border-top-color: var(--accent); }
.ph .yr {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .4px;
  color: var(--ink-400);
}
.ph strong {
  display: block;
  margin-top: 7px;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -.3px;
  color: var(--ink-900);
}
.ph p { margin-top: 7px; font-size: 11.5px; line-height: 1.7; color: var(--ink-500); }

/* 时间线 */
.tl { position: relative; padding-left: 92px; }
.tl-line {
  position: absolute;
  left: 66px; top: 6px; bottom: 20px;
  width: 1px;
  background: var(--line-2);
}
.tl-it { position: relative; padding-bottom: 22px; }
.tl-it:last-child { padding-bottom: 0; }
.tl-y {
  position: absolute;
  left: -92px;
  top: 1px;
  width: 66px;
  text-align: right;
  padding-right: 20px;
}
.tl-y span {
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--ink-400);
  letter-spacing: -.2px;
}
/* 节点方点 */
.tl-it::before {
  content: '';
  position: absolute;
  left: -30px; top: 6px;
  width: 7px; height: 7px;
  background: var(--line-3);
  z-index: 1;
}
.tl-it.peak::before { background: var(--primary); box-shadow: 0 0 0 3px var(--primary-050); }
.tl-it.turn::before { background: var(--accent); box-shadow: 0 0 0 3px var(--accent-050); }
.tl-it.down::before { background: var(--warn); }
.tl-it.now::before { background: var(--ok); box-shadow: 0 0 0 3px var(--ok-050); }

.tl-b {
  background: var(--surface);
  border: 1px solid var(--line-2);
  padding: 15px 18px 14px;
  border-left: 2px solid var(--line-2);
}
.tl-it.peak .tl-b { border-left-color: var(--primary); }
.tl-it.turn .tl-b { border-left-color: var(--accent); background: linear-gradient(90deg, var(--accent-050), var(--surface) 40%); }
.tl-it.down .tl-b { border-left-color: var(--warn); }
.tl-it.now .tl-b { border-left-color: var(--ok); }
.tl-b h3 { font-size: 16px; letter-spacing: -.4px; }
.tl-b p { margin-top: 7px; font-size: 12.5px; line-height: 1.82; color: var(--ink-500); }

/* 读法 */
.read-note { margin-top: 38px; }
.rn-hd .sec-no {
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
.rn-hd h2 { font-size: 23px; letter-spacing: -.7px; margin-bottom: 18px; }
.rnp { font-size: 12.5px; line-height: 1.85; color: var(--ink-500); }

@media (max-width: 980px) {
  .py { padding: 18px 0 44px; }
  .phases { grid-template-columns: minmax(0, 1fr); margin-bottom: 26px; }
  .tl { padding-left: 74px; }
  .tl-line { left: 52px; }
  .tl-y { left: -74px; width: 52px; padding-right: 16px; }
  .tl-it::before { left: -25px; }
  .tl-b { padding: 12px 15px 12px; }
  .tl-b h3 { font-size: 14.5px; }
  .tl-b p { font-size: 12px; line-height: 1.78; }
  .rn-hd h2 { font-size: 20px; }
}
@media (max-width: 680px) {
  .tl { padding-left: 0; }
  .tl-line { display: none; }
  .tl-y { position: static; width: auto; text-align: left; padding: 0 0 6px; }
  .tl-it::before { display: none; }
  .tl-it .tl-y span {
    display: inline-block;
    padding: 2px 7px;
    background: var(--primary);
    color: #fff;
    font-size: 11px;
  }
}
</style>
