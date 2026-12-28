<template>
  <div class="site">
    <header class="hd" :class="{ stuck }">
      <div class="wrap hd-in">
        <router-link to="/" class="brand">
          <!-- 标识：齿轮轮廓 + 中心一条高光蓝线（车身结构件的截面） -->
          <span class="brand-mk">
            <svg viewBox="0 0 30 30" aria-hidden="true">
              <path d="M15 4.6l9 5.2v10.4l-9 5.2-9-5.2V9.8z" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" />
              <circle cx="15" cy="15" r="3.4" fill="none" stroke="#7FD1B5" stroke-width="1.7" />
              <path d="M15 7.6v4.2M15 18.2v4.2M8.4 11.4l3.3 1.9M18.3 16.7l3.3 1.9M21.6 11.4l-3.3 1.9M11.7 16.7l-3.3 1.9"
                    stroke="#fff" stroke-width="1.5" stroke-linecap="round" />
            </svg>
          </span>
          <span class="brand-tx">
            <strong>天津阀门</strong>
            <small>TIANJIN VALVE CLUSTER</small>
          </span>
        </router-link>

        <nav class="nav">
          <router-link
            v-for="n in NAV"
            :key="n.to"
            :to="n.to"
            class="nav-a"
            :class="{ on: isOn(n) }"
          >
            {{ n.label }}
            <em v-if="n.badge">{{ n.badge }}</em>
          </router-link>
        </nav>

        <!-- 账号区。
             未登录：「登录」描边入口，不抢「发布需求」的实心位置。
             已登录：企业名首字做头像 + 企业名，点开是账号菜单。
             登录态之前是不存在的——这一站原来任何人都能直接进，
             但挂单要留联系方式、融资要留主体，不登录等于抓不住人。 -->
        <div class="hd-acct">
          <template v-if="!auth.isLogin">
            <router-link to="/login" class="hd-login">
              <QxIcon name="user" />登录
            </router-link>
          </template>
          <template v-else>
            <button class="hd-user" :class="{ on: menuOpen }" @click="menuOpen = !menuOpen">
              <span class="hd-avatar">{{ auth.avatarText }}</span>
              <span class="hd-org">{{ auth.orgName || '企业用户' }}</span>
              <QxIcon name="chev" class="hd-caret" />
            </button>
            <transition name="hmenu">
              <div v-if="menuOpen" class="hd-menu" @mouseleave="menuOpen = false">
                <div class="hm-hd">
                  <b>{{ auth.userName || auth.orgName }}</b>
                  <span :class="['hm-vf', auth.verifyStatus]">{{ VERIFY_TX[auth.verifyStatus] }}</span>
                </div>
                <router-link to="/join" @click="menuOpen = false">企业档案</router-link>
                <router-link to="/finance/apply" @click="menuOpen = false">我的融资申请</router-link>
                <router-link to="/trade/publish" @click="menuOpen = false">发布需求</router-link>
                <button class="hm-out" @click="logout">退出登录</button>
              </div>
            </transition>
          </template>
        </div>

        <div class="hd-rt">
          <span class="hd-tag">中国阀门之乡 · 小站</span>
          <!-- 顶部主动作从「找配套」改成「发布需求」。
               找配套是检索，发布需求是挂单——后者才是集群平台的动作。 -->
          <router-link to="/trade/publish" class="hd-cta">发布需求</router-link>
        </div>
      </div>
    </header>

    <main class="main">
      <router-view />
    </main>

    <footer class="ft">
      <div class="wrap ft-top">
        <div class="ft-brand">
          <div class="ft-mark">
            <span class="brand-mk sm">
              <svg viewBox="0 0 30 30" aria-hidden="true">
                <path d="M15 4.6l9 5.2v10.4l-9 5.2-9-5.2V9.8z" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" />
                <circle cx="15" cy="15" r="3.4" fill="none" stroke="#7FD1B5" stroke-width="1.7" />
                <path d="M15 7.6v4.2M15 18.2v4.2M8.4 11.4l3.3 1.9M18.3 16.7l3.3 1.9M21.6 11.4l-3.3 1.9M11.7 16.7l-3.3 1.9"
                      stroke="#fff" stroke-width="1.5" stroke-linecap="round" />
              </svg>
            </span>
            <span>天津阀门产业集群</span>
          </div>
          <p class="ft-nums">
            <span><b>{{ B.firms }}</b> 家集群阀门企业</span>
            <i>·</i>
            <span>全国中低压阀门份额 <b>{{ B.share }}%</b> 以上</span>
          </p>
          <p class="ft-addr"><QxIcon name="pin" />{{ B.city }}津南区 · 小站镇</p>
        </div>

        <div class="ft-cols">
          <div class="ft-col">
            <h4>产业链</h4>
            <router-link v-for="c in CHAIN" :key="c.id" :to="`/chain#${c.id}`">{{ c.name }}</router-link>
          </div>
          <div class="ft-col">
            <h4>集群档案</h4>
            <router-link to="/history">产业史</router-link>
            <router-link to="/firms">企业名录</router-link>
            <router-link to="/markets">产品与场景</router-link>
            <router-link to="/export">检测与出海</router-link>
          </div>
          <div class="ft-col">
            <h4>配套对接</h4>
            <router-link to="/trade">供需大厅</router-link>
            <router-link to="/trade?tab=buy">整机厂找配套</router-link>
            <router-link to="/trade?tab=sell">铸造机加工接单</router-link>
            <router-link to="/trade/publish">发布需求</router-link>
          </div>
          <!-- 第五列：金融与账号。
               加这一列的原因是：金融赋能、企业入驻、登录、合作联系
               这几个入口必须有地方挂——只写在页脚最底一行的话，用户找不到。
               四列时这一组只能挤进「服务与合作」，会跟产业服务混在一起。 -->
          <div class="ft-col">
            <h4>金融与账号</h4>
            <router-link to="/finance">金融赋能</router-link>
            <router-link to="/finance/apply">提交融资需求</router-link>
            <router-link to="/chain-leader">超级链主</router-link>
            <router-link to="/join">企业入驻</router-link>
            <router-link to="/login">登录</router-link>
          </div>
          <div class="ft-col">
            <h4>服务与合作</h4>
            <router-link to="/services">产业服务</router-link>
            <router-link to="/contact">合作与联系</router-link>
            <router-link to="/about">关于平台</router-link>
            <router-link to="/about#scope">数据口径</router-link>
          </div>
        </div>
      </div>

      <div class="ft-bot">
        <div class="wrap ft-bot-in">
          <span>© 2026 天津阀门产业集群数字服务平台</span>
          <span class="ft-note">
            数据取自工业和信息化部、天津市及津南区公开统计与权威媒体报道，口径见「关于平台」
          </span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import QxIcon from '@/components/QxIcon.vue'
import { B, CHAIN } from '@/data/industry'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const stuck = ref(false)

/* 账号区：登录态由 pinia 的 auth store 统一管。
   布局组件本身不存登录态——它只读 store 的三个 getter（isLogin / orgName / avatarText）。
   这样在任一路由登录或退出，导航栏会同步变，不需要刷新页面。 */
const auth = useAuthStore()
const menuOpen = ref(false)

/* 认证状态文案：三档。
   写在这里而不是 auth store 里，是因为这是「展示层」的翻译，
   store 只提供 verifyStatus 这个语义值（active/pending/none），
   换一种说法不该去动 store。 */
const VERIFY_TX = { active: '已认证', pending: '审核中', none: '未认证' }

function logout () {
  auth.logout()
  menuOpen.value = false
}

/* 导航：整条贴在顶部，没有顶部行情条。
   与柘城站「顶部行情条 + 导航」的双层结构形成差异：
   工业站的读者不需要每天看价，需要的是快速进到链条和企业。
   「供需大厅」插在企业之后：先看企业名录，再挂单，是采购方的真实顺序。 */
const NAV = [
  { to: '/', label: '集群概览', exact: true },
  { to: '/history', label: '产业史' },
  { to: '/chain', label: '产业链' },
  { to: '/data', label: '数据' },
  { to: '/firms', label: '企业' },
  { to: '/trade', label: '供需大厅', badge: 'HOT' },
  { to: '/markets', label: '产品' },
  { to: '/export', label: '出海' },
  { to: '/services', label: '服务' },
  { to: '/about', label: '关于' }
]

function isOn (n) {
  if (n.exact) return route.path === '/'
  return route.path === n.to || route.path.startsWith(n.to + '/')
}

function onScroll () { stuck.value = window.scrollY > 6 }

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style lang="scss" scoped>
.site { display: flex; flex-direction: column; min-height: 100vh; }
.main { flex: 1 0 auto; }

/* 导航：整条贴在顶部，没有顶部行情条。
   与柘城站「顶部行情条 + 导航」的双层结构形成差异：
   工业站的读者不需要每天看价，需要的是快速进到链条和企业。 */
.hd {
  position: sticky;
  top: 0;
  z-index: 60;
  background: var(--deep);
  border-bottom: 1px solid rgba(255, 255, 255, .07);
  transition: box-shadow .2s;
}
.hd.stuck { box-shadow: 0 4px 20px rgba(6, 24, 18, .3); }
.hd-in {
  display: flex;
  align-items: center;
  height: 60px;
  gap: 24px;
}

.brand { display: flex; align-items: center; gap: 9px; flex-shrink: 0; }
.brand-mk {
  width: 30px; height: 30px;
  display: grid;
  place-items: center;
  background: var(--primary);
  border-radius: var(--r);
  flex-shrink: 0;
}
.brand-mk svg { width: 23px; height: 23px; }
.brand-mk.sm { width: 26px; height: 26px; }
.brand-mk.sm svg { width: 20px; height: 20px; }
.brand-tx { display: flex; flex-direction: column; line-height: 1.1; }
.brand-tx strong {
  font-size: 16px;
  font-weight: 900;
  letter-spacing: -.3px;
  color: #fff;
}
.brand-tx small {
  font-family: var(--mono);
  font-size: 8px;
  letter-spacing: .9px;
  color: rgba(255, 255, 255, .5);
  margin-top: 2px;
}

.nav { display: flex; align-items: center; gap: 2px; margin-left: auto; flex-wrap: nowrap; }
.nav-a {
  position: relative;
  padding: 0 11px;
  height: 60px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, .62);
  white-space: nowrap;
  flex-shrink: 0;
  transition: color .15s;
}
.nav-a:hover { color: #fff; }
.nav-a.on { color: #fff; }
.nav-a.on::after {
  content: '';
  position: absolute;
  left: 11px; right: 11px; bottom: 0;
  height: 2px;
  background: var(--accent);
}
.nav-a em {
  font-style: normal;
  font-family: var(--mono);
  font-size: 9px;
  padding: 1px 4px;
  border-radius: var(--r-sm);
  background: var(--accent);
  color: #0c2b22;
  font-weight: 700;
}

/* ---------- 账号区 ---------- */
/* 直角体系：与柘城的柔和圆角区分。
   头像用方块不是圆形——这一站没有圆角语言，圆形头像会跳出来。 */
.hd-acct { display: flex; align-items: center; flex-shrink: 0; position: relative; }

.hd-login {
  height: 30px;
  padding: 0 11px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  font-weight: 500;
  color: rgba(255, 255, 255, .72);
  border: 1px solid rgba(255, 255, 255, .18);
  border-radius: var(--r);
  transition: color .15s, border-color .15s;
}
.hd-login:hover { color: #fff; border-color: rgba(47, 143, 114, .6); }
.hd-login .qx-icon { width: 13px; height: 13px; }

.hd-user {
  height: 30px;
  padding: 0 6px 0 3px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border-radius: var(--r);
  transition: background .15s;
}
.hd-user:hover, .hd-user.on { background: rgba(255, 255, 255, .07); }

/* 头像：企业名首字。32px 方块，冷媒青底 + 深字。
   字号 12.5px 是因为多数企业名首字是汉字，方块里塞得下一个字即可。 */
.hd-avatar {
  width: 24px; height: 24px;
  display: grid;
  place-items: center;
  background: var(--accent);
  color: #0c2b22;
  font-size: 11.5px;
  font-weight: 700;
  border-radius: var(--r-sm);
  flex-shrink: 0;
}

.hd-org {
  max-width: 118px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12.5px;
  color: rgba(255, 255, 255, .8);
}

.hd-caret {
  width: 14px; height: 14px;
  color: rgba(255, 255, 255, .5);
  transition: transform .18s;
}
.hd-user.on .hd-caret { transform: rotate(180deg); }

/* 下拉菜单：贴在下巴右侧对齐。
   定位锚点是 .hd-acct（position: relative），不是 body——
   否则滚动后菜单会飘到屏幕别处。 */
.hd-menu {
  position: absolute;
  top: 36px;
  right: 0;
  width: 186px;
  padding: 5px;
  background: var(--surface);
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  box-shadow: 0 12px 28px rgba(6, 24, 18, .16);
  z-index: 70;
}
.hm-hd {
  padding: 7px 9px 8px;
  border-bottom: 1px solid var(--line-1);
  margin-bottom: 4px;
}
.hm-hd b {
  display: block;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--ink-900);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hm-vf {
  display: inline-block;
  margin-top: 4px;
  font-size: 10px;
  padding: 1px 5px;
  border-radius: var(--r-sm);
  font-family: var(--mono);
  letter-spacing: .4px;
}
/* 三档认证色：已认证用 primary 家族，审核中用 accent，未认证用中性。
   不能只用灰——「审核中」是进行态，跟「未认证」是两回事。 */
.hm-vf.active { background: var(--primary-050); color: var(--primary-2); }
.hm-vf.pending { background: var(--accent-050); color: var(--accent-ink); }
.hm-vf.none { background: var(--bg-3); color: var(--ink-400); }

.hd-menu a {
  display: block;
  padding: 7px 9px;
  font-size: 12.5px;
  color: var(--ink-700);
  border-radius: var(--r-sm);
  transition: background .12s, color .12s;
}
.hd-menu a:hover { background: var(--primary-050); color: var(--primary-2); }
.hm-out {
  display: block;
  width: 100%;
  text-align: left;
  padding: 7px 9px;
  margin-top: 4px;
  border-top: 1px solid var(--line-1);
  font-size: 12.5px;
  color: var(--ink-500);
  border-radius: var(--r-sm);
  transition: background .12s, color .12s;
}
.hm-out:hover { background: var(--bg-2); color: var(--danger); }

.hmenu-enter-active, .hmenu-leave-active { transition: opacity .16s, transform .16s; }
.hmenu-enter-from, .hmenu-leave-to { opacity: 0; transform: translateY(-4px); }

.hd-rt { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
.hd-tag {
  font-size: 10.5px;
  padding: 3px 8px;
  border: 1px solid rgba(47, 143, 114, .45);
  border-radius: var(--r-sm);
  color: var(--accent);
  letter-spacing: .6px;
  white-space: nowrap;
}
.hd-cta {
  height: 30px;
  padding: 0 13px;
  display: inline-flex;
  align-items: center;
  font-size: 12.5px;
  font-weight: 600;
  color: #0c2b22;
  background: var(--accent);
  border-radius: var(--r);
  transition: background .15s;
}
.hd-cta:hover { background: #1a6b53; }

/* ---------- 页脚 ---------- */
.ft { background: var(--deep); color: rgba(255, 255, 255, .6); }
.ft-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
  gap: 44px;
  padding: 38px 0 30px;
}
.ft-mark {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 15px;
  font-weight: 900;
  letter-spacing: -.3px;
  color: #fff;
}
.ft-nums {
  margin-top: 14px;
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, .52);
  flex-wrap: wrap;
}
.ft-nums b {
  font-family: var(--mono);
  font-size: 17px;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: -.5px;
}
.ft-nums i { font-style: normal; color: rgba(255, 255, 255, .5); }
.ft-addr {
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: rgba(255, 255, 255, .5);
}
.ft-addr .qx-icon { width: 12px; height: 12px; }

/* 页脚 5 列：产业链 / 集群档案 / 配套对接 / 金融与账号 / 服务与合作。
   加「金融与账号」这一列之后，右栏从 4 列变 5 列，每列约 118px。
   这个宽度下最长的链接是「提交融资需求」（6 字，约 78px），单行放得下。
   再窄就会折行，所以 1080 断点直接降到 3 列。 */
.ft-cols { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 18px; }
.ft-col { display: flex; flex-direction: column; gap: 8px; }
.ft-col h4 {
  font-family: var(--mono);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, .5);
  margin-bottom: 3px;
}
.ft-col a { font-size: 12.5px; color: rgba(255, 255, 255, .55); transition: color .15s; }
.ft-col a:hover { color: var(--accent); }

.ft-bot { border-top: 1px solid rgba(255, 255, 255, .07); }
.ft-bot-in {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 13px 0;
  font-size: 11px;
  color: rgba(255, 255, 255, .5);
  flex-wrap: wrap;
}
.ft-note { color: rgba(255, 255, 255, .5); }

@media (max-width: 1120px) {
  .hd-in { gap: 14px; }
  .nav-a { padding: 0 8px; font-size: 12.5px; }
  .nav-a.on::after { left: 8px; right: 8px; }
  .hd-tag { display: none; }
  /* 企业名收起，只留头像。窄屏下把企业名留着的代价是导航被挤成一团 */
  .hd-org { display: none; }
  .hd-caret { display: none; }
  .hd-user { padding: 0 3px; }
  .ft-cols { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
}
@media (max-width: 980px) {
  .ft-top { grid-template-columns: minmax(0, 1fr); gap: 26px; padding: 30px 0 24px; }
}
@media (max-width: 820px) {
  .hd-cta { display: none; }
  .hd-in { height: 54px; }
  .nav { overflow-x: auto; scrollbar-width: none; }
  .nav::-webkit-scrollbar { display: none; }
  .nav-a { height: 54px; white-space: nowrap; }
  .ft-cols { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
