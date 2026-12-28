<template>
  <div class="page">
    <header class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>产业服务</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>产业服务</h1>
            <p>
              六项服务对应阀门制造环节的实际需求：
              找配套、过试验、拓市场、招技工与政策申报等。各项均可在线提交申请。
            </p>
          </div>
          <div class="pg-actions">
            <button class="btn btn-accent" @click="openApply(null, true)">
              提交服务申请 <QxIcon name="arrow" />
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- 概览条 -->
    <section class="ovb">
      <div class="wrap ov-in">
        <div v-for="o in OV" :key="o.k" class="ov">
          <b class="mono">{{ o.v }}</b>
          <span>{{ o.k }}</span>
        </div>
        <p class="ov-note">
          <QxIcon name="info" />
          <span>「已开通」可直接提交申请；「筹备中」可先登记意向，开通后按登记顺序通知。</span>
        </p>
      </div>
    </section>

    <div class="wrap py">
      <!-- 服务表：本站用清单表而不是卡片网格。
           工业采购看表，卡片一多就变成画册。 -->
      <div class="svcs">
        <div class="svc-hd">
          <span class="c-no">序号</span>
          <span class="c-name">服务项目</span>
          <span class="c-kv">服务内容 / 适用对象</span>
          <span class="c-org">服务机构 · 响应</span>
          <span class="c-act">操作</span>
        </div>

        <article v-for="(s, i) in SERVICES" :key="s.name" class="svc" :class="{ off: s.state !== '已开通' }">
          <span class="c-no">
            <em class="mono">{{ String(i + 1).padStart(2, '0') }}</em>
            <i class="ic"><QxIcon :name="s.icon" /></i>
          </span>

          <span class="c-name">
            <b>{{ s.name }}</b>
            <i class="st" :class="s.state === '已开通' ? 'on' : 'pre'">{{ s.state }}</i>
            <small>{{ s.desc }}</small>
          </span>

          <span class="c-kv">
            <span class="kv-r"><em>内容</em><span>{{ s.scope }}</span></span>
            <span class="kv-r"><em>适用</em><span>{{ s.who }}</span></span>
          </span>

          <span class="c-org">
            <b>{{ s.org }}</b>
            <em>{{ s.sla }}</em>
          </span>

          <span class="c-act">
            <button class="act-b" @click="openApply(s, false)">流程</button>
            <button
              v-if="s.state === '已开通'"
              class="act-b pri"
              @click="openApply(s, true)"
            >申请</button>
            <button v-else class="act-b" disabled>未开通</button>
          </span>
        </article>
      </div>

      <!-- 两类用户 -->
      <div class="who">
        <div class="who-hd">
          <span class="sec-no">按身份进入</span>
          <h2>按使用身份进入</h2>
        </div>
        <div class="who-g">
          <div class="wh">
            <h4>整机企业 / 一级配套</h4>
            <ul>
              <li><QxIcon name="check" />按阀门品类与口径检索 227 家集群阀门企业</li>
              <li><QxIcon name="check" />小站镇 30 公里半径内就近配套，当日可送样</li>
              <li><QxIcon name="check" />型式试验送样与出口认证对接</li>
            </ul>
            <div class="wh-acts">
              <router-link to="/trade" class="wh-a">去供需大厅 <QxIcon name="chev" /></router-link>
              <router-link to="/firms" class="wh-a">找配套 <QxIcon name="chev" /></router-link>
            </div>
          </div>
          <div class="wh">
            <h4>铸造与机加工配套企业</h4>
            <ul>
              <li><QxIcon name="check" />对接整机企业与一级配套的采购需求</li>
              <li><QxIcon name="check" />纳入集群配套名录</li>
              <li><QxIcon name="check" />共享型式试验与港口外贸通道</li>
            </ul>
            <div class="wh-acts">
              <router-link to="/trade?tab=sell" class="wh-a">发布供货 <QxIcon name="chev" /></router-link>
              <router-link to="/chain" class="wh-a">看链条 <QxIcon name="chev" /></router-link>
            </div>
          </div>
          <div class="wh">
            <h4>采购商 / 投资方</h4>
            <ul>
              <li><QxIcon name="check" />集群企业数、市场占有率与产品谱系</li>
              <li><QxIcon name="check" />产业史与技术节点</li>
              <li><QxIcon name="check" />行业展会参展与外贸通道对接</li>
            </ul>
            <div class="wh-acts">
              <router-link to="/history" class="wh-a">看产业史 <QxIcon name="chev" /></router-link>
              <router-link to="/export" class="wh-a">看检测与出海 <QxIcon name="chev" /></router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- 边界 + 联系 -->
      <div class="limits">
        <div class="lim-l">
          <h3>平台提供撮合服务，不参与买卖</h3>
          <p>
            平台由天津阀门产业集群相关服务机构运营，提供信息、匹配与流程协助。
            不代企业定价、不代收货款、不担保质量，也不收居间费。
          </p>
        </div>
        <div class="lim-r">
          <div class="ci"><QxIcon name="pin" /><span>{{ B.city }}津南区 · 小站镇</span></div>
          <div class="ci"><QxIcon name="clock" /><span>小站镇 30 公里半径覆盖津南、北辰、滨海三大板块</span></div>
          <div class="ci"><QxIcon name="mail" /><span>service@tj-valve.cn</span></div>
          <div class="ci"><QxIcon name="phone" /><span>022 - 8890 0000（工作日 8:30—17:30）</span></div>
        </div>
      </div>
    </div>

    <!-- ---------- 弹层三态 ---------- -->
    <div v-if="panel" class="modal" @click.self="close">
      <div class="modal-in">
        <div class="modal-hd">
          <div>
            <h3>{{ sent ? '申请已提交' : formMode ? '申请服务' : '服务流程' }}</h3>
            <span v-if="cur && !sent" class="mh-sub">{{ cur.name }} · {{ cur.state }}</span>
          </div>
          <button class="modal-x" @click="close">✕</button>
        </div>

        <div v-if="sent" class="m-done">
          <span class="md-ic"><QxIcon name="check" /></span>
          <h4>服务申请已受理</h4>
          <p>
            平台将在 <b>{{ cur ? cur.sla : '1 个工作日' }}</b>内联系你确认材料。
            编号请留存，查询进度时报这个号。
          </p>
          <div class="md-no">
            <span>服务编号</span>
            <b class="mono">{{ ticket }}</b>
          </div>
          <div class="m-acts">
            <button class="btn btn-accent" @click="close">知道了</button>
            <button class="btn btn-outline" @click="again">再申请一项</button>
          </div>
        </div>

        <div v-else-if="!formMode" class="m-flow">
          <p class="mf-d">{{ cur.scope }}</p>
          <ol class="steps">
            <li v-for="(st, i) in cur.steps" :key="st">
              <span class="st-no mono">{{ String(i + 1).padStart(2, '0') }}</span>
              <span>{{ st }}</span>
            </li>
          </ol>
          <div class="mf-kv">
            <div><span>办理机构</span><b>{{ cur.org }}</b></div>
            <div><span>响应时间</span><b>{{ cur.sla }}</b></div>
            <div><span>费用</span><b>免费（第三方检测、物流等按实际计费）</b></div>
          </div>
          <div class="m-acts">
            <button v-if="cur.state === '已开通'" class="btn btn-accent" @click="formMode = true">
              填写申请 <QxIcon name="arrow" />
            </button>
            <button v-else class="btn btn-outline" disabled>尚未开通</button>
            <button class="btn btn-outline" @click="close">关闭</button>
          </div>
        </div>

        <div v-else class="m-form">
          <div class="mf">
            <label>服务项目 <i>*</i></label>
            <select v-model="f.svc" class="sel">
              <option v-for="s in SERVICES" :key="s.name" :value="s.name">
                {{ s.name }}{{ s.state !== '已开通' ? '（筹备中）' : '' }}
              </option>
            </select>
          </div>
          <div class="mf">
            <label>企业名称 <i>*</i></label>
            <input v-model="f.org" type="text" placeholder="填写企业全称" />
            <p v-if="e.org" class="fm-err">{{ e.org }}</p>
          </div>
          <div class="mf-2">
            <div class="mf">
              <label>联系人 <i>*</i></label>
              <input v-model="f.person" type="text" placeholder="对接人姓名" />
              <p v-if="e.person" class="fm-err">{{ e.person }}</p>
            </div>
            <div class="mf">
              <label>联系电话 <i>*</i></label>
              <input v-model="f.phone" type="tel" maxlength="11" placeholder="11 位手机号" />
              <p v-if="e.phone" class="fm-err">{{ e.phone }}</p>
            </div>
          </div>
          <div class="mf">
            <label>需求说明 <i>*</i></label>
            <textarea
              v-model="f.note"
              rows="4"
              maxlength="300"
              placeholder="如：DN300 球铁闸阀壳体强度与密封试验，执行 GB/T 13927，目标市场为中东，需 30 天内出报告"
            />
            <div class="fm-row">
              <p class="fm-tip">写清口径、压力等级、目标市场与时间要求，处理会快很多</p>
              <span class="fm-cnt">{{ f.note.length }} / 300</span>
            </div>
            <p v-if="e.note" class="fm-err">{{ e.note }}</p>
          </div>
          <p class="m-note">
            <QxIcon name="info" />
            <span>提交即表示同意平台将上述信息用于本次服务对接，不会对外公开联系方式。</span>
          </p>
          <div class="m-acts">
            <button class="btn btn-accent" :disabled="sending" @click="submit">
              {{ sending ? '提交中…' : '提交申请' }}
            </button>
            <button class="btn btn-outline" @click="formMode = false">返回流程</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import QxIcon from '@/components/QxIcon.vue'
import { B, SERVICES as RAW } from '@/data/industry'

/* 补上「可申请」需要的四个字段：服务内容、适用对象、办理机构、响应时间。
   只有描述没有流程，服务页就还是画册。 */
const EXTRA = {
  阀门企业检索: {
    state: '已开通',
    org: '天津阀门产业集群 · 产业服务部门',
    sla: '1 个工作日',
    scope: '按阀门品类、口径范围与工艺能力检索阀门企业，输出候选清单与联系路径。',
    who: '整机企业 · 一级配套 · 采购商',
    steps: [
      '提交所需阀门的品类、图号、材质、公称压力与年用量',
      '平台按小站镇 30 公里半径优先匹配 3—5 家',
      '输出候选清单（含区域、产能、认证）',
      '由企业自行联络洽谈'
    ]
  },
  检测认证: {
    state: '已开通',
    org: '津南区产品质量监督检验所 · 天津卓越检验检测',
    sla: '5—20 个工作日',
    scope: '壳体强度试验、密封试验、材质复验与无损检测；按 GB/T 13927、GB/T 12385 与 API 598 执行。',
    who: '阀门制造企业 · 外贸企业 · 出口贸易商',
    steps: [
      '确认试验项目、执行标准与目标市场',
      '送样并填写委托单（样品量按标准）',
      '实验室试验并出具报告',
      '不合格项提供整改建议，可申请复检'
    ]
  },
  港口外贸服务: {
    state: '已开通',
    org: '天津港 · 外贸综合服务企业',
    sla: '2 个工作日',
    scope: '天津港通关、集装箱订舱、出口退税与单证对接；特种工况阀门出口代理。',
    who: '出口企业 · 外贸服务商',
    steps: [
      '提交出口计划（品类、目的国、预计箱量）',
      '确认通关方式与舱位',
      '平台协调订舱与单证准备',
      '发运、退税申报与后续跟踪'
    ]
  },
  供需对接: {
    state: '已开通',
    org: '天津阀门产业集群 · 产业服务部门',
    sla: '4 小时',
    scope: '整机企业发布阀门采购需求，铸造与机加工企业响应报价；需求按半径与品类分派。',
    who: '整机企业 · 一级配套 · 铸造与机加工企业',
    steps: [
      '在供需大厅发布需求或供货信息',
      '平台按品类与半径推送给匹配企业',
      '配套方回传报价与打样方案',
      '双方授权后开放联系方式'
    ]
  },
  技能人才: {
    state: '已开通',
    org: '天津大学 · 天津中德应用技术大学',
    sla: '5 个工作日',
    scope: '阀门铸造、机加工与装配方向技工对接、岗前培训与实习基地共建。',
    who: '全集群企业',
    steps: [
      '提交岗位需求（工种、人数、技能要求）',
      '院校匹配应届生与实习生',
      '组织双选或定向班',
      '入职后跟踪与技能提升培训'
    ]
  },
  展会与出海: {
    state: '筹备中',
    org: '阀门行业展会组委会 · 港口外贸服务企业',
    sla: '开通后公布',
    scope: '阀门行业展会参展组织、港口外贸通道对接、境外采购商匹配。',
    who: '出口企业 · 采购商',
    steps: [
      '登记参展或海外仓意向（先登记，开通后按顺序通知）',
      '确认展位或仓储需求',
      '对接境外采购商与物流',
      '展后跟踪成交'
    ]
  }
}

const SERVICES = RAW.map(s => ({ ...s, ...(EXTRA[s.name] || {}) }))

const OV = computed(() => {
  const on = SERVICES.filter(s => s.state === '已开通').length
  return [
    { v: String(SERVICES.length), k: '项服务' },
    { v: String(on), k: '项可直接申请' },
    { v: String(SERVICES.length - on), k: '项筹备中' },
    { v: B.firms, k: '家集群阀门企业可检索' }
  ]
})

const panel = ref(false)
const formMode = ref(false)
const sent = ref(false)
const sending = ref(false)
const cur = ref(null)
const ticket = ref('')

const f = reactive({ svc: SERVICES[0].name, org: '', person: '', phone: '', note: '' })
const e = reactive({})

function openApply (svc, goForm = false) {
  cur.value = svc || SERVICES.find(s => s.state === '已开通') || SERVICES[0]
  formMode.value = goForm
  sent.value = false
  sending.value = false
  f.svc = cur.value.name
  panel.value = true
  Object.keys(e).forEach(k => delete e[k])
}
function close () {
  panel.value = false
  formMode.value = false
  sent.value = false
  sending.value = false
}
function again () {
  sent.value = false
  formMode.value = true
  f.org = ''
  f.person = ''
  f.phone = ''
  f.note = ''
  Object.keys(e).forEach(k => delete e[k])
}

function validate () {
  Object.keys(e).forEach(k => delete e[k])
  if (!f.org.trim()) e.org = '请填写企业名称'
  if (!f.person.trim()) e.person = '请填写联系人'
  if (!f.phone.trim()) e.phone = '请填写联系电话'
  else if (!/^1[3-9]\d{9}$/.test(f.phone.trim())) e.phone = '手机号格式不正确'
  if (!f.note.trim()) e.note = '请填写需求说明'
  else if (f.note.trim().length < 12) e.note = '说明太短，写清口径、压力等级、目标市场与时间要求'
  return Object.keys(e).length === 0
}

function submit () {
  if (!validate()) return
  sending.value = true
  /* 站内演示：无后端，用时间戳生成服务编号。
     真实部署时替换为提交接口，不应保留伪提交。 */
  setTimeout(() => {
    const d = new Date()
    const p = n => String(n).padStart(2, '0')
    ticket.value =
      'TJ-SV-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) +
      '-' + String(Math.floor(Math.random() * 9000) + 1000)
    sending.value = false
    sent.value = true
  }, 560)
}
</script>

<style lang="scss" scoped>
.py { padding: 22px 0 52px; }

/* ---------- 概览条 ---------- */
.ovb { background: var(--surface); border-bottom: 1px solid var(--line-2); }
.ov-in { display: flex; align-items: center; gap: 0; padding: 12px 0 13px; flex-wrap: wrap; }
.ov {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding-right: 24px;
  margin-right: 24px;
  border-right: 1px solid var(--line);
}
.ov:last-of-type { border-right: 0; }
.ov b { font-size: 19px; font-weight: 900; color: var(--primary); letter-spacing: -1px; }
.ov span { font-size: 10.5px; color: var(--ink-500); }
.ov-note {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-left: auto;
  font-size: 11px;
  color: var(--ink-400);
}
.ov-note .qx-icon { width: 12px; height: 12px; flex-shrink: 0; }

/* ---------- 服务表 ---------- */
.svcs { border: 1px solid var(--line-2); background: var(--surface); }

.svc-hd,
.svc {
  display: grid;
  grid-template-columns: 58px minmax(0, 1.5fr) minmax(0, 2.1fr) 118px 116px;
  gap: 12px;
  align-items: start;
}
.svc-hd {
  padding: 8px 14px;
  background: var(--deep);
  color: rgba(255, 255, 255, .5);
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 1px;
}
.svc {
  padding: 13px 14px 14px;
  border-bottom: 1px solid var(--line);
  transition: background .14s;
  position: relative;
}
.svc:last-child { border-bottom: 0; }
.svc::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 2px;
  background: var(--accent);
  transform: scaleY(0);
  transform-origin: top;
  transition: transform .18s;
}
.svc:hover { background: var(--bg); }
.svc:hover::before { transform: scaleY(1); }
.svc.off { opacity: .72; }

.c-no { display: flex; flex-direction: column; gap: 8px; }
.c-no em { font-style: normal; font-size: 10px; color: var(--ink-400); letter-spacing: .5px; }
.c-no .ic {
  width: 28px; height: 28px;
  display: grid;
  place-items: center;
  background: var(--primary);
  color: #fff;
}
.svc.off .c-no .ic { background: var(--ink-400); }
.c-no .ic .qx-icon { width: 14px; height: 14px; }

.c-name { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.c-name b { font-size: 14px; font-weight: 900; letter-spacing: -.3px; color: var(--ink-900); line-height: 1.35; }
.c-name small { font-size: 11px; line-height: 1.72; color: var(--ink-500); }
.st {
  align-self: flex-start;
  font-style: normal;
  font-size: 9.5px;
  padding: 1px 5px;
  letter-spacing: .2px;
}
.st.on { background: var(--ok-050); color: var(--ok); }
.st.pre { background: var(--warn-050); color: var(--warn); }

.c-kv { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.kv-r { display: flex; gap: 7px; font-size: 11px; line-height: 1.68; }
.kv-r em {
  font-style: normal;
  flex-shrink: 0;
  width: 30px;
  font-family: var(--mono);
  font-size: 9px;
  color: var(--ink-400);
  padding-top: 2px;
}
.kv-r span { color: var(--ink-600); min-width: 0; }

.c-org { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.c-org b { font-size: 10.5px; font-weight: 600; color: var(--ink-700); line-height: 1.55; }
.c-org em { font-style: normal; font-family: var(--mono); font-size: 9.5px; color: var(--ink-400); }

.c-act { display: flex; flex-direction: column; gap: 5px; }
.act-b {
  height: 26px;
  padding: 0 9px;
  font-size: 11px;
  color: var(--ink-600);
  border: 1px solid var(--line-2);
  background: var(--bg);
  transition: all .13s;
}
.act-b:hover:not(:disabled) { border-color: var(--primary); color: var(--primary); background: #fff; }
.act-b.pri { background: var(--primary); border-color: var(--primary); color: #fff; font-weight: 600; }
.act-b.pri:hover { background: var(--primary-2); color: #fff; }
.act-b:disabled { opacity: .45; cursor: default; }

/* ---------- 按身份 ---------- */
.who { margin-top: 30px; }
.who-hd .sec-no {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 1.4px;
  color: var(--accent-ink);
  margin-bottom: 7px;
  font-weight: 600;
}
.who-hd .sec-no::before { content: ''; width: 16px; height: 2px; background: var(--accent); }
.who-hd h2 { font-size: 21px; letter-spacing: -.7px; }
.who-g {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.wh { background: var(--surface); padding: 17px 18px 14px; display: flex; flex-direction: column; }
.wh h4 { font-size: 14px; letter-spacing: -.3px; }
.wh ul { margin-top: 11px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.wh li { display: flex; gap: 7px; font-size: 11.5px; line-height: 1.68; color: var(--ink-500); }
.wh li .qx-icon { width: 11px; height: 11px; color: var(--accent-ink); flex-shrink: 0; margin-top: 3px; }
.wh-acts {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
  display: flex;
  gap: 13px;
  flex-wrap: wrap;
}
.wh-a {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--primary);
}
.wh-a .qx-icon { width: 9px; height: 9px; }

/* ---------- 边界 ---------- */
.limits {
  margin-top: 22px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 28px;
  padding: 22px 24px;
  background: var(--deep);
  align-items: center;
}
.lim-l h3 { font-size: 18px; letter-spacing: -.5px; color: #fff; }
.lim-l p { margin-top: 8px; font-size: 11.5px; line-height: 1.85; color: rgba(255, 255, 255, .52); max-width: 440px; }
.lim-r { display: flex; flex-direction: column; gap: 9px; }
.ci { display: flex; align-items: flex-start; gap: 9px; font-size: 11.5px; line-height: 1.5; color: rgba(255, 255, 255, .7); }
.ci .qx-icon { width: 13px; height: 13px; color: var(--accent); flex-shrink: 0; margin-top: 1px; }

/* ---------- 弹层 ---------- */
.modal {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  background: rgba(10, 27, 35, .78);
  padding: 20px;
}
.modal-in {
  width: 100%;
  max-width: 490px;
  background: var(--surface);
  max-height: 90vh;
  overflow-y: auto;
  border: 1px solid var(--line-2);
}
.modal-hd {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 18px 11px;
  border-bottom: 1px solid var(--line);
  background: var(--bg-2);
}
.modal-hd h3 { font-size: 14.5px; font-weight: 900; letter-spacing: -.3px; }
.mh-sub { display: block; margin-top: 3px; font-size: 10.5px; color: var(--ink-400); }
.modal-x {
  font-size: 13px;
  color: var(--ink-400);
  width: 22px; height: 22px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.modal-x:hover { color: var(--primary); }

.m-flow, .m-form { padding: 14px 18px 17px; }
.mf-d { font-size: 12px; line-height: 1.75; color: var(--ink-600); padding-bottom: 12px; border-bottom: 1px dashed var(--line); }
.steps { margin: 12px 0 0; display: flex; flex-direction: column; gap: 1px; background: var(--line); border: 1px solid var(--line); }
.steps li { display: grid; grid-template-columns: 24px minmax(0, 1fr); gap: 9px; padding: 9px 11px; background: var(--bg); font-size: 11.5px; line-height: 1.68; color: var(--ink-700); }
.st-no { font-size: 9.5px; color: var(--accent-ink); padding-top: 2px; font-weight: 700; }
.mf-kv { margin-top: 12px; display: flex; flex-direction: column; gap: 6px; }
.mf-kv > div { display: flex; gap: 9px; font-size: 11px; line-height: 1.6; }
.mf-kv span { flex-shrink: 0; width: 54px; font-family: var(--mono); font-size: 9px; color: var(--ink-400); padding-top: 2px; }
.mf-kv b { color: var(--ink-700); font-weight: 500; }

.m-form { display: flex; flex-direction: column; gap: 12px; }
.mf label { display: block; font-size: 11.5px; font-weight: 600; color: var(--ink-700); margin-bottom: 5px; }
.mf label i { font-style: normal; color: var(--primary-3); margin-left: 2px; }
.mf input, .mf textarea, .sel {
  width: 100%;
  padding: 7px 9px;
  background: var(--bg);
  border: 1px solid var(--line-2);
  color: var(--ink-900);
  font-family: inherit;
  font-size: 12px;
  outline: none;
  resize: vertical;
  transition: border-color .15s;
}
.sel { height: 32px; padding: 0 7px; }
.mf input:focus, .mf textarea:focus, .sel:focus { border-color: var(--primary); background: #fff; }
.mf input::placeholder, .mf textarea::placeholder { color: var(--ink-400); }
.mf-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.fm-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-top: 4px; }
.fm-tip { font-size: 10px; line-height: 1.6; color: var(--ink-400); }
.fm-cnt { font-family: var(--mono); font-size: 9.5px; color: var(--ink-400); flex-shrink: 0; }
.fm-err { margin-top: 4px; font-size: 10px; color: var(--primary-3); }
.m-note {
  display: flex;
  gap: 7px;
  padding: 9px 11px;
  background: var(--bg-2);
  font-size: 10px;
  line-height: 1.65;
  color: var(--ink-500);
}
.m-note .qx-icon { width: 11px; height: 11px; color: var(--ink-400); flex-shrink: 0; margin-top: 2px; }
.m-acts { display: flex; gap: 8px; padding-top: 2px; }
.m-acts .btn { flex: 1; }

.m-done { padding: 28px 22px; text-align: center; }
.md-ic {
  display: grid;
  place-items: center;
  width: 40px; height: 40px;
  margin: 0 auto 13px;
  background: var(--ok-050);
  color: var(--ok);
}
.md-ic .qx-icon { width: 20px; height: 20px; }
.m-done h4 { font-size: 16px; letter-spacing: -.4px; margin-bottom: 8px; }
.m-done p { font-size: 11.5px; line-height: 1.75; color: var(--ink-500); }
.m-done p b { color: var(--primary); }
.md-no {
  margin: 14px 0;
  padding: 10px 13px;
  border: 1px dashed var(--primary-200);
  background: var(--primary-050);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.md-no span { font-size: 11px; color: var(--ink-500); }
.md-no b { font-size: 12.5px; color: var(--primary); letter-spacing: .4px; }

/* ---------- 断点 ---------- */
@media (max-width: 1000px) {
  .svc-hd { display: none; }
  .svc {
    grid-template-columns: 34px minmax(0, 1fr) 96px;
    grid-template-areas: 'no name act' 'no kv act' 'no org act';
    gap: 8px 10px;
  }
  .c-no { grid-area: no; }
  .c-name { grid-area: name; }
  .c-kv { grid-area: kv; }
  .c-org { grid-area: org; flex-direction: row; gap: 10px; align-items: baseline; }
  .c-act { grid-area: act; flex-direction: column; }
  .who-g { grid-template-columns: minmax(0, 1fr); }
  .who-hd h2 { font-size: 19px; }
  .limits { grid-template-columns: minmax(0, 1fr); gap: 16px; padding: 19px; }
  .lim-l h3 { font-size: 16px; }
  .ov-note { margin-left: 0; width: 100%; margin-top: 8px; }
}
@media (max-width: 700px) {
  .svc {
    grid-template-columns: minmax(0, 1fr) 86px;
    grid-template-areas: 'name act' 'kv act' 'org act';
    padding: 12px 12px 13px;
  }
  .c-no { display: none; }
  .mf-2 { grid-template-columns: minmax(0, 1fr); }
  .ov { padding-right: 14px; margin-right: 14px; }
}
</style>
