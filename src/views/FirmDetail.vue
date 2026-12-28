<template>
  <div class="page">
    <div class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <router-link to="/firms">企业名录</router-link>
          <QxIcon name="chev" />
          <span>{{ firm?.short || '企业档案' }}</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>{{ firm?.short }}</h1>
            <p>{{ firm?.name }}</p>
          </div>
          <div class="pg-actions">
            <router-link to="/firms" class="btn btn-outline btn-sm">
              <QxIcon name="users" />返回名录
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div v-if="firm" class="wrap py">
      <div class="cols">
        <div class="main-c">
          <div class="blk">
            <div class="blk-hd"><span class="no">01</span><h2>企业定位</h2></div>
            <p class="lead">{{ firm.detail }}</p>
          </div>

          <div class="blk">
            <div class="blk-hd"><span class="no">02</span><h2>关键指标</h2></div>
            <div class="kgrid">
              <div v-for="f in firm.facts" :key="f.k" class="kg">
                <span class="k">{{ f.k }}</span>
                <strong class="v">{{ f.v }}</strong>
              </div>
            </div>
          </div>

          <div class="blk">
            <div class="blk-hd"><span class="no">03</span><h2>在链条上的位置</h2></div>
            <div class="posbar">
              <div v-for="c in CHAIN" :key="c.id" class="ps" :class="{ on: c.id === firm.layer }">
                <span class="ps-no">{{ c.no }}</span>
                <span class="ps-nm">{{ c.name }}</span>
                <span v-if="c.id === firm.layer" class="ps-tag">当前</span>
              </div>
            </div>
            <p class="posnote">{{ layerNote }}</p>
          </div>

          <div v-if="peers.length" class="blk">
            <div class="blk-hd"><span class="no">04</span><h2>同一环节的其他主体</h2></div>
            <div class="peers">
              <router-link v-for="p in peers" :key="p.id" :to="`/firms/${p.id}`" class="peer">
                <strong>{{ p.short }}</strong>
                <span>{{ p.tags[0] }}</span>
                <QxIcon name="chev" />
              </router-link>
            </div>
          </div>
        </div>

        <aside class="side-c">
          <div class="idcard">
            <div class="id-top">
              <span class="badge" :class="firm.layer">{{ firm.layerName }}</span>
            </div>
            <h3>{{ firm.short }}</h3>
            <p class="full">{{ firm.name }}</p>
            <div class="id-line" />
            <dl>
              <div><dt>所在环节</dt><dd>{{ firm.layerName }}</dd></div>
              <div><dt>来源</dt><dd>{{ firm.origin }}</dd></div>
              <div><dt>时间</dt><dd>{{ firm.founded }}</dd></div>
              <div v-if="firm.partner !== '—'"><dt>本地协同</dt><dd>{{ firm.partner }}</dd></div>
            </dl>
            <div class="tags">
              <span v-for="t in firm.tags" :key="t">{{ t }}</span>
            </div>
          </div>

          <div class="aside-note">
            <QxIcon name="info" />
            <span>
              档案内容整理自天津市统计局、市工信局公开数据，以及天津日报、滨海时报、
              新华社、经济日报等公开报道，经营数据以企业及主管部门最新公开口径为准。
            </span>
          </div>

          <div class="relate">
            <h4>相关页面</h4>
            <router-link :to="`/chain#${firm.layer}`"><QxIcon name="layers" />{{ firm.layerName }}环节详解</router-link>
            <router-link to="/history"><QxIcon name="clock" />产业史</router-link>
            <router-link to="/export"><QxIcon name="globe" />检测与出海</router-link>
          </div>
        </aside>
      </div>
    </div>

    <div v-else class="wrap py">
      <div class="empty">
        <div class="ic"><QxIcon name="info" /></div>
        <h4>没有这家企业的档案</h4>
        <p>链接可能已失效，请回到企业名录重新选择。</p>
        <router-link to="/firms" class="btn btn-primary btn-sm" style="margin-top: 14px">返回名录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import QxIcon from '@/components/QxIcon.vue'
import { FIRMS, CHAIN } from '@/data/industry'

const route = useRoute()
const firm = computed(() => FIRMS.find(f => String(f.id) === String(route.params.id)))
const peers = computed(() =>
  firm.value ? FIRMS.filter(f => f.layer === firm.value.layer && f.id !== firm.value.id) : []
)

const layerNote = computed(() => {
  if (!firm.value) return ''
  const map = {
    casting: '铸造与阀体毛坯层是集群企业数量最多的一层，灰铸铁、球墨铸铁与铸钢阀体毛坯覆盖砂型铸造、精密铸造与消失模工艺。阀体壁厚均匀性与内部缺陷控制决定耐压等级。',
    machining: '机加工与密封面层决定产品的泄漏等级，阀体法兰面、阀座密封面与阀杆孔的数控加工以密封面粗糙度与同轴度为核心指标。',
    assembly: '装配与试压层是整机出厂前的最后一道关口，每台阀门按 GB/T 13927 逐台试压并留存记录，出厂编号可追溯。',
    trade: '检测认证与外贸层不直接生产阀门，但决定产品能否通过型式试验、能否进入海外市场。津南区两家检测机构与天津港口岸构成这一层的基础。'
  }
  return map[firm.value.layer] || ''
})
</script>

<style lang="scss" scoped>
.py { padding: 22px 0 54px; }
.cols { display: grid; grid-template-columns: minmax(0, 1fr) 296px; gap: 24px; align-items: start; }

.blk { margin-bottom: 26px; }
.blk:last-child { margin-bottom: 0; }
.blk-hd {
  display: flex;
  align-items: baseline;
  gap: 9px;
  margin-bottom: 12px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--line-2);
}
.blk-hd .no { font-family: var(--mono); font-size: 10px; color: var(--accent-ink); font-weight: 700; }
.blk-hd h2 { font-size: 18px; letter-spacing: -.5px; }

.lead { font-size: 13.5px; line-height: 1.95; color: var(--ink-600); }

.kgrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.kg { background: var(--surface); padding: 13px 15px; }
.kg .k { display: block; font-size: 11px; color: var(--ink-400); }
.kg .v {
  display: block;
  margin-top: 6px;
  font-family: var(--mono);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -.4px;
  color: var(--primary);
  line-height: 1.3;
}

.posbar {
  display: flex;
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.ps { flex: 1; background: var(--bg-2); padding: 11px 13px; min-width: 0; }
.ps-no { font-family: var(--mono); font-size: 9.5px; color: var(--ink-400); }
.ps-nm { display: block; margin-top: 3px; font-size: 12.5px; color: var(--ink-400); }
.ps.on { background: var(--primary); }
.ps.on .ps-no { color: rgba(255, 255, 255, .5); }
.ps.on .ps-nm { color: #fff; font-weight: 700; }
.ps-tag {
  display: inline-block;
  margin-top: 5px;
  font-family: var(--mono);
  font-size: 9px;
  padding: 1px 5px;
  background: rgba(255, 255, 255, .2);
  color: #fff;
}
.posnote { margin-top: 11px; font-size: 12.5px; line-height: 1.82; color: var(--ink-500); }

.peers { display: flex; flex-direction: column; gap: 1px; background: var(--line); border: 1px solid var(--line-2); }
.peer {
  background: var(--surface);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 15px;
  transition: background .15s;
}
.peer:hover { background: var(--bg-2); }
.peer strong { font-size: 13px; font-weight: 700; color: var(--ink-900); }
.peer span { font-size: 11px; color: var(--ink-400); margin-left: auto; }
.peer .qx-icon { width: 10px; height: 10px; color: var(--ink-400); }

.side-c { display: flex; flex-direction: column; gap: 12px; position: sticky; top: 74px; }
.idcard { background: var(--surface); border: 1px solid var(--line-2); padding: 16px 18px 15px; }
.id-top { display: flex; align-items: center; justify-content: space-between; }
.badge {
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .7px;
  padding: 2px 7px;
  background: var(--primary-050);
  color: var(--primary);
  font-weight: 700;
}
.badge.body { background: var(--accent-050); color: var(--accent-ink); }
.badge.powertrain { background: var(--info-050); color: var(--info); }
.badge.electric { background: var(--ok-050); color: var(--ok); }
.badge.system { background: var(--primary-050); color: var(--primary); }

.idcard h3 { margin-top: 11px; font-size: 18px; letter-spacing: -.5px; }
.idcard .full { margin-top: 4px; font-size: 11px; line-height: 1.6; color: var(--ink-400); }
.id-line { margin: 13px 0 11px; height: 1px; background: var(--line); }
.idcard dl { margin: 0; display: flex; flex-direction: column; gap: 8px; }
.idcard dl > div { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.idcard dt { font-size: 11px; color: var(--ink-400); flex-shrink: 0; }
.idcard dd {
  margin: 0;
  font-size: 12px;
  color: var(--ink-800);
  font-weight: 600;
  text-align: right;
}
.idcard .tags {
  margin-top: 12px;
  padding-top: 11px;
  border-top: 1px solid var(--line);
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.idcard .tags span {
  font-size: 10px;
  padding: 2px 6px;
  border: 1px solid var(--line);
  color: var(--ink-500);
}

.aside-note {
  display: flex;
  gap: 8px;
  padding: 11px 13px;
  background: var(--bg-2);
  border-left: 2px solid var(--line-3);
  font-size: 11px;
  line-height: 1.72;
  color: var(--ink-400);
}
.aside-note .qx-icon { width: 12px; height: 12px; flex-shrink: 0; margin-top: 2px; }

.relate { background: var(--surface); border: 1px solid var(--line-2); padding: 13px 15px 11px; }
.relate h4 {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--ink-400);
  margin-bottom: 8px;
}
.relate a {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 6px 0;
  font-size: 12px;
  color: var(--ink-600);
  border-top: 1px solid var(--line);
}
.relate a:first-of-type { border-top: 0; }
.relate a .qx-icon { width: 12px; height: 12px; color: var(--ink-400); }
.relate a:hover { color: var(--primary); }
.relate a:hover .qx-icon { color: var(--primary); }

@media (max-width: 980px) {
  .py { padding: 16px 0 44px; }
  .cols { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .side-c { position: static; }
  .kgrid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .posbar { flex-wrap: wrap; }
  .ps { flex: 1 1 46%; }
  .blk-hd h2 { font-size: 16px; }
  .lead { font-size: 12.5px; line-height: 1.88; }
}
@media (max-width: 680px) {
  .kgrid { grid-template-columns: minmax(0, 1fr); }
  .ps { flex: 1 1 100%; }
}
</style>
