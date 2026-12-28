<template>
  <div class="auth-page">
    <div class="wrap auth-wrap">
      <div class="lg-wrap">
        <!-- 左：品牌区。
             图片用真实的生产线照片——登录页是第一眼印象，
             色块占位会立刻暴露这是个壳子。 -->
        <div class="lg-left">
          <div class="lg-photo">
            <img :src="BASE + 'img/shot-2.jpg'" alt="天津阀门铸造与机加工车间实景">
            <span class="lg-photo-mk">天津 · 中国阀门之乡 · 小站</span>
          </div>
          <div class="lg-in">
            <h2>天津阀门<br><em>产业集群平台</em></h2>
            <p>{{ B.firms }} 家集群阀门企业、约 80% 集中在津南区小站镇，全国中低压阀门市场占有率 15% 以上、蝶阀单品 30%—40%。平台将 {{ B.specs }} 余种规格背后的配套能力，组织为可检索、可挂单、可核验的条目。</p>
            <ul class="lg-list">
              <li><QxIcon name="chip" class="ic" /><span>配套能力按品类、口径、材质、密封面上线，图纸号可直接检索</span></li>
              <li><QxIcon name="truck" class="ic" /><span>整机厂找配套、配套厂接单，交期与产能可见</span></li>
              <li><QxIcon name="shield" class="ic" /><span>订单与结算数据逐笔授权、可随时撤回，调用留痕</span></li>
              <li><QxIcon name="gauge" class="ic" /><span>订单融资按真实订单与试压记录对接，平台不设资金池</span></li>
            </ul>
          </div>
        </div>

        <!-- 右：登录表单 -->
        <div class="lg-right">
          <div class="lg-box">
            <h1>登录平台</h1>
            <p class="sub">
              还没有账号可<router-link to="/register">注册账号</router-link>　·　首次使用可直接<router-link to="/join">入驻建档案</router-link>
            </p>

            <!-- 登录后回跳提示：从发布需求等页面跳来时，明确告知会回到原页面 -->
            <div v-if="redirect" class="lg-back">
              <QxIcon name="info" />
              <span>登录后将回到「{{ redirectName }}」继续操作</span>
            </div>

            <div class="lg-tabs">
              <button :class="{ on: mode === 'sms' }" @click="mode = 'sms'">短信登录</button>
              <button :class="{ on: mode === 'pwd' }" @click="mode = 'pwd'">账号密码</button>
            </div>

            <div class="fm-field">
              <label>手机号 / 企业账号</label>
              <input
                v-model.trim="acct"
                class="fm-inp"
                type="text"
                placeholder="请输入注册手机号或企业账号"
                @keyup.enter="handleLogin"
              >
            </div>

            <div v-if="mode === 'sms'" class="fm-field" style="margin-top:14px">
              <label>验证码</label>
              <div class="lg-code">
                <input
                  v-model.trim="code"
                  class="fm-inp"
                  type="text"
                  maxlength="6"
                  placeholder="6 位短信验证码"
                  @keyup.enter="handleLogin"
                >
                <button class="btn btn-outline btn-sm lg-send" :disabled="countdown > 0" @click="sendCode">
                  {{ countdown > 0 ? countdown + ' 秒后重发' : '获取验证码' }}
                </button>
              </div>
            </div>

            <div v-else class="fm-field" style="margin-top:14px">
              <label>登录密码</label>
              <input
                v-model="pwd"
                class="fm-inp"
                type="password"
                placeholder="请输入登录密码"
                @keyup.enter="handleLogin"
              >
            </div>

            <div class="lg-split">
              <label><input v-model="remember" type="checkbox"> 记住登录状态</label>
              <router-link to="/contact">账号遇到问题可联系平台</router-link>
            </div>

            <button class="btn btn-primary lg-submit" :disabled="loading" @click="handleLogin">
              {{ loading ? '登录中…' : '登录' }}
            </button>

            <p v-if="error" class="lg-err">{{ error }}</p>

            <div class="lg-foot">
              登录即表示同意<a href="javascript:void(0)" @click.prevent="openDoc('terms')">《服务协议》</a>与<a href="javascript:void(0)" @click.prevent="openDoc('privacy')">《隐私政策》</a>
            </div>

            <div class="note info lg-note">
              <QxIcon name="info" />
              <span><b>三类账号</b>　产业链主体（整机厂、配套厂、检测机构、物流仓储）可入驻建档案、挂供需、申请服务与融资；园区与主管部门可查看产业数据与运行情况；银行与融资租赁公司可申请查看授权范围内的主体信息与订单记录。</span>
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
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import QxIcon from '@/components/QxIcon.vue'
import QxDocModal from '@/components/QxDocModal.vue'
import DOCS from '@/utils/docs'
import { B } from '@/data/industry'

const BASE = import.meta.env.BASE_URL
const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const mode = ref('sms')
const acct = ref('')
const code = ref('')
const pwd = ref('')
const remember = ref(true)
const loading = ref(false)
const error = ref('')
const countdown = ref(0)
let timer = null

/** 登录后要回到哪里：由路由 query.redirect 带入 */
const redirect = computed(() => (typeof route.query.redirect === 'string' ? route.query.redirect : ''))

/** 回跳目标的中文名，用于提示文案 */
const redirectName = computed(() => {
  const r = redirect.value
  if (!r) return '首页'
  if (r.startsWith('/trade/publish')) return '发布需求'
  if (r.startsWith('/trade')) return '供需大厅'
  if (r.startsWith('/finance')) return '金融赋能'
  if (r.startsWith('/join')) return '企业入驻'
  if (r.startsWith('/firms')) return '企业名录'
  if (r.startsWith('/contact')) return '合作与联系'
  return '上一页面'
})

function sendCode () {
  if (countdown.value > 0) return
  if (!acct.value) {
    error.value = '请先输入手机号或企业账号'
    return
  }
  error.value = ''
  countdown.value = 60
  timer = setInterval(() => {
    countdown.value -= 1
    if (countdown.value <= 0) clearInterval(timer)
  }, 1000)
}

async function handleLogin () {
  if (loading.value) return
  error.value = ''

  if (!acct.value) {
    error.value = '请输入手机号或企业账号'
    return
  }
  if (mode.value === 'sms' && !/^\d{6}$/.test(code.value)) {
    error.value = '请输入 6 位数字验证码'
    return
  }
  if (mode.value === 'pwd' && !pwd.value) {
    error.value = '请输入登录密码'
    return
  }

  loading.value = true
  try {
    /* 按账号形态推身份：11 位手机号多半是个人（技术、采购、销售），
       其余按企业账号处理。这里只影响展示文案与默认入口，
       真正的权限要靠核验，不在前端伪造。 */
    const isPhone = /^1\d{10}$/.test(acct.value)
    auth.login({
      name: isPhone ? '企业用户' : '企业用户',
      org: isPhone ? '个人用户' : '天津阀门制造企业',
      phone: isPhone ? acct.value : '',
      role: isPhone ? 'service' : 'oem',
      account: acct.value
    })
    router.replace(redirect.value || '/')
  } finally {
    loading.value = false
  }
}

onUnmounted(() => {
  if (timer) clearInterval(timer)
})

/* 条款弹窗 */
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

.lg-wrap {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  overflow: hidden;
  background: var(--surface);
  box-shadow: var(--shadow);
}

/* ---------- 左侧品牌区 ---------- */
.lg-left {
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--deep);
  color: #fff;
  overflow: hidden;
}
.lg-photo {
  position: relative;
  height: 164px;
  flex-shrink: 0;
  overflow: hidden;
}
.lg-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* 压暗一档，让上下的深色背景连成一片 */
  filter: brightness(.6) saturate(.85);
}
.lg-photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(10, 27, 35, .25), var(--deep));
}
.lg-photo-mk {
  position: absolute;
  left: 22px; bottom: 12px;
  z-index: 1;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 1.6px;
  color: rgba(255, 255, 255, .72);
}
.lg-in { padding: 24px 28px 28px; }
.lg-in h2 {
  font-size: 22px;
  line-height: 1.46;
  letter-spacing: -.6px;
  color: #fff;
}
/* 强调字：电光青在 deep 底上是 5.99:1，深底用它是对的。
   这里不用 accent-ink —— 那是浅底专用的深青，放深底上会糊掉。 */
.lg-in h2 em { font-style: normal; color: var(--accent); }
.lg-in > p {
  margin-top: 12px;
  font-size: 12.5px;
  line-height: 1.85;
  color: rgba(255, 255, 255, .58);
}
.lg-list {
  margin-top: 19px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.lg-list li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 12px;
  line-height: 1.7;
  color: rgba(255, 255, 255, .74);
}
.lg-list .ic {
  width: 14px; height: 14px;
  margin-top: 3px;
  flex-shrink: 0;
  color: var(--accent);
}

/* ---------- 右侧表单区 ---------- */
.lg-right {
  padding: 30px 30px;
  display: flex;
  align-items: center;
}
.lg-box { width: 100%; }
.lg-box h1 {
  font-size: 23px;
  letter-spacing: -.8px;
}
.lg-box .sub {
  margin-top: 8px;
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--ink-500);
}
.lg-box .sub a { color: var(--primary); font-weight: 600; }
.lg-box .sub a:hover { text-decoration: underline; }

.lg-back {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 15px;
  padding: 9px 12px;
  background: var(--primary-050);
  border: 1px solid var(--primary-100);
  border-radius: var(--r);
  font-size: 12px;
  line-height: 1.6;
  color: var(--primary-2);
}
.lg-back .qx-icon { width: 13px; height: 13px; flex-shrink: 0; }

.lg-tabs {
  display: flex;
  gap: 0;
  margin: 18px 0 16px;
  border-bottom: 1px solid var(--line);
}
.lg-tabs button {
  position: relative;
  padding: 0 0 10px;
  margin-right: 22px;
  font-size: 13px;
  color: var(--ink-500);
  transition: color .16s;
}
.lg-tabs button::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: -1px;
  height: 2px;
  background: var(--primary);
  transform: scaleX(0);
  transition: transform .2s;
}
.lg-tabs button.on { color: var(--primary); font-weight: 600; }
.lg-tabs button.on::after { transform: scaleX(1); }

.lg-code { display: flex; gap: 9px; }
.lg-code .fm-inp { flex: 1; min-width: 0; }
.lg-send { flex: 0 0 auto; height: 38px; white-space: nowrap; }
.lg-send:disabled { opacity: .55; cursor: not-allowed; }

.lg-split {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 15px 0 17px;
  font-size: 12px;
  color: var(--ink-500);
}
.lg-split label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}
.lg-split input { accent-color: var(--primary); cursor: pointer; }
.lg-split a:hover { color: var(--primary); }

.lg-submit { width: 100%; height: 42px; }
.lg-submit:disabled { opacity: .6; cursor: not-allowed; }
.lg-err {
  margin-top: 10px;
  font-size: 12px;
  color: var(--danger);
  line-height: 1.6;
}
.lg-foot {
  margin-top: 14px;
  font-size: 11.5px;
  line-height: 1.7;
  color: var(--ink-400);
}
.lg-foot a { color: var(--ink-600); text-decoration: underline; }
.lg-foot a:hover { color: var(--primary); }
.lg-note { margin-top: 18px; font-size: 11.5px; }

/* 900 宽：左右各一半，左栏 420 放得下四行列表，不必折。
   真正折在 760——那时左栏只剩 300 出头，标题就换行了。 */
@media (max-width: 900px) {
  .lg-photo { height: 138px; }
  .lg-in { padding: 20px 20px 24px; }
  .lg-in h2 { font-size: 19px; }
  .lg-right { padding: 26px 20px; }
}
@media (max-width: 760px) {
  .lg-wrap { grid-template-columns: minmax(0, 1fr); }
  .lg-left { display: none; }
  .auth-page { padding: 22px 0 44px; }
}
</style>
