<template>
  <div class="auth-page">
    <div class="wrap auth-wrap">
      <div class="rg-wrap">

        <!-- 左：注册流程说明。
             注册页不是表单堆，先讲清「注册完能干什么、还要做什么」，
             否则用户注册完发现不能直接发布，会觉得平台骗人。 -->
        <div class="rg-left">
          <div class="rg-hd">
            <span class="rg-no">01</span>
            <h2>注册之后<br>还需要一步核验</h2>
          </div>
          <p class="rg-lead">
            注册只拿到登录资格，挂配套需求、申请产业服务、提交设备融资，
            均要求主体已通过核验。供需大厅每条信息都带联系方式，
            融资申请需落到企业主体与订单凭据，核验是信息可追责的前提。
          </p>

          <ol class="rg-steps">
            <li>
              <b>填注册信息</b>
              <span>手机号、主体名称、身份类型</span>
            </li>
            <li>
              <b>补全企业档案</b>
              <span>营业执照、主营产品、产能与设备</span>
            </li>
            <li>
              <b>平台核验</b>
              <span>工商信息比对，1—2 个工作日</span>
            </li>
            <li>
              <b>开通发布权限</b>
              <span>可挂供需、申请服务与融资</span>
            </li>
          </ol>

          <div class="rg-note">
            <QxIcon name="shield" />
            <span>企业注册信息授权与经营数据授权分开征得同意，不捆绑。经营数据授权可随时撤回。</span>
          </div>
        </div>

        <!-- 右：注册表单 -->
        <div class="rg-right">
          <div class="rg-box">
            <h1>注册账号</h1>
            <p class="sub">已有账号可<router-link to="/login">直接登录</router-link>　·　已有企业档案可直接<router-link to="/join">补充入驻</router-link></p>

            <div class="fm-field" style="margin-top:20px">
              <label>身份类型<span class="req">*</span></label>
              <div class="pick-row">
                <label
                  v-for="r in ROLES"
                  :key="r.key"
                  class="pick"
                  :class="{ on: form.role === r.key }"
                >
                  <input v-model="form.role" type="radio" :value="r.key">
                  <span>{{ r.name }}</span>
                </label>
              </div>
              <div class="fm-hint">{{ roleHint }}</div>
            </div>

            <div class="fm-field" style="margin-top:14px">
              <label>主体名称<span class="req">*</span></label>
              <input
                v-model.trim="form.org"
                class="fm-inp"
                type="text"
                placeholder="企业 / 机构全称，按营业执照填写"
              >
            </div>

            <div class="fm-field" style="margin-top:14px">
              <label>联系手机号<span class="req">*</span></label>
              <input v-model.trim="form.phone" class="fm-inp" type="tel" maxlength="11" placeholder="用于接收核验结果与对接通知">
            </div>

            <div class="fm-field" style="margin-top:14px">
              <label>所在区域</label>
              <select v-model="form.area" class="fm-sel">
                <option value="">请选择</option>
                <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
                <option value="津外">津外</option>
              </select>
            </div>

            <div class="fm-grid" style="margin-top:14px">
              <div class="fm-field">
                <label>设置密码<span class="req">*</span></label>
                <input v-model="form.pwd" class="fm-inp" type="password" placeholder="至少 8 位">
              </div>
              <div class="fm-field">
                <label>确认密码<span class="req">*</span></label>
                <input v-model="form.pwd2" class="fm-inp" type="password" placeholder="再输入一次">
              </div>
            </div>

            <div class="fm-field" style="margin-top:14px">
              <label>验证码<span class="req">*</span></label>
              <div class="rg-code">
                <input v-model.trim="form.code" class="fm-inp" type="text" maxlength="6" placeholder="6 位短信验证码">
                <button class="btn btn-outline btn-sm rg-send" :disabled="countdown > 0" @click="sendCode">
                  {{ countdown > 0 ? countdown + ' 秒后重发' : '获取验证码' }}
                </button>
              </div>
            </div>

            <div class="chk-row" style="margin-top:16px">
              <label class="chk">
                <input v-model="form.agree" type="checkbox">
                <span>我已阅读并同意<a href="javascript:void(0)" @click.prevent="openDoc('terms')">《服务协议》</a>与<a href="javascript:void(0)" @click.prevent="openDoc('privacy')">《隐私政策》</a><span class="req">*</span></span>
              </label>
              <label class="chk">
                <input v-model="form.authData" type="checkbox">
                <span>我同意平台在核验与对接时使用本主体登记信息（选填，可随时撤回）</span>
              </label>
            </div>

            <button class="btn btn-primary rg-submit" :disabled="loading" @click="submit">
              {{ loading ? '提交中…' : '注册并提交核验' }}
            </button>

            <p v-if="error" class="rg-err">{{ error }}</p>

            <div class="note info" style="margin-top:16px;font-size:11.5px">
              <QxIcon name="info" />
              <span><b>核验期间能做什么</b>　可以浏览产业数据、产业链、企业名录与检测出海信息，也可先把企业档案填完。发布与融资入口在核验通过后开放。</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
  <QxDocModal :visible="docVisible" :doc="currentDoc" @close="docVisible = false" />
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import QxIcon from '@/components/QxIcon.vue'
import QxDocModal from '@/components/QxDocModal.vue'
import DOCS from '@/utils/docs'

const router = useRouter()
const auth = useAuthStore()

/* 身份类型决定注册后可见的内容与操作入口。
   阀门产业链以整机企业与铸造、机加工、装配各级配套为主体，另有检测机构、园区与服务机构，
   不设个体经营者这一档：阀门按图纸、材质与压力等级交付，须以企业主体履约。 */
const ROLES = [
  { key: 'oem', name: '整机厂 / 一级配套', hint: '发布阀门采购需求、审核供应商、管理型式试验与出厂检验记录。' },
  { key: 'parts', name: '铸造与机加工配套厂', hint: '承接阀体铸造、密封面加工与装配订单，上架工序能力，申请设备融资与检测认证。' },
  { key: 'buyer', name: '采购商 / 贸易商', hint: '市政与工程采购方、海外采购商、外贸渠道。可发布采购需求。' },
  { key: 'service', name: '检测 / 园区 / 服务', hint: '检测认证机构、园区运营、港口物流、外贸货代、金融机构。' }
]

const AREAS = [
  '津南区小站镇', '津南区北闸口', '津南区其他', '北辰区', '滨海新区',
  '东丽区', '西青区', '静海区', '宁河区', '武清区', '宝坻区', '市内六区'
]

const form = ref({
  role: 'parts', org: '', phone: '', area: '', pwd: '', pwd2: '', code: '',
  agree: false, authData: false
})

const error = ref('')
const loading = ref(false)
const countdown = ref(0)
let timer = null

const roleHint = computed(() => ROLES.find((r) => r.key === form.value.role)?.hint || '')

function sendCode () {
  if (countdown.value > 0) return
  if (!/^1\d{10}$/.test(form.value.phone)) {
    error.value = '请先填写正确的 11 位手机号'
    return
  }
  error.value = ''
  countdown.value = 60
  timer = setInterval(() => {
    countdown.value -= 1
    if (countdown.value <= 0) clearInterval(timer)
  }, 1000)
}

function submit () {
  if (loading.value) return
  error.value = ''

  if (!form.value.org) { error.value = '请填写主体名称'; return }
  if (!/^1\d{10}$/.test(form.value.phone)) { error.value = '请输入正确的 11 位手机号'; return }
  if (form.value.pwd.length < 8) { error.value = '密码至少 8 位'; return }
  if (form.value.pwd !== form.value.pwd2) { error.value = '两次输入的密码不一致'; return }
  if (!/^\d{6}$/.test(form.value.code)) { error.value = '请输入 6 位数字验证码'; return }
  if (!form.value.agree) { error.value = '请先阅读并同意服务协议与隐私政策'; return }

  loading.value = true
  /* 注册后 token 有了、但 verifyStatus 是 pending。
     这就是「注册 ≠ 认证」在代码里的落点。 */
  auth.register({
    name: '',
    org: form.value.org,
    phone: form.value.phone,
    role: form.value.role
  })
  setTimeout(() => {
    loading.value = false
    router.push('/join')
  }, 600)
}

onUnmounted(() => {
  if (timer) clearInterval(timer)
})

const docVisible = ref(false)
const currentDoc = ref({ title: '', body: '' })
function openDoc (key) {
  const d = DOCS[key]
  if (!d) return
  currentDoc.value = d
  docVisible.value = true
}
</script>

<style scoped>
.auth-page {
  background: var(--bg-2);
  min-height: calc(100vh - 60px);
  padding: 38px 0 60px;
}

.rg-wrap {
  display: grid;
  grid-template-columns: 296px minmax(0, 1fr);
  gap: 0;
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  overflow: hidden;
  background: var(--surface);
  box-shadow: var(--shadow);
}

/* ---------- 左：流程说明 ---------- */
.rg-left {
  padding: 26px 22px;
  background: var(--bg-2);
  border-right: 1px solid var(--line);
}
.rg-hd { display: flex; align-items: flex-start; gap: 10px; }
.rg-no {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--primary);
  padding: 2px 6px;
  background: var(--primary-050);
  border-radius: var(--r-sm);
  flex-shrink: 0;
  margin-top: 3px;
}
.rg-hd h2 { font-size: 18.5px; line-height: 1.45; letter-spacing: -.5px; }
.rg-lead {
  margin-top: 13px;
  font-size: 12px;
  line-height: 1.85;
  color: var(--ink-500);
}

.rg-steps {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 0;
}
.rg-steps li {
  position: relative;
  padding: 0 0 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.rg-steps li::before {
  content: '';
  position: absolute;
  left: 3px; top: 7px; bottom: -2px;
  width: 1px;
  background: var(--line-2);
}
.rg-steps li:last-child { padding-bottom: 0; }
.rg-steps li:last-child::before { display: none; }
/* 步骤点用方块不是圆点：这一站全是直角，圆点会跳出来 */
.rg-steps li::after {
  content: '';
  position: absolute;
  left: 0; top: 6px;
  width: 7px; height: 7px;
  background: var(--surface);
  border: 1px solid var(--line-3);
}
.rg-steps li:first-child::after {
  background: var(--primary);
  border-color: var(--primary);
}
.rg-steps b {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink-800);
}
.rg-steps span {
  font-size: 11.5px;
  line-height: 1.6;
  color: var(--ink-400);
}

.rg-note {
  display: flex;
  gap: 8px;
  margin-top: 20px;
  padding: 11px 12px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-left: 3px solid var(--line-3);
  border-radius: var(--r);
  font-size: 11px;
  line-height: 1.72;
  color: var(--ink-500);
}
.rg-note .qx-icon { width: 13px; height: 13px; flex-shrink: 0; margin-top: 2px; color: var(--ink-400); }

/* ---------- 右：表单 ---------- */
.rg-right { padding: 28px 30px; }
.rg-box h1 { font-size: 23px; letter-spacing: -.8px; }
.rg-box .sub {
  margin-top: 8px;
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--ink-500);
}
.rg-box .sub a { color: var(--primary); font-weight: 600; }
.rg-box .sub a:hover { text-decoration: underline; }

.rg-code { display: flex; gap: 9px; }
.rg-code .fm-inp { flex: 1; min-width: 0; }
.rg-send { flex: 0 0 auto; height: 38px; white-space: nowrap; }
.rg-send:disabled { opacity: .55; cursor: not-allowed; }

.rg-submit { width: 100%; height: 42px; margin-top: 16px; }
.rg-submit:disabled { opacity: .6; cursor: not-allowed; }
.rg-err {
  margin-top: 10px;
  font-size: 12px;
  color: var(--danger);
  line-height: 1.6;
}

/* 900 宽：左栏 296 压到 228，右侧仍有 564 放两组并排密码框。
   折在 800——再窄左侧的步骤标题就窄到要折三行了。 */
@media (max-width: 900px) {
  .rg-wrap { grid-template-columns: 228px minmax(0, 1fr); }
  .rg-left { padding: 20px 16px; }
  .rg-hd h2 { font-size: 16.5px; }
  .rg-right { padding: 24px 20px; }
}
@media (max-width: 800px) {
  .rg-wrap { grid-template-columns: minmax(0, 1fr); }
  .rg-left { border-right: 0; border-bottom: 1px solid var(--line); }
  .auth-page { padding: 22px 0 44px; }
}
</style>
