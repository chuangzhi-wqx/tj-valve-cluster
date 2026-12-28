/**
 * 持久化层
 *
 * 契约：
 *   1. 需要跨刷新保留的数据统一走 readJSON / writeJSON，key 带 tjvl_ 前缀；
 *   2. 读写失败（配额满 / 隐私模式）必须 console.warn，不允许静默吞掉；
 *   3. removeKey 用于退出登录。
 *
 * 前缀用 tjvl_（Tianjin Valve）而不是通用的 qx_：各产业集群站将来若部署
 * 在同一域名下的不同路径，localStorage 是共享的，前缀不同才不会互相覆盖登录态。
 * 这一点很实际 —— 多站共用一个演示域名时，都叫 qx_data_user 的话，
 * 在一站登录一次，切到另一站就变成了已登录，但那条记录里的企业是别家主体。
 */

const PREFIX = 'tjvl_data_'

function storageAvailable () {
  try {
    const k = PREFIX + '__probe__'
    window.localStorage.setItem(k, '1')
    window.localStorage.removeItem(k)
    return true
  } catch (e) {
    return false
  }
}

const AVAILABLE = typeof window !== 'undefined' && storageAvailable()

if (!AVAILABLE && typeof window !== 'undefined') {
  console.warn('[persist] localStorage 不可用，本次会话的修改刷新后会丢失')
}

export function readJSON (key, fallback) {
  if (!AVAILABLE) return fallback
  try {
    const raw = window.localStorage.getItem(PREFIX + key)
    if (raw === null) return fallback
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && 'data' in parsed) return parsed.data
    return parsed
  } catch (e) {
    console.warn(`[persist] 读取 ${key} 失败，已回退默认值`, e)
    return fallback
  }
}

export function writeJSON (key, data) {
  if (!AVAILABLE) return false
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify({ v: 1, data }))
    return true
  } catch (e) {
    console.warn(`[persist] 写入 ${key} 失败，修改未能保存`, e)
    return false
  }
}

export function removeKey (key) {
  if (!AVAILABLE) return false
  try {
    window.localStorage.removeItem(PREFIX + key)
    return true
  } catch (e) {
    return false
  }
}

export function hasKey (key) {
  if (!AVAILABLE) return false
  return window.localStorage.getItem(PREFIX + key) !== null
}
