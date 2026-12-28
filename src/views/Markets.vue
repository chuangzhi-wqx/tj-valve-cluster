<template>
  <div class="page">
    <div class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>产品与场景</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>产品与应用</h1>
            <p>
              天津阀门的产品谱系覆盖管路切断、调节、止回与特种工况四类需求：闸阀与截止阀、蝶阀、球阀、
              特种工况阀门及市政配套。按「用在哪」分组来看。
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="wrap py">
      <!-- 场景大卡 -->
      <div class="scg">
        <div v-for="s in SCENESX" :key="s.name" class="scb">
          <div class="scb-hd">
            <span class="ic"><QxIcon :name="s.icon" /></span>
            <div>
              <strong>{{ s.name }}</strong>
              <small>{{ s.desc }}</small>
            </div>
          </div>
          <ul>
            <li v-for="it in s.items" :key="it">
              <QxIcon name="check" />{{ it }}
            </li>
          </ul>
        </div>
      </div>

      <!-- 产品谱系表 -->
      <div class="cat">
        <div class="cat-hd">
          <span class="sec-no">产品谱系</span>
          <h2>主要品类与规格</h2>
          <p>规格区间取自企业公开披露的产品目录；集群产能为设计能力口径，不等于实际产量。</p>
        </div>
        <div class="cat-tb">
          <div class="ct-hd">
            <span>品类</span>
            <span>规格 / 能力</span>
            <span class="hide-sm">主要场景</span>
            <span class="hide-sm">主要分布</span>
          </div>
          <div v-for="p in PRODUCTS" :key="p.n" class="ct-row">
            <span class="nm">{{ p.n }}</span>
            <span class="sp">{{ p.spec }}</span>
            <span class="us hide-sm">{{ p.use }}</span>
            <span class="cp hide-sm">{{ p.cap }}</span>
          </div>
        </div>
      </div>

      <!-- 产品图 -->
      <div class="gal">
        <figure v-for="g in GAL" :key="g.src" class="gl">
          <img :src="g.src" :alt="g.alt" loading="lazy" />
          <figcaption>{{ g.alt }}</figcaption>
        </figure>
      </div>

      <div class="note info" style="margin-top: 20px">
        <QxIcon name="info" />
        <span>
          <b>关于 227 家与约 80% 两个口径：</b>227 家为津南区中低压阀门产业集群企业总数，采用国家级中小企业特色产业集群口径；
          约 80% 集中在小站镇为区域分布比例口径。两者描述对象不同，不可相加，亦不可互推。
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
import { B, SCENES } from '@/data/industry'

const BASE = import.meta.env.BASE_URL

/* 场景卡：在 SCENES 基础上补一份具体产品清单，让每个场景落到实物上 */
const DETAIL = {
  闸阀与截止阀: ['闸阀 Z41H / Z41W', '截止阀 J41H', '锻钢闸阀', 'DN40—DN2000 全口径'],
  蝶阀: ['中线蝶阀', '双偏心蝶阀', '法兰式 / 对夹式', 'DN50—DN1200'],
  球阀: ['浮动球球阀', '固定球球阀', '全焊接球阀', 'Q41F / Q341F'],
  特种工况阀门: ['高压锻钢清管阀', '全焊接球阀', '耐磨耐蚀阀', '首台（套）目录产品'],
  市政与建筑: ['给排水管网阀门', '供热管网阀门', '消防管路阀门', '楼宇暖通配套'],
  出口与外贸: ['ANSI / API 标准产品', 'CE / WRAS 认证产品', '港口中转出口', '境外采购商定制']
}
const SCENESX = SCENES.map(s => ({ ...s, items: DETAIL[s.name] || [] }))

/* 产品谱系 */
const PRODUCTS = [
  { n: '闸阀', spec: 'DN40—DN2000 · WCB / HT250', use: '管路切断', cap: '津南小站 / 北辰' },
  { n: '截止阀', spec: 'DN15—DN600 · 2Cr13 阀瓣', use: '节流调节', cap: '津南小站' },
  { n: '中线蝶阀', spec: 'DN50—DN1200 · 球墨铸铁', use: '供排水 / 暖通', cap: '津南小站 / 北闸口' },
  { n: '双偏心蝶阀', spec: 'DN200—DN1600 · 304 阀板', use: '大口径管网', cap: '津南小站' },
  { n: '浮动球球阀', spec: 'DN15—DN300 · PTFE 阀座', use: '切断 / 排空', cap: '津南小站 / 北辰' },
  { n: '固定球球阀', spec: 'DN50—DN600 · 2Cr13 / 304', use: '高压管路', cap: '津南小站' },
  { n: '止回阀', spec: 'DN25—DN600 · 旋启 / 升降', use: '防止倒流', cap: '津南小站' },
  { n: '特种工况阀门', spec: '高压锻钢清管阀 · 全焊接球阀', use: '油气长输 / 清管', cap: '滨海新区' }
]

const GAL = [
  { src: BASE + 'img/shot-3.jpg', alt: '阀门铸造车间熔炼与造型作业' },
  { src: BASE + 'img/shot-4.jpg', alt: '阀体机加工数控产线' },
  { src: BASE + 'img/shot-5.jpg', alt: '阀门装配与密封面研磨岗位' },
  { src: BASE + 'img/shot-6.jpg', alt: '阀门压力试验与密封检验' },
  { src: BASE + 'img/shot-7.jpg', alt: '成品阀门涂装与标识' },
  { src: BASE + 'img/shot-8.jpg', alt: '阀门成品仓储与发运' }
]
</script>

<style lang="scss" scoped>
.py { padding: 24px 0 54px; }

.scg {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.scb { background: var(--surface); padding: 17px 18px 15px; }
.scb-hd { display: flex; align-items: flex-start; gap: 10px; }
.scb-hd .ic {
  width: 30px; height: 30px;
  display: grid; place-items: center;
  border: 1px solid var(--primary-200);
  background: var(--primary-050);
  color: var(--primary);
  flex-shrink: 0;
}
.scb-hd .ic .qx-icon { width: 16px; height: 16px; }
.scb-hd strong { display: block; font-size: 14.5px; font-weight: 800; letter-spacing: -.3px; color: var(--ink-900); }
.scb-hd small { display: block; margin-top: 3px; font-size: 11px; line-height: 1.55; color: var(--ink-400); }
.scb ul { margin-top: 12px; display: flex; flex-direction: column; gap: 6px; }
.scb li {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--ink-600);
}
.scb li .qx-icon { width: 10px; height: 10px; color: var(--accent-ink); flex-shrink: 0; }

/* 品类表 */
.cat { margin-top: 34px; }
.cat-hd .sec-no {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 1.4px;
  color: var(--accent-ink);
  margin-bottom: 8px;
  font-weight: 600;
}
.cat-hd .sec-no::before { content: ''; width: 16px; height: 2px; background: var(--accent); }
.cat-hd h2 { font-size: 22px; letter-spacing: -.7px; }
.cat-hd p { margin-top: 7px; font-size: 12.5px; line-height: 1.7; color: var(--ink-500); }

.cat-tb { margin-top: 16px; border: 1px solid var(--line-2); background: var(--surface); }
.ct-hd, .ct-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 16px;
  align-items: center;
  padding: 0 18px;
}
.ct-hd {
  height: 34px;
  background: var(--bg-2);
  border-bottom: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .8px;
  text-transform: uppercase;
  color: var(--ink-400);
}
.ct-row { padding-top: 12px; padding-bottom: 12px; border-bottom: 1px solid var(--line); }
.ct-row:last-child { border-bottom: 0; }
.ct-row:hover { background: var(--bg-2); }
.ct-row .nm { font-size: 13.5px; font-weight: 700; color: var(--ink-900); }
.ct-row .sp { font-family: var(--mono); font-size: 11.5px; color: var(--primary); }
.ct-row .us { font-size: 11.5px; color: var(--ink-500); }
.ct-row .cp { font-size: 11.5px; color: var(--ink-400); }

/* 图 */
.gal {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.gl { margin: 0; border: 1px solid var(--line-2); background: var(--surface); overflow: hidden; }
.gl img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.gl figcaption {
  padding: 8px 11px;
  font-size: 11px;
  color: var(--ink-500);
  border-top: 1px solid var(--line);
}

@media (max-width: 980px) {
  .py { padding: 16px 0 44px; }
  .scg { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ct-hd, .ct-row { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 12px; padding: 0 14px; }
  .hide-sm { display: none; }
  .gal { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cat-hd h2 { font-size: 19px; }
}
@media (max-width: 680px) {
  .scg { grid-template-columns: minmax(0, 1fr); }
  .gal { grid-template-columns: minmax(0, 1fr); }
}
</style>
