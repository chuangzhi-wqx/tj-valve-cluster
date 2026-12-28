<template>
  <!--
    提交成功态：弹窗 + 页内回执卡，双层形态。

    为什么是两层：
    1. 只写「提交成功，单号 xxx」，用户扫一眼就滚走了，回头找不到单号。
       但纯弹窗一关页面就空了 —— 所以第一层是浮层，第二层留页内回执卡。
    2. 页内回执卡在弹窗关掉后仍然在，用户随时能回来抄单号。

    弹窗开合由组件自己管，父级只需要控制 done 状态。
  -->
  <teleport to="body">
    <transition name="fmd">
      <div v-if="open" class="fmd-mask" @click.self="close">
        <div
          ref="boxRef"
          class="fmd-box"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fmd-title"
          tabindex="-1"
          @keydown.esc="close"
        >
          <button class="fmd-x" aria-label="关闭" @click="close">
            <QxIcon name="close" />
          </button>

          <div class="fmd-ic"><QxIcon name="check" /></div>

          <h3 id="fmd-title" class="fmd-tt">{{ title }}</h3>
          <p class="fmd-ds">{{ desc }}</p>

          <div class="fmd-kv">
            <div class="row">
              <span class="k">受理编号</span>
              <span class="v mono">{{ ticket }}</span>
            </div>
            <div class="row">
              <span class="k">提交时间</span>
              <span class="v mono">{{ time }}</span>
            </div>
            <div class="row">
              <span class="k">预计响应</span>
              <span class="v">{{ sla }}</span>
            </div>
          </div>

          <ol class="fmd-steps">
            <li v-for="(s, i) in steps" :key="i" :class="{ on: i === 0 }">
              <span class="dot"></span>
              <span class="tx">{{ s }}</span>
            </li>
          </ol>

          <div class="fmd-act">
            <button class="btn btn-primary" @click="close">我知道了</button>
            <button v-if="againText" class="btn btn-outline" @click="again">{{ againText }}</button>
            <slot name="action" />
          </div>

          <p v-if="tip" class="fmd-tip">{{ tip }}</p>
        </div>
      </div>
    </transition>
  </teleport>

  <!-- 页内回执卡：弹窗关掉后留档 -->
  <div class="done-card" role="status">
    <div class="done-ic"><QxIcon name="check" /></div>
    <h3>{{ title }}</h3>
    <p class="ds">{{ desc }}</p>

    <div class="done-kv">
      <div class="row">
        <span class="k">受理编号</span>
        <span class="v mono">{{ ticket }}</span>
      </div>
      <div class="row">
        <span class="k">提交时间</span>
        <span class="v mono">{{ time }}</span>
      </div>
      <div class="row">
        <span class="k">预计响应</span>
        <span class="v">{{ sla }}</span>
      </div>
    </div>

    <ol class="done-steps">
      <li v-for="(s, i) in steps" :key="i">
        <b>{{ String(i + 1).padStart(2, '0') }}</b>
        <span>{{ s }}</span>
      </li>
    </ol>

    <div class="acts">
      <button v-if="againText" class="btn btn-outline" @click="again">{{ againText }}</button>
      <slot name="action" />
    </div>

    <p v-if="tip" class="fm-hint" style="margin-top:14px">{{ tip }}</p>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import QxIcon from '@/components/QxIcon.vue'

const props = defineProps({
  title: { type: String, default: '提交成功' },
  desc: { type: String, default: '' },
  /** 受理编号前缀，如 ZC-JOIN */
  prefix: { type: String, default: 'TJ' },
  sla: { type: String, default: '1 个工作日内' },
  steps: {
    type: Array,
    default: () => ['资料已进入队列，等待受理', '运营人员核验并电话联系', '核验通过后开通对应权限']
  },
  againText: { type: String, default: '' },
  tip: { type: String, default: '' },
  /** 外部已有单号时传入，覆盖组件自生成值 */
  code: { type: String, default: '' }
})
const emit = defineEmits(['again', 'closed'])

/* ---------- 弹窗开合 ---------- */
const open = ref(true)
const boxRef = ref(null)

function close () {
  open.value = false
  emit('closed')
}
function again () {
  open.value = false
  emit('again')
}

/* 弹窗打开时锁页面滚动，关闭或组件销毁时务必还原，
   否则用户会在整站范围内失去滚动能力 */
let prevOverflow = ''
function lockScroll () {
  prevOverflow = document.documentElement.style.overflow
  document.documentElement.style.overflow = 'hidden'
}
function unlockScroll () {
  document.documentElement.style.overflow = prevOverflow
}
watch(open, (v) => (v ? lockScroll() : unlockScroll()), { immediate: true })

onMounted(() => {
  // 焦点移入弹窗，键盘 Tab 与屏幕阅读器都能接上
  setTimeout(() => boxRef.value && boxRef.value.focus({ preventScroll: true }), 80)
})
onUnmounted(unlockScroll)

/* ---------- 单号与时间 ---------- */
const ts = new Date()
const pad = (n) => String(n).padStart(2, '0')
const ticket = computed(() =>
  props.code
    ? props.code
    : props.prefix +
      '-' +
      ts.getFullYear().toString().slice(2) +
      pad(ts.getMonth() + 1) +
      pad(ts.getDate()) +
      '-' +
      String(Math.floor(Math.random() * 9000) + 1000)
)
const time = computed(
  () =>
    ts.getFullYear() +
    '-' + pad(ts.getMonth() + 1) +
    '-' + pad(ts.getDate()) +
    ' ' + pad(ts.getHours()) +
    ':' + pad(ts.getMinutes())
)
</script>

<style scoped>
/* ============ 弹窗层 ============ */
.fmd-mask {
  position: fixed;
  inset: 0;
  z-index: 2600;
  background: rgba(10, 27, 35, .58);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  overflow-y: auto;
}
.fmd-box {
  position: relative;
  width: 100%;
  max-width: 450px;
  max-height: calc(100vh - 48px);
  overflow-y: auto;
  background: var(--surface);
  border-radius: var(--r);
  padding: 32px 28px 24px;
  text-align: center;
  box-shadow: 0 24px 64px rgba(10, 27, 35, .34);
  outline: none;
  animation: fmdIn .3s cubic-bezier(.22, 1, .36, 1) both;
}
@keyframes fmdIn {
  from { opacity: 0; transform: translateY(14px) scale(.97); }
  to { opacity: 1; transform: none; }
}

.fmd-x {
  position: absolute;
  top: 11px; right: 11px;
  width: 26px; height: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  color: var(--ink-500);
  transition: background .16s, color .16s;
}
.fmd-x:hover { background: var(--bg-3); color: var(--ink-800); }
.fmd-x :deep(.qx-icon) { width: 12px; height: 12px; }

.fmd-ic {
  width: 52px; height: 52px;
  margin: 0 auto 16px;
  border-radius: var(--r);
  background: var(--ok-050);
  border: 1px solid #C3E0D2;
  color: var(--ok);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fmdPop .46s cubic-bezier(.22, 1.4, .36, 1) both;
}
.fmd-ic :deep(.qx-icon) { width: 26px; height: 26px; }
@keyframes fmdPop {
  from { transform: scale(.5); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.fmd-tt {
  font-size: 18.5px;
  letter-spacing: -.2px;
}
.fmd-ds {
  margin-top: 9px;
  font-size: 12.5px;
  line-height: 1.8;
  color: var(--ink-600);
  text-align: left;
}

.fmd-kv {
  margin-top: 18px;
  padding: 4px 14px;
  background: var(--bg-2);
  border-radius: var(--r);
  text-align: left;
}
.fmd-kv .row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 0;
}
.fmd-kv .row + .row { border-top: 1px dashed var(--line-2); }
.fmd-kv .k { font-size: 11.5px; color: var(--ink-500); flex-shrink: 0; }
.fmd-kv .v { font-size: 12.5px; color: var(--ink-800); font-weight: 600; }
.fmd-kv .mono { font-family: var(--mono); letter-spacing: .3px; }

.fmd-steps {
  margin-top: 17px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.fmd-steps li {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 11.5px;
  line-height: 1.65;
  color: var(--ink-500);
}
.fmd-steps li b {
  font-family: var(--mono);
  font-size: 9.5px;
  color: var(--ink-500);
  flex-shrink: 0;
}
.fmd-steps li.on .tx { color: var(--ink-800); font-weight: 600; }
.fmd-steps li.on b { color: var(--primary); }

.fmd-act {
  margin-top: 20px;
  display: flex;
  gap: 9px;
  justify-content: center;
  flex-wrap: wrap;
}
.fmd-tip {
  margin-top: 13px;
  font-size: 11.5px;
  line-height: 1.7;
  color: var(--ink-500);
  text-align: left;
}
.fmd-enter-active, .fmd-leave-active { transition: opacity .22s; }
.fmd-enter-from, .fmd-leave-to { opacity: 0; }
</style>
