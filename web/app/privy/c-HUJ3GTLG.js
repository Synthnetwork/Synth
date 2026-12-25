import{a as P}from"./c-CWQZSZHX.js";import{a as C}from"./c-P2CPYPWU.js";import{a as V}from"./c-6ON4V4XE.js";import{a as q}from"./c-F4USQCMG.js";import{a as W}from"./c-DNREKZOQ.js";import{a as j}from"./c-QUSS6PAF.js";import"./c-Q4HPCZR4.js";import{e as M,p as z}from"./c-EPLIPIT5.js";import"./c-WUMLNPWB.js";import{d as B}from"./c-QD5JF32L.js";import"./c-ATH57HLJ.js";import"./c-V2DQBSRK.js";import"./c-LSQBXDLK.js";import"./c-ZKXNN4N2.js";import"./c-3RWNX7T6.js";import"./c-IKAGQ6K7.js";import"./c-OZCT2YNN.js";import"./c-J5GJR3LJ.js";import"./c-TCR5EKNX.js";import"./c-3IT6FNHG.js";import"./c-PMKBNU7H.js";import"./c-IMHGDYKL.js";import{b as i,f as D}from"./c-WYA3SCOG.js";import"./c-7PGPVD7D.js";import"./c-7ZGHWIWF.js";import"./c-VZJP75HL.js";import"./c-QPYGHW47.js";import"./c-WOWDUCZ3.js";import{a as Z}from"./c-MSRLLTAN.js";import"./c-NKTX6ZWC.js";import"./c-E5OWIJWY.js";import{h as l,l as $}from"./c-4Y4CJC32.js";import"./c-PDHXX7TC.js";import{Wa as N,kb as R,ob as I,qb as U}from"./c-MOTSVLS2.js";import{a as Y,b as G}from"./c-2CTPSTU7.js";import"./c-FKNR4ZMH.js";import"./c-6PQBVLMM.js";import"./c-53AXPONR.js";import"./c-OMOOIJYH.js";import"./c-6VAVPCR6.js";import"./c-R3RNTFX6.js";import"./c-RF3DRF3O.js";import"./c-CRWM3P7L.js";import"./c-EUGSUQFV.js";import"./c-WM7IQ7DV.js";import"./c-2UI7D5S2.js";import"./c-2TJENGUN.js";import"./c-CNH33RY7.js";import"./c-XQLHJJO4.js";import"./c-U3KQ7LXG.js";import"./c-LXIBWS6U.js";import"./c-ALZEACAI.js";import"./c-4PZHZIAN.js";import{e as _}from"./c-WVX3PNMJ.js";var e=_(G(),1),s=_(Y(),1),y=_(Z(),1);var ee=i.div`
  width: 100%;
`,re=i.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem;
  height: 56px;
  background: ${r=>r.$disabled?"var(--privy-color-background-2)":"var(--privy-color-background)"};
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: var(--privy-border-radius-md);

  &:hover {
    border-color: ${r=>r.$disabled?"var(--privy-color-foreground-4)":"var(--privy-color-foreground-3)"};
  }
`,te=i.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
`,H=i.span`
  display: block;
  font-size: 16px;
  line-height: 24px;
  color: ${r=>r.$disabled?"var(--privy-color-foreground-2)":"var(--privy-color-foreground)"};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  /* Single-line truncation: as a flex item this would otherwise be floored at its
     min-content width, so min-width: 0 lets it shrink and the ellipsis land at the
     container edge. */
  min-width: 0;

  @media (min-width: 441px) {
    font-size: 14px;
    line-height: 20px;
  }
`,ae=i(H)`
  color: var(--privy-color-foreground-3);
  font-style: italic;
`,oe=i(V)`
  margin-bottom: 0.5rem;
`,ie=i(B)`
  && {
    gap: 0.375rem;
    font-size: 14px;
    flex-shrink: 0;
  }
`,ne=({value:r,title:m,placeholder:c,className:t,showCopyButton:d=!0,truncate:n,maxLength:u=40,disabled:p=!1})=>{let[h,b]=(0,s.useState)(!1),x=n&&r?((a,E,f)=>{if((a=a.startsWith("https://")?a.slice(8):a).length<=f)return a;if(E==="middle"){let w=Math.ceil(f/2)-2,T=Math.floor(f/2)-1;return`${a.slice(0,w)}...${a.slice(-T)}`}return`${a.slice(0,f-3)}...`})(r,n,u):r;return(0,s.useEffect)((()=>{if(h){let a=setTimeout((()=>b(!1)),3e3);return()=>clearTimeout(a)}}),[h]),(0,e.jsxs)(ee,{className:t,children:[m&&(0,e.jsx)(oe,{children:m}),(0,e.jsxs)(re,{$disabled:p,children:[(0,e.jsx)(te,{children:r?(0,e.jsx)(H,{$disabled:p,title:r,children:x}):(0,e.jsx)(ae,{$disabled:p,children:c||"No value"})}),d&&r&&(0,e.jsx)(ie,{onClick:function(a){a.stopPropagation(),navigator.clipboard.writeText(r).then((()=>b(!0))).catch(console.error)},size:"sm",children:(0,e.jsxs)(e.Fragment,h?{children:["Copied",(0,e.jsx)(M,{size:14})]}:{children:["Copy",(0,e.jsx)(z,{size:14})]})})]})]})},se=({connectUri:r,loading:m,success:c,errorMessage:t,onBack:d,onClose:n,onOpenFarcaster:u})=>(0,e.jsx)(j,y.isMobile||m?y.isIOS?{title:t?t.message:"Sign in with Farcaster",subtitle:t?t.detail:"To sign in with Farcaster, please open the Farcaster app.",icon:C,iconVariant:"loading",iconLoadingStatus:{success:c,fail:!!t},primaryCta:r&&u?{label:"Open Farcaster app",onClick:u}:void 0,onBack:d,onClose:n,watermark:!0}:{title:t?t.message:"Signing in with Farcaster",subtitle:t?t.detail:"This should only take a moment",icon:C,iconVariant:"loading",iconLoadingStatus:{success:c,fail:!!t},onBack:d,onClose:n,watermark:!0,children:r&&y.isMobile&&(0,e.jsx)(le,{children:(0,e.jsx)(P,{text:"Take me to Farcaster",url:r,color:"#8a63d2"})})}:{title:"Sign in with Farcaster",subtitle:"Scan with your phone's camera to continue.",onBack:d,onClose:n,watermark:!0,children:(0,e.jsxs)(ce,{children:[(0,e.jsx)(de,{children:r?(0,e.jsx)(q,{url:r,size:275,squareLogoElement:C}):(0,e.jsx)(pe,{children:(0,e.jsx)(D,{})})}),(0,e.jsxs)(me,{children:[(0,e.jsx)(ue,{children:"Or copy this link and paste it into a phone browser to open the Farcaster app."}),r&&(0,e.jsx)(ne,{value:r,truncate:"end",maxLength:30,showCopyButton:!0,disabled:!0})]})]})}),Ae={component:()=>{let{authenticated:r,logout:m,ready:c,user:t}=U(),{lastScreen:d,navigate:n,navigateBack:u,setModalData:p}=I(),h=R(),{getAuthFlow:b,loginWithFarcaster:x,closePrivyModal:a,createAnalyticsEvent:E}=N(),[f,w]=(0,s.useState)(void 0),[T,J]=(0,s.useState)(!1),[S,K]=(0,s.useState)(!1),k=(0,s.useRef)([]),L=b(),A=L?.meta.connectUri;return(0,s.useEffect)((()=>{let g=Date.now(),F=setInterval((async()=>{let O=await L.pollForReady.execute(),X=Date.now()-g;if(O){clearInterval(F),J(!0);try{await x(),K(!0)}catch(o){let v={retryable:!1,message:"Authentication failed"};if(o?.privyErrorCode===l.ALLOWLIST_REJECTED)return void n("AllowlistRejectionScreen");if(o?.privyErrorCode===l.USER_LIMIT_REACHED)return console.error(new $(o).toString()),void n("UserLimitReachedScreen");if(o?.privyErrorCode===l.USER_DOES_NOT_EXIST)return void n("AccountNotFoundScreen");if(o?.privyErrorCode===l.LINKED_TO_ANOTHER_USER)v.detail=o.message??"This account has already been linked to another user.";else{if(o?.privyErrorCode===l.ACCOUNT_TRANSFER_REQUIRED&&o.data?.data?.nonce)return p({accountTransfer:{nonce:o.data?.data?.nonce,account:o.data?.data?.subject,displayName:o.data?.data?.account?.displayName,linkMethod:"farcaster",embeddedWalletAddress:o.data?.data?.otherUser?.embeddedWalletAddress,farcasterEmbeddedAddress:o.data?.data?.otherUser?.farcasterEmbeddedAddress}}),void n("LinkConflictScreen");o?.privyErrorCode===l.INVALID_CREDENTIALS?(v.retryable=!0,v.detail="Something went wrong. Try again."):o?.privyErrorCode===l.TOO_MANY_REQUESTS&&(v.detail="Too many requests. Please wait before trying again.")}w(v)}}else X>12e4&&(clearInterval(F),w({retryable:!0,message:"Authentication failed",detail:"The request timed out. Try again."}))}),2e3);return()=>{clearInterval(F),k.current.forEach((O=>clearTimeout(O)))}}),[]),(0,s.useEffect)((()=>{if(c&&r&&S&&t){if(h?.legal.requireUsersAcceptTerms&&!t.hasAcceptedTerms){let g=setTimeout((()=>{n("AffirmativeConsentScreen")}),1400);return()=>clearTimeout(g)}S&&(W(t,h.embeddedWallets)?k.current.push(setTimeout((()=>{p({createWallet:{onSuccess:()=>{},onFailure:g=>{console.error(g),E({eventName:"embedded_wallet_creation_failure_logout",payload:{error:g,screen:"FarcasterConnectStatusScreen"}}),m()},callAuthOnSuccessOnClose:!0}}),n("EmbeddedWalletOnAccountCreateScreen")}),1400)):k.current.push(setTimeout((()=>a({shouldCallAuthOnSuccess:!0,isSuccess:!0})),1400)))}}),[S,c,r,t]),(0,e.jsx)(se,{connectUri:A,loading:T,success:S,errorMessage:f,onBack:d?u:void 0,onClose:()=>a(),onOpenFarcaster:()=>{A&&(window.location.href=A)}})}},le=i.div`
  margin-top: 24px;
`,ce=i.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`,de=i.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 275px;
`,me=i.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,ue=i.div`
  font-size: 0.875rem;
  text-align: center;
  color: var(--privy-color-foreground-2);
`,pe=i.div`
  position: relative;
  width: 82px;
  height: 82px;
`;export{Ae as FarcasterConnectStatusScreen,se as FarcasterConnectStatusView,Ae as default};
