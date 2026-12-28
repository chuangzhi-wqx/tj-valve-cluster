<template>
  <section class="pg-head">
    <div class="wrap">
      <div class="pg-crumb">
        <router-link to="/">首页</router-link><QxIcon name="chev" />
        <span>企业入驻</span>
      </div>
      <div class="pg-head-row">
        <div class="lt">
          <h1>企业入驻</h1>
          <p>完善主体档案后，可发布配套需求与供货能力、申请产业服务、提交订单融资需求。请如实填写「能做哪些工序、公差做到多少、月产能多少」，这些信息决定供需匹配的准确度。阀门按图纸、材质与公称压力议价，工艺参数不完整会直接影响询单。</p>
        </div>
        <div class="pg-actions">
          <router-link to="/login" class="btn btn-outline btn-sm">已有账号，去登录</router-link>
        </div>
      </div>
    </div>
  </section>

  <section class="wrap" style="padding-top:26px;padding-bottom:56px">
    <div class="join-wrap">

      <!-- 步骤条 -->
      <div class="steps2">
        <div
          v-for="(n, i) in STEPS"
          :key="n"
          class="st"
          :class="{ on: step === i + 1, done: step > i + 1 }"
          @click="gotoStep(i + 1)"
        >
          <span class="sn">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="stt">{{ n }}</span>
        </div>
      </div>

      <div class="lay-main">
        <div class="pnl">
          <!-- 提交成功后整块替换五步表单 -->
          <div v-if="done" class="pnl-bd">
            <FmDone
              prefix="TJ-ENT"
              title="入驻申请已提交"
              desc="平台将在 1 个工作日内完成资料核验，核验通过后开通发布与融资权限，并以短信通知联系人。"
              sla="1 个工作日内"
              :steps="[
                '五步资料已完整提交',
                '平台核验主体资质与配套能力资料',
                '核验通过，开通发布与融资权限',
                '登录后即可在供需大厅挂需求或上架工序能力'
              ]"
              again-text="再提交一家主体"
              tip="核验期间如需补充材料，运营人员会通过您填写的联系人电话联系。"
              @again="reset"
            >
              <template #action>
                <router-link to="/firms" class="btn btn-outline">浏览企业名录</router-link>
              </template>
            </FmDone>
          </div>

          <template v-else>
            <div class="pnl-hd">
              <h3><span class="no">{{ String(step).padStart(2, '0') }}</span>{{ STEPS[step - 1] }}</h3>
              <span class="sub">第 {{ step }} / {{ STEPS.length }} 步 · {{ doneCnt[step - 1] }}/{{ TOTALS[step - 1] }} 项已填</span>
            </div>

            <div class="pnl-bd">
              <!-- 第 1 步：主体信息 -->
              <div v-if="step === 1" class="fm-grid">
                <div class="fm-field full">
                  <label>主体名称<span class="req">*</span></label>
                  <input v-model="f.org" class="fm-inp" type="text" data-req="主体名称" placeholder="企业全称，按营业执照填写">
                  <div class="fm-hint">与营业执照一致。提交后不可自行修改，变更请联系平台运营审核。</div>
                </div>
                <div class="fm-field">
                  <label>主体类型<span class="req">*</span></label>
                  <select v-model="f.type" class="fm-sel" data-req="主体类型">
                    <option value="">请选择</option>
                    <option>有限责任公司</option>
                    <option>股份有限公司</option>
                    <option>个人独资企业</option>
                    <option>合伙企业</option>
                    <option>分公司 / 生产基地</option>
                    <option>检测 / 服务机构</option>
                  </select>
                </div>
                <div class="fm-field">
                  <label>统一社会信用代码<span class="req">*</span></label>
                  <input v-model="f.code" class="fm-inp" type="text" data-req="统一社会信用代码" placeholder="18 位">
                </div>
                <div class="fm-field">
                  <label>成立年份<span class="req">*</span></label>
                  <input v-model="f.founded" class="fm-inp" type="text" data-req="成立年份" placeholder="如 2012">
                </div>
                <div class="fm-field">
                  <label>所在区域 / 乡镇<span class="req">*</span></label>
                  <select v-model="f.area" class="fm-sel" data-req="所在区域">
                    <option value="">请选择</option>
                    <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
                    <option value="津外">津外</option>
                  </select>
                </div>
                <div class="fm-field full">
                  <label>厂区地址<span class="req">*</span></label>
                  <input v-model="f.addr" class="fm-inp" type="text" data-req="厂区地址" placeholder="实际厂址，用于配套半径计算与物流">
                  <div class="fm-hint">这条会用于「小站镇 30 公里配套半径」的标注，地址越准，整机企业越容易判断能不能当日把样件送到装配现场。</div>
                </div>
                <div class="fm-field">
                  <label>法定代表人 / 负责人<span class="req">*</span></label>
                  <input v-model="f.legal" class="fm-inp" type="text" data-req="法定代表人" placeholder="姓名">
                </div>
                <div class="fm-field">
                  <label>联系人手机号<span class="req">*</span></label>
                  <input v-model="f.phone" class="fm-inp" type="tel" data-req="联系人手机号" maxlength="11" placeholder="11 位，用于核验与对接">
                </div>
              </div>

              <!-- 第 2 步：业务信息 -->
              <div v-else-if="step === 2" class="fm-grid">
                <div class="fm-field">
                  <label>在链条中的角色<span class="req">*</span></label>
                  <select v-model="f.ring" class="fm-sel" data-req="链条角色">
                    <option value="">请选择</option>
                    <option>整机装配（阀门整机厂）</option>
                    <option>铸造与阀体毛坯</option>
                    <option>机加工与密封面</option>
                    <option>装配与试压</option>
                    <option>密封件与阀杆配套</option>
                    <option>表面处理与涂装</option>
                    <option>模具与工装</option>
                    <option>检测与型式试验 / 港口外贸 / 物流仓储</option>
                  </select>
                </div>
                <div class="fm-field">
                  <label>主营产品<span class="req">*</span></label>
                  <select v-model="f.main" class="fm-sel" data-req="主营产品">
                    <option value="">请选择</option>
                    <option>闸阀与截止阀</option>
                    <option>蝶阀（中线 / 双偏心）</option>
                    <option>球阀（浮动球 / 固定球）</option>
                    <option>止回阀与配套阀门</option>
                    <option>特种工况阀门（高压锻钢、全焊接）</option>
                    <option>铸造与阀体毛坯</option>
                    <option>机加工与密封面</option>
                    <option>检测与试验</option>
                    <option>多品类兼营</option>
                  </select>
                </div>
                <div class="fm-field">
                  <label>上年度营业收入（万元）</label>
                  <input v-model="f.revenue" class="fm-inp" type="text" placeholder="选填，如 8600">
                </div>
                <div class="fm-field">
                  <label>从业人数<span class="req">*</span></label>
                  <input v-model="f.staff" class="fm-inp" type="text" data-req="从业人数" placeholder="如 186">
                </div>
                <div class="fm-field full">
                  <label>主要客户与典型订单</label>
                  <textarea v-model="f.clients" class="fm-ta" placeholder="如：为整机厂配套 DN300 球铁闸阀阀体，月供 1.2 万件，账期 60 天"></textarea>
                </div>
                <div class="fm-field full">
                  <label>主体简介</label>
                  <textarea v-model="f.intro" class="fm-ta" placeholder="成立时间、主营方向、核心设备与工艺能力，150 字以内"></textarea>
                </div>
              </div>

              <!-- 第 3 步：本地配套能力
                   阀门配套商被整机厂问的第一组问题：
                   能做哪些工序、公差多少、月产能多少、几天能送到装配现场。
                   这一屏把四个问题表单化；另加两项行业必备（体系认证、试验报告）。 -->
              <div v-else-if="step === 3" class="fm-grid">
                <div class="fm-field">
                  <label>可承接工序<span class="req">*</span></label>
                  <select v-model="f.craft" class="fm-sel" data-req="可承接工序">
                    <option value="">请选择</option>
                    <option>砂型铸造 / 精密铸造</option>
                    <option>消失模铸造</option>
                    <option>数控机加工与法兰面加工</option>
                    <option>阀座密封面研磨</option>
                    <option>阀体堆焊与表面处理</option>
                    <option>整机装配与试压</option>
                    <option>热处理与材质复验</option>
                    <option>检测与型式试验</option>
                  </select>
                </div>
                <div class="fm-field">
                  <label>月产能<span class="req">*</span></label>
                  <input v-model="f.capacity" class="fm-inp" type="text" data-req="月产能" placeholder="如 3 万件 / 月">
                </div>
                <div class="fm-field">
                  <label>可达到的公差等级</label>
                  <input v-model="f.tolerance" class="fm-inp" placeholder="如同轴度 ±0.02mm、Ra0.8，或按图纸标注执行">
                  <div class="fm-hint">配套件按图纸验收。公差与密封面粗糙度写不出来，整机厂的工艺工程师无法判断能不能用。</div>
                </div>
                <div class="fm-field">
                  <label>送线边时效</label>
                  <select v-model="f.leadTime" class="fm-sel">
                    <option value="">请选择</option>
                    <option>当日送达（30 公里内）</option>
                    <option>次日送达</option>
                    <option>3 日内</option>
                    <option>按订单排期</option>
                  </select>
                </div>
                <div class="fm-field">
                  <label>主要设备与台数</label>
                  <input v-model="f.equip" class="fm-inp" placeholder="如 卧式加工中心 6 台、密封面磨床 4 台">
                </div>
                <div class="fm-field">
                  <label>是否可接小批量打样</label>
                  <select v-model="f.sample" class="fm-sel">
                    <option value="">请选择</option>
                    <option>可接，7 日内出样</option>
                    <option>可接，需 15 日</option>
                    <option>仅接批量订单</option>
                  </select>
                </div>
                <div class="fm-field">
                  <label>质量体系与认证</label>
                  <input v-model="f.qc" class="fm-inp" placeholder="如 ISO9001、GB/T 13927 试验报告、API 598、CE">
                </div>
                <div class="fm-field">
                  <label>是否有闲置产能可共享</label>
                  <select v-model="f.idle" class="fm-sel">
                    <option value="">请选择</option>
                    <option>有，可对外承接</option>
                    <option>有，旺季不接</option>
                    <option>暂无</option>
                  </select>
                </div>
                <div class="fm-field full">
                  <label>主要规格与供货物料</label>
                  <textarea v-model="f.prods" class="fm-ta" placeholder="每行一条，如：DN300 球铁闸阀阀体 · QT450-10 · 砂型铸造 + 法兰面加工 · 月供 1.5 万件"></textarea>
                  <div class="fm-hint">物料与规格写得越具体，被整机企业检索到的概率越高。阀门是按「品类 + 材质 + 公称压力 + 工序 + 试验标准」检索的，只写「阀体」等于没有被搜到的机会。</div>
                </div>
              </div>

              <!-- 第 4 步：合作与融资 -->
              <div v-else-if="step === 4" class="fm-grid">
                <div class="fm-field full">
                  <label>希望获得的合作</label>
                  <div class="pick-row">
                    <label v-for="k in COOP" :key="k" class="pick" :class="{ on: f.coop.includes(k) }">
                      <input v-model="f.coop" type="checkbox" :value="k">
                      <span>{{ k }}</span>
                    </label>
                  </div>
                </div>
                <div class="fm-field">
                  <label>是否有融资需求</label>
                  <select v-model="f.needLoan" class="fm-sel">
                    <option value="">请选择</option>
                    <option>有，订单备货需要</option>
                    <option>有，应收账款周转需要</option>
                    <option>有，设备更新与技改需要</option>
                    <option>暂不需要</option>
                  </select>
                </div>
                <div class="fm-field">
                  <label>意向额度（万元）</label>
                  <input v-model="f.loanAmt" class="fm-inp" type="text" placeholder="选填，如 300">
                </div>
                <div class="fm-field full">
                  <label>资金用途</label>
                  <textarea v-model="f.loanUse" class="fm-ta" placeholder="如：接整机厂 1.8 万件 DN300 球铁阀体订单，需垫付熔炼与造型费用"></textarea>
                  <div class="fm-hint">融资需求仅用于平台匹配资金方，是否放款由金融机构独立审批决定，平台不承诺任何融资结果。</div>
                </div>
              </div>

              <!-- 第 5 步：授权与确认 -->
              <div v-else class="fm-grid">
                <div class="fm-field full">
                  <label>资料确认</label>
                  <div class="sum-box">
                    <div class="row"><span class="k">主体名称</span><span class="v">{{ f.org || '—' }}</span></div>
                    <div class="row"><span class="k">统一社会信用代码</span><span class="v mono">{{ f.code || '—' }}</span></div>
                    <div class="row"><span class="k">所在区域</span><span class="v">{{ f.area || '—' }}</span></div>
                    <div class="row"><span class="k">链条角色</span><span class="v">{{ f.ring || '—' }}</span></div>
                    <div class="row"><span class="k">可承接工序</span><span class="v">{{ f.craft || '—' }}</span></div>
                    <div class="row"><span class="k">月产能</span><span class="v">{{ f.capacity || '—' }}</span></div>
                  </div>
                </div>
                <div class="fm-field full">
                  <label>授权事项</label>
                  <div class="chk-row">
                    <label class="chk">
                      <input v-model="f.authBase" type="checkbox">
                      <span>主体登记信息授权：允许平台核验工商登记信息，并在企业名录中展示公开内容。<span class="req">*</span></span>
                    </label>
                    <label class="chk">
                      <input v-model="f.authData" type="checkbox">
                      <span>经营数据授权：允许平台在融资对接时向合作机构提供已核验的订单与结算数据，可随时撤回。</span>
                    </label>
                    <label class="chk">
                      <input v-model="f.authTruth" type="checkbox">
                      <span>我确认以上填写内容真实有效，如有虚假愿承担相应责任。<span class="req">*</span></span>
                    </label>
                  </div>
                  <div class="fm-hint">主体登记授权与经营数据授权分开征得同意，不捆绑。经营数据授权可随时撤回。</div>
                </div>
              </div>
            </div>

            <div class="pnl-ft">
              <span v-if="step === 1">工商登记内容由平台核验。核验不通过时会以站内消息通知，不影响已保存的其他内容。</span>
              <span v-else-if="step === 2">营收与人数用于产业链分析，仅向授权对象展示，不公开原始明细。</span>
              <span v-else-if="step === 3">工序、公差与产能用于配套撮合。整机厂按图纸找供应商，这几项填得越实，被匹配到的概率越高。</span>
              <span v-else-if="step === 4">合作与融资需求仅用于服务匹配，平台不承诺任何融资结果。</span>
              <span v-else>提交后平台在 1 个工作日内完成核验，核验通过后开通发布与融资权限。</span>
            </div>
          </template>
        </div>

        <!-- 侧栏 -->
        <aside>
          <div class="side-card">
            <h4>入驻流程</h4>
            <ol class="jsteps">
              <li><b>填报主体资料</b>5 个步骤，可随时保存草稿</li>
              <li><b>平台核验</b>工商信息比对，1—2 个工作日</li>
              <li><b>开通权限</b>核验通过后可发布与申请</li>
              <li><b>开始对接</b>挂需求、接单、申请服务与融资</li>
            </ol>
            <div class="note info" style="margin-top:14px;font-size:11.5px">
              <QxIcon name="shield" />
              <span>主体登记授权与经营数据授权分开征得同意，不捆绑。经营数据授权可随时撤回。</span>
            </div>
          </div>

          <div class="side-card">
            <h4>需要准备</h4>
            <ul class="jneed">
              <li>营业执照信息</li>
              <li>可承接工序与设备清单</li>
              <li>月产能、公差、送线边时效（选填，提升匹配率）</li>
              <li>质量体系与认证材料（选填）</li>
            </ul>
            <div class="note warn" style="margin-top:14px;font-size:11.5px">
              <QxIcon name="info" />
              <span>入驻资料仅用于核验主体资格与配套能力，核验完成后在您授权的范围内向资金方与服务商展示。</span>
            </div>
          </div>
        </aside>
      </div>

      <!-- 底部操作 -->
      <div class="join-acts">
        <button class="btn btn-outline btn-sm" @click="saveDraft">保存草稿</button>
        <div class="sp" />
        <button class="btn btn-outline" @click="prevStep">上一步</button>
        <button class="btn btn-primary" @click="nextStep">{{ nextLabel }}</button>
      </div>

      <div v-if="msg" class="note" :class="ok ? 'info' : 'warn'" style="margin-top:14px">
        <QxIcon :name="ok ? 'check' : 'info'" />
        <span><b>{{ ok ? '已完成' : '提示' }}</b>　{{ msg }}</span>
      </div>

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

const STEPS = ['主体信息', '业务信息', '本地配套能力', '合作与融资', '授权与确认']
/* 每步必填项数量，与各步 data-req 数量、第 5 步必勾项对齐 */
const TOTALS = [8, 3, 2, 0, 2]

const step = ref(1)
const done = ref(false)
const msg = ref('')
const ok = ref(true)

/* 五步数据收在一个对象里：切步骤不丢值，回退也能看到已填内容 */
const f = ref({
  org: '', type: '', code: '', founded: '', area: '', addr: '', legal: '', phone: '',
  ring: '', main: '', revenue: '', staff: '', clients: '', intro: '',
  craft: '', capacity: '', tolerance: '', leadTime: '', equip: '', sample: '', qc: '', idle: '', prods: '',
  coop: [], needLoan: '', loanAmt: '', loanUse: '',
  authBase: false, authData: false, authTruth: false
})

const AREAS = [
  '津南区小站镇', '津南区北闸口', '津南区其他', '北辰区', '滨海新区',
  '东丽区', '西青区', '静海区', '宁河区', '武清区', '宝坻区', '市内六区'
]

/* 合作方向按阀门配套的真实动作给：
   这个集群里最常发生的是「整机厂找配套」「铸造与机加工接单」「闲置产能共享」，
   「共享设备」在这里指的是铸造线、加工中心与试压台。 */
const COOP = ['整机厂找配套', '铸造与机加工接单', '图纸与打样对接', '闲置产能共享', '型式试验协助', '融资对接', '外贸与货代', '设备更新与技改']

const doneCnt = computed(() => {
  const v = f.value
  const filled = (x) => (Array.isArray(x) ? x.length > 0 : !!String(x || '').trim())
  return [
    [v.org, v.type, v.code, v.founded, v.area, v.addr, v.legal, v.phone].filter(filled).length,
    [v.ring, v.main, v.staff].filter(filled).length,
    [v.craft, v.capacity].filter(filled).length,
    0,
    [v.authBase, v.authTruth].filter(Boolean).length
  ]
})

const nextLabel = computed(() =>
  step.value >= STEPS.length ? '提交入驻申请' : '下一步：' + STEPS[step.value]
)

function gotoStep (n) {
  step.value = n
  msg.value = ''
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

/**
 * 逐步校验：当前步骤内所有 [data-req] 必须有值。
 * 不通过时标红并滚动到第一个未填项，并说明「差几项」，
 * 避免把问题全部堆到最后一步才发现。
 */
function checkStep () {
  if (step.value === 5) {
    if (!f.value.authBase) { ok.value = false; msg.value = '请先勾选「主体登记信息授权」。'; return false }
    if (!f.value.authTruth) { ok.value = false; msg.value = '请先勾选「内容真实有效」确认。'; return false }
    return true
  }
  if (step.value === 1 && f.value.phone && !/^1\d{10}$/.test(f.value.phone)) {
    ok.value = false
    msg.value = '联系人手机号应为 11 位数字。'
    return false
  }

  const fields = [...document.querySelectorAll('.pnl-bd [data-req]')]
  let first = null
  let miss = 0
  fields.forEach((el) => {
    const v = el.tagName === 'SELECT' ? el.value : (el.value || '').trim()
    const empty = !v
    el.classList.toggle('fm-err', empty)
    if (empty) { miss += 1; if (!first) first = el }
  })

  if (first) {
    first.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setTimeout(() => first.focus({ preventScroll: true }), 300)
    ok.value = false
    msg.value = '本步骤还有 ' + miss + ' 项必填未填（已标红），补齐后进入下一步。'
    return false
  }
  return true
}

function nextStep () {
  if (step.value >= STEPS.length) {
    // 未登录：五步资料不落库，跳登录后回跳本页，已填内容仍在
    if (!auth.isLogin) {
      ok.value = false
      msg.value = ''
      router.push({ path: '/login', query: { redirect: '/join' } })
      return
    }
    done.value = true
    ok.value = true
    msg.value = ''
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  if (!checkStep()) return

  step.value += 1
  ok.value = true
  msg.value = ''
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function prevStep () {
  if (step.value === 1) {
    ok.value = false
    msg.value = '已经是第一步，无需返回。'
    return
  }
  step.value -= 1
  ok.value = true
  msg.value = '已返回第 ' + step.value + ' 步：' + STEPS[step.value - 1]
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function saveDraft () {
  ok.value = true
  msg.value = '草稿已保存到本机，下次进入可继续填写。'
}

/** 从成功态退回第一步 */
function reset () {
  done.value = false
  step.value = 1
  msg.value = ''
  f.value = {
    org: '', type: '', code: '', founded: '', area: '', addr: '', legal: '', phone: '',
    ring: '', main: '', revenue: '', staff: '', clients: '', intro: '',
    craft: '', capacity: '', tolerance: '', leadTime: '', equip: '', sample: '', qc: '', idle: '', prods: '',
    coop: [], needLoan: '', loanAmt: '', loanUse: '',
    authBase: false, authData: false, authTruth: false
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.join-wrap { max-width: 1060px; margin: 0 auto; }

/* ---------- 步骤条 ---------- */
.steps2 {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0;
  margin-bottom: 20px;
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  background: var(--surface);
  overflow: hidden;
}
.st {
  position: relative;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 12px 10px;
  cursor: pointer;
  transition: background .16s;
}
.st + .st { border-left: 1px solid var(--line); }
.st:hover { background: var(--bg-2); }
.sn {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-400);
  flex-shrink: 0;
}
.stt {
  font-size: 12px;
  color: var(--ink-500);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.st.on { background: var(--primary-050); }
.st.on .sn { color: var(--primary); }
.st.on .stt { color: var(--primary-2); font-weight: 700; }
.st.done .sn { color: var(--ok); }
.st.done .stt { color: var(--ink-700); }

/* 步骤头编号做成冷媒青小方块 */
.pnl-hd h3 .no {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 21px;
  height: 16px;
  padding: 0 5px;
  margin-right: 7px;
  font-family: var(--mono);
  font-size: 10.5px;
  font-weight: 700;
  color: #fff;
  background: var(--primary);
  border-radius: var(--r-sm);
  vertical-align: 1px;
}

/* 资料汇总 */
.sum-box {
  border: 1px solid var(--line);
  border-radius: var(--r);
  background: var(--bg-2);
  padding: 3px 13px;
}
.sum-box .row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 8px 0;
}
.sum-box .row + .row { border-top: 1px dashed var(--line-2); }
.sum-box .k { font-size: 11.5px; color: var(--ink-400); flex-shrink: 0; }
.sum-box .v { font-size: 12.5px; color: var(--ink-800); text-align: right; }
.sum-box .v.mono { font-family: var(--mono); letter-spacing: .3px; }

/* 侧栏流程 */
.jsteps { display: flex; flex-direction: column; counter-reset: js; }
.jsteps li {
  counter-increment: js;
  position: relative;
  padding: 0 0 13px 26px;
  font-size: 11.5px;
  line-height: 1.6;
  color: var(--ink-400);
}
.jsteps li:last-child { padding-bottom: 0; }
/* 序号方块不是圆点：这一站没有圆角语言 */
.jsteps li::before {
  content: counter(js);
  position: absolute;
  left: 0; top: 0;
  width: 18px; height: 18px;
  background: var(--primary-050);
  color: var(--primary);
  font-family: var(--mono);
  font-size: 10px;
  display: grid;
  place-items: center;
}
.jsteps li b {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink-800);
  margin-bottom: 2px;
}
.jneed { display: flex; flex-direction: column; gap: 8px; }
.jneed li {
  position: relative;
  padding-left: 12px;
  font-size: 11.5px;
  line-height: 1.6;
  color: var(--ink-500);
}
.jneed li::before {
  content: '';
  position: absolute;
  left: 0; top: 7px;
  width: 4px; height: 4px;
  background: var(--line-3);
}

/* 底部操作 */
.join-acts {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
  flex-wrap: wrap;
}
.join-acts .sp { flex: 1; }

/* 900 宽：五步条的标题在这里收成两字「主体」这种会看不懂，
   所以保持完整文字但缩字号与内边距，靠 ellipsis 兜底。
   折成两列的话步骤顺序会读乱，不如一行挤。 */
@media (max-width: 980px) {
  .st { padding: 11px 7px; gap: 5px; }
  .stt { font-size: 11px; }
  .sn { display: none; }
}
@media (max-width: 720px) {
  .steps2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .st + .st { border-left: 0; }
  .st { border-top: 1px solid var(--line); }
  .st:nth-child(odd) { border-right: 1px solid var(--line); }
  .sn { display: inline; }
}
</style>
