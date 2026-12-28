<template>
  <div v-if="d" class="td">
    <header class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <router-link to="/trade">供需大厅</router-link>
          <QxIcon name="chev" />
          <span>{{ d.id }}</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <div class="td-meta">
              <span class="td-cat">{{ d.cat }}</span>
              <span class="td-type">{{ typeName }}</span>
              <span v-for="t in d.tags" :key="t.t" class="tg" :class="TAGC[t.c]">{{ t.t }}</span>
            </div>
            <h1>{{ d.title }}</h1>
            <p>{{ d.desc }}</p>
          </div>
          <div class="pg-actions">
            <button class="btn btn-accent" @click="ask = true">
              我要对接 <QxIcon name="arrow" />
            </button>
            <router-link to="/trade" class="btn btn-outline">返回大厅</router-link>
          </div>
        </div>
      </div>
    </header>

    <section class="body">
      <div class="wrap td-grid">
        <div class="td-main">
          <!-- ============ 规格卡：本站详情的核心 ============
               工业件的详情页必须先给规格表，再给文字描述。
               图纸号、材质、公差、认证、批次、用量——这六项是报价的前提，
               所以做成一张带表头的规格卡，而不是散落的 KV 格。 -->
          <div class="spec-card">
            <div class="sc-hd">
              <h3>图纸与规格</h3>
              <span class="sc-draw">图纸号 <b class="mono">{{ d.draw }}</b></span>
            </div>
            <div class="sc-g">
              <div class="sc-c">
                <span>材质</span>
                <b>{{ d.material }}</b>
              </div>
              <div class="sc-c">
                <span>关键公差</span>
                <b class="mono">{{ d.tol }}</b>
              </div>
              <div class="sc-c">
                <span>认证 / 检测</span>
                <b>{{ d.cert }}</b>
              </div>
              <div class="sc-c">
                <span>交付批次</span>
                <b>{{ d.batch }}</b>
              </div>
              <div class="sc-c">
                <span>用量</span>
                <b class="hi">{{ d.qty }}</b>
              </div>
              <div class="sc-c">
                <span>配套半径</span>
                <b class="rad" :class="{ near: d.radius === '30 公里内' }">{{ d.radius }}</b>
              </div>
            </div>
            <div class="sc-price">
              <div class="sp-i">
                <span>{{ typeName === '配套接单' ? '报价' : '目标价' }}</span>
                <b>{{ d.price }}</b>
              </div>
              <div class="sp-i">
                <span>期望交付</span>
                <b class="mono">{{ d.delivery }}</b>
              </div>
              <div class="sp-i ext">
                <span>平台说明</span>
                <b class="ex">{{ typeName === '配套接单' ? '供方自报价格，平台不代报价' : '整机企业期望价，非成交价' }}</b>
              </div>
            </div>
          </div>

          <!-- 硬性条件 -->
          <div class="blk">
            <h3>准入条件</h3>
            <div class="asks">
              <div v-for="(a, i) in d.asks" :key="a" class="ask">
                <span class="ask-no">{{ String(i + 1).padStart(2, '0') }}</span>
                <span>{{ a }}</span>
              </div>
            </div>
            <p class="blk-note">
              以上为发布方给出的硬性条件，任一项不满足通常无法进入报价环节。
              未在此列出的要求，以详细说明为准。
            </p>
          </div>

          <!-- 详细说明 -->
          <div class="blk">
            <h3>详细说明</h3>
            <p class="td-p">{{ d.desc }}</p>
          </div>

          <!-- 半径卡：把「供货半径」这项条件单独说明 -->
          <div class="rad-card">
            <div class="rc-l">
              <span class="rc-t">
                <QxIcon name="route" />
                这一单的半径条件是「{{ d.radius }}」
              </span>
              <p v-if="d.radius === '30 公里内'">
                30 公里覆盖津南区小站镇与北闸口工业园，是阀门铸件与机加工的主产区，
                可支撑当日送样、按交付节点拉动供货。整机企业与一级配套在这一圈层内可压缩在途库存。
              </p>
              <p v-else-if="d.radius === '60 公里内'">
                60 公里为天津阀门最优供货半径，覆盖北辰区通用阀配套加工与滨海新区港口外贸板块。
                在途增加约 1 小时，适合占地较大或需要独立厂房的工序，如砂型铸造、堆焊与整机试压。
              </p>
              <p v-else-if="d.radius === '京津冀'">
                这一单面向京津冀协同配套，北京与河北的整机与工程总包配套需求多按此半径发布。
                京津冀三地集聚阀门整机、铸造与机加工企业，跨区域配套按批次发运。
              </p>
              <p v-else>
                这一单不设半径限制，通常因为工艺特殊、独家供应，
                或属于大宗原材料、进口件这类按批量运输的品类。
              </p>
            </div>
            <div class="rc-r">
              <div v-for="s in NEAR" :key="s.k" class="rc-c">
                <b class="mono">{{ s.v }}</b>
                <span>{{ s.k }}</span>
              </div>
            </div>
          </div>

          <!-- 对接流程 -->
          <div class="blk">
            <h3>对接流程</h3>
            <div class="flow">
              <div v-for="(f, i) in FLOW" :key="f.n" class="flow-c">
                <span class="flow-no">{{ String(i + 1).padStart(2, '0') }}</span>
                <h4>{{ f.n }}</h4>
                <p>{{ f.d }}</p>
              </div>
            </div>
          </div>

          <p class="note warn">
            <QxIcon name="alert" />
            <span>
              <b>平台不代企业报价，也不为信息真实性做担保。</b>
              工业件按图论价，同一张图纸不同工厂的工艺路线可能差出一个价格档，
              建议先打样、再验厂、后谈量与账期。平台只在双方授权后开放联系方式。
            </span>
          </p>
        </div>

        <!-- 右侧 -->
        <aside class="td-side">
          <div class="side-card">
            <div class="sc2-hd">
              <span>DEMAND</span>
              <span class="sc2-id">{{ d.id }}</span>
            </div>
            <dl>
              <div><dt>类型</dt><dd>{{ typeName }}</dd></div>
              <div><dt>品类</dt><dd>{{ d.cat }}</dd></div>
              <div><dt>图纸号</dt><dd class="mono">{{ d.draw }}</dd></div>
              <div><dt>用量</dt><dd class="mono">{{ d.qty }}</dd></div>
              <div><dt>半径</dt><dd class="hi">{{ d.radius }}</dd></div>
              <div><dt>发布</dt><dd>{{ d.pub }}</dd></div>
              <div><dt>浏览</dt><dd class="mono">{{ d.views }} 次</dd></div>
            </dl>
            <button class="btn btn-accent" style="width: 100%; margin-top: 12px" @click="ask = true">
              我要对接
            </button>
            <p class="sc-note">联系方式不公开，由平台代为对接</p>
          </div>

          <!-- 同类挂单 -->
          <div v-if="related.length" class="side-card">
            <div class="sc2-hd"><span>同品类挂单</span></div>
            <div class="rel">
              <router-link v-for="r in related" :key="r.id" :to="`/trade/${r.id}`" class="rel-a">
                <span class="rel-id">{{ r.draw }}</span>
                <span class="rel-t">{{ r.title }}</span>
                <QxIcon name="chev" />
              </router-link>
            </div>
          </div>

          <router-link to="/firms" class="side-card side-link">
            <span class="sl-t">查配套企业名录</span>
            <span class="sl-d">227 家集群阀门企业按品类列出，标注区域与产能</span>
            <QxIcon name="arrow" />
          </router-link>
        </aside>
      </div>
    </section>

    <!-- ---------- 对接弹层 ---------- -->
    <div v-if="ask" class="modal" @click.self="ask = false">
      <div class="modal-in">
        <div class="modal-hd">
          <h3>申请对接</h3>
          <button class="modal-x" @click="ask = false">✕</button>
        </div>
        <div v-if="!sent" class="modal-bd">
          <p class="modal-d">
            平台会把你的产能与工艺能力转给对方。双方确认后，由平台开放联系方式。
            <b>不收取任何费用。</b>
          </p>
          <div class="mf">
            <label>企业名称 <i>*</i></label>
            <input v-model="m.org" type="text" placeholder="填写企业全称" />
            <p v-if="me.org" class="fm-err">{{ me.org }}</p>
          </div>
          <div class="mf-2">
            <div class="mf">
              <label>联系人 <i>*</i></label>
              <input v-model="m.person" type="text" placeholder="对接人姓名" />
              <p v-if="me.person" class="fm-err">{{ me.person }}</p>
            </div>
            <div class="mf">
              <label>联系电话 <i>*</i></label>
              <input v-model="m.phone" type="tel" maxlength="11" placeholder="11 位手机号" />
              <p v-if="me.phone" class="fm-err">{{ me.phone }}</p>
            </div>
          </div>
          <div class="mf">
            <label>工艺能力</label>
            <textarea
              v-model="m.note"
              rows="3"
              placeholder="如：800T 冲压线 2 条，自有磷化喷粉线，能做 500h 盐雾；距厂区 2.4 公里，次日可批量"
            />
            <p class="fm-tip">请写清设备吨位、关键工序与到厂距离，避免只写「产能充足」</p>
          </div>
          <div class="modal-acts">
            <button class="btn btn-accent" @click="send">提交对接申请</button>
            <button class="btn btn-outline" @click="ask = false">取消</button>
          </div>
        </div>
        <div v-else class="modal-done">
          <span class="md-ic"><QxIcon name="check" /></span>
          <h4>对接申请已提交</h4>
          <p>平台将在 4 小时内转发给对方。<br />双方确认后，你会收到联系方式。</p>
          <button class="btn btn-accent" style="margin-top: 15px" @click="closeAll">知道了</button>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="wrap" style="padding: 90px 0">
    <div class="empty">
      <span class="ic"><QxIcon name="info" /></span>
      <h4>没有找到这条挂单</h4>
      <p>它可能已下架或已成交。<router-link to="/trade" style="color: var(--primary)">返回供需大厅</router-link></p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRoute } from 'vue-router'
import QxIcon from '@/components/QxIcon.vue'
import { B } from '@/data/industry'
import { LISTS, TABS } from '@/data/trade'

const route = useRoute()
const TAGC = { ok: 'ok', warn: 'warn', info: 'info', '': '', dim: 'dim' }

const d = computed(() => {
  const id = route.params.id
  const all = [...LISTS.buy, ...LISTS.sell, ...LISTS.proc, ...LISTS.eqp]
  return all.find(x => x.id === id)
})

const typeName = computed(() => {
  if (!d.value) return ''
  const k = Object.keys(LISTS).find(k => LISTS[k].some(x => x.id === d.value.id))
  return TABS.find(t => t.key === k)?.label || ''
})

const NEAR = [
  { v: '30', k: '公里最优供货半径' },
  { v: B.firms, k: '家集群阀门企业' },
  { v: B.butterfly, k: '蝶阀单品全国份额 %' },
  { v: B.exportCountries, k: '个国家和地区出口' }
]

const related = computed(() => {
  if (!d.value) return []
  const all = [...LISTS.buy, ...LISTS.sell, ...LISTS.proc, ...LISTS.eqp]
  return all.filter(x => x.id !== d.value.id && x.cat === d.value.cat).slice(0, 3)
})

const FLOW = [
  { n: '提交意向', d: '填写设备能力、关键工序与到厂距离。' },
  { n: '平台转发', d: '4 小时内转给对方。平台不筛不排、不收费。' },
  { n: '打样验证', d: '按图纸或数模打样，验证尺寸、外观与性能。' },
  { n: '自行成交', d: '谈量、谈价、谈账期，全部在平台之外完成。' }
]

const ask = ref(false)
const sent = ref(false)
const m = reactive({ org: '', person: '', phone: '', note: '' })
const me = reactive({})

function send () {
  Object.keys(me).forEach(k => delete me[k])
  if (!m.org.trim()) me.org = '请填写企业名称'
  if (!m.person.trim()) me.person = '请填写联系人'
  if (!m.phone.trim()) me.phone = '请填写联系电话'
  else if (!/^1[3-9]\d{9}$/.test(m.phone.trim())) me.phone = '手机号格式不正确'
  if (Object.keys(me).length) return
  sent.value = true
}

function closeAll () {
  ask.value = false
  sent.value = false
  m.org = ''
  m.person = ''
  m.phone = ''
  m.note = ''
}
</script>

<style lang="scss" scoped>
.td-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}
.td-cat {
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .4px;
  padding: 2px 6px;
  background: var(--primary);
  color: #fff;
  font-weight: 700;
}
.td-type {
  font-size: 10.5px;
  padding: 2px 6px;
  background: var(--bg-3);
  color: var(--ink-600);
}

.body { padding: 20px 0 50px; }
.td-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 264px;
  gap: 26px;
  align-items: start;
}
.td-main { min-width: 0; display: flex; flex-direction: column; gap: 22px; }

/* ============ 规格卡 ============ */
.spec-card { border: 1px solid var(--line-2); background: var(--surface); }
.sc-hd {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 16px;
  background: var(--deep);
  color: #fff;
}
.sc-hd h3 { font-size: 14px; font-weight: 900; letter-spacing: -.3px; }
.sc-draw { font-size: 10.5px; color: rgba(255, 255, 255, .5); }
.sc-draw b { color: var(--accent); font-weight: 700; letter-spacing: .3px; }

/* 六格规格：2×3。B2B 的规格就该这样列，一眼扫完 */
.sc-g {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line);
}
.sc-c {
  background: var(--surface);
  padding: 12px 15px 13px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.sc-c > span {
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: .9px;
  color: var(--ink-400);
}
.sc-c b {
  font-size: 13px;
  font-weight: 700;
  color: var(--ink-900);
  letter-spacing: -.2px;
  line-height: 1.4;
  word-break: break-word;
}
.sc-c b.mono { font-family: var(--mono); }
.sc-c b.hi { color: var(--primary); font-family: var(--mono); }
.rad {
  display: inline-block;
  align-self: flex-start;
  font-family: var(--mono);
  font-size: 11px;
  padding: 1px 6px;
  background: var(--bg-3);
  color: var(--ink-600);
}
.rad.near { background: var(--accent-050); color: var(--accent-ink); }

.sc-price {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.9fr) minmax(0, 1.3fr);
  gap: 1px;
  background: var(--line);
  border-top: 1px solid var(--line);
}
.sp-i {
  background: var(--primary-050);
  padding: 11px 15px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sp-i > span { font-size: 10px; color: var(--ink-500); }
.sp-i b {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--primary);
  letter-spacing: -.3px;
  line-height: 1.4;
}
.sp-i b.mono { font-family: var(--mono); font-size: 12.5px; }
.sp-i.ext { background: var(--bg-2); }
.sp-i b.ex { font-size: 11px; font-weight: 500; color: var(--ink-500); letter-spacing: 0; }

/* ---------- 块 ---------- */
.blk h3 {
  font-size: 14.5px;
  font-weight: 900;
  letter-spacing: -.3px;
  color: var(--ink-900);
  padding-bottom: 9px;
  margin-bottom: 11px;
  border-bottom: 1px solid var(--line-2);
  display: flex;
  align-items: center;
  gap: 8px;
}
.blk h3::before { content: ''; width: 2px; height: 13px; background: var(--accent); }
.td-p { font-size: 13px; line-height: 1.9; color: var(--ink-600); }
.blk-note { margin-top: 10px; font-size: 10.5px; line-height: 1.68; color: var(--ink-400); }

.asks {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
}
.ask {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 12px;
  background: var(--bg);
  font-size: 12px;
  line-height: 1.65;
  color: var(--ink-700);
}
.ask-no {
  font-family: var(--mono);
  font-size: 9px;
  color: var(--accent-ink);
  flex-shrink: 0;
  padding-top: 3px;
}

/* 半径卡 */
.rad-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.72fr);
  gap: 20px;
  padding: 17px 18px;
  background: var(--deep);
  align-items: center;
}
.rc-t {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 13.5px;
  font-weight: 900;
  letter-spacing: -.3px;
  color: #fff;
  margin-bottom: 8px;
}
.rc-t .qx-icon { width: 14px; height: 14px; color: var(--accent); flex-shrink: 0; }
.rc-l p { font-size: 11.5px; line-height: 1.82; color: rgba(255, 255, 255, .55); }
.rc-l p b { color: var(--accent); }
.rc-r {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: rgba(255, 255, 255, .1);
}
.rc-c {
  background: var(--deep);
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.rc-c b { font-size: 16px; font-weight: 700; color: var(--accent); letter-spacing: -.7px; }
.rc-c span { font-size: 9px; color: rgba(255, 255, 255, .5); }

/* 流程 */
.flow {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
}
.flow-c { background: var(--bg); padding: 12px 13px 13px; }
.flow-no {
  display: block;
  font-family: var(--mono);
  font-size: 16px;
  font-weight: 900;
  letter-spacing: -1px;
  color: var(--ink-400);
  margin-bottom: 6px;
}
.flow-c h4 { font-size: 12px; color: var(--ink-900); margin-bottom: 5px; }
.flow-c p { font-size: 10.5px; line-height: 1.65; color: var(--ink-500); }

/* ---------- 右侧 ---------- */
.td-side { display: flex; flex-direction: column; gap: 12px; position: sticky; top: 12px; }
.side-card { border: 1px solid var(--line-2); background: var(--surface); }
.sc2-hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 13px;
  border-bottom: 1px solid var(--line);
  background: var(--bg-2);
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 1px;
  color: var(--ink-400);
}
.sc2-id { color: var(--primary); font-weight: 700; }
.side-card dl { margin: 0; padding: 6px 13px 8px; }
.side-card dl > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 0;
  border-bottom: 1px dashed var(--line);
}
.side-card dl > div:last-child { border-bottom: 0; }
.side-card dt { font-size: 11px; color: var(--ink-400); }
.side-card dd { margin: 0; font-size: 11.5px; color: var(--ink-700); text-align: right; }
.side-card dd.hi { color: var(--accent-ink); font-weight: 700; }
.mono { font-family: var(--mono); }
.sc-note {
  padding: 8px 13px 10px;
  border-top: 1px solid var(--line);
  font-size: 9.5px;
  line-height: 1.6;
  color: var(--ink-400);
  text-align: center;
}
.side-card .btn { margin: 0 13px; width: calc(100% - 26px) !important; }

.rel { display: flex; flex-direction: column; }
.rel-a {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 11px;
  gap: 7px;
  padding: 9px 13px;
  border-bottom: 1px solid var(--line);
  transition: background .13s;
}
.rel-a:last-child { border-bottom: 0; }
.rel-a:hover { background: var(--bg); }
.rel-id {
  font-family: var(--mono);
  font-size: 8.5px;
  color: var(--accent-ink);
  grid-column: 1 / -1;
  margin-bottom: -3px;
  letter-spacing: .3px;
}
.rel-t { font-size: 11px; line-height: 1.55; color: var(--ink-600); }
.rel-a .qx-icon { width: 9px; height: 9px; color: var(--ink-400); align-self: center; }
.rel-a:hover .rel-t { color: var(--primary); }

.side-link {
  display: block;
  padding: 12px 13px;
  transition: all .14s;
}
.side-link:hover { border-color: var(--primary); background: var(--primary-050); }
.sl-t { display: block; font-size: 12px; font-weight: 700; color: var(--primary); margin-bottom: 4px; }
.sl-d { display: block; font-size: 10px; line-height: 1.62; color: var(--ink-500); }
.side-link .qx-icon { width: 10px; height: 10px; color: var(--primary); margin-top: 6px; }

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
  max-width: 464px;
  background: var(--surface);
  max-height: 90vh;
  overflow-y: auto;
  border: 1px solid var(--line-2);
}
.modal-hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 18px;
  border-bottom: 1px solid var(--line);
  background: var(--bg-2);
}
.modal-hd h3 { font-size: 14.5px; font-weight: 900; letter-spacing: -.3px; }
.modal-x {
  font-size: 13px;
  color: var(--ink-400);
  width: 22px; height: 22px;
  display: grid;
  place-items: center;
}
.modal-x:hover { color: var(--primary); }
.modal-bd { padding: 15px 18px 17px; display: flex; flex-direction: column; gap: 12px; }
.modal-d {
  font-size: 11.5px;
  line-height: 1.72;
  color: var(--ink-500);
  padding-bottom: 12px;
  border-bottom: 1px dashed var(--line);
}
.modal-d b { color: var(--primary); }
.mf-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.mf label {
  display: block;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ink-700);
  margin-bottom: 5px;
}
.mf label i { font-style: normal; color: var(--primary-3); margin-left: 2px; }
.mf input, .mf textarea {
  width: 100%;
  padding: 7px 9px;
  background: var(--bg);
  border: 1px solid var(--line-2);
  color: var(--ink-900);
  font-family: inherit;
  font-size: 12px;
  outline: none;
  resize: vertical;
}
.mf input:focus, .mf textarea:focus { border-color: var(--primary); background: #fff; }
.mf input::placeholder, .mf textarea::placeholder { color: var(--ink-400); }
.fm-err { margin-top: 4px; font-size: 10px; color: var(--primary-3); }
.fm-tip { margin-top: 4px; font-size: 10px; line-height: 1.6; color: var(--ink-400); }
.modal-acts { display: flex; gap: 8px; padding-top: 2px; }
.modal-acts .btn { flex: 1; }

.modal-done { padding: 28px 22px; text-align: center; }
.md-ic {
  display: grid;
  place-items: center;
  width: 40px; height: 40px;
  margin: 0 auto 13px;
  background: var(--ok-050);
  color: var(--ok);
}
.md-ic .qx-icon { width: 20px; height: 20px; }
.modal-done h4 { font-size: 16px; letter-spacing: -.4px; margin-bottom: 8px; }
.modal-done p { font-size: 11.5px; line-height: 1.75; color: var(--ink-500); }

/* ---------- 断点 ---------- */
@media (max-width: 1000px) {
  .td-grid { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .td-side { position: static; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .side-link { grid-column: 1 / -1; }
  .sc-g { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .rad-card { grid-template-columns: minmax(0, 1fr); gap: 14px; }
}
@media (max-width: 720px) {
  .sc-price { grid-template-columns: minmax(0, 1fr); }
  .asks { grid-template-columns: minmax(0, 1fr); }
  .flow { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .td-side { grid-template-columns: minmax(0, 1fr); }
  .mf-2 { grid-template-columns: minmax(0, 1fr); }
}
</style>
