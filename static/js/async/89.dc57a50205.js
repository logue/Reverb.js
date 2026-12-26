"use strict";(self.rspackChunk_logue_reverb=self.rspackChunk_logue_reverb||[]).push([[89],{s6(e,t,r){r.d(t,{},{A:{elem:"svg",attrs:{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",fill:"currentColor",width:16,height:16},content:[{elem:"path",attrs:{d:"M8 11 3 6 3.7 5.3 8 9.6 12.3 5.3 13 6z"}}],name:"chevron--down",size:16}})},WL(e,t,r){r.N(t);var s=r.r("Tv"),i=r.r("Cx"),a=r.r("ab"),o=r.r("DG"),n=r.r("pb"),l=r.r("l1"),d=r.r("U6"),c=r.r("ak"),h=r.r("rd"),u=r.r("TN"),p=r.r("kd"),g=r.r("IX"),_=r.r("s6");let A=class extends a.A(i.A(h.W)){constructor(...e){super(...e),this._hasActiveChildren=!1,this.expanded=!1,this.isActive=!1,this.triggerContent=""}_handleClick(){this._handleUserInitiatedToggle()}_handleKeydownTrigger({key:e}){("Esc"===e||"Escape"===e)&&this._handleUserInitiatedToggle(!1)}_handleUserInitiatedToggle(e=!this.expanded){this.expanded=e,e||this._topMenuItem.focus()}_handleBlur({relatedTarget:e}){this.contains(e)||(this.expanded=!1)}connectedCallback(){this.hasAttribute("role")||this.setAttribute("role","listitem");let{selectorItem:e}=this.constructor;n.j(this.querySelectorAll(e),e=>{!0===e.isActive&&(this._hasActiveChildren=!0)}),super.connectedCallback()}updated(e){if(e.has("expanded")){let{selectorItem:e}=this.constructor,{expanded:t}=this;n.j(this.querySelectorAll(e),e=>{e.tabIndex=t?0:-1})}}render(){let{expanded:e,isActive:t,triggerContent:r,menuLabel:i,_hasActiveChildren:a,_handleClick:o}=this,n=(0,p.H)({"cds--header__menu-item":!0,"cds--header__menu-title":!0,"cds--header__menu-item--current":t||a&&!e});return(0,h.q)`
      <a
        part="trigger"
        role="button"
        tabindex="0"
        class="${n}"
        href="javascript:void 0"
        aria-haspopup="menu"
        aria-expanded="${String(e)}"
        @click=${o}>
        ${r}${s.A(_.A,{part:"trigger-icon",class:"cds--header__menu-arrow"})}
      </a>
      <ul
        part="menu-body"
        class="${"cds"}--header__menu"
        aria-label="${g.J(i)}">
        <slot></slot>
      </ul>
    `}static get selectorItem(){return"cds-header-menu-item"}static{this.shadowRootOptions={...h.W.shadowRootOptions,delegatesFocus:!0}}static{this.styles=l.A}};c.A([u.P('[part="trigger"]')],A.prototype,"_topMenuItem",void 0),c.A([o.A("keydown")],A.prototype,"_handleKeydownTrigger",null),c.A([o.A("focusout")],A.prototype,"_handleBlur",null),c.A([u.M({type:Boolean,reflect:!0})],A.prototype,"expanded",void 0),c.A([u.M({type:Boolean,attribute:"is-active",reflect:!0})],A.prototype,"isActive",void 0),c.A([u.M({attribute:"trigger-content"})],A.prototype,"triggerContent",void 0),c.A([u.M({attribute:"menu-label"})],A.prototype,"menuLabel",void 0);var m=A=c.A([d.Q("cds-header-menu")],A);r.d(t,{},{default:m})}}]);