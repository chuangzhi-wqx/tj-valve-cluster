<template>
  <section class="pg-head">
    <div class="wrap">
      <div class="pg-crumb">
        <router-link to="/">首页</router-link><QxIcon name="chev" />
        <router-link to="/finance">金融赋能</router-link><QxIcon name="chev" />
        <span>超级链主</span>
      </div>
      <div class="pg-head-row">
        <div class="lt">
          <h1>超级链主名录</h1>
          <p>天津阀门产业链以整机装配企业为采购核心，整机厂承接订单后向铸造与机加工配套分派阀体毛坯、密封面加工与装配试压的工序。整机企业与一级配套的订单与结算节奏，直接影响上游配套企业的现金流。本名录中的链主，指对本地配套企业具备稳定下单与结算能力的主体。</p>
        </div>
        <div class="pg-actions">
          <router-link to="/finance/apply" class="btn btn-primary btn-sm">提交融资需求 <QxIcon name="arrow" /></router-link>
        </div>
      </div>
    </div>
  </section>

  <section class="wrap" style="padding-top:24px;padding-bottom:52px">

    <!-- 链主的判定口径：先说清「凭什么算链主」 -->
    <div class="pnl" style="margin-bottom:22px">
      <div class="pnl-hd">
        <h3>链主认定口径</h3>
        <span class="sub">四个条件同时满足</span>
      </div>
      <div class="pnl-bd">
        <div class="crit">
          <div class="c">
            <span class="cn">01</span>
            <b>年采购规模</b>
            <span>年采购阀门及配套件金额在 2 亿元以上，或年铸造、机加工产能折合产值 2 亿元以上。这一量级可带动周边数十家配套企业稳定排产。</span>
          </div>
          <div class="c">
            <span class="cn">02</span>
            <b>结算记录</b>
            <span>与上游有可核对的采购订单、送货单、验收单与付款记录，账期规则稳定。说不清结款的主体，凭据价值为零。</span>
          </div>
          <div class="c">
            <span class="cn">03</span>
            <b>本地采购比例</b>
            <span>阀门及配套件本地采购比例不低于 60%，与小站镇 30 公里最优供货半径相衔接。就近采购比例越高，订单与交付凭据的连续性越完整。</span>
          </div>
          <div class="c">
            <span class="cn">04</span>
            <b>合规与授权</b>
            <span>主体存续、无重大失信记录，且书面同意在授权范围内提供采购与结算信息。</span>
          </div>
        </div>
        <div class="note warn" style="margin-top:14px">
          <QxIcon name="shield" />
          <span><b>链主不承担担保责任</b>　链主提供的只是真实交易的业务背景，不承担担保、代偿、回购或差额补足责任。平台页面不出现「链主兜底」这类表述。</span>
        </div>
      </div>
    </div>

    <!-- 链主名录 -->
    <div class="sec-hd">
      <div>
        <h2>链主名录</h2>
        <p class="ds">按主营环节分组。名录只做公示与业务背景说明，不代表平台对其经营状况背书，也不构成任何交易或融资建议。</p>
      </div>
      <span class="hd-note">共 {{ LEADS.length }} 类 · 2026 年度</span>
    </div>

    <div class="lead-list">
      <div v-for="(l, i) in LEADS" :key="l.name" class="lead">
        <div class="lead-no">{{ String(i + 1).padStart(2, '0') }}</div>
        <div class="lead-main">
          <div class="lead-hd">
            <h3>{{ l.name }}</h3>
            <span class="tg pri">{{ l.ring }}</span>
            <span v-if="l.tag" class="tg">{{ l.tag }}</span>
          </div>
          <p class="lead-desc">{{ l.desc }}</p>
          <div class="lead-facts">
            <div class="lf">
              <span class="k">年采购规模</span>
              <span class="v">{{ l.volume }}</span>
            </div>
            <div class="lf">
              <span class="k">主要采购品类</span>
              <span class="v">{{ l.parts }}</span>
            </div>
            <div class="lf">
              <span class="k">结算账期</span>
              <span class="v">{{ l.term }}</span>
            </div>
            <div class="lf">
              <span class="k">带动配套企业</span>
              <span class="v">{{ l.upstream }}</span>
            </div>
          </div>
          <div class="lead-link">
            <span class="lk-t">可提供的业务背景</span>
            <span class="lk-i" v-for="x in l.proof" :key="x">{{ x }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 链主对上游意味着什么 -->
    <div class="pnl" style="margin-top:24px">
      <div class="pnl-hd">
        <h3>链主采购订单的用途</h3>
        <span class="sub">从凭据到融资的链条</span>
      </div>
      <div class="pnl-bd">
        <div class="chain-flow">
          <div class="cf">
            <span class="cf-n">链主</span>
            <b>采购订单 + 送货单</b>
            <span>品类、材质、公差、数量、交期、单价，双方确认</span>
          </div>
          <div class="cf-ar"><QxIcon name="arrow" /></div>
          <div class="cf">
            <span class="cf-n">平台</span>
            <b>整理为可核对结构</b>
            <span>在授权范围内核验并标注口径，不改动原始数据</span>
          </div>
          <div class="cf-ar"><QxIcon name="arrow" /></div>
          <div class="cf">
            <span class="cf-n">资金方</span>
            <b>作为业务背景</b>
            <span>独立判断是否准入，平台不参与授信决策</span>
          </div>
          <div class="cf-ar"><QxIcon name="arrow" /></div>
          <div class="cf">
            <span class="cf-n">配套主体</span>
            <b>获得匹配的产品</b>
            <span>不必先补一套规范财报，但需配合尽调</span>
          </div>
        </div>
      </div>
      <div class="pnl-ft">
        链主确认应付关系的范围由链主与配套主体分别确认，任一方可撤回。撤回后平台停止据此匹配，已完成的对接记录按合规要求留存。
      </div>
    </div>

    <!-- 成为链主 -->
    <div class="be-lead">
      <div class="bl-lt">
        <h3>申请加入链主名录</h3>
        <p>满足认定条件的整机企业与一级配套可申请加入链主名录。加入后，可用既有采购关系形成的凭据协助上游配套厂获得融资；
            上游资金链稳定后，链主自身的交付周期也更有保障。</p>
      </div>
      <div class="bl-rt">
        <router-link to="/contact" class="btn btn-primary">申请加入名录 <QxIcon name="arrow" /></router-link>
        <router-link to="/finance/apply" class="btn btn-outline">先提交融资需求</router-link>
      </div>
    </div>

  </section>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
import { B } from '@/data/industry'

/* 链主名录。这里不放真实企业名——名录一旦写出具体公司名，
   就变成了对某家企业的公开背书，而平台没有做过尽调。
   所以用「主体类型 + 环节 + 规模量级」描述，
   既能说明这条链上确实有这样一类主体，又不指名道姓。
   等名录正式上线、企业书面同意公示后，再换成真实名称。 */
const LEADS = [
  {
    name: '整机装配主体（A 类 · 中低压阀门整机厂）',
    ring: '整机 + 装配试压',
    tag: '本地配套率 80% 体系内',
    desc: '以闸阀、截止阀、蝶阀、球阀与止回阀的整机装配与试压为主，本地采购阀体毛坯、密封面加工件、阀杆、蝶板与密封件，产品口径覆盖 DN40—DN2000。',
    volume: '年采购 20—50 亿元',
    parts: '阀体毛坯、密封面加工件、阀杆、密封件',
    term: '60—90 天',
    upstream: '约 150—240 家',
    proof: ['采购订单', '送货单', '试压记录', '对账单']
  },
  {
    name: '整机装配主体（B 类 · 蝶阀与球阀专线）',
    ring: '整机 + 专线品类',
    tag: '蝶阀份额 30%—40%',
    desc: '聚焦中线蝶阀、双偏心蝶阀与浮动球、固定球球阀的专线制造，本地采购球墨铸铁阀体、蝶板、阀座与阀杆，产品出口至 100 多个国家和地区。',
    volume: '年采购 15—30 亿元',
    parts: '球墨铸铁阀体、蝶板、阀座',
    term: '60—120 天',
    upstream: '约 80—150 家',
    proof: ['采购合同', '入库验收单', '对账单', '发票']
  },
  {
    name: '铸造与机加工主体（C 类 · 阀体毛坯与密封面）',
    ring: '一级配套',
    tag: '二级工序的组织者',
    desc: '生产灰铸铁、球墨铸铁与铸钢阀体毛坯，并承担法兰面、阀座密封面与阀杆孔的数控加工。向整机厂交付毛坯与加工件，同时向二级配套分派砂芯、热处理与表面处理订单。',
    volume: '年采购 3—8 亿元',
    parts: '生铁、废钢、树脂砂、焊材',
    term: '30—60 天',
    upstream: '约 15—30 家',
    proof: ['采购订单', '入库单', '材质复验报告', '结算流水']
  },
  {
    name: '出口与外贸主体（D 类 · 港口外贸与特种阀）',
    ring: '外贸 + 港口集运',
    tag: '天津港港口外贸',
    desc: '承接海外中低压阀门与特种工况阀门订单，经天津港集装箱或件杂货码头出运。对上游提出出口包装、防锈与标识要求，对下游承担信用证与船期约束。',
    volume: '年出口 10—20 亿元',
    parts: '闸阀、蝶阀、球阀、特种工况阀门',
    term: '按信用证 / 提单',
    upstream: '约 25—40 家',
    proof: ['外贸合同', '报关单', '提单', '收汇凭证']
  }
]
</script>

<style scoped>
/* ---------- 认定条件 ---------- */
.crit {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 15px;
}
.c {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-left: 12px;
  border-left: 2px solid var(--line-2);
}
.cn {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--primary);
  letter-spacing: .8px;
}
.c b { font-size: 12.5px; color: var(--ink-900); }
.c span:last-child {
  font-size: 11px;
  line-height: 1.7;
  color: var(--ink-500);
}

/* ---------- 段头 ---------- */
.sec-hd {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}
.sec-hd h2 { font-size: 21px; }
.sec-hd .ds {
  margin-top: 7px;
  max-width: 660px;
  font-size: 12px;
  line-height: 1.78;
  color: var(--ink-500);
}
.hd-note {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--ink-400);
  padding-bottom: 3px;
}

/* ---------- 名录 ---------- */
.lead-list { display: flex; flex-direction: column; gap: 12px; }
.lead {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  gap: 14px;
  padding: 17px 19px;
  background: var(--surface);
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  transition: border-color .18s, box-shadow .18s;
}
.lead:hover {
  border-color: var(--primary-200);
  box-shadow: var(--shadow-sm);
}
.lead-no {
  font-family: var(--mono);
  font-size: 20px;
  font-weight: 300;
  line-height: 1.2;
  letter-spacing: -1px;
  /* 同 Index.vue 的 scene-num：--line-2 是画线的颜色，不是给字用的。
     20px 的数字用 1.42:1，读不出来。
     取 #6B7B83（白底 4.39），与 Index.vue 的 scene-num 同一档：
     两处都是「场景/链主序号」，同一语义不该有两个明度。 */
  color: #6B7B83;
}
.lead-main { min-width: 0; }
.lead-hd {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.lead-hd h3 { font-size: 14.5px; line-height: 1.4; letter-spacing: -.4px; }
.lead-desc {
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.78;
  color: var(--ink-500);
}

/* 四项事实 */
.lead-facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin-top: 13px;
  padding: 10px 0;
  border-top: 1px dashed var(--line-2);
  border-bottom: 1px dashed var(--line-2);
}
.lf {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-right: 10px;
}
.lf + .lf {
  padding-left: 12px;
  border-left: 1px solid var(--line);
}
.lf .k { font-size: 10px; letter-spacing: .4px; color: var(--ink-400); }
.lf .v {
  font-family: var(--mono);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ink-800);
  letter-spacing: -.2px;
}

/* 可提供的凭据 */
.lead-link {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 11px;
}
.lk-t {
  font-size: 10.5px;
  color: var(--ink-400);
  margin-right: 2px;
}
.lk-i {
  font-size: 10.5px;
  padding: 2px 7px;
  color: var(--ink-600);
  background: var(--bg-2);
  border-radius: var(--r-sm);
}

/* ---------- 关系链条 ---------- */
.chain-flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 22px minmax(0, 1fr) 22px minmax(0, 1fr) 22px minmax(0, 1fr);
  gap: 0;
  align-items: stretch;
}
.cf {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 13px 14px;
  background: var(--bg-2);
  border-radius: var(--r);
}
.cf-n {
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .8px;
  color: var(--primary);
}
.cf b { font-size: 12px; color: var(--ink-900); line-height: 1.45; }
.cf span:last-child {
  font-size: 10.5px;
  line-height: 1.65;
  color: var(--ink-500);
}
.cf-ar { display: flex; align-items: center; justify-content: center; }
.cf-ar .qx-icon { width: 12px; height: 12px; color: var(--ink-400); }

/* ---------- 申请加入 ---------- */
.be-lead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 26px;
  margin-top: 22px;
  padding: 22px 24px;
  background: var(--primary-050);
  border: 1px solid var(--primary-100);
  border-radius: var(--r);
  flex-wrap: wrap;
}
.bl-lt { min-width: 0; flex: 1 1 420px; }
.bl-lt h3 { font-size: 17px; letter-spacing: -.5px; }
.bl-lt p {
  margin-top: 7px;
  font-size: 12px;
  line-height: 1.8;
  color: var(--ink-600);
}
.bl-rt { display: flex; gap: 9px; flex-wrap: wrap; flex-shrink: 0; }

@media (max-width: 980px) {
  .crit { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
  .lead-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 0; }
  .lf:nth-child(3) { padding-left: 0; border-left: 0; }
  .lf:nth-child(3),
  .lf:nth-child(4) { border-top: 1px solid var(--line); padding-top: 9px; margin-top: 2px; }
  /* 四节点在 900 宽折成 2×2：链条的线性读法会丢，
     所以箭头位置上隐藏，靠加粗标题区分角色。 */
  .chain-flow { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .cf-ar { display: none; }
}
@media (max-width: 680px) {
  .crit { grid-template-columns: minmax(0, 1fr); }
  .lead { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .lead-no { font-size: 16px; }
  .chain-flow { grid-template-columns: minmax(0, 1fr); }
  .be-lead { padding: 18px; }
}
</style>
