var VC=Object.defineProperty,jC=Object.defineProperties;var BC=Object.getOwnPropertyDescriptors;var sh=Object.getOwnPropertySymbols;var HC=Object.prototype.hasOwnProperty,zC=Object.prototype.propertyIsEnumerable;var lh=(n,e,t)=>e in n?VC(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,C=(n,e)=>{for(var t in e||={})HC.call(e,t)&&lh(n,t,e[t]);if(sh)for(var t of sh(e))zC.call(e,t)&&lh(n,t,e[t]);return n},q=(n,e)=>jC(n,BC(e));var eo=[null],Pa=[!1],lr=1,UC=null,pe=Symbol("SIGNAL");function S(n){let e=eo[0];return eo[0]=n,e}function La(){return eo[0]}var sn={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function ln(n){if(Pa[0])throw new Error("");let e=eo[0];if(e===null)return;e.consumerOnSignalRead(n);let t=e.producersTail;if(t!==void 0&&t.producer===n)return;let r,i=e.recomputing;if(i&&(r=t!==void 0?t.nextProducer:e.producers,r!==void 0&&r.producer===n)){e.producersTail=r,r.lastReadVersion=n.version,r.knownValidAtEpoch=lr;return}let o=n.consumersTail;if(o!==void 0&&o.consumer===e&&(!i||o.knownValidAtEpoch===lr))return;let a=ni(e),s={producer:n,consumer:e,nextProducer:r,prevConsumer:void 0,knownValidAtEpoch:lr,lastReadVersion:n.version,nextConsumer:void 0};e.producersTail=s,t!==void 0?t.nextProducer=s:e.producers=s,a&&mh(n,s)}function ch(){lr++}function Rn(n){if(!(ni(n)&&!n.dirty)&&!(!n.dirty&&n.lastCleanEpoch===lr)){if(!n.producerMustRecompute(n)&&!ur(n)){ti(n);return}n.producerRecomputeValue(n),ti(n)}}function Uc(n){if(n.consumers===void 0)return;let e=Pa[0];Pa[0]=!0;try{for(let t=n.consumers;t!==void 0;t=t.nextConsumer){let r=t.consumer;r.dirty||dh(r)}}finally{Pa[0]=e}}function $c(){return eo[0]?.consumerAllowSignalWrites!==!1}function dh(n){n.dirty=!0,Uc(n),n.consumerMarkedDirty?.(n)}function ti(n){n.dirty=!1,n.lastCleanEpoch=lr}function Ht(n){return n&&uh(n),S(n)}function uh(n){if(n.producersTail?.knownValidAtEpoch===lr){let e=n.producers;for(;e!==void 0;)e.knownValidAtEpoch=null,e=e.nextProducer}n.producersTail=void 0,n.recomputing=!0}function cn(n,e){S(e),n&&fh(n)}function fh(n){n.recomputing=!1;let e=n.producersTail,t=e!==void 0?e.nextProducer:n.producers;if(t!==void 0){if(ni(n))do t=Gc(t);while(t!==void 0);e!==void 0?e.nextProducer=void 0:n.producers=void 0}}function ur(n){for(let e=n.producers;e!==void 0;e=e.nextProducer){let t=e.producer,r=e.lastReadVersion;if(r!==t.version||(Rn(t),r!==t.version))return!0}return!1}function dn(n){if(ni(n)){let e=n.producers;for(;e!==void 0;)e=Gc(e)}n.producers=void 0,n.producersTail=void 0,n.consumers=void 0,n.consumersTail=void 0}function mh(n,e){let t=n.consumersTail,r=ni(n);if(t!==void 0?(e.nextConsumer=t.nextConsumer,t.nextConsumer=e):(e.nextConsumer=void 0,n.consumers=e),e.prevConsumer=t,n.consumersTail=e,!r)for(let i=n.producers;i!==void 0;i=i.nextProducer)mh(i.producer,i)}function Gc(n){let e=n.producer,t=n.nextProducer,r=n.nextConsumer,i=n.prevConsumer;if(n.nextConsumer=void 0,n.prevConsumer=void 0,r!==void 0?r.prevConsumer=i:e.consumersTail=i,i!==void 0)i.nextConsumer=r;else if(e.consumers=r,!ni(e)){let o=e.producers;for(;o!==void 0;)o=Gc(o)}return t}function ni(n){return n.consumerIsAlwaysLive||n.consumers!==void 0}function to(n){UC?.(n)}function no(n,e){return Object.is(n,e)}function ro(n,e){let t=Object.create($C);t.computation=n,e!==void 0&&(t.equal=e);let r=()=>{if(Rn(t),ln(t),t.value===ct)throw t.error;return t.value};return r[pe]=t,to(t),r}var cr=Symbol("UNSET"),dr=Symbol("COMPUTING"),ct=Symbol("ERRORED"),$C=q(C({},sn),{value:cr,dirty:!0,error:null,equal:no,kind:"computed",producerMustRecompute(n){return n.value===cr||n.value===dr},producerRecomputeValue(n){if(n.value===dr)throw new Error("");let e=n.value;n.value=dr;let t=Ht(n),r,i=!1;try{r=n.computation(),S(null),i=e!==cr&&e!==ct&&r!==ct&&n.equal(e,r),n.error=null}catch(o){r=ct,n.error=o}finally{cn(n,t)}if(i){n.value=e;return}n.value=r,n.version++}});function GC(){throw new Error}var ph=GC;function hh(n){ph(n)}function Wc(n){ph=n}var WC=null;function qc(n,e){let t=Object.create(ri);t.value=n,e!==void 0&&(t.equal=e);let r=()=>gh(t);return r[pe]=t,to(t),[r,a=>On(t,a),a=>Va(t,a)]}function gh(n){return ln(n),n.value}function On(n,e){$c()||hh(n),n.equal(n.value,e)||(n.value=e,qC(n))}function Va(n,e){$c()||hh(n),On(n,e(n.value))}var ri=q(C({},sn),{equal:no,value:void 0,kind:"signal"});function qC(n){n.version++,ch(),Uc(n),WC?.(n)}var Yc=q(C({},sn),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"});function Kc(n){if(n.dirty=!1,n.version>0&&!ur(n))return;n.version++;let e=Ht(n);try{n.cleanup(),n.fn()}finally{cn(n,e)}}var Zc=[void 0];function ja(){return Zc[0]}function zt(n){let e=Zc[0];return Zc[0]=n,e}var bh=Symbol("NotFound");function ii(n){return n===bh||n?.name==="\u0275NotFound"}function Xc(n,e,t){let r=Object.create(YC);r.source=n,r.computation=e,t!=null&&(r.equal=t);let o=()=>{if(Rn(r),ln(r),r.value===ct)throw r.error;return r.value};return o[pe]=r,to(r),o}function Qc(n,e){Rn(n),On(n,e),ti(n),n.error=null}function yh(n,e){if(Rn(n),n.value===ct)throw n.error;Va(n,e),ti(n)}var YC=q(C({},sn),{value:cr,dirty:!0,error:null,equal:no,kind:"linkedSignal",producerMustRecompute(n){return n.value===cr||n.value===dr},producerRecomputeValue(n){if(n.value===dr)throw new Error("");let e=n.value;n.value=dr;let t=Ht(n),r,i=!1;try{let o=n.source(),a=e!==cr&&e!==ct,s=a?{source:n.sourceValue,value:e}:void 0;r=n.computation(o,s),n.sourceValue=o,S(null),i=a&&r!==ct&&n.equal(e,r),n.error=null}catch(o){r=ct,n.error=o}finally{cn(n,t)}if(i){n.value=e;return}n.value=r,n.version++}});function vh(n){let e=S(null);try{return n()}finally{S(e)}}function Y(n){return typeof n=="function"}function oi(n){let t=n(r=>{Error.call(r),r.stack=new Error().stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var Ba=oi(n=>function(t){n(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((r,i)=>`${i+1}) ${r.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=t});function fr(n,e){if(n){let t=n.indexOf(e);0<=t&&n.splice(t,1)}}var ne=class n{constructor(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let e;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let o of t)o.remove(this);else t.remove(this);let{initialTeardown:r}=this;if(Y(r))try{r()}catch(o){e=o instanceof Ba?o.errors:[o]}let{_finalizers:i}=this;if(i){this._finalizers=null;for(let o of i)try{_h(o)}catch(a){e=e??[],a instanceof Ba?e=[...e,...a.errors]:e.push(a)}}if(e)throw new Ba(e)}}add(e){var t;if(e&&e!==this)if(this.closed)_h(e);else{if(e instanceof n){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(e)}}_hasParent(e){let{_parentage:t}=this;return t===e||Array.isArray(t)&&t.includes(e)}_addParent(e){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(e),t):t?[t,e]:e}_removeParent(e){let{_parentage:t}=this;t===e?this._parentage=null:Array.isArray(t)&&fr(t,e)}remove(e){let{_finalizers:t}=this;t&&fr(t,e),e instanceof n&&e._removeParent(this)}};ne.EMPTY=(()=>{let n=new ne;return n.closed=!0,n})();var Jc=ne.EMPTY;function Ha(n){return n instanceof ne||n&&"closed"in n&&Y(n.remove)&&Y(n.add)&&Y(n.unsubscribe)}function _h(n){Y(n)?n():n.unsubscribe()}var It={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var ai={setTimeout(n,e,...t){let{delegate:r}=ai;return r?.setTimeout?r.setTimeout(n,e,...t):setTimeout(n,e,...t)},clearTimeout(n){let{delegate:e}=ai;return(e?.clearTimeout||clearTimeout)(n)},delegate:void 0};function za(n){ai.setTimeout(()=>{let{onUnhandledError:e}=It;if(e)e(n);else throw n})}function io(){}var xh=ed("C",void 0,void 0);function Ch(n){return ed("E",void 0,n)}function wh(n){return ed("N",n,void 0)}function ed(n,e,t){return{kind:n,value:e,error:t}}var mr=null;function si(n){if(It.useDeprecatedSynchronousErrorHandling){let e=!mr;if(e&&(mr={errorThrown:!1,error:null}),n(),e){let{errorThrown:t,error:r}=mr;if(mr=null,t)throw r}}else n()}function Dh(n){It.useDeprecatedSynchronousErrorHandling&&mr&&(mr.errorThrown=!0,mr.error=n)}var pr=class extends ne{constructor(e){super(),this.isStopped=!1,e?(this.destination=e,Ha(e)&&e.add(this)):this.destination=XC}static create(e,t,r){return new kt(e,t,r)}next(e){this.isStopped?nd(wh(e),this):this._next(e)}error(e){this.isStopped?nd(Ch(e),this):(this.isStopped=!0,this._error(e))}complete(){this.isStopped?nd(xh,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(e){this.destination.next(e)}_error(e){try{this.destination.error(e)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},KC=Function.prototype.bind;function td(n,e){return KC.call(n,e)}var rd=class{constructor(e){this.partialObserver=e}next(e){let{partialObserver:t}=this;if(t.next)try{t.next(e)}catch(r){Ua(r)}}error(e){let{partialObserver:t}=this;if(t.error)try{t.error(e)}catch(r){Ua(r)}else Ua(e)}complete(){let{partialObserver:e}=this;if(e.complete)try{e.complete()}catch(t){Ua(t)}}},kt=class extends pr{constructor(e,t,r){super();let i;if(Y(e)||!e)i={next:e??void 0,error:t??void 0,complete:r??void 0};else{let o;this&&It.useDeprecatedNextContext?(o=Object.create(e),o.unsubscribe=()=>this.unsubscribe(),i={next:e.next&&td(e.next,o),error:e.error&&td(e.error,o),complete:e.complete&&td(e.complete,o)}):i=e}this.destination=new rd(i)}};function Ua(n){It.useDeprecatedSynchronousErrorHandling?Dh(n):za(n)}function ZC(n){throw n}function nd(n,e){let{onStoppedNotification:t}=It;t&&ai.setTimeout(()=>t(n,e))}var XC={closed:!0,next:io,error:ZC,complete:io};var li=typeof Symbol=="function"&&Symbol.observable||"@@observable";function Fn(n){return n}function Eh(n){return n.length===0?Fn:n.length===1?n[0]:function(t){return n.reduce((r,i)=>i(r),t)}}var z=class n{constructor(e){e&&(this._subscribe=e)}lift(e){let t=new n;return t.source=this,t.operator=e,t}subscribe(e,t,r){let i=JC(e)?e:new kt(e,t,r);return si(()=>{let{operator:o,source:a}=this;i.add(o?o.call(i,a):a?this._subscribe(i):this._trySubscribe(i))}),i}_trySubscribe(e){try{return this._subscribe(e)}catch(t){e.error(t)}}forEach(e,t){return t=Sh(t),new t((r,i)=>{let o=new kt({next:a=>{try{e(a)}catch(s){i(s),o.unsubscribe()}},error:i,complete:r});this.subscribe(o)})}_subscribe(e){var t;return(t=this.source)===null||t===void 0?void 0:t.subscribe(e)}[li](){return this}pipe(...e){return Eh(e)(this)}toPromise(e){return e=Sh(e),new e((t,r)=>{let i;this.subscribe(o=>i=o,o=>r(o),()=>t(i))})}};z.create=n=>new z(n);function Sh(n){var e;return(e=n??It.Promise)!==null&&e!==void 0?e:Promise}function QC(n){return n&&Y(n.next)&&Y(n.error)&&Y(n.complete)}function JC(n){return n&&n instanceof pr||QC(n)&&Ha(n)}function ew(n){return Y(n?.lift)}function J(n){return e=>{if(ew(e))return e.lift(function(t){try{return n(t,this)}catch(r){this.error(r)}});throw new TypeError("Unable to lift unknown Observable type")}}function oe(n,e,t,r,i){return new id(n,e,t,r,i)}var id=class extends pr{constructor(e,t,r,i,o,a){super(e),this.onFinalize=o,this.shouldUnsubscribe=a,this._next=t?function(s){try{t(s)}catch(l){e.error(l)}}:super._next,this._error=i?function(s){try{i(s)}catch(l){e.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=r?function(){try{r()}catch(s){e.error(s)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var e;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((e=this.onFinalize)===null||e===void 0||e.call(this))}}};var Ih=oi(n=>function(){n(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var I=class extends z{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(e){let t=new $a(this,this);return t.operator=e,t}_throwIfClosed(){if(this.closed)throw new Ih}next(e){si(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let t of this.currentObservers)t.next(e)}})}error(e){si(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=e;let{observers:t}=this;for(;t.length;)t.shift().error(e)}})}complete(){si(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:e}=this;for(;e.length;)e.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var e;return((e=this.observers)===null||e===void 0?void 0:e.length)>0}_trySubscribe(e){return this._throwIfClosed(),super._trySubscribe(e)}_subscribe(e){return this._throwIfClosed(),this._checkFinalizedStatuses(e),this._innerSubscribe(e)}_innerSubscribe(e){let{hasError:t,isStopped:r,observers:i}=this;return t||r?Jc:(this.currentObservers=null,i.push(e),new ne(()=>{this.currentObservers=null,fr(i,e)}))}_checkFinalizedStatuses(e){let{hasError:t,thrownError:r,isStopped:i}=this;t?e.error(r):i&&e.complete()}asObservable(){let e=new z;return e.source=this,e}};I.create=(n,e)=>new $a(n,e);var $a=class extends I{constructor(e,t){super(),this.destination=e,this.source=t}next(e){var t,r;(r=(t=this.destination)===null||t===void 0?void 0:t.next)===null||r===void 0||r.call(t,e)}error(e){var t,r;(r=(t=this.destination)===null||t===void 0?void 0:t.error)===null||r===void 0||r.call(t,e)}complete(){var e,t;(t=(e=this.destination)===null||e===void 0?void 0:e.complete)===null||t===void 0||t.call(e)}_subscribe(e){var t,r;return(r=(t=this.source)===null||t===void 0?void 0:t.subscribe(e))!==null&&r!==void 0?r:Jc}};var hr=class extends I{constructor(e){super(),this._value=e}get value(){return this.getValue()}_subscribe(e){let t=super._subscribe(e);return!t.closed&&e.next(this._value),t}getValue(){let{hasError:e,thrownError:t,_value:r}=this;if(e)throw t;return this._throwIfClosed(),r}next(e){super.next(this._value=e)}};var oo={now(){return(oo.delegate||Date).now()},delegate:void 0};var Ga=class extends I{constructor(e=1/0,t=1/0,r=oo){super(),this._bufferSize=e,this._windowTime=t,this._timestampProvider=r,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=t===1/0,this._bufferSize=Math.max(1,e),this._windowTime=Math.max(1,t)}next(e){let{isStopped:t,_buffer:r,_infiniteTimeWindow:i,_timestampProvider:o,_windowTime:a}=this;t||(r.push(e),!i&&r.push(o.now()+a)),this._trimBuffer(),super.next(e)}_subscribe(e){this._throwIfClosed(),this._trimBuffer();let t=this._innerSubscribe(e),{_infiniteTimeWindow:r,_buffer:i}=this,o=i.slice();for(let a=0;a<o.length&&!e.closed;a+=r?1:2)e.next(o[a]);return this._checkFinalizedStatuses(e),t}_trimBuffer(){let{_bufferSize:e,_timestampProvider:t,_buffer:r,_infiniteTimeWindow:i}=this,o=(i?1:2)*e;if(e<1/0&&o<r.length&&r.splice(0,r.length-o),!i){let a=t.now(),s=0;for(let l=1;l<r.length&&r[l]<=a;l+=2)s=l;s&&r.splice(0,s+1)}}};var Wa=class extends ne{constructor(e,t){super()}schedule(e,t=0){return this}};var ao={setInterval(n,e,...t){let{delegate:r}=ao;return r?.setInterval?r.setInterval(n,e,...t):setInterval(n,e,...t)},clearInterval(n){let{delegate:e}=ao;return(e?.clearInterval||clearInterval)(n)},delegate:void 0};var qa=class extends Wa{constructor(e,t){super(e,t),this.scheduler=e,this.work=t,this.pending=!1}schedule(e,t=0){var r;if(this.closed)return this;this.state=e;let i=this.id,o=this.scheduler;return i!=null&&(this.id=this.recycleAsyncId(o,i,t)),this.pending=!0,this.delay=t,this.id=(r=this.id)!==null&&r!==void 0?r:this.requestAsyncId(o,this.id,t),this}requestAsyncId(e,t,r=0){return ao.setInterval(e.flush.bind(e,this),r)}recycleAsyncId(e,t,r=0){if(r!=null&&this.delay===r&&this.pending===!1)return t;t!=null&&ao.clearInterval(t)}execute(e,t){if(this.closed)return new Error("executing a cancelled action");this.pending=!1;let r=this._execute(e,t);if(r)return r;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(e,t){let r=!1,i;try{this.work(e)}catch(o){r=!0,i=o||new Error("Scheduled action threw falsy error")}if(r)return this.unsubscribe(),i}unsubscribe(){if(!this.closed){let{id:e,scheduler:t}=this,{actions:r}=t;this.work=this.state=this.scheduler=null,this.pending=!1,fr(r,this),e!=null&&(this.id=this.recycleAsyncId(t,e,null)),this.delay=null,super.unsubscribe()}}};var ci=class n{constructor(e,t=n.now){this.schedulerActionCtor=e,this.now=t}schedule(e,t=0,r){return new this.schedulerActionCtor(this,e).schedule(r,t)}};ci.now=oo.now;var Ya=class extends ci{constructor(e,t=ci.now){super(e,t),this.actions=[],this._active=!1}flush(e){let{actions:t}=this;if(this._active){t.push(e);return}let r;this._active=!0;do if(r=e.execute(e.state,e.delay))break;while(e=t.shift());if(this._active=!1,r){for(;e=t.shift();)e.unsubscribe();throw r}}};var so=new Ya(qa),kh=so;var gr=new z(n=>n.complete());function Ka(n){return n&&Y(n.schedule)}function od(n){return n[n.length-1]}function Mh(n){return Y(od(n))?n.pop():void 0}function Pn(n){return Ka(od(n))?n.pop():void 0}function Nh(n,e){return typeof od(n)=="number"?n.pop():e}function Ah(n,e,t,r){function i(o){return o instanceof t?o:new t(function(a){a(o)})}return new(t||(t=Promise))(function(o,a){function s(d){try{c(r.next(d))}catch(u){a(u)}}function l(d){try{c(r.throw(d))}catch(u){a(u)}}function c(d){d.done?o(d.value):i(d.value).then(s,l)}c((r=r.apply(n,e||[])).next())})}function Th(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],r=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&r>=n.length&&(n=void 0),{value:n&&n[r++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function br(n){return this instanceof br?(this.v=n,this):new br(n)}function Rh(n,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=t.apply(n,e||[]),i,o=[];return i=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),s("next"),s("throw"),s("return",a),i[Symbol.asyncIterator]=function(){return this},i;function a(f){return function(h){return Promise.resolve(h).then(f,u)}}function s(f,h){r[f]&&(i[f]=function(y){return new Promise(function(w,T){o.push([f,y,w,T])>1||l(f,y)})},h&&(i[f]=h(i[f])))}function l(f,h){try{c(r[f](h))}catch(y){p(o[0][3],y)}}function c(f){f.value instanceof br?Promise.resolve(f.value.v).then(d,u):p(o[0][2],f)}function d(f){l("next",f)}function u(f){l("throw",f)}function p(f,h){f(h),o.shift(),o.length&&l(o[0][0],o[0][1])}}function Oh(n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=n[Symbol.asyncIterator],t;return e?e.call(n):(n=typeof Th=="function"?Th(n):n[Symbol.iterator](),t={},r("next"),r("throw"),r("return"),t[Symbol.asyncIterator]=function(){return this},t);function r(o){t[o]=n[o]&&function(a){return new Promise(function(s,l){a=n[o](a),i(s,l,a.done,a.value)})}}function i(o,a,s,l){Promise.resolve(l).then(function(c){o({value:c,done:s})},a)}}var Za=(n=>n&&typeof n.length=="number"&&typeof n!="function");function Xa(n){return Y(n?.then)}function Qa(n){return Y(n[li])}function Ja(n){return Symbol.asyncIterator&&Y(n?.[Symbol.asyncIterator])}function es(n){return new TypeError(`You provided ${n!==null&&typeof n=="object"?"an invalid object":`'${n}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function tw(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var ts=tw();function ns(n){return Y(n?.[ts])}function rs(n){return Rh(this,arguments,function*(){let t=n.getReader();try{for(;;){let{value:r,done:i}=yield br(t.read());if(i)return yield br(void 0);yield yield br(r)}}finally{t.releaseLock()}})}function is(n){return Y(n?.getReader)}function he(n){if(n instanceof z)return n;if(n!=null){if(Qa(n))return nw(n);if(Za(n))return rw(n);if(Xa(n))return iw(n);if(Ja(n))return Fh(n);if(ns(n))return ow(n);if(is(n))return aw(n)}throw es(n)}function nw(n){return new z(e=>{let t=n[li]();if(Y(t.subscribe))return t.subscribe(e);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function rw(n){return new z(e=>{for(let t=0;t<n.length&&!e.closed;t++)e.next(n[t]);e.complete()})}function iw(n){return new z(e=>{n.then(t=>{e.closed||(e.next(t),e.complete())},t=>e.error(t)).then(null,za)})}function ow(n){return new z(e=>{for(let t of n)if(e.next(t),e.closed)return;e.complete()})}function Fh(n){return new z(e=>{sw(n,e).catch(t=>e.error(t))})}function aw(n){return Fh(rs(n))}function sw(n,e){var t,r,i,o;return Ah(this,void 0,void 0,function*(){try{for(t=Oh(n);r=yield t.next(),!r.done;){let a=r.value;if(e.next(a),e.closed)return}}catch(a){i={error:a}}finally{try{r&&!r.done&&(o=t.return)&&(yield o.call(t))}finally{if(i)throw i.error}}e.complete()})}function dt(n,e,t,r=0,i=!1){let o=e.schedule(function(){t(),i?n.add(this.schedule(null,r)):this.unsubscribe()},r);if(n.add(o),!i)return o}function os(n,e=0){return J((t,r)=>{t.subscribe(oe(r,i=>dt(r,n,()=>r.next(i),e),()=>dt(r,n,()=>r.complete(),e),i=>dt(r,n,()=>r.error(i),e)))})}function as(n,e=0){return J((t,r)=>{r.add(n.schedule(()=>t.subscribe(r),e))})}function Ph(n,e){return he(n).pipe(as(e),os(e))}function Lh(n,e){return he(n).pipe(as(e),os(e))}function Vh(n,e){return new z(t=>{let r=0;return e.schedule(function(){r===n.length?t.complete():(t.next(n[r++]),t.closed||this.schedule())})})}function jh(n,e){return new z(t=>{let r;return dt(t,e,()=>{r=n[ts](),dt(t,e,()=>{let i,o;try{({value:i,done:o}=r.next())}catch(a){t.error(a);return}o?t.complete():t.next(i)},0,!0)}),()=>Y(r?.return)&&r.return()})}function ss(n,e){if(!n)throw new Error("Iterable cannot be null");return new z(t=>{dt(t,e,()=>{let r=n[Symbol.asyncIterator]();dt(t,e,()=>{r.next().then(i=>{i.done?t.complete():t.next(i.value)})},0,!0)})})}function Bh(n,e){return ss(rs(n),e)}function Hh(n,e){if(n!=null){if(Qa(n))return Ph(n,e);if(Za(n))return Vh(n,e);if(Xa(n))return Lh(n,e);if(Ja(n))return ss(n,e);if(ns(n))return jh(n,e);if(is(n))return Bh(n,e)}throw es(n)}function un(n,e){return e?Hh(n,e):he(n)}function yr(...n){let e=Pn(n);return un(n,e)}var zh=oi(n=>function(){n(this),this.name="EmptyError",this.message="no elements in sequence"});function ad(n,e){let t=typeof e=="object";return new Promise((r,i)=>{let o=new kt({next:a=>{r(a),o.unsubscribe()},error:i,complete:()=>{t?r(e.defaultValue):i(new zh)}});n.subscribe(o)})}function Uh(n){return n instanceof Date&&!isNaN(n)}function _e(n,e){return J((t,r)=>{let i=0;t.subscribe(oe(r,o=>{r.next(n.call(e,o,i++))}))})}var{isArray:lw}=Array;function cw(n,e){return lw(e)?n(...e):n(e)}function $h(n){return _e(e=>cw(n,e))}var{isArray:dw}=Array,{getPrototypeOf:uw,prototype:fw,keys:mw}=Object;function Gh(n){if(n.length===1){let e=n[0];if(dw(e))return{args:e,keys:null};if(pw(e)){let t=mw(e);return{args:t.map(r=>e[r]),keys:t}}}return{args:n,keys:null}}function pw(n){return n&&typeof n=="object"&&uw(n)===fw}function Wh(n,e){return n.reduce((t,r,i)=>(t[r]=e[i],t),{})}function qh(n,e,t,r,i,o,a,s){let l=[],c=0,d=0,u=!1,p=()=>{u&&!l.length&&!c&&e.complete()},f=y=>c<r?h(y):l.push(y),h=y=>{o&&e.next(y),c++;let w=!1;he(t(y,d++)).subscribe(oe(e,T=>{i?.(T),o?f(T):e.next(T)},()=>{w=!0},void 0,()=>{if(w)try{for(c--;l.length&&c<r;){let T=l.shift();a?dt(e,a,()=>h(T)):h(T)}p()}catch(T){e.error(T)}}))};return n.subscribe(oe(e,f,()=>{u=!0,p()})),()=>{s?.()}}function di(n,e,t=1/0){return Y(e)?di((r,i)=>_e((o,a)=>e(r,o,i,a))(he(n(r,i))),t):(typeof e=="number"&&(t=e),J((r,i)=>qh(r,i,n,t)))}function ls(n=1/0){return di(Fn,n)}function Yh(){return ls(1)}function sd(...n){return Yh()(un(n,Pn(n)))}function ld(n){return new z(e=>{he(n()).subscribe(e)})}function cd(...n){let e=Mh(n),{args:t,keys:r}=Gh(n),i=new z(o=>{let{length:a}=t;if(!a){o.complete();return}let s=new Array(a),l=a,c=a;for(let d=0;d<a;d++){let u=!1;he(t[d]).subscribe(oe(o,p=>{u||(u=!0,c--),s[d]=p},()=>l--,void 0,()=>{(!l||!u)&&(c||o.next(r?Wh(r,s):s),o.complete())}))}});return e?i.pipe($h(e)):i}function Kh(n=0,e,t=kh){let r=-1;return e!=null&&(Ka(e)?t=e:r=e),new z(i=>{let o=Uh(n)?+n-t.now():n;o<0&&(o=0);let a=0;return t.schedule(function(){i.closed||(i.next(a++),0<=r?this.schedule(void 0,r):i.complete())},o)})}function vr(...n){let e=Pn(n),t=Nh(n,1/0),r=n;return r.length?r.length===1?he(r[0]):ls(t)(un(r,e)):gr}function ze(n,e){return J((t,r)=>{let i=0;t.subscribe(oe(r,o=>n.call(e,o,i++)&&r.next(o)))})}function Zh(n){return J((e,t)=>{let r=!1,i=null,o=null,a=!1,s=()=>{if(o?.unsubscribe(),o=null,r){r=!1;let c=i;i=null,t.next(c)}a&&t.complete()},l=()=>{o=null,a&&t.complete()};e.subscribe(oe(t,c=>{r=!0,i=c,o||he(n(c)).subscribe(o=oe(t,s,l))},()=>{a=!0,(!r||!o||o.closed)&&t.complete()}))})}function cs(n,e=so){return Zh(()=>Kh(n,e))}function dd(n,e){return Y(e)?di(n,e,1):di(n,1)}function ud(n,e=so){return J((t,r)=>{let i=null,o=null,a=null,s=()=>{if(i){i.unsubscribe(),i=null;let c=o;o=null,r.next(c)}};function l(){let c=a+n,d=e.now();if(d<c){i=this.schedule(void 0,c-d),r.add(i);return}s()}t.subscribe(oe(r,c=>{o=c,a=e.now(),i||(i=e.schedule(l,n),r.add(i))},()=>{s(),r.complete()},void 0,()=>{o=i=null}))})}function fd(n){return n<=0?()=>gr:J((e,t)=>{let r=0;e.subscribe(oe(t,i=>{++r<=n&&(t.next(i),n<=r&&t.complete())}))})}function ds(n,e=Fn){return n=n??hw,J((t,r)=>{let i,o=!0;t.subscribe(oe(r,a=>{let s=e(a);(o||!n(i,s))&&(o=!1,i=s,r.next(a))}))})}function hw(n,e){return n===e}function ui(n){return J((e,t)=>{try{e.subscribe(t)}finally{t.add(n)}})}function md(){return J((n,e)=>{let t,r=!1;n.subscribe(oe(e,i=>{let o=t;t=i,r&&e.next([o,i]),r=!0}))})}function Xh(n={}){let{connector:e=()=>new I,resetOnError:t=!0,resetOnComplete:r=!0,resetOnRefCountZero:i=!0}=n;return o=>{let a,s,l,c=0,d=!1,u=!1,p=()=>{s?.unsubscribe(),s=void 0},f=()=>{p(),a=l=void 0,d=u=!1},h=()=>{let y=a;f(),y?.unsubscribe()};return J((y,w)=>{c++,!u&&!d&&p();let T=l=l??e();w.add(()=>{c--,c===0&&!u&&!d&&(s=pd(h,i))}),T.subscribe(w),!a&&c>0&&(a=new kt({next:B=>T.next(B),error:B=>{u=!0,p(),s=pd(f,t,B),T.error(B)},complete:()=>{d=!0,p(),s=pd(f,r),T.complete()}}),he(y).subscribe(a))})(o)}}function pd(n,e,...t){if(e===!0){n();return}if(e===!1)return;let r=new kt({next:()=>{r.unsubscribe(),n()}});return he(e(...t)).subscribe(r)}function hd(n,e,t){let r,i=!1;return n&&typeof n=="object"?{bufferSize:r=1/0,windowTime:e=1/0,refCount:i=!1,scheduler:t}=n:r=n??1/0,Xh({connector:()=>new Ga(r,e,t),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:i})}function gd(n){return ze((e,t)=>n<=t)}function _r(...n){let e=Pn(n);return J((t,r)=>{(e?sd(n,t,e):sd(n,t)).subscribe(r)})}function lo(n,e){return J((t,r)=>{let i=null,o=0,a=!1,s=()=>a&&!i&&r.complete();t.subscribe(oe(r,l=>{i?.unsubscribe();let c=0,d=o++;he(n(l,d)).subscribe(i=oe(r,u=>r.next(e?e(l,u,d,c++):u),()=>{i=null,s()}))},()=>{a=!0,s()}))})}function Ze(n){return J((e,t)=>{he(n).subscribe(oe(t,()=>t.complete(),io)),!t.closed&&e.subscribe(t)})}function bd(n,e=!1){return J((t,r)=>{let i=0;t.subscribe(oe(r,o=>{let a=n(o,i++);(a||e)&&r.next(o),!a&&r.complete()}))})}function yd(n,e,t){let r=Y(n)||e||t?{next:n,error:e,complete:t}:n;return r?J((i,o)=>{var a;(a=r.subscribe)===null||a===void 0||a.call(r);let s=!0;i.subscribe(oe(o,l=>{var c;(c=r.next)===null||c===void 0||c.call(r,l),o.next(l)},()=>{var l;s=!1,(l=r.complete)===null||l===void 0||l.call(r),o.complete()},l=>{var c;s=!1,(c=r.error)===null||c===void 0||c.call(r,l),o.error(l)},()=>{var l,c;s&&((l=r.unsubscribe)===null||l===void 0||l.call(r)),(c=r.finalize)===null||c===void 0||c.call(r)}))}):Fn}var Od="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",_=class extends Error{code;constructor(e,t){super(jn(e,t)),this.code=e}};function gw(n){return`NG0${Math.abs(n)}`}function jn(n,e){return`${gw(n)}${e?": "+e:""}`}function fe(n){for(let e in n)if(n[e]===fe)return e;throw Error("")}function rg(n,e){for(let t in e)Object.hasOwn(e,t)&&!Object.hasOwn(n,t)&&(n[t]=e[t])}function bs(n){if(typeof n=="string")return n;if(Array.isArray(n))return`[${n.map(bs).join(", ")}]`;if(n==null)return""+n;let e=n.overriddenName||n.name;if(e)return`${e}`;let t=n.toString();if(t==null)return""+t;let r=t.indexOf(`
`);return r>=0?t.slice(0,r):t}function ys(n,e){return n?e?`${n} ${e}`:n:e||""}var bw=fe({__forward_ref__:fe});function ft(n){return n.__forward_ref__=ft,n}function Ue(n){return Fd(n)?n():n}function Fd(n){return typeof n=="function"&&Object.hasOwn(n,bw)&&n.__forward_ref__===ft}function G(n){return{token:n.token,providedIn:n.providedIn||null,factory:n.factory,value:void 0}}function vs(n){return yw(n,_s)}function yw(n,e){return Object.hasOwn(n,e)&&n[e]||null}function vw(n){let e=n?.[_s]??null;return e||null}function _d(n){return n&&Object.hasOwn(n,fs)?n[fs]:null}var _s=fe({\u0275prov:fe}),fs=fe({\u0275inj:fe}),g=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,t){this._desc=e,this.\u0275prov=void 0,typeof t=="number"?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.\u0275prov=G({token:this,providedIn:t.providedIn||"root",factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function Pd(n){return n&&!!n.\u0275providers}var ho=fe({\u0275cmp:fe}),go=fe({\u0275dir:fe}),Ld=fe({\u0275pipe:fe});var fo=fe({\u0275fac:fe}),Sr=fe({__NG_ELEMENT_ID__:fe}),Qh=fe({__NG_ENV_ID__:fe});function Bn(n){return Vd(n,"@Component"),n[ho]||null}function xs(n){return Vd(n,"@Directive"),n[go]||null}function ig(n){return Vd(n,"@Pipe"),n[Ld]||null}function Vd(n,e){if(n==null)throw new _(-919,!1)}function Cs(n){return typeof n=="string"?n:n==null?"":String(n)}var og=fe({ngErrorCode:fe}),_w=fe({ngErrorMessage:fe}),xw=fe({ngTokenPath:fe});function jd(n,e){return ag("",-200,e)}function ws(n,e){throw new _(-201,!1)}function ag(n,e,t){let r=new _(e,n);return r[og]=e,r[_w]=n,t&&(r[xw]=t),r}function Cw(n){return n[og]}var xd;function sg(){return xd}function nt(n){let e=xd;return xd=n,e}function Bd(n,e,t){let r=vs(n);if(r&&r.providedIn=="root")return r.value===void 0?r.value=r.factory():r.value;if(t&8)return null;if(e!==void 0)return e;ws(n,"")}var Hn=globalThis;var ww={},xr=ww,Dw="__NG_DI_FLAG__",Cd=class{injector;constructor(e){this.injector=e}retrieve(e,t){let r=Cr(t)||0;try{return this.injector.get(e,r&8?null:xr,r)}catch(i){if(ii(i))return i;throw i}}};function Ew(n,e=0){let t=ja();if(t===void 0)throw new _(-203,!1);if(t===null)return Bd(n,void 0,e);{let r=Sw(e),i=t.retrieve(n,r);if(ii(i)){if(r.optional)return null;throw i}return i}}function F(n,e=0){return(sg()||Ew)(Ue(n),e)}function m(n,e){return F(n,Cr(e))}function Cr(n){return typeof n>"u"||typeof n=="number"?n:0|(n.optional&&8)|(n.host&&1)|(n.self&&2)|(n.skipSelf&&4)}function Sw(n){return{optional:!!(n&8),host:!!(n&1),self:!!(n&2),skipSelf:!!(n&4)}}function wd(n){let e=[];for(let t=0;t<n.length;t++){let r=Ue(n[t]);if(Array.isArray(r)){if(r.length===0)throw new _(900,!1);let i,o=0;for(let a=0;a<r.length;a++){let s=r[a],l=Iw(s);typeof l=="number"?l===-1?i=s.token:o|=l:i=s}e.push(F(i,o))}else e.push(F(r))}return e}function Iw(n){return n[Dw]}function wr(n,e){let t=Object.hasOwn(n,fo);return t?n[fo]:null}function lg(n,e,t){if(n.length!==e.length)return!1;for(let r=0;r<n.length;r++){let i=n[r],o=e[r];if(t&&(i=t(i),o=t(o)),o!==i)return!1}return!0}function cg(n){return n.flat(Number.POSITIVE_INFINITY)}function Ds(n,e){n.forEach(t=>Array.isArray(t)?Ds(t,e):e(t))}function Hd(n,e,t){e>=n.length?n.push(t):n.splice(e,0,t)}function bo(n,e){return e>=n.length-1?n.pop():n.splice(e,1)[0]}function dg(n,e){let t=[];for(let r=0;r<n;r++)t.push(e);return t}function ug(n,e,t,r){let i=n.length;if(i==e)n.push(t,r);else if(i===1)n.push(r,n[0]),n[0]=t;else{for(i--,n.push(n[i-1],n[i]);i>e;){let o=i-2;n[i]=n[o],i--}n[e]=t,n[e+1]=r}}function Es(n,e,t){let r=pi(n,e);return r>=0?n[r|1]=t:(r=~r,ug(n,r,e,t)),r}function Ss(n,e){let t=pi(n,e);if(t>=0)return n[t|1]}function pi(n,e){return kw(n,e,1)}function kw(n,e,t){let r=0,i=n.length>>t;for(;i!==r;){let o=r+(i-r>>1),a=n[o<<t];if(e===a)return o<<t;a>e?i=o:r=o+1}return~(i<<t)}var zn={},ut=[],Ir=new g(""),zd=new g("",-1),Ud=new g(""),mi=class{get(e,t=xr){if(t===xr){let i=ag("",-201);throw i.name="\u0275NotFound",i}return t}};function $t(n){return{\u0275providers:n}}function fg(n){return $t([{provide:Ir,multi:!0,useValue:n}])}function mg(...n){return{\u0275providers:$d(!0,n),\u0275fromNgModule:!0}}function $d(n,...e){let t=[],r=new Set,i,o=a=>{t.push(a)};return Ds(e,a=>{let s=a;ms(s,o,[],r)&&(i||=[],i.push(s))}),i!==void 0&&pg(i,o),t}function pg(n,e){for(let t=0;t<n.length;t++){let{ngModule:r,providers:i}=n[t];Gd(i,o=>{e(o,r)})}}function ms(n,e,t,r){if(n=Ue(n),!n)return!1;let i=null,o=_d(n),a=!o&&Bn(n);if(!o&&!a){let l=n.ngModule;if(o=_d(l),o)i=l;else return!1}else{if(a&&!a.standalone)return!1;i=n}let s=r.has(i);if(a){if(s)return!1;if(r.add(i),a.dependencies){let l=typeof a.dependencies=="function"?a.dependencies():a.dependencies;for(let c of l)ms(c,e,t,r)}}else if(o){if(o.imports!=null&&!s){r.add(i);let c;Ds(o.imports,d=>{ms(d,e,t,r)&&(c||=[],c.push(d))}),c!==void 0&&pg(c,e)}if(!s){let c=wr(i)||(()=>new i);e({provide:i,useFactory:c,deps:ut},i),e({provide:Ud,useValue:i,multi:!0},i),e({provide:Ir,useValue:()=>F(i),multi:!0},i)}let l=o.providers;if(l!=null&&!s){let c=n;Gd(l,d=>{e(d,c)})}}else return!1;return i!==n&&n.providers!==void 0}function Gd(n,e){for(let t of n)Pd(t)&&(t=t.\u0275providers),Array.isArray(t)?Gd(t,e):e(t)}var Mw=fe({provide:String,useValue:fe});function hg(n){return n!==null&&typeof n=="object"&&Mw in n}function Nw(n){return!!(n&&n.useExisting)}function Tw(n){return!!(n&&n.useFactory)}function Dr(n){return typeof n=="function"}function gg(n){return!!n.useClass}var yo=new g(""),us={},Jh={},vd;function hi(){return vd===void 0&&(vd=new mi),vd}var Oe=class{},Er=class extends Oe{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,t,r,i){super(),this.parent=t,this.source=r,this.scopes=i,Ed(e,a=>this.processProvider(a)),this.records.set(zd,fi(void 0,this)),i.has("environment")&&this.records.set(Oe,fi(void 0,this));let o=this.records.get(yo);o!=null&&typeof o.value=="string"&&this.scopes.add(o.value),this.injectorDefTypes=new Set(this.get(Ud,ut,{self:!0}))}retrieve(e,t){let r=Cr(t)||0;try{return this.get(e,xr,r)}catch(i){if(ii(i))return i;throw i}}destroy(){co(this),this._destroyed=!0;let e=S(null);try{for(let r of this._ngOnDestroyHooks)r.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let r of t)r()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),S(e)}}onDestroy(e){return co(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){co(this);let t=zt(this),r=nt(void 0),i;try{return e()}finally{zt(t),nt(r)}}get(e,t=xr,r){if(co(this),Object.hasOwn(e,Qh))return e[Qh](this);let i=Cr(r),o,a=zt(this),s=nt(void 0);try{if(!(i&4)){let c=this.records.get(e);if(c===void 0){let d=Pw(e)&&vs(e);d&&this.injectableDefInScope(d)?c=fi(Dd(e),us):c=null,this.records.set(e,c)}if(c!=null)return this.hydrate(e,c,i)}let l=i&2?hi():this.parent;return t=i&8&&t===xr?null:t,l.get(e,t)}catch(l){let c=Cw(l);throw c===-200||c===-201?new _(c,null):l}finally{nt(s),zt(a)}}resolveInjectorInitializers(){let e=S(null),t=zt(this),r=nt(void 0),i;try{let o=this.get(Ir,ut,{self:!0});for(let a of o)a()}finally{zt(t),nt(r),S(e)}}toString(){return"R3Injector[...]"}processProvider(e){e=Ue(e);let t=Dr(e)?e:Ue(e&&e.provide),r=Rw(e);if(!Dr(e)&&e.multi===!0){let i=this.records.get(t);i||(i=fi(void 0,us,!0),i.factory=()=>wd(i.multi),this.records.set(t,i)),t=e,i.multi.push(e)}this.records.set(t,r)}hydrate(e,t,r){let i=S(null);try{if(t.value===Jh)throw jd("");return t.value===us&&(t.value=Jh,t.value=t.factory(void 0,r)),typeof t.value=="object"&&t.value&&Fw(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{S(i)}}injectableDefInScope(e){if(!e.providedIn)return!1;let t=Ue(e.providedIn);return typeof t=="string"?t==="any"||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(e){let t=this._onDestroyHooks.indexOf(e);t!==-1&&this._onDestroyHooks.splice(t,1)}};function Dd(n){let e=vs(n),t=e!==null?e.factory:wr(n);if(t!==null)return t;if(n instanceof g)throw new _(-204,!1);if(n instanceof Function)return Aw(n);throw new _(-204,!1)}function Aw(n){if(n.length>0)throw new _(-204,!1);let t=vw(n);return t!==null?()=>t.factory(n):()=>new n}function Rw(n){if(hg(n))return fi(void 0,n.useValue);{let e=Wd(n);return fi(e,us)}}function Wd(n,e,t){let r;if(Dr(n)){let i=Ue(n);return wr(i)||Dd(i)}else if(hg(n))r=()=>Ue(n.useValue);else if(Tw(n))r=()=>n.useFactory(...wd(n.deps||[]));else if(Nw(n))r=(i,o)=>F(Ue(n.useExisting),o!==void 0&&o&8?8:void 0);else{let i=Ue(n&&(n.useClass||n.provide));if(Ow(n))r=()=>new i(...wd(n.deps));else return wr(i)||Dd(i)}return r}function co(n){if(n.destroyed)throw new _(-205,!1)}function fi(n,e,t=!1){return{factory:n,value:e,multi:t?[]:void 0}}function Ow(n){return!!n.deps}function Fw(n){return n!==null&&typeof n=="object"&&typeof n.ngOnDestroy=="function"}function Pw(n){return typeof n=="function"||typeof n=="object"&&n.ngMetadataName==="InjectionToken"}function Ed(n,e){for(let t of n)Array.isArray(t)?Ed(t,e):t&&Pd(t)?Ed(t.\u0275providers,e):e(t)}function Nt(n,e){let t;n instanceof Er?(co(n),t=n):t=new Cd(n);let r,i=zt(t),o=nt(void 0);try{return e()}finally{zt(i),nt(o)}}function bg(){return sg()!==void 0||ja()!=null}var Tt=0,M=1,A=2,Se=3,mt=4,Le=5,Un=6,gi=7,Ie=8,Gt=9,At=10,me=11,bi=12,qd=13,kr=14,$e=15,hn=16,Mr=17,Wt=18,vo=19,Yd=20,fn=21,Is=22,mn=23,rt=24,Nr=25,yg=26,yi=27,ke=28,vg=1,Kd=6,$n=7,_o=8,Tr=9,Me=10;function gn(n){return Array.isArray(n)&&typeof n[vg]=="object"}function pt(n){return Array.isArray(n)&&n[vg]===!0}function Zd(n){return(n.flags&4)!==0}function bn(n){return n.componentOffset>-1}function vi(n){return(n.flags&1)===1}function yn(n){return!!n.template}function _i(n){return(n[A]&512)!==0}function Ar(n){return(n[A]&256)===256}var be=(function(n){return n[n.NONE=0]="NONE",n[n.HTML=1]="HTML",n[n.STYLE=2]="STYLE",n[n.SCRIPT=3]="SCRIPT",n[n.URL=4]="URL",n[n.RESOURCE_URL=5]="RESOURCE_URL",n[n.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",n})(be||{}),uo,Vn="svg",ks="math",Sd="",eg="*",Id=()=>Object.create(null);function Lw(){return uo||(uo=Id(),Ln(be.HTML,void 0,[["iframe",["srcdoc"]],["*",["innerHTML","outerHTML"]]]),Ln(be.STYLE,void 0,[["*",["style"]]]),Ln(be.URL,void 0,[["*",["formAction"]],["area",["href"]],["a",["href","xlink:href"]],["form",["action"]]]),Ln(be.URL,ks,[["*",["href","xlink:href"]]]),Ln(be.RESOURCE_URL,void 0,[["base",["href"]],["embed",["src"]],["frame",["src"]],["iframe",["src"]],["link",["href"]],["object",["codebase","data"]]]),Ln(be.URL,Vn,[["a",["href","xlink:href"]]]),Ln(be.ATTRIBUTE_NO_BINDING,Vn,[["animate",["attributeName","values","to","from"]],["set",["to","attributeName"]],["animateMotion",["attributeName"]],["animateTransform",["attributeName"]]]),Ln(be.ATTRIBUTE_NO_BINDING,void 0,[["unknown",["attributeName","values","to","from","sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]],["iframe",["sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]]]),uo)}function Ln(n,e,t){let r=e??Sd;for(let[i,o]of t){let a=i.toLowerCase();for(let s of o){let l=s.toLowerCase(),c=uo[l]??=Id(),d=c[r]??=Id();d[a]=n}}}function _g(n,e,t){let r=Lw(),i=e.replace(/^:+/,"").toLowerCase(),o=r[i];if(!o)return be.NONE;let a=n.toLowerCase(),s;if(t){let l=o[t];l&&(s=l[a]??l[eg])}if(s===void 0){let l=o[Sd];l&&(s=l[a]??l[eg])}if(s===void 0&&(!t||t===Sd)){let l=o[Vn];l&&(s=l[a])}return s??be.NONE}function Ge(n){for(;Array.isArray(n);)n=n[Tt];return n}function Xd(n,e){return Ge(e[n])}function Xe(n,e){return Ge(e[n.index])}function Ms(n,e){return n.data[e]}function xg(n,e){return n[e]}function ht(n,e){let t=e[n];return gn(t)?t:t[Tt]}function Cg(n){return(n[A]&4)===4}function Ns(n){return(n[A]&128)===128}function wg(n){return pt(n[Se])}function gt(n,e){return e==null?null:n[e]}function Qd(n){n[Mr]=0}function Jd(n){n[A]&1024||(n[A]|=1024,Ns(n)&&Rr(n))}function Dg(n,e){for(;n>0;)e=e[kr],n--;return e}function xo(n){return!!(n[A]&5120||n[rt]?.dirty)}function Ts(n){n[At].changeDetectionScheduler?.notify(8),n[A]&64&&(n[A]|=1024),xo(n)&&Rr(n)}function Rr(n){n[At].changeDetectionScheduler?.notify(0);let e=pn(n);for(;e!==null&&!(e[A]&4096||(e[A]|=4096,!Ns(e)));)e=pn(e)}function As(n,e){if(Ar(n))throw new _(911,!1);n[fn]===null&&(n[fn]=[]),n[fn].push(e)}function Eg(n,e){if(n[fn]===null)return;let t=n[fn].indexOf(e);t!==-1&&n[fn].splice(t,1)}function pn(n){let e=n[Se];return pt(e)?e[Se]:e}function eu(n){return n[gi]??=[]}function tu(n){return n.cleanup??=[]}function Sg(n,e,t,r){let i=eu(e);i.push(t),n.firstCreatePass&&tu(n).push(r,i.length-1)}var H={lFrame:Lg(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var kd=!1;function Ig(){return H.lFrame.elementDepthCount}function kg(){H.lFrame.elementDepthCount++}function nu(){H.lFrame.elementDepthCount--}function Rs(){return H.bindingsEnabled}function ru(){return H.skipHydrationRootTNode!==null}function iu(n){return H.skipHydrationRootTNode===n}function ou(){H.skipHydrationRootTNode=null}function R(){return H.lFrame.lView}function xe(){return H.lFrame.tView}function Os(n){return H.lFrame.contextLView=n,n[Ie]}function Fs(n){return H.lFrame.contextLView=null,n}function Ve(){let n=au();for(;n!==null&&n.type===64;)n=n.parent;return n}function au(){return H.lFrame.currentTNode}function Mg(){let n=H.lFrame,e=n.currentTNode;return n.isParent?e:e.parent}function xi(n,e){let t=H.lFrame;t.currentTNode=n,t.isParent=e}function su(){return H.lFrame.isParent}function lu(){H.lFrame.isParent=!1}function Ng(){return H.lFrame.contextLView}function cu(){return kd}function mo(n){let e=kd;return kd=n,e}function du(){let n=H.lFrame,e=n.bindingRootIndex;return e===-1&&(e=n.bindingRootIndex=n.tView.bindingStartIndex),e}function Tg(n){return H.lFrame.bindingIndex=n}function Or(){return H.lFrame.bindingIndex++}function uu(n){let e=H.lFrame,t=e.bindingIndex;return e.bindingIndex=e.bindingIndex+n,t}function Ag(){return H.lFrame.inI18n}function Rg(n,e){let t=H.lFrame;t.bindingIndex=t.bindingRootIndex=n,Ps(e)}function Og(){return H.lFrame.currentDirectiveIndex}function Ps(n){H.lFrame.currentDirectiveIndex=n}function Fg(n){let e=H.lFrame.currentDirectiveIndex;return e===-1?null:n[e]}function Ls(){return H.lFrame.currentQueryIndex}function Co(n){H.lFrame.currentQueryIndex=n}function Vw(n){let e=n[M];return e.type===2?e.declTNode:e.type===1?n[Le]:null}function fu(n,e,t){if(t&4){let i=e,o=n;for(;i=i.parent,i===null&&!(t&1);)if(i=Vw(o),i===null||(o=o[kr],i.type&10))break;if(i===null)return!1;e=i,n=o}let r=H.lFrame=Pg();return r.currentTNode=e,r.lView=n,!0}function Vs(n){let e=Pg(),t=n[M];H.lFrame=e,e.currentTNode=t.firstChild,e.lView=n,e.tView=t,e.contextLView=n,e.bindingIndex=t.bindingStartIndex,e.inI18n=!1}function Pg(){let n=H.lFrame,e=n===null?null:n.child;return e===null?Lg(n):e}function Lg(n){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:n,child:null,inI18n:!1};return n!==null&&(n.child=e),e}function Vg(){let n=H.lFrame;return H.lFrame=n.parent,n.currentTNode=null,n.lView=null,n}var mu=Vg;function js(){let n=Vg();n.isParent=!0,n.tView=null,n.selectedIndex=-1,n.contextLView=null,n.elementDepthCount=0,n.currentDirectiveIndex=-1,n.currentNamespace=null,n.bindingRootIndex=-1,n.bindingIndex=-1,n.currentQueryIndex=0}function jg(n){return(H.lFrame.contextLView=Dg(n,H.lFrame.contextLView))[Ie]}function qt(){return H.lFrame.selectedIndex}function Gn(n){H.lFrame.selectedIndex=n}function Ci(){let n=H.lFrame;return Ms(n.tView,n.selectedIndex)}function wi(){H.lFrame.currentNamespace=Vn}function Bs(){jw()}function jw(){H.lFrame.currentNamespace=null}function pu(){return H.lFrame.currentNamespace}var Bg=!0;function Hs(){return Bg}function wo(n){Bg=n}function Md(n,e=null,t=null,r){let i=Hg(n,e,t,r);return i.resolveInjectorInitializers(),i}function Hg(n,e=null,t=null,r,i=new Set){let o=[t||ut,mg(n)],a;return new Er(o,e||hi(),a||null,i)}var U=class n{static THROW_IF_NOT_FOUND=xr;static NULL=new mi;static create(e,t){if(Array.isArray(e))return Md({name:""},t,e,"");{let r=e.name??"";return Md({name:r},e.parent,e.providers,r)}}static \u0275prov=G({token:n,providedIn:"any",factory:()=>F(zd)});static __NG_ELEMENT_ID__=-1},$=new g(""),Ne=class{static __NG_ELEMENT_ID__=Bw;static __NG_ENV_ID__=e=>e},ps=class extends Ne{_lView;constructor(e){super(),this._lView=e}get destroyed(){return Ar(this._lView)}onDestroy(e){let t=this._lView;return As(t,e),()=>Eg(t,e)}};function Bw(){return new ps(R())}var zg=!1,Ug=new g(""),Fr=(()=>{class n{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new hr(!1);debugTaskTracker=m(Ug,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new z(t=>{t.next(!1),t.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),this.debugTaskTracker?.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.debugTaskTracker?.remove(t),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=G({token:n,providedIn:"root",factory:()=>new n})}return n})(),Nd=class extends I{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,bg()&&(this.destroyRef=m(Ne,{optional:!0})??void 0,this.pendingTasks=m(Fr,{optional:!0})??void 0)}emit(e){let t=S(null);try{super.next(e)}finally{S(t)}}subscribe(e,t,r){let i=e,o=t||(()=>null),a=r;if(e&&typeof e=="object"){let l=e;i=l.next?.bind(l),o=l.error?.bind(l),a=l.complete?.bind(l)}this.__isAsync&&(o=this.wrapInTimeout(o),i&&(i=this.wrapInTimeout(i)),a&&(a=this.wrapInTimeout(a)));let s=super.subscribe({next:i,error:o,complete:a});return e instanceof ne&&e.add(s),s}wrapInTimeout(e){return t=>{let r=this.pendingTasks?.add();setTimeout(()=>{try{e(t)}finally{r!==void 0&&this.pendingTasks?.remove(r)}})}}},ee=Nd;function hs(...n){}function hu(n){let e,t;function r(){n=hs;try{t!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{n(),r()}),typeof requestAnimationFrame=="function"&&(t=requestAnimationFrame(()=>{n(),r()})),()=>r()}function $g(n){return queueMicrotask(()=>n()),()=>{n=hs}}var Gg="isAngularZone",N=class n{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new ee(!1);onMicrotaskEmpty=new ee(!1);onStable=new ee(!1);onError=new ee(!1);constructor(e){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:r=!1,shouldCoalesceRunChangeDetection:i=!1,scheduleInRootZone:o=zg}=e;if(typeof Zone>"u")throw new _(908,!1);Zone.assertZonePatched();let a=this;a._nesting=0,a._outer=a._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(a._inner=a._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(a._inner=a._inner.fork(Zone.longStackTraceZoneSpec)),a.shouldCoalesceEventChangeDetection=!i&&r,a.shouldCoalesceRunChangeDetection=i,a.callbackScheduled=!1,a.scheduleInRootZone=o,Uw(a)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Gg)===!0}static assertInAngularZone(){if(!n.isInAngularZone())throw new _(909,!1)}static assertNotInAngularZone(){if(n.isInAngularZone())throw new _(909,!1)}run(e,t,r){return this._inner.run(e,t,r)}runTask(e,t,r,i){let o=this._inner,a=o.scheduleEventTask("NgZoneEvent: "+i,e,Hw,hs,hs);try{return o.runTask(a,t,r)}finally{o.cancelTask(a)}}runGuarded(e,t,r){return this._inner.runGuarded(e,t,r)}runOutsideAngular(e){return this._outer.run(e)}},Hw={};function gu(n){if(n._nesting==0&&!n.hasPendingMicrotasks&&!n.isStable)try{n._nesting++,n.onMicrotaskEmpty.emit(null)}finally{if(n._nesting--,!n.hasPendingMicrotasks)try{n.runOutsideAngular(()=>n.onStable.emit(null))}finally{n.isStable=!0}}}function zw(n){if(n.isCheckStableRunning||n.callbackScheduled)return;n.callbackScheduled=!0;function e(){hu(()=>{n.callbackScheduled=!1,Td(n),n.isCheckStableRunning=!0,gu(n),n.isCheckStableRunning=!1})}n.scheduleInRootZone?Zone.root.run(()=>{e()}):n._outer.run(()=>{e()}),Td(n)}function Uw(n){let e=()=>{zw(n)};n._inner=n._inner.fork({name:"angular",properties:{[Gg]:!0},onInvokeTask:(t,r,i,o,a,s)=>{if($w(s))return t.invokeTask(i,o,a,s);try{return tg(n),t.invokeTask(i,o,a,s)}finally{(n.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||n.shouldCoalesceRunChangeDetection)&&e(),ng(n)}},onInvoke:(t,r,i,o,a,s,l)=>{try{return tg(n),t.invoke(i,o,a,s,l)}finally{n.shouldCoalesceRunChangeDetection&&!n.callbackScheduled&&!Gw(s)&&e(),ng(n)}},onHasTask:(t,r,i,o)=>{t.hasTask(i,o),r===i&&(o.change=="microTask"?(n._hasPendingMicrotasks=o.microTask,Td(n),gu(n)):o.change=="macroTask"&&(n.hasPendingMacrotasks=o.macroTask))},onHandleError:(t,r,i,o)=>(t.handleError(i,o),n.runOutsideAngular(()=>n.onError.emit(o)),!1)})}function Td(n){n._hasPendingMicrotasks||(n.shouldCoalesceEventChangeDetection||n.shouldCoalesceRunChangeDetection)&&n.callbackScheduled===!0?n.hasPendingMicrotasks=!0:n.hasPendingMicrotasks=!1}function tg(n){n._nesting++,n.isStable&&(n.isStable=!1,n.onUnstable.emit(null))}function ng(n){n._nesting--,gu(n)}var po=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new ee;onMicrotaskEmpty=new ee;onStable=new ee;onError=new ee;run(e,t,r){return e.apply(t,r)}runGuarded(e,t,r){return e.apply(t,r)}runOutsideAngular(e){return e()}runTask(e,t,r,i){return e.apply(t,r)}};function $w(n){return Wg(n,"__ignore_ng_zone__")}function Gw(n){return Wg(n,"__scheduler_tick__")}function Wg(n,e){return!Array.isArray(n)||n.length!==1?!1:n[0]?.data?.[e]===!0}var Mt=class{_console=console;handleError(e){this._console.error("ERROR",e)}};function qg(n){return Yg(n)?n:new Ad(n)}function Yg(n){return n instanceof Error||typeof n=="object"&&n!==null&&typeof n.name=="string"&&typeof n.message=="string"}var Ad=class extends Error{constructor(e){super(String(e),{cause:e}),this.name="ErrorBoundaryWrappedError"}},vn=new g("",{factory:()=>{let n=m(N),e=m(Oe),t=!1,r;return i=>{n.runOutsideAngular(()=>{e.destroyed&&!r?t?console.error("ERROR",i):setTimeout(()=>{throw i}):(r??=e.get(Mt),r.handleError(i))})}}}),Kg={provide:Ir,useValue:()=>{let n=m(Mt,{optional:!0})},multi:!0},Ww=new g("",{factory:()=>{let n=m($).defaultView;if(!n)return;let e=m(vn),t=o=>{e(o.reason),o.preventDefault()},r=o=>{o.error?e(o.error):e(new Error(o.message,{cause:o})),o.preventDefault()},i=()=>{n.addEventListener("unhandledrejection",t),n.addEventListener("error",r)};typeof Zone<"u"?Zone.root.run(i):i(),m(Ne).onDestroy(()=>{n.removeEventListener("error",r),n.removeEventListener("unhandledrejection",t)})}});function bu(){return $t([fg(()=>{m(Ww)})])}function L(n,e){let[t,r,i]=qc(n,e?.equal),o=t,a=o[pe];return o.set=r,o.update=i,o.asReadonly=zs.bind(o),o}function zs(){let n=this[pe];if(n.readonlyFn===void 0){let e=()=>this();e[pe]=n,n.readonlyFn=e}return n.readonlyFn}var Yt=new g("",{factory:()=>qw}),qw="ng";var Us=new g(""),Pr=new g("",{providedIn:"platform",factory:()=>"unknown"}),Do=new g(""),_n=new g("",{factory:()=>m($).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var Di=(()=>{class n{view;node;constructor(t,r){this.view=t,this.node=r}static __NG_ELEMENT_ID__=Yw}return n})();function Yw(){return new Di(R(),Ve())}var Ut=class{},Eo=new g("",{factory:()=>!0});var yu=new g(""),$s=(()=>{class n{static \u0275prov=G({token:n,providedIn:"root",factory:()=>new Rd})}return n})(),Rd=class{dirtyEffectCount=0;queues=new Map;add(e){this.enqueue(e),this.schedule(e)}schedule(e){e.dirty&&this.dirtyEffectCount++}remove(e){let t=e.zone,r=this.queues.get(t);r.has(e)&&(r.delete(e),e.dirty&&this.dirtyEffectCount--)}enqueue(e){let t=e.zone;this.queues.has(t)||this.queues.set(t,new Set);let r=this.queues.get(t);r.has(e)||r.add(e)}flush(){for(;this.dirtyEffectCount>0;){let e=!1;for(let[t,r]of this.queues)t===null?e||=this.flushQueue(r):e||=t.run(()=>this.flushQueue(r));e||(this.dirtyEffectCount=0)}}flushQueue(e){let t=!1;for(let r of e)r.dirty&&(this.dirtyEffectCount--,t=!0,r.run());return t}},gs=class{constructor(e){this[pe]=e}destroy(){this[pe].destroy()}};function Fe(n,e){let t=e?.injector??m(U),r=e?.manualCleanup!==!0?t.get(Ne):null,i,o=t.get(Di,null,{optional:!0}),a=t.get(Ut);return o!==null?(i=Xg(o.view,a,n),r instanceof ps&&r._lView===o.view&&(r=null)):i=Xw(n,t.get($s),a),i.injector=t,r!==null&&(i.onDestroyFns=[r.onDestroy(()=>i.destroy())]),new gs(i)}var Zg=q(C({},Yc),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let n=mo(!1);try{Kc(this)}finally{mo(n)}},cleanup(){if(!this.cleanupFns?.length)return;let n=S(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],S(n)}}}),Kw=q(C({},Zg),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(dn(this),this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();this.cleanup(),this.scheduler.remove(this)}}),Zw=q(C({},Zg),{consumerMarkedDirty(){this.view[A]|=4096,Rr(this.view),this.notifier.notify(13)},destroy(){if(dn(this),this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();this.cleanup(),this.view[mn]?.delete(this)}});function Xg(n,e,t){let r=Object.create(Zw);return r.view=n,r.zone=typeof Zone<"u"?Zone.current:null,r.notifier=e,r.userFn=t,r.fn=Qg(r,t),n[mn]??=new Set,n[mn].add(r),r.consumerMarkedDirty(r),r}function Xw(n,e,t){let r=Object.create(Kw);return r.userFn=n,r.fn=Qg(r,n),r.scheduler=e,r.notifier=t,r.zone=typeof Zone<"u"?Zone.current:null,r.scheduler.add(r),r.notifier.notify(12),r}function Qg(n,e){return()=>{e(t=>(n.cleanupFns??=[]).push(t))}}function je(n){return typeof n=="function"&&n[pe]!==void 0}var So=(()=>{class n{internalPendingTasks=m(Fr);scheduler=m(Ut);errorHandler=m(vn);destroyRef=m(Ne);add(){let t=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(t)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(t))}}run(t){let r=this.add();try{t().catch(i=>{this.destroyRef.destroyed||this.errorHandler(i)}).finally(r)}catch(i){this.destroyRef.destroyed||this.errorHandler(i),r()}}static \u0275prov=G({token:n,providedIn:"root",factory:()=>new n})}return n})();var ml=Symbol("InputSignalNode#UNSET"),Bb=q(C({},ri),{transformFn:void 0,applyValueToInputSignal(n,e){On(n,e)}});function pl(n){return{toString:n}.toString()}var re=(function(n){return n[n.TemplateCreateStart=0]="TemplateCreateStart",n[n.TemplateCreateEnd=1]="TemplateCreateEnd",n[n.TemplateUpdateStart=2]="TemplateUpdateStart",n[n.TemplateUpdateEnd=3]="TemplateUpdateEnd",n[n.LifecycleHookStart=4]="LifecycleHookStart",n[n.LifecycleHookEnd=5]="LifecycleHookEnd",n[n.OutputStart=6]="OutputStart",n[n.OutputEnd=7]="OutputEnd",n[n.BootstrapApplicationStart=8]="BootstrapApplicationStart",n[n.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",n[n.BootstrapComponentStart=10]="BootstrapComponentStart",n[n.BootstrapComponentEnd=11]="BootstrapComponentEnd",n[n.ChangeDetectionStart=12]="ChangeDetectionStart",n[n.ChangeDetectionEnd=13]="ChangeDetectionEnd",n[n.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",n[n.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",n[n.AfterRenderHooksStart=16]="AfterRenderHooksStart",n[n.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",n[n.ComponentStart=18]="ComponentStart",n[n.ComponentEnd=19]="ComponentEnd",n[n.DeferBlockStateStart=20]="DeferBlockStateStart",n[n.DeferBlockStateEnd=21]="DeferBlockStateEnd",n[n.DynamicComponentStart=22]="DynamicComponentStart",n[n.DynamicComponentEnd=23]="DynamicComponentEnd",n[n.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",n[n.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",n})(re||{}),Js=class{previousValue;currentValue;firstChange;constructor(e,t,r){this.previousValue=e,this.currentValue=t,this.firstChange=r}isFirstChange(){return this.firstChange}};function Hb(n,e,t,r){e!==null?e.applyValueToInputSignal(e,r):n[t]=r}var zb=null,Qe=(()=>{zb=Jg;let n=()=>Jg;return n.ngInherit=!0,n})();function uD(){return zb}function Jg(n){return n.type.prototype.ngOnChanges&&(n.setInput=mD),fD}function fD(){let n=Ub(this),e=n?.current;if(e){let t=n.previous;if(t===zn)n.previous=e;else for(let r in e)t[r]=e[r];n.current=null,this.ngOnChanges(e)}}function mD(n,e,t,r,i){let o=this.declaredInputs[r],a=Ub(n)||pD(n,{previous:zn,current:null}),s=a.current||(a.current={}),l=a.previous,c=l[o];s[o]=new Js(c&&c.currentValue,t,l===zn),Hb(n,e,i,t)}var Nu="__ngSimpleChanges__";function Ub(n){return Object.hasOwn(n,Nu)&&n[Nu]||null}function pD(n,e){return n[Nu]=e}var eb=[];var ce=function(n,e=null,t){for(let r=0;r<eb.length;r++){let i=eb[r];i(n,e,t)}};function hD(n,e,t){let{ngOnChanges:r,ngOnInit:i,ngDoCheck:o}=e.type.prototype;if(r){let a=uD()(e);(t.preOrderHooks??=[]).push(n,a),(t.preOrderCheckHooks??=[]).push(n,a)}i&&(t.preOrderHooks??=[]).push(0-n,i),o&&((t.preOrderHooks??=[]).push(n,o),(t.preOrderCheckHooks??=[]).push(n,o))}function $b(n,e){for(let t=e.directiveStart,r=e.directiveEnd;t<r;t++){let o=n.data[t].type.prototype,{ngAfterContentInit:a,ngAfterContentChecked:s,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:d}=o;a&&(n.contentHooks??=[]).push(-t,a),s&&((n.contentHooks??=[]).push(t,s),(n.contentCheckHooks??=[]).push(t,s)),l&&(n.viewHooks??=[]).push(-t,l),c&&((n.viewHooks??=[]).push(t,c),(n.viewCheckHooks??=[]).push(t,c)),d!=null&&(n.destroyHooks??=[]).push(t,d)}}function Ks(n,e,t){Gb(n,e,3,t)}function Zs(n,e,t,r){(n[A]&3)===t&&Gb(n,e,t,r)}function vu(n,e){let t=n[A];(t&3)===e&&(t&=8191,t+=1,n[A]=t)}function Gb(n,e,t,r){let i=r!==void 0?n[Mr]&65535:0,o=r??-1,a=e.length-1,s=0;for(let l=i;l<a;l++)if(typeof e[l+1]=="number"){if(s=e[l],r!=null&&s>=r)break}else e[l]<0&&(n[Mr]+=65536),(s<o||o==-1)&&(gD(n,t,e,l),n[Mr]=(n[Mr]&4294901760)+l+2),l++}function tb(n,e){ce(re.LifecycleHookStart,n,e);let t=S(null);try{e.call(n)}finally{S(t),ce(re.LifecycleHookEnd,n,e)}}function gD(n,e,t,r){let i=t[r]<0,o=t[r+1],a=i?-t[r]:t[r],s=n[a];i?n[A]>>13<n[Mr]>>16&&(n[A]&3)===e&&(n[A]+=8192,tb(s,o)):tb(s,o)}var Si=-1,Vr=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,t,r,i){this.factory=e,this.name=i,this.canSeeViewProviders=t,this.injectImpl=r}};function bD(n){return(n.flags&8)!==0}function yD(n){return(n.flags&16)!==0}function vD(n,e,t){let r=0;for(;r<t.length;){let i=t[r];if(typeof i=="number"){if(i!==0)break;r++;let o=t[r++],a=t[r++],s=t[r++];n.setAttribute(e,a,s,o)}else{let o=i,a=t[++r];_D(o)?n.setProperty(e,o,a):n.setAttribute(e,o,a),r++}}return r}function Wb(n){return n===3||n===4||n===6}function _D(n){return n.charCodeAt(0)===64}function Ii(n,e){if(!(e===null||e.length===0))if(n===null||n.length===0)n=e.slice();else{let t=-1;for(let r=0;r<e.length;r++){let i=e[r];typeof i=="number"?t=i:t===0||(t===-1||t===2?nb(n,t,i,null,e[++r]):nb(n,t,i,null,null))}}return n}function nb(n,e,t,r,i){let o=0,a=n.length;if(e===-1)a=-1;else for(;o<n.length;){let s=n[o++];if(typeof s=="number"){if(s===e){a=-1;break}else if(s>e){a=o-1;break}}}for(;o<n.length;){let s=n[o];if(typeof s=="number")break;if(s===t){i!==null&&(n[o+1]=i);return}o++,i!==null&&o++}a!==-1&&(n.splice(a,0,e),o=a+1),n.splice(o++,0,t),i!==null&&n.splice(o++,0,i)}function qb(n){return n!==Si}function el(n){return n&1048575}function xD(n){return n>>20}function tl(n,e){let t=xD(n),r=e;for(;t>0;)r=r[kr],t--;return r}var Tu=!0;function rb(n){let e=Tu;return Tu=n,e}var CD=256,Yb=CD-1,Kb=5,wD=0,Kt={};function DD(n,e,t){let r;typeof t=="string"?r=t.charCodeAt(0)||0:Object.hasOwn(t,Sr)&&(r=t[Sr]),r==null&&(r=t[Sr]=wD++);let i=r&Yb,o=1<<i;e.data[n+(i>>Kb)]|=o}function nl(n,e){let t=Zb(n,e);if(t!==-1)return t;let r=e[M];r.firstCreatePass&&(n.injectorIndex=e.length,_u(r.data,n),_u(e,null),_u(r.blueprint,null));let i=ff(n,e),o=n.injectorIndex;if(qb(i)){let a=el(i),s=tl(i,e),l=s[M].data;for(let c=0;c<8;c++)e[o+c]=s[a+c]|l[a+c]}return e[o+8]=i,o}function _u(n,e){n.push(0,0,0,0,0,0,0,0,e)}function Zb(n,e){return n.injectorIndex===-1||n.parent&&n.parent.injectorIndex===n.injectorIndex||e[n.injectorIndex+8]===null?-1:n.injectorIndex}function ff(n,e){if(n.parent&&n.parent.injectorIndex!==-1)return n.parent.injectorIndex;let t=0,r=null,i=e;for(;i!==null;){if(r=ty(i),r===null)return Si;if(t++,i=i[kr],r.injectorIndex!==-1)return r.injectorIndex|t<<20}return Si}function Au(n,e,t){DD(n,e,t)}function ED(n,e){if(e==="class")return n.classes;if(e==="style")return n.styles;let t=n.attrs;if(t){let r=t.length,i=0;for(;i<r;){let o=t[i];if(Wb(o))break;if(o===0)i=i+2;else if(typeof o=="number")for(i++;i<r&&typeof t[i]=="string";)i++;else{if(o===e)return t[i+1];i=i+2}}}return null}function Xb(n,e,t){if(t&8||n!==void 0)return n;ws(e,"NodeInjector")}function Qb(n,e,t,r){if(t&8&&r===void 0&&(r=null),(t&3)===0){let i=n[Gt],o=nt(void 0);try{return i?i.get(e,r,t&8):Bd(e,r,t&8)}finally{nt(o)}}return Xb(r,e,t)}function Jb(n,e,t,r=0,i){if(n!==null){if(e[A]&2048&&!(r&2)){let a=MD(n,e,t,r,Kt);if(a!==Kt)return a}let o=ey(n,e,t,r,Kt);if(o!==Kt)return o}return Qb(e,t,r,i)}function ey(n,e,t,r,i){let o=ID(t);if(typeof o=="function"){if(!fu(e,n,r))return r&1?Xb(i,t,r):Qb(e,t,r,i);try{let a;if(a=o(r),a==null&&!(r&8))ws(t);else return a}finally{mu()}}else if(typeof o=="number"){let a=null,s=Zb(n,e),l=Si,c=r&1?e[$e][Le]:null;for((s===-1||r&4)&&(l=s===-1?ff(n,e):e[s+8],l===Si||!ob(r,!1)?s=-1:(a=e[M],s=el(l),e=tl(l,e)));s!==-1;){let d=e[M];if(ib(o,s,d.data)){let u=SD(s,e,t,a,r,c);if(u!==Kt)return u}l=e[s+8],l!==Si&&ob(r,e[M].data[s+8]===c)&&ib(o,s,e)?(a=d,s=el(l),e=tl(l,e)):s=-1}}return i}function SD(n,e,t,r,i,o){let a=e[M],s=a.data[n+8],l=r==null?bn(s)&&Tu:r!=a&&(s.type&3)!==0,c=i&1&&o===s,d=Xs(s,a,t,l,c);return d!==null?No(e,a,d,s,i):Kt}function Xs(n,e,t,r,i){let o=n.providerIndexes,a=e.data,s=o&1048575,l=n.directiveStart,c=n.directiveEnd,d=o>>20,u=r?s:s+d,p=i?s+d:c;for(let f=u;f<p;f++){let h=a[f];if(f<l&&t===h||f>=l&&h.type===t)return f}if(i){let f=a[l];if(f&&yn(f)&&f.type===t)return l}return null}function No(n,e,t,r,i){let o=n[t],a=e.data;if(o instanceof Vr){let s=o;if(s.resolving)throw jd("");let l=rb(s.canSeeViewProviders);s.resolving=!0;let c=a[t].type||a[t],d,u=s.injectImpl?nt(s.injectImpl):null,p=fu(n,r,0),f=S(null);try{o=n[t]=s.factory(void 0,i,a,n,r),e.firstCreatePass&&t>=r.directiveStart&&hD(t,a[t],e)}finally{S(f),u!==null&&nt(u),rb(l),s.resolving=!1,mu()}}return o}function ID(n){if(typeof n=="string")return n.charCodeAt(0)||0;let e=Object.hasOwn(n,Sr)?n[Sr]:void 0;return typeof e=="number"?e>=0?e&Yb:kD:e}function ib(n,e,t){let r=1<<n;return!!(t[e+(n>>Kb)]&r)}function ob(n,e){return!(n&2)&&!(n&1&&e)}var xn=class{_tNode;_lView;constructor(e,t){this._tNode=e,this._lView=t}get(e,t,r){return Jb(this._tNode,this._lView,e,Cr(r),t)}};function kD(){return new xn(Ve(),R())}function wn(n){return pl(()=>{let e=n.prototype.constructor,t=e[fo]||Ru(e),r=Object.prototype,i=Object.getPrototypeOf(n.prototype).constructor;for(;i&&i!==r;){let o=i[fo]||Ru(i);if(o&&o!==t)return o;i=Object.getPrototypeOf(i)}return o=>new o})}function Ru(n){return Fd(n)?()=>{let e=Ru(Ue(n));return e&&e()}:wr(n)}function MD(n,e,t,r,i){let o=n,a=e,s=r&1?e[$e][Le]:null;for(;o!==null&&a!==null&&a[A]&2048&&!_i(a);){let l=ey(o,a,t,r|2,Kt);if(l!==Kt)return l;if(r&=-5,r&1&&o===s)return i;let c=o.parent;if(!c){let d=a[Yd];if(d){let u=d.get(t,Kt,r);if(u!==Kt)return u}c=ty(a),a=a[kr]}o=c}return i}function ty(n){let e=n[M],t=e.type;return t===2?e.declTNode:t===1?n[Le]:null}function mf(n){return ED(Ve(),n)}function V(n){return{token:n.token,providedIn:n.autoProvided===!1?null:"root",factory:n.factory,value:void 0}}function ND(){return Ai(Ve(),R())}function Ai(n,e){return new O(Xe(n,e))}var O=(()=>{class n{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=ND}return n})();function ny(n){return n instanceof O?n.nativeElement:n}function TD(){return this._results[Symbol.iterator]()}var jr=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new I}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,t){return this._results.reduce(e,t)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,t){this.dirty=!1;let r=cg(e);(this._changesDetected=!lg(this._results,r,t))&&(this._results=r,this.length=r.length,this.last=r[this.length-1],this.first=r[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=TD},AD=/(^-?|--!?)>|<(?=!--|!-$)/g,RD=/(<|>)/g,OD="\u200B$1\u200B";function FD(n){return n.replace(AD,e=>e.replace(RD,OD))}function ry(n){let e=n.nextSibling;if(e&&n!==e.previousSibling)throw iy(e);return e}function PD(n){let e=n.firstChild;if(e&&(e.parentNode!==n||e.previousSibling!==null))throw iy(e);return e}function ab(n){let e=n.nodeName;return typeof e=="string"?e:"FORM"}function iy(n){return new Error(`Action failed because the element is clobbered: ${n.outerHTML}`)}function oy(n){return(n.flags&128)===128}var pf=(function(n){return n[n.OnPush=0]="OnPush",n[n.Eager=1]="Eager",n[n.Default=1]="Default",n})(pf||{}),ay=new Map,LD=0;function VD(){return LD++}function jD(n){ay.set(n[vo],n)}function Ou(n){ay.delete(n[vo])}var sb="__ngContext__";function ki(n,e){gn(e)?(n[sb]=e[vo],jD(e)):n[sb]=e}function sy(n){return cy(n[bi])}function ly(n){return cy(n[mt])}function cy(n){for(;n!==null&&!pt(n);)n=n[mt];return n}var Fu;function hf(n){Fu=n}function gf(){if(Fu!==void 0)return Fu;if(typeof document<"u")return document;throw new _(210,!1)}var dy="r";var uy="di";var fy=!1,my=new g("",{factory:()=>fy});var lb=new WeakMap;function BD(n,e){if(n==null||typeof n!="object")return;let t=lb.get(n);t||(t=new WeakSet,lb.set(n,t)),t.add(e)}var HD=(n,e,t,r)=>{};function zD(n,e,t,r){HD(n,e,t,r)}function hl(n){return(n.flags&32)===32}var UD=()=>null;function Pu(n,e,t=!1){return UD(n,e,t)}function py(n,e){let t=n.contentQueries;if(t!==null){let r=S(null);try{for(let i=0;i<t.length;i+=2){let o=t[i],a=t[i+1];if(a!==-1){let s=n.data[a];Co(o),s.contentQueries(2,e[a],a)}}}finally{S(r)}}}function Lu(n,e,t){Co(0);let r=S(null);try{e(n,t)}finally{S(r)}}function bf(n,e,t){if(Zd(e)){let r=S(null);try{let i=e.directiveStart,o=e.directiveEnd;for(let a=i;a<o;a++){let s=n.data[a];if(s.contentQueries){let l=t[a];s.contentQueries(1,l,a)}}}finally{S(r)}}}var Ft=(function(n){return n[n.Emulated=0]="Emulated",n[n.None=2]="None",n[n.ShadowDom=3]="ShadowDom",n[n.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",n})(Ft||{}),Cn=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}},Vu=class extends Cn{getTypeName(){return"HTML"}},ju=class extends Cn{getTypeName(){return"Style"}},Bu=class extends Cn{getTypeName(){return"Script"}},Hu=class extends Cn{getTypeName(){return"URL"}},zu=class extends Cn{getTypeName(){return"ResourceURL"}};function bt(n){return n instanceof Cn?n.changingThisBreaksApplicationSecurity:n}function Kn(n,e){let t=hy(n);if(t!=null&&t!==e){if(t==="ResourceURL"&&e==="URL")return!0;throw new Error(`Required a safe ${e}, got a ${t} (see ${Od})`)}return t===e}function hy(n){return n instanceof Cn&&n.getTypeName()||null}function yf(n){return new Vu(n)}function vf(n){return new ju(n)}function _f(n){return new Bu(n)}function xf(n){return new Hu(n)}function Cf(n){return new zu(n)}var gy={"http://www.w3.org/2000/svg":Vn,"http://www.w3.org/1998/Math/MathML":ks},Gs;function $D(){if(Gs===void 0&&(Gs=null,Hn.trustedTypes))try{Gs=Hn.trustedTypes.createPolicy("angular",{createHTML:n=>n,createScript:n=>n,createScriptURL:n=>n})}catch{}return Gs}function gl(n){return $D()?.createHTML(n)||n}var Ws;function GD(){if(Ws===void 0&&(Ws=null,Hn.trustedTypes))try{Ws=Hn.trustedTypes.createPolicy("angular#unsafe-bypass",{createHTML:n=>n,createScript:n=>n,createScriptURL:n=>n})}catch{}return Ws}function cb(n){return GD()?.createHTML(n)||n}function WD(n){let e=new $u(n);return qD()?new Uu(e):e}var Uu=class{inertDocumentHelper;constructor(e){this.inertDocumentHelper=e}getInertBodyElement(e){e="<body><remove></remove>"+e;try{let t=new window.DOMParser().parseFromString(gl(e),"text/html").body;return t===null?this.inertDocumentHelper.getInertBodyElement(e):(t.firstChild?.remove(),t)}catch{return null}}},$u=class{inertDocument;constructor(e){this.inertDocument=e.implementation.createHTMLDocument("sanitization-inert")}getInertBodyElement(e){let t=this.inertDocument.createElement("template");return t.innerHTML=gl(e),t}};function qD(){try{return!!new window.DOMParser().parseFromString(gl(""),"text/html")}catch{return!1}}var YD=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function bl(n){return n=String(n),n.match(YD)?n:"unsafe:"+n}function Dn(n){let e=Object.create(null);for(let t of n.split(","))e[t]=!0;return e}function Lo(...n){let e=Object.create(null);for(let t of n)for(let r in t)Object.hasOwn(t,r)&&(e[r]=!0);return e}var by=Dn("area,br,col,hr,img,wbr"),yy=Dn("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),vy=Dn("rp,rt"),KD=Lo(vy,yy),ZD=Lo(yy,Dn("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),XD=Lo(vy,Dn("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),db=Lo(by,ZD,XD,KD),_y=Dn("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),QD=Dn("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),JD=Dn("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),eE=Lo(_y,QD,JD),tE=Dn("script,style,template"),nE=/^_(?:blank|self|parent|top)$/i,ub=/(?:^|[\t\n\f\r ])opener(?:$|[\t\n\f\r ])/i,rE=/(?:^|[\t\n\f\r ])no(?:opener|referrer)(?:$|[\t\n\f\r ])/i,iE=/[\t\n\f\r ]+/,Gu=class{sanitizedSomething=!1;buf=[];sanitizeChildren(e){let t=e.firstChild,r=!0,i=[];for(;t;){if(t.nodeType===Node.ELEMENT_NODE?r=this.startElement(t):t.nodeType===Node.TEXT_NODE?this.chars(t.nodeValue):this.sanitizedSomething=!0,r&&t.firstChild){i.push(t),t=PD(t);continue}for(;t;){t.nodeType===Node.ELEMENT_NODE&&this.endElement(t);let o=ry(t);if(o){t=o;break}t=i.pop()}}return this.buf.join("")}startElement(e){let t=ab(e).toLowerCase();if(!Object.hasOwn(db,t))return this.sanitizedSomething=!0,!Object.hasOwn(tE,t);this.buf.push("<"),this.buf.push(t);let r=!1;if(t==="a"||t==="area"){let o=e.getAttribute("target");o&&!nE.test(o)&&(r=!0)}let i=e.attributes;for(let o=0;o<i.length;o++){let a=i.item(o),s=a.name,l=s.toLowerCase();if(!Object.hasOwn(eE,l)){this.sanitizedSomething=!0;continue}let c=a.value;if(_y[l]&&(c=bl(c)),l==="rel"){let d=this.sanitizeRel(c,r);if(r=!1,d===null)continue;c=d}this.buf.push(" ",s,'="',fb(c),'"')}return r&&this.buf.push(' rel="noopener"'),this.buf.push(">"),!0}sanitizeRel(e,t){let r=ub.test(e),i=t&&!rE.test(e);if(!r&&!i)return e;r&&(this.sanitizedSomething=!0);let o=e.split(iE).filter(a=>a&&!ub.test(a));return i&&o.push("noopener"),o.length===0?null:o.join(" ")}endElement(e){let t=ab(e).toLowerCase();Object.hasOwn(db,t)&&!Object.hasOwn(by,t)&&(this.buf.push("</"),this.buf.push(t),this.buf.push(">"))}chars(e){this.buf.push(fb(e))}},oE=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,aE=/([^\#-~ |!])/g;function fb(n){return n.replace(/&/g,"&amp;").replace(oE,function(e){let t=e.charCodeAt(0),r=e.charCodeAt(1);return"&#"+((t-55296)*1024+(r-56320)+65536)+";"}).replace(aE,function(e){return"&#"+e.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var qs;function yl(n,e){let t=null;try{qs=qs||WD(n);let r=e?String(e):"";t=qs.getInertBodyElement(r);let i=5,o=r;do{if(i===0)throw new Error("Failed to sanitize html because the input is unstable");i--,r=o,o=t.innerHTML,mb(t),t=null,t=qs.getInertBodyElement(r)}while(r!==o);let s=new Gu().sanitizeChildren(xy(t)||t);return gl(s)}finally{t&&mb(t)}}function mb(n){let e=xy(n)||n;for(;e.firstChild;)e.firstChild.remove()}function xy(n){return"content"in n&&sE(n)?n.content:null}function sE(n){return n.nodeType===Node.ELEMENT_NODE&&n.nodeName==="TEMPLATE"}function lE(n,e){return n.createText(e)}function cE(n,e,t){n.setValue(e,t)}function dE(n,e){return n.createComment(FD(e))}function Cy(n,e,t){return n.createElement(e,t)}function Lr(n,e,t,r,i){n.insertBefore(e,t,r,i)}function wy(n,e,t){n.appendChild(e,t)}function pb(n,e,t,r,i){r!==null?Lr(n,e,t,r,i):wy(n,e,t)}function Dy(n,e,t,r){n.removeChild(null,e,t,r)}function uE(n,e,t,r,i,o,a){if(o==null)a?.(o,r||"",i),n.removeAttribute(e,i,t);else{let s=a==null?Cs(o):a(o,r||"",i);n.setAttribute(e,i,s,t)}}function fE(n,e,t){n.setAttribute(e,"style",t)}function mE(n,e,t){t===""?n.removeAttribute(e,"class"):n.setAttribute(e,"class",t)}function Ey(n,e,t){let{mergedAttrs:r,classes:i,styles:o}=t;r!==null&&vD(n,e,r),i!==null&&mE(n,e,i),o!==null&&fE(n,e,o)}function pE(n,e=!0){if(n[0]!=":")return[null,n];let t=n.indexOf(":",1);if(t===-1||t===1){if(e)throw new Error(`Unsupported format "${n}" expecting ":namespace:name"`);return[null,n]}return[n.slice(1,t),n.slice(t+1)]}function Vo(n,e,t){if(e!==void 0&&t!==void 0&&gE(e,t)!==be.HTML)return n;let r=hE();return r?cb(r.sanitize(be.HTML,n)||""):Kn(n,"HTML")?cb(bt(n)):yl(gf(),Cs(n))}function hE(){let n=R();return n&&n[At].sanitizer}function gE(n,e){let[t,r]=bE(n);return _g(r,e,t)}function bE(n){n=n.toLowerCase();let e=pE(n,!1);if(e[0])return e;let r=qt()===-1?null:Ci(),i=r?.namespace;if(n==="#host"&&r?.type===2){let o=Xe(r,R());if(o.tagName&&(n=o.tagName.toLowerCase()),i==null){let a=o.namespaceURI;i=a&&gy[a]}}return[i,n]}function yE(n,e,t){let r=n.length;for(;;){let i=n.indexOf(e,t);if(i===-1)return i;if(i===0||n.charCodeAt(i-1)<=32){let o=e.length;if(i+o===r||n.charCodeAt(i+o)<=32)return i}t=i+1}}var Sy="ng-template";function vE(n,e,t,r){let i=0;if(r){for(;i<e.length&&typeof e[i]=="string";i+=2)if(e[i]==="class"&&yE(e[i+1].toLowerCase(),t,0)!==-1)return!0}else if(wf(n))return!1;if(i=e.indexOf(1,i),i>-1){let o;for(;++i<e.length&&typeof(o=e[i])=="string";)if(o.toLowerCase()===t)return!0}return!1}function wf(n){return n.type===4&&n.value!==Sy}function _E(n,e,t){let r=n.type===4&&!t?Sy:n.value;return e===r}function xE(n,e,t){let r=4,i=n.attrs,o=i!==null?DE(i):0,a=!1;for(let s=0;s<e.length;s++){let l=e[s];if(typeof l=="number"){if(!a&&!Rt(r)&&!Rt(l))return!1;if(a&&Rt(l))continue;a=!1,r=l|r&1;continue}if(!a)if(r&4){if(r=2|r&1,l!==""&&!_E(n,l,t)||l===""&&e.length===1){if(Rt(r))return!1;a=!0}}else if(r&8){if(i===null||!vE(n,i,l,t)){if(Rt(r))return!1;a=!0}}else{let c=e[++s],d=CE(l,i,wf(n),t);if(d===-1){if(Rt(r))return!1;a=!0;continue}if(c!==""){let u;if(d>o?u="":u=i[d+1].toLowerCase(),r&2&&c!==u){if(Rt(r))return!1;a=!0}}}}return Rt(r)||a}function Rt(n){return(n&1)===0}function CE(n,e,t,r){if(e===null)return-1;let i=0;if(r||!t){let o=!1;for(;i<e.length;){let a=e[i];if(a===n)return i;if(a===3||a===6)o=!0;else if(a===1||a===2){let s=e[++i];for(;typeof s=="string";)s=e[++i];continue}else{if(a===4)break;if(a===0){i+=4;continue}}i+=o?1:2}return-1}else return EE(e,n)}function Iy(n,e,t=!1){for(let r=0;r<e.length;r++)if(xE(n,e[r],t))return!0;return!1}function wE(n){let e=n.attrs;if(e!=null){let t=e.indexOf(5);if((t&1)===0)return e[t+1]}return null}function DE(n){for(let e=0;e<n.length;e++){let t=n[e];if(Wb(t))return e}return n.length}function EE(n,e){let t=n.indexOf(4);if(t>-1)for(t++;t<n.length;){let r=n[t];if(typeof r=="number")return-1;if(r===e)return t;t++}return-1}function SE(n,e){e:for(let t=0;t<e.length;t++){let r=e[t];if(n.length===r.length){for(let i=0;i<n.length;i++)if(n[i]!==r[i])continue e;return!0}}return!1}function hb(n,e){return n?":not("+e.trim()+")":e}function IE(n){let e=n[0],t=1,r=2,i="",o=!1;for(;t<n.length;){let a=n[t];if(typeof a=="string")if(r&2){let s=n[++t];i+="["+a+(s.length>0?'="'+s+'"':"")+"]"}else r&8?i+="."+a:r&4&&(i+=" "+a);else i!==""&&!Rt(a)&&(e+=hb(o,i),i=""),r=a,o=o||!Rt(r);t++}return i!==""&&(e+=hb(o,i)),e}function ky(n){return n.map(IE).join(",")}function kE(n){let e=[],t=[],r=1,i=2;for(;r<n.length;){let o=n[r];if(typeof o=="string")i===2?o!==""&&e.push(o,n[++r]):i===8&&t.push(o);else{if(!Rt(i))break;i=o}r++}return t.length&&e.push(1,...t),e}var vt={},Zt=(function(n){return n[n.Important=1]="Important",n[n.DashCase=2]="DashCase",n})(Zt||{}),ME;function Df(n,e){return ME(n,e)}var Ef=new Set;var IL=typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";var vl=(function(n){return n[n.CHANGE_DETECTION=0]="CHANGE_DETECTION",n[n.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",n})(vl||{}),Xt=new g(""),gb=new Set;function En(n){gb.has(n)||(gb.add(n),performance?.mark?.("mark_feature_usage",{detail:{feature:n}}))}var _l=(()=>{class n{impl=null;execute(){this.impl?.execute()}static \u0275prov=G({token:n,providedIn:"root",factory:()=>new n})}return n})(),Sf=[0,1,2,3],If=(()=>{class n{ngZone=m(N);scheduler=m(Ut);errorHandler=m(Mt,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){m(Xt,{optional:!0})}execute(){let t=this.sequences.size>0;t&&ce(re.AfterRenderHooksStart),this.executing=!0;for(let r of Sf)for(let i of this.sequences)if(!(i.erroredOrDestroyed||!i.hooks[r]))try{i.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let o=i.hooks[r];return o(i.pipelinedValue)},i.snapshot))}catch(o){i.erroredOrDestroyed=!0,this.errorHandler?.handleError(o)}this.executing=!1;for(let r of this.sequences)r.afterRun(),r.once&&(this.sequences.delete(r),r.destroy());for(let r of this.deferredRegistrations)this.sequences.add(r);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),t&&ce(re.AfterRenderHooksEnd)}register(t){let{view:r}=t;r!==void 0?((r[Nr]??=[]).push(t),Rr(r),r[A]|=4096):this.addSequence(t)}addSequence(t){this.executing?this.deferredRegistrations.add(t):this.sequences.add(t),this.scheduler.notify(7)}unregister(t){this.executing&&this.sequences.has(t)?(t.erroredOrDestroyed=!0,t.pipelinedValue=void 0,t.once=!0):(this.sequences.delete(t),this.deferredRegistrations.delete(t))}maybeTrace(t,r){return r?r.run(vl.AFTER_NEXT_RENDER,t):t()}static \u0275prov=G({token:n,providedIn:"root",factory:()=>new n})}return n})(),To=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(e,t,r,i,o,a=null){this.impl=e,this.hooks=t,this.view=r,this.once=i,this.snapshot=a,this.unregisterOnDestroy=o?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let e=this.view?.[Nr];e&&(this.view[Nr]=e.filter(t=>t!==this))}};function Ri(n,e){let t=e?.injector??m(U);return En("NgAfterNextRender"),TE(n,t,e,!0)}function NE(n){return n instanceof Function?[void 0,void 0,n,void 0]:[n.earlyRead,n.write,n.mixedReadWrite,n.read]}function TE(n,e,t,r){let i=e.get(_l);i.impl??=e.get(If);let o=e.get(Xt,null,{optional:!0}),a=t?.manualCleanup!==!0?e.get(Ne):null,s=e.get(Di,null,{optional:!0}),l=new To(i.impl,NE(n),s?.view,r,a,o?.snapshot(null));return i.impl.register(l),l}var Wn=null,My=null;function bb(n,e,t,r){Wn?.maybeQueueEnterAnimation(n,e,t,r)}function yb(n,e,t,r){Wn===null?r(!1):Wn.runLeaveAnimationsWithCallback(n,e,t,r)}function AE(n,e,t){Wn?.cancelLeavingNodes(n,e,t)}function RE(n,e,t){Wn?.trackLeavingNodes(n,e,t)}function vb(n){return Wn!==null&&Wn.reusedNodes.has(n)}function xu(n){Wn?.reusedNodes.delete(n)}function OE(n){My?.initViewDetachAnimations(n)}function FE(n){My?.clearViewDetachAnimations(n)}function Ei(n,e,t,r,i,o,a,s){if(i!=null){let l,c=!1;pt(i)?l=i:gn(i)&&(c=!0,i=i[Tt]);let d=Ge(i);n===0&&r!==null?(bb(s,r,o,t),a==null?wy(e,r,d):Lr(e,r,d,a||null,!0)):n===1&&r!==null?(Lr(e,r,d,a||null,!0),AE(o,d,s),vb(d)||bb(s,r,o,t)):n===2?(s?.[yg]?.leave?.has(o.index)&&RE(o,d,s),xu(d),yb(s,o,t,u=>{if(vb(d)){xu(d);return}Dy(e,d,c,u)})):n===3&&(xu(d),yb(s,o,t,()=>{e.destroyNode(d)})),l!=null&&WE(e,n,t,l,o,r,a)}}function PE(n,e){Ny(n,e),e[Tt]=null,e[Le]=null}function LE(n,e,t,r,i,o){r[Tt]=i,r[Le]=e,Cl(n,r,t,1,i,o)}function Ny(n,e){e[At].changeDetectionScheduler?.notify(9),Cl(n,e,e[me],2,null,null)}function VE(n){let e=n[bi];if(!e)return Cu(n[M],n);for(;e;){let t=null;if(gn(e))t=e[bi];else{let r=e[Me];r&&(t=r)}if(!t){for(;e&&!e[mt]&&e!==n;)gn(e)&&Cu(e[M],e),e=e[Se];e===null&&(e=n),gn(e)&&Cu(e[M],e),t=e&&e[mt]}e=t}}function kf(n,e){let t=n[Tr],r=t.indexOf(e);t.splice(r,1)}function xl(n,e){if(Ar(e))return;let t=e[me];t.destroyNode&&Cl(n,e,t,3,null,null),VE(e)}function Cu(n,e){if(Ar(e))return;let t=S(null);try{e[A]&=-129,e[A]|=256,e[rt]&&dn(e[rt]),BE(n,e),jE(n,e),e[M].type===1&&e[me].destroy();let r=e[hn];if(r!==null&&pt(e[Se])){r!==e[Se]&&kf(r,e);let i=e[Wt];i!==null&&i.detachView(n)}Ou(e)}finally{S(t)}}function jE(n,e){let t=n.cleanup,r=e[gi];if(t!==null)for(let a=0;a<t.length-1;a+=2)if(typeof t[a]=="string"){let s=t[a+3];s>=0?r[s]():r[-s].unsubscribe(),a+=2}else{let s=r[t[a+1]];t[a].call(s)}r!==null&&(e[gi]=null);let i=e[fn];if(i!==null){e[fn]=null;for(let a=0;a<i.length;a++){let s=i[a];s()}}let o=e[mn];if(o!==null){e[mn]=null;for(let a of o)a.destroy()}}function BE(n,e){let t;if(n!=null&&(t=n.destroyHooks)!=null)for(let r=0;r<t.length;r+=2){let i=e[t[r]];if(!(i instanceof Vr)){let o=t[r+1];if(Array.isArray(o))for(let a=0;a<o.length;a+=2){let s=i[o[a]],l=o[a+1];ce(re.LifecycleHookStart,s,l);try{l.call(s)}finally{ce(re.LifecycleHookEnd,s,l)}}else{ce(re.LifecycleHookStart,i,o);try{o.call(i)}finally{ce(re.LifecycleHookEnd,i,o)}}}}}function Ty(n,e,t){if(e===null)throw new _(510,!1);return HE(n,e.parent,t)}function HE(n,e,t){let r=e;for(;r!==null&&r.type&168;)e=r,r=e.parent;if(r===null)return t[Tt];if(bn(r)){let{encapsulation:i}=n.data[r.directiveStart+r.componentOffset];if(i===Ft.None||i===Ft.Emulated)return null}return Xe(r,t)}function Ay(n,e,t){return UE(n,e,t)}function zE(n,e,t){return n.type&40?Xe(n,t):null}var UE=zE,_b;function Mf(n,e,t,r){let i=Ty(n,r,e),o=e[me],a=r.parent||e[Le],s=Ay(a,r,e);if(i!=null)if(Array.isArray(t))for(let l=0;l<t.length;l++)pb(o,i,t[l],s,!1);else pb(o,i,t,s,!1);_b!==void 0&&_b(o,r,e,t,i)}function Io(n,e){if(e!==null){let t=e.type;if(t&3)return Xe(e,n);if(t&4)return Wu(-1,n[e.index]);if(t&8){let r=e.child;if(r!==null)return Io(n,r);{let i=n[e.index];return pt(i)?Wu(-1,i):Ge(i)}}else{if(t&128)return Io(n,e.next);if(t&32)return Df(e,n)()||Ge(n[e.index]);{let r=Ry(n,e);if(r!==null){if(Array.isArray(r))return r[0];let i=pn(n[$e]);return Io(i,r)}else return Io(n,e.next)}}}return null}function Ry(n,e){if(e!==null){let r=n[$e][Le],i=e.projection;return r.projection[i]}return null}function Wu(n,e){let t=Me+n+1;if(t<e.length){let r=e[t],i=r[M].firstChild;if(i!==null)return Io(r,i)}return e[$n]}function Nf(n,e,t,r,i,o,a){for(;t!=null;){let s=r[Gt];if(t.type===128){t=t.next;continue}let l=r[t.index],c=t.type;if(a&&e===0&&(l&&ki(Ge(l),r),t.flags|=2),!hl(t))if(c&8)Nf(n,e,t.child,r,i,o,!1),Ei(e,n,s,i,l,t,o,r);else if(c&32){let d=Df(t,r),u;for(;u=d();)Ei(e,n,s,i,u,t,o,r);Ei(e,n,s,i,l,t,o,r)}else c&16?Oy(n,e,r,t,i,o):Ei(e,n,s,i,l,t,o,r);t=a?t.projectionNext:t.next}}function Cl(n,e,t,r,i,o){n.type===3?$E(t,r,e,i,o):Nf(t,r,n.firstChild,e,i,o,!1)}function $E(n,e,t,r,i){let a=t[M].firstChild,s=a.next,l=Ge(t[a.index]),c=Ge(t[s.index]),d=s.index+1,u=t[d];if(e===1||e===0)r!==null&&(u&&u.hasChildNodes()?Lr(n,r,u,i,!0):(Lr(n,r,l,i,!0),Lr(n,r,c,i,!0)));else if(e===2){if(u||(u=document.createDocumentFragment(),t[d]=u),l&&l.parentNode===u)return;let p=l;for(;p!==null;){let f=p.nextSibling;if(u.appendChild(p),p===c)break;p=f}}}function GE(n,e,t){let r=e[me],i=Ty(n,t,e),o=t.parent||e[Le],a=Ay(o,t,e);Oy(r,0,e,t,i,a)}function Oy(n,e,t,r,i,o){let a=t[$e],l=a[Le].projection[r.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let d=l[c];Ei(e,n,t[Gt],i,d,r,o,t)}else{let c=l,d=a[Se];oy(r)&&(c.flags|=128),Nf(n,e,c,d,i,o,!0)}}function WE(n,e,t,r,i,o,a){let s=r[$n],l=Ge(r);if(s!==l&&Ei(e,n,t,o,s,i,a),(r[A]&4)===0)for(let c=Me;c<r.length;c++){let d=r[c];Cl(d[M],d,n,e,o,s)}}function qE(n,e,t,r,i){if(e)i?n.addClass(t,r):n.removeClass(t,r);else{let o=r.indexOf("-")===-1?void 0:Zt.DashCase;i==null?n.removeStyle(t,r,o):(typeof i=="string"&&i.endsWith("!important")&&(i=i.slice(0,-10),o|=Zt.Important),n.setStyle(t,r,i,o))}}function Tf(n,e,t,r,i,o,a,s,l,c,d){let u=ke+r,p=u+i,f=YE(u,p),h=typeof c=="function"?c():c;return f[M]={type:n,blueprint:f,template:t,queries:null,viewQuery:s,declTNode:e,data:f.slice().fill(null,u),bindingStartIndex:u,expandoStartIndex:p,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof o=="function"?o():o,pipeRegistry:typeof a=="function"?a():a,firstChild:null,schemas:l,consts:h,incompleteFirstPass:!1,ssrId:d}}function YE(n,e){let t=[];for(let r=0;r<e;r++)t.push(r<n?null:vt);return t}function KE(n){let e=n.tView;return e===null||e.incompleteFirstPass?n.tView=Tf(1,null,n.template,n.decls,n.vars,n.directiveDefs,n.pipeDefs,n.viewQuery,n.schemas,n.consts,n.id):e}function Af(n,e,t,r,i,o,a,s,l,c,d){let u=e.blueprint.slice();return u[Tt]=i,u[A]=r|4|128|8|64|1024,(c!==null||n&&n[A]&2048)&&(u[A]|=2048),Qd(u),u[Se]=u[kr]=n,u[Ie]=t,u[At]=a||n&&n[At],u[me]=s||n&&n[me],u[Gt]=l||n&&n[Gt]||null,u[Le]=o,u[vo]=VD(),u[Un]=d,u[Yd]=c,u[$e]=e.type==2?n[$e]:u,u}function ZE(n,e,t){let r=Xe(e,n),i=KE(t),o=n[At].rendererFactory,a=Rf(n,Af(n,i,null,Fy(t),r,e,null,o.createRenderer(r,t),null,null,null));return n[e.index]=a}function Fy(n){let e=16;return n.onPush&&(e=64),e}function Py(n,e,t,r){if(t===0)return-1;let i=e.length;for(let o=0;o<t;o++)e.push(r),n.blueprint.push(r),n.data.push(null);return i}function Rf(n,e){return n[bi]?n[qd][mt]=e:n[bi]=e,n[qd]=e,e}function k(n=1){Ly(xe(),R(),qt()+n,!1)}function Ly(n,e,t,r){if(!r)if((e[A]&3)===3){let o=n.preOrderCheckHooks;o!==null&&Ks(e,o,t)}else{let o=n.preOrderHooks;o!==null&&Zs(e,o,0,t)}Gn(t)}var jo=(function(n){return n[n.None=0]="None",n[n.SignalBased=1]="SignalBased",n[n.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",n})(jo||{});function Br(n,e,t,r){let i=S(null);try{let[o,a,s]=n.inputs[t],l=null;(a&jo.SignalBased)!==0&&(l=e[o][pe]),l!==null&&l.transformFn!==void 0?r=l.transformFn(r):s!==null&&(r=s.call(e,r)),n.setInput!==null?n.setInput(e,l,r,t,o):Hb(e,l,o,r)}finally{S(i)}}function Vy(n,e,t,r,i){let o=qt(),a=r&2;try{Gn(-1),a&&e.length>ke&&Ly(n,e,ke,!1);let s=a?re.TemplateUpdateStart:re.TemplateCreateStart;ce(s,i,t),t(r,i)}finally{Gn(o);let s=a?re.TemplateUpdateEnd:re.TemplateCreateEnd;ce(s,i,t)}}function Of(n,e,t){Hy(n,e,t),(t.flags&64)===64&&zy(n,e,t)}function Bo(n,e,t=Xe){let r=e.localNames;if(r!==null){let i=e.index+1;for(let o=0;o<r.length;o+=2){let a=r[o+1],s=a===-1?t(e,n):n[a];n[i++]=s}}}function XE(n,e,t,r){let o=r.get(my,fy)||t===Ft.ShadowDom||t===Ft.ExperimentalIsolatedShadowDom,a=n.selectRootElement(e,o);return QE(a),a}function QE(n){JE(n)}var JE=()=>null;function eS(n){return n==="class"?"className":n==="for"?"htmlFor":n==="formaction"?"formAction":n==="innerHtml"?"innerHTML":n==="readonly"?"readOnly":n==="tabindex"?"tabIndex":n}function tS(n,e,t,r,i,o){let a=e[M];if(Vf(n,a,e,t,r)){bn(n)&&nS(e,n.index);return}n.type&3&&(t=eS(t)),jy(n,e,t,r,i,o)}function jy(n,e,t,r,i,o){if(n.type&3){let a=Xe(n,e);r=o!=null?o(r,n.value||"",t):r,r=By(t,a,r),i.setProperty(a,t,r)}else n.type&12}function By(n,e,t,r=!1){return n==="src"&&(e.tagName==="IMG"||e.tagName==="VIDEO")?t==null?r?t:"":bt(t):t}function nS(n,e){let t=ht(e,n);t[A]&16||(t[A]|=64)}function Hy(n,e,t){let r=t.directiveStart,i=t.directiveEnd;bn(t)&&ZE(e,t,n.data[r+t.componentOffset]),n.firstCreatePass||nl(t,e);let o=t.initialInputs;for(let a=r;a<i;a++){let s=n.data[a],l=No(e,n,a,t);if(ki(l,e),o!==null&&oS(e,a-r,l,s,t,o),yn(s)){let c=ht(t.index,e);c[Ie]=No(e,n,a,t)}}}function zy(n,e,t){let r=t.directiveStart,i=t.directiveEnd,o=t.index,a=Og();try{Gn(o);for(let s=r;s<i;s++){let l=n.data[s],c=e[s];Ps(s),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&rS(l,c)}}finally{Gn(-1),Ps(a)}}function rS(n,e){n.hostBindings!==null&&n.hostBindings(1,e)}function Ff(n,e){let t=n.directiveRegistry,r=null;if(t)for(let i=0;i<t.length;i++){let o=t[i];Iy(e,o.selectors,!1)&&(r??=[],yn(o)?r.unshift(o):r.push(o))}return r}function iS(n,e,t,r,i,o){let a=Xe(n,e);r=By(t,a,r,!0),uE(e[me],a,o,n.value,t,r,i)}function oS(n,e,t,r,i,o){let a=o[e];if(a!==null)for(let s=0;s<a.length;s+=2){let l=a[s],c=a[s+1];Br(r,t,l,c)}}function Pf(n,e,t,r,i){let o=ke+t,a=e[M],s=i(a,e,n,r,t);e[o]=s,xi(n,!0);let l=n.type===2;return l?(Ey(e[me],s,n),(Ig()===0||vi(n))&&ki(s,e),kg()):ki(s,e),Hs()&&(!l||!hl(n))&&Mf(a,e,s,n),n}function Lf(n){let e=n;return su()?lu():(e=e.parent,xi(e,!1)),e}function aS(n,e){let t=n[Gt];if(!t)return;let r;try{r=t.get(vn,null)}catch{r=null}r?.(e)}function Vf(n,e,t,r,i){let o=n.inputs?.[r],a=n.hostDirectiveInputs?.[r],s=!1;if(a)for(let l=0;l<a.length;l+=2){let c=a[l],d=a[l+1],u=e.data[c];Br(u,t[c],d,i),s=!0}if(o)for(let l of o){let c=t[l],d=e.data[l];Br(d,c,r,i),s=!0}return s}function sS(n,e,t,r,i,o){let a=null,s=null,l=null,c=!1,d=n.directiveToIndex.get(r.type);if(typeof d=="number"?a=d:[a,s,l]=d,s!==null&&l!==null&&n.hostDirectiveInputs&&Object.hasOwn(n.hostDirectiveInputs,i)){let u=n.hostDirectiveInputs[i];for(let p=0;p<u.length;p+=2){let f=u[p];if(f>=s&&f<=l){let h=e.data[f],y=u[p+1];Br(h,t[f],y,o),c=!0}else if(f>l)break}}return a!==null&&Object.hasOwn(r.inputs,i)&&(Br(r,t[a],i,o),c=!0),c}function lS(n,e){let t=ht(e,n),r=t[M];cS(r,t);let i=t[Tt];i!==null&&t[Un]===null&&(t[Un]=Pu(i,t[Gt])),ce(re.ComponentStart);try{jf(r,t,t[Ie])}finally{ce(re.ComponentEnd,t[Ie])}}function cS(n,e){for(let t=e.length;t<n.blueprint.length;t++)e.push(n.blueprint[t])}function jf(n,e,t){Vs(e);try{let r=n.viewQuery;r!==null&&Lu(1,r,t);let i=n.template;i!==null&&Vy(n,e,i,1,t),n.firstCreatePass&&(n.firstCreatePass=!1),e[Wt]?.finishViewCreation(n),n.staticContentQueries&&py(n,e),n.staticViewQueries&&Lu(2,n.viewQuery,t);let o=n.components;o!==null&&dS(e,o)}catch(r){throw n.firstCreatePass&&(n.incompleteFirstPass=!0,n.firstCreatePass=!1),r}finally{e[A]&=-5,js()}}function dS(n,e){for(let t=0;t<e.length;t++)lS(n,e[t])}function Ho(n,e,t,r){let i=S(null);try{let o=e.tView,a=Af(n,o,t,16,null,e,null,null,r?.injector??null,r?.embeddedViewInjector??null,r?.dehydratedView??null),s=n[e.index];a[hn]=s;let l=n[Wt];return l!==null&&(a[Wt]=l.createEmbeddedView(o)),jf(o,a,t),a}finally{S(i)}}function Mi(n,e){return!e||e.firstChild===null||oy(n)}function Ao(n,e,t,r,i=!1){if(n.type===3){let o=n.firstChild,a=o.next,s=Ge(e[o.index]),l=Ge(e[a.index]),c=s;for(;c!==null&&(r.push(c),c!==l);)c=c.nextSibling;return r}for(;t!==null;){if(t.type===128){t=i?t.projectionNext:t.next;continue}let o=e[t.index];if(o!==null)if(pt(o)){let s=o[$n];s!==o[Tt]&&r.push(Ge(o)),o[A]&4||Uy(o,r),r.push(s)}else r.push(Ge(o));let a=t.type;if(a&8)Ao(n,e,t.child,r);else if(a&32){let s=Df(t,e),l;for(;l=s();)r.push(l)}else if(a&16){let s=Ry(e,t);if(Array.isArray(s))r.push(...s);else{let l=pn(e[$e]);Ao(l[M],l,s,r,!0)}}t=i?t.projectionNext:t.next}return r}function Uy(n,e){for(let t=Me;t<n.length;t++){let r=n[t],i=r[M].firstChild;i!==null&&Ao(r[M],r,i,e)}}function $y(n){if(n[Nr]!==null){for(let e of n[Nr])e.impl.addSequence(e);n[Nr].length=0}}var Gy=[];function uS(n){return n[rt]??fS(n)}function fS(n){let e=Gy.pop()??Object.create(pS);return e.lView=n,e}function mS(n){n.lView[rt]!==n&&(n.lView=null,Gy.push(n))}var pS=q(C({},sn),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{Rr(n.lView)},consumerOnSignalRead(){this.lView[rt]=this}});function hS(n){let e=n[rt]??Object.create(gS);return e.lView=n,e}var gS=q(C({},sn),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{let e=pn(n.lView);for(;e&&!Wy(e[M]);)e=pn(e);e&&Jd(e)},consumerOnSignalRead(){this.lView[rt]=this}});function Wy(n){return n.type!==2}function qy(n){if(n[mn]===null)return;let e=!0;for(;e;){let t=!1;for(let r of n[mn])if(r.dirty&&(t=!0,r.zone===null||Zone.current===r.zone?r.run():r.zone.run(()=>r.run()),n[mn]===null))return;e=t&&!!(n[A]&4096)}}var bS=100;function Yy(n,e=0){let r=n[At].rendererFactory,i=!1;i||r.begin?.();try{yS(n,e)}finally{i||r.end?.()}}function yS(n,e){let t=cu();try{mo(!0),qu(n,e);let r=0;for(;xo(n);){if(r===bS)throw new _(103,!1);r++,qu(n,1)}}finally{mo(t)}}function vS(n,e,t,r){if(Ar(e))return;let i=e[A],o=!1,a=!1;Vs(e);let s=!0,l=null,c=null;o||(Wy(n)?(c=uS(e),l=Ht(c)):La()===null?(s=!1,c=hS(e),l=Ht(c)):e[rt]&&(dn(e[rt]),e[rt]=null));try{Qd(e),Tg(n.bindingStartIndex),t!==null&&Vy(n,e,t,2,r);let d=(i&3)===3;if(!o)if(d){let f=n.preOrderCheckHooks;f!==null&&Ks(e,f,null)}else{let f=n.preOrderHooks;f!==null&&Zs(e,f,0,null),vu(e,0)}if(a||_S(e),qy(e),Zy(e,0),n.contentQueries!==null&&py(n,e),!o)if(d){let f=n.contentCheckHooks;f!==null&&Ks(e,f)}else{let f=n.contentHooks;f!==null&&Zs(e,f,1),vu(e,1)}CS(n,e);let u=n.components;u!==null&&Qy(e,u,0);let p=n.viewQuery;if(p!==null&&Lu(2,p,r),!o)if(d){let f=n.viewCheckHooks;f!==null&&Ks(e,f)}else{let f=n.viewHooks;f!==null&&Zs(e,f,2),vu(e,2)}if(n.firstUpdatePass===!0&&(n.firstUpdatePass=!1),e[Is]){for(let f of e[Is])f();e[Is]=null}o||($y(e),e[A]&=-73)}catch(d){Ky(e,d,!o)}finally{c!==null&&(cn(c,l),s&&mS(c)),js()}}function Ky(n,e,t=!1){let r=!1,i=e,o=n,a=S(null);try{for(;o!==null;){if(pt(o)){o=o[Se];continue}let s=o[yi];if(s)try{let l=n[$e][Ie],c=l?.constructor,d={declarationInstance:l,declarationType:c,caughtBy:s},u=S(null);try{s(qg(i),d)}finally{S(u)}r=!0;break}catch(l){i=l}o=o[Se]}}finally{S(a)}if(!r)throw t&&Rr(n),i}function Zy(n,e){for(let t=sy(n);t!==null;t=ly(t))for(let r=Me;r<t.length;r++){let i=t[r];Xy(i,e)}}function _S(n){for(let e=sy(n);e!==null;e=ly(e)){if(!(e[A]&2))continue;let t=e[Tr];for(let r=0;r<t.length;r++){let i=t[r];Jd(i)}}}function xS(n,e,t){ce(re.ComponentStart);let r=ht(e,n);try{Xy(r,t)}finally{ce(re.ComponentEnd,r[Ie])}}function Xy(n,e){Ns(n)&&qu(n,e)}function qu(n,e){let r=n[M],i=n[A],o=n[rt],a=!!(e===0&&i&16);if(a||=!!(i&64&&e===0),a||=!!(i&1024),a||=!!(o?.dirty&&ur(o)),a||=!1,o&&(o.dirty=!1),n[A]&=-5121,a)vS(r,n,r.template,n[Ie]);else if(i&4096){let s=S(null);try{try{qy(n)}catch(c){Ky(n,c,!0)}Zy(n,1);let l=r.components;l!==null&&Qy(n,l,1),$y(n)}finally{S(s)}}}function Qy(n,e,t){for(let r=0;r<e.length;r++)xS(n,e[r],t)}function CS(n,e){let t=n.hostBindingOpCodes;if(t!==null)try{for(let r=0;r<t.length;r++){let i=t[r];if(i<0)Gn(~i);else{let o=i,a=t[++r],s=t[++r];Rg(a,o);let l=e[o];ce(re.HostBindingsUpdateStart,l);try{s(2,l)}finally{ce(re.HostBindingsUpdateEnd,l)}}}}finally{Gn(-1)}}function Bf(n,e){let t=cu()?64:1088;for(n[At].changeDetectionScheduler?.notify(e);n;){n[A]|=t;let r=pn(n);if(_i(n)&&!r)return n;n=r}return null}function Jy(n,e,t,r){return[n,!0,0,e,null,r,null,t,null,null]}function ev(n,e){let t=Me+e;if(t<n.length)return n[t]}function zo(n,e,t,r=!0){let i=e[M];if(wS(i,e,n,t),r){let a=Wu(t,n),s=e[me],l=s.parentNode(n[$n]);l!==null&&LE(i,n[Le],s,e,l,a)}let o=e[Un];o!==null&&o.firstChild!==null&&(o.firstChild=null)}function tv(n,e){let t=Ro(n,e);return t!==void 0&&xl(t[M],t),t}function Ro(n,e){if(n.length<=Me)return;let t=Me+e,r=n[t];if(r){let i=r[hn];i!==null&&i!==n&&kf(i,r),e>0&&(n[t-1][mt]=r[mt]);let o=bo(n,Me+e);PE(r[M],r);let a=o[Wt];a!==null&&a.detachView(o[M]),r[Se]=null,r[mt]=null,r[A]&=-129}return r}function wS(n,e,t,r){let i=Me+r,o=t.length;r>0&&(t[i-1][mt]=e),r<o-Me?(e[mt]=t[i],Hd(t,Me+r,e)):(t.push(e),e[mt]=null),e[Se]=t;let a=e[hn];a!==null&&t!==a&&nv(a,e);let s=e[Wt];s!==null&&s.insertView(n),Ts(e),e[A]|=128}function nv(n,e){let t=n[Tr],r=e[Se];if(gn(r))n[A]|=2;else{let i=r[Se][$e];e[$e]!==i&&(n[A]|=2)}t===null?n[Tr]=[e]:t.push(e)}var qn=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let e=this._lView,t=e[M];return Ao(t,e,t.firstChild,[])}constructor(e,t){this._lView=e,this._cdRefInjectingView=t}get context(){return this._lView[Ie]}set context(e){this._lView[Ie]=e}get destroyed(){return Ar(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[Se];if(pt(e)){let t=e[_o],r=t?t.indexOf(this):-1;r>-1&&(Ro(e,r),bo(t,r))}this._attachedToViewContainer=!1}xl(this._lView[M],this._lView)}onDestroy(e){As(this._lView,e)}markForCheck(){Bf(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[A]&=-129}reattach(){Ts(this._lView),this._lView[A]|=128}detectChanges(){this._lView[A]|=1024,Yy(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new _(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=_i(this._lView),t=this._lView[hn];t!==null&&!e&&kf(t,this._lView),Ny(this._lView[M],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new _(902,!1);this._appRef=e;let t=_i(this._lView),r=this._lView[hn];r!==null&&!t&&nv(r,this._lView),Ts(this._lView)}};var Yn=(()=>{class n{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=DS;constructor(t,r,i){this._declarationLView=t,this._declarationTContainer=r,this.elementRef=i}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(t,r){return this.createEmbeddedViewImpl(t,r)}createEmbeddedViewImpl(t,r,i){let o=Ho(this._declarationLView,this._declarationTContainer,t,{embeddedViewInjector:r,dehydratedView:i});return new qn(o)}}return n})();function DS(){return wl(Ve(),R())}function wl(n,e){return n.type&4?new Yn(e,n,Ai(n,e)):null}function Oi(n,e,t,r,i){let o=n.data[e];if(o===null)o=ES(n,e,t,r,i),Ag()&&(o.flags|=32);else if(o.type&64){o.type=t,o.value=r,o.attrs=i;let a=Mg();o.injectorIndex=a===null?-1:a.injectorIndex}return xi(o,!0),o}function ES(n,e,t,r,i){let o=au(),a=su(),s=a?o:o&&o.parent,l=n.data[e]=IS(n,s,t,e,r,i);return SS(n,l,o,a),l}function SS(n,e,t,r){n.firstChild===null&&(n.firstChild=e),t!==null&&(r?t.child==null&&e.parent!==null&&(t.child=e):t.next===null&&(t.next=e,e.prev=t))}function IS(n,e,t,r,i,o){let a=e?e.injectorIndex:-1,s=0;return ru()&&(s|=128),{type:t,index:r,insertBeforeIndex:null,injectorIndex:a,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:s,providerIndexes:0,value:i,namespace:pu(),attrs:o,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function kS(n){let e=n[Kd]??[],r=n[Se][me],i=[];for(let o of e)o.data[uy]!==void 0?i.push(o):MS(o,r);n[Kd]=i}function MS(n,e){let t=0,r=n.firstChild;if(r){let i=n.data[dy];for(;t<i;){let o=ry(r);Dy(e,r,!1),r=o,t++}}}var NS=()=>null,TS=()=>null;function rl(n,e){return NS(n,e)}function rv(n,e,t){return TS(n,e,t)}var iv=class{},Re=class{},Ce=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>AS()};function AS(){let n=R(),e=Ve(),t=ht(e.index,n);return(gn(t)?t:n)[me]}var ov=(()=>{class n{static \u0275prov=G({token:n,providedIn:"root",factory:()=>null})}return n})();function av(n){return n.debugInfo?.className||n.type.name||null}var Qs={},il=class{injector;parentInjector;constructor(e,t){this.injector=e,this.parentInjector=t}get(e,t,r){let i=this.injector.get(e,Qs,r);return i!==Qs||t===Qs?i:this.parentInjector.get(e,t,r)}};function sv(n,e,t){return n[e]=t}function RS(n,e){return n[e]}function yt(n,e,t){if(t===vt)return!1;let r=n[e];return Object.is(r,t)?!1:(n[e]=t,!0)}function xb(n,e,t,r){let i=yt(n,e,t);return yt(n,e+1,r)||i}function OS(n,e,t,r,i,o){let a=xb(n,e,t,r);return xb(n,e+2,i,o)||a}function ko(n,e,t){return function r(i){let o=r.__ngNativeEl__;o!==void 0&&BD(i,o);let a=bn(n)?ht(n.index,e):e;Bf(a,5);let s=e[Ie],l=Cb(e,s,t,i),c=r.__ngNextListenerFn__;for(;c;)l=Cb(e,s,c,i)&&l,c=c.__ngNextListenerFn__;return l}}function Cb(n,e,t,r){let i=S(null);try{return ce(re.OutputStart,e,t),t(r)!==!1}catch(o){return aS(n,o),!1}finally{ce(re.OutputEnd,e,t),S(i)}}function FS(n,e,t,r,i,o,a,s){let l=vi(n),c=!1,d=null;if(!r&&l&&(d=LS(e,t,o,n.index)),d!==null){let u=d.__ngLastListenerFn__||d;u.__ngNextListenerFn__=a,d.__ngLastListenerFn__=a,c=!0}else{let u=Xe(n,t),p=r?r(u):u;zD(t,p,o,s),r||(s.__ngNativeEl__=u);let f=i.listen(p,o,s);if(!PS(o)){let h=r?y=>r(Ge(y[n.index])):n.index;lv(h,e,t,o,s,f,!1)}}return c}function PS(n){return n.startsWith("animation")||n.startsWith("transition")}function LS(n,e,t,r){let i=n.cleanup;if(i!=null)for(let o=0;o<i.length-1;o+=2){let a=i[o];if(a===t&&i[o+1]===r){let s=e[gi],l=i[o+2];return s&&s.length>l?s[l]:null}typeof a=="string"&&(o+=2)}return null}function lv(n,e,t,r,i,o,a){let s=e.firstCreatePass?tu(e):null,l=eu(t),c=l.length;l.push(i,o),s&&s.push(r,n,c,(c+1)*(a?-1:1))}function wb(n,e,t,r,i){let o=null,a=null,s=null,l=!1,c=n.directiveToIndex.get(t.type);if(typeof c=="number"?o=c:[o,a,s]=c,a!==null&&s!==null&&n.hostDirectiveOutputs&&Object.hasOwn(n.hostDirectiveOutputs,r)){let d=n.hostDirectiveOutputs[r];for(let u=0;u<d.length;u+=2){let p=d[u];if(p>=a&&p<=s)l=!0,ol(n,e,p,d[u+1],r,i);else if(p>s)break}}return Object.hasOwn(t.outputs,r)&&(l=!0,ol(n,e,o,r,r,i)),l}function ol(n,e,t,r,i,o){let a=e[t],s=e[M],c=s.data[t].outputs[r],u=a[c].subscribe(o);lv(n.index,s,e,i,o,u,!0)}function Zn(){VS()}function VS(){let n=R(),e=xe(),t=Ve();if(e.firstCreatePass&&BS(e,t),t.controlDirectiveIndex===-1)return;En("NgSignalForms");let r=n[t.controlDirectiveIndex];e.data[t.controlDirectiveIndex].controlDef.create(r,new al(n,e,t))}function Xn(){jS()}function jS(){let n=R(),e=xe(),t=Ci();if(t.controlDirectiveIndex===-1)return;let r=e.data[t.controlDirectiveIndex].controlDef,i=n[t.controlDirectiveIndex];r.update(i,new al(n,e,t))}var al=class{lView;tView;tNode;hasPassThrough;constructor(e,t,r){this.lView=e,this.tView=t,this.tNode=r,this.hasPassThrough=!!(r.flags&4096)}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return Xe(this.tNode,this.lView)}get descriptor(){return`<${this.tNode.value}>`}listenToCustomControlOutput(e,t){let r=this.tView.data[this.tNode.customControlIndex];wb(this.tNode,this.lView,r,e,ko(this.tNode,this.lView,t))}listenToCustomControlModel(e){let t=this.tNode.flags&1024?"valueChange":"checkedChange",r=this.tView.data[this.tNode.customControlIndex];wb(this.tNode,this.lView,r,t,ko(this.tNode,this.lView,e))}setInputOnDirectives(e,t,r){let i=this.tNode.inputs?.[e],o=this.tNode.hostDirectiveInputs?.[e];if(!i&&!o)return!1;let a=!1;if(i)for(let s of i){if(s===this.tNode.controlDirectiveIndex)continue;let l=this.lView[s],c=this.tView.data[s];(!r||r(Eb(l,c,e),l))&&(Br(c,l,e,t),a=!0)}if(o)for(let s=0;s<o.length;s+=2){let l=o[s];if(l===this.tNode.controlDirectiveIndex)continue;let c=this.lView[l],d=o[s+1],u=this.tView.data[l];(!r||r(Eb(c,u,e),c))&&(Br(u,c,d,t),a=!0)}return a}setCustomControlModelInput(e){let t=this.tView.data[this.tNode.customControlIndex],r=this.tNode.flags&1024?"value":"checked";sS(this.tNode,this.tView,this.lView,t,r,e)}customControlHasInput(e){if(this.tNode.customControlIndex===-1)return!1;let t=this.tView.data[this.tNode.customControlIndex];return(t.signalFormsInputPresence??=this._buildCustomControlInputCache(t))[e]===!0}_buildCustomControlInputCache(e){let t={};for(let r in e.inputs)t[r]=!0;if(e.hostDirectives!==null){let r=[...e.hostDirectives];for(;r.length>0;){let i=r.shift();if(typeof i!="function"){for(let a in i.inputs)t[i.inputs[a]]=!0;let o=Db(i.directive);o!==null&&r.push(...o);continue}for(let o of i()){if(typeof o=="function")continue;if(o.inputs)for(let s=0;s<o.inputs.length;s+=2){let l=o.inputs[s+1]||o.inputs[s];t[l]=!0}let a=Db(o.directive);a!==null&&r.push(...a)}}}return t}};function Db(n){return typeof n=="function"&&"\u0275dir"in n?n.\u0275dir.hostDirectives??null:null}function Eb(n,e,t){if(!e.inputs||!Object.hasOwn(e.inputs,t))return;let[r,i]=e.inputs[t];if((i&jo.SignalBased)!==0){let a=n[r][pe];return a.value===ml?void 0:a.value}return n[r]}function BS(n,e,t){for(let i=e.directiveStart;i<e.directiveEnd;i++)if(n.data[i].controlDef){e.controlDirectiveIndex=i;break}if(e.controlDirectiveIndex===-1)return;let r=n.data[e.controlDirectiveIndex].controlDef;if(r.passThroughInput&&(e.inputs?.[r.passThroughInput]?.length??0)>1){e.flags|=4096;return}HS(n,e)}function HS(n,e){for(let t=e.directiveStart;t<e.directiveEnd;t++){let r=n.data[t];if(!(e.directiveToIndex&&!e.directiveToIndex.has(r.type))){if(Sb(r,"value")){e.flags|=1024,e.customControlIndex=t;return}if(Sb(r,"checked")){e.flags|=2048,e.customControlIndex=t;return}}}if(e.hostDirectiveInputs!==null&&e.hostDirectiveOutputs!==null&&e.directiveToIndex!==null){let t=(r,i)=>{let o=e.hostDirectiveInputs[r],a=e.hostDirectiveOutputs[r+"Change"];if(!o||!a)return!1;for(let s=0;s<o.length;s+=2){let l=o[s];for(let c=0;c<a.length;c+=2){let d=a[c];if(l===d)for(let u of e.directiveToIndex.values()){if(!Array.isArray(u))continue;let[p,f,h]=u;if(l>=f&&l<=h)return e.flags|=i,e.customControlIndex=p,!0}}}return!1};if(t("value",1024)||t("checked",2048))return}}function Sb(n,e){return zS(n,e)&&US(n,e+"Change")}function zS(n,e){return e in n.inputs}function US(n,e){return e in n.outputs}var Yu=Symbol("BINDING");var Ur=new g("");function sl(n,e,t){let r=t?n.styles:null,i=t?n.classes:null,o=0;if(e!==null)for(let a=0;a<e.length;a++){let s=e[a];if(typeof s=="number")o=s;else if(o==1)i=ys(i,s);else if(o==2){let l=s,c=e[++a];r=ys(r,l+": "+c+";")}}t?n.styles=r:n.stylesWithoutHost=r,t?n.classes=i:n.classesWithoutHost=i}function Be(n,e=0){let t=R();if(t===null)return F(n,e);let r=Ve();return Jb(r,t,Ue(n),e)}function cv(n,e,t,r,i){let o=r===null?null:{"":-1},a=i(n,t);if(a!==null){let s=a,l=null,c=null;for(let d of a)if(d.resolveHostDirectives!==null){[s,l,c]=d.resolveHostDirectives(a);break}WS(n,e,t,s,o,l,c)}o!==null&&r!==null&&$S(t,r,o)}function $S(n,e,t){let r=n.localNames=[];for(let i=0;i<e.length;i+=2){let o=t[e[i+1]];if(o==null)throw new _(-301,!1);r.push(e[i],o)}}function GS(n,e,t){e.componentOffset=t,(n.components??=[]).push(e.index)}function WS(n,e,t,r,i,o,a){let s=r.length,l=null;for(let p=0;p<s;p++){let f=r[p];l===null&&yn(f)&&(l=f,GS(n,t,p)),Au(nl(t,e),n,f.type)}QS(t,n.data.length,s),l?.viewProvidersResolver&&l.viewProvidersResolver(l);for(let p=0;p<s;p++){let f=r[p];f.providersResolver&&f.providersResolver(f)}let c=!1,d=!1,u=Py(n,e,s,null);s>0&&(t.directiveToIndex=new Map);for(let p=0;p<s;p++){let f=r[p];if(t.mergedAttrs=Ii(t.mergedAttrs,f.hostAttrs),YS(n,t,e,u,f),XS(u,f,i),a!==null&&a.has(f)){let[y,w]=a.get(f);t.directiveToIndex.set(f.type,[u,y+t.directiveStart,w+t.directiveStart])}else(o===null||!o.has(f))&&t.directiveToIndex.set(f.type,u);f.contentQueries!==null&&(t.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(t.flags|=64);let h=f.type.prototype;!c&&(h.ngOnChanges||h.ngOnInit||h.ngDoCheck)&&((n.preOrderHooks??=[]).push(t.index),c=!0),!d&&(h.ngOnChanges||h.ngDoCheck)&&((n.preOrderCheckHooks??=[]).push(t.index),d=!0),u++}qS(n,t,o)}function qS(n,e,t){for(let r=e.directiveStart;r<e.directiveEnd;r++){let i=n.data[r];if(t===null||!t.has(i))Ib(0,e,i,r),Ib(1,e,i,r),Mb(e,r,!1);else{let o=t.get(i);kb(0,e,o,r),kb(1,e,o,r),Mb(e,r,!0)}}}function Ib(n,e,t,r){let i=n===0?t.inputs:t.outputs;for(let o in i)if(Object.hasOwn(i,o)){let a;n===0?(a=e.inputs??={},dv(e,o)):a=e.outputs??={},a[o]??=[],a[o].push(r)}}function kb(n,e,t,r){let i=n===0?t.inputs:t.outputs;for(let o in i)if(Object.hasOwn(i,o)){let a=i[o],s;n===0?(s=e.hostDirectiveInputs??={},dv(e,a)):s=e.hostDirectiveOutputs??={},s[a]??=[],s[a].push(r,o)}}function dv(n,e){e==="class"?n.flags|=8:e==="style"&&(n.flags|=16)}function Mb(n,e,t){let{attrs:r,inputs:i,hostDirectiveInputs:o}=n;if(r===null||!t&&i===null||t&&o===null||wf(n)){n.initialInputs??=[],n.initialInputs.push(null);return}let a=null,s=0;for(;s<r.length;){let l=r[s];if(l===0){s+=4;continue}else if(l===5){s+=2;continue}else if(typeof l=="number")break;if(!t&&Object.hasOwn(i,l)){let c=i[l];for(let d of c)if(d===e){a??=[],a.push(l,r[s+1]);break}}else if(t&&Object.hasOwn(o,l)){let c=o[l];for(let d=0;d<c.length;d+=2)if(c[d]===e){a??=[],a.push(c[d+1],r[s+1]);break}}s+=2}n.initialInputs??=[],n.initialInputs.push(a)}function YS(n,e,t,r,i){n.data[r]=i;let o=i.factory||(i.factory=wr(i.type,!0)),a=new Vr(o,yn(i),Be,null);n.blueprint[r]=a,t[r]=a,KS(n,e,r,Py(n,t,i.hostVars,vt),i)}function KS(n,e,t,r,i){let o=i.hostBindings;if(o){let a=n.hostBindingOpCodes;a===null&&(a=n.hostBindingOpCodes=[]);let s=~e.index;ZS(a)!=s&&a.push(s),a.push(t,r,o)}}function ZS(n){let e=n.length;for(;e>0;){let t=n[--e];if(typeof t=="number"&&t<0)return t}return 0}function XS(n,e,t){if(t){if(e.exportAs)for(let r=0;r<e.exportAs.length;r++)t[e.exportAs[r]]=n;yn(e)&&(t[""]=n)}}function QS(n,e,t){n.flags|=1,n.directiveStart=e,n.directiveEnd=e+t,n.providerIndexes=e}function Hf(n,e,t,r,i,o,a,s){let l=e[M],c=l.consts,d=gt(c,a),u=Oi(l,n,t,r,d);return o&&cv(l,e,u,gt(c,s),i),u.mergedAttrs=Ii(u.mergedAttrs,u.attrs),u.attrs!==null&&sl(u,u.attrs,!1),u.mergedAttrs!==null&&sl(u,u.mergedAttrs,!0),l.queries!==null&&l.queries.elementStart(l,u),u}function zf(n,e){$b(n,e),Zd(e)&&n.queries.elementEnd(e)}function JS(n,e,t,r,i,o){let a=e.consts,s=gt(a,i),l=Oi(e,n,t,r,s);if(l.mergedAttrs=Ii(l.mergedAttrs,l.attrs),o!=null){let c=gt(a,o);l.localNames=[];for(let d=0;d<c.length;d+=2)l.localNames.push(c[d],-1)}return l.attrs!==null&&sl(l,l.attrs,!1),l.mergedAttrs!==null&&sl(l,l.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,l),l}var Uf="en-US";function e0(){return typeof $localize<"u"&&$localize.locale||Uf}var Dl=new g("",{factory:()=>m(Dl,{optional:!0,skipSelf:!0})||e0()});var uv=typeof ShadowRoot<"u",t0=typeof Document<"u";function n0(n){return Object.keys(n).map(e=>{let[t,r,i]=n[e],o={propName:t,templateName:e,isSignal:(r&jo.SignalBased)!==0};return i&&(o.transform=i),o})}function r0(n){return Object.keys(n).map(e=>({propName:n[e],templateName:e}))}function i0(n,e,t){let r=e instanceof Oe?e:e?.injector;return r&&n.getStandaloneInjector!==null&&(r=n.getStandaloneInjector(r)||r),r?new il(t,r):t}function o0(n){let e=n.get(Re,null);if(e===null)throw new _(407,!1);let t=n.get(ov,null),r=n.get(Ut,null),i=n.get(Xt,null,{optional:!0});return{rendererFactory:e,sanitizer:t,changeDetectionScheduler:r,ngReflect:!1,tracingService:i,locale:n.get(Dl,Uf)}}function a0(n,e,t){let r=fv(n);return Cy(e,r,r==="svg"?Vn:r==="math"?ks:t)}function s0(n){if((n&&"localName"in n&&typeof n.localName=="string"?n.localName:n?.tagName)?.toLowerCase()==="script")throw new _(905,!1)}function fv(n){return(n.selectors[0][0]||"div").toLowerCase()}var Ni=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=n0(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=r0(this.componentDef.outputs),this.cachedOutputs}constructor(e,t){this.componentDef=e,this.ngModule=t,this.componentType=e.type,this.selector=ky(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!t}create(e,t,r,i,o,a,s,l){ce(re.DynamicComponentStart);let c=S(null);try{let d=this.componentDef,u=i0(d,i||this.ngModule,e),p=o0(u),f=p.tracingService;return f&&f.componentCreate?f.componentCreate(av(d),()=>this.createComponentRef(p,u,t,r,o,a,s,l),d.type):this.createComponentRef(p,u,t,r,o,a,s,l)}finally{S(c)}}createComponentRef(e,t,r,i,o,a,s,l){let c=this.componentDef,d=l0(i,c,a,o,l),u=e.rendererFactory.createRenderer(null,c),p=i?XE(u,i,c.encapsulation,t):a0(c,u,s??null);s0(p);let f=t.get(Ur,null),h=c0(p,()=>t.get($,null)??gf());f&&f.addHost(h);let y=a?.some(Nb)||o?.some(B=>typeof B!="function"&&B.bindings.some(Nb)),w=Af(null,d,null,512|Fy(c),null,null,e,u,t,null,Pu(p,t,!0));f&&uv&&h instanceof ShadowRoot&&As(w,()=>{f.removeHost(h)}),w[ke]=p,Vs(w);let T=null;try{let B=Hf(ke,w,2,"#host",()=>d.directiveRegistry,!0,0);Ey(u,p,B),ki(p,w),Hy(d,w,B),T=ht(B.index,w),i&&(T[Un]=Pu(p,T[Gt])),(B.flags&64)===64&&zy(d,w,B),bf(d,B,w),zf(d,B),r!==void 0&&u0(B,this.ngContentSelectors,r),w[Ie]=T[Ie],jf(d,w,null)}catch(B){throw T!==null&&Ou(T),Ou(w),B}finally{ce(re.DynamicComponentEnd),js()}return new ll(this.componentType,w,!!y)}};function l0(n,e,t,r,i){let o=n?["ng-version","22.3.4"]:kE(e.selectors[0]),a=null,s=null,l=0;if(t)for(let u of t)l+=u[Yu].requiredVars,u.create&&(u.targetIdx=0,(a??=[]).push(u)),u.update&&(u.targetIdx=0,(s??=[]).push(u));if(r)for(let u=0;u<r.length;u++){let p=r[u];if(typeof p!="function")for(let f of p.bindings){l+=f[Yu].requiredVars;let h=u+1;f.create&&(f.targetIdx=h,(a??=[]).push(f)),f.update&&(f.targetIdx=h,(s??=[]).push(f))}}let c=[e];if(r)for(let u of r){let p=typeof u=="function"?u:u.type,f=xs(p);c.push(f)}return Tf(0,null,d0(a,s),1,l,c,null,null,null,[o],null)}function c0(n,e){let t=n.getRootNode?.();return t0&&t instanceof Document?t.head:t&&uv&&t instanceof ShadowRoot?t:e().head}function d0(n,e){return!n&&!e?null:t=>{if(t&1&&n)for(let r of n)r.create();if(t&2&&e)for(let r of e)r.update()}}function Nb(n){let e=n[Yu].kind;return e==="input"||e==="twoWay"}var ll=class extends iv{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,t,r){super(),this._rootLView=t,this._hasInputBindings=r,this._tNode=Ms(t[M],ke),this.location=Ai(this._tNode,t),this.instance=ht(this._tNode.index,t)[Ie],this.hostView=this.changeDetectorRef=new qn(t,void 0),this.componentType=e}setInput(e,t){this._hasInputBindings;let r=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),t))return;let i=this._rootLView,o=Vf(r,i[M],i,e,t);this.previousInputValues.set(e,t);let a=ht(r.index,i);Bf(a,1)}get injector(){return new xn(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function u0(n,e,t){let r=n.projection=[];for(let i=0;i<e.length;i++){let o=t[i];r.push(o!=null&&o.length?Array.from(o):null)}}var Qt=(()=>{class n{static __NG_ELEMENT_ID__=f0}return n})();function f0(){let n=Ve();return mv(n,R())}var Ku=class n extends Qt{_lContainer;_hostTNode;_hostLView;constructor(e,t,r){super(),this._lContainer=e,this._hostTNode=t,this._hostLView=r}get element(){return Ai(this._hostTNode,this._hostLView)}get injector(){return new xn(this._hostTNode,this._hostLView)}get parentInjector(){let e=ff(this._hostTNode,this._hostLView);if(qb(e)){let t=tl(e,this._hostLView),r=el(e),i=t[M].data[r+8];return new xn(i,t)}else return new xn(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let t=Tb(this._lContainer);return t!==null&&t[e]||null}get length(){return this._lContainer.length-Me}createEmbeddedView(e,t,r){let i,o,a;typeof r=="number"?i=r:r!=null&&(i=r.index,o=r.injector,a=r.onError);let s=rl(this._lContainer,e.ssrId),l=e.createEmbeddedViewImpl(t||{},o,s);return a&&(l._lView[yi]=a),this.insertImpl(l,i,Mi(this._hostTNode,s)),l}createComponent(e,t,r,i,o,a,s){let l,c,d=t||{};l=d.index,r=d.injector,i=d.projectableNodes,o=d.environmentInjector||d.ngModuleRef,a=d.directives,s=d.bindings,c=d.onError;let u=new Ni(Bn(e)),p=r||this.parentInjector;if(!o&&u.ngModule==null){let B=this.parentInjector.get(Oe,null);B&&(o=B)}let f=Bn(u.componentType??{}),h=rl(this._lContainer,f?.id??null),y=h?.firstChild??null,w=u.create(p,i,y,o,a,s,this._getHostElementNamespace());return c&&(w.hostView._lView[yi]=c),this.insertImpl(w.hostView,l,Mi(this._hostTNode,h)),w}_getHostElementNamespace(){let e=pv(this._lContainer);if(!e||e.namespaceURI==null)return null;let t=gy[e.namespaceURI]??null;return t===Vn&&e.tagName?.toLowerCase()==="foreignobject"?null:t}insert(e,t){return this.insertImpl(e,t,!0)}insertImpl(e,t,r){let i=e._lView;if(wg(i)){let s=this.indexOf(e);if(s!==-1)this.detach(s);else{let l=i[Se],c=new n(l,l[Le],l[Se]);c.detach(c.indexOf(e))}}let o=this._adjustIndex(t),a=this._lContainer;return zo(a,i,o,r),e.attachToViewContainerRef(),Hd(wu(a),o,e),e}move(e,t){return this.insert(e,t)}indexOf(e){let t=Tb(this._lContainer);return t!==null?t.indexOf(e):-1}remove(e){let t=this._adjustIndex(e,-1),r=Ro(this._lContainer,t);r&&(bo(wu(this._lContainer),t),xl(r[M],r))}detach(e){let t=this._adjustIndex(e,-1),r=Ro(this._lContainer,t);return r&&bo(wu(this._lContainer),t)!=null?new qn(r):null}_adjustIndex(e,t=0){return e??this.length+t}};function Tb(n){return n[_o]}function wu(n){return n[_o]||(n[_o]=[])}function mv(n,e){let t,r=e[n.index];return pt(r)?t=r:(t=Jy(r,e,null,n),e[n.index]=t,Rf(e,t)),p0(t,e,n,r),new Ku(t,n,e)}function m0(n,e){let t=n[me],r=t.createComment(""),i=Xe(e,n),o=t.parentNode(i);return Lr(t,o,r,t.nextSibling(i),!1),r}function pv(n){let e=n[Se],t=e[me].parentNode(n[$n]);if(t)return t;let r=n[Le].parent;for(;r!==null&&!(r.type&2);)r=r.parent;if(r!==null)return Xe(r,e);let i=e[hn];return i===null?null:pv(i)}var p0=b0,h0=()=>!1;function g0(n,e,t){return h0(n,e,t)}function b0(n,e,t,r){if(n[$n])return;let i;t.type&8?i=Ge(r):i=m0(e,t),n[$n]=i}var Zu=class n{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new n(this.queryList)}setDirty(){this.queryList.setDirty()}},Xu=class n{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let t=e.queries;if(t!==null){let r=e.contentQueries!==null?e.contentQueries[0]:t.length,i=[];for(let o=0;o<r;o++){let a=t.getByIndex(o),s=this.queries[a.indexInDeclarationView];i.push(s.clone())}return new n(i)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let t=0;t<this.queries.length;t++)Gf(e,t).matches!==null&&this.queries[t].setDirty()}},cl=class{flags;read;predicate;constructor(e,t,r=null){this.flags=t,this.read=r,typeof e=="string"?this.predicate=C0(e):this.predicate=e}},Qu=class n{queries;constructor(e=[]){this.queries=e}elementStart(e,t){for(let r=0;r<this.queries.length;r++)this.queries[r].elementStart(e,t)}elementEnd(e){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(e)}embeddedTView(e){let t=null;for(let r=0;r<this.length;r++){let i=t!==null?t.length:0,o=this.getByIndex(r).embeddedTView(e,i);o&&(o.indexInDeclarationView=r,t!==null?t.push(o):t=[o])}return t!==null?new n(t):null}template(e,t){for(let r=0;r<this.queries.length;r++)this.queries[r].template(e,t)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},Ju=class n{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,t=-1){this.metadata=e,this._declarationNodeIndex=t}elementStart(e,t){this.isApplyingToNode(t)&&this.matchTNode(e,t)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,t){this.elementStart(e,t)}embeddedTView(e,t){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,t),new n(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,r=e.parent;for(;r!==null&&r.type&8&&r.index!==t;)r=r.parent;return t===(r!==null?r.index:-1)}return this._appliesToNextNode}matchTNode(e,t){let r=this.metadata.predicate;if(Array.isArray(r))for(let i=0;i<r.length;i++){let o=r[i];this.matchTNodeWithReadOption(e,t,y0(t,o)),this.matchTNodeWithReadOption(e,t,Xs(t,e,o,!1,!1))}else r===Yn?t.type&4&&this.matchTNodeWithReadOption(e,t,-1):this.matchTNodeWithReadOption(e,t,Xs(t,e,r,!1,!1))}matchTNodeWithReadOption(e,t,r){if(r!==null){let i=this.metadata.read;if(i!==null)if(i===O||i===Qt||i===U||i===Yn&&t.type&4)this.addMatch(t.index,-2);else{let o=Xs(t,e,i,!1,!1);o!==null&&this.addMatch(t.index,o)}else this.addMatch(t.index,r)}}addMatch(e,t){this.matches===null?this.matches=[e,t]:this.matches.push(e,t)}};function y0(n,e){let t=n.localNames;if(t!==null){for(let r=0;r<t.length;r+=2)if(t[r]===e)return t[r+1]}return null}function v0(n,e){return n.type&11?Ai(n,e):n.type&4?wl(n,e):null}function _0(n,e,t,r){return t===-1?v0(e,n):t===-2?x0(n,e,r):No(n,n[M],t,e)}function x0(n,e,t){if(t===O)return Ai(e,n);if(t===Yn)return wl(e,n);if(t===Qt)return mv(e,n);if(t===U)return new xn(e,n)}function hv(n,e,t,r){let i=e[Wt].queries[r];if(i.matches===null){let o=n.data,a=t.matches,s=[];for(let l=0;a!==null&&l<a.length;l+=2){let c=a[l];if(c<0)s.push(null);else{let d=o[c];s.push(_0(e,d,a[l+1],t.metadata.read))}}i.matches=s}return i.matches}function ef(n,e,t,r){let i=n.queries.getByIndex(t),o=i.matches;if(o!==null){let a=hv(n,e,i,t);for(let s=0;s<o.length;s+=2){let l=o[s];if(l>0)r.push(a[s/2]);else{let c=o[s+1],d=e[-l];for(let u=Me;u<d.length;u++){let p=d[u];p[hn]===p[Se]&&ef(p[M],p,c,r)}if(d[Tr]!==null){let u=d[Tr];for(let p=0;p<u.length;p++){let f=u[p];ef(f[M],f,c,r)}}}}}return r}function $f(n,e){return n[Wt].queries[e].queryList}function gv(n,e,t){let r=new jr((t&4)===4);return Sg(n,e,r,r.destroy),(e[Wt]??=new Xu).queries.push(new Zu(r))-1}function bv(n,e,t){let r=xe();return r.firstCreatePass&&(vv(r,new cl(n,e,t),-1),(e&2)===2&&(r.staticViewQueries=!0)),gv(r,R(),e)}function yv(n,e,t,r){let i=xe();if(i.firstCreatePass){let o=Ve();vv(i,new cl(e,t,r),o.index),w0(i,n),(t&2)===2&&(i.staticContentQueries=!0)}return gv(i,R(),t)}function C0(n){return n.split(",").map(e=>e.trim())}function vv(n,e,t){n.queries===null&&(n.queries=new Qu),n.queries.track(new Ju(e,t))}function w0(n,e){let t=n.contentQueries||(n.contentQueries=[]),r=t.length?t[t.length-1]:-1;e!==r&&t.push(n.queries.length-1,e)}function Gf(n,e){return n.queries.getByIndex(e)}function _v(n,e){let t=n[M],r=Gf(t,e);return r.crossesNgTemplate?ef(t,n,e,[]):hv(t,n,r,e)}function xv(n,e,t){let r,i=ro(()=>{r._dirtyCounter();let o=D0(r,n);if(e&&o===void 0)throw new _(-951,!1);return o});return r=i[pe],r._dirtyCounter=L(0),r._flatValue=void 0,i}function Wf(n){return xv(!0,!1,n)}function qf(n){return xv(!0,!0,n)}function Cv(n,e){let t=n[pe];t._lView=R(),t._queryIndex=e,t._queryList=$f(t._lView,e),t._queryList.onDirty(()=>t._dirtyCounter.update(r=>r+1))}function D0(n,e){let t=n._lView,r=n._queryIndex;if(t===void 0||r===void 0||t[A]&4)return e?void 0:ut;let i=$f(t,r),o=_v(t,r);return i.reset(o,ny),e?i.first:i._changesDetected||n._flatValue===void 0?n._flatValue=i.toArray():n._flatValue}function $r(n){return!!n&&typeof n.then=="function"}function Yf(n){return!!n&&typeof n.subscribe=="function"}var Hr=class{};var Oo=class extends Hr{injector;instance=null;constructor(e){super();let t=new Er([...e.providers,{provide:Hr,useValue:this}],e.parent||hi(),e.debugName,new Set(["environment"]));this.injector=t,e.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function wv(n,e,t=null){return new Oo({providers:n,parent:e,debugName:t,runEnvironmentInitializers:!0}).injector}var E0=(()=>{class n{_injector;cachedInjectors=new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let r=$d(!1,t.type),i=r.length>0?wv([r],this._injector,""):null;this.cachedInjectors.set(t,i)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=G({token:n,providedIn:"environment",factory:()=>new n(F(Oe))})}return n})();function te(n){return pl(()=>{let e=Dv(n),t=q(C({},e),{decls:n.decls,vars:n.vars,template:n.template,consts:n.consts||null,ngContentSelectors:n.ngContentSelectors,onPush:n.changeDetection!==pf.Eager,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&n.dependencies||null,getStandaloneInjector:e.standalone?i=>i.get(E0).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,data:n.data||{},encapsulation:n.encapsulation||Ft.Emulated,styles:n.styles||ut,_:null,schemas:n.schemas||null,tView:null,id:""});e.standalone&&En("NgStandalone"),Ev(t);let r=n.dependencies;return t.directiveDefs=Ab(r,S0),t.pipeDefs=Ab(r,ig),t.id=M0(t),t})}function S0(n){return Bn(n)||xs(n)}function I0(n,e){if(n==null)return zn;let t={};for(let r in n)if(Object.hasOwn(n,r)){let i=n[r],o,a,s,l;Array.isArray(i)?(s=i[0],o=i[1],a=i[2]??o,l=i[3]||null):(o=i,a=i,s=jo.None,l=null),t[o]=[r,s,l],e[o]=a}return t}function k0(n){if(n==null)return zn;let e={};for(let t in n)Object.hasOwn(n,t)&&(e[n[t]]=t);return e}function W(n){return pl(()=>{let e=Dv(n);return Ev(e),e})}function Dv(n){let e={};return{type:n.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:n.hostBindings||null,hostVars:n.hostVars||0,hostAttrs:n.hostAttrs||null,contentQueries:n.contentQueries||null,declaredInputs:e,inputConfig:n.inputs||zn,exportAs:n.exportAs||null,standalone:n.standalone??!0,selectors:n.selectors||ut,viewQuery:n.viewQuery||null,features:n.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:I0(n.inputs,e),outputs:k0(n.outputs),debugInfo:null}}function Ev(n){n.features?.forEach(e=>e(n))}function Ab(n,e){return n?()=>{let t=typeof n=="function"?n():n,r=[];for(let i of t){let o=e(i);o!==null&&r.push(o)}return r}:null}function M0(n){let e=0,t=typeof n.consts=="function"?"":n.consts,r=[n.selectors,n.ngContentSelectors,n.hostVars,n.hostAttrs,t,n.vars,n.decls,n.encapsulation,n.standalone,n.exportAs,JSON.stringify(n.inputs),JSON.stringify(n.outputs),Object.getOwnPropertyNames(n.type.prototype),!!n.contentQueries,!!n.viewQuery];for(let o of r.join("|"))e=Math.imul(31,e)+o.charCodeAt(0)<<0;return e+=2147483648,"c"+e}var Sv=new g("");var Kf=(()=>{class n{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,r)=>{this.resolve=t,this.reject=r});appInits=m(Sv,{optional:!0})??[];injector=m(U);destroyRef=m(Ne);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let i of this.appInits){if(this.destroyRef.destroyed)break;let o=Nt(this.injector,i);if($r(o))t.push(o);else if(Yf(o)){let a=new Promise((s,l)=>{let c=!1,d,u=()=>{c=!0,d?.(),d=void 0},p=o.subscribe({complete:()=>{u(),s()},error:f=>{u(),l(f)}});c||(this.destroyRef.destroyed?(p?.unsubscribe?.(),u(),s()):d=this.destroyRef.onDestroy(()=>{p?.unsubscribe?.(),u(),s()}))});t.push(a)}}let r=()=>{this.done=!0,this.resolve()};if(this.destroyRef.destroyed)t.length>0&&Promise.all(t).catch(()=>{}),this.resolve();else if(t.length===0)r();else{let i=this.destroyRef.onDestroy(()=>{this.resolve()});Promise.all(t).then(()=>{i(),this.destroyRef.destroyed||r()}).catch(o=>{i(),this.destroyRef.destroyed||this.reject(o)})}this.initialized=!0}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();function El(n){return e=>{e.controlDef={create:(t,r)=>{t?.\u0275ngControlCreate(r)},update:(t,r)=>{t?.\u0275ngControlUpdate?.(r)},passThroughInput:n}}}function N0(n){return Object.getPrototypeOf(n.prototype).constructor}function _t(n){let e=N0(n.type),t=!0,r=[n];for(;e&&e!==Function.prototype&&e!==Object.prototype;){let i,o=Object.hasOwn(e,ho)?e[ho]:void 0,a=Object.hasOwn(e,go)?e[go]:void 0;if(yn(n))i=o??a;else{if(o&&n.selectors&&n.selectors.length>0)throw new _(903,!1);i=o??a}if(i){if(t){r.push(i);let l=n;l.inputs=Du(n.inputs),l.declaredInputs=Du(n.declaredInputs),l.outputs=Du(n.outputs);let c=i.hostBindings;c&&F0(n,c);let d=i.viewQuery,u=i.contentQueries;d&&R0(n,d),u&&O0(n,u),T0(n,i),rg(n.outputs,i.outputs);let p=i.data?.animation;if(p){let f=n.data??={};f.animation=(f.animation||[]).concat(p)}}let s=i.features;if(s)for(let l=0;l<s.length;l++){let c=s[l];c&&c.ngInherit&&c(n),c===_t&&(t=!1)}}e=Object.getPrototypeOf(e)}A0(r)}function T0(n,e){for(let t in e.inputs){if(!Object.hasOwn(e.inputs,t)||Object.hasOwn(n.inputs,t))continue;let r=e.inputs[t];r!==void 0&&(n.inputs[t]=r,n.declaredInputs[t]=e.declaredInputs[t])}}function A0(n){let e=0,t=null;for(let r=n.length-1;r>=0;r--){let i=n[r];i.hostVars=e+=i.hostVars,i.hostAttrs=Ii(i.hostAttrs,t=Ii(t,i.hostAttrs))}}function Du(n){return n===zn?{}:n===ut?[]:n}function R0(n,e){let t=n.viewQuery;t?n.viewQuery=(r,i)=>{e(r,i),t(r,i)}:n.viewQuery=e}function O0(n,e){let t=n.contentQueries;t?n.contentQueries=(r,i,o)=>{e(r,i,o),t(r,i,o)}:n.contentQueries=e}function F0(n,e){let t=n.hostBindings;t?n.hostBindings=(r,i)=>{e(r,i),t(r,i)}:n.hostBindings=e}function Iv(n,e,t,r,i,o,a,s){if(t.firstCreatePass){n.mergedAttrs=Ii(n.mergedAttrs,n.attrs);let d=n.tView=Tf(2,n,i,o,a,t.directiveRegistry,t.pipeRegistry,null,t.schemas,t.consts,null);t.queries!==null&&(t.queries.template(t,n),d.queries=t.queries.embeddedTView(n))}s&&(n.flags|=s),xi(n,!1);let l=L0(t,e,n,r);Hs()&&Mf(t,e,l,n),ki(l,e);let c=Jy(l,e,l,n);e[r+ke]=c,Rf(e,c),g0(c,n,e)}function P0(n,e,t,r,i,o,a,s,l,c,d){let u=t+ke,p;return e.firstCreatePass?(p=Oi(e,u,4,a||null,s||null),Rs()&&cv(e,n,p,gt(e.consts,c),Ff),$b(e,p)):p=e.data[u],Iv(p,n,e,t,r,i,o,l),vi(p)&&Of(e,n,p),c!=null&&Bo(n,p,d),p}function Fo(n,e,t,r,i,o,a,s,l,c,d){let u=t+ke,p;if(e.firstCreatePass){if(p=Oi(e,u,4,a||null,s||null),c!=null){let f=gt(e.consts,c);p.localNames=[];for(let h=0;h<f.length;h+=2)p.localNames.push(f[h],-1)}}else p=e.data[u];return Iv(p,n,e,t,r,i,o,l),c!=null&&Bo(n,p,d),p}function xt(n,e,t,r,i,o,a,s){let l=R(),c=xe(),d=gt(c.consts,o);return P0(l,c,n,e,t,r,i,d,void 0,a,s),xt}var L0=V0;function V0(n,e,t,r){return wo(!0),e[me].createComment("")}var Zf=new g("");var Xf=new g("");function kv(){Wc(n=>{let e="";throw new _(-600,e)})}var j0=10;var Lt=(()=>{class n{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=m(vn);afterRenderManager=m(_l);zonelessEnabled=m(Eo);rootEffectScheduler=m($s);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new I;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=m(Fr);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(_e(t=>!t))}constructor(){m(Xt,{optional:!0})}whenStable(){let t;return new Promise(r=>{t=this.isStable.subscribe({next:i=>{i&&r()}})}).finally(()=>{t.unsubscribe()})}_injector=m(Oe);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,r){return this.bootstrapImpl(t,r)}bootstrapImpl(t,r,i=U.NULL){return this._injector.get(N).run(()=>{if(ce(re.BootstrapComponentStart),!this._injector.get(Kf).done){let T="";throw new _(405,T)}let s=Bn(t),l=this._injector.get(Hr),c=new Ni(s,l);this.componentTypes.push(t);let{hostElement:d,directives:u,bindings:p}=B0(r),f=d||c.selector,h=c.create(i,[],f,l.injector,u,p),y=h.location.nativeElement,w=h.injector.get(Zf,null);return w?.registerApplication(y),h.onDestroy(()=>{this.detachView(h.hostView),Mo(this.components,h),w?.unregisterApplication(y)}),this._loadComponent(h),ce(re.BootstrapComponentEnd,h),h})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){ce(re.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(vl.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw ce(re.ChangeDetectionEnd),new _(101,!1);let t=S(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,S(t),this.afterTick.next(),ce(re.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Re,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<j0;){ce(re.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{ce(re.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let t=!1;if(this.dirtyFlags&7){let r=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:i}of this.allViews){if(!r&&!xo(i))continue;let o=r&&!this.zonelessEnabled?0:1;Yy(i,o),t=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}t||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>xo(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let r=t;this._views.push(r),r.attachToAppRef(this)}detachView(t){let r=t;Mo(this._views,r),r.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView);try{this.tick()}catch(i){this.internalErrorHandler(i)}this.components.push(t),this._injector.get(Xf,[]).forEach(i=>i(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[],this.tracingSnapshot?.dispose(),this.tracingSnapshot=null}}onDestroy(t){return this._destroyListeners.push(t),()=>Mo(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new _(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();function B0(n){return n===void 0||typeof n=="string"||n instanceof Element?{hostElement:n}:n}function Mo(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function we(n,e,t,r){let i=R(),o=Or();if(yt(i,o,e)){let a=xe(),s=Ci();iS(s,i,n,e,t,r)}return we}var tf=class{destroy(e){}updateValue(e,t){}swap(e,t){let r=Math.min(e,t),i=Math.max(e,t),o=this.detach(i);if(i-r>1){let a=this.detach(r);this.attach(r,o),this.attach(i,a)}else this.attach(r,o)}move(e,t){this.attach(t,this.detach(e))}};function Eu(n,e,t,r,i){return n===t&&Object.is(e,r)?1:Object.is(i(n,e),i(t,r))?-1:0}function H0(n,e,t,r){let i,o,a=0,s=n.length-1,l=void 0;if(Array.isArray(e)){S(r);let c=e.length-1;for(S(null);a<=s&&a<=c;){let d=n.at(a),u=e[a],p=Eu(a,d,a,u,t);if(p!==0){p<0&&n.updateValue(a,u),a++;continue}let f=n.at(s),h=e[c],y=Eu(s,f,c,h,t);if(y!==0){y<0&&n.updateValue(s,h),s--,c--;continue}let w=t(a,d),T=t(s,f),B=t(a,u);if(Object.is(B,T)){let tt=t(c,h);Object.is(tt,w)?(n.swap(a,s),n.updateValue(s,h),c--,s--):n.move(s,a),n.updateValue(a,u),a++;continue}if(i??=new dl,o??=Ob(n,a,s,t),nf(n,i,a,B))n.updateValue(a,u),a++,s++;else if(o.has(B))i.set(w,n.detach(a)),s--;else{let tt=n.create(a,e[a]);n.attach(a,tt),a++,s++}}for(;a<=c;)Rb(n,i,t,a,e[a]),a++}else if(e!=null){S(r);let c=e[Symbol.iterator],d=typeof c=="function"?c.call(e):null;if(S(null),d===null)throw new _(-957,!1);let u=d.next();for(;!u.done&&a<=s;){let p=n.at(a),f=u.value,h=Eu(a,p,a,f,t);if(h!==0)h<0&&n.updateValue(a,f),a++,u=d.next();else{i??=new dl,o??=Ob(n,a,s,t);let y=t(a,f);if(nf(n,i,a,y))n.updateValue(a,f),a++,s++,u=d.next();else if(!o.has(y))n.attach(a,n.create(a,f)),a++,s++,u=d.next();else{let w=t(a,p);i.set(w,n.detach(a)),s--}}}for(;!u.done;)Rb(n,i,t,n.length,u.value),u=d.next()}for(;a<=s;)n.destroy(n.detach(s--));i?.forEach(c=>{n.destroy(c)})}function nf(n,e,t,r){return e!==void 0&&e.has(r)?(n.attach(t,e.get(r)),e.delete(r),!0):!1}function Rb(n,e,t,r,i){if(nf(n,e,r,t(r,i)))n.updateValue(r,i);else{let o=n.create(r,i);n.attach(r,o)}}function Ob(n,e,t,r){let i=new Set;for(let o=e;o<=t;o++)i.add(r(o,n.at(o)));return i}var dl=class{kvMap=new Map;_vMap=void 0;has(e){return this.kvMap.has(e)}delete(e){if(!this.has(e))return!1;let t=this.kvMap.get(e);return this._vMap!==void 0&&this._vMap.has(t)?(this.kvMap.set(e,this._vMap.get(t)),this._vMap.delete(t)):this.kvMap.delete(e),!0}get(e){return this.kvMap.get(e)}set(e,t){if(this.kvMap.has(e)){let r=this.kvMap.get(e);this._vMap===void 0&&(this._vMap=new Map);let i=this._vMap;for(;i.has(r);)r=i.get(r);i.set(r,t)}else this.kvMap.set(e,t)}forEach(e){for(let[t,r]of this.kvMap)if(e(r,t),this._vMap!==void 0){let i=this._vMap;for(;i.has(r);)r=i.get(r),e(r,t)}}};function ye(n,e,t,r,i,o,a,s){En("NgControlFlow");let l=R(),c=xe(),d=gt(c.consts,o);return Fo(l,c,n,e,t,r,i,d,256,a,s),Qf}function Qf(n,e,t,r,i,o,a,s){return En("NgControlFlow"),z0(n,e,t,r,i,o,a,s),Qf}function z0(n,e,t,r,i,o,a,s){let l=R(),c=xe(),d=gt(c.consts,o);Fo(l,c,n,e,t,r,i,d,512,a,s)}function ve(n,e){En("NgControlFlow");let t=R(),r=Or(),i=t[r]!==vt?t[r]:-1,o=i!==-1?ul(t,ke+i):void 0,a=0;if(yt(t,r,n)){let s=S(null);try{if(o!==void 0&&tv(o,a),n!==-1){let l=ke+n,c=ul(t,l),d=sf(t[M],l),u=rv(c,d,t),p=Ho(t,d,e,{dehydratedView:u});zo(c,p,a,Mi(d,u))}}finally{S(s)}}else if(o!==void 0){let s=ev(o,a);s!==void 0&&(s[Ie]=e)}}var rf=class{lContainer;$implicit;$index;constructor(e,t,r){this.lContainer=e,this.$implicit=t,this.$index=r}get $count(){return this.lContainer.length-Me}};function Sl(n,e){return e}var of=class{hasEmptyBlock;trackByFn;liveCollection;constructor(e,t,r){this.hasEmptyBlock=e,this.trackByFn=t,this.liveCollection=r}};function Uo(n,e,t,r,i,o,a,s,l,c,d,u,p){En("NgControlFlow");let f=R(),h=xe(),y=l!==void 0,w=R(),T=s?a.bind(w[$e][Ie]):a,B=new of(y,T);w[ke+n]=B,Fo(f,h,n+1,e,t,r,i,gt(h.consts,o),256),y&&Fo(f,h,n+2,l,c,d,u,gt(h.consts,p),512)}var af=class extends tf{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(e,t,r){super(),this.lContainer=e,this.hostLView=t,this.templateTNode=r}get length(){return this.lContainer.length-Me}at(e){return this.getLView(e)[Ie].$implicit}attach(e,t){let r=t[Un];this.needsIndexUpdate||=e!==this.length,zo(this.lContainer,t,e,Mi(this.templateTNode,r)),U0(this.lContainer,e)}detach(e){return this.needsIndexUpdate||=e!==this.length-1,$0(this.lContainer,e),G0(this.lContainer,e)}create(e,t){let r=rl(this.lContainer,this.templateTNode.tView.ssrId);return Ho(this.hostLView,this.templateTNode,new rf(this.lContainer,t,e),{dehydratedView:r})}destroy(e){xl(e[M],e)}updateValue(e,t){this.getLView(e)[Ie].$implicit=t}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let e=0;e<this.length;e++)this.getLView(e)[Ie].$index=e}getLView(e){return W0(this.lContainer,e)}};function $o(n){let e=S(null),t=qt();try{let r=R(),i=r[M],o=r[t],a=t+1,s=ul(r,a);if(o.liveCollection===void 0){let c=sf(i,a);o.liveCollection=new af(s,r,c)}else o.liveCollection.reset();let l=o.liveCollection;if(H0(l,n,o.trackByFn,e),l.updateIndexes(),o.hasEmptyBlock){let c=Or(),d=l.length===0;if(yt(r,c,d)){let u=t+2,p=ul(r,u);if(d){let f=sf(i,u),h=rv(p,f,r),y=Ho(r,f,void 0,{dehydratedView:h});zo(p,y,0,Mi(f,h))}else i.firstUpdatePass&&kS(p),tv(p,0)}}}finally{S(e)}}function ul(n,e){return n[e]}function U0(n,e){if(n.length<=Me)return;let t=Me+e,r=n[t];r&&FE(r)}function $0(n,e){if(n.length<=Me)return;let t=Me+e,r=n[t];r&&OE(r)}function G0(n,e){return Ro(n,e)}function W0(n,e){return ev(n,e)}function sf(n,e){return Ms(n,e)}function Q(n,e,t){let r=R(),i=Or();if(yt(r,i,e)){let o=xe(),a=Ci();tS(a,r,n,e,r[me],t)}return Q}function lf(n,e,t,r,i){Vf(e,n,t,i?"class":"style",r)}function v(n,e,t,r){let i=R(),o=i[M],a=n+ke,s=o.firstCreatePass?Hf(a,i,2,e,Ff,Rs(),t,r):o.data[a];if(bn(s)){let l=i[At].tracingService;if(l&&l.componentCreate){let c=o.data[s.directiveStart+s.componentOffset];return l.componentCreate(av(c),()=>(Fb(n,e,i,s,r),v),c.type)}}return Fb(n,e,i,s,r),v}function Fb(n,e,t,r,i){if(Pf(r,t,n,e,Mv),vi(r)){let o=t[M];Of(o,t,r),bf(o,r,t)}i!=null&&Bo(t,r)}function x(){let n=xe(),e=Ve(),t=Lf(e);return n.firstCreatePass&&zf(n,t),iu(t)&&ou(),nu(),t.classesWithoutHost!=null&&bD(t)&&lf(n,t,R(),t.classesWithoutHost,!0),t.stylesWithoutHost!=null&&yD(t)&&lf(n,t,R(),t.stylesWithoutHost,!1),x}function ge(n,e,t,r){return v(n,e,t,r),x(),ge}function it(n,e,t,r){let i=R(),o=i[M],a=n+ke,s=o.firstCreatePass?JS(a,o,2,e,t,r):o.data[a];return Pf(s,i,n,e,Mv),r!=null&&Bo(i,s),it}function ot(){let n=Ve(),e=Lf(n);return iu(e)&&ou(),nu(),ot}function Sn(n,e,t,r){return it(n,e,t,r),ot(),Sn}var Mv=(n,e,t,r,i)=>(wo(!0),Cy(e[me],r,pu()));function Jf(n,e,t){let r=R(),i=r[M],o=n+ke,a=i.firstCreatePass?Hf(o,r,8,"ng-container",Ff,Rs(),e,t):i.data[o];if(Pf(a,r,n,"ng-container",q0),vi(a)){let s=r[M];Of(s,r,a),bf(s,a,r)}return t!=null&&Bo(r,a),Jf}function em(){let n=xe(),e=Ve(),t=Lf(e);return n.firstCreatePass&&zf(n,t),em}function Il(n,e,t){return Jf(n,e,t),em(),Il}var q0=(n,e,t,r,i)=>(wo(!0),dE(e[me],""));function tm(){return R()}function Vt(n,e,t){let r=R(),i=Or();if(yt(r,i,e)){let o=xe(),a=Ci();jy(a,r,n,e,r[me],t)}return Vt}function De(n,e,t){let r=R(),i=xe(),o=Ve();return Y0(i,r,r[me],o,n,e,t),De}function Y0(n,e,t,r,i,o,a){let s=!0,l=null;if((r.type&3||a)&&(l??=ko(r,e,o),FS(r,n,e,a,t,i,o,l)&&(s=!1)),s){let c=r.outputs?.[i],d=r.hostDirectiveOutputs?.[i];if(d&&d.length)for(let u=0;u<d.length;u+=2){let p=d[u],f=d[u+1];l??=ko(r,e,o),ol(r,e,p,f,i,l)}if(c&&c.length)for(let u of c)l??=ko(r,e,o),ol(r,e,u,i,i,l)}}function Te(n=1){return jg(n)}function K0(n,e){let t=null,r=wE(n);for(let i=0;i<e.length;i++){let o=e[i];if(o==="*"){t=i;continue}if(r===null?Iy(n,o,!0):SE(r,o))return i}return t}function He(n){let e=R()[$e][Le];if(!e.projection){let t=n?n.length:1,r=e.projection=dg(t,null),i=r.slice(),o=e.child;for(;o!==null;){if(o.type!==128){let a=n?K0(o,n):0;a!==null&&(i[a]?i[a].projectionNext=o:r[a]=o,i[a]=o)}o=o.next}}}function ae(n,e=0,t,r,i,o){let a=R(),s=xe(),l=r?n+1:null;l!==null&&Fo(a,s,l,r,i,o,null,t);let c=Oi(s,ke+n,16,null,t||null);c.projection===null&&(c.projection=e),lu();let u=!a[Un]||ru();a[$e][Le].projection[c.projection]===null&&l!==null?Z0(a,s,l):u&&!hl(c)&&GE(s,a,c)}function Z0(n,e,t){let r=ke+t,i=e.data[r],o=n[r],a=rl(o,i.tView.ssrId),s=Ho(n,i,void 0,{dehydratedView:a});zo(o,s,0,Mi(i,a))}function Qn(n,e,t,r){return yv(n,e,t,r),Qn}function Ct(n,e,t){return bv(n,e,t),Ct}function de(n){let e=R(),t=xe(),r=Ls();Co(r+1);let i=Gf(t,r);if(n.dirty&&Cg(e)===((i.metadata.flags&2)===2)){if(i.matches===null)n.reset([]);else{let o=_v(e,r);n.reset(o,ny),n.notifyOnChanges()}return!0}return!1}function ue(){return $f(R(),Ls())}function kl(n,e,t,r,i){return Cv(e,yv(n,t,r,i)),kl}function Ml(n,e,t,r){return Cv(n,bv(e,t,r)),Ml}function Nl(n=1){Co(Ls()+n)}function wt(n){let e=Ng();return xg(e,ke+n)}function Ys(n,e){return n<<17|e<<2}function zr(n){return n>>17&32767}function X0(n){return(n&2)==2}function Q0(n,e){return n&131071|e<<17}function cf(n){return n|2}function Ti(n){return(n&131068)>>2}function Su(n,e){return n&-131069|e<<2}function J0(n){return(n&1)===1}function df(n){return n|1}function eI(n,e,t,r,i,o){let a=o?e.classBindings:e.styleBindings,s=zr(a),l=Ti(a);n[r]=t;let c=!1,d;if(Array.isArray(t)){let u=t;d=u[1],(d===null||pi(u,d)>0)&&(c=!0)}else d=t;if(i)if(l!==0){let p=zr(n[s+1]);n[r+1]=Ys(p,s),p!==0&&(n[p+1]=Su(n[p+1],r)),n[s+1]=Q0(n[s+1],r)}else n[r+1]=Ys(s,0),s!==0&&(n[s+1]=Su(n[s+1],r)),s=r;else n[r+1]=Ys(l,0),s===0?s=r:n[l+1]=Su(n[l+1],r),l=r;c&&(n[r+1]=cf(n[r+1])),Pb(n,d,r,!0),Pb(n,d,r,!1),tI(e,d,n,r,o),a=Ys(s,l),o?e.classBindings=a:e.styleBindings=a}function tI(n,e,t,r,i){let o=i?n.residualClasses:n.residualStyles;o!=null&&typeof e=="string"&&pi(o,e)>=0&&(t[r+1]=df(t[r+1]))}function Pb(n,e,t,r){let i=n[t+1],o=e===null,a=r?zr(i):Ti(i),s=!1;for(;a!==0&&(s===!1||o);){let l=n[a],c=n[a+1];nI(l,e)&&(s=!0,n[a+1]=r?df(c):cf(c)),a=r?zr(c):Ti(c)}s&&(n[t+1]=r?cf(i):df(i))}function nI(n,e){return n===null||e==null||(Array.isArray(n)?n[1]:n)===e?!0:Array.isArray(n)&&typeof e=="string"?pi(n,e)>=0:!1}var Ot={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function rI(n){return n.substring(Ot.key,Ot.keyEnd)}function iI(n){return oI(n),Nv(n,Tv(n,0,Ot.textEnd))}function Nv(n,e){let t=Ot.textEnd;return t===e?-1:(e=Ot.keyEnd=aI(n,Ot.key=e,t),Tv(n,e,t))}function oI(n){Ot.key=0,Ot.keyEnd=0,Ot.value=0,Ot.valueEnd=0,Ot.textEnd=n.length}function Tv(n,e,t){for(;e<t&&n.charCodeAt(e)<=32;)e++;return e}function aI(n,e,t){for(;e<t&&n.charCodeAt(e)>32;)e++;return e}function se(n,e){return lI(n,e,null,!0),se}function In(n){cI(hI,sI,n,!0)}function sI(n,e){for(let t=iI(e);t>=0;t=Nv(e,t))Es(n,rI(e),!0)}function lI(n,e,t,r){let i=R(),o=xe(),a=uu(2);if(o.firstUpdatePass&&Rv(o,n,a,r),e!==vt&&yt(i,a,e)){let s=o.data[qt()];Ov(o,s,i,i[me],n,i[a+1]=bI(e,t),r,a)}}function cI(n,e,t,r){let i=xe(),o=uu(2);i.firstUpdatePass&&Rv(i,null,o,r);let a=R();if(t!==vt&&yt(a,o,t)){let s=i.data[qt()];if(Fv(s,r)&&!Av(i,o)){let l=r?s.classesWithoutHost:s.stylesWithoutHost;l!==null&&(t=ys(l,t||"")),lf(i,s,a,t,r)}else gI(i,s,a,a[me],a[o+1],a[o+1]=pI(n,e,t),r,o)}}function Av(n,e){return e>=n.expandoStartIndex}function Rv(n,e,t,r){let i=n.data;if(i[t+1]===null){let o=i[qt()],a=Av(n,t);Fv(o,r)&&e===null&&!a&&(e=!1),e=dI(i,o,e,r),eI(i,o,e,t,a,r)}}function dI(n,e,t,r){let i=Fg(n),o=r?e.residualClasses:e.residualStyles;if(i===null)(r?e.classBindings:e.styleBindings)===0&&(t=Iu(null,n,e,t,r),t=Po(t,e.attrs,r),o=null);else{let a=e.directiveStylingLast;if(a===-1||n[a]!==i)if(t=Iu(i,n,e,t,r),o===null){let l=uI(n,e,r);l!==void 0&&Array.isArray(l)&&(l=Iu(null,n,e,l[1],r),l=Po(l,e.attrs,r),fI(n,e,r,l))}else o=mI(n,e,r)}return o!==void 0&&(r?e.residualClasses=o:e.residualStyles=o),t}function uI(n,e,t){let r=t?e.classBindings:e.styleBindings;if(Ti(r)!==0)return n[zr(r)]}function fI(n,e,t,r){let i=t?e.classBindings:e.styleBindings;n[zr(i)]=r}function mI(n,e,t){let r,i=e.directiveEnd;for(let o=1+e.directiveStylingLast;o<i;o++){let a=n[o].hostAttrs;r=Po(r,a,t)}return Po(r,e.attrs,t)}function Iu(n,e,t,r,i){let o=null,a=t.directiveEnd,s=t.directiveStylingLast;for(s===-1?s=t.directiveStart:s++;s<a&&(o=e[s],r=Po(r,o.hostAttrs,i),o!==n);)s++;return n!==null&&(t.directiveStylingLast=s),r}function Po(n,e,t){let r=t?1:2,i=-1;if(e!==null)for(let o=0;o<e.length;o++){let a=e[o];typeof a=="number"?i=a:i===r&&(Array.isArray(n)||(n=n===void 0?[]:["",n]),Es(n,a,t?!0:e[++o]))}return n===void 0?null:n}function pI(n,e,t){if(t==null||t==="")return ut;let r=[],i=bt(t);if(Array.isArray(i))for(let o=0;o<i.length;o++)n(r,i[o],!0);else if(i instanceof Set)for(let o of i)n(r,o,!0);else if(typeof i=="object")for(let o in i)Object.hasOwn(i,o)&&n(r,o,i[o]);else typeof i=="string"&&e(r,i);return r}function hI(n,e,t){let r=String(e);r!==""&&!r.includes(" ")&&Es(n,r,t)}function gI(n,e,t,r,i,o,a,s){i===vt&&(i=ut);let l=0,c=0,d=0<i.length?i[0]:null,u=0<o.length?o[0]:null;for(;d!==null||u!==null;){let p=l<i.length?i[l+1]:void 0,f=c<o.length?o[c+1]:void 0,h=null,y;d===u?(l+=2,c+=2,p!==f&&(h=u,y=f)):u===null||d!==null&&d<u?(l+=2,h=d):(c+=2,h=u,y=f),h!==null&&Ov(n,e,t,r,h,y,a,s),d=l<i.length?i[l]:null,u=c<o.length?o[c]:null}}function Ov(n,e,t,r,i,o,a,s){if(!(e.type&3))return;let l=n.data,c=l[s+1],d=J0(c)?Lb(l,e,t,i,Ti(c),a):void 0;if(!fl(d)){fl(o)||X0(c)&&(o=Lb(l,null,t,i,s,a));let u=Xd(qt(),t);qE(r,a,u,i,o)}}function Lb(n,e,t,r,i,o){let a=e===null,s;for(;i>0;){let l=n[i],c=Array.isArray(l),d=c?l[1]:l,u=d===null,p=t[i+1];p===vt&&(p=u?ut:void 0);let f=u?Ss(p,r):d===r?p:void 0;if(c&&!fl(f)&&(f=Ss(l,r)),fl(f)&&(s=f,a))return s;let h=n[i+1];i=a?zr(h):Ti(h)}if(e!==null){let l=o?e.residualClasses:e.residualStyles;l!=null&&(s=Ss(l,r))}return s}function fl(n){return n!==void 0}function bI(n,e){return n==null||n===""||(typeof e=="string"?n=bt(n)+e:typeof n=="object"&&(n=bs(bt(n)))),n}function Fv(n,e){return(n.flags&(e?8:16))!==0}function j(n,e=""){let t=R(),r=xe(),i=n+ke,o=r.firstCreatePass?Oi(r,i,1,e,null):r.data[i],a=yI(r,t,o,e);t[i]=a,Hs()&&Mf(r,t,a,o),xi(o,!1)}var yI=(n,e,t,r)=>(wo(!0),lE(e[me],r));function Pv(n,e,t,r=""){return yt(n,Or(),t)?e+Cs(t)+r:vt}function jt(n){return Go("",n),jt}function Go(n,e,t){let r=R(),i=Pv(r,n,e,t);return i!==vt&&vI(r,qt(),i),Go}function vI(n,e,t){let r=Xd(e,n);cE(n[me],r,t)}function nm(n,e,t=""){return Pv(R(),n,e,t)}function Vb(n,e,t){let r=xe();r.firstCreatePass&&Lv(e,r.data,r.blueprint,yn(n),t)}function Lv(n,e,t,r,i){if(n=Ue(n),Array.isArray(n))for(let o=0;o<n.length;o++)Lv(n[o],e,t,r,i);else{let o=xe(),a=R(),s=Ve(),l=Dr(n)?n:Ue(n.provide),c=Wd(n),d=s.providerIndexes&1048575,u=s.directiveStart,p=s.providerIndexes>>20;if(Dr(n)||!n.multi){let f=new Vr(c,i,Be,null),h=Mu(l,e,i?d:d+p,u);h===-1?(Au(nl(s,a),o,l),ku(o,n,e.length),e.push(l),s.directiveStart++,s.directiveEnd++,i&&(s.providerIndexes+=1048576),t.push(f),a.push(f)):(t[h]=f,a[h]=f)}else{let f=Mu(l,e,d+p,u),h=Mu(l,e,d,d+p),y=f>=0&&t[f],w=h>=0&&t[h];if(i&&!w||!i&&!y){Au(nl(s,a),o,l);let T=CI(i?xI:_I,t.length,i,r,c,n);!i&&w&&(t[h].providerFactory=T),ku(o,n,e.length,0),e.push(l),s.directiveStart++,s.directiveEnd++,i&&(s.providerIndexes+=1048576),t.push(T),a.push(T)}else{let T=Vv(t[i?h:f],c,!i&&r);ku(o,n,f>-1?f:h,T)}!i&&r&&w&&t[h].componentProviders++}}}function ku(n,e,t,r){let i=Dr(e),o=gg(e);if(i||o){let l=(o?Ue(e.useClass):e).prototype.ngOnDestroy;if(l){let c=n.destroyHooks||(n.destroyHooks=[]);if(!i&&e.multi){let d=c.indexOf(t);d===-1?c.push(t,[r,l]):c[d+1].push(r,l)}else c.push(t,l)}}}function Vv(n,e,t){return t&&n.componentProviders++,n.multi.push(e)-1}function Mu(n,e,t,r){for(let i=t;i<r;i++)if(e[i]===n)return i;return-1}function _I(n,e,t,r,i){return uf(this.multi,[])}function xI(n,e,t,r,i){let o=this.multi,a;if(this.providerFactory){let s=this.providerFactory.componentProviders,l=No(r,r[M],this.providerFactory.index,i);a=l.slice(0,s),uf(o,a);for(let c=s;c<l.length;c++)a.push(l[c])}else a=[],uf(o,a);return a}function uf(n,e){for(let t=0;t<n.length;t++){let r=n[t];e.push(r())}return e}function CI(n,e,t,r,i,o){let a=new Vr(n,t,Be,null);return a.multi=[],a.index=e,a.componentProviders=0,Vv(a,i,r&&!t),a}function Ae(n,e){return t=>{t.providersResolver=(r,i)=>Vb(r,i?i(n):n,!1),e&&(t.viewProvidersResolver=(r,i)=>Vb(r,i?i(e):e,!0))}}function rm(n,e,t){return DI(R(),du(),n,e,t)}function im(n,e,t,r,i,o,a){let s=du()+n,l=R(),c=OS(l,s,t,r,i,o);return yt(l,s+4,a)||c?sv(l,s+5,e(t,r,i,o,a)):RS(l,s+5)}function wI(n,e){let t=n[e];return t===vt?void 0:t}function DI(n,e,t,r,i,o){let a=e+t;return yt(n,a,i)?sv(n,a+1,o?r.call(o,i):r(i)):wI(n,a+1)}function Gr(n,e){return wl(n,e)}var jv=(()=>{class n{applicationErrorHandler=m(vn);appRef=m(Lt);taskService=m(Fr);ngZone=m(N);zonelessEnabled=m(Eo);tracing=m(Xt,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new ne;innerNgZone=this.zoneIsDefined?this.ngZone._inner??null:null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(m(yu,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let t=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(t);return}this.switchToMicrotaskScheduler(),this.taskService.remove(t)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let t=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})})}notify(t){if(!this.zonelessEnabled&&t===5)return;switch(t){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.dirtyFlags!==0&&!this.appRef.destroyed&&(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null),!this.shouldScheduleTick())return;let r=this.useMicrotaskScheduler?$g:hu;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.innerNgZone!==null&&this.isInNgZone())}isInNgZone(){let t=Zone.current;for(;t;){if(t===this.innerNgZone)return!0;t=t.parent}return!1}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.appRef.tracingSnapshot?.dispose(),this.appRef.tracingSnapshot=null,this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(r){this.applicationErrorHandler(r)}finally{this.taskService.remove(t),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();function om(){return En("NgZoneless"),$t([...am(),[]])}function am(){return[{provide:Ut,useExisting:jv},{provide:N,useClass:po},{provide:Eo,useValue:!0}]}function E(n,e){return ro(n,e?.equal)}function D(n){return vh(n)}var EI=n=>n;function Jn(n,e){if(typeof n=="function"){let t=Xc(n,EI,e?.equal);return Bv(t,void 0,e?.set)}else{let t=Xc(n.source,n.computation,n.equal);return Bv(t,void 0,n.set)}}function Bv(n,e,t){let r=n[pe],i=n;if(t!==void 0){let o=a=>Qc(r,a);i.set=a=>t(a,o),i.update=a=>t(a(D(n)),o)}else i.set=o=>Qc(r,o),i.update=o=>yh(r,o);return i.asReadonly=zs.bind(n),i}var Hv=!1;function sm(){return Hv}function Tl(n){Hv=n}function Wv(n,e){let t=Object.create(Bb);t.value=n,t.transformFn=e?.transform;function r(){if(ln(t),t.value===ml){let i=null;throw new _(-950,i)}return t.value}return r[pe]=t,r}var Fi=class{attributeName;constructor(e){this.attributeName=e}__NG_ELEMENT_ID__=()=>mf(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function zv(n,e){return Wv(n,e)}function UI(n){return Wv(ml,n)}var en=(zv.required=UI,zv);function Uv(n,e){return Wf(e)}function $I(n,e){return qf(e)}var Wo=(Uv.required=$I,Uv);function $v(n,e){return Wf(e)}function GI(n,e){return qf(e)}var qv=($v.required=GI,$v);var WI=1e4;var qz=WI-1e3;var at=(()=>{class n{static __NG_ELEMENT_ID__=qI}return n})();function qI(n){return YI(Ve(),R(),(n&16)===16)}function YI(n,e,t){if(bn(n)&&!t){let r=ht(n.index,e);return new qn(r,r)}else if(n.type&175){let r=e[$e];return new qn(r,e)}return null}var cm=new g(""),KI=new g("");function Al(n){return!n.moduleRef}function ZI(n){let e=Al(n)?n.r3Injector:n.moduleRef.injector,t=e.get(N);return t.run(()=>{Al(n)?n.r3Injector.resolveInjectorInitializers():n.moduleRef.resolveInjectorInitializers();let r=e.get(vn),i;if(t.runOutsideAngular(()=>{i=t.onError.subscribe({next:r})}),Al(n)){let a=()=>e.destroy(),s=n.platformInjector.get(cm);s.add(a),e.onDestroy(()=>{i.unsubscribe(),s.delete(a)})}else{let a=()=>n.moduleRef.destroy(),s=n.platformInjector.get(cm);s.add(a),n.moduleRef.onDestroy(()=>{Mo(n.allPlatformModules,n.moduleRef),i.unsubscribe(),s.delete(a)})}let o=(a,s)=>{if(!e.destroyed){if(!e.get(KI,!0)){s?.();return}a()}};return QI(r,t,e,()=>{let a=e.get(Fr),s=a.add(),l=e.get(Kf);if(Al(n)){let c=e.get(Lt);return l.runInitializers(),l.donePromise.then(()=>(o(()=>{n.rootComponent!==void 0&&c.bootstrap(n.rootComponent)}),c)).finally(()=>{a.remove(s)})}return l.runInitializers(),l.donePromise.then(()=>(o(()=>XI?.(n.moduleRef,n.allPlatformModules),()=>n.allPlatformModules.push(n.moduleRef)),n.moduleRef)).finally(()=>{a.remove(s)})})})}var XI;function QI(n,e,t,r){try{let i=r();return $r(i)?i.catch(o=>{throw t.destroyed||e.runOutsideAngular(()=>n(o)),o}):i}catch(i){throw t.destroyed||e.runOutsideAngular(()=>n(i)),i}}var Rl=null;function JI(n=[],e){return U.create({name:e,providers:[{provide:yo,useValue:"platform"},{provide:cm,useValue:new Set([()=>Rl=null])},...n]})}function ek(n=[]){if(Rl)return Rl;let e=JI(n);return Rl=e,kv(),tk(e),e}function tk(n){let e=n.get(Us,null);Nt(n,()=>{e?.forEach(t=>t())})}function Yv(n){let{rootComponent:e,appProviders:t,platformProviders:r,platformRef:i}=n;ce(re.BootstrapApplicationStart);try{let o=i?.injector??ek(r),a=[am(),Kg,...t||[]],s=new Oo({providers:a,parent:o,debugName:"",runEnvironmentInitializers:!1});if(i?.destroyed){let l=s.injector.get(Lt);return s.injector.destroy(),Promise.resolve(l)}return ZI({r3Injector:s.injector,platformInjector:o,rootComponent:e})}catch(o){return Promise.reject(o)}finally{ce(re.BootstrapApplicationEnd)}}function K(n){return typeof n=="boolean"?n:n!=null&&n!=="false"}function Wr(n,e=NaN){return!isNaN(parseFloat(n))&&!isNaN(Number(n))?Number(n):e}var lm=Symbol("NOT_SET"),Kv=new Set,nk=q(C({},ri),{kind:"afterRenderEffectPhase",consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,value:lm,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=!0}this.sequence.scheduler.notify(7)},phaseFn(n){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=!1,this.value!==lm&&!ur(this))return this.signal;try{for(let i of this.cleanup??Kv)i()}finally{this.cleanup?.clear()}let e=[];n!==void 0&&e.push(n),e.push(this.registerCleanupFn);let t=Ht(this),r;try{r=this.userFn.apply(null,e)}finally{cn(this,t)}return(this.value===lm||!this.equal(this.value,r))&&(this.value=r,this.version++),this.signal}}),dm=class extends To{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(e,t,r,i,o,a=null,s){super(e,[void 0,void 0,void 0,void 0],r,!1,o.get(Ne),a),this.scheduler=i;for(let l of Sf){let c=t[l];if(c===void 0)continue;let d=Object.create(nk);d.sequence=this,d.phase=l,d.userFn=c,d.dirty=!0,d.signal=()=>(ln(d),d.value),d.signal[pe]=d,d.registerCleanupFn=u=>(d.cleanup??=new Set).add(u),this.nodes[l]=d,this.hooks[l]=u=>d.phaseFn(u)}}afterRun(){super.afterRun(),this.lastPhase=null}destroy(){if(this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();super.destroy();for(let e of this.nodes)if(e)try{for(let t of e.cleanup??Kv)t()}finally{dn(e)}}};function Ol(n,e){let t=e?.injector??m(U),r=t.get(Ut),i=t.get(_l),o=t.get(Xt,null,{optional:!0});i.impl??=t.get(If);let a=n;typeof a=="function"&&(a={mixedReadWrite:n});let s=t.get(Di,null,{optional:!0}),l=new dm(i.impl,[a.earlyRead,a.write,a.mixedReadWrite,a.read],s?.view,r,t,o?.snapshot(null),void 0);return i.impl.register(l),l}function Fl(n,e){let t=Bn(n),r=e.elementInjector||hi(),o=new Ni(t).create(r,e.projectableNodes,e.hostElement,e.environmentInjector,e.directives,e.bindings);return e.onError&&(o.hostView._lView[yi]=e.onError),o}var Zv=null;function Dt(){return Zv}function fm(n){Zv??=n}var qo=class{},Pi=(()=>{class n{historyGo(t){throw new Error("")}static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:()=>m(Xv),providedIn:"platform"})}return n})();var Xv=(()=>{class n extends Pi{_location;_history;_doc=m($);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Dt().getBaseHref(this._doc)}onPopState(t){let r=Dt().getGlobalEventTarget(this._doc,"window");return r.addEventListener("popstate",t,!1),()=>r.removeEventListener("popstate",t)}onHashChange(t){let r=Dt().getGlobalEventTarget(this._doc,"window");return r.addEventListener("hashchange",t,!1),()=>r.removeEventListener("hashchange",t)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(t){this._location.pathname=t}pushState(t,r,i){this._history.pushState(t,r,i)}replaceState(t,r,i){(i===""?this.href:new URL(i,this._doc.baseURI).href)===this.href?this._history.replaceState(t,r):this._history.replaceState(t,r,i)}forward(){this._history.forward()}back(){this._history.back()}historyGo(t=0){this._history.go(t)}getState(){return this._history.state}static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:()=>new n,providedIn:"platform"})}return n})();function e_(n,e){return n?e?n.endsWith("/")?e.startsWith("/")?n+e.slice(1):n+e:e.startsWith("/")?n+e:`${n}/${e}`:n:e}function Qv(n){let e=n.search(/#|\?|$/);return n[e-1]==="/"?n.slice(0,e-1)+n.slice(e):n}function er(n){return n&&n[0]!=="?"?`?${n}`:n}var Pl=(()=>{class n{historyGo(t){throw new Error("")}static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:()=>m(ik),providedIn:"root"})}return n})(),rk=new g(""),ik=(()=>{class n extends Pl{_platformLocation;_baseHref;_removeListenerFns=[];constructor(t,r){super(),this._platformLocation=t,this._baseHref=r??this._platformLocation.getBaseHrefFromDOM()??m($).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(t){this._removeListenerFns.push(this._platformLocation.onPopState(t),this._platformLocation.onHashChange(t))}getBaseHref(){return this._baseHref}prepareExternalUrl(t){return e_(this._baseHref,t)}path(t=!1){let r=this._platformLocation.pathname+er(this._platformLocation.search),i=this._platformLocation.hash;return i&&t?`${r}${i}`:r}pushState(t,r,i,o){let a=this.prepareExternalUrl(i+er(o));this._platformLocation.pushState(t,r,a)}replaceState(t,r,i,o){let a=this.prepareExternalUrl(i+er(o));this._platformLocation.replaceState(t,r,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(t=0){this._platformLocation.historyGo?.(t)}static \u0275fac=function(r){return new(r||n)(F(Pi),F(rk,8))};static \u0275prov=G({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Ll=(()=>{class n{_subject=new I;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(t){this._locationStrategy=t;let r=this._locationStrategy.getBaseHref();this._basePath=sk(Qv(Jv(r))),this._locationStrategy.onPopState(i=>{let o={url:this.path(!0),pop:!0,state:i.state,type:i.type};i.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(t=!1){return this.normalize(this._locationStrategy.path(t))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(t,r=""){return this.path()==this.normalize(t+er(r))}normalize(t){return n.stripTrailingSlash(ak(this._basePath,Jv(t)))}prepareExternalUrl(t){return t&&t[0]!=="/"&&(t="/"+t),this._locationStrategy.prepareExternalUrl(t)}go(t,r="",i=null){this._locationStrategy.pushState(i,"",t,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(t+er(r)),i)}replaceState(t,r="",i=null){this._locationStrategy.replaceState(i,"",t,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(t+er(r)),i)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(t=0){this._locationStrategy.historyGo?.(t)}onUrlChange(t){return this._urlChangeListeners.push(t),this._urlChangeSubscription??=this.subscribe(r=>{this._notifyUrlChangeListeners(r.url,r.state)}),()=>{let r=this._urlChangeListeners.indexOf(t);r>-1&&this._urlChangeListeners.splice(r,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(t="",r){this._urlChangeListeners.forEach(i=>i(t,r))}subscribe(t,r,i){return this._subject.subscribe({next:t,error:r??void 0,complete:i??void 0})}static normalizeQueryParams=er;static joinWithSlash=e_;static stripTrailingSlash=Qv;static \u0275fac=function(r){return new(r||n)(F(Pl))};static \u0275prov=G({token:n,factory:()=>ok(),providedIn:"root"})}return n})();function ok(){return new Ll(F(Pl))}function ak(n,e){if(!n||!e.startsWith(n))return e;let t=e.substring(n.length);return t===""||["/",";","?","#"].includes(t[0])?t:e}function Jv(n){return n.replace(/\/index\.html$/,"")}function sk(n){if(new RegExp("^(https?:)?//").test(n)){let[,t]=n.split(/\/\/[^\/]+/);return t}return n}var Yo=(()=>{class n{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=m(U);constructor(t){this._viewContainerRef=t}ngOnChanges(t){if(this._shouldRecreateView(t)){let r=this._viewContainerRef;if(this._viewRef&&r.remove(r.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let i=this._createContextForwardProxy();this._viewRef=r.createEmbeddedView(this.ngTemplateOutlet,i,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(t){return!!t.ngTemplateOutlet||!!t.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(t,r,i)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,r,i):!1,get:(t,r,i)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,r,i)}})}static \u0275fac=function(r){return new(r||n)(Be(Qt))};static \u0275dir=W({type:n,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[Qe]})}return n})();function Ko(n,e){e=encodeURIComponent(e);for(let t of n.split(";")){let r=t.indexOf("="),[i,o]=r==-1?[t,""]:[t.slice(0,r),t.slice(r+1)];if(i.trim()!==e)continue;let a=o;try{a=decodeURIComponent(o)}catch{}return a.length>1&&a[0]==='"'&&a[a.length-1]==='"'&&(a=a.slice(1,-1)),a}return null}var mm="browser";function t_(n){return n===mm}var Zo=class{_doc;constructor(e){this._doc=e}manager},Vl=(()=>{class n extends Zo{constructor(t){super(t)}supports(t){return!0}addEventListener(t,r,i,o){return t.addEventListener(r,i,o),()=>this.removeEventListener(t,r,i,o)}removeEventListener(t,r,i,o){return t.removeEventListener(r,i,o)}static \u0275fac=function(r){return new(r||n)(F($))};static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})(),Hl=new g(""),bm=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,r){this._zone=r,t.forEach(a=>{a.manager=this});let i=t.filter(a=>!(a instanceof Vl));this._plugins=i.slice().reverse();let o=t.find(a=>a instanceof Vl);o&&this._plugins.push(o)}addEventListener(t,r,i,o){return this._findPluginFor(r).addEventListener(t,r,i,o)}getZone(){return this._zone}_findPluginFor(t){let r=this._eventNameToPlugin.get(t);if(r)return r;if(r=this._plugins.find(o=>o.supports(t)),!r)throw new _(-5101,!1);return this._eventNameToPlugin.set(t,r),r}static \u0275fac=function(r){return new(r||n)(F(Hl),F(N))};static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})(),pm="ng-app-id";function n_(n){for(let e of n)e.remove()}function r_(n,e){let t=e.createElement("style");return t.textContent=n,t}function uk(n,e,t,r){let i=n.head?.querySelectorAll(`style[${pm}="${e}"],link[${pm}="${e}"]`);if(!i||i.length===0)return!1;for(let o of i)o.removeAttribute(pm),o instanceof HTMLLinkElement?r.set(o.href.slice(o.href.lastIndexOf("/")+1),{usage:0,elements:[o]}):o.textContent&&t.set(o.textContent,{usage:0,elements:[o]});return!0}function gm(n,e){let t=e.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",n),t}var ym=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(t,r,i,o={}){this.doc=t,this.appId=r,this.nonce=i,uk(t,r,this.inline,this.external)&&this.hosts.add(t.head)}addStyles(t,r){for(let i of t)this.addUsage(i,this.inline,r_);r?.forEach(i=>this.addUsage(i,this.external,gm))}removeStyles(t,r){for(let i of t)this.removeUsage(i,this.inline);r?.forEach(i=>this.removeUsage(i,this.external))}addUsage(t,r,i){let o=r.get(t);o?o.usage++:r.set(t,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,i(t,this.doc)))})}removeUsage(t,r){let i=r.get(t);i&&(i.usage--,i.usage<=0&&(n_(i.elements),r.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])n_(t);this.hosts.clear()}addHost(t){if(!this.hosts.has(t)){this.hosts.add(t);for(let[r,{elements:i}]of this.inline)i.push(this.addElement(t,r_(r,this.doc)));for(let[r,{elements:i}]of this.external)i.push(this.addElement(t,gm(r,this.doc)))}}removeHost(t){this.hosts.delete(t);for(let r of[...this.inline.values(),...this.external.values()]){let i=[];for(let o of r.elements)o.parentNode===t?o.remove():i.push(o);r.elements=i}}addElement(t,r){return this.nonce&&r.setAttribute("nonce",this.nonce),t.appendChild(r)}static \u0275fac=function(r){return new(r||n)(F($),F(Yt),F(_n,8),F(Pr))};static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})(),hm={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},vm=/%COMP%/g;var o_="%COMP%",fk=`_nghost-${o_}`,mk=`_ngcontent-${o_}`,pk=!0,hk=new g("",{factory:()=>pk}),gk=new g("");function bk(n){return mk.replace(vm,n)}function yk(n){return fk.replace(vm,n)}function a_(n,e){return e.map(t=>t.replace(vm,n))}var _m=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(t,r,i,o,a,s,l=null,c=null,d=null){this.eventManager=t,this.sharedStylesHost=r,this.appId=i,this.removeStylesOnCompDestroy=o,this.doc=a,this.ngZone=s,this.nonce=l,this.tracingService=c,this.cssVarNamespace=d??"",this.defaultRenderer=new Xo(t,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(t,r){if(!t||!r)return this.defaultRenderer;let i=this.getOrCreateRenderer(t,r);return i instanceof Bl?i.applyToHost(t):i instanceof Qo&&i.applyStyles(),i}getOrCreateRenderer(t,r){let i=this.rendererByCompId,o=i.get(r.id);if(!o){let a=this.doc,s=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,d=this.removeStylesOnCompDestroy,u=this.tracingService;switch(r.encapsulation){case Ft.Emulated:o=new Bl(l,c,r,this.appId,d,a,s,u,this.cssVarNamespace);break;case Ft.ShadowDom:return new jl(l,t,r,a,s,this.nonce,u,this.cssVarNamespace,c);case Ft.ExperimentalIsolatedShadowDom:return new jl(l,t,r,a,s,this.nonce,u,this.cssVarNamespace);default:o=new Qo(l,c,r,d,a,s,u,this.cssVarNamespace);break}i.set(r.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(r){return new(r||n)(F(bm),F(Ur),F(Yt),F(hk),F($),F(N),F(_n),F(Xt,8),F(gk,8))};static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})(),Xo=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,t,r,i,o=""){this.eventManager=e,this.doc=t,this.ngZone=r,this.tracingService=i,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(e,t){return t?this.doc.createElementNS(hm[t]||t,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,t){(i_(e)?e.content:e).appendChild(t)}insertBefore(e,t,r){if(e){let i=i_(e)?e.content:e;try{i.insertBefore(t,r)}catch(o){throw r!=null&&r.parentNode!==i?new _(-5106,!1):o}}}removeChild(e,t){t.remove()}selectRootElement(e,t){let r=typeof e=="string"?this.doc.querySelector(e):e;if(!r)throw new _(-5104,!1);return t||(r.textContent=""),r}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,t,r,i){if(i){t=i+":"+t;let o=hm[i];o?e.setAttributeNS(o,t,r):e.setAttribute(t,r)}else e.setAttribute(t,r)}removeAttribute(e,t,r){if(r){let i=hm[r];i?e.removeAttributeNS(i,t):e.removeAttribute(`${r}:${t}`)}else e.removeAttribute(t)}addClass(e,t){e.classList.add(t)}removeClass(e,t){e.classList.remove(t)}setStyle(e,t,r,i){let o=t.startsWith("--");o&&(t=t.replace("%NS%",this.cssVarNamespace)),o||i&(Zt.DashCase|Zt.Important)?e.style.setProperty(t,r,i&Zt.Important?"important":""):e.style[t]=r}removeStyle(e,t,r){let i=t.startsWith("--");i&&(t=t.replace("%NS%",this.cssVarNamespace)),i||r&Zt.DashCase?e.style.removeProperty(t):e.style[t]=""}setProperty(e,t,r){e!=null&&(e[t]=r)}setValue(e,t){e.nodeValue=t}listen(e,t,r,i){if(typeof e=="string"&&(e=Dt().getGlobalEventTarget(this.doc,e),!e))throw new _(-5102,!1);let o=this.decoratePreventDefault(r);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(e,t,o)),this.eventManager.addEventListener(e,t,o,i)}decoratePreventDefault(e){return t=>{if(t==="__ngUnwrap__")return e;e(t)===!1&&t.preventDefault()}}};function i_(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var jl=class extends Xo{hostEl;sharedStylesHost;shadowRoot;constructor(e,t,r,i,o,a,s,l,c){super(e,i,o,s,l),this.hostEl=t,this.sharedStylesHost=c,this.shadowRoot=t.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let d=r.styles;d=a_(r.id,d).map(p=>p.replace(/%NS%/g,l));for(let p of d){let f=document.createElement("style");a&&f.setAttribute("nonce",a),f.textContent=p,this.shadowRoot.appendChild(f)}let u=r.getExternalStyles?.();if(u)for(let p of u){let f=gm(p,i);a&&f.setAttribute("nonce",a),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,t){return super.appendChild(this.nodeOrShadowRoot(e),t)}insertBefore(e,t,r){return super.insertBefore(this.nodeOrShadowRoot(e),t,r)}removeChild(e,t){return super.removeChild(null,t)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},Qo=class extends Xo{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,t,r,i,o,a,s,l,c){super(e,o,a,s,l),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=i;let d=r.styles,u=c?a_(c,d):d;this.styles=u.map(p=>p.replace(/%NS%/g,l)),this.styleUrls=r.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&Ef.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},Bl=class extends Qo{contentAttr;hostAttr;constructor(e,t,r,i,o,a,s,l,c){let d=i+"-"+r.id;super(e,t,r,o,a,s,l,c,d),this.contentAttr=bk(d),this.hostAttr=yk(d)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,t){let r=super.createElement(e,t);return super.setAttribute(r,this.contentAttr,""),r}};var zl=class n extends qo{supportsDOMEvents=!0;static makeCurrent(){fm(new n)}onAndCancel(e,t,r,i){return e.addEventListener(t,r,i),()=>{e.removeEventListener(t,r,i)}}dispatchEvent(e,t){e.dispatchEvent(t)}remove(e){e.remove()}createElement(e,t){return t=t||this.getDefaultDocument(),t.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,t){return t==="window"?window:t==="document"?e:t==="body"?e.body:null}getBaseHref(e){let t=vk();return t==null?null:_k(t)}resetBaseElement(){Jo=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return Ko(document.cookie,e)}},Jo=null;function vk(){return Jo=Jo||document.head.querySelector("base"),Jo?Jo.getAttribute("href"):null}function _k(n){return new URL(n,document.baseURI).pathname}var s_=["alt","control","meta","shift"],xk={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},Ck={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},l_=(()=>{class n extends Zo{constructor(t){super(t)}supports(t){return n.parseEventName(t)!=null}addEventListener(t,r,i,o){let a=n.parseEventName(r),s=n.eventCallback(a.fullKey,i,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Dt().onAndCancel(t,a.domEventName,s,o))}static parseEventName(t){let r=t.toLowerCase().split("."),i=r.shift();if(r.length===0||!(i==="keydown"||i==="keyup"))return null;let o=n._normalizeKey(r.pop()),a="",s=r.indexOf("code");if(s>-1&&(r.splice(s,1),a="code."),s_.forEach(c=>{let d=r.indexOf(c);d>-1&&(r.splice(d,1),a+=c+".")}),a+=o,r.length!=0||o.length===0)return null;let l={};return l.domEventName=i,l.fullKey=a,l}static matchEventFullKeyCode(t,r){let i=xk[t.key]||t.key,o="";return r.indexOf("code.")>-1&&(i=t.code,o="code."),i==null||!i?!1:(i=i.toLowerCase(),i===" "?i="space":i==="."&&(i="dot"),s_.forEach(a=>{if(a!==i){let s=Ck[a];s(t)&&(o+=a+".")}}),o+=i,o===r)}static eventCallback(t,r,i){return o=>{n.matchEventFullKeyCode(o,t)&&i.runGuarded(()=>r(o))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(r){return new(r||n)(F($))};static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})();async function xm(n,e,t){let r=C({rootComponent:n},wk(e,t));return Yv(r)}function wk(n,e){return{platformRef:e?.platformRef,appProviders:[...kk,...n?.providers??[]],platformProviders:Ik}}function Dk(){zl.makeCurrent()}function Ek(){return new Mt}function Sk(){return hf(document),document}var Ik=[{provide:Pr,useValue:mm},{provide:Us,useValue:Dk,multi:!0},{provide:$,useFactory:Sk}];var kk=[{provide:yo,useValue:"root"},{provide:Mt,useFactory:Ek},{provide:Hl,useClass:Vl,multi:!0},{provide:Hl,useClass:l_,multi:!0},_m,{provide:Ur,useClass:ym},{provide:ym,useExisting:Ur},bm,{provide:Re,useExisting:_m},[]];var Mn=class n{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(e){e?typeof e=="string"?this.lazyInit=()=>{this.headers=new Map,e.split(`
`).forEach(t=>{let r=t.indexOf(":");if(r>0){let i=t.slice(0,r),o=t.slice(r+1).trim();this.addHeaderEntry(i,o)}})}:typeof Headers<"u"&&e instanceof Headers?(this.headers=new Map,e.forEach((t,r)=>{this.addHeaderEntry(r,t)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(e).forEach(([t,r])=>{this.setHeaderEntries(t,r)})}:this.headers=new Map}has(e){return this.init(),this.headers.has(e.toLowerCase())}get(e){this.init();let t=this.headers.get(e.toLowerCase());return t&&t.length>0?t[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(e){return this.init(),this.headers.get(e.toLowerCase())||null}append(e,t){return this.clone({name:e,value:t,op:"a"})}set(e,t){return this.clone({name:e,value:t,op:"s"})}delete(e,t){return this.clone({name:e,value:t,op:"d"})}maybeSetNormalizedName(e,t){this.normalizedNames.has(t)||this.normalizedNames.set(t,e)}init(){this.lazyInit&&(this.lazyInit instanceof n?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(e=>this.applyUpdate(e)),this.lazyUpdate=null))}copyFrom(e){e.init();for(let[t,r]of e.headers.entries())this.headers.set(t,r),this.normalizedNames.set(t,e.normalizedNames.get(t))}clone(e){let t=new n;return t.lazyInit=this.lazyInit&&this.lazyInit instanceof n?this.lazyInit:this,t.lazyUpdate=(this.lazyUpdate||[]).concat([e]),t}applyUpdate(e){let t=e.name.toLowerCase();switch(e.op){case"a":case"s":let r=e.value;if(typeof r=="string"&&(r=[r]),r.length===0)return;this.maybeSetNormalizedName(e.name,t);let i=e.op==="a"?(this.headers.get(t)||[]).slice():[];i.push(...r),this.headers.set(t,i);break;case"d":let o=e.value;if(o===void 0)this.headers.delete(t),this.normalizedNames.delete(t);else{let a=Array.isArray(o)?o:[o],s=this.headers.get(t);if(!s)return;s=s.filter(l=>a.indexOf(l)===-1),s.length===0?(this.headers.delete(t),this.normalizedNames.delete(t)):this.headers.set(t,s)}break}}addHeaderEntry(e,t){let r=e.toLowerCase();this.maybeSetNormalizedName(e,r),this.headers.has(r)?this.headers.get(r).push(t):this.headers.set(r,[t])}setHeaderEntries(e,t){let r=(Array.isArray(t)?t:[t]).map(o=>o.toString()),i=e.toLowerCase();this.headers.set(i,r),this.maybeSetNormalizedName(e,i)}forEach(e){this.init(),Array.from(this.normalizedNames.keys()).forEach(t=>e(this.normalizedNames.get(t),this.headers.get(t)))}};var Gl=class{map=new Map;set(e,t){return this.map.set(e,t),this}get(e){return this.map.has(e)||this.map.set(e,e.defaultValue()),this.map.get(e)}delete(e){return this.map.delete(e),this}has(e){return this.map.has(e)}keys(){return this.map.keys()}},Wl=class{encodeKey(e){return c_(e)}encodeValue(e){return c_(e)}decodeKey(e){return decodeURIComponent(e)}decodeValue(e){return decodeURIComponent(e)}};function Mk(n,e){let t=new Map;return n.length>0&&n.replace(/^\?/,"").split("&").forEach(i=>{let o=i.indexOf("="),[a,s]=o==-1?[e.decodeKey(i),""]:[e.decodeKey(i.slice(0,o)),e.decodeValue(i.slice(o+1))],l=t.get(a)||[];l.push(s),t.set(a,l)}),t}var Nk=/[&+#]/g;function c_(n){return encodeURI(n).replace(Nk,encodeURIComponent)}function Ul(n){return`${n}`}var kn=class n{map;encoder;updates=null;cloneFrom=null;constructor(e={}){if(this.encoder=e.encoder||new Wl,e.fromString){if(e.fromObject)throw new _(2805,!1);this.map=Mk(e.fromString,this.encoder)}else e.fromObject?(this.map=new Map,Object.keys(e.fromObject).forEach(t=>{let r=e.fromObject[t],i=Array.isArray(r)?r.map(Ul):[Ul(r)];i.length>0&&this.map.set(t,i)})):this.map=null}has(e){return this.init(),this.map.has(e)}get(e){this.init();let t=this.map.get(e);return t?t[0]:null}getAll(e){return this.init(),this.map.get(e)||null}keys(){return this.init(),Array.from(this.map.keys())}append(e,t){return this.clone({param:e,value:t,op:"a"})}appendAll(e){let t=[];return Object.keys(e).forEach(r=>{let i=e[r];Array.isArray(i)?i.forEach(o=>{t.push({param:r,value:o,op:"a"})}):t.push({param:r,value:i,op:"a"})}),this.clone(t)}set(e,t){return this.clone({param:e,value:t,op:"s"})}delete(e,t){return this.clone({param:e,value:t,op:"d"})}toString(){return this.init(),this.keys().map(e=>{let t=this.encoder.encodeKey(e);return this.map.get(e).map(r=>t+"="+this.encoder.encodeValue(r)).join("&")}).filter(e=>e!=="").join("&")}clone(e){let t=new n({encoder:this.encoder});return t.cloneFrom=this.cloneFrom||this,t.updates=(this.updates||[]).concat(e),t}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[e,t]of this.cloneFrom.map.entries())this.map.set(e,t);this.updates.forEach(e=>{switch(e.op){case"a":case"s":let t=e.op==="a"?(this.map.get(e.param)||[]).slice():[];t.push(Ul(e.value)),this.map.set(e.param,t);break;case"d":if(e.value!==void 0){let r=(this.map.get(e.param)||[]).slice(),i=r.indexOf(Ul(e.value));i!==-1&&r.splice(i,1),r.length>0?this.map.set(e.param,r):this.map.delete(e.param)}else{this.map.delete(e.param);break}}}),this.cloneFrom=this.updates=null}}};function Tk(n){switch(n){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function d_(n){return typeof ArrayBuffer<"u"&&n instanceof ArrayBuffer}function u_(n){return typeof Blob<"u"&&n instanceof Blob}function f_(n){return typeof FormData<"u"&&n instanceof FormData}function Ak(n){return typeof URLSearchParams<"u"&&n instanceof URLSearchParams}var Cm="Content-Type",m_="Accept",g_="text/plain",b_="application/json",Rk=`${b_}, ${g_}, */*`,Li=class n{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(e,t,r,i){this.url=t,this.method=e.toUpperCase();let o;if(Tk(this.method)||i?(this.body=r!==void 0?r:null,o=i):o=r,o){if(this.reportProgress=!!o.reportProgress,this.reportUploadProgress=!!o.reportUploadProgress,this.reportDownloadProgress=!!o.reportDownloadProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout=="number"){if(o.timeout<1||!Number.isInteger(o.timeout))throw new _(2822,"");this.timeout=o.timeout}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer!==void 0&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache}if(this.headers??=new Mn,this.context??=new Gl,!this.params)this.params=new kn,this.urlWithParams=t;else{let a=this.params.toString();if(a.length===0)this.urlWithParams=t;else{let s=t,l="",c=t.indexOf("#");c!==-1&&(l=t.substring(c),s=t.substring(0,c));let d=s.indexOf("?"),u=d===-1?"?":d<s.length-1?"&":"";this.urlWithParams=s+u+a+l}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||d_(this.body)||u_(this.body)||f_(this.body)||Ak(this.body)?this.body:this.body instanceof kn?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||f_(this.body)?null:u_(this.body)?this.body.type||null:d_(this.body)?null:typeof this.body=="string"?g_:this.body instanceof kn?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?b_:null}clone(e={}){let t=e.method||this.method,r=e.url||this.url,i=e.responseType||this.responseType,o=e.keepalive??this.keepalive,a=e.priority||this.priority,s=e.cache||this.cache,l=e.mode||this.mode,c=e.redirect||this.redirect,d=e.credentials||this.credentials,u=e.referrer??this.referrer,p=e.integrity||this.integrity,f=e.referrerPolicy||this.referrerPolicy,h=e.transferCache??this.transferCache,y=e.timeout??this.timeout,w=e.body!==void 0?e.body:this.body,T=e.withCredentials??this.withCredentials,B=e.reportProgress??this.reportProgress,tt=e.reportUploadProgress??this.reportUploadProgress,Tn=e.reportDownloadProgress??this.reportDownloadProgress,Bt=e.headers||this.headers,ar=e.params||this.params,sr=e.context??this.context;return e.setHeaders!==void 0&&(Bt=Object.keys(e.setHeaders).reduce((An,St)=>An.set(St,e.setHeaders[St]),Bt)),e.setParams&&(ar=Object.keys(e.setParams).reduce((An,St)=>An.set(St,e.setParams[St]),ar)),new n(t,r,w,{params:ar,headers:Bt,context:sr,reportProgress:B,reportUploadProgress:tt,reportDownloadProgress:Tn,responseType:i,withCredentials:T,transferCache:h,keepalive:o,cache:s,priority:a,timeout:y,mode:l,redirect:c,credentials:d,referrer:u,integrity:p,referrerPolicy:f})}},Yr=(function(n){return n[n.Sent=0]="Sent",n[n.UploadProgress=1]="UploadProgress",n[n.ResponseHeader=2]="ResponseHeader",n[n.DownloadProgress=3]="DownloadProgress",n[n.Response=4]="Response",n[n.User=5]="User",n})(Yr||{}),Vi=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(e,t=200,r="OK"){this.headers=e.headers||new Mn,this.status=e.status!==void 0?e.status:t,this.statusText=e.statusText||r,this.url=e.url||null,this.redirected=e.redirected,this.responseType=e.responseType,this.ok=this.status>=200&&this.status<300}},ql=class n extends Vi{constructor(e={}){super(e)}type=Yr.ResponseHeader;clone(e={}){return new n({headers:e.headers||this.headers,status:e.status!==void 0?e.status:this.status,statusText:e.statusText||this.statusText,url:e.url||this.url||void 0})}},ea=class n extends Vi{body;constructor(e={}){super(e),this.body=e.body!==void 0?e.body:null}type=Yr.Response;clone(e={}){return new n({body:e.body!==void 0?e.body:this.body,headers:e.headers||this.headers,status:e.status!==void 0?e.status:this.status,statusText:e.statusText||this.statusText,url:e.url||this.url||void 0,redirected:e.redirected??this.redirected,responseType:e.responseType??this.responseType})}},qr=class extends Vi{name="HttpErrorResponse";message;error;ok=!1;constructor(e){super(e,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${e.url||"(unknown url)"}`:this.message=`Http failure response for ${e.url||"(unknown url)"}: ${e.status} ${e.statusText}`,this.error=e.error||null}},Ok=200;var Fk=/^\)\]\}',?\n/,h8=1024*1024,y_=new g("",{factory:()=>null}),Yl=(()=>{class n{fetchImpl=m(wm,{optional:!0})?.fetch??((...t)=>globalThis.fetch(...t));ngZone=m(N);destroyRef=m(Ne);maxResponseSize=m(y_);handle(t){return new z(r=>{if(this.destroyRef.destroyed){r.unsubscribe();return}let i=new AbortController,o=!1,a={next:c=>{this.destroyRef.destroyed||(c.type===Yr.Response&&(o=!0),r.next(c))},error:c=>{this.destroyRef.destroyed||(o=!0,r.error(c))},complete:()=>{this.destroyRef.destroyed||(o=!0,r.complete())}},s=this.destroyRef.onDestroy(()=>{r.unsubscribe()});this.doRequest(t,i.signal,a).then(Dm,c=>a.error(new qr({error:c})));let l;return t.timeout&&(l=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{i.signal.aborted||i.abort(new DOMException("signal timed out","TimeoutError"))},t.timeout))),()=>{s(),l!==void 0&&clearTimeout(l),!o&&!i.signal.aborted&&i.abort()}})}async doRequest(t,r,i){let o=this.createRequestInit(t),a;try{let w=this.ngZone.runOutsideAngular(()=>this.fetchImpl(t.urlWithParams,C({signal:r},o)));Pk(w),i.next({type:Yr.Sent}),a=await w}catch(w){i.error(new qr({error:w,status:w.status??0,statusText:w.statusText,url:t.urlWithParams,headers:w.headers}));return}if(this.destroyRef.destroyed){await a.body?.cancel();return}let s=new Mn(a.headers),l=a.statusText,c=a.url||t.urlWithParams,d=a.status,u=null,p=t.reportProgress||t.reportDownloadProgress;if(p&&i.next(new ql({headers:s,status:d,statusText:l,url:c})),a.body){let w=a.headers.get(Cm)??"",T=a.headers.get("content-length"),B=T!==null?Number(T):NaN;this.maxResponseSize!==null&&Number.isFinite(B)&&B>this.maxResponseSize&&(await a.body.cancel(),p_(this.maxResponseSize));let tt=[],Tn=a.body.getReader(),Bt=0,ar,sr,An=typeof Zone<"u"&&Zone.current,St=!1;if(await this.ngZone.runOutsideAngular(async()=>{for(;;){if(this.destroyRef.destroyed){await Tn.cancel(),St=!0;break}let{done:ie,value:b}=await Tn.read();if(this.destroyRef.destroyed){ie||await Tn.cancel(),St=!0;break}if(ie)break;if(tt.push(b),Bt+=b.length,this.maxResponseSize!==null&&Bt>this.maxResponseSize&&(await Tn.cancel(),p_(this.maxResponseSize)),p){sr=t.responseType==="text"?(sr??"")+(ar??=h_(w)).decode(b,{stream:!0}):void 0;let le=()=>i.next({type:Yr.DownloadProgress,total:Number.isFinite(B)?B:void 0,loaded:Bt,partialText:sr});An?An.run(le):le()}}}),St)return;let P=this.concatChunks(tt,Bt);try{u=this.parseBody(t,P,w,d)}catch(ie){i.error(new qr({error:ie,headers:new Mn(a.headers),status:a.status,statusText:a.statusText,url:a.url||t.urlWithParams}));return}}d===0&&(d=u?Ok:0);let f=d>=200&&d<300,h=a.redirected,y=a.type;f?(i.next(new ea({body:u,headers:s,status:d,statusText:l,url:c,redirected:h,responseType:y})),i.complete()):i.error(new qr({error:u,headers:s,status:d,statusText:l,url:c,redirected:h,responseType:y}))}parseBody(t,r,i,o){switch(t.responseType){case"json":let a=new TextDecoder().decode(r).replace(Fk,"");if(a==="")return null;try{return JSON.parse(a)}catch(s){if(o<200||o>=300)return a;throw s}case"text":return h_(i).decode(r);case"blob":return new Blob([r],{type:i});case"arraybuffer":return r.buffer}}createRequestInit(t){if(t.reportUploadProgress)throw new _(2824,!1);let r={},i;if(i=t.credentials,t.withCredentials&&(i="include"),t.headers.forEach((o,a)=>r[o]=a.join(",")),t.headers.has(m_)||(r[m_]=Rk),!t.headers.has(Cm)){let o=t.detectContentTypeHeader();o!==null&&(r[Cm]=o)}return{body:t.serializeBody(),method:t.method,headers:r,credentials:i,keepalive:t.keepalive,cache:t.cache,priority:t.priority,mode:t.mode,redirect:t.redirect,referrer:t.referrer,integrity:t.integrity,referrerPolicy:t.referrerPolicy}}concatChunks(t,r){let i=new Uint8Array(r),o=0;for(let a of t)i.set(a,o),o+=a.length;return i}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})(),wm=class{};function Dm(){}function Pk(n){n.then(Dm,Dm)}function p_(n){throw new _(-2825,!1)}var Lk=/charset=\s*["']?([^;"'\s]+)["']?/i;function h_(n){let e=n.match(Lk);if(e!==null)try{return new TextDecoder(e[1])}catch{}return new TextDecoder}var Vk=new g("",{factory:()=>!0}),jk="XSRF-TOKEN",Bk=new g("",{factory:()=>jk}),Hk="X-XSRF-TOKEN",zk=new g("",{factory:()=>Hk}),Uk=(()=>{class n{cookieName=m(Bk);doc=m($);lastCookieString="";lastToken=null;parseCount=0;getToken(){let t=this.doc.cookie||"";return t!==this.lastCookieString&&(this.parseCount++,this.lastToken=Ko(t,this.cookieName),this.lastCookieString=t),this.lastToken}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})(),v_=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:function(r){let i=null;return r?i=new(r||n):i=F(Uk),i},providedIn:"root"})}return n})();function __(n,e){if(!m(Vk)||n.method==="GET"||n.method==="HEAD"||n.method==="QUERY")return e(n);try{let i=m(Pi).href,{origin:o}=new URL(i),{origin:a}=new URL(n.url,o);if(o!==a)return e(n)}catch{return e(n)}let t=m(v_).getToken(),r=m(zk);return t!=null&&!n.headers.has(r)&&(n=n.clone({headers:n.headers.set(r,t)})),e(n)}function $k(n,e){return e(n)}function Gk(n,e,t){return(r,i)=>Nt(t,()=>e(r,o=>n(o,i)))}var x_=new g("",{factory:()=>[__]}),C_=new g(""),w_=new g("",{factory:()=>!0});var Em=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:function(r){let i=null;return r?i=new(r||n):i=F(Yl),i},providedIn:"root"})}return n})();var Kl=(()=>{class n{backend;injector;chain=null;pendingTasks=m(So);contributeToStability=m(w_);destroyRef=m(Ne);constructor(t,r){this.backend=t,this.injector=r}handle(t){if(this.chain===null){let i=this.injector.get(Zl,null,{skipSelf:!0}),o=i!==null&&this.backend===i,a=this.injector.get(C_,[],o?{self:!0}:void 0),s=Array.from(new Set([...this.injector.get(x_),...a]));this.chain=s.reduceRight((l,c)=>Gk(l,c,this.injector),$k)}let r=this.chain;if(this.contributeToStability&&!this.destroyRef.destroyed){let i=this.pendingTasks.add(),o=this.destroyRef.onDestroy(i),a=()=>{o(),i()};try{return D(()=>r(t,s=>this.backend.handle(s))).pipe(ui(a))}catch(s){throw a(),s}}else return D(()=>r(t,i=>this.backend.handle(i)))}static \u0275fac=function(r){return new(r||n)(F(Em),F(Oe))};static \u0275prov=G({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Zl=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:function(r){let i=null;return r?i=new(r||n):i=F(Kl),i},providedIn:"root"})}return n})();function $l(n,e){return C({body:e},n)}var Xl=(()=>{class n{handler;constructor(t){this.handler=t}request(t,r,i={}){let o;if(t instanceof Li)o=t;else{let l;i.headers instanceof Mn?l=i.headers:l=new Mn(i.headers);let c;i.params&&(i.params instanceof kn?c=i.params:c=new kn({fromObject:i.params})),o=new Li(t,r,i.body!==void 0?i.body:null,{headers:l,context:i.context,params:c,reportProgress:i.reportProgress,reportUploadProgress:i.reportUploadProgress,reportDownloadProgress:i.reportDownloadProgress,responseType:i.responseType||"json",withCredentials:i.withCredentials,transferCache:i.transferCache,keepalive:i.keepalive,priority:i.priority,cache:i.cache,mode:i.mode,redirect:i.redirect,credentials:i.credentials,referrer:i.referrer,referrerPolicy:i.referrerPolicy,integrity:i.integrity,timeout:i.timeout})}let a=yr(o).pipe(dd(l=>this.handler.handle(l)));if(t instanceof Li||i.observe==="events")return a;let s=a.pipe(ze(l=>l instanceof ea));switch(i.observe||"body"){case"body":switch(o.responseType){case"arraybuffer":return s.pipe(_e(l=>{if(l.body!==null&&!(l.body instanceof ArrayBuffer))throw new _(2806,!1);return l.body}));case"blob":return s.pipe(_e(l=>{if(l.body!==null&&!(l.body instanceof Blob))throw new _(2807,!1);return l.body}));case"text":return s.pipe(_e(l=>{if(l.body!==null&&typeof l.body!="string")throw new _(2808,!1);return l.body}));default:return s.pipe(_e(l=>l.body))}case"response":return s;default:throw new _(2809,!1)}}delete(t,r={}){return this.request("DELETE",t,r)}get(t,r={}){return this.request("GET",t,r)}head(t,r={}){return this.request("HEAD",t,r)}jsonp(t,r){return this.request("JSONP",t,{params:new kn().append(r,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(t,r={}){return this.request("OPTIONS",t,r)}patch(t,r,i={}){return this.request("PATCH",t,$l(i,r))}post(t,r,i={}){return this.request("POST",t,$l(i,r))}query(t,r,i={}){return this.request("QUERY",t,$l(i,r))}put(t,r,i={}){return this.request("PUT",t,$l(i,r))}static \u0275fac=function(r){return new(r||n)(F(Zl))};static \u0275prov=G({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Sm(...n){let e=[Xl,Yl,Kl,{provide:Zl,useExisting:Kl},{provide:Em,useFactory:()=>m(Yl)},{provide:x_,useValue:__,multi:!0}];for(let t of n)e.push(...t.\u0275providers);return $t(e)}var Im=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:function(r){let i=null;return r?i=new(r||n):i=F(Wk),i},providedIn:"root"})}return n})(),Wk=(()=>{class n extends Im{_doc=m($);sanitize(t,r){if(r==null)return null;switch(t){case be.NONE:return r;case be.HTML:return Kn(r,"HTML")?bt(r):yl(this._doc,String(r)).toString();case be.STYLE:return Kn(r,"Style")?bt(r):r;case be.SCRIPT:if(Kn(r,"Script"))return bt(r);throw new _(5200,!1);case be.URL:return Kn(r,"URL")?bt(r):bl(String(r));case be.RESOURCE_URL:if(Kn(r,"ResourceURL"))return bt(r);throw new _(-5201,!1);default:throw new _(5202,!1)}}bypassSecurityTrustHtml(t){return yf(t)}bypassSecurityTrustStyle(t){return vf(t)}bypassSecurityTrustScript(t){return _f(t)}bypassSecurityTrustUrl(t){return xf(t)}bypassSecurityTrustResourceUrl(t){return Cf(t)}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();var N_=(()=>{class n{_renderer;_elementRef;onChange=t=>{};onTouched=()=>{};constructor(t,r){this._renderer=t,this._elementRef=r}setProperty(t,r){this._renderer.setProperty(this._elementRef.nativeElement,t,r)}registerOnTouched(t){this.onTouched=t}registerOnChange(t){this.onChange=t}setDisabledState(t){this.setProperty("disabled",t)}static \u0275fac=function(r){return new(r||n)(Be(Ce),Be(O))};static \u0275dir=W({type:n})}return n})(),qk=(()=>{class n extends N_{static \u0275fac=(()=>{let t;return function(i){return(t||(t=wn(n)))(i||n)}})();static \u0275dir=W({type:n,features:[_t]})}return n})(),la=new g("");var Yk={provide:la,useExisting:ft(()=>T_),multi:!0};function Kk(){let n=Dt()?Dt().getUserAgent():"";return/android (\d+)/.test(n.toLowerCase())}var Zk=new g(""),T_=(()=>{class n extends N_{_compositionMode;_composing=!1;constructor(t,r,i){super(t,r),this._compositionMode=i,this._compositionMode==null&&(this._compositionMode=!Kk())}writeValue(t){let r=t??"";this.setProperty("value",r)}_handleInput(t){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(t)}_compositionStart(){this._composing=!0}_compositionEnd(t){this._composing=!1,this._compositionMode&&this.onChange(t)}static \u0275fac=function(r){return new(r||n)(Be(Ce),Be(O),Be(Zk,8))};static \u0275dir=W({type:n,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(r,i){r&1&&De("input",function(a){return i._handleInput(a.target.value)})("blur",function(){return i.onTouched()})("compositionstart",function(){return i._compositionStart()})("compositionend",function(a){return i._compositionEnd(a.target.value)})},standalone:!1,features:[Ae([Yk]),_t]})}return n})();function Nm(n){return n==null||Tm(n)===0}function Tm(n){return n==null?null:Array.isArray(n)||typeof n=="string"?n.length:n instanceof Set?n.size:null}var Kr=new g(""),A_=new g(""),Xk=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,tn=class{static min(e){return Qk(e)}static max(e){return Jk(e)}static required(e){return R_(e)}static requiredTrue(e){return eM(e)}static email(e){return tM(e)}static minLength(e){return nM(e)}static maxLength(e){return rM(e)}static pattern(e){return iM(e)}static nullValidator(e){return Jl()}static compose(e){return j_(e)}static composeAsync(e){return B_(e)}};function Qk(n){return e=>{if(e.value==null||n==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t<n?{min:{min:n,actual:e.value}}:null}}function Jk(n){return e=>{if(e.value==null||n==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t>n?{max:{max:n,actual:e.value}}:null}}function R_(n){return Nm(n.value)?{required:!0}:null}function eM(n){return n.value===!0?null:{required:!0}}function tM(n){return Nm(n.value)||Xk.test(n.value)?null:{email:!0}}function nM(n){return e=>{let t=e.value?.length??Tm(e.value);return t===null||t===0?null:t<n?{minlength:{requiredLength:n,actualLength:t}}:null}}function rM(n){return e=>{let t=e.value?.length??Tm(e.value);return t!==null&&t>n?{maxlength:{requiredLength:n,actualLength:t}}:null}}function iM(n){if(!n)return Jl;let e,t;return typeof n=="string"?(t="",n.charAt(0)!=="^"&&(t+="^"),t+=n,n.charAt(n.length-1)!=="$"&&(t+="$"),e=new RegExp(t)):(t=n.toString(),e=n),r=>{if(Nm(r.value))return null;let i=r.value;return e.test(i)?null:{pattern:{requiredPattern:t,actualValue:i}}}}function Jl(n){return null}function O_(n){return n!=null}function F_(n){return $r(n)?un(n):n}function P_(n){let e={};return n.forEach(t=>{e=t!=null?C(C({},e),t):e}),Object.keys(e).length===0?null:e}function L_(n,e){return e.map(t=>t(n))}function oM(n){return!n.validate}function V_(n){return n.map(e=>oM(e)?e:t=>e.validate(t))}function j_(n){if(!n)return null;let e=n.filter(O_);return e.length==0?null:function(t){return P_(L_(t,e))}}function Am(n){return n!=null?j_(V_(n)):null}function B_(n){if(!n)return null;let e=n.filter(O_);return e.length==0?null:function(t){let r=L_(t,e).map(F_);return cd(r).pipe(_e(P_))}}function Rm(n){return n!=null?B_(V_(n)):null}function D_(n,e){return n===null?[e]:Array.isArray(n)?[...n,e]:[n,e]}function H_(n){return n._rawValidators}function z_(n){return n._rawAsyncValidators}function km(n){return n?Array.isArray(n)?n:[n]:[]}function ec(n,e){return Array.isArray(n)?n.includes(e):n===e}function E_(n,e){let t=km(e);return km(n).forEach(i=>{ec(t,i)||t.push(i)}),t}function S_(n,e){return km(e).filter(t=>!ec(n,t))}var tc=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(e){this._rawValidators=e||[],this._composedValidatorFn=Am(this._rawValidators)}_setAsyncValidators(e){this._rawAsyncValidators=e||[],this._composedAsyncValidatorFn=Rm(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(e){this._onDestroyCallbacks.push(e)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(e=>e()),this._onDestroyCallbacks=[]}reset(e=void 0){this.control?.reset(e)}hasError(e,t){return this.control?this.control.hasError(e,t):!1}getError(e,t){return this.control?this.control.getError(e,t):null}},Hi=class extends tc{name;get formDirective(){return null}get path(){return null}};var ta="VALID",Ql="INVALID",ji="PENDING",na="DISABLED",tr=class{},nc=class extends tr{value;source;constructor(e,t){super(),this.value=e,this.source=t}},ia=class extends tr{pristine;source;constructor(e,t){super(),this.pristine=e,this.source=t}},oa=class extends tr{touched;source;constructor(e,t){super(),this.touched=e,this.source=t}},Bi=class extends tr{status;source;constructor(e,t){super(),this.status=e,this.source=t}},rc=class extends tr{source;constructor(e){super(),this.source=e}},aa=class extends tr{source;constructor(e){super(),this.source=e}};function U_(n){return(sc(n)?n.validators:n)||null}function aM(n){return Array.isArray(n)?Am(n):n||null}function $_(n,e){return(sc(e)?e.asyncValidators:n)||null}function sM(n){return Array.isArray(n)?Rm(n):n||null}function sc(n){return n!=null&&!Array.isArray(n)&&typeof n=="object"}function lM(n,e,t){let r=n.controls;if(!(e?Object.keys(r):r).length)throw new _(1e3,"");if(!q_(r,t))throw new _(1001,"")}function cM(n,e,t){n._forEachChild((r,i)=>{if(t[i]===void 0)throw new _(-1002,"")})}var G_=Symbol();function W_(n){return typeof n=="object"&&n!==null&&n[G_]===!0}var ic=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=L(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(e,t){this[G_]=!0,this._assignValidators(e),this._assignAsyncValidators(t)}get validator(){return this._composedValidatorFn}set validator(e){this._rawValidators=this._composedValidatorFn=e,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(e){this._rawAsyncValidators=this._composedAsyncValidatorFn=e}get parent(){return this._parent}get status(){return D(this.statusReactive)}set status(e){D(()=>this.statusReactive.set(e))}_status=E(()=>this.statusReactive());statusReactive=L(void 0);get valid(){return this.status===ta}get invalid(){return this.status===Ql}get pending(){return this.status===ji}get disabled(){return this.status===na}get enabled(){return this.status!==na}get errors(){return D(this.errorsReactive)}set errors(e){D(()=>this.errorsReactive.set(e))}_errors=E(()=>this.errorsReactive());errorsReactive=L(null);get pristine(){return D(this.pristineReactive)}set pristine(e){D(()=>this.pristineReactive.set(e))}_pristine=E(()=>this.pristineReactive());pristineReactive=L(!0);get dirty(){return!this.pristine}get touched(){return D(this.touchedReactive)}set touched(e){D(()=>this.touchedReactive.set(e))}_touched=E(()=>this.touchedReactive());touchedReactive=L(!1);get untouched(){return!this.touched}_events=new I;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(e){this._assignValidators(e)}setAsyncValidators(e){this._assignAsyncValidators(e)}addValidators(e){this.setValidators(E_(e,this._rawValidators))}addAsyncValidators(e){this.setAsyncValidators(E_(e,this._rawAsyncValidators))}removeValidators(e){this.setValidators(S_(e,this._rawValidators))}removeAsyncValidators(e){this.setAsyncValidators(S_(e,this._rawAsyncValidators))}hasValidator(e){return ec(this._rawValidators,e)}hasAsyncValidator(e){return ec(this._rawAsyncValidators,e)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(e={}){let t=this.touched===!1;this.touched=!0;let r=e.sourceControl??this;e.onlySelf||this._parent?.markAsTouched(q(C({},e),{sourceControl:r})),t&&e.emitEvent!==!1&&this._events.next(new oa(!0,r))}markAllAsDirty(e={}){this.markAsDirty({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsDirty(e))}markAllAsTouched(e={}){this.markAsTouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsTouched(e))}markAsUntouched(e={}){let t=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let r=e.sourceControl??this;this._forEachChild(i=>{i.markAsUntouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:r})}),e.onlySelf||this._parent?._updateTouched(e,r),t&&e.emitEvent!==!1&&this._events.next(new oa(!1,r))}markAsDirty(e={}){let t=this.pristine===!0;this.pristine=!1;let r=e.sourceControl??this;e.onlySelf||this._parent?.markAsDirty(q(C({},e),{sourceControl:r})),t&&e.emitEvent!==!1&&this._events.next(new ia(!1,r))}markAsPristine(e={}){let t=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let r=e.sourceControl??this;this._forEachChild(i=>{i.markAsPristine({onlySelf:!0,emitEvent:e.emitEvent})}),e.onlySelf||this._parent?._updatePristine(e,r),t&&e.emitEvent!==!1&&this._events.next(new ia(!0,r))}markAsPending(e={}){this.status=ji;let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new Bi(this.status,t)),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.markAsPending(q(C({},e),{sourceControl:t}))}disable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=na,this.errors=null,this._forEachChild(i=>{i.disable(q(C({},e),{onlySelf:!0}))}),this._updateValue();let r=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new nc(this.value,r)),this._events.next(new Bi(this.status,r)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(q(C({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(i=>i(!0))}enable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=ta,this._forEachChild(r=>{r.enable(q(C({},e),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent}),this._updateAncestors(q(C({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(r=>r(!1))}_updateAncestors(e,t){e.onlySelf||(this._parent?.updateValueAndValidity(e),e.skipPristineCheck||this._parent?._updatePristine({},t),this._parent?._updateTouched({},t))}setParent(e){this._parent=e}getRawValue(){return this.value}updateValueAndValidity(e={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let r=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===ta||this.status===ji)&&this._runAsyncValidator(r,e.emitEvent)}let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new nc(this.value,t)),this._events.next(new Bi(this.status,t)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.updateValueAndValidity(q(C({},e),{sourceControl:t}))}_updateTreeValidity(e={emitEvent:!0}){this._forEachChild(t=>t._updateTreeValidity(e)),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?na:ta}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(e,t){if(this.asyncValidator){this.status=ji,this._hasOwnPendingAsyncValidator={emitEvent:t!==!1,shouldHaveEmitted:e!==!1};let r=F_(this.asyncValidator(this));this._asyncValidationSubscription=r.subscribe(i=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(i,{emitEvent:t,shouldHaveEmitted:e})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let e=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,e}return!1}setErrors(e,t={}){this.errors=e,this._updateControlsErrors(t.emitEvent!==!1,this,t.shouldHaveEmitted)}get(e){let t=e;return t==null||(Array.isArray(t)||(t=t.split(".")),t.length===0)?null:t.reduce((r,i)=>r&&r._find(i),this)}getError(e,t){let r=t?this.get(t):this;return r?.errors?r.errors[e]:null}hasError(e,t){return!!this.getError(e,t)}get root(){let e=this;for(;e._parent;)e=e._parent;return e}_updateControlsErrors(e,t,r){this.status=this._calculateStatus(),e&&this.statusChanges.emit(this.status),(e||r)&&this._events.next(new Bi(this.status,t)),this._parent&&this._parent._updateControlsErrors(e,t,r)}_initObservables(){this.valueChanges=new ee,this.statusChanges=new ee}_calculateStatus(){return this._allControlsDisabled()?na:this.errors?Ql:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(ji)?ji:this._anyControlsHaveStatus(Ql)?Ql:ta}_anyControlsHaveStatus(e){return this._anyControls(t=>t.status===e)}_anyControlsDirty(){return this._anyControls(e=>e.dirty)}_anyControlsTouched(){return this._anyControls(e=>e.touched)}_updatePristine(e,t){let r=!this._anyControlsDirty(),i=this.pristine!==r;this.pristine=r,e.onlySelf||this._parent?._updatePristine(e,t),i&&this._events.next(new ia(this.pristine,t))}_updateTouched(e={},t){this.touched=this._anyControlsTouched(),this._events.next(new oa(this.touched,t)),e.onlySelf||this._parent?._updateTouched(e,t)}_onDisabledChange=[];_registerOnCollectionChange(e){this._onCollectionChange=e}_setUpdateStrategy(e){sc(e)&&e.updateOn!=null&&(this._updateOn=e.updateOn)}_parentMarkedDirty(e){return!e&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(e){return null}_assignValidators(e){this._rawValidators=Array.isArray(e)?e.slice():e,this._composedValidatorFn=aM(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(e){this._rawAsyncValidators=Array.isArray(e)?e.slice():e,this._composedAsyncValidatorFn=sM(this._rawAsyncValidators)}_updateHasRequiredValidator(){D(()=>this._hasRequired.set(this.hasValidator(tn.required)))}};function q_(n,e){return Object.hasOwn(n,e)}function Om(n){return n.tagName==="INPUT"||n.tagName==="SELECT"||n.tagName==="TEXTAREA"}function Y_(n){if(n.tagName!=="INPUT")return!1;let e=n.type;return e==="number"||e==="range"||e==="date"||e==="month"}function K_(n){return n.tagName==="INPUT"||n.tagName==="TEXTAREA"}function ca(n,e,t,r){switch(t){case"name":n.setAttribute(e,t,r);break;case"disabled":case"readonly":case"required":r?n.setAttribute(e,t,""):n.removeAttribute(e,t);break;case"max":case"min":case"minLength":case"maxLength":r!==void 0?n.setAttribute(e,t,r.toString()):n.removeAttribute(e,t);break}}var Mm=class{kind;context;control;message;constructor({kind:e,context:t,control:r}){this.kind=e,this.context=t,this.control=r}},Z_=new g(""),X_=new g("",{factory:()=>dM}),dM="always";function I_(n,e,t=!0){let r=()=>{};e?.valueAccessor?.registerOnChange(r),e?.valueAccessor?.registerOnTouched(r),ac(n,e),n&&(e._invokeOnDestroyCallbacks(),n._registerOnCollectionChange(()=>{}))}function oc(n,e){n.forEach(t=>{t.registerOnValidatorChange&&t.registerOnValidatorChange(e)})}function Fm(n,e){let t=H_(n);e.validator!==null?n.setValidators(D_(t,e.validator)):typeof t=="function"&&n.setValidators([t]);let r=z_(n);e.asyncValidator!==null?n.setAsyncValidators(D_(r,e.asyncValidator)):typeof r=="function"&&n.setAsyncValidators([r]);let i=()=>n.updateValueAndValidity();oc(e._rawValidators,i),oc(e._rawAsyncValidators,i)}function ac(n,e){let t=!1;if(n!==null){if(e.validator!==null){let i=H_(n);if(Array.isArray(i)&&i.length>0){let o=i.filter(a=>a!==e.validator);o.length!==i.length&&(t=!0,n.setValidators(o))}}if(e.asyncValidator!==null){let i=z_(n);if(Array.isArray(i)&&i.length>0){let o=i.filter(a=>a!==e.asyncValidator);o.length!==i.length&&(t=!0,n.setAsyncValidators(o))}}}let r=()=>{};return oc(e._rawValidators,r),oc(e._rawAsyncValidators,r),t}function Q_(n,e){n==null,Fm(n,e)}function uM(n,e){return ac(n,e)}function fM(n){return Object.getPrototypeOf(n.constructor)===qk}function J_(n,e){n._syncPendingControls(),e.forEach(t=>{let r=t.control;r.updateOn==="submit"&&r._pendingChange&&(t.viewToModelUpdate(r._pendingValue),r._pendingChange=!1)})}function Pm(n,e){if(!e)return null;Array.isArray(e);let t,r,i;return e.forEach(o=>{o.constructor===T_?t=o:fM(o)?r=o:i=o}),i||r||t||null}function mM(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var pM=(()=>{class n{_validator=Jl;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=L(void 0);ngOnChanges(t){if(this.inputName in t){let r=this.normalizeInput(t[this.inputName].currentValue),i=this.enabled(r);this.enabledReactive.set(i),this._validator=i?this.createValidator(r):Jl,this._onChange?.()}}validate(t){return this._validator(t)}registerOnValidatorChange(t){this._onChange=t}enabled(t){return t!=null}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,features:[Qe]})}return n})();var hM={provide:Kr,useExisting:ft(()=>ex),multi:!0};var ex=(()=>{class n extends pM{required;inputName="required";normalizeInput=K;createValidator=t=>R_;enabled(t){return t}static \u0275fac=(()=>{let t;return function(i){return(t||(t=wn(n)))(i||n)}})();static \u0275dir=W({type:n,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(r,i){r&2&&we("required",i._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[Ae([hM]),_t]})}return n})();var nr=class extends tc{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;customControlHost;userOnReset;resetSubscription;set onReset(e){this.userOnReset=e,this.subscribeToReset(this.control)}subscribeToReset(e){this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,e&&this.userOnReset&&(this.resetSubscription=e.events.subscribe(t=>{if(!(t instanceof aa)||this.control!==e)return;let r=e.value;this.customControlBindings&&this.customControlHost&&(this.discardPendingCustomValue(e),this.customControlBindings.value=r,this.customControlHost.setCustomControlModelInput(r)),this.userOnReset?.(r)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this.isCustomControlBased?null:this._selectedValueAccessor??=Pm(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(e,t,r){if(super(),this.injector=e,this.renderer=t,this.rawValueAccessors=r,r?.length)try{this.valueAccessor=this.selectedValueAccessor}catch{}this.injector?.get(Ne)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let e=this.control,t=this.injector?.get(at);if(!e||!t)return;Fm(e,this);let r=t.markForCheck.bind(t);if(this.subscription=new ne,this.subscription.add(()=>this.discardPendingCustomValue(e)),typeof e.registerOnChange=="function"){let i=(o,a)=>{this.discardPendingCustomValue(e),a&&this.viewToModelUpdate(o),r()};e.registerOnChange(i),this.subscription.add(()=>e._unregisterOnChange(i))}this.subscription.add(e.valueChanges.subscribe(r)),this.subscription.add(e.statusChanges.subscribe(r)),this.subscribeToReset(e),this.parseErrorsValidator&&e.addValidators(this.parseErrorsValidator)}ngControlCreate(e){!e.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!e.customControl||(this.isCustomControlBased=!0,this.customControlHost=e,this.valueAccessor=null,this._selectedValueAccessor=null,e.listenToCustomControlModel(i=>{let o=this.control;o&&(o._pendingValue=i,o._pendingChange=!0,o._pendingDirty=!0,this.pendingCustomValue=i,this.hasPendingCustomValue=!0,o.updateOn==="change"&&this.updateControlFromCustom(o))}),e.listenToCustomControlOutput("touch",()=>{let i=this.control;i&&(i._pendingTouched=!0,i.updateOn==="blur"&&i._pendingChange&&this.updateControlFromCustom(i),i.updateOn!=="submit"&&i.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=Om(e.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(i=>i instanceof ex))}updateControlFromCustom(e){let t=e._pendingValue;e._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=t),e._pendingDirty&&e.markAsDirty(),e.setValue(t,{emitModelToViewChange:!1}),this.viewToModelUpdate(e.value)}discardPendingCustomValue(e){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),e._pendingValue=e.value,e._pendingChange=!1,e._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(e){if(!this.isCustomControlBased)return;let t=this.control,r=this.customControlBindings;if(!t||!r)return;this.hasPendingCustomValue&&!t._pendingChange&&(r.value=this.pendingCustomValue,this.clearPendingCustomValue()),t._status(),t._errors(),Object.is(r.value,t.value)||(this.discardPendingCustomValue(t),r.value=t.value,e.setCustomControlModelInput(t.value)),this.bindControlProperty(e,r,"touched",t.touched),this.bindControlProperty(e,r,"dirty",t.dirty),this.bindControlProperty(e,r,"valid",t.valid),this.bindControlProperty(e,r,"invalid",t.invalid),this.bindControlProperty(e,r,"pending",t.pending),this.bindControlProperty(e,r,"disabled",t.disabled);let i=this.requiredValidatorViaDi;if(i){let a=this.isRequired;e.setInputOnDirectives("required",a,(s,l)=>l!==i&&s!==a)}else this.bindControlProperty(e,r,"required",this.isRequired);let o=t.errors;if(r.errors!==o){r.errors=o;let a=this._convertErrors(o);e.setInputOnDirectives("errors",a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(e,t,r,i){if(t[r]===i)return;t[r]=i;let o=e.setInputOnDirectives(r,i);this.isNativeFormElement&&!o&&(r==="disabled"||r==="required")&&this.renderer&&ca(this.renderer,e.nativeElement,r,i)}_convertErrors(e){if(e===null)return[];let t=this.control;return Object.entries(e).map(([r,i])=>new Mm({context:i,kind:r,control:t}))}setParseErrorSource(e){if(e===void 0)return;let t=null,r=E(()=>{let i=e();return i.length===0?null:i.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=()=>(t=D(r),t),Fe(()=>{let i=r();i!==t&&(t=i,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(at)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(e){this.parseErrorsValidator&&(e?.removeValidators(this.parseErrorsValidator),e?.updateValueAndValidity({emitEvent:!1}))}};var sa=class extends ic{constructor(e,t,r){super(U_(t),$_(r,t)),this.controls=e,this._initObservables(),this._setUpdateStrategy(t),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(e,t){let r=this._find(e);return r||(this.controls[e]=t,t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange),t)}addControl(e,t,r={}){this.registerControl(e,t),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}removeControl(e,t={}){let r=this._find(e);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[e],this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}setControl(e,t,r={}){let i=this._find(e);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[e],t&&this.registerControl(e,t),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}contains(e){return this._find(e)?.enabled===!0}setValue(e,t={}){D(()=>{cM(this,!0,e),Object.keys(e).forEach(r=>{lM(this,!0,r),this.controls[r].setValue(e[r],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t)})}patchValue(e,t={}){e!=null&&(Object.keys(e).forEach(r=>{let i=this._find(r);i&&i.patchValue(e[r],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t))}reset(e={},t={}){this._forEachChild((r,i)=>{r.reset(e?e[i]:null,q(C({},t),{onlySelf:!0}))}),this._updatePristine(t,this),this._updateTouched(t,this),this.updateValueAndValidity(t),t?.emitEvent!==!1&&this._events.next(new aa(this))}getRawValue(){return this._reduceChildren({},(e,t,r)=>(e[r]=t.getRawValue(),e))}_syncPendingControls(){let e=this._reduceChildren(!1,(t,r)=>r._syncPendingControls()?!0:t);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){Object.keys(this.controls).forEach(t=>{let r=this.controls[t];r&&e(r,t)})}_setUpControls(){this._forEachChild(e=>{e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(e){for(let[t,r]of Object.entries(this.controls))if(this.contains(t)&&e(r))return!0;return!1}_reduceValue(){let e={};return this._reduceChildren(e,(t,r,i)=>((r.enabled||this.disabled)&&(t[i]=r.value),t))}_reduceChildren(e,t){let r=e;return this._forEachChild((i,o)=>{r=t(r,i,o)}),r}_allControlsDisabled(){for(let e of Object.keys(this.controls))if(this.controls[e].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(e){return q_(this.controls,e)?this.controls[e]:null}};var gM={provide:Hi,useExisting:ft(()=>da)},ra=Promise.resolve(),da=(()=>{class n extends Hi{callSetDisabledState;get submitted(){return D(this.submittedReactive)}_submitted=E(()=>this.submittedReactive());submittedReactive=L(!1);_directives=new Set;form;ngSubmit=new ee;options;constructor(t,r,i){super(),this.callSetDisabledState=i,this.form=new sa({},Am(t),Rm(r))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(t){ra.then(()=>{let r=this._findContainer(t.path);t.control=r.registerControl(t.name,t.control),t._setupWithForm(this.callSetDisabledState),t.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(t)})}getControl(t){return this.form.get(t.path)}removeControl(t){ra.then(()=>{this._findContainer(t.path)?.removeControl(t.name),this._directives.delete(t)})}addFormGroup(t){ra.then(()=>{let r=this._findContainer(t.path),i=new sa({});Q_(i,t),r.registerControl(t.name,i),i.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(t){ra.then(()=>{this._findContainer(t.path)?.removeControl?.(t.name)})}getFormGroup(t){return this.form.get(t.path)}updateModel(t,r){ra.then(()=>{this.form.get(t.path).setValue(r)})}setValue(t){this.control.setValue(t)}onSubmit(t){return this.submittedReactive.set(!0),J_(this.form,this._directives),this.ngSubmit.emit(t),this.form._events.next(new rc(this.control)),t?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(t=void 0){this.form.reset(t),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(t){return t.pop(),t.length?this.form.get(t):this.form}static \u0275fac=function(r){return new(r||n)(Be(Kr,10),Be(A_,10),Be(X_,8))};static \u0275dir=W({type:n,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(r,i){r&1&&De("submit",function(a){return i.onSubmit(a)})("reset",function(){return i.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Ae([gM]),_t]})}return n})();function k_(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function M_(n){return typeof n=="object"&&n!==null&&Object.keys(n).length===2&&"value"in n&&"disabled"in n}var bM=class extends ic{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(e=null,t,r){super(U_(t),$_(r,t)),this._applyFormState(e),this._setUpdateStrategy(t),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),sc(t)&&(t.nonNullable||t.initialValueIsDefault)&&(M_(e)?this.defaultValue=e.value:this.defaultValue=e)}setValue(e,t={}){D(()=>{this.value=this._pendingValue=e,this._onChange.length&&t.emitModelToViewChange!==!1&&this._onChange.forEach(r=>r(this.value,t.emitViewToModelChange!==!1)),this.updateValueAndValidity(t)})}patchValue(e,t={}){this.setValue(e,t)}reset(e=this.defaultValue,t={}){this._applyFormState(e),this.markAsPristine(t),this.markAsUntouched(t),this.setValue(this.value,t),t.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,t?.emitEvent!==!1&&this._events.next(new aa(this))}_updateValue(){}_anyControls(e){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(e){this._onChange.push(e)}_unregisterOnChange(e){k_(this._onChange,e)}registerOnDisabledChange(e){this._onDisabledChange.push(e)}_unregisterOnDisabledChange(e){k_(this._onDisabledChange,e)}_forEachChild(e){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(e){M_(e)?(this.value=this._pendingValue=e.value,e.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=e}};var yM=n=>n instanceof bM;var vM=(()=>{class n extends Hi{callSetDisabledState;get submitted(){return D(this._submittedReactive)}set submitted(t){this._submittedReactive.set(t)}_submitted=E(()=>this._submittedReactive());_submittedReactive=L(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(t,r,i){super(),this.callSetDisabledState=i,this._setValidators(t),this._setAsyncValidators(r)}ngOnChanges(t){this.onChanges(t)}ngOnDestroy(){this.onDestroy()}onChanges(t){if(!this.form)throw new _(1052,!1);Object.hasOwn(t,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(ac(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(t){let r=this.form.get(t.path);if(!r)throw new _(-1055,!1);return t._setupWithForm(r,this.callSetDisabledState),r.updateValueAndValidity({emitEvent:!1}),this.directives.push(t),r}getControl(t){return this.form.get(t.path)}removeControl(t){I_(t.control||null,t,!1),mM(this.directives,t)}addFormGroup(t){this._setUpFormContainer(t)}removeFormGroup(t){this._cleanUpFormContainer(t)}getFormGroup(t){return this.form.get(t.path)}getFormArray(t){return this.form.get(t.path)}addFormArray(t){this._setUpFormContainer(t)}removeFormArray(t){this._cleanUpFormContainer(t)}updateModel(t,r){this.form.get(t.path).setValue(r)}onReset(){this.resetForm()}resetForm(t=void 0,r={}){this.form.reset(t,r),this._submittedReactive.set(!1)}onSubmit(t){return this.submitted=!0,J_(this.form,this.directives),this.ngSubmit.emit(t),this.form._events.next(new rc(this.control)),t?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(t=>{let r=t.control,i=this.form.get(t.path);r!==i&&(I_(r||null,t),yM(i)&&t._setupWithForm(i,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(t){let r=this.form.get(t.path);Q_(r,t),r.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(t){let r=this.form?.get(t.path);r&&uM(r,t)&&r.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Fm(this.form,this),this._oldForm&&ac(this._oldForm,this)}static \u0275fac=function(r){return new(r||n)(Be(Kr,10),Be(A_,10),Be(X_,8))};static \u0275dir=W({type:n,features:[_t,Qe]})}return n})(),_M={provide:Hi,useExisting:ft(()=>ua)},ua=(()=>{class n extends vM{form=null;ngSubmit=new ee;get control(){return this.form}static \u0275fac=(()=>{let t;return function(i){return(t||(t=wn(n)))(i||n)}})();static \u0275dir=W({type:n,selectors:[["","formGroup",""]],hostBindings:function(r,i){r&1&&De("submit",function(a){return i.onSubmit(a)})("reset",function(){return i.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Ae([_M]),_t]})}return n})();var Qm=Symbol("FIELD_TREE"),Lm=0;function xM(){return Lm}function rr(n,e){return(...t)=>{try{return Lm=e,n(...t)}finally{Lm=0}}}function CM(n){return!n}function tx(n){return n}function nn(n){return Array.isArray(n)}function cc(n){return(typeof n=="object"||typeof n=="function")&&n!=null}var Zr=Symbol(),bc=Symbol(),ma=class{predicates;fns=[];constructor(e){this.predicates=e}push(e){this.fns.push(nx(this.predicates,e))}mergeIn(e){let t=this.predicates?e.fns.map(r=>nx(this.predicates,r)):e.fns;this.fns.push(...t)}hasRules(){return this.fns.length>0}},dc=class extends ma{get defaultValue(){return!1}compute(e){return this.fns.some(t=>{let r=t(e);return r&&r!==bc})}},Ui=class n extends ma{ignore;static ignoreNull(e){return new n(e,t=>t===null)}constructor(e,t){super(e),this.ignore=t}get defaultValue(){return[]}compute(e){return this.fns.reduce((t,r)=>{let i=r(e);return i===void 0||i===bc?t:nn(i)?[...t,...this.ignore?i.filter(o=>!this.ignore(o)):i]:this.ignore&&this.ignore(i)?t:[...t,i]},[])}},Vm=class extends Ui{constructor(e){super(e,void 0)}},jm=class extends ma{key;get defaultValue(){return this.key.reducer.getInitial()}constructor(e,t){super(e),this.key=t}compute(e){if(this.fns.length===0)return this.key.reducer.getInitial();let t=this.key.reducer.getInitial();for(let r=0;r<this.fns.length;r++){let i=this.fns[r](e);i!==bc&&(t=this.key.reducer.reduce(t,i))}return t}};function nx(n,e){return n.length===0?e:t=>{for(let r of n){let i=t.stateOf(r.path),o=D(i.structure.pathKeys).length-r.depth;for(let a=0;a<o;a++)i=i.structure.parent;if(!r.fn(i.context))return bc}return e(t)}}var $i=class{predicates;hidden;disabledReasons;readonly;syncErrors;syncTreeErrors;asyncErrors;metadata=new Map;constructor(e){this.predicates=e,this.hidden=new dc(e),this.disabledReasons=new Vm(e),this.readonly=new dc(e),this.syncErrors=Ui.ignoreNull(e),this.syncTreeErrors=Ui.ignoreNull(e),this.asyncErrors=Ui.ignoreNull(e)}hasAnyLogic(){return this.hidden.hasRules()||this.disabledReasons.hasRules()||this.readonly.hasRules()||this.syncErrors.hasRules()||this.syncTreeErrors.hasRules()||this.asyncErrors.hasRules()||this.metadata.size>0}hasMetadata(e){return this.metadata.has(e)}hasMetadataKeys(){return this.metadata.size>0}getMetadataKeys(){return this.metadata.keys()}getMetadata(e){return this.metadata.has(e)||this.metadata.set(e,new jm(this.predicates,e)),this.metadata.get(e)}mergeIn(e){this.hidden.mergeIn(e.hidden),this.disabledReasons.mergeIn(e.disabledReasons),this.readonly.mergeIn(e.readonly),this.syncErrors.mergeIn(e.syncErrors),this.syncTreeErrors.mergeIn(e.syncTreeErrors),this.asyncErrors.mergeIn(e.asyncErrors);for(let t of e.getMetadataKeys()){let r=e.metadata.get(t);this.getMetadata(t).mergeIn(r)}}},uc=class{depth;constructor(e){this.depth=e}build(){return new fc(this,[],0)}},Gi=class n extends uc{constructor(e){super(e)}current;all=[];addHiddenRule(e){this.getCurrent().addHiddenRule(e)}addDisabledReasonRule(e){this.getCurrent().addDisabledReasonRule(e)}addReadonlyRule(e){this.getCurrent().addReadonlyRule(e)}addSyncErrorRule(e){this.getCurrent().addSyncErrorRule(e)}addSyncTreeErrorRule(e){this.getCurrent().addSyncTreeErrorRule(e)}addAsyncErrorRule(e){this.getCurrent().addAsyncErrorRule(e)}addMetadataRule(e,t){this.getCurrent().addMetadataRule(e,t)}getChild(e){if(e===Zr){let t=this.getCurrent().children;t.size>(t.has(Zr)?1:0)&&(this.current=void 0)}return this.getCurrent().getChild(e)}hasLogic(e){return this===e?!0:this.all.some(({builder:t})=>t.hasLogic(e))}hasRules(){return this.all.length>0}anyChildHasLogic(){return this.all.some(({builder:e})=>e.anyChildHasLogic())}mergeIn(e,t){t?this.all.push({builder:e,predicate:{fn:rr(t.fn,this.depth),path:t.path}}):this.all.push({builder:e}),this.current=void 0}getCurrent(){return this.current===void 0&&(this.current=new pa(this.depth),this.all.push({builder:this.current})),this.current}static newRoot(){return new n(0)}},pa=class extends uc{logic=new $i([]);children=new Map;constructor(e){super(e)}addHiddenRule(e){this.logic.hidden.push(rr(e,this.depth))}addDisabledReasonRule(e){this.logic.disabledReasons.push(rr(e,this.depth))}addReadonlyRule(e){this.logic.readonly.push(rr(e,this.depth))}addSyncErrorRule(e){this.logic.syncErrors.push(rr(e,this.depth))}addSyncTreeErrorRule(e){this.logic.syncTreeErrors.push(rr(e,this.depth))}addAsyncErrorRule(e){this.logic.asyncErrors.push(rr(e,this.depth))}addMetadataRule(e,t){this.logic.getMetadata(e).push(rr(t,this.depth))}getChild(e){return this.children.has(e)||this.children.set(e,new Gi(this.depth+1)),this.children.get(e)}hasLogic(e){return this===e}hasRules(){return this.logic.hasAnyLogic()||this.children.size>0}anyChildHasLogic(){for(let e of this.children.values())if(e.hasRules())return!0;return!1}},fc=class n{builder;predicates;depth;logic;constructor(e,t,r){this.builder=e,this.predicates=t,this.depth=r,this.logic=e?wM(e,t,r):new $i([])}getChild(e){let t=this.builder?ox(this.builder,e):[];if(t.length===0)return new n(void 0,[],this.depth+1);if(t.length===1){let{builder:r,predicates:i}=t[0];return new n(r,[...this.predicates,...i.map(o=>Hm(o,this.depth))],this.depth+1)}else{let r=t.map(({builder:i,predicates:o})=>new n(i,[...this.predicates,...o.map(a=>Hm(a,this.depth))],this.depth+1));return new Bm(r)}}hasLogic(e){return this.builder?this.builder.hasLogic(e):!1}hasRules(){return this.builder?this.builder.hasRules():!1}anyChildHasLogic(){return this.builder?this.builder.anyChildHasLogic():!1}},Bm=class n{all;logic;constructor(e){this.all=e,this.logic=new $i([]);for(let t of e)this.logic.mergeIn(t.logic)}getChild(e){return new n(this.all.flatMap(t=>t.getChild(e)))}hasLogic(e){return this.all.some(t=>t.hasLogic(e))}hasRules(){return this.all.some(e=>e.hasRules())}anyChildHasLogic(){return this.all.some(e=>e.anyChildHasLogic())}};function ox(n,e){if(n instanceof Gi)return n.all.flatMap(({builder:t,predicate:r})=>{let i=ox(t,e);return r?i.map(({builder:o,predicates:a})=>({builder:o,predicates:[...a,r]})):i});if(n instanceof pa)return[...e!==Zr&&n.children.has(Zr)?[{builder:n.getChild(Zr),predicates:[]}]:[],...n.children.has(e)?[{builder:n.getChild(e),predicates:[]}]:[]];throw new _(1909,!1)}function wM(n,e,t){let r=new $i(e);if(n instanceof Gi){let i=n.all.map(({builder:o,predicate:a})=>new fc(o,a?[...e,Hm(a,t)]:e,t));for(let o of i)r.mergeIn(o.logic)}else if(n instanceof pa)r.mergeIn(n.logic);else throw new _(1909,!1);return r}function Hm(n,e){return q(C({},n),{depth:e})}var ax=Symbol("PATH"),Nn=class n{keys;parent;keyInParent;root;children=new Map;fieldPathProxy=new Proxy(this,DM);logicBuilder;constructor(e,t,r,i){this.keys=e,this.parent=r,this.keyInParent=i,this.root=t??this,r||(this.logicBuilder=Gi.newRoot())}get builder(){return this.logicBuilder?this.logicBuilder:this.parent.builder.getChild(this.keyInParent)}getChild(e){return this.children.has(e)||this.children.set(e,new n([...this.keys,e],this.root,this,e)),this.children.get(e)}mergeIn(e,t){let r=e.compile();this.builder.mergeIn(r.builder,t)}static unwrapFieldPath(e){return e[ax]}static newRoot(){return new n([],void 0,void 0,void 0)}},DM={get(n,e){return e===ax?n:n.getChild(e).fieldPathProxy}},lc,fa=new Map,mc=class n{schemaFn;constructor(e){this.schemaFn=e}compile(){if(fa.has(this))return fa.get(this);let e=Nn.newRoot();fa.set(this,e);let t=lc;try{lc=e,this.schemaFn(e.fieldPathProxy)}finally{lc=t}return e}static create(e){return e instanceof n?e:new n(e)}static rootCompile(e){try{return fa.clear(),e===void 0?Nn.newRoot():e instanceof n?e.compile():new n(e).compile()}finally{fa.clear()}}};function EM(n){return n instanceof mc||typeof n=="function"}function Jm(n){if(lc!==Nn.unwrapFieldPath(n).root)throw new _(1908,!1)}function Wi(n,e,t){return Jm(n),Nn.unwrapFieldPath(n).builder.addMetadataRule(e,t),e}var Xr={list(){return{reduce:(n,e)=>e===void 0?n:[...n,e],getInitial:()=>[]}},min(){return{reduce:(n,e)=>e===void 0||Number.isNaN(Number(e))?n:n===void 0||e<n?e:n,getInitial:()=>{}}},max(){return{reduce:(n,e)=>e===void 0||Number.isNaN(Number(e))?n:n===void 0||e>n?e:n,getInitial:()=>{}}},or(){return{reduce:(n,e)=>n||e,getInitial:()=>!1}},and(){return{reduce:(n,e)=>n&&e,getInitial:()=>!0}},override:SM};function SM(n){return{reduce:(e,t)=>t,getInitial:()=>n?.()}}var ep=Symbol("IS_ASYNC_VALIDATION_RESOURCE"),pc=class{reducer;create;brand;[ep];constructor(e,t){this.reducer=e,this.create=t}};function rn(n){return new pc(n??Xr.override())}function tp(){return rn()}var np=rn(Xr.or()),rp=tp();var ip=rn(Xr.max()),sx=tp();var lx=rn(Xr.max()),cx=rn(Xr.min()),dx=rn(Xr.list());function st(n,e){if(n===e)return!0;if(!n||!e||n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(!Object.is(n[t],e[t]))return!1;return!0}function IM(n){return n.errors().length>0?"invalid":n.pending()?"unknown":"valid"}var zm=class{node;constructor(e){this.node=e}rawSyncTreeErrors=E(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncTreeErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawSyncTreeErrors()??[]],{equal:st});syncErrors=E(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncErrors.compute(this.node.context),...this.syncTreeErrors(),...kM(this.node.submitState.submissionErrors())],{equal:st});syncValid=E(()=>this.shouldSkipValidation()?!0:this.node.structure.reduceChildren(this.syncErrors().length===0,(e,t)=>t&&e.validationState.syncValid(),CM));syncTreeErrors=E(()=>this.rawSyncTreeErrors().filter(e=>e.fieldTree===this.node.fieldTree),{equal:st});rawAsyncErrors=E(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.asyncErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawAsyncErrors()??[]],{equal:st});asyncErrors=E(()=>this.shouldSkipValidation()?[]:this.rawAsyncErrors().filter(e=>e==="pending"||e.fieldTree===this.node.fieldTree),{equal:st});parseErrors=E(()=>this.node.formFieldBindings().flatMap(e=>e.parseErrors()),{equal:st});errors=E(()=>[...this.parseErrors(),...this.syncErrors(),...this.asyncErrors().filter(e=>e!=="pending")],{equal:st});errorSummary=E(()=>{let e=this.node.structure.reduceChildren(this.errors(),(t,r)=>[...r,...t.errorSummary()]);return D(()=>e.sort(MM)),e},{equal:st});pending=E(()=>this.node.structure.reduceChildren(this.asyncErrors().includes("pending"),(e,t)=>t||e.validationState.pending()));status=E(()=>{if(this.shouldSkipValidation())return"valid";let e=IM(this);return this.node.structure.reduceChildren(e,(t,r)=>r==="invalid"||t.validationState.status()==="invalid"?"invalid":r==="unknown"||t.validationState.status()==="unknown"?"unknown":"valid",t=>t==="invalid")});valid=E(()=>this.status()==="valid");invalid=E(()=>this.status()==="invalid");shouldSkipValidation=E(()=>this.node.hidden()||this.node.disabled()||this.node.readonly()||this.node.structure.isOrphaned())};function kM(n){return n===void 0?[]:nn(n)?n:[n]}function op(n,e){if(nn(n))for(let t of n)t.fieldTree??=e;else n&&(n.fieldTree??=e);return n}function rx(n){return n.formField?n.formField.element:n.fieldTree().formFieldBindings().reduce((e,t)=>!e||!t.element?e??t.element:e.compareDocumentPosition(t.element)&Node.DOCUMENT_POSITION_PRECEDING?t.element:e,void 0)}function MM(n,e){let t=rx(n),r=rx(e);return t===r?0:t===void 0||r===void 0?t===void 0?1:-1:t.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_PRECEDING?1:-1}var Um=rn(),$m=class{node;cache=new WeakMap;constructor(e){this.node=e,this.fieldTreeOf=this.fieldTreeOf.bind(this),this.stateOf=this.stateOf.bind(this)}resolve(e){if(!this.cache.has(e)){let t=E(()=>{let r=Nn.unwrapFieldPath(e),i=this.node,o=xM();for(;o>0||!i.structure.logic.hasLogic(r.root.builder);)if(o--,i=i.structure.parent,i===void 0)throw new _(1900,!1);for(let a of r.keys)if(i=i.structure.getChild(a),i===void 0)throw new _(1901,!1);return i.fieldTree});this.cache.set(e,t)}return this.cache.get(e)()}get fieldTree(){return this.node.fieldProxy}get state(){return this.node}get value(){return this.node.structure.value}get key(){return this.node.structure.keyInParent}get pathKeys(){return this.node.structure.pathKeys}index=E(()=>{let e=this.key();if(!nn(D(this.node.structure.parent.value)))throw new _(1906,!1);return Number(e)});fieldTreeOf(e){return this.resolve(e)}stateOf(e){return this.resolve(e)()}valueOf=e=>{let t=this.resolve(e)().value();if(W_(t))throw new _(1907,!1);return t}},Gm=class{node;metadata=new Map;constructor(e){this.node=e}runMetadataCreateLifecycle(){if(!this.node.logicNode.logic.hasMetadataKeys())return;let e=sm();e&&Tl(!1);try{D(()=>{for(let t of this.node.logicNode.logic.getMetadataKeys())t.create&&Nt(this.node.structure.injector,()=>{let r=this.node.logicNode.logic.getMetadata(t),i=t.create(this.node,E(()=>r.compute(this.node.context)));this.metadata.set(t,i)})})}finally{e&&Tl(!0)}}get(e){if(this.has(e)&&!this.metadata.has(e)){if(e.create)throw new _(1912,!1);let t=this.node.logicNode.logic.getMetadata(e);this.metadata.set(e,E(()=>t.compute(this.node.context)))}return this.metadata.get(e)}has(e){return this.node.logicNode.logic.hasMetadata(e)}},NM={get(n,e,t){if(e===Qm)return!0;let r=n(),i=r.structure.getChild(e);if(i!==void 0)return i.fieldTree;let o=D(r.value);if(nn(o)){if(e==="length")return r.value().length;if(e===Symbol.iterator)return()=>(r.value(),Array.prototype[Symbol.iterator].apply(r.fieldTree))}if(cc(o)&&e===Symbol.iterator)return function*(){for(let a in t)yield[a,t[a]]}},getOwnPropertyDescriptor(n,e){let t=D(n().value),r=Reflect.getOwnPropertyDescriptor(t,e);return r&&!r.configurable&&(r.configurable=!0),r},ownKeys(n){let e=D(n().value);return typeof e=="object"&&e!==null?Reflect.ownKeys(e):[]}};function TM(n,e){let t=E(()=>n()[e()]);return t[pe]=n[pe],t.set=r=>{Object.is(D(t),r)||n.update(i=>AM(i,r,e()))},t.update=r=>{t.set(r(D(t)))},t.asReadonly=()=>t,t}function AM(n,e,t){if(nn(n)){let r=[...n];return r[t]=e,r}else return q(C({},n),{[t]:e})}var zi=Symbol(""),ux=E(()=>!1),hc=class{logic;node;createChildNode;identitySymbol=Symbol();_injector=void 0;_anyChildHasLogic;get injector(){return this._injector??=U.create({providers:[],parent:this.fieldManager.injector}),this._injector}constructor(e,t,r){this.logic=e,this.node=t,this.createChildNode=r}children(){this.ensureChildrenMap();let e=this.childrenMap();return e===void 0?[]:Array.from(e.byPropertyKey.values()).map(t=>D(t.reader))}materializedChildren(){let e=this.childrenMap();return e===void 0?[]:Array.from(e.byPropertyKey.values()).map(t=>t.node)}_areChildrenMaterialized(){return D(this.childrenMap)!==void 0}ensureChildrenMap(){this._areChildrenMaterialized()||D(()=>{this.childrenMap.update(e=>this.computeChildrenMap(this.value(),e,!0))})}getChild(e){this.ensureChildrenMap();let t=e.toString(),r=D(this.childrenMap)?.byPropertyKey.get(t)?.reader;return r||(r=this.createReader(t)),r()}reduceChildren(e,t,r){let i=this.childrenMap();if(!i)return e;let o=e;for(let a of i.byPropertyKey.values()){if(r?.(o))break;o=t(D(a.reader),o)}return o}destroy(){this._injector?.destroy()}createKeyOrOrphanSignals(e,t,r){if(e==="root")return{keyInParent:fx,isOrphaned:ux};let i=this.parent,o=r,a=E(()=>{if(i.structure.isOrphaned())return zi;let c=i.structure.childrenMap();if(!c)return zi;let d=c.byPropertyKey.get(o);if(d&&d.node===this.node)return o;if(t===void 0)return zi;for(let[u,p]of c.byPropertyKey)if(p.node===this.node)return o=u;return zi}),s=E(()=>a()===zi);return{keyInParent:E(()=>{let c=a();if(c===zi)throw t===void 0?new _(-1902,!1):new _(1904,!1);return c}),isOrphaned:s}}createChildrenMap(){return Jn({source:this.value,computation:(e,t)=>this.computeChildrenMap(e,t?.value,!1)})}computeChildrenMap(e,t,r){if(!cc(e)||!r&&t===void 0&&!(this._anyChildHasLogic??=this.logic.anyChildHasLogic()))return;t??={byPropertyKey:new Map};let i,o=nn(e);t!==void 0&&(o?i=OM(t,e,this.identitySymbol):i=FM(t,e));for(let a of Object.keys(e)){let s,l=e[a];if(l===void 0){t.byPropertyKey.has(a)&&(i??=C({},t),i.byPropertyKey.delete(a));continue}o&&cc(l)&&!nn(l)&&(s=l[this.identitySymbol]??=Symbol(""));let c;s&&(t.byTrackingKey?.has(s)||(i??=C({},t),i.byTrackingKey??=new Map,i.byTrackingKey.set(s,this.createChildNode(a,s,o))),c=(i??t).byTrackingKey.get(s));let d=t.byPropertyKey.get(a);d===void 0?(i??=C({},t),i.byPropertyKey.set(a,{reader:this.createReader(a),node:c??this.createChildNode(a,s,o)})):c&&c!==d.node&&(i??=C({},t),d.node=c)}return i??t}createReader(e){return E(()=>this.childrenMap()?.byPropertyKey.get(e)?.node)}},Wm=class extends hc{fieldManager;value;get parent(){}get root(){return this.node}get pathKeys(){return RM}get keyInParent(){return fx}isOrphaned=ux;childrenMap;constructor(e,t,r,i,o){super(t,e,o),this.fieldManager=r,this.value=i,this.childrenMap=this.createChildrenMap()}},qm=class extends hc{logic;parent;root;pathKeys;keyInParent;value;childrenMap;isOrphaned;get fieldManager(){return this.root.structure.fieldManager}constructor(e,t,r,i,o,a){super(t,e,a),this.logic=t,this.parent=r,this.root=this.parent.structure.root;let s=this.createKeyOrOrphanSignals("child",i,o);this.isOrphaned=s.isOrphaned,this.keyInParent=s.keyInParent,this.pathKeys=E(()=>[...r.structure.pathKeys(),this.keyInParent()]),this.value=TM(this.parent.structure.value,this.keyInParent),this.childrenMap=this.createChildrenMap(),this.fieldManager.structures.add(this)}};var RM=E(()=>[]),fx=E(()=>{throw new _(1905,!1)});function OM(n,e,t){let r,i=new Set(n.byPropertyKey.keys()),o=n.byTrackingKey&&new Set(n.byTrackingKey.keys());for(let a=0;a<e.length;a++){let s=e[a];i.delete(a.toString()),o&&cc(s)&&Object.hasOwn(s,t)&&o.delete(s[t])}if(i.size>0){r??=C({},n);for(let a of i)r.byPropertyKey.delete(a)}if(o&&o.size>0){r??=C({},n);for(let a of o)r.byTrackingKey.delete(a)}return r}function FM(n,e){let t;for(let r of n.byPropertyKey.keys())Object.hasOwn(e,r)||(t??=C({},n),t.byPropertyKey.delete(r));return t}var Ym=class{node;selfSubmitting=L(!1);submissionErrors;constructor(e){this.node=e,this.submissionErrors=Jn({source:this.node.structure.value,computation:()=>[]})}submitting=E(()=>this.selfSubmitting()||(this.node.structure.parent?.submitting()??!1))},ha=class{structure;validationState;metadataState;nodeState;submitState;fieldAdapter;controlValue;_context=void 0;get context(){return this._context??=new $m(this)}fieldProxy=new Proxy(()=>this,NM);pathNode;constructor(e){this.pathNode=e.pathNode,this.fieldAdapter=e.fieldAdapter,this.structure=this.fieldAdapter.createStructure(this,e),this.validationState=this.fieldAdapter.createValidationState(this,e),this.nodeState=this.fieldAdapter.createNodeState(this,e),this.metadataState=new Gm(this),this.submitState=new Ym(this),this.controlValue=this.controlValueSignal(),this.metadataState.runMetadataCreateLifecycle()}focusBoundControl(e){this.getBindingForFocus()?.focus(e)}getBindingForFocus(){let e=this.formFieldBindings().filter(t=>t.focus!==void 0).reduce(ix,void 0);return e||this.structure.children().map(t=>t.getBindingForFocus()).reduce(ix,void 0)}pendingSync=Jn({source:()=>this.value(),computation:(e,t)=>{t?.value?.abort()}});get fieldTree(){return this.fieldProxy}get logicNode(){return this.structure.logic}get value(){return this.structure.value}get keyInParent(){return this.structure.keyInParent}get errors(){return this.validationState.errors}get parseErrors(){return this.validationState.parseErrors}get errorSummary(){return this.validationState.errorSummary}get pending(){return this.validationState.pending}get valid(){return this.validationState.valid}get invalid(){return this.validationState.invalid}get dirty(){return this.nodeState.dirty}get touched(){return this.nodeState.touched}get disabled(){return this.nodeState.disabled}get disabledReasons(){return this.nodeState.disabledReasons}get hidden(){return this.nodeState.hidden}get readonly(){return this.nodeState.readonly}get formFieldBindings(){return this.nodeState.formFieldBindings}get submitting(){return this.submitState.submitting}get name(){return this.nodeState.name}get max(){let e=this.metadata(sx)?.();return e?this.metadata(e):void 0}get maxLength(){return this.metadata(cx)}get min(){let e=this.metadata(rp)?.();return e?this.metadata(e):void 0}get minLength(){return this.metadata(lx)}get pattern(){return this.metadata(dx)??PM}get required(){return this.metadata(np)??LM}metadata(e){return this.metadataState.get(e)}getError(e){return this.errors().find(t=>t.kind===e)}hasMetadata(e){return this.metadataState.has(e)}markAsTouched(e){this.structure.isOrphaned()||D(()=>{this.markAsTouchedInternal(e)})}markAsTouchedInternal(e){if(this.structure.isOrphaned())return;let t=this.validationState.shouldSkipValidation();if(t||this.nodeState.markAsTouched(),this.flushSync(),e?.skipDescendants)return;let r=t?this.structure.materializedChildren():this.structure.children();for(let i of r)i.markAsTouchedInternal()}markAsDirty(){this.nodeState.markAsDirty()}markAsPristine(){this.nodeState.markAsPristine()}markAsUntouched(){this.nodeState.markAsUntouched()}reset(e){D(()=>this._reset(e))}_reset(e){this.pendingSync()?.abort(),e!==void 0&&this.value.set(e),this.controlValue.rawSet(this.value()),this.nodeState.markAsUntouched(),this.nodeState.markAsPristine();for(let t of this.formFieldBindings())t.reset();for(let t of this.structure.materializedChildren())t._reset()}reloadValidation(){D(()=>this._reloadValidation())}_reloadValidation(){let e=this.logicNode.logic.getMetadataKeys();for(let t of e)t[ep]&&this.metadata(t).reload?.();for(let t of this.structure.children())t._reloadValidation()}controlValueSignal(){let e=Jn(this.value);e.rawSet=e.set,e.set=r=>{e.rawSet(r),this.markAsDirty(),this.debounceSync()};let t=e.update;return e.update=r=>{t(r),this.markAsDirty(),this.debounceSync()},e}sync(){this.value.set(this.controlValue())}flushSync(){let e=this.pendingSync();e&&!e.signal.aborted&&(e.abort(),this.sync())}async debounceSync(){let e=D(()=>(this.pendingSync()?.abort(),this.nodeState.debouncer()));if(e){let t=new AbortController,r=e(t.signal);if(r&&(this.pendingSync.set(t),await r,t.signal.aborted))return}this.structure.isOrphaned()||this.sync()}static newRoot(e,t,r,i){return i.newRoot(e,t,r,i)}createStructure(e){return e.kind==="root"?new Wm(this,e.logic,e.fieldManager,e.value,this.newChild.bind(this)):new qm(this,e.logic,e.parent,e.identityInParent,e.initialKeyInParent,this.newChild.bind(this))}newChild(e,t,r){let i,o;return r?(i=this.pathNode.getChild(Zr),o=this.structure.logic.getChild(Zr)):(i=this.pathNode.getChild(e),o=this.structure.logic.getChild(e)),this.fieldAdapter.newChild({kind:"child",parent:this,pathNode:i,logic:o,initialKeyInParent:e,identityInParent:t,fieldAdapter:this.fieldAdapter})}},PM=E(()=>[]),LM=E(()=>!1);function ix(n,e){return n?e&&n.element.compareDocumentPosition(e.element)&Node.DOCUMENT_POSITION_PRECEDING?e:n:e}var Km=class{node;selfTouched=L(!1);selfDirty=L(!1);markAsTouched(){this.selfTouched.set(!0)}markAsDirty(){this.selfDirty.set(!0)}markAsPristine(){this.selfDirty.set(!1)}markAsUntouched(){this.selfTouched.set(!1)}formFieldBindings=L([]);constructor(e){this.node=e}dirty=E(()=>{let e=this.selfDirty()&&!this.isNonInteractive();return this.node.structure.reduceChildren(e,(t,r)=>r||t.nodeState.dirty(),tx)});touched=E(()=>{let e=this.selfTouched()&&!this.isNonInteractive();return this.node.structure.reduceChildren(e,(t,r)=>r||t.nodeState.touched(),tx)});disabledReasons=E(()=>[...this.node.structure.parent?.nodeState.disabledReasons()??[],...this.node.logicNode.logic.disabledReasons.compute(this.node.context)],{equal:st});disabled=E(()=>!!this.disabledReasons().length);readonly=E(()=>(this.node.structure.parent?.nodeState.readonly()||this.node.logicNode.logic.readonly.compute(this.node.context))??!1);hidden=E(()=>(this.node.structure.parent?.nodeState.hidden()||this.node.logicNode.logic.hidden.compute(this.node.context))??!1);name=E(()=>{let e=this.node.structure.parent;return e?`${e.name()}.${this.node.structure.keyInParent()}`:this.node.structure.fieldManager.rootName});debouncer=E(()=>{if(this.node.logicNode.logic.hasMetadata(Um)){let t=this.node.logicNode.logic.getMetadata(Um).compute(this.node.context);if(t)return r=>t(this.node.context,r)}return this.node.structure.parent?.nodeState.debouncer?.()});isNonInteractive=E(()=>this.hidden()||this.disabled()||this.readonly())},Zm=class{newRoot(e,t,r,i){return new ha({kind:"root",fieldManager:e,value:t,pathNode:r,logic:r.builder.build(),fieldAdapter:i})}newChild(e){return new ha(e)}createNodeState(e){return new Km(e)}createValidationState(e){return new zm(e)}createStructure(e,t){return e.createStructure(t)}},Xm=class{injector;rootName;submitOptions;constructor(e,t,r){this.injector=e,this.rootName=t??`${this.injector.get(Yt)}.form${VM++}`,this.submitOptions=r}structures=new Set;createFieldManagementEffect(e){Fe(()=>{let t=new Set;this.markStructuresLive(e,t);for(let r of this.structures)t.has(r)||(this.structures.delete(r),D(()=>r.destroy()))},{injector:this.injector})}markStructuresLive(e,t){t.add(e);for(let r of e.materializedChildren())this.markStructuresLive(r.structure,t)}},VM=0,mx=new g("");function jM(n){let e=n[0],t,r;return EM(n[1])?(t=n[1],r=n[2]):r=n[1]&&n[2]?C(C({},n[1]),n[2]):n[1]??n[2],[e,t,r]}function ap(...n){let[e,t,r]=jM(n),i=r?.injector??m(U),o=Nt(i,()=>mc.rootCompile(t)),a=new Xm(i,r?.name,r?.submission),s=r?.adapter??new Zm,l=ha.newRoot(a,e,o,s);a.createFieldManagementEffect(l.structure);let{experimentalWebMcpTool:c}=r??{};if(c){let d=Nt(i,()=>m(mx,{optional:!0}));d&&Nt(i,()=>d(l.fieldTree,{name:c.name,description:c.description,annotations:c.annotations}))}return l.fieldTree}async function px(n,e){let t=D(n);if(D(t.submitState.submitting))return!1;let r=e===void 0?t.structure.root.fieldProxy:n,i={root:t.structure.root.fieldProxy,submitted:n};e=typeof e=="function"?{action:e}:e??t.structure.fieldManager.submitOptions;let o=e?.action;if(!o)throw new _(1915,!1);t.markAsTouched();let a=e?.onInvalid,s=BM(t,e?.ignoreValidators);try{if(s){t.submitState.selfSubmitting.set(!0);let l=await D(()=>o?.(r,i));return l&&HM(t,l),!l||nn(l)&&l.length===0}else D(()=>a?.(r,i));return!1}finally{t.submitState.selfSubmitting.set(!1)}}function BM(n,e){switch(e){case"all":return!0;case"none":return D(n.valid);default:return!D(n.invalid)}}function HM(n,e){nn(e)||(e=[e]);let t=new Map;for(let r of e){let i=op(r,n.fieldTree),o=i.fieldTree(),a=t.get(o);a||(a=[],t.set(o,a)),a.push(i)}for(let[r,i]of t)r.submitState.submissionErrors.set(i)}var gc=class{kind="compat";control;fieldTree;context;message;constructor({context:e,kind:t,control:r}){this.context=e,this.kind=t,this.control=r}};function hx(n){if(n.length===0)return null;let e={};for(let t of n)e[t.kind]=t instanceof gc?t.context:t;return e}function gx(n,e){return n===null?[]:Object.entries(n).map(([t,r])=>new gc({context:r,kind:t,control:e}))}function ba(n){return typeof n=="function"&&n[Qm]===!0}var zM=new g("");function yc(n,e){return n instanceof Function?n(e):n}function UM(n){return typeof n=="number"?!Number.isFinite(n):n===""||n===!1||n==null}function bx(n){return n===void 0?[]:Array.isArray(n)?n:[n]}function _x(n,e){Jm(n),Nn.unwrapFieldPath(n).builder.addSyncErrorRule(r=>op(e(r),r.fieldTree))}function $M(n){return new sp(n)}function GM(n,e){return new lp(n,e)}var ga=class{__brand=void 0;kind="";fieldTree;message;constructor(e){e&&Object.assign(this,e)}},sp=class extends ga{kind="required"},lp=class extends ga{min;kind="min";constructor(e,t){super(t),this.min=e}};var vc=class extends ga{kind="parse"};function up(n,e,t){let r=rn();Wi(n,r,i=>{if(!(t?.when&&!t.when(i)))return typeof e=="function"?e(i):e}),Wi(n,ip,({state:i})=>i.metadata(r)()),Wi(n,rp,()=>ip),_x(n,i=>{let o=i.value();if(o===null||!Number.isFinite(o))return;let a=i.state.metadata(r)();if(!(a===void 0||Number.isNaN(a))&&o<a)return t?.error?yc(t.error,i):GM(a,{message:yc(t?.message,i)})})}function fp(n,e){let t=Wi(n,rn(),r=>e?.when?e.when(r):!0);Wi(n,np,({state:r})=>r.metadata(t)()),_x(n,r=>{if(r.state.metadata(t)()&&UM(r.value()))return e?.error?yc(e.error,r):$M({message:yc(e?.message,r)})})}function WM(n,e,t){let r=Jn({source:n,computation:()=>[],equal:st}),i=a=>{let s=t(a);r.set(bx(s.error)),s.value!==void 0&&e(s.value),r.set(bx(s.error))},o=()=>{r.set([])};return{errors:r.asReadonly(),setRawValue:i,reset:o}}var cp=class{field;constructor(e){this.field=e}control=this;get value(){return this.field().controlValue()}get valid(){return this.field().valid()}get invalid(){return this.field().invalid()}get pending(){return this.field().pending()}get disabled(){return this.field().disabled()}get enabled(){return!this.field().disabled()}get errors(){return hx(this.field().errors())}get pristine(){return!this.field().dirty()}get dirty(){return this.field().dirty()}get touched(){return this.field().touched()}get untouched(){return!this.field().touched()}get status(){if(this.field().disabled())return"DISABLED";if(this.field().valid())return"VALID";if(this.field().invalid())return"INVALID";if(this.field().pending())return"PENDING";throw new _(1910,!1)}valueAccessor=null;hasValidator(e){return e===tn.required?this.field().required():!1}updateValueAndValidity(){}},dp={disabled:"disabled",disabledReasons:"disabledReasons",dirty:"dirty",errors:"errors",hidden:"hidden",invalid:"invalid",max:"max",maxLength:"maxLength",min:"min",minLength:"minLength",name:"name",pattern:"pattern",pending:"pending",readonly:"readonly",required:"required",touched:"touched"},qM=(()=>{let n={};for(let e of Object.keys(dp))n[dp[e]]=e;return n})();function mp(n,e){let t=qM[e];return n[t]?.()}var pp=Object.values(dp);function _c(){return{}}function ir(n,e,t){return Object.is(n[e],t)?!1:(n[e]=t,!0)}function YM(n,e,t){let r;if(xx(n)&&t.isBadInput(n))return{error:new vc};switch(n.type){case"checkbox":return{value:n.checked};case"number":case"range":case"datetime-local":if(r=D(e),typeof r=="number"||r===null)return{value:n.value===""?null:n.valueAsNumber};break;case"date":case"month":case"time":case"week":if(r=D(e),r===null||r instanceof Date)return{value:n.valueAsDate};if(typeof r=="number")return{value:n.valueAsNumber};break}if(n.tagName==="INPUT"&&n.type==="text"&&(r??=D(e),typeof r=="number"||r===null)){if(n.value==="")return{value:null};let i=Number(n.value);return Number.isNaN(i)?{error:new vc}:{value:i}}return{value:n.value}}function yx(n,e){switch(n.type){case"checkbox":n.checked=e;return;case"radio":n.checked=e===n.value;return;case"number":case"range":case"datetime-local":if(typeof e=="number"){vx(n,e);return}else if(e===null){n.value="";return}break;case"date":case"month":case"time":case"week":if(e===null||e instanceof Date){n.valueAsDate=e;return}else if(typeof e=="number"){vx(n,e);return}}if(n.tagName==="INPUT"&&n.type==="text"){if(typeof e=="number"){n.value=isNaN(e)?"":String(e);return}if(e===null){n.value="";return}}n.value=e}function vx(n,e){Number.isFinite(e)?n.valueAsNumber=e:n.value=""}function xx(n){return n.tagName==="INPUT"}function KM(n){return n.type==="date"||n.type==="datetime-local"||n.type==="month"||n.type==="time"||n.type==="week"}function ZM(n,e){let t=n.getUTCFullYear(),r=String(n.getUTCMonth()+1).padStart(2,"0");if(e==="month")return`${t}-${r}`;let i=String(n.getUTCDate()).padStart(2,"0");return`${t}-${r}-${i}`}function hp(n,e,t){return e instanceof Date&&(n==="min"||n==="max")&&(t==="date"||t==="month")?ZM(e,t):e}function XM(n,e){n.listenToCustomControlModel(r=>e.state().controlValue.set(r)),n.listenToCustomControlOutput("touch",()=>e.state().markAsTouched()),e.registerAsBinding(n.customControl);let t=_c();return()=>{let r=e.state(),i=r.controlValue();ir(t,"controlValue",i)&&n.setCustomControlModelInput(i);for(let o of pp){let a;if(o==="errors"?a=e.errors():a=mp(r,o),ir(t,o,a)&&(n.setInputOnDirectives(o,a),e.elementAcceptsNativeProperty(o)&&!n.customControlHasInput(o))){let s=hp(o,a,e.nativeFormElement.type);ca(e.renderer,e.nativeFormElement,o,s)}}}}function QM(n){return typeof n=="object"&&n!==null}function JM(n,e){let t=_c();e.controlValueAccessor.registerOnChange(i=>{t.controlValue=i,e.state().controlValue.set(i)}),e.controlValueAccessor.registerOnTouched(()=>e.state().markAsTouched());let r=e.injector.get(Kr,null,{optional:!0,self:!0});if(r){let i;for(let l of r)QM(l)&&l.registerOnValidatorChange&&(i??=L(0),l.registerOnValidatorChange(()=>{i.update(c=>c+1)}));let o=r.map(l=>typeof l=="function"?l:l.validate.bind(l)),a=tn.compose(o),s=E(()=>{i?.();let l=a?a(e.interopNgControl.control):null;return gx(l,e.interopNgControl.control)});e.parseErrorsSource.set(s)}return e.registerAsBinding({reset:()=>{let i=e.state().value();t.controlValue=i,D(()=>e.controlValueAccessor.writeValue(i))}}),()=>{let i=e.state(),o=i.controlValue();ir(t,"controlValue",o)&&D(()=>e.controlValueAccessor.writeValue(o));for(let a of pp){let s=mp(i,a);if(ir(t,a,s)){let l=n.setInputOnDirectives(a,s,a==="name"?eN:void 0);if(a==="disabled"&&e.controlValueAccessor.setDisabledState)D(()=>e.controlValueAccessor.setDisabledState(s));else if(!l&&e.elementAcceptsNativeProperty(a)){let c=hp(a,s,e.nativeFormElement.type);ca(e.renderer,e.nativeFormElement,a,c)}}}}}function eN(n){return n==null}function tN(n,e,t){if(typeof MutationObserver!="function")return;let r=new MutationObserver(i=>{i.some(o=>nN(o))&&e()});r.observe(n,{attributes:!0,attributeFilter:["value"],characterData:!0,childList:!0,subtree:!0}),t.onDestroy(()=>r.disconnect())}function nN(n){if(n.type==="childList"){for(let e of n.addedNodes)if(!(e instanceof Comment))return!0;for(let e of n.removedNodes)if(!(e instanceof Comment))return!0;return!1}if(n.type==="characterData"){if(n.target instanceof Comment)return!1;let e=n.target.parentElement?.closest("option");return e instanceof HTMLOptionElement&&!e.hasAttribute("value")}return n.type==="attributes"&&n.target instanceof HTMLOptionElement}function rN(n,e,t,r){let i=!1,o=e.nativeFormElement,a=WM(()=>e.state().value(),u=>e.state().controlValue.set(u),u=>YM(o,e.state().value,r));t.set(a.errors),e.onReset=()=>{a.reset();let u=e.state().value();d.controlValue=u,yx(o,u)};let s=n.nativeElement,l=()=>a.setRawValue(void 0);s.addEventListener("input",l);let c=()=>e.state().markAsTouched();s.addEventListener("blur",c),e.destroyRef.onDestroy(()=>{s.removeEventListener("input",l),s.removeEventListener("blur",c)}),xx(o)&&KM(o)&&r.watchValidity(e.destroyRef,o,()=>a.setRawValue(void 0)),e.registerAsBinding(),o.tagName==="SELECT"&&tN(o,()=>{i&&(o.value=e.state().controlValue())},e.destroyRef);let d=_c();return()=>{let u=e.state();for(let y of pp){let w=mp(u,y);if(ir(d,y,w)&&(n.setInputOnDirectives(y,w),e.elementAcceptsNativeProperty(y))){let T=hp(y,w,o.type);ca(e.renderer,o,y,T)}}let p=u.controlValue(),f=ir(d,"controlValue",p),h=o.type==="radio"&&ir(d,"radioValue",o.value);(f||h)&&yx(o,p),i=!0}}var Cx=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275prov=G({token:n,factory:t=>iN.\u0275fac(t),providedIn:"root"})}return n})(),iN=(()=>{class n extends Cx{document=m($);cspNonce=m(_n,{optional:!0});injectedStyles=new WeakMap;watchValidity(t,r,i){let o=r.getRootNode();this.injectedStyles.has(o)||this.injectedStyles.set(o,this.createAnimationStyle(o));let a=s=>{let l=s;(l.animationName==="ng-valid"||l.animationName==="ng-invalid")&&i()};r.addEventListener("animationstart",a),t.onDestroy(()=>{r.removeEventListener("animationstart",a)})}isBadInput(t){return t.validity?.badInput??!1}createAnimationStyle(t){let r=this.document.createElement("style");return this.cspNonce&&(r.nonce=this.cspNonce),r.textContent=`
      @keyframes ng-valid {}
      @keyframes ng-invalid {}
      input:valid, textarea:valid {
        animation: ng-valid 0.001s;
      }
      input:invalid, textarea:invalid {
        animation: ng-invalid 0.001s;
      }
    `,t.nodeType===9?t.head?.appendChild(r):t.appendChild(r),r}ngOnDestroy(){this.injectedStyles.get(this.document)?.remove()}static \u0275fac=(()=>{let t;return function(i){return(t||(t=wn(n)))(i||n)}})();static \u0275prov=G({token:n,factory:n.\u0275fac})}return n})(),oN=Symbol(),or=new g(""),wx=(()=>{class n{field=en.required({alias:"formField"});state=E(()=>this.field()());renderer=m(Ce);destroyRef=m(Ne);injector=m(U);element=m(O).nativeElement;elementIsNativeFormElement=Om(this.element);elementAcceptsTextualValues=K_(this.element);_elementAcceptsMinMax;nativeFormElement=this.elementIsNativeFormElement?this.element:void 0;focuser=t=>this.element.focus(t);controlValueAccessors=m(la,{optional:!0,self:!0});config=m(zM,{optional:!0});validityMonitor=m(Cx);parseErrorsSource=L(void 0);_interopNgControl;get interopNgControl(){return this._interopNgControl??=new cp(this.state)}parseErrors=E(()=>this.parseErrorsSource()?.().map(t=>q(C({},t),{fieldTree:D(this.state).fieldTree,formField:this}))??[],{equal:st});errors=E(()=>this.state().errors().filter(t=>!t.formField||t.formField===this),{equal:st});isFieldBinding=!1;resetter=()=>{};parseErrorsResetCallback;setParseErrors(t){this.parseErrorsSource.set(t)}set onReset(t){this.parseErrorsResetCallback=t}get onReset(){return this.parseErrorsResetCallback}get controlValueAccessor(){return!this.controlValueAccessors||this.controlValueAccessors.length===0?this.interopNgControl?.valueAccessor??void 0:Pm(this.interopNgControl,this.controlValueAccessors)??void 0}installClassBindingEffect(){let t=Object.entries(this.config?.classes??{}).map(([i,o])=>[i,E(()=>o(this))]);if(t.length===0)return;let r=_c();Ol({write:()=>{if(!this.state().structure.isOrphaned())for(let[i,o]of t){let a=o();ir(r,i,a)&&(a?this.renderer.addClass(this.element,i):this.renderer.removeClass(this.element,i))}}},{injector:this.injector})}focus(t){this.focuser(t)}reset(){this.resetter(),this.parseErrorsResetCallback?.(this.state().value())}registerAsBinding(t){if(this.isFieldBinding)throw new _(1913,!1);this.isFieldBinding=!0,this.installClassBindingEffect(),t?.focus&&(this.focuser=r=>t.focus(r)),t?.reset&&(this.resetter=()=>t.reset()),Fe(r=>{let i=this.state();i.nodeState.formFieldBindings.update(o=>[...o,this]),r(()=>{let o=i.nodeState.formFieldBindings().filter(a=>a!==this);i.nodeState.formFieldBindings.set(o),o.length===0&&!i.structure.isOrphaned()&&i.flushSync()})},{injector:this.injector})}[oN];\u0275ngControlCreate(t){if(!t.hasPassThrough)if(this.controlValueAccessor)this.\u0275ngControlUpdate=JM(t,this);else if(t.customControl)this.\u0275ngControlUpdate=XM(t,this);else if(this.elementIsNativeFormElement)this.\u0275ngControlUpdate=rN(t,this,this.parseErrorsSource,this.validityMonitor);else throw new _(1914,!1)}\u0275ngControlUpdate;elementAcceptsNativeProperty(t){if(!this.elementIsNativeFormElement)return!1;switch(t){case"min":case"max":return this._elementAcceptsMinMax??=Y_(this.element);case"minLength":case"maxLength":return this.elementAcceptsTextualValues;case"disabled":case"required":case"readonly":case"name":return!0;default:return!1}}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["","formField",""]],inputs:{field:[1,"formField","field"]},exportAs:["formField"],features:[Ae([{provide:or,useExisting:n},{provide:nr,useFactory:()=>m(n).interopNgControl},{provide:Z_,useFactory:()=>m(or,{self:!0})}]),El("formField")]})}return n})(),Dx=(()=>{class n{fieldTree=en.required({alias:"formRoot"});onSubmit(t){t.preventDefault(),D(()=>{let r=this.fieldTree();r().structure.fieldManager.submitOptions&&px(r)})}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["form","formRoot",""]],hostAttrs:["novalidate",""],hostBindings:function(r,i){r&1&&De("submit",function(a){return i.onSubmit(a)})},inputs:{fieldTree:[1,"formRoot","fieldTree"]}})}return n})();function ya(n){return n.buttons===0||n.detail===0}function va(n){let e=n.touches&&n.touches[0]||n.changedTouches&&n.changedTouches[0];return!!e&&e.identifier===-1&&(e.radiusX==null||e.radiusX===1)&&(e.radiusY==null||e.radiusY===1)}var gp;function Ex(){if(gp==null){let n=typeof document<"u"?document.head:null;gp=!!(n&&(n.createShadowRoot||n.attachShadow))}return gp}function bp(n){if(Ex()){let e=n.getRootNode?n.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&e instanceof ShadowRoot)return e}return null}function We(n){if(n.composedPath)try{return n.composedPath()[0]}catch{}return n.target}var yp;try{yp=typeof Intl<"u"&&Intl.v8BreakIterator}catch{yp=!1}var Ee=(()=>{class n{_platformId=m(Pr);isBrowser=this._platformId?t_(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||yp)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();var _a;function Sx(){if(_a==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>_a=!0}))}finally{_a=_a||!1}return _a}function qi(n){return Sx()?n:!!n.capture}function lt(n){return n instanceof O?n.nativeElement:n}var Ix=new g("cdk-input-modality-detector-options"),kx={ignoreKeys:[18,17,224,91,16]},Mx=650,vp={passive:!0,capture:!0},Nx=(()=>{class n{_platform=m(Ee);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new hr(null);_options;_lastTouchMs=0;_onKeydown=t=>{this._options?.ignoreKeys?.some(r=>r===t.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=We(t))};_onMousedown=t=>{Date.now()-this._lastTouchMs<Mx||(this._modality.next(ya(t)?"keyboard":"mouse"),this._mostRecentTarget=We(t))};_onTouchstart=t=>{if(va(t)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=We(t)};constructor(){let t=m(N),r=m($),i=m(Ix,{optional:!0});if(this._options=C(C({},kx),i),this.modalityDetected=this._modality.pipe(gd(1)),this.modalityChanged=this.modalityDetected.pipe(ds()),this._platform.isBrowser){let o=m(Re).createRenderer(null,null);this._listenerCleanups=t.runOutsideAngular(()=>[o.listen(r,"keydown",this._onKeydown,vp),o.listen(r,"mousedown",this._onMousedown,vp),o.listen(r,"touchstart",this._onTouchstart,vp)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(t=>t())}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})(),xa=(function(n){return n[n.IMMEDIATE=0]="IMMEDIATE",n[n.EVENTUAL=1]="EVENTUAL",n})(xa||{}),Tx=new g("cdk-focus-monitor-default-options"),xc=qi({passive:!0,capture:!0}),_p=(()=>{class n{_ngZone=m(N);_platform=m(Ee);_inputModalityDetector=m(Nx);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=m($);_stopInputModalityDetector=new I;constructor(){let t=m(Tx,{optional:!0});this._detectionMode=t?.detectionMode||xa.IMMEDIATE}_rootNodeFocusAndBlurListener=t=>{let r=We(t);for(let i=r;i;i=i.parentElement)t.type==="focus"?this._onFocus(t,i):this._onBlur(t,i)};monitor(t,r=!1){let i=lt(t);if(!this._platform.isBrowser||i.nodeType!==1)return yr();let o=bp(i)||this._document,a=this._elementInfo.get(i);if(a)return r&&(a.checkChildren=!0),a.subject;let s={checkChildren:r,subject:new I,rootNode:o};return this._elementInfo.set(i,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(t){let r=lt(t),i=this._elementInfo.get(r);i&&(i.subject.complete(),this._setClasses(r),this._elementInfo.delete(r),this._removeGlobalListeners(i))}focusVia(t,r,i){let o=lt(t),a=this._document.activeElement;o===a?this._getClosestElementsInfo(o).forEach(([s,l])=>this._originChanged(s,r,l)):(this._setOrigin(r),typeof o.focus=="function"&&o.focus(i))}ngOnDestroy(){this._elementInfo.forEach((t,r)=>this.stopMonitoring(r))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(t){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(t)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:t&&this._isLastInteractionFromInputLabel(t)?"mouse":"program"}_shouldBeAttributedToTouch(t){return this._detectionMode===xa.EVENTUAL||!!t?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(t,r){t.classList.toggle("cdk-focused",!!r),t.classList.toggle("cdk-touch-focused",r==="touch"),t.classList.toggle("cdk-keyboard-focused",r==="keyboard"),t.classList.toggle("cdk-mouse-focused",r==="mouse"),t.classList.toggle("cdk-program-focused",r==="program")}_setOrigin(t,r=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=t,this._originFromTouchInteraction=t==="touch"&&r,this._detectionMode===xa.IMMEDIATE){clearTimeout(this._originTimeoutId);let i=this._originFromTouchInteraction?Mx:1;this._originTimeoutId=setTimeout(()=>this._origin=null,i)}})}_onFocus(t,r){let i=this._elementInfo.get(r),o=We(t);!i||!i.checkChildren&&r!==o||this._originChanged(r,this._getFocusOrigin(o),i)}_onBlur(t,r){let i=this._elementInfo.get(r);!i||i.checkChildren&&t.relatedTarget instanceof Node&&r.contains(t.relatedTarget)||(this._setClasses(r),this._emitOrigin(i,null))}_emitOrigin(t,r){t.subject.observers.length&&this._ngZone.run(()=>t.subject.next(r))}_registerGlobalListeners(t){if(!this._platform.isBrowser)return;let r=t.rootNode,i=this._rootNodeFocusListenerCount.get(r)||0;i||this._ngZone.runOutsideAngular(()=>{r.addEventListener("focus",this._rootNodeFocusAndBlurListener,xc),r.addEventListener("blur",this._rootNodeFocusAndBlurListener,xc)}),this._rootNodeFocusListenerCount.set(r,i+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Ze(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(t){let r=t.rootNode;if(this._rootNodeFocusListenerCount.has(r)){let i=this._rootNodeFocusListenerCount.get(r);i>1?this._rootNodeFocusListenerCount.set(r,i-1):(r.removeEventListener("focus",this._rootNodeFocusAndBlurListener,xc),r.removeEventListener("blur",this._rootNodeFocusAndBlurListener,xc),this._rootNodeFocusListenerCount.delete(r))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(t,r,i){this._setClasses(t,r),this._emitOrigin(i,r),this._lastFocusOrigin=r}_getClosestElementsInfo(t){let r=[];return this._elementInfo.forEach((i,o)=>{(o===t||i.checkChildren&&o.contains(t))&&r.push([o,i])}),r}_isLastInteractionFromInputLabel(t){let{_mostRecentTarget:r,mostRecentModality:i}=this._inputModalityDetector;if(i!=="mouse"||!r||r===t||t.nodeName!=="INPUT"&&t.nodeName!=="TEXTAREA"||t.disabled)return!1;let o=t.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(r))return!0}return!1}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();var Cc=new WeakMap,Je=(()=>{class n{_appRef;_injector=m(U);_environmentInjector=m(Oe);load(t){let r=this._appRef=this._appRef||this._injector.get(Lt),i=Cc.get(r);i||(i={loaders:new Set,refs:[]},Cc.set(r,i),r.onDestroy(()=>{Cc.get(r)?.refs.forEach(o=>o.destroy()),Cc.delete(r)})),i.loaders.has(t)||(i.loaders.add(t),i.refs.push(Fl(t,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();var xp=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(r,i){},styles:[`.cdk-visually-hidden {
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
`],encapsulation:2})}return n})();function Cp(n){return Array.isArray(n)?n:[n]}var Ax=new Set,Qr,wp=(()=>{class n{_platform=m(Ee);_nonce=m(_n,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):sN}matchMedia(t){return(this._platform.WEBKIT||this._platform.BLINK)&&aN(t,this._nonce),this._matchMedia(t)}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();function aN(n,e){if(!Ax.has(n))try{Qr||(Qr=document.createElement("style"),e&&Qr.setAttribute("nonce",e),Qr.setAttribute("type","text/css"),document.head.appendChild(Qr)),Qr.sheet&&(Qr.sheet.insertRule(`@media ${n.replace(/[{}]/g,"")} {body{ }}`,0),Ax.add(n))}catch(t){console.error(t)}}function sN(n){return{matches:n==="all"||n==="",media:n,addListener:()=>{},removeListener:()=>{}}}function Ca(n,e=0){return Rx(n)?Number(n):arguments.length===2?e:0}function Rx(n){return!isNaN(parseFloat(n))&&!isNaN(Number(n))}var wc;function lN(){if(wc===void 0&&(wc=null,typeof window<"u")){let n=window;if(n.trustedTypes!==void 0)try{wc=n.trustedTypes.createPolicy("angular#components",{createHTML:e=>e})}catch(e){console.error(e)}}return wc}function cN(n){return lN()?.createHTML(n)||n}function Ox(n,e,t){let r=t.sanitize(be.HTML,e);n.innerHTML=cN(r||"")}var dN=200,Dc=class{_letterKeyStream=new I;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new I;selectedItem=this._selectedItem;constructor(e,t){let r=typeof t?.debounceInterval=="number"?t.debounceInterval:dN;t?.skipPredicate&&(this._skipPredicateFn=t.skipPredicate),this.setItems(e),this._setupKeyHandler(r)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(e){this._selectedItemIndex=e}setItems(e){this._items=e}handleKey(e){let t=e.keyCode;e.key&&e.key.length===1?this._letterKeyStream.next(e.key.toLocaleUpperCase()):(t>=65&&t<=90||t>=48&&t<=57)&&this._letterKeyStream.next(String.fromCharCode(t))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(e){this._letterKeyStream.pipe(yd(t=>this._pressedLetters.push(t)),ud(e),ze(()=>this._pressedLetters.length>0),_e(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(t=>{for(let r=1;r<this._items.length+1;r++){let i=(this._selectedItemIndex+r)%this._items.length,o=this._items[i];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(t)===0){this._selectedItem.next(o);break}}this._pressedLetters=[]})}};function on(n,...e){return e.length?e.some(t=>n[t]):n.altKey||n.shiftKey||n.ctrlKey||n.metaKey}var Ec=class{_items;_activeItemIndex=L(-1);_activeItem=L(null);_wrap=!1;_typeaheadSubscription=ne.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=e=>e.disabled;constructor(e,t){this._items=e,e instanceof jr?this._itemChangesSubscription=e.changes.subscribe(r=>this._itemsChanged(r.toArray())):je(e)&&(this._effectRef=Fe(()=>this._itemsChanged(e()),{injector:t}))}tabOut=new I;change=new I;skipPredicate(e){return this._skipPredicateFn=e,this}withWrap(e=!0){return this._wrap=e,this}withVerticalOrientation(e=!0){return this._vertical=e,this}withHorizontalOrientation(e){return this._horizontal=e,this}withAllowedModifierKeys(e){return this._allowedModifierKeys=e,this}withTypeAhead(e=200){this._typeaheadSubscription.unsubscribe();let t=this._getItemsArray();return this._typeahead=new Dc(t,{debounceInterval:typeof e=="number"?e:void 0,skipPredicate:r=>this._skipPredicateFn(r)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(r=>{this.setActiveItem(r)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(e=!0){return this._homeAndEnd=e,this}withPageUpDown(e=!0,t=10){return this._pageUpAndDown={enabled:e,delta:t},this}setActiveItem(e){let t=this._activeItem();this.updateActiveItem(e),this._activeItem()!==t&&this.change.next(this._activeItemIndex())}onKeydown(e){let t=e.keyCode,i=["altKey","ctrlKey","metaKey","shiftKey"].every(o=>!e[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(t){case 9:this.tabOut.next();return;case 40:if(this._vertical&&i){this.setNextItemActive();break}else return;case 38:if(this._vertical&&i){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&i){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&i){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&i){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&i){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&i){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&i){let o=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(o<a?o:a-1,-1);break}else return;default:(i||on(e,"shiftKey"))&&this._typeahead?.handleKey(e);return}this._typeahead?.reset(),e.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(e){let t=this._getItemsArray(),r=typeof e=="number"?e:t.indexOf(e),i=t[r];this._activeItem.set(i??null),this._activeItemIndex.set(r),this._typeahead?.setCurrentSelectedItemIndex(r)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(e){this._wrap?this._setActiveInWrapMode(e):this._setActiveInDefaultMode(e)}_setActiveInWrapMode(e){let t=this._getItemsArray();for(let r=1;r<=t.length;r++){let i=(this._activeItemIndex()+e*r+t.length)%t.length,o=t[i];if(!this._skipPredicateFn(o)){this.setActiveItem(i);return}}}_setActiveInDefaultMode(e){this._setActiveItemByIndex(this._activeItemIndex()+e,e)}_setActiveItemByIndex(e,t){let r=this._getItemsArray();if(r[e]){for(;this._skipPredicateFn(r[e]);)if(e+=t,!r[e])return;this.setActiveItem(e)}}_getItemsArray(){return je(this._items)?this._items():this._items instanceof jr?this._items.toArray():this._items}_itemsChanged(e){this._typeahead?.setItems(e);let t=this._activeItem();if(t){let r=e.indexOf(t);r>-1&&r!==this._activeItemIndex()&&(this._activeItemIndex.set(r),this._typeahead?.setCurrentSelectedItemIndex(r))}}};var wa=class extends Ec{setActiveItem(e){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(e),this.activeItem&&this.activeItem.setActiveStyles()}};var Vx=new Map,qe=class n{_appId=m(Yt);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(e,t=!1){this._appId!=="ng"&&(e+=this._appId);let r=Vx.get(e);return r===void 0?r=0:r++,Vx.set(e,r),`${e}${t?n._infix+"-":""}${r}`}static \u0275fac=function(t){return new(t||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})};var uN=new g("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),fN=new g("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),mN=0,jx=(()=>{class n{_ngZone=m(N);_defaultOptions=m(fN,{optional:!0});_liveElement;_document=m($);_sanitizer=m(Im);_previousTimeout;_currentPromise;_currentResolve;constructor(){let t=m(uN,{optional:!0});this._liveElement=t||this._createLiveElement()}announce(t,...r){let i=this._defaultOptions,o,a;return r.length===1&&typeof r[0]=="number"?a=r[0]:[o,a]=r,this.clear(),clearTimeout(this._previousTimeout),o||(o=i&&i.politeness?i.politeness:"polite"),a==null&&i&&(a=i.duration),this._liveElement.setAttribute("aria-live",o),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!t||typeof t=="string"?this._liveElement.textContent=t:Ox(this._liveElement,t,this._sanitizer),typeof a=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="")}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let t="cdk-live-announcer-element",r=this._document.getElementsByClassName(t),i=this._document.createElement("div");for(let o=0;o<r.length;o++)r[o].remove();return i.classList.add(t),i.classList.add("cdk-visually-hidden"),i.setAttribute("aria-atomic","true"),i.setAttribute("aria-live","polite"),i.id=`cdk-live-announcer-${mN++}`,this._document.body.appendChild(i),i}_exposeAnnouncerToModals(t){let r=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let i=0;i<r.length;i++){let o=r[i],a=o.getAttribute("aria-owns");a?a.indexOf(t)===-1&&o.setAttribute("aria-owns",a+" "+t):o.setAttribute("aria-owns",t)}}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();function Sp(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}var Yi,Bx=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function Ip(){if(Yi)return Yi;if(typeof document!="object"||!document)return Yi=new Set(Bx),Yi;let n=document.createElement("input");return Yi=new Set(Bx.filter(e=>(n.setAttribute("type",e),n.type===e))),Yi}var pN=new g("MATERIAL_ANIMATIONS"),Hx=null;function hN(){return m(pN,{optional:!0})?.animationsDisabled||m(Do,{optional:!0})==="NoopAnimations"?"di-disabled":(Hx??=m(wp).matchMedia("(prefers-reduced-motion)").matches,Hx?"reduced-motion":"enabled")}function et(){return hN()!=="enabled"}function Pe(n){return n==null?"":typeof n=="string"?n:`${n}px`}function Ki(n){return n!=null&&`${n}`!="false"}var Et=(function(n){return n[n.FADING_IN=0]="FADING_IN",n[n.VISIBLE=1]="VISIBLE",n[n.FADING_OUT=2]="FADING_OUT",n[n.HIDDEN=3]="HIDDEN",n})(Et||{}),kp=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=Et.HIDDEN;constructor(e,t,r,i=!1){this._renderer=e,this.element=t,this.config=r,this._animationForciblyDisabledThroughCss=i}fadeOut(){this._renderer.fadeOutRipple(this)}},zx=qi({passive:!0,capture:!0}),Mp=class{_events=new Map;addHandler(e,t,r,i){let o=this._events.get(t);if(o){let a=o.get(r);a?a.add(i):o.set(r,new Set([i]))}else this._events.set(t,new Map([[r,new Set([i])]])),e.runOutsideAngular(()=>{document.addEventListener(t,this._delegateEventHandler,zx)})}removeHandler(e,t,r){let i=this._events.get(e);if(!i)return;let o=i.get(t);o&&(o.delete(r),o.size===0&&i.delete(t),i.size===0&&(this._events.delete(e),document.removeEventListener(e,this._delegateEventHandler,zx)))}_delegateEventHandler=e=>{let t=We(e);t&&this._events.get(e.type)?.forEach((r,i)=>{(i===t||i.contains(t))&&r.forEach(o=>o.handleEvent(e))})}},Da={enterDuration:225,exitDuration:150},gN=800,Ux=qi({passive:!0,capture:!0}),$x=["mousedown","touchstart"],Gx=["mouseup","mouseleave","touchend","touchcancel"],bN=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(r,i){},styles:[`.mat-ripple {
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
`],encapsulation:2})}return n})(),Ea=class n{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Mp;constructor(e,t,r,i,o){this._target=e,this._ngZone=t,this._platform=i,i.isBrowser&&(this._containerElement=lt(r)),o&&o.get(Je).load(bN)}fadeInRipple(e,t,r={}){let i=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=C(C({},Da),r.animation);r.centered&&(e=i.left+i.width/2,t=i.top+i.height/2);let a=r.radius||yN(e,t,i),s=e-i.left,l=t-i.top,c=o.enterDuration,d=document.createElement("div");d.classList.add("mat-ripple-element"),d.style.left=`${s-a}px`,d.style.top=`${l-a}px`,d.style.height=`${a*2}px`,d.style.width=`${a*2}px`,r.color!=null&&(d.style.backgroundColor=r.color),d.style.transitionDuration=`${c}ms`,this._containerElement.appendChild(d);let u=window.getComputedStyle(d),p=u.transitionProperty,f=u.transitionDuration,h=p==="none"||f==="0s"||f==="0s, 0s"||i.width===0&&i.height===0,y=new kp(this,d,r,h);d.style.transform="scale3d(1, 1, 1)",y.state=Et.FADING_IN,r.persistent||(this._mostRecentTransientRipple=y);let w=null;return!h&&(c||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let T=()=>{w&&(w.fallbackTimer=null),clearTimeout(tt),this._finishRippleTransition(y)},B=()=>this._destroyRipple(y),tt=setTimeout(B,c+100);d.addEventListener("transitionend",T),d.addEventListener("transitioncancel",B),w={onTransitionEnd:T,onTransitionCancel:B,fallbackTimer:tt}}),this._activeRipples.set(y,w),(h||!c)&&this._finishRippleTransition(y),y}fadeOutRipple(e){if(e.state===Et.FADING_OUT||e.state===Et.HIDDEN)return;let t=e.element,r=C(C({},Da),e.config.animation);t.style.transitionDuration=`${r.exitDuration}ms`,t.style.opacity="0",e.state=Et.FADING_OUT,(e._animationForciblyDisabledThroughCss||!r.exitDuration)&&this._finishRippleTransition(e)}fadeOutAll(){this._getActiveRipples().forEach(e=>e.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(e=>{e.config.persistent||e.fadeOut()})}setupTriggerEvents(e){let t=lt(e);!this._platform.isBrowser||!t||t===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=t,$x.forEach(r=>{n._eventManager.addHandler(this._ngZone,r,t,this)}))}handleEvent(e){e.type==="mousedown"?this._onMousedown(e):e.type==="touchstart"?this._onTouchStart(e):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Gx.forEach(t=>{this._triggerElement.addEventListener(t,this,Ux)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(e){e.state===Et.FADING_IN?this._startFadeOutTransition(e):e.state===Et.FADING_OUT&&this._destroyRipple(e)}_startFadeOutTransition(e){let t=e===this._mostRecentTransientRipple,{persistent:r}=e.config;e.state=Et.VISIBLE,!r&&(!t||!this._isPointerDown)&&e.fadeOut()}_destroyRipple(e){let t=this._activeRipples.get(e)??null;this._activeRipples.delete(e),this._activeRipples.size||(this._containerRect=null),e===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),e.state=Et.HIDDEN,t!==null&&(e.element.removeEventListener("transitionend",t.onTransitionEnd),e.element.removeEventListener("transitioncancel",t.onTransitionCancel),t.fallbackTimer!==null&&clearTimeout(t.fallbackTimer)),e.element.remove()}_onMousedown(e){let t=ya(e),r=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+gN;!this._target.rippleDisabled&&!t&&!r&&(this._isPointerDown=!0,this.fadeInRipple(e.clientX,e.clientY,this._target.rippleConfig))}_onTouchStart(e){if(!this._target.rippleDisabled&&!va(e)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let t=e.changedTouches;if(t)for(let r=0;r<t.length;r++)this.fadeInRipple(t[r].clientX,t[r].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(e=>{let t=e.state===Et.VISIBLE||e.config.terminateOnPointerUp&&e.state===Et.FADING_IN;!e.config.persistent&&t&&e.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let e=this._triggerElement;e&&($x.forEach(t=>n._eventManager.removeHandler(t,e,this)),this._pointerUpEventsRegistered&&(Gx.forEach(t=>e.removeEventListener(t,this,Ux)),this._pointerUpEventsRegistered=!1))}};function yN(n,e,t){let r=Math.max(Math.abs(n-t.left),Math.abs(n-t.right)),i=Math.max(Math.abs(e-t.top),Math.abs(e-t.bottom));return Math.sqrt(r*r+i*i)}var Np=new g("mat-ripple-global-options"),Sc=(()=>{class n{_elementRef=m(O);_animationsDisabled=et();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(t){t&&this.fadeOutAllNonPersistent(),this._disabled=t,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(t){this._trigger=t,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let t=m(N),r=m(Ee),i=m(Np,{optional:!0}),o=m(U);this._globalOptions=i||{},this._rippleRenderer=new Ea(this,t,this._elementRef,r,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:C(C(C({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(t,r=0,i){return typeof t=="number"?this._rippleRenderer.fadeInRipple(t,r,C(C({},this.rippleConfig),i)):this._rippleRenderer.fadeInRipple(0,0,C(C({},this.rippleConfig),t))}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(r,i){r&2&&se("mat-ripple-unbounded",i.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return n})();var vN={capture:!0},_N=["focus","mousedown","mouseenter","touchstart"],Tp="mat-ripple-loader-uninitialized",Ap="mat-ripple-loader-class-name",Wx="mat-ripple-loader-centered",Ic="mat-ripple-loader-disabled",qx=(()=>{class n{_document=m($);_animationsDisabled=et();_globalRippleOptions=m(Np,{optional:!0});_platform=m(Ee);_ngZone=m(N);_injector=m(U);_eventCleanups;_hosts=new Map;constructor(){let t=m(Re).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>_N.map(r=>t.listen(this._document,r,this._onInteraction,vN)))}ngOnDestroy(){let t=this._hosts.keys();for(let r of t)this.destroyRipple(r);this._eventCleanups.forEach(r=>r())}configureRipple(t,r){t.setAttribute(Tp,this._globalRippleOptions?.namespace??""),(r.className||!t.hasAttribute(Ap))&&t.setAttribute(Ap,r.className||""),r.centered&&t.setAttribute(Wx,""),r.disabled&&t.setAttribute(Ic,"")}setDisabled(t,r){let i=this._hosts.get(t);if(i){let o=r||this._isGloballyDisabled();i.target.rippleDisabled=o,!o&&!i.hasSetUpEvents&&(i.hasSetUpEvents=!0,i.renderer.setupTriggerEvents(t))}else r?t.setAttribute(Ic,""):t.removeAttribute(Ic)}_onInteraction=t=>{let r=We(t);if(r instanceof HTMLElement){let i=r.closest(`[${Tp}="${this._globalRippleOptions?.namespace??""}"]`);i&&this._createRipple(i)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(".mat-ripple")?.remove();let r=this._document.createElement("span");r.classList.add("mat-ripple",t.getAttribute(Ap)),t.append(r);let i=this._globalRippleOptions,o=this._animationsDisabled?0:i?.animation?.enterDuration??Da.enterDuration,a=this._animationsDisabled?0:i?.animation?.exitDuration??Da.exitDuration,s={rippleDisabled:this._isGloballyDisabled()||t.hasAttribute(Ic),rippleConfig:{centered:t.hasAttribute(Wx),terminateOnPointerUp:i?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},l=new Ea(s,this._ngZone,r,this._platform,this._injector),c=!s.rippleDisabled;c&&l.setupTriggerEvents(t),this._hosts.set(t,{target:s,renderer:l,hasSetUpEvents:c}),t.removeAttribute(Tp)}_isGloballyDisabled(){return this._animationsDisabled||!!this._globalRippleOptions?.disabled}destroyRipple(t){let r=this._hosts.get(t);r&&(r.renderer._removeTriggerEvents(),this._hosts.delete(t))}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();var Zi=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["structural-styles"]],decls:0,vars:0,template:function(r,i){},styles:[`.mat-focus-indicator {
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
`],encapsulation:2})}return n})();var xN=new g("MAT_BUTTON_CONFIG");function Yx(n){return n==null?void 0:Wr(n)}var Kx=(()=>{class n{_elementRef=m(O);_ngZone=m(N);_animationsDisabled=et();_config=m(xN,{optional:!0});_focusMonitor=m(_p);_cleanupClick;_renderer=m(Ce);_rippleLoader=m(qx);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=en(!1,{transform:K});constructor(){m(Je).load(Zi);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t="program",r){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,r):this._elementRef.nativeElement.focus(r)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(r,i){r&2&&(we("disabled",i._getDisabledAttribute())("aria-disabled",i._getAriaDisabled())("tabindex",i._getTabIndex()),In(i.color?"mat-"+i.color:""),se("mat-mdc-button-progress-indicator-shown",i.showProgress())("mat-mdc-button-disabled",i.disabled)("mat-mdc-button-disabled-interactive",i.disabledInteractive)("mat-unthemed",!i.color)("_mat-animation-noopable",i._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",K],disabled:[2,"disabled","disabled",K],ariaDisabled:[2,"aria-disabled","ariaDisabled",K],disabledInteractive:[2,"disabledInteractive","disabledInteractive",K],tabIndex:[2,"tabIndex","tabIndex",Yx],_tabindex:[2,"tabindex","_tabindex",Yx],showProgress:[1,"showProgress"]}})}return n})();var Zx=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),Rp=(()=>{class n extends Kx{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let t=CN(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let r=this._elementRef.nativeElement.classList,i=this._appearance?Zx.get(this._appearance):null,o=Zx.get(t);i&&r.remove(...i),r.add(...o),this._appearance=t}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],r=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function i(o,a){o&1&&(it(0,"div",2),ae(1,3),ot())}return te({type:n,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[_t],ngContentSelectors:r,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(He(t),Sn(0,"span",0),ae(1),it(2,"span",1),ae(3,1),ot(),ae(4,2),ye(5,i,2,0,"div",2),Sn(6,"span",3)(7,"span",4)),a&2&&(se("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),k(5),ve(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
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
`],encapsulation:2})})()}return n})();function CN(n){return n.hasAttribute("mat-raised-button")?"elevated":n.hasAttribute("mat-stroked-button")?"outlined":n.hasAttribute("mat-flat-button")?"filled":n.hasAttribute("mat-button")?"text":null}var wN=new g("cdk-dir-doc",{providedIn:"root",factory:()=>m($)}),DN=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function Xx(n){let e=n?.toLowerCase()||"";return e==="auto"&&typeof navigator<"u"&&navigator?.language?DN.test(navigator.language)?"rtl":"ltr":e==="rtl"?"rtl":"ltr"}var an=(()=>{class n{get value(){return this.valueSignal()}valueSignal=L("ltr");change=new ee;constructor(){let t=m(wN,{optional:!0});if(t){let r=t.body?t.body.dir:null,i=t.documentElement?t.documentElement.dir:null;this.valueSignal.set(Xx(r||i||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();var Qx=(()=>{class n{labelPosition="after";static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){return te({type:n,selectors:[["","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(i,o){i&2&&se("mdc-form-field--align-end",o.labelPosition==="before")},inputs:{labelPosition:"labelPosition"},ngContentSelectors:["*"],decls:1,vars:0,template:function(i,o){i&1&&(He(),ae(0))},styles:[`.mat-internal-form-field {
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
`],encapsulation:2})})()}return n})();var Op={color:"accent",clickAction:"check-indeterminate",disabledInteractive:!1},EN=new g("mat-checkbox-default-options",{providedIn:"root",factory:()=>Op}),Ye=(function(n){return n[n.Init=0]="Init",n[n.Checked=1]="Checked",n[n.Unchecked=2]="Unchecked",n[n.Indeterminate=3]="Indeterminate",n})(Ye||{}),Fp=class{source;checked},Jx=(()=>{class n{_elementRef=m(O);_changeDetectorRef=m(at);_ngZone=m(N);_animationsDisabled=et();_options=m(EN,{optional:!0});_injector=m(U);_signalFormField=null;focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(t){let r=new Fp;return r.source=this,r.checked=t,r}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:"mdc-checkbox--anim-unchecked-checked",uncheckedToIndeterminate:"mdc-checkbox--anim-unchecked-indeterminate",checkedToUnchecked:"mdc-checkbox--anim-checked-unchecked",checkedToIndeterminate:"mdc-checkbox--anim-checked-indeterminate",indeterminateToChecked:"mdc-checkbox--anim-indeterminate-checked",indeterminateToUnchecked:"mdc-checkbox--anim-indeterminate-unchecked"};ariaLabel="";ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition="after";name=null;change=new ee;indeterminateChange=new ee;value;disableRipple=!1;_inputElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass="";_currentCheckState=Ye.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){m(Je).load(Zi);let t=m(new Fi("tabindex"),{optional:!0});this._options=this._options||Op,this.color=this._options.color||Op.color,this.tabIndex=t==null?0:parseInt(t)||0,this.id=this._uniqueId=m(qe).getId("mat-mdc-checkbox-"),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(t){t.required&&this._validatorChangeFn()}ngOnInit(){this._signalFormField=this._injector.get(or,void 0,{optional:!0,self:!0})}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(t){t!=this.checked&&(this._checked=t,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(t){t!==this.disabled&&(this._disabled=t,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(t){let r=t!=this._indeterminate();this._indeterminate.set(t),r&&(t?this._transitionCheckState(Ye.Indeterminate):this._transitionCheckState(this.checked?Ye.Checked:Ye.Unchecked),this.indeterminateChange.emit(t)),this._syncIndeterminate(t)}_indeterminate=L(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(t){this.checked=!!t}registerOnChange(t){this._controlValueAccessorChangeFn=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t}validate(t){return this.required&&t.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(t){this._validatorChangeFn=t}_transitionCheckState(t){let r=this._currentCheckState,i=this._getAnimationTargetElement();if(!(r===t||!i)&&(this._currentAnimationClass&&i.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(r,t),this._currentCheckState=t,this._currentAnimationClass.length>0)){i.classList.add(this._currentAnimationClass);let o=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{i.classList.remove(o)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let t=this._options?.clickAction;!this.disabled&&t!=="noop"?(this.indeterminate&&t!=="check"&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?Ye.Checked:Ye.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&t==="noop")&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(t){t.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(t,r){if(this._animationsDisabled)return"";switch(t){case Ye.Init:if(r===Ye.Checked)return this._animationClasses.uncheckedToChecked;if(r==Ye.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case Ye.Unchecked:return r===Ye.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case Ye.Checked:return r===Ye.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case Ye.Indeterminate:return r===Ye.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return""}_syncIndeterminate(t){let r=this._inputElement;r&&(r.nativeElement.indeterminate=t)}_onInputClick(){this._handleInputClick()}_preventBubblingFromLabel(t){t.target&&this._inputElement&&t.target!==this._inputElement.nativeElement&&t.stopPropagation()}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["input"],r=["*"];return te({type:n,selectors:[["mat-checkbox"]],viewQuery:function(o,a){if(o&1&&Ct(t,5),o&2){let s;de(s=ue())&&(a._inputElement=s.first)}},hostAttrs:[1,"mat-mdc-checkbox"],hostVars:16,hostBindings:function(o,a){o&2&&(Vt("id",a.id),we("tabindex",null)("aria-label",null)("aria-labelledby",null),In(a.color?"mat-"+a.color:"mat-accent"),se("_mat-animation-noopable",a._animationsDisabled)("mdc-checkbox--disabled",a.disabled)("mat-mdc-checkbox-disabled",a.disabled)("mat-mdc-checkbox-checked",a.checked)("mat-mdc-checkbox-disabled-interactive",a.disabledInteractive))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],ariaExpanded:[2,"aria-expanded","ariaExpanded",K],ariaControls:[0,"aria-controls","ariaControls"],ariaOwns:[0,"aria-owns","ariaOwns"],id:"id",required:[2,"required","required",K],labelPosition:"labelPosition",name:"name",value:"value",disableRipple:[2,"disableRipple","disableRipple",K],tabIndex:[2,"tabIndex","tabIndex",i=>i==null?void 0:Wr(i)],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",K],checked:[2,"checked","checked",K],disabled:[2,"disabled","disabled",K],indeterminate:[2,"indeterminate","indeterminate",K]},outputs:{change:"change",indeterminateChange:"indeterminateChange"},exportAs:["matCheckbox"],features:[Ae([{provide:la,useExisting:ft(()=>n),multi:!0},{provide:Kr,useExisting:n,multi:!0}]),Qe],ngContentSelectors:r,decls:15,vars:23,consts:[["checkbox",""],["input",""],["label",""],["mat-internal-form-field","",3,"click","labelPosition","for"],[1,"mdc-checkbox"],["aria-hidden","true",1,"mat-mdc-checkbox-touch-target"],["type","checkbox",1,"mdc-checkbox__native-control",3,"blur","click","change","checked","indeterminate","disabled","id","required","tabIndex"],["aria-hidden","true",1,"mdc-checkbox__ripple"],["aria-hidden","true",1,"mdc-checkbox__background"],["focusable","false","viewBox","0 0 24 24",1,"mdc-checkbox__checkmark"],["fill","none","d","M1.73,12.91 8.1,19.28 22.79,4.59",1,"mdc-checkbox__checkmark-path"],[1,"mdc-checkbox__mixedmark"],["mat-ripple","","aria-hidden","true",1,"mat-mdc-checkbox-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mat-internal-form-field-label","mdc-label"]],template:function(o,a){if(o&1&&(He(),v(0,"label",3),De("click",function(l){return a._preventBubblingFromLabel(l)}),v(1,"span",4,0),ge(3,"span",5),v(4,"input",6,1),De("blur",function(){return a._onBlur()})("click",function(){return a._onInputClick()})("change",function(l){return a._onInteractionEvent(l)}),x(),ge(6,"span",7),v(7,"span",8),wi(),v(8,"svg",9),ge(9,"path",10),x(),Bs(),ge(10,"span",11),x(),ge(11,"span",12),x(),v(12,"span",13,2),ae(14),x()()),o&2){let s=wt(2);Q("labelPosition",a.labelPosition)("for",a.inputId),k(4),se("mdc-checkbox--selected",a.checked),Q("checked",a.checked)("indeterminate",a.indeterminate)("disabled",a.disabled&&!a.disabledInteractive)("id",a.inputId)("required",a.required)("tabIndex",a.disabled&&!a.disabledInteractive?-1:a.tabIndex),we("aria-label",a.ariaLabel||null)("aria-labelledby",a.ariaLabelledby)("aria-describedby",a.ariaDescribedby)("aria-checked",a.indeterminate?"mixed":null)("aria-controls",a.ariaControls)("aria-disabled",a.disabled&&a.disabledInteractive?!0:null)("aria-expanded",a.ariaExpanded)("aria-owns",a.ariaOwns)("name",a.name)("value",a.value),k(7),Q("matRippleTrigger",s)("matRippleDisabled",a.disableRipple||a.disabled)("matRippleCentered",!0)}},dependencies:[Sc,Qx],styles:[`.mdc-checkbox {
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
`],encapsulation:2})})()}return n})();var kc=class{tracker;columnIndex=0;rowIndex=0;get rowCount(){return this.rowIndex+1}get rowspan(){let e=Math.max(...this.tracker);return e>1?this.rowCount+e-1:this.rowCount}positions;update(e,t){this.columnIndex=0,this.rowIndex=0,this.tracker=new Array(e),this.tracker.fill(0,0,this.tracker.length),this.positions=t.map(r=>this._trackTile(r))}_trackTile(e){let t=this._findMatchingGap(e.colspan);return this._markTilePosition(t,e),this.columnIndex=t+e.colspan,new Pp(this.rowIndex,t)}_findMatchingGap(e){if(e>this.tracker.length)throw Error(`mat-grid-list: tile with colspan ${e} is wider than grid with cols="${this.tracker.length}".`);let t=-1,r=-1;do{if(this.columnIndex+e>this.tracker.length){this._nextRow(),t=this.tracker.indexOf(0,this.columnIndex),r=this._findGapEndIndex(t);continue}if(t=this.tracker.indexOf(0,this.columnIndex),t==-1){this._nextRow(),t=this.tracker.indexOf(0,this.columnIndex),r=this._findGapEndIndex(t);continue}r=this._findGapEndIndex(t),this.columnIndex=t+1}while(r-t<e||r==0);return Math.max(t,0)}_nextRow(){this.columnIndex=0,this.rowIndex++;for(let e=0;e<this.tracker.length;e++)this.tracker[e]=Math.max(0,this.tracker[e]-1)}_findGapEndIndex(e){for(let t=e+1;t<this.tracker.length;t++)if(this.tracker[t]!=0)return t;return this.tracker.length}_markTilePosition(e,t){for(let r=0;r<t.colspan;r++)this.tracker[e+r]=t.rowspan}},Pp=class{row;col;constructor(e,t){this.row=e,this.col=t}};var eC=new g("MAT_GRID_LIST"),Bp=(()=>{class n{_element=m(O);_gridList=m(eC,{optional:!0});_rowspan=1;_colspan=1;get rowspan(){return this._rowspan}set rowspan(t){this._rowspan=Math.round(Ca(t))}get colspan(){return this._colspan}set colspan(t){this._colspan=Math.round(Ca(t))}_setStyle(t,r){this._element.nativeElement.style[t]=r}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){return te({type:n,selectors:[["mat-grid-tile"]],hostAttrs:[1,"mat-grid-tile"],hostVars:2,hostBindings:function(i,o){i&2&&we("rowspan",o.rowspan)("colspan",o.colspan)},inputs:{rowspan:"rowspan",colspan:"colspan"},exportAs:["matGridTile"],ngContentSelectors:["*"],decls:2,vars:0,consts:[[1,"mat-grid-tile-content"]],template:function(i,o){i&1&&(He(),it(0,"div",0),ae(1),ot())},styles:[`.mat-grid-list {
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
`],encapsulation:2})})()}return n})();var SN=/^-?\d+((\.\d+)?[A-Za-z%$]?)+$/,Sa=class{_gutterSize;_rows=0;_rowspan=0;_cols;_direction;init(e,t,r,i){this._gutterSize=tC(e),this._rows=t.rowCount,this._rowspan=t.rowspan,this._cols=r,this._direction=i}getBaseTileSize(e,t){return`(${e}% - (${this._gutterSize} * ${t}))`}getTilePosition(e,t){return t===0?"0":Jr(`(${e} + ${this._gutterSize}) * ${t}`)}getTileSize(e,t){return`(${e} * ${t}) + (${t-1} * ${this._gutterSize})`}setStyle(e,t,r){let i=100/this._cols,o=(this._cols-1)/this._cols;this.setColStyles(e,r,i,o),this.setRowStyles(e,t,i,o)}setColStyles(e,t,r,i){let o=this.getBaseTileSize(r,i),a=this._direction==="rtl"?"right":"left";e._setStyle(a,this.getTilePosition(o,t)),e._setStyle("width",Jr(this.getTileSize(o,e.colspan)))}getGutterSpan(){return`${this._gutterSize} * (${this._rowspan} - 1)`}getTileSpan(e){return`${this._rowspan} * ${this.getTileSize(e,1)}`}getComputedHeight(){return null}},Lp=class extends Sa{fixedRowHeight;constructor(e){super(),this.fixedRowHeight=e}init(e,t,r,i){super.init(e,t,r,i),this.fixedRowHeight=tC(this.fixedRowHeight),SN.test(this.fixedRowHeight)}setRowStyles(e,t){e._setStyle("top",this.getTilePosition(this.fixedRowHeight,t)),e._setStyle("height",Jr(this.getTileSize(this.fixedRowHeight,e.rowspan)))}getComputedHeight(){return["height",Jr(`${this.getTileSpan(this.fixedRowHeight)} + ${this.getGutterSpan()}`)]}reset(e){e._setListStyle(["height",null]),e._tiles&&e._tiles.forEach(t=>{t._setStyle("top",null),t._setStyle("height",null)})}},Vp=class extends Sa{rowHeightRatio;baseTileHeight;constructor(e){super(),this._parseRatio(e)}setRowStyles(e,t,r,i){let o=r/this.rowHeightRatio;this.baseTileHeight=this.getBaseTileSize(o,i),e._setStyle("marginTop",this.getTilePosition(this.baseTileHeight,t)),e._setStyle("paddingTop",Jr(this.getTileSize(this.baseTileHeight,e.rowspan)))}getComputedHeight(){return["paddingBottom",Jr(`${this.getTileSpan(this.baseTileHeight)} + ${this.getGutterSpan()}`)]}reset(e){e._setListStyle(["paddingBottom",null]),e._tiles.forEach(t=>{t._setStyle("marginTop",null),t._setStyle("paddingTop",null)})}_parseRatio(e){let t=e.split(":");t.length,this.rowHeightRatio=parseFloat(t[0])/parseFloat(t[1])}},jp=class extends Sa{setRowStyles(e,t){let r=100/this._rowspan,i=(this._rows-1)/this._rows,o=this.getBaseTileSize(r,i);e._setStyle("top",this.getTilePosition(o,t)),e._setStyle("height",Jr(this.getTileSize(o,e.rowspan)))}reset(e){e._tiles&&e._tiles.forEach(t=>{t._setStyle("top",null),t._setStyle("height",null)})}};function Jr(n){return`calc(${n})`}function tC(n){return n.match(/([A-Za-z%]+)$/)?n:`${n}px`}var IN="fit",nC=(()=>{class n{_element=m(O);_dir=m(an,{optional:!0});_cols;_tileCoordinator;_rowHeight;_gutter="1px";_tileStyler;_tiles;get cols(){return this._cols}set cols(t){this._cols=Math.max(1,Math.round(Ca(t)))}get gutterSize(){return this._gutter}set gutterSize(t){this._gutter=`${t??""}`}get rowHeight(){return this._rowHeight}set rowHeight(t){let r=`${t??""}`;r!==this._rowHeight&&(this._rowHeight=r,this._setTileStyler(this._rowHeight))}ngOnInit(){this._checkCols(),this._checkRowHeight()}ngAfterContentChecked(){this._layoutTiles()}_checkCols(){this.cols}_checkRowHeight(){this._rowHeight||this._setTileStyler("1:1")}_setTileStyler(t){this._tileStyler&&this._tileStyler.reset(this),t===IN?this._tileStyler=new jp:t&&t.indexOf(":")>-1?this._tileStyler=new Vp(t):this._tileStyler=new Lp(t)}_layoutTiles(){this._tileCoordinator||(this._tileCoordinator=new kc);let t=this._tileCoordinator,r=this._tiles.filter(o=>!o._gridList||o._gridList===this),i=this._dir?this._dir.value:"ltr";this._tileCoordinator.update(this.cols,r),this._tileStyler.init(this.gutterSize,t,this.cols,i),r.forEach((o,a)=>{let s=t.positions[a];this._tileStyler.setStyle(o,s.row,s.col)}),this._setListStyle(this._tileStyler.getComputedHeight())}_setListStyle(t){t&&(this._element.nativeElement.style[t[0]]=t[1])}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["*"];return te({type:n,selectors:[["mat-grid-list"]],contentQueries:function(i,o,a){if(i&1&&Qn(a,Bp,5),i&2){let s;de(s=ue())&&(o._tiles=s)}},hostAttrs:[1,"mat-grid-list"],hostVars:1,hostBindings:function(i,o){i&2&&we("cols",o.cols)},inputs:{cols:"cols",gutterSize:"gutterSize",rowHeight:"rowHeight"},exportAs:["matGridList"],features:[Ae([{provide:eC,useExisting:n}])],ngContentSelectors:t,decls:2,vars:0,template:function(i,o){i&1&&(He(),it(0,"div"),ae(1),ot())},styles:[`.mat-grid-list {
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
`],encapsulation:2})})()}return n})();var kN=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(r,i){},styles:[`textarea.cdk-textarea-autosize {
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
`],encapsulation:2})}return n})(),MN={passive:!0},rC=(()=>{class n{_platform=m(Ee);_ngZone=m(N);_renderer=m(Re).createRenderer(null,null);_styleLoader=m(Je);_monitoredElements=new Map;monitor(t){if(!this._platform.isBrowser)return gr;this._styleLoader.load(kN);let r=lt(t),i=this._monitoredElements.get(r);if(i)return i.subject;let o=new I,a="cdk-text-field-autofilled",s=c=>{c.animationName==="cdk-text-field-autofill-start"&&!r.classList.contains(a)?(r.classList.add(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!0}))):c.animationName==="cdk-text-field-autofill-end"&&r.classList.contains(a)&&(r.classList.remove(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!1})))},l=this._ngZone.runOutsideAngular(()=>(r.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(r,"animationstart",s,MN)));return this._monitoredElements.set(r,{subject:o,unlisten:l}),o}stopMonitoring(t){let r=lt(t),i=this._monitoredElements.get(r);i&&(i.unlisten(),i.subject.complete(),r.classList.remove("cdk-text-field-autofill-monitored"),r.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(r))}ngOnDestroy(){this._monitoredElements.forEach((t,r)=>this.stopMonitoring(r))}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();var iC=new g("MAT_INPUT_VALUE_ACCESSOR");var Hp=class{_box;_destroyed=new I;_resizeSubject=new I;_resizeObserver;_elementObservables=new Map;constructor(e){this._box=e,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(t=>this._resizeSubject.next(t)))}observe(e){return this._elementObservables.has(e)||this._elementObservables.set(e,new z(t=>{let r=this._resizeSubject.subscribe(t);return this._resizeObserver?.observe(e,{box:this._box}),()=>{this._resizeObserver?.unobserve(e),r.unsubscribe(),this._elementObservables.delete(e)}}).pipe(_e(t=>t.filter(r=>r.target===e)),ze(t=>t.length>0),hd({bufferSize:1,refCount:!0}),Ze(this._destroyed))),this._elementObservables.get(e)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},oC=(()=>{class n{_cleanupErrorListener;_observers=new Map;_ngZone=m(N);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,t]of this._observers)t.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(t,r){let i=r?.box||"content-box";return this._observers.has(i)||this._observers.set(i,new Hp(i)),this._observers.get(i).observe(t)}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();var Ia=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["mat-label"]]})}return n})(),fC=new g("MatError"),Up=(()=>{class n{id=m(qe).getId("mat-mdc-error-");static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["mat-error"],["","matError",""]],hostAttrs:[1,"mat-mdc-form-field-error","mat-mdc-form-field-bottom-align"],hostVars:1,hostBindings:function(r,i){r&2&&Vt("id",i.id)},inputs:{id:"id"},features:[Ae([{provide:fC,useExisting:n}])]})}return n})(),zp=(()=>{class n{align="start";id=m(qe).getId("mat-mdc-hint-");static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(r,i){r&2&&(Vt("id",i.id),we("align",null),se("mat-mdc-form-field-hint-end",i.align==="end"))},inputs:{align:"align",id:"id"}})}return n})(),NN=new g("MatPrefix");var TN=new g("MatSuffix");var mC=new g("FloatingLabelParent"),aC=(()=>{class n{_elementRef=m(O);get floating(){return this._floating}set floating(t){this._floating=t,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(t){this._monitorResize=t,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=m(oC);_ngZone=m(N);_parent=m(mC);_resizeSubscription=new ne;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return AN(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(r,i){r&2&&se("mdc-floating-label--float-above",i.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return n})();function AN(n){let e=n;if(e.offsetParent!==null)return e.scrollWidth;let t=e.cloneNode(!0);t.style.setProperty("position","absolute"),t.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(t);let r=t.scrollWidth;return t.remove(),r}var sC="mdc-line-ripple--active",Mc="mdc-line-ripple--deactivating",lC=(()=>{class n{_elementRef=m(O);_cleanupTransitionEnd;constructor(){let t=m(N),r=m(Ce);t.runOutsideAngular(()=>{this._cleanupTransitionEnd=r.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let t=this._elementRef.nativeElement.classList;t.remove(Mc),t.add(sC)}deactivate(){this._elementRef.nativeElement.classList.add(Mc)}_handleTransitionEnd=t=>{let r=this._elementRef.nativeElement.classList,i=r.contains(Mc);t.propertyName==="opacity"&&i&&r.remove(sC,Mc)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return n})(),cC=(()=>{class n{_elementRef=m(O);_ngZone=m(N);open=!1;_notch;ngAfterViewInit(){let t=this._elementRef.nativeElement,r=t.querySelector(".mdc-floating-label");r?(t.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(r.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>r.style.transitionDuration="")}))):t.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(t){let r=this._notch.nativeElement;!this.open||!t?r.style.width="":r.style.width=`calc(${t}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(t){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${t}px)`)}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["notch"];return te({type:n,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(o,a){if(o&1&&Ct(t,5),o&2){let s;de(s=ue())&&(a._notch=s.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(o,a){o&2&&se("mdc-notched-outline--notched",a.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:["*"],decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(o,a){o&1&&(He(),Sn(0,"div",1),it(1,"div",2,0),ae(3),ot(),Sn(4,"div",3))},encapsulation:2})})()}return n})(),ka=(()=>{class n{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n})}return n})();var Ma=new g("MatFormField"),RN=new g("MAT_FORM_FIELD_DEFAULT_OPTIONS"),dC="fill",ON="auto",uC="fixed",FN="translateY(-50%)",$p=(()=>{class n{_elementRef=m(O);_changeDetectorRef=m(at);_platform=m(Ee);_idGenerator=m(qe);_ngZone=m(N);_defaults=m(RN,{optional:!0});_currentDirection;_unwrapMaybeSignal(t){return je(t)?t():t}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Wo("iconPrefixContainer");_textPrefixContainerSignal=Wo("textPrefixContainer");_iconSuffixContainerSignal=Wo("iconSuffixContainer");_textSuffixContainerSignal=Wo("textSuffixContainer");_prefixSuffixContainers=E(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(t=>t?.nativeElement).filter(t=>t!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=qv(Ia);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(t){this._hideRequiredMarker=Ki(t)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||ON}set floatLabel(t){t!==this._floatLabel&&(this._floatLabel=t,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(t){let r=t||this._defaults?.appearance||dC;this._appearanceSignal.set(r)}_appearanceSignal=L(dC);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||uC}set subscriptSizing(t){this._subscriptSizing=t||this._defaults?.subscriptSizing||uC}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(t){this._hintLabel=t,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(t){this._explicitFormFieldControl=t}_destroyed=new I;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=et();constructor(){let t=this._defaults,r=m(an);t&&(t.appearance&&(this.appearance=t.appearance),this._hideRequiredMarker=!!t?.hideRequiredMarker,t.color&&(this.color=t.color)),Fe(()=>this._currentDirection=r.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=ba(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!ba(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=E(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(t){let r=this._control,i="mat-mdc-form-field-type-";t&&this._elementRef.nativeElement.classList.remove(i+t.controlType),r.controlType&&this._elementRef.nativeElement.classList.add(i+r.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=r.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=r.stateChanges?.pipe(_r([void 0,void 0]),_e(()=>[this._unwrapMaybeSignal(r.errorState),r.userAriaDescribedBy]),md(),ze(([[o,a],[s,l]])=>o!==s||a!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),r.ngControl&&r.ngControl.valueChanges&&!ba(r.ngField)&&(this._valueChanges=r.ngControl.valueChanges.pipe(Ze(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(t=>!t._isText),this._hasTextPrefix=!!this._prefixChildren.find(t=>t._isText),this._hasIconSuffix=!!this._suffixChildren.find(t=>!t._isText),this._hasTextSuffix=!!this._suffixChildren.find(t=>t._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),vr(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let t=this._unwrapMaybeSignal(this._control.focused);t&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!t&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",t),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",t)}_syncOutlineLabelOffset(){Ol({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let t of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(t,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:t=>this._writeOutlinedLabelStyles(t())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=E(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(t){let r=this._control?.ngField||this._control?.ngControl;if(!r)return!1;if(ba(r)){let i=r();return t==="valid"?i.valid():t==="dirty"?i.dirty():t==="touched"?i.touched():t==="pending"?i.pending():t==="untouched"?!i.touched():t==="pristine"?!i.dirty():t==="invalid"?!i.valid():!1}else{let i=r;return t==="valid"?i.valid:t==="dirty"?i.dirty:t==="touched"?i.touched:t==="pending"?i.pending:t==="untouched"?i.untouched:t==="pristine"?i.pristine:t==="invalid"?i.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let t=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&t.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,a=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;o?t.push(o.id):this._hintLabel&&t.push(this._hintLabelId),a&&t.push(a.id)}else this._errorChildren&&t.push(...this._errorChildren.map(o=>o.id));let r=this._control.describedByIds,i;if(r){let o=this._describedByIds||t;i=t.concat(r.filter(a=>a&&!o.includes(a)))}else i=t;this._control.setDescribedByIds(i),this._describedByIds=t}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let t=this._iconPrefixContainer?.nativeElement,r=this._textPrefixContainer?.nativeElement,i=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=t?.getBoundingClientRect().width??0,s=r?.getBoundingClientRect().width??0,l=i?.getBoundingClientRect().width??0,c=o?.getBoundingClientRect().width??0,d=this._currentDirection==="rtl"?"-1":"1",u=`${a+s}px`,f=`calc(${d} * (${u} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,h=`var(--mat-mdc-form-field-label-transform, ${FN} translateX(${f}))`,y=a+s+l+c;return[h,y]}_writeOutlinedLabelStyles(t){if(t!==null){let[r,i]=t;this._floatingLabel&&(this._floatingLabel.element.style.transform=r),i!==null&&this._notchedOutline?._setMaxWidth(i)}}_isAttachedToDom(){let t=this._elementRef.nativeElement;if(t.getRootNode){let r=t.getRootNode();return r&&r!==t}return document.documentElement.contains(t)}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["iconPrefixContainer"],r=["textPrefixContainer"],i=["iconSuffixContainer"],o=["textSuffixContainer"],a=["textField"],s=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],l=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function c(P,ie){P&1&&ge(0,"span",21)}function d(P,ie){if(P&1&&(v(0,"label",20),ae(1,1),ye(2,c,1,0,"span",21),x()),P&2){let b=Te(2);Q("floating",b._shouldLabelFloat())("monitorResize",b._hasOutline())("id",b._labelId),we("for",b._control.disableAutomaticLabeling?null:b._control.id),k(2),ve(!b.hideRequiredMarker&&b._unwrapMaybeSignal(b._control.required)?2:-1)}}function u(P,ie){if(P&1&&ye(0,d,3,5,"label",20),P&2){let b=Te();ve(b._hasFloatingLabel()?0:-1)}}function p(P,ie){P&1&&ge(0,"div",7)}function f(P,ie){}function h(P,ie){if(P&1&&xt(0,f,0,0,"ng-template",13),P&2){Te(2);let b=wt(1);Q("ngTemplateOutlet",b)}}function y(P,ie){if(P&1&&(v(0,"div",9),ye(1,h,1,1,null,13),x()),P&2){let b=Te();Q("matFormFieldNotchedOutlineOpen",b._shouldLabelFloat()),k(),ve(b._forceDisplayInfixLabel()?-1:1)}}function w(P,ie){P&1&&(v(0,"div",10,2),ae(2,2),x())}function T(P,ie){P&1&&(v(0,"div",11,3),ae(2,3),x())}function B(P,ie){}function tt(P,ie){if(P&1&&xt(0,B,0,0,"ng-template",13),P&2){Te();let b=wt(1);Q("ngTemplateOutlet",b)}}function Tn(P,ie){P&1&&(v(0,"div",14,4),ae(2,4),x())}function Bt(P,ie){P&1&&(v(0,"div",15,5),ae(2,5),x())}function ar(P,ie){P&1&&ge(0,"div",16)}function sr(P,ie){P&1&&(v(0,"div",18),ae(1,6),x())}function An(P,ie){if(P&1&&(v(0,"mat-hint",22),j(1),x()),P&2){let b=Te(2);Q("id",b._hintLabelId),k(),jt(b.hintLabel)}}function St(P,ie){if(P&1&&(v(0,"div",19),ye(1,An,2,2,"mat-hint",22),ae(2,7),ge(3,"div",23),ae(4,8),x()),P&2){let b=Te();k(),ve(b.hintLabel?1:-1)}}return te({type:n,selectors:[["mat-form-field"]],contentQueries:function(ie,b,le){if(ie&1&&(kl(le,b._labelChild,Ia,5),Qn(le,ka,5)(le,NN,5)(le,TN,5)(le,fC,5)(le,zp,5)),ie&2){Nl();let Ke;de(Ke=ue())&&(b._formFieldControl=Ke.first),de(Ke=ue())&&(b._prefixChildren=Ke),de(Ke=ue())&&(b._suffixChildren=Ke),de(Ke=ue())&&(b._errorChildren=Ke),de(Ke=ue())&&(b._hintChildren=Ke)}},viewQuery:function(ie,b){if(ie&1&&(Ml(b._iconPrefixContainerSignal,t,5)(b._textPrefixContainerSignal,r,5)(b._iconSuffixContainerSignal,i,5)(b._textSuffixContainerSignal,o,5),Ct(a,5)(t,5)(r,5)(i,5)(o,5)(aC,5)(cC,5)(lC,5)),ie&2){Nl(4);let le;de(le=ue())&&(b._textField=le.first),de(le=ue())&&(b._iconPrefixContainer=le.first),de(le=ue())&&(b._textPrefixContainer=le.first),de(le=ue())&&(b._iconSuffixContainer=le.first),de(le=ue())&&(b._textSuffixContainer=le.first),de(le=ue())&&(b._floatingLabel=le.first),de(le=ue())&&(b._notchedOutline=le.first),de(le=ue())&&(b._lineRipple=le.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(ie,b){ie&2&&se("mat-mdc-form-field-label-always-float",b._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",b._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",b._hasIconSuffix)("mat-form-field-invalid",b._unwrapMaybeSignal(b._control.errorState))("mat-form-field-disabled",b._unwrapMaybeSignal(b._control.disabled))("mat-form-field-autofilled",b._unwrapMaybeSignal(b._control.autofilled))("mat-form-field-appearance-fill",b.appearance=="fill")("mat-form-field-appearance-outline",b.appearance=="outline")("mat-form-field-hide-placeholder",b._hasFloatingLabel()&&!b._shouldLabelFloat())("mat-primary",b.color!=="accent"&&b.color!=="warn")("mat-accent",b.color==="accent")("mat-warn",b.color==="warn")("ng-untouched",b._shouldForward("untouched"))("ng-touched",b._shouldForward("touched"))("ng-pristine",b._shouldForward("pristine"))("ng-dirty",b._shouldForward("dirty"))("ng-valid",b._shouldForward("valid"))("ng-invalid",b._shouldForward("invalid"))("ng-pending",b._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[Ae([{provide:Ma,useExisting:n},{provide:mC,useExisting:n}])],ngContentSelectors:l,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(ie,b){if(ie&1&&(He(s),xt(0,u,1,1,"ng-template",null,0,Gr),v(2,"div",6,1),De("click",function(Ke){return b._control.onContainerClick(Ke)}),ye(4,p,1,0,"div",7),v(5,"div",8),ye(6,y,2,2,"div",9),ye(7,w,3,0,"div",10),ye(8,T,3,0,"div",11),v(9,"div",12),ye(10,tt,1,1,null,13),ae(11),x(),ye(12,Tn,3,0,"div",14),ye(13,Bt,3,0,"div",15),x(),ye(14,ar,1,0,"div",16),x(),v(15,"div",17),ye(16,sr,2,0,"div",18)(17,St,5,1,"div",19),x()),ie&2){let le,Ke=b._unwrapMaybeSignal(b._control.disabled);k(2),se("mdc-text-field--filled",!b._hasOutline())("mdc-text-field--outlined",b._hasOutline())("mdc-text-field--no-label",!b._hasFloatingLabel())("mdc-text-field--disabled",Ke)("mdc-text-field--invalid",b._unwrapMaybeSignal(b._control.errorState)),k(2),ve(!b._hasOutline()&&!Ke?4:-1),k(2),ve(b._hasOutline()?6:-1),k(),ve(b._hasIconPrefix?7:-1),k(),ve(b._hasTextPrefix?8:-1),k(2),ve(!b._hasOutline()||b._forceDisplayInfixLabel()?10:-1),k(2),ve(b._hasTextSuffix?12:-1),k(),ve(b._hasIconSuffix?13:-1),k(),ve(b._hasOutline()?-1:14),k(),se("mat-mdc-form-field-subscript-dynamic-size",b.subscriptSizing==="dynamic");let LC=b._getSubscriptMessageType();k(),ve((le=LC)==="error"?16:le==="hint"?17:-1)}},dependencies:[aC,cC,Yo,lC,zp],styles:[`.mdc-text-field {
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
`],encapsulation:2})})()}return n})();var Nc=(()=>{class n{isErrorState(t,r){return!!(t&&t.invalid&&(t.touched||r&&r.submitted))}isSignalErrorState(t){if(!t)return!1;let r=t().invalid(),i=t().touched();return r&&i}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();var Xi=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(e,t,r,i,o){this._defaultMatcher=e,this._parentFormGroup=r,this._parentForm=i,this._stateChanges=o,t?je(t.field)&&!t.updateValueAndValidity?(this.formField=t,this.ngControl=null):(this.formField=null,this.ngControl=t):this.ngControl=this.formField=null}updateErrorState(){let e=this.errorState,t=this._getCurrentErrorState(this.matcher||this._defaultMatcher);t!==e&&(this.errorState=t,this._stateChanges.next())}_getCurrentErrorState(e){if(this.formField&&e?.isSignalErrorState)return e.isSignalErrorState(this.formField.field())??!1;let t=this._parentFormGroup||this._parentForm,r=this.ngControl?this.ngControl.control:null;return e?.isErrorState(r,t)??!1}};var PN=["button","checkbox","file","hidden","image","radio","range","reset","submit"],LN=new g("MAT_INPUT_CONFIG"),pC=(()=>{class n{_elementRef=m(O);_platform=m(Ee);ngControl=m(nr,{optional:!0,self:!0});_autofillMonitor=m(rC);_ngZone=m(N);_formField=m(Ma,{optional:!0});_renderer=m(Ce);_uid=m(qe).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=m(LN,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new I;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=Ki(t),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(t){this._id=t||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(tn.required)??!1}set required(t){this._required=Ki(t)}_required;get type(){return this._type}set type(t){this._type=t||"text",this._validateType(),!this._isTextarea&&Ip().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(t){this._errorStateTracker.matcher=t}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(t){t!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(t):this._inputValueAccessor.value=t,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(t){this._readonly=Ki(t)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(t){this._errorStateTracker.errorState=t}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(t=>Ip().has(t));constructor(){let t=m(da,{optional:!0}),r=m(ua,{optional:!0}),i=m(Nc),o=m(iC,{optional:!0,self:!0}),a=m(or,{optional:!0,self:!0}),s=this._elementRef.nativeElement,l=s.nodeName.toLowerCase();o?je(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=s,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(s,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new Xi(i,a||this.ngControl,r,t,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=l==="select",this._isTextarea=l==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=s.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&Fe(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(t=>{this.autofilled=t.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(t){this._elementRef.nativeElement.focus(t)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(t){if(t!==this.focused){if(!this._isNativeSelect&&t&&this.disabled&&this.disabledInteractive){let r=this._elementRef.nativeElement;r.type==="number"?(r.type="text",r.setSelectionRange(0,0),r.type="number"):r.setSelectionRange(0,0)}this.focused=t,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let t=this._elementRef.nativeElement.value;this._previousNativeValue!==t&&(this._previousNativeValue=t,this.stateChanges.next())}_dirtyCheckPlaceholder(){let t=this._getPlaceholder();if(t!==this._previousPlaceholder){let r=this._elementRef.nativeElement;this._previousPlaceholder=t,t?r.setAttribute("placeholder",t):r.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){PN.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let t=this._elementRef.nativeElement.validity;return t&&t.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let t=this._elementRef.nativeElement,r=t.options[0];return this.focused||t.multiple||!this.empty||!!(t.selectedIndex>-1&&r&&r.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(t){let r=this._elementRef.nativeElement;t.length?r.setAttribute("aria-describedby",t.join(" ")):r.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let t=this._elementRef.nativeElement;return this._isNativeSelect&&(t.multiple||t.size>1)}_iOSKeyupListener=t=>{let r=t.target;!r.value&&r.selectionStart===0&&r.selectionEnd===0&&(r.setSelectionRange(1,1),r.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(r,i){r&1&&De("focus",function(){return i._focusChanged(!0)})("blur",function(){return i._focusChanged(!1)})("input",function(){return i._onInput()}),r&2&&(Vt("id",i.id)("disabled",i.disabled&&!i.disabledInteractive)("required",i.required),we("name",i.name||null)("readonly",i._getReadonlyAttribute())("aria-disabled",i.disabled&&i.disabledInteractive?"true":null)("aria-invalid",i.empty&&i.required?null:i.errorState)("aria-required",i.required)("id",i.id),se("mat-input-server",i._isServer)("mat-mdc-form-field-textarea-control",i._isInFormField&&i._isTextarea)("mat-mdc-form-field-input-control",i._isInFormField)("mat-mdc-input-disabled-interactive",i.disabledInteractive)("mdc-text-field__input",i._isInFormField)("mat-mdc-native-select-inline",i._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",K]},exportAs:["matInput"],features:[Ae([{provide:ka,useExisting:n}]),Qe]})}return n})();var Na=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new I;bulk={select:e=>this._select(e),deselect:e=>this._deselect(e),setSelection:e=>this._setSelection(e)};constructor(e=!1,t,r=!0,i){this._multiple=e,this._emitChanges=r,this.compareWith=i,t&&t.length&&(e?t.forEach(o=>this._markSelected(o)):this._markSelected(t[0]),this._selectedToEmit.length=0)}select(...e){return this._select(e)}deselect(...e){return this._deselect(e)}setSelection(...e){return this._setSelection(e)}toggle(e){return this.isSelected(e)?this.deselect(e):this.select(e)}clear(e=!0){this._unmarkAll();let t=this._hasQueuedChanges();return e&&this._emitChangeEvent(),t}isSelected(e){return this._selection.has(this._getConcreteValue(e))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(e){this._multiple&&this.selected&&this._selected.sort(e)}isMultipleSelection(){return this._multiple}_select(e){this._verifyValueAssignment(e),e.forEach(r=>this._markSelected(r));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}_deselect(e){this._verifyValueAssignment(e),e.forEach(r=>this._unmarkSelected(r));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}_setSelection(e){this._verifyValueAssignment(e);let t=this.selected,r=new Set(e.map(o=>this._getConcreteValue(o)));e.forEach(o=>this._markSelected(o)),t.filter(o=>!r.has(this._getConcreteValue(o,r))).forEach(o=>this._unmarkSelected(o));let i=this._hasQueuedChanges();return this._emitChangeEvent(),i}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(e){e=this._getConcreteValue(e),this.isSelected(e)||(this._multiple||this._unmarkAll(),this.isSelected(e)||this._selection.add(e),this._emitChanges&&this._selectedToEmit.push(e))}_unmarkSelected(e){e=this._getConcreteValue(e),this.isSelected(e)&&(this._selection.delete(e),this._emitChanges&&this._deselectedToEmit.push(e))}_unmarkAll(){this.isEmpty()||this._selection.forEach(e=>this._unmarkSelected(e))}_verifyValueAssignment(e){e.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(e,t){if(this.compareWith){t=t??this._selection;for(let r of t)if(this.compareWith(e,r))return r;return e}else return e}};var hC=20,Gp=(()=>{class n{_ngZone=m(N);_platform=m(Ee);_renderer=m(Re).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new I;_scrolledCount=0;scrollContainers=new Map;register(t){this.scrollContainers.has(t)||this.scrollContainers.set(t,t.elementScrolled().subscribe(()=>this._scrolled.next(t)))}deregister(t){let r=this.scrollContainers.get(t);r&&(r.unsubscribe(),this.scrollContainers.delete(t))}scrolled(t=hC){return this._platform.isBrowser?new z(r=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let i=t>0?this._scrolled.pipe(cs(t)).subscribe(r):this._scrolled.subscribe(r);return this._scrolledCount++,()=>{i.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):yr()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((t,r)=>this.deregister(r)),this._scrolled.complete()}ancestorScrolled(t,r){let i=this.getAncestorScrollContainers(t);return this.scrolled(r).pipe(ze(o=>!o||i.indexOf(o)>-1))}getAncestorScrollContainers(t){let r=[];return this.scrollContainers.forEach((i,o)=>{this._targetContainsElement(o,t)&&r.push(o)}),r}_targetContainsElement(t,r){let i=lt(r),o=t.getElementRef().nativeElement;do if(i==o)return!0;while(i=i.parentElement);return!1}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();var gC=20,Qi=(()=>{class n{_platform=m(Ee);_listeners;_viewportSize=null;_change=new I;_document=m($);constructor(){let t=m(N),r=m(Re).createRenderer(null,null);t.runOutsideAngular(()=>{if(this._platform.isBrowser){let i=o=>this._change.next(o);this._listeners=[r.listen("window","resize",i),r.listen("window","orientationchange",i)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(t=>t()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let t={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),t}getViewportRect(){let t=this.getViewportScrollPosition(),{width:r,height:i}=this.getViewportSize();return{top:t.top,left:t.left,bottom:t.top+i,right:t.left+r,height:i,width:r}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let t=this._document,r=this._getWindow(),i=t.documentElement,o=i.getBoundingClientRect(),a=-o.top||t.body?.scrollTop||r.scrollY||i.scrollTop||0,s=-o.left||t.body?.scrollLeft||r.scrollX||i.scrollLeft||0;return{top:a,left:s}}change(t=gC){return t>0?this._change.pipe(cs(t)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let t=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:t.innerWidth,height:t.innerHeight}:{width:0,height:0}}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();var Ta=class{_attachedHost=null;attach(e){return this._attachedHost=e,e.attach(this)}detach(){let e=this._attachedHost;e!=null&&(this._attachedHost=null,e.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(e){this._attachedHost=e}},Wp=class extends Ta{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(e,t,r,i,o,a){super(),this.component=e,this.viewContainerRef=t,this.injector=r,this.projectableNodes=i,this.bindings=o||null,this.directives=a||null}},Aa=class extends Ta{templateRef;viewContainerRef;context;injector;constructor(e,t,r,i){super(),this.templateRef=e,this.viewContainerRef=t,this.context=r,this.injector=i}get origin(){return this.templateRef.elementRef}attach(e,t=this.context){return this.context=t,super.attach(e)}detach(){return this.context=void 0,super.detach()}},qp=class extends Ta{element;constructor(e){super(),this.element=e instanceof O?e.nativeElement:e}},Yp=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(e){if(e instanceof Wp)return this._attachedPortal=e,this.attachComponentPortal(e);if(e instanceof Aa)return this._attachedPortal=e,this.attachTemplatePortal(e);if(this.attachDomPortal&&e instanceof qp)return this._attachedPortal=e,this.attachDomPortal(e)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(e){this._disposeFn=e}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},Tc=class extends Yp{outletElement;_appRef;_defaultInjector;constructor(e,t,r){super(),this.outletElement=e,this._appRef=t,this._defaultInjector=r}attachComponentPortal(e){let t;if(e.viewContainerRef){let r=e.injector||e.viewContainerRef.injector,i=r.get(Hr,null,{optional:!0})||void 0;t=e.viewContainerRef.createComponent(e.component,{index:e.viewContainerRef.length,injector:r,ngModuleRef:i,projectableNodes:e.projectableNodes||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0}),this.setDisposeFn(()=>t.destroy())}else{let r=this._appRef,i=e.injector||this._defaultInjector||U.NULL,o=i.get(Oe,r.injector);t=Fl(e.component,{elementInjector:i,environmentInjector:o,projectableNodes:e.projectableNodes||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0}),r.attachView(t.hostView),this.setDisposeFn(()=>{r.viewCount>0&&r.detachView(t.hostView),t.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(t)),this._attachedPortal=e,t}attachTemplatePortal(e){let t=e.viewContainerRef,r=t.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return r.rootNodes.forEach(i=>this.outletElement.appendChild(i)),r.detectChanges(),this.setDisposeFn(()=>{let i=t.indexOf(r);i!==-1&&t.remove(i)}),this._attachedPortal=e,r}attachDomPortal=e=>{let t=e.element;t.parentNode;let r=this.outletElement.ownerDocument.createComment("dom-portal");t.parentNode.insertBefore(r,t),this.outletElement.appendChild(t),this._attachedPortal=e,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(t,r)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(e){return e.hostView.rootNodes[0]}};var Ac=class{enable(){}disable(){}attach(){}};function Zp(n,e){return e.some(t=>{let r=n.bottom<t.top,i=n.top>t.bottom,o=n.right<t.left,a=n.left>t.right;return r||i||o||a})}function bC(n,e){return e.some(t=>{let r=n.top<t.top,i=n.bottom>t.bottom,o=n.left<t.left,a=n.right>t.right;return r||i||o||a})}function Lc(n,e){return new Rc(n.get(Gp),n.get(Qi),n.get(N),e)}var Rc=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(e,t,r,i){this._scrollDispatcher=e,this._viewportRuler=t,this._ngZone=r,this._config=i}attach(e){this._overlayRef,this._overlayRef=e}enable(){if(!this._scrollSubscription){let e=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(e).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let t=this._overlayRef.overlayElement.getBoundingClientRect(),{width:r,height:i}=this._viewportRuler.getViewportSize();Zp(t,[{width:r,height:i,bottom:i,right:r,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}};var Ra=class{positionStrategy;scrollStrategy=new Ac;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(e){if(e){let t=Object.keys(e);for(let r of t)e[r]!==void 0&&(this[r]=e[r])}}};var Oc=class{connectionPair;scrollableViewProperties;constructor(e,t){this.connectionPair=e,this.scrollableViewProperties=t}};var wC=(()=>{class n{_attachedOverlays=[];_document=m($);_isAttached=!1;ngOnDestroy(){this.detach()}add(t){this.remove(t),this._attachedOverlays.push(t)}remove(t){let r=this._attachedOverlays.indexOf(t);r>-1&&this._attachedOverlays.splice(r,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(t,r,i){return i.observers.length<1?!1:t.eventPredicate?t.eventPredicate(r):!0}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})(),DC=(()=>{class n extends wC{_ngZone=m(N);_renderer=m(Re).createRenderer(null,null);_cleanupKeydown;add(t){super.add(t),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=t=>{let r=this._attachedOverlays;for(let i=r.length-1;i>-1;i--){let o=r[i];if(this.canReceiveEvent(o,t,o._keydownEvents)){this._ngZone.run(()=>o._keydownEvents.next(t));break}}};static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})(),EC=(()=>{class n extends wC{_platform=m(Ee);_ngZone=m(N);_renderer=m(Re).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(t){if(super.add(t),!this._isAttached){let r=this._document.body,i={capture:!0},o=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[o.listen(r,"pointerdown",this._pointerDownListener,i),o.listen(r,"click",this._clickListener,i),o.listen(r,"auxclick",this._clickListener,i),o.listen(r,"contextmenu",this._clickListener,i)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=r.style.cursor,r.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(t=>t()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=t=>{this._pointerDownEventTarget=We(t)};_clickListener=t=>{let r=We(t),i=t.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:r;this._pointerDownEventTarget=null;let o=this._attachedOverlays.slice();for(let a=o.length-1;a>-1;a--){let s=o[a],l=s._outsidePointerEvents;if(!(!s.hasAttached()||!this.canReceiveEvent(s,t,l))){if(yC(s.overlayElement,r)||yC(s.overlayElement,i))break;this._ngZone?this._ngZone.run(()=>l.next(t)):l.next(t)}}};static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})();function yC(n,e){let t=typeof ShadowRoot<"u"&&ShadowRoot,r=e;for(;r;){if(r===n)return!0;r=t&&r instanceof ShadowRoot?r.host:r.parentNode}return!1}var SC=(()=>{class n{static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(r,i){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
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
`],encapsulation:2})}return n})(),IC=(()=>{class n{_platform=m(Ee);_containerElement;_document=m($);_styleLoader=m(Je);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t="cdk-overlay-container";if(this._platform.isBrowser||Sp()){let i=this._document.querySelectorAll(`.${t}[platform="server"], .${t}[platform="test"]`);for(let o=0;o<i.length;o++)i[o].remove()}let r=this._document.createElement("div");r.classList.add(t),Sp()?r.setAttribute("platform","test"):this._platform.isBrowser||r.setAttribute("platform","server"),this._document.body.appendChild(r),this._containerElement=r}_loadStyles(){this._styleLoader.load(SC)}static \u0275fac=function(r){return new(r||n)};static \u0275prov=V({token:n,factory:n.\u0275fac})}return n})(),Xp=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(e,t,r,i){this._renderer=t,this._ngZone=r,this.element=e.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=t.listen(this.element,"click",i)}detach(){this._ngZone.runOutsideAngular(()=>{let e=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(e,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),e.style.pointerEvents="none",e.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Qp(n){return n&&n.nodeType===1}var Kp=L([]),Fc=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new I;_attachments=new I;_detachments=new I;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new I;_outsidePointerEvents=new I;_afterNextRenderRef;constructor(e,t,r,i,o,a,s,l,c,d=!1,u,p){this._portalOutlet=e,this._host=t,this._pane=r,this._config=i,this._ngZone=o,this._keyboardDispatcher=a,this._document=s,this._location=l,this._outsideClickDispatcher=c,this._animationsDisabled=d,this._injector=u,this._renderer=p,i.scrollStrategy&&(this._scrollStrategy=i.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=i.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(e){if(this._disposed)return null;this._attachHost();let t=this._portalOutlet.attach(e);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),D(()=>{Kp.update(r=>r.includes(this)?r:[...r,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Ri(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation==="pop-state"){let r=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>r.unsubscribe()}else this._config.disposeOnNavigation==="url-change"&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof t?.onDestroy=="function"&&t.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),t}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let e=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),D(()=>{Kp.update(t=>t.filter(r=>r!==this))}),e}dispose(){if(this._disposed)return;let e=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,e&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,D(()=>{Kp.update(t=>t.filter(r=>r!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(e){e!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=e,this.hasAttached()&&(e.attach(this),this.updatePosition()))}updateSize(e){this._config=C(C({},this._config),e),this._updateElementSize()}setDirection(e){this._config=q(C({},this._config),{direction:e}),this._updateElementDirection()}addPanelClass(e){this._pane&&this._toggleClasses(this._pane,e,!0)}removePanelClass(e){this._pane&&this._toggleClasses(this._pane,e,!1)}getDirection(){let e=this._config.direction;return e?typeof e=="string"?e:e.value:"ltr"}updateScrollStrategy(e){e!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=e,this.hasAttached()&&(e.attach(this),e.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let e=this._pane.style;e.width=Pe(this._config.width),e.height=Pe(this._config.height),e.minWidth=Pe(this._config.minWidth),e.minHeight=Pe(this._config.minHeight),e.maxWidth=Pe(this._config.maxWidth),e.maxHeight=Pe(this._config.maxHeight)}_togglePointerEvents(e){this._pane.style.pointerEvents=e?"":"none"}_attachHost(){if(!this._host.parentElement){let e=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Qp(e)?e.after(this._host):e?.type==="parent"?e.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let e="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new Xp(this._document,this._renderer,this._ngZone,t=>{this._backdropClick.next(t)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(e))}):this._backdropRef.element.classList.add(e)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(e,t,r){let i=Cp(t||[]).filter(o=>!!o);i.length&&(r?e.classList.add(...i):e.classList.remove(...i))}_detachContentWhenEmpty(){let e=!1;try{this._detachContentAfterRenderRef=Ri(()=>{e=!0,this._detachContent()},{injector:this._injector})}catch(t){if(e)throw t;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let e=this._scrollStrategy;e?.disable(),e?.detach?.()}},vC="cdk-overlay-connected-position-bounding-box",VN=/([A-Za-z%]+)$/;function kC(n,e){return new Pc(e,n.get(Qi),n.get($),n.get(Ee),n.get(IC))}var Pc=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new I;_resizeSubscription=ne.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(e,t,r,i,o){this._viewportRuler=t,this._document=r,this._platform=i,this._overlayContainer=o,this.setOrigin(e)}attach(e){this._overlayRef&&this._overlayRef,this._validatePositions(),e.hostElement.classList.add(vC),this._overlayRef=e,this._boundingBox=e.hostElement,this._pane=e.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let e=this._originRect,t=this._overlayRect,r=this._viewportRect,i=this._containerRect,o=[],a;for(let s of this._preferredPositions){let l=this._getOriginPoint(e,i,s),c=this._getOverlayPoint(l,t,s),d=this._getOverlayFit(c,t,r,s);if(d.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(s,l);return}if(this._canFitWithFlexibleDimensions(d,c,r)){o.push({position:s,origin:l,overlayRect:t,boundingBoxRect:this._calculateBoundingBoxRect(l,s)});continue}(!a||a.overlayFit.visibleArea<d.visibleArea)&&(a={overlayFit:d,overlayPoint:c,originPoint:l,position:s,overlayRect:t})}if(o.length){let s=null,l=-1;for(let c of o){let d=c.boundingBoxRect.width*c.boundingBoxRect.height*(c.position.weight||1);d>l&&(l=d,s=c)}this._isPushed=!1,this._applyPosition(s.position,s.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(a.position,a.originPoint);return}this._applyPosition(a.position,a.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&ei(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(vC),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let e=this._lastPosition;e?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(e,this._getOriginPoint(this._originRect,this._containerRect,e))):this.apply()}withScrollableContainers(e){return this._scrollables=e,this}withPositions(e){return this._preferredPositions=e,e.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(e){return this._viewportMargin=e,this}withFlexibleDimensions(e=!0){return this._hasFlexibleDimensions=e,this}withGrowAfterOpen(e=!0){return this._growAfterOpen=e,this}withPush(e=!0){return this._canPush=e,this}withLockedPosition(e=!0){return this._positionLocked=e,this}setOrigin(e){return this._origin=e,this}withDefaultOffsetX(e){return this._offsetX=e,this}withDefaultOffsetY(e){return this._offsetY=e,this}withTransformOriginOn(e){return this._transformOriginSelector=e,this}withPopoverLocation(e){return this._popoverLocation=e,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof O?this._origin.nativeElement:Qp(this._origin)?this._origin:null}_getOriginPoint(e,t,r){let i;if(r.originX=="center")i=e.left+e.width/2;else{let a=this._isRtl()?e.right:e.left,s=this._isRtl()?e.left:e.right;i=r.originX=="start"?a:s}t.left<0&&(i-=t.left);let o;return r.originY=="center"?o=e.top+e.height/2:o=r.originY=="top"?e.top:e.bottom,t.top<0&&(o-=t.top),{x:i,y:o}}_getOverlayPoint(e,t,r){let i;r.overlayX=="center"?i=-t.width/2:r.overlayX==="start"?i=this._isRtl()?-t.width:0:i=this._isRtl()?0:-t.width;let o;return r.overlayY=="center"?o=-t.height/2:o=r.overlayY=="top"?0:-t.height,{x:e.x+i,y:e.y+o}}_getOverlayFit(e,t,r,i){let o=xC(t),{x:a,y:s}=e,l=this._getOffset(i,"x"),c=this._getOffset(i,"y");l&&(a+=l),c&&(s+=c);let d=0-a,u=a+o.width-r.width,p=0-s,f=s+o.height-r.height,h=this._subtractOverflows(o.width,d,u),y=this._subtractOverflows(o.height,p,f),w=h*y;return{visibleArea:w,isCompletelyWithinViewport:o.width*o.height===w,fitsInViewportVertically:y===o.height,fitsInViewportHorizontally:h==o.width}}_canFitWithFlexibleDimensions(e,t,r){if(this._hasFlexibleDimensions){let i=r.bottom-t.y,o=r.right-t.x,a=_C(this._overlayRef.getConfig().minHeight),s=_C(this._overlayRef.getConfig().minWidth),l=e.fitsInViewportVertically||a!=null&&a<=i,c=e.fitsInViewportHorizontally||s!=null&&s<=o;return l&&c}return!1}_pushOverlayOnScreen(e,t,r){if(this._previousPushAmount&&this._positionLocked)return{x:e.x+this._previousPushAmount.x,y:e.y+this._previousPushAmount.y};let i=xC(t),o=this._viewportRect,a=Math.max(e.x+i.width-o.width,0),s=Math.max(e.y+i.height-o.height,0),l=Math.max(o.top-r.top-e.y,0),c=Math.max(o.left-r.left-e.x,0),d=0,u=0;return i.width<=o.width?d=c||-a:d=e.x<this._getViewportMarginStart()?o.left-r.left-e.x:0,i.height<=o.height?u=l||-s:u=e.y<this._getViewportMarginTop()?o.top-r.top-e.y:0,this._previousPushAmount={x:d,y:u},{x:e.x+d,y:e.y+u}}_applyPosition(e,t){if(this._setTransformOrigin(e),this._setOverlayElementStyles(t,e),this._setBoundingBoxStyles(t,e),e.panelClass&&this._addPanelClasses(e.panelClass),this._positionChanges.observers.length){let r=this._getScrollVisibility();if(e!==this._lastPosition||!this._lastScrollVisibility||!jN(this._lastScrollVisibility,r)){let i=new Oc(e,r);this._positionChanges.next(i)}this._lastScrollVisibility=r}this._lastPosition=e,this._isInitialRender=!1}_setTransformOrigin(e){if(!this._transformOriginSelector)return;let t=this._boundingBox.querySelectorAll(this._transformOriginSelector),r,i=e.overlayY;e.overlayX==="center"?r="center":this._isRtl()?r=e.overlayX==="start"?"right":"left":r=e.overlayX==="start"?"left":"right";for(let o=0;o<t.length;o++)t[o].style.transformOrigin=`${r} ${i}`}_calculateBoundingBoxRect(e,t){let r=this._viewportRect,i=this._isRtl(),o,a,s;if(t.overlayY==="top")a=e.y,o=r.height-a+this._getViewportMarginBottom();else if(t.overlayY==="bottom")s=r.height-e.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),o=r.height-s+this._getViewportMarginTop();else{let f=Math.min(r.bottom-e.y+r.top,e.y),h=this._lastBoundingBoxSize.height;o=f*2,a=e.y-f,o>h&&!this._isInitialRender&&!this._growAfterOpen&&(a=e.y-h/2)}let l=t.overlayX==="start"&&!i||t.overlayX==="end"&&i,c=t.overlayX==="end"&&!i||t.overlayX==="start"&&i,d,u,p;if(c)p=r.width-e.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),d=e.x-this._getViewportMarginStart();else if(l)u=e.x,d=r.right-e.x-this._getViewportMarginEnd();else{let f=Math.min(r.right-e.x+r.left,e.x),h=this._lastBoundingBoxSize.width;d=f*2,u=e.x-f,d>h&&!this._isInitialRender&&!this._growAfterOpen&&(u=e.x-h/2)}return{top:a,left:u,bottom:s,right:p,width:d,height:o}}_setBoundingBoxStyles(e,t){let r=this._calculateBoundingBoxRect(e,t);!this._isInitialRender&&!this._growAfterOpen&&(r.height=Math.min(r.height,this._lastBoundingBoxSize.height),r.width=Math.min(r.width,this._lastBoundingBoxSize.width));let i={};if(this._hasExactPosition())i.top=i.left="0",i.bottom=i.right="auto",i.maxHeight=i.maxWidth="",i.width=i.height="100%";else{let o=this._overlayRef.getConfig().maxHeight,a=this._overlayRef.getConfig().maxWidth;i.width=Pe(r.width),i.height=Pe(r.height),i.top=Pe(r.top)||"auto",i.bottom=Pe(r.bottom)||"auto",i.left=Pe(r.left)||"auto",i.right=Pe(r.right)||"auto",t.overlayX==="center"?i.alignItems="center":i.alignItems=t.overlayX==="end"?"flex-end":"flex-start",t.overlayY==="center"?i.justifyContent="center":i.justifyContent=t.overlayY==="bottom"?"flex-end":"flex-start",o&&(i.maxHeight=Pe(o)),a&&(i.maxWidth=Pe(a))}this._lastBoundingBoxSize=r,ei(this._boundingBox.style,i)}_resetBoundingBoxStyles(){ei(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""})}_resetOverlayElementStyles(){ei(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""})}_setOverlayElementStyles(e,t){let r={},i=this._hasExactPosition(),o=this._hasFlexibleDimensions,a=this._overlayRef.getConfig();if(i){let d=this._viewportRuler.getViewportScrollPosition();ei(r,this._getExactOverlayY(t,e,d)),ei(r,this._getExactOverlayX(t,e,d))}else r.position="static";let s="",l=this._getOffset(t,"x"),c=this._getOffset(t,"y");l&&(s+=`translateX(${l}px) `),c&&(s+=`translateY(${c}px)`),r.transform=s.trim(),a.maxHeight&&(i?r.maxHeight=Pe(a.maxHeight):o&&(r.maxHeight="")),a.maxWidth&&(i?r.maxWidth=Pe(a.maxWidth):o&&(r.maxWidth="")),ei(this._pane.style,r)}_getExactOverlayY(e,t,r){let i={top:"",bottom:""},o=this._getOverlayPoint(t,this._overlayRect,e);if(this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,r)),e.overlayY==="bottom"){let a=this._document.documentElement.clientHeight;i.bottom=`${a-(o.y+this._overlayRect.height)}px`}else i.top=Pe(o.y);return i}_getExactOverlayX(e,t,r){let i={left:"",right:""},o=this._getOverlayPoint(t,this._overlayRect,e);this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,r));let a;if(this._isRtl()?a=e.overlayX==="end"?"left":"right":a=e.overlayX==="end"?"right":"left",a==="right"){let s=this._document.documentElement.clientWidth;i.right=`${s-(o.x+this._overlayRect.width)}px`}else i.left=Pe(o.x);return i}_getScrollVisibility(){let e=this._getOriginRect(),t=this._pane.getBoundingClientRect(),r=this._scrollables.map(i=>i.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:bC(e,r),isOriginOutsideView:Zp(e,r),isOverlayClipped:bC(t,r),isOverlayOutsideView:Zp(t,r)}}_subtractOverflows(e,...t){return t.reduce((r,i)=>r-Math.max(i,0),e)}_getNarrowedViewportRect(){let e=this._document.documentElement.clientWidth,t=this._document.documentElement.clientHeight,r=this._viewportRuler.getViewportScrollPosition();return{top:r.top+this._getViewportMarginTop(),left:r.left+this._getViewportMarginStart(),right:r.left+e-this._getViewportMarginEnd(),bottom:r.top+t-this._getViewportMarginBottom(),width:e-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:t-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(e,t){return t==="x"?e.offsetX==null?this._offsetX:e.offsetX:e.offsetY==null?this._offsetY:e.offsetY}_validatePositions(){}_addPanelClasses(e){this._pane&&Cp(e).forEach(t=>{t!==""&&this._appliedPanelClasses.indexOf(t)===-1&&(this._appliedPanelClasses.push(t),this._pane.classList.add(t))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(e=>{this._pane.classList.remove(e)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let e=this._origin;if(e instanceof O)return e.nativeElement.getBoundingClientRect();if(e instanceof Element)return e.getBoundingClientRect();let t=e.width||0,r=e.height||0;return{top:e.y,bottom:e.y+r,left:e.x,right:e.x+t,height:r,width:t}}_getContainerRect(){let e=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",t=this._overlayContainer.getContainerElement();e&&(t.style.display="block");let r=t.getBoundingClientRect();return e&&(t.style.display=""),r}};function ei(n,e){for(let t in e)Object.hasOwn(e,t)&&(n[t]=e[t]);return n}function _C(n){if(typeof n!="number"&&n!=null){let[e,t]=n.split(VN);return!t||t==="px"?parseFloat(e):null}return n||null}function xC(n){return{top:Math.floor(n.top),right:Math.floor(n.right),bottom:Math.floor(n.bottom),left:Math.floor(n.left),width:Math.floor(n.width),height:Math.floor(n.height)}}function jN(n,e){return n===e?!0:n.isOriginClipped===e.isOriginClipped&&n.isOriginOutsideView===e.isOriginOutsideView&&n.isOverlayClipped===e.isOverlayClipped&&n.isOverlayOutsideView===e.isOverlayOutsideView}var Oa=new g("OVERLAY_DEFAULT_CONFIG");function MC(n,e){n.get(Je).load(SC);let t=n.get(IC),r=n.get($),i=n.get(qe),o=n.get(Lt),a=n.get(an),s=n.get(Ce,null,{optional:!0})||n.get(Re).createRenderer(null,null),l=new Ra(e),c=n.get(Oa,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||a.value,!r.body||!("showPopover"in r.body)?l.usePopover=!1:l.usePopover=e?.usePopover??c;let d=r.createElement("div"),u=r.createElement("div");d.id=i.getId("cdk-overlay-"),d.classList.add("cdk-overlay-pane"),u.appendChild(d),l.usePopover&&(u.setAttribute("popover","manual"),u.classList.add("cdk-overlay-popover"));let p=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return Qp(p)?p.after(u):p?.type==="parent"?p.element.appendChild(u):t.getContainerElement().appendChild(u),new Fc(new Tc(d,o,n),u,d,l,n.get(N),n.get(DC),r,n.get(Ll),n.get(EC),e?.disableAnimations??n.get(Do,null,{optional:!0})==="NoopAnimations",n.get(Oe),s)}var BN=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"}],HN=new g("cdk-connected-overlay-scroll-strategy",{providedIn:"root",factory:()=>{let n=m(U);return()=>Lc(n)}}),Ji=(()=>{class n{elementRef=m(O);static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["","cdk-overlay-origin",""],["","overlay-origin",""],["","cdkOverlayOrigin",""]],exportAs:["cdkOverlayOrigin"]})}return n})(),NC=new g("cdk-connected-overlay-default-config"),Vc=(()=>{class n{_dir=m(an,{optional:!0});_injector=m(U);_overlayRef;_templatePortal;_backdropSubscription=ne.EMPTY;_attachSubscription=ne.EMPTY;_detachSubscription=ne.EMPTY;_positionSubscription=ne.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=m(HN);_ngZone=m(N);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(t){this._offsetX=t,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(t){this._offsetY=t,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(t){typeof t!="string"&&this._assignConfig(t)}backdropClick=new ee;positionChange=new ee;attach=new ee;detach=new ee;overlayKeydown=new ee;overlayOutsideClick=new ee;constructor(){let t=m(Yn),r=m(Qt),i=m(NC,{optional:!0}),o=m(Oa,{optional:!0});this.usePopover=o?.usePopover===!1?null:"global",this._templatePortal=new Aa(t,r),this.scrollStrategy=this._scrollStrategyFactory(),i&&this._assignConfig(i)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:"ltr"}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(t){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),t.origin&&this.open&&this._position.apply()),t.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=BN);let t=this._overlayRef=MC(this._injector,this._buildConfig());this._attachSubscription=t.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=t.detachments().subscribe(()=>this.detach.emit()),t.keydownEvents().subscribe(r=>{this.overlayKeydown.next(r),r.keyCode===27&&!this.disableClose&&!on(r)&&(r.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(r=>{let i=this._getOriginElement(),o=We(r);(!i||i!==o&&!i.contains(o))&&this.overlayOutsideClick.next(r)})}_buildConfig(){let t=this._position=this.positionStrategy||this._createPositionStrategy(),r=new Ra({direction:this._dir||"ltr",positionStrategy:t,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(r.height=this.height),(this.minWidth||this.minWidth===0)&&(r.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(r.minHeight=this.minHeight),this.backdropClass&&(r.backdropClass=this.backdropClass),this.panelClass&&(r.panelClass=this.panelClass),r}_updatePositionStrategy(t){let r=this.positions.map(i=>({originX:i.originX,originY:i.originY,overlayX:i.overlayX,overlayY:i.overlayY,offsetX:i.offsetX||this.offsetX,offsetY:i.offsetY||this.offsetY,panelClass:i.panelClass||void 0}));return t.setOrigin(this._getOrigin()).withPositions(r).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?"global":this.usePopover)}_createPositionStrategy(){let t=kC(this._injector,this._getOrigin());return this._updatePositionStrategy(t),t}_getOrigin(){return this.origin instanceof Ji?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof Ji?this.origin.elementRef.nativeElement:this.origin instanceof O?this.origin.nativeElement:typeof Element<"u"&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let t=this._overlayRef;t.getConfig().hasBackdrop=this.hasBackdrop,t.updateSize({width:this._getWidth()}),t.hasAttached()||t.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=t.backdropClick().subscribe(r=>this.backdropClick.emit(r)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(bd(()=>this.positionChange.observers.length>0)).subscribe(r=>{this._ngZone.run(()=>this.positionChange.emit(r)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(t){this.origin=t.origin??this.origin,this.positions=t.positions??this.positions,this.positionStrategy=t.positionStrategy??this.positionStrategy,this.offsetX=t.offsetX??this.offsetX,this.offsetY=t.offsetY??this.offsetY,this.width=t.width??this.width,this.height=t.height??this.height,this.minWidth=t.minWidth??this.minWidth,this.minHeight=t.minHeight??this.minHeight,this.backdropClass=t.backdropClass??this.backdropClass,this.panelClass=t.panelClass??this.panelClass,this.viewportMargin=t.viewportMargin??this.viewportMargin,this.scrollStrategy=t.scrollStrategy??this.scrollStrategy,this.disableClose=t.disableClose??this.disableClose,this.transformOriginSelector=t.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=t.hasBackdrop??this.hasBackdrop,this.lockPosition=t.lockPosition??this.lockPosition,this.flexibleDimensions=t.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=t.growAfterOpen??this.growAfterOpen,this.push=t.push??this.push,this.disposeOnNavigation=t.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=t.usePopover??this.usePopover,this.matchWidth=t.matchWidth??this.matchWidth}static \u0275fac=function(r){return new(r||n)};static \u0275dir=W({type:n,selectors:[["","cdk-connected-overlay",""],["","connected-overlay",""],["","cdkConnectedOverlay",""]],inputs:{origin:[0,"cdkConnectedOverlayOrigin","origin"],positions:[0,"cdkConnectedOverlayPositions","positions"],positionStrategy:[0,"cdkConnectedOverlayPositionStrategy","positionStrategy"],offsetX:[0,"cdkConnectedOverlayOffsetX","offsetX"],offsetY:[0,"cdkConnectedOverlayOffsetY","offsetY"],width:[0,"cdkConnectedOverlayWidth","width"],height:[0,"cdkConnectedOverlayHeight","height"],minWidth:[0,"cdkConnectedOverlayMinWidth","minWidth"],minHeight:[0,"cdkConnectedOverlayMinHeight","minHeight"],backdropClass:[0,"cdkConnectedOverlayBackdropClass","backdropClass"],panelClass:[0,"cdkConnectedOverlayPanelClass","panelClass"],viewportMargin:[0,"cdkConnectedOverlayViewportMargin","viewportMargin"],scrollStrategy:[0,"cdkConnectedOverlayScrollStrategy","scrollStrategy"],open:[0,"cdkConnectedOverlayOpen","open"],disableClose:[0,"cdkConnectedOverlayDisableClose","disableClose"],transformOriginSelector:[0,"cdkConnectedOverlayTransformOriginOn","transformOriginSelector"],hasBackdrop:[2,"cdkConnectedOverlayHasBackdrop","hasBackdrop",K],lockPosition:[2,"cdkConnectedOverlayLockPosition","lockPosition",K],flexibleDimensions:[2,"cdkConnectedOverlayFlexibleDimensions","flexibleDimensions",K],growAfterOpen:[2,"cdkConnectedOverlayGrowAfterOpen","growAfterOpen",K],push:[2,"cdkConnectedOverlayPush","push",K],disposeOnNavigation:[2,"cdkConnectedOverlayDisposeOnNavigation","disposeOnNavigation",t=>t==="url-change"||t==="pop-state"?t:K(t)],usePopover:[0,"cdkConnectedOverlayUsePopover","usePopover"],matchWidth:[2,"cdkConnectedOverlayMatchWidth","matchWidth",K],_config:[0,"cdkConnectedOverlay","_config"]},outputs:{backdropClick:"backdropClick",positionChange:"positionChange",attach:"attach",detach:"detach",overlayKeydown:"overlayKeydown",overlayOutsideClick:"overlayOutsideClick"},exportAs:["cdkConnectedOverlay"],features:[Qe]})}return n})();var TC=(()=>{class n{_animationsDisabled=et();state="unchecked";disabled=!1;appearance="full";static \u0275fac=function(r){return new(r||n)};static \u0275cmp=te({type:n,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(r,i){r&2&&se("mat-pseudo-checkbox-indeterminate",i.state==="indeterminate")("mat-pseudo-checkbox-checked",i.state==="checked")("mat-pseudo-checkbox-disabled",i.disabled)("mat-pseudo-checkbox-minimal",i.appearance==="minimal")("mat-pseudo-checkbox-full",i.appearance==="full")("_mat-animation-noopable",i._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(r,i){},styles:[`.mat-pseudo-checkbox {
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
`],encapsulation:2})}return n})();var eh=new g("MAT_OPTION_PARENT_COMPONENT"),th=new g("MatOptgroup");var Jp=class{source;isUserInput;constructor(e,t=!1){this.source=e,this.isUserInput=t}},Fa=(()=>{class n{_element=m(O);_changeDetectorRef=m(at);_parent=m(eh,{optional:!0});group=m(th,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue="";get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=m(qe).getId("mat-option-");get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(t){this._disabled.set(t)}_disabled=L(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new ee;_text;_stateChanges=new I;constructor(){let t=m(Je);t.load(Zi),t.load(xp),this._signalDisableRipple=!!this._parent&&je(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||"").trim()}select(t=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}deselect(t=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}focus(t,r){let i=this._getHostElement();typeof i.focus=="function"&&i.focus(r)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!on(t)&&(this._selectViaInteraction(),t.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let t=this.viewValue;t!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=t)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(t=!1){this.onSelectionChange.emit(new Jp(this,t))}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["text"],r=[[["mat-icon"]],"*"],i=["mat-icon","*"];function o(l,c){if(l&1&&ge(0,"mat-pseudo-checkbox",1),l&2){let d=Te();Q("disabled",d.disabled)("state",d.selected?"checked":"unchecked")}}function a(l,c){if(l&1&&ge(0,"mat-pseudo-checkbox",3),l&2){let d=Te();Q("disabled",d.disabled)}}function s(l,c){if(l&1&&(v(0,"span",4),j(1),x()),l&2){let d=Te();k(),Go("(",d.group.label,")")}}return te({type:n,selectors:[["mat-option"]],viewQuery:function(c,d){if(c&1&&Ct(t,7),c&2){let u;de(u=ue())&&(d._text=u.first)}},hostAttrs:["role","option",1,"mat-mdc-option","mdc-list-item"],hostVars:11,hostBindings:function(c,d){c&1&&De("click",function(){return d._selectViaInteraction()})("keydown",function(p){return d._handleKeydown(p)}),c&2&&(Vt("id",d.id),we("aria-selected",d.selected)("aria-disabled",d.disabled.toString()),se("mdc-list-item--selected",d.selected)("mat-mdc-option-multiple",d.multiple)("mat-mdc-option-active",d.active)("mdc-list-item--disabled",d.disabled))},inputs:{value:"value",id:"id",disabled:[2,"disabled","disabled",K]},outputs:{onSelectionChange:"onSelectionChange"},exportAs:["matOption"],ngContentSelectors:i,decls:8,vars:5,consts:[["text",""],["aria-hidden","true",1,"mat-mdc-option-pseudo-checkbox",3,"disabled","state"],[1,"mdc-list-item__primary-text"],["state","checked","aria-hidden","true","appearance","minimal",1,"mat-mdc-option-pseudo-checkbox",3,"disabled"],[1,"cdk-visually-hidden"],["aria-hidden","true","mat-ripple","",1,"mat-mdc-option-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"]],template:function(c,d){c&1&&(He(r),ye(0,o,1,2,"mat-pseudo-checkbox",1),ae(1),v(2,"span",2,0),ae(4,1),x(),ye(5,a,1,1,"mat-pseudo-checkbox",3),ye(6,s,2,1,"span",4),ge(7,"div",5)),c&2&&(ve(d.multiple?0:-1),k(5),ve(!d.multiple&&d.selected&&!d.hideSingleSelectionIndicator?5:-1),k(),ve(d.group&&d.group._inert?6:-1),k(),Q("matRippleTrigger",d._getHostElement())("matRippleDisabled",d.disabled||d.disableRipple))},dependencies:[TC,Sc],styles:[`.mat-mdc-option {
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
`],encapsulation:2})})()}return n})();function AC(n,e,t){if(t.length){let r=e.toArray(),i=t.toArray(),o=0;for(let a=0;a<n+1;a++)r[a].group&&r[a].group===i[o]&&o++;return o}return 0}function RC(n,e,t,r){return n<t?n:n+e>t+r?Math.max(0,n-r+e):t}var zN=new g("mat-select-scroll-strategy",{providedIn:"root",factory:()=>{let n=m(U);return()=>Lc(n)}}),UN=new g("MAT_SELECT_CONFIG"),$N=new g("MatSelectTrigger"),nh=class{source;value;constructor(e,t){this.source=e,this.value=t}},rh=(()=>{class n{_viewportRuler=m(Qi);_changeDetectorRef=m(at);_elementRef=m(O);_dir=m(an,{optional:!0});_idGenerator=m(qe);_renderer=m(Ce);_parentFormField=m(Ma,{optional:!0});ngControl=m(nr,{self:!0,optional:!0});_liveAnnouncer=m(jx);_defaultOptions=m(UN,{optional:!0});_animationsDisabled=et();_popoverLocation;_initialized=new I;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"}];_scrollOptionIntoView(t){let r=this.options.toArray()[t];if(r){let i=this.panel.nativeElement,o=AC(t,this.options,this.optionGroups),a=r._getHostElement();t===0&&o===1?i.scrollTop=0:i.scrollTop=RC(a.offsetTop,a.offsetHeight,i.scrollTop,i.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(t){return new nh(this,t)}_scrollStrategyFactory=m(zN);_panelOpen=!1;_compareWith=(t,r)=>t===r;_uid=this._idGenerator.getId("mat-select-");_triggerAriaLabelledBy=null;_previousControl;_destroy=new I;_errorStateTracker;stateChanges=new I;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId("mat-select-value-");_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||"";get focused(){return this._focused||this._panelOpen}_focused=!1;controlType="mat-select";trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(t){this._disableRipple.set(t)}_disableRipple=L(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(t){this._placeholder=t,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(tn.required)??!1}set required(t){this._required=t,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(t){this._selectionModel,this._multiple=t}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(t){this._compareWith=t,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(t){this._assignValue(t)&&this._onChange(t)}_value;ariaLabel="";ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(t){this._errorStateTracker.matcher=t}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(t){this._id=t||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(t){this._errorStateTracker.errorState=t}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<"u"?this._defaultOptions.panelWidth:"auto";canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=ld(()=>{let t=this.options;return t?t.changes.pipe(_r(t),lo(()=>vr(...t.map(r=>r.onSelectionChange)))):this._initialized.pipe(lo(()=>this.optionSelectionChanges))});openedChange=new ee;_openedStream=this.openedChange.pipe(ze(t=>t),_e(()=>{}));_closedStream=this.openedChange.pipe(ze(t=>!t),_e(()=>{}));selectionChange=new ee;valueChange=new ee;constructor(){let t=m(Nc),r=m(da,{optional:!0}),i=m(ua,{optional:!0}),o=m(new Fi("tabindex"),{optional:!0}),a=m(Oa,{optional:!0}),s=m(or,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Xi(t,s||this.ngControl,i,r,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=o==null?0:parseInt(o)||0,this._popoverLocation=a?.usePopover===!1?null:"inline",this.id=this.id}ngOnInit(){this._selectionModel=new Na(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Ze(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Ze(this._destroy)).subscribe(t=>{t.added.forEach(r=>r.select()),t.removed.forEach(r=>r.deselect())}),this.options.changes.pipe(_r(null),Ze(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let t=this._getTriggerAriaLabelledby(),r=this.ngControl;if(t!==this._triggerAriaLabelledBy){let i=this._elementRef.nativeElement;this._triggerAriaLabelledBy=t,t?i.setAttribute("aria-labelledby",t):i.removeAttribute("aria-labelledby")}r&&(this._previousControl!==r.control&&(this._previousControl!==void 0&&r.disabled!==null&&r.disabled!==this.disabled&&(this.disabled=r.disabled),this._previousControl=r.control),this.updateErrorState())}ngOnChanges(t){(t.disabled||t.userAriaDescribedBy)&&this.stateChanges.next(),t.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),t.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(fd(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?"rtl":"ltr"),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{r(),clearTimeout(i),this._cleanupDetach=void 0};let t=this.panel.nativeElement,r=this._renderer.listen(t,"animationend",o=>{o.animationName==="_mat-select-exit"&&(this._cleanupDetach?.(),this._detachOverlay())}),i=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);t.classList.add("mat-select-panel-exit")}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(t){this._assignValue(t)}registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return"";if(this._multiple){let t=this._selectionModel.selected.map(r=>r.viewValue);return this._isRtl()&&t.reverse(),t.join(", ")}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value==="rtl":!1}_handleKeydown(t){this.disabled||(this.panelOpen?this._handleOpenKeydown(t):this._handleClosedKeydown(t))}_handleClosedKeydown(t){let r=t.keyCode,i=r===40||r===38||r===37||r===39,o=r===13||r===32,a=this._keyManager;if(!a.isTyping()&&o&&!on(t)||(this.multiple||t.altKey)&&i)t.preventDefault(),this.open();else if(!this.multiple){let s=this.selected;a.onKeydown(t);let l=this.selected;l&&s!==l&&this._liveAnnouncer.announce(l.viewValue,1e4)}}_handleOpenKeydown(t){let r=this._keyManager,i=t.keyCode,o=i===40||i===38,a=r.isTyping();if(o&&t.altKey)t.preventDefault(),this.close();else if(!a&&(i===13||i===32)&&r.activeItem&&!on(t))t.preventDefault(),r.activeItem._selectViaInteraction();else if(!a&&this._multiple&&i===65&&t.ctrlKey){t.preventDefault();let s=this.options.some(l=>!l.disabled&&!l.selected);this.options.forEach(l=>{l.disabled||(s?l.select():l.deselect())})}else{let s=r.activeItemIndex;r.onKeydown(t),this._multiple&&o&&t.shiftKey&&r.activeItem&&r.activeItemIndex!==s&&r.activeItem._selectViaInteraction()}}_handleOverlayKeydown(t){t.keyCode===27&&!on(t)&&(t.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(t){if(this.options.forEach(r=>r.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&t)Array.isArray(t),t.forEach(r=>this._selectOptionByValue(r)),this._sortValues();else{let r=this._selectOptionByValue(t);r?this._keyManager.updateActiveItem(r):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(t){let r=this.options.find(i=>{if(this._selectionModel.isSelected(i))return!1;try{return(i.value!=null||this.canSelectNullableOptions)&&this._compareWith(i.value,t)}catch{return!1}});return r&&this._selectionModel.select(r),r}_assignValue(t){return t!==this._value||this._multiple&&Array.isArray(t)?(this.options&&this._setSelectionByValue(t),this._value=t,!0):!1}_skipPredicate=t=>this.panelOpen?!1:t.disabled;_getOverlayWidth(t){return this.panelWidth==="auto"?(t instanceof Ji?t.elementRef:t||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?"":this.panelWidth}_syncParentProperties(){if(this.options)for(let t of this.options)t._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new wa(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?"rtl":"ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let t=vr(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Ze(t)).subscribe(r=>{this._onSelect(r.source,r.isUserInput),r.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),vr(...this.options.map(r=>r._stateChanges)).pipe(Ze(t)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(t,r){let i=this._selectionModel.isSelected(t);!this.canSelectNullableOptions&&t.value==null&&!this._multiple?(t.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(t.value)):(i!==t.selected&&(t.selected?this._selectionModel.select(t):this._selectionModel.deselect(t)),r&&this._keyManager.setActiveItem(t),this.multiple&&(this._sortValues(),r&&this.focus())),i!==this._selectionModel.isSelected(t)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let t=this.options.toArray();this._selectionModel.sort((r,i)=>this.sortComparator?this.sortComparator(r,i,t):t.indexOf(r)-t.indexOf(i)),this.stateChanges.next()}}_propagateChanges(t){let r;this.multiple?r=this.selected.map(i=>i.value):r=this.selected?this.selected.value:t,this._value=r,this.valueChange.emit(r),this._onChange(r),this.selectionChange.emit(this._getChangeEvent(r)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let t=-1;for(let r=0;r<this.options.length;r++)if(!this.options.get(r).disabled){t=r;break}this._keyManager.setActiveItem(t)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(t){this._elementRef.nativeElement.focus(t)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let t=this._parentFormField?.getLabelId()||null,r=t?t+" ":"";return this.ariaLabelledby?r+this.ariaLabelledby:t}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let t=this._parentFormField?.getLabelId()||"";return this.ariaLabelledby&&(t+=" "+this.ariaLabelledby),t||(t=this._valueId),t}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(t){let r=this._elementRef.nativeElement;t.length?r.setAttribute("aria-describedby",t.join(" ")):r.removeAttribute("aria-describedby")}onContainerClick(t){let r=We(t);r&&(r.tagName==="MAT-OPTION"||r.classList.contains("cdk-overlay-backdrop")||r.closest(".mat-mdc-select-panel"))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static \u0275fac=function(r){return new(r||n)};static \u0275cmp=(function(){let t=["trigger"],r=["panel"],i=[[["mat-select-trigger"]],"*"],o=["mat-select-trigger","*"];function a(u,p){if(u&1&&(v(0,"span",4),j(1),x()),u&2){let f=Te();k(),jt(f.placeholder)}}function s(u,p){u&1&&ae(0)}function l(u,p){if(u&1&&(v(0,"span",11),j(1),x()),u&2){let f=Te(2);k(),jt(f.triggerValue)}}function c(u,p){if(u&1&&(v(0,"span",5),ye(1,s,1,0)(2,l,2,1,"span",11),x()),u&2){let f=Te();k(),ve(f.customTrigger?1:2)}}function d(u,p){if(u&1){let f=tm();v(0,"div",12,1),De("keydown",function(y){Os(f);let w=Te();return Fs(w._handleKeydown(y))}),ae(2,1),x()}if(u&2){let f=Te();In(f.panelClass),se("mat-select-panel-animations-enabled",!f._animationsDisabled)("mat-primary",f._parentFormField?.color==="primary")("mat-accent",f._parentFormField?.color==="accent")("mat-warn",f._parentFormField?.color==="warn")("mat-undefined",!f._parentFormField?.color),we("id",f.id+"-panel")("aria-multiselectable",f.multiple)("aria-label",f.ariaLabel||null)("aria-labelledby",f._getPanelAriaLabelledby())}}return te({type:n,selectors:[["mat-select"]],contentQueries:function(p,f,h){if(p&1&&Qn(h,$N,5)(h,Fa,5)(h,th,5),p&2){let y;de(y=ue())&&(f.customTrigger=y.first),de(y=ue())&&(f.options=y),de(y=ue())&&(f.optionGroups=y)}},viewQuery:function(p,f){if(p&1&&Ct(t,5)(r,5)(Vc,5),p&2){let h;de(h=ue())&&(f.trigger=h.first),de(h=ue())&&(f.panel=h.first),de(h=ue())&&(f._overlayDir=h.first)}},hostAttrs:["role","combobox","aria-haspopup","listbox",1,"mat-mdc-select"],hostVars:21,hostBindings:function(p,f){p&1&&De("keydown",function(y){return f._handleKeydown(y)})("focus",function(){return f._onFocus()})("blur",function(){return f._onBlur()}),p&2&&(we("id",f.id)("tabindex",f.disabled?-1:f.tabIndex)("aria-controls",f.panelOpen?f.id+"-panel":null)("aria-expanded",f.panelOpen)("aria-label",f.ariaLabel||null)("aria-required",f.required.toString())("aria-disabled",f.disabled.toString())("aria-invalid",f.errorState)("aria-activedescendant",f._getAriaActiveDescendant()),se("mat-mdc-select-disabled",f.disabled)("mat-mdc-select-invalid",f.errorState)("mat-mdc-select-required",f.required)("mat-mdc-select-empty",f.empty)("mat-mdc-select-multiple",f.multiple)("mat-select-open",f.panelOpen))},inputs:{userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],panelClass:"panelClass",disabled:[2,"disabled","disabled",K],disableRipple:[2,"disableRipple","disableRipple",K],tabIndex:[2,"tabIndex","tabIndex",u=>u==null?0:Wr(u)],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",K],placeholder:"placeholder",required:[2,"required","required",K],multiple:[2,"multiple","multiple",K],disableOptionCentering:[2,"disableOptionCentering","disableOptionCentering",K],compareWith:"compareWith",value:"value",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],errorStateMatcher:"errorStateMatcher",typeaheadDebounceInterval:[2,"typeaheadDebounceInterval","typeaheadDebounceInterval",Wr],sortComparator:"sortComparator",id:"id",panelWidth:"panelWidth",canSelectNullableOptions:[2,"canSelectNullableOptions","canSelectNullableOptions",K]},outputs:{openedChange:"openedChange",_openedStream:"opened",_closedStream:"closed",selectionChange:"selectionChange",valueChange:"valueChange"},exportAs:["matSelect"],features:[Ae([{provide:ka,useExisting:n},{provide:eh,useExisting:n}]),Qe],ngContentSelectors:o,decls:11,vars:10,consts:[["fallbackOverlayOrigin","cdkOverlayOrigin","trigger",""],["panel",""],["cdk-overlay-origin","",1,"mat-mdc-select-trigger",3,"click"],[1,"mat-mdc-select-value"],[1,"mat-mdc-select-placeholder","mat-mdc-select-min-line"],[1,"mat-mdc-select-value-text"],[1,"mat-mdc-select-arrow-wrapper"],[1,"mat-mdc-select-arrow"],["viewBox","0 0 24 24","width","24px","height","24px","focusable","false","aria-hidden","true"],["d","M7 10l5 5 5-5z"],["cdk-connected-overlay","","cdkConnectedOverlayHasBackdrop","","cdkConnectedOverlayBackdropClass","cdk-overlay-transparent-backdrop",3,"detach","backdropClick","overlayKeydown","cdkConnectedOverlayDisableClose","cdkConnectedOverlayPanelClass","cdkConnectedOverlayScrollStrategy","cdkConnectedOverlayOrigin","cdkConnectedOverlayPositions","cdkConnectedOverlayWidth","cdkConnectedOverlayFlexibleDimensions","cdkConnectedOverlayUsePopover"],[1,"mat-mdc-select-min-line"],["role","listbox","tabindex","-1",1,"mat-mdc-select-panel","mdc-menu-surface","mdc-menu-surface--open",3,"keydown"]],template:function(p,f){if(p&1&&(He(i),v(0,"div",2,0),De("click",function(){return f.open()}),v(3,"div",3),ye(4,a,2,1,"span",4)(5,c,3,1,"span",5),x(),v(6,"div",6)(7,"div",7),wi(),v(8,"svg",8),ge(9,"path",9),x()()()(),xt(10,d,3,16,"ng-template",10),De("detach",function(){return f.close()})("backdropClick",function(){return f.close()})("overlayKeydown",function(y){return f._handleOverlayKeydown(y)})),p&2){let h=wt(1);k(3),we("id",f._valueId),k(),ve(f.empty?4:5),k(6),Q("cdkConnectedOverlayDisableClose",!0)("cdkConnectedOverlayPanelClass",f._overlayPanelClass)("cdkConnectedOverlayScrollStrategy",f._scrollStrategy)("cdkConnectedOverlayOrigin",f._preferredOverlayOrigin||h)("cdkConnectedOverlayPositions",f._positions)("cdkConnectedOverlayWidth",f._overlayWidth)("cdkConnectedOverlayFlexibleDimensions",!0)("cdkConnectedOverlayUsePopover",f._popoverLocation)}},dependencies:[Ji,Vc],styles:[`@keyframes _mat-select-enter {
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
`],encapsulation:2})})()}return n})();var ah=new g("BUSY_OPTIONS"),GN=class Hc{delay;minDuration;backdrop;message;wrapperClass;templateRef;constructor(){let t=m(ah,{optional:!0});t||(t={}),this.delay=t.delay||0,this.minDuration=t.minDuration||0,this.backdrop=t.backdrop!==void 0?t.backdrop:!0,this.message=t.message||"Please Wait...",this.wrapperClass=t.wrapperClass||""}static \u0275fac=function(r){return new(r||Hc)};static \u0275prov=G({token:Hc,factory:Hc.\u0275fac,providedIn:"root"})},WN=class ih{options=en.required();tracker=en.required();static \u0275fac=function(r){return new(r||ih)};static \u0275cmp=(function(){let t=i=>({options:i});function r(i,o){if(i&1&&(v(0,"div",4)(1,"div",5),ge(2,"div",6)(3,"div",7)(4,"div",8)(5,"div",9)(6,"div",10)(7,"div",11)(8,"div",12)(9,"div",13)(10,"div",14)(11,"div",15)(12,"div",16)(13,"div",17),x(),ge(14,"div",18),x()),i&2){let a=Te();k(14),Q("innerHtml",a.options().message,Vo)}}return te({type:ih,selectors:[["cg-busy"]],inputs:{options:[1,"options"],tracker:[1,"tracker"]},decls:5,vars:9,consts:[["defaultTemplate",""],[3,"hidden"],[1,"cg-busy-backdrop","cg-busy-backdrop-animation",3,"hidden"],[1,"cg-busy-template",3,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"cg-busy-default-sign"],[1,"cg-busy-default-spinner"],[1,"bar1"],[1,"bar2"],[1,"bar3"],[1,"bar4"],[1,"bar5"],[1,"bar6"],[1,"bar7"],[1,"bar8"],[1,"bar9"],[1,"bar10"],[1,"bar11"],[1,"bar12"],[1,"cg-busy-default-text",3,"innerHtml"]],template:function(o,a){if(o&1&&(v(0,"div",1),ge(1,"div",2),Il(2,3),x(),xt(3,r,15,1,"ng-template",null,0,Gr)),o&2){let s=wt(4);In(nm("cg-busy cg-busy-animation ",a.options().wrapperClass)),Q("hidden",!a.tracker().active()),k(),Q("hidden",!a.options().backdrop),k(),Q("ngTemplateOutlet",a.options().templateRef?a.options().templateRef:s)("ngTemplateOutletContext",rm(7,t,a.options()))}},dependencies:[Yo],styles:[`.cg-busy,.cg-busy .cg-busy-template,.cg-busy .cg-busy-backdrop{position:absolute;inset:0;width:100%;height:100%}.cg-busy{z-index:1001;text-align:center}.cg-busy-animation.ng-hide-add,.cg-busy-animation.ng-hide-remove{transition:all .3s ease;display:block!important}.cg-busy-animation.ng-hide-remove{opacity:0;transform:translateY(-40px)}.cg-busy-animation.ng-hide-remove.ng-hide-remove-active,.cg-busy-animation.ng-hide-add{opacity:1;transform:translate(0)}.cg-busy-animation.ng-hide-add.ng-hide-add-active{opacity:0;transform:translateY(-40px)}.cg-busy-backdrop{background-color:#fff;opacity:.7}.cg-busy-backdrop-animation.ng-hide-add,.cg-busy-backdrop-animation.ng-hide-remove{transition:opacity .3s ease;display:block!important}.cg-busy-backdrop-animation.ng-hide{opacity:0}.cg-busy-default-sign{display:inline-block;position:relative;z-index:1002;padding-bottom:6px;color:#333;text-shadow:0 1px 1px rgba(255,255,255,.75);background-color:#e9eeee;border:1px solid #dddddd;border-top-width:0;border-radius:0 0 7px 7px;box-shadow:inset 0 1px #fff3,0 1px 2px #0000000d}.cg-busy-default-text{margin:13px 12px 6px 49px;font-size:16px;color:#555;text-align:left;max-width:400px}.cg-busy-default-spinner{position:absolute;width:25px;height:25px;display:inline-block;top:12px;left:14px}.cg-busy-default-spinner div{width:12%;height:26%;background:#000;position:absolute;left:44.5%;top:37%;opacity:0;animation:cg-busy-spinner-anim 1s linear infinite;border-radius:50px;box-shadow:0 0 3px #0003}.cg-busy-default-spinner div.bar1{transform:rotate(0) translateY(-142%);animation-delay:0s}.cg-busy-default-spinner div.bar2{transform:rotate(30deg) translateY(-142%);animation-delay:-.9167s}.cg-busy-default-spinner div.bar3{transform:rotate(60deg) translateY(-142%);animation-delay:-.833s}.cg-busy-default-spinner div.bar4{transform:rotate(90deg) translateY(-142%);animation-delay:-.75s}.cg-busy-default-spinner div.bar5{transform:rotate(120deg) translateY(-142%);animation-delay:-.667s}.cg-busy-default-spinner div.bar6{transform:rotate(150deg) translateY(-142%);animation-delay:-.5833s}.cg-busy-default-spinner div.bar7{transform:rotate(180deg) translateY(-142%);animation-delay:-.5s}.cg-busy-default-spinner div.bar8{transform:rotate(210deg) translateY(-142%);animation-delay:-.41667s}.cg-busy-default-spinner div.bar9{transform:rotate(240deg) translateY(-142%);animation-delay:-.333s}.cg-busy-default-spinner div.bar10{transform:rotate(270deg) translateY(-142%);animation-delay:-.25s}.cg-busy-default-spinner div.bar11{transform:rotate(300deg) translateY(-142%);animation-delay:-.1667s}.cg-busy-default-spinner div.bar12{transform:rotate(330deg) translateY(-142%);animation-delay:-.0833s}@keyframes cg-busy-spinner-anim{0%{opacity:1}to{opacity:.25}}
`],encapsulation:2})})()},qN=class OC{promises;subscriptions;delayPromise=null;durationPromise=null;active=L(!1);injector=m(U);constructor(){this.promises=[],this.subscriptions=[]}static isPromise(e){return e&&(e instanceof Promise||e instanceof z||e instanceof ne||je(e))}callThen(e,t){if(e.finally)e.finally(t);else if(e.then)e.then(t,t);else if(e instanceof z)e.pipe(ui(t));else if(e instanceof ne)e.add(t);else if(je(e))Fe(()=>{let r=e();D(()=>t(!!r))},{injector:this.injector});else throw new Error("cgBusy expects a Promise ,an Observable, a Subscription, a number or a boolean")}reset(e){if(this.promises=[],e.promises.forEach(t=>{!t||t.$cgBusyFulfilled||this.addPromiseLikeThing(t)}),this.promises.length===0){setTimeout(()=>this.updateActive());return}e.delay?this.delayPromise=window.setTimeout(()=>{this.delayPromise=null,this.updateActive(),this.createMinDuration(e)},e.delay):this.createMinDuration(e),setTimeout(()=>this.updateActive())}createMinDuration(e){e.minDuration&&(this.durationPromise=window.setTimeout(()=>{this.durationPromise=null,this.updateActive()},e.minDuration))}addPromiseLikeThing(e){if(!OC.isPromise(e))throw new Error("cgBusy expects a Promise ,an Observable, a Subscription, a Signal, a number or a boolean");this.promises.indexOf(e)===-1&&(this.promises.push(e),this.callThen(e,(t=!1)=>{t?(e.$cgBusyFulfilled=!1,!this.promises.includes(e)&&this.promises.push(e)):(e.$cgBusyFulfilled=!0,this.promises.includes(e)&&this.promises.splice(this.promises.indexOf(e),1)),this.delayPromise&&this.promises.length===0&&(clearTimeout(this.delayPromise),this.delayPromise=null),this.updateActive()}))}updateActive(){this.active.set(!this.delayPromise&&(!!this.durationPromise||this.promises.length>0))}destroy(){this.delayPromise&&(clearTimeout(this.delayPromise),this.delayPromise=null),this.durationPromise&&(clearTimeout(this.durationPromise),this.durationPromise=null),this.promises=[]}},FC=class oh{cgBusy=en.required();cgBusyConfig=en();tracker=new qN;fakePromiseResolve;$options=E(()=>C(C({},this.defaultOptions),this.cgBusyConfig()));$promise=[];componentRef;viewContainer=m(Qt);defaultOptions=m(GN);renderer=m(Ce);el=m(O);constructor(){this.renderer.setStyle(this.el.nativeElement.parentNode,"position","relative"),this.componentRef=this.viewContainer.createComponent(WN),this.componentRef.setInput("tracker",this.tracker),Fe(()=>{this.componentRef.setInput("options",this.$options()),D(()=>this.tracker.reset({promises:this.$promise,delay:this.$options().delay||0,minDuration:this.$options().minDuration||0}))}),Fe(()=>{this.fakePromiseResolve&&(this.fakePromiseResolve(void 0),this.fakePromiseResolve=void 0);let t=this.cgBusy();Number.isFinite(t)||t===!0||t===!1?t?this.$promise=[new Promise(r=>this.fakePromiseResolve=r)]:this.$promise=[]:Array.isArray(t)?this.$promise=t:this.$promise=[t],D(()=>this.tracker.reset({promises:this.$promise,delay:this.$options().delay||0,minDuration:this.$options().minDuration||0}))})}ngOnDestroy(){this.tracker.destroy(),this.componentRef.destroy(),this.$promise=[],this.fakePromiseResolve=void 0}static \u0275fac=function(r){return new(r||oh)};static \u0275dir=W({type:oh,selectors:[["","cgBusy",""]],inputs:{cgBusy:[1,"cgBusy"],cgBusyConfig:[1,"cgBusyConfig"]},exportAs:["cgBusy"]})};var YN=(n,e,t,r,i)=>({templateRef:n,message:e,backdrop:t,delay:r,minDuration:i}),KN=(n,e)=>e.id;function ZN(n,e){if(n&1&&(v(0,"mat-error"),j(1),x()),n&2){let t=e.$implicit;k(),jt(t.message)}}function XN(n,e){if(n&1&&(v(0,"mat-error"),j(1),x()),n&2){let t=e.$implicit;k(),jt(t.message)}}function QN(n,e){if(n&1&&(v(0,"mat-option",9),j(1),x()),n&2){let t=e.$implicit;Q("value",t),k(),jt(t.label)}}function JN(n,e){if(n&1&&(v(0,"div",14),ge(1,"div",15),x()),n&2){let t=e.options;k(),Q("innerHtml",t.message,Vo)}}var zc=class n{promiseTypes=[{id:0,label:"Promise",value:this.getHttp.bind(this)},{id:1,label:"Observable",value:this.getHttpObserver.bind(this)},{id:2,label:"Subscription",value:this.getHttpSubscription.bind(this)},{id:3,label:"Signal",value:this.getSignal.bind(this)},{id:4,label:"Signal Delayed",value:this.getSignalDelay.bind(this)},{id:5,label:"Number",value:1},{id:6,label:"Number `falsy`",value:0},{id:7,label:"Boolean",value:!0},{id:8,label:"Boolean false",value:!1}];model=L({delay:0,minDuration:0,message:"Please Wait...",backdrop:!0,showCustomTemplate:!1,promiseType:this.promiseTypes[0]});modelForm=ap(this.model,e=>{fp(e.delay,{message:"Delay is required"}),fp(e.minDuration,{message:"MinDuration is required"}),up(e.delay,0,{message:"Minimum value for Delay is 0"}),up(e.minDuration,0,{message:"Minimum value for MinDuration is 0"})},{submission:{action:async()=>{let e=this.modelForm.promiseType().value().value;typeof e=="function"?this.promise=e():this.promise=e}}});promise=!1;http=m(Xl);getHttp(){return ad(this.http.get("https://httpbin.org/delay/3"))}getHttpObserver(){return this.http.get("https://httpbin.org/delay/3")}getHttpSubscription(){return this.http.get("https://httpbin.org/delay/3").subscribe(()=>{})}getSignal(){let e=L(!0);return setTimeout(()=>{e.set(!1)},3e3),e}getSignalDelay(){let e=L(!1);return setTimeout(()=>{e.set(!0)},3e3),setTimeout(()=>{e.set(!1)},6e3),e}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=te({type:n,selectors:[["app-cg-busy"]],decls:103,vars:16,consts:[["customTemplate",""],[1,"layout-column","flex"],[1,"layout-column","layout-gt-md-row","layout-align-space-between","flex"],[1,"flex","layout-column",3,"formRoot"],[1,"mat-headline"],["matInput","","type","number",3,"formField"],["matInput","","type","text",3,"formField"],[3,"formField"],["id","promiseType",3,"formField"],[3,"value"],[1,"layout-row","layout-align-end-center"],["type","submit","mat-raised-button","",3,"disabled"],[1,"flex"],["cols","4","rowHeight","40px","gutterSize","5",3,"cgBusy","cgBusyConfig"],[1,"custom-template"],[1,"custom-message",3,"innerHtml"]],template:function(t,r){if(t&1&&(v(0,"div",1)(1,"div")(2,"h2"),j(3,"angular-busy2"),x(),v(4,"p"),j(5,"Show busy/loading indicators on any Observable, Subscription, Promise, Boolean, Number"),x()(),v(6,"div",2)(7,"form",3)(8,"label",4),j(9,"Demo Options"),x(),v(10,"mat-form-field")(11,"mat-label"),j(12,"Delay (ms)"),x(),v(13,"input",5),Zn(),x(),Uo(14,ZN,2,1,"mat-error",null,Sl),x(),v(16,"mat-form-field")(17,"mat-label"),j(18,"Min Duration (ms)"),x(),v(19,"input",5),Zn(),x(),Uo(20,XN,2,1,"mat-error",null,Sl),x(),v(22,"mat-form-field")(23,"mat-label"),j(24,"Message"),x(),v(25,"input",6),Zn(),x()(),v(26,"mat-checkbox",7),Zn(),j(27,"Show Backdrop"),x(),v(28,"mat-checkbox",7),Zn(),j(29,"Show Custom Template"),x(),v(30,"mat-form-field")(31,"mat-label"),j(32,"Promise type"),x(),v(33,"mat-select",8),Zn(),Uo(34,QN,2,2,"mat-option",9,KN),x()(),v(36,"div",10)(37,"button",11),j(38,"Demo"),x()()(),v(39,"div",12)(40,"mat-grid-list",13)(41,"mat-grid-tile")(42,"b"),j(43,"#"),x()(),v(44,"mat-grid-tile")(45,"b"),j(46,"First Name"),x()(),v(47,"mat-grid-tile")(48,"b"),j(49,"Last Name"),x()(),v(50,"mat-grid-tile")(51,"b"),j(52,"Username"),x()(),v(53,"mat-grid-tile")(54,"div"),j(55,"1"),x()(),v(56,"mat-grid-tile")(57,"div"),j(58,"Mark"),x()(),v(59,"mat-grid-tile")(60,"div"),j(61,"Otto"),x()(),v(62,"mat-grid-tile")(63,"div"),j(64,"@mdo"),x()(),v(65,"mat-grid-tile")(66,"div"),j(67,"2"),x()(),v(68,"mat-grid-tile")(69,"div"),j(70,"Mark"),x()(),v(71,"mat-grid-tile")(72,"div"),j(73,"Otto"),x()(),v(74,"mat-grid-tile")(75,"div"),j(76,"@TwBootstrap"),x()(),v(77,"mat-grid-tile")(78,"div"),j(79,"3"),x()(),v(80,"mat-grid-tile")(81,"div"),j(82,"Jacob"),x()(),v(83,"mat-grid-tile")(84,"div"),j(85,"Thornton"),x()(),v(86,"mat-grid-tile")(87,"div"),j(88,"@fat"),x()(),v(89,"mat-grid-tile")(90,"div"),j(91,"4"),x()(),v(92,"mat-grid-tile")(93,"div"),j(94,"Larry"),x()(),v(95,"mat-grid-tile")(96,"div"),j(97,"the Bird"),x()(),v(98,"mat-grid-tile")(99,"div"),j(100,"@twitter"),x()()()()()(),xt(101,JN,2,1,"ng-template",null,0,Gr)),t&2){let i=wt(102);k(7),Q("formRoot",r.modelForm),k(6),Q("formField",r.modelForm.delay),Xn(),k(),$o(r.modelForm.delay().errors()),k(5),Q("formField",r.modelForm.minDuration),Xn(),k(),$o(r.modelForm.minDuration().errors()),k(5),Q("formField",r.modelForm.message),Xn(),k(),Q("formField",r.modelForm.backdrop),Xn(),k(2),Q("formField",r.modelForm.showCustomTemplate),Xn(),k(5),Q("formField",r.modelForm.promiseType),Xn(),k(),$o(r.promiseTypes),k(3),Q("disabled",!r.modelForm().valid()),k(3),Q("cgBusy",r.promise)("cgBusyConfig",im(10,YN,r.modelForm.showCustomTemplate().value()?i:null,r.modelForm.message().value(),r.modelForm.backdrop().value(),r.modelForm.delay().value(),r.modelForm.minDuration().value()))}},dependencies:[FC,wx,Dx,Rp,Jx,Up,$p,nC,Bp,pC,Ia,Fa,rh],styles:['mat-grid-list[_ngcontent-%COMP%]{min-width:400px}.custom-template[_ngcontent-%COMP%]{background:url("./media/finalfantasy-TPUY5RPS.gif") no-repeat 50% 20px;width:100%;height:100%;position:absolute}.custom-message[_ngcontent-%COMP%]{text-align:center;font-size:26px;position:absolute;top:100px;width:100%;text-shadow:1px 1px 2px white,-1px -1px 2px white,-4px 4px 4px white,-4px 4px 4px white}.mat-select[_ngcontent-%COMP%]{margin-top:25px}.flex[_ngcontent-%COMP%]{flex:1 auto}.layout-column[_ngcontent-%COMP%]{display:flex;flex-direction:column}.layout-row[_ngcontent-%COMP%]{display:flex;flex-direction:row}@media(min-width:1280px){.layout-gt-md-row[_ngcontent-%COMP%]{display:flex;flex-direction:row}}.layout-align-space-between[_ngcontent-%COMP%]{justify-content:space-between}.layout-align-end-center[_ngcontent-%COMP%]{align-items:center;justify-content:flex-end}[_nghost-%COMP%]{padding:8px;width:100%;height:100%;display:flex;flex-direction:column;box-sizing:border-box}']})};var PC={providers:[bu(),om(),Sm(),{provide:ah,useValue:{minDuration:1e4}}]};xm(zc,PC).catch(n=>console.log(n));
