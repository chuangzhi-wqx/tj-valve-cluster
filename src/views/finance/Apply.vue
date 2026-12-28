<template>
  <section class="pg-head">
    <div class="wrap">
      <div class="pg-crumb">
        <router-link to="/">首页</router-link><QxIcon name="chev" />
        <router-link to="/finance">金融赋能</router-link><QxIcon name="chev" />
        <span>融资申请</span>
      </div>
      <div class="pg-head-row">
        <div class="lt">
          <h1>提交融资需求</h1>
          <p>填写资金用途与可提供的凭据，平台在授权范围内核验并转交合作机构。是否放款、额度与利率全部由机构独立审批决定，平台不参与决策、不设资金池、不收取居间费用。</p>
        </div>
        <div class="pg-actions">
          <router-link to="/finance" class="btn btn-outline btn-sm">返回金融赋能</router-link>
        </div>
      </div>
    </div>
  </section>

  <section class="wrap" style="padding-top:26px;padding-bottom:56px">
    <div class="lay-main">

      <div class="pnl">
        <div v-if="done" class="pnl-bd">
          <FmDone
            prefix="TJ-FIN"
            title="融资需求已提交"
            desc="平台将在 1 个工作日内完成场景核验，核验后转交合作机构。机构会独立联系您补充材料。"
            sla="1 个工作日内"
            :steps="[
              '需求已进入受理队列',
              '平台核验场景与凭据匹配度',
              '转交合作金融机构，机构独立审贷',
              '机构反馈结果，平台协助补充材料'
            ]"
            again-text="再提交一笔"
            tip="受理编号用于进度查询。平台不承诺融资结果，额度与利率以机构审批为准。"
            @again="reset"
          >
            <template #action>
              <router-link to="/finance" class="btn btn-outline">查看融资场景</router-link>
            </template>
          </FmDone>
        </div>

        <template v-else>
          <div class="pnl-hd">
            <h3>需求信息</h3>
            <span class="sub">{{ auth.isLogin ? '已登录 · ' + (auth.orgName || '当前主体') : '未登录可填写，提交时需登录' }}</span>
          </div>

          <div class="pnl-bd">
            <div class="fm-grid">
              <div class="fm-field full">
                <label>融资场景<span class="req">*</span></label>
                <div class="pick-row">
                  <label v-for="s in SCENES" :key="s.key" class="pick" :class="{ on: f.scene === s.key }">
                    <input v-model="f.scene" type="radio" :value="s.key">
                    <span>{{ s.name }}</span>
                  </label>
                </div>
                <div class="fm-hint">{{ sceneHint }}</div>
              </div>

              <div class="fm-field">
                <label>申请金额（万元）<span class="req">*</span></label>
                <input v-model="f.amount" class="fm-inp" type="text" data-req="申请金额" placeholder="如 300">
              </div>
              <div class="fm-field">
                <label>期望期限<span class="req">*</span></label>
                <select v-model="f.term" class="fm-sel" data-req="期望期限">
                  <option value="">请选择</option>
                  <option>3 个月以内</option>
                  <option>3—6 个月</option>
                  <option>6—12 个月</option>
                  <option>1—3 年</option>
                  <option>3 年以上（设备类）</option>
                </select>
              </div>

              <div class="fm-field">
                <label>主体名称<span class="req">*</span></label>
                <input v-model="f.org" class="fm-inp" type="text" data-req="主体名称" placeholder="按营业执照填写">
              </div>
              <div class="fm-field">
                <label>联系人手机号<span class="req">*</span></label>
                <input v-model="f.phone" class="fm-inp" type="tel" data-req="联系人手机号" maxlength="11" placeholder="用于机构回电">
              </div>

              <div class="fm-field">
                <label>上年度营业收入（万元）</label>
                <input v-model="f.revenue" class="fm-inp" type="text" placeholder="选填，如 8600">
              </div>
              <div class="fm-field">
                <label>是否有链主采购关系</label>
                <select v-model="f.lead" class="fm-sel">
                  <option value="">请选择</option>
                  <option>有，连续配套 6 个月以上</option>
                  <option>有，6 个月以内</option>
                  <option>暂无</option>
                </select>
              </div>

              <div class="fm-field full">
                <label>可提供的凭据<span class="req">*</span></label>
                <div class="pick-row">
                  <label v-for="p in PROOFS" :key="p" class="pick" :class="{ on: f.proofs.includes(p) }">
                    <input v-model="f.proofs" type="checkbox" :value="p">
                    <span>{{ p }}</span>
                  </label>
                </div>
                <div class="fm-hint">凭据越具体，机构核验越快。一项都没有的话，多数产品无法受理。</div>
              </div>

              <div class="fm-field full">
                <label>资金用途<span class="req">*</span></label>
                <textarea v-model="f.use" class="fm-ta" data-req="资金用途" placeholder="如：接整机厂 1.8 万件 DN300 球铁阀体订单，需垫付生铁、废钢采购款与模具摊销，交期 45 天，账期 90 天"></textarea>
              </div>

              <div class="fm-field full">
                <label>补充说明</label>
                <textarea v-model="f.note" class="fm-ta" placeholder="选填。如已有银行授信、抵押物情况、历史融资记录、设备清单等，写清有助于机构判断"></textarea>
              </div>
            </div>

            <div style="margin-top:18px">
              <label class="chk">
                <input v-model="f.authData" type="checkbox">
                <span>我同意平台在本次融资对接范围内，向合作机构提供经核验的经营数据，可随时撤回。<span class="req">*</span></span>
              </label>
              <label class="chk" style="margin-top:10px">
                <input v-model="f.authTruth" type="checkbox">
                <span>我确认填写内容真实有效，理解平台不承诺融资结果。<span class="req">*</span></span>
              </label>
            </div>

            <div class="fm-acts">
              <button class="btn btn-primary btn-lg" :disabled="submitting" @click="submit">
                {{ submitting ? '提交中…' : '提交融资需求' }}
              </button>
              <router-link to="/finance" class="btn btn-outline">先看场景说明</router-link>
            </div>

            <div v-if="msg" class="note warn" style="margin-top:14px">
              <QxIcon name="info" />
              <span><b>提交未完成</b>　{{ msg }}</span>
            </div>
          </div>

          <div class="pnl-ft">
            平台在流程中的角色为信息组织与需求匹配，不参与授信决策、不承担担保责任、不设资金池。审批结果与放款条件以合作金融机构最终决定为准。
          </div>
        </template>
      </div>

      <aside>
        <div class="side-card">
          <h4>提交后会发生什么</h4>
          <ol class="flow-l">
            <li><b>受理</b>1 个工作日内确认需求完整</li>
            <li><b>核验</b>核对场景与凭据是否匹配</li>
            <li><b>转交</b>按场景转给对应合作机构</li>
            <li><b>独立审贷</b>机构自行尽调、审批、放款</li>
          </ol>
        </div>

        <div class="side-card">
          <h4>常见问题</h4>
          <div class="faq">
            <div class="q">平台服务费的收取方式<i class="mk" /></div>
            <div class="a">不收。平台不经手资金、不抽取佣金，也不收居间费用。建设期内的对接服务全部免费。</div>
          </div>
          <div class="faq">
            <div class="q">审批结果由金融机构独立决定<i class="mk" /></div>
            <div class="a">不能，也不该这样承诺。平台只做信息组织与需求转交，放款与否由金融机构独立决定。</div>
          </div>
          <div class="faq">
            <div class="q">无规范财务报表主体的申请方式<i class="mk" /></div>
            <div class="a">可以试。订单融资与反向保理这两类，主要看订单与验收凭据，不看财报。但凭据必须真实可核。</div>
          </div>
          <div class="faq">
            <div class="q">经营数据的可见范围<i class="mk" /></div>
            <div class="a">不会。原始数据不出主体，只在您单独授权后向指定机构提供，且可随时撤回。</div>
          </div>
        </div>

        <div class="side-card">
          <h4>场景选择参考</h4>
          <p class="ask-t">按资金占用环节选择：接单后尚未开工选订单备料，已交货账期未到选应收账款，更换设备选技改，货物在途选出口备货。</p>
          <router-link to="/finance" class="btn btn-outline btn-sm btn-block" style="margin-top:12px">查看四类场景</router-link>
        </div>
      </aside>

    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import QxIcon from '@/components/QxIcon.vue'
import FmDone from '@/components/FmDone.vue'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const SCENES = [
  { key: 'order', name: '订单与配套融资', hint: '接了单、要垫料钱。需采购订单、送货单、验收单、对账单。' },
  { key: 'ar', name: '应收账款反向保理', hint: '货已交付、账期未到。需合同、发票、验收单，且由整机厂确认应付。' },
  { key: 'equip', name: '设备更新与技改', hint: '要换设备、一次性掏不出。需设备报价、技改方案与在手订单。' },
  { key: 'export', name: '出口订单融资', hint: '出口备货、收汇周期长。需外贸合同、报关单、提单。' }
]

const PROOFS = ['采购订单', '送货单', '验收单', '对账单', '发票', '银行流水', '设备报价单', '报关单与提单', '链主应付确认']

const f = ref({
  scene: '', amount: '', term: '', org: '', phone: '', revenue: '', lead: '',
  proofs: [], use: '', note: '', authData: false, authTruth: false
})

const submitting = ref(false)
const done = ref(false)
const msg = ref('')

const sceneHint = computed(() => SCENES.find((s) => s.key === f.value.scene)?.hint || '先选场景，下方会提示这一类需要准备什么。')

function submit () {
  if (submitting.value) return
  msg.value = ''

  if (!f.value.scene) { msg.value = '请选择融资场景。'; return }

  const reqs = [...document.querySelectorAll('[data-req]')]
  let first = null
  reqs.forEach((el) => {
    const v = el.tagName === 'SELECT' ? el.value : (el.value || '').trim()
    const empty = !v
    el.classList.toggle('fm-err', empty)
    if (empty && !first) first = el
  })
  if (first) {
    first.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setTimeout(() => first.focus({ preventScroll: true }), 300)
    msg.value = '「' + first.getAttribute('data-req') + '」为必填项，请补充后再提交。'
    return
  }
  if (!f.value.proofs.length) { msg.value = '请至少勾选一项可提供的凭据。'; return }
  if (f.value.phone && !/^1\d{10}$/.test(f.value.phone)) { msg.value = '联系人手机号应为 11 位数字。'; return }
  if (!f.value.authData) { msg.value = '请先勾选经营数据授权。'; return }
  if (!f.value.authTruth) { msg.value = '请先勾选内容真实有效确认。'; return }

  // 未登录：填好的内容留在原页，跳登录后回跳继续提交
  if (!auth.isLogin) {
    router.push({ path: '/login', query: { redirect: '/finance/apply' } })
    return
  }

  submitting.value = true
  setTimeout(() => {
    submitting.value = false
    done.value = true
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, 800)
}

function reset () {
  done.value = false
  msg.value = ''
  f.value = {
    scene: '', amount: '', term: '', org: '', phone: '', revenue: '', lead: '',
    proofs: [], use: '', note: '', authData: false, authTruth: false
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.flow-l { display: flex; flex-direction: column; counter-reset: fl; }
.flow-l li {
  counter-increment: fl;
  position: relative;
  padding: 0 0 13px 24px;
  font-size: 11.5px;
  line-height: 1.6;
  color: var(--ink-400);
}
.flow-l li:last-child { padding-bottom: 0; }
/* 序号方块不是圆点 */
.flow-l li::before {
  content: counter(fl);
  position: absolute;
  left: 0; top: 0;
  width: 17px; height: 17px;
  background: var(--primary-050);
  color: var(--primary);
  font-family: var(--mono);
  font-size: 9.5px;
  display: grid;
  place-items: center;
}
.flow-l li b {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-800);
  margin-bottom: 2px;
}

.faq + .faq { margin-top: 10px; padding-top: 10px; border-top: 1px dashed var(--line-2); }
.faq .q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ink-800);
  line-height: 1.55;
}
/* 加号用两条伪元素画，不用文字「+」：文字加号在不同字体下
   基线位置差很多，会跟右侧文字对不齐。 */
.faq .q .mk {
  position: relative;
  width: 10px; height: 10px;
  flex-shrink: 0;
}
.faq .q .mk::before,
.faq .q .mk::after {
  content: '';
  position: absolute;
  background: var(--accent-ink);
}
.faq .q .mk::before { left: 0; top: 4.5px; width: 10px; height: 1px; }
.faq .q .mk::after { left: 4.5px; top: 0; width: 1px; height: 10px; }
.faq .a {
  margin-top: 5px;
  font-size: 11px;
  line-height: 1.72;
  color: var(--ink-500);
}
.ask-t {
  font-size: 11.5px;
  line-height: 1.75;
  color: var(--ink-500);
}
.btn-block { width: 100%; }
</style>
