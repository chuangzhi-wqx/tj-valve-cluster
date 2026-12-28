<template>
  <section class="pg-head">
    <div class="wrap">
      <div class="pg-crumb">
        <router-link to="/">首页</router-link><QxIcon name="chev" />
        <span>合作与联系</span>
      </div>
      <div class="pg-head-row">
        <div class="lt">
          <h1>合作与联系</h1>
          <p>平台处于建设期，欢迎产业链主体、服务机构、金融机构与园区参与共建。不同角色的合作方式与所需材料不同，请按类型选择。</p>
        </div>
        <div class="pg-actions">
          <router-link to="/join" class="btn btn-primary btn-sm">企业入驻 <QxIcon name="arrow" /></router-link>
        </div>
      </div>
    </div>
  </section>

  <section class="wrap" style="padding-top:24px;padding-bottom:52px">

    <!-- 四类合作 -->
    <div class="c4">
      <div class="cap">
        <span class="ic"><QxIcon name="factory" /></span>
        <h4>主体入驻</h4>
        <p>整机企业、铸造与机加工配套厂、检测机构与港口外贸服务商免费入驻。配套能力按阀门品类、口径范围与工序登记，登记越细，匹配越准。</p>
        <div class="ft"><router-link to="/join">在线提交入驻申请 →</router-link></div>
      </div>
      <div class="cap">
        <span class="ic"><QxIcon name="bank" /></span>
        <h4>金融机构合作</h4>
        <p>共建产业金融场景，获取批量合格客户与可核验的订单、验收、结算数据，降低单户获客与尽调成本。</p>
        <div class="ft">需提供机构资质与授权文件</div>
      </div>
      <div class="cap">
        <span class="ic"><QxIcon name="wrench" /></span>
        <h4>服务商入驻</h4>
        <p>检测认证、模具共享、工业设计、设备维保、外贸货代等服务能力上架共享目录，按服务计价、按单结算。</p>
        <div class="ft">需提供服务能力与资质证明</div>
      </div>
      <div class="cap">
        <span class="ic"><QxIcon name="pin" /></span>
        <h4>园区与主管部门</h4>
        <p>模式可整体复制到其他制造业集群，提供标准化功能模块、数据规范与运营方案。</p>
        <div class="ft">可提供复制方案与案例说明</div>
      </div>
    </div>

    <div class="lay-main" style="margin-top:22px">
      <div class="pnl">
        <div class="pnl-hd">
          <h3>{{ done ? '合作意向已受理' : '留下联系方式' }}</h3>
          <span class="sub">{{ done ? '受理编号可在下方查看' : (auth.isLogin ? '已登录 · ' + (auth.orgName || '当前账号') : '未登录可填写，提交时需登录') }}</span>
        </div>
        <div class="pnl-bd">
          <FmDone
            v-if="done"
            prefix="TJ-CO"
            title="合作意向已受理"
            desc="平台运营人员将在 1 个工作日内按您留存的联系方式回电对接，请留意来电。"
            sla="1 个工作日内"
            :steps="[
              '意向已进入受理队列',
              '运营人员电话核实合作类型与需求',
              '按类型转交对应负责人并约定下一步'
            ]"
            again-text="再提交一条"
            tip="受理编号用于后续进度查询，请一并保留。同一主体重复提交会合并为一条记录。"
            @again="reset"
          >
            <template #action>
              <router-link to="/" class="btn btn-outline">返回首页</router-link>
            </template>
          </FmDone>

          <template v-else>
            <div class="fm-grid">
              <div class="fm-field">
                <label>您的称呼<span class="req">*</span></label>
                <input class="fm-inp" type="text" data-req="您的称呼" placeholder="姓名">
              </div>
              <div class="fm-field">
                <label>手机号<span class="req">*</span></label>
                <input class="fm-inp" type="tel" data-req="手机号" maxlength="11" placeholder="用于回电联系">
              </div>
              <div class="fm-field">
                <label>主体名称</label>
                <input class="fm-inp" type="text" placeholder="企业 / 机构名称">
              </div>
              <div class="fm-field">
                <label>合作类型<span class="req">*</span></label>
                <select class="fm-sel" data-req="合作类型">
                  <option>主体入驻</option>
                  <option>金融机构合作</option>
                  <option>服务商入驻</option>
                  <option>园区与主管部门合作</option>
                  <option>链主名录申请</option>
                  <option>媒体与其他</option>
                </select>
              </div>
              <div class="fm-field full">
                <label>具体需求</label>
                <textarea class="fm-ta" placeholder="请简要说明合作意向、主体规模或机构业务范围，便于安排对口同事对接"></textarea>
              </div>
            </div>

            <div style="margin-top:14px">
              <label class="chk">
                <input id="ct-ok" type="checkbox">
                <span>我同意平台在本次联系事宜范围内使用上述信息，不用于其他用途。<span class="req">*</span></span>
              </label>
            </div>

            <div class="fm-acts">
              <button class="btn btn-primary btn-lg" :disabled="submitting" @click="submit">
                {{ submitting ? '提交中…' : '提交' }}
              </button>
            </div>

            <p class="fm-hint" style="margin-top:10px">提交后由平台运营人员在 1 个工作日内响应。同一主体重复提交会合并为一条记录。</p>

            <div v-if="msg" class="note warn" style="margin-top:14px">
              <QxIcon name="info" />
              <span><b>提交未完成</b>　{{ msg }}</span>
            </div>
          </template>
        </div>
      </div>

      <aside>
        <div class="side-card">
          <h4>联系方式</h4>
          <div class="ct">
            <QxIcon name="pin" class="ic" />
            <span>天津市津南区小站镇<br>阀门产业集群服务中心</span>
          </div>
          <div class="ct">
            <QxIcon name="phone" class="ic" />
            <span>022-8890 0000</span>
          </div>
          <div class="ct">
            <QxIcon name="mail" class="ic" />
            <span>service@tj-valve.cn</span>
          </div>
          <div class="ct">
            <QxIcon name="clock" class="ic" />
            <span>工作日 8:30—17:30</span>
          </div>
        </div>

        <div class="side-card">
          <h4>常见问题</h4>
          <div class="faq open">
            <div class="q">入驻与收费安排<i class="mk"></i></div>
            <div class="a">入驻免费，撮合零佣金。平台通过检测对接服务费、数据服务费与产业服务费维持运营，不代报价、不收居间费。</div>
          </div>
          <div class="faq">
            <div class="q">融资对接的责任边界<i class="mk"></i></div>
            <div class="a">平台为信息服务方，只承担数据归集与需求推送，不作任何放款承诺。是否放款、额度多少、利率多少，均由金融机构独立审批决定。</div>
          </div>
          <div class="faq">
            <div class="q">图纸与报价的可见范围<i class="mk"></i></div>
            <div class="a">挂单只公示品类、材质、公差要求与大致数量，具体图纸与报价由供需双方单独沟通。客户名单与成本结构不对外提供。</div>
          </div>
          <div class="faq">
            <div class="q">按图询报价的定价方式<i class="mk"></i></div>
            <div class="a">阀门按图纸、材质与公称压力交付，同一「DN300 闸阀」在阀体材质、密封面形式与试验标准上存在多种配置，不存在统一挂牌价。平台采用按图询报价方式，由供需双方核对图纸与压力等级后确认。</div>
          </div>
          <div class="faq">
            <div class="q">平台不收取居间费<i class="mk"></i></div>
            <div class="a">平台不经手交易货款，也不从交易中抽成。</div>
          </div>
        </div>
      </aside>
    </div>

  </section>
</template>

<script setup>
import { ref, nextTick, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import QxIcon from '@/components/QxIcon.vue'
import FmDone from '@/components/FmDone.vue'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const submitting = ref(false)
const done = ref(false)
const msg = ref('')

function submit () {
  if (submitting.value) return
  msg.value = ''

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
  const agree = document.querySelector('#ct-ok')
  if (agree && !agree.checked) {
    agree.scrollIntoView({ behavior: 'smooth', block: 'center' })
    msg.value = '请先勾选信息使用授权后再提交。'
    return
  }
  // 未登录：已填内容保留，跳转登录后返回继续提交
  if (!auth.isLogin) {
    router.push({ path: '/login', query: { redirect: '/contact' } })
    return
  }

  submitting.value = true
  setTimeout(() => {
    submitting.value = false
    done.value = true
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, 700)
}

function reset () {
  done.value = false
  msg.value = ''
  nextTick(() => {
    document.querySelectorAll('[data-req]').forEach((el) => {
      el.value = ''
      el.classList.remove('fm-err')
    })
    const ta = document.querySelector('.fm-ta')
    if (ta) ta.value = ''
    const c = document.querySelector('#ct-ok')
    if (c) c.checked = false
    bindReqInputs()
  })
}

/** 输入即清除标红；重新渲染后需重新绑定 */
function bindReqInputs () {
  document.querySelectorAll('[data-req]').forEach((el) => {
    el.addEventListener('input', () => el.classList.remove('fm-err'))
  })
}

/* FAQ 手风琴 */
onMounted(() => {
  bindReqInputs()
  document.querySelectorAll('.faq .q').forEach((q) => {
    q.addEventListener('click', () => q.parentNode.classList.toggle('open'))
  })
})
</script>

<style scoped>
/* ---------- 四类合作 ---------- */
.c4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}
.cap {
  display: flex;
  flex-direction: column;
  padding: 16px 15px;
  background: var(--surface);
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  transition: border-color .18s, box-shadow .18s;
}
.cap:hover {
  border-color: var(--primary-200);
  box-shadow: var(--shadow-sm);
}
.cap .ic {
  width: 32px; height: 32px;
  display: grid;
  place-items: center;
  border-radius: var(--r);
  background: var(--primary-050);
  color: var(--primary);
  margin-bottom: 11px;
}
.cap .ic .qx-icon { width: 16px; height: 16px; }
.cap h4 { font-size: 13.5px; letter-spacing: -.3px; }
.cap p {
  margin-top: 7px;
  flex: 1;
  font-size: 11.5px;
  line-height: 1.75;
  color: var(--ink-500);
}
.cap .ft {
  margin-top: 11px;
  padding-top: 10px;
  border-top: 1px dashed var(--line-2);
  font-size: 11px;
  color: var(--ink-400);
  line-height: 1.6;
}
.cap .ft a { color: var(--primary); font-weight: 600; }
.cap .ft a:hover { text-decoration: underline; }

/* ---------- 侧栏 ---------- */
.ct {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 7px 0;
  font-size: 11.5px;
  line-height: 1.65;
  color: var(--ink-600);
}
.ct + .ct { border-top: 1px dashed var(--line-2); }
.ct .ic {
  width: 13px; height: 13px;
  margin-top: 3px;
  flex-shrink: 0;
  color: var(--ink-400);
}

.faq { padding: 9px 0; }
.faq + .faq { border-top: 1px dashed var(--line-2); }
.faq .q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ink-800);
  line-height: 1.55;
  cursor: pointer;
}
/* 加号做成两条线，展开时竖线转 90° 变减号。
   选择器指向 .mk，不指向 span —— 标题文字里也有 span，
   选 span 会把正文一起画成加号。 */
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
  transition: transform .2s, opacity .2s;
}
.faq .q .mk::before {
  left: 0; top: 4.5px;
  width: 10px; height: 1px;
}
.faq .q .mk::after {
  left: 4.5px; top: 0;
  width: 1px; height: 10px;
}
.faq.open .q .mk::after { transform: rotate(90deg); opacity: 0; }
.faq .a {
  display: none;
  margin-top: 6px;
  font-size: 11px;
  line-height: 1.75;
  color: var(--ink-500);
}
.faq.open .a { display: block; }

@media (max-width: 980px) {
  .c4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 680px) {
  .c4 { grid-template-columns: minmax(0, 1fr); }
}
</style>
