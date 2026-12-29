import{_ as v,z as x,o as y,p as s,A as _,d,w as k,c as l,a as e,t as r,F as h,s as q,i as w,e as B,T as C,B as D,j as g}from"./index-DTXTb-ax.js";import{_ as j}from"./QxIcon-9e_kye8D.js";const E=["aria-label"],M={class:"qxd-hd"},N={class:"qxd-bd"},Q={__name:"QxDocModal",props:{visible:{type:Boolean,default:!1},doc:{type:Object,default:()=>({title:"",body:""})}},emits:["close"],setup(t,{emit:m}){const c=t,u=m,b=g(()=>(c.doc.body||"").split(`
`).filter(o=>o.trim()));function i(){document.documentElement.style.overflow=""}x(()=>c.visible,o=>{document.documentElement.style.overflow=o?"hidden":""}),y(i);function a(){i(),u("close")}return(o,n)=>(s(),_(D,{to:"body"},[d(C,{name:"qxd"},{default:k(()=>[t.visible?(s(),l("div",{key:0,class:"qxd-mask",onClick:w(a,["self"])},[e("div",{class:"qxd-box",role:"dialog","aria-modal":"true","aria-label":t.doc.title},[e("div",M,[e("h3",null,r(t.doc.title),1),e("button",{class:"qxd-x","aria-label":"关闭",onClick:a},[d(j,{name:"close"})])]),e("div",N,[(s(!0),l(h,null,q(b.value,(p,f)=>(s(),l("p",{key:f},r(p),1))),128))]),e("div",{class:"qxd-ft"},[n[0]||(n[0]=e("span",{class:"qxd-note"},"条款内容以正式发布版本为准",-1)),e("button",{class:"btn btn-primary btn-sm",onClick:a},"我已阅读")])],8,E)])):B("",!0)]),_:1})]))}},V=v(Q,[["__scopeId","data-v-9c4fd719"]]),F={terms:{title:"平台服务协议",body:`一、平台性质
本平台是面向天津阀门产业集群的产业服务与配套对接平台，不从事阀门产品的自营贸易，不参与企业间定价与交付，不替代金融机构的授信决策。

二、账号与实名
发布阀门采购需求、供货能力，或提交融资需求，需完成企业主体实名核验并提供营业执照。账号仅限本主体使用，不得转让或出借。

三、信息发布
发布的品名、图号、材质、公称压力、密封面形式、试验标准、年用量与交期应真实、可核验。平台有权对明显失实的信息作下架处理，并记录处理原因。平台展示的报价区间为发布时点信息，不构成成交承诺。

四、平台责任边界
平台提供信息组织、供需匹配与过程记录服务。配套交易的验收、交付与融资的最终结果由交易双方与合作机构自主决定，平台不承担质量担保、货款垫付与赔付责任。

五、协议变更
协议条款调整时在平台公示，公示期满后继续使用即视为接受。`},privacy:{title:"隐私政策",body:`一、收集范围
仅收集提供服务所必需的信息：主体基础信息、联系人信息、配套需求或供货能力内容、平台操作记录。

二、使用目的
用于企业档案建档、配套撮合、融资需求转交与平台运行分析，不用于与上述目的无关的用途。

三、对外提供
主体信息仅在您授权的范围内向合作金融机构推送，不向无关第三方公开。法律法规另有要求的除外。

四、存储与保护
信息存储于境内服务器，按最小必要原则设定访问权限，操作留痕可追溯。

五、您的权利
您可查询、更正本主体信息，可撤回数据授权。撤回后平台停止后续推送，已完成的对接记录按合规要求留存。`},data:{title:"数据使用规则",body:`一、数据来源
平台数据来自企业自主填报、公开工商信息、政府与主管部门公开统计、权威媒体报道、以及经企业授权的经营数据。平台不采集与业务无关的个人信息。

二、可核验原则
主体上报数据需能与其他来源交叉核对。无法核验的数据在档案中标注为「待核验」，不作为对接依据。

三、统计口径
同一指标存在多个统计口径的（例如企业数量有「津南区阀门集群企业」与「小站镇阀门企业」两种说法，占有率有「全国中低压阀门」与「蝶阀单品」两种范围），平台只取一个口径并在页面注明，不把两个口径相加或混用。

四、授权使用
数据对外使用以主体逐项授权为前提。授权范围、接收方与期限在授权时明确，主体可随时调整。

五、不得用于授信决策替代
平台提供的是数据组织与初筛服务，金融机构的授信结论由其独立作出，平台不对结论背书。`},icp:{title:"备案信息",body:`平台名称：天津阀门产业集群数字服务平台
运营主体：天津阀门产业集群运营管理中心（筹）
服务范围：产业信息服务、阀门配套供需对接、企业档案、检测与出海信息、融资需求转交
联系地址：天津市津南区
联系邮箱：service@tj-valve.cn

说明：本平台处于建设阶段，相关备案与资质信息在正式上线前完成登记，并在备案公示页披露备案号与许可证信息。`}};export{F as D,V as Q};
