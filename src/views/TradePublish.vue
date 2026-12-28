<template>
  <div class="pub">
    <header class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <router-link to="/trade">供需大厅</router-link>
          <QxIcon name="chev" />
          <span>发布需求</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>发布配套需求</h1>
            <p>
              配套厂要的是<b>图纸号、材质、公差、认证、年用量、半径</b>这六项。
              只写「大量采购」，报价就只能是猜的。
            </p>
          </div>
          <div class="pg-actions">
            <router-link to="/trade" class="btn btn-outline">返回供需大厅</router-link>
          </div>
        </div>
      </div>
    </header>

    <!-- ---------- 回执 ---------- -->
    <section v-if="done" class="body">
      <div class="wrap done-wrap">
        <div class="done">
          <span class="done-ic"><QxIcon name="check" /></span>
          <h2>需求已提交</h2>
          <p class="done-d">
            平台将在 <b>4 小时内</b>把需求推送给半径内匹配的配套企业。
            编号请留存，查询进度时报这个号。
          </p>
          <div class="done-no">
            <span>需求编号</span>
            <b class="mono">{{ ticket }}</b>
          </div>
          <ol class="done-steps">
            <li><span>01</span>需求入库，按品类与半径分派</li>
            <li><span>02</span>匹配半径内的配套企业并推送</li>
            <li><span>03</span>配套方回传报价与打样方案</li>
            <li><span>04</span>双方授权后开放联系方式</li>
          </ol>
          <div class="done-acts">
            <router-link to="/trade" class="btn btn-accent">去供需大厅</router-link>
            <button class="btn btn-outline" @click="again">再发一条</button>
          </div>
          <p class="done-tip">
            附上 3D 数模或 2D 图纸的挂单，配套方的回价速度通常是文字描述的三倍，
            因为不用来回问尺寸。
          </p>
        </div>
      </div>
    </section>

    <!-- ---------- 表单 ---------- -->
    <section v-else class="body">
      <div class="wrap pub-in">
        <div class="form-w">
          <!-- 第 1 卡：需求信息 -->
          <div class="card">
            <div class="card-hd">
              <h3>需求信息</h3>
              <span class="card-step">第 1 步 / 共 2 步</span>
            </div>
            <div class="grp">
              <div class="fm">
                <label>需求类型 <i>*</i></label>
                <div class="segs">
                  <button
                    v-for="t in TABS"
                    :key="t.key"
                    class="seg-b"
                    :class="{ on: form.type === t.key }"
                    @click="form.type = t.key"
                  >
                    {{ t.label }}
                  </button>
                </div>
              </div>

              <div class="fm">
                <label>阀门品类 <i>*</i></label>
                <div class="chips">
                  <button
                    v-for="c in CATS.filter(x => x !== '全部')"
                    :key="c"
                    class="chip"
                    :class="{ on: form.cat === c }"
                    @click="form.cat = c"
                  >
                    {{ c }}
                  </button>
                </div>
                <p v-if="err.cat" class="fm-err">{{ err.cat }}</p>
              </div>

              <div class="fm">
                <label>标题 <i>*</i></label>
                <input
                  v-model="form.title"
                  type="text"
                  maxlength="70"
                  placeholder="如：求 DN300 球铁蝶阀阀体毛坯，QT450-10，年用量 1.8 万件"
                />
                <div class="fm-row">
                  <p class="fm-tip">写清品类、材质、公称压力与用量，配套厂才能判断能不能做</p>
                  <span class="fm-cnt">{{ form.title.length }} / 70</span>
                </div>
                <p v-if="err.title" class="fm-err">{{ err.title }}</p>
              </div>

              <!-- ============ 规格块：本站表单的核心 ============
                   工业件的报价完全取决于这四项。写成普通输入框会被当成选填，
                   所以单独起块、描主色边、四项并排，缺一项就提交不了。 -->
              <div class="spec">
                <div class="sp-hd">
                  <h4>图纸与规格</h4>
                  <span>这四项决定能不能报价，必填</span>
                </div>
                <div class="sp-g">
                  <div class="fm">
                    <label>图纸号 <i>*</i></label>
                    <input v-model="form.draw" type="text" placeholder="如 TJ-BI-2408" />
                    <p class="fm-tip">没有图纸号可填「可提供 3D 数模」或「按国标选型」</p>
                    <p v-if="err.draw" class="fm-err">{{ err.draw }}</p>
                  </div>
                  <div class="fm">
                    <label>材质 <i>*</i></label>
                    <input v-model="form.material" type="text" placeholder="如 QT450-10 球墨铸铁" />
                    <p v-if="err.material" class="fm-err">{{ err.material }}</p>
                  </div>
                  <div class="fm">
                    <label>关键公差 <i>*</i></label>
                    <input v-model="form.tol" type="text" placeholder="如同轴度 ±0.02mm · Ra0.8" />
                    <p v-if="err.tol" class="fm-err">{{ err.tol }}</p>
                  </div>
                  <div class="fm">
                    <label>认证 / 检测要求 <i>*</i></label>
                    <input v-model="form.cert" type="text" placeholder="如 GB/T 13927 · API 598" />
                    <p v-if="err.cert" class="fm-err">{{ err.cert }}</p>
                  </div>
                </div>
                <p class="sp-note">
                  阀门常见的强制项：<b>GB/T 13927</b>（壳体强度与密封试验）、<b>GB/T 12385</b>（蝶阀试验）、
                  <b>API 598</b>（出口美标件）、<b>材质复验报告</b>（铸件化学成分与力学性能）。
                  出口件还要按目标市场加 CE / WRAS / API 6D 认证。
                </p>
              </div>

              <div class="fm-2">
                <div class="fm">
                  <label>用量 <i>*</i></label>
                  <div class="qty">
                    <input v-model="form.qty" type="text" placeholder="如 60" />
                    <select v-model="form.unit">
                      <option v-for="u in UNITS" :key="u" :value="u">{{ u }}</option>
                    </select>
                  </div>
                  <p v-if="err.qty" class="fm-err">{{ err.qty }}</p>
                </div>
                <div class="fm">
                  <label>交付批次</label>
                  <input v-model="form.batch" type="text" placeholder="如 每月 4 批 · 1.2 万件/批" />
                </div>
              </div>

              <div class="fm-2">
                <div class="fm">
                  <label>配套半径要求 <i>*</i></label>
                  <select v-model="form.radius" class="sel">
                    <option value="">请选择半径要求</option>
                    <option v-for="r in RADII.filter(x => x !== '全部')" :key="r" :value="r">{{ r }}</option>
                  </select>
                  <p v-if="err.radius" class="fm-err">{{ err.radius }}</p>
                </div>
                <div class="fm">
                  <label>期望交付</label>
                  <select v-model="form.delivery" class="sel">
                    <option v-for="d in DELIVERIES" :key="d" :value="d">{{ d }}</option>
                  </select>
                </div>
              </div>

              <div class="fm">
                <label>目标价</label>
                <input v-model="form.price" type="text" placeholder="如 按件议价（含表面处理），可留空面议" />
                <p class="fm-tip">整机厂通常给期望价区间，配套厂按此判断是否接单</p>
              </div>

              <div class="fm">
                <label>详细说明 <i>*</i></label>
                <textarea
                  v-model="form.desc"
                  rows="5"
                  maxlength="500"
                  placeholder="工序要求、表面处理、验收标准、是否含模具、送样要求等。写清可验收的硬指标，比写「质量要好」有用。"
                />
                <div class="fm-row">
                  <p class="fm-tip">建议注明是否含模具费、是否接受看板拉动供货</p>
                  <span class="fm-cnt">{{ form.desc.length }} / 500</span>
                </div>
                <p v-if="err.desc" class="fm-err">{{ err.desc }}</p>
              </div>
            </div>
          </div>

          <!-- 第 2 卡：对接信息 -->
          <div class="card">
            <div class="card-hd">
              <h3>对接信息</h3>
              <span class="card-step">第 2 步 / 共 2 步</span>
            </div>
            <div class="grp">
              <div class="fm-2">
                <div class="fm">
                  <label>企业名称 <i>*</i></label>
                  <input v-model="form.org" type="text" placeholder="填写企业全称" />
                  <p v-if="err.org" class="fm-err">{{ err.org }}</p>
                </div>
                <div class="fm">
                  <label>联系人 <i>*</i></label>
                  <input v-model="form.person" type="text" placeholder="对接人姓名" />
                  <p v-if="err.person" class="fm-err">{{ err.person }}</p>
                </div>
              </div>
              <div class="fm-2">
                <div class="fm">
                  <label>联系电话 <i>*</i></label>
                  <input v-model="form.phone" type="tel" maxlength="11" placeholder="11 位手机号" />
                  <p v-if="err.phone" class="fm-err">{{ err.phone }}</p>
                </div>
                <div class="fm">
                  <label>企业位置</label>
                  <select v-model="form.town" class="sel">
                    <option v-for="t in TOWNS" :key="t" :value="t">{{ t }}</option>
                  </select>
                </div>
              </div>
              <div class="fm">
                <label>公开方式</label>
                <div class="radios">
                  <label class="rd" :class="{ on: form.vis === 'platform' }">
                    <input v-model="form.vis" type="radio" value="platform" />
                    <span class="rd-m" />
                    <span class="rd-t">
                      <b>仅平台可见（推荐）</b>
                      <em>联系方式不公开，由平台在双方授权后对接</em>
                    </span>
                  </label>
                  <label class="rd" :class="{ on: form.vis === 'open' }">
                    <input v-model="form.vis" type="radio" value="open" />
                    <span class="rd-m" />
                    <span class="rd-t">
                      <b>公开联系方式</b>
                      <em>大厅内直接显示电话，任何浏览者可见</em>
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div class="submit">
            <label class="agree">
              <input v-model="form.agree" type="checkbox" />
              <span class="agree-m" :class="{ on: form.agree }" />
              <span>
                我确认所填信息真实，并同意平台在授权范围内向匹配的配套企业展示。
                <b>平台不代企业定价，不担保质量，不收取居间费用。</b>
              </span>
            </label>
            <p v-if="err.agree" class="fm-err">{{ err.agree }}</p>
            <div class="submit-acts">
              <button class="btn btn-accent" :disabled="busy" @click="submit">
                {{ busy ? '提交中…' : '提交需求' }}
                <QxIcon name="arrow" />
              </button>
              <router-link to="/trade" class="btn btn-outline">取消</router-link>
            </div>
          </div>
        </div>

        <!-- 右侧提示：三张卡，最后一张是半径 -->
        <aside class="tips">
          <div class="tipcard">
            <h4>六项字段必填原因</h4>
            <ul>
              <li>
                <span>图纸号</span>
                <p>没有图纸号，配套厂只能按经验猜尺寸。很多返工的原因就是双方理解的不是同一个规格。</p>
              </li>
              <li>
                <span>材质</span>
                <p>HT250 与 QT450-10 的耐压等级不同，直接影响阀体壁厚与适用工况。写清牌号与公称压力，报价才可比。</p>
              </li>
              <li>
                <span>公差</span>
                <p>同轴度 ±0.02mm 与 ±0.1mm 是两个价格。密封面精度收紧一档，加工工时与检具成本都要往上走。</p>
              </li>
              <li>
                <span>认证</span>
                <p>没有 GB/T 13927 试验报告与材质复验的阀门进不了整机企业的采购目录。型式试验办理要 1—2 个月，越早说越好。</p>
              </li>
            </ul>
          </div>

          <div class="tipcard warn">
            <h4>平台不做什么</h4>
            <ul class="plain">
              <li>不代企业定价，不承诺成交</li>
              <li>不收取居间费用或会员费</li>
              <li>不在未授权时公开联系方式</li>
              <li>不担保质量，验厂验样品请自行完成</li>
            </ul>
          </div>

          <router-link to="/firms" class="tipcard link">
            <span class="tl-t">先查配套名录</span>
            <span class="tl-d">{{ B.firms }} 家集群阀门企业按品类列出，标注区域与产能</span>
            <QxIcon name="arrow" />
          </router-link>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import QxIcon from '@/components/QxIcon.vue'
import { TABS, CATS, RADII } from '@/data/trade'
import { B } from '@/data/industry'

const UNITS = ['万件/年', '万件/月', '万套/月', '万套/年', '吨/年', '吨/月', '台/年', '套', '件/月']
const DELIVERIES = ['首批 15 天', '首批 20 天', '首批 30 天', '含开模 45 天', '60 天', '长期合作']
/* 位置按「到小站镇的距离」排序，而非按行政区划——
   小站镇 30 公里最优供货半径是本平台的排产前提。 */
const TOWNS = ['津南区小站镇（30 公里内）', '津南区北闸口工业园', '津南区其他区域', '北辰区', '滨海新区', '东丽区 / 西青区', '京津冀其他城市']

const form = reactive({
  type: 'buy',
  cat: '',
  title: '',
  draw: '',
  material: '',
  tol: '',
  cert: '',
  qty: '',
  unit: '万件/年',
  batch: '',
  radius: '',
  delivery: '首批 20 天',
  price: '',
  desc: '',
  org: '',
  person: '',
  phone: '',
  town: '津南区小站镇（30 公里内）',
  vis: 'platform',
  agree: false
})

const err = reactive({})
const busy = ref(false)
const done = ref(false)
const ticket = ref('')

function validate () {
  Object.keys(err).forEach(k => delete err[k])
  if (!form.cat) err.cat = '请选择阀门品类'
  if (!form.title.trim()) err.title = '请填写需求标题'
  else if (form.title.trim().length < 10) err.title = '标题太短，写清品类、材质与用量'
  if (!form.draw.trim()) err.draw = '请填写图纸号，或注明可提供 3D 数模'
  if (!form.material.trim()) err.material = '请填写材质牌号'
  if (!form.tol.trim()) err.tol = '请填写关键公差'
  if (!form.cert.trim()) err.cert = '请填写认证或检测要求，无要求可填「无」'
  if (!form.qty.trim()) err.qty = '请填写用量'
  if (!form.radius) err.radius = '请选择配套半径要求'
  if (!form.desc.trim()) err.desc = '请填写详细说明'
  else if (form.desc.trim().length < 15) err.desc = '说明太短，写清可验收的硬指标'
  if (!form.org.trim()) err.org = '请填写企业名称'
  if (!form.person.trim()) err.person = '请填写联系人'
  if (!form.phone.trim()) err.phone = '请填写联系电话'
  else if (!/^1[3-9]\d{9}$/.test(form.phone.trim())) err.phone = '手机号格式不正确'
  if (!form.agree) err.agree = '请勾选确认后再提交'
  return Object.keys(err).length === 0
}

function submit () {
  if (!validate()) {
    const first = document.querySelector('.fm-err')
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return
  }
  busy.value = true
  /* 站内演示：无后端，用时间戳生成需求编号。
     真实部署时替换为提交接口，不应保留伪提交。 */
  setTimeout(() => {
    const d = new Date()
    const p = n => String(n).padStart(2, '0')
    ticket.value =
      'TJ-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) +
      '-' + String(Math.floor(Math.random() * 9000) + 1000)
    busy.value = false
    done.value = true
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, 620)
}

function again () {
  done.value = false
  Object.keys(form).forEach(k => {
    if (k === 'type') form[k] = 'buy'
    else if (k === 'unit') form[k] = '万件/年'
    else if (k === 'delivery') form[k] = '首批 20 天'
    else if (k === 'town') form[k] = '津南区小站镇（30 公里内）'
    else if (k === 'vis') form[k] = 'platform'
    else if (k === 'agree') form[k] = false
    else form[k] = ''
  })
  Object.keys(err).forEach(k => delete err[k])
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style lang="scss" scoped>
.body { padding: 20px 0 54px; }
.pub-in {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 268px;
  gap: 20px;
  align-items: start;
}
.form-w { display: flex; flex-direction: column; gap: 14px; min-width: 0; }

/* ---------- 卡片 ---------- */
.card { background: var(--surface); border: 1px solid var(--line-2); }
.card-hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 18px;
  border-bottom: 1px solid var(--line-2);
  background: var(--bg-2);
}
.card-hd h3 { font-size: 14.5px; letter-spacing: -.3px; }
.card-step {
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .8px;
  color: var(--ink-400);
}
.grp { padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 15px; }

/* ---------- 字段 ---------- */
.fm label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-700);
  margin-bottom: 6px;
  letter-spacing: -.1px;
}
.fm label i { font-style: normal; color: var(--primary-3); margin-left: 2px; }
.fm input[type='text'],
.fm input[type='tel'],
.fm textarea,
.sel {
  width: 100%;
  padding: 8px 10px;
  background: var(--bg);
  border: 1px solid var(--line-2);
  color: var(--ink-900);
  font-family: inherit;
  font-size: 12.5px;
  outline: none;
  resize: vertical;
  transition: border-color .15s, background .15s;
  border-radius: 0;
}
.sel { height: 34px; padding: 0 8px; }
.fm input:focus, .fm textarea:focus, .sel:focus { border-color: var(--primary); background: #fff; }
.fm input::placeholder, .fm textarea::placeholder { color: var(--ink-400); }
.fm-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.fm-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-top: 5px; }
.fm-tip { font-size: 10.5px; line-height: 1.6; color: var(--ink-400); margin-top: 5px; }
.fm-row .fm-tip { margin-top: 0; }
.fm-cnt { font-family: var(--mono); font-size: 10px; color: var(--ink-400); flex-shrink: 0; }
.fm-err { margin-top: 5px; font-size: 10.5px; color: var(--primary-3); font-weight: 500; }

/* 分段类型 */
.segs { display: flex; gap: 0; flex-wrap: wrap; }
.seg-b {
  padding: 7px 14px;
  font-size: 12.5px;
  color: var(--ink-600);
  border: 1px solid var(--line-2);
  border-right: 0;
  background: var(--bg);
  transition: all .14s;
}
.seg-b:last-child { border-right: 1px solid var(--line-2); }
.seg-b:hover { color: var(--primary); background: var(--primary-050); }
.seg-b.on { background: var(--primary); border-color: var(--primary); color: #fff; font-weight: 600; }

/* 品类 chips */
.chips { display: flex; flex-wrap: wrap; gap: 5px; }
.chip {
  padding: 4px 10px;
  font-size: 11.5px;
  color: var(--ink-600);
  border: 1px solid var(--line-2);
  background: var(--bg);
  transition: all .13s;
}
.chip:hover { color: var(--primary); border-color: var(--primary-200); }
.chip.on { background: var(--primary); border-color: var(--primary); color: #fff; font-weight: 600; }

/* 数量 + 单位 */
.qty { display: flex; gap: 0; }
.qty input { border-right: 0; }
.qty .sel { width: 92px; flex-shrink: 0; }

/* ============ 图纸与规格块：本站表单的核心 ============ */
.spec {
  border: 1px solid var(--primary-200);
  background: var(--primary-050);
}
.sp-hd {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px 9px;
  border-bottom: 1px solid var(--primary-100);
  background: var(--primary-050);
}
.sp-hd h4 {
  font-size: 13px;
  font-weight: 900;
  letter-spacing: -.2px;
  color: var(--primary);
}
.sp-hd span { font-size: 10.5px; color: var(--ink-500); }
.sp-g {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 11px;
  padding: 12px 14px;
}
.sp-g .fm input { background: #fff; border-color: var(--primary-200); }
.sp-g .fm input:focus { border-color: var(--primary); }
.sp-g .fm label { color: var(--primary-2); }
.sp-note {
  padding: 9px 14px 11px;
  border-top: 1px solid var(--primary-100);
  font-size: 10.5px;
  line-height: 1.7;
  color: var(--ink-500);
}
.sp-note b { color: var(--primary); font-family: var(--mono); }

/* 单选 */
.radios { display: flex; flex-direction: column; gap: 7px; }
.rd {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 9px 11px;
  border: 1px solid var(--line-2);
  background: var(--bg);
  cursor: pointer;
  transition: all .14s;
}
.rd input { display: none; }
.rd-m {
  width: 13px; height: 13px;
  border: 1px solid var(--line-3);
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 2px;
  position: relative;
  background: #fff;
}
.rd-m.on { border-color: var(--primary); }
.rd-m.on::after {
  content: '';
  position: absolute;
  inset: 2.5px;
  border-radius: 50%;
  background: var(--primary);
}
.rd.on { border-color: var(--primary); background: var(--primary-050); }
.rd-t { display: flex; flex-direction: column; gap: 2px; }
.rd-t b { font-size: 12px; color: var(--ink-800); font-weight: 600; }
.rd-t em { font-style: normal; font-size: 10.5px; line-height: 1.55; color: var(--ink-400); }

/* 提交 */
.submit {
  padding: 14px 18px 16px;
  background: var(--surface);
  border: 1px solid var(--line-2);
}
.agree {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 11.5px;
  line-height: 1.72;
  color: var(--ink-600);
  cursor: pointer;
}
.agree input { display: none; }
.agree-m {
  width: 14px; height: 14px;
  border: 1px solid var(--line-3);
  background: #fff;
  flex-shrink: 0;
  margin-top: 2px;
  position: relative;
  transition: all .14s;
}
.agree-m.on { background: var(--primary); border-color: var(--primary); }
.agree-m.on::after {
  content: '';
  position: absolute;
  left: 3.5px; top: 0.5px;
  width: 4px; height: 8px;
  border: solid #fff;
  border-width: 0 1.6px 1.6px 0;
  transform: rotate(43deg);
}
.agree b { color: var(--ink-800); }
.submit-acts { display: flex; gap: 9px; margin-top: 13px; }
.submit-acts .btn { flex: 1; }

/* ---------- 右侧提示 ---------- */
.tips { display: flex; flex-direction: column; gap: 12px; position: sticky; top: 12px; }
.tipcard { background: var(--surface); border: 1px solid var(--line-2); padding: 14px 15px; }
.tipcard h4 {
  font-size: 12.5px;
  font-weight: 900;
  letter-spacing: -.2px;
  color: var(--ink-900);
  padding-bottom: 9px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.tipcard ul { display: flex; flex-direction: column; gap: 10px; }
.tipcard li > span {
  display: block;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .7px;
  color: var(--accent-ink);
  margin-bottom: 3px;
}
.tipcard li p { font-size: 10.5px; line-height: 1.72; color: var(--ink-500); }
.tipcard.warn { background: var(--warn-050); border-color: #E8D5AF; }
.tipcard.warn h4 { color: var(--warn); border-bottom-color: #E8D5AF; }
.tipcard ul.plain li {
  display: flex;
  font-size: 11px;
  line-height: 1.65;
  color: var(--ink-600);
  padding-left: 11px;
  position: relative;
}
.tipcard ul.plain li::before {
  content: '';
  position: absolute;
  left: 0; top: 7px;
  width: 3px; height: 3px;
  background: var(--warn);
}
.tipcard.link { display: block; transition: all .15s; }
.tipcard.link:hover { border-color: var(--primary); background: var(--primary-050); }
.tl-t {
  display: block;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 5px;
}
.tl-d { display: block; font-size: 10.5px; line-height: 1.65; color: var(--ink-500); }
.tipcard.link .qx-icon { width: 11px; height: 11px; color: var(--primary); margin-top: 7px; }

/* ---------- 回执 ---------- */
.done-wrap { display: grid; place-items: center; }
.done {
  width: 100%;
  max-width: 560px;
  background: var(--surface);
  border: 1px solid var(--line-2);
  padding: 32px 34px 28px;
  text-align: center;
}
.done-ic {
  display: grid;
  place-items: center;
  width: 46px; height: 46px;
  margin: 0 auto 15px;
  background: var(--ok-050);
  color: var(--ok);
}
.done-ic .qx-icon { width: 23px; height: 23px; }
.done h2 { font-size: 21px; letter-spacing: -.5px; }
.done-d {
  margin-top: 9px;
  font-size: 12.5px;
  line-height: 1.8;
  color: var(--ink-500);
  max-width: 430px;
  margin-left: auto;
  margin-right: auto;
}
.done-d b { color: var(--primary); }
.done-no {
  margin: 18px auto;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border: 1px dashed var(--primary-200);
  background: var(--primary-050);
}
.done-no span { font-size: 11.5px; color: var(--ink-500); }
.done-no b { font-size: 14px; color: var(--primary); letter-spacing: .4px; }
.done-steps {
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
  margin-bottom: 18px;
}
.done-steps li {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 9px 12px;
  background: var(--bg);
  font-size: 11.5px;
  color: var(--ink-600);
}
.done-steps li span {
  font-family: var(--mono);
  font-size: 9.5px;
  color: var(--accent-ink);
  font-weight: 700;
}
.done-acts { display: flex; gap: 9px; justify-content: center; }
.done-acts .btn { flex: 0 1 auto; min-width: 130px; }
.done-tip {
  margin-top: 17px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
  font-size: 10.5px;
  line-height: 1.72;
  color: var(--ink-400);
  text-align: left;
}

/* ---------- 断点 ---------- */
@media (max-width: 1000px) {
  .pub-in { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .tips { position: static; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .tipcard.link { grid-column: 1 / -1; }
}
@media (max-width: 720px) {
  .grp { padding: 13px 14px 15px; }
  .cards, .fm-2, .sp-g { grid-template-columns: minmax(0, 1fr); }
  .sp-g { grid-template-columns: minmax(0, 1fr); }
  .tips { grid-template-columns: minmax(0, 1fr); }
  .done { padding: 26px 20px 22px; }
}
</style>
