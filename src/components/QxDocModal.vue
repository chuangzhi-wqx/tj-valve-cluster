<template>
  <teleport to="body">
    <transition name="qxd">
      <div v-if="visible" class="qxd-mask" @click.self="close">
        <div class="qxd-box" role="dialog" aria-modal="true" :aria-label="doc.title">
          <div class="qxd-hd">
            <h3>{{ doc.title }}</h3>
            <button class="qxd-x" aria-label="关闭" @click="close">
              <QxIcon name="close" />
            </button>
          </div>
          <div class="qxd-bd">
            <p v-for="(para, i) in paragraphs" :key="i">{{ para }}</p>
          </div>
          <div class="qxd-ft">
            <span class="qxd-note">条款内容以正式发布版本为准</span>
            <button class="btn btn-primary btn-sm" @click="close">我已阅读</button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { computed, watch, onUnmounted } from 'vue'
import QxIcon from '@/components/QxIcon.vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  doc: { type: Object, default: () => ({ title: '', body: '' }) }
})
const emit = defineEmits(['close'])

const paragraphs = computed(() =>
  (props.doc.body || '').split('\n').filter((l) => l.trim())
)

/* 弹层打开时锁滚动。不锁的话，滚轮会穿透遮罩把背后的页面滚走，
   关掉弹层时用户就找不到自己刚才读到哪了。
   卸钩时也要还原 —— 组件在弹层开着的时候被卸载（换路由），
   锁就没机会解，整页会一直滚不动。 */
function unlockScroll () {
  document.documentElement.style.overflow = ''
}

watch(() => props.visible, (v) => {
  document.documentElement.style.overflow = v ? 'hidden' : ''
})
onUnmounted(unlockScroll)

function close () {
  unlockScroll()
  emit('close')
}
</script>

<style scoped>
.qxd-mask {
  position: fixed;
  inset: 0;
  z-index: 3000;
  background: rgba(10, 27, 35, .58);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}
/* 直角弹层：这一站没有圆角语言，弹层也不该是圆角 */
.qxd-box {
  width: 100%;
  max-width: 600px;
  max-height: 76vh;
  background: var(--surface);
  border-radius: var(--r);
  box-shadow: 0 24px 64px rgba(10, 27, 35, .34);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.qxd-hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 15px 22px;
  border-bottom: 1px solid var(--line);
  background: var(--bg-2);
}
.qxd-hd h3 { font-size: 15px; letter-spacing: -.3px; }
.qxd-x {
  width: 26px; height: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  color: var(--ink-500);
  transition: background .16s, color .16s;
}
.qxd-x:hover { background: var(--bg-3); color: var(--ink-800); }
.qxd-x :deep(.qx-icon) { width: 13px; height: 13px; }
.qxd-bd {
  padding: 18px 22px;
  overflow-y: auto;
  flex: 1;
}
.qxd-bd p {
  font-size: 12.5px;
  line-height: 1.9;
  color: var(--ink-600);
  white-space: pre-wrap;
}
.qxd-bd p + p { margin-top: 3px; }
.qxd-bd p:first-child { font-weight: 600; color: var(--ink-900); }
.qxd-ft {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 13px 22px;
  border-top: 1px solid var(--line);
  background: var(--bg-2);
}
.qxd-note { font-size: 11.5px; color: var(--ink-500); }
.qxd-enter-active, .qxd-leave-active { transition: opacity .2s; }
.qxd-enter-from, .qxd-leave-to { opacity: 0; }
</style>
