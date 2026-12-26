"use strict";(self.rspackChunk_logue_reverb=self.rspackChunk_logue_reverb||[]).push([["4z"],{zt(e,r,t){t.N(r);var n=t.r("A8"),o=t.r("R"),d=t.r("qe");function i(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...o.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"introduction",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#introduction",children:"#"}),"Introduction"]}),`
`,(0,n.jsxs)(r.p,{children:["Reverb.js adds reverb to a sound played with the ",(0,n.jsx)(r.a,{href:"https://developer.mozilla.org/docs/Web/API/Web_Audio_API",rel:"noopener noreferrer",target:"_blank",children:"Web Audio API"}),"."]}),`
`,(0,n.jsxs)(r.p,{children:["A ",(0,n.jsx)(r.code,{children:"ConvolverNode"})," normally needs a recording of a real room, called an impulse response (IR). Reverb.js generates the IR instead: it creates colored noise with ",(0,n.jsx)(r.a,{href:"https://github.com/thi-ng/umbrella/tree/develop/packages/colored-noise",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.code,{children:"@thi.ng/colored-noise"})})," and fades it out."]}),`
`,(0,n.jsxs)(r.h2,{id:"signal-flow",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#signal-flow",children:"#"}),"Signal flow"]}),`
`,(0,n.jsx)(d.K,{label:"The source feeds the convolver, the wet gain, and the dry gain. Both gains feed the output.",chart:`flowchart LR
Source([Source]) --\x3e Convolver[ConvolverNode]
Convolver --\x3e Filter[BiquadFilterNode]
Filter --\x3e Wet[GainNode: wet]
Source --\x3e Wet
Source --\x3e Dry[GainNode: dry]
Wet --\x3e Out[GainNode: output]
Dry --\x3e Out
Out --\x3e Destination([destination])`}),`
`,(0,n.jsxs)(r.p,{children:["The ",(0,n.jsx)(r.code,{children:"mix"})," option sets the balance between the dry and wet gains. The filter only affects the output of the convolver."]}),`
`,(0,n.jsxs)(r.h2,{id:"next-steps",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#next-steps",children:"#"}),"Next steps"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"/guide/getting-started.html",children:"Getting Started"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"/playground.html",children:"Playground"})}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...o.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["en%2Fguide%2Fintroduction.mdx"]={toc:[{id:"signal-flow",text:"Signal flow",depth:2},{id:"next-steps",text:"Next steps",depth:2}],title:"Introduction",headingTitle:"Introduction",frontmatter:{description:"What Reverb.js does and how the sound flows through its audio nodes."}},t.d(r,{},{default:a})},qe(e,r,t){var n=t.r("A8"),o=t.r("A8P"),d=t.r("U");t.d(r,{},{K:function(e){let{chart:r,label:i}=e,[a,l]=(0,d.useState)(""),s=o.C(),h=`mermaid-${(0,d.useId)().replaceAll(/[^\w-]/g,"")}`;return((0,d.useEffect)(()=>{let e=!0;return!async function(){try{let{default:n}=await t.e("c").then(()=>t.r("mK"));n.initialize({startOnLoad:!1,theme:s?"dark":"neutral"});let o=await n.render(h,r);e&&l(o.svg)}catch(e){console.error("Failed to render the diagram.",e)}}(),()=>{e=!1}},[r,s,h]),a)?(0,n.jsx)("div",{role:"img","aria-label":i,dangerouslySetInnerHTML:{__html:a}}):(0,n.jsx)("pre",{children:r})}})}}]);