import{a as V}from"./c-ZKKTEIKO.js";import{a as T}from"./c-TC2MT5C2.js";import{b as $,g as S}from"./c-QD5JF32L.js";import{n as N}from"./c-IKAGQ6K7.js";import{b as u}from"./c-WYA3SCOG.js";import{F as y,S as l,U as c,W as w,Y as C,Z as k,kb as P}from"./c-MOTSVLS2.js";import{a as I,b as A}from"./c-2CTPSTU7.js";import{e as v}from"./c-WVX3PNMJ.js";var r=v(A(),1),t=v(I(),1);var Y=(0,t.forwardRef)(((o,z)=>{let U=P(),[E,L]=(0,t.useState)(!1),{accountType:q}=N(),[a,s]=(0,t.useState)(""),[n,R]=(0,t.useState)(o.defaultCountry??U?.intl.defaultCountry??"US"),j=l(a,n),h=w(n),B=C(n),D=y(n),g=!j,[m,b]=(0,t.useState)(!1),F=D.length,f=e=>{let i=e.target.value;R(i),s(""),o.onChange&&o.onChange({rawPhoneNumber:a,qualifiedPhoneNumber:c(a,i),countryCode:i,isValid:l(a,n)})},x=(e,i)=>{try{let d=e.replace(/\D/g,"")===a.replace(/\D/g,"")?e:h.input(e);s(d),o.onChange&&o.onChange({rawPhoneNumber:d,qualifiedPhoneNumber:c(e,i),countryCode:i,isValid:l(e,i)})}catch(d){console.error("Error processing phone number:",d)}},p=()=>{b(!0);let e=c(a,n);o.onSubmit({rawPhoneNumber:a,qualifiedPhoneNumber:e,countryCode:n,isValid:l(a,n)}).finally((()=>b(!1)))};return(0,t.useEffect)((()=>{if(o.defaultValue){let e=k(o.defaultValue);h.reset(),f({target:{value:e.countryCode}}),x(e.phone,e.countryCode)}}),[o.defaultValue]),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(K,{children:(0,r.jsxs)(G,{$callingCodeLength:F,$stacked:o.stacked,children:[(0,r.jsx)(V,{value:n,onChange:f}),(0,r.jsx)("input",{ref:z,id:"phone-number-input",className:"login-method-button",type:"tel",placeholder:B,onFocus:()=>L(!0),onChange:e=>{x(e.target.value,n)},onKeyUp:e=>{e.key==="Enter"&&p()},value:a,autoComplete:"tel"}),q!=="phone"||E||o.hideRecent?o.stacked||o.noIncludeSubmitButton?(0,r.jsx)("span",{}):(0,r.jsx)(S,{isSubmitting:m,onClick:p,disabled:g,children:"Submit"}):(0,r.jsx)(T,{color:"gray",children:"Recent"})]})}),o.stacked&&!o.noIncludeSubmitButton?(0,r.jsx)($,{loading:m,loadingText:null,onClick:p,disabled:g,children:"Submit"}):null]})})),K=u.div`
  width: 100%;
`,G=u.label`
  --country-code-dropdown-width: calc(54px + calc(12 * ${o=>o.$callingCodeLength}px));
  --phone-input-extra-padding-left: calc(12px + calc(3 * ${o=>o.$callingCodeLength}px));
  display: block;
  position: relative;
  width: 100%;

  /* Tablet and Up */
  @media (min-width: 441px) {
    --country-code-dropdown-width: calc(52px + calc(10 * ${o=>o.$callingCodeLength}px));
  }

  && > select {
    font-size: 16px;
    height: 24px;
    position: absolute;
    margin: 13px calc(var(--country-code-dropdown-width) / 4);
    line-height: 24px;
    width: var(--country-code-dropdown-width);
    background-color: var(--privy-color-background);
    background-size: auto;
    background-position-x: right;
    cursor: pointer;

    /* Tablet and Up */
    @media (min-width: 441px) {
      font-size: 14px;
      width: var(--country-code-dropdown-width);
    }

    :focus {
      outline: none;
      box-shadow: none;
    }
  }

  && > input {
    font-size: 16px;
    line-height: 24px;
    color: var(--privy-color-foreground);

    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    padding: 12px 88px 12px
      calc(var(--country-code-dropdown-width) + var(--phone-input-extra-padding-left));
    padding-right: ${o=>o.$stacked?"16px":"88px"};
    flex-grow: 1;
    background: var(--privy-color-background);
    border: 1px solid var(--privy-color-foreground-4);
    border-radius: var(--privy-border-radius-md);
    width: 100%;

    :focus {
      outline: none;
      border-color: var(--privy-color-accent);
    }

    :autofill,
    :-webkit-autofill {
      background: var(--privy-color-background);
    }

    /* Tablet and Up */
    @media (min-width: 441px) {
      font-size: 14px;
      padding-right: 78px;
    }
  }

  && > :last-child {
    right: 16px;
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
  }

  && > button:last-child {
    right: 0;
    line-height: 24px;
    padding: 13px 17px;

    :focus {
      outline: none;
      border-color: var(--privy-color-accent);
    }
  }

  && > input::placeholder {
    color: var(--privy-color-foreground-3);
  }
`;export{Y as a};
