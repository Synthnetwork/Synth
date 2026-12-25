import{a as V,b as z,c as O,d as R}from"./c-XJWG4JKV.js";import"./c-3KVBQJV3.js";import{a as Y}from"./c-A254FL2Z.js";import"./c-MHF47EUC.js";import{b as P}from"./c-UNO6PMSK.js";import{a as h}from"./c-QUSS6PAF.js";import"./c-Q4HPCZR4.js";import{R as F,e as I,n as j,y as W}from"./c-EPLIPIT5.js";import"./c-WUMLNPWB.js";import"./c-QD5JF32L.js";import{a as D}from"./c-PMKBNU7H.js";import{b}from"./c-WYA3SCOG.js";import{a as ee}from"./c-MSRLLTAN.js";import{ma as B,ob as _,qb as L}from"./c-MOTSVLS2.js";import{a as Q,b as Z}from"./c-2CTPSTU7.js";import"./c-6PQBVLMM.js";import"./c-RF3DRF3O.js";import"./c-CRWM3P7L.js";import"./c-EUGSUQFV.js";import"./c-WM7IQ7DV.js";import"./c-2UI7D5S2.js";import"./c-2TJENGUN.js";import"./c-CNH33RY7.js";import"./c-XQLHJJO4.js";import"./c-U3KQ7LXG.js";import"./c-LXIBWS6U.js";import"./c-ALZEACAI.js";import"./c-4PZHZIAN.js";import{e as U}from"./c-WVX3PNMJ.js";var t=U(Z(),1),u=U(Q(),1);var $=U(ee(),1);var te=e=>{try{return e.location.origin}catch{return}},re=({data:e,onClose:a})=>(0,t.jsx)(h,{showClose:!0,onClose:a,title:"Initiate bank transfer",subtitle:"Use the details below to complete a bank transfer from your bank.",primaryCta:{label:"Done",onClick:a},watermark:!1,footerText:"Exchange rates and fees are set when you authorize and determine the amount you receive. You'll see the applicable rates and fees for your transaction separately",children:(0,t.jsx)(se,{children:(V[e.deposit_instructions.asset]||[]).map((([n,g],y)=>{let f=e.deposit_instructions[n];if(!f||Array.isArray(f))return null;let p=n==="asset"?f.toUpperCase():f,i=p.length>100?`${p.slice(0,9)}...${p.slice(-9)}`:p;return(0,t.jsxs)(oe,{children:[(0,t.jsx)(ae,{children:g}),(0,t.jsx)(P,{value:p,includeChildren:$.isMobile,children:(0,t.jsx)(ne,{children:i})})]},y)}))})}),se=b.ol`
  border-color: var(--privy-color-border-default);
  border-width: 1px;
  border-radius: var(--privy-border-radius-mdlg);
  border-style: solid;
  display: flex;
  flex-direction: column;

  && {
    padding: 0 1rem;
  }
`,oe=b.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;

  &:not(:first-of-type) {
    border-top: 1px solid var(--privy-color-border-default);
  }

  & > {
    :nth-child(1) {
      flex-basis: 30%;
    }

    :nth-child(2) {
      flex-basis: 60%;
    }
  }
`,ae=b.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-variant-numeric: lining-nums proportional-nums;
  font-feature-settings: 'calt' off;

  /* text-xs/font-regular */
  font-size: 0.75rem;
  font-style: normal;
  font-weight: 400;
  line-height: 1.125rem; /* 150% */

  text-align: left;
  flex-shrink: 0;
`,ne=b.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-feature-settings: 'calt' off;

  /* text-sm/font-medium */
  font-size: 0.875rem;
  font-style: normal;
  font-weight: 500;
  line-height: 1.375rem; /* 157.143% */

  text-align: right;
  word-break: break-all;
`,ie=({onClose:e})=>(0,t.jsx)(h,{showClose:!0,onClose:e,icon:j,iconVariant:"error",title:"Something went wrong",subtitle:"We couldn't complete account setup. This isn't caused by anything you did.",primaryCta:{label:"Close",onClick:e},watermark:!0}),ce=({onClose:e,reason:a})=>{let n=a?a.charAt(0).toLowerCase()+a.slice(1):void 0;return(0,t.jsx)(h,{showClose:!0,onClose:e,icon:j,iconVariant:"error",title:"Identity verification failed",subtitle:n?`We can't complete identity verification because ${n}. Please try again or contact support for assistance.`:"We couldn't verify your identity. Please try again or contact support for assistance.",primaryCta:{label:"Close",onClick:e},watermark:!0})},le=({onClose:e,email:a})=>(0,t.jsx)(h,{showClose:!0,onClose:e,icon:W,title:"Identity verification in progress",subtitle:"We're waiting for Persona to approve your identity verification. This usually takes a few minutes, but may take up to 24 hours.",primaryCta:{label:"Done",onClick:e},watermark:!0,children:(0,t.jsxs)(Y,{theme:"light",children:["You'll receive an email at ",a," once approved with instructions for completing your deposit."]})}),ue=({onClose:e,onAcceptTerms:a,isLoading:n})=>(0,t.jsx)(h,{showClose:!0,onClose:e,icon:F,title:"Verify your identity to continue",subtitle:"Finish verification with Persona \u2014 it takes just a few minutes and requires a government ID.",helpText:(0,t.jsxs)(t.Fragment,{children:[`This app uses Bridge to securely connect accounts and move funds. By clicking "Accept," you agree to Bridge's`," ",(0,t.jsx)("a",{href:"https://www.bridge.xyz/legal",target:"_blank",rel:"noopener noreferrer",children:"Terms of Service"})," ","and"," ",(0,t.jsx)("a",{href:"https://www.bridge.xyz/legal/row-privacy-policy/bridge-building-limited",target:"_blank",rel:"noopener noreferrer",children:"Privacy Policy"}),"."]}),primaryCta:{label:"Accept and continue",onClick:a,loading:n},watermark:!0}),de=({onClose:e})=>(0,t.jsx)(h,{showClose:!0,onClose:e,icon:I,iconVariant:"success",title:"Identity verified successfully",subtitle:"We've successfully verified your identity. Now initiate a bank transfer to view instructions.",primaryCta:{label:"Initiate bank transfer",onClick:()=>{},loading:!0},watermark:!0}),me=({opts:e,onClose:a,onBack:n,onEditSourceAsset:g,onSelectAmount:y,isLoading:f})=>(0,t.jsxs)(h,{showClose:!0,onClose:a,showBack:!!n,onBack:n,headerTitle:`Buy ${e.destination.asset.toLocaleUpperCase()}`,primaryCta:{label:"Continue",onClick:y,loading:f},watermark:!0,children:[(0,t.jsx)(z,{currency:e.source.selectedAsset,inputMode:"decimal",autoFocus:!0}),(0,t.jsx)(O,{selectedAsset:e.source.selectedAsset,onEditSourceAsset:g})]}),pe=({onClose:e,onBack:a,onAcceptTerms:n,onSelectAmount:g,onSelectSource:y,onEditSourceAsset:f,opts:p,state:i,email:A,isLoading:k})=>i.status==="select-amount"?(0,t.jsx)(me,{onClose:e,onBack:a,onSelectAmount:g,onEditSourceAsset:f,opts:p,isLoading:k}):i.status==="select-source-asset"?(0,t.jsx)(R,{onSelectSource:y,opts:p,isLoading:k}):i.status==="kyc-prompt"?(0,t.jsx)(ue,{onClose:e,onAcceptTerms:n,opts:p,isLoading:k}):i.status==="kyc-incomplete"?(0,t.jsx)(le,{onClose:e,email:A}):i.status==="kyc-success"?(0,t.jsx)(de,{onClose:e}):i.status==="kyc-error"?(0,t.jsx)(ce,{onClose:e,reason:i.reason}):i.status==="account-details"?(0,t.jsx)(re,{onClose:e,data:i.data}):i.status==="create-customer-error"||i.status==="get-customer-error"?(0,t.jsx)(ie,{onClose:e}):null,fe=new Set(["select-amount","select-source-asset","kyc-prompt","kyc-success"]),xe={component:()=>{let{user:e}=L(),{data:a,onUserCloseViaDialogOrKeybindRef:n}=_();if(!a?.FundWithBankDepositScreen)throw Error("Missing data");let{onSuccess:g,onFailure:y,onBack:f,opts:p,createOrUpdateCustomer:i,getCustomer:A,getOrCreateVirtualAccount:k}=a.FundWithBankDepositScreen,[d,T]=(0,u.useState)(p),[w,s]=(0,u.useState)({status:"select-amount"}),[S,l]=(0,u.useState)(null),[K,o]=(0,u.useState)(!1),v=(0,u.useRef)(null),M=(0,u.useCallback)((async()=>{let r;o(!0),l(null);try{r=await A({kycRedirectUrl:window.location.origin})}catch(c){if(!c||typeof c!="object"||!("status"in c)||c.status!==404)return s({status:"get-customer-error"}),l(c),void o(!1)}if(!r)try{r=await i({hasAcceptedTerms:!1,kycRedirectUrl:window.location.origin})}catch(c){return s({status:"create-customer-error"}),l(c),void o(!1)}if(!r)return s({status:"create-customer-error"}),l(Error("Unable to create customer")),void o(!1);if(r.status==="not_started"&&r.kyc_url)return s({status:"kyc-prompt",kycUrl:r.kyc_url}),void o(!1);if(r.status==="not_started")return s({status:"get-customer-error"}),l(Error("Unexpected user state")),void o(!1);if(r.status==="rejected")return s({status:"kyc-error",reason:r.rejection_reasons?.[0]?.reason}),l(Error("User KYC rejected.")),void o(!1);if(r.status==="incomplete")return s({status:"kyc-incomplete"}),void o(!1);if(r.status!=="active")return s({status:"get-customer-error"}),l(Error("Unexpected user state")),void o(!1);r.status;try{let c=await k({destination:d.destination,provider:d.provider,source:{asset:d.source.selectedAsset}});s({status:"account-details",data:c})}catch(c){return s({status:"create-customer-error"}),l(c),void o(!1)}}),[d]),q=(0,u.useCallback)((async()=>{if(l(null),o(!0),w.status!=="kyc-prompt")return l(Error("Unexpected state")),void o(!1);let r=D({location:w.kycUrl});try{await i({hasAcceptedTerms:!0})}catch(m){return r&&!r.closed&&r.close(),s({status:"create-customer-error"}),l(m),void o(!1)}if(!r)return l(Error("Unable to begin kyc flow.")),o(!1),void s({status:"create-customer-error"});v.current=new AbortController;let c=await(async(m,X)=>{let E=await B({operation:async()=>({done:te(m)===window.location.origin,closed:m.closed}),until:({done:G,closed:J})=>G||J,delay:0,interval:500,attempts:360,signal:X});return E.status==="aborted"?(m.close(),{status:"aborted"}):E.status==="max_attempts"?{status:"timeout"}:E.result.done?(m.close(),{status:"redirected"}):{status:"closed"}})(r,v.current.signal);if(c.status==="aborted")return;if(c.status==="closed")return void o(!1);c.status;let C=await B({operation:()=>A({}),until:m=>m.status==="active"||m.status==="rejected",delay:0,interval:2e3,attempts:60,signal:v.current.signal});if(C.status!=="aborted"){if(C.status==="max_attempts")return s({status:"kyc-incomplete"}),void o(!1);if(C.status,C.result.status==="rejected")return s({status:"kyc-error",reason:C.result.rejection_reasons?.[0]?.reason}),l(Error("User KYC rejected.")),void o(!1);if(C.result.status!=="active")return s({status:"kyc-incomplete"}),void o(!1);r.closed||r.close(),C.result.status;try{s({status:"kyc-success"});let m=await k({destination:d.destination,provider:d.provider,source:{asset:d.source.selectedAsset}});s({status:"account-details",data:m})}catch(m){s({status:"create-customer-error"}),l(m)}finally{o(!1)}}}),[s,l,o,i,k,w,d,v]),H=(0,u.useCallback)((r=>{s({status:"select-amount"}),T({...d,source:{...d.source,selectedAsset:r}})}),[s,T]),N=(0,u.useCallback)((()=>{s({status:"select-source-asset"})}),[s]),x=(0,u.useCallback)((async()=>{v.current?.abort(),(({opts:r,status:c})=>!(!r.rejectOnEarlyExit&&!r.showBackButton)&&fe.has(c))({opts:d,status:w.status})?y(Error("User cancelled funding")):S?y(S):await g()}),[S,v,y,g,d,w.status]);return(0,u.useEffect)((()=>(n.current=x,()=>{n.current===x&&(n.current=null)})),[x,n]),(0,t.jsx)(pe,{onClose:x,onBack:f,opts:d,state:w,isLoading:K,email:e.email.address,onAcceptTerms:q,onSelectAmount:M,onSelectSource:H,onEditSourceAsset:N})}};export{xe as FundWithBankDepositScreen,xe as default};
