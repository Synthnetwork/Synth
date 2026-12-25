import{a as Io,b as Ro,c as Lo,d as Po}from"./c-SI3USR4X.js";import{a as fi}from"./c-3KVBQJV3.js";import{a as pi}from"./c-ZKKTEIKO.js";import{a as Ao,b as So,c as Eo,d as Mo,e as Fo,g as Ho,h as Go,i as Vo,j as jo}from"./c-KKPLH4FK.js";import{a as di}from"./c-747A5JTE.js";import{a as mi}from"./c-YMXVEIFD.js";import{a as li,b as ci,c as ui,d as ft}from"./c-Q4HPCZR4.js";import{C as ti,E as ri,G as ni,N as oi,S as ii,T as ai,a as Ko,e as Gr,f as Dt,h as qo,i as xt,k as Vr,n as $t,r as Zo,t as Jo,v as Qo,z as ei}from"./c-EPLIPIT5.js";import{a as nr}from"./c-WUMLNPWB.js";import{a as si}from"./c-QD5JF32L.js";import{J as Uo,O as zo,P as Bo,Q as Wo,R as Yo,S as Hr,T as Xo,b as g,k as ko,n as Et,o as Do,p as xo,u as Yr,v as $o,w as No,z as Oo}from"./c-ZKXNN4N2.js";import"./c-OZCT2YNN.js";import{a as Wr,b as h}from"./c-WYA3SCOG.js";import"./c-QPYGHW47.js";import"./c-E5OWIJWY.js";import{F as co,S as uo,T as mo,U as po,W as rr,X as fo,Xa as To,Z as ho,kb as wo,ma as Br,ob as Co,pa as go,qb as _o,ra as yo,sa as bo}from"./c-MOTSVLS2.js";import{a as Fr,b as zr}from"./c-2CTPSTU7.js";import"./c-6PQBVLMM.js";import"./c-53AXPONR.js";import"./c-OMOOIJYH.js";import{la as We,na as vo}from"./c-6VAVPCR6.js";import"./c-R3RNTFX6.js";import"./c-RF3DRF3O.js";import"./c-CRWM3P7L.js";import"./c-EUGSUQFV.js";import"./c-WM7IQ7DV.js";import"./c-2UI7D5S2.js";import"./c-2TJENGUN.js";import"./c-CNH33RY7.js";import"./c-XQLHJJO4.js";import"./c-U3KQ7LXG.js";import"./c-LXIBWS6U.js";import"./c-ALZEACAI.js";import"./c-4PZHZIAN.js";import{e as pt}from"./c-WVX3PNMJ.js";var i=pt(zr(),1),P=pt(Fr(),1);var Xr=pt(zr(),1);var G=pt(Fr(),1);var jr=(0,G.createContext)(null);jr.displayName="GroupContext";var Ks=G.Fragment;function qs(e){var t;let[r,o]=(0,G.useState)(null),[a,s]=Go(),[c,u]=Wo(),m=(0,G.useMemo)(()=>({switch:r,setSwitch:o}),[r,o]),b={},y=e,v=Yr();return G.default.createElement(u,{name:"Switch.Description",value:c},G.default.createElement(s,{name:"Switch.Label",value:a,props:{htmlFor:(t=m.switch)==null?void 0:t.id,onClick(N){r&&(Uo(N.currentTarget)&&N.preventDefault(),r.click(),r.focus({preventScroll:!0}))}}},G.default.createElement(jr.Provider,{value:m},v({ourProps:b,theirProps:y,slot:{},defaultTag:Ks,name:"Switch.Group"}))))}var Zs="button";function Js(e,t){var r;let o=(0,Oo.useId)(),a=Mo(),s=xo(),{id:c=a||`headlessui-switch-${o}`,disabled:u=s||!1,checked:m,defaultChecked:b,onChange:y,name:v,value:N,form:ee,autoFocus:k=!1,...O}=e,L=(0,G.useContext)(jr),[K,fe]=(0,G.useState)(null),re=(0,G.useRef)(null),ne=zo(re,t,L===null?null:L.setSwitch,fe),te=Ro(b),[be,ae]=Io(m,y,te??!1),le=ko(),[Ne,Ce]=(0,G.useState)(!1),Ve=Et(()=>{Ce(!0),ae?.(!be),le.nextFrame(()=>{Ce(!1)})}),_e=Et(_=>{if(Fo(_.currentTarget))return _.preventDefault();_.preventDefault(),Ve()}),vt=Et(_=>{_.key===Hr.Space?(_.preventDefault(),Ve()):_.key===Hr.Enter&&Lo(_.currentTarget)}),ce=Et(_=>_.preventDefault()),Ae=Ho(),Pe=Bo(),{isFocusVisible:ot,focusProps:Me}=Ao({autoFocus:k}),{isHovered:it,hoverProps:at}=So({isDisabled:u}),{pressed:Ie,pressProps:Tt}=Eo({disabled:u}),V=Do({checked:be,disabled:u,hover:it,focus:ot,active:Ie,autofocus:k,changing:Ne}),w=$o({id:c,ref:ne,role:"switch",type:jo(e,K),tabIndex:e.tabIndex===-1?0:(r=e.tabIndex)!=null?r:0,"aria-checked":be,"aria-labelledby":Ae,"aria-describedby":Pe,disabled:u||void 0,autoFocus:k,onClick:_e,onKeyUp:vt,onKeyPress:ce},Me,at,Tt),C=(0,G.useCallback)(()=>{if(te!==void 0)return ae?.(te)},[ae,te]),$=Yr();return G.default.createElement(G.default.Fragment,null,v!=null&&G.default.createElement(Po,{disabled:u,data:{[v]:N||"on"},overrides:{type:"checkbox",checked:be},form:ee,onReset:C}),$({ourProps:w,theirProps:O,slot:V,defaultTag:Zs,name:"Switch"}))}var Qs=No(Js),el=qs,tl=Vo,rl=Yo,hi=Object.assign(Qs,{Group:el,Label:tl,Description:rl});var gi=h.div`
  animation: ${mi} 2s linear infinite;
  border-radius: var(--privy-border-radius-sm);
  color: transparent;
`,yi=({checked:e,...t})=>(0,Xr.jsx)(ol,{checked:e,$checked:e,...t,children:(0,Xr.jsx)(il,{$checked:e})}),bi="2.75rem",Kr="1.125rem",qr="0.1875rem",nl=`calc(${bi} - ${Kr} - (2 * ${qr}))`,ol=h(hi)`
  appearance: none;
  flex-shrink: 0;
  box-sizing: border-box;
  position: relative;
  width: ${bi};
  height: ${"1.5rem"};
  padding: 0;
  border: none;
  border-radius: var(--privy-border-radius-full);
  cursor: pointer;

  /* Doubled specificity to outrank cssNormalize's scoped button reset */
  && {
    background: ${({$checked:e})=>e?"var(--privy-color-accent)":"var(--privy-color-icon-default-disabled)"};
  }
  transition: background 160ms ease;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:focus-visible {
    outline: 0.125rem solid var(--privy-color-accent);
    outline-offset: 0.125rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,il=h.span`
  position: absolute;
  top: ${qr};
  left: ${qr};
  width: ${Kr};
  height: ${Kr};
  border-radius: var(--privy-border-radius-full);
  /* stylelint-disable-next-line declaration-property-value-disallowed-list -- the knob is white in
     both color schemes so it reads against the accent track */
  background: #fff;
  transform: ${({$checked:e})=>e?`translateX(${nl})`:"translateX(0)"};
  transition: transform 160ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;var A=pt(zr(),1);var ir=pt(Fr(),1),we=To((()=>null)),D=(e,t)=>{let r=we.getState();r===null||r.controller.signal.aborted||t!=null&&r.flowId!==t||we.setState(e)},M=()=>{let e=we.getState();if(e===null)throw Error("No tMMF flow is open");return e};var I="\u2014",al=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}),Si=e=>al.format(e),sl=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),de=e=>sl.format(Number(e)),Qe=e=>{let t=Math.round(100*Number(e));return`${t<0?"-":""}${yo(t)}`},Um=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",minimumFractionDigits:0,maximumFractionDigits:2});var ki=e=>{let t=/^(.*?)([.,]\d{2}\D*)$/.exec(e);return t?[t[1]??e,t[2]??""]:[e,""]},ll=new Intl.DateTimeFormat("en-US",{month:"2-digit",day:"2-digit",year:"numeric",timeZone:"UTC"}),Ei=e=>{let t=Di(e);return t?ll.format(t):e},cl=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"}),en=e=>{let t=Di(e);return t?cl.format(t):e},Fm=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});var Di=e=>{let t=/^(\d{4})-(\d{2})-(\d{2})(T.*)?$/.exec(e);if(!t)return null;let[,r,o,a]=t,s=new Date(Date.UTC(Number(r),Number(o)-1,Number(a)));return s.getUTCDate()===Number(a)&&s.getUTCMonth()===Number(o)-1?s:null},ul=new Intl.NumberFormat("en-US",{style:"percent",minimumFractionDigits:2,maximumFractionDigits:2}),nn=e=>{let t=Number(e);return e.trim()!==""&&Number.isFinite(t)?ul.format(t):e},ar=e=>e?nn(e.value):null,xi=6,on=({side:e,fundDetails:t})=>{if(e==="sell")return null;let r=t?.minimum_order_usd;return r&&Pt.test(r)?r:null},$i=({amount:e,available:t,asset:r,minimum:o})=>dn(e)?o!==null&&j(e)<j(o)?`The minimum is ${o} ${r}.`:t.status==="ready"&&j(e)>j(t.value)?`You only have ${an(t.value)} ${r} available.`:void 0:void 0,an=e=>de(We(j(e)/10n**BigInt(16),2)),sn=({amount:e,available:t,minimum:r})=>dn(e)&&(r===null||j(e)>=j(r))&&t.status==="ready"&&j(e)<=j(t.value),ln=({side:e,orderType:t,amount:r,navUsd:o,terms:a})=>{if(!Ii(r))return"0";let s=Ni({orderType:t,navUsd:o,terms:a});if(s===null)return null;let c=j(r.replace(/\.$/,"")),u=10n**BigInt(18),m=a&&Pt.test(a.fee_bps)?j(a.fee_bps):0n,b=y=>y-tn(y,m);return e==="sell"?We(b(c*s/u),18):s===0n?null:We(b(c)*u/s,18)},cn=({side:e,orderType:t,amount:r,navUsd:o,terms:a})=>{if(!Ii(r))return"0";if(!a||!Pt.test(a.fee_bps))return null;let s=j(a.fee_bps),c=j(r.replace(/\.$/,""));if(e==="buy")return We(tn(c,s),18);let u=Ni({orderType:t,navUsd:o,terms:a});return u===null?null:We(tn(c*u/10n**BigInt(18),s),18)},Ni=({orderType:e,navUsd:t,terms:r})=>{let o=r?.rate??null,a=e==="secondary"?o??t:t??o;return a!==null&&Pt.test(a)?j(a):null},tn=(e,t)=>e*t/(dl*10n**BigInt(18)),un=({tradeTerms:e,side:t,orderType:r})=>e?.[r][t==="buy"?"deposit":"withdraw"]??null,dl=10000n,ml=({type:e,amount:t,navUsd:r,fee:o})=>{if(![t,r,o].every((u=>Pt.test(u))))return null;let a=j(r);if(a===0n)return null;let s=10n**BigInt(18),c=e==="tmmf_deposit"?(j(t)-j(o))*s/a:j(t)*a/s-j(o);return We(c>0n?c:0n,18)},Ii=e=>dn(e.replace(/\.$/,"")),Ri=(e,t)=>{let r=j(e)-j(t);return We(r>0n?r:0n,18)},Pt=/^\d+(\.\d+)?$/,dn=e=>/^\d+(\.\d+)?$/.test(e)&&j(e)>0n,j=e=>vo(e,18),Mt=(e,{navUsd:t=null}={})=>{let r=e.nav_usd??t,o=go(e);return{sent:e.steps?.find((s=>s.type!=="wisdomtree_settlement"))?.status==="confirmed"||o?.status==="pending"||o?.status==="confirmed",settled:o?.status==="confirmed",delivered:e.status==="succeeded",received:e.received?.amount??null,expectedDelivery:r?ml({type:e.type,amount:e.requested.amount,navUsd:r,fee:e.fee?.amount??"0"}):null}},Rt=class extends Error{constructor(t){super("TMMF_ORDER_FAILED"),this.name="TmmfOrderFailedError",this.order=t}},pl=e=>({step:"trade-amount",side:e,orderType:"primary",amount:""}),Ut=e=>{D({state:pl(e)}),mn(e)},Oi=e=>{let{state:t}=M();t.step==="trade-amount"&&D({state:{...t,orderType:e}})},mn=async e=>{let{api:t,controller:r,flowId:o}=M();D({trade:{available:{status:"loading"}}},o);let a=()=>{let s=we.getState();return s?.flowId===o&&sr(s.state)&&s.state.side===e};try{let s=await t.getAvailable(e,r.signal);a()&&D({trade:{available:{status:"ready",value:s}}},o)}catch(s){a()&&D({trade:{available:{status:"error",error:et(s)}}},o)}},Li=()=>{let{state:e}=M();e.step==="trade-amount"&&mn(e.side)},Pi=e=>{let{state:t}=M();t.step==="trade-amount"&&D({state:{...t,amount:e}})},Mi=()=>{let{state:e,trade:t,fundDetails:r}=M();if(e.step!=="trade-amount")return;let o=on({side:e.side,fundDetails:r});sn({amount:e.amount,available:t.available,minimum:o})&&D({state:{...e,step:"trade-confirm"}})},Ui=async()=>{let e,{state:t,api:r,flowId:o}=M();if(t.step!=="trade-confirm")return;let a={side:t.side,orderType:t.orderType,amount:t.amount};D({state:{...a,step:"trade-submitting"}},o);try{e=await r.placeOrder(a)}catch(s){return void(vi(o)&&D({state:{...a,step:"trade-error",error:et(s)}},o))}vi(o)&&(D({placedOrders:{...M().placedOrders,[a.side]:e},state:{...a,step:"trade-pending",order:e}},o),await fl(e,a.orderType))},fl=async(e,t)=>{let{api:r,controller:o,flowId:a}=M();await Br({operation:()=>r.getOrder(e.id,o.signal),until:s=>(gl(s,a),s.status!=="pending"||t==="primary"&&Mt(s).sent),interval:5e3,attempts:720,signal:o.signal})},Fi=()=>{let{state:e}=M();e.step==="trade-error"&&(D({state:{step:"trade-amount",side:e.side,orderType:e.orderType,amount:e.amount}}),mn(e.side))},zi=()=>{let{state:e}=M();if(!sr(e))return;let t=hl(e);t&&D({state:t})},hl=e=>e.step==="trade-confirm"?{...e,step:"trade-amount"}:null,sr=e=>e.step.startsWith("trade-"),gl=(e,t)=>{let r=we.getState();if(!r||r.flowId!==t)return;let o=yl(e);r.placedOrders[o]?.id===e.id&&D({placedOrders:{...r.placedOrders,[o]:e}},t);let{state:a}=r;if(a.step!=="trade-pending"||a.order.id!==e.id)return;let s={side:a.side,orderType:a.orderType,amount:a.amount};switch(e.status){case"pending":return void D({state:{...s,step:"trade-pending",order:e}},t);case"succeeded":return void D({state:{...s,step:"trade-success",order:e}},t);case"rejected":case"failed":return void D({state:{...s,step:"trade-error",error:new Rt(e)}},t);default:return void e.status}},vi=e=>{let t=we.getState();return t?.flowId===e&&!t.controller.signal.aborted&&t.state.step==="trade-submitting"},yl=e=>e.type==="tmmf_deposit"?"buy":"sell",et=e=>e instanceof Error?e:Error("tMMF request failed"),Bi=()=>{D({state:{step:"balance"}}),pn()},pn=async()=>{let{api:e,controller:t,flowId:r}=M();D({balance:{status:"loading"}},r);try{let o=await e.getPosition(t.signal);D({balance:{status:"ready",value:o}},r)}catch(o){D({balance:{status:"error",error:et(o)}},r)}},Wi=()=>{D({state:{step:"balance-dividends"}})},Ft=()=>{D({state:{step:"balance"}})},Yi=async e=>{D({state:{step:"order-status",order:e}},M().flowId),await bl(e)},bl=async(e,{fresh:t=!1}={})=>{let{api:r,controller:o,flowId:a}=M();await Br({operation:()=>r.getOrder(e.id,o.signal),until:s=>{let c=we.getState();return c?.flowId!==a||c.state.step!=="order-status"||c.state.order.id!==e.id||(D({state:{step:"order-status",order:s}},a),s.status!=="pending")},delay:t?5e3:void 0,interval:5e3,attempts:720,signal:o.signal})},vl={"data.first_name":{label:"first name",field:"firstName"},"data.last_name":{label:"last name",field:"lastName"},"data.email":{label:"email",field:"email"},"data.phone":{label:"phone number",field:"phoneNumber"},"data.date_of_birth":{label:"date of birth",field:"dateOfBirth"},"data.identifying_information":{label:"SSN",field:"idNumber"},"data.residential_address.street_line_1":{label:"street address",field:"streetLine1"},"data.residential_address.street_line_2":{label:"street address line 2",field:"streetLine2"},"data.residential_address.city":{label:"city",field:"city"},"data.residential_address.subdivision":{label:"state",field:"subdivision"},"data.residential_address.postal_code":{label:"postal code",field:"postalCode"},"data.residential_address.country":{label:"country",field:null},"data.source_of_funds":{label:"source of funds",field:"sourceOfFunds"}},Hi=e=>{let t=wl(e);if(!t)return null;let r=t.map((o=>vl[o]));return r.every((o=>o!==void 0))?r:null},Gi=e=>Hi(e)?.map((({label:t})=>t))??null,Vi=e=>{let t=e.length===1?"it":"them";return`WisdomTree could not verify your ${Cl(e)}. Check ${t} and try again.`},Tl=({label:e})=>`WisdomTree could not verify your ${e}.`,wl=e=>{let t=e.data,r=typeof t=="object"&&t!==null?t.rejected_fields:void 0;return Array.isArray(r)&&r.length>0&&r.every((o=>typeof o=="string"))?r:null},Cl=e=>e.length<=2?e.join(" and "):`${e.slice(0,-1).join(", ")}, and ${e.at(-1)}`,ji=[{value:"Savings",label:"Savings"},{value:"Employment or business income",label:"Employment or business income"},{value:"Inheritance",label:"Inheritance"},{value:"Investment",label:"Investment"}],_l=({email:e,phone:t}={})=>({firstName:"",lastName:"",dateOfBirth:"",email:e??"",...t?Sl(t):{phoneCountry:"US",phoneNumber:""},streetLine1:"",streetLine2:"",city:"",subdivision:"",postalCode:"",idNumber:"",sourceOfFunds:null}),Ot=e=>{switch(e){case"about-you":return["firstName","lastName","dateOfBirth"];case"contact":return["email","phoneNumber"];case"address":return["streetLine1","streetLine2","city","subdivision","postalCode"];case"identification":return["idNumber"];default:return[]}},Al=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9-]*\.)+[A-Z]{2,}$/i,Sl=e=>{let{countryCode:t,phone:r}=ho(e);return{phoneCountry:t,phoneNumber:rr(t).input(r.replace(/\D/g,""))}},kl=(e,t)=>{let r=e.trim();return mo(r.startsWith("+")?r:po(r,t))},Xi=e=>{let t=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(e);if(!t)return null;let[r,o,a]=[Number(t[1]),Number(t[2]),Number(t[3])],s=new Date(a,r-1,o);return s.getFullYear()===a&&s.getMonth()===r-1&&s.getDate()===o&&a>=1900?s:null},Ki=e=>{let t=e.replace(/\D/g,"").slice(0,8);return[t.slice(0,2),t.slice(2,4),t.slice(4,8)].filter(Boolean).join("/")},El=(e,t,r)=>new Date(e.getFullYear()+t,e.getMonth(),e.getDate())<=r,Dl=e=>[String(e.getFullYear()),String(e.getMonth()+1).padStart(2,"0"),String(e.getDate()).padStart(2,"0")].join("-"),Ye=["about-you","contact","address","identification"],qi=()=>{let{state:e}=M();e.step==="sign-up-intro"&&Zi({step:"sign-up-requirements"})},lr=()=>{let{state:e,kycDraft:t}=M();if(!ur(e))return;let r=xl(cr(e,t));r&&Zi(r)},cr=(e,t)=>e.step!=="sign-up-form"||t?e:{step:"sign-up-requirements"},xl=e=>{switch(e.step){case"sign-up-requirements":return{step:"sign-up-intro"};case"sign-up-form":{let t=Ye[Ye.indexOf(e.page)-1];return t?{...e,page:t,errors:{}}:{step:"sign-up-requirements"}}case"sign-up-source-of-funds":return{step:"sign-up-form",page:Ye[Ye.length-1],errors:{}};default:return null}},ur=e=>e.step.startsWith("sign-up-"),Zi=e=>D({state:e}),Ji=(e={})=>{let{state:t,kycDraft:r}=M();ur(t)&&cr(t,r).step==="sign-up-requirements"&&D({kycDraft:r??_l(e),state:{step:"sign-up-form",page:"about-you",errors:{}}})},fn=e=>{let{state:t,kycDraft:r}=M();if(!r)return;let o=t.step==="sign-up-form"?Object.fromEntries(Object.entries(t.errors).filter((([a])=>!(a in e)))):null;D({kycDraft:{...r,...e},...t.step==="sign-up-form"&&o?{state:{...t,errors:o}}:{}})},Qi=(e=new Date)=>{let{state:t,kycDraft:r}=M();if(t.step!=="sign-up-form"||!r)return;let o=(({page:s,draft:c,now:u})=>{let m={},b=(y,v)=>{String(c[y]).trim()===""&&(m[y]=v)};for(let y of Ot(s))switch(y){case"firstName":b(y,"Enter your first name.");break;case"lastName":b(y,"Enter your last name.");break;case"dateOfBirth":{let v=Xi(c.dateOfBirth);v?El(v,18,u)||(m[y]="You must be 18 or older."):m[y]="Enter your date of birth as MM/DD/YYYY.";break}case"email":Al.test(c.email.trim())||(m[y]="Enter a valid email address.");break;case"phoneNumber":uo(c.phoneNumber,c.phoneCountry)||(m[y]="Enter a valid phone number.");break;case"streetLine1":c.streetLine1.trim().length<4&&(m[y]="Enter your street address.");break;case"city":b(y,"Enter your city.");break;case"subdivision":b(y,"Choose your state or territory.");break;case"postalCode":b(y,"Enter your postal code.");break;case"idNumber":c.idNumber.length!==9&&(m[y]="Enter all 9 digits.")}return m})({page:t.page,draft:r,now:e});if(Object.keys(o).length>0)return void D({state:{...t,errors:o}});let a=Ye[Ye.indexOf(t.page)+1];D({state:a?{...t,page:a,errors:{}}:{step:"sign-up-source-of-funds",error:null}})},ea=e=>{let{state:t}=M();t.step==="sign-up-source-of-funds"&&(fn({sourceOfFunds:e}),D({state:{...t,error:null}}))},$l=()=>{let{state:e,kycDraft:t}=M();return e.step==="sign-up-source-of-funds"&&t?t.sourceOfFunds?(r=>{let o=Xi(r.dateOfBirth);if(!o||!r.sourceOfFunds)throw Error("The KYC draft is incomplete");let a=r.streetLine2.trim();return{first_name:r.firstName.trim(),last_name:r.lastName.trim(),email:r.email.trim(),phone:kl(r.phoneNumber,r.phoneCountry),date_of_birth:Dl(o),residential_address:{street_line_1:r.streetLine1.trim(),...a?{street_line_2:a}:{},city:r.city.trim(),subdivision:r.subdivision,postal_code:r.postalCode.trim(),country:"USA"},identifying_information:[{type:"ssn",issuing_country:"USA",number:r.idNumber}],source_of_funds:r.sourceOfFunds}})(t):(D({state:{...e,error:"Choose where your money comes from."}}),null):null},Nl=async()=>{let e,{kyc:t,flowId:r,target:o}=M();D({state:{step:"sign-up-loading"}},r);try{e=hn(await t.getStatus({environment:o.environment}))}catch(s){return void aa(r,"sign-up-loading",or(s))}if(!Lt(r,"sign-up-loading"))return;let a=gn(e);D(a?{state:a,signUpStatus:yn(e)}:{state:or(Error(`Unknown KYC status: ${String(e.status)}`))},r)},ta=(e=new Date)=>{let t=$l();t&&oa(t,e)},ra=()=>{let{state:e}=M();e.step==="sign-up-error"&&e.retry==="submit"&&D({state:Il(e.error)})},Il=e=>{let t=new Map;for(let a of Hi(e)??[])a.field&&t.set(a.field,Tl(a));let r=Ye.find((a=>Ot(a).some((s=>t.has(s)))));if(r){let a=Ot(r);return{step:"sign-up-form",page:r,errors:Object.fromEntries([...t].filter((([s])=>a.includes(s))))}}let o=t.get("sourceOfFunds");return o?{step:"sign-up-source-of-funds",error:o}:{step:"sign-up-form",page:Ye[0],errors:{}}},na=()=>{let{state:e}=M();if(e.step==="sign-up-error"){if(e.retry==="status")return void Nl();oa(e.data)}},oa=async(e,t=new Date)=>{let r,o,{kyc:a,flowId:s,target:c,controller:u}=M();D({state:{step:"sign-up-submitting"}},s);try{r=await Xo(a.submit({data:e,environment:c.environment}),9e4,u.signal)}catch(v){return void aa(s,"sign-up-submitting",{step:"sign-up-error",error:et(v),retry:"submit",data:e})}if(!Lt(s,"sign-up-submitting"))return;let m={...M().signUpProgress,documentsSubmittedAt:t};try{o=hn(r)}catch(v){return void D({signUpProgress:m,signUpStatus:"in_review",state:or(v)},s)}let b=o.status==="not_started"?{...o,status:"pending"}:o,y=gn(b);D({signUpProgress:m,signUpStatus:yn(b)??"in_review",state:y??or(Error(`Unknown KYC status: ${String(b.status)}`))},s)},ia=async e=>{let{kyc:t,flowId:r,target:o}=M();for(let a=0;a<180;a++){let s;if(await Rl(e),e.aborted||!Lt(r,"sign-up-in-review"))return;try{s=hn(await t.getStatus({environment:o.environment}))}catch(u){console.error("[tMMF] Unable to read the KYC status",u);continue}if(e.aborted||!Lt(r,"sign-up-in-review"))return;if(s.status==="pending"||s.status==="not_started")continue;let c=gn(s);if(c)return void D({state:c,signUpStatus:yn(s)},r)}},hn=e=>{if("kyc_statuses"in e){let t=e.kyc_statuses.find((r=>r.provider==="wisdomtree"));if(!t)throw Error("The KYC status response lists no WisdomTree status");return t}if(e.provider!==void 0&&e.provider!=="wisdomtree")throw Error(`The KYC status is ${e.provider}'s, not WisdomTree's`);return e},gn=({status:e,kyc:t})=>{switch(e){case"not_started":return{step:"sign-up-intro"};case"pending":return{step:"sign-up-in-review"};case"action_required":return{step:"sign-up-action-required"};case"approved":return{step:"sign-up-approved"};case"rejected":case"suspended":return{step:"sign-up-not-approved",reasons:t?.rejection_reasons??[]};default:return null}},yn=({status:e})=>{switch(e){case"not_started":default:return null;case"pending":return"in_review";case"action_required":return"action_required";case"approved":return"approved";case"rejected":case"suspended":return"rejected"}},or=e=>({step:"sign-up-error",error:et(e),retry:"status"}),Lt=(e,t)=>{let r=we.getState();return r?.flowId===e&&!r.controller.signal.aborted&&r.state.step===t},aa=(e,t,r)=>{Lt(e,t)&&D({state:r},e)},Rl=e=>new Promise((t=>{if(e.aborted)return t();let r=()=>{clearTimeout(o),t()},o=setTimeout((()=>{e.removeEventListener("abort",r),t()}),1e4);e.addEventListener("abort",r,{once:!0})})),sa="USDC",De="3:30 p.m.",la=`${De} ET`,ca=`Orders placed after ${De} ET fill the next business day.`,ua=`Waiting for ${De} ET`,Ol=e=>{if(e?.order_type==="secondary"){if(e.status==="pending")return"in about a minute";let r=ma(new Date(e.created_at));return r?en(r):I}let t=e?.expected_settlement_date??(e?.status==="pending"&&e.order_type==="primary"?da(new Date(e.created_at)):null);return t?`${en(t)} at ${De} ET`:I},Ll=e=>{if(!e)return null;let t=e.order_type==="secondary"?ma(new Date(e.created_at)):e.expected_settlement_date??(e.status==="pending"?da(new Date(e.created_at)):null);return t?en(t):null},da=e=>{let t=pa(e);if(!t)return null;let r=Date.UTC(Number(t.year),Number(t.month)-1,Number(t.day)),o=()=>[0,6].includes(new Date(r).getUTCDay()),a=60*Number(t.hour)+Number(t.minute);if(o()||a>=Pl)do r+=Ml;while(o());return new Date(r).toISOString().slice(0,10)},ma=e=>{let t=pa(e);return t?`${t.year}-${t.month}-${t.day}`:null},pa=e=>Number.isNaN(e.getTime())?null:Object.fromEntries(Ul.formatToParts(e).map((({type:t,value:r})=>[t,r]))),Pl=930,Ml=864e5,Ul=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),Fl=1e4,zl=e=>{let t=r=>r?.trim()&&Number.isFinite(Number(r))&&Number(r)>=0?nn(r):I;return`${t(e?.gross_expense_ratio)} gross / ${t(e?.expense_ratio)} net`},fa={title:"7-day yield",body:"The current yield reflects the current earnings of the Fund, while the total return reflects a specific past holding period. The 7-Day Yield is the average income return over the previous seven days, assuming the rate stays the same for one year. It is the Fund\u2019s total income net of expenses, divided by the total number of outstanding shares."},ha=(e,t)=>({title:"NAV per share",body:`${e} seeks to maintain a stable $1.00 net asset value per share, as of ${t?Ei(t):I}. You could lose money by investing in the fund.`}),bn=({side:e,orderType:t,fund:r,fundDetails:o=null,order:a=null})=>{let s=(({fundDetails:u,side:m})=>{let b=u?.trade_terms?.secondary[m==="buy"?"deposit":"withdraw"],y=Number(b?.fee_bps);return b?.fee_bps.trim()&&Number.isFinite(y)&&y>=0?{rate:nn(String(y/Fl)),isFree:y===0}:{rate:`${I}%`,isFree:!1}})({fundDetails:o,side:e}),c={fund:r,isPrimary:t==="primary",fillTime:Ol(a),fillDay:Ll(a),expenseRatios:zl(o),feeRate:s.rate,isInstantFree:s.isFree};switch(e){case"buy":return Bl(c);case"sell":return Xl(c);default:throw Error(`Unknown tMMF trade side: ${String(e)}`)}},ga=e=>e?` on ${e}`:"",ya=({feeRate:e,isInstantFree:t})=>t?"No fee":`${e} fee`,Bl=e=>({icon:Zo,sendAsset:sa,receiveAsset:e.fund,collapsibleDisclosures:!1,paidTo:{label:"Paid to WisdomTree",info:{title:"Paid to WisdomTree",body:"WisdomTree, the issuer of the fund, receives the payment for your trade."}},fee:null,amount:Wl(e),confirm:Yl(e),submitting:{title:"Submitting your purchase",subtitle:"Approve the transaction in your wallet if asked. Keep this window open."},pending:Hl(e),success:Gl(e),error:{notPlaced:{title:"Your purchase did not go through",subtitle:"Your USDC is still in your wallet. Try again, or contact support if this keeps happening."},failed:{title:"Your purchase did not complete",subtitle:"WisdomTree could not complete it after your USDC left your wallet. Check your wallet balance, and contact support if the USDC does not come back."}},info:Vl(e),status:jl(e)}),Wl=e=>({title:`Buy ${e.fund}`,subtitle:e.isPrimary?`Pay with USDC from your wallet. Orders fill at ${De} ET each business day.`:"Pay with USDC from your wallet. Instant purchases arrive in about a minute.",cta:"Review purchase",instantLabel:"Buy instantly",instantDescription:`${ya(e)} \xB7 Arrives in about a minute`}),Yl=({isPrimary:e,feeRate:t,isInstantFree:r})=>({title:"Confirm your purchase",subtitle:"Check the details before you buy.",sendLabel:"You pay",settles:e?la:"In about 1 minute",disclosure:e?ca:r?"Secondary market purchases have no fee.":`Secondary market purchases include a ${t} fee, taken from the amount you pay.`,cta:"Confirm purchase",showPaidTo:!e}),Hl=({fund:e,isPrimary:t,fillTime:r})=>({title:t?"Your purchase is scheduled":"Your purchase is in progress",subtitle:t?`${e} arrives ${r}. You can close this window.`:`${e} usually arrives in about a minute. You can close this window.`,sentTitle:"USDC sent",sentDescription:o=>`${o} USDC left your wallet.`,settleTitle:t?ua:"Trade confirming",settleDescription:t?`WisdomTree fills your order ${r}.`:`Buying ${e} on the secondary market.`,deliveredTitle:`${e} delivered`,deliveredDescription:o=>`${o??I} ${e} to your wallet.`}),Gl=({fund:e,fillDay:t})=>({title:"Purchase complete",subtitle:({received:r})=>`You bought ${r??I} ${e}${ga(t)}. It is now in your wallet.`,sentLabel:"You paid",receivedLabel:"You received",lastRow:"apy"}),Vl=({fund:e,isPrimary:t,expenseRatios:r,feeRate:o,isInstantFree:a})=>({send:s=>({title:"What you pay",body:`You pay ${s} USDC. ${t?"There is no transaction fee.":a?"Instant purchases have no fee.":`Instant purchases include a ${o} fee.`} The expense ratio is ${r} and is charged inside the fund, not at purchase.`}),nav:s=>ha(e,s),settles:t?{title:"When your order settles",body:`Orders received by WisdomTree Securities, Inc. before ${De} ET fill and settle the same day. Later orders fill the next business day.`}:{title:"When your trade settles",body:"Instant purchases settle on the secondary market in about a minute."},receive:{title:"Estimated amount",body:t?`This is an estimate. Your ${e} amount is set at ${De} ET, and delivered to your wallet when the order settles.`:"This is an estimate based on the current secondary market price. The final amount is confirmed when the trade settles, usually in about a minute."},apy:fa}),jl=({fund:e,isPrimary:t,fillTime:r})=>({title:t?"Purchase scheduled":"Purchase in progress",subtitle:o=>t?`You placed this order ${o}. ${e} arrives ${r}.`:`You placed this order ${o}. ${e} usually arrives in about a minute.`,banner:o=>t?`${o} ${e} arrives ${r}. Tap to check status.`:`${o} ${e} usually arrives in about a minute. Tap to check status.`}),Xl=e=>({icon:Ko,sendAsset:e.fund,receiveAsset:sa,collapsibleDisclosures:!0,paidTo:{label:"Paid by WisdomTree",info:{title:"Paid by WisdomTree",body:"WisdomTree, the issuer of the fund, buys back your shares and pays you for them."}},amount:Kl(e),fee:ql(e),confirm:Zl(e),submitting:{title:"Submitting your sale",subtitle:"Approve the transaction in your wallet if asked. Keep this window open."},pending:Jl(e),success:Ql(e),error:ec(e),info:tc(e),status:rc(e)}),Kl=e=>({title:`Sell ${e.fund}`,subtitle:e.isPrimary?`Get USDC back in your wallet. WisdomTree redeems shares at ${De} ET each business day.`:"Get USDC back in your wallet. Instant sales arrive in about a minute.",cta:"Review sale",instantLabel:"Sell instantly",instantDescription:`${ya(e)} \xB7 Arrives in about a minute`}),ql=({isPrimary:e,expenseRatios:t,feeRate:r,isInstantFree:o})=>e?{label:"Redemption fee",value:"No fee",positive:!0,info:{title:"Redemption fee",body:`There is no fee to sell. The expense ratio is ${t}.`}}:o?{label:"Sell fee",value:"No fee",positive:!0,info:{title:"Sell fee",body:"Instant sales have no fee."}}:{label:`Sell fee (${r})`,value:null,positive:!1,info:{title:"Sell fee",body:`Instant sales include a ${r} fee.`}},Zl=({isPrimary:e,feeRate:t,isInstantFree:r})=>({title:"Confirm your sale",subtitle:"Check the details before you sell.",sendLabel:"You sell",settles:e?la:"In about 1 minute",disclosure:e?ca:r?"Secondary market sales have no fee.":`Secondary market sales include a ${t} fee, taken from the USDC you receive.`,cta:"Confirm sale",showPaidTo:!e}),Jl=({fund:e,isPrimary:t,fillTime:r})=>({title:t?"Your sale is scheduled":"Your sale is in progress",subtitle:t?`USDC arrives ${r}. You can close this window.`:"USDC usually arrives in about a minute. You can close this window.",sentTitle:`${e} sent`,sentDescription:o=>`${o} ${e} left your wallet.`,settleTitle:t?ua:"Trade confirming",settleDescription:t?`WisdomTree redeems your ${e} ${r}.`:`Selling ${e} on the secondary market.`,deliveredTitle:"USDC delivered",deliveredDescription:o=>`${o??I} USDC to your wallet.`}),Ql=({fund:e,fillDay:t})=>({title:"Sale complete",subtitle:({sent:r})=>`You sold ${r} ${e}${ga(t)}. Your USDC is now in your wallet.`,sentLabel:"You sold",receivedLabel:"You received",lastRow:"remaining-balance"}),ec=({fund:e})=>({notPlaced:{title:"Your sale did not go through",subtitle:`Your ${e} is still in your wallet. Try again, or contact support if this keeps happening.`},failed:{title:"Your sale did not complete",subtitle:`WisdomTree could not complete it after your ${e} left your wallet. Check your wallet balance, and contact support if the ${e} does not come back.`}}),tc=({fund:e,isPrimary:t})=>({send:null,nav:r=>ha(e,r),settles:t?{title:"When your sale settles",body:`Sell orders received by WisdomTree Securities, Inc. before ${De} ET are redeemed and settle the same day. Later orders are redeemed the next business day.`}:{title:"When your trade settles",body:"Instant sales settle on the secondary market in about a minute."},receive:{title:"Estimated amount",body:t?`This is an estimate. You receive USDC at ${De} ET. ${e} redemptions settle the same day.`:"This is an estimate based on the current secondary market price. Your USDC arrives when the trade settles, usually in about a minute."},apy:fa}),rc=({isPrimary:e,fillTime:t})=>({title:e?"Sale scheduled":"Sale in progress",subtitle:r=>e?`You placed this order ${r}. USDC arrives ${t}.`:`You placed this order ${r}. USDC usually arrives in about a minute.`,banner:r=>e?`${r} USDC arrives ${t}. Tap to check status.`:`${r} USDC usually arrives in about a minute. Tap to check status.`}),ba=e=>e?Ei(e):I,vn=(e,t)=>`${e?Qe(e):I} NAV per share as of ${ba(t)}`,dr=e=>`${ar(e)??I} as of ${ba(e?.date??null)}`,mr=e=>{if(!e)return I;let t=e.replaceAll("_"," ");return t.charAt(0).toUpperCase()+t.slice(1)},Tn=(e,t)=>bn({side:e.type==="tmmf_deposit"?"buy":"sell",orderType:e.order_type,fund:t,order:e}),va=(e,t,r=null)=>{let o=e.reduce(((m,b)=>m&&Date.parse(m.created_at)>=Date.parse(b.created_at)?m:b),null);if(!o)return null;let a=Tn(o,t),{received:s,expectedDelivery:c}=Mt(o,{navUsd:r}),u=s??c;return{title:a.status.title,description:a.status.banner(u?de(u):I),order:o}},pr=()=>(0,A.jsx)(nr,{size:"9.75rem"}),Ta=({title:e,description:t,tone:r="info",onClick:o})=>{let a=(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(oc,{children:e}),(0,A.jsx)(ic,{children:t})]});return(0,A.jsx)(nc,o?{as:"button",type:"button",$tone:r,onClick:o,children:a}:{$tone:r,children:a})},Zr={info:{background:"--privy-color-info-bg",hover:"--privy-color-info-bg-hover",border:"--privy-color-border-focus"},success:{background:"--privy-color-success-bg",hover:"--privy-color-success-bg",border:"--privy-color-border-success"},warning:{background:"--privy-color-warn-bg",hover:"--privy-color-warn-bg",border:"--privy-color-border-warning"},error:{background:"--privy-color-error-bg",hover:"--privy-color-error-bg-hover",border:"--privy-color-border-error"}},nc=h.div`
  && {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 1rem;
    border: 1px solid ${({$tone:e})=>g(Zr[e].border)};
    border-radius: 0.25rem;
    background: ${({$tone:e})=>g(Zr[e].background)};
    color: ${g("--privy-color-foreground")};
    font: inherit;
    text-align: left;
  }

  &&:is(button) {
    cursor: pointer;
  }

  &&:is(button):hover {
    background: ${({$tone:e})=>g(Zr[e].hover)};
  }

  &&:is(button):focus-visible {
    box-shadow: ${g("--privy-shadow-focus-ring")};
  }
`,oc=h.span`
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
`,ic=h.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
`,tt=h.dl`
  && {
    display: flex;
    flex-direction: column;
    width: 100%;
    margin: 0;
    border: 1px solid ${g("--privy-color-border-default")};
    border-radius: ${g("--privy-border-radius-md")};
    background: ${g("--privy-color-background")};
    overflow: hidden;
  }
`,J=({label:e,value:t,tone:r="default",onInfo:o,infoLabel:a})=>(0,A.jsxs)(ac,{children:[(0,A.jsxs)(sc,{children:[e,o?(0,A.jsx)(cc,{type:"button","aria-label":a??(typeof e=="string"?`About ${e}`:"More information"),onClick:o,children:(0,A.jsx)(xt,{size:16,strokeWidth:1.5,absoluteStrokeWidth:!0,"aria-hidden":"true"})}):null]}),(0,A.jsx)(lc,{$tone:r,children:t})]}),ac=h.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 3.5rem;
  padding: 0 1rem;

  /* The divider is inset by the row padding, so it is drawn instead of using a border. */
  &::after {
    content: '';
    position: absolute;
    right: 1rem;
    bottom: 0;
    left: 1rem;
    border-bottom: 1px solid ${g("--privy-color-border-default")};
  }

  &:last-child::after {
    display: none;
  }
`,sc=h.dt`
  && {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    margin: 0;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${g("--privy-color-foreground-2")};
    text-align: left;
  }
`,lc=h.dd`
  && {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.375rem;
    color: ${({$tone:e})=>g(e==="positive"?"--privy-color-icon-success":"--privy-color-foreground")};
    text-align: right;
  }
`,cc=h.button`
  && {
    display: flex;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${g("--privy-border-radius-full")};
    background: none;
    color: ${g("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:hover {
    color: ${g("--privy-color-icon-muted-hover")};
  }

  &&:focus-visible {
    box-shadow: ${g("--privy-shadow-focus-ring")};
  }
`,Jr="https://www.wisdomtreeconnect.com/digital-funds/money-market/wtgxx",Ti="https://www.wisdomtreeconnect.com/prospectus-regulatory-reports",Nt={prospectus:{label:"Prospectus (WTGXX)",url:Ti},lossNoticeProspectus:{label:"WisdomTree prospectus",url:Ti},fundDetails:{label:"Fund details and performance (WTGXX)",url:Jr},definitions:{label:"Definitions",url:Jr},riskInformation:{label:"Risk information",url:Jr},brokerCheck:{label:"BrokerCheck: WisdomTree Securities, Inc.",url:"https://brokercheck.finra.org/firm/summary/317624"},generalDisclosures:{label:"WisdomTree general disclosures",url:null}},rn="Yield, NAV and price information is provided by our integration partners, and may be lower or higher than quoted and may also be out of date.",wa="Performance data shown represents past performance and is no guarantee of future results. Please see the individual performance disclaimers for each product.",Ca="You could lose money by investing in WTGXX, including possible loss of principal. A money market fund seeks to preserve the value of your investment at $1.00 per share but cannot guarantee it will do so; other funds have a net asset value (NAV) that floats and will rise and fall with market conditions. An investment in a Fund is not a bank account and is not insured or guaranteed by the Federal Deposit Insurance Corporation or any other government agency. A Fund\u2019s adviser is not required to reimburse the Fund for losses, and you should not expect that the adviser will provide financial support to a Fund at any time, including during periods of market stress.",_a="WisdomTree Digital Funds are distributed by WisdomTree Securities, Inc., Member FINRA. WisdomTree is not affiliated with any other named entities.",uc=["fundDetails","definitions","riskInformation","brokerCheck"],fr=({confirmButtonLabel:e,collapsible:t=!1})=>(0,A.jsxs)(dc,{children:[(0,A.jsx)(wi,{title:"Important information",collapsible:t,preview:rn,footer:(0,A.jsx)(It,{link:Nt.prospectus,$size:"md"}),children:(0,A.jsxs)(hc,{children:[(0,A.jsx)(Te,{children:rn}),(0,A.jsx)(Te,{children:wa}),(0,A.jsx)(Te,{$weight:600,children:(0,A.jsx)(It,{link:Nt.lossNoticeProspectus,$size:"inherit"})}),(0,A.jsx)(Te,{$weight:700,children:Ca}),(0,A.jsx)(Te,{children:_a})]})}),(0,A.jsx)(wi,{title:"Additional disclosures",collapsible:t,children:(0,A.jsx)(vc,{children:uc.map((r=>(0,A.jsx)("li",{children:(0,A.jsx)(It,{link:Nt[r],$size:"sm"})},r)))})}),(0,A.jsx)(Te,{$weight:600,$tone:"default",children:"NOT FDIC INSURED | NO BANK GUARANTEE | MAY LOSE VALUE"}),e?(0,A.jsxs)(Te,{children:["By tapping the \u201C",e,"\u201D button below, I acknowledge that I have carefully reviewed the terms and agree to each of the agreements listed above in connection with my Fund transactions."]}):null]}),hr=({variant:e="card"})=>(0,A.jsxs)(Tc,{$variant:e,children:[(0,A.jsx)(Te,{children:rn}),(0,A.jsx)(Te,{children:wa}),(0,A.jsx)(Ai,{$size:"md",children:"Important information"}),(0,A.jsx)(Ai,{$size:"sm",children:(0,A.jsx)(It,{link:Nt.lossNoticeProspectus,$size:"inherit"})}),(0,A.jsx)(Te,{$weight:700,children:Ca}),(0,A.jsx)(Te,{children:_a}),(0,A.jsx)(It,{link:Nt.generalDisclosures,$size:"md"})]}),wi=({title:e,collapsible:t,preview:r,footer:o,children:a})=>{let[s,c]=(0,ir.useState)(!0),u=(0,ir.useId)(),m=!t||s,b=()=>c((y=>!y));return(0,A.jsxs)(mc,{children:[t?(0,A.jsxs)(fc,{type:"button","aria-expanded":s,"aria-controls":u,onClick:b,children:[(0,A.jsx)(Ci,{children:e}),(0,A.jsx)(s?qo:Dt,{size:16,strokeWidth:2,absoluteStrokeWidth:!0,"aria-hidden":"true"})]}):(0,A.jsx)(Ci,{children:e}),(0,A.jsx)(pc,{id:u,children:m?a:r?(0,A.jsxs)(gc,{children:[(0,A.jsx)(yc,{children:r}),(0,A.jsx)(bc,{type:"button",tabIndex:-1,"aria-hidden":"true",onClick:b,children:"read more"})]}):null}),o]})},Qr={sm:{fontSize:"0.75rem",fontWeight:400,lineHeight:"1.125rem"},md:{fontSize:"0.875rem",fontWeight:500,lineHeight:"1.375rem"},inherit:{fontSize:"inherit",fontWeight:"inherit",lineHeight:"inherit"}},It=({link:e,$size:t})=>e.url?(0,A.jsx)(_i,{$size:t,href:e.url,target:"_blank",rel:"noopener noreferrer",children:e.label}):(0,A.jsx)(_i,{as:"span",$size:t,children:e.label}),dc=h.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  text-align: left;
`,mc=h.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  width: 100%;
`,pc=h.div`
  width: 100%;
  min-width: 0;
`,Ci=h.span`
  flex: 1;
  min-width: 0;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
  color: ${g("--privy-color-foreground")};
  text-align: left;
`,fc=h.button`
  && {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${g("--privy-border-radius-xs")};
    background: none;
    color: ${g("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:focus-visible {
    box-shadow: ${g("--privy-shadow-focus-ring")};
  }
`,hc=h.div`
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
`,Te=h.p`
  && {
    margin: 0;
    font-size: 0.75rem;
    font-weight: ${({$weight:e=400})=>e};
    line-height: 1.125rem;
    color: ${({$tone:e="muted"})=>g(e==="default"?"--privy-color-foreground":"--privy-color-foreground-2")};
    text-align: left;
  }
`,gc=h.div`
  display: flex;
  align-items: center;
  gap: 0.125rem;
  width: 100%;
`,yc=h.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 0.75rem;
  line-height: 1.125rem;
  color: ${g("--privy-color-foreground-2")};
  white-space: nowrap;
  text-overflow: ellipsis;
`,bc=h.button`
  && {
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.125rem;
    color: ${g("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,vc=h.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
`,_i=h.a`
  && {
    font-size: ${({$size:e})=>Qr[e].fontSize};
    font-weight: ${({$size:e})=>Qr[e].fontWeight};
    line-height: ${({$size:e})=>Qr[e].lineHeight};
    color: ${g("--privy-color-foreground-interactive")};
    text-align: left;
    text-decoration: none;
  }

  &&[href]:hover {
    text-decoration: underline;
  }
`,Tc=h.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  box-sizing: border-box;
  width: 100%;
  padding: ${({$variant:e})=>e==="card"?"1rem":"0"};
  border-radius: ${g("--privy-border-radius-md")};
  background: ${({$variant:e})=>e==="card"?g("--privy-color-background-hover"):"none"};
  text-align: left;
`,Ai=h.p`
  && {
    margin: 0;
    font-size: ${({$size:e})=>e==="md"?"0.8125rem":"0.75rem"};
    font-weight: 600;
    line-height: 1.25rem;
    color: ${g("--privy-color-foreground")};
  }
`,gr=()=>{window.location.assign("mailto:connectsupport@wisdomtree.com")};function wc(e,t){this.v=e,this.k=t}function Aa(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,o=Array(t);r<t;r++)o[r]=e[r];return o}function Cc(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(Array.isArray(e)&&(r==null||r===(typeof Symbol<"u"&&[][Symbol.iterator])||r===[]["@@iterator"]))return e;if(r!=null){var o,a,s,c,u=[],m=!0,b=!1;try{if(s=(r=r.call(e)).next,t===0){if(Object(r)!==r)return;m=!1}else for(;!(m=(o=s.call(r)).done)&&(u.push(o.value),u.length!==t);m=!0);}catch(y){b=!0,a=y}finally{try{if(!m&&(c=r.return)!=null&&(c=c.call(r),Object(c)!==c))return}finally{if(b)throw a}}return u}}function _c(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ac(e,t){return Cc(e,t)||Sc(e,t)||_c()}function Sc(e,t){if(e){if(typeof e=="string")return Aa(e,t);var r={}.toString.call(e).slice(8,-1);return r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set"?Array.from(e):r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?Aa(e,t):void 0}}function yr(e){var t,r;function o(s,c){try{var u=e[s](c),m=u.value,b=m instanceof wc;Promise.resolve(b?m.v:m).then(function(y){if(b){var v=s==="return"&&m.k?s:"next";if(!m.k||y.done)return o(v,y);y=e[v](y).value}a(!!u.done,y)},function(y){o("throw",y)})}catch(y){a(2,y)}}function a(s,c){s===2?t.reject(c):t.resolve({value:c,done:s}),(t=t.next)?o(t.key,t.arg):r=null}this._invoke=function(s,c){return new Promise(function(u,m){var b={key:s,arg:c,resolve:u,reject:m,next:null};r?r=r.next=b:(t=r=b,o(s,c))})},typeof e.return!="function"&&(this.return=void 0)}yr.prototype[typeof Symbol=="function"&&Symbol.asyncIterator||"@@asyncIterator"]=function(){return this},yr.prototype.next=function(e){return this._invoke("next",e)},yr.prototype.throw=function(e){return this._invoke("throw",e)},yr.prototype.return=function(e){return this._invoke("return",e)};var kc=Object.entries,Ec=Object.keys,Dc=Object.setPrototypeOf,Fa=Object.getPrototypeOf,za=Object.getOwnPropertyDescriptor,ie=Object.freeze,X=Object.seal,rt=Object.create,Ba=Reflect.apply,xc=Reflect.construct,F={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},oe=z(Array.prototype.forEach),$c=z(Array.prototype.lastIndexOf),Sa=z(Array.prototype.pop),nt=z(Array.prototype.push),Dn=z(Array.prototype.slice),Nc=z(Array.prototype.splice),yt=Array.isArray,vr=xn(Set),Tr=z(Set.prototype.add),gt=z(Set.prototype.has),Ic=z(Set.prototype.delete),Rc=xn(Map),ka=z(Map.prototype.get),Ea=z(Map.prototype.set),ge=z(String.prototype.toLowerCase),wn=z(String.prototype.toString),Oc=z(String.prototype.match),ht=z(String.prototype.replace),me=z(String.prototype.indexOf),Lc=z(String.prototype.trim),Pc=z(Number.prototype.toString),Mc=z(Boolean.prototype.toString),Da=typeof BigInt>"u"?null:z(BigInt.prototype.toString),xa=typeof Symbol>"u"?null:z(Symbol.prototype.toString),pe=z(Object.prototype.hasOwnProperty),zt=z(Object.prototype.toString),Uc=RegExp.prototype.test,Q=function(t,r){return t instanceof RegExp&&(t.lastIndex=0),Ba(Uc,t,[r])},xe=xn(TypeError);function z(e){return function(t){for(var r=arguments.length,o=new Array(r>1?r-1:0),a=1;a<r;a++)o[a-1]=arguments[a];return Ba(e,t,o)}}function xn(e){return function(){for(var t=arguments.length,r=new Array(t),o=0;o<t;o++)r[o]=arguments[o];return xc(e,r)}}function R(e,t){let r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ge;if(Dc(e,null),!yt(t))return e;let o=t.length;for(;o--;){let a=t[o];e[typeof a=="string"?r(a):a]=!0}return e}function Fc(e){let t=[];for(let r=0;r<e.length;r++)t[r]=pe(e,r)?e[r]:null;return t}function wr(e){let t=rt(null);for(let o of kc(e)){var r=Ac(o,2);let a=r[0],s=r[1];yt(s)?t[a]=Fc(s):s&&typeof s=="object"&&s.constructor===Object?t[a]=wr(s):t[a]=s}return t}function Bt(e){let t=rt(null),r=Ec(e),o=r.length;for(;o--;)t[r[o]]=e[r[o]];return t}function zc(e){switch(typeof e){case"string":return e;case"number":return Pc(e);case"boolean":return Mc(e);case"bigint":return Da?Da(e):"0";case"symbol":return xa?xa(e):"Symbol()";case"undefined":return zt(e);case"function":case"object":{if(e===null)return zt(e);let t=e,r=ye(t,"toString");if(typeof r=="function"){let o=r(t);return typeof o=="string"?o:zt(o)}return zt(e)}default:return zt(e)}}function ye(e,t){for(;e!==null;){let o=za(e,t);if(o){if(o.get)return z(o.get);if(typeof o.value=="function")return z(o.value)}e=Fa(e)}function r(){return null}return r}function Bc(e,t){for(;e!==null;){let r=za(e,t);if(r)return r.get?z(r.get):null;e=Fa(e)}return null}function Wc(e){if(!e)return!1;try{return Q(e,""),!0}catch{return!1}}var $a=ie(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Cn=ie(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),_n=ie(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),Yc=ie(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),An=ie(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),Hc=ie(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","none"]),Na=ie(["#text"]),Ia=ie(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Sn=ie(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Ra=ie(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),br=ie(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Gc=X(/{{[\w\W]*|^[\w\W]*}}/g),Vc=X(/<%[\w\W]*|^[\w\W]*%>/g),jc=X(/\${[\w\W]*/g),Oa=X(/{{|}}|\${|<%|%>/),Xc=X(/[{}%$<]+$/g),Kc=X(/[^\t\n\f\r ]/),La=X(/\u0000/g),qc=X(/^data-[\-\w.\u00B7-\uFFFF]+$/),Zc=X(/^aria-[\-\w]+$/),Pa=X(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Jc=X(/^(?:\w+script|data):/i),Qc=X(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),eu=X(/^html$/i),tu=X(/^[a-z][.\w]*(-[.\w]+)+$/i),kn=X(/<[/\w!]/g),ru=X(/<[/\w]/g),nu=X(/<[/\w]|^-?>|--!?>|<!-$/g),ou=X(/<\/no(script|embed|frames)/i),Ma=X(/\/>/i),iu=X(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),au=X(/^[\r\n\t ]+/);function su(e){let t=e.getAttributes,r=e.getChildNodes,o=e.getParentNode,a=e.getShadowRoot,s=e.removeChild,c=e.MutationObserver,u=e.readNodeType,m=e.readNodeName,b=e.isDocumentFragment,y=e.stripAttributeNode,v=e.isPatchLinkageAttribute,N=e.transformCase,ee=e.isAllowedAttribute,k=e.isSafeForXml,O=e.getRemoved,L=e.createNodeIterator,K=e.sanitizeNode,fe=e.runShadowNodeHooks,re=null,ne=null,te=function(){return{visitedNodes:re,returnCounts:ne}},be=function(){re=vr(),ne=Rc()},ae=function(w){re=w.visitedNodes,ne=w.returnCounts},le=function(w,C){let $=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,_=[w];for(;_.length>0;){let se=_.pop();if(C(se)===!1)continue;if($&&u(se)===F.element){let Se=a(se);b(Se)&&_.push(Se)}let q=r(se);if(q)for(let Se=q.length-1;Se>=0;--Se)_.push(q[Se])}},Ne=function(w,C){let $=t(w);if($)for(let _=$.length-1;_>=0;--_){let se=$[_],q=se&&se.name;typeof q=="string"&&!(C&&ee(q))&&y(w,se,q)}},Ce=function(w){le(w,C=>{u(C)===F.element&&Ne(C,!0)})},Ve=function(w){Ce(w);let C=r(w);C&&oe(Dn(C),$=>{try{s(w,$)}catch{}}),u(w)===F.element&&Ne(w,!1)},_e=function(w){let C=[];return le(w,$=>{C.push($)},!0),C},vt=function(w){let C=null;return c&&oe(w,$=>{u($)===F.element&&N(m($))==="selectedcontent"&&(C=C||new c(()=>{}),C.observe($,{childList:!0}))}),C},ce=function(w){oe(w.takeRecords(),C=>{oe(C.addedNodes,Ce),oe(C.removedNodes,Ce)}),w.disconnect()},Ae=function(w,C){let $=vr();oe(_e(w),_=>{u(_)===F.element&&Tr($,_)}),oe(C,_=>{u(_)===F.element&&!gt($,_)&&Ne(_,!0)})},Pe=function(w,C){let $=!1;return oe(O(),_=>{_.element&&($=$||_.element===w,Ce(_.element))}),Ae(w,C),$},ot=function(w,C){Ve(w),Pe(w,C)},Me=8,it="the tree kept changing during in-place sanitization; refusing to return it",at=function(w){if(!re)return;Tr(re,w);let C=ka(ne,w);if(C!==void 0){if(C>=Me)throw xe(it);Ea(ne,w,C+1)}},Ie=function(w){re&&(Ic(re,w),ka(ne,w)===void 0&&Ea(ne,w,0))},Tt=function(w,C,$,_){let se=L(w),q;for(;q=se.nextNode();)!gt(_,q)||gt(re,q)||(C&&fe(q),K(q,$))};return{saveTracking:te,startTracking:be,restoreTracking:ae,markVisited:at,unmarkVisited:Ie,neutralizeSubtree:Ce,neutralizePatchLinkage:function(w){k()&&le(w,C=>{let $=u(C);if($===F.processingInstruction||$===F.comment&&Q(ru,C.data)){let _=C===w?null:o(C);return _&&(nt(O(),{element:C}),s(_,C)),!1}if($===F.element){let _=C,se=N(m(C));try{_.hasAttribute&&_.hasAttribute("patchsrc")&&_.removeAttribute("patchsrc"),_.hasAttribute&&_.hasAttribute("for")&&v("for",se)&&_.removeAttribute("for")}catch{}}return!0})},collectLiveNodes:_e,observeMirrorTargets:vt,neutralizeMirrorCopies:ce,sanitizeUnvisitedNodes:function(w,C){let $=re,_=null,se=()=>(_||(_=vr(),oe(C,q=>{Tr(_,q)})),_);for(let q=0;;q++){let Se=_e(w),W=[w],wt=!1;if(oe(Se,Ue=>{u(Ue)===F.documentFragment?nt(W,Ue):!wt&&!gt($,Ue)&&(wt=gt(se(),Ue))}),!wt)return;if(q>=Me)throw xe(it);oe(W,(Ue,Ar)=>{Tt(Ue,Ar>0,w,se())})}},neutralizeDiscarded:Pe,failClosed:ot}}var lu=ie(R({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),cu=ie(R({},["textarea","title"])),uu=ie(R({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),du=function(){return typeof window>"u"?null:window},mu=function(t,r){if(typeof t!="object"||typeof t.createPolicy!="function")return null;let o=null,a="data-tt-policy-suffix";r&&r.hasAttribute(a)&&(o=r.getAttribute(a));let s="dompurify"+(o?"#"+o:"");try{return t.createPolicy(s,{createHTML(c){return c},createScriptURL(c){return c}})}catch{return console.warn("TrustedTypes policy "+s+" could not be created."),null}},Ua=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},He=function(t,r,o,a){return pe(t,r)&&yt(t[r])?R(a.base?Bt(a.base):{},t[r],a.transform):o},En=function(t,r,o){let a=pe(t,r)?t[r]:void 0;return a&&typeof a=="object"?wr(a):o};function Wa(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:du(),t=f=>Wa(f);if(t.version="3.5.2",t.removed=[],!e||!e.document||e.document.nodeType!==F.document||!e.Element)return t.isSupported=!1,t;let r=e.document,o=r,a=e.HTMLTemplateElement,s=e.Node,c=e.Element,u=e.NodeFilter,m=e.DOMParser,b=e.MutationObserver,y=e.trustedTypes,v=c.prototype,N=ye(v,"removeChild"),ee=ye(v,"removeAttributeNode"),k=ye(v,"nextSibling"),O=ye(v,"closest"),L=ye(v,"childNodes"),K=ye(v,"parentNode"),fe=ye(v,"shadowRoot"),re=ye(v,"attributes"),ne=s&&s.prototype?ye(s.prototype,"nodeType"):null,te=s&&s.prototype?ye(s.prototype,"nodeName"):null,be=s&&s.prototype?ye(s.prototype,"ownerDocument"):null,ae=function(n){return ne?ne(n):n.nodeType},le=function(n){return te?te(n):n.nodeName},Ne=o.currentScript,Ce=Ne&&te&&ge(te(Ne))==="script"?Ne:null,Ve=Bc(v,"namespaceURI"),_e=function(n){return Ve?Ve(n):n.namespaceURI},vt=function(n){return ae(n)===F.element?re(n):null};if(typeof a=="function"){let f=r.createElement("template");f.content&&f.content.ownerDocument&&(r=f.content.ownerDocument)}let ce,Ae="",Pe,ot=!1,Me=0,it=function(){if(Me>0)throw xe('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},at=function(n,l){it(),Me++;try{return ce[n](l)}finally{Me--}},Ie=function(n){return at("createHTML",n)},Tt=function(n){return at("createScriptURL",n)},V=function(n){return ce&&$r?Ie(n):n},w=function(){return ot||(Pe=mu(y,Ce),ot=!0),Pe},C=r,$=C.implementation,_=C.createNodeIterator,se=C.createDocumentFragment,q=C.getElementsByTagName,Se=o.importNode,W=Ua();t.isSupported=!!$&&typeof $.createDocument=="function";let wt=Gc,Ue=Vc,Ar=jc,fs=qc,hs=Zc,gs=Jc,ys=Qc,bs=tu,Mn=Pa,B=null,Sr=R({},[...$a,...Cn,..._n,...An,...Na]),Y=null,kr=R({},[...Ia,...Sn,...Ra,...br]),ke=null,Ct=null,Un=null,_t=null,Yt=null,Fn=!0,Er=!0,zn=!1,Dr=!0,Re=!1,je=!0,Xe=!1,Ht=!1,Gt=null,Vt=null,xr=!1,st=!1,jt=!1,$r=!1,Bn=!0,Wn=!1,Yn="user-content-",Nr=!0,Ir=!1,Ke=null,lt=!1,qe=null,Hn=R({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]),Gn=null,Vn=R({},["audio","video","img","source","image","track"]),jn=null,Xn=R({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Xt="http://www.w3.org/1998/Math/MathML",Kt="http://www.w3.org/2000/svg",ve="http://www.w3.org/1999/xhtml",ct=ve,Kn=null,vs=R({},[Xt,Kt,ve],wn),Ts=ie(R({},["mi","mo","mn","ms","mtext"])),Rr=null,ws=ie(R({},["annotation-xml"])),Or=null,Cs=ie(rt(null)),_s=R({},["title","style","font","a","script"]),Ze=null,As=["application/xhtml+xml","text/html"],Ss="text/html",Z=null,At=null,qt=null,ks=r.createElement("form"),qn=function(n){return n instanceof RegExp||n instanceof Function},Zt=function(){let n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!n||typeof n!="object")&&(n={}),n=wr(n),Ze=As.indexOf(n.PARSER_MEDIA_TYPE)===-1?Ss:n.PARSER_MEDIA_TYPE,Z=Ze==="application/xhtml+xml"?wn:ge,B=He(n,"ALLOWED_TAGS",Sr,{transform:Z}),Y=He(n,"ALLOWED_ATTR",kr,{transform:Z}),Kn=He(n,"ALLOWED_NAMESPACES",vs,{transform:wn}),jn=He(n,"ADD_URI_SAFE_ATTR",Xn,{transform:Z,base:Xn}),Gn=He(n,"ADD_DATA_URI_TAGS",Vn,{transform:Z,base:Vn}),qe=He(n,"FORBID_CONTENTS",Hn,{transform:Z}),Ct=He(n,"FORBID_TAGS",rt(null),{transform:Z}),Un=He(n,"FORBID_ATTR",rt(null),{transform:Z}),lt=pe(n,"USE_PROFILES")?n.USE_PROFILES&&typeof n.USE_PROFILES=="object"?wr(n.USE_PROFILES):n.USE_PROFILES:!1,Fn=n.ALLOW_ARIA_ATTR!==!1,Er=n.ALLOW_DATA_ATTR!==!1,zn=n.ALLOW_UNKNOWN_PROTOCOLS||!1,Dr=n.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Re=n.SAFE_FOR_TEMPLATES||!1,je=n.SAFE_FOR_XML!==!1,Xe=n.WHOLE_DOCUMENT||!1,st=n.RETURN_DOM||!1,jt=n.RETURN_DOM_FRAGMENT||!1,$r=n.RETURN_TRUSTED_TYPE||!1,xr=n.FORCE_BODY||!1,Bn=n.SANITIZE_DOM!==!1,Wn=n.SANITIZE_NAMED_PROPS||!1,Nr=n.KEEP_CONTENT!==!1,Ir=n.IN_PLACE||!1,Mn=Wc(n.ALLOWED_URI_REGEXP)?n.ALLOWED_URI_REGEXP:Pa,ct=typeof n.NAMESPACE=="string"?n.NAMESPACE:ve,Rr=En(n,"MATHML_TEXT_INTEGRATION_POINTS",Ts),Or=En(n,"HTML_INTEGRATION_POINTS",ws);let l=En(n,"CUSTOM_ELEMENT_HANDLING",Cs);if(ke=rt(null),pe(l,"tagNameCheck")&&qn(l.tagNameCheck)&&(ke.tagNameCheck=l.tagNameCheck),pe(l,"attributeNameCheck")&&qn(l.attributeNameCheck)&&(ke.attributeNameCheck=l.attributeNameCheck),pe(l,"allowCustomizedBuiltInElements")&&typeof l.allowCustomizedBuiltInElements=="boolean"&&(ke.allowCustomizedBuiltInElements=l.allowCustomizedBuiltInElements),X(ke),Re&&(Er=!1),jt&&(st=!0),lt&&((pe(n,"ALLOWED_TAGS")||pe(n,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),B=R({},Na),Y=rt(null),lt.html===!0&&(R(B,$a),R(Y,Ia)),lt.svg===!0&&(R(B,Cn),R(Y,Sn),R(Y,br)),lt.svgFilters===!0&&(R(B,_n),R(Y,Sn),R(Y,br)),lt.mathMl===!0&&(R(B,An),R(Y,Ra),R(Y,br))),_t=null,Yt=null,pe(n,"ADD_TAGS")&&(typeof n.ADD_TAGS=="function"?_t=n.ADD_TAGS:yt(n.ADD_TAGS)&&(B===Sr&&(B=Bt(B)),R(B,n.ADD_TAGS,Z))),pe(n,"ADD_ATTR")&&(typeof n.ADD_ATTR=="function"?Yt=n.ADD_ATTR:yt(n.ADD_ATTR)&&(Y===kr&&(Y=Bt(Y)),R(Y,n.ADD_ATTR,Z))),pe(n,"ADD_FORBID_CONTENTS")&&yt(n.ADD_FORBID_CONTENTS)&&(qe===Hn&&(qe=Bt(qe)),R(qe,n.ADD_FORBID_CONTENTS,Z)),Nr&&(B["#text"]=!0),Xe&&R(B,["html","head","body"]),B.table&&(B.tbody=!0,delete Ct.tbody),n.TRUSTED_TYPES_POLICY){if(typeof n.TRUSTED_TYPES_POLICY.createHTML!="function")throw xe('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof n.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw xe('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');let d=ce;ce=n.TRUSTED_TYPES_POLICY;try{Ae=Ie("")}catch(p){throw ce=d,p}}else n.TRUSTED_TYPES_POLICY===null?(ce=void 0,Ae=""):(ce===void 0&&(ce=w()),ce&&typeof Ae=="string"&&(Ae=Ie("")));At=ie(n)},Zn=R({},[...Cn,..._n,...Yc]),Jn=R({},[...An,...Hc]),Es=function(n,l,d){return l===ve?n==="svg":l===Xt?n==="svg"&&(d==="annotation-xml"||Rr[d]):!!Zn[n]},Ds=function(n,l,d){return l===ve?n==="math":l===Kt?n==="math"&&Or[d]:!!Jn[n]},xs=function(n,l,d){return l===Kt&&!Or[d]||l===Xt&&!Rr[d]?!1:!Jn[n]&&(_s[n]||!Zn[n])},$s=function(n){let l=_e(n),d=ge(le(n)),p=K(n),S=ct,E="template";return p&&ae(p)===F.element&&(S=_e(p),E=ge(le(p))),Kn[l]?l===Kt?Es(d,S,E):l===Xt?Ds(d,S,E):l===ve?xs(d,S,E):Ze==="application/xhtml+xml":!1},Fe=function(n){nt(t.removed,{element:n}),ue.unmarkVisited(n);let l=n?K(n):null;if(!l)throw xe("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");N(l,n)},Qn=function(n,l,d){try{ee(n,l)}catch{try{n.removeAttribute(d)}catch{}}},ut=function(n,l,d){if(!d)try{d=l.getAttributeNode(n)}catch{d=null}if(nt(t.removed,{attribute:d||null,from:l}),d)Qn(l,d,n);else try{l.removeAttribute(n)}catch{}if(n==="is")if(st||jt)try{Fe(l)}catch{}else try{l.setAttribute(n,"")}catch{}},eo=function(n,l){return je?n==="patchsrc"?!0:n==="for"&&l!=="label"&&l!=="output":!1},ue=su({getAttributes:re,getChildNodes:L,getParentNode:K,getShadowRoot:fe,removeChild:N,MutationObserver:b,readNodeType:ae,readNodeName:le,isDocumentFragment:f=>dt(f),stripAttributeNode:Qn,isPatchLinkageAttribute:eo,transformCase:f=>Z(f),isAllowedAttribute:f=>!!Y[Z(f)],isSafeForXml:()=>je,getRemoved:()=>t.removed,createNodeIterator:f=>St(f),sanitizeNode(f,n){tr(f,n)},runShadowNodeHooks(f){Ee(W.uponSanitizeShadowNode,f,null)}}),Ns=function(n){let l=L(n)[0];l&&ge(le(l))==="remove"&&Fe(l)},to=function(n){let l=null,d=null;if(xr)n="<remove></remove>"+n;else{let E=Oc(n,au);d=E&&E[0]}Ze==="application/xhtml+xml"&&ct===ve&&(n='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+n+"</body></html>");let p=ce?Ie(n):n;if(ct===ve)try{l=new m().parseFromString(p,Ze)}catch{}if(!l||!l.documentElement){l=$.createDocument(ct,"template",null);try{l.documentElement.innerHTML=p}catch{}}let S=l.body||l.documentElement;return xr&&Ns(S),n&&d&&S.insertBefore(r.createTextNode(d),S.childNodes[0]||null),ct===ve?q.call(l,Xe?"html":"body")[0]:Xe?l.documentElement:S},St=function(n){let l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,d=be?be(n):n.ownerDocument;return _.call(d||n,n,(l?0:u.SHOW_ELEMENT)|u.SHOW_COMMENT|u.SHOW_TEXT|u.SHOW_PROCESSING_INSTRUCTION|u.SHOW_CDATA_SECTION,null)},Jt=function(n){return n=ht(n,wt," "),n=ht(n,Ue," "),n=ht(n,Ar," "),n},Lr=function(n){var l;Pr(n);let d=(l=n.querySelectorAll)===null||l===void 0?void 0:l.call(n,"template");d&&oe(d,p=>{dt(p.content)&&Lr(p.content)})},Is="table,tbody,thead,tfoot,tr,colgroup",Rs="caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr",Os=R({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),Ls=function(n){var l;if(Ze==="application/xhtml+xml")return;let d=(l=n.querySelectorAll)===null||l===void 0?void 0:l.call(n,Is);!d||d.length===0||oe(d,p=>{oe(Dn(L(p)),S=>{let E=ae(S);if(!(E===F.text?Q(Kc,S.data):E===F.element&&!Os[ge(le(S))]))return;let T=p;for(;T&&ge(le(T))!=="table";)T=T===n?null:K(T);let x=T&&T!==n?K(T):null;if(x)try{x.insertBefore(S,T)}catch{}})})},Ps=function(n){var l;if(Ze==="application/xhtml+xml")return!1;let d=(l=n.querySelectorAll)===null||l===void 0?void 0:l.call(n,Rs);if(!d||d.length===0)return!1;let p=!1;return oe(d,S=>{if(p)return;let E=K(S),T=E&&ae(E)===F.element?O(E,"table,caption,td,th"):null;T&&ge(le(T))!=="table"&&(p=!0)}),p},Ms="{}%$<",Us="{}%>",Fs=function(n,l){return me(n,"{")!==-1&&me(l,"{")!==-1||me(n,"}")!==-1&&me(l,"}")!==-1||me(n,"$")!==-1&&me(l,"{")!==-1||me(n,"<")!==-1&&me(l,"%")!==-1||me(n,"%")!==-1&&me(l,">")!==-1},Pr=function(n){Ls(n),n.normalize();let l=St(n,!0),d=null,p=[],S="",E="",T=l.nextNode();for(;T;){let x=T.data;if(Q(La,x)&&(x=ht(x,La,""),T.data=x),Q(Oa,x)&&(x=Jt(x),T.data=x),x&&ae(T)===F.text){let ze=x[0],Je=x.slice(-1);if(me(Ms,Je)!==-1&&(S+=Je,nt(p,T)),me(Us,ze)!==-1&&(E+=ze),d){let he=d.data,Oe=he[he.length-1]+x[0];Q(Oa,Oe)&&(d.data=Jt(he+x[0]))}d=T}T=l.nextNode()}Fs(S,E)&&Ps(n)&&oe(p,x=>{x.data=ht(x.data,Xc,"")})},Qt=function(n){let l=te?te(n):null;return typeof l!="string"||Z(l)!=="form"?!1:typeof n.nodeName!="string"||typeof n.textContent!="string"||typeof n.removeChild!="function"||n.attributes!==re(n)||typeof n.removeAttribute!="function"||typeof n.removeAttributeNode!="function"||typeof n.getAttributeNode!="function"||typeof n.setAttribute!="function"||typeof n.namespaceURI!="string"||typeof n.insertBefore!="function"||typeof n.hasChildNodes!="function"||n.nodeType!==ne(n)||n.childNodes!==L(n)},ro=function(n){if(!ne||typeof n!="object"||n===null)return null;try{let l=ne(n);return typeof l=="number"?l:null}catch{return null}},dt=function(n){return ro(n)===F.documentFragment},mt=function(n){return ro(n)!==null};function Ee(f,n,l){f.length!==0&&oe(f,d=>{d.call(t,n,l,At)})}let zs=function(n,l){let d=!!uu[l],p=!!lu[l];return!d&&!p&&!cu[l]||_e(n)!==ve?!1:d?n.hasChildNodes():mt(n.firstElementChild)?!0:p&&typeof n.textContent=="string"&&Q(kn,n.textContent)},Bs=function(n,l,d,p){return!!(je&&d===F.element&&!(l==="body"&&K(n)===p)&&n.hasChildNodes()&&!mt(n.firstElementChild)&&Q(kn,n.textContent)&&Q(kn,n.innerHTML)||je&&d===F.element&&zs(n,l)||d===F.processingInstruction||je&&d===F.comment&&Q(nu,n.data))},er=function(n,l){if(n instanceof RegExp)return Q(n,l);if(n instanceof Function){for(var d=arguments.length,p=new Array(d>2?d-2:0),S=2;S<d;S++)p[S-2]=arguments[S];return!!n(l,...p)}return!1},Ws=function(n,l,d){if(!Ct[l]&&io(l)&&er(ke.tagNameCheck,l))return!1;if(Nr&&!qe[l]&&!qe[ge(l)]){let p=K(n),S=L(n);if(S&&p&&n!==d){let E=S.length;for(let T=E-1;T>=0;--T)p.insertBefore(S[T],k(n))}}return Fe(n),!0},no=function(n,l,d,p){return n.length===0?l:l===d||l===p?Bt(l):l},kt=function(n,l){return n===l||K(n)!==null?!1:(Ir&&ue.neutralizeSubtree(n),ue.unmarkVisited(n),!0)},Ys=function(n,l){if(ue.markVisited(n),Ee(W.beforeSanitizeElements,n,null),kt(n,l))return!0;if(Qt(n))return Fe(n),!0;let d=Z(le(n)),p=ae(n);if(B=no(W.uponSanitizeElement,B,Sr,Gt),Ee(W.uponSanitizeElement,n,{tagName:d,allowedTags:B}),kt(n,l))return!0;if(Bs(n,d,p,l))return Fe(n),!0;if((Ct[d]||!B[d]&&!(_t&&_t(d)))&&Ws(n,d,l))return!0;if(p===F.element&&!$s(n)||(d==="noscript"||d==="noembed"||d==="noframes")&&Q(ou,n.innerHTML))return Fe(n),!0;if(Re&&p===F.text){let S=n.textContent,E=Jt(S);S!==E&&(nt(t.removed,{element:n.cloneNode()}),n.textContent=E)}return Ee(W.afterSanitizeElements,n,null),kt(n,l)},oo=function(n,l,d){if(Un[l]||eo(l,n)||Bn&&(l==="id"||l==="name")&&(d in r||d in ks))return!1;if(Er&&Q(fs,l)||Fn&&Q(hs,l))return!0;if(!(Y[l]||Yt&&Yt(l,n)))return io(n)&&er(ke.tagNameCheck,n)&&er(ke.attributeNameCheck,l,n)||l==="is"&&ke.allowCustomizedBuiltInElements&&er(ke.tagNameCheck,d);if(jn[l])return!0;let p=ht(d,ys,"");return Q(Mn,p)||(l==="src"||l==="xlink:href"||l==="href")&&n!=="script"&&me(d,"data:")===0&&Gn[n]||zn&&!Q(gs,p)?!0:!d},Hs=R({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),io=function(n){return!Hs[ge(n)]&&Q(bs,n)},Gs=function(n,l,d,p){if(ce&&typeof y=="object"&&typeof y.getAttributeType=="function"&&!d)switch(y.getAttributeType(n,l)){case"TrustedHTML":return Ie(p);case"TrustedScriptURL":return Tt(p)}return p},Vs=function(n,l,d,p){try{return d?n.setAttributeNS(d,l,p):n.setAttribute(l,p),Qt(n)?(Fe(n),!1):!0}catch{return ut(l,n),!1}},ao=function(n,l){return je&&Q(iu,l)?!0:ge(n)==="attributename"&&me(l,"href")!==-1},js=function(n,l){if(Ee(W.beforeSanitizeAttributes,n,null),kt(n,l))return;let d=vt(n);if(!d||Qt(n))return;Y=no(W.uponSanitizeAttribute,Y,kr,Vt);let p={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:Y,forceKeepAttr:void 0},S=d.length,E=Z(le(n));for(;S--;){let T=d[S];if(!T)continue;let x=T.name,ze=T.namespaceURI,Je=T.value,he=Z(x),Oe=Je,U=x==="value"?Oe:Lc(Oe),Be=!1;if(p.attrName=he,p.attrValue=U,p.keepAttr=!0,p.forceKeepAttr=void 0,Ee(W.uponSanitizeAttribute,n,p),U=p.attrValue,Wn&&(he==="id"||he==="name")&&me(U,Yn)!==0&&(ut(x,n,T),U=Yn+U,Be=!0),ao(x,U)){ut(x,n,T);continue}if(!p.forceKeepAttr){if(!p.keepAttr){ut(x,n,T);continue}if(!Dr&&Q(Ma,U)){ut(x,n,T);continue}if(Re&&(U=Jt(U)),!oo(E,he,U)){ut(x,n,T);continue}U=Gs(E,he,ze,U),U!==Oe&&Vs(n,x,ze,U)&&Be&&Sa(t.removed)}}Ee(W.afterSanitizeAttributes,n,null),kt(n,l)},tr=function(n,l){Ys(n,l),js(n,l),dt(n.content)&&Mr(n.content)},so=function(n){var l;if(!B.selectedcontent&&!_t)return;let d=(l=n.querySelectorAll)===null||l===void 0?void 0:l.call(n,"selectedcontent");!d||d.length===0||oe(Dn(d),p=>{let S=St(p),E=S.nextNode();for(;E=S.nextNode();)tr(E,p)})},lo=function(n){return Ke!==null&&gt(Ke,n)},Mr=function(n){Ke&&Tr(Ke,n);let l=null,d=St(n);for(Ee(W.beforeSanitizeShadowDOM,n,null);l=d.nextNode();)if(Ee(W.uponSanitizeShadowNode,l,null),tr(l,n),ae(l)===F.element){let p=fe(l);dt(p)&&!lo(p)&&(Ur(p),Mr(p))}so(n),Re&&Pr(n),Ee(W.afterSanitizeShadowDOM,n,null)},Ur=function(n){let l=[{node:n,shadow:null}];for(;l.length>0;){let d=l.pop();if(d.shadow){lo(d.shadow)||Mr(d.shadow);continue}let p=d.node,S=ae(p)===F.element,E=L(p);if(E)for(let T=E.length-1;T>=0;--T)l.push({node:E[T],shadow:null});if(S){let T=te?te(p):null;if(typeof T=="string"&&Z(T)==="template"){let x=p.content;dt(x)&&l.push({node:x,shadow:null})}}if(S){let T=fe(p);dt(T)&&l.push({node:null,shadow:T},{node:T,shadow:null})}}},Xs=function(n){let l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},d=null,p=null,S=null,E=null;if(n||(n=""),typeof n!="string"&&!mt(n)&&(n=zc(n),typeof n!="string"))throw xe("dirty is not a string, aborting");if(!t.isSupported)return n;Ht?(B=Gt,Y=Vt):Zt(l),qt=At,t.removed=[];let T=Ir&&typeof n!="string"&&mt(n),x=[],ze=ue.saveTracking();if(Ke=mt(n)?vr():null,T){ue.neutralizePatchLinkage(n),x=ue.collectLiveNodes(n);let U=le(n);if(typeof U=="string"){let Be=Z(U);if(!B[Be]||Ct[Be])throw ue.failClosed(n,x),xe("root node is forbidden and cannot be sanitized in-place")}if(Qt(n))throw ue.failClosed(n,x),xe("root node is clobbered and cannot be sanitized in-place");ue.startTracking()}else if(mt(n)){d=to("<!---->");let U=d.ownerDocument;p=U.importNode(n,!0);let Be=p.nodeType===F.element&&_e(p)===ve;Be&&U.body&&p.nodeName==="BODY"?(U.documentElement.replaceChild(p,U.body),d=p):Be&&p.nodeName==="HTML"?(U.replaceChild(p,U.documentElement),d=p):d.appendChild(p),Ur(d)}else{if(!st&&!Re&&!Xe&&n.indexOf("<")===-1)return V(n);if(d=to(n),!d)return st?null:$r?Ae:""}let Je=T?n:d,he=null;try{T&&(he=ue.observeMirrorTargets(x),Ur(n));let U=St(Je);for(;S=U.nextNode();)tr(S,Je);T?ue.sanitizeUnvisitedNodes(n,x):so(d)}catch(U){throw T&&ue.failClosed(n,x),U}finally{he&&ue.neutralizeMirrorCopies(he),ue.restoreTracking(ze)}if(T){if(ue.neutralizeDiscarded(n,x))throw xe("a node selected for removal could not be safely returned; refusing to sanitize in place");return Re&&Lr(n),n}if(st){if(Re&&Lr(d),jt)for(E=se.call(d.ownerDocument);d.firstChild;)E.appendChild(d.firstChild);else E=d;return(Y.shadowroot||Y.shadowrootmode)&&(E=Se.call(o,E,!0)),E}Re&&Pr(d);let Oe=Xe?d.outerHTML:d.innerHTML;return Xe&&B["!doctype"]&&d.ownerDocument&&d.ownerDocument.doctype&&d.ownerDocument.doctype.name&&Q(eu,d.ownerDocument.doctype.name)&&(Oe="<!DOCTYPE "+d.ownerDocument.doctype.name+`>
`+Oe),V(Oe)};return t.sanitize=function(f){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},l=qt,d=B,p=Y,S=t.removed,E=Ke;qt=null;try{return Xs(f,n)}finally{qt=l,Ke=E,l&&(Ht||Zt(l),B=d,Y=p,t.removed=S)}},t.setConfig=function(){let f=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Zt(f),Ht=!0,Gt=B,Vt=Y},t.clearConfig=function(){At=null,Ht=!1,Gt=null,Vt=null,ce=Pe,Ae=""},t.isValidAttribute=function(f,n,l){At||Zt({});let d=Z(f),p=Z(n);return typeof l=="string"&&(ao(n,l)||!Dr&&Q(Ma,l))?!1:oo(d,p,l)},t.addHook=function(f,n){typeof n=="function"&&pe(W,f)&&nt(W[f],n)},t.removeHook=function(f,n){if(pe(W,f)){if(n!==void 0){let l=$c(W[f],n);return l===-1?void 0:Nc(W[f],l,1)[0]}return Sa(W[f])}},t.removeHooks=function(f){pe(W,f)&&(W[f]=[])},t.removeAllHooks=function(){W=Ua()},t}var Ya=Wa();var Ha=e=>{let t=hu();return t?.isSupported?t.sanitize(e,{ALLOWED_TAGS:pu,ALLOWED_ATTR:["href"],ALLOW_DATA_ATTR:!1,ALLOW_ARIA_ATTR:!1,ALLOWED_URI_REGEXP:fu}):""},pu=["a","b","br","div","em","h1","h2","h3","h4","h5","h6","i","li","ol","p","section","span","strong","sub","sup","table","tbody","td","th","thead","tr","u","ul"],fu=/^(?:https?|mailto):/i,$n=null,hu=()=>typeof window>"u"?null:($n||($n=Ya(window)).addHook("afterSanitizeAttributes",(e=>{if(e.tagName==="A"){if(!e.getAttribute("href"))return void e.removeAttribute("href");e.setAttribute("target","_blank"),e.setAttribute("rel","noopener noreferrer")}})),$n);var H=({id:e,className:t,children:r,title:o,subtitle:a,icon:s,iconVariant:c,primaryCta:u,secondaryCta:m,...b})=>{let y=!(!u&&!m);return(0,i.jsx)(gu,{children:(0,i.jsxs)(yu,{id:e,className:t,$hasActions:y,children:[(0,i.jsx)(bu,{children:(0,i.jsx)(ft.Header,{...b})}),(0,i.jsx)(ft.Title,{title:o,subtitle:a,icon:s,iconVariant:c}),r?(0,i.jsx)(ft.Body,{children:r}):null,y?(0,i.jsx)(vu,{children:(0,i.jsxs)(ft.Actions,{children:[u?(0,i.jsx)(Ga,{cta:u,variant:"primary"}):null,m?(0,i.jsx)(Ga,{cta:m,variant:"secondary"}):null]})}):null]})})},Ga=({cta:{label:e,...t},variant:r})=>(0,i.jsx)(si,{...t,variant:t.variant??r,style:{width:"100%",...t.style},children:e}),gu=h(li)`
  overflow: clip;
`,yu=h(ci)`
  padding-bottom: ${({$hasActions:e})=>e?"0":"var(--screen-space)"};

  > ${ui} {
    gap: 1.5rem;
    /* The title sits right under the chrome, as in the shared header. */
    margin-top: calc(-1 * var(--screen-space-lg));
  }
`,bu=h.div`
  position: sticky;
  top: 0;
  z-index: 1;
  background: ${g("--privy-color-background")};
`,vu=h(ft.Footer)`
  && {
    position: sticky;
    bottom: 0;
    z-index: 1;
    margin-top: 0;
    padding: 0.5rem 0 var(--screen-space);
    background: ${g("--privy-color-background")};
  }
`,Ge=h.p`
  && {
    margin: 0;
    font-size: 0.75rem;
    font-weight: 400;
    line-height: 1.125rem;
    color: ${g("--privy-color-foreground-2")};
    text-align: ${({$align:e="left"})=>e};
  }
`,$e=h.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
`,Va=Qe("0"),Tu=({balance:e,fund:t,sevenDayYield:r,distributionSchedule:o,onBuy:a,onSell:s,onShowDividends:c,onCheckStatus:u,onRetry:m,onClose:b})=>{let y={primaryCta:{label:"Buy",onClick:a},secondaryCta:{label:"Sell",onClick:s}};switch(e.status){case"loading":return(0,i.jsx)(H,{showClose:!0,onClose:b,...y,children:(0,i.jsxs)($e,{"aria-busy":"true","aria-label":"Loading your balance",children:[(0,i.jsxs)(Au,{children:[(0,i.jsx)(bt,{style:{width:"6rem",height:"1rem",borderRadius:Nn}}),(0,i.jsx)(bt,{style:{width:"11.5rem",height:"2.5rem",borderRadius:wu}}),(0,i.jsx)(bt,{style:{width:"9.5rem",height:"1rem",borderRadius:Nn}}),(0,i.jsx)(Su,{children:(0,i.jsx)(bt,{style:{width:"5.5rem",height:"1.5rem",borderRadius:_u}})})]}),(0,i.jsx)(bt,{style:{width:"100%",height:"10.5rem",borderRadius:Cu}}),(0,i.jsx)(bt,{style:{width:"8.75rem",height:"1rem",borderRadius:Nn,alignSelf:"center"}})]})});case"error":return(0,i.jsx)(H,{showClose:!0,onClose:b,icon:$t,iconVariant:"error",title:"Your balance did not load",subtitle:"Check your connection and try again. Your funds are safe in your wallet.",primaryCta:{label:"Try again",onClick:m}});case"ready":{let v=e.value,N=v?va(v.pending_orders,t,v.nav_usd):null;if(!v||Number(v.shares)===0){let ee=v?I:Va;return(0,i.jsx)(H,{showClose:!0,onClose:b,primaryCta:{label:`Buy ${t}`,onClick:a},children:(0,i.jsxs)($e,{children:[(0,i.jsx)(ja,{fund:t,valueUsd:"0",subline:`${de("0")} ${t}`}),N?(0,i.jsx)(qa,{status:N,onCheckStatus:u}):null,(0,i.jsx)(Ka,{paidToDate:ee,toBePaid:v?Xa(v):Va,distributionSchedule:mr(o),sevenDayYield:dr(r)}),(0,i.jsx)(hr,{}),N?null:(0,i.jsxs)(Ge,{$align:"center",children:["Buy ",t," with USDC to start earning dividends."]})]})})}return(0,i.jsx)(H,{showClose:!0,onClose:b,...y,children:(0,i.jsxs)($e,{children:[(0,i.jsx)(ja,{fund:t,valueUsd:v.share_value_usd,subline:`${de(v.shares)} ${t} at ${vn(v.nav_usd,v.nav_date)}`}),N?(0,i.jsx)(qa,{status:N,onCheckStatus:u}):null,(0,i.jsx)(Ka,{paidToDate:I,toBePaid:Xa(v),distributionSchedule:mr(o),sevenDayYield:dr(r)}),(0,i.jsx)(hr,{}),N?null:(0,i.jsx)(xu,{type:"button",onClick:c,children:"View dividends"})]})})}default:return null}},ja=({fund:e,valueUsd:t,subline:r})=>{let[o,a]=ki(t?Qe(t):I);return(0,i.jsxs)(ku,{children:[(0,i.jsxs)(Za,{children:[e," balance"]}),(0,i.jsxs)(Eu,{children:[o,a?(0,i.jsx)(Du,{children:a}):null]}),(0,i.jsx)(Za,{children:r})]})},Xa=e=>e.pending_dividends_usd?Qe(e.pending_dividends_usd):I,Ka=({paidToDate:e,toBePaid:t,distributionSchedule:r,sevenDayYield:o})=>(0,i.jsxs)(tt,{children:[(0,i.jsx)(J,{label:"Dividends paid to date",value:e}),(0,i.jsx)(J,{label:"Dividends to be paid",value:t}),(0,i.jsx)(J,{label:"Distribution schedule",value:r}),(0,i.jsx)(J,{label:"7-Day Yield",value:o,tone:"positive"})]}),qa=({status:e,onCheckStatus:t})=>{let{order:r}=e;return(0,i.jsx)(Ta,{title:e.title,description:e.description,onClick:()=>t(r)})},Nn=g("--privy-border-radius-xs"),wu=g("--privy-border-radius-sm"),Cu=g("--privy-border-radius-mdlg"),_u=g("--privy-border-radius-full"),bt=h(gi)`
  flex-shrink: 0;
`,Au=h.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding-top: 0.5rem;
`,Su=h.div`
  display: flex;
  padding-top: 0.5rem;
`,ku=h.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding-top: 0.5rem;
`,Za=h.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${g("--privy-color-foreground-2")};
`,Eu=h.span`
  font-size: 2.25rem;
  font-weight: 600;
  line-height: 3rem;
  color: ${g("--privy-color-foreground")};
`,Du=h.span`
  color: ${g("--privy-color-foreground-2")};
`,xu=h.button`
  && {
    align-self: center;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${g("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,$u=({position:e,fund:t,sevenDayYield:r,distributionSchedule:o,onDone:a,onBack:s,onClose:c})=>{let u=e?.nav_date??null,m=dr(r);return(0,i.jsx)(H,{showBack:!0,onBack:s,showClose:!0,onClose:c,title:"Dividends",subtitle:`${t} pays dividends monthly. Amounts are in USD at ${vn(e?.nav_usd??null,u)}.`,primaryCta:{label:"Done",onClick:a},children:(0,i.jsxs)($e,{children:[(0,i.jsxs)(tt,{children:[(0,i.jsx)(J,{label:"Dividends paid to date",value:I}),(0,i.jsx)(J,{label:"Dividends to be paid",value:e?.pending_dividends_usd?Qe(e.pending_dividends_usd):I}),(0,i.jsx)(J,{label:"Distribution schedule",value:mr(o)}),(0,i.jsx)(J,{label:"7-Day Yield",value:m,tone:"positive"})]}),(0,i.jsxs)(Ge,{$align:"center",children:["Past performance is no guarantee of future results. 7-Day Yield ",m,"."]}),(0,i.jsx)(hr,{})]})})},Nu=({title:e,body:t,onClose:r})=>(0,i.jsx)(H,{showClose:!0,onClose:r,title:e,subtitle:t,primaryCta:{label:"Close",onClick:r}}),ns=(0,P.createContext)(null),os=()=>{let[e,t]=(0,P.useState)(null),r=(0,P.useCallback)((c=>t(c)),[]),o=(0,P.useCallback)((()=>t(null)),[]),a=(0,P.useContext)(ns),s=e!==null;return(0,P.useEffect)((()=>{if(a&&s)return a(o),()=>a(null)}),[a,s,o]),{content:e,show:r,close:o}},Rn=()=>{let{content:e,show:t,close:r}=os();return{infoSheet:e?(0,i.jsx)(Nu,{title:e.title,body:e.body,onClose:r}):null,showInfo:t}},is=({onClose:e})=>(0,i.jsx)(H,{showClose:!0,onClose:e,icon:(0,i.jsx)(Iu,{children:(0,i.jsx)(pr,{})}),iconVariant:"logo"}),Iu=h.div`
  padding-bottom: 3.5rem;
`,Ru=({onClose:e})=>(0,i.jsx)(H,{showClose:!0,onClose:e,icon:xt,iconVariant:"warning",title:"WisdomTree needs more information",subtitle:"Contact support to finish your review. Your other details are saved.",primaryCta:{label:"Contact support",onClick:gr},secondaryCta:{label:"Close",onClick:e}}),Ou=({apy:e,onBuy:t,onClose:r})=>(0,i.jsx)(H,{showClose:!0,onClose:r,icon:Vr,iconVariant:"success",title:"You are approved",subtitle:"Your WisdomTree account is ready. You can now buy WTGXX with USDC.",primaryCta:t?{label:"Buy WTGXX",onClick:t}:{label:"Done",onClick:r},secondaryCta:t?{label:"Not now",onClick:r}:void 0,children:(0,i.jsxs)(tt,{children:[(0,i.jsx)(J,{label:"Fund",value:"WTGXX"}),(0,i.jsx)(J,{label:"Current APY",value:e??I,tone:"positive"})]})}),Lu=({failed:e,error:t,onRetry:r,onEditDetails:o,onClose:a})=>{let s=e==="submit"?Gi(t):null,c={label:"Try again",onClick:r},u=o?{label:"Edit details",onClick:o}:null;return(0,i.jsx)(H,{showClose:!0,onClose:a,icon:$t,iconVariant:"error",title:e==="submit"?"We could not submit your details":"We could not reach WisdomTree",subtitle:s?as(Vi(s)):Pu(e),primaryCta:s&&u?u:c,secondaryCta:s&&u?c:u??{label:"Close",onClick:a},children:(0,i.jsx)($e,{children:(0,i.jsx)(Mu,{type:"button",onClick:gr,children:"Contact support"})})})},as=e=>`${e} Contact support if this keeps happening.`,Pu=e=>{switch(e){case"submit":return as("Check your details and try again.");case"status":return"Try again, or contact support if this keeps happening.";default:return""}},Mu=h.button`
  && {
    align-self: center;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${g("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,On=({items:e})=>(0,i.jsx)(Uu,{children:e.map((t=>(0,i.jsxs)(Fu,{"data-status":t.status,"aria-current":t.status==="in-progress"?"step":void 0,children:[(0,i.jsx)(zu,{"aria-hidden":"true",children:(0,i.jsx)(Bu,{$status:t.status,children:t.status==="in-progress"?(0,i.jsx)(Wu,{size:12,strokeWidth:3}):(0,i.jsx)(Gr,{size:12,strokeWidth:3})})}),(0,i.jsxs)(Yu,{children:[(0,i.jsx)(Hu,{children:t.title}),t.description?(0,i.jsx)(Gu,{children:t.description}):null]})]},t.title)))}),Uu=h.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
    margin: 0;
    padding: 0.25rem 0 0.5rem;
    list-style: none;
    text-align: left;
  }
`,Fu=h.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
`,zu=h.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
`,Bu=h.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: ${g("--privy-border-radius-full")};
  background: ${({$status:e})=>g(e==="complete"?"--privy-color-success-bg":"--privy-color-background-2")};
  color: ${({$status:e})=>g(e==="complete"?"--privy-color-icon-success":"--privy-color-icon-muted")};
`,Wu=h(ti)`
  animation: tmmf-step-spin 1s linear infinite;

  @keyframes tmmf-step-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Yu=h.span`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`,Hu=h.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${g("--privy-color-foreground")};
`,Gu=h.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${g("--privy-color-foreground-2")};
`,Vu=({appName:e,progress:t,onDone:r})=>(0,i.jsx)(H,{showClose:!0,onClose:r,icon:Jo,title:"WisdomTree is reviewing your details",subtitle:`Most reviews finish within 1 business day. ${e} will notify you when it is done.`,secondaryCta:{label:"Close",onClick:r},children:(0,i.jsx)(On,{items:[{title:"Details submitted",description:t.documentsSubmittedAt?Si(t.documentsSubmittedAt):I,status:"complete"},{title:"WisdomTree review",description:"Usually within 1 business day.",status:"in-progress"},{title:"Account ready",description:"Buy WTGXX once you are approved.",status:"incomplete"}]})}),ju=({apy:e,sevenDayApy:t,onContinue:r,onClose:o})=>{let a=e??I;return(0,i.jsx)(H,{showClose:!0,onClose:o,icon:ni,title:"Earn on your available cash",subtitle:(0,i.jsxs)(i.Fragment,{children:[`Put your USDC in WTGXX, a WisdomTree fund that holds US government securities to earn ${a} APY.`,(0,i.jsxs)(Xu,{as:"span",$align:"center",children:["Fund shares are not bank deposits, are not FDIC insured, and can lose value."," ",a," current APY | ",t??I," prior 7-day APY."]})]}),primaryCta:{label:"Get started",onClick:r}})},Xu=h(Ge)`
  && {
    display: block;
    margin-top: 0.75rem;
  }
`,Ku=({reasons:e=[],onClose:t})=>(0,i.jsx)(H,{showClose:!0,onClose:t,icon:$t,iconVariant:"error",title:"WisdomTree could not approve your account",subtitle:"This can happen when your details do not match your documents. Contact support to learn more or ask for another review.",primaryCta:{label:"Contact support",onClick:gr},secondaryCta:{label:"Close",onClick:t},children:e.length>0?(0,i.jsx)(qu,{"aria-label":"Reasons",children:e.map((r=>(0,i.jsx)("li",{children:r},r)))}):null}),qu=h.ul`
  margin: 0;
  padding-left: 1.25rem;
  color: ${g("--privy-color-foreground-2")};
  font-size: 0.875rem;
  line-height: 1.375rem;
  text-align: left;
`,Zu=({agreement:e,readText:t,onClose:r})=>{let[o,a]=(0,P.useState)({status:"loading"}),[s,c]=(0,P.useState)(0);return(0,P.useEffect)((()=>{let u=new AbortController;return a({status:"loading"}),t(e.agreement_id,u.signal).then((({content_html:m})=>{u.signal.aborted||a({status:"ready",sanitizedHtml:Ha(m)})}),(m=>{u.signal.aborted||(console.error("[tMMF] Unable to read an agreement",m),a({status:"error"}))})),()=>u.abort()}),[e.agreement_id,t,s]),(0,i.jsx)(H,{showClose:!0,onClose:r,title:e.name,primaryCta:o.status==="error"?{label:"Try again",onClick:()=>c((u=>u+1))}:{label:"Close",onClick:r},secondaryCta:o.status==="error"?{label:"Close",onClick:r}:void 0,children:o.status==="loading"?(0,i.jsx)(Ju,{role:"status","aria-label":"Loading the agreement",children:(0,i.jsx)(nr,{size:"2rem"})}):o.status==="error"?(0,i.jsx)(Ge,{$align:"center",role:"alert",children:"This agreement could not load. Try again."}):(0,i.jsx)(Qu,{dangerouslySetInnerHTML:{__html:o.sanitizedHtml}})})},Ju=h.div`
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 1rem 0;
`,Qu=h.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  text-align: left;
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${g("--privy-color-foreground-2")};
  overflow-wrap: anywhere;

  && :is(p, ul, ol, table, div, section) {
    margin: 0;
  }

  && :is(h1, h2, h3, h4, h5, h6) {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.375rem;
    color: ${g("--privy-color-foreground")};
  }

  && :is(ul, ol) {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding-left: 1.25rem;
  }

  /* The modal's reset removes list markers, which the agreements' lists need. */
  && ul {
    list-style: disc;
  }

  && ol {
    list-style: decimal;
  }

  /* A link the sanitizer left without a target reads as text, not as a link that does nothing. */
  && a[href] {
    color: ${g("--privy-color-foreground-interactive")};
    text-decoration: underline;
  }

  && table {
    border-collapse: collapse;
    width: 100%;
  }

  && :is(td, th) {
    padding: 0.25rem 0.5rem;
    border: 1px solid ${g("--privy-color-border-default")};
    text-align: left;
    vertical-align: top;
  }
`,Ja=["requirements","about-you","contact","address","identification","sourceOfFunds"],Ln=e=>({current:Ja.indexOf(e)+1,total:Ja.length+1}),ed=[{title:"Name, birth date, and contact details",description:"Your legal name as it appears on your ID, plus your email and phone."},{title:"US residential address",description:"PO boxes are not accepted."},{title:"Social Security number",description:"Used for tax reporting on your dividends."}],td=({agreements:e,onRetryAgreements:t,readAgreementText:r,onContinue:o,onBack:a,onClose:s})=>{let c=os();return c.content?(0,i.jsx)(Zu,{agreement:c.content,readText:r,onClose:c.close}):(0,i.jsx)(H,{showBack:!0,onBack:a,showClose:!0,onClose:s,step:Ln("requirements"),icon:Qo,title:"What you will need",subtitle:"As a US resident, have these ready. You will enter them in the next few steps.",primaryCta:{label:"Continue",onClick:o},children:(0,i.jsxs)($e,{children:[(0,i.jsx)(On,{items:ed.map((u=>({...u,status:"incomplete"})))}),(0,i.jsxs)(rd,{children:[(0,i.jsx)(Ge,{children:"Your details are encrypted and shared only with WisdomTree and Stripe."}),e.status==="ready"&&e.value.length>0?(0,i.jsx)(nd,{"aria-label":"WisdomTree agreements",children:e.value.map((u=>(0,i.jsx)("li",{children:(0,i.jsx)(Qa,{type:"button",onClick:()=>c.show(u),children:u.name})},u.agreement_id)))}):null,e.status==="loading"?(0,i.jsx)(Ge,{role:"status",children:"Loading WisdomTree's agreements\u2026"}):null,e.status==="error"?(0,i.jsxs)(Ge,{role:"alert",children:["WisdomTree's agreements could not load."," ",(0,i.jsx)(Qa,{type:"button",$inline:!0,onClick:t,children:"Try again"})]}):null]})]})})},rd=h.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
`,nd=h.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0;
    padding: 0 0 0.25rem;
    list-style: none;
    /* The step centers its body. The design aligns the agreements with the notice, on the left. */
    text-align: left;
  }
`,Qa=h.button`
  && {
    padding: 0;
    border: none;
    background: none;
    font-size: ${({$inline:e})=>e?"inherit":"0.875rem"};
    font-weight: 500;
    line-height: ${({$inline:e})=>e?"inherit":"1.375rem"};
    text-align: left;
    color: ${g("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,es=({reason:e,onClose:t})=>e==="loading"?(0,i.jsx)(is,{onClose:t}):(0,i.jsx)(H,{showClose:!1,icon:(0,i.jsx)(pr,{}),iconVariant:"logo",title:"Submitting your details",subtitle:"WisdomTree reviews them next. Keep this window open."}),ss=async()=>{let{kyc:e,flowId:t,target:r,kycAgreements:o}=M();if(!o||o.status==="error"){D({kycAgreements:{status:"loading"}},t);try{let{agreements:a}=await e.getAgreements({environment:r.environment});D({kycAgreements:{status:"ready",value:a}},t)}catch(a){console.error("[tMMF] Unable to read the KYC agreements",a),D({kycAgreements:{status:"error",error:et(a)}},t)}}},od=(e,t)=>{let{kyc:r,target:o}=M();return r.getAgreementText({agreementId:e,environment:o.environment,signal:t})},Wt=({id:e,label:t,optional:r,hint:o,error:a,children:s})=>{let c=`${e}-hint`,u=`${e}-error`,m=[o?c:null,a?u:null].filter(Boolean).join(" ");return(0,i.jsxs)(id,{children:[(0,i.jsxs)(ad,{htmlFor:e,children:[t,r?(0,i.jsx)(sd,{children:"(optional)"}):null]}),o?(0,i.jsx)(ld,{id:c,children:o}):null,s(m||void 0),a?(0,i.jsx)(ls,{id:u,role:"alert",children:a}):null]})},ts=({id:e,value:t,options:r,onChange:o,placeholder:a,hasError:s,describedBy:c})=>(0,i.jsxs)(cd,{$hasError:s,children:[(0,i.jsxs)(ud,{id:e,value:t,onChange:u=>o(u.target.value),"aria-invalid":s,"aria-describedby":c,children:[a?(0,i.jsx)("option",{value:"",disabled:!0,children:a}):null,r.map((u=>(0,i.jsx)("option",{value:u.value,children:u.label},u.value)))]}),(0,i.jsx)(Dt,{size:20,strokeWidth:2,"aria-hidden":"true"})]}),id=h.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
  text-align: left;
`,ad=h.label`
  && {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${g("--privy-color-foreground")};
  }
`,sd=h.span`
  margin-left: 0.125rem;
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${g("--privy-color-foreground-2")};
`,ld=h.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${g("--privy-color-foreground-2")};
`,_r=h.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-sizing: border-box;
  height: 2.5rem;
  /* The Figma label block has 2px of bottom padding on top of the 4px field gap. */
  margin-top: 0.125rem;
  padding: 0 0.75rem;
  border: 1px solid
    ${({$hasError:e})=>g(e?"--privy-color-border-error":"--privy-color-border-default")};
  /* Figma draws tMMF inputs with a 4px radius. No theme token has this value. */
  border-radius: 4px;
  background: ${g("--privy-color-background")};

  &:focus-within {
    border-color: ${({$hasError:e})=>g(e?"--privy-color-border-error":"--privy-color-border-focus")};
  }

  > svg {
    flex-shrink: 0;
    color: ${g("--privy-color-icon-muted")};
    pointer-events: none;
  }
`,cd=h(_r)`
  border-radius: ${g("--privy-border-radius-sm")};
  box-shadow: 0 1px 3px ${g("--privy-color-shadow-elevation")};
`,Pn=h.input`
  && {
    flex: 1;
    min-width: 0;
    padding: 0;
    border: none;
    outline: none;
    box-shadow: none;
    background: transparent;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5rem;
    color: ${g("--privy-color-foreground")};
  }

  &&::placeholder {
    color: ${g("--privy-color-foreground-3")};
  }

  /* The box shows focus with its border, so the input drops the global focus ring. */
  &&:focus,
  &&:focus-visible {
    outline: none;
    box-shadow: none;
  }
`,ud=h.select`
  && {
    flex: 1;
    min-width: 0;
    height: 100%;
    padding: 0;
    border: none;
    outline: none;
    box-shadow: none;
    background: transparent;
    font-size: 0.875rem;
    line-height: 1.375rem;
    color: ${g("--privy-color-foreground")};
    appearance: none;
    cursor: pointer;
  }

  &&:focus,
  &&:focus-visible {
    outline: none;
    box-shadow: none;
  }
`,ls=h.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${g("--privy-color-error")};
`,dd=[{code:"AL",name:"Alabama"},{code:"AK",name:"Alaska"},{code:"AS",name:"American Samoa"},{code:"AZ",name:"Arizona"},{code:"AR",name:"Arkansas"},{code:"CA",name:"California"},{code:"CO",name:"Colorado"},{code:"CT",name:"Connecticut"},{code:"DE",name:"Delaware"},{code:"DC",name:"District of Columbia"},{code:"FL",name:"Florida"},{code:"GA",name:"Georgia"},{code:"GU",name:"Guam"},{code:"HI",name:"Hawaii"},{code:"ID",name:"Idaho"},{code:"IL",name:"Illinois"},{code:"IN",name:"Indiana"},{code:"IA",name:"Iowa"},{code:"KS",name:"Kansas"},{code:"KY",name:"Kentucky"},{code:"LA",name:"Louisiana"},{code:"ME",name:"Maine"},{code:"MD",name:"Maryland"},{code:"MA",name:"Massachusetts"},{code:"MI",name:"Michigan"},{code:"MN",name:"Minnesota"},{code:"MS",name:"Mississippi"},{code:"MO",name:"Missouri"},{code:"MT",name:"Montana"},{code:"NE",name:"Nebraska"},{code:"NV",name:"Nevada"},{code:"NH",name:"New Hampshire"},{code:"NJ",name:"New Jersey"},{code:"NM",name:"New Mexico"},{code:"NY",name:"New York"},{code:"NC",name:"North Carolina"},{code:"ND",name:"North Dakota"},{code:"MP",name:"Northern Mariana Islands"},{code:"OH",name:"Ohio"},{code:"OK",name:"Oklahoma"},{code:"OR",name:"Oregon"},{code:"PA",name:"Pennsylvania"},{code:"PR",name:"Puerto Rico"},{code:"RI",name:"Rhode Island"},{code:"SC",name:"South Carolina"},{code:"SD",name:"South Dakota"},{code:"TN",name:"Tennessee"},{code:"TX",name:"Texas"},{code:"UM",name:"United States Minor Outlying Islands"},{code:"UT",name:"Utah"},{code:"VT",name:"Vermont"},{code:"VI",name:"Virgin Islands, U.S."},{code:"VA",name:"Virginia"},{code:"WA",name:"Washington"},{code:"WV",name:"West Virginia"},{code:"WI",name:"Wisconsin"},{code:"WY",name:"Wyoming"}],md=({page:e,draft:t,errors:r,onChange:o,onContinue:a,onBack:s,onClose:c})=>{let u=gd[e],m=k=>r[k],b=(0,P.useRef)(!1);(0,P.useEffect)((()=>{if(!b.current)return;b.current=!1;let k=Ot(e).find((O=>r[O]));k&&document.getElementById(Le(k))?.focus()}),[r,e]);let y=()=>{b.current=!0,a()},v=(k,O,L={})=>(0,i.jsx)(pd,{field:k,label:O,value:String(t[k]),error:m(k),onChange:K=>o({[k]:K}),...L},k),N=(k,O,L)=>(0,i.jsx)(Wt,{id:Le(k),label:O,hint:L.hint,error:m(k),children:K=>(0,i.jsx)(ts,{id:Le(k),value:String(t[k]),options:L.options,onChange:fe=>o({[k]:fe}),placeholder:L.placeholder??"Select",hasError:!!m(k),describedBy:K})},k),ee=(()=>{switch(e){case"about-you":return[v("firstName","First name",{autoComplete:"given-name"}),v("lastName","Last name",{autoComplete:"family-name"}),v("dateOfBirth","Date of birth",{hint:"MM/DD/YYYY. You must be 18 or older.",placeholder:"MM/DD/YYYY",inputMode:"numeric",format:Ki})];case"contact":return[v("email","Email",{type:"email",autoComplete:"email",inputMode:"email"}),(0,i.jsx)(fd,{country:t.phoneCountry,number:t.phoneNumber,error:m("phoneNumber"),onChange:o},"phoneNumber")];case"address":return[(0,i.jsx)(Wt,{id:Le("country"),label:"Country",children:()=>(0,i.jsx)(ts,{id:Le("country"),value:"US",options:[{value:"US",label:"United States"}],onChange:()=>{},hasError:!1})},"country"),v("streetLine1","Street address",{autoComplete:"address-line1"}),v("streetLine2","Street address line 2",{optional:!0,autoComplete:"address-line2"}),v("city","City",{autoComplete:"address-level2"}),N("subdivision","State or territory",{options:dd.map((k=>({value:k.code,label:k.name})))}),v("postalCode","Postal code",{autoComplete:"postal-code"})];case"identification":return[v("idNumber","Social Security number",{hint:"Encrypted and shared only with WisdomTree.",inputMode:"numeric",secret:!0,format:k=>k.replace(/\D/g,"").slice(0,9),display:bd})];default:return[]}})();return(0,i.jsx)(H,{showBack:!0,onBack:s,showClose:!0,onClose:c,step:Ln(e),icon:u.icon,title:u.title,subtitle:u.subtitle,primaryCta:{label:"Continue",onClick:y},children:(0,i.jsxs)(vd,{noValidate:!0,onSubmit:k=>{k.preventDefault(),y()},children:[ee,(0,i.jsx)(Td,{type:"submit",tabIndex:-1,"aria-hidden":"true"})]})})},pd=({field:e,label:t,value:r,error:o,onChange:a,hint:s,optional:c,placeholder:u,type:m="text",inputMode:b="text",autoComplete:y="off",secret:v,format:N,display:ee})=>{let[k,O]=(0,P.useState)(!1),L=ee?ee(r):r;return(0,i.jsx)(Wt,{id:Le(e),label:t,optional:c,hint:s,error:o,children:K=>(0,i.jsx)(_r,{$hasError:!!o,children:(0,i.jsx)(Pn,{id:Le(e),type:m,inputMode:b,autoComplete:v?"off":y,placeholder:u,value:v&&!k?yd(L):L,onChange:fe=>a(N?N(fe.target.value):fe.target.value),onFocus:()=>O(!0),onBlur:()=>O(!1),"aria-invalid":!!o,"aria-describedby":K})})})},fd=({country:e,number:t,error:r,onChange:o})=>(0,i.jsx)(Wt,{id:Le("phoneNumber"),label:"Phone number",error:r,children:a=>(0,i.jsxs)(_r,{$hasError:!!r,children:[(0,i.jsxs)(wd,{children:[(0,i.jsx)(Cd,{"aria-hidden":"true",children:e}),(0,i.jsx)(Dt,{size:20,strokeWidth:2,"aria-hidden":"true"}),(0,i.jsx)(pi,{"aria-label":"Phone country code",value:e,onChange:s=>{let c=fo.find((({code:u})=>u===s.target.value));c&&o({phoneCountry:c.code})}})]}),(0,i.jsxs)(_d,{children:[(0,i.jsx)(Ad,{"aria-hidden":"true",children:`+${co(e)} `}),(0,i.jsx)(Pn,{id:Le("phoneNumber"),type:"tel",inputMode:"tel",autoComplete:"tel-national",value:t,onChange:s=>o({phoneNumber:hd({value:s.target.value,number:t,country:e})}),"aria-invalid":!!r,"aria-describedby":a})]})]})}),hd=({value:e,number:t,country:r})=>e.replace(/\D/g,"")===t.replace(/\D/g,"")?e:rr(r).input(e),gd={"about-you":{icon:ii,title:"Tell us about yourself",subtitle:"Enter your name exactly as it appears on your government ID."},contact:{icon:ri,title:"How can WisdomTree reach you?",subtitle:"WisdomTree requires these to open your account and may use them to contact you about it."},address:{icon:ei,title:"What is your home address?",subtitle:"Use the address where you live. PO boxes are not accepted."},identification:{icon:oi,title:"What is your Social Security number?",subtitle:"WisdomTree uses this to verify your identity and report your dividends to the IRS."}},Le=e=>`tmmf-kyc-${e}`,yd=e=>e.replace(/\w(?=(?:\W*\w){4})/g,"\u2022"),bd=e=>[e.slice(0,3),e.slice(3,5),e.slice(5,9)].filter(Boolean).join("-"),vd=h.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
`,Td=h.button`
  display: none;
`,wd=h.div`
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.25rem;

  > svg {
    flex-shrink: 0;
    color: ${g("--privy-color-icon-muted")};
    pointer-events: none;
  }

  && > select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    appearance: none;
    cursor: pointer;
  }
`,Cd=h.span`
  font-size: 1rem;
  line-height: 1.5rem;
  color: ${g("--privy-color-foreground")};
`,_d=h.div`
  display: flex;
  flex: 1;
  align-items: center;
  min-width: 0;
`,Ad=h.span`
  flex-shrink: 0;
  /* Keeps the trailing space, which separates the calling code from the number. */
  white-space: pre;
  font-size: 1rem;
  line-height: 1.5rem;
  color: ${g("--privy-color-foreground")};
`,Sd=({name:e,value:t,checked:r,onSelect:o,title:a})=>(0,i.jsxs)(xd,{$state:r?"checked":"unchecked",children:[(0,i.jsx)($d,{type:"radio",name:e,value:t,checked:r,onChange:o}),(0,i.jsx)(Nd,{children:a})]}),kd=h.div.attrs({role:"radiogroup"})`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
`,Ed={checked:Wr`
    border-color: ${g("--privy-color-border-interactive")};
    background-color: ${g("--privy-color-info-bg")};
    color: ${g("--privy-color-foreground-interactive")};
  `,unchecked:Wr`
    border-color: ${g("--privy-color-border-default")};
    background-color: ${g("--privy-color-background")};
    color: ${g("--privy-color-foreground")};
  `},Dd={checked:g("--privy-color-info-bg-hover"),unchecked:g("--privy-color-background-hover")},xd=h.label`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 100%;
    min-height: 3.5rem;
    padding: 0 1rem;
    border: 1px solid;
    border-radius: ${g("--privy-border-radius-xs")};
    cursor: pointer;
    transition:
      background-color 200ms ease,
      border-color 200ms ease;
    ${({$state:e})=>Ed[e]}
  }

  &:hover {
    background-color: ${({$state:e})=>Dd[e]};
  }

  &:has(input:focus-visible) {
    box-shadow: ${g("--privy-shadow-focus-ring")};
  }
`,$d=h.input`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`,Nd=h.span`
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5rem;
  text-align: center;
`,rs="Where does your money come from?",Id=({sourceOfFunds:e,error:t,onSelect:r,onContinue:o,onBack:a,onClose:s})=>(0,i.jsx)(H,{showBack:!0,onBack:a,showClose:!0,onClose:s,step:Ln("sourceOfFunds"),icon:ai,title:rs,subtitle:"Choose the main source. WisdomTree uses this to meet anti-money laundering rules.",primaryCta:{label:"Continue",onClick:o},children:(0,i.jsxs)($e,{children:[(0,i.jsx)(kd,{"aria-label":rs,children:ji.map((c=>(0,i.jsx)(Sd,{name:"tmmf-source-of-funds",value:c.value,checked:e===c.value,onSelect:()=>r(c.value),title:c.label},c.value)))}),t?(0,i.jsx)(ls,{role:"alert",children:t}):null]})}),Rd=({id:e,label:t,hint:r,value:o,onChange:a,suffix:s,decimals:c,error:u,autoFocus:m})=>{let{inputRef:b,displayValue:y,handleChange:v}=Od({value:o,onChange:a,decimals:c});return(0,i.jsx)(Wt,{id:e,label:t,hint:r,error:u,children:N=>(0,i.jsxs)(Ud,{$hasError:!!u,children:[(0,i.jsx)(Pn,{ref:b,id:e,type:"text",inputMode:"decimal",autoComplete:"off",placeholder:"0.00",value:y,onChange:v,autoFocus:m,"aria-invalid":!!u,"aria-describedby":N}),(0,i.jsx)(Fd,{"aria-hidden":"true",children:s})]})})},Od=({value:e,onChange:t,decimals:r})=>{let o=(0,P.useRef)(null),a=(0,P.useRef)(null),s=Ld(e);return(0,P.useLayoutEffect)((()=>{let c=o.current,u=a.current;if(a.current=null,!c||u===null||c.ownerDocument.activeElement!==c)return;let m=Md(s,u);c.setSelectionRange(m,m)})),{inputRef:o,displayValue:s,handleChange:c=>{let{value:u,selectionStart:m}=c.target;a.current=Pd(u.slice(0,m??u.length)),t(fi(u,r))}}},Ld=e=>{let[t="",...r]=e.split("."),o=t.replace(/\B(?=(\d{3})+(?!\d))/g,",");return r.length>0?`${o}.${r.join("")}`:o},Pd=e=>e.replace(/[^\d.]/g,"").length,Md=(e,t)=>{let r=0;for(let o=0;o<e.length;o++){if(r===t)return o;/[\d.]/.test(e.charAt(o))&&r++}return e.length},Ud=h(_r)`
  gap: 1.5rem;
  padding-right: 0.5rem;
`,Fd=h.span`
  flex-shrink: 0;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
  color: ${g("--privy-color-foreground")};
`,cs=({fee:e,asset:t,estimate:r,onInfo:o})=>{let a=e.value??(r===null?I:`${de(r)} ${t}`);return(0,i.jsx)(J,{label:e.label,value:e.positive?(0,i.jsx)(zd,{children:a}):a,onInfo:o,infoLabel:`About ${e.info.title}`})},zd=h.span`
  color: ${g("--privy-color-success-dark")};
`,us=({paidTo:e,onInfo:t})=>(0,i.jsxs)(Bd,{children:[(0,i.jsx)(Wd,{children:e.label}),(0,i.jsx)(Yd,{type:"button","aria-label":`About ${e.label}`,onClick:()=>t(e.info),children:(0,i.jsx)(xt,{size:16,strokeWidth:1.5,absoluteStrokeWidth:!0,"aria-hidden":"true"})})]}),Bd=h.div`
  display: flex;
  align-items: center;
  gap: 0.375rem;
`,Wd=h.span`
  && {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${g("--privy-color-foreground-2")};
    text-align: left;
  }
`,Yd=h.button`
  && {
    display: flex;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${g("--privy-border-radius-full")};
    background: none;
    color: ${g("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:hover {
    color: ${g("--privy-color-icon-muted-hover")};
  }

  &&:focus-visible {
    box-shadow: ${g("--privy-shadow-focus-ring")};
  }
`,Hd=({copy:e,side:t,orderType:r,amount:o,available:a,navUsd:s,tradeTerms:c,minimumAmount:u,onAmountChange:m,onOrderTypeChange:b,onReview:y,onRetryBalance:v,onBack:N,onClose:ee})=>{let{infoSheet:k,showInfo:O}=Rn();if(k)return k;let{fee:L}=e,K=$i({amount:o,available:a,asset:e.sendAsset,minimum:u}),fe=a.status==="ready"?an(a.value):I,re=a.status==="error",ne=un({tradeTerms:c,side:t,orderType:r}),te=ln({side:t,orderType:r,amount:o,navUsd:s,terms:ne});return(0,i.jsx)(H,{showBack:!0,onBack:N,showClose:!0,onClose:ee,icon:e.icon,title:e.amount.title,subtitle:e.amount.subtitle,primaryCta:re?{label:"Try again",onClick:v}:{label:e.amount.cta,onClick:y,disabled:!sn({amount:o,available:a,minimum:u})},children:(0,i.jsxs)($e,{children:[(0,i.jsx)(Rd,{id:"tmmf-trade-amount",label:"Amount",hint:`Balance: ${fe} ${e.sendAsset}`,value:o,onChange:m,suffix:e.sendAsset,decimals:xi,error:K,autoFocus:!0}),re?(0,i.jsx)(di,{role:"alert",children:"We could not read your balance. Try again."}):null,(0,i.jsxs)(tt,{children:[L?(0,i.jsx)(cs,{fee:L,asset:e.receiveAsset,estimate:cn({side:t,orderType:r,amount:o,navUsd:s,terms:ne}),onInfo:()=>O(L.info)}):null,(0,i.jsx)(J,{label:"You receive",value:te===null?I:`${de(te)} ${e.receiveAsset}`,onInfo:()=>O(e.info.receive)})]}),(0,i.jsxs)(Gd,{children:[(0,i.jsxs)(Vd,{children:[(0,i.jsx)(jd,{children:e.amount.instantLabel}),(0,i.jsx)(Xd,{children:e.amount.instantDescription})]}),(0,i.jsx)(yi,{checked:r==="secondary",onChange:be=>b(be?"secondary":"primary"),"aria-label":e.amount.instantLabel})]}),(0,i.jsx)(us,{paidTo:e.paidTo,onInfo:O}),(0,i.jsx)(fr,{collapsible:e.collapsibleDisclosures})]})})},Gd=h.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.25rem 0;
  text-align: left;
`,Vd=h.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`,jd=h.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${g("--privy-color-foreground")};
`,Xd=h.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${g("--privy-color-foreground-2")};
`,Kd=({copy:e,side:t,orderType:r,amount:o,navUsd:a,tradeTerms:s,navDate:c,onConfirm:u,onBack:m,onClose:b})=>{let{infoSheet:y,showInfo:v}=Rn();if(y)return y;let{fee:N}=e,ee=de(o),k=e.info.send,O=un({tradeTerms:s,side:t,orderType:r}),L=ln({side:t,orderType:r,amount:o,navUsd:a,terms:O});return(0,i.jsx)(H,{showBack:!0,onBack:m,showClose:!0,onClose:b,icon:Gr,title:e.confirm.title,subtitle:e.confirm.subtitle,primaryCta:{label:e.confirm.cta,onClick:u},children:(0,i.jsxs)($e,{children:[(0,i.jsxs)(tt,{children:[(0,i.jsx)(J,{label:e.confirm.sendLabel,value:`${ee} ${e.sendAsset}`,onInfo:k?()=>v(k(ee)):void 0}),(0,i.jsx)(J,{label:"NAV per share",value:a?Qe(a):I,onInfo:()=>v(e.info.nav(c))}),N?(0,i.jsx)(cs,{fee:N,asset:e.receiveAsset,estimate:cn({side:t,orderType:r,amount:o,navUsd:a,terms:O}),onInfo:()=>v(N.info)}):null,(0,i.jsx)(J,{label:"Settles",value:e.confirm.settles,onInfo:()=>v(e.info.settles)}),(0,i.jsx)(J,{label:"You receive",value:L===null?I:`${de(L)} ${e.receiveAsset}`,onInfo:()=>v(e.info.receive)})]}),(0,i.jsx)(Ge,{$align:t==="buy"&&r==="primary"?"center":"left",children:e.confirm.disclosure}),e.confirm.showPaidTo?(0,i.jsx)(us,{paidTo:e.paidTo,onInfo:v}):null,(0,i.jsx)(fr,{confirmButtonLabel:e.confirm.cta,collapsible:e.collapsibleDisclosures})]})})},ds=({copy:e,orderFailed:t,onRetry:r,onClose:o})=>{let a=t?e.error.failed:e.error.notPlaced;return(0,i.jsx)(H,{showClose:!0,onClose:o,icon:$t,iconVariant:"error",title:a.title,subtitle:a.subtitle,primaryCta:{label:"Try again",onClick:r},secondaryCta:{label:"Close",onClick:o}})},ms=({copy:e,navUsd:t,amount:r,order:o,heading:a,onBack:s,onDone:c,onClose:u})=>{let m=Mt(o,{navUsd:t}),b=m.received??m.expectedDelivery,y=b?de(b):null;return(0,i.jsx)(H,{showBack:!!s,onBack:s,showClose:!0,onClose:u,icon:e.icon,title:a?.title??e.pending.title,subtitle:a?.subtitle??e.pending.subtitle,primaryCta:{label:"Done",onClick:c},children:(0,i.jsx)(On,{items:[{title:e.pending.sentTitle,description:e.pending.sentDescription(r?de(r):I),status:m.sent?"complete":"incomplete"},{title:e.pending.settleTitle,description:e.pending.settleDescription,status:m.settled?"complete":"incomplete"},{title:e.pending.deliveredTitle,description:e.pending.deliveredDescription(y),status:m.delivered?"complete":"incomplete"}]})})},qd=({copy:e})=>(0,i.jsx)(H,{showClose:!1,icon:(0,i.jsx)(pr,{}),iconVariant:"logo",title:e.submitting.title,subtitle:e.submitting.subtitle}),ps=({copy:e,amount:t,order:r,apy:o,available:a,onViewBalance:s,onDone:c})=>{let{infoSheet:u,showInfo:m}=Rn();if(u)return u;let{received:b}=Mt(r),y=b?de(b):null;return(0,i.jsx)(H,{showClose:!0,onClose:c,icon:Vr,iconVariant:"success",title:e.success.title,subtitle:e.success.subtitle({sent:de(t),received:y}),primaryCta:s?{label:"View balance",onClick:s}:{label:"Done",onClick:c},secondaryCta:s?{label:"Done",onClick:c}:void 0,children:(0,i.jsxs)($e,{children:[(0,i.jsxs)(tt,{children:[(0,i.jsx)(J,{label:e.success.sentLabel,value:`${de(t)} ${e.sendAsset}`}),(0,i.jsx)(J,{label:e.success.receivedLabel,value:y?`${y} ${e.receiveAsset}`:I}),e.success.lastRow==="apy"?(0,i.jsx)(J,{label:"Current APY",value:o??I,onInfo:()=>m(e.info.apy)}):(0,i.jsx)(J,{label:"Remaining balance",value:a.status==="ready"?`${de(Ri(a.value,t))} ${e.sendAsset}`:I})]}),(0,i.jsx)(fr,{collapsible:e.collapsibleDisclosures})]})})},Zd=()=>{},In=0,Jd=e=>({email:e?.email?.address??e?.google?.email??e?.apple?.email,phone:e?.phone?.number}),Cr=e=>ar(e?.seven_day_effective_yield),Qd=({state:e,target:t,signUpProgress:r,trade:o,balance:a,fundDetails:s,kycDraft:c,kycAgreements:u,kycContact:m,appName:b,onClose:y})=>sr(e)?(0,i.jsx)(tm,{state:e,fund:t.fund,trade:o,fundDetails:s,onBackToBalance:a?Ft:void 0,onClose:y}):nm(e)?(0,i.jsx)(rm,{state:e,fund:t.fund,balance:a??{status:"loading"},fundDetails:s,onBackToBalance:a?Ft:void 0,onClose:y}):(0,i.jsx)(em,{state:e,signUpProgress:r,fundDetails:s,kycDraft:c,kycAgreements:u,kycContact:m,appName:b,onClose:y}),em=({state:e,signUpProgress:t,fundDetails:r,kycDraft:o,kycAgreements:a,kycContact:s,appName:c,onClose:u})=>{let m=(0,i.jsx)(td,{agreements:a,onRetryAgreements:()=>{ss()},readAgreementText:od,onContinue:()=>Ji(s),onBack:lr,onClose:u});switch(e.step){case"sign-up-intro":return(0,i.jsx)(ju,{apy:Cr(r),sevenDayApy:ar(r?.seven_day_yield),onContinue:qi,onClose:u});case"sign-up-requirements":return m;case"sign-up-form":return o?(0,i.jsx)(md,{page:e.page,draft:o,errors:e.errors,onChange:fn,onContinue:()=>Qi(),onBack:lr,onClose:u}):m;case"sign-up-source-of-funds":return(0,i.jsx)(Id,{sourceOfFunds:o?.sourceOfFunds??null,error:e.error,onSelect:ea,onContinue:()=>ta(),onBack:lr,onClose:u});case"sign-up-in-review":return(0,i.jsx)(Vu,{appName:c,progress:t,onDone:u});case"sign-up-approved":return(0,i.jsx)(Ou,{apy:Cr(r),onBuy:()=>Ut("buy"),onClose:u});case"sign-up-not-approved":return(0,i.jsx)(Ku,{reasons:e.reasons,onClose:u});case"sign-up-action-required":return(0,i.jsx)(Ru,{onClose:u});case"sign-up-loading":return(0,i.jsx)(es,{reason:"loading",onClose:u});case"sign-up-submitting":return(0,i.jsx)(es,{reason:"submitting",onClose:u});case"sign-up-error":return(0,i.jsx)(Lu,{failed:e.retry,error:e.error,onRetry:na,onEditDetails:e.retry==="submit"?ra:void 0,onClose:u});default:return null}},tm=({state:e,fund:t,trade:r,fundDetails:o,onBackToBalance:a,onClose:s})=>{let c=bn({side:e.side,orderType:e.orderType,fund:t,fundDetails:o,order:"order"in e?e.order:null});switch(e.step){case"trade-amount":return(0,i.jsx)(Hd,{copy:c,side:e.side,orderType:e.orderType,amount:e.amount,available:r.available,navUsd:o?.nav_usd??null,tradeTerms:o?.trade_terms??null,minimumAmount:on({side:e.side,fundDetails:o}),onAmountChange:Pi,onOrderTypeChange:Oi,onReview:Mi,onRetryBalance:Li,onBack:a??s,onClose:s});case"trade-confirm":return(0,i.jsx)(Kd,{copy:c,side:e.side,orderType:e.orderType,amount:e.amount,navUsd:o?.nav_usd??null,tradeTerms:o?.trade_terms??null,navDate:o?.nav_date??null,onConfirm:()=>{Ui()},onBack:zi,onClose:s});case"trade-submitting":return(0,i.jsx)(qd,{copy:c});case"trade-pending":return(0,i.jsx)(ms,{copy:c,navUsd:o?.nav_usd??null,amount:e.amount,order:e.order,onDone:s,onClose:s});case"trade-success":return(0,i.jsx)(ps,{copy:c,amount:e.amount,order:e.order,apy:Cr(o),available:r.available,onViewBalance:Bi,onDone:s});case"trade-error":return(0,i.jsx)(ds,{copy:c,orderFailed:e.error instanceof Rt&&e.error.order.status==="failed",onRetry:Fi,onClose:s});default:return null}},rm=({state:e,fund:t,balance:r,fundDetails:o,onBackToBalance:a,onClose:s})=>{switch(e.step){case"balance":return(0,i.jsx)(Tu,{balance:r,fund:t,sevenDayYield:o?.seven_day_yield??null,distributionSchedule:o?.distribution_schedule??null,onBuy:()=>Ut("buy"),onSell:()=>Ut("sell"),onShowDividends:Wi,onCheckStatus:c=>{Yi(c)},onRetry:()=>{pn()},onClose:s});case"balance-dividends":return(0,i.jsx)($u,{position:r.status==="ready"?r.value:null,fund:t,sevenDayYield:o?.seven_day_yield??null,distributionSchedule:o?.distribution_schedule??null,onDone:Ft,onBack:Ft,onClose:s});case"order-status":{let{order:c}=e,u=Tn(c,t),m=c.requested.amount;return c.status==="succeeded"?(0,i.jsx)(ps,{copy:u,amount:m,order:c,apy:Cr(o),available:{status:"loading"},onViewBalance:a,onDone:a??s}):c.status==="rejected"||c.status==="failed"?(0,i.jsx)(ds,{copy:u,orderFailed:c.status==="failed",onRetry:()=>Ut(c.type==="tmmf_deposit"?"buy":"sell"),onClose:s}):(0,i.jsx)(ms,{copy:u,navUsd:o?.nav_usd??null,amount:m,order:c,heading:{title:u.status.title,subtitle:u.status.subtitle(bo({unixSeconds:Date.parse(c.created_at)/1e3}))},onBack:a,onDone:a??s,onClose:s})}default:return null}},nm=e=>e.step==="balance"||e.step==="balance-dividends"||e.step==="order-status",op={component:()=>{let{onUserCloseViaDialogOrKeybindRef:e}=Co(),t=we(),r=wo(),{user:o}=_o(),a=t?.close,s=(0,P.useRef)(t?.flowId);s.current=t?.flowId;let c=!(t&&(b=t.state,b.step==="trade-submitting"||b.step==="sign-up-submitting")),u=(0,P.useRef)(null),m=(0,P.useCallback)((O=>{u.current=O}),[]);var b;(0,P.useEffect)((()=>{e.current=a?c?()=>u.current?u.current():a?.():Zd:null}),[e,a,c]),(0,P.useEffect)((()=>(In+=1,()=>{In-=1;let O=s.current;setTimeout((()=>{let L=we.getState();In===0&&L&&L.flowId===O&&L.close()}),0)})),[]);let y=t?.state.step,v=t?.state.step==="sign-up-form"?t.state.page:null;(0,P.useEffect)((()=>{let O=document.getElementById("privy-modal-content");O&&(O.scrollTop=0)}),[t?.flowId,y,v]);let N=t?.flowId,ee=t?.state.step==="sign-up-in-review";(0,P.useEffect)((()=>{if(!ee)return;let O=new AbortController;return ia(O.signal),()=>O.abort()}),[N,ee]);let k=!!t&&ur(t.state)&&cr(t.state,t.kycDraft).step==="sign-up-requirements";return(0,P.useEffect)((()=>{k&&ss()}),[N,k]),t?t.fundLoading||t.state.step==="trade-amount"&&t.trade.available.status==="loading"?(0,i.jsx)(is,{onClose:t.close}):(0,i.jsx)(ns.Provider,{value:m,children:(0,i.jsx)(Qd,{state:t.state,target:t.target,signUpProgress:t.signUpProgress,trade:t.trade,balance:t.balance,fundDetails:t.fundDetails,kycDraft:t.kycDraft,kycAgreements:t.kycAgreements??{status:"loading"},kycContact:Jd(o),appName:r.name,onClose:t.close})}):null}};export{op as default};
/*! Bundled license information:

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
