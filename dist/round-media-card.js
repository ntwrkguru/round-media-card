const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let r=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const n=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:o,defineProperty:a,getOwnPropertyDescriptor:l,getOwnPropertyNames:c,getOwnPropertySymbols:h,getPrototypeOf:d}=Object,u=globalThis,p=u.trustedTypes,f=p?p.emptyScript:"",g=u.reactiveElementPolyfillSupport,m=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!o(t,e),$={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&a(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:r}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const n=s?.call(this);r?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(m("elementProperties")))return;const t=d(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(m("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m("properties"))){const t=this.properties,e=[...c(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),r=t.litNonce;void 0!==r&&s.setAttribute("nonce",r),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const r=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(e,i.type);this._$Em=t,null==r?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=s;const n=r.fromAttribute(e,t.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(void 0!==t){const n=this.constructor;if(!1===s&&(r=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??v)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==r||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[m("elementProperties")]=new Map,b[m("finalized")]=new Map,g?.({ReactiveElement:b}),(u.reactiveElementVersions??=[]).push("2.1.2");const y=globalThis,A=t=>t,x=y.trustedTypes,w=x?x.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,k="?"+S,C=`<${k}>`,P=document,M=()=>P.createComment(""),U=t=>null===t||"object"!=typeof t&&"function"!=typeof t,O=Array.isArray,H="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,z=/-->/g,R=/>/g,T=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,L=/"/g,j=/^(?:script|style|textarea|title)$/i,I=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),V=Symbol.for("lit-noChange"),B=Symbol.for("lit-nothing"),F=new WeakMap,W=P.createTreeWalker(P,129);function q(t,e){if(!O(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==w?w.createHTML(e):e}const Z=(t,e)=>{const i=t.length-1,s=[];let r,n=2===e?"<svg>":3===e?"<math>":"",o=N;for(let e=0;e<i;e++){const i=t[e];let a,l,c=-1,h=0;for(;h<i.length&&(o.lastIndex=h,l=o.exec(i),null!==l);)h=o.lastIndex,o===N?"!--"===l[1]?o=z:void 0!==l[1]?o=R:void 0!==l[2]?(j.test(l[2])&&(r=RegExp("</"+l[2],"g")),o=T):void 0!==l[3]&&(o=T):o===T?">"===l[0]?(o=r??N,c=-1):void 0===l[1]?c=-2:(c=o.lastIndex-l[2].length,a=l[1],o=void 0===l[3]?T:'"'===l[3]?L:D):o===L||o===D?o=T:o===z||o===R?o=N:(o=T,r=void 0);const d=o===T&&t[e+1].startsWith("/>")?" ":"";n+=o===N?i+C:c>=0?(s.push(a),i.slice(0,c)+E+i.slice(c)+S+d):i+S+(-2===c?e:d)}return[q(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class J{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,n=0;const o=t.length-1,a=this.parts,[l,c]=Z(t,e);if(this.el=J.createElement(l,i),W.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=W.nextNode())&&a.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(E)){const e=c[n++],i=s.getAttribute(t).split(S),o=/([.?@])?(.*)/.exec(e);a.push({type:1,index:r,name:o[2],strings:i,ctor:"."===o[1]?Y:"?"===o[1]?tt:"@"===o[1]?et:X}),s.removeAttribute(t)}else t.startsWith(S)&&(a.push({type:6,index:r}),s.removeAttribute(t));if(j.test(s.tagName)){const t=s.textContent.split(S),e=t.length-1;if(e>0){s.textContent=x?x.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],M()),W.nextNode(),a.push({type:2,index:++r});s.append(t[e],M())}}}else if(8===s.nodeType)if(s.data===k)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=s.data.indexOf(S,t+1));)a.push({type:7,index:r}),t+=S.length-1}r++}}static createElement(t,e){const i=P.createElement("template");return i.innerHTML=t,i}}function K(t,e,i=t,s){if(e===V)return e;let r=void 0!==s?i._$Co?.[s]:i._$Cl;const n=U(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),void 0===n?r=void 0:(r=new n(t),r._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=r:i._$Cl=r),void 0!==r&&(e=K(t,r._$AS(t,e.values),r,s)),e}class G{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??P).importNode(e,!0);W.currentNode=s;let r=W.nextNode(),n=0,o=0,a=i[0];for(;void 0!==a;){if(n===a.index){let e;2===a.type?e=new Q(r,r.nextSibling,this,t):1===a.type?e=new a.ctor(r,a.name,a.strings,this,t):6===a.type&&(e=new it(r,this,t)),this._$AV.push(e),a=i[++o]}n!==a?.index&&(r=W.nextNode(),n++)}return W.currentNode=P,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=B,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=K(this,t,e),U(t)?t===B||null==t||""===t?(this._$AH!==B&&this._$AR(),this._$AH=B):t!==this._$AH&&t!==V&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>O(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==B&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=J.createElement(q(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new G(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new J(t)),e}k(t){O(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const r of t)s===e.length?e.push(i=new Q(this.O(M()),this.O(M()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=B,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=B}_$AI(t,e=this,i,s){const r=this.strings;let n=!1;if(void 0===r)t=K(this,t,e,0),n=!U(t)||t!==this._$AH&&t!==V,n&&(this._$AH=t);else{const s=t;let o,a;for(t=r[0],o=0;o<r.length-1;o++)a=K(this,s[i+o],e,o),a===V&&(a=this._$AH[o]),n||=!U(a)||a!==this._$AH[o],a===B?t=B:t!==B&&(t+=(a??"")+r[o+1]),this._$AH[o]=a}n&&!s&&this.j(t)}j(t){t===B?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class Y extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===B?void 0:t}}class tt extends X{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==B)}}class et extends X{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=K(this,t,e,0)??B)===V)return;const i=this._$AH,s=t===B&&i!==B||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==B&&(i===B||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class it{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){K(this,t)}}const st=y.litHtmlPolyfillSupport;st?.(J,Q),(y.litHtmlVersions??=[]).push("3.3.3");const rt=globalThis;class nt extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let r=s._$litPart$;if(void 0===r){const t=i?.renderBefore??null;s._$litPart$=r=new Q(e.insertBefore(M(),t),t,void 0,i??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return V}}nt._$litElement$=!0,nt.finalized=!0,rt.litElementHydrateSupport?.({LitElement:nt});const ot=rt.litElementPolyfillSupport;ot?.({LitElement:nt}),(rt.litElementVersions??=[]).push("4.2.2");const at="round-media-card",lt=2*Math.PI*46;console.info("%c ROUND-MEDIA-CARD %c 0.1.0 ","color: #1a1a1a; font-weight: 700; background: #ff9f0a; padding: 2px 6px;","color: #fff; font-weight: 700; background: #333; padding: 2px 6px;");const ct=window;ct.customCards=ct.customCards||[],ct.customCards.push({type:at,name:"Round Media Card",description:"Round media player for the Echo Spot",preview:!0});const ht={play:"M8 5v14l11-7z",pause:"M6 5h4v14H6zm8 0h4v14h-4z",prev:"M6 6h2v12H6zm3.5 6 8.5 6V6z",next:"M6 18l8.5-6L6 6v12zm10-12h2v12h-2z",music:"M12,3V12.26C11.5,12.09 11,12 10.5,12C8,12 6,14 6,16.5C6,19 8,21 10.5,21C13,21 15,19 15,16.5V6H19V3H12Z"};class dt extends nt{constructor(){super(...arguments),this._volumeDraft=null,this._artFailed=!1,this._volumePending=!1}static getStubConfig(){return{entity:"media_player.echo_spot"}}setConfig(t){if(!t||"object"!=typeof t||Array.isArray(t))throw new Error("Invalid card configuration");if("string"!=typeof t.entity||0===t.entity.length)throw new Error("Please define a media_player entity");if(!t.entity.startsWith("media_player."))throw new Error(`Entity ${t.entity} must be a media_player`);this.config=t}getCardSize(){return 8}shouldUpdate(t){if(!this.config)return!1;if(t.has("config")||t.has("_volumeDraft")||t.has("_artFailed"))return!0;if(!t.has("hass"))return!1;const e=t.get("hass");return!e||e.states[this.config.entity]!==this.hass?.states[this.config.entity]}willUpdate(){const t=this._entityPicture();if(t!==this._seenPicture&&(this._seenPicture=t,this._artFailed&&(this._artFailed=!1)),this._volumePending&&null!=this._volumeDraft){const t=this._volumeLevel();null!=t&&Math.round(100*t)===this._volumeDraft&&(this._volumeDraft=null,this._volumePending=!1)}}updated(){this.classList.toggle("is-playing",this._isActivePlayback())}render(){if(!this.config)return this._renderMessage("Card is not configured");if(!this.hass)return I`
        <div class="face">
          <div class="art skeleton"></div>
        </div>
      `;const t=this.hass.states[this.config.entity];if(!t)return this._renderMessage(`Entity not found: ${this.config.entity}`);const e=this._isUnavailable(t),i=this._isActivePlayback(t),s=this._title(t),r=this._subtitle(t),n=this._entityPicture(t),o=Boolean(n)&&!this._artFailed,a=this._percent(t),l=null!=this._volumeLevel(t)||null!=this._volumeDraft;return I`
      <div class="face">
        <svg class="vol-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle class="vol-track" cx="50" cy="50" r="${46}"></circle>
          <circle
            class="vol-value"
            cx="50"
            cy="50"
            r="${46}"
            stroke-dasharray="${lt}"
            stroke-dashoffset="${lt*(1-a/100)}"
          ></circle>
        </svg>

        <div class="art">
          ${o?I`<img src=${n} alt="" @error=${this._onArtError} />`:this._placeholder()}
          <div class="meta">
            <div class="title">${s}</div>
            <div class="artist">${r}</div>
          </div>
        </div>

        <label class="volume">
          <span class="vol-readout">${l?`${a}%`:"Vol"}</span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            .value=${String(a)}
            aria-label="Volume"
            ?disabled=${e}
            @input=${this._onVolumeInput}
            @change=${this._onVolumeCommit}
          />
        </label>

        <button
          class="ctrl prev"
          type="button"
          aria-label="Previous track"
          ?disabled=${e}
          @click=${()=>this._service("media_previous_track")}
        >
          ${this._icon("prev")}
        </button>
        <button
          class="ctrl next"
          type="button"
          aria-label="Next track"
          ?disabled=${e}
          @click=${()=>this._service("media_next_track")}
        >
          ${this._icon("next")}
        </button>
        <button
          class="ctrl play"
          type="button"
          aria-label=${i?"Pause":"Play"}
          aria-pressed=${i?"true":"false"}
          ?disabled=${e}
          @click=${()=>this._service(i?"media_pause":"media_play")}
        >
          ${this._icon(i?"pause":"play")}
        </button>
      </div>
    `}_renderMessage(t){return I`<div class="face message"><p>${t}</p></div>`}_placeholder(){return customElements.get("ha-icon")?I`<ha-icon class="placeholder" icon="mdi:music"></ha-icon>`:this._icon("music","placeholder")}_icon(t,e=""){return I`
      <svg class=${e||B} viewBox="0 0 24 24" aria-hidden="true">
        <path d=${ht[t]}></path>
      </svg>
    `}_stateObj(){if(this.hass&&this.config)return this.hass.states[this.config.entity]}_entityPicture(t=this._stateObj()){const e=t?.attributes.entity_picture;return"string"==typeof e&&e.length>0?e:void 0}_volumeLevel(t=this._stateObj()){const e=t?.attributes.volume_level;return"number"==typeof e&&Number.isFinite(e)?e:void 0}_percent(t){if(null!=this._volumeDraft)return this._volumeDraft;const e=this._volumeLevel(t);return null==e?0:Math.round(100*Math.min(1,Math.max(0,e)))}_title(t){const e=t.attributes.media_title;if("string"==typeof e&&e.length>0)return e;const i=t.attributes.friendly_name;return"string"==typeof i&&i.length>0?i:this.config?.entity??"Media"}_subtitle(t){const e=t.attributes.media_artist;return"string"==typeof e&&e.length>0?e:this._stateLabel(t.state)}_stateLabel(t){switch(t){case"playing":return"Playing";case"paused":return"Paused";case"buffering":return"Buffering";case"idle":return"Idle";case"off":return"Off";case"on":return"On";case"unavailable":return"Unavailable";case"unknown":return"Unknown";default:return t}}_isUnavailable(t=this._stateObj()){return!t||"unavailable"===t.state||"unknown"===t.state}_isActivePlayback(t=this._stateObj()){return"playing"===t?.state||"buffering"===t?.state}_onArtError(){this._artFailed||(this._artFailed=!0)}_onVolumeInput(t){const e=t.target;e instanceof HTMLInputElement&&(this._volumeDraft=Number(e.value))}_onVolumeCommit(t){const e=t.target;if(!(e instanceof HTMLInputElement))return;const i=Number(e.value);if(!Number.isFinite(i))return;this._volumeDraft=i,this._volumePending=!0;const s=Math.min(1,Math.max(0,i/100));this._service("volume_set",{volume_level:s})}_service(t,e={}){if(!this.hass||!this.config||this._isUnavailable())return;const i=this.hass.callService("media_player",t,{entity_id:this.config.entity,...e});i&&"function"==typeof i.then&&i.catch(e=>{console.warn("round-media-card",t,e)})}}dt.properties={hass:{attribute:!1},config:{state:!0},_volumeDraft:{state:!0},_artFailed:{state:!0}},dt.styles=((t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new r(s,t,i)})`
    :host {
      display: block;
      box-sizing: border-box;
      width: min(var(--rmc-size, 480px), 100vmin, 100%);
      aspect-ratio: 1;
      margin-inline: auto;
      position: relative;
      overflow: hidden;
      border-radius: 50%;
      color: var(--rmc-text-color, var(--primary-text-color, #f2f2f7));
      background-color: var(--rmc-background, var(--ha-card-background, var(--card-background-color, #16181d)));
      background-image: conic-gradient(
        from -45deg,
        var(--rmc-slice-a, rgba(255, 255, 255, 0.05)) 0deg 90deg,
        var(--rmc-slice-b, rgba(0, 0, 0, 0.14)) 90deg 180deg,
        var(--rmc-slice-c, rgba(255, 255, 255, 0.05)) 180deg 270deg,
        var(--rmc-slice-d, rgba(0, 0, 0, 0.14)) 270deg 360deg
      );
      box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.12);
      font-family: var(--ha-font-family, var(--primary-font-family, Roboto, system-ui, sans-serif));
      font-size: 14px;
      line-height: 1.2;
      -webkit-font-smoothing: antialiased;
      user-select: none;
      -webkit-user-select: none;
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
    }

    :host(.is-playing) {
      --rmc-slice-c: var(--rmc-slice-active, rgba(255, 159, 10, 0.28));
    }

    .face {
      position: absolute;
      inset: 0;
    }

    .face.message {
      display: grid;
      place-items: center;
      padding: 18%;
      text-align: center;
    }

    .face.message p {
      margin: 0;
    }

    .art {
      position: absolute;
      left: 50%;
      top: 46%;
      width: 42%;
      height: 42%;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      overflow: hidden;
      z-index: 2;
      background: var(--rmc-art-background, rgba(0, 0, 0, 0.28));
      box-shadow: 0 0 0 3px var(--rmc-art-ring, rgba(255, 255, 255, 0.88));
    }

    .art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .art.skeleton {
      background: rgba(255, 255, 255, 0.08);
      animation: rmc-pulse 1.2s ease-in-out infinite;
    }

    .placeholder {
      position: absolute;
      left: 50%;
      top: 40%;
      width: 34%;
      height: 34%;
      transform: translate(-50%, -50%);
      color: var(--rmc-placeholder-color, var(--secondary-text-color, #c7c7cc));
      --mdc-icon-size: 64px;
    }

    .meta {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 26% 8% 8%;
      text-align: center;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.72));
      pointer-events: none;
    }

    .title,
    .artist {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .title {
      font-size: 15px;
      font-weight: 600;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.75);
    }

    .artist {
      margin-top: 2px;
      font-size: 12px;
      color: var(--rmc-muted-color, var(--secondary-text-color, #aeaeb2));
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.75);
    }

    .vol-ring {
      position: absolute;
      left: 50%;
      top: 46%;
      width: 54%;
      height: 54%;
      transform: translate(-50%, -50%) rotate(-90deg);
      z-index: 1;
      pointer-events: none;
    }

    .vol-track,
    .vol-value {
      fill: none;
      stroke-width: 3.5;
    }

    .vol-track {
      stroke: var(--rmc-ring-track, rgba(255, 255, 255, 0.18));
    }

    .vol-value {
      stroke: var(--rmc-accent, var(--primary-color, #ff9f0a));
      stroke-linecap: round;
    }

    .volume {
      position: absolute;
      left: 50%;
      top: 13%;
      transform: translate(-50%, -50%);
      width: 52%;
      z-index: 3;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
    }

    .vol-readout {
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      color: var(--rmc-muted-color, var(--secondary-text-color, #aeaeb2));
    }

    input[type='range'] {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 36px;
      margin: 0;
      background: transparent;
      touch-action: none;
    }

    input[type='range']:focus {
      outline: none;
    }

    input[type='range']:focus-visible {
      outline: 2px solid var(--rmc-accent, var(--primary-color, #ff9f0a));
      outline-offset: 2px;
    }

    input[type='range']::-webkit-slider-runnable-track {
      height: 6px;
      border-radius: 999px;
      background: var(--rmc-slider-track, rgba(255, 255, 255, 0.28));
    }

    input[type='range']::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 36px;
      height: 36px;
      margin-top: -15px;
      border: 0;
      border-radius: 50%;
      background: var(--rmc-accent, var(--primary-color, #ff9f0a));
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
    }

    input[type='range']::-moz-range-track {
      height: 6px;
      border: 0;
      border-radius: 999px;
      background: var(--rmc-slider-track, rgba(255, 255, 255, 0.28));
    }

    input[type='range']::-moz-range-thumb {
      width: 36px;
      height: 36px;
      border: 0;
      border-radius: 50%;
      background: var(--rmc-accent, var(--primary-color, #ff9f0a));
    }

    .ctrl {
      position: absolute;
      z-index: 3;
      display: grid;
      place-items: center;
      width: 17%;
      height: 17%;
      padding: 0;
      border: 0;
      border-radius: 50%;
      color: inherit;
      background: var(--rmc-control-background, rgba(255, 255, 255, 0.1));
      cursor: pointer;
      transform: translate(-50%, -50%);
    }

    .ctrl svg {
      width: 58%;
      height: 58%;
      fill: currentColor;
    }

    .ctrl.prev {
      left: 15%;
      top: 48%;
    }

    .ctrl.next {
      left: 85%;
      top: 48%;
    }

    .ctrl.play {
      left: 50%;
      top: 86%;
      width: 20%;
      height: 20%;
    }

    .ctrl:active:not(:disabled) {
      background: var(--rmc-control-active, rgba(255, 255, 255, 0.2));
    }

    .ctrl:focus-visible {
      outline: 2px solid var(--rmc-accent, var(--primary-color, #ff9f0a));
      outline-offset: 2px;
    }

    .ctrl:disabled {
      opacity: 0.35;
      cursor: default;
    }

    @keyframes rmc-pulse {
      50% {
        opacity: 0.45;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .art.skeleton {
        animation: none;
      }
    }
  `,customElements.get(at)||customElements.define(at,dt);export{dt as RoundMediaCard};
