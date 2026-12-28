/**
 * 动效工具（阀门站精简版）
 *
 * 只保留首页滚动进场所需的 vReveal 指令：
 * - 支持 stagger 依次进场、delay 延迟
 * - 尊重 prefers-reduced-motion，关闭后内容直接可见
 * - 首屏内元素立即触发，避免闪一下
 */

const REDUCED = typeof window !== 'undefined'
  && window.matchMedia
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches

let revealObserver = null

function getRevealObserver() {
  if (revealObserver) return revealObserver
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const el = entry.target
        el.classList.add('is-in')
        revealObserver.unobserve(el)
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
  )
  return revealObserver
}

export const vReveal = {
  mounted(el, binding) {
    if (REDUCED) {
      el.classList.add('is-in')
      return
    }
    el.classList.add('rv')

    const opts = typeof binding.value === 'object' && binding.value ? binding.value : {}
    if (opts.delay) el.style.transitionDelay = opts.delay + 'ms'

    if (binding.modifiers.stagger) {
      el.classList.add('rv-stagger')
      Array.from(el.children).forEach((child, i) => {
        child.style.transitionDelay = Math.min(i * 60, 420) + 'ms'
      })
    }

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) {
      requestAnimationFrame(() => el.classList.add('is-in'))
    } else {
      getRevealObserver().observe(el)
    }
  },
  unmounted(el) {
    if (revealObserver) revealObserver.unobserve(el)
  }
}
