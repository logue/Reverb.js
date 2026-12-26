"use strict";(self.rspackChunk_logue_reverb=self.rspackChunk_logue_reverb||[]).push([[9],{Xi(e,r,t){t.N(r);var n=t.r("A8"),l=t.r("R"),i=t.r("qe");function a(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...l.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"はじめに",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#はじめに",children:"#"}),"はじめに"]}),`
`,(0,n.jsxs)(r.p,{children:["Reverb.jsは、",(0,n.jsx)(r.a,{href:"https://developer.mozilla.org/ja/docs/Web/API/Web_Audio_API",rel:"noopener noreferrer",target:"_blank",children:"Web Audio API"}),"で再生する音にリバーブをかけるライブラリです。"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:"ConvolverNode"}),"を使うには、通常、実際の部屋の響きを録音したインパルス応答（IR）が必要です。Reverb.jsは録音を使わず、",(0,n.jsx)(r.a,{href:"https://github.com/thi-ng/umbrella/tree/develop/packages/colored-noise",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.code,{children:"@thi.ng/colored-noise"})}),"で作ったノイズを減衰させてIRを生成します。"]}),`
`,(0,n.jsxs)(r.h2,{id:"signal-flow",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#signal-flow",children:"#"}),"信号の流れ"]}),`
`,(0,n.jsx)(i.K,{label:"音源はコンボルバー、ウェット用ゲイン、ドライ用ゲインにつながり、2つのゲインが出力につながります。",chart:`flowchart LR
Source([Source]) --\x3e Convolver[ConvolverNode]
Convolver --\x3e Filter[BiquadFilterNode]
Filter --\x3e Wet[GainNode: wet]
Source --\x3e Wet
Source --\x3e Dry[GainNode: dry]
Wet --\x3e Out[GainNode: output]
Dry --\x3e Out
Out --\x3e Destination([destination])`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:"mix"}),"オプションで、ドライ用ゲインとウェット用ゲインの比率を決めます。フィルターがかかるのは、コンボルバーの出力だけです。"]}),`
`,(0,n.jsxs)(r.h2,{id:"next-steps",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#next-steps",children:"#"}),"次のステップ"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"/ja/guide/getting-started.html",children:"使いはじめる"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"/ja/playground.html",children:"Playground"})}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...l.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["ja%2Fguide%2Fintroduction.mdx"]={toc:[{id:"signal-flow",text:"信号の流れ",depth:2},{id:"next-steps",text:"次のステップ",depth:2}],title:"はじめに",headingTitle:"はじめに",frontmatter:{description:"Reverb.jsの役割と、音が内部のオーディオノードをどう流れるかを説明します。"}},t.d(r,{},{default:d})},qe(e,r,t){var n=t.r("A8"),l=t.r("A8P"),i=t.r("U");t.d(r,{},{K:function(e){let{chart:r,label:a}=e,[d,o]=(0,i.useState)(""),s=l.C(),h=`mermaid-${(0,i.useId)().replaceAll(/[^\w-]/g,"")}`;return((0,i.useEffect)(()=>{let e=!0;return!async function(){try{let{default:n}=await t.e("c").then(()=>t.r("mK"));n.initialize({startOnLoad:!1,theme:s?"dark":"neutral"});let l=await n.render(h,r);e&&o(l.svg)}catch(e){console.error("Failed to render the diagram.",e)}}(),()=>{e=!1}},[r,s,h]),d)?(0,n.jsx)("div",{role:"img","aria-label":a,dangerouslySetInnerHTML:{__html:d}}):(0,n.jsx)("pre",{children:r})}})}}]);