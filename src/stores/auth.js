import { defineStore } from 'pinia'
import { readJSON, writeJSON, removeKey } from '@/utils/persist'

/**
 * 登录态 store
 *
 * 面向 B 端企业用户，只有「身份 + 角色」两类字段，
 * 不做权限菜单那一套 —— 这个平台是门户，权限靠后端的实名核验，
 * 不在前端伪造。企业入驻或注册后写入 role，前端只做展示与入口控制。
 *
 * 【为什么发布/融资前要卡登录】
 * 供需大厅的挂单是留联系方式的，订单融资要留企业主体与订单凭据。
 * 不登录就能提交，等于谁都替别人发需求。所以这两类动作在提交时拦截，
 * 而不是一进页面就拦 —— 先让人把内容填完，再登，登录后回跳原页，
 * 填过的内容还在。这比「先注册才能看」的转化率高得多。
 *
 * 【本站的身份划分】
 * 阀门产业链的上游是铸造、机加工、装配与试压这类工厂，没有个体户形态，
 * 所以按「整机厂 / 配套厂 / 采购方 / 园区服务」四类主体分，
 * 对应的是这条链上真实存在的四类主体，而不是泛泛的「企业/个人」。
 */
export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: readJSON('token', ''),
    user: readJSON('user', null)
  }),

  getters: {
    /** 是否已登录：token 与用户资料必须同时存在 */
    isLogin (state) {
      return !!state.token && !!state.user
    },
    /** 当前企业名称 */
    orgName (state) {
      return state.user?.org || ''
    },
    /** 当前联系人称呼 */
    userName (state) {
      return state.user?.name || ''
    },
    /** 头像文字：取联系人或企业名首字 */
    avatarText (state) {
      const name = state.user?.name || state.user?.org || '企'
      return name.slice(0, 1)
    },
    /** 身份类型：oem 整机厂 / parts 配套厂 / buyer 采购方 / service 园区服务 */
    role (state) {
      return state.user?.role || 'oem'
    },
    /**
     * 认证状态
     * pending 待审核 / active 已认证 / none 未提交
     * 未认证企业只能浏览，不能发布需求与申请融资
     */
    verifyStatus (state) {
      return state.user?.verifyStatus || 'none'
    },
    /** 是否可执行发布类操作 */
    canPublish () {
      return this.isLogin
    }
  },

  actions: {
    login (payload) {
      const user = {
        name: payload.name || payload.account || '企业用户',
        org: payload.org || '',
        phone: payload.phone || '',
        role: payload.role || 'oem',
        verifyStatus: payload.verifyStatus || 'active'
      }
      this.token = 'tjap_' + Date.now()
      this.user = user
      writeJSON('token', this.token)
      writeJSON('user', user)
      return { ok: true }
    },

    /** 注册后写入资料，但认证状态为 pending，需核验 */
    register (payload) {
      const user = {
        name: payload.name || '',
        org: payload.org || '',
        phone: payload.phone || '',
        role: payload.role || 'oem',
        verifyStatus: 'pending'
      }
      this.token = 'tjap_' + Date.now()
      this.user = user
      writeJSON('token', this.token)
      writeJSON('user', user)
      return { ok: true }
    },

    logout () {
      this.token = ''
      this.user = null
      removeKey('token')
      removeKey('user')
    }
  }
})
