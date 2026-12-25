var c=(s,e)=>{let[l="",...t]=s.replace(/[^\d.]/g,"").split("."),r=l.replace(/^0+(?=\d)/,"");return t.length===0||e===0?r:`${r||"0"}.${t.join("").slice(0,e)}`};export{c as a};
