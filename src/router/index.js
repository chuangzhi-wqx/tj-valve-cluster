import { createRouter, createWebHistory } from 'vue-router'

/* 天津阀门站路由
   ------------------------------------------------------------
   板块按这个集群的叙事排：阀门是「铸造—机加工—装配—试压」四段，
   所以「产业史」独立成一级页（1940—2026 十个节点），
   检测与出海也独立成页（两家检测机构 + 港口外贸）。

   【平台能力的路由必须与参考站（天津自行车 / 机器人）对等】
   产业内容可以各自不同，但「平台能做什么」要一致：
   登录注册、企业入驻、金融赋能（含链主与融资申请）、合作联系，
   这一组缺一条，这个站就只是「一个介绍页」而不是平台。 */
const routes = [
  /* 登录与注册不套站点布局：整页独立，视觉要完整占满，
     套上导航和页脚反而显得局促。 */
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: { title: '登录', noAuth: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/Register.vue'),
    meta: { title: '注册', noAuth: true }
  },

  {
    path: '/',
    component: () => import('@/layout/SiteLayout.vue'),
    children: [
      { path: '', name: 'Home', component: () => import('@/views/Home.vue'), meta: { title: '集群概览' } },
      { path: 'history', name: 'History', component: () => import('@/views/History.vue'), meta: { title: '产业史' } },
      { path: 'chain', name: 'Chain', component: () => import('@/views/Chain.vue'), meta: { title: '产业链' } },
      /* 产业数据：放在产业链之后。看完链条「有哪些环节」，
         下一个问题必然是「这些环节有多少企业、集中度多高」。
         这一页也挂调研报告的下载入口，报告就是对数据的解释。 */
      { path: 'data', name: 'Data', component: () => import('@/views/Data.vue'), meta: { title: '产业数据' } },
      { path: 'firms', name: 'Firms', component: () => import('@/views/Firms.vue'), meta: { title: '企业名录' } },
      { path: 'firms/:id', name: 'FirmDetail', component: () => import('@/views/FirmDetail.vue'), meta: { title: '企业档案' } },
      /* 供需大厅：整机厂找配套、配套厂接单的撮合层。
         放在企业名录之后，因为采购方的动作顺序是「先看谁能做，再挂单」。
         注意 trade/publish 必须排在 trade/:id 之前，否则会被当成 id。 */
      { path: 'trade', name: 'Trade', component: () => import('@/views/Trade.vue'), meta: { title: '供需大厅' } },
      { path: 'trade/publish', name: 'TradePublish', component: () => import('@/views/TradePublish.vue'), meta: { title: '发布需求' } },
      { path: 'trade/:id', name: 'TradeDetail', component: () => import('@/views/TradeDetail.vue'), meta: { title: '需求详情' } },
      { path: 'markets', name: 'Markets', component: () => import('@/views/Markets.vue'), meta: { title: '产品与场景' } },
      { path: 'export', name: 'Export', component: () => import('@/views/Export.vue'), meta: { title: '检测与出海' } },
      { path: 'services', name: 'Services', component: () => import('@/views/Services.vue'), meta: { title: '产业服务' } },
      /* 企业入驻：五步表单。放在服务之后，
         因为「看完能提供什么服务」才会想到「我也该被检索到」。 */
      { path: 'join', name: 'Join', component: () => import('@/views/Join.vue'), meta: { title: '企业入驻' } },
      /* 金融赋能三条路由。
         chain-leader 是「超级链主」认定口径与名录，
         finance/apply 是融资需求提交，两者都是 finance 的下钻。 */
      { path: 'finance', name: 'Finance', component: () => import('@/views/finance/Index.vue'), meta: { title: '金融赋能' } },
      { path: 'chain-leader', name: 'ChainLeader', component: () => import('@/views/finance/ChainLeader.vue'), meta: { title: '超级链主' } },
      { path: 'finance/apply', name: 'FinanceApply', component: () => import('@/views/finance/Apply.vue'), meta: { title: '融资申请' } },
      { path: 'about', name: 'About', component: () => import('@/views/About.vue'), meta: { title: '关于平台' } },
      { path: 'contact', name: 'Contact', component: () => import('@/views/Contact.vue'), meta: { title: '合作与联系' } }
    ]
  },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

router.beforeEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} · 天津阀门产业集群平台`
    : '天津阀门产业集群平台'
})

export default router
