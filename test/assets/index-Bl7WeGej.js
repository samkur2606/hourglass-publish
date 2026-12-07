(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var wd={exports:{}},cl={};var zv;function GE(){if(zv)return cl;zv=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:s,type:r,key:h,ref:l!==void 0?l:null,props:c}}return cl.Fragment=e,cl.jsx=i,cl.jsxs=i,cl}var Iv;function VE(){return Iv||(Iv=1,wd.exports=GE()),wd.exports}var B=VE(),Dd={exports:{}},fe={};var Bv;function kE(){if(Bv)return fe;Bv=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),x=Symbol.iterator;function T(H){return H===null||typeof H!="object"?null:(H=x&&H[x]||H["@@iterator"],typeof H=="function"?H:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function N(H,dt,tt){this.props=H,this.context=dt,this.refs=y,this.updater=tt||A}N.prototype.isReactComponent={},N.prototype.setState=function(H,dt){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,dt,"setState")},N.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function U(){}U.prototype=N.prototype;function C(H,dt,tt){this.props=H,this.context=dt,this.refs=y,this.updater=tt||A}var F=C.prototype=new U;F.constructor=C,M(F,N.prototype),F.isPureReactComponent=!0;var L=Array.isArray;function P(){}var V={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function w(H,dt,tt){var it=tt.ref;return{$$typeof:s,type:H,key:dt,ref:it!==void 0?it:null,props:tt}}function X(H,dt){return w(H.type,dt,H.props)}function K(H){return typeof H=="object"&&H!==null&&H.$$typeof===s}function ot(H){var dt={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function(tt){return dt[tt]})}var pt=/\/+/g;function ct(H,dt){return typeof H=="object"&&H!==null&&H.key!=null?ot(""+H.key):dt.toString(36)}function j(H){switch(H.status){case"fulfilled":return H.value;case"rejected":throw H.reason;default:switch(typeof H.status=="string"?H.then(P,P):(H.status="pending",H.then(function(dt){H.status==="pending"&&(H.status="fulfilled",H.value=dt)},function(dt){H.status==="pending"&&(H.status="rejected",H.reason=dt)})),H.status){case"fulfilled":return H.value;case"rejected":throw H.reason}}throw H}function st(H,dt,tt,it,bt){var wt=typeof H;(wt==="undefined"||wt==="boolean")&&(H=null);var Rt=!1;if(H===null)Rt=!0;else switch(wt){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(H.$$typeof){case s:case e:Rt=!0;break;case _:return Rt=H._init,st(Rt(H._payload),dt,tt,it,bt)}}if(Rt)return bt=bt(H),Rt=it===""?"."+ct(H,0):it,L(bt)?(tt="",Rt!=null&&(tt=Rt.replace(pt,"$&/")+"/"),st(bt,dt,tt,"",function(I){return I})):bt!=null&&(K(bt)&&(bt=X(bt,tt+(bt.key==null||H&&H.key===bt.key?"":(""+bt.key).replace(pt,"$&/")+"/")+Rt)),dt.push(bt)),1;Rt=0;var Tt=it===""?".":it+":";if(L(H))for(var qt=0;qt<H.length;qt++)it=H[qt],wt=Tt+ct(it,qt),Rt+=st(it,dt,tt,wt,bt);else if(qt=T(H),typeof qt=="function")for(H=qt.call(H),qt=0;!(it=H.next()).done;)it=it.value,wt=Tt+ct(it,qt++),Rt+=st(it,dt,tt,wt,bt);else if(wt==="object"){if(typeof H.then=="function")return st(j(H),dt,tt,it,bt);throw dt=String(H),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function Q(H,dt,tt){if(H==null)return H;var it=[],bt=0;return st(H,it,"","",function(wt){return dt.call(tt,wt,bt++)}),it}function _t(H){if(H._status===-1){var dt=H._result,tt=dt();tt.then(function(it){(H._status===0||H._status===-1)&&(H._status=1,H._result=it,tt.status===void 0&&(tt.status="fulfilled",tt.value=it))},function(it){(H._status===0||H._status===-1)&&(H._status=2,H._result=it,tt.status===void 0&&(tt.status="rejected",tt.reason=it))}),H._status===-1&&(H._status=0,H._result=tt)}if(H._status===1)return H._result.default;throw H._result}var xt=typeof reportError=="function"?reportError:function(H){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof H=="object"&&H!==null&&typeof H.message=="string"?String(H.message):String(H),error:H});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",H);return}console.error(H)};function Vt(H){var dt=V.T,tt={};tt.types=dt!==null?dt.types:null,V.T=tt;try{var it=H(),bt=V.S;bt!==null&&bt(tt,it),typeof it=="object"&&it!==null&&typeof it.then=="function"&&it.then(P,xt)}catch(wt){xt(wt)}finally{dt!==null&&tt.types!==null&&(dt.types=tt.types),V.T=dt}}function oe(H){var dt=V.T;if(dt!==null){var tt=dt.types;tt===null?dt.types=[H]:tt.indexOf(H)===-1&&tt.push(H)}else Vt(oe.bind(null,H))}var he={map:Q,forEach:function(H,dt,tt){Q(H,function(){dt.apply(this,arguments)},tt)},count:function(H){var dt=0;return Q(H,function(){dt++}),dt},toArray:function(H){return Q(H,function(dt){return dt})||[]},only:function(H){if(!K(H))throw Error("React.Children.only expected to receive a single React element child.");return H}};return fe.Activity=p,fe.Children=he,fe.Component=N,fe.Fragment=i,fe.Profiler=l,fe.PureComponent=C,fe.StrictMode=r,fe.Suspense=g,fe.ViewTransition=S,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,fe.__COMPILER_RUNTIME={__proto__:null,c:function(H){return V.H.useMemoCache(H)}},fe.addTransitionType=oe,fe.cache=function(H){return function(){return H.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(H,dt,tt){if(H==null)throw Error("The argument must be a React element, but you passed "+H+".");var it=M({},H.props),bt=H.key;if(dt!=null)for(wt in dt.key!==void 0&&(bt=""+dt.key),dt)!D.call(dt,wt)||wt==="key"||wt==="__self"||wt==="__source"||wt==="ref"&&dt.ref===void 0||(it[wt]=dt[wt]);var wt=arguments.length-2;if(wt===1)it.children=tt;else if(1<wt){for(var Rt=Array(wt),Tt=0;Tt<wt;Tt++)Rt[Tt]=arguments[Tt+2];it.children=Rt}return w(H.type,bt,it)},fe.createContext=function(H){return H={$$typeof:h,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null},H.Provider=H,H.Consumer={$$typeof:c,_context:H},H},fe.createElement=function(H,dt,tt){var it,bt={},wt=null;if(dt!=null)for(it in dt.key!==void 0&&(wt=""+dt.key),dt)D.call(dt,it)&&it!=="key"&&it!=="__self"&&it!=="__source"&&(bt[it]=dt[it]);var Rt=arguments.length-2;if(Rt===1)bt.children=tt;else if(1<Rt){for(var Tt=Array(Rt),qt=0;qt<Rt;qt++)Tt[qt]=arguments[qt+2];bt.children=Tt}if(H&&H.defaultProps)for(it in Rt=H.defaultProps,Rt)bt[it]===void 0&&(bt[it]=Rt[it]);return w(H,wt,bt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(H){return{$$typeof:d,render:H}},fe.isValidElement=K,fe.lazy=function(H){return{$$typeof:_,_payload:{_status:-1,_result:H},_init:_t}},fe.memo=function(H,dt){return{$$typeof:m,type:H,compare:dt===void 0?null:dt}},fe.startTransition=Vt,fe.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},fe.use=function(H){return V.H.use(H)},fe.useActionState=function(H,dt,tt){return V.H.useActionState(H,dt,tt)},fe.useCallback=function(H,dt){return V.H.useCallback(H,dt)},fe.useContext=function(H){return V.H.useContext(H)},fe.useDebugValue=function(){},fe.useDeferredValue=function(H,dt){return V.H.useDeferredValue(H,dt)},fe.useEffect=function(H,dt){return V.H.useEffect(H,dt)},fe.useEffectEvent=function(H){return V.H.useEffectEvent(H)},fe.useId=function(){return V.H.useId()},fe.useImperativeHandle=function(H,dt,tt){return V.H.useImperativeHandle(H,dt,tt)},fe.useInsertionEffect=function(H,dt){return V.H.useInsertionEffect(H,dt)},fe.useLayoutEffect=function(H,dt){return V.H.useLayoutEffect(H,dt)},fe.useMemo=function(H,dt){return V.H.useMemo(H,dt)},fe.useOptimistic=function(H,dt){return V.H.useOptimistic(H,dt)},fe.useReducer=function(H,dt,tt){return V.H.useReducer(H,dt,tt)},fe.useRef=function(H){return V.H.useRef(H)},fe.useState=function(H){return V.H.useState(H)},fe.useSyncExternalStore=function(H,dt,tt){return V.H.useSyncExternalStore(H,dt,tt)},fe.useTransition=function(){return V.H.useTransition()},fe.version="19.3.0",fe}var Fv;function dm(){return Fv||(Fv=1,Dd.exports=kE()),Dd.exports}var $t=dm(),Ud={exports:{}},fl={},Nd={exports:{}},Ld={};var Hv;function XE(){return Hv||(Hv=1,(function(s){function e(j,st){var Q=j.length;j.push(st);t:for(;0<Q;){var _t=Q-1>>>1,xt=j[_t];if(0<l(xt,st))j[_t]=st,j[Q]=xt,Q=_t;else break t}}function i(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var st=j[0],Q=j.pop();if(Q!==st){j[0]=Q;t:for(var _t=0,xt=j.length,Vt=xt>>>1;_t<Vt;){var oe=2*(_t+1)-1,he=j[oe],H=oe+1,dt=j[H];if(0>l(he,Q))H<xt&&0>l(dt,he)?(j[_t]=dt,j[H]=Q,_t=H):(j[_t]=he,j[oe]=Q,_t=oe);else if(H<xt&&0>l(dt,Q))j[_t]=dt,j[H]=Q,_t=H;else break t}}return st}function l(j,st){var Q=j.sortIndex-st.sortIndex;return Q!==0?Q:j.id-st.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();s.unstable_now=function(){return h.now()-d}}var g=[],m=[],_=1,p=null,S=3,x=!1,T=!1,A=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function C(j){for(var st=i(m);st!==null;){if(st.callback===null)r(m);else if(st.startTime<=j)r(m),st.sortIndex=st.expirationTime,e(g,st);else break;st=i(m)}}function F(j){if(A=!1,C(j),!T)if(i(g)!==null)T=!0,L||(L=!0,K());else{var st=i(m);st!==null&&ct(F,st.startTime-j)}}var L=!1,P=-1,V=5,D=-1;function w(){return M?!0:!(s.unstable_now()-D<V)}function X(){if(M=!1,L){var j=s.unstable_now();D=j;var st=!0;try{t:{T=!1,A&&(A=!1,N(P),P=-1),x=!0;var Q=S;try{e:{for(C(j),p=i(g);p!==null&&!(p.expirationTime>j&&w());){var _t=p.callback;if(typeof _t=="function"){p.callback=null,S=p.priorityLevel;var xt=_t(p.expirationTime<=j);if(j=s.unstable_now(),typeof xt=="function"){p.callback=xt,C(j),st=!0;break e}p===i(g)&&r(g),C(j)}else r(g);p=i(g)}if(p!==null)st=!0;else{var Vt=i(m);Vt!==null&&ct(F,Vt.startTime-j),st=!1}}break t}finally{p=null,S=Q,x=!1}st=void 0}}finally{st?K():L=!1}}}var K;if(typeof U=="function")K=function(){U(X)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,pt=ot.port2;ot.port1.onmessage=X,K=function(){pt.postMessage(null)}}else K=function(){y(X,0)};function ct(j,st){P=y(function(){j(s.unstable_now())},st)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(j){j.callback=null},s.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<j?Math.floor(1e3/j):5},s.unstable_getCurrentPriorityLevel=function(){return S},s.unstable_next=function(j){switch(S){case 1:case 2:case 3:var st=3;break;default:st=S}var Q=S;S=st;try{return j()}finally{S=Q}},s.unstable_requestPaint=function(){M=!0},s.unstable_runWithPriority=function(j,st){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var Q=S;S=j;try{return st()}finally{S=Q}},s.unstable_scheduleCallback=function(j,st,Q){var _t=s.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?_t+Q:_t):Q=_t,j){case 1:var xt=-1;break;case 2:xt=250;break;case 5:xt=1073741823;break;case 4:xt=1e4;break;default:xt=5e3}return xt=Q+xt,j={id:_++,callback:st,priorityLevel:j,startTime:Q,expirationTime:xt,sortIndex:-1},Q>_t?(j.sortIndex=Q,e(m,j),i(g)===null&&j===i(m)&&(A?(N(P),P=-1):A=!0,ct(F,Q-_t))):(j.sortIndex=xt,e(g,j),T||x||(T=!0,L||(L=!0,K()))),j},s.unstable_shouldYield=w,s.unstable_wrapCallback=function(j){var st=S;return function(){var Q=S;S=st;try{return j.apply(this,arguments)}finally{S=Q}}}})(Ld)),Ld}var Gv;function qE(){return Gv||(Gv=1,Nd.exports=XE()),Nd.exports}var Od={exports:{}},Un={};var Vv;function jE(){if(Vv)return Un;Vv=1;var s=dm();function e(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)p+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,p,S){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:x===h?h:""+x,children:_,containerInfo:p,implementation:S}}var g=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Un.browser=function(_){return{$$typeof:c,_reason:_}},Un.createPortal=function(_,p){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(_,p,null,S)},Un.flushSync=function(_){var p=g.T,S=r.p;try{if(g.T=null,r.p=2,_)return _()}finally{g.T=p,r.p=S,r.d.f()}},Un.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(_,p))},Un.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},Un.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var S=p.as,x=m(S,p.crossOrigin),T=typeof p.integrity=="string"?p.integrity:void 0,A=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;S==="style"?r.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:x,integrity:T,fetchPriority:A}):S==="script"&&r.d.X(_,{crossOrigin:x,integrity:T,fetchPriority:A,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Un.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var S=m(p.as,p.crossOrigin);r.d.M(_,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(_)},Un.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var S=p.as,x=m(S,p.crossOrigin);r.d.L(_,S,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Un.preloadModule=function(_,p){if(typeof _=="string")if(p){var S=m(p.as,p.crossOrigin);r.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(_)},Un.requestFormReset=function(_){r.d.r(_)},Un.unstable_batchedUpdates=function(_,p){return _(p)},Un.useFormState=function(_,p,S){return g.H.useFormState(_,p,S)},Un.useFormStatus=function(){return g.H.useHostTransitionStatus()},Un.version="19.3.0",Un}var kv;function YE(){if(kv)return Od.exports;kv=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Od.exports=jE(),Od.exports}var Xv;function WE(){if(Xv)return fl;Xv=1;var s=qE(),e=dm(),i=YE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(c(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return g(u),t;if(f===o)return g(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==o.return)a=u,o=f;else{for(var v=!1,b=u.child;b;){if(b===a){v=!0,a=u,o=f;break}if(b===o){v=!0,o=u,a=f;break}b=b.sibling}if(!v){for(b=f.child;b;){if(b===a){v=!0,a=f,o=u;break}if(b===o){v=!0,o=f,a=u;break}b=b.sibling}if(!v)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,o,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,o,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,o,u,f))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function x(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,o))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var y=null,N=null;function U(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function C(t,n,a){return t===a?(N=t,!1):t===n?(N!==null&&(y=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function L(t,n,a){for(var o=0,u=t;u;u=a(u))o++;u=0;for(var f=n;f;f=a(f))u++;for(;0<o-u;)t=a(t),o--;for(;0<u-o;)n=a(n),u--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,V=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),X=Symbol.for("react.fragment"),K=Symbol.for("react.strict_mode"),ot=Symbol.for("react.profiler"),pt=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),Vt=Symbol.for("react.activity"),oe=Symbol.for("react.legacy_hidden"),he=Symbol.for("react.memo_cache_sentinel"),H=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),tt=Symbol.iterator;function it(t){return t===null||typeof t!="object"?null:(t=tt&&t[tt]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function wt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case X:return"Fragment";case ot:return"Profiler";case K:return"StrictMode";case st:return"Suspense";case Q:return"SuspenseList";case Vt:return"Activity";case H:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case ct:return t.displayName||"Context";case pt:return(t._context.displayName||"Context")+".Consumer";case j:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:wt(t.type)||"Memo";case xt:n=t._payload,t=t._init;try{return wt(t(n))}catch{}}return null}var Rt=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I={pending:!1,data:null,method:null,action:null},Pe=[],se=-1;function Qt(t){return{current:t}}function Lt(t){0>se||(t.current=Pe[se],Pe[se]=null,se--)}function ie(t,n){se++,Pe[se]=t.current,t.current=n}var Gt=Qt(null),le=Qt(null),we=Qt(null),Ge=Qt(null);function O(t,n){switch(ie(we,n),ie(le,t),ie(Gt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?q_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=q_(n),t=j_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Lt(Gt),ie(Gt,t)}function E(){Lt(Gt),Lt(le),Lt(we)}function q(t){var n=t.memoizedState;n!==null&&(Vs._currentValue=n.memoizedState,ie(Ge,t)),n=Gt.current;var a=j_(n,t.type);n!==a&&(ie(le,t),ie(Gt,a))}function ft(t){le.current===t&&(Lt(Gt),Lt(le)),Ge.current===t&&(Lt(Ge),Vs._currentValue=I)}var vt,ht;function It(t){if(vt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);vt=n&&n[1]||"",ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vt+t+ht}var At=!1;function Xt(t,n){if(!t||At)return"";At=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ot){var Y=Ot}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ot){Y=Ot}gt=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){Y=Ot}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ot){if(Ot&&Y&&typeof Ot.stack=="string")return[Ot.stack,Y.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),v=f[0],b=f[1];if(v&&b){var z=v.split(`
`),Z=b.split(`
`);for(u=o=0;o<z.length&&!z[o].includes("DetermineComponentFrameRoot");)o++;for(;u<Z.length&&!Z[u].includes("DetermineComponentFrameRoot");)u++;if(o===z.length||u===Z.length)for(o=z.length-1,u=Z.length-1;1<=o&&0<=u&&z[o]!==Z[u];)u--;for(;1<=o&&0<=u;o--,u--)if(z[o]!==Z[u]){if(o!==1||u!==1)do if(o--,u--,0>u||z[o]!==Z[u]){var at=`
`+z[o].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=o&&0<=u);break}}}finally{At=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?It(a):""}function zt(t,n){switch(t.tag){case 26:case 27:case 5:return It(t.type);case 16:return It("Lazy");case 13:return t.child!==n&&n!==null?It("Suspense Fallback"):It("Suspense");case 19:return It("SuspenseList");case 0:case 15:return Xt(t.type,!1);case 11:return Xt(t.type.render,!1);case 1:return Xt(t.type,!0);case 31:return It("Activity");case 30:return It("ViewTransition");default:return""}}function yt(t){try{var n="",a=null;do n+=zt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Pt=Object.prototype.hasOwnProperty,Jt=s.unstable_scheduleCallback,Ht=s.unstable_cancelCallback,Dt=s.unstable_shouldYield,ae=s.unstable_requestPaint,G=s.unstable_now,Et=s.unstable_getCurrentPriorityLevel,Ut=s.unstable_ImmediatePriority,jt=s.unstable_UserBlockingPriority,Mt=s.unstable_NormalPriority,St=s.unstable_LowPriority,Kt=s.unstable_IdlePriority,de=s.log,qe=s.unstable_setDisableYieldValue,be=null,tn=null;function gn(t){if(typeof de=="function"&&qe(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(be,t)}catch{}}var Nn=Math.clz32?Math.clz32:Hl,ua=Math.log,yo=Math.LN2;function Hl(t){return t>>>=0,t===0?32:31-(ua(t)/yo|0)|0}var Sr=256,ca=262144,yr=4194304;function gi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function xr(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var b=o&134217727;return b!==0?(o=b&~f,o!==0?u=gi(o):(v&=b,v!==0?u=gi(v):a||(a=b&~t,a!==0&&(u=gi(a))))):(b=o&~f,b!==0?u=gi(b):v!==0?u=gi(v):a||(a=o&~t,a!==0&&(u=gi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Na(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Gl(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var o=31-Nn(a),u=1<<o;n|=t[o],a&=~u}return n}function nf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vl(){var t=yr;return yr<<=1,(yr&62914560)===0&&(yr=4194304),t}function xo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Mr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function af(t,n,a,o,u,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,z=t.expirationTimes,Z=t.hiddenUpdates;for(a=v&~a;0<a;){var at=31-Nn(a),gt=1<<at;b[at]=0,z[at]=-1;var Y=Z[at];if(Y!==null)for(Z[at]=null,at=0;at<Y.length;at++){var nt=Y[at];nt!==null&&(nt.lane&=-536870913)}a&=~gt}o!==0&&R(t,o,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function R(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Nn(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function J(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Nn(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function lt(t,n){var a=n&-n;return a=(a&42)!==0?1:ut(a),(a&(t.suspendedLanes|n))!==0?0:a}function ut(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function $(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ct(){var t=qt.p;return t!==0?t:(t=window.event,t===void 0?32:wv(t.type))}function Bt(t,n){var a=qt.p;try{return qt.p=t,n()}finally{qt.p=a}}var kt=Math.random().toString(36).slice(2),Nt="__reactFiber$"+kt,Wt="__reactProps$"+kt,re="__reactContainer$"+kt,ee="__reactEvents$"+kt,xe="__reactListeners$"+kt,Fe="__reactHandles$"+kt,Je="__reactResources$"+kt,ze="__reactMarker$"+kt,De="__reactLoad$"+kt;function ne(t){delete t[Nt],delete t[Wt],delete t[xe],delete t[Fe]}function Ie(t){var n;if(n=t[Nt])return n;for(var a=t.parentNode;a;){if(n=a[re]||a[Nt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=uv(t);t!==null;){if(a=t[Nt])return a;t=uv(t)}return n}t=a,a=t.parentNode}return null}function ve(t){if(t=t[Nt]||t[re]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function _n(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ni(t){var n=t[Je];return n||(n=t[Je]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ue(t){t[ze]=!0}function La(t){t[De]=void 0}var Ze=new Set,Bn={};function cn(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Bn[t]=n,t=0;t<n.length;t++)Ze.add(n[t])}var Ln=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),rs={},qi={};function sx(t){return Pt.call(qi,t)?!0:Pt.call(rs,t)?!1:Ln.test(t)?qi[t]=!0:(rs[t]=!0,!1)}var Ne=!1;function Um(){var t=Ne;return Ne=!1,t}function kl(t,n,a){if(sx(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Xl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function fa(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,o)}}function ii(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Nm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ox(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function rf(t){if(!t._valueTracker){var n=Nm(t)?"checked":"value";t._valueTracker=ox(t,n,""+t[n])}}function Lm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=Nm(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}var lx=/[\n"\\]/g;function _i(t){return t.replace(lx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function sf(t,n,a,o,u,f,v,b){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ii(n)):t.value!==""+ii(n)&&(t.value=""+ii(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?of(t,ii(t.value)):of(t,ii(n)):a!=null?of(t,ii(a)):o!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ii(b):t.removeAttribute("name")}function Om(t,n,a,o,u,f,v,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){rf(t);return}a=a!=null?""+ii(a):"",n=n!=null?""+ii(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=b?t.checked:!!o,t.defaultChecked=!!o,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),rf(t)}function of(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ss(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+ii(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Pm(t,n,a){if(n!=null&&(n=""+ii(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ii(a):""}function zm(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(Rt(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=ii(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),rf(t)}function os(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var ux=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Im(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||ux.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Bm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",Ne=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&(Im(t,u,o),Ne=!0)}else for(var f in n)n.hasOwnProperty(f)&&Im(t,f,n[f])}function lf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),fx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ql(t){return fx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ji(){}var uf=null;function cf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ls=null,us=null;function Fm(t){var n=ve(t);if(n&&(t=n.stateNode)){var a=t[Wt]||null;t:switch(t=n.stateNode,n.type){case"input":if(sf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_i(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[Wt]||null;if(!u)throw Error(r(90));sf(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&Lm(o)}break t;case"textarea":Pm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ss(t,!!a.multiple,n,!1)}}}var ff=!1;function Hm(t,n,a){if(ff)return t(n,a);ff=!0;try{var o=t(n);return o}finally{if(ff=!1,(ls!==null||us!==null)&&(qu(),ls&&(n=ls,t=us,us=ls=null,Fm(n),t)))for(n=0;n<t.length;n++)Fm(t[n])}}function Mo(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Wt]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),hf=!1;if(ha)try{var Eo={};Object.defineProperty(Eo,"passive",{get:function(){hf=!0}}),window.addEventListener("test",Eo,Eo),window.removeEventListener("test",Eo,Eo)}catch{hf=!1}var Oa=null,df=null,jl=null;function Gm(){if(jl)return jl;var t,n=df,a=n.length,o,u="value"in Oa?Oa.value:Oa.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var v=a-t;for(o=1;o<=v&&n[a-o]===u[f-o];o++);return jl=u.slice(t,1<o?1-o:void 0)}function Yl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Wl(){return!0}function Vm(){return!1}function Fn(t){function n(a,o,u,f,v){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Wl:Vm,this.isPropagationStopped=Vm,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Wl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Wl)},persist:function(){},isPersistent:Wl}),n}var Pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=Fn(Pa),To=P({},Pa,{view:0,detail:0}),hx=Fn(To),pf,mf,bo,Kl=P({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_f,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==bo&&(bo&&t.type==="mousemove"?(pf=t.screenX-bo.screenX,mf=t.screenY-bo.screenY):mf=pf=0,bo=t),pf)},movementY:function(t){return"movementY"in t?t.movementY:mf}}),km=Fn(Kl),dx=P({},Kl,{dataTransfer:0}),px=Fn(dx),mx=P({},To,{relatedTarget:0}),gf=Fn(mx),gx=P({},Pa,{animationName:0,elapsedTime:0,pseudoElement:0}),_x=Fn(gx),vx=P({},Pa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Sx=Fn(vx),yx=P({},Pa,{data:0}),Xm=Fn(yx),xx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Mx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ex={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Tx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ex[t])?!!n[t]:!1}function _f(){return Tx}var bx=P({},To,{key:function(t){if(t.key){var n=xx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Yl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Mx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_f,charCode:function(t){return t.type==="keypress"?Yl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Yl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ax=Fn(bx),Rx=P({},Kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qm=Fn(Rx),Cx=P({},Pa,{submitter:0}),wx=Fn(Cx),Dx=P({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_f}),Ux=Fn(Dx),Nx=P({},Pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Lx=Fn(Nx),Ox=P({},Kl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Px=Fn(Ox),zx=P({},Pa,{newState:0,oldState:0,source:0}),Ix=Fn(zx),Bx=[9,13,27,32],vf=ha&&"CompositionEvent"in window,Ao=null;ha&&"documentMode"in document&&(Ao=document.documentMode);var Fx=ha&&"TextEvent"in window&&!Ao,jm=ha&&(!vf||Ao&&8<Ao&&11>=Ao),Ym=" ",Wm=!1;function Zm(t,n){switch(t){case"keyup":return Bx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Km(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var cs=!1;function Hx(t,n){switch(t){case"compositionend":return Km(n);case"keypress":return n.which!==32?null:(Wm=!0,Ym);case"textInput":return t=n.data,t===Ym&&Wm?null:t;default:return null}}function Gx(t,n){if(cs)return t==="compositionend"||!vf&&Zm(t,n)?(t=Gm(),jl=df=Oa=null,cs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return jm&&n.locale!=="ko"?null:n.data;default:return null}}var Vx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Vx[t.type]:n==="textarea"}function Jm(t,n,a,o){ls?us?us.push(o):us=[o]:ls=o,n=Qu(n,"onChange"),0<n.length&&(a=new Zl("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Ro=null,Co=null;function kx(t){F_(t,0)}function Ql(t){var n=_n(t);if(Lm(n))return t}function $m(t,n){if(t==="change")return n}var tg=!1;if(ha){var Sf;if(ha){var yf="oninput"in document;if(!yf){var eg=document.createElement("div");eg.setAttribute("oninput","return;"),yf=typeof eg.oninput=="function"}Sf=yf}else Sf=!1;tg=Sf&&(!document.documentMode||9<document.documentMode)}function ng(){Ro&&(Ro.detachEvent("onpropertychange",ig),Co=Ro=null)}function ig(t){if(t.propertyName==="value"&&Ql(Co)){var n=[];Jm(n,Co,t,cf(t)),Hm(kx,n)}}function Xx(t,n,a){t==="focusin"?(ng(),Ro=n,Co=a,Ro.attachEvent("onpropertychange",ig)):t==="focusout"&&ng()}function qx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ql(Co)}function jx(t,n){if(t==="click")return Ql(n)}function Yx(t,n){if(t==="input"||t==="change")return Ql(n)}function Wx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ai=typeof Object.is=="function"?Object.is:Wx;function wo(t,n){if(ai(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!Pt.call(n,u)||!ai(t[u],n[u]))return!1}return!0}function xf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ag(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function rg(t,n){var a=ag(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=ag(a)}}function sg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?sg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function og(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=xf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=xf(t.document)}return n}function Mf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Zx=ha&&"documentMode"in document&&11>=document.documentMode,fs=null,Ef=null,Do=null,Tf=!1;function lg(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Tf||fs==null||fs!==xf(o)||(o=fs,"selectionStart"in o&&Mf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Do&&wo(Do,o)||(Do=o,o=Qu(Ef,"onSelect"),0<o.length&&(n=new Zl("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=fs)))}function Er(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var hs={animationend:Er("Animation","AnimationEnd"),animationiteration:Er("Animation","AnimationIteration"),animationstart:Er("Animation","AnimationStart"),transitionrun:Er("Transition","TransitionRun"),transitionstart:Er("Transition","TransitionStart"),transitioncancel:Er("Transition","TransitionCancel"),transitionend:Er("Transition","TransitionEnd")},bf={},ug={};ha&&(ug=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function Tr(t){if(bf[t])return bf[t];if(!hs[t])return t;var n=hs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in ug)return bf[t]=n[a];return t}var cg=Tr("animationend"),fg=Tr("animationiteration"),hg=Tr("animationstart"),Kx=Tr("transitionrun"),Qx=Tr("transitionstart"),Jx=Tr("transitioncancel"),dg=Tr("transitionend"),pg=new Map,Af="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Af.push("scrollEnd");function Li(t,n){pg.set(t,n),cn(n,[t])}var $x=0;function da(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ii.identifierPrefix;var a=$x++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function mg(t){if(t==null||typeof t=="string")return t;var n=null,a=Ns;if(a!==null)for(var o=0;o<a.length;o++){var u=t[a[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function pa(t,n){return t=mg(t),n=mg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Jl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},vi=[],ds=0,Rf=0;function $l(){for(var t=ds,n=Rf=ds=0;n<t;){var a=vi[n];vi[n++]=null;var o=vi[n];vi[n++]=null;var u=vi[n];vi[n++]=null;var f=vi[n];if(vi[n++]=null,o!==null&&u!==null){var v=o.pending;v===null?u.next=u:(u.next=v.next,v.next=u),o.pending=u}f!==0&&gg(a,u,f)}}function tu(t,n,a,o){vi[ds++]=t,vi[ds++]=n,vi[ds++]=a,vi[ds++]=o,Rf|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Cf(t,n,a,o){return tu(t,n,a,o),eu(t)}function br(t,n){return tu(t,null,null,n),eu(t)}function gg(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Nn(a),t=f.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function eu(t){if(50<Jo)throw Jo=0,Xu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ps={};function tM(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,n,a,o){return new tM(t,n,a,o)}function wf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ma(t,n){var a=t.alternate;return a===null?(a=qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function _g(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function nu(t,n,a,o,u,f){var v=0;if(o=t,typeof o=="function")wf(o)&&(v=1);else if(typeof o=="string")v=CE(t,a,Gt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(o){case Vt:return t=qn(31,a,n,u),t.elementType=Vt,t.lanes=f,t;case X:return Ar(a.children,u,f,n);case K:v=8,u|=24;break;case ot:return t=qn(12,a,n,u|2),t.elementType=ot,t.lanes=f,t;case st:return t=qn(13,a,n,u),t.elementType=st,t.lanes=f,t;case Q:return t=qn(19,a,n,u),t.elementType=Q,t.lanes=f,t;case oe:case H:return t=u|32,t=qn(30,a,n,t),t.elementType=H,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case ct:v=10;break t;case pt:v=9;break t;case j:v=11;break t;case _t:v=14;break t;case xt:v=16,o=null;break t}v=29,a=Error(r(130,t===null?"null":typeof t,"")),o=null}return n=qn(v,a,n,u),n.elementType=t,n.type=o,n.lanes=f,n}function Ar(t,n,a,o){return t=qn(7,t,o,n),t.lanes=a,t}function Df(t,n,a){return t=qn(6,t,null,n),t.lanes=a,t}function vg(t){var n=qn(18,null,null,0);return n.stateNode=t,n}function Uf(t,n,a){return n=qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Sg=new WeakMap;function Si(t,n){if(typeof t=="object"&&t!==null){var a=Sg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:yt(n)},Sg.set(t,n),n)}return{value:t,source:n,stack:yt(n)}}var ms=[],gs=0,iu=null,Uo=0,yi=[],xi=0,za=null,Yi=1,Wi="";function ga(t,n){ms[gs++]=Uo,ms[gs++]=iu,iu=t,Uo=n}function yg(t,n,a){yi[xi++]=Yi,yi[xi++]=Wi,yi[xi++]=za,za=t;var o=Yi;t=Wi;var u=32-Nn(o)-1;o&=~(1<<u),a+=1;var f=32-Nn(n)+u;if(30<f){var v=u-u%5;f=(o&(1<<v)-1).toString(32),o>>=v,u-=v,Yi=1<<32-Nn(n)+u|a<<u|o,Wi=f+t}else Yi=1<<f|a<<u|o,Wi=t}function au(t){t.return!==null&&(ga(t,1),yg(t,1,0))}function Nf(t){for(;t===iu;)iu=ms[--gs],ms[gs]=null,Uo=ms[--gs],ms[gs]=null;for(;t===za;)za=yi[--xi],yi[xi]=null,Wi=yi[--xi],yi[xi]=null,Yi=yi[--xi],yi[xi]=null}function xg(t,n){yi[xi++]=Yi,yi[xi++]=Wi,yi[xi++]=za,Yi=n.id,Wi=n.overflow,za=t}var xn=null,Ke=null,Se=!1,Ia=null,Mi=!1,Lf=Error(r(519));function Ba(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw No(Si(n,t)),Lf}function Mg(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[Nt]=t,n[Wt]=o,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<tl.length;a++)Te(tl[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),Om(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),zm(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||k_(n.textContent,a)?(o.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),o.onScroll!=null&&Te("scroll",n),o.onScrollEnd!=null&&Te("scrollend",n),o.onClick!=null&&(n.onclick=ji),n=!0):n=!1,n||Ba(t,!0)}function ru(t){for(xn=t.return;xn;)switch(xn.tag){case 5:case 31:case 13:Mi=!1;return;case 27:case 3:Mi=!0;return;default:xn=xn.return}}function _s(t){if(t!==xn)return!1;if(!Se)return ru(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||ud(t.type,t.memoizedProps)),a=!a),a&&Ke&&Ba(t),ru(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ke=lv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ke=lv(t)}else n===27?(n=Ke,tr(t.type)?(t=vd,vd=null,Ke=t):Ke=n):Ke=xn?Ti(t.stateNode.nextSibling):null;return!0}function Rr(){Ke=xn=null,Se=!1}function Of(){var t=Ia;return t!==null&&(Wn===null?Wn=t:Wn.push.apply(Wn,t),Ia=null),t}function No(t){Ia===null?Ia=[t]:Ia.push(t)}var Pf=Qt(null),Cr=null,_a=null;function Fa(t,n,a){ie(Pf,n._currentValue),n._currentValue=a}function va(t){t._currentValue=Pf.current,Lt(Pf)}function su(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function zf(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var z=0;z<n.length;z++)if(b.context===n[z]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),su(f.return,a,t),o||(v=null);break t}f=b.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(r(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),su(v,a,t),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),su(u.return,a,t),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function wr(t,n,a,o){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(r(387));if(v=v.memoizedProps,v!==null){var b=u.type;ai(u.pendingProps.value,v.value)||(t!==null?t.push(b):t=[b])}}else if(u===Ge.current){if(v=u.alternate,v===null)throw Error(r(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Vs):t=[Vs])}u=u.return}return t!==null&&zf(n,t,a,o),n.flags|=262144,t!==null}function ou(t){for(t=t.firstContext;t!==null;){if(!ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Dr(t){Cr=t,_a=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function An(t){return Eg(Cr,t)}function lu(t,n){return Cr===null&&Dr(t),Eg(t,n)}function Eg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},_a===null){if(t===null)throw Error(r(308));_a=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else _a=_a.next=n;return a}var eM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},nM=s.unstable_scheduleCallback,iM=s.unstable_NormalPriority,fn={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function If(){return{controller:new eM,data:new Map,refCount:0}}function Lo(t){t.refCount--,t.refCount===0&&nM(iM,function(){t.controller.abort()})}function Tg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];a.indexOf(o)===-1&&a.push(o)}}}var Oo=null;function aM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Po=null,Bf=0,Ur=0,vs=null;function rM(t,n){if(Po===null){var a=Po=[];Bf=0,Ur=td(),vs={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Bf++,n.then(bg,bg),n}function bg(){if(--Bf===0&&(Oo=null,Po!==null)){vs!==null&&(vs.status="fulfilled");var t=Po;Po=null,Ur=0,vs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function sM(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var Ag=Tt.S;Tt.S=function(t,n){if(v_=G(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&rM(t,n),Oo!==null)for(var a=zs;a!==null;)Tg(a,Oo),a=a.next;if(a=t.types,a!==null){for(var o=zs;o!==null;)Tg(o,a),o=o.next;if(Ur!==0){o=Oo,o===null&&(o=Oo=[]);for(var u=0;u<a.length;u++){var f=a[u];o.indexOf(f)===-1&&o.push(f)}}}Ag!==null&&Ag(t,n)};var Nr=Qt(null);function Ff(){var t=Nr.current;return t!==null?t:We.pooledCache}function uu(t,n){n===null?ie(Nr,Nr.current):ie(Nr,n.pool)}function Rg(){var t=Ff();return t===null?null:{parent:fn._currentValue,pool:t}}var Ss=Error(r(460)),Hf=Error(r(474)),cu=Error(r(542)),fu={then:function(){}};function Cg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function wg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ji,ji),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ug(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(ji,ji);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ug(t),t}throw Or=n,Ss}}function Lr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Or=a,Ss):a}}var Or=null;function Dg(){if(Or===null)throw Error(r(459));var t=Or;return Or=null,t}function Ug(t){if(t===Ss||t===cu)throw Error(r(483))}var ys=null,zo=0;function hu(t){var n=zo;return zo+=1,ys===null&&(ys=[]),wg(ys,t,n)}function Ha(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function du(t,n){throw n.$$typeof===V?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Ng(t){function n(W,k){if(t){var et=W.deletions;et===null?(W.deletions=[k],W.flags|=16):et.push(k)}}function a(W,k){if(!t)return null;for(;k!==null;)n(W,k),k=k.sibling;return null}function o(W){for(var k=new Map;W!==null;)W.key===null?k.set(W.index,W):k.set(W.key,W),W=W.sibling;return k}function u(W,k){return W=ma(W,k),W.index=0,W.sibling=null,W}function f(W,k,et){return W.index=et,t?(et=W.alternate,et!==null?(et=et.index,et<k?(W.flags|=2,k):et):(W.flags|=134217730,k)):(W.flags|=1048576,k)}function v(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function b(W,k,et,mt){return k===null||k.tag!==6?(k=Df(et,W.mode,mt),k.return=W,k):(k=u(k,et),k.return=W,k)}function z(W,k,et,mt){var Yt=et.type;return Yt===X?(W=at(W,k,et.props.children,mt,et.key),Ha(W,et),W):k!==null&&(k.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===xt&&Lr(Yt)===k.type)?(k=u(k,et.props),Ha(k,et),k.return=W,k):(k=nu(et.type,et.key,et.props,null,W.mode,mt),Ha(k,et),k.return=W,k)}function Z(W,k,et,mt){return k===null||k.tag!==4||k.stateNode.containerInfo!==et.containerInfo||k.stateNode.implementation!==et.implementation?(k=Uf(et,W.mode,mt),k.return=W,k):(k=u(k,et.children||[]),k.return=W,k)}function at(W,k,et,mt,Yt){return k===null||k.tag!==7?(k=Ar(et,W.mode,mt,Yt),k.return=W,k):(k=u(k,et),k.return=W,k)}function gt(W,k,et){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Df(""+k,W.mode,et),k.return=W,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case D:return et=nu(k.type,k.key,k.props,null,W.mode,et),Ha(et,k),et.return=W,et;case w:return k=Uf(k,W.mode,et),k.return=W,k;case xt:return k=Lr(k),gt(W,k,et)}if(Rt(k)||it(k))return k=Ar(k,W.mode,et,null),k.return=W,k;if(typeof k.then=="function")return gt(W,hu(k),et);if(k.$$typeof===ct)return gt(W,lu(W,k),et);du(W,k)}return null}function Y(W,k,et,mt){var Yt=k!==null?k.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Yt!==null?null:b(W,k,""+et,mt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case D:return et.key===Yt?z(W,k,et,mt):null;case w:return et.key===Yt?Z(W,k,et,mt):null;case xt:return et=Lr(et),Y(W,k,et,mt)}if(Rt(et)||it(et))return Yt!==null?null:at(W,k,et,mt,null);if(typeof et.then=="function")return Y(W,k,hu(et),mt);if(et.$$typeof===ct)return Y(W,k,lu(W,et),mt);du(W,et)}return null}function nt(W,k,et,mt,Yt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return W=W.get(et)||null,b(k,W,""+mt,Yt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case D:return W=W.get(mt.key===null?et:mt.key)||null,z(k,W,mt,Yt);case w:return W=W.get(mt.key===null?et:mt.key)||null,Z(k,W,mt,Yt);case xt:return mt=Lr(mt),nt(W,k,et,mt,Yt)}if(Rt(mt)||it(mt))return W=W.get(et)||null,at(k,W,mt,Yt,null);if(typeof mt.then=="function")return nt(W,k,et,hu(mt),Yt);if(mt.$$typeof===ct)return nt(W,k,et,lu(k,mt),Yt);du(k,mt)}return null}function Ot(W,k,et,mt){for(var Yt=null,Re=null,te=k,ue=k=0,pn=null;te!==null&&ue<et.length;ue++){te.index>ue?(pn=te,te=null):pn=te.sibling;var Ce=Y(W,te,et[ue],mt);if(Ce===null){te===null&&(te=pn);break}t&&te&&Ce.alternate===null&&n(W,te),k=f(Ce,k,ue),Re===null?Yt=Ce:Re.sibling=Ce,Re=Ce,te=pn}if(ue===et.length)return a(W,te),Se&&ga(W,ue),Yt;if(te===null){for(;ue<et.length;ue++)te=gt(W,et[ue],mt),te!==null&&(k=f(te,k,ue),Re===null?Yt=te:Re.sibling=te,Re=te);return Se&&ga(W,ue),Yt}for(te=o(te);ue<et.length;ue++)pn=nt(te,W,ue,et[ue],mt),pn!==null&&(t&&(Ce=pn.alternate,Ce!==null&&te.delete(Ce.key===null?ue:Ce.key)),k=f(pn,k,ue),Re===null?Yt=pn:Re.sibling=pn,Re=pn);return t&&te.forEach(function(rr){return n(W,rr)}),Se&&ga(W,ue),Yt}function Zt(W,k,et,mt){if(et==null)throw Error(r(151));for(var Yt=null,Re=null,te=k,ue=k=0,pn=null,Ce=et.next();te!==null&&!Ce.done;ue++,Ce=et.next()){te.index>ue?(pn=te,te=null):pn=te.sibling;var rr=Y(W,te,Ce.value,mt);if(rr===null){te===null&&(te=pn);break}t&&te&&rr.alternate===null&&n(W,te),k=f(rr,k,ue),Re===null?Yt=rr:Re.sibling=rr,Re=rr,te=pn}if(Ce.done)return a(W,te),Se&&ga(W,ue),Yt;if(te===null){for(;!Ce.done;ue++,Ce=et.next())Ce=gt(W,Ce.value,mt),Ce!==null&&(k=f(Ce,k,ue),Re===null?Yt=Ce:Re.sibling=Ce,Re=Ce);return Se&&ga(W,ue),Yt}for(te=o(te);!Ce.done;ue++,Ce=et.next())Ce=nt(te,W,ue,Ce.value,mt),Ce!==null&&(t&&(pn=Ce.alternate,pn!==null&&te.delete(pn.key===null?ue:pn.key)),k=f(Ce,k,ue),Re===null?Yt=Ce:Re.sibling=Ce,Re=Ce);return t&&te.forEach(function(HE){return n(W,HE)}),Se&&ga(W,ue),Yt}function me(W,k,et,mt){if(typeof et=="object"&&et!==null&&et.type===X&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case D:t:{for(var Yt=et.key;k!==null;){if(k.key===Yt){if(Yt=et.type,Yt===X){if(k.tag===7){a(W,k.sibling),mt=u(k,et.props.children),Ha(mt,et),mt.return=W,W=mt;break t}}else if(k.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===xt&&Lr(Yt)===k.type){a(W,k.sibling),mt=u(k,et.props),Ha(mt,et),mt.return=W,W=mt;break t}a(W,k);break}else n(W,k);k=k.sibling}et.type===X?(mt=Ar(et.props.children,W.mode,mt,et.key),Ha(mt,et),mt.return=W,W=mt):(mt=nu(et.type,et.key,et.props,null,W.mode,mt),Ha(mt,et),mt.return=W,W=mt)}return v(W);case w:t:{for(Yt=et.key;k!==null;){if(k.key===Yt)if(k.tag===4&&k.stateNode.containerInfo===et.containerInfo&&k.stateNode.implementation===et.implementation){a(W,k.sibling),mt=u(k,et.children||[]),mt.return=W,W=mt;break t}else{a(W,k);break}else n(W,k);k=k.sibling}mt=Uf(et,W.mode,mt),mt.return=W,W=mt}return v(W);case xt:return et=Lr(et),me(W,k,et,mt)}if(Rt(et))return Ot(W,k,et,mt);if(it(et)){if(Yt=it(et),typeof Yt!="function")throw Error(r(150));return et=Yt.call(et),Zt(W,k,et,mt)}if(typeof et.then=="function")return me(W,k,hu(et),mt);if(et.$$typeof===ct)return me(W,k,lu(W,et),mt);du(W,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,k!==null&&k.tag===6?(a(W,k.sibling),mt=u(k,et),mt.return=W,W=mt):(a(W,k),mt=Df(et,W.mode,mt),mt.return=W,W=mt),v(W)):a(W,k)}return function(W,k,et,mt){try{zo=0;var Yt=me(W,k,et,mt);return ys=null,Yt}catch(te){if(te===Ss||te===cu)throw te;var Re=qn(29,te,null,W.mode);return Re.lanes=mt,Re.return=W,Re}}}var Pr=Ng(!0),Lg=Ng(!1),Ga=!1;function Gf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Vf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Va(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ka(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Be&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=eu(t),gg(t,null,a),n}return tu(t,o,n,a),eu(t)}function Io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,J(t,a)}}function kf(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Xf=!1;function Bo(){if(Xf){var t=vs;if(t!==null)throw t}}function Fo(t,n,a,o){Xf=!1;var u=t.updateQueue;Ga=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var z=b,Z=z.next;z.next=null,v===null?f=Z:v.next=Z,v=z;var at=t.alternate;at!==null&&(at=at.updateQueue,b=at.lastBaseUpdate,b!==v&&(b===null?at.firstBaseUpdate=Z:b.next=Z,at.lastBaseUpdate=z))}if(f!==null){var gt=u.baseState;v=0,at=Z=z=null,b=f;do{var Y=b.lane&-536870913,nt=Y!==b.lane;if(nt?(Ae&Y)===Y:(o&Y)===Y){Y!==0&&Y===Ur&&(Xf=!0),at!==null&&(at=at.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ot=t,Zt=b;Y=n;var me=a;switch(Zt.tag){case 1:if(Ot=Zt.payload,typeof Ot=="function"){gt=Ot.call(me,gt,Y);break t}gt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Zt.payload,Y=typeof Ot=="function"?Ot.call(me,gt,Y):Ot,Y==null)break t;gt=P({},gt,Y);break t;case 2:Ga=!0}}Y=b.callback,Y!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=u.callbacks,nt===null?u.callbacks=[Y]:nt.push(Y))}else nt={lane:Y,tag:b.tag,payload:b.payload,callback:b.callback,next:null},at===null?(Z=at=nt,z=gt):at=at.next=nt,v|=Y;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;nt=b,b=nt.next,nt.next=null,u.lastBaseUpdate=nt,u.shared.pending=null}}while(!0);at===null&&(z=gt),u.baseState=z,u.firstBaseUpdate=Z,u.lastBaseUpdate=at,f===null&&(u.shared.lanes=0),Ka|=v,t.lanes=v,t.memoizedState=gt}}function Og(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Pg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Og(a[t],n)}var Xa=Qt(null),pu=Qt(0);function zg(t,n){t=Ea,ie(pu,t),ie(Xa,n),Ea=t|n.baseLanes}function qf(){ie(pu,Ea),ie(Xa,Xa.current)}function jf(){Ea=pu.current,Lt(Xa),Lt(pu)}var Rn=Qt(null),On=null;function qa(t){var n=t.alternate;ie(Cn,Cn.current&1),ie(Rn,t),On===null&&(n===null||Xa.current!==null||n.memoizedState!==null)&&(On=t)}function Yf(t){ie(Cn,Cn.current),ie(Rn,t),On===null&&(On=t)}function Ig(t){t.tag===22?(ie(Cn,Cn.current),ie(Rn,t),On===null&&(On=t)):ja()}function ja(){ie(Cn,Cn.current),ie(Rn,Rn.current)}function ri(t){Lt(Rn),On===t&&(On=null),Lt(Cn)}var Cn=Qt(0);function Ho(t,n){ie(Rn,Rn.current),ie(Cn,n)}function Wf(t){Lt(Cn),Lt(Rn),On===t&&(On=null)}function mu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||gd(a)||_d(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Sa=0,pe=null,je=null,hn=null,gu=!1,xs=!1,zr=!1,_u=0,Go=0,Ms=null,oM=0;function rn(){throw Error(r(321))}function Zf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ai(t[a],n[a]))return!1;return!0}function Kf(t,n,a,o,u,f){return Sa=f,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?y0:x0,zr=!1,f=a(o,u),zr=!1,xs&&(f=Fg(n,a,o,u)),Bg(t),f}function Bg(t){Tt.H=Tu;var n=je!==null&&je.next!==null;if(Sa=0,hn=je=pe=null,gu=!1,Go=0,Ms=null,n)throw Error(r(300));t===null||dn||(t=t.dependencies,t!==null&&ou(t)&&(dn=!0))}function Fg(t,n,a,o){pe=t;var u=0;do{if(xs&&(Ms=null),Go=0,xs=!1,25<=u)throw Error(r(301));if(u+=1,hn=je=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Tt.H=mM,f=n(a,o)}while(xs);return f}function lM(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?Vo(n):n,t=t.useState()[0],(je!==null?je.memoizedState:null)!==t&&(pe.flags|=1024),n}function Qf(){var t=_u!==0;return _u=0,t}function Jf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function $f(t){if(gu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}gu=!1}Sa=0,hn=je=pe=null,xs=!1,Go=_u=0,Ms=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?pe.memoizedState=hn=t:hn=hn.next=t,hn}function un(){if(je===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=je.next;var n=hn===null?pe.memoizedState:hn.next;if(n!==null)hn=n,je=t;else{if(t===null)throw pe.alternate===null?Error(r(467)):Error(r(310));je=t,t={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},hn===null?pe.memoizedState=hn=t:hn=hn.next=t}return hn}function vu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(t){var n=Go;return Go+=1,Ms===null&&(Ms=[]),t=wg(Ms,t,n),n=pe,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?y0:x0),t}function Su(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vo(t);if(t.$$typeof===dt)return;if(t.$$typeof===ct)return An(t)}throw Error(r(438,String(t)))}function th(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=pe.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=vu(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=he;return n.index++,a}function ya(t,n){return typeof n=="function"?n(t):n}function yu(t){var n=un();return eh(n,je,t)}function eh(t,n,a){var o=t.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var u=t.baseQueue,f=o.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,o.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var b=v=null,z=null,Z=n,at=!1;do{var gt=Z.lane&-536870913;if(gt!==Z.lane?(Ae&gt)===gt:(Sa&gt)===gt){var Y=Z.revertLane;if(Y===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),gt===Ur&&(at=!0);else if((Sa&Y)===Y){Z=Z.next,Y===Ur&&(at=!0);continue}else gt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},z===null?(b=z=gt,v=f):z=z.next=gt,pe.lanes|=Y,Ka|=Y;gt=Z.action,zr&&a(f,gt),f=Z.hasEagerState?Z.eagerState:a(f,gt)}else Y={lane:gt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},z===null?(b=z=Y,v=f):z=z.next=Y,pe.lanes|=gt,Ka|=gt;Z=Z.next}while(Z!==null&&Z!==n);if(z===null?v=f:z.next=b,!ai(f,t.memoizedState)&&(dn=!0,at&&(a=vs,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=z,o.lastRenderedState=f}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function nh(t){var n=un(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=t(f,v.action),v=v.next;while(v!==u);ai(f,n.memoizedState)||(dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function Hg(t,n,a){var o=pe,u=un(),f=Se;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var v=!ai((je||u).memoizedState,a);if(v&&(u.memoizedState=a,dn=!0),u=u.queue,rh(kg.bind(null,o,u,t),[t]),t=u.getSnapshot!==n||v||hn!==null&&(hn.memoizedState.tag&1)!==0,Es(t?9:8,{destroy:void 0},Vg.bind(null,o,u,a,n),null),t){if(o.flags|=2048,We===null)throw Error(r(349));f||(Sa&127)!==0||Gg(o,n,a)}return a}function Gg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=vu(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Vg(t,n,a,o){n.value=a,n.getSnapshot=o,Xg(n)&&qg(t)}function kg(t,n,a){return a(function(){Xg(n)&&qg(t)})}function Xg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ai(t,a)}catch{return!0}}function qg(t){var n=br(t,2);n!==null&&Zn(n,t,2)}function ih(t){var n=Hn();if(typeof t=="function"){var a=t;if(t=a(),zr){gn(!0);try{a()}finally{gn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:t},n}function jg(t,n,a,o){return t.baseState=a,eh(t,je,typeof o=="function"?o:ya)}function uM(t,n,a,o,u){if(Eu(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};Tt.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,Yg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Yg(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var f=Tt.T,v={};v.types=f!==null?f.types:null,Tt.T=v;try{var b=a(u,o),z=Tt.S;z!==null&&z(v,b),Wg(t,n,b)}catch(Z){ah(t,n,Z)}finally{f!==null&&v.types!==null&&(f.types=v.types),Tt.T=f}}else try{f=a(u,o),Wg(t,n,f)}catch(Z){ah(t,n,Z)}}function Wg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Zg(t,n,o)},function(o){return ah(t,n,o)}):Zg(t,n,a)}function Zg(t,n,a){n.status="fulfilled",n.value=a,Kg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Yg(t,a)))}function ah(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Kg(n),n=n.next;while(n!==o)}t.action=null}function Kg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Qg(t,n){return n}function Jg(t,n){if(Se){var a=We.formState;if(a!==null){t:{var o=pe;if(Se){if(Ke){e:{for(var u=Ke,f=Mi;u.nodeType!==8;){if(!f){u=null;break e}if(u=Ti(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ke=Ti(u.nextSibling),o=u.data==="F!";break t}}Ba(o)}o=!1}o&&(n=a[0])}}return a=Hn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qg,lastRenderedState:n},a.queue=o,a=_0.bind(null,pe,o),o.dispatch=a,o=ih(!1),f=ch.bind(null,pe,!1,o.queue),o=Hn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=uM.bind(null,pe,u,f,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function $g(t){var n=un();return t0(n,je,t)}function t0(t,n,a){if(n=eh(t,n,Qg)[0],t=yu(ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Vo(n)}catch(v){throw v===Ss?cu:v}else o=n;n=un();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,Es(9,{destroy:void 0},cM.bind(null,u,a),null)),[o,f,t]}function cM(t,n){t.action=n}function e0(t){var n=un(),a=je;if(a!==null)return t0(n,a,t);un(),n=n.memoizedState,a=un();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function Es(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=pe.updateQueue,n===null&&(n=vu(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function n0(){return un().memoizedState}function xu(t,n,a,o){var u=Hn();pe.flags|=t,u.memoizedState=Es(1|n,{destroy:void 0},a,o===void 0?null:o)}function Mu(t,n,a,o){var u=un();o=o===void 0?null:o;var f=u.memoizedState.inst;je!==null&&o!==null&&Zf(o,je.memoizedState.deps)?u.memoizedState=Es(n,f,a,o):(pe.flags|=t,u.memoizedState=Es(1|n,f,a,o))}function i0(t,n){xu(8390656,8,t,n)}function rh(t,n){Mu(2048,8,t,n)}function fM(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=vu(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function a0(t){var n=un().memoizedState;return fM({ref:n,nextImpl:t}),function(){if((Be&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function r0(t,n){return Mu(4,2,t,n)}function s0(t,n){return Mu(4,4,t,n)}function o0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function l0(t,n,a){a=a!=null?a.concat([t]):null,Mu(4,4,o0.bind(null,n,t),a)}function sh(){}function u0(t,n){var a=un();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Zf(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function c0(t,n){var a=un();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Zf(n,o[1]))return o[0];if(o=t(),zr){gn(!0);try{t()}finally{gn(!1)}}return a.memoizedState=[o,n],o}function oh(t,n,a){return a===void 0||(Sa&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=y_(),pe.lanes|=t,Ka|=t,a)}function f0(t,n,a,o){return ai(a,n)?a:Xa.current!==null?(t=oh(t,a,o),ai(t,n)||(dn=!0),t):(Sa&106)===0||(Sa&1073741824)!==0&&(Ae&261930)===0?(dn=!0,t.memoizedState=a):(t=y_(),pe.lanes|=t,Ka|=t,n)}function h0(t,n,a,o,u){var f=qt.p;qt.p=f!==0&&8>f?f:8;var v=Tt.T,b={};b.types=v!==null?v.types:null,Tt.T=b,ch(t,!1,n,a);try{var z=u(),Z=Tt.S;if(Z!==null&&Z(b,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var at=sM(z,o);ko(t,n,at,ui(t))}else ko(t,n,o,ui(t))}catch(gt){ko(t,n,{then:function(){},status:"rejected",reason:gt},ui())}finally{qt.p=f,v!==null&&b.types!==null&&(v.types=b.types),Tt.T=v}}function hM(){}function lh(t,n,a,o){if(t.tag!==5)throw Error(r(476));var u=d0(t).queue;h0(t,u,n,I,a===null?hM:function(){return p0(t),a(o)})}function d0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:I,baseState:I,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:I},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function p0(t){var n=d0(t);n.next===null&&(n=t.alternate.memoizedState),ko(t,n.next.queue,{},ui())}function uh(){return An(Vs)}function m0(){return un().memoizedState}function g0(){return un().memoizedState}function dM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ui();t=Va(a);var o=ka(n,t,a);o!==null&&(Zn(o,n,a),Io(o,n,a)),n={cache:If()},t.payload=n;return}n=n.return}}function pM(t,n,a){var o=ui();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Eu(t)?v0(n,a):(a=Cf(t,n,a,o),a!==null&&(Zn(a,t,o),S0(a,n,o)))}function _0(t,n,a){var o=ui();ko(t,n,a,o)}function ko(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Eu(t))v0(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,b=f(v,a);if(u.hasEagerState=!0,u.eagerState=b,ai(b,v))return tu(t,n,u,0),We===null&&$l(),!1}catch{}if(a=Cf(t,n,u,o),a!==null)return Zn(a,t,o),S0(a,n,o),!0}return!1}function ch(t,n,a,o){if(o={lane:2,revertLane:td(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Eu(t)){if(n)throw Error(r(479))}else n=Cf(t,a,o,2),n!==null&&Zn(n,t,2)}function Eu(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function v0(t,n){xs=gu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function S0(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,J(t,a)}}var Tu={readContext:An,use:Su,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},y0={readContext:An,use:Su,useCallback:function(t,n){return Hn().memoizedState=[t,n===void 0?null:n],t},useContext:An,useEffect:i0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,xu(4194308,4,o0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return xu(4194308,4,t,n)},useInsertionEffect:function(t,n){xu(4,2,t,n)},useMemo:function(t,n){var a=Hn();n=n===void 0?null:n;var o=t();if(zr){gn(!0);try{t()}finally{gn(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=Hn();if(a!==void 0){var u=a(n);if(zr){gn(!0);try{a(n)}finally{gn(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=pM.bind(null,pe,t),[o.memoizedState,t]},useRef:function(t){var n=Hn();return t={current:t},n.memoizedState=t},useState:function(t){t=ih(t);var n=t.queue,a=_0.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:sh,useDeferredValue:function(t,n){var a=Hn();return oh(a,t,n)},useTransition:function(){var t=ih(!1);return t=h0.bind(null,pe,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=pe,u=Hn();if(Se){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),We===null)throw Error(r(349));(Ae&127)!==0||Gg(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,i0(kg.bind(null,o,f,t),[t]),o.flags|=2048,Es(9,{destroy:void 0},Vg.bind(null,o,f,a,n),null),a},useId:function(){var t=Hn(),n=We.identifierPrefix;if(Se){var a=Wi,o=Yi;a=(o&~(1<<32-Nn(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=_u++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=oM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:uh,useFormState:Jg,useActionState:Jg,useOptimistic:function(t){var n=Hn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ch.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:th,useCacheRefresh:function(){return Hn().memoizedState=dM.bind(null,pe)},useEffectEvent:function(t){var n=Hn(),a={impl:t};return n.memoizedState=a,function(){if((Be&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},x0={readContext:An,use:Su,useCallback:u0,useContext:An,useEffect:rh,useImperativeHandle:l0,useInsertionEffect:r0,useLayoutEffect:s0,useMemo:c0,useReducer:yu,useRef:n0,useState:function(){return yu(ya)},useDebugValue:sh,useDeferredValue:function(t,n){var a=un();return f0(a,je.memoizedState,t,n)},useTransition:function(){var t=yu(ya)[0],n=un().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:Hg,useId:m0,useHostTransitionStatus:uh,useFormState:$g,useActionState:$g,useOptimistic:function(t,n){var a=un();return jg(a,je,t,n)},useMemoCache:th,useCacheRefresh:g0,useEffectEvent:a0},mM={readContext:An,use:Su,useCallback:u0,useContext:An,useEffect:rh,useImperativeHandle:l0,useInsertionEffect:r0,useLayoutEffect:s0,useMemo:c0,useReducer:nh,useRef:n0,useState:function(){return nh(ya)},useDebugValue:sh,useDeferredValue:function(t,n){var a=un();return je===null?oh(a,t,n):f0(a,je.memoizedState,t,n)},useTransition:function(){var t=nh(ya)[0],n=un().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:Hg,useId:m0,useHostTransitionStatus:uh,useFormState:e0,useActionState:e0,useOptimistic:function(t,n){var a=un();return je!==null?jg(a,je,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:th,useCacheRefresh:g0,useEffectEvent:a0};function fh(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var hh={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=ui(),u=Va(o);u.payload=n,a!=null&&(u.callback=a),n=ka(t,u,o),n!==null&&(Zn(n,t,o),Io(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=ui(),u=Va(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ka(t,u,o),n!==null&&(Zn(n,t,o),Io(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ui(),o=Va(a);o.tag=2,n!=null&&(o.callback=n),n=ka(t,o,a),n!==null&&(Zn(n,t,a),Io(n,t,a))}};function M0(t,n,a,o,u,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,v):n.prototype&&n.prototype.isPureReactComponent?!wo(a,o)||!wo(u,f):!0}function E0(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&hh.enqueueReplaceState(n,n.state,null)}function Ir(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function T0(t){Jl(t)}function b0(t){console.error(t)}function A0(t){Jl(t)}function bu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function R0(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function dh(t,n,a){return a=Va(a),a.tag=3,a.payload={element:null},a.callback=function(){bu(t,n)},a}function C0(t){return t=Va(t),t.tag=3,t}function w0(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;t.payload=function(){return u(f)},t.callback=function(){R0(n,a,o)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){R0(n,a,o),typeof u!="function"&&(Qa===null?Qa=new Set([this]):Qa.add(this));var b=o.stack;this.componentDidCatch(o.value,{componentStack:b!==null?b:""})})}function gM(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&wr(n,a,u,!0),a=Rn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return On===null?ju():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===fu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Qh(t,o,u)),!1;case 22:return a.flags|=65536,o===fu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Qh(t,o,u)),!1}throw Error(r(435,a.tag))}return Qh(t,o,u),ju(),!1}if(Se)return n=Rn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Lf&&(t=Error(r(422),{cause:o}),No(Si(t,a)))):(o!==Lf&&(n=Error(r(423),{cause:o}),No(Si(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=Si(o,a),u=dh(t.stateNode,o,u),kf(t,u),sn!==4&&(sn=2)),!1;var f=Error(r(520),{cause:o});if(f=Si(f,a),Qo===null?Qo=[f]:Qo.push(f),sn!==4&&(sn=2),n===null)return!0;o=Si(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=dh(a.stateNode,o,t),kf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Qa===null||!Qa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=C0(u),w0(u,t,a,o),kf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ph=Error(r(461)),dn=!1;function vn(t,n,a,o){n.child=t===null?Lg(n,null,a,o):Pr(n,t.child,a,o)}function D0(t,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var v={};for(var b in o)b!=="ref"&&(v[b]=o[b])}else v=o;return Dr(n),o=Kf(t,n,a,v,f,u),b=Qf(),t!==null&&!dn?(Jf(t,n,u),xa(t,n,u)):(Se&&b&&au(n),n.flags|=1,vn(t,n,o,u),n.child)}function U0(t,n,a,o,u){if(t===null){var f=a.type;return typeof f=="function"&&!wf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,N0(t,n,f,o,u)):(t=nu(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Mh(t,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:wo,a(v,o)&&t.ref===n.ref)return xa(t,n,u)}return n.flags|=1,t=ma(f,o),t.ref=n.ref,t.return=n,n.child=t}function N0(t,n,a,o,u){if(t!==null){var f=t.memoizedProps;if(wo(f,o)&&t.ref===n.ref)if(dn=!1,n.pendingProps=o=f,Mh(t,u))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,xa(t,n,u)}return mh(t,n,a,o,u)}function L0(t,n,a,o){var u=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return O0(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&uu(n,f!==null?f.cachePool:null),f!==null?zg(n,f):qf(),Ig(n);else return o=n.lanes=536870912,O0(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(uu(n,f.cachePool),zg(n,f),ja(),n.memoizedState=null):(t!==null&&uu(n,null),qf(),ja());return vn(t,n,u,a),n.child}function Xo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function O0(t,n,a,o,u){var f=Ff();return f=f===null?null:{parent:fn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&uu(n,null),qf(),Ig(n),t!==null&&wr(t,n,o,!0),n.childLanes=u,null}function Au(t,n){return n=Ru({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function P0(t,n,a){return Pr(n,t.child,null,a),t=Au(n,n.pendingProps),t.flags|=2,ri(n),n.memoizedState=null,t}function _M(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(o.mode==="hidden")return t=Au(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Xo(null,t);if(Yf(n),(t=Ke)?(t=ov(t,Mi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:za!==null?{id:Yi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=vg(t),a.return=n,n.child=a,xn=n,Ke=null)):t=null,t===null)throw Ba(n);return n.lanes=536870912,null}return Au(n,o)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(Yf(n),u)if(n.flags&256)n.flags&=-257,n=P0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(dn||wr(t,n,a,!1),u=(a&t.childLanes)!==0,dn||u){if(Xa.current===null){if(o=We,o!==null&&(v=lt(o,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,br(t,v),Zn(o,t,v),ph;ju()}n=P0(t,n,a)}else t=f.treeContext,Ke=Ti(v.nextSibling),xn=n,Se=!0,Ia=null,Mi=!1,t!==null&&xg(n,t),n=Au(n,o),n.flags|=134221824;return n}return t=ma(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ts(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function mh(t,n,a,o,u){return Dr(n),a=Kf(t,n,a,o,void 0,u),o=Qf(),t!==null&&!dn?(Jf(t,n,u),xa(t,n,u)):(Se&&o&&au(n),n.flags|=1,vn(t,n,a,u),n.child)}function z0(t,n,a,o,u,f){return Dr(n),n.updateQueue=null,a=Fg(n,o,a,u),Bg(t),o=Qf(),t!==null&&!dn?(Jf(t,n,f),xa(t,n,f)):(Se&&o&&au(n),n.flags|=1,vn(t,n,a,f),n.child)}function I0(t,n,a,o,u){if(Dr(n),n.stateNode===null){var f=ps,v=a.contextType;typeof v=="object"&&v!==null&&(f=An(v)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=hh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Gf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?An(v):ps,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(fh(n,a,v,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&hh.enqueueReplaceState(f,f.state,null),Fo(n,o,f,u),Bo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,z=Ir(a,b);f.props=z;var Z=f.context,at=a.contextType;v=ps,typeof at=="object"&&at!==null&&(v=An(at));var gt=a.getDerivedStateFromProps;at=typeof gt=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,at||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||Z!==v)&&E0(n,f,o,v),Ga=!1;var Y=n.memoizedState;f.state=Y,Fo(n,o,f,u),Bo(),Z=n.memoizedState,b||Y!==Z||Ga?(typeof gt=="function"&&(fh(n,a,gt,o),Z=n.memoizedState),(z=Ga||M0(n,a,z,o,Y,Z,v))?(at||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=Z),f.props=o,f.state=Z,f.context=v,o=z):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Vf(t,n),v=n.memoizedProps,at=Ir(a,v),f.props=at,gt=n.pendingProps,Y=f.context,Z=a.contextType,z=ps,typeof Z=="object"&&Z!==null&&(z=An(Z)),b=a.getDerivedStateFromProps,(Z=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==gt||Y!==z)&&E0(n,f,o,z),Ga=!1,Y=n.memoizedState,f.state=Y,Fo(n,o,f,u),Bo();var nt=n.memoizedState;v!==gt||Y!==nt||Ga||t!==null&&t.dependencies!==null&&ou(t.dependencies)?(typeof b=="function"&&(fh(n,a,b,o),nt=n.memoizedState),(at=Ga||M0(n,a,at,o,Y,nt,z)||t!==null&&t.dependencies!==null&&ou(t.dependencies))?(Z||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,nt,z),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,nt,z)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=nt),f.props=o,f.state=nt,f.context=z,o=at):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,Ts(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=Pr(n,t.child,null,u),n.child=Pr(n,null,a,u)):vn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=xa(t,n,u),t}function B0(t,n,a,o){return Rr(),n.flags|=256,vn(t,n,a,o),n.child}var gh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _h(t){return{baseLanes:t,cachePool:Rg()}}function vh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=li),t}function F0(t,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(Cn.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(u?qa(n):ja(),(t=Ke)?(t=ov(t,Mi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:za!==null?{id:Yi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=vg(t),a.return=n,n.child=a,xn=n,Ke=null)):t=null,t===null)throw Ba(n);return _d(t)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,u?(ja(),u=n.mode,f=Ru({mode:"hidden",children:f},u),o=Ar(o,u,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=_h(a),o.childLanes=vh(t,v,a),n.memoizedState=gh,Xo(null,o)):(qa(n),Sh(n,f))}var b=t.memoizedState;if(b!==null){var z=b.dehydrated;if(z!==null)return vM(t,n,f,v,o,z,b,a)}return u?(ja(),u=o.fallback,f=n.mode,b=t.child,z=b.sibling,o=ma(b,{mode:"hidden",children:o.children}),o.subtreeFlags=b.subtreeFlags&1206910976,z!==null?u=ma(z,u):(u=Ar(u,f,a,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,Xo(null,o),o=n.child,u=t.child.memoizedState,u===null?u=_h(a):(f=u.cachePool,f!==null?(b=fn._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=Rg(),u={baseLanes:u.baseLanes|a,cachePool:f}),o.memoizedState=u,o.childLanes=vh(t,v,a),n.memoizedState=gh,Xo(t.child,o)):(qa(n),a=t.child,t=a.sibling,a=ma(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function Sh(t,n){return n=Ru({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Ru(t,n){return t=qn(22,t,null,n),t.lanes=0,t}function Cu(t,n,a){return Pr(n,t.child,null,a),t=Sh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function vM(t,n,a,o,u,f,v,b){if(a)return n.flags&256?(qa(n),n.flags&=-257,Cu(t,n,b)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,null):(ja(),f=u.fallback,v=n.mode,u=Ru({mode:"visible",children:u.children},v),f=Ar(f,v,b,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Pr(n,t.child,null,b),u=n.child,u.memoizedState=_h(b),u.childLanes=vh(t,o,b),n.memoizedState=gh,Xo(null,u));if(qa(n),_d(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var z=o.dgst;return o=z,o!==""&&(u=Error(r(419)),u.stack="",u.digest=o,No({value:u,source:null,stack:null})),Cu(t,n,b)}if(dn||wr(t,n,b,!1),o=(b&t.childLanes)!==0,dn||o){if(Xa.current!==null)return Cu(t,n,b);if(o=We,o!==null&&(u=lt(o,b),u!==0&&u!==v.retryLane))throw v.retryLane=u,br(t,u),Zn(o,t,u),ph;return gd(f)||ju(),Cu(t,n,b)}return gd(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Ke=Ti(f.nextSibling),xn=n,Se=!0,Ia=null,Mi=!1,t!==null&&xg(n,t),n=Sh(n,u.children),n.flags|=134221824,n)}function H0(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),su(t.return,n,a)}function G0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&mu(a)===null&&(n=t),t=t.sibling}return n}function wu(t,n,a,o,u,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=o,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function yh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function xh(t,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var v=Cn.current;if(n.flags&128)return Ho(n,v),null;var b=(v&2)!==0;if(b?(v=v&1|2,n.flags|=128):v&=1,Ho(n,v),u==="backwards"&&t!==null?(yh(t),vn(t,n,o,a),yh(t)):vn(t,n,o,a),o=Se?Uo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&H0(t,a,n);else if(t.tag===19)H0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=G0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,yh(n)),wu(n,!0,u,null,f,o);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&mu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}wu(n,!0,a,null,f,o);break;case"together":wu(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=G0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),wu(n,!1,u,a,f,o)}return n.child}function V0(t,n,a){var o=n.pendingProps;return Fa(n,n.type,o.value),vn(t,n,o.children,a),n.child}function xa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ka|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(wr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ma(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ma(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Mh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ou(t)))}function SM(t,n,a){switch(n.tag){case 3:O(n,n.stateNode.containerInfo),Fa(n,fn,t.memoizedState.cache),Rr();break;case 27:case 5:q(n);break;case 4:O(n,n.stateNode.containerInfo);break;case 10:Fa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Yf(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return qa(n),n.flags|=128,null;o=wr(t,n,a,!1);var u=n.child.childLanes;return o||(a&u)!==0?F0(t,n,a):(qa(n),t=xa(t,n,a),t!==null?t.sibling:null)}qa(n);break;case 19:if(n.flags&128)return xh(t,n,a);if(u=(t.flags&128)!==0,o=(a&n.childLanes)!==0,o||(wr(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return xh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Ho(n,Cn.current),o)break;return null;case 22:return n.lanes=0,L0(t,n,a,n.pendingProps);case 24:Fa(n,fn,t.memoizedState.cache)}return xa(t,n,a)}function k0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!Mh(t,a)&&(n.flags&128)===0)return dn=!1,SM(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,Se&&(n.flags&1048576)!==0&&yg(n,Uo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(t=Lr(n.elementType),n.type=t,typeof t=="function")wf(t)?(o=Ir(t,o),n.tag=1,n=I0(null,n,t,o,a)):(n.tag=0,n=mh(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===j){n.tag=11,n=D0(null,n,t,o,a);break t}else if(u===_t){n.tag=14,n=U0(null,n,t,o,a);break t}else if(u===ct){n.tag=10,n.type=t,n=V0(null,n,a);break t}}throw n=wt(t)||t,Error(r(306,n,""))}}return n;case 0:return mh(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Ir(o,n.pendingProps),I0(t,n,o,u,a);case 3:t:{if(O(n,n.stateNode.containerInfo),t===null)throw Error(r(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,Vf(t,n),Fo(n,o,null,a);var v=n.memoizedState;if(o=v.cache,Fa(n,fn,o),o!==f.cache&&zf(n,[fn],a,!0),Bo(),o=v.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=B0(t,n,o,a);break t}else if(o!==u){u=Si(Error(r(424)),n),No(u),n=B0(t,n,o,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=Ti(t.firstChild),xn=n,Se=!0,Ia=null,Mi=!0,a=Lg(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Rr(),o===u){n=xa(t,n,a);break t}vn(t,n,o,a)}n=n.child}return n;case 26:return Ts(t,n),t===null?(a=pv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=Y_(n.type,n.pendingProps,we.current,n)):n.memoizedState=pv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return q(n),t===null&&Se&&(o=n.stateNode=cv(n.type,n.pendingProps,we.current),xn=n,Mi=!0,u=Ke,tr(n.type)?(vd=u,Ke=Ti(o.firstChild)):Ke=u),vn(t,n,n.pendingProps.children,a),Ts(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((u=o=Ke)&&(o=dE(o,n.type,n.pendingProps,Mi),o!==null?(n.stateNode=o,xn=n,Ke=Ti(o.firstChild),Mi=!1,u=!0):u=!1),u||Ba(n)),q(n),u=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,o=f.children,ud(u,f)?o=null:v!==null&&ud(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=Kf(t,n,lM,null,null,a),Vs._currentValue=u),Ts(t,n),vn(t,n,o,a),n.child;case 6:return t===null&&Se&&((t=a=Ke)&&(a=pE(a,n.pendingProps,Mi),a!==null?(n.stateNode=a,xn=n,Ke=null,t=!0):t=!1),t||Ba(n)),null;case 13:return F0(t,n,a);case 4:return O(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Pr(n,null,o,a):vn(t,n,o,a),n.child;case 11:return D0(t,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Ts(t,n),vn(t,n,o,a),n.child;case 8:return vn(t,n,n.pendingProps.children,a),n.child;case 12:return vn(t,n,n.pendingProps.children,a),n.child;case 10:return V0(t,n,a);case 9:return u=n.type._context,o=n.pendingProps.children,Dr(n),u=An(u),o=o(u),n.flags|=1,vn(t,n,o,a),n.child;case 14:return U0(t,n,n.type,n.pendingProps,a);case 15:return N0(t,n,n.type,n.pendingProps,a);case 19:return xh(t,n,a);case 31:return _M(t,n,a);case 22:return L0(t,n,a,n.pendingProps);case 24:return Dr(n),o=An(fn),t===null?(u=Ff(),u===null&&(u=We,f=If(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},Gf(n),Fa(n,fn,u)):((t.lanes&a)!==0&&(Vf(t,n),Fo(n,null,null,a),Bo()),u=t.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Fa(n,fn,o)):(o=f.cache,Fa(n,fn,o),o!==u.cache&&zf(n,[fn],a,!0))),vn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&au(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:Ts(t,n),vn(t,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ma(t){t.flags|=4}function Eh(t,n,a,o,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?vv(n,o):vv(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(T_())t.flags|=8192;else throw Or=fu,Hf}else t.flags&=-16777217}function X0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Sv(n))if(T_())t.flags|=8192;else throw Or=fu,Hf}function Du(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Vl():536870912,t.lanes|=n,ws|=n)}function qo(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function yM(t,n,a){var o=n.pendingProps;switch(Nf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),va(fn),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(_s(n)?Ma(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Of())),Qe(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Ma(n),f!==null?(Qe(n),X0(n,f)):(Qe(n),Eh(n,u,null,o,a))):f?f!==t.memoizedState?(Ma(n),Qe(n),X0(n,f)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&Ma(n),Qe(n),Eh(n,u,t,o,a)),null;case 27:if(ft(n),a=we.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Ma(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=Gt.current,_s(n)?Mg(n):(t=cv(u,o,a),n.stateNode=t,Ma(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(ft(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Ma(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(f=Gt.current,_s(n))Mg(n);else{var v=nl(we.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?v.createElement("select",{is:o.is}):v.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?v.createElement(u,{is:o.is}):v.createElement(u)}}f[Nt]=n,f[Wt]=o;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Dn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Ma(n)}}return Qe(n),n.subtreeFlags&=-33554433,Eh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&Ma(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(t=we.current,_s(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=xn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[Nt]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||k_(t.nodeValue,a)),t||Ba(n,!0)}else t=nl(t).createTextNode(o),t[Nt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=_s(n),a!==null){if(t===null){if(!o)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Nt]=n}else Rr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=Of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ri(n),n):(ri(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Qe(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=_s(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Nt]=n}else Rr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),u=!1}else u=Of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ri(n),n):(ri(n),null)}return ri(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Du(n,n.updateQueue),Qe(n),null);case 4:return E(),t===null&&ad(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return va(n.type),Qe(n),null;case 19:if(Wf(n),o=n.memoizedState,o===null)return Qe(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)qo(o,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=mu(t),f!==null){for(n.flags|=128,qo(o,!1),t=f.updateQueue,n.updateQueue=t,Du(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)_g(a,t),a=a.sibling;return Ho(n,Cn.current&1|2),Se&&ga(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&G()>Vu&&(n.flags|=128,u=!0,qo(o,!1),n.lanes=4194304)}else{if(!u)if(t=mu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Du(n,t),qo(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!Se)return Qe(n),null}else 2*G()-o.renderingStartTime>Vu&&a!==536870912&&(n.flags|=128,u=!0,qo(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){t=o.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=G(),t.sibling=null,f=Cn.current,f=u?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||Se?Ho(n,f):(a=f,ie(Rn,n),ie(Cn,a),On===null&&(On=n)),Se&&ga(n,o.treeForkCount),t}return Qe(n),null;case 22:case 23:return ri(n),jf(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&Du(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&Lt(Nr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),va(fn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(r(156,n.tag))}function xM(t,n){switch(Nf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return va(fn),E(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ft(n),null;case 31:if(n.memoizedState!==null){if(ri(n),n.alternate===null)throw Error(r(340));Rr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ri(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Rr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Wf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return E(),null;case 10:return va(n.type),null;case 22:case 23:return ri(n),jf(),t!==null&&Lt(Nr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return va(fn),null;case 25:return null;default:return null}}function q0(t,n){switch(Nf(n),n.tag){case 3:va(fn),E();break;case 26:case 27:case 5:ft(n);break;case 4:E();break;case 31:n.memoizedState!==null&&ri(n);break;case 13:ri(n);break;case 19:Wf(n);break;case 10:va(n.type);break;case 22:case 23:ri(n),jf(),t!==null&&Lt(Nr);break;case 24:va(fn)}}function jo(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var f=a.create,v=a.inst;o=f(),v.destroy=o}a=a.next}while(a!==u)}}catch(b){ke(n,n.return,b)}}function Ya(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&t)===t){var v=o.inst,b=v.destroy;if(b!==void 0){v.destroy=void 0,u=n;var z=a,Z=b;try{Z()}catch(at){ke(u,z,at)}}}o=o.next}while(o!==f)}}catch(at){ke(n,n.return,at)}}function j0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Pg(n,a)}catch(o){ke(t,t.return,o)}}}function Y0(t,n,a){a.props=Ir(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){ke(t,n,o)}}function Zi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var u=t.stateNode,f=da(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=tv(f)),o=u.ref;break;case 7:if(t.stateNode===null){var v=new ci(t);p(t.child,!1,fE,v,void 0,void 0),t.stateNode=v}o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(b){ke(t,n,b)}}function wn(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){ke(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ke(t,n,u)}else a.current=null}function Uu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)sv(t.stateNode,n[a])}function W0(t){for(var n=t.return;n!==null&&(bh(n)&&sv(t.stateNode,n.stateNode),!Th(n));)n=n.return}function Yo(t){for(var n=t.return;n!==null&&(bh(n)&&hE(t.stateNode,n.stateNode),!Th(n));)n=n.return}function Th(t){return t.tag===5||t.tag===3||t.tag===27}function bh(t){return t&&t.tag===7&&t.stateNode!==null}function Ah(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){ke(t,t.return,u)}}function Rh(t,n,a){try{var o=t.stateNode;YM(o,t.type,a,n),o[Wt]=n}catch(u){ke(t,t.return,u)}}function Z0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&tr(t.type)||t.tag===4}function Ch(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Z0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&tr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function wh(t,n,a,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ji)),Uu(t,o),Ne=!0;else if(u!==4&&(u===27&&(Uu(t,o),o=null,tr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(wh(t,n,a,o),t=t.sibling;t!==null;)wh(t,n,a,o),t=t.sibling}function Nu(t,n,a,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Uu(t,o),Ne=!0;else if(u!==4&&(u===27&&(Uu(t,o),o=null,tr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Nu(t,n,a,o),t=t.sibling;t!==null;)Nu(t,n,a,o),t=t.sibling}function K0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Dn(n,o,a),n[Nt]=t,n[Wt]=a}catch(f){ke(t,t.return,f)}}var Lu=!1,si=null;function Q0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Lu=!0)}var Ki=null;function J0(){var t=Ki;return Ki=null,t}var jn=0;function bs(t,n,a,o,u){return jn=0,$0(t.child,n,a,o,u)}function $0(t,n,a,o,u){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(o!==null){var b=hd(v);o.push(b),b.view&&(f=!0)}else f||hd(v).view&&(f=!0);Lu=!0,J_(v,jn===0?n:n+"_"+jn,a),jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||$0(t.child,n,a,o,u)&&(f=!0));t=t.sibling}return f}function Qi(t,n){for(;t!==null;)t.tag===5?$_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Qi(t.child,n)),t=t.sibling}function Ou(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ou(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=pa(n.default,n.share),n!=="none"&&(bs(t,a,n,null,!1)||Qi(t.child,!1))}t=t.sibling}}function Dh(t,n){if(t.tag===30){var a=t.stateNode,o=t.memoizedProps,u=da(o,a),f=pa(o.default,a.paired?o.share:o.enter);f!=="none"?bs(t,u,f,null,!1)?(Ou(t),a.paired||n||Ls(t,o.onEnter)):Qi(t.child,!1):Ou(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Dh(t,n),t=t.sibling;else Ou(t)}function Uh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var f=pa(a.default,a.share);if(f!=="none"&&(bs(t,o,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Ls(t,a.onShare)):Qi(t.child,!1)),n.delete(o),n.size===0)break}}}Uh(t)}t=t.sibling}}}function Nh(t){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode),o=si!==null?si.get(a):void 0,u=pa(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(bs(t,a,u,null,!1)?o!==void 0?(u=t.stateNode,o.paired=u,u.paired=o,si.delete(a),Ls(t,n.onShare)):Ls(t,n.onExit):Qi(t.child,!1)),si!==null&&Uh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nh(t),t=t.sibling;else si!==null&&Uh(t)}function t_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode);n=pa(n.default,n.update),t.flags&=-5,n!=="none"&&bs(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&t_(t);t=t.sibling}}function Lh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Qi(t.child,!1))}Lh(t)}t=t.sibling}}function Pu(t){if(t.tag===30)t.stateNode.paired=null,Qi(t.child,!1),Lh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Pu(t),t=t.sibling;else Lh(t)}function e_(t){for(t=t.child;t!==null;)t.tag===30?Qi(t.child,!1):(t.subtreeFlags&33554432)!==0&&e_(t),t=t.sibling}function Oh(t,n,a,o,u,f,v){for(var b=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(f!==null&&jn<f.length){var Z=f[jn],at=hd(z);(Z.view||at.view)&&(b=!0);var gt;if(gt=(t.flags&4)===0)if(at.clip)gt=!0;else{gt=Z.rect;var Y=at.rect;gt=gt.y!==Y.y||gt.x!==Y.x||gt.height!==Y.height||gt.width!==Y.width}gt&&(t.flags|=4),at.abs?at=!Z.abs:(Z=Z.rect,at=at.rect,at=Z.height!==at.height||Z.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&J_(z,jn===0?a:a+"_"+jn,u),b&&(t.flags&4)!==0||(Ki===null&&(Ki=[]),Ki.push(z,jn===0?o:o+"_"+jn,n.memoizedProps)),jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:Oh(t,n.child,a,o,u,f,v)&&(b=!0));n=n.sibling}return b}function n_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,o=t.stateNode,u=da(a,o),f=pa(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,o=t;var b=t.child;jn=0,u=Oh(o,b,u,u,f,v,!1),(t.flags&4)!==0&&u&&Ls(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&n_(t);t=t.sibling}}var Mn=!1,He=!1,Ji=!1,Ph=!1,i_=typeof WeakSet=="function"?WeakSet:Set,En=null,$i=!1,Wo=!1,zu=!1,zh=!1;function MM(t,n,a){if(t=t.containerInfo,od=ks,t=og(t),Mf(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else t:{o=(o=t.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{o.nodeType,v.nodeType}catch{o=null;break t}var b=0,z=-1,Z=-1,at=0,gt=0,Y=t,nt=null;e:for(;;){for(var Ot;Y!==o||f!==0&&Y.nodeType!==3||(z=b+f),Y!==v||u!==0&&Y.nodeType!==3||(Z=b+u),Y.nodeType===3&&(b+=Y.nodeValue.length),(Ot=Y.firstChild)!==null;)nt=Y,Y=Ot;for(;;){if(Y===t)break e;if(nt===o&&++at===f&&(z=b),nt===v&&++gt===u&&(Z=b),(Ot=Y.nextSibling)!==null)break;Y=nt,nt=Y.parentNode}Y=Ot}o=z===-1||Z===-1?null:{start:z,end:Z}}else o=null}o=o||{start:0,end:0}}else o=null;for(ld={focusedElem:t,selectionRange:o},ks=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)a&&Nh(o[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Q0(t),Iu(a);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Nh(o),Iu(a);continue}else if(o!==null&&o.memoizedState!==null){a&&Q0(t),Iu(a);continue}}o=t.child,(t.subtreeFlags&n)!==0&&o!==null?(o.return=t,En=o):(a&&t_(t),Iu(a))}}si=null}function Iu(t){for(;En!==null;){var n=En,a=t,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){a=void 0,u=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var v=Ir(n.type,u);a=f.getSnapshotBeforeUpdate(v,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){ke(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)md(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":md(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=da(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=pa(u.default,u.update),u!=="none"&&bs(o,a,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(o=n.sibling,o!==null){o.return=n.return,En=o;break}En=n.return}}function a_(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ta(t,a),o&4&&jo(5,a);break;case 1:if(ta(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){ke(a,a.return,v)}else{var u=Ir(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){ke(a,a.return,v)}}o&64&&j0(a),o&512&&Zi(a,a.return);break;case 3:if(ta(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Pg(t,n)}catch(v){ke(a,a.return,v)}}break;case 27:n===null&&o&4&&K0(a);case 26:case 5:ta(t,a),n===null&&o&4&&Ah(a),o&512&&Zi(a,a.return);break;case 12:ta(t,a);break;case 31:ta(t,a),o&4&&l_(t,a);break;case 13:ta(t,a),o&4&&u_(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=OM.bind(null,a),mE(t,a))));break;case 22:if(o=a.memoizedState!==null||Mn,!o){var f=n!==null&&n.memoizedState!==null||He;n=Mn,u=He,Mn=o,(He=f)&&!u?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),zi(t,a,o)):ta(t,a),Mn=n,He=u}break;case 30:ta(t,a),o&512&&Zi(a,a.return);break;case 7:o&512&&Zi(a,a.return);default:ta(t,a)}}function Ih(t,n){for(t=t.child;t!==null;)r_(t,n),t=t.sibling}function r_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(z){ke(t,t.return,z)}Bh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(z){ke(t,t.return,z)}break;case 18:try{var b=t.stateNode;n?Q_(b,!0):Q_(t.stateNode,!1)}catch(z){ke(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&Ih(t,n);break;default:Ih(t,n)}}function Bh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,o=n;switch(a.tag){case 4:r_(a,o);break t;case 22:a.memoizedState===null&&Bh(a,o);break t;default:Bh(a,o)}}t=t.sibling}}function s_(t){var n=t.alternate;n!==null&&(t.alternate=null,s_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ne(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Yn=!1;function Oi(t,n,a){for(a=a.child;a!==null;)o_(t,n,a),a=a.sibling}function o_(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:He||wn(a,n),Oi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!He&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:He||wn(a,n),Yo(a);var o=$e,u=Yn;tr(a.type)&&($e=a.stateNode,Yn=!1),Oi(t,n,a),fv(a.stateNode,a.type,a.memoizedProps),$e=o,Yn=u;break;case 5:He||wn(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),o=$e,u=Yn,$e=null,Oi(t,n,a),$e=o,Yn=u,$e!==null)if(Yn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),Ne=!0}catch(f){ke(a,n,f)}else try{$e.removeChild(a.stateNode),Ne=!0}catch(f){ke(a,n,f)}break;case 18:$e!==null&&(Yn?(t=$e,K_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Xs(t)):K_($e,a.stateNode));break;case 4:o=$e,u=Yn,$e=a.stateNode.containerInfo,Yn=!0,Oi(t,n,a),$e=o,Yn=u;break;case 0:case 11:case 14:case 15:Ya(2,a,n),He||Ya(4,a,n),Oi(t,n,a);break;case 1:He||(wn(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Y0(a,n,o)),Oi(t,n,a);break;case 21:Oi(t,n,a);break;case 22:He=(o=He)||a.memoizedState!==null,Oi(t,n,a),He=o;break;case 30:wn(a,n),Oi(t,n,a);break;case 7:He||wn(a,n),Oi(t,n,a);break;default:Oi(t,n,a)}}function l_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Xs(t)}catch(a){ke(n,n.return,a)}}}function u_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Xs(t)}catch(a){ke(n,n.return,a)}}function EM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new i_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new i_),n;default:throw Error(r(435,t.tag))}}function Bu(t,n){var a=EM(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=PM.bind(null,t,o);o.then(u,u)}})}function Gn(t,n,a){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u],v=t,b=n,z=b;t:for(;z!==null;){switch(z.tag){case 27:if(tr(z.type)){$e=z.stateNode,Yn=!1;break t}break;case 5:$e=z.stateNode,Yn=!1;break t;case 3:case 4:$e=z.stateNode.containerInfo,Yn=!0;break t}z=z.return}if($e===null)throw Error(r(160));o_(v,b,f),$e=null,Yn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)c_(n,t,a),n=n.sibling}var Pi=null;function c_(t,n,a){var o=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var v=o[f];v.ref.impl=v.nextImpl}Gn(n,t,a),Vn(t),u&4&&(Ya(3,t,t.return),jo(3,t),Ya(5,t,t.return));break;case 1:Gn(n,t,a),Vn(t),u&512&&(He||o===null||wn(o,o.return)),u&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Pi,Gn(n,t,a),Vn(t),u&512&&(He||o===null||wn(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,a=t.memoizedState,o===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=Y_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[ze]||o[Nt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),Dn(o,n,a),o[Nt]=t,Ue(o),n=o;break t;case"link":if(f=_v("link","href",u).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(o=f[v],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}o=u.createElement(n),Dn(o,n,a),u.head.appendChild(o);break;case"meta":if(f=_v("meta","content",u).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(o=f[v],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}o=u.createElement(n),Dn(o,n,a),u.head.appendChild(o);break;default:throw Error(r(468,n))}o[Nt]=t,Ue(o),n=o}t.stateNode=n}else Mn||Md(f,t.type,t.stateNode);else t.stateNode=gv(f,a,t.memoizedProps);else u!==a?(u===null?(n=o.stateNode,n===null||He||n.parentNode.removeChild(n)):u.count--,a===null?Mn||Md(f,t.type,t.stateNode):gv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Rh(t,t.memoizedProps,o.memoizedProps);break;case 27:Gn(n,t,a),Vn(t),u&512&&(He||o===null||wn(o,o.return)),o!==null&&u&4&&Rh(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=Ji,Ji=!1,Gn(n,t,a),Ji=f,Vn(t),u&512&&(He||o===null||wn(o,o.return)),t.flags&32){n=t.stateNode;try{os(n,""),Ne=!0}catch(at){ke(t,t.return,at)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Rh(t,n,o!==null?o.memoizedProps:n)),u&1024&&(Ph=!0);break;case 6:if(Gn(n,t,a),Vn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(at){ke(t,t.return,at)}}break;case 3:if(Ne=!1,$u=null,f=Pi,Pi=il(n.containerInfo),Gn(n,t,a),Pi=f,Vn(t),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Xs(n.containerInfo)}catch(at){ke(t,t.return,at)}Ph&&(Ph=!1,f_(t)),Ne=!1;break;case 4:u=Ji,Ji=Mn,o=Um(),f=Pi,Pi=il(t.stateNode.containerInfo),Gn(n,t,a),Vn(t),Pi=f,Ne&&Wo&&(zu=!0),Ne=o,Ji=u;break;case 12:Gn(n,t,a),Vn(t);break;case 31:Gn(n,t,a),Vn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Bu(t,n)));break;case 13:Gn(n,t,a),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Gu=G()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Bu(t,n)));break;case 22:f=t.memoizedState!==null,v=o!==null&&o.memoizedState!==null;var b=Mn,z=He,Z=Ji;Mn=b||f,Ji=Z||f,He=z||v,Gn(n,t,a),He=z,Ji=Z,Mn=b,Vn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||v||Mn||He||(n=v||He,a=Mn,o=He,Mn=f||Mn,He=n,Wa(t,2),Mn=a,He=o),!f&&Ji||Ih(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Bu(t,a))));break;case 19:Gn(n,t,a),Vn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Bu(t,n)));break;case 30:u&512&&(He||o===null||wn(o,o.return)),u=Um(),f=Wo,v=(a&335544064)===a,b=t.memoizedProps,Wo=v&&pa(b.default,b.update)!=="none",Gn(n,t,a),Vn(t),v&&o!==null&&Ne&&(t.flags|=4),Wo=f,Ne=u;break;case 21:break;case 7:u&512&&(He||o===null||wn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:Gn(n,t,a),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(Z0(o)){a=o;break}o=o.return}o=null;for(var u=t.return;u!==null;){if(bh(u)){var f=u.stateNode;o===null?o=[f]:o.push(f)}if(Th(u))break;u=u.return}var v=o;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,z=Ch(t);Nu(t,z,b,v);break;case 5:var Z=a.stateNode;a.flags&32&&(os(Z,""),a.flags&=-33);var at=Ch(t);Nu(t,at,Z,v);break;case 3:case 4:var gt=a.stateNode.containerInfo,Y=Ch(t);wh(t,Y,gt,v);break;default:throw Error(r(161))}}catch(nt){ke(t,t.return,nt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function f_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;f_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ks=!0,n.reset(),ks=!1),t=t.sibling}}function As(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)h_(n,t),n=n.sibling;else n_(n)}function h_(t,n){var a=t.alternate;if(a===null)Dh(t,!1);else switch(t.tag){case 3:if(zh=$i=!1,J0(),As(n,t),!$i&&!zu){if(t=Ki,t!==null)for(var o=0;o<t.length;o+=3){a=t[o];var u=t[o+1];$_(a,t[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),zh=!0}Ki=null;break;case 5:As(n,t);break;case 4:o=$i,$i=!1,As(n,t),$i&&(zu=!0),$i=o;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Dh(t,!1):As(n,t));break;case 30:o=$i,u=J0(),$i=!1,As(n,t),$i&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=da(f,v),v=da(a.memoizedProps,v);var b=pa(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,jn=0,n=Oh(t,a,n,v,b,f,!0),jn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ls(t,t.memoizedProps.onUpdate),Ki=u):u!==null&&(u.push.apply(u,Ki),Ki=u),$i=(t.flags&32)!==0?!0:o;break;default:As(n,t)}}function ta(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)a_(t,n.alternate,n),n=n.sibling}function Wa(t,n){for(t=t.child;t!==null;){var a=t,o=n;switch(a.tag){case 0:case 11:case 14:case 15:Ya(4,a,a.return),Wa(a,o);break;case 1:wn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Y0(a,a.return,u),Wa(a,o);break;case 27:(o&2)!==0&&fv(a.stateNode,a.type,a.memoizedProps);case 5:wn(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),Wa(a,o);break;case 6:Yo(a);break;case 26:wn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||He||u.parentNode.removeChild(u),Wa(a,o);break;case 22:a.memoizedState===null&&Wa(a,o);break;case 30:wn(a,a.return),Wa(a,o);break;case 7:wn(a,a.return);default:Wa(a,o)}t=t.sibling}}function zi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,u=t,f=n,v=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:zi(u,f,a),jo(4,f);break;case 1:if(zi(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(at){ke(o,o.return,at)}if(o=f,u=o.updateQueue,u!==null){var z=o.stateNode;try{var Z=u.shared.hiddenCallbacks;if(Z!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Z.length;u++)Og(Z[u],z)}catch(at){ke(o,o.return,at)}}b&&v&64&&j0(f),Zi(f,f.return);break;case 27:(a&2)!==0&&K0(f);case 5:f.tag!==5&&f.tag!==27||W0(f),zi(u,f,a),b&&o===null&&v&4&&Ah(f),Zi(f,f.return);break;case 6:W0(f);break;case 26:z=f.stateNode,f.memoizedState!==null||z===null||Mn||Md(il(z.ownerDocument),f.type,z),zi(u,f,a),b&&o===null&&v&4&&Ah(f),Zi(f,f.return);break;case 12:zi(u,f,a);break;case 31:zi(u,f,a),b&&v&4&&l_(u,f);break;case 13:zi(u,f,a),b&&v&4&&u_(u,f);break;case 22:f.memoizedState===null&&zi(u,f,a),Zi(f,f.return);break;case 30:zi(u,f,a),Zi(f,f.return);break;case 7:Zi(f,f.return);default:zi(u,f,a)}n=n.sibling}}function Fh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Lo(a))}function Hh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Lo(t))}function Ei(t,n,a,o){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)d_(t,n,a,o),n=n.sibling;else u&&e_(n)}function d_(t,n,a,o){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Pu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(t,n,a,o),f&2048&&jo(9,n);break;case 1:Ei(t,n,a,o);break;case 3:Ei(t,n,a,o),u&&zh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Lo(f)));break;case 12:if(f&2048){Ei(t,n,a,o),f=n.stateNode;try{var v=n.memoizedProps,b=v.id,z=v.onPostCommit;typeof z=="function"&&z(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Z){ke(n,n.return,Z)}}else Ei(t,n,a,o);break;case 31:Ei(t,n,a,o);break;case 13:Ei(t,n,a,o);break;case 23:break;case 22:v=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&Pu(b),v._visibility&2?Ei(t,n,a,o):Zo(t,n)):(u&&b!==null&&b.memoizedState!==null&&Pu(n),v._visibility&2?Ei(t,n,a,o):(v._visibility|=2,Rs(t,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Fh(b,n);break;case 24:Ei(t,n,a,o),f&2048&&Hh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Qi(f.child,!0),Qi(n.child,!0))),Ei(t,n,a,o);break;default:Ei(t,n,a,o)}}function Rs(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,b=a,z=o,Z=v.flags;switch(v.tag){case 0:case 11:case 15:Rs(f,v,b,z,u),jo(8,v);break;case 23:break;case 22:var at=v.stateNode;v.memoizedState!==null?at._visibility&2?Rs(f,v,b,z,u):Zo(f,v):(at._visibility|=2,Rs(f,v,b,z,u)),u&&Z&2048&&Fh(v.alternate,v);break;case 24:Rs(f,v,b,z,u),u&&Z&2048&&Hh(v.alternate,v);break;default:Rs(f,v,b,z,u)}n=n.sibling}}function Zo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:Zo(a,o),u&2048&&Fh(o.alternate,o);break;case 24:Zo(a,o),u&2048&&Hh(o.alternate,o);break;default:Zo(a,o)}n=n.sibling}}var Br=8192;function Fr(t,n,a){if(t.subtreeFlags&Br)for(t=t.child;t!==null;)p_(t,n,a),t=t.sibling}function p_(t,n,a){switch(t.tag){case 26:Fr(t,n,a),t.flags&Br&&(t.memoizedState!==null?wE(a,Pi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&xv(a,t)));break;case 5:Fr(t,n,a),t.flags&Br&&(t=t.stateNode,(n&335544128)===n&&xv(a,t));break;case 3:case 4:var o=Pi;Pi=il(t.stateNode.containerInfo),Fr(t,n,a),Pi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Br,Br=16777216,Fr(t,n,a),Br=o):Fr(t,n,a));break;case 30:if((t.flags&Br)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var u=t.stateNode;u.paired=null,si===null&&(si=new Map),si.set(o,u)}Fr(t,n,a);break;default:Fr(t,n,a)}}function m_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];En=o,__(o,t)}m_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)g_(t),t=t.sibling}function g_(t){switch(t.tag){case 0:case 11:case 15:Ko(t),t.flags&2048&&Ya(9,t,t.return);break;case 3:Ko(t);break;case 12:Ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Fu(t)):Ko(t);break;default:Ko(t)}}function Fu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];En=o,__(o,t)}m_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ya(8,n,n.return),Fu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Fu(n));break;default:Fu(n)}t=t.sibling}}function __(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Ya(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Lo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,En=o;else t:for(a=t;En!==null;){o=En;var u=o.sibling,f=o.return;if(s_(o),o===a){En=null;break t}if(u!==null){u.return=f,En=u;break t}En=f}}}var TM={getCacheForType:function(t){var n=An(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return An(fn).controller.signal}},bM=typeof WeakMap=="function"?WeakMap:Map,Be=0,We=null,Ee=null,Ae=0,Ve=0,oi=null,Za=!1,Cs=!1,Gh=!1,Ea=0,sn=0,Ka=0,Hr=0,Hu=0,li=0,ws=0,Qo=null,Wn=null,Vh=!1,Gu=0,v_=0,Vu=1/0,ku=null,Qa=null,en=0,Ii=null,Gr=null,ea=0,kh=0,Xh=null,S_=null,Ds=null,Us=null,Ns=null,Jo=0,Xu=null;function ui(){return(Be&2)!==0&&Ae!==0?Ae&-Ae:Tt.T!==null?td():Ct()}function y_(){if(li===0)if((Ae&536870912)===0||Se){var t=ca;ca<<=1,(ca&3932160)===0&&(ca=262144),li=t}else li=536870912;return t=Rn.current,t!==null&&(t.flags|=32),li}function Ls(t,n){if(n!=null){var a=t.stateNode,o=a.ref;o===null&&(o=a.ref=tv(da(t.memoizedProps,a))),Us===null&&(Us=[]),Us.push(n.bind(null,o))}}function Zn(t,n,a){(t===We&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)&&(Os(t,0),Ja(t,Ae,li,!1)),Mr(t,a),((Be&2)===0||t!==We)&&(t===We&&((Be&2)===0&&(Hr|=a),sn===4&&Ja(t,Ae,li,!1)),na(t))}function x_(t,n,a){if((Be&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Na(t,n),u=o?CM(t,n):jh(t,n,!0),f=o;do{if(u===0){Cs&&!o&&Ja(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!AM(a)){u=jh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var b=t;u=Qo;var z=b.current.memoizedState.isDehydrated;if(z&&(Os(b,v).flags|=256),v=jh(b,v,!1),v!==2&&v!==6){if(Gh&&!z){b.errorRecoveryDisabledLanes|=f,Hr|=f,u=4;break t}f=Wn,Wn=u,f!==null&&(Wn===null?Wn=f:Wn.push.apply(Wn,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){Os(t,0),Ja(t,n,0,!0);break}t:{switch(o=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ja(o,n,li,!Za);break t;case 2:Wn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Gu+300-G(),10<u)){if(Ja(o,n,li,!Za),xr(o,0,!0)!==0)break t;ea=n,o.timeoutHandle=fd(M_.bind(null,o,a,Wn,ku,Vh,n,li,Hr,ws,Za,f,"Throttled",-0,0),u);break t}M_(o,a,Wn,ku,Vh,n,li,Hr,ws,Za,f,null,-0,0)}}break}while(!0);na(t)}function M_(t,n,a,o,u,f,v,b,z,Z,at,gt,Y,nt){t.timeoutHandle=-1;var Ot=n.subtreeFlags,Zt=(f&335544064)===f;if(gt=null,(Zt||Ot&8192||(Ot&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ji},si=null,p_(n,f,gt),Zt&&(Ot=gt,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=sl.bind(Ot),Zt.finished.then(Ot,Ot))),Ot=(f&62914560)===f?Gu-G():(f&4194048)===f?v_-G():0,Ot=DE(gt,Ot),Ot!==null)){ea=f,t.cancelPendingCommit=Ot(D_.bind(null,t,n,f,a,o,u,v,b,z,Z,at,gt,null,Y,nt)),Ja(t,f,v,!Z);return}D_(t,n,f,a,o,u,v,b,z,Z,at,gt)}function AM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!ai(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ja(t,n,a,o){n=Gl(t,n),n&=~Hu,n&=~Hr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var f=31-Nn(u),v=1<<f;o[f]=-1,u&=~v}a!==0&&R(t,a,n)}function qu(){return(Be&6)===0?($o(0),!1):!0}function qh(){if(Ee!==null){if(Ve===0)var t=Ee.return;else t=Ee,_a=Cr=null,$f(t),ys=null,zo=0,t=Ee;for(;t!==null;)q0(t.alternate,t),t=t.return;Ee=null}}function Os(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,KM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ea=0,qh(),We=t,Ee=a=ma(t.current,null),Ae=n,Ve=0,oi=null,Za=!1,Cs=Na(t,n),Gh=!1,ws=li=Hu=Hr=Ka=sn=0,Wn=Qo=null,Vh=!1,Ea=Gl(t,n),$l(),a}function E_(t,n){pe=null,Tt.H=Tu,n===Ss||n===cu?(n=Dg(),Ve=3):n===Hf?(n=Dg(),Ve=4):Ve=n===ph?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,oi=n,Ee===null&&(sn=1,bu(t,Si(n,t.current)))}function T_(){var t=Rn.current;return t===null?!0:(Ae&4194048)===Ae?On===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===On:!1}function b_(){var t=Tt.H;return Tt.H=Tu,t===null?Tu:t}function A_(){var t=Tt.A;return Tt.A=TM,t}function ju(){sn=4,Za||(Ae&4194048)!==Ae&&Rn.current!==null||(Cs=!0),(Ka&134217727)===0&&(Hr&134217727)===0||We===null||Ja(We,Ae,li,!1)}function jh(t,n,a){var o=Be;Be|=2;var u=b_(),f=A_();(We!==t||Ae!==n)&&(ku=null,Os(t,n)),n=!1;var v=sn;t:do try{if(Ve!==0&&Ee!==null){var b=Ee,z=oi;switch(Ve){case 8:qh(),v=6;break t;case 3:case 2:case 9:case 6:Rn.current===null&&(n=!0);var Z=Ve;if(Ve=0,oi=null,Ps(t,b,z,Z),a&&Cs){v=0;break t}break;default:Z=Ve,Ve=0,oi=null,Ps(t,b,z,Z)}}RM(),v=sn;break}catch(at){E_(t,at)}while(!0);return n&&t.shellSuspendCounter++,_a=Cr=null,Be=o,Tt.H=u,Tt.A=f,Ee===null&&(We=null,Ae=0,$l()),v}function RM(){for(;Ee!==null;)R_(Ee)}function CM(t,n){var a=Be;Be|=2;var o=b_(),u=A_();We!==t||Ae!==n?(ku=null,Vu=G()+500,Os(t,n)):Cs=Na(t,n);t:do try{if(Ve!==0&&Ee!==null){n=Ee;var f=oi;e:switch(Ve){case 1:Ve=0,oi=null,Ps(t,n,f,1);break;case 2:case 9:if(Cg(f)){Ve=0,oi=null,C_(n);break}n=function(){Ve!==2&&Ve!==9||We!==t||(Ve=7),na(t)},f.then(n,n);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:Cg(f)?(Ve=0,oi=null,C_(n)):(Ve=0,oi=null,Ps(t,n,f,7));break;case 5:var v=null;switch(Ee.tag){case 26:v=Ee.memoizedState;case 5:case 27:var b=Ee;if(v?Sv(v):b.stateNode.complete){Ve=0,oi=null;var z=b.sibling;if(z!==null)Ee=z;else{var Z=b.return;Z!==null?(Ee=Z,Yu(Z)):Ee=null}break e}}Ve=0,oi=null,Ps(t,n,f,5);break;case 6:Ve=0,oi=null,Ps(t,n,f,6);break;case 8:qh(),sn=6;break t;default:throw Error(r(462))}}wM();break}catch(at){E_(t,at)}while(!0);return _a=Cr=null,Tt.H=o,Tt.A=u,Be=a,Ee!==null?0:(We=null,Ae=0,$l(),sn)}function wM(){for(;Ee!==null&&!Dt();)R_(Ee)}function R_(t){var n=k0(t.alternate,t,Ea);t.memoizedProps=t.pendingProps,n===null?Yu(t):Ee=n}function C_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=z0(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=z0(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:$f(n);var o=n;o===xn&&(Se?(ru(o),o.tag===5&&o.stateNode!=null&&(Ke=o.stateNode)):(ru(o),Se=!0));default:q0(a,n),n=Ee=_g(n,Ea),n=k0(a,n,Ea)}t.memoizedProps=t.pendingProps,n===null?Yu(t):Ee=n}function Ps(t,n,a,o){_a=Cr=null,$f(n),ys=null,zo=0;var u=n.return;try{if(gM(t,u,n,a,Ae)){sn=1,bu(t,Si(a,t.current)),Ee=null;return}}catch(f){if(u!==null)throw Ee=u,f;sn=1,bu(t,Si(a,t.current)),Ee=null;return}n.flags&32768?(Se||o===1?t=!0:Cs||(Ae&536870912)!==0?t=!1:(Za=t=!0,(o===2||o===9||o===3||o===6)&&(o=Rn.current,o!==null&&o.tag===13&&(o.flags|=16384))),w_(n,t)):Yu(n)}function Yu(t){var n=t;do{if((n.flags&32768)!==0){w_(n,Za);return}t=n.return;var a=yM(n.alternate,n,Ea);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);sn===0&&(sn=5)}function w_(t,n){do{var a=xM(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);sn=6,Ee=null}function D_(t,n,a,o,u,f,v,b,z,Z,at,gt){t.cancelPendingCommit=null;do Wu();while(en!==0);if((Be&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===We&&(Ee=We=null,Ae=0),Gr=n,Ii=t,ea=a,Xh=u,S_=o,DM(t,n,a,v,b,z,gt)}}function DM(t,n,a,o,u,f,v){var b=n.lanes|n.childLanes;if(kh=b,b|=Rf,af(t,a,b,o,u,f),Us=null,(a&335544064)===a?(Ns=aM(t),o=10262):(Ns=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,zM(Mt,function(){return Kh(),null})):(t.callbackNode=null,t.callbackPriority=0),Lu=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=Tt.T,Tt.T=null,u=qt.p,qt.p=2,f=Be,Be|=4;try{MM(t,n,a)}finally{Be=f,qt.p=u,Tt.T=o}}en=1,Lu?Ds=nE(v,t.containerInfo,Ns,Yh,Wh,NM,Zh,Kh,UM):(Yh(),Wh(),Zh())}function UM(t){if(en!==0){var n=Ii.onRecoverableError;n(t,{componentStack:null})}}function NM(){en===3&&(en=0,h_(Gr,Ii),en=4)}function Yh(){if(en===1){en=0;var t=Ii,n=Gr,a=ea,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=Tt.T,Tt.T=null;var u=qt.p;qt.p=2;var f=Be;Be|=4;try{Wo=zu=!1,c_(n,t,a),a=ld;var v=og(t.containerInfo),b=a.focusedElem,z=a.selectionRange;if(v!==b&&b&&b.ownerDocument&&sg(b.ownerDocument.documentElement,b)){if(z!==null&&Mf(b)){var Z=z.start,at=z.end;if(at===void 0&&(at=Z),"selectionStart"in b)b.selectionStart=Z,b.selectionEnd=Math.min(at,b.value.length);else{var gt=b.ownerDocument||document,Y=gt&&gt.defaultView||window;if(Y.getSelection){var nt=Y.getSelection(),Ot=b.textContent.length,Zt=Math.min(z.start,Ot),me=z.end===void 0?Zt:Math.min(z.end,Ot);!nt.extend&&Zt>me&&(v=me,me=Zt,Zt=v);var W=rg(b,Zt),k=rg(b,me);if(W&&k&&(nt.rangeCount!==1||nt.anchorNode!==W.node||nt.anchorOffset!==W.offset||nt.focusNode!==k.node||nt.focusOffset!==k.offset)){var et=gt.createRange();et.setStart(W.node,W.offset),nt.removeAllRanges(),Zt>me?(nt.addRange(et),nt.extend(k.node,k.offset)):(et.setEnd(k.node,k.offset),nt.addRange(et))}}}}for(gt=[],nt=b;nt=nt.parentNode;)nt.nodeType===1&&gt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<gt.length;b++){var mt=gt[b];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}ks=!!od,ld=od=null}finally{Be=f,qt.p=u,Tt.T=o}}t.current=n,en=2}}function Wh(){if(en===2){en=0;var t=Ii,n=Gr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var o=qt.p;qt.p=2;var u=Be;Be|=4;try{a_(t,n.alternate,n)}finally{Be=u,qt.p=o,Tt.T=a}}en=3}}function Zh(){if(en===4||en===3){en=0;var t=Ds;Ds=null,ae();var n=Ii,a=Gr,o=ea,u=S_,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?en=5:(en=0,Gr=Ii=null,U_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Qa=null),$(o),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Tt.T,f=qt.p,qt.p=2,Tt.T=null;try{for(var v=n.onRecoverableError,b=0;b<u.length;b++){var z=u[b];v(z.value,{componentStack:z.stack})}}finally{Tt.T=a,qt.p=f}}if(u=Us,v=Ns,Ns=null,u!==null&&(Us=null,v===null&&(v=[]),t!==null))for(z=0;z<u.length;z++)a=(0,u[z])(v),a!==void 0&&t.finished.finally(a);(ea&3)!==0&&Wu(),na(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===Xu?Jo++:(Jo=0,Xu=n):(Jo=0,Xu=null),$o(0)}}function U_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Lo(n)))}function Wu(){return Ds!==null&&(Ds.skipTransition(),Ds=null),Yh(),Wh(),Zh(),Kh()}function Kh(){if(en!==5)return!1;var t=Ii,n=kh;kh=0;var a=$(ea),o=Tt.T,u=qt.p;try{qt.p=32>a?32:a,Tt.T=null,a=Xh,Xh=null;var f=Ii,v=ea;if(en=0,Gr=Ii=null,ea=0,(Be&6)!==0)throw Error(r(331));var b=Be;if(Be|=4,g_(f.current),d_(f,f.current,v,a),Be=b,$o(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(be,f)}catch{}return!0}finally{qt.p=u,Tt.T=o,U_(t,n)}}function N_(t,n,a){n=Si(a,n),n=dh(t.stateNode,n,2),t=ka(t,n,2),t!==null&&(Mr(t,2),na(t))}function ke(t,n,a){if(t.tag===3)N_(t,t,a);else for(;n!==null;){if(n.tag===3){N_(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Qa===null||!Qa.has(o))){t=Si(a,t),a=C0(2),o=ka(n,a,2),o!==null&&(w0(a,o,n,t),Mr(o,2),na(o));break}}n=n.return}}function Qh(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new bM;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Gh=!0,u.add(a),t=LM.bind(null,t,n,a),n.then(t,t))}function LM(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(Ae&a)===a&&((sn===4||sn===3&&(Ae&62914560)===Ae&&300>G()-Gu)&&(Be&2)===0?Os(t,0):Hu|=a,ws===Ae&&(ws=0)),na(t)}function L_(t,n){n===0&&(n=Vl()),t=br(t,n),t!==null&&(Mr(t,n),na(t))}function OM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),L_(t,a)}function PM(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),L_(t,a)}function zM(t,n){return Jt(t,n)}var zs=null,Is=null,Jh=!1,Zu=!1,$h=!1,$a=0;function na(t){t!==Is&&t.next===null&&(Is===null?zs=Is=t:Is=Is.next=t),Zu=!0,Jh||(Jh=!0,BM())}function $o(t,n){if(!$h&&Zu){$h=!0;do for(var a=!1,o=zs;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var v=o.suspendedLanes,b=o.pingedLanes;f=(1<<31-Nn(42|t)+1)-1,f&=u&~(v&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,I_(o,f))}else f=Ae,f=xr(o,o===We?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||Na(o,f)||(a=!0,I_(o,f));o=o.next}while(a);$h=!1}}function IM(){O_()}function O_(){Zu=Jh=!1;var t=0;$a!==0&&ZM()&&(t=$a);for(var n=G(),a=null,o=zs;o!==null;){var u=o.next,f=P_(o,n);f===0?(o.next=null,a===null?zs=u:a.next=u,u===null&&(Is=a)):(a=o,(t!==0||(f&3)!==0)&&(Zu=!0)),o=u}en!==0&&en!==5||$o(t),$a!==0&&($a=0)}function P_(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-Nn(f),b=1<<v,z=u[v];z===-1?((b&a)===0||(b&o)!==0)&&(u[v]=nf(b,n)):z<=n&&(t.expiredLanes|=b),f&=~b}if(n=We,a=Ae,a=xr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&Ht(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Na(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&Ht(o),$(a)){case 2:case 8:a=jt;break;case 32:a=Mt;break;case 268435456:a=Kt;break;default:a=Mt}return o=z_.bind(null,t),a=Jt(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&Ht(o),t.callbackPriority=2,t.callbackNode=null,2}function z_(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Wu()&&t.callbackNode!==a)return null;var o=Ae;return o=xr(t,t===We?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(x_(t,o,n),P_(t,G()),t.callbackNode!=null&&t.callbackNode===a?z_.bind(null,t):null)}function I_(t,n){if(Wu())return null;x_(t,n,!0)}function BM(){QM(function(){(Be&6)!==0?Jt(Ut,IM):O_()})}function td(){if($a===0){var t=Ur;t===0&&(t=Sr,Sr<<=1,(Sr&261888)===0&&(Sr=256)),$a=t}return $a}function B_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ql(t)}function FM(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=B_((u[Wt]||null).action),v=o.submitter;v&&(n=(n=v[Wt]||null)?B_(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var b=new Zl("action","action",null,o,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if($a!==0){var z=new FormData(u,v);lh(a,{pending:!0,data:z,method:u.method,action:f},null,z)}}else typeof f=="function"&&(b.preventDefault(),z=new FormData(u,v),lh(a,{pending:!0,data:z,method:u.method,action:f},f,z))},currentTarget:u}]})}}for(var ed=0;ed<Af.length;ed++){var nd=Af[ed],HM=nd.toLowerCase(),GM=nd[0].toUpperCase()+nd.slice(1);Li(HM,"on"+GM)}Li(cg,"onAnimationEnd"),Li(fg,"onAnimationIteration"),Li(hg,"onAnimationStart"),Li("dblclick","onDoubleClick"),Li("focusin","onFocus"),Li("focusout","onBlur"),Li(Kx,"onTransitionRun"),Li(Qx,"onTransitionStart"),Li(Jx,"onTransitionCancel"),Li(dg,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),VM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tl));function F_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var v=o.length-1;0<=v;v--){var b=o[v],z=b.instance,Z=b.currentTarget;if(b=b.listener,z!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=Z;try{f(u)}catch(at){Jl(at)}u.currentTarget=null,f=z}else for(v=0;v<o.length;v++){if(b=o[v],z=b.instance,Z=b.currentTarget,b=b.listener,z!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=Z;try{f(u)}catch(at){Jl(at)}u.currentTarget=null,f=z}}}}function Te(t,n){var a=n[ee];a===void 0&&(a=n[ee]=new Set);var o=t+"__bubble";a.has(o)||(H_(n,t,2,!1),a.add(o))}function id(t,n,a){var o=0;n&&(o|=4),H_(a,t,o,n)}var Ku="_reactListening"+Math.random().toString(36).slice(2);function ad(t){if(!t[Ku]){t[Ku]=!0,Ze.forEach(function(a){a!=="selectionchange"&&(VM.has(a)||id(a,!1,t),id(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ku]||(n[Ku]=!0,id("selectionchange",!1,n))}}function H_(t,n,a,o){switch(wv(n)){case 2:var u=OE;break;case 8:u=PE;break;default:u=Td}a=u.bind(null,n,a,t),u=void 0,!hf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function rd(t,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var v=o.tag;if(v===3||v===4){var b=o.stateNode.containerInfo;if(b===u)break;if(v===4)for(v=o.return;v!==null;){var z=v.tag;if((z===3||z===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;b!==null;){if(v=Ie(b),v===null)return;if(z=v.tag,z===5||z===6||z===26||z===27){o=f=v;continue t}b=b.parentNode}}o=o.return}Hm(function(){var Z=f,at=cf(a),gt=[];t:{var Y=pg.get(t);if(Y!==void 0){var nt=Zl,Ot=t;switch(t){case"keypress":if(Yl(a)===0)break t;case"keydown":case"keyup":nt=Ax;break;case"focusin":Ot="focus",nt=gf;break;case"focusout":Ot="blur",nt=gf;break;case"beforeblur":case"afterblur":nt=gf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=km;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=px;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=Ux;break;case cg:case fg:case hg:nt=_x;break;case dg:nt=Lx;break;case"scroll":case"scrollend":nt=hx;break;case"wheel":nt=Px;break;case"copy":case"cut":case"paste":nt=Sx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=qm;break;case"submit":nt=wx;break;case"toggle":case"beforetoggle":nt=Ix}var Zt=(n&4)!==0,me=!Zt&&(t==="scroll"||t==="scrollend"),W=Zt?Y!==null?Y+"Capture":null:Y;Zt=[];for(var k=Z,et;k!==null;){var mt=k;if(et=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||et===null||W===null||(mt=Mo(k,W),mt!=null&&Zt.push(el(k,mt,et))),me)break;k=k.return}0<Zt.length&&(Y=new nt(Y,Ot,null,a,at),gt.push({event:Y,listeners:Zt}))}}if((n&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",nt&&a!==uf&&(Ot=a.relatedTarget||a.fromElement)&&(Ie(Ot)||Ot[re]))break t;(Y||nt)&&(Ot=at.window===at?at:(nt=at.ownerDocument)?nt.defaultView||nt.parentWindow:window,Y?(nt=a.relatedTarget||a.toElement,Y=Z,nt=nt?Ie(nt):null,nt!==null&&(me=c(nt),Zt=nt.tag,nt!==me||Zt!==5&&Zt!==27&&Zt!==6)&&(nt=null)):(Y=null,nt=Z),Y!==nt&&(Zt=km,mt="onMouseLeave",W="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=qm,mt="onPointerLeave",W="onPointerEnter",k="pointer"),me=Y==null?Ot:_n(Y),et=nt==null?Ot:_n(nt),Ot=new Zt(mt,k+"leave",Y,a,at),Ot.target=me,Ot.relatedTarget=et,mt=null,Ie(at)===Z&&(Zt=new Zt(W,k+"enter",nt,a,at),Zt.target=et,Zt.relatedTarget=me,mt=Zt),me=mt,Zt=Y&&nt?L(Y,nt,kM):null,Y!==null&&G_(gt,Ot,Y,Zt,!1),nt!==null&&me!==null&&G_(gt,me,nt,Zt,!0)))}t:{if(Y=Z?_n(Z):window,nt=Y.nodeName&&Y.nodeName.toLowerCase(),nt==="select"||nt==="input"&&Y.type==="file")var Yt=$m;else if(Qm(Y))if(tg)Yt=Yx;else{Yt=qx;var Re=Xx}else nt=Y.nodeName,!nt||nt.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?Z&&lf(Z.elementType)&&(Yt=$m):Yt=jx;if(Yt&&(Yt=Yt(t,Z))){Jm(gt,Yt,a,at);break t}Re&&Re(t,Y,Z)}switch(Re=Z?_n(Z):window,t){case"focusin":(Qm(Re)||Re.contentEditable==="true")&&(fs=Re,Ef=Z,Do=null);break;case"focusout":Do=Ef=fs=null;break;case"mousedown":Tf=!0;break;case"contextmenu":case"mouseup":case"dragend":Tf=!1,lg(gt,a,at);break;case"selectionchange":if(Zx)break;case"keydown":case"keyup":lg(gt,a,at)}var te;if(vf)t:{switch(t){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else cs?Zm(t,a)&&(ue="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ue="onCompositionStart");ue&&(jm&&a.locale!=="ko"&&(cs||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&cs&&(te=Gm()):(Oa=at,df="value"in Oa?Oa.value:Oa.textContent,cs=!0)),Re=Qu(Z,ue),0<Re.length&&(ue=new Xm(ue,t,null,a,at),gt.push({event:ue,listeners:Re}),te?ue.data=te:(te=Km(a),te!==null&&(ue.data=te)))),(te=Fx?Hx(t,a):Gx(t,a))&&(ue=Qu(Z,"onBeforeInput"),0<ue.length&&(Re=new Xm("onBeforeInput","beforeinput",null,a,at),gt.push({event:Re,listeners:ue}),Re.data=te)),FM(gt,t,Z,a,at)}F_(gt,n)})}function el(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Qu(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Mo(t,a),u!=null&&o.unshift(el(t,u,f)),u=Mo(t,n),u!=null&&o.push(el(t,u,f))),t.tag===3)return o;t=t.return}return[]}function kM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function G_(t,n,a,o,u){for(var f=n._reactName,v=[];a!==null&&a!==o;){var b=a,z=b.alternate,Z=b.stateNode;if(b=b.tag,z!==null&&z===o)break;b!==5&&b!==26&&b!==27||Z===null||(z=Z,u?(Z=Mo(a,f),Z!=null&&v.unshift(el(a,Z,z))):u||(Z=Mo(a,f),Z!=null&&v.push(el(a,Z,z)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var XM=/\r\n?/g,qM=/\u0000|\uFFFD/g;function V_(t){return(typeof t=="string"?t:""+t).replace(XM,`
`).replace(qM,"")}function k_(t,n){return n=V_(n),V_(t)===n}function Xe(t,n,a,o,u,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||os(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&os(t,""+o);else return;break;case"className":Xl(t,"class",o);break;case"tabIndex":Xl(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Xl(t,a,o);break;case"style":Bm(t,o,f);return;case"data":if(n!=="object"){Xl(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=ql(o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Xe(t,n,"name",u.name,u,null),Xe(t,n,"formEncType",u.formEncType,u,null),Xe(t,n,"formMethod",u.formMethod,u,null),Xe(t,n,"formTarget",u.formTarget,u,null)):(Xe(t,n,"encType",u.encType,u,null),Xe(t,n,"method",u.method,u,null),Xe(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=ql(o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=ji);return;case"onScroll":o!=null&&Te("scroll",t);return;case"onScrollEnd":o!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=ql(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":Te("beforetoggle",t),Te("toggle",t),kl(t,"popover",o);break;case"xlinkActuate":fa(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":fa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":fa(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":fa(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":fa(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":fa(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":fa(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":fa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":fa(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":kl(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=cx.get(a)||a,kl(t,a,o);else return}Ne=!0}function sd(t,n,a,o,u,f){switch(a){case"style":Bm(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof o=="string")os(t,o);else if(typeof o=="number"||typeof o=="bigint")os(t,""+o);else return;break;case"onScroll":o!=null&&Te("scroll",t);return;case"onScrollEnd":o!=null&&Te("scrollend",t);return;case"onClick":o!=null&&(t.onclick=ji);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Bn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Wt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,o,u);break t}Ne=!0,a in t?t[a]=o:o===!0?t.setAttribute(a,""):kl(t,a,o)}return}Ne=!0}function Dn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xe(t,n,f,v,a,null)}}u&&Xe(t,n,"srcSet",a.srcSet,a,null),o&&Xe(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var b=f=v=u=null,z=null,Z=null;for(o in a)if(a.hasOwnProperty(o)){var at=a[o];if(at!=null)switch(o){case"name":u=at;break;case"type":v=at;break;case"checked":z=at;break;case"defaultChecked":Z=at;break;case"value":f=at;break;case"defaultValue":b=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:Xe(t,n,o,at,a,null)}}Om(t,f,b,z,Z,v,u,!1);return;case"select":Te("invalid",t),o=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":v=b;break;case"multiple":o=b;default:Xe(t,n,u,b,a,null)}n=f,a=v,t.multiple=!!o,n!=null?ss(t,!!o,n,!1):a!=null&&ss(t,!!o,a,!0);return;case"textarea":Te("invalid",t),f=u=o=null;for(v in a)if(a.hasOwnProperty(v)&&(b=a[v],b!=null))switch(v){case"value":o=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:Xe(t,n,v,b,a,null)}zm(t,o,u,f);return;case"option":for(z in a)a.hasOwnProperty(z)&&(o=a[z],o!=null)&&(z==="selected"?t.selected=o&&typeof o!="function"&&typeof o!="symbol":Xe(t,n,z,o,a,null));return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(o=0;o<tl.length;o++)Te(tl[o],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(o=a[Z],o!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xe(t,n,Z,o,a,null)}return;default:if(lf(n)){for(at in a)a.hasOwnProperty(at)&&(o=a[at],o!==void 0&&sd(t,n,at,o,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(o=a[b],o!=null&&Xe(t,n,b,o,a,null))}var jM={};function YM(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,b=null,z=null,Z=null,at=null;for(nt in a){var gt=a[nt];if(a.hasOwnProperty(nt)&&gt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":z=gt;default:o.hasOwnProperty(nt)||Xe(t,n,nt,null,o,gt)}}for(var Y in o){var nt=o[Y];if(gt=a[Y],o.hasOwnProperty(Y)&&(nt!=null||gt!=null))switch(Y){case"type":nt!==gt&&(Ne=!0),f=nt;break;case"name":nt!==gt&&(Ne=!0),u=nt;break;case"checked":nt!==gt&&(Ne=!0),Z=nt;break;case"defaultChecked":nt!==gt&&(Ne=!0),at=nt;break;case"value":nt!==gt&&(Ne=!0),v=nt;break;case"defaultValue":nt!==gt&&(Ne=!0),b=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(r(137,n));break;default:nt!==gt&&Xe(t,n,Y,nt,o,gt)}}sf(t,v,b,z,Z,at,f,u);return;case"select":nt=v=b=Y=null;for(f in a)if(z=a[f],a.hasOwnProperty(f)&&z!=null)switch(f){case"value":break;case"multiple":nt=z;default:o.hasOwnProperty(f)||Xe(t,n,f,null,o,z)}for(u in o)if(f=o[u],z=a[u],o.hasOwnProperty(u)&&(f!=null||z!=null))switch(u){case"value":f!==z&&(Ne=!0),Y=f;break;case"defaultValue":f!==z&&(Ne=!0),b=f;break;case"multiple":f!==z&&(Ne=!0),v=f;default:f!==z&&Xe(t,n,u,f,o,z)}n=b,a=v,o=nt,Y!=null?ss(t,!!a,Y,!1):!!o!=!!a&&(n!=null?ss(t,!!a,n,!0):ss(t,!!a,a?[]:"",!1));return;case"textarea":nt=Y=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!o.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Xe(t,n,b,null,o,u)}for(v in o)if(u=o[v],f=a[v],o.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(Ne=!0),Y=u;break;case"defaultValue":u!==f&&(Ne=!0),nt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Xe(t,n,v,u,o,f)}Pm(t,Y,nt);return;case"option":for(var Ot in a)Y=a[Ot],a.hasOwnProperty(Ot)&&Y!=null&&!o.hasOwnProperty(Ot)&&(Ot==="selected"?t.selected=!1:Xe(t,n,Ot,null,o,Y));for(z in o)Y=o[z],nt=a[z],o.hasOwnProperty(z)&&Y!==nt&&(Y!=null||nt!=null)&&(z==="selected"?(Y!==nt&&(Ne=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol"):Xe(t,n,z,Y,o,nt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in a)Y=a[Zt],a.hasOwnProperty(Zt)&&Y!=null&&!o.hasOwnProperty(Zt)&&Xe(t,n,Zt,null,o,Y);for(Z in o)if(Y=o[Z],nt=a[Z],o.hasOwnProperty(Z)&&Y!==nt&&(Y!=null||nt!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(r(137,n));break;default:Xe(t,n,Z,Y,o,nt)}return;default:if(lf(n)){for(var me in a)Y=a[me],a.hasOwnProperty(me)&&Y!==void 0&&!o.hasOwnProperty(me)&&sd(t,n,me,void 0,o,Y);for(at in o)Y=o[at],nt=a[at],!o.hasOwnProperty(at)||Y===nt||Y===void 0&&nt===void 0||sd(t,n,at,Y,o,nt);return}}for(var W in a)Y=a[W],a.hasOwnProperty(W)&&Y!=null&&!o.hasOwnProperty(W)&&Xe(t,n,W,null,o,Y);for(gt in o)Y=o[gt],nt=a[gt],!o.hasOwnProperty(gt)||Y===nt||Y==null&&nt==null||Xe(t,n,gt,Y,o,nt)}function X_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function WM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,v=u.initiatorType,b=u.duration;if(f&&b&&X_(v)){for(v=0,b=u.responseEnd,o+=1;o<a.length;o++){var z=a[o],Z=z.startTime;if(Z>b)break;var at=z.transferSize,gt=z.initiatorType;at&&X_(gt)&&(z=z.responseEnd,v+=at*(z<b?1:(b-Z)/(z-Z)))}if(--o,n+=8*(f+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var od=null,ld=null;function nl(t){return t.nodeType===9?t:t.ownerDocument}function q_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function j_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Y_(t,n,a,o){return a=nl(a).createElement(t),a[Nt]=o,a[Wt]=n,Dn(a,t,n),Ue(a),a}function ud(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var cd=null;function ZM(){var t=window.event;return t&&t.type==="popstate"?t===cd?!1:(cd=t,!0):(cd=null,!1)}var fd=typeof setTimeout=="function"?setTimeout:void 0,KM=typeof clearTimeout=="function"?clearTimeout:void 0,W_=typeof Promise=="function"?Promise:void 0,Z_=typeof requestAnimationFrame=="function"?requestAnimationFrame:fd,QM=typeof queueMicrotask=="function"?queueMicrotask:typeof W_<"u"?function(t){return W_.resolve(null).then(t).catch(JM)}:fd;function JM(t){setTimeout(function(){throw t})}function tr(t){return t==="head"}function K_(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),Xs(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Sd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Sd(a);for(var f=a.firstChild;f;){var v=f.nextSibling,b=f.nodeName;f[ze]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&Sd(t.ownerDocument.body);a=u}while(a);Xs(n)}function Q_(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function J_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function $_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function $M(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function hd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return $M(n,a,t)}function tE(t){return t.documentElement.clientHeight}function eE(t){this.addEventListener("load",t),this.addEventListener("error",t)}function nE(t,n,a,o,u,f,v,b,z){var Z=n.nodeType===9?n:n.ownerDocument;try{var at=Z.startViewTransition({update:function(){var Y=Z.defaultView,nt=Y.navigation&&Y.navigation.transition,Ot=Z.fonts.status;o();var Zt=[];if(Ot==="loaded"&&(tE(Z),Z.fonts.status==="loading"&&Zt.push(Z.fonts.ready)),Ot=Zt.length,t!==null)for(var me=t.suspenseyImages,W=0,k=0;k<me.length;k++){var et=me[k];if(!et.complete){var mt=et.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<Y.innerHeight&&mt.left<Y.innerWidth){if(W+=yv(et),W>tc){Zt.length=Ot;break}et=new Promise(eE.bind(et)),Zt.push(et)}}}if(0<Zt.length)return Y=Promise.race([Promise.all(Zt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(u,u),(nt?Promise.allSettled([nt.finished,Y]):Y).then(f,f);if(u(),nt)return nt.finished.then(f,f);f()},types:a});Z.__reactViewTransition=at;var gt=[];return at.ready.then(function(){for(var Y=Z.documentElement.getAnimations({subtree:!0}),nt=0;nt<Y.length;nt++){var Ot=Y[nt],Zt=Ot.effect,me=Zt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){gt.push(Ot),Ot=Zt.getKeyframes();for(var W=me=void 0,k=!0,et=0;et<Ot.length;et++){var mt=Ot[et],Yt=mt.width;if(me===void 0)me=Yt;else if(me!==Yt){k=!1;break}if(Yt=mt.height,W===void 0)W=Yt;else if(W!==Yt){k=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}k&&me!==void 0&&W!==void 0&&(Zt.setKeyframes(Ot),k=getComputedStyle(Zt.target,Zt.pseudoElement),k.width!==me||k.height!==W)&&(k=Ot[0],k.width=me,k.height=W,k=Ot[Ot.length-1],k.width=me,k.height=W,Zt.setKeyframes(Ot))}}v()},function(Y){Z.__reactViewTransition===at&&(Z.__reactViewTransition=null);try{typeof Y=="object"&&Y!==null&&Y.name==="InvalidStateError"&&(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null),Y!==null&&z(Y)}finally{o(),u(),v()}}),at.finished.finally(function(){for(var Y=0;Y<gt.length;Y++)gt[Y].cancel();Z.__reactViewTransition===at&&(Z.__reactViewTransition=null),b()}),at}catch{return o(),u(),v(),null}}function Vr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Vr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Vr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),o=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&o.push(a[u])}return o},Vr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function tv(t){return{name:t,group:new Vr("group",t),imagePair:new Vr("image-pair",t),old:new Vr("old",t),new:new Vr("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var o=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(nv(f,t,n,a)===-1){var v=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(z){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),o!==null&&(u=v.removeEventListener.bind(v,t,n,a),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=Bs(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),p(this._fragmentFiber.child,!1,iE,t,b,o)}this._eventListeners=f}};function iE(t,n,a,o){return M(t).addEventListener(n,a,o),!1}ci.prototype.removeEventListener=function(t,n,a){var o=this._eventListeners;if(o!==null&&(n=nv(o,t,n,a),n!==-1)){var u=o[n];a=u.attachedListener;var f=u.cleanup;u=Bs(u.optionsOrUseCapture),p(this._fragmentFiber.child,!1,aE,t,a,u),o.splice(n,1),f!==null&&f()}};function aE(t,n,a,o){return M(t).removeEventListener(n,a,o),!1}function Bs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function ev(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function nv(t,n,a,o){if(t.length===0)return-1;o=ev(o);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&ev(f.optionsOrUseCapture)===o)return u}return-1}ci.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];o.addEventListener(f.type,f.attachedListener,Bs(f.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],o.removeEventListener(f.type,f.attachedListener,Bs(f.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){p(this._fragmentFiber.child,!0,iv,t,void 0,void 0)};function iv(t,n){return t.tag===6?!1:(t=M(t),gE(t,n))}ci.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,dd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!iv(n[a],t);a--);};function dd(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=M(t),t=nl(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,rE,t,void 0,void 0))};function rE(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,sE,t,void 0,void 0)};function sE(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,oE,t,void 0,void 0);for(var a=n=0;a<Bi.length;a++){var o=Bi[a];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):Bi[n++]=o}Bi.length=n}};function oE(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Bi=[],pd=!1;function lE(t,n,a){Bi.push({fragmentInstance:t,observer:n,instance:a}),pd||(pd=!0,_E(function(){pd=!1;var o=Bi;Bi=[];for(var u=0;u<o.length;u++){var f=o[u];f.observer.unobserve(f.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,uE,t,void 0,void 0),t};function uE(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,dd,a,void 0,void 0);var o=M(n);if(a.length===0){if(a=o,x(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=o=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=x(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),z=v&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=o&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||f&&u===t||z||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||cE(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function cE(t,n,a,o,u){var f=Ie(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=S(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=L(a,f,F),n===null?n=!1:(p(n,!0,U,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=L(o,f,F),n===null?n=!1:(p(n,!0,C,f,o),f=y,N=y=null,n=f!==null)),n):!1}function av(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,dd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var o=T(this._fragmentFiber);if(o=a?o[1]||o[0]||S(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=M(o),av(t,a);return}if(o=M(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var u=n[o];u.tag===6?(u=M(u),av(u,a)):M(u).scrollIntoView(t),o+=a?-1:1}};function fE(t,n){return t=M(t),rv(t,n),!1}function rv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function sv(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];t.addEventListener(u.type,u.attachedListener,Bs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,b=0;b<Bi.length;b++){var z=Bi[b];(z.fragmentInstance!==n||z.observer!==f||z.instance!==t)&&(Bi[v++]=z)}Bi.length=v,f.observe(t)}),rv(t,n))}function hE(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];t.removeEventListener(u.type,u.attachedListener,Bs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?lE(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function md(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":md(a),ne(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function dE(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ti(t.nextSibling),t===null)break}return null}function pE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ti(t.nextSibling),t===null))return null;return t}function ov(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ti(t.nextSibling),t===null))return null;return t}function gd(t){return t.data==="$?"||t.data==="$~"}function _d(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function mE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Ti(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var vd=null;function lv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ti(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function uv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function gE(t,n){function a(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return o}function _E(t){Z_(function(){Z_(function(n){return t(n)})})}function cv(t,n,a){switch(n=nl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function fv(t,n,a){for(var o in a){var u=a[o];a.hasOwnProperty(o)&&u!=null&&Xe(t,n,o,null,jM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ji&&(t.onclick=null),ne(t)}function Sd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ne(t)}var bi=new Map,hv=new Set;function il(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ta=qt.d;qt.d={f:vE,r:SE,D:yE,C:xE,L:ME,m:EE,X:bE,S:TE,M:AE};function vE(){var t=Ta.f(),n=qu();return t||n}function SE(t){var n=ve(t);n!==null&&n.tag===5&&n.type==="form"?p0(n):Ta.r(t)}var Fs=typeof document>"u"?null:document;function dv(t,n,a){var o=Fs;if(o&&typeof n=="string"&&n){var u=_i(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),hv.has(u)||(hv.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Dn(n,"link",t),Ue(n),o.head.appendChild(n)))}}function yE(t){Ta.D(t),dv("dns-prefetch",t,null)}function xE(t,n){Ta.C(t,n),dv("preconnect",t,n)}function ME(t,n,a){Ta.L(t,n,a);var o=Fs;if(o&&t&&n){var u='link[rel="preload"][as="'+_i(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+_i(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+_i(a.imageSizes)+'"]')):u+='[href="'+_i(t)+'"]';var f=u;switch(n){case"style":f=Hs(t);break;case"script":f=Gs(t)}if(!(bi.has(f)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),bi.set(f,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(al(f))||n==="script"&&o.querySelector(rl(f))))){var v=o.createElement("link");Dn(v,"link",t),n==="style"&&(v[De]=!0,v.onload=v.onerror=function(){La(v)}),Ue(v),o.head.appendChild(v)}}}function EE(t,n){Ta.m(t,n);var a=Fs;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+_i(o)+'"][href="'+_i(t)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Gs(t)}if(!bi.has(f)&&(t=P({rel:"modulepreload",href:t},n),bi.set(f,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(rl(f)))return}o=a.createElement("link"),Dn(o,"link",t),Ue(o),a.head.appendChild(o)}}}function TE(t,n,a){Ta.S(t,n,a);var o=Fs;if(o&&t){var u=ni(o).hoistableStyles,f=Hs(t);n=n||"default";var v=u.get(f);if(!v){var b={loading:0,preload:null};if(v=o.querySelector(al(f)))b.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=bi.get(f))&&yd(t,a);var z=v=o.createElement("link");Ue(z),Dn(z,"link",t),z._p=new Promise(function(Z,at){z.onload=Z,z.onerror=at}),z.addEventListener("load",function(){b.loading|=1}),z.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Ju(v,n,o)}v={type:"stylesheet",instance:v,count:1,state:b},u.set(f,v)}}}function bE(t,n){Ta.X(t,n);var a=Fs;if(a&&t){var o=ni(a).hoistableScripts,u=Gs(t),f=o.get(u);f||(f=a.querySelector(rl(u)),f||(t=P({src:t,async:!0},n),(n=bi.get(u))&&xd(t,n),f=a.createElement("script"),Ue(f),Dn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function AE(t,n){Ta.M(t,n);var a=Fs;if(a&&t){var o=ni(a).hoistableScripts,u=Gs(t),f=o.get(u);f||(f=a.querySelector(rl(u)),f||(t=P({src:t,async:!0,type:"module"},n),(n=bi.get(u))&&xd(t,n),f=a.createElement("script"),Ue(f),Dn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function pv(t,n,a,o){var u=(u=we.current)?il(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Hs(a.href),n=ni(u).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Hs(a.href);var f=ni(u).hoistableStyles,v=f.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=u.querySelector(al(t)))?f._p||(v.instance=f,v.state.loading=5):(f=bi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},bi.set(t,f)),RE(u,t,f,v.state))),n&&o===null)throw Error(r(528,""));return v}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Gs(a),n=ni(u).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Hs(t){return'href="'+_i(t)+'"'}function al(t){return'link[rel="stylesheet"]['+t+"]"}function mv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function RE(t,n,a,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[De]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[De]=!0,n.onload=n.onerror=La.bind(null,n),Dn(n,"link",a),Ue(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Gs(t){return'[src="'+_i(t)+'"]'}function rl(t){return"script[async]"+t}function gv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+_i(a.href)+'"]');if(o)return n.instance=o,Ue(o),o;var u=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),Ue(o),Dn(o,"style",u),Ju(o,a.precedence,t),n.instance=o;case"stylesheet":u=Hs(a.href);var f=t.querySelector(al(u));if(f)return n.state.loading|=4,n.instance=f,Ue(f),f;o=mv(a),(u=bi.get(u))&&yd(o,u),f=(t.ownerDocument||t).createElement("link"),Ue(f);var v=f;return v._p=new Promise(function(b,z){v.onload=b,v.onerror=z}),Dn(f,"link",o),n.state.loading|=4,Ju(f,a.precedence,t),n.instance=f;case"script":return f=Gs(a.src),(u=t.querySelector(rl(f)))?(n.instance=u,Ue(u),u):(o=a,(u=bi.get(f))&&(o=P({},a),xd(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ue(u),Dn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Ju(o,a.precedence,t));return n.instance}function Ju(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,v=0;v<o.length;v++){var b=o[v];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function yd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function xd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var $u=null;function _v(t,n,a){if($u===null){var o=new Map,u=$u=new Map;u.set(a,o)}else u=$u,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[ze]||f[Nt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var b=o.get(v);b?b.push(f):o.set(v,[f])}}return o}function Md(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function CE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function vv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Sv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function yv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function xv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=yv(n),t.suspenseyImages.push(n)),t=UE.bind(t),n.decode().then(t,t))}function wE(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Hs(o.href),f=n.querySelector(al(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=sl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ue(f);return}f=n.ownerDocument||n,o=mv(o),(u=bi.get(u))&&yd(o,u),f=f.createElement("link"),Ue(f);var v=f;v._p=new Promise(function(b,z){v.onload=b,v.onerror=z}),Dn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=sl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var tc=0;function DE(t,n){return t.stylesheets&&t.count===0&&nc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&nc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&tc===0&&(tc=62500*WM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&nc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>tc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function Mv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)nc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function sl(){this.count--,Mv(this)}function UE(){this.imgCount--,Mv(this)}var ec=null;function nc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ec=new Map,n.forEach(NE,t),ec=null,sl.call(t))}function NE(t,n){if(!(n.state.loading&4)){var a=ec.get(t);if(a)var o=a.get(null);else{a=new Map,ec.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),o=v)}o&&a.set(null,o)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||o,f===o&&a.set(null,u),a.set(v,u),this.count++,o=sl.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Vs={$$typeof:ct,Provider:null,Consumer:null,_currentValue:I,_currentValue2:I,_threadCount:0};function LE(t,n,a,o,u,f,v,b,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xo(0),this.hiddenUpdates=xo(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ev(t,n,a,o,u,f,v,b,z,Z,at,gt){return t=new LE(t,n,a,v,z,Z,at,gt,b),n=1,f===!0&&(n|=24),f=qn(3,null,null,n),t.current=f,f.stateNode=t,n=If(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Gf(f),t}function Tv(t){return t?(t=ps,t):ps}function bv(t,n,a,o,u,f){u=Tv(u),o.context===null?o.context=u:o.pendingContext=u,o=Va(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=ka(t,o,n),a!==null&&(Zn(a,t,n),Io(a,t,n))}function Av(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Ed(t,n){Av(t,n),(t=t.alternate)&&Av(t,n)}function Rv(t){if(t.tag===13||t.tag===31){var n=br(t,67108864);n!==null&&Zn(n,t,67108864),Ed(t,67108864)}}function Cv(t){if(t.tag===13||t.tag===31){var n=ui();n=ut(n);var a=br(t,n);a!==null&&Zn(a,t,n),Ed(t,n)}}var ks=!0;function OE(t,n,a,o){var u=Tt.T;Tt.T=null;var f=qt.p;try{qt.p=2,Td(t,n,a,o)}finally{qt.p=f,Tt.T=u}}function PE(t,n,a,o){var u=Tt.T;Tt.T=null;var f=qt.p;try{qt.p=8,Td(t,n,a,o)}finally{qt.p=f,Tt.T=u}}function Td(t,n,a,o){if(ks){var u=bd(o);if(u===null)rd(t,n,o,ic,a),Dv(t,o);else if(IE(u,t,n,a,o))o.stopPropagation();else if(Dv(t,o),n&4&&-1<zE.indexOf(t)){for(;u!==null;){var f=ve(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=gi(f.pendingLanes);if(v!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;v;){var z=1<<31-Nn(v);b.entanglements[1]|=z,v&=~z}na(f),(Be&6)===0&&(Vu=G()+500,$o(0))}}break;case 31:case 13:b=br(f,2),b!==null&&Zn(b,f,2),qu(),Ed(f,2)}if(f=bd(o),f===null&&rd(t,n,o,ic,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else rd(t,n,o,null,a)}}function bd(t){return t=cf(t),Ad(t)}var ic=null;function Ad(t){if(ic=null,t=Ie(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ic=t,null}function wv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Et()){case Ut:return 2;case jt:return 8;case Mt:case St:return 32;case Kt:return 268435456;default:return 32}default:return 32}}var Rd=!1,er=null,nr=null,ir=null,ol=new Map,ll=new Map,ar=[],zE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Dv(t,n){switch(t){case"focusin":case"focusout":er=null;break;case"dragenter":case"dragleave":nr=null;break;case"mouseover":case"mouseout":ir=null;break;case"pointerover":case"pointerout":ol.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(n.pointerId)}}function ul(t,n,a,o,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=ve(n),n!==null&&Rv(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function IE(t,n,a,o,u){switch(n){case"focusin":return er=ul(er,t,n,a,o,u),!0;case"dragenter":return nr=ul(nr,t,n,a,o,u),!0;case"mouseover":return ir=ul(ir,t,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return ol.set(f,ul(ol.get(f)||null,t,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,ll.set(f,ul(ll.get(f)||null,t,n,a,o,u)),!0}return!1}function Uv(t){var n=Ie(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Bt(t.priority,function(){Cv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Bt(t.priority,function(){Cv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ac(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=bd(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);uf=o,a.target.dispatchEvent(o),uf=null}else return n=ve(a),n!==null&&Rv(n),t.blockedOn=a,!1;n.shift()}return!0}function Nv(t,n,a){ac(t)&&a.delete(n)}function BE(){Rd=!1,er!==null&&ac(er)&&(er=null),nr!==null&&ac(nr)&&(nr=null),ir!==null&&ac(ir)&&(ir=null),ol.forEach(Nv),ll.forEach(Nv)}function rc(t,n){t.blockedOn===n&&(t.blockedOn=null,Rd||(Rd=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,BE)))}var sc=null;function Lv(t){sc!==t&&(sc=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){sc===t&&(sc=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(Ad(o||a)===null)continue;break}var f=ve(a);f!==null&&(t.splice(n,3),n-=3,lh(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Xs(t){function n(z){return rc(z,t)}er!==null&&rc(er,t),nr!==null&&rc(nr,t),ir!==null&&rc(ir,t),ol.forEach(n),ll.forEach(n);for(var a=0;a<ar.length;a++){var o=ar[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<ar.length&&(a=ar[0],a.blockedOn===null);)Uv(a),a.blockedOn===null&&ar.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],v=u[Wt]||null;if(typeof f=="function")v||Lv(a);else if(v){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[Wt]||null)b=v.formAction;else if(Ad(u)!==null)continue}else b=v.action;typeof b=="function"?a[o+1]=b:(a.splice(o,3),o-=3),Lv(a)}}}function Ov(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Cd(t){this._internalRoot=t}oc.prototype.render=Cd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=ui();bv(a,o,t,n,null,null)},oc.prototype.unmount=Cd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;bv(t.current,2,null,t,null,null),qu(),n[re]=null}};function oc(t){this._internalRoot=t}oc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ct();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ar.length&&n!==0&&n<ar[a].priority;a++);ar.splice(a,0,t),a===0&&Uv(t)}};var Pv=e.version;if(Pv!=="19.3.0")throw Error(r(527,Pv,"19.3.0"));qt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var FE={bundleType:0,version:"19.3.0",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lc.isDisabled&&lc.supportsFiber)try{be=lc.inject(FE),tn=lc}catch{}}return fl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,o="",u=T0,f=b0,v=A0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Ev(t,1,!1,null,null,a,o,null,u,f,v,Ov),t[re]=n.current,ad(t),new Cd(n)},fl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var o=!1,u="",f=T0,v=b0,b=A0,z=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=Ev(t,1,!0,n,a??null,o,u,z,f,v,b,Ov),n.context=Tv(null),a=n.current,o=ui(),o=ut(o),u=Va(o),u.callback=null,ka(a,u,o),a=o,n.current.lanes=a,Mr(n,a),na(n),t[re]=n.current,ad(t),new oc(n)},fl.version="19.3.0",fl}var qv;function ZE(){if(qv)return Ud.exports;qv=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Ud.exports=WE(),Ud.exports}var KE=ZE();const In=224,ts=416,Oe=ts/2,on=174,ns=.43,QE=.84,uc=[[0,2.15,0],[6,3.2,.34],[17,10.1,.83],[46,38,.95],[81,65.2,.59],[111,78.1,.27],[140,81.8,0],[159,80.1,-.2],[on,75.6,-.4]];function Al(s){return Number.isFinite(s)?Math.max(0,Math.min(1,s)):0}function Di(s){const e=Math.max(0,Math.min(on,s)),i=uc.findIndex(p=>p[0]>=e);if(i<=0)return uc[0][1];const[r,l,c]=uc[i-1],[h,d,g]=uc[i],m=(e-r)/(h-r),_=1-m;return _*_*(1+2*m)*l+m*m*(3-2*m)*d+(h-r)*m*_*(_*c-m*g)}const sa=384,El=on/sa,jv=Array.from({length:sa},(s,e)=>Di((e+.5)*El)),Rl=new Float64Array(sa+1),pm=new Float64Array(sa+1);for(let s=1;s<=sa;s++){Rl[s]=Rl[s-1]+Math.PI*jv[s-1]**2*El;let e=0;for(let i=0;i<s;i++){const r=(s-i-.5)*El/ns;e+=Math.min(r,jv[sa-i-1])**2}pm[s]=e*Math.PI*El}const dy=Rl[sa]*QE;function pr(s,e){if(!(s>0))return 0;const i=e?pm:Rl,r=Al(s)*dy;let l=0,c=sa;for(;c-l>1;){const h=l+c>>>1;i[h]>=r?c=h:l=h}return(l+(r-i[l])/(i[c]-i[l]))*El}function py(s,e,i,r,l){const c=s==="low"?1:s==="high"?3:i;return Math.min(Math.max(1,e||1),c,Math.sqrt(2e6/Math.max(1,r*l)),4096/Math.max(1,r,l))}function Xc(s,e){const i=Al(s/on)*sa,r=Math.floor(i),l=e?pm:Rl;return Al((l[r]+(l[Math.min(sa,r+1)]-l[r])*(i-r))/dy)}function uo(s,e,i,r,l,c){const h=s.createLinearGradient(e,i,r,l);for(const[d,g]of c)h.addColorStop(d,g);return h}function yp(s,e,i,r,l,c){s.fillStyle=c,s.beginPath(),s.ellipse(e,i,r,l,0,0,2*Math.PI),s.fill()}function cc(s){const e=document.createElement("canvas");e.width=Math.max(1,Math.ceil(In*s)),e.height=Math.max(1,Math.ceil(ts*s));const i=e.getContext("2d");return i.scale(e.width/In,e.height/ts),i.translate(In/2,0),{canvas:e,ctx:i}}function Tl(s){return Di(Math.abs(Oe-s))+3.3}function JE(){const s=new Path2D;for(let e=-on;e<=on;e+=2){const i=Oe+e;e===-on?s.moveTo(-Tl(i),i):s.lineTo(-Tl(i),i)}for(let e=on;e>=-on;e-=2)s.lineTo(Tl(Oe+e),Oe+e);return s.closePath(),s}function $E(s,e,i){const r=JE(),l=e?"rgba(165,192,209,.34)":"rgba(103,124,138,.32)";s.fillStyle=uo(s,-86,0,86,0,[[0,l],[.09,"rgba(169,189,201,.28)"],[.23,"rgba(255,255,255,.16)"],[.47,"rgba(224,232,238,.055)"],[.72,"rgba(194,209,220,.12)"],[.9,"rgba(138,158,174,.19)"],[1,l]]),s.fill(r),s.lineWidth=.65,s.strokeStyle=e?"rgba(218,231,241,.65)":"rgba(104,100,98,.32)",s.stroke(r)}function Ai(s,e,i,r,l,c){s.beginPath();for(let h=0;h<=56;h++){const d=h/56,g=e+(i-e)*d,_=Tl(g)*(r+.015*Math.sin(d*Math.PI*2));h===0?s.moveTo(_,g):s.lineTo(_,g)}for(let h=56;h>=0;h--){const d=h/56,g=e+(i-e)*d,m=Math.sin(Math.PI*d)**.68;s.lineTo(Tl(g)*(r+(l-r)*m+.015*Math.sin(d*Math.PI*2)),g)}s.closePath(),s.fillStyle=c,s.fill()}function Yv(s,e,i){const r=e?375:7,l=92,c=34,h=new Path2D;h.moveTo(-l+10,r+3),h.bezierCurveTo(-l+30,r-5,l-30,r-5,l-10,r+3),h.bezierCurveTo(l+2,r+7,l+1,r+c-7,l-10,r+c-2),h.bezierCurveTo(l-32,r+c+5,-l+32,r+c+5,-l+10,r+c-2),h.bezierCurveTo(-l-1,r+c-7,-l-2,r+7,-l+10,r+3),h.closePath(),s.fillStyle=uo(s,-l,r,l,r+c,i?[[0,"#26282b"],[.32,"#57595c"],[.72,"#696a6c"],[1,"#35363a"]]:[[0,"#b4a08c"],[.3,"#e1d3c3"],[.68,"#f3e9dc"],[1,"#d0bfae"]]),s.fill(h),s.save(),s.clip(h),s.fillStyle=uo(s,0,r,0,r+c,[[0,"#ffffff38"],[.35,"#ffffff00"],[.77,"#40332812"],[1,"#30241c55"]]),s.fillRect(-l,r-5,2*l,c+12);let d=e?712:318;for(let g=0;g<6200;g++){d=Math.imul(d,1664525)+1013904223>>>0;const m=(d/4294967296*2-1)*l;d=Math.imul(d,1664525)+1013904223>>>0;const _=r-4+d/4294967296*(c+12);s.fillStyle=g%2?"#ffffff19":"#30281f12",s.fillRect(m,_,.35+g%3*.13,.45)}s.restore()}function t1(s,e,i){const r=Oe-on,l=Oe+on,c=e?"rgba(207,225,239,.58)":"rgba(110,105,105,.24)";for(const g of[-1,1])Ai(s,r-1,l,.992*g,.948*g,c),Ai(s,r,l,.95*g,.924*g,"rgba(255,255,255,.52)"),Ai(s,r+2,l-2,.9*g,.84*g,"rgba(139,166,185,.20)");const h=uo(s,0,r,0,l,[[0,"#ffffff00"],[.06,"#ffffff8c"],[.21,"#ffffff9e"],[.41,"#ffffff46"],[.48,"#ffffff12"],[.61,"#ffffff67"],[.81,"#ffffff8a"],[1,"#ffffff1a"]]);Ai(s,r+3,l-1,-.803,-.65,h),Ai(s,r+12,Oe-18,-.606,-.57,"rgba(255,255,255,.43)"),Ai(s,Oe+12,l-9,-.63,-.596,"rgba(255,255,255,.36)"),Ai(s,r+5,l-4,.76,.64,"rgba(227,239,250,.25)"),Ai(s,r+15,Oe-20,.854,.8,"rgba(255,255,255,.58)"),Ai(s,Oe+24,l-8,.852,.807,"rgba(255,255,255,.52)"),Ai(s,Oe-20,Oe+18,-.76,-.34,"rgba(225,240,251,.59)"),Ai(s,Oe-13,Oe+14,.82,.33,"rgba(121,151,170,.36)");const d=uo(s,0,r,0,l,[[0,"#b99b7730"],[.3,"#ffffff00"],[.7,"#ffffff00"],[1,"#ae90732c"]]);Ai(s,r,l,.98,.7,d),Yv(s,!1,e),Yv(s,!0,e)}function e1(s,e,i,r){s.save(),s.translate(0,410),s.scale(1,.066);const l=s.createRadialGradient(0,0,0,0,0,105);l.addColorStop(0,e?"#060706b0":"#51433785"),l.addColorStop(.63,e?"#06070668":"#51433730"),l.addColorStop(1,"#34404a00"),s.globalAlpha=i,yp(s,0,0,105,105,l),s.restore()}const my=64,gy="#d9a64e",Wv=["#e06665","#ed9654","#eed367","#83bd72","#58babe","#7996d9","#b583ce","#e06665"];function Zv(s){const e=s.trim().toLowerCase();return/^#[0-9a-f]{3,4}$/.test(e)?"#"+[...e.slice(1,4)].map(i=>i+i).join(""):/^#(?:[0-9a-f]{6}|[0-9a-f]{8})$/.test(e)?e.slice(0,7):gy}function mm(s,e){const i=r=>r.length?r.slice(0,32).map(Zv):[gy];switch(s.mode){case"gradient":return{kind:"gradient",colors:i(s.gradient),turns:1};case"mix":return{kind:"mix",colors:i(s.mix),turns:1};case"rainbow":return s.rainbow==="mixed"?{kind:"mix",colors:Wv.slice(0,-1),turns:1}:{kind:"spectrum",colors:Wv,turns:Math.max(1,e)*Math.max(.1,Math.min(10,s.speed||1))/16};default:return{kind:"solid",colors:[Zv(s.solid)],turns:1}}}function n1(s,e){return s.kind===e.kind&&s.turns===e.turns&&s.colors.length===e.colors.length&&s.colors.every((i,r)=>i===e.colors[r])}function i1(s,e,i){const r=parseInt(s.slice(1),16),l=parseInt(e.slice(1),16);let c=0;for(const h of[16,8,0]){const d=r>>h&255;c|=Math.round(d+((l>>h&255)-d)*i)<<h}return"#"+c.toString(16).padStart(6,"0")}function gm(s,e,i=0){const{colors:r,kind:l,turns:c}=s.material,h=Math.min(1,Math.max(0,s.reversed?1-e:e));if(l==="solid")return r[0];if(l==="mix")return r[Math.min(r.length-1,Math.floor(Math.max(0,i)*r.length))];const d=(l==="spectrum"?h*c%1:h)*(r.length-1),g=Math.floor(d);return i1(r[g],r[Math.min(g+1,r.length-1)],d-g)}function a1(s){for(;s.length>my;){let e=0,i=1/0;for(let r=0;r<s.length-1;r++){const l=s[r].end-(r?s[r-1].end:0);l<i&&(e=r,i=l)}s.splice(e,1)}return s}function _y(s,e,i,r,l){if(!s||s.cycle!==e)return{version:1,cycle:e,flip:i,selected:l,layers:[{end:1,material:l,reversed:!1}]};const c=!n1(s.selected,l);if(!c&&i===s.flip)return s;let h=s.layers;i%2!==s.flip%2&&(h=h.map((g,m)=>({...g,end:m?1-h[m-1].end:1,reversed:!g.reversed})).reverse());const d=Number.isFinite(r)?Math.max(0,Math.min(1,r)):0;if(c&&d<1){const g=[];let m=0;for(const _ of h){if(m>=d)break;g.push({..._,end:Math.min(_.end,d)}),m=_.end}g.push({end:1,material:l,reversed:!1}),h=a1(g)}return{version:1,cycle:e,flip:i,selected:l,layers:h}}function Kv(s){if(!s||typeof s!="object")return!1;const e=s;return["solid","gradient","mix","spectrum"].includes(e.kind)&&Array.isArray(e.colors)&&e.colors.length>=1&&e.colors.length<=32&&e.colors.every(i=>typeof i=="string"&&/^#[0-9a-f]{6}$/.test(i))&&Number.isFinite(e.turns)&&e.turns>0&&e.turns<=Number.MAX_SAFE_INTEGER}function vy(s){if(!s||s.length>36e3)return null;try{const e=JSON.parse(s);if(!e||e.version!==1||!Number.isSafeInteger(e.cycle)||!Number.isSafeInteger(e.flip)||!Kv(e.selected)||!Array.isArray(e.layers)||!e.layers.length||e.layers.length>my)return null;let i=0;for(const r of e.layers){if(!r||!Kv(r.material)||typeof r.reversed!="boolean"||!Number.isFinite(r.end)||r.end<=i||r.end>1)return null;i=r.end}return i===1?e:null}catch{return null}}function Cl(s,e,i){const r=s.layers.find(l=>e<=l.end)??s.layers[s.layers.length-1];return gm(r,e,i)}function Qv(s,e,i){const r=document.createElement("canvas"),l=3;r.width=In*l,r.height=on*l;const c=r.getContext("2d"),h=c.createImageData(r.width,r.height);let d=173;const g=1024,m=8,_=new Uint32Array(g*m);for(let p=0;p<g;p++)for(let S=0;S<m;S++)_[p*m+S]=parseInt(Cl(s,p/(g-1),(S+.5)/m).slice(1),16);for(let p=0;p<r.height;p++){const S=on-(p+.5)/l,x=Di(e?on-S:S),T=i+(1-i)*Xc(S,!1);for(let A=Math.max(0,Math.floor((In/2-x-2)*l));A<Math.min(r.width,(In/2+x+2)*l);A++){const M=(A+.5)/l-In/2;d=Math.imul(d,1664525)+1013904223>>>0;const y=e?Xc(S+ns*Math.abs(M),!0):T,N=_[Math.round(y*(g-1))*m+(d>>>29)],C=(.92+(d>>>8&255)/1590)*(.82+.25*Math.cos((M-24)/100*Math.PI)),F=4*(p*r.width+A);h.data[F]=(N>>16)*C,h.data[F+1]=(N>>8&255)*C,h.data[F+2]=(N&255)*C,h.data[F+3]=255}}return c.putImageData(h,0,0),r}function r1(s,e,i,r,l,c){const h=pr(1-e,!1),d=Oe-h,g=Di(h);if(h>.01){s.save(),s.beginPath();for(let p=0;p<=72;p++){const S=(p/36-1)*g,x=d+c*S+(1-Math.abs(S/g))**2*Math.min(4,h*.1)+.4*Math.sin(S*.13);p?s.lineTo(S,x):s.moveTo(S,x)}for(let p=h;p>0;p-=2)s.lineTo(Di(p),Oe-p);s.lineTo(0,Oe);for(let p=0;p<h;p+=2)s.lineTo(-Di(p),Oe-p);s.closePath(),s.clip(),s.drawImage(i,-In/2,Oe-on,In,on),s.restore(),s.save(),s.translate(0,d),s.rotate(Math.atan(c)),yp(s,0,1,g,Math.min(4,g*.06),uo(s,-g,0,g,3,[[0,Cl(l,1,.2)],[1,Cl(l,1,.75)]])),yp(s,0,1,g,Math.min(4,g*.06),"rgba(255,244,211,.13)"),s.restore()}const m=pr(e,!0),_=Oe+on;if(m>.01){s.save(),s.beginPath();for(let p=-1;p<=1;p+=2)for(let S=0;S<=80;S++){const x=m*(p===-1?S/80:1-S/80),T=Di(on-x),A=(m-x)/ns,M=p*Math.min(T,A),y=Math.min(1,A/4)*Math.sin(M*.37)*.32,N=_-x+(A<T?y+c*M:0);p===-1&&!S?s.moveTo(M,N):s.lineTo(M,N)}s.closePath(),s.clip(),s.drawImage(r,-In/2,Oe,In,on),s.restore()}}function s1(){return Array.from({length:82},(e,i)=>({phase:i/82,drift:Math.sin(i*42.31),radius:.32+i*19%13/21,color:"#d9a34b",seed:i*47%83/83}))}function o1(s,e,i,r,l,c,h=!1){if(r>=1)return;const d=on-pr(r,!0);h&&(s.save(),s.beginPath(),s.moveTo(0,Oe),s.lineTo(0,Oe+d),s.strokeStyle=Cl(l,r,.5),s.globalAlpha=.38,s.lineWidth=2,s.stroke(),s.strokeStyle="#fff3ff",s.globalAlpha=.55,s.lineWidth=.65,s.stroke(),s.restore());for(let m=0;m<e.length;m+=c?2:1){const _=e[m];_.phase+=i*(1.9+.3*_.drift),(_.phase>=1||!i)&&(_.phase%=1,_.color=Cl(l,r,_.seed));const p=_.phase*_.phase,S=_.drift*(.65+p*2);if(s.fillStyle=_.color,s.fillRect(S,Oe+d*p,_.radius*1.6,_.radius*(1.4+p*1.4)),m%5===0&&r>0){const x=_.phase*Math.min(9,pr(r,!0)/ns);s.fillRect(Math.sign(_.drift)*x,Oe+d+x*ns,_.radius,_.radius)}}const g=Oe-pr(1-Al(r),!1);for(let m=1;m<e.length;m+=7){const _=e[m],p=g+(Oe-g)*_.phase;s.fillStyle=_.drift>0?"#fff5cf70":"#68451545",s.fillRect(_.drift*Di(Oe-p)*.78,p,.7,.9)}}function l1(s){const e=$t.useRef(null),i=$t.useRef(s);i.current=s;const r=$t.useRef(()=>{});return $t.useEffect(()=>{const l=e.current,c=l.getContext("2d");let h=null;try{h=localStorage.getItem(s.storageKey)}catch{}let d=vy(h),g=cc(2),m=cc(2),_,p,S=d,x=s.flip,T=-1e4,A=s.progress(),M,y,N=0,U=0,C=0,F=0,L=1;const P=s1();function V(X){U=0;const K=i.current;if(document.hidden)return;const ot=Al(K.progress()),pt=N?Math.min(.05,(X-N)/1e3):0;if(N=X,x!==K.flip&&(T=X,x=K.flip,A=1-ot),d=_y(d,K.cycle,K.flip,ot,mm(K.sand,K.duration)),d!==S||!_){_=Qv(d,!1,ot),p=Qv(d,!0,ot),S=d;try{localStorage.setItem(K.storageKey,JSON.stringify(d))}catch{}}(M!==K.dark||y!==K.style)&&(g=cc(2),m=cc(2),$E(g.ctx,K.dark,K.style),t1(m.ctx,K.dark,K.style),M=K.dark,y=K.style);const ct=l.clientWidth,j=l.clientHeight;if(ct===0||j===0)return;const st=py(K.quality==="balanced"?"auto":K.quality,devicePixelRatio,1.5,ct,j);(C!==ct||F!==j||L!==st)&&(C=ct,F=j,L=st,l.width=Math.ceil(C*L),l.height=Math.ceil(F*L)),c.setTransform(L,0,0,L,0,0),c.clearRect(0,0,C,F);const Q=Math.min(C/In,F/ts)*.94;c.translate(C/2,(F-ts*Q)/2),c.scale(Q,Q);const _t=K.reduced?1:Math.min(1,(X-T)/700),xt=_t*_t*(3-2*_t);e1(c,K.dark,1,K.style),c.translate(0,Oe),c.rotate(_t<1?Math.PI*xt:0),c.translate(0,-Oe),c.drawImage(g.canvas,-In/2,0,In,ts);const Vt=_t<.5?A:ot;c.save(),_t>=.5&&_t<1&&(c.translate(0,Oe),c.rotate(Math.PI),c.translate(0,-Oe)),r1(c,Vt,_,p,d,_t<1?Math.sin(xt*Math.PI)*.17:0),K.running&&!K.reduced&&_t===1&&o1(c,P,pt,ot,d,K.quality==="low"),c.restore(),c.drawImage(m.canvas,-In/2,0,In,ts),(K.running||_t<1)&&(U=requestAnimationFrame(V))}function D(){cancelAnimationFrame(U),N=0,U=requestAnimationFrame(V)}r.current=D;const w=new ResizeObserver(D);return w.observe(l),document.addEventListener("visibilitychange",D),D(),()=>{cancelAnimationFrame(U),w.disconnect(),document.removeEventListener("visibilitychange",D)}},[s.storageKey]),$t.useEffect(()=>r.current(),[s.sand,s.running,s.flip,s.cycle,s.dark,s.style,s.quality,s.reduced]),B.jsx("canvas",{ref:e,style:{width:"100%",height:"100%",display:"block"},"aria-hidden":"true"})}const _m="180",u1=0,Jv=1,c1=2,Sy=1,f1=2,Da=3,_r=0,ei=1,Vi=2,mr=0,oo=1,$v=2,tS=3,eS=4,h1=5,Qr=100,d1=101,p1=102,m1=103,g1=104,_1=200,v1=201,S1=202,y1=203,xp=204,Mp=205,x1=206,M1=207,E1=208,T1=209,b1=210,A1=211,R1=212,C1=213,w1=214,Ep=0,Tp=1,bp=2,co=3,Ap=4,Rp=5,Cp=6,wp=7,yy=0,D1=1,U1=2,gr=0,N1=1,L1=2,O1=3,xy=4,P1=5,z1=6,I1=7,My=300,fo=301,ho=302,qc=303,Dp=304,Qc=306,jc=1e3,es=1001,Up=1002,pi=1003,B1=1004,fc=1005,Xi=1006,Pd=1007,dr=1008,oa=1009,Ey=1010,Ty=1011,wl=1012,vm=1013,is=1014,aa=1015,Ol=1016,Sm=1017,ym=1018,Dl=1020,by=35902,Ay=35899,Ry=1021,Cy=1022,$n=1023,Ul=1026,Nl=1027,wy=1028,xm=1029,Dy=1030,Mm=1031,Em=1033,zc=33776,Ic=33777,Bc=33778,Fc=33779,Np=35840,Lp=35841,Op=35842,Pp=35843,zp=36196,Ip=37492,Bp=37496,Fp=37808,Hp=37809,Gp=37810,Vp=37811,kp=37812,Xp=37813,qp=37814,jp=37815,Yp=37816,Wp=37817,Zp=37818,Kp=37819,Qp=37820,Jp=37821,$p=36492,tm=36494,em=36495,nm=36283,im=36284,am=36285,rm=36286,F1=3200,H1=3201,Uy=0,G1=1,hr="",di="srgb",po="srgb-linear",Yc="linear",Ye="srgb",qs=7680,nS=519,V1=512,k1=513,X1=514,Ny=515,q1=516,j1=517,Y1=518,W1=519,iS=35044,hc=35048,aS="300 es",ra=2e3,Wc=2001;class _o{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zd=Math.PI/180,sm=180/Math.PI;function Pl(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[i&63|128]+Pn[i>>8&255]+"-"+Pn[i>>16&255]+Pn[i>>24&255]+Pn[r&255]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]).toLowerCase()}function ye(s,e,i){return Math.max(e,Math.min(i,s))}function Z1(s,e){return(s%e+e)%e}function Id(s,e,i){return(1-i)*s+i*e}function hl(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Kn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class ce{constructor(e=0,i=0){ce.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ye(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ye(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*r-h*l+e.x,this.y=c*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zl{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,h,d){let g=r[l+0],m=r[l+1],_=r[l+2],p=r[l+3];const S=c[h+0],x=c[h+1],T=c[h+2],A=c[h+3];if(d===0){e[i+0]=g,e[i+1]=m,e[i+2]=_,e[i+3]=p;return}if(d===1){e[i+0]=S,e[i+1]=x,e[i+2]=T,e[i+3]=A;return}if(p!==A||g!==S||m!==x||_!==T){let M=1-d;const y=g*S+m*x+_*T+p*A,N=y>=0?1:-1,U=1-y*y;if(U>Number.EPSILON){const F=Math.sqrt(U),L=Math.atan2(F,y*N);M=Math.sin(M*L)/F,d=Math.sin(d*L)/F}const C=d*N;if(g=g*M+S*C,m=m*M+x*C,_=_*M+T*C,p=p*M+A*C,M===1-d){const F=1/Math.sqrt(g*g+m*m+_*_+p*p);g*=F,m*=F,_*=F,p*=F}}e[i]=g,e[i+1]=m,e[i+2]=_,e[i+3]=p}static multiplyQuaternionsFlat(e,i,r,l,c,h){const d=r[l],g=r[l+1],m=r[l+2],_=r[l+3],p=c[h],S=c[h+1],x=c[h+2],T=c[h+3];return e[i]=d*T+_*p+g*x-m*S,e[i+1]=g*T+_*S+m*p-d*x,e[i+2]=m*T+_*x+d*S-g*p,e[i+3]=_*T-d*p-g*S-m*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,g=Math.sin,m=d(r/2),_=d(l/2),p=d(c/2),S=g(r/2),x=g(l/2),T=g(c/2);switch(h){case"XYZ":this._x=S*_*p+m*x*T,this._y=m*x*p-S*_*T,this._z=m*_*T+S*x*p,this._w=m*_*p-S*x*T;break;case"YXZ":this._x=S*_*p+m*x*T,this._y=m*x*p-S*_*T,this._z=m*_*T-S*x*p,this._w=m*_*p+S*x*T;break;case"ZXY":this._x=S*_*p-m*x*T,this._y=m*x*p+S*_*T,this._z=m*_*T+S*x*p,this._w=m*_*p-S*x*T;break;case"ZYX":this._x=S*_*p-m*x*T,this._y=m*x*p+S*_*T,this._z=m*_*T-S*x*p,this._w=m*_*p+S*x*T;break;case"YZX":this._x=S*_*p+m*x*T,this._y=m*x*p+S*_*T,this._z=m*_*T-S*x*p,this._w=m*_*p-S*x*T;break;case"XZY":this._x=S*_*p-m*x*T,this._y=m*x*p-S*_*T,this._z=m*_*T+S*x*p,this._w=m*_*p+S*x*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],g=i[9],m=i[2],_=i[6],p=i[10],S=r+d+p;if(S>0){const x=.5/Math.sqrt(S+1);this._w=.25/x,this._x=(_-g)*x,this._y=(c-m)*x,this._z=(h-l)*x}else if(r>d&&r>p){const x=2*Math.sqrt(1+r-d-p);this._w=(_-g)/x,this._x=.25*x,this._y=(l+h)/x,this._z=(c+m)/x}else if(d>p){const x=2*Math.sqrt(1+d-r-p);this._w=(c-m)/x,this._x=(l+h)/x,this._y=.25*x,this._z=(g+_)/x}else{const x=2*Math.sqrt(1+p-r-d);this._w=(h-l)/x,this._x=(c+m)/x,this._y=(g+_)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ye(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,h=e._w,d=i._x,g=i._y,m=i._z,_=i._w;return this._x=r*_+h*d+l*m-c*g,this._y=l*_+h*g+c*d-r*m,this._z=c*_+h*m+r*g-l*d,this._w=h*_-r*d-l*g-c*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const g=1-d*d;if(g<=Number.EPSILON){const x=1-i;return this._w=x*h+i*this._w,this._x=x*r+i*this._x,this._y=x*l+i*this._y,this._z=x*c+i*this._z,this.normalize(),this}const m=Math.sqrt(g),_=Math.atan2(m,d),p=Math.sin((1-i)*_)/m,S=Math.sin(i*_)/m;return this._w=h*p+this._w*S,this._x=r*p+this._x*S,this._y=l*p+this._y*S,this._z=c*p+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class rt{constructor(e=0,i=0,r=0){rt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(rS.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(rS.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,h=e.y,d=e.z,g=e.w,m=2*(h*l-d*r),_=2*(d*i-c*l),p=2*(c*r-h*i);return this.x=i+g*m+h*p-d*_,this.y=r+g*_+d*m-c*p,this.z=l+g*p+c*_-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ye(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,h=i.x,d=i.y,g=i.z;return this.x=l*g-c*d,this.y=c*h-r*g,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Bd.copy(this).projectOnVector(e),this.sub(Bd)}reflect(e){return this.sub(Bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ye(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bd=new rt,rS=new zl;class ge{constructor(e,i,r,l,c,h,d,g,m){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,g,m)}set(e,i,r,l,c,h,d,g,m){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=g,_[6]=r,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],g=r[6],m=r[1],_=r[4],p=r[7],S=r[2],x=r[5],T=r[8],A=l[0],M=l[3],y=l[6],N=l[1],U=l[4],C=l[7],F=l[2],L=l[5],P=l[8];return c[0]=h*A+d*N+g*F,c[3]=h*M+d*U+g*L,c[6]=h*y+d*C+g*P,c[1]=m*A+_*N+p*F,c[4]=m*M+_*U+p*L,c[7]=m*y+_*C+p*P,c[2]=S*A+x*N+T*F,c[5]=S*M+x*U+T*L,c[8]=S*y+x*C+T*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],m=e[7],_=e[8];return i*h*_-i*d*m-r*c*_+r*d*g+l*c*m-l*h*g}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],m=e[7],_=e[8],p=_*h-d*m,S=d*g-_*c,x=m*c-h*g,T=i*p+r*S+l*x;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=p*A,e[1]=(l*m-_*r)*A,e[2]=(d*r-l*h)*A,e[3]=S*A,e[4]=(_*i-l*g)*A,e[5]=(l*c-d*i)*A,e[6]=x*A,e[7]=(r*g-m*i)*A,e[8]=(h*i-r*c)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,h,d){const g=Math.cos(c),m=Math.sin(c);return this.set(r*g,r*m,-r*(g*h+m*d)+h+e,-l*m,l*g,-l*(-m*h+g*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Fd.makeScale(e,i)),this}rotate(e){return this.premultiply(Fd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Fd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fd=new ge;function Ly(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Zc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function K1(){const s=Zc("canvas");return s.style.display="block",s}const sS={};function Ll(s){s in sS||(sS[s]=!0,console.warn(s))}function Q1(s,e,i){return new Promise(function(r,l){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const oS=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lS=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J1(){const s={enabled:!0,workingColorSpace:po,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Ye&&(l.r=Ua(l.r),l.g=Ua(l.g),l.b=Ua(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(l.r=lo(l.r),l.g=lo(l.g),l.b=lo(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===hr?Yc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Ll("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Ll("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[po]:{primaries:e,whitePoint:r,transfer:Yc,toXYZ:oS,fromXYZ:lS,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:e,whitePoint:r,transfer:Ye,toXYZ:oS,fromXYZ:lS,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),s}const Le=J1();function Ua(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let js;class $1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{js===void 0&&(js=Zc("canvas")),js.width=e.width,js.height=e.height;const l=js.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=js}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Zc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Ua(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ua(i[r]/255)*255):i[r]=Ua(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tT=0;class Tm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tT++}),this.uuid=Pl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Hd(l[h].image)):c.push(Hd(l[h]))}else c=Hd(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Hd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eT=0;const Gd=new rt;class Xn extends _o{constructor(e=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,r=es,l=es,c=Xi,h=dr,d=$n,g=oa,m=Xn.DEFAULT_ANISOTROPY,_=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eT++}),this.uuid=Pl(),this.name="",this.source=new Tm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=g,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gd).x}get height(){return this.source.getSize(Gd).y}get depth(){return this.source.getSize(Gd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==My)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jc:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Up:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jc:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Up:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=My;Xn.DEFAULT_ANISOTROPY=1;class ln{constructor(e=0,i=0,r=0,l=1){ln.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const g=e.elements,m=g[0],_=g[4],p=g[8],S=g[1],x=g[5],T=g[9],A=g[2],M=g[6],y=g[10];if(Math.abs(_-S)<.01&&Math.abs(p-A)<.01&&Math.abs(T-M)<.01){if(Math.abs(_+S)<.1&&Math.abs(p+A)<.1&&Math.abs(T+M)<.1&&Math.abs(m+x+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(m+1)/2,C=(x+1)/2,F=(y+1)/2,L=(_+S)/4,P=(p+A)/4,V=(T+M)/4;return U>C&&U>F?U<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(U),l=L/r,c=P/r):C>F?C<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(C),r=L/l,c=V/l):F<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(F),r=P/c,l=V/c),this.set(r,l,c,i),this}let N=Math.sqrt((M-T)*(M-T)+(p-A)*(p-A)+(S-_)*(S-_));return Math.abs(N)<.001&&(N=1),this.x=(M-T)/N,this.y=(p-A)/N,this.z=(S-_)/N,this.w=Math.acos((m+x+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this.w=ye(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this.w=ye(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ye(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nT extends _o{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new ln(0,0,e,i),this.scissorTest=!1,this.viewport=new ln(0,0,e,i);const l={width:e,height:i,depth:r.depth},c=new Xn(l);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Tm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class as extends nT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Oy extends Xn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class iT extends Xn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il{constructor(e=new rt(1/0,1/0,1/0),i=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Fi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Fi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Fi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Fi):Fi.fromBufferAttribute(c,h),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),dc.copy(r.boundingBox)),dc.applyMatrix4(e.matrixWorld),this.union(dc)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dl),pc.subVectors(this.max,dl),Ys.subVectors(e.a,dl),Ws.subVectors(e.b,dl),Zs.subVectors(e.c,dl),sr.subVectors(Ws,Ys),or.subVectors(Zs,Ws),kr.subVectors(Ys,Zs);let i=[0,-sr.z,sr.y,0,-or.z,or.y,0,-kr.z,kr.y,sr.z,0,-sr.x,or.z,0,-or.x,kr.z,0,-kr.x,-sr.y,sr.x,0,-or.y,or.x,0,-kr.y,kr.x,0];return!Vd(i,Ys,Ws,Zs,pc)||(i=[1,0,0,0,1,0,0,0,1],!Vd(i,Ys,Ws,Zs,pc))?!1:(mc.crossVectors(sr,or),i=[mc.x,mc.y,mc.z],Vd(i,Ys,Ws,Zs,pc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ba),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ba=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Fi=new rt,dc=new Il,Ys=new rt,Ws=new rt,Zs=new rt,sr=new rt,or=new rt,kr=new rt,dl=new rt,pc=new rt,mc=new rt,Xr=new rt;function Vd(s,e,i,r,l){for(let c=0,h=s.length-3;c<=h;c+=3){Xr.fromArray(s,c);const d=l.x*Math.abs(Xr.x)+l.y*Math.abs(Xr.y)+l.z*Math.abs(Xr.z),g=e.dot(Xr),m=i.dot(Xr),_=r.dot(Xr);if(Math.max(-Math.max(g,m,_),Math.min(g,m,_))>d)return!1}return!0}const aT=new Il,pl=new rt,kd=new rt;class Jc{constructor(e=new rt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):aT.setFromPoints(e).getCenter(r);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pl.subVectors(e,this.center);const i=pl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(pl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pl.copy(e.center).add(kd)),this.expandByPoint(pl.copy(e.center).sub(kd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Aa=new rt,Xd=new rt,gc=new rt,lr=new rt,qd=new rt,_c=new rt,jd=new rt;class Py{constructor(e=new rt,i=new rt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Aa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Aa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Aa.copy(this.origin).addScaledVector(this.direction,i),Aa.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Xd.copy(e).add(i).multiplyScalar(.5),gc.copy(i).sub(e).normalize(),lr.copy(this.origin).sub(Xd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(gc),d=lr.dot(this.direction),g=-lr.dot(gc),m=lr.lengthSq(),_=Math.abs(1-h*h);let p,S,x,T;if(_>0)if(p=h*g-d,S=h*d-g,T=c*_,p>=0)if(S>=-T)if(S<=T){const A=1/_;p*=A,S*=A,x=p*(p+h*S+2*d)+S*(h*p+S+2*g)+m}else S=c,p=Math.max(0,-(h*S+d)),x=-p*p+S*(S+2*g)+m;else S=-c,p=Math.max(0,-(h*S+d)),x=-p*p+S*(S+2*g)+m;else S<=-T?(p=Math.max(0,-(-h*c+d)),S=p>0?-c:Math.min(Math.max(-c,-g),c),x=-p*p+S*(S+2*g)+m):S<=T?(p=0,S=Math.min(Math.max(-c,-g),c),x=S*(S+2*g)+m):(p=Math.max(0,-(h*c+d)),S=p>0?c:Math.min(Math.max(-c,-g),c),x=-p*p+S*(S+2*g)+m);else S=h>0?-c:c,p=Math.max(0,-(h*S+d)),x=-p*p+S*(S+2*g)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Xd).addScaledVector(gc,S),x}intersectSphere(e,i){Aa.subVectors(e.center,this.origin);const r=Aa.dot(this.direction),l=Aa.dot(Aa)-r*r,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,g=r+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,h,d,g;const m=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,S=this.origin;return m>=0?(r=(e.min.x-S.x)*m,l=(e.max.x-S.x)*m):(r=(e.max.x-S.x)*m,l=(e.min.x-S.x)*m),_>=0?(c=(e.min.y-S.y)*_,h=(e.max.y-S.y)*_):(c=(e.max.y-S.y)*_,h=(e.min.y-S.y)*_),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),p>=0?(d=(e.min.z-S.z)*p,g=(e.max.z-S.z)*p):(d=(e.max.z-S.z)*p,g=(e.min.z-S.z)*p),r>g||d>l)||((d>r||r!==r)&&(r=d),(g<l||l!==l)&&(l=g),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Aa)!==null}intersectTriangle(e,i,r,l,c){qd.subVectors(i,e),_c.subVectors(r,e),jd.crossVectors(qd,_c);let h=this.direction.dot(jd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;lr.subVectors(this.origin,e);const g=d*this.direction.dot(_c.crossVectors(lr,_c));if(g<0)return null;const m=d*this.direction.dot(qd.cross(lr));if(m<0||g+m>h)return null;const _=-d*lr.dot(jd);return _<0?null:this.at(_/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(e,i,r,l,c,h,d,g,m,_,p,S,x,T,A,M){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,g,m,_,p,S,x,T,A,M)}set(e,i,r,l,c,h,d,g,m,_,p,S,x,T,A,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=r,y[12]=l,y[1]=c,y[5]=h,y[9]=d,y[13]=g,y[2]=m,y[6]=_,y[10]=p,y[14]=S,y[3]=x,y[7]=T,y[11]=A,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/Ks.setFromMatrixColumn(e,0).length(),c=1/Ks.setFromMatrixColumn(e,1).length(),h=1/Ks.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,h=Math.cos(r),d=Math.sin(r),g=Math.cos(l),m=Math.sin(l),_=Math.cos(c),p=Math.sin(c);if(e.order==="XYZ"){const S=h*_,x=h*p,T=d*_,A=d*p;i[0]=g*_,i[4]=-g*p,i[8]=m,i[1]=x+T*m,i[5]=S-A*m,i[9]=-d*g,i[2]=A-S*m,i[6]=T+x*m,i[10]=h*g}else if(e.order==="YXZ"){const S=g*_,x=g*p,T=m*_,A=m*p;i[0]=S+A*d,i[4]=T*d-x,i[8]=h*m,i[1]=h*p,i[5]=h*_,i[9]=-d,i[2]=x*d-T,i[6]=A+S*d,i[10]=h*g}else if(e.order==="ZXY"){const S=g*_,x=g*p,T=m*_,A=m*p;i[0]=S-A*d,i[4]=-h*p,i[8]=T+x*d,i[1]=x+T*d,i[5]=h*_,i[9]=A-S*d,i[2]=-h*m,i[6]=d,i[10]=h*g}else if(e.order==="ZYX"){const S=h*_,x=h*p,T=d*_,A=d*p;i[0]=g*_,i[4]=T*m-x,i[8]=S*m+A,i[1]=g*p,i[5]=A*m+S,i[9]=x*m-T,i[2]=-m,i[6]=d*g,i[10]=h*g}else if(e.order==="YZX"){const S=h*g,x=h*m,T=d*g,A=d*m;i[0]=g*_,i[4]=A-S*p,i[8]=T*p+x,i[1]=p,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=x*p+T,i[10]=S-A*p}else if(e.order==="XZY"){const S=h*g,x=h*m,T=d*g,A=d*m;i[0]=g*_,i[4]=-p,i[8]=m*_,i[1]=S*p+A,i[5]=h*_,i[9]=x*p-T,i[2]=T*p-x,i[6]=d*_,i[10]=A*p+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rT,e,sT)}lookAt(e,i,r){const l=this.elements;return fi.subVectors(e,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),ur.crossVectors(r,fi),ur.lengthSq()===0&&(Math.abs(r.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),ur.crossVectors(r,fi)),ur.normalize(),vc.crossVectors(fi,ur),l[0]=ur.x,l[4]=vc.x,l[8]=fi.x,l[1]=ur.y,l[5]=vc.y,l[9]=fi.y,l[2]=ur.z,l[6]=vc.z,l[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],g=r[8],m=r[12],_=r[1],p=r[5],S=r[9],x=r[13],T=r[2],A=r[6],M=r[10],y=r[14],N=r[3],U=r[7],C=r[11],F=r[15],L=l[0],P=l[4],V=l[8],D=l[12],w=l[1],X=l[5],K=l[9],ot=l[13],pt=l[2],ct=l[6],j=l[10],st=l[14],Q=l[3],_t=l[7],xt=l[11],Vt=l[15];return c[0]=h*L+d*w+g*pt+m*Q,c[4]=h*P+d*X+g*ct+m*_t,c[8]=h*V+d*K+g*j+m*xt,c[12]=h*D+d*ot+g*st+m*Vt,c[1]=_*L+p*w+S*pt+x*Q,c[5]=_*P+p*X+S*ct+x*_t,c[9]=_*V+p*K+S*j+x*xt,c[13]=_*D+p*ot+S*st+x*Vt,c[2]=T*L+A*w+M*pt+y*Q,c[6]=T*P+A*X+M*ct+y*_t,c[10]=T*V+A*K+M*j+y*xt,c[14]=T*D+A*ot+M*st+y*Vt,c[3]=N*L+U*w+C*pt+F*Q,c[7]=N*P+U*X+C*ct+F*_t,c[11]=N*V+U*K+C*j+F*xt,c[15]=N*D+U*ot+C*st+F*Vt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],h=e[1],d=e[5],g=e[9],m=e[13],_=e[2],p=e[6],S=e[10],x=e[14],T=e[3],A=e[7],M=e[11],y=e[15];return T*(+c*g*p-l*m*p-c*d*S+r*m*S+l*d*x-r*g*x)+A*(+i*g*x-i*m*S+c*h*S-l*h*x+l*m*_-c*g*_)+M*(+i*m*p-i*d*x-c*h*p+r*h*x+c*d*_-r*m*_)+y*(-l*d*_-i*g*p+i*d*S+l*h*p-r*h*S+r*g*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],m=e[7],_=e[8],p=e[9],S=e[10],x=e[11],T=e[12],A=e[13],M=e[14],y=e[15],N=p*M*m-A*S*m+A*g*x-d*M*x-p*g*y+d*S*y,U=T*S*m-_*M*m-T*g*x+h*M*x+_*g*y-h*S*y,C=_*A*m-T*p*m+T*d*x-h*A*x-_*d*y+h*p*y,F=T*p*g-_*A*g-T*d*S+h*A*S+_*d*M-h*p*M,L=i*N+r*U+l*C+c*F;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/L;return e[0]=N*P,e[1]=(A*S*c-p*M*c-A*l*x+r*M*x+p*l*y-r*S*y)*P,e[2]=(d*M*c-A*g*c+A*l*m-r*M*m-d*l*y+r*g*y)*P,e[3]=(p*g*c-d*S*c-p*l*m+r*S*m+d*l*x-r*g*x)*P,e[4]=U*P,e[5]=(_*M*c-T*S*c+T*l*x-i*M*x-_*l*y+i*S*y)*P,e[6]=(T*g*c-h*M*c-T*l*m+i*M*m+h*l*y-i*g*y)*P,e[7]=(h*S*c-_*g*c+_*l*m-i*S*m-h*l*x+i*g*x)*P,e[8]=C*P,e[9]=(T*p*c-_*A*c-T*r*x+i*A*x+_*r*y-i*p*y)*P,e[10]=(h*A*c-T*d*c+T*r*m-i*A*m-h*r*y+i*d*y)*P,e[11]=(_*d*c-h*p*c-_*r*m+i*p*m+h*r*x-i*d*x)*P,e[12]=F*P,e[13]=(_*A*l-T*p*l+T*r*S-i*A*S-_*r*M+i*p*M)*P,e[14]=(T*d*l-h*A*l-T*r*g+i*A*g+h*r*M-i*d*M)*P,e[15]=(h*p*l-_*d*l+_*r*g-i*p*g-h*r*S+i*d*S)*P,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=e.x,d=e.y,g=e.z,m=c*h,_=c*d;return this.set(m*h+r,m*d-l*g,m*g+l*d,0,m*d+l*g,_*d+r,_*g-l*h,0,m*g-l*d,_*g+l*h,c*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,h){return this.set(1,r,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,g=i._w,m=c+c,_=h+h,p=d+d,S=c*m,x=c*_,T=c*p,A=h*_,M=h*p,y=d*p,N=g*m,U=g*_,C=g*p,F=r.x,L=r.y,P=r.z;return l[0]=(1-(A+y))*F,l[1]=(x+C)*F,l[2]=(T-U)*F,l[3]=0,l[4]=(x-C)*L,l[5]=(1-(S+y))*L,l[6]=(M+N)*L,l[7]=0,l[8]=(T+U)*P,l[9]=(M-N)*P,l[10]=(1-(S+A))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=Ks.set(l[0],l[1],l[2]).length();const h=Ks.set(l[4],l[5],l[6]).length(),d=Ks.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Hi.copy(this);const m=1/c,_=1/h,p=1/d;return Hi.elements[0]*=m,Hi.elements[1]*=m,Hi.elements[2]*=m,Hi.elements[4]*=_,Hi.elements[5]*=_,Hi.elements[6]*=_,Hi.elements[8]*=p,Hi.elements[9]*=p,Hi.elements[10]*=p,i.setFromRotationMatrix(Hi),r.x=c,r.y=h,r.z=d,this}makePerspective(e,i,r,l,c,h,d=ra,g=!1){const m=this.elements,_=2*c/(i-e),p=2*c/(r-l),S=(i+e)/(i-e),x=(r+l)/(r-l);let T,A;if(g)T=c/(h-c),A=h*c/(h-c);else if(d===ra)T=-(h+c)/(h-c),A=-2*h*c/(h-c);else if(d===Wc)T=-h/(h-c),A=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=S,m[12]=0,m[1]=0,m[5]=p,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=A,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,l,c,h,d=ra,g=!1){const m=this.elements,_=2/(i-e),p=2/(r-l),S=-(i+e)/(i-e),x=-(r+l)/(r-l);let T,A;if(g)T=1/(h-c),A=h/(h-c);else if(d===ra)T=-2/(h-c),A=-(h+c)/(h-c);else if(d===Wc)T=-1/(h-c),A=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=S,m[1]=0,m[5]=p,m[9]=0,m[13]=x,m[2]=0,m[6]=0,m[10]=T,m[14]=A,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Ks=new rt,Hi=new nn,rT=new rt(0,0,0),sT=new rt(1,1,1),ur=new rt,vc=new rt,fi=new rt,uS=new nn,cS=new zl;class la{constructor(e=0,i=0,r=0,l=la.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],g=l[1],m=l[5],_=l[9],p=l[2],S=l[6],x=l[10];switch(i){case"XYZ":this._y=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,x),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,c),this._z=0);break;case"ZXY":this._x=Math.asin(ye(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(g,c));break;case"ZYX":this._y=Math.asin(-ye(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(S,x),this._z=Math.atan2(g,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(ye(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-p,c)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return uS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uS,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return cS.setFromEuler(this),this.setFromQuaternion(cS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}la.DEFAULT_ORDER="XYZ";class zy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let oT=0;const fS=new rt,Qs=new zl,Ra=new nn,Sc=new rt,ml=new rt,lT=new rt,uT=new zl,hS=new rt(1,0,0),dS=new rt(0,1,0),pS=new rt(0,0,1),mS={type:"added"},cT={type:"removed"},Js={type:"childadded",child:null},Yd={type:"childremoved",child:null};class bn extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=Pl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new rt,i=new la,r=new zl,l=new rt(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new nn},normalMatrix:{value:new ge}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Qs.setFromAxisAngle(e,i),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,i){return Qs.setFromAxisAngle(e,i),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(hS,e)}rotateY(e){return this.rotateOnAxis(dS,e)}rotateZ(e){return this.rotateOnAxis(pS,e)}translateOnAxis(e,i){return fS.copy(e).applyQuaternion(this.quaternion),this.position.add(fS.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(hS,e)}translateY(e){return this.translateOnAxis(dS,e)}translateZ(e){return this.translateOnAxis(pS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Sc.copy(e):Sc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(ml,Sc,this.up):Ra.lookAt(Sc,ml,this.up),this.quaternion.setFromRotationMatrix(Ra),l&&(Ra.extractRotation(l.matrixWorld),Qs.setFromRotationMatrix(Ra),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mS),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(cT),Yd.child=e,this.dispatchEvent(Yd),Yd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ra.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ra),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mS),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,e,lT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,uT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let m=0,_=g.length;m<_;m++){const p=g[m];c(e.shapes,p)}else c(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,m=this.material.length;g<m;g++)d.push(c(e.materials,this.material[g]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];l.animations.push(c(e.animations,g))}}if(i){const d=h(e.geometries),g=h(e.materials),m=h(e.textures),_=h(e.images),p=h(e.shapes),S=h(e.skeletons),x=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),g.length>0&&(r.materials=g),m.length>0&&(r.textures=m),_.length>0&&(r.images=_),p.length>0&&(r.shapes=p),S.length>0&&(r.skeletons=S),x.length>0&&(r.animations=x),T.length>0&&(r.nodes=T)}return r.object=l,r;function h(d){const g=[];for(const m in d){const _=d[m];delete _.metadata,g.push(_)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}bn.DEFAULT_UP=new rt(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gi=new rt,Ca=new rt,Wd=new rt,wa=new rt,$s=new rt,to=new rt,gS=new rt,Zd=new rt,Kd=new rt,Qd=new rt,Jd=new ln,$d=new ln,tp=new ln;class ki{constructor(e=new rt,i=new rt,r=new rt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Gi.subVectors(e,i),l.cross(Gi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Gi.subVectors(l,i),Ca.subVectors(r,i),Wd.subVectors(e,i);const h=Gi.dot(Gi),d=Gi.dot(Ca),g=Gi.dot(Wd),m=Ca.dot(Ca),_=Ca.dot(Wd),p=h*m-d*d;if(p===0)return c.set(0,0,0),null;const S=1/p,x=(m*g-d*_)*S,T=(h*_-d*g)*S;return c.set(1-x-T,T,x)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(e,i,r,l,c,h,d,g){return this.getBarycoord(e,i,r,l,wa)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(c,wa.x),g.addScaledVector(h,wa.y),g.addScaledVector(d,wa.z),g)}static getInterpolatedAttribute(e,i,r,l,c,h){return Jd.setScalar(0),$d.setScalar(0),tp.setScalar(0),Jd.fromBufferAttribute(e,i),$d.fromBufferAttribute(e,r),tp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Jd,c.x),h.addScaledVector($d,c.y),h.addScaledVector(tp,c.z),h}static isFrontFacing(e,i,r,l){return Gi.subVectors(r,i),Ca.subVectors(e,i),Gi.cross(Ca).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Gi.cross(Ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ki.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ki.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return ki.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return ki.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ki.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let h,d;$s.subVectors(l,r),to.subVectors(c,r),Zd.subVectors(e,r);const g=$s.dot(Zd),m=to.dot(Zd);if(g<=0&&m<=0)return i.copy(r);Kd.subVectors(e,l);const _=$s.dot(Kd),p=to.dot(Kd);if(_>=0&&p<=_)return i.copy(l);const S=g*p-_*m;if(S<=0&&g>=0&&_<=0)return h=g/(g-_),i.copy(r).addScaledVector($s,h);Qd.subVectors(e,c);const x=$s.dot(Qd),T=to.dot(Qd);if(T>=0&&x<=T)return i.copy(c);const A=x*m-g*T;if(A<=0&&m>=0&&T<=0)return d=m/(m-T),i.copy(r).addScaledVector(to,d);const M=_*T-x*p;if(M<=0&&p-_>=0&&x-T>=0)return gS.subVectors(c,l),d=(p-_)/(p-_+(x-T)),i.copy(l).addScaledVector(gS,d);const y=1/(M+A+S);return h=A*y,d=S*y,i.copy(r).addScaledVector($s,h).addScaledVector(to,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Iy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},yc={h:0,s:0,l:0};function ep(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class Me{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=r,Le.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=Le.workingColorSpace){if(e=Z1(e,1),i=ye(i,0,1),r=ye(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=ep(h,c,e+1/3),this.g=ep(h,c,e),this.b=ep(h,c,e-1/3)}return Le.colorSpaceToWorking(this,l),this}setStyle(e,i=di){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=di){const r=Iy[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=di){return Le.workingToColorSpace(zn.copy(this),e),Math.round(ye(zn.r*255,0,255))*65536+Math.round(ye(zn.g*255,0,255))*256+Math.round(ye(zn.b*255,0,255))}getHexString(e=di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.workingToColorSpace(zn.copy(this),i);const r=zn.r,l=zn.g,c=zn.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let g,m;const _=(d+h)/2;if(d===h)g=0,m=0;else{const p=h-d;switch(m=_<=.5?p/(h+d):p/(2-h-d),h){case r:g=(l-c)/p+(l<c?6:0);break;case l:g=(c-r)/p+2;break;case c:g=(r-l)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=_,e}getRGB(e,i=Le.workingColorSpace){return Le.workingToColorSpace(zn.copy(this),i),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=di){Le.workingToColorSpace(zn.copy(this),e);const i=zn.r,r=zn.g,l=zn.b;return e!==di?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+i,cr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(cr),e.getHSL(yc);const r=Id(cr.h,yc.h,i),l=Id(cr.s,yc.s,i),c=Id(cr.l,yc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new Me;Me.NAMES=Iy;let fT=0;class vo extends _o{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fT++}),this.uuid=Pl(),this.name="",this.type="Material",this.blending=oo,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xp,this.blendDst=Mp,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(r.blending=this.blending),this.side!==_r&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==xp&&(r.blendSrc=this.blendSrc),this.blendDst!==Mp&&(r.blendDst=this.blendDst),this.blendEquation!==Qr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nS&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const g=c[d];delete g.metadata,h.push(g)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class bm extends vo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.combine=yy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new rt,xc=new ce;let hT=0;class ti{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=iS,this.updateRanges=[],this.gpuType=aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)xc.fromBufferAttribute(this,i),xc.applyMatrix3(e),this.setXY(i,xc.x,xc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=hl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Kn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=hl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=hl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=hl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=hl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),r=Kn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),r=Kn(r,this.array),l=Kn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),r=Kn(r,this.array),l=Kn(l,this.array),c=Kn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==iS&&(e.usage=this.usage),e}}class By extends ti{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Fy extends ti{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class mi extends ti{constructor(e,i,r){super(new Float32Array(e),i,r)}}let dT=0;const Ri=new nn,np=new bn,eo=new rt,hi=new Il,gl=new Il,Tn=new rt;class Ni extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dT++}),this.uuid=Pl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ly(e)?Fy:By)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new ge().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,i,r){return Ri.makeTranslation(e,i,r),this.applyMatrix4(Ri),this}scale(e,i,r){return Ri.makeScale(e,i,r),this.applyMatrix4(Ri),this}lookAt(e){return np.lookAt(e),np.updateMatrix(),this.applyMatrix4(np.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new mi(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Il);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];hi.setFromBufferAttribute(c),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(e){const r=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];gl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(hi.min,gl.min),hi.expandByPoint(Tn),Tn.addVectors(hi.max,gl.max),hi.expandByPoint(Tn)):(hi.expandByPoint(gl.min),hi.expandByPoint(gl.max))}hi.getCenter(r);let l=0;for(let c=0,h=e.count;c<h;c++)Tn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(Tn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],g=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)Tn.fromBufferAttribute(d,m),g&&(eo.fromBufferAttribute(e,m),Tn.add(eo)),l=Math.max(l,r.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ti(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let V=0;V<r.count;V++)d[V]=new rt,g[V]=new rt;const m=new rt,_=new rt,p=new rt,S=new ce,x=new ce,T=new ce,A=new rt,M=new rt;function y(V,D,w){m.fromBufferAttribute(r,V),_.fromBufferAttribute(r,D),p.fromBufferAttribute(r,w),S.fromBufferAttribute(c,V),x.fromBufferAttribute(c,D),T.fromBufferAttribute(c,w),_.sub(m),p.sub(m),x.sub(S),T.sub(S);const X=1/(x.x*T.y-T.x*x.y);isFinite(X)&&(A.copy(_).multiplyScalar(T.y).addScaledVector(p,-x.y).multiplyScalar(X),M.copy(p).multiplyScalar(x.x).addScaledVector(_,-T.x).multiplyScalar(X),d[V].add(A),d[D].add(A),d[w].add(A),g[V].add(M),g[D].add(M),g[w].add(M))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let V=0,D=N.length;V<D;++V){const w=N[V],X=w.start,K=w.count;for(let ot=X,pt=X+K;ot<pt;ot+=3)y(e.getX(ot+0),e.getX(ot+1),e.getX(ot+2))}const U=new rt,C=new rt,F=new rt,L=new rt;function P(V){F.fromBufferAttribute(l,V),L.copy(F);const D=d[V];U.copy(D),U.sub(F.multiplyScalar(F.dot(D))).normalize(),C.crossVectors(L,D);const X=C.dot(g[V])<0?-1:1;h.setXYZW(V,U.x,U.y,U.z,X)}for(let V=0,D=N.length;V<D;++V){const w=N[V],X=w.start,K=w.count;for(let ot=X,pt=X+K;ot<pt;ot+=3)P(e.getX(ot+0)),P(e.getX(ot+1)),P(e.getX(ot+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ti(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,x=r.count;S<x;S++)r.setXYZ(S,0,0,0);const l=new rt,c=new rt,h=new rt,d=new rt,g=new rt,m=new rt,_=new rt,p=new rt;if(e)for(let S=0,x=e.count;S<x;S+=3){const T=e.getX(S+0),A=e.getX(S+1),M=e.getX(S+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),_.subVectors(h,c),p.subVectors(l,c),_.cross(p),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,A),m.fromBufferAttribute(r,M),d.add(_),g.add(_),m.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(A,g.x,g.y,g.z),r.setXYZ(M,m.x,m.y,m.z)}else for(let S=0,x=i.count;S<x;S+=3)l.fromBufferAttribute(i,S+0),c.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),_.subVectors(h,c),p.subVectors(l,c),_.cross(p),r.setXYZ(S+0,_.x,_.y,_.z),r.setXYZ(S+1,_.x,_.y,_.z),r.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,g){const m=d.array,_=d.itemSize,p=d.normalized,S=new m.constructor(g.length*_);let x=0,T=0;for(let A=0,M=g.length;A<M;A++){d.isInterleavedBufferAttribute?x=g[A]*d.data.stride+d.offset:x=g[A]*_;for(let y=0;y<_;y++)S[T++]=m[x++]}return new ti(S,_,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ni,r=this.index.array,l=this.attributes;for(const d in l){const g=l[d],m=e(g,r);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const g=[],m=c[d];for(let _=0,p=m.length;_<p;_++){const S=m[_],x=e(S,r);g.push(x)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const m=r[g];e.data.attributes[g]=m.toJSON(e.data)}const l={};let c=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],_=[];for(let p=0,S=m.length;p<S;p++){const x=m[p];_.push(x.toJSON(e.data))}_.length>0&&(l[g]=_,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const c=e.morphAttributes;for(const m in c){const _=[],p=c[m];for(let S=0,x=p.length;S<x;S++)_.push(p[S].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,_=h.length;m<_;m++){const p=h[m];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _S=new nn,qr=new Py,Mc=new Jc,vS=new rt,Ec=new rt,Tc=new rt,bc=new rt,ip=new rt,Ac=new rt,SS=new rt,Rc=new rt;class Jn extends bn{constructor(e=new Ni,i=new bm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){Ac.set(0,0,0);for(let g=0,m=c.length;g<m;g++){const _=d[g],p=c[g];_!==0&&(ip.fromBufferAttribute(p,e),h?Ac.addScaledVector(ip,_):Ac.addScaledVector(ip.sub(i),_))}i.add(Ac)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Mc.copy(r.boundingSphere),Mc.applyMatrix4(c),qr.copy(e.ray).recast(e.near),!(Mc.containsPoint(qr.origin)===!1&&(qr.intersectSphere(Mc,vS)===null||qr.origin.distanceToSquared(vS)>(e.far-e.near)**2))&&(_S.copy(c).invert(),qr.copy(e.ray).applyMatrix4(_S),!(r.boundingBox!==null&&qr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,qr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,h=this.material,d=c.index,g=c.attributes.position,m=c.attributes.uv,_=c.attributes.uv1,p=c.attributes.normal,S=c.groups,x=c.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const M=S[T],y=h[M.materialIndex],N=Math.max(M.start,x.start),U=Math.min(d.count,Math.min(M.start+M.count,x.start+x.count));for(let C=N,F=U;C<F;C+=3){const L=d.getX(C),P=d.getX(C+1),V=d.getX(C+2);l=Cc(this,y,e,r,m,_,p,L,P,V),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,x.start),A=Math.min(d.count,x.start+x.count);for(let M=T,y=A;M<y;M+=3){const N=d.getX(M),U=d.getX(M+1),C=d.getX(M+2);l=Cc(this,h,e,r,m,_,p,N,U,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const M=S[T],y=h[M.materialIndex],N=Math.max(M.start,x.start),U=Math.min(g.count,Math.min(M.start+M.count,x.start+x.count));for(let C=N,F=U;C<F;C+=3){const L=C,P=C+1,V=C+2;l=Cc(this,y,e,r,m,_,p,L,P,V),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,x.start),A=Math.min(g.count,x.start+x.count);for(let M=T,y=A;M<y;M+=3){const N=M,U=M+1,C=M+2;l=Cc(this,h,e,r,m,_,p,N,U,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function pT(s,e,i,r,l,c,h,d){let g;if(e.side===ei?g=r.intersectTriangle(h,c,l,!0,d):g=r.intersectTriangle(l,c,h,e.side===_r,d),g===null)return null;Rc.copy(d),Rc.applyMatrix4(s.matrixWorld);const m=i.ray.origin.distanceTo(Rc);return m<i.near||m>i.far?null:{distance:m,point:Rc.clone(),object:s}}function Cc(s,e,i,r,l,c,h,d,g,m){s.getVertexPosition(d,Ec),s.getVertexPosition(g,Tc),s.getVertexPosition(m,bc);const _=pT(s,e,i,r,Ec,Tc,bc,SS);if(_){const p=new rt;ki.getBarycoord(SS,Ec,Tc,bc,p),l&&(_.uv=ki.getInterpolatedAttribute(l,d,g,m,p,new ce)),c&&(_.uv1=ki.getInterpolatedAttribute(c,d,g,m,p,new ce)),h&&(_.normal=ki.getInterpolatedAttribute(h,d,g,m,p,new rt),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const S={a:d,b:g,c:m,normal:new rt,materialIndex:0};ki.getNormal(Ec,Tc,bc,S.normal),_.face=S,_.barycoord=p}return _}class Bl extends Ni{constructor(e=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const g=[],m=[],_=[],p=[];let S=0,x=0;T("z","y","x",-1,-1,r,i,e,h,c,0),T("z","y","x",1,-1,r,i,-e,h,c,1),T("x","z","y",1,1,e,r,i,l,h,2),T("x","z","y",1,-1,e,r,-i,l,h,3),T("x","y","z",1,-1,e,i,r,l,c,4),T("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(g),this.setAttribute("position",new mi(m,3)),this.setAttribute("normal",new mi(_,3)),this.setAttribute("uv",new mi(p,2));function T(A,M,y,N,U,C,F,L,P,V,D){const w=C/P,X=F/V,K=C/2,ot=F/2,pt=L/2,ct=P+1,j=V+1;let st=0,Q=0;const _t=new rt;for(let xt=0;xt<j;xt++){const Vt=xt*X-ot;for(let oe=0;oe<ct;oe++){const he=oe*w-K;_t[A]=he*N,_t[M]=Vt*U,_t[y]=pt,m.push(_t.x,_t.y,_t.z),_t[A]=0,_t[M]=0,_t[y]=L>0?1:-1,_.push(_t.x,_t.y,_t.z),p.push(oe/P),p.push(1-xt/V),st+=1}}for(let xt=0;xt<V;xt++)for(let Vt=0;Vt<P;Vt++){const oe=S+Vt+ct*xt,he=S+Vt+ct*(xt+1),H=S+(Vt+1)+ct*(xt+1),dt=S+(Vt+1)+ct*xt;g.push(oe,he,dt),g.push(he,H,dt),Q+=6}d.addGroup(x,Q,D),x+=Q,S+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function mo(s){const e={};for(const i in s){e[i]={};for(const r in s[i]){const l=s[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function kn(s){const e={};for(let i=0;i<s.length;i++){const r=mo(s[i]);for(const l in r)e[l]=r[l]}return e}function mT(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function Hy(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const gT={clone:mo,merge:kn};var _T=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vr extends vo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_T,this.fragmentShader=vT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=mT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Gy extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=ra,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fr=new rt,yS=new ce,xS=new ce;class wi extends Gy{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=sm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sm*2*Math.atan(Math.tan(zd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,i){return this.getViewBounds(e,yS,xS),i.subVectors(xS,yS)}setViewOffset(e,i,r,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(zd*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/g,i-=h.offsetY*r/m,l*=h.width/g,r*=h.height/m}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const no=-90,io=1;class ST extends bn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new wi(no,io,e,i);l.layers=this.layers,this.add(l);const c=new wi(no,io,e,i);c.layers=this.layers,this.add(c);const h=new wi(no,io,e,i);h.layers=this.layers,this.add(h);const d=new wi(no,io,e,i);d.layers=this.layers,this.add(d);const g=new wi(no,io,e,i);g.layers=this.layers,this.add(g);const m=new wi(no,io,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,g]=i;for(const m of i)this.remove(m);if(e===ra)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Wc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,g,m,_]=this.children,p=e.getRenderTarget(),S=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,g),e.setRenderTarget(r,4,l),e.render(i,m),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,l),e.render(i,_),e.setRenderTarget(p,S,x),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Vy extends Xn{constructor(e=[],i=fo,r,l,c,h,d,g,m,_){super(e,i,r,l,c,h,d,g,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yT extends as{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new Vy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Bl(5,5,5),c=new vr({name:"CubemapFromEquirect",uniforms:mo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ei,blending:mr});c.uniforms.tEquirect.value=i;const h=new Jn(l,c),d=i.minFilter;return i.minFilter===dr&&(i.minFilter=Xi),new ST(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(c)}}class ro extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xT={type:"move"};class ap{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ro,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ro,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ro,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,h=null;const d=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const A of e.hand.values()){const M=i.getJointPose(A,r),y=this._getHandJoint(m,A);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const _=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],S=_.position.distanceTo(p.position),x=.02,T=.005;m.inputState.pinching&&S>x+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&S<=x-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(g.matrix.fromArray(c.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,c.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(c.linearVelocity)):g.hasLinearVelocity=!1,c.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(c.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(xT)))}return d!==null&&(d.visible=l!==null),g!==null&&(g.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new ro;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class MT extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new la,this.environmentIntensity=1,this.environmentRotation=new la,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Am extends Xn{constructor(e=null,i=1,r=1,l,c,h,d,g,m=pi,_=pi,p,S){super(null,h,d,g,m,_,l,c,p,S),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rp=new rt,ET=new rt,TT=new ge;class Zr{constructor(e=new rt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=rp.subVectors(r,i).cross(ET.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(rp),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||TT.getNormalMatrix(e),l=this.coplanarPoint(rp).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jr=new Jc,bT=new ce(.5,.5),wc=new rt;class Rm{constructor(e=new Zr,i=new Zr,r=new Zr,l=new Zr,c=new Zr,h=new Zr){this.planes=[e,i,r,l,c,h]}set(e,i,r,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=ra,r=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],g=c[2],m=c[3],_=c[4],p=c[5],S=c[6],x=c[7],T=c[8],A=c[9],M=c[10],y=c[11],N=c[12],U=c[13],C=c[14],F=c[15];if(l[0].setComponents(m-h,x-_,y-T,F-N).normalize(),l[1].setComponents(m+h,x+_,y+T,F+N).normalize(),l[2].setComponents(m+d,x+p,y+A,F+U).normalize(),l[3].setComponents(m-d,x-p,y-A,F-U).normalize(),r)l[4].setComponents(g,S,M,C).normalize(),l[5].setComponents(m-g,x-S,y-M,F-C).normalize();else if(l[4].setComponents(m-g,x-S,y-M,F-C).normalize(),i===ra)l[5].setComponents(m+g,x+S,y+M,F+C).normalize();else if(i===Wc)l[5].setComponents(g,S,M,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);const i=bT.distanceTo(e.center);return jr.radius=.7071067811865476+i,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(wc.x=l.normal.x>0?e.max.x:e.min.x,wc.y=l.normal.y>0?e.max.y:e.min.y,wc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ky extends vo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const MS=new nn,om=new Py,Dc=new Jc,Uc=new rt;class AT extends bn{constructor(e=new Ni,i=new ky){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Dc.copy(r.boundingSphere),Dc.applyMatrix4(l),Dc.radius+=c,e.ray.intersectsSphere(Dc)===!1)return;MS.copy(l).invert(),om.copy(e.ray).applyMatrix4(MS);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,m=r.index,p=r.attributes.position;if(m!==null){const S=Math.max(0,h.start),x=Math.min(m.count,h.start+h.count);for(let T=S,A=x;T<A;T++){const M=m.getX(T);Uc.fromBufferAttribute(p,M),ES(Uc,M,g,l,e,i,this)}}else{const S=Math.max(0,h.start),x=Math.min(p.count,h.start+h.count);for(let T=S,A=x;T<A;T++)Uc.fromBufferAttribute(p,T),ES(Uc,T,g,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function ES(s,e,i,r,l,c,h){const d=om.distanceSqToPoint(s);if(d<i){const g=new rt;om.closestPointToPoint(s,g),g.applyMatrix4(r);const m=l.ray.origin.distanceTo(g);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:g,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class Xy extends Xn{constructor(e,i,r=is,l,c,h,d=pi,g=pi,m,_=Ul,p=1){if(_!==Ul&&_!==Nl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:p};super(S,l,c,h,d,g,_,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class qy extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Cm extends Ni{constructor(e=1,i=32,r=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:l},i=Math.max(3,i);const c=[],h=[],d=[],g=[],m=new rt,_=new ce;h.push(0,0,0),d.push(0,0,1),g.push(.5,.5);for(let p=0,S=3;p<=i;p++,S+=3){const x=r+p/i*l;m.x=e*Math.cos(x),m.y=e*Math.sin(x),h.push(m.x,m.y,m.z),d.push(0,0,1),_.x=(h[S]/e+1)/2,_.y=(h[S+1]/e+1)/2,g.push(_.x,_.y)}for(let p=1;p<=i;p++)c.push(p,p+1,0);this.setIndex(c),this.setAttribute("position",new mi(h,3)),this.setAttribute("normal",new mi(d,3)),this.setAttribute("uv",new mi(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class RT{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const r=this.getUtoTmapping(e);return this.getPoint(r,i)}getPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPoint(r/e));return i}getSpacedPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPointAt(r/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let r,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=e;h++)r=this.getPoint(h/e),c+=r.distanceTo(l),i.push(c),l=r;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const r=this.getLengths();let l=0;const c=r.length;let h;i?h=i:h=e*r[c-1];let d=0,g=c-1,m;for(;d<=g;)if(l=Math.floor(d+(g-d)/2),m=r[l]-h,m<0)d=l+1;else if(m>0)g=l-1;else{g=l;break}if(l=g,r[l]===h)return l/(c-1);const _=r[l],S=r[l+1]-_,x=(h-_)/S;return(l+x)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),g=i||(h.isVector2?new ce:new rt);return g.copy(d).sub(h).normalize(),g}getTangentAt(e,i){const r=this.getUtoTmapping(e);return this.getTangent(r,i)}computeFrenetFrames(e,i=!1){const r=new rt,l=[],c=[],h=[],d=new rt,g=new nn;for(let x=0;x<=e;x++){const T=x/e;l[x]=this.getTangentAt(T,new rt)}c[0]=new rt,h[0]=new rt;let m=Number.MAX_VALUE;const _=Math.abs(l[0].x),p=Math.abs(l[0].y),S=Math.abs(l[0].z);_<=m&&(m=_,r.set(1,0,0)),p<=m&&(m=p,r.set(0,1,0)),S<=m&&r.set(0,0,1),d.crossVectors(l[0],r).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let x=1;x<=e;x++){if(c[x]=c[x-1].clone(),h[x]=h[x-1].clone(),d.crossVectors(l[x-1],l[x]),d.length()>Number.EPSILON){d.normalize();const T=Math.acos(ye(l[x-1].dot(l[x]),-1,1));c[x].applyMatrix4(g.makeRotationAxis(d,T))}h[x].crossVectors(l[x],c[x])}if(i===!0){let x=Math.acos(ye(c[0].dot(c[e]),-1,1));x/=e,l[0].dot(d.crossVectors(c[0],c[e]))>0&&(x=-x);for(let T=1;T<=e;T++)c[T].applyMatrix4(g.makeRotationAxis(l[T],x*T)),h[T].crossVectors(l[T],c[T])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function TS(s,e,i,r,l){const c=(r-e)*.5,h=(l-i)*.5,d=s*s,g=s*d;return(2*i-2*r+c+h)*g+(-3*i+3*r-2*c-h)*d+c*s+i}class CT extends RT{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new ce){const r=i,l=this.points,c=(l.length-1)*e,h=Math.floor(c),d=c-h,g=l[h===0?h:h-1],m=l[h],_=l[h>l.length-2?l.length-1:h+1],p=l[h>l.length-3?l.length-1:h+2];return r.set(TS(d,g.x,m.x,_.x,p.x),TS(d,g.y,m.y,_.y,p.y)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new ce().fromArray(l))}return this}}class $c extends Ni{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],i=12,r=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:r,phiLength:l},i=Math.floor(i),l=ye(l,0,Math.PI*2);const c=[],h=[],d=[],g=[],m=[],_=1/i,p=new rt,S=new ce,x=new rt,T=new rt,A=new rt;let M=0,y=0;for(let N=0;N<=e.length-1;N++)switch(N){case 0:M=e[N+1].x-e[N].x,y=e[N+1].y-e[N].y,x.x=y*1,x.y=-M,x.z=y*0,A.copy(x),x.normalize(),g.push(x.x,x.y,x.z);break;case e.length-1:g.push(A.x,A.y,A.z);break;default:M=e[N+1].x-e[N].x,y=e[N+1].y-e[N].y,x.x=y*1,x.y=-M,x.z=y*0,T.copy(x),x.x+=A.x,x.y+=A.y,x.z+=A.z,x.normalize(),g.push(x.x,x.y,x.z),A.copy(T)}for(let N=0;N<=i;N++){const U=r+N*_*l,C=Math.sin(U),F=Math.cos(U);for(let L=0;L<=e.length-1;L++){p.x=e[L].x*C,p.y=e[L].y,p.z=e[L].x*F,h.push(p.x,p.y,p.z),S.x=N/i,S.y=L/(e.length-1),d.push(S.x,S.y);const P=g[3*L+0]*C,V=g[3*L+1],D=g[3*L+0]*F;m.push(P,V,D)}}for(let N=0;N<i;N++)for(let U=0;U<e.length-1;U++){const C=U+N*e.length,F=C,L=C+e.length,P=C+e.length+1,V=C+1;c.push(F,L,V),c.push(P,V,L)}this.setIndex(c),this.setAttribute("position",new mi(h,3)),this.setAttribute("uv",new mi(d,2)),this.setAttribute("normal",new mi(m,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $c(e.points,e.segments,e.phiStart,e.phiLength)}}class Fl extends Ni{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(r),g=Math.floor(l),m=d+1,_=g+1,p=e/d,S=i/g,x=[],T=[],A=[],M=[];for(let y=0;y<_;y++){const N=y*S-h;for(let U=0;U<m;U++){const C=U*p-c;T.push(C,-N,0),A.push(0,0,1),M.push(U/d),M.push(1-y/g)}}for(let y=0;y<g;y++)for(let N=0;N<d;N++){const U=N+m*y,C=N+m*(y+1),F=N+1+m*(y+1),L=N+1+m*y;x.push(U,C,L),x.push(C,F,L)}this.setIndex(x),this.setAttribute("position",new mi(T,3)),this.setAttribute("normal",new mi(A,3)),this.setAttribute("uv",new mi(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Hc extends vo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uy,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wT extends Hc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class DT extends vo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=F1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class UT extends vo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class jy extends bn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class NT extends jy{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const sp=new nn,bS=new rt,AS=new rt;class LT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=oa,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rm,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;bS.setFromMatrixPosition(e.matrixWorld),i.position.copy(bS),AS.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(AS),i.updateMatrixWorld(),sp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sp,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Yy extends Gy{constructor(e=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,h=r+e,d=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=_*this.view.offsetY,g=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class OT extends LT{constructor(){super(new Yy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class RS extends jy{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new OT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class PT extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function CS(s,e,i,r){const l=zT(r);switch(i){case Ry:return s*e;case wy:return s*e/l.components*l.byteLength;case xm:return s*e/l.components*l.byteLength;case Dy:return s*e*2/l.components*l.byteLength;case Mm:return s*e*2/l.components*l.byteLength;case Cy:return s*e*3/l.components*l.byteLength;case $n:return s*e*4/l.components*l.byteLength;case Em:return s*e*4/l.components*l.byteLength;case zc:case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Bc:case Fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lp:case Pp:return Math.max(s,16)*Math.max(e,8)/4;case Np:case Op:return Math.max(s,8)*Math.max(e,8)/2;case zp:case Ip:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Bp:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fp:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hp:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Gp:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vp:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kp:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Xp:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case qp:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case jp:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Yp:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Wp:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Zp:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Kp:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Qp:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Jp:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case $p:case tm:case em:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nm:case im:return Math.ceil(s/4)*Math.ceil(e/4)*8;case am:case rm:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function zT(s){switch(s){case oa:case Ey:return{byteLength:1,components:1};case wl:case Ty:case Ol:return{byteLength:2,components:1};case Sm:case ym:return{byteLength:2,components:4};case is:case vm:case aa:return{byteLength:4,components:1};case by:case Ay:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_m}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_m);function Wy(){let s=null,e=!1,i=null,r=null;function l(c,h){i(c,h),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){s=c}}}function IT(s){const e=new WeakMap;function i(d,g){const m=d.array,_=d.usage,p=m.byteLength,S=s.createBuffer();s.bindBuffer(g,S),s.bufferData(g,m,_),d.onUploadCallback();let x;if(m instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)x=s.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?x=s.HALF_FLOAT:x=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)x=s.SHORT;else if(m instanceof Uint32Array)x=s.UNSIGNED_INT;else if(m instanceof Int32Array)x=s.INT;else if(m instanceof Int8Array)x=s.BYTE;else if(m instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:x,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:p}}function r(d,g,m){const _=g.array,p=g.updateRanges;if(s.bindBuffer(m,d),p.length===0)s.bufferSubData(m,0,_);else{p.sort((x,T)=>x.start-T.start);let S=0;for(let x=1;x<p.length;x++){const T=p[S],A=p[x];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++S,p[S]=A)}p.length=S+1;for(let x=0,T=p.length;x<T;x++){const A=p[x];s.bufferSubData(m,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(s.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,g));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,g),m.version=d.version}}return{get:l,remove:c,update:h}}var BT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,HT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,GT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,VT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,XT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,YT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,QT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,JT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$T=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ib=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ab=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ob=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ub=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,cb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,db=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pb="gl_FragColor = linearToOutputTexel( gl_FragColor );",mb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_b=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ab=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Db=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ub=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ob=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ib=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Yb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$b=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,tA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,iA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,oA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,dA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_A=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,SA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,yA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,MA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,EA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,TA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,RA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,UA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,NA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,LA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,OA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,PA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const IA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,XA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,YA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,KA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,QA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,JA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$A=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tR=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eR=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nR=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iR=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,aR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rR=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oR=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lR=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uR=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fR=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,hR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dR=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pR=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mR=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_e={alphahash_fragment:BT,alphahash_pars_fragment:FT,alphamap_fragment:HT,alphamap_pars_fragment:GT,alphatest_fragment:VT,alphatest_pars_fragment:kT,aomap_fragment:XT,aomap_pars_fragment:qT,batching_pars_vertex:jT,batching_vertex:YT,begin_vertex:WT,beginnormal_vertex:ZT,bsdfs:KT,iridescence_fragment:QT,bumpmap_pars_fragment:JT,clipping_planes_fragment:$T,clipping_planes_pars_fragment:tb,clipping_planes_pars_vertex:eb,clipping_planes_vertex:nb,color_fragment:ib,color_pars_fragment:ab,color_pars_vertex:rb,color_vertex:sb,common:ob,cube_uv_reflection_fragment:lb,defaultnormal_vertex:ub,displacementmap_pars_vertex:cb,displacementmap_vertex:fb,emissivemap_fragment:hb,emissivemap_pars_fragment:db,colorspace_fragment:pb,colorspace_pars_fragment:mb,envmap_fragment:gb,envmap_common_pars_fragment:_b,envmap_pars_fragment:vb,envmap_pars_vertex:Sb,envmap_physical_pars_fragment:Db,envmap_vertex:yb,fog_vertex:xb,fog_pars_vertex:Mb,fog_fragment:Eb,fog_pars_fragment:Tb,gradientmap_pars_fragment:bb,lightmap_pars_fragment:Ab,lights_lambert_fragment:Rb,lights_lambert_pars_fragment:Cb,lights_pars_begin:wb,lights_toon_fragment:Ub,lights_toon_pars_fragment:Nb,lights_phong_fragment:Lb,lights_phong_pars_fragment:Ob,lights_physical_fragment:Pb,lights_physical_pars_fragment:zb,lights_fragment_begin:Ib,lights_fragment_maps:Bb,lights_fragment_end:Fb,logdepthbuf_fragment:Hb,logdepthbuf_pars_fragment:Gb,logdepthbuf_pars_vertex:Vb,logdepthbuf_vertex:kb,map_fragment:Xb,map_pars_fragment:qb,map_particle_fragment:jb,map_particle_pars_fragment:Yb,metalnessmap_fragment:Wb,metalnessmap_pars_fragment:Zb,morphinstance_vertex:Kb,morphcolor_vertex:Qb,morphnormal_vertex:Jb,morphtarget_pars_vertex:$b,morphtarget_vertex:tA,normal_fragment_begin:eA,normal_fragment_maps:nA,normal_pars_fragment:iA,normal_pars_vertex:aA,normal_vertex:rA,normalmap_pars_fragment:sA,clearcoat_normal_fragment_begin:oA,clearcoat_normal_fragment_maps:lA,clearcoat_pars_fragment:uA,iridescence_pars_fragment:cA,opaque_fragment:fA,packing:hA,premultiplied_alpha_fragment:dA,project_vertex:pA,dithering_fragment:mA,dithering_pars_fragment:gA,roughnessmap_fragment:_A,roughnessmap_pars_fragment:vA,shadowmap_pars_fragment:SA,shadowmap_pars_vertex:yA,shadowmap_vertex:xA,shadowmask_pars_fragment:MA,skinbase_vertex:EA,skinning_pars_vertex:TA,skinning_vertex:bA,skinnormal_vertex:AA,specularmap_fragment:RA,specularmap_pars_fragment:CA,tonemapping_fragment:wA,tonemapping_pars_fragment:DA,transmission_fragment:UA,transmission_pars_fragment:NA,uv_pars_fragment:LA,uv_pars_vertex:OA,uv_vertex:PA,worldpos_vertex:zA,background_vert:IA,background_frag:BA,backgroundCube_vert:FA,backgroundCube_frag:HA,cube_vert:GA,cube_frag:VA,depth_vert:kA,depth_frag:XA,distanceRGBA_vert:qA,distanceRGBA_frag:jA,equirect_vert:YA,equirect_frag:WA,linedashed_vert:ZA,linedashed_frag:KA,meshbasic_vert:QA,meshbasic_frag:JA,meshlambert_vert:$A,meshlambert_frag:tR,meshmatcap_vert:eR,meshmatcap_frag:nR,meshnormal_vert:iR,meshnormal_frag:aR,meshphong_vert:rR,meshphong_frag:sR,meshphysical_vert:oR,meshphysical_frag:lR,meshtoon_vert:uR,meshtoon_frag:cR,points_vert:fR,points_frag:hR,shadow_vert:dR,shadow_frag:pR,sprite_vert:mR,sprite_frag:gR},Ft={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},ia={basic:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:kn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:kn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:kn([Ft.points,Ft.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:kn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:kn([Ft.common,Ft.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:kn([Ft.sprite,Ft.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:kn([Ft.common,Ft.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:kn([Ft.lights,Ft.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ia.physical={uniforms:kn([ia.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Nc={r:0,b:0,g:0},Yr=new la,_R=new nn;function vR(s,e,i,r,l,c,h){const d=new Me(0);let g=c===!0?0:1,m,_,p=null,S=0,x=null;function T(U){let C=U.isScene===!0?U.background:null;return C&&C.isTexture&&(C=(U.backgroundBlurriness>0?i:e).get(C)),C}function A(U){let C=!1;const F=T(U);F===null?y(d,g):F&&F.isColor&&(y(F,1),C=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?r.buffers.color.setClear(0,0,0,1,h):L==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(s.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(U,C){const F=T(C);F&&(F.isCubeTexture||F.mapping===Qc)?(_===void 0&&(_=new Jn(new Bl(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:mo(ia.backgroundCube.uniforms),vertexShader:ia.backgroundCube.vertexShader,fragmentShader:ia.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(L,P,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Yr.copy(C.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),_.material.uniforms.envMap.value=F,_.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(_R.makeRotationFromEuler(Yr)),_.material.toneMapped=Le.getTransfer(F.colorSpace)!==Ye,(p!==F||S!==F.version||x!==s.toneMapping)&&(_.material.needsUpdate=!0,p=F,S=F.version,x=s.toneMapping),_.layers.enableAll(),U.unshift(_,_.geometry,_.material,0,0,null)):F&&F.isTexture&&(m===void 0&&(m=new Jn(new Fl(2,2),new vr({name:"BackgroundMaterial",uniforms:mo(ia.background.uniforms),vertexShader:ia.background.vertexShader,fragmentShader:ia.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=F,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.toneMapped=Le.getTransfer(F.colorSpace)!==Ye,F.matrixAutoUpdate===!0&&F.updateMatrix(),m.material.uniforms.uvTransform.value.copy(F.matrix),(p!==F||S!==F.version||x!==s.toneMapping)&&(m.material.needsUpdate=!0,p=F,S=F.version,x=s.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null))}function y(U,C){U.getRGB(Nc,Hy(s)),r.buffers.color.setClear(Nc.r,Nc.g,Nc.b,C,h)}function N(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(U,C=1){d.set(U),g=C,y(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(U){g=U,y(d,g)},render:A,addToRenderList:M,dispose:N}}function SR(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=S(null);let c=l,h=!1;function d(w,X,K,ot,pt){let ct=!1;const j=p(ot,K,X);c!==j&&(c=j,m(c.object)),ct=x(w,ot,K,pt),ct&&T(w,ot,K,pt),pt!==null&&e.update(pt,s.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,C(w,X,K,ot),pt!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(pt).buffer))}function g(){return s.createVertexArray()}function m(w){return s.bindVertexArray(w)}function _(w){return s.deleteVertexArray(w)}function p(w,X,K){const ot=K.wireframe===!0;let pt=r[w.id];pt===void 0&&(pt={},r[w.id]=pt);let ct=pt[X.id];ct===void 0&&(ct={},pt[X.id]=ct);let j=ct[ot];return j===void 0&&(j=S(g()),ct[ot]=j),j}function S(w){const X=[],K=[],ot=[];for(let pt=0;pt<i;pt++)X[pt]=0,K[pt]=0,ot[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:K,attributeDivisors:ot,object:w,attributes:{},index:null}}function x(w,X,K,ot){const pt=c.attributes,ct=X.attributes;let j=0;const st=K.getAttributes();for(const Q in st)if(st[Q].location>=0){const xt=pt[Q];let Vt=ct[Q];if(Vt===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(Vt=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(Vt=w.instanceColor)),xt===void 0||xt.attribute!==Vt||Vt&&xt.data!==Vt.data)return!0;j++}return c.attributesNum!==j||c.index!==ot}function T(w,X,K,ot){const pt={},ct=X.attributes;let j=0;const st=K.getAttributes();for(const Q in st)if(st[Q].location>=0){let xt=ct[Q];xt===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor));const Vt={};Vt.attribute=xt,xt&&xt.data&&(Vt.data=xt.data),pt[Q]=Vt,j++}c.attributes=pt,c.attributesNum=j,c.index=ot}function A(){const w=c.newAttributes;for(let X=0,K=w.length;X<K;X++)w[X]=0}function M(w){y(w,0)}function y(w,X){const K=c.newAttributes,ot=c.enabledAttributes,pt=c.attributeDivisors;K[w]=1,ot[w]===0&&(s.enableVertexAttribArray(w),ot[w]=1),pt[w]!==X&&(s.vertexAttribDivisor(w,X),pt[w]=X)}function N(){const w=c.newAttributes,X=c.enabledAttributes;for(let K=0,ot=X.length;K<ot;K++)X[K]!==w[K]&&(s.disableVertexAttribArray(K),X[K]=0)}function U(w,X,K,ot,pt,ct,j){j===!0?s.vertexAttribIPointer(w,X,K,pt,ct):s.vertexAttribPointer(w,X,K,ot,pt,ct)}function C(w,X,K,ot){A();const pt=ot.attributes,ct=K.getAttributes(),j=X.defaultAttributeValues;for(const st in ct){const Q=ct[st];if(Q.location>=0){let _t=pt[st];if(_t===void 0&&(st==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),st==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),_t!==void 0){const xt=_t.normalized,Vt=_t.itemSize,oe=e.get(_t);if(oe===void 0)continue;const he=oe.buffer,H=oe.type,dt=oe.bytesPerElement,tt=H===s.INT||H===s.UNSIGNED_INT||_t.gpuType===vm;if(_t.isInterleavedBufferAttribute){const it=_t.data,bt=it.stride,wt=_t.offset;if(it.isInstancedInterleavedBuffer){for(let Rt=0;Rt<Q.locationSize;Rt++)y(Q.location+Rt,it.meshPerAttribute);w.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Rt=0;Rt<Q.locationSize;Rt++)M(Q.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,he);for(let Rt=0;Rt<Q.locationSize;Rt++)U(Q.location+Rt,Vt/Q.locationSize,H,xt,bt*dt,(wt+Vt/Q.locationSize*Rt)*dt,tt)}else{if(_t.isInstancedBufferAttribute){for(let it=0;it<Q.locationSize;it++)y(Q.location+it,_t.meshPerAttribute);w.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let it=0;it<Q.locationSize;it++)M(Q.location+it);s.bindBuffer(s.ARRAY_BUFFER,he);for(let it=0;it<Q.locationSize;it++)U(Q.location+it,Vt/Q.locationSize,H,xt,Vt*dt,Vt/Q.locationSize*it*dt,tt)}}else if(j!==void 0){const xt=j[st];if(xt!==void 0)switch(xt.length){case 2:s.vertexAttrib2fv(Q.location,xt);break;case 3:s.vertexAttrib3fv(Q.location,xt);break;case 4:s.vertexAttrib4fv(Q.location,xt);break;default:s.vertexAttrib1fv(Q.location,xt)}}}}N()}function F(){V();for(const w in r){const X=r[w];for(const K in X){const ot=X[K];for(const pt in ot)_(ot[pt].object),delete ot[pt];delete X[K]}delete r[w]}}function L(w){if(r[w.id]===void 0)return;const X=r[w.id];for(const K in X){const ot=X[K];for(const pt in ot)_(ot[pt].object),delete ot[pt];delete X[K]}delete r[w.id]}function P(w){for(const X in r){const K=r[X];if(K[w.id]===void 0)continue;const ot=K[w.id];for(const pt in ot)_(ot[pt].object),delete ot[pt];delete K[w.id]}}function V(){D(),h=!0,c!==l&&(c=l,m(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:V,resetDefaultState:D,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfProgram:P,initAttributes:A,enableAttribute:M,disableUnusedAttributes:N}}function yR(s,e,i){let r;function l(m){r=m}function c(m,_){s.drawArrays(r,m,_),i.update(_,r,1)}function h(m,_,p){p!==0&&(s.drawArraysInstanced(r,m,_,p),i.update(_,r,p))}function d(m,_,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,_,0,p);let x=0;for(let T=0;T<p;T++)x+=_[T];i.update(x,r,1)}function g(m,_,p,S){if(p===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let T=0;T<m.length;T++)h(m[T],_[T],S[T]);else{x.multiDrawArraysInstancedWEBGL(r,m,0,_,0,S,0,p);let T=0;for(let A=0;A<p;A++)T+=_[A]*S[A];i.update(T,r,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function xR(s,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(P){return!(P!==$n&&r.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const V=P===Ol&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==oa&&r.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==aa&&!V)}function g(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=g(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const p=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),N=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),U=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=T>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:S,maxTextures:x,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:N,maxVaryings:U,maxFragmentUniforms:C,vertexTextures:F,maxSamples:L}}function MR(s){const e=this;let i=null,r=0,l=!1,c=!1;const h=new Zr,d=new ge,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,S){const x=p.length!==0||S||r!==0||l;return l=S,r=p.length,x},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(p,S){i=_(p,S,0)},this.setState=function(p,S,x){const T=p.clippingPlanes,A=p.clipIntersection,M=p.clipShadows,y=s.get(p);if(!l||T===null||T.length===0||c&&!M)c?_(null):m();else{const N=c?0:r,U=N*4;let C=y.clippingState||null;g.value=C,C=_(T,S,U,x);for(let F=0;F!==U;++F)C[F]=i[F];y.clippingState=C,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=N}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(p,S,x,T){const A=p!==null?p.length:0;let M=null;if(A!==0){if(M=g.value,T!==!0||M===null){const y=x+A*4,N=S.matrixWorldInverse;d.getNormalMatrix(N),(M===null||M.length<y)&&(M=new Float32Array(y));for(let U=0,C=x;U!==A;++U,C+=4)h.copy(p[U]).applyMatrix4(N,d),h.normal.toArray(M,C),M[C+3]=h.constant}g.value=M,g.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,M}}function ER(s){let e=new WeakMap;function i(h,d){return d===qc?h.mapping=fo:d===Dp&&(h.mapping=ho),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===qc||d===Dp)if(e.has(h)){const g=e.get(h).texture;return i(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const m=new yT(g.height);return m.fromEquirectangularTexture(s,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}const so=4,wS=[.125,.215,.35,.446,.526,.582],Jr=20,op=new Yy,DS=new Me;let lp=null,up=0,cp=0,fp=!1;const Kr=(1+Math.sqrt(5))/2,ao=1/Kr,US=[new rt(-Kr,ao,0),new rt(Kr,ao,0),new rt(-ao,0,Kr),new rt(ao,0,Kr),new rt(0,Kr,-ao),new rt(0,Kr,ao),new rt(-1,1,-1),new rt(1,1,-1),new rt(-1,1,1),new rt(1,1,1)],TR=new rt;class lm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,c={}){const{size:h=256,position:d=TR}=c;lp=this._renderer.getRenderTarget(),up=this._renderer.getActiveCubeFace(),cp=this._renderer.getActiveMipmapLevel(),fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,r,l,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=OS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=LS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lp,up,cp),this._renderer.xr.enabled=fp,e.scissorTest=!1,Lc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===fo||e.mapping===ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lp=this._renderer.getRenderTarget(),up=this._renderer.getActiveCubeFace(),cp=this._renderer.getActiveMipmapLevel(),fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Xi,minFilter:Xi,generateMipmaps:!1,type:Ol,format:$n,colorSpace:po,depthBuffer:!1},l=NS(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=NS(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bR(c)),this._blurMaterial=AR(c,e,i)}return l}_compileMaterial(e){const i=new Jn(this._lodPlanes[0],e);this._renderer.compile(i,op)}_sceneToCubeUV(e,i,r,l,c){const g=new wi(90,1,i,r),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,S=p.autoClear,x=p.toneMapping;p.getClearColor(DS),p.toneMapping=gr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(l),p.clearDepth(),p.setRenderTarget(null));const A=new bm({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),M=new Jn(new Bl,A);let y=!1;const N=e.background;N?N.isColor&&(A.color.copy(N),e.background=null,y=!0):(A.color.copy(DS),y=!0);for(let U=0;U<6;U++){const C=U%3;C===0?(g.up.set(0,m[U],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x+_[U],c.y,c.z)):C===1?(g.up.set(0,0,m[U]),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y+_[U],c.z)):(g.up.set(0,m[U],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y,c.z+_[U]));const F=this._cubeSize;Lc(l,C*F,U>2?F:0,F,F),p.setRenderTarget(l),y&&p.render(M,g),p.render(e,g)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=x,p.autoClear=S,e.background=N}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===fo||e.mapping===ho;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=OS()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=LS());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Jn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const g=this._cubeSize;Lc(i,0,0,3*g,2*g),r.setRenderTarget(i),r.render(h,op)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=US[(l-c-1)%US.length];this._blur(e,c-1,c,h,d)}i.autoClear=r}_blur(e,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",c),this._halfBlur(h,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,h,d){const g=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,p=new Jn(this._lodPlanes[l],m),S=m.uniforms,x=this._sizeLods[r]-1,T=isFinite(c)?Math.PI/(2*x):2*Math.PI/(2*Jr-1),A=c/T,M=isFinite(c)?1+Math.floor(_*A):Jr;M>Jr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Jr}`);const y=[];let N=0;for(let P=0;P<Jr;++P){const V=P/A,D=Math.exp(-V*V/2);y.push(D),P===0?N+=D:P<M&&(N+=2*D)}for(let P=0;P<y.length;P++)y[P]=y[P]/N;S.envMap.value=e.texture,S.samples.value=M,S.weights.value=y,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:U}=this;S.dTheta.value=T,S.mipInt.value=U-r;const C=this._sizeLods[l],F=3*C*(l>U-so?l-U+so:0),L=4*(this._cubeSize-C);Lc(i,F,L,3*C,2*C),g.setRenderTarget(i),g.render(p,op)}}function bR(s){const e=[],i=[],r=[];let l=s;const c=s-so+1+wS.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let g=1/d;h>s-so?g=wS[h-s+so-1]:h===0&&(g=0),r.push(g);const m=1/(d-2),_=-m,p=1+m,S=[_,_,p,_,p,p,_,_,p,p,_,p],x=6,T=6,A=3,M=2,y=1,N=new Float32Array(A*T*x),U=new Float32Array(M*T*x),C=new Float32Array(y*T*x);for(let L=0;L<x;L++){const P=L%3*2/3-1,V=L>2?0:-1,D=[P,V,0,P+2/3,V,0,P+2/3,V+1,0,P,V,0,P+2/3,V+1,0,P,V+1,0];N.set(D,A*T*L),U.set(S,M*T*L);const w=[L,L,L,L,L,L];C.set(w,y*T*L)}const F=new Ni;F.setAttribute("position",new ti(N,A)),F.setAttribute("uv",new ti(U,M)),F.setAttribute("faceIndex",new ti(C,y)),e.push(F),l>so&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function NS(s,e,i){const r=new as(s,e,i);return r.texture.mapping=Qc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Lc(s,e,i,r,l){s.viewport.set(e,i,r,l),s.scissor.set(e,i,r,l)}function AR(s,e,i){const r=new Float32Array(Jr),l=new rt(0,1,0);return new vr({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:wm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function LS(){return new vr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function OS(){return new vr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function wm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function RR(s){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const g=d.mapping,m=g===qc||g===Dp,_=g===fo||g===ho;if(m||_){let p=e.get(d);const S=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new lm(s)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const x=d.image;return m&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new lm(s)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function l(d){let g=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&g++;return g===m}function c(d){const g=d.target;g.removeEventListener("dispose",c);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function CR(s){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Ll("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function wR(s,e,i,r){const l={},c=new WeakMap;function h(p){const S=p.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete l[S.id];const x=c.get(S);x&&(e.remove(x),c.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(p,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function g(p){const S=p.attributes;for(const x in S)e.update(S[x],s.ARRAY_BUFFER)}function m(p){const S=[],x=p.index,T=p.attributes.position;let A=0;if(x!==null){const N=x.array;A=x.version;for(let U=0,C=N.length;U<C;U+=3){const F=N[U+0],L=N[U+1],P=N[U+2];S.push(F,L,L,P,P,F)}}else if(T!==void 0){const N=T.array;A=T.version;for(let U=0,C=N.length/3-1;U<C;U+=3){const F=U+0,L=U+1,P=U+2;S.push(F,L,L,P,P,F)}}else return;const M=new(Ly(S)?Fy:By)(S,1);M.version=A;const y=c.get(p);y&&e.remove(y),c.set(p,M)}function _(p){const S=c.get(p);if(S){const x=p.index;x!==null&&S.version<x.version&&m(p)}else m(p);return c.get(p)}return{get:d,update:g,getWireframeAttribute:_}}function DR(s,e,i){let r;function l(S){r=S}let c,h;function d(S){c=S.type,h=S.bytesPerElement}function g(S,x){s.drawElements(r,x,c,S*h),i.update(x,r,1)}function m(S,x,T){T!==0&&(s.drawElementsInstanced(r,x,c,S*h,T),i.update(x,r,T))}function _(S,x,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,c,S,0,T);let M=0;for(let y=0;y<T;y++)M+=x[y];i.update(M,r,1)}function p(S,x,T,A){if(T===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<S.length;y++)m(S[y]/h,x[y],A[y]);else{M.multiDrawElementsInstancedWEBGL(r,x,0,c,S,0,A,0,T);let y=0;for(let N=0;N<T;N++)y+=x[N]*A[N];i.update(y,r,1)}}this.setMode=l,this.setIndex=d,this.render=g,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function UR(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case s.TRIANGLES:i.triangles+=d*(c/3);break;case s.LINES:i.lines+=d*(c/2);break;case s.LINE_STRIP:i.lines+=d*(c-1);break;case s.LINE_LOOP:i.lines+=d*c;break;case s.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function NR(s,e,i){const r=new WeakMap,l=new ln;function c(h,d,g){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=_!==void 0?_.length:0;let S=r.get(d);if(S===void 0||S.count!==p){let w=function(){V.dispose(),r.delete(d),d.removeEventListener("dispose",w)};var x=w;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let C=0;T===!0&&(C=1),A===!0&&(C=2),M===!0&&(C=3);let F=d.attributes.position.count*C,L=1;F>e.maxTextureSize&&(L=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const P=new Float32Array(F*L*4*p),V=new Oy(P,F,L,p);V.type=aa,V.needsUpdate=!0;const D=C*4;for(let X=0;X<p;X++){const K=y[X],ot=N[X],pt=U[X],ct=F*L*4*X;for(let j=0;j<K.count;j++){const st=j*D;T===!0&&(l.fromBufferAttribute(K,j),P[ct+st+0]=l.x,P[ct+st+1]=l.y,P[ct+st+2]=l.z,P[ct+st+3]=0),A===!0&&(l.fromBufferAttribute(ot,j),P[ct+st+4]=l.x,P[ct+st+5]=l.y,P[ct+st+6]=l.z,P[ct+st+7]=0),M===!0&&(l.fromBufferAttribute(pt,j),P[ct+st+8]=l.x,P[ct+st+9]=l.y,P[ct+st+10]=l.z,P[ct+st+11]=pt.itemSize===4?l.w:1)}}S={count:p,texture:V,size:new ce(F,L)},r.set(d,S),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(s,"morphTexture",h.morphTexture,i);else{let T=0;for(let M=0;M<m.length;M++)T+=m[M];const A=d.morphTargetsRelative?1:1-T;g.getUniforms().setValue(s,"morphTargetBaseInfluence",A),g.getUniforms().setValue(s,"morphTargetInfluences",m)}g.getUniforms().setValue(s,"morphTargetsTexture",S.texture,i),g.getUniforms().setValue(s,"morphTargetsTextureSize",S.size)}return{update:c}}function LR(s,e,i,r){let l=new WeakMap;function c(g){const m=r.render.frame,_=g.geometry,p=e.get(g,_);if(l.get(p)!==m&&(e.update(p),l.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),l.get(g)!==m&&(i.update(g.instanceMatrix,s.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,s.ARRAY_BUFFER),l.set(g,m))),g.isSkinnedMesh){const S=g.skeleton;l.get(S)!==m&&(S.update(),l.set(S,m))}return p}function h(){l=new WeakMap}function d(g){const m=g.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}const Zy=new Xn,PS=new Xy(1,1),Ky=new Oy,Qy=new iT,Jy=new Vy,zS=[],IS=[],BS=new Float32Array(16),FS=new Float32Array(9),HS=new Float32Array(4);function So(s,e,i){const r=s[0];if(r<=0||r>0)return s;const l=e*i;let c=zS[l];if(c===void 0&&(c=new Float32Array(l),zS[l]=c),e!==0){r.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,s[h].toArray(c,d)}return c}function Sn(s,e){if(s.length!==e.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==e[i])return!1;return!0}function yn(s,e){for(let i=0,r=e.length;i<r;i++)s[i]=e[i]}function tf(s,e){let i=IS[e];i===void 0&&(i=new Int32Array(e),IS[e]=i);for(let r=0;r!==e;++r)i[r]=s.allocateTextureUnit();return i}function OR(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function PR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;s.uniform2fv(this.addr,e),yn(i,e)}}function zR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Sn(i,e))return;s.uniform3fv(this.addr,e),yn(i,e)}}function IR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;s.uniform4fv(this.addr,e),yn(i,e)}}function BR(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;HS.set(r),s.uniformMatrix2fv(this.addr,!1,HS),yn(i,r)}}function FR(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;FS.set(r),s.uniformMatrix3fv(this.addr,!1,FS),yn(i,r)}}function HR(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;BS.set(r),s.uniformMatrix4fv(this.addr,!1,BS),yn(i,r)}}function GR(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function VR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;s.uniform2iv(this.addr,e),yn(i,e)}}function kR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;s.uniform3iv(this.addr,e),yn(i,e)}}function XR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;s.uniform4iv(this.addr,e),yn(i,e)}}function qR(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function jR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;s.uniform2uiv(this.addr,e),yn(i,e)}}function YR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;s.uniform3uiv(this.addr,e),yn(i,e)}}function WR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;s.uniform4uiv(this.addr,e),yn(i,e)}}function ZR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let c;this.type===s.SAMPLER_2D_SHADOW?(PS.compareFunction=Ny,c=PS):c=Zy,i.setTexture2D(e||c,l)}function KR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||Qy,l)}function QR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||Jy,l)}function JR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||Ky,l)}function $R(s){switch(s){case 5126:return OR;case 35664:return PR;case 35665:return zR;case 35666:return IR;case 35674:return BR;case 35675:return FR;case 35676:return HR;case 5124:case 35670:return GR;case 35667:case 35671:return VR;case 35668:case 35672:return kR;case 35669:case 35673:return XR;case 5125:return qR;case 36294:return jR;case 36295:return YR;case 36296:return WR;case 35678:case 36198:case 36298:case 36306:case 35682:return ZR;case 35679:case 36299:case 36307:return KR;case 35680:case 36300:case 36308:case 36293:return QR;case 36289:case 36303:case 36311:case 36292:return JR}}function t2(s,e){s.uniform1fv(this.addr,e)}function e2(s,e){const i=So(e,this.size,2);s.uniform2fv(this.addr,i)}function n2(s,e){const i=So(e,this.size,3);s.uniform3fv(this.addr,i)}function i2(s,e){const i=So(e,this.size,4);s.uniform4fv(this.addr,i)}function a2(s,e){const i=So(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function r2(s,e){const i=So(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function s2(s,e){const i=So(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function o2(s,e){s.uniform1iv(this.addr,e)}function l2(s,e){s.uniform2iv(this.addr,e)}function u2(s,e){s.uniform3iv(this.addr,e)}function c2(s,e){s.uniform4iv(this.addr,e)}function f2(s,e){s.uniform1uiv(this.addr,e)}function h2(s,e){s.uniform2uiv(this.addr,e)}function d2(s,e){s.uniform3uiv(this.addr,e)}function p2(s,e){s.uniform4uiv(this.addr,e)}function m2(s,e,i){const r=this.cache,l=e.length,c=tf(i,l);Sn(r,c)||(s.uniform1iv(this.addr,c),yn(r,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Zy,c[h])}function g2(s,e,i){const r=this.cache,l=e.length,c=tf(i,l);Sn(r,c)||(s.uniform1iv(this.addr,c),yn(r,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Qy,c[h])}function _2(s,e,i){const r=this.cache,l=e.length,c=tf(i,l);Sn(r,c)||(s.uniform1iv(this.addr,c),yn(r,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Jy,c[h])}function v2(s,e,i){const r=this.cache,l=e.length,c=tf(i,l);Sn(r,c)||(s.uniform1iv(this.addr,c),yn(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Ky,c[h])}function S2(s){switch(s){case 5126:return t2;case 35664:return e2;case 35665:return n2;case 35666:return i2;case 35674:return a2;case 35675:return r2;case 35676:return s2;case 5124:case 35670:return o2;case 35667:case 35671:return l2;case 35668:case 35672:return u2;case 35669:case 35673:return c2;case 5125:return f2;case 36294:return h2;case 36295:return d2;case 36296:return p2;case 35678:case 36198:case 36298:case 36306:case 35682:return m2;case 35679:case 36299:case 36307:return g2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return v2}}class y2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=$R(i.type)}}class x2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=S2(i.type)}}class M2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],r)}}}const hp=/(\w+)(\])?(\[|\.)?/g;function GS(s,e){s.seq.push(e),s.map[e.id]=e}function E2(s,e,i){const r=s.name,l=r.length;for(hp.lastIndex=0;;){const c=hp.exec(r),h=hp.lastIndex;let d=c[1];const g=c[2]==="]",m=c[3];if(g&&(d=d|0),m===void 0||m==="["&&h+2===l){GS(i,m===void 0?new y2(d,s,e):new x2(d,s,e));break}else{let p=i.map[d];p===void 0&&(p=new M2(d),GS(i,p)),i=p}}}class Gc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);E2(c,h,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],g=r[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function VS(s,e,i){const r=s.createShader(e);return s.shaderSource(r,i),s.compileShader(r),r}const T2=37297;let b2=0;function A2(s,e){const i=s.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const kS=new ge;function R2(s){Le._getMatrix(kS,Le.workingColorSpace,s);const e=`mat3( ${kS.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(s)){case Yc:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function XS(s,e,i){const r=s.getShaderParameter(e,s.COMPILE_STATUS),c=(s.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+A2(s.getShaderSource(e),d)}else return c}function C2(s,e){const i=R2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function w2(s,e){let i;switch(e){case N1:i="Linear";break;case L1:i="Reinhard";break;case O1:i="Cineon";break;case xy:i="ACESFilmic";break;case z1:i="AgX";break;case I1:i="Neutral";break;case P1:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Oc=new rt;function D2(){Le.getLuminanceCoefficients(Oc);const s=Oc.x.toFixed(4),e=Oc.y.toFixed(4),i=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function N2(s){const e=[];for(const i in s){const r=s[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function L2(s,e){const i={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=s.getActiveAttrib(e,l),h=c.name;let d=1;c.type===s.FLOAT_MAT2&&(d=2),c.type===s.FLOAT_MAT3&&(d=3),c.type===s.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:s.getAttribLocation(e,h),locationSize:d}}return i}function Sl(s){return s!==""}function qS(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jS(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const O2=/^[ \t]*#include +<([\w\d./]+)>/gm;function um(s){return s.replace(O2,z2)}const P2=new Map;function z2(s,e){let i=_e[e];if(i===void 0){const r=P2.get(e);if(r!==void 0)i=_e[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return um(i)}const I2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function YS(s){return s.replace(I2,B2)}function B2(s,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function WS(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function F2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Sy?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===f1?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Da&&(e="SHADOWMAP_TYPE_VSM"),e}function H2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fo:case ho:e="ENVMAP_TYPE_CUBE";break;case Qc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function G2(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ho&&(e="ENVMAP_MODE_REFRACTION"),e}function V2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yy:e="ENVMAP_BLENDING_MULTIPLY";break;case D1:e="ENVMAP_BLENDING_MIX";break;case U1:e="ENVMAP_BLENDING_ADD";break}return e}function k2(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function X2(s,e,i,r){const l=s.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=F2(i),m=H2(i),_=G2(i),p=V2(i),S=k2(i),x=U2(i),T=N2(c),A=l.createProgram();let M,y,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Sl).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Sl).join(`
`),y.length>0&&(y+=`
`)):(M=[WS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),y=[WS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+p:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==gr?"#define TONE_MAPPING":"",i.toneMapping!==gr?_e.tonemapping_pars_fragment:"",i.toneMapping!==gr?w2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,C2("linearToOutputTexel",i.outputColorSpace),D2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Sl).join(`
`)),h=um(h),h=qS(h,i),h=jS(h,i),d=um(d),d=qS(d,i),d=jS(d,i),h=YS(h),d=YS(d),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,M=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===aS?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===aS?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const U=N+M+h,C=N+y+d,F=VS(l,l.VERTEX_SHADER,U),L=VS(l,l.FRAGMENT_SHADER,C);l.attachShader(A,F),l.attachShader(A,L),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function P(X){if(s.debug.checkShaderErrors){const K=l.getProgramInfoLog(A)||"",ot=l.getShaderInfoLog(F)||"",pt=l.getShaderInfoLog(L)||"",ct=K.trim(),j=ot.trim(),st=pt.trim();let Q=!0,_t=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,A,F,L);else{const xt=XS(l,F,"vertex"),Vt=XS(l,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+ct+`
`+xt+`
`+Vt)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(j===""||st==="")&&(_t=!1);_t&&(X.diagnostics={runnable:Q,programLog:ct,vertexShader:{log:j,prefix:M},fragmentShader:{log:st,prefix:y}})}l.deleteShader(F),l.deleteShader(L),V=new Gc(l,A),D=L2(l,A)}let V;this.getUniforms=function(){return V===void 0&&P(this),V};let D;this.getAttributes=function(){return D===void 0&&P(this),D};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(A,T2)),w},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=b2++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=F,this.fragmentShader=L,this}let q2=0;class j2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new Y2(e),i.set(e,r)),r}}class Y2{constructor(e){this.id=q2++,this.code=e,this.usedTimes=0}}function W2(s,e,i,r,l,c,h){const d=new zy,g=new j2,m=new Set,_=[],p=l.logarithmicDepthBuffer,S=l.vertexTextures;let x=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return m.add(D),D===0?"uv":`uv${D}`}function M(D,w,X,K,ot){const pt=K.fog,ct=ot.geometry,j=D.isMeshStandardMaterial?K.environment:null,st=(D.isMeshStandardMaterial?i:e).get(D.envMap||j),Q=st&&st.mapping===Qc?st.image.height:null,_t=T[D.type];D.precision!==null&&(x=l.getMaxPrecision(D.precision),x!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",x,"instead."));const xt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Vt=xt!==void 0?xt.length:0;let oe=0;ct.morphAttributes.position!==void 0&&(oe=1),ct.morphAttributes.normal!==void 0&&(oe=2),ct.morphAttributes.color!==void 0&&(oe=3);let he,H,dt,tt;if(_t){const be=ia[_t];he=be.vertexShader,H=be.fragmentShader}else he=D.vertexShader,H=D.fragmentShader,g.update(D),dt=g.getVertexShaderID(D),tt=g.getFragmentShaderID(D);const it=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),wt=ot.isInstancedMesh===!0,Rt=ot.isBatchedMesh===!0,Tt=!!D.map,qt=!!D.matcap,I=!!st,Pe=!!D.aoMap,se=!!D.lightMap,Qt=!!D.bumpMap,Lt=!!D.normalMap,ie=!!D.displacementMap,Gt=!!D.emissiveMap,le=!!D.metalnessMap,we=!!D.roughnessMap,Ge=D.anisotropy>0,O=D.clearcoat>0,E=D.dispersion>0,q=D.iridescence>0,ft=D.sheen>0,vt=D.transmission>0,ht=Ge&&!!D.anisotropyMap,It=O&&!!D.clearcoatMap,At=O&&!!D.clearcoatNormalMap,Xt=O&&!!D.clearcoatRoughnessMap,zt=q&&!!D.iridescenceMap,yt=q&&!!D.iridescenceThicknessMap,Pt=ft&&!!D.sheenColorMap,Jt=ft&&!!D.sheenRoughnessMap,Ht=!!D.specularMap,Dt=!!D.specularColorMap,ae=!!D.specularIntensityMap,G=vt&&!!D.transmissionMap,Et=vt&&!!D.thicknessMap,Ut=!!D.gradientMap,jt=!!D.alphaMap,Mt=D.alphaTest>0,St=!!D.alphaHash,Kt=!!D.extensions;let de=gr;D.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(de=s.toneMapping);const qe={shaderID:_t,shaderType:D.type,shaderName:D.name,vertexShader:he,fragmentShader:H,defines:D.defines,customVertexShaderID:dt,customFragmentShaderID:tt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:x,batching:Rt,batchingColor:Rt&&ot._colorsTexture!==null,instancing:wt,instancingColor:wt&&ot.instanceColor!==null,instancingMorph:wt&&ot.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:po,alphaToCoverage:!!D.alphaToCoverage,map:Tt,matcap:qt,envMap:I,envMapMode:I&&st.mapping,envMapCubeUVHeight:Q,aoMap:Pe,lightMap:se,bumpMap:Qt,normalMap:Lt,displacementMap:S&&ie,emissiveMap:Gt,normalMapObjectSpace:Lt&&D.normalMapType===G1,normalMapTangentSpace:Lt&&D.normalMapType===Uy,metalnessMap:le,roughnessMap:we,anisotropy:Ge,anisotropyMap:ht,clearcoat:O,clearcoatMap:It,clearcoatNormalMap:At,clearcoatRoughnessMap:Xt,dispersion:E,iridescence:q,iridescenceMap:zt,iridescenceThicknessMap:yt,sheen:ft,sheenColorMap:Pt,sheenRoughnessMap:Jt,specularMap:Ht,specularColorMap:Dt,specularIntensityMap:ae,transmission:vt,transmissionMap:G,thicknessMap:Et,gradientMap:Ut,opaque:D.transparent===!1&&D.blending===oo&&D.alphaToCoverage===!1,alphaMap:jt,alphaTest:Mt,alphaHash:St,combine:D.combine,mapUv:Tt&&A(D.map.channel),aoMapUv:Pe&&A(D.aoMap.channel),lightMapUv:se&&A(D.lightMap.channel),bumpMapUv:Qt&&A(D.bumpMap.channel),normalMapUv:Lt&&A(D.normalMap.channel),displacementMapUv:ie&&A(D.displacementMap.channel),emissiveMapUv:Gt&&A(D.emissiveMap.channel),metalnessMapUv:le&&A(D.metalnessMap.channel),roughnessMapUv:we&&A(D.roughnessMap.channel),anisotropyMapUv:ht&&A(D.anisotropyMap.channel),clearcoatMapUv:It&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:At&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&A(D.sheenRoughnessMap.channel),specularMapUv:Ht&&A(D.specularMap.channel),specularColorMapUv:Dt&&A(D.specularColorMap.channel),specularIntensityMapUv:ae&&A(D.specularIntensityMap.channel),transmissionMapUv:G&&A(D.transmissionMap.channel),thicknessMapUv:Et&&A(D.thicknessMap.channel),alphaMapUv:jt&&A(D.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Lt||Ge),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!ct.attributes.uv&&(Tt||jt),fog:!!pt,useFog:D.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:bt,skinning:ot.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:oe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:s.shadowMap.enabled&&X.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:Tt&&D.map.isVideoTexture===!0&&Le.getTransfer(D.map.colorSpace)===Ye,decodeVideoTextureEmissive:Gt&&D.emissiveMap.isVideoTexture===!0&&Le.getTransfer(D.emissiveMap.colorSpace)===Ye,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Vi,flipSided:D.side===ei,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Kt&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&D.extensions.multiDraw===!0||Rt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return qe.vertexUv1s=m.has(1),qe.vertexUv2s=m.has(2),qe.vertexUv3s=m.has(3),m.clear(),qe}function y(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const X in D.defines)w.push(X),w.push(D.defines[X]);return D.isRawShaderMaterial===!1&&(N(w,D),U(w,D),w.push(s.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function N(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function U(D,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),w.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),D.push(d.mask)}function C(D){const w=T[D.type];let X;if(w){const K=ia[w];X=gT.clone(K.uniforms)}else X=D.uniforms;return X}function F(D,w){let X;for(let K=0,ot=_.length;K<ot;K++){const pt=_[K];if(pt.cacheKey===w){X=pt,++X.usedTimes;break}}return X===void 0&&(X=new X2(s,w,D,c),_.push(X)),X}function L(D){if(--D.usedTimes===0){const w=_.indexOf(D);_[w]=_[_.length-1],_.pop(),D.destroy()}}function P(D){g.remove(D)}function V(){g.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:C,acquireProgram:F,releaseProgram:L,releaseShaderCache:P,programs:_,dispose:V}}function Z2(){let s=new WeakMap;function e(h){return s.has(h)}function i(h){let d=s.get(h);return d===void 0&&(d={},s.set(h,d)),d}function r(h){s.delete(h)}function l(h,d,g){s.get(h)[d]=g}function c(){s=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function K2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ZS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function KS(){const s=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function h(p,S,x,T,A,M){let y=s[e];return y===void 0?(y={id:p.id,object:p,geometry:S,material:x,groupOrder:T,renderOrder:p.renderOrder,z:A,group:M},s[e]=y):(y.id=p.id,y.object=p,y.geometry=S,y.material=x,y.groupOrder=T,y.renderOrder=p.renderOrder,y.z=A,y.group=M),e++,y}function d(p,S,x,T,A,M){const y=h(p,S,x,T,A,M);x.transmission>0?r.push(y):x.transparent===!0?l.push(y):i.push(y)}function g(p,S,x,T,A,M){const y=h(p,S,x,T,A,M);x.transmission>0?r.unshift(y):x.transparent===!0?l.unshift(y):i.unshift(y)}function m(p,S){i.length>1&&i.sort(p||K2),r.length>1&&r.sort(S||ZS),l.length>1&&l.sort(S||ZS)}function _(){for(let p=e,S=s.length;p<S;p++){const x=s[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:g,finish:_,sort:m}}function Q2(){let s=new WeakMap;function e(r,l){const c=s.get(r);let h;return c===void 0?(h=new KS,s.set(r,[h])):l>=c.length?(h=new KS,c.push(h)):h=c[l],h}function i(){s=new WeakMap}return{get:e,dispose:i}}function J2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new rt,color:new Me};break;case"SpotLight":i={position:new rt,direction:new rt,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new rt,color:new Me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new rt,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":i={color:new Me,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return s[e.id]=i,i}}}function $2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let tC=0;function eC(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function nC(s){const e=new J2,i=$2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new rt);const l=new rt,c=new nn,h=new nn;function d(m){let _=0,p=0,S=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let x=0,T=0,A=0,M=0,y=0,N=0,U=0,C=0,F=0,L=0,P=0;m.sort(eC);for(let D=0,w=m.length;D<w;D++){const X=m[D],K=X.color,ot=X.intensity,pt=X.distance,ct=X.shadow&&X.shadow.map?X.shadow.map.texture:null;if(X.isAmbientLight)_+=K.r*ot,p+=K.g*ot,S+=K.b*ot;else if(X.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(X.sh.coefficients[j],ot);P++}else if(X.isDirectionalLight){const j=e.get(X);if(j.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const st=X.shadow,Q=i.get(X);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,r.directionalShadow[x]=Q,r.directionalShadowMap[x]=ct,r.directionalShadowMatrix[x]=X.shadow.matrix,N++}r.directional[x]=j,x++}else if(X.isSpotLight){const j=e.get(X);j.position.setFromMatrixPosition(X.matrixWorld),j.color.copy(K).multiplyScalar(ot),j.distance=pt,j.coneCos=Math.cos(X.angle),j.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),j.decay=X.decay,r.spot[A]=j;const st=X.shadow;if(X.map&&(r.spotLightMap[F]=X.map,F++,st.updateMatrices(X),X.castShadow&&L++),r.spotLightMatrix[A]=st.matrix,X.castShadow){const Q=i.get(X);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,r.spotShadow[A]=Q,r.spotShadowMap[A]=ct,C++}A++}else if(X.isRectAreaLight){const j=e.get(X);j.color.copy(K).multiplyScalar(ot),j.halfWidth.set(X.width*.5,0,0),j.halfHeight.set(0,X.height*.5,0),r.rectArea[M]=j,M++}else if(X.isPointLight){const j=e.get(X);if(j.color.copy(X.color).multiplyScalar(X.intensity),j.distance=X.distance,j.decay=X.decay,X.castShadow){const st=X.shadow,Q=i.get(X);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,Q.shadowCameraNear=st.camera.near,Q.shadowCameraFar=st.camera.far,r.pointShadow[T]=Q,r.pointShadowMap[T]=ct,r.pointShadowMatrix[T]=X.shadow.matrix,U++}r.point[T]=j,T++}else if(X.isHemisphereLight){const j=e.get(X);j.skyColor.copy(X.color).multiplyScalar(ot),j.groundColor.copy(X.groundColor).multiplyScalar(ot),r.hemi[y]=j,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ft.LTC_FLOAT_1,r.rectAreaLTC2=Ft.LTC_FLOAT_2):(r.rectAreaLTC1=Ft.LTC_HALF_1,r.rectAreaLTC2=Ft.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=p,r.ambient[2]=S;const V=r.hash;(V.directionalLength!==x||V.pointLength!==T||V.spotLength!==A||V.rectAreaLength!==M||V.hemiLength!==y||V.numDirectionalShadows!==N||V.numPointShadows!==U||V.numSpotShadows!==C||V.numSpotMaps!==F||V.numLightProbes!==P)&&(r.directional.length=x,r.spot.length=A,r.rectArea.length=M,r.point.length=T,r.hemi.length=y,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=N,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=C+F-L,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=P,V.directionalLength=x,V.pointLength=T,V.spotLength=A,V.rectAreaLength=M,V.hemiLength=y,V.numDirectionalShadows=N,V.numPointShadows=U,V.numSpotShadows=C,V.numSpotMaps=F,V.numLightProbes=P,r.version=tC++)}function g(m,_){let p=0,S=0,x=0,T=0,A=0;const M=_.matrixWorldInverse;for(let y=0,N=m.length;y<N;y++){const U=m[y];if(U.isDirectionalLight){const C=r.directional[p];C.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),p++}else if(U.isSpotLight){const C=r.spot[x];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),x++}else if(U.isRectAreaLight){const C=r.rectArea[T];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(M),h.identity(),c.copy(U.matrixWorld),c.premultiply(M),h.extractRotation(c),C.halfWidth.set(U.width*.5,0,0),C.halfHeight.set(0,U.height*.5,0),C.halfWidth.applyMatrix4(h),C.halfHeight.applyMatrix4(h),T++}else if(U.isPointLight){const C=r.point[S];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(M),S++}else if(U.isHemisphereLight){const C=r.hemi[A];C.direction.setFromMatrixPosition(U.matrixWorld),C.direction.transformDirection(M),A++}}}return{setup:d,setupView:g,state:r}}function QS(s){const e=new nC(s),i=[],r=[];function l(_){m.camera=_,i.length=0,r.length=0}function c(_){i.push(_)}function h(_){r.push(_)}function d(){e.setup(i)}function g(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:g,pushLight:c,pushShadow:h}}function iC(s){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new QS(s),e.set(l,[d])):c>=h.length?(d=new QS(s),h.push(d)):d=h[c],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const aC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sC(s,e,i){let r=new Rm;const l=new ce,c=new ce,h=new ln,d=new DT({depthPacking:H1}),g=new UT,m={},_=i.maxTextureSize,p={[_r]:ei,[ei]:_r,[Vi]:Vi},S=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:aC,fragmentShader:rC}),x=S.clone();x.defines.HORIZONTAL_PASS=1;const T=new Ni;T.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Jn(T,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sy;let y=this.type;this.render=function(L,P,V){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||L.length===0)return;const D=s.getRenderTarget(),w=s.getActiveCubeFace(),X=s.getActiveMipmapLevel(),K=s.state;K.setBlending(mr),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const ot=y!==Da&&this.type===Da,pt=y===Da&&this.type!==Da;for(let ct=0,j=L.length;ct<j;ct++){const st=L[ct],Q=st.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const _t=Q.getFrameExtents();if(l.multiply(_t),c.copy(Q.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/_t.x),l.x=c.x*_t.x,Q.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/_t.y),l.y=c.y*_t.y,Q.mapSize.y=c.y)),Q.map===null||ot===!0||pt===!0){const Vt=this.type!==Da?{minFilter:pi,magFilter:pi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new as(l.x,l.y,Vt),Q.map.texture.name=st.name+".shadowMap",Q.camera.updateProjectionMatrix()}s.setRenderTarget(Q.map),s.clear();const xt=Q.getViewportCount();for(let Vt=0;Vt<xt;Vt++){const oe=Q.getViewport(Vt);h.set(c.x*oe.x,c.y*oe.y,c.x*oe.z,c.y*oe.w),K.viewport(h),Q.updateMatrices(st,Vt),r=Q.getFrustum(),C(P,V,Q.camera,st,this.type)}Q.isPointLightShadow!==!0&&this.type===Da&&N(Q,V),Q.needsUpdate=!1}y=this.type,M.needsUpdate=!1,s.setRenderTarget(D,w,X)};function N(L,P){const V=e.update(A);S.defines.VSM_SAMPLES!==L.blurSamples&&(S.defines.VSM_SAMPLES=L.blurSamples,x.defines.VSM_SAMPLES=L.blurSamples,S.needsUpdate=!0,x.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new as(l.x,l.y)),S.uniforms.shadow_pass.value=L.map.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(P,null,V,S,A,null),x.uniforms.shadow_pass.value=L.mapPass.texture,x.uniforms.resolution.value=L.mapSize,x.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(P,null,V,x,A,null)}function U(L,P,V,D){let w=null;const X=V.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(X!==void 0)w=X;else if(w=V.isPointLight===!0?g:d,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const K=w.uuid,ot=P.uuid;let pt=m[K];pt===void 0&&(pt={},m[K]=pt);let ct=pt[ot];ct===void 0&&(ct=w.clone(),pt[ot]=ct,P.addEventListener("dispose",F)),w=ct}if(w.visible=P.visible,w.wireframe=P.wireframe,D===Da?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:p[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,V.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const K=s.properties.get(w);K.light=V}return w}function C(L,P,V,D,w){if(L.visible===!1)return;if(L.layers.test(P.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===Da)&&(!L.frustumCulled||r.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,L.matrixWorld);const ot=e.update(L),pt=L.material;if(Array.isArray(pt)){const ct=ot.groups;for(let j=0,st=ct.length;j<st;j++){const Q=ct[j],_t=pt[Q.materialIndex];if(_t&&_t.visible){const xt=U(L,_t,D,w);L.onBeforeShadow(s,L,P,V,ot,xt,Q),s.renderBufferDirect(V,null,ot,xt,L,Q),L.onAfterShadow(s,L,P,V,ot,xt,Q)}}}else if(pt.visible){const ct=U(L,pt,D,w);L.onBeforeShadow(s,L,P,V,ot,ct,null),s.renderBufferDirect(V,null,ot,ct,L,null),L.onAfterShadow(s,L,P,V,ot,ct,null)}}const K=L.children;for(let ot=0,pt=K.length;ot<pt;ot++)C(K[ot],P,V,D,w)}function F(L){L.target.removeEventListener("dispose",F);for(const V in m){const D=m[V],w=L.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const oC={[Ep]:Tp,[bp]:Cp,[Ap]:wp,[co]:Rp,[Tp]:Ep,[Cp]:bp,[wp]:Ap,[Rp]:co};function lC(s,e){function i(){let G=!1;const Et=new ln;let Ut=null;const jt=new ln(0,0,0,0);return{setMask:function(Mt){Ut!==Mt&&!G&&(s.colorMask(Mt,Mt,Mt,Mt),Ut=Mt)},setLocked:function(Mt){G=Mt},setClear:function(Mt,St,Kt,de,qe){qe===!0&&(Mt*=de,St*=de,Kt*=de),Et.set(Mt,St,Kt,de),jt.equals(Et)===!1&&(s.clearColor(Mt,St,Kt,de),jt.copy(Et))},reset:function(){G=!1,Ut=null,jt.set(-1,0,0,0)}}}function r(){let G=!1,Et=!1,Ut=null,jt=null,Mt=null;return{setReversed:function(St){if(Et!==St){const Kt=e.get("EXT_clip_control");St?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Et=St;const de=Mt;Mt=null,this.setClear(de)}},getReversed:function(){return Et},setTest:function(St){St?it(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(St){Ut!==St&&!G&&(s.depthMask(St),Ut=St)},setFunc:function(St){if(Et&&(St=oC[St]),jt!==St){switch(St){case Ep:s.depthFunc(s.NEVER);break;case Tp:s.depthFunc(s.ALWAYS);break;case bp:s.depthFunc(s.LESS);break;case co:s.depthFunc(s.LEQUAL);break;case Ap:s.depthFunc(s.EQUAL);break;case Rp:s.depthFunc(s.GEQUAL);break;case Cp:s.depthFunc(s.GREATER);break;case wp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}jt=St}},setLocked:function(St){G=St},setClear:function(St){Mt!==St&&(Et&&(St=1-St),s.clearDepth(St),Mt=St)},reset:function(){G=!1,Ut=null,jt=null,Mt=null,Et=!1}}}function l(){let G=!1,Et=null,Ut=null,jt=null,Mt=null,St=null,Kt=null,de=null,qe=null;return{setTest:function(be){G||(be?it(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(be){Et!==be&&!G&&(s.stencilMask(be),Et=be)},setFunc:function(be,tn,gn){(Ut!==be||jt!==tn||Mt!==gn)&&(s.stencilFunc(be,tn,gn),Ut=be,jt=tn,Mt=gn)},setOp:function(be,tn,gn){(St!==be||Kt!==tn||de!==gn)&&(s.stencilOp(be,tn,gn),St=be,Kt=tn,de=gn)},setLocked:function(be){G=be},setClear:function(be){qe!==be&&(s.clearStencil(be),qe=be)},reset:function(){G=!1,Et=null,Ut=null,jt=null,Mt=null,St=null,Kt=null,de=null,qe=null}}}const c=new i,h=new r,d=new l,g=new WeakMap,m=new WeakMap;let _={},p={},S=new WeakMap,x=[],T=null,A=!1,M=null,y=null,N=null,U=null,C=null,F=null,L=null,P=new Me(0,0,0),V=0,D=!1,w=null,X=null,K=null,ot=null,pt=null;const ct=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,st=0;const Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Q)[1]),j=st>=1):Q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),j=st>=2);let _t=null,xt={};const Vt=s.getParameter(s.SCISSOR_BOX),oe=s.getParameter(s.VIEWPORT),he=new ln().fromArray(Vt),H=new ln().fromArray(oe);function dt(G,Et,Ut,jt){const Mt=new Uint8Array(4),St=s.createTexture();s.bindTexture(G,St),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<Ut;Kt++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(Et,0,s.RGBA,1,1,jt,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(Et+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return St}const tt={};tt[s.TEXTURE_2D]=dt(s.TEXTURE_2D,s.TEXTURE_2D,1),tt[s.TEXTURE_CUBE_MAP]=dt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[s.TEXTURE_2D_ARRAY]=dt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),tt[s.TEXTURE_3D]=dt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),it(s.DEPTH_TEST),h.setFunc(co),Qt(!1),Lt(Jv),it(s.CULL_FACE),Pe(mr);function it(G){_[G]!==!0&&(s.enable(G),_[G]=!0)}function bt(G){_[G]!==!1&&(s.disable(G),_[G]=!1)}function wt(G,Et){return p[G]!==Et?(s.bindFramebuffer(G,Et),p[G]=Et,G===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=Et),G===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=Et),!0):!1}function Rt(G,Et){let Ut=x,jt=!1;if(G){Ut=S.get(Et),Ut===void 0&&(Ut=[],S.set(Et,Ut));const Mt=G.textures;if(Ut.length!==Mt.length||Ut[0]!==s.COLOR_ATTACHMENT0){for(let St=0,Kt=Mt.length;St<Kt;St++)Ut[St]=s.COLOR_ATTACHMENT0+St;Ut.length=Mt.length,jt=!0}}else Ut[0]!==s.BACK&&(Ut[0]=s.BACK,jt=!0);jt&&s.drawBuffers(Ut)}function Tt(G){return T!==G?(s.useProgram(G),T=G,!0):!1}const qt={[Qr]:s.FUNC_ADD,[d1]:s.FUNC_SUBTRACT,[p1]:s.FUNC_REVERSE_SUBTRACT};qt[m1]=s.MIN,qt[g1]=s.MAX;const I={[_1]:s.ZERO,[v1]:s.ONE,[S1]:s.SRC_COLOR,[xp]:s.SRC_ALPHA,[b1]:s.SRC_ALPHA_SATURATE,[E1]:s.DST_COLOR,[x1]:s.DST_ALPHA,[y1]:s.ONE_MINUS_SRC_COLOR,[Mp]:s.ONE_MINUS_SRC_ALPHA,[T1]:s.ONE_MINUS_DST_COLOR,[M1]:s.ONE_MINUS_DST_ALPHA,[A1]:s.CONSTANT_COLOR,[R1]:s.ONE_MINUS_CONSTANT_COLOR,[C1]:s.CONSTANT_ALPHA,[w1]:s.ONE_MINUS_CONSTANT_ALPHA};function Pe(G,Et,Ut,jt,Mt,St,Kt,de,qe,be){if(G===mr){A===!0&&(bt(s.BLEND),A=!1);return}if(A===!1&&(it(s.BLEND),A=!0),G!==h1){if(G!==M||be!==D){if((y!==Qr||C!==Qr)&&(s.blendEquation(s.FUNC_ADD),y=Qr,C=Qr),be)switch(G){case oo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $v:s.blendFunc(s.ONE,s.ONE);break;case tS:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case eS:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case oo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $v:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tS:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eS:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}N=null,U=null,F=null,L=null,P.set(0,0,0),V=0,M=G,D=be}return}Mt=Mt||Et,St=St||Ut,Kt=Kt||jt,(Et!==y||Mt!==C)&&(s.blendEquationSeparate(qt[Et],qt[Mt]),y=Et,C=Mt),(Ut!==N||jt!==U||St!==F||Kt!==L)&&(s.blendFuncSeparate(I[Ut],I[jt],I[St],I[Kt]),N=Ut,U=jt,F=St,L=Kt),(de.equals(P)===!1||qe!==V)&&(s.blendColor(de.r,de.g,de.b,qe),P.copy(de),V=qe),M=G,D=!1}function se(G,Et){G.side===Vi?bt(s.CULL_FACE):it(s.CULL_FACE);let Ut=G.side===ei;Et&&(Ut=!Ut),Qt(Ut),G.blending===oo&&G.transparent===!1?Pe(mr):Pe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),c.setMask(G.colorWrite);const jt=G.stencilWrite;d.setTest(jt),jt&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Gt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(G){w!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),w=G)}function Lt(G){G!==u1?(it(s.CULL_FACE),G!==X&&(G===Jv?s.cullFace(s.BACK):G===c1?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),X=G}function ie(G){G!==K&&(j&&s.lineWidth(G),K=G)}function Gt(G,Et,Ut){G?(it(s.POLYGON_OFFSET_FILL),(ot!==Et||pt!==Ut)&&(s.polygonOffset(Et,Ut),ot=Et,pt=Ut)):bt(s.POLYGON_OFFSET_FILL)}function le(G){G?it(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function we(G){G===void 0&&(G=s.TEXTURE0+ct-1),_t!==G&&(s.activeTexture(G),_t=G)}function Ge(G,Et,Ut){Ut===void 0&&(_t===null?Ut=s.TEXTURE0+ct-1:Ut=_t);let jt=xt[Ut];jt===void 0&&(jt={type:void 0,texture:void 0},xt[Ut]=jt),(jt.type!==G||jt.texture!==Et)&&(_t!==Ut&&(s.activeTexture(Ut),_t=Ut),s.bindTexture(G,Et||tt[G]),jt.type=G,jt.texture=Et)}function O(){const G=xt[_t];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{s.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{s.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{s.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{s.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{s.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(){try{s.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{s.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{s.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(G){he.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),he.copy(G))}function Jt(G){H.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),H.copy(G))}function Ht(G,Et){let Ut=m.get(Et);Ut===void 0&&(Ut=new WeakMap,m.set(Et,Ut));let jt=Ut.get(G);jt===void 0&&(jt=s.getUniformBlockIndex(Et,G.name),Ut.set(G,jt))}function Dt(G,Et){const jt=m.get(Et).get(G);g.get(Et)!==jt&&(s.uniformBlockBinding(Et,jt,G.__bindingPointIndex),g.set(Et,jt))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),h.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},_t=null,xt={},p={},S=new WeakMap,x=[],T=null,A=!1,M=null,y=null,N=null,U=null,C=null,F=null,L=null,P=new Me(0,0,0),V=0,D=!1,w=null,X=null,K=null,ot=null,pt=null,he.set(0,0,s.canvas.width,s.canvas.height),H.set(0,0,s.canvas.width,s.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:it,disable:bt,bindFramebuffer:wt,drawBuffers:Rt,useProgram:Tt,setBlending:Pe,setMaterial:se,setFlipSided:Qt,setCullFace:Lt,setLineWidth:ie,setPolygonOffset:Gt,setScissorTest:le,activeTexture:we,bindTexture:Ge,unbindTexture:O,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:zt,texImage3D:yt,updateUBOMapping:Ht,uniformBlockBinding:Dt,texStorage2D:At,texStorage3D:Xt,texSubImage2D:ft,texSubImage3D:vt,compressedTexSubImage2D:ht,compressedTexSubImage3D:It,scissor:Pt,viewport:Jt,reset:ae}}function uC(s,e,i,r,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ce,_=new WeakMap;let p;const S=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,E){return x?new OffscreenCanvas(O,E):Zc("canvas")}function A(O,E,q){let ft=1;const vt=Ge(O);if((vt.width>q||vt.height>q)&&(ft=q/Math.max(vt.width,vt.height)),ft<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ht=Math.floor(ft*vt.width),It=Math.floor(ft*vt.height);p===void 0&&(p=T(ht,It));const At=E?T(ht,It):p;return At.width=ht,At.height=It,At.getContext("2d").drawImage(O,0,0,ht,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ht+"x"+It+")."),At}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),O;return O}function M(O){return O.generateMipmaps}function y(O){s.generateMipmap(O)}function N(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function U(O,E,q,ft,vt=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ht=E;if(E===s.RED&&(q===s.FLOAT&&(ht=s.R32F),q===s.HALF_FLOAT&&(ht=s.R16F),q===s.UNSIGNED_BYTE&&(ht=s.R8)),E===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(ht=s.R8UI),q===s.UNSIGNED_SHORT&&(ht=s.R16UI),q===s.UNSIGNED_INT&&(ht=s.R32UI),q===s.BYTE&&(ht=s.R8I),q===s.SHORT&&(ht=s.R16I),q===s.INT&&(ht=s.R32I)),E===s.RG&&(q===s.FLOAT&&(ht=s.RG32F),q===s.HALF_FLOAT&&(ht=s.RG16F),q===s.UNSIGNED_BYTE&&(ht=s.RG8)),E===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(ht=s.RG8UI),q===s.UNSIGNED_SHORT&&(ht=s.RG16UI),q===s.UNSIGNED_INT&&(ht=s.RG32UI),q===s.BYTE&&(ht=s.RG8I),q===s.SHORT&&(ht=s.RG16I),q===s.INT&&(ht=s.RG32I)),E===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(ht=s.RGB8UI),q===s.UNSIGNED_SHORT&&(ht=s.RGB16UI),q===s.UNSIGNED_INT&&(ht=s.RGB32UI),q===s.BYTE&&(ht=s.RGB8I),q===s.SHORT&&(ht=s.RGB16I),q===s.INT&&(ht=s.RGB32I)),E===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(ht=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(ht=s.RGBA16UI),q===s.UNSIGNED_INT&&(ht=s.RGBA32UI),q===s.BYTE&&(ht=s.RGBA8I),q===s.SHORT&&(ht=s.RGBA16I),q===s.INT&&(ht=s.RGBA32I)),E===s.RGB&&(q===s.UNSIGNED_INT_5_9_9_9_REV&&(ht=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(ht=s.R11F_G11F_B10F)),E===s.RGBA){const It=vt?Yc:Le.getTransfer(ft);q===s.FLOAT&&(ht=s.RGBA32F),q===s.HALF_FLOAT&&(ht=s.RGBA16F),q===s.UNSIGNED_BYTE&&(ht=It===Ye?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(ht=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(ht=s.RGB5_A1)}return(ht===s.R16F||ht===s.R32F||ht===s.RG16F||ht===s.RG32F||ht===s.RGBA16F||ht===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function C(O,E){let q;return O?E===null||E===is||E===Dl?q=s.DEPTH24_STENCIL8:E===aa?q=s.DEPTH32F_STENCIL8:E===wl&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===is||E===Dl?q=s.DEPTH_COMPONENT24:E===aa?q=s.DEPTH_COMPONENT32F:E===wl&&(q=s.DEPTH_COMPONENT16),q}function F(O,E){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==pi&&O.minFilter!==Xi?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function L(O){const E=O.target;E.removeEventListener("dispose",L),V(E),E.isVideoTexture&&_.delete(E)}function P(O){const E=O.target;E.removeEventListener("dispose",P),w(E)}function V(O){const E=r.get(O);if(E.__webglInit===void 0)return;const q=O.source,ft=S.get(q);if(ft){const vt=ft[E.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&D(O),Object.keys(ft).length===0&&S.delete(q)}r.remove(O)}function D(O){const E=r.get(O);s.deleteTexture(E.__webglTexture);const q=O.source,ft=S.get(q);delete ft[E.__cacheKey],h.memory.textures--}function w(O){const E=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(E.__webglFramebuffer[ft]))for(let vt=0;vt<E.__webglFramebuffer[ft].length;vt++)s.deleteFramebuffer(E.__webglFramebuffer[ft][vt]);else s.deleteFramebuffer(E.__webglFramebuffer[ft]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ft])}else{if(Array.isArray(E.__webglFramebuffer))for(let ft=0;ft<E.__webglFramebuffer.length;ft++)s.deleteFramebuffer(E.__webglFramebuffer[ft]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ft=0;ft<E.__webglColorRenderbuffer.length;ft++)E.__webglColorRenderbuffer[ft]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ft]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=O.textures;for(let ft=0,vt=q.length;ft<vt;ft++){const ht=r.get(q[ft]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),h.memory.textures--),r.remove(q[ft])}r.remove(O)}let X=0;function K(){X=0}function ot(){const O=X;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),X+=1,O}function pt(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function ct(O,E){const q=r.get(O);if(O.isVideoTexture&&le(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&q.__version!==O.version){const ft=O.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(q,O,E);return}}else O.isExternalTexture&&(q.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+E)}function j(O,E){const q=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&q.__version!==O.version){tt(q,O,E);return}i.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+E)}function st(O,E){const q=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&q.__version!==O.version){tt(q,O,E);return}i.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+E)}function Q(O,E){const q=r.get(O);if(O.version>0&&q.__version!==O.version){it(q,O,E);return}i.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+E)}const _t={[jc]:s.REPEAT,[es]:s.CLAMP_TO_EDGE,[Up]:s.MIRRORED_REPEAT},xt={[pi]:s.NEAREST,[B1]:s.NEAREST_MIPMAP_NEAREST,[fc]:s.NEAREST_MIPMAP_LINEAR,[Xi]:s.LINEAR,[Pd]:s.LINEAR_MIPMAP_NEAREST,[dr]:s.LINEAR_MIPMAP_LINEAR},Vt={[V1]:s.NEVER,[W1]:s.ALWAYS,[k1]:s.LESS,[Ny]:s.LEQUAL,[X1]:s.EQUAL,[Y1]:s.GEQUAL,[q1]:s.GREATER,[j1]:s.NOTEQUAL};function oe(O,E){if(E.type===aa&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Xi||E.magFilter===Pd||E.magFilter===fc||E.magFilter===dr||E.minFilter===Xi||E.minFilter===Pd||E.minFilter===fc||E.minFilter===dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,_t[E.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,_t[E.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,_t[E.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,xt[E.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,xt[E.minFilter]),E.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,Vt[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===pi||E.minFilter!==fc&&E.minFilter!==dr||E.type===aa&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function he(O,E){let q=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",L));const ft=E.source;let vt=S.get(ft);vt===void 0&&(vt={},S.set(ft,vt));const ht=pt(E);if(ht!==O.__cacheKey){vt[ht]===void 0&&(vt[ht]={texture:s.createTexture(),usedTimes:0},h.memory.textures++,q=!0),vt[ht].usedTimes++;const It=vt[O.__cacheKey];It!==void 0&&(vt[O.__cacheKey].usedTimes--,It.usedTimes===0&&D(E)),O.__cacheKey=ht,O.__webglTexture=vt[ht].texture}return q}function H(O,E,q){return Math.floor(Math.floor(O/q)/E)}function dt(O,E,q,ft){const ht=O.updateRanges;if(ht.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,q,ft,E.data);else{ht.sort((yt,Pt)=>yt.start-Pt.start);let It=0;for(let yt=1;yt<ht.length;yt++){const Pt=ht[It],Jt=ht[yt],Ht=Pt.start+Pt.count,Dt=H(Jt.start,E.width,4),ae=H(Pt.start,E.width,4);Jt.start<=Ht+1&&Dt===ae&&H(Jt.start+Jt.count-1,E.width,4)===Dt?Pt.count=Math.max(Pt.count,Jt.start+Jt.count-Pt.start):(++It,ht[It]=Jt)}ht.length=It+1;const At=s.getParameter(s.UNPACK_ROW_LENGTH),Xt=s.getParameter(s.UNPACK_SKIP_PIXELS),zt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let yt=0,Pt=ht.length;yt<Pt;yt++){const Jt=ht[yt],Ht=Math.floor(Jt.start/4),Dt=Math.ceil(Jt.count/4),ae=Ht%E.width,G=Math.floor(Ht/E.width),Et=Dt,Ut=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ae),s.pixelStorei(s.UNPACK_SKIP_ROWS,G),i.texSubImage2D(s.TEXTURE_2D,0,ae,G,Et,Ut,q,ft,E.data)}O.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,At),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Xt),s.pixelStorei(s.UNPACK_SKIP_ROWS,zt)}}function tt(O,E,q){let ft=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ft=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ft=s.TEXTURE_3D);const vt=he(O,E),ht=E.source;i.bindTexture(ft,O.__webglTexture,s.TEXTURE0+q);const It=r.get(ht);if(ht.version!==It.__version||vt===!0){i.activeTexture(s.TEXTURE0+q);const At=Le.getPrimaries(Le.workingColorSpace),Xt=E.colorSpace===hr?null:Le.getPrimaries(E.colorSpace),zt=E.colorSpace===hr||At===Xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let yt=A(E.image,!1,l.maxTextureSize);yt=we(E,yt);const Pt=c.convert(E.format,E.colorSpace),Jt=c.convert(E.type);let Ht=U(E.internalFormat,Pt,Jt,E.colorSpace,E.isVideoTexture);oe(ft,E);let Dt;const ae=E.mipmaps,G=E.isVideoTexture!==!0,Et=It.__version===void 0||vt===!0,Ut=ht.dataReady,jt=F(E,yt);if(E.isDepthTexture)Ht=C(E.format===Nl,E.type),Et&&(G?i.texStorage2D(s.TEXTURE_2D,1,Ht,yt.width,yt.height):i.texImage2D(s.TEXTURE_2D,0,Ht,yt.width,yt.height,0,Pt,Jt,null));else if(E.isDataTexture)if(ae.length>0){G&&Et&&i.texStorage2D(s.TEXTURE_2D,jt,Ht,ae[0].width,ae[0].height);for(let Mt=0,St=ae.length;Mt<St;Mt++)Dt=ae[Mt],G?Ut&&i.texSubImage2D(s.TEXTURE_2D,Mt,0,0,Dt.width,Dt.height,Pt,Jt,Dt.data):i.texImage2D(s.TEXTURE_2D,Mt,Ht,Dt.width,Dt.height,0,Pt,Jt,Dt.data);E.generateMipmaps=!1}else G?(Et&&i.texStorage2D(s.TEXTURE_2D,jt,Ht,yt.width,yt.height),Ut&&dt(E,yt,Pt,Jt)):i.texImage2D(s.TEXTURE_2D,0,Ht,yt.width,yt.height,0,Pt,Jt,yt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){G&&Et&&i.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Ht,ae[0].width,ae[0].height,yt.depth);for(let Mt=0,St=ae.length;Mt<St;Mt++)if(Dt=ae[Mt],E.format!==$n)if(Pt!==null)if(G){if(Ut)if(E.layerUpdates.size>0){const Kt=CS(Dt.width,Dt.height,E.format,E.type);for(const de of E.layerUpdates){const qe=Dt.data.subarray(de*Kt/Dt.data.BYTES_PER_ELEMENT,(de+1)*Kt/Dt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,de,Dt.width,Dt.height,1,Pt,qe)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,Dt.width,Dt.height,yt.depth,Pt,Dt.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Mt,Ht,Dt.width,Dt.height,yt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Ut&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,Dt.width,Dt.height,yt.depth,Pt,Jt,Dt.data):i.texImage3D(s.TEXTURE_2D_ARRAY,Mt,Ht,Dt.width,Dt.height,yt.depth,0,Pt,Jt,Dt.data)}else{G&&Et&&i.texStorage2D(s.TEXTURE_2D,jt,Ht,ae[0].width,ae[0].height);for(let Mt=0,St=ae.length;Mt<St;Mt++)Dt=ae[Mt],E.format!==$n?Pt!==null?G?Ut&&i.compressedTexSubImage2D(s.TEXTURE_2D,Mt,0,0,Dt.width,Dt.height,Pt,Dt.data):i.compressedTexImage2D(s.TEXTURE_2D,Mt,Ht,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Ut&&i.texSubImage2D(s.TEXTURE_2D,Mt,0,0,Dt.width,Dt.height,Pt,Jt,Dt.data):i.texImage2D(s.TEXTURE_2D,Mt,Ht,Dt.width,Dt.height,0,Pt,Jt,Dt.data)}else if(E.isDataArrayTexture)if(G){if(Et&&i.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Ht,yt.width,yt.height,yt.depth),Ut)if(E.layerUpdates.size>0){const Mt=CS(yt.width,yt.height,E.format,E.type);for(const St of E.layerUpdates){const Kt=yt.data.subarray(St*Mt/yt.data.BYTES_PER_ELEMENT,(St+1)*Mt/yt.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,St,yt.width,yt.height,1,Pt,Jt,Kt)}E.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Pt,Jt,yt.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,yt.width,yt.height,yt.depth,0,Pt,Jt,yt.data);else if(E.isData3DTexture)G?(Et&&i.texStorage3D(s.TEXTURE_3D,jt,Ht,yt.width,yt.height,yt.depth),Ut&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Pt,Jt,yt.data)):i.texImage3D(s.TEXTURE_3D,0,Ht,yt.width,yt.height,yt.depth,0,Pt,Jt,yt.data);else if(E.isFramebufferTexture){if(Et)if(G)i.texStorage2D(s.TEXTURE_2D,jt,Ht,yt.width,yt.height);else{let Mt=yt.width,St=yt.height;for(let Kt=0;Kt<jt;Kt++)i.texImage2D(s.TEXTURE_2D,Kt,Ht,Mt,St,0,Pt,Jt,null),Mt>>=1,St>>=1}}else if(ae.length>0){if(G&&Et){const Mt=Ge(ae[0]);i.texStorage2D(s.TEXTURE_2D,jt,Ht,Mt.width,Mt.height)}for(let Mt=0,St=ae.length;Mt<St;Mt++)Dt=ae[Mt],G?Ut&&i.texSubImage2D(s.TEXTURE_2D,Mt,0,0,Pt,Jt,Dt):i.texImage2D(s.TEXTURE_2D,Mt,Ht,Pt,Jt,Dt);E.generateMipmaps=!1}else if(G){if(Et){const Mt=Ge(yt);i.texStorage2D(s.TEXTURE_2D,jt,Ht,Mt.width,Mt.height)}Ut&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,Jt,yt)}else i.texImage2D(s.TEXTURE_2D,0,Ht,Pt,Jt,yt);M(E)&&y(ft),It.__version=ht.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function it(O,E,q){if(E.image.length!==6)return;const ft=he(O,E),vt=E.source;i.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+q);const ht=r.get(vt);if(vt.version!==ht.__version||ft===!0){i.activeTexture(s.TEXTURE0+q);const It=Le.getPrimaries(Le.workingColorSpace),At=E.colorSpace===hr?null:Le.getPrimaries(E.colorSpace),Xt=E.colorSpace===hr||It===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);const zt=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,Pt=[];for(let St=0;St<6;St++)!zt&&!yt?Pt[St]=A(E.image[St],!0,l.maxCubemapSize):Pt[St]=yt?E.image[St].image:E.image[St],Pt[St]=we(E,Pt[St]);const Jt=Pt[0],Ht=c.convert(E.format,E.colorSpace),Dt=c.convert(E.type),ae=U(E.internalFormat,Ht,Dt,E.colorSpace),G=E.isVideoTexture!==!0,Et=ht.__version===void 0||ft===!0,Ut=vt.dataReady;let jt=F(E,Jt);oe(s.TEXTURE_CUBE_MAP,E);let Mt;if(zt){G&&Et&&i.texStorage2D(s.TEXTURE_CUBE_MAP,jt,ae,Jt.width,Jt.height);for(let St=0;St<6;St++){Mt=Pt[St].mipmaps;for(let Kt=0;Kt<Mt.length;Kt++){const de=Mt[Kt];E.format!==$n?Ht!==null?G?Ut&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,de.width,de.height,Ht,de.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,ae,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Ut&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,de.width,de.height,Ht,Dt,de.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,ae,de.width,de.height,0,Ht,Dt,de.data)}}}else{if(Mt=E.mipmaps,G&&Et){Mt.length>0&&jt++;const St=Ge(Pt[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,jt,ae,St.width,St.height)}for(let St=0;St<6;St++)if(yt){G?Ut&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Pt[St].width,Pt[St].height,Ht,Dt,Pt[St].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ae,Pt[St].width,Pt[St].height,0,Ht,Dt,Pt[St].data);for(let Kt=0;Kt<Mt.length;Kt++){const qe=Mt[Kt].image[St].image;G?Ut&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,qe.width,qe.height,Ht,Dt,qe.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,ae,qe.width,qe.height,0,Ht,Dt,qe.data)}}else{G?Ut&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Ht,Dt,Pt[St]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ae,Ht,Dt,Pt[St]);for(let Kt=0;Kt<Mt.length;Kt++){const de=Mt[Kt];G?Ut&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,Ht,Dt,de.image[St]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,ae,Ht,Dt,de.image[St])}}}M(E)&&y(s.TEXTURE_CUBE_MAP),ht.__version=vt.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function bt(O,E,q,ft,vt,ht){const It=c.convert(q.format,q.colorSpace),At=c.convert(q.type),Xt=U(q.internalFormat,It,At,q.colorSpace),zt=r.get(E),yt=r.get(q);if(yt.__renderTarget=E,!zt.__hasExternalTextures){const Pt=Math.max(1,E.width>>ht),Jt=Math.max(1,E.height>>ht);vt===s.TEXTURE_3D||vt===s.TEXTURE_2D_ARRAY?i.texImage3D(vt,ht,Xt,Pt,Jt,E.depth,0,It,At,null):i.texImage2D(vt,ht,Xt,Pt,Jt,0,It,At,null)}i.bindFramebuffer(s.FRAMEBUFFER,O),Gt(E)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,vt,yt.__webglTexture,0,ie(E)):(vt===s.TEXTURE_2D||vt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ft,vt,yt.__webglTexture,ht),i.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(O,E,q){if(s.bindRenderbuffer(s.RENDERBUFFER,O),E.depthBuffer){const ft=E.depthTexture,vt=ft&&ft.isDepthTexture?ft.type:null,ht=C(E.stencilBuffer,vt),It=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=ie(E);Gt(E)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At,ht,E.width,E.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,At,ht,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ht,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,It,s.RENDERBUFFER,O)}else{const ft=E.textures;for(let vt=0;vt<ft.length;vt++){const ht=ft[vt],It=c.convert(ht.format,ht.colorSpace),At=c.convert(ht.type),Xt=U(ht.internalFormat,It,At,ht.colorSpace),zt=ie(E);q&&Gt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,Xt,E.width,E.height):Gt(E)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,zt,Xt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Xt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(O,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(s.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ft=r.get(E.depthTexture);ft.__renderTarget=E,(!ft.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ct(E.depthTexture,0);const vt=ft.__webglTexture,ht=ie(E);if(E.depthTexture.format===Ul)Gt(E)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,vt,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,vt,0);else if(E.depthTexture.format===Nl)Gt(E)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,vt,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Tt(O){const E=r.get(O),q=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const ft=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ft){const vt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ft.removeEventListener("dispose",vt)};ft.addEventListener("dispose",vt),E.__depthDisposeCallback=vt}E.__boundDepthTexture=ft}if(O.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const ft=O.texture.mipmaps;ft&&ft.length>0?Rt(E.__webglFramebuffer[0],O):Rt(E.__webglFramebuffer,O)}else if(q){E.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(i.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ft]),E.__webglDepthbuffer[ft]===void 0)E.__webglDepthbuffer[ft]=s.createRenderbuffer(),wt(E.__webglDepthbuffer[ft],O,!1);else{const vt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[ft];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,ht)}}else{const ft=O.texture.mipmaps;if(ft&&ft.length>0?i.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),wt(E.__webglDepthbuffer,O,!1);else{const vt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,ht)}}i.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(O,E,q){const ft=r.get(O);E!==void 0&&bt(ft.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Tt(O)}function I(O){const E=O.texture,q=r.get(O),ft=r.get(E);O.addEventListener("dispose",P);const vt=O.textures,ht=O.isWebGLCubeRenderTarget===!0,It=vt.length>1;if(It||(ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture()),ft.__version=E.version,h.memory.textures++),ht){q.__webglFramebuffer=[];for(let At=0;At<6;At++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[At]=[];for(let Xt=0;Xt<E.mipmaps.length;Xt++)q.__webglFramebuffer[At][Xt]=s.createFramebuffer()}else q.__webglFramebuffer[At]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let At=0;At<E.mipmaps.length;At++)q.__webglFramebuffer[At]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(It)for(let At=0,Xt=vt.length;At<Xt;At++){const zt=r.get(vt[At]);zt.__webglTexture===void 0&&(zt.__webglTexture=s.createTexture(),h.memory.textures++)}if(O.samples>0&&Gt(O)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let At=0;At<vt.length;At++){const Xt=vt[At];q.__webglColorRenderbuffer[At]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[At]);const zt=c.convert(Xt.format,Xt.colorSpace),yt=c.convert(Xt.type),Pt=U(Xt.internalFormat,zt,yt,Xt.colorSpace,O.isXRRenderTarget===!0),Jt=ie(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt,Pt,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,q.__webglColorRenderbuffer[At])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),wt(q.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){i.bindTexture(s.TEXTURE_CUBE_MAP,ft.__webglTexture),oe(s.TEXTURE_CUBE_MAP,E);for(let At=0;At<6;At++)if(E.mipmaps&&E.mipmaps.length>0)for(let Xt=0;Xt<E.mipmaps.length;Xt++)bt(q.__webglFramebuffer[At][Xt],O,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Xt);else bt(q.__webglFramebuffer[At],O,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);M(E)&&y(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(It){for(let At=0,Xt=vt.length;At<Xt;At++){const zt=vt[At],yt=r.get(zt);let Pt=s.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Pt=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Pt,yt.__webglTexture),oe(Pt,zt),bt(q.__webglFramebuffer,O,zt,s.COLOR_ATTACHMENT0+At,Pt,0),M(zt)&&y(Pt)}i.unbindTexture()}else{let At=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(At=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(At,ft.__webglTexture),oe(At,E),E.mipmaps&&E.mipmaps.length>0)for(let Xt=0;Xt<E.mipmaps.length;Xt++)bt(q.__webglFramebuffer[Xt],O,E,s.COLOR_ATTACHMENT0,At,Xt);else bt(q.__webglFramebuffer,O,E,s.COLOR_ATTACHMENT0,At,0);M(E)&&y(At),i.unbindTexture()}O.depthBuffer&&Tt(O)}function Pe(O){const E=O.textures;for(let q=0,ft=E.length;q<ft;q++){const vt=E[q];if(M(vt)){const ht=N(O),It=r.get(vt).__webglTexture;i.bindTexture(ht,It),y(ht),i.unbindTexture()}}}const se=[],Qt=[];function Lt(O){if(O.samples>0){if(Gt(O)===!1){const E=O.textures,q=O.width,ft=O.height;let vt=s.COLOR_BUFFER_BIT;const ht=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=r.get(O),At=E.length>1;if(At)for(let zt=0;zt<E.length;zt++)i.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Xt=O.texture.mipmaps;Xt&&Xt.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let zt=0;zt<E.length;zt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(vt|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(vt|=s.STENCIL_BUFFER_BIT)),At){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,It.__webglColorRenderbuffer[zt]);const yt=r.get(E[zt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,yt,0)}s.blitFramebuffer(0,0,q,ft,0,0,q,ft,vt,s.NEAREST),g===!0&&(se.length=0,Qt.length=0,se.push(s.COLOR_ATTACHMENT0+zt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(se.push(ht),Qt.push(ht),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Qt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),At)for(let zt=0;zt<E.length;zt++){i.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.RENDERBUFFER,It.__webglColorRenderbuffer[zt]);const yt=r.get(E[zt]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.TEXTURE_2D,yt,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&g){const E=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ie(O){return Math.min(l.maxSamples,O.samples)}function Gt(O){const E=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function le(O){const E=h.render.frame;_.get(O)!==E&&(_.set(O,E),O.update())}function we(O,E){const q=O.colorSpace,ft=O.format,vt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||q!==po&&q!==hr&&(Le.getTransfer(q)===Ye?(ft!==$n||vt!==oa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Ge(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=ot,this.resetTextureUnits=K,this.setTexture2D=ct,this.setTexture2DArray=j,this.setTexture3D=st,this.setTextureCube=Q,this.rebindTextures=qt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Gt}function cC(s,e){function i(r,l=hr){let c;const h=Le.getTransfer(l);if(r===oa)return s.UNSIGNED_BYTE;if(r===Sm)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ym)return s.UNSIGNED_SHORT_5_5_5_1;if(r===by)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Ay)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Ey)return s.BYTE;if(r===Ty)return s.SHORT;if(r===wl)return s.UNSIGNED_SHORT;if(r===vm)return s.INT;if(r===is)return s.UNSIGNED_INT;if(r===aa)return s.FLOAT;if(r===Ol)return s.HALF_FLOAT;if(r===Ry)return s.ALPHA;if(r===Cy)return s.RGB;if(r===$n)return s.RGBA;if(r===Ul)return s.DEPTH_COMPONENT;if(r===Nl)return s.DEPTH_STENCIL;if(r===wy)return s.RED;if(r===xm)return s.RED_INTEGER;if(r===Dy)return s.RG;if(r===Mm)return s.RG_INTEGER;if(r===Em)return s.RGBA_INTEGER;if(r===zc||r===Ic||r===Bc||r===Fc)if(h===Ye)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===zc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ic)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Bc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Fc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===zc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ic)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Bc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Fc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Np||r===Lp||r===Op||r===Pp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Np)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Lp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Op)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Pp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===zp||r===Ip||r===Bp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===zp||r===Ip)return h===Ye?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Bp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Fp||r===Hp||r===Gp||r===Vp||r===kp||r===Xp||r===qp||r===jp||r===Yp||r===Wp||r===Zp||r===Kp||r===Qp||r===Jp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Fp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Hp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Gp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Vp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===kp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Xp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===qp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===jp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Yp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Zp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Kp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Qp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Jp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===$p||r===tm||r===em)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===$p)return h===Ye?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===tm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===em)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===nm||r===im||r===am||r===rm)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===nm)return c.COMPRESSED_RED_RGTC1_EXT;if(r===im)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===am)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Dl?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const fC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class dC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new qy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new vr({vertexShader:fC,fragmentShader:hC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Jn(new Fl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pC extends _o{constructor(e,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",g=1,m=null,_=null,p=null,S=null,x=null,T=null;const A=typeof XRWebGLBinding<"u",M=new dC,y={},N=i.getContextAttributes();let U=null,C=null;const F=[],L=[],P=new ce;let V=null;const D=new wi;D.viewport=new ln;const w=new wi;w.viewport=new ln;const X=[D,w],K=new PT;let ot=null,pt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let it=F[tt];return it===void 0&&(it=new ap,F[tt]=it),it.getTargetRaySpace()},this.getControllerGrip=function(tt){let it=F[tt];return it===void 0&&(it=new ap,F[tt]=it),it.getGripSpace()},this.getHand=function(tt){let it=F[tt];return it===void 0&&(it=new ap,F[tt]=it),it.getHandSpace()};function ct(tt){const it=L.indexOf(tt.inputSource);if(it===-1)return;const bt=F[it];bt!==void 0&&(bt.update(tt.inputSource,tt.frame,m||h),bt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function j(){l.removeEventListener("select",ct),l.removeEventListener("selectstart",ct),l.removeEventListener("selectend",ct),l.removeEventListener("squeeze",ct),l.removeEventListener("squeezestart",ct),l.removeEventListener("squeezeend",ct),l.removeEventListener("end",j),l.removeEventListener("inputsourceschange",st);for(let tt=0;tt<F.length;tt++){const it=L[tt];it!==null&&(L[tt]=null,F[tt].disconnect(it))}ot=null,pt=null,M.reset();for(const tt in y)delete y[tt];e.setRenderTarget(U),x=null,S=null,p=null,l=null,C=null,dt.stop(),r.isPresenting=!1,e.setPixelRatio(V),e.setSize(P.width,P.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){c=tt,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){d=tt,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(tt){m=tt},this.getBaseLayer=function(){return S!==null?S:x},this.getBinding=function(){return p===null&&A&&(p=new XRWebGLBinding(l,i)),p},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(tt){if(l=tt,l!==null){if(U=e.getRenderTarget(),l.addEventListener("select",ct),l.addEventListener("selectstart",ct),l.addEventListener("selectend",ct),l.addEventListener("squeeze",ct),l.addEventListener("squeezestart",ct),l.addEventListener("squeezeend",ct),l.addEventListener("end",j),l.addEventListener("inputsourceschange",st),N.xrCompatible!==!0&&await i.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(P),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,wt=null,Rt=null;N.depth&&(Rt=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,bt=N.stencil?Nl:Ul,wt=N.stencil?Dl:is);const Tt={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:c};p=this.getBinding(),S=p.createProjectionLayer(Tt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),C=new as(S.textureWidth,S.textureHeight,{format:$n,type:oa,depthTexture:new Xy(S.textureWidth,S.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const bt={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:c};x=new XRWebGLLayer(l,i,bt),l.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),C=new as(x.framebufferWidth,x.framebufferHeight,{format:$n,type:oa,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(g),m=null,h=await l.requestReferenceSpace(d),dt.setContext(l),dt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function st(tt){for(let it=0;it<tt.removed.length;it++){const bt=tt.removed[it],wt=L.indexOf(bt);wt>=0&&(L[wt]=null,F[wt].disconnect(bt))}for(let it=0;it<tt.added.length;it++){const bt=tt.added[it];let wt=L.indexOf(bt);if(wt===-1){for(let Tt=0;Tt<F.length;Tt++)if(Tt>=L.length){L.push(bt),wt=Tt;break}else if(L[Tt]===null){L[Tt]=bt,wt=Tt;break}if(wt===-1)break}const Rt=F[wt];Rt&&Rt.connect(bt)}}const Q=new rt,_t=new rt;function xt(tt,it,bt){Q.setFromMatrixPosition(it.matrixWorld),_t.setFromMatrixPosition(bt.matrixWorld);const wt=Q.distanceTo(_t),Rt=it.projectionMatrix.elements,Tt=bt.projectionMatrix.elements,qt=Rt[14]/(Rt[10]-1),I=Rt[14]/(Rt[10]+1),Pe=(Rt[9]+1)/Rt[5],se=(Rt[9]-1)/Rt[5],Qt=(Rt[8]-1)/Rt[0],Lt=(Tt[8]+1)/Tt[0],ie=qt*Qt,Gt=qt*Lt,le=wt/(-Qt+Lt),we=le*-Qt;if(it.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(we),tt.translateZ(le),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Rt[10]===-1)tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Ge=qt+le,O=I+le,E=ie-we,q=Gt+(wt-we),ft=Pe*I/O*Ge,vt=se*I/O*Ge;tt.projectionMatrix.makePerspective(E,q,ft,vt,Ge,O),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Vt(tt,it){it===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(it.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(l===null)return;let it=tt.near,bt=tt.far;M.texture!==null&&(M.depthNear>0&&(it=M.depthNear),M.depthFar>0&&(bt=M.depthFar)),K.near=w.near=D.near=it,K.far=w.far=D.far=bt,(ot!==K.near||pt!==K.far)&&(l.updateRenderState({depthNear:K.near,depthFar:K.far}),ot=K.near,pt=K.far),K.layers.mask=tt.layers.mask|6,D.layers.mask=K.layers.mask&3,w.layers.mask=K.layers.mask&5;const wt=tt.parent,Rt=K.cameras;Vt(K,wt);for(let Tt=0;Tt<Rt.length;Tt++)Vt(Rt[Tt],wt);Rt.length===2?xt(K,D,w):K.projectionMatrix.copy(D.projectionMatrix),oe(tt,K,wt)};function oe(tt,it,bt){bt===null?tt.matrix.copy(it.matrixWorld):(tt.matrix.copy(bt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(it.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=sm*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(S===null&&x===null))return g},this.setFoveation=function(tt){g=tt,S!==null&&(S.fixedFoveation=tt),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=tt)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(K)},this.getCameraTexture=function(tt){return y[tt]};let he=null;function H(tt,it){if(_=it.getViewerPose(m||h),T=it,_!==null){const bt=_.views;x!==null&&(e.setRenderTargetFramebuffer(C,x.framebuffer),e.setRenderTarget(C));let wt=!1;bt.length!==K.cameras.length&&(K.cameras.length=0,wt=!0);for(let I=0;I<bt.length;I++){const Pe=bt[I];let se=null;if(x!==null)se=x.getViewport(Pe);else{const Lt=p.getViewSubImage(S,Pe);se=Lt.viewport,I===0&&(e.setRenderTargetTextures(C,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(C))}let Qt=X[I];Qt===void 0&&(Qt=new wi,Qt.layers.enable(I),Qt.viewport=new ln,X[I]=Qt),Qt.matrix.fromArray(Pe.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Pe.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(se.x,se.y,se.width,se.height),I===0&&(K.matrix.copy(Qt.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),wt===!0&&K.cameras.push(Qt)}const Rt=l.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){p=r.getBinding();const I=p.getDepthInformation(bt[0]);I&&I.isValid&&I.texture&&M.init(I,l.renderState)}if(Rt&&Rt.includes("camera-access")&&A){e.state.unbindTexture(),p=r.getBinding();for(let I=0;I<bt.length;I++){const Pe=bt[I].camera;if(Pe){let se=y[Pe];se||(se=new qy,y[Pe]=se);const Qt=p.getCameraImage(Pe);se.sourceTexture=Qt}}}}for(let bt=0;bt<F.length;bt++){const wt=L[bt],Rt=F[bt];wt!==null&&Rt!==void 0&&Rt.update(wt,it,m||h)}he&&he(tt,it),it.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:it}),T=null}const dt=new Wy;dt.setAnimationLoop(H),this.setAnimationLoop=function(tt){he=tt},this.dispose=function(){}}}const Wr=new la,mC=new nn;function gC(s,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function r(M,y){y.color.getRGB(M.fogColor.value,Hy(s)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,N,U,C){y.isMeshBasicMaterial||y.isMeshLambertMaterial?c(M,y):y.isMeshToonMaterial?(c(M,y),p(M,y)):y.isMeshPhongMaterial?(c(M,y),_(M,y)):y.isMeshStandardMaterial?(c(M,y),S(M,y),y.isMeshPhysicalMaterial&&x(M,y,C)):y.isMeshMatcapMaterial?(c(M,y),T(M,y)):y.isMeshDepthMaterial?c(M,y):y.isMeshDistanceMaterial?(c(M,y),A(M,y)):y.isMeshNormalMaterial?c(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?g(M,y,N,U):y.isSpriteMaterial?m(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===ei&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===ei&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const N=e.get(y),U=N.envMap,C=N.envMapRotation;U&&(M.envMap.value=U,Wr.copy(C),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),M.envMapRotation.value.setFromMatrix4(mC.makeRotationFromEuler(Wr)),M.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function g(M,y,N,U){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*N,M.scale.value=U*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function m(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function _(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function p(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function S(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function x(M,y,N){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ei&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=N.texture,M.transmissionSamplerSize.value.set(N.width,N.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,y){y.matcap&&(M.matcap.value=y.matcap)}function A(M,y){const N=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(N.matrixWorld),M.nearDistance.value=N.shadow.camera.near,M.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function _C(s,e,i,r){let l={},c={},h=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function g(N,U){const C=U.program;r.uniformBlockBinding(N,C)}function m(N,U){let C=l[N.id];C===void 0&&(T(N),C=_(N),l[N.id]=C,N.addEventListener("dispose",M));const F=U.program;r.updateUBOMapping(N,F);const L=e.render.frame;c[N.id]!==L&&(S(N),c[N.id]=L)}function _(N){const U=p();N.__bindingPointIndex=U;const C=s.createBuffer(),F=N.__size,L=N.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,F,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,U,C),C}function p(){for(let N=0;N<d;N++)if(h.indexOf(N)===-1)return h.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(N){const U=l[N.id],C=N.uniforms,F=N.__cache;s.bindBuffer(s.UNIFORM_BUFFER,U);for(let L=0,P=C.length;L<P;L++){const V=Array.isArray(C[L])?C[L]:[C[L]];for(let D=0,w=V.length;D<w;D++){const X=V[D];if(x(X,L,D,F)===!0){const K=X.__offset,ot=Array.isArray(X.value)?X.value:[X.value];let pt=0;for(let ct=0;ct<ot.length;ct++){const j=ot[ct],st=A(j);typeof j=="number"||typeof j=="boolean"?(X.__data[0]=j,s.bufferSubData(s.UNIFORM_BUFFER,K+pt,X.__data)):j.isMatrix3?(X.__data[0]=j.elements[0],X.__data[1]=j.elements[1],X.__data[2]=j.elements[2],X.__data[3]=0,X.__data[4]=j.elements[3],X.__data[5]=j.elements[4],X.__data[6]=j.elements[5],X.__data[7]=0,X.__data[8]=j.elements[6],X.__data[9]=j.elements[7],X.__data[10]=j.elements[8],X.__data[11]=0):(j.toArray(X.__data,pt),pt+=st.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,K,X.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function x(N,U,C,F){const L=N.value,P=U+"_"+C;if(F[P]===void 0)return typeof L=="number"||typeof L=="boolean"?F[P]=L:F[P]=L.clone(),!0;{const V=F[P];if(typeof L=="number"||typeof L=="boolean"){if(V!==L)return F[P]=L,!0}else if(V.equals(L)===!1)return V.copy(L),!0}return!1}function T(N){const U=N.uniforms;let C=0;const F=16;for(let P=0,V=U.length;P<V;P++){const D=Array.isArray(U[P])?U[P]:[U[P]];for(let w=0,X=D.length;w<X;w++){const K=D[w],ot=Array.isArray(K.value)?K.value:[K.value];for(let pt=0,ct=ot.length;pt<ct;pt++){const j=ot[pt],st=A(j),Q=C%F,_t=Q%st.boundary,xt=Q+_t;C+=_t,xt!==0&&F-xt<st.storage&&(C+=F-xt),K.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=C,C+=st.storage}}}const L=C%F;return L>0&&(C+=F-L),N.__size=C,N.__cache={},this}function A(N){const U={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(U.boundary=4,U.storage=4):N.isVector2?(U.boundary=8,U.storage=8):N.isVector3||N.isColor?(U.boundary=16,U.storage=12):N.isVector4?(U.boundary=16,U.storage=16):N.isMatrix3?(U.boundary=48,U.storage=48):N.isMatrix4?(U.boundary=64,U.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),U}function M(N){const U=N.target;U.removeEventListener("dispose",M);const C=h.indexOf(U.__bindingPointIndex);h.splice(C,1),s.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function y(){for(const N in l)s.deleteBuffer(l[N]);h=[],l={},c={}}return{bind:g,update:m,dispose:y}}class vC{constructor(e={}){const{canvas:i=K1(),context:r=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let x;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=r.getContextAttributes().alpha}else x=h;const T=new Uint32Array(4),A=new Int32Array(4);let M=null,y=null;const N=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let F=!1;this._outputColorSpace=di;let L=0,P=0,V=null,D=-1,w=null;const X=new ln,K=new ln;let ot=null;const pt=new Me(0);let ct=0,j=i.width,st=i.height,Q=1,_t=null,xt=null;const Vt=new ln(0,0,j,st),oe=new ln(0,0,j,st);let he=!1;const H=new Rm;let dt=!1,tt=!1;const it=new nn,bt=new rt,wt=new ln,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function qt(){return V===null?Q:1}let I=r;function Pe(R,J){return i.getContext(R,J)}try{const R={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${_m}`),i.addEventListener("webglcontextlost",Ut,!1),i.addEventListener("webglcontextrestored",jt,!1),i.addEventListener("webglcontextcreationerror",Mt,!1),I===null){const J="webgl2";if(I=Pe(J,R),I===null)throw Pe(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let se,Qt,Lt,ie,Gt,le,we,Ge,O,E,q,ft,vt,ht,It,At,Xt,zt,yt,Pt,Jt,Ht,Dt,ae;function G(){se=new CR(I),se.init(),Ht=new cC(I,se),Qt=new xR(I,se,e,Ht),Lt=new lC(I,se),Qt.reversedDepthBuffer&&S&&Lt.buffers.depth.setReversed(!0),ie=new UR(I),Gt=new Z2,le=new uC(I,se,Lt,Gt,Qt,Ht,ie),we=new ER(C),Ge=new RR(C),O=new IT(I),Dt=new SR(I,O),E=new wR(I,O,ie,Dt),q=new LR(I,E,O,ie),yt=new NR(I,Qt,le),At=new MR(Gt),ft=new W2(C,we,Ge,se,Qt,Dt,At),vt=new gC(C,Gt),ht=new Q2,It=new iC(se),zt=new vR(C,we,Ge,Lt,q,x,g),Xt=new sC(C,q,Qt),ae=new _C(I,ie,Qt,Lt),Pt=new yR(I,se,ie),Jt=new DR(I,se,ie),ie.programs=ft.programs,C.capabilities=Qt,C.extensions=se,C.properties=Gt,C.renderLists=ht,C.shadowMap=Xt,C.state=Lt,C.info=ie}G();const Et=new pC(C,I);this.xr=Et,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(j,st,!1))},this.getSize=function(R){return R.set(j,st)},this.setSize=function(R,J,lt=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=R,st=J,i.width=Math.floor(R*Q),i.height=Math.floor(J*Q),lt===!0&&(i.style.width=R+"px",i.style.height=J+"px"),this.setViewport(0,0,R,J)},this.getDrawingBufferSize=function(R){return R.set(j*Q,st*Q).floor()},this.setDrawingBufferSize=function(R,J,lt){j=R,st=J,Q=lt,i.width=Math.floor(R*lt),i.height=Math.floor(J*lt),this.setViewport(0,0,R,J)},this.getCurrentViewport=function(R){return R.copy(X)},this.getViewport=function(R){return R.copy(Vt)},this.setViewport=function(R,J,lt,ut){R.isVector4?Vt.set(R.x,R.y,R.z,R.w):Vt.set(R,J,lt,ut),Lt.viewport(X.copy(Vt).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(oe)},this.setScissor=function(R,J,lt,ut){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,J,lt,ut),Lt.scissor(K.copy(oe).multiplyScalar(Q).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){Lt.setScissorTest(he=R)},this.setOpaqueSort=function(R){_t=R},this.setTransparentSort=function(R){xt=R},this.getClearColor=function(R){return R.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(R=!0,J=!0,lt=!0){let ut=0;if(R){let $=!1;if(V!==null){const Ct=V.texture.format;$=Ct===Em||Ct===Mm||Ct===xm}if($){const Ct=V.texture.type,Bt=Ct===oa||Ct===is||Ct===wl||Ct===Dl||Ct===Sm||Ct===ym,kt=zt.getClearColor(),Nt=zt.getClearAlpha(),Wt=kt.r,re=kt.g,ee=kt.b;Bt?(T[0]=Wt,T[1]=re,T[2]=ee,T[3]=Nt,I.clearBufferuiv(I.COLOR,0,T)):(A[0]=Wt,A[1]=re,A[2]=ee,A[3]=Nt,I.clearBufferiv(I.COLOR,0,A))}else ut|=I.COLOR_BUFFER_BIT}J&&(ut|=I.DEPTH_BUFFER_BIT),lt&&(ut|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ut,!1),i.removeEventListener("webglcontextrestored",jt,!1),i.removeEventListener("webglcontextcreationerror",Mt,!1),zt.dispose(),ht.dispose(),It.dispose(),Gt.dispose(),we.dispose(),Ge.dispose(),q.dispose(),Dt.dispose(),ae.dispose(),ft.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",gn),Et.removeEventListener("sessionend",Nn),ua.stop()};function Ut(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function jt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const R=ie.autoReset,J=Xt.enabled,lt=Xt.autoUpdate,ut=Xt.needsUpdate,$=Xt.type;G(),ie.autoReset=R,Xt.enabled=J,Xt.autoUpdate=lt,Xt.needsUpdate=ut,Xt.type=$}function Mt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function St(R){const J=R.target;J.removeEventListener("dispose",St),Kt(J)}function Kt(R){de(R),Gt.remove(R)}function de(R){const J=Gt.get(R).programs;J!==void 0&&(J.forEach(function(lt){ft.releaseProgram(lt)}),R.isShaderMaterial&&ft.releaseShaderCache(R))}this.renderBufferDirect=function(R,J,lt,ut,$,Ct){J===null&&(J=Rt);const Bt=$.isMesh&&$.matrixWorld.determinant()<0,kt=Gl(R,J,lt,ut,$);Lt.setMaterial(ut,Bt);let Nt=lt.index,Wt=1;if(ut.wireframe===!0){if(Nt=E.getWireframeAttribute(lt),Nt===void 0)return;Wt=2}const re=lt.drawRange,ee=lt.attributes.position;let xe=re.start*Wt,Fe=(re.start+re.count)*Wt;Ct!==null&&(xe=Math.max(xe,Ct.start*Wt),Fe=Math.min(Fe,(Ct.start+Ct.count)*Wt)),Nt!==null?(xe=Math.max(xe,0),Fe=Math.min(Fe,Nt.count)):ee!=null&&(xe=Math.max(xe,0),Fe=Math.min(Fe,ee.count));const Je=Fe-xe;if(Je<0||Je===1/0)return;Dt.setup($,ut,kt,lt,Nt);let ze,De=Pt;if(Nt!==null&&(ze=O.get(Nt),De=Jt,De.setIndex(ze)),$.isMesh)ut.wireframe===!0?(Lt.setLineWidth(ut.wireframeLinewidth*qt()),De.setMode(I.LINES)):De.setMode(I.TRIANGLES);else if($.isLine){let ne=ut.linewidth;ne===void 0&&(ne=1),Lt.setLineWidth(ne*qt()),$.isLineSegments?De.setMode(I.LINES):$.isLineLoop?De.setMode(I.LINE_LOOP):De.setMode(I.LINE_STRIP)}else $.isPoints?De.setMode(I.POINTS):$.isSprite&&De.setMode(I.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ll("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))De.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const ne=$._multiDrawStarts,Ie=$._multiDrawCounts,ve=$._multiDrawCount,_n=Nt?O.get(Nt).bytesPerElement:1,ni=Gt.get(ut).currentProgram.getUniforms();for(let Ue=0;Ue<ve;Ue++)ni.setValue(I,"_gl_DrawID",Ue),De.render(ne[Ue]/_n,Ie[Ue])}else if($.isInstancedMesh)De.renderInstances(xe,Je,$.count);else if(lt.isInstancedBufferGeometry){const ne=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Ie=Math.min(lt.instanceCount,ne);De.renderInstances(xe,Je,Ie)}else De.render(xe,Je)};function qe(R,J,lt){R.transparent===!0&&R.side===Vi&&R.forceSinglePass===!1?(R.side=ei,R.needsUpdate=!0,gi(R,J,lt),R.side=_r,R.needsUpdate=!0,gi(R,J,lt),R.side=Vi):gi(R,J,lt)}this.compile=function(R,J,lt=null){lt===null&&(lt=R),y=It.get(lt),y.init(J),U.push(y),lt.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),R!==lt&&R.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const ut=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Ct=$.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){const kt=Ct[Bt];qe(kt,lt,$),ut.add(kt)}else qe(Ct,lt,$),ut.add(Ct)}),y=U.pop(),ut},this.compileAsync=function(R,J,lt=null){const ut=this.compile(R,J,lt);return new Promise($=>{function Ct(){if(ut.forEach(function(Bt){Gt.get(Bt).currentProgram.isReady()&&ut.delete(Bt)}),ut.size===0){$(R);return}setTimeout(Ct,10)}se.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let be=null;function tn(R){be&&be(R)}function gn(){ua.stop()}function Nn(){ua.start()}const ua=new Wy;ua.setAnimationLoop(tn),typeof self<"u"&&ua.setContext(self),this.setAnimationLoop=function(R){be=R,Et.setAnimationLoop(R),R===null?ua.stop():ua.start()},Et.addEventListener("sessionstart",gn),Et.addEventListener("sessionend",Nn),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(J),J=Et.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,J,V),y=It.get(R,U.length),y.init(J),U.push(y),it.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H.setFromProjectionMatrix(it,ra,J.reversedDepth),tt=this.localClippingEnabled,dt=At.init(this.clippingPlanes,tt),M=ht.get(R,N.length),M.init(),N.push(M),Et.enabled===!0&&Et.isPresenting===!0){const Ct=C.xr.getDepthSensingMesh();Ct!==null&&yo(Ct,J,-1/0,C.sortObjects)}yo(R,J,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(_t,xt),Tt=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Tt&&zt.addToRenderList(M,R),this.info.render.frame++,dt===!0&&At.beginShadows();const lt=y.state.shadowsArray;Xt.render(lt,R,J),dt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=M.opaque,$=M.transmissive;if(y.setupLights(),J.isArrayCamera){const Ct=J.cameras;if($.length>0)for(let Bt=0,kt=Ct.length;Bt<kt;Bt++){const Nt=Ct[Bt];Sr(ut,$,R,Nt)}Tt&&zt.render(R);for(let Bt=0,kt=Ct.length;Bt<kt;Bt++){const Nt=Ct[Bt];Hl(M,R,Nt,Nt.viewport)}}else $.length>0&&Sr(ut,$,R,J),Tt&&zt.render(R),Hl(M,R,J);V!==null&&P===0&&(le.updateMultisampleRenderTarget(V),le.updateRenderTargetMipmap(V)),R.isScene===!0&&R.onAfterRender(C,R,J),Dt.resetDefaultState(),D=-1,w=null,U.pop(),U.length>0?(y=U[U.length-1],dt===!0&&At.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,N.pop(),N.length>0?M=N[N.length-1]:M=null};function yo(R,J,lt,ut){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||H.intersectsSprite(R)){ut&&wt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(it);const Bt=q.update(R),kt=R.material;kt.visible&&M.push(R,Bt,kt,lt,wt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||H.intersectsObject(R))){const Bt=q.update(R),kt=R.material;if(ut&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),wt.copy(R.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),wt.copy(Bt.boundingSphere.center)),wt.applyMatrix4(R.matrixWorld).applyMatrix4(it)),Array.isArray(kt)){const Nt=Bt.groups;for(let Wt=0,re=Nt.length;Wt<re;Wt++){const ee=Nt[Wt],xe=kt[ee.materialIndex];xe&&xe.visible&&M.push(R,Bt,xe,lt,wt.z,ee)}}else kt.visible&&M.push(R,Bt,kt,lt,wt.z,null)}}const Ct=R.children;for(let Bt=0,kt=Ct.length;Bt<kt;Bt++)yo(Ct[Bt],J,lt,ut)}function Hl(R,J,lt,ut){const $=R.opaque,Ct=R.transmissive,Bt=R.transparent;y.setupLightsView(lt),dt===!0&&At.setGlobalState(C.clippingPlanes,lt),ut&&Lt.viewport(X.copy(ut)),$.length>0&&ca($,J,lt),Ct.length>0&&ca(Ct,J,lt),Bt.length>0&&ca(Bt,J,lt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Sr(R,J,lt,ut){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ut.id]===void 0&&(y.state.transmissionRenderTarget[ut.id]=new as(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Ol:oa,minFilter:dr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const Ct=y.state.transmissionRenderTarget[ut.id],Bt=ut.viewport||X;Ct.setSize(Bt.z*C.transmissionResolutionScale,Bt.w*C.transmissionResolutionScale);const kt=C.getRenderTarget(),Nt=C.getActiveCubeFace(),Wt=C.getActiveMipmapLevel();C.setRenderTarget(Ct),C.getClearColor(pt),ct=C.getClearAlpha(),ct<1&&C.setClearColor(16777215,.5),C.clear(),Tt&&zt.render(lt);const re=C.toneMapping;C.toneMapping=gr;const ee=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),y.setupLightsView(ut),dt===!0&&At.setGlobalState(C.clippingPlanes,ut),ca(R,lt,ut),le.updateMultisampleRenderTarget(Ct),le.updateRenderTargetMipmap(Ct),se.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Fe=0,Je=J.length;Fe<Je;Fe++){const ze=J[Fe],De=ze.object,ne=ze.geometry,Ie=ze.material,ve=ze.group;if(Ie.side===Vi&&De.layers.test(ut.layers)){const _n=Ie.side;Ie.side=ei,Ie.needsUpdate=!0,yr(De,lt,ut,ne,Ie,ve),Ie.side=_n,Ie.needsUpdate=!0,xe=!0}}xe===!0&&(le.updateMultisampleRenderTarget(Ct),le.updateRenderTargetMipmap(Ct))}C.setRenderTarget(kt,Nt,Wt),C.setClearColor(pt,ct),ee!==void 0&&(ut.viewport=ee),C.toneMapping=re}function ca(R,J,lt){const ut=J.isScene===!0?J.overrideMaterial:null;for(let $=0,Ct=R.length;$<Ct;$++){const Bt=R[$],kt=Bt.object,Nt=Bt.geometry,Wt=Bt.group;let re=Bt.material;re.allowOverride===!0&&ut!==null&&(re=ut),kt.layers.test(lt.layers)&&yr(kt,J,lt,Nt,re,Wt)}}function yr(R,J,lt,ut,$,Ct){R.onBeforeRender(C,J,lt,ut,$,Ct),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(C,J,lt,ut,R,Ct),$.transparent===!0&&$.side===Vi&&$.forceSinglePass===!1?($.side=ei,$.needsUpdate=!0,C.renderBufferDirect(lt,J,ut,$,R,Ct),$.side=_r,$.needsUpdate=!0,C.renderBufferDirect(lt,J,ut,$,R,Ct),$.side=Vi):C.renderBufferDirect(lt,J,ut,$,R,Ct),R.onAfterRender(C,J,lt,ut,$,Ct)}function gi(R,J,lt){J.isScene!==!0&&(J=Rt);const ut=Gt.get(R),$=y.state.lights,Ct=y.state.shadowsArray,Bt=$.state.version,kt=ft.getParameters(R,$.state,Ct,J,lt),Nt=ft.getProgramCacheKey(kt);let Wt=ut.programs;ut.environment=R.isMeshStandardMaterial?J.environment:null,ut.fog=J.fog,ut.envMap=(R.isMeshStandardMaterial?Ge:we).get(R.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",St),Wt=new Map,ut.programs=Wt);let re=Wt.get(Nt);if(re!==void 0){if(ut.currentProgram===re&&ut.lightsStateVersion===Bt)return Na(R,kt),re}else kt.uniforms=ft.getUniforms(R),R.onBeforeCompile(kt,C),re=ft.acquireProgram(kt,Nt),Wt.set(Nt,re),ut.uniforms=kt.uniforms;const ee=ut.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ee.clippingPlanes=At.uniform),Na(R,kt),ut.needsLights=Vl(R),ut.lightsStateVersion=Bt,ut.needsLights&&(ee.ambientLightColor.value=$.state.ambient,ee.lightProbe.value=$.state.probe,ee.directionalLights.value=$.state.directional,ee.directionalLightShadows.value=$.state.directionalShadow,ee.spotLights.value=$.state.spot,ee.spotLightShadows.value=$.state.spotShadow,ee.rectAreaLights.value=$.state.rectArea,ee.ltc_1.value=$.state.rectAreaLTC1,ee.ltc_2.value=$.state.rectAreaLTC2,ee.pointLights.value=$.state.point,ee.pointLightShadows.value=$.state.pointShadow,ee.hemisphereLights.value=$.state.hemi,ee.directionalShadowMap.value=$.state.directionalShadowMap,ee.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ee.spotShadowMap.value=$.state.spotShadowMap,ee.spotLightMatrix.value=$.state.spotLightMatrix,ee.spotLightMap.value=$.state.spotLightMap,ee.pointShadowMap.value=$.state.pointShadowMap,ee.pointShadowMatrix.value=$.state.pointShadowMatrix),ut.currentProgram=re,ut.uniformsList=null,re}function xr(R){if(R.uniformsList===null){const J=R.currentProgram.getUniforms();R.uniformsList=Gc.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function Na(R,J){const lt=Gt.get(R);lt.outputColorSpace=J.outputColorSpace,lt.batching=J.batching,lt.batchingColor=J.batchingColor,lt.instancing=J.instancing,lt.instancingColor=J.instancingColor,lt.instancingMorph=J.instancingMorph,lt.skinning=J.skinning,lt.morphTargets=J.morphTargets,lt.morphNormals=J.morphNormals,lt.morphColors=J.morphColors,lt.morphTargetsCount=J.morphTargetsCount,lt.numClippingPlanes=J.numClippingPlanes,lt.numIntersection=J.numClipIntersection,lt.vertexAlphas=J.vertexAlphas,lt.vertexTangents=J.vertexTangents,lt.toneMapping=J.toneMapping}function Gl(R,J,lt,ut,$){J.isScene!==!0&&(J=Rt),le.resetTextureUnits();const Ct=J.fog,Bt=ut.isMeshStandardMaterial?J.environment:null,kt=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:po,Nt=(ut.isMeshStandardMaterial?Ge:we).get(ut.envMap||Bt),Wt=ut.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,re=!!lt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),ee=!!lt.morphAttributes.position,xe=!!lt.morphAttributes.normal,Fe=!!lt.morphAttributes.color;let Je=gr;ut.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Je=C.toneMapping);const ze=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,De=ze!==void 0?ze.length:0,ne=Gt.get(ut),Ie=y.state.lights;if(dt===!0&&(tt===!0||R!==w)){const an=R===w&&ut.id===D;At.setState(ut,R,an)}let ve=!1;ut.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Ie.state.version||ne.outputColorSpace!==kt||$.isBatchedMesh&&ne.batching===!1||!$.isBatchedMesh&&ne.batching===!0||$.isBatchedMesh&&ne.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&ne.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&ne.instancing===!1||!$.isInstancedMesh&&ne.instancing===!0||$.isSkinnedMesh&&ne.skinning===!1||!$.isSkinnedMesh&&ne.skinning===!0||$.isInstancedMesh&&ne.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ne.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ne.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ne.instancingMorph===!1&&$.morphTexture!==null||ne.envMap!==Nt||ut.fog===!0&&ne.fog!==Ct||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==At.numPlanes||ne.numIntersection!==At.numIntersection)||ne.vertexAlphas!==Wt||ne.vertexTangents!==re||ne.morphTargets!==ee||ne.morphNormals!==xe||ne.morphColors!==Fe||ne.toneMapping!==Je||ne.morphTargetsCount!==De)&&(ve=!0):(ve=!0,ne.__version=ut.version);let _n=ne.currentProgram;ve===!0&&(_n=gi(ut,J,$));let ni=!1,Ue=!1,La=!1;const Ze=_n.getUniforms(),Bn=ne.uniforms;if(Lt.useProgram(_n.program)&&(ni=!0,Ue=!0,La=!0),ut.id!==D&&(D=ut.id,Ue=!0),ni||w!==R){Lt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ze.setValue(I,"projectionMatrix",R.projectionMatrix),Ze.setValue(I,"viewMatrix",R.matrixWorldInverse);const Ln=Ze.map.cameraPosition;Ln!==void 0&&Ln.setValue(I,bt.setFromMatrixPosition(R.matrixWorld)),Qt.logarithmicDepthBuffer&&Ze.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Ze.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Ue=!0,La=!0)}if($.isSkinnedMesh){Ze.setOptional(I,$,"bindMatrix"),Ze.setOptional(I,$,"bindMatrixInverse");const an=$.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ze.setValue(I,"boneTexture",an.boneTexture,le))}$.isBatchedMesh&&(Ze.setOptional(I,$,"batchingTexture"),Ze.setValue(I,"batchingTexture",$._matricesTexture,le),Ze.setOptional(I,$,"batchingIdTexture"),Ze.setValue(I,"batchingIdTexture",$._indirectTexture,le),Ze.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&Ze.setValue(I,"batchingColorTexture",$._colorsTexture,le));const cn=lt.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&yt.update($,lt,_n),(Ue||ne.receiveShadow!==$.receiveShadow)&&(ne.receiveShadow=$.receiveShadow,Ze.setValue(I,"receiveShadow",$.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Bn.envMap.value=Nt,Bn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&J.environment!==null&&(Bn.envMapIntensity.value=J.environmentIntensity),Ue&&(Ze.setValue(I,"toneMappingExposure",C.toneMappingExposure),ne.needsLights&&nf(Bn,La),Ct&&ut.fog===!0&&vt.refreshFogUniforms(Bn,Ct),vt.refreshMaterialUniforms(Bn,ut,Q,st,y.state.transmissionRenderTarget[R.id]),Gc.upload(I,xr(ne),Bn,le)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Gc.upload(I,xr(ne),Bn,le),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Ze.setValue(I,"center",$.center),Ze.setValue(I,"modelViewMatrix",$.modelViewMatrix),Ze.setValue(I,"normalMatrix",$.normalMatrix),Ze.setValue(I,"modelMatrix",$.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const an=ut.uniformsGroups;for(let Ln=0,rs=an.length;Ln<rs;Ln++){const qi=an[Ln];ae.update(qi,_n),ae.bind(qi,_n)}}return _n}function nf(R,J){R.ambientLightColor.needsUpdate=J,R.lightProbe.needsUpdate=J,R.directionalLights.needsUpdate=J,R.directionalLightShadows.needsUpdate=J,R.pointLights.needsUpdate=J,R.pointLightShadows.needsUpdate=J,R.spotLights.needsUpdate=J,R.spotLightShadows.needsUpdate=J,R.rectAreaLights.needsUpdate=J,R.hemisphereLights.needsUpdate=J}function Vl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,J,lt){const ut=Gt.get(R);ut.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Gt.get(R.texture).__webglTexture=J,Gt.get(R.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:lt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,J){const lt=Gt.get(R);lt.__webglFramebuffer=J,lt.__useDefaultFramebuffer=J===void 0};const xo=I.createFramebuffer();this.setRenderTarget=function(R,J=0,lt=0){V=R,L=J,P=lt;let ut=!0,$=null,Ct=!1,Bt=!1;if(R){const Nt=Gt.get(R);if(Nt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(I.FRAMEBUFFER,null),ut=!1;else if(Nt.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(Nt.__hasExternalTextures)le.rebindTextures(R,Gt.get(R.texture).__webglTexture,Gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ee=R.depthTexture;if(Nt.__boundDepthTexture!==ee){if(ee!==null&&Gt.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}const Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Bt=!0);const re=Gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(re[J])?$=re[J][lt]:$=re[J],Ct=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?$=Gt.get(R).__webglMultisampledFramebuffer:Array.isArray(re)?$=re[lt]:$=re,X.copy(R.viewport),K.copy(R.scissor),ot=R.scissorTest}else X.copy(Vt).multiplyScalar(Q).floor(),K.copy(oe).multiplyScalar(Q).floor(),ot=he;if(lt!==0&&($=xo),Lt.bindFramebuffer(I.FRAMEBUFFER,$)&&ut&&Lt.drawBuffers(R,$),Lt.viewport(X),Lt.scissor(K),Lt.setScissorTest(ot),Ct){const Nt=Gt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+J,Nt.__webglTexture,lt)}else if(Bt){const Nt=J;for(let Wt=0;Wt<R.textures.length;Wt++){const re=Gt.get(R.textures[Wt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Wt,re.__webglTexture,lt,Nt)}}else if(R!==null&&lt!==0){const Nt=Gt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Nt.__webglTexture,lt)}D=-1},this.readRenderTargetPixels=function(R,J,lt,ut,$,Ct,Bt,kt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt]),Nt){Lt.bindFramebuffer(I.FRAMEBUFFER,Nt);try{const Wt=R.textures[kt],re=Wt.format,ee=Wt.type;if(!Qt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=R.width-ut&&lt>=0&&lt<=R.height-$&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+kt),I.readPixels(J,lt,ut,$,Ht.convert(re),Ht.convert(ee),Ct))}finally{const Wt=V!==null?Gt.get(V).__webglFramebuffer:null;Lt.bindFramebuffer(I.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,J,lt,ut,$,Ct,Bt,kt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt]),Nt)if(J>=0&&J<=R.width-ut&&lt>=0&&lt<=R.height-$){Lt.bindFramebuffer(I.FRAMEBUFFER,Nt);const Wt=R.textures[kt],re=Wt.format,ee=Wt.type;if(!Qt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,xe),I.bufferData(I.PIXEL_PACK_BUFFER,Ct.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+kt),I.readPixels(J,lt,ut,$,Ht.convert(re),Ht.convert(ee),0);const Fe=V!==null?Gt.get(V).__webglFramebuffer:null;Lt.bindFramebuffer(I.FRAMEBUFFER,Fe);const Je=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Q1(I,Je,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,xe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ct),I.deleteBuffer(xe),I.deleteSync(Je),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,J=null,lt=0){const ut=Math.pow(2,-lt),$=Math.floor(R.image.width*ut),Ct=Math.floor(R.image.height*ut),Bt=J!==null?J.x:0,kt=J!==null?J.y:0;le.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,lt,0,0,Bt,kt,$,Ct),Lt.unbindTexture()};const Mr=I.createFramebuffer(),af=I.createFramebuffer();this.copyTextureToTexture=function(R,J,lt=null,ut=null,$=0,Ct=null){Ct===null&&($!==0?(Ll("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=$,$=0):Ct=0);let Bt,kt,Nt,Wt,re,ee,xe,Fe,Je;const ze=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(lt!==null)Bt=lt.max.x-lt.min.x,kt=lt.max.y-lt.min.y,Nt=lt.isBox3?lt.max.z-lt.min.z:1,Wt=lt.min.x,re=lt.min.y,ee=lt.isBox3?lt.min.z:0;else{const cn=Math.pow(2,-$);Bt=Math.floor(ze.width*cn),kt=Math.floor(ze.height*cn),R.isDataArrayTexture?Nt=ze.depth:R.isData3DTexture?Nt=Math.floor(ze.depth*cn):Nt=1,Wt=0,re=0,ee=0}ut!==null?(xe=ut.x,Fe=ut.y,Je=ut.z):(xe=0,Fe=0,Je=0);const De=Ht.convert(J.format),ne=Ht.convert(J.type);let Ie;J.isData3DTexture?(le.setTexture3D(J,0),Ie=I.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(le.setTexture2DArray(J,0),Ie=I.TEXTURE_2D_ARRAY):(le.setTexture2D(J,0),Ie=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,J.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,J.unpackAlignment);const ve=I.getParameter(I.UNPACK_ROW_LENGTH),_n=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ni=I.getParameter(I.UNPACK_SKIP_PIXELS),Ue=I.getParameter(I.UNPACK_SKIP_ROWS),La=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ze.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ze.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Wt),I.pixelStorei(I.UNPACK_SKIP_ROWS,re),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ee);const Ze=R.isDataArrayTexture||R.isData3DTexture,Bn=J.isDataArrayTexture||J.isData3DTexture;if(R.isDepthTexture){const cn=Gt.get(R),an=Gt.get(J),Ln=Gt.get(cn.__renderTarget),rs=Gt.get(an.__renderTarget);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let qi=0;qi<Nt;qi++)Ze&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.get(R).__webglTexture,$,ee+qi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.get(J).__webglTexture,Ct,Je+qi)),I.blitFramebuffer(Wt,re,Bt,kt,xe,Fe,Bt,kt,I.DEPTH_BUFFER_BIT,I.NEAREST);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Gt.has(R)){const cn=Gt.get(R),an=Gt.get(J);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,Mr),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,af);for(let Ln=0;Ln<Nt;Ln++)Ze?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,cn.__webglTexture,$,ee+Ln):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,cn.__webglTexture,$),Bn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,Ct,Je+Ln):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,Ct),$!==0?I.blitFramebuffer(Wt,re,Bt,kt,xe,Fe,Bt,kt,I.COLOR_BUFFER_BIT,I.NEAREST):Bn?I.copyTexSubImage3D(Ie,Ct,xe,Fe,Je+Ln,Wt,re,Bt,kt):I.copyTexSubImage2D(Ie,Ct,xe,Fe,Wt,re,Bt,kt);Lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Bn?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Ie,Ct,xe,Fe,Je,Bt,kt,Nt,De,ne,ze.data):J.isCompressedArrayTexture?I.compressedTexSubImage3D(Ie,Ct,xe,Fe,Je,Bt,kt,Nt,De,ze.data):I.texSubImage3D(Ie,Ct,xe,Fe,Je,Bt,kt,Nt,De,ne,ze):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ct,xe,Fe,Bt,kt,De,ne,ze.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ct,xe,Fe,ze.width,ze.height,De,ze.data):I.texSubImage2D(I.TEXTURE_2D,Ct,xe,Fe,Bt,kt,De,ne,ze);I.pixelStorei(I.UNPACK_ROW_LENGTH,ve),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_n),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ni),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ue),I.pixelStorei(I.UNPACK_SKIP_IMAGES,La),Ct===0&&J.generateMipmaps&&I.generateMipmap(Ie),Lt.unbindTexture()},this.initRenderTarget=function(R){Gt.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),Lt.unbindTexture()},this.resetState=function(){L=0,P=0,V=null,Lt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}const yl=on/100,SC=yl+.135,cm=(s,e,i)=>Math.max(e,Math.min(i,s)),$r=s=>{const e=Math.sin(s*127.1+311.7)*43758.5453;return e-Math.floor(e)};function dp(s,e,i){return gm(s.layers.find(r=>e<=r.end)??s.layers.at(-1),e,i)}function yC(s,e=96){return new $c(s.map(([i,r])=>new ce(i,r)),e)}function xC(s){const r=new Float32Array(131072);for(let d=0;d<128;d++)for(let g=0;g<256;g++){const m=g/256,_=d/128,p=(y,N,U,C)=>Math.exp(-Math.pow((m-y)/U,8)-Math.pow((_-N)/C,8)),S=p(.22,.37,.075,.22)*5.5,x=p(.72,.4,.025,.27)*3,T=p(.48,.12,.19,.075)*2,A=.22+.2*Math.sin(_*Math.PI)+S+x+T,M=4*(d*256+g);r[M]=A*1.04,r[M+1]=A,r[M+2]=A*.95,r[M+3]=1}const l=new Am(r,256,128,$n,aa);l.mapping=qc,l.needsUpdate=!0;const c=new lm(s),h=c.fromEquirectangular(l);return l.dispose(),c.dispose(),h}function MC(){const e=new Uint8Array(65536);for(let r=0;r<16384;r++){const l=cm(170+$r(r)*75-($r(r+812)<.035?60:0),0,255);e.set([l,l,l,255],r*4)}const i=new Am(e,128,128,$n);return i.wrapS=i.wrapT=jc,i.repeat.set(3,2),i.magFilter=Xi,i.minFilter=dr,i.generateMipmaps=!0,i.needsUpdate=!0,i}function EC(){const e=new Uint8Array(65536);for(let r=0;r<128;r++)for(let l=0;l<128;l++){const c=Math.hypot((l+.5)/128*2-1,(r+.5)/128*2-1),h=Math.max(0,Math.exp(-c*c*5.2)-Math.exp(-5.2));e.set([38,29,25,Math.round(h*150)],4*(r*128+l))}const i=new Am(e,128,128,$n);return i.needsUpdate=!0,i}function TC(s,e){return s==="low"?{fps:30,ratio:1,transmission:.35,particles:64}:s==="high"?{fps:60,ratio:2,transmission:.8,particles:180}:s==="balanced"?{fps:45,ratio:1.35,transmission:.5,particles:100}:e?{fps:30,ratio:1,transmission:.4,particles:72}:{fps:45,ratio:1.45,transmission:.6,particles:120}}function bC(s,e,i){const r=new vC({canvas:s,alpha:!1,antialias:!0,powerPreference:"low-power"});r.outputColorSpace=di,r.toneMapping=xy,r.toneMappingExposure=1.15;const l=new MT,c=new wi(32,1,.1,80),h=xC(r);l.environment=h.texture,l.environmentIntensity=.85;const d=new ro;l.add(d);const g=new ro;d.add(g);const m=MC(),_=new Hc({color:15326928,roughness:.72,metalness:0,bumpMap:m,bumpScale:.012}),p=new CT([new ce(0,-.17),new ce(.65,-.17),new ce(.85,-.13),new ce(.92,-.05),new ce(.93,.04),new ce(.88,.14),new ce(.76,.19),new ce(.45,.21),new ce(0,.21)]),S=new $c(p.getPoints(56),96);for(const E of[-1,1]){const q=new Jn(S,_);q.position.y=E*SC,q.rotation.z=E===1?Math.PI:0,d.add(q)}const x=[];for(let E=0;E<=174;E++){const q=-yl+2*yl*E/174;x.push([Di(Math.abs(q)*100)/100+.028,q])}const T=yC(x),A=new wT({color:16777215,metalness:0,roughness:.075,transmission:1,thickness:.075,ior:1.46,envMapIntensity:1.15,side:Vi}),M=new Jn(T,A);d.add(M);const y=56,N=72;function U(){const E=new Float32Array((y+1)*(N+1)*3),q=new Float32Array(E.length),ft=[];for(let At=0;At<y;At++)for(let Xt=0;Xt<N;Xt++){const zt=At*(N+1)+Xt,yt=zt+N+1;ft.push(zt,yt,zt+1,yt,yt+1,zt+1)}const vt=new Ni;vt.setAttribute("position",new ti(E,3).setUsage(hc)),vt.setAttribute("color",new ti(q,3).setUsage(hc)),vt.setIndex(ft);const ht=new Hc({vertexColors:!0,roughness:.95,metalness:0,side:Vi,bumpMap:m,bumpScale:.004}),It=new Jn(vt,ht);return It.frustumCulled=!1,g.add(It),{mesh:It,geo:vt,pos:E,colors:q}}const C=U(),F=U(),L=new Me;function P(E,q,ft,vt){const ht=pr(ft?q:1-q,ft);if(E.mesh.visible=ht>.001,!E.mesh.visible)return;const It=ht/100;for(let At=0;At<=y;At++){const Xt=At/y,zt=Xt*It,yt=ft?Math.min(Di(on-zt*100)/100,(It-zt)/ns):Di(zt*100)/100,Pt=ft?-yl+zt:zt,Jt=ft?Xc(zt*100+ns*yt*100,!0):q+(1-q)*Xc(zt*100,!1);for(let Ht=0;Ht<=N;Ht++){const Dt=Ht/N*Math.PI*2,ae=(At*(N+1)+Ht)*3,G=$r(At*79+Ht%N),Et=Math.max(0,yt-.004+G*.003);E.pos[ae]=Math.cos(Dt)*Et,E.pos[ae+1]=Pt,E.pos[ae+2]=Math.sin(Dt)*Et,L.set(dp(vt,Jt,G)).multiplyScalar(.88+G*.23),E.colors[ae]=L.r,E.colors[ae+1]=L.g,E.colors[ae+2]=L.b}}E.geo.attributes.position.needsUpdate=!0,E.geo.attributes.color.needsUpdate=!0,E.geo.computeVertexNormals()}const V=new Cm(1,72);V.rotateX(-Math.PI/2);const D=new Hc({roughness:1,bumpMap:m,bumpScale:.006}),w=new Jn(V,D);g.add(w);const X=180,K=new Float32Array(X*3),ot=new Float32Array(X*3),pt=new Ni;pt.setAttribute("position",new ti(K,3).setUsage(hc)),pt.setAttribute("color",new ti(ot,3).setUsage(hc));const ct=new ky({size:.013,vertexColors:!0,sizeAttenuation:!0}),j=new AT(pt,ct);j.frustumCulled=!1,g.add(j);const st=EC(),Q=new bm({map:st,transparent:!0,depthWrite:!1,opacity:.8}),_t=new Jn(new Fl(3.2,2.1),Q);_t.rotation.x=-Math.PI/2,_t.position.set(.13,-2.14,-.12),l.add(_t);const xt=new RS(16773342,2.15);xt.position.set(-3,6,5),l.add(xt);const Vt=new RS(14477823,.65);Vt.position.set(4,1,-3),l.add(Vt),l.add(new NT(16777215,9009514,.8));let oe=null;try{oe=localStorage.getItem(e().storageKey)}catch{}let he=vy(oe),H=null,dt=-1,tt=e().flip,it=-1e4,bt=0,wt=0,Rt=0,Tt=0,qt=!1,I=!1,Pe=null,se="",Qt=0,Lt=0,ie=0,Gt=0;function le(E){if(wt=0,I||document.hidden)return;const q=e(),ft=TC(q.quality,qt);q.flip!==tt&&(tt=q.flip,it=E,bt=1-q.progress());const ht=!q.reduced&&E-it<760,It=1e3/ft.fps;if((q.running||ht)&&Rt&&E-Rt<It-2){wt=requestAnimationFrame(le);return}const At=performance.now(),Xt=Rt?E-Rt:It;Rt=E;const zt=cm(q.progress(),0,1);if(he=_y(he,q.cycle,q.flip,zt,mm(q.sand,q.duration)),he!==H)try{localStorage.setItem(q.storageKey,JSON.stringify(he))}catch{}const yt=ht?cm((E-it)/760,0,1):1,Pt=yt*yt*(3-2*yt);d.rotation.z=ht?Math.PI*Pt:0;const Jt=yt<.5?bt:zt;if(g.rotation.z=yt>=.5&&yt<1?Math.PI:0,H!==he||Math.abs(Jt-dt)>25e-5||ht||E-Gt>1e3&&q.running){P(C,Jt,!1,he),P(F,Jt,!0,he);const G=pr(1-Jt,!1);w.visible=G>.001,w.scale.setScalar(Math.max(.001,Di(G)/100)),w.position.y=G/100,D.color.set(dp(he,1,.5)),dt=Jt,H=he,Gt=E}if(j.visible=q.running&&!q.reduced&&!ht&&zt<1,j.visible){const G=yl-pr(zt,!0)/100;pt.setDrawRange(0,ft.particles);for(let Et=0;Et<ft.particles;Et++){const Ut=($r(Et)+E*.0018)%1,jt=Ut*Ut,Mt=Et*3;K[Mt]=($r(Et+31)-.5)*(.012+.026*jt),K[Mt+1]=-G*jt,K[Mt+2]=($r(Et+77)-.5)*.025,L.set(dp(he,zt,$r(Et+4))),ot[Mt]=L.r,ot[Mt+1]=L.g,ot[Mt+2]=L.b}pt.attributes.position.needsUpdate=!0,pt.attributes.color.needsUpdate=!0}Pe!==q.dark&&(Pe=q.dark,l.background=new Me(q.dark?1843486:16316144),_.color.set(q.dark?4737354:15326928),Q.opacity=q.dark?.55:.85);const Ht=s.clientWidth,Dt=s.clientHeight;if(!Ht||!Dt)return;const ae=Math.min(ft.ratio,py(q.quality==="high"?"high":"auto",devicePixelRatio,ft.ratio,Ht,Dt));if(Ht!==Qt||Dt!==Lt||ae!==ie){Qt=Ht,Lt=Dt,ie=ae,r.setPixelRatio(ae),r.setSize(Ht,Dt,!1),c.aspect=Ht/Dt;const G=8.55*Math.max(1,.53/c.aspect);c.position.set(0,.7,G),c.lookAt(0,-.04,0),c.updateProjectionMatrix()}se!==q.quality+qt&&(se=q.quality+qt,r.transmissionResolutionScale=ft.transmission),r.render(l,c),q.quality==="auto"&&q.running&&!ht&&!qt&&(Tt=performance.now()-At>22||Xt>42?Tt+1:Math.max(0,Tt-1),Tt>24&&(qt=!0)),(q.running||ht)&&(wt=requestAnimationFrame(le))}function we(){cancelAnimationFrame(wt),Rt=0,!I&&!document.hidden&&(wt=requestAnimationFrame(le))}function Ge(E){E.preventDefault(),i()}const O=new ResizeObserver(we);return O.observe(s),document.addEventListener("visibilitychange",we),s.addEventListener("webglcontextlost",Ge),we(),{wake:we,dispose(){I=!0,cancelAnimationFrame(wt),O.disconnect(),document.removeEventListener("visibilitychange",we),s.removeEventListener("webglcontextlost",Ge),l.traverse(E=>{E.geometry&&E.geometry.dispose(),E.material&&E.material.dispose()}),h.dispose(),m.dispose(),st.dispose(),r.dispose()}}}function AC(s){const e=$t.useRef(null),i=$t.useRef(s);i.current=s;const[r,l]=$t.useState(!1),c=$t.useRef(()=>{});return $t.useEffect(()=>{if(r)return;let h;try{h=bC(e.current,()=>i.current,()=>l(!0)),c.current=h.wake}catch{l(!0)}return()=>{c.current=()=>{},h?.dispose()}},[r,s.storageKey]),$t.useEffect(()=>c.current(),[s.sand,s.running,s.flip,s.cycle,s.dark,s.quality,s.reduced]),r?B.jsx(l1,{...s,style:"ceramic"}):B.jsx("canvas",{ref:e,style:{width:"100%",height:"100%",display:"block"},"aria-hidden":"true"})}const JS=1500,RC=6e3*60-1,$y={sand:{mode:"solid",solid:"#d9a34b",gradient:["#ffe1a0","#c98d4b"],mix:["#ffe1a0","#c98d4b","#876443"],speed:1,rainbow:"cycle"},theme:"system",quality:"auto",motion:"system",custom:[],chime:!1};function ef(s){return typeof s=="number"&&Number.isInteger(s)&&s>0&&s<=RC}function Kc(s){return typeof s=="object"&&s!==null&&!Array.isArray(s)}function _l(s,e,i){return e.find(r=>r===s)??i}function tx(s){if(!(typeof s!="string"||!/^#?[0-9a-f]{6}$/i.test(s)))return"#"+s.slice(-6).toLowerCase()}function $S(s,e){if(!Array.isArray(s)||s.length<2)return[...e];const i=Array.from(s.slice(0,32),tx);return i.every(r=>r!==void 0)?i:[...e]}function ty(s){const e=Kc(s)?s:{},i=Kc(e.sand)?e.sand:{},r=$y;return{sand:{mode:_l(i.mode,["solid","gradient","mix","rainbow"],r.sand.mode),solid:tx(i.solid)??r.sand.solid,gradient:$S(i.gradient,r.sand.gradient),mix:$S(i.mix,r.sand.mix),speed:typeof i.speed=="number"&&i.speed>=.25&&i.speed<=3?i.speed:r.sand.speed,rainbow:_l(i.rainbow,["cycle","mixed"],r.sand.rainbow)},theme:_l(e.theme,["system","light","dark"],r.theme),quality:_l(e.quality,["auto","low","balanced","high"],r.quality),motion:_l(e.motion,["system","reduced"],r.motion),custom:Array.isArray(e.custom)?[...new Set(e.custom.slice(0,100).filter(ef))]:[],chime:typeof e.chime=="boolean"?e.chime:r.chime}}const CC="test",Dm=1;function ex(s,e=CC){return`hourglass-${e}-${s}-v${Dm}`}function ey(s){try{const e=window.localStorage.getItem(ex(s));if(!e||e.length>32768)return;const i=JSON.parse(e);if(Kc(i)&&i.version===Dm)return i.value}catch{}}function ny(s,e){try{window.localStorage.setItem(ex(s),JSON.stringify({version:Dm,value:e}))}catch{}}const nx="hourglass-last-environment-v1";function wC(s){return"production"}function ix(s){return s==="test"?"/hourglass-publish/test/":"/hourglass-publish/"}function DC(s){try{const e=s.getItem(nx);return e==="test"||e==="production"?e:void 0}catch{return}}function UC(s,e){try{s.setItem(nx,e)}catch{}}function NC(s,e,i,r){if(!(!i||!r||!e||s===e))return ix(e)}function LC({t:s,activeTimer:e}){const[i,r]=$t.useState(!1),l=wC(),c=d=>document.querySelector('meta[name="'+d+'"]')?.content??"—",h=()=>{try{UC(window.localStorage,l)}catch{}window.location.assign(ix(l))};return B.jsxs("section",{className:"hg-section hg-environment",children:[B.jsx("h3",{children:s.developerOptions}),B.jsxs("p",{className:"hg-note",children:[s.currentEnvironment,": ",B.jsx("strong",{children:s.testEnvironment})]}),B.jsxs("p",{className:"hg-note",children:[s.buildVersion,": ",B.jsx("code",{title:c("hourglass-build-version"),children:"0.1.0-test.30"})]}),B.jsxs("p",{className:"hg-note",children:[s.sourceCommit,": ",B.jsx("code",{title:c("hourglass-source-commit"),children:c("hourglass-source-commit").slice(0,12)})]}),B.jsx("div",{className:"hg-actions",children:B.jsx("button",{className:"hg-button",type:"button",onClick:()=>e?r(!0):h(),children:s.openProduction})}),i&&B.jsxs("div",{role:"group","aria-label":s.switchWarning,className:"hg-environment-confirm",children:[B.jsx("p",{className:"hg-note",children:s.switchWarning}),B.jsxs("div",{className:"hg-actions",children:[B.jsx("button",{type:"button",className:"hg-button",autoFocus:!0,onClick:()=>r(!1),children:s.cancel}),B.jsx("button",{type:"button",className:"hg-button hg-primary",onClick:h,children:s.continueSwitch})]})]}),B.jsx("p",{className:"hg-note",children:s.rememberEnvironmentHint}),B.jsx("p",{className:"hg-note",children:s.installHint})]})}const OC={timer:"M9 3h6m-3 0v3m6.3 1.7L20 6m-8 4v4l2.5 1.5 M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",sand:"M5 3.5h14m-14 17h14M7 3.5v3c0 3 2.4 4.1 5 5.5-2.6 1.4-5 2.5-5 5.5v3m10-17v3c0 3-2.4 4.1-5 5.5 2.6 1.4 5 2.5 5 5.5v3M9 17.5l3-2 3 2",app:"M3 7h7m5 0h6M3 17h12m5 0h1 M15 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",back:"m14 5-7 7 7 7",close:"m6 6 12 12M18 6 6 18",plus:"M12 5v14M5 12h14",check:"m5 12 4.5 4.5L19 7",reset:"M4 5v5h5m-4.9-.5a8 8 0 1 1-.1 5.2",palette:"m14 5 5 5m-8 3 8-8a2.1 2.1 0 0 0-3-3l-8 8m-3 4 3-4 3 3-4 3-3 1 1-3Z"};function Ui({name:s}){return B.jsx("svg",{"aria-hidden":"true",focusable:"false",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round",children:B.jsx("path",{d:OC[s]})})}const iy={theme:["system","light","dark"],quality:["auto","low","balanced","high"],motion:["system","reduced"]};function PC({prefs:s,setPrefs:e,canEditDuration:i,t:r}){const[l,c]=$t.useState("idle"),h=$t.useRef(null),d=$t.useRef(null),g=$t.useRef(!1);$t.useLayoutEffect(()=>{l==="confirm"?h.current?.focus():g.current&&d.current?.focus(),g.current=l==="confirm"},[l]);function m(_){e(p=>({...p,..._})),c("idle")}return B.jsxs(B.Fragment,{children:[B.jsxs("div",{className:"hg-preference-list",children:[Object.keys(iy).map(_=>B.jsxs("label",{className:"hg-preference",children:[B.jsx("span",{children:r[_]}),B.jsx("select",{value:s[_],onChange:p=>m({[_]:p.currentTarget.value}),children:iy[_].map(p=>B.jsx("option",{value:p,children:r[p]},p))})]},_)),B.jsxs("label",{className:"hg-preference",children:[B.jsx("span",{children:r.chime}),B.jsx("input",{className:"hg-switch",type:"checkbox",role:"switch",checked:s.chime,onChange:_=>m({chime:_.currentTarget.checked})})]})]}),B.jsx(LC,{t:r,activeTimer:!i}),B.jsxs("div",{className:"hg-reset",children:[l==="confirm"?B.jsxs(B.Fragment,{children:[B.jsx("p",{children:r.resetHint}),B.jsxs("div",{className:"hg-actions",children:[B.jsx("button",{type:"button",className:"hg-button",ref:h,onClick:()=>c("idle"),children:r.cancel}),B.jsx("button",{type:"button",className:"hg-button hg-primary",onClick:()=>{e($y),c("restored")},children:r.confirm})]})]}):B.jsxs("button",{type:"button",className:"hg-button",ref:d,onClick:()=>c("confirm"),children:[B.jsx(Ui,{name:"reset"}),r.reset]}),B.jsx("p",{className:"hg-status",role:"status",children:l==="restored"&&r.restored})]})]})}const zC=[["red","#ef4444"],["orange","#fb923c"],["yellow","#facc15"],["lime","#a3e635"],["green","#22c55e"],["turquoise","#2dd4bf"],["sky","#38bdf8"],["ocean","#3b82f6"],["purple","#8b5cf6"],["pink","#ec4899"],["rose","#f9a8d4"],["gold","#d9a34b"]],fm=["#ff5252","#ffab40","#ffdf40","#44d778","#38bdf8","#7959ee","#ed60c9"],IC=[{id:"rainbow",colors:fm,patch:{mode:"rainbow",rainbow:"cycle",speed:1}},{id:"confetti",colors:fm,patch:{mode:"rainbow",rainbow:"mixed",speed:1}},{id:"pastel",colors:["#ffb5d8","#d4b8ff","#a5dfff","#a9f4d0","#fff0a0"],patch:{mode:"gradient",gradient:["#ffb5d8","#d4b8ff","#a5dfff","#a9f4d0","#fff0a0"]}},{id:"ice",colors:["#b4f4ff","#38bdf8","#6366f1","#c084fc"],patch:{mode:"gradient",gradient:["#b4f4ff","#38bdf8","#6366f1","#c084fc"]}},{id:"fire",colors:["#fff176","#ffb74d","#ff5252","#ec4899"],patch:{mode:"gradient",gradient:["#fff176","#ffb74d","#ff5252","#ec4899"]}},{id:"unicorn",colors:["#ff8ec7","#d8b4fe","#93c5fd","#fbcfe8"],patch:{mode:"mix",mix:["#ff8ec7","#d8b4fe","#93c5fd","#fbcfe8"]}}];function BC(s,e){return Object.keys(e).every(i=>{const r=e[i];return Array.isArray(r)?JSON.stringify(r)===JSON.stringify(s[i]):r===s[i]})}function hm(s,e=!1){return e?"linear-gradient(135deg,"+s.map((i,r)=>i+" "+r*100/s.length+"% "+(r+1)*100/s.length+"%").join(",")+")":"linear-gradient(135deg,"+s.join(",")+")"}function FC(s){return s.mode==="solid"?s.solid:s.mode==="rainbow"?hm(fm,s.rainbow==="mixed"):hm(s[s.mode],s.mode==="mix")}const ay={red:"Red",orange:"Orange",yellow:"Yellow",lime:"Lime",green:"Green",turquoise:"Turquoise",sky:"Sky blue",ocean:"Blue",purple:"Purple",pink:"Pink",rose:"Rose",gold:"Gold",rainbow:"Rainbow",confetti:"Confetti",pastel:"Magic rainbow",ice:"Ice rainbow",fire:"Fire rainbow",unicorn:"Unicorn"};function HC({sand:s,update:e,t:i,onDone:r}){return B.jsxs("div",{className:"hg-simple",children:[B.jsx("h3",{children:i.chooseColor}),B.jsx("div",{className:"hg-simple-grid",role:"group","aria-label":i.colors,children:zC.map(([l,c])=>{const h=s.mode==="solid"&&s.solid===c;return B.jsx("button",{type:"button",className:"hg-simple-solid","aria-label":ay[l],"aria-pressed":h,onClick:()=>e({mode:"solid",solid:c}),children:B.jsx("span",{style:{background:c},children:h&&B.jsx(Ui,{name:"check"})})},l)})}),B.jsx("h3",{children:i.magicColors}),B.jsx("div",{className:"hg-magic-grid",children:IC.map(({id:l,colors:c,patch:h})=>{const d=BC(s,h);return B.jsxs("button",{type:"button","aria-pressed":d,onClick:()=>e(h),children:[B.jsx("span",{className:"hg-magic-swatch",style:{background:hm(c,l==="confetti"||l==="unicorn")},children:d&&B.jsx(Ui,{name:"check"})}),B.jsx("span",{children:ay[l]})]},l)})}),B.jsx("button",{type:"button",className:"hg-button hg-primary hg-simple-done",onClick:r,children:i.done})]})}function pp(s){const e=s.trim().replace(/^#/,"");return/^[a-f\d]{3}$/i.test(e)?"#"+[...e].map(i=>i+i).join("").toLowerCase():/^[a-f\d]{6}$/i.test(e)?"#"+e.toLowerCase():null}function Vc(s){const e=Number.parseInt(s.slice(1),16),[i,r,l]=[e>>16,e>>8&255,e&255].map(g=>g/255),c=Math.max(i,r,l),h=c-Math.min(i,r,l);let d=0;return h&&(c===i?d=(r-l)/h:c===r?d=(l-i)/h+2:d=(i-r)/h+4),{h:(d*60+360)%360,s:c?h/c*100:0,v:c*100}}function xl({h:s,s:e,v:i}){const r=i/100,l=e/100;return"#"+[5,3,1].map(c=>{const h=(c+s/60)%6,d=r*(1-l*Math.max(0,Math.min(h,4-h,1)));return Math.round(d*255).toString(16).padStart(2,"0")}).join("")}function ax({color:s,onChange:e,t:i}){const r=pp(s)??"#000000",[l,c]=$t.useState({hex:r,hsv:Vc(r)}),[h,d]=$t.useState(null),[g,m]=$t.useState(!1),_=$t.useId();l.hex!==r&&(c({hex:r,hsv:Vc(r)}),d(null),m(!1));const{hsv:p}=l;function S(A){c({hex:A,hsv:Vc(A)}),m(!1),e(A)}function x(A,M){const y={...p,[A]:M},N=xl(y);c({hex:N,hsv:y}),d(null),m(!1),e(N)}const T=[{key:"h",label:i.hue,max:360,unit:"°",track:"linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)"},{key:"s",label:i.saturation,max:100,unit:"%",track:"linear-gradient(to right,"+xl({...p,s:0})+","+xl({...p,s:100})+")"},{key:"v",label:i.value,max:100,unit:"%",track:"linear-gradient(to right,#000,"+xl({...p,v:100})+")"}];return B.jsxs("div",{className:"hg-color-editor",children:[B.jsxs("div",{className:"hg-color-fields",children:[B.jsxs("div",{className:"hg-picker",style:{backgroundColor:r},children:[B.jsx(Ui,{name:"palette"}),B.jsx("input",{type:"color","aria-label":i.picker,value:r,onChange:A=>{d(null),S(A.currentTarget.value)}})]}),B.jsxs("label",{className:"hg-hex",children:[B.jsx("span",{children:i.hex}),B.jsx("input",{value:h??r.toUpperCase(),spellCheck:!1,autoComplete:"off",maxLength:7,"aria-invalid":g||void 0,"aria-describedby":g?_:void 0,onChange:A=>{const M=A.currentTarget.value;d(M),m(!1);const y=pp(M);y&&M.replace(/^#/,"").length===6&&S(y)},onBlur:()=>{if(h===null)return;const A=pp(h);A?(S(A),d(null)):m(!0)},onKeyDown:A=>{A.key==="Enter"&&A.currentTarget.blur()}})]})]}),g&&B.jsx("p",{id:_,className:"hg-note",role:"status",children:i.invalidHex}),B.jsx("div",{className:"hg-sliders",children:T.map(({key:A,label:M,max:y,unit:N,track:U})=>B.jsxs("label",{className:"hg-slider",children:[B.jsx("span",{children:M}),B.jsx("input",{type:"range",min:0,max:y,step:1,value:Math.round(p[A]),"aria-valuetext":Math.round(p[A])+N,style:{"--hg-track":U},onChange:C=>x(A,C.currentTarget.valueAsNumber)}),B.jsxs("span",{"aria-hidden":"true",className:"hg-value",children:[Math.round(p[A]),N]})]},A))})]})}function ry(s){const e=parseInt(s.slice(1),16);return[e>>16&255,e>>8&255,e&255]}function mp(s,e,i=0){let r=Math.imul(s+i,374761393)+Math.imul(e,668265263);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}function GC(s,e){const i=Math.min(1280,Math.round(s.clientWidth*Math.min(devicePixelRatio||1,3))),r=Math.min(440,Math.round(s.clientHeight*Math.min(devicePixelRatio||1,3)));if(!i||!r)return;s.width=i,s.height=r;const l=s.getContext("2d");if(!l)return;const c=mm(e,16),h={material:c,reversed:!1},d=c.kind==="mix",g=c.colors.map(ry),m=[0,0,0];for(const S of g)for(let x=0;x<3;x++)m[x]+=S[x]/g.length;const _=Array.from({length:512},(S,x)=>ry(gm(h,x/511,.5))),p=l.createImageData(i,r);for(let S=0;S<i;S++){const x=S/i,T=.48-.18*Math.exp(-((x-.34)**2)/.048)-.095*Math.exp(-((x-.84)**2)/.04),A=T+.13+.045*Math.sin(x*6.28+.3),M=d?m:_[Math.min(511,Math.floor(x*512))];for(let y=Math.max(0,Math.floor(T*r));y<r;y++){const N=y/r,U=Math.max(0,Math.min(1,(N-T)*r)),C=Math.max(0,(N-T)/(1-T)),F=mp(S,y,31),L=mp(S,y,91),P=d?g[Math.min(g.length-1,Math.floor(mp(S,y,71)*g.length))]:M,V=d?.58:1,X=(N<A?1.1-.12*(N-T)/Math.max(.01,A-T):.93-.16*C)*(1.04-.12*x)+.055*Math.exp(-((N-T-.012)**2)/65e-5),K=(F-.5)*.24+(L>.98?.17:L<.025?-.13:0),ot=(y*i+S)*4;for(let pt=0;pt<3;pt++){const ct=M[pt]+(P[pt]-M[pt])*V;p.data[ot+pt]=Math.max(0,Math.min(255,ct*(X+K)+Math.max(0,K)*24))}p.data[ot+3]=Math.round(255*U)}}l.putImageData(p,0,0)}function VC({sand:s,label:e}){const i=$t.useRef(null);return $t.useEffect(()=>{const r=i.current,l=()=>GC(r,s),c=new ResizeObserver(l);return c.observe(r),l(),()=>c.disconnect()},[s]),B.jsxs("div",{className:"hg-preview",children:[B.jsx("span",{children:e}),B.jsx("canvas",{ref:i,"aria-hidden":"true"})]})}const gp={dune:["#ad7958","#deb488","#f5dbad"],tide:["#2f6570","#78aca4","#d0dfbd"],ember:["#703f55","#cd6757","#f3bb70"],grove:["#345b50","#90a172","#e7d2a3"]};function sy({label:s,options:e,value:i,onChange:r,t:l}){const c=$t.useId();return B.jsxs("fieldset",{className:"hg-choices",children:[B.jsx("legend",{children:s}),B.jsx("div",{children:e.map(h=>B.jsxs("label",{"data-checked":h===i,children:[B.jsx("input",{type:"radio",name:c,checked:i===h,onChange:()=>r(h)}),B.jsx("span",{children:l[h]})]},h))})]})}function kC({mode:s,sand:e,update:i,t:r}){const[l,c]=$t.useState(0),h=e[s].length?e[s]:gp.dune,d=Math.min(l,h.length-1);function g(_){i({[s]:_})}function m(){const _=Vc(h[d]),p=xl({h:(_.h+45)%360,s:Math.max(_.s,35),v:Math.max(_.v,45)});g([...h,p]),c(h.length)}return B.jsxs(B.Fragment,{children:[B.jsxs("fieldset",{className:"hg-palettes",children:[B.jsx("legend",{children:r.palettes}),B.jsx("div",{children:Object.keys(gp).map(_=>{const p=gp[_],S=h.length===p.length&&h.every((T,A)=>T.toLowerCase()===p[A]),x=s==="gradient"?p.join(","):p.map((T,A)=>T+" "+A*100/p.length+"% "+(A+1)*100/p.length+"%").join(",");return B.jsxs("button",{type:"button","aria-pressed":S,onClick:()=>{g([...p]),c(0)},children:[B.jsx("span",{className:"hg-palette-sample",style:{backgroundImage:"linear-gradient(110deg,"+x+")"}}),r[_]]},_)})})]}),B.jsxs("fieldset",{className:"hg-stops",children:[B.jsx("legend",{children:s==="gradient"?r.stops:r.colors}),B.jsxs("div",{className:"hg-stop-tools",children:[B.jsxs("div",{className:"hg-stop-list",children:[h.map((_,p)=>B.jsx("button",{type:"button","aria-pressed":d===p,"aria-label":r.color+" "+(p+1)+", "+_,onClick:()=>c(p),children:B.jsx("span",{style:{backgroundColor:_}})},p)),B.jsx("button",{type:"button","aria-label":r.addColor,title:r.addColor,className:"hg-add-stop",onClick:m,children:B.jsx(Ui,{name:"plus"})})]}),B.jsx("button",{type:"button",className:"hg-icon-button hg-remove-stop",disabled:h.length<=2,"aria-label":r.removeColor,title:r.removeColor,onClick:()=>{g(h.filter((_,p)=>p!==d)),c(Math.max(0,d-1))},children:B.jsx(Ui,{name:"close"})})]})]}),B.jsx(ax,{color:h[d],t:r,onChange:_=>g(h.map((p,S)=>S===d?_:p))},d)]})}function XC({prefs:s,setPrefs:e,t:i,onDone:r}){const[l,c]=$t.useState(!1),{sand:h}=s;function d(m){e(_=>({..._,sand:{..._.sand,...m}}))}const g=new Intl.NumberFormat("en",{maximumFractionDigits:2}).format(h.speed)+"×";return B.jsxs("div",{className:"hg-sand",children:[B.jsxs("div",{className:"hg-color-mode","data-advanced":l,role:"group","aria-label":i.mode,children:[B.jsx("button",{type:"button","aria-pressed":!l,onClick:()=>c(!1),children:i.simpleMode}),B.jsx("button",{type:"button","aria-pressed":l,onClick:()=>c(!0),children:i.advancedMode})]}),B.jsx(VC,{sand:h,label:i.preview}),B.jsx("div",{className:"hg-color-content",children:l?B.jsxs(B.Fragment,{children:[B.jsx(sy,{label:i.mode,options:["solid","gradient","mix","rainbow"],value:h.mode,onChange:m=>d({mode:m}),t:i}),B.jsxs("div",{className:"hg-advanced-editor",children:[h.mode==="solid"&&B.jsx(ax,{color:h.solid,onChange:m=>d({solid:m}),t:i}),(h.mode==="gradient"||h.mode==="mix")&&B.jsx(kC,{mode:h.mode,sand:h,update:d,t:i},h.mode),h.mode==="rainbow"&&B.jsxs(B.Fragment,{children:[B.jsx(sy,{label:i.style,options:["cycle","mixed"],value:h.rainbow,onChange:m=>d({rainbow:m}),t:i}),B.jsxs("label",{className:"hg-slider hg-speed",children:[B.jsx("span",{children:i.speed}),B.jsx("input",{type:"range",min:"0.25",max:"3",step:"0.25",value:h.speed,"aria-valuetext":g,onChange:m=>d({speed:m.currentTarget.valueAsNumber})}),B.jsx("span",{className:"hg-value","aria-hidden":"true",children:g})]})]})]},h.mode)]}):B.jsx(HC,{sand:h,update:d,t:i,onDone:r})},l?"advanced":"simple")]})}const qC=["hours","minutes","seconds"];function rx(s){return[Math.floor(s/3600),Math.floor(s/60)%60,s%60]}function _p(s){return rx(s).map(e=>String(e).padStart(2,"0"))}function oy(s){const e=["hour","minute","second"];return rx(s).flatMap((i,r)=>i?[new Intl.NumberFormat("en",{style:"unit",unit:e[r],unitDisplay:"short"}).format(i)]:[]).join(" ")}function jC({prefs:s,setPrefs:e,duration:i,setDuration:r,canEditDuration:l,t:c}){const[h,d]=$t.useState(()=>_p(i)),[g,m]=$t.useState(null),_=$t.useRef(null),p=$t.useId();$t.useEffect(()=>{d(_p(i))},[i]);const[S,x,T]=h.map(Number),A=S*3600+x*60+T,M=h.every(U=>/^\d*$/.test(U))&&Number.isSafeInteger(A)&&A>0&&x<60&&T<60;function y(U){l&&(d(_p(U)),r(U),m("applied"))}function N(){M&&(e(U=>U.custom.includes(A)?U:{...U,custom:[...U.custom,A]}),m("saved"))}return B.jsxs(B.Fragment,{children:[B.jsxs("section",{className:"hg-section",children:[B.jsx("h3",{children:c.duration}),B.jsxs("form",{noValidate:!0,onSubmit:U=>{U.preventDefault(),M&&y(A)},children:[B.jsx("div",{className:"hg-time-fields",children:qC.map((U,C)=>B.jsxs("label",{children:[B.jsx("span",{children:c[U]}),B.jsx("input",{type:"text",inputMode:"numeric",autoComplete:"off",value:h[C],disabled:!l,"aria-invalid":l&&!M||void 0,"aria-describedby":!l||!M?p:void 0,onFocus:F=>F.currentTarget.select(),onChange:F=>{const L=F.currentTarget.value;d(P=>P.map((V,D)=>D===C?L:V)),m(null)}})]},U))}),(!l||!M)&&B.jsx("p",{className:"hg-note",id:p,children:l?c.invalidTime:c.locked}),B.jsxs("div",{className:"hg-actions",children:[B.jsx("button",{type:"submit",className:"hg-button hg-primary",disabled:!l||!M,children:c.apply}),B.jsxs("button",{type:"button",className:"hg-button",disabled:!M||s.custom.includes(A),onClick:N,children:[B.jsx(Ui,{name:"plus"}),c.savePreset]})]})]})]}),B.jsxs("section",{className:"hg-section",children:[B.jsx("h3",{children:c.quickPresets}),B.jsx("ul",{className:"hg-presets",children:[120,300,900,1500,2700].map(U=>B.jsx("li",{"data-current":i===U,children:B.jsxs("button",{type:"button",disabled:!l,onClick:()=>y(U),children:[i===U&&B.jsx(Ui,{name:"check"}),U===120?c.brushing+" · ":"",oy(U)]})},U))})]}),B.jsxs("section",{className:"hg-section",children:[B.jsx("h3",{tabIndex:-1,ref:_,children:c.custom}),s.custom.length===0?B.jsx("p",{className:"hg-note",children:c.empty}):B.jsx("ul",{className:"hg-presets",children:s.custom.map(U=>{const C=oy(U);return B.jsxs("li",{"data-current":U===i,children:[B.jsxs("button",{type:"button",disabled:!l,"aria-label":c.usePreset+" · "+C,onClick:()=>y(U),children:[U===i&&B.jsx(Ui,{name:"check"}),C]}),B.jsx("button",{type:"button",className:"hg-remove-preset","aria-label":c.removePreset+" · "+C,onClick:()=>{_.current?.focus(),e(F=>({...F,custom:F.custom.filter(L=>L!==U)})),m("removed")},children:B.jsx(Ui,{name:"close"})})]},U)})})]}),B.jsx("p",{className:"hg-status",role:"status",children:g&&c[g]})]})}const YC={simpleMode:"Simple",advancedMode:"Advanced",chooseColor:"Choose your color",magicColors:"Rainbow & magic colors",done:"Done",quickPresets:"Quick durations",brushing:"Brush teeth",settings:"Settings",close:"Close settings",timer:"Timer",sand:"Sand",app:"App",duration:"Duration",hours:"Hours",minutes:"Minutes",seconds:"Seconds",apply:"Set duration",locked:"Finish or reset the active timer to change its duration.",invalidTime:"Enter a positive duration with minutes and seconds between 0 and 59.",custom:"Custom presets",savePreset:"Save as preset",empty:"Your saved durations will appear here.",saved:"Preset saved",removed:"Preset removed",applied:"Duration set",usePreset:"Use preset",removePreset:"Remove preset",preview:"Sand preview",mode:"Color mode",solid:"Solid",gradient:"Gradient",mix:"Mix",rainbow:"Rainbow",palettes:"Palettes",dune:"Dune",tide:"Tide",ember:"Ember",grove:"Grove",stops:"Color stops",colors:"Colors",color:"Color",addColor:"Add color",removeColor:"Remove selected color",picker:"Open color picker",hex:"Hex color",invalidHex:"Use three or six hex digits.",hue:"Hue",saturation:"Saturation",value:"Brightness",style:"Rainbow style",cycle:"Cycle",mixed:"Mixed grains",speed:"Color speed",theme:"Theme",system:"System",light:"Light",dark:"Dark",quality:"Graphics quality",auto:"Automatic",low:"Eco",balanced:"Balanced",high:"High",motion:"Motion",reduced:"Reduced",chime:"Completion chime",developerOptions:"Developer options",currentEnvironment:"Environment",testEnvironment:"Test",productionEnvironment:"Production",buildVersion:"Build",sourceCommit:"Source commit",openTest:"Open Test",openProduction:"Open Production",switchWarning:"Your timer remains in this environment. A running timer continues counting down, but background alerts are not guaranteed. Switch anyway?",rememberEnvironmentHint:"The installed app remembers your last selected environment. Direct browser links and offline launches stay in their own environment.",continueSwitch:"Switch environment",installHint:"To install either version on Android, open its page in Chrome and use the browser menu to install or add to the home screen. Switching may open a browser window.",reset:"Reset preferences",confirm:"Restore defaults",cancel:"Cancel",resetHint:"Restore the original settings and clear your custom presets?",restored:"Preferences restored"},vp={enter:{duration:760,easing:"cubic-bezier(.22,.61,.36,1)"},exit:{duration:680,easing:"cubic-bezier(.4,0,.2,1)"}},ly="translate3d(100%,0,0)",uy="translate3d(0,0,0)",cy=s=>s==="reduced"||window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ci=["timer","sand","app"];function WC({tab:s,onClose:e,...i}){const[r,l]=$t.useState(s),[c,h]=$t.useState("initial"),[d,g]=$t.useState(!1),m=$t.useRef(null),_=$t.useRef(!1),p=$t.useRef(void 0),S=$t.useRef(null),x=$t.useRef(null),T=$t.useRef({}),A=$t.useRef(null),M=$t.useId(),y=YC;$t.useLayoutEffect(()=>{const L=S.current,P=document.activeElement;L.showModal();const V=x.current;if(!cy(i.prefs.motion)&&typeof V.animate=="function"){const D=V.animate([{transform:ly},{transform:uy}],{...vp.enter,fill:"both"});m.current=D,D.onfinish=()=>{m.current===D&&(D.cancel(),m.current=null)}}return()=>{m.current?.cancel(),m.current=null,window.clearTimeout(p.current),L.close(),P instanceof HTMLElement&&P.isConnected&&P.focus({preventScroll:!0})}},[]),$t.useLayoutEffect(()=>{l(s),T.current[s]?.focus({preventScroll:!0})},[s]),$t.useLayoutEffect(()=>{A.current?.scrollTo(0,0)},[r]);function N(L){_.current||L===r||(h(Ci.indexOf(L)>Ci.indexOf(r)?"forward":"backward"),l(L))}function U(){window.clearTimeout(p.current),_.current&&(_.current=!1,e())}function C(){if(_.current)return;_.current=!0;const L=x.current;if(cy(i.prefs.motion)||!L||typeof L.animate!="function"){U();return}const P=getComputedStyle(L).transform;m.current?.cancel(),g(!0);const V=L.animate([{transform:P==="none"?uy:P},{transform:ly}],{...vp.exit,fill:"both"});m.current=V,V.onfinish=U,p.current=window.setTimeout(U,vp.exit.duration+120)}function F(L,P){let V;switch(L.key){case"ArrowRight":V=Ci[(P+1)%Ci.length];break;case"ArrowLeft":V=Ci[(P+Ci.length-1)%Ci.length];break;case"Home":V=Ci[0];break;case"End":V=Ci[Ci.length-1];break;default:return}L.preventDefault(),N(V),T.current[V]?.focus()}return B.jsx("dialog",{ref:S,className:"hg-settings","data-closing":d,"data-direction":c,"data-motion":i.prefs.motion,lang:"en","aria-labelledby":M+"-title",onCancel:L=>{L.preventDefault(),C()},children:B.jsxs("div",{className:"hg-sheet",ref:x,children:[B.jsxs("header",{className:"hg-header",children:[B.jsxs("div",{className:"hg-title",children:[B.jsx("button",{type:"button",className:"hg-icon-button hg-close","aria-label":y.close,onClick:C,children:B.jsx(Ui,{name:"back"})}),B.jsx("h2",{id:M+"-title",children:y.settings})]}),B.jsx("div",{className:"hg-tabs","data-active":r,role:"tablist","aria-labelledby":M+"-title",children:Ci.map((L,P)=>B.jsxs("button",{type:"button",role:"tab",id:M+"-tab-"+L,ref:V=>{T.current[L]=V},"aria-selected":L===r,"aria-controls":M+"-panel-"+L,tabIndex:L===r?0:-1,onKeyDown:V=>F(V,P),onClick:()=>N(L),children:[B.jsx(Ui,{name:L}),y[L]]},L))})]}),B.jsx("div",{className:"hg-scroll",ref:A,children:Ci.map(L=>B.jsx("div",{role:"tabpanel",className:"hg-tabpanel",id:M+"-panel-"+L,"aria-labelledby":M+"-tab-"+L,hidden:L!==r,children:L===r&&(L==="timer"?B.jsx(jC,{...i,t:y}):L==="sand"?B.jsx(XC,{...i,t:y,onDone:C}):B.jsx(PC,{...i,t:y}))},L))})]})})}function Ml(s=JS){const e=ef(s)?s:JS;return{status:"idle",duration:e,remainingMs:e*1e3,startedAt:null,flips:0,cycle:0}}function go(s,e){const i=s.startedAt===null?0:Math.max(0,e-s.startedAt);return Math.max(0,s.remainingMs-i)}function ZC(s,e){return 1-go(s,e)/(s.duration*1e3)}function bl(s,e){return s.status!=="running"?s:go(s,e)===0?{...s,status:"completed",remainingMs:0,startedAt:null}:s.startedAt!==null&&s.startedAt>e?{...s,startedAt:e}:s}function vl(s){return s===Number.MAX_SAFE_INTEGER?0:s+1}function KC(s,e,i){const r=bl(s,i),l=r.duration*1e3;if(typeof e=="object")return r.status==="running"||r.status==="paused"||!ef(e.duration)?r:{...Ml(e.duration),flips:r.flips,cycle:vl(r.cycle)};switch(e){case"reset":return{...r,status:"idle",remainingMs:l,startedAt:null,cycle:vl(r.cycle)};case"pause":return r.status==="running"?{...r,status:"paused",remainingMs:go(r,i),startedAt:null}:r;case"start":if(r.status==="running")return r;if(r.status==="paused")return bl({...r,status:"running",startedAt:i},i);break;case"flip":if(r.status==="running"||r.status==="paused")return bl({...r,flips:vl(r.flips),remainingMs:l-go(r,i),startedAt:r.status==="running"?i:null},i);break}return{...r,status:"running",remainingMs:l,startedAt:i,flips:e==="flip"?vl(r.flips):r.flips,cycle:vl(r.cycle)}}function Pc(s){return typeof s=="number"&&Number.isSafeInteger(s)&&s>=0}function QC(s){if(!Kc(s)||!ef(s.duration))return Ml();const{duration:e,status:i,remainingMs:r,startedAt:l,flips:c,cycle:h}=s,d=e*1e3;if(!Pc(r)||r>d||!Pc(c)||!Pc(h)||i!=="idle"&&i!=="running"&&i!=="paused"&&i!=="completed"||i==="idle"&&r!==d||i==="completed"&&r!==0)return Ml();if(i==="running"){if(!Pc(l))return Ml()}else if(l!==null)return Ml();return{duration:e,status:i,remainingMs:r,startedAt:l,flips:c,cycle:h}}function JC(){let s;function e(){try{s?.close().catch(()=>{})}catch{}s=void 0}return{arm(){try{s??=new AudioContext,s.state==="suspended"&&s.resume().catch(()=>{})}catch{e()}},play(){try{if(s?.state!=="running")return;const i=s.createOscillator(),r=s.createGain(),l=s.currentTime;r.gain.setValueAtTime(.08,l),r.gain.exponentialRampToValueAtTime(.001,l+.3),i.frequency.value=660,i.connect(r),r.connect(s.destination),i.onended=()=>{i.disconnect(),r.disconnect()},i.start(l),i.stop(l+.3)}catch{e()}},close:e}}function fy(){let s=ty(ey("preferences")),e=QC(ey("timer")),i=bl(e,Date.now());const r=JC(),l=new Set;let c,h=!1;function d(U){return{prefs:s,status:i.status,duration:i.duration,remaining:Math.ceil(go(i,U)/1e3),flips:i.flips,cycle:i.cycle}}let g=d(Date.now());function m(){return l.size>0&&!h&&!document.hidden}function _(U){if(clearTimeout(c),i.status==="running"&&m()){const C=go(i,U);c=setTimeout(S,C===0?0:C%1e3||1e3)}g=d(U),l.forEach(C=>C())}function p(U,C=!1){const F=Date.now(),L=i,P=bl(L,F);C&&m()&&s.chime&&L.status==="running"&&P.status==="completed"&&r.play(),i=U===void 0?P:KC(P,U,F),i!==e&&(ny("timer",i),e=i),_(F)}function S(){p(void 0,!0)}function x(){p()}function T(){h=!0,x()}function A(){h=!1,x()}function M(U){return l.add(U),l.size===1&&(h=!1,window.addEventListener("pagehide",T),window.addEventListener("pageshow",A),document.addEventListener("visibilitychange",x),x()),()=>{l.delete(U),l.size===0&&(clearTimeout(c),window.removeEventListener("pagehide",T),window.removeEventListener("pageshow",A),document.removeEventListener("visibilitychange",x),r.close())}}function y(U){p(U,!0),i.status==="running"&&s.chime&&m()&&r.arm()}return{subscribe:M,getSnapshot:()=>g,controls:{setPrefs:U=>{const C=typeof U=="function"?U(s):U;C!==s&&(s=ty(C),ny("preferences",s),s.chime||r.close(),s.chime&&i.status==="running"&&m()&&r.arm(),p())},progress:()=>ZC(i,Date.now()),start:()=>y("start"),pause:()=>y("pause"),reset:()=>y("reset"),restart:()=>y("restart"),flip:()=>y("flip"),setDuration:U=>y({duration:U})}}}let $C;function tw(){const[s]=$t.useState(()=>typeof window>"u"?fy():$C??=fy());return{...$t.useSyncExternalStore(s.subscribe,s.getSnapshot,s.getSnapshot),...s.controls}}const Qn={brand:"Hourglass",title:"Focus timer",studio:"Timer studio",settings:"Settings",idle:"Ready",running:"Flowing",paused:"Paused",completed:"Complete",showControls:"Show timer controls",hideControls:"Hide timer controls",colorShortcut:"Sand color",start:"Start",resume:"Resume",pause:"Pause",again:"Start again",flip:"Flip",flipHint:"Turn over the hourglass and time the sand already transferred",reset:"Reset timer",duration:"Duration",edit:"Edit duration",presets:"Duration presets",sand:"Sand",customize:"Customize sand",elapsed:"Elapsed",remaining:"Remaining time",light:"Switch to light appearance",dark:"Switch to dark appearance",timeUnit:"min",solid:"Solid",gradient:"Gradient",mix:"Mixed grains",rainbow:"Rainbow",honey:"Amber",sage:"Sage",rose:"Clay",blue:"Lagoon",lavender:"Iris",custom:"Custom",glass:"Hourglass showing the fraction of sand transferred",progress:"Sand transferred",changeHint:"Reset to adjust the duration",readyHint:"Session duration"};function Sp(s){const e=Math.floor(s/3600),i=Math.floor(s%3600/60),r=l=>String(l).padStart(2,"0");return(e?e+":":"")+r(i)+":"+r(s%60)}const ew={glass:B.jsxs(B.Fragment,{children:[B.jsx("path",{d:"M5 3.5h14m-14 17h14M6.5 4c0 3 2 5.3 5.5 8-3.5 2.7-5.5 5-5.5 8m11-16c0 3-2 5.3-5.5 8 3.5 2.7 5.5 5 5.5 8"}),B.jsx("path",{d:"M9 18.5h6l-3-3z",fill:"currentColor",stroke:"none"})]}),play:B.jsx("path",{d:"M7.5 4.5a1 1 0 0 1 1.5-.85l11 7.5a1 1 0 0 1 0 1.7l-11 7.5a1 1 0 0 1-1.5-.85z",fill:"currentColor",stroke:"none"}),pause:B.jsx(B.Fragment,{children:B.jsx("path",{d:"M8 5v14m8-14v14",strokeWidth:"4"})}),flip:B.jsx(B.Fragment,{children:B.jsx("path",{d:"M3.3 10a8.8 8.8 0 0 1 14.2-5L20 7m0-4v4h-4M20.7 14a8.8 8.8 0 0 1-14.2 5L4 17m0 4v-4h4"})}),reset:B.jsx(B.Fragment,{children:B.jsx("path",{d:"M4.5 8A8 8 0 1 1 4 15M4 3v5h5"})}),tune:B.jsxs(B.Fragment,{children:[B.jsx("path",{d:"M4 7h6m4 0h6M4 17h10m4 0h2"}),B.jsx("circle",{cx:"12",cy:"7",r:"2"}),B.jsx("circle",{cx:"16",cy:"17",r:"2"})]}),moon:B.jsx("path",{d:"M20 14.5A8.8 8.8 0 0 1 9.5 4a8.7 8.7 0 1 0 10.5 10.5Z"}),sun:B.jsxs(B.Fragment,{children:[B.jsx("circle",{cx:"12",cy:"12",r:"4"}),B.jsx("path",{d:"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"})]}),edit:B.jsx(B.Fragment,{children:B.jsx("path",{d:"m5 16 10.8-11a1.7 1.7 0 0 1 2.4 0L20 6.8a1.7 1.7 0 0 1 0 2.4L9 20l-5 1zM14 7l4 4"})}),check:B.jsx("path",{d:"m5 12 4 4 10-10"}),chevronDown:B.jsx("path",{d:"m6 9 6 6 6-6"}),arrow:B.jsx("path",{d:"m9 6 6 6-6 6"})};function kc({name:s,size:e=20}){return B.jsx("svg",{"aria-hidden":"true",width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:ew[s]})}function nw({status:s,remaining:e,color:i,onAction:r,onReset:l,onTime:c,onColor:h}){const[d,g]=$t.useState(!1),m=$t.useRef(null),_=$t.useRef(null),p=$t.useRef(null),S=$t.useRef(s),x=s==="running"&&!d,T={idle:Qn.start,running:Qn.pause,paused:Qn.resume,completed:Qn.again}[s];$t.useLayoutEffect(()=>{S.current!==s&&(S.current=s,g(!1))},[s]),$t.useLayoutEffect(()=>{x&&m.current?.contains(document.activeElement)?_.current?.focus({preventScroll:!0}):!x&&document.activeElement===_.current&&p.current?.focus({preventScroll:!0})},[x]);function A(){g(!1),r()}return B.jsxs("section",{className:"console hg-dock","data-collapsed":x,"aria-label":Qn.title,children:[B.jsx("div",{className:"hg-dock-surface",children:B.jsxs("div",{className:"hg-dock-controls",ref:m,inert:x,"aria-hidden":x,children:[B.jsxs("div",{className:"hg-dock-side hg-dock-left",children:[B.jsx("button",{type:"button",className:"hg-dock-color","aria-label":Qn.colorShortcut,title:Qn.colorShortcut,onClick:h,"aria-haspopup":"dialog",children:B.jsx("span",{className:"color-dot",style:{background:i}})}),B.jsx("button",{type:"button",className:"hg-dock-reset","aria-label":Qn.reset,title:Qn.reset,disabled:s==="idle",onClick:l,children:B.jsx(kc,{name:"reset",size:21})})]}),B.jsx("button",{type:"button",className:"time-button hg-dock-time",onClick:c,"aria-haspopup":"dialog","aria-label":Qn.edit+": "+Sp(e),children:B.jsx("span",{className:"readout","data-hours":e>=3600,children:Sp(e)})}),B.jsxs("div",{className:"hg-dock-side hg-dock-right",children:[s==="running"&&B.jsx("button",{type:"button",className:"hg-dock-hide","aria-label":Qn.hideControls,onClick:()=>g(!1),children:B.jsx(kc,{name:"chevronDown",size:16})}),B.jsx("button",{type:"button",ref:p,className:"hg-dock-play","aria-label":T,title:T,onClick:A,children:B.jsx("span",{className:"transport-icon",children:B.jsx(kc,{name:s==="running"?"pause":"play",size:22})},s==="running"?"pause":"play")})]})]})}),B.jsx("button",{type:"button",ref:_,className:"hg-dock-handle","aria-label":Qn.showControls,"aria-expanded":!x,tabIndex:x?0:-1,"aria-hidden":!x,onClick:()=>g(!0)}),B.jsx("span",{className:"visually-hidden",role:"timer","aria-label":Qn.remaining,children:Sp(e)})]})}function hy(s){const[e,i]=$t.useState(()=>matchMedia(s).matches);return $t.useEffect(()=>{const r=matchMedia(s),l=()=>i(r.matches);return l(),r.addEventListener("change",l),()=>r.removeEventListener("change",l)},[s]),e}const iw=$t.memo(AC);function aw(){const s=tw(),{prefs:e,setPrefs:i,status:r,remaining:l,duration:c}=s,[h,d]=$t.useState(null),g=Qn,m=hy("(prefers-color-scheme: dark)"),_=hy("(prefers-reduced-motion: reduce)"),p=e.theme==="dark"||e.theme==="system"&&m,S=_||e.motion==="reduced",x=r==="idle"||r==="completed",T=r==="running"?s.pause:r==="completed"?s.restart:s.start;return $t.useEffect(()=>{document.documentElement.dataset.theme=p?"dark":"light",document.documentElement.dataset.motion=S?"reduced":"full",document.documentElement.lang="en",document.title=g.brand+" Test",document.querySelector('meta[name="theme-color"]')?.setAttribute("content",p?"#1c211e":"#f8f6f0")},[p,S,g]),B.jsxs("div",{className:"shell",children:[B.jsxs("header",{className:"mast",children:[B.jsxs("div",{className:"identity",children:[B.jsx("strong",{children:g.brand}),B.jsxs("span",{className:"hg-build-tags",children:[B.jsx("span",{className:"hg-test-indicator",children:"TEST"}),B.jsx("span",{className:"hg-version-indicator",title:"0.1.0-test.30",children:"0.1.0-test.30"})]})]}),B.jsx("button",{className:"round",title:g.settings,"aria-label":g.settings,onClick:()=>d("app"),"aria-haspopup":"dialog",children:B.jsx(kc,{name:"tune",size:23})})]}),B.jsxs("main",{className:"bench",children:[B.jsx("button",{type:"button",className:"display","aria-label":g.flipHint,title:g.flipHint,onClick:s.flip,children:B.jsx("span",{className:"instrument",children:B.jsx(iw,{duration:c,progress:s.progress,running:r==="running",flip:s.flips,cycle:s.cycle,reduced:S,quality:e.quality,sand:e.sand,dark:p,storageKey:"/hourglass-publish/test/deposits"})})}),B.jsx(nw,{status:r,remaining:l,color:FC(e.sand),onAction:T,onReset:s.reset,onTime:()=>d("timer"),onColor:()=>d("sand")})]}),B.jsx("div",{role:"status",className:"visually-hidden",children:g[r]}),h&&B.jsx(WC,{tab:h,onClose:()=>d(null),prefs:e,setPrefs:i,duration:c,setDuration:s.setDuration,canEditDuration:x})]})}function rw(){const s=window.matchMedia("(display-mode: standalone)").matches||window.matchMedia("(display-mode: fullscreen)").matches||navigator.standalone===!0;try{const e=NC("test",DC(window.localStorage),s,navigator.onLine);return e?(window.location.replace(e),!0):!1}catch{return!1}}rw()||(KE.createRoot(document.getElementById("root")).render(B.jsx($t.StrictMode,{children:B.jsx(aw,{})})),"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/hourglass-publish/test/sw.js",{scope:"/hourglass-publish/test/"}).catch(()=>{})}));
