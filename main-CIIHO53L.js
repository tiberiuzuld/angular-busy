var KC=Object.defineProperty,ZC=Object.defineProperties;var XC=Object.getOwnPropertyDescriptors;var lh=Object.getOwnPropertySymbols;var QC=Object.prototype.hasOwnProperty,JC=Object.prototype.propertyIsEnumerable;var ch=(n,e,t)=>e in n?KC(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,C=(n,e)=>{for(var t in e||={})QC.call(e,t)&&ch(n,t,e[t]);if(lh)for(var t of lh(e))JC.call(e,t)&&ch(n,t,e[t]);return n},q=(n,e)=>ZC(n,XC(e));var io=[null],ja=[!1],dr=1,ew=null,he=Symbol("SIGNAL");function S(n){let e=io[0];return io[0]=n,e}function Ba(){return io[0]}var sn={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function ln(n){if(ja[0])throw new Error("");let e=io[0];if(e===null)return;e.consumerOnSignalRead(n);let t=e.producersTail;if(t!==void 0&&t.producer===n)return;let r,i=e.recomputing;if(i&&(r=t!==void 0?t.nextProducer:e.producers,r!==void 0&&r.producer===n)){e.producersTail=r,r.lastReadVersion=n.version,r.knownValidAtEpoch=dr;return}let o=n.consumersTail;if(o!==void 0&&o.consumer===e&&(!i||o.knownValidAtEpoch===dr))return;let a=oi(e),s={producer:n,consumer:e,nextProducer:r,prevConsumer:void 0,knownValidAtEpoch:dr,lastReadVersion:n.version,nextConsumer:void 0};e.producersTail=s,t!==void 0?t.nextProducer=s:e.producers=s,a&&ph(n,s)}function dh(){dr++}function On(n){if(!(oi(n)&&!n.dirty)&&!(!n.dirty&&n.lastCleanEpoch===dr)){if(!n.producerMustRecompute(n)&&!mr(n)){ii(n);return}n.producerRecomputeValue(n),ii(n)}}function Gc(n){if(n.consumers===void 0)return;let e=ja[0];ja[0]=!0;try{for(let t=n.consumers;t!==void 0;t=t.nextConsumer){let r=t.consumer;r.dirty||uh(r)}}finally{ja[0]=e}}function Wc(){return io[0]?.consumerAllowSignalWrites!==!1}function uh(n){n.dirty=!0,Gc(n),n.consumerMarkedDirty?.(n)}function ii(n){n.dirty=!1,n.lastCleanEpoch=dr}function Ht(n){return n&&fh(n),S(n)}function fh(n){if(n.producersTail?.knownValidAtEpoch===dr){let e=n.producers;for(;e!==void 0;)e.knownValidAtEpoch=null,e=e.nextProducer}n.producersTail=void 0,n.recomputing=!0}function cn(n,e){S(e),n&&mh(n)}function mh(n){n.recomputing=!1;let e=n.producersTail,t=e!==void 0?e.nextProducer:n.producers;if(t!==void 0){if(oi(n))do t=qc(t);while(t!==void 0);e!==void 0?e.nextProducer=void 0:n.producers=void 0}}function mr(n){for(let e=n.producers;e!==void 0;e=e.nextProducer){let t=e.producer,r=e.lastReadVersion;if(r!==t.version||(On(t),r!==t.version))return!0}return!1}function dn(n){if(oi(n)){let e=n.producers;for(;e!==void 0;)e=qc(e)}n.producers=void 0,n.producersTail=void 0,n.consumers=void 0,n.consumersTail=void 0}function ph(n,e){let t=n.consumersTail,r=oi(n);if(t!==void 0?(e.nextConsumer=t.nextConsumer,t.nextConsumer=e):(e.nextConsumer=void 0,n.consumers=e),e.prevConsumer=t,n.consumersTail=e,!r)for(let i=n.producers;i!==void 0;i=i.nextProducer)ph(i.producer,i)}function qc(n){let e=n.producer,t=n.nextProducer,r=n.nextConsumer,i=n.prevConsumer;if(n.nextConsumer=void 0,n.prevConsumer=void 0,r!==void 0?r.prevConsumer=i:e.consumersTail=i,i!==void 0)i.nextConsumer=r;else if(e.consumers=r,!oi(e)){let o=e.producers;for(;o!==void 0;)o=qc(o)}return t}function oi(n){return n.consumerIsAlwaysLive||n.consumers!==void 0}function oo(n){ew?.(n)}function ao(n,e){return Object.is(n,e)}function so(n,e){let t=Object.create(tw);t.computation=n,e!==void 0&&(t.equal=e);let r=()=>{if(On(t),ln(t),t.value===ut)throw t.error;return t.value};return r[he]=t,oo(t),r}var ur=Symbol("UNSET"),fr=Symbol("COMPUTING"),ut=Symbol("ERRORED"),tw=q(C({},sn),{value:ur,dirty:!0,error:null,equal:ao,kind:"computed",producerMustRecompute(n){return n.value===ur||n.value===fr},producerRecomputeValue(n){if(n.value===fr)throw new Error("");let e=n.value;n.value=fr;let t=Ht(n),r,i=!1;try{r=n.computation(),S(null),i=e!==ur&&e!==ut&&r!==ut&&n.equal(e,r),n.error=null}catch(o){r=ut,n.error=o}finally{cn(n,t)}if(i){n.value=e;return}n.value=r,n.version++}});function nw(){throw new Error}var hh=nw;function gh(n){hh(n)}function Yc(n){hh=n}var rw=null;function Kc(n,e){let t=Object.create(ai);t.value=n,e!==void 0&&(t.equal=e);let r=()=>bh(t);return r[he]=t,oo(t),[r,a=>Fn(t,a),a=>Ha(t,a)]}function bh(n){return ln(n),n.value}function Fn(n,e){Wc()||gh(n),n.equal(n.value,e)||(n.value=e,iw(n))}function Ha(n,e){Wc()||gh(n),Fn(n,e(n.value))}var ai=q(C({},sn),{equal:ao,value:void 0,kind:"signal"});function iw(n){n.version++,dh(),Gc(n),rw?.(n)}var Zc=q(C({},sn),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"});function Xc(n){if(n.dirty=!1,n.version>0&&!mr(n))return;n.version++;let e=Ht(n);try{n.cleanup(),n.fn()}finally{cn(n,e)}}var Qc=[void 0];function za(){return Qc[0]}function zt(n){let e=Qc[0];return Qc[0]=n,e}var yh=Symbol("NotFound");function si(n){return n===yh||n?.name==="\u0275NotFound"}function Jc(n,e,t){let r=Object.create(ow);r.source=n,r.computation=e,t!=null&&(r.equal=t);let o=()=>{if(On(r),ln(r),r.value===ut)throw r.error;return r.value};return o[he]=r,oo(r),o}function ed(n,e){On(n),Fn(n,e),ii(n),n.error=null}function vh(n,e){if(On(n),n.value===ut)throw n.error;Ha(n,e),ii(n)}var ow=q(C({},sn),{value:ur,dirty:!0,error:null,equal:ao,kind:"linkedSignal",producerMustRecompute(n){return n.value===ur||n.value===fr},producerRecomputeValue(n){if(n.value===fr)throw new Error("");let e=n.value;n.value=fr;let t=Ht(n),r,i=!1;try{let o=n.source(),a=e!==ur&&e!==ut,s=a?{source:n.sourceValue,value:e}:void 0;r=n.computation(o,s),n.sourceValue=o,S(null),i=a&&r!==ut&&n.equal(e,r),n.error=null}catch(o){r=ut,n.error=o}finally{cn(n,t)}if(i){n.value=e;return}n.value=r,n.version++}});function _h(n){let e=S(null);try{return n()}finally{S(e)}}function Y(n){return typeof n=="function"}function li(n){let t=n(r=>{Error.call(r),r.stack=new Error().stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var Ua=li(n=>function(t){n(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((r,i)=>`${i+1}) ${r.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=t});function pr(n,e){if(n){let t=n.indexOf(e);0<=t&&n.splice(t,1)}}var ne=class n{constructor(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let e;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let o of t)o.remove(this);else t.remove(this);let{initialTeardown:r}=this;if(Y(r))try{r()}catch(o){e=o instanceof Ua?o.errors:[o]}let{_finalizers:i}=this;if(i){this._finalizers=null;for(let o of i)try{xh(o)}catch(a){e=e??[],a instanceof Ua?e=[...e,...a.errors]:e.push(a)}}if(e)throw new Ua(e)}}add(e){var t;if(e&&e!==this)if(this.closed)xh(e);else{if(e instanceof n){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(e)}}_hasParent(e){let{_parentage:t}=this;return t===e||Array.isArray(t)&&t.includes(e)}_addParent(e){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(e),t):t?[t,e]:e}_removeParent(e){let{_parentage:t}=this;t===e?this._parentage=null:Array.isArray(t)&&pr(t,e)}remove(e){let{_finalizers:t}=this;t&&pr(t,e),e instanceof n&&e._removeParent(this)}};ne.EMPTY=(()=>{let n=new ne;return n.closed=!0,n})();var td=ne.EMPTY;function $a(n){return n instanceof ne||n&&"closed"in n&&Y(n.remove)&&Y(n.add)&&Y(n.unsubscribe)}function xh(n){Y(n)?n():n.unsubscribe()}var It={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var ci={setTimeout(n,e,...t){let{delegate:r}=ci;return r?.setTimeout?r.setTimeout(n,e,...t):setTimeout(n,e,...t)},clearTimeout(n){let{delegate:e}=ci;return(e?.clearTimeout||clearTimeout)(n)},delegate:void 0};function Ga(n){ci.setTimeout(()=>{let{onUnhandledError:e}=It;if(e)e(n);else throw n})}function lo(){}var Ch=nd("C",void 0,void 0);function wh(n){return nd("E",void 0,n)}function Dh(n){return nd("N",n,void 0)}function nd(n,e,t){return{kind:n,value:e,error:t}}var hr=null;function di(n){if(It.useDeprecatedSynchronousErrorHandling){let e=!hr;if(e&&(hr={errorThrown:!1,error:null}),n(),e){let{errorThrown:t,error:r}=hr;if(hr=null,t)throw r}}else n()}function Eh(n){It.useDeprecatedSynchronousErrorHandling&&hr&&(hr.errorThrown=!0,hr.error=n)}var gr=class extends ne{constructor(e){super(),this.isStopped=!1,e?(this.destination=e,$a(e)&&e.add(this)):this.destination=lw}static create(e,t,r){return new kt(e,t,r)}next(e){this.isStopped?id(Dh(e),this):this._next(e)}error(e){this.isStopped?id(wh(e),this):(this.isStopped=!0,this._error(e))}complete(){this.isStopped?id(Ch,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(e){this.destination.next(e)}_error(e){try{this.destination.error(e)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},aw=Function.prototype.bind;function rd(n,e){return aw.call(n,e)}var od=class{constructor(e){this.partialObserver=e}next(e){let{partialObserver:t}=this;if(t.next)try{t.next(e)}catch(r){Wa(r)}}error(e){let{partialObserver:t}=this;if(t.error)try{t.error(e)}catch(r){Wa(r)}else Wa(e)}complete(){let{partialObserver:e}=this;if(e.complete)try{e.complete()}catch(t){Wa(t)}}},kt=class extends gr{constructor(e,t,r){super();let i;if(Y(e)||!e)i={next:e??void 0,error:t??void 0,complete:r??void 0};else{let o;this&&It.useDeprecatedNextContext?(o=Object.create(e),o.unsubscribe=()=>this.unsubscribe(),i={next:e.next&&rd(e.next,o),error:e.error&&rd(e.error,o),complete:e.complete&&rd(e.complete,o)}):i=e}this.destination=new od(i)}};function Wa(n){It.useDeprecatedSynchronousErrorHandling?Eh(n):Ga(n)}function sw(n){throw n}function id(n,e){let{onStoppedNotification:t}=It;t&&ci.setTimeout(()=>t(n,e))}var lw={closed:!0,next:lo,error:sw,complete:lo};var ui=typeof Symbol=="function"&&Symbol.observable||"@@observable";function Pn(n){return n}function Sh(n){return n.length===0?Pn:n.length===1?n[0]:function(t){return n.reduce((r,i)=>i(r),t)}}var j=class n{constructor(e){e&&(this._subscribe=e)}lift(e){let t=new n;return t.source=this,t.operator=e,t}subscribe(e,t,r){let i=dw(e)?e:new kt(e,t,r);return di(()=>{let{operator:o,source:a}=this;i.add(o?o.call(i,a):a?this._subscribe(i):this._trySubscribe(i))}),i}_trySubscribe(e){try{return this._subscribe(e)}catch(t){e.error(t)}}forEach(e,t){return t=Ih(t),new t((r,i)=>{let o=new kt({next:a=>{try{e(a)}catch(s){i(s),o.unsubscribe()}},error:i,complete:r});this.subscribe(o)})}_subscribe(e){var t;return(t=this.source)===null||t===void 0?void 0:t.subscribe(e)}[ui](){return this}pipe(...e){return Sh(e)(this)}toPromise(e){return e=Ih(e),new e((t,r)=>{let i;this.subscribe(o=>i=o,o=>r(o),()=>t(i))})}};j.create=n=>new j(n);function Ih(n){var e;return(e=n??It.Promise)!==null&&e!==void 0?e:Promise}function cw(n){return n&&Y(n.next)&&Y(n.error)&&Y(n.complete)}function dw(n){return n&&n instanceof gr||cw(n)&&$a(n)}function uw(n){return Y(n?.lift)}function J(n){return e=>{if(uw(e))return e.lift(function(t){try{return n(t,this)}catch(r){this.error(r)}});throw new TypeError("Unable to lift unknown Observable type")}}function oe(n,e,t,r,i){return new ad(n,e,t,r,i)}var ad=class extends gr{constructor(e,t,r,i,o,a){super(e),this.onFinalize=o,this.shouldUnsubscribe=a,this._next=t?function(s){try{t(s)}catch(l){e.error(l)}}:super._next,this._error=i?function(s){try{i(s)}catch(l){e.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=r?function(){try{r()}catch(s){e.error(s)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var e;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((e=this.onFinalize)===null||e===void 0||e.call(this))}}};var kh=li(n=>function(){n(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var k=class extends j{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(e){let t=new qa(this,this);return t.operator=e,t}_throwIfClosed(){if(this.closed)throw new kh}next(e){di(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let t of this.currentObservers)t.next(e)}})}error(e){di(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=e;let{observers:t}=this;for(;t.length;)t.shift().error(e)}})}complete(){di(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:e}=this;for(;e.length;)e.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var e;return((e=this.observers)===null||e===void 0?void 0:e.length)>0}_trySubscribe(e){return this._throwIfClosed(),super._trySubscribe(e)}_subscribe(e){return this._throwIfClosed(),this._checkFinalizedStatuses(e),this._innerSubscribe(e)}_innerSubscribe(e){let{hasError:t,isStopped:r,observers:i}=this;return t||r?td:(this.currentObservers=null,i.push(e),new ne(()=>{this.currentObservers=null,pr(i,e)}))}_checkFinalizedStatuses(e){let{hasError:t,thrownError:r,isStopped:i}=this;t?e.error(r):i&&e.complete()}asObservable(){let e=new j;return e.source=this,e}};k.create=(n,e)=>new qa(n,e);var qa=class extends k{constructor(e,t){super(),this.destination=e,this.source=t}next(e){var t,r;(r=(t=this.destination)===null||t===void 0?void 0:t.next)===null||r===void 0||r.call(t,e)}error(e){var t,r;(r=(t=this.destination)===null||t===void 0?void 0:t.error)===null||r===void 0||r.call(t,e)}complete(){var e,t;(t=(e=this.destination)===null||e===void 0?void 0:e.complete)===null||t===void 0||t.call(e)}_subscribe(e){var t,r;return(r=(t=this.source)===null||t===void 0?void 0:t.subscribe(e))!==null&&r!==void 0?r:td}};var br=class extends k{constructor(e){super(),this._value=e}get value(){return this.getValue()}_subscribe(e){let t=super._subscribe(e);return!t.closed&&e.next(this._value),t}getValue(){let{hasError:e,thrownError:t,_value:r}=this;if(e)throw t;return this._throwIfClosed(),r}next(e){super.next(this._value=e)}};var co={now(){return(co.delegate||Date).now()},delegate:void 0};var Ya=class extends k{constructor(e=1/0,t=1/0,r=co){super(),this._bufferSize=e,this._windowTime=t,this._timestampProvider=r,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=t===1/0,this._bufferSize=Math.max(1,e),this._windowTime=Math.max(1,t)}next(e){let{isStopped:t,_buffer:r,_infiniteTimeWindow:i,_timestampProvider:o,_windowTime:a}=this;t||(r.push(e),!i&&r.push(o.now()+a)),this._trimBuffer(),super.next(e)}_subscribe(e){this._throwIfClosed(),this._trimBuffer();let t=this._innerSubscribe(e),{_infiniteTimeWindow:r,_buffer:i}=this,o=i.slice();for(let a=0;a<o.length&&!e.closed;a+=r?1:2)e.next(o[a]);return this._checkFinalizedStatuses(e),t}_trimBuffer(){let{_bufferSize:e,_timestampProvider:t,_buffer:r,_infiniteTimeWindow:i}=this,o=(i?1:2)*e;if(e<1/0&&o<r.length&&r.splice(0,r.length-o),!i){let a=t.now(),s=0;for(let l=1;l<r.length&&r[l]<=a;l+=2)s=l;s&&r.splice(0,s+1)}}};var Ka=class extends ne{constructor(e,t){super()}schedule(e,t=0){return this}};var uo={setInterval(n,e,...t){let{delegate:r}=uo;return r?.setInterval?r.setInterval(n,e,...t):setInterval(n,e,...t)},clearInterval(n){let{delegate:e}=uo;return(e?.clearInterval||clearInterval)(n)},delegate:void 0};var Za=class extends Ka{constructor(e,t){super(e,t),this.scheduler=e,this.work=t,this.pending=!1}schedule(e,t=0){var r;if(this.closed)return this;this.state=e;let i=this.id,o=this.scheduler;return i!=null&&(this.id=this.recycleAsyncId(o,i,t)),this.pending=!0,this.delay=t,this.id=(r=this.id)!==null&&r!==void 0?r:this.requestAsyncId(o,this.id,t),this}requestAsyncId(e,t,r=0){return uo.setInterval(e.flush.bind(e,this),r)}recycleAsyncId(e,t,r=0){if(r!=null&&this.delay===r&&this.pending===!1)return t;t!=null&&uo.clearInterval(t)}execute(e,t){if(this.closed)return new Error("executing a cancelled action");this.pending=!1;let r=this._execute(e,t);if(r)return r;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(e,t){let r=!1,i;try{this.work(e)}catch(o){r=!0,i=o||new Error("Scheduled action threw falsy error")}if(r)return this.unsubscribe(),i}unsubscribe(){if(!this.closed){let{id:e,scheduler:t}=this,{actions:r}=t;this.work=this.state=this.scheduler=null,this.pending=!1,pr(r,this),e!=null&&(this.id=this.recycleAsyncId(t,e,null)),this.delay=null,super.unsubscribe()}}};var fi=class n{constructor(e,t=n.now){this.schedulerActionCtor=e,this.now=t}schedule(e,t=0,r){return new this.schedulerActionCtor(this,e).schedule(r,t)}};fi.now=co.now;var Xa=class extends fi{constructor(e,t=fi.now){super(e,t),this.actions=[],this._active=!1}flush(e){let{actions:t}=this;if(this._active){t.push(e);return}let r;this._active=!0;do if(r=e.execute(e.state,e.delay))break;while(e=t.shift());if(this._active=!1,r){for(;e=t.shift();)e.unsubscribe();throw r}}};var fo=new Xa(Za),Mh=fo;var yr=new j(n=>n.complete());function Qa(n){return n&&Y(n.schedule)}function sd(n){return n[n.length-1]}function Nh(n){return Y(sd(n))?n.pop():void 0}function Ln(n){return Qa(sd(n))?n.pop():void 0}function Th(n,e){return typeof sd(n)=="number"?n.pop():e}function Rh(n,e,t,r){function i(o){return o instanceof t?o:new t(function(a){a(o)})}return new(t||(t=Promise))(function(o,a){function s(d){try{c(r.next(d))}catch(u){a(u)}}function l(d){try{c(r.throw(d))}catch(u){a(u)}}function c(d){d.done?o(d.value):i(d.value).then(s,l)}c((r=r.apply(n,e||[])).next())})}function Ah(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],r=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&r>=n.length&&(n=void 0),{value:n&&n[r++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function vr(n){return this instanceof vr?(this.v=n,this):new vr(n)}function Oh(n,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=t.apply(n,e||[]),i,o=[];return i=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),s("next"),s("throw"),s("return",a),i[Symbol.asyncIterator]=function(){return this},i;function a(f){return function(h){return Promise.resolve(h).then(f,u)}}function s(f,h){r[f]&&(i[f]=function(y){return new Promise(function(w,A){o.push([f,y,w,A])>1||l(f,y)})},h&&(i[f]=h(i[f])))}function l(f,h){try{c(r[f](h))}catch(y){p(o[0][3],y)}}function c(f){f.value instanceof vr?Promise.resolve(f.value.v).then(d,u):p(o[0][2],f)}function d(f){l("next",f)}function u(f){l("throw",f)}function p(f,h){f(h),o.shift(),o.length&&l(o[0][0],o[0][1])}}function Fh(n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=n[Symbol.asyncIterator],t;return e?e.call(n):(n=typeof Ah=="function"?Ah(n):n[Symbol.iterator](),t={},r("next"),r("throw"),r("return"),t[Symbol.asyncIterator]=function(){return this},t);function r(o){t[o]=n[o]&&function(a){return new Promise(function(s,l){a=n[o](a),i(s,l,a.done,a.value)})}}function i(o,a,s,l){Promise.resolve(l).then(function(c){o({value:c,done:s})},a)}}var Ja=(n=>n&&typeof n.length=="number"&&typeof n!="function");function es(n){return Y(n?.then)}function ts(n){return Y(n[ui])}function ns(n){return Symbol.asyncIterator&&Y(n?.[Symbol.asyncIterator])}function rs(n){return new TypeError(`You provided ${n!==null&&typeof n=="object"?"an invalid object":`'${n}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function fw(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var is=fw();function os(n){return Y(n?.[is])}function as(n){return Oh(this,arguments,function*(){let t=n.getReader();try{for(;;){let{value:r,done:i}=yield vr(t.read());if(i)return yield vr(void 0);yield yield vr(r)}}finally{t.releaseLock()}})}function ss(n){return Y(n?.getReader)}function ge(n){if(n instanceof j)return n;if(n!=null){if(ts(n))return mw(n);if(Ja(n))return pw(n);if(es(n))return hw(n);if(ns(n))return Ph(n);if(os(n))return gw(n);if(ss(n))return bw(n)}throw rs(n)}function mw(n){return new j(e=>{let t=n[ui]();if(Y(t.subscribe))return t.subscribe(e);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function pw(n){return new j(e=>{for(let t=0;t<n.length&&!e.closed;t++)e.next(n[t]);e.complete()})}function hw(n){return new j(e=>{n.then(t=>{e.closed||(e.next(t),e.complete())},t=>e.error(t)).then(null,Ga)})}function gw(n){return new j(e=>{for(let t of n)if(e.next(t),e.closed)return;e.complete()})}function Ph(n){return new j(e=>{yw(n,e).catch(t=>e.error(t))})}function bw(n){return Ph(as(n))}function yw(n,e){var t,r,i,o;return Rh(this,void 0,void 0,function*(){try{for(t=Fh(n);r=yield t.next(),!r.done;){let a=r.value;if(e.next(a),e.closed)return}}catch(a){i={error:a}}finally{try{r&&!r.done&&(o=t.return)&&(yield o.call(t))}finally{if(i)throw i.error}}e.complete()})}function ft(n,e,t,r=0,i=!1){let o=e.schedule(function(){t(),i?n.add(this.schedule(null,r)):this.unsubscribe()},r);if(n.add(o),!i)return o}function ls(n,e=0){return J((t,r)=>{t.subscribe(oe(r,i=>ft(r,n,()=>r.next(i),e),()=>ft(r,n,()=>r.complete(),e),i=>ft(r,n,()=>r.error(i),e)))})}function cs(n,e=0){return J((t,r)=>{r.add(n.schedule(()=>t.subscribe(r),e))})}function Lh(n,e){return ge(n).pipe(cs(e),ls(e))}function Vh(n,e){return ge(n).pipe(cs(e),ls(e))}function jh(n,e){return new j(t=>{let r=0;return e.schedule(function(){r===n.length?t.complete():(t.next(n[r++]),t.closed||this.schedule())})})}function Bh(n,e){return new j(t=>{let r;return ft(t,e,()=>{r=n[is](),ft(t,e,()=>{let i,o;try{({value:i,done:o}=r.next())}catch(a){t.error(a);return}o?t.complete():t.next(i)},0,!0)}),()=>Y(r?.return)&&r.return()})}function ds(n,e){if(!n)throw new Error("Iterable cannot be null");return new j(t=>{ft(t,e,()=>{let r=n[Symbol.asyncIterator]();ft(t,e,()=>{r.next().then(i=>{i.done?t.complete():t.next(i.value)})},0,!0)})})}function Hh(n,e){return ds(as(n),e)}function zh(n,e){if(n!=null){if(ts(n))return Lh(n,e);if(Ja(n))return jh(n,e);if(es(n))return Vh(n,e);if(ns(n))return ds(n,e);if(os(n))return Bh(n,e);if(ss(n))return Hh(n,e)}throw rs(n)}function un(n,e){return e?zh(n,e):ge(n)}function _r(...n){let e=Ln(n);return un(n,e)}var Uh=li(n=>function(){n(this),this.name="EmptyError",this.message="no elements in sequence"});function ld(n,e){let t=typeof e=="object";return new Promise((r,i)=>{let o=new kt({next:a=>{r(a),o.unsubscribe()},error:i,complete:()=>{t?r(e.defaultValue):i(new Uh)}});n.subscribe(o)})}function $h(n){return n instanceof Date&&!isNaN(n)}function xe(n,e){return J((t,r)=>{let i=0;t.subscribe(oe(r,o=>{r.next(n.call(e,o,i++))}))})}var{isArray:vw}=Array;function _w(n,e){return vw(e)?n(...e):n(e)}function Gh(n){return xe(e=>_w(n,e))}var{isArray:xw}=Array,{getPrototypeOf:Cw,prototype:ww,keys:Dw}=Object;function Wh(n){if(n.length===1){let e=n[0];if(xw(e))return{args:e,keys:null};if(Ew(e)){let t=Dw(e);return{args:t.map(r=>e[r]),keys:t}}}return{args:n,keys:null}}function Ew(n){return n&&typeof n=="object"&&Cw(n)===ww}function qh(n,e){return n.reduce((t,r,i)=>(t[r]=e[i],t),{})}function Yh(n,e,t,r,i,o,a,s){let l=[],c=0,d=0,u=!1,p=()=>{u&&!l.length&&!c&&e.complete()},f=y=>c<r?h(y):l.push(y),h=y=>{o&&e.next(y),c++;let w=!1;ge(t(y,d++)).subscribe(oe(e,A=>{i?.(A),o?f(A):e.next(A)},()=>{w=!0},void 0,()=>{if(w)try{for(c--;l.length&&c<r;){let A=l.shift();a?ft(e,a,()=>h(A)):h(A)}p()}catch(A){e.error(A)}}))};return n.subscribe(oe(e,f,()=>{u=!0,p()})),()=>{s?.()}}function mi(n,e,t=1/0){return Y(e)?mi((r,i)=>xe((o,a)=>e(r,o,i,a))(ge(n(r,i))),t):(typeof e=="number"&&(t=e),J((r,i)=>Yh(r,i,n,t)))}function us(n=1/0){return mi(Pn,n)}function Kh(){return us(1)}function cd(...n){return Kh()(un(n,Ln(n)))}function dd(n){return new j(e=>{ge(n()).subscribe(e)})}function ud(...n){let e=Nh(n),{args:t,keys:r}=Wh(n),i=new j(o=>{let{length:a}=t;if(!a){o.complete();return}let s=new Array(a),l=a,c=a;for(let d=0;d<a;d++){let u=!1;ge(t[d]).subscribe(oe(o,p=>{u||(u=!0,c--),s[d]=p},()=>l--,void 0,()=>{(!l||!u)&&(c||o.next(r?qh(r,s):s),o.complete())}))}});return e?i.pipe(Gh(e)):i}function Zh(n=0,e,t=Mh){let r=-1;return e!=null&&(Qa(e)?t=e:r=e),new j(i=>{let o=$h(n)?+n-t.now():n;o<0&&(o=0);let a=0;return t.schedule(function(){i.closed||(i.next(a++),0<=r?this.schedule(void 0,r):i.complete())},o)})}function xr(...n){let e=Ln(n),t=Th(n,1/0),r=n;return r.length?r.length===1?ge(r[0]):us(t)(un(r,e)):yr}function ze(n,e){return J((t,r)=>{let i=0;t.subscribe(oe(r,o=>n.call(e,o,i++)&&r.next(o)))})}function Xh(n){return J((e,t)=>{let r=!1,i=null,o=null,a=!1,s=()=>{if(o?.unsubscribe(),o=null,r){r=!1;let c=i;i=null,t.next(c)}a&&t.complete()},l=()=>{o=null,a&&t.complete()};e.subscribe(oe(t,c=>{r=!0,i=c,o||ge(n(c)).subscribe(o=oe(t,s,l))},()=>{a=!0,(!r||!o||o.closed)&&t.complete()}))})}function fs(n,e=fo){return Xh(()=>Zh(n,e))}function fd(n,e){return Y(e)?mi(n,e,1):mi(n,1)}function md(n,e=fo){return J((t,r)=>{let i=null,o=null,a=null,s=()=>{if(i){i.unsubscribe(),i=null;let c=o;o=null,r.next(c)}};function l(){let c=a+n,d=e.now();if(d<c){i=this.schedule(void 0,c-d),r.add(i);return}s()}t.subscribe(oe(r,c=>{o=c,a=e.now(),i||(i=e.schedule(l,n),r.add(i))},()=>{s(),r.complete()},void 0,()=>{o=i=null}))})}function pd(n){return n<=0?()=>yr:J((e,t)=>{let r=0;e.subscribe(oe(t,i=>{++r<=n&&(t.next(i),n<=r&&t.complete())}))})}function ms(n,e=Pn){return n=n??Sw,J((t,r)=>{let i,o=!0;t.subscribe(oe(r,a=>{let s=e(a);(o||!n(i,s))&&(o=!1,i=s,r.next(a))}))})}function Sw(n,e){return n===e}function hd(n){return J((e,t)=>{try{e.subscribe(t)}finally{t.add(n)}})}function gd(){return J((n,e)=>{let t,r=!1;n.subscribe(oe(e,i=>{let o=t;t=i,r&&e.next([o,i]),r=!0}))})}function Qh(n={}){let{connector:e=()=>new k,resetOnError:t=!0,resetOnComplete:r=!0,resetOnRefCountZero:i=!0}=n;return o=>{let a,s,l,c=0,d=!1,u=!1,p=()=>{s?.unsubscribe(),s=void 0},f=()=>{p(),a=l=void 0,d=u=!1},h=()=>{let y=a;f(),y?.unsubscribe()};return J((y,w)=>{c++,!u&&!d&&p();let A=l=l??e();w.add(()=>{c--,c===0&&!u&&!d&&(s=bd(h,i))}),A.subscribe(w),!a&&c>0&&(a=new kt({next:z=>A.next(z),error:z=>{u=!0,p(),s=bd(f,t,z),A.error(z)},complete:()=>{d=!0,p(),s=bd(f,r),A.complete()}}),ge(y).subscribe(a))})(o)}}function bd(n,e,...t){if(e===!0){n();return}if(e===!1)return;let r=new kt({next:()=>{r.unsubscribe(),n()}});return ge(e(...t)).subscribe(r)}function yd(n,e,t){let r,i=!1;return n&&typeof n=="object"?{bufferSize:r=1/0,windowTime:e=1/0,refCount:i=!1,scheduler:t}=n:r=n??1/0,Qh({connector:()=>new Ya(r,e,t),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:i})}function vd(n){return ze((e,t)=>n<=t)}function Cr(...n){let e=Ln(n);return J((t,r)=>{(e?cd(n,t,e):cd(n,t)).subscribe(r)})}function mo(n,e){return J((t,r)=>{let i=null,o=0,a=!1,s=()=>a&&!i&&r.complete();t.subscribe(oe(r,l=>{i?.unsubscribe();let c=0,d=o++;ge(n(l,d)).subscribe(i=oe(r,u=>r.next(e?e(l,u,d,c++):u),()=>{i=null,s()}))},()=>{a=!0,s()}))})}function Xe(n){return J((e,t)=>{ge(n).subscribe(oe(t,()=>t.complete(),lo)),!t.closed&&e.subscribe(t)})}function _d(n,e=!1){return J((t,r)=>{let i=0;t.subscribe(oe(r,o=>{let a=n(o,i++);(a||e)&&r.next(o),!a&&r.complete()}))})}function xd(n,e,t){let r=Y(n)||e||t?{next:n,error:e,complete:t}:n;return r?J((i,o)=>{var a;(a=r.subscribe)===null||a===void 0||a.call(r);let s=!0;i.subscribe(oe(o,l=>{var c;(c=r.next)===null||c===void 0||c.call(r,l),o.next(l)},()=>{var l;s=!1,(l=r.complete)===null||l===void 0||l.call(r),o.complete()},l=>{var c;s=!1,(c=r.error)===null||c===void 0||c.call(r,l),o.error(l)},()=>{var l,c;s&&((l=r.unsubscribe)===null||l===void 0||l.call(r)),(c=r.finalize)===null||c===void 0||c.call(r)}))}):Pn}var Ld="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",_=class extends Error{code;constructor(e,t){super(Bn(e,t)),this.code=e}};function Iw(n){return`NG0${Math.abs(n)}`}function Bn(n,e){return`${Iw(n)}${e?": "+e:""}`}function fe(n){for(let e in n)if(n[e]===fe)return e;throw Error("")}function ig(n,e){for(let t in e)Object.hasOwn(e,t)&&!Object.hasOwn(n,t)&&(n[t]=e[t])}function _s(n){if(typeof n=="string")return n;if(Array.isArray(n))return`[${n.map(_s).join(", ")}]`;if(n==null)return""+n;let e=n.overriddenName||n.name;if(e)return`${e}`;let t=n.toString();if(t==null)return""+t;let r=t.indexOf(`
`);return r>=0?t.slice(0,r):t}function xs(n,e){return n?e?`${n} ${e}`:n:e||""}var kw=fe({__forward_ref__:fe});function pt(n){return n.__forward_ref__=pt,n}function Ue(n){return Vd(n)?n():n}function Vd(n){return typeof n=="function"&&Object.hasOwn(n,kw)&&n.__forward_ref__===pt}function G(n){return{token:n.token,providedIn:n.providedIn||null,factory:n.factory,value:void 0}}function Cs(n){return Mw(n,ws)}function Mw(n,e){return Object.hasOwn(n,e)&&n[e]||null}function Nw(n){let e=n?.[ws]??null;return e||null}function wd(n){return n&&Object.hasOwn(n,hs)?n[hs]:null}var ws=fe({\u0275prov:fe}),hs=fe({\u0275inj:fe}),g=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,t){this._desc=e,this.\u0275prov=void 0,typeof t=="number"?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.\u0275prov=G({token:this,providedIn:t.providedIn||"root",factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function jd(n){return n&&!!n.\u0275providers}var vo=fe({\u0275cmp:fe}),_o=fe({\u0275dir:fe}),Bd=fe({\u0275pipe:fe});var go=fe({\u0275fac:fe}),kr=fe({__NG_ELEMENT_ID__:fe}),Jh=fe({__NG_ENV_ID__:fe});function Hn(n){return Hd(n,"@Component"),n[vo]||null}function Ds(n){return Hd(n,"@Directive"),n[_o]||null}function og(n){return Hd(n,"@Pipe"),n[Bd]||null}function Hd(n,e){if(n==null)throw new _(-919,!1)}function Es(n){return typeof n=="string"?n:n==null?"":String(n)}var ag=fe({ngErrorCode:fe}),Tw=fe({ngErrorMessage:fe}),Aw=fe({ngTokenPath:fe});function zd(n,e){return sg("",-200,e)}function Ss(n,e){throw new _(-201,!1)}function sg(n,e,t){let r=new _(e,n);return r[ag]=e,r[Tw]=n,t&&(r[Aw]=t),r}function Rw(n){return n[ag]}var Dd;function lg(){return Dd}function nt(n){let e=Dd;return Dd=n,e}function Ud(n,e,t){let r=Cs(n);if(r&&r.providedIn=="root")return r.value===void 0?r.value=r.factory():r.value;if(t&8)return null;if(e!==void 0)return e;Ss(n,"")}var zn=globalThis;var Ow={},wr=Ow,Fw="__NG_DI_FLAG__",Ed=class{injector;constructor(e){this.injector=e}retrieve(e,t){let r=Dr(t)||0;try{return this.injector.get(e,r&8?null:wr,r)}catch(i){if(si(i))return i;throw i}}};function Pw(n,e=0){let t=za();if(t===void 0)throw new _(-203,!1);if(t===null)return Ud(n,void 0,e);{let r=Lw(e),i=t.retrieve(n,r);if(si(i)){if(r.optional)return null;throw i}return i}}function P(n,e=0){return(lg()||Pw)(Ue(n),e)}function m(n,e){return P(n,Dr(e))}function Dr(n){return typeof n>"u"||typeof n=="number"?n:0|(n.optional&&8)|(n.host&&1)|(n.self&&2)|(n.skipSelf&&4)}function Lw(n){return{optional:!!(n&8),host:!!(n&1),self:!!(n&2),skipSelf:!!(n&4)}}function Sd(n){let e=[];for(let t=0;t<n.length;t++){let r=Ue(n[t]);if(Array.isArray(r)){if(r.length===0)throw new _(900,!1);let i,o=0;for(let a=0;a<r.length;a++){let s=r[a],l=Vw(s);typeof l=="number"?l===-1?i=s.token:o|=l:i=s}e.push(P(i,o))}else e.push(P(r))}return e}function Vw(n){return n[Fw]}function Er(n,e){let t=Object.hasOwn(n,go);return t?n[go]:null}function cg(n,e,t){if(n.length!==e.length)return!1;for(let r=0;r<n.length;r++){let i=n[r],o=e[r];if(t&&(i=t(i),o=t(o)),o!==i)return!1}return!0}function dg(n){return n.flat(Number.POSITIVE_INFINITY)}function Is(n,e){n.forEach(t=>Array.isArray(t)?Is(t,e):e(t))}function $d(n,e,t){e>=n.length?n.push(t):n.splice(e,0,t)}function xo(n,e){return e>=n.length-1?n.pop():n.splice(e,1)[0]}function ug(n,e){let t=[];for(let r=0;r<n;r++)t.push(e);return t}function fg(n,e,t,r){let i=n.length;if(i==e)n.push(t,r);else if(i===1)n.push(r,n[0]),n[0]=t;else{for(i--,n.push(n[i-1],n[i]);i>e;){let o=i-2;n[i]=n[o],i--}n[e]=t,n[e+1]=r}}function ks(n,e,t){let r=gi(n,e);return r>=0?n[r|1]=t:(r=~r,fg(n,r,e,t)),r}function Ms(n,e){let t=gi(n,e);if(t>=0)return n[t|1]}function gi(n,e){return jw(n,e,1)}function jw(n,e,t){let r=0,i=n.length>>t;for(;i!==r;){let o=r+(i-r>>1),a=n[o<<t];if(e===a)return o<<t;a>e?i=o:r=o+1}return~(i<<t)}var Un={},mt=[],Mr=new g(""),Gd=new g("",-1),Wd=new g(""),hi=class{get(e,t=wr){if(t===wr){let i=sg("",-201);throw i.name="\u0275NotFound",i}return t}};function hn(n){return{\u0275providers:n}}function mg(n){return hn([{provide:Mr,multi:!0,useValue:n}])}function pg(...n){return{\u0275providers:qd(!0,n),\u0275fromNgModule:!0}}function qd(n,...e){let t=[],r=new Set,i,o=a=>{t.push(a)};return Is(e,a=>{let s=a;gs(s,o,[],r)&&(i||=[],i.push(s))}),i!==void 0&&hg(i,o),t}function hg(n,e){for(let t=0;t<n.length;t++){let{ngModule:r,providers:i}=n[t];Yd(i,o=>{e(o,r)})}}function gs(n,e,t,r){if(n=Ue(n),!n)return!1;let i=null,o=wd(n),a=!o&&Hn(n);if(!o&&!a){let l=n.ngModule;if(o=wd(l),o)i=l;else return!1}else{if(a&&!a.standalone)return!1;i=n}let s=r.has(i);if(a){if(s)return!1;if(r.add(i),a.dependencies){let l=typeof a.dependencies=="function"?a.dependencies():a.dependencies;for(let c of l)gs(c,e,t,r)}}else if(o){if(o.imports!=null&&!s){r.add(i);let c;Is(o.imports,d=>{gs(d,e,t,r)&&(c||=[],c.push(d))}),c!==void 0&&hg(c,e)}if(!s){let c=Er(i)||(()=>new i);e({provide:i,useFactory:c,deps:mt},i),e({provide:Wd,useValue:i,multi:!0},i),e({provide:Mr,useValue:()=>P(i),multi:!0},i)}let l=o.providers;if(l!=null&&!s){let c=n;Yd(l,d=>{e(d,c)})}}else return!1;return i!==n&&n.providers!==void 0}function Yd(n,e){for(let t of n)jd(t)&&(t=t.\u0275providers),Array.isArray(t)?Yd(t,e):e(t)}var Bw=fe({provide:String,useValue:fe});function gg(n){return n!==null&&typeof n=="object"&&Bw in n}function Hw(n){return!!(n&&n.useExisting)}function zw(n){return!!(n&&n.useFactory)}function Sr(n){return typeof n=="function"}function bg(n){return!!n.useClass}var Co=new g(""),ps={},eg={},Cd;function bi(){return Cd===void 0&&(Cd=new hi),Cd}var Oe=class{},Ir=class extends Oe{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,t,r,i){super(),this.parent=t,this.source=r,this.scopes=i,kd(e,a=>this.processProvider(a)),this.records.set(Gd,pi(void 0,this)),i.has("environment")&&this.records.set(Oe,pi(void 0,this));let o=this.records.get(Co);o!=null&&typeof o.value=="string"&&this.scopes.add(o.value),this.injectorDefTypes=new Set(this.get(Wd,mt,{self:!0}))}retrieve(e,t){let r=Dr(t)||0;try{return this.get(e,wr,r)}catch(i){if(si(i))return i;throw i}}destroy(){po(this),this._destroyed=!0;let e=S(null);try{for(let r of this._ngOnDestroyHooks)r.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let r of t)r()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),S(e)}}onDestroy(e){return po(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){po(this);let t=zt(this),r=nt(void 0),i;try{return e()}finally{zt(t),nt(r)}}get(e,t=wr,r){if(po(this),Object.hasOwn(e,Jh))return e[Jh](this);let i=Dr(r),o,a=zt(this),s=nt(void 0);try{if(!(i&4)){let c=this.records.get(e);if(c===void 0){let d=qw(e)&&Cs(e);d&&this.injectableDefInScope(d)?c=pi(Id(e),ps):c=null,this.records.set(e,c)}if(c!=null)return this.hydrate(e,c,i)}let l=i&2?bi():this.parent;return t=i&8&&t===wr?null:t,l.get(e,t)}catch(l){let c=Rw(l);throw c===-200||c===-201?new _(c,null):l}finally{nt(s),zt(a)}}resolveInjectorInitializers(){let e=S(null),t=zt(this),r=nt(void 0),i;try{let o=this.get(Mr,mt,{self:!0});for(let a of o)a()}finally{zt(t),nt(r),S(e)}}toString(){return"R3Injector[...]"}processProvider(e){e=Ue(e);let t=Sr(e)?e:Ue(e&&e.provide),r=$w(e);if(!Sr(e)&&e.multi===!0){let i=this.records.get(t);i||(i=pi(void 0,ps,!0),i.factory=()=>Sd(i.multi),this.records.set(t,i)),t=e,i.multi.push(e)}this.records.set(t,r)}hydrate(e,t,r){let i=S(null);try{if(t.value===eg)throw zd("");return t.value===ps&&(t.value=eg,t.value=t.factory(void 0,r)),typeof t.value=="object"&&t.value&&Ww(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{S(i)}}injectableDefInScope(e){if(!e.providedIn)return!1;let t=Ue(e.providedIn);return typeof t=="string"?t==="any"||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(e){let t=this._onDestroyHooks.indexOf(e);t!==-1&&this._onDestroyHooks.splice(t,1)}};function Id(n){let e=Cs(n),t=e!==null?e.factory:Er(n);if(t!==null)return t;if(n instanceof g)throw new _(-204,!1);if(n instanceof Function)return Uw(n);throw new _(-204,!1)}function Uw(n){if(n.length>0)throw new _(-204,!1);let t=Nw(n);return t!==null?()=>t.factory(n):()=>new n}function $w(n){if(gg(n))return pi(void 0,n.useValue);{let e=Kd(n);return pi(e,ps)}}function Kd(n,e,t){let r;if(Sr(n)){let i=Ue(n);return Er(i)||Id(i)}else if(gg(n))r=()=>Ue(n.useValue);else if(zw(n))r=()=>n.useFactory(...Sd(n.deps||[]));else if(Hw(n))r=(i,o)=>P(Ue(n.useExisting),o!==void 0&&o&8?8:void 0);else{let i=Ue(n&&(n.useClass||n.provide));if(Gw(n))r=()=>new i(...Sd(n.deps));else return Er(i)||Id(i)}return r}function po(n){if(n.destroyed)throw new _(-205,!1)}function pi(n,e,t=!1){return{factory:n,value:e,multi:t?[]:void 0}}function Gw(n){return!!n.deps}function Ww(n){return n!==null&&typeof n=="object"&&typeof n.ngOnDestroy=="function"}function qw(n){return typeof n=="function"||typeof n=="object"&&n.ngMetadataName==="InjectionToken"}function kd(n,e){for(let t of n)Array.isArray(t)?kd(t,e):t&&jd(t)?kd(t.\u0275providers,e):e(t)}function Nt(n,e){let t;n instanceof Ir?(po(n),t=n):t=new Ed(n);let r,i=zt(t),o=nt(void 0);try{return e()}finally{zt(i),nt(o)}}function yg(){return lg()!==void 0||za()!=null}var Tt=0,M=1,R=2,Ie=3,ht=4,Le=5,$n=6,yi=7,ke=8,$t=9,At=10,me=11,vi=12,Zd=13,Nr=14,$e=15,gn=16,Tr=17,Gt=18,wo=19,Xd=20,fn=21,Ns=22,mn=23,rt=24,Ar=25,vg=26,_i=27,Me=28,_g=1,Qd=6,Gn=7,Do=8,Rr=9,Ne=10;function bn(n){return Array.isArray(n)&&typeof n[_g]=="object"}function gt(n){return Array.isArray(n)&&n[_g]===!0}function Jd(n){return(n.flags&4)!==0}function yn(n){return n.componentOffset>-1}function xi(n){return(n.flags&1)===1}function vn(n){return!!n.template}function Ci(n){return(n[R]&512)!==0}function Or(n){return(n[R]&256)===256}var ye=(function(n){return n[n.NONE=0]="NONE",n[n.HTML=1]="HTML",n[n.STYLE=2]="STYLE",n[n.SCRIPT=3]="SCRIPT",n[n.URL=4]="URL",n[n.RESOURCE_URL=5]="RESOURCE_URL",n[n.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",n})(ye||{}),ho,jn="svg",Ts="math",Md="",tg="*",Nd=()=>Object.create(null);function Yw(){return ho||(ho=Nd(),Vn(ye.HTML,void 0,[["iframe",["srcdoc"]],["*",["innerHTML","outerHTML"]]]),Vn(ye.STYLE,void 0,[["*",["style"]]]),Vn(ye.URL,void 0,[["*",["formAction"]],["area",["href"]],["a",["href","xlink:href"]],["form",["action"]]]),Vn(ye.URL,Ts,[["*",["href","xlink:href"]]]),Vn(ye.RESOURCE_URL,void 0,[["base",["href"]],["embed",["src"]],["frame",["src"]],["iframe",["src"]],["link",["href"]],["object",["codebase","data"]]]),Vn(ye.URL,jn,[["a",["href","xlink:href"]]]),Vn(ye.ATTRIBUTE_NO_BINDING,jn,[["animate",["attributeName","values","to","from"]],["set",["to","attributeName"]],["animateMotion",["attributeName"]],["animateTransform",["attributeName"]]]),Vn(ye.ATTRIBUTE_NO_BINDING,void 0,[["unknown",["attributeName","values","to","from","sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]],["iframe",["sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]]]),ho)}function Vn(n,e,t){let r=e??Md;for(let[i,o]of t){let a=i.toLowerCase();for(let s of o){let l=s.toLowerCase(),c=ho[l]??=Nd(),d=c[r]??=Nd();d[a]=n}}}function xg(n,e,t){let r=Yw(),i=e.replace(/^:+/,"").toLowerCase(),o=r[i];if(!o)return ye.NONE;let a=n.toLowerCase(),s;if(t){let l=o[t];l&&(s=l[a]??l[tg])}if(s===void 0){let l=o[Md];l&&(s=l[a]??l[tg])}if(s===void 0&&(!t||t===Md)){let l=o[jn];l&&(s=l[a])}return s??ye.NONE}function Ge(n){for(;Array.isArray(n);)n=n[Tt];return n}function eu(n,e){return Ge(e[n])}function Qe(n,e){return Ge(e[n.index])}function As(n,e){return n.data[e]}function Cg(n,e){return n[e]}function it(n,e){let t=e[n];return bn(t)?t:t[Tt]}function wg(n){return(n[R]&4)===4}function Rs(n){return(n[R]&128)===128}function Dg(n){return gt(n[Ie])}function bt(n,e){return e==null?null:n[e]}function tu(n){n[Tr]=0}function nu(n){n[R]&1024||(n[R]|=1024,Rs(n)&&Fr(n))}function Eg(n,e){for(;n>0;)e=e[Nr],n--;return e}function Eo(n){return!!(n[R]&5120||n[rt]?.dirty)}function Os(n){n[At].changeDetectionScheduler?.notify(8),n[R]&64&&(n[R]|=1024),Eo(n)&&Fr(n)}function Fr(n){n[At].changeDetectionScheduler?.notify(0);let e=pn(n);for(;e!==null&&!(e[R]&4096||(e[R]|=4096,!Rs(e)));)e=pn(e)}function Fs(n,e){if(Or(n))throw new _(911,!1);n[fn]===null&&(n[fn]=[]),n[fn].push(e)}function Sg(n,e){if(n[fn]===null)return;let t=n[fn].indexOf(e);t!==-1&&n[fn].splice(t,1)}function pn(n){let e=n[Ie];return gt(e)?e[Ie]:e}function ru(n){return n[yi]??=[]}function iu(n){return n.cleanup??=[]}function Ig(n,e,t,r){let i=ru(e);i.push(t),n.firstCreatePass&&iu(n).push(r,i.length-1)}var U={lFrame:Vg(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Td=!1;function kg(){return U.lFrame.elementDepthCount}function Mg(){U.lFrame.elementDepthCount++}function ou(){U.lFrame.elementDepthCount--}function Ps(){return U.bindingsEnabled}function au(){return U.skipHydrationRootTNode!==null}function su(n){return U.skipHydrationRootTNode===n}function lu(){U.skipHydrationRootTNode=null}function T(){return U.lFrame.lView}function we(){return U.lFrame.tView}function Ls(n){return U.lFrame.contextLView=n,n[ke]}function Vs(n){return U.lFrame.contextLView=null,n}function Ve(){let n=cu();for(;n!==null&&n.type===64;)n=n.parent;return n}function cu(){return U.lFrame.currentTNode}function Ng(){let n=U.lFrame,e=n.currentTNode;return n.isParent?e:e.parent}function wi(n,e){let t=U.lFrame;t.currentTNode=n,t.isParent=e}function du(){return U.lFrame.isParent}function uu(){U.lFrame.isParent=!1}function Tg(){return U.lFrame.contextLView}function fu(){return Td}function bo(n){let e=Td;return Td=n,e}function mu(){let n=U.lFrame,e=n.bindingRootIndex;return e===-1&&(e=n.bindingRootIndex=n.tView.bindingStartIndex),e}function Ag(n){return U.lFrame.bindingIndex=n}function Wn(){return U.lFrame.bindingIndex++}function pu(n){let e=U.lFrame,t=e.bindingIndex;return e.bindingIndex=e.bindingIndex+n,t}function Rg(){return U.lFrame.inI18n}function Og(n,e){let t=U.lFrame;t.bindingIndex=t.bindingRootIndex=n,js(e)}function Fg(){return U.lFrame.currentDirectiveIndex}function js(n){U.lFrame.currentDirectiveIndex=n}function Pg(n){let e=U.lFrame.currentDirectiveIndex;return e===-1?null:n[e]}function Bs(){return U.lFrame.currentQueryIndex}function So(n){U.lFrame.currentQueryIndex=n}function Kw(n){let e=n[M];return e.type===2?e.declTNode:e.type===1?n[Le]:null}function hu(n,e,t){if(t&4){let i=e,o=n;for(;i=i.parent,i===null&&!(t&1);)if(i=Kw(o),i===null||(o=o[Nr],i.type&10))break;if(i===null)return!1;e=i,n=o}let r=U.lFrame=Lg();return r.currentTNode=e,r.lView=n,!0}function Hs(n){let e=Lg(),t=n[M];U.lFrame=e,e.currentTNode=t.firstChild,e.lView=n,e.tView=t,e.contextLView=n,e.bindingIndex=t.bindingStartIndex,e.inI18n=!1}function Lg(){let n=U.lFrame,e=n===null?null:n.child;return e===null?Vg(n):e}function Vg(n){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:n,child:null,inI18n:!1};return n!==null&&(n.child=e),e}function jg(){let n=U.lFrame;return U.lFrame=n.parent,n.currentTNode=null,n.lView=null,n}var gu=jg;function zs(){let n=jg();n.isParent=!0,n.tView=null,n.selectedIndex=-1,n.contextLView=null,n.elementDepthCount=0,n.currentDirectiveIndex=-1,n.currentNamespace=null,n.bindingRootIndex=-1,n.bindingIndex=-1,n.currentQueryIndex=0}function Bg(n){return(U.lFrame.contextLView=Eg(n,U.lFrame.contextLView))[ke]}function Wt(){return U.lFrame.selectedIndex}function qn(n){U.lFrame.selectedIndex=n}function Pr(){let n=U.lFrame;return As(n.tView,n.selectedIndex)}function Di(){U.lFrame.currentNamespace=jn}function Us(){Zw()}function Zw(){U.lFrame.currentNamespace=null}function bu(){return U.lFrame.currentNamespace}var Hg=!0;function $s(){return Hg}function Io(n){Hg=n}function Ad(n,e=null,t=null,r){let i=zg(n,e,t,r);return i.resolveInjectorInitializers(),i}function zg(n,e=null,t=null,r,i=new Set){let o=[t||mt,pg(n)],a;return new Ir(o,e||bi(),a||null,i)}var V=class n{static THROW_IF_NOT_FOUND=wr;static NULL=new hi;static create(e,t){if(Array.isArray(e))return Ad({name:""},t,e,"");{let r=e.name??"";return Ad({name:r},e.parent,e.providers,r)}}static \u0275prov=G({token:n,providedIn:"any",factory:()=>P(Gd)});static __NG_ELEMENT_ID__=-1},$=new g(""),Ce=class{static __NG_ELEMENT_ID__=Xw;static __NG_ENV_ID__=e=>e},bs=class extends Ce{_lView;constructor(e){super(),this._lView=e}get destroyed(){return Or(this._lView)}onDestroy(e){let t=this._lView;return Fs(t,e),()=>Sg(t,e)}};function Xw(){return new bs(T())}var Ug=!1,$g=new g(""),Lr=(()=>{class n{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new br(!1);debugTaskTracker=m($g,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new j(t=>{t.next(!1),t.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),this.debugTaskTracker?.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.debugTaskTracker?.remove(t),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=G({token:n,providedIn:"root",factory:()=>new n})}return n})(),Rd=class extends k{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,yg()&&(this.destroyRef=m(Ce,{optional:!0})??void 0,this.pendingTasks=m(Lr,{optional:!0})??void 0)}emit(e){let t=S(null);try{super.next(e)}finally{S(t)}}subscribe(e,t,r){let i=e,o=t||(()=>null),a=r;if(e&&typeof e=="object"){let l=e;i=l.next?.bind(l),o=l.error?.bind(l),a=l.complete?.bind(l)}this.__isAsync&&(o=this.wrapInTimeout(o),i&&(i=this.wrapInTimeout(i)),a&&(a=this.wrapInTimeout(a)));let s=super.subscribe({next:i,error:o,complete:a});return e instanceof ne&&e.add(s),s}wrapInTimeout(e){return t=>{let r=this.pendingTasks?.add();setTimeout(()=>{try{e(t)}finally{r!==void 0&&this.pendingTasks?.remove(r)}})}}},ee=Rd;function ys(...n){}function yu(n){let e,t;function r(){n=ys;try{t!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{n(),r()}),typeof requestAnimationFrame=="function"&&(t=requestAnimationFrame(()=>{n(),r()})),()=>r()}function Gg(n){return queueMicrotask(()=>n()),()=>{n=ys}}var Wg="isAngularZone",N=class n{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new ee(!1);onMicrotaskEmpty=new ee(!1);onStable=new ee(!1);onError=new ee(!1);constructor(e){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:r=!1,shouldCoalesceRunChangeDetection:i=!1,scheduleInRootZone:o=Ug}=e;if(typeof Zone>"u")throw new _(908,!1);Zone.assertZonePatched();let a=this;a._nesting=0,a._outer=a._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(a._inner=a._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(a._inner=a._inner.fork(Zone.longStackTraceZoneSpec)),a.shouldCoalesceEventChangeDetection=!i&&r,a.shouldCoalesceRunChangeDetection=i,a.callbackScheduled=!1,a.scheduleInRootZone=o,eD(a)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Wg)===!0}static assertInAngularZone(){if(!n.isInAngularZone())throw new _(909,!1)}static assertNotInAngularZone(){if(n.isInAngularZone())throw new _(909,!1)}run(e,t,r){return this._inner.run(e,t,r)}runTask(e,t,r,i){let o=this._inner,a=o.scheduleEventTask("NgZoneEvent: "+i,e,Qw,ys,ys);try{return o.runTask(a,t,r)}finally{o.cancelTask(a)}}runGuarded(e,t,r){return this._inner.runGuarded(e,t,r)}runOutsideAngular(e){return this._outer.run(e)}},Qw={};function vu(n){if(n._nesting==0&&!n.hasPendingMicrotasks&&!n.isStable)try{n._nesting++,n.onMicrotaskEmpty.emit(null)}finally{if(n._nesting--,!n.hasPendingMicrotasks)try{n.runOutsideAngular(()=>n.onStable.emit(null))}finally{n.isStable=!0}}}function Jw(n){if(n.isCheckStableRunning||n.callbackScheduled)return;n.callbackScheduled=!0;function e(){yu(()=>{n.callbackScheduled=!1,Od(n),n.isCheckStableRunning=!0,vu(n),n.isCheckStableRunning=!1})}n.scheduleInRootZone?Zone.root.run(()=>{e()}):n._outer.run(()=>{e()}),Od(n)}function eD(n){let e=()=>{Jw(n)};n._inner=n._inner.fork({name:"angular",properties:{[Wg]:!0},onInvokeTask:(t,r,i,o,a,s)=>{if(tD(s))return t.invokeTask(i,o,a,s);try{return ng(n),t.invokeTask(i,o,a,s)}finally{(n.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||n.shouldCoalesceRunChangeDetection)&&e(),rg(n)}},onInvoke:(t,r,i,o,a,s,l)=>{try{return ng(n),t.invoke(i,o,a,s,l)}finally{n.shouldCoalesceRunChangeDetection&&!n.callbackScheduled&&!nD(s)&&e(),rg(n)}},onHasTask:(t,r,i,o)=>{t.hasTask(i,o),r===i&&(o.change=="microTask"?(n._hasPendingMicrotasks=o.microTask,Od(n),vu(n)):o.change=="macroTask"&&(n.hasPendingMacrotasks=o.macroTask))},onHandleError:(t,r,i,o)=>(t.handleError(i,o),n.runOutsideAngular(()=>n.onError.emit(o)),!1)})}function Od(n){n._hasPendingMicrotasks||(n.shouldCoalesceEventChangeDetection||n.shouldCoalesceRunChangeDetection)&&n.callbackScheduled===!0?n.hasPendingMicrotasks=!0:n.hasPendingMicrotasks=!1}function ng(n){n._nesting++,n.isStable&&(n.isStable=!1,n.onUnstable.emit(null))}function rg(n){n._nesting--,vu(n)}var yo=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new ee;onMicrotaskEmpty=new ee;onStable=new ee;onError=new ee;run(e,t,r){return e.apply(t,r)}runGuarded(e,t,r){return e.apply(t,r)}runOutsideAngular(e){return e()}runTask(e,t,r,i){return e.apply(t,r)}};function tD(n){return qg(n,"__ignore_ng_zone__")}function nD(n){return qg(n,"__scheduler_tick__")}function qg(n,e){return!Array.isArray(n)||n.length!==1?!1:n[0]?.data?.[e]===!0}var Mt=class{_console=console;handleError(e){this._console.error("ERROR",e)}};function Yg(n){return Kg(n)?n:new Fd(n)}function Kg(n){return n instanceof Error||typeof n=="object"&&n!==null&&typeof n.name=="string"&&typeof n.message=="string"}var Fd=class extends Error{constructor(e){super(String(e),{cause:e}),this.name="ErrorBoundaryWrappedError"}},_n=new g("",{factory:()=>{let n=m(N),e=m(Oe),t=!1,r;return i=>{n.runOutsideAngular(()=>{e.destroyed&&!r?t?console.error("ERROR",i):setTimeout(()=>{throw i}):(r??=e.get(Mt),r.handleError(i))})}}}),Zg={provide:Mr,useValue:()=>{let n=m(Mt,{optional:!0})},multi:!0},rD=new g("",{factory:()=>{let n=m($).defaultView;if(!n)return;let e=m(_n),t=o=>{e(o.reason),o.preventDefault()},r=o=>{o.error?e(o.error):e(new Error(o.message,{cause:o})),o.preventDefault()},i=()=>{n.addEventListener("unhandledrejection",t),n.addEventListener("error",r)};typeof Zone<"u"?Zone.root.run(i):i(),m(Ce).onDestroy(()=>{n.removeEventListener("error",r),n.removeEventListener("unhandledrejection",t)})}});function _u(){return hn([mg(()=>{m(rD)})])}function O(n,e){let[t,r,i]=Kc(n,e?.equal),o=t,a=o[he];return o.set=r,o.update=i,o.asReadonly=Gs.bind(o),o}function Gs(){let n=this[he];if(n.readonlyFn===void 0){let e=()=>this();e[he]=n,n.readonlyFn=e}return n.readonlyFn}var qt=new g("",{factory:()=>iD}),iD="ng";var Ws=new g(""),Vr=new g("",{providedIn:"platform",factory:()=>"unknown"}),ko=new g(""),xn=new g("",{factory:()=>m($).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var Ei=(()=>{class n{view;node;constructor(t,r){this.view=t,this.node=r}static __NG_ELEMENT_ID__=oD}return n})();function oD(){return new Ei(T(),Ve())}var Ut=class{},Mo=new g("",{factory:()=>!0});var xu=new g(""),qs=(()=>{class n{static \u0275prov=G({token:n,providedIn:"root",factory:()=>new Pd})}return n})(),Pd=class{dirtyEffectCount=0;queues=new Map;add(e){this.enqueue(e),this.schedule(e)}schedule(e){e.dirty&&this.dirtyEffectCount++}remove(e){let t=e.zone,r=this.queues.get(t);r.has(e)&&(r.delete(e),e.dirty&&this.dirtyEffectCount--)}enqueue(e){let t=e.zone;this.queues.has(t)||this.queues.set(t,new Set);let r=this.queues.get(t);r.has(e)||r.add(e)}flush(){for(;this.dirtyEffectCount>0;){let e=!1;for(let[t,r]of this.queues)t===null?e||=this.flushQueue(r):e||=t.run(()=>this.flushQueue(r));e||(this.dirtyEffectCount=0)}}flushQueue(e){let t=!1;for(let r of e)r.dirty&&(this.dirtyEffectCount--,t=!0,r.run());return t}},vs=class{constructor(e){this[he]=e}destroy(){this[he].destroy()}};function Fe(n,e){let t=e?.injector??m(V),r=e?.manualCleanup!==!0?t.get(Ce):null,i,o=t.get(Ei,null,{optional:!0}),a=t.get(Ut);return o!==null?(i=Qg(o.view,a,n),r instanceof bs&&r._lView===o.view&&(r=null)):i=lD(n,t.get(qs),a),i.injector=t,r!==null&&(i.onDestroyFns=[r.onDestroy(()=>i.destroy())]),new vs(i)}var Xg=q(C({},Zc),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let n=bo(!1);try{Xc(this)}finally{bo(n)}},cleanup(){if(!this.cleanupFns?.length)return;let n=S(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],S(n)}}}),aD=q(C({},Xg),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(dn(this),this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();this.cleanup(),this.scheduler.remove(this)}}),sD=q(C({},Xg),{consumerMarkedDirty(){this.view[R]|=4096,Fr(this.view),this.notifier.notify(13)},destroy(){if(dn(this),this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();this.cleanup(),this.view[mn]?.delete(this)}});function Qg(n,e,t){let r=Object.create(sD);return r.view=n,r.zone=typeof Zone<"u"?Zone.current:null,r.notifier=e,r.userFn=t,r.fn=Jg(r,t),n[mn]??=new Set,n[mn].add(r),r.consumerMarkedDirty(r),r}function lD(n,e,t){let r=Object.create(aD);return r.userFn=n,r.fn=Jg(r,n),r.scheduler=e,r.notifier=t,r.zone=typeof Zone<"u"?Zone.current:null,r.scheduler.add(r),r.notifier.notify(12),r}function Jg(n,e){return()=>{e(t=>(n.cleanupFns??=[]).push(t))}}function je(n){return typeof n=="function"&&n[he]!==void 0}var No=(()=>{class n{internalPendingTasks=m(Lr);scheduler=m(Ut);errorHandler=m(_n);destroyRef=m(Ce);add(){let t=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(t)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(t))}}run(t){let r=this.add();try{t().catch(i=>{this.destroyRef.destroyed||this.errorHandler(i)}).finally(r)}catch(i){this.destroyRef.destroyed||this.errorHandler(i),r()}}static \u0275prov=G({token:n,providedIn:"root",factory:()=>new n})}return n})();var gl=Symbol("InputSignalNode#UNSET"),Ub=q(C({},ai),{transformFn:void 0,applyValueToInputSignal(n,e){Fn(n,e)}});function bl(n){return{toString:n}.toString()}var re=(function(n){return n[n.TemplateCreateStart=0]="TemplateCreateStart",n[n.TemplateCreateEnd=1]="TemplateCreateEnd",n[n.TemplateUpdateStart=2]="TemplateUpdateStart",n[n.TemplateUpdateEnd=3]="TemplateUpdateEnd",n[n.LifecycleHookStart=4]="LifecycleHookStart",n[n.LifecycleHookEnd=5]="LifecycleHookEnd",n[n.OutputStart=6]="OutputStart",n[n.OutputEnd=7]="OutputEnd",n[n.BootstrapApplicationStart=8]="BootstrapApplicationStart",n[n.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",n[n.BootstrapComponentStart=10]="BootstrapComponentStart",n[n.BootstrapComponentEnd=11]="BootstrapComponentEnd",n[n.ChangeDetectionStart=12]="ChangeDetectionStart",n[n.ChangeDetectionEnd=13]="ChangeDetectionEnd",n[n.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",n[n.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",n[n.AfterRenderHooksStart=16]="AfterRenderHooksStart",n[n.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",n[n.ComponentStart=18]="ComponentStart",n[n.ComponentEnd=19]="ComponentEnd",n[n.DeferBlockStateStart=20]="DeferBlockStateStart",n[n.DeferBlockStateEnd=21]="DeferBlockStateEnd",n[n.DynamicComponentStart=22]="DynamicComponentStart",n[n.DynamicComponentEnd=23]="DynamicComponentEnd",n[n.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",n[n.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",n})(re||{}),nl=class{previousValue;currentValue;firstChange;constructor(e,t,r){this.previousValue=e,this.currentValue=t,this.firstChange=r}isFirstChange(){return this.firstChange}};function $b(n,e,t,r){e!==null?e.applyValueToInputSignal(e,r):n[t]=r}var Gb=null,Ye=(()=>{Gb=eb;let n=()=>eb;return n.ngInherit=!0,n})();function CD(){return Gb}function eb(n){return n.type.prototype.ngOnChanges&&(n.setInput=DD),wD}function wD(){let n=Wb(this),e=n?.current;if(e){let t=n.previous;if(t===Un)n.previous=e;else for(let r in e)t[r]=e[r];n.current=null,this.ngOnChanges(e)}}function DD(n,e,t,r,i){let o=this.declaredInputs[r],a=Wb(n)||ED(n,{previous:Un,current:null}),s=a.current||(a.current={}),l=a.previous,c=l[o];s[o]=new nl(c&&c.currentValue,t,l===Un),$b(n,e,i,t)}var Ru="__ngSimpleChanges__";function Wb(n){return Object.hasOwn(n,Ru)&&n[Ru]||null}function ED(n,e){return n[Ru]=e}var tb=[];var ce=function(n,e=null,t){for(let r=0;r<tb.length;r++){let i=tb[r];i(n,e,t)}};function SD(n,e,t){let{ngOnChanges:r,ngOnInit:i,ngDoCheck:o}=e.type.prototype;if(r){let a=CD()(e);(t.preOrderHooks??=[]).push(n,a),(t.preOrderCheckHooks??=[]).push(n,a)}i&&(t.preOrderHooks??=[]).push(0-n,i),o&&((t.preOrderHooks??=[]).push(n,o),(t.preOrderCheckHooks??=[]).push(n,o))}function qb(n,e){for(let t=e.directiveStart,r=e.directiveEnd;t<r;t++){let o=n.data[t].type.prototype,{ngAfterContentInit:a,ngAfterContentChecked:s,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:d}=o;a&&(n.contentHooks??=[]).push(-t,a),s&&((n.contentHooks??=[]).push(t,s),(n.contentCheckHooks??=[]).push(t,s)),l&&(n.viewHooks??=[]).push(-t,l),c&&((n.viewHooks??=[]).push(t,c),(n.viewCheckHooks??=[]).push(t,c)),d!=null&&(n.destroyHooks??=[]).push(t,d)}}function Qs(n,e,t){Yb(n,e,3,t)}function Js(n,e,t,r){(n[R]&3)===t&&Yb(n,e,t,r)}function Cu(n,e){let t=n[R];(t&3)===e&&(t&=8191,t+=1,n[R]=t)}function Yb(n,e,t,r){let i=r!==void 0?n[Tr]&65535:0,o=r??-1,a=e.length-1,s=0;for(let l=i;l<a;l++)if(typeof e[l+1]=="number"){if(s=e[l],r!=null&&s>=r)break}else e[l]<0&&(n[Tr]+=65536),(s<o||o==-1)&&(ID(n,t,e,l),n[Tr]=(n[Tr]&4294901760)+l+2),l++}function nb(n,e){ce(re.LifecycleHookStart,n,e);let t=S(null);try{e.call(n)}finally{S(t),ce(re.LifecycleHookEnd,n,e)}}function ID(n,e,t,r){let i=t[r]<0,o=t[r+1],a=i?-t[r]:t[r],s=n[a];i?n[R]>>13<n[Tr]>>16&&(n[R]&3)===e&&(n[R]+=8192,nb(s,o)):nb(s,o)}var Ii=-1,Br=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,t,r,i){this.factory=e,this.name=i,this.canSeeViewProviders=t,this.injectImpl=r}};function kD(n){return(n.flags&8)!==0}function MD(n){return(n.flags&16)!==0}function ND(n,e,t){let r=0;for(;r<t.length;){let i=t[r];if(typeof i=="number"){if(i!==0)break;r++;let o=t[r++],a=t[r++],s=t[r++];n.setAttribute(e,a,s,o)}else{let o=i,a=t[++r];TD(o)?n.setProperty(e,o,a):n.setAttribute(e,o,a),r++}}return r}function Kb(n){return n===3||n===4||n===6}function TD(n){return n.charCodeAt(0)===64}function ki(n,e){if(!(e===null||e.length===0))if(n===null||n.length===0)n=e.slice();else{let t=-1;for(let r=0;r<e.length;r++){let i=e[r];typeof i=="number"?t=i:t===0||(t===-1||t===2?rb(n,t,i,null,e[++r]):rb(n,t,i,null,null))}}return n}function rb(n,e,t,r,i){let o=0,a=n.length;if(e===-1)a=-1;else for(;o<n.length;){let s=n[o++];if(typeof s=="number"){if(s===e){a=-1;break}else if(s>e){a=o-1;break}}}for(;o<n.length;){let s=n[o];if(typeof s=="number")break;if(s===t){i!==null&&(n[o+1]=i);return}o++,i!==null&&o++}a!==-1&&(n.splice(a,0,e),o=a+1),n.splice(o++,0,t),i!==null&&n.splice(o++,0,i)}function Zb(n){return n!==Ii}function rl(n){return n&1048575}function AD(n){return n>>20}function il(n,e){let t=AD(n),r=e;for(;t>0;)r=r[Nr],t--;return r}var Ou=!0;function ib(n){let e=Ou;return Ou=n,e}var RD=256,Xb=RD-1,Qb=5,OD=0,Yt={};function FD(n,e,t){let r;typeof t=="string"?r=t.charCodeAt(0)||0:Object.hasOwn(t,kr)&&(r=t[kr]),r==null&&(r=t[kr]=OD++);let i=r&Xb,o=1<<i;e.data[n+(i>>Qb)]|=o}function ol(n,e){let t=Jb(n,e);if(t!==-1)return t;let r=e[M];r.firstCreatePass&&(n.injectorIndex=e.length,wu(r.data,n),wu(e,null),wu(r.blueprint,null));let i=pf(n,e),o=n.injectorIndex;if(Zb(i)){let a=rl(i),s=il(i,e),l=s[M].data;for(let c=0;c<8;c++)e[o+c]=s[a+c]|l[a+c]}return e[o+8]=i,o}function wu(n,e){n.push(0,0,0,0,0,0,0,0,e)}function Jb(n,e){return n.injectorIndex===-1||n.parent&&n.parent.injectorIndex===n.injectorIndex||e[n.injectorIndex+8]===null?-1:n.injectorIndex}function pf(n,e){if(n.parent&&n.parent.injectorIndex!==-1)return n.parent.injectorIndex;let t=0,r=null,i=e;for(;i!==null;){if(r=iy(i),r===null)return Ii;if(t++,i=i[Nr],r.injectorIndex!==-1)return r.injectorIndex|t<<20}return Ii}function Fu(n,e,t){FD(n,e,t)}function PD(n,e){if(e==="class")return n.classes;if(e==="style")return n.styles;let t=n.attrs;if(t){let r=t.length,i=0;for(;i<r;){let o=t[i];if(Kb(o))break;if(o===0)i=i+2;else if(typeof o=="number")for(i++;i<r&&typeof t[i]=="string";)i++;else{if(o===e)return t[i+1];i=i+2}}}return null}function ey(n,e,t){if(t&8||n!==void 0)return n;Ss(e,"NodeInjector")}function ty(n,e,t,r){if(t&8&&r===void 0&&(r=null),(t&3)===0){let i=n[$t],o=nt(void 0);try{return i?i.get(e,r,t&8):Ud(e,r,t&8)}finally{nt(o)}}return ey(r,e,t)}function ny(n,e,t,r=0,i){if(n!==null){if(e[R]&2048&&!(r&2)){let a=BD(n,e,t,r,Yt);if(a!==Yt)return a}let o=ry(n,e,t,r,Yt);if(o!==Yt)return o}return ty(e,t,r,i)}function ry(n,e,t,r,i){let o=VD(t);if(typeof o=="function"){if(!hu(e,n,r))return r&1?ey(i,t,r):ty(e,t,r,i);try{let a;if(a=o(r),a==null&&!(r&8))Ss(t);else return a}finally{gu()}}else if(typeof o=="number"){let a=null,s=Jb(n,e),l=Ii,c=r&1?e[$e][Le]:null;for((s===-1||r&4)&&(l=s===-1?pf(n,e):e[s+8],l===Ii||!ab(r,!1)?s=-1:(a=e[M],s=rl(l),e=il(l,e)));s!==-1;){let d=e[M];if(ob(o,s,d.data)){let u=LD(s,e,t,a,r,c);if(u!==Yt)return u}l=e[s+8],l!==Ii&&ab(r,e[M].data[s+8]===c)&&ob(o,s,e)?(a=d,s=rl(l),e=il(l,e)):s=-1}}return i}function LD(n,e,t,r,i,o){let a=e[M],s=a.data[n+8],l=r==null?yn(s)&&Ou:r!=a&&(s.type&3)!==0,c=i&1&&o===s,d=el(s,a,t,l,c);return d!==null?Oo(e,a,d,s,i):Yt}function el(n,e,t,r,i){let o=n.providerIndexes,a=e.data,s=o&1048575,l=n.directiveStart,c=n.directiveEnd,d=o>>20,u=r?s:s+d,p=i?s+d:c;for(let f=u;f<p;f++){let h=a[f];if(f<l&&t===h||f>=l&&h.type===t)return f}if(i){let f=a[l];if(f&&vn(f)&&f.type===t)return l}return null}function Oo(n,e,t,r,i){let o=n[t],a=e.data;if(o instanceof Br){let s=o;if(s.resolving)throw zd("");let l=ib(s.canSeeViewProviders);s.resolving=!0;let c=a[t].type||a[t],d,u=s.injectImpl?nt(s.injectImpl):null,p=hu(n,r,0),f=S(null);try{o=n[t]=s.factory(void 0,i,a,n,r),e.firstCreatePass&&t>=r.directiveStart&&SD(t,a[t],e)}finally{S(f),u!==null&&nt(u),ib(l),s.resolving=!1,gu()}}return o}function VD(n){if(typeof n=="string")return n.charCodeAt(0)||0;let e=Object.hasOwn(n,kr)?n[kr]:void 0;return typeof e=="number"?e>=0?e&Xb:jD:e}function ob(n,e,t){let r=1<<n;return!!(t[e+(n>>Qb)]&r)}function ab(n,e){return!(n&2)&&!(n&1&&e)}var Cn=class{_tNode;_lView;constructor(e,t){this._tNode=e,this._lView=t}get(e,t,r){return ny(this._tNode,this._lView,e,Dr(r),t)}};function jD(){return new Cn(Ve(),T())}function Dn(n){return bl(()=>{let e=n.prototype.constructor,t=e[go]||Pu(e),r=Object.prototype,i=Object.getPrototypeOf(n.prototype).constructor;for(;i&&i!==r;){let o=i[go]||Pu(i);if(o&&o!==t)return o;i=Object.getPrototypeOf(i)}return o=>new o})}function Pu(n){return Vd(n)?()=>{let e=Pu(Ue(n));return e&&e()}:Er(n)}function BD(n,e,t,r,i){let o=n,a=e,s=r&1?e[$e][Le]:null;for(;o!==null&&a!==null&&a[R]&2048&&!Ci(a);){let l=ry(o,a,t,r|2,Yt);if(l!==Yt)return l;if(r&=-5,r&1&&o===s)return i;let c=o.parent;if(!c){let d=a[Xd];if(d){let u=d.get(t,Yt,r);if(u!==Yt)return u}c=iy(a),a=a[Nr]}o=c}return i}function iy(n){let e=n[M],t=e.type;return t===2?e.declTNode:t===1?n[Le]:null}function hf(n){return PD(Ve(),n)}function B(n){return{token:n.token,providedIn:n.autoProvided===!1?null:"root",factory:n.factory,value:void 0}}function HD(){return Ri(Ve(),T())}function Ri(n,e){return new F(Qe(n,e))}var F=(()=>{class n{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=HD}return n})();function oy(n){return n instanceof F?n.nativeElement:n}function zD(){return this._results[Symbol.iterator]()}var Hr=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new k}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,t){return this._results.reduce(e,t)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,t){this.dirty=!1;let r=dg(e);(this._changesDetected=!cg(this._results,r,t))&&(this._results=r,this.length=r.length,this.last=r[this.length-1],this.first=r[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=zD},UD=/(^-?|--!?)>|<(?=!--|!-$)/g,$D=/(<|>)/g,GD="\u200B$1\u200B";function WD(n){return n.replace(UD,e=>e.replace($D,GD))}function ay(n){let e=n.nextSibling;if(e&&n!==e.previousSibling)throw sy(e);return e}function qD(n){let e=n.firstChild;if(e&&(e.parentNode!==n||e.previousSibling!==null))throw sy(e);return e}function sb(n){let e=n.nodeName;return typeof e=="string"?e:"FORM"}function sy(n){return new Error(`Action failed because the element is clobbered: ${n.outerHTML}`)}function ly(n){return(n.flags&128)===128}var gf=(function(n){return n[n.OnPush=0]="OnPush",n[n.Eager=1]="Eager",n[n.Default=1]="Default",n})(gf||{}),cy=new Map,YD=0;function KD(){return YD++}function ZD(n){cy.set(n[wo],n)}function Lu(n){cy.delete(n[wo])}var lb="__ngContext__";function Mi(n,e){bn(e)?(n[lb]=e[wo],ZD(e)):n[lb]=e}function dy(n){return fy(n[vi])}function uy(n){return fy(n[ht])}function fy(n){for(;n!==null&&!gt(n);)n=n[ht];return n}var Vu;function bf(n){Vu=n}function yf(){if(Vu!==void 0)return Vu;if(typeof document<"u")return document;throw new _(210,!1)}var my="r";var py="di";var hy=!1,gy=new g("",{factory:()=>hy});var cb=new WeakMap;function XD(n,e){if(n==null||typeof n!="object")return;let t=cb.get(n);t||(t=new WeakSet,cb.set(n,t)),t.add(e)}var QD=(n,e,t,r)=>{};function JD(n,e,t,r){QD(n,e,t,r)}function yl(n){return(n.flags&32)===32}var eE=()=>null;function ju(n,e,t=!1){return eE(n,e,t)}function by(n,e){let t=n.contentQueries;if(t!==null){let r=S(null);try{for(let i=0;i<t.length;i+=2){let o=t[i],a=t[i+1];if(a!==-1){let s=n.data[a];So(o),s.contentQueries(2,e[a],a)}}}finally{S(r)}}}function Bu(n,e,t){So(0);let r=S(null);try{e(n,t)}finally{S(r)}}function vf(n,e,t){if(Jd(e)){let r=S(null);try{let i=e.directiveStart,o=e.directiveEnd;for(let a=i;a<o;a++){let s=n.data[a];if(s.contentQueries){let l=t[a];s.contentQueries(1,l,a)}}}finally{S(r)}}}var Ft=(function(n){return n[n.Emulated=0]="Emulated",n[n.None=2]="None",n[n.ShadowDom=3]="ShadowDom",n[n.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",n})(Ft||{}),wn=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}},Hu=class extends wn{getTypeName(){return"HTML"}},zu=class extends wn{getTypeName(){return"Style"}},Uu=class extends wn{getTypeName(){return"Script"}},$u=class extends wn{getTypeName(){return"URL"}},Gu=class extends wn{getTypeName(){return"ResourceURL"}};function yt(n){return n instanceof wn?n.changingThisBreaksApplicationSecurity:n}function Xn(n,e){let t=yy(n);if(t!=null&&t!==e){if(t==="ResourceURL"&&e==="URL")return!0;throw new Error(`Required a safe ${e}, got a ${t} (see ${Ld})`)}return t===e}function yy(n){return n instanceof wn&&n.getTypeName()||null}function _f(n){return new Hu(n)}function xf(n){return new zu(n)}function Cf(n){return new Uu(n)}function wf(n){return new $u(n)}function Df(n){return new Gu(n)}var vy={"http://www.w3.org/2000/svg":jn,"http://www.w3.org/1998/Math/MathML":Ts},Ys;function tE(){if(Ys===void 0&&(Ys=null,zn.trustedTypes))try{Ys=zn.trustedTypes.createPolicy("angular",{createHTML:n=>n,createScript:n=>n,createScriptURL:n=>n})}catch{}return Ys}function vl(n){return tE()?.createHTML(n)||n}var Ks;function nE(){if(Ks===void 0&&(Ks=null,zn.trustedTypes))try{Ks=zn.trustedTypes.createPolicy("angular#unsafe-bypass",{createHTML:n=>n,createScript:n=>n,createScriptURL:n=>n})}catch{}return Ks}function db(n){return nE()?.createHTML(n)||n}function rE(n){let e=new qu(n);return iE()?new Wu(e):e}var Wu=class{inertDocumentHelper;constructor(e){this.inertDocumentHelper=e}getInertBodyElement(e){e="<body><remove></remove>"+e;try{let t=new window.DOMParser().parseFromString(vl(e),"text/html").body;return t===null?this.inertDocumentHelper.getInertBodyElement(e):(t.firstChild?.remove(),t)}catch{return null}}},qu=class{inertDocument;constructor(e){this.inertDocument=e.implementation.createHTMLDocument("sanitization-inert")}getInertBodyElement(e){let t=this.inertDocument.createElement("template");return t.innerHTML=vl(e),t}};function iE(){try{return!!new window.DOMParser().parseFromString(vl(""),"text/html")}catch{return!1}}var oE=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function _l(n){return n=String(n),n.match(oE)?n:"unsafe:"+n}function En(n){let e=Object.create(null);for(let t of n.split(","))e[t]=!0;return e}function zo(...n){let e=Object.create(null);for(let t of n)for(let r in t)Object.hasOwn(t,r)&&(e[r]=!0);return e}var _y=En("area,br,col,hr,img,wbr"),xy=En("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),Cy=En("rp,rt"),aE=zo(Cy,xy),sE=zo(xy,En("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),lE=zo(Cy,En("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),ub=zo(_y,sE,lE,aE),wy=En("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),cE=En("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),dE=En("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),uE=zo(wy,cE,dE),fE=En("script,style,template"),mE=/^_(?:blank|self|parent|top)$/i,fb=/(?:^|[\t\n\f\r ])opener(?:$|[\t\n\f\r ])/i,pE=/(?:^|[\t\n\f\r ])no(?:opener|referrer)(?:$|[\t\n\f\r ])/i,hE=/[\t\n\f\r ]+/,Yu=class{sanitizedSomething=!1;buf=[];sanitizeChildren(e){let t=e.firstChild,r=!0,i=[];for(;t;){if(t.nodeType===Node.ELEMENT_NODE?r=this.startElement(t):t.nodeType===Node.TEXT_NODE?this.chars(t.nodeValue):this.sanitizedSomething=!0,r&&t.firstChild){i.push(t),t=qD(t);continue}for(;t;){t.nodeType===Node.ELEMENT_NODE&&this.endElement(t);let o=ay(t);if(o){t=o;break}t=i.pop()}}return this.buf.join("")}startElement(e){let t=sb(e).toLowerCase();if(!Object.hasOwn(ub,t))return this.sanitizedSomething=!0,!Object.hasOwn(fE,t);this.buf.push("<"),this.buf.push(t);let r=!1;if(t==="a"||t==="area"){let o=e.getAttribute("target");o&&!mE.test(o)&&(r=!0)}let i=e.attributes;for(let o=0;o<i.length;o++){let a=i.item(o),s=a.name,l=s.toLowerCase();if(!Object.hasOwn(uE,l)){this.sanitizedSomething=!0;continue}let c=a.value;if(wy[l]&&(c=_l(c)),l==="rel"){let d=this.sanitizeRel(c,r);if(r=!1,d===null)continue;c=d}this.buf.push(" ",s,'="',mb(c),'"')}return r&&this.buf.push(' rel="noopener"'),this.buf.push(">"),!0}sanitizeRel(e,t){let r=fb.test(e),i=t&&!pE.test(e);if(!r&&!i)return e;r&&(this.sanitizedSomething=!0);let o=e.split(hE).filter(a=>a&&!fb.test(a));return i&&o.push("noopener"),o.length===0?null:o.join(" ")}endElement(e){let t=sb(e).toLowerCase();Object.hasOwn(ub,t)&&!Object.hasOwn(_y,t)&&(this.buf.push("</"),this.buf.push(t),this.buf.push(">"))}chars(e){this.buf.push(mb(e))}},gE=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,bE=/([^\#-~ |!])/g;function mb(n){return n.replace(/&/g,"&amp;").replace(gE,function(e){let t=e.charCodeAt(0),r=e.charCodeAt(1);return"&#"+((t-55296)*1024+(r-56320)+65536)+";"}).replace(bE,function(e){return"&#"+e.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Zs;function xl(n,e){let t=null;try{Zs=Zs||rE(n);let r=e?String(e):"";t=Zs.getInertBodyElement(r);let i=5,o=r;do{if(i===0)throw new Error("Failed to sanitize html because the input is unstable");i--,r=o,o=t.innerHTML,pb(t),t=null,t=Zs.getInertBodyElement(r)}while(r!==o);let s=new Yu().sanitizeChildren(Dy(t)||t);return vl(s)}finally{t&&pb(t)}}function pb(n){let e=Dy(n)||n;for(;e.firstChild;)e.firstChild.remove()}function Dy(n){return"content"in n&&yE(n)?n.content:null}function yE(n){return n.nodeType===Node.ELEMENT_NODE&&n.nodeName==="TEMPLATE"}function vE(n,e){return n.createText(e)}function _E(n,e,t){n.setValue(e,t)}function xE(n,e){return n.createComment(WD(e))}function Ey(n,e,t){return n.createElement(e,t)}function jr(n,e,t,r,i){n.insertBefore(e,t,r,i)}function Sy(n,e,t){n.appendChild(e,t)}function hb(n,e,t,r,i){r!==null?jr(n,e,t,r,i):Sy(n,e,t)}function Iy(n,e,t,r){n.removeChild(null,e,t,r)}function CE(n,e,t,r,i,o,a){if(o==null)a?.(o,r||"",i),n.removeAttribute(e,i,t);else{let s=a==null?Es(o):a(o,r||"",i);n.setAttribute(e,i,s,t)}}function wE(n,e,t){n.setAttribute(e,"style",t)}function DE(n,e,t){t===""?n.removeAttribute(e,"class"):n.setAttribute(e,"class",t)}function ky(n,e,t){let{mergedAttrs:r,classes:i,styles:o}=t;r!==null&&ND(n,e,r),i!==null&&DE(n,e,i),o!==null&&wE(n,e,o)}function EE(n,e=!0){if(n[0]!=":")return[null,n];let t=n.indexOf(":",1);if(t===-1||t===1){if(e)throw new Error(`Unsupported format "${n}" expecting ":namespace:name"`);return[null,n]}return[n.slice(1,t),n.slice(t+1)]}function Oi(n,e,t){if(e!==void 0&&t!==void 0&&IE(e,t)!==ye.HTML)return n;let r=SE();return r?db(r.sanitize(ye.HTML,n)||""):Xn(n,"HTML")?db(yt(n)):xl(yf(),Es(n))}function SE(){let n=T();return n&&n[At].sanitizer}function IE(n,e){let[t,r]=kE(n);return xg(r,e,t)}function kE(n){n=n.toLowerCase();let e=EE(n,!1);if(e[0])return e;let r=Wt()===-1?null:Pr(),i=r?.namespace;if(n==="#host"&&r?.type===2){let o=Qe(r,T());if(o.tagName&&(n=o.tagName.toLowerCase()),i==null){let a=o.namespaceURI;i=a&&vy[a]}}return[i,n]}function ME(n,e,t){let r=n.length;for(;;){let i=n.indexOf(e,t);if(i===-1)return i;if(i===0||n.charCodeAt(i-1)<=32){let o=e.length;if(i+o===r||n.charCodeAt(i+o)<=32)return i}t=i+1}}var My="ng-template";function NE(n,e,t,r){let i=0;if(r){for(;i<e.length&&typeof e[i]=="string";i+=2)if(e[i]==="class"&&ME(e[i+1].toLowerCase(),t,0)!==-1)return!0}else if(Ef(n))return!1;if(i=e.indexOf(1,i),i>-1){let o;for(;++i<e.length&&typeof(o=e[i])=="string";)if(o.toLowerCase()===t)return!0}return!1}function Ef(n){return n.type===4&&n.value!==My}function TE(n,e,t){let r=n.type===4&&!t?My:n.value;return e===r}function AE(n,e,t){let r=4,i=n.attrs,o=i!==null?FE(i):0,a=!1;for(let s=0;s<e.length;s++){let l=e[s];if(typeof l=="number"){if(!a&&!Rt(r)&&!Rt(l))return!1;if(a&&Rt(l))continue;a=!1,r=l|r&1;continue}if(!a)if(r&4){if(r=2|r&1,l!==""&&!TE(n,l,t)||l===""&&e.length===1){if(Rt(r))return!1;a=!0}}else if(r&8){if(i===null||!NE(n,i,l,t)){if(Rt(r))return!1;a=!0}}else{let c=e[++s],d=RE(l,i,Ef(n),t);if(d===-1){if(Rt(r))return!1;a=!0;continue}if(c!==""){let u;if(d>o?u="":u=i[d+1].toLowerCase(),r&2&&c!==u){if(Rt(r))return!1;a=!0}}}}return Rt(r)||a}function Rt(n){return(n&1)===0}function RE(n,e,t,r){if(e===null)return-1;let i=0;if(r||!t){let o=!1;for(;i<e.length;){let a=e[i];if(a===n)return i;if(a===3||a===6)o=!0;else if(a===1||a===2){let s=e[++i];for(;typeof s=="string";)s=e[++i];continue}else{if(a===4)break;if(a===0){i+=4;continue}}i+=o?1:2}return-1}else return PE(e,n)}function Ny(n,e,t=!1){for(let r=0;r<e.length;r++)if(AE(n,e[r],t))return!0;return!1}function OE(n){let e=n.attrs;if(e!=null){let t=e.indexOf(5);if((t&1)===0)return e[t+1]}return null}function FE(n){for(let e=0;e<n.length;e++){let t=n[e];if(Kb(t))return e}return n.length}function PE(n,e){let t=n.indexOf(4);if(t>-1)for(t++;t<n.length;){let r=n[t];if(typeof r=="number")return-1;if(r===e)return t;t++}return-1}function LE(n,e){e:for(let t=0;t<e.length;t++){let r=e[t];if(n.length===r.length){for(let i=0;i<n.length;i++)if(n[i]!==r[i])continue e;return!0}}return!1}function gb(n,e){return n?":not("+e.trim()+")":e}function VE(n){let e=n[0],t=1,r=2,i="",o=!1;for(;t<n.length;){let a=n[t];if(typeof a=="string")if(r&2){let s=n[++t];i+="["+a+(s.length>0?'="'+s+'"':"")+"]"}else r&8?i+="."+a:r&4&&(i+=" "+a);else i!==""&&!Rt(a)&&(e+=gb(o,i),i=""),r=a,o=o||!Rt(r);t++}return i!==""&&(e+=gb(o,i)),e}function Ty(n){return n.map(VE).join(",")}function jE(n){let e=[],t=[],r=1,i=2;for(;r<n.length;){let o=n[r];if(typeof o=="string")i===2?o!==""&&e.push(o,n[++r]):i===8&&t.push(o);else{if(!Rt(i))break;i=o}r++}return t.length&&e.push(1,...t),e}var vt={},Kt=(function(n){return n[n.Important=1]="Important",n[n.DashCase=2]="DashCase",n})(Kt||{}),BE;function Sf(n,e){return BE(n,e)}var If=new Set;var LL=typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";var Cl=(function(n){return n[n.CHANGE_DETECTION=0]="CHANGE_DETECTION",n[n.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",n})(Cl||{}),Zt=new g(""),bb=new Set;function Sn(n){bb.has(n)||(bb.add(n),performance?.mark?.("mark_feature_usage",{detail:{feature:n}}))}var wl=(()=>{class n{impl=null;execute(){this.impl?.execute()}static \u0275prov=G({token:n,providedIn:"root",factory:()=>new n})}return n})(),kf=[0,1,2,3],Mf=(()=>{class n{ngZone=m(N);scheduler=m(Ut);errorHandler=m(Mt,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){m(Zt,{optional:!0})}execute(){let t=this.sequences.size>0;t&&ce(re.AfterRenderHooksStart),this.executing=!0;for(let r of kf)for(let i of this.sequences)if(!(i.erroredOrDestroyed||!i.hooks[r]))try{i.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let o=i.hooks[r];return o(i.pipelinedValue)},i.snapshot))}catch(o){i.erroredOrDestroyed=!0,this.errorHandler?.handleError(o)}this.executing=!1;for(let r of this.sequences)r.afterRun(),r.once&&(this.sequences.delete(r),r.destroy());for(let r of this.deferredRegistrations)this.sequences.add(r);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),t&&ce(re.AfterRenderHooksEnd)}register(t){let{view:r}=t;r!==void 0?((r[Ar]??=[]).push(t),Fr(r),r[R]|=4096):this.addSequence(t)}addSequence(t){this.executing?this.deferredRegistrations.add(t):this.sequences.add(t),this.scheduler.notify(7)}unregister(t){this.executing&&this.sequences.has(t)?(t.erroredOrDestroyed=!0,t.pipelinedValue=void 0,t.once=!0):(this.sequences.delete(t),this.deferredRegistrations.delete(t))}maybeTrace(t,r){return r?r.run(Cl.AFTER_NEXT_RENDER,t):t()}static \u0275prov=G({token:n,providedIn:"root",factory:()=>new n})}return n})(),Fo=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(e,t,r,i,o,a=null){this.impl=e,this.hooks=t,this.view=r,this.once=i,this.snapshot=a,this.unregisterOnDestroy=o?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let e=this.view?.[Ar];e&&(this.view[Ar]=e.filter(t=>t!==this))}};function Nf(n,e){let t=e?.injector??m(V);return Sn("NgAfterRender"),Ay(n,t,e,!1)}function Xt(n,e){let t=e?.injector??m(V);return Sn("NgAfterNextRender"),Ay(n,t,e,!0)}function HE(n){return n instanceof Function?[void 0,void 0,n,void 0]:[n.earlyRead,n.write,n.mixedReadWrite,n.read]}function Ay(n,e,t,r){let i=e.get(wl);i.impl??=e.get(Mf);let o=e.get(Zt,null,{optional:!0}),a=t?.manualCleanup!==!0?e.get(Ce):null,s=e.get(Ei,null,{optional:!0}),l=new Fo(i.impl,HE(n),s?.view,r,a,o?.snapshot(null));return i.impl.register(l),l}var Yn=null,Ry=null;function yb(n,e,t,r){Yn?.maybeQueueEnterAnimation(n,e,t,r)}function vb(n,e,t,r){Yn===null?r(!1):Yn.runLeaveAnimationsWithCallback(n,e,t,r)}function zE(n,e,t){Yn?.cancelLeavingNodes(n,e,t)}function UE(n,e,t){Yn?.trackLeavingNodes(n,e,t)}function _b(n){return Yn!==null&&Yn.reusedNodes.has(n)}function Du(n){Yn?.reusedNodes.delete(n)}function $E(n){Ry?.initViewDetachAnimations(n)}function GE(n){Ry?.clearViewDetachAnimations(n)}function Si(n,e,t,r,i,o,a,s){if(i!=null){let l,c=!1;gt(i)?l=i:bn(i)&&(c=!0,i=i[Tt]);let d=Ge(i);n===0&&r!==null?(yb(s,r,o,t),a==null?Sy(e,r,d):jr(e,r,d,a||null,!0)):n===1&&r!==null?(jr(e,r,d,a||null,!0),zE(o,d,s),_b(d)||yb(s,r,o,t)):n===2?(s?.[vg]?.leave?.has(o.index)&&UE(o,d,s),Du(d),vb(s,o,t,u=>{if(_b(d)){Du(d);return}Iy(e,d,c,u)})):n===3&&(Du(d),vb(s,o,t,()=>{e.destroyNode(d)})),l!=null&&nS(e,n,t,l,o,r,a)}}function WE(n,e){Oy(n,e),e[Tt]=null,e[Le]=null}function qE(n,e,t,r,i,o){r[Tt]=i,r[Le]=e,El(n,r,t,1,i,o)}function Oy(n,e){e[At].changeDetectionScheduler?.notify(9),El(n,e,e[me],2,null,null)}function YE(n){let e=n[vi];if(!e)return Eu(n[M],n);for(;e;){let t=null;if(bn(e))t=e[vi];else{let r=e[Ne];r&&(t=r)}if(!t){for(;e&&!e[ht]&&e!==n;)bn(e)&&Eu(e[M],e),e=e[Ie];e===null&&(e=n),bn(e)&&Eu(e[M],e),t=e&&e[ht]}e=t}}function Tf(n,e){let t=n[Rr],r=t.indexOf(e);t.splice(r,1)}function Dl(n,e){if(Or(e))return;let t=e[me];t.destroyNode&&El(n,e,t,3,null,null),YE(e)}function Eu(n,e){if(Or(e))return;let t=S(null);try{e[R]&=-129,e[R]|=256,e[rt]&&dn(e[rt]),ZE(n,e),KE(n,e),e[M].type===1&&e[me].destroy();let r=e[gn];if(r!==null&&gt(e[Ie])){r!==e[Ie]&&Tf(r,e);let i=e[Gt];i!==null&&i.detachView(n)}Lu(e)}finally{S(t)}}function KE(n,e){let t=n.cleanup,r=e[yi];if(t!==null)for(let a=0;a<t.length-1;a+=2)if(typeof t[a]=="string"){let s=t[a+3];s>=0?r[s]():r[-s].unsubscribe(),a+=2}else{let s=r[t[a+1]];t[a].call(s)}r!==null&&(e[yi]=null);let i=e[fn];if(i!==null){e[fn]=null;for(let a=0;a<i.length;a++){let s=i[a];s()}}let o=e[mn];if(o!==null){e[mn]=null;for(let a of o)a.destroy()}}function ZE(n,e){let t;if(n!=null&&(t=n.destroyHooks)!=null)for(let r=0;r<t.length;r+=2){let i=e[t[r]];if(!(i instanceof Br)){let o=t[r+1];if(Array.isArray(o))for(let a=0;a<o.length;a+=2){let s=i[o[a]],l=o[a+1];ce(re.LifecycleHookStart,s,l);try{l.call(s)}finally{ce(re.LifecycleHookEnd,s,l)}}else{ce(re.LifecycleHookStart,i,o);try{o.call(i)}finally{ce(re.LifecycleHookEnd,i,o)}}}}}function Fy(n,e,t){if(e===null)throw new _(510,!1);return XE(n,e.parent,t)}function XE(n,e,t){let r=e;for(;r!==null&&r.type&168;)e=r,r=e.parent;if(r===null)return t[Tt];if(yn(r)){let{encapsulation:i}=n.data[r.directiveStart+r.componentOffset];if(i===Ft.None||i===Ft.Emulated)return null}return Qe(r,t)}function Py(n,e,t){return JE(n,e,t)}function QE(n,e,t){return n.type&40?Qe(n,t):null}var JE=QE,xb;function Af(n,e,t,r){let i=Fy(n,r,e),o=e[me],a=r.parent||e[Le],s=Py(a,r,e);if(i!=null)if(Array.isArray(t))for(let l=0;l<t.length;l++)hb(o,i,t[l],s,!1);else hb(o,i,t,s,!1);xb!==void 0&&xb(o,r,e,t,i)}function To(n,e){if(e!==null){let t=e.type;if(t&3)return Qe(e,n);if(t&4)return Ku(-1,n[e.index]);if(t&8){let r=e.child;if(r!==null)return To(n,r);{let i=n[e.index];return gt(i)?Ku(-1,i):Ge(i)}}else{if(t&128)return To(n,e.next);if(t&32)return Sf(e,n)()||Ge(n[e.index]);{let r=Ly(n,e);if(r!==null){if(Array.isArray(r))return r[0];let i=pn(n[$e]);return To(i,r)}else return To(n,e.next)}}}return null}function Ly(n,e){if(e!==null){let r=n[$e][Le],i=e.projection;return r.projection[i]}return null}function Ku(n,e){let t=Ne+n+1;if(t<e.length){let r=e[t],i=r[M].firstChild;if(i!==null)return To(r,i)}return e[Gn]}function Rf(n,e,t,r,i,o,a){for(;t!=null;){let s=r[$t];if(t.type===128){t=t.next;continue}let l=r[t.index],c=t.type;if(a&&e===0&&(l&&Mi(Ge(l),r),t.flags|=2),!yl(t))if(c&8)Rf(n,e,t.child,r,i,o,!1),Si(e,n,s,i,l,t,o,r);else if(c&32){let d=Sf(t,r),u;for(;u=d();)Si(e,n,s,i,u,t,o,r);Si(e,n,s,i,l,t,o,r)}else c&16?Vy(n,e,r,t,i,o):Si(e,n,s,i,l,t,o,r);t=a?t.projectionNext:t.next}}function El(n,e,t,r,i,o){n.type===3?eS(t,r,e,i,o):Rf(t,r,n.firstChild,e,i,o,!1)}function eS(n,e,t,r,i){let a=t[M].firstChild,s=a.next,l=Ge(t[a.index]),c=Ge(t[s.index]),d=s.index+1,u=t[d];if(e===1||e===0)r!==null&&(u&&u.hasChildNodes()?jr(n,r,u,i,!0):(jr(n,r,l,i,!0),jr(n,r,c,i,!0)));else if(e===2){if(u||(u=document.createDocumentFragment(),t[d]=u),l&&l.parentNode===u)return;let p=l;for(;p!==null;){let f=p.nextSibling;if(u.appendChild(p),p===c)break;p=f}}}function tS(n,e,t){let r=e[me],i=Fy(n,t,e),o=t.parent||e[Le],a=Py(o,t,e);Vy(r,0,e,t,i,a)}function Vy(n,e,t,r,i,o){let a=t[$e],l=a[Le].projection[r.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let d=l[c];Si(e,n,t[$t],i,d,r,o,t)}else{let c=l,d=a[Ie];ly(r)&&(c.flags|=128),Rf(n,e,c,d,i,o,!0)}}function nS(n,e,t,r,i,o,a){let s=r[Gn],l=Ge(r);if(s!==l&&Si(e,n,t,o,s,i,a),(r[R]&4)===0)for(let c=Ne;c<r.length;c++){let d=r[c];El(d[M],d,n,e,o,s)}}function rS(n,e,t,r,i){if(e)i?n.addClass(t,r):n.removeClass(t,r);else{let o=r.indexOf("-")===-1?void 0:Kt.DashCase;i==null?n.removeStyle(t,r,o):(typeof i=="string"&&i.endsWith("!important")&&(i=i.slice(0,-10),o|=Kt.Important),n.setStyle(t,r,i,o))}}function Of(n,e,t,r,i,o,a,s,l,c,d){let u=Me+r,p=u+i,f=iS(u,p),h=typeof c=="function"?c():c;return f[M]={type:n,blueprint:f,template:t,queries:null,viewQuery:s,declTNode:e,data:f.slice().fill(null,u),bindingStartIndex:u,expandoStartIndex:p,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof o=="function"?o():o,pipeRegistry:typeof a=="function"?a():a,firstChild:null,schemas:l,consts:h,incompleteFirstPass:!1,ssrId:d}}function iS(n,e){let t=[];for(let r=0;r<e;r++)t.push(r<n?null:vt);return t}function oS(n){let e=n.tView;return e===null||e.incompleteFirstPass?n.tView=Of(1,null,n.template,n.decls,n.vars,n.directiveDefs,n.pipeDefs,n.viewQuery,n.schemas,n.consts,n.id):e}function Ff(n,e,t,r,i,o,a,s,l,c,d){let u=e.blueprint.slice();return u[Tt]=i,u[R]=r|4|128|8|64|1024,(c!==null||n&&n[R]&2048)&&(u[R]|=2048),tu(u),u[Ie]=u[Nr]=n,u[ke]=t,u[At]=a||n&&n[At],u[me]=s||n&&n[me],u[$t]=l||n&&n[$t]||null,u[Le]=o,u[wo]=KD(),u[$n]=d,u[Xd]=c,u[$e]=e.type==2?n[$e]:u,u}function aS(n,e,t){let r=Qe(e,n),i=oS(t),o=n[At].rendererFactory,a=Pf(n,Ff(n,i,null,jy(t),r,e,null,o.createRenderer(r,t),null,null,null));return n[e.index]=a}function jy(n){let e=16;return n.onPush&&(e=64),e}function By(n,e,t,r){if(t===0)return-1;let i=e.length;for(let o=0;o<t;o++)e.push(r),n.blueprint.push(r),n.data.push(null);return i}function Pf(n,e){return n[vi]?n[Zd][ht]=e:n[vi]=e,n[Zd]=e,e}function I(n=1){Hy(we(),T(),Wt()+n,!1)}function Hy(n,e,t,r){if(!r)if((e[R]&3)===3){let o=n.preOrderCheckHooks;o!==null&&Qs(e,o,t)}else{let o=n.preOrderHooks;o!==null&&Js(e,o,0,t)}qn(t)}var Uo=(function(n){return n[n.None=0]="None",n[n.SignalBased=1]="SignalBased",n[n.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",n})(Uo||{});function zr(n,e,t,r){let i=S(null);try{let[o,a,s]=n.inputs[t],l=null;(a&Uo.SignalBased)!==0&&(l=e[o][he]),l!==null&&l.transformFn!==void 0?r=l.transformFn(r):s!==null&&(r=s.call(e,r)),n.setInput!==null?n.setInput(e,l,r,t,o):$b(e,l,o,r)}finally{S(i)}}function zy(n,e,t,r,i){let o=Wt(),a=r&2;try{qn(-1),a&&e.length>Me&&Hy(n,e,Me,!1);let s=a?re.TemplateUpdateStart:re.TemplateCreateStart;ce(s,i,t),t(r,i)}finally{qn(o);let s=a?re.TemplateUpdateEnd:re.TemplateCreateEnd;ce(s,i,t)}}function Lf(n,e,t){Gy(n,e,t),(t.flags&64)===64&&Wy(n,e,t)}function $o(n,e,t=Qe){let r=e.localNames;if(r!==null){let i=e.index+1;for(let o=0;o<r.length;o+=2){let a=r[o+1],s=a===-1?t(e,n):n[a];n[i++]=s}}}function sS(n,e,t,r){let o=r.get(gy,hy)||t===Ft.ShadowDom||t===Ft.ExperimentalIsolatedShadowDom,a=n.selectRootElement(e,o);return lS(a),a}function lS(n){cS(n)}var cS=()=>null;function dS(n){return n==="class"?"className":n==="for"?"htmlFor":n==="formaction"?"formAction":n==="innerHtml"?"innerHTML":n==="readonly"?"readOnly":n==="tabindex"?"tabIndex":n}function uS(n,e,t,r,i,o){let a=e[M];if(Hf(n,a,e,t,r)){yn(n)&&fS(e,n.index);return}n.type&3&&(t=dS(t)),Uy(n,e,t,r,i,o)}function Uy(n,e,t,r,i,o){if(n.type&3){let a=Qe(n,e);r=o!=null?o(r,n.value||"",t):r,r=$y(t,a,r),i.setProperty(a,t,r)}else n.type&12}function $y(n,e,t,r=!1){return n==="src"&&(e.tagName==="IMG"||e.tagName==="VIDEO")?t==null?r?t:"":yt(t):t}function fS(n,e){let t=it(e,n);t[R]&16||(t[R]|=64)}function Gy(n,e,t){let r=t.directiveStart,i=t.directiveEnd;yn(t)&&aS(e,t,n.data[r+t.componentOffset]),n.firstCreatePass||ol(t,e);let o=t.initialInputs;for(let a=r;a<i;a++){let s=n.data[a],l=Oo(e,n,a,t);if(Mi(l,e),o!==null&&hS(e,a-r,l,s,t,o),vn(s)){let c=it(t.index,e);c[ke]=Oo(e,n,a,t)}}}function Wy(n,e,t){let r=t.directiveStart,i=t.directiveEnd,o=t.index,a=Fg();try{qn(o);for(let s=r;s<i;s++){let l=n.data[s],c=e[s];js(s),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&mS(l,c)}}finally{qn(-1),js(a)}}function mS(n,e){n.hostBindings!==null&&n.hostBindings(1,e)}function Vf(n,e){let t=n.directiveRegistry,r=null;if(t)for(let i=0;i<t.length;i++){let o=t[i];Ny(e,o.selectors,!1)&&(r??=[],vn(o)?r.unshift(o):r.push(o))}return r}function pS(n,e,t,r,i,o){let a=Qe(n,e);r=$y(t,a,r,!0),CE(e[me],a,o,n.value,t,r,i)}function hS(n,e,t,r,i,o){let a=o[e];if(a!==null)for(let s=0;s<a.length;s+=2){let l=a[s],c=a[s+1];zr(r,t,l,c)}}function jf(n,e,t,r,i){let o=Me+t,a=e[M],s=i(a,e,n,r,t);e[o]=s,wi(n,!0);let l=n.type===2;return l?(ky(e[me],s,n),(kg()===0||xi(n))&&Mi(s,e),Mg()):Mi(s,e),$s()&&(!l||!yl(n))&&Af(a,e,s,n),n}function Bf(n){let e=n;return du()?uu():(e=e.parent,wi(e,!1)),e}function gS(n,e){let t=n[$t];if(!t)return;let r;try{r=t.get(_n,null)}catch{r=null}r?.(e)}function Hf(n,e,t,r,i){let o=n.inputs?.[r],a=n.hostDirectiveInputs?.[r],s=!1;if(a)for(let l=0;l<a.length;l+=2){let c=a[l],d=a[l+1],u=e.data[c];zr(u,t[c],d,i),s=!0}if(o)for(let l of o){let c=t[l],d=e.data[l];zr(d,c,r,i),s=!0}return s}function qy(n,e,t,r,i,o){let a=null,s=null,l=null,c=!1,d=n.directiveToIndex.get(r.type);if(typeof d=="number"?a=d:[a,s,l]=d,s!==null&&l!==null&&n.hostDirectiveInputs&&Object.hasOwn(n.hostDirectiveInputs,i)){let u=n.hostDirectiveInputs[i];for(let p=0;p<u.length;p+=2){let f=u[p];if(f>=s&&f<=l){let h=e.data[f],y=u[p+1];zr(h,t[f],y,o),c=!0}else if(f>l)break}}return a!==null&&Object.hasOwn(r.inputs,i)&&(zr(r,t[a],i,o),c=!0),c}function bS(n,e){let t=it(e,n),r=t[M];yS(r,t);let i=t[Tt];i!==null&&t[$n]===null&&(t[$n]=ju(i,t[$t])),ce(re.ComponentStart);try{zf(r,t,t[ke])}finally{ce(re.ComponentEnd,t[ke])}}function yS(n,e){for(let t=e.length;t<n.blueprint.length;t++)e.push(n.blueprint[t])}function zf(n,e,t){Hs(e);try{let r=n.viewQuery;r!==null&&Bu(1,r,t);let i=n.template;i!==null&&zy(n,e,i,1,t),n.firstCreatePass&&(n.firstCreatePass=!1),e[Gt]?.finishViewCreation(n),n.staticContentQueries&&by(n,e),n.staticViewQueries&&Bu(2,n.viewQuery,t);let o=n.components;o!==null&&vS(e,o)}catch(r){throw n.firstCreatePass&&(n.incompleteFirstPass=!0,n.firstCreatePass=!1),r}finally{e[R]&=-5,zs()}}function vS(n,e){for(let t=0;t<e.length;t++)bS(n,e[t])}function Go(n,e,t,r){let i=S(null);try{let o=e.tView,a=Ff(n,o,t,16,null,e,null,null,r?.injector??null,r?.embeddedViewInjector??null,r?.dehydratedView??null),s=n[e.index];a[gn]=s;let l=n[Gt];return l!==null&&(a[Gt]=l.createEmbeddedView(o)),zf(o,a,t),a}finally{S(i)}}function Ni(n,e){return!e||e.firstChild===null||ly(n)}function Po(n,e,t,r,i=!1){if(n.type===3){let o=n.firstChild,a=o.next,s=Ge(e[o.index]),l=Ge(e[a.index]),c=s;for(;c!==null&&(r.push(c),c!==l);)c=c.nextSibling;return r}for(;t!==null;){if(t.type===128){t=i?t.projectionNext:t.next;continue}let o=e[t.index];if(o!==null)if(gt(o)){let s=o[Gn];s!==o[Tt]&&r.push(Ge(o)),o[R]&4||Yy(o,r),r.push(s)}else r.push(Ge(o));let a=t.type;if(a&8)Po(n,e,t.child,r);else if(a&32){let s=Sf(t,e),l;for(;l=s();)r.push(l)}else if(a&16){let s=Ly(e,t);if(Array.isArray(s))r.push(...s);else{let l=pn(e[$e]);Po(l[M],l,s,r,!0)}}t=i?t.projectionNext:t.next}return r}function Yy(n,e){for(let t=Ne;t<n.length;t++){let r=n[t],i=r[M].firstChild;i!==null&&Po(r[M],r,i,e)}}function Ky(n){if(n[Ar]!==null){for(let e of n[Ar])e.impl.addSequence(e);n[Ar].length=0}}var Zy=[];function _S(n){return n[rt]??xS(n)}function xS(n){let e=Zy.pop()??Object.create(wS);return e.lView=n,e}function CS(n){n.lView[rt]!==n&&(n.lView=null,Zy.push(n))}var wS=q(C({},sn),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{Fr(n.lView)},consumerOnSignalRead(){this.lView[rt]=this}});function DS(n){let e=n[rt]??Object.create(ES);return e.lView=n,e}var ES=q(C({},sn),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{let e=pn(n.lView);for(;e&&!Xy(e[M]);)e=pn(e);e&&nu(e)},consumerOnSignalRead(){this.lView[rt]=this}});function Xy(n){return n.type!==2}function Qy(n){if(n[mn]===null)return;let e=!0;for(;e;){let t=!1;for(let r of n[mn])if(r.dirty&&(t=!0,r.zone===null||Zone.current===r.zone?r.run():r.zone.run(()=>r.run()),n[mn]===null))return;e=t&&!!(n[R]&4096)}}var SS=100;function Jy(n,e=0){let r=n[At].rendererFactory,i=!1;i||r.begin?.();try{IS(n,e)}finally{i||r.end?.()}}function IS(n,e){let t=fu();try{bo(!0),Zu(n,e);let r=0;for(;Eo(n);){if(r===SS)throw new _(103,!1);r++,Zu(n,1)}}finally{bo(t)}}function kS(n,e,t,r){if(Or(e))return;let i=e[R],o=!1,a=!1;Hs(e);let s=!0,l=null,c=null;o||(Xy(n)?(c=_S(e),l=Ht(c)):Ba()===null?(s=!1,c=DS(e),l=Ht(c)):e[rt]&&(dn(e[rt]),e[rt]=null));try{tu(e),Ag(n.bindingStartIndex),t!==null&&zy(n,e,t,2,r);let d=(i&3)===3;if(!o)if(d){let f=n.preOrderCheckHooks;f!==null&&Qs(e,f,null)}else{let f=n.preOrderHooks;f!==null&&Js(e,f,0,null),Cu(e,0)}if(a||MS(e),Qy(e),tv(e,0),n.contentQueries!==null&&by(n,e),!o)if(d){let f=n.contentCheckHooks;f!==null&&Qs(e,f)}else{let f=n.contentHooks;f!==null&&Js(e,f,1),Cu(e,1)}TS(n,e);let u=n.components;u!==null&&rv(e,u,0);let p=n.viewQuery;if(p!==null&&Bu(2,p,r),!o)if(d){let f=n.viewCheckHooks;f!==null&&Qs(e,f)}else{let f=n.viewHooks;f!==null&&Js(e,f,2),Cu(e,2)}if(n.firstUpdatePass===!0&&(n.firstUpdatePass=!1),e[Ns]){for(let f of e[Ns])f();e[Ns]=null}o||(Ky(e),e[R]&=-73)}catch(d){ev(e,d,!o)}finally{c!==null&&(cn(c,l),s&&CS(c)),zs()}}function ev(n,e,t=!1){let r=!1,i=e,o=n,a=S(null);try{for(;o!==null;){if(gt(o)){o=o[Ie];continue}let s=o[_i];if(s)try{let l=n[$e][ke],c=l?.constructor,d={declarationInstance:l,declarationType:c,caughtBy:s},u=S(null);try{s(Yg(i),d)}finally{S(u)}r=!0;break}catch(l){i=l}o=o[Ie]}}finally{S(a)}if(!r)throw t&&Fr(n),i}function tv(n,e){for(let t=dy(n);t!==null;t=uy(t))for(let r=Ne;r<t.length;r++){let i=t[r];nv(i,e)}}function MS(n){for(let e=dy(n);e!==null;e=uy(e)){if(!(e[R]&2))continue;let t=e[Rr];for(let r=0;r<t.length;r++){let i=t[r];nu(i)}}}function NS(n,e,t){ce(re.ComponentStart);let r=it(e,n);try{nv(r,t)}finally{ce(re.ComponentEnd,r[ke])}}function nv(n,e){Rs(n)&&Zu(n,e)}function Zu(n,e){let r=n[M],i=n[R],o=n[rt],a=!!(e===0&&i&16);if(a||=!!(i&64&&e===0),a||=!!(i&1024),a||=!!(o?.dirty&&mr(o)),a||=!1,o&&(o.dirty=!1),n[R]&=-5121,a)kS(r,n,r.template,n[ke]);else if(i&4096){let s=S(null);try{try{Qy(n)}catch(c){ev(n,c,!0)}tv(n,1);let l=r.components;l!==null&&rv(n,l,1),Ky(n)}finally{S(s)}}}function rv(n,e,t){for(let r=0;r<e.length;r++)NS(n,e[r],t)}function TS(n,e){let t=n.hostBindingOpCodes;if(t!==null)try{for(let r=0;r<t.length;r++){let i=t[r];if(i<0)qn(~i);else{let o=i,a=t[++r],s=t[++r];Og(a,o);let l=e[o];ce(re.HostBindingsUpdateStart,l);try{s(2,l)}finally{ce(re.HostBindingsUpdateEnd,l)}}}}finally{qn(-1)}}function Sl(n,e){let t=fu()?64:1088;for(n[At].changeDetectionScheduler?.notify(e);n;){n[R]|=t;let r=pn(n);if(Ci(n)&&!r)return n;n=r}return null}function iv(n,e,t,r){return[n,!0,0,e,null,r,null,t,null,null]}function ov(n,e){let t=Ne+e;if(t<n.length)return n[t]}function Wo(n,e,t,r=!0){let i=e[M];if(AS(i,e,n,t),r){let a=Ku(t,n),s=e[me],l=s.parentNode(n[Gn]);l!==null&&qE(i,n[Le],s,e,l,a)}let o=e[$n];o!==null&&o.firstChild!==null&&(o.firstChild=null)}function av(n,e){let t=Lo(n,e);return t!==void 0&&Dl(t[M],t),t}function Lo(n,e){if(n.length<=Ne)return;let t=Ne+e,r=n[t];if(r){let i=r[gn];i!==null&&i!==n&&Tf(i,r),e>0&&(n[t-1][ht]=r[ht]);let o=xo(n,Ne+e);WE(r[M],r);let a=o[Gt];a!==null&&a.detachView(o[M]),r[Ie]=null,r[ht]=null,r[R]&=-129}return r}function AS(n,e,t,r){let i=Ne+r,o=t.length;r>0&&(t[i-1][ht]=e),r<o-Ne?(e[ht]=t[i],$d(t,Ne+r,e)):(t.push(e),e[ht]=null),e[Ie]=t;let a=e[gn];a!==null&&t!==a&&sv(a,e);let s=e[Gt];s!==null&&s.insertView(n),Os(e),e[R]|=128}function sv(n,e){let t=n[Rr],r=e[Ie];if(bn(r))n[R]|=2;else{let i=r[Ie][$e];e[$e]!==i&&(n[R]|=2)}t===null?n[Rr]=[e]:t.push(e)}var Kn=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let e=this._lView,t=e[M];return Po(t,e,t.firstChild,[])}constructor(e,t){this._lView=e,this._cdRefInjectingView=t}get context(){return this._lView[ke]}set context(e){this._lView[ke]=e}get destroyed(){return Or(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[Ie];if(gt(e)){let t=e[Do],r=t?t.indexOf(this):-1;r>-1&&(Lo(e,r),xo(t,r))}this._attachedToViewContainer=!1}Dl(this._lView[M],this._lView)}onDestroy(e){Fs(this._lView,e)}markForCheck(){Sl(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[R]&=-129}reattach(){Os(this._lView),this._lView[R]|=128}detectChanges(){this._lView[R]|=1024,Jy(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new _(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=Ci(this._lView),t=this._lView[gn];t!==null&&!e&&Tf(t,this._lView),Oy(this._lView[M],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new _(902,!1);this._appRef=e;let t=Ci(this._lView),r=this._lView[gn];r!==null&&!t&&sv(r,this._lView),Os(this._lView)}};var Zn=(()=>{class n{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=RS;constructor(t,r,i){this._declarationLView=t,this._declarationTContainer=r,this.elementRef=i}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(t,r){return this.createEmbeddedViewImpl(t,r)}createEmbeddedViewImpl(t,r,i){let o=Go(this._declarationLView,this._declarationTContainer,t,{embeddedViewInjector:r,dehydratedView:i});return new Kn(o)}}return n})();function RS(){return Il(Ve(),T())}function Il(n,e){return n.type&4?new Zn(e,n,Ri(n,e)):null}function Fi(n,e,t,r,i){let o=n.data[e];if(o===null)o=OS(n,e,t,r,i),Rg()&&(o.flags|=32);else if(o.type&64){o.type=t,o.value=r,o.attrs=i;let a=Ng();o.injectorIndex=a===null?-1:a.injectorIndex}return wi(o,!0),o}function OS(n,e,t,r,i){let o=cu(),a=du(),s=a?o:o&&o.parent,l=n.data[e]=PS(n,s,t,e,r,i);return FS(n,l,o,a),l}function FS(n,e,t,r){n.firstChild===null&&(n.firstChild=e),t!==null&&(r?t.child==null&&e.parent!==null&&(t.child=e):t.next===null&&(t.next=e,e.prev=t))}function PS(n,e,t,r,i,o){let a=e?e.injectorIndex:-1,s=0;return au()&&(s|=128),{type:t,index:r,insertBeforeIndex:null,injectorIndex:a,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:s,providerIndexes:0,value:i,namespace:bu(),attrs:o,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function LS(n){let e=n[Qd]??[],r=n[Ie][me],i=[];for(let o of e)o.data[py]!==void 0?i.push(o):VS(o,r);n[Qd]=i}function VS(n,e){let t=0,r=n.firstChild;if(r){let i=n.data[my];for(;t<i;){let o=ay(r);Iy(e,r,!1),r=o,t++}}}var jS=()=>null,BS=()=>null;function al(n,e){return jS(n,e)}function lv(n,e,t){return BS(n,e,t)}var cv=class{},Re=class{},De=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>HS()};function HS(){let n=T(),e=Ve(),t=it(e.index,n);return(bn(t)?t:n)[me]}var dv=(()=>{class n{static \u0275prov=G({token:n,providedIn:"root",factory:()=>null})}return n})();function uv(n){return n.debugInfo?.className||n.type.name||null}var tl={},sl=class{injector;parentInjector;constructor(e,t){this.injector=e,this.parentInjector=t}get(e,t,r){let i=this.injector.get(e,tl,r);return i!==tl||t===tl?i:this.parentInjector.get(e,t,r)}};function fv(n,e,t){return n[e]=t}function zS(n,e){return n[e]}function ot(n,e,t){if(t===vt)return!1;let r=n[e];return Object.is(r,t)?!1:(n[e]=t,!0)}function Cb(n,e,t,r){let i=ot(n,e,t);return ot(n,e+1,r)||i}function US(n,e,t,r,i,o){let a=Cb(n,e,t,r);return Cb(n,e+2,i,o)||a}function Ao(n,e,t){return function r(i){let o=r.__ngNativeEl__;o!==void 0&&XD(i,o);let a=yn(n)?it(n.index,e):e;Sl(a,5);let s=e[ke],l=wb(e,s,t,i),c=r.__ngNextListenerFn__;for(;c;)l=wb(e,s,c,i)&&l,c=c.__ngNextListenerFn__;return l}}function wb(n,e,t,r){let i=S(null);try{return ce(re.OutputStart,e,t),t(r)!==!1}catch(o){return gS(n,o),!1}finally{ce(re.OutputEnd,e,t),S(i)}}function $S(n,e,t,r,i,o,a,s){let l=xi(n),c=!1,d=null;if(!r&&l&&(d=WS(e,t,o,n.index)),d!==null){let u=d.__ngLastListenerFn__||d;u.__ngNextListenerFn__=a,d.__ngLastListenerFn__=a,c=!0}else{let u=Qe(n,t),p=r?r(u):u;JD(t,p,o,s),r||(s.__ngNativeEl__=u);let f=i.listen(p,o,s);if(!GS(o)){let h=r?y=>r(Ge(y[n.index])):n.index;mv(h,e,t,o,s,f,!1)}}return c}function GS(n){return n.startsWith("animation")||n.startsWith("transition")}function WS(n,e,t,r){let i=n.cleanup;if(i!=null)for(let o=0;o<i.length-1;o+=2){let a=i[o];if(a===t&&i[o+1]===r){let s=e[yi],l=i[o+2];return s&&s.length>l?s[l]:null}typeof a=="string"&&(o+=2)}return null}function mv(n,e,t,r,i,o,a){let s=e.firstCreatePass?iu(e):null,l=ru(t),c=l.length;l.push(i,o),s&&s.push(r,n,c,(c+1)*(a?-1:1))}function Db(n,e,t,r,i){let o=null,a=null,s=null,l=!1,c=n.directiveToIndex.get(t.type);if(typeof c=="number"?o=c:[o,a,s]=c,a!==null&&s!==null&&n.hostDirectiveOutputs&&Object.hasOwn(n.hostDirectiveOutputs,r)){let d=n.hostDirectiveOutputs[r];for(let u=0;u<d.length;u+=2){let p=d[u];if(p>=a&&p<=s)l=!0,ll(n,e,p,d[u+1],r,i);else if(p>s)break}}return Object.hasOwn(t.outputs,r)&&(l=!0,ll(n,e,o,r,r,i)),l}function ll(n,e,t,r,i,o){let a=e[t],s=e[M],c=s.data[t].outputs[r],u=a[c].subscribe(o);mv(n.index,s,e,i,o,u,!0)}function Qn(){pv()}function pv(){let n=T(),e=we(),t=Ve();if(e.firstCreatePass&&qS(e,t),t.controlDirectiveIndex===-1)return;Sn("NgSignalForms");let r=n[t.controlDirectiveIndex];e.data[t.controlDirectiveIndex].controlDef.create(r,new cl(n,e,t))}function Jn(){hv()}function hv(){let n=T(),e=we(),t=Pr();if(t.controlDirectiveIndex===-1)return;let r=e.data[t.controlDirectiveIndex].controlDef,i=n[t.controlDirectiveIndex];r.update(i,new cl(n,e,t))}var cl=class{lView;tView;tNode;hasPassThrough;constructor(e,t,r){this.lView=e,this.tView=t,this.tNode=r,this.hasPassThrough=!!(r.flags&4096)}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return Qe(this.tNode,this.lView)}get descriptor(){return`<${this.tNode.value}>`}listenToCustomControlOutput(e,t){let r=this.tView.data[this.tNode.customControlIndex];Db(this.tNode,this.lView,r,e,Ao(this.tNode,this.lView,t))}listenToCustomControlModel(e){let t=this.tNode.flags&1024?"valueChange":"checkedChange",r=this.tView.data[this.tNode.customControlIndex];Db(this.tNode,this.lView,r,t,Ao(this.tNode,this.lView,e))}setInputOnDirectives(e,t,r){let i=this.tNode.inputs?.[e],o=this.tNode.hostDirectiveInputs?.[e];if(!i&&!o)return!1;let a=!1;if(i)for(let s of i){if(s===this.tNode.controlDirectiveIndex)continue;let l=this.lView[s],c=this.tView.data[s];(!r||r(Sb(l,c,e),l))&&(zr(c,l,e,t),a=!0)}if(o)for(let s=0;s<o.length;s+=2){let l=o[s];if(l===this.tNode.controlDirectiveIndex)continue;let c=this.lView[l],d=o[s+1],u=this.tView.data[l];(!r||r(Sb(c,u,e),c))&&(zr(u,c,d,t),a=!0)}return a}setCustomControlModelInput(e){let t=this.tView.data[this.tNode.customControlIndex],r=this.tNode.flags&1024?"value":"checked";qy(this.tNode,this.tView,this.lView,t,r,e)}customControlHasInput(e){if(this.tNode.customControlIndex===-1)return!1;let t=this.tView.data[this.tNode.customControlIndex];return(t.signalFormsInputPresence??=this._buildCustomControlInputCache(t))[e]===!0}_buildCustomControlInputCache(e){let t={};for(let r in e.inputs)t[r]=!0;if(e.hostDirectives!==null){let r=[...e.hostDirectives];for(;r.length>0;){let i=r.shift();if(typeof i!="function"){for(let a in i.inputs)t[i.inputs[a]]=!0;let o=Eb(i.directive);o!==null&&r.push(...o);continue}for(let o of i()){if(typeof o=="function")continue;if(o.inputs)for(let s=0;s<o.inputs.length;s+=2){let l=o.inputs[s+1]||o.inputs[s];t[l]=!0}let a=Eb(o.directive);a!==null&&r.push(...a)}}}return t}};function Eb(n){return typeof n=="function"&&"\u0275dir"in n?n.\u0275dir.hostDirectives??null:null}function Sb(n,e,t){if(!e.inputs||!Object.hasOwn(e.inputs,t))return;let[r,i]=e.inputs[t];if((i&Uo.SignalBased)!==0){let a=n[r][he];return a.value===gl?void 0:a.value}return n[r]}function qS(n,e,t){for(let i=e.directiveStart;i<e.directiveEnd;i++)if(n.data[i].controlDef){e.controlDirectiveIndex=i;break}if(e.controlDirectiveIndex===-1)return;let r=n.data[e.controlDirectiveIndex].controlDef;if(r.passThroughInput&&(e.inputs?.[r.passThroughInput]?.length??0)>1){e.flags|=4096;return}YS(n,e)}function YS(n,e){for(let t=e.directiveStart;t<e.directiveEnd;t++){let r=n.data[t];if(!(e.directiveToIndex&&!e.directiveToIndex.has(r.type))){if(Ib(r,"value")){e.flags|=1024,e.customControlIndex=t;return}if(Ib(r,"checked")){e.flags|=2048,e.customControlIndex=t;return}}}if(e.hostDirectiveInputs!==null&&e.hostDirectiveOutputs!==null&&e.directiveToIndex!==null){let t=(r,i)=>{let o=e.hostDirectiveInputs[r],a=e.hostDirectiveOutputs[r+"Change"];if(!o||!a)return!1;for(let s=0;s<o.length;s+=2){let l=o[s];for(let c=0;c<a.length;c+=2){let d=a[c];if(l===d)for(let u of e.directiveToIndex.values()){if(!Array.isArray(u))continue;let[p,f,h]=u;if(l>=f&&l<=h)return e.flags|=i,e.customControlIndex=p,!0}}}return!1};if(t("value",1024)||t("checked",2048))return}}function Ib(n,e){return KS(n,e)&&ZS(n,e+"Change")}function KS(n,e){return e in n.inputs}function ZS(n,e){return e in n.outputs}var Vo=Symbol("BINDING"),kb={kind:"input",requiredVars:1};function Mb(n,e,t){let r=T(),i=Wn();if(ot(r,i,t)){let o=r[M],a=Pr(),s=it(a.index,r);Sl(s,1);let l=o.directiveRegistry[n],c=qy(a,o,r,l,e,t)}}function kl(n,e){if(n==="formField"){let r={[Vo]:kb,create:()=>{pv()},update:()=>{Mb(r.targetIdx,n,e()),hv()}};return r}let t={[Vo]:kb,update:()=>Mb(t.targetIdx,n,e())};return t}var Gr=new g("");function dl(n,e,t){let r=t?n.styles:null,i=t?n.classes:null,o=0;if(e!==null)for(let a=0;a<e.length;a++){let s=e[a];if(typeof s=="number")o=s;else if(o==1)i=xs(i,s);else if(o==2){let l=s,c=e[++a];r=xs(r,l+": "+c+";")}}t?n.styles=r:n.stylesWithoutHost=r,t?n.classes=i:n.classesWithoutHost=i}function Be(n,e=0){let t=T();if(t===null)return P(n,e);let r=Ve();return ny(r,t,Ue(n),e)}function gv(n,e,t,r,i){let o=r===null?null:{"":-1},a=i(n,t);if(a!==null){let s=a,l=null,c=null;for(let d of a)if(d.resolveHostDirectives!==null){[s,l,c]=d.resolveHostDirectives(a);break}JS(n,e,t,s,o,l,c)}o!==null&&r!==null&&XS(t,r,o)}function XS(n,e,t){let r=n.localNames=[];for(let i=0;i<e.length;i+=2){let o=t[e[i+1]];if(o==null)throw new _(-301,!1);r.push(e[i],o)}}function QS(n,e,t){e.componentOffset=t,(n.components??=[]).push(e.index)}function JS(n,e,t,r,i,o,a){let s=r.length,l=null;for(let p=0;p<s;p++){let f=r[p];l===null&&vn(f)&&(l=f,QS(n,t,p)),Fu(ol(t,e),n,f.type)}o0(t,n.data.length,s),l?.viewProvidersResolver&&l.viewProvidersResolver(l);for(let p=0;p<s;p++){let f=r[p];f.providersResolver&&f.providersResolver(f)}let c=!1,d=!1,u=By(n,e,s,null);s>0&&(t.directiveToIndex=new Map);for(let p=0;p<s;p++){let f=r[p];if(t.mergedAttrs=ki(t.mergedAttrs,f.hostAttrs),t0(n,t,e,u,f),i0(u,f,i),a!==null&&a.has(f)){let[y,w]=a.get(f);t.directiveToIndex.set(f.type,[u,y+t.directiveStart,w+t.directiveStart])}else(o===null||!o.has(f))&&t.directiveToIndex.set(f.type,u);f.contentQueries!==null&&(t.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(t.flags|=64);let h=f.type.prototype;!c&&(h.ngOnChanges||h.ngOnInit||h.ngDoCheck)&&((n.preOrderHooks??=[]).push(t.index),c=!0),!d&&(h.ngOnChanges||h.ngDoCheck)&&((n.preOrderCheckHooks??=[]).push(t.index),d=!0),u++}e0(n,t,o)}function e0(n,e,t){for(let r=e.directiveStart;r<e.directiveEnd;r++){let i=n.data[r];if(t===null||!t.has(i))Nb(0,e,i,r),Nb(1,e,i,r),Ab(e,r,!1);else{let o=t.get(i);Tb(0,e,o,r),Tb(1,e,o,r),Ab(e,r,!0)}}}function Nb(n,e,t,r){let i=n===0?t.inputs:t.outputs;for(let o in i)if(Object.hasOwn(i,o)){let a;n===0?(a=e.inputs??={},bv(e,o)):a=e.outputs??={},a[o]??=[],a[o].push(r)}}function Tb(n,e,t,r){let i=n===0?t.inputs:t.outputs;for(let o in i)if(Object.hasOwn(i,o)){let a=i[o],s;n===0?(s=e.hostDirectiveInputs??={},bv(e,a)):s=e.hostDirectiveOutputs??={},s[a]??=[],s[a].push(r,o)}}function bv(n,e){e==="class"?n.flags|=8:e==="style"&&(n.flags|=16)}function Ab(n,e,t){let{attrs:r,inputs:i,hostDirectiveInputs:o}=n;if(r===null||!t&&i===null||t&&o===null||Ef(n)){n.initialInputs??=[],n.initialInputs.push(null);return}let a=null,s=0;for(;s<r.length;){let l=r[s];if(l===0){s+=4;continue}else if(l===5){s+=2;continue}else if(typeof l=="number")break;if(!t&&Object.hasOwn(i,l)){let c=i[l];for(let d of c)if(d===e){a??=[],a.push(l,r[s+1]);break}}else if(t&&Object.hasOwn(o,l)){let c=o[l];for(let d=0;d<c.length;d+=2)if(c[d]===e){a??=[],a.push(c[d+1],r[s+1]);break}}s+=2}n.initialInputs??=[],n.initialInputs.push(a)}function t0(n,e,t,r,i){n.data[r]=i;let o=i.factory||(i.factory=Er(i.type,!0)),a=new Br(o,vn(i),Be,null);n.blueprint[r]=a,t[r]=a,n0(n,e,r,By(n,t,i.hostVars,vt),i)}function n0(n,e,t,r,i){let o=i.hostBindings;if(o){let a=n.hostBindingOpCodes;a===null&&(a=n.hostBindingOpCodes=[]);let s=~e.index;r0(a)!=s&&a.push(s),a.push(t,r,o)}}function r0(n){let e=n.length;for(;e>0;){let t=n[--e];if(typeof t=="number"&&t<0)return t}return 0}function i0(n,e,t){if(t){if(e.exportAs)for(let r=0;r<e.exportAs.length;r++)t[e.exportAs[r]]=n;vn(e)&&(t[""]=n)}}function o0(n,e,t){n.flags|=1,n.directiveStart=e,n.directiveEnd=e+t,n.providerIndexes=e}function Uf(n,e,t,r,i,o,a,s){let l=e[M],c=l.consts,d=bt(c,a),u=Fi(l,n,t,r,d);return o&&gv(l,e,u,bt(c,s),i),u.mergedAttrs=ki(u.mergedAttrs,u.attrs),u.attrs!==null&&dl(u,u.attrs,!1),u.mergedAttrs!==null&&dl(u,u.mergedAttrs,!0),l.queries!==null&&l.queries.elementStart(l,u),u}function $f(n,e){qb(n,e),Jd(e)&&n.queries.elementEnd(e)}function a0(n,e,t,r,i,o){let a=e.consts,s=bt(a,i),l=Fi(e,n,t,r,s);if(l.mergedAttrs=ki(l.mergedAttrs,l.attrs),o!=null){let c=bt(a,o);l.localNames=[];for(let d=0;d<c.length;d+=2)l.localNames.push(c[d],-1)}return l.attrs!==null&&dl(l,l.attrs,!1),l.mergedAttrs!==null&&dl(l,l.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,l),l}var Gf="en-US";function s0(){return typeof $localize<"u"&&$localize.locale||Gf}var Ml=new g("",{factory:()=>m(Ml,{optional:!0,skipSelf:!0})||s0()});var yv=typeof ShadowRoot<"u",l0=typeof Document<"u";function c0(n){return Object.keys(n).map(e=>{let[t,r,i]=n[e],o={propName:t,templateName:e,isSignal:(r&Uo.SignalBased)!==0};return i&&(o.transform=i),o})}function d0(n){return Object.keys(n).map(e=>({propName:n[e],templateName:e}))}function u0(n,e,t){let r=e instanceof Oe?e:e?.injector;return r&&n.getStandaloneInjector!==null&&(r=n.getStandaloneInjector(r)||r),r?new sl(t,r):t}function f0(n){let e=n.get(Re,null);if(e===null)throw new _(407,!1);let t=n.get(dv,null),r=n.get(Ut,null),i=n.get(Zt,null,{optional:!0});return{rendererFactory:e,sanitizer:t,changeDetectionScheduler:r,ngReflect:!1,tracingService:i,locale:n.get(Ml,Gf)}}function m0(n,e,t){let r=vv(n);return Ey(e,r,r==="svg"?jn:r==="math"?Ts:t)}function p0(n){if((n&&"localName"in n&&typeof n.localName=="string"?n.localName:n?.tagName)?.toLowerCase()==="script")throw new _(905,!1)}function vv(n){return(n.selectors[0][0]||"div").toLowerCase()}var Ti=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=c0(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=d0(this.componentDef.outputs),this.cachedOutputs}constructor(e,t){this.componentDef=e,this.ngModule=t,this.componentType=e.type,this.selector=Ty(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!t}create(e,t,r,i,o,a,s,l){ce(re.DynamicComponentStart);let c=S(null);try{let d=this.componentDef,u=u0(d,i||this.ngModule,e),p=f0(u),f=p.tracingService;return f&&f.componentCreate?f.componentCreate(uv(d),()=>this.createComponentRef(p,u,t,r,o,a,s,l),d.type):this.createComponentRef(p,u,t,r,o,a,s,l)}finally{S(c)}}createComponentRef(e,t,r,i,o,a,s,l){let c=this.componentDef,d=h0(i,c,a,o,l),u=e.rendererFactory.createRenderer(null,c),p=i?sS(u,i,c.encapsulation,t):m0(c,u,s??null);p0(p);let f=t.get(Gr,null),h=g0(p,()=>t.get($,null)??yf());f&&f.addHost(h);let y=a?.some(Rb)||o?.some(z=>typeof z!="function"&&z.bindings.some(Rb)),w=Ff(null,d,null,512|jy(c),null,null,e,u,t,null,ju(p,t,!0));f&&yv&&h instanceof ShadowRoot&&Fs(w,()=>{f.removeHost(h)}),w[Me]=p,Hs(w);let A=null;try{let z=Uf(Me,w,2,"#host",()=>d.directiveRegistry,!0,0);ky(u,p,z),Mi(p,w),Gy(d,w,z),A=it(z.index,w),i&&(A[$n]=ju(p,A[$t])),(z.flags&64)===64&&Wy(d,w,z),vf(d,z,w),$f(d,z),r!==void 0&&y0(z,this.ngContentSelectors,r),w[ke]=A[ke],zf(d,w,null)}catch(z){throw A!==null&&Lu(A),Lu(w),z}finally{ce(re.DynamicComponentEnd),zs()}return new ul(this.componentType,w,!!y)}};function h0(n,e,t,r,i){let o=n?["ng-version","22.3.4"]:jE(e.selectors[0]),a=null,s=null,l=0;if(t)for(let u of t)l+=u[Vo].requiredVars,u.create&&(u.targetIdx=0,(a??=[]).push(u)),u.update&&(u.targetIdx=0,(s??=[]).push(u));if(r)for(let u=0;u<r.length;u++){let p=r[u];if(typeof p!="function")for(let f of p.bindings){l+=f[Vo].requiredVars;let h=u+1;f.create&&(f.targetIdx=h,(a??=[]).push(f)),f.update&&(f.targetIdx=h,(s??=[]).push(f))}}let c=[e];if(r)for(let u of r){let p=typeof u=="function"?u:u.type,f=Ds(p);c.push(f)}return Of(0,null,b0(a,s),1,l,c,null,null,null,[o],null)}function g0(n,e){let t=n.getRootNode?.();return l0&&t instanceof Document?t.head:t&&yv&&t instanceof ShadowRoot?t:e().head}function b0(n,e){return!n&&!e?null:t=>{if(t&1&&n)for(let r of n)r.create();if(t&2&&e)for(let r of e)r.update()}}function Rb(n){let e=n[Vo].kind;return e==="input"||e==="twoWay"}var ul=class extends cv{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,t,r){super(),this._rootLView=t,this._hasInputBindings=r,this._tNode=As(t[M],Me),this.location=Ri(this._tNode,t),this.instance=it(this._tNode.index,t)[ke],this.hostView=this.changeDetectorRef=new Kn(t,void 0),this.componentType=e}setInput(e,t){this._hasInputBindings;let r=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),t))return;let i=this._rootLView,o=Hf(r,i[M],i,e,t);this.previousInputValues.set(e,t);let a=it(r.index,i);Sl(a,1)}get injector(){return new Cn(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function y0(n,e,t){let r=n.projection=[];for(let i=0;i<e.length;i++){let o=t[i];r.push(o!=null&&o.length?Array.from(o):null)}}var Qt=(()=>{class n{static __NG_ELEMENT_ID__=v0}return n})();function v0(){let n=Ve();return _v(n,T())}var Xu=class n extends Qt{_lContainer;_hostTNode;_hostLView;constructor(e,t,r){super(),this._lContainer=e,this._hostTNode=t,this._hostLView=r}get element(){return Ri(this._hostTNode,this._hostLView)}get injector(){return new Cn(this._hostTNode,this._hostLView)}get parentInjector(){let e=pf(this._hostTNode,this._hostLView);if(Zb(e)){let t=il(e,this._hostLView),r=rl(e),i=t[M].data[r+8];return new Cn(i,t)}else return new Cn(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let t=Ob(this._lContainer);return t!==null&&t[e]||null}get length(){return this._lContainer.length-Ne}createEmbeddedView(e,t,r){let i,o,a;typeof r=="number"?i=r:r!=null&&(i=r.index,o=r.injector,a=r.onError);let s=al(this._lContainer,e.ssrId),l=e.createEmbeddedViewImpl(t||{},o,s);return a&&(l._lView[_i]=a),this.insertImpl(l,i,Ni(this._hostTNode,s)),l}createComponent(e,t,r,i,o,a,s){let l,c,d=t||{};l=d.index,r=d.injector,i=d.projectableNodes,o=d.environmentInjector||d.ngModuleRef,a=d.directives,s=d.bindings,c=d.onError;let u=new Ti(Hn(e)),p=r||this.parentInjector;if(!o&&u.ngModule==null){let z=this.parentInjector.get(Oe,null);z&&(o=z)}let f=Hn(u.componentType??{}),h=al(this._lContainer,f?.id??null),y=h?.firstChild??null,w=u.create(p,i,y,o,a,s,this._getHostElementNamespace());return c&&(w.hostView._lView[_i]=c),this.insertImpl(w.hostView,l,Ni(this._hostTNode,h)),w}_getHostElementNamespace(){let e=xv(this._lContainer);if(!e||e.namespaceURI==null)return null;let t=vy[e.namespaceURI]??null;return t===jn&&e.tagName?.toLowerCase()==="foreignobject"?null:t}insert(e,t){return this.insertImpl(e,t,!0)}insertImpl(e,t,r){let i=e._lView;if(Dg(i)){let s=this.indexOf(e);if(s!==-1)this.detach(s);else{let l=i[Ie],c=new n(l,l[Le],l[Ie]);c.detach(c.indexOf(e))}}let o=this._adjustIndex(t),a=this._lContainer;return Wo(a,i,o,r),e.attachToViewContainerRef(),$d(Su(a),o,e),e}move(e,t){return this.insert(e,t)}indexOf(e){let t=Ob(this._lContainer);return t!==null?t.indexOf(e):-1}remove(e){let t=this._adjustIndex(e,-1),r=Lo(this._lContainer,t);r&&(xo(Su(this._lContainer),t),Dl(r[M],r))}detach(e){let t=this._adjustIndex(e,-1),r=Lo(this._lContainer,t);return r&&xo(Su(this._lContainer),t)!=null?new Kn(r):null}_adjustIndex(e,t=0){return e??this.length+t}};function Ob(n){return n[Do]}function Su(n){return n[Do]||(n[Do]=[])}function _v(n,e){let t,r=e[n.index];return gt(r)?t=r:(t=iv(r,e,null,n),e[n.index]=t,Pf(e,t)),x0(t,e,n,r),new Xu(t,n,e)}function _0(n,e){let t=n[me],r=t.createComment(""),i=Qe(e,n),o=t.parentNode(i);return jr(t,o,r,t.nextSibling(i),!1),r}function xv(n){let e=n[Ie],t=e[me].parentNode(n[Gn]);if(t)return t;let r=n[Le].parent;for(;r!==null&&!(r.type&2);)r=r.parent;if(r!==null)return Qe(r,e);let i=e[gn];return i===null?null:xv(i)}var x0=D0,C0=()=>!1;function w0(n,e,t){return C0(n,e,t)}function D0(n,e,t,r){if(n[Gn])return;let i;t.type&8?i=Ge(r):i=_0(e,t),n[Gn]=i}var Qu=class n{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new n(this.queryList)}setDirty(){this.queryList.setDirty()}},Ju=class n{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let t=e.queries;if(t!==null){let r=e.contentQueries!==null?e.contentQueries[0]:t.length,i=[];for(let o=0;o<r;o++){let a=t.getByIndex(o),s=this.queries[a.indexInDeclarationView];i.push(s.clone())}return new n(i)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let t=0;t<this.queries.length;t++)qf(e,t).matches!==null&&this.queries[t].setDirty()}},fl=class{flags;read;predicate;constructor(e,t,r=null){this.flags=t,this.read=r,typeof e=="string"?this.predicate=M0(e):this.predicate=e}},ef=class n{queries;constructor(e=[]){this.queries=e}elementStart(e,t){for(let r=0;r<this.queries.length;r++)this.queries[r].elementStart(e,t)}elementEnd(e){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(e)}embeddedTView(e){let t=null;for(let r=0;r<this.length;r++){let i=t!==null?t.length:0,o=this.getByIndex(r).embeddedTView(e,i);o&&(o.indexInDeclarationView=r,t!==null?t.push(o):t=[o])}return t!==null?new n(t):null}template(e,t){for(let r=0;r<this.queries.length;r++)this.queries[r].template(e,t)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},tf=class n{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,t=-1){this.metadata=e,this._declarationNodeIndex=t}elementStart(e,t){this.isApplyingToNode(t)&&this.matchTNode(e,t)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,t){this.elementStart(e,t)}embeddedTView(e,t){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,t),new n(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,r=e.parent;for(;r!==null&&r.type&8&&r.index!==t;)r=r.parent;return t===(r!==null?r.index:-1)}return this._appliesToNextNode}matchTNode(e,t){let r=this.metadata.predicate;if(Array.isArray(r))for(let i=0;i<r.length;i++){let o=r[i];this.matchTNodeWithReadOption(e,t,E0(t,o)),this.matchTNodeWithReadOption(e,t,el(t,e,o,!1,!1))}else r===Zn?t.type&4&&this.matchTNodeWithReadOption(e,t,-1):this.matchTNodeWithReadOption(e,t,el(t,e,r,!1,!1))}matchTNodeWithReadOption(e,t,r){if(r!==null){let i=this.metadata.read;if(i!==null)if(i===F||i===Qt||i===V||i===Zn&&t.type&4)this.addMatch(t.index,-2);else{let o=el(t,e,i,!1,!1);o!==null&&this.addMatch(t.index,o)}else this.addMatch(t.index,r)}}addMatch(e,t){this.matches===null?this.matches=[e,t]:this.matches.push(e,t)}};function E0(n,e){let t=n.localNames;if(t!==null){for(let r=0;r<t.length;r+=2)if(t[r]===e)return t[r+1]}return null}function S0(n,e){return n.type&11?Ri(n,e):n.type&4?Il(n,e):null}function I0(n,e,t,r){return t===-1?S0(e,n):t===-2?k0(n,e,r):Oo(n,n[M],t,e)}function k0(n,e,t){if(t===F)return Ri(e,n);if(t===Zn)return Il(e,n);if(t===Qt)return _v(e,n);if(t===V)return new Cn(e,n)}function Cv(n,e,t,r){let i=e[Gt].queries[r];if(i.matches===null){let o=n.data,a=t.matches,s=[];for(let l=0;a!==null&&l<a.length;l+=2){let c=a[l];if(c<0)s.push(null);else{let d=o[c];s.push(I0(e,d,a[l+1],t.metadata.read))}}i.matches=s}return i.matches}function nf(n,e,t,r){let i=n.queries.getByIndex(t),o=i.matches;if(o!==null){let a=Cv(n,e,i,t);for(let s=0;s<o.length;s+=2){let l=o[s];if(l>0)r.push(a[s/2]);else{let c=o[s+1],d=e[-l];for(let u=Ne;u<d.length;u++){let p=d[u];p[gn]===p[Ie]&&nf(p[M],p,c,r)}if(d[Rr]!==null){let u=d[Rr];for(let p=0;p<u.length;p++){let f=u[p];nf(f[M],f,c,r)}}}}}return r}function Wf(n,e){return n[Gt].queries[e].queryList}function wv(n,e,t){let r=new Hr((t&4)===4);return Ig(n,e,r,r.destroy),(e[Gt]??=new Ju).queries.push(new Qu(r))-1}function Dv(n,e,t){let r=we();return r.firstCreatePass&&(Sv(r,new fl(n,e,t),-1),(e&2)===2&&(r.staticViewQueries=!0)),wv(r,T(),e)}function Ev(n,e,t,r){let i=we();if(i.firstCreatePass){let o=Ve();Sv(i,new fl(e,t,r),o.index),N0(i,n),(t&2)===2&&(i.staticContentQueries=!0)}return wv(i,T(),t)}function M0(n){return n.split(",").map(e=>e.trim())}function Sv(n,e,t){n.queries===null&&(n.queries=new ef),n.queries.track(new tf(e,t))}function N0(n,e){let t=n.contentQueries||(n.contentQueries=[]),r=t.length?t[t.length-1]:-1;e!==r&&t.push(n.queries.length-1,e)}function qf(n,e){return n.queries.getByIndex(e)}function Iv(n,e){let t=n[M],r=qf(t,e);return r.crossesNgTemplate?nf(t,n,e,[]):Cv(t,n,r,e)}function kv(n,e,t){let r,i=so(()=>{r._dirtyCounter();let o=T0(r,n);if(e&&o===void 0)throw new _(-951,!1);return o});return r=i[he],r._dirtyCounter=O(0),r._flatValue=void 0,i}function Yf(n){return kv(!0,!1,n)}function Kf(n){return kv(!0,!0,n)}function Mv(n,e){let t=n[he];t._lView=T(),t._queryIndex=e,t._queryList=Wf(t._lView,e),t._queryList.onDirty(()=>t._dirtyCounter.update(r=>r+1))}function T0(n,e){let t=n._lView,r=n._queryIndex;if(t===void 0||r===void 0||t[R]&4)return e?void 0:mt;let i=Wf(t,r),o=Iv(t,r);return i.reset(o,oy),e?i.first:i._changesDetected||n._flatValue===void 0?n._flatValue=i.toArray():n._flatValue}function Wr(n){return!!n&&typeof n.then=="function"}function Zf(n){return!!n&&typeof n.subscribe=="function"}var Ur=class{};var jo=class extends Ur{injector;instance=null;constructor(e){super();let t=new Ir([...e.providers,{provide:Ur,useValue:this}],e.parent||bi(),e.debugName,new Set(["environment"]));this.injector=t,e.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function Nv(n,e,t=null){return new jo({providers:n,parent:e,debugName:t,runEnvironmentInitializers:!0}).injector}var A0=(()=>{class n{_injector;cachedInjectors=new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let r=qd(!1,t.type),i=r.length>0?Nv([r],this._injector,""):null;this.cachedInjectors.set(t,i)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=G({token:n,providedIn:"environment",factory:()=>new n(P(Oe))})}return n})();function te(n){return bl(()=>{let e=Tv(n),t=q(C({},e),{decls:n.decls,vars:n.vars,template:n.template,consts:n.consts||null,ngContentSelectors:n.ngContentSelectors,onPush:n.changeDetection!==gf.Eager,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&n.dependencies||null,getStandaloneInjector:e.standalone?i=>i.get(A0).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,data:n.data||{},encapsulation:n.encapsulation||Ft.Emulated,styles:n.styles||mt,_:null,schemas:n.schemas||null,tView:null,id:""});e.standalone&&Sn("NgStandalone"),Av(t);let r=n.dependencies;return t.directiveDefs=Fb(r,R0),t.pipeDefs=Fb(r,og),t.id=P0(t),t})}function R0(n){return Hn(n)||Ds(n)}function O0(n,e){if(n==null)return Un;let t={};for(let r in n)if(Object.hasOwn(n,r)){let i=n[r],o,a,s,l;Array.isArray(i)?(s=i[0],o=i[1],a=i[2]??o,l=i[3]||null):(o=i,a=i,s=Uo.None,l=null),t[o]=[r,s,l],e[o]=a}return t}function F0(n){if(n==null)return Un;let e={};for(let t in n)Object.hasOwn(n,t)&&(e[n[t]]=t);return e}function W(n){return bl(()=>{let e=Tv(n);return Av(e),e})}function Tv(n){let e={};return{type:n.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:n.hostBindings||null,hostVars:n.hostVars||0,hostAttrs:n.hostAttrs||null,contentQueries:n.contentQueries||null,declaredInputs:e,inputConfig:n.inputs||Un,exportAs:n.exportAs||null,standalone:n.standalone??!0,selectors:n.selectors||mt,viewQuery:n.viewQuery||null,features:n.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:O0(n.inputs,e),outputs:F0(n.outputs),debugInfo:null}}function Av(n){n.features?.forEach(e=>e(n))}function Fb(n,e){return n?()=>{let t=typeof n=="function"?n():n,r=[];for(let i of t){let o=e(i);o!==null&&r.push(o)}return r}:null}function P0(n){let e=0,t=typeof n.consts=="function"?"":n.consts,r=[n.selectors,n.ngContentSelectors,n.hostVars,n.hostAttrs,t,n.vars,n.decls,n.encapsulation,n.standalone,n.exportAs,JSON.stringify(n.inputs),JSON.stringify(n.outputs),Object.getOwnPropertyNames(n.type.prototype),!!n.contentQueries,!!n.viewQuery];for(let o of r.join("|"))e=Math.imul(31,e)+o.charCodeAt(0)<<0;return e+=2147483648,"c"+e}var Rv=new g("");var Xf=(()=>{class n{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,r)=>{this.resolve=t,this.reject=r});appInits=m(Rv,{optional:!0})??[];injector=m(V);destroyRef=m(Ce);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let i of this.appInits){if(this.destroyRef.destroyed)break;let o=Nt(this.injector,i);if(Wr(o))t.push(o);else if(Zf(o)){let a=new Promise((s,l)=>{let c=!1,d,u=()=>{c=!0,d?.(),d=void 0},p=o.subscribe({complete:()=>{u(),s()},error:f=>{u(),l(f)}});c||(this.destroyRef.destroyed?(p?.unsubscribe?.(),u(),s()):d=this.destroyRef.onDestroy(()=>{p?.unsubscribe?.(),u(),s()}))});t.push(a)}}let r=()=>{this.done=!0,this.resolve()};if(this.destroyRef.destroyed)t.length>0&&Promise.all(t).catch(()=>{}),this.resolve();else if(t.length===0)r();else{let i=this.destroyRef.onDestroy(()=>{this.resolve()});Promise.all(t).then(()=>{i(),this.destroyRef.destroyed||r()}).catch(o=>{i(),this.destroyRef.destroyed||this.reject(o)})}this.initialized=!0}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();function Nl(n){return e=>{e.controlDef={create:(t,r)=>{t?.\u0275ngControlCreate(r)},update:(t,r)=>{t?.\u0275ngControlUpdate?.(r)},passThroughInput:n}}}function L0(n){return Object.getPrototypeOf(n.prototype).constructor}function _t(n){let e=L0(n.type),t=!0,r=[n];for(;e&&e!==Function.prototype&&e!==Object.prototype;){let i,o=Object.hasOwn(e,vo)?e[vo]:void 0,a=Object.hasOwn(e,_o)?e[_o]:void 0;if(vn(n))i=o??a;else{if(o&&n.selectors&&n.selectors.length>0)throw new _(903,!1);i=o??a}if(i){if(t){r.push(i);let l=n;l.inputs=Iu(n.inputs),l.declaredInputs=Iu(n.declaredInputs),l.outputs=Iu(n.outputs);let c=i.hostBindings;c&&z0(n,c);let d=i.viewQuery,u=i.contentQueries;d&&B0(n,d),u&&H0(n,u),V0(n,i),ig(n.outputs,i.outputs);let p=i.data?.animation;if(p){let f=n.data??={};f.animation=(f.animation||[]).concat(p)}}let s=i.features;if(s)for(let l=0;l<s.length;l++){let c=s[l];c&&c.ngInherit&&c(n),c===_t&&(t=!1)}}e=Object.getPrototypeOf(e)}j0(r)}function V0(n,e){for(let t in e.inputs){if(!Object.hasOwn(e.inputs,t)||Object.hasOwn(n.inputs,t))continue;let r=e.inputs[t];r!==void 0&&(n.inputs[t]=r,n.declaredInputs[t]=e.declaredInputs[t])}}function j0(n){let e=0,t=null;for(let r=n.length-1;r>=0;r--){let i=n[r];i.hostVars=e+=i.hostVars,i.hostAttrs=ki(i.hostAttrs,t=ki(t,i.hostAttrs))}}function Iu(n){return n===Un?{}:n===mt?[]:n}function B0(n,e){let t=n.viewQuery;t?n.viewQuery=(r,i)=>{e(r,i),t(r,i)}:n.viewQuery=e}function H0(n,e){let t=n.contentQueries;t?n.contentQueries=(r,i,o)=>{e(r,i,o),t(r,i,o)}:n.contentQueries=e}function z0(n,e){let t=n.hostBindings;t?n.hostBindings=(r,i)=>{e(r,i),t(r,i)}:n.hostBindings=e}function Ov(n,e,t,r,i,o,a,s){if(t.firstCreatePass){n.mergedAttrs=ki(n.mergedAttrs,n.attrs);let d=n.tView=Of(2,n,i,o,a,t.directiveRegistry,t.pipeRegistry,null,t.schemas,t.consts,null);t.queries!==null&&(t.queries.template(t,n),d.queries=t.queries.embeddedTView(n))}s&&(n.flags|=s),wi(n,!1);let l=$0(t,e,n,r);$s()&&Af(t,e,l,n),Mi(l,e);let c=iv(l,e,l,n);e[r+Me]=c,Pf(e,c),w0(c,n,e)}function U0(n,e,t,r,i,o,a,s,l,c,d){let u=t+Me,p;return e.firstCreatePass?(p=Fi(e,u,4,a||null,s||null),Ps()&&gv(e,n,p,bt(e.consts,c),Vf),qb(e,p)):p=e.data[u],Ov(p,n,e,t,r,i,o,l),xi(p)&&Lf(e,n,p),c!=null&&$o(n,p,d),p}function Bo(n,e,t,r,i,o,a,s,l,c,d){let u=t+Me,p;if(e.firstCreatePass){if(p=Fi(e,u,4,a||null,s||null),c!=null){let f=bt(e.consts,c);p.localNames=[];for(let h=0;h<f.length;h+=2)p.localNames.push(f[h],-1)}}else p=e.data[u];return Ov(p,n,e,t,r,i,o,l),c!=null&&$o(n,p,d),p}function xt(n,e,t,r,i,o,a,s){let l=T(),c=we(),d=bt(c.consts,o);return U0(l,c,n,e,t,r,i,d,void 0,a,s),xt}var $0=G0;function G0(n,e,t,r){return Io(!0),e[me].createComment("")}var Qf=new g("");var Jf=new g("");function Fv(){Yc(n=>{let e="";throw new _(-600,e)})}var W0=10;var Lt=(()=>{class n{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=m(_n);afterRenderManager=m(wl);zonelessEnabled=m(Mo);rootEffectScheduler=m(qs);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new k;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=m(Lr);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(xe(t=>!t))}constructor(){m(Zt,{optional:!0})}whenStable(){let t;return new Promise(r=>{t=this.isStable.subscribe({next:i=>{i&&r()}})}).finally(()=>{t.unsubscribe()})}_injector=m(Oe);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,r){return this.bootstrapImpl(t,r)}bootstrapImpl(t,r,i=V.NULL){return this._injector.get(N).run(()=>{if(ce(re.BootstrapComponentStart),!this._injector.get(Xf).done){let A="";throw new _(405,A)}let s=Hn(t),l=this._injector.get(Ur),c=new Ti(s,l);this.componentTypes.push(t);let{hostElement:d,directives:u,bindings:p}=q0(r),f=d||c.selector,h=c.create(i,[],f,l.injector,u,p),y=h.location.nativeElement,w=h.injector.get(Qf,null);return w?.registerApplication(y),h.onDestroy(()=>{this.detachView(h.hostView),Ro(this.components,h),w?.unregisterApplication(y)}),this._loadComponent(h),ce(re.BootstrapComponentEnd,h),h})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){ce(re.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(Cl.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw ce(re.ChangeDetectionEnd),new _(101,!1);let t=S(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,S(t),this.afterTick.next(),ce(re.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Re,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<W0;){ce(re.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{ce(re.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let t=!1;if(this.dirtyFlags&7){let r=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:i}of this.allViews){if(!r&&!Eo(i))continue;let o=r&&!this.zonelessEnabled?0:1;Jy(i,o),t=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}t||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>Eo(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let r=t;this._views.push(r),r.attachToAppRef(this)}detachView(t){let r=t;Ro(this._views,r),r.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView);try{this.tick()}catch(i){this.internalErrorHandler(i)}this.components.push(t),this._injector.get(Jf,[]).forEach(i=>i(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[],this.tracingSnapshot?.dispose(),this.tracingSnapshot=null}}onDestroy(t){return this._destroyListeners.push(t),()=>Ro(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new _(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();function q0(n){return n===void 0||typeof n=="string"||n instanceof Element?{hostElement:n}:n}function Ro(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function be(n,e,t,r){let i=T(),o=Wn();if(ot(i,o,e)){let a=we(),s=Pr();pS(s,i,n,e,t,r)}return be}var rf=class{destroy(e){}updateValue(e,t){}swap(e,t){let r=Math.min(e,t),i=Math.max(e,t),o=this.detach(i);if(i-r>1){let a=this.detach(r);this.attach(r,o),this.attach(i,a)}else this.attach(r,o)}move(e,t){this.attach(t,this.detach(e))}};function ku(n,e,t,r,i){return n===t&&Object.is(e,r)?1:Object.is(i(n,e),i(t,r))?-1:0}function Y0(n,e,t,r){let i,o,a=0,s=n.length-1,l=void 0;if(Array.isArray(e)){S(r);let c=e.length-1;for(S(null);a<=s&&a<=c;){let d=n.at(a),u=e[a],p=ku(a,d,a,u,t);if(p!==0){p<0&&n.updateValue(a,u),a++;continue}let f=n.at(s),h=e[c],y=ku(s,f,c,h,t);if(y!==0){y<0&&n.updateValue(s,h),s--,c--;continue}let w=t(a,d),A=t(s,f),z=t(a,u);if(Object.is(z,A)){let tt=t(c,h);Object.is(tt,w)?(n.swap(a,s),n.updateValue(s,h),c--,s--):n.move(s,a),n.updateValue(a,u),a++;continue}if(i??=new ml,o??=Lb(n,a,s,t),of(n,i,a,z))n.updateValue(a,u),a++,s++;else if(o.has(z))i.set(w,n.detach(a)),s--;else{let tt=n.create(a,e[a]);n.attach(a,tt),a++,s++}}for(;a<=c;)Pb(n,i,t,a,e[a]),a++}else if(e!=null){S(r);let c=e[Symbol.iterator],d=typeof c=="function"?c.call(e):null;if(S(null),d===null)throw new _(-957,!1);let u=d.next();for(;!u.done&&a<=s;){let p=n.at(a),f=u.value,h=ku(a,p,a,f,t);if(h!==0)h<0&&n.updateValue(a,f),a++,u=d.next();else{i??=new ml,o??=Lb(n,a,s,t);let y=t(a,f);if(of(n,i,a,y))n.updateValue(a,f),a++,s++,u=d.next();else if(!o.has(y))n.attach(a,n.create(a,f)),a++,s++,u=d.next();else{let w=t(a,p);i.set(w,n.detach(a)),s--}}}for(;!u.done;)Pb(n,i,t,n.length,u.value),u=d.next()}for(;a<=s;)n.destroy(n.detach(s--));i?.forEach(c=>{n.destroy(c)})}function of(n,e,t,r){return e!==void 0&&e.has(r)?(n.attach(t,e.get(r)),e.delete(r),!0):!1}function Pb(n,e,t,r,i){if(of(n,e,r,t(r,i)))n.updateValue(r,i);else{let o=n.create(r,i);n.attach(r,o)}}function Lb(n,e,t,r){let i=new Set;for(let o=e;o<=t;o++)i.add(r(o,n.at(o)));return i}var ml=class{kvMap=new Map;_vMap=void 0;has(e){return this.kvMap.has(e)}delete(e){if(!this.has(e))return!1;let t=this.kvMap.get(e);return this._vMap!==void 0&&this._vMap.has(t)?(this.kvMap.set(e,this._vMap.get(t)),this._vMap.delete(t)):this.kvMap.delete(e),!0}get(e){return this.kvMap.get(e)}set(e,t){if(this.kvMap.has(e)){let r=this.kvMap.get(e);this._vMap===void 0&&(this._vMap=new Map);let i=this._vMap;for(;i.has(r);)r=i.get(r);i.set(r,t)}else this.kvMap.set(e,t)}forEach(e){for(let[t,r]of this.kvMap)if(e(r,t),this._vMap!==void 0){let i=this._vMap;for(;i.has(r);)r=i.get(r),e(r,t)}}};function ve(n,e,t,r,i,o,a,s){Sn("NgControlFlow");let l=T(),c=we(),d=bt(c.consts,o);return Bo(l,c,n,e,t,r,i,d,256,a,s),em}function em(n,e,t,r,i,o,a,s){return Sn("NgControlFlow"),K0(n,e,t,r,i,o,a,s),em}function K0(n,e,t,r,i,o,a,s){let l=T(),c=we(),d=bt(c.consts,o);Bo(l,c,n,e,t,r,i,d,512,a,s)}function _e(n,e){Sn("NgControlFlow");let t=T(),r=Wn(),i=t[r]!==vt?t[r]:-1,o=i!==-1?pl(t,Me+i):void 0,a=0;if(ot(t,r,n)){let s=S(null);try{if(o!==void 0&&av(o,a),n!==-1){let l=Me+n,c=pl(t,l),d=cf(t[M],l),u=lv(c,d,t),p=Go(t,d,e,{dehydratedView:u});Wo(c,p,a,Ni(d,u))}}finally{S(s)}}else if(o!==void 0){let s=ov(o,a);s!==void 0&&(s[ke]=e)}}var af=class{lContainer;$implicit;$index;constructor(e,t,r){this.lContainer=e,this.$implicit=t,this.$index=r}get $count(){return this.lContainer.length-Ne}};function Tl(n,e){return e}var sf=class{hasEmptyBlock;trackByFn;liveCollection;constructor(e,t,r){this.hasEmptyBlock=e,this.trackByFn=t,this.liveCollection=r}};function qo(n,e,t,r,i,o,a,s,l,c,d,u,p){Sn("NgControlFlow");let f=T(),h=we(),y=l!==void 0,w=T(),A=s?a.bind(w[$e][ke]):a,z=new sf(y,A);w[Me+n]=z,Bo(f,h,n+1,e,t,r,i,bt(h.consts,o),256),y&&Bo(f,h,n+2,l,c,d,u,bt(h.consts,p),512)}var lf=class extends rf{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(e,t,r){super(),this.lContainer=e,this.hostLView=t,this.templateTNode=r}get length(){return this.lContainer.length-Ne}at(e){return this.getLView(e)[ke].$implicit}attach(e,t){let r=t[$n];this.needsIndexUpdate||=e!==this.length,Wo(this.lContainer,t,e,Ni(this.templateTNode,r)),Z0(this.lContainer,e)}detach(e){return this.needsIndexUpdate||=e!==this.length-1,X0(this.lContainer,e),Q0(this.lContainer,e)}create(e,t){let r=al(this.lContainer,this.templateTNode.tView.ssrId);return Go(this.hostLView,this.templateTNode,new af(this.lContainer,t,e),{dehydratedView:r})}destroy(e){Dl(e[M],e)}updateValue(e,t){this.getLView(e)[ke].$implicit=t}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let e=0;e<this.length;e++)this.getLView(e)[ke].$index=e}getLView(e){return J0(this.lContainer,e)}};function Yo(n){let e=S(null),t=Wt();try{let r=T(),i=r[M],o=r[t],a=t+1,s=pl(r,a);if(o.liveCollection===void 0){let c=cf(i,a);o.liveCollection=new lf(s,r,c)}else o.liveCollection.reset();let l=o.liveCollection;if(Y0(l,n,o.trackByFn,e),l.updateIndexes(),o.hasEmptyBlock){let c=Wn(),d=l.length===0;if(ot(r,c,d)){let u=t+2,p=pl(r,u);if(d){let f=cf(i,u),h=lv(p,f,r),y=Go(r,f,void 0,{dehydratedView:h});Wo(p,y,0,Ni(f,h))}else i.firstUpdatePass&&LS(p),av(p,0)}}}finally{S(e)}}function pl(n,e){return n[e]}function Z0(n,e){if(n.length<=Ne)return;let t=Ne+e,r=n[t];r&&GE(r)}function X0(n,e){if(n.length<=Ne)return;let t=Ne+e,r=n[t];r&&$E(r)}function Q0(n,e){return Lo(n,e)}function J0(n,e){return ov(n,e)}function cf(n,e){return As(n,e)}function Z(n,e,t){let r=T(),i=Wn();if(ot(r,i,e)){let o=we(),a=Pr();uS(a,r,n,e,r[me],t)}return Z}function df(n,e,t,r,i){Hf(e,n,t,i?"class":"style",r)}function v(n,e,t,r){let i=T(),o=i[M],a=n+Me,s=o.firstCreatePass?Uf(a,i,2,e,Vf,Ps(),t,r):o.data[a];if(yn(s)){let l=i[At].tracingService;if(l&&l.componentCreate){let c=o.data[s.directiveStart+s.componentOffset];return l.componentCreate(uv(c),()=>(Vb(n,e,i,s,r),v),c.type)}}return Vb(n,e,i,s,r),v}function Vb(n,e,t,r,i){if(jf(r,t,n,e,Pv),xi(r)){let o=t[M];Lf(o,t,r),vf(o,r,t)}i!=null&&$o(t,r)}function x(){let n=we(),e=Ve(),t=Bf(e);return n.firstCreatePass&&$f(n,t),su(t)&&lu(),ou(),t.classesWithoutHost!=null&&kD(t)&&df(n,t,T(),t.classesWithoutHost,!0),t.stylesWithoutHost!=null&&MD(t)&&df(n,t,T(),t.stylesWithoutHost,!1),x}function pe(n,e,t,r){return v(n,e,t,r),x(),pe}function at(n,e,t,r){let i=T(),o=i[M],a=n+Me,s=o.firstCreatePass?a0(a,o,2,e,t,r):o.data[a];return jf(s,i,n,e,Pv),r!=null&&$o(i,s),at}function st(){let n=Ve(),e=Bf(n);return su(e)&&lu(),ou(),st}function In(n,e,t,r){return at(n,e,t,r),st(),In}var Pv=(n,e,t,r,i)=>(Io(!0),Ey(e[me],r,bu()));function tm(n,e,t){let r=T(),i=r[M],o=n+Me,a=i.firstCreatePass?Uf(o,r,8,"ng-container",Vf,Ps(),e,t):i.data[o];if(jf(a,r,n,"ng-container",eI),xi(a)){let s=r[M];Lf(s,r,a),vf(s,a,r)}return t!=null&&$o(r,a),tm}function nm(){let n=we(),e=Ve(),t=Bf(e);return n.firstCreatePass&&$f(n,t),nm}function Al(n,e,t){return tm(n,e,t),nm(),Al}var eI=(n,e,t,r,i)=>(Io(!0),xE(e[me],""));function rm(){return T()}function Vt(n,e,t){let r=T(),i=Wn();if(ot(r,i,e)){let o=we(),a=Pr();Uy(a,r,n,e,r[me],t)}return Vt}function Ee(n,e,t){let r=T(),i=we(),o=Ve();return tI(i,r,r[me],o,n,e,t),Ee}function tI(n,e,t,r,i,o,a){let s=!0,l=null;if((r.type&3||a)&&(l??=Ao(r,e,o),$S(r,n,e,a,t,i,o,l)&&(s=!1)),s){let c=r.outputs?.[i],d=r.hostDirectiveOutputs?.[i];if(d&&d.length)for(let u=0;u<d.length;u+=2){let p=d[u],f=d[u+1];l??=Ao(r,e,o),ll(r,e,p,f,i,l)}if(c&&c.length)for(let u of c)l??=Ao(r,e,o),ll(r,e,u,i,i,l)}}function Te(n=1){return Bg(n)}function nI(n,e){let t=null,r=OE(n);for(let i=0;i<e.length;i++){let o=e[i];if(o==="*"){t=i;continue}if(r===null?Ny(n,o,!0):LE(r,o))return i}return t}function He(n){let e=T()[$e][Le];if(!e.projection){let t=n?n.length:1,r=e.projection=ug(t,null),i=r.slice(),o=e.child;for(;o!==null;){if(o.type!==128){let a=n?nI(o,n):0;a!==null&&(i[a]?i[a].projectionNext=o:r[a]=o,i[a]=o)}o=o.next}}}function ae(n,e=0,t,r,i,o){let a=T(),s=we(),l=r?n+1:null;l!==null&&Bo(a,s,l,r,i,o,null,t);let c=Fi(s,Me+n,16,null,t||null);c.projection===null&&(c.projection=e),uu();let u=!a[$n]||au();a[$e][Le].projection[c.projection]===null&&l!==null?rI(a,s,l):u&&!yl(c)&&tS(s,a,c)}function rI(n,e,t){let r=Me+t,i=e.data[r],o=n[r],a=al(o,i.tView.ssrId),s=Go(n,i,void 0,{dehydratedView:a});Wo(o,s,0,Ni(i,a))}function er(n,e,t,r){return Ev(n,e,t,r),er}function Ct(n,e,t){return Dv(n,e,t),Ct}function de(n){let e=T(),t=we(),r=Bs();So(r+1);let i=qf(t,r);if(n.dirty&&wg(e)===((i.metadata.flags&2)===2)){if(i.matches===null)n.reset([]);else{let o=Iv(e,r);n.reset(o,oy),n.notifyOnChanges()}return!0}return!1}function ue(){return Wf(T(),Bs())}function Rl(n,e,t,r,i){return Mv(e,Ev(n,t,r,i)),Rl}function Pi(n,e,t,r){return Mv(n,Dv(e,t,r)),Pi}function Li(n=1){So(Bs()+n)}function wt(n){let e=Tg();return Cg(e,Me+n)}function Xs(n,e){return n<<17|e<<2}function $r(n){return n>>17&32767}function iI(n){return(n&2)==2}function oI(n,e){return n&131071|e<<17}function uf(n){return n|2}function Ai(n){return(n&131068)>>2}function Mu(n,e){return n&-131069|e<<2}function aI(n){return(n&1)===1}function ff(n){return n|1}function sI(n,e,t,r,i,o){let a=o?e.classBindings:e.styleBindings,s=$r(a),l=Ai(a);n[r]=t;let c=!1,d;if(Array.isArray(t)){let u=t;d=u[1],(d===null||gi(u,d)>0)&&(c=!0)}else d=t;if(i)if(l!==0){let p=$r(n[s+1]);n[r+1]=Xs(p,s),p!==0&&(n[p+1]=Mu(n[p+1],r)),n[s+1]=oI(n[s+1],r)}else n[r+1]=Xs(s,0),s!==0&&(n[s+1]=Mu(n[s+1],r)),s=r;else n[r+1]=Xs(l,0),s===0?s=r:n[l+1]=Mu(n[l+1],r),l=r;c&&(n[r+1]=uf(n[r+1])),jb(n,d,r,!0),jb(n,d,r,!1),lI(e,d,n,r,o),a=Xs(s,l),o?e.classBindings=a:e.styleBindings=a}function lI(n,e,t,r,i){let o=i?n.residualClasses:n.residualStyles;o!=null&&typeof e=="string"&&gi(o,e)>=0&&(t[r+1]=ff(t[r+1]))}function jb(n,e,t,r){let i=n[t+1],o=e===null,a=r?$r(i):Ai(i),s=!1;for(;a!==0&&(s===!1||o);){let l=n[a],c=n[a+1];cI(l,e)&&(s=!0,n[a+1]=r?ff(c):uf(c)),a=r?$r(c):Ai(c)}s&&(n[t+1]=r?uf(i):ff(i))}function cI(n,e){return n===null||e==null||(Array.isArray(n)?n[1]:n)===e?!0:Array.isArray(n)&&typeof e=="string"?gi(n,e)>=0:!1}var Ot={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function dI(n){return n.substring(Ot.key,Ot.keyEnd)}function uI(n){return fI(n),Lv(n,Vv(n,0,Ot.textEnd))}function Lv(n,e){let t=Ot.textEnd;return t===e?-1:(e=Ot.keyEnd=mI(n,Ot.key=e,t),Vv(n,e,t))}function fI(n){Ot.key=0,Ot.keyEnd=0,Ot.value=0,Ot.valueEnd=0,Ot.textEnd=n.length}function Vv(n,e,t){for(;e<t&&n.charCodeAt(e)<=32;)e++;return e}function mI(n,e,t){for(;e<t&&n.charCodeAt(e)>32;)e++;return e}function se(n,e){return hI(n,e,null,!0),se}function kn(n){gI(CI,pI,n,!0)}function pI(n,e){for(let t=uI(e);t>=0;t=Lv(e,t))ks(n,dI(e),!0)}function hI(n,e,t,r){let i=T(),o=we(),a=pu(2);if(o.firstUpdatePass&&Bv(o,n,a,r),e!==vt&&ot(i,a,e)){let s=o.data[Wt()];Hv(o,s,i,i[me],n,i[a+1]=DI(e,t),r,a)}}function gI(n,e,t,r){let i=we(),o=pu(2);i.firstUpdatePass&&Bv(i,null,o,r);let a=T();if(t!==vt&&ot(a,o,t)){let s=i.data[Wt()];if(zv(s,r)&&!jv(i,o)){let l=r?s.classesWithoutHost:s.stylesWithoutHost;l!==null&&(t=xs(l,t||"")),df(i,s,a,t,r)}else wI(i,s,a,a[me],a[o+1],a[o+1]=xI(n,e,t),r,o)}}function jv(n,e){return e>=n.expandoStartIndex}function Bv(n,e,t,r){let i=n.data;if(i[t+1]===null){let o=i[Wt()],a=jv(n,t);zv(o,r)&&e===null&&!a&&(e=!1),e=bI(i,o,e,r),sI(i,o,e,t,a,r)}}function bI(n,e,t,r){let i=Pg(n),o=r?e.residualClasses:e.residualStyles;if(i===null)(r?e.classBindings:e.styleBindings)===0&&(t=Nu(null,n,e,t,r),t=Ho(t,e.attrs,r),o=null);else{let a=e.directiveStylingLast;if(a===-1||n[a]!==i)if(t=Nu(i,n,e,t,r),o===null){let l=yI(n,e,r);l!==void 0&&Array.isArray(l)&&(l=Nu(null,n,e,l[1],r),l=Ho(l,e.attrs,r),vI(n,e,r,l))}else o=_I(n,e,r)}return o!==void 0&&(r?e.residualClasses=o:e.residualStyles=o),t}function yI(n,e,t){let r=t?e.classBindings:e.styleBindings;if(Ai(r)!==0)return n[$r(r)]}function vI(n,e,t,r){let i=t?e.classBindings:e.styleBindings;n[$r(i)]=r}function _I(n,e,t){let r,i=e.directiveEnd;for(let o=1+e.directiveStylingLast;o<i;o++){let a=n[o].hostAttrs;r=Ho(r,a,t)}return Ho(r,e.attrs,t)}function Nu(n,e,t,r,i){let o=null,a=t.directiveEnd,s=t.directiveStylingLast;for(s===-1?s=t.directiveStart:s++;s<a&&(o=e[s],r=Ho(r,o.hostAttrs,i),o!==n);)s++;return n!==null&&(t.directiveStylingLast=s),r}function Ho(n,e,t){let r=t?1:2,i=-1;if(e!==null)for(let o=0;o<e.length;o++){let a=e[o];typeof a=="number"?i=a:i===r&&(Array.isArray(n)||(n=n===void 0?[]:["",n]),ks(n,a,t?!0:e[++o]))}return n===void 0?null:n}function xI(n,e,t){if(t==null||t==="")return mt;let r=[],i=yt(t);if(Array.isArray(i))for(let o=0;o<i.length;o++)n(r,i[o],!0);else if(i instanceof Set)for(let o of i)n(r,o,!0);else if(typeof i=="object")for(let o in i)Object.hasOwn(i,o)&&n(r,o,i[o]);else typeof i=="string"&&e(r,i);return r}function CI(n,e,t){let r=String(e);r!==""&&!r.includes(" ")&&ks(n,r,t)}function wI(n,e,t,r,i,o,a,s){i===vt&&(i=mt);let l=0,c=0,d=0<i.length?i[0]:null,u=0<o.length?o[0]:null;for(;d!==null||u!==null;){let p=l<i.length?i[l+1]:void 0,f=c<o.length?o[c+1]:void 0,h=null,y;d===u?(l+=2,c+=2,p!==f&&(h=u,y=f)):u===null||d!==null&&d<u?(l+=2,h=d):(c+=2,h=u,y=f),h!==null&&Hv(n,e,t,r,h,y,a,s),d=l<i.length?i[l]:null,u=c<o.length?o[c]:null}}function Hv(n,e,t,r,i,o,a,s){if(!(e.type&3))return;let l=n.data,c=l[s+1],d=aI(c)?Bb(l,e,t,i,Ai(c),a):void 0;if(!hl(d)){hl(o)||iI(c)&&(o=Bb(l,null,t,i,s,a));let u=eu(Wt(),t);rS(r,a,u,i,o)}}function Bb(n,e,t,r,i,o){let a=e===null,s;for(;i>0;){let l=n[i],c=Array.isArray(l),d=c?l[1]:l,u=d===null,p=t[i+1];p===vt&&(p=u?mt:void 0);let f=u?Ms(p,r):d===r?p:void 0;if(c&&!hl(f)&&(f=Ms(l,r)),hl(f)&&(s=f,a))return s;let h=n[i+1];i=a?$r(h):Ai(h)}if(e!==null){let l=o?e.residualClasses:e.residualStyles;l!=null&&(s=Ms(l,r))}return s}function hl(n){return n!==void 0}function DI(n,e){return n==null||n===""||(typeof e=="string"?n=yt(n)+e:typeof n=="object"&&(n=_s(yt(n)))),n}function zv(n,e){return(n.flags&(e?8:16))!==0}function H(n,e=""){let t=T(),r=we(),i=n+Me,o=r.firstCreatePass?Fi(r,i,1,e,null):r.data[i],a=EI(r,t,o,e);t[i]=a,$s()&&Af(r,t,a,o),wi(o,!1)}var EI=(n,e,t,r)=>(Io(!0),vE(e[me],r));function Uv(n,e,t,r=""){return ot(n,Wn(),t)?e+Es(t)+r:vt}function jt(n){return Ko("",n),jt}function Ko(n,e,t){let r=T(),i=Uv(r,n,e,t);return i!==vt&&SI(r,Wt(),i),Ko}function SI(n,e,t){let r=eu(e,n);_E(n[me],r,t)}function im(n,e,t=""){return Uv(T(),n,e,t)}function Hb(n,e,t){let r=we();r.firstCreatePass&&$v(e,r.data,r.blueprint,vn(n),t)}function $v(n,e,t,r,i){if(n=Ue(n),Array.isArray(n))for(let o=0;o<n.length;o++)$v(n[o],e,t,r,i);else{let o=we(),a=T(),s=Ve(),l=Sr(n)?n:Ue(n.provide),c=Kd(n),d=s.providerIndexes&1048575,u=s.directiveStart,p=s.providerIndexes>>20;if(Sr(n)||!n.multi){let f=new Br(c,i,Be,null),h=Au(l,e,i?d:d+p,u);h===-1?(Fu(ol(s,a),o,l),Tu(o,n,e.length),e.push(l),s.directiveStart++,s.directiveEnd++,i&&(s.providerIndexes+=1048576),t.push(f),a.push(f)):(t[h]=f,a[h]=f)}else{let f=Au(l,e,d+p,u),h=Au(l,e,d,d+p),y=f>=0&&t[f],w=h>=0&&t[h];if(i&&!w||!i&&!y){Fu(ol(s,a),o,l);let A=MI(i?kI:II,t.length,i,r,c,n);!i&&w&&(t[h].providerFactory=A),Tu(o,n,e.length,0),e.push(l),s.directiveStart++,s.directiveEnd++,i&&(s.providerIndexes+=1048576),t.push(A),a.push(A)}else{let A=Gv(t[i?h:f],c,!i&&r);Tu(o,n,f>-1?f:h,A)}!i&&r&&w&&t[h].componentProviders++}}}function Tu(n,e,t,r){let i=Sr(e),o=bg(e);if(i||o){let l=(o?Ue(e.useClass):e).prototype.ngOnDestroy;if(l){let c=n.destroyHooks||(n.destroyHooks=[]);if(!i&&e.multi){let d=c.indexOf(t);d===-1?c.push(t,[r,l]):c[d+1].push(r,l)}else c.push(t,l)}}}function Gv(n,e,t){return t&&n.componentProviders++,n.multi.push(e)-1}function Au(n,e,t,r){for(let i=t;i<r;i++)if(e[i]===n)return i;return-1}function II(n,e,t,r,i){return mf(this.multi,[])}function kI(n,e,t,r,i){let o=this.multi,a;if(this.providerFactory){let s=this.providerFactory.componentProviders,l=Oo(r,r[M],this.providerFactory.index,i);a=l.slice(0,s),mf(o,a);for(let c=s;c<l.length;c++)a.push(l[c])}else a=[],mf(o,a);return a}function mf(n,e){for(let t=0;t<n.length;t++){let r=n[t];e.push(r())}return e}function MI(n,e,t,r,i,o){let a=new Br(n,t,Be,null);return a.multi=[],a.index=e,a.componentProviders=0,Gv(a,i,r&&!t),a}function Ae(n,e){return t=>{t.providersResolver=(r,i)=>Hb(r,i?i(n):n,!1),e&&(t.viewProvidersResolver=(r,i)=>Hb(r,i?i(e):e,!0))}}function om(n,e,t){return TI(T(),mu(),n,e,t)}function am(n,e,t,r,i,o,a){let s=mu()+n,l=T(),c=US(l,s,t,r,i,o);return ot(l,s+4,a)||c?fv(l,s+5,e(t,r,i,o,a)):zS(l,s+5)}function NI(n,e){let t=n[e];return t===vt?void 0:t}function TI(n,e,t,r,i,o){let a=e+t;return ot(n,a,i)?fv(n,a+1,o?r.call(o,i):r(i)):NI(n,a+1)}function qr(n,e){return Il(n,e)}var Wv=(()=>{class n{applicationErrorHandler=m(_n);appRef=m(Lt);taskService=m(Lr);ngZone=m(N);zonelessEnabled=m(Mo);tracing=m(Zt,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new ne;innerNgZone=this.zoneIsDefined?this.ngZone._inner??null:null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(m(xu,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let t=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(t);return}this.switchToMicrotaskScheduler(),this.taskService.remove(t)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let t=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})})}notify(t){if(!this.zonelessEnabled&&t===5)return;switch(t){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.dirtyFlags!==0&&!this.appRef.destroyed&&(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null),!this.shouldScheduleTick())return;let r=this.useMicrotaskScheduler?Gg:yu;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.innerNgZone!==null&&this.isInNgZone())}isInNgZone(){let t=Zone.current;for(;t;){if(t===this.innerNgZone)return!0;t=t.parent}return!1}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.appRef.tracingSnapshot?.dispose(),this.appRef.tracingSnapshot=null,this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(r){this.applicationErrorHandler(r)}finally{this.taskService.remove(t),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();function qv(){return[{provide:Ut,useExisting:Wv},{provide:N,useClass:yo},{provide:Mo,useValue:!0}]}function E(n,e){return so(n,e?.equal)}function D(n){return _h(n)}var AI=n=>n;function tr(n,e){if(typeof n=="function"){let t=Jc(n,AI,e?.equal);return Yv(t,void 0,e?.set)}else{let t=Jc(n.source,n.computation,n.equal);return Yv(t,void 0,n.set)}}function Yv(n,e,t){let r=n[he],i=n;if(t!==void 0){let o=a=>ed(r,a);i.set=a=>t(a,o),i.update=a=>t(a(D(n)),o)}else i.set=o=>ed(r,o),i.update=o=>vh(r,o);return i.asReadonly=Gs.bind(n),i}var Kv=!1;function sm(){return Kv}function Ol(n){Kv=n}function e_(n,e){let t=Object.create(Ub);t.value=n,t.transformFn=e?.transform;function r(){if(ln(t),t.value===gl){let i=null;throw new _(-950,i)}return t.value}return r[he]=t,r}var Vi=class{attributeName;constructor(e){this.attributeName=e}__NG_ELEMENT_ID__=()=>hf(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function Zv(n,e){return e_(n,e)}function ZI(n){return e_(gl,n)}var en=(Zv.required=ZI,Zv);function Xv(n,e){return Yf(e)}function XI(n,e){return Kf(e)}var Yr=(Xv.required=XI,Xv);function Qv(n,e){return Yf(e)}function QI(n,e){return Kf(e)}var t_=(Qv.required=QI,Qv);var JI=1e4;var nU=JI-1e3;var lt=(()=>{class n{static __NG_ELEMENT_ID__=ek}return n})();function ek(n){return tk(Ve(),T(),(n&16)===16)}function tk(n,e,t){if(yn(n)&&!t){let r=it(n.index,e);return new Kn(r,r)}else if(n.type&175){let r=e[$e];return new Kn(r,e)}return null}var cm=new g(""),nk=new g("");function Fl(n){return!n.moduleRef}function rk(n){let e=Fl(n)?n.r3Injector:n.moduleRef.injector,t=e.get(N);return t.run(()=>{Fl(n)?n.r3Injector.resolveInjectorInitializers():n.moduleRef.resolveInjectorInitializers();let r=e.get(_n),i;if(t.runOutsideAngular(()=>{i=t.onError.subscribe({next:r})}),Fl(n)){let a=()=>e.destroy(),s=n.platformInjector.get(cm);s.add(a),e.onDestroy(()=>{i.unsubscribe(),s.delete(a)})}else{let a=()=>n.moduleRef.destroy(),s=n.platformInjector.get(cm);s.add(a),n.moduleRef.onDestroy(()=>{Ro(n.allPlatformModules,n.moduleRef),i.unsubscribe(),s.delete(a)})}let o=(a,s)=>{if(!e.destroyed){if(!e.get(nk,!0)){s?.();return}a()}};return ok(r,t,e,()=>{let a=e.get(Lr),s=a.add(),l=e.get(Xf);if(Fl(n)){let c=e.get(Lt);return l.runInitializers(),l.donePromise.then(()=>(o(()=>{n.rootComponent!==void 0&&c.bootstrap(n.rootComponent)}),c)).finally(()=>{a.remove(s)})}return l.runInitializers(),l.donePromise.then(()=>(o(()=>ik?.(n.moduleRef,n.allPlatformModules),()=>n.allPlatformModules.push(n.moduleRef)),n.moduleRef)).finally(()=>{a.remove(s)})})})}var ik;function ok(n,e,t,r){try{let i=r();return Wr(i)?i.catch(o=>{throw t.destroyed||e.runOutsideAngular(()=>n(o)),o}):i}catch(i){throw t.destroyed||e.runOutsideAngular(()=>n(i)),i}}var Pl=null;function ak(n=[],e){return V.create({name:e,providers:[{provide:Co,useValue:"platform"},{provide:cm,useValue:new Set([()=>Pl=null])},...n]})}function sk(n=[]){if(Pl)return Pl;let e=ak(n);return Pl=e,Fv(),lk(e),e}function lk(n){let e=n.get(Ws,null);Nt(n,()=>{e?.forEach(t=>t())})}function n_(n){let{rootComponent:e,appProviders:t,platformProviders:r,platformRef:i}=n;ce(re.BootstrapApplicationStart);try{let o=i?.injector??sk(r),a=[qv(),Zg,...t||[]],s=new jo({providers:a,parent:o,debugName:"",runEnvironmentInitializers:!1});if(i?.destroyed){let l=s.injector.get(Lt);return s.injector.destroy(),Promise.resolve(l)}return rk({r3Injector:s.injector,platformInjector:o,rootComponent:e})}catch(o){return Promise.reject(o)}finally{ce(re.BootstrapApplicationEnd)}}function K(n){return typeof n=="boolean"?n:n!=null&&n!=="false"}function Kr(n,e=NaN){return!isNaN(parseFloat(n))&&!isNaN(Number(n))?Number(n):e}var lm=Symbol("NOT_SET"),r_=new Set,ck=q(C({},ai),{kind:"afterRenderEffectPhase",consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,value:lm,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=!0}this.sequence.scheduler.notify(7)},phaseFn(n){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=!1,this.value!==lm&&!mr(this))return this.signal;try{for(let i of this.cleanup??r_)i()}finally{this.cleanup?.clear()}let e=[];n!==void 0&&e.push(n),e.push(this.registerCleanupFn);let t=Ht(this),r;try{r=this.userFn.apply(null,e)}finally{cn(this,t)}return(this.value===lm||!this.equal(this.value,r))&&(this.value=r,this.version++),this.signal}}),dm=class extends Fo{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(e,t,r,i,o,a=null,s){super(e,[void 0,void 0,void 0,void 0],r,!1,o.get(Ce),a),this.scheduler=i;for(let l of kf){let c=t[l];if(c===void 0)continue;let d=Object.create(ck);d.sequence=this,d.phase=l,d.userFn=c,d.dirty=!0,d.signal=()=>(ln(d),d.value),d.signal[he]=d,d.registerCleanupFn=u=>(d.cleanup??=new Set).add(u),this.nodes[l]=d,this.hooks[l]=u=>d.phaseFn(u)}}afterRun(){super.afterRun(),this.lastPhase=null}destroy(){if(this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();super.destroy();for(let e of this.nodes)if(e)try{for(let t of e.cleanup??r_)t()}finally{dn(e)}}};function ji(n,e){let t=e?.injector??m(V),r=t.get(Ut),i=t.get(wl),o=t.get(Zt,null,{optional:!0});i.impl??=t.get(Mf);let a=n;typeof a=="function"&&(a={mixedReadWrite:n});let s=t.get(Ei,null,{optional:!0}),l=new dm(i.impl,[a.earlyRead,a.write,a.mixedReadWrite,a.read],s?.view,r,t,o?.snapshot(null),void 0);return i.impl.register(l),l}function Ll(n,e){let t=Hn(n),r=e.elementInjector||bi(),o=new Ti(t).create(r,e.projectableNodes,e.hostElement,e.environmentInjector,e.directives,e.bindings);return e.onError&&(o.hostView._lView[_i]=e.onError),o}var i_=null;function Dt(){return i_}function fm(n){i_??=n}var Zo=class{},Bi=(()=>{class n{historyGo(t){throw new Error("")}static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:()=>m(o_),providedIn:"platform"})}return n})();var o_=(()=>{class n extends Bi{_location;_history;_doc=m($);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Dt().getBaseHref(this._doc)}onPopState(t){let r=Dt().getGlobalEventTarget(this._doc,"window");return r.addEventListener("popstate",t,!1),()=>r.removeEventListener("popstate",t)}onHashChange(t){let r=Dt().getGlobalEventTarget(this._doc,"window");return r.addEventListener("hashchange",t,!1),()=>r.removeEventListener("hashchange",t)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(t){this._location.pathname=t}pushState(t,r,i){this._history.pushState(t,r,i)}replaceState(t,r,i){(i===""?this.href:new URL(i,this._doc.baseURI).href)===this.href?this._history.replaceState(t,r):this._history.replaceState(t,r,i)}forward(){this._history.forward()}back(){this._history.back()}historyGo(t=0){this._history.go(t)}getState(){return this._history.state}static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:()=>new n,providedIn:"platform"})}return n})();function l_(n,e){return n?e?n.endsWith("/")?e.startsWith("/")?n+e.slice(1):n+e:e.startsWith("/")?n+e:`${n}/${e}`:n:e}function a_(n){let e=n.search(/#|\?|$/);return n[e-1]==="/"?n.slice(0,e-1)+n.slice(e):n}function nr(n){return n&&n[0]!=="?"?`?${n}`:n}var Vl=(()=>{class n{historyGo(t){throw new Error("")}static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:()=>m(uk),providedIn:"root"})}return n})(),dk=new g(""),uk=(()=>{class n extends Vl{_platformLocation;_baseHref;_removeListenerFns=[];constructor(t,r){super(),this._platformLocation=t,this._baseHref=r??this._platformLocation.getBaseHrefFromDOM()??m($).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(t){this._removeListenerFns.push(this._platformLocation.onPopState(t),this._platformLocation.onHashChange(t))}getBaseHref(){return this._baseHref}prepareExternalUrl(t){return l_(this._baseHref,t)}path(t=!1){let r=this._platformLocation.pathname+nr(this._platformLocation.search),i=this._platformLocation.hash;return i&&t?`${r}${i}`:r}pushState(t,r,i,o){let a=this.prepareExternalUrl(i+nr(o));this._platformLocation.pushState(t,r,a)}replaceState(t,r,i,o){let a=this.prepareExternalUrl(i+nr(o));this._platformLocation.replaceState(t,r,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(t=0){this._platformLocation.historyGo?.(t)}static \u0275fac=function(r){return new(r||n)(P(Bi),P(dk,8))};static \u0275prov=G({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var jl=(()=>{class n{_subject=new k;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(t){this._locationStrategy=t;let r=this._locationStrategy.getBaseHref();this._basePath=pk(a_(s_(r))),this._locationStrategy.onPopState(i=>{let o={url:this.path(!0),pop:!0,state:i.state,type:i.type};i.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(t=!1){return this.normalize(this._locationStrategy.path(t))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(t,r=""){return this.path()==this.normalize(t+nr(r))}normalize(t){return n.stripTrailingSlash(mk(this._basePath,s_(t)))}prepareExternalUrl(t){return t&&t[0]!=="/"&&(t="/"+t),this._locationStrategy.prepareExternalUrl(t)}go(t,r="",i=null){this._locationStrategy.pushState(i,"",t,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(t+nr(r)),i)}replaceState(t,r="",i=null){this._locationStrategy.replaceState(i,"",t,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(t+nr(r)),i)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(t=0){this._locationStrategy.historyGo?.(t)}onUrlChange(t){return this._urlChangeListeners.push(t),this._urlChangeSubscription??=this.subscribe(r=>{this._notifyUrlChangeListeners(r.url,r.state)}),()=>{let r=this._urlChangeListeners.indexOf(t);r>-1&&this._urlChangeListeners.splice(r,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(t="",r){this._urlChangeListeners.forEach(i=>i(t,r))}subscribe(t,r,i){return this._subject.subscribe({next:t,error:r??void 0,complete:i??void 0})}static normalizeQueryParams=nr;static joinWithSlash=l_;static stripTrailingSlash=a_;static \u0275fac=function(r){return new(r||n)(P(Vl))};static \u0275prov=G({token:n,factory:()=>fk(),providedIn:"root"})}return n})();function fk(){return new jl(P(Vl))}function mk(n,e){if(!n||!e.startsWith(n))return e;let t=e.substring(n.length);return t===""||["/",";","?","#"].includes(t[0])?t:e}function s_(n){return n.replace(/\/index\.html$/,"")}function pk(n){if(new RegExp("^(https?:)?//").test(n)){let[,t]=n.split(/\/\/[^\/]+/);return t}return n}var Xo=(()=>{class n{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=m(V);constructor(t){this._viewContainerRef=t}ngOnChanges(t){if(this._shouldRecreateView(t)){let r=this._viewContainerRef;if(this._viewRef&&r.remove(r.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let i=this._createContextForwardProxy();this._viewRef=r.createEmbeddedView(this.ngTemplateOutlet,i,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(t){return!!t.ngTemplateOutlet||!!t.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(t,r,i)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,r,i):!1,get:(t,r,i)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,r,i)}})}static \u0275fac=function(r){return new(r||n)(Be(Qt))};static \u0275dir=W({type:n,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[Ye]})}return n})();function Qo(n,e){e=encodeURIComponent(e);for(let t of n.split(";")){let r=t.indexOf("="),[i,o]=r==-1?[t,""]:[t.slice(0,r),t.slice(r+1)];if(i.trim()!==e)continue;let a=o;try{a=decodeURIComponent(o)}catch{}return a.length>1&&a[0]==='"'&&a[a.length-1]==='"'&&(a=a.slice(1,-1)),a}return null}var mm="browser";function c_(n){return n===mm}var Jo=class{_doc;constructor(e){this._doc=e}manager},Bl=(()=>{class n extends Jo{constructor(t){super(t)}supports(t){return!0}addEventListener(t,r,i,o){return t.addEventListener(r,i,o),()=>this.removeEventListener(t,r,i,o)}removeEventListener(t,r,i,o){return t.removeEventListener(r,i,o)}static \u0275fac=function(r){return new(r||n)(P($))};static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})(),Ul=new g(""),bm=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,r){this._zone=r,t.forEach(a=>{a.manager=this});let i=t.filter(a=>!(a instanceof Bl));this._plugins=i.slice().reverse();let o=t.find(a=>a instanceof Bl);o&&this._plugins.push(o)}addEventListener(t,r,i,o){return this._findPluginFor(r).addEventListener(t,r,i,o)}getZone(){return this._zone}_findPluginFor(t){let r=this._eventNameToPlugin.get(t);if(r)return r;if(r=this._plugins.find(o=>o.supports(t)),!r)throw new _(-5101,!1);return this._eventNameToPlugin.set(t,r),r}static \u0275fac=function(r){return new(r||n)(P(Ul),P(N))};static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})(),pm="ng-app-id";function d_(n){for(let e of n)e.remove()}function u_(n,e){let t=e.createElement("style");return t.textContent=n,t}function yk(n,e,t,r){let i=n.head?.querySelectorAll(`style[${pm}="${e}"],link[${pm}="${e}"]`);if(!i||i.length===0)return!1;for(let o of i)o.removeAttribute(pm),o instanceof HTMLLinkElement?r.set(o.href.slice(o.href.lastIndexOf("/")+1),{usage:0,elements:[o]}):o.textContent&&t.set(o.textContent,{usage:0,elements:[o]});return!0}function gm(n,e){let t=e.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",n),t}var ym=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(t,r,i,o={}){this.doc=t,this.appId=r,this.nonce=i,yk(t,r,this.inline,this.external)&&this.hosts.add(t.head)}addStyles(t,r){for(let i of t)this.addUsage(i,this.inline,u_);r?.forEach(i=>this.addUsage(i,this.external,gm))}removeStyles(t,r){for(let i of t)this.removeUsage(i,this.inline);r?.forEach(i=>this.removeUsage(i,this.external))}addUsage(t,r,i){let o=r.get(t);o?o.usage++:r.set(t,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,i(t,this.doc)))})}removeUsage(t,r){let i=r.get(t);i&&(i.usage--,i.usage<=0&&(d_(i.elements),r.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])d_(t);this.hosts.clear()}addHost(t){if(!this.hosts.has(t)){this.hosts.add(t);for(let[r,{elements:i}]of this.inline)i.push(this.addElement(t,u_(r,this.doc)));for(let[r,{elements:i}]of this.external)i.push(this.addElement(t,gm(r,this.doc)))}}removeHost(t){this.hosts.delete(t);for(let r of[...this.inline.values(),...this.external.values()]){let i=[];for(let o of r.elements)o.parentNode===t?o.remove():i.push(o);r.elements=i}}addElement(t,r){return this.nonce&&r.setAttribute("nonce",this.nonce),t.appendChild(r)}static \u0275fac=function(r){return new(r||n)(P($),P(qt),P(xn,8),P(Vr))};static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})(),hm={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},vm=/%COMP%/g;var m_="%COMP%",vk=`_nghost-${m_}`,_k=`_ngcontent-${m_}`,xk=!0,Ck=new g("",{factory:()=>xk}),wk=new g("");function Dk(n){return _k.replace(vm,n)}function Ek(n){return vk.replace(vm,n)}function p_(n,e){return e.map(t=>t.replace(vm,n))}var _m=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(t,r,i,o,a,s,l=null,c=null,d=null){this.eventManager=t,this.sharedStylesHost=r,this.appId=i,this.removeStylesOnCompDestroy=o,this.doc=a,this.ngZone=s,this.nonce=l,this.tracingService=c,this.cssVarNamespace=d??"",this.defaultRenderer=new ea(t,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(t,r){if(!t||!r)return this.defaultRenderer;let i=this.getOrCreateRenderer(t,r);return i instanceof zl?i.applyToHost(t):i instanceof ta&&i.applyStyles(),i}getOrCreateRenderer(t,r){let i=this.rendererByCompId,o=i.get(r.id);if(!o){let a=this.doc,s=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,d=this.removeStylesOnCompDestroy,u=this.tracingService;switch(r.encapsulation){case Ft.Emulated:o=new zl(l,c,r,this.appId,d,a,s,u,this.cssVarNamespace);break;case Ft.ShadowDom:return new Hl(l,t,r,a,s,this.nonce,u,this.cssVarNamespace,c);case Ft.ExperimentalIsolatedShadowDom:return new Hl(l,t,r,a,s,this.nonce,u,this.cssVarNamespace);default:o=new ta(l,c,r,d,a,s,u,this.cssVarNamespace);break}i.set(r.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(r){return new(r||n)(P(bm),P(Gr),P(qt),P(Ck),P($),P(N),P(xn),P(Zt,8),P(wk,8))};static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})(),ea=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,t,r,i,o=""){this.eventManager=e,this.doc=t,this.ngZone=r,this.tracingService=i,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(e,t){return t?this.doc.createElementNS(hm[t]||t,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,t){(f_(e)?e.content:e).appendChild(t)}insertBefore(e,t,r){if(e){let i=f_(e)?e.content:e;try{i.insertBefore(t,r)}catch(o){throw r!=null&&r.parentNode!==i?new _(-5106,!1):o}}}removeChild(e,t){t.remove()}selectRootElement(e,t){let r=typeof e=="string"?this.doc.querySelector(e):e;if(!r)throw new _(-5104,!1);return t||(r.textContent=""),r}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,t,r,i){if(i){t=i+":"+t;let o=hm[i];o?e.setAttributeNS(o,t,r):e.setAttribute(t,r)}else e.setAttribute(t,r)}removeAttribute(e,t,r){if(r){let i=hm[r];i?e.removeAttributeNS(i,t):e.removeAttribute(`${r}:${t}`)}else e.removeAttribute(t)}addClass(e,t){e.classList.add(t)}removeClass(e,t){e.classList.remove(t)}setStyle(e,t,r,i){let o=t.startsWith("--");o&&(t=t.replace("%NS%",this.cssVarNamespace)),o||i&(Kt.DashCase|Kt.Important)?e.style.setProperty(t,r,i&Kt.Important?"important":""):e.style[t]=r}removeStyle(e,t,r){let i=t.startsWith("--");i&&(t=t.replace("%NS%",this.cssVarNamespace)),i||r&Kt.DashCase?e.style.removeProperty(t):e.style[t]=""}setProperty(e,t,r){e!=null&&(e[t]=r)}setValue(e,t){e.nodeValue=t}listen(e,t,r,i){if(typeof e=="string"&&(e=Dt().getGlobalEventTarget(this.doc,e),!e))throw new _(-5102,!1);let o=this.decoratePreventDefault(r);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(e,t,o)),this.eventManager.addEventListener(e,t,o,i)}decoratePreventDefault(e){return t=>{if(t==="__ngUnwrap__")return e;e(t)===!1&&t.preventDefault()}}};function f_(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var Hl=class extends ea{hostEl;sharedStylesHost;shadowRoot;constructor(e,t,r,i,o,a,s,l,c){super(e,i,o,s,l),this.hostEl=t,this.sharedStylesHost=c,this.shadowRoot=t.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let d=r.styles;d=p_(r.id,d).map(p=>p.replace(/%NS%/g,l));for(let p of d){let f=document.createElement("style");a&&f.setAttribute("nonce",a),f.textContent=p,this.shadowRoot.appendChild(f)}let u=r.getExternalStyles?.();if(u)for(let p of u){let f=gm(p,i);a&&f.setAttribute("nonce",a),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,t){return super.appendChild(this.nodeOrShadowRoot(e),t)}insertBefore(e,t,r){return super.insertBefore(this.nodeOrShadowRoot(e),t,r)}removeChild(e,t){return super.removeChild(null,t)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},ta=class extends ea{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,t,r,i,o,a,s,l,c){super(e,o,a,s,l),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=i;let d=r.styles,u=c?p_(c,d):d;this.styles=u.map(p=>p.replace(/%NS%/g,l)),this.styleUrls=r.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&If.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},zl=class extends ta{contentAttr;hostAttr;constructor(e,t,r,i,o,a,s,l,c){let d=i+"-"+r.id;super(e,t,r,o,a,s,l,c,d),this.contentAttr=Dk(d),this.hostAttr=Ek(d)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,t){let r=super.createElement(e,t);return super.setAttribute(r,this.contentAttr,""),r}};var $l=class n extends Zo{supportsDOMEvents=!0;static makeCurrent(){fm(new n)}onAndCancel(e,t,r,i){return e.addEventListener(t,r,i),()=>{e.removeEventListener(t,r,i)}}dispatchEvent(e,t){e.dispatchEvent(t)}remove(e){e.remove()}createElement(e,t){return t=t||this.getDefaultDocument(),t.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,t){return t==="window"?window:t==="document"?e:t==="body"?e.body:null}getBaseHref(e){let t=Sk();return t==null?null:Ik(t)}resetBaseElement(){na=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return Qo(document.cookie,e)}},na=null;function Sk(){return na=na||document.head.querySelector("base"),na?na.getAttribute("href"):null}function Ik(n){return new URL(n,document.baseURI).pathname}var h_=["alt","control","meta","shift"],kk={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},Mk={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},g_=(()=>{class n extends Jo{constructor(t){super(t)}supports(t){return n.parseEventName(t)!=null}addEventListener(t,r,i,o){let a=n.parseEventName(r),s=n.eventCallback(a.fullKey,i,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Dt().onAndCancel(t,a.domEventName,s,o))}static parseEventName(t){let r=t.toLowerCase().split("."),i=r.shift();if(r.length===0||!(i==="keydown"||i==="keyup"))return null;let o=n._normalizeKey(r.pop()),a="",s=r.indexOf("code");if(s>-1&&(r.splice(s,1),a="code."),h_.forEach(c=>{let d=r.indexOf(c);d>-1&&(r.splice(d,1),a+=c+".")}),a+=o,r.length!=0||o.length===0)return null;let l={};return l.domEventName=i,l.fullKey=a,l}static matchEventFullKeyCode(t,r){let i=kk[t.key]||t.key,o="";return r.indexOf("code.")>-1&&(i=t.code,o="code."),i==null||!i?!1:(i=i.toLowerCase(),i===" "?i="space":i==="."&&(i="dot"),h_.forEach(a=>{if(a!==i){let s=Mk[a];s(t)&&(o+=a+".")}}),o+=i,o===r)}static eventCallback(t,r,i){return o=>{n.matchEventFullKeyCode(o,t)&&i.runGuarded(()=>r(o))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(r){return new(r||n)(P($))};static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})();async function xm(n,e,t){let r=C({rootComponent:n},Nk(e,t));return n_(r)}function Nk(n,e){return{platformRef:e?.platformRef,appProviders:[...Fk,...n?.providers??[]],platformProviders:Ok}}function Tk(){$l.makeCurrent()}function Ak(){return new Mt}function Rk(){return bf(document),document}var Ok=[{provide:Vr,useValue:mm},{provide:Ws,useValue:Tk,multi:!0},{provide:$,useFactory:Rk}];var Fk=[{provide:Co,useValue:"root"},{provide:Mt,useFactory:Ak},{provide:Ul,useClass:Bl,multi:!0},{provide:Ul,useClass:g_,multi:!0},_m,{provide:Gr,useClass:ym},{provide:ym,useExisting:Gr},bm,{provide:Re,useExisting:_m},[]];var Nn=class n{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(e){e?typeof e=="string"?this.lazyInit=()=>{this.headers=new Map,e.split(`
`).forEach(t=>{let r=t.indexOf(":");if(r>0){let i=t.slice(0,r),o=t.slice(r+1).trim();this.addHeaderEntry(i,o)}})}:typeof Headers<"u"&&e instanceof Headers?(this.headers=new Map,e.forEach((t,r)=>{this.addHeaderEntry(r,t)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(e).forEach(([t,r])=>{this.setHeaderEntries(t,r)})}:this.headers=new Map}has(e){return this.init(),this.headers.has(e.toLowerCase())}get(e){this.init();let t=this.headers.get(e.toLowerCase());return t&&t.length>0?t[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(e){return this.init(),this.headers.get(e.toLowerCase())||null}append(e,t){return this.clone({name:e,value:t,op:"a"})}set(e,t){return this.clone({name:e,value:t,op:"s"})}delete(e,t){return this.clone({name:e,value:t,op:"d"})}maybeSetNormalizedName(e,t){this.normalizedNames.has(t)||this.normalizedNames.set(t,e)}init(){this.lazyInit&&(this.lazyInit instanceof n?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(e=>this.applyUpdate(e)),this.lazyUpdate=null))}copyFrom(e){e.init();for(let[t,r]of e.headers.entries())this.headers.set(t,r),this.normalizedNames.set(t,e.normalizedNames.get(t))}clone(e){let t=new n;return t.lazyInit=this.lazyInit&&this.lazyInit instanceof n?this.lazyInit:this,t.lazyUpdate=(this.lazyUpdate||[]).concat([e]),t}applyUpdate(e){let t=e.name.toLowerCase();switch(e.op){case"a":case"s":let r=e.value;if(typeof r=="string"&&(r=[r]),r.length===0)return;this.maybeSetNormalizedName(e.name,t);let i=e.op==="a"?(this.headers.get(t)||[]).slice():[];i.push(...r),this.headers.set(t,i);break;case"d":let o=e.value;if(o===void 0)this.headers.delete(t),this.normalizedNames.delete(t);else{let a=Array.isArray(o)?o:[o],s=this.headers.get(t);if(!s)return;s=s.filter(l=>a.indexOf(l)===-1),s.length===0?(this.headers.delete(t),this.normalizedNames.delete(t)):this.headers.set(t,s)}break}}addHeaderEntry(e,t){let r=e.toLowerCase();this.maybeSetNormalizedName(e,r),this.headers.has(r)?this.headers.get(r).push(t):this.headers.set(r,[t])}setHeaderEntries(e,t){let r=(Array.isArray(t)?t:[t]).map(o=>o.toString()),i=e.toLowerCase();this.headers.set(i,r),this.maybeSetNormalizedName(e,i)}forEach(e){this.init(),Array.from(this.normalizedNames.keys()).forEach(t=>e(this.normalizedNames.get(t),this.headers.get(t)))}};var ql=class{map=new Map;set(e,t){return this.map.set(e,t),this}get(e){return this.map.has(e)||this.map.set(e,e.defaultValue()),this.map.get(e)}delete(e){return this.map.delete(e),this}has(e){return this.map.has(e)}keys(){return this.map.keys()}},Yl=class{encodeKey(e){return b_(e)}encodeValue(e){return b_(e)}decodeKey(e){return decodeURIComponent(e)}decodeValue(e){return decodeURIComponent(e)}};function Pk(n,e){let t=new Map;return n.length>0&&n.replace(/^\?/,"").split("&").forEach(i=>{let o=i.indexOf("="),[a,s]=o==-1?[e.decodeKey(i),""]:[e.decodeKey(i.slice(0,o)),e.decodeValue(i.slice(o+1))],l=t.get(a)||[];l.push(s),t.set(a,l)}),t}var Lk=/[&+#]/g;function b_(n){return encodeURI(n).replace(Lk,encodeURIComponent)}function Gl(n){return`${n}`}var Mn=class n{map;encoder;updates=null;cloneFrom=null;constructor(e={}){if(this.encoder=e.encoder||new Yl,e.fromString){if(e.fromObject)throw new _(2805,!1);this.map=Pk(e.fromString,this.encoder)}else e.fromObject?(this.map=new Map,Object.keys(e.fromObject).forEach(t=>{let r=e.fromObject[t],i=Array.isArray(r)?r.map(Gl):[Gl(r)];i.length>0&&this.map.set(t,i)})):this.map=null}has(e){return this.init(),this.map.has(e)}get(e){this.init();let t=this.map.get(e);return t?t[0]:null}getAll(e){return this.init(),this.map.get(e)||null}keys(){return this.init(),Array.from(this.map.keys())}append(e,t){return this.clone({param:e,value:t,op:"a"})}appendAll(e){let t=[];return Object.keys(e).forEach(r=>{let i=e[r];Array.isArray(i)?i.forEach(o=>{t.push({param:r,value:o,op:"a"})}):t.push({param:r,value:i,op:"a"})}),this.clone(t)}set(e,t){return this.clone({param:e,value:t,op:"s"})}delete(e,t){return this.clone({param:e,value:t,op:"d"})}toString(){return this.init(),this.keys().map(e=>{let t=this.encoder.encodeKey(e);return this.map.get(e).map(r=>t+"="+this.encoder.encodeValue(r)).join("&")}).filter(e=>e!=="").join("&")}clone(e){let t=new n({encoder:this.encoder});return t.cloneFrom=this.cloneFrom||this,t.updates=(this.updates||[]).concat(e),t}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[e,t]of this.cloneFrom.map.entries())this.map.set(e,t);this.updates.forEach(e=>{switch(e.op){case"a":case"s":let t=e.op==="a"?(this.map.get(e.param)||[]).slice():[];t.push(Gl(e.value)),this.map.set(e.param,t);break;case"d":if(e.value!==void 0){let r=(this.map.get(e.param)||[]).slice(),i=r.indexOf(Gl(e.value));i!==-1&&r.splice(i,1),r.length>0?this.map.set(e.param,r):this.map.delete(e.param)}else{this.map.delete(e.param);break}}}),this.cloneFrom=this.updates=null}}};function Vk(n){switch(n){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function y_(n){return typeof ArrayBuffer<"u"&&n instanceof ArrayBuffer}function v_(n){return typeof Blob<"u"&&n instanceof Blob}function __(n){return typeof FormData<"u"&&n instanceof FormData}function jk(n){return typeof URLSearchParams<"u"&&n instanceof URLSearchParams}var Cm="Content-Type",x_="Accept",D_="text/plain",E_="application/json",Bk=`${E_}, ${D_}, */*`,Hi=class n{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(e,t,r,i){this.url=t,this.method=e.toUpperCase();let o;if(Vk(this.method)||i?(this.body=r!==void 0?r:null,o=i):o=r,o){if(this.reportProgress=!!o.reportProgress,this.reportUploadProgress=!!o.reportUploadProgress,this.reportDownloadProgress=!!o.reportDownloadProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout=="number"){if(o.timeout<1||!Number.isInteger(o.timeout))throw new _(2822,"");this.timeout=o.timeout}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer!==void 0&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache}if(this.headers??=new Nn,this.context??=new ql,!this.params)this.params=new Mn,this.urlWithParams=t;else{let a=this.params.toString();if(a.length===0)this.urlWithParams=t;else{let s=t,l="",c=t.indexOf("#");c!==-1&&(l=t.substring(c),s=t.substring(0,c));let d=s.indexOf("?"),u=d===-1?"?":d<s.length-1?"&":"";this.urlWithParams=s+u+a+l}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||y_(this.body)||v_(this.body)||__(this.body)||jk(this.body)?this.body:this.body instanceof Mn?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||__(this.body)?null:v_(this.body)?this.body.type||null:y_(this.body)?null:typeof this.body=="string"?D_:this.body instanceof Mn?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?E_:null}clone(e={}){let t=e.method||this.method,r=e.url||this.url,i=e.responseType||this.responseType,o=e.keepalive??this.keepalive,a=e.priority||this.priority,s=e.cache||this.cache,l=e.mode||this.mode,c=e.redirect||this.redirect,d=e.credentials||this.credentials,u=e.referrer??this.referrer,p=e.integrity||this.integrity,f=e.referrerPolicy||this.referrerPolicy,h=e.transferCache??this.transferCache,y=e.timeout??this.timeout,w=e.body!==void 0?e.body:this.body,A=e.withCredentials??this.withCredentials,z=e.reportProgress??this.reportProgress,tt=e.reportUploadProgress??this.reportUploadProgress,An=e.reportDownloadProgress??this.reportDownloadProgress,Bt=e.headers||this.headers,lr=e.params||this.params,cr=e.context??this.context;return e.setHeaders!==void 0&&(Bt=Object.keys(e.setHeaders).reduce((Rn,St)=>Rn.set(St,e.setHeaders[St]),Bt)),e.setParams&&(lr=Object.keys(e.setParams).reduce((Rn,St)=>Rn.set(St,e.setParams[St]),lr)),new n(t,r,w,{params:lr,headers:Bt,context:cr,reportProgress:z,reportUploadProgress:tt,reportDownloadProgress:An,responseType:i,withCredentials:A,transferCache:h,keepalive:o,cache:s,priority:a,timeout:y,mode:l,redirect:c,credentials:d,referrer:u,integrity:p,referrerPolicy:f})}},Xr=(function(n){return n[n.Sent=0]="Sent",n[n.UploadProgress=1]="UploadProgress",n[n.ResponseHeader=2]="ResponseHeader",n[n.DownloadProgress=3]="DownloadProgress",n[n.Response=4]="Response",n[n.User=5]="User",n})(Xr||{}),zi=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(e,t=200,r="OK"){this.headers=e.headers||new Nn,this.status=e.status!==void 0?e.status:t,this.statusText=e.statusText||r,this.url=e.url||null,this.redirected=e.redirected,this.responseType=e.responseType,this.ok=this.status>=200&&this.status<300}},Kl=class n extends zi{constructor(e={}){super(e)}type=Xr.ResponseHeader;clone(e={}){return new n({headers:e.headers||this.headers,status:e.status!==void 0?e.status:this.status,statusText:e.statusText||this.statusText,url:e.url||this.url||void 0})}},ra=class n extends zi{body;constructor(e={}){super(e),this.body=e.body!==void 0?e.body:null}type=Xr.Response;clone(e={}){return new n({body:e.body!==void 0?e.body:this.body,headers:e.headers||this.headers,status:e.status!==void 0?e.status:this.status,statusText:e.statusText||this.statusText,url:e.url||this.url||void 0,redirected:e.redirected??this.redirected,responseType:e.responseType??this.responseType})}},Zr=class extends zi{name="HttpErrorResponse";message;error;ok=!1;constructor(e){super(e,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${e.url||"(unknown url)"}`:this.message=`Http failure response for ${e.url||"(unknown url)"}: ${e.status} ${e.statusText}`,this.error=e.error||null}},Hk=200;var zk=/^\)\]\}',?\n/,D8=1024*1024,S_=new g("",{factory:()=>null}),Zl=(()=>{class n{fetchImpl=m(wm,{optional:!0})?.fetch??((...t)=>globalThis.fetch(...t));ngZone=m(N);destroyRef=m(Ce);maxResponseSize=m(S_);handle(t){return new j(r=>{if(this.destroyRef.destroyed){r.unsubscribe();return}let i=new AbortController,o=!1,a={next:c=>{this.destroyRef.destroyed||(c.type===Xr.Response&&(o=!0),r.next(c))},error:c=>{this.destroyRef.destroyed||(o=!0,r.error(c))},complete:()=>{this.destroyRef.destroyed||(o=!0,r.complete())}},s=this.destroyRef.onDestroy(()=>{r.unsubscribe()});this.doRequest(t,i.signal,a).then(Dm,c=>a.error(new Zr({error:c})));let l;return t.timeout&&(l=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{i.signal.aborted||i.abort(new DOMException("signal timed out","TimeoutError"))},t.timeout))),()=>{s(),l!==void 0&&clearTimeout(l),!o&&!i.signal.aborted&&i.abort()}})}async doRequest(t,r,i){let o=this.createRequestInit(t),a;try{let w=this.ngZone.runOutsideAngular(()=>this.fetchImpl(t.urlWithParams,C({signal:r},o)));Uk(w),i.next({type:Xr.Sent}),a=await w}catch(w){i.error(new Zr({error:w,status:w.status??0,statusText:w.statusText,url:t.urlWithParams,headers:w.headers}));return}if(this.destroyRef.destroyed){await a.body?.cancel();return}let s=new Nn(a.headers),l=a.statusText,c=a.url||t.urlWithParams,d=a.status,u=null,p=t.reportProgress||t.reportDownloadProgress;if(p&&i.next(new Kl({headers:s,status:d,statusText:l,url:c})),a.body){let w=a.headers.get(Cm)??"",A=a.headers.get("content-length"),z=A!==null?Number(A):NaN;this.maxResponseSize!==null&&Number.isFinite(z)&&z>this.maxResponseSize&&(await a.body.cancel(),C_(this.maxResponseSize));let tt=[],An=a.body.getReader(),Bt=0,lr,cr,Rn=typeof Zone<"u"&&Zone.current,St=!1;if(await this.ngZone.runOutsideAngular(async()=>{for(;;){if(this.destroyRef.destroyed){await An.cancel(),St=!0;break}let{done:ie,value:b}=await An.read();if(this.destroyRef.destroyed){ie||await An.cancel(),St=!0;break}if(ie)break;if(tt.push(b),Bt+=b.length,this.maxResponseSize!==null&&Bt>this.maxResponseSize&&(await An.cancel(),C_(this.maxResponseSize)),p){cr=t.responseType==="text"?(cr??"")+(lr??=w_(w)).decode(b,{stream:!0}):void 0;let le=()=>i.next({type:Xr.DownloadProgress,total:Number.isFinite(z)?z:void 0,loaded:Bt,partialText:cr});Rn?Rn.run(le):le()}}}),St)return;let L=this.concatChunks(tt,Bt);try{u=this.parseBody(t,L,w,d)}catch(ie){i.error(new Zr({error:ie,headers:new Nn(a.headers),status:a.status,statusText:a.statusText,url:a.url||t.urlWithParams}));return}}d===0&&(d=u?Hk:0);let f=d>=200&&d<300,h=a.redirected,y=a.type;f?(i.next(new ra({body:u,headers:s,status:d,statusText:l,url:c,redirected:h,responseType:y})),i.complete()):i.error(new Zr({error:u,headers:s,status:d,statusText:l,url:c,redirected:h,responseType:y}))}parseBody(t,r,i,o){switch(t.responseType){case"json":let a=new TextDecoder().decode(r).replace(zk,"");if(a==="")return null;try{return JSON.parse(a)}catch(s){if(o<200||o>=300)return a;throw s}case"text":return w_(i).decode(r);case"blob":return new Blob([r],{type:i});case"arraybuffer":return r.buffer}}createRequestInit(t){if(t.reportUploadProgress)throw new _(2824,!1);let r={},i;if(i=t.credentials,t.withCredentials&&(i="include"),t.headers.forEach((o,a)=>r[o]=a.join(",")),t.headers.has(x_)||(r[x_]=Bk),!t.headers.has(Cm)){let o=t.detectContentTypeHeader();o!==null&&(r[Cm]=o)}return{body:t.serializeBody(),method:t.method,headers:r,credentials:i,keepalive:t.keepalive,cache:t.cache,priority:t.priority,mode:t.mode,redirect:t.redirect,referrer:t.referrer,integrity:t.integrity,referrerPolicy:t.referrerPolicy}}concatChunks(t,r){let i=new Uint8Array(r),o=0;for(let a of t)i.set(a,o),o+=a.length;return i}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})(),wm=class{};function Dm(){}function Uk(n){n.then(Dm,Dm)}function C_(n){throw new _(-2825,!1)}var $k=/charset=\s*["']?([^;"'\s]+)["']?/i;function w_(n){let e=n.match($k);if(e!==null)try{return new TextDecoder(e[1])}catch{}return new TextDecoder}var Gk=new g("",{factory:()=>!0}),Wk="XSRF-TOKEN",qk=new g("",{factory:()=>Wk}),Yk="X-XSRF-TOKEN",Kk=new g("",{factory:()=>Yk}),Zk=(()=>{class n{cookieName=m(qk);doc=m($);lastCookieString="";lastToken=null;parseCount=0;getToken(){let t=this.doc.cookie||"";return t!==this.lastCookieString&&(this.parseCount++,this.lastToken=Qo(t,this.cookieName),this.lastCookieString=t),this.lastToken}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})(),I_=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:function(r){let i=null;return r?i=new(r||n):i=P(Zk),i},providedIn:"root"})}return n})();function k_(n,e){if(!m(Gk)||n.method==="GET"||n.method==="HEAD"||n.method==="QUERY")return e(n);try{let i=m(Bi).href,{origin:o}=new URL(i),{origin:a}=new URL(n.url,o);if(o!==a)return e(n)}catch{return e(n)}let t=m(I_).getToken(),r=m(Kk);return t!=null&&!n.headers.has(r)&&(n=n.clone({headers:n.headers.set(r,t)})),e(n)}function Xk(n,e){return e(n)}function Qk(n,e,t){return(r,i)=>Nt(t,()=>e(r,o=>n(o,i)))}var M_=new g("",{factory:()=>[k_]}),N_=new g(""),T_=new g("",{factory:()=>!0});var Em=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:function(r){let i=null;return r?i=new(r||n):i=P(Zl),i},providedIn:"root"})}return n})();var Xl=(()=>{class n{backend;injector;chain=null;pendingTasks=m(No);contributeToStability=m(T_);destroyRef=m(Ce);constructor(t,r){this.backend=t,this.injector=r}handle(t){if(this.chain===null){let i=this.injector.get(Ql,null,{skipSelf:!0}),o=i!==null&&this.backend===i,a=this.injector.get(N_,[],o?{self:!0}:void 0),s=Array.from(new Set([...this.injector.get(M_),...a]));this.chain=s.reduceRight((l,c)=>Qk(l,c,this.injector),Xk)}let r=this.chain;if(this.contributeToStability&&!this.destroyRef.destroyed){let i=this.pendingTasks.add(),o=this.destroyRef.onDestroy(i),a=()=>{o(),i()};try{return D(()=>r(t,s=>this.backend.handle(s))).pipe(hd(a))}catch(s){throw a(),s}}else return D(()=>r(t,i=>this.backend.handle(i)))}static \u0275fac=function(r){return new(r||n)(P(Em),P(Oe))};static \u0275prov=G({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Ql=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:function(r){let i=null;return r?i=new(r||n):i=P(Xl),i},providedIn:"root"})}return n})();function Wl(n,e){return C({body:e},n)}var Jl=(()=>{class n{handler;constructor(t){this.handler=t}request(t,r,i={}){let o;if(t instanceof Hi)o=t;else{let l;i.headers instanceof Nn?l=i.headers:l=new Nn(i.headers);let c;i.params&&(i.params instanceof Mn?c=i.params:c=new Mn({fromObject:i.params})),o=new Hi(t,r,i.body!==void 0?i.body:null,{headers:l,context:i.context,params:c,reportProgress:i.reportProgress,reportUploadProgress:i.reportUploadProgress,reportDownloadProgress:i.reportDownloadProgress,responseType:i.responseType||"json",withCredentials:i.withCredentials,transferCache:i.transferCache,keepalive:i.keepalive,priority:i.priority,cache:i.cache,mode:i.mode,redirect:i.redirect,credentials:i.credentials,referrer:i.referrer,referrerPolicy:i.referrerPolicy,integrity:i.integrity,timeout:i.timeout})}let a=_r(o).pipe(fd(l=>this.handler.handle(l)));if(t instanceof Hi||i.observe==="events")return a;let s=a.pipe(ze(l=>l instanceof ra));switch(i.observe||"body"){case"body":switch(o.responseType){case"arraybuffer":return s.pipe(xe(l=>{if(l.body!==null&&!(l.body instanceof ArrayBuffer))throw new _(2806,!1);return l.body}));case"blob":return s.pipe(xe(l=>{if(l.body!==null&&!(l.body instanceof Blob))throw new _(2807,!1);return l.body}));case"text":return s.pipe(xe(l=>{if(l.body!==null&&typeof l.body!="string")throw new _(2808,!1);return l.body}));default:return s.pipe(xe(l=>l.body))}case"response":return s;default:throw new _(2809,!1)}}delete(t,r={}){return this.request("DELETE",t,r)}get(t,r={}){return this.request("GET",t,r)}head(t,r={}){return this.request("HEAD",t,r)}jsonp(t,r){return this.request("JSONP",t,{params:new Mn().append(r,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(t,r={}){return this.request("OPTIONS",t,r)}patch(t,r,i={}){return this.request("PATCH",t,Wl(i,r))}post(t,r,i={}){return this.request("POST",t,Wl(i,r))}query(t,r,i={}){return this.request("QUERY",t,Wl(i,r))}put(t,r,i={}){return this.request("PUT",t,Wl(i,r))}static \u0275fac=function(r){return new(r||n)(P(Ql))};static \u0275prov=G({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Sm(...n){let e=[Jl,Zl,Xl,{provide:Ql,useExisting:Xl},{provide:Em,useFactory:()=>m(Zl)},{provide:M_,useValue:k_,multi:!0}];for(let t of n)e.push(...t.\u0275providers);return hn(e)}var Im=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:function(r){let i=null;return r?i=new(r||n):i=P(Jk),i},providedIn:"root"})}return n})(),Jk=(()=>{class n extends Im{_doc=m($);sanitize(t,r){if(r==null)return null;switch(t){case ye.NONE:return r;case ye.HTML:return Xn(r,"HTML")?yt(r):xl(this._doc,String(r)).toString();case ye.STYLE:return Xn(r,"Style")?yt(r):r;case ye.SCRIPT:if(Xn(r,"Script"))return yt(r);throw new _(5200,!1);case ye.URL:return Xn(r,"URL")?yt(r):_l(String(r));case ye.RESOURCE_URL:if(Xn(r,"ResourceURL"))return yt(r);throw new _(-5201,!1);default:throw new _(5202,!1)}}bypassSecurityTrustHtml(t){return _f(t)}bypassSecurityTrustStyle(t){return xf(t)}bypassSecurityTrustScript(t){return Cf(t)}bypassSecurityTrustUrl(t){return wf(t)}bypassSecurityTrustResourceUrl(t){return Df(t)}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var V_=(()=>{class n{_renderer;_elementRef;onChange=t=>{};onTouched=()=>{};constructor(t,r){this._renderer=t,this._elementRef=r}setProperty(t,r){this._renderer.setProperty(this._elementRef.nativeElement,t,r)}registerOnTouched(t){this.onTouched=t}registerOnChange(t){this.onChange=t}setDisabledState(t){this.setProperty("disabled",t)}static \u0275fac=function(r){return new(r||n)(Be(De),Be(F))};static \u0275dir=W({type:n})}return n})(),eM=(()=>{class n extends V_{static \u0275fac=(()=>{let t;return function(i){return(t||(t=Dn(n)))(i||n)}})();static \u0275dir=W({type:n,features:[_t]})}return n})(),ua=new g("");var tM={provide:ua,useExisting:pt(()=>j_),multi:!0};function nM(){let n=Dt()?Dt().getUserAgent():"";return/android (\d+)/.test(n.toLowerCase())}var rM=new g(""),j_=(()=>{class n extends V_{_compositionMode;_composing=!1;constructor(t,r,i){super(t,r),this._compositionMode=i,this._compositionMode==null&&(this._compositionMode=!nM())}writeValue(t){let r=t??"";this.setProperty("value",r)}_handleInput(t){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(t)}_compositionStart(){this._composing=!0}_compositionEnd(t){this._composing=!1,this._compositionMode&&this.onChange(t)}static \u0275fac=function(r){return new(r||n)(Be(De),Be(F),Be(rM,8))};static \u0275dir=W({type:n,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(r,i){r&1&&Ee("input",function(a){return i._handleInput(a.target.value)})("blur",function(){return i.onTouched()})("compositionstart",function(){return i._compositionStart()})("compositionend",function(a){return i._compositionEnd(a.target.value)})},standalone:!1,features:[Ae([tM]),_t]})}return n})();function Nm(n){return n==null||Tm(n)===0}function Tm(n){return n==null?null:Array.isArray(n)||typeof n=="string"?n.length:n instanceof Set?n.size:null}var Qr=new g(""),B_=new g(""),iM=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,tn=class{static min(e){return oM(e)}static max(e){return aM(e)}static required(e){return H_(e)}static requiredTrue(e){return sM(e)}static email(e){return lM(e)}static minLength(e){return cM(e)}static maxLength(e){return dM(e)}static pattern(e){return uM(e)}static nullValidator(e){return tc()}static compose(e){return q_(e)}static composeAsync(e){return Y_(e)}};function oM(n){return e=>{if(e.value==null||n==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t<n?{min:{min:n,actual:e.value}}:null}}function aM(n){return e=>{if(e.value==null||n==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t>n?{max:{max:n,actual:e.value}}:null}}function H_(n){return Nm(n.value)?{required:!0}:null}function sM(n){return n.value===!0?null:{required:!0}}function lM(n){return Nm(n.value)||iM.test(n.value)?null:{email:!0}}function cM(n){return e=>{let t=e.value?.length??Tm(e.value);return t===null||t===0?null:t<n?{minlength:{requiredLength:n,actualLength:t}}:null}}function dM(n){return e=>{let t=e.value?.length??Tm(e.value);return t!==null&&t>n?{maxlength:{requiredLength:n,actualLength:t}}:null}}function uM(n){if(!n)return tc;let e,t;return typeof n=="string"?(t="",n.charAt(0)!=="^"&&(t+="^"),t+=n,n.charAt(n.length-1)!=="$"&&(t+="$"),e=new RegExp(t)):(t=n.toString(),e=n),r=>{if(Nm(r.value))return null;let i=r.value;return e.test(i)?null:{pattern:{requiredPattern:t,actualValue:i}}}}function tc(n){return null}function z_(n){return n!=null}function U_(n){return Wr(n)?un(n):n}function $_(n){let e={};return n.forEach(t=>{e=t!=null?C(C({},e),t):e}),Object.keys(e).length===0?null:e}function G_(n,e){return e.map(t=>t(n))}function fM(n){return!n.validate}function W_(n){return n.map(e=>fM(e)?e:t=>e.validate(t))}function q_(n){if(!n)return null;let e=n.filter(z_);return e.length==0?null:function(t){return $_(G_(t,e))}}function Am(n){return n!=null?q_(W_(n)):null}function Y_(n){if(!n)return null;let e=n.filter(z_);return e.length==0?null:function(t){let r=G_(t,e).map(U_);return ud(r).pipe(xe($_))}}function Rm(n){return n!=null?Y_(W_(n)):null}function A_(n,e){return n===null?[e]:Array.isArray(n)?[...n,e]:[n,e]}function K_(n){return n._rawValidators}function Z_(n){return n._rawAsyncValidators}function km(n){return n?Array.isArray(n)?n:[n]:[]}function nc(n,e){return Array.isArray(n)?n.includes(e):n===e}function R_(n,e){let t=km(e);return km(n).forEach(i=>{nc(t,i)||t.push(i)}),t}function O_(n,e){return km(e).filter(t=>!nc(n,t))}var rc=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(e){this._rawValidators=e||[],this._composedValidatorFn=Am(this._rawValidators)}_setAsyncValidators(e){this._rawAsyncValidators=e||[],this._composedAsyncValidatorFn=Rm(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(e){this._onDestroyCallbacks.push(e)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(e=>e()),this._onDestroyCallbacks=[]}reset(e=void 0){this.control?.reset(e)}hasError(e,t){return this.control?this.control.hasError(e,t):!1}getError(e,t){return this.control?this.control.getError(e,t):null}},Gi=class extends rc{name;get formDirective(){return null}get path(){return null}};var ia="VALID",ec="INVALID",Ui="PENDING",oa="DISABLED",rr=class{},ic=class extends rr{value;source;constructor(e,t){super(),this.value=e,this.source=t}},sa=class extends rr{pristine;source;constructor(e,t){super(),this.pristine=e,this.source=t}},la=class extends rr{touched;source;constructor(e,t){super(),this.touched=e,this.source=t}},$i=class extends rr{status;source;constructor(e,t){super(),this.status=e,this.source=t}},oc=class extends rr{source;constructor(e){super(),this.source=e}},ca=class extends rr{source;constructor(e){super(),this.source=e}};function X_(n){return(cc(n)?n.validators:n)||null}function mM(n){return Array.isArray(n)?Am(n):n||null}function Q_(n,e){return(cc(e)?e.asyncValidators:n)||null}function pM(n){return Array.isArray(n)?Rm(n):n||null}function cc(n){return n!=null&&!Array.isArray(n)&&typeof n=="object"}function hM(n,e,t){let r=n.controls;if(!(e?Object.keys(r):r).length)throw new _(1e3,"");if(!tx(r,t))throw new _(1001,"")}function gM(n,e,t){n._forEachChild((r,i)=>{if(t[i]===void 0)throw new _(-1002,"")})}var J_=Symbol();function ex(n){return typeof n=="object"&&n!==null&&n[J_]===!0}var ac=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=O(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(e,t){this[J_]=!0,this._assignValidators(e),this._assignAsyncValidators(t)}get validator(){return this._composedValidatorFn}set validator(e){this._rawValidators=this._composedValidatorFn=e,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(e){this._rawAsyncValidators=this._composedAsyncValidatorFn=e}get parent(){return this._parent}get status(){return D(this.statusReactive)}set status(e){D(()=>this.statusReactive.set(e))}_status=E(()=>this.statusReactive());statusReactive=O(void 0);get valid(){return this.status===ia}get invalid(){return this.status===ec}get pending(){return this.status===Ui}get disabled(){return this.status===oa}get enabled(){return this.status!==oa}get errors(){return D(this.errorsReactive)}set errors(e){D(()=>this.errorsReactive.set(e))}_errors=E(()=>this.errorsReactive());errorsReactive=O(null);get pristine(){return D(this.pristineReactive)}set pristine(e){D(()=>this.pristineReactive.set(e))}_pristine=E(()=>this.pristineReactive());pristineReactive=O(!0);get dirty(){return!this.pristine}get touched(){return D(this.touchedReactive)}set touched(e){D(()=>this.touchedReactive.set(e))}_touched=E(()=>this.touchedReactive());touchedReactive=O(!1);get untouched(){return!this.touched}_events=new k;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(e){this._assignValidators(e)}setAsyncValidators(e){this._assignAsyncValidators(e)}addValidators(e){this.setValidators(R_(e,this._rawValidators))}addAsyncValidators(e){this.setAsyncValidators(R_(e,this._rawAsyncValidators))}removeValidators(e){this.setValidators(O_(e,this._rawValidators))}removeAsyncValidators(e){this.setAsyncValidators(O_(e,this._rawAsyncValidators))}hasValidator(e){return nc(this._rawValidators,e)}hasAsyncValidator(e){return nc(this._rawAsyncValidators,e)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(e={}){let t=this.touched===!1;this.touched=!0;let r=e.sourceControl??this;e.onlySelf||this._parent?.markAsTouched(q(C({},e),{sourceControl:r})),t&&e.emitEvent!==!1&&this._events.next(new la(!0,r))}markAllAsDirty(e={}){this.markAsDirty({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsDirty(e))}markAllAsTouched(e={}){this.markAsTouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsTouched(e))}markAsUntouched(e={}){let t=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let r=e.sourceControl??this;this._forEachChild(i=>{i.markAsUntouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:r})}),e.onlySelf||this._parent?._updateTouched(e,r),t&&e.emitEvent!==!1&&this._events.next(new la(!1,r))}markAsDirty(e={}){let t=this.pristine===!0;this.pristine=!1;let r=e.sourceControl??this;e.onlySelf||this._parent?.markAsDirty(q(C({},e),{sourceControl:r})),t&&e.emitEvent!==!1&&this._events.next(new sa(!1,r))}markAsPristine(e={}){let t=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let r=e.sourceControl??this;this._forEachChild(i=>{i.markAsPristine({onlySelf:!0,emitEvent:e.emitEvent})}),e.onlySelf||this._parent?._updatePristine(e,r),t&&e.emitEvent!==!1&&this._events.next(new sa(!0,r))}markAsPending(e={}){this.status=Ui;let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new $i(this.status,t)),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.markAsPending(q(C({},e),{sourceControl:t}))}disable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=oa,this.errors=null,this._forEachChild(i=>{i.disable(q(C({},e),{onlySelf:!0}))}),this._updateValue();let r=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new ic(this.value,r)),this._events.next(new $i(this.status,r)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(q(C({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(i=>i(!0))}enable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=ia,this._forEachChild(r=>{r.enable(q(C({},e),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent}),this._updateAncestors(q(C({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(r=>r(!1))}_updateAncestors(e,t){e.onlySelf||(this._parent?.updateValueAndValidity(e),e.skipPristineCheck||this._parent?._updatePristine({},t),this._parent?._updateTouched({},t))}setParent(e){this._parent=e}getRawValue(){return this.value}updateValueAndValidity(e={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let r=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===ia||this.status===Ui)&&this._runAsyncValidator(r,e.emitEvent)}let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new ic(this.value,t)),this._events.next(new $i(this.status,t)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.updateValueAndValidity(q(C({},e),{sourceControl:t}))}_updateTreeValidity(e={emitEvent:!0}){this._forEachChild(t=>t._updateTreeValidity(e)),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?oa:ia}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(e,t){if(this.asyncValidator){this.status=Ui,this._hasOwnPendingAsyncValidator={emitEvent:t!==!1,shouldHaveEmitted:e!==!1};let r=U_(this.asyncValidator(this));this._asyncValidationSubscription=r.subscribe(i=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(i,{emitEvent:t,shouldHaveEmitted:e})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let e=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,e}return!1}setErrors(e,t={}){this.errors=e,this._updateControlsErrors(t.emitEvent!==!1,this,t.shouldHaveEmitted)}get(e){let t=e;return t==null||(Array.isArray(t)||(t=t.split(".")),t.length===0)?null:t.reduce((r,i)=>r&&r._find(i),this)}getError(e,t){let r=t?this.get(t):this;return r?.errors?r.errors[e]:null}hasError(e,t){return!!this.getError(e,t)}get root(){let e=this;for(;e._parent;)e=e._parent;return e}_updateControlsErrors(e,t,r){this.status=this._calculateStatus(),e&&this.statusChanges.emit(this.status),(e||r)&&this._events.next(new $i(this.status,t)),this._parent&&this._parent._updateControlsErrors(e,t,r)}_initObservables(){this.valueChanges=new ee,this.statusChanges=new ee}_calculateStatus(){return this._allControlsDisabled()?oa:this.errors?ec:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Ui)?Ui:this._anyControlsHaveStatus(ec)?ec:ia}_anyControlsHaveStatus(e){return this._anyControls(t=>t.status===e)}_anyControlsDirty(){return this._anyControls(e=>e.dirty)}_anyControlsTouched(){return this._anyControls(e=>e.touched)}_updatePristine(e,t){let r=!this._anyControlsDirty(),i=this.pristine!==r;this.pristine=r,e.onlySelf||this._parent?._updatePristine(e,t),i&&this._events.next(new sa(this.pristine,t))}_updateTouched(e={},t){this.touched=this._anyControlsTouched(),this._events.next(new la(this.touched,t)),e.onlySelf||this._parent?._updateTouched(e,t)}_onDisabledChange=[];_registerOnCollectionChange(e){this._onCollectionChange=e}_setUpdateStrategy(e){cc(e)&&e.updateOn!=null&&(this._updateOn=e.updateOn)}_parentMarkedDirty(e){return!e&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(e){return null}_assignValidators(e){this._rawValidators=Array.isArray(e)?e.slice():e,this._composedValidatorFn=mM(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(e){this._rawAsyncValidators=Array.isArray(e)?e.slice():e,this._composedAsyncValidatorFn=pM(this._rawAsyncValidators)}_updateHasRequiredValidator(){D(()=>this._hasRequired.set(this.hasValidator(tn.required)))}};function tx(n,e){return Object.hasOwn(n,e)}function Om(n){return n.tagName==="INPUT"||n.tagName==="SELECT"||n.tagName==="TEXTAREA"}function nx(n){if(n.tagName!=="INPUT")return!1;let e=n.type;return e==="number"||e==="range"||e==="date"||e==="month"}function rx(n){return n.tagName==="INPUT"||n.tagName==="TEXTAREA"}function fa(n,e,t,r){switch(t){case"name":n.setAttribute(e,t,r);break;case"disabled":case"readonly":case"required":r?n.setAttribute(e,t,""):n.removeAttribute(e,t);break;case"max":case"min":case"minLength":case"maxLength":r!==void 0?n.setAttribute(e,t,r.toString()):n.removeAttribute(e,t);break}}var Mm=class{kind;context;control;message;constructor({kind:e,context:t,control:r}){this.kind=e,this.context=t,this.control=r}},ix=new g(""),ox=new g("",{factory:()=>bM}),bM="always";function F_(n,e,t=!0){let r=()=>{};e?.valueAccessor?.registerOnChange(r),e?.valueAccessor?.registerOnTouched(r),lc(n,e),n&&(e._invokeOnDestroyCallbacks(),n._registerOnCollectionChange(()=>{}))}function sc(n,e){n.forEach(t=>{t.registerOnValidatorChange&&t.registerOnValidatorChange(e)})}function Fm(n,e){let t=K_(n);e.validator!==null?n.setValidators(A_(t,e.validator)):typeof t=="function"&&n.setValidators([t]);let r=Z_(n);e.asyncValidator!==null?n.setAsyncValidators(A_(r,e.asyncValidator)):typeof r=="function"&&n.setAsyncValidators([r]);let i=()=>n.updateValueAndValidity();sc(e._rawValidators,i),sc(e._rawAsyncValidators,i)}function lc(n,e){let t=!1;if(n!==null){if(e.validator!==null){let i=K_(n);if(Array.isArray(i)&&i.length>0){let o=i.filter(a=>a!==e.validator);o.length!==i.length&&(t=!0,n.setValidators(o))}}if(e.asyncValidator!==null){let i=Z_(n);if(Array.isArray(i)&&i.length>0){let o=i.filter(a=>a!==e.asyncValidator);o.length!==i.length&&(t=!0,n.setAsyncValidators(o))}}}let r=()=>{};return sc(e._rawValidators,r),sc(e._rawAsyncValidators,r),t}function ax(n,e){n==null,Fm(n,e)}function yM(n,e){return lc(n,e)}function vM(n){return Object.getPrototypeOf(n.constructor)===eM}function sx(n,e){n._syncPendingControls(),e.forEach(t=>{let r=t.control;r.updateOn==="submit"&&r._pendingChange&&(t.viewToModelUpdate(r._pendingValue),r._pendingChange=!1)})}function Pm(n,e){if(!e)return null;Array.isArray(e);let t,r,i;return e.forEach(o=>{o.constructor===j_?t=o:vM(o)?r=o:i=o}),i||r||t||null}function _M(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var xM=(()=>{class n{_validator=tc;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=O(void 0);ngOnChanges(t){if(this.inputName in t){let r=this.normalizeInput(t[this.inputName].currentValue),i=this.enabled(r);this.enabledReactive.set(i),this._validator=i?this.createValidator(r):tc,this._onChange?.()}}validate(t){return this._validator(t)}registerOnValidatorChange(t){this._onChange=t}enabled(t){return t!=null}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,features:[Ye]})}return n})();var CM={provide:Qr,useExisting:pt(()=>lx),multi:!0};var lx=(()=>{class n extends xM{required;inputName="required";normalizeInput=K;createValidator=t=>H_;enabled(t){return t}static \u0275fac=(()=>{let t;return function(i){return(t||(t=Dn(n)))(i||n)}})();static \u0275dir=W({type:n,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(r,i){r&2&&be("required",i._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[Ae([CM]),_t]})}return n})();var ir=class extends rc{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;customControlHost;userOnReset;resetSubscription;set onReset(e){this.userOnReset=e,this.subscribeToReset(this.control)}subscribeToReset(e){this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,e&&this.userOnReset&&(this.resetSubscription=e.events.subscribe(t=>{if(!(t instanceof ca)||this.control!==e)return;let r=e.value;this.customControlBindings&&this.customControlHost&&(this.discardPendingCustomValue(e),this.customControlBindings.value=r,this.customControlHost.setCustomControlModelInput(r)),this.userOnReset?.(r)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this.isCustomControlBased?null:this._selectedValueAccessor??=Pm(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(e,t,r){if(super(),this.injector=e,this.renderer=t,this.rawValueAccessors=r,r?.length)try{this.valueAccessor=this.selectedValueAccessor}catch{}this.injector?.get(Ce)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let e=this.control,t=this.injector?.get(lt);if(!e||!t)return;Fm(e,this);let r=t.markForCheck.bind(t);if(this.subscription=new ne,this.subscription.add(()=>this.discardPendingCustomValue(e)),typeof e.registerOnChange=="function"){let i=(o,a)=>{this.discardPendingCustomValue(e),a&&this.viewToModelUpdate(o),r()};e.registerOnChange(i),this.subscription.add(()=>e._unregisterOnChange(i))}this.subscription.add(e.valueChanges.subscribe(r)),this.subscription.add(e.statusChanges.subscribe(r)),this.subscribeToReset(e),this.parseErrorsValidator&&e.addValidators(this.parseErrorsValidator)}ngControlCreate(e){!e.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!e.customControl||(this.isCustomControlBased=!0,this.customControlHost=e,this.valueAccessor=null,this._selectedValueAccessor=null,e.listenToCustomControlModel(i=>{let o=this.control;o&&(o._pendingValue=i,o._pendingChange=!0,o._pendingDirty=!0,this.pendingCustomValue=i,this.hasPendingCustomValue=!0,o.updateOn==="change"&&this.updateControlFromCustom(o))}),e.listenToCustomControlOutput("touch",()=>{let i=this.control;i&&(i._pendingTouched=!0,i.updateOn==="blur"&&i._pendingChange&&this.updateControlFromCustom(i),i.updateOn!=="submit"&&i.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=Om(e.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(i=>i instanceof lx))}updateControlFromCustom(e){let t=e._pendingValue;e._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=t),e._pendingDirty&&e.markAsDirty(),e.setValue(t,{emitModelToViewChange:!1}),this.viewToModelUpdate(e.value)}discardPendingCustomValue(e){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),e._pendingValue=e.value,e._pendingChange=!1,e._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(e){if(!this.isCustomControlBased)return;let t=this.control,r=this.customControlBindings;if(!t||!r)return;this.hasPendingCustomValue&&!t._pendingChange&&(r.value=this.pendingCustomValue,this.clearPendingCustomValue()),t._status(),t._errors(),Object.is(r.value,t.value)||(this.discardPendingCustomValue(t),r.value=t.value,e.setCustomControlModelInput(t.value)),this.bindControlProperty(e,r,"touched",t.touched),this.bindControlProperty(e,r,"dirty",t.dirty),this.bindControlProperty(e,r,"valid",t.valid),this.bindControlProperty(e,r,"invalid",t.invalid),this.bindControlProperty(e,r,"pending",t.pending),this.bindControlProperty(e,r,"disabled",t.disabled);let i=this.requiredValidatorViaDi;if(i){let a=this.isRequired;e.setInputOnDirectives("required",a,(s,l)=>l!==i&&s!==a)}else this.bindControlProperty(e,r,"required",this.isRequired);let o=t.errors;if(r.errors!==o){r.errors=o;let a=this._convertErrors(o);e.setInputOnDirectives("errors",a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(e,t,r,i){if(t[r]===i)return;t[r]=i;let o=e.setInputOnDirectives(r,i);this.isNativeFormElement&&!o&&(r==="disabled"||r==="required")&&this.renderer&&fa(this.renderer,e.nativeElement,r,i)}_convertErrors(e){if(e===null)return[];let t=this.control;return Object.entries(e).map(([r,i])=>new Mm({context:i,kind:r,control:t}))}setParseErrorSource(e){if(e===void 0)return;let t=null,r=E(()=>{let i=e();return i.length===0?null:i.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=()=>(t=D(r),t),Fe(()=>{let i=r();i!==t&&(t=i,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(lt)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(e){this.parseErrorsValidator&&(e?.removeValidators(this.parseErrorsValidator),e?.updateValueAndValidity({emitEvent:!1}))}};var da=class extends ac{constructor(e,t,r){super(X_(t),Q_(r,t)),this.controls=e,this._initObservables(),this._setUpdateStrategy(t),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(e,t){let r=this._find(e);return r||(this.controls[e]=t,t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange),t)}addControl(e,t,r={}){this.registerControl(e,t),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}removeControl(e,t={}){let r=this._find(e);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[e],this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}setControl(e,t,r={}){let i=this._find(e);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[e],t&&this.registerControl(e,t),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}contains(e){return this._find(e)?.enabled===!0}setValue(e,t={}){D(()=>{gM(this,!0,e),Object.keys(e).forEach(r=>{hM(this,!0,r),this.controls[r].setValue(e[r],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t)})}patchValue(e,t={}){e!=null&&(Object.keys(e).forEach(r=>{let i=this._find(r);i&&i.patchValue(e[r],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t))}reset(e={},t={}){this._forEachChild((r,i)=>{r.reset(e?e[i]:null,q(C({},t),{onlySelf:!0}))}),this._updatePristine(t,this),this._updateTouched(t,this),this.updateValueAndValidity(t),t?.emitEvent!==!1&&this._events.next(new ca(this))}getRawValue(){return this._reduceChildren({},(e,t,r)=>(e[r]=t.getRawValue(),e))}_syncPendingControls(){let e=this._reduceChildren(!1,(t,r)=>r._syncPendingControls()?!0:t);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){Object.keys(this.controls).forEach(t=>{let r=this.controls[t];r&&e(r,t)})}_setUpControls(){this._forEachChild(e=>{e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(e){for(let[t,r]of Object.entries(this.controls))if(this.contains(t)&&e(r))return!0;return!1}_reduceValue(){let e={};return this._reduceChildren(e,(t,r,i)=>((r.enabled||this.disabled)&&(t[i]=r.value),t))}_reduceChildren(e,t){let r=e;return this._forEachChild((i,o)=>{r=t(r,i,o)}),r}_allControlsDisabled(){for(let e of Object.keys(this.controls))if(this.controls[e].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(e){return tx(this.controls,e)?this.controls[e]:null}};var wM={provide:Gi,useExisting:pt(()=>ma)},aa=Promise.resolve(),ma=(()=>{class n extends Gi{callSetDisabledState;get submitted(){return D(this.submittedReactive)}_submitted=E(()=>this.submittedReactive());submittedReactive=O(!1);_directives=new Set;form;ngSubmit=new ee;options;constructor(t,r,i){super(),this.callSetDisabledState=i,this.form=new da({},Am(t),Rm(r))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(t){aa.then(()=>{let r=this._findContainer(t.path);t.control=r.registerControl(t.name,t.control),t._setupWithForm(this.callSetDisabledState),t.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(t)})}getControl(t){return this.form.get(t.path)}removeControl(t){aa.then(()=>{this._findContainer(t.path)?.removeControl(t.name),this._directives.delete(t)})}addFormGroup(t){aa.then(()=>{let r=this._findContainer(t.path),i=new da({});ax(i,t),r.registerControl(t.name,i),i.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(t){aa.then(()=>{this._findContainer(t.path)?.removeControl?.(t.name)})}getFormGroup(t){return this.form.get(t.path)}updateModel(t,r){aa.then(()=>{this.form.get(t.path).setValue(r)})}setValue(t){this.control.setValue(t)}onSubmit(t){return this.submittedReactive.set(!0),sx(this.form,this._directives),this.ngSubmit.emit(t),this.form._events.next(new oc(this.control)),t?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(t=void 0){this.form.reset(t),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(t){return t.pop(),t.length?this.form.get(t):this.form}static \u0275fac=function(r){return new(r||n)(Be(Qr,10),Be(B_,10),Be(ox,8))};static \u0275dir=W({type:n,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(r,i){r&1&&Ee("submit",function(a){return i.onSubmit(a)})("reset",function(){return i.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Ae([wM]),_t]})}return n})();function P_(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function L_(n){return typeof n=="object"&&n!==null&&Object.keys(n).length===2&&"value"in n&&"disabled"in n}var DM=class extends ac{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(e=null,t,r){super(X_(t),Q_(r,t)),this._applyFormState(e),this._setUpdateStrategy(t),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),cc(t)&&(t.nonNullable||t.initialValueIsDefault)&&(L_(e)?this.defaultValue=e.value:this.defaultValue=e)}setValue(e,t={}){D(()=>{this.value=this._pendingValue=e,this._onChange.length&&t.emitModelToViewChange!==!1&&this._onChange.forEach(r=>r(this.value,t.emitViewToModelChange!==!1)),this.updateValueAndValidity(t)})}patchValue(e,t={}){this.setValue(e,t)}reset(e=this.defaultValue,t={}){this._applyFormState(e),this.markAsPristine(t),this.markAsUntouched(t),this.setValue(this.value,t),t.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,t?.emitEvent!==!1&&this._events.next(new ca(this))}_updateValue(){}_anyControls(e){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(e){this._onChange.push(e)}_unregisterOnChange(e){P_(this._onChange,e)}registerOnDisabledChange(e){this._onDisabledChange.push(e)}_unregisterOnDisabledChange(e){P_(this._onDisabledChange,e)}_forEachChild(e){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(e){L_(e)?(this.value=this._pendingValue=e.value,e.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=e}};var EM=n=>n instanceof DM;var SM=(()=>{class n extends Gi{callSetDisabledState;get submitted(){return D(this._submittedReactive)}set submitted(t){this._submittedReactive.set(t)}_submitted=E(()=>this._submittedReactive());_submittedReactive=O(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(t,r,i){super(),this.callSetDisabledState=i,this._setValidators(t),this._setAsyncValidators(r)}ngOnChanges(t){this.onChanges(t)}ngOnDestroy(){this.onDestroy()}onChanges(t){if(!this.form)throw new _(1052,!1);Object.hasOwn(t,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(lc(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(t){let r=this.form.get(t.path);if(!r)throw new _(-1055,!1);return t._setupWithForm(r,this.callSetDisabledState),r.updateValueAndValidity({emitEvent:!1}),this.directives.push(t),r}getControl(t){return this.form.get(t.path)}removeControl(t){F_(t.control||null,t,!1),_M(this.directives,t)}addFormGroup(t){this._setUpFormContainer(t)}removeFormGroup(t){this._cleanUpFormContainer(t)}getFormGroup(t){return this.form.get(t.path)}getFormArray(t){return this.form.get(t.path)}addFormArray(t){this._setUpFormContainer(t)}removeFormArray(t){this._cleanUpFormContainer(t)}updateModel(t,r){this.form.get(t.path).setValue(r)}onReset(){this.resetForm()}resetForm(t=void 0,r={}){this.form.reset(t,r),this._submittedReactive.set(!1)}onSubmit(t){return this.submitted=!0,sx(this.form,this.directives),this.ngSubmit.emit(t),this.form._events.next(new oc(this.control)),t?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(t=>{let r=t.control,i=this.form.get(t.path);r!==i&&(F_(r||null,t),EM(i)&&t._setupWithForm(i,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(t){let r=this.form.get(t.path);ax(r,t),r.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(t){let r=this.form?.get(t.path);r&&yM(r,t)&&r.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Fm(this.form,this),this._oldForm&&lc(this._oldForm,this)}static \u0275fac=function(r){return new(r||n)(Be(Qr,10),Be(B_,10),Be(ox,8))};static \u0275dir=W({type:n,features:[_t,Ye]})}return n})(),IM={provide:Gi,useExisting:pt(()=>pa)},pa=(()=>{class n extends SM{form=null;ngSubmit=new ee;get control(){return this.form}static \u0275fac=(()=>{let t;return function(i){return(t||(t=Dn(n)))(i||n)}})();static \u0275dir=W({type:n,selectors:[["","formGroup",""]],hostBindings:function(r,i){r&1&&Ee("submit",function(a){return i.onSubmit(a)})("reset",function(){return i.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Ae([IM]),_t]})}return n})();var Qm=Symbol("FIELD_TREE"),Lm=0;function kM(){return Lm}function or(n,e){return(...t)=>{try{return Lm=e,n(...t)}finally{Lm=0}}}function MM(n){return!n}function cx(n){return n}function nn(n){return Array.isArray(n)}function uc(n){return(typeof n=="object"||typeof n=="function")&&n!=null}var Jr=Symbol(),vc=Symbol(),ga=class{predicates;fns=[];constructor(e){this.predicates=e}push(e){this.fns.push(dx(this.predicates,e))}mergeIn(e){let t=this.predicates?e.fns.map(r=>dx(this.predicates,r)):e.fns;this.fns.push(...t)}hasRules(){return this.fns.length>0}},fc=class extends ga{get defaultValue(){return!1}compute(e){return this.fns.some(t=>{let r=t(e);return r&&r!==vc})}},qi=class n extends ga{ignore;static ignoreNull(e){return new n(e,t=>t===null)}constructor(e,t){super(e),this.ignore=t}get defaultValue(){return[]}compute(e){return this.fns.reduce((t,r)=>{let i=r(e);return i===void 0||i===vc?t:nn(i)?[...t,...this.ignore?i.filter(o=>!this.ignore(o)):i]:this.ignore&&this.ignore(i)?t:[...t,i]},[])}},Vm=class extends qi{constructor(e){super(e,void 0)}},jm=class extends ga{key;get defaultValue(){return this.key.reducer.getInitial()}constructor(e,t){super(e),this.key=t}compute(e){if(this.fns.length===0)return this.key.reducer.getInitial();let t=this.key.reducer.getInitial();for(let r=0;r<this.fns.length;r++){let i=this.fns[r](e);i!==vc&&(t=this.key.reducer.reduce(t,i))}return t}};function dx(n,e){return n.length===0?e:t=>{for(let r of n){let i=t.stateOf(r.path),o=D(i.structure.pathKeys).length-r.depth;for(let a=0;a<o;a++)i=i.structure.parent;if(!r.fn(i.context))return vc}return e(t)}}var Yi=class{predicates;hidden;disabledReasons;readonly;syncErrors;syncTreeErrors;asyncErrors;metadata=new Map;constructor(e){this.predicates=e,this.hidden=new fc(e),this.disabledReasons=new Vm(e),this.readonly=new fc(e),this.syncErrors=qi.ignoreNull(e),this.syncTreeErrors=qi.ignoreNull(e),this.asyncErrors=qi.ignoreNull(e)}hasAnyLogic(){return this.hidden.hasRules()||this.disabledReasons.hasRules()||this.readonly.hasRules()||this.syncErrors.hasRules()||this.syncTreeErrors.hasRules()||this.asyncErrors.hasRules()||this.metadata.size>0}hasMetadata(e){return this.metadata.has(e)}hasMetadataKeys(){return this.metadata.size>0}getMetadataKeys(){return this.metadata.keys()}getMetadata(e){return this.metadata.has(e)||this.metadata.set(e,new jm(this.predicates,e)),this.metadata.get(e)}mergeIn(e){this.hidden.mergeIn(e.hidden),this.disabledReasons.mergeIn(e.disabledReasons),this.readonly.mergeIn(e.readonly),this.syncErrors.mergeIn(e.syncErrors),this.syncTreeErrors.mergeIn(e.syncTreeErrors),this.asyncErrors.mergeIn(e.asyncErrors);for(let t of e.getMetadataKeys()){let r=e.metadata.get(t);this.getMetadata(t).mergeIn(r)}}},mc=class{depth;constructor(e){this.depth=e}build(){return new pc(this,[],0)}},Ki=class n extends mc{constructor(e){super(e)}current;all=[];addHiddenRule(e){this.getCurrent().addHiddenRule(e)}addDisabledReasonRule(e){this.getCurrent().addDisabledReasonRule(e)}addReadonlyRule(e){this.getCurrent().addReadonlyRule(e)}addSyncErrorRule(e){this.getCurrent().addSyncErrorRule(e)}addSyncTreeErrorRule(e){this.getCurrent().addSyncTreeErrorRule(e)}addAsyncErrorRule(e){this.getCurrent().addAsyncErrorRule(e)}addMetadataRule(e,t){this.getCurrent().addMetadataRule(e,t)}getChild(e){if(e===Jr){let t=this.getCurrent().children;t.size>(t.has(Jr)?1:0)&&(this.current=void 0)}return this.getCurrent().getChild(e)}hasLogic(e){return this===e?!0:this.all.some(({builder:t})=>t.hasLogic(e))}hasRules(){return this.all.length>0}anyChildHasLogic(){return this.all.some(({builder:e})=>e.anyChildHasLogic())}mergeIn(e,t){t?this.all.push({builder:e,predicate:{fn:or(t.fn,this.depth),path:t.path}}):this.all.push({builder:e}),this.current=void 0}getCurrent(){return this.current===void 0&&(this.current=new ba(this.depth),this.all.push({builder:this.current})),this.current}static newRoot(){return new n(0)}},ba=class extends mc{logic=new Yi([]);children=new Map;constructor(e){super(e)}addHiddenRule(e){this.logic.hidden.push(or(e,this.depth))}addDisabledReasonRule(e){this.logic.disabledReasons.push(or(e,this.depth))}addReadonlyRule(e){this.logic.readonly.push(or(e,this.depth))}addSyncErrorRule(e){this.logic.syncErrors.push(or(e,this.depth))}addSyncTreeErrorRule(e){this.logic.syncTreeErrors.push(or(e,this.depth))}addAsyncErrorRule(e){this.logic.asyncErrors.push(or(e,this.depth))}addMetadataRule(e,t){this.logic.getMetadata(e).push(or(t,this.depth))}getChild(e){return this.children.has(e)||this.children.set(e,new Ki(this.depth+1)),this.children.get(e)}hasLogic(e){return this===e}hasRules(){return this.logic.hasAnyLogic()||this.children.size>0}anyChildHasLogic(){for(let e of this.children.values())if(e.hasRules())return!0;return!1}},pc=class n{builder;predicates;depth;logic;constructor(e,t,r){this.builder=e,this.predicates=t,this.depth=r,this.logic=e?NM(e,t,r):new Yi([])}getChild(e){let t=this.builder?mx(this.builder,e):[];if(t.length===0)return new n(void 0,[],this.depth+1);if(t.length===1){let{builder:r,predicates:i}=t[0];return new n(r,[...this.predicates,...i.map(o=>Hm(o,this.depth))],this.depth+1)}else{let r=t.map(({builder:i,predicates:o})=>new n(i,[...this.predicates,...o.map(a=>Hm(a,this.depth))],this.depth+1));return new Bm(r)}}hasLogic(e){return this.builder?this.builder.hasLogic(e):!1}hasRules(){return this.builder?this.builder.hasRules():!1}anyChildHasLogic(){return this.builder?this.builder.anyChildHasLogic():!1}},Bm=class n{all;logic;constructor(e){this.all=e,this.logic=new Yi([]);for(let t of e)this.logic.mergeIn(t.logic)}getChild(e){return new n(this.all.flatMap(t=>t.getChild(e)))}hasLogic(e){return this.all.some(t=>t.hasLogic(e))}hasRules(){return this.all.some(e=>e.hasRules())}anyChildHasLogic(){return this.all.some(e=>e.anyChildHasLogic())}};function mx(n,e){if(n instanceof Ki)return n.all.flatMap(({builder:t,predicate:r})=>{let i=mx(t,e);return r?i.map(({builder:o,predicates:a})=>({builder:o,predicates:[...a,r]})):i});if(n instanceof ba)return[...e!==Jr&&n.children.has(Jr)?[{builder:n.getChild(Jr),predicates:[]}]:[],...n.children.has(e)?[{builder:n.getChild(e),predicates:[]}]:[]];throw new _(1909,!1)}function NM(n,e,t){let r=new Yi(e);if(n instanceof Ki){let i=n.all.map(({builder:o,predicate:a})=>new pc(o,a?[...e,Hm(a,t)]:e,t));for(let o of i)r.mergeIn(o.logic)}else if(n instanceof ba)r.mergeIn(n.logic);else throw new _(1909,!1);return r}function Hm(n,e){return q(C({},n),{depth:e})}var px=Symbol("PATH"),Tn=class n{keys;parent;keyInParent;root;children=new Map;fieldPathProxy=new Proxy(this,TM);logicBuilder;constructor(e,t,r,i){this.keys=e,this.parent=r,this.keyInParent=i,this.root=t??this,r||(this.logicBuilder=Ki.newRoot())}get builder(){return this.logicBuilder?this.logicBuilder:this.parent.builder.getChild(this.keyInParent)}getChild(e){return this.children.has(e)||this.children.set(e,new n([...this.keys,e],this.root,this,e)),this.children.get(e)}mergeIn(e,t){let r=e.compile();this.builder.mergeIn(r.builder,t)}static unwrapFieldPath(e){return e[px]}static newRoot(){return new n([],void 0,void 0,void 0)}},TM={get(n,e){return e===px?n:n.getChild(e).fieldPathProxy}},dc,ha=new Map,hc=class n{schemaFn;constructor(e){this.schemaFn=e}compile(){if(ha.has(this))return ha.get(this);let e=Tn.newRoot();ha.set(this,e);let t=dc;try{dc=e,this.schemaFn(e.fieldPathProxy)}finally{dc=t}return e}static create(e){return e instanceof n?e:new n(e)}static rootCompile(e){try{return ha.clear(),e===void 0?Tn.newRoot():e instanceof n?e.compile():new n(e).compile()}finally{ha.clear()}}};function AM(n){return n instanceof hc||typeof n=="function"}function Jm(n){if(dc!==Tn.unwrapFieldPath(n).root)throw new _(1908,!1)}function Zi(n,e,t){return Jm(n),Tn.unwrapFieldPath(n).builder.addMetadataRule(e,t),e}var ei={list(){return{reduce:(n,e)=>e===void 0?n:[...n,e],getInitial:()=>[]}},min(){return{reduce:(n,e)=>e===void 0||Number.isNaN(Number(e))?n:n===void 0||e<n?e:n,getInitial:()=>{}}},max(){return{reduce:(n,e)=>e===void 0||Number.isNaN(Number(e))?n:n===void 0||e>n?e:n,getInitial:()=>{}}},or(){return{reduce:(n,e)=>n||e,getInitial:()=>!1}},and(){return{reduce:(n,e)=>n&&e,getInitial:()=>!0}},override:RM};function RM(n){return{reduce:(e,t)=>t,getInitial:()=>n?.()}}var ep=Symbol("IS_ASYNC_VALIDATION_RESOURCE"),gc=class{reducer;create;brand;[ep];constructor(e,t){this.reducer=e,this.create=t}};function rn(n){return new gc(n??ei.override())}function tp(){return rn()}var np=rn(ei.or()),rp=tp();var ip=rn(ei.max()),hx=tp();var gx=rn(ei.max()),bx=rn(ei.min()),yx=rn(ei.list());function ct(n,e){if(n===e)return!0;if(!n||!e||n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(!Object.is(n[t],e[t]))return!1;return!0}function OM(n){return n.errors().length>0?"invalid":n.pending()?"unknown":"valid"}var zm=class{node;constructor(e){this.node=e}rawSyncTreeErrors=E(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncTreeErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawSyncTreeErrors()??[]],{equal:ct});syncErrors=E(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncErrors.compute(this.node.context),...this.syncTreeErrors(),...FM(this.node.submitState.submissionErrors())],{equal:ct});syncValid=E(()=>this.shouldSkipValidation()?!0:this.node.structure.reduceChildren(this.syncErrors().length===0,(e,t)=>t&&e.validationState.syncValid(),MM));syncTreeErrors=E(()=>this.rawSyncTreeErrors().filter(e=>e.fieldTree===this.node.fieldTree),{equal:ct});rawAsyncErrors=E(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.asyncErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawAsyncErrors()??[]],{equal:ct});asyncErrors=E(()=>this.shouldSkipValidation()?[]:this.rawAsyncErrors().filter(e=>e==="pending"||e.fieldTree===this.node.fieldTree),{equal:ct});parseErrors=E(()=>this.node.formFieldBindings().flatMap(e=>e.parseErrors()),{equal:ct});errors=E(()=>[...this.parseErrors(),...this.syncErrors(),...this.asyncErrors().filter(e=>e!=="pending")],{equal:ct});errorSummary=E(()=>{let e=this.node.structure.reduceChildren(this.errors(),(t,r)=>[...r,...t.errorSummary()]);return D(()=>e.sort(PM)),e},{equal:ct});pending=E(()=>this.node.structure.reduceChildren(this.asyncErrors().includes("pending"),(e,t)=>t||e.validationState.pending()));status=E(()=>{if(this.shouldSkipValidation())return"valid";let e=OM(this);return this.node.structure.reduceChildren(e,(t,r)=>r==="invalid"||t.validationState.status()==="invalid"?"invalid":r==="unknown"||t.validationState.status()==="unknown"?"unknown":"valid",t=>t==="invalid")});valid=E(()=>this.status()==="valid");invalid=E(()=>this.status()==="invalid");shouldSkipValidation=E(()=>this.node.hidden()||this.node.disabled()||this.node.readonly()||this.node.structure.isOrphaned())};function FM(n){return n===void 0?[]:nn(n)?n:[n]}function op(n,e){if(nn(n))for(let t of n)t.fieldTree??=e;else n&&(n.fieldTree??=e);return n}function ux(n){return n.formField?n.formField.element:n.fieldTree().formFieldBindings().reduce((e,t)=>!e||!t.element?e??t.element:e.compareDocumentPosition(t.element)&Node.DOCUMENT_POSITION_PRECEDING?t.element:e,void 0)}function PM(n,e){let t=ux(n),r=ux(e);return t===r?0:t===void 0||r===void 0?t===void 0?1:-1:t.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_PRECEDING?1:-1}var Um=rn(),$m=class{node;cache=new WeakMap;constructor(e){this.node=e,this.fieldTreeOf=this.fieldTreeOf.bind(this),this.stateOf=this.stateOf.bind(this)}resolve(e){if(!this.cache.has(e)){let t=E(()=>{let r=Tn.unwrapFieldPath(e),i=this.node,o=kM();for(;o>0||!i.structure.logic.hasLogic(r.root.builder);)if(o--,i=i.structure.parent,i===void 0)throw new _(1900,!1);for(let a of r.keys)if(i=i.structure.getChild(a),i===void 0)throw new _(1901,!1);return i.fieldTree});this.cache.set(e,t)}return this.cache.get(e)()}get fieldTree(){return this.node.fieldProxy}get state(){return this.node}get value(){return this.node.structure.value}get key(){return this.node.structure.keyInParent}get pathKeys(){return this.node.structure.pathKeys}index=E(()=>{let e=this.key();if(!nn(D(this.node.structure.parent.value)))throw new _(1906,!1);return Number(e)});fieldTreeOf(e){return this.resolve(e)}stateOf(e){return this.resolve(e)()}valueOf=e=>{let t=this.resolve(e)().value();if(ex(t))throw new _(1907,!1);return t}},Gm=class{node;metadata=new Map;constructor(e){this.node=e}runMetadataCreateLifecycle(){if(!this.node.logicNode.logic.hasMetadataKeys())return;let e=sm();e&&Ol(!1);try{D(()=>{for(let t of this.node.logicNode.logic.getMetadataKeys())t.create&&Nt(this.node.structure.injector,()=>{let r=this.node.logicNode.logic.getMetadata(t),i=t.create(this.node,E(()=>r.compute(this.node.context)));this.metadata.set(t,i)})})}finally{e&&Ol(!0)}}get(e){if(this.has(e)&&!this.metadata.has(e)){if(e.create)throw new _(1912,!1);let t=this.node.logicNode.logic.getMetadata(e);this.metadata.set(e,E(()=>t.compute(this.node.context)))}return this.metadata.get(e)}has(e){return this.node.logicNode.logic.hasMetadata(e)}},LM={get(n,e,t){if(e===Qm)return!0;let r=n(),i=r.structure.getChild(e);if(i!==void 0)return i.fieldTree;let o=D(r.value);if(nn(o)){if(e==="length")return r.value().length;if(e===Symbol.iterator)return()=>(r.value(),Array.prototype[Symbol.iterator].apply(r.fieldTree))}if(uc(o)&&e===Symbol.iterator)return function*(){for(let a in t)yield[a,t[a]]}},getOwnPropertyDescriptor(n,e){let t=D(n().value),r=Reflect.getOwnPropertyDescriptor(t,e);return r&&!r.configurable&&(r.configurable=!0),r},ownKeys(n){let e=D(n().value);return typeof e=="object"&&e!==null?Reflect.ownKeys(e):[]}};function VM(n,e){let t=E(()=>n()[e()]);return t[he]=n[he],t.set=r=>{Object.is(D(t),r)||n.update(i=>jM(i,r,e()))},t.update=r=>{t.set(r(D(t)))},t.asReadonly=()=>t,t}function jM(n,e,t){if(nn(n)){let r=[...n];return r[t]=e,r}else return q(C({},n),{[t]:e})}var Wi=Symbol(""),vx=E(()=>!1),bc=class{logic;node;createChildNode;identitySymbol=Symbol();_injector=void 0;_anyChildHasLogic;get injector(){return this._injector??=V.create({providers:[],parent:this.fieldManager.injector}),this._injector}constructor(e,t,r){this.logic=e,this.node=t,this.createChildNode=r}children(){this.ensureChildrenMap();let e=this.childrenMap();return e===void 0?[]:Array.from(e.byPropertyKey.values()).map(t=>D(t.reader))}materializedChildren(){let e=this.childrenMap();return e===void 0?[]:Array.from(e.byPropertyKey.values()).map(t=>t.node)}_areChildrenMaterialized(){return D(this.childrenMap)!==void 0}ensureChildrenMap(){this._areChildrenMaterialized()||D(()=>{this.childrenMap.update(e=>this.computeChildrenMap(this.value(),e,!0))})}getChild(e){this.ensureChildrenMap();let t=e.toString(),r=D(this.childrenMap)?.byPropertyKey.get(t)?.reader;return r||(r=this.createReader(t)),r()}reduceChildren(e,t,r){let i=this.childrenMap();if(!i)return e;let o=e;for(let a of i.byPropertyKey.values()){if(r?.(o))break;o=t(D(a.reader),o)}return o}destroy(){this._injector?.destroy()}createKeyOrOrphanSignals(e,t,r){if(e==="root")return{keyInParent:_x,isOrphaned:vx};let i=this.parent,o=r,a=E(()=>{if(i.structure.isOrphaned())return Wi;let c=i.structure.childrenMap();if(!c)return Wi;let d=c.byPropertyKey.get(o);if(d&&d.node===this.node)return o;if(t===void 0)return Wi;for(let[u,p]of c.byPropertyKey)if(p.node===this.node)return o=u;return Wi}),s=E(()=>a()===Wi);return{keyInParent:E(()=>{let c=a();if(c===Wi)throw t===void 0?new _(-1902,!1):new _(1904,!1);return c}),isOrphaned:s}}createChildrenMap(){return tr({source:this.value,computation:(e,t)=>this.computeChildrenMap(e,t?.value,!1)})}computeChildrenMap(e,t,r){if(!uc(e)||!r&&t===void 0&&!(this._anyChildHasLogic??=this.logic.anyChildHasLogic()))return;t??={byPropertyKey:new Map};let i,o=nn(e);t!==void 0&&(o?i=HM(t,e,this.identitySymbol):i=zM(t,e));for(let a of Object.keys(e)){let s,l=e[a];if(l===void 0){t.byPropertyKey.has(a)&&(i??=C({},t),i.byPropertyKey.delete(a));continue}o&&uc(l)&&!nn(l)&&(s=l[this.identitySymbol]??=Symbol(""));let c;s&&(t.byTrackingKey?.has(s)||(i??=C({},t),i.byTrackingKey??=new Map,i.byTrackingKey.set(s,this.createChildNode(a,s,o))),c=(i??t).byTrackingKey.get(s));let d=t.byPropertyKey.get(a);d===void 0?(i??=C({},t),i.byPropertyKey.set(a,{reader:this.createReader(a),node:c??this.createChildNode(a,s,o)})):c&&c!==d.node&&(i??=C({},t),d.node=c)}return i??t}createReader(e){return E(()=>this.childrenMap()?.byPropertyKey.get(e)?.node)}},Wm=class extends bc{fieldManager;value;get parent(){}get root(){return this.node}get pathKeys(){return BM}get keyInParent(){return _x}isOrphaned=vx;childrenMap;constructor(e,t,r,i,o){super(t,e,o),this.fieldManager=r,this.value=i,this.childrenMap=this.createChildrenMap()}},qm=class extends bc{logic;parent;root;pathKeys;keyInParent;value;childrenMap;isOrphaned;get fieldManager(){return this.root.structure.fieldManager}constructor(e,t,r,i,o,a){super(t,e,a),this.logic=t,this.parent=r,this.root=this.parent.structure.root;let s=this.createKeyOrOrphanSignals("child",i,o);this.isOrphaned=s.isOrphaned,this.keyInParent=s.keyInParent,this.pathKeys=E(()=>[...r.structure.pathKeys(),this.keyInParent()]),this.value=VM(this.parent.structure.value,this.keyInParent),this.childrenMap=this.createChildrenMap(),this.fieldManager.structures.add(this)}};var BM=E(()=>[]),_x=E(()=>{throw new _(1905,!1)});function HM(n,e,t){let r,i=new Set(n.byPropertyKey.keys()),o=n.byTrackingKey&&new Set(n.byTrackingKey.keys());for(let a=0;a<e.length;a++){let s=e[a];i.delete(a.toString()),o&&uc(s)&&Object.hasOwn(s,t)&&o.delete(s[t])}if(i.size>0){r??=C({},n);for(let a of i)r.byPropertyKey.delete(a)}if(o&&o.size>0){r??=C({},n);for(let a of o)r.byTrackingKey.delete(a)}return r}function zM(n,e){let t;for(let r of n.byPropertyKey.keys())Object.hasOwn(e,r)||(t??=C({},n),t.byPropertyKey.delete(r));return t}var Ym=class{node;selfSubmitting=O(!1);submissionErrors;constructor(e){this.node=e,this.submissionErrors=tr({source:this.node.structure.value,computation:()=>[]})}submitting=E(()=>this.selfSubmitting()||(this.node.structure.parent?.submitting()??!1))},ya=class{structure;validationState;metadataState;nodeState;submitState;fieldAdapter;controlValue;_context=void 0;get context(){return this._context??=new $m(this)}fieldProxy=new Proxy(()=>this,LM);pathNode;constructor(e){this.pathNode=e.pathNode,this.fieldAdapter=e.fieldAdapter,this.structure=this.fieldAdapter.createStructure(this,e),this.validationState=this.fieldAdapter.createValidationState(this,e),this.nodeState=this.fieldAdapter.createNodeState(this,e),this.metadataState=new Gm(this),this.submitState=new Ym(this),this.controlValue=this.controlValueSignal(),this.metadataState.runMetadataCreateLifecycle()}focusBoundControl(e){this.getBindingForFocus()?.focus(e)}getBindingForFocus(){let e=this.formFieldBindings().filter(t=>t.focus!==void 0).reduce(fx,void 0);return e||this.structure.children().map(t=>t.getBindingForFocus()).reduce(fx,void 0)}pendingSync=tr({source:()=>this.value(),computation:(e,t)=>{t?.value?.abort()}});get fieldTree(){return this.fieldProxy}get logicNode(){return this.structure.logic}get value(){return this.structure.value}get keyInParent(){return this.structure.keyInParent}get errors(){return this.validationState.errors}get parseErrors(){return this.validationState.parseErrors}get errorSummary(){return this.validationState.errorSummary}get pending(){return this.validationState.pending}get valid(){return this.validationState.valid}get invalid(){return this.validationState.invalid}get dirty(){return this.nodeState.dirty}get touched(){return this.nodeState.touched}get disabled(){return this.nodeState.disabled}get disabledReasons(){return this.nodeState.disabledReasons}get hidden(){return this.nodeState.hidden}get readonly(){return this.nodeState.readonly}get formFieldBindings(){return this.nodeState.formFieldBindings}get submitting(){return this.submitState.submitting}get name(){return this.nodeState.name}get max(){let e=this.metadata(hx)?.();return e?this.metadata(e):void 0}get maxLength(){return this.metadata(bx)}get min(){let e=this.metadata(rp)?.();return e?this.metadata(e):void 0}get minLength(){return this.metadata(gx)}get pattern(){return this.metadata(yx)??UM}get required(){return this.metadata(np)??$M}metadata(e){return this.metadataState.get(e)}getError(e){return this.errors().find(t=>t.kind===e)}hasMetadata(e){return this.metadataState.has(e)}markAsTouched(e){this.structure.isOrphaned()||D(()=>{this.markAsTouchedInternal(e)})}markAsTouchedInternal(e){if(this.structure.isOrphaned())return;let t=this.validationState.shouldSkipValidation();if(t||this.nodeState.markAsTouched(),this.flushSync(),e?.skipDescendants)return;let r=t?this.structure.materializedChildren():this.structure.children();for(let i of r)i.markAsTouchedInternal()}markAsDirty(){this.nodeState.markAsDirty()}markAsPristine(){this.nodeState.markAsPristine()}markAsUntouched(){this.nodeState.markAsUntouched()}reset(e){D(()=>this._reset(e))}_reset(e){this.pendingSync()?.abort(),e!==void 0&&this.value.set(e),this.controlValue.rawSet(this.value()),this.nodeState.markAsUntouched(),this.nodeState.markAsPristine();for(let t of this.formFieldBindings())t.reset();for(let t of this.structure.materializedChildren())t._reset()}reloadValidation(){D(()=>this._reloadValidation())}_reloadValidation(){let e=this.logicNode.logic.getMetadataKeys();for(let t of e)t[ep]&&this.metadata(t).reload?.();for(let t of this.structure.children())t._reloadValidation()}controlValueSignal(){let e=tr(this.value);e.rawSet=e.set,e.set=r=>{e.rawSet(r),this.markAsDirty(),this.debounceSync()};let t=e.update;return e.update=r=>{t(r),this.markAsDirty(),this.debounceSync()},e}sync(){this.value.set(this.controlValue())}flushSync(){let e=this.pendingSync();e&&!e.signal.aborted&&(e.abort(),this.sync())}async debounceSync(){let e=D(()=>(this.pendingSync()?.abort(),this.nodeState.debouncer()));if(e){let t=new AbortController,r=e(t.signal);if(r&&(this.pendingSync.set(t),await r,t.signal.aborted))return}this.structure.isOrphaned()||this.sync()}static newRoot(e,t,r,i){return i.newRoot(e,t,r,i)}createStructure(e){return e.kind==="root"?new Wm(this,e.logic,e.fieldManager,e.value,this.newChild.bind(this)):new qm(this,e.logic,e.parent,e.identityInParent,e.initialKeyInParent,this.newChild.bind(this))}newChild(e,t,r){let i,o;return r?(i=this.pathNode.getChild(Jr),o=this.structure.logic.getChild(Jr)):(i=this.pathNode.getChild(e),o=this.structure.logic.getChild(e)),this.fieldAdapter.newChild({kind:"child",parent:this,pathNode:i,logic:o,initialKeyInParent:e,identityInParent:t,fieldAdapter:this.fieldAdapter})}},UM=E(()=>[]),$M=E(()=>!1);function fx(n,e){return n?e&&n.element.compareDocumentPosition(e.element)&Node.DOCUMENT_POSITION_PRECEDING?e:n:e}var Km=class{node;selfTouched=O(!1);selfDirty=O(!1);markAsTouched(){this.selfTouched.set(!0)}markAsDirty(){this.selfDirty.set(!0)}markAsPristine(){this.selfDirty.set(!1)}markAsUntouched(){this.selfTouched.set(!1)}formFieldBindings=O([]);constructor(e){this.node=e}dirty=E(()=>{let e=this.selfDirty()&&!this.isNonInteractive();return this.node.structure.reduceChildren(e,(t,r)=>r||t.nodeState.dirty(),cx)});touched=E(()=>{let e=this.selfTouched()&&!this.isNonInteractive();return this.node.structure.reduceChildren(e,(t,r)=>r||t.nodeState.touched(),cx)});disabledReasons=E(()=>[...this.node.structure.parent?.nodeState.disabledReasons()??[],...this.node.logicNode.logic.disabledReasons.compute(this.node.context)],{equal:ct});disabled=E(()=>!!this.disabledReasons().length);readonly=E(()=>(this.node.structure.parent?.nodeState.readonly()||this.node.logicNode.logic.readonly.compute(this.node.context))??!1);hidden=E(()=>(this.node.structure.parent?.nodeState.hidden()||this.node.logicNode.logic.hidden.compute(this.node.context))??!1);name=E(()=>{let e=this.node.structure.parent;return e?`${e.name()}.${this.node.structure.keyInParent()}`:this.node.structure.fieldManager.rootName});debouncer=E(()=>{if(this.node.logicNode.logic.hasMetadata(Um)){let t=this.node.logicNode.logic.getMetadata(Um).compute(this.node.context);if(t)return r=>t(this.node.context,r)}return this.node.structure.parent?.nodeState.debouncer?.()});isNonInteractive=E(()=>this.hidden()||this.disabled()||this.readonly())},Zm=class{newRoot(e,t,r,i){return new ya({kind:"root",fieldManager:e,value:t,pathNode:r,logic:r.builder.build(),fieldAdapter:i})}newChild(e){return new ya(e)}createNodeState(e){return new Km(e)}createValidationState(e){return new zm(e)}createStructure(e,t){return e.createStructure(t)}},Xm=class{injector;rootName;submitOptions;constructor(e,t,r){this.injector=e,this.rootName=t??`${this.injector.get(qt)}.form${GM++}`,this.submitOptions=r}structures=new Set;createFieldManagementEffect(e){Fe(()=>{let t=new Set;this.markStructuresLive(e,t);for(let r of this.structures)t.has(r)||(this.structures.delete(r),D(()=>r.destroy()))},{injector:this.injector})}markStructuresLive(e,t){t.add(e);for(let r of e.materializedChildren())this.markStructuresLive(r.structure,t)}},GM=0,xx=new g("");function WM(n){let e=n[0],t,r;return AM(n[1])?(t=n[1],r=n[2]):r=n[1]&&n[2]?C(C({},n[1]),n[2]):n[1]??n[2],[e,t,r]}function ap(...n){let[e,t,r]=WM(n),i=r?.injector??m(V),o=Nt(i,()=>hc.rootCompile(t)),a=new Xm(i,r?.name,r?.submission),s=r?.adapter??new Zm,l=ya.newRoot(a,e,o,s);a.createFieldManagementEffect(l.structure);let{experimentalWebMcpTool:c}=r??{};if(c){let d=Nt(i,()=>m(xx,{optional:!0}));d&&Nt(i,()=>d(l.fieldTree,{name:c.name,description:c.description,annotations:c.annotations}))}return l.fieldTree}async function Cx(n,e){let t=D(n);if(D(t.submitState.submitting))return!1;let r=e===void 0?t.structure.root.fieldProxy:n,i={root:t.structure.root.fieldProxy,submitted:n};e=typeof e=="function"?{action:e}:e??t.structure.fieldManager.submitOptions;let o=e?.action;if(!o)throw new _(1915,!1);t.markAsTouched();let a=e?.onInvalid,s=qM(t,e?.ignoreValidators);try{if(s){t.submitState.selfSubmitting.set(!0);let l=await D(()=>o?.(r,i));return l&&YM(t,l),!l||nn(l)&&l.length===0}else D(()=>a?.(r,i));return!1}finally{t.submitState.selfSubmitting.set(!1)}}function qM(n,e){switch(e){case"all":return!0;case"none":return D(n.valid);default:return!D(n.invalid)}}function YM(n,e){nn(e)||(e=[e]);let t=new Map;for(let r of e){let i=op(r,n.fieldTree),o=i.fieldTree(),a=t.get(o);a||(a=[],t.set(o,a)),a.push(i)}for(let[r,i]of t)r.submitState.submissionErrors.set(i)}var yc=class{kind="compat";control;fieldTree;context;message;constructor({context:e,kind:t,control:r}){this.context=e,this.kind=t,this.control=r}};function wx(n){if(n.length===0)return null;let e={};for(let t of n)e[t.kind]=t instanceof yc?t.context:t;return e}function Dx(n,e){return n===null?[]:Object.entries(n).map(([t,r])=>new yc({context:r,kind:t,control:e}))}function _a(n){return typeof n=="function"&&n[Qm]===!0}var KM=new g("");function _c(n,e){return n instanceof Function?n(e):n}function ZM(n){return typeof n=="number"?!Number.isFinite(n):n===""||n===!1||n==null}function Ex(n){return n===void 0?[]:Array.isArray(n)?n:[n]}function kx(n,e){Jm(n),Tn.unwrapFieldPath(n).builder.addSyncErrorRule(r=>op(e(r),r.fieldTree))}function XM(n){return new sp(n)}function QM(n,e){return new lp(n,e)}var va=class{__brand=void 0;kind="";fieldTree;message;constructor(e){e&&Object.assign(this,e)}},sp=class extends va{kind="required"},lp=class extends va{min;kind="min";constructor(e,t){super(t),this.min=e}};var xc=class extends va{kind="parse"};function up(n,e,t){let r=rn();Zi(n,r,i=>{if(!(t?.when&&!t.when(i)))return typeof e=="function"?e(i):e}),Zi(n,ip,({state:i})=>i.metadata(r)()),Zi(n,rp,()=>ip),kx(n,i=>{let o=i.value();if(o===null||!Number.isFinite(o))return;let a=i.state.metadata(r)();if(!(a===void 0||Number.isNaN(a))&&o<a)return t?.error?_c(t.error,i):QM(a,{message:_c(t?.message,i)})})}function fp(n,e){let t=Zi(n,rn(),r=>e?.when?e.when(r):!0);Zi(n,np,({state:r})=>r.metadata(t)()),kx(n,r=>{if(r.state.metadata(t)()&&ZM(r.value()))return e?.error?_c(e.error,r):XM({message:_c(e?.message,r)})})}function JM(n,e,t){let r=tr({source:n,computation:()=>[],equal:ct}),i=a=>{let s=t(a);r.set(Ex(s.error)),s.value!==void 0&&e(s.value),r.set(Ex(s.error))},o=()=>{r.set([])};return{errors:r.asReadonly(),setRawValue:i,reset:o}}var cp=class{field;constructor(e){this.field=e}control=this;get value(){return this.field().controlValue()}get valid(){return this.field().valid()}get invalid(){return this.field().invalid()}get pending(){return this.field().pending()}get disabled(){return this.field().disabled()}get enabled(){return!this.field().disabled()}get errors(){return wx(this.field().errors())}get pristine(){return!this.field().dirty()}get dirty(){return this.field().dirty()}get touched(){return this.field().touched()}get untouched(){return!this.field().touched()}get status(){if(this.field().disabled())return"DISABLED";if(this.field().valid())return"VALID";if(this.field().invalid())return"INVALID";if(this.field().pending())return"PENDING";throw new _(1910,!1)}valueAccessor=null;hasValidator(e){return e===tn.required?this.field().required():!1}updateValueAndValidity(){}},dp={disabled:"disabled",disabledReasons:"disabledReasons",dirty:"dirty",errors:"errors",hidden:"hidden",invalid:"invalid",max:"max",maxLength:"maxLength",min:"min",minLength:"minLength",name:"name",pattern:"pattern",pending:"pending",readonly:"readonly",required:"required",touched:"touched"},eN=(()=>{let n={};for(let e of Object.keys(dp))n[dp[e]]=e;return n})();function mp(n,e){let t=eN[e];return n[t]?.()}var pp=Object.values(dp);function Cc(){return{}}function ar(n,e,t){return Object.is(n[e],t)?!1:(n[e]=t,!0)}function tN(n,e,t){let r;if(Mx(n)&&t.isBadInput(n))return{error:new xc};switch(n.type){case"checkbox":return{value:n.checked};case"number":case"range":case"datetime-local":if(r=D(e),typeof r=="number"||r===null)return{value:n.value===""?null:n.valueAsNumber};break;case"date":case"month":case"time":case"week":if(r=D(e),r===null||r instanceof Date)return{value:n.valueAsDate};if(typeof r=="number")return{value:n.valueAsNumber};break}if(n.tagName==="INPUT"&&n.type==="text"&&(r??=D(e),typeof r=="number"||r===null)){if(n.value==="")return{value:null};let i=Number(n.value);return Number.isNaN(i)?{error:new xc}:{value:i}}return{value:n.value}}function Sx(n,e){switch(n.type){case"checkbox":n.checked=e;return;case"radio":n.checked=e===n.value;return;case"number":case"range":case"datetime-local":if(typeof e=="number"){Ix(n,e);return}else if(e===null){n.value="";return}break;case"date":case"month":case"time":case"week":if(e===null||e instanceof Date){n.valueAsDate=e;return}else if(typeof e=="number"){Ix(n,e);return}}if(n.tagName==="INPUT"&&n.type==="text"){if(typeof e=="number"){n.value=isNaN(e)?"":String(e);return}if(e===null){n.value="";return}}n.value=e}function Ix(n,e){Number.isFinite(e)?n.valueAsNumber=e:n.value=""}function Mx(n){return n.tagName==="INPUT"}function nN(n){return n.type==="date"||n.type==="datetime-local"||n.type==="month"||n.type==="time"||n.type==="week"}function rN(n,e){let t=n.getUTCFullYear(),r=String(n.getUTCMonth()+1).padStart(2,"0");if(e==="month")return`${t}-${r}`;let i=String(n.getUTCDate()).padStart(2,"0");return`${t}-${r}-${i}`}function hp(n,e,t){return e instanceof Date&&(n==="min"||n==="max")&&(t==="date"||t==="month")?rN(e,t):e}function iN(n,e){n.listenToCustomControlModel(r=>e.state().controlValue.set(r)),n.listenToCustomControlOutput("touch",()=>e.state().markAsTouched()),e.registerAsBinding(n.customControl);let t=Cc();return()=>{let r=e.state(),i=r.controlValue();ar(t,"controlValue",i)&&n.setCustomControlModelInput(i);for(let o of pp){let a;if(o==="errors"?a=e.errors():a=mp(r,o),ar(t,o,a)&&(n.setInputOnDirectives(o,a),e.elementAcceptsNativeProperty(o)&&!n.customControlHasInput(o))){let s=hp(o,a,e.nativeFormElement.type);fa(e.renderer,e.nativeFormElement,o,s)}}}}function oN(n){return typeof n=="object"&&n!==null}function aN(n,e){let t=Cc();e.controlValueAccessor.registerOnChange(i=>{t.controlValue=i,e.state().controlValue.set(i)}),e.controlValueAccessor.registerOnTouched(()=>e.state().markAsTouched());let r=e.injector.get(Qr,null,{optional:!0,self:!0});if(r){let i;for(let l of r)oN(l)&&l.registerOnValidatorChange&&(i??=O(0),l.registerOnValidatorChange(()=>{i.update(c=>c+1)}));let o=r.map(l=>typeof l=="function"?l:l.validate.bind(l)),a=tn.compose(o),s=E(()=>{i?.();let l=a?a(e.interopNgControl.control):null;return Dx(l,e.interopNgControl.control)});e.parseErrorsSource.set(s)}return e.registerAsBinding({reset:()=>{let i=e.state().value();t.controlValue=i,D(()=>e.controlValueAccessor.writeValue(i))}}),()=>{let i=e.state(),o=i.controlValue();ar(t,"controlValue",o)&&D(()=>e.controlValueAccessor.writeValue(o));for(let a of pp){let s=mp(i,a);if(ar(t,a,s)){let l=n.setInputOnDirectives(a,s,a==="name"?sN:void 0);if(a==="disabled"&&e.controlValueAccessor.setDisabledState)D(()=>e.controlValueAccessor.setDisabledState(s));else if(!l&&e.elementAcceptsNativeProperty(a)){let c=hp(a,s,e.nativeFormElement.type);fa(e.renderer,e.nativeFormElement,a,c)}}}}}function sN(n){return n==null}function lN(n,e,t){if(typeof MutationObserver!="function")return;let r=new MutationObserver(i=>{i.some(o=>cN(o))&&e()});r.observe(n,{attributes:!0,attributeFilter:["value"],characterData:!0,childList:!0,subtree:!0}),t.onDestroy(()=>r.disconnect())}function cN(n){if(n.type==="childList"){for(let e of n.addedNodes)if(!(e instanceof Comment))return!0;for(let e of n.removedNodes)if(!(e instanceof Comment))return!0;return!1}if(n.type==="characterData"){if(n.target instanceof Comment)return!1;let e=n.target.parentElement?.closest("option");return e instanceof HTMLOptionElement&&!e.hasAttribute("value")}return n.type==="attributes"&&n.target instanceof HTMLOptionElement}function dN(n,e,t,r){let i=!1,o=e.nativeFormElement,a=JM(()=>e.state().value(),u=>e.state().controlValue.set(u),u=>tN(o,e.state().value,r));t.set(a.errors),e.onReset=()=>{a.reset();let u=e.state().value();d.controlValue=u,Sx(o,u)};let s=n.nativeElement,l=()=>a.setRawValue(void 0);s.addEventListener("input",l);let c=()=>e.state().markAsTouched();s.addEventListener("blur",c),e.destroyRef.onDestroy(()=>{s.removeEventListener("input",l),s.removeEventListener("blur",c)}),Mx(o)&&nN(o)&&r.watchValidity(e.destroyRef,o,()=>a.setRawValue(void 0)),e.registerAsBinding(),o.tagName==="SELECT"&&lN(o,()=>{i&&(o.value=e.state().controlValue())},e.destroyRef);let d=Cc();return()=>{let u=e.state();for(let y of pp){let w=mp(u,y);if(ar(d,y,w)&&(n.setInputOnDirectives(y,w),e.elementAcceptsNativeProperty(y))){let A=hp(y,w,o.type);fa(e.renderer,o,y,A)}}let p=u.controlValue(),f=ar(d,"controlValue",p),h=o.type==="radio"&&ar(d,"radioValue",o.value);(f||h)&&Sx(o,p),i=!0}}var Nx=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:t=>uN.\u0275fac(t),providedIn:"root"})}return n})(),uN=(()=>{class n extends Nx{document=m($);cspNonce=m(xn,{optional:!0});injectedStyles=new WeakMap;watchValidity(t,r,i){let o=r.getRootNode();this.injectedStyles.has(o)||this.injectedStyles.set(o,this.createAnimationStyle(o));let a=s=>{let l=s;(l.animationName==="ng-valid"||l.animationName==="ng-invalid")&&i()};r.addEventListener("animationstart",a),t.onDestroy(()=>{r.removeEventListener("animationstart",a)})}isBadInput(t){return t.validity?.badInput??!1}createAnimationStyle(t){let r=this.document.createElement("style");return this.cspNonce&&(r.nonce=this.cspNonce),r.textContent=`
      @keyframes ng-valid {}
      @keyframes ng-invalid {}
      input:valid, textarea:valid {
        animation: ng-valid 0.001s;
      }
      input:invalid, textarea:invalid {
        animation: ng-invalid 0.001s;
      }
    `,t.nodeType===9?t.head?.appendChild(r):t.appendChild(r),r}ngOnDestroy(){this.injectedStyles.get(this.document)?.remove()}static \u0275fac=(()=>{let t;return function(i){return(t||(t=Dn(n)))(i||n)}})();static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})(),fN=Symbol(),sr=new g(""),Tx=(()=>{class n{field=en.required({alias:"formField"});state=E(()=>this.field()());renderer=m(De);destroyRef=m(Ce);injector=m(V);element=m(F).nativeElement;elementIsNativeFormElement=Om(this.element);elementAcceptsTextualValues=rx(this.element);_elementAcceptsMinMax;nativeFormElement=this.elementIsNativeFormElement?this.element:void 0;focuser=t=>this.element.focus(t);controlValueAccessors=m(ua,{optional:!0,self:!0});config=m(KM,{optional:!0});validityMonitor=m(Nx);parseErrorsSource=O(void 0);_interopNgControl;get interopNgControl(){return this._interopNgControl??=new cp(this.state)}parseErrors=E(()=>this.parseErrorsSource()?.().map(t=>q(C({},t),{fieldTree:D(this.state).fieldTree,formField:this}))??[],{equal:ct});errors=E(()=>this.state().errors().filter(t=>!t.formField||t.formField===this),{equal:ct});isFieldBinding=!1;resetter=()=>{};parseErrorsResetCallback;setParseErrors(t){this.parseErrorsSource.set(t)}set onReset(t){this.parseErrorsResetCallback=t}get onReset(){return this.parseErrorsResetCallback}get controlValueAccessor(){return!this.controlValueAccessors||this.controlValueAccessors.length===0?this.interopNgControl?.valueAccessor??void 0:Pm(this.interopNgControl,this.controlValueAccessors)??void 0}installClassBindingEffect(){let t=Object.entries(this.config?.classes??{}).map(([i,o])=>[i,E(()=>o(this))]);if(t.length===0)return;let r=Cc();ji({write:()=>{if(!this.state().structure.isOrphaned())for(let[i,o]of t){let a=o();ar(r,i,a)&&(a?this.renderer.addClass(this.element,i):this.renderer.removeClass(this.element,i))}}},{injector:this.injector})}focus(t){this.focuser(t)}reset(){this.resetter(),this.parseErrorsResetCallback?.(this.state().value())}registerAsBinding(t){if(this.isFieldBinding)throw new _(1913,!1);this.isFieldBinding=!0,this.installClassBindingEffect(),t?.focus&&(this.focuser=r=>t.focus(r)),t?.reset&&(this.resetter=()=>t.reset()),Fe(r=>{let i=this.state();i.nodeState.formFieldBindings.update(o=>[...o,this]),r(()=>{let o=i.nodeState.formFieldBindings().filter(a=>a!==this);i.nodeState.formFieldBindings.set(o),o.length===0&&!i.structure.isOrphaned()&&i.flushSync()})},{injector:this.injector})}[fN];\u0275ngControlCreate(t){if(!t.hasPassThrough)if(this.controlValueAccessor)this.\u0275ngControlUpdate=aN(t,this);else if(t.customControl)this.\u0275ngControlUpdate=iN(t,this);else if(this.elementIsNativeFormElement)this.\u0275ngControlUpdate=dN(t,this,this.parseErrorsSource,this.validityMonitor);else throw new _(1914,!1)}\u0275ngControlUpdate;elementAcceptsNativeProperty(t){if(!this.elementIsNativeFormElement)return!1;switch(t){case"min":case"max":return this._elementAcceptsMinMax??=nx(this.element);case"minLength":case"maxLength":return this.elementAcceptsTextualValues;case"disabled":case"required":case"readonly":case"name":return!0;default:return!1}}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["","formField",""]],inputs:{field:[1,"formField","field"]},exportAs:["formField"],features:[Ae([{provide:sr,useExisting:n},{provide:ir,useFactory:()=>m(n).interopNgControl},{provide:ix,useFactory:()=>m(sr,{self:!0})}]),Nl("formField")]})}return n})(),Ax=(()=>{class n{fieldTree=en.required({alias:"formRoot"});onSubmit(t){t.preventDefault(),D(()=>{let r=this.fieldTree();r().structure.fieldManager.submitOptions&&Cx(r)})}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["form","formRoot",""]],hostAttrs:["novalidate",""],hostBindings:function(r,i){r&1&&Ee("submit",function(a){return i.onSubmit(a)})},inputs:{fieldTree:[1,"formRoot","fieldTree"]}})}return n})();function xa(n){return n.buttons===0||n.detail===0}function Ca(n){let e=n.touches&&n.touches[0]||n.changedTouches&&n.changedTouches[0];return!!e&&e.identifier===-1&&(e.radiusX==null||e.radiusX===1)&&(e.radiusY==null||e.radiusY===1)}var gp;function Rx(){if(gp==null){let n=typeof document<"u"?document.head:null;gp=!!(n&&(n.createShadowRoot||n.attachShadow))}return gp}function bp(n){if(Rx()){let e=n.getRootNode?n.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&e instanceof ShadowRoot)return e}return null}function We(n){if(n.composedPath)try{return n.composedPath()[0]}catch{}return n.target}var yp;try{yp=typeof Intl<"u"&&Intl.v8BreakIterator}catch{yp=!1}var Se=(()=>{class n{_platformId=m(Vr);isBrowser=this._platformId?c_(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||yp)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var wa;function Ox(){if(wa==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>wa=!0}))}finally{wa=wa||!1}return wa}function Xi(n){return Ox()?n:!!n.capture}function dt(n){return n instanceof F?n.nativeElement:n}var Fx=new g("cdk-input-modality-detector-options"),Px={ignoreKeys:[18,17,224,91,16]},Lx=650,vp={passive:!0,capture:!0},Vx=(()=>{class n{_platform=m(Se);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new br(null);_options;_lastTouchMs=0;_onKeydown=t=>{this._options?.ignoreKeys?.some(r=>r===t.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=We(t))};_onMousedown=t=>{Date.now()-this._lastTouchMs<Lx||(this._modality.next(xa(t)?"keyboard":"mouse"),this._mostRecentTarget=We(t))};_onTouchstart=t=>{if(Ca(t)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=We(t)};constructor(){let t=m(N),r=m($),i=m(Fx,{optional:!0});if(this._options=C(C({},Px),i),this.modalityDetected=this._modality.pipe(vd(1)),this.modalityChanged=this.modalityDetected.pipe(ms()),this._platform.isBrowser){let o=m(Re).createRenderer(null,null);this._listenerCleanups=t.runOutsideAngular(()=>[o.listen(r,"keydown",this._onKeydown,vp),o.listen(r,"mousedown",this._onMousedown,vp),o.listen(r,"touchstart",this._onTouchstart,vp)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(t=>t())}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})(),Da=(function(n){return n[n.IMMEDIATE=0]="IMMEDIATE",n[n.EVENTUAL=1]="EVENTUAL",n})(Da||{}),jx=new g("cdk-focus-monitor-default-options"),wc=Xi({passive:!0,capture:!0}),_p=(()=>{class n{_ngZone=m(N);_platform=m(Se);_inputModalityDetector=m(Vx);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=m($);_stopInputModalityDetector=new k;constructor(){let t=m(jx,{optional:!0});this._detectionMode=t?.detectionMode||Da.IMMEDIATE}_rootNodeFocusAndBlurListener=t=>{let r=We(t);for(let i=r;i;i=i.parentElement)t.type==="focus"?this._onFocus(t,i):this._onBlur(t,i)};monitor(t,r=!1){let i=dt(t);if(!this._platform.isBrowser||i.nodeType!==1)return _r();let o=bp(i)||this._document,a=this._elementInfo.get(i);if(a)return r&&(a.checkChildren=!0),a.subject;let s={checkChildren:r,subject:new k,rootNode:o};return this._elementInfo.set(i,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(t){let r=dt(t),i=this._elementInfo.get(r);i&&(i.subject.complete(),this._setClasses(r),this._elementInfo.delete(r),this._removeGlobalListeners(i))}focusVia(t,r,i){let o=dt(t),a=this._document.activeElement;o===a?this._getClosestElementsInfo(o).forEach(([s,l])=>this._originChanged(s,r,l)):(this._setOrigin(r),typeof o.focus=="function"&&o.focus(i))}ngOnDestroy(){this._elementInfo.forEach((t,r)=>this.stopMonitoring(r))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(t){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(t)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:t&&this._isLastInteractionFromInputLabel(t)?"mouse":"program"}_shouldBeAttributedToTouch(t){return this._detectionMode===Da.EVENTUAL||!!t?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(t,r){t.classList.toggle("cdk-focused",!!r),t.classList.toggle("cdk-touch-focused",r==="touch"),t.classList.toggle("cdk-keyboard-focused",r==="keyboard"),t.classList.toggle("cdk-mouse-focused",r==="mouse"),t.classList.toggle("cdk-program-focused",r==="program")}_setOrigin(t,r=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=t,this._originFromTouchInteraction=t==="touch"&&r,this._detectionMode===Da.IMMEDIATE){clearTimeout(this._originTimeoutId);let i=this._originFromTouchInteraction?Lx:1;this._originTimeoutId=setTimeout(()=>this._origin=null,i)}})}_onFocus(t,r){let i=this._elementInfo.get(r),o=We(t);!i||!i.checkChildren&&r!==o||this._originChanged(r,this._getFocusOrigin(o),i)}_onBlur(t,r){let i=this._elementInfo.get(r);!i||i.checkChildren&&t.relatedTarget instanceof Node&&r.contains(t.relatedTarget)||(this._setClasses(r),this._emitOrigin(i,null))}_emitOrigin(t,r){t.subject.observers.length&&this._ngZone.run(()=>t.subject.next(r))}_registerGlobalListeners(t){if(!this._platform.isBrowser)return;let r=t.rootNode,i=this._rootNodeFocusListenerCount.get(r)||0;i||this._ngZone.runOutsideAngular(()=>{r.addEventListener("focus",this._rootNodeFocusAndBlurListener,wc),r.addEventListener("blur",this._rootNodeFocusAndBlurListener,wc)}),this._rootNodeFocusListenerCount.set(r,i+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Xe(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(t){let r=t.rootNode;if(this._rootNodeFocusListenerCount.has(r)){let i=this._rootNodeFocusListenerCount.get(r);i>1?this._rootNodeFocusListenerCount.set(r,i-1):(r.removeEventListener("focus",this._rootNodeFocusAndBlurListener,wc),r.removeEventListener("blur",this._rootNodeFocusAndBlurListener,wc),this._rootNodeFocusListenerCount.delete(r))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(t,r,i){this._setClasses(t,r),this._emitOrigin(i,r),this._lastFocusOrigin=r}_getClosestElementsInfo(t){let r=[];return this._elementInfo.forEach((i,o)=>{(o===t||i.checkChildren&&o.contains(t))&&r.push([o,i])}),r}_isLastInteractionFromInputLabel(t){let{_mostRecentTarget:r,mostRecentModality:i}=this._inputModalityDetector;if(i!=="mouse"||!r||r===t||t.nodeName!=="INPUT"&&t.nodeName!=="TEXTAREA"||t.disabled)return!1;let o=t.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(r))return!0}return!1}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var Dc=new WeakMap,Je=(()=>{class n{_appRef;_injector=m(V);_environmentInjector=m(Oe);load(t){let r=this._appRef=this._appRef||this._injector.get(Lt),i=Dc.get(r);i||(i={loaders:new Set,refs:[]},Dc.set(r,i),r.onDestroy(()=>{Dc.get(r)?.refs.forEach(o=>o.destroy()),Dc.delete(r)})),i.loaders.has(t)||(i.loaders.add(t),i.refs.push(Ll(t,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var xp=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(r,i){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return n})();function Cp(n){return Array.isArray(n)?n:[n]}var Bx=new Set,ti,wp=(()=>{class n{_platform=m(Se);_nonce=m(xn,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):pN}matchMedia(t){return(this._platform.WEBKIT||this._platform.BLINK)&&mN(t,this._nonce),this._matchMedia(t)}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();function mN(n,e){if(!Bx.has(n))try{ti||(ti=document.createElement("style"),e&&ti.setAttribute("nonce",e),ti.setAttribute("type","text/css"),document.head.appendChild(ti)),ti.sheet&&(ti.sheet.insertRule(`@media ${n.replace(/[{}]/g,"")} {body{ }}`,0),Bx.add(n))}catch(t){console.error(t)}}function pN(n){return{matches:n==="all"||n==="",media:n,addListener:()=>{},removeListener:()=>{}}}function Ea(n,e=0){return Hx(n)?Number(n):arguments.length===2?e:0}function Hx(n){return!isNaN(parseFloat(n))&&!isNaN(Number(n))}var Ec;function hN(){if(Ec===void 0&&(Ec=null,typeof window<"u")){let n=window;if(n.trustedTypes!==void 0)try{Ec=n.trustedTypes.createPolicy("angular#components",{createHTML:e=>e})}catch(e){console.error(e)}}return Ec}function gN(n){return hN()?.createHTML(n)||n}function zx(n,e,t){let r=t.sanitize(ye.HTML,e);n.innerHTML=gN(r||"")}var bN=200,Sc=class{_letterKeyStream=new k;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new k;selectedItem=this._selectedItem;constructor(e,t){let r=typeof t?.debounceInterval=="number"?t.debounceInterval:bN;t?.skipPredicate&&(this._skipPredicateFn=t.skipPredicate),this.setItems(e),this._setupKeyHandler(r)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(e){this._selectedItemIndex=e}setItems(e){this._items=e}handleKey(e){let t=e.keyCode;e.key&&e.key.length===1?this._letterKeyStream.next(e.key.toLocaleUpperCase()):(t>=65&&t<=90||t>=48&&t<=57)&&this._letterKeyStream.next(String.fromCharCode(t))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(e){this._letterKeyStream.pipe(xd(t=>this._pressedLetters.push(t)),md(e),ze(()=>this._pressedLetters.length>0),xe(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(t=>{for(let r=1;r<this._items.length+1;r++){let i=(this._selectedItemIndex+r)%this._items.length,o=this._items[i];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(t)===0){this._selectedItem.next(o);break}}this._pressedLetters=[]})}};function on(n,...e){return e.length?e.some(t=>n[t]):n.altKey||n.shiftKey||n.ctrlKey||n.metaKey}var Ic=class{_items;_activeItemIndex=O(-1);_activeItem=O(null);_wrap=!1;_typeaheadSubscription=ne.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=e=>e.disabled;constructor(e,t){this._items=e,e instanceof Hr?this._itemChangesSubscription=e.changes.subscribe(r=>this._itemsChanged(r.toArray())):je(e)&&(this._effectRef=Fe(()=>this._itemsChanged(e()),{injector:t}))}tabOut=new k;change=new k;skipPredicate(e){return this._skipPredicateFn=e,this}withWrap(e=!0){return this._wrap=e,this}withVerticalOrientation(e=!0){return this._vertical=e,this}withHorizontalOrientation(e){return this._horizontal=e,this}withAllowedModifierKeys(e){return this._allowedModifierKeys=e,this}withTypeAhead(e=200){this._typeaheadSubscription.unsubscribe();let t=this._getItemsArray();return this._typeahead=new Sc(t,{debounceInterval:typeof e=="number"?e:void 0,skipPredicate:r=>this._skipPredicateFn(r)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(r=>{this.setActiveItem(r)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(e=!0){return this._homeAndEnd=e,this}withPageUpDown(e=!0,t=10){return this._pageUpAndDown={enabled:e,delta:t},this}setActiveItem(e){let t=this._activeItem();this.updateActiveItem(e),this._activeItem()!==t&&this.change.next(this._activeItemIndex())}onKeydown(e){let t=e.keyCode,i=["altKey","ctrlKey","metaKey","shiftKey"].every(o=>!e[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(t){case 9:this.tabOut.next();return;case 40:if(this._vertical&&i){this.setNextItemActive();break}else return;case 38:if(this._vertical&&i){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&i){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&i){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&i){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&i){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&i){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&i){let o=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(o<a?o:a-1,-1);break}else return;default:(i||on(e,"shiftKey"))&&this._typeahead?.handleKey(e);return}this._typeahead?.reset(),e.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(e){let t=this._getItemsArray(),r=typeof e=="number"?e:t.indexOf(e),i=t[r];this._activeItem.set(i??null),this._activeItemIndex.set(r),this._typeahead?.setCurrentSelectedItemIndex(r)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(e){this._wrap?this._setActiveInWrapMode(e):this._setActiveInDefaultMode(e)}_setActiveInWrapMode(e){let t=this._getItemsArray();for(let r=1;r<=t.length;r++){let i=(this._activeItemIndex()+e*r+t.length)%t.length,o=t[i];if(!this._skipPredicateFn(o)){this.setActiveItem(i);return}}}_setActiveInDefaultMode(e){this._setActiveItemByIndex(this._activeItemIndex()+e,e)}_setActiveItemByIndex(e,t){let r=this._getItemsArray();if(r[e]){for(;this._skipPredicateFn(r[e]);)if(e+=t,!r[e])return;this.setActiveItem(e)}}_getItemsArray(){return je(this._items)?this._items():this._items instanceof Hr?this._items.toArray():this._items}_itemsChanged(e){this._typeahead?.setItems(e);let t=this._activeItem();if(t){let r=e.indexOf(t);r>-1&&r!==this._activeItemIndex()&&(this._activeItemIndex.set(r),this._typeahead?.setCurrentSelectedItemIndex(r))}}};var Sa=class extends Ic{setActiveItem(e){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(e),this.activeItem&&this.activeItem.setActiveStyles()}};var Wx=new Map,qe=class n{_appId=m(qt);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(e,t=!1){this._appId!=="ng"&&(e+=this._appId);let r=Wx.get(e);return r===void 0?r=0:r++,Wx.set(e,r),`${e}${t?n._infix+"-":""}${r}`}static \u0275fac=function(t){return new(t||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})};var yN=new g("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),vN=new g("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),_N=0,qx=(()=>{class n{_ngZone=m(N);_defaultOptions=m(vN,{optional:!0});_liveElement;_document=m($);_sanitizer=m(Im);_previousTimeout;_currentPromise;_currentResolve;constructor(){let t=m(yN,{optional:!0});this._liveElement=t||this._createLiveElement()}announce(t,...r){let i=this._defaultOptions,o,a;return r.length===1&&typeof r[0]=="number"?a=r[0]:[o,a]=r,this.clear(),clearTimeout(this._previousTimeout),o||(o=i&&i.politeness?i.politeness:"polite"),a==null&&i&&(a=i.duration),this._liveElement.setAttribute("aria-live",o),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!t||typeof t=="string"?this._liveElement.textContent=t:zx(this._liveElement,t,this._sanitizer),typeof a=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="")}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let t="cdk-live-announcer-element",r=this._document.getElementsByClassName(t),i=this._document.createElement("div");for(let o=0;o<r.length;o++)r[o].remove();return i.classList.add(t),i.classList.add("cdk-visually-hidden"),i.setAttribute("aria-atomic","true"),i.setAttribute("aria-live","polite"),i.id=`cdk-live-announcer-${_N++}`,this._document.body.appendChild(i),i}_exposeAnnouncerToModals(t){let r=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let i=0;i<r.length;i++){let o=r[i],a=o.getAttribute("aria-owns");a?a.indexOf(t)===-1&&o.setAttribute("aria-owns",a+" "+t):o.setAttribute("aria-owns",t)}}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();function Sp(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}var Qi,Yx=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function Ip(){if(Qi)return Qi;if(typeof document!="object"||!document)return Qi=new Set(Yx),Qi;let n=document.createElement("input");return Qi=new Set(Yx.filter(e=>(n.setAttribute("type",e),n.type===e))),Qi}var xN=new g("MATERIAL_ANIMATIONS"),Kx=null;function CN(){return m(xN,{optional:!0})?.animationsDisabled||m(ko,{optional:!0})==="NoopAnimations"?"di-disabled":(Kx??=m(wp).matchMedia("(prefers-reduced-motion)").matches,Kx?"reduced-motion":"enabled")}function et(){return CN()!=="enabled"}function Pe(n){return n==null?"":typeof n=="string"?n:`${n}px`}function Ji(n){return n!=null&&`${n}`!="false"}var Et=(function(n){return n[n.FADING_IN=0]="FADING_IN",n[n.VISIBLE=1]="VISIBLE",n[n.FADING_OUT=2]="FADING_OUT",n[n.HIDDEN=3]="HIDDEN",n})(Et||{}),kp=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=Et.HIDDEN;constructor(e,t,r,i=!1){this._renderer=e,this.element=t,this.config=r,this._animationForciblyDisabledThroughCss=i}fadeOut(){this._renderer.fadeOutRipple(this)}},Zx=Xi({passive:!0,capture:!0}),Mp=class{_events=new Map;addHandler(e,t,r,i){let o=this._events.get(t);if(o){let a=o.get(r);a?a.add(i):o.set(r,new Set([i]))}else this._events.set(t,new Map([[r,new Set([i])]])),e.runOutsideAngular(()=>{document.addEventListener(t,this._delegateEventHandler,Zx)})}removeHandler(e,t,r){let i=this._events.get(e);if(!i)return;let o=i.get(t);o&&(o.delete(r),o.size===0&&i.delete(t),i.size===0&&(this._events.delete(e),document.removeEventListener(e,this._delegateEventHandler,Zx)))}_delegateEventHandler=e=>{let t=We(e);t&&this._events.get(e.type)?.forEach((r,i)=>{(i===t||i.contains(t))&&r.forEach(o=>o.handleEvent(e))})}},Ia={enterDuration:225,exitDuration:150},wN=800,Xx=Xi({passive:!0,capture:!0}),Qx=["mousedown","touchstart"],Jx=["mouseup","mouseleave","touchend","touchcancel"],DN=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(r,i){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return n})(),ka=class n{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Mp;constructor(e,t,r,i,o){this._target=e,this._ngZone=t,this._platform=i,i.isBrowser&&(this._containerElement=dt(r)),o&&o.get(Je).load(DN)}fadeInRipple(e,t,r={}){let i=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=C(C({},Ia),r.animation);r.centered&&(e=i.left+i.width/2,t=i.top+i.height/2);let a=r.radius||EN(e,t,i),s=e-i.left,l=t-i.top,c=o.enterDuration,d=document.createElement("div");d.classList.add("mat-ripple-element"),d.style.left=`${s-a}px`,d.style.top=`${l-a}px`,d.style.height=`${a*2}px`,d.style.width=`${a*2}px`,r.color!=null&&(d.style.backgroundColor=r.color),d.style.transitionDuration=`${c}ms`,this._containerElement.appendChild(d);let u=window.getComputedStyle(d),p=u.transitionProperty,f=u.transitionDuration,h=p==="none"||f==="0s"||f==="0s, 0s"||i.width===0&&i.height===0,y=new kp(this,d,r,h);d.style.transform="scale3d(1, 1, 1)",y.state=Et.FADING_IN,r.persistent||(this._mostRecentTransientRipple=y);let w=null;return!h&&(c||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let A=()=>{w&&(w.fallbackTimer=null),clearTimeout(tt),this._finishRippleTransition(y)},z=()=>this._destroyRipple(y),tt=setTimeout(z,c+100);d.addEventListener("transitionend",A),d.addEventListener("transitioncancel",z),w={onTransitionEnd:A,onTransitionCancel:z,fallbackTimer:tt}}),this._activeRipples.set(y,w),(h||!c)&&this._finishRippleTransition(y),y}fadeOutRipple(e){if(e.state===Et.FADING_OUT||e.state===Et.HIDDEN)return;let t=e.element,r=C(C({},Ia),e.config.animation);t.style.transitionDuration=`${r.exitDuration}ms`,t.style.opacity="0",e.state=Et.FADING_OUT,(e._animationForciblyDisabledThroughCss||!r.exitDuration)&&this._finishRippleTransition(e)}fadeOutAll(){this._getActiveRipples().forEach(e=>e.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(e=>{e.config.persistent||e.fadeOut()})}setupTriggerEvents(e){let t=dt(e);!this._platform.isBrowser||!t||t===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=t,Qx.forEach(r=>{n._eventManager.addHandler(this._ngZone,r,t,this)}))}handleEvent(e){e.type==="mousedown"?this._onMousedown(e):e.type==="touchstart"?this._onTouchStart(e):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Jx.forEach(t=>{this._triggerElement.addEventListener(t,this,Xx)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(e){e.state===Et.FADING_IN?this._startFadeOutTransition(e):e.state===Et.FADING_OUT&&this._destroyRipple(e)}_startFadeOutTransition(e){let t=e===this._mostRecentTransientRipple,{persistent:r}=e.config;e.state=Et.VISIBLE,!r&&(!t||!this._isPointerDown)&&e.fadeOut()}_destroyRipple(e){let t=this._activeRipples.get(e)??null;this._activeRipples.delete(e),this._activeRipples.size||(this._containerRect=null),e===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),e.state=Et.HIDDEN,t!==null&&(e.element.removeEventListener("transitionend",t.onTransitionEnd),e.element.removeEventListener("transitioncancel",t.onTransitionCancel),t.fallbackTimer!==null&&clearTimeout(t.fallbackTimer)),e.element.remove()}_onMousedown(e){let t=xa(e),r=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+wN;!this._target.rippleDisabled&&!t&&!r&&(this._isPointerDown=!0,this.fadeInRipple(e.clientX,e.clientY,this._target.rippleConfig))}_onTouchStart(e){if(!this._target.rippleDisabled&&!Ca(e)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let t=e.changedTouches;if(t)for(let r=0;r<t.length;r++)this.fadeInRipple(t[r].clientX,t[r].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(e=>{let t=e.state===Et.VISIBLE||e.config.terminateOnPointerUp&&e.state===Et.FADING_IN;!e.config.persistent&&t&&e.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let e=this._triggerElement;e&&(Qx.forEach(t=>n._eventManager.removeHandler(t,e,this)),this._pointerUpEventsRegistered&&(Jx.forEach(t=>e.removeEventListener(t,this,Xx)),this._pointerUpEventsRegistered=!1))}};function EN(n,e,t){let r=Math.max(Math.abs(n-t.left),Math.abs(n-t.right)),i=Math.max(Math.abs(e-t.top),Math.abs(e-t.bottom));return Math.sqrt(r*r+i*i)}var Np=new g("mat-ripple-global-options"),kc=(()=>{class n{_elementRef=m(F);_animationsDisabled=et();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(t){t&&this.fadeOutAllNonPersistent(),this._disabled=t,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(t){this._trigger=t,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let t=m(N),r=m(Se),i=m(Np,{optional:!0}),o=m(V);this._globalOptions=i||{},this._rippleRenderer=new ka(this,t,this._elementRef,r,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:C(C(C({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(t,r=0,i){return typeof t=="number"?this._rippleRenderer.fadeInRipple(t,r,C(C({},this.rippleConfig),i)):this._rippleRenderer.fadeInRipple(0,0,C(C({},this.rippleConfig),t))}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(r,i){r&2&&se("mat-ripple-unbounded",i.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return n})();var SN={capture:!0},IN=["focus","mousedown","mouseenter","touchstart"],Tp="mat-ripple-loader-uninitialized",Ap="mat-ripple-loader-class-name",eC="mat-ripple-loader-centered",Mc="mat-ripple-loader-disabled",tC=(()=>{class n{_document=m($);_animationsDisabled=et();_globalRippleOptions=m(Np,{optional:!0});_platform=m(Se);_ngZone=m(N);_injector=m(V);_eventCleanups;_hosts=new Map;constructor(){let t=m(Re).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>IN.map(r=>t.listen(this._document,r,this._onInteraction,SN)))}ngOnDestroy(){let t=this._hosts.keys();for(let r of t)this.destroyRipple(r);this._eventCleanups.forEach(r=>r())}configureRipple(t,r){t.setAttribute(Tp,this._globalRippleOptions?.namespace??""),(r.className||!t.hasAttribute(Ap))&&t.setAttribute(Ap,r.className||""),r.centered&&t.setAttribute(eC,""),r.disabled&&t.setAttribute(Mc,"")}setDisabled(t,r){let i=this._hosts.get(t);if(i){let o=r||this._isGloballyDisabled();i.target.rippleDisabled=o,!o&&!i.hasSetUpEvents&&(i.hasSetUpEvents=!0,i.renderer.setupTriggerEvents(t))}else r?t.setAttribute(Mc,""):t.removeAttribute(Mc)}_onInteraction=t=>{let r=We(t);if(r instanceof HTMLElement){let i=r.closest(`[${Tp}="${this._globalRippleOptions?.namespace??""}"]`);i&&this._createRipple(i)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(".mat-ripple")?.remove();let r=this._document.createElement("span");r.classList.add("mat-ripple",t.getAttribute(Ap)),t.append(r);let i=this._globalRippleOptions,o=this._animationsDisabled?0:i?.animation?.enterDuration??Ia.enterDuration,a=this._animationsDisabled?0:i?.animation?.exitDuration??Ia.exitDuration,s={rippleDisabled:this._isGloballyDisabled()||t.hasAttribute(Mc),rippleConfig:{centered:t.hasAttribute(eC),terminateOnPointerUp:i?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},l=new ka(s,this._ngZone,r,this._platform,this._injector),c=!s.rippleDisabled;c&&l.setupTriggerEvents(t),this._hosts.set(t,{target:s,renderer:l,hasSetUpEvents:c}),t.removeAttribute(Tp)}_isGloballyDisabled(){return this._animationsDisabled||!!this._globalRippleOptions?.disabled}destroyRipple(t){let r=this._hosts.get(t);r&&(r.renderer._removeTriggerEvents(),this._hosts.delete(t))}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var eo=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["structural-styles"]],decls:0,vars:0,template:function(r,i){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return n})();var kN=new g("MAT_BUTTON_CONFIG");function nC(n){return n==null?void 0:Kr(n)}var rC=(()=>{class n{_elementRef=m(F);_ngZone=m(N);_animationsDisabled=et();_config=m(kN,{optional:!0});_focusMonitor=m(_p);_cleanupClick;_renderer=m(De);_rippleLoader=m(tC);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=en(!1,{transform:K});constructor(){m(Je).load(eo);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t="program",r){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,r):this._elementRef.nativeElement.focus(r)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(r,i){r&2&&(be("disabled",i._getDisabledAttribute())("aria-disabled",i._getAriaDisabled())("tabindex",i._getTabIndex()),kn(i.color?"mat-"+i.color:""),se("mat-mdc-button-progress-indicator-shown",i.showProgress())("mat-mdc-button-disabled",i.disabled)("mat-mdc-button-disabled-interactive",i.disabledInteractive)("mat-unthemed",!i.color)("_mat-animation-noopable",i._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",K],disabled:[2,"disabled","disabled",K],ariaDisabled:[2,"aria-disabled","ariaDisabled",K],disabledInteractive:[2,"disabledInteractive","disabledInteractive",K],tabIndex:[2,"tabIndex","tabIndex",nC],_tabindex:[2,"tabindex","_tabindex",nC],showProgress:[1,"showProgress"]}})}return n})();var iC=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),Rp=(()=>{class n extends rC{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let t=MN(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let r=this._elementRef.nativeElement.classList,i=this._appearance?iC.get(this._appearance):null,o=iC.get(t);i&&r.remove(...i),r.add(...o),this._appearance=t}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],r=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function i(o,a){o&1&&(at(0,"div",2),ae(1,3),st())}return te({type:n,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[_t],ngContentSelectors:r,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(He(t),In(0,"span",0),ae(1),at(2,"span",1),ae(3,1),st(),ae(4,2),ve(5,i,2,0,"div",2),In(6,"span",3)(7,"span",4)),a&2&&(se("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),I(5),_e(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return n})();function MN(n){return n.hasAttribute("mat-raised-button")?"elevated":n.hasAttribute("mat-stroked-button")?"outlined":n.hasAttribute("mat-flat-button")?"filled":n.hasAttribute("mat-button")?"text":null}var NN=new g("cdk-dir-doc",{providedIn:"root",factory:()=>m($)}),TN=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function oC(n){let e=n?.toLowerCase()||"";return e==="auto"&&typeof navigator<"u"&&navigator?.language?TN.test(navigator.language)?"rtl":"ltr":e==="rtl"?"rtl":"ltr"}var an=(()=>{class n{get value(){return this.valueSignal()}valueSignal=O("ltr");change=new ee;constructor(){let t=m(NN,{optional:!0});if(t){let r=t.body?t.body.dir:null,i=t.documentElement?t.documentElement.dir:null;this.valueSignal.set(oC(r||i||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var aC=(()=>{class n{labelPosition="after";static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){return te({type:n,selectors:[["","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(i,o){i&2&&se("mdc-form-field--align-end",o.labelPosition==="before")},inputs:{labelPosition:"labelPosition"},ngContentSelectors:["*"],decls:1,vars:0,template:function(i,o){i&1&&(He(),ae(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return n})();var Op={color:"accent",clickAction:"check-indeterminate",disabledInteractive:!1},AN=new g("mat-checkbox-default-options",{providedIn:"root",factory:()=>Op}),Ke=(function(n){return n[n.Init=0]="Init",n[n.Checked=1]="Checked",n[n.Unchecked=2]="Unchecked",n[n.Indeterminate=3]="Indeterminate",n})(Ke||{}),Fp=class{source;checked},sC=(()=>{class n{_elementRef=m(F);_changeDetectorRef=m(lt);_ngZone=m(N);_animationsDisabled=et();_options=m(AN,{optional:!0});_injector=m(V);_signalFormField=null;focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(t){let r=new Fp;return r.source=this,r.checked=t,r}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:"mdc-checkbox--anim-unchecked-checked",uncheckedToIndeterminate:"mdc-checkbox--anim-unchecked-indeterminate",checkedToUnchecked:"mdc-checkbox--anim-checked-unchecked",checkedToIndeterminate:"mdc-checkbox--anim-checked-indeterminate",indeterminateToChecked:"mdc-checkbox--anim-indeterminate-checked",indeterminateToUnchecked:"mdc-checkbox--anim-indeterminate-unchecked"};ariaLabel="";ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition="after";name=null;change=new ee;indeterminateChange=new ee;value;disableRipple=!1;_inputElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass="";_currentCheckState=Ke.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){m(Je).load(eo);let t=m(new Vi("tabindex"),{optional:!0});this._options=this._options||Op,this.color=this._options.color||Op.color,this.tabIndex=t==null?0:parseInt(t)||0,this.id=this._uniqueId=m(qe).getId("mat-mdc-checkbox-"),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(t){t.required&&this._validatorChangeFn()}ngOnInit(){this._signalFormField=this._injector.get(sr,void 0,{optional:!0,self:!0})}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(t){t!=this.checked&&(this._checked=t,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(t){t!==this.disabled&&(this._disabled=t,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(t){let r=t!=this._indeterminate();this._indeterminate.set(t),r&&(t?this._transitionCheckState(Ke.Indeterminate):this._transitionCheckState(this.checked?Ke.Checked:Ke.Unchecked),this.indeterminateChange.emit(t)),this._syncIndeterminate(t)}_indeterminate=O(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(t){this.checked=!!t}registerOnChange(t){this._controlValueAccessorChangeFn=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t}validate(t){return this.required&&t.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(t){this._validatorChangeFn=t}_transitionCheckState(t){let r=this._currentCheckState,i=this._getAnimationTargetElement();if(!(r===t||!i)&&(this._currentAnimationClass&&i.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(r,t),this._currentCheckState=t,this._currentAnimationClass.length>0)){i.classList.add(this._currentAnimationClass);let o=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{i.classList.remove(o)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let t=this._options?.clickAction;!this.disabled&&t!=="noop"?(this.indeterminate&&t!=="check"&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?Ke.Checked:Ke.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&t==="noop")&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(t){t.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(t,r){if(this._animationsDisabled)return"";switch(t){case Ke.Init:if(r===Ke.Checked)return this._animationClasses.uncheckedToChecked;if(r==Ke.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case Ke.Unchecked:return r===Ke.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case Ke.Checked:return r===Ke.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case Ke.Indeterminate:return r===Ke.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return""}_syncIndeterminate(t){let r=this._inputElement;r&&(r.nativeElement.indeterminate=t)}_onInputClick(){this._handleInputClick()}_preventBubblingFromLabel(t){t.target&&this._inputElement&&t.target!==this._inputElement.nativeElement&&t.stopPropagation()}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["input"],r=["*"];return te({type:n,selectors:[["mat-checkbox"]],viewQuery:function(o,a){if(o&1&&Ct(t,5),o&2){let s;de(s=ue())&&(a._inputElement=s.first)}},hostAttrs:[1,"mat-mdc-checkbox"],hostVars:16,hostBindings:function(o,a){o&2&&(Vt("id",a.id),be("tabindex",null)("aria-label",null)("aria-labelledby",null),kn(a.color?"mat-"+a.color:"mat-accent"),se("_mat-animation-noopable",a._animationsDisabled)("mdc-checkbox--disabled",a.disabled)("mat-mdc-checkbox-disabled",a.disabled)("mat-mdc-checkbox-checked",a.checked)("mat-mdc-checkbox-disabled-interactive",a.disabledInteractive))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],ariaExpanded:[2,"aria-expanded","ariaExpanded",K],ariaControls:[0,"aria-controls","ariaControls"],ariaOwns:[0,"aria-owns","ariaOwns"],id:"id",required:[2,"required","required",K],labelPosition:"labelPosition",name:"name",value:"value",disableRipple:[2,"disableRipple","disableRipple",K],tabIndex:[2,"tabIndex","tabIndex",i=>i==null?void 0:Kr(i)],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",K],checked:[2,"checked","checked",K],disabled:[2,"disabled","disabled",K],indeterminate:[2,"indeterminate","indeterminate",K]},outputs:{change:"change",indeterminateChange:"indeterminateChange"},exportAs:["matCheckbox"],features:[Ae([{provide:ua,useExisting:pt(()=>n),multi:!0},{provide:Qr,useExisting:n,multi:!0}]),Ye],ngContentSelectors:r,decls:15,vars:23,consts:[["checkbox",""],["input",""],["label",""],["mat-internal-form-field","",3,"click","labelPosition","for"],[1,"mdc-checkbox"],["aria-hidden","true",1,"mat-mdc-checkbox-touch-target"],["type","checkbox",1,"mdc-checkbox__native-control",3,"blur","click","change","checked","indeterminate","disabled","id","required","tabIndex"],["aria-hidden","true",1,"mdc-checkbox__ripple"],["aria-hidden","true",1,"mdc-checkbox__background"],["focusable","false","viewBox","0 0 24 24",1,"mdc-checkbox__checkmark"],["fill","none","d","M1.73,12.91 8.1,19.28 22.79,4.59",1,"mdc-checkbox__checkmark-path"],[1,"mdc-checkbox__mixedmark"],["mat-ripple","","aria-hidden","true",1,"mat-mdc-checkbox-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mat-internal-form-field-label","mdc-label"]],template:function(o,a){if(o&1&&(He(),v(0,"label",3),Ee("click",function(l){return a._preventBubblingFromLabel(l)}),v(1,"span",4,0),pe(3,"span",5),v(4,"input",6,1),Ee("blur",function(){return a._onBlur()})("click",function(){return a._onInputClick()})("change",function(l){return a._onInteractionEvent(l)}),x(),pe(6,"span",7),v(7,"span",8),Di(),v(8,"svg",9),pe(9,"path",10),x(),Us(),pe(10,"span",11),x(),pe(11,"span",12),x(),v(12,"span",13,2),ae(14),x()()),o&2){let s=wt(2);Z("labelPosition",a.labelPosition)("for",a.inputId),I(4),se("mdc-checkbox--selected",a.checked),Z("checked",a.checked)("indeterminate",a.indeterminate)("disabled",a.disabled&&!a.disabledInteractive)("id",a.inputId)("required",a.required)("tabIndex",a.disabled&&!a.disabledInteractive?-1:a.tabIndex),be("aria-label",a.ariaLabel||null)("aria-labelledby",a.ariaLabelledby)("aria-describedby",a.ariaDescribedby)("aria-checked",a.indeterminate?"mixed":null)("aria-controls",a.ariaControls)("aria-disabled",a.disabled&&a.disabledInteractive?!0:null)("aria-expanded",a.ariaExpanded)("aria-owns",a.ariaOwns)("name",a.name)("value",a.value),I(7),Z("matRippleTrigger",s)("matRippleDisabled",a.disableRipple||a.disabled)("matRippleCentered",!0)}},dependencies:[kc,aC],styles:[`.mdc-checkbox {
  display: inline-block;
  position: relative;
  flex: 0 0 18px;
  box-sizing: content-box;
  width: 18px;
  height: 18px;
  line-height: 0;
  white-space: nowrap;
  cursor: pointer;
  vertical-align: bottom;
  padding: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  margin: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
}
.mdc-checkbox:hover > .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-checkbox-state-layer-size, 40px);
  height: var(--%NS%mat-checkbox-state-layer-size, 40px);
  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
  right: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
}

.mdc-checkbox--disabled {
  cursor: default;
  pointer-events: none;
}

.mdc-checkbox__background {
  display: inline-flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 2px;
  background-color: transparent;
  pointer-events: none;
  will-change: background-color, border-color;
  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
  -webkit-print-color-adjust: exact;
  color-adjust: exact;
  border-color: var(--%NS%mat-checkbox-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
}

.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox--disabled .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
@media (forced-colors: active) {
  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
  background-color: transparent;
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}

.mdc-checkbox__checkmark {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  opacity: 0;
  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);
  color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__checkmark {
    color: CanvasText;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
  color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
    color: GrayText;
  }
}

.mdc-checkbox__checkmark-path {
  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);
  stroke: currentColor;
  stroke-width: 3.12px;
  stroke-dashoffset: 29.7833385;
  stroke-dasharray: 29.7833385;
}

.mdc-checkbox__mixedmark {
  width: 100%;
  height: 0;
  transform: scaleX(0) rotate(0deg);
  border-width: 1px;
  border-style: solid;
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  border-color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__mixedmark {
    margin: 0 1px;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
  border-color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
    border-color: GrayText;
  }
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,
.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,
.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,
.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {
  animation-duration: 180ms;
  animation-timing-function: linear;
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;
  transition: none;
}

.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {
  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;
  transition: none;
}
.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {
  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;
  transition: none;
}
.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;
  transition: none;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {
  stroke-dashoffset: 0;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);
  opacity: 1;
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(-45deg);
}

.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(0deg);
  opacity: 1;
}

@keyframes mdc-checkbox-unchecked-checked-checkmark-path {
  0%, 50% {
    stroke-dashoffset: 29.7833385;
  }
  50% {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  100% {
    stroke-dashoffset: 0;
  }
}
@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {
  0%, 68.2% {
    transform: scaleX(0);
  }
  68.2% {
    animation-timing-function: cubic-bezier(0, 0, 0, 1);
  }
  100% {
    transform: scaleX(1);
  }
}
@keyframes mdc-checkbox-checked-unchecked-checkmark-path {
  from {
    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
    opacity: 1;
    stroke-dashoffset: 0;
  }
  to {
    opacity: 0;
    stroke-dashoffset: -29.7833385;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-checkmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(45deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-checkmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(45deg);
    opacity: 0;
  }
  to {
    transform: rotate(360deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(-45deg);
    opacity: 0;
  }
  to {
    transform: rotate(0deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(315deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {
  0% {
    animation-timing-function: linear;
    transform: scaleX(1);
    opacity: 1;
  }
  32.8%, 100% {
    transform: scaleX(0);
    opacity: 0;
  }
}
.mat-mdc-checkbox {
  display: inline-block;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-checkbox label {
  cursor: pointer;
}
.mat-mdc-checkbox .mat-internal-form-field {
  color: var(--%NS%mat-checkbox-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-checkbox-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-checkbox-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-checkbox-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-checkbox-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-checkbox-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {
  color: var(--%NS%mat-checkbox-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {
    color: GrayText;
  }
}
.mat-mdc-checkbox .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-checkbox .mdc-checkbox__ripple {
  opacity: 0;
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple,
.mdc-checkbox__ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),
.mdc-checkbox__ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-mdc-checkbox-ripple .mat-ripple-element {
  opacity: 0.1;
}

.mat-mdc-checkbox-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-checkbox-touch-target-size, 48px);
  width: var(--%NS%mat-checkbox-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-checkbox-touch-target-display, block);
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {
  border-radius: 50%;
}

.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return n})();var Nc=class{tracker;columnIndex=0;rowIndex=0;get rowCount(){return this.rowIndex+1}get rowspan(){let e=Math.max(...this.tracker);return e>1?this.rowCount+e-1:this.rowCount}positions;update(e,t){this.columnIndex=0,this.rowIndex=0,this.tracker=new Array(e),this.tracker.fill(0,0,this.tracker.length),this.positions=t.map(r=>this._trackTile(r))}_trackTile(e){let t=this._findMatchingGap(e.colspan);return this._markTilePosition(t,e),this.columnIndex=t+e.colspan,new Pp(this.rowIndex,t)}_findMatchingGap(e){if(e>this.tracker.length)throw Error(`mat-grid-list: tile with colspan ${e} is wider than grid with cols="${this.tracker.length}".`);let t=-1,r=-1;do{if(this.columnIndex+e>this.tracker.length){this._nextRow(),t=this.tracker.indexOf(0,this.columnIndex),r=this._findGapEndIndex(t);continue}if(t=this.tracker.indexOf(0,this.columnIndex),t==-1){this._nextRow(),t=this.tracker.indexOf(0,this.columnIndex),r=this._findGapEndIndex(t);continue}r=this._findGapEndIndex(t),this.columnIndex=t+1}while(r-t<e||r==0);return Math.max(t,0)}_nextRow(){this.columnIndex=0,this.rowIndex++;for(let e=0;e<this.tracker.length;e++)this.tracker[e]=Math.max(0,this.tracker[e]-1)}_findGapEndIndex(e){for(let t=e+1;t<this.tracker.length;t++)if(this.tracker[t]!=0)return t;return this.tracker.length}_markTilePosition(e,t){for(let r=0;r<t.colspan;r++)this.tracker[e+r]=t.rowspan}},Pp=class{row;col;constructor(e,t){this.row=e,this.col=t}};var lC=new g("MAT_GRID_LIST"),Bp=(()=>{class n{_element=m(F);_gridList=m(lC,{optional:!0});_rowspan=1;_colspan=1;get rowspan(){return this._rowspan}set rowspan(t){this._rowspan=Math.round(Ea(t))}get colspan(){return this._colspan}set colspan(t){this._colspan=Math.round(Ea(t))}_setStyle(t,r){this._element.nativeElement.style[t]=r}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){return te({type:n,selectors:[["mat-grid-tile"]],hostAttrs:[1,"mat-grid-tile"],hostVars:2,hostBindings:function(i,o){i&2&&be("rowspan",o.rowspan)("colspan",o.colspan)},inputs:{rowspan:"rowspan",colspan:"colspan"},exportAs:["matGridTile"],ngContentSelectors:["*"],decls:2,vars:0,consts:[[1,"mat-grid-tile-content"]],template:function(i,o){i&1&&(He(),at(0,"div",0),ae(1),st())},styles:[`.mat-grid-list {
  display: block;
  position: relative;
}

.mat-grid-tile {
  display: block;
  position: absolute;
  overflow: hidden;
}
.mat-grid-tile .mat-grid-tile-header,
.mat-grid-tile .mat-grid-tile-footer {
  display: flex;
  align-items: center;
  height: 48px;
  color: #fff;
  background: rgba(0, 0, 0, 0.38);
  overflow: hidden;
  padding: 0 16px;
  position: absolute;
  left: 0;
  right: 0;
}
.mat-grid-tile .mat-grid-tile-header > *,
.mat-grid-tile .mat-grid-tile-footer > * {
  margin: 0;
  padding: 0;
  font-weight: normal;
  font-size: inherit;
}
.mat-grid-tile .mat-grid-tile-header.mat-2-line,
.mat-grid-tile .mat-grid-tile-footer.mat-2-line {
  height: 68px;
}
.mat-grid-tile .mat-grid-list-text {
  display: flex;
  flex-direction: column;
  flex: auto;
  box-sizing: border-box;
  overflow: hidden;
}
.mat-grid-tile .mat-grid-list-text > * {
  margin: 0;
  padding: 0;
  font-weight: normal;
  font-size: inherit;
}
.mat-grid-tile .mat-grid-list-text:empty {
  display: none;
}
.mat-grid-tile .mat-grid-tile-header {
  top: 0;
}
.mat-grid-tile .mat-grid-tile-footer {
  bottom: 0;
}
.mat-grid-tile .mat-grid-avatar {
  padding-right: 16px;
}
[dir=rtl] .mat-grid-tile .mat-grid-avatar {
  padding-right: 0;
  padding-left: 16px;
}
.mat-grid-tile .mat-grid-avatar:empty {
  display: none;
}

.mat-grid-tile-header {
  font-size: var(--%NS%mat-grid-list-tile-header-primary-text-size, var(--%NS%mat-sys-body-large));
}
.mat-grid-tile-header .mat-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  box-sizing: border-box;
}
.mat-grid-tile-header .mat-line:nth-child(n+2) {
  font-size: var(--%NS%mat-grid-list-tile-header-secondary-text-size, var(--%NS%mat-sys-body-medium));
}

.mat-grid-tile-footer {
  font-size: var(--%NS%mat-grid-list-tile-footer-primary-text-size, var(--%NS%mat-sys-body-large));
}
.mat-grid-tile-footer .mat-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  box-sizing: border-box;
}
.mat-grid-tile-footer .mat-line:nth-child(n+2) {
  font-size: var(--%NS%mat-grid-list-tile-footer-secondary-text-size, var(--%NS%mat-sys-body-medium));
}

.mat-grid-tile-content {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0;
  margin: 0;
}
`],encapsulation:2})})()}return n})();var RN=/^-?\d+((\.\d+)?[A-Za-z%$]?)+$/,Ma=class{_gutterSize;_rows=0;_rowspan=0;_cols;_direction;init(e,t,r,i){this._gutterSize=cC(e),this._rows=t.rowCount,this._rowspan=t.rowspan,this._cols=r,this._direction=i}getBaseTileSize(e,t){return`(${e}% - (${this._gutterSize} * ${t}))`}getTilePosition(e,t){return t===0?"0":ni(`(${e} + ${this._gutterSize}) * ${t}`)}getTileSize(e,t){return`(${e} * ${t}) + (${t-1} * ${this._gutterSize})`}setStyle(e,t,r){let i=100/this._cols,o=(this._cols-1)/this._cols;this.setColStyles(e,r,i,o),this.setRowStyles(e,t,i,o)}setColStyles(e,t,r,i){let o=this.getBaseTileSize(r,i),a=this._direction==="rtl"?"right":"left";e._setStyle(a,this.getTilePosition(o,t)),e._setStyle("width",ni(this.getTileSize(o,e.colspan)))}getGutterSpan(){return`${this._gutterSize} * (${this._rowspan} - 1)`}getTileSpan(e){return`${this._rowspan} * ${this.getTileSize(e,1)}`}getComputedHeight(){return null}},Lp=class extends Ma{fixedRowHeight;constructor(e){super(),this.fixedRowHeight=e}init(e,t,r,i){super.init(e,t,r,i),this.fixedRowHeight=cC(this.fixedRowHeight),RN.test(this.fixedRowHeight)}setRowStyles(e,t){e._setStyle("top",this.getTilePosition(this.fixedRowHeight,t)),e._setStyle("height",ni(this.getTileSize(this.fixedRowHeight,e.rowspan)))}getComputedHeight(){return["height",ni(`${this.getTileSpan(this.fixedRowHeight)} + ${this.getGutterSpan()}`)]}reset(e){e._setListStyle(["height",null]),e._tiles&&e._tiles.forEach(t=>{t._setStyle("top",null),t._setStyle("height",null)})}},Vp=class extends Ma{rowHeightRatio;baseTileHeight;constructor(e){super(),this._parseRatio(e)}setRowStyles(e,t,r,i){let o=r/this.rowHeightRatio;this.baseTileHeight=this.getBaseTileSize(o,i),e._setStyle("marginTop",this.getTilePosition(this.baseTileHeight,t)),e._setStyle("paddingTop",ni(this.getTileSize(this.baseTileHeight,e.rowspan)))}getComputedHeight(){return["paddingBottom",ni(`${this.getTileSpan(this.baseTileHeight)} + ${this.getGutterSpan()}`)]}reset(e){e._setListStyle(["paddingBottom",null]),e._tiles.forEach(t=>{t._setStyle("marginTop",null),t._setStyle("paddingTop",null)})}_parseRatio(e){let t=e.split(":");t.length,this.rowHeightRatio=parseFloat(t[0])/parseFloat(t[1])}},jp=class extends Ma{setRowStyles(e,t){let r=100/this._rowspan,i=(this._rows-1)/this._rows,o=this.getBaseTileSize(r,i);e._setStyle("top",this.getTilePosition(o,t)),e._setStyle("height",ni(this.getTileSize(o,e.rowspan)))}reset(e){e._tiles&&e._tiles.forEach(t=>{t._setStyle("top",null),t._setStyle("height",null)})}};function ni(n){return`calc(${n})`}function cC(n){return n.match(/([A-Za-z%]+)$/)?n:`${n}px`}var ON="fit",dC=(()=>{class n{_element=m(F);_dir=m(an,{optional:!0});_cols;_tileCoordinator;_rowHeight;_gutter="1px";_tileStyler;_tiles;get cols(){return this._cols}set cols(t){this._cols=Math.max(1,Math.round(Ea(t)))}get gutterSize(){return this._gutter}set gutterSize(t){this._gutter=`${t??""}`}get rowHeight(){return this._rowHeight}set rowHeight(t){let r=`${t??""}`;r!==this._rowHeight&&(this._rowHeight=r,this._setTileStyler(this._rowHeight))}ngOnInit(){this._checkCols(),this._checkRowHeight()}ngAfterContentChecked(){this._layoutTiles()}_checkCols(){this.cols}_checkRowHeight(){this._rowHeight||this._setTileStyler("1:1")}_setTileStyler(t){this._tileStyler&&this._tileStyler.reset(this),t===ON?this._tileStyler=new jp:t&&t.indexOf(":")>-1?this._tileStyler=new Vp(t):this._tileStyler=new Lp(t)}_layoutTiles(){this._tileCoordinator||(this._tileCoordinator=new Nc);let t=this._tileCoordinator,r=this._tiles.filter(o=>!o._gridList||o._gridList===this),i=this._dir?this._dir.value:"ltr";this._tileCoordinator.update(this.cols,r),this._tileStyler.init(this.gutterSize,t,this.cols,i),r.forEach((o,a)=>{let s=t.positions[a];this._tileStyler.setStyle(o,s.row,s.col)}),this._setListStyle(this._tileStyler.getComputedHeight())}_setListStyle(t){t&&(this._element.nativeElement.style[t[0]]=t[1])}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["*"];return te({type:n,selectors:[["mat-grid-list"]],contentQueries:function(i,o,a){if(i&1&&er(a,Bp,5),i&2){let s;de(s=ue())&&(o._tiles=s)}},hostAttrs:[1,"mat-grid-list"],hostVars:1,hostBindings:function(i,o){i&2&&be("cols",o.cols)},inputs:{cols:"cols",gutterSize:"gutterSize",rowHeight:"rowHeight"},exportAs:["matGridList"],features:[Ae([{provide:lC,useExisting:n}])],ngContentSelectors:t,decls:2,vars:0,template:function(i,o){i&1&&(He(),at(0,"div"),ae(1),st())},styles:[`.mat-grid-list {
  display: block;
  position: relative;
}

.mat-grid-tile {
  display: block;
  position: absolute;
  overflow: hidden;
}
.mat-grid-tile .mat-grid-tile-header,
.mat-grid-tile .mat-grid-tile-footer {
  display: flex;
  align-items: center;
  height: 48px;
  color: #fff;
  background: rgba(0, 0, 0, 0.38);
  overflow: hidden;
  padding: 0 16px;
  position: absolute;
  left: 0;
  right: 0;
}
.mat-grid-tile .mat-grid-tile-header > *,
.mat-grid-tile .mat-grid-tile-footer > * {
  margin: 0;
  padding: 0;
  font-weight: normal;
  font-size: inherit;
}
.mat-grid-tile .mat-grid-tile-header.mat-2-line,
.mat-grid-tile .mat-grid-tile-footer.mat-2-line {
  height: 68px;
}
.mat-grid-tile .mat-grid-list-text {
  display: flex;
  flex-direction: column;
  flex: auto;
  box-sizing: border-box;
  overflow: hidden;
}
.mat-grid-tile .mat-grid-list-text > * {
  margin: 0;
  padding: 0;
  font-weight: normal;
  font-size: inherit;
}
.mat-grid-tile .mat-grid-list-text:empty {
  display: none;
}
.mat-grid-tile .mat-grid-tile-header {
  top: 0;
}
.mat-grid-tile .mat-grid-tile-footer {
  bottom: 0;
}
.mat-grid-tile .mat-grid-avatar {
  padding-right: 16px;
}
[dir=rtl] .mat-grid-tile .mat-grid-avatar {
  padding-right: 0;
  padding-left: 16px;
}
.mat-grid-tile .mat-grid-avatar:empty {
  display: none;
}

.mat-grid-tile-header {
  font-size: var(--%NS%mat-grid-list-tile-header-primary-text-size, var(--%NS%mat-sys-body-large));
}
.mat-grid-tile-header .mat-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  box-sizing: border-box;
}
.mat-grid-tile-header .mat-line:nth-child(n+2) {
  font-size: var(--%NS%mat-grid-list-tile-header-secondary-text-size, var(--%NS%mat-sys-body-medium));
}

.mat-grid-tile-footer {
  font-size: var(--%NS%mat-grid-list-tile-footer-primary-text-size, var(--%NS%mat-sys-body-large));
}
.mat-grid-tile-footer .mat-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  box-sizing: border-box;
}
.mat-grid-tile-footer .mat-line:nth-child(n+2) {
  font-size: var(--%NS%mat-grid-list-tile-footer-secondary-text-size, var(--%NS%mat-sys-body-medium));
}

.mat-grid-tile-content {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0;
  margin: 0;
}
`],encapsulation:2})})()}return n})();var FN=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(r,i){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return n})(),PN={passive:!0},uC=(()=>{class n{_platform=m(Se);_ngZone=m(N);_renderer=m(Re).createRenderer(null,null);_styleLoader=m(Je);_monitoredElements=new Map;monitor(t){if(!this._platform.isBrowser)return yr;this._styleLoader.load(FN);let r=dt(t),i=this._monitoredElements.get(r);if(i)return i.subject;let o=new k,a="cdk-text-field-autofilled",s=c=>{c.animationName==="cdk-text-field-autofill-start"&&!r.classList.contains(a)?(r.classList.add(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!0}))):c.animationName==="cdk-text-field-autofill-end"&&r.classList.contains(a)&&(r.classList.remove(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!1})))},l=this._ngZone.runOutsideAngular(()=>(r.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(r,"animationstart",s,PN)));return this._monitoredElements.set(r,{subject:o,unlisten:l}),o}stopMonitoring(t){let r=dt(t),i=this._monitoredElements.get(r);i&&(i.unlisten(),i.subject.complete(),r.classList.remove("cdk-text-field-autofill-monitored"),r.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(r))}ngOnDestroy(){this._monitoredElements.forEach((t,r)=>this.stopMonitoring(r))}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var fC=new g("MAT_INPUT_VALUE_ACCESSOR");var Hp=class{_box;_destroyed=new k;_resizeSubject=new k;_resizeObserver;_elementObservables=new Map;constructor(e){this._box=e,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(t=>this._resizeSubject.next(t)))}observe(e){return this._elementObservables.has(e)||this._elementObservables.set(e,new j(t=>{let r=this._resizeSubject.subscribe(t);return this._resizeObserver?.observe(e,{box:this._box}),()=>{this._resizeObserver?.unobserve(e),r.unsubscribe(),this._elementObservables.delete(e)}}).pipe(xe(t=>t.filter(r=>r.target===e)),ze(t=>t.length>0),yd({bufferSize:1,refCount:!0}),Xe(this._destroyed))),this._elementObservables.get(e)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},mC=(()=>{class n{_cleanupErrorListener;_observers=new Map;_ngZone=m(N);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,t]of this._observers)t.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(t,r){let i=r?.box||"content-box";return this._observers.has(i)||this._observers.set(i,new Hp(i)),this._observers.get(i).observe(t)}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var Na=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["mat-label"]]})}return n})(),_C=new g("MatError"),Up=(()=>{class n{id=m(qe).getId("mat-mdc-error-");static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["mat-error"],["","matError",""]],hostAttrs:[1,"mat-mdc-form-field-error","mat-mdc-form-field-bottom-align"],hostVars:1,hostBindings:function(r,i){r&2&&Vt("id",i.id)},inputs:{id:"id"},features:[Ae([{provide:_C,useExisting:n}])]})}return n})(),zp=(()=>{class n{align="start";id=m(qe).getId("mat-mdc-hint-");static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(r,i){r&2&&(Vt("id",i.id),be("align",null),se("mat-mdc-form-field-hint-end",i.align==="end"))},inputs:{align:"align",id:"id"}})}return n})(),VN=new g("MatPrefix");var jN=new g("MatSuffix");var xC=new g("FloatingLabelParent"),pC=(()=>{class n{_elementRef=m(F);get floating(){return this._floating}set floating(t){this._floating=t,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(t){this._monitorResize=t,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=m(mC);_ngZone=m(N);_parent=m(xC);_resizeSubscription=new ne;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return BN(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(r,i){r&2&&se("mdc-floating-label--float-above",i.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return n})();function BN(n){let e=n;if(e.offsetParent!==null)return e.scrollWidth;let t=e.cloneNode(!0);t.style.setProperty("position","absolute"),t.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(t);let r=t.scrollWidth;return t.remove(),r}var hC="mdc-line-ripple--active",Tc="mdc-line-ripple--deactivating",gC=(()=>{class n{_elementRef=m(F);_cleanupTransitionEnd;constructor(){let t=m(N),r=m(De);t.runOutsideAngular(()=>{this._cleanupTransitionEnd=r.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let t=this._elementRef.nativeElement.classList;t.remove(Tc),t.add(hC)}deactivate(){this._elementRef.nativeElement.classList.add(Tc)}_handleTransitionEnd=t=>{let r=this._elementRef.nativeElement.classList,i=r.contains(Tc);t.propertyName==="opacity"&&i&&r.remove(hC,Tc)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return n})(),bC=(()=>{class n{_elementRef=m(F);_ngZone=m(N);open=!1;_notch;ngAfterViewInit(){let t=this._elementRef.nativeElement,r=t.querySelector(".mdc-floating-label");r?(t.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(r.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>r.style.transitionDuration="")}))):t.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(t){let r=this._notch.nativeElement;!this.open||!t?r.style.width="":r.style.width=`calc(${t}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(t){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${t}px)`)}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["notch"];return te({type:n,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(o,a){if(o&1&&Ct(t,5),o&2){let s;de(s=ue())&&(a._notch=s.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(o,a){o&2&&se("mdc-notched-outline--notched",a.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:["*"],decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(o,a){o&1&&(He(),In(0,"div",1),at(1,"div",2,0),ae(3),st(),In(4,"div",3))},encapsulation:2})})()}return n})(),Ta=(()=>{class n{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n})}return n})();var Aa=new g("MatFormField"),HN=new g("MAT_FORM_FIELD_DEFAULT_OPTIONS"),yC="fill",zN="auto",vC="fixed",UN="translateY(-50%)",$p=(()=>{class n{_elementRef=m(F);_changeDetectorRef=m(lt);_platform=m(Se);_idGenerator=m(qe);_ngZone=m(N);_defaults=m(HN,{optional:!0});_currentDirection;_unwrapMaybeSignal(t){return je(t)?t():t}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Yr("iconPrefixContainer");_textPrefixContainerSignal=Yr("textPrefixContainer");_iconSuffixContainerSignal=Yr("iconSuffixContainer");_textSuffixContainerSignal=Yr("textSuffixContainer");_prefixSuffixContainers=E(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(t=>t?.nativeElement).filter(t=>t!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=t_(Na);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(t){this._hideRequiredMarker=Ji(t)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||zN}set floatLabel(t){t!==this._floatLabel&&(this._floatLabel=t,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(t){let r=t||this._defaults?.appearance||yC;this._appearanceSignal.set(r)}_appearanceSignal=O(yC);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||vC}set subscriptSizing(t){this._subscriptSizing=t||this._defaults?.subscriptSizing||vC}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(t){this._hintLabel=t,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(t){this._explicitFormFieldControl=t}_destroyed=new k;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=et();constructor(){let t=this._defaults,r=m(an);t&&(t.appearance&&(this.appearance=t.appearance),this._hideRequiredMarker=!!t?.hideRequiredMarker,t.color&&(this.color=t.color)),Fe(()=>this._currentDirection=r.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=_a(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!_a(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=E(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(t){let r=this._control,i="mat-mdc-form-field-type-";t&&this._elementRef.nativeElement.classList.remove(i+t.controlType),r.controlType&&this._elementRef.nativeElement.classList.add(i+r.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=r.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=r.stateChanges?.pipe(Cr([void 0,void 0]),xe(()=>[this._unwrapMaybeSignal(r.errorState),r.userAriaDescribedBy]),gd(),ze(([[o,a],[s,l]])=>o!==s||a!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),r.ngControl&&r.ngControl.valueChanges&&!_a(r.ngField)&&(this._valueChanges=r.ngControl.valueChanges.pipe(Xe(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(t=>!t._isText),this._hasTextPrefix=!!this._prefixChildren.find(t=>t._isText),this._hasIconSuffix=!!this._suffixChildren.find(t=>!t._isText),this._hasTextSuffix=!!this._suffixChildren.find(t=>t._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),xr(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let t=this._unwrapMaybeSignal(this._control.focused);t&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!t&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",t),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",t)}_syncOutlineLabelOffset(){ji({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let t of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(t,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:t=>this._writeOutlinedLabelStyles(t())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=E(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(t){let r=this._control?.ngField||this._control?.ngControl;if(!r)return!1;if(_a(r)){let i=r();return t==="valid"?i.valid():t==="dirty"?i.dirty():t==="touched"?i.touched():t==="pending"?i.pending():t==="untouched"?!i.touched():t==="pristine"?!i.dirty():t==="invalid"?!i.valid():!1}else{let i=r;return t==="valid"?i.valid:t==="dirty"?i.dirty:t==="touched"?i.touched:t==="pending"?i.pending:t==="untouched"?i.untouched:t==="pristine"?i.pristine:t==="invalid"?i.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let t=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&t.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,a=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;o?t.push(o.id):this._hintLabel&&t.push(this._hintLabelId),a&&t.push(a.id)}else this._errorChildren&&t.push(...this._errorChildren.map(o=>o.id));let r=this._control.describedByIds,i;if(r){let o=this._describedByIds||t;i=t.concat(r.filter(a=>a&&!o.includes(a)))}else i=t;this._control.setDescribedByIds(i),this._describedByIds=t}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let t=this._iconPrefixContainer?.nativeElement,r=this._textPrefixContainer?.nativeElement,i=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=t?.getBoundingClientRect().width??0,s=r?.getBoundingClientRect().width??0,l=i?.getBoundingClientRect().width??0,c=o?.getBoundingClientRect().width??0,d=this._currentDirection==="rtl"?"-1":"1",u=`${a+s}px`,f=`calc(${d} * (${u} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,h=`var(--mat-mdc-form-field-label-transform, ${UN} translateX(${f}))`,y=a+s+l+c;return[h,y]}_writeOutlinedLabelStyles(t){if(t!==null){let[r,i]=t;this._floatingLabel&&(this._floatingLabel.element.style.transform=r),i!==null&&this._notchedOutline?._setMaxWidth(i)}}_isAttachedToDom(){let t=this._elementRef.nativeElement;if(t.getRootNode){let r=t.getRootNode();return r&&r!==t}return document.documentElement.contains(t)}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["iconPrefixContainer"],r=["textPrefixContainer"],i=["iconSuffixContainer"],o=["textSuffixContainer"],a=["textField"],s=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],l=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function c(L,ie){L&1&&pe(0,"span",21)}function d(L,ie){if(L&1&&(v(0,"label",20),ae(1,1),ve(2,c,1,0,"span",21),x()),L&2){let b=Te(2);Z("floating",b._shouldLabelFloat())("monitorResize",b._hasOutline())("id",b._labelId),be("for",b._control.disableAutomaticLabeling?null:b._control.id),I(2),_e(!b.hideRequiredMarker&&b._unwrapMaybeSignal(b._control.required)?2:-1)}}function u(L,ie){if(L&1&&ve(0,d,3,5,"label",20),L&2){let b=Te();_e(b._hasFloatingLabel()?0:-1)}}function p(L,ie){L&1&&pe(0,"div",7)}function f(L,ie){}function h(L,ie){if(L&1&&xt(0,f,0,0,"ng-template",13),L&2){Te(2);let b=wt(1);Z("ngTemplateOutlet",b)}}function y(L,ie){if(L&1&&(v(0,"div",9),ve(1,h,1,1,null,13),x()),L&2){let b=Te();Z("matFormFieldNotchedOutlineOpen",b._shouldLabelFloat()),I(),_e(b._forceDisplayInfixLabel()?-1:1)}}function w(L,ie){L&1&&(v(0,"div",10,2),ae(2,2),x())}function A(L,ie){L&1&&(v(0,"div",11,3),ae(2,3),x())}function z(L,ie){}function tt(L,ie){if(L&1&&xt(0,z,0,0,"ng-template",13),L&2){Te();let b=wt(1);Z("ngTemplateOutlet",b)}}function An(L,ie){L&1&&(v(0,"div",14,4),ae(2,4),x())}function Bt(L,ie){L&1&&(v(0,"div",15,5),ae(2,5),x())}function lr(L,ie){L&1&&pe(0,"div",16)}function cr(L,ie){L&1&&(v(0,"div",18),ae(1,6),x())}function Rn(L,ie){if(L&1&&(v(0,"mat-hint",22),H(1),x()),L&2){let b=Te(2);Z("id",b._hintLabelId),I(),jt(b.hintLabel)}}function St(L,ie){if(L&1&&(v(0,"div",19),ve(1,Rn,2,2,"mat-hint",22),ae(2,7),pe(3,"div",23),ae(4,8),x()),L&2){let b=Te();I(),_e(b.hintLabel?1:-1)}}return te({type:n,selectors:[["mat-form-field"]],contentQueries:function(ie,b,le){if(ie&1&&(Rl(le,b._labelChild,Na,5),er(le,Ta,5)(le,VN,5)(le,jN,5)(le,_C,5)(le,zp,5)),ie&2){Li();let Ze;de(Ze=ue())&&(b._formFieldControl=Ze.first),de(Ze=ue())&&(b._prefixChildren=Ze),de(Ze=ue())&&(b._suffixChildren=Ze),de(Ze=ue())&&(b._errorChildren=Ze),de(Ze=ue())&&(b._hintChildren=Ze)}},viewQuery:function(ie,b){if(ie&1&&(Pi(b._iconPrefixContainerSignal,t,5)(b._textPrefixContainerSignal,r,5)(b._iconSuffixContainerSignal,i,5)(b._textSuffixContainerSignal,o,5),Ct(a,5)(t,5)(r,5)(i,5)(o,5)(pC,5)(bC,5)(gC,5)),ie&2){Li(4);let le;de(le=ue())&&(b._textField=le.first),de(le=ue())&&(b._iconPrefixContainer=le.first),de(le=ue())&&(b._textPrefixContainer=le.first),de(le=ue())&&(b._iconSuffixContainer=le.first),de(le=ue())&&(b._textSuffixContainer=le.first),de(le=ue())&&(b._floatingLabel=le.first),de(le=ue())&&(b._notchedOutline=le.first),de(le=ue())&&(b._lineRipple=le.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(ie,b){ie&2&&se("mat-mdc-form-field-label-always-float",b._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",b._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",b._hasIconSuffix)("mat-form-field-invalid",b._unwrapMaybeSignal(b._control.errorState))("mat-form-field-disabled",b._unwrapMaybeSignal(b._control.disabled))("mat-form-field-autofilled",b._unwrapMaybeSignal(b._control.autofilled))("mat-form-field-appearance-fill",b.appearance=="fill")("mat-form-field-appearance-outline",b.appearance=="outline")("mat-form-field-hide-placeholder",b._hasFloatingLabel()&&!b._shouldLabelFloat())("mat-primary",b.color!=="accent"&&b.color!=="warn")("mat-accent",b.color==="accent")("mat-warn",b.color==="warn")("ng-untouched",b._shouldForward("untouched"))("ng-touched",b._shouldForward("touched"))("ng-pristine",b._shouldForward("pristine"))("ng-dirty",b._shouldForward("dirty"))("ng-valid",b._shouldForward("valid"))("ng-invalid",b._shouldForward("invalid"))("ng-pending",b._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[Ae([{provide:Aa,useExisting:n},{provide:xC,useExisting:n}])],ngContentSelectors:l,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(ie,b){if(ie&1&&(He(s),xt(0,u,1,1,"ng-template",null,0,qr),v(2,"div",6,1),Ee("click",function(Ze){return b._control.onContainerClick(Ze)}),ve(4,p,1,0,"div",7),v(5,"div",8),ve(6,y,2,2,"div",9),ve(7,w,3,0,"div",10),ve(8,A,3,0,"div",11),v(9,"div",12),ve(10,tt,1,1,null,13),ae(11),x(),ve(12,An,3,0,"div",14),ve(13,Bt,3,0,"div",15),x(),ve(14,lr,1,0,"div",16),x(),v(15,"div",17),ve(16,cr,2,0,"div",18)(17,St,5,1,"div",19),x()),ie&2){let le,Ze=b._unwrapMaybeSignal(b._control.disabled);I(2),se("mdc-text-field--filled",!b._hasOutline())("mdc-text-field--outlined",b._hasOutline())("mdc-text-field--no-label",!b._hasFloatingLabel())("mdc-text-field--disabled",Ze)("mdc-text-field--invalid",b._unwrapMaybeSignal(b._control.errorState)),I(2),_e(!b._hasOutline()&&!Ze?4:-1),I(2),_e(b._hasOutline()?6:-1),I(),_e(b._hasIconPrefix?7:-1),I(),_e(b._hasTextPrefix?8:-1),I(2),_e(!b._hasOutline()||b._forceDisplayInfixLabel()?10:-1),I(2),_e(b._hasTextSuffix?12:-1),I(),_e(b._hasIconSuffix?13:-1),I(),_e(b._hasOutline()?-1:14),I(),se("mat-mdc-form-field-subscript-dynamic-size",b.subscriptSizing==="dynamic");let YC=b._getSubscriptMessageType();I(),_e((le=YC)==="error"?16:le==="hint"?17:-1)}},dependencies:[pC,bC,Xo,gC,zp],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return n})();var Ac=(()=>{class n{isErrorState(t,r){return!!(t&&t.invalid&&(t.touched||r&&r.submitted))}isSignalErrorState(t){if(!t)return!1;let r=t().invalid(),i=t().touched();return r&&i}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var to=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(e,t,r,i,o){this._defaultMatcher=e,this._parentFormGroup=r,this._parentForm=i,this._stateChanges=o,t?je(t.field)&&!t.updateValueAndValidity?(this.formField=t,this.ngControl=null):(this.formField=null,this.ngControl=t):this.ngControl=this.formField=null}updateErrorState(){let e=this.errorState,t=this._getCurrentErrorState(this.matcher||this._defaultMatcher);t!==e&&(this.errorState=t,this._stateChanges.next())}_getCurrentErrorState(e){if(this.formField&&e?.isSignalErrorState)return e.isSignalErrorState(this.formField.field())??!1;let t=this._parentFormGroup||this._parentForm,r=this.ngControl?this.ngControl.control:null;return e?.isErrorState(r,t)??!1}};var $N=["button","checkbox","file","hidden","image","radio","range","reset","submit"],GN=new g("MAT_INPUT_CONFIG"),CC=(()=>{class n{_elementRef=m(F);_platform=m(Se);ngControl=m(ir,{optional:!0,self:!0});_autofillMonitor=m(uC);_ngZone=m(N);_formField=m(Aa,{optional:!0});_renderer=m(De);_uid=m(qe).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=m(GN,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new k;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=Ji(t),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(t){this._id=t||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(tn.required)??!1}set required(t){this._required=Ji(t)}_required;get type(){return this._type}set type(t){this._type=t||"text",this._validateType(),!this._isTextarea&&Ip().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(t){this._errorStateTracker.matcher=t}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(t){t!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(t):this._inputValueAccessor.value=t,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(t){this._readonly=Ji(t)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(t){this._errorStateTracker.errorState=t}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(t=>Ip().has(t));constructor(){let t=m(ma,{optional:!0}),r=m(pa,{optional:!0}),i=m(Ac),o=m(fC,{optional:!0,self:!0}),a=m(sr,{optional:!0,self:!0}),s=this._elementRef.nativeElement,l=s.nodeName.toLowerCase();o?je(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=s,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(s,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new to(i,a||this.ngControl,r,t,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=l==="select",this._isTextarea=l==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=s.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&Fe(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(t=>{this.autofilled=t.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(t){this._elementRef.nativeElement.focus(t)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(t){if(t!==this.focused){if(!this._isNativeSelect&&t&&this.disabled&&this.disabledInteractive){let r=this._elementRef.nativeElement;r.type==="number"?(r.type="text",r.setSelectionRange(0,0),r.type="number"):r.setSelectionRange(0,0)}this.focused=t,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let t=this._elementRef.nativeElement.value;this._previousNativeValue!==t&&(this._previousNativeValue=t,this.stateChanges.next())}_dirtyCheckPlaceholder(){let t=this._getPlaceholder();if(t!==this._previousPlaceholder){let r=this._elementRef.nativeElement;this._previousPlaceholder=t,t?r.setAttribute("placeholder",t):r.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){$N.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let t=this._elementRef.nativeElement.validity;return t&&t.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let t=this._elementRef.nativeElement,r=t.options[0];return this.focused||t.multiple||!this.empty||!!(t.selectedIndex>-1&&r&&r.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(t){let r=this._elementRef.nativeElement;t.length?r.setAttribute("aria-describedby",t.join(" ")):r.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let t=this._elementRef.nativeElement;return this._isNativeSelect&&(t.multiple||t.size>1)}_iOSKeyupListener=t=>{let r=t.target;!r.value&&r.selectionStart===0&&r.selectionEnd===0&&(r.setSelectionRange(1,1),r.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(r,i){r&1&&Ee("focus",function(){return i._focusChanged(!0)})("blur",function(){return i._focusChanged(!1)})("input",function(){return i._onInput()}),r&2&&(Vt("id",i.id)("disabled",i.disabled&&!i.disabledInteractive)("required",i.required),be("name",i.name||null)("readonly",i._getReadonlyAttribute())("aria-disabled",i.disabled&&i.disabledInteractive?"true":null)("aria-invalid",i.empty&&i.required?null:i.errorState)("aria-required",i.required)("id",i.id),se("mat-input-server",i._isServer)("mat-mdc-form-field-textarea-control",i._isInFormField&&i._isTextarea)("mat-mdc-form-field-input-control",i._isInFormField)("mat-mdc-input-disabled-interactive",i.disabledInteractive)("mdc-text-field__input",i._isInFormField)("mat-mdc-native-select-inline",i._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",K]},exportAs:["matInput"],features:[Ae([{provide:Ta,useExisting:n}]),Ye]})}return n})();var Ra=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new k;bulk={select:e=>this._select(e),deselect:e=>this._deselect(e),setSelection:e=>this._setSelection(e)};constructor(e=!1,t,r=!0,i){this._multiple=e,this._emitChanges=r,this.compareWith=i,t&&t.length&&(e?t.forEach(o=>this._markSelected(o)):this._markSelected(t[0]),this._selectedToEmit.length=0)}select(...e){return this._select(e)}deselect(...e){return this._deselect(e)}setSelection(...e){return this._setSelection(e)}toggle(e){return this.isSelected(e)?this.deselect(e):this.select(e)}clear(e=!0){this._unmarkAll();let t=this._hasQueuedChanges();return e&&this._emitChangeEvent(),t}isSelected(e){return this._selection.has(this._getConcreteValue(e))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(e){this._multiple&&this.selected&&this._selected.sort(e)}isMultipleSelection(){return this._multiple}_select(e){this._verifyValueAssignment(e),e.forEach(r=>this._markSelected(r));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}_deselect(e){this._verifyValueAssignment(e),e.forEach(r=>this._unmarkSelected(r));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}_setSelection(e){this._verifyValueAssignment(e);let t=this.selected,r=new Set(e.map(o=>this._getConcreteValue(o)));e.forEach(o=>this._markSelected(o)),t.filter(o=>!r.has(this._getConcreteValue(o,r))).forEach(o=>this._unmarkSelected(o));let i=this._hasQueuedChanges();return this._emitChangeEvent(),i}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(e){e=this._getConcreteValue(e),this.isSelected(e)||(this._multiple||this._unmarkAll(),this.isSelected(e)||this._selection.add(e),this._emitChanges&&this._selectedToEmit.push(e))}_unmarkSelected(e){e=this._getConcreteValue(e),this.isSelected(e)&&(this._selection.delete(e),this._emitChanges&&this._deselectedToEmit.push(e))}_unmarkAll(){this.isEmpty()||this._selection.forEach(e=>this._unmarkSelected(e))}_verifyValueAssignment(e){e.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(e,t){if(this.compareWith){t=t??this._selection;for(let r of t)if(this.compareWith(e,r))return r;return e}else return e}};var wC=20,Gp=(()=>{class n{_ngZone=m(N);_platform=m(Se);_renderer=m(Re).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new k;_scrolledCount=0;scrollContainers=new Map;register(t){this.scrollContainers.has(t)||this.scrollContainers.set(t,t.elementScrolled().subscribe(()=>this._scrolled.next(t)))}deregister(t){let r=this.scrollContainers.get(t);r&&(r.unsubscribe(),this.scrollContainers.delete(t))}scrolled(t=wC){return this._platform.isBrowser?new j(r=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let i=t>0?this._scrolled.pipe(fs(t)).subscribe(r):this._scrolled.subscribe(r);return this._scrolledCount++,()=>{i.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):_r()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((t,r)=>this.deregister(r)),this._scrolled.complete()}ancestorScrolled(t,r){let i=this.getAncestorScrollContainers(t);return this.scrolled(r).pipe(ze(o=>!o||i.indexOf(o)>-1))}getAncestorScrollContainers(t){let r=[];return this.scrollContainers.forEach((i,o)=>{this._targetContainsElement(o,t)&&r.push(o)}),r}_targetContainsElement(t,r){let i=dt(r),o=t.getElementRef().nativeElement;do if(i==o)return!0;while(i=i.parentElement);return!1}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var DC=20,no=(()=>{class n{_platform=m(Se);_listeners;_viewportSize=null;_change=new k;_document=m($);constructor(){let t=m(N),r=m(Re).createRenderer(null,null);t.runOutsideAngular(()=>{if(this._platform.isBrowser){let i=o=>this._change.next(o);this._listeners=[r.listen("window","resize",i),r.listen("window","orientationchange",i)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(t=>t()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let t={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),t}getViewportRect(){let t=this.getViewportScrollPosition(),{width:r,height:i}=this.getViewportSize();return{top:t.top,left:t.left,bottom:t.top+i,right:t.left+r,height:i,width:r}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let t=this._document,r=this._getWindow(),i=t.documentElement,o=i.getBoundingClientRect(),a=-o.top||t.body?.scrollTop||r.scrollY||i.scrollTop||0,s=-o.left||t.body?.scrollLeft||r.scrollX||i.scrollLeft||0;return{top:a,left:s}}change(t=DC){return t>0?this._change.pipe(fs(t)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let t=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:t.innerWidth,height:t.innerHeight}:{width:0,height:0}}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var Oa=class{_attachedHost=null;attach(e){return this._attachedHost=e,e.attach(this)}detach(){let e=this._attachedHost;e!=null&&(this._attachedHost=null,e.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(e){this._attachedHost=e}},Wp=class extends Oa{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(e,t,r,i,o,a){super(),this.component=e,this.viewContainerRef=t,this.injector=r,this.projectableNodes=i,this.bindings=o||null,this.directives=a||null}},Fa=class extends Oa{templateRef;viewContainerRef;context;injector;constructor(e,t,r,i){super(),this.templateRef=e,this.viewContainerRef=t,this.context=r,this.injector=i}get origin(){return this.templateRef.elementRef}attach(e,t=this.context){return this.context=t,super.attach(e)}detach(){return this.context=void 0,super.detach()}},qp=class extends Oa{element;constructor(e){super(),this.element=e instanceof F?e.nativeElement:e}},Yp=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(e){if(e instanceof Wp)return this._attachedPortal=e,this.attachComponentPortal(e);if(e instanceof Fa)return this._attachedPortal=e,this.attachTemplatePortal(e);if(this.attachDomPortal&&e instanceof qp)return this._attachedPortal=e,this.attachDomPortal(e)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(e){this._disposeFn=e}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},Rc=class extends Yp{outletElement;_appRef;_defaultInjector;constructor(e,t,r){super(),this.outletElement=e,this._appRef=t,this._defaultInjector=r}attachComponentPortal(e){let t;if(e.viewContainerRef){let r=e.injector||e.viewContainerRef.injector,i=r.get(Ur,null,{optional:!0})||void 0;t=e.viewContainerRef.createComponent(e.component,{index:e.viewContainerRef.length,injector:r,ngModuleRef:i,projectableNodes:e.projectableNodes||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0}),this.setDisposeFn(()=>t.destroy())}else{let r=this._appRef,i=e.injector||this._defaultInjector||V.NULL,o=i.get(Oe,r.injector);t=Ll(e.component,{elementInjector:i,environmentInjector:o,projectableNodes:e.projectableNodes||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0}),r.attachView(t.hostView),this.setDisposeFn(()=>{r.viewCount>0&&r.detachView(t.hostView),t.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(t)),this._attachedPortal=e,t}attachTemplatePortal(e){let t=e.viewContainerRef,r=t.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return r.rootNodes.forEach(i=>this.outletElement.appendChild(i)),r.detectChanges(),this.setDisposeFn(()=>{let i=t.indexOf(r);i!==-1&&t.remove(i)}),this._attachedPortal=e,r}attachDomPortal=e=>{let t=e.element;t.parentNode;let r=this.outletElement.ownerDocument.createComment("dom-portal");t.parentNode.insertBefore(r,t),this.outletElement.appendChild(t),this._attachedPortal=e,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(t,r)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(e){return e.hostView.rootNodes[0]}};var Oc=class{enable(){}disable(){}attach(){}};function Zp(n,e){return e.some(t=>{let r=n.bottom<t.top,i=n.top>t.bottom,o=n.right<t.left,a=n.left>t.right;return r||i||o||a})}function EC(n,e){return e.some(t=>{let r=n.top<t.top,i=n.bottom>t.bottom,o=n.left<t.left,a=n.right>t.right;return r||i||o||a})}function jc(n,e){return new Fc(n.get(Gp),n.get(no),n.get(N),e)}var Fc=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(e,t,r,i){this._scrollDispatcher=e,this._viewportRuler=t,this._ngZone=r,this._config=i}attach(e){this._overlayRef,this._overlayRef=e}enable(){if(!this._scrollSubscription){let e=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(e).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let t=this._overlayRef.overlayElement.getBoundingClientRect(),{width:r,height:i}=this._viewportRuler.getViewportSize();Zp(t,[{width:r,height:i,bottom:i,right:r,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}};var Pa=class{positionStrategy;scrollStrategy=new Oc;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(e){if(e){let t=Object.keys(e);for(let r of t)e[r]!==void 0&&(this[r]=e[r])}}};var Pc=class{connectionPair;scrollableViewProperties;constructor(e,t){this.connectionPair=e,this.scrollableViewProperties=t}};var TC=(()=>{class n{_attachedOverlays=[];_document=m($);_isAttached=!1;ngOnDestroy(){this.detach()}add(t){this.remove(t),this._attachedOverlays.push(t)}remove(t){let r=this._attachedOverlays.indexOf(t);r>-1&&this._attachedOverlays.splice(r,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(t,r,i){return i.observers.length<1?!1:t.eventPredicate?t.eventPredicate(r):!0}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})(),AC=(()=>{class n extends TC{_ngZone=m(N);_renderer=m(Re).createRenderer(null,null);_cleanupKeydown;add(t){super.add(t),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=t=>{let r=this._attachedOverlays;for(let i=r.length-1;i>-1;i--){let o=r[i];if(this.canReceiveEvent(o,t,o._keydownEvents)){this._ngZone.run(()=>o._keydownEvents.next(t));break}}};static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})(),RC=(()=>{class n extends TC{_platform=m(Se);_ngZone=m(N);_renderer=m(Re).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(t){if(super.add(t),!this._isAttached){let r=this._document.body,i={capture:!0},o=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[o.listen(r,"pointerdown",this._pointerDownListener,i),o.listen(r,"click",this._clickListener,i),o.listen(r,"auxclick",this._clickListener,i),o.listen(r,"contextmenu",this._clickListener,i)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=r.style.cursor,r.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(t=>t()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=t=>{this._pointerDownEventTarget=We(t)};_clickListener=t=>{let r=We(t),i=t.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:r;this._pointerDownEventTarget=null;let o=this._attachedOverlays.slice();for(let a=o.length-1;a>-1;a--){let s=o[a],l=s._outsidePointerEvents;if(!(!s.hasAttached()||!this.canReceiveEvent(s,t,l))){if(SC(s.overlayElement,r)||SC(s.overlayElement,i))break;this._ngZone?this._ngZone.run(()=>l.next(t)):l.next(t)}}};static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();function SC(n,e){let t=typeof ShadowRoot<"u"&&ShadowRoot,r=e;for(;r;){if(r===n)return!0;r=t&&r instanceof ShadowRoot?r.host:r.parentNode}return!1}var OC=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(r,i){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return n})(),FC=(()=>{class n{_platform=m(Se);_containerElement;_document=m($);_styleLoader=m(Je);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t="cdk-overlay-container";if(this._platform.isBrowser||Sp()){let i=this._document.querySelectorAll(`.${t}[platform="server"], .${t}[platform="test"]`);for(let o=0;o<i.length;o++)i[o].remove()}let r=this._document.createElement("div");r.classList.add(t),Sp()?r.setAttribute("platform","test"):this._platform.isBrowser||r.setAttribute("platform","server"),this._document.body.appendChild(r),this._containerElement=r}_loadStyles(){this._styleLoader.load(OC)}static \u0275fac=function(r){return new(r||n)};static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})(),Xp=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(e,t,r,i){this._renderer=t,this._ngZone=r,this.element=e.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=t.listen(this.element,"click",i)}detach(){this._ngZone.runOutsideAngular(()=>{let e=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(e,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),e.style.pointerEvents="none",e.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Qp(n){return n&&n.nodeType===1}var Kp=O([]),Lc=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new k;_attachments=new k;_detachments=new k;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new k;_outsidePointerEvents=new k;_afterNextRenderRef;constructor(e,t,r,i,o,a,s,l,c,d=!1,u,p){this._portalOutlet=e,this._host=t,this._pane=r,this._config=i,this._ngZone=o,this._keyboardDispatcher=a,this._document=s,this._location=l,this._outsideClickDispatcher=c,this._animationsDisabled=d,this._injector=u,this._renderer=p,i.scrollStrategy&&(this._scrollStrategy=i.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=i.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(e){if(this._disposed)return null;this._attachHost();let t=this._portalOutlet.attach(e);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),D(()=>{Kp.update(r=>r.includes(this)?r:[...r,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Xt(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation==="pop-state"){let r=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>r.unsubscribe()}else this._config.disposeOnNavigation==="url-change"&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof t?.onDestroy=="function"&&t.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),t}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let e=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),D(()=>{Kp.update(t=>t.filter(r=>r!==this))}),e}dispose(){if(this._disposed)return;let e=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,e&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,D(()=>{Kp.update(t=>t.filter(r=>r!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(e){e!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=e,this.hasAttached()&&(e.attach(this),this.updatePosition()))}updateSize(e){this._config=C(C({},this._config),e),this._updateElementSize()}setDirection(e){this._config=q(C({},this._config),{direction:e}),this._updateElementDirection()}addPanelClass(e){this._pane&&this._toggleClasses(this._pane,e,!0)}removePanelClass(e){this._pane&&this._toggleClasses(this._pane,e,!1)}getDirection(){let e=this._config.direction;return e?typeof e=="string"?e:e.value:"ltr"}updateScrollStrategy(e){e!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=e,this.hasAttached()&&(e.attach(this),e.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let e=this._pane.style;e.width=Pe(this._config.width),e.height=Pe(this._config.height),e.minWidth=Pe(this._config.minWidth),e.minHeight=Pe(this._config.minHeight),e.maxWidth=Pe(this._config.maxWidth),e.maxHeight=Pe(this._config.maxHeight)}_togglePointerEvents(e){this._pane.style.pointerEvents=e?"":"none"}_attachHost(){if(!this._host.parentElement){let e=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Qp(e)?e.after(this._host):e?.type==="parent"?e.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let e="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new Xp(this._document,this._renderer,this._ngZone,t=>{this._backdropClick.next(t)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(e))}):this._backdropRef.element.classList.add(e)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(e,t,r){let i=Cp(t||[]).filter(o=>!!o);i.length&&(r?e.classList.add(...i):e.classList.remove(...i))}_detachContentWhenEmpty(){let e=!1;try{this._detachContentAfterRenderRef=Xt(()=>{e=!0,this._detachContent()},{injector:this._injector})}catch(t){if(e)throw t;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let e=this._scrollStrategy;e?.disable(),e?.detach?.()}},IC="cdk-overlay-connected-position-bounding-box",WN=/([A-Za-z%]+)$/;function PC(n,e){return new Vc(e,n.get(no),n.get($),n.get(Se),n.get(FC))}var Vc=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new k;_resizeSubscription=ne.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(e,t,r,i,o){this._viewportRuler=t,this._document=r,this._platform=i,this._overlayContainer=o,this.setOrigin(e)}attach(e){this._overlayRef&&this._overlayRef,this._validatePositions(),e.hostElement.classList.add(IC),this._overlayRef=e,this._boundingBox=e.hostElement,this._pane=e.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let e=this._originRect,t=this._overlayRect,r=this._viewportRect,i=this._containerRect,o=[],a;for(let s of this._preferredPositions){let l=this._getOriginPoint(e,i,s),c=this._getOverlayPoint(l,t,s),d=this._getOverlayFit(c,t,r,s);if(d.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(s,l);return}if(this._canFitWithFlexibleDimensions(d,c,r)){o.push({position:s,origin:l,overlayRect:t,boundingBoxRect:this._calculateBoundingBoxRect(l,s)});continue}(!a||a.overlayFit.visibleArea<d.visibleArea)&&(a={overlayFit:d,overlayPoint:c,originPoint:l,position:s,overlayRect:t})}if(o.length){let s=null,l=-1;for(let c of o){let d=c.boundingBoxRect.width*c.boundingBoxRect.height*(c.position.weight||1);d>l&&(l=d,s=c)}this._isPushed=!1,this._applyPosition(s.position,s.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(a.position,a.originPoint);return}this._applyPosition(a.position,a.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&ri(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(IC),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let e=this._lastPosition;e?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(e,this._getOriginPoint(this._originRect,this._containerRect,e))):this.apply()}withScrollableContainers(e){return this._scrollables=e,this}withPositions(e){return this._preferredPositions=e,e.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(e){return this._viewportMargin=e,this}withFlexibleDimensions(e=!0){return this._hasFlexibleDimensions=e,this}withGrowAfterOpen(e=!0){return this._growAfterOpen=e,this}withPush(e=!0){return this._canPush=e,this}withLockedPosition(e=!0){return this._positionLocked=e,this}setOrigin(e){return this._origin=e,this}withDefaultOffsetX(e){return this._offsetX=e,this}withDefaultOffsetY(e){return this._offsetY=e,this}withTransformOriginOn(e){return this._transformOriginSelector=e,this}withPopoverLocation(e){return this._popoverLocation=e,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof F?this._origin.nativeElement:Qp(this._origin)?this._origin:null}_getOriginPoint(e,t,r){let i;if(r.originX=="center")i=e.left+e.width/2;else{let a=this._isRtl()?e.right:e.left,s=this._isRtl()?e.left:e.right;i=r.originX=="start"?a:s}t.left<0&&(i-=t.left);let o;return r.originY=="center"?o=e.top+e.height/2:o=r.originY=="top"?e.top:e.bottom,t.top<0&&(o-=t.top),{x:i,y:o}}_getOverlayPoint(e,t,r){let i;r.overlayX=="center"?i=-t.width/2:r.overlayX==="start"?i=this._isRtl()?-t.width:0:i=this._isRtl()?0:-t.width;let o;return r.overlayY=="center"?o=-t.height/2:o=r.overlayY=="top"?0:-t.height,{x:e.x+i,y:e.y+o}}_getOverlayFit(e,t,r,i){let o=MC(t),{x:a,y:s}=e,l=this._getOffset(i,"x"),c=this._getOffset(i,"y");l&&(a+=l),c&&(s+=c);let d=0-a,u=a+o.width-r.width,p=0-s,f=s+o.height-r.height,h=this._subtractOverflows(o.width,d,u),y=this._subtractOverflows(o.height,p,f),w=h*y;return{visibleArea:w,isCompletelyWithinViewport:o.width*o.height===w,fitsInViewportVertically:y===o.height,fitsInViewportHorizontally:h==o.width}}_canFitWithFlexibleDimensions(e,t,r){if(this._hasFlexibleDimensions){let i=r.bottom-t.y,o=r.right-t.x,a=kC(this._overlayRef.getConfig().minHeight),s=kC(this._overlayRef.getConfig().minWidth),l=e.fitsInViewportVertically||a!=null&&a<=i,c=e.fitsInViewportHorizontally||s!=null&&s<=o;return l&&c}return!1}_pushOverlayOnScreen(e,t,r){if(this._previousPushAmount&&this._positionLocked)return{x:e.x+this._previousPushAmount.x,y:e.y+this._previousPushAmount.y};let i=MC(t),o=this._viewportRect,a=Math.max(e.x+i.width-o.width,0),s=Math.max(e.y+i.height-o.height,0),l=Math.max(o.top-r.top-e.y,0),c=Math.max(o.left-r.left-e.x,0),d=0,u=0;return i.width<=o.width?d=c||-a:d=e.x<this._getViewportMarginStart()?o.left-r.left-e.x:0,i.height<=o.height?u=l||-s:u=e.y<this._getViewportMarginTop()?o.top-r.top-e.y:0,this._previousPushAmount={x:d,y:u},{x:e.x+d,y:e.y+u}}_applyPosition(e,t){if(this._setTransformOrigin(e),this._setOverlayElementStyles(t,e),this._setBoundingBoxStyles(t,e),e.panelClass&&this._addPanelClasses(e.panelClass),this._positionChanges.observers.length){let r=this._getScrollVisibility();if(e!==this._lastPosition||!this._lastScrollVisibility||!qN(this._lastScrollVisibility,r)){let i=new Pc(e,r);this._positionChanges.next(i)}this._lastScrollVisibility=r}this._lastPosition=e,this._isInitialRender=!1}_setTransformOrigin(e){if(!this._transformOriginSelector)return;let t=this._boundingBox.querySelectorAll(this._transformOriginSelector),r,i=e.overlayY;e.overlayX==="center"?r="center":this._isRtl()?r=e.overlayX==="start"?"right":"left":r=e.overlayX==="start"?"left":"right";for(let o=0;o<t.length;o++)t[o].style.transformOrigin=`${r} ${i}`}_calculateBoundingBoxRect(e,t){let r=this._viewportRect,i=this._isRtl(),o,a,s;if(t.overlayY==="top")a=e.y,o=r.height-a+this._getViewportMarginBottom();else if(t.overlayY==="bottom")s=r.height-e.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),o=r.height-s+this._getViewportMarginTop();else{let f=Math.min(r.bottom-e.y+r.top,e.y),h=this._lastBoundingBoxSize.height;o=f*2,a=e.y-f,o>h&&!this._isInitialRender&&!this._growAfterOpen&&(a=e.y-h/2)}let l=t.overlayX==="start"&&!i||t.overlayX==="end"&&i,c=t.overlayX==="end"&&!i||t.overlayX==="start"&&i,d,u,p;if(c)p=r.width-e.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),d=e.x-this._getViewportMarginStart();else if(l)u=e.x,d=r.right-e.x-this._getViewportMarginEnd();else{let f=Math.min(r.right-e.x+r.left,e.x),h=this._lastBoundingBoxSize.width;d=f*2,u=e.x-f,d>h&&!this._isInitialRender&&!this._growAfterOpen&&(u=e.x-h/2)}return{top:a,left:u,bottom:s,right:p,width:d,height:o}}_setBoundingBoxStyles(e,t){let r=this._calculateBoundingBoxRect(e,t);!this._isInitialRender&&!this._growAfterOpen&&(r.height=Math.min(r.height,this._lastBoundingBoxSize.height),r.width=Math.min(r.width,this._lastBoundingBoxSize.width));let i={};if(this._hasExactPosition())i.top=i.left="0",i.bottom=i.right="auto",i.maxHeight=i.maxWidth="",i.width=i.height="100%";else{let o=this._overlayRef.getConfig().maxHeight,a=this._overlayRef.getConfig().maxWidth;i.width=Pe(r.width),i.height=Pe(r.height),i.top=Pe(r.top)||"auto",i.bottom=Pe(r.bottom)||"auto",i.left=Pe(r.left)||"auto",i.right=Pe(r.right)||"auto",t.overlayX==="center"?i.alignItems="center":i.alignItems=t.overlayX==="end"?"flex-end":"flex-start",t.overlayY==="center"?i.justifyContent="center":i.justifyContent=t.overlayY==="bottom"?"flex-end":"flex-start",o&&(i.maxHeight=Pe(o)),a&&(i.maxWidth=Pe(a))}this._lastBoundingBoxSize=r,ri(this._boundingBox.style,i)}_resetBoundingBoxStyles(){ri(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""})}_resetOverlayElementStyles(){ri(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""})}_setOverlayElementStyles(e,t){let r={},i=this._hasExactPosition(),o=this._hasFlexibleDimensions,a=this._overlayRef.getConfig();if(i){let d=this._viewportRuler.getViewportScrollPosition();ri(r,this._getExactOverlayY(t,e,d)),ri(r,this._getExactOverlayX(t,e,d))}else r.position="static";let s="",l=this._getOffset(t,"x"),c=this._getOffset(t,"y");l&&(s+=`translateX(${l}px) `),c&&(s+=`translateY(${c}px)`),r.transform=s.trim(),a.maxHeight&&(i?r.maxHeight=Pe(a.maxHeight):o&&(r.maxHeight="")),a.maxWidth&&(i?r.maxWidth=Pe(a.maxWidth):o&&(r.maxWidth="")),ri(this._pane.style,r)}_getExactOverlayY(e,t,r){let i={top:"",bottom:""},o=this._getOverlayPoint(t,this._overlayRect,e);if(this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,r)),e.overlayY==="bottom"){let a=this._document.documentElement.clientHeight;i.bottom=`${a-(o.y+this._overlayRect.height)}px`}else i.top=Pe(o.y);return i}_getExactOverlayX(e,t,r){let i={left:"",right:""},o=this._getOverlayPoint(t,this._overlayRect,e);this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,r));let a;if(this._isRtl()?a=e.overlayX==="end"?"left":"right":a=e.overlayX==="end"?"right":"left",a==="right"){let s=this._document.documentElement.clientWidth;i.right=`${s-(o.x+this._overlayRect.width)}px`}else i.left=Pe(o.x);return i}_getScrollVisibility(){let e=this._getOriginRect(),t=this._pane.getBoundingClientRect(),r=this._scrollables.map(i=>i.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:EC(e,r),isOriginOutsideView:Zp(e,r),isOverlayClipped:EC(t,r),isOverlayOutsideView:Zp(t,r)}}_subtractOverflows(e,...t){return t.reduce((r,i)=>r-Math.max(i,0),e)}_getNarrowedViewportRect(){let e=this._document.documentElement.clientWidth,t=this._document.documentElement.clientHeight,r=this._viewportRuler.getViewportScrollPosition();return{top:r.top+this._getViewportMarginTop(),left:r.left+this._getViewportMarginStart(),right:r.left+e-this._getViewportMarginEnd(),bottom:r.top+t-this._getViewportMarginBottom(),width:e-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:t-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(e,t){return t==="x"?e.offsetX==null?this._offsetX:e.offsetX:e.offsetY==null?this._offsetY:e.offsetY}_validatePositions(){}_addPanelClasses(e){this._pane&&Cp(e).forEach(t=>{t!==""&&this._appliedPanelClasses.indexOf(t)===-1&&(this._appliedPanelClasses.push(t),this._pane.classList.add(t))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(e=>{this._pane.classList.remove(e)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let e=this._origin;if(e instanceof F)return e.nativeElement.getBoundingClientRect();if(e instanceof Element)return e.getBoundingClientRect();let t=e.width||0,r=e.height||0;return{top:e.y,bottom:e.y+r,left:e.x,right:e.x+t,height:r,width:t}}_getContainerRect(){let e=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",t=this._overlayContainer.getContainerElement();e&&(t.style.display="block");let r=t.getBoundingClientRect();return e&&(t.style.display=""),r}};function ri(n,e){for(let t in e)Object.hasOwn(e,t)&&(n[t]=e[t]);return n}function kC(n){if(typeof n!="number"&&n!=null){let[e,t]=n.split(WN);return!t||t==="px"?parseFloat(e):null}return n||null}function MC(n){return{top:Math.floor(n.top),right:Math.floor(n.right),bottom:Math.floor(n.bottom),left:Math.floor(n.left),width:Math.floor(n.width),height:Math.floor(n.height)}}function qN(n,e){return n===e?!0:n.isOriginClipped===e.isOriginClipped&&n.isOriginOutsideView===e.isOriginOutsideView&&n.isOverlayClipped===e.isOverlayClipped&&n.isOverlayOutsideView===e.isOverlayOutsideView}var La=new g("OVERLAY_DEFAULT_CONFIG");function LC(n,e){n.get(Je).load(OC);let t=n.get(FC),r=n.get($),i=n.get(qe),o=n.get(Lt),a=n.get(an),s=n.get(De,null,{optional:!0})||n.get(Re).createRenderer(null,null),l=new Pa(e),c=n.get(La,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||a.value,!r.body||!("showPopover"in r.body)?l.usePopover=!1:l.usePopover=e?.usePopover??c;let d=r.createElement("div"),u=r.createElement("div");d.id=i.getId("cdk-overlay-"),d.classList.add("cdk-overlay-pane"),u.appendChild(d),l.usePopover&&(u.setAttribute("popover","manual"),u.classList.add("cdk-overlay-popover"));let p=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return Qp(p)?p.after(u):p?.type==="parent"?p.element.appendChild(u):t.getContainerElement().appendChild(u),new Lc(new Rc(d,o,n),u,d,l,n.get(N),n.get(AC),r,n.get(jl),n.get(RC),e?.disableAnimations??n.get(ko,null,{optional:!0})==="NoopAnimations",n.get(Oe),s)}var YN=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"}],KN=new g("cdk-connected-overlay-scroll-strategy",{providedIn:"root",factory:()=>{let n=m(V);return()=>jc(n)}}),ro=(()=>{class n{elementRef=m(F);static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["","cdk-overlay-origin",""],["","overlay-origin",""],["","cdkOverlayOrigin",""]],exportAs:["cdkOverlayOrigin"]})}return n})(),VC=new g("cdk-connected-overlay-default-config"),Bc=(()=>{class n{_dir=m(an,{optional:!0});_injector=m(V);_overlayRef;_templatePortal;_backdropSubscription=ne.EMPTY;_attachSubscription=ne.EMPTY;_detachSubscription=ne.EMPTY;_positionSubscription=ne.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=m(KN);_ngZone=m(N);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(t){this._offsetX=t,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(t){this._offsetY=t,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(t){typeof t!="string"&&this._assignConfig(t)}backdropClick=new ee;positionChange=new ee;attach=new ee;detach=new ee;overlayKeydown=new ee;overlayOutsideClick=new ee;constructor(){let t=m(Zn),r=m(Qt),i=m(VC,{optional:!0}),o=m(La,{optional:!0});this.usePopover=o?.usePopover===!1?null:"global",this._templatePortal=new Fa(t,r),this.scrollStrategy=this._scrollStrategyFactory(),i&&this._assignConfig(i)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:"ltr"}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(t){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),t.origin&&this.open&&this._position.apply()),t.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=YN);let t=this._overlayRef=LC(this._injector,this._buildConfig());this._attachSubscription=t.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=t.detachments().subscribe(()=>this.detach.emit()),t.keydownEvents().subscribe(r=>{this.overlayKeydown.next(r),r.keyCode===27&&!this.disableClose&&!on(r)&&(r.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(r=>{let i=this._getOriginElement(),o=We(r);(!i||i!==o&&!i.contains(o))&&this.overlayOutsideClick.next(r)})}_buildConfig(){let t=this._position=this.positionStrategy||this._createPositionStrategy(),r=new Pa({direction:this._dir||"ltr",positionStrategy:t,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(r.height=this.height),(this.minWidth||this.minWidth===0)&&(r.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(r.minHeight=this.minHeight),this.backdropClass&&(r.backdropClass=this.backdropClass),this.panelClass&&(r.panelClass=this.panelClass),r}_updatePositionStrategy(t){let r=this.positions.map(i=>({originX:i.originX,originY:i.originY,overlayX:i.overlayX,overlayY:i.overlayY,offsetX:i.offsetX||this.offsetX,offsetY:i.offsetY||this.offsetY,panelClass:i.panelClass||void 0}));return t.setOrigin(this._getOrigin()).withPositions(r).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?"global":this.usePopover)}_createPositionStrategy(){let t=PC(this._injector,this._getOrigin());return this._updatePositionStrategy(t),t}_getOrigin(){return this.origin instanceof ro?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof ro?this.origin.elementRef.nativeElement:this.origin instanceof F?this.origin.nativeElement:typeof Element<"u"&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let t=this._overlayRef;t.getConfig().hasBackdrop=this.hasBackdrop,t.updateSize({width:this._getWidth()}),t.hasAttached()||t.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=t.backdropClick().subscribe(r=>this.backdropClick.emit(r)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(_d(()=>this.positionChange.observers.length>0)).subscribe(r=>{this._ngZone.run(()=>this.positionChange.emit(r)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(t){this.origin=t.origin??this.origin,this.positions=t.positions??this.positions,this.positionStrategy=t.positionStrategy??this.positionStrategy,this.offsetX=t.offsetX??this.offsetX,this.offsetY=t.offsetY??this.offsetY,this.width=t.width??this.width,this.height=t.height??this.height,this.minWidth=t.minWidth??this.minWidth,this.minHeight=t.minHeight??this.minHeight,this.backdropClass=t.backdropClass??this.backdropClass,this.panelClass=t.panelClass??this.panelClass,this.viewportMargin=t.viewportMargin??this.viewportMargin,this.scrollStrategy=t.scrollStrategy??this.scrollStrategy,this.disableClose=t.disableClose??this.disableClose,this.transformOriginSelector=t.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=t.hasBackdrop??this.hasBackdrop,this.lockPosition=t.lockPosition??this.lockPosition,this.flexibleDimensions=t.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=t.growAfterOpen??this.growAfterOpen,this.push=t.push??this.push,this.disposeOnNavigation=t.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=t.usePopover??this.usePopover,this.matchWidth=t.matchWidth??this.matchWidth}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["","cdk-connected-overlay",""],["","connected-overlay",""],["","cdkConnectedOverlay",""]],inputs:{origin:[0,"cdkConnectedOverlayOrigin","origin"],positions:[0,"cdkConnectedOverlayPositions","positions"],positionStrategy:[0,"cdkConnectedOverlayPositionStrategy","positionStrategy"],offsetX:[0,"cdkConnectedOverlayOffsetX","offsetX"],offsetY:[0,"cdkConnectedOverlayOffsetY","offsetY"],width:[0,"cdkConnectedOverlayWidth","width"],height:[0,"cdkConnectedOverlayHeight","height"],minWidth:[0,"cdkConnectedOverlayMinWidth","minWidth"],minHeight:[0,"cdkConnectedOverlayMinHeight","minHeight"],backdropClass:[0,"cdkConnectedOverlayBackdropClass","backdropClass"],panelClass:[0,"cdkConnectedOverlayPanelClass","panelClass"],viewportMargin:[0,"cdkConnectedOverlayViewportMargin","viewportMargin"],scrollStrategy:[0,"cdkConnectedOverlayScrollStrategy","scrollStrategy"],open:[0,"cdkConnectedOverlayOpen","open"],disableClose:[0,"cdkConnectedOverlayDisableClose","disableClose"],transformOriginSelector:[0,"cdkConnectedOverlayTransformOriginOn","transformOriginSelector"],hasBackdrop:[2,"cdkConnectedOverlayHasBackdrop","hasBackdrop",K],lockPosition:[2,"cdkConnectedOverlayLockPosition","lockPosition",K],flexibleDimensions:[2,"cdkConnectedOverlayFlexibleDimensions","flexibleDimensions",K],growAfterOpen:[2,"cdkConnectedOverlayGrowAfterOpen","growAfterOpen",K],push:[2,"cdkConnectedOverlayPush","push",K],disposeOnNavigation:[2,"cdkConnectedOverlayDisposeOnNavigation","disposeOnNavigation",t=>t==="url-change"||t==="pop-state"?t:K(t)],usePopover:[0,"cdkConnectedOverlayUsePopover","usePopover"],matchWidth:[2,"cdkConnectedOverlayMatchWidth","matchWidth",K],_config:[0,"cdkConnectedOverlay","_config"]},outputs:{backdropClick:"backdropClick",positionChange:"positionChange",attach:"attach",detach:"detach",overlayKeydown:"overlayKeydown",overlayOutsideClick:"overlayOutsideClick"},exportAs:["cdkConnectedOverlay"],features:[Ye]})}return n})();var jC=(()=>{class n{_animationsDisabled=et();state="unchecked";disabled=!1;appearance="full";static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(r,i){r&2&&se("mat-pseudo-checkbox-indeterminate",i.state==="indeterminate")("mat-pseudo-checkbox-checked",i.state==="checked")("mat-pseudo-checkbox-disabled",i.disabled)("mat-pseudo-checkbox-minimal",i.appearance==="minimal")("mat-pseudo-checkbox-full",i.appearance==="full")("_mat-animation-noopable",i._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(r,i){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return n})();var eh=new g("MAT_OPTION_PARENT_COMPONENT"),th=new g("MatOptgroup");var Jp=class{source;isUserInput;constructor(e,t=!1){this.source=e,this.isUserInput=t}},Va=(()=>{class n{_element=m(F);_changeDetectorRef=m(lt);_parent=m(eh,{optional:!0});group=m(th,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue="";get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=m(qe).getId("mat-option-");get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(t){this._disabled.set(t)}_disabled=O(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new ee;_text;_stateChanges=new k;constructor(){let t=m(Je);t.load(eo),t.load(xp),this._signalDisableRipple=!!this._parent&&je(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||"").trim()}select(t=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}deselect(t=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}focus(t,r){let i=this._getHostElement();typeof i.focus=="function"&&i.focus(r)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!on(t)&&(this._selectViaInteraction(),t.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let t=this.viewValue;t!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=t)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(t=!1){this.onSelectionChange.emit(new Jp(this,t))}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["text"],r=[[["mat-icon"]],"*"],i=["mat-icon","*"];function o(l,c){if(l&1&&pe(0,"mat-pseudo-checkbox",1),l&2){let d=Te();Z("disabled",d.disabled)("state",d.selected?"checked":"unchecked")}}function a(l,c){if(l&1&&pe(0,"mat-pseudo-checkbox",3),l&2){let d=Te();Z("disabled",d.disabled)}}function s(l,c){if(l&1&&(v(0,"span",4),H(1),x()),l&2){let d=Te();I(),Ko("(",d.group.label,")")}}return te({type:n,selectors:[["mat-option"]],viewQuery:function(c,d){if(c&1&&Ct(t,7),c&2){let u;de(u=ue())&&(d._text=u.first)}},hostAttrs:["role","option",1,"mat-mdc-option","mdc-list-item"],hostVars:11,hostBindings:function(c,d){c&1&&Ee("click",function(){return d._selectViaInteraction()})("keydown",function(p){return d._handleKeydown(p)}),c&2&&(Vt("id",d.id),be("aria-selected",d.selected)("aria-disabled",d.disabled.toString()),se("mdc-list-item--selected",d.selected)("mat-mdc-option-multiple",d.multiple)("mat-mdc-option-active",d.active)("mdc-list-item--disabled",d.disabled))},inputs:{value:"value",id:"id",disabled:[2,"disabled","disabled",K]},outputs:{onSelectionChange:"onSelectionChange"},exportAs:["matOption"],ngContentSelectors:i,decls:8,vars:5,consts:[["text",""],["aria-hidden","true",1,"mat-mdc-option-pseudo-checkbox",3,"disabled","state"],[1,"mdc-list-item__primary-text"],["state","checked","aria-hidden","true","appearance","minimal",1,"mat-mdc-option-pseudo-checkbox",3,"disabled"],[1,"cdk-visually-hidden"],["aria-hidden","true","mat-ripple","",1,"mat-mdc-option-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"]],template:function(c,d){c&1&&(He(r),ve(0,o,1,2,"mat-pseudo-checkbox",1),ae(1),v(2,"span",2,0),ae(4,1),x(),ve(5,a,1,1,"mat-pseudo-checkbox",3),ve(6,s,2,1,"span",4),pe(7,"div",5)),c&2&&(_e(d.multiple?0:-1),I(5),_e(!d.multiple&&d.selected&&!d.hideSingleSelectionIndicator?5:-1),I(),_e(d.group&&d.group._inert?6:-1),I(),Z("matRippleTrigger",d._getHostElement())("matRippleDisabled",d.disabled||d.disableRipple))},dependencies:[jC,kc],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return n})();function BC(n,e,t){if(t.length){let r=e.toArray(),i=t.toArray(),o=0;for(let a=0;a<n+1;a++)r[a].group&&r[a].group===i[o]&&o++;return o}return 0}function HC(n,e,t,r){return n<t?n:n+e>t+r?Math.max(0,n-r+e):t}var ZN=new g("mat-select-scroll-strategy",{providedIn:"root",factory:()=>{let n=m(V);return()=>jc(n)}}),XN=new g("MAT_SELECT_CONFIG"),QN=new g("MatSelectTrigger"),nh=class{source;value;constructor(e,t){this.source=e,this.value=t}},rh=(()=>{class n{_viewportRuler=m(no);_changeDetectorRef=m(lt);_elementRef=m(F);_dir=m(an,{optional:!0});_idGenerator=m(qe);_renderer=m(De);_parentFormField=m(Aa,{optional:!0});ngControl=m(ir,{self:!0,optional:!0});_liveAnnouncer=m(qx);_defaultOptions=m(XN,{optional:!0});_animationsDisabled=et();_popoverLocation;_initialized=new k;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"}];_scrollOptionIntoView(t){let r=this.options.toArray()[t];if(r){let i=this.panel.nativeElement,o=BC(t,this.options,this.optionGroups),a=r._getHostElement();t===0&&o===1?i.scrollTop=0:i.scrollTop=HC(a.offsetTop,a.offsetHeight,i.scrollTop,i.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(t){return new nh(this,t)}_scrollStrategyFactory=m(ZN);_panelOpen=!1;_compareWith=(t,r)=>t===r;_uid=this._idGenerator.getId("mat-select-");_triggerAriaLabelledBy=null;_previousControl;_destroy=new k;_errorStateTracker;stateChanges=new k;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId("mat-select-value-");_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||"";get focused(){return this._focused||this._panelOpen}_focused=!1;controlType="mat-select";trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(t){this._disableRipple.set(t)}_disableRipple=O(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(t){this._placeholder=t,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(tn.required)??!1}set required(t){this._required=t,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(t){this._selectionModel,this._multiple=t}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(t){this._compareWith=t,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(t){this._assignValue(t)&&this._onChange(t)}_value;ariaLabel="";ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(t){this._errorStateTracker.matcher=t}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(t){this._id=t||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(t){this._errorStateTracker.errorState=t}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<"u"?this._defaultOptions.panelWidth:"auto";canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=dd(()=>{let t=this.options;return t?t.changes.pipe(Cr(t),mo(()=>xr(...t.map(r=>r.onSelectionChange)))):this._initialized.pipe(mo(()=>this.optionSelectionChanges))});openedChange=new ee;_openedStream=this.openedChange.pipe(ze(t=>t),xe(()=>{}));_closedStream=this.openedChange.pipe(ze(t=>!t),xe(()=>{}));selectionChange=new ee;valueChange=new ee;constructor(){let t=m(Ac),r=m(ma,{optional:!0}),i=m(pa,{optional:!0}),o=m(new Vi("tabindex"),{optional:!0}),a=m(La,{optional:!0}),s=m(sr,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new to(t,s||this.ngControl,i,r,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=o==null?0:parseInt(o)||0,this._popoverLocation=a?.usePopover===!1?null:"inline",this.id=this.id}ngOnInit(){this._selectionModel=new Ra(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Xe(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Xe(this._destroy)).subscribe(t=>{t.added.forEach(r=>r.select()),t.removed.forEach(r=>r.deselect())}),this.options.changes.pipe(Cr(null),Xe(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let t=this._getTriggerAriaLabelledby(),r=this.ngControl;if(t!==this._triggerAriaLabelledBy){let i=this._elementRef.nativeElement;this._triggerAriaLabelledBy=t,t?i.setAttribute("aria-labelledby",t):i.removeAttribute("aria-labelledby")}r&&(this._previousControl!==r.control&&(this._previousControl!==void 0&&r.disabled!==null&&r.disabled!==this.disabled&&(this.disabled=r.disabled),this._previousControl=r.control),this.updateErrorState())}ngOnChanges(t){(t.disabled||t.userAriaDescribedBy)&&this.stateChanges.next(),t.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),t.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(pd(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?"rtl":"ltr"),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{r(),clearTimeout(i),this._cleanupDetach=void 0};let t=this.panel.nativeElement,r=this._renderer.listen(t,"animationend",o=>{o.animationName==="_mat-select-exit"&&(this._cleanupDetach?.(),this._detachOverlay())}),i=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);t.classList.add("mat-select-panel-exit")}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(t){this._assignValue(t)}registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return"";if(this._multiple){let t=this._selectionModel.selected.map(r=>r.viewValue);return this._isRtl()&&t.reverse(),t.join(", ")}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value==="rtl":!1}_handleKeydown(t){this.disabled||(this.panelOpen?this._handleOpenKeydown(t):this._handleClosedKeydown(t))}_handleClosedKeydown(t){let r=t.keyCode,i=r===40||r===38||r===37||r===39,o=r===13||r===32,a=this._keyManager;if(!a.isTyping()&&o&&!on(t)||(this.multiple||t.altKey)&&i)t.preventDefault(),this.open();else if(!this.multiple){let s=this.selected;a.onKeydown(t);let l=this.selected;l&&s!==l&&this._liveAnnouncer.announce(l.viewValue,1e4)}}_handleOpenKeydown(t){let r=this._keyManager,i=t.keyCode,o=i===40||i===38,a=r.isTyping();if(o&&t.altKey)t.preventDefault(),this.close();else if(!a&&(i===13||i===32)&&r.activeItem&&!on(t))t.preventDefault(),r.activeItem._selectViaInteraction();else if(!a&&this._multiple&&i===65&&t.ctrlKey){t.preventDefault();let s=this.options.some(l=>!l.disabled&&!l.selected);this.options.forEach(l=>{l.disabled||(s?l.select():l.deselect())})}else{let s=r.activeItemIndex;r.onKeydown(t),this._multiple&&o&&t.shiftKey&&r.activeItem&&r.activeItemIndex!==s&&r.activeItem._selectViaInteraction()}}_handleOverlayKeydown(t){t.keyCode===27&&!on(t)&&(t.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(t){if(this.options.forEach(r=>r.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&t)Array.isArray(t),t.forEach(r=>this._selectOptionByValue(r)),this._sortValues();else{let r=this._selectOptionByValue(t);r?this._keyManager.updateActiveItem(r):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(t){let r=this.options.find(i=>{if(this._selectionModel.isSelected(i))return!1;try{return(i.value!=null||this.canSelectNullableOptions)&&this._compareWith(i.value,t)}catch{return!1}});return r&&this._selectionModel.select(r),r}_assignValue(t){return t!==this._value||this._multiple&&Array.isArray(t)?(this.options&&this._setSelectionByValue(t),this._value=t,!0):!1}_skipPredicate=t=>this.panelOpen?!1:t.disabled;_getOverlayWidth(t){return this.panelWidth==="auto"?(t instanceof ro?t.elementRef:t||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?"":this.panelWidth}_syncParentProperties(){if(this.options)for(let t of this.options)t._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new Sa(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?"rtl":"ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let t=xr(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Xe(t)).subscribe(r=>{this._onSelect(r.source,r.isUserInput),r.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),xr(...this.options.map(r=>r._stateChanges)).pipe(Xe(t)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(t,r){let i=this._selectionModel.isSelected(t);!this.canSelectNullableOptions&&t.value==null&&!this._multiple?(t.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(t.value)):(i!==t.selected&&(t.selected?this._selectionModel.select(t):this._selectionModel.deselect(t)),r&&this._keyManager.setActiveItem(t),this.multiple&&(this._sortValues(),r&&this.focus())),i!==this._selectionModel.isSelected(t)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let t=this.options.toArray();this._selectionModel.sort((r,i)=>this.sortComparator?this.sortComparator(r,i,t):t.indexOf(r)-t.indexOf(i)),this.stateChanges.next()}}_propagateChanges(t){let r;this.multiple?r=this.selected.map(i=>i.value):r=this.selected?this.selected.value:t,this._value=r,this.valueChange.emit(r),this._onChange(r),this.selectionChange.emit(this._getChangeEvent(r)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let t=-1;for(let r=0;r<this.options.length;r++)if(!this.options.get(r).disabled){t=r;break}this._keyManager.setActiveItem(t)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(t){this._elementRef.nativeElement.focus(t)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let t=this._parentFormField?.getLabelId()||null,r=t?t+" ":"";return this.ariaLabelledby?r+this.ariaLabelledby:t}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let t=this._parentFormField?.getLabelId()||"";return this.ariaLabelledby&&(t+=" "+this.ariaLabelledby),t||(t=this._valueId),t}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(t){let r=this._elementRef.nativeElement;t.length?r.setAttribute("aria-describedby",t.join(" ")):r.removeAttribute("aria-describedby")}onContainerClick(t){let r=We(t);r&&(r.tagName==="MAT-OPTION"||r.classList.contains("cdk-overlay-backdrop")||r.closest(".mat-mdc-select-panel"))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["trigger"],r=["panel"],i=[[["mat-select-trigger"]],"*"],o=["mat-select-trigger","*"];function a(u,p){if(u&1&&(v(0,"span",4),H(1),x()),u&2){let f=Te();I(),jt(f.placeholder)}}function s(u,p){u&1&&ae(0)}function l(u,p){if(u&1&&(v(0,"span",11),H(1),x()),u&2){let f=Te(2);I(),jt(f.triggerValue)}}function c(u,p){if(u&1&&(v(0,"span",5),ve(1,s,1,0)(2,l,2,1,"span",11),x()),u&2){let f=Te();I(),_e(f.customTrigger?1:2)}}function d(u,p){if(u&1){let f=rm();v(0,"div",12,1),Ee("keydown",function(y){Ls(f);let w=Te();return Vs(w._handleKeydown(y))}),ae(2,1),x()}if(u&2){let f=Te();kn(f.panelClass),se("mat-select-panel-animations-enabled",!f._animationsDisabled)("mat-primary",f._parentFormField?.color==="primary")("mat-accent",f._parentFormField?.color==="accent")("mat-warn",f._parentFormField?.color==="warn")("mat-undefined",!f._parentFormField?.color),be("id",f.id+"-panel")("aria-multiselectable",f.multiple)("aria-label",f.ariaLabel||null)("aria-labelledby",f._getPanelAriaLabelledby())}}return te({type:n,selectors:[["mat-select"]],contentQueries:function(p,f,h){if(p&1&&er(h,QN,5)(h,Va,5)(h,th,5),p&2){let y;de(y=ue())&&(f.customTrigger=y.first),de(y=ue())&&(f.options=y),de(y=ue())&&(f.optionGroups=y)}},viewQuery:function(p,f){if(p&1&&Ct(t,5)(r,5)(Bc,5),p&2){let h;de(h=ue())&&(f.trigger=h.first),de(h=ue())&&(f.panel=h.first),de(h=ue())&&(f._overlayDir=h.first)}},hostAttrs:["role","combobox","aria-haspopup","listbox",1,"mat-mdc-select"],hostVars:21,hostBindings:function(p,f){p&1&&Ee("keydown",function(y){return f._handleKeydown(y)})("focus",function(){return f._onFocus()})("blur",function(){return f._onBlur()}),p&2&&(be("id",f.id)("tabindex",f.disabled?-1:f.tabIndex)("aria-controls",f.panelOpen?f.id+"-panel":null)("aria-expanded",f.panelOpen)("aria-label",f.ariaLabel||null)("aria-required",f.required.toString())("aria-disabled",f.disabled.toString())("aria-invalid",f.errorState)("aria-activedescendant",f._getAriaActiveDescendant()),se("mat-mdc-select-disabled",f.disabled)("mat-mdc-select-invalid",f.errorState)("mat-mdc-select-required",f.required)("mat-mdc-select-empty",f.empty)("mat-mdc-select-multiple",f.multiple)("mat-select-open",f.panelOpen))},inputs:{userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],panelClass:"panelClass",disabled:[2,"disabled","disabled",K],disableRipple:[2,"disableRipple","disableRipple",K],tabIndex:[2,"tabIndex","tabIndex",u=>u==null?0:Kr(u)],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",K],placeholder:"placeholder",required:[2,"required","required",K],multiple:[2,"multiple","multiple",K],disableOptionCentering:[2,"disableOptionCentering","disableOptionCentering",K],compareWith:"compareWith",value:"value",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],errorStateMatcher:"errorStateMatcher",typeaheadDebounceInterval:[2,"typeaheadDebounceInterval","typeaheadDebounceInterval",Kr],sortComparator:"sortComparator",id:"id",panelWidth:"panelWidth",canSelectNullableOptions:[2,"canSelectNullableOptions","canSelectNullableOptions",K]},outputs:{openedChange:"openedChange",_openedStream:"opened",_closedStream:"closed",selectionChange:"selectionChange",valueChange:"valueChange"},exportAs:["matSelect"],features:[Ae([{provide:Ta,useExisting:n},{provide:eh,useExisting:n}]),Ye],ngContentSelectors:o,decls:11,vars:10,consts:[["fallbackOverlayOrigin","cdkOverlayOrigin","trigger",""],["panel",""],["cdk-overlay-origin","",1,"mat-mdc-select-trigger",3,"click"],[1,"mat-mdc-select-value"],[1,"mat-mdc-select-placeholder","mat-mdc-select-min-line"],[1,"mat-mdc-select-value-text"],[1,"mat-mdc-select-arrow-wrapper"],[1,"mat-mdc-select-arrow"],["viewBox","0 0 24 24","width","24px","height","24px","focusable","false","aria-hidden","true"],["d","M7 10l5 5 5-5z"],["cdk-connected-overlay","","cdkConnectedOverlayHasBackdrop","","cdkConnectedOverlayBackdropClass","cdk-overlay-transparent-backdrop",3,"detach","backdropClick","overlayKeydown","cdkConnectedOverlayDisableClose","cdkConnectedOverlayPanelClass","cdkConnectedOverlayScrollStrategy","cdkConnectedOverlayOrigin","cdkConnectedOverlayPositions","cdkConnectedOverlayWidth","cdkConnectedOverlayFlexibleDimensions","cdkConnectedOverlayUsePopover"],[1,"mat-mdc-select-min-line"],["role","listbox","tabindex","-1",1,"mat-mdc-select-panel","mdc-menu-surface","mdc-menu-surface--open",3,"keydown"]],template:function(p,f){if(p&1&&(He(i),v(0,"div",2,0),Ee("click",function(){return f.open()}),v(3,"div",3),ve(4,a,2,1,"span",4)(5,c,3,1,"span",5),x(),v(6,"div",6)(7,"div",7),Di(),v(8,"svg",8),pe(9,"path",9),x()()()(),xt(10,d,3,16,"ng-template",10),Ee("detach",function(){return f.close()})("backdropClick",function(){return f.close()})("overlayKeydown",function(y){return f._handleOverlayKeydown(y)})),p&2){let h=wt(1);I(3),be("id",f._valueId),I(),_e(f.empty?4:5),I(6),Z("cdkConnectedOverlayDisableClose",!0)("cdkConnectedOverlayPanelClass",f._overlayPanelClass)("cdkConnectedOverlayScrollStrategy",f._scrollStrategy)("cdkConnectedOverlayOrigin",f._preferredOverlayOrigin||h)("cdkConnectedOverlayPositions",f._positions)("cdkConnectedOverlayWidth",f._overlayWidth)("cdkConnectedOverlayFlexibleDimensions",!0)("cdkConnectedOverlayUsePopover",f._popoverLocation)}},dependencies:[ro,Bc],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return n})();var sh=new g("BUSY_OPTIONS"),JN=class Uc{delay;minDuration;backdrop;message;wrapperClass;templateRef;constructor(){let t=m(sh,{optional:!0});this.delay=t?.delay??0,this.minDuration=t?.minDuration??0,this.backdrop=t?.backdrop??!0,this.message=t?.message||"Please Wait...",this.wrapperClass=t?.wrapperClass??"",this.templateRef=t?.templateRef}static \u0275fac=function(r){return new(r||Uc)};static \u0275prov=G({token:Uc,factory:Uc.\u0275fac,providedIn:"root"})},eT=/^(BR|HR|P|DIV|LI|UL|OL|DL|DT|DD|H[1-6]|TABLE|CAPTION|THEAD|TBODY|TFOOT|TR|TD|TH|BLOCKQUOTE|PRE|SECTION|ARTICLE|ASIDE|NAV|MAIN|HEADER|FOOTER|ADDRESS|FIGURE|FIGCAPTION|DETAILS|SUMMARY|CENTER)$/,tT="a[href], area[href], button, input, select, textarea, summary, audio[controls], video[controls], [tabindex], [contenteditable]",nT=class ih{options=en.required();tracker=en.required();rendered=O(!1);messageText=O("");messageInteractive=O(!1);status=E(()=>this.rendered()&&this.tracker().active()?this.messageText():"");message=Yr.required("message");destroyRef=m(Ce);ngZone=m(N);constructor(){Xt(()=>{let t=this.ngZone.runOutsideAngular(()=>setTimeout(()=>this.rendered.set(!0),100));this.destroyRef.onDestroy(()=>clearTimeout(t))}),ji(()=>{this.options();let t=this.message().nativeElement.content;this.messageText.set(oh(t).replace(/\s+/g," ").trim()),this.messageInteractive.set(!!t.querySelector(tT))})}static \u0275fac=function(r){return new(r||ih)};static \u0275cmp=(function(){let t=["message"],r=o=>({options:o});function i(o,a){if(o&1&&(v(0,"div",7)(1,"div",8),pe(2,"div",9)(3,"div",10)(4,"div",11)(5,"div",12)(6,"div",13)(7,"div",14)(8,"div",15)(9,"div",16)(10,"div",17)(11,"div",18)(12,"div",19)(13,"div",20),x(),pe(14,"div",21),x()),o&2){let s=Te();be("aria-hidden",s.messageInteractive()?null:"true"),I(14),Z("innerHtml",s.options().message,Oi)}}return te({type:ih,selectors:[["cg-busy"]],viewQuery:function(a,s){a&1&&Pi(s.message,t,5),a&2&&Li()},inputs:{options:[1,"options"],tracker:[1,"tracker"]},decls:8,vars:11,consts:[["message",""],["defaultTemplate",""],[3,"hidden"],[1,"cg-busy-backdrop","cg-busy-backdrop-animation",3,"hidden"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],["role","status",1,"cg-busy-status",3,"textContent"],[3,"innerHTML"],[1,"cg-busy-default-sign"],["aria-hidden","true",1,"cg-busy-default-spinner"],[1,"bar1"],[1,"bar2"],[1,"bar3"],[1,"bar4"],[1,"bar5"],[1,"bar6"],[1,"bar7"],[1,"bar8"],[1,"bar9"],[1,"bar10"],[1,"bar11"],[1,"bar12"],[1,"cg-busy-default-text",3,"innerHtml"]],template:function(a,s){if(a&1&&(v(0,"div",2),pe(1,"div",3),Al(2,4),x(),pe(3,"div",5)(4,"template",6,0),xt(6,i,15,2,"ng-template",null,1,qr)),a&2){let l=wt(7);kn(im("cg-busy cg-busy-animation ",s.options().wrapperClass)),Z("hidden",!s.tracker().active()),I(),Z("hidden",!s.options().backdrop),I(),Z("ngTemplateOutlet",s.options().templateRef||l)("ngTemplateOutletContext",om(9,r,s.options())),I(),Z("textContent",s.status()),I(),Z("innerHTML",s.options().message,Oi)}},dependencies:[Xo],styles:[`.cg-busy,.cg-busy .cg-busy-backdrop{position:absolute;inset:0;width:100%;height:100%}.cg-busy{z-index:1001;text-align:center}.cg-busy-animation{transition:opacity .3s ease,display .3s allow-discrete}.cg-busy-animation[hidden]{opacity:0;pointer-events:none}@starting-style{.cg-busy-animation:not([hidden]){opacity:0}}@media(prefers-reduced-motion:reduce){.cg-busy-animation{transition:none}}.cg-busy-status{position:absolute;top:0;left:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.cg-busy-backdrop{background-color:#fff;opacity:.7}.cg-busy-default-sign{display:inline-block;position:relative;z-index:1002;padding-bottom:6px;color:#333;text-shadow:0 1px 1px rgba(255,255,255,.75);background-color:#e9eeee;border:1px solid #dddddd;border-top-width:0;border-radius:0 0 7px 7px;box-shadow:inset 0 1px #fff3,0 1px 2px #0000000d}.cg-busy-default-text{margin:13px 12px 6px 49px;font-size:16px;color:#555;text-align:left;max-width:400px}.cg-busy-default-spinner{position:absolute;width:25px;height:25px;display:inline-block;top:12px;left:14px}.cg-busy-default-spinner div{width:12%;height:26%;background:#000;position:absolute;left:44.5%;top:37%;opacity:0;animation:cg-busy-spinner-anim 1s linear infinite;border-radius:50px;box-shadow:0 0 3px #0003}.cg-busy-default-spinner div.bar1{transform:rotate(0) translateY(-142%);animation-delay:0s}.cg-busy-default-spinner div.bar2{transform:rotate(30deg) translateY(-142%);animation-delay:-.9167s}.cg-busy-default-spinner div.bar3{transform:rotate(60deg) translateY(-142%);animation-delay:-.833s}.cg-busy-default-spinner div.bar4{transform:rotate(90deg) translateY(-142%);animation-delay:-.75s}.cg-busy-default-spinner div.bar5{transform:rotate(120deg) translateY(-142%);animation-delay:-.667s}.cg-busy-default-spinner div.bar6{transform:rotate(150deg) translateY(-142%);animation-delay:-.5833s}.cg-busy-default-spinner div.bar7{transform:rotate(180deg) translateY(-142%);animation-delay:-.5s}.cg-busy-default-spinner div.bar8{transform:rotate(210deg) translateY(-142%);animation-delay:-.41667s}.cg-busy-default-spinner div.bar9{transform:rotate(240deg) translateY(-142%);animation-delay:-.333s}.cg-busy-default-spinner div.bar10{transform:rotate(270deg) translateY(-142%);animation-delay:-.25s}.cg-busy-default-spinner div.bar11{transform:rotate(300deg) translateY(-142%);animation-delay:-.1667s}.cg-busy-default-spinner div.bar12{transform:rotate(330deg) translateY(-142%);animation-delay:-.0833s}@keyframes cg-busy-spinner-anim{0%{opacity:1}to{opacity:.25}}
`],encapsulation:2})})()};function oh(n){if(n.nodeType===Node.TEXT_NODE)return n.textContent??"";if(!(n instanceof Element))return Array.from(n.childNodes,oh).join("");if(n.getAttribute("aria-hidden")==="true"||n.hasAttribute("hidden"))return"";if(n.tagName==="IMG")return` ${n.getAttribute("alt")??""} `;let e=Array.from(n.childNodes,oh).join("");return eT.test(n.tagName)?` ${e} `:e}var zC=new WeakMap;function $C(n,e){let t=zC.get(n);t||(t={open:0,listeners:new Set,replacement:null,restore:()=>{},frozen:!1},zC.set(n,t));let r=t;return r.listeners.add(e),!r.replacement&&!r.frozen&&!rT(n,r)&&(r.frozen=!0,console.warn("cgBusy cannot listen to the subscriptions of a frozen Observable, pass the Subscription instead.")),{pending:r.open>0,stop:()=>{r.listeners.delete(e),!r.listeners.size&&n.subscribe===r.replacement&&(r.restore(),r.replacement=null)}}}function rT(n,e){let t=Object.getOwnPropertyDescriptor(n,"subscribe"),r=n.subscribe,i=l=>e.listeners.forEach(c=>c(l)),o=()=>{e.open++,i(!0)},a=()=>{e.open--,queueMicrotask(()=>{e.open||i(!1)})},s=function(...l){let c=Reflect.apply(r,this,l);return c.closed||(o(),c.add(a)),c};try{Object.defineProperty(n,"subscribe",{value:s,configurable:!0,writable:!0,enumerable:!1})}catch{return!1}return e.replacement=s,e.restore=()=>{t?Object.defineProperty(n,"subscribe",t):Reflect.deleteProperty(n,"subscribe")},!0}var UC=new WeakSet,iT=class GC{options;active=O(!1);pending=!1;entries=new Map;delayTimer=null;durationTimer=null;injector=m(V);ngZone=m(N);constructor(e){this.options=e}static isTrackable(e){return e instanceof Promise||e instanceof j||e instanceof ne||je(e)}track(e){let t=new Set(e.filter(i=>!!i));t.forEach(i=>{if(!GC.isTrackable(i))throw new Error("cgBusy expects a Promise, an Observable, a Subscription, a Signal, a number or a boolean")}),this.entries.forEach((i,o)=>{t.has(o)||(this.entries.delete(o),i.stop())});let r=this.pending;this.pending=r&&this.isPending(),t.forEach(i=>{this.entries.has(i)||this.entries.set(i,this.watch(i))}),r&&!this.isPending()&&[...t].some(i=>i instanceof j)?queueMicrotask(()=>this.update()):this.update()}destroy(){this.entries.forEach(e=>e.stop()),this.entries.clear(),this.clearDelay(),this.clearDuration()}watch(e){if(je(e)){let o=Fe(()=>{e(),D(()=>this.update())},{injector:this.injector});return{get pending(){return!!D(e)},stop:()=>o.destroy()}}let t={pending:!0,stop:()=>{}},r=o=>{t.pending=o,this.update()},i=()=>r(!1);if(e instanceof ne)t.pending=!e.closed,t.pending&&(e.add(i),t.stop=()=>e.remove(i));else if(e instanceof j){let{pending:o,stop:a}=$C(e,s=>D(()=>r(s)));t.pending=o,t.stop=a}else if(UC.has(e))t.pending=!1;else{let o=()=>{UC.add(e),i()};e.then(o,o)}return t}isPending(){return[...this.entries.values()].some(e=>e.pending)}update(){let e=this.pending;this.pending=this.isPending(),this.pending?e||this.startPeriod():this.clearDelay(),this.updateActive()}startPeriod(){if(this.delayTimer!==null)return;let{delay:e,minDuration:t}=D(this.options);e&&!D(this.active)?this.delayTimer=this.setTimeout(()=>{this.delayTimer=null,this.startMinDuration(t),this.updateActive()},e):this.startMinDuration(t)}startMinDuration(e){e&&(this.clearDuration(),this.durationTimer=this.setTimeout(()=>{this.durationTimer=null,this.updateActive()},e))}setTimeout(e,t){return this.ngZone.runOutsideAngular(()=>setTimeout(e,t))}updateActive(){this.active.set(this.durationTimer!==null||this.delayTimer===null&&this.pending)}clearDelay(){this.delayTimer!==null&&(clearTimeout(this.delayTimer),this.delayTimer=null)}clearDuration(){this.durationTimer!==null&&(clearTimeout(this.durationTimer),this.durationTimer=null)}},WC=class ah{cgBusy=en.required({transform:t=>(this.listenEarly(t),t)});cgBusyConfig=en();$options=E(()=>{let t=Object.entries(this.cgBusyConfig()??{}).filter(([,r])=>r!==void 0);return C(C({},this.defaultOptions),Object.fromEntries(t))});tracker=new iT(this.$options);componentRef;injector=m(V);stopListeningEarly=()=>{};viewContainer=m(Qt);defaultOptions=m(JN);renderer=m(De);el=m(F);constructor(){this.componentRef=this.viewContainer.createComponent(nT,{bindings:[kl("tracker",()=>this.tracker),kl("options",this.$options)]}),Fe(()=>{let t=this.tracker.active(),r=this.el.nativeElement;r.nodeType===1&&(t?this.renderer.setAttribute(r,"aria-busy","true"):this.renderer.removeAttribute(r,"aria-busy"))}),Fe(t=>{if(this.tracker.active()&&!this.positionParent()){let r=D(()=>this.positionParentWhenRendered());t(()=>r.destroy())}})}ngOnChanges(t){if(t.cgBusy)try{this.tracker.track(this.toTrackables(this.cgBusy()))}finally{this.stopListeningEarly()}}ngOnInit(){this.el.nativeElement.isConnected&&this.positionParent()}ngOnDestroy(){this.stopListeningEarly(),this.tracker.destroy(),this.componentRef.destroy()}listenEarly(t){this.stopListeningEarly();let r=this.toTrackables(t).filter(i=>i instanceof j).map(i=>$C(i,()=>{}).stop);this.stopListeningEarly=()=>r.splice(0).forEach(i=>i())}toTrackables(t){return typeof t=="boolean"||typeof t=="number"?t?[new Promise(()=>{})]:[]:Array.isArray(t)?t:[t]}positionParent(){let t=this.el.nativeElement.parentElement;if(!t)return!1;let r=t.ownerDocument.defaultView?.getComputedStyle?.(t).position;return(!r||r==="static")&&this.renderer.setStyle(t,"position","relative"),!0}positionParentWhenRendered(){let t=Nf({write:()=>{this.positionParent()&&t.destroy()}},{injector:this.injector});return t}static \u0275fac=function(r){return new(r||ah)};static \u0275dir=W({type:ah,selectors:[["","cgBusy",""]],inputs:{cgBusy:[1,"cgBusy"],cgBusyConfig:[1,"cgBusyConfig"]},exportAs:["cgBusy"],features:[Ye]})};var oT=(n,e,t,r,i)=>({templateRef:n,message:e,backdrop:t,delay:r,minDuration:i}),aT=(n,e)=>e.id;function sT(n,e){if(n&1&&(v(0,"mat-error"),H(1),x()),n&2){let t=e.$implicit;I(),jt(t.message)}}function lT(n,e){if(n&1&&(v(0,"mat-error"),H(1),x()),n&2){let t=e.$implicit;I(),jt(t.message)}}function cT(n,e){if(n&1&&(v(0,"mat-option",9),H(1),x()),n&2){let t=e.$implicit;Z("value",t),I(),jt(t.label)}}function dT(n,e){if(n&1&&(v(0,"div",14),pe(1,"div",15),x()),n&2){let t=e.options;I(),Z("innerHtml",t.message,Oi)}}var $c=class n{promiseTypes=[{id:0,label:"Promise",value:this.getHttp.bind(this)},{id:1,label:"Observable",value:this.getHttpObserver.bind(this)},{id:2,label:"Subscription",value:this.getHttpSubscription.bind(this)},{id:3,label:"Signal",value:this.getSignal.bind(this)},{id:4,label:"Signal Delayed",value:this.getSignalDelay.bind(this)},{id:5,label:"Number",value:1},{id:6,label:"Number `falsy`",value:0},{id:7,label:"Boolean",value:!0},{id:8,label:"Boolean false",value:!1}];model=O({delay:0,minDuration:0,message:"Please Wait...",backdrop:!0,showCustomTemplate:!1,promiseType:this.promiseTypes[0]});modelForm=ap(this.model,e=>{fp(e.delay,{message:"Delay is required"}),fp(e.minDuration,{message:"MinDuration is required"}),up(e.delay,0,{message:"Minimum value for Delay is 0"}),up(e.minDuration,0,{message:"Minimum value for MinDuration is 0"})},{submission:{action:async()=>{let e=this.modelForm.promiseType().value().value;typeof e=="function"?this.promise=e():this.promise=e}}});promise=!1;http=m(Jl);injector=m(V);getHttp(){return ld(this.http.get("https://httpbin.org/delay/3"))}getHttpObserver(){let e=this.http.get("https://httpbin.org/delay/3");return Xt(()=>e.subscribe({error:()=>{}}),{injector:this.injector}),e}getHttpSubscription(){return this.http.get("https://httpbin.org/delay/3").subscribe()}getSignal(){let e=O(!0);return setTimeout(()=>{e.set(!1)},3e3),e}getSignalDelay(){let e=O(!1);return setTimeout(()=>{e.set(!0)},3e3),setTimeout(()=>{e.set(!1)},6e3),e}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=te({type:n,selectors:[["app-cg-busy"]],decls:103,vars:16,consts:[["customTemplate",""],[1,"layout-column","flex"],[1,"layout-column","layout-gt-md-row","layout-align-space-between","flex"],[1,"flex","layout-column",3,"formRoot"],[1,"mat-headline"],["matInput","","type","number",3,"formField"],["matInput","","type","text",3,"formField"],[3,"formField"],["id","promiseType",3,"formField"],[3,"value"],[1,"layout-row","layout-align-end-center"],["type","submit","mat-raised-button","",3,"disabled"],[1,"flex"],["cols","4","rowHeight","40px","gutterSize","5",3,"cgBusy","cgBusyConfig"],[1,"custom-template"],["aria-hidden","true",1,"custom-message",3,"innerHtml"]],template:function(t,r){if(t&1&&(v(0,"div",1)(1,"div")(2,"h2"),H(3,"angular-busy2"),x(),v(4,"p"),H(5,"Show busy/loading indicators on any Signal, Observable, Subscription, Promise, Boolean, Number"),x()(),v(6,"div",2)(7,"form",3)(8,"h3",4),H(9,"Demo Options"),x(),v(10,"mat-form-field")(11,"mat-label"),H(12,"Delay (ms)"),x(),v(13,"input",5),Qn(),x(),qo(14,sT,2,1,"mat-error",null,Tl),x(),v(16,"mat-form-field")(17,"mat-label"),H(18,"Min Duration (ms)"),x(),v(19,"input",5),Qn(),x(),qo(20,lT,2,1,"mat-error",null,Tl),x(),v(22,"mat-form-field")(23,"mat-label"),H(24,"Message"),x(),v(25,"input",6),Qn(),x()(),v(26,"mat-checkbox",7),Qn(),H(27,"Show Backdrop"),x(),v(28,"mat-checkbox",7),Qn(),H(29,"Show Custom Template"),x(),v(30,"mat-form-field")(31,"mat-label"),H(32,"Promise type"),x(),v(33,"mat-select",8),Qn(),qo(34,cT,2,2,"mat-option",9,aT),x()(),v(36,"div",10)(37,"button",11),H(38,"Demo"),x()()(),v(39,"div",12)(40,"mat-grid-list",13)(41,"mat-grid-tile")(42,"b"),H(43,"#"),x()(),v(44,"mat-grid-tile")(45,"b"),H(46,"First Name"),x()(),v(47,"mat-grid-tile")(48,"b"),H(49,"Last Name"),x()(),v(50,"mat-grid-tile")(51,"b"),H(52,"Username"),x()(),v(53,"mat-grid-tile")(54,"div"),H(55,"1"),x()(),v(56,"mat-grid-tile")(57,"div"),H(58,"Mark"),x()(),v(59,"mat-grid-tile")(60,"div"),H(61,"Otto"),x()(),v(62,"mat-grid-tile")(63,"div"),H(64,"@mdo"),x()(),v(65,"mat-grid-tile")(66,"div"),H(67,"2"),x()(),v(68,"mat-grid-tile")(69,"div"),H(70,"Mark"),x()(),v(71,"mat-grid-tile")(72,"div"),H(73,"Otto"),x()(),v(74,"mat-grid-tile")(75,"div"),H(76,"@TwBootstrap"),x()(),v(77,"mat-grid-tile")(78,"div"),H(79,"3"),x()(),v(80,"mat-grid-tile")(81,"div"),H(82,"Jacob"),x()(),v(83,"mat-grid-tile")(84,"div"),H(85,"Thornton"),x()(),v(86,"mat-grid-tile")(87,"div"),H(88,"@fat"),x()(),v(89,"mat-grid-tile")(90,"div"),H(91,"4"),x()(),v(92,"mat-grid-tile")(93,"div"),H(94,"Larry"),x()(),v(95,"mat-grid-tile")(96,"div"),H(97,"the Bird"),x()(),v(98,"mat-grid-tile")(99,"div"),H(100,"@twitter"),x()()()()()(),xt(101,dT,2,1,"ng-template",null,0,qr)),t&2){let i=wt(102);I(7),Z("formRoot",r.modelForm),I(6),Z("formField",r.modelForm.delay),Jn(),I(),Yo(r.modelForm.delay().errors()),I(5),Z("formField",r.modelForm.minDuration),Jn(),I(),Yo(r.modelForm.minDuration().errors()),I(5),Z("formField",r.modelForm.message),Jn(),I(),Z("formField",r.modelForm.backdrop),Jn(),I(2),Z("formField",r.modelForm.showCustomTemplate),Jn(),I(5),Z("formField",r.modelForm.promiseType),Jn(),I(),Yo(r.promiseTypes),I(3),Z("disabled",!r.modelForm().valid()),I(3),Z("cgBusy",r.promise)("cgBusyConfig",am(10,oT,r.modelForm.showCustomTemplate().value()?i:null,r.modelForm.message().value(),r.modelForm.backdrop().value(),r.modelForm.delay().value(),r.modelForm.minDuration().value()))}},dependencies:[WC,Tx,Ax,Rp,sC,Up,$p,dC,Bp,CC,Na,Va,rh],styles:['mat-grid-list[_ngcontent-%COMP%]{min-width:400px}.custom-template[_ngcontent-%COMP%]{background:url("./media/finalfantasy-TPUY5RPS.gif") no-repeat 50% 20px;width:100%;height:100%;position:absolute}.custom-message[_ngcontent-%COMP%]{text-align:center;font-size:26px;position:absolute;top:100px;width:100%;text-shadow:1px 1px 2px white,-1px -1px 2px white,-4px 4px 4px white,-4px 4px 4px white}.mat-select[_ngcontent-%COMP%]{margin-top:25px}.flex[_ngcontent-%COMP%]{flex:1 auto}.layout-column[_ngcontent-%COMP%]{display:flex;flex-direction:column}.layout-row[_ngcontent-%COMP%]{display:flex;flex-direction:row}@media(min-width:1280px){.layout-gt-md-row[_ngcontent-%COMP%]{display:flex;flex-direction:row}}.layout-align-space-between[_ngcontent-%COMP%]{justify-content:space-between}.layout-align-end-center[_ngcontent-%COMP%]{align-items:center;justify-content:flex-end}[_nghost-%COMP%]{padding:8px;width:100%;height:100%;display:flex;flex-direction:column;box-sizing:border-box}']})};var qC={providers:[_u(),Sm(),{provide:sh,useValue:{minDuration:1e4}}]};xm($c,qC).catch(n=>console.log(n));
