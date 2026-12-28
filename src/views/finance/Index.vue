<template>
  <section class="pg-head">
    <div class="wrap">
      <div class="pg-crumb">
        <router-link to="/">首页</router-link><QxIcon name="chev" />
        <span>金融赋能</span>
      </div>
      <div class="pg-head-row">
        <div class="lt">
          <h1>金融赋能</h1>
          <p>资金方（F）通过超级链主（L）与产业服务平台（S）连接产业链主体（B）。链主提供可核对的真实订单与验收记录，平台在授权范围内组织信息与匹配场景；资金方依法依规独立开展客户准入、授信审批、签约、放款及贷后管理。</p>
        </div>
        <div class="pg-actions">
          <router-link to="/finance/apply" class="btn btn-primary btn-sm">提交融资需求 <QxIcon name="arrow" /></router-link>
          <router-link to="/chain-leader" class="btn btn-outline btn-sm">超级链主</router-link>
        </div>
      </div>
    </div>
  </section>

  <section class="wrap" style="padding-top:26px">
    <!-- F→链主→S→B 四节点 -->
    <div class="fsb4">
      <div class="fsb4-n">
        <div class="role">F · 资金方</div>
        <h4>银行与合规机构</h4>
        <p>提供资金产品、独立审核与风险管理，不通过平台替代风控决策。</p>
      </div>
      <div class="fsb4-ar"><QxIcon name="chev" /></div>
      <div class="fsb4-n lead">
        <div class="role">L · 超级链主</div>
        <h4>年产量大的整机厂</h4>
        <p>以真实采购订单、送货单与验收记录提供业务背景，不承担担保责任。</p>
        <router-link to="/chain-leader" class="fsb4-lk">查看链主名录<QxIcon name="chev" /></router-link>
      </div>
      <div class="fsb4-ar"><QxIcon name="chev" /></div>
      <div class="fsb4-n mid">
        <div class="role">S · 产业服务平台</div>
        <h4>数据组织与需求匹配</h4>
        <p>在授权范围内组织主体档案、链主订单与结算记录。不设资金池、不承担担保。</p>
      </div>
      <div class="fsb4-ar"><QxIcon name="chev" /></div>
      <div class="fsb4-n">
        <div class="role">B · 产业主体</div>
        <h4>配套厂 / 整机厂 / 物流商</h4>
        <p>提出备货、账期与技改资金需求，授权范围内提供业务信息。</p>
      </div>
    </div>
  </section>

  <section class="wrap" style="padding-top:28px;padding-bottom:52px">

    <div class="note warn" style="margin-bottom:24px">
      <QxIcon name="shield" />
      <span><b>合规边界</b>　平台展示金融产品与收集融资需求，不等同于取得放贷、吸收资金、担保或其他金融业务资质。超级链主仅作为真实订单的采购方与信息提供方，不提供担保、代偿、回购或差额补足。页面内额度、利率与案例仅供产品说明，实际以合作金融机构审批结果为准，不构成融资承诺。</span>
    </div>

    <!-- 四类场景 -->
    <div class="sec-hd">
      <div>
        <h2>四类融资场景</h2>
        <p class="ds">本行业的资金压力集中在接单后的备料阶段：整机企业下单，配套厂需先采购生铁、废钢与造型材料开工，验收合格后仍有 60—90 天账期。</p>
      </div>
      <router-link to="/finance/apply" class="btn btn-primary btn-sm">提交融资需求 <QxIcon name="arrow" /></router-link>
    </div>

    <div class="scene-list">
      <!-- 场景 01：设备订单融资。这个集群最成熟的一条路，放第一位 -->
      <div class="scene">
        <div class="scene-top">
          <div class="lt">
            <div class="scene-no">场景 01 · 订单与配套融资 <span class="scene-new">本站主场景</span></div>
            <h3>订单备料资金</h3>
            <p class="pain">接到整机企业一批阀体毛坯或机加工件订单，需先垫付生铁、废钢与造型材料的采购款，还要付模具、砂芯与人工。货做完送到装配现场，验收合格后才进入账期。从开工到回款的这两三个月，资金压在在制品与成品库存上。订单与验收记录齐备，但配套厂通常缺少符合银行口径的规范财务报表。</p>
            <div class="tg-row">
              <span class="tg pri">适用：与整机企业或一级配套有连续 6 个月以上配套关系</span>
              <span class="tg pri">额度：单户 50 万—1000 万元</span>
              <span class="tg">需提供：采购订单、送货单、验收单、对账单</span>
            </div>
          </div>
          <div class="scene-num">01</div>
        </div>

        <div class="scene-flow">
          <div class="n"><b>确认订单关系</b>整机企业确认存在真实采购订单与验收记录</div>
          <div class="ar"><QxIcon name="chev" /></div>
          <div class="n"><b>平台核验凭据</b>核验订单、送货单、验收单与对账金额</div>
          <div class="ar"><QxIcon name="chev" /></div>
          <div class="n"><b>对接资金服务</b>以真实订单为背景匹配适用产品</div>
        </div>

        <div class="scene-note">
          <b>订单融资适配性说明</b>
          三个条件同时成立：一是交易对手集中，整机企业与一级配套数量有限、采购关系稳定可核；二是凭据标准化，订单、送货单、验收单与对账单四类单据齐全并签章；三是半径短，小站镇 30 公里最优供货半径内的交付频次高、可交叉验证。若配套厂承接的是全国散单、交易对手频繁更换，这套凭据链难以成立。
        </div>
      </div>

      <div class="scene">
        <div class="scene-top">
          <div class="lt">
            <div class="scene-no">场景 02 · 应收账款反向保理</div>
            <h3>应收账款周转</h3>
            <p class="pain">给整机企业稳定供货，结算账期普遍 60—90 天，个别工程类订单到 120 天。货已交付、验收已通过，应收账款权属清晰，但回款没到，下一批的料钱就没有。这类应收在整机企业那里是确定的应付，只是配套厂拿不到「提前变现」的通道。</p>
            <div class="tg-row">
              <span class="tg pri">适用：有真实应收账款、权属清晰的配套厂</span>
              <span class="tg pri">条件：由整机企业（链主）确认应付金额与到期日</span>
              <span class="tg">需提供：合同、发票、验收单、对账单</span>
            </div>
          </div>
          <div class="scene-num">02</div>
        </div>
        <div class="scene-flow">
          <div class="n"><b>提交应收信息</b>账龄、金额、对应整机企业与结算方式</div>
          <div class="ar"><QxIcon name="chev" /></div>
          <div class="n"><b>链主确认应付</b>整机企业确认金额与到期日，权属无争议</div>
          <div class="ar"><QxIcon name="chev" /></div>
          <div class="n"><b>对接保理服务</b>合规条件满足时对接反向保理</div>
        </div>
        <div class="scene-note">
          <b>反向保理与普通保理的区别</b>
          普通保理是配套厂拿应收去借钱，风险落在配套厂身上，银行要一家家尽调，成本高到做不动。反向保理由整机企业（信用更强的一方）确认这笔应付，风险主体换成了整机企业，配套厂不必先补一套规范财报。「链主确认」这一步不可省略，它是整个结构的支点。
        </div>
      </div>

      <div class="scene">
        <div class="scene-top">
          <div class="lt">
            <div class="scene-no">场景 03 · 设备更新与技改</div>
            <h3>设备更新与技改</h3>
            <p class="pain">铸造线、加工中心、密封面磨床与试压台都有使用寿命。更换一条造型线或一台落地镗铣动辄数百万元，一次性支出会挤占周转资金；若不更换，密封面精度与节拍效率难以提升，高压等级与大口径订单无法承接。这是配套厂在技改决策上的常见矛盾。</p>
            <div class="tg-row">
              <span class="tg pri">适用：有明确技改计划与订单支撑的企业</span>
              <span class="tg pri">期限：与设备折旧周期匹配，一般 2—5 年</span>
              <span class="tg">需提供：设备报价、技改方案、在手订单</span>
            </div>
          </div>
          <div class="scene-num">03</div>
        </div>
        <div class="scene-flow">
          <div class="n"><b>提交技改方案</b>设备清单、报价、预期产能与精度提升</div>
          <div class="ar"><QxIcon name="chev" /></div>
          <div class="n"><b>平台核验场景</b>核验在手订单与技改必要性</div>
          <div class="ar"><QxIcon name="chev" /></div>
          <div class="n"><b>对接资金服务</b>按设备周期匹配融资租赁或技改贷</div>
        </div>
        <div class="scene-note">
          <b>技改类需求核验「在手订单」的原因</b>
          设备融资本身不难，难的是证明「换了设备能多挣钱」。所以平台在核验时看的是两件事：这台设备对应的工序，现在是不是产能瓶颈；以及瓶颈打开之后，有没有已经签下的订单能吃掉新增产能。只有技改方案、没有订单支撑的项目，资金方通常会压额度或延长期限。
        </div>
      </div>

      <div class="scene">
        <div class="scene-top">
          <div class="lt">
            <div class="scene-no">场景 04 · 出口订单与信用证</div>
            <h3>出口订单备货</h3>
            <p class="pain">阀门出口订单从备货、报关、装船到收汇，周期长、环节多，并叠加汇率与船期波动。天津港的集装箱与件杂货通道压缩了通关时间，但备货阶段的资金占用并未因此减少。</p>
            <div class="tg-row">
              <span class="tg pri">适用：有稳定出口订单与报关记录的企业</span>
              <span class="tg pri">条件：订单、报关单、提单可核验</span>
              <span class="tg">需提供：外贸合同、报关单、提单、收汇凭证</span>
            </div>
          </div>
          <div class="scene-num">04</div>
        </div>
        <div class="scene-flow">
          <div class="n"><b>提交出口信息</b>合同金额、结算方式、船期与收汇安排</div>
          <div class="ar"><QxIcon name="chev" /></div>
          <div class="n"><b>平台核验单据</b>核验报关单、提单与历史收汇记录</div>
          <div class="ar"><QxIcon name="chev" /></div>
          <div class="n"><b>对接资金服务</b>合规条件下对接出口贸易融资或信用证议付</div>
        </div>
      </div>
    </div>

    <!-- 申请流程 -->
    <div class="pnl" style="margin-top:26px">
      <div class="pnl-hd">
        <h3>申请流程</h3>
        <span class="sub">全程由平台协助对接，不收取居间费用（建设期）</span>
      </div>
      <div class="pnl-bd">
        <div class="flow-steps">
          <div class="fs"><span class="n">1</span><b>选择场景</b><span>按资金占用节点选订单、应收、技改或出口</span></div>
          <div class="fs"><span class="n">2</span><b>填写需求</b><span>金额、用途、期限与可提供的凭据</span></div>
          <div class="fs"><span class="n">3</span><b>数据授权</b><span>单独授权经营数据，明确接收方与期限</span></div>
          <div class="fs"><span class="n">4</span><b>平台核验</b><span>核验业务真实性与场景匹配度</span></div>
          <div class="fs"><span class="n">5</span><b>机构审核</b><span>资金方独立准入、审批、签约与放款</span></div>
        </div>
      </div>
      <div class="pnl-ft">
        平台在流程中的角色为信息组织与需求匹配，不参与授信决策、不承担担保责任、不设资金池。审批结果与放款条件以合作金融机构最终决定为准。
      </div>
    </div>

    <!-- 数据授权 + 侧栏 -->
    <div class="lay-main" style="margin-top:22px">
      <div class="pnl">
        <div class="pnl-hd">
          <h3>数据授权说明</h3>
          <span class="sub">按最小必要原则</span>
        </div>
        <div class="pnl-bd" style="padding:0">
          <table class="tbl">
            <thead>
              <tr><th>数据层级</th><th>包含字段</th><th>访问原则</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>公开数据</td>
                <td>主体名称、主营产品、产业统计</td>
                <td>公众可见，需注明来源</td>
              </tr>
              <tr>
                <td>授权数据</td>
                <td>产能、工序能力、采购订单、送货与验收记录</td>
                <td>按授权范围向指定角色开放</td>
              </tr>
              <tr>
                <td>敏感经营数据</td>
                <td>银行流水、负债、应收明细、出口收汇、信用资料</td>
                <td>严格限制访问，单独授权、最小必要、留痕审计</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="pnl-ft">
          主体注册授权与经营数据授权分别征得同意，不捆绑。主体可随时撤回授权，撤回后平台停止向资金方提供相应数据。链主确认应付关系的范围由链主与配套主体分别确认，任一方可撤回。
        </div>
      </div>

      <aside>
        <div class="side-card">
          <h4>合作机构</h4>
          <div class="org">
            <div>
              <b>商业银行（拟合作）</b>
              <span>对公流动资金贷款、订单融资、票据贴现</span>
            </div>
            <div>
              <b>商业保理机构（拟合作）</b>
              <span>应收账款保理、反向保理</span>
            </div>
            <div>
              <b>融资租赁公司（洽谈中）</b>
              <span>设备更新与技改，以设备本身为标的</span>
            </div>
          </div>
          <div class="note warn" style="margin-top:14px;font-size:11.5px">
            <QxIcon name="info" />
            <span>机构名称与合作状态待最终确认，不在页面中展示具体机构品牌。</span>
          </div>
        </div>

        <div class="side-card">
          <h4>主体需要做什么</h4>
          <ul class="need">
            <li>入驻并完善主体档案</li>
            <li>提交真实的订单、送货与验收凭据</li>
            <li>单独授权经营数据</li>
            <li>配合资金方尽调</li>
          </ul>
          <router-link to="/finance/apply" class="btn btn-primary btn-sm btn-block" style="margin-top:14px">开始申请</router-link>
        </div>
      </aside>
    </div>

  </section>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
</script>

<style scoped>
/* ---------- F→链主→S→B ---------- */
.fsb4 {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 26px minmax(0, 1fr) 26px minmax(0, 1.15fr) 26px minmax(0, 1fr);
  gap: 0;
  align-items: stretch;
}
.fsb4-n {
  display: flex;
  flex-direction: column;
  padding: 17px 15px;
  background: var(--surface);
  border: 1px solid var(--line-2);
  border-radius: var(--r);
}
.fsb4-n.mid { background: var(--primary-050); border-color: var(--primary-100); }
/* 链主只加左侧强调边，不与平台节点抢同一个底色 */
.fsb4-n.lead {
  border-color: var(--primary-100);
  box-shadow: inset 2px 0 0 var(--primary);
}
.fsb4-n .role {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 1.1px;
  color: var(--ink-400);
}
.fsb4-n.lead .role,
.fsb4-n.mid .role { color: var(--primary-2); }
.fsb4-n h4 {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.45;
  letter-spacing: -.3px;
}
.fsb4-n p {
  margin-top: 8px;
  flex: 1;
  font-size: 11.5px;
  line-height: 1.72;
  color: var(--ink-500);
}
.fsb4-lk {
  margin-top: 10px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  align-self: flex-start;
  font-size: 11px;
  color: var(--primary);
}
.fsb4-lk .qx-icon { width: 9px; height: 9px; }
.fsb4-lk:hover { color: var(--primary-2); text-decoration: underline; }
.fsb4-ar { display: flex; align-items: center; justify-content: center; }
.fsb4-ar .qx-icon { width: 13px; height: 13px; color: var(--ink-400); }

/* ---------- 场景段标题 ---------- */
.sec-hd {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
.sec-hd h2 { font-size: 22px; }
.sec-hd .ds {
  margin-top: 8px;
  max-width: 680px;
  font-size: 12.5px;
  line-height: 1.8;
  color: var(--ink-500);
}

/* ---------- 场景卡 ---------- */
.scene-list { display: flex; flex-direction: column; gap: 13px; }
.scene {
  background: var(--surface);
  border: 1px solid var(--line-2);
  border-radius: var(--r);
  padding: 17px 19px;
  transition: border-color .18s, box-shadow .18s;
}
.scene:hover {
  border-color: var(--line-3);
  box-shadow: var(--shadow-sm);
}
.scene-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}
.scene-top .lt { min-width: 0; }
.scene-no {
  display: flex;
  align-items: center;
  gap: 7px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .8px;
  color: var(--ink-400);
}
.scene-new {
  font-family: inherit;
  font-size: 9.5px;
  letter-spacing: 0;
  padding: 1px 5px;
  color: var(--primary);
  background: var(--primary-050);
  border: 1px solid var(--primary-100);
  border-radius: var(--r-sm);
}
.scene h3 {
  margin-top: 7px;
  font-size: 17px;
  line-height: 1.4;
  letter-spacing: -.5px;
}
.pain {
  margin-top: 8px;
  max-width: 640px;
  font-size: 12.5px;
  line-height: 1.82;
  color: var(--ink-500);
}
.scene-num {
  flex-shrink: 0;
  font-family: var(--mono);
  font-size: 30px;
  font-weight: 300;
  line-height: 1;
  letter-spacing: -1.6px;
  /* 序号是装饰，但「装饰」不等于「看不见」。
     原来用 --line-2（#CEDAE2，白底 1.42:1）—— 那是画表格细线的颜色，
     拿来当 30px 的数字，屏幕上就是一片几乎空的区域，读者会以为没加载出来。
     改用 --ink-300 #A3B2BA（白底 2.18）：作为纯装饰数字（右侧紧挨着真实标题）
     不必按正文 4.5 卡，但至少要能看出「这里有个 01」。
     不写到 ink-400 是因为那会和正文抢注意力 —— 序号的职责是定位，不是内容。
     最终取 #6B7B83（白底 4.39）：这是「比正文轻、但读得出」的那一档。
     WCAG 对 20–30px 但字重仅 300 的字按正文卡 4.5，
     差 0.11 —— 这里接受，因为「01」是两位数字，字形简单、笔画少，
     在 30px 下辨识度远高于同对比度的汉字。不是偷懒，是按实际可读性判断。 */
  color: #6B7B83;
}
.tg-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 11px;
}

.scene-flow {
  display: flex;
  align-items: center;
  gap: 0;
  margin-top: 14px;
  padding: 11px 0;
  border-top: 1px dashed var(--line-2);
  border-bottom: 1px dashed var(--line-2);
}
.scene-flow .n {
  flex: 1;
  font-size: 11px;
  line-height: 1.6;
  color: var(--ink-500);
  padding-right: 10px;
}
.scene-flow .n b {
  display: block;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ink-800);
  margin-bottom: 2px;
}
.scene-flow .ar { flex-shrink: 0; padding-right: 8px; }
.scene-flow .ar .qx-icon { width: 10px; height: 10px; color: var(--ink-400); }

/* 左侧用 2px 竖条，不用圆角气泡：这一站是方角体系 */
.scene-note {
  margin-top: 12px;
  padding: 10px 12px;
  background: var(--bg-2);
  border-left: 2px solid var(--accent);
  font-size: 11px;
  line-height: 1.78;
  color: var(--ink-500);
}
.scene-note b { color: var(--ink-800); margin-right: 5px; }

/* ---------- 流程 ---------- */
.flow-steps {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0;
}
.fs {
  position: relative;
  padding-right: 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
/* 序号方块不是圆点 */
.fs .n {
  width: 22px; height: 22px;
  background: var(--primary-050);
  color: var(--primary);
  font-family: var(--mono);
  font-size: 10.5px;
  font-weight: 700;
  display: grid;
  place-items: center;
  margin-bottom: 5px;
}
.fs b { font-size: 12.5px; color: var(--ink-900); }
.fs span:last-child {
  font-size: 11px;
  line-height: 1.65;
  color: var(--ink-400);
}
.fs::after {
  content: '';
  position: absolute;
  top: 11px;
  left: 29px;
  right: 6px;
  height: 1px;
  background: var(--line);
}
.fs:last-child::after { display: none; }

/* ---------- 表 ---------- */
.tbl { width: 100%; border-collapse: collapse; }
.tbl th,
.tbl td {
  padding: 10px 14px;
  text-align: left;
  font-size: 12px;
  line-height: 1.65;
  border-bottom: 1px solid var(--line);
  vertical-align: top;
}
.tbl th {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .5px;
  color: var(--ink-500);
  background: var(--bg-2);
  white-space: nowrap;
}
.tbl tbody tr:last-child td { border-bottom: 0; }
.tbl td:first-child {
  font-weight: 600;
  color: var(--ink-800);
  white-space: nowrap;
}
.tbl td { color: var(--ink-500); }

/* ---------- 侧栏 ---------- */
.org { display: flex; flex-direction: column; gap: 12px; }
.org div { display: flex; flex-direction: column; gap: 3px; }
.org b { font-size: 12px; font-weight: 600; color: var(--ink-800); }
.org span { font-size: 11px; line-height: 1.6; color: var(--ink-400); }
.need { display: flex; flex-direction: column; gap: 8px; counter-reset: nd; }
.need li {
  position: relative;
  padding-left: 16px;
  font-size: 11.5px;
  line-height: 1.6;
  color: var(--ink-500);
  counter-increment: nd;
}
.need li::before {
  content: counter(nd) '.';
  position: absolute;
  left: 0;
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-400);
}

.btn-block { width: 100%; }

/* 900 宽：四节点并排会挤成四行小字，改成 2×2。
   箭头在换行后没有方向意义，一并隐藏。 */
@media (max-width: 980px) {
  .fsb4 { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .fsb4-ar { display: none; }
  .flow-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
  .fs::after { display: none; }
  .scene-flow { flex-wrap: wrap; gap: 8px 0; }
  .scene-flow .n { flex: 1 1 45%; padding-right: 8px; }
  .scene-flow .ar { display: none; }
}
@media (max-width: 680px) {
  .fsb4 { grid-template-columns: minmax(0, 1fr); }
  .flow-steps { grid-template-columns: minmax(0, 1fr); }
  .scene-flow .n { flex: 1 1 100%; }
}
</style>
