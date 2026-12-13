/* Atmo Weather Card 2026.11.13
 * MIT License, https://github.com/whyisthisbroken/atmo-weather-card
 * Copyright (c) 2026 shpongledsummer
 * Copyright (c) 2026 whyisthisbroken
 */
var me=globalThis,fe=me.ShadowRoot&&(me.ShadyCSS===void 0||me.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Te=Symbol(),ct=new WeakMap,ae=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==Te)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(fe&&e===void 0){let a=t!==void 0&&t.length===1;a&&(e=ct.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),a&&ct.set(t,e))}return e}toString(){return this.cssText}},dt=r=>new ae(typeof r=="string"?r:r+"",void 0,Te),Oe=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((a,i,n)=>a+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[n+1],r[0]);return new ae(t,r,Te)},ht=(r,e)=>{if(fe)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let a=document.createElement("style"),i=me.litNonce;i!==void 0&&a.setAttribute("nonce",i),a.textContent=t.cssText,r.appendChild(a)}},Le=fe?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let a of e.cssRules)t+=a.cssText;return dt(t)})(r):r;var{is:ka,defineProperty:Ca,getOwnPropertyDescriptor:Aa,getOwnPropertyNames:Ea,getOwnPropertySymbols:za,getPrototypeOf:Ta}=Object,_e=globalThis,ut=_e.trustedTypes,Oa=ut?ut.emptyScript:"",La=_e.reactiveElementPolyfillSupport,ie=(r,e)=>r,Fe={toAttribute(r,e){switch(e){case Boolean:r=r?Oa:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},gt=(r,e)=>!ka(r,e),pt={attribute:!0,type:String,converter:Fe,reflect:!1,useDefault:!1,hasChanged:gt};Symbol.metadata??=Symbol("metadata"),_e.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=pt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let a=Symbol(),i=this.getPropertyDescriptor(e,a,t);i!==void 0&&Ca(this.prototype,e,i)}}static getPropertyDescriptor(e,t,a){let{get:i,set:n}=Aa(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:i,set(s){let c=i?.call(this);n?.call(this,s),this.requestUpdate(e,c,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??pt}static _$Ei(){if(this.hasOwnProperty(ie("elementProperties")))return;let e=Ta(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ie("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ie("properties"))){let t=this.properties,a=[...Ea(t),...za(t)];for(let i of a)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[a,i]of t)this.elementProperties.set(a,i)}this._$Eh=new Map;for(let[t,a]of this.elementProperties){let i=this._$Eu(t,a);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let a=new Set(e.flat(1/0).reverse());for(let i of a)t.unshift(Le(i))}else e!==void 0&&t.push(Le(e));return t}static _$Eu(e,t){let a=t.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ht(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}_$ET(e,t){let a=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,a);if(i!==void 0&&a.reflect===!0){let n=(a.converter?.toAttribute!==void 0?a.converter:Fe).toAttribute(t,a.type);this._$Em=e,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(e,t){let a=this.constructor,i=a._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let n=a.getPropertyOptions(i),s=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Fe;this._$Em=i;let c=s.fromAttribute(t,n.type);this[i]=c??this._$Ej?.get(i)??c,this._$Em=null}}requestUpdate(e,t,a,i=!1,n){if(e!==void 0){let s=this.constructor;if(i===!1&&(n=this[e]),a??=s.getPropertyOptions(e),!((a.hasChanged??gt)(n,t)||a.useDefault&&a.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,a))))return;this.C(e,t,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:a,reflect:i,wrapped:n},s){a&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),n!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[i,n]of a){let{wrapped:s}=n,c=this[i];s!==!0||this._$AL.has(i)||c===void 0||this.C(i,void 0,n,c)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(t)):this._$EM()}catch(a){throw e=!1,this._$EM(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[ie("elementProperties")]=new Map,R[ie("finalized")]=new Map,La?.({ReactiveElement:R}),(_e.reactiveElementVersions??=[]).push("2.1.2");var Ie=globalThis,mt=r=>r,be=Ie.trustedTypes,ft=be?be.createPolicy("lit-html",{createHTML:r=>r}):void 0,xt="$lit$",I=`lit$${Math.random().toFixed(9).slice(2)}$`,$t="?"+I,Fa=`<${$t}>`,G=document,ne=()=>G.createComment(""),oe=r=>r===null||typeof r!="object"&&typeof r!="function",Be=Array.isArray,Pa=r=>Be(r)||typeof r?.[Symbol.iterator]=="function",Pe=`[ 	
\f\r]`,re=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_t=/-->/g,bt=/>/g,U=RegExp(`>|${Pe}(?:([^\\s"'>=/]+)(${Pe}*=${Pe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),yt=/'/g,wt=/"/g,St=/^(?:script|style|textarea|title)$/i,He=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),l=He(1),N=He(2),Si=He(3),q=Symbol.for("lit-noChange"),L=Symbol.for("lit-nothing"),vt=new WeakMap,V=G.createTreeWalker(G,129);function kt(r,e){if(!Be(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return ft!==void 0?ft.createHTML(e):e}var Wa=(r,e)=>{let t=r.length-1,a=[],i,n=e===2?"<svg>":e===3?"<math>":"",s=re;for(let c=0;c<t;c++){let d=r[c],h,p,g=-1,m=0;for(;m<d.length&&(s.lastIndex=m,p=s.exec(d),p!==null);)m=s.lastIndex,s===re?p[1]==="!--"?s=_t:p[1]!==void 0?s=bt:p[2]!==void 0?(St.test(p[2])&&(i=RegExp("</"+p[2],"g")),s=U):p[3]!==void 0&&(s=U):s===U?p[0]===">"?(s=i??re,g=-1):p[1]===void 0?g=-2:(g=s.lastIndex-p[2].length,h=p[1],s=p[3]===void 0?U:p[3]==='"'?wt:yt):s===wt||s===yt?s=U:s===_t||s===bt?s=re:(s=U,i=void 0);let w=s===U&&r[c+1].startsWith("/>")?" ":"";n+=s===re?d+Fa:g>=0?(a.push(h),d.slice(0,g)+xt+d.slice(g)+I+w):d+I+(g===-2?c:w)}return[kt(r,n+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]},se=class r{constructor({strings:e,_$litType$:t},a){let i;this.parts=[];let n=0,s=0,c=e.length-1,d=this.parts,[h,p]=Wa(e,t);if(this.el=r.createElement(h,a),V.currentNode=this.el.content,t===2||t===3){let g=this.el.content.firstChild;g.replaceWith(...g.childNodes)}for(;(i=V.nextNode())!==null&&d.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(let g of i.getAttributeNames())if(g.endsWith(xt)){let m=p[s++],w=i.getAttribute(g).split(I),x=/([.?@])?(.*)/.exec(m);d.push({type:1,index:n,name:x[2],strings:w,ctor:x[1]==="."?Ne:x[1]==="?"?De:x[1]==="@"?Me:X}),i.removeAttribute(g)}else g.startsWith(I)&&(d.push({type:6,index:n}),i.removeAttribute(g));if(St.test(i.tagName)){let g=i.textContent.split(I),m=g.length-1;if(m>0){i.textContent=be?be.emptyScript:"";for(let w=0;w<m;w++)i.append(g[w],ne()),V.nextNode(),d.push({type:2,index:++n});i.append(g[m],ne())}}}else if(i.nodeType===8)if(i.data===$t)d.push({type:2,index:n});else{let g=-1;for(;(g=i.data.indexOf(I,g+1))!==-1;)d.push({type:7,index:n}),g+=I.length-1}n++}}static createElement(e,t){let a=G.createElement("template");return a.innerHTML=e,a}};function Q(r,e,t=r,a){if(e===q)return e;let i=a!==void 0?t._$Co?.[a]:t._$Cl,n=oe(e)?void 0:e._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(r),i._$AT(r,t,a)),a!==void 0?(t._$Co??=[])[a]=i:t._$Cl=i),i!==void 0&&(e=Q(r,i._$AS(r,e.values),i,a)),e}var We=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:a}=this._$AD,i=(e?.creationScope??G).importNode(t,!0);V.currentNode=i;let n=V.nextNode(),s=0,c=0,d=a[0];for(;d!==void 0;){if(s===d.index){let h;d.type===2?h=new le(n,n.nextSibling,this,e):d.type===1?h=new d.ctor(n,d.name,d.strings,this,e):d.type===6&&(h=new Re(n,this,e)),this._$AV.push(h),d=a[++c]}s!==d?.index&&(n=V.nextNode(),s++)}return V.currentNode=G,i}p(e){let t=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}},le=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,a,i){this.type=2,this._$AH=L,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),oe(e)?e===L||e==null||e===""?(this._$AH!==L&&this._$AR(),this._$AH=L):e!==this._$AH&&e!==q&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Pa(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==L&&oe(this._$AH)?this._$AA.nextSibling.data=e:this.T(G.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:a}=e,i=typeof a=="number"?this._$AC(e):(a.el===void 0&&(a.el=se.createElement(kt(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===i)this._$AH.p(t);else{let n=new We(i,this),s=n.u(this.options);n.p(t),this.T(s),this._$AH=n}}_$AC(e){let t=vt.get(e.strings);return t===void 0&&vt.set(e.strings,t=new se(e)),t}k(e){Be(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,a,i=0;for(let n of e)i===t.length?t.push(a=new r(this.O(ne()),this.O(ne()),this,this.options)):a=t[i],a._$AI(n),i++;i<t.length&&(this._$AR(a&&a._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let a=mt(e).nextSibling;mt(e).remove(),e=a}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},X=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,i,n){this.type=1,this._$AH=L,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=n,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=L}_$AI(e,t=this,a,i){let n=this.strings,s=!1;if(n===void 0)e=Q(this,e,t,0),s=!oe(e)||e!==this._$AH&&e!==q,s&&(this._$AH=e);else{let c=e,d,h;for(e=n[0],d=0;d<n.length-1;d++)h=Q(this,c[a+d],t,d),h===q&&(h=this._$AH[d]),s||=!oe(h)||h!==this._$AH[d],h===L?e=L:e!==L&&(e+=(h??"")+n[d+1]),this._$AH[d]=h}s&&!i&&this.j(e)}j(e){e===L?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ne=class extends X{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===L?void 0:e}},De=class extends X{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==L)}},Me=class extends X{constructor(e,t,a,i,n){super(e,t,a,i,n),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??L)===q)return;let a=this._$AH,i=e===L&&a!==L||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,n=e!==L&&(a===L||i);i&&this.element.removeEventListener(this.name,this,a),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Re=class{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}};var Na=Ie.litHtmlPolyfillSupport;Na?.(se,le),(Ie.litHtmlVersions??=[]).push("3.3.3");var Ct=(r,e,t)=>{let a=t?.renderBefore??e,i=a._$litPart$;if(i===void 0){let n=t?.renderBefore??null;a._$litPart$=i=new le(e.insertBefore(ne(),n),n,void 0,t??{})}return i._$AI(r),i};var je=globalThis,B=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ct(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};B._$litElement$=!0,B.finalized=!0,je.litElementHydrateSupport?.({LitElement:B});var Da=je.litElementPolyfillSupport;Da?.({LitElement:B});(je.litElementVersions??=[]).push("4.2.2");var M=Object.freeze({card_style:"standalone",card_color_mode:"auto",card_filter_clouds:"none",card_filter_sun:"none",image_alignment:"top-right",image_night_source:"sun",image_transition:1,image_folder_type:"webp",card_background_style:"frosted",chip_area_layout:"wrap",chip_style:"inline",chip_area_align:"start",perf_mode:"default",fauna_birds_at_night:!0,fauna_birds:!0,fauna_planes:!0,fauna_plane_speed:1,wind_style:"lines",wind_compass:"off",wind_compass_position:"auto",wind_compass_cardinal:!0,wind_compass_degrees:!1,wind_compass_speed:!1,wind_compass_background:!1,effect_blue_hour:!0,effect_golden_hour:!0,effect_sun_rays:!0,effect_haze:!0,effect_ground_mist:!0,effect_frost:!0,effect_cloud_coverage:!0,effect_shooting_stars:!0,effect_comets:!0,shooting_star_rate:1,comet_rate:1,rain_density:1,snow_density:1,leaf_density:1,effect_rain_splash:!0,effect_snow_edge:!0,effect_spill:!1,effect_text_scrim:!0,seasonal:"off",seasonal_lights_style:"warm",seasonal_lights:!0,seasonal_flyovers:!0,seasonal_star:!0,seasonal_fireworks:!0,seasonal_meteors:!0}),ce=Object.freeze({low:Object.freeze({perf_fps:20,perf_cloud_quality:.5,perf_effects:0,perf_fauna:0,perf_dpr:1,animation_speed:1,bird_animation_speed:.3,star_animation_speed:.5,fauna_bird_density:.5,fauna_plane_density:.5,fauna_bird_flock_size:4,fauna_birds_at_night:!0}),default:Object.freeze({perf_fps:30,perf_cloud_quality:1.5,perf_effects:1,perf_fauna:2,perf_dpr:2,animation_speed:1,bird_animation_speed:.3,star_animation_speed:.5,fauna_bird_density:1,fauna_plane_density:1,fauna_bird_flock_size:8,fauna_birds_at_night:!0}),ultra:Object.freeze({perf_fps:60,perf_cloud_quality:2,perf_effects:2,perf_fauna:2,perf_dpr:2,animation_speed:1,bird_animation_speed:.3,star_animation_speed:.5,fauna_bird_density:1.5,fauna_plane_density:1.5,fauna_bird_flock_size:12,fauna_birds_at_night:!0})});function we(r){let e=r&&r.perf_mode;return typeof e=="string"&&ce[e]||ce.default}var Ma=Object.freeze(["card_layout","card_color_mode","card_background_style","image_alignment","image_night_source","chip_area_position","chip_style","custom_cards_position","custom_cards_css_class","wind_style","wind_compass","wind_compass_position","css","image_folder","image_folder_type","forecast_curve","seasonal","seasonal_lights_style"]);function Ra(r,e,t){r[e]!==void 0&&r[t]===void 0&&(r[t]=r[e]),delete r[e]}function Tt(r){let e={...r},t=String(e.card_color_mode??"").trim().toLowerCase();t==="force_dark"?e.card_color_mode="dark":t==="force_light"?e.card_color_mode="light":t==="entity"&&delete e.card_color_mode,e.card_filter!==void 0&&(e.card_filter_clouds===void 0&&(e.card_filter_clouds=e.card_filter),e.card_filter_sun===void 0&&(e.card_filter_sun=e.card_filter),delete e.card_filter),delete e.celestial_moon_style,e.chip_area_layout==="scroll"&&(e.chip_area_layout="horizontal-scroll");let a=Number(e.perf_fps);a===24?e.perf_fps=20:a===45&&(e.perf_fps=30),Array.isArray(e.chips)&&(e.chips=e.chips.map(i=>{if(!i||typeof i!="object")return i;let n={...i};return n.overflow==="marquee"&&n.label_overflow===void 0&&(n.label_overflow="marquee"),Ra(n,"card_tap_action","tap_action"),n.forecast_show_min&&n.forecast&&n.attribute==="temperature"&&(n.sub_value_attribute||(n.sub_value_attribute="templow"),n.forecast_low_position!=="below"&&(n.sub_value_position="beside")),delete n.forecast_show_min,delete n.forecast_low_position,n}));for(let i of Ma)i in e&&typeof e[i]!="string"&&delete e[i];return e}var de="top-left";function he(r){return r&&Number(r.area)===2?2:1}var Di=Object.freeze(["standard","compact","wide","home","panel"]),Ue=(r,e,t,a)=>({entity:r,attribute:"temperature",position:"custom",position_anchor:"top-left",position_x:`${t}px`,position_y:`${a}px`,text_size:`${e}px`,hide_icon:!0,hide_label:!0,background:!1,fancy_unit:!0,value_weight:"300"}),Ve=(r,e,t,a)=>({entity:r,position:"custom",position_anchor:"top-left",position_x:`${t}px`,position_y:`${a}px`,hide_icon:!0,hide_label:!0,background:!1,text_size:`${e}px`,value_weight:"600"}),P=(r,e,t,a)=>({entity:r,attribute:e,...t?{_layoutLabel:t}:{},_layoutOptional:!0,icon:a}),At=r=>({entity:r,forecast:"daily",forecast_offset:1,attribute:"temperature",icon:"weather",forecast_precision:0,sub_value_attribute:"templow",sub_value_position:"beside"}),ee=(r,e,t,a)=>({position:"custom",position_anchor:r,position_x:`${e}px`,position_y:`${t}px`,hide_icon:!0,hide_label:!0,background:!1,...a}),Et=(r,e,t,a)=>ee("top-right",a,58,{entity:r,forecast:"daily",forecast_offset:0,attribute:e,icon:t,hide_icon:!1,unit_format:"\xB0",forecast_precision:0,text_size:"16px",style:"inline"});function ve(r,e="",t="sun.sun"){return r==="standard"?{card_height:200,celestial_size:56,celestial_position:"dynamic_both",celestial_alignment:"right",celestial_x:45,chip_area_position:"bottom-left",chip_area_padding:"0px 0px 2px clamp(4px, 2.5cqw, 10px)",chip_area_gap:"clamp(4px, 3cqw, 14px)",chip_style:"vertical",chip_padding:"4px clamp(4px, 2cqw, 8px)",chip_text_size:"clamp(13px, 4.6cqw, 15px)",chip_label_size:"10px",chip_icon_size:"14px",chips:[Ue(e,62,18,8),Ve(e,16,21,86),P(e,"humidity","Humidity","mdi:water-percent"),P(e,"wind_speed","Wind","mdi:weather-windy"),At(e)]}:r==="compact"?{card_height:96,celestial_size:40,celestial_position:"fixed",celestial_alignment:"right",celestial_x:40,chip_area_position:"bottom-left",chip_area_padding:"0px 0px 2px 134px",chip_area_gap:"10px",chip_padding:"0px",chip_text_size:"13px",chip_icon_size:"14px",chips:[{...Ue(e,40,14,16),unit_format:"\xB0",fancy_unit:!1},Ve(e,15,136,18),P(e,"humidity",null,"mdi:water-percent"),P(e,"wind_speed",null,"mdi:weather-windy")]}:r==="wide"?{card_height:260,celestial_size:64,celestial_position:"dynamic_both",celestial_alignment:"center",celestial_x:0,chip_area_position:"right",chip_area_layout:"grid",chip_area_columns:2,chip_area_width:"38%",chip_area_padding:"0px 20px 0px 0px",chip_area_gap:"16px",chip_style:"vertical",chip_padding:"4px 8px",chip_text_size:"20px",chip_label_size:"11px",chip_icon_size:"16px",chips:[Ue(e,96,24,14),Ve(e,18,28,132),P(e,"humidity","Humidity","mdi:water-percent"),P(e,"wind_speed","Wind","mdi:weather-windy"),P(e,"pressure","Pressure","mdi:gauge"),{...At(e),unit_format:"\xB0",sub_value_format:"\xB0",sub_value_position:"below"}]}:r==="home"?{card_height:300,celestial_size:44,celestial_position:"fixed",celestial_alignment:"top-center",celestial_x:0,celestial_y:22,image_alignment:"top-right",image_scale:70,image_x:"16",image_y:"11%",image_max_width:58,wind_compass:"ticks",wind_compass_position:"top-right",wind_compass_speed:!0,wind_compass_cardinal:!1,chip_area_position:"bottom-right",chip_area_grouped:!0,chip_area_background:!0,card_background_style:"frosted",chip_style:"inline",chip_area_gap:"clamp(6px, 3.2cqw, 16px)",chip_area_padding:"2px clamp(4px, 2cqw, 10px)",chip_padding:"8px 6px",chip_text_size:"clamp(13px, 4.2cqw, 17px)",chip_icon_size:"clamp(14px, 4.2cqw, 17px)",chips:[ee("top-left",20,18,{entity:t,attribute:"next_setting",icon:"mdi:weather-sunset-down",hide_icon:!1,date_format:"%H:%M",text_size:"15px",value_weight:"700",style:"inline"}),ee("bottom-left",18,84,{entity:e,attribute:"temperature",unit_format:"\xB0",text_size:"72px",value_weight:"700"}),ee("bottom-left",21,62,{entity:e,text_size:"16px",value_weight:"500"}),{...P(e,"humidity",null,"mdi:water-percent"),hide_label:!0},{...P(e,"wind_speed",null,"mdi:weather-windy"),hide_label:!0},{...P(e,"pressure",null,"mdi:gauge"),hide_label:!0}]}:r==="panel"?{card_height:440,celestial_size:40,celestial_position:"fixed",celestial_alignment:"top-center",celestial_x:0,celestial_y:22,chip_area_position:"top-left",chip_area_padding:"96px 0px 0px 0px",chip_area_layout:"grid",chip_area_columns:2,chip_area_width:"100%",chip_area_gap:"10px",chip_area_background:!0,card_background_style:"frosted",chip_style:"stacked",chip_padding:"10px",chip_text_size:"17px",chip_label_size:"12px",chip_icon_size:"16px",chip_area_2:{position:"bottom-left",layout:"grid",columns:5,width:"100%",gap:"4px",style:"vertical"},forecast_curve:"soft",forecast_curve_height:40,chips:[ee("top-left",16,2,{entity:e,attribute:"temperature",unit_format:"\xB0",text_size:"68px",value_weight:"300"}),ee("top-right",20,20,{entity:e,text_size:"22px",value_weight:"700"}),Et(e,"templow","mdi:arrow-down-thin",20),Et(e,"temperature","mdi:arrow-up-thin",76),...[{...P(e,"wind_bearing","Wind","mdi:weather-windy"),bearing_icon:"arrow",bearing_format:"cardinal",sub_value_entity:e,sub_value_attribute:"wind_speed"},{...P(e,"humidity","Humidity","mdi:water-percent"),type:"bar",bar_min:0,bar_max:100,bar_height:"4px",bar_color:"#7fc8ff"},{...P(e,"uv_index","UV index","mdi:weather-sunny-alert"),type:"bar",bar_min:0,bar_max:11,bar_height:"4px",bar_threshold_mode:"segments",bar_thresholds:[{value:0,color:"#7bd88f"},{value:3,color:"#ffd166"},{value:6,color:"#ff9f43"},{value:8,color:"#ff5e57"}]},{entity:e,forecast:"daily",forecast_offset:0,attribute:"precipitation_probability",_layoutLabel:"Rain",_layoutOptional:!0,icon:"mdi:umbrella-outline",forecast_precision:0},P(e,"pressure","Pressure","mdi:gauge"),{entity:t,attribute:"next_setting",_layoutLabel:"Sunset",icon:"mdi:weather-sunset-down",date_format:"%H:%M"}].map(a=>({...a,_layoutGroup:"tiles",_layoutMax:4})),...[1,2,3,4,5].map(a=>({entity:e,forecast:"hourly",forecast_offset:a,attribute:"temperature",icon:"weather",unit_format:"\xB0",forecast_precision:0,value_weight:"700",label_size:"11px",padding:"4px 2px",area:2}))]}:null}var Ia=600,J=Object.freeze({day:"house-day.webp",night:"house-night.webp",rainDay:"house-rain-day.webp",rainNight:"house-rain-night.webp",snowDay:"house-snow-day.webp",snowNight:"house-snow-night.webp"}),Ge=Object.freeze({image_alignment:"bottom-right",image_scale:55,image_y:"19%"});function qe(r,e){if(!String(e&&e.image_alignment||"").trim()||!r||!("image_x"in r||"image_y"in r))return r;let{image_x:a,image_y:i,...n}=r;return n}var Ba=Object.freeze(["rainy","pouring","lightning-rainy","lightning","hail"]),Ha=Object.freeze(["snowy","snowy-rainy"]),te=r=>typeof r=="string"&&r.trim().toLowerCase()==="none",ye=r=>typeof r=="string"&&r.trim()!=="";function xe(r){return r?ye(r.image_day)||ye(r.image_night)||ye(r.image_folder)||ye(r.status_entity)||Array.isArray(r.image_conditions)&&r.image_conditions.length>0:!1}function Ke(r,e=import.meta.url){let t=i=>new URL(`./${i}`,e).href,a=r?[{entity:r,state:[...Ha],image_day:t(J.snowDay),image_night:t(J.snowNight)},{entity:r,state:[...Ba],image_day:t(J.rainDay),image_night:t(J.rainNight)}]:[];return{image_day:t(J.day),image_night:t(J.night),image_conditions:a}}function Ye(r){return r?String(r.card_layout??"").trim().toLowerCase()==="home"&&!te(r.image_day)&&!te(r.image_night)&&!xe(r):!1}var Ot=Object.freeze(["card_height","card_square","image_alignment","image_scale","image_x","image_y","image_max_width","chip_area_position","chip_area_layout","chip_area_columns","chip_area_align","chip_area_width","chip_area_height","chip_area_padding","chip_area_gap","chip_area_scroll_count","chip_area_grouped","chip_area_full_width","chip_area_background","chip_area_separator","chip_area_background_color","chip_style","chip_padding","chip_gap","chip_text_gap","chip_text_size","chip_label_size","chip_icon_size","chip_icon_padding","chip_icon_background","chip_icon_background_color","chip_background_color","card_background_style"]),zt=r=>[r.type||"",r.entity||"",r.attribute||"",r.forecast||"",Number(r.forecast_offset)||0].join("|"),ja=Object.freeze(["position","position_anchor","position_x","position_y","area","style","align","background","icon_background","background_color","icon_background_color","padding","text_size","label_size","inner_gap","text_gap","icon_size","icon_padding","width","height","value_weight","label_weight","chip_round","sub_value_size","sub_value_weight"]);function Lt(r,e){let t=new Set((e||[]).map(zt));return(Array.isArray(r)?r:[]).filter(a=>a&&typeof a=="object"&&!t.has(zt(a))).map(a=>{let i={...a};for(let n of ja)delete i[n];return i})}function Ft(r,e){let t={};return(Array.isArray(r)?r:[]).filter(a=>!(!a||typeof a!="object"||a._layoutOptional&&a.attribute&&e(a)===void 0||a._layoutGroup&&(t[a._layoutGroup]=(t[a._layoutGroup]||0)+1,t[a._layoutGroup]>a._layoutMax)))}function Ze(r,e){let t={};for(let[a,i]of Object.entries(r||{}))a.startsWith("_layout")||(t[a]=i);return e&&!t.name&&(t.name=e),t}function Pt(r){let e={};for(let t of Array.isArray(r)?r:[]){if(!t||typeof t!="object"||!t.forecast||t.attribute!=="temperature"||String(t.position||"").toLowerCase()==="custom")continue;let a=he(t);if(e[a]=(e[a]||0)+1,e[a]>=2)return!0}return!1}function Qe(r,e=0){let t=te(r.image_day)||te(r.image_night);t&&(r={...r},te(r.image_day)&&(r.image_day=""),te(r.image_night)&&(r.image_night=""));let a=String(r.card_layout??"").trim().toLowerCase();a==="wide"&&e>0&&e<Ia&&(a="standard");let i=ve(a,r.weather_entity||"",r.sun_entity||"sun.sun");if(!i)return r;let n=Array.isArray(r.chips)&&r.chips.length>0,s=a==="home"&&!t&&!xe(r)?Ke(r.weather_entity||""):null,d={...qe({...i,...s?Ge:null},r),...r,...s};return d.chips=n?r.layout_chips===!0?[...i.chips,...r.chips]:r.chips:i.chips,d}var Ri=Object.freeze(["dark","night","evening","on","true","below_horizon"]),Ua=Object.freeze(["on","true","open","unlocked","home","active"]),Ii=Object.freeze(["cloudy","rainy","pouring","lightning-rainy","snowy-rainy"]),Bi=Object.freeze({state:"cloudy",attributes:{temperature:"--",temperature_unit:"",wind_speed:0,wind_speed_unit:"",friendly_name:"Weather Unavailable"}}),Hi=Object.freeze({"clear-night":Object.freeze({type:"stars",count:280,cloud:0,wind:.1,sunCloudWarm:!1,atmosphere:"night",stars:420,vapor:6,vaporScale:.4,celestial:null,glow:null,types:null}),cloudy:Object.freeze({type:"cloud",count:0,cloud:40,overcast:!0,wind:.3,dark:!1,sunCloudWarm:!1,atmosphere:"overcast",stars:140,scale:1.2,vapor:28,vaporScale:.6,celestial:Object.freeze({count:7,baseScale:.7,baseOpacity:.8}),glow:Object.freeze([255,248,220,1.1,.5,1.7,1.3]),types:Object.freeze([["cumulus","cirrus","organic","cumulus","cumulus","cumulus","organic","cirrus","organic"]])}),fog:Object.freeze({type:"fog",count:0,cloud:0,wind:.2,sunCloudWarm:!1,atmosphere:"mist",foggy:!0,stars:20,scale:1.2,vapor:0,vaporScale:1.1,celestial:null,glow:Object.freeze([250,240,215,.8,.4,2,1.05]),types:Object.freeze([["organic","cumulus","organic","cumulus","organic"],["organic","cumulus","organic","organic","cumulus"]])}),hail:Object.freeze({type:"hail",count:150,cloud:42,overcast:!0,wind:.8,dark:!0,sunCloudWarm:!1,atmosphere:"storm",stars:50,scale:1.5,vapor:20,vaporScale:1.1,celestial:Object.freeze({count:4,baseScale:.63,baseOpacity:.58}),glow:Object.freeze([232,222,200,.18,.1,3,1]),types:Object.freeze([["organic","organic","cumulus","organic","organic","stratus","cumulus"],["organic","cumulus","organic","organic","cumulus","organic","stratus"],["organic","organic","organic","cumulus","stratus","cumulus","organic"]])}),lightning:Object.freeze({type:"rain",count:200,cloud:44,overcast:!0,wind:1,thunder:!0,dark:!0,sunCloudWarm:!1,atmosphere:"storm",stars:50,scale:1.4,vapor:22,vaporScale:1.1,celestial:Object.freeze({count:4,baseScale:.63,baseOpacity:.58}),glow:Object.freeze([232,222,200,.18,.1,3,1]),types:Object.freeze([["cumulus","organic","cumulus","organic","cumulus","cumulus","cumulus"]])}),"lightning-rainy":Object.freeze({type:"rain",count:150,cloud:44,overcast:!0,wind:1,thunder:!0,dark:!0,sunCloudWarm:!1,atmosphere:"storm",stars:50,scale:1.4,vapor:22,vaporScale:1.1,celestial:Object.freeze({count:4,baseScale:.63,baseOpacity:.58}),glow:Object.freeze([232,222,200,.18,.1,3,1]),types:Object.freeze([["organic","organic","cumulus","organic","organic","stratus","cumulus"],["organic","cumulus","organic","organic","cumulus","organic","cumulus"],["organic","organic","organic","cumulus","cumulus","cumulus","organic"]])}),pouring:Object.freeze({type:"rain",count:220,cloud:44,overcast:!0,wind:.6,dark:!0,sunCloudWarm:!1,atmosphere:"pouring",stars:40,scale:1.4,vapor:20,vaporScale:1,celestial:Object.freeze({count:4,baseScale:.58,baseOpacity:.55}),glow:Object.freeze([240,225,195,.4,.2,2.2,1]),types:Object.freeze([["cumulus","cumulus","cumulus","cumulus","cumulus","cumulus","cumulus"]])}),rainy:Object.freeze({type:"rain",count:120,cloud:40,overcast:!0,wind:.3,sunCloudWarm:!1,atmosphere:"rain",stars:60,scale:1.2,vapor:16,vaporScale:.9,celestial:Object.freeze({count:5,baseScale:.7,baseOpacity:.65}),glow:Object.freeze([250,238,210,.55,.3,2,1]),types:Object.freeze([["cumulus","organic","cumulus","organic","cumulus","organic","cumulus"]])}),snowy:Object.freeze({type:"snow",count:60,cloud:38,overcast:!0,wind:.3,sunCloudWarm:!1,atmosphere:"snow",stars:90,scale:1.2,vapor:14,vaporScale:.8,celestial:Object.freeze({count:6,baseScale:.66,baseOpacity:.68}),glow:Object.freeze([248,244,230,.7,.3,1.8,1]),types:Object.freeze([["cumulus","organic","cumulus","organic","cumulus","cumulus","cumulus"]])}),"snowy-rainy":Object.freeze({type:"mix",count:100,cloud:38,overcast:!0,wind:.4,sunCloudWarm:!1,atmosphere:"snow",stars:125,scale:1.4,vapor:14,vaporScale:.8,celestial:Object.freeze({count:6,baseScale:.66,baseOpacity:.68}),glow:Object.freeze([248,244,230,.7,.3,1.8,1]),types:Object.freeze([["organic","organic","cumulus","organic","stratus","cumulus","cirrus"],["organic","cumulus","organic","cirrus","stratus","organic"],["organic","organic","organic","stratus","cumulus","cumulus","cirrus"]])}),partlycloudy:Object.freeze({type:"cloud",count:0,cloud:18,wind:.2,sunCloudWarm:!0,atmosphere:"fair",stars:160,scale:1.2,vapor:18,vaporScale:.8,celestial:null,glow:Object.freeze([255,240,200,.95,1,1.1,1]),types:Object.freeze([["cumulus","cirrus","cumulus","cumulus","organic","organic","cirrus"],["cumulus","cumulus","cumulus","organic","cirrus","cirrus","organic"],["cumulus","cumulus","cumulus","organic","organic","cumulus","stratus"],["cumulus","organic","cirrus","cirrus","cirrus","organic","cumulus"]])}),windy:Object.freeze({type:"cloud",count:0,cloud:22,wind:1,windVapor:!0,flow:!0,sunCloudWarm:!1,atmosphere:"windy",stars:125,scale:1.3,vapor:28,vaporScale:1.2,celestial:Object.freeze({count:3,baseScale:.52,baseOpacity:.55}),glow:Object.freeze([252,248,225,.95,.6,1.4,1]),types:Object.freeze([["cumulus","cumulus","organic","cumulus","cumulus","cumulus","organic","organic","organic"]])}),"windy-variant":Object.freeze({type:"cloud",count:0,cloud:15,wind:1.1,flow:!0,dark:!1,windVapor:!0,sunCloudWarm:!1,atmosphere:"windy",stars:125,scale:1.2,vapor:26,vaporScale:1.1,celestial:Object.freeze({count:3,baseScale:.52,baseOpacity:.55}),glow:Object.freeze([252,248,225,.95,.6,1.4,1]),types:Object.freeze([["organic","cumulus","cumulus","organic","organic","cumulus","organic"],["cumulus","organic","cumulus","organic","cumulus","organic","organic"],["cumulus","organic","organic","cumulus","organic","cumulus","organic"]])}),sunny:Object.freeze({type:"sun",count:0,cloud:0,wind:.1,sunCloudWarm:!1,atmosphere:"clear",stars:0,vapor:26,vaporScale:.9,celestial:null,glow:Object.freeze([255,244,210,1,1,1,1]),types:Object.freeze([["cirrus","stratus","cirrus","organic","cirrus"],["cirrus","cirrus","organic","cirrus","organic"],["cirrus","cirrus","cirrus","cirrus","organic"]])}),exceptional:Object.freeze({type:"sun",count:0,cloud:12,wind:.1,sunCloudWarm:!1,atmosphere:"exceptional",stars:420,vapor:24,vaporScale:.8,celestial:null,glow:Object.freeze([255,246,215,1,1,1,1]),types:Object.freeze([["cirrus","cirrus"],["cirrus","cirrus"],["stratus","cirrus"]])}),default:Object.freeze({type:"none",count:0,cloud:6,wind:.1,sunCloudWarm:!1,atmosphere:"fair",stars:260,vapor:12,vaporScale:.7,celestial:null,glow:Object.freeze([255,240,200,.95,1,1.1,1]),types:Object.freeze([["cumulus","cumulus","organic","organic","stratus","cirrus"],["organic","organic","cumulus","cumulus","stratus","stratus"],["cirrus","cirrus","cumulus","organic","stratus","stratus"]])})}),ji=Object.freeze({"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant",exceptional:"mdi:weather-sunny-alert",default:"mdi:weather-cloudy"}),Va=Object.freeze({temperature:"mdi:thermometer",apparent_temperature:"mdi:thermometer-lines",humidity:"mdi:water-percent",pressure:"mdi:gauge",wind_speed:"mdi:weather-windy",wind_bearing:"mdi:compass-outline",wind_gust_speed:"mdi:weather-windy-variant",visibility:"mdi:eye-outline",dew_point:"mdi:thermometer-low",uv_index:"mdi:weather-sunny-alert",cloud_coverage:"mdi:cloud-outline",ozone:"mdi:weather-hazy"}),Ui=Object.freeze({...Va,condition:"mdi:weather-partly-cloudy",templow:"mdi:thermometer-low",precipitation:"mdi:weather-rainy",precipitation_probability:"mdi:weather-rainy"}),Vi=Object.freeze({new_moon:{illumination:0,direction:"right"},waxing_crescent:{illumination:.25,direction:"right"},first_quarter:{illumination:.5,direction:"right"},waxing_gibbous:{illumination:.75,direction:"right"},full_moon:{illumination:1,direction:"none"},waning_gibbous:{illumination:.75,direction:"left"},last_quarter:{illumination:.5,direction:"left"},waning_crescent:{illumination:.25,direction:"left"}}),Gi=Object.freeze({MAX_SHOOTING_STARS:2}),qi=Object.freeze(["_rain","_snow","_hail","_splashes","_settled","_leaves","_clouds","_fgClouds","_stars","_fogBanks","_windVapor","_shootingStars","_planes","_birds","_comets","_celestialClouds"]),Ki=Object.freeze({maria:[{dx:-9,dy:2,rx:7,ry:9,rot:.2},{dx:8,dy:-6,rx:6,ry:4,rot:-.3},{dx:-2,dy:10,rx:5,ry:3,rot:.1}],mariaInner:[{dx:-9,dy:2,rx:4,ry:6,rot:.2},{dx:8,dy:-6,rx:3,ry:2,rot:-.3},{dx:-2,dy:10,rx:2.5,ry:1.5,rot:.1}],detail:[{dx:6,dy:5,r:2.2},{dx:-5,dy:-8,r:1.8},{dx:3,dy:-12,r:1.6},{dx:-13,dy:-3,r:1.5},{dx:11,dy:4,r:1.5}],rimHighlights:[{dx:-12,dy:-1,r:1},{dx:5,dy:-9,r:1},{dx:4,dy:3,r:.9}]}),Yi=Object.freeze({newMoon:{blue:[{rgb:"140,155,180",op:.1}],dark:[{rgb:"40,45,55",op:.8},{rgb:"80,90,110",op:.15}]},darkSide:{blue:{rgb:"120,135,165",op:.14},dark:{rgb:"35,40,50",op:.9}},ringStroke:{blue:{rgb:"100,125,168",op:.22}},glow:{blue:{peak:.75,stops:[[0,"90,115,170",.75],[.3,"100,125,175",.35],[.6,"115,138,180",.12],[1,"130,150,190",0]]}},fullDisc:{blue:{peak:.88,stops:[[0,"165,180,210",.88],[.5,"125,145,185",.8],[1,"95,115,160",.7]]},dark:{peak:.95,stops:[[0,"255,255,250",.95],[.7,"230,235,245",.9],[1,"200,210,230",.85]]}},partDisc:{blue:{peak:.85,stops:[[0,"165,180,210",.85],[.6,"125,145,185",.75],[1,"95,115,160",.65]]},dark:{peak:.95,stops:[[0,"255,255,250",.95],[.6,"235,240,248",.9],[1,"210,220,235",.85]]}},lightDisc:{blue:"rgb(225,232,248)"}}),Zi=Object.freeze([[6,0,-6,0],[-5,0,-8,-4],[1,0,-2,2]]);var Qi=Object.freeze({bg:[1.2,.4,.35,.2,.04,.04],mid:[1.8,.6,.6,.25,.02,.02],hero:[2.2,.8,.85,.15,.005,.01]}),Xi=Object.freeze([[.3,42,90,42],[.85,36,85,46],[1,28,90,38]]),Ji=Object.freeze([[.3,215,30,88],[.85,200,5,95],[1,35,35,85]]),er=Object.freeze([3,-3]),tr=Object.freeze(new Set(["rain","hail","fog","lightning","lightning-rainy","pouring","rainy","snowy-rainy"])),ar=Object.freeze(new Set(["lightning","lightning-rainy","pouring"])),ir=Object.freeze(new Set(["rain","rainy","hail","snowy-rainy","fog"])),rr=Object.freeze({darkNight:[160,165,174,104,109,120,50,54,63,.8,.8,.12],darkDay:[218,228,250,110,128,176,52,66,114,.86,.62,.07],lightStorm:[255,255,255,198,208,228,114,129,165,1,.89,.15],lightThunder:[196,202,216,116,124,142,52,58,74,.96,.92,.18],lightRain:[255,255,255,202,212,232,120,136,174,1,.88,.14],lightFair:[255,255,255,222,228,240,138,152,190,1,.76,.14],lightOvercast:[255,255,255,222,228,240,138,152,190,1,.76,.14],lightDefault:[252,254,255,210,218,234,118,134,174,1,.77,.14]}),nr=Object.freeze({cumulus:Object.freeze({layers:[1,2],jitterX:[.92,.2],jitterY:[.88,.22],stretch:[1.12,.12],flattenMul:1.35,yBand:[.2,-.06],profile:[.25,.68,1.15,1.12,.9],tint:[0,0,-3,0,2,4,-6,0,10]}),organic:Object.freeze({layers:[1,2],jitterX:[.855,.18],jitterY:[.945,.21],stretch:[1,0],flattenMul:1.15,yBand:[.12,-.04],profile:[.26,.72,.9,1.04,.92],tint:[0,0,0,0,0,0,0,0,0]}),stratus:Object.freeze({layers:[2,3],jitterX:[.95,.15],jitterY:[.92,.12],stretch:[1.08,.2],flattenMul:.9,yBand:[.1,.42],profile:[.15,.85,.75,1.18,.95],tint:[0,-2,0,-8,-6,6,-2,-2,4]}),cirrus:Object.freeze({layers:[3,4],jitterX:[.95,.15],jitterY:[.92,.12],stretch:[1.35,.35],flattenMul:.82,yBand:[.04,.22],profile:[.12,.4,.62,1,.88],tint:[0,0,-6,4,2,-4,4,4,-2],uncinus:[.6,1.15,.2,.85]}),storm:Object.freeze({layers:[1,2],jitterX:[.855,.18],jitterY:[.945,.21],stretch:[1,0],flattenMul:1,yBand:[.12,-.04],profile:[.4,.78,1.05,1.15,.88],tint:[0,0,0,0,0,0,-3,0,4]}),scud:Object.freeze({layers:[5,5],jitterX:[1,0],jitterY:[1,0],stretch:[.96,0],flattenMul:.9,yBand:[0,.75],profile:[.2,.65,1,1.08,.93],tint:[0,0,0,-6,-4,8,-4,-2,6]})}),or=Object.freeze({warm:Object.freeze({litR:255,litG:252,litB:235,midR:252,midG:230,midB:188,shadowR:220,shadowG:188,shadowB:142}),cool:Object.freeze({litR:255,litG:255,litB:255,midR:215,midG:224,midB:240,shadowR:148,shadowG:162,shadowB:192}),moon:Object.freeze({litR:165,litG:170,litB:179,midR:74,midG:79,midB:92,shadowR:26,shadowG:29,shadowB:36}),moonLight:Object.freeze({litR:248,litG:250,litB:255,midR:218,midG:226,midB:242,shadowR:142,shadowG:156,shadowB:196}),darkDay:Object.freeze({litR:222,litG:232,litB:252,midR:148,midG:165,midB:208,shadowR:60,shadowG:76,shadowB:122})});var sr=Object.freeze({RESIZE_DEBOUNCE_MS:150,VISIBILITY_THRESHOLD:.01,REVEAL_TRANSITION_MS:0,MAX_DPR:2,MAX_PIXELS:2073600,MAX_PIXELS_ULTRA:4147200}),lr=Object.freeze({darken:"brightness(0.72) contrast(1.1)",vivid:"saturate(1.5) contrast(1.12) brightness(1.02)",muted:"saturate(0.55) brightness(1.08)",warm:"sepia(0.25) saturate(1.15) brightness(1.0)"}),cr=Object.freeze(["weather-overcast","weather-rainy","weather-storm","weather-snow","weather-partly","weather-fog","weather-exceptional","weather-pouring"]),dr=Object.freeze(["pos-top-left","pos-top-center","pos-top-right","pos-left","pos-center","pos-right","pos-bottom-left","pos-bottom-center","pos-bottom-right"]),hr=Object.freeze({clear:1,exceptional:1,fair:.75,windy:.7,mist:.3,overcast:.15,rain:.05,snow:.05,pouring:0,storm:0,night:0}),ur=Object.freeze({mist:"weather-fog",fog:"weather-fog",overcast:"weather-overcast",windy:"weather-overcast",fair:"weather-partly",rain:"weather-rainy",pouring:"weather-pouring",storm:"weather-storm",snow:"weather-snow",exceptional:"weather-exceptional"}),Ga=Object.freeze({de:"Bitte pr\xFCfen Sie Ihren Wetteranbieter",en:"Please check your weather provider"});var _r=Object.freeze([["figtree-latin-ext-wght-normal.woff2","U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF"],["figtree-latin-wght-normal.woff2","U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"]]);var br=Date.UTC(2e3,0,6,18,14);function Wt(r,e,t,a,i){let n=String(r||"").trim(),s=String(a||"").toLowerCase().split("-")[0];if(s==="en")return t;if(s==="de"||!n)return i?i(t):t;let c=String(e||"").replace(/_/g," ").trim().toLowerCase();if(s&&s!=="en"&&i&&n.toLowerCase()===c){let d=i(t);if(d&&d!==t)return d}return n}var qa=[["Free","Frei"],["Standard","Standard"],["Compact","Kompakt"],["Wide","Breit"],["The card shows the chips of its layout.","Die Karte zeigt die Chips ihres Layouts."],["These are the chips of the layout. Your first change makes them your own chips.","Das sind die Chips des Layouts. Mit deiner ersten \xC4nderung werden sie zu deinen eigenen Chips."],["Not shown on this card: the curve needs at least two forecast chips with the temperature in a chip row, like the next hours of the Panel layout.","Auf dieser Karte nicht zu sehen: Die Kurve braucht mindestens zwei Vorhersage-Chips mit der Temperatur in einer Chip-Leiste, wie die n\xE4chsten Stunden im Panel-Layout."],["Fall out of the card","Aus der Card fallen"],["Veil behind the text","Schleier hinter dem Text"],["Rain and snow fall out of the bottom of the card onto the dashboard and fade there.","Regen und Schnee fallen unten aus der Card auf das Dashboard und verblassen dort."],["A soft veil behind the chip row keeps the text readable on any sky.","Ein weicher Schleier hinter der Chip-Reihe h\xE4lt den Text auf jedem Himmel lesbar."],["Leaves","Bl\xE4tter"],["Amount of leaves","Menge der Bl\xE4tter"],["Amount of rain","Regenmenge"],["Amount of snow","Schneemenge"],["Splashes","Spritzer"],["Snow edge","Schneekante"],["Snow has no sensor of its own. A precipitation sensor that measures melted snow, like a weather service's or a heated gauge, sets it too; this slider scales it on top.","F\xFCr Schnee gibt es keinen eigenen Sensor. Ein Niederschlagssensor, der geschmolzenen Schnee misst, etwa von einem Wetterdienst oder ein beheizter Regenmesser, bestimmt ihn mit; dieser Regler skaliert ihn zus\xE4tzlich."],["Rain & snow","Regen & Schnee"],["1\xD7 is the usual amount for the weather. The rain sensor, if you have one, still sets how hard it rains.","1\xD7 ist die \xFCbliche Menge f\xFCr das Wetter. Ein Regensensor bestimmt weiterhin, wie stark es regnet."],["Part of the drops splash on the bottom edge of the card.","Ein Teil der Tropfen spritzt an der Unterkante der Card auf."],["A thin edge of snow builds up along the bottom of the card.","Am unteren Rand der Card bildet sich eine d\xFCnne Schneekante."],["Shows wind direction and strength in windy weather, and in rain, hail or snow from 40 km/h. Leaves are green in spring and summer and turn to autumn colours in autumn and winter.","Zeigt Windrichtung und -st\xE4rke bei windigem Wetter und bei Regen, Hagel oder Schnee ab 40 km/h. Bl\xE4tter sind im Fr\xFChling und Sommer gr\xFCn und im Herbst und Winter herbstlich gef\xE4rbt."],["(choose an entity)","(Entit\xE4t w\xE4hlen)"],["(no entity)","(keine Entit\xE4t)"],["+{n} days","+{n} Tage"],["0 = today/now, 1 = tomorrow/next hour, etc.","0 = heute/jetzt, 1 = morgen/n\xE4chste Stunde usw."],["1\xD7 is about one shooting star every 12 s and a comet about once a minute (Ultra, clear night).","1\xD7 hei\xDFt etwa eine Sternschnuppe alle 12 s und ein Komet etwa pro Minute (Ultra, klare Nacht)."],["A chip shows one value, for example the temperature, the wind or tomorrow's forecast. All chips share one area whose position and layout you set below. Single chips can be placed freely.","Ein Chip zeigt einen Wert, zum Beispiel die Temperatur, den Wind oder die Vorhersage f\xFCr morgen. Alle Chips liegen in einem gemeinsamen Bereich, dessen Position und Anordnung du unten festlegst. Einzelne Chips lassen sich frei platzieren."],["A color filter applied to clouds.","Ein Farbfilter f\xFCr die Wolken."],["A color filter applied to the sun.","Ein Farbfilter f\xFCr die Sonne."],["A veil with poor visibility or high humidity.","Ein Schleier bei schlechter Sicht oder hoher Luftfeuchte."],["Add any Home Assistant card, for example an entities or history card. The cards are shown on top of the sky. Grids and stacks work too.","F\xFCge beliebige Home-Assistant-Karten ein, zum Beispiel eine Entit\xE4ten- oder Verlaufskarte. Die Karten liegen \xFCber dem Himmel. Raster und Stapel funktionieren auch."],["Add card","Karte hinzuf\xFCgen"],["Add chip","Chip hinzuf\xFCgen"],["Add threshold","Schwelle hinzuf\xFCgen"],["Adds a CSS class to the embedded cards container (useful with card_mod).","F\xFCgt dem Bereich der eingebetteten Karten eine CSS-Klasse hinzu (n\xFCtzlich mit card_mod)."],["Adds a soft fade to the left and right edges.","Blendet den linken und rechten Rand weich aus."],["Adds a soft fade to the top and bottom edges.","Blendet den oberen und unteren Rand weich aus."],["Advanced options","Erweiterte Optionen"],["Align content","Inhalt ausrichten"],["Alignment","Ausrichtung"],["An entity whose state switches between light and dark mode.","Eine Entit\xE4t, deren Zustand zwischen hellem und dunklem Modus wechselt."],["Animation","Animation"],["Animation Speed","Animationstempo"],["Arrangement","Anordnung"],["Attribute","Attribut"],["Auto","Auto"],["Auto (Home Assistant)","Automatisch (Home Assistant)"],["Background","Hintergrund"],["Background Style","Hintergrundstil"],["Background color","Hintergrundfarbe"],["Background color (all chips)","Hintergrundfarbe (alle Chips)"],["Background color based on the weather.","Hintergrundfarbe passend zum Wetter."],["Balanced","Ausgewogen"],["Bar","Balken"],["Bar color","Balkenfarbe"],["Bar entity","Balken-Entit\xE4t"],["Battery saver","Akku schonen"],["Beams of light through broken clouds.","Lichtstrahlen durch aufgelockerte Wolken."],["Behind animations","Hinter den Animationen"],["Below","Darunter"],["Beside value","Neben dem Wert"],["Bird Animation Speed","Vogeltempo"],["Bird-only speed multiplier applied on top of animation speed.","Tempo nur f\xFCr V\xF6gel, zus\xE4tzlich zum Animationstempo."],["Birds","V\xF6gel"],["Birds & planes","V\xF6gel & Flugzeuge"],["Birds at night","V\xF6gel auch nachts"],["Birds per flock","V\xF6gel pro Schwarm"],["Blue hour","Blaue Stunde"],["Golden hour","Goldene Stunde"],["Bold","Fett"],["Bottom","Unten"],["Cancel","Abbrechen"],["Card Height","Kartenh\xF6he"],["Card Offset","Kartenversatz"],["Card Padding","Innenabstand"],["Card Style","Kartenstil"],["Card style","Kartenstil"],["Center","Mitte"],["Chip Layout","Chip-Aufbau"],["Chip area","Chip-Bereich"],["Chip background","Chip-Hintergrund"],["Chip layout","Chip-Aufbau"],["Chip padding","Chip-Innenabstand"],["Chip style","Chip-Stil"],["Chip type","Chip-Art"],["Chips","Chips"],["Chips gap","Abstand zwischen Chips"],["Choose a preset or fine-tune each setting below.","W\xE4hle eine Voreinstellung oder passe jeden Wert darunter an."],["Clear","Leeren"],["Clear color","Farbe entfernen"],["Clip","Abschneiden"],["Cloud Detail","Wolken-Detail"],["Cloud Filter","Wolken-Filter"],["Cloud amount from data","Wolkenmenge aus Messwert"],["Cloud coverage","Bew\xF6lkung"],["Color Mode","Farbmodus"],["Color mode","Farbmodus"],["Color thresholds","Farbschwellen"],["Colors","Farben"],["Columns","Spalten"],["Comets","Kometen"],["Condition","Wetterlage"],["Container Background Color","Hintergrundfarbe des Bereichs"],["Container background color","Hintergrundfarbe des Bereichs"],["Container padding","Innenabstand des Bereichs"],["Content alignment","Ausrichtung des Inhalts"],["Contrast","Kontrast"],["Custom unit","Eigene Einheit"],["Custom: you changed values of the preset.","Eigene: Du hast Werte der Voreinstellung ge\xE4ndert."],["Daily","T\xE4glich"],["Dark","Dunkel"],["Darken","Dunkler"],["Data","Daten"],["Day Image URL","Bild-URL Tag"],["Day image shown while the status entity is active.","Tagbild, solange die Status-Entit\xE4t aktiv ist."],["Days ahead","Tage voraus"],["Decimal places","Nachkommastellen"],["Deep blue sky after sunset and before sunrise.","Tiefblauer Himmel nach Sonnenuntergang und vor Sonnenaufgang."],["Warm light on the sky and clouds when the sun is low, orange to violet at sunset.","Warmes Licht auf Himmel und Wolken bei tiefer Sonne, orange bis violett zum Sonnenuntergang."],["Default","Standard"],["Delete","L\xF6schen"],["Detailed clouds","Detaillierte Wolken"],["Disable Chips","Chips ausschalten"],["Divider between chips","Trennlinie zwischen Chips"],["Duplicate","Duplizieren"],["Effect Quality","Effekt-Qualit\xE4t"],["Effect Quality is Off, so there are no shooting stars or comets.","Die Effekt-Qualit\xE4t steht auf Aus, deshalb gibt es keine Sternschnuppen und Kometen."],["Effect Quality is Off, so these effects are not drawn.","Die Effekt-Qualit\xE4t steht auf Aus, deshalb werden diese Effekte nicht gezeichnet."],["Effect Quality is Off: sun rays, haze, ground mist and frost are not drawn. Blue hour, golden hour and cloud amount still work.","Die Effekt-Qualit\xE4t steht auf Aus: Sonnenstrahlen, Dunst, Bodennebel und Frost werden nicht gezeichnet. Blaue Stunde, goldene Stunde und Wolkenmenge wirken weiter."],["Ellipsis (\u2026)","Auslassung (\u2026)"],["Embedded Cards CSS Class","CSS-Klasse der eingebetteten Karten"],["Embedded Cards Position","Position der eingebetteten Karten"],["Embedded cards","Eingebettete Karten"],["Entity","Entit\xE4t"],["Entity not found","Entit\xE4t nicht gefunden"],["Plus more comets, clouds lit by the sun and more wind lines","Dazu mehr Kometen, von der Sonne beleuchtete Wolken und mehr Windlinien"],["Fade Left & Right Edges","Links & rechts ausblenden"],["Fade Top & Bottom Edges","Oben & unten ausblenden"],["Fancy unit","Sch\xF6ne Einheit"],["Fauna","Tiere"],["Fine tuning (gaps, sizes, colors)","Feineinstellungen (Abst\xE4nde, Gr\xF6\xDFen, Farben)"],["Moves the image sideways from its spot, positive to the right. Pixels or CSS, e.g. -20 or 10% (of the card width).","Verschiebt das Bild seitlich von seinem Platz, positiv nach rechts. Pixel oder CSS, z. B. -20 oder 10% (der Kartenbreite)."],["Fine-tune image position. Pixels or CSS values, e.g. -20 or 10%.","Feinjustierung des Bildes. Pixel oder CSS-Werte, z. B. -20 oder 10%."],["Moves the image away from the edge it sits at (up from the bottom). Pixels or CSS, e.g. 10 or -5% (of the card height).","Verschiebt das Bild weg von seinem Rand (unten: nach oben). Pixel oder CSS, z. B. 10 oder -5% (der Kartenh\xF6he)."],["Fixed","Fest"],["Flow field","Str\xF6mung"],["Follow another entity (e.g. the sun)","Einer anderen Entit\xE4t folgen (z. B. der Sonne)"],["Follow my Home Assistant theme","Meinem Home-Assistant-Theme folgen"],["Following Home Assistant display precision","Folgt der Anzeigegenauigkeit von Home Assistant"],["Force dark mode","Immer dunkel"],["Force light mode","Immer hell"],["Forecast","Vorhersage"],["Forecast attribute","Vorhersage-Attribut"],["Forecast requires a weather entity.","Die Vorhersage braucht eine Wetter-Entit\xE4t."],["Forecast type","Vorhersageart"],["Frame Rate","Bildrate"],["Free positioning","Frei platzieren"],["Frequency","H\xE4ufigkeit"],["Frosted","Milchglas"],["Frosted: translucent glass effect. Contrast: solid and readable. Theme: follows your HA theme colours.","Milchglas: durchscheinender Glaseffekt. Kontrast: deckend und gut lesbar. Theme: folgt den Farben deines HA-Themes."],["Full","Voll"],["Full Width","Volle Breite"],["Full width chips","Chips in voller Breite"],["Gap","Abstand"],["Gaps","Abst\xE4nde"],["Global animation speed multiplier for all motion.","Gesamttempo f\xFCr jede Bewegung auf der Karte."],["Gradient","Verlauf"],["Graphics","Grafik"],["Grid","Raster"],["Ground mist","Bodennebel"],["Frost","Frost"],["Weather data","Wetterdaten"],["HA theme","HA-Theme"],["Haze","Dunst"],["Height","H\xF6he"],["Help","Hilfe"],["Hide","Ausblenden"],["Hide All Text","Alle Texte ausblenden"],["Hide icon","Symbol ausblenden"],["Hides all text overlays in one toggle.","Blendet alle Texte und Einblendungen auf einmal aus."],["High","Hoch"],["Higher values sit in front of other cards.","H\xF6here Werte liegen vor anderen Karten."],["Horizontal Offset","Versatz waagerecht"],["Horizontal alignment of chips within the container.","Waagerechte Ausrichtung der Chips im Bereich."],["Horizontal offset from the alignment edge, in pixels.","Waagerechter Abstand vom Ausrichtungsrand, in Pixeln."],["Hourly","St\xFCndlich"],["Hours ahead","Stunden voraus"],["How label text behaves when it is too long.","Was passiert, wenn die Beschriftung zu lang ist."],["How to add them","So f\xFCgst du sie hinzu"],["Humidity","Luftfeuchte"],["Icon","Symbol"],["Icon background","Symbol-Hintergrund"],["Icon background color","Hintergrundfarbe des Symbols"],["Icon background color (all chips)","Hintergrundfarbe der Symbole (alle Chips)"],["Icon folder","Symbol-Ordner"],["Icon size","Symbolgr\xF6\xDFe"],["Icon/text gap","Abstand Symbol/Text"],["Image Offset","Bildversatz"],["Image Position","Bildposition"],["Image Scale (%)","Bildgr\xF6\xDFe (%)"],["Fade time (s)","\xDCberblendzeit (s)"],["How long one image blends into the next when it changes, for example at sunset. 0 switches at once.","Wie lange ein Bild beim Wechsel in das n\xE4chste \xFCberblendet, zum Beispiel bei Sonnenuntergang. 0 wechselt sofort."],["Image height as a percentage of the card height.","Bildh\xF6he in Prozent der Kartenh\xF6he."],["Immersive","Immersive"],["In pixels, e.g. 220. Use 'auto' for dashboard grid layouts.","In Pixeln, z. B. 220. \u201Eauto\u201C f\xFCr Raster-Layouts im Dashboard."],["In the \u201CImmersive\u201D style the card has no sky or background of its own and works as a dashboard header. Full width and edge fades are only available there.","Im Stil \u201EImmersive\u201C hat die Karte keinen eigenen Himmel und keinen Hintergrund und eignet sich als Kopfbereich eines Dashboards. Volle Breite und weiche R\xE4nder gibt es nur dort."],["Inline","Nebeneinander"],["Inner padding, e.g. 16px or 12px 20px.","Innenabstand, z. B. 16px oder 12px 20px."],["Invalid height. Use auto, 160, 160px, 40vh, or 80%.","Ung\xFCltige H\xF6he. Erlaubt sind auto, 160, 160px, 40vh oder 80%."],["Label","Beschriftung"],["Label Attribute","Attribut der Beschriftung"],["Label Entity","Entit\xE4t der Beschriftung"],["Label overflow","\xDCberlauf der Beschriftung"],["Label text size","Schriftgr\xF6\xDFe Beschriftung"],["Label/value gap","Abstand Beschriftung/Wert"],["Layer Order","Ebenen-Reihenfolge"],["Layout","Anordnung"],["Left","Links"],["Light","Hell"],["Live entity value","Aktueller Entit\xE4tswert"],["Look","Darstellung"],["Low","Niedrig"],["Low resolution","Niedrige Aufl\xF6sung"],["MDI icon, or type 'weather' for a dynamic icon.","MDI-Symbol oder \u201Eweather\u201C f\xFCr ein Wettersymbol."],["Manual override","Manuell festgelegt"],["Matches forecast","Passt zur Vorhersage"],["Matches weather","Passt zum Wetter"],["Max","Max"],["Maximum detail","H\xF6chstes Detail"],["Maximum smoothness","Maximal fl\xFCssig"],["Medium","Mittel"],["Min","Min"],["Mist near the dew point, at night and in the morning.","Bodennebel nahe dem Taupunkt, nachts und morgens."],["Rime on the card below 0 \xB0C, or just above it in very humid air. Colder air lets it reach further in.","Reif auf der Karte unter 0 \xB0C, oder knapp dar\xFCber bei sehr feuchter Luft. Je k\xE4lter, desto weiter w\xE4chst er herein."],["Moderate detail","Mittleres Detail"],["Moon Phase Entity","Mondphasen-Entit\xE4t"],["More in the docs","Mehr in der Doku"],["Move down","Nach unten"],["Move up","Nach oben"],["Moving sun","Sonne wandert"],["Moving sun & moon","Sonne & Mond wandern"],["Muted","Ged\xE4mpft"],["Native resolution","Volle Aufl\xF6sung"],["Near planes fly faster than distant ones; the slider scales all of them.","Nahe Flugzeuge fliegen schneller als ferne; der Regler \xE4ndert alle gleich."],["Night Image URL","Bild-URL Nacht"],["Night image shows","Nachtbild erscheint"],["From sunset to sunrise","Von Sonnenuntergang bis Sonnenaufgang"],["While the card is dark (Color mode)","Solange die Card dunkel ist (Farbmodus)"],["Applies to every image of the card, the state images too. Without a sun entity the color mode decides.","Gilt f\xFCr alle Bilder der Card, auch f\xFCr die Zustandsbilder. Ohne Sonnen-Entit\xE4t entscheidet der Farbmodus."],["Night image shown while the status entity is active.","Nachtbild, solange die Status-Entit\xE4t aktiv ist."],["Night sky","Nachthimmel"],["No cards yet.","Noch keine Karten."],["No image","Kein Bild"],["The weather only, without extra effects","Nur das Wetter, ohne Zusatzeffekte"],["None","Keiner"],["Normal","Normal"],["Now","Jetzt"],["Number of equal-width columns in grid layout.","Anzahl gleich breiter Spalten im Raster."],["Off","Aus"],["Offset","Versatz"],["Offset from edge","Abstand vom Rand"],["On","An"],["One shared background","Ein gemeinsamer Hintergrund"],["Opacity","Deckkraft"],["Optional. Current rain intensity in mm/h or in/h, so rain and snow follow the measured amount. Only sensors with these units are listed.","Optional. Aktuelle Regenst\xE4rke in mm/h oder in/h, damit Regen und Schnee der gemessenen Menge folgen. Es erscheinen nur Sensoren mit diesen Einheiten."],["Other Home Assistant cards inside this card","Andere Home-Assistant-Karten in dieser Karte"],["Padding","Innenabstand"],["Padding around icon","Abstand um das Symbol"],["Performance Preset","Voreinstellung"],["Pick an entity for this chip.","W\xE4hle eine Entit\xE4t f\xFCr diesen Chip."],["Placement","Platzierung"],["Plane speed","Flugzeugtempo"],["Planes","Flugzeuge"],["Position","Position"],["Position & size","Position & Gr\xF6\xDFe"],["Position Mode","Positionsmodus"],["Precipitation","Niederschlag"],["Precipitation Sensor","Niederschlagssensor"],["Pressure","Luftdruck"],["Put your images in /config/www/ and enter them as /local/house-day.png. Transparent PNGs look best. Without a night image the day image is used.","Lege deine Bilder unter /config/www/ ab und trage sie als /local/haus-tag.png ein. Transparente PNGs sehen am besten aus. Ohne Nachtbild wird das Tagbild verwendet."],["Quick add:","Schnell hinzuf\xFCgen:"],["Rain chance","Regenwahrscheinlichkeit"],["Rain probability","Regenwahrscheinlichkeit"],["Haze, ground mist, sun rays, fog banks, shooting stars and comets","Dunst, Bodennebel, Sonnenstrahlen, Nebelb\xE4nke, Sternschnuppen und Kometen"],["Remove","Entfernen"],["Removes side margins so the card fills edge to edge.","Entfernt die seitlichen Abst\xE4nde, damit die Karte von Rand zu Rand reicht."],["Reset all styles","Alle Stile zur\xFCcksetzen"],["Right","Rechts"],["Right-to-left","Von rechts nach links"],["Ring","Ring"],["Ring color","Ringfarbe"],["Ring entity","Ring-Entit\xE4t"],["Round shape","Runde Form"],["SVG icons:","SVG-Symbole:"],["Scroll X","Scrollen \u2190\u2192"],["Scroll Y","Scrollen \u2191\u2193"],["Scroll speed","Lauftempo"],["Scrolling","Lauftext"],["Scrolling text","Lauftext"],["Segments","Abschnitte"],["Sensor","Sensor"],["Sharp rendering","Scharfe Darstellung"],["Sharpness","Sch\xE4rfe"],["Shooting stars","Sternschnuppen"],["Show","Anzeigen"],["Show again","Wieder anzeigen"],["Show at once","Gleichzeitig sichtbar"],["Shown at night. Falls back to the day image if left empty.","Wird nachts gezeigt. Leer lassen, um das Tagbild zu nutzen."],["Shows a different image when this entity is active, open, or home.","Zeigt ein anderes Bild, wenn diese Entit\xE4t aktiv, offen oder zuhause ist."],["Simple clouds","Einfache Wolken"],["Size","Gr\xF6\xDFe"],["Size (px)","Gr\xF6\xDFe (px)"],["Sizes","Gr\xF6\xDFen"],["Small info tiles with sensor values or the forecast","Kleine Info-Felder mit Sensorwerten oder der Vorhersage"],["Solid","Einfarbig"],["Speed","Geschwindigkeit"],["Spread","Verteilt"],["Square Mode","Quadratisch"],["Stacked","Gestapelt"],["Standalone","Standalone"],["Standard resolution","Normale Aufl\xF6sung"],["Star Twinkle Speed","Funkeltempo der Sterne"],["Status Entity","Status-Entit\xE4t"],["Status Image (Day)","Statusbild (Tag)"],["Status Image (Night)","Statusbild (Nacht)"],["Sub Value Attribute","Attribut des Zusatzwerts"],["Sub Value Entity","Entit\xE4t des Zusatzwerts"],["Sub value","Zusatzwert"],["Sub value overflow","\xDCberlauf des Zusatzwerts"],["Sun Entity","Sonnen-Entit\xE4t"],["Sun Filter","Sonnen-Filter"],["Sun rays","Sonnenstrahlen"],["Images by state","Bilder je nach Zustand"],["Other pictures for snow, rain or an open door","Andere Bilder bei Schnee, Regen oder offener T\xFCr"],["Show another picture while an entity has a certain state, for example snow on the roof, a wet house in the rain or the open garage door. The first entry that matches wins; without a match the normal images stay.","Zeigt ein anderes Bild, solange eine Entit\xE4t einen bestimmten Zustand hat, zum Beispiel Schnee auf dem Dach, ein nasses Haus im Regen oder das offene Garagentor. Der erste passende Eintrag gewinnt; passt keiner, bleiben die normalen Bilder."],["Status entity","Status-Entit\xE4t"],["Checked before the list below.","Wird vor der Liste unten gepr\xFCft."],["No images by state yet.","Noch keine Bilder je nach Zustand."],["Add image","Bild hinzuf\xFCgen"],["New image","Neues Bild"],["Pick an entity","Entit\xE4t w\xE4hlen"],["on, open, home or active","an, offen, zuhause oder aktiv"],["Attribute (optional)","Attribut (optional)"],["States","Zust\xE4nde"],["Day image","Tagbild"],["Night image","Nachtbild"],["Leave empty to show the image while the entity is on, open, home, unlocked or active.","Leer lassen, dann erscheint das Bild, solange die Entit\xE4t an, offen, zuhause, entriegelt oder aktiv ist."],["Compares this attribute instead of the state.","Vergleicht dieses Attribut statt des Zustands."],["Tap","Tippen"],["Tap Action","Tippen-Aktion"],["Tap action","Tippen-Aktion"],["Temperature","Temperatur"],["Temperature (high)","Temperatur (H\xF6chstwert)"],["Temperature (low)","Temperatur (Tiefstwert)"],["Text","Text"],["The card uses no background at all.","Die Karte hat keinen eigenen Hintergrund."],["The cloud cover of the weather entity sets the amount of clouds. Off: a fixed amount per weather state.","Der Bedeckungsgrad der Wetter-Entit\xE4t bestimmt die Wolkenmenge. Aus: feste Menge je Wetterlage."],["The sun entity (sun.sun) decides between day and night and provides the elevation for twilight, blue hour and sun rays. With \u201CFixed\u201D the sun or moon stays where you put it.","Die Sonnen-Entit\xE4t (sun.sun) entscheidet \xFCber Tag und Nacht und liefert den Sonnenstand f\xFCr D\xE4mmerung, Blaue Stunde und Sonnenstrahlen. Bei \u201EFest\u201C bleiben Sonne und Mond dort, wo du sie platzierst."],["Theme","Theme"],["Theme Entity","Theme-Entit\xE4t"],["Thickness","St\xE4rke"],["Threshold mode","Schwellenmodus"],["Today","Heute"],["Tomorrow","Morgen"],["Top","Oben"],["Turn off to let birds fly only during the day.","Ausschalten, damit V\xF6gel nur tags\xFCber fliegen."],["Twinkle speed multiplier for night stars.","Funkeltempo der Sterne in der Nacht."],["Type","Art"],["UV index","UV-Index"],["Ultra","Ultra"],["Unit","Einheit"],["Use a different entity for the bar value instead of the chip's main entity.","Eine andere Entit\xE4t f\xFCr den Balkenwert statt der Haupt-Entit\xE4t des Chips."],["Use a different entity for the ring value instead of the chip's main entity.","Eine andere Entit\xE4t f\xFCr den Ringwert statt der Haupt-Entit\xE4t des Chips."],["Use a sensor value as the label instead.","Stattdessen einen Sensorwert als Beschriftung verwenden."],["Use dynamic weather icon","Dynamisches Wettersymbol verwenden"],["Used for the day/night cycle.","F\xFCr den Wechsel von Tag und Nacht."],["Value","Wert"],["Value Attribute","Attribut des Werts"],["Value Entity","Entit\xE4t des Werts"],["Value overflow","\xDCberlauf des Werts"],["Value text size","Schriftgr\xF6\xDFe Wert"],["Vertical","Senkrecht"],["Vertical Offset","Versatz senkrecht"],["Vertical offset from the alignment edge, in pixels.","Senkrechter Abstand vom Ausrichtungsrand, in Pixeln."],["Vivid","Kr\xE4ftig"],["Warm","Warm"],["Weather Entity","Wetter-Entit\xE4t"],["Weather forecast","Wettervorhersage"],["Weather icon","Wettersymbol"],["Weight","Schriftst\xE4rke"],["What happens when the card is tapped.","Was beim Tippen auf die Karte passiert."],["When this entity is on, open or home, the card shows other images:","Wenn diese Entit\xE4t an, offen oder zuhause ist, zeigt die Karte andere Bilder:"],["Width","Breite"],["Wind","Wind"],["Wind Display","Wind-Anzeige"],["Wind bearing","Windrichtung"],["Wind direction as","Windrichtung als"],["Wind direction icon","Symbol der Windrichtung"],["Chip icon","Chip-Symbol"],["Arrow, where the wind blows","Pfeil, wohin der Wind weht"],["Filled arrow, where the wind blows","Gef\xFCllter Pfeil, wohin der Wind weht"],["Compass needle, where the wind comes from","Kompassnadel, woher der Wind kommt"],["Wind direction chips can show the compass point too: open the chip under Chips, then Text \u25B8 Value \u25B8 Wind direction as.","Windrichtungs-Chips k\xF6nnen auch die Himmelsrichtung zeigen: den Chip unter Chips \xF6ffnen, dann Text \u25B8 Wert \u25B8 Windrichtung als."],["Degrees (250)","Grad (250)"],["Compass point (WSW)","Himmelsrichtung (WSW)"],["Compass point and degrees (WSW 250\xB0)","Himmelsrichtung und Grad (WSW 250\xB0)"],["Wind lines","Windlinien"],["Wind speed","Windgeschwindigkeit"],["Wrap","Umbrechen"],["X Offset","Versatz X"],["Y Offset","Versatz Y"],["e.g. /local/weather-icons/","z. B. /local/weather-icons/"],["e.g. 110px","z. B. 110px"],["e.g. 140px or 60%","z. B. 140px oder 60%"],["e.g. 16px","z. B. 16px"],["e.g. 200px","z. B. 200px"],["e.g. 200px or 60%. Constrains the chip width.","z. B. 200px oder 60%. Begrenzt die Breite des Chips."],["e.g. 220 or auto","z. B. 220 oder auto"],["e.g. 40px","z. B. 40px"],["now","jetzt"],["today","heute"],["tomorrow","morgen"],["value","Wert"],["{value} (not supported here)","{value} (hier nicht m\xF6glich)"],["\u201CMoving\u201D follows the real position of the sun throughout the day.","\u201EWandern\u201C folgt dem echten Sonnenstand im Laufe des Tages."],["Wind compass","Windkompass"],["Compass position","Position des Kompasses"],["Show compass point","Himmelsrichtung anzeigen"],["Show degrees","Grad anzeigen"],["Show wind speed","Windgeschwindigkeit anzeigen"],["Frosted background","Milchglas-Hintergrund"],["A frosted box behind the compass, readable on any sky.","Ein Milchglas-Feld hinter dem Kompass, auf jedem Himmel lesbar."],["Shows where the wind comes from, read from wind_bearing of the weather entity. The arrow points where it blows to.","Zeigt, woher der Wind kommt, gelesen aus wind_bearing der Wetter-Entit\xE4t. Der Pfeil zeigt, wohin er weht."],["Automatic follows your Home Assistant theme, or the theme entity if you pick one: with sun.sun the card turns dark at sunset. Light and dark lock the colors. The filters tint the clouds and the sun glow.","Automatisch folgt dem Theme von Home Assistant oder der Theme-Entit\xE4t, wenn du eine w\xE4hlst: mit sun.sun wird die Karte bei Sonnenuntergang dunkel. Hell und Dunkel legen die Farben fest. Die Filter t\xF6nen die Wolken und das Sonnenlicht."],["Matters when cards overlap: a higher layer puts the card in front of others, the offset moves it like a CSS margin, for example to tuck it under a header.","Wichtig, wenn sich Karten \xFCberlappen: Eine h\xF6here Ebene legt die Karte vor andere, der Versatz verschiebt sie wie ein CSS-Margin, zum Beispiel unter einen Header."],["What a tap on the card does, for example open the weather details or another dashboard. Without an action nothing happens. Every chip has a tap action of its own.","Was ein Tippen auf die Karte tut, zum Beispiel die Wetterdetails oder ein anderes Dashboard \xF6ffnen. Ohne Aktion passiert nichts. Jeder Chip hat eine eigene Tipp-Aktion."],["Golden and blue hour follow the height of the sun, sun rays shine through a partly cloudy sky, haze and ground mist come from the visibility, humidity and dew point of your weather, frost from the temperature and humidity. All of it works on its own.","Goldene und blaue Stunde folgen dem Sonnenstand, Sonnenstrahlen scheinen durch einen teils bew\xF6lkten Himmel, Dunst und Bodennebel kommen aus Sichtweite, Luftfeuchte und Taupunkt deines Wetters, Frost aus Temperatur und Luftfeuchte. Das alles l\xE4uft von selbst."],["Wind lines and leaves follow the wind speed and direction of the weather entity and show in windy weather, and in rain, hail or snow from 40 km/h. The compass shows where the wind comes from.","Windlinien und Bl\xE4tter folgen Windst\xE4rke und -richtung der Wetter-Entit\xE4t und erscheinen bei windigem Wetter sowie bei Regen, Hagel oder Schnee ab 40 km/h. Der Kompass zeigt, woher der Wind kommt."],["The amount follows the weather state, or your rain sensor under Your own sensors, and grows with the size of the card. The sliders turn it up or down.","Die Menge folgt der Wetterlage oder deinem Regensensor unter Eigene Sensoren und w\xE4chst mit der Gr\xF6\xDFe der Karte. Die Regler drehen sie hoch oder runter."],["Shooting stars and comets appear on clear nights only; rain, snow, storms and fog hide them. They need Effect Quality 1 or higher under Performance.","Sternschnuppen und Kometen erscheinen nur in klaren N\xE4chten; Regen, Schnee, Gewitter und Nebel verdecken sie. Sie brauchen Effekt-Qualit\xE4t 1 oder h\xF6her unter Leistung."],["Under Performance you set whether birds and planes may fly at all; here how often and how fast.","Unter Leistung legst du fest, ob V\xF6gel und Flugzeuge \xFCberhaupt fliegen; hier, wie oft und wie schnell."],["The night image comes with the sun, like the moon, or with the dark theme. The fade sets how many seconds one image takes to blend into the next; 0 switches at once.","Das Nachtbild kommt mit der Sonne, wie der Mond, oder mit dem dunklen Theme. Die \xDCberblendung legt fest, wie viele Sekunden ein Bild in das n\xE4chste \xFCbergeht; 0 wechselt sofort."],["The alignment picks the corner, the size scales the image and the offsets move it, in pixels or percent.","Die Ausrichtung w\xE4hlt die Ecke, die Gr\xF6\xDFe skaliert das Bild und der Versatz verschiebt es, in Pixeln oder Prozent."],["Pick an entity and, if you like, one of its attributes. With a weather entity the chip can also show the forecast for a later hour or day.","W\xE4hle eine Entit\xE4t und, wenn du willst, eines ihrer Attribute. Mit einer Wetter-Entit\xE4t zeigt der Chip auch die Vorhersage f\xFCr eine sp\xE4tere Stunde oder einen sp\xE4teren Tag."],["Name, value and unit as the chip writes them. Dates and times take codes like %a or %H:%M, wind directions can show as WSW.","Name, Wert und Einheit, wie der Chip sie schreibt. Datum und Uhrzeit nehmen Codes wie %a oder %H:%M, Windrichtungen k\xF6nnen als WSW erscheinen."],["An icon like mdi:thermometer, the icon of the entity, or the weather icon of a forecast. Your own SVG icons work too.","Ein Symbol wie mdi:thermometer, das Symbol der Entit\xE4t oder das Wettersymbol einer Vorhersage. Eigene SVG-Symbole gehen auch."],["Ring and bar show the value as a gauge. Sun path draws the arc of the sun and is offered for sun entities. The layout sets how icon, label and value sit.","Ring und Balken zeigen den Wert als Anzeige. Sonnenbogen zeichnet den Bogen der Sonne und steht bei Sonnen-Entit\xE4ten zur Wahl. Das Layout legt fest, wie Symbol, Name und Wert sitzen."],["A chip sits in a chip area. Free positioning takes it out and puts it anywhere on the card.","Ein Chip sitzt in einem Chip-Bereich. Frei platzieren nimmt ihn heraus und setzt ihn an eine beliebige Stelle der Karte."],["Without an action a tap opens the details of the entity.","Ohne Aktion \xF6ffnet ein Tippen die Details der Entit\xE4t."],["Shows the chip only while all conditions hold, like the visibility of Home Assistant cards.","Zeigt den Chip nur, solange alle Bedingungen erf\xFCllt sind, wie die Sichtbarkeit von Home-Assistant-Karten."],["Each layout is a finished look for one kind of spot: Standard for a normal column, Compact as a slim strip, Wide for a broad spot, Home with a house, the bundled one or yours, Panel as a tall wall panel with the next hours.","Jedes Layout ist ein fertiger Look f\xFCr eine Art Platz: Standard f\xFCr eine normale Spalte, Compact als schmaler Streifen, Wide f\xFCr einen breiten Platz, Home mit einem Haus, dem mitgelieferten oder deinem, Panel als hohes Wandpanel mit den n\xE4chsten Stunden."],["Each sensor replaces one value of the weather entity: rain sets the amount of rain and snow, wind moves the sky and the compass, temperature, humidity and dew point bring mist, cloud cover and visibility shape the clouds and the haze.","Jeder Sensor ersetzt einen Wert der Wetter-Entit\xE4t: Regen bestimmt die Menge von Regen und Schnee, Wind bewegt Himmel und Kompass, Temperatur, Luftfeuchte und Taupunkt bringen Nebel, Bew\xF6lkung und Sichtweite formen Wolken und Dunst."],["Where the chips sit and how they line up: in a row, in a grid with columns or as a strip that scrolls. Style, size and background apply to all chips; single chips can change them under Look.","Wo die Chips sitzen und wie sie sich reihen: in einer Reihe, in einem Raster mit Spalten oder als Streifen zum Scrollen. Stil, Gr\xF6\xDFe und Hintergrund gelten f\xFCr alle Chips; einzelne Chips \xE4ndern sie unter Darstellung."],["A second place for chips with its own position and layout, for example the values at the top and the forecast at the bottom. A chip moves here under Position.","Ein zweiter Platz f\xFCr Chips mit eigener Position und eigenem Layout, zum Beispiel die Werte oben und die Vorhersage unten. Ein Chip wechselt unter Position hierher."],["Draws the temperature as a curve over the forecast chips of a chip area that show the temperature, at least two of them.","Zeichnet die Temperatur als Kurve \xFCber die Vorhersage-Chips eines Chip-Bereichs, die die Temperatur zeigen, mindestens zwei."],["Day and night","Tag und Nacht"],["Blending between images","\xDCberblenden zwischen Bildern"],["All chip options","Alle Chip-Optionen"],["Ring & bar gauges","Ring- und Balkenanzeigen"],["Per-chip styling","Stil pro Chip"],["Two chip areas","Zwei Chip-Bereiche"],["Daylight","Tageslicht"],["Night","Nacht"],["Sun path","Sonnenbogen"],["Automatic puts each style in its usual corner and moves it to a free place. With no free place, as in the Panel layout, the compass stays hidden: pick a position to show it anyway.","Automatisch setzt jeden Stil in seine \xFCbliche Ecke und weicht auf einen freien Platz aus. Ohne freien Platz, wie im Layout Panel, bleibt der Kompass aus: w\xE4hle eine Position, um ihn trotzdem zu zeigen."],["Wind arrow","Windpfeil"],["Compass rose","Kompassrose"],["Compass chip","Kompass-Chip"],["Compass band","Kompassband"],["Wind vane","Windfahne"],["Automatic","Automatisch"],["Top left","Oben links"],["Top center","Oben Mitte"],["Top right","Oben rechts"],["Bottom left","Unten links"],["Bottom center","Unten Mitte"],["Bottom right","Unten rechts"],["Your own sensors (optional)","Eigene Sensoren (optional)"],["Empty fields and unavailable sensors use the weather entity. The weather itself (sunny, rain, storm) always comes from it.","Leere Felder und nicht verf\xFCgbare Sensoren nehmen die Wetter-Entit\xE4t. Das Wetter selbst (Sonne, Regen, Gewitter) kommt immer von ihr."],["Wind direction","Windrichtung"],["Dew point","Taupunkt"],["Cloud cover","Bew\xF6lkung"],["Visibility","Sichtweite"],["Moves the sky, the wind lines and the compass. Sensors in km/h, mph, m/s, kn, ft/s or Beaufort.","Bewegt Himmel, Windlinien und Kompass. Sensoren in km/h, mph, m/s, kn, ft/s oder Beaufort."],["Where the wind comes from, in degrees or as a compass point like NW.","Woher der Wind kommt, in Grad oder als Himmelsrichtung wie NW."],["With the humidity it decides on ground mist.","Entscheidet zusammen mit der Luftfeuchte \xFCber Bodennebel."],["Humid air makes haze and, near the dew point, ground mist.","Feuchte Luft macht Dunst und nahe am Taupunkt Bodennebel."],["Empty: worked out from your temperature and humidity.","Leer: wird aus deiner Temperatur und Luftfeuchte berechnet."],["Sets the amount of clouds. A sensor in %.","Bestimmt die Menge der Wolken. Ein Sensor in %."],["Low visibility makes haze. Sensors in km, mi, m, ft or yd.","Geringe Sichtweite macht Dunst. Sensoren in km, mi, m, ft oder yd."],["Optional. Without a sensor the card works out the moon phase from the date.","Optional. Ohne Sensor berechnet die Karte die Mondphase aus dem Datum."],["Date format","Datumsformat"],["Codes like %a (day), %d.%m. (date) or %H:%M (time). Empty shows the usual text.","Codes wie %a (Tag), %d.%m. (Datum) oder %H:%M (Uhrzeit). Leer zeigt den \xFCblichen Text."],["Layouts","Layouts"],["A finished look with one tap","Ein fertiger Look mit einem Tipp"],["A big temperature, the condition and a quiet row with humidity, wind and tomorrow","Gro\xDFe Temperatur, das Wetter darunter und eine ruhige Reihe mit Feuchte, Wind und morgen"],["One slim strip with the temperature, the condition and two values","Ein schmaler Streifen mit Temperatur, Wetter und zwei Werten"],["The weather now on the left, values and tomorrow in two columns on the right. Needs a wide spot","Links das Wetter jetzt, rechts Werte und morgen in zwei Spalten. Braucht einen breiten Platz"],["No finished look: you choose chips, sizes and positions yourself","Kein fertiger Look: Chips, Gr\xF6\xDFen und Positionen w\xE4hlst du selbst"],["Picking a layout resets your own values for its look: size, image placement and the chip row. Your chips stay. Values you change afterwards win over the layout.","Beim W\xE4hlen eines Layouts werden deine eigenen Werte f\xFCr seinen Look zur\xFCckgesetzt: Gr\xF6\xDFe, Bildplatzierung und Chip-Leiste. Deine Chips bleiben. Werte, die du danach \xE4nderst, gewinnen gegen das Layout."],["One own value was reset so the layout looks as intended.","Ein eigener Wert wurde zur\xFCckgesetzt, damit das Layout wie gedacht aussieht."],["{n} own values were reset so the layout looks as intended.","{n} eigene Werte wurden zur\xFCckgesetzt, damit das Layout wie gedacht aussieht."],["Undo","R\xFCckg\xE4ngig"],["Your own chips replace the chips of this layout.","Deine eigenen Chips ersetzen die Chips dieses Layouts."],["Use the layout's chips","Chips des Layouts verwenden"],["The card now shows the chips of the layout.","Die Karte zeigt jetzt die Chips des Layouts."],["Keep your own chips? With them the layout adds no chips or wind compass of its own. Without them the card shows the layout with its chips.","Deine eigenen Chips behalten? Mit ihnen bringt das Layout keine eigenen Chips und keinen Windkompass mit. Ohne sie zeigt die Karte das Layout mit seinen Chips."],["Keep","Behalten"],["Arrange them for the layout? Your chips move into the layout's chip row and take its look. Without arranging they stay exactly where they are.","F\xFCr das Layout anordnen? Deine Chips kommen in die Chip-Leiste des Layouts und \xFCbernehmen ihr Aussehen. Ohne Anordnen bleiben sie genau, wo sie sind."],["Arrange","Anordnen"],["Keep positions","Positionen behalten"],["Your chips were arranged in the layout's chip row. The layout adds no chips of its own.","Deine Chips wurden in der Chip-Leiste des Layouts angeordnet. Das Layout bringt keine eigenen Chips mit."],["Your own chips stay as they are. The layout adds no chips of its own.","Deine eigenen Chips bleiben, wie sie sind. Das Layout bringt keine eigenen Chips mit."],["The wind compass stays as it was before the layout.","Der Windkompass bleibt, wie er vor dem Layout war."],["Change","\xC4ndern"],["The card also shows the chips of its layout, before your own.","Die Karte zeigt auch die Chips ihres Layouts, vor deinen eigenen."],["Card","Karte"],["Style, size, colors, position and tap action","Stil, Gr\xF6\xDFe, Farben, Position und Tippen-Aktion"],["Style & size","Stil & Gr\xF6\xDFe"],["With its own sky or as a header, height and padding","Mit eigenem Himmel oder als Kopfzeile, H\xF6he und Innenabstand"],["Light or dark look and color filters","Heller oder dunkler Look und Farbfilter"],["Position & layers","Position & Ebenen"],["Full width, edge fades, stacking and offset","Volle Breite, Randverl\xE4ufe, Reihenfolge und Versatz"],["Stacking order and offset","Ebenen-Reihenfolge und Versatz"],["What happens when the card is tapped","Was beim Tippen auf die Karte passiert"],["Chips are hidden by Hide all text under Card, Style & size. Your settings are kept.","Chips sind durch \u201EAlle Texte ausblenden\u201C unter Karte, Stil & Gr\xF6\xDFe versteckt. Deine Einstellungen bleiben erhalten."],["Sky & weather","Himmel & Wetter"],["Sun and moon, light, wind, rain and snow, night sky, birds, seasons","Sonne und Mond, Licht, Wind, Regen und Schnee, Nachthimmel, V\xF6gel, Jahreszeiten"],["Sun & moon","Sonne & Mond"],["Day and night, moon phase, position and size","Tag und Nacht, Mondphase, Position und Gr\xF6\xDFe"],["Light & clouds","Licht & Wolken"],["Blue and golden hour, sun rays, haze, mist and frost","Blaue und goldene Stunde, Sonnenstrahlen, Dunst, Nebel und Frost"],["Wind lines, leaves and the compass","Windlinien, Bl\xE4tter und der Kompass"],["How much falls, splashes and snow on the edge","Wie viel f\xE4llt, Spritzer und Schnee am Rand"],["Stars, shooting stars and comets","Sterne, Sternschnuppen und Kometen"],["How often they fly and how fast","Wie oft sie fliegen und wie schnell"],["Images","Bilder"],["Your own picture for day and night, also by state","Eigenes Bild f\xFCr Tag und Nacht, auch je nach Zustand"],["Sunset","Sonnenuntergang"],["Rain","Regen"],["Max width (%)","Maximale Breite (%)"],["The most of the card width the image may take; on a narrower card it shrinks. 0 = no limit.","So viel der Kartenbreite darf das Bild h\xF6chstens einnehmen; auf einer schmaleren Karte wird es kleiner. 0 = keine Grenze."],["Home shows the house that comes with the card, wet in the rain and snowy in the snow, until you enter your own picture. Enter none as the day image for no picture.","Home zeigt das mitgelieferte Haus, nass bei Regen und verschneit bei Schnee, bis du ein eigenes Bild eintr\xE4gst. Trage none als Tagbild ein, wenn du kein Bild willst."],["Day & night","Tag & Nacht"],["When the night image shows, and the fade between images","Wann das Nachtbild kommt, und die \xDCberblendung"],["Where the image sits and how big it is","Wo das Bild sitzt und wie gro\xDF es ist"],["Performance","Leistung"],["Preset, frame rate, detail and speed","Voreinstellung, Bildrate, Detail und Tempo"],["\u201CLow\u201D saves battery and helps older tablets, \u201CUltra\u201D shows everything at full quality. Every effect can be switched off on its own under Sky & weather; anything that is off costs nothing.","\u201ENiedrig\u201C schont den Akku und hilft \xE4lteren Tablets, \u201EUltra\u201C zeigt alles in voller Qualit\xE4t. Jeder Effekt l\xE4sst sich unter Himmel & Wetter einzeln abschalten; was aus ist, kostet keine Leistung."],["Entity state","Zustand einer Entit\xE4t"],["Entity value","Wert einer Entit\xE4t"],["Screen size","Bildschirmgr\xF6\xDFe"],["Time and weekday","Uhrzeit und Wochentag"],["User","Benutzer"],["Phone","Handy"],["Tablet","Tablet"],["Desktop","Desktop"],["Wide screen","Breiter Bildschirm"],["Monday","Montag"],["Tuesday","Dienstag"],["Wednesday","Mittwoch"],["Thursday","Donnerstag"],["Friday","Freitag"],["Saturday","Samstag"],["Sunday","Sonntag"],["Match","Vergleich"],["Screen sizes","Bildschirmgr\xF6\xDFen"],["Media query","Media Query"],["From","Von"],["Until","Bis"],["Weekdays","Wochentage"],["Users","Benutzer"],["Is","Ist"],["Is not","Ist nicht"],["Add condition","Bedingung hinzuf\xFCgen"],["Filled in from the sizes above, or write your own CSS media query.","Wird aus den Gr\xF6\xDFen oben gef\xFCllt, oder schreib eine eigene CSS Media Query."],["Group of conditions","Gruppe von Bedingungen"],["Hidden right now","Gerade ausgeblendet"],["Shown right now","Gerade sichtbar"],["Pick one or more states, or type any value.","W\xE4hle einen oder mehrere Zust\xE4nde oder tippe einen beliebigen Wert ein."],["Show this chip only when all conditions are met.","Diesen Chip nur zeigen, wenn alle Bedingungen erf\xFCllt sind."],["This group (and, or, not) can be changed in the YAML editor.","Diese Gruppe (and, or, not) l\xE4sst sich im YAML-Editor \xE4ndern."],["Own CSS","Eigenes CSS"],["Styles inside the card, without card_mod. Classes and variables are listed in the docs.","Styles direkt in der Karte, ohne card_mod. Klassen und Variablen stehen in der Doku."],["Works like card_mod, but built in: the styles go straight into the card. Use :host for the whole card, CSS variables such as --awc-bottom-font-size, or the parts like .chip and #chips-row.","Wie card_mod, nur eingebaut: Die Styles landen direkt in der Karte. Nimm :host f\xFCr die ganze Karte, CSS-Variablen wie --awc-bottom-font-size oder Teile wie .chip und #chips-row."],["Your own styles inside the card","Deine eigenen Styles in der Karte"],[".jpg",".jpg"],[".png",".png"],[".svg",".svg"],[".webp",".webp"],["A folder like /local/house/ with one picture per weather: sunny.webp, rainy.webp, rainy-night.webp and so on.","Ein Ordner wie /local/house/ mit einem Bild pro Wetter: sunny.webp, rainy.webp, rainy-night.webp und so weiter."],["A folder with one picture per weather state","Ein Ordner mit einem Bild pro Wetterlage"],["File type","Dateityp"],["Name the pictures after the weather state: sunny, partlycloudy, cloudy, fog, rainy, pouring, lightning, lightning-rainy, snowy, snowy-rainy, hail, windy, clear-night, exceptional. Add -night for the night picture, like rainy-night. A missing picture falls back to a close one (pouring to rainy) and then to the images above. Every missing file shows once as a 404 in the browser console.","Benenne die Bilder nach der Wetterlage: sunny, partlycloudy, cloudy, fog, rainy, pouring, lightning, lightning-rainy, snowy, snowy-rainy, hail, windy, clear-night, exceptional. F\xFCr das Nachtbild h\xE4ngst du -night an, etwa rainy-night. Fehlt ein Bild, nimmt die Karte ein \xE4hnliches (pouring wird rainy) und sonst die Bilder oben. Jede fehlende Datei erscheint einmal als 404 in der Browser-Konsole."],["Picture folder","Bilderordner"],["Pictures by weather","Bilder nach Wetter"],["The file ending of all pictures in the folder.","Die Dateiendung aller Bilder im Ordner."],["Type of condition","Art der Bedingung"],["Visibility condition","Bedingung"],["Greater than","Gr\xF6\xDFer als"],["Less than","Kleiner als"],["Conditions","Bedingungen"],["Band from low to high","Band von Tief bis Hoch"],["Colored by temperature","Farbig nach Temperatur"],["Curve height (px)","H\xF6he der Kurve (px)"],["Drawn over the forecast chips in the chip area that show the temperature, at least two.","Liegt \xFCber den Vorhersage-Chips im Chip-Bereich, die die Temperatur zeigen, mindestens zwei."],["Line","Linie"],["Room the curve takes above the chips.","Platz, den die Kurve \xFCber den Chips einnimmt."],["Temperature curve","Temperaturkurve"],["Tick ring","Strichkranz"],["Wind badge","Wind-Kachel"],["Soft line","Zarte Linie"],["Add second chip area","Zweiten Chip-Bereich hinzuf\xFCgen"],["Chip area 1","Chip-Bereich 1"],["Chip area 2","Chip-Bereich 2"],["Chip area {n}","Chip-Bereich {n}"],["Chips with Chip area 2 in their Position tab sit here, with this place and look.","Chips, die im Tab Position \u201EChip-Bereich 2\u201C haben, sitzen hier, mit diesem Platz und Aussehen."],["Remove second chip area","Zweiten Chip-Bereich entfernen"],["Visible chips","Sichtbare Chips"],["Where the chip sits","Wo der Chip sitzt"],["A tall card: the weather on top, tiles with values and the next hours under a soft curve. Needs a tall spot","Eine hohe Karte: oben das Wetter, darunter Kacheln mit Werten und die n\xE4chsten Stunden unter einer zarten Kurve. Braucht einen hohen Platz"],["Home","Zuhause"],["Panel","Panel"],["A house with the weather beside it, the bundled one or yours, a wind ring and a frosted bar for values like your rooms","Ein Haus mit dem Wetter daneben, das mitgelieferte oder deins, einem Windkranz und einer Milchglas-Leiste f\xFCr Werte wie deine R\xE4ume"],["From the layout","Vom Layout"],["From the layout. Pick a value to set your own.","Vom Layout. W\xE4hle einen Wert, um einen eigenen zu setzen."],["Grey values come from the layout.","Graue Werte kommen vom Layout."],["Seasons","Jahreszeiten"],["Christmas, New Year's Eve, Halloween and meteor nights","Weihnachten, Silvester, Halloween und Sternschnuppen-N\xE4chte"],["Off unless you switch it on. Automatic follows the date in your Home Assistant time zone: fairy lights and the sleigh from 1 December to 6 January, the star on 24 and 25 December, fireworks on New Year's Eve, pumpkins and a witch from 25 to 31 October, and many more shooting stars on the nights of the big meteor showers.","Aus, bis du es einschaltest. Automatisch folgt dem Datum in der Zeitzone deines Home Assistant: Lichterkette und Schlitten vom 1. Dezember bis 6. Januar, der Stern am 24. und 25. Dezember, Feuerwerk an Silvester, K\xFCrbisse und eine Hexe vom 25. bis 31. Oktober und viel mehr Sternschnuppen in den N\xE4chten der gro\xDFen Meteorstr\xF6me."],["Seasonal effects","Jahreszeitliche Effekte"],["Fairy lights","Lichterkette"],["Fairy lights and pumpkins","Lichterkette und K\xFCrbisse"],["Sleigh and witch","Schlitten und Hexe"],["Christmas star","Weihnachtsstern"],["New Year's fireworks","Silvesterfeuerwerk"],["Meteor nights","Sternschnuppen-N\xE4chte"],["Automatic follows the date. The other choices show one season whatever the date, to try it out.","Automatisch folgt dem Datum. Die anderen Eintr\xE4ge zeigen eine Jahreszeit unabh\xE4ngig vom Datum, zum Ausprobieren."],["Along the top edge: lights at Christmas, pumpkin lanterns at Halloween. Dimmer by day.","Am oberen Rand: Lichter zu Weihnachten, K\xFCrbislaternen zu Halloween. Tags\xFCber schw\xE4cher."],["Now and then on a clear night, across the moon: the sleigh at Christmas, a witch with a green tail at Halloween.","Ab und zu in einer klaren Nacht vor dem Mond: der Schlitten zu Weihnachten, eine Hexe mit gr\xFCnem Schweif zu Halloween."],["On the nights of 24 and 25 December, opposite the moon.","In den N\xE4chten des 24. und 25. Dezember, gegen\xFCber dem Mond."],["A few rockets on the evening of 31 December, the show at midnight.","Am Abend des 31. Dezember ein paar Raketen, um Mitternacht das gro\xDFe Feuerwerk."],["Many more shooting stars on the nights of the Quadrantids, Lyrids, Eta Aquariids, Perseids, Orionids, Leonids and Geminids, all from one point in the sky.","Viel mehr Sternschnuppen in den N\xE4chten der Quadrantiden, Lyriden, Eta-Aquariiden, Perseiden, Orioniden, Leoniden und Geminiden, alle von einem Punkt am Himmel aus."],["Automatic by date","Automatisch nach Datum"],["Always Christmas","Immer Weihnachten"],["Always New Year's Eve","Immer Silvester"],["Always Halloween","Immer Halloween"],["Always a meteor night","Immer Sternschnuppen-Nacht"],["Warm white","Warmwei\xDF"],["Colourful","Bunt"],["Meteor nights need the shooting stars under Night sky, a dark theme and Effect Quality 1 or higher.","Sternschnuppen-N\xE4chte brauchen die Sternschnuppen unter Nachthimmel, ein dunkles Theme und Effekt-Qualit\xE4t 1 oder h\xF6her."]],Nt=Object.freeze({de:Object.freeze(Object.fromEntries(qa.map(([r,e])=>[r,e])))});var Ka=Object.freeze(["en","de"]);function Xe(r){let e=r&&(r.locale&&r.locale.language||r.language)||"en",t=String(e).toLowerCase().split(/[-_]/)[0];return Ka.includes(t)?t:"en"}var Dt={texts:null};function $e(r){let e=Nt[r]||null;return(t,a)=>{Dt.texts&&t&&Dt.texts.add(t);let i=e&&e[t]||t;if(a)for(let[n,s]of Object.entries(a))i=i.split(`{${n}}`).join(String(s));return i}}var $r=Object.freeze(["off","arrow","rose","pill","band","vane","ticks","badge"]),Sr=Object.freeze(["auto","top-left","top-center","top-right","bottom-left","bottom-center","bottom-right"]),kr=Object.freeze({arrow:1}),Cr=Object.freeze({arrow:"bottom-left",rose:"bottom-right",pill:"top-right",band:"bottom-center",vane:"bottom-right",ticks:"top-right",badge:"top-right"}),Ar=Object.freeze({en:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],de:["N","NNO","NO","ONO","O","OSO","SO","SSO","S","SSW","SW","WSW","W","WNW","NW","NNW"]});var Er=Object.freeze(["degrees","cardinal","both"]);function Se(r,e){if(!r||!r.entity)return!1;if(r.attribute)return r.attribute==="wind_bearing";if(r.forecast)return!1;let t=e&&e.states&&e.states[r.entity];return!!(t&&t.attributes&&t.attributes.device_class==="wind_direction")}var zr=Object.freeze(["arrow","filled","needle"]);var Ya=/^[a-z0-9_]+\.[a-z0-9_]+$/,Za=["sun","mon","tue","wed","thu","fri","sat"],ke=r=>r==null?[]:Array.isArray(r)?r:[r],Qa=r=>typeof r=="string"&&Ya.test(r);function It(r,e){if(!Qa(e))return;let t=r.states&&r.states[e];return t?t.state:void 0}function Bt(r){return typeof r.entity_id=="string"&&r.entity_id||r.entity||""}function Mt(r,e){let t=Bt(r),a=t&&e.states?e.states[t]:void 0,i;if(!a)i="unknown";else if(r.attribute){let c=a.attributes?a.attributes[r.attribute]:void 0;i=c==null?"unknown":String(c)}else i=a.state;let n=r.state??r.state_not;if(n==null)return!1;let s=ke(n).map(String);for(let c of ke(n)){let d=It(e,c);d!==void 0&&s.push(d)}return r.state!=null?s.includes(i):!s.includes(i)}function Xa(r,e){let t=Bt(r),a=t&&e.states?e.states[t]:void 0,i=a?r.attribute?(a.attributes||{})[r.attribute]:a.state:void 0;if(i==null||i==="")return!1;let n=Number(i);if(Number.isNaN(n))return!1;let s=h=>Number(typeof h=="string"?It(e,h)??h:h),c=s(r.above),d=s(r.below);return(r.above==null||Number.isNaN(c)||c<n)&&(r.below==null||Number.isNaN(d)||d>n)}function Ja(r){if(!r.media_query||typeof matchMedia!="function")return!1;try{return matchMedia(String(r.media_query)).matches}catch{return!1}}function ei(r,e){let t=e.user&&e.user.id;return Array.isArray(r.users)&&t?r.users.includes(t):!1}function Rt(r){let e=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(String(r||"").trim());if(!e)return null;let t=Number(e[1]),a=Number(e[2]),i=Number(e[3]||0);return t>23||a>59||i>59?null:t*3600+a*60+i}function ti(r,e){try{let t=new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,hourCycle:"h23",weekday:"short",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(r),a=i=>(t.find(n=>n.type===i)||{}).value;return{seconds:Number(a("hour"))*3600+Number(a("minute"))*60+Number(a("second")),weekday:String(a("weekday")||"").slice(0,3).toLowerCase()}}catch{return{seconds:r.getHours()*3600+r.getMinutes()*60+r.getSeconds(),weekday:Za[r.getDay()]}}}function ai(r){if((r.locale||{}).time_zone==="server"&&r.config&&r.config.time_zone)return r.config.time_zone}function ii(r,e,t){let a=ti(t,ai(e)),i=ke(r.weekdays).map(d=>String(d).toLowerCase());if(i.length&&!i.includes(a.weekday))return!1;let n=r.after?Rt(r.after):null,s=r.before?Rt(r.before):null,c=a.seconds;return n!==null&&s!==null?s<n?c>=n||c<=s:c>=n&&c<=s:n!==null?c>=n:s!==null?c<=s:!0}function Ht(r,e,t){if(!r||typeof r!="object")return!0;if(!("condition"in r))return Mt(r,e);let a=Array.isArray(r.conditions)?r.conditions:null;switch(r.condition){case"numeric_state":return Xa(r,e);case"screen":return Ja(r);case"user":return ei(r,e);case"time":return ii(r,e,t);case"and":return a?Ce(a,e,t):!0;case"or":return a?a.some(i=>Ht(i,e,t)):!0;case"not":return a?!Ce(a,e,t):!0;default:return Mt(r,e)}}function Ce(r,e,t=new Date){return e?ke(r).every(i=>Ht(i,e,t)):!0}var ri=r=>typeof r=="string"?r.trim():"",ni={pouring:["rainy"],"lightning-rainy":["lightning","rainy"],"snowy-rainy":["snowy","rainy"],hail:["rainy"],lightning:["rainy"],"windy-variant":["windy"],"clear-night":["sunny"]},oi="\0base";function si(r){let e=String(r||"").trim().toLowerCase().replace(/^\./,"");return/^[a-z0-9]{2,5}$/.test(e)?e:"webp"}function jt(r,e,t,a){let i=ri(r),n=String(t||"").trim().toLowerCase();if(!i||!/^[a-z-]+$/.test(n))return[];let s=i.endsWith("/")?i:`${i}/`,c=si(e),d=[n,...ni[n]||[]],h=m=>`${s}${m}.${c}`;if(!a)return d.filter(m=>m!=="clear-night").map(h);let p=d.map(m=>h(m==="clear-night"?m:`${m}-night`)),g=d.filter(m=>m!=="clear-night").map(h);return[...new Set([...p,oi,...g])]}var o=$e("en"),Ut="en";function li(r){let e=Xe(r);e!==Ut&&(Ut=e,o=$e(e))}var C=r=>r.map(e=>({...e,label:o(e.label)})),ci=[{value:"state",label:"Entity state"},{value:"numeric_state",label:"Entity value"},{value:"screen",label:"Screen size"},{value:"time",label:"Time and weekday"},{value:"user",label:"User"}],Je=[{value:"mobile",label:"Phone",query:"(max-width: 767px)"},{value:"tablet",label:"Tablet",query:"(min-width: 768px) and (max-width: 1023px)"},{value:"desktop",label:"Desktop",query:"(min-width: 1024px) and (max-width: 1279px)"},{value:"wide",label:"Wide screen",query:"(min-width: 1280px)"}],Vt=[{value:"mon",label:"Monday"},{value:"tue",label:"Tuesday"},{value:"wed",label:"Wednesday"},{value:"thu",label:"Thursday"},{value:"fri",label:"Friday"},{value:"sat",label:"Saturday"},{value:"sun",label:"Sunday"}],di={condition:"Type of condition",entity:"Entity",attribute:"Attribute (optional)",match:"Match",state:"States",above:"Greater than",below:"Less than",screens:"Screen sizes",media_query:"Media query",after:"From",before:"Until",weekdays:"Weekdays",users:"Users"},Gt="https://whyisthisbroken.github.io/atmo-weather-card/",qt={colors:["Automatic follows your Home Assistant theme, or the theme entity if you pick one: with sun.sun the card turns dark at sunset. Light and dark lock the colors. The filters tint the clouds and the sun glow.","appearance.html#theme--filters"],position:["Matters when cards overlap: a higher layer puts the card in front of others, the offset moves it like a CSS margin, for example to tuck it under a header.","guides.html#layout--layering"],tap:["What a tap on the card does, for example open the weather details or another dashboard. Without an action nothing happens. Every chip has a tap action of its own.","appearance.html#card-style--layout"],light:["Golden and blue hour follow the height of the sun, sun rays shine through a partly cloudy sky, haze and ground mist come from the visibility, humidity and dew point of your weather, frost from the temperature and humidity. All of it works on its own.",[["weather-data.html#weather-data","Weather data"],["weather-data.html#frost","Frost"]]],wind:["Wind lines and leaves follow the wind speed and direction of the weather entity and show in windy weather, and in rain, hail or snow from 40 km/h. The compass shows where the wind comes from.",[["effects.html#wind","Wind"],["effects.html#wind-compass","Wind compass"]]],precip:["The amount follows the weather state, or your rain sensor under Your own sensors, and grows with the size of the card. The sliders turn it up or down.","effects.html#rain--snow"],night:["Shooting stars and comets appear on clear nights only; rain, snow, storms and fog hide them. They need Effect Quality 1 or higher under Performance.","effects.html#night-sky"],fauna:["Under Performance you set whether birds and planes may fly at all; here how often and how fast.","effects.html#birds--planes"],seasons:["Off unless you switch it on. Automatic follows the date in your Home Assistant time zone: fairy lights and the sleigh from 1 December to 6 January, the star on 24 and 25 December, fireworks on New Year's Eve, pumpkins and a witch from 25 to 31 October, and many more shooting stars on the nights of the big meteor showers.","effects.html#seasons"],image_time:["The night image comes with the sun, like the moon, or with the dark theme. The fade sets how many seconds one image takes to blend into the next; 0 switches at once.",[["images.html#custom-images","Day and night"],["images.html#image-transition","Blending between images"]]],image_place:["The alignment picks the corner, the size scales the image and the offsets move it, in pixels or percent.","images.html#custom-images"]},Kt={data:["Pick an entity and, if you like, one of its attributes. With a weather entity the chip can also show the forecast for a later hour or day.","chips.html#forecast-chips"],text:["Name, value and unit as the chip writes them. Dates and times take codes like %a or %H:%M, wind directions can show as WSW.",[["chips.html#date-format","Date format"],["chips.html#per-chip-options","All chip options"]]],icon:["An icon like mdi:thermometer, the icon of the entity, or the weather icon of a forecast. Your own SVG icons work too.","guides.html#weather-icons"],look:["Ring and bar show the value as a gauge. Sun path draws the arc of the sun and is offered for sun entities. The layout sets how icon, label and value sit.",[["chips.html#ring--bar-gauges","Ring & bar gauges"],["chips.html#sun-path","Sun path"],["chips.html#per-chip-styling","Per-chip styling"]]],position:["A chip sits in a chip area. Free positioning takes it out and puts it anywhere on the card.",[["chips.html#chip-area-2","Two chip areas"],["chips.html#free-positioning","Free positioning"]]],tap:["Without an action a tap opens the details of the entity.","chips.html#per-chip-options"],visibility:["Shows the chip only while all conditions hold, like the visibility of Home Assistant cards.","chips.html#chip-visibility"]};function et(r){let e=ve(String(r.card_layout||"").trim().toLowerCase(),r.weather_entity||"",r.sun_entity||"sun.sun")||{},{chips:t,...a}=e;return qe(Ye(r)?{...a,...Ge}:a,r)}var H=r=>JSON.parse(JSON.stringify(r||{}));function Ee(r){return Array.isArray(r)?`[${r.map(Ee).join(",")}]`:r&&typeof r=="object"?`{${Object.keys(r).filter(e=>r[e]!==void 0).sort().map(e=>`${JSON.stringify(e)}:${Ee(r[e])}`).join(",")}}`:JSON.stringify(r===void 0?null:r)}function hi(r){let e=String(r||"").replace(/\s+/g,"").toLowerCase();return e==="mm/h"||e==="in/h"}var ui=["km/h","mph","m/s","kn","kt","knots","ft/s","beaufort","bft"],pi=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],Yt=Object.freeze({wind_speed_entity:(r,e)=>e==="wind_speed"||ui.includes(r.toLowerCase()),wind_bearing_entity:(r,e,t)=>e==="wind_direction"||r==="\xB0"||pi.includes(String(t||"").trim().toUpperCase()),temperature_entity:(r,e)=>e==="temperature"||r==="\xB0C"||r==="\xB0F",humidity_entity:(r,e)=>e==="humidity",dew_point_entity:(r,e)=>e==="temperature"||r==="\xB0C"||r==="\xB0F",cloud_coverage_entity:(r,e)=>r==="%"&&!e,visibility_entity:(r,e)=>e==="distance"||["km","mi","m","ft","yd"].includes(r)});function Ae(r){return String(r||"").replace(/["\\\n\r]/g,"")}var b=Object.freeze({weather_entity:"Weather Entity",sun_entity:"Sun Entity",moon_phase_entity:"Moon Phase Entity",precipitation_entity:"Precipitation Sensor",wind_speed_entity:"Wind speed",wind_bearing_entity:"Wind direction",temperature_entity:"Temperature",humidity_entity:"Humidity",dew_point_entity:"Dew point",cloud_coverage_entity:"Cloud cover",visibility_entity:"Visibility",theme_entity:"Theme Entity",_color_mode:"Color Mode",card_style:"Card Style",card_layout:"Layout",card_square:"Square Mode",card_height:"Card Height",card_padding:"Card Padding",card_offset:"Card Offset",card_stack_order:"Layer Order",card_tap_action:"Tap Action",css:"Own CSS",card_filter_clouds:"Cloud Filter",card_filter_sun:"Sun Filter",card_full_width:"Full Width",card_mask_vertical:"Fade Top & Bottom Edges",card_mask_horizontal:"Fade Left & Right Edges",card_hide_text:"Hide All Text",card_background_style:"Background Style",celestial_size:"Size (px)",celestial_position:"Position Mode",celestial_alignment:"Alignment",celestial_x:"X Offset",celestial_y:"Y Offset",image_day:"Day Image URL",image_night:"Night Image URL",image_night_source:"Night image shows",image_transition:"Fade time (s)",image_folder:"Picture folder",forecast_curve:"Temperature curve",forecast_curve_height:"Curve height (px)",image_folder_type:"File type",image_scale:"Image Scale (%)",image_max_width:"Max width (%)",image_alignment:"Image Position",image_x:"Horizontal Offset",image_y:"Vertical Offset",status_entity:"Status Entity",status_day:"Status Image (Day)",status_night:"Status Image (Night)",chip_area_hide:"Disable Chips",chip_area_position:"Position",chip_text_size:"Value text size",chip_label_size:"Label text size",chip_area_layout:"Layout",chip_style:"Chip style",chip_area_columns:"Columns",chip_area_scroll_count:"Show at once",chip_area_align:"Align content",chip_area_width:"Width",chip_area_height:"Height",chip_area_full_width:"Full width chips",chip_padding:"Chip padding",chip_area_padding:"Container padding",chip_area_gap:"Chips gap",chip_gap:"Icon/text gap",chip_text_gap:"Label/value gap",chip_icon_size:"Icon size",chip_area_background:"Background",chip_area_grouped:"One shared background",chip_area_separator:"Divider between chips",chip_icon_background:"Icon background",chip_icon_padding:"Padding around icon",custom_cards_position:"Embedded Cards Position",custom_cards_css_class:"Embedded Cards CSS Class",chip_area_background_color:"Container Background Color",perf_mode:"Performance Preset",perf_fps:"Frame Rate",perf_cloud_quality:"Cloud Detail",perf_effects:"Effect Quality",perf_fauna:"Fauna",perf_dpr:"Sharpness",animation_speed:"Animation Speed",bird_animation_speed:"Bird Animation Speed",star_animation_speed:"Star Twinkle Speed",fauna_birds_at_night:"Birds at night",fauna_plane_speed:"Plane speed",effect_blue_hour:"Blue hour",effect_golden_hour:"Golden hour",effect_sun_rays:"Sun rays",effect_haze:"Haze",effect_ground_mist:"Ground mist",effect_frost:"Frost",effect_cloud_coverage:"Cloud amount from data",effect_shooting_stars:"Shooting stars",effect_comets:"Comets",shooting_star_rate:"Frequency",comet_rate:"Frequency",wind_style:"Wind Display",leaf_density:"Amount of leaves",rain_density:"Amount of rain",snow_density:"Amount of snow",effect_rain_splash:"Splashes",effect_snow_edge:"Snow edge",effect_spill:"Fall out of the card",effect_text_scrim:"Veil behind the text",wind_compass:"Wind compass",wind_compass_position:"Compass position",wind_compass_cardinal:"Show compass point",wind_compass_degrees:"Show degrees",wind_compass_speed:"Show wind speed",wind_compass_background:"Frosted background",seasonal:"Seasonal effects",seasonal_lights_style:"Fairy lights",seasonal_lights:"Fairy lights and pumpkins",seasonal_flyovers:"Sleigh and witch",seasonal_star:"Christmas star",seasonal_fireworks:"New Year's fireworks",seasonal_meteors:"Meteor nights"}),A=Object.freeze({weather_entity:"",sun_entity:"Used for the day/night cycle.",moon_phase_entity:"Optional. Without a sensor the card works out the moon phase from the date.",precipitation_entity:"Optional. Current rain intensity in mm/h or in/h, so rain and snow follow the measured amount. Only sensors with these units are listed.",wind_speed_entity:"Moves the sky, the wind lines and the compass. Sensors in km/h, mph, m/s, kn, ft/s or Beaufort.",wind_bearing_entity:"Where the wind comes from, in degrees or as a compass point like NW.",temperature_entity:"With the humidity it decides on ground mist.",humidity_entity:"Humid air makes haze and, near the dew point, ground mist.",dew_point_entity:"Empty: worked out from your temperature and humidity.",cloud_coverage_entity:"Sets the amount of clouds. A sensor in %.",visibility_entity:"Low visibility makes haze. Sensors in km, mi, m, ft or yd.",theme_entity:"An entity whose state switches between light and dark mode.",card_height:"In pixels, e.g. 220. Use 'auto' for dashboard grid layouts.",card_padding:"Inner padding, e.g. 16px or 12px 20px.",card_offset:"",card_tap_action:"What happens when the card is tapped.",css:"Styles inside the card, without card_mod. Classes and variables are listed in the docs.",card_full_width:"Removes side margins so the card fills edge to edge.",card_mask_vertical:"Adds a soft fade to the top and bottom edges.",card_mask_horizontal:"Adds a soft fade to the left and right edges.",card_hide_text:"Hides all text overlays in one toggle.",card_filter_clouds:"A color filter applied to clouds.",card_filter_sun:"A color filter applied to the sun.",celestial_x:"Horizontal offset from the alignment edge, in pixels.",celestial_y:"Vertical offset from the alignment edge, in pixels.",celestial_position:"",image_night:"Shown at night. Falls back to the day image if left empty.",image_night_source:"Applies to every image of the card, the state images too. Without a sun entity the color mode decides.",image_transition:"How long one image blends into the next when it changes, for example at sunset. 0 switches at once.",image_folder:"A folder like /local/house/ with one picture per weather: sunny.webp, rainy.webp, rainy-night.webp and so on.",image_folder_type:"The file ending of all pictures in the folder.",forecast_curve:"Drawn over the forecast chips in the chip area that show the temperature, at least two.",forecast_curve_height:"Room the curve takes above the chips.",image_scale:"Image height as a percentage of the card height.",image_max_width:"The most of the card width the image may take; on a narrower card it shrinks. 0 = no limit.",image_alignment:"",image_x:"Moves the image sideways from its spot, positive to the right. Pixels or CSS, e.g. -20 or 10% (of the card width).",image_y:"Moves the image away from the edge it sits at (up from the bottom). Pixels or CSS, e.g. 10 or -5% (of the card height).",status_entity:"Shows a different image when this entity is active, open, or home.",status_day:"Day image shown while the status entity is active.",status_night:"Night image shown while the status entity is active.",chip_area_columns:"Number of equal-width columns in grid layout.",chip_area_align:"Horizontal alignment of chips within the container.",card_background_style:"Frosted: translucent glass effect. Contrast: solid and readable. Theme: follows your HA theme colours.",custom_cards_css_class:"Adds a CSS class to the embedded cards container (useful with card_mod).",perf_mode:"Choose a preset or fine-tune each setting below.",animation_speed:"Global animation speed multiplier for all motion.",bird_animation_speed:"Bird-only speed multiplier applied on top of animation speed.",star_animation_speed:"Twinkle speed multiplier for night stars.",fauna_birds_at_night:"Turn off to let birds fly only during the day.",fauna_plane_speed:"Near planes fly faster than distant ones; the slider scales all of them.",effect_blue_hour:"Deep blue sky after sunset and before sunrise.",effect_golden_hour:"Warm light on the sky and clouds when the sun is low, orange to violet at sunset.",effect_sun_rays:"Beams of light through broken clouds.",effect_haze:"A veil with poor visibility or high humidity.",effect_ground_mist:"Mist near the dew point, at night and in the morning.",effect_frost:"Rime on the card below 0 \xB0C, or just above it in very humid air. Colder air lets it reach further in.",effect_cloud_coverage:"The cloud cover of the weather entity sets the amount of clouds. Off: a fixed amount per weather state.",comet_rate:"1\xD7 is about one shooting star every 12 s and a comet about once a minute (Ultra, clear night).",card_stack_order:"Higher values sit in front of other cards.",wind_style:"Shows wind direction and strength in windy weather, and in rain, hail or snow from 40 km/h. Leaves are green in spring and summer and turn to autumn colours in autumn and winter.",rain_density:"1\xD7 is the usual amount for the weather. The rain sensor, if you have one, still sets how hard it rains.",effect_rain_splash:"Part of the drops splash on the bottom edge of the card.",snow_density:"Snow has no sensor of its own. A precipitation sensor that measures melted snow, like a weather service's or a heated gauge, sets it too; this slider scales it on top.",effect_snow_edge:"A thin edge of snow builds up along the bottom of the card.",effect_spill:"Rain and snow fall out of the bottom of the card onto the dashboard and fade there.",effect_text_scrim:"A soft veil behind the chip row keeps the text readable on any sky.",wind_compass:"Shows where the wind comes from, read from wind_bearing of the weather entity. The arrow points where it blows to.",wind_compass_position:"Automatic puts each style in its usual corner and moves it to a free place. With no free place, as in the Panel layout, the compass stays hidden: pick a position to show it anyway.",wind_compass_background:"A frosted box behind the compass, readable on any sky.",seasonal:"Automatic follows the date. The other choices show one season whatever the date, to try it out.",seasonal_lights:"Along the top edge: lights at Christmas, pumpkin lanterns at Halloween. Dimmer by day.",seasonal_flyovers:"Now and then on a clear night, across the moon: the sleigh at Christmas, a witch with a green tail at Halloween.",seasonal_star:"On the nights of 24 and 25 December, opposite the moon.",seasonal_fireworks:"A few rockets on the evening of 31 December, the show at midnight.",seasonal_meteors:"Many more shooting stars on the nights of the Quadrantids, Lyrids, Eta Aquariids, Perseids, Orionids, Leonids and Geminids, all from one point in the sky."}),Jt=Object.freeze({entity:"Entity",attribute:"Attribute",name:"Label",name_sensor:"Label Entity",name_attribute:"Label Attribute",sub_value_entity:"Sub Value Entity",sub_value_attribute:"Sub Value Attribute",gauge_entity:"Value Entity",gauge_attribute:"Value Attribute",width:"Width",overflow:"Value overflow",label_overflow:"Label overflow",sub_value_overflow:"Sub value overflow",marquee_speed:"Scroll speed",marquee_rtl:"Right-to-left",icon:"Icon",icon_path:"Icon folder",tap_action:"Tap Action",unit_format:"Custom unit",date_format:"Date format",bearing_format:"Wind direction as",bearing_icon:"Wind direction icon",text_size:"Value text size",label_size:"Label text size",inner_gap:"Icon/text gap",text_gap:"Label/value gap",padding:"Chip padding"}),tt=Object.freeze({name_sensor:"Use a sensor value as the label instead.",width:"e.g. 200px or 60%. Constrains the chip width.",label_overflow:"How label text behaves when it is too long.",icon:"MDI icon, or type 'weather' for a dynamic icon.",icon_path:"e.g. /local/weather-icons/",forecast_offset:"0 = today/now, 1 = tomorrow/next hour, etc.",date_format:"Codes like %a (day), %d.%m. (date) or %H:%M (time). Empty shows the usual text."}),gi=Object.freeze(["type","name","entity","weather_entity","precipitation_entity","wind_speed_entity","wind_bearing_entity","temperature_entity","humidity_entity","dew_point_entity","cloud_coverage_entity","visibility_entity","sun_entity","moon_phase_entity","color_mode","card_color_mode","theme_entity","card_layout","layout_chips","card_style","card_height","card_padding","card_square","celestial_size","celestial_position","celestial_alignment","celestial_x","celestial_y","image_day","image_night","image_night_source","image_transition","image_folder","image_folder_type","image_scale","image_max_width","image_alignment","status_entity","status_day","status_night","chip_area_position","card_hide_text","chip_area_hide","chip_text_size","chip_label_size","chip_area_layout","chip_area_columns","chip_area_scroll_count","chip_area_align","chip_area_width","chip_area_height","chip_area_full_width","chip_padding","chip_area_padding","chip_area_gap","chip_gap","chip_text_gap","chip_icon_size","chip_style","chip_area_background","chip_area_grouped","chip_area_separator","chip_background_color","chip_icon_background_color","chip_area_background_color","card_background_style","card_tap_action","hold_action","double_tap_action","card_offset","card_full_width","card_mask_vertical","card_mask_horizontal","card_stack_order","card_filter_clouds","card_filter_sun","chip_icon_background","custom_cards_position","custom_cards_css_class","perf_mode","perf_fps","animation_speed","bird_animation_speed","star_animation_speed","perf_cloud_quality","perf_effects","perf_fauna","perf_dpr","fauna_bird_density","fauna_plane_density","fauna_bird_flock_size","fauna_birds_at_night","fauna_birds","fauna_planes","fauna_plane_speed","wind_style","leaf_density","wind_compass","wind_compass_position","wind_compass_cardinal","wind_compass_degrees","wind_compass_speed","wind_compass_background","effect_blue_hour","effect_golden_hour","effect_sun_rays","effect_haze","effect_ground_mist","effect_frost","effect_cloud_coverage","effect_shooting_stars","shooting_star_rate","effect_comets","comet_rate","rain_density","effect_rain_splash","snow_density","effect_snow_edge","effect_spill","effect_text_scrim","seasonal","seasonal_lights_style","seasonal_lights","seasonal_flyovers","seasonal_star","seasonal_fireworks","seasonal_meteors","forecast_curve","forecast_curve_height","chip_area_2","chips","css","custom_cards"]),Zt=Object.freeze(["style","align","background","icon_background","background_color","icon_background_color","padding","text_size","label_size","inner_gap","text_gap","icon_size","icon_padding","width","height","value_weight","label_weight","chip_round","sub_value_size","sub_value_weight"]),mi=Object.freeze(["card_stack_order","celestial_size","celestial_x","celestial_y","image_scale","image_max_width","image_transition","forecast_curve_height","chip_area_columns","chip_area_scroll_count","perf_fps","animation_speed","bird_animation_speed","star_animation_speed","perf_cloud_quality","perf_effects","perf_fauna","perf_dpr","fauna_bird_density","fauna_plane_density","fauna_bird_flock_size","fauna_plane_speed","shooting_star_rate","comet_rate","rain_density","snow_density","leaf_density"]),fi=Object.freeze(["layout_chips","card_square","card_hide_text","chip_area_hide","chip_area_full_width","chip_area_background","chip_area_grouped","chip_area_separator","card_full_width","card_mask_vertical","card_mask_horizontal","chip_icon_background","fauna_birds_at_night","fauna_birds","fauna_planes","effect_blue_hour","effect_golden_hour","effect_sun_rays","effect_haze","effect_ground_mist","effect_frost","effect_cloud_coverage","effect_shooting_stars","effect_comets","effect_rain_splash","effect_snow_edge","effect_spill","effect_text_scrim","seasonal_lights","seasonal_flyovers","seasonal_star","seasonal_fireworks","seasonal_meteors"]),_i=Object.freeze(["forecast_offset","forecast_precision","value_precision","marquee_speed","ring_min","ring_max","ring_width","ring_gap","bar_min","bar_max","bar_height","bar_gap"]),bi=Object.freeze(["hide_icon","hide_label","hide_value","hide_sub_value","marquee_rtl","background","icon_background","fancy_unit","chip_round","behind_effects","bearing_speed"]),yi=Object.freeze(["width","height"]),E=Object.freeze({color_mode:[{value:"ha_theme",short:"HA theme",label:"Follow my Home Assistant theme"},{value:"entity",short:"Entity",label:"Follow another entity (e.g. the sun)"},{value:"force_light",short:"Light",label:"Force light mode"},{value:"force_dark",short:"Dark",label:"Force dark mode"}],seasonal:[{value:"off",label:"Off"},{value:"auto",label:"Automatic by date"},{value:"christmas",label:"Always Christmas"},{value:"new_year",label:"Always New Year's Eve"},{value:"halloween",label:"Always Halloween"},{value:"meteors",label:"Always a meteor night"}],seasonal_lights_style:[{value:"warm",label:"Warm white"},{value:"multi",label:"Colourful"}],wind_compass:[{value:"off",label:"Off"},{value:"arrow",label:"Wind arrow"},{value:"rose",label:"Compass rose"},{value:"pill",label:"Compass chip"},{value:"band",label:"Compass band"},{value:"vane",label:"Wind vane"},{value:"ticks",label:"Tick ring"},{value:"badge",label:"Wind badge"}],wind_compass_position:[{value:"auto",label:"Automatic"},{value:"top-left",label:"Top left"},{value:"top-center",label:"Top center"},{value:"top-right",label:"Top right"},{value:"bottom-left",label:"Bottom left"},{value:"bottom-center",label:"Bottom center"},{value:"bottom-right",label:"Bottom right"}],image_night_source:[{value:"sun",label:"From sunset to sunrise"},{value:"theme",label:"While the card is dark (Color mode)"}],image_folder_type:["webp","png","jpg","svg"].map(r=>({value:r,label:`.${r}`})),forecast_curve:[{value:"off",label:"Off"},{value:"line",label:"Line"},{value:"soft",label:"Soft line"},{value:"band",label:"Band from low to high"},{value:"color",label:"Colored by temperature"}],card_filter_clouds:[{value:"none",label:"None"},{value:"darken",label:"Darken"},{value:"vivid",label:"Vivid"},{value:"muted",label:"Muted"},{value:"warm",label:"Warm"}],card_filter_sun:[{value:"none",label:"None"},{value:"darken",label:"Darken"},{value:"vivid",label:"Vivid"},{value:"muted",label:"Muted"},{value:"warm",label:"Warm"}],bearing_format:[{value:"degrees",label:"Degrees (250)"},{value:"cardinal",label:"Compass point (WSW)"},{value:"both",label:"Compass point and degrees (WSW 250\xB0)"}],bearing_icon:[{value:"icon",label:"Chip icon"},{value:"arrow",label:"Arrow, where the wind blows"},{value:"filled",label:"Filled arrow, where the wind blows"},{value:"needle",label:"Compass needle, where the wind comes from"}],chip_overflow:[{value:"ellipsis",label:"Ellipsis (\u2026)"},{value:"marquee",label:"Scrolling text"},{value:"clip",label:"Clip"},{value:"wrap",label:"Wrap"}],chip_area_layout:[{value:"wrap",label:"Wrap"},{value:"grid",label:"Grid"},{value:"horizontal-scroll",label:"Scroll X"},{value:"vertical-scroll",label:"Scroll Y"}],chip_area_align:[{value:"start",label:"Left"},{value:"center",label:"Center"},{value:"end",label:"Right"},{value:"spread",label:"Spread"}]}),ue=Object.freeze([{value:"condition",label:"Condition"},{value:"temperature",label:"Temperature (high)"},{value:"templow",label:"Temperature (low)"},{value:"precipitation_probability",label:"Rain probability"},{value:"precipitation",label:"Precipitation"},{value:"humidity",label:"Humidity"},{value:"wind_speed",label:"Wind speed"},{value:"wind_bearing",label:"Wind bearing"},{value:"pressure",label:"Pressure"},{value:"cloud_coverage",label:"Cloud coverage"},{value:"uv_index",label:"UV index"}]),pe=Object.freeze({image_alignment:{cells:[["top-left","top-center","top-right"],["left","center","right"],["bottom-left","bottom-center","bottom-right"]],valueMap:{left:"center-left",right:"center-right"}},custom_cards_position:{cells:[["top-left","top-center","top-right"],["left","center","right"],["bottom-left","bottom-center","bottom-right"]],valueMap:{left:"center-left",right:"center-right"}},celestial_alignment:{cells:[["top-left","top-center","top-right"],["left","center","right"],["bottom-left","bottom-center","bottom-right"]]},chip_area_position:{cells:[["top-left","top-center","top-right"],["left","center","right"],["bottom-left","bottom-center","bottom-right"]]}}),Qt=Object.freeze(Object.fromEntries(Object.entries(pe).map(([r,e])=>{let t=e.valueMap||{},a=Object.fromEntries(Object.entries(t).map(([i,n])=>[n,i]));return[r,Object.freeze({...e,valueMap:t,reverseMap:a,cellsFlat:e.cells.flat(),disabledSet:new Set(e.disabled||[])})]}))),Xt=Object.freeze({image_scale:100,image_max_width:0,image_transition:M.image_transition,forecast_curve_height:46,card_stack_order:1,celestial_size:62}),W=Object.freeze({TRUE_DELETE:"true-delete",FALSE_DELETE:"false-delete",TRUE_FALSE_IF_DEFINED:"true-false-if-defined"}),D=Object.freeze({SET_OR_DELETE_EMPTY:"set-or-delete-empty",TOGGLE_DELETE_IF_SAME:"toggle-delete-if-same",BESIDE_OR_DELETE:"beside-or-delete",SOLID_OR_DELETE:"solid-or-delete"}),at=class extends B{static get properties(){return{_config:{type:Object,state:!0},_colorModeState:{type:String,state:!0},_expandedCard:{type:Number,state:!0},_expandedImageRule:{type:Number,state:!0},_expandedChip:{type:Number,state:!0},_openPanel:{type:String,state:!0},_openSection:{type:String,state:!0},_cardHeightError:{type:String,state:!0},_layoutSwitch:{type:Object,state:!0}}}set hass(e){let t=this._hass;this._hass=e,!t&&e?this.requestUpdate():t&&e&&(this._hassThrottle||(this._hassThrottle=!0,this._hassThrottleTimer=setTimeout(()=>{this._hassThrottle=!1,this._hassThrottleTimer=null,this.requestUpdate()},2e3)))}get hass(){return this._hass}disconnectedCallback(){super.disconnectedCallback(),this._hassThrottleTimer&&(clearTimeout(this._hassThrottleTimer),this._hassThrottleTimer=null)}static get styles(){return Oe`
      :host {
        --awc-e-s1: 4px;
        --awc-e-s2: 8px;
        --awc-e-s3: 12px;
        --awc-e-s4: 16px;
        --awc-e-r-box: 10px;
        --awc-e-r-ctrl: 8px;
        --awc-e-r-inline: 6px;
        --awc-e-f-meta: 12px;
        --awc-e-f-label: 13px;
        --awc-e-f-body: 14px;
        --awc-e-f-header: 15px;
        --awc-e-t: 150ms ease;
        --awc-e-field-fill: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
        display: block;
      }
      /* ── Spacing ── */
      ha-form {
        display: block;
      }
      ha-expansion-panel {
        display: block;
        margin-top: var(--awc-e-s3);
        --ha-card-border-radius: var(--awc-e-r-box);
        & ha-form {
          margin-top: var(--awc-e-s2);
        }
      }
      ha-form + ha-form {
        margin-top: var(--awc-e-s1);
      }
      .chip-accordion-body > * + *,
      .settings-group > * + *,
      .disclosure-body > * + * {
        margin-top: var(--awc-e-s2);
      }
      .chip-accordion-body > :first-child,
      .settings-group > :first-child,
      .disclosure-body > :first-child {
        margin-top: 0;
      }
      .settings-group > .settings-group-label + *,
      .settings-group > .section-title + * {
        margin-top: 0;
      }
      /* ── Panel headers ── */
      .panel-header {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s2);
        font-size: var(--awc-e-f-header);
        font-weight: 500;
        color: var(--primary-text-color);
        & ha-icon {
          --mdc-icon-size: 20px;
          color: var(--secondary-text-color);
        }
      }
      /* ── Shared backgrounds ── */
      .info,
      .cards-empty,
      .card-row,
      details.disclosure {
        background: var(--secondary-background-color);
        border-radius: var(--awc-e-r-box);
      }
      details.disclosure details.disclosure,
      details.disclosure .card-row {
        background:
          linear-gradient(
            color-mix(in srgb, var(--primary-text-color, #212121) 5%, transparent),
            color-mix(in srgb, var(--primary-text-color, #212121) 5%, transparent)
          ),
          var(--secondary-background-color);
      }
      .composite,
      .grid-picker {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent);
        border-radius: var(--awc-e-r-box);
      }
      .composite:last-child,
      .grid-picker:last-child,
      .section-box:last-child {
        margin-bottom: 0;
      }
      .disclosure-body > :last-child {
        margin-bottom: 0;
      }
      /* ── Info blocks ── */
      .info {
        padding: var(--awc-e-s3) var(--awc-e-s4);
        margin: 0 0 var(--awc-e-s3) 0;
        font-size: var(--awc-e-f-label);
        line-height: 1.5;
        color: var(--secondary-text-color);
        & b {
          color: var(--primary-text-color);
          font-weight: 500;
        }
        & code {
          background: var(--primary-background-color);
          padding: 1px 6px;
          border-radius: 4px;
          font-size: var(--awc-e-f-meta);
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        }
        &.inline-action {
          display: flex;
          align-items: center;
          gap: var(--awc-e-s3);
          justify-content: space-between;
          & > span {
            flex: 1;
          }
        }
      }
      .inline-action-btn {
        flex-shrink: 0;
        padding: var(--awc-e-s2) var(--awc-e-s3);
        border: 0;
        background: var(--primary-color);
        color: var(--text-primary-color, white);
        border-radius: var(--awc-e-r-ctrl);
        font-size: var(--awc-e-f-label);
        font-weight: 500;
        cursor: pointer;
        white-space: nowrap;
        transition: opacity var(--awc-e-t);
        &:hover {
          opacity: 0.85;
        }
        &.secondary {
          background: transparent;
          color: var(--primary-color);
          box-shadow: inset 0 0 0 1px var(--primary-color);
        }
      }
      .inline-action-btns {
        display: flex;
        flex-wrap: wrap;
        gap: var(--awc-e-s2);
        flex-shrink: 0;
      }
      .info.layout-ask {
        flex-wrap: wrap;
        border-radius: var(--awc-e-r-ctrl);
        background: color-mix(in srgb, var(--primary-color) 8%, transparent);
        border: 1px solid color-mix(in srgb, var(--primary-color) 30%, transparent);
        color: var(--primary-text-color);
      }
      /* ── Labels & helpers ── */
      .grid-picker-label,
      .composite-label {
        display: block;
        font-size: var(--awc-e-f-label);
        font-weight: 500;
        margin-bottom: var(--awc-e-s2);
        color: var(--primary-text-color);
      }
      .grid-helper,
      .composite-helper {
        margin-top: var(--awc-e-s2);
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
        line-height: 1.5;
      }
      .scope-note {
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
        display: flex;
        align-items: center;
        gap: var(--awc-e-s1);
        & ha-icon {
          --mdc-icon-size: 14px;
        }
      }
      /* ── Grid layouts ── */
      .card-size-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: var(--awc-e-s2);
      }
      .grid-picker {
        margin: var(--awc-e-s3) 0 var(--awc-e-s4) 0;
        padding: var(--awc-e-s3) var(--awc-e-s4);
      }
      .section-box .grid-picker {
        margin: var(--awc-e-s2) 0 0 0;
        background: transparent;
        padding: 0;
      }
      .field-group .grid-picker {
        margin: 0;
        background: transparent;
        padding: 0;
      }
      .chips-pos-align-row .grid-picker {
        margin: 0;
        padding: 0;
        background: transparent;
        flex-shrink: 0;
      }
      .grid-3x3 {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--awc-e-s1);
        width: 144px;
        aspect-ratio: 1;
      }
      .grid-cell {
        border: 0;
        background: color-mix(in srgb, var(--primary-text-color, #212121) 16%, transparent);
        border-radius: var(--awc-e-r-inline);
        cursor: pointer;
        padding: 0;
        transition: background var(--awc-e-t);
        &:hover:not(.disabled):not(.active) {
          background: color-mix(in srgb, var(--primary-text-color, #212121) 28%, transparent);
        }
        &.active {
          background: var(--primary-color);
        }
        &.empty {
          visibility: hidden;
          pointer-events: none;
        }
        &.disabled {
          opacity: 0.4;
          cursor: not-allowed;
          background: repeating-linear-gradient(
            45deg,
            color-mix(in srgb, var(--primary-text-color, #212121) 16%, transparent) 0 6px,
            var(--divider-color) 6px 7px
          );
        }
      }
      .grid-extras {
        display: flex;
        gap: var(--awc-e-s1);
        margin-top: var(--awc-e-s2);
        flex-wrap: wrap;
      }
      .grid-extra {
        flex: 1;
        min-width: 100px;
        padding: var(--awc-e-s2) var(--awc-e-s3);
        border: 0;
        background: var(--secondary-background-color);
        border-radius: var(--awc-e-r-inline);
        color: var(--primary-text-color);
        font-size: var(--awc-e-f-label);
        cursor: pointer;
        transition:
          background var(--awc-e-t),
          color var(--awc-e-t);
        &:hover:not(.active) {
          background: var(--divider-color);
        }
        &.active {
          background: var(--primary-color);
          color: var(--text-primary-color, white);
        }
      }
      /* ── Composite field groups ── */
      .composite {
        margin: var(--awc-e-s3) 0 var(--awc-e-s4) 0;
        padding: var(--awc-e-s3) var(--awc-e-s4);
      }
      .composite-row {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s2);
        flex-wrap: wrap;
      }
      .composite-unit {
        font-size: var(--awc-e-f-label);
        color: var(--secondary-text-color);
      }
      .composite-number,
      .composite-grid-4 input {
        flex: 1;
        min-width: 120px;
        padding: var(--awc-e-s2) var(--awc-e-s3);
        border: 1px solid transparent;
        background: color-mix(in srgb, var(--primary-text-color, #212121) 7%, transparent);
        color: var(--primary-text-color);
        border-radius: var(--awc-e-r-ctrl);
        font-size: var(--awc-e-f-body);
        box-sizing: border-box;
        transition: border-color var(--awc-e-t);
        &:focus {
          outline: none;
          border-color: var(--primary-color);
        }
      }
      .composite-number:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .composite-grid-4 {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--awc-e-s2);
        & label {
          display: flex;
          flex-direction: column;
          gap: var(--awc-e-s1);
          font-size: var(--awc-e-f-meta);
          color: var(--secondary-text-color);
        }
        & input {
          flex: none;
          min-width: 0;
          width: 100%;
        }
      }
      /* ── Segmented controls ── */
      .segmented {
        display: flex;
        flex-wrap: wrap;
        width: 100%;
        background: color-mix(in srgb, var(--primary-text-color, #212121) 7%, transparent);
        border-radius: var(--awc-e-r-ctrl);
        padding: 0;
        gap: 1px;
        box-sizing: border-box;
        & button {
          flex: 1 1 auto;
          min-width: 52px;
          padding: var(--awc-e-s2) var(--awc-e-s3);
          border: 0;
          background: transparent;
          color: var(--primary-text-color);
          font-size: var(--awc-e-f-body);
          cursor: pointer;
          transition:
            background var(--awc-e-t),
            color var(--awc-e-t);
          text-align: center;
          border-radius: var(--awc-e-r-ctrl);
          &:hover:not(.active) {
            background: color-mix(in srgb, var(--primary-text-color, #212121) 7%, transparent);
          }
          &.active {
            background: var(--primary-color);
            color: var(--text-primary-color, white);
          }
        }
        &.segmented-2col {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
      }
      .composite-row .segmented {
        flex: 1;
        min-width: 0;
      }
      .segmented.segmented-compact {
        & button {
          min-width: 0;
          padding: var(--awc-e-s2) var(--awc-e-s1);
          font-size: var(--awc-e-f-meta);
        }
      }
      /* ── Disclosure / details ── */
      details.disclosure {
        margin-top: var(--awc-e-s3);
        overflow: hidden;
        & > summary {
          list-style: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: var(--awc-e-s2);
          padding: var(--awc-e-s3) var(--awc-e-s4);
          font-size: var(--awc-e-f-label);
          font-weight: 500;
          color: var(--primary-text-color);
          user-select: none;
          transition: background var(--awc-e-t);
          &::-webkit-details-marker {
            display: none;
          }
          &:hover {
            background: var(--divider-color);
          }
          & ha-icon {
            --mdc-icon-size: 18px;
            color: var(--secondary-text-color);
          }
          & .chevron {
            transition: transform var(--awc-e-t);
          }
        }
        &[open] > summary .chevron {
          transform: rotate(90deg);
        }
        & > .disclosure-body {
          padding: var(--awc-e-s4) var(--awc-e-s4) var(--awc-e-s3)
            var(--awc-e-s4);
        }
      }
      /* ── Card rows (cards editor) ── */
      .cards-empty {
        padding: var(--awc-e-s4);
        text-align: center;
        font-size: var(--awc-e-f-label);
        color: var(--secondary-text-color);
        margin-bottom: var(--awc-e-s3);
      }
      .card-row {
        margin-bottom: var(--awc-e-s2);
        overflow: hidden;
        & .card-row-head {
          display: flex;
          align-items: center;
          gap: var(--awc-e-s2);
          padding: var(--awc-e-s3) var(--awc-e-s4);
          cursor: pointer;
          user-select: none;
          transition: background var(--awc-e-t);
          &:hover {
            background: color-mix(in srgb, var(--primary-text-color, #212121) 5%, transparent);
          }
          & > .chevron {
            --mdc-icon-size: 20px;
            color: var(--secondary-text-color);
            transition: transform var(--awc-e-t);
          }
        }
        &.expanded .card-row-head > .chevron {
          transform: rotate(90deg);
        }
        & .card-row-title {
          flex: 1;
          font-size: var(--awc-e-f-body);
          font-weight: 500;
          color: var(--primary-text-color);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        & .card-row-actions {
          display: flex;
          gap: 2px;
          & button {
            width: 32px;
            height: 32px;
            border: 0;
            background: transparent;
            color: var(--secondary-text-color);
            border-radius: var(--awc-e-r-inline);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition:
              background var(--awc-e-t),
              color var(--awc-e-t);
            &:hover:not(:disabled) {
              background: color-mix(in srgb, var(--primary-text-color, #212121) 7%, transparent);
              color: var(--primary-text-color);
            }
            &:disabled {
              opacity: 0.3;
              cursor: not-allowed;
            }
          }
          & ha-icon {
            --mdc-icon-size: 18px;
          }
        }
        & .card-row-body {
          padding: var(--awc-e-s3) var(--awc-e-s4) var(--awc-e-s4);
          background: color-mix(in srgb, var(--primary-text-color, #212121) 3%, transparent);
        }
      }
      /* ── Add buttons ── */
      .add-card-btn,
      .add-chip-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--awc-e-s2);
        width: 100%;
        padding: var(--awc-e-s3);
        border: 1.5px solid rgba(var(--rgb-primary-color, 0, 120, 212), 0.4);
        background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.06);
        color: var(--primary-color);
        border-radius: var(--awc-e-r-box);
        font-size: var(--awc-e-f-body);
        font-weight: 500;
        cursor: pointer;
        transition:
          background var(--awc-e-t),
          border-color var(--awc-e-t);
        &:hover {
          background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.12);
          border-color: var(--primary-color);
        }
        & ha-icon {
          --mdc-icon-size: 20px;
        }
      }
      .sensor-list {
        margin-top: 0;
        &:empty {
          display: none;
        }
      }
      /* ── Compact fields ── */
      .compact-fields {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--awc-e-s2);
        margin: var(--awc-e-s3) 0;
      }
      .compact-field {
        display: flex;
        flex-direction: column;
        gap: 2px;
        & .compact-field-label {
          font-size: var(--awc-e-f-meta);
          color: var(--secondary-text-color);
          padding-left: 2px;
        }
        & input {
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
        }
        & input {
          padding: var(--awc-e-s2) var(--awc-e-s3);
          border: 1px solid transparent;
          background: color-mix(in srgb, var(--primary-text-color, #212121) 7%, transparent);
          color: var(--primary-text-color);
          border-radius: var(--awc-e-r-ctrl);
          font-size: var(--awc-e-f-body);
          transition: border-color var(--awc-e-t);
          &:focus {
            outline: none;
            border-color: var(--primary-color);
          }
        }
      }
      .compact-field.invalid input {
        border-color: var(--error-color);
      }
      .compact-field-hint {
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
        padding-left: 2px;
        line-height: 1.3;
      }
      .compact-field-hint.error {
        color: var(--error-color);
      }
      /* ── Toggle groups ── */
      .toggle-group {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
        border-radius: var(--awc-e-r-box);
        overflow: hidden;
        margin: var(--awc-e-s2) 0;
      }
      .toggle-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--awc-e-s3);
        padding: 10px var(--awc-e-s2) 10px var(--awc-e-s3);
        cursor: pointer;
        box-sizing: border-box;
        & + .toggle-row {
          border-top: 1px solid
            color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
        }
        & > span {
          font-size: var(--awc-e-f-body);
          color: var(--primary-text-color);
        }
        & ha-switch {
          flex-shrink: 0;
          margin: 0;
          padding: 0;
          --ha-switch-background-color: color-mix(in srgb, var(--primary-text-color, #212121) 12%, transparent);
          --ha-switch-thumb-background-color: color-mix(in srgb, var(--primary-text-color, #212121) 60%, transparent);
          /* A visible edge when off, also on themes with dark panels. */
          --ha-switch-border-color: color-mix(
            in srgb,
            var(--primary-text-color, #212121) 45%,
            transparent
          );
          --ha-switch-thumb-border-color: transparent;
          --ha-switch-checked-border-color: transparent;
          --ha-switch-checked-thumb-border-color: transparent;
          --ha-switch-checked-background-color: var(--primary-color);
          --ha-switch-checked-thumb-background-color: var(
            --text-primary-color,
            #fff
          );
          --switch-unchecked-track-color: color-mix(in srgb, var(--primary-text-color, #212121) 12%, transparent);
          --switch-unchecked-button-color: color-mix(in srgb, var(--primary-text-color, #212121) 60%, transparent);
          --switch-checked-track-color: var(--primary-color);
          --switch-checked-button-color: var(--text-primary-color, #fff);
        }
      }
      /* ── Section boxes ── */
      .section-box {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent);
        border-radius: var(--awc-e-r-box);
        overflow: hidden;
        margin: var(--awc-e-s3) 0 var(--awc-e-s4) 0;
        padding: var(--awc-e-s3) var(--awc-e-s4);
      }
      .section-box.no-pad {
        padding: var(--awc-e-s4);
      }
      .section-box.no-pad > .sensor-list {
        margin-top: 0;
      }
      .section-box .compact-fields {
        margin: 0;
      }
      .fc-box {
        margin: var(--awc-e-s3) 0;
        padding: var(--awc-e-s3) var(--awc-e-s4);
        background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.08);
        border: 1px solid rgba(var(--rgb-primary-color, 0, 120, 212), 0.18);
        border-radius: var(--awc-e-r-box);
      }
      .fc-box ha-form {
        margin-top: var(--awc-e-s2);
      }
      /* ── Icon combo & weather icon ── */
      .icon-combo {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s1);
        & ha-icon-picker {
          flex: 1;
          min-width: 0;
        }
        & .icon-weather-btn {
          flex-shrink: 0;
          padding: var(--awc-e-s2) var(--awc-e-s3);
          border: 0;
          border-radius: var(--awc-e-r-ctrl);
          font-size: var(--awc-e-f-meta);
          cursor: pointer;
          transition:
            background var(--awc-e-t),
            color var(--awc-e-t);
          &.active {
            background: var(--primary-color);
            color: var(--text-primary-color, white);
          }
          &:not(.active) {
            background: color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent);
            color: var(--primary-text-color);
          }
          &:hover:not(.active) {
            background: color-mix(in srgb, var(--primary-text-color, #212121) 16%, transparent);
          }
        }
      }
      .weather-icon-active {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s2);
        padding: var(--awc-e-s2) var(--awc-e-s3);
        background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.07);
        border: 1px solid rgba(var(--rgb-primary-color, 0, 120, 212), 0.18);
        border-radius: var(--awc-e-r-ctrl);
      }
      .weather-icon-active-text {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 1px;
        & span:first-child {
          font-size: var(--awc-e-f-label);
          font-weight: 500;
          color: var(--primary-text-color);
        }
      }
      .weather-icon-active-sub {
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
      }
      .weather-icon-active .icon-weather-btn {
        flex-shrink: 0;
        padding: var(--awc-e-s1) var(--awc-e-s2);
        border: 0;
        border-radius: var(--awc-e-r-ctrl);
        font-size: var(--awc-e-f-meta);
        cursor: pointer;
        background: color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent);
        color: var(--primary-text-color);
        transition: background var(--awc-e-t);
        &:hover {
          background: color-mix(in srgb, var(--primary-text-color, #212121) 16%, transparent);
        }
      }
      /* ── Chip type picker ── */
      .chip-type-picker {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--awc-e-s2);
        margin: 0 0 var(--awc-e-s3) 0;
      }
      .chip-type-btn {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s2);
        padding: var(--awc-e-s2) var(--awc-e-s3);
        border: 1.5px solid color-mix(in srgb, var(--primary-text-color, #212121) 12%, transparent);
        border-radius: var(--awc-e-r-box);
        background: transparent;
        color: var(--primary-text-color);
        text-align: left;
        cursor: pointer;
        transition:
          border-color var(--awc-e-t),
          background var(--awc-e-t);
        &:hover {
          border-color: var(--primary-color);
          background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.05);
        }
        &.active {
          border-color: var(--primary-color);
          background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.08);
        }
        & .chip-type-icon {
          --mdc-icon-size: 18px;
          color: var(--secondary-text-color);
          flex-shrink: 0;
        }
        & .chip-type-icon.active-icon {
          color: var(--primary-color);
        }
        & .chip-type-text {
          display: flex;
          flex-direction: column;
          gap: 1px;
        }
        & .chip-type-name {
          font-size: var(--awc-e-f-label);
          font-weight: 500;
          line-height: 1.2;
        }
        & .chip-type-desc {
          font-size: var(--awc-e-f-meta);
          color: var(--secondary-text-color);
          line-height: 1.2;
        }
      }
      /* ── Chip header badges ── */
      .chip-badge-row {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        border-radius: 4px;
        background: color-mix(in srgb, var(--primary-text-color, #212121) 10%, transparent);
        color: var(--secondary-text-color);
        flex-shrink: 0;
        & ha-icon {
          --mdc-icon-size: 13px;
        }
      }
      .chip-badge-area {
        font-size: 11px;
        font-weight: 700;
        &.a1 {
          background: color-mix(in srgb, var(--primary-color, #03a9f4) 18%, transparent);
          color: var(--primary-color, #03a9f4);
        }
        &.a2 {
          background: color-mix(in srgb, var(--warning-color, #ff9800) 22%, transparent);
          color: var(--warning-color, #ff9800);
        }
      }
      .chip-badge-free {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        border-radius: 4px;
        background: var(--primary-color, rgba(76, 140, 110, 0.85));
        color: #fff;
        flex-shrink: 0;
        & ha-icon {
          --mdc-icon-size: 13px;
        }
      }
      /* ── Position grid + align ── */
      .chips-pos-align-row {
        display: flex;
        gap: var(--awc-e-s3);
        align-items: flex-start;
      }
      /* ── CSS value fields ── */
      .css-field-row {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
        gap: var(--awc-e-s2);
        margin-top: var(--awc-e-s2);
      }
      .css-field-row.cols-2 {
        grid-template-columns: 1fr 1fr;
      }
      .css-field {
        display: flex;
        flex-direction: column;
        gap: 3px;
        & .css-field-label {
          font-size: var(--awc-e-f-meta);
          color: var(--secondary-text-color);
          font-weight: 500;
          padding-left: 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        & input {
          width: 100%;
          box-sizing: border-box;
          height: 36px;
          padding: 0 10px;
          border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 18%, transparent);
          background: var(--awc-e-field-fill);
          color: var(--primary-text-color);
          border-radius: var(--awc-e-r-ctrl);
          font-size: var(--awc-e-f-body);
          font-family: inherit;
          transition: border-color var(--awc-e-t);
          &:focus {
            outline: none;
            border-color: var(--primary-color);
          }
          &::placeholder {
            color: var(--secondary-text-color);
            opacity: 0.7;
          }
        }
      }
      /* ── Section headings ── */
      .settings-group {
        margin-top: 16px;
      }
      .settings-group:first-child {
        margin-top: 0;
      }
      .settings-group-label {
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--secondary-text-color);
        margin-bottom: var(--awc-e-s2);
        display: flex;
        align-items: center;
        gap: var(--awc-e-s1);
      }
      .section-title {
        font-size: var(--awc-e-f-label);
        font-weight: 600;
        color: var(--primary-text-color);
        margin-bottom: var(--awc-e-s2);
        display: flex;
        align-items: center;
        gap: var(--awc-e-s1);
      }
      .field-group {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 5%, transparent);
        border-radius: var(--awc-e-r-box);
        padding: var(--awc-e-s3);
        margin-top: var(--awc-e-s2);
      }
      .field-group > .toggle-group:first-child {
        margin-top: 0;
      }
      .field-group > .toggle-group:last-child {
        margin-bottom: 0;
      }
      .field-group-label {
        font-size: var(--awc-e-f-meta);
        font-weight: 500;
        color: var(--secondary-text-color);
        margin-bottom: var(--awc-e-s2);
      }
      /* ── Chip accordions ── */
      .chip-accordion {
        border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent);
        border-radius: var(--awc-e-r-box);
        overflow: hidden;
        margin-top: var(--awc-e-s2);
        background: var(--secondary-background-color);
      }
      .chip-accordion + .chip-accordion {
        margin-top: var(--awc-e-s1);
      }
      .chip-accordion-head {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s2);
        padding: var(--awc-e-s2) var(--awc-e-s3);
        cursor: pointer;
        background: color-mix(in srgb, var(--primary-text-color, #212121) 3%, transparent);
        user-select: none;
        -webkit-user-select: none;
        & .chip-accordion-title {
          flex: 1;
          font-size: var(--awc-e-f-label);
          font-weight: 500;
          color: var(--primary-text-color);
        }
        & .chip-accordion-icon {
          --mdc-icon-size: 15px;
          color: var(--secondary-text-color);
          flex-shrink: 0;
        }
        & ha-icon.chevron {
          --mdc-icon-size: 16px;
          color: var(--secondary-text-color);
          transition: transform var(--awc-e-t);
          flex-shrink: 0;
        }
        &.open ha-icon.chevron {
          transform: rotate(90deg);
        }
        &:hover {
          background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
        }
      }
      .chip-accordion-body {
        padding: var(--awc-e-s3);
        border-top: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent);
      }
      .chip-accordion-body > .settings-group:first-child {
        margin-top: 0;
      }
      .chip-accordion-body .settings-group + .settings-group {
        margin-top: var(--awc-e-s3);
      }
      /* ── Chip nudge strips ── */
      .chip-nudge {
        display: flex;
        align-items: flex-start;
        gap: var(--awc-e-s2);
        padding: var(--awc-e-s2) var(--awc-e-s3);
        margin: var(--awc-e-s1) 0;
        border-radius: var(--awc-e-r-ctrl);
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
        line-height: 1.5;
        & code {
          background: color-mix(in srgb, var(--primary-text-color, #212121) 8%, transparent);
          padding: 0 4px;
          border-radius: 3px;
        }
      }
      .chip-nudge.warning {
        background: rgba(var(--rgb-warning-color, 255, 152, 0), 0.1);
        border: 1px solid rgba(var(--rgb-warning-color, 255, 152, 0), 0.25);
      }
      .chip-nudge.info {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 4%, transparent);
        border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent);
      }
      /* ── Values a layout brings ── */
      .from-layout,
      .from-layout-area {
        opacity: 0.55;
        transition: opacity 0.15s;
      }
      .from-layout:hover,
      .from-layout-area:hover,
      .from-layout:focus-within {
        opacity: 0.9;
      }
      /* ── Chip visibility ── */
      .vis-status {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s2);
        margin: var(--awc-e-s2) 0;
        font-size: var(--awc-e-f-label);
        font-weight: 500;
        --mdc-icon-size: 18px;
        &.on {
          color: var(--success-color, #43a047);
        }
        &.off {
          color: var(--secondary-text-color);
        }
      }
      .vis-cond {
        margin: var(--awc-e-s2) 0;
        padding: var(--awc-e-s2) var(--awc-e-s3) var(--awc-e-s3);
        border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 10%, transparent);
        border-radius: var(--awc-e-r-ctrl);
        background: color-mix(in srgb, var(--primary-text-color, #212121) 3%, transparent);
      }
      .vis-cond-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: var(--awc-e-f-meta);
        font-weight: 600;
        color: var(--secondary-text-color);
        text-transform: uppercase;
        letter-spacing: 0.04em;
        margin-bottom: var(--awc-e-s1);
        & .clear-btn {
          display: inline-flex;
          border: 0;
          background: none;
          padding: 4px;
          border-radius: 50%;
          cursor: pointer;
          color: var(--secondary-text-color);
          --mdc-icon-size: 18px;
          &:hover {
            color: var(--error-color);
          }
        }
      }
      /* ── Chip color picker ── */
      .chip-color-box {
        margin-top: var(--awc-e-s2);
        padding: var(--awc-e-s2) var(--awc-e-s3);
        border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 10%, transparent);
        border-radius: var(--awc-e-r-ctrl);
        background: color-mix(in srgb, var(--primary-text-color, #212121) 3%, transparent);
      }
      .chip-color-row {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s2);
      }
      .chip-color-label {
        flex: 1;
        font-size: var(--awc-e-f-label);
        color: var(--primary-text-color);
      }
      .chip-color-swatch {
        width: 36px;
        height: 28px;
        border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 18%, transparent);
        border-radius: var(--awc-e-r-inline);
        padding: 1px 2px;
        background: none;
        cursor: pointer;
        flex-shrink: 0;
      }
      .chip-color-clear {
        width: 24px;
        height: 24px;
        border: 0;
        border-radius: 50%;
        padding: 0;
        background: color-mix(in srgb, var(--primary-text-color, #212121) 8%, transparent);
        color: var(--secondary-text-color);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition: background var(--awc-e-t);
        &:hover {
          background: rgba(var(--rgb-error-color, 211, 47, 47), 0.15);
          color: var(--error-color);
        }
      }
      .chip-color-opacity-row {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s2);
        margin-top: var(--awc-e-s2);
      }
      .chip-color-opacity-label {
        font-size: 11px;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }
      .chip-color-opacity {
        flex: 1;
        height: 4px;
        accent-color: var(--primary-color);
        cursor: pointer;
      }
      .chip-color-opacity-val {
        font-size: 11px;
        color: var(--secondary-text-color);
        width: 32px;
        text-align: right;
        flex-shrink: 0;
      }
      /* ── Sliders ── */
      .awc-slider {
        display: flex;
        flex-direction: column;
        gap: var(--awc-e-s1);
        padding: var(--awc-e-s3);
        background: color-mix(in srgb, var(--primary-text-color, #212121) 5%, transparent);
        border-radius: var(--awc-e-r-box);
      }
      .awc-slider-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--awc-e-s2);
        margin-bottom: var(--awc-e-s1);
      }
      .awc-slider-label {
        font-size: var(--awc-e-f-label);
        color: var(--primary-text-color);
        font-weight: 400;
        flex: 1;
      }
      .awc-slider-num {
        width: 48px;
        flex-shrink: 0;
        text-align: right;
        border: none;
        background: none;
        color: var(--primary-color);
        font-size: var(--awc-e-f-label);
        font-weight: 600;
        font-family: inherit;
        padding: 0;
        outline: none;
        -moz-appearance: textfield;
        &::-webkit-inner-spin-button,
        &::-webkit-outer-spin-button {
          -webkit-appearance: none;
        }
      }
      .awc-slider-range {
        width: 100%;
        height: 4px;
        accent-color: var(--primary-color);
        cursor: pointer;
        appearance: none;
        -webkit-appearance: none;
        display: block;
        background: linear-gradient(
          to right,
          var(--primary-color) 0%,
          var(--primary-color) var(--awc-slider-pct, 50%),
          color-mix(in srgb, var(--primary-text-color, #212121) 18%, transparent)
            var(--awc-slider-pct, 50%)
        );
        border-radius: 2px;
        border: none;
        outline: none;
        &::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--primary-color);
          cursor: pointer;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
        }
        &::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--primary-color);
          cursor: pointer;
          border: none;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
        }
      }
      .awc-slider-helper {
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
        margin-top: var(--awc-e-s1);
        line-height: 1.4;
      }
      /* ── Free chip positioning ── */
      .free-pos-layout {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: var(--awc-e-s3);
        align-items: start;
      }
      .offset-fields {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--awc-e-s2);
      }
      .offset-field {
        display: flex;
        flex-direction: column;
        gap: 3px;
        & .offset-field-label {
          font-size: 11px;
          color: var(--secondary-text-color);
          font-weight: 500;
          padding-left: 2px;
        }
        & input {
          width: 100%;
          box-sizing: border-box;
          height: 36px;
          padding: 0 10px;
          border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 18%, transparent);
          background: var(--awc-e-field-fill);
          color: var(--primary-text-color);
          border-radius: var(--awc-e-r-ctrl);
          font-size: var(--awc-e-f-body);
          font-family: inherit;
          &:focus {
            outline: none;
            border-color: var(--primary-color);
          }
          &::placeholder {
            color: var(--secondary-text-color);
            opacity: 0.7;
          }
        }
      }
      .free-mode-box {
        background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.05);
        border: 1px solid rgba(var(--rgb-primary-color, 0, 120, 212), 0.14);
        border-radius: var(--awc-e-r-box);
        overflow: hidden;
      }
      .free-mode-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--awc-e-s2) var(--awc-e-s3);
      }
      .free-mode-label {
        font-size: var(--awc-e-f-label);
        font-weight: 500;
        color: var(--primary-text-color);
        display: flex;
        align-items: center;
        gap: var(--awc-e-s1);
      }
      .free-pos-subpanel {
        padding: 0 var(--awc-e-s3) var(--awc-e-s3);
      }
      .free-pos-subpanel::before {
        content: "";
        display: block;
        height: 10px;
      }
      .anchor-grid {
        display: grid;
        grid-template-columns: repeat(3, 30px);
        grid-template-rows: repeat(3, 30px);
        gap: 4px;
      }
      .anchor-cell {
        width: 30px;
        height: 30px;
        border: 1.5px solid color-mix(in srgb, var(--primary-text-color, #212121) 15%, transparent);
        border-radius: var(--awc-e-r-ctrl);
        background: transparent;
        cursor: pointer;
        transition:
          border-color var(--awc-e-t),
          background var(--awc-e-t);
        &:hover:not(.active) {
          border-color: var(--primary-color);
          background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.07);
        }
        &.active {
          border-color: var(--primary-color);
          background: var(--primary-color);
        }
      }
      .clearable-field {
        position: relative;
        & ha-form {
          padding-right: 0;
        }
        & .clear-btn {
          position: absolute;
          top: 8px;
          right: 4px;
          width: 24px;
          height: 24px;
          padding: 0;
          margin: 0;
          border: none;
          background: transparent;
          color: var(--secondary-text-color);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          opacity: 0.6;
          transition:
            opacity var(--awc-e-t),
            color var(--awc-e-t);
          z-index: 1;
          &:hover {
            opacity: 1;
            color: var(--error-color);
          }
          & ha-icon {
            --mdc-icon-size: 16px;
          }
        }
      }
      /* ── Forecast special box ── */
      .chip-forecast-box {
        border: 1px solid rgba(var(--rgb-primary-color, 0, 120, 212), 0.18);
        border-radius: var(--awc-e-r-box);
        overflow: hidden;
        margin-top: var(--awc-e-s3);
      }
      .chip-forecast-header {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s1);
        padding: var(--awc-e-s1) var(--awc-e-s3) 0;
        font-size: 11px;
        font-weight: 600;
        color: var(--primary-color);
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }
      .chip-forecast-header ha-icon {
        --mdc-icon-size: 13px;
      }
      .chip-forecast-body {
        padding: var(--awc-e-s2) var(--awc-e-s3) var(--awc-e-s3);
      }
      .chip-forecast-body > * + * {
        margin-top: var(--awc-e-s2);
      }
      /* ── Ring threshold rows ── */
      .ring-threshold-row {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s2);
        padding: var(--awc-e-s2) 0;
        & + .ring-threshold-row {
          border-top: 1px solid
            color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
          padding-top: var(--awc-e-s2);
        }
      }
      .ring-threshold-row .chip-color-swatch {
        width: 28px;
        height: 22px;
        flex-shrink: 0;
      }
      .ring-threshold-row input[type="text"] {
        flex: 1;
        min-width: 0;
        height: 30px;
        padding: 0 8px;
        border: 1px solid transparent;
        background: color-mix(in srgb, var(--primary-text-color, #212121) 7%, transparent);
        color: var(--primary-text-color);
        border-radius: var(--awc-e-r-ctrl);
        font-size: var(--awc-e-f-body);
        font-family: inherit;
        &:focus {
          outline: none;
          border-color: var(--primary-color);
        }
      }
      .ring-threshold-row .threshold-label {
        font-size: 11px;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }
      .ring-threshold-del {
        width: 22px;
        height: 22px;
        border: 0;
        border-radius: 50%;
        padding: 0;
        background: transparent;
        color: var(--secondary-text-color);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition:
          background var(--awc-e-t),
          color var(--awc-e-t);
        &:hover {
          background: rgba(var(--rgb-error-color, 211, 47, 47), 0.12);
          color: var(--error-color);
        }
      }
      .ring-threshold-add {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--awc-e-s2);
        width: 100%;
        padding: var(--awc-e-s2);
        margin-top: var(--awc-e-s2);
        border: 1.5px solid rgba(var(--rgb-primary-color, 0, 120, 212), 0.4);
        border-radius: var(--awc-e-r-ctrl);
        background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.06);
        color: var(--primary-color);
        font-size: var(--awc-e-f-label);
        font-weight: 500;
        cursor: pointer;
        transition:
          background var(--awc-e-t),
          border-color var(--awc-e-t);
        &:hover {
          background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.12);
          border-color: var(--primary-color);
        }
        & ha-icon {
          --mdc-icon-size: 16px;
        }
      }
      /* ── Panel titles with a subtitle ── */
      .panel-title {
        display: flex;
        flex-direction: column;
        min-width: 0;
        line-height: 1.25;
      }
      .panel-sub {
        font-size: var(--awc-e-f-meta);
        font-weight: 400;
        color: var(--secondary-text-color);
      }
      /* ── Sections inside a panel ── */
      details.section {
        border-radius: var(--awc-e-r-box);
        & + details.section {
          margin-top: 2px;
        }
        & > summary {
          display: flex;
          align-items: center;
          gap: var(--awc-e-s3);
          padding: var(--awc-e-s2);
          border-radius: var(--awc-e-r-box);
          cursor: pointer;
          list-style: none;
          user-select: none;
          &::-webkit-details-marker {
            display: none;
          }
          &:hover {
            background: var(--awc-e-field-fill);
          }
        }
        & > summary .chevron {
          margin-left: auto;
          flex-shrink: 0;
          --mdc-icon-size: 20px;
          color: var(--secondary-text-color);
          transition: transform var(--awc-e-t);
        }
        &[open] {
          background: var(--awc-e-field-fill);
          & > summary .chevron {
            transform: rotate(180deg);
          }
        }
      }
      .section-icon,
      .layout-art {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        border-radius: var(--awc-e-r-ctrl);
        background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.12);
        color: var(--primary-color);
      }
      .section-icon {
        width: 36px;
        height: 36px;
        & ha-icon {
          --mdc-icon-size: 20px;
        }
      }
      .section-text,
      .layout-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
        line-height: 1.3;
        text-align: start;
      }
      .section-name,
      .layout-name {
        font-size: var(--awc-e-f-body);
        font-weight: 500;
        color: var(--primary-text-color);
      }
      .section-sub,
      .layout-desc {
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
      }
      .section-body {
        padding: var(--awc-e-s1) var(--awc-e-s3) var(--awc-e-s3);
        & > * + * {
          margin-top: var(--awc-e-s2);
        }
        & > .help-row:first-child {
          margin-top: 0;
        }
        & .editor-group:first-child {
          margin-top: 0;
          padding-top: 0;
          border-top: 0;
        }
      }
      /* ── Layout tiles ── */
      .layout-tiles {
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin-top: var(--awc-e-s2);
      }
      .layout-tile {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s3);
        width: 100%;
        padding: var(--awc-e-s2);
        border: 1px solid transparent;
        border-radius: var(--awc-e-r-box);
        background: none;
        color: inherit;
        font: inherit;
        cursor: pointer;
        &:hover {
          background: var(--awc-e-field-fill);
        }
        &.active {
          border-color: var(--primary-color);
          background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.08);
        }
      }
      .layout-art {
        width: 56px;
        height: 42px;
        & svg {
          width: 44px;
          height: 33px;
          fill: currentColor;
        }
        & .lt-card {
          fill: currentColor;
          fill-opacity: 0.14;
          stroke: currentColor;
          stroke-opacity: 0.5;
          stroke-width: 1;
        }
        & .lt-dashed {
          fill-opacity: 0;
          stroke-dasharray: 3 2;
        }
        & .lt-sun {
          fill: #f5b000;
        }
      }
      .layout-tiles + .tip-box {
        margin-bottom: var(--awc-e-s2);
      }
      .layout-check {
        margin-left: auto;
        flex-shrink: 0;
        --mdc-icon-size: 20px;
        color: var(--primary-color);
      }
      /* ── Help ── */
      .help-row {
        display: flex;
        justify-content: flex-end;
        margin: 0 0 var(--awc-e-s2);
      }
      .help-btn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border: 0;
        background: none;
        color: var(--primary-color);
        font-size: var(--awc-e-f-meta);
        cursor: pointer;
        padding: 2px 4px;
        border-radius: var(--awc-e-r-inline);
        & ha-icon {
          --mdc-icon-size: 16px;
        }
        &.active,
        &:hover {
          background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.1);
        }
      }
      .help-box {
        margin: 0 0 var(--awc-e-s3);
        padding: var(--awc-e-s2) var(--awc-e-s3);
        border-left: 3px solid var(--primary-color);
        border-radius: var(--awc-e-r-inline);
        background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.08);
        font-size: var(--awc-e-f-label);
        line-height: 1.5;
        color: var(--primary-text-color);
        & a {
          color: var(--primary-color);
        }
      }
      /* ── Groups inside a panel ── */
      .editor-group {
        margin-top: var(--awc-e-s4);
        padding-top: var(--awc-e-s3);
        border-top: 1px solid var(--divider-color);
      }
      .editor-group-title {
        font-size: var(--awc-e-f-meta);
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--secondary-text-color);
        margin-bottom: var(--awc-e-s2);
      }
      .toggle-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .toggle-helper {
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
        line-height: 1.35;
        margin-top: 2px;
      }
      .indent {
        margin: 0 0 var(--awc-e-s2) var(--awc-e-s3);
        padding-left: var(--awc-e-s3);
        border-left: 2px solid var(--divider-color);
      }
      .sub-box {
        background: var(--secondary-background-color);
        border-radius: var(--awc-e-r-box);
        padding: 0 var(--awc-e-s3) var(--awc-e-s2);
        margin-bottom: var(--awc-e-s2);
      }
      .sub-box-head {
        padding-left: 0;
        padding-right: 0;
        & > span {
          display: inline-flex;
          align-items: center;
          gap: var(--awc-e-s2);
          font-weight: 500;
        }
        & ha-icon {
          --mdc-icon-size: 18px;
          color: var(--secondary-text-color);
        }
      }
      /* ── Image ── */
      .image-thumbs {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--awc-e-s2);
      }
      .image-thumb {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .image-thumb-pic {
        height: 72px;
        border-radius: var(--awc-e-r-ctrl);
        border: 1px dashed var(--divider-color);
        display: grid;
        place-items: center;
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
        background: center / contain no-repeat
          color-mix(in srgb, var(--primary-text-color, #212121) 4%, transparent);
        margin-bottom: var(--awc-e-s1);
        &.has {
          border-style: solid;
        }
      }
      .image-thumb-label {
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
        margin-top: 2px;
      }
      .image-place {
        display: flex;
        gap: var(--awc-e-s3);
        align-items: stretch;
        flex-wrap: wrap;
        & .grid-picker {
          margin: 0;
        }
      }
      .image-preview {
        position: relative;
        flex: 1;
        min-width: 160px;
        min-height: 96px;
        border-radius: var(--awc-e-r-box);
        overflow: hidden;
        background: linear-gradient(#5b9fd6, #a9d2ef);
      }
      .image-preview-img {
        position: absolute;
        aspect-ratio: 1;
        background: center / contain no-repeat;
        &.v-top {
          top: 6%;
        }
        &.v-middle {
          top: 50%;
          transform: translateY(-50%);
        }
        &.v-bottom {
          bottom: 0;
        }
        &.h-left {
          left: 4%;
        }
        &.h-center {
          left: 50%;
          translate: -50% 0;
        }
        &.h-right {
          right: 4%;
        }
      }
      .rule-thumb {
        flex: none;
        width: 36px;
        height: 28px;
        border-radius: 6px;
        border: 1px dashed var(--divider-color);
        background: center / contain no-repeat
          color-mix(in srgb, var(--primary-text-color, #212121) 4%, transparent);
        &.has {
          border-style: solid;
        }
      }
      .rule-images {
        margin-top: var(--awc-e-s3);
      }
      .status-sentence {
        font-size: var(--awc-e-f-body);
        line-height: 1.5;
        margin-bottom: var(--awc-e-s2);
      }
      /* ── Chips ── */
      .chip-area-top {
        display: flex;
        gap: var(--awc-e-s3);
        flex-wrap: wrap;
        align-items: flex-start;
        & .grid-picker {
          margin: 0;
        }
      }
      .chip-area-layout {
        flex: 1;
        min-width: 180px;
      }
      .layout-picker {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--awc-e-s1);
        & button {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: var(--awc-e-s2) 2px;
          border: 1px solid var(--divider-color);
          border-radius: var(--awc-e-r-ctrl);
          background: none;
          color: var(--primary-text-color);
          font-size: var(--awc-e-f-meta);
          cursor: pointer;
          &.active {
            border-color: var(--primary-color);
            background: rgba(var(--rgb-primary-color, 0, 120, 212), 0.1);
          }
        }
        & svg {
          width: 44px;
          height: 24px;
          fill: currentColor;
          opacity: 0.7;
        }
      }
      .quick-add {
        display: flex;
        flex-wrap: wrap;
        gap: var(--awc-e-s1);
        align-items: center;
        margin-top: var(--awc-e-s2);
      }
      .quick-add-label {
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
        margin-right: 2px;
      }
      .quick-add-btn {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        border: 1px solid var(--divider-color);
        border-radius: 999px;
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
        font-size: var(--awc-e-f-meta);
        padding: 4px 10px 4px 6px;
        cursor: pointer;
        & ha-icon {
          --mdc-icon-size: 14px;
          color: var(--primary-color);
        }
        &:hover {
          border-color: var(--primary-color);
        }
      }
      .chip-tabs {
        /* All tabs stay in sight: on a narrow editor they wrap to a second
           line instead of scrolling behind the edge. */
        display: flex;
        flex-wrap: wrap;
        gap: 2px;
        border-bottom: 1px solid var(--divider-color);
        margin-bottom: var(--awc-e-s3);
      }
      .chip-tab {
        flex-shrink: 0;
        border: 0;
        border-bottom: 2px solid transparent;
        background: none;
        color: var(--secondary-text-color);
        font-size: var(--awc-e-f-label);
        padding: var(--awc-e-s2) var(--awc-e-s3);
        cursor: pointer;
        &.active {
          color: var(--primary-color);
          border-bottom-color: var(--primary-color);
        }
      }
      .card-row-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
        flex: 1;
      }
      .card-row-sub {
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tip-box {
        display: flex;
        align-items: center;
        gap: var(--awc-e-s2);
        margin-top: var(--awc-e-s3);
        font-size: var(--awc-e-f-meta);
        color: var(--secondary-text-color);
        & ha-icon {
          --mdc-icon-size: 16px;
          flex-shrink: 0;
        }
        & a {
          color: var(--primary-color);
        }
      }
      .card-picker-box {
        margin-top: var(--awc-e-s2);
        max-height: 520px;
        overflow: auto;
        border: 1px solid var(--divider-color);
        border-radius: var(--awc-e-r-box);
        padding: var(--awc-e-s2);
      }
    `}setConfig(e){e=Tt(e);let t={...e};this._normalizeConfigTypes(t);let a=!1;if(!t.weather_entity&&this.hass&&this.hass.states){let n=Object.keys(this.hass.states).find(s=>s.startsWith("weather."));n&&(t.weather_entity=n,a=!0)}!t.sun_entity&&this.hass&&this.hass.states&&this.hass.states["sun.sun"]&&(t.sun_entity="sun.sun",a=!0);let i=this._cleanConfig(t);this._layoutSwitch&&Ee(i)!==Ee(this._config)&&(this._layoutSwitch=null),this._config=i,t.card_color_mode==="light"?this._colorModeState="force_light":t.card_color_mode==="dark"?this._colorModeState="force_dark":t.theme_entity?this._colorModeState="entity":this._colorModeState="ha_theme",a&&Promise.resolve().then(()=>this._emit())}get _formData(){if(this._cachedFormData&&this._cachedFormConfig===this._config&&this._cachedFormColorMode===this._colorModeState)return this._cachedFormData;let e={...M,...this._layoutValues(),...this._config||{}};return e._color_mode=this._colorModeState||(e.card_color_mode==="light"?"force_light":e.card_color_mode==="dark"?"force_dark":e.theme_entity?"entity":"ha_theme"),this._cachedFormData=e,this._cachedFormConfig=this._config,this._cachedFormColorMode=this._colorModeState,e}_layoutValues(){let e=this._config||{};if(this._layoutValuesFor===e)return this._layoutValuesCache;let t=et(e);return this._layoutValuesFor=e,this._layoutValuesCache=t,t}_fromLayout(e){return!!e&&Object.prototype.hasOwnProperty.call(this._layoutValues(),e)&&!Object.prototype.hasOwnProperty.call(this._config||{},e)}_colorModeSchema(){let e=this._formData,t=e._color_mode==="entity";return[{name:"_color_mode",selector:{select:{mode:"dropdown",options:E.color_mode}}},...t?[{name:"theme_entity",selector:{entity:{}}}]:[]]}_renderToggleGroup(e){return l`<div class="toggle-group">
      ${e.map(t=>l`<label class="toggle-row">
            <span>${o(t.label)}</span>
            <ha-switch
              data-key=${t.key}
              .checked=${this._formData[t.key]===!0}
              @change=${this._onToggleGroupChange}
            ></ha-switch
          ></label> `)}
    </div>`}_onToggleGroupChange(e){let t=e.target&&e.target.dataset&&e.target.dataset.key;t&&this._updateField(t,e.target.checked===!0)}_ownChips(){let e=(this._config||{}).chips;return!Array.isArray(e)||e.length===0?[]:e.every(t=>t&&typeof t=="object")?e:e.map(t=>t&&typeof t=="object"?t:{})}_getChips(){let e=this._ownChips();return e.length?e:this._layoutChipList()}_layoutChipList(){let e=this._config||{};if(!e.card_layout)return[];let t=this.hass,a=t&&t.states||null,i=this._layoutChipKey;if(i&&i.cfg===e&&i.states===a&&i.fc===this._fcVersion)return this._layoutChipCache;let n=Qe(e).chips||[],s=p=>{if(p.forecast){let w=this._editorForecast(p.entity,p.forecast==="hourly"?"hourly":"daily");if(!w)return null;let x=w[Math.max(0,parseInt(p.forecast_offset,10)||0)],S=x?x[p.attribute]:void 0;return S===null?void 0:S}let g=a&&a[p.entity],m=g&&g.attributes?g.attributes[p.attribute]:void 0;return m===null?void 0:m},c=t&&(t.locale&&t.locale.language||t.language)||"en",d=$e(Xe(t)),h=Ft(n,s).map(p=>{if(!p._layoutLabel)return Ze(p,"");let g=a&&a[p.entity],m=g&&t&&typeof t.formatEntityAttributeName=="function"?t.formatEntityAttributeName(g,p.attribute):"";return Ze(p,Wt(m,p.attribute,p._layoutLabel,c,d))});return this._layoutChipKey={cfg:e,states:a,fc:this._fcVersion},this._layoutChipCache=h,h}_editorForecast(e,t){let a=this._fcLists=this._fcLists||{},i=`${e}|${t}`;if(i in a)return a[i];a[i]=null;let n=this.hass&&this.hass.connection;if(!e||!n||typeof n.subscribeMessage!="function")return null;let s=null,c=!1,d=()=>{c=!0,typeof s=="function"&&s()};return Promise.resolve(n.subscribeMessage(h=>{c||(a[i]=Array.isArray(h&&h.forecast)?h.forecast:[],this._fcVersion=(this._fcVersion||0)+1,d(),this.requestUpdate())},{type:"weather/subscribe_forecast",forecast_type:t,entity_id:e})).then(h=>{s=h,c&&typeof h=="function"&&h()},()=>{}),null}_getCustomCards(){let e=this._config&&this._config.custom_cards;return Array.isArray(e)?[...e]:[]}_getImageConditions(){let e=this._config&&this._config.image_conditions;return Array.isArray(e)?e.map(t=>t&&typeof t=="object"?{...t}:{}):[]}_imageRuleStates(e){let t=e.state;return t==null||t===""?[]:(Array.isArray(t)?t:[t]).map(a=>String(a))}_imageRuleStateOptions(e){let t=String(e.entity||""),a=this.hass&&this.hass.states&&this.hass.states[t],i=t.split(".")[0],n={weather:["sunny","clear-night","partlycloudy","cloudy","fog","rainy","pouring","lightning","lightning-rainy","snowy","snowy-rainy","hail","windy","windy-variant","exceptional"],binary_sensor:["on","off"],input_boolean:["on","off"],switch:["on","off"],light:["on","off"],fan:["on","off"],cover:["open","closed","opening","closing"],lock:["locked","unlocked"],person:["home","not_home"],device_tracker:["home","not_home"],sun:["above_horizon","below_horizon"]},s=e.attribute?[]:[...n[i]||[]];!e.attribute&&a&&Array.isArray(a.attributes&&a.attributes.options)&&(s=[...a.attributes.options]);let c=a?e.attribute?a.attributes&&a.attributes[e.attribute]:a.state:void 0;c!=null&&!["unavailable","unknown"].includes(String(c))&&s.push(String(c));for(let h of this._imageRuleStates(e))s.push(h);let d=h=>{if(e.attribute||!a||!this.hass.formatEntityState)return h;try{return this.hass.formatEntityState(a,h)||h}catch{return h}};return[...new Set(s)].map(h=>({value:h,label:d(h)}))}_imageRuleSchema(e){return[{name:"entity",selector:{entity:{}}},...e.entity?[{name:"attribute",selector:{attribute:{}},context:{filter_entity:"entity"}},{name:"state",selector:{select:{multiple:!0,custom_value:!0,mode:"dropdown",options:this._imageRuleStateOptions(e)}}}]:[]]}static _imageRuleImageSchema=[{type:"grid",name:"",schema:[{name:"image_day",selector:{text:{}}},{name:"image_night",selector:{text:{}}}]}];_imageRuleLabel=e=>e&&e.name?o({entity:"Entity",attribute:"Attribute (optional)",state:"States",image_day:"Day image",image_night:"Night image"}[e.name]||e.name):"";_imageRuleHelper=e=>e&&e.name==="state"?o("Leave empty to show the image while the entity is on, open, home, unlocked or active."):e&&e.name==="attribute"?o("Compares this attribute instead of the state."):void 0;_renderImageConditions(){let e=this._getImageConditions();return l`${e.length===0?l`<div class="cards-empty">${o("No images by state yet.")}</div>`:""}
      ${e.map((t,a)=>this._renderImageRuleRow(t,a,e.length))}
      <button type="button" class="add-card-btn" @click=${this._addImageRule}>
        <ha-icon icon="mdi:plus"></ha-icon>
        <span>${o("Add image")}</span>
      </button>`}_renderImageRuleRow(e,t,a){let i=e.entity&&this.hass&&this.hass.states[e.entity],n=i&&i.attributes&&i.attributes.friendly_name||e.entity||o("New image"),s=this._imageRuleStates(e),c=this._imageRuleStateOptions(e),d=s.map(S=>(c.find(_=>_.value===S)||{label:S}).label),h=e.entity?(e.attribute?e.attribute+": ":"")+(d.length?d.join(", "):o("on, open, home or active")):o("Pick an entity"),p=e.image_day||e.image_night,g=l`<span
      class="rule-thumb ${p?"has":""}"
      style=${p?`background-image:url("${Ae(p)}")`:""}
    ></span>`,m={...e,state:s},w=S=>l`<div class="image-thumb-pic ${e[S]?"has":""}"
        style=${e[S]?`background-image:url("${Ae(e[S])}")`:""}
      >${e[S]?"":o("No image")}</div>`,x=l`<ha-form
        .hass=${this.hass}
        .data=${m}
        .schema=${this._imageRuleSchema(e)}
        .computeLabel=${this._imageRuleLabel}
        .computeHelper=${this._imageRuleHelper}
        @value-changed=${S=>this._onImageRuleChanged(t,S)}
      ></ha-form>
      <div class="image-thumbs rule-images">${w("image_day")} ${w("image_night")}</div>
      <ha-form
        .hass=${this.hass}
        .data=${m}
        .schema=${this.constructor._imageRuleImageSchema}
        .computeLabel=${this._imageRuleLabel}
        @value-changed=${S=>this._onImageRuleChanged(t,S)}
      ></ha-form>`;return this._renderListRow({idx:t,total:a,expanded:this._expandedImageRule===t,title:n,subtitle:h,badge:g,body:x,onToggle:()=>this._expandedImageRule=this._expandedImageRule===t?null:t,onMoveUp:()=>this._moveImageRule(t,-1),onMoveDown:()=>this._moveImageRule(t,1),onRemove:()=>this._removeImageRule(t)})}_onImageRuleChanged(e,t){t.stopPropagation();let a=this._getImageConditions(),i=a[e]||{},n={...i,state:this._imageRuleStates(i),...t.detail&&t.detail.value||{}},s={},c=p=>typeof p=="string"?p.trim():"";c(n.entity)&&(s.entity=c(n.entity));let d=s.entity===i.entity;d&&c(n.attribute)&&(s.attribute=c(n.attribute));let h=d?[].concat(n.state??[]).map(p=>String(p).trim()).filter(Boolean):[];h.length===1?s.state=h[0]:h.length>1&&(s.state=[...new Set(h)]);for(let p of["image_day","image_night"])c(n[p])&&(s[p]=c(n[p]));a[e]=s,this._updateField("image_conditions",a)}_addImageRule(){let e=this._getImageConditions();e.push({}),this._expandedImageRule=e.length-1,this._updateField("image_conditions",e)}_moveImageRule(e,t){let a=this._getImageConditions(),i=e+t;i<0||i>=a.length||([a[e],a[i]]=[a[i],a[e]],this._expandedImageRule===e?this._expandedImageRule=i:this._expandedImageRule===i&&(this._expandedImageRule=e),this._updateField("image_conditions",a))}_removeImageRule(e){let t=this._getImageConditions();t.splice(e,1),this._expandedImageRule=null,this._updateField("image_conditions",t.length?t:void 0)}_imageStatusSchema(){let e=this._formData,t=!!e.status_entity;return[{name:"status_entity",selector:{entity:{}}},...t?[{type:"grid",name:"",schema:[{name:"status_day",selector:{text:{}}},{name:"status_night",selector:{text:{}}}]}]:[]]}_computeLabel=e=>!e||!e.name?"":o(b[e.name]||e.name);_computeHelper=e=>{if(!e||!e.name)return;let t=A[e.name]?o(A[e.name]):void 0;if(!this._fromLayout(e.name))return t;let a=o("From the layout. Pick a value to set your own.");return t?`${a} ${t}`:a};_isValidCardHeight(e){if(e==null)return!0;let t=String(e).trim();return!t||t.toLowerCase()==="auto"||/^-?\d+(?:\.\d+)?$/.test(t)?!0:/^-?\d+(?:\.\d+)?(px|em|rem|%|vh|vw|vmin|vmax|svh|lvh|dvh|ch|ex|cm|mm|in|pt|pc)$/i.test(t)}_normalizeCardHeight(e){if(e==null)return e;let t=String(e).trim();if(!t)return"";if(t.toLowerCase()==="auto")return"auto";if(/^-?\d+(?:\.\d+)?$/.test(t)){let a=Number(t);return Number.isFinite(a)?a:""}return/^-?\d+(?:\.\d+)?(px|em|rem|%|vh|vw|vmin|vmax|svh|lvh|dvh|ch|ex|cm|mm|in|pt|pc)$/i.test(t)?t:this._config&&this._config.card_height?this._config.card_height:""}_normalizeCssSizeValue(e){if(e==null)return e;if(typeof e=="number"&&Number.isFinite(e))return`${e}px`;let t=String(e).trim();if(!t)return"";let a=t.match(/^-?\d+(?:\.\d+)?/);return a?`${a[0]}px`:""}_coerceNumberLike(e){if(typeof e!="string")return e;let t=e.trim();if(!/^-?\d+(?:\.\d+)?$/.test(t))return e;let a=Number(t);return Number.isFinite(a)?a:e}_coerceBooleanLike(e){if(typeof e=="boolean"||typeof e!="string")return e;let t=e.trim().toLowerCase();return t==="true"?!0:t==="false"?!1:e}_normalizeChipTypes(e){if(!e||typeof e!="object"||Array.isArray(e))return e;let t={...e};for(let a of _i)a in t&&(t[a]=this._coerceNumberLike(t[a]));for(let a of yi)a in t&&(t[a]=this._normalizeCssSizeValue(t[a]));for(let a of bi)a in t&&(t[a]=this._coerceBooleanLike(t[a]));for(let a of["ring_thresholds","bar_thresholds"])Array.isArray(t[a])&&(t[a]=t[a].map(i=>{if(!i||typeof i!="object"||Array.isArray(i))return i;let n={...i};return"value"in n&&(n.value=this._coerceNumberLike(n.value)),n}));return t}_normalizeConfigTypes(e){if(!e||typeof e!="object")return e;for(let t of mi)t in e&&(e[t]=this._coerceNumberLike(e[t]));for(let t of fi)t in e&&(e[t]=this._coerceBooleanLike(e[t]));return"card_height"in e&&(e.card_height=this._normalizeCardHeight(e.card_height)),Array.isArray(e.chips)&&(e.chips=e.chips.map(t=>this._normalizeChipTypes(t))),e}_valueChanged(e){if(e.stopPropagation(),!this._config)return;let t=this._config,a={...e.detail&&e.detail.value||{}},i=[];if(Object.prototype.hasOwnProperty.call(a,"card_height")&&(this._cardHeightError=this._isValidCardHeight(a.card_height)?"":o("Invalid height. Use auto, 160, 160px, 40vh, or 80%."),a.card_height=this._normalizeCardHeight(a.card_height)),a._color_mode!==void 0)switch(this._colorModeState=a._color_mode,a._color_mode){case"ha_theme":i.push("theme_entity","card_color_mode");break;case"entity":i.push("card_color_mode"),a.theme_entity||(a.theme_entity=a.sun_entity||(this.hass&&this.hass.states&&this.hass.states["sun.sun"]?"sun.sun":""));break;case"force_light":i.push("theme_entity"),a.card_color_mode="light";break;case"force_dark":i.push("theme_entity"),a.card_color_mode="dark";break}delete a._color_mode;let n=this._layoutValues();for(let[s,c]of Object.entries(n))!Object.prototype.hasOwnProperty.call(t,s)&&a[s]===c&&delete a[s];a.status_entity&&!t.status_entity&&(!a.status_day&&a.image_day&&(a.status_day=a.image_day),!a.status_night&&a.image_night&&(a.status_night=a.image_night)),a.card_square===!0&&t.card_square!==!0&&i.push("card_height"),this._patch(a,{replace:!0,strip:i})}_patch(e,t){let a=t||{},n={...a.replace?{}:{...this._config||{}},...e};if(Array.isArray(a.strip))for(let s of a.strip)delete n[s];a.layoutStep||(this._layoutSwitch=null),this._config=this._cleanConfig(n),this._emit()}_computeInactiveKeys(e){let t=new Set;(e.card_color_mode==="light"||e.card_color_mode==="dark")&&t.add("theme_entity");let a=e.chip_area_layout||"wrap";if(a!=="grid"&&t.add("chip_area_columns"),(!e.forecast_curve||e.forecast_curve==="off")&&t.add("forecast_curve_height"),a!=="horizontal-scroll"&&a!=="vertical-scroll"&&t.add("chip_area_scroll_count"),a==="horizontal-scroll"||a==="vertical-scroll"||(t.add("chip_area_height"),t.add("chip_area_full_width")),e.chip_area_grouped||t.add("chip_area_separator"),(!e.wind_compass||e.wind_compass==="off")&&(t.add("wind_compass_position"),t.add("wind_compass_cardinal"),t.add("wind_compass_degrees"),t.add("wind_compass_speed")),(!e.wind_compass||e.wind_compass==="off"||e.wind_compass==="pill")&&t.add("wind_compass_background"),e.wind_style!=="leaves"&&t.add("leaf_density"),!e.seasonal||e.seasonal==="off")for(let n of["seasonal_lights_style","seasonal_lights","seasonal_flyovers","seasonal_star","seasonal_fireworks","seasonal_meteors"])t.add(n);return(!e.card_layout||!Array.isArray(e.chips)||e.chips.length===0)&&t.add("layout_chips"),t}_cleanConfig(e){let t={...e};this._normalizeConfigTypes(t);for(let s of Object.keys(t)){let c=t[s];if(c===""||c===null||c===void 0){delete t[s];continue}if(Array.isArray(c)&&c.length===0){delete t[s];continue}typeof c=="object"&&!Array.isArray(c)&&Object.keys(c).length===0&&delete t[s]}let a=et(t);for(let[s,c]of Object.entries(M)){let d=Object.prototype.hasOwnProperty.call(a,s)&&a[s]!==c;t[s]===c&&!d&&delete t[s]}let i=this._computeInactiveKeys({...a,...t});for(let s of i)delete t[s];delete t._color_mode;let n={};for(let s of gi)s!=="custom_cards"&&s in t&&(n[s]=t[s]);for(let s of Object.keys(t))s!=="custom_cards"&&(s in n||(n[s]=t[s]));return"custom_cards"in t&&(n.custom_cards=t.custom_cards),n}_emit(){let e={...this._config||{}};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_renderForm(e){return!e||e.length===0?"":l`<ha-form
      .hass=${this.hass}
      .data=${this._formData}
      .schema=${e}
      .computeLabel=${this._computeLabel}
      .computeHelper=${this._computeHelper}
      @value-changed=${this._valueChanged}
    ></ha-form>`}_renderClearableText(e){let t=(this._formData||{})[e];return l`<div class="clearable-field">
      ${this._renderForm([{name:e,selector:{text:{}}}])}
      ${t?l`<button
            type="button"
            class="clear-btn"
            title=${o("Clear")}
            data-field=${e}
            @click=${this._onClearFieldClick}
          >
            <ha-icon icon="mdi:close"></ha-icon>
          </button>`:""}
    </div>`}_onClearFieldClick(e){let t=this._ds(e,"field");t&&this._updateField(t,"")}_ds(e,t){return e.currentTarget&&e.currentTarget.dataset?e.currentTarget.dataset[t]:""}_renderDisclosure(e,t){let a=e==="Advanced options";return l`<details class="disclosure" @toggle=${this._onDisclosureToggle}>
      <summary>
        <ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>
        ${a?l`<ha-icon icon="mdi:cog-outline"></ha-icon>`:""}
        <span>${o(e)}</span>
      </summary>
      <div class="disclosure-body">${t}</div>
    </details>`}_onDisclosureToggle(e){let t=e.currentTarget;if(!t.open)return;let a=t.parentElement;a&&a.querySelectorAll(":scope > details.disclosure[open]").forEach(i=>{i!==t&&(i.open=!1)})}_renderPositionGrid(e,t){let a=Qt[e],{valueMap:i,reverseMap:n,cellsFlat:s,disabledSet:c}=a,d=this._formData[e]||"",h=n[d]||d,p=A[e]?o(A[e]):"",g=o(b[e]||e);return l`<div class="grid-picker">
      <div class="grid-picker-label">${g}</div>
      <div class="grid-3x3" role="radiogroup" aria-label=${g}>
        ${s.map(m=>{if(m===null)return l`<div class="grid-cell empty"></div>`;let w=c.has(m),x=i[m]||m;return l`<button
            type="button"
            role="radio"
            class="grid-cell ${h===m?"active":""} ${w?"disabled":""}"
            ?disabled=${w}
            data-field=${e}
            data-value=${x}
            title=${w?o("{value} (not supported here)",{value:m}):m}
            aria-label=${m}
            @click=${this._onPositionGridSelect}
          ></button>`})}
      </div>
      ${t.extras?l`<div class="grid-extras">
            ${t.extras.map(m=>l`<button
                  type="button"
                  class="grid-extra ${h===m.value?"active":""}"
                  aria-pressed=${h===m.value?"true":"false"}
                  data-field=${e}
                  data-value=${m.value}
                  @click=${this._onPositionGridSelect}
                >
                  ${o(m.label)}
                </button>`)}
          </div>`:""}
      ${p?l`<div class="grid-helper">${p}</div>`:""}
    </div>`}_onPositionGridSelect(e){let t=e.currentTarget;if(!t||t.disabled)return;let a=t.dataset&&t.dataset.field,i=t.dataset&&t.dataset.value;!a||i===void 0||this._setField(a,i)}_setField(e,t){if((this._config||{})[e]===t){this._patch({},{strip:[e]});return}this._patch({[e]:t})}_updateField(e,t){if(e==="card_height"&&(this._cardHeightError=this._isValidCardHeight(t)?"":o("Invalid height. Use auto, 160, 160px, 40vh, or 80%."),t=this._normalizeCardHeight(t)),t==null||t===""){this._patch({},{strip:[e]});return}this._patch({[e]:t})}_setCardStyle(e){if(e==="standalone"){this._patch({card_style:e},{strip:["card_full_width","card_mask_vertical","card_mask_horizontal"]});return}this._patch({card_style:e})}_onPanelToggle(e,t){t?this._openPanel=e:this._openPanel===e&&(this._openPanel=null)}_onPanelExpandedChanged(e){let t=this._ds(e,"panel");t&&this._onPanelToggle(t,!!(e.detail&&e.detail.expanded))}_onTrimmedFieldChange(e){let t=this._ds(e,"field");t&&this._updateField(t,(e.target.value||"").trim())}_onRawFieldChange(e){let t=this._ds(e,"field");t&&this._updateField(t,e.target.value||"")}_onOffsetPartChange(e){let t=this._ds(e,"offsetIndex"),a=Number(t);Number.isInteger(a)&&this._setOffsetPart(a,e.target.value)}_onSegmentedFieldSelect(e){let t=this._ds(e,"field");if(!t)return;let a=this._ds(e,"value"),i=this._ds(e,"valueType")||"string";if(i==="number"){let n=Number(a);if(!Number.isFinite(n))return;this._updateField(t,n);return}if(i==="boolean"){this._updateField(t,a==="true");return}if(t==="card_layout"){this._pickLayout(i==="empty"?"":a);return}if(i==="empty"){this._updateField(t,"");return}this._updateField(t,a)}_pickLayout(e){let t=this._config||{},a=String(e||"").trim().toLowerCase();if(a===String(t.card_layout||"").trim().toLowerCase())return;let i=this._layoutSwitch,n=i?i.before:H(t),s=ve(a,n.weather_entity||"",n.sun_entity||"sun.sun"),c=s?[...new Set([...Object.keys(s),...Ot])].filter(h=>h!=="chips"&&Object.prototype.hasOwnProperty.call(n,h)):[],d=H(n);for(let h of c)delete d[h];a?d.card_layout=a:delete d.card_layout,this._layoutSwitch={layout:a,before:n,reset:c.length,ask:a&&Array.isArray(n.chips)&&n.chips.length?"keep":null,chips:null},this._patch(d,{replace:!0,layoutStep:!0}),this._layoutSwitch&&(this._layoutSwitch.afterPick=H(this._config))}_undoLayoutSwitch(){let e=this._layoutSwitch;e&&(this._layoutSwitch=null,this._patch(H(e.before),{replace:!0}))}_ownContentPatch(e){let t=et(this._config||{}),a=Object.keys(t).filter(n=>n.startsWith("wind_compass")),i={};for(let n of a)i[n]=Object.prototype.hasOwnProperty.call(e.before,n)?e.before[n]:M[n];return i}_dropOwnChips(){let e=this._layoutSwitch;if(!e)return;this._layoutSwitch={...e,ask:null,chips:"layout"};let t=H(e.afterPick||this._config);delete t.chips,delete t.layout_chips,this._patch(t,{replace:!0,layoutStep:!0})}_keepOwnChips(){let e=this._layoutSwitch;if(!e)return;this._layoutSwitch={...e,ask:"arrange",chips:"kept"};let t=this._ownContentPatch(e);this._patch({...t},{strip:["layout_chips"],layoutStep:!0})}_keepChipPositions(){let e=this._layoutSwitch;e&&(this._layoutSwitch={...e,ask:null,chips:"kept"})}_arrangeOwnChips(){let e=this._layoutSwitch;if(!e)return;this._layoutSwitch={...e,ask:null,chips:"arranged"};let t=Lt(this._ownChips(),[]);this._patch(t.length?{chips:t}:{},{strip:t.length?["layout_chips"]:["chips","layout_chips"],layoutStep:!0})}_askAboutChips(){let e=this._config||{},t=String(e.card_layout||"");if(!t)return;let a=this._layoutSwitch;if(!a){this._layoutSwitch={layout:t,before:H(e),afterPick:H(e),reset:0,ask:"keep",chips:null};return}let i=H(a.afterPick||a.before),n=Array.isArray(i.chips)&&i.chips.length>0;this._layoutSwitch={...a,ask:n?"keep":null,chips:null},this._patch(i,{replace:!0,layoutStep:!0})}_onChipAreaBackgroundModeSelect(e){let t=this._ds(e,"bgMode");if(t){if(t==="off"){this._updateField("chip_area_background",!1);return}this._updateField("chip_area_background",!0),this._updateField("card_background_style",t)}}_renderCardStyleSegmented(){let e=this._formData,t=e.card_square===!0,a=e.card_style||"standalone",i=[{value:"immersive",label:"Immersive"},{value:"standalone",label:"Standalone"}];return l`<div class="grid-picker">
      <div class="segmented" role="radiogroup" aria-label=${o(b.card_style)}>
        ${i.map(n=>l`<button
              type="button"
              role="radio"
              data-value=${n.value}
              class=${a===n.value?"active":""}
              @click=${this._onCardStyleSelect}
            >
              ${o(n.label)}
            </button>`)}
      </div>
      <div class="composite-helper">
        ${o(a==="immersive"?"The card uses no background at all.":"Background color based on the weather.")}
      </div>
      <div class="compact-fields">
        ${t?"":this._renderCompactField("card_height","e.g. 220 or auto")}
        ${this._renderCompactField("card_padding","e.g. 16px")}
      </div>
      ${a==="standalone"?l`<div class="toggle-group">${this._renderSwitch("effect_text_scrim",!0)}</div>`:""}
    </div>`}_onCardStyleSelect(e){let t=this._ds(e,"value");t&&this._setCardStyle(t)}_renderCelestialOffsetPicker(){return l`<div class="composite">
      <div class="composite-label">${o("Offset from edge")}</div>
      ${this._renderOffsetXYRow("celestial_x","celestial_y",(e,t)=>l`<input
            type="text"
            class="composite-number"
            placeholder="0"
            style="flex:1;min-width:0"
            data-field=${e}
            .value=${String(t||"")}
            @change=${this._onTrimmedFieldChange}
          />`)}
    </div>`}_renderOffsetXYRow(e,t,a){let i=this._formData;return l`<div class="composite-row" style="flex-wrap:nowrap">
      <span class="composite-unit">X</span>
      ${a(e,i[e])}
      <span class="composite-unit">Y</span>
      ${a(t,i[t])}
    </div>`}_parseOffset(e){if(!e||typeof e!="string")return[0,0,0,0];let t=e.trim().split(/\s+/).map(a=>parseInt(a,10)||0);switch(t.length){case 0:return[0,0,0,0];case 1:return[t[0],t[0],t[0],t[0]];case 2:return[t[0],t[1],t[0],t[1]];case 3:return[t[0],t[1],t[2],t[1]];default:return[t[0],t[1],t[2],t[3]]}}_serializeOffset(e){return e.every(t=>t===0)?"":e.map(t=>`${t}px`).join(" ")}_setOffsetPart(e,t){let a=this._parseOffset(this._formData.card_offset);a[e]=parseInt(t,10)||0,this._updateField("card_offset",this._serializeOffset(a))}_renderImageOffsetPicker(){let e=this._formData;return!e.image_day&&!e.image_night?"":l`<div class="composite">
      <div class="composite-label">${o("Image Offset")}</div>
      ${this._renderOffsetXYRow("image_x","image_y",(t,a)=>l`<input
            type="text"
            class="composite-number"
            placeholder="0"
            style="flex:1;min-width:0"
            data-field=${t}
            .value=${String(a||"")}
            @change=${this._onTrimmedFieldChange}
          />`)}
      <div class="composite-helper">
        ${o("Fine-tune image position. Pixels or CSS values, e.g. -20 or 10%.")}
      </div>
    </div>`}_renderOffsetPicker(){let e=this._parseOffset(this._formData.card_offset),t=["Top","Right","Bottom","Left"].map(a=>o(a));return l`<div class="composite">
      <div class="composite-label">${o(b.card_offset)}</div>
      <div class="composite-grid-4">
        ${t.map((a,i)=>l`<label>
              <span>${a}</span>
              <input
                type="number"
                step="1"
                data-offset-index=${String(i)}
                .value=${String(e[i])}
                @change=${this._onOffsetPartChange}
            /></label>`)}
      </div>
      ${A.card_offset?l`<div class="composite-helper">${A.card_offset}</div>`:""}
    </div>`}_renderCustomCardsEditor(){let e=this._getCustomCards();this._openPanel==="cards"&&this._cardEditorsReady===void 0&&this._loadCardEditors();let t=this._cardPickerOpen&&this._cardEditorsReady?l`<div class="card-picker-box">
            <hui-card-picker
              .hass=${this.hass}
              .lovelace=${this._lovelace()}
              @config-changed=${this._onCardPicked}
            ></hui-card-picker>
          </div>`:"";return l`${e.length===0?l`<div class="cards-empty">${o("No cards yet.")}</div>`:e.map((a,i)=>this._renderCardRow(a,i,e.length))}
      <button type="button" class="add-card-btn" @click=${this._addBlankCard}>
        <ha-icon icon=${this._cardPickerOpen?"mdi:close":"mdi:plus"}></ha-icon>
        <span>${this._cardPickerOpen?o("Cancel"):o("Add card")}</span>
      </button>
      ${t}`}async _loadCardEditors(){return this._cardEditorsLoading?this._cardEditorsLoading:(this._cardEditorsLoading=(async()=>{try{if(!customElements.get("hui-card-element-editor")){let e=typeof window.loadCardHelpers=="function"?await window.loadCardHelpers():null,t=e&&await e.createCardElement({type:"vertical-stack",cards:[]}),a=t&&t.constructor;a&&typeof a.getConfigElement=="function"&&await a.getConfigElement()}return!!customElements.get("hui-card-element-editor")&&!!customElements.get("hui-card-picker")}catch{return!1}})(),this._cardEditorsReady=await this._cardEditorsLoading,this.requestUpdate(),this._cardEditorsReady)}_lovelace(){if(this.lovelace)return this.lovelace;if(this._foundLovelace)return this._foundLovelace;let e=(i,n)=>{if(!i||n>12)return null;for(let s of i.querySelectorAll("*")){if(s.localName==="hui-root")return s;if(s.shadowRoot){let c=e(s.shadowRoot,n+1);if(c)return c}}return null},t=typeof document<"u"?e(document,0):null,a=t&&t.lovelace&&t.lovelace.config;return a?(this._foundLovelace=a,a):{views:[]}}_onCardPicked(e){e.stopPropagation();let t=e.detail&&e.detail.config;if(!t||typeof t!="object")return;let a=[...this._getCustomCards(),t];this._cardPickerOpen=!1,this._expandedCard=a.length-1,this._updateField("custom_cards",a)}_renderListRow({idx:e,total:t,expanded:a,title:i,subtitle:n,badge:s,onToggle:c,onMoveUp:d,onMoveDown:h,onRemove:p,onDuplicate:g,body:m}){return l`<div class="card-row ${a?"expanded":""}">
      <div class="card-row-head" @click=${c}>
        <ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>
        ${s||""}
        <span class="card-row-text"
          ><span class="card-row-title">${i}</span>${n?l`<span class="card-row-sub">${n}</span>`:""}</span
        >
        <div class="card-row-actions" @click=${this._onStopPropagation}>
          <button
            type="button"
            title=${o("Move up")}
            ?disabled=${e===0}
            @click=${d}
          >
            <ha-icon icon="mdi:arrow-up"></ha-icon>
          </button>
          <button
            type="button"
            title=${o("Move down")}
            ?disabled=${e===t-1}
            @click=${h}
          >
            <ha-icon icon="mdi:arrow-down"></ha-icon>
          </button>
          ${g?l`<button
                type="button"
                title=${o("Duplicate")}
                @click=${g}
              >
                <ha-icon icon="mdi:content-copy"></ha-icon>
              </button>`:""}
          <button type="button" title=${o("Delete")} @click=${p}>
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
      </div>
      ${a?l`<div class="card-row-body">${m}</div>`:""}
    </div>`}_onStopPropagation(e){e.stopPropagation()}_onCustomCardSizeChange(e){let t=Number(this._ds(e,"cardIdx")||NaN),a=this._ds(e,"cardKey");if(this._badIdx(t)||!a)return;let i=this._getCustomCards(),s={...i[t]&&typeof i[t]=="object"?i[t]:{}},c=(e.target.value||"").trim();c?s[a]=c:delete s[a],this._updateCardAt(t,s)}_onCustomCardFormValueChanged(e){e.stopPropagation();let t=Number(this._ds(e,"cardIdx")||NaN);this._badIdx(t)||this._updateCardAt(t,e.detail&&e.detail.value&&e.detail.value._card||{})}_innerCard(e){let t=this._innerCardCache||(this._innerCardCache=new WeakMap);if(t.has(e))return t.get(e);let a={...e};return delete a.custom_width,delete a.custom_height,t.set(e,a),a}_onCustomCardEditorChanged(e){e.stopPropagation();let t=Number(this._ds(e,"cardIdx")||NaN),a=e.detail&&e.detail.config;if(this._badIdx(t)||!a||typeof a!="object")return;let i=this._getCustomCards()[t]||{},n={...a};i.custom_width&&(n.custom_width=i.custom_width),i.custom_height&&(n.custom_height=i.custom_height),this._updateCardAt(t,n)}_renderCardRow(e,t,a){let i=this._expandedCard===t,n=e&&e.type?String(e.type).replace(/^custom:/,""):"card",s=l`<div class="card-size-row">
        <div class="offset-field">
          <span class="offset-field-label">${o("Width")}</span>
          <input
            type="text"
            placeholder=${o("e.g. 140px or 60%")}
            data-card-idx=${String(t)}
            data-card-key="custom_width"
            .value=${e.custom_width||""}
            @change=${this._onCustomCardSizeChange}
          />
        </div>
        <div class="offset-field">
          <span class="offset-field-label">${o("Height")}</span>
          <input
            type="text"
            placeholder=${o("e.g. 110px")}
            data-card-idx=${String(t)}
            data-card-key="custom_height"
            .value=${e.custom_height||""}
            @change=${this._onCustomCardSizeChange}
          />
        </div>
      </div>
      ${this._cardEditorsReady?l`<hui-card-element-editor
            .hass=${this.hass}
            .lovelace=${this._lovelace()}
            .value=${this._innerCard(e)}
            data-card-idx=${String(t)}
            @config-changed=${this._onCustomCardEditorChanged}
          ></hui-card-element-editor>`:l`<ha-form
            .hass=${this.hass}
            .data=${{_card:e}}
            .schema=${[{name:"_card",selector:{object:{}}}]}
            data-card-idx=${String(t)}
            .computeLabel=${()=>""}
            @value-changed=${this._onCustomCardFormValueChanged}
          ></ha-form>`}`;return this._renderListRow({idx:t,total:a,expanded:i,title:n,body:s,onToggle:()=>this._toggleCardExpanded(t),onMoveUp:()=>this._moveCard(t,-1),onMoveDown:()=>this._moveCard(t,1),onRemove:()=>this._removeCard(t)})}_toggleCardExpanded(e){this._expandedCard=this._expandedCard===e?null:e}_moveCard(e,t){let a=this._getCustomCards(),i=e+t;i<0||i>=a.length||([a[e],a[i]]=[a[i],a[e]],this._expandedCard===e?this._expandedCard=i:this._expandedCard===i&&(this._expandedCard=e),this._updateField("custom_cards",a))}_removeCard(e){let t=this._getCustomCards();t.splice(e,1),this._expandedCard===e?this._expandedCard=null:typeof this._expandedCard=="number"&&this._expandedCard>e&&(this._expandedCard=this._expandedCard-1),this._updateField("custom_cards",t)}_updateCardAt(e,t){let a=this._getCustomCards();a[e]=t,this._updateField("custom_cards",a)}_addBlankCard=()=>{if(this._cardEditorsReady){this._cardPickerOpen=!this._cardPickerOpen,this._foundLovelace=null,this.requestUpdate();return}let e=[...this._getCustomCards(),{type:"entity",entity:"",custom_width:"100%"}];this._expandedCard=e.length-1,this._updateField("custom_cards",e)};_chipTitle(e){let t=(e&&e.name||"").toString().trim(),a=(e&&e.entity||"").toString().trim(),i=(e&&e.attribute||"").toString().trim();if(!a)return t?`${t} \u2014 ${o("(no entity)")}`:o("(choose an entity)");let n=this.hass&&this.hass.states&&this.hass.states[a],c=n&&n.attributes&&n.attributes.friendly_name||a;if(e.forecast){let h=e.forecast==="hourly"?o("Hourly"):o("Daily"),p=parseInt(e.forecast_offset,10)||0,g=e.forecast==="hourly"?p===0?o("now"):`+${p}h`:p===0?o("today"):p===1?o("tomorrow"):`+${p}d`,w=`${c} \xB7 ${h} ${g} [${i||"condition"}]`;return t?`${t} \u2014 ${w}`:w}let d=i?`${c} [${i}]`:c;return t?`${t} \u2014 ${d}`:d}_chipValuePreview(e){if(!e||!e.entity)return"";if(e.forecast)return o("Forecast");let t=this.hass&&this.hass.states&&this.hass.states[e.entity];if(!t)return o("Entity not found");if(e.attribute){let i=t.attributes?t.attributes[e.attribute]:void 0;return i==null||typeof i=="object"?"":String(i)}let a=t.attributes&&t.attributes.unit_of_measurement||"";return a?`${t.state} ${a}`:String(t.state)}_cleanChip(e){let t={...e};t.entity||(delete t.attribute,delete t.forecast,delete t.forecast_offset),t.forecast||(delete t.forecast_offset,delete t.forecast_precision),t.forecast_offset===0&&delete t.forecast_offset,(Number(t.area)!==2||String(t.position||"").toLowerCase()==="custom")&&delete t.area;let a=!!t.attribute||!t.entity||!!(this.hass&&this.hass.states&&this.hass.states[t.entity]);(t.bearing_format==="degrees"||a&&!Se(t,this.hass))&&delete t.bearing_format,a&&!Se(t,this.hass)&&(delete t.bearing_icon,delete t.bearing_speed),t.attribute!=="wind_bearing"&&delete t.bearing_speed,!t.sub_value_entity&&!t.sub_value_attribute&&(delete t.sub_value_format,delete t.sub_value_position,delete t.sub_value_size,delete t.sub_value_weight,delete t.hide_sub_value),t.type!=="ring"&&t.type!=="bar"&&(delete t.gauge_entity,delete t.gauge_attribute),t.type!=="ring"&&(delete t.ring_min,delete t.ring_max,delete t.ring_color,delete t.ring_width,delete t.ring_gap,delete t.ring_thresholds,delete t.ring_threshold_mode),t.type!=="bar"&&(delete t.bar_min,delete t.bar_max,delete t.bar_color,delete t.bar_height,delete t.bar_gap,delete t.bar_thresholds,delete t.bar_threshold_mode);for(let i of Object.keys(t)){let n=t[i];if(i==="unit_format"||i==="ring_min"||i==="bar_min"){n==null&&delete t[i];continue}i==="background"&&n===!1||i==="icon_background"&&n===!1||(n===""||n===null||n===void 0||n===!1)&&delete t[i]}return t}_updateChipAt(e,t){let a=this._getChips().map((i,n)=>n===e?this._cleanChip(t):i);this._commitChips(a)}_addChip=()=>{let t=[...this._getChips(),{}];this._expandedChip=t.length-1,this._commitChips(t)};_moveChip(e,t){let a=[...this._getChips()],i=e+t;i<0||i>=a.length||([a[e],a[i]]=[a[i],a[e]],this._expandedChip===e?this._expandedChip=i:this._expandedChip===i&&(this._expandedChip=e),this._commitChips(a))}_removeChip(e){let t=[...this._getChips()];t.splice(e,1),delete this[`_acc_open_${e}`],delete this[`_text_acc_${e}`];for(let a=e;a<t.length;a++)this[`_acc_open_${a}`]=this[`_acc_open_${a+1}`]||null,this[`_text_acc_${a}`]=this[`_text_acc_${a+1}`]||null;delete this[`_acc_open_${t.length}`],delete this[`_text_acc_${t.length}`],this._expandedChip===e?this._expandedChip=null:typeof this._expandedChip=="number"&&this._expandedChip>e&&(this._expandedChip=this._expandedChip-1),this._commitChips(t)}_duplicateChip(e){let t=[...this._getChips()];t.splice(e+1,0,{...t[e]}),this._expandedChip=e+1,this._commitChips(t)}_toggleChipExpanded(e){this._expandedChip=this._expandedChip===e?null:e}_getChipByIndex(e){let t=Number(e);if(this._badIdx(t))return null;let a=this._getChips();return a[t]&&typeof a[t]=="object"?a[t]:null}_badIdx(e){return!Number.isInteger(e)||e<0}_onChipAccordionToggle(e){let t=Number(this._ds(e,"chipIdx")||NaN),a=this._ds(e,"accKey"),i=this._ds(e,"accKind")||"main";if(this._badIdx(t)||!a)return;let n=i==="text"?`_text_acc_${t}`:`_acc_open_${t}`;i==="main"?this[n]=a:this[n]=this[n]===a?null:a,this.requestUpdate()}_onChipTypeModeSelect(e){let t=Number(this._ds(e,"chipIdx")||NaN),a=this._ds(e,"mode");if(this._badIdx(t)||!a)return;let i=this._getChipByIndex(t);if(i){if(a==="sensor"){let n={...i};delete n.forecast,delete n.forecast_offset,delete n.forecast_precision,this._updateChipAt(t,n);return}if(a==="forecast"){let n=(i.entity||"").toString().trim(),s=this._config&&this._config.weather_entity||"",c=n&&n.startsWith("weather.")?n:s||n,d={...i,forecast:"daily",attribute:"temperature",forecast_offset:1};c&&(d.entity=c),this._updateChipAt(t,d)}}}_onChipForecastTypeSelect(e){let t=Number(this._ds(e,"chipIdx")||NaN),a=this._ds(e,"forecastType");if(this._badIdx(t)||!a)return;let i=this._getChipByIndex(t);i&&this._updateChipAt(t,{...i,forecast:a,forecast_offset:0})}_onChipAnchorSelect(e){let t=Number(this._ds(e,"chipIdx")||NaN),a=this._ds(e,"anchor");if(this._badIdx(t)||!a)return;let i=this._getChipByIndex(t);i&&this._updateChipAt(t,{...i,position_anchor:a})}_onChipToggleChange(e){let t=Number(this._ds(e,"chipIdx")||NaN),a=this._ds(e,"key"),i=this._ds(e,"mode")||W.TRUE_DELETE;if(this._badIdx(t)||!a)return;let n=this._getChipByIndex(t);if(!n)return;let s={...n},c=e.target&&e.target.checked===!0;i===W.TRUE_DELETE?c?s[a]=!0:delete s[a]:i===W.FALSE_DELETE?c?delete s[a]:s[a]=!1:i===W.TRUE_FALSE_IF_DEFINED&&(c?s[a]=!0:n[a]!==void 0?s[a]=!1:delete s[a]),this._updateChipAt(t,s)}_onChipActionClick(e){let t=Number(this._ds(e,"chipIdx")||NaN),a=this._ds(e,"action");if(this._badIdx(t)||!a)return;let i=this._getChipByIndex(t);if(!i)return;let n={...i};if(a==="remove-icon")delete n.icon;else if(a==="set-weather-icon")n.icon="weather";else if(a==="clear-icon-path")delete n.icon_path;else if(a==="reset-styles")for(let s of Zt)delete n[s];else return;this._updateChipAt(t,n)}_onChipSegmentedSelect(e){let t=Number(this._ds(e,"chipIdx")||NaN),a=this._ds(e,"key"),i=this._ds(e,"mode")||"set",n=this._ds(e,"valueType")||"string",s=this._ds(e,"value");if(this._badIdx(t)||!a)return;let c=this._getChipByIndex(t);if(!c)return;let d={...c},h=s;if(n==="number"){let p=Number(s);if(!Number.isFinite(p))return;h=p}else n==="boolean"&&(h=s==="true");i===D.SET_OR_DELETE_EMPTY?h===""?delete d[a]:d[a]=h:i===D.TOGGLE_DELETE_IF_SAME?c[a]===h?delete d[a]:d[a]=h:i===D.BESIDE_OR_DELETE?h==="beside"?d[a]="beside":delete d[a]:i===D.SOLID_OR_DELETE&&h==="solid"?delete d[a]:d[a]=h,this._updateChipAt(t,d)}_commitChips(e){if(!Array.isArray(e)||e.length===0){this._patch({},{strip:["chips"]});return}this._patch({chips:e})}_chipShowsTimestamp(e){let t=this.hass&&this.hass.states&&this.hass.states[e.entity];if(!t)return!1;let a=e.attribute?(t.attributes||{})[e.attribute]:t.state;return typeof a=="string"&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(a)}_chipLabel=e=>!e||!e.name?"":o(Jt[e.name]||e.name);_chipHelper=e=>{if(!(!e||!e.name))return tt[e.name]?o(tt[e.name]):void 0};_visScreens(e){let a=String(e||"").split(",").map(i=>i.trim()).filter(Boolean).map(i=>Je.find(n=>n.query===i));return a.every(Boolean)?a.map(i=>i.value):null}_visFormData(e){let t=a=>a==null||a===""?[]:[].concat(a).map(String);return e.condition==="state"||!("condition"in e)?{condition:"state",entity:e.entity||e.entity_id||"",attribute:e.attribute||"",match:e.state_not!=null&&e.state==null?"not":"is",state:t(e.state!=null?e.state:e.state_not)}:e.condition==="screen"?{...e,screens:this._visScreens(e.media_query)||[]}:{...e,weekdays:t(e.weekdays),users:t(e.users)}}_visSchema(e){let t={name:"condition",selector:{select:{mode:"dropdown",options:C(ci)}}},a=n=>[{name:"entity",selector:{entity:{}}},...n.entity?[{name:"attribute",selector:{attribute:{}},context:{filter_entity:"entity"}}]:[]],i=this._visFormData(e);switch(i.condition){case"state":return[t,...a(i),...i.entity?[{name:"match",selector:{select:{mode:"box",options:C([{value:"is",label:"Is"},{value:"not",label:"Is not"}])}}},{name:"state",selector:{select:{multiple:!0,custom_value:!0,mode:"dropdown",options:this._imageRuleStateOptions({entity:i.entity,attribute:i.attribute,state:i.state})}}}]:[]];case"numeric_state":return[t,...a(i),{type:"grid",name:"",schema:[{name:"above",selector:{number:{mode:"box",step:"any"}}},{name:"below",selector:{number:{mode:"box",step:"any"}}}]}];case"screen":return[t,{name:"screens",selector:{select:{multiple:!0,mode:"list",options:C(Je)}}},{name:"media_query",selector:{text:{}}}];case"time":return[t,{type:"grid",name:"",schema:[{name:"after",selector:{time:{}}},{name:"before",selector:{time:{}}}]},{name:"weekdays",selector:{select:{multiple:!0,mode:"list",options:C(Vt)}}}];case"user":return[t,{name:"users",selector:{select:{multiple:!0,mode:"list",options:this._visUserOptions()}}}];default:return[t]}}_visUserOptions(){this._haUsers===void 0&&this.hass&&this.hass.callWS&&(this._haUsers=null,this.hass.callWS({type:"config/auth/list"}).then(a=>{this._haUsers=(Array.isArray(a)?a:[]).filter(i=>i&&!i.system_generated&&i.is_active!==!1).map(i=>({value:i.id,label:i.name||i.username||i.id})),this.requestUpdate()}).catch(()=>{this._haUsers=[],this.requestUpdate()}));let e=[...this._haUsers||[]],t=this.hass&&this.hass.user;return t&&t.id&&!e.some(a=>a.value===t.id)&&e.unshift({value:t.id,label:t.name||t.id}),e}_visFromForm(e,t){let a=c=>typeof c=="string"?c.trim():"",i=t.condition||"state",n=e.condition||"state";if(i!==n)return{condition:i};let s={condition:i};if(i==="state"||i==="numeric_state"){a(t.entity)&&(s.entity=a(t.entity));let c=s.entity===(e.entity||e.entity_id||void 0);if(c&&a(t.attribute)&&(s.attribute=a(t.attribute)),i==="state"){let d=c?[].concat(t.state??[]).map(p=>String(p).trim()).filter(Boolean):[],h=t.match==="not"?"state_not":"state";d.length&&(s[h]=d.length===1?d[0]:[...new Set(d)])}else for(let d of["above","below"])t[d]!==void 0&&t[d]!==null&&t[d]!==""&&Number.isFinite(Number(t[d]))&&(s[d]=Number(t[d]))}else if(i==="screen"){let c=this._visScreens(e.media_query)||[],d=[].concat(t.screens||[]),p=d.length!==c.length||d.some(g=>!c.includes(g))?Je.filter(g=>d.includes(g.value)).map(g=>g.query).join(", "):a(t.media_query);p&&(s.media_query=p)}else if(i==="time"){let c=h=>a(h).replace(/^(\d{1,2}:\d{2}):00$/,"$1");c(t.after)&&(s.after=c(t.after)),c(t.before)&&(s.before=c(t.before));let d=Vt.map(h=>h.value).filter(h=>[].concat(t.weekdays||[]).includes(h));d.length&&(s.weekdays=d)}else if(i==="user"){let c=[].concat(t.users||[]).filter(Boolean);c.length&&(s.users=c)}else return{...e};return s}_renderChipVisibility(e,t){let a=Array.isArray(e.visibility)?e.visibility:[],i=s=>{let c={...e};s.length?c.visibility=s:delete c.visibility,t(c)},n=Ce(a,this.hass);return l`<div class="chip-nudge info">
        <ha-icon icon="mdi:eye-outline" style="--mdc-icon-size:14px;flex-shrink:0"></ha-icon>
        ${o("Show this chip only when all conditions are met.")}
      </div>
      ${a.length?l`<div class="vis-status ${n?"on":"off"}">
            <ha-icon icon=${n?"mdi:eye":"mdi:eye-off"}></ha-icon>
            <span>${o(n?"Shown right now":"Hidden right now")}</span>
          </div>`:""}
      ${a.map((s,c)=>{let d=s&&typeof s=="object"?s:{},h=["and","or","not"].includes(d.condition);return l`<div class="vis-cond">
          <div class="vis-cond-head">
            <span>${o(h?"Group of conditions":"Visibility condition")} ${c+1}</span>
            <button
              type="button"
              class="clear-btn"
              title=${o("Remove")}
              @click=${()=>i(a.filter((p,g)=>g!==c))}
            >
              <ha-icon icon="mdi:delete-outline"></ha-icon>
            </button>
          </div>
          ${h?l`<div class="chip-nudge info">
                ${o("This group (and, or, not) can be changed in the YAML editor.")}
              </div>`:l`<ha-form
                .hass=${this.hass}
                .data=${this._visFormData(d)}
                .schema=${this._visSchema(d)}
                .computeLabel=${p=>p&&p.name?o(di[p.name]||p.name):""}
                .computeHelper=${p=>p&&p.name==="media_query"?o("Filled in from the sizes above, or write your own CSS media query."):p&&p.name==="state"?o("Pick one or more states, or type any value."):void 0}
                @value-changed=${p=>{p.stopPropagation();let g=p.detail&&p.detail.value||{};i(a.map((m,w)=>w===c?this._visFromForm(d,g):m))}}
              ></ha-form>`}
        </div>`})}
      <button
        type="button"
        class="add-card-btn"
        @click=${()=>{let s={condition:"state"};e.entity&&!e.forecast&&(s.entity=e.entity),i([...a,s])}}
      >
        <ha-icon icon="mdi:plus"></ha-icon>
        <span>${o("Add condition")}</span>
      </button>`}_renderChipRow(e,t,a){let i=this._expandedChip===t,n=(e.position||"").toString().toLowerCase()==="custom",s=!!e.forecast,c=e.type||"",d=he(e),p=n?l`<span class="chip-badge-free"
          ><ha-icon icon="mdi:cursor-move"></ha-icon
        ></span>`:this._hasAreaTwo()?l`<span class="chip-badge-row chip-badge-area a${d}" title=${o("Chip area {n}",{n:d})}
            >${d}</span
          >`:l`<span class="chip-badge-row"
            ><ha-icon icon="mdi:view-grid-outline"></ha-icon
          ></span>`;if(!i)return this._renderListRow({idx:t,total:a,expanded:i,body:"",badge:p,title:this._chipTitle(e),subtitle:this._chipValuePreview(e),onToggle:()=>this._toggleChipExpanded(t),onMoveUp:()=>this._moveChip(t,-1),onMoveDown:()=>this._moveChip(t,1),onDuplicate:()=>this._duplicateChip(t),onRemove:()=>this._removeChip(t)});let g=!!(e.entity||"").toString().trim(),m=(e.entity||"").toString().trim(),w=(e.name_sensor||"").toString().trim(),x=s&&m&&!m.startsWith("weather."),S=this[`_acc_open_${t}`]||null,_=u=>this._updateChipAt(t,u),k=u=>l`<ha-form
        .hass=${this.hass}
        .data=${e}
        .schema=${u}
        .computeLabel=${this._chipLabel}
        .computeHelper=${this._chipHelper}
        @value-changed=${f=>{f.stopPropagation(),_(f.detail&&f.detail.value||{})}}
      ></ha-form>`,K=(u,f,y)=>l`<ha-form
        .hass=${this.hass}
        .data=${e}
        .schema=${[{name:u,selector:y}]}
        .computeLabel=${this._chipLabel}
        .computeHelper=${this._chipHelper}
        @value-changed=${$=>{$.stopPropagation();let v={...$.detail&&$.detail.value||{}};v[u]!==e[u]&&delete v[f],_(v)}}
      ></ha-form>`,F=(u,f,y)=>l`<div class="css-field">
        <span class="css-field-label">${o(f)}</span>
        <input
          type="text"
          placeholder=${o(y)}
          .value=${e[u]!==void 0?String(e[u]):""}
          @change=${$=>{let T=$.target.value,v={...e};u==="unit_format"||u==="sub_value_format"?v[u]=T:T.trim()?v[u]=T.trim():delete v[u],_(v)}}
        />
      </div>`,ea=l`<div class="chip-type-picker">
      <button
        type="button"
        class="chip-type-btn ${s?"":"active"}"
        data-chip-idx=${t}
        data-mode="sensor"
        @click=${this._onChipTypeModeSelect}
      >
        <ha-icon
          class="chip-type-icon ${s?"":"active-icon"}"
          icon="mdi:gauge"
        ></ha-icon>
        <div class="chip-type-text">
          <span class="chip-type-name">${o("Sensor")}</span
          ><span class="chip-type-desc">${o("Live entity value")}</span>
        </div>
      </button>
      <button
        type="button"
        class="chip-type-btn ${s?"active":""}"
        data-chip-idx=${t}
        data-mode="forecast"
        @click=${this._onChipTypeModeSelect}
      >
        <ha-icon
          class="chip-type-icon ${s?"active-icon":""}"
          icon="mdi:calendar-clock"
        ></ha-icon>
        <div class="chip-type-text">
          <span class="chip-type-name">${o("Forecast")}</span
          ><span class="chip-type-desc">${o("Weather forecast")}</span>
        </div>
      </button>
    </div>`,ta=s?k([{name:"entity",selector:{entity:{domain:"weather"}}}]):l`${K("entity","attribute",{entity:{}})}
        ${m?k([{name:"attribute",selector:{attribute:{entity_id:m}}}]):""}`,aa=g?"":l`<div class="chip-nudge info">
          <ha-icon
            icon="mdi:information-outline"
            style="--mdc-icon-size:14px;flex-shrink:0"
          ></ha-icon>
          ${o("Pick an entity for this chip.")}
        </div>`,ia=x?l`<div class="chip-nudge warning">
          <ha-icon
            icon="mdi:alert-circle-outline"
            style="--mdc-icon-size:14px;flex-shrink:0"
          ></ha-icon>
          ${o("Forecast requires a weather entity.")}
        </div>`:"",it=e.attribute||"condition",Y=parseInt(e.forecast_offset,10)||0,ra=(e.icon||"").toString().trim().toLowerCase()==="weather",na=l`<div class="toggle-group">
        <label class="toggle-row">
          <span>${o("Hide icon")}</span>
          <ha-switch
            data-chip-idx=${t}
            data-key="hide_icon"
            data-mode=${W.TRUE_DELETE}
            .checked=${e.hide_icon===!0}
            @change=${this._onChipToggleChange}
          ></ha-switch
        ></label>
      </div>
      ${e.hide_icon?"":l`${ra?l`<div class="weather-icon-active">
                  <ha-icon
                    icon="mdi:weather-partly-cloudy"
                    style="--mdc-icon-size:20px;color:var(--primary-color)"
                  ></ha-icon>
                  <div class="weather-icon-active-text">
                    <span>${o("Weather icon")}</span>
                    <span class="weather-icon-active-sub"
                      >${o(s?"Matches forecast":"Matches weather")}</span
                    >
                  </div>
                  <button
                    type="button"
                    class="icon-weather-btn"
                    data-chip-idx=${t}
                    data-action="remove-icon"
                    @click=${this._onChipActionClick}
                  >
                    ${o("Remove")}
                  </button>
                </div>`:l`<div class="icon-combo">
                  <ha-form
                    style="flex:1;min-width:0"
                    .hass=${this.hass}
                    .data=${{icon:e.icon||""}}
                    .schema=${[{name:"icon",selector:{icon:{}}}]}
                    .computeLabel=${()=>""}
                    @value-changed=${u=>{u.stopPropagation(),_({...e,icon:u.detail&&u.detail.value&&u.detail.value.icon||""})}}
                  ></ha-form>
                  <button
                    type="button"
                    class="icon-weather-btn"
                    title=${o("Use dynamic weather icon")}
                    data-chip-idx=${t}
                    data-action="set-weather-icon"
                    @click=${this._onChipActionClick}
                  >
                    <ha-icon
                      icon="mdi:weather-partly-cloudy"
                      style="--mdc-icon-size:18px"
                    ></ha-icon>
                  </button>
                </div>`}
            <div class="clearable-field">
              ${k([{name:"icon_path",selector:{text:{}}}])}
              ${e.icon_path?l`<button
                    type="button"
                    class="clear-btn"
                    title=${o("Clear")}
                    data-chip-idx=${t}
                    data-action="clear-icon-path"
                    @click=${this._onChipActionClick}
                  >
                    <ha-icon icon="mdi:close"></ha-icon>
                  </button>`:""}
            </div>
            <div class="css-field-row cols-2">
              ${F("icon_size","Size","auto")}
              ${F("icon_padding","Padding","auto")}
            </div>
            <div class="toggle-group">
              <label class="toggle-row">
                <span>${o("Icon background")}</span>
                <ha-switch
                  data-chip-idx=${t}
                  data-key="icon_background"
                  data-mode=${W.TRUE_FALSE_IF_DEFINED}
                  .checked=${e.icon_background===!0}
                  @change=${this._onChipToggleChange}
                ></ha-switch
              ></label>
            </div>
            ${e.icon_background===!0?this._renderColorPicker("Icon background color",e.icon_background_color||"",(u,f)=>{let y={...e};u?y.icon_background_color=this._serializeColor(u,f):delete y.icon_background_color,_(y)}):""}`}`,oa=(e.overflow||"").toLowerCase()==="marquee",sa=(e.label_overflow||"").toLowerCase()==="marquee",rt=!!(e.sub_value_entity||e.sub_value_attribute),nt=(e.sub_value_entity||"").toString().trim(),la=this[`_text_acc_${t}`]||null,ge=(u,f,y)=>{let $=la===u;return l`<div class="chip-accordion">
        <div
          class="chip-accordion-head ${$?"open":""}"
          data-chip-idx=${t}
          data-acc-kind="text"
          data-acc-key=${u}
          @click=${this._onChipAccordionToggle}
        >
          <span class="chip-accordion-title">${o(f)}</span>
          <ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>
        </div>
        ${$?l`<div class="chip-accordion-body">${y}</div>`:""}
      </div>`},ca=l`<div class="toggle-group">
        <label class="toggle-row">
          <span>${o("Hide")}</span>
          <ha-switch
            data-chip-idx=${t}
            data-key="hide_label"
            data-mode=${W.TRUE_DELETE}
            .checked=${e.hide_label===!0}
            @change=${this._onChipToggleChange}
          ></ha-switch
        ></label>
      </div>
      ${e.hide_label!==!0?l`${k([{name:"name",selector:{text:{}}}])}
            ${K("name_sensor","name_attribute",{entity:{}})}
            ${w?k([{name:"name_attribute",selector:{attribute:{entity_id:w}}}]):s&&!e.name?l`<ha-form
                    .hass=${this.hass}
                    .data=${{name_attribute:e.name_attribute||""}}
                    .schema=${[{name:"name_attribute",selector:{select:{mode:"dropdown",options:C(ue)}}}]}
                    .computeLabel=${()=>o("Forecast attribute")}
                    @value-changed=${u=>{u.stopPropagation();let f=u.detail&&u.detail.value&&u.detail.value.name_attribute,y={...e};f?y.name_attribute=f:delete y.name_attribute,_(y)}}
                  ></ha-form>`:""}
            ${s&&!e.name&&!w&&!e.name_attribute?k([{name:"date_format",selector:{text:{}}}]):""}
            <div class="css-field-row cols-2">
              ${F("label_size","Size","auto")}
            </div>
            <div
              class="segmented segmented-compact"
              role="radiogroup"
              aria-label=${o("Weight")}
            >
              ${[{value:"",label:"Normal"},{value:"500",label:"Light"},{value:"600",label:"Medium"},{value:"700",label:"Bold"}].map(u=>l`<button
                    type="button"
                    role="radio"
                    class=${(e.label_weight||"")===u.value?"active":""}
                    data-chip-idx=${t}
                    data-key="label_weight"
                    data-mode=${D.SET_OR_DELETE_EMPTY}
                    data-value=${u.value}
                    @click=${this._onChipSegmentedSelect}
                  >
                    ${o(u.label)}
                  </button>`)}
            </div>
            ${k([{name:"label_overflow",selector:{select:{mode:"dropdown",options:C(E.chip_overflow)}}}])}`:""}`,da=l`<div class="toggle-group">
        <label class="toggle-row">
          <span>${o("Hide")}</span>
          <ha-switch
            data-chip-idx=${t}
            data-key="hide_value"
            data-mode=${W.TRUE_DELETE}
            .checked=${e.hide_value===!0}
            @change=${this._onChipToggleChange}
          ></ha-switch
        ></label>
        ${!e.hide_value&&!s&&this.hass&&this.hass.states[m]&&this.hass.states[m].attributes&&(this.hass.states[m].attributes.temperature_unit||(this.hass.states[m].attributes.unit_of_measurement||"").match(/^°/))?l`<label class="toggle-row">
              <span>${o("Fancy unit")}</span>
              <ha-switch
                data-chip-idx=${t}
                data-key="fancy_unit"
                data-mode=${W.TRUE_DELETE}
                .checked=${e.fancy_unit===!0}
                @change=${this._onChipToggleChange}
              ></ha-switch
            ></label>`:""}
      </div>
      ${e.hide_value!==!0?l`${Se(e,this.hass)?l`<ha-form
                  .hass=${this.hass}
                  .data=${{bearing_format:e.bearing_format||"degrees",bearing_icon:e.bearing_icon||"icon"}}
                  .schema=${[{name:"bearing_format",selector:{select:{mode:"dropdown",options:C(E.bearing_format)}}},{name:"bearing_icon",selector:{select:{mode:"dropdown",options:C(E.bearing_icon)}}}]}
                  .computeLabel=${this._chipLabel}
                  @value-changed=${u=>{u.stopPropagation();let f=u.detail&&u.detail.value||{},y={...e,bearing_format:f.bearing_format||"degrees"};f.bearing_icon&&f.bearing_icon!=="icon"?y.bearing_icon=f.bearing_icon:delete y.bearing_icon,_(y)}}
                ></ha-form>
                ${e.attribute==="wind_bearing"?l`<div class="toggle-group">
                      <label class="toggle-row">
                        <span>${o("Show wind speed")}</span>
                        <ha-switch
                          data-chip-idx=${t}
                          data-key="bearing_speed"
                          data-mode=${W.TRUE_DELETE}
                          .checked=${e.bearing_speed===!0}
                          @change=${this._onChipToggleChange}
                        ></ha-switch>
                      </label>
                    </div>`:""}`:""}
            ${!s&&this._chipShowsTimestamp(e)?k([{name:"date_format",selector:{text:{}}}]):k([{name:"unit_format",selector:{text:{}}}])}
            ${!s&&m?l`${(()=>{let u=e.value_precision!==void 0&&e.value_precision!==null,f=u?Math.min(2,Math.max(0,parseInt(e.value_precision,10)||0)):1,y=Math.round(f/2*100);return l`<div class="toggle-group">
                      <label class="toggle-row">
                        <span>${o("Auto (Home Assistant)")}</span>
                        <ha-switch
                          .checked=${!u}
                          @change=${$=>{if($.target.checked){let T={...e};delete T.value_precision,_(T)}else _({...e,value_precision:f})}}
                        ></ha-switch>
                      </label>
                    </div>
                    <div class="awc-slider">
                      <div class="awc-slider-head">
                        <span class="awc-slider-label">${o("Decimal places")}</span>
                        <input
                          type="number"
                          class="awc-slider-num"
                          min="0"
                          max="2"
                          step="1"
                          placeholder=${u?"":o("Auto")}
                          .value=${u?String(f):""}
                          @change=${$=>{let T=$.target.value.trim();if(T===""){let O={...e};delete O.value_precision,_(O);return}let v=Math.min(2,Math.max(0,parseInt(T,10)||0)),z=$.target.closest(".awc-slider").querySelector(".awc-slider-range");z&&(z.value=v,z.style.setProperty("--awc-slider-pct",Math.round(v/2*100)+"%")),_({...e,value_precision:v})}}
                        />
                      </div>
                      <input
                        type="range"
                        class="awc-slider-range"
                        min="0"
                        max="2"
                        step="1"
                        .value=${String(f)}
                        style="--awc-slider-pct:${y}%"
                        @input=${$=>{let T=parseInt($.target.value,10),v=Math.round(T/2*100);$.target.style.setProperty("--awc-slider-pct",v+"%");let z=$.target.closest(".awc-slider").querySelector(".awc-slider-num");z&&(z.value=T)}}
                        @change=${$=>_({...e,value_precision:parseInt($.target.value,10)})}
                      />
                      <div class="awc-slider-helper">
                        ${o(u?"Manual override":"Following Home Assistant display precision")}
                      </div>
                    </div>`})()}`:""}
            <div class="css-field-row cols-2">
              ${F("text_size","Size","auto")}
            </div>
            <div
              class="segmented segmented-compact"
              role="radiogroup"
              aria-label=${o("Weight")}
            >
              ${[{value:"",label:"Normal"},{value:"500",label:"Light"},{value:"600",label:"Medium"},{value:"700",label:"Bold"}].map(u=>l`<button
                    type="button"
                    role="radio"
                    class=${(e.value_weight||"")===u.value?"active":""}
                    data-chip-idx=${t}
                    data-key="value_weight"
                    data-mode=${D.SET_OR_DELETE_EMPTY}
                    data-value=${u.value}
                    @click=${this._onChipSegmentedSelect}
                  >
                    ${o(u.label)}
                  </button>`)}
            </div>
            ${k([{name:"overflow",selector:{select:{mode:"dropdown",options:C(E.chip_overflow)}}}])}`:""}`,ha=l`${rt?l`<div class="toggle-group">
            <label class="toggle-row">
              <span>${o("Hide")}</span>
              <ha-switch
                data-chip-idx=${t}
                data-key="hide_sub_value"
                data-mode=${W.TRUE_DELETE}
                .checked=${e.hide_sub_value===!0}
                @change=${this._onChipToggleChange}
              ></ha-switch
            ></label>
          </div>`:""}
      ${e.hide_sub_value!==!0?l`${K("sub_value_entity","sub_value_attribute",{entity:{}})}
          ${nt?k([{name:"sub_value_attribute",selector:{attribute:{entity_id:nt}}}]):s?l`<ha-form
                  .hass=${this.hass}
                  .data=${{sub_value_attribute:e.sub_value_attribute||""}}
                  .schema=${[{name:"sub_value_attribute",selector:{select:{mode:"dropdown",options:C(ue)}}}]}
                  .computeLabel=${()=>o("Forecast attribute")}
                  @value-changed=${u=>{u.stopPropagation();let f=u.detail&&u.detail.value&&u.detail.value.sub_value_attribute,y={...e};f?y.sub_value_attribute=f:delete y.sub_value_attribute,_(y)}}
                ></ha-form>`:""}
          ${rt?l`<div class="css-field-row cols-2">
                  ${F("sub_value_format","Unit","")}
                  ${F("sub_value_size","Size","auto")}
                </div>
                <div
                  class="segmented segmented-compact"
                  role="radiogroup"
                  aria-label=${o("Weight")}
                >
                  ${[{value:"",label:"Normal"},{value:"500",label:"Light"},{value:"600",label:"Medium"},{value:"700",label:"Bold"}].map(u=>l`<button
                        type="button"
                        role="radio"
                        class=${(e.sub_value_weight||"")===u.value?"active":""}
                        data-chip-idx=${t}
                        data-key="sub_value_weight"
                        data-mode=${D.SET_OR_DELETE_EMPTY}
                        data-value=${u.value}
                        @click=${this._onChipSegmentedSelect}
                      >
                        ${o(u.label)}
                      </button>`)}
                </div>
                <div class="segmented" role="radiogroup" aria-label="Position">
                  ${[{value:"below",label:"Below"},{value:"beside",label:"Beside value"}].map(u=>{let f=e.sub_value_position==="beside"?"beside":"below";return l`<button
                      type="button"
                      role="radio"
                      class=${f===u.value?"active":""}
                      data-chip-idx=${t}
                      data-key="sub_value_position"
                      data-mode=${D.BESIDE_OR_DELETE}
                      data-value=${u.value}
                      @click=${this._onChipSegmentedSelect}
                    >
                      ${o(u.label)}
                    </button>`})}
                </div>
                ${k([{name:"sub_value_overflow",selector:{select:{mode:"dropdown",options:C(E.chip_overflow)}}}])}`:""}`:""}`,ua=(e.sub_value_overflow||"").toLowerCase()==="marquee",ot=oa||sa||ua?l`<div class="toggle-group">
              <label class="toggle-row">
                <span>${o("Right-to-left")}</span>
                <ha-switch
                  data-chip-idx=${t}
                  data-key="marquee_rtl"
                  data-mode=${W.TRUE_DELETE}
                  .checked=${e.marquee_rtl===!0}
                  @change=${this._onChipToggleChange}
                ></ha-switch
              ></label>
            </div>
            ${(()=>{let u=parseFloat(e.marquee_speed)||30;return this._renderChipSlider(e,_,"marquee_speed","Scroll speed",5,100,5,u,30)})()}`:null,pa=l`${ge("text_label","Label",ca)}
    ${ge("text_value","Value",da)}
    ${ge("text_sub","Sub value",ha)}
    ${ot?ge("text_marquee","Scrolling",ot):""}`,ga=l`<div
        class="segmented"
        role="radiogroup"
        aria-label=${o("Chip layout")}
      >
        ${[{value:"inline",label:"Inline"},{value:"stacked",label:"Stacked"},{value:"vertical",label:"Vertical"}].map(u=>l`<button
              type="button"
              role="radio"
              class=${e.style===u.value?"active":""}
              data-chip-idx=${t}
              data-key="style"
              data-mode=${D.TOGGLE_DELETE_IF_SAME}
              data-value=${u.value}
              @click=${this._onChipSegmentedSelect}
            >
              ${o(u.label)}
            </button>`)}
      </div>
      <div class="segmented" role="radiogroup" aria-label="Alignment">
        ${[{value:"start",label:"Left"},{value:"center",label:"Center"},{value:"end",label:"Right"},{value:"spread",label:"Spread"}].map(u=>l`<button
              type="button"
              role="radio"
              class=${e.align===u.value?"active":""}
              data-chip-idx=${t}
              data-key="align"
              data-mode=${D.TOGGLE_DELETE_IF_SAME}
              data-value=${u.value}
              @click=${this._onChipSegmentedSelect}
            >
              ${o(u.label)}
            </button>`)}
      </div>
      <div class="toggle-group">
        <label class="toggle-row">
          <span>${o("Round shape")}</span>
          <ha-switch
            data-chip-idx=${t}
            data-key="chip_round"
            data-mode=${W.TRUE_DELETE}
            .checked=${e.chip_round===!0}
            @change=${this._onChipToggleChange}
          ></ha-switch
        ></label>
        <label class="toggle-row">
          <span>${o("Background")}</span>
          <ha-switch
            data-chip-idx=${t}
            data-key="background"
            data-mode=${W.FALSE_DELETE}
            .checked=${e.background!==!1}
            @change=${this._onChipToggleChange}
          ></ha-switch
        ></label>
      </div>
      ${e.background!==!1?this._renderColorPicker("Background color",e.background_color||"",(u,f)=>{let y={...e};u?y.background_color=this._serializeColor(u,f):delete y.background_color,_(y)}):""}
      <div class="settings-group">
        <div class="settings-group-label">${o("Chip Layout")}</div>
        <div class="css-field-row cols-2">
          ${F("width","Width","e.g. 200px")}
          ${F("height","Height","e.g. 40px")}
        </div>
        <div class="css-field-row cols-2">
          ${F("padding","Padding","auto")}
        </div>
      </div>
      <div class="settings-group">
        <div class="settings-group-label">${o("Gaps")}</div>
        <div class="css-field-row cols-2">
          ${F("inner_gap","Icon/text gap","auto")}
          ${F("text_gap","Label/value gap","auto")}
        </div>
      </div>`,st=u=>{let f=u+"_",y=Array.isArray(e[f+"thresholds"])?e[f+"thresholds"]:[],$=u==="ring"?l`<div class="css-field-row cols-2">
              ${F("ring_width","Thickness","4")}
              ${F("ring_gap","Gap","3")}
            </div>`:l`<div class="css-field-row cols-2">
              ${F("bar_height","Thickness","4")}
              ${F("bar_gap","Gap","4")}
            </div>`,T=(e.gauge_entity||"").toString().trim();return l`<div class="css-field-row cols-2">
          ${F(f+"min","Min","0")}
          ${F(f+"max","Max","100")}
        </div>
        ${$}
        ${this._renderColorPicker(u==="ring"?"Ring color":"Bar color",e[f+"color"]||"",(v,z)=>{let O={...e};v?O[f+"color"]=this._serializeColor(v,z):delete O[f+"color"],_(O)})}
        <details class="disclosure" @toggle=${this._onDisclosureToggle}>
          <summary>
            <ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>
            <ha-icon icon="mdi:cog-outline"></ha-icon>
            <span>${o(u==="ring"?"Ring entity":"Bar entity")}</span>
          </summary>
          <div class="disclosure-body">
            <div
              style="font-size:var(--awc-e-f-meta);color:var(--secondary-text-color);line-height:1.4"
            >
              ${o(u==="ring"?"Use a different entity for the ring value instead of the chip's main entity.":"Use a different entity for the bar value instead of the chip's main entity.")}
            </div>
            ${K("gauge_entity","gauge_attribute",{entity:{}})}
            ${T?k([{name:"gauge_attribute",selector:{attribute:{entity_id:T}}}]):s?l`<ha-form
                    .hass=${this.hass}
                    .data=${{gauge_attribute:e.gauge_attribute||""}}
                    .schema=${[{name:"gauge_attribute",selector:{select:{mode:"dropdown",options:C(ue)}}}]}
                    .computeLabel=${()=>o("Forecast attribute")}
                    @value-changed=${v=>{v.stopPropagation();let z=v.detail&&v.detail.value&&v.detail.value.gauge_attribute,O={...e};z?O.gauge_attribute=z:delete O.gauge_attribute,_(O)}}
                  ></ha-form>`:""}
          </div>
        </details>
        <details class="disclosure" @toggle=${this._onDisclosureToggle}>
          <summary>
            <ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>
            <ha-icon icon="mdi:cog-outline"></ha-icon>
            <span>${o("Color thresholds")}</span>
          </summary>
          <div class="disclosure-body">
            <div
              class="segmented"
              role="radiogroup"
              aria-label=${o("Threshold mode")}
            >
              ${[{value:"solid",label:"Solid"},{value:"segments",label:"Segments"},{value:"gradient",label:"Gradient"}].map(v=>l`<button
                    type="button"
                    role="radio"
                    class=${(e[f+"threshold_mode"]||"solid")===v.value?"active":""}
                    data-chip-idx=${t}
                    data-key=${f+"threshold_mode"}
                    data-mode=${D.SOLID_OR_DELETE}
                    data-value=${v.value}
                    @click=${this._onChipSegmentedSelect}
                  >
                    ${o(v.label)}
                  </button>`)}
            </div>
            ${y.map((v,z)=>l`<div class="ring-threshold-row">
                  <span class="threshold-label">≥</span>
                  <input
                    type="text"
                    placeholder=${o("value")}
                    .value=${String(v.value!=null?v.value:"")}
                    @change=${O=>{let j=[...y];j[z]={...j[z],value:O.target.value.trim()},_({...e,[f+"thresholds"]:j})}}
                  />
                  <input
                    type="color"
                    class="chip-color-swatch"
                    .value=${v.color||"#ff0000"}
                    @input=${O=>{let j=[...y];j[z]={...j[z],color:O.target.value},_({...e,[f+"thresholds"]:j})}}
                  />
                  <button
                    type="button"
                    class="ring-threshold-del"
                    title="Remove"
                    @click=${()=>{let O=[...y];O.splice(z,1),_({...e,[f+"thresholds"]:O.length?O:void 0})}}
                  >
                    <ha-icon
                      icon="mdi:close"
                      style="--mdc-icon-size:14px"
                    ></ha-icon>
                  </button>
                </div>`)}
            <button
              type="button"
              class="ring-threshold-add"
              @click=${()=>{let v=[...y,{value:"",color:"#ff9800"}];_({...e,[f+"thresholds"]:v})}}
            >
              <ha-icon icon="mdi:plus" style="--mdc-icon-size:14px"></ha-icon>
              ${o("Add threshold")}
            </button>
          </div>
        </details>`},ma=["min","max","color","thresholds","threshold_mode"],fa=l`<div
        class="segmented"
        role="radiogroup"
        aria-label=${o("Chip type")}
      >
        ${[{value:"",label:"Default"},{value:"ring",label:"Ring"},{value:"bar",label:"Bar"},...String(e.entity||"").startsWith("sun.")||c==="sun_path"?[{value:"sun_path",label:"Sun path"}]:[]].map(u=>l`<button
              type="button"
              role="radio"
              class=${c===u.value?"active":""}
              @click=${()=>{let f={...e},y=c;u.value?f.type=u.value:delete f.type;let $=["ring","bar"];if($.includes(y)&&$.includes(u.value)&&y!==u.value)for(let T of ma){let v=y+"_"+T,z=u.value+"_"+T;f[v]!==void 0&&f[z]===void 0&&(f[z]=f[v])}_(f)}}
            >
              ${o(u.label)}
            </button>`)}
      </div>
      ${c==="ring"?st("ring"):""}
      ${c==="bar"?st("bar"):""}`,_a=["top-left","top-center","top-right","left","center","right","bottom-left","bottom-center","bottom-right"],ba=e.position_anchor||"top-left",lt=n?"free":String(he(e)),ya=u=>{let f={...e};u==="free"?(f.position="custom",f.position_anchor||(f.position_anchor="top-left"),delete f.area):(["position","position_anchor","position_x","position_y"].forEach(y=>delete f[y]),u==="2"?f.area=2:delete f.area),_(f)},wa=l`<div class="settings-group">
        <div class="settings-group-label">${o("Where the chip sits")}</div>
        <div class="segmented" role="radiogroup" aria-label=${o("Where the chip sits")}>
          ${[["1","Chip area 1"],["2","Chip area 2"],["free","Free positioning"]].map(([u,f])=>l`<button
                type="button"
                role="radio"
                aria-checked=${lt===u?"true":"false"}
                class=${lt===u?"active":""}
                data-place=${u}
                @click=${()=>ya(u)}
              >
                ${o(f)}
              </button>`)}
        </div>
      </div>
      <div class="toggle-group">
        <label class="toggle-row">
          <span>${o("Behind animations")}</span>
          <ha-switch
            .checked=${e.behind_effects===!0}
            @change=${u=>{let f={...e};u.target.checked?f.behind_effects=!0:delete f.behind_effects,_(f)}}
          ></ha-switch
        ></label>
      </div>
      ${n?l`<div>
            <div class="free-pos-layout">
              <div>
                <div class="settings-group-label">${o("Position")}</div>
                <div
                  class="anchor-grid"
                  role="radiogroup"
                  aria-label="Position"
                >
                  ${_a.map(u=>l`<button
                        type="button"
                        role="radio"
                        class="anchor-cell ${ba===u?"active":""}"
                        title=${u}
                        aria-label=${u}
                        data-chip-idx=${t}
                        data-anchor=${u}
                        @click=${this._onChipAnchorSelect}
                      ></button>`)}
                </div>
              </div>
              <div>
                <div class="settings-group-label">${o("Offset")}</div>
                <div class="offset-fields">
                  <div class="offset-field">
                    <span class="offset-field-label">X</span>
                    <input
                      type="text"
                      placeholder="0"
                      .value=${String(e.position_x||"")}
                      @change=${u=>{let f={...e},y=u.target.value.trim();y?f.position_x=y:delete f.position_x,_(f)}}
                    />
                  </div>
                  <div class="offset-field">
                    <span class="offset-field-label">Y</span>
                    <input
                      type="text"
                      placeholder="0"
                      .value=${String(e.position_y||"")}
                      @change=${u=>{let f={...e},y=u.target.value.trim();y?f.position_y=y:delete f.position_y,_(f)}}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div> `:""}`,va=l`${k([{name:"tap_action",selector:{ui_action:{}}}])}`,xa=s&&!x?l`<div class="chip-forecast-box">
            <div class="chip-forecast-header">
              <ha-icon icon="mdi:weather-partly-cloudy"></ha-icon> ${o("Forecast")}
            </div>
            <div class="chip-forecast-body">
              <div
                class="segmented"
                role="radiogroup"
                aria-label=${o("Forecast type")}
              >
                ${[{value:"daily",label:"Daily"},{value:"hourly",label:"Hourly"}].map(u=>l`<button
                      type="button"
                      role="radio"
                      class=${e.forecast===u.value?"active":""}
                      data-chip-idx=${t}
                      data-forecast-type=${u.value}
                      @click=${this._onChipForecastTypeSelect}
                    >
                      ${o(u.label)}
                    </button>`)}
              </div>
              ${(()=>{let u=e.forecast==="hourly"?23:6,f=e.forecast==="hourly"?o("Hours ahead"):o("Days ahead"),y=e.forecast==="hourly"?Y===0?o("Now"):`+${Y}h`:Y===0?o("Today"):Y===1?o("Tomorrow"):o("+{n} days",{n:Y});return this._renderChipSlider(e,_,"forecast_offset",f,0,u,1,Y,0,y)})()}
              <ha-form
                .hass=${this.hass}
                .data=${{attribute:it}}
                .schema=${[{name:"attribute",selector:{select:{mode:"dropdown",options:C(ue)}}}]}
                .computeLabel=${()=>o("Show")}
                @value-changed=${u=>{u.stopPropagation();let f=u.detail&&u.detail.value&&u.detail.value.attribute;f!==void 0&&_({...e,attribute:f})}}
              ></ha-form>
              ${it!=="condition"&&!e.hide_value?l`${(()=>{let u=e.forecast_precision!==void 0?e.forecast_precision:1;return this._renderChipSlider(e,_,"forecast_precision","Decimal places",0,2,1,u,0)})()}`:""}
            </div>
          </div>`:null,$a=Zt.some(u=>e[u]!==void 0&&e[u]!==""),ze=[{key:"data",title:"Data",body:l`${ea} ${ta} ${aa} ${ia}
        ${xa||""}`},{key:"text",title:"Text",body:pa},{key:"icon",title:"Icon",body:na},{key:"look",title:"Look",body:l`<div class="settings-group-label">${o("Type")}</div>
          ${fa}
          <div class="settings-group-label">${o("Layout")}</div>
          ${ga}`},{key:"position",title:"Position",body:wa},{key:"tap",title:"Tap",body:va},{key:"visibility",title:"Conditions",body:this._renderChipVisibility(e,_)}],Z=ze.find(u=>u.key===S)||ze[0],Sa=l`<div class="chip-tabs" role="tablist">
        ${ze.map(u=>l`<button
              type="button"
              role="tab"
              class="chip-tab ${u===Z?"active":""}"
              aria-selected=${u===Z?"true":"false"}
              data-chip-idx=${t}
              data-acc-kind="main"
              data-acc-key=${u.key}
              @click=${this._onChipAccordionToggle}
            >
              ${o(u.title)}
            </button>`)}
      </div>
      <div class="chip-tab-body">
        ${Kt[Z.key]?this._renderIntro(`chip_${Z.key}`,...Kt[Z.key]):""}${Z.body}
      </div>
    ${$a?l`<button
          type="button"
          class="add-card-btn"
          style="border-style:solid;border-color:rgba(var(--rgb-error-color,211,47,47),0.35);color:var(--error-color);margin-top:var(--awc-e-s3)"
          data-chip-idx=${t}
          data-action="reset-styles"
          @click=${this._onChipActionClick}
        >
          <ha-icon icon="mdi:restore"></ha-icon><span>${o("Reset all styles")}</span>
        </button>`:""}`;return this._renderListRow({idx:t,total:a,expanded:i,body:Sa,badge:p,title:this._chipTitle(e),subtitle:this._chipValuePreview(e),onToggle:()=>this._toggleChipExpanded(t),onMoveUp:()=>this._moveChip(t,-1),onMoveDown:()=>this._moveChip(t,1),onDuplicate:()=>this._duplicateChip(t),onRemove:()=>this._removeChip(t)})}_parseColor(e){let t=(e||"").toString().trim(),a=t.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/i);return a?{hex:`#${parseInt(a[1]).toString(16).padStart(2,"0")}${parseInt(a[2]).toString(16).padStart(2,"0")}${parseInt(a[3]).toString(16).padStart(2,"0")}`,opacity:a[4]!==void 0?parseFloat(a[4]):1,hasColor:!0}:/^#[0-9a-f]{3,8}$/i.test(t)?{hex:t.slice(0,7),opacity:1,hasColor:!0}:{hex:"#ffffff",opacity:0,hasColor:!1}}_serializeColor(e,t){if(t>=1)return e;let a=parseInt(e.slice(1,3),16),i=parseInt(e.slice(3,5),16),n=parseInt(e.slice(5,7),16);return`rgba(${a},${i},${n},${parseFloat(t.toFixed(2))})`}_renderColorPicker(e,t,a){let{hex:i,opacity:n,hasColor:s}=this._parseColor(t);return l`<div class="chip-color-box">
      <div class="chip-color-row">
        <ha-icon
          icon="mdi:palette-outline"
          style="--mdc-icon-size:15px;color:var(--secondary-text-color);flex-shrink:0"
        ></ha-icon>
        <span class="chip-color-label">${o(e)}</span>
        <input
          type="color"
          class="chip-color-swatch"
          .value=${i}
          @input=${c=>a(c.target.value,n||1)}
        />
        ${s?l`<button
              type="button"
              class="chip-color-clear"
              title=${o("Clear color")}
              @click=${()=>a("",1)}
            >
              <ha-icon icon="mdi:close" style="--mdc-icon-size:14px"></ha-icon>
            </button>`:""}
      </div>
      ${s?l`<div class="chip-color-opacity-row">
            <span class="chip-color-opacity-label">${o("Opacity")}</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              class="chip-color-opacity"
              .value=${String(n)}
              @input=${c=>a(i,parseFloat(c.target.value))}
            />
            <span class="chip-color-opacity-val"
              >${Math.round(n*100)}%</span
            >
          </div> `:""}
    </div>`}_renderGlobalColorPicker(e,t){let a=(this._config[e]||"").toString().trim();return this._renderColorPicker(t,a,(i,n)=>{this._updateField(e,i?this._serializeColor(i,n):"")})}_renderSlider(e,t,a,i,n,s){let c=this._renderSliderInner(e,t,a,i,n,s);return this._fromLayout(e)?l`<div class="from-layout" title=${o("From the layout")}>${c}</div>`:c}_renderSliderInner(e,t,a,i,n,s){let c=we(this._config),d=this._formData[e]!=null?this._formData[e]:c[e]!=null?c[e]:Xt[e]!=null?Xt[e]:a,h=parseFloat(d),p=Number.isFinite(h)?h:a,g=Math.round((p-a)/(i-a)*100);return this._renderSliderMarkup({label:t,min:a,max:i,step:n,val:p,pct:g,helper:s,onNumChange:m=>{let w=Math.min(i,Math.max(a,parseFloat(m.target.value)||a));this._syncSliderRange(m,w,a,i),this._updateField(e,w)},onRangeInput:m=>{this._syncSliderNum(m,parseFloat(m.target.value),a,i)},onRangeChange:m=>this._updateField(e,parseFloat(m.target.value))})}_renderChipSlider(e,t,a,i,n,s,c,d,h,p){let g=Math.round((d-n)/(s-n)*100);return this._renderSliderMarkup({label:i,min:n,max:s,step:c,val:d,pct:g,helper:p,onNumChange:m=>{let w=Math.min(s,Math.max(n,parseInt(m.target.value,10)||h));this._syncSliderRange(m,w,n,s),t({...e,[a]:w})},onRangeInput:m=>{this._syncSliderNum(m,parseInt(m.target.value,10),n,s)},onRangeChange:m=>t({...e,[a]:parseInt(m.target.value,10)})})}_syncSliderRange(e,t,a,i){let n=e.target.closest(".awc-slider").querySelector(".awc-slider-range");n&&(n.value=t,n.style.setProperty("--awc-slider-pct",Math.round((t-a)/(i-a)*100)+"%"))}_syncSliderNum(e,t,a,i){e.target.style.setProperty("--awc-slider-pct",Math.round((t-a)/(i-a)*100)+"%");let n=e.target.closest(".awc-slider").querySelector(".awc-slider-num");n&&(n.value=t)}_renderSliderMarkup({label:e,min:t,max:a,step:i,val:n,pct:s,onNumChange:c,onRangeInput:d,onRangeChange:h,helper:p}){return l`<div class="awc-slider">
      <div class="awc-slider-head">
        <span class="awc-slider-label">${o(e)}</span>
        <input
          type="number"
          class="awc-slider-num"
          min=${t}
          max=${a}
          step=${i}
          .value=${String(n)}
          @change=${c}
        />
      </div>
      <input
        type="range"
        class="awc-slider-range"
        min=${t}
        max=${a}
        step=${i}
        .value=${String(n)}
        style="--awc-slider-pct:${s}%"
        @input=${d}
        @change=${h}
      />
      ${p?l`<div class="awc-slider-helper">${o(p)}</div>`:""}
    </div>`}_renderCompactField(e,t){let a=String(this._formData[e]||""),i=o(b[e]||e),s=e==="card_height"&&!!this._cardHeightError;return l`<div class="compact-field ${s?"invalid":""}">
      <span class="compact-field-label">${i}</span>
      <input
        type="text"
        placeholder=${o(t)}
        data-field=${e}
        .value=${a}
        @change=${this._onRawFieldChange}
      />
      ${s?l`<div class="compact-field-hint error">
            ${this._cardHeightError}
          </div>`:""}
    </div>`}_renderChipsEditor(){let e=this._formData,t=this._getChips(),a=(e.chip_area_layout||"wrap").toString().toLowerCase(),i=a==="grid",n=a==="horizontal-scroll"||a==="vertical-scroll",s=(e.chip_area_align||"start").toString().toLowerCase(),c=(e.chip_style||"inline").toString().toLowerCase(),d=e.card_background_style||"frosted",h=!!e.chip_area_background,p=(_,k,K)=>l`<div class="css-field">
        <span class="css-field-label">${o(k)}</span>
        <input
          type="text"
          placeholder=${o(K)}
          data-field=${_}
          .value=${String(e[_]||"")}
          @change=${this._onRawFieldChange}
        />
      </div>`,g={wrap:N`<rect x="2" y="4" width="10" height="6" rx="2"/><rect x="15" y="4" width="10" height="6" rx="2"/><rect x="28" y="4" width="10" height="6" rx="2"/><rect x="2" y="14" width="10" height="6" rx="2"/>`,grid:N`<rect x="2" y="4" width="12" height="6" rx="2"/><rect x="16" y="4" width="12" height="6" rx="2"/><rect x="30" y="4" width="12" height="6" rx="2"/><rect x="2" y="14" width="12" height="6" rx="2"/><rect x="16" y="14" width="12" height="6" rx="2"/>`,"horizontal-scroll":N`<rect x="2" y="10" width="10" height="6" rx="2"/><rect x="15" y="10" width="10" height="6" rx="2"/><rect x="28" y="10" width="10" height="6" rx="2"/><rect x="41" y="10" width="3" height="6" rx="1"/>`,"vertical-scroll":N`<rect x="16" y="2" width="12" height="6" rx="2"/><rect x="16" y="10" width="12" height="6" rx="2"/><rect x="16" y="18" width="12" height="3" rx="1"/>`},m=l`<div class="chip-area-top">
        ${this._renderPositionGrid("chip_area_position",pe.chip_area_position)}
        <div class="chip-area-layout">
          <div class="grid-picker-label">${o(b.chip_area_layout)}</div>
          <div class="layout-picker" role="radiogroup">
            ${E.chip_area_layout.map(_=>l`<button
                  type="button"
                  role="radio"
                  class=${a===_.value?"active":""}
                  data-field="chip_area_layout"
                  data-value=${_.value}
                  @click=${this._onSegmentedFieldSelect}
                >
                  <svg viewBox="0 0 44 24" aria-hidden="true">
                    ${g[_.value]}
                  </svg>
                  <span>${o(_.label)}</span>
                </button>`)}
          </div>
        </div>
      </div>
      ${i?this._renderSlider("chip_area_columns",b.chip_area_columns,1,12,1):""}
      ${n?this._renderSlider("chip_area_scroll_count",b.chip_area_scroll_count,1,10,1):""}
      <div class="settings-group">
        <div class="settings-group-label">${o(b.chip_style)}</div>
        <div class="segmented" role="radiogroup" aria-label=${o("Chip style")}>
          ${[{value:"inline",label:"Inline"},{value:"stacked",label:"Stacked"},{value:"vertical",label:"Vertical"}].map(_=>l`<button
                type="button"
                role="radio"
                class=${c===_.value?"active":""}
                data-field="chip_style"
                data-value=${_.value}
                @click=${this._onSegmentedFieldSelect}
              >
                ${o(_.label)}
              </button>`)}
        </div>
      </div>
      <div class="settings-group">
        <div class="settings-group-label">${o("Chip background")}</div>
        <div class="segmented" role="radiogroup" aria-label=${o("Background")}>
          <button
            type="button"
            role="radio"
            class=${h?"":"active"}
            data-bg-mode="off"
            @click=${this._onChipAreaBackgroundModeSelect}
          >
            ${o("Off")}
          </button>
          ${[{value:"frosted",label:"Frosted"},{value:"contrast",label:"Contrast"},{value:"theme",label:"Theme"}].map(_=>l`<button
                type="button"
                role="radio"
                class=${h&&d===_.value?"active":""}
                data-bg-mode=${_.value}
                @click=${this._onChipAreaBackgroundModeSelect}
              >
                ${o(_.label)}
              </button>`)}
        </div>
        <div class="composite-helper">${o(A.card_background_style)}</div>
      </div>`,w=l`<div class="settings-group">
        <div class="section-title">${o("Size")}</div>
        <div class="css-field-row cols-2">
          ${p("chip_area_width",b.chip_area_width,"auto")}
          ${n?p("chip_area_height",b.chip_area_height,"auto"):""}
        </div>
      </div>
      <div class="settings-group">
        <div class="section-title">${o("Arrangement")}</div>
        <div class="field-group">
          ${this._renderToggleGroup([{key:"chip_area_grouped",label:b.chip_area_grouped},...n?[{key:"chip_area_full_width",label:b.chip_area_full_width}]:[]])}
          ${e.chip_area_grouped===!0?this._renderToggleGroup([{key:"chip_area_separator",label:b.chip_area_separator}]):""}
        </div>
        <div class="settings-group-label">${o("Content alignment")}</div>
        <div
          class="segmented"
          role="radiogroup"
          aria-label=${o("Content alignment")}
          style="flex-wrap:nowrap"
        >
          ${E.chip_area_align.map(_=>l`<button
                type="button"
                role="radio"
                class=${s===_.value?"active":""}
                data-field="chip_area_align"
                data-value=${_.value}
                @click=${this._onSegmentedFieldSelect}
              >
                ${o(_.label)}
              </button>`)}
        </div>
      </div>
      <div class="settings-group">
        <div class="section-title">${o("Gaps")}</div>
        <div class="css-field-row cols-2">
          ${p("chip_area_gap",b.chip_area_gap,"8px")}
          ${p("chip_area_padding",b.chip_area_padding,"0")}
        </div>
        <div class="css-field-row cols-2">
          ${p("chip_gap",b.chip_gap,"6px")}
          ${p("chip_text_gap",b.chip_text_gap,"0.35em")}
        </div>
      </div>
      <div class="settings-group">
        <div class="section-title">${o("Sizes")}</div>
        <div class="css-field-row cols-2">
          ${p("chip_text_size",b.chip_text_size,"auto")}
          ${p("chip_label_size",b.chip_label_size,"auto")}
        </div>
        <div class="css-field-row cols-2">
          ${p("chip_icon_size",b.chip_icon_size,"auto")}
          ${p("chip_icon_padding",b.chip_icon_padding,"auto")}
        </div>
        <div class="css-field-row cols-2">
          ${p("chip_padding",b.chip_padding,"auto")}
        </div>
      </div>
      <div class="settings-group">
        <div class="section-title">${o("Colors")}</div>
        <div class="settings-group-label">${o(b.chip_icon_background)}</div>
        <div
          class="segmented"
          role="radiogroup"
          aria-label=${o(b.chip_icon_background)}
        >
          ${[{value:void 0,label:"Default"},{value:!0,label:"On"},{value:!1,label:"Off"}].map(_=>l`<button
                type="button"
                role="radio"
                class=${e.chip_icon_background===_.value||_.value===void 0&&e.chip_icon_background===void 0?"active":""}
                data-field="chip_icon_background"
                data-value=${_.value===void 0?"":String(_.value)}
                data-value-type=${_.value===void 0?"empty":"boolean"}
                @click=${this._onSegmentedFieldSelect}
              >
                ${o(_.label)}
              </button>`)}
        </div>
        ${this._renderGlobalColorPicker("chip_background_color","Background color (all chips)")}
        ${this._renderGlobalColorPicker("chip_icon_background_color","Icon background color (all chips)")}
        ${e.chip_area_grouped===!0&&e.chip_area_background===!0?this._renderGlobalColorPicker("chip_area_background_color","Container background color"):""}
      </div>`,x=this._config&&this._config.weather_entity||"",S=[{label:"Temperature",chip:{entity:x,attribute:"temperature",icon:"mdi:thermometer"}},{label:"Humidity",chip:{entity:x,attribute:"humidity",icon:"mdi:water-percent"}},{label:"Wind",chip:{entity:x,attribute:"wind_speed",icon:"mdi:weather-windy"}},{label:"Rain chance",chip:{entity:x,forecast:"daily",attribute:"precipitation_probability",icon:"mdi:umbrella-outline"}},{label:"Tomorrow",chip:{entity:x,forecast:"daily",forecast_offset:1,attribute:"temperature",sub_value_attribute:"templow",icon:"weather"}}];return l`${this._formData.card_layout&&!t.length?l`<div class="info">${o("The card shows the chips of its layout.")}</div>`:this._formData.card_layout&&!this._ownChips().length?l`<div class="info layout-chips-list">${o("These are the chips of the layout. Your first change makes them your own chips.")}</div>`:this._formData.card_layout&&this._formData.layout_chips===!0?l`<div class="info">${o("The card also shows the chips of its layout, before your own.")}</div>`:""}
      <div class="sensor-list ${this._ownChips().length?"":"from-layout"}" title=${this._ownChips().length?"":o("From the layout")}>
        ${t.map((_,k)=>this._renderChipRow(_,k,t.length))}
      </div>
      <button type="button" class="add-chip-btn" @click=${this._addChip}>
        <ha-icon icon="mdi:plus"></ha-icon> <span>${o("Add chip")}</span>
      </button>
      ${x?l`<div class="quick-add">
            <span class="quick-add-label">${o("Quick add:")}</span>
            ${S.map(_=>l`<button
                  type="button"
                  class="quick-add-btn"
                  @click=${()=>this._addQuickChip({name:o(_.label),..._.chip})}
                >
                  <ha-icon icon="mdi:plus"></ha-icon>${o(_.label)}
                </button>`)}
          </div>`:""}
      ${this._renderGroup(this._hasAreaTwo()?"Chip area 1":"Chip area",l`${this._renderIntro("chip_area","Where the chips sit and how they line up: in a row, in a grid with columns or as a strip that scrolls. Style, size and background apply to all chips; single chips can change them under Look.","chips.html#row-options")}${m}`)}
      ${this._hasAreaTwo()?this._renderGroup("Chip area 2",l`${this._renderIntro("chip_area_2","A second place for chips with its own position and layout, for example the values at the top and the forecast at the bottom. A chip moves here under Position.","chips.html#chip-area-2")}${this._renderAreaTwo(g)}`):l`<button type="button" class="add-card-btn add-area-two" @click=${this._addAreaTwo}>
            <ha-icon icon="mdi:plus"></ha-icon>
            <span>${o("Add second chip area")}</span>
          </button>`}
      ${this._renderGroup("Temperature curve",l`${this._renderIntro("forecast_curve","Draws the temperature as a curve over the forecast chips of a chip area that show the temperature, at least two of them.","chips.html#forecast-curve")}${this._curveUsable()?this._renderForm([{name:"forecast_curve",selector:{select:{mode:"dropdown",options:C(E.forecast_curve)}}}]):l`<div class="info curve-unused">
                  ${o("Not shown on this card: the curve needs at least two forecast chips with the temperature in a chip row, like the next hours of the Panel layout.")}
                </div>
                <ha-form
                  .hass=${this.hass}
                  .data=${this._formData}
                  .schema=${[{name:"forecast_curve",selector:{select:{mode:"dropdown",options:C(E.forecast_curve)}}}]}
                  .computeLabel=${this._computeLabel}
                  .disabled=${!0}
                  @value-changed=${this._valueChanged}
                ></ha-form>`}
          ${this._formData.forecast_curve&&this._curveUsable()?this._renderSlider("forecast_curve_height",o(b.forecast_curve_height),24,120,2,o(A.forecast_curve_height)):""}`)}
      ${this._renderDisclosure("Fine tuning (gaps, sizes, colors)",w)}
      <div class="tip-box">
        <ha-icon icon="mdi:lightbulb-outline"></ha-icon>
        <span
          >${o("SVG icons:")}
          <a
            href="${Gt}docs/guides.html#weather-icons"
            target="_blank"
            rel="noopener"
            >${o("How to add them")}</a
          ></span
        >
      </div>`}_addQuickChip(e){let t=[...this._getChips(),e];this._expandedChip=null,this._commitChips(t)}_renderPerformancePanel(){let e=ce,t=this._config||{},a=["perf_fps","animation_speed","bird_animation_speed","star_animation_speed","perf_cloud_quality","perf_effects","perf_fauna","perf_dpr","fauna_bird_density","fauna_plane_density","fauna_bird_flock_size","fauna_birds_at_night"],i=typeof t.perf_mode=="string"&&e[t.perf_mode]?t.perf_mode:"default",n=e[i],s=g=>{let m=t[g]!==void 0?t[g]:n[g],w=typeof m=="number"?m:parseFloat(m);return Number.isFinite(w)?w:n[g]},c=["low","default","ultra"].find(g=>a.every(m=>s(m)===e[g][m]))||"custom",d=g=>{this._patch({perf_mode:g},{strip:[...a,"fauna_birds","fauna_planes"]})},h={perf_fps:{20:"Battery saver",30:"Balanced",60:"Maximum smoothness"},perf_cloud_quality:{.5:"Simple clouds",1:"Moderate detail",1.5:"Detailed clouds",2:"Maximum detail"},perf_effects:{0:"The weather only, without extra effects",1:"Haze, ground mist, sun rays, fog banks, shooting stars and comets",2:"Plus more comets, clouds lit by the sun and more wind lines"},perf_dpr:{.5:"Low resolution",1:"Standard resolution",1.5:"Sharp rendering",2:"Native resolution"}},p=(g,m,w)=>{let x=s(g),S=h[g]&&h[g][x]||"";return l`<div class="settings-group">
        <div class="settings-group-label">${o(m)}</div>
        <div class="segmented" role="radiogroup" aria-label=${o(m)}>
          ${w.map(_=>l`<button
                type="button"
                role="radio"
                class=${x===_.value?"active":""}
                data-field=${g}
                data-value=${String(_.value)}
                data-value-type="number"
                @click=${this._onSegmentedFieldSelect}
              >
                ${o(_.label)}
              </button>`)}
        </div>
        ${S?l`<div class="composite-helper">${o(S)}</div>`:""}
      </div>`};return l`${this._renderIntro("performance","\u201CLow\u201D saves battery and helps older tablets, \u201CUltra\u201D shows everything at full quality. Every effect can be switched off on its own under Sky & weather; anything that is off costs nothing.","effects.html#performance")}
      <div class="grid-picker">
        <div class="grid-picker-label">${o(b.perf_mode)}</div>
        <div class="segmented">
          ${[{v:"low",l:"Low"},{v:"default",l:"Default"},{v:"ultra",l:"Ultra"}].map(g=>l`<button
                type="button"
                class=${c===g.v?"active":""}
                @click=${()=>d(g.v)}
              >
                ${o(g.l)}
              </button>`)}
        </div>
        <div class="composite-helper">
          ${o(c==="custom"?"Custom: you changed values of the preset.":A.perf_mode)}
        </div>
      </div>
      ${this._renderGroup("Graphics",l`${p("perf_fps",b.perf_fps,[{value:20,label:"20"},{value:30,label:"30"},{value:60,label:"60"}])}
        ${p("perf_cloud_quality",b.perf_cloud_quality,[{value:.5,label:"Low"},{value:1,label:"Medium"},{value:1.5,label:"High"},{value:2,label:"Ultra"}])}
        ${p("perf_effects",b.perf_effects,[{value:0,label:"Off"},{value:1,label:"Default"},{value:2,label:"Ultra"}])}
        ${p("perf_dpr",b.perf_dpr,[{value:.5,label:"Low"},{value:1,label:"Medium"},{value:1.5,label:"High"},{value:2,label:"Full"}])}`)}
      ${this._renderGroup("Animation",this._renderSlider("animation_speed",o(b.animation_speed),0,3,.1,o(A.animation_speed)))}`}_onFaunaToggle(e){let t=this._ds(e,"fauna"),a=e.target.checked===!0,i=this._config||{},n=parseInt(i.perf_fauna,10),s=Number.isFinite(n)?n:we(i).perf_fauna,c=s>=1&&i.fauna_birds!==!1,d={},h=[];if(t==="birds")a?(h.push("fauna_birds"),s<1&&(d.perf_fauna=1)):d.fauna_birds=!1;else if(t==="planes")a?(h.push("fauna_planes"),s<2&&(d.perf_fauna=2,c||(d.fauna_birds=!1))):d.fauna_planes=!1;else return;this._patch(d,{strip:h})}_renderSwitch(e,t){let a=this._formData[e],i=t?a!==!1:a===!0,n=A[e];return l`<label class="toggle-row">
      <span class="toggle-text"
        ><span>${o(b[e]||e)}</span>${n?l`<span class="toggle-helper">${o(n)}</span>`:""}</span
      >
      <ha-switch
        data-key=${e}
        .checked=${i}
        @change=${this._onToggleGroupChange}
      ></ha-switch>
    </label>`}_areaTwo(){let e=this._config&&this._config.chip_area_2;return e&&typeof e=="object"&&!Array.isArray(e)?{...e}:{}}_curveUsable(){return Pt(Qe(this._config||{}).chips)}_hasAreaTwo(){return this._config&&this._config.chip_area_2||this._layoutValues().chip_area_2&&this._ownChips().length===0?!0:this._getChips().some(e=>he(e)===2&&String(e.position||"").toLowerCase()!=="custom")}_setAreaTwo(e,t){let a=this._config&&this._config.chip_area_2?this._areaTwo():{...this._layoutValues().chip_area_2||{}};t==null||t===""||t===!1?delete a[e]:a[e]=t,this._patch({chip_area_2:Object.keys(a).length?a:{position:de}})}_addAreaTwo=()=>{this._patch({chip_area_2:{position:de}})};_removeAreaTwo=()=>{let e=this._getChips().map(t=>{if(t.area===void 0)return t;let a={...t};return delete a.area,a});this._patch(e.length?{chips:e}:{},{strip:["chip_area_2"]})};_renderAreaTwo(e){let t=!(this._config&&this._config.chip_area_2)&&!!this._layoutValues().chip_area_2,a=t?{...this._layoutValues().chip_area_2}:this._areaTwo(),i=Qt.chip_area_position,n=String(a.position||de),s=i.reverseMap[n]||n,c=String(a.layout||M.chip_area_layout),d=String(a.style||this._formData.chip_style||M.chip_style),h=a.background===!0?String(a.background_style||this._formData.card_background_style||M.card_background_style):"off",p=(g,m,w,x="text")=>l`<div class="css-field">
        <span class="css-field-label">${o(m)}</span>
        <input
          type=${x}
          min="1"
          placeholder=${w}
          data-area-key=${g}
          .value=${a[g]!==void 0?String(a[g]):""}
          @change=${S=>{let _=S.target.value.trim(),k=x==="number"?parseInt(_,10):_;this._setAreaTwo(g,x==="number"?Number.isFinite(k)&&k>0?k:void 0:_)}}
        />
      </div>`;return l`<div class="composite-helper">
        ${o("Chips with Chip area 2 in their Position tab sit here, with this place and look.")}
        ${t?l` ${o("Grey values come from the layout.")}`:""}
      </div>
      <div class=${t?"from-layout-area":""}>
      <div class="chip-area-top">
        <div class="grid-picker">
          <div class="grid-picker-label">${o(b.chip_area_position)}</div>
          <div class="grid-3x3 area-two-grid" role="radiogroup" aria-label=${o(b.chip_area_position)}>
            ${i.cellsFlat.map(g=>g===null?l`<div class="grid-cell empty"></div>`:l`<button
                    type="button"
                    role="radio"
                    class="grid-cell ${s===g?"active":""}"
                    ?disabled=${i.disabledSet.has(g)}
                    title=${g}
                    aria-label=${g}
                    data-value=${i.valueMap[g]||g}
                    @click=${()=>this._setAreaTwo("position",i.valueMap[g]||g)}
                  ></button>`)}
          </div>
        </div>
        <div class="chip-area-layout">
          <div class="grid-picker-label">${o(b.chip_area_layout)}</div>
          <div class="layout-picker area-two-layout" role="radiogroup">
            ${E.chip_area_layout.map(g=>l`<button
                  type="button"
                  role="radio"
                  class=${c===g.value?"active":""}
                  data-value=${g.value}
                  @click=${()=>this._setAreaTwo("layout",g.value===M.chip_area_layout?void 0:g.value)}
                >
                  <svg viewBox="0 0 44 24" aria-hidden="true">${e[g.value]}</svg>
                  <span>${o(g.label)}</span>
                </button>`)}
          </div>
        </div>
      </div>
      <div class="css-field-row cols-2">
        ${c==="grid"?p("columns","Columns","1","number"):""}
        ${c.endsWith("scroll")?p("scroll_count","Visible chips","auto","number"):""}
        ${p("gap","Gap","8px")}
      </div>
      <div class="settings-group">
        <div class="settings-group-label">${o(b.chip_style)}</div>
        <div class="segmented area-two-style" role="radiogroup" aria-label=${o("Chip style")}>
          ${[{value:"inline",label:"Inline"},{value:"stacked",label:"Stacked"},{value:"vertical",label:"Vertical"}].map(g=>l`<button
                type="button"
                role="radio"
                class=${d===g.value?"active":""}
                data-value=${g.value}
                @click=${()=>this._setAreaTwo("style",g.value)}
              >
                ${o(g.label)}
              </button>`)}
        </div>
      </div>
      <div class="settings-group">
        <div class="settings-group-label">${o("Chip background")}</div>
        <div class="segmented area-two-bg" role="radiogroup" aria-label=${o("Background")}>
          ${[{value:"off",label:"Off"},{value:"frosted",label:"Frosted"},{value:"contrast",label:"Contrast"},{value:"theme",label:"Theme"}].map(g=>l`<button
                type="button"
                role="radio"
                class=${h===g.value?"active":""}
                data-value=${g.value}
                @click=${()=>{let m=this._config&&this._config.chip_area_2?this._areaTwo():{...this._layoutValues().chip_area_2||{}};g.value==="off"?(delete m.background,delete m.background_style):(m.background=!0,m.background_style=g.value),this._patch({chip_area_2:Object.keys(m).length?m:{position:de}})}}
              >
                ${o(g.label)}
              </button>`)}
        </div>
      </div>
      </div>
      <button type="button" class="add-card-btn remove-area-two" @click=${this._removeAreaTwo}>
        <ha-icon icon="mdi:minus"></ha-icon>
        <span>${o("Remove second chip area")}</span>
      </button>`}_renderGroup(e,t){return l`<div class="editor-group">
      <div class="editor-group-title">${o(e)}</div>
      ${t}
    </div>`}_renderIntro(e,t,a){let i=!!(this._helpOpen&&this._helpOpen[e]);return l`<div class="help-row">
        <button
          type="button"
          class="help-btn ${i?"active":""}"
          data-help=${e}
          aria-expanded=${i?"true":"false"}
          @click=${this._onHelpToggle}
        >
          <ha-icon icon="mdi:information-outline"></ha-icon>
          <span>${o("Help")}</span>
        </button>
      </div>
      ${i?l`<div class="help-box">
            ${o(t)}
            ${(Array.isArray(a)?a:a?[[a,"More in the docs"]]:[]).map(([n,s])=>l` <a href="${Gt}docs/${n}" target="_blank" rel="noopener"
                    >${o(s)} →</a
                  >`)}
          </div>`:""}`}_onHelpToggle(e){let t=this._ds(e,"help");t&&(this._helpOpen={...this._helpOpen||{},[t]:!this._helpOpen?.[t]},this.requestUpdate())}_section(e,t,a,i,n){return l`<details
      class="section"
      data-section=${e}
      ?open=${this._openSection===e}
      @toggle=${this._onSectionToggle}
    >
      <summary>
        <span class="section-icon"><ha-icon icon=${t}></ha-icon></span>
        <span class="section-text">
          <span class="section-name">${o(a)}</span>
          <span class="section-sub">${o(i)}</span>
        </span>
        <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
      </summary>
      <div class="section-body">
        ${qt[e]?this._renderIntro(e,...qt[e]):""}${n}
      </div>
    </details>`}_onSectionToggle(e){let t=this._ds(e,"section");t&&(e.currentTarget.open?this._openSection=t:this._openSection===t&&(this._openSection=null))}_renderLayoutsPanel(){let e=this._formData.card_layout||"",t=[{value:"standard",title:"Standard",desc:"A big temperature, the condition and a quiet row with humidity, wind and tomorrow",art:N`<rect class="lt-card" x="2" y="4" width="44" height="28" rx="4"/><circle class="lt-sun" cx="37" cy="11" r="3.5"/><rect x="7" y="9" width="14" height="6" rx="1.5"/><rect x="7" y="17" width="10" height="2.5" rx="1"/><rect x="7" y="25" width="9" height="3" rx="1.5"/><rect x="18" y="25" width="9" height="3" rx="1.5"/><rect x="29" y="25" width="9" height="3" rx="1.5"/>`},{value:"compact",title:"Compact",desc:"One slim strip with the temperature, the condition and two values",art:N`<rect class="lt-card" x="2" y="11" width="44" height="14" rx="4"/><circle class="lt-sun" cx="9" cy="18" r="3"/><rect x="15" y="15" width="10" height="6" rx="1.5"/><rect x="29" y="16.5" width="6" height="3" rx="1.5"/><rect x="37" y="16.5" width="6" height="3" rx="1.5"/>`},{value:"wide",title:"Wide",desc:"The weather now on the left, values and tomorrow in two columns on the right. Needs a wide spot",art:N`<rect class="lt-card" x="1" y="7" width="46" height="22" rx="4"/><circle class="lt-sun" cx="8" cy="13" r="2.5"/><rect x="5" y="18" width="11" height="5" rx="1.5"/><rect x="22" y="12" width="4" height="12" rx="1.5"/><rect x="28" y="12" width="4" height="12" rx="1.5"/><rect x="34" y="12" width="4" height="12" rx="1.5"/><rect x="40" y="12" width="4" height="12" rx="1.5"/>`},{value:"home",title:"Home",desc:"A house with the weather beside it, the bundled one or yours, a wind ring and a frosted bar for values like your rooms",art:N`<rect class="lt-card" x="2" y="4" width="44" height="28" rx="4"/><path class="lt-sun" d="M26 21 L33 14 L40 21 L40 27 L26 27 Z"/><circle cx="40" cy="9" r="3.2" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="1 1"/><rect x="6" y="18" width="10" height="6" rx="1.5"/><rect x="6" y="26" width="7" height="2" rx="1"/><rect x="24" y="28.5" width="18" height="2.5" rx="1.25"/>`},{value:"panel",title:"Panel",desc:"A tall card: the weather on top, tiles with values and the next hours under a soft curve. Needs a tall spot",art:N`<rect class="lt-card" x="11" y="1" width="26" height="34" rx="3.5"/><rect x="14" y="4" width="7" height="4" rx="1"/><rect x="28" y="4" width="6" height="2" rx="1"/><rect x="14" y="11" width="9.5" height="5" rx="1.2"/><rect x="24.5" y="11" width="9.5" height="5" rx="1.2"/><rect x="14" y="17.5" width="9.5" height="5" rx="1.2"/><rect x="24.5" y="17.5" width="9.5" height="5" rx="1.2"/><path d="M15 27 Q20 25 24 27 T33 27" fill="none" stroke="currentColor" stroke-width="0.9"/><rect x="14" y="29.5" width="3" height="3" rx="1"/><rect x="19.5" y="29.5" width="3" height="3" rx="1"/><rect x="25" y="29.5" width="3" height="3" rx="1"/><rect x="30.5" y="29.5" width="3" height="3" rx="1"/>`},{value:"",title:"Free",desc:"No finished look: you choose chips, sizes and positions yourself",art:N`<rect class="lt-card lt-dashed" x="2" y="4" width="44" height="28" rx="4"/><rect x="10" y="11" width="28" height="2" rx="1"/><circle cx="17" cy="12" r="2.5"/><rect x="10" y="17" width="28" height="2" rx="1"/><circle cx="30" cy="18" r="2.5"/><rect x="10" y="23" width="28" height="2" rx="1"/><circle cx="22" cy="24" r="2.5"/>`}];return l`${this._renderIntro("layouts","Each layout is a finished look for one kind of spot: Standard for a normal column, Compact as a slim strip, Wide for a broad spot, Home with a house, the bundled one or yours, Panel as a tall wall panel with the next hours.","appearance.html#card-layouts")}
      <div class="layout-tiles" role="radiogroup" aria-label=${o(b.card_layout)}>
        ${t.map(a=>l`<button
              type="button"
              role="radio"
              aria-checked=${e===a.value?"true":"false"}
              class="layout-tile ${e===a.value?"active":""}"
              data-field="card_layout"
              data-value=${a.value}
              data-value-type=${a.value?"string":"empty"}
              @click=${this._onSegmentedFieldSelect}
            >
              <span class="layout-art"
                ><svg viewBox="0 0 48 36" aria-hidden="true">${a.art}</svg></span
              >
              <span class="layout-text">
                <span class="layout-name">${o(a.title)}</span>
                <span class="layout-desc">${o(a.desc)}</span>
              </span>
              ${e===a.value?l`<ha-icon class="layout-check" icon="mdi:check-circle"></ha-icon>`:""}
            </button>`)}
      </div>
      ${this._renderLayoutNotices(e)}
      <div class="tip-box">
        <ha-icon icon="mdi:lightbulb-outline"></ha-icon>
        <span
          >${o("Picking a layout resets your own values for its look: size, image placement and the chip row. Your chips stay. Values you change afterwards win over the layout.")}</span
        >
      </div>`}_renderLayoutNotices(e){let t=this._layoutSwitch,a=t&&t.layout===e?t:null,i=this._config||{},n=e&&!a&&this._ownChips().length>0&&i.layout_chips!==!0,s=(h,p,g)=>l`<button type="button" class="inline-action-btn ${g?"secondary":""}" @click=${p}>
        ${o(h)}
      </button>`,c={arranged:"Your chips were arranged in the layout's chip row. The layout adds no chips of its own.",layout:"The card now shows the chips of the layout.",kept:"Your own chips stay as they are. The layout adds no chips of its own."},d=[];return a&&a.reset===1?d.push(o("One own value was reset so the layout looks as intended.")):a&&a.reset>1&&d.push(o("{n} own values were reset so the layout looks as intended.",{n:a.reset})),a&&a.chips&&d.push(o(c[a.chips])),a&&(a.chips==="kept"||a.chips==="arranged")&&Object.keys(this._layoutValues()).some(h=>h.startsWith("wind_compass"))&&d.push(o("The wind compass stays as it was before the layout.")),l`${d.length?l`<div class="info inline-action layout-reset">
            <span>${d.map((h,p)=>l`${p?l`<br />`:""}${h}`)}</span>
            <span class="inline-action-btns">
              ${s("Undo",this._undoLayoutSwitch)} ${a.chips?s("Change",this._askAboutChips,!0):""}
            </span>
          </div>`:""}
      ${a&&a.ask==="keep"?l`<div class="info inline-action layout-ask" data-step="keep">
            <span>${o("Keep your own chips? With them the layout adds no chips or wind compass of its own. Without them the card shows the layout with its chips.")}</span>
            <span class="inline-action-btns">
              ${s("Keep",this._keepOwnChips)} ${s("Use the layout's chips",this._dropOwnChips,!0)}
            </span>
          </div>`:""}
      ${a&&a.ask==="arrange"?l`<div class="info inline-action layout-ask" data-step="arrange">
            <span
              >${o("Arrange them for the layout? Your chips move into the layout's chip row and take its look. Without arranging they stay exactly where they are.")}</span
            >
            <span class="inline-action-btns">
              ${s("Arrange",this._arrangeOwnChips)} ${s("Keep positions",this._keepChipPositions,!0)}
            </span>
          </div>`:""}
      ${n?l`<div class="info inline-action layout-chips">
            <span>${o("Your own chips replace the chips of this layout.")}</span>
            ${s("Change",this._askAboutChips)}
          </div>`:""}`}_panel(e,t,a,i,n){return l`<ha-expansion-panel
      outlined
      data-panel=${e}
      .expanded=${this._openPanel===e}
      @expanded-changed=${this._onPanelExpandedChanged}
    >
      <div slot="header" class="panel-header">
        <ha-icon icon=${t}></ha-icon>
        <div class="panel-title">
          <span>${o(a)}</span>
          <span class="panel-sub">${o(i)}</span>
        </div>
      </div>
      ${n}
    </ha-expansion-panel>`}_precipitationSensors(){let e=this.hass&&this.hass.states||{},t=this._config&&this._config.precipitation_entity||"",a=this._precipCache;if(a&&a.states===e&&a.current===t)return a.list;let i=Object.keys(e).filter(n=>n.startsWith("sensor.")&&hi(e[n]&&e[n].attributes&&e[n].attributes.unit_of_measurement));return t&&!i.includes(t)&&i.push(t),this._precipCache={states:e,current:t,list:i},i}_ownSensors(e){let t=this.hass&&this.hass.states||{},a=this._config&&this._config[e]||"";this._ownSensorCache=this._ownSensorCache||{};let i=this._ownSensorCache[e];if(i&&i.states===t&&i.current===a)return i.list;let n=Yt[e],s=Object.keys(t).filter(c=>{if(!c.startsWith("sensor."))return!1;let d=t[c]&&t[c].attributes||{};return n(String(d.unit_of_measurement||"").trim(),d.device_class||"",t[c]&&t[c].state)});return a&&!s.includes(a)&&s.push(a),this._ownSensorCache[e]={states:t,current:a,list:s},s}_renderOwnSensors(){let e=["precipitation_entity",...Object.keys(Yt)],t=(a,i)=>({name:a,selector:{entity:{domain:"sensor",include_entities:i}}});return l`<details class="disclosure own-sensors">
      <summary>
        <ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>
        <ha-icon icon="mdi:weather-cloudy-arrow-right"></ha-icon>
        <span>${o("Your own sensors (optional)")}</span>
      </summary>
      <div class="disclosure-body">
        ${this._renderIntro("own_sensors","Each sensor replaces one value of the weather entity: rain sets the amount of rain and snow, wind moves the sky and the compass, temperature, humidity and dew point bring mist, cloud cover and visibility shape the clouds and the haze.","weather-data.html#your-own-sensors")}
        <div class="info">
          ${o("Empty fields and unavailable sensors use the weather entity. The weather itself (sunny, rain, storm) always comes from it.")}
        </div>
        ${this._renderForm(e.map(a=>t(a,a==="precipitation_entity"?this._precipitationSensors():this._ownSensors(a))))}
      </div>
    </details>`}_setColorMode(e){this._valueChanged({stopPropagation(){},detail:{value:{...this._formData,_color_mode:e}}})}_renderSunMoonPanel(){let e=this._formData.celestial_position||"fixed";return l`${this._renderIntro("sun_moon","The sun entity (sun.sun) decides between day and night and provides the elevation for twilight, blue hour and sun rays. With \u201CFixed\u201D the sun or moon stays where you put it.","appearance.html#sun--moon")}
      ${this._renderForm([{name:"sun_entity",selector:{entity:{domain:"sun"}}},{name:"moon_phase_entity",selector:{entity:{domain:"sensor"}}}])}
      ${this._renderGroup("Position & size",l`<div class="settings-group">
            <div class="segmented" role="radiogroup">
              ${[{v:"fixed",l:"Fixed"},{v:"dynamic_sun",l:"Moving sun"},{v:"dynamic_both",l:"Moving sun & moon"}].map(t=>l`<button
                    type="button"
                    role="radio"
                    class=${e===t.v?"active":""}
                    data-field="celestial_position"
                    data-value=${t.v}
                    @click=${this._onSegmentedFieldSelect}
                  >
                    ${o(t.l)}
                  </button>`)}
            </div>
            <div class="composite-helper">
              ${o("\u201CMoving\u201D follows the real position of the sun throughout the day.")}
            </div>
          </div>
          ${e==="fixed"||e==="dynamic_sun"?l`<div class="field-group">
                ${this._renderPositionGrid("celestial_alignment",pe.celestial_alignment)}
                ${this._renderCelestialOffsetPicker()}
              </div>`:""}
          ${this._renderSlider("celestial_size",o(b.celestial_size),20,200,1)}`)}`}_renderCardPanel(){let e=this._formData,t=(e.card_style||"standalone")!=="standalone";return l`${this._section("style","mdi:card-outline","Style & size","With its own sky or as a header, height and padding",l`${this._renderIntro("appearance","In the \u201CImmersive\u201D style the card has no sky or background of its own and works as a dashboard header. Full width and edge fades are only available there.","appearance.html#appearance")}
          ${this._renderCardStyleSegmented()}
          ${this._renderToggleGroup([{key:"card_square",label:b.card_square},{key:"card_hide_text",label:b.card_hide_text}])}`)}
      ${this._section("colors","mdi:palette-outline","Colors","Light or dark look and color filters",l`<div class="settings-group">
            <div class="settings-group-label">${o("Color mode")}</div>
            <div class="segmented" role="radiogroup" aria-label=${o("Color mode")}>
              ${E.color_mode.map(a=>l`<button
                    type="button"
                    role="radio"
                    class=${e._color_mode===a.value?"active":""}
                    @click=${()=>this._setColorMode(a.value)}
                  >
                    ${o(a.short)}
                  </button>`)}
            </div>
            <div class="composite-helper">
              ${o((E.color_mode.find(a=>a.value===e._color_mode)||{}).label||"")}
            </div>
          </div>
          ${e._color_mode==="entity"?this._renderForm([{name:"theme_entity",selector:{entity:{}}}]):""}
          ${this._renderForm([{name:"card_filter_clouds",selector:{select:{mode:"dropdown",options:C(E.card_filter_clouds)}}},{name:"card_filter_sun",selector:{select:{mode:"dropdown",options:C(E.card_filter_sun)}}}])}`)}
      ${this._section("position","mdi:arrange-bring-forward","Position & layers",t?"Full width, edge fades, stacking and offset":"Stacking order and offset",l`${t?this._renderToggleGroup([{key:"card_full_width",label:b.card_full_width},{key:"card_mask_vertical",label:b.card_mask_vertical},{key:"card_mask_horizontal",label:b.card_mask_horizontal}]):""}
          ${this._renderSlider("card_stack_order",o(b.card_stack_order),-10,10,1,o(A.card_stack_order))}
          ${this._renderOffsetPicker()}`)}
      ${this._section("tap","mdi:gesture-tap","Tap action","What happens when the card is tapped",this._renderForm([{name:"card_tap_action",selector:{ui_action:{}}}]))}
      ${this._section("css","mdi:language-css3","Own CSS","Your own styles inside the card",l`${this._renderIntro("css","Works like card_mod, but built in: the styles go straight into the card. Use :host for the whole card, CSS variables such as --awc-bottom-font-size, or the parts like .chip and #chips-row.","appearance.html#own-css")}
          ${this._renderForm([{name:"css",selector:{text:{multiline:!0}}}])}`)}`}_renderSkyPanel(){let e=this._config||{},t=this._formData,a=we(e),i=h=>{let p=typeof e[h]=="number"?e[h]:parseFloat(e[h]);return Number.isFinite(p)?p:a[h]},n=i("perf_effects")<1,s=i("perf_fauna"),c=s>=1&&e.fauna_birds!==!1,d=s>=2&&e.fauna_planes!==!1;return l`${this._section("sun_moon","mdi:theme-light-dark","Sun & moon","Day and night, moon phase, position and size",this._renderSunMoonPanel())}
      ${this._section("light","mdi:weather-sunset-up","Light & clouds","Blue and golden hour, sun rays, haze, mist and frost",l`${n?l`<div class="info">
                ${o("Effect Quality is Off: sun rays, haze, ground mist and frost are not drawn. Blue hour, golden hour and cloud amount still work.")}
              </div>`:""}
          <div class="toggle-group">
            ${["effect_blue_hour","effect_golden_hour","effect_sun_rays","effect_haze","effect_ground_mist","effect_frost","effect_cloud_coverage"].map(h=>this._renderSwitch(h,!0))}
          </div>`)}
      ${this._section("wind","mdi:weather-windy","Wind","Wind lines, leaves and the compass",l`<div class="settings-group">
            <div class="settings-group-label">${o(b.wind_style)}</div>
            <div
              class="segmented"
              role="radiogroup"
              aria-label=${o(b.wind_style)}
            >
              ${[{v:"lines",l:"Wind lines"},{v:"flow",l:"Flow field"},{v:"leaves",l:"Leaves"},{v:"off",l:"Off"}].map(h=>l`<button
                    type="button"
                    role="radio"
                    class=${(e.wind_style||"lines")===h.v?"active":""}
                    data-field="wind_style"
                    data-value=${h.v}
                    @click=${this._onSegmentedFieldSelect}
                  >
                    ${o(h.l)}
                  </button>`)}
            </div>
            <div class="composite-helper">${o(A.wind_style)}</div>
          </div>
          ${e.wind_style==="leaves"?l`<div class="indent">
                ${this._renderSlider("leaf_density",o(b.leaf_density),.25,3,.25)}
              </div>`:""}
          ${this._renderForm([{name:"wind_compass",selector:{select:{mode:"dropdown",options:C(E.wind_compass)}}},...e.wind_compass&&e.wind_compass!=="off"?[{name:"wind_compass_position",selector:{select:{mode:"dropdown",options:C(E.wind_compass_position)}}}]:[]])}
          ${e.wind_compass&&e.wind_compass!=="off"?l`<div class="toggle-group indent">
                ${this._renderSwitch("wind_compass_cardinal",!0)}
                ${this._renderSwitch("wind_compass_degrees",!1)}
                ${this._renderSwitch("wind_compass_speed",!1)}
                ${e.wind_compass!=="pill"?this._renderSwitch("wind_compass_background",!1):""}
              </div>`:""}
          <div class="composite-helper">
            ${o("Wind direction chips can show the compass point too: open the chip under Chips, then Text \u25B8 Value \u25B8 Wind direction as.")}
          </div>`)}
      ${this._section("precip","mdi:weather-snowy-rainy","Rain & snow","How much falls, splashes and snow on the edge",l`${this._renderSlider("rain_density",o(b.rain_density),.25,3,.25,o(A.rain_density))}
          <div class="toggle-group">
            ${this._renderSwitch("effect_rain_splash",!0)}
          </div>
          ${this._renderSlider("snow_density",o(b.snow_density),.25,3,.25,o(A.snow_density))}
          <div class="toggle-group">
            ${this._renderSwitch("effect_snow_edge",!0)}
            ${this._renderSwitch("effect_spill",!1)}
          </div>`)}
      ${this._section("night","mdi:weather-night","Night sky","Stars, shooting stars and comets",l`${n?l`<div class="info">
                ${o("Effect Quality is Off, so there are no shooting stars or comets.")}
              </div>`:""}
          <div class="toggle-group">
            ${this._renderSwitch("effect_shooting_stars",!0)}
          </div>
          ${t.effect_shooting_stars!==!1?l`<div class="indent">
                ${this._renderSlider("shooting_star_rate",o(b.shooting_star_rate),.25,3,.25)}
              </div>`:""}
          <div class="toggle-group">
            ${this._renderSwitch("effect_comets",!0)}
          </div>
          ${t.effect_comets!==!1?l`<div class="indent">
                ${this._renderSlider("comet_rate",o(b.comet_rate),.25,3,.25,o(A.comet_rate))}
              </div>`:""}
          ${this._renderSlider("star_animation_speed",o(b.star_animation_speed),0,2,.1)}`)}
      ${this._section("fauna","mdi:bird","Birds & planes","How often they fly and how fast",l`<div class="sub-box">
            <label class="toggle-row sub-box-head">
              <span
                ><ha-icon icon="mdi:bird"></ha-icon> ${o("Birds")}</span
              >
              <ha-switch
                data-fauna="birds"
                .checked=${c}
                @change=${this._onFaunaToggle}
              ></ha-switch>
            </label>
            ${c?l`${this._renderSlider("fauna_bird_density",o("Frequency"),.5,2,.1)}
                ${this._renderSlider("bird_animation_speed",o("Speed"),0,3,.1,o(A.bird_animation_speed))}
                ${this._renderSlider("fauna_bird_flock_size",o("Birds per flock"),1,20,1)}
                <div class="toggle-group">
                  ${this._renderSwitch("fauna_birds_at_night",!0)}
                </div>`:""}
          </div>
          <div class="sub-box">
            <label class="toggle-row sub-box-head">
              <span
                ><ha-icon icon="mdi:airplane"></ha-icon> ${o("Planes")}</span
              >
              <ha-switch
                data-fauna="planes"
                .checked=${d}
                @change=${this._onFaunaToggle}
              ></ha-switch>
            </label>
            ${d?l`${this._renderSlider("fauna_plane_density",o("Frequency"),.5,2,.1)}
                ${this._renderSlider("fauna_plane_speed",o("Speed"),.25,3,.05,o(A.fauna_plane_speed))}`:""}
          </div>`)}
      ${this._section("seasons","mdi:pine-tree","Seasons","Christmas, New Year's Eve, Halloween and meteor nights",l`${this._renderForm([{name:"seasonal",selector:{select:{mode:"dropdown",options:C(E.seasonal)}}}])}
          ${t.seasonal&&t.seasonal!=="off"?l`${this._renderForm([{name:"seasonal_lights_style",selector:{select:{mode:"dropdown",options:C(E.seasonal_lights_style)}}}])}
                <div class="toggle-group">
                  ${["seasonal_lights","seasonal_flyovers","seasonal_star","seasonal_fireworks","seasonal_meteors"].map(h=>this._renderSwitch(h,!0))}
                </div>
                ${t.seasonal_meteors!==!1&&(t.effect_shooting_stars===!1||n)?l`<div class="info">
                      ${o("Meteor nights need the shooting stars under Night sky, a dark theme and Effect Quality 1 or higher.")}
                    </div>`:""}`:""}`)}
`}_renderImagePanel(){let e=this._formData,t=g=>g&&String(g).trim().toLowerCase()!=="none"?g:"",a=g=>l`<div class="image-thumb">
        <div
          class="image-thumb-pic ${t(e[g])?"has":""}"
          style=${t(e[g])?`background-image:url("${Ae(e[g])}")`:""}
        >
          ${t(e[g])?"":o("No image")}
        </div>
        ${this._renderClearableText(g)}
      </div>`,[i,n]=(e.image_alignment||"top-right").split("-"),s=i==="top"?"top":i==="bottom"?"bottom":"middle",c=(n||i)==="left"?"left":(n||i)==="right"?"right":"center",d=parseFloat(e.image_scale),h=Math.max(0,Math.min(200,Number.isFinite(d)?d:100)),p=t(e.image_day)||t(e.image_night)||(e.image_folder?jt(e.image_folder,e.image_folder_type,"sunny",!1)[0]:"")||(Ye(this._config)?Ke("").image_day:"");return l`${this._renderIntro("image","Put your images in /config/www/ and enter them as /local/house-day.png. Transparent PNGs look best. Without a night image the day image is used.","images.html#custom-images")}
      ${String(e.card_layout||"").toLowerCase()==="home"&&!xe(e)&&String(e.image_day||"").trim().toLowerCase()!=="none"?l`<div class="info">${o("Home shows the house that comes with the card, wet in the rain and snowy in the snow, until you enter your own picture. Enter none as the day image for no picture.")}</div>`:""}
      <div class="image-thumbs">
        ${a("image_day")} ${a("image_night")}
      </div>
      ${p?this._section("image_time","mdi:theme-light-dark","Day & night","When the night image shows, and the fade between images",l`${this._renderForm([{name:"image_night_source",selector:{select:{mode:"dropdown",options:C(E.image_night_source)}}}])}
              ${this._renderSlider("image_transition",o(b.image_transition),0,5,.1,o(A.image_transition))}`):""}
      ${p?this._section("image_place","mdi:image-move","Placement","Where the image sits and how big it is",l`<div class="image-place">
                ${this._renderPositionGrid("image_alignment",pe.image_alignment)}
                <div class="image-preview" aria-hidden="true">
                  <div
                    class="image-preview-img v-${s} h-${c}"
                    style="height:${h}%;background-image:url(&quot;${Ae(p)}&quot;)"
                  ></div>
                </div>
              </div>
              ${this._renderSlider("image_scale",o(b.image_scale),0,200,1,o(A.image_scale))}
              ${this._renderSlider("image_max_width",o(b.image_max_width),0,100,1,o(A.image_max_width))}
              ${this._renderImageOffsetPicker()}`):""}
      ${this._section("image_folder","mdi:folder-image","Pictures by weather","A folder with one picture per weather state",l`${this._renderIntro("image_folder","Name the pictures after the weather state: sunny, partlycloudy, cloudy, fog, rainy, pouring, lightning, lightning-rainy, snowy, snowy-rainy, hail, windy, clear-night, exceptional. Add -night for the night picture, like rainy-night. A missing picture falls back to a close one (pouring to rainy) and then to the images above. Every missing file shows once as a 404 in the browser console.","images.html#image-folder")}
          ${this._renderForm([{name:"image_folder",selector:{text:{}}},...e.image_folder?[{name:"image_folder_type",selector:{select:{mode:"dropdown",options:E.image_folder_type}}}]:[]])}`)}
      ${this._section("image_states","mdi:image-multiple-outline","Images by state","Other pictures for snow, rain or an open door",this._renderImageStatesPanel())}
`}_renderImageStatesPanel(){let t=this._formData.status_entity?this._renderGroup("Status entity",l`<div class="status-sentence">
              ${o("When this entity is on, open or home, the card shows other images:")}
            </div>
            ${this._renderForm(this._imageStatusSchema())}
            <div class="composite-helper">
              ${o("Checked before the list below.")}
            </div>`):"";return l`${this._renderIntro("image_states","Show another picture while an entity has a certain state, for example snow on the roof, a wet house in the rain or the open garage door. The first entry that matches wins; without a match the normal images stay.","images.html#image-conditions")}
      ${t}
      ${this._renderImageConditions()}`}_renderCardsPanel(){return l`${this._renderIntro("cards","Add any Home Assistant card, for example an entities or history card. The cards are shown on top of the sky. Grids and stacks work too.","appearance.html#embedded-cards")}
      ${this._renderPositionGrid("custom_cards_position",pe.custom_cards_position)}
      ${this._renderCustomCardsEditor()}
      ${this._renderDisclosure("Advanced options",this._renderClearableText("custom_cards_css_class"))}`}_renderChipsPanel(){return this._formData.card_hide_text===!0?l`<div class="info inline-action">
        <span
          >${o("Chips are hidden by Hide all text under Card, Style & size. Your settings are kept.")}</span
        >
        <button
          type="button"
          class="inline-action-btn"
          data-field="card_hide_text"
          @click=${this._onClearFieldClick}
        >
          ${o("Show again")}
        </button>
      </div>`:l`${this._renderIntro("chips","A chip shows one value, for example the temperature, the wind or tomorrow's forecast. All chips share one area whose position and layout you set below. Single chips can be placed freely.","chips.html#chips-in-the-editor")}
      ${this._renderChipsEditor()}`}updated(){for(let e of this.renderRoot.querySelectorAll("[data-field]")){let t=this._fromLayout(e.dataset.field);e.classList.contains("from-layout")!==t&&e.classList.toggle("from-layout",t),t&&(e.title=e.title||o("From the layout"))}}render(){return!this.hass||!this._config?l``:(li(this.hass),l`${this._renderForm([{name:"weather_entity",selector:{entity:{domain:"weather"}}}])}
      ${this._renderOwnSensors()}
      ${this._panel("layouts","mdi:view-dashboard-outline","Layouts","A finished look with one tap",this._renderLayoutsPanel())}
      ${this._panel("card","mdi:card-outline","Card","Style, size, colors, position and tap action",this._renderCardPanel())}
      ${this._panel("chips","mdi:label-multiple-outline","Chips","Small info tiles with sensor values or the forecast",this._renderChipsPanel())}
      ${this._panel("sky","mdi:weather-partly-cloudy","Sky & weather","Sun and moon, light, wind, rain and snow, night sky, birds, seasons",this._renderSkyPanel())}
      ${this._panel("image","mdi:image-outline","Images","Your own picture for day and night, also by state",this._renderImagePanel())}
      ${this._panel("cards","mdi:card-multiple-outline","Embedded cards","Other Home Assistant cards inside this card",this._renderCardsPanel())}
      ${this._panel("performance","mdi:speedometer","Performance","Preset, frame rate, detail and speed",this._renderPerformancePanel())}`)}},Ir=Object.freeze({LABELS:b,HELPERS:A,CHIP_LABELS:Jt,CHIP_HELPERS:tt,OPT:E,FC_ATTRIBUTES:ue});customElements.get("atmo-weather-card-editor")||customElements.define("atmo-weather-card-editor",at);export{Ir as EDITOR_TEXT_TABLES};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
