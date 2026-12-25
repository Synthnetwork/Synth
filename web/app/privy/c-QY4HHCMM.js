import{a as b,b as g,d as u}from"./c-FKRRX72F.js";import{c as v}from"./c-75DPRQFX.js";import{a as y}from"./c-MJZ3YB3A.js";import{f as p}from"./c-Z3722RWK.js";import{b as n}from"./c-WYA3SCOG.js";import{kb as m}from"./c-MOTSVLS2.js";import{a as j,b as T}from"./c-2CTPSTU7.js";import{e as x}from"./c-WVX3PNMJ.js";var e=x(T(),1);var d=x(j(),1);var f=({label:i,children:r,valueStyles:t})=>(0,e.jsxs)(z,{children:[(0,e.jsx)("div",{children:i}),(0,e.jsx)(C,{style:{...t},children:r})]}),z=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;

  > :first-child {
    color: var(--privy-color-foreground-3);
    text-align: left;
  }

  > :last-child {
    color: var(--privy-color-foreground-2);
    text-align: right;
  }
`,C=n.div`
  font-size: 14px;
  line-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--privy-border-radius-full);
  background-color: var(--privy-color-background-2);
  padding: 4px 8px;
`,F=({gas:i,tokenPrice:r,tokenSymbol:t})=>(0,e.jsxs)(p,{style:{paddingBottom:"12px"},children:[(0,e.jsxs)(w,{children:[(0,e.jsx)(P,{children:"Est. Fees"}),(0,e.jsx)("div",{children:(0,e.jsx)(g,{weiQuantities:[BigInt(i)],tokenPrice:r,tokenSymbol:t})})]}),r&&(0,e.jsx)(k,{children:`${v(BigInt(i),t)}`})]}),Q=({value:i,gas:r,tokenPrice:t,tokenSymbol:o})=>{let l=BigInt(i??0)+BigInt(r);return(0,e.jsxs)(p,{children:[(0,e.jsxs)(w,{children:[(0,e.jsx)(P,{children:"Total (including fees)"}),(0,e.jsx)("div",{children:(0,e.jsx)(g,{weiQuantities:[BigInt(i||0),BigInt(r)],tokenPrice:t,tokenSymbol:o})})]}),t&&(0,e.jsx)(k,{children:v(l,o)})]})},w=n.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-top: 4px;
`,k=n.div`
  display: flex;
  flex-direction: row;
  height: 12px;

  font-size: 12px;
  line-height: 12px;
  color: var(--privy-color-foreground-3);
  font-weight: 400;
`,P=n.div`
  font-size: 14px;
  line-height: 22.4px;
  font-weight: 400;
`,a=(0,d.createContext)(void 0),c=(0,d.createContext)(void 0),V=({defaultValue:i,children:r})=>{let[t,o]=(0,d.useState)(i||null);return(0,e.jsx)(a.Provider,{value:{activePanel:t,togglePanel:l=>{o(t===l?null:l)}},children:(0,e.jsx)(H,{children:r})})},W=({value:i,children:r})=>{let{activePanel:t,togglePanel:o}=(0,d.useContext)(a),l=t===i;return(0,e.jsx)(c.Provider,{value:{onToggle:()=>o(i),value:i},children:(0,e.jsx)(J,{isActive:l?"true":"false","data-open":String(l),children:r})})},$=({children:i})=>{let{activePanel:r}=(0,d.useContext)(a),{onToggle:t,value:o}=(0,d.useContext)(c),l=r===o;return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsxs)(L,{onClick:t,"data-open":String(l),children:[(0,e.jsx)(G,{children:i}),(0,e.jsx)(M,{isactive:l?"true":"false",children:(0,e.jsx)(y,{height:"16px",width:"16px",strokeWidth:"2"})})]}),(0,e.jsx)(q,{})]})},D=({children:i})=>{let{activePanel:r}=(0,d.useContext)(a),{value:t}=(0,d.useContext)(c);return(0,e.jsx)(K,{"data-open":String(r===t),children:(0,e.jsx)(S,{children:i})})},E=({children:i})=>{let{activePanel:r}=(0,d.useContext)(a),{value:t}=(0,d.useContext)(c);return(0,e.jsx)(S,{children:typeof i=="function"?i({isActive:r===t}):i})},H=n.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 8px;
`,L=n.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  cursor: pointer;
  padding-bottom: 8px;
`,q=n.div`
  width: 100%;

  && {
    border-top: 1px solid;
    border-color: var(--privy-color-foreground-4);
  }
  padding-bottom: 12px;
`,G=n.div`
  font-size: 14px;
  font-weight: 500;
  line-height: 19.6px;
  width: 100%;
  padding-right: 8px;
`,J=n.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  padding: 12px;

  && {
    border: 1px solid;
    border-color: var(--privy-color-foreground-4);
    border-radius: var(--privy-border-radius-md);
  }
`,K=n.div`
  position: relative;
  overflow: hidden;
  transition: max-height 25ms ease-out;

  &[data-open='true'] {
    max-height: 700px;
  }

  &[data-open='false'] {
    max-height: 0;
  }
`,S=n.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 auto;
  min-height: 1px;
`,M=n.div`
  transform: ${i=>i.isactive==="true"?"rotate(180deg)":"rotate(0deg)"};
`,ee=({from:i,to:r,txn:t,transactionInfo:o,tokenPrice:l,gas:s,tokenSymbol:h})=>{let I=BigInt(t?.value||0);return(0,e.jsx)(V,{...m().render.standalone?{defaultValue:"details"}:{},children:(0,e.jsxs)(W,{value:"details",children:[(0,e.jsx)($,{children:(0,e.jsxs)(N,{children:[(0,e.jsx)("div",{children:o?.title||"Details"}),(0,e.jsx)(O,{children:(0,e.jsx)(b,{weiQuantities:[I],tokenPrice:l,tokenSymbol:h})})]})}),(0,e.jsxs)(D,{children:[(0,e.jsx)(f,{label:"From",children:(0,e.jsx)(u,{walletAddress:i,chainId:t.chainId||1,chainType:"ethereum"})}),(0,e.jsx)(f,{label:"To",children:(0,e.jsx)(u,{walletAddress:r,chainId:t.chainId||1,chainType:"ethereum"})}),o&&o.action&&(0,e.jsx)(f,{label:"Action",children:o.action}),s&&(0,e.jsx)(F,{value:t.value,gas:s,tokenPrice:l,tokenSymbol:h})]}),(0,e.jsx)(E,{children:({isActive:B})=>(0,e.jsx)(Q,{value:t.value,displayFee:B,gas:s||"0x0",tokenPrice:l,tokenSymbol:h})})]})})},N=n.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`,O=n.div`
  flex-shrink: 0;
  padding-left: 8px;
`;export{ee as a};
