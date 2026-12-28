<template>
  <div class="page">
    <div class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>企业名录</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>企业名录</h1>
            <p>
              按链条环节归档的 {{ FIRMS.length }} 家代表主体。铸造与阀体毛坯 {{ cnt('casting') }} 家、
              机加工与密封面 {{ cnt('machining') }} 家、装配与试压 {{ cnt('assembly') }} 家、
              检测认证与外贸 {{ cnt('trade') }} 家。
            </p>
          </div>
          <div class="pg-actions">
            <div class="search">
              <QxIcon name="search" />
              <input v-model="kw" type="text" placeholder="搜索企业或产品" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="wrap py">
      <div class="filt">
        <button class="fbtn" :class="{ on: layer === 'all' }" @click="layer = 'all'">
          全部 <span>{{ FIRMS.length }}</span>
        </button>
        <button
          v-for="c in CHAIN"
          :key="c.id"
          class="fbtn"
          :class="{ on: layer === c.id }"
          @click="layer = c.id"
        >
          {{ c.name }} <span>{{ cnt(c.id) }}</span>
        </button>
      </div>

      <div v-if="list.length" class="tb">
        <div class="tb-hd">
          <span>企业</span>
          <span>环节</span>
          <span class="hide-sm">来源 / 成立</span>
          <span class="hide-sm">核心指标</span>
          <span />
        </div>
        <router-link v-for="f in list" :key="f.id" :to="`/firms/${f.id}`" class="tb-row">
          <span class="nm">
            <strong>{{ f.short }}</strong>
            <small>{{ f.name }}</small>
          </span>
          <span class="ly">
            <span class="lb" :class="f.layer">{{ f.layerName }}</span>
          </span>
          <span class="og hide-sm">{{ f.origin }}</span>
          <span class="fcs hide-sm">
            <i v-for="ft in f.facts.slice(0, 2)" :key="ft.k">{{ ft.v }}</i>
          </span>
          <span class="go"><QxIcon name="chev" /></span>
        </router-link>
      </div>

      <div v-else class="empty">
        <div class="ic"><QxIcon name="search" /></div>
        <h4>没有匹配的企业</h4>
        <p>换个关键词，或切回「全部」查看完整名录。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import QxIcon from '@/components/QxIcon.vue'
import { FIRMS, CHAIN } from '@/data/industry'

const kw = ref('')
const layer = ref('all')

function cnt (id) { return FIRMS.filter(f => f.layer === id).length }

const list = computed(() => {
  const k = kw.value.trim()
  return FIRMS.filter(f => {
    if (layer.value !== 'all' && f.layer !== layer.value) return false
    if (!k) return true
    return (f.name + f.short + f.brief + f.tags.join('') + f.facts.map(x => x.v).join('')).includes(k)
  })
})
</script>

<style lang="scss" scoped>
.py { padding: 22px 0 54px; }

.search {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 11px;
  border: 1px solid var(--line-2);
  background: var(--surface);
  width: 226px;
}
.search .qx-icon { width: 13px; height: 13px; color: var(--ink-400); }
.search input {
  flex: 1; min-width: 0;
  border: 0; outline: 0; background: none;
  font-family: inherit; font-size: 12.5px; color: var(--ink-800);
}
.search input::placeholder { color: var(--ink-400); }

.filt { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 16px; }
.fbtn {
  height: 30px;
  padding: 0 12px;
  border: 1px solid var(--line-2);
  background: var(--surface);
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ink-600);
  transition: all .15s;
}
.fbtn span { font-family: var(--mono); font-size: 10.5px; color: var(--ink-400); margin-left: 2px; }
.fbtn:hover { border-color: var(--line-3); color: var(--ink-900); }
.fbtn.on { background: var(--primary); border-color: var(--primary); color: #fff; }
.fbtn.on span { color: rgba(255, 255, 255, .6); }

/* 表格式名录：与柘城的卡片网格区分 */
.tb { border: 1px solid var(--line-2); background: var(--surface); }
.tb-hd, .tb-row {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) 96px minmax(0, .9fr) minmax(0, 1fr) 22px;
  gap: 16px;
  align-items: center;
  padding: 0 18px;
}
.tb-hd {
  height: 34px;
  background: var(--bg-2);
  border-bottom: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .8px;
  color: var(--ink-400);
  text-transform: uppercase;
}
.tb-row {
  padding-top: 13px;
  padding-bottom: 13px;
  border-bottom: 1px solid var(--line);
  transition: background .15s;
}
.tb-row:last-child { border-bottom: 0; }
.tb-row:hover { background: var(--bg-2); }
.tb-row .nm strong {
  display: block;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -.2px;
  color: var(--ink-900);
}
.tb-row .nm small { display: block; margin-top: 2px; font-size: 11px; color: var(--ink-400); }
.lb {
  display: inline-block;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .6px;
  padding: 2px 6px;
  background: var(--primary-050);
  color: var(--primary);
  font-weight: 700;
  white-space: nowrap;
}
.lb.casting { background: var(--accent-050); color: var(--accent-ink); }
.lb.machining { background: var(--info-050); color: var(--info); }
.lb.assembly { background: var(--ok-050); color: var(--ok); }
.lb.trade { background: var(--primary-050); color: var(--primary); }
.tb-row .og { font-size: 11.5px; color: var(--ink-500); }
.tb-row .fcs { display: flex; gap: 5px; flex-wrap: wrap; }
.tb-row .fcs i {
  font-style: normal;
  font-family: var(--mono);
  font-size: 10.5px;
  padding: 2px 6px;
  background: var(--bg-2);
  border: 1px solid var(--line);
  color: var(--ink-600);
}
.tb-row .go { color: var(--ink-400); justify-self: end; }
.tb-row .go .qx-icon { width: 10px; height: 10px; }
.tb-row:hover .go { color: var(--primary); }

@media (max-width: 980px) {
  .py { padding: 16px 0 44px; }
  .tb-hd, .tb-row { grid-template-columns: minmax(0, 1.5fr) 84px 20px; gap: 12px; padding: 0 14px; }
  /* .fcs 自己在上面写了 display:flex，与 .hide-sm 权重相同且在后面，
     光写 .hide-sm{display:none} 会被它盖掉，导致两枚指标标签溢出 4px。
     这里提高一级权重把隐藏做实。 */
  .tb-row .fcs.hide-sm,
  .tb-hd .hide-sm { display: none; }
  .search { width: 180px; }
  .tb-row .nm strong { font-size: 13.5px; }
}
@media (max-width: 680px) {
  .search { width: 100%; }
}
</style>
