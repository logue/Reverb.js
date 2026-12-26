"use strict";(self.rspackChunk_logue_reverb=self.rspackChunk_logue_reverb||[]).push([["5e"],{f6(t,e,s){s.N(e);var l=s.r("qd"),i=s.r("U6"),o=s.r("ak"),r=s.r("rd"),d=s.r("TN"),a=s.r("kd");let c=class extends r.W{constructor(...t){super(...t),this.isInset=!1,this.kind="on-page",this.label=""}render(){let{isInset:t,kind:e,label:s,size:l}=this,i=(0,a.H)({"cds--contained-list":!0,[`cds--contained-list--${e}`]:!0,"cds--contained-list--inset-rulers":t,[`cds--layout--size-${l}`]:!!l}),o=null!==this.querySelector('[slot="label"]');return(0,r.q)`
      <div class="${i}">
        ${s||o?(0,r.q)`
              <div class="${"cds"}--contained-list__header">
                <div class="${"cds"}--contained-list__label">
                  ${o?(0,r.q)`<slot name="label"></slot>`:s}
                </div>
                <div class="${"cds"}--contained-list__action">
                  <slot name="action"></slot>
                </div>
              </div>
            `:""}
        <ul role="list">
          <slot></slot>
        </ul>
      </div>
    `}static{this.styles=l.A}};o.A([d.M({type:Boolean,reflect:!0,attribute:"is-inset"})],c.prototype,"isInset",void 0),o.A([d.M({reflect:!0})],c.prototype,"kind",void 0),o.A([d.M({reflect:!0})],c.prototype,"label",void 0),o.A([d.M({reflect:!0})],c.prototype,"size",void 0);var n=c=o.A([i.Q("cds-contained-list")],c);s.d(e,{},{default:n})}}]);