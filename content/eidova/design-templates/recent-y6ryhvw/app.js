(()=>{var SP=Object.create;var lm=Object.defineProperty;var LP=Object.getOwnPropertyDescriptor;var kP=Object.getOwnPropertyNames;var CP=Object.getPrototypeOf,PP=Object.prototype.hasOwnProperty;var w=(e,a,t)=>()=>{if(t)throw t[0];try{return e&&(a=e(e=0)),a}catch(n){throw t=[n],n}};var kt=(e,a)=>()=>{try{return a||e((a={exports:{}}).exports,a),a.exports}catch(t){throw a=0,t}},Sn=(e,a)=>{for(var t in a)lm(e,t,{get:a[t],enumerable:!0})},IP=(e,a,t,n)=>{if(a&&typeof a=="object"||typeof a=="function")for(let r of kP(a))!PP.call(e,r)&&r!==t&&lm(e,r,{get:()=>a[r],enumerable:!(n=LP(a,r))||n.enumerable});return e};var me=(e,a,t)=>(t=e!=null?SP(CP(e)):{},IP(a||!e||!e.__esModule?lm(t,"default",{value:e,enumerable:!0}):t,e));var Fy=kt(xe=>{"use strict";function cm(e,a){var t=e.length;e.push(a);e:for(;0<t;){var n=t-1>>>1,r=e[n];if(0<au(r,a))e[n]=a,e[t]=r,t=n;else break e}}function Ct(e){return e.length===0?null:e[0]}function nu(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var n=0,r=e.length,i=r>>>1;n<i;){var o=2*(n+1)-1,l=e[o],s=o+1,u=e[s];if(0>au(l,t))s<r&&0>au(u,l)?(e[n]=u,e[s]=t,n=s):(e[n]=l,e[o]=t,n=o);else if(s<r&&0>au(u,t))e[n]=u,e[s]=t,n=s;else break e}}return a}function au(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}xe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(My=performance,xe.unstable_now=function(){return My.now()}):(sm=Date,Ey=sm.now(),xe.unstable_now=function(){return sm.now()-Ey});var My,sm,Ey,Ht=[],Ln=[],MP=1,Za=null,ca=3,fm=!1,Uo=!1,Go=!1,mm=!1,Dy=typeof setTimeout=="function"?setTimeout:null,Ry=typeof clearTimeout=="function"?clearTimeout:null,Ty=typeof setImmediate<"u"?setImmediate:null;function tu(e){for(var a=Ct(Ln);a!==null;){if(a.callback===null)nu(Ln);else if(a.startTime<=e)nu(Ln),a.sortIndex=a.expirationTime,cm(Ht,a);else break;a=Ct(Ln)}}function pm(e){if(Go=!1,tu(e),!Uo)if(Ct(Ht)!==null)Uo=!0,xi||(xi=!0,bi());else{var a=Ct(Ln);a!==null&&gm(pm,a.startTime-e)}}var xi=!1,qo=-1,zy=5,Ny=-1;function By(){return mm?!0:!(xe.unstable_now()-Ny<zy)}function um(){if(mm=!1,xi){var e=xe.unstable_now();Ny=e;var a=!0;try{e:{Uo=!1,Go&&(Go=!1,Ry(qo),qo=-1),fm=!0;var t=ca;try{a:{for(tu(e),Za=Ct(Ht);Za!==null&&!(Za.expirationTime>e&&By());){var n=Za.callback;if(typeof n=="function"){Za.callback=null,ca=Za.priorityLevel;var r=n(Za.expirationTime<=e);if(e=xe.unstable_now(),typeof r=="function"){Za.callback=r,tu(e),a=!0;break a}Za===Ct(Ht)&&nu(Ht),tu(e)}else nu(Ht);Za=Ct(Ht)}if(Za!==null)a=!0;else{var i=Ct(Ln);i!==null&&gm(pm,i.startTime-e),a=!1}}break e}finally{Za=null,ca=t,fm=!1}a=void 0}}finally{a?bi():xi=!1}}}var bi;typeof Ty=="function"?bi=function(){Ty(um)}:typeof MessageChannel<"u"?(dm=new MessageChannel,Ay=dm.port2,dm.port1.onmessage=um,bi=function(){Ay.postMessage(null)}):bi=function(){Dy(um,0)};var dm,Ay;function gm(e,a){qo=Dy(function(){e(xe.unstable_now())},a)}xe.unstable_IdlePriority=5;xe.unstable_ImmediatePriority=1;xe.unstable_LowPriority=4;xe.unstable_NormalPriority=3;xe.unstable_Profiling=null;xe.unstable_UserBlockingPriority=2;xe.unstable_cancelCallback=function(e){e.callback=null};xe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):zy=0<e?Math.floor(1e3/e):5};xe.unstable_getCurrentPriorityLevel=function(){return ca};xe.unstable_next=function(e){switch(ca){case 1:case 2:case 3:var a=3;break;default:a=ca}var t=ca;ca=a;try{return e()}finally{ca=t}};xe.unstable_requestPaint=function(){mm=!0};xe.unstable_runWithPriority=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=ca;ca=e;try{return a()}finally{ca=t}};xe.unstable_scheduleCallback=function(e,a,t){var n=xe.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?n+t:n):t=n,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=t+r,e={id:MP++,callback:a,priorityLevel:e,startTime:t,expirationTime:r,sortIndex:-1},t>n?(e.sortIndex=t,cm(Ln,e),Ct(Ht)===null&&e===Ct(Ln)&&(Go?(Ry(qo),qo=-1):Go=!0,gm(pm,t-n))):(e.sortIndex=r,cm(Ht,e),Uo||fm||(Uo=!0,xi||(xi=!0,bi()))),e};xe.unstable_shouldYield=By;xe.unstable_wrapCallback=function(e){var a=ca;return function(){var t=ca;ca=a;try{return e.apply(this,arguments)}finally{ca=t}}}});var Uy=kt((ZA,Oy)=>{"use strict";Oy.exports=Fy()});var Zy=kt(H=>{"use strict";var ym=Symbol.for("react.transitional.element"),EP=Symbol.for("react.portal"),TP=Symbol.for("react.fragment"),AP=Symbol.for("react.strict_mode"),DP=Symbol.for("react.profiler"),RP=Symbol.for("react.consumer"),zP=Symbol.for("react.context"),NP=Symbol.for("react.forward_ref"),BP=Symbol.for("react.suspense"),FP=Symbol.for("react.memo"),$y=Symbol.for("react.lazy"),OP=Symbol.for("react.activity"),Gy=Symbol.iterator;function UP(e){return e===null||typeof e!="object"?null:(e=Gy&&e[Gy]||e["@@iterator"],typeof e=="function"?e:null)}var Wy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},jy=Object.assign,Xy={};function wi(e,a,t){this.props=e,this.context=a,this.refs=Xy,this.updater=t||Wy}wi.prototype.isReactComponent={};wi.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};wi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Qy(){}Qy.prototype=wi.prototype;function bm(e,a,t){this.props=e,this.context=a,this.refs=Xy,this.updater=t||Wy}var xm=bm.prototype=new Qy;xm.constructor=bm;jy(xm,wi.prototype);xm.isPureReactComponent=!0;var qy=Array.isArray;function vm(){}var pe={H:null,A:null,T:null,S:null},Ky=Object.prototype.hasOwnProperty;function _m(e,a,t){var n=t.ref;return{$$typeof:ym,type:e,key:a,ref:n!==void 0?n:null,props:t}}function GP(e,a){return _m(e.type,a,e.props)}function wm(e){return typeof e=="object"&&e!==null&&e.$$typeof===ym}function qP(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return a[t]})}var Vy=/\/+/g;function hm(e,a){return typeof e=="object"&&e!==null&&e.key!=null?qP(""+e.key):a.toString(36)}function VP(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(vm,vm):(e.status="pending",e.then(function(a){e.status==="pending"&&(e.status="fulfilled",e.value=a)},function(a){e.status==="pending"&&(e.status="rejected",e.reason=a)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function _i(e,a,t,n,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case ym:case EP:o=!0;break;case $y:return o=e._init,_i(o(e._payload),a,t,n,r)}}if(o)return r=r(e),o=n===""?"."+hm(e,0):n,qy(r)?(t="",o!=null&&(t=o.replace(Vy,"$&/")+"/"),_i(r,a,t,"",function(u){return u})):r!=null&&(wm(r)&&(r=GP(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Vy,"$&/")+"/")+o)),a.push(r)),1;o=0;var l=n===""?".":n+":";if(qy(e))for(var s=0;s<e.length;s++)n=e[s],i=l+hm(n,s),o+=_i(n,a,t,i,r);else if(s=UP(e),typeof s=="function")for(e=s.call(e),s=0;!(n=e.next()).done;)n=n.value,i=l+hm(n,s++),o+=_i(n,a,t,i,r);else if(i==="object"){if(typeof e.then=="function")return _i(VP(e),a,t,n,r);throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return o}function ru(e,a,t){if(e==null)return e;var n=[],r=0;return _i(e,n,"","",function(i){return a.call(t,i,r++)}),n}function HP(e){if(e._status===-1){var a=e._result;a=a(),a.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var Hy=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},$P={map:ru,forEach:function(e,a,t){ru(e,function(){a.apply(this,arguments)},t)},count:function(e){var a=0;return ru(e,function(){a++}),a},toArray:function(e){return ru(e,function(a){return a})||[]},only:function(e){if(!wm(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};H.Activity=OP;H.Children=$P;H.Component=wi;H.Fragment=TP;H.Profiler=DP;H.PureComponent=bm;H.StrictMode=AP;H.Suspense=BP;H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=pe;H.__COMPILER_RUNTIME={__proto__:null,c:function(e){return pe.H.useMemoCache(e)}};H.cache=function(e){return function(){return e.apply(null,arguments)}};H.cacheSignal=function(){return null};H.cloneElement=function(e,a,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=jy({},e.props),r=e.key;if(a!=null)for(i in a.key!==void 0&&(r=""+a.key),a)!Ky.call(a,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&a.ref===void 0||(n[i]=a[i]);var i=arguments.length-2;if(i===1)n.children=t;else if(1<i){for(var o=Array(i),l=0;l<i;l++)o[l]=arguments[l+2];n.children=o}return _m(e.type,r,n)};H.createContext=function(e){return e={$$typeof:zP,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:RP,_context:e},e};H.createElement=function(e,a,t){var n,r={},i=null;if(a!=null)for(n in a.key!==void 0&&(i=""+a.key),a)Ky.call(a,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(r[n]=a[n]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),s=0;s<o;s++)l[s]=arguments[s+2];r.children=l}if(e&&e.defaultProps)for(n in o=e.defaultProps,o)r[n]===void 0&&(r[n]=o[n]);return _m(e,i,r)};H.createRef=function(){return{current:null}};H.forwardRef=function(e){return{$$typeof:NP,render:e}};H.isValidElement=wm;H.lazy=function(e){return{$$typeof:$y,_payload:{_status:-1,_result:e},_init:HP}};H.memo=function(e,a){return{$$typeof:FP,type:e,compare:a===void 0?null:a}};H.startTransition=function(e){var a=pe.T,t={};pe.T=t;try{var n=e(),r=pe.S;r!==null&&r(t,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(vm,Hy)}catch(i){Hy(i)}finally{a!==null&&t.types!==null&&(a.types=t.types),pe.T=a}};H.unstable_useCacheRefresh=function(){return pe.H.useCacheRefresh()};H.use=function(e){return pe.H.use(e)};H.useActionState=function(e,a,t){return pe.H.useActionState(e,a,t)};H.useCallback=function(e,a){return pe.H.useCallback(e,a)};H.useContext=function(e){return pe.H.useContext(e)};H.useDebugValue=function(){};H.useDeferredValue=function(e,a){return pe.H.useDeferredValue(e,a)};H.useEffect=function(e,a){return pe.H.useEffect(e,a)};H.useEffectEvent=function(e){return pe.H.useEffectEvent(e)};H.useId=function(){return pe.H.useId()};H.useImperativeHandle=function(e,a,t){return pe.H.useImperativeHandle(e,a,t)};H.useInsertionEffect=function(e,a){return pe.H.useInsertionEffect(e,a)};H.useLayoutEffect=function(e,a){return pe.H.useLayoutEffect(e,a)};H.useMemo=function(e,a){return pe.H.useMemo(e,a)};H.useOptimistic=function(e,a){return pe.H.useOptimistic(e,a)};H.useReducer=function(e,a,t){return pe.H.useReducer(e,a,t)};H.useRef=function(e){return pe.H.useRef(e)};H.useState=function(e){return pe.H.useState(e)};H.useSyncExternalStore=function(e,a,t){return pe.H.useSyncExternalStore(e,a,t)};H.useTransition=function(){return pe.H.useTransition()};H.version="19.2.0"});var mt=kt((JA,Yy)=>{"use strict";Yy.exports=Zy()});var e2=kt(va=>{"use strict";var WP=mt();function Jy(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function kn(){}var ha={d:{f:kn,r:function(){throw Error(Jy(522))},D:kn,C:kn,L:kn,m:kn,X:kn,S:kn,M:kn},p:0,findDOMNode:null},jP=Symbol.for("react.portal");function XP(e,a,t){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:jP,key:n==null?null:""+n,children:e,containerInfo:a,implementation:t}}var Vo=WP.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function iu(e,a){if(e==="font")return"";if(typeof a=="string")return a==="use-credentials"?a:""}va.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ha;va.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(Jy(299));return XP(e,a,null,t)};va.flushSync=function(e){var a=Vo.T,t=ha.p;try{if(Vo.T=null,ha.p=2,e)return e()}finally{Vo.T=a,ha.p=t,ha.d.f()}};va.preconnect=function(e,a){typeof e=="string"&&(a?(a=a.crossOrigin,a=typeof a=="string"?a==="use-credentials"?a:"":void 0):a=null,ha.d.C(e,a))};va.prefetchDNS=function(e){typeof e=="string"&&ha.d.D(e)};va.preinit=function(e,a){if(typeof e=="string"&&a&&typeof a.as=="string"){var t=a.as,n=iu(t,a.crossOrigin),r=typeof a.integrity=="string"?a.integrity:void 0,i=typeof a.fetchPriority=="string"?a.fetchPriority:void 0;t==="style"?ha.d.S(e,typeof a.precedence=="string"?a.precedence:void 0,{crossOrigin:n,integrity:r,fetchPriority:i}):t==="script"&&ha.d.X(e,{crossOrigin:n,integrity:r,fetchPriority:i,nonce:typeof a.nonce=="string"?a.nonce:void 0})}};va.preinitModule=function(e,a){if(typeof e=="string")if(typeof a=="object"&&a!==null){if(a.as==null||a.as==="script"){var t=iu(a.as,a.crossOrigin);ha.d.M(e,{crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0})}}else a==null&&ha.d.M(e)};va.preload=function(e,a){if(typeof e=="string"&&typeof a=="object"&&a!==null&&typeof a.as=="string"){var t=a.as,n=iu(t,a.crossOrigin);ha.d.L(e,t,{crossOrigin:n,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,type:typeof a.type=="string"?a.type:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy=="string"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet=="string"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes=="string"?a.imageSizes:void 0,media:typeof a.media=="string"?a.media:void 0})}};va.preloadModule=function(e,a){if(typeof e=="string")if(a){var t=iu(a.as,a.crossOrigin);ha.d.m(e,{as:typeof a.as=="string"&&a.as!=="script"?a.as:void 0,crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0})}else ha.d.m(e)};va.requestFormReset=function(e){ha.d.r(e)};va.unstable_batchedUpdates=function(e,a){return e(a)};va.useFormState=function(e,a,t){return Vo.H.useFormState(e,a,t)};va.useFormStatus=function(){return Vo.H.useHostTransitionStatus()};va.version="19.2.0"});var n2=kt((aD,t2)=>{"use strict";function a2(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a2)}catch(e){console.error(e)}}a2(),t2.exports=e2()});var g_=kt(Ed=>{"use strict";var Ke=Uy(),Mb=mt(),QP=n2();function L(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Eb(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ml(e){var a=e,t=e;if(e.alternate)for(;a.return;)a=a.return;else{e=a;do a=e,(a.flags&4098)!==0&&(t=a.return),e=a.return;while(e)}return a.tag===3?t:null}function Tb(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Ab(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function r2(e){if(Ml(e)!==e)throw Error(L(188))}function KP(e){var a=e.alternate;if(!a){if(a=Ml(e),a===null)throw Error(L(188));return a!==e?null:e}for(var t=e,n=a;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(n=r.return,n!==null){t=n;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return r2(r),e;if(i===n)return r2(r),a;i=i.sibling}throw Error(L(188))}if(t.return!==n.return)t=r,n=i;else{for(var o=!1,l=r.child;l;){if(l===t){o=!0,t=r,n=i;break}if(l===n){o=!0,n=r,t=i;break}l=l.sibling}if(!o){for(l=i.child;l;){if(l===t){o=!0,t=i,n=r;break}if(l===n){o=!0,n=i,t=r;break}l=l.sibling}if(!o)throw Error(L(189))}}if(t.alternate!==n)throw Error(L(190))}if(t.tag!==3)throw Error(L(188));return t.stateNode.current===t?e:a}function Db(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=Db(e),a!==null)return a;e=e.sibling}return null}var ve=Object.assign,ZP=Symbol.for("react.element"),ou=Symbol.for("react.transitional.element"),Zo=Symbol.for("react.portal"),Ii=Symbol.for("react.fragment"),Rb=Symbol.for("react.strict_mode"),tp=Symbol.for("react.profiler"),zb=Symbol.for("react.consumer"),Yt=Symbol.for("react.context"),Zp=Symbol.for("react.forward_ref"),np=Symbol.for("react.suspense"),rp=Symbol.for("react.suspense_list"),Yp=Symbol.for("react.memo"),Cn=Symbol.for("react.lazy"),ip=Symbol.for("react.activity"),YP=Symbol.for("react.memo_cache_sentinel"),i2=Symbol.iterator;function Ho(e){return e===null||typeof e!="object"?null:(e=i2&&e[i2]||e["@@iterator"],typeof e=="function"?e:null)}var JP=Symbol.for("react.client.reference");function op(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===JP?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ii:return"Fragment";case tp:return"Profiler";case Rb:return"StrictMode";case np:return"Suspense";case rp:return"SuspenseList";case ip:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Zo:return"Portal";case Yt:return e.displayName||"Context";case zb:return(e._context.displayName||"Context")+".Consumer";case Zp:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Yp:return a=e.displayName||null,a!==null?a:op(e.type)||"Memo";case Cn:a=e._payload,e=e._init;try{return op(e(a))}catch{}}return null}var Yo=Array.isArray,U=Mb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ae=QP.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ir={pending:!1,data:null,method:null,action:null},lp=[],Mi=-1;function Tt(e){return{current:e}}function aa(e){0>Mi||(e.current=lp[Mi],lp[Mi]=null,Mi--)}function fe(e,a){Mi++,lp[Mi]=e.current,e.current=a}var Et=Tt(null),gl=Tt(null),Bn=Tt(null),Ou=Tt(null);function Uu(e,a){switch(fe(Bn,a),fe(gl,e),fe(Et,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?fb(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=fb(a),e=a_(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}aa(Et),fe(Et,e)}function ji(){aa(Et),aa(gl),aa(Bn)}function sp(e){e.memoizedState!==null&&fe(Ou,e);var a=Et.current,t=a_(a,e.type);a!==t&&(fe(gl,e),fe(Et,t))}function Gu(e){gl.current===e&&(aa(Et),aa(gl)),Ou.current===e&&(aa(Ou),Cl._currentValue=Ir)}var Sm,o2;function Lr(e){if(Sm===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);Sm=a&&a[1]||"",o2=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Sm+e+o2}var Lm=!1;function km(e,a){if(!e||Lm)return"";Lm=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(a){var c=function(){throw Error()};if(Object.defineProperty(c.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(c,[])}catch(p){var f=p}Reflect.construct(e,[],c)}else{try{c.call()}catch(p){f=p}e.call(c.prototype)}}else{try{throw Error()}catch(p){f=p}(c=e())&&typeof c.catch=="function"&&c.catch(function(){})}}catch(p){if(p&&f&&typeof p.stack=="string")return[p.stack,f.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),o=i[0],l=i[1];if(o&&l){var s=o.split(`
`),u=l.split(`
`);for(r=n=0;n<s.length&&!s[n].includes("DetermineComponentFrameRoot");)n++;for(;r<u.length&&!u[r].includes("DetermineComponentFrameRoot");)r++;if(n===s.length||r===u.length)for(n=s.length-1,r=u.length-1;1<=n&&0<=r&&s[n]!==u[r];)r--;for(;1<=n&&0<=r;n--,r--)if(s[n]!==u[r]){if(n!==1||r!==1)do if(n--,r--,0>r||s[n]!==u[r]){var d=`
`+s[n].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=n&&0<=r);break}}}finally{Lm=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Lr(t):""}function e5(e,a){switch(e.tag){case 26:case 27:case 5:return Lr(e.type);case 16:return Lr("Lazy");case 13:return e.child!==a&&a!==null?Lr("Suspense Fallback"):Lr("Suspense");case 19:return Lr("SuspenseList");case 0:case 15:return km(e.type,!1);case 11:return km(e.type.render,!1);case 1:return km(e.type,!0);case 31:return Lr("Activity");default:return""}}function l2(e){try{var a="",t=null;do a+=e5(e,t),t=e,e=e.return;while(e);return a}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var up=Object.prototype.hasOwnProperty,Jp=Ke.unstable_scheduleCallback,Cm=Ke.unstable_cancelCallback,a5=Ke.unstable_shouldYield,t5=Ke.unstable_requestPaint,Ba=Ke.unstable_now,n5=Ke.unstable_getCurrentPriorityLevel,Nb=Ke.unstable_ImmediatePriority,Bb=Ke.unstable_UserBlockingPriority,qu=Ke.unstable_NormalPriority,r5=Ke.unstable_LowPriority,Fb=Ke.unstable_IdlePriority,i5=Ke.log,o5=Ke.unstable_setDisableYieldValue,El=null,Fa=null;function An(e){if(typeof i5=="function"&&o5(e),Fa&&typeof Fa.setStrictMode=="function")try{Fa.setStrictMode(El,e)}catch{}}var Oa=Math.clz32?Math.clz32:u5,l5=Math.log,s5=Math.LN2;function u5(e){return e>>>=0,e===0?32:31-(l5(e)/s5|0)|0}var lu=256,su=262144,uu=4194304;function kr(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function pd(e,a,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var l=n&134217727;return l!==0?(n=l&~i,n!==0?r=kr(n):(o&=l,o!==0?r=kr(o):t||(t=l&~e,t!==0&&(r=kr(t))))):(l=n&~i,l!==0?r=kr(l):o!==0?r=kr(o):t||(t=n&~e,t!==0&&(r=kr(t)))),r===0?0:a!==0&&a!==r&&(a&i)===0&&(i=r&-r,t=a&-a,i>=t||i===32&&(t&4194048)!==0)?a:r}function Tl(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function d5(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ob(){var e=uu;return uu<<=1,(uu&62914560)===0&&(uu=4194304),e}function Pm(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function Al(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function c5(e,a,t,n,r,i){var o=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(t=o&~t;0<t;){var d=31-Oa(t),c=1<<d;l[d]=0,s[d]=-1;var f=u[d];if(f!==null)for(u[d]=null,d=0;d<f.length;d++){var p=f[d];p!==null&&(p.lane&=-536870913)}t&=~c}n!==0&&Ub(e,n,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(o&~a))}function Ub(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var n=31-Oa(a);e.entangledLanes|=a,e.entanglements[n]=e.entanglements[n]|1073741824|t&261930}function Gb(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var n=31-Oa(t),r=1<<n;r&a|e[n]&a&&(e[n]|=a),t&=~r}}function qb(e,a){var t=a&-a;return t=(t&42)!==0?1:eg(t),(t&(e.suspendedLanes|a))!==0?0:t}function eg(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ag(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Vb(){var e=ae.p;return e!==0?e:(e=window.event,e===void 0?32:f_(e.type))}function s2(e,a){var t=ae.p;try{return ae.p=e,a()}finally{ae.p=t}}var Kn=Math.random().toString(36).slice(2),ia="__reactFiber$"+Kn,Ia="__reactProps$"+Kn,ro="__reactContainer$"+Kn,dp="__reactEvents$"+Kn,f5="__reactListeners$"+Kn,m5="__reactHandles$"+Kn,u2="__reactResources$"+Kn,Dl="__reactMarker$"+Kn;function tg(e){delete e[ia],delete e[Ia],delete e[dp],delete e[f5],delete e[m5]}function Ei(e){var a=e[ia];if(a)return a;for(var t=e.parentNode;t;){if(a=t[ro]||t[ia]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=vb(e);e!==null;){if(t=e[ia])return t;e=vb(e)}return a}e=t,t=e.parentNode}return null}function io(e){if(e=e[ia]||e[ro]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function Jo(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(L(33))}function Ui(e){var a=e[u2];return a||(a=e[u2]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function ea(e){e[Dl]=!0}var Hb=new Set,$b={};function Fr(e,a){Xi(e,a),Xi(e+"Capture",a)}function Xi(e,a){for($b[e]=a,e=0;e<a.length;e++)Hb.add(a[e])}var p5=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),d2={},c2={};function g5(e){return up.call(c2,e)?!0:up.call(d2,e)?!1:p5.test(e)?c2[e]=!0:(d2[e]=!0,!1)}function Lu(e,a,t){if(g5(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var n=a.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,""+t)}}function du(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,""+t)}}function $t(e,a,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,""+n)}}function Ja(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Wb(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function h5(e,a,t){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,i=n.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return r.call(this)},set:function(o){t=""+o,i.call(this,o)}}),Object.defineProperty(e,a,{enumerable:n.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function cp(e){if(!e._valueTracker){var a=Wb(e)?"checked":"value";e._valueTracker=h5(e,a,""+e[a])}}function jb(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),n="";return e&&(n=Wb(e)?e.checked?"true":"false":e.value),e=n,e!==t?(a.setValue(e),!0):!1}function Vu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var v5=/[\n"\\]/g;function tt(e){return e.replace(v5,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function fp(e,a,t,n,r,i,o,l){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),a!=null?o==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+Ja(a)):e.value!==""+Ja(a)&&(e.value=""+Ja(a)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),a!=null?mp(e,o,Ja(a)):t!=null?mp(e,o,Ja(t)):n!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+Ja(l):e.removeAttribute("name")}function Xb(e,a,t,n,r,i,o,l){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),a!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||a!=null)){cp(e);return}t=t!=null?""+Ja(t):"",a=a!=null?""+Ja(a):t,l||a===e.value||(e.value=a),e.defaultValue=a}n=n??r,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=l?e.checked:!!n,e.defaultChecked=!!n,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),cp(e)}function mp(e,a,t){a==="number"&&Vu(e.ownerDocument)===e||e.defaultValue===""+t||(e.defaultValue=""+t)}function Gi(e,a,t,n){if(e=e.options,a){a={};for(var r=0;r<t.length;r++)a["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=a.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&n&&(e[t].defaultSelected=!0)}else{for(t=""+Ja(t),a=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,n&&(e[r].defaultSelected=!0);return}a!==null||e[r].disabled||(a=e[r])}a!==null&&(a.selected=!0)}}function Qb(e,a,t){if(a!=null&&(a=""+Ja(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+Ja(t):""}function Kb(e,a,t,n){if(a==null){if(n!=null){if(t!=null)throw Error(L(92));if(Yo(n)){if(1<n.length)throw Error(L(93));n=n[0]}t=n}t==null&&(t=""),a=t}t=Ja(a),e.defaultValue=t,n=e.textContent,n===t&&n!==""&&n!==null&&(e.value=n),cp(e)}function Qi(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var y5=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function f2(e,a,t){var n=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?n?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":n?e.setProperty(a,t):typeof t!="number"||t===0||y5.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function Zb(e,a,t){if(a!=null&&typeof a!="object")throw Error(L(62));if(e=e.style,t!=null){for(var n in t)!t.hasOwnProperty(n)||a!=null&&a.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var r in a)n=a[r],a.hasOwnProperty(r)&&t[r]!==n&&f2(e,r,n)}else for(var i in a)a.hasOwnProperty(i)&&f2(e,i,a[i])}function ng(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var b5=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),x5=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ku(e){return x5.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Jt(){}var pp=null;function rg(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ti=null,qi=null;function m2(e){var a=io(e);if(a&&(e=a.stateNode)){var t=e[Ia]||null;e:switch(e=a.stateNode,a.type){case"input":if(fp(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+tt(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var n=t[a];if(n!==e&&n.form===e.form){var r=n[Ia]||null;if(!r)throw Error(L(90));fp(n,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(a=0;a<t.length;a++)n=t[a],n.form===e.form&&jb(n)}break e;case"textarea":Qb(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&Gi(e,!!t.multiple,a,!1)}}}var Im=!1;function Yb(e,a,t){if(Im)return e(a,t);Im=!0;try{var n=e(a);return n}finally{if(Im=!1,(Ti!==null||qi!==null)&&(Cd(),Ti&&(a=Ti,e=qi,qi=Ti=null,m2(a),e)))for(a=0;a<e.length;a++)m2(e[a])}}function hl(e,a){var t=e.stateNode;if(t===null)return null;var n=t[Ia]||null;if(n===null)return null;t=n[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(L(231,a,typeof t));return t}var rn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),gp=!1;if(rn)try{Si={},Object.defineProperty(Si,"passive",{get:function(){gp=!0}}),window.addEventListener("test",Si,Si),window.removeEventListener("test",Si,Si)}catch{gp=!1}var Si,Dn=null,ig=null,Cu=null;function Jb(){if(Cu)return Cu;var e,a=ig,t=a.length,n,r="value"in Dn?Dn.value:Dn.textContent,i=r.length;for(e=0;e<t&&a[e]===r[e];e++);var o=t-e;for(n=1;n<=o&&a[t-n]===r[i-n];n++);return Cu=r.slice(e,1<n?1-n:void 0)}function Pu(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function cu(){return!0}function p2(){return!1}function Ma(e){function a(t,n,r,i,o){this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(t=e[l],this[l]=t?t(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?cu:p2,this.isPropagationStopped=p2,this}return ve(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=cu)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=cu)},persist:function(){},isPersistent:cu}),a}var Or={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gd=Ma(Or),Rl=ve({},Or,{view:0,detail:0}),_5=Ma(Rl),Mm,Em,$o,hd=ve({},Rl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:og,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==$o&&($o&&e.type==="mousemove"?(Mm=e.screenX-$o.screenX,Em=e.screenY-$o.screenY):Em=Mm=0,$o=e),Mm)},movementY:function(e){return"movementY"in e?e.movementY:Em}}),g2=Ma(hd),w5=ve({},hd,{dataTransfer:0}),S5=Ma(w5),L5=ve({},Rl,{relatedTarget:0}),Tm=Ma(L5),k5=ve({},Or,{animationName:0,elapsedTime:0,pseudoElement:0}),C5=Ma(k5),P5=ve({},Or,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),I5=Ma(P5),M5=ve({},Or,{data:0}),h2=Ma(M5),E5={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},T5={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},A5={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function D5(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=A5[e])?!!a[e]:!1}function og(){return D5}var R5=ve({},Rl,{key:function(e){if(e.key){var a=E5[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Pu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?T5[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:og,charCode:function(e){return e.type==="keypress"?Pu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Pu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),z5=Ma(R5),N5=ve({},hd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),v2=Ma(N5),B5=ve({},Rl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:og}),F5=Ma(B5),O5=ve({},Or,{propertyName:0,elapsedTime:0,pseudoElement:0}),U5=Ma(O5),G5=ve({},hd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),q5=Ma(G5),V5=ve({},Or,{newState:0,oldState:0}),H5=Ma(V5),$5=[9,13,27,32],lg=rn&&"CompositionEvent"in window,tl=null;rn&&"documentMode"in document&&(tl=document.documentMode);var W5=rn&&"TextEvent"in window&&!tl,e1=rn&&(!lg||tl&&8<tl&&11>=tl),y2=" ",b2=!1;function a1(e,a){switch(e){case"keyup":return $5.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function t1(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ai=!1;function j5(e,a){switch(e){case"compositionend":return t1(a);case"keypress":return a.which!==32?null:(b2=!0,y2);case"textInput":return e=a.data,e===y2&&b2?null:e;default:return null}}function X5(e,a){if(Ai)return e==="compositionend"||!lg&&a1(e,a)?(e=Jb(),Cu=ig=Dn=null,Ai=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return e1&&a.locale!=="ko"?null:a.data;default:return null}}var Q5={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function x2(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!Q5[e.type]:a==="textarea"}function n1(e,a,t,n){Ti?qi?qi.push(n):qi=[n]:Ti=n,a=ld(a,"onChange"),0<a.length&&(t=new gd("onChange","change",null,t,n),e.push({event:t,listeners:a}))}var nl=null,vl=null;function K5(e){Yx(e,0)}function vd(e){var a=Jo(e);if(jb(a))return e}function _2(e,a){if(e==="change")return a}var r1=!1;rn&&(rn?(mu="oninput"in document,mu||(Am=document.createElement("div"),Am.setAttribute("oninput","return;"),mu=typeof Am.oninput=="function"),fu=mu):fu=!1,r1=fu&&(!document.documentMode||9<document.documentMode));var fu,mu,Am;function w2(){nl&&(nl.detachEvent("onpropertychange",i1),vl=nl=null)}function i1(e){if(e.propertyName==="value"&&vd(vl)){var a=[];n1(a,vl,e,rg(e)),Yb(K5,a)}}function Z5(e,a,t){e==="focusin"?(w2(),nl=a,vl=t,nl.attachEvent("onpropertychange",i1)):e==="focusout"&&w2()}function Y5(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return vd(vl)}function J5(e,a){if(e==="click")return vd(a)}function e8(e,a){if(e==="input"||e==="change")return vd(a)}function a8(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var Ga=typeof Object.is=="function"?Object.is:a8;function yl(e,a){if(Ga(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),n=Object.keys(a);if(t.length!==n.length)return!1;for(n=0;n<t.length;n++){var r=t[n];if(!up.call(a,r)||!Ga(e[r],a[r]))return!1}return!0}function S2(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function L2(e,a){var t=S2(e);e=0;for(var n;t;){if(t.nodeType===3){if(n=e+t.textContent.length,e<=a&&n>=a)return{node:t,offset:a-e};e=n}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=S2(t)}}function o1(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?o1(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function l1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Vu(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=Vu(e.document)}return a}function sg(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var t8=rn&&"documentMode"in document&&11>=document.documentMode,Di=null,hp=null,rl=null,vp=!1;function k2(e,a,t){var n=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;vp||Di==null||Di!==Vu(n)||(n=Di,"selectionStart"in n&&sg(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),rl&&yl(rl,n)||(rl=n,n=ld(hp,"onSelect"),0<n.length&&(a=new gd("onSelect","select",null,a,t),e.push({event:a,listeners:n}),a.target=Di)))}function Sr(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var Ri={animationend:Sr("Animation","AnimationEnd"),animationiteration:Sr("Animation","AnimationIteration"),animationstart:Sr("Animation","AnimationStart"),transitionrun:Sr("Transition","TransitionRun"),transitionstart:Sr("Transition","TransitionStart"),transitioncancel:Sr("Transition","TransitionCancel"),transitionend:Sr("Transition","TransitionEnd")},Dm={},s1={};rn&&(s1=document.createElement("div").style,"AnimationEvent"in window||(delete Ri.animationend.animation,delete Ri.animationiteration.animation,delete Ri.animationstart.animation),"TransitionEvent"in window||delete Ri.transitionend.transition);function Ur(e){if(Dm[e])return Dm[e];if(!Ri[e])return e;var a=Ri[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in s1)return Dm[e]=a[t];return e}var u1=Ur("animationend"),d1=Ur("animationiteration"),c1=Ur("animationstart"),n8=Ur("transitionrun"),r8=Ur("transitionstart"),i8=Ur("transitioncancel"),f1=Ur("transitionend"),m1=new Map,yp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");yp.push("scrollEnd");function ht(e,a){m1.set(e,a),Fr(a,[e])}var Hu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ya=[],zi=0,ug=0;function yd(){for(var e=zi,a=ug=zi=0;a<e;){var t=Ya[a];Ya[a++]=null;var n=Ya[a];Ya[a++]=null;var r=Ya[a];Ya[a++]=null;var i=Ya[a];if(Ya[a++]=null,n!==null&&r!==null){var o=n.pending;o===null?r.next=r:(r.next=o.next,o.next=r),n.pending=r}i!==0&&p1(t,r,i)}}function bd(e,a,t,n){Ya[zi++]=e,Ya[zi++]=a,Ya[zi++]=t,Ya[zi++]=n,ug|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function dg(e,a,t,n){return bd(e,a,t,n),$u(e)}function Gr(e,a){return bd(e,null,null,a),$u(e)}function p1(e,a,t){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,n=i.alternate,n!==null&&(n.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&a!==null&&(r=31-Oa(t),e=i.hiddenUpdates,n=e[r],n===null?e[r]=[a]:n.push(a),a.lane=t|536870912),i):null}function $u(e){if(50<ml)throw ml=0,Op=null,Error(L(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var Ni={};function o8(e,a,t,n){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function za(e,a,t,n){return new o8(e,a,t,n)}function cg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function an(e,a){var t=e.alternate;return t===null?(t=za(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&65011712,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function g1(e,a){e.flags&=65011714;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function Iu(e,a,t,n,r,i){var o=0;if(n=e,typeof e=="function")cg(e)&&(o=1);else if(typeof e=="string")o=uI(e,t,Et.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case ip:return e=za(31,t,a,r),e.elementType=ip,e.lanes=i,e;case Ii:return Mr(t.children,r,i,a);case Rb:o=8,r|=24;break;case tp:return e=za(12,t,a,r|2),e.elementType=tp,e.lanes=i,e;case np:return e=za(13,t,a,r),e.elementType=np,e.lanes=i,e;case rp:return e=za(19,t,a,r),e.elementType=rp,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Yt:o=10;break e;case zb:o=9;break e;case Zp:o=11;break e;case Yp:o=14;break e;case Cn:o=16,n=null;break e}o=29,t=Error(L(130,e===null?"null":typeof e,"")),n=null}return a=za(o,t,a,r),a.elementType=e,a.type=n,a.lanes=i,a}function Mr(e,a,t,n){return e=za(7,e,n,a),e.lanes=t,e}function Rm(e,a,t){return e=za(6,e,null,a),e.lanes=t,e}function h1(e){var a=za(18,null,null,0);return a.stateNode=e,a}function zm(e,a,t){return a=za(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var C2=new WeakMap;function nt(e,a){if(typeof e=="object"&&e!==null){var t=C2.get(e);return t!==void 0?t:(a={value:e,source:a,stack:l2(a)},C2.set(e,a),a)}return{value:e,source:a,stack:l2(a)}}var Bi=[],Fi=0,Wu=null,bl=0,et=[],at=0,Wn=null,Pt=1,It="";function Kt(e,a){Bi[Fi++]=bl,Bi[Fi++]=Wu,Wu=e,bl=a}function v1(e,a,t){et[at++]=Pt,et[at++]=It,et[at++]=Wn,Wn=e;var n=Pt;e=It;var r=32-Oa(n)-1;n&=~(1<<r),t+=1;var i=32-Oa(a)+r;if(30<i){var o=r-r%5;i=(n&(1<<o)-1).toString(32),n>>=o,r-=o,Pt=1<<32-Oa(a)+r|t<<r|n,It=i+e}else Pt=1<<i|t<<r|n,It=e}function fg(e){e.return!==null&&(Kt(e,1),v1(e,1,0))}function mg(e){for(;e===Wu;)Wu=Bi[--Fi],Bi[Fi]=null,bl=Bi[--Fi],Bi[Fi]=null;for(;e===Wn;)Wn=et[--at],et[at]=null,It=et[--at],et[at]=null,Pt=et[--at],et[at]=null}function y1(e,a){et[at++]=Pt,et[at++]=It,et[at++]=Wn,Pt=a.id,It=a.overflow,Wn=e}var oa=null,he=null,Y=!1,Fn=null,rt=!1,bp=Error(L(519));function jn(e){var a=Error(L(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xl(nt(a,e)),bp}function P2(e){var a=e.stateNode,t=e.type,n=e.memoizedProps;switch(a[ia]=e,a[Ia]=n,t){case"dialog":Q("cancel",a),Q("close",a);break;case"iframe":case"object":case"embed":Q("load",a);break;case"video":case"audio":for(t=0;t<Ll.length;t++)Q(Ll[t],a);break;case"source":Q("error",a);break;case"img":case"image":case"link":Q("error",a),Q("load",a);break;case"details":Q("toggle",a);break;case"input":Q("invalid",a),Xb(a,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Q("invalid",a);break;case"textarea":Q("invalid",a),Kb(a,n.value,n.defaultValue,n.children)}t=n.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||n.suppressHydrationWarning===!0||e_(a.textContent,t)?(n.popover!=null&&(Q("beforetoggle",a),Q("toggle",a)),n.onScroll!=null&&Q("scroll",a),n.onScrollEnd!=null&&Q("scrollend",a),n.onClick!=null&&(a.onclick=Jt),a=!0):a=!1,a||jn(e,!0)}function I2(e){for(oa=e.return;oa;)switch(oa.tag){case 5:case 31:case 13:rt=!1;return;case 27:case 3:rt=!0;return;default:oa=oa.return}}function Li(e){if(e!==oa)return!1;if(!Y)return I2(e),Y=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Hp(e.type,e.memoizedProps)),t=!t),t&&he&&jn(e),I2(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(L(317));he=hb(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(L(317));he=hb(e)}else a===27?(a=he,Zn(e.type)?(e=Xp,Xp=null,he=e):he=a):he=oa?ot(e.stateNode.nextSibling):null;return!0}function Dr(){he=oa=null,Y=!1}function Nm(){var e=Fn;return e!==null&&(Ca===null?Ca=e:Ca.push.apply(Ca,e),Fn=null),e}function xl(e){Fn===null?Fn=[e]:Fn.push(e)}var xp=Tt(null),qr=null,en=null;function In(e,a,t){fe(xp,a._currentValue),a._currentValue=t}function tn(e){e._currentValue=xp.current,aa(xp)}function _p(e,a,t){for(;e!==null;){var n=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,n!==null&&(n.childLanes|=a)):n!==null&&(n.childLanes&a)!==a&&(n.childLanes|=a),e===t)break;e=e.return}}function wp(e,a,t,n){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var o=r.child;i=i.firstContext;e:for(;i!==null;){var l=i;i=r;for(var s=0;s<a.length;s++)if(l.context===a[s]){i.lanes|=t,l=i.alternate,l!==null&&(l.lanes|=t),_p(i.return,t,e),n||(o=null);break e}i=l.next}}else if(r.tag===18){if(o=r.return,o===null)throw Error(L(341));o.lanes|=t,i=o.alternate,i!==null&&(i.lanes|=t),_p(o,t,e),o=null}else o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}}function oo(e,a,t,n){e=null;for(var r=a,i=!1;r!==null;){if(!i){if((r.flags&524288)!==0)i=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var o=r.alternate;if(o===null)throw Error(L(387));if(o=o.memoizedProps,o!==null){var l=r.type;Ga(r.pendingProps.value,o.value)||(e!==null?e.push(l):e=[l])}}else if(r===Ou.current){if(o=r.alternate,o===null)throw Error(L(387));o.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Cl):e=[Cl])}r=r.return}e!==null&&wp(a,e,t,n),a.flags|=262144}function ju(e){for(e=e.firstContext;e!==null;){if(!Ga(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Rr(e){qr=e,en=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function la(e){return b1(qr,e)}function pu(e,a){return qr===null&&Rr(e),b1(e,a)}function b1(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},en===null){if(e===null)throw Error(L(308));en=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else en=en.next=a;return t}var l8=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},s8=Ke.unstable_scheduleCallback,u8=Ke.unstable_NormalPriority,Ve={$$typeof:Yt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pg(){return{controller:new l8,data:new Map,refCount:0}}function zl(e){e.refCount--,e.refCount===0&&s8(u8,function(){e.controller.abort()})}var il=null,Sp=0,Ki=0,Vi=null;function d8(e,a){if(il===null){var t=il=[];Sp=0,Ki=Og(),Vi={status:"pending",value:void 0,then:function(n){t.push(n)}}}return Sp++,a.then(M2,M2),a}function M2(){if(--Sp===0&&il!==null){Vi!==null&&(Vi.status="fulfilled");var e=il;il=null,Ki=0,Vi=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function c8(e,a){var t=[],n={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){n.status="fulfilled",n.value=a;for(var r=0;r<t.length;r++)(0,t[r])(a)},function(r){for(n.status="rejected",n.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),n}var E2=U.S;U.S=function(e,a){Dx=Ba(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&d8(e,a),E2!==null&&E2(e,a)};var Er=Tt(null);function gg(){var e=Er.current;return e!==null?e:de.pooledCache}function Mu(e,a){a===null?fe(Er,Er.current):fe(Er,a.pool)}function x1(){var e=gg();return e===null?null:{parent:Ve._currentValue,pool:e}}var lo=Error(L(460)),hg=Error(L(474)),xd=Error(L(542)),Xu={then:function(){}};function T2(e){return e=e.status,e==="fulfilled"||e==="rejected"}function _1(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(Jt,Jt),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,D2(e),e;default:if(typeof a.status=="string")a.then(Jt,Jt);else{if(e=de,e!==null&&100<e.shellSuspendCounter)throw Error(L(482));e=a,e.status="pending",e.then(function(n){if(a.status==="pending"){var r=a;r.status="fulfilled",r.value=n}},function(n){if(a.status==="pending"){var r=a;r.status="rejected",r.reason=n}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,D2(e),e}throw Tr=a,lo}}function Cr(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Tr=t,lo):t}}var Tr=null;function A2(){if(Tr===null)throw Error(L(459));var e=Tr;return Tr=null,e}function D2(e){if(e===lo||e===xd)throw Error(L(483))}var Hi=null,_l=0;function gu(e){var a=_l;return _l+=1,Hi===null&&(Hi=[]),_1(Hi,e,a)}function Wo(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function hu(e,a){throw a.$$typeof===ZP?Error(L(525)):(e=Object.prototype.toString.call(a),Error(L(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function w1(e){function a(m,g){if(e){var v=m.deletions;v===null?(m.deletions=[g],m.flags|=16):v.push(g)}}function t(m,g){if(!e)return null;for(;g!==null;)a(m,g),g=g.sibling;return null}function n(m){for(var g=new Map;m!==null;)m.key!==null?g.set(m.key,m):g.set(m.index,m),m=m.sibling;return g}function r(m,g){return m=an(m,g),m.index=0,m.sibling=null,m}function i(m,g,v){return m.index=v,e?(v=m.alternate,v!==null?(v=v.index,v<g?(m.flags|=67108866,g):v):(m.flags|=67108866,g)):(m.flags|=1048576,g)}function o(m){return e&&m.alternate===null&&(m.flags|=67108866),m}function l(m,g,v,b){return g===null||g.tag!==6?(g=Rm(v,m.mode,b),g.return=m,g):(g=r(g,v),g.return=m,g)}function s(m,g,v,b){var S=v.type;return S===Ii?d(m,g,v.props.children,b,v.key):g!==null&&(g.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Cn&&Cr(S)===g.type)?(g=r(g,v.props),Wo(g,v),g.return=m,g):(g=Iu(v.type,v.key,v.props,null,m.mode,b),Wo(g,v),g.return=m,g)}function u(m,g,v,b){return g===null||g.tag!==4||g.stateNode.containerInfo!==v.containerInfo||g.stateNode.implementation!==v.implementation?(g=zm(v,m.mode,b),g.return=m,g):(g=r(g,v.children||[]),g.return=m,g)}function d(m,g,v,b,S){return g===null||g.tag!==7?(g=Mr(v,m.mode,b,S),g.return=m,g):(g=r(g,v),g.return=m,g)}function c(m,g,v){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=Rm(""+g,m.mode,v),g.return=m,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ou:return v=Iu(g.type,g.key,g.props,null,m.mode,v),Wo(v,g),v.return=m,v;case Zo:return g=zm(g,m.mode,v),g.return=m,g;case Cn:return g=Cr(g),c(m,g,v)}if(Yo(g)||Ho(g))return g=Mr(g,m.mode,v,null),g.return=m,g;if(typeof g.then=="function")return c(m,gu(g),v);if(g.$$typeof===Yt)return c(m,pu(m,g),v);hu(m,g)}return null}function f(m,g,v,b){var S=g!==null?g.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return S!==null?null:l(m,g,""+v,b);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ou:return v.key===S?s(m,g,v,b):null;case Zo:return v.key===S?u(m,g,v,b):null;case Cn:return v=Cr(v),f(m,g,v,b)}if(Yo(v)||Ho(v))return S!==null?null:d(m,g,v,b,null);if(typeof v.then=="function")return f(m,g,gu(v),b);if(v.$$typeof===Yt)return f(m,g,pu(m,v),b);hu(m,v)}return null}function p(m,g,v,b,S){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return m=m.get(v)||null,l(g,m,""+b,S);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case ou:return m=m.get(b.key===null?v:b.key)||null,s(g,m,b,S);case Zo:return m=m.get(b.key===null?v:b.key)||null,u(g,m,b,S);case Cn:return b=Cr(b),p(m,g,v,b,S)}if(Yo(b)||Ho(b))return m=m.get(v)||null,d(g,m,b,S,null);if(typeof b.then=="function")return p(m,g,v,gu(b),S);if(b.$$typeof===Yt)return p(m,g,v,pu(g,b),S);hu(g,b)}return null}function h(m,g,v,b){for(var S=null,M=null,P=g,D=g=0,N=null;P!==null&&D<v.length;D++){P.index>D?(N=P,P=null):N=P.sibling;var R=f(m,P,v[D],b);if(R===null){P===null&&(P=N);break}e&&P&&R.alternate===null&&a(m,P),g=i(R,g,D),M===null?S=R:M.sibling=R,M=R,P=N}if(D===v.length)return t(m,P),Y&&Kt(m,D),S;if(P===null){for(;D<v.length;D++)P=c(m,v[D],b),P!==null&&(g=i(P,g,D),M===null?S=P:M.sibling=P,M=P);return Y&&Kt(m,D),S}for(P=n(P);D<v.length;D++)N=p(P,m,D,v[D],b),N!==null&&(e&&N.alternate!==null&&P.delete(N.key===null?D:N.key),g=i(N,g,D),M===null?S=N:M.sibling=N,M=N);return e&&P.forEach(function(B){return a(m,B)}),Y&&Kt(m,D),S}function y(m,g,v,b){if(v==null)throw Error(L(151));for(var S=null,M=null,P=g,D=g=0,N=null,R=v.next();P!==null&&!R.done;D++,R=v.next()){P.index>D?(N=P,P=null):N=P.sibling;var B=f(m,P,R.value,b);if(B===null){P===null&&(P=N);break}e&&P&&B.alternate===null&&a(m,P),g=i(B,g,D),M===null?S=B:M.sibling=B,M=B,P=N}if(R.done)return t(m,P),Y&&Kt(m,D),S;if(P===null){for(;!R.done;D++,R=v.next())R=c(m,R.value,b),R!==null&&(g=i(R,g,D),M===null?S=R:M.sibling=R,M=R);return Y&&Kt(m,D),S}for(P=n(P);!R.done;D++,R=v.next())R=p(P,m,D,R.value,b),R!==null&&(e&&R.alternate!==null&&P.delete(R.key===null?D:R.key),g=i(R,g,D),M===null?S=R:M.sibling=R,M=R);return e&&P.forEach(function(F){return a(m,F)}),Y&&Kt(m,D),S}function _(m,g,v,b){if(typeof v=="object"&&v!==null&&v.type===Ii&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case ou:e:{for(var S=v.key;g!==null;){if(g.key===S){if(S=v.type,S===Ii){if(g.tag===7){t(m,g.sibling),b=r(g,v.props.children),b.return=m,m=b;break e}}else if(g.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Cn&&Cr(S)===g.type){t(m,g.sibling),b=r(g,v.props),Wo(b,v),b.return=m,m=b;break e}t(m,g);break}else a(m,g);g=g.sibling}v.type===Ii?(b=Mr(v.props.children,m.mode,b,v.key),b.return=m,m=b):(b=Iu(v.type,v.key,v.props,null,m.mode,b),Wo(b,v),b.return=m,m=b)}return o(m);case Zo:e:{for(S=v.key;g!==null;){if(g.key===S)if(g.tag===4&&g.stateNode.containerInfo===v.containerInfo&&g.stateNode.implementation===v.implementation){t(m,g.sibling),b=r(g,v.children||[]),b.return=m,m=b;break e}else{t(m,g);break}else a(m,g);g=g.sibling}b=zm(v,m.mode,b),b.return=m,m=b}return o(m);case Cn:return v=Cr(v),_(m,g,v,b)}if(Yo(v))return h(m,g,v,b);if(Ho(v)){if(S=Ho(v),typeof S!="function")throw Error(L(150));return v=S.call(v),y(m,g,v,b)}if(typeof v.then=="function")return _(m,g,gu(v),b);if(v.$$typeof===Yt)return _(m,g,pu(m,v),b);hu(m,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,g!==null&&g.tag===6?(t(m,g.sibling),b=r(g,v),b.return=m,m=b):(t(m,g),b=Rm(v,m.mode,b),b.return=m,m=b),o(m)):t(m,g)}return function(m,g,v,b){try{_l=0;var S=_(m,g,v,b);return Hi=null,S}catch(P){if(P===lo||P===xd)throw P;var M=za(29,P,null,m.mode);return M.lanes=b,M.return=m,M}}}var zr=w1(!0),S1=w1(!1),Pn=!1;function vg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lp(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function On(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Un(e,a,t){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(ee&2)!==0){var r=n.pending;return r===null?a.next=a:(a.next=r.next,r.next=a),n.pending=a,a=$u(e),p1(e,null,t),a}return bd(e,n,a,t),$u(e)}function ol(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var n=a.lanes;n&=e.pendingLanes,t|=n,a.lanes=t,Gb(e,t)}}function Bm(e,a){var t=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,t===n)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?r=i=a:i=i.next=a}else r=i=a;t={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var kp=!1;function ll(){if(kp){var e=Vi;if(e!==null)throw e}}function sl(e,a,t,n){kp=!1;var r=e.updateQueue;Pn=!1;var i=r.firstBaseUpdate,o=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var s=l,u=s.next;s.next=null,o===null?i=u:o.next=u,o=s;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==o&&(l===null?d.firstBaseUpdate=u:l.next=u,d.lastBaseUpdate=s))}if(i!==null){var c=r.baseState;o=0,d=u=s=null,l=i;do{var f=l.lane&-536870913,p=f!==l.lane;if(p?(Z&f)===f:(n&f)===f){f!==0&&f===Ki&&(kp=!0),d!==null&&(d=d.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var h=e,y=l;f=a;var _=t;switch(y.tag){case 1:if(h=y.payload,typeof h=="function"){c=h.call(_,c,f);break e}c=h;break e;case 3:h.flags=h.flags&-65537|128;case 0:if(h=y.payload,f=typeof h=="function"?h.call(_,c,f):h,f==null)break e;c=ve({},c,f);break e;case 2:Pn=!0}}f=l.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=r.callbacks,p===null?r.callbacks=[f]:p.push(f))}else p={lane:f,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(u=d=p,s=c):d=d.next=p,o|=f;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;p=l,l=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);d===null&&(s=c),r.baseState=s,r.firstBaseUpdate=u,r.lastBaseUpdate=d,i===null&&(r.shared.lanes=0),Qn|=o,e.lanes=o,e.memoizedState=c}}function L1(e,a){if(typeof e!="function")throw Error(L(191,e));e.call(a)}function k1(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)L1(t[e],a)}var Zi=Tt(null),Qu=Tt(0);function R2(e,a){e=un,fe(Qu,e),fe(Zi,a),un=e|a.baseLanes}function Cp(){fe(Qu,un),fe(Zi,Zi.current)}function yg(){un=Qu.current,aa(Zi),aa(Qu)}var qa=Tt(null),it=null;function Mn(e){var a=e.alternate;fe(ze,ze.current&1),fe(qa,e),it===null&&(a===null||Zi.current!==null||a.memoizedState!==null)&&(it=e)}function Pp(e){fe(ze,ze.current),fe(qa,e),it===null&&(it=e)}function C1(e){e.tag===22?(fe(ze,ze.current),fe(qa,e),it===null&&(it=e)):En(e)}function En(){fe(ze,ze.current),fe(qa,qa.current)}function Ra(e){aa(qa),it===e&&(it=null),aa(ze)}var ze=Tt(0);function Ku(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Wp(t)||jp(t)))return a}else if(a.tag===19&&(a.memoizedProps.revealOrder==="forwards"||a.memoizedProps.revealOrder==="backwards"||a.memoizedProps.revealOrder==="unstable_legacy-backwards"||a.memoizedProps.revealOrder==="together")){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var on=0,$=null,se=null,Ge=null,Zu=!1,$i=!1,Nr=!1,Yu=0,wl=0,Wi=null,f8=0;function Me(){throw Error(L(321))}function bg(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!Ga(e[t],a[t]))return!1;return!0}function xg(e,a,t,n,r,i){return on=i,$=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,U.H=e===null||e.memoizedState===null?nx:Tg,Nr=!1,i=t(n,r),Nr=!1,$i&&(i=I1(a,t,n,r)),P1(e),i}function P1(e){U.H=Sl;var a=se!==null&&se.next!==null;if(on=0,Ge=se=$=null,Zu=!1,wl=0,Wi=null,a)throw Error(L(300));e===null||He||(e=e.dependencies,e!==null&&ju(e)&&(He=!0))}function I1(e,a,t,n){$=e;var r=0;do{if($i&&(Wi=null),wl=0,$i=!1,25<=r)throw Error(L(301));if(r+=1,Ge=se=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}U.H=rx,i=a(t,n)}while($i);return i}function m8(){var e=U.H,a=e.useState()[0];return a=typeof a.then=="function"?Nl(a):a,e=e.useState()[0],(se!==null?se.memoizedState:null)!==e&&($.flags|=1024),a}function _g(){var e=Yu!==0;return Yu=0,e}function wg(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function Sg(e){if(Zu){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Zu=!1}on=0,Ge=se=$=null,$i=!1,wl=Yu=0,Wi=null}function ya(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ge===null?$.memoizedState=Ge=e:Ge=Ge.next=e,Ge}function Ne(){if(se===null){var e=$.alternate;e=e!==null?e.memoizedState:null}else e=se.next;var a=Ge===null?$.memoizedState:Ge.next;if(a!==null)Ge=a,se=e;else{if(e===null)throw $.alternate===null?Error(L(467)):Error(L(310));se=e,e={memoizedState:se.memoizedState,baseState:se.baseState,baseQueue:se.baseQueue,queue:se.queue,next:null},Ge===null?$.memoizedState=Ge=e:Ge=Ge.next=e}return Ge}function _d(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Nl(e){var a=wl;return wl+=1,Wi===null&&(Wi=[]),e=_1(Wi,e,a),a=$,(Ge===null?a.memoizedState:Ge.next)===null&&(a=a.alternate,U.H=a===null||a.memoizedState===null?nx:Tg),e}function wd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Nl(e);if(e.$$typeof===Yt)return la(e)}throw Error(L(438,String(e)))}function Lg(e){var a=null,t=$.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var n=$.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(a={data:n.data.map(function(r){return r.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=_d(),$.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),n=0;n<e;n++)t[n]=YP;return a.index++,t}function ln(e,a){return typeof a=="function"?a(e):a}function Eu(e){var a=Ne();return kg(a,se,e)}function kg(e,a,t){var n=e.queue;if(n===null)throw Error(L(311));n.lastRenderedReducer=t;var r=e.baseQueue,i=n.pending;if(i!==null){if(r!==null){var o=r.next;r.next=i.next,i.next=o}a.baseQueue=r=i,n.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{a=r.next;var l=o=null,s=null,u=a,d=!1;do{var c=u.lane&-536870913;if(c!==u.lane?(Z&c)===c:(on&c)===c){var f=u.revertLane;if(f===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),c===Ki&&(d=!0);else if((on&f)===f){u=u.next,f===Ki&&(d=!0);continue}else c={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=c,o=i):s=s.next=c,$.lanes|=f,Qn|=f;c=u.action,Nr&&t(i,c),i=u.hasEagerState?u.eagerState:t(i,c)}else f={lane:c,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=f,o=i):s=s.next=f,$.lanes|=c,Qn|=c;u=u.next}while(u!==null&&u!==a);if(s===null?o=i:s.next=l,!Ga(i,e.memoizedState)&&(He=!0,d&&(t=Vi,t!==null)))throw t;e.memoizedState=i,e.baseState=o,e.baseQueue=s,n.lastRenderedState=i}return r===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Fm(e){var a=Ne(),t=a.queue;if(t===null)throw Error(L(311));t.lastRenderedReducer=e;var n=t.dispatch,r=t.pending,i=a.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do i=e(i,o.action),o=o.next;while(o!==r);Ga(i,a.memoizedState)||(He=!0),a.memoizedState=i,a.baseQueue===null&&(a.baseState=i),t.lastRenderedState=i}return[i,n]}function M1(e,a,t){var n=$,r=Ne(),i=Y;if(i){if(t===void 0)throw Error(L(407));t=t()}else t=a();var o=!Ga((se||r).memoizedState,t);if(o&&(r.memoizedState=t,He=!0),r=r.queue,Cg(A1.bind(null,n,r,e),[e]),r.getSnapshot!==a||o||Ge!==null&&Ge.memoizedState.tag&1){if(n.flags|=2048,Yi(9,{destroy:void 0},T1.bind(null,n,r,t,a),null),de===null)throw Error(L(349));i||(on&127)!==0||E1(n,a,t)}return t}function E1(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=$.updateQueue,a===null?(a=_d(),$.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function T1(e,a,t,n){a.value=t,a.getSnapshot=n,D1(a)&&R1(e)}function A1(e,a,t){return t(function(){D1(a)&&R1(e)})}function D1(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!Ga(e,t)}catch{return!0}}function R1(e){var a=Gr(e,2);a!==null&&Pa(a,e,2)}function Ip(e){var a=ya();if(typeof e=="function"){var t=e;if(e=t(),Nr){An(!0);try{t()}finally{An(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ln,lastRenderedState:e},a}function z1(e,a,t,n){return e.baseState=t,kg(e,se,typeof n=="function"?n:ln)}function p8(e,a,t,n,r){if(Ld(e))throw Error(L(485));if(e=a.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};U.T!==null?t(!0):i.isTransition=!1,n(i),t=a.pending,t===null?(i.next=a.pending=i,N1(a,i)):(i.next=t.next,a.pending=t.next=i)}}function N1(e,a){var t=a.action,n=a.payload,r=e.state;if(a.isTransition){var i=U.T,o={};U.T=o;try{var l=t(r,n),s=U.S;s!==null&&s(o,l),z2(e,a,l)}catch(u){Mp(e,a,u)}finally{i!==null&&o.types!==null&&(i.types=o.types),U.T=i}}else try{i=t(r,n),z2(e,a,i)}catch(u){Mp(e,a,u)}}function z2(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(n){N2(e,a,n)},function(n){return Mp(e,a,n)}):N2(e,a,t)}function N2(e,a,t){a.status="fulfilled",a.value=t,B1(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,N1(e,t)))}function Mp(e,a,t){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do a.status="rejected",a.reason=t,B1(a),a=a.next;while(a!==n)}e.action=null}function B1(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function F1(e,a){return a}function B2(e,a){if(Y){var t=de.formState;if(t!==null){e:{var n=$;if(Y){if(he){a:{for(var r=he,i=rt;r.nodeType!==8;){if(!i){r=null;break a}if(r=ot(r.nextSibling),r===null){r=null;break a}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){he=ot(r.nextSibling),n=r.data==="F!";break e}}jn(n)}n=!1}n&&(a=t[0])}}return t=ya(),t.memoizedState=t.baseState=a,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:F1,lastRenderedState:a},t.queue=n,t=ex.bind(null,$,n),n.dispatch=t,n=Ip(!1),i=Eg.bind(null,$,!1,n.queue),n=ya(),r={state:a,dispatch:null,action:e,pending:null},n.queue=r,t=p8.bind(null,$,r,i,t),r.dispatch=t,n.memoizedState=e,[a,t,!1]}function F2(e){var a=Ne();return O1(a,se,e)}function O1(e,a,t){if(a=kg(e,a,F1)[0],e=Eu(ln)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var n=Nl(a)}catch(o){throw o===lo?xd:o}else n=a;a=Ne();var r=a.queue,i=r.dispatch;return t!==a.memoizedState&&($.flags|=2048,Yi(9,{destroy:void 0},g8.bind(null,r,t),null)),[n,i,e]}function g8(e,a){e.action=a}function O2(e){var a=Ne(),t=se;if(t!==null)return O1(a,t,e);Ne(),a=a.memoizedState,t=Ne();var n=t.queue.dispatch;return t.memoizedState=e,[a,n,!1]}function Yi(e,a,t,n){return e={tag:e,create:t,deps:n,inst:a,next:null},a=$.updateQueue,a===null&&(a=_d(),$.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(n=t.next,t.next=e,e.next=n,a.lastEffect=e),e}function U1(){return Ne().memoizedState}function Tu(e,a,t,n){var r=ya();$.flags|=e,r.memoizedState=Yi(1|a,{destroy:void 0},t,n===void 0?null:n)}function Sd(e,a,t,n){var r=Ne();n=n===void 0?null:n;var i=r.memoizedState.inst;se!==null&&n!==null&&bg(n,se.memoizedState.deps)?r.memoizedState=Yi(a,i,t,n):($.flags|=e,r.memoizedState=Yi(1|a,i,t,n))}function U2(e,a){Tu(8390656,8,e,a)}function Cg(e,a){Sd(2048,8,e,a)}function h8(e){$.flags|=4;var a=$.updateQueue;if(a===null)a=_d(),$.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function G1(e){var a=Ne().memoizedState;return h8({ref:a,nextImpl:e}),function(){if((ee&2)!==0)throw Error(L(440));return a.impl.apply(void 0,arguments)}}function q1(e,a){return Sd(4,2,e,a)}function V1(e,a){return Sd(4,4,e,a)}function H1(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function $1(e,a,t){t=t!=null?t.concat([e]):null,Sd(4,4,H1.bind(null,a,e),t)}function Pg(){}function W1(e,a){var t=Ne();a=a===void 0?null:a;var n=t.memoizedState;return a!==null&&bg(a,n[1])?n[0]:(t.memoizedState=[e,a],e)}function j1(e,a){var t=Ne();a=a===void 0?null:a;var n=t.memoizedState;if(a!==null&&bg(a,n[1]))return n[0];if(n=e(),Nr){An(!0);try{e()}finally{An(!1)}}return t.memoizedState=[n,a],n}function Ig(e,a,t){return t===void 0||(on&1073741824)!==0&&(Z&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=zx(),$.lanes|=e,Qn|=e,t)}function X1(e,a,t,n){return Ga(t,a)?t:Zi.current!==null?(e=Ig(e,t,n),Ga(e,a)||(He=!0),e):(on&42)===0||(on&1073741824)!==0&&(Z&261930)===0?(He=!0,e.memoizedState=t):(e=zx(),$.lanes|=e,Qn|=e,a)}function Q1(e,a,t,n,r){var i=ae.p;ae.p=i!==0&&8>i?i:8;var o=U.T,l={};U.T=l,Eg(e,!1,a,t);try{var s=r(),u=U.S;if(u!==null&&u(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=c8(s,n);ul(e,a,d,Ua(e))}else ul(e,a,n,Ua(e))}catch(c){ul(e,a,{then:function(){},status:"rejected",reason:c},Ua())}finally{ae.p=i,o!==null&&l.types!==null&&(o.types=l.types),U.T=o}}function v8(){}function Ep(e,a,t,n){if(e.tag!==5)throw Error(L(476));var r=K1(e).queue;Q1(e,r,a,Ir,t===null?v8:function(){return Z1(e),t(n)})}function K1(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:Ir,baseState:Ir,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ln,lastRenderedState:Ir},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ln,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Z1(e){var a=K1(e);a.next===null&&(a=e.alternate.memoizedState),ul(e,a.next.queue,{},Ua())}function Mg(){return la(Cl)}function Y1(){return Ne().memoizedState}function J1(){return Ne().memoizedState}function y8(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=Ua();e=On(t);var n=Un(a,e,t);n!==null&&(Pa(n,a,t),ol(n,a,t)),a={cache:pg()},e.payload=a;return}a=a.return}}function b8(e,a,t){var n=Ua();t={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Ld(e)?ax(a,t):(t=dg(e,a,t,n),t!==null&&(Pa(t,e,n),tx(t,a,n)))}function ex(e,a,t){var n=Ua();ul(e,a,t,n)}function ul(e,a,t,n){var r={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ld(e))ax(a,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=a.lastRenderedReducer,i!==null))try{var o=a.lastRenderedState,l=i(o,t);if(r.hasEagerState=!0,r.eagerState=l,Ga(l,o))return bd(e,a,r,0),de===null&&yd(),!1}catch{}if(t=dg(e,a,r,n),t!==null)return Pa(t,e,n),tx(t,a,n),!0}return!1}function Eg(e,a,t,n){if(n={lane:2,revertLane:Og(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ld(e)){if(a)throw Error(L(479))}else a=dg(e,t,n,2),a!==null&&Pa(a,e,2)}function Ld(e){var a=e.alternate;return e===$||a!==null&&a===$}function ax(e,a){$i=Zu=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function tx(e,a,t){if((t&4194048)!==0){var n=a.lanes;n&=e.pendingLanes,t|=n,a.lanes=t,Gb(e,t)}}var Sl={readContext:la,use:wd,useCallback:Me,useContext:Me,useEffect:Me,useImperativeHandle:Me,useLayoutEffect:Me,useInsertionEffect:Me,useMemo:Me,useReducer:Me,useRef:Me,useState:Me,useDebugValue:Me,useDeferredValue:Me,useTransition:Me,useSyncExternalStore:Me,useId:Me,useHostTransitionStatus:Me,useFormState:Me,useActionState:Me,useOptimistic:Me,useMemoCache:Me,useCacheRefresh:Me};Sl.useEffectEvent=Me;var nx={readContext:la,use:wd,useCallback:function(e,a){return ya().memoizedState=[e,a===void 0?null:a],e},useContext:la,useEffect:U2,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,Tu(4194308,4,H1.bind(null,a,e),t)},useLayoutEffect:function(e,a){return Tu(4194308,4,e,a)},useInsertionEffect:function(e,a){Tu(4,2,e,a)},useMemo:function(e,a){var t=ya();a=a===void 0?null:a;var n=e();if(Nr){An(!0);try{e()}finally{An(!1)}}return t.memoizedState=[n,a],n},useReducer:function(e,a,t){var n=ya();if(t!==void 0){var r=t(a);if(Nr){An(!0);try{t(a)}finally{An(!1)}}}else r=a;return n.memoizedState=n.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},n.queue=e,e=e.dispatch=b8.bind(null,$,e),[n.memoizedState,e]},useRef:function(e){var a=ya();return e={current:e},a.memoizedState=e},useState:function(e){e=Ip(e);var a=e.queue,t=ex.bind(null,$,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:Pg,useDeferredValue:function(e,a){var t=ya();return Ig(t,e,a)},useTransition:function(){var e=Ip(!1);return e=Q1.bind(null,$,e.queue,!0,!1),ya().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var n=$,r=ya();if(Y){if(t===void 0)throw Error(L(407));t=t()}else{if(t=a(),de===null)throw Error(L(349));(Z&127)!==0||E1(n,a,t)}r.memoizedState=t;var i={value:t,getSnapshot:a};return r.queue=i,U2(A1.bind(null,n,i,e),[e]),n.flags|=2048,Yi(9,{destroy:void 0},T1.bind(null,n,i,t,a),null),t},useId:function(){var e=ya(),a=de.identifierPrefix;if(Y){var t=It,n=Pt;t=(n&~(1<<32-Oa(n)-1)).toString(32)+t,a="_"+a+"R_"+t,t=Yu++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=f8++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:Mg,useFormState:B2,useActionState:B2,useOptimistic:function(e){var a=ya();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=Eg.bind(null,$,!0,t),t.dispatch=a,[e,a]},useMemoCache:Lg,useCacheRefresh:function(){return ya().memoizedState=y8.bind(null,$)},useEffectEvent:function(e){var a=ya(),t={impl:e};return a.memoizedState=t,function(){if((ee&2)!==0)throw Error(L(440));return t.impl.apply(void 0,arguments)}}},Tg={readContext:la,use:wd,useCallback:W1,useContext:la,useEffect:Cg,useImperativeHandle:$1,useInsertionEffect:q1,useLayoutEffect:V1,useMemo:j1,useReducer:Eu,useRef:U1,useState:function(){return Eu(ln)},useDebugValue:Pg,useDeferredValue:function(e,a){var t=Ne();return X1(t,se.memoizedState,e,a)},useTransition:function(){var e=Eu(ln)[0],a=Ne().memoizedState;return[typeof e=="boolean"?e:Nl(e),a]},useSyncExternalStore:M1,useId:Y1,useHostTransitionStatus:Mg,useFormState:F2,useActionState:F2,useOptimistic:function(e,a){var t=Ne();return z1(t,se,e,a)},useMemoCache:Lg,useCacheRefresh:J1};Tg.useEffectEvent=G1;var rx={readContext:la,use:wd,useCallback:W1,useContext:la,useEffect:Cg,useImperativeHandle:$1,useInsertionEffect:q1,useLayoutEffect:V1,useMemo:j1,useReducer:Fm,useRef:U1,useState:function(){return Fm(ln)},useDebugValue:Pg,useDeferredValue:function(e,a){var t=Ne();return se===null?Ig(t,e,a):X1(t,se.memoizedState,e,a)},useTransition:function(){var e=Fm(ln)[0],a=Ne().memoizedState;return[typeof e=="boolean"?e:Nl(e),a]},useSyncExternalStore:M1,useId:Y1,useHostTransitionStatus:Mg,useFormState:O2,useActionState:O2,useOptimistic:function(e,a){var t=Ne();return se!==null?z1(t,se,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Lg,useCacheRefresh:J1};rx.useEffectEvent=G1;function Om(e,a,t,n){a=e.memoizedState,t=t(n,a),t=t==null?a:ve({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Tp={enqueueSetState:function(e,a,t){e=e._reactInternals;var n=Ua(),r=On(n);r.payload=a,t!=null&&(r.callback=t),a=Un(e,r,n),a!==null&&(Pa(a,e,n),ol(a,e,n))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var n=Ua(),r=On(n);r.tag=1,r.payload=a,t!=null&&(r.callback=t),a=Un(e,r,n),a!==null&&(Pa(a,e,n),ol(a,e,n))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=Ua(),n=On(t);n.tag=2,a!=null&&(n.callback=a),a=Un(e,n,t),a!==null&&(Pa(a,e,t),ol(a,e,t))}};function G2(e,a,t,n,r,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,o):a.prototype&&a.prototype.isPureReactComponent?!yl(t,n)||!yl(r,i):!0}function q2(e,a,t,n){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,n),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,n),a.state!==e&&Tp.enqueueReplaceState(a,a.state,null)}function Br(e,a){var t=a;if("ref"in a){t={};for(var n in a)n!=="ref"&&(t[n]=a[n])}if(e=e.defaultProps){t===a&&(t=ve({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function ix(e){Hu(e)}function ox(e){console.error(e)}function lx(e){Hu(e)}function Ju(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(n){setTimeout(function(){throw n})}}function V2(e,a,t){try{var n=e.onCaughtError;n(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Ap(e,a,t){return t=On(t),t.tag=3,t.payload={element:null},t.callback=function(){Ju(e,a)},t}function sx(e){return e=On(e),e.tag=3,e}function ux(e,a,t,n){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;e.payload=function(){return r(i)},e.callback=function(){V2(a,t,n)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){V2(a,t,n),typeof r!="function"&&(Gn===null?Gn=new Set([this]):Gn.add(this));var l=n.stack;this.componentDidCatch(n.value,{componentStack:l!==null?l:""})})}function x8(e,a,t,n,r){if(t.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(a=t.alternate,a!==null&&oo(a,t,r,!0),t=qa.current,t!==null){switch(t.tag){case 31:case 13:return it===null?rd():t.alternate===null&&Ee===0&&(Ee=3),t.flags&=-257,t.flags|=65536,t.lanes=r,n===Xu?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([n]):a.add(n),Km(e,n,r)),!1;case 22:return t.flags|=65536,n===Xu?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([n])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([n]):t.add(n)),Km(e,n,r)),!1}throw Error(L(435,t.tag))}return Km(e,n,r),rd(),!1}if(Y)return a=qa.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=r,n!==bp&&(e=Error(L(422),{cause:n}),xl(nt(e,t)))):(n!==bp&&(a=Error(L(423),{cause:n}),xl(nt(a,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,n=nt(n,t),r=Ap(e.stateNode,n,r),Bm(e,r),Ee!==4&&(Ee=2)),!1;var i=Error(L(520),{cause:n});if(i=nt(i,t),fl===null?fl=[i]:fl.push(i),Ee!==4&&(Ee=2),a===null)return!0;n=nt(n,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=Ap(t.stateNode,n,e),Bm(t,e),!1;case 1:if(a=t.type,i=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Gn===null||!Gn.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=sx(r),ux(r,e,t,n),Bm(t,r),!1}t=t.return}while(t!==null);return!1}var Ag=Error(L(461)),He=!1;function ra(e,a,t,n){a.child=e===null?S1(a,null,t,n):zr(a,e.child,t,n)}function H2(e,a,t,n,r){t=t.render;var i=a.ref;if("ref"in n){var o={};for(var l in n)l!=="ref"&&(o[l]=n[l])}else o=n;return Rr(a),n=xg(e,a,t,o,i,r),l=_g(),e!==null&&!He?(wg(e,a,r),sn(e,a,r)):(Y&&l&&fg(a),a.flags|=1,ra(e,a,n,r),a.child)}function $2(e,a,t,n,r){if(e===null){var i=t.type;return typeof i=="function"&&!cg(i)&&i.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=i,dx(e,a,i,n,r)):(e=Iu(t.type,null,n,a,a.mode,r),e.ref=a.ref,e.return=a,a.child=e)}if(i=e.child,!Dg(e,r)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:yl,t(o,n)&&e.ref===a.ref)return sn(e,a,r)}return a.flags|=1,e=an(i,n),e.ref=a.ref,e.return=a,a.child=e}function dx(e,a,t,n,r){if(e!==null){var i=e.memoizedProps;if(yl(i,n)&&e.ref===a.ref)if(He=!1,a.pendingProps=n=i,Dg(e,r))(e.flags&131072)!==0&&(He=!0);else return a.lanes=e.lanes,sn(e,a,r)}return Dp(e,a,t,n,r)}function cx(e,a,t,n){var r=n.children,i=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((a.flags&128)!==0){if(i=i!==null?i.baseLanes|t:t,e!==null){for(n=a.child=e.child,r=0;n!==null;)r=r|n.lanes|n.childLanes,n=n.sibling;n=r&~i}else n=0,a.child=null;return W2(e,a,i,t,n)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&Mu(a,i!==null?i.cachePool:null),i!==null?R2(a,i):Cp(),C1(a);else return n=a.lanes=536870912,W2(e,a,i!==null?i.baseLanes|t:t,t,n)}else i!==null?(Mu(a,i.cachePool),R2(a,i),En(a),a.memoizedState=null):(e!==null&&Mu(a,null),Cp(),En(a));return ra(e,a,r,t),a.child}function el(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function W2(e,a,t,n,r){var i=gg();return i=i===null?null:{parent:Ve._currentValue,pool:i},a.memoizedState={baseLanes:t,cachePool:i},e!==null&&Mu(a,null),Cp(),C1(a),e!==null&&oo(e,a,n,!0),a.childLanes=r,null}function Au(e,a){return a=ed({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function j2(e,a,t){return zr(a,e.child,null,t),e=Au(a,a.pendingProps),e.flags|=2,Ra(a),a.memoizedState=null,e}function _8(e,a,t){var n=a.pendingProps,r=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(Y){if(n.mode==="hidden")return e=Au(a,n),a.lanes=536870912,el(null,e);if(Pp(a),(e=he)?(e=n_(e,rt),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Wn!==null?{id:Pt,overflow:It}:null,retryLane:536870912,hydrationErrors:null},t=h1(e),t.return=a,a.child=t,oa=a,he=null)):e=null,e===null)throw jn(a);return a.lanes=536870912,null}return Au(a,n)}var i=e.memoizedState;if(i!==null){var o=i.dehydrated;if(Pp(a),r)if(a.flags&256)a.flags&=-257,a=j2(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(L(558));else if(He||oo(e,a,t,!1),r=(t&e.childLanes)!==0,He||r){if(n=de,n!==null&&(o=qb(n,t),o!==0&&o!==i.retryLane))throw i.retryLane=o,Gr(e,o),Pa(n,e,o),Ag;rd(),a=j2(e,a,t)}else e=i.treeContext,he=ot(o.nextSibling),oa=a,Y=!0,Fn=null,rt=!1,e!==null&&y1(a,e),a=Au(a,n),a.flags|=4096;return a}return e=an(e.child,{mode:n.mode,children:n.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Du(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(L(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function Dp(e,a,t,n,r){return Rr(a),t=xg(e,a,t,n,void 0,r),n=_g(),e!==null&&!He?(wg(e,a,r),sn(e,a,r)):(Y&&n&&fg(a),a.flags|=1,ra(e,a,t,r),a.child)}function X2(e,a,t,n,r,i){return Rr(a),a.updateQueue=null,t=I1(a,n,t,r),P1(e),n=_g(),e!==null&&!He?(wg(e,a,i),sn(e,a,i)):(Y&&n&&fg(a),a.flags|=1,ra(e,a,t,i),a.child)}function Q2(e,a,t,n,r){if(Rr(a),a.stateNode===null){var i=Ni,o=t.contextType;typeof o=="object"&&o!==null&&(i=la(o)),i=new t(n,i),a.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Tp,a.stateNode=i,i._reactInternals=a,i=a.stateNode,i.props=n,i.state=a.memoizedState,i.refs={},vg(a),o=t.contextType,i.context=typeof o=="object"&&o!==null?la(o):Ni,i.state=a.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Om(a,t,o,n),i.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&Tp.enqueueReplaceState(i,i.state,null),sl(a,n,i,r),ll(),i.state=a.memoizedState),typeof i.componentDidMount=="function"&&(a.flags|=4194308),n=!0}else if(e===null){i=a.stateNode;var l=a.memoizedProps,s=Br(t,l);i.props=s;var u=i.context,d=t.contextType;o=Ni,typeof d=="object"&&d!==null&&(o=la(d));var c=t.getDerivedStateFromProps;d=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function",l=a.pendingProps!==l,d||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l||u!==o)&&q2(a,i,n,o),Pn=!1;var f=a.memoizedState;i.state=f,sl(a,n,i,r),ll(),u=a.memoizedState,l||f!==u||Pn?(typeof c=="function"&&(Om(a,t,c,n),u=a.memoizedState),(s=Pn||G2(a,t,s,n,f,u,o))?(d||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(a.flags|=4194308)):(typeof i.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=n,a.memoizedState=u),i.props=n,i.state=u,i.context=o,n=s):(typeof i.componentDidMount=="function"&&(a.flags|=4194308),n=!1)}else{i=a.stateNode,Lp(e,a),o=a.memoizedProps,d=Br(t,o),i.props=d,c=a.pendingProps,f=i.context,u=t.contextType,s=Ni,typeof u=="object"&&u!==null&&(s=la(u)),l=t.getDerivedStateFromProps,(u=typeof l=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==c||f!==s)&&q2(a,i,n,s),Pn=!1,f=a.memoizedState,i.state=f,sl(a,n,i,r),ll();var p=a.memoizedState;o!==c||f!==p||Pn||e!==null&&e.dependencies!==null&&ju(e.dependencies)?(typeof l=="function"&&(Om(a,t,l,n),p=a.memoizedState),(d=Pn||G2(a,t,d,n,f,p,s)||e!==null&&e.dependencies!==null&&ju(e.dependencies))?(u||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,p,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,p,s)),typeof i.componentDidUpdate=="function"&&(a.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(a.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(a.flags|=1024),a.memoizedProps=n,a.memoizedState=p),i.props=n,i.state=p,i.context=s,n=d):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(a.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(a.flags|=1024),n=!1)}return i=n,Du(e,a),n=(a.flags&128)!==0,i||n?(i=a.stateNode,t=n&&typeof t.getDerivedStateFromError!="function"?null:i.render(),a.flags|=1,e!==null&&n?(a.child=zr(a,e.child,null,r),a.child=zr(a,null,t,r)):ra(e,a,t,r),a.memoizedState=i.state,e=a.child):e=sn(e,a,r),e}function K2(e,a,t,n){return Dr(),a.flags|=256,ra(e,a,t,n),a.child}var Um={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Gm(e){return{baseLanes:e,cachePool:x1()}}function qm(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=Na),e}function fx(e,a,t){var n=a.pendingProps,r=!1,i=(a.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(ze.current&2)!==0),o&&(r=!0,a.flags&=-129),o=(a.flags&32)!==0,a.flags&=-33,e===null){if(Y){if(r?Mn(a):En(a),(e=he)?(e=n_(e,rt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Wn!==null?{id:Pt,overflow:It}:null,retryLane:536870912,hydrationErrors:null},t=h1(e),t.return=a,a.child=t,oa=a,he=null)):e=null,e===null)throw jn(a);return jp(e)?a.lanes=32:a.lanes=536870912,null}var l=n.children;return n=n.fallback,r?(En(a),r=a.mode,l=ed({mode:"hidden",children:l},r),n=Mr(n,r,t,null),l.return=a,n.return=a,l.sibling=n,a.child=l,n=a.child,n.memoizedState=Gm(t),n.childLanes=qm(e,o,t),a.memoizedState=Um,el(null,n)):(Mn(a),Rp(a,l))}var s=e.memoizedState;if(s!==null&&(l=s.dehydrated,l!==null)){if(i)a.flags&256?(Mn(a),a.flags&=-257,a=Vm(e,a,t)):a.memoizedState!==null?(En(a),a.child=e.child,a.flags|=128,a=null):(En(a),l=n.fallback,r=a.mode,n=ed({mode:"visible",children:n.children},r),l=Mr(l,r,t,null),l.flags|=2,n.return=a,l.return=a,n.sibling=l,a.child=n,zr(a,e.child,null,t),n=a.child,n.memoizedState=Gm(t),n.childLanes=qm(e,o,t),a.memoizedState=Um,a=el(null,n));else if(Mn(a),jp(l)){if(o=l.nextSibling&&l.nextSibling.dataset,o)var u=o.dgst;o=u,n=Error(L(419)),n.stack="",n.digest=o,xl({value:n,source:null,stack:null}),a=Vm(e,a,t)}else if(He||oo(e,a,t,!1),o=(t&e.childLanes)!==0,He||o){if(o=de,o!==null&&(n=qb(o,t),n!==0&&n!==s.retryLane))throw s.retryLane=n,Gr(e,n),Pa(o,e,n),Ag;Wp(l)||rd(),a=Vm(e,a,t)}else Wp(l)?(a.flags|=192,a.child=e.child,a=null):(e=s.treeContext,he=ot(l.nextSibling),oa=a,Y=!0,Fn=null,rt=!1,e!==null&&y1(a,e),a=Rp(a,n.children),a.flags|=4096);return a}return r?(En(a),l=n.fallback,r=a.mode,s=e.child,u=s.sibling,n=an(s,{mode:"hidden",children:n.children}),n.subtreeFlags=s.subtreeFlags&65011712,u!==null?l=an(u,l):(l=Mr(l,r,t,null),l.flags|=2),l.return=a,n.return=a,n.sibling=l,a.child=n,el(null,n),n=a.child,l=e.child.memoizedState,l===null?l=Gm(t):(r=l.cachePool,r!==null?(s=Ve._currentValue,r=r.parent!==s?{parent:s,pool:s}:r):r=x1(),l={baseLanes:l.baseLanes|t,cachePool:r}),n.memoizedState=l,n.childLanes=qm(e,o,t),a.memoizedState=Um,el(e.child,n)):(Mn(a),t=e.child,e=t.sibling,t=an(t,{mode:"visible",children:n.children}),t.return=a,t.sibling=null,e!==null&&(o=a.deletions,o===null?(a.deletions=[e],a.flags|=16):o.push(e)),a.child=t,a.memoizedState=null,t)}function Rp(e,a){return a=ed({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function ed(e,a){return e=za(22,e,null,a),e.lanes=0,e}function Vm(e,a,t){return zr(a,e.child,null,t),e=Rp(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function Z2(e,a,t){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a),_p(e.return,a,t)}function Hm(e,a,t,n,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:n,tail:t,tailMode:r,treeForkCount:i}:(o.isBackwards=a,o.rendering=null,o.renderingStartTime=0,o.last=n,o.tail=t,o.tailMode=r,o.treeForkCount=i)}function mx(e,a,t){var n=a.pendingProps,r=n.revealOrder,i=n.tail;n=n.children;var o=ze.current,l=(o&2)!==0;if(l?(o=o&1|2,a.flags|=128):o&=1,fe(ze,o),ra(e,a,n,t),n=Y?bl:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Z2(e,t,a);else if(e.tag===19)Z2(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"forwards":for(t=a.child,r=null;t!==null;)e=t.alternate,e!==null&&Ku(e)===null&&(r=t),t=t.sibling;t=r,t===null?(r=a.child,a.child=null):(r=t.sibling,t.sibling=null),Hm(a,!1,r,t,i,n);break;case"backwards":case"unstable_legacy-backwards":for(t=null,r=a.child,a.child=null;r!==null;){if(e=r.alternate,e!==null&&Ku(e)===null){a.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}Hm(a,!0,t,null,i,n);break;case"together":Hm(a,!1,null,null,void 0,n);break;default:a.memoizedState=null}return a.child}function sn(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),Qn|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(oo(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(L(153));if(a.child!==null){for(e=a.child,t=an(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=an(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function Dg(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&ju(e)))}function w8(e,a,t){switch(a.tag){case 3:Uu(a,a.stateNode.containerInfo),In(a,Ve,e.memoizedState.cache),Dr();break;case 27:case 5:sp(a);break;case 4:Uu(a,a.stateNode.containerInfo);break;case 10:In(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,Pp(a),null;break;case 13:var n=a.memoizedState;if(n!==null)return n.dehydrated!==null?(Mn(a),a.flags|=128,null):(t&a.child.childLanes)!==0?fx(e,a,t):(Mn(a),e=sn(e,a,t),e!==null?e.sibling:null);Mn(a);break;case 19:var r=(e.flags&128)!==0;if(n=(t&a.childLanes)!==0,n||(oo(e,a,t,!1),n=(t&a.childLanes)!==0),r){if(n)return mx(e,a,t);a.flags|=128}if(r=a.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),fe(ze,ze.current),n)break;return null;case 22:return a.lanes=0,cx(e,a,t,a.pendingProps);case 24:In(a,Ve,e.memoizedState.cache)}return sn(e,a,t)}function px(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)He=!0;else{if(!Dg(e,t)&&(a.flags&128)===0)return He=!1,w8(e,a,t);He=(e.flags&131072)!==0}else He=!1,Y&&(a.flags&1048576)!==0&&v1(a,bl,a.index);switch(a.lanes=0,a.tag){case 16:e:{var n=a.pendingProps;if(e=Cr(a.elementType),a.type=e,typeof e=="function")cg(e)?(n=Br(e,n),a.tag=1,a=Q2(null,a,e,n,t)):(a.tag=0,a=Dp(null,a,e,n,t));else{if(e!=null){var r=e.$$typeof;if(r===Zp){a.tag=11,a=H2(null,a,e,n,t);break e}else if(r===Yp){a.tag=14,a=$2(null,a,e,n,t);break e}}throw a=op(e)||e,Error(L(306,a,""))}}return a;case 0:return Dp(e,a,a.type,a.pendingProps,t);case 1:return n=a.type,r=Br(n,a.pendingProps),Q2(e,a,n,r,t);case 3:e:{if(Uu(a,a.stateNode.containerInfo),e===null)throw Error(L(387));n=a.pendingProps;var i=a.memoizedState;r=i.element,Lp(e,a),sl(a,n,null,t);var o=a.memoizedState;if(n=o.cache,In(a,Ve,n),n!==i.cache&&wp(a,[Ve],t,!0),ll(),n=o.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:o.cache},a.updateQueue.baseState=i,a.memoizedState=i,a.flags&256){a=K2(e,a,n,t);break e}else if(n!==r){r=nt(Error(L(424)),a),xl(r),a=K2(e,a,n,t);break e}else for(e=a.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,he=ot(e.firstChild),oa=a,Y=!0,Fn=null,rt=!0,t=S1(a,null,n,t),a.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Dr(),n===r){a=sn(e,a,t);break e}ra(e,a,n,t)}a=a.child}return a;case 26:return Du(e,a),e===null?(t=bb(a.type,null,a.pendingProps,null))?a.memoizedState=t:Y||(t=a.type,e=a.pendingProps,n=sd(Bn.current).createElement(t),n[ia]=a,n[Ia]=e,sa(n,t,e),ea(n),a.stateNode=n):a.memoizedState=bb(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return sp(a),e===null&&Y&&(n=a.stateNode=r_(a.type,a.pendingProps,Bn.current),oa=a,rt=!0,r=he,Zn(a.type)?(Xp=r,he=ot(n.firstChild)):he=r),ra(e,a,a.pendingProps.children,t),Du(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&Y&&((r=n=he)&&(n=K8(n,a.type,a.pendingProps,rt),n!==null?(a.stateNode=n,oa=a,he=ot(n.firstChild),rt=!1,r=!0):r=!1),r||jn(a)),sp(a),r=a.type,i=a.pendingProps,o=e!==null?e.memoizedProps:null,n=i.children,Hp(r,i)?n=null:o!==null&&Hp(r,o)&&(a.flags|=32),a.memoizedState!==null&&(r=xg(e,a,m8,null,null,t),Cl._currentValue=r),Du(e,a),ra(e,a,n,t),a.child;case 6:return e===null&&Y&&((e=t=he)&&(t=Z8(t,a.pendingProps,rt),t!==null?(a.stateNode=t,oa=a,he=null,e=!0):e=!1),e||jn(a)),null;case 13:return fx(e,a,t);case 4:return Uu(a,a.stateNode.containerInfo),n=a.pendingProps,e===null?a.child=zr(a,null,n,t):ra(e,a,n,t),a.child;case 11:return H2(e,a,a.type,a.pendingProps,t);case 7:return ra(e,a,a.pendingProps,t),a.child;case 8:return ra(e,a,a.pendingProps.children,t),a.child;case 12:return ra(e,a,a.pendingProps.children,t),a.child;case 10:return n=a.pendingProps,In(a,a.type,n.value),ra(e,a,n.children,t),a.child;case 9:return r=a.type._context,n=a.pendingProps.children,Rr(a),r=la(r),n=n(r),a.flags|=1,ra(e,a,n,t),a.child;case 14:return $2(e,a,a.type,a.pendingProps,t);case 15:return dx(e,a,a.type,a.pendingProps,t);case 19:return mx(e,a,t);case 31:return _8(e,a,t);case 22:return cx(e,a,t,a.pendingProps);case 24:return Rr(a),n=la(Ve),e===null?(r=gg(),r===null&&(r=de,i=pg(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),a.memoizedState={parent:n,cache:r},vg(a),In(a,Ve,r)):((e.lanes&t)!==0&&(Lp(e,a),sl(a,null,null,t),ll()),r=e.memoizedState,i=a.memoizedState,r.parent!==n?(r={parent:n,cache:n},a.memoizedState=r,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=r),In(a,Ve,n)):(n=i.cache,In(a,Ve,n),n!==r.cache&&wp(a,[Ve],t,!0))),ra(e,a,a.pendingProps.children,t),a.child;case 29:throw a.pendingProps}throw Error(L(156,a.tag))}function Wt(e){e.flags|=4}function $m(e,a,t,n,r){if((a=(e.mode&32)!==0)&&(a=!1),a){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(Fx())e.flags|=8192;else throw Tr=Xu,hg}else e.flags&=-16777217}function Y2(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!l_(a))if(Fx())e.flags|=8192;else throw Tr=Xu,hg}function vu(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?Ob():536870912,e.lanes|=a,Ji|=a)}function jo(e,a){if(!Y)switch(e.tailMode){case"hidden":a=e.tail;for(var t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function ge(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,n=0;if(a)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,n|=r.subtreeFlags&65011712,n|=r.flags&65011712,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=n,e.childLanes=t,a}function S8(e,a,t){var n=a.pendingProps;switch(mg(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ge(a),null;case 1:return ge(a),null;case 3:return t=a.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),a.memoizedState.cache!==n&&(a.flags|=2048),tn(Ve),ji(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Li(a)?Wt(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Nm())),ge(a),null;case 26:var r=a.type,i=a.memoizedState;return e===null?(Wt(a),i!==null?(ge(a),Y2(a,i)):(ge(a),$m(a,r,null,n,t))):i?i!==e.memoizedState?(Wt(a),ge(a),Y2(a,i)):(ge(a),a.flags&=-16777217):(e=e.memoizedProps,e!==n&&Wt(a),ge(a),$m(a,r,e,n,t)),null;case 27:if(Gu(a),t=Bn.current,r=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==n&&Wt(a);else{if(!n){if(a.stateNode===null)throw Error(L(166));return ge(a),null}e=Et.current,Li(a)?P2(a,e):(e=r_(r,n,t),a.stateNode=e,Wt(a))}return ge(a),null;case 5:if(Gu(a),r=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==n&&Wt(a);else{if(!n){if(a.stateNode===null)throw Error(L(166));return ge(a),null}if(i=Et.current,Li(a))P2(a,i);else{var o=sd(Bn.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=o.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?o.createElement("select",{is:n.is}):o.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?o.createElement(r,{is:n.is}):o.createElement(r)}}i[ia]=a,i[Ia]=n;e:for(o=a.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===a)break e;for(;o.sibling===null;){if(o.return===null||o.return===a)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}a.stateNode=i;e:switch(sa(i,r,n),r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Wt(a)}}return ge(a),$m(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==n&&Wt(a);else{if(typeof n!="string"&&a.stateNode===null)throw Error(L(166));if(e=Bn.current,Li(a)){if(e=a.stateNode,t=a.memoizedProps,n=null,r=oa,r!==null)switch(r.tag){case 27:case 5:n=r.memoizedProps}e[ia]=a,e=!!(e.nodeValue===t||n!==null&&n.suppressHydrationWarning===!0||e_(e.nodeValue,t)),e||jn(a,!0)}else e=sd(e).createTextNode(n),e[ia]=a,a.stateNode=e}return ge(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(n=Li(a),t!==null){if(e===null){if(!n)throw Error(L(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(L(557));e[ia]=a}else Dr(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;ge(a),e=!1}else t=Nm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(Ra(a),a):(Ra(a),null);if((a.flags&128)!==0)throw Error(L(558))}return ge(a),null;case 13:if(n=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Li(a),n!==null&&n.dehydrated!==null){if(e===null){if(!r)throw Error(L(318));if(r=a.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(L(317));r[ia]=a}else Dr(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;ge(a),r=!1}else r=Nm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return a.flags&256?(Ra(a),a):(Ra(a),null)}return Ra(a),(a.flags&128)!==0?(a.lanes=t,a):(t=n!==null,e=e!==null&&e.memoizedState!==null,t&&(n=a.child,r=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(r=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==r&&(n.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),vu(a,a.updateQueue),ge(a),null);case 4:return ji(),e===null&&Ug(a.stateNode.containerInfo),ge(a),null;case 10:return tn(a.type),ge(a),null;case 19:if(aa(ze),n=a.memoizedState,n===null)return ge(a),null;if(r=(a.flags&128)!==0,i=n.rendering,i===null)if(r)jo(n,!1);else{if(Ee!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(i=Ku(e),i!==null){for(a.flags|=128,jo(n,!1),e=i.updateQueue,a.updateQueue=e,vu(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)g1(t,e),t=t.sibling;return fe(ze,ze.current&1|2),Y&&Kt(a,n.treeForkCount),a.child}e=e.sibling}n.tail!==null&&Ba()>td&&(a.flags|=128,r=!0,jo(n,!1),a.lanes=4194304)}else{if(!r)if(e=Ku(i),e!==null){if(a.flags|=128,r=!0,e=e.updateQueue,a.updateQueue=e,vu(a,e),jo(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!Y)return ge(a),null}else 2*Ba()-n.renderingStartTime>td&&t!==536870912&&(a.flags|=128,r=!0,jo(n,!1),a.lanes=4194304);n.isBackwards?(i.sibling=a.child,a.child=i):(e=n.last,e!==null?e.sibling=i:a.child=i,n.last=i)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Ba(),e.sibling=null,t=ze.current,fe(ze,r?t&1|2:t&1),Y&&Kt(a,n.treeForkCount),e):(ge(a),null);case 22:case 23:return Ra(a),yg(),n=a.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(a.flags|=8192):n&&(a.flags|=8192),n?(t&536870912)!==0&&(a.flags&128)===0&&(ge(a),a.subtreeFlags&6&&(a.flags|=8192)):ge(a),t=a.updateQueue,t!==null&&vu(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),n=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),n!==t&&(a.flags|=2048),e!==null&&aa(Er),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),tn(Ve),ge(a),null;case 25:return null;case 30:return null}throw Error(L(156,a.tag))}function L8(e,a){switch(mg(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return tn(Ve),ji(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return Gu(a),null;case 31:if(a.memoizedState!==null){if(Ra(a),a.alternate===null)throw Error(L(340));Dr()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(Ra(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(L(340));Dr()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return aa(ze),null;case 4:return ji(),null;case 10:return tn(a.type),null;case 22:case 23:return Ra(a),yg(),e!==null&&aa(Er),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return tn(Ve),null;case 25:return null;default:return null}}function gx(e,a){switch(mg(a),a.tag){case 3:tn(Ve),ji();break;case 26:case 27:case 5:Gu(a);break;case 4:ji();break;case 31:a.memoizedState!==null&&Ra(a);break;case 13:Ra(a);break;case 19:aa(ze);break;case 10:tn(a.type);break;case 22:case 23:Ra(a),yg(),e!==null&&aa(Er);break;case 24:tn(Ve)}}function Bl(e,a){try{var t=a.updateQueue,n=t!==null?t.lastEffect:null;if(n!==null){var r=n.next;t=r;do{if((t.tag&e)===e){n=void 0;var i=t.create,o=t.inst;n=i(),o.destroy=n}t=t.next}while(t!==r)}}catch(l){re(a,a.return,l)}}function Xn(e,a,t){try{var n=a.updateQueue,r=n!==null?n.lastEffect:null;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){var o=n.inst,l=o.destroy;if(l!==void 0){o.destroy=void 0,r=a;var s=t,u=l;try{u()}catch(d){re(r,s,d)}}}n=n.next}while(n!==i)}}catch(d){re(a,a.return,d)}}function hx(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{k1(a,t)}catch(n){re(e,e.return,n)}}}function vx(e,a,t){t.props=Br(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(n){re(e,a,n)}}function dl(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof t=="function"?e.refCleanup=t(n):t.current=n}}catch(r){re(e,a,r)}}function Mt(e,a){var t=e.ref,n=e.refCleanup;if(t!==null)if(typeof n=="function")try{n()}catch(r){re(e,a,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){re(e,a,r)}else t.current=null}function yx(e){var a=e.type,t=e.memoizedProps,n=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&n.focus();break e;case"img":t.src?n.src=t.src:t.srcSet&&(n.srcset=t.srcSet)}}catch(r){re(e,e.return,r)}}function Wm(e,a,t){try{var n=e.stateNode;H8(n,e.type,t,a),n[Ia]=a}catch(r){re(e,e.return,r)}}function bx(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zn(e.type)||e.tag===4}function jm(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||bx(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zp(e,a,t){var n=e.tag;if(n===5||n===6)e=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(e,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(e),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=Jt));else if(n!==4&&(n===27&&Zn(e.type)&&(t=e.stateNode,a=null),e=e.child,e!==null))for(zp(e,a,t),e=e.sibling;e!==null;)zp(e,a,t),e=e.sibling}function ad(e,a,t){var n=e.tag;if(n===5||n===6)e=e.stateNode,a?t.insertBefore(e,a):t.appendChild(e);else if(n!==4&&(n===27&&Zn(e.type)&&(t=e.stateNode),e=e.child,e!==null))for(ad(e,a,t),e=e.sibling;e!==null;)ad(e,a,t),e=e.sibling}function xx(e){var a=e.stateNode,t=e.memoizedProps;try{for(var n=e.type,r=a.attributes;r.length;)a.removeAttributeNode(r[0]);sa(a,n,t),a[ia]=e,a[Ia]=t}catch(i){re(e,e.return,i)}}var Zt=!1,qe=!1,Xm=!1,J2=typeof WeakSet=="function"?WeakSet:Set,Je=null;function k8(e,a){if(e=e.containerInfo,qp=fd,e=l1(e),sg(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var n=t.getSelection&&t.getSelection();if(n&&n.rangeCount!==0){t=n.anchorNode;var r=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var o=0,l=-1,s=-1,u=0,d=0,c=e,f=null;a:for(;;){for(var p;c!==t||r!==0&&c.nodeType!==3||(l=o+r),c!==i||n!==0&&c.nodeType!==3||(s=o+n),c.nodeType===3&&(o+=c.nodeValue.length),(p=c.firstChild)!==null;)f=c,c=p;for(;;){if(c===e)break a;if(f===t&&++u===r&&(l=o),f===i&&++d===n&&(s=o),(p=c.nextSibling)!==null)break;c=f,f=c.parentNode}c=p}t=l===-1||s===-1?null:{start:l,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;for(Vp={focusedElem:e,selectionRange:t},fd=!1,Je=a;Je!==null;)if(a=Je,e=a.child,(a.subtreeFlags&1028)!==0&&e!==null)e.return=a,Je=e;else for(;Je!==null;){switch(a=Je,i=a.alternate,e=a.flags,a.tag){case 0:if((e&4)!==0&&(e=a.updateQueue,e=e!==null?e.events:null,e!==null))for(t=0;t<e.length;t++)r=e[t],r.ref.impl=r.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,t=a,r=i.memoizedProps,i=i.memoizedState,n=t.stateNode;try{var h=Br(t.type,r);e=n.getSnapshotBeforeUpdate(h,i),n.__reactInternalSnapshotBeforeUpdate=e}catch(y){re(t,t.return,y)}}break;case 3:if((e&1024)!==0){if(e=a.stateNode.containerInfo,t=e.nodeType,t===9)$p(e);else if(t===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":$p(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(L(163))}if(e=a.sibling,e!==null){e.return=a.return,Je=e;break}Je=a.return}}function _x(e,a,t){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Xt(e,t),n&4&&Bl(5,t);break;case 1:if(Xt(e,t),n&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(o){re(t,t.return,o)}else{var r=Br(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(r,a,e.__reactInternalSnapshotBeforeUpdate)}catch(o){re(t,t.return,o)}}n&64&&hx(t),n&512&&dl(t,t.return);break;case 3:if(Xt(e,t),n&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{k1(e,a)}catch(o){re(t,t.return,o)}}break;case 27:a===null&&n&4&&xx(t);case 26:case 5:Xt(e,t),a===null&&n&4&&yx(t),n&512&&dl(t,t.return);break;case 12:Xt(e,t);break;case 31:Xt(e,t),n&4&&Lx(e,t);break;case 13:Xt(e,t),n&4&&kx(e,t),n&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=R8.bind(null,t),Y8(e,t))));break;case 22:if(n=t.memoizedState!==null||Zt,!n){a=a!==null&&a.memoizedState!==null||qe,r=Zt;var i=qe;Zt=n,(qe=a)&&!i?Qt(e,t,(t.subtreeFlags&8772)!==0):Xt(e,t),Zt=r,qe=i}break;case 30:break;default:Xt(e,t)}}function wx(e){var a=e.alternate;a!==null&&(e.alternate=null,wx(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&tg(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var _e=null,ka=!1;function jt(e,a,t){for(t=t.child;t!==null;)Sx(e,a,t),t=t.sibling}function Sx(e,a,t){if(Fa&&typeof Fa.onCommitFiberUnmount=="function")try{Fa.onCommitFiberUnmount(El,t)}catch{}switch(t.tag){case 26:qe||Mt(t,a),jt(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:qe||Mt(t,a);var n=_e,r=ka;Zn(t.type)&&(_e=t.stateNode,ka=!1),jt(e,a,t),pl(t.stateNode),_e=n,ka=r;break;case 5:qe||Mt(t,a);case 6:if(n=_e,r=ka,_e=null,jt(e,a,t),_e=n,ka=r,_e!==null)if(ka)try{(_e.nodeType===9?_e.body:_e.nodeName==="HTML"?_e.ownerDocument.body:_e).removeChild(t.stateNode)}catch(i){re(t,a,i)}else try{_e.removeChild(t.stateNode)}catch(i){re(t,a,i)}break;case 18:_e!==null&&(ka?(e=_e,pb(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),no(e)):pb(_e,t.stateNode));break;case 4:n=_e,r=ka,_e=t.stateNode.containerInfo,ka=!0,jt(e,a,t),_e=n,ka=r;break;case 0:case 11:case 14:case 15:Xn(2,t,a),qe||Xn(4,t,a),jt(e,a,t);break;case 1:qe||(Mt(t,a),n=t.stateNode,typeof n.componentWillUnmount=="function"&&vx(t,a,n)),jt(e,a,t);break;case 21:jt(e,a,t);break;case 22:qe=(n=qe)||t.memoizedState!==null,jt(e,a,t),qe=n;break;default:jt(e,a,t)}}function Lx(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{no(e)}catch(t){re(a,a.return,t)}}}function kx(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{no(e)}catch(t){re(a,a.return,t)}}function C8(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new J2),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new J2),a;default:throw Error(L(435,e.tag))}}function yu(e,a){var t=C8(e);a.forEach(function(n){if(!t.has(n)){t.add(n);var r=z8.bind(null,e,n);n.then(r,r)}})}function Sa(e,a){var t=a.deletions;if(t!==null)for(var n=0;n<t.length;n++){var r=t[n],i=e,o=a,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(Zn(l.type)){_e=l.stateNode,ka=!1;break e}break;case 5:_e=l.stateNode,ka=!1;break e;case 3:case 4:_e=l.stateNode.containerInfo,ka=!0;break e}l=l.return}if(_e===null)throw Error(L(160));Sx(i,o,r),_e=null,ka=!1,i=r.alternate,i!==null&&(i.return=null),r.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)Cx(a,e),a=a.sibling}var gt=null;function Cx(e,a){var t=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Sa(a,e),La(e),n&4&&(Xn(3,e,e.return),Bl(3,e),Xn(5,e,e.return));break;case 1:Sa(a,e),La(e),n&512&&(qe||t===null||Mt(t,t.return)),n&64&&Zt&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:var r=gt;if(Sa(a,e),La(e),n&512&&(qe||t===null||Mt(t,t.return)),n&4){var i=t!==null?t.memoizedState:null;if(n=e.memoizedState,t===null)if(n===null)if(e.stateNode===null){e:{n=e.type,t=e.memoizedProps,r=r.ownerDocument||r;a:switch(n){case"title":i=r.getElementsByTagName("title")[0],(!i||i[Dl]||i[ia]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=r.createElement(n),r.head.insertBefore(i,r.querySelector("head > title"))),sa(i,n,t),i[ia]=e,ea(i),n=i;break e;case"link":var o=_b("link","href",r).get(n+(t.href||""));if(o){for(var l=0;l<o.length;l++)if(i=o[l],i.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&i.getAttribute("rel")===(t.rel==null?null:t.rel)&&i.getAttribute("title")===(t.title==null?null:t.title)&&i.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){o.splice(l,1);break a}}i=r.createElement(n),sa(i,n,t),r.head.appendChild(i);break;case"meta":if(o=_b("meta","content",r).get(n+(t.content||""))){for(l=0;l<o.length;l++)if(i=o[l],i.getAttribute("content")===(t.content==null?null:""+t.content)&&i.getAttribute("name")===(t.name==null?null:t.name)&&i.getAttribute("property")===(t.property==null?null:t.property)&&i.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&i.getAttribute("charset")===(t.charSet==null?null:t.charSet)){o.splice(l,1);break a}}i=r.createElement(n),sa(i,n,t),r.head.appendChild(i);break;default:throw Error(L(468,n))}i[ia]=e,ea(i),n=i}e.stateNode=n}else wb(r,e.type,e.stateNode);else e.stateNode=xb(r,n,e.memoizedProps);else i!==n?(i===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):i.count--,n===null?wb(r,e.type,e.stateNode):xb(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Wm(e,e.memoizedProps,t.memoizedProps)}break;case 27:Sa(a,e),La(e),n&512&&(qe||t===null||Mt(t,t.return)),t!==null&&n&4&&Wm(e,e.memoizedProps,t.memoizedProps);break;case 5:if(Sa(a,e),La(e),n&512&&(qe||t===null||Mt(t,t.return)),e.flags&32){r=e.stateNode;try{Qi(r,"")}catch(h){re(e,e.return,h)}}n&4&&e.stateNode!=null&&(r=e.memoizedProps,Wm(e,r,t!==null?t.memoizedProps:r)),n&1024&&(Xm=!0);break;case 6:if(Sa(a,e),La(e),n&4){if(e.stateNode===null)throw Error(L(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n}catch(h){re(e,e.return,h)}}break;case 3:if(Nu=null,r=gt,gt=ud(a.containerInfo),Sa(a,e),gt=r,La(e),n&4&&t!==null&&t.memoizedState.isDehydrated)try{no(a.containerInfo)}catch(h){re(e,e.return,h)}Xm&&(Xm=!1,Px(e));break;case 4:n=gt,gt=ud(e.stateNode.containerInfo),Sa(a,e),La(e),gt=n;break;case 12:Sa(a,e),La(e);break;case 31:Sa(a,e),La(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,yu(e,n)));break;case 13:Sa(a,e),La(e),e.child.flags&8192&&e.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(kd=Ba()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,yu(e,n)));break;case 22:r=e.memoizedState!==null;var s=t!==null&&t.memoizedState!==null,u=Zt,d=qe;if(Zt=u||r,qe=d||s,Sa(a,e),qe=d,Zt=u,La(e),n&8192)e:for(a=e.stateNode,a._visibility=r?a._visibility&-2:a._visibility|1,r&&(t===null||s||Zt||qe||Pr(e)),t=null,a=e;;){if(a.tag===5||a.tag===26){if(t===null){s=t=a;try{if(i=s.stateNode,r)o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none";else{l=s.stateNode;var c=s.memoizedProps.style,f=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(h){re(s,s.return,h)}}}else if(a.tag===6){if(t===null){s=a;try{s.stateNode.nodeValue=r?"":s.memoizedProps}catch(h){re(s,s.return,h)}}}else if(a.tag===18){if(t===null){s=a;try{var p=s.stateNode;r?gb(p,!0):gb(s.stateNode,!1)}catch(h){re(s,s.return,h)}}}else if((a.tag!==22&&a.tag!==23||a.memoizedState===null||a===e)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break e;for(;a.sibling===null;){if(a.return===null||a.return===e)break e;t===a&&(t=null),a=a.return}t===a&&(t=null),a.sibling.return=a.return,a=a.sibling}n&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,yu(e,t))));break;case 19:Sa(a,e),La(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,yu(e,n)));break;case 30:break;case 21:break;default:Sa(a,e),La(e)}}function La(e){var a=e.flags;if(a&2){try{for(var t,n=e.return;n!==null;){if(bx(n)){t=n;break}n=n.return}if(t==null)throw Error(L(160));switch(t.tag){case 27:var r=t.stateNode,i=jm(e);ad(e,i,r);break;case 5:var o=t.stateNode;t.flags&32&&(Qi(o,""),t.flags&=-33);var l=jm(e);ad(e,l,o);break;case 3:case 4:var s=t.stateNode.containerInfo,u=jm(e);zp(e,u,s);break;default:throw Error(L(161))}}catch(d){re(e,e.return,d)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Px(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;Px(a),a.tag===5&&a.flags&1024&&a.stateNode.reset(),e=e.sibling}}function Xt(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)_x(e,a.alternate,a),a=a.sibling}function Pr(e){for(e=e.child;e!==null;){var a=e;switch(a.tag){case 0:case 11:case 14:case 15:Xn(4,a,a.return),Pr(a);break;case 1:Mt(a,a.return);var t=a.stateNode;typeof t.componentWillUnmount=="function"&&vx(a,a.return,t),Pr(a);break;case 27:pl(a.stateNode);case 26:case 5:Mt(a,a.return),Pr(a);break;case 22:a.memoizedState===null&&Pr(a);break;case 30:Pr(a);break;default:Pr(a)}e=e.sibling}}function Qt(e,a,t){for(t=t&&(a.subtreeFlags&8772)!==0,a=a.child;a!==null;){var n=a.alternate,r=e,i=a,o=i.flags;switch(i.tag){case 0:case 11:case 15:Qt(r,i,t),Bl(4,i);break;case 1:if(Qt(r,i,t),n=i,r=n.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(u){re(n,n.return,u)}if(n=i,r=n.updateQueue,r!==null){var l=n.stateNode;try{var s=r.shared.hiddenCallbacks;if(s!==null)for(r.shared.hiddenCallbacks=null,r=0;r<s.length;r++)L1(s[r],l)}catch(u){re(n,n.return,u)}}t&&o&64&&hx(i),dl(i,i.return);break;case 27:xx(i);case 26:case 5:Qt(r,i,t),t&&n===null&&o&4&&yx(i),dl(i,i.return);break;case 12:Qt(r,i,t);break;case 31:Qt(r,i,t),t&&o&4&&Lx(r,i);break;case 13:Qt(r,i,t),t&&o&4&&kx(r,i);break;case 22:i.memoizedState===null&&Qt(r,i,t),dl(i,i.return);break;case 30:break;default:Qt(r,i,t)}a=a.sibling}}function Rg(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&zl(t))}function zg(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&zl(e))}function pt(e,a,t,n){if(a.subtreeFlags&10256)for(a=a.child;a!==null;)Ix(e,a,t,n),a=a.sibling}function Ix(e,a,t,n){var r=a.flags;switch(a.tag){case 0:case 11:case 15:pt(e,a,t,n),r&2048&&Bl(9,a);break;case 1:pt(e,a,t,n);break;case 3:pt(e,a,t,n),r&2048&&(e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&zl(e)));break;case 12:if(r&2048){pt(e,a,t,n),e=a.stateNode;try{var i=a.memoizedProps,o=i.id,l=i.onPostCommit;typeof l=="function"&&l(o,a.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(s){re(a,a.return,s)}}else pt(e,a,t,n);break;case 31:pt(e,a,t,n);break;case 13:pt(e,a,t,n);break;case 23:break;case 22:i=a.stateNode,o=a.alternate,a.memoizedState!==null?i._visibility&2?pt(e,a,t,n):cl(e,a):i._visibility&2?pt(e,a,t,n):(i._visibility|=2,Ci(e,a,t,n,(a.subtreeFlags&10256)!==0||!1)),r&2048&&Rg(o,a);break;case 24:pt(e,a,t,n),r&2048&&zg(a.alternate,a);break;default:pt(e,a,t,n)}}function Ci(e,a,t,n,r){for(r=r&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var i=e,o=a,l=t,s=n,u=o.flags;switch(o.tag){case 0:case 11:case 15:Ci(i,o,l,s,r),Bl(8,o);break;case 23:break;case 22:var d=o.stateNode;o.memoizedState!==null?d._visibility&2?Ci(i,o,l,s,r):cl(i,o):(d._visibility|=2,Ci(i,o,l,s,r)),r&&u&2048&&Rg(o.alternate,o);break;case 24:Ci(i,o,l,s,r),r&&u&2048&&zg(o.alternate,o);break;default:Ci(i,o,l,s,r)}a=a.sibling}}function cl(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,n=a,r=n.flags;switch(n.tag){case 22:cl(t,n),r&2048&&Rg(n.alternate,n);break;case 24:cl(t,n),r&2048&&zg(n.alternate,n);break;default:cl(t,n)}a=a.sibling}}var al=8192;function ki(e,a,t){if(e.subtreeFlags&al)for(e=e.child;e!==null;)Mx(e,a,t),e=e.sibling}function Mx(e,a,t){switch(e.tag){case 26:ki(e,a,t),e.flags&al&&e.memoizedState!==null&&dI(t,gt,e.memoizedState,e.memoizedProps);break;case 5:ki(e,a,t);break;case 3:case 4:var n=gt;gt=ud(e.stateNode.containerInfo),ki(e,a,t),gt=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=al,al=16777216,ki(e,a,t),al=n):ki(e,a,t));break;default:ki(e,a,t)}}function Ex(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function Xo(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var n=a[t];Je=n,Ax(n,e)}Ex(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Tx(e),e=e.sibling}function Tx(e){switch(e.tag){case 0:case 11:case 15:Xo(e),e.flags&2048&&Xn(9,e,e.return);break;case 3:Xo(e);break;case 12:Xo(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Ru(e)):Xo(e);break;default:Xo(e)}}function Ru(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var n=a[t];Je=n,Ax(n,e)}Ex(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Xn(8,a,a.return),Ru(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,Ru(a));break;default:Ru(a)}e=e.sibling}}function Ax(e,a){for(;Je!==null;){var t=Je;switch(t.tag){case 0:case 11:case 15:Xn(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var n=t.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:zl(t.memoizedState.cache)}if(n=t.child,n!==null)n.return=t,Je=n;else e:for(t=e;Je!==null;){n=Je;var r=n.sibling,i=n.return;if(wx(n),n===t){Je=null;break e}if(r!==null){r.return=i,Je=r;break e}Je=i}}}var P8={getCacheForType:function(e){var a=la(Ve),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return la(Ve).controller.signal}},I8=typeof WeakMap=="function"?WeakMap:Map,ee=0,de=null,K=null,Z=0,ne=0,Da=null,Rn=!1,so=!1,Ng=!1,un=0,Ee=0,Qn=0,Ar=0,Bg=0,Na=0,Ji=0,fl=null,Ca=null,Np=!1,kd=0,Dx=0,td=1/0,nd=null,Gn=null,Qe=0,qn=null,eo=null,nn=0,Bp=0,Fp=null,Rx=null,ml=0,Op=null;function Ua(){return(ee&2)!==0&&Z!==0?Z&-Z:U.T!==null?Og():Vb()}function zx(){if(Na===0)if((Z&536870912)===0||Y){var e=su;su<<=1,(su&3932160)===0&&(su=262144),Na=e}else Na=536870912;return e=qa.current,e!==null&&(e.flags|=32),Na}function Pa(e,a,t){(e===de&&(ne===2||ne===9)||e.cancelPendingCommit!==null)&&(ao(e,0),zn(e,Z,Na,!1)),Al(e,t),((ee&2)===0||e!==de)&&(e===de&&((ee&2)===0&&(Ar|=t),Ee===4&&zn(e,Z,Na,!1)),At(e))}function Nx(e,a,t){if((ee&6)!==0)throw Error(L(327));var n=!t&&(a&127)===0&&(a&e.expiredLanes)===0||Tl(e,a),r=n?T8(e,a):Qm(e,a,!0),i=n;do{if(r===0){so&&!n&&zn(e,a,0,!1);break}else{if(t=e.current.alternate,i&&!M8(t)){r=Qm(e,a,!1),i=!1;continue}if(r===2){if(i=a,e.errorRecoveryDisabledLanes&i)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){a=o;e:{var l=e;r=fl;var s=l.current.memoizedState.isDehydrated;if(s&&(ao(l,o).flags|=256),o=Qm(l,o,!1),o!==2){if(Ng&&!s){l.errorRecoveryDisabledLanes|=i,Ar|=i,r=4;break e}i=Ca,Ca=r,i!==null&&(Ca===null?Ca=i:Ca.push.apply(Ca,i))}r=o}if(i=!1,r!==2)continue}}if(r===1){ao(e,0),zn(e,a,0,!0);break}e:{switch(n=e,i=r,i){case 0:case 1:throw Error(L(345));case 4:if((a&4194048)!==a)break;case 6:zn(n,a,Na,!Rn);break e;case 2:Ca=null;break;case 3:case 5:break;default:throw Error(L(329))}if((a&62914560)===a&&(r=kd+300-Ba(),10<r)){if(zn(n,a,Na,!Rn),pd(n,0,!0)!==0)break e;nn=a,n.timeoutHandle=t_(eb.bind(null,n,t,Ca,nd,Np,a,Na,Ar,Ji,Rn,i,"Throttled",-0,0),r);break e}eb(n,t,Ca,nd,Np,a,Na,Ar,Ji,Rn,i,null,-0,0)}}break}while(!0);At(e)}function eb(e,a,t,n,r,i,o,l,s,u,d,c,f,p){if(e.timeoutHandle=-1,c=a.subtreeFlags,c&8192||(c&16785408)===16785408){c={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Jt},Mx(a,i,c);var h=(i&62914560)===i?kd-Ba():(i&4194048)===i?Dx-Ba():0;if(h=cI(c,h),h!==null){nn=i,e.cancelPendingCommit=h(tb.bind(null,e,a,i,t,n,r,o,l,s,d,c,null,f,p)),zn(e,i,o,!u);return}}tb(e,a,i,t,n,r,o,l,s)}function M8(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var n=0;n<t.length;n++){var r=t[n],i=r.getSnapshot;r=r.value;try{if(!Ga(i(),r))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function zn(e,a,t,n){a&=~Bg,a&=~Ar,e.suspendedLanes|=a,e.pingedLanes&=~a,n&&(e.warmLanes|=a),n=e.expirationTimes;for(var r=a;0<r;){var i=31-Oa(r),o=1<<i;n[i]=-1,r&=~o}t!==0&&Ub(e,t,a)}function Cd(){return(ee&6)===0?(Fl(0,!1),!1):!0}function Fg(){if(K!==null){if(ne===0)var e=K.return;else e=K,en=qr=null,Sg(e),Hi=null,_l=0,e=K;for(;e!==null;)gx(e.alternate,e),e=e.return;K=null}}function ao(e,a){var t=e.timeoutHandle;t!==-1&&(e.timeoutHandle=-1,j8(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),nn=0,Fg(),de=e,K=t=an(e.current,null),Z=a,ne=0,Da=null,Rn=!1,so=Tl(e,a),Ng=!1,Ji=Na=Bg=Ar=Qn=Ee=0,Ca=fl=null,Np=!1,(a&8)!==0&&(a|=a&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=a;0<n;){var r=31-Oa(n),i=1<<r;a|=e[r],n&=~i}return un=a,yd(),t}function Bx(e,a){$=null,U.H=Sl,a===lo||a===xd?(a=A2(),ne=3):a===hg?(a=A2(),ne=4):ne=a===Ag?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,Da=a,K===null&&(Ee=1,Ju(e,nt(a,e.current)))}function Fx(){var e=qa.current;return e===null?!0:(Z&4194048)===Z?it===null:(Z&62914560)===Z||(Z&536870912)!==0?e===it:!1}function Ox(){var e=U.H;return U.H=Sl,e===null?Sl:e}function Ux(){var e=U.A;return U.A=P8,e}function rd(){Ee=4,Rn||(Z&4194048)!==Z&&qa.current!==null||(so=!0),(Qn&134217727)===0&&(Ar&134217727)===0||de===null||zn(de,Z,Na,!1)}function Qm(e,a,t){var n=ee;ee|=2;var r=Ox(),i=Ux();(de!==e||Z!==a)&&(nd=null,ao(e,a)),a=!1;var o=Ee;e:do try{if(ne!==0&&K!==null){var l=K,s=Da;switch(ne){case 8:Fg(),o=6;break e;case 3:case 2:case 9:case 6:qa.current===null&&(a=!0);var u=ne;if(ne=0,Da=null,Oi(e,l,s,u),t&&so){o=0;break e}break;default:u=ne,ne=0,Da=null,Oi(e,l,s,u)}}E8(),o=Ee;break}catch(d){Bx(e,d)}while(!0);return a&&e.shellSuspendCounter++,en=qr=null,ee=n,U.H=r,U.A=i,K===null&&(de=null,Z=0,yd()),o}function E8(){for(;K!==null;)Gx(K)}function T8(e,a){var t=ee;ee|=2;var n=Ox(),r=Ux();de!==e||Z!==a?(nd=null,td=Ba()+500,ao(e,a)):so=Tl(e,a);e:do try{if(ne!==0&&K!==null){a=K;var i=Da;a:switch(ne){case 1:ne=0,Da=null,Oi(e,a,i,1);break;case 2:case 9:if(T2(i)){ne=0,Da=null,ab(a);break}a=function(){ne!==2&&ne!==9||de!==e||(ne=7),At(e)},i.then(a,a);break e;case 3:ne=7;break e;case 4:ne=5;break e;case 7:T2(i)?(ne=0,Da=null,ab(a)):(ne=0,Da=null,Oi(e,a,i,7));break;case 5:var o=null;switch(K.tag){case 26:o=K.memoizedState;case 5:case 27:var l=K;if(o?l_(o):l.stateNode.complete){ne=0,Da=null;var s=l.sibling;if(s!==null)K=s;else{var u=l.return;u!==null?(K=u,Pd(u)):K=null}break a}}ne=0,Da=null,Oi(e,a,i,5);break;case 6:ne=0,Da=null,Oi(e,a,i,6);break;case 8:Fg(),Ee=6;break e;default:throw Error(L(462))}}A8();break}catch(d){Bx(e,d)}while(!0);return en=qr=null,U.H=n,U.A=r,ee=t,K!==null?0:(de=null,Z=0,yd(),Ee)}function A8(){for(;K!==null&&!a5();)Gx(K)}function Gx(e){var a=px(e.alternate,e,un);e.memoizedProps=e.pendingProps,a===null?Pd(e):K=a}function ab(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=X2(t,a,a.pendingProps,a.type,void 0,Z);break;case 11:a=X2(t,a,a.pendingProps,a.type.render,a.ref,Z);break;case 5:Sg(a);default:gx(t,a),a=K=g1(a,un),a=px(t,a,un)}e.memoizedProps=e.pendingProps,a===null?Pd(e):K=a}function Oi(e,a,t,n){en=qr=null,Sg(a),Hi=null,_l=0;var r=a.return;try{if(x8(e,r,a,t,Z)){Ee=1,Ju(e,nt(t,e.current)),K=null;return}}catch(i){if(r!==null)throw K=r,i;Ee=1,Ju(e,nt(t,e.current)),K=null;return}a.flags&32768?(Y||n===1?e=!0:so||(Z&536870912)!==0?e=!1:(Rn=e=!0,(n===2||n===9||n===3||n===6)&&(n=qa.current,n!==null&&n.tag===13&&(n.flags|=16384))),qx(a,e)):Pd(a)}function Pd(e){var a=e;do{if((a.flags&32768)!==0){qx(a,Rn);return}e=a.return;var t=S8(a.alternate,a,un);if(t!==null){K=t;return}if(a=a.sibling,a!==null){K=a;return}K=a=e}while(a!==null);Ee===0&&(Ee=5)}function qx(e,a){do{var t=L8(e.alternate,e);if(t!==null){t.flags&=32767,K=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){K=e;return}K=e=t}while(e!==null);Ee=6,K=null}function tb(e,a,t,n,r,i,o,l,s){e.cancelPendingCommit=null;do Id();while(Qe!==0);if((ee&6)!==0)throw Error(L(327));if(a!==null){if(a===e.current)throw Error(L(177));if(i=a.lanes|a.childLanes,i|=ug,c5(e,t,i,o,l,s),e===de&&(K=de=null,Z=0),eo=a,qn=e,nn=t,Bp=i,Fp=r,Rx=n,(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,N8(qu,function(){return jx(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||n){n=U.T,U.T=null,r=ae.p,ae.p=2,o=ee,ee|=4;try{k8(e,a,t)}finally{ee=o,ae.p=r,U.T=n}}Qe=1,Vx(),Hx(),$x()}}function Vx(){if(Qe===1){Qe=0;var e=qn,a=eo,t=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||t){t=U.T,U.T=null;var n=ae.p;ae.p=2;var r=ee;ee|=4;try{Cx(a,e);var i=Vp,o=l1(e.containerInfo),l=i.focusedElem,s=i.selectionRange;if(o!==l&&l&&l.ownerDocument&&o1(l.ownerDocument.documentElement,l)){if(s!==null&&sg(l)){var u=s.start,d=s.end;if(d===void 0&&(d=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(d,l.value.length);else{var c=l.ownerDocument||document,f=c&&c.defaultView||window;if(f.getSelection){var p=f.getSelection(),h=l.textContent.length,y=Math.min(s.start,h),_=s.end===void 0?y:Math.min(s.end,h);!p.extend&&y>_&&(o=_,_=y,y=o);var m=L2(l,y),g=L2(l,_);if(m&&g&&(p.rangeCount!==1||p.anchorNode!==m.node||p.anchorOffset!==m.offset||p.focusNode!==g.node||p.focusOffset!==g.offset)){var v=c.createRange();v.setStart(m.node,m.offset),p.removeAllRanges(),y>_?(p.addRange(v),p.extend(g.node,g.offset)):(v.setEnd(g.node,g.offset),p.addRange(v))}}}}for(c=[],p=l;p=p.parentNode;)p.nodeType===1&&c.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<c.length;l++){var b=c[l];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}fd=!!qp,Vp=qp=null}finally{ee=r,ae.p=n,U.T=t}}e.current=a,Qe=2}}function Hx(){if(Qe===2){Qe=0;var e=qn,a=eo,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=U.T,U.T=null;var n=ae.p;ae.p=2;var r=ee;ee|=4;try{_x(e,a.alternate,a)}finally{ee=r,ae.p=n,U.T=t}}Qe=3}}function $x(){if(Qe===4||Qe===3){Qe=0,t5();var e=qn,a=eo,t=nn,n=Rx;(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?Qe=5:(Qe=0,eo=qn=null,Wx(e,e.pendingLanes));var r=e.pendingLanes;if(r===0&&(Gn=null),ag(t),a=a.stateNode,Fa&&typeof Fa.onCommitFiberRoot=="function")try{Fa.onCommitFiberRoot(El,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=U.T,r=ae.p,ae.p=2,U.T=null;try{for(var i=e.onRecoverableError,o=0;o<n.length;o++){var l=n[o];i(l.value,{componentStack:l.stack})}}finally{U.T=a,ae.p=r}}(nn&3)!==0&&Id(),At(e),r=e.pendingLanes,(t&261930)!==0&&(r&42)!==0?e===Op?ml++:(ml=0,Op=e):ml=0,Fl(0,!1)}}function Wx(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,zl(a)))}function Id(){return Vx(),Hx(),$x(),jx()}function jx(){if(Qe!==5)return!1;var e=qn,a=Bp;Bp=0;var t=ag(nn),n=U.T,r=ae.p;try{ae.p=32>t?32:t,U.T=null,t=Fp,Fp=null;var i=qn,o=nn;if(Qe=0,eo=qn=null,nn=0,(ee&6)!==0)throw Error(L(331));var l=ee;if(ee|=4,Tx(i.current),Ix(i,i.current,o,t),ee=l,Fl(0,!1),Fa&&typeof Fa.onPostCommitFiberRoot=="function")try{Fa.onPostCommitFiberRoot(El,i)}catch{}return!0}finally{ae.p=r,U.T=n,Wx(e,a)}}function nb(e,a,t){a=nt(t,a),a=Ap(e.stateNode,a,2),e=Un(e,a,2),e!==null&&(Al(e,2),At(e))}function re(e,a,t){if(e.tag===3)nb(e,e,t);else for(;a!==null;){if(a.tag===3){nb(a,e,t);break}else if(a.tag===1){var n=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Gn===null||!Gn.has(n))){e=nt(t,e),t=sx(2),n=Un(a,t,2),n!==null&&(ux(t,n,a,e),Al(n,2),At(n));break}}a=a.return}}function Km(e,a,t){var n=e.pingCache;if(n===null){n=e.pingCache=new I8;var r=new Set;n.set(a,r)}else r=n.get(a),r===void 0&&(r=new Set,n.set(a,r));r.has(t)||(Ng=!0,r.add(t),e=D8.bind(null,e,a,t),a.then(e,e))}function D8(e,a,t){var n=e.pingCache;n!==null&&n.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,de===e&&(Z&t)===t&&(Ee===4||Ee===3&&(Z&62914560)===Z&&300>Ba()-kd?(ee&2)===0&&ao(e,0):Bg|=t,Ji===Z&&(Ji=0)),At(e)}function Xx(e,a){a===0&&(a=Ob()),e=Gr(e,a),e!==null&&(Al(e,a),At(e))}function R8(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),Xx(e,t)}function z8(e,a){var t=0;switch(e.tag){case 31:case 13:var n=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(L(314))}n!==null&&n.delete(a),Xx(e,t)}function N8(e,a){return Jp(e,a)}var id=null,Pi=null,Up=!1,od=!1,Zm=!1,Nn=0;function At(e){e!==Pi&&e.next===null&&(Pi===null?id=Pi=e:Pi=Pi.next=e),od=!0,Up||(Up=!0,F8())}function Fl(e,a){if(!Zm&&od){Zm=!0;do for(var t=!1,n=id;n!==null;){if(!a)if(e!==0){var r=n.pendingLanes;if(r===0)var i=0;else{var o=n.suspendedLanes,l=n.pingedLanes;i=(1<<31-Oa(42|e)+1)-1,i&=r&~(o&~l),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,rb(n,i))}else i=Z,i=pd(n,n===de?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||Tl(n,i)||(t=!0,rb(n,i));n=n.next}while(t);Zm=!1}}function B8(){Qx()}function Qx(){od=Up=!1;var e=0;Nn!==0&&W8()&&(e=Nn);for(var a=Ba(),t=null,n=id;n!==null;){var r=n.next,i=Kx(n,a);i===0?(n.next=null,t===null?id=r:t.next=r,r===null&&(Pi=t)):(t=n,(e!==0||(i&3)!==0)&&(od=!0)),n=r}Qe!==0&&Qe!==5||Fl(e,!1),Nn!==0&&(Nn=0)}function Kx(e,a){for(var t=e.suspendedLanes,n=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var o=31-Oa(i),l=1<<o,s=r[o];s===-1?((l&t)===0||(l&n)!==0)&&(r[o]=d5(l,a)):s<=a&&(e.expiredLanes|=l),i&=~l}if(a=de,t=Z,t=pd(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,t===0||e===a&&(ne===2||ne===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Cm(n),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||Tl(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(n!==null&&Cm(n),ag(t)){case 2:case 8:t=Bb;break;case 32:t=qu;break;case 268435456:t=Fb;break;default:t=qu}return n=Zx.bind(null,e),t=Jp(t,n),e.callbackPriority=a,e.callbackNode=t,a}return n!==null&&n!==null&&Cm(n),e.callbackPriority=2,e.callbackNode=null,2}function Zx(e,a){if(Qe!==0&&Qe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Id()&&e.callbackNode!==t)return null;var n=Z;return n=pd(e,e===de?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Nx(e,n,a),Kx(e,Ba()),e.callbackNode!=null&&e.callbackNode===t?Zx.bind(null,e):null)}function rb(e,a){if(Id())return null;Nx(e,a,!0)}function F8(){X8(function(){(ee&6)!==0?Jp(Nb,B8):Qx()})}function Og(){if(Nn===0){var e=Ki;e===0&&(e=lu,lu<<=1,(lu&261888)===0&&(lu=256)),Nn=e}return Nn}function ib(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ku(""+e)}function ob(e,a){var t=a.ownerDocument.createElement("input");return t.name=a.name,t.value=a.value,e.id&&t.setAttribute("form",e.id),a.parentNode.insertBefore(t,a),e=new FormData(e),t.parentNode.removeChild(t),e}function O8(e,a,t,n,r){if(a==="submit"&&t&&t.stateNode===r){var i=ib((r[Ia]||null).action),o=n.submitter;o&&(a=(a=o[Ia]||null)?ib(a.formAction):o.getAttribute("formAction"),a!==null&&(i=a,o=null));var l=new gd("action","action",null,n,r);e.push({event:l,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Nn!==0){var s=o?ob(r,o):new FormData(r);Ep(t,{pending:!0,data:s,method:r.method,action:i},null,s)}}else typeof i=="function"&&(l.preventDefault(),s=o?ob(r,o):new FormData(r),Ep(t,{pending:!0,data:s,method:r.method,action:i},i,s))},currentTarget:r}]})}}for(bu=0;bu<yp.length;bu++)xu=yp[bu],lb=xu.toLowerCase(),sb=xu[0].toUpperCase()+xu.slice(1),ht(lb,"on"+sb);var xu,lb,sb,bu;ht(u1,"onAnimationEnd");ht(d1,"onAnimationIteration");ht(c1,"onAnimationStart");ht("dblclick","onDoubleClick");ht("focusin","onFocus");ht("focusout","onBlur");ht(n8,"onTransitionRun");ht(r8,"onTransitionStart");ht(i8,"onTransitionCancel");ht(f1,"onTransitionEnd");Xi("onMouseEnter",["mouseout","mouseover"]);Xi("onMouseLeave",["mouseout","mouseover"]);Xi("onPointerEnter",["pointerout","pointerover"]);Xi("onPointerLeave",["pointerout","pointerover"]);Fr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Fr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Fr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Fr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Fr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Fr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ll="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),U8=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ll));function Yx(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var n=e[t],r=n.event;n=n.listeners;e:{var i=void 0;if(a)for(var o=n.length-1;0<=o;o--){var l=n[o],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==i&&r.isPropagationStopped())break e;i=l,r.currentTarget=u;try{i(r)}catch(d){Hu(d)}r.currentTarget=null,i=s}else for(o=0;o<n.length;o++){if(l=n[o],s=l.instance,u=l.currentTarget,l=l.listener,s!==i&&r.isPropagationStopped())break e;i=l,r.currentTarget=u;try{i(r)}catch(d){Hu(d)}r.currentTarget=null,i=s}}}}function Q(e,a){var t=a[dp];t===void 0&&(t=a[dp]=new Set);var n=e+"__bubble";t.has(n)||(Jx(a,e,2,!1),t.add(n))}function Ym(e,a,t){var n=0;a&&(n|=4),Jx(t,e,n,a)}var _u="_reactListening"+Math.random().toString(36).slice(2);function Ug(e){if(!e[_u]){e[_u]=!0,Hb.forEach(function(t){t!=="selectionchange"&&(U8.has(t)||Ym(t,!1,e),Ym(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[_u]||(a[_u]=!0,Ym("selectionchange",!1,a))}}function Jx(e,a,t,n){switch(f_(a)){case 2:var r=pI;break;case 8:r=gI;break;default:r=Hg}t=r.bind(null,a,t,e),r=void 0,!gp||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(r=!0),n?r!==void 0?e.addEventListener(a,t,{capture:!0,passive:r}):e.addEventListener(a,t,!0):r!==void 0?e.addEventListener(a,t,{passive:r}):e.addEventListener(a,t,!1)}function Jm(e,a,t,n,r){var i=n;if((a&1)===0&&(a&2)===0&&n!==null)e:for(;;){if(n===null)return;var o=n.tag;if(o===3||o===4){var l=n.stateNode.containerInfo;if(l===r)break;if(o===4)for(o=n.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===r)return;o=o.return}for(;l!==null;){if(o=Ei(l),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){n=i=o;continue e}l=l.parentNode}}n=n.return}Yb(function(){var u=i,d=rg(t),c=[];e:{var f=m1.get(e);if(f!==void 0){var p=gd,h=e;switch(e){case"keypress":if(Pu(t)===0)break e;case"keydown":case"keyup":p=z5;break;case"focusin":h="focus",p=Tm;break;case"focusout":h="blur",p=Tm;break;case"beforeblur":case"afterblur":p=Tm;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=g2;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=S5;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=F5;break;case u1:case d1:case c1:p=C5;break;case f1:p=U5;break;case"scroll":case"scrollend":p=_5;break;case"wheel":p=q5;break;case"copy":case"cut":case"paste":p=I5;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=v2;break;case"toggle":case"beforetoggle":p=H5}var y=(a&4)!==0,_=!y&&(e==="scroll"||e==="scrollend"),m=y?f!==null?f+"Capture":null:f;y=[];for(var g=u,v;g!==null;){var b=g;if(v=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||v===null||m===null||(b=hl(g,m),b!=null&&y.push(kl(g,b,v))),_)break;g=g.return}0<y.length&&(f=new p(f,h,null,t,d),c.push({event:f,listeners:y}))}}if((a&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",f&&t!==pp&&(h=t.relatedTarget||t.fromElement)&&(Ei(h)||h[ro]))break e;if((p||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,p?(h=t.relatedTarget||t.toElement,p=u,h=h?Ei(h):null,h!==null&&(_=Ml(h),y=h.tag,h!==_||y!==5&&y!==27&&y!==6)&&(h=null)):(p=null,h=u),p!==h)){if(y=g2,b="onMouseLeave",m="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(y=v2,b="onPointerLeave",m="onPointerEnter",g="pointer"),_=p==null?f:Jo(p),v=h==null?f:Jo(h),f=new y(b,g+"leave",p,t,d),f.target=_,f.relatedTarget=v,b=null,Ei(d)===u&&(y=new y(m,g+"enter",h,t,d),y.target=v,y.relatedTarget=_,b=y),_=b,p&&h)a:{for(y=G8,m=p,g=h,v=0,b=m;b;b=y(b))v++;b=0;for(var S=g;S;S=y(S))b++;for(;0<v-b;)m=y(m),v--;for(;0<b-v;)g=y(g),b--;for(;v--;){if(m===g||g!==null&&m===g.alternate){y=m;break a}m=y(m),g=y(g)}y=null}else y=null;p!==null&&ub(c,f,p,y,!1),h!==null&&_!==null&&ub(c,_,h,y,!0)}}e:{if(f=u?Jo(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var M=_2;else if(x2(f))if(r1)M=e8;else{M=Y5;var P=Z5}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&ng(u.elementType)&&(M=_2):M=J5;if(M&&(M=M(e,u))){n1(c,M,t,d);break e}P&&P(e,f,u),e==="focusout"&&u&&f.type==="number"&&u.memoizedProps.value!=null&&mp(f,"number",f.value)}switch(P=u?Jo(u):window,e){case"focusin":(x2(P)||P.contentEditable==="true")&&(Di=P,hp=u,rl=null);break;case"focusout":rl=hp=Di=null;break;case"mousedown":vp=!0;break;case"contextmenu":case"mouseup":case"dragend":vp=!1,k2(c,t,d);break;case"selectionchange":if(t8)break;case"keydown":case"keyup":k2(c,t,d)}var D;if(lg)e:{switch(e){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else Ai?a1(e,t)&&(N="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(N="onCompositionStart");N&&(e1&&t.locale!=="ko"&&(Ai||N!=="onCompositionStart"?N==="onCompositionEnd"&&Ai&&(D=Jb()):(Dn=d,ig="value"in Dn?Dn.value:Dn.textContent,Ai=!0)),P=ld(u,N),0<P.length&&(N=new h2(N,e,null,t,d),c.push({event:N,listeners:P}),D?N.data=D:(D=t1(t),D!==null&&(N.data=D)))),(D=W5?j5(e,t):X5(e,t))&&(N=ld(u,"onBeforeInput"),0<N.length&&(P=new h2("onBeforeInput","beforeinput",null,t,d),c.push({event:P,listeners:N}),P.data=D)),O8(c,e,u,t,d)}Yx(c,a)})}function kl(e,a,t){return{instance:e,listener:a,currentTarget:t}}function ld(e,a){for(var t=a+"Capture",n=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=hl(e,t),r!=null&&n.unshift(kl(e,r,i)),r=hl(e,a),r!=null&&n.push(kl(e,r,i))),e.tag===3)return n;e=e.return}return[]}function G8(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ub(e,a,t,n,r){for(var i=a._reactName,o=[];t!==null&&t!==n;){var l=t,s=l.alternate,u=l.stateNode;if(l=l.tag,s!==null&&s===n)break;l!==5&&l!==26&&l!==27||u===null||(s=u,r?(u=hl(t,i),u!=null&&o.unshift(kl(t,u,s))):r||(u=hl(t,i),u!=null&&o.push(kl(t,u,s)))),t=t.return}o.length!==0&&e.push({event:a,listeners:o})}var q8=/\r\n?/g,V8=/\u0000|\uFFFD/g;function db(e){return(typeof e=="string"?e:""+e).replace(q8,`
`).replace(V8,"")}function e_(e,a){return a=db(a),db(e)===a}function le(e,a,t,n,r,i){switch(t){case"children":typeof n=="string"?a==="body"||a==="textarea"&&n===""||Qi(e,n):(typeof n=="number"||typeof n=="bigint")&&a!=="body"&&Qi(e,""+n);break;case"className":du(e,"class",n);break;case"tabIndex":du(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":du(e,t,n);break;case"style":Zb(e,n,i);break;case"data":if(a!=="object"){du(e,"data",n);break}case"src":case"href":if(n===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(t);break}n=ku(""+n),e.setAttribute(t,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(a!=="input"&&le(e,a,"name",r.name,r,null),le(e,a,"formEncType",r.formEncType,r,null),le(e,a,"formMethod",r.formMethod,r,null),le(e,a,"formTarget",r.formTarget,r,null)):(le(e,a,"encType",r.encType,r,null),le(e,a,"method",r.method,r,null),le(e,a,"target",r.target,r,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(t);break}n=ku(""+n),e.setAttribute(t,n);break;case"onClick":n!=null&&(e.onclick=Jt);break;case"onScroll":n!=null&&Q("scroll",e);break;case"onScrollEnd":n!=null&&Q("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(L(61));if(t=n.__html,t!=null){if(r.children!=null)throw Error(L(60));e.innerHTML=t}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}t=ku(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(t,""+n):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":n===!0?e.setAttribute(t,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(t,n):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(t,n):e.removeAttribute(t);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(t):e.setAttribute(t,n);break;case"popover":Q("beforetoggle",e),Q("toggle",e),Lu(e,"popover",n);break;case"xlinkActuate":$t(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":$t(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":$t(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":$t(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":$t(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":$t(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":$t(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":$t(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":$t(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Lu(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=b5.get(t)||t,Lu(e,t,n))}}function Gp(e,a,t,n,r,i){switch(t){case"style":Zb(e,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(L(61));if(t=n.__html,t!=null){if(r.children!=null)throw Error(L(60));e.innerHTML=t}}break;case"children":typeof n=="string"?Qi(e,n):(typeof n=="number"||typeof n=="bigint")&&Qi(e,""+n);break;case"onScroll":n!=null&&Q("scroll",e);break;case"onScrollEnd":n!=null&&Q("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Jt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!$b.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),a=t.slice(2,r?t.length-7:void 0),i=e[Ia]||null,i=i!=null?i[t]:null,typeof i=="function"&&e.removeEventListener(a,i,r),typeof n=="function")){typeof i!="function"&&i!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(a,n,r);break e}t in e?e[t]=n:n===!0?e.setAttribute(t,""):Lu(e,t,n)}}}function sa(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Q("error",e),Q("load",e);var n=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var o=t[i];if(o!=null)switch(i){case"src":n=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(L(137,a));default:le(e,a,i,o,t,null)}}r&&le(e,a,"srcSet",t.srcSet,t,null),n&&le(e,a,"src",t.src,t,null);return;case"input":Q("invalid",e);var l=i=o=r=null,s=null,u=null;for(n in t)if(t.hasOwnProperty(n)){var d=t[n];if(d!=null)switch(n){case"name":r=d;break;case"type":o=d;break;case"checked":s=d;break;case"defaultChecked":u=d;break;case"value":i=d;break;case"defaultValue":l=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(L(137,a));break;default:le(e,a,n,d,t,null)}}Xb(e,i,l,s,u,o,r,!1);return;case"select":Q("invalid",e),n=o=i=null;for(r in t)if(t.hasOwnProperty(r)&&(l=t[r],l!=null))switch(r){case"value":i=l;break;case"defaultValue":o=l;break;case"multiple":n=l;default:le(e,a,r,l,t,null)}a=i,t=o,e.multiple=!!n,a!=null?Gi(e,!!n,a,!1):t!=null&&Gi(e,!!n,t,!0);return;case"textarea":Q("invalid",e),i=r=n=null;for(o in t)if(t.hasOwnProperty(o)&&(l=t[o],l!=null))switch(o){case"value":n=l;break;case"defaultValue":r=l;break;case"children":i=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(L(91));break;default:le(e,a,o,l,t,null)}Kb(e,n,r,i);return;case"option":for(s in t)t.hasOwnProperty(s)&&(n=t[s],n!=null)&&(s==="selected"?e.selected=n&&typeof n!="function"&&typeof n!="symbol":le(e,a,s,n,t,null));return;case"dialog":Q("beforetoggle",e),Q("toggle",e),Q("cancel",e),Q("close",e);break;case"iframe":case"object":Q("load",e);break;case"video":case"audio":for(n=0;n<Ll.length;n++)Q(Ll[n],e);break;case"image":Q("error",e),Q("load",e);break;case"details":Q("toggle",e);break;case"embed":case"source":case"link":Q("error",e),Q("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in t)if(t.hasOwnProperty(u)&&(n=t[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(L(137,a));default:le(e,a,u,n,t,null)}return;default:if(ng(a)){for(d in t)t.hasOwnProperty(d)&&(n=t[d],n!==void 0&&Gp(e,a,d,n,t,void 0));return}}for(l in t)t.hasOwnProperty(l)&&(n=t[l],n!=null&&le(e,a,l,n,t,null))}function H8(e,a,t,n){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,o=null,l=null,s=null,u=null,d=null;for(p in t){var c=t[p];if(t.hasOwnProperty(p)&&c!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":s=c;default:n.hasOwnProperty(p)||le(e,a,p,null,n,c)}}for(var f in n){var p=n[f];if(c=t[f],n.hasOwnProperty(f)&&(p!=null||c!=null))switch(f){case"type":i=p;break;case"name":r=p;break;case"checked":u=p;break;case"defaultChecked":d=p;break;case"value":o=p;break;case"defaultValue":l=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(L(137,a));break;default:p!==c&&le(e,a,f,p,n,c)}}fp(e,o,l,s,u,d,i,r);return;case"select":p=o=l=f=null;for(i in t)if(s=t[i],t.hasOwnProperty(i)&&s!=null)switch(i){case"value":break;case"multiple":p=s;default:n.hasOwnProperty(i)||le(e,a,i,null,n,s)}for(r in n)if(i=n[r],s=t[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":f=i;break;case"defaultValue":l=i;break;case"multiple":o=i;default:i!==s&&le(e,a,r,i,n,s)}a=l,t=o,n=p,f!=null?Gi(e,!!t,f,!1):!!n!=!!t&&(a!=null?Gi(e,!!t,a,!0):Gi(e,!!t,t?[]:"",!1));return;case"textarea":p=f=null;for(l in t)if(r=t[l],t.hasOwnProperty(l)&&r!=null&&!n.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:le(e,a,l,null,n,r)}for(o in n)if(r=n[o],i=t[o],n.hasOwnProperty(o)&&(r!=null||i!=null))switch(o){case"value":f=r;break;case"defaultValue":p=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(L(91));break;default:r!==i&&le(e,a,o,r,n,i)}Qb(e,f,p);return;case"option":for(var h in t)f=t[h],t.hasOwnProperty(h)&&f!=null&&!n.hasOwnProperty(h)&&(h==="selected"?e.selected=!1:le(e,a,h,null,n,f));for(s in n)f=n[s],p=t[s],n.hasOwnProperty(s)&&f!==p&&(f!=null||p!=null)&&(s==="selected"?e.selected=f&&typeof f!="function"&&typeof f!="symbol":le(e,a,s,f,n,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in t)f=t[y],t.hasOwnProperty(y)&&f!=null&&!n.hasOwnProperty(y)&&le(e,a,y,null,n,f);for(u in n)if(f=n[u],p=t[u],n.hasOwnProperty(u)&&f!==p&&(f!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(L(137,a));break;default:le(e,a,u,f,n,p)}return;default:if(ng(a)){for(var _ in t)f=t[_],t.hasOwnProperty(_)&&f!==void 0&&!n.hasOwnProperty(_)&&Gp(e,a,_,void 0,n,f);for(d in n)f=n[d],p=t[d],!n.hasOwnProperty(d)||f===p||f===void 0&&p===void 0||Gp(e,a,d,f,n,p);return}}for(var m in t)f=t[m],t.hasOwnProperty(m)&&f!=null&&!n.hasOwnProperty(m)&&le(e,a,m,null,n,f);for(c in n)f=n[c],p=t[c],!n.hasOwnProperty(c)||f===p||f==null&&p==null||le(e,a,c,f,n,p)}function cb(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function $8(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),n=0;n<t.length;n++){var r=t[n],i=r.transferSize,o=r.initiatorType,l=r.duration;if(i&&l&&cb(o)){for(o=0,l=r.responseEnd,n+=1;n<t.length;n++){var s=t[n],u=s.startTime;if(u>l)break;var d=s.transferSize,c=s.initiatorType;d&&cb(c)&&(s=s.responseEnd,o+=d*(s<l?1:(l-u)/(s-u)))}if(--n,a+=8*(i+o)/(r.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var qp=null,Vp=null;function sd(e){return e.nodeType===9?e:e.ownerDocument}function fb(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function a_(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function Hp(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var ep=null;function W8(){var e=window.event;return e&&e.type==="popstate"?e===ep?!1:(ep=e,!0):(ep=null,!1)}var t_=typeof setTimeout=="function"?setTimeout:void 0,j8=typeof clearTimeout=="function"?clearTimeout:void 0,mb=typeof Promise=="function"?Promise:void 0,X8=typeof queueMicrotask=="function"?queueMicrotask:typeof mb<"u"?function(e){return mb.resolve(null).then(e).catch(Q8)}:t_;function Q8(e){setTimeout(function(){throw e})}function Zn(e){return e==="head"}function pb(e,a){var t=a,n=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(n===0){e.removeChild(r),no(a);return}n--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")n++;else if(t==="html")pl(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,pl(t);for(var i=t.firstChild;i;){var o=i.nextSibling,l=i.nodeName;i[Dl]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=o}}else t==="body"&&pl(e.ownerDocument.body);t=r}while(t);no(a)}function gb(e,a){var t=e;e=0;do{var n=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),n&&n.nodeType===8)if(t=n.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=n}while(t)}function $p(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":$p(t),tg(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function K8(e,a,t,n){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Dl])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=ot(e.nextSibling),e===null)break}return null}function Z8(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ot(e.nextSibling),e===null))return null;return e}function n_(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ot(e.nextSibling),e===null))return null;return e}function Wp(e){return e.data==="$?"||e.data==="$~"}function jp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Y8(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var n=function(){a(),t.removeEventListener("DOMContentLoaded",n)};t.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function ot(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var Xp=null;function hb(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return ot(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function vb(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function r_(e,a,t){switch(a=sd(t),e){case"html":if(e=a.documentElement,!e)throw Error(L(452));return e;case"head":if(e=a.head,!e)throw Error(L(453));return e;case"body":if(e=a.body,!e)throw Error(L(454));return e;default:throw Error(L(451))}}function pl(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);tg(e)}var lt=new Map,yb=new Set;function ud(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var dn=ae.d;ae.d={f:J8,r:eI,D:aI,C:tI,L:nI,m:rI,X:oI,S:iI,M:lI};function J8(){var e=dn.f(),a=Cd();return e||a}function eI(e){var a=io(e);a!==null&&a.tag===5&&a.type==="form"?Z1(a):dn.r(e)}var uo=typeof document>"u"?null:document;function i_(e,a,t){var n=uo;if(n&&typeof a=="string"&&a){var r=tt(a);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),yb.has(r)||(yb.add(r),e={rel:e,crossOrigin:t,href:a},n.querySelector(r)===null&&(a=n.createElement("link"),sa(a,"link",e),ea(a),n.head.appendChild(a)))}}function aI(e){dn.D(e),i_("dns-prefetch",e,null)}function tI(e,a){dn.C(e,a),i_("preconnect",e,a)}function nI(e,a,t){dn.L(e,a,t);var n=uo;if(n&&e&&a){var r='link[rel="preload"][as="'+tt(a)+'"]';a==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+tt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+tt(t.imageSizes)+'"]')):r+='[href="'+tt(e)+'"]';var i=r;switch(a){case"style":i=to(e);break;case"script":i=co(e)}lt.has(i)||(e=ve({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),lt.set(i,e),n.querySelector(r)!==null||a==="style"&&n.querySelector(Ol(i))||a==="script"&&n.querySelector(Ul(i))||(a=n.createElement("link"),sa(a,"link",e),ea(a),n.head.appendChild(a)))}}function rI(e,a){dn.m(e,a);var t=uo;if(t&&e){var n=a&&typeof a.as=="string"?a.as:"script",r='link[rel="modulepreload"][as="'+tt(n)+'"][href="'+tt(e)+'"]',i=r;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=co(e)}if(!lt.has(i)&&(e=ve({rel:"modulepreload",href:e},a),lt.set(i,e),t.querySelector(r)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Ul(i)))return}n=t.createElement("link"),sa(n,"link",e),ea(n),t.head.appendChild(n)}}}function iI(e,a,t){dn.S(e,a,t);var n=uo;if(n&&e){var r=Ui(n).hoistableStyles,i=to(e);a=a||"default";var o=r.get(i);if(!o){var l={loading:0,preload:null};if(o=n.querySelector(Ol(i)))l.loading=5;else{e=ve({rel:"stylesheet",href:e,"data-precedence":a},t),(t=lt.get(i))&&Gg(e,t);var s=o=n.createElement("link");ea(s),sa(s,"link",e),s._p=new Promise(function(u,d){s.onload=u,s.onerror=d}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,zu(o,a,n)}o={type:"stylesheet",instance:o,count:1,state:l},r.set(i,o)}}}function oI(e,a){dn.X(e,a);var t=uo;if(t&&e){var n=Ui(t).hoistableScripts,r=co(e),i=n.get(r);i||(i=t.querySelector(Ul(r)),i||(e=ve({src:e,async:!0},a),(a=lt.get(r))&&qg(e,a),i=t.createElement("script"),ea(i),sa(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(r,i))}}function lI(e,a){dn.M(e,a);var t=uo;if(t&&e){var n=Ui(t).hoistableScripts,r=co(e),i=n.get(r);i||(i=t.querySelector(Ul(r)),i||(e=ve({src:e,async:!0,type:"module"},a),(a=lt.get(r))&&qg(e,a),i=t.createElement("script"),ea(i),sa(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(r,i))}}function bb(e,a,t,n){var r=(r=Bn.current)?ud(r):null;if(!r)throw Error(L(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(a=to(t.href),t=Ui(r).hoistableStyles,n=t.get(a),n||(n={type:"style",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=to(t.href);var i=Ui(r).hoistableStyles,o=i.get(e);if(o||(r=r.ownerDocument||r,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,o),(i=r.querySelector(Ol(e)))&&!i._p&&(o.instance=i,o.state.loading=5),lt.has(e)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},lt.set(e,t),i||sI(r,e,t,o.state))),a&&n===null)throw Error(L(528,""));return o}if(a&&n!==null)throw Error(L(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(a=co(t),t=Ui(r).hoistableScripts,n=t.get(a),n||(n={type:"script",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(L(444,e))}}function to(e){return'href="'+tt(e)+'"'}function Ol(e){return'link[rel="stylesheet"]['+e+"]"}function o_(e){return ve({},e,{"data-precedence":e.precedence,precedence:null})}function sI(e,a,t,n){e.querySelector('link[rel="preload"][as="style"]['+a+"]")?n.loading=1:(a=e.createElement("link"),n.preload=a,a.addEventListener("load",function(){return n.loading|=1}),a.addEventListener("error",function(){return n.loading|=2}),sa(a,"link",t),ea(a),e.head.appendChild(a))}function co(e){return'[src="'+tt(e)+'"]'}function Ul(e){return"script[async]"+e}function xb(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var n=e.querySelector('style[data-href~="'+tt(t.href)+'"]');if(n)return a.instance=n,ea(n),n;var r=ve({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),ea(n),sa(n,"style",r),zu(n,t.precedence,e),a.instance=n;case"stylesheet":r=to(t.href);var i=e.querySelector(Ol(r));if(i)return a.state.loading|=4,a.instance=i,ea(i),i;n=o_(t),(r=lt.get(r))&&Gg(n,r),i=(e.ownerDocument||e).createElement("link"),ea(i);var o=i;return o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),sa(i,"link",n),a.state.loading|=4,zu(i,t.precedence,e),a.instance=i;case"script":return i=co(t.src),(r=e.querySelector(Ul(i)))?(a.instance=r,ea(r),r):(n=t,(r=lt.get(i))&&(n=ve({},t),qg(n,r)),e=e.ownerDocument||e,r=e.createElement("script"),ea(r),sa(r,"link",n),e.head.appendChild(r),a.instance=r);case"void":return null;default:throw Error(L(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(n=a.instance,a.state.loading|=4,zu(n,t.precedence,e));return a.instance}function zu(e,a,t){for(var n=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=n.length?n[n.length-1]:null,i=r,o=0;o<n.length;o++){var l=n[o];if(l.dataset.precedence===a)i=l;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function Gg(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function qg(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Nu=null;function _b(e,a,t){if(Nu===null){var n=new Map,r=Nu=new Map;r.set(t,n)}else r=Nu,n=r.get(t),n||(n=new Map,r.set(t,n));if(n.has(e))return n;for(n.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[Dl]||i[ia]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(a)||"";o=e+o;var l=n.get(o);l?l.push(i):n.set(o,[i])}}return n}function wb(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function uI(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;return a.rel==="stylesheet"?(e=a.disabled,typeof a.precedence=="string"&&e==null):!0;case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function l_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function dI(e,a,t,n){if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var r=to(n.href),i=a.querySelector(Ol(r));if(i){a=i._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=dd.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=i,ea(i);return}i=a.ownerDocument||a,n=o_(n),(r=lt.get(r))&&Gg(n,r),i=i.createElement("link"),ea(i);var o=i;o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),sa(i,"link",n),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=dd.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var ap=0;function cI(e,a){return e.stylesheets&&e.count===0&&Bu(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var n=setTimeout(function(){if(e.stylesheets&&Bu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+a);0<e.imgBytes&&ap===0&&(ap=62500*$8());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Bu(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>ap?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(r)}}:null}function dd(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Bu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var cd=null;function Bu(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,cd=new Map,a.forEach(fI,e),cd=null,dd.call(e))}function fI(e,a){if(!(a.state.loading&4)){var t=cd.get(e);if(t)var n=t.get(null);else{t=new Map,cd.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var o=r[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),n=o)}n&&t.set(null,n)}r=a.instance,o=r.getAttribute("data-precedence"),i=t.get(o)||n,i===n&&t.set(null,r),t.set(o,r),this.count++,n=dd.bind(this),r.addEventListener("load",n),r.addEventListener("error",n),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),a.state.loading|=4}}var Cl={$$typeof:Yt,Provider:null,Consumer:null,_currentValue:Ir,_currentValue2:Ir,_threadCount:0};function mI(e,a,t,n,r,i,o,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Pm(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pm(0),this.hiddenUpdates=Pm(null),this.identifierPrefix=n,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function s_(e,a,t,n,r,i,o,l,s,u,d,c){return e=new mI(e,a,t,o,s,u,d,c,l),a=1,i===!0&&(a|=24),i=za(3,null,null,a),e.current=i,i.stateNode=e,a=pg(),a.refCount++,e.pooledCache=a,a.refCount++,i.memoizedState={element:n,isDehydrated:t,cache:a},vg(i),e}function u_(e){return e?(e=Ni,e):Ni}function d_(e,a,t,n,r,i){r=u_(r),n.context===null?n.context=r:n.pendingContext=r,n=On(a),n.payload={element:t},i=i===void 0?null:i,i!==null&&(n.callback=i),t=Un(e,n,a),t!==null&&(Pa(t,e,a),ol(t,e,a))}function Sb(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function Vg(e,a){Sb(e,a),(e=e.alternate)&&Sb(e,a)}function c_(e){if(e.tag===13||e.tag===31){var a=Gr(e,67108864);a!==null&&Pa(a,e,67108864),Vg(e,67108864)}}function Lb(e){if(e.tag===13||e.tag===31){var a=Ua();a=eg(a);var t=Gr(e,a);t!==null&&Pa(t,e,a),Vg(e,a)}}var fd=!0;function pI(e,a,t,n){var r=U.T;U.T=null;var i=ae.p;try{ae.p=2,Hg(e,a,t,n)}finally{ae.p=i,U.T=r}}function gI(e,a,t,n){var r=U.T;U.T=null;var i=ae.p;try{ae.p=8,Hg(e,a,t,n)}finally{ae.p=i,U.T=r}}function Hg(e,a,t,n){if(fd){var r=Qp(n);if(r===null)Jm(e,a,n,md,t),kb(e,n);else if(vI(r,e,a,t,n))n.stopPropagation();else if(kb(e,n),a&4&&-1<hI.indexOf(e)){for(;r!==null;){var i=io(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=kr(i.pendingLanes);if(o!==0){var l=i;for(l.pendingLanes|=2,l.entangledLanes|=2;o;){var s=1<<31-Oa(o);l.entanglements[1]|=s,o&=~s}At(i),(ee&6)===0&&(td=Ba()+500,Fl(0,!1))}}break;case 31:case 13:l=Gr(i,2),l!==null&&Pa(l,i,2),Cd(),Vg(i,2)}if(i=Qp(n),i===null&&Jm(e,a,n,md,t),i===r)break;r=i}r!==null&&n.stopPropagation()}else Jm(e,a,n,null,t)}}function Qp(e){return e=rg(e),$g(e)}var md=null;function $g(e){if(md=null,e=Ei(e),e!==null){var a=Ml(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=Tb(a),e!==null)return e;e=null}else if(t===31){if(e=Ab(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return md=e,null}function f_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(n5()){case Nb:return 2;case Bb:return 8;case qu:case r5:return 32;case Fb:return 268435456;default:return 32}default:return 32}}var Kp=!1,Vn=null,Hn=null,$n=null,Pl=new Map,Il=new Map,Tn=[],hI="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function kb(e,a){switch(e){case"focusin":case"focusout":Vn=null;break;case"dragenter":case"dragleave":Hn=null;break;case"mouseover":case"mouseout":$n=null;break;case"pointerover":case"pointerout":Pl.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":Il.delete(a.pointerId)}}function Qo(e,a,t,n,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:a,domEventName:t,eventSystemFlags:n,nativeEvent:i,targetContainers:[r]},a!==null&&(a=io(a),a!==null&&c_(a)),e):(e.eventSystemFlags|=n,a=e.targetContainers,r!==null&&a.indexOf(r)===-1&&a.push(r),e)}function vI(e,a,t,n,r){switch(a){case"focusin":return Vn=Qo(Vn,e,a,t,n,r),!0;case"dragenter":return Hn=Qo(Hn,e,a,t,n,r),!0;case"mouseover":return $n=Qo($n,e,a,t,n,r),!0;case"pointerover":var i=r.pointerId;return Pl.set(i,Qo(Pl.get(i)||null,e,a,t,n,r)),!0;case"gotpointercapture":return i=r.pointerId,Il.set(i,Qo(Il.get(i)||null,e,a,t,n,r)),!0}return!1}function m_(e){var a=Ei(e.target);if(a!==null){var t=Ml(a);if(t!==null){if(a=t.tag,a===13){if(a=Tb(t),a!==null){e.blockedOn=a,s2(e.priority,function(){Lb(t)});return}}else if(a===31){if(a=Ab(t),a!==null){e.blockedOn=a,s2(e.priority,function(){Lb(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fu(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=Qp(e.nativeEvent);if(t===null){t=e.nativeEvent;var n=new t.constructor(t.type,t);pp=n,t.target.dispatchEvent(n),pp=null}else return a=io(t),a!==null&&c_(a),e.blockedOn=t,!1;a.shift()}return!0}function Cb(e,a,t){Fu(e)&&t.delete(a)}function yI(){Kp=!1,Vn!==null&&Fu(Vn)&&(Vn=null),Hn!==null&&Fu(Hn)&&(Hn=null),$n!==null&&Fu($n)&&($n=null),Pl.forEach(Cb),Il.forEach(Cb)}function wu(e,a){e.blockedOn===a&&(e.blockedOn=null,Kp||(Kp=!0,Ke.unstable_scheduleCallback(Ke.unstable_NormalPriority,yI)))}var Su=null;function Pb(e){Su!==e&&(Su=e,Ke.unstable_scheduleCallback(Ke.unstable_NormalPriority,function(){Su===e&&(Su=null);for(var a=0;a<e.length;a+=3){var t=e[a],n=e[a+1],r=e[a+2];if(typeof n!="function"){if($g(n||t)===null)continue;break}var i=io(t);i!==null&&(e.splice(a,3),a-=3,Ep(i,{pending:!0,data:r,method:t.method,action:n},n,r))}}))}function no(e){function a(s){return wu(s,e)}Vn!==null&&wu(Vn,e),Hn!==null&&wu(Hn,e),$n!==null&&wu($n,e),Pl.forEach(a),Il.forEach(a);for(var t=0;t<Tn.length;t++){var n=Tn[t];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Tn.length&&(t=Tn[0],t.blockedOn===null);)m_(t),t.blockedOn===null&&Tn.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(n=0;n<t.length;n+=3){var r=t[n],i=t[n+1],o=r[Ia]||null;if(typeof i=="function")o||Pb(t);else if(o){var l=null;if(i&&i.hasAttribute("formAction")){if(r=i,o=i[Ia]||null)l=o.formAction;else if($g(r)!==null)continue}else l=o.action;typeof l=="function"?t[n+1]=l:(t.splice(n,3),n-=3),Pb(t)}}}function p_(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return r=o})},focusReset:"manual",scroll:"manual"})}function a(){r!==null&&(r(),r=null),n||setTimeout(t,20)}function t(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),r!==null&&(r(),r=null)}}}function Wg(e){this._internalRoot=e}Md.prototype.render=Wg.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(L(409));var t=a.current,n=Ua();d_(t,n,e,a,null,null)};Md.prototype.unmount=Wg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;d_(e.current,2,null,e,null,null),Cd(),a[ro]=null}};function Md(e){this._internalRoot=e}Md.prototype.unstable_scheduleHydration=function(e){if(e){var a=Vb();e={blockedOn:null,target:e,priority:a};for(var t=0;t<Tn.length&&a!==0&&a<Tn[t].priority;t++);Tn.splice(t,0,e),t===0&&m_(e)}};var Ib=Mb.version;if(Ib!=="19.2.0")throw Error(L(527,Ib,"19.2.0"));ae.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(L(188)):(e=Object.keys(e).join(","),Error(L(268,e)));return e=KP(a),e=e!==null?Db(e):null,e=e===null?null:e.stateNode,e};var bI={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:U,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ko=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ko.isDisabled&&Ko.supportsFiber))try{El=Ko.inject(bI),Fa=Ko}catch{}var Ko;Ed.createRoot=function(e,a){if(!Eb(e))throw Error(L(299));var t=!1,n="",r=ix,i=ox,o=lx;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(i=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError)),a=s_(e,1,!1,null,null,t,n,null,r,i,o,p_),e[ro]=a.current,Ug(e),new Wg(a)};Ed.hydrateRoot=function(e,a,t){if(!Eb(e))throw Error(L(299));var n=!1,r="",i=ix,o=ox,l=lx,s=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),a=s_(e,1,!0,a,t??null,n,r,s,i,o,l,p_),a.context=u_(null),t=a.current,n=Ua(),n=eg(n),r=On(n),r.callback=null,Un(t,r,n),t=n,a.current.lanes=t,Al(a,t),At(a),e[ro]=a.current,Ug(e),new Md(a)};Ed.version="19.2.0"});var y_=kt((nD,v_)=>{"use strict";function h_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h_)}catch(e){console.error(e)}}h_(),v_.exports=g_()});var x_=kt(Td=>{"use strict";var xI=Symbol.for("react.transitional.element"),_I=Symbol.for("react.fragment");function b_(e,a,t){var n=null;if(t!==void 0&&(n=""+t),a.key!==void 0&&(n=""+a.key),"key"in a){t={};for(var r in a)r!=="key"&&(t[r]=a[r])}else t=a;return a=t.ref,{$$typeof:xI,type:e,key:n,ref:a!==void 0?a:null,props:t}}Td.Fragment=_I;Td.jsx=b_;Td.jsxs=b_});var ua=kt((iD,__)=>{"use strict";__.exports=x_()});function V_(e){return new $r({code:"VGPU-FEATURE-UNSUPPORTED",message:`Adapter does not support requested feature(s): ${e.map(a=>`"${a}"`).join(", ")}.`,fix:"Remove the unsupported name(s) from init({ requiredFeatures: [...] }) or run on an adapter that supports them; gate optional code paths on device.features after init.",where:"init"})}function Wl(e,a){if(!e)return;let t=(a??[]).filter(n=>!e.has(n));if(t.length)throw V_(t)}var $r,Le,er=w(()=>{$r=class extends Error{code;severity;fix;where;cause;detail;constructor(a){super(a.message,{cause:a.cause}),this.name="VGPUError",this.code=a.code,this.severity=a.severity??"error",this.fix=a.fix,this.where=a.where,this.cause=a.cause,this.detail=a.detail}},Le=class extends $r{constructor(a){super({...a,severity:"error"}),this.name="ValidationError"}}});function fn(e){let a=globalThis.GPUBufferUsage;return e.reduce((t,n)=>t|kI(n,a),0)}function kI(e,a){let t=e.toUpperCase();return a?.[t]??LI[e]}function Zg(){return globalThis.GPUMapMode?.READ??1}function zd(e){let a=globalThis.GPUTextureUsage;return e.reduce((t,n)=>t|PI(n,a),0)}function PI(e,a){let t=e.toUpperCase();return a?.[t]??CI[e]}var LI,CI,Wr=w(()=>{LI={map_read:1,map_write:2,copy_src:4,copy_dst:8,index:16,vertex:32,uniform:64,storage:128,indirect:256,query_resolve:512};CI={copy_src:1,copy_dst:2,texture_binding:4,storage_binding:8,render_attachment:16}});function Nd(e){return"__vgpuMockBytes"in e}function Bd(e){return"__vgpuMockBytes"in e}var Fd=w(()=>{});function mn(e){return Object.freeze({kind:e,id:II++})}var II,vt,Od=w(()=>{II=1;vt=class{callbacks=new Set;destroyed=!1;onDestroy(a,t){return this.destroyed?(t(a),()=>{}):(this.callbacks.add(t),()=>{this.callbacks.delete(t)})}emit(a){if(this.destroyed)return!1;this.destroyed=!0;let t=[...this.callbacks];this.callbacks.clear();let n=[];for(let r of t)try{r(a)}catch(i){n.push(i)}if(n.length)throw n[0];return!0}}});function Ud(e,a,t){return new Le({code:"VGPU-EXTERNAL-BUFFER-VALIDATION",message:a,where:e,cause:t,fix:"Use a buffer with the required usage flags and an aligned in-range operation."})}var ta,Yg=w(()=>{er();Wr();Fd();Od();ta=class{device;gpu;options;ownership;destroySignal=new vt;identity=mn("buffer");destroyed=!1;constructor(a,t,n,r="owned"){this.device=a,this.gpu=t,this.options=n,this.ownership=r,Object.defineProperty(this,"assertUsable",{value:(i,o)=>this.#e(i,o)})}get resourceIdentity(){return this.identity}onDestroy(a){return this.destroySignal.onDestroy(this,a)}#e(a="Buffer",t){if(t&&t.gpu!==this.device.gpu)throw new Le({code:"VGPU-BUFFER-DEVICE-MISMATCH",message:"Buffer belongs to a different GPU device.",where:a});if(this.destroyed)throw new Le({code:"VGPU-BUFFER-DISPOSED",message:"Buffer is destroyed.",where:a,fix:"Wrap or create a live GPUBuffer before using it."});this.device.assertUsable(a)}write(a,t=0){this.#e("Buffer.write"),this.ownership==="external"&&this.validateExternalOperation("write",t,a.byteLength,"copy_dst");try{this.device.queue.writeBuffer(this.gpu,t,a)}catch(n){throw this.ownership!=="external"?n:Ud("Buffer.write","The external GPUBuffer rejected the write operation.",n)}}async read(a,t=0){this.#e("Buffer.read"),this.ownership==="external"&&this.validateExternalOperation("read",t,a,"copy_src");try{let n=await this.device.readback.read(this.gpu,a,t);return this.#e("Buffer.read"),n}catch(n){throw n instanceof Le||this.ownership!=="external"?n:Ud("Buffer.read","The external GPUBuffer rejected the read operation.",n)}}destroy(){this.destroyed||(this.destroyed=!0,this.destroySignal.emit(this),this.ownership==="owned"&&!Nd(this.gpu)&&this.gpu.destroy())}dispose(){this.destroy()}validateExternalOperation(a,t,n,r){if(!(Number.isSafeInteger(t)&&t>=0&&t%4===0&&Number.isSafeInteger(n)&&n>=0&&n%4===0&&t<=this.options.size&&n<=this.options.size-t))throw Ud(`Buffer.${a}`,"External buffer offsets and lengths must be non-negative, 4-byte aligned, and within the buffer size.");if((this.gpu.usage&fn([r]))===0)throw Ud(`Buffer.${a}`,`External buffer is missing ${r.toUpperCase()} usage.`)}}});function Jg(e){if(RI(e))throw zI();let a={version:1,mappings:[]},t={version:1,modules:[{path:"<runtime>",text:e}],diagnostics:[],sourceMap:a,cacheKey:MI(e)};return{kind:"wgsl",wgsl:e,source:{text:e,path:"<runtime>",imports:[]},ast:t,sourceMap:a,diagnostics:[],cacheKey:t.cacheKey,entryPoints:EI(e),stats:{lines:e.split(/\r?\n/).length,bytes:new TextEncoder().encode(e).byteLength,bindGroups:0}}}function MI(e){let a=2166136261;for(let t=0;t<e.length;t++)a=Math.imul(a^e.charCodeAt(t),16777619);return{default:`vgpu-wgsl-1:${(a>>>0).toString(16).padStart(8,"0")}`}}function EI(e){let a=[],t=TI(e);for(let n=t();n!==void 0;n=t()){let r=!1;for(;n==="@";)if(/^(vertex|fragment|compute)$/.test(t())&&(r=!0),n=t(),n==="("){if(!AI(t))return a;n=t()}if(n==="fn"){let i=t();n=t(),r&&n==="("&&i&&Gd.test(i)&&a.push(i)}DI(t,n)}return a}function TI(e){let a=0;return()=>{for(;a<e.length;){let t=a;if(/\p{Pat_WS}/u.test(e[t])){a++;continue}if(e.startsWith("//",t)){for(;a<e.length&&!/[\n-\r\u0085\u2028\u2029]/.test(e[a]);)a++;continue}if(e.startsWith("/*",t)){a+=2;let r=1;for(;a<e.length&&r>0;)e.startsWith("/*",a)?(r++,a+=2):e.startsWith("*/",a)?(r--,a+=2):a++;continue}Gd.lastIndex=t;let n=Gd.exec(e);return n?(a=Gd.lastIndex,n[0]):(a++,e[t])}}}function AI(e){let a=1;for(let t=e();t!==void 0;t=e())if(t==="(")a++;else if(t===")"&&--a===0)return!0;return!1}function DI(e,a){let t=0;for(let n=a;n!==void 0;n=e())if(n==="{")t++;else{if(n==="}"&&t>0&&--t===0)return;if(n===";"&&t===0)return}}function RI(e){let a=e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"").trimStart();return a.startsWith("import ")||a.startsWith("import{")}function zI(){let e=new Error("Runtime WGSL strings cannot contain import statements. Use a build-time loader or @vgpu/wgsl/runtime.");return e.name="VGPUWGSLRuntimeImportError",e.code="VGPU-WGSL-RUNTIME-IMPORT",e.severity="error",e.source="wgsl",e}var Gd,H_=w(()=>{Gd=/[_\p{XID_Start}]\p{XIDC}*/uy});var $_=w(()=>{H_()});function NI(e,a){let t=2**a;return[Math.max(1,Math.floor(e.width/t)),Math.max(1,Math.floor(e.height/t)),e.dimension==="3d"?Math.max(1,Math.floor(e.depthOrArrayLayers/t)):e.depthOrArrayLayers]}function qd(e,a,t){let n=l=>{throw new Le({code:"VGPU-CORE-TEXTURE-READ-INVALID",where:t,message:l,fix:'Select an allocated mip and an in-bounds region on a single-sample texture with usage "copy_src".'})};(!a||!Number.isSafeInteger(a.mipLevel)||a.mipLevel<0||a.mipLevel>=e.mipLevelCount)&&n("mipLevel must select an allocated mip using a nonnegative safe integer."),e.sampleCount!==1&&n("Texture readback requires sampleCount 1; resolve multisampled textures explicitly before reading."),e.usage&zd(["copy_src"])||n('Texture readback requires explicit "copy_src" usage.');let r=NI(e,a.mipLevel),i=a.region==="all"?[0,0,0]:a.region?.origin,o=a.region==="all"?r:a.region?.size;(!Array.isArray(i)||i.length!==3||!Array.isArray(o)||o.length!==3)&&n('region must be "all" or contain origin and size triples.');for(let l=0;l<3;l++){let s=i[l],u=o[l];(!Number.isSafeInteger(s)||s<0||!Number.isSafeInteger(u)||u<=0||s>r[l]||u>r[l]-s)&&n(`Read region axis ${l} is outside mip ${a.mipLevel} extent [${r}].`)}return{mipLevel:a.mipLevel,origin:[...i],size:[...o],extent:r}}function Vd(e,a,t){let n=Math.min(a??4294967295,4294967295);if(!Number.isSafeInteger(e)||e<=0||e>n)throw new Le({code:"VGPU-CORE-TEXTURE-READ-INVALID",where:t,message:`Readback allocation of ${e} bytes exceeds the supported limit (${n}).`,fix:"Read a smaller region or a higher mip level."})}var eh=w(()=>{er();Wr()});function j_(e){try{e.unmap()}catch{}}function X_(e){try{e.destroy()}catch{}}function BI(e,a){return Math.ceil(e/a)*a}function $d(e,a){let t=Q_[e];if(t)return t;throw new Le({code:"VGPU-CORE-UNSUPPORTED-FORMAT",message:`Texture.read does not support format ${e}. Supported formats: ${Object.keys(Q_).join(", ")}.`,where:a})}function K_(e,a,t="Texture.readFloats"){let n=$d(a,t),r=n.bytesPerPixel/n.components,i=Math.floor(e.byteLength/r),o=new Float32Array(i),l=new DataView(e.buffer,e.byteOffset,e.byteLength);for(let s=0;s<i;s++)n.componentType==="unorm8"?o[s]=l.getUint8(s)/255:n.componentType==="float16"?o[s]=FI(l.getUint16(s*2,!0)):o[s]=l.getFloat32(s*4,!0);return o}function FI(e){let a=e&32768?-1:1,t=e>>10&31,n=e&1023;return t===0?a*n*2**-24:t===31?n===0?a*Number.POSITIVE_INFINITY:Number.NaN:a*(n+1024)*2**(t-25)}function OI(e,a,t){let{size:[n,r,i],origin:[o,l,s],extent:u}=a,d=n*t.bytesPerPixel,c=new Uint8Array(d*r*i);for(let f=0;f<i;f++)for(let p=0;p<r;p++){let h=(((s+f)*u[1]+l+p)*u[0]+o)*t.bytesPerPixel;c.set(e.subarray(h,h+d),(f*r+p)*d)}return t.swizzle==="bgra-to-rgba"&&Z_(c),c}function Z_(e){for(let a=0;a<e.length;a+=4){let t=e[a];e[a]=e[a+2],e[a+2]=t}}var W_,Hd,Q_,ah=w(()=>{er();Wr();Fd();eh();W_=fn(["copy_dst","map_read"]),Hd=class{device;constructor(a){this.device=a}async read(a,t,n){if(Nd(a))return a.__vgpuMockBytes.slice(n,n+t).buffer;let r=this.device.createBuffer({size:t,usage:W_});try{let i=this.device.createCommandEncoder();i.copyBufferToBuffer(a,n,r,0,t),this.device.queue.submit([i.finish()]),await r.mapAsync(Zg());let o=r.getMappedRange().slice(0);return j_(r),o}finally{X_(r)}}async readTexture(a,t){let n=$d(a.format,"Readback.readTexture"),r=qd(a,t,"Readback.readTexture"),[i,o,l]=r.size,s=n.bytesPerPixel,u=BI(i*s,256),d=u*o*l;if(Vd(d,this.device.limits?.maxBufferSize,"Readback.readTexture"),Bd(a)){let p=a.__vgpuMockMips?.[r.mipLevel]??(r.mipLevel===0?a.__vgpuMockBytes:void 0);if(!p)throw new Error("Mock texture has no storage for the selected mip.");return OI(p,r,n)}let c=this.device.createBuffer({size:d,usage:W_}),f;try{let p=this.device.createCommandEncoder();p.copyTextureToBuffer({texture:a,mipLevel:r.mipLevel,origin:r.origin},{buffer:c,bytesPerRow:u,rowsPerImage:o},{width:i,height:o,depthOrArrayLayers:l}),this.device.queue.submit([p.finish()]),await c.mapAsync(Zg());let h=new Uint8Array(c.getMappedRange());f=new Uint8Array(i*o*l*s);for(let y=0;y<o*l;y++){let _=y*u,m=y*i*s;f.set(h.subarray(_,_+i*s),m)}j_(c)}finally{X_(c)}return n.swizzle==="bgra-to-rgba"&&Z_(f),f}destroy(){}};Q_={r8unorm:{bytesPerPixel:1,components:1,componentType:"unorm8"},rg8unorm:{bytesPerPixel:2,components:2,componentType:"unorm8"},rgba8unorm:{bytesPerPixel:4,components:4,componentType:"unorm8"},"rgba8unorm-srgb":{bytesPerPixel:4,components:4,componentType:"unorm8"},bgra8unorm:{bytesPerPixel:4,components:4,componentType:"unorm8",swizzle:"bgra-to-rgba"},"bgra8unorm-srgb":{bytesPerPixel:4,components:4,componentType:"unorm8",swizzle:"bgra-to-rgba"},r16float:{bytesPerPixel:2,components:1,componentType:"float16"},rg16float:{bytesPerPixel:4,components:2,componentType:"float16"},rgba16float:{bytesPerPixel:8,components:4,componentType:"float16"},r32float:{bytesPerPixel:4,components:1,componentType:"float32"},rg32float:{bytesPerPixel:8,components:2,componentType:"float32"},rgba32float:{bytesPerPixel:16,components:4,componentType:"float32"}}});function Y_(e){return{size:e,usage:fn(["copy_src","copy_dst"])}}var J_=w(()=>{Wr()});var Wd,ew=w(()=>{Wd=class{gpu;guard;constructor(a,t=()=>{}){this.gpu=a,this.guard=t}writeBuffer(a,t,n){this.guard("Queue.writeBuffer"),this.gpu.writeBuffer(a,t,n)}async flush(){this.guard("Queue.flush"),await this.gpu.onSubmittedWorkDone?.(),this.guard("Queue.flush")}}});var jd,aw=w(()=>{jd=class{gpu;resolved;constructor(a,t){this.gpu=a,this.resolved=t}dispose(){}get kind(){return this.resolved.kind}get source(){return this.resolved.source}get code(){return this.resolved.wgsl}get entryPoints(){return this.resolved.entryPoints}get stats(){return this.resolved.stats}}});function Xd(e){return Object.freeze({...e,size:Object.freeze([...e.size]),usage:Object.freeze([...e.usage]),...e.viewFormats===void 0?{}:{viewFormats:Object.freeze([...e.viewFormats])}})}function nh(e){return[e.size[0],e.kind==="1d"?1:e.size[1],e.kind==="2d-array"?e.layers:e.kind==="3d"?e.size[2]:1]}function tw(e,a){let t=(c,f,p)=>{throw new Le({code:c,message:f,fix:p,where:"Device.createTexture"})};(!e||!["1d","2d","3d","2d-array"].includes(e.kind))&&t("VGPU-TEXTURE-KIND-REQUIRED","Texture kind must be explicit.",'Pass kind: "1d", "2d", "3d", or "2d-array".'),"dimension"in e&&t("VGPU-TEXTURE-KIND-REQUIRED","Texture dimension has been replaced by kind.",'Use kind and, for "2d-array", a separate layers count.');let n=e.kind==="1d"?1:e.kind==="3d"?3:2;(!Array.isArray(e.size)||e.size.length!==n||!Array.from(e.size).every(th))&&t("VGPU-TEXTURE-SIZE-REQUIRED",`Texture ${e.kind} needs ${n} positive integer spatial dimensions.`,"Pass size with exactly the spatial dimensions of kind; put array layers in layers."),(e.kind==="2d-array"?!th(e.layers):e.layers!==void 0)&&t("VGPU-TEXTURE-LAYERS-INVALID","Only 2d-array textures take a positive integer layers count.",'Use kind: "2d-array", size: [width, height], layers: count.'),(!Array.isArray(e.usage)||e.usage.length===0||!Array.from(e.usage).every(c=>UI.has(c)))&&t("VGPU-TEXTURE-USAGE-REQUIRED","Texture usage must be a nonempty list of known capabilities.",'Pass explicit usage, such as ["texture_binding", "copy_dst"]. No capabilities are added automatically.'),(typeof e.format!="string"||!e.format)&&t("VGPU-TEXTURE-FORMAT-REQUIRED","Texture format is required.",'Pass an explicit GPUTextureFormat, such as "rgba16float".');let r=e.mipLevelCount??1,i=e.kind==="1d"?1:Math.floor(Math.log2(Math.max(...e.size)))+1;(!th(r)||r>i)&&t("VGPU-TEXTURE-MIPS-INVALID",`mipLevelCount must be between 1 and ${i}.`,"Omit mipLevelCount for the base level, or request a valid allocation count. Contents are not generated automatically.");let o=e.sampleCount??1;o!==1&&o!==4&&t("VGPU-TEXTURE-SAMPLES-INVALID","sampleCount must be 1 or 4.","Omit sampleCount for single-sample storage."),o===4&&(e.kind!=="2d"||r!==1||!e.usage.includes("render_attachment")||e.usage.includes("storage_binding"))&&t("VGPU-TEXTURE-SAMPLES-INVALID","MSAA requires a 2d render attachment with one mip and no storage_binding.","Use a single-sample texture for storage, arrays or volumes; resolve MSAA into a separate texture."),e.kind==="1d"&&(e.usage.includes("render_attachment")||/^(depth|stencil|bc|etc2|eac|astc)/.test(e.format))&&t("VGPU-TEXTURE-KIND-INVALID","1d textures cannot be render attachments or use depth/stencil/compressed formats.","Use a 2d texture or a plain color format with non-attachment usage.");let l=nh(e),s=e.kind==="1d"?"maxTextureDimension1D":e.kind==="3d"?"maxTextureDimension3D":"maxTextureDimension2D",u=a.limits?.[s];(u!==void 0&&e.size.some(c=>c>u)||e.kind==="2d-array"&&a.limits?.maxTextureArrayLayers!==void 0&&l[2]>a.limits.maxTextureArrayLayers)&&t("VGPU-TEXTURE-LIMIT","Texture dimensions or layers exceed enabled device limits.","Reduce the allocation or request sufficient limits when initializing the device.");let d=c=>a.features?.has(c)??!1;e.usage.includes("storage_binding")&&!GI.has(e.format)&&!(e.format==="bgra8unorm"&&d("bgra8unorm-storage"))&&!(qI.has(e.format)&&d("texture-formats-tier1"))&&t("VGPU-TEXTURE-STORAGE-FORMAT",`Format ${e.format} does not support storage_binding with the enabled features.`,"Choose a supported storage format, enable the required format feature, or explicitly omit storage_binding from usage."),e.viewFormats!==void 0&&(!Array.isArray(e.viewFormats)||!Array.from(e.viewFormats).every(c=>typeof c=="string"&&c.replace(/-srgb$/,"")===e.format.replace(/-srgb$/,"")))&&t("VGPU-TEXTURE-VIEW-FORMAT","viewFormats must list formats compatible with the texture format.","Only the same format or its compatible linear/sRGB counterpart is allowed; native device restrictions also apply.")}function th(e){return typeof e=="number"&&Number.isSafeInteger(e)&&e>0}var UI,GI,qI,rh=w(()=>{er();UI=new Set(["copy_src","copy_dst","texture_binding","storage_binding","render_attachment"]),GI=new Set(["rgba8unorm","rgba8snorm","rgba8uint","rgba8sint","rgba16float","rgba16uint","rgba16sint","rgba32float","rgba32uint","rgba32sint","r32float","r32uint","r32sint","rg32float","rg32uint","rg32sint"]),qI=new Set(["r8unorm","r8snorm","r8uint","r8sint","rg8unorm","rg8snorm","rg8uint","rg8sint","r16uint","r16sint","r16float","rg16uint","rg16sint","rg16float","rgb10a2uint","rgb10a2unorm","rg11b10ufloat","r16unorm","r16snorm","rg16unorm","rg16snorm","rgba16unorm","rgba16snorm"])});function nw(e){let[a,t,n]=nh(e),r={label:e.label,size:{width:a,height:t,depthOrArrayLayers:n},dimension:e.kind==="2d-array"?"2d":e.kind,format:e.format,usage:zd(e.usage)};return e.mipLevelCount!==void 0&&(r.mipLevelCount=e.mipLevelCount),e.sampleCount!==void 0&&(r.sampleCount=e.sampleCount),e.viewFormats!==void 0&&(r.viewFormats=[...e.viewFormats]),e.kind==="2d-array"&&(r.textureBindingViewDimension="2d-array"),r}var VI,Ea,ih=w(()=>{er();Wr();Fd();ah();eh();Od();rh();VI=Symbol.for("vgpu/Texture"),Ea=class{device;ownership;[VI]=!0;destroySignal=new vt;identity=mn("texture");currentGpu;currentOptions;defaultView=null;destroyed=!1;constructor(a,t,n,r="owned"){this.device=a,this.ownership=r,this.currentGpu=t,this.currentOptions=Xd(n)}get gpu(){return this.currentGpu}get options(){return this.currentOptions}get size(){return this.options.size}get format(){return this.options.format}get usage(){return this.options.usage}get mipLevelCount(){return this.options.mipLevelCount??1}get sampleCount(){return this.options.sampleCount??1}get kind(){return this.options.kind}get layers(){return this.options.kind==="2d-array"?this.options.layers:1}get dimension(){return this.options.kind==="2d-array"?"2d":this.options.kind}get viewFormats(){return this.options.viewFormats??[]}get label(){return this.options.label}get resourceIdentity(){return this.identity}onDestroy(a){return this.destroySignal.onDestroy(this,a)}get view(){return this.assertAlive(),this.defaultView??=this.createView(),this.defaultView}createView(a){return this.assertAlive("Texture.createView"),this.gpu.createView(this.kind==="2d-array"?{...a,dimension:a?.dimension??"2d-array"}:a)}async read(a){this.assertAlive("Texture.read");let t=await this.device.readback.readTexture(this.gpu,a);return this.assertAlive("Texture.read"),t}async readFloats(a){this.assertAlive("Texture.readFloats");let t=$d(this.options.format,"Texture.readFloats"),{size:n}=qd(this.gpu,a,"Texture.readFloats");return Vd(n[0]*n[1]*n[2]*t.components*4,this.device.gpu.limits?.maxBufferSize,"Texture.readFloats"),K_(await this.read(a),this.options.format)}destroy(){if(!this.destroyed){this.destroyed=!0,this.defaultView=null;try{this.destroySignal.emit(this)}finally{this.ownership!=="external"&&!Bd(this.gpu)&&this.gpu.destroy()}}}dispose(){this.destroy()}assertAlive(a="Texture"){if(this.destroyed)throw new Le({code:"VGPU-CORE-TEXTURE-DESTROYED",message:"Texture is destroyed",where:a});this.device.assertUsable?.(a)}}});function HI(e){return!Number.isFinite(e.size)||e.size<=0?rw("Buffer size must be greater than zero."):e.usage.length===0?rw("Buffer usage must not be empty."):null}function rw(e){return new Le({code:"VGPU-CORE-INVALID-USAGE",message:e,where:"Device.createBuffer"})}function $I(e){return{label:e.label,size:e.size,usage:fn(e.usage)}}function WI(e){return e?new Le({code:"VGPU-CORE-VALIDATION",message:e.message,where:"GPUDevice.popErrorScope",cause:e}):null}function jI(e){if(typeof e!="object"&&typeof e!="function"||e===null)return!1;let a=e;return Number.isSafeInteger(a.size)&&(a.size??-1)>=0&&Number.isSafeInteger(a.usage)&&(a.usage??-1)>=0&&typeof a.destroy=="function"}function QI(e){return XI.filter(a=>(e&fn([a]))!==0)}var jr,XI,iw=w(()=>{$_();Yg();Wr();J_();ew();aw();ih();rh();ah();er();jr=class{gpu;adapterInfo;queue;readback;isCompatibilityMode;scopes=[];ownership;state="alive";lossInfo;observeLoss=!0;lossObservers=new Set;constructor(a,t=null,n="owned",r={}){this.gpu=a,this.adapterInfo=t,Object.defineProperty(this,"assertUsable",{value:l=>this.#e(l)}),Object.defineProperty(this,"onObservedLoss",{value:l=>this.state==="lost"&&this.lossInfo?(l(this.lossInfo),()=>{}):!this.observeLoss||this.state!=="alive"?()=>{}:(this.lossObservers.add(l),()=>{this.lossObservers.delete(l)})}),this.ownership=typeof n=="string"?n:"owned";let i=typeof n=="string"?r:n;this.isCompatibilityMode=i.isCompatibilityMode??!1,this.queue=new Wd(a.queue,l=>this.#e(l)),this.readback=new Hd(a);let o=a.lost;o&&typeof o.then=="function"&&Promise.resolve(o).then(l=>{if(!this.observeLoss||this.state!=="alive")return;this.lossInfo=l,this.state="lost";let s=[...this.lossObservers];this.lossObservers.clear();for(let u of s)try{u(l)}catch{}},()=>{})}get limits(){return this.#e("Device.limits"),this.gpu.limits}get features(){return this.#e("Device.features"),this.gpu.features}createShader(a){this.#e("Device.createShader");let t=typeof a=="string"?Jg(a):a;return new jd(this.gpu.createShaderModule({code:t.wgsl}),t)}createTexture(a){this.#e("Device.createTexture"),tw(a,this.gpu);let t=Xd(a);return new Ea(this,this.gpu.createTexture(nw(t)),t)}createBuffer(a){this.#e("Device.createBuffer");let t=HI(a);t&&this.captureError(t);let n=t?Y_(Math.max(4,a.size||4)):$I(a);return new ta(this,this.gpu.createBuffer(n),a)}wrapBuffer(a){if(this.#e("Device.wrapBuffer"),!jI(a))throw new Le({code:"VGPU-EXTERNAL-BUFFER-INVALID",message:"Device.wrapBuffer requires a GPUBuffer with finite size and usage properties.",where:"Device.wrapBuffer",fix:"Pass a live GPUBuffer created for this GPUDevice."});let t={size:a.size,usage:QI(a.usage),...a.label?{label:a.label}:{}};return new ta(this,a,t,"external")}pushErrorScope(a){this.#e("Device.pushErrorScope"),this.scopes.push([]),this.gpu.pushErrorScope?.(a)}async popErrorScope(){this.#e("Device.popErrorScope");let a=this.scopes.pop(),t=await this.gpu.popErrorScope?.();return this.#e("Device.popErrorScope"),a?.[0]??WI(t)??null}#e(a){if(this.state==="alive")return;if(this.state==="disposed")throw new Le({code:"VGPU-DEVICE-DISPOSED",message:"The GPU device wrapper has been disposed.",where:a,fix:"Create a new Gpu instance before performing more work."});let t=this.lossInfo?.reason,n=this.lossInfo?.message;throw new Le({code:"VGPU-DEVICE-LOST",message:`The GPU device was lost${t?` (${t})`:""}${n?`: ${n}`:"."}`,where:a,cause:this.lossInfo,fix:"Create a new Gpu with init(), then recreate its resources and restart the loop."})}destroy(){if(this.state==="disposed")return;let a=this.state==="lost";this.state="disposed",this.observeLoss=!1,this.lossObservers.clear(),this.scopes.length=0,this.readback.destroy(),this.ownership==="owned"&&!a&&this.gpu.destroy()}dispose(){this.destroy()}captureError(a){let t=this.scopes.at(-1);if(t)t.push(a);else throw a}};XI=["map_read","map_write","copy_src","copy_dst","index","vertex","uniform","storage","indirect","query_resolve"]});function oh(e,a){return ow.set(e,ZI(a)),e}function Xr(e){return ow.get(e)}function Qd(e){return KI.get(e)}function ZI(e){return{entries:e.entries.map(a=>({...a}))}}var ow,KI,lw=w(()=>{ow=new WeakMap,KI=new WeakMap});var yt=w(()=>{Yg();iw();ih();Od();er();lw()});function sw(e,a){return new k({code:"VGPU-SURFACE-NOT-BINDABLE",message:`Binding '${a.name}' (@group(${a.group}) @binding(${a.binding})) in '${e}' cannot use a Surface as an input.`,where:`${e}.${a.name}`,fix:"Render to an offscreen target and bind that target or its texture. Use Surface only as a render destination.",detail:{binding:a.binding,bindingName:a.name}})}function jl(e,a,t="resource"){return new k({code:"VGPU-R1-BINDING-DESTROYED",message:`Binding '${a.name}' (@group(${a.group}) @binding(${a.binding})) in '${e}' refers to destroyed resource '${t}'.`,where:`${e}.${a.name}`,fix:`Create a live resource and call set({ ${a.name}: replacement }). Direct attachment references do not follow target.resize(); bind the Target itself to follow replacements. Re-record bundles that captured the old resource.`,detail:{binding:a.binding,bindingName:a.name,resourceName:t}})}function uw(e,a,t,n,r,i){let o=a==="vertex"?"Vertex":"Fragment",l=a==="vertex"?"VERTEX":"FRAGMENT",s=`maxStorageBuffersIn${o}Stage`;return new k({code:`VGPU-LIMIT-STORAGE-${l}`,message:`${o} entry '${t}' in '${e}' uses ${n} storage buffer(s), but device limit ${s} is ${r}.`,fix:a==="vertex"?`Request init({ requiredLimits: { ${s}: ${n} } }) if the adapter supports it, or move vertex data to geometry(gpu, ...) vertex streams.`:`Request init({ requiredLimits: { ${s}: ${n} } }) if the adapter supports it, or reduce fragment storage buffers.`,where:`${e}.pipelineLayout`,detail:{stage:a,entryPoint:t,count:n,limit:r,bindings:i.map(({name:u,group:d,binding:c})=>({name:u,group:d,binding:c}))}})}function dw(e,a,t,n,r){return new k({code:"VGPU-SET-TEXTURE-FILTERABILITY",message:`${n} (${t}) cannot satisfy filtering texture '${a.name}' @group(${a.group}) @binding(${a.binding}).`,fix:"Use a filterable format; request float32-filterable for rgba32float when supported; or use textureLoad without a sampler.",where:`${e}.set`,detail:{format:t,group:a.group,binding:a.binding,bindingName:a.name,resourceName:n,samplerName:r?.name,samplerGroup:r?.group,samplerBinding:r?.binding}})}function cw(e,a){let t=JI(e,a);return new k({code:"VGPU-R1-BINDING-NEVER-SET",message:`Unset \`${a.name}\` @group(${a.group}) @binding(${a.binding}) in '${e}'. Fix: ${t}; or ${e}.group(${a.group}, bindGroup).`,where:`${e}.draw`})}function lh(e,a){let t=a==="lib"?"lib-owned by its first JS set()":"user-owned by its first resource set()",n=a==="lib"?`Fix: pass a resource from the start: wave.set({ ${e}: new Uniform(gpu.device, { size: 4 }) }).`:`Fix: pass JS values from the first set(): wave.set({ ${e}: jsValue }).`;return new k({code:"VGPU-R1-OWNERSHIP-FLIP",message:`\`${e}\` is ${t}; ownership cannot change. ${n}`,where:"set"})}function fw(e,a){return new k({code:"VGPU-R4-GROUP-CLAIMED",message:`group ${a} of '${e}' is claimed; set() cannot update it.`,fix:`Call set() first, or build from ${e}.layout(${a}); pass dynamic offsets to p.draw().`,where:`${e}.set`})}function mw(e,a,t,n){return new k({code:"VGPU-R4-GROUP-INCOMPATIBLE",message:`claimed group ${a} in '${e}' is incompatible: ${t}.`,fix:`Build from ${e}.layout(${a}, { dynamicOffsets? }) then call ${e}.group(${a}, bindGroup).`,where:`${e}.group`,cause:n})}function Dt(e,a,t){return new k({code:"VGPU-R4-GROUP-VALIDATION",message:`WebGPU rejected claimed group ${a} in '${e}'.`,fix:`Build from ${e}.layout(${a}); pass offsets via p.draw(draw, { offsets: { ${a}: [...] } }).`,where:`${e}.draw`,cause:t,detail:{drawLabel:e,group:a}})}function sh(e,a){return new k({code:"VGPU-BLEND-INVALID",message:`Invalid blend '${String(a)}' in '${e}'.`,fix:'Use "alpha", "additive", "premultiplied", or { color, alpha? } components.',where:"draw"})}function uh(e,a){return new k({code:"VGPU-BLEND-CONSTANT-INVALID",message:`Invalid blendConstant in '${e}': ${a}`,fix:'Use [r, g, b, a] finite numbers with a blend whose color or alpha uses "constant"/"one-minus-constant"; omit it to keep the pass default (0, 0, 0, 0).',where:"draw"})}function dh(e){return new k({code:"VGPU-BUNDLE-DISPOSED",message:`Bundle '${e}' has been disposed.`,where:"bundle",fix:"Record a new bundle before replaying; this bundle was disposed."})}function ch(e,a){return new k({code:"VGPU-DRAW-DISPOSED",message:`Draw '${e}' has been disposed.`,where:`${e}.${a}`,fix:"Create a new draw(gpu, ...) or effect(gpu, ...); disposed render units cannot be reused.",detail:{label:e}})}function pw(e,a){return new k({code:"VGPU-BUNDLE-BLEND-CONSTANT",message:`bundle '${e}' cannot record draw '${a}': blendConstant is render-pass state and render bundle encoders cannot set it.`,fix:"Encode the draw with p.draw(...) in a frame pass, or drop blendConstant from the draw.",where:"bundle"})}function fh(e,a){return new k({code:"VGPU-WRITEMASK-INVALID",message:`Invalid writeMask ${a} in '${e}'.`,fix:"Use an array of r/g/b/a; omit it for all channels.",where:"draw"})}function Kd(e,a,t="draw"){return new k({code:"VGPU-COLORS-INVALID",message:`Invalid colors in '${e}': ${a}`,fix:"Use one { blend?, writeMask? } or null entry per color attachment of the target, aligned by index; omit colors to apply the top-level blend/writeMask to every attachment.",where:t})}function gw(e,a){return new k({code:"VGPU-CULL-INVALID",message:`Invalid cull '${String(a)}' in '${e}'.`,fix:'Use "none", "front", or "back"; omit it for no culling.',where:"draw"})}function hw(e,a){return new k({code:"VGPU-FRONTFACE-INVALID",message:`Invalid frontFace '${String(a)}' in '${e}'.`,fix:'Use "ccw" or "cw"; omit it for counter-clockwise.',where:"draw"})}function mh(e,a){return new k({code:"VGPU-UNCLIPPED-DEPTH-INVALID",message:`Invalid unclippedDepth in '${e}': ${a}`,fix:'Use a boolean. unclippedDepth: true needs the "depth-clip-control" device feature \u2014 request it with init({ requiredFeatures: ["depth-clip-control"] }) on an adapter that supports it. Omit the option to keep depth clipping.',where:"draw"})}function Rt(e,a){return new k({code:"VGPU-DEPTH-INVALID",message:`Invalid depth in '${e}': ${a}`,fix:'Use false or { write?, compare?, bias?, biasSlopeScale?, biasClamp? }; omit it for { write: true, compare: "less-equal" }.',where:"draw"})}function Qr(e,a,t="draw"){return new k({code:"VGPU-STENCIL-INVALID",message:`Invalid stencil in '${e}': ${a}`,fix:`Use { front?, back?, readMask?, writeMask?, ref? } with GPUCompareFunction/GPUStencilOperation faces and u32 masks, against a target whose depth format has a stencil aspect (depth: "depth24plus-stencil8"); omit it for WebGPU's pass-through defaults.`,where:t})}function vw(e,a){return new k({code:"VGPU-BUNDLE-STENCIL-REF",message:`bundle '${e}' cannot record draw '${a}': stencil.ref is render-pass state and render bundle encoders cannot set it.`,fix:"Encode the draw with p.draw(...) in a frame pass, or drop ref from the draw's stencil.",where:"bundle"})}function Xl(e,a,t="draw"){return new k({code:"VGPU-MULTISAMPLE-INVALID",message:`Invalid multisample in '${e}': ${a}`,fix:"Use { alphaToCoverage?, mask? }: alphaToCoverage needs a target created with msaa: true, and mask must be an integer in [0, 0xFFFFFFFF] (bits above the target's sampleCount are ignored). Omit multisample for full-coverage defaults.",where:t})}function Ql(e,a,t="draw"){return new k({code:"VGPU-CONSTANTS-INVALID",message:`Invalid constants in '${e}': ${a}`,fix:"Key WGSL `override` constants by name, or by the decimal string of N when the declaration has @id(N); values are finite numbers or booleans, converted to the override's WGSL type (bool/i32/u32/f32/f16). Every override without a default value must be provided. Omit constants to keep the WGSL defaults.",where:t})}function ar(e,a,t="draw"){return new k({code:"VGPU-ENTRY-INVALID",message:`Invalid entry in '${e}': ${a}`,fix:"Use a matching stage name: draw { vertex?, fragment? }, effect { fragment? }, compute string. Defaults prefer vs_main/fs_main/cs_main, otherwise first-in-stage.",where:t})}function tr(e,a,t){return new k({code:"VGPU-INDIRECT-INVALID",message:`Invalid indirect in '${e}': ${a}`,fix:"Pass a storage buffer created with storage(gpu, bytes, { indirect: true }) \u2014 bare, or as { buffer, offset? } with a 4-aligned byte offset \u2014 sized so the GPU-read arguments fit: 16 bytes for drawIndirect, 20 for drawIndexedIndirect, 12 for dispatchWorkgroupsIndirect. Omit indirect to use CPU-side counts.",where:t})}function yw(){return new k({code:"VGPU-PASS-PRESERVE-MSAA",message:"clear:false cannot preserve MSAA; use a non-MSAA target.",fix:"Use non-MSAA for accumulation.",where:"Frame.pass"})}function ph(e,a="expected a number in [0, 1].",t='Use 1 (default), or 0 with depth: { compare: "greater" } for reversed-Z.'){return new k({code:"VGPU-PASS-CLEARDEPTH-INVALID",message:`clearDepth received ${String(e)}; ${a}`,fix:t,where:"Frame.pass"})}function zt(e){return new k({code:"VGPU-PASS-VIEWPORT-INVALID",message:`Invalid viewport: ${e}`,fix:"Use { x?, y?, width, height, minDepth?, maxDepth? } finite numbers within device limits; omit it for the full target.",where:"Frame.pass"})}function Zd(e){return new k({code:"VGPU-PASS-SCISSOR-INVALID",message:`Invalid scissor: ${e}`,fix:"Use [x, y, width, height] non-negative integers with x + width and y + height within the target's current pixel size; omit it for the full target.",where:"Frame.pass"})}function bw(){return new k({code:"VGPU-PASS-PRESERVE-CLEARDEPTH",message:"clear:false preserves depth; clearDepth cannot apply.",fix:"Remove clearDepth, or let the pass clear.",where:"Frame.pass"})}function gh(e){return new k({code:"VGPU-PASS-CLEARSTENCIL-INVALID",message:`clearStencil ${e}`,fix:`Use an integer in [0, 0xFFFFFFFF] on a target whose depth format has a stencil aspect, e.g. depth: "depth24plus-stencil8"; the value is masked to the stencil aspect's bit width.`,where:"Frame.pass"})}function xw(){return new k({code:"VGPU-PASS-PRESERVE-CLEARSTENCIL",message:"clear:false preserves stencil; clearStencil cannot apply.",fix:"Remove clearStencil, or let the pass clear.",where:"Frame.pass"})}function nr(e,a,t="Frame.pass"){return new k({code:"VGPU-PASS-DEPTH-READONLY",message:`depthReadOnly ${e}`,fix:a,where:t})}function _w(){return new k({code:"VGPU-PASS-DEPTH-READONLY-MSAA",message:`depthReadOnly cannot read an MSAA target's depth: multisampled depth is stored with storeOp "discard", so a read-only pass tests against discarded contents.`,fix:"Use a non-MSAA target for read-only depth, or drop depthReadOnly and let the pass own its depth.",where:"Frame.pass"})}function rr(e,a,t="timer"){return new k({code:"VGPU-TIMER-INVALID",message:`Invalid timer use: ${e}`,fix:a,where:t})}function ww(e,a){return new k({code:"VGPU-TIMER-CAPACITY",message:`frame exceeds ${e} timed spans; a timer holds one timestamp query set and WebGPU createQuerySet requires count <= ${a} (2 queries per span).`,fix:"Time fewer passes per frame, or spread timing across frames.",where:"Frame.pass"})}function Sw(e,a,t="visibility"){return new k({code:"VGPU-VIS-INVALID",message:`Invalid visibility use: ${e}`,fix:a,where:t})}function Lw(){return new k({code:"VGPU-QUERY-NO-VISIBILITY",message:"occlusion() needs the pass to be opened with a visibility instance; the render pass has no occlusionQuerySet to write into.",fix:"Open the pass with f.pass({ target, visibility: vis }, ...) using the visibility(gpu) instance that created the query handle.",where:"FramePass.occlusion"})}function kw(){return new k({code:"VGPU-QUERY-NESTED",message:"occlusion() cannot nest inside an active occlusion() body; WebGPU allows one active occlusion query per pass at a time.",fix:"Encode each occlusion scope sequentially: p.occlusion(a, ...); p.occlusion(b, ...).",where:"FramePass.occlusion"})}function Kl(e="Frame.pass"){return new k({code:"VGPU-TARGET-REQUIRED",message:"Target required. Fix: pass surface(gpu, canvas) or target(gpu, { size }) as { target }.",where:e})}function Nt(e,a,t,n){return new k({code:e,message:`${e}: ${t}`,fix:n,where:a})}function da(e,a){return Nt("VGPU-MESH-LAYOUT-INVALID",e,a,"Fix attributes/formats/offsets; use non-numeric names and 4-aligned stride <= 2048.")}function hh(e,a){return Nt("VGPU-MESH-LIMIT-EXCEEDED",e,a,"Use <= 8 buffers and <= 16 attributes (or the device limits).")}function vh(e,a){return Nt("VGPU-MESH-LOCATION-CONFLICT",e,`Duplicate geometry @location(${a}).`,"Use unique locations, or omit them for name matching.")}function yh(e,a){return Nt("VGPU-MESH-DATA-MISALIGNED",e,a,"Fix: repack data, set matching stride, or give raw buffers an explicit count.")}function ir(e,a){return Nt("VGPU-MESH-RANGE-INVALID",e,a,"Use index ranges for indexed geometries, vertex ranges otherwise, within geometry counts.")}function Kr(e,a){return Nt("VGPU-MESH-WRITE-RANGE",e,a,"Write within the buffer byteLength, or create a larger geometry.")}function Cw(e,a,t=[]){return Nt("VGPU-MESH-ATTRIBUTE-UNMATCHED",e,`Geometry attribute '${a}' has no shader input.`,`Use shader name${t.length?` (${t.join(",")})`:""} or { location:n }.`)}function Pw(e,a,t){return Nt("VGPU-MESH-ATTRIBUTE-UNMATCHED",e,`Geometry attribute '${a}' matches locations ${t.join(",")}.`,"Rename inputs or set { location:n }.")}function Iw(e,a,t=[]){return Nt("VGPU-MESH-INPUT-MISSING",e,`Geometry lacks shader input '${a}'.`,`Add/remove it. Geometry attributes: ${t.join(",")||"none"}.`)}function Mw(e,a,t,n){return Nt("VGPU-MESH-FORMAT-MISMATCH",e,`Attribute '${a}' ${t} != shader ${n}.`,"Match the float/sint/uint shader base type; widths may differ.")}function Ew(e){return new k({code:"VGPU-PIPELINE-LAYOUT-GAP",message:`Pipeline bind group ${e} is missing.`,fix:"Use consecutive @group() indices starting at 0.",where:"pipeline layout"})}function Zr(e,a,t){return new k({code:"VGPU-COMPILE-FAILED",message:"WebGPU pipeline compilation failed.",fix:"Check WGSL, pipeline bindings, device limits, and render target/vertex layouts when applicable.",where:e,cause:a,detail:t?{signature:t}:void 0})}function bh(e){return new k({code:"VGPU-COMPILE-DISPOSED",message:"GPU disposed during pipeline compilation.",where:e})}function Zl(e,a){return new k({code:"VGPU-COMPILE-SIGNATURE-INVALID",message:`Invalid TargetSignature: ${a}`,fix:"Pass { colors, depth?, sampleCount?:1|4 } or a Target.",where:e})}function Tw(e){return new k({code:"VGPU-TARGET-DEPTH-STENCIL-ONLY",message:`depth received '${e}'; stencil-only depth targets are not supported yet.`,fix:'Use a format with a depth aspect such as "depth24plus" or "depth24plus-stencil8".',where:"target"})}function xh(){return new k({code:"VGPU-TARGET-SIZE-REQUIRED",message:"Target size required. Fix: target(gpu, { size: [w,h] }); update surface-derived targets in onResize.",where:"target"})}function Yd(e){return new k({code:"VGPU-SURFACE-NOT-IN-FRAME",message:"Surface targets are only available inside frame(gpu).",fix:"Encode surface draws inside frame(gpu, ...); compile(surface) and bundle(gpu, { target: surface }, ...) can prepare outside a frame.",where:e})}function Aw(e){return new k({code:"VGPU-SURFACE-DEPTH-INVALID",message:"Surface depth must be false, true, or a depth-aspect texture format.",fix:'Use depth: true, a depth-aspect format such as "depth24plus", or omit depth.',where:"surface",detail:{actual:typeof e=="string"||typeof e=="number"?e:void 0,type:typeof e}})}function Dw(e){return new k({code:"VGPU-SURFACE-MSAA-INVALID",message:"Surface msaa must be false, true, or 4.",fix:"Use msaa: false for one sample, msaa: true or msaa: 4 for four samples, or omit msaa.",where:"surface",detail:{actual:typeof e=="string"||typeof e=="number"?e:void 0,type:typeof e}})}function Rw(){return new k({code:"VGPU-SURFACE-CONTEXT",message:"Canvas WebGPU context failed. Fix: check navigator.gpu and remove any existing 2d/webgl context.",where:"surface"})}function zw(e){return new k({code:"VGPU-SURFACE-DUPLICATE",message:`Canvas already has surface${e?` '${e}'`:""}. Fix: reuse or dispose it.`,where:"surface"})}function Nw(e){return new k({code:"VGPU-SURFACE-DISPOSED",message:`Surface '${e??"surface"}' is disposed. Fix: call surface(gpu, canvas).`,where:"surface"})}function Bw(){return new k({code:"VGPU-SURFACE-AUTORESIZE-UNSUPPORTED",message:"autoResize needs clientWidth. Fix: call surface.resize([w,h]) for OffscreenCanvas; onResize still fires.",where:"surface"})}function Fw(e){return new k({code:"VGPU-SURFACE-RESIZE-REENTRANT",message:`Cannot resize this surface${e?` '${e}'`:""} in onResize. Fix: resize derived targets only.`,where:"surface.resize"})}function Ow(e){return new k({code:"VGPU-CLEAR-COLOR-INVALID",message:`Invalid ${e}: expected four finite numbers.`,fix:"Assign [r, g, b, a] or a GPUColor object ({ r, g, b, a }).",where:e})}function Uw(e){return new k({code:"VGPU-CLOCK-DELTA-INVALID",message:`clock.advance() received ${String(e)}; expected a finite, non-negative number of seconds.`,fix:"Pass the elapsed seconds, e.g. clock(gpu).advance(1 / 60); use frame(gpu) alone to advance with wall-clock time.",where:"clock.advance"})}function Gw(e){return new k({code:"VGPU-ASYNC-FRAME-CALLBACK",message:`${e} callbacks must be synchronous.`,where:e,fix:"Await preparation before frame()/frameLoop(); keep the frame callback synchronous."})}function Jd(){return new k({code:"VGPU-FRAME-REENTRANT",message:"Nested frame(gpu) is invalid. Fix: queue work for the next frame.",where:"frame"})}function qw(e,a){return new k({code:"VGPU-QUERY-READBACK",message:`${e} dropped a query readback: ${YI(a)}`,fix:"Usually a lost or destroyed device: recreate the gpu (and the timer/visibility instance) before reading queries again. Results resume on the next successful readback; the frame itself is unaffected.",where:"QueryRing.onSubmitted",cause:a})}function ec(e){return new k({code:"VGPU-FRAME-CANCELED",message:"the frame was canceled; its command encoder was dropped and nothing more can be encoded or submitted on it.",fix:"Open a new frame(gpu) for further work; cancel() is the last operation on a frame.",where:e})}function mo(e){return new k({code:"VGPU-FRAME-PASS-ACTIVE",message:"the frame cannot be canceled while a pass callback is active.",fix:"Return from the frame.pass(...) callback first, then call frame.cancel(); this keeps pass descriptor resources alive until the pass is closed.",where:e})}function ac(e){return new k({code:"VGPU-FRAME-SUBMITTED",message:"the frame was already submitted; submitted GPU work cannot be canceled.",fix:"Call cancel() only on a frame you decided not to submit; the frame you did submit needs no cleanup.",where:e})}function xa(e,a,t){return new k({code:"VGPU-R1-BINDING-INCOMPATIBLE-RESOURCE",message:`binding \`${e.name}\` @group(${e.group}) @binding(${e.binding}) needs ${a}.`,fix:t,where:"set"})}function ke(e,a,t){return new k({code:"VGPU-RING1-UNSUPPORTED",message:a,fix:t,where:e})}function Vw(e,a){return new k({code:"VGPU-SET-VALUE-INVALID",message:`Invalid WGSL value at '${e.path}': ${a}.`,fix:"Pass the exact reflected structure, vector, matrix, and array shapes; use integral in-range values for i32/u32.",where:"set",detail:e})}function _h(){return new k({code:"VGPU-SHADER-SOURCE-UNPREPARED",message:"The renderer requires a prepared ShaderSource v2, but received raw WGSL or a v1 artifact.",fix:"Use a compatible @vgpu/wgsl loader, rebuild shader assets, or call prepareShader() from @vgpu/wgsl/prepare.",where:"shader source"})}function Hw(e,a){return new k({code:"VGPU-SHADER-SOURCE-VERSION",message:`ShaderSource version ${e} is unsupported; this runtime supports version 2${a?` (producer: ${a})`:""}.`,fix:"Align the shader producer and vgpu runtime versions, then regenerate the artifact.",where:"shader source",detail:{actual:e,expected:2,reason:a?`producer: ${a}`:void 0}})}function Bt(e,a){return new k({code:"VGPU-SHADER-SOURCE-INVALID",message:`Invalid ShaderSource field '${e}': ${a}.`,fix:"Regenerate the shader artifact with a compatible @vgpu/wgsl producer.",where:"shader source",detail:{path:e,reason:a}})}function YI(e){return e instanceof Error?`${e.name}: ${e.message}`:String(e)}function JI(e,a){switch(a.kind){case"sampler":return`${e}.set({${a.name}:sampler(gpu)})`;case"texture":return`${e}.set({${a.name}:scene.color})`;case"buffer":return a.addressSpace==="uniform"?`${e}.set({${a.name}:{ /* values */ }})`:`${e}.set({${a.name}:buffer})`;default:return`${e}.set({${a.name}:resource})`}}var k,te=w(()=>{yt();k=class extends $r{}});function ce(e,a){e.assertUsable(a)}function $w(e){try{return ce(e,"Device"),!0}catch{return!1}}function Yl(e,a,t){e.assertUsable(a,t)}var pn=w(()=>{});function or(e){try{return e.gpu.queue.onSubmittedWorkDone?.()??Promise.resolve()}catch(a){return Promise.reject(a)}}var wh=w(()=>{});function Ft(e){return{name:e}}function Xw(e){let a=jw.get(e);if(!a)throw new k({code:"VGPU-GPU-FOREIGN",message:"This object was not created by init(); it has no vgpu kernel.",fix:"Pass the gpu returned by init() from vgpu, vgpu/node or vgpu/mock.",where:"gpu"});return a}function eM(e){let a=new Sh(e),t={device:e,gpu:e.gpu,lost:a.lost,get disposed(){return a.disposed},onError:n=>a.addErrorListener(n),settled:()=>a.settled(),dispose:()=>{a.dispose()}};return jw.set(t,a),t}function aM(e,a){return e.onObservedLoss(a)}async function Lh(e,a={},t){return eM(await tM(e,a,t))}async function tM(e,a,t){if(a.adapter||t)return(a.adapter??t()).requestDevice(a);if(e==="browser")return nM(a);throw ke("init",`init(${e}) requires adapterFactory.`)}async function nM(e){let t=await globalThis.navigator.gpu?.requestAdapter({powerPreference:e.powerPreference});if(!t)throw ke("init","navigator.gpu.requestAdapter() returned null.");Wl(t.features,e.requiredFeatures);let n=await t.requestDevice({requiredFeatures:e.requiredFeatures,requiredLimits:e.requiredLimits});return new jr(n,t.info??null)}var Ww,jw,Sh,lr=w(()=>{yt();te();pn();wh();Ww=["scheduler","resource","service"];jw=new WeakMap;Sh=class{device;#e=new Map;#a=new Map(Ww.map(a=>[a,new Set]));#t=new Set;#n=new Set;#i=new Set;#o=new Set;#s;#u;lost;#r=!1;#l;constructor(a){this.device=a;let t;this.lost=new Promise(n=>{t=n}),this.#u=t,this.#s=aM(a,n=>{if(this.#r||this.#l)return;this.#l=n;let r=[...this.#o];this.#o.clear();for(let i of r)try{i()}catch{}this.#u(n)})}get disposed(){return this.#r}service(a,t){let n=this.#e.get(a);if(n!==void 0)return n;let r=t(this);return this.#e.set(a,r),r}peekService(a){return this.#e.get(a)}own(a,t){let n=this.#a.get(a);return n.add(t),()=>{n.delete(t)}}stopOnLoss(a){return this.#l||this.#r?(a(),()=>{}):(this.#o.add(a),()=>{this.#o.delete(a)})}addErrorListener(a){return this.#t.add(a),()=>{this.#t.delete(a)}}reportError(a){if(this.#r)return Promise.resolve();let t=Promise.resolve().then(()=>{let n=[...this.#t];if(!n.length){console.error(a);return}for(let r of n)try{r(a)}catch(i){console.error(i)}});return this.trackDelivery(t)}trackDelivery(a){let t=Promise.resolve(a).then(()=>{},n=>{console.error(n)});return this.#n.add(t),t.finally(()=>this.#n.delete(t)),t}registerSettledSource(a){return this.#i.add(a),()=>{this.#i.delete(a)}}async settled(){let a=!this.#r&&$w(this.device)?or(this.device):void 0,t=[...this.#i],n=[...this.#n,...t.flatMap(r=>{try{return r()}catch(i){return[Promise.reject(i)]}})];a&&n.push(a),await Promise.allSettled(n)}dispose(){if(!this.#r){this.#r=!0,this.#s();for(let a of Ww){let t=this.#a.get(a);for(let n of[...t])n();t.clear()}this.#e.clear(),this.#i.clear(),this.#o.clear(),this.#t.clear(),this.device.dispose()}}}});var Qw=w(()=>{lr()});function tc(e){return typeof(typeof e=="object"&&e!==null?e[kh]:void 0)=="function"?e:void 0}function Kw(e){return typeof e=="object"&&e!==null&&e[Ch]===!0}function nc(e){let a=typeof e=="object"&&e!==null?e[Ph]:void 0;return typeof a=="function"?a.call(e):void 0}function Ih(e){return typeof(typeof e=="object"&&e!==null?e[Ot]:void 0)=="function"?e:void 0}var kh,Ch,Ph,gn,Ot,Yr=w(()=>{kh=Symbol("vgpu.bindingResource");Ch=Symbol("vgpu.surfaceTarget");Ph=Symbol("vgpu.targetSignature");gn=Symbol("vgpu.geometry.layoutResolver"),Ot=Symbol("vgpu.geometry.liveness")});function Be(e,a){let t=Xw(e);if(t.disposed)throw Mh(a);return ce(t.device,a),t}function Mh(e){return new k({code:"VGPU-GPU-DISPOSED",message:`${e}() ran after gpu.dispose(); the device and everything it owned are gone.`,fix:"Create resources before disposing the gpu, or init() a new one.",where:e})}function Zw(e,a){let t=()=>{},n=a({trackSettled:r=>{e.trackDelivery(r)},errorSink:r=>e.reportError(r),onDispose:()=>{t()}});return t=e.own("resource",()=>n.dispose()),n}function Yw(e,a,t,n){let r=e.own("resource",()=>t(a));return n?.(r),a}var bt=w(()=>{te();lr();pn()});function Jl(e,a){let t=Be(e,"geometry"),n=iM(a)?a.build(t.device):a;return oM(t,new Th(t.device,n))}function iM(e){return"build"in e&&typeof e.build=="function"}function oM(e,a){return lM.set(a,e),Yw(e,a,t=>t.destroy(),t=>{a.onDestroy(t)})}function Jw(e){if(e==="unorm10-10-10-2"||e==="unorm8x4-bgra")return 4;let a=/^(float|uint|sint|unorm|snorm)(8|16|32)(?:x([234]))?$/.exec(e);if(!a)return 0;let[,t,n,r]=a;return(n==="32"?/norm/.test(t):!r||r==="3"||n==="8"&&t==="float")?0:Number(n)/8*Number(r??1)}function uM(e,a,t){if(a.data!==void 0&&a.buffer!==void 0)throw da(t,"Choose data or buffer, not both.");let n=a.stepMode??"vertex";if(n!=="vertex"&&n!=="instance")throw da(t,`Invalid stepMode: ${String(n)}.`);let r=[],i=[],o=0;for(let[c,f]of Object.entries(a.attributes)){if(/^\d+$/.test(c))throw da(t,`Attribute '${c}' is numeric; use a non-numeric name.`);let p=typeof f=="string"?{format:f}:f,h=Jw(p.format);if(!h)throw da(t,`Unknown GPUVertexFormat '${p.format}'.`);let y=p.offset??o,_=Math.min(4,h);if(!Number.isInteger(y)||y<0||y%_!==0)throw da(t,`Attribute '${c}' offset ${String(y)} needs ${_}-byte alignment.`);if(p.location!==void 0&&(!Number.isInteger(p.location)||p.location<0||p.location>=e.gpu.limits.maxVertexAttributes))throw da(t,`Location ${String(p.location)} for '${c}' is outside limit ${e.gpu.limits.maxVertexAttributes}.`);r.push({shaderLocation:p.location??r.length,offset:y,format:p.format}),i.push({name:c,format:p.format,location:p.location}),o+=h}let l=a.stride??pM(o);if(!Number.isInteger(l)||l<=0||l>2048||l%4!==0)throw da(t,`Stride ${String(l)} must be 4-aligned in [4,2048].`);for(let[c,f]of r.entries()){let p=Jw(f.format);if(f.offset+p>l)throw da(t,`Attribute '${i[c]?.name}' (${f.offset}+${p}) exceeds stride ${l}.`)}let s=a.data?t3(a.data):void 0;if(s!==void 0&&s%l!==0)throw yh(t,`Data byteLength ${s} is not divisible by stride ${l}.`);let u=a.data!==void 0?e.createBuffer({label:a.label,size:Math.max(4,s??0),usage:["vertex","copy_dst"]}):void 0;try{u&&a.data&&u.write(a.data)}catch(c){throw u?.destroy(),c}return{layout:Object.freeze({arrayStride:l,...a.stepMode?{stepMode:n}:{},attributes:Object.freeze(r)}),attributes:Object.freeze(i),stride:l,stepMode:n,byteLength:s,gpu:u?.gpu??mM(a.buffer,t),owned:u}}function dM(e,a,t){if(a.indices!==void 0&&a.indexBuffer!==void 0)throw da(t,"Choose indices or indexBuffer, not both.");if(a.indices===void 0){let u=[a.indexBuffer,a.indexFormat,a.indexCount].filter(d=>d!==void 0).length;if(u!==0&&u!==3)throw da(t,"Provide indexBuffer, indexFormat, and indexCount together.");if(a.indexFormat!==void 0&&a.indexFormat!=="uint16"&&a.indexFormat!=="uint32")throw da(t,`Unknown index format '${String(a.indexFormat)}'.`);return a.indexCount!==void 0&&sr(t,"indexCount",a.indexCount,Number.MAX_SAFE_INTEGER),{gpu:a.indexBuffer,format:a.indexFormat,count:a.indexCount}}if(a.indexFormat!==void 0)throw da(t,"indices infer format; omit indexFormat.");let n=Array.isArray(a.indices)?new Uint32Array(a.indices):a.indices,r=n instanceof Uint16Array?"uint16":"uint32",i=n.byteLength;if(i%(r==="uint16"?2:4)!==0)throw yh(t,`Index byteLength ${i} is invalid for ${r}.`);let o=Math.max(4,Math.ceil(i/4)*4),l=e.createBuffer({label:a.label?`${a.label}.indices`:void 0,size:o,usage:["index","copy_dst"]});try{if(i%4===0)l.write(n);else{let s=new Uint8Array(o);s.set(new Uint8Array(n.buffer,n.byteOffset,n.byteLength)),l.write(s)}}catch(s){throw l.destroy(),s}return{gpu:l.gpu,owned:l,format:r,count:n.length,byteLength:i}}function e3(e,a){let t;for(let n of e)n.stepMode===a&&n.byteLength!==void 0&&(t=Math.min(t??1/0,Math.floor(n.byteLength/n.stride)));return t}function a3(e,a,t,n){if(t===void 0&&e.some(r=>r.stepMode===a&&r.byteLength===void 0))throw da(n,`Raw ${a} buffer needs ${a}Count.`)}function Eh(e,a,t,n){t!==void 0&&sr(e,a,t,n??Number.MAX_SAFE_INTEGER)}function cM(e){for(let a of Object.keys(e))a!=="destroyed"&&Object.defineProperty(e,a,{writable:!1,configurable:!1})}function mM(e,a){if(!e)throw da(a,"Provide geometry buffer data or buffer.");return e}function t3(e){return e.byteLength}function pM(e){return e+3&-4}function n3(e,a,t,n){if(!Number.isInteger(n)||n<0||n%4!==0||t%4!==0||n+t>a)throw Kr(e,`Write size ${t}/offset ${String(n)} must be 4-aligned within ${a} bytes.`)}function sr(e,a,t,n){if(!Number.isInteger(t)||t<0||t>n)throw ir(e,`${a}=${String(t)} must be an integer in [0,${n}].`)}function gM(e){return e.startsWith("sint")?"i32":e.startsWith("uint")?"u32":"f32"}function rc(e){return e.kind==="scalar"?e.name:e.kind==="vector"||e.kind==="matrix"||e.kind==="atomic"?rc(e.element):e.kind}var rM,Th,Ah,Dh,lM,sM,fM,r3=w(()=>{Yr();bt();te();rM=Symbol("vgpu.geometry.composition"),Th=class{vertexCount;indexCount;instanceCount;vertexBuffers;indexBuffer;indexFormat;vertexBufferLayouts;topology;stripIndexFormat;buffers;#e;#a;#t;#n=new Map;#i=new Set;#o=!1;constructor(a,t){let n="geometry";if(t.buffers.length>8)throw hh(n,`${t.buffers.length} vertex buffers exceed limit 8.`);let r=0,i=new Set,o=t.buffers.map((f,p)=>{let h=uM(a,f,`${n}.buffers[${p}]`);r+=h.attributes.length;for(let y of h.attributes)if(y.location!==void 0){if(i.has(y.location))throw vh(`${n}.buffers[${p}]`,y.location);i.add(y.location)}return h}),l=a.gpu.limits.maxVertexAttributes;if(r>l)throw hh(n,`${r} attributes exceed device limit ${l}.`);let s=t.topology??"triangle-list";if(!fM.has(s))throw da(n,`Invalid topology: ${String(s)}.`);let u=dM(a,t,n),d=e3(o,"vertex"),c=e3(o,"instance");a3(o,"vertex",t.vertexCount??d,n),a3(o,"instance",t.instanceCount??c,n),Eh(n,"vertexCount",t.vertexCount,d),Eh(n,"instanceCount",t.instanceCount,c),Eh(n,"indexCount",t.indexCount,u.count),this.topology=s,this.stripIndexFormat=s.endsWith("strip")?u.format:void 0,this.#t=o,this.vertexBufferLayouts=Object.freeze(o.map(f=>f.layout)),this.vertexBuffers=Object.freeze(o.map(f=>f.gpu)),this.buffers=Object.freeze(o.map((f,p)=>new Ah(`${n}.buffers[${p}]`,f))),this.vertexCount=t.vertexCount??d,this.instanceCount=t.instanceCount??c,this.indexBuffer=u.gpu,this.indexFormat=u.format,this.indexCount=t.indexCount??u.count,this.#e=u.owned,this.#a=u.byteLength,cM(this)}[gn](a,t){this[Ot](t);let n=a.map(u=>`${u.name}:${u.location}:${rc(u.type)}`).join("|"),r=this.#n.get(n);if(r)return r;let i=new Set,o=this.#t.flatMap(u=>u.attributes.map(d=>d.name)),l=this.#t.map(u=>{let d=[...u.layout.attributes],c=u.attributes.map((f,p)=>{let h=f.location===void 0?a.filter(m=>m.name===f.name):[];if(f.location===void 0&&h.length===0)throw Cw(t,f.name,a.map(m=>m.name));if(h.length>1)throw Pw(t,f.name,h.map(m=>m.location));let y=f.location??h[0].location;if(i.has(y))throw vh(t,y);i.add(y);let _=a.find(m=>m.location===y);if(_&&gM(f.format)!==rc(_.type))throw Mw(t,f.name,f.format,rc(_.type));return Object.freeze({...d[p],shaderLocation:y})});return Object.freeze({arrayStride:u.layout.arrayStride,...u.layout.stepMode?{stepMode:u.layout.stepMode}:{},attributes:Object.freeze(c)})});for(let u of a)if(!i.has(u.location))throw Iw(t,u.name,o);let s=Object.freeze(l);return this.#n.set(n,s),s}[Ot](a){let t=sM.get(this);if(t)return t(a);if(this.#o)throw da(a,"Geometry is destroyed; create a live geometry and rebuild the draw or bundle.")}[rM](){return{normalized:this.#t,destroyed:this.#o}}slice(a={}){return new Dh(this,a)}write(a,t=0){let n=this.buffers[0];if(!n)throw Kr("geometry.write","No vertex buffer 0; add one before writing.");n.write(a,t)}writeIndices(a,t=0){if(this.#o)throw Kr("geometry.writeIndices","Geometry is destroyed; create a new geometry before writing.");if(!this.#e||this.#a===void 0)throw Kr("geometry.writeIndices","No owned index buffer; write caller-owned buffers directly.");n3("geometry.writeIndices",this.#a,a.byteLength,t),this.#e.write(a,t)}destroy(){if(!this.#o){this.#o=!0;for(let a of this.buffers)a.destroyOwned();this.#e?.destroy();for(let a of[...this.#i])a();this.#i.clear()}}onDestroy(a){return this.#o?(a(),()=>{}):(this.#i.add(a),()=>{this.#i.delete(a)})}},Ah=class{where;inner;gpu;stride;stepMode;#e={destroyed:!1};constructor(a,t){this.where=a,this.inner=t,this.gpu=t.gpu,this.stride=t.stride,this.stepMode=t.stepMode,Object.freeze(this)}write(a,t=0){if(this.#e.destroyed)throw Kr(this.where,"Geometry is destroyed; create a new geometry before writing.");if(!this.inner.owned||this.inner.byteLength===void 0)throw Kr(this.where,"Caller-owned buffer; write it directly.");n3(this.where,this.inner.byteLength,t3(a),t),this.inner.owned.write(a,t)}destroyOwned(){this.#e.destroyed=!0,this.inner.owned?.destroy()}},Dh=class{geometry;vertexCount;indexCount;instanceCount;vertexBuffers;indexBuffer;indexFormat;vertexBufferLayouts;topology;stripIndexFormat;firstIndex;baseVertex;firstVertex;[gn](a,t){return this.geometry[gn](a,t)}[Ot](a){this.geometry[Ot](a)}constructor(a,t){if(this.geometry=a,this.vertexBuffers=a.vertexBuffers,this.indexBuffer=a.indexBuffer,this.indexFormat=a.indexFormat,this.vertexBufferLayouts=a.vertexBufferLayouts,this.topology=a.topology,this.stripIndexFormat=a.stripIndexFormat,a.indexBuffer){if(t.firstVertex!==void 0||t.vertexCount!==void 0)throw ir("geometry.slice","Indexed slice needs firstIndex/indexCount/baseVertex; omit vertex range fields.");let n=t.firstIndex??0,r=a.indexCount??0,i=t.indexCount??r-n;sr("geometry.slice","firstIndex",n,r),sr("geometry.slice","indexCount",i,r-n),sr("geometry.slice","baseVertex",t.baseVertex??0,Number.MAX_SAFE_INTEGER),this.firstIndex=n,this.indexCount=i,this.baseVertex=t.baseVertex??0,this.vertexCount=a.vertexCount}else{if(t.firstIndex!==void 0||t.indexCount!==void 0||t.baseVertex!==void 0)throw ir("geometry.slice","Non-indexed slice needs firstVertex/vertexCount; omit index range fields.");let n=t.firstVertex??0,r=a.vertexCount??0,i=t.vertexCount??r-n;sr("geometry.slice","firstVertex",n,r),sr("geometry.slice","vertexCount",i,r-n),this.firstVertex=n,this.vertexCount=i,this.indexCount=a.indexCount}sr("geometry.slice","instanceCount",t.instanceCount??a.instanceCount??0,Number.MAX_SAFE_INTEGER),this.instanceCount=t.instanceCount??a.instanceCount,Object.freeze(this)}};lM=new WeakMap,sM=new WeakMap;fM=new Set(["point-list","line-list","line-strip","triangle-list","triangle-strip"])});function i3(e,a){let t=e.gpu.createRenderBundleEncoder({label:a.label,colorFormats:a.colorFormats,depthStencilFormat:a.depthStencilFormat,sampleCount:a.sampleCount,depthReadOnly:a.depthReadOnly,stencilReadOnly:a.stencilReadOnly});return a.record(new Rh(t)),t.finish({label:a.label})}function hM(e){return e instanceof ta?e.gpu:e}var Rh,o3=w(()=>{yt();Rh=class{gpu;constructor(a){this.gpu=a}setPipeline(a){this.gpu.setPipeline(a)}setBindGroup(a,t,n){this.gpu.setBindGroup(a,t,n)}setVertexBuffer(a,t,n=0,r){this.gpu.setVertexBuffer(a,hM(t),n,r)}draw(a,t=1,n=0,r=0){if(typeof a=="number"){this.gpu.draw(a,t,n,r);return}this.gpu.draw(a.vertexCount,a.instanceCount??1,a.firstVertex??0,a.firstInstance??0)}}});function s3(){let e=new WeakMap,a={records:new Map,dependencies:new Map,markerRefs:new Map,markerFinalizer:new FinalizationRegistry(n=>a.markerRefs.delete(n)),finalizer:new FinalizationRegistry(n=>es(a,n)),nextRecord:1,nextMarker:1,maintenanceVisits:0,targetedVisits:0,disposed:!1},t={destroyEpoch:0,marker(n,r,i){let o=e.get(n);if(o)return o;t.maintain(),o={dependency:r,destroyed:!1},e.set(n,o);let l=a.nextMarker++,s=new WeakRef(o);a.markerRefs.set(l,s),a.markerFinalizer.register(o,l,s);let u=new WeakRef(t);return o.unsubscribe=vM(i,o,l,s,u),o},register(n,r){if(a.disposed||(t.maintain(),r.length===0))return;let i=a.nextRecord++,o={id:i,target:new WeakRef(n),dependencies:[...new Set(r)],token:{}};yM(a,o);for(let l of o.dependencies){let s=a.dependencies.get(l);s||a.dependencies.set(l,s=new Set),s.add(i)}return a.finalizer.register(n,i,o.token),i},unregister(n){n!==void 0&&es(a,n)},invalidate(n,r){t.maintain();let i=a.dependencies.get(n);if(i)for(let o of[...i]){a.targetedVisits+=1;let l=a.records.get(o);if(!l)continue;let s=l.target.deref();s&&r&&!r(s)||(s&&s.invalidateLifetime(o,n),es(a,o))}},maintain(){if(a.disposed||a.head===void 0)return;let n=a.cursor??a.head;for(let r=0;r<16&&a.head!==void 0;r+=1){let i=a.records.get(n);if(!i){n=a.head;continue}a.maintenanceVisits+=1;let o=i.next??a.head;if(i.target.deref()||es(a,n),a.head===void 0)break;n=a.records.has(o)?o:a.head}a.cursor=a.head===void 0?void 0:n},dispose(){if(!a.disposed){a.disposed=!0,t.destroyEpoch++;for(let n of a.markerRefs.values())a.markerFinalizer.unregister(n),n.deref()?.unsubscribe?.();a.markerRefs.clear();for(let n of[...a.records.keys()])es(a,n);a.dependencies.clear(),a.head=void 0,a.cursor=void 0}}};return l3.set(t,a),t}function vM(e,a,t,n,r){return e(()=>{if(a.destroyed)return;a.destroyed=!0;let i=r.deref(),o=i&&l3.get(i);!i||!o||(o.markerFinalizer.unregister(n),o.markerRefs.delete(t),i.destroyEpoch++,i.invalidate(a.dependency))})}function yM(e,a){if(e.head===void 0)a.previous=a.id,a.next=a.id,e.head=a.id,e.cursor=a.id;else{let t=e.records.get(e.head),n=e.records.get(t.previous);a.previous=n.id,a.next=t.id,n.next=a.id,t.previous=a.id}e.records.set(a.id,a)}function es(e,a){let t=e.records.get(a);if(t){e.finalizer.unregister(t.token);for(let n of t.dependencies){let r=e.dependencies.get(n);r?.delete(a),r?.size===0&&e.dependencies.delete(n)}if(t.next===a)e.head=void 0,e.cursor=void 0;else{let n=e.records.get(t.previous),r=e.records.get(t.next);n&&(n.next=t.next),r&&(r.previous=t.previous),e.head===a&&(e.head=t.next),e.cursor===a&&(e.cursor=t.next)}e.records.delete(a)}}var l3,u3=w(()=>{l3=new WeakMap});function f3(){return Nh}function sc(){let e={lifetime:s3(),shards:new WeakMap,disposed:!1},a={lifetime:e.lifetime,getOrCreate(t,n,r,i,o,l,s=Bh(i)){let u=e.shards.get(t);u||(u={groups:new Map,lru:new Map,captures:new Map},e.shards.set(t,u));let d=u.groups.get(n);d||u.groups.set(n,d=new Map);let c=d.get(r);c||d.set(r,c=new Map);let f=c.get(s);if(f)return f.used=++Nh,f.bindGroup;let p=i.some(({key:y})=>SM(y)),h=new oc(e,new WeakRef(u),n,r,s,p,l());if(c.set(s,h),u.lru.set(h,!0),h.record=e.lifetime.register(h,o.map(zh)),p){let y=u.captures.get(n);y||u.captures.set(n,y=new Map),y.set(h,!0),y.size>xM&&ic(e,c3(y))}return u.lru.size>bM&&ic(e,c3(u.lru)),h.bindGroup},marker(t,n,r){return e.lifetime.marker(t,zh(n),r)},evictIdentity(t,n){e.lifetime.invalidate(zh(t),n===void 0?void 0:r=>!(r instanceof oc)||r.used<=n)},clearOwner(t,n){e.lifetime.maintain();let r=e.shards.get(t);if(r){for(let i of[...r.lru.keys()])(n===void 0||i.group===n)&&ic(e,i);n===void 0&&e.shards.delete(t)}},dispose(){e.disposed||(e.disposed=!0,e.shards=new WeakMap,e.lifetime.dispose())}};return _M.set(a,e),a}function hn(e){if(typeof e=="string"||typeof e=="number")return`${typeof e}:${String(e)}`;let a=d3.get(e);return a===void 0&&(a=`${e.kind}:${e.id}`,"offset"in e&&(a+=`@${e.offset}+${e.size}`),d3.set(e,a)),a}function zh(e){return typeof e=="string"||typeof e=="number"?`${typeof e}:${String(e)}`:`${e.kind}:${e.id}`}function c3(e){let a;for(let t of e.keys())(!a||t.used<a.used)&&(a=t);return a}function Bh(e){wM++;let a=!0;for(let r=1;r<e.length;r++)e[r-1].binding>e[r].binding&&(a=!1);let t=a?e:[...e].sort((r,i)=>r.binding-i.binding),n="";for(let{binding:r,key:i}of t){let o=hn(i);n+=`${r}:${o.length}:${o}`}return n}function SM(e){return typeof e=="object"&&e.kind===lc}function ic(e,a){e.lifetime.unregister(a.record),a.record=void 0;let t=a.shard.deref();if(!t)return;let n=t.groups.get(a.group),r=n?.get(a.layout);if(r?.get(a.key)!==a)return;r.delete(a.key),t.lru.delete(a);let i=a.capture?t.captures.get(a.group):void 0;i?.delete(a),i?.size===0&&t.captures.delete(a.group),r.size===0&&n.delete(a.layout),n?.size===0&&t.groups.delete(a.group)}var lc,bM,xM,oc,_M,Nh,d3,wM,Jr=w(()=>{u3();lc="uniform-page",bM=64,xM=16,oc=class{cache;shard;group;layout;key;capture;bindGroup;record;used=++Nh;constructor(a,t,n,r,i,o,l){this.cache=a,this.shard=t,this.group=n,this.layout=r,this.key=i,this.capture=o,this.bindGroup=l}invalidateLifetime(){ic(this.cache,this)}},_M=new WeakMap,Nh=0;d3=new WeakMap,wM=0});function ei(e,a,t){let n=e[a];if(!n)throw new k({code:"VGPU-REFLECT-ENTRY-METADATA-MISSING",message:`Entry point '${e.name}' has no reflected ${a}.`,fix:"Pass the reflection from reflectSource()/resolveShader().",where:t});return n}var uc=w(()=>{te()});function ai(e,a){if(!e.gpu.pushErrorScope||!e.gpu.popErrorScope)return;e.gpu.pushErrorScope("validation");let t=dc.get(e.gpu);t?t.push(a):dc.set(e.gpu,[a])}function Ta(e){let a=dc.get(e.gpu);if(!a?.length||!e.gpu.popErrorScope)return;let t=a.pop();return a.length||dc.delete(e.gpu),{context:t,error:e.gpu.popErrorScope()}}function Fh(e){let a=[],t=Ta(e);for(;t;)a.push(t),t=Ta(e);return a}function m3(e){let a=Ta(e);a&&Oh(a)}function cc(e){for(let a of Fh(e))Oh(a)}function fa(e){for(let a of e)Oh(a)}function fc(e,a=[],t={}){return kM(e,a,t.errorSink??CM)}function po(e,a){return{context:e.context,error:LM(e.error,a.error)}}async function LM(e,a){let t=await Promise.allSettled([e,a]);for(let r of t)if(r.status==="fulfilled"&&r.value)return r.value;let n=t.find(r=>r.status==="rejected");if(n?.status==="rejected")throw n.reason;return null}async function kM(e,a,t){await or(e);for(let n of a)try{let r=await n.error;r&&await t(Dt(n.context.label,n.context.group,r))}catch(r){await t(Dt(n.context.label,n.context.group,r))}}function Oh(e){e.error.catch(()=>{})}function CM(e){console.error(e)}var dc,mc=w(()=>{te();wh();dc=new WeakMap});function pc(e,a,t,n){try{a.end()}catch(r){let i=Fh(e);fa(t),fa(i),t.length=0;let o=i[0]?.context??n;throw o?Dt(o.label,o.group,r):r}}var Uh=w(()=>{mc();te()});function gc(e,a,t,n){let r=PM(e,a);if(r.defaultEquivalent)return{view:e.view,key:r.key};e.view,n.limits;let i=p3.get(e);if(i||(i=new qh,p3.set(e,i)),!i.registered.has(t.lifetime)){let l=t.marker(e,e.resourceIdentity,s=>e.onDestroy(s));t.lifetime.register(i,[l.dependency]),i.registered.add(t.lifetime)}if(i.destroyed)return{view:e.createView(a),key:r.key};let o=i.views.get(r.key)?.deref();return o||(o=e.createView(a),i.views.set(r.key,new WeakRef(o))),{view:o,key:r.key}}function PM(e,a){let t=a?.dimension??Gh(e),n=a?.baseMipLevel??0,r=a?.mipLevelCount??e.mipLevelCount-n,i=a?.baseArrayLayer??0,o=a?.arrayLayerCount??g3(e,t,i),l=a?.aspect??"all",s=a?.usage===void 0||a.usage===0?e.gpu.usage:a.usage,u=a?.swizzle??"rgba",c={format:a?.format??"@default",dimension:t,aspect:l,baseMipLevel:n,mipLevelCount:r,baseArrayLayer:i,arrayLayerCount:o,usage:s,swizzle:u},f={format:"@default",dimension:Gh(e),aspect:"all",baseMipLevel:0,mipLevelCount:e.mipLevelCount,baseArrayLayer:0,arrayLayerCount:g3(e,Gh(e),0),usage:e.gpu.usage,swizzle:"rgba"};return{key:JSON.stringify(c),defaultEquivalent:JSON.stringify(c)===JSON.stringify(f)}}function Gh(e){return e.kind==="2d-array"?"2d-array":e.kind}function g3(e,a,t){return a==="2d-array"||a==="cube"||a==="cube-array"?e.layers-t:1}var qh,p3,h3=w(()=>{qh=class{views=new Map;registered=new WeakSet;destroyed=!1;invalidateLifetime(){this.destroyed=!0,this.views.clear()}},p3=new WeakMap});function _3(e){return e===null||typeof e!="object"||ArrayBuffer.isView(e)||e instanceof ArrayBuffer||Array.isArray(e)?!0:e instanceof ta||e instanceof Ea||tc(e)||ns(e)||ts(e)?!1:!w3(e)}function hc(e){return typeof e!="object"||e===null||Array.isArray(e)||ArrayBuffer.isView(e)||e instanceof ArrayBuffer||e instanceof ta||e instanceof Ea||tc(e)||ns(e)||ts(e)?!1:!w3(e)}function Hh(e,a,t){vc(e,a,t.sourceHint);try{return MM(e,a,t)}catch(n){let r=n?.code;if(r==="VGPU-CORE-TEXTURE-DESTROYED"||r==="VGPU-BUFFER-DISPOSED"){let i=r==="VGPU-BUFFER-DISPOSED"?UM(a):a instanceof Ea?a.label:yc(a)?.color.label;throw jl(t.sourceHint,e,i)}throw n}}function MM(e,a,t){switch(vc(e,a,t.sourceHint),e.bindingLayout?.kind){case"buffer":return EM(e,a,t);case"texture":return DM(e,a,t);case"sampler":return BM(e,a);case"storageTexture":return RM(e,a,t);case"externalTexture":throw xa(e,"external texture","Pass a compatible GPUExternalTexture.");default:throw xa(e,"reflected resource","Fix shader reflection bindingLayout.")}}function vc(e,a,t){if(Kw(a))throw sw(t,e)}function EM(e,a,t){let n=tc(a);if(n)return as(e,n[kh](e,t.sourceHint),t);if(a instanceof ta)return Yl(a,`${t.sourceHint}.set`),as(e,{resourceLabel:a.options.label??a.gpu.label,resource:{buffer:a.gpu},identity:a.resourceIdentity,tracked:[go(a,a.resourceIdentity)]},t);if(GM(a))return Yl(a.buffer,`${t.sourceHint}.set`),as(e,{resourceLabel:a.buffer.options.label??a.buffer.gpu.label,resource:{buffer:a.gpu,offset:0,size:a.size},identity:a.buffer.resourceIdentity,tracked:[go(a.buffer,a.buffer.resourceIdentity)]},t);if(ts(a))return as(e,{resource:a,identity:ur(a.buffer)},t);if(ns(a))return as(e,{resource:{buffer:a},identity:ur(a)},t);throw xa(e,"buffer",`Pass a compatible Buffer/Uniform: ${e.name}.set({ ${e.name}: gpu.device.createBuffer(...) }).`)}function as(e,a,t){if(!ts(a.resource))return a;let{buffer:n}=a.resource,r=a.resource.offset===void 0?0:a.resource.offset,i=a.resource.size===void 0?n.size-r:a.resource.size;return TM(e,n,r,i,t.device.limits,a.tracked!==void 0),{...a,resource:{buffer:n,offset:r,size:i},identity:AM(n,r,i),underlyingBuffer:n}}function TM(e,a,t,n,r,i){let o=e.bindingLayout?.kind==="buffer"?e.bindingLayout.buffer:void 0,l=o?.type==="storage"||o?.type==="read-only-storage",s=l?"storage":"uniform",u=globalThis.GPUBufferUsage?.[l?"STORAGE":"UNIFORM"]??(l?128:64),d=l?r.minStorageBufferOffsetAlignment:r.minUniformBufferOffsetAlignment,c=l?r.maxStorageBufferBindingSize:r.maxUniformBufferBindingSize,f=Math.max(o?.minBindingSize??0,e.layout?.size??0),p=`Create the buffer with ${s} usage and use a safe integer offset aligned to ${d} bytes plus a positive size from ${Math.max(1,f)} to ${c} bytes within buffer.size.`,h=y=>{throw xa(e,`a valid ${s} buffer range (${y})`,p)};if((a.usage&u)===0){let y=i?`Create with usage: ['${s}','copy_dst'].`:p;throw xa(e,`a valid ${s} buffer range (buffer usage is missing ${s})`,y)}(!Number.isFinite(t)||!Number.isSafeInteger(t)||t<0)&&h("offset must be a non-negative safe integer"),(!Number.isFinite(n)||!Number.isSafeInteger(n)||n<=0)&&h("size must be a positive safe integer"),t>a.size&&h("offset exceeds buffer.size"),n>a.size-t&&h("offset + size exceeds buffer.size"),t%d!==0&&h(`offset must be aligned to ${d} bytes`),n<f&&h(`size is below the reflected minimum of ${f} bytes`),n>c&&h(`size exceeds the granted maximum of ${c} bytes`),l&&n%4!==0&&h("storage size must be a multiple of 4 bytes")}function AM(e,a,t){return`buffer-range:${JSON.stringify([hn(ur(e)),a,t])}`}function DM(e,a,t){let n=e.bindingLayout?.kind==="texture"&&e.bindingLayout.texture.sampleType==="depth",r=yc(a);if(r){if(n&&!r.depth)throw xa(e,"a target with a depth attachment",`Create it with target(gpu, { size, depth: true }) or bind a Texture: set({ ${e.name}: scene.depth }).`);let i=n?r.depth:r.color;b3(e,i,t);let o=gc(i,x3(i),t.cache,t.device);return{resourceLabel:i.label,resource:o.view,identity:i.resourceIdentity,cacheIdentity:Vh(i.resourceIdentity,o.key),tracked:[go(r,r.resourceIdentity),go(i,i.resourceIdentity)],followedTarget:{target:r,depth:n}}}if(a instanceof Ea){OM(e,a.usage),b3(e,a,t);let i=gc(a,x3(a),t.cache,t.device);return{resourceLabel:a.label,resource:i.view,identity:a.resourceIdentity,cacheIdentity:Vh(a.resourceIdentity,i.key),tracked:[go(a,a.resourceIdentity)]}}if($h(a))return{resource:a.createView(),identity:a.resourceIdentity??ur(a)};if(typeof a=="object"&&a!==null)return{resource:a,identity:ur(a)};throw xa(e,"texture/target",`Pass a Texture or Target: ${e.name}.set({ ${e.name}: scene.color }) or set({ ${e.name}: scene }).`)}function RM(e,a,t){let n=e.bindingLayout?.kind==="storageTexture"?e.bindingLayout.storageTexture:void 0,r={format:n?.format,viewDimension:n?.viewDimension??"2d"},i=`texture(gpu, { kind: "${r.viewDimension}", size${r.viewDimension==="2d-array"?", layers":""}, format: "${r.format??"rgba8unorm"}", usage: ["storage_binding"] })`;if(yc(a))throw xa(e,"a storage texture, not a Target",`Render targets are not storage textures. Create one with ${i} and set({ ${e.name}: texture }).`);if(a instanceof Ea){zM(e,a,r,i);let o=gc(a,y3(r.viewDimension),t.cache,t.device);return{resourceLabel:a.label,resource:o.view,identity:a.resourceIdentity,cacheIdentity:Vh(a.resourceIdentity,o.key),tracked:[go(a,a.resourceIdentity)]}}if($h(a))return{resource:a.createView(y3(r.viewDimension)),identity:a.resourceIdentity??ur(a)};if(typeof a=="object"&&a!==null)return{resource:a,identity:ur(a)};throw xa(e,"a storage texture",`Pass a Texture from ${i}: set({ ${e.name}: texture }).`)}function zM(e,a,t,n){let r=a.label??"texture";if(!a.usage.includes("storage_binding"))throw xa(e,"a texture with storage_binding usage",`Create it with ${n}; include texture_binding too if you also sample it.`);if(t.format&&a.format!==t.format)throw xa(e,`format ${t.format}`,`Texture '${r}' is ${a.format}. Create it with ${n} or declare texture_storage_${t.viewDimension.replace("-","_")}<${a.format}, ...> in WGSL.`);let i=NM(t.viewDimension);if(i&&a.dimension!==i)throw xa(e,`dimension "${i}"`,`Texture '${r}' has kind "${a.kind}". Create it with ${n}.`)}function y3(e){return{dimension:e,baseMipLevel:0,mipLevelCount:1}}function NM(e){switch(e){case"1d":return"1d";case"2d":case"2d-array":return"2d";case"3d":return"3d";default:return}}function BM(e,a){if(FM(a))return{resource:a,identity:ur(a)};throw xa(e,"sampler",`Use the cached sampler: set({ ${e.name}: sampler(gpu) }).`)}function FM(e){return typeof e!="object"||e===null||e instanceof ta||e instanceof Ea?!1:!ns(e)&&!ts(e)&&!$h(e)&&!yc(e)}function OM(e,a){if(!a.includes("texture_binding")&&!a.includes("render_attachment"))throw xa(e,"sampled texture","Use texture_binding usage or a sampleable Target.")}function b3(e,a,t){if(!(!t.filterableTexture||t.float32Filterable)&&(a.format==="r32float"||a.format==="rg32float"||a.format==="rgba32float"))throw dw(t.sourceHint,e,a.format,a.label??"texture",t.pairedSampler)}function x3(e){return e.format.includes("stencil")?{aspect:"depth-only"}:void 0}function go(e,a){return{resource:e,identity:a,subscribe:t=>e.onDestroy(t)}}function UM(e){try{let a=e instanceof ta?e:typeof e=="object"&&e!==null&&"buffer"in e?e.buffer:void 0;return a instanceof ta?a.options.label??a.gpu.label:void 0}catch{return}}function yc(e){if(typeof e!="object"||e===null)return;let a=e;if(!(!a.resourceIdentity||!a.color||typeof a.onDestroy!="function"))return a}function w3(e){let a=e;return"gpu"in a||"bindGroup"in a||"createView"in a||"resourceIdentity"in a}function ur(e){if(typeof e!="object"||e===null)return`value:${String(e)}`;let a=v3.get(e);return a||(a={kind:"external",id:IM++},v3.set(e,a)),a}function Vh(e,a){return`texture-view:${JSON.stringify([hn(e),a])}`}function GM(e){return typeof e=="object"&&e!==null&&"gpu"in e&&"size"in e&&"buffer"in e&&e.buffer instanceof ta}function $h(e){return typeof e=="object"&&e!==null&&typeof e.createView=="function"}function ts(e){return typeof e=="object"&&e!==null&&"buffer"in e&&ns(e.buffer)}function ns(e){if(typeof e!="object"||e===null)return!1;let a=e;return Number.isSafeInteger(a.size)&&a.size>=0&&typeof a.usage=="number"&&typeof a.destroy=="function"&&typeof a.mapAsync=="function"&&typeof a.getMappedRange=="function"&&typeof a.unmap=="function"}var IM,v3,S3=w(()=>{yt();Jr();te();pn();Yr();h3();IM=1,v3=new WeakMap});function L3(e,a){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=a instanceof Uint8Array?a:new Uint8Array(a);if(t.byteLength!==n.byteLength)return!1;for(let r=0;r<t.byteLength;r++)if(t[r]!==n[r])return!1;return!0}var k3=w(()=>{});function P3(e,a){qM(e),jh(e,a,"$",0,e.size);let t=new ArrayBuffer(e.size);return Wh(new DataView(t),e,0,a),t}function qM(e){if(e.size===void 0)throw ke("set",`No se puede inferir byteLength para layout runtime-sized '${e.name}'.`)}function Wh(e,a,t,n){if(a.members)return VM(e,a.members,t,n);HM(e,a,t,n)}function VM(e,a,t,n){let r=n;for(let i of a)Wh(e,i.layout,t+i.offset,r?.[i.name])}function HM(e,a,t,n){switch(a.type.kind){case"scalar":return wc(e,t,a.type.name,n);case"atomic":return $M(e,t,a.type,n);case"vector":return WM(e,t,a.type,n);case"matrix":return jM(e,a,t,n);case"array":return XM(e,a,t,n);default:throw ke("set",`No hay writer para layout ${a.type.kind}.`)}}function wc(e,a,t,n){t==="f32"?e.setFloat32(a,n,!0):t==="i32"?e.setInt32(a,n,!0):t==="u32"||t==="bool"?e.setUint32(a,t==="bool"?n?1:0:n,!0):e.setUint16(a,a7(n),!0)}function $M(e,a,t,n){wc(e,a,ti(t.element),n)}function WM(e,a,t,n){let r=n,i=rs(t.element);for(let o=0;o<t.width;o++)wc(e,a+o*i,ti(t.element),r?.[o]??0)}function jM(e,a,t,n){let r=a.type,i=n,o=rs(r.element),l=a.stride??16;for(let s=0;s<r.columns;s++)for(let u=0;u<r.rows;u++)wc(e,t+s*l+u*o,ti(r.element),i?.[s*r.rows+u]??0)}function XM(e,a,t,n){let r=n,i=a.stride??a.element?.size??0;if(!a.element)throw ke("set","Array layout sin element layout.");for(let o=0;o<r.length;o++)Wh(e,a.element,t+o*i,r[o])}function jh(e,a,t,n,r){if(e.members){QM(e.members,a,t,n,r);return}switch(e.type.kind){case"scalar":bc(e.type.name,a,t),xc(t,n,rs(e.type),r);return;case"atomic":bc(ti(e.type.element),a,t),xc(t,n,4,r);return;case"vector":KM(e.type,a,t,n,r);return;case"matrix":ZM(e,a,t,n,r);return;case"array":YM(e,a,t,n,r);return;default:throw ke("set",`No hay validator para layout ${e.type.kind}.`)}}function QM(e,a,t,n,r){e7(a)||Va("type",t,"an object",_c(a));let i=new Set(e.map(l=>l.name)),o=Object.keys(a).find(l=>!i.has(l));o!==void 0&&Va("unknown-field",`${t}.${o}`,"a declared field",o);for(let l of e){let s=`${t}.${l.name}`;Object.hasOwn(a,l.name)||Va("missing-field",s,"a required field","missing"),jh(l.layout,a[l.name],s,n+l.offset,r)}}function KM(e,a,t,n,r){let i=I3(a,t,e.width),o=ti(e.element),l=rs(e.element);for(let s=0;s<e.width;s++)bc(o,i[s],`${t}[${s}]`),xc(`${t}[${s}]`,n+s*l,l,r)}function ZM(e,a,t,n,r){let i=e.type,o=i.columns*i.rows,l=I3(a,t,o),s=ti(i.element),u=rs(i.element),d=e.stride;if(d===void 0)throw ke("set",`Matrix layout '${e.name}' sin stride.`);for(let c=0;c<i.columns;c++)for(let f=0;f<i.rows;f++){let p=c*i.rows+f,h=`${t}[${c}][${f}]`;bc(s,l[p],h),xc(h,n+c*d+f*u,u,r)}}function YM(e,a,t,n,r){let i=M3(a,t),o=e.type;o.count!==void 0&&i.length!==o.count&&Va("shape",t,o.count,i.length);let l=e.stride;if(l===void 0||!e.element)throw ke("set",`Array layout '${e.name}' sin stride o element layout.`);if(e.runtimeSized){let s=JM(l,i.length,t),u=e.size??r-n;u!==s&&Va("extent",t,s,u)}for(let s=0;s<i.length;s++)jh(e.element,i[s],`${t}[${s}]`,n+s*l,r)}function bc(e,a,t){if(e==="bool"){typeof a!="boolean"&&Va("type",t,"bool",_c(a),e);return}typeof a!="number"&&Va("type",t,e,_c(a),e),e==="i32"&&(!Number.isInteger(a)||a<-2147483648||a>2147483647)&&Va("integer-range",t,"an integer in [-2147483648, 2147483647]",String(a),e),e==="u32"&&(!Number.isInteger(a)||a<0||a>4294967295)&&Va("integer-range",t,"an integer in [0, 4294967295]",String(a),e)}function I3(e,a,t){let n=M3(e,a);return n.length!==t&&Va("shape",a,t,n.length),n}function M3(e,a){if(Array.isArray(e)||ArrayBuffer.isView(e)&&!(e instanceof DataView)&&"length"in e)return e;Va("type",a,"an array or typed array",_c(e))}function xc(e,a,t,n){(!Number.isSafeInteger(a)||!Number.isSafeInteger(t)||a<0||t<0||a>n-t)&&Va("buffer-range",e,`${t} bytes inside ${n}`,a)}function JM(e,a,t){let n=e*a;return(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(n))&&Va("extent",t,"a safe byte extent",String(n)),n}function Va(e,a,t,n,r){let i=e==="shape"?`expected exactly ${t} values, received ${n}`:e==="missing-field"?"required field is missing":e==="unknown-field"?`field '${n}' is not declared by the layout`:e==="integer-range"?`${n} is outside the exact ${r} range`:e==="extent"?`runtime extent requires ${t} bytes, received ${n}`:e==="buffer-range"?`write at byte ${n} exceeds ${t}`:`expected ${t}, received ${n}`;throw Vw(r===void 0?{reason:e,path:a,expected:t,actual:n}:{reason:e,path:a,expected:t,actual:n,type:r},i)}function e7(e){if(typeof e!="object"||e===null||Array.isArray(e)||ArrayBuffer.isView(e))return!1;let a=Object.getPrototypeOf(e);return a===Object.prototype||a===null}function _c(e){return e===null?"null":Array.isArray(e)?"array":ArrayBuffer.isView(e)?e.constructor.name:typeof e}function rs(e){return ti(e)==="f16"?2:4}function ti(e){if(e.kind!=="scalar")throw ke("set",`Expected scalar, got ${e.kind}`);return e.name}function a7(e){let a=new Float32Array(1),t=new Uint32Array(a.buffer);a[0]=e;let n=t[0],r=n>>16&32768,i=n&8388607,o=n>>23&255;if(o===255)return r|(i?32256:31744);let l=o-127+15;if(l>=31)return r|31744;if(l<=0)return l<-10?r:r|C3(i|8388608,14-l);let s=C3(i,13);if(s===1024){let u=l+1;return u>=31?r|31744:r|u<<10}return r|l<<10|s}function C3(e,a){let t=e>>>a,n=(1<<a)-1,r=e&n,i=1<<a-1;return r>i||r===i&&(t&1)===1?t+1:t}var E3=w(()=>{te()});function is(e,a){let t=e.gpu,n=typeof t.pushErrorScope=="function"&&typeof t.popErrorScope=="function";n&&t.pushErrorScope("validation");let r=n,i=()=>{if(!r)return Promise.resolve(null);r=!1;try{return t.popErrorScope().then(o=>o,o=>o)}catch(o){return Promise.resolve(o)}};try{return{value:a(),error:i()}}catch(o){throw i(),o}}function os(e,a,t=[]){let n;try{n=is(e,a)}catch(o){throw o instanceof k?o:Zr("pipeline.setup",o)}let{value:r,error:i}=n;return Xh.set(r,{error:Promise.all([Sc(t),i]).then(o=>o.find(Boolean)??null),claimed:!1}),r}function Sc(e){return Promise.all(e.map(a=>{let t=Xh.get(a);return t&&(t.claimed=!0),t?.error})).then(a=>a.find(Boolean)??null)}async function T3(e,a,t){let n=Xh.get(e),r=await n?.error;r&&!n?.claimed&&await t(Zr(a,r))}function ls(e,a,t,n,r){try{let{value:i,error:o}=is(e,n);return a.push({error:o,where:t,origin:r}),i}catch(i){throw i instanceof k?i:A3(t,i)}}function A3(e,a){return new k({code:"VGPU-COMPUTE-VALIDATION",message:"WebGPU compute operation failed validation.",where:e,cause:a,fix:"Check pipeline compilation, resource compatibility, dispatch counts, and device limits."})}async function D3(e,a){let t=await Promise.all(e.map(r=>r.origin?.())),n=!1;for(let[r,i]of e.entries()){let o=await i.error;if(t[r]){n=!0;continue}o&&(!n||i.origin)&&(await a(A3(i.where,o)),n=!0)}}var Xh,ss=w(()=>{te();Xh=new WeakMap});function z3(e,a){let t=new Map,n=new Set,r=new Set,i=new Set(e.filter(l=>l.bindingLayout?.kind==="texture"&&l.bindingLayout.texture.sampleType==="depth").map(l=>`${l.group}:${l.binding}`));for(let l of a){let s=l.stage==="vertex"?1:l.stage==="fragment"?2:4;for(let u of ei(l,"bindings","visibility")){let d=`${u.group}:${u.binding}`;t.set(d,(t.get(d)??0)|s)}for(let u of ei(l,"samplingPairs","visibility")){if(u.mode!=="filtering")continue;let d=`${u.texture.group}:${u.texture.binding}`;i.has(d)?r.add(`${u.sampler.group}:${u.sampler.binding}`):n.add(d)}}let o=l=>t.get(`${l.group}:${l.binding}`)??0;return Object.defineProperty(o,"filterable",{value:n}),Object.defineProperty(o,"nonFilteringSamplers",{value:r}),o}function Qh(e,a,t=Zh){return e.flatMap(n=>{if(n.group!==a)return[];let r=t(n),i=`${n.group}:${n.binding}`;return r===0?[]:[{binding:n.binding,visibility:r,...n7(n,t.filterable?.has(i)??!1,t.nonFilteringSamplers?.has(i)??!1)}]})}function N3(e,a,t,n=Zh){let r=new Map,i=t.bindings.filter(l=>n(l)!==0).map(l=>l.group),o=Math.max(-1,...i);for(let l=0;l<=o;l++)r.set(l,t7(e,a,t,l,n));return r}function t7(e,a,t,n,r=Zh){return Kh(e,`${a}.group${n}.bgl`,Qh(t.bindings,n,r))}function Kh(e,a,t){let n=R3.get(e.gpu);n||(n=new Map,R3.set(e.gpu,n));let r=JSON.stringify(t),i=n.get(r);if(i)return i;let o=oh(os(e,()=>e.gpu.createBindGroupLayout({label:a,entries:t})),{entries:t});return n.set(r,o),o}function n7(e,a,t){let n=e.bindingLayout;if(!n)throw ke("bindGroupLayout",`Binding '${e.name}' does not have a reflected bindingLayout.`);return a&&n.kind==="texture"&&n.texture.sampleType==="unfilterable-float"&&!n.texture.multisampled?{texture:{...n.texture,sampleType:"float"}}:t&&n.kind==="sampler"&&n.sampler.type==="filtering"?{sampler:{type:"non-filtering"}}:r7(n)}function r7(e){switch(e.kind){case"buffer":return{buffer:{...e.buffer}};case"sampler":return{sampler:{...e.sampler}};case"texture":return{texture:{...e.texture}};case"storageTexture":return{storageTexture:{...e.storageTexture}};case"externalTexture":return{externalTexture:{}}}}function Zh(e){let a=globalThis.GPUShaderStage,t=a?.VERTEX??1,n=a?.FRAGMENT??2,r=a?.COMPUTE??4;return e.kind==="buffer"?t|n|r:n|r}var R3,B3=w(()=>{ss();yt();uc();te();R3=new WeakMap});function $3(e){let a=e,t=e.label,n=e.disposedError,r=o7(e.reflection),i=[...e.bindGroupLayouts.keys()].sort((x,C)=>x-C),o=new Map,l={},s=new Map,u={fullVerifications:0,groupPlanBuilds:0},d=-1,c=[],f=new Map;m();function p(){d=-1,f.clear()}function h(x){if(!a)throw n(x);return a}function y(x){h("set");let C=[];for(let[T,W]of Object.entries(x))C.push(...g(T,W));return C}function _(x){return s.get(x.info.group)?.active.has(x.info.binding)??!1}function m(){let x=h("layout");for(let[C,T]of x.bindGroupLayouts){let W=s.get(C);if(W?.layout===T)continue;W&&(x.cache.clearOwner(l,C),p());let je=new Set(Xr(T)?.entries.map(Ka=>Ka.binding)??[]),Pe=x.reflection.bindings.filter(Ka=>Ka.group===C&&je.has(Ka.binding));s.set(C,{layout:T,active:je,bindings:Pe})}}function g(x,C){let T=r.get(x);if(T)return v(T,x,C);let W=l7(x,r,t);if(!W)throw ke(`${t}.set`,`Binding '${x}' does not exist in '${t}'.`);return b(W,x,C)}function v(x,C,T){vc(x.info,T,t),Qa(x.info.group);let W=U3(x.info,T);G3(x,C,W);let je=us(x.identity);return W==="lib"?S(x,c7(x.libValue,T)):D(x,T),x.ownership??=W,_(x)?H3(x,je):[]}function b(x,C,T){Qa(x.info.group);let W=U3(x.info,T);if(G3(x,C,W),s7(x,C,W),W!=="lib")throw ke(`${t}.set`,`Member '${C}' needs a JS value; set resource '${x.info.name}' instead.`);let je=us(x.identity),Pe=x.libValue??Jh(wt(x));return S(x,{...f7(Pe),[C]:T}),x.ownership??=W,x.memberOwnership.set(C,W),_(x)?H3(x,je):[]}function S(x,C){let T=wt(x),W=P3(T,C);x.libValue=C,x.buffer||ft(x,T.size),(!x.bytes||!L3(x.bytes,W))&&(x.bytes=W,x.revision=(x.revision??0)+1,x.dirtyUniform=!0),(x.liveUniform||x.info.addressSpace!=="uniform")&&(x.dirtyUniform=!0,M(x,!1))}function M(x,C){x.prepareUniform?.(C),x.dirtyUniform&&(x.buffer.write(x.bytes,0),x.dirtyUniform=!1),C&&(x.liveUniform=!0)}function P(x){let C=h("set"),T=Xr(C.bindGroupLayouts.get(x.group))?.entries.find(Pe=>Pe.binding===x.binding),W=C.reflection.entryPoints.flatMap(Pe=>ei(Pe,"samplingPairs",t)).find(Pe=>Pe.mode==="filtering"&&Pe.texture.group===x.group&&Pe.texture.binding===x.binding),je=W&&C.reflection.bindings.find(Pe=>Pe.group===W.sampler.group&&Pe.binding===W.sampler.binding);return{device:C.device,cache:C.cache,sourceHint:t,filterableTexture:T?.texture?.sampleType==="float",float32Filterable:C.device.features.has("float32-filterable"),pairedSampler:je}}function D(x,C){let T=Hh(x.info,C,P(x.info));N(x,C,T)}function N(x,C,T){let W=h("set");p(),x.resource=T.resource,x.uniformValue=T.uniformValue,x.prepareUniform=T.prepareUniform,x.identity=T.identity,x.cacheIdentity=T.cacheIdentity,x.resourceLabel=T.resourceLabel,x.sourceValue=C,x.followedTarget=T.followedTarget,x.markers=T.tracked?.map(({resource:je,identity:Pe,subscribe:Ka})=>W.cache.marker(je,Pe,Ka)),x.dependencies=T.tracked?.map(({identity:je})=>je)??[],x.underlyingBuffer=T.underlyingBuffer}function R(x,C,T){De(x),u7(t,x,C,T);let W=o.has(x)?`claimed-group:${x}`:void 0;return o.set(x,C),p(),W}function B(x){let C=x.followedTarget;if(!C)return;if(x.markers?.[0]?.destroyed)throw jl(t,x.info,x.resourceLabel);let T=C.depth?C.target.depth:C.target.color;!T||hn(T.resourceIdentity)===us(x.identity)||N(x,C.target,Hh(x.info,C.target,P(x.info)))}function F(){h("bindingState");let x=[];for(let C of r.values())if(!(!_(C)||o.has(C.info.group)||!C.resource)&&(B(C),C.followedTarget&&x.push(C),C.markers?.some(T=>T.destroyed)))throw jl(t,C.info,C.resourceLabel);return x}function G(){let x=h("preflight").cache.lifetime.destroyEpoch;if(d===x){for(let C of c)B(C);if(d===x)return}u.fullVerifications++,c=F();for(let C of r.values())_(C)&&!o.has(C.info.group)&&Ze(C.info);d=x}function X(){let x=h("resourceSnapshots");G();let C=[];for(let T of r.values())!_(T)||o.has(T.info.group)||(T.info.addressSpace==="uniform"&&M(T,!0),!(!T.markers?.length&&!T.followedTarget)&&C.push({lifetime:x.cache.lifetime,markers:T.markers??[],group:T.info.group,binding:T.info.binding,bindingName:T.info.name,bindingKind:T.info.kind,capturedIdentity:us(T.identity),resourceLabel:T.resourceLabel,followedTarget:T.followedTarget}));return C}function De(x){let T=h("layout").bindGroupLayouts.get(x);if(!T)throw ke(`${t}.layout`,`@group(${x}) does not exist in '${t}'.`);return T}function be(x){return h("bindGroups"),G(),i.map(C=>Re(C,x))}function Re(x,C){let T=h("bindGroups"),W=o.get(x);if(W)return{group:x,bindGroup:W,offsets:F3,claimValidation:Aa(W,x)};let je=f.get(x);if(je)return je();u.groupPlanBuilds++;let Pe=s.get(x)?.bindings??[],Ka=[],vi=[],_n=[],Qs=!0;for(let qt of Pe){let Xe=Ze(qt),Lt=Xe.uniformValue?.()??(Xe.bytes&&qt.addressSpace==="uniform"?i7(Xe):void 0);Qs&&=!Lt&&!Xe.uniformValue&&!Xe.prepareUniform;let Vt=C&&Lt?C.capture(Lt,T.cache):void 0;Vt||M(Xe,!1),!Vt&&Xe.buffer&&(Xe.mayHaveNativeConsumers=!0),Ka.push(Vt?.resource??Xe.resource),vi.push({binding:qt.binding,key:Vt?.identity??Xe.cacheIdentity??Xe.identity}),Vt?_n.push(Vt.identity):Xe.dependencies&&_n.push(...Xe.dependencies)}let St=De(x),Ks=()=>T.device.gpu.createBindGroup({label:`${t}.group${x}`,layout:St,entries:Pe.map((qt,Xe)=>({binding:qt.binding,resource:Ka[Xe]}))}),Zs=Bh(vi),Bo=()=>({group:x,bindGroup:T.cache.getOrCreate(l,x,St,vi,_n,Ks,Zs),offsets:F3});return Qs&&f.set(x,Bo),Bo()}function Aa(x,C){return Qd(x)?void 0:{label:t,group:C}}function Ze(x){let C=r.get(x.name);if(!C?.resource||!C.identity)throw cw(t,x);return C}function Qa(x){if(o.has(x))throw fw(t,x)}function ft(x,C){let T=h("set");p(),x.buffer=T.device.createBuffer({size:C,usage:["uniform","copy_dst"],label:`${t}.${x.info.name}`}),x.resource={buffer:x.buffer.gpu,offset:0,size:C},x.identity=x.buffer.resourceIdentity,x.markers=[T.cache.marker(x.buffer,x.buffer.resourceIdentity,W=>x.buffer.onDestroy(W))],x.dependencies=[x.buffer.resourceIdentity],x.underlyingBuffer=x.buffer.gpu}function wt(x){if(x.info.kind!=="buffer"||!x.info.layout?.size)throw ke(`${t}.set`,`Binding '${x.info.name}' needs a compatible resource, not JS.`);return x.info.layout}let We={dispose(){let x=a;if(!x)return;a=void 0,O3.set(We,{disposedError:n});let C=Yh;try{x.cache.clearOwner(l)}catch(T){C=T}for(let T of r.values())if(!(!T.buffer||T.mayHaveNativeConsumers))try{T.buffer.destroy()}catch(W){C===Yh&&(C=W)}if(r.clear(),o.clear(),s.clear(),f.clear(),c=[],C!==Yh)throw C},assertUsable:F,preflight:G,refreshLayouts:m,captureResources:X,get groups(){return h("groups"),i},set:y,claimGroup:R,layout:De,bindGroups:be,bindingState(x){h("bindingState");let C=r.get(x);if(!(!C?.ownership||!C.resource||!C.identity))return C.buffer&&(C.mayHaveNativeConsumers=!0),{info:C.info,ownership:C.ownership,resource:C.resource,identity:C.identity,underlyingBuffer:C.underlyingBuffer}}};return O3.set(We,{cache:e.cache,owner:l,stats:u}),We}function i7(e){let a=e.ownedValue;return a&&a.revision===e.revision?a:e.ownedValue={owner:e.captureToken,revision:e.revision,bytes:new Uint8Array(e.bytes)}}function o7(e){return new Map(e.bindings.map(a=>[a.name,{info:a,memberOwnership:new Map,captureToken:{}}]))}function l7(e,a,t){let n;for(let r of a.values())if(r.info.layout?.members?.some(i=>i.name===e)){if(n)throw ke(`${t}.set`,`Binding member '${e}' is ambiguous in '${t}'; set the complete binding.`);n=r}return n}function U3(e,a){return e.bindingLayout?.kind==="buffer"&&_3(a)?"lib":"user"}function G3(e,a,t){if(e.ownership&&e.ownership!==t)throw lh(a,e.ownership)}function s7(e,a,t){let n=e.memberOwnership.get(a);if(n&&n!==t)throw lh(a,n)}function u7(e,a,t,n){let r=Qd(t);if(!r)return;let i=Xr(n);if(!i)return;let o=d7(i.entries,r.layout.entries);if(o)throw mw(e,a,o)}function d7(e,a){if(e.length!==a.length)return`expected ${e.length} bindings and received ${a.length}`;let t=q3(e),n=q3(a);for(let[r,i]of t){let o=n.get(r);if(!o)return`missing @binding(${r})`;if(V3(i)!==V3(o))return`@binding(${r}) does not match the reflected layout`}}function q3(e){return new Map(e.map(a=>[a.binding,a]))}function V3(e){return JSON.stringify({binding:e.binding,visibility:e.visibility,buffer:e.buffer,sampler:e.sampler,texture:e.texture,storageTexture:e.storageTexture,externalTexture:e.externalTexture?{}:void 0})}function H3(e,a){let t=us(e.identity);return!t||a===t?[]:[{group:e.info.group,binding:e.info.binding,bindingName:e.info.name,bindingKind:e.info.kind,previousIdentity:a,newIdentity:t}]}function us(e){return e===void 0?void 0:hn(e)}function c7(e,a){return hc(e)&&hc(a)?{...e,...a}:a}function f7(e){return hc(e)?e:{}}function Jh(e){if(e.members)return Object.fromEntries(e.members.map(a=>[a.name,Jh(a.layout)]));switch(e.type.kind){case"scalar":case"atomic":return 0;case"vector":return Array.from({length:e.type.width},()=>0);case"matrix":return Array.from({length:e.type.columns*e.type.rows},()=>0);case"array":{let a=e.element;return e.type.count===void 0||!a?[]:Array.from({length:e.type.count},()=>Jh(a))}default:return}}var F3,O3,Yh,W3=w(()=>{yt();Jr();uc();te();S3();k3();E3();F3=Object.freeze([]),O3=new WeakMap,Yh=Symbol("no cleanup failure")});function vo(e,a){let t=e,n=Array.isArray(e)?e:[t?.r,t?.g,t?.b,t?.a];if(n.length!==4||!n.every(r=>typeof r=="number"&&Number.isFinite(r)))throw Ow(a);return ds(e)}function ds(e){let a=e;return Array.isArray(e)?[e[0],e[1],e[2],e[3]]:{r:a.r,g:a.g,b:a.b,a:a.a}}function cs(e){return e.colors??[{format:e.format??m7}]}function e0(e){return e.depth===!0?"depth24plus":e.depth||void 0}function a0(e){let a=e.msaa;if(a===!0||a===4)return 4;if(a===void 0||a===!1)return 1;let t=xh();throw t.code="VGPU-TARGET-MSAA-INVALID",t.message=`msaa received ${a}; WebGPU 1|4; use true`,t}function t0(e,a){if(!Array.isArray(e?.size)||e.size.length!==2||!Array.from(e.size).every(n=>Number.isSafeInteger(n)&&n>0))throw xh();let t=e0(e);if(t==="stencil8")throw Tw(t);if(a0(e)===4)for(let n of cs(e))p7(n.format,a)}function p7(e,a){if(a.isCompatibilityMode&&e==="rgba16float")throw ke("target","Dawn compatibility mode does not support rgba16float+msaa.","Use rgba8unorm for MSAA here, or disable msaa.")}function Lc(e,a,t,n){let r={view:(a??e).createView(),resolveTarget:a?e.createView():void 0,loadOp:n?"load":"clear",storeOp:a?"discard":"store"};return n||(r.clearValue=g7(t)),r}function kc(e,a,t,n,r){if(r){let o={view:e.createView(),depthReadOnly:!0};return ni(e.format)&&(o.stencilReadOnly=!0),o}let i={view:e.createView(),depthLoadOp:a?"load":"clear",depthStoreOp:e.sampleCount>1?"discard":"store"};return a||(i.depthClearValue=t??1),e.format&&ni(e.format)&&(i.stencilLoadOp=a?"load":"clear",i.stencilStoreOp=e.sampleCount>1?"discard":"store",a||(i.stencilClearValue=n??0)),i}function ni(e){return!!e&&e.includes("stencil")}function g7(e){return Array.isArray(e)?{r:e[0],g:e[1],b:e[2],a:e[3]}:e}function ri(e,a){return e[0]===a[0]&&e[1]===a[1]}function dr(e){return typeof e=="object"&&e!==null&&typeof e.renderPassDescriptor=="function"}var m7,ho,yo=w(()=>{te();m7="rgba8unorm",ho=Object.freeze([0,0,0,1])});function Cc(e){let a=nc(e);return a?{colors:[...a.colors],depth:a.depth,sampleCount:a.sampleCount??1}:dr(e)?{colors:e.colors.map(t=>t.format),depth:e.depth?.format,sampleCount:e.sampleCount}:typeof e!="object"||e===null?{colors:[]}:{colors:Array.isArray(e.colors)?[...e.colors]:e.colors??[],depth:e.depth,sampleCount:e.sampleCount??1}}function bo(e){return`${e.colors.join(",")}:${e.depth??"none"}:${e.sampleCount??1}`}function Pc(e,a){if(!Array.isArray(e.colors)||e.colors.length===0)throw Zl(a,"colors must be a non-empty array.");let t=e.colors.find(r=>typeof r!="string"||r.length===0);if(t!==void 0)throw Zl(a,`colors must contain only GPUTextureFormat strings; received ${String(t)}.`);if(e.depth!==void 0&&(typeof e.depth!="string"||e.depth.length===0))throw Zl(a,"depth must be a GPUTextureFormat string.");let n=e.sampleCount??1;if(n!==1&&n!==4)throw Zl(a,`sampleCount must be 1 or 4; received ${String(n)}.`)}function Y3(e){let a=`${n0(X3,e.vertexModule,()=>j3++)}|${n0(X3,e.fragmentModule,()=>j3++)}|${n0(v7,e.pipelineLayout,()=>h7++)}|${x7(e.vertexBufferLayouts??[])}|${bo(e.signature)}`;(e.topology||e.stripIndexFormat)&&(a+=`|${e.topology??"triangle-list"}|${e.stripIndexFormat??"none"}`),(e.cullMode||e.frontFace)&&(a+=`|${e.cullMode??"none"}|${e.frontFace??"ccw"}`),e.unclippedDepth&&(a+="|unclipped");for(let t of[e.depthKey,e.stencilKey,e.multisampleKey,e.constantsKey,e.entryKey,e.fragmentKey])t&&(a+=`|${t}`);return a}function o0(e,a,t,n,r){if(n===void 0){let o={vertex:"vs_main",fragment:"fs_main",compute:"cs_main"}[t],l;for(let s of a)if(s.stage===t&&(l??=s,s.name===o))return s;return l}if(typeof n!="string")throw ar(e,`${t} received ${r0(n)}; expected an entry point name string.`,r);let i=a.find(o=>o.name===n);if(!i)throw ar(e,`"${n}" matches no entry point in the shader; available entry points: ${Q3(a)}.`,r);if(i.stage!==t)throw ar(e,`"${n}" is a @${i.stage} entry point, not @${t}; available entry points: ${Q3(a)}.`,r);return i}function Q3(e){return e.length?e.map(a=>`"${a.name}" (@${a.stage})`).join(", "):"none"}function J3(e,a,t,n){if(a!==void 0&&(typeof a!="object"||a===null||Array.isArray(a)))throw Ql(e,`received ${r0(a)}; expected { overrideNameOrId: number | boolean }.`,n);let r=new Map(t.map(o=>[K3(o),o])),i={};for(let[o,l]of Object.entries(a??{})){if(!r.has(o))throw Ql(e,`"${o}" matches no override in the shader; available overrides: ${y7(t)}.`,n);if(typeof l=="boolean"){i[o]=l?1:0;continue}if(typeof l!="number"||!Number.isFinite(l))throw Ql(e,`"${o}" received ${r0(l)}; use a finite number or a boolean (WebGPU converts the value to the override's WGSL type, and NaN/Infinity fail that conversion).`,n);i[o]=l}for(let o of t){let l=K3(o);if(o.defaultValue===void 0&&!(l in i))throw Ql(e,`override '${o.name}' has no default value and must be provided; add constants: { "${l}": value }.`,n)}return Object.keys(i).length===0?{}:{constants:i,constantsKey:b7(i)}}function K3(e){return e.id!==void 0?String(e.id):e.name}function y7(e){return e.length?e.map(a=>a.id!==void 0?`"${a.id}" (@id of ${a.name})`:`"${a.name}"`).join(", "):"none"}function b7(e){return`cn~${Object.entries(e).sort(([a],[t])=>a<t?-1:a>t?1:0).map(([a,t])=>`${a}=${t}`).join("~")}`}function r0(e){if(typeof e=="string")return`"${e}"`;try{return JSON.stringify(e)??String(e)}catch{return String(e)}}function Ic(e,a){let t=new Map;return{get(n,r){let i=t.get(n);return i||(i=os(e,()=>e.gpu.createShaderModule({label:r,code:n})),t.set(n,i),a?.(i,r)),i},dispose(){t.clear()}}}function Mc(e,a){let t=new Map;return{get(n){let r=_7(n),i=t.get(r);return i||(i=os(e,()=>e.gpu.createPipelineLayout({bindGroupLayouts:w7(n)}),[...n.values()]),t.set(r,i),a?.(i,"pipeline.layout")),i},dispose(){t.clear()}}}function fs(e,a={}){return new i0(e,a)}function Z3(){let e,a,t=new Promise((n,r)=>{e=n,a=r});return t.catch(()=>{}),{promise:t,resolve:e,reject:a}}function n0(e,a,t){let n=e.get(a);return n||(n=t(),e.set(a,n)),n}function x7(e){return JSON.stringify(e.map(a=>({arrayStride:a.arrayStride,stepMode:a.stepMode??"vertex",attributes:[...a.attributes].map(t=>({shaderLocation:t.shaderLocation,offset:t.offset,format:t.format}))})))}function _7(e){return JSON.stringify([...e.entries()].map(([a,t])=>({group:a,entries:L7(t)})))}function w7(e){let a=Math.max(-1,...e.keys()),t=[];for(let n=0;n<=a;n++)t.push(S7(e,n));return t}function S7(e,a){let t=e.get(a);if(!t)throw Ew(a);return t}function L7(e){return(Xr(e)?.entries??[]).map(a=>({binding:a.binding,visibility:a.visibility,buffer:a.buffer?{...a.buffer}:void 0,sampler:a.sampler?{...a.sampler}:void 0,texture:a.texture?{...a.texture}:void 0,storageTexture:a.storageTexture?{...a.storageTexture}:void 0,externalTexture:a.externalTexture?{...a.externalTexture}:void 0}))}var j3,h7,X3,v7,i0,Ec=w(()=>{ss();yt();yo();te();Yr();j3=1,h7=1,X3=new WeakMap,v7=new WeakMap;i0=class{device;#e=new Map;#a=new Set;#t;#n;#i=!1;constructor(a,t){this.device=a,this.#t=t.errorSink??(()=>{}),this.#n=t.registerSettledSource?.(()=>[...this.#a])}getReady(a){return this.#e.get(a)?.pipeline}async failure(a){let t=this.#e.get(a);return await t?.validation,t?.failure??null}getSync(a,t,n){this.#o(n.where);let r=this.#e.get(a);if(r?.failure&&!n.retry)throw r.failure;if(r?.pipeline)return r.pipeline;(!r||r.failure)&&(r={generation:0},this.#e.set(a,r));let i=r,o=++i.generation;try{let{value:l,error:s}=is(this.device,t);i.pipeline=l;let u=Promise.all([Sc(n.dependencies??[]),s]).then(async d=>{if(this.#i||i.generation!==o)return;let c=d.find(Boolean);if(c){let f=Zr(n.where,c,n.signature);i.failure=f,i.pipeline=void 0,i.pending?.reject(f),i.pending=void 0,await this.#t(f)}else i.validated=!0,i.pending?.resolve(l),i.pending=void 0});return i.validation=u,this.#s(u),l}catch(l){let s=Zr(n.where,l,n.signature);throw i.failure=s,i.pending?.reject(s),i.pending=void 0,s}}getAsync(a,t,n){this.#o(n.where);let r=this.#e.get(a);if(r?.pipeline)return r.validated?Promise.resolve(r.pipeline):(r.pending??=Z3(),r.pending.promise);if(r?.pending)return r.pending.promise;r={generation:0,pending:Z3()},this.#e.set(a,r);let i=r,o=i.pending,l=++i.generation,s,u;try{let c=is(this.device,t);s=c.value,u=c.error}catch(c){s=Promise.reject(c),u=Promise.resolve(null)}let d=Promise.all([s.then(c=>({value:c}),c=>({cause:c})),Sc(n.dependencies??[]),u]).then(([c,f,p])=>{if(this.#i||i.generation!==l)return;let h=f??p??("cause"in c?c.cause:void 0);h||"cause"in c?(i.failure=Zr(n.where,h,n.signature),o.reject(i.failure)):(i.pipeline=c.value,i.validated=!0,o.resolve(i.pipeline)),i.pending=void 0});return this.#s(d),o.promise}dispose(){if(!this.#i){this.#i=!0;for(let a of this.#e.values())a.pending?.reject(bh("gpu.dispose"));this.#e.clear(),this.#a.clear(),this.#n?.()}}#o(a){if(this.#i)throw bh(a)}#s(a){this.#a.add(a),a.then(()=>this.#a.delete(a),()=>this.#a.delete(a))}}});function xo(e){return e.service(k7,C7)}function C7(){let e=new Set,a=e4(),t=!1,n=!1,r={time:0,deltaTime:0,frameCount:0,advanceBy(i){r.deltaTime=i,r.time+=i,n=!0},tick(){if(t)throw Jd();t=!0;try{let i=e4();n?n=!1:(r.deltaTime=Math.max(0,(i-a)/1e3),r.time+=r.deltaTime),a=i,r.frameCount+=1;for(let o of[...e])o()}finally{t=!1}},onAdvance(i){return e.add(i),()=>{e.delete(i)}}};return r}function e4(){return globalThis.performance?.now?.()??Date.now()}var k7,Tc=w(()=>{lr();te();k7=Ft("frame-state")});function ps(e,a,t={}){let n=Be(e,"surface"),r=I7(n),i=r.get(a);if(i&&!i.disposed)throw zw(i.label);let o=new Ac(n.device,a,t,u=>{r.get(u.canvas)===u&&r.delete(u.canvas),l(),s()}),l=xo(n).onAdvance(()=>o.applyAutoResize()),s=n.own("resource",()=>o.dispose());return r.set(a,o),o}function I7(e){return e.service(P7,()=>new Map)}function t4(){return ms>0}function n4(){return u0>0}function r4(){u0+=1}function i4(){u0-=1}function gs(e){return e instanceof Ac}function E7(e){if(!(e===void 0||e===!1)){if(e===!0)return"depth24plus";if(M7.has(e))return e;throw Aw(e)}}function T7(e){if(e===void 0||e===!1)return 1;if(e===!0||e===4)return 4;throw Dw(e)}function l0(e){let a=[];for(let t of e)try{t.destroy()}catch(n){a.push(n)}if(a.length)throw a[0]}function A7(e){return typeof e.clientWidth=="number"}function D7(e,a,t,n){return a.size?_o(a.size):t?o4(e,n):_o(ii(e))}function o4(e,a){let t=e;return _o([Math.round(t.clientWidth*a),Math.round(t.clientHeight*a)])}function ii(e){let a=e;return[a.width,a.height]}function s0(e,a){let t=e;t.width=a[0],t.height=a[1]}function _o(e){return[Math.max(1,Math.floor(e[0])),Math.max(1,Math.floor(e[1]))]}function a4(e){let a=globalThis.devicePixelRatio??1;return Array.isArray(e)?Math.min(e[1],Math.max(e[0],a)):typeof e=="number"?e:a}function R7(){return globalThis.navigator?.gpu?.getPreferredCanvasFormat?.()??"bgra8unorm"}function z7(){let e=globalThis.GPUTextureUsage;return e?e.RENDER_ATTACHMENT|e.TEXTURE_BINDING|e.COPY_SRC:void 0}var P7,ms,u0,Ac,M7,Dc=w(()=>{yt();yo();te();Tc();Yr();bt();lr();P7=Ft("surfaces");ms=0,u0=0;Ac=class{device;canvas;options;unregister;[Ch]=!0;resourceIdentity=mn("render-target");label;context;autoResize;layoutBacked;format;#e;#a;#t;#n=new vt;#i=new Set;#o=new Set;#s;#u;#r;#l;#c=!1;#d=!1;constructor(a,t,n,r){this.device=a,this.canvas=t,this.options=n,this.unregister=r,this.label=n.label,this.#u=n.clearColor===void 0?ho:vo(n.clearColor,"surface.clearColor");let i=t.getContext("webgpu");if(!i)throw Rw();if(this.context=i,this.layoutBacked=A7(t),n.autoResize===!0&&!this.layoutBacked)throw Bw();this.autoResize=n.autoResize??(n.size?!1:this.layoutBacked),this.#s=a4(n.dpr),this.format=n.format??R7(),this.#a=E7(n.depth),this.#t=T7(n.msaa),this.#e=Object.freeze({colors:Object.freeze([this.format]),depth:this.#a,sampleCount:this.#t});let o=ii(t),l=D7(t,n,this.layoutBacked,this.#s);(n.size||this.layoutBacked)&&s0(t,l);try{i.configure({device:a.gpu,format:this.format,alphaMode:n.alphaMode??"premultiplied",colorSpace:n.colorSpace??"srgb",usage:z7()}),this.#r=this.#v(l),this.#l=Object.freeze([...l])}catch(s){try{i.unconfigure?.()}catch{}if(n.size||this.layoutBacked)try{s0(t,o)}catch{}throw s}}get gpu(){return this.context}get size(){return this.#m(),ii(this.canvas)}get texelSize(){let a=this.size;return[1/a[0],1/a[1]]}get color(){return this.#m(),new Ea(this.device,this.context.getCurrentTexture(),{kind:"2d",size:this.size,format:this.format,usage:["render_attachment","texture_binding","copy_src"],label:this.options.label?`${this.options.label}.color`:"surface.color"},"external")}get colors(){return[this.color]}get depth(){return this.#m(),this.#r.depth}get sampleCount(){return this.#m(),this.#t}get dpr(){return this.#s}get clearColor(){return ds(this.#u)}set clearColor(a){this.#u=vo(a,"surface.clearColor")}get disposed(){return this.#c}[Ph](){return this.#m(),this.#e}resize(a){if(this.#m(),this.#d)throw Fw(this.options.label);this.#f(_o(a),this.#s,!0)}applyAutoResize(){if(this.#c)return;if(this.autoResize&&this.layoutBacked){let t=a4(this.options.dpr),n=o4(this.canvas,t);this.#f(n,t,!0);return}let a=_o(ii(this.canvas));ri(this.#l,a)||this.#f(a,this.#s,!1)}onResize(a){this.#m(),this.#i.add(a);let t=this.#d;this.#d=!0,ms+=1;try{a(this.#g())}finally{ms-=1,this.#d=t}return()=>{this.#i.delete(a)}}onDestroy(a){return this.#m(),this.#n.onDestroy(this,a)}onTexturesRecreated(a){return this.#m(),this.#o.add(a),()=>{this.#o.delete(a)}}renderPassDescriptor(a={}){let{clear:t=[0,0,0,1],preserve:n,clearDepth:r,clearStencil:i,depthReadOnly:o}=a;this.#m();let l=_o(ii(this.canvas));ri(this.#l,l)||this.#f(l,this.#s,!1);let s=this.context.getCurrentTexture();return{colorAttachments:[Lc(s,this.#r.msaaColor,t,n)],depthStencilAttachment:this.#r.depth?kc(this.#r.depth,n,r,i,o):void 0}}dispose(){if(this.#c)return;this.#c=!0;try{this.context.unconfigure?.()}catch{}let a=[];try{this.unregister(this)}catch(t){a.push(t)}this.#i.clear(),this.#o.clear();try{this.#n.emit(this)}catch(t){a.push(t)}try{l0(this.#r.all)}catch(t){a.push(t)}if(a.length)throw a[0]}#f(a,t,n){let r=!ri(this.#l,a),i=!ri(ii(this.canvas),a);if(!r&&!i){this.#s=t;return}let o=Object.freeze([...a]),l=r?this.#v(o):this.#r,s=this.#r,u=n&&(i||r&&s.all.length>0),d=this.#d;this.#d=!0,ms+=1;try{i&&s0(this.canvas,o),this.#s=t,this.#l=o,this.#r=l;let c=[];try{this.#p()}catch(f){c.push(f)}if(u)try{this.#h()}catch(f){c.push(f)}if(r)try{l0(s.all)}catch(f){c.push(f)}if(c.length)throw c[0]}finally{ms-=1,this.#d=d}}#p(){let a=[];for(let t of[...this.#o])try{t()}catch(n){a.push(n)}if(a.length)throw a[0]}#h(){let a=this.#g(),t=[];for(let n of[...this.#i])try{n(a)}catch(r){t.push(r)}if(t.length)throw t[0]}#g(){let a=ii(this.canvas);return{width:a[0],height:a[1],dpr:this.#s,surface:this}}#m(){if(this.#c)throw Nw(this.options.label)}#v(a){let t=[],n=r=>{let i=this.device.createTexture(r);return t.push(i),i};try{let r=this.#t===4?n({kind:"2d",size:a,format:this.format,usage:["render_attachment"],sampleCount:4,label:this.options.label?`${this.options.label}.color.msaa`:"surface.color.msaa"}):void 0,i=this.#a?n({kind:"2d",size:a,format:this.#a,usage:["render_attachment","texture_binding"],sampleCount:this.#t,label:this.options.label?`${this.options.label}.depth`:"surface.depth"}):void 0;return{msaaColor:r,depth:i,all:t}}catch(r){try{l0(t)}catch{}throw r}}},M7=new Set(["depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8"])});function u4(e,a,t,n,r){let i=typeof t=="object"&&t!==null?t.buffer:void 0,o=l4(t)?t:l4(i)?i:void 0;if(!o)throw tr(e,`received ${s4(t)}; expected a StorageBuffer or { buffer, offset? }.`,a);Yl(o.buffer,a,r);let l=o===t?0:t.offset??0;if(typeof l!="number"||!Number.isInteger(l)||l<0)throw tr(e,`offset must be an integer >= 0; received ${s4(l)}.`,a);if(l%4!==0)throw tr(e,`offset must be a multiple of 4 (WebGPU requires "indirectOffset is a multiple of 4"); received ${l}.`,a);if(!o.buffer.options.usage.includes("indirect"))throw tr(e,`the buffer lacks the "indirect" usage (WebGPU requires "indirectBuffer.usage contains INDIRECT"); create it with storage(gpu, ${o.size}, { indirect: true }).`,a);let{bytes:s,args:u}=N7[n];if(l+s>o.size)throw tr(e,`${n} reads ${s} bytes (${u}) at offset ${l}, but offset + ${s} = ${l+s} exceeds the buffer size ${o.size}.`,a);return{buffer:o.gpu,offset:l}}function l4(e){return typeof e=="object"&&e!==null&&"gpu"in e&&"size"in e&&e.buffer instanceof ta}function s4(e){if(typeof e=="string")return`"${e}"`;try{return JSON.stringify(e)??String(e)}catch{return String(e)}}var N7,d4=w(()=>{pn();yt();te();N7={drawIndirect:{bytes:16,args:"4 u32 values: vertexCount, instanceCount, firstVertex, firstInstance"},drawIndexedIndirect:{bytes:20,args:"5 32-bit values: indexCount, instanceCount, firstIndex, baseVertex (signed), firstInstance"},dispatchWorkgroupsIndirect:{bytes:12,args:"3 u32 values: workgroupCountX, workgroupCountY, workgroupCountZ"}}});function c4(e){return e?.[wo]}function f4(e){return e?.[d0]}function m4(e){return typeof e?.[hs]=="function"?e:void 0}function p4(e){return e?.[B7]}var wo,d0,hs,B7,oi=w(()=>{wo=Symbol("vgpu.frame.drawable");d0=Symbol("vgpu.frame.bundle");hs=Symbol("vgpu.frame.passAttachment");B7=Symbol("vgpu.frame.compute")});function li(e,a){return So(Be(e,"sampler")).sampler(a)}function h4(e){let a=new Map,t=new WeakMap;return{sampler(n={}){let r=c0(n),i=a.get(r);return i||(i=e.gpu.createSampler(n),a.set(r,i),t.set(i,{kind:"sampler",id:g4++})),i},identity(n){let r=t.get(n);return r||(r={kind:"sampler",id:g4++},t.set(n,r)),r}}}function c0(e){if(e===null||typeof e!="object")return JSON.stringify(e);if(Array.isArray(e))return`[${e.map(c0).join(",")}]`;let a=e;return`{${Object.keys(a).sort().map(t=>`${JSON.stringify(t)}:${c0(a[t])}`).join(",")}}`}var g4,f0=w(()=>{bt();Rc();g4=1});function So(e){return e.service(F7,O7)}function O7(e){let a=e.device,t=sc(),n=fs(a,{errorSink:c=>e.reportError(c),registerSettledSource:c=>e.registerSettledSource(c)}),r=fs(a,{errorSink:c=>e.reportError(c),registerSettledSource:c=>e.registerSettledSource(c)}),i=new Set,o=e.registerSettledSource(()=>[...i]),l=(c,f)=>{let p=T3(c,f,h=>e.reportError(h));i.add(p),p.then(()=>i.delete(p),()=>i.delete(p))},s=Ic(a,l),u=Mc(a,l),d=h4(a);return e.own("service",()=>{i.clear(),o(),n.dispose(),r.dispose(),s.dispose(),u.dispose(),t.dispose()}),{binds:t,pipelines:n,computePipelines:r,shaderModules:s,pipelineLayouts:u,sampler:c=>d.sampler(c)}}var F7,Rc=w(()=>{ss();Jr();f0();Ec();lr();F7=Ft("render-service")});function y4(e){let a=vs;vs=!0;try{return[Fe(e,"shader",n=>{let r=ie(n,"functionExports","functionExports"),i=U7(O(n,"reflection","reflection"),"reflection");return Y7(i),{wgsl:Te(n,"wgsl","wgsl",!0),reflection:i,sourceChecksum:Te(n,"sourceChecksum","sourceChecksum"),producer:Te(n,"producer","producer"),...r.present?{functionExports:_a(r.value,"functionExports",Q7)}:{}}}),vs]}finally{vs=a}}function y0(e){try{return Object.isFrozen(e)}catch{return!1}}function b4(e){y0(e)||(vs=!1)}function U7(e,a){return Fe(e,a,t=>({bindings:_a(O(t,"bindings",`${a}.bindings`),`${a}.bindings`,G7),entryPoints:_a(O(t,"entryPoints",`${a}.entryPoints`),`${a}.entryPoints`,q7),overrides:_a(O(t,"overrides",`${a}.overrides`),`${a}.overrides`,W7),featuresRequired:_a(O(t,"featuresRequired",`${a}.featuresRequired`),`${a}.featuresRequired`,w4),aliases:_a(O(t,"aliases",`${a}.aliases`),`${a}.aliases`,j7),structs:_a(O(t,"structs",`${a}.structs`),`${a}.structs`,x4),hostShareableLayouts:_a(O(t,"hostShareableLayouts",`${a}.hostShareableLayouts`),`${a}.hostShareableLayouts`,Fc)}))}function G7(e,a){return Fe(e,a,t=>{let n=ie(t,"addressSpace",`${a}.addressSpace`),r=ie(t,"access",`${a}.access`),i=ie(t,"struct",`${a}.struct`),o=ie(t,"layout",`${a}.layout`),l=ie(t,"bindingLayout",`${a}.bindingLayout`);return{group:Ha(O(t,"group",`${a}.group`),`${a}.group`),binding:Ha(O(t,"binding",`${a}.binding`),`${a}.binding`),name:Te(t,"name",`${a}.name`),mangledName:Te(t,"mangledName",`${a}.mangledName`),type:st(O(t,"type",`${a}.type`),`${a}.type`),kind:na(O(t,"kind",`${a}.kind`),`${a}.kind`,["buffer","texture","sampler","externalTexture","unknown"]),...n.present?{addressSpace:na(n.value,`${a}.addressSpace`,["function","private","workgroup","uniform","storage","handle"])}:{},...r.present?{access:na(r.value,`${a}.access`,["read","write","read_write"])}:{},...i.present?{struct:x4(i.value,`${a}.struct`)}:{},...o.present?{layout:Fc(o.value,`${a}.layout`)}:{},...l.present?{bindingLayout:Z7(l.value,`${a}.bindingLayout`)}:{}}})}function q7(e,a){return Fe(e,a,t=>{let n=na(O(t,"stage",`${a}.stage`),`${a}.stage`,["vertex","fragment","compute"]),r=ie(t,"workgroupSize",`${a}.workgroupSize`),i=ie(t,"inputs",`${a}.inputs`);n==="vertex"&&!i.present&&I(`${a}.inputs`,"vertex entries require input metadata"),n!=="compute"&&r.present&&I(`${a}.workgroupSize`,"only compute entries may declare a workgroup size");let o=r.present?V7(r.value,`${a}.workgroupSize`):void 0;return n==="compute"&&o===void 0&&I(`${a}.workgroupSize`,"compute entries require workgroup metadata"),{name:Te(t,"name",`${a}.name`),mangledName:Te(t,"mangledName",`${a}.mangledName`),stage:n,...o?{workgroupSize:o}:{},bindings:_a(O(t,"bindings",`${a}.bindings`),`${a}.bindings`,h0),samplingPairs:_a(O(t,"samplingPairs",`${a}.samplingPairs`),`${a}.samplingPairs`,$7),...i.present?{inputs:_a(i.value,`${a}.inputs`,H7)}:{}}})}function V7(e,a){let t=_a(e,a,(n,r)=>n==="unresolved"?Number.NaN:t9(n,r));return t.length!==3&&I(a,"expected exactly three workgroup axes"),t}function H7(e,a){return Fe(e,a,t=>({name:Te(t,"name",`${a}.name`),location:Ha(O(t,"location",`${a}.location`),`${a}.location`),type:st(O(t,"type",`${a}.type`),`${a}.type`)}))}function h0(e,a){return Fe(e,a,t=>({group:Ha(O(t,"group",`${a}.group`),`${a}.group`),binding:Ha(O(t,"binding",`${a}.binding`),`${a}.binding`)}))}function $7(e,a){return Fe(e,a,t=>({texture:h0(O(t,"texture",`${a}.texture`),`${a}.texture`),sampler:h0(O(t,"sampler",`${a}.sampler`),`${a}.sampler`),mode:na(O(t,"mode",`${a}.mode`),`${a}.mode`,["filtering","comparison"])}))}function W7(e,a){return Fe(e,a,t=>{let n=ie(t,"id",`${a}.id`),r=ie(t,"defaultValue",`${a}.defaultValue`);return{name:Te(t,"name",`${a}.name`),mangledName:Te(t,"mangledName",`${a}.mangledName`),...n.present?{id:Ha(n.value,`${a}.id`)}:{},...r.present?{defaultValue:xt(r.value,`${a}.defaultValue`)}:{}}})}function j7(e,a){return Fe(e,a,t=>({name:Te(t,"name",`${a}.name`),mangledName:Te(t,"mangledName",`${a}.mangledName`),target:st(O(t,"target",`${a}.target`),`${a}.target`)}))}function x4(e,a){return Fe(e,a,t=>({name:Te(t,"name",`${a}.name`),mangledName:Te(t,"mangledName",`${a}.mangledName`),members:_a(O(t,"members",`${a}.members`),`${a}.members`,X7)}))}function X7(e,a){return Fe(e,a,t=>{let n=ie(t,"align",`${a}.align`),r=ie(t,"size",`${a}.size`);return{name:Te(t,"name",`${a}.name`),type:st(O(t,"type",`${a}.type`),`${a}.type`),...n.present?{align:Bc(n.value,`${a}.align`)}:{},...r.present?{size:Ha(r.value,`${a}.size`)}:{}}})}function Q7(e,a){return Fe(e,a,t=>({name:Te(t,"name",`${a}.name`),resolvedName:Te(t,"resolvedName",`${a}.resolvedName`),parameterNames:_a(O(t,"parameterNames",`${a}.parameterNames`),`${a}.parameterNames`,w4)}))}function st(e,a){return Fe(e,a,t=>{let n=xt(O(t,"kind",`${a}.kind`),`${a}.kind`);switch(n){case"scalar":return{kind:n,name:na(O(t,"name",`${a}.name`),`${a}.name`,["f32","f16","i32","u32","bool"])};case"atomic":return{kind:n,element:st(O(t,"element",`${a}.element`),`${a}.element`)};case"vector":return{kind:n,width:na(O(t,"width",`${a}.width`),`${a}.width`,[2,3,4]),element:st(O(t,"element",`${a}.element`),`${a}.element`)};case"matrix":return{kind:n,columns:na(O(t,"columns",`${a}.columns`),`${a}.columns`,[2,3,4]),rows:na(O(t,"rows",`${a}.rows`),`${a}.rows`,[2,3,4]),element:st(O(t,"element",`${a}.element`),`${a}.element`)};case"array":{let r=ie(t,"count",`${a}.count`),i=ie(t,"countExpression",`${a}.countExpression`);return{kind:n,element:st(O(t,"element",`${a}.element`),`${a}.element`),...r.present?{count:x0(r.value,`${a}.count`)}:{},...i.present?{countExpression:xt(i.value,`${a}.countExpression`)}:{}}}case"ptr":{let r=ie(t,"access",`${a}.access`);return{kind:n,addressSpace:xt(O(t,"addressSpace",`${a}.addressSpace`),`${a}.addressSpace`),element:st(O(t,"element",`${a}.element`),`${a}.element`),...r.present?{access:xt(r.value,`${a}.access`)}:{}}}case"sampler":return{kind:n,comparison:_0(O(t,"comparison",`${a}.comparison`),`${a}.comparison`)};case"texture":{let r=ie(t,"dimension",`${a}.dimension`),i=ie(t,"sampleType",`${a}.sampleType`),o=ie(t,"texelFormat",`${a}.texelFormat`),l=ie(t,"access",`${a}.access`);return{kind:n,textureKind:xt(O(t,"textureKind",`${a}.textureKind`),`${a}.textureKind`),...r.present?{dimension:na(r.value,`${a}.dimension`,["1d","2d","2d_array","3d","cube","cube_array","multisampled_2d","depth_2d","depth_2d_array","depth_cube","depth_cube_array","depth_multisampled_2d"])}:{},...i.present?{sampleType:st(i.value,`${a}.sampleType`)}:{},...o.present?{texelFormat:xt(o.value,`${a}.texelFormat`)}:{},...l.present?{access:na(l.value,`${a}.access`,["read","write","read_write"])}:{}}}case"identifier":{let r=ie(t,"mangledName",`${a}.mangledName`);return{kind:n,name:Te(t,"name",`${a}.name`),...r.present?{mangledName:xt(r.value,`${a}.mangledName`)}:{}}}default:return I(`${a}.kind`,`unknown WGSL type '${n}'`)}})}function Fc(e,a){return Fe(e,a,t=>{let n=ie(t,"size",`${a}.size`),r=ie(t,"stride",`${a}.stride`),i=ie(t,"members",`${a}.members`),o=ie(t,"element",`${a}.element`),l=ie(t,"runtimeSized",`${a}.runtimeSized`),s={name:Te(t,"name",`${a}.name`),mangledName:Te(t,"mangledName",`${a}.mangledName`),layoutMode:na(O(t,"layoutMode",`${a}.layoutMode`),`${a}.layoutMode`,["wgsl-host-shareable-v1"]),type:st(O(t,"type",`${a}.type`),`${a}.type`),align:Bc(O(t,"align",`${a}.align`),`${a}.align`),...n.present?{size:Ha(n.value,`${a}.size`)}:{},...r.present?{stride:x0(r.value,`${a}.stride`)}:{},...i.present?{members:_a(i.value,`${a}.members`,K7)}:{},...o.present?{element:Fc(o.value,`${a}.element`)}:{},...l.present?{runtimeSized:_0(l.value,`${a}.runtimeSized`)}:{}};return J7(s,a),s})}function K7(e,a){return Fe(e,a,t=>{let n=ie(t,"size",`${a}.size`),r=ie(t,"explicitAlign",`${a}.explicitAlign`),i=ie(t,"explicitSize",`${a}.explicitSize`);return{name:Te(t,"name",`${a}.name`),offset:Ha(O(t,"offset",`${a}.offset`),`${a}.offset`),align:Bc(O(t,"align",`${a}.align`),`${a}.align`),...n.present?{size:Ha(n.value,`${a}.size`)}:{},type:st(O(t,"type",`${a}.type`),`${a}.type`),layout:Fc(O(t,"layout",`${a}.layout`),`${a}.layout`),...r.present?{explicitAlign:Bc(r.value,`${a}.explicitAlign`)}:{},...i.present?{explicitSize:Ha(i.value,`${a}.explicitSize`)}:{}}})}function Z7(e,a){return Fe(e,a,t=>{let n=xt(O(t,"kind",`${a}.kind`),`${a}.kind`);switch(n){case"buffer":return{kind:n,buffer:Fe(O(t,"buffer",`${a}.buffer`),`${a}.buffer`,r=>{let i=ie(r,"minBindingSize",`${a}.buffer.minBindingSize`);return O(r,"hasDynamicOffset",`${a}.buffer.hasDynamicOffset`)!==!1&&I(`${a}.buffer.hasDynamicOffset`,"prepared layouts require false"),{type:na(O(r,"type",`${a}.buffer.type`),`${a}.buffer.type`,["uniform","storage","read-only-storage"]),hasDynamicOffset:!1,...i.present?{minBindingSize:Ha(i.value,`${a}.buffer.minBindingSize`)}:{}}})};case"sampler":return{kind:n,sampler:Fe(O(t,"sampler",`${a}.sampler`),`${a}.sampler`,r=>({type:na(O(r,"type",`${a}.sampler.type`),`${a}.sampler.type`,["filtering","non-filtering","comparison"])}))};case"texture":return{kind:n,texture:Fe(O(t,"texture",`${a}.texture`),`${a}.texture`,r=>({sampleType:na(O(r,"sampleType",`${a}.texture.sampleType`),`${a}.texture.sampleType`,["float","unfilterable-float","depth","sint","uint"]),viewDimension:na(O(r,"viewDimension",`${a}.texture.viewDimension`),`${a}.texture.viewDimension`,["1d","2d","2d-array","cube","cube-array","3d"]),multisampled:_0(O(r,"multisampled",`${a}.texture.multisampled`),`${a}.texture.multisampled`)}))};case"storageTexture":return{kind:n,storageTexture:Fe(O(t,"storageTexture",`${a}.storageTexture`),`${a}.storageTexture`,r=>({access:na(O(r,"access",`${a}.storageTexture.access`),`${a}.storageTexture.access`,["write-only","read-only","read-write"]),format:Te(r,"format",`${a}.storageTexture.format`),viewDimension:na(O(r,"viewDimension",`${a}.storageTexture.viewDimension`),`${a}.storageTexture.viewDimension`,["1d","2d","2d-array","cube","cube-array","3d"])}))};case"externalTexture":return{kind:n,externalTexture:Fe(O(t,"externalTexture",`${a}.externalTexture`),`${a}.externalTexture`,()=>({}))};default:return I(`${a}.kind`,`unknown binding layout '${n}'`)}})}function Y7(e){let a=new Map;for(let[i,o]of e.bindings.entries()){let l=Nc(o);if(a.has(l)&&I(`reflection.bindings[${i}]`,`duplicate binding coordinate ${l}`),a.set(l,o),o.kind==="buffer"){let s=`reflection.bindings[${i}]`,u=o.bindingLayout;u?.kind!=="buffer"&&I(`${s}.bindingLayout`,"does not match binding kind 'buffer'"),o.addressSpace!=="uniform"&&o.addressSpace!=="storage"&&I(`${s}.addressSpace`,"buffer bindings require a uniform or storage address space"),o.layout||I(`${s}.layout`,"buffer bindings require host-shareable packing metadata");let d=o.addressSpace==="uniform"?"uniform":o.access==="read"?"read-only-storage":"storage";u.buffer.type!==d&&I(`${s}.bindingLayout.buffer.type`,`does not match ${o.addressSpace}${o.access?`/${o.access}`:""} buffer metadata`)}else{let s=o.kind==="sampler"?"sampler":o.kind==="externalTexture"?"externalTexture":void 0;s&&o.bindingLayout?.kind!==s&&I(`reflection.bindings[${i}].bindingLayout`,`does not match binding kind '${o.kind}'`),o.kind==="texture"&&o.bindingLayout&&o.bindingLayout.kind!=="texture"&&o.bindingLayout.kind!=="storageTexture"&&I(`reflection.bindings[${i}].bindingLayout`,"does not describe a texture binding")}}g0(e.structs,"reflection.structs"),g0(e.aliases,"reflection.aliases"),g0(e.overrides,"reflection.overrides"),a9(e.featuresRequired,"reflection.featuresRequired");let t=new Set;for(let[i,o]of e.entryPoints.entries()){t.has(o.name)&&I(`reflection.entryPoints[${i}].name`,`duplicate entry identity '${o.name}'`),t.add(o.name);let l=new Set;for(let[d,c]of(o.bindings??[]).entries()){let f=Nc(c);a.has(f)||I(`reflection.entryPoints[${i}].bindings[${d}]`,`dangling binding reference ${f}`),l.has(f)&&I(`reflection.entryPoints[${i}].bindings[${d}]`,`duplicate binding reference ${f}`),l.add(f)}let s=new Set;for(let[d,c]of(o.inputs??[]).entries())s.has(c.location)&&I(`reflection.entryPoints[${i}].inputs[${d}].location`,`duplicate vertex input location ${c.location}`),s.add(c.location);let u=new Set;for(let[d,c]of(o.samplingPairs??[]).entries()){let f=Nc(c.texture),p=Nc(c.sampler),h=a.get(f),y=a.get(p);(!l.has(f)||!h)&&I(`reflection.entryPoints[${i}].samplingPairs[${d}].texture`,`dangling or inactive texture reference ${f}`),(!l.has(p)||!y)&&I(`reflection.entryPoints[${i}].samplingPairs[${d}].sampler`,`dangling or inactive sampler reference ${p}`),h.bindingLayout?.kind!=="texture"&&h.bindingLayout?.kind!=="externalTexture"&&I(`reflection.entryPoints[${i}].samplingPairs[${d}].texture`,"reference is not a sampled texture"),y.bindingLayout?.kind!=="sampler"&&I(`reflection.entryPoints[${i}].samplingPairs[${d}].sampler`,"reference is not a sampler"),c.mode==="comparison"!=(y.bindingLayout.sampler.type==="comparison")&&I(`reflection.entryPoints[${i}].samplingPairs[${d}].mode`,"does not match the referenced sampler type");let _=`${f}|${p}|${c.mode}`;u.has(_)&&I(`reflection.entryPoints[${i}].samplingPairs[${d}]`,"duplicate sampling relationship"),u.add(_)}}let n=new Map;for(let i of e.structs)n.set(i.name,i),n.set(i.mangledName,i);let r=new Map;for(let i of e.aliases)r.set(i.name,i),r.set(i.mangledName,i);e9(e,(i,o)=>{i.kind==="identifier"&&!n.has(i.mangledName??i.name)&&!r.has(i.mangledName??i.name)&&I(o,`unknown type reference '${i.mangledName??i.name}'`)});for(let[i,o]of e.bindings.entries()){let l=`reflection.bindings[${i}]`,s=Lo(o.type,n,r,new Set,`${l}.type`);if(o.struct){let u=n.get(o.struct.mangledName)??n.get(o.struct.name);(!u||!Ut(u,o.struct))&&I(`${l}.struct`,"does not match a canonical reflected struct");let d=s.kind==="identifier"?n.get(s.mangledName??s.name):void 0;(!d||!Ut(d,o.struct))&&I(`${l}.struct`,"does not match the alias-resolved binding type")}if(o.layout){(o.layout.name!==o.name||o.layout.mangledName!==o.mangledName)&&I(`${l}.layout`,"does not belong to the binding identity");let u=e.hostShareableLayouts.find(d=>d.name===o.layout.name&&d.mangledName===o.layout.mangledName);(!u||!Ut(u,o.layout))&&I(`${l}.layout`,"does not match a canonical host-shareable layout"),Ut(s,o.layout.type)||I(`${l}.layout.type`,"does not match the alias-resolved binding type"),o.bindingLayout?.kind==="buffer"&&o.bindingLayout.buffer.minBindingSize!==o.layout.size&&I(`${l}.bindingLayout.buffer.minBindingSize`,"does not match the host-shareable layout size")}}e.hostShareableLayouts.forEach((i,o)=>v0(i,`reflection.hostShareableLayouts[${o}]`,n,r))}function J7(e,a){let t=e.element!==void 0||e.stride!==void 0||e.members!==void 0;switch(e.stride!==void 0&&(e.element||I(`${a}.element`,"stride requires element metadata"),e.stride%e.element.align!==0&&I(`${a}.stride`,"must be aligned to the element alignment"),e.element.size!==void 0&&e.stride<e.element.size&&I(`${a}.stride`,"must not be smaller than the element size")),e.runtimeSized&&(e.type.kind!=="array"||e.type.count!==void 0||e.size!==void 0||!e.element||e.stride===void 0)&&I(`${a}.runtimeSized`,"is inconsistent with runtime-sized array metadata"),(e.type.kind==="array"||e.type.kind==="matrix")&&((!e.element||e.stride===void 0)&&I(a,`${e.type.kind} layout requires element and stride metadata`),e.type.kind==="array"&&e.type.count!==void 0&&e.size!==e.stride*e.type.count&&I(`${a}.size`,"does not match array count and stride")),e.type.kind){case"scalar":{e.type.name==="bool"&&I(`${a}.type`,"bool is not host-shareable");let i=e.type.name==="f16"?2:4;p0(e,a,i,i,t);break}case"atomic":(e.type.element.kind!=="scalar"||e.type.element.name!=="i32"&&e.type.element.name!=="u32")&&I(`${a}.type.element`,"atomic layout requires i32 or u32 scalar storage"),p0(e,a,4,4,t);break;case"vector":{let i=e.type.element;(i.kind!=="scalar"||i.name==="bool")&&I(`${a}.type.element`,"vector layout requires a numeric scalar");let o=i.name==="f16"?2:4;p0(e,a,e.type.width===2?o*2:o*4,o*e.type.width,t);break}case"matrix":{let i=e.type.element;(i.kind!=="scalar"||i.name!=="f32"&&i.name!=="f16")&&I(`${a}.type.element`,"matrix layout requires an f32 or f16 scalar"),(!e.element||e.element.type.kind!=="vector"||e.element.type.width!==e.type.rows||!Ut(e.element.type.element,i))&&I(`${a}.element.type`,"does not match the matrix column vector");let o=zc(e.element.align,v4(e.element,`${a}.element`));e.align!==e.element.align&&I(`${a}.align`,"does not match the matrix column alignment"),e.stride!==o&&I(`${a}.stride`,"does not match the matrix column stride"),e.size!==o*e.type.columns&&I(`${a}.size`,"does not match matrix columns and stride"),e.members&&I(`${a}.members`,"matrix layouts cannot contain struct members");break}case"array":{(!e.element||!Ut(e.element.type,e.type.element))&&I(`${a}.element.type`,"does not match the array element type");let i=zc(e.element.align,v4(e.element,`${a}.element`));e.align!==e.element.align&&I(`${a}.align`,"does not match the array element alignment"),e.stride!==i&&I(`${a}.stride`,"does not match the array element stride"),e.runtimeSized!==(e.type.count===void 0)&&I(`${a}.runtimeSized`,"does not match the array count"),e.members&&I(`${a}.members`,"array layouts cannot contain struct members");break}case"identifier":(!e.members||e.element||e.stride!==void 0||e.runtimeSized!==void 0)&&I(a,"struct layout shape is incomplete or contains array metadata");break;default:I(`${a}.type`,`type '${e.type.kind}' cannot have a host-shareable layout`)}if(!e.members)return;let n=0,r=1;for(let[i,o]of e.members.entries()){let l=`${a}.members[${i}]`,s=Math.max(o.layout.align,o.explicitAlign??1),u=Math.max(o.layout.size??0,o.explicitSize??0);o.align!==s&&I(`${l}.align`,"does not match intrinsic/explicit alignment"),o.size!==u&&I(`${l}.size`,"does not match intrinsic/explicit size");let d=zc(o.align,n);o.offset!==d&&I(`${l}.offset`,"does not match the aligned preceding bound"),n=o.offset+(o.size??0),o.layout.runtimeSized&&i!==e.members.length-1&&I(l,"runtime-sized arrays must be the final member"),r=Math.max(r,o.align)}e.align!==r&&I(`${a}.align`,"does not match the maximum member alignment"),e.size!==zc(r,n)&&I(`${a}.size`,"does not match the rounded containing bound")}function v0(e,a,t,n){let r=Lo(e.type,t,n,new Set,`${a}.type`);if(r.kind==="identifier"){let i=t.get(r.mangledName??r.name);i||I(`${a}.type`,`unknown struct '${r.mangledName??r.name}'`),(!e.members||e.members.length!==i.members.length)&&I(`${a}.members`,"does not match the canonical struct member count");for(let o=0;o<i.members.length;o++){let l=i.members[o],s=e.members[o];(s.name!==l.name||!Ut(s.type,l.type))&&I(`${a}.members[${o}]`,"does not match the canonical struct member"),s.explicitAlign!==l.align&&I(`${a}.members[${o}].explicitAlign`,"does not match the canonical struct member align attribute"),s.explicitSize!==l.size&&I(`${a}.members[${o}].explicitSize`,"does not match the canonical struct member size attribute");let u=Lo(l.type,t,n,new Set,`${a}.members[${o}].type`);Ut(u,s.layout.type)||I(`${a}.members[${o}].layout.type`,"does not match the resolved member type")}}e.members?.forEach((i,o)=>v0(i.layout,`${a}.members[${o}].layout`,t,n)),e.element&&v0(e.element,`${a}.element`,t,n)}function Lo(e,a,t,n,r){switch(e.kind){case"identifier":{let i=e.mangledName??e.name;if(a.has(i))return e;let o=t.get(i);o||I(r,`unknown type reference '${i}'`),n.has(i)&&I(r,`cyclic alias reference '${i}'`),n.add(i);try{return Lo(o.target,a,t,n,r)}finally{n.delete(i)}}case"array":case"atomic":case"vector":case"matrix":case"ptr":return{...e,element:Lo(e.element,a,t,n,`${r}.element`)};case"texture":return{...e,...e.sampleType?{sampleType:Lo(e.sampleType,a,t,n,`${r}.sampleType`)}:{}};default:return e}}function p0(e,a,t,n,r){e.align!==t&&I(`${a}.align`,`expected intrinsic alignment ${t}`),e.size!==n&&I(`${a}.size`,`expected intrinsic size ${n}`),(r||e.runtimeSized!==void 0)&&I(a,"leaf layout contains composite metadata")}function v4(e,a){return e.size===void 0&&I(`${a}.size`,"element layout must have a fixed size"),e.size}function zc(e,a){return Math.ceil(a/e)*e}function e9(e,a){let t=(r,i)=>{a(r,i),"element"in r&&t(r.element,`${i}.element`),r.kind==="texture"&&r.sampleType&&t(r.sampleType,`${i}.sampleType`)};e.bindings.forEach((r,i)=>t(r.type,`reflection.bindings[${i}].type`)),e.entryPoints.forEach((r,i)=>r.inputs?.forEach((o,l)=>t(o.type,`reflection.entryPoints[${i}].inputs[${l}].type`))),e.aliases.forEach((r,i)=>t(r.target,`reflection.aliases[${i}].target`)),e.structs.forEach((r,i)=>r.members.forEach((o,l)=>t(o.type,`reflection.structs[${i}].members[${l}].type`)));let n=(r,i)=>{t(r.type,`${i}.type`),r.members?.forEach((o,l)=>{t(o.type,`${i}.members[${l}].type`),n(o.layout,`${i}.members[${l}].layout`)}),r.element&&n(r.element,`${i}.element`)};e.hostShareableLayouts.forEach((r,i)=>n(r,`reflection.hostShareableLayouts[${i}]`))}function g0(e,a){let t=new Set,n=new Set;for(let[r,i]of e.entries())t.has(i.name)&&I(`${a}[${r}].name`,`duplicate identity '${i.name}'`),n.has(i.mangledName)&&I(`${a}[${r}].mangledName`,`duplicate identity '${i.mangledName}'`),t.add(i.name),n.add(i.mangledName)}function a9(e,a){let t=new Set;for(let[n,r]of e.entries())t.has(r)&&I(`${a}[${n}]`,`duplicate value '${r}'`),t.add(r)}function Nc(e){return`${e.group}:${e.binding}`}function Ut(e,a){if(Object.is(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;if(Array.isArray(e)||Array.isArray(a))return Array.isArray(e)&&Array.isArray(a)&&e.length===a.length&&e.every((r,i)=>Ut(r,a[i]));let t=Object.entries(e),n=Object.entries(a);return t.length===n.length&&t.every(([r,i])=>Object.hasOwn(a,r)&&Ut(i,a[r]))}function _a(e,a,t){return Array.isArray(e)||I(a,"expected an array"),b4(e),_4(e,a,()=>{let n=[];for(let r=0;r<e.length;r++){let i=b0(e,String(r),`${a}[${r}]`);i||I(`${a}[${r}]`,"sparse arrays are not allowed"),"value"in i||I(`${a}[${r}]`,"accessor array elements are not allowed"),n.push(t(i.value,`${a}[${r}]`))}return n})}function Fe(e,a,t){(typeof e!="object"||e===null||Array.isArray(e))&&I(a,"expected a plain data object"),b4(e);let n;try{n=Object.getPrototypeOf(e)}catch{return I(a,"could not inspect object prototype")}return n!==Object.prototype&&n!==null&&I(a,"expected a plain data object"),_4(e,a,()=>t(e))}function _4(e,a,t){m0.has(e)&&I(a,"cyclic metadata is not allowed"),m0.add(e);try{return t()}finally{m0.delete(e)}}function O(e,a,t){let n=b0(e,a,t);return n||I(t,"missing required own data property"),"value"in n||I(t,"accessor properties are not allowed"),n.value===void 0&&I(t,"undefined is not JSON-compatible"),n.value}function ie(e,a,t){let n=b0(e,a,t);return n?("value"in n||I(t,"accessor properties are not allowed"),n.value===void 0&&I(t,"optional undefined properties must be omitted"),{present:!0,value:n.value}):{present:!1}}function b0(e,a,t){try{return Object.getOwnPropertyDescriptor(e,a)}catch{return I(t,"could not read its own property descriptor")}}function Te(e,a,t,n=!1){let r=O(e,a,t);return n&&typeof r=="string"?r:xt(r,t)}function w4(e,a){return xt(e,a)}function xt(e,a){return(typeof e!="string"||e.length===0)&&I(a,"expected a nonempty string"),e}function t9(e,a){return(typeof e!="number"||!Number.isFinite(e))&&I(a,"expected a finite number or 'unresolved'"),e}function Ha(e,a){return(typeof e!="number"||!Number.isSafeInteger(e)||e<0)&&I(a,"expected a non-negative safe integer"),e}function x0(e,a){let t=Ha(e,a);return t===0&&I(a,"expected a positive integer"),t}function Bc(e,a){let t=x0(e,a);return Number.isInteger(Math.log2(t))||I(a,"expected a positive power of two"),t}function _0(e,a){return typeof e!="boolean"&&I(a,"expected a boolean"),e}function na(e,a,t){return t.includes(e)||I(a,`expected one of ${t.map(String).join(", ")}`),e}function I(e,a){throw Bt(e,a)}var m0,vs,S4=w(()=>{te();m0=new WeakSet,vs=!0});function k4(e){let a=n9;for(let t=0;t<e.length;t++){let n=e.charCodeAt(t);a=L4(a,n&255),a=L4(a,n>>>8)}return`fnv1a64-utf16le-v1:${a.toString(16).padStart(16,"0")}`}function L4(e,a){return(e^BigInt(a))*r9&i9}var n9,r9,i9,C4=w(()=>{n9=0xcbf29ce484222325n,r9=0x100000001b3n,i9=0xffffffffffffffffn});function Oc(e){if(typeof e=="string")throw _h();if(typeof e!="object"||e===null||Array.isArray(e))throw Bt("shader","expected a prepared ShaderSource object");let a=P4.get(e);if(a?.snapshot)return a.snapshot;let t=y0(e),n=o9(e,"version");if(n===1)throw _h();if(typeof n=="number"&&Number.isInteger(n)&&n!==2)throw Hw(n,l9(e,"producer"));if(n!==2)throw Bt("version","expected integer artifact version 2");let[r,i]=y4(e);if(!/^fnv1a64-utf16le-v1:[0-9a-f]{16}$/.test(r.sourceChecksum))throw Bt("sourceChecksum","expected fnv1a64-utf16le-v1 followed by 16 lowercase hexadecimal digits");if(a?.wgsl!==r.wgsl&&P4.set(e,a={wgsl:r.wgsl,checksum:k4(r.wgsl)}),r.sourceChecksum!==a.checksum)throw Bt("sourceChecksum","checksum does not match wgsl");let o=I4({wgsl:r.wgsl,reflection:r.reflection,...r.functionExports!==void 0?{functionExports:r.functionExports}:{}});return t&&i&&(a.snapshot=o),o}function o9(e,a){let t;try{t=Object.getOwnPropertyDescriptor(e,a)}catch{throw Bt(a,"could not read its own property descriptor")}if(!t)throw Bt(a,"missing required own data property");if(!("value"in t))throw Bt(a,"accessor properties are not allowed");return t.value}function l9(e,a){let t;try{t=Object.getOwnPropertyDescriptor(e,a)}catch{return}return t&&"value"in t&&typeof t.value=="string"&&t.value.length>0?t.value:void 0}function I4(e){if(typeof e!="object"||e===null||Object.isFrozen(e))return e;for(let a of Object.values(e))I4(a);return Object.freeze(e)}var P4,w0=w(()=>{te();S4();C4();P4=new WeakMap});function Oe(e,a){let t=Be(e,"draw"),n=So(t),r=Oc(a.shader),{shader:i,...o}=a;return new ys(t.device,r,o,n.binds,void 0,n.pipelines,n.shaderModules,n.pipelineLayouts,l=>t.reportError(l),l=>{t.trackDelivery(l)})}function u9(e,a,t,n,r){let i=e.limits;for(let[o,l,s]of[["vertex",1,"maxStorageBuffersInVertexStage"],["fragment",2,"maxStorageBuffersInFragmentStage"]]){let u=n.find(f=>f.stage===o);if(!u)continue;let d=t.filter(f=>f.bindingLayout?.kind==="buffer"&&f.bindingLayout.buffer.type!=="uniform"&&r(f)&l),c=i[s]??i.maxStorageBuffersPerShaderStage;if(c!==void 0&&d.length>c)throw uw(a,o,u.name,d.length,c,d)}}function c9(e,a){return e.colors.map((t,n)=>{let r=a.colorStates?.[n],i=r?.blendState??a.blendState,o=r?.writeMask??a.writeMask,l={format:t};return i&&(l.blend=i),o!==void 0&&(l.writeMask=o),l})}function f9(e,a,t,n){fr(e,"DrawOptions.instances",t.instances),fr(e,"DrawOptions.vertices",t.vertices),fr(e,"DrawOptions.firstInstance",t.firstInstance),fr(e,"DrawCallOptions.instances",n.instances),cr(e,"DrawCallOptions.vertices",n.vertices),cr(e,"DrawCallOptions.indices",n.indices),cr(e,"DrawCallOptions.firstVertex",n.firstVertex),cr(e,"DrawCallOptions.firstIndex",n.firstIndex),cr(e,"DrawCallOptions.baseVertex",n.baseVertex),fr(e,"DrawCallOptions.firstInstance",n.firstInstance),fr(e,"GeometryLike.vertexCount",a?.vertexCount),fr(e,"GeometryLike.indexCount",a?.indexCount),fr(e,"GeometryLike.instanceCount",a?.instanceCount),cr(e,"GeometryLike.firstVertex",a?.firstVertex),cr(e,"GeometryLike.firstIndex",a?.firstIndex),cr(e,"GeometryLike.baseVertex",a?.baseVertex);let r=!!a?.indexBuffer,o=a?.geometry??(a&&gn in a?a:void 0),l=n.firstVertex??a?.firstVertex??0,s=n.vertices??a?.vertexCount??t.vertices??3,u=n.firstIndex??a?.firstIndex??0,d=n.indices??a?.indexCount??0,c=n.baseVertex??a?.baseVertex??0;if(r)M4(e,"index",u,d,o?.indexCount);else if(n.indices!==void 0||n.firstIndex!==void 0||n.baseVertex!==void 0)throw ir(`${e}.draw`,"Index range needs an indexed geometry.");return r||M4(e,"vertex",l,s,o?.vertexCount),{instanceCount:n.instances??t.instances??a?.instanceCount??1,firstInstance:n.firstInstance??t.firstInstance??0,vertexCount:s,firstVertex:l,indexCount:d,firstIndex:u,baseVertex:c}}function m9(e,a){let t=nc(e),n=t??e,r=!t&&dr(e),i=n.colors;if(!Array.isArray(i)||i.length!==a.colors.length)return!1;for(let o=0;o<i.length;o++)if((r?i[o]?.format:i[o])!==a.colors[o])return!1;return(r?n.depth?.format:n.depth)===a.depth&&(r?n.sampleCount:n.sampleCount??1)===a.sampleCount}function Gc(e){let a=e?.topology??"triangle-list";return e?.stripIndexFormat??(a.endsWith("strip")?e?.indexFormat:void 0)}function p9(e,a,t,n){let r=e?.topology??"triangle-list",i=Gc(e),o=i?{topology:r,stripIndexFormat:i}:{topology:r};return a!==void 0&&(o.cullMode=a),t!==void 0&&(o.frontFace=t),n&&(o.unclippedDepth=!0),o}function M4(e,a,t,n,r){if(!(r===void 0||t+n<=r))throw ir(`${e}.draw`,`${a} range [${t}, ${t+n}) exceeds parent geometry ${a} count ${r}.`)}function cr(e,a,t){if(!(t===void 0||Number.isInteger(t)&&t>=0))throw ir(`${e}.draw`,`${a} must be an integer >= 0; received ${String(t)}.`)}function fr(e,a,t){if(t!==void 0&&!(Number.isInteger(t)&&t>=0))throw new k({code:"VGPU-R1-DRAW-COUNT",message:`${a} of '${e}' must be an integer >= 0; received ${String(t)}. Use 0 only when you want to issue a valid draw with no vertices/instances.`,where:`${e}.draw`})}function g9(e,a){let t=a.blend===void 0?void 0:O4(e,a.blend),n=a.writeMask===void 0?void 0:q4(e,a.writeMask),r=a.colors===void 0?void 0:h9(e,a.colors),i=r?`${B4(t,n)}@${r.map(N9).join("@")}`:t||n!==void 0?B4(t,n):void 0;return{blendState:t,writeMask:n,colorStates:r,fragmentKey:i}}function h9(e,a){if(!Array.isArray(a))throw Kd(e,`colors must be an array; received ${Ce(a)}.`);return a.map((t,n)=>{if(t==null)return null;if(typeof t!="object"||Array.isArray(t))throw Kd(e,`colors[${n}] must be null or { blend?, writeMask? }; received ${Ce(t)}.`);let r=t.blend===void 0?void 0:O4(`${e}.colors[${n}]`,t.blend),i=t.writeMask===void 0?void 0:q4(`${e}.colors[${n}]`,t.writeMask);return!r&&i===void 0?null:{blendState:r,writeMask:i}})}function O4(e,a){if(a==="alpha")return Uc({src:"src-alpha",dst:"one-minus-src-alpha"},{src:"one",dst:"one-minus-src-alpha"});if(a==="premultiplied")return Uc({src:"one",dst:"one-minus-src-alpha"},{src:"one",dst:"one-minus-src-alpha"});if(a==="additive")return Uc({src:"one",dst:"one"},{src:"one",dst:"one"});if(typeof a!="object"||a===null||!E4(a.color))throw sh(e,a);let t=a.color,n=a.alpha;if(n!==void 0&&!E4(n))throw sh(e,a);return Uc(t,n??t)}function E4(e){return typeof e=="object"&&e!==null&&typeof e.src=="string"&&typeof e.dst=="string"}function Uc(e,a){return{color:T4(e),alpha:T4(a)}}function T4(e){return{srcFactor:e.src,dstFactor:e.dst,operation:e.op??"add"}}function v9(e,a,t){if(a.blendConstant===void 0)return{};let n=a.blendConstant;if(!Array.isArray(n)||n.length!==4||n.some(r=>typeof r!="number"||!Number.isFinite(r)))throw uh(e,`received ${Ce(n)}; expected [r, g, b, a] finite numbers.`);if(!y9(t).some(r=>r&&b9(r)))throw uh(e,`no color target's effective blend uses a "constant"/"one-minus-constant" factor (colors[i].blend replaces the top-level blend for that target), so blendConstant would have no effect.`);return{blendConstant:{r:n[0],g:n[1],b:n[2],a:n[3]}}}function y9(e){return e.colorStates?e.colorStates.map(a=>a?.blendState??e.blendState):[e.blendState]}function b9(e){return[e.color.srcFactor,e.color.dstFactor,e.alpha.srcFactor,e.alpha.dstFactor].some(a=>a==="constant"||a==="one-minus-constant")}function x9(e,a){if(a===void 0)return{};if(typeof a!="object"||a===null||Array.isArray(a))throw ar(e,`received ${Ce(a)}; expected { vertex?, fragment? } entry point names.`);return a}function _9(e,a){return`en~${e?.name??""}~${a?.name??""}`}function A4(e){return e.vertexShaderModule===e.fragmentShaderModule?[e.vertexShaderModule,e.pipelineLayout]:[e.vertexShaderModule,e.fragmentShaderModule,e.pipelineLayout]}function w9(e,a,t){let n=t.cull===void 0?void 0:L9(a,t.cull),r=t.frontFace===void 0?void 0:k9(a,t.frontFace),i=t.unclippedDepth===void 0?void 0:S9(e,a,t.unclippedDepth);return{cullMode:n,frontFace:r,unclippedDepth:i}}function S9(e,a,t){if(typeof t!="boolean")throw mh(a,`received ${Ce(t)}; expected a boolean.`);if(t){if(!e.features.has("depth-clip-control"))throw mh(a,'the device lacks the "depth-clip-control" feature; request it at init: init({ requiredFeatures: ["depth-clip-control"] }) on an adapter that supports it.');return!0}}function L9(e,a){if(a==="none"||a==="front"||a==="back")return a;throw gw(e,a)}function k9(e,a){if(a==="ccw"||a==="cw")return a;throw hw(e,a)}function C9(e,a){if(e.depth)return{format:e.depth,...a.depthState??U4,...a.stencilState??{}}}function P9(e,a,t){if(t.depth===void 0)return{};let n=I9(e,a,t.depth,t.geometry?.topology??"triangle-list");return{depthState:n,depthKey:M9(n)}}function I9(e,a,t,n){if(t===!1)return{depthWriteEnabled:!1,depthCompare:"always"};if(typeof t!="object"||t===null)throw Rt(a,`received ${Ce(t)}.`);if(t.write!==void 0&&typeof t.write!="boolean")throw Rt(a,`write must be a boolean; received ${Ce(t.write)}.`);if(t.compare!==void 0&&!G4.includes(t.compare))throw Rt(a,`compare must be a GPUCompareFunction; received ${Ce(t.compare)}.`);if(t.bias!==void 0&&!Number.isInteger(t.bias))throw Rt(a,`bias must be an integer (WebGPU depthBias is i32); received ${Ce(t.bias)}.`);if(t.bias!==void 0&&(t.bias<D4||t.bias>R4))throw Rt(a,`bias must fit in the i32 range [${D4}, ${R4}] (WebGPU depthBias is i32); received ${Ce(t.bias)}.`);if(t.biasSlopeScale!==void 0&&!Number.isFinite(t.biasSlopeScale))throw Rt(a,`biasSlopeScale must be a finite number; received ${Ce(t.biasSlopeScale)}.`);if(t.biasClamp!==void 0&&!Number.isFinite(t.biasClamp))throw Rt(a,`biasClamp must be a finite number; received ${Ce(t.biasClamp)}.`);let r=t.bias??0,i=t.biasSlopeScale??0,o=t.biasClamp??0;if((r!==0||i!==0||o!==0)&&!n.startsWith("triangle"))throw Rt(a,`bias, biasSlopeScale, and biasClamp must be 0 for "${n}" topology.`);if(o!==0&&e.isCompatibilityMode)throw Rt(a,`biasClamp must be 0 on a compatibility-mode device; received ${Ce(t.biasClamp)}.`);return{depthWriteEnabled:t.write??!0,depthCompare:t.compare??"less-equal",...r!==0?{depthBias:r}:{},...i!==0?{depthBiasSlopeScale:i}:{},...o!==0?{depthBiasClamp:o}:{}}}function M9(e){return`${e.depthWriteEnabled?1:0}~${e.depthCompare}~${e.depthBias??0}~${e.depthBiasSlopeScale??0}~${e.depthBiasClamp??0}`}function T9(e,a){if(a.stencil===void 0)return{};let t=a.stencil;if(typeof t!="object"||t===null||Array.isArray(t))throw Qr(e,`received ${Ce(t)}; expected { front?, back?, readMask?, writeMask?, ref? }.`);let n=t.front===void 0?void 0:z4(e,"front",t.front),r=t.back===void 0?void 0:z4(e,"back",t.back);S0(e,"readMask",t.readMask),S0(e,"writeMask",t.writeMask),S0(e,"ref",t.ref);let i={...n?{stencilFront:n}:{},...r??n?{stencilBack:r??{...n}}:{},...t.readMask!==void 0?{stencilReadMask:t.readMask}:{},...t.writeMask!==void 0?{stencilWriteMask:t.writeMask}:{}},o=i.stencilFront!==void 0||i.stencilBack!==void 0||i.stencilReadMask!==void 0||i.stencilWriteMask!==void 0;return!o&&t.ref===void 0?{}:{...o?{stencilState:i,stencilKey:A9(i)}:{},...t.ref!==void 0?{stencilRef:t.ref}:{}}}function z4(e,a,t){if(typeof t!="object"||t===null||Array.isArray(t))throw Qr(e,`${a} must be a { compare?, fail?, depthFail?, pass? } object; received ${Ce(t)}.`);if(t.compare!==void 0&&!G4.includes(t.compare))throw Qr(e,`${a}.compare must be a GPUCompareFunction; received ${Ce(t.compare)}.`);for(let[n,r]of[["fail",t.fail],["depthFail",t.depthFail],["pass",t.pass]])if(r!==void 0&&!E9.includes(r))throw Qr(e,`${a}.${n} must be a GPUStencilOperation; received ${Ce(r)}.`);return{compare:t.compare??"always",failOp:t.fail??"keep",depthFailOp:t.depthFail??"keep",passOp:t.pass??"keep"}}function S0(e,a,t){if(t!==void 0&&(typeof t!="number"||!Number.isInteger(t)||t<0||t>4294967295))throw Qr(e,`${a} must be an integer in [0, 0xFFFFFFFF] (WebGPU GPUStencilValue is u32); received ${Ce(t)}.`)}function A9(e){return`st~${N4(e.stencilFront)}~${N4(e.stencilBack)}~${e.stencilReadMask??4294967295}~${e.stencilWriteMask??4294967295}`}function N4(e){return e?`${e.compare},${e.failOp},${e.depthFailOp},${e.passOp}`:"default"}function D9(e,a){return{count:e.sampleCount??1,...a.multisampleState??{}}}function R9(e,a){if(a.multisample===void 0)return{};let t=a.multisample;if(typeof t!="object"||t===null||Array.isArray(t))throw Xl(e,`received ${Ce(t)}; expected { alphaToCoverage?, mask? }.`);if(t.alphaToCoverage!==void 0&&typeof t.alphaToCoverage!="boolean")throw Xl(e,`alphaToCoverage must be a boolean; received ${Ce(t.alphaToCoverage)}.`);if(t.mask!==void 0&&(typeof t.mask!="number"||!Number.isInteger(t.mask)||t.mask<0||t.mask>4294967295))throw Xl(e,`mask must be an integer in [0, 0xFFFFFFFF] (WebGPU GPUSampleMask is u32); received ${Ce(t.mask)}.`);let n={...t.alphaToCoverage!==void 0?{alphaToCoverageEnabled:t.alphaToCoverage}:{},...t.mask!==void 0?{mask:t.mask}:{}};return n.alphaToCoverageEnabled===void 0&&n.mask===void 0?{}:{multisampleState:n,multisampleKey:z9(n)}}function z9(e){return`ms~${e.alphaToCoverageEnabled?1:0}~${e.mask??4294967295}`}function q4(e,a){if(!Array.isArray(a))throw fh(e,Ce(a));let t=0;for(let n of a)if(n==="r")t|=1;else if(n==="g")t|=2;else if(n==="b")t|=4;else if(n==="a")t|=8;else throw fh(e,Ce(n));return t}function B4(e,a){return`${V4(e)};${a??15}`}function V4(e){if(!e)return"none;none";let a=e.color,t=e.alpha;return`${a.srcFactor},${a.dstFactor},${a.operation};${t.srcFactor},${t.dstFactor},${t.operation}`}function N9(e){return e?`${e.blendState?V4(e.blendState):"inherit"};${e.writeMask??"inherit"}`:"inherit"}function Ce(e){if(typeof e=="string")return`"${e}"`;try{return JSON.stringify(e)??String(e)}catch{return String(e)}}function H4(e){return we(e,"resourceSnapshots").setCore.captureResources()}function $4(e){return we(e,"lifecycle").lifecycle}function W4(e){return Ih(we(e,"geometry").opts.geometry)}function j4(e,a){we(e,a)}function X4(e){return we(e,"blendConstant").blendConstant!==void 0}function Q4(e){return we(e,"stencilReference").stencilRef!==void 0}function B9(e){return(we(e,"writesDepth").depthState??U4).depthWriteEnabled}function F9(e){let a=we(e,"stencilWritingOps"),t=a.stencilState;if(!t||t.stencilWriteMask===0)return[];let n=a.cullMode??"none",r=[],i=(o,l)=>{if(l)for(let[s,u]of[["fail",l.failOp],["depthFail",l.depthFailOp],["pass",l.passOp]])u!==void 0&&u!=="keep"&&r.push(`${o}.${s}: "${u}"`)};return n!=="front"&&i("front",t.stencilFront),n!=="back"&&i("back",t.stencilBack),r}function qc(e,a,t,n={},r,i){e.encode(a,t,n,r,i)}function K4(e){let a=L0.get(e);if(!a)throw new TypeError("Invalid Draw instance");return a}function we(e,a="access"){let t=K4(e);if("disposed"in t)throw ch(t.label,a);return t}function F4(e,a,t,n){let r=(async()=>{await or(e.device),ce(e.device,`${a}.validation`);let i=Dt(a,t,n);e.errorSink?await e.errorSink(i):console.error(i)})();return e.trackSettled?.(r),r}function O9(){let e=new Set,a=new WeakMap,t;function n(i=16){for(let o=0;o<i;o+=1){t??=e.values();let l=t.next();if(l.done&&(t=e.values(),l=t.next(),l.done))return;l.value.deref()||e.delete(l.value)}}function r(){let i=[];for(let o of e){let l=o.deref();l?i.push(l):e.delete(o)}return t=void 0,i}return{add(i){if(n(),a.has(i))return;let o=new WeakRef(i);a.set(i,o),e.add(o)},delete(i){let o=a.get(i);o&&e.delete(o),a.delete(i)},list:r,markStale(i){let o=ko;for(let l of r())try{l.markStale(i)}catch(s){o===ko&&(o=s)}if(o!==ko)throw o}}}function U9(e,a,t){return e?Array.isArray(e)?e:e[a]??t:t}function G9(e,a){let t=we(e);return Qh(t.reflection.bindings,a,t.visibility).map(q9)}function q9(e){return e.buffer?{...e,buffer:{...e.buffer,hasDynamicOffset:!0}}:e}function V9(e,a){if(gs(e)&&!n4())throw Yd(a)}var s9,L0,ko,ys,d9,U4,G4,D4,R4,E9,Vc=w(()=>{Jr();uc();mc();Uh();W3();B3();Ec();yo();te();Dc();pn();Yr();d4();oi();bt();Rc();w0();s9=1,L0=new WeakMap,ko=Symbol("no cleanup failure"),ys=class{label;#e=new Map;constructor(a,t,n,r=sc(),i,o=fs(a),l=Ic(a),s=Mc(a),u,d,c){ce(a,"Draw.constructor"),this.label=n.label??"draw";let f=s9++,p=t.reflection,h=x9(this.label,n.entry),y=c?.entry??o0(this.label,p.entryPoints,"vertex",h.vertex,"draw"),_=o0(this.label,p.entryPoints,"fragment",h.fragment,"draw"),m=_9(y,_),g=[y,_].filter(x=>!!x),v=z3(p.bindings,g);u9(a,this.label,p.bindings,g,v);let b=n.geometry,S=y?ei(y,"inputs",this.label):[],M=b&&gn in b?b[gn](S,`${this.label}.geometry`):b?.vertexBufferLayouts,P=new Map(N3(a,this.label,p,v)),D=s.get(P),N=l.get(t.wgsl,`${this.label}.shader`),R=c?l.get(c.source,`${this.label}.fullscreen.shader`):N,B=O9(),F={label:this.label,recordedIn:B},G=g9(this.label,n),X=v9(this.label,n,G),De=w9(a,this.label,n),be=P9(a,this.label,n),Re=T9(this.label,n),Aa=R9(this.label,n),Ze=J3(this.label,n.constants,p.overrides,"draw"),Qa=this.label,ft=$3({device:a,label:this.label,reflection:p,bindGroupLayouts:P,cache:r,disposedError:x=>ch(Qa,x)}),{set:wt,...We}=n;L0.set(this,{id:f,device:a,opts:We,vertexBufferLayouts:M,cache:r,defaultTarget:i,reflection:p,visibility:v,vertexEntry:y?.name??"vs_main",fragmentEntry:_?.name??"fs_main",entryKey:m,setCore:ft,bindGroupLayouts:P,pipelineLayout:D,vertexShaderModule:R,fragmentShaderModule:N,pipelineStore:o,pipelineLayouts:s,errorSink:u,trackSettled:d,resolvedPipelineKeys:new Set,pipelineKeys:!M||gn in b?new WeakMap:void 0,pipelineKeyDerivations:0,lifecycle:F,...G,...X,...De,...be,...Re,...Aa,...Ze}),wt&&this.set(wt);for(let x of n.targets??[])this.compileSync(x)}get gpu(){let a=we(this,"gpu");for(let t of a.resolvedPipelineKeys){let n=a.pipelineStore.getReady(t);if(n)return n}}get targets(){return we(this,"targets").opts.targets}dispose(){let a=K4(this);if("disposed"in a)return;L0.set(this,{disposed:!0,label:this.label});let t=ko;try{a.lifecycle.recordedIn.markStale({kind:"draw-disposed",drawLabel:a.lifecycle.label})}catch(n){t=n}this.#e.clear();try{a.setCore.dispose()}catch(n){t===ko&&(t=n)}if(t!==ko)throw t}assertUsable(a){we(this,a)}get[wo](){return we(this,"drawable"),this}writesDepth(){return B9(this)}stencilWritingOps(){return F9(this)}set(a){let t=we(this,"set");ce(t.device,`${this.label}.set`);for(let n of t.setCore.set(a))t.lifecycle.recordedIn.markStale({kind:"binding-identity",drawLabel:t.lifecycle.label,...n});return this}group(a,t){let n=we(this,"group");ce(n.device,`${this.label}.group`);let r=this.#e.get(a)??this.layout(a),i=n.setCore.claimGroup(a,t,r);return n.lifecycle.recordedIn.markStale({kind:"group-claim",drawLabel:n.lifecycle.label,group:a,previousIdentity:i,newIdentity:`claimed-group:${a}`}),this}layout(a,t={}){let n=we(this,"layout");return ce(n.device,`${this.label}.layout`),t.dynamicOffsets?this.#a(a):n.setCore.layout(a)}#a(a){let t=we(this);t.setCore.layout(a);let n=this.#e.get(a);if(n)return n;let r=G9(this,a),i=Kh(t.device,`${this.label}.group${a}.dynamic.bgl`,r);return this.#e.set(a,i),t.bindGroupLayouts.set(a,i),t.setCore.refreshLayouts(),t.pipelineLayout=t.pipelineLayouts.get(t.bindGroupLayouts),i}draw(a={}){let t=we(this,"draw");ce(t.device,`${this.label}.draw`);let n=dr(a)?{target:a}:a,r=we(this,"draw"),i=n.target??r.defaultTarget;if(!i)throw Kl(`${this.label}.draw`);V9(i,`${this.label}.draw`),r.setCore.preflight();let o=r.device.gpu.createCommandEncoder(),l=o.beginRenderPass(i.renderPassDescriptor()),s=[];try{this.encode(l,i,n,f=>s.push(f))}catch(f){fa(s),cc(r.device);try{l.end()}catch{}throw f}pc(r.device,l,s,s[0]?.context);let u,d=s[0]?.context;d&&ai(r.device,d);try{u=o.finish()}catch(f){let p=d?Ta(r.device):void 0;fa(s),p&&fa([p]);let h=p?.context??d;if(h){F4(r,h.label,h.group,f);return}throw f}if(d){let f=Ta(r.device);f&&(s[0]=s[0]?po(f,s[0]):f)}let c=s[0]?.context;c&&ai(r.device,c);try{r.device.gpu.queue.submit([u])}catch(f){let p=c?Ta(r.device):void 0;fa(s),p&&fa([p]);let h=p?.context??c;if(h){F4(r,h.label,h.group,f);return}throw f}if(c){let f=Ta(r.device);f&&(s[0]=s[0]?po(f,s[0]):f)}if(s.length){let f=fc(r.device,s,{errorSink:r.errorSink});r.trackSettled?.(f)}}encode(a,t,n={},r,i){let o=we(this,"encode");ce(o.device,`${this.label}.encode`),o.setCore.preflight();let l=this.pipelineFor(t);if(l){a.setPipeline(l),o.blendConstant&&a.setBlendConstant(o.blendConstant),o.stencilRef!==void 0&&a.setStencilReference(o.stencilRef);for(let s of o.setCore.bindGroups(i))this.#t(o,a,s,n,r);this.#r(o,a,n)}}#t(a,t,n,r,i){let o=U9(r.offsets,n.group,n.offsets);if(!n.claimValidation||!i){t.setBindGroup(n.group,n.bindGroup,o);return}ai(a.device,n.claimValidation);try{t.setBindGroup(n.group,n.bindGroup,o)}catch(s){throw m3(a.device),Dt(n.claimValidation.label,n.claimValidation.group,s)}let l=Ta(a.device);l&&i(l)}compile(a){return this.#n("compile",a,()=>this)}#n(a,t,n){let r=we(this,a);ce(r.device,`${this.label}.${a}`);let{key:i,signature:o,signatureKey:l}=this.#o(r,t,a);return r.pipelineStore.getAsync(i,()=>r.device.gpu.createRenderPipelineAsync(this.#c(r,o)),{where:`${this.label}.${a}`,signature:l,dependencies:A4(r)}).then(u=>{let d=we(this,a);return ce(d.device,`${this.label}.${a}`),d.resolvedPipelineKeys.add(i),n(u)},u=>{throw we(this,a),u})}compileSync(a){return this.#i("compileSync",a,!0),this}pipelineFor(a){return this.#i("pipelineFor",a)}#i(a,t,n){let r=we(this,a);ce(r.device,`${this.label}.${a}`);let{key:i,create:o,ctx:l}=this.#o(r,t,a),s=r.pipelineStore.getSync(i,o,n?{...l,where:`${this.label}.${a}`,retry:n}:l);return s&&r.resolvedPipelineKeys.add(i),s}pipelineForAsync(a){return this.#n("pipelineForAsync",a,t=>t)}#o(a,t,n){let r=t??a.defaultTarget,i=a.opts.geometry,o=r&&a.pipelineKeys?.get(r);if(o&&o.pipelineLayout===a.pipelineLayout&&o.topology===i?.topology&&o.stripIndexFormat===Gc(i)&&m9(r,o.signature))return o;a.pipelineKeyDerivations++;let l=this.#s(a,t,`${this.label}.${n}`),s=bo(l),u={signature:l,signatureKey:s,key:this.#u(a,l),pipelineLayout:a.pipelineLayout,topology:i?.topology,stripIndexFormat:Gc(i),create:()=>a.device.gpu.createRenderPipeline(this.#c(a,l)),ctx:{where:`${this.label}.pipelineFor`,signature:s,dependencies:A4(a)}};return a.pipelineKeys?.set(r,u),u}#s(a,t,n){let r=t??a.defaultTarget;if(!r)throw Kl(n);let i=Cc(r);if(Pc(i,n),a.colorStates&&a.colorStates.length!==i.colors.length)throw Kd(this.label,`expected one entry per color attachment; colors has ${a.colorStates.length}, but the target signature has ${i.colors.length}.`,n);if(a.multisampleState?.alphaToCoverageEnabled&&(i.sampleCount??1)<=1)throw Xl(this.label,`alphaToCoverage requires a multisampled target, but the target signature has sampleCount ${i.sampleCount??1}; create the target with msaa: true.`,n);if((a.stencilState||a.stencilRef!==void 0)&&!ni(i.depth))throw Qr(this.label,`stencil requires a depth format with a stencil aspect, but the target signature has ${i.depth?`"${i.depth}"`:"no depth"}; create the target with depth: "depth24plus-stencil8".`,n);return i}#u(a,t){let n=a.opts.geometry;return Y3({vertexModule:a.vertexShaderModule,fragmentModule:a.fragmentShaderModule,pipelineLayout:a.pipelineLayout,vertexBufferLayouts:a.vertexBufferLayouts,signature:t,fragmentKey:a.fragmentKey,topology:n?.topology,stripIndexFormat:Gc(n),cullMode:a.cullMode,frontFace:a.frontFace,unclippedDepth:a.unclippedDepth,depthKey:a.depthKey,stencilKey:a.stencilKey,multisampleKey:a.multisampleKey,constantsKey:a.constantsKey,entryKey:a.entryKey})}#r(a,t,n){let r=a.opts.geometry;if(Ih(r)?.[Ot](`${this.label}.geometry`),r?.vertexBuffers&&r.vertexBuffers.forEach((o,l)=>t.setVertexBuffer(l,o)),n.indirect!==void 0)return this.#l(t,r,n);let i=f9(this.label,r,a.opts,n);if(!r?.indexBuffer)return t.draw(i.vertexCount,i.instanceCount,i.firstVertex,i.firstInstance);t.setIndexBuffer(r.indexBuffer,r.indexFormat??"uint32"),t.drawIndexed(i.indexCount,i.instanceCount,i.firstIndex,i.baseVertex,i.firstInstance)}#l(a,t,n){let r=`${this.label}.draw`,i=d9.find(u=>n[u]!==void 0);if(i!==void 0)throw tr(this.label,`indirect cannot be combined with ${i} in the same call; the GPU reads the draw arguments from the buffer, so the CPU-side value would be ignored.`,r);let o=!!t?.indexBuffer,{buffer:l,offset:s}=u4(this.label,r,n.indirect,o?"drawIndexedIndirect":"drawIndirect");if(!o)return a.drawIndirect(l,s);a.setIndexBuffer(t.indexBuffer,t.indexFormat??"uint32"),a.drawIndexedIndirect(l,s)}#c(a,t){return{label:`${this.label}.pipeline`,layout:a.pipelineLayout,vertex:{module:a.vertexShaderModule,entryPoint:a.vertexEntry,buffers:[...a.vertexBufferLayouts??[]],...a.vertexShaderModule===a.fragmentShaderModule&&a.constants?{constants:a.constants}:{}},fragment:{module:a.fragmentShaderModule,entryPoint:a.fragmentEntry,targets:c9(t,a),...a.constants?{constants:a.constants}:{}},primitive:p9(a.opts.geometry,a.cullMode,a.frontFace,a.unclippedDepth),depthStencil:C9(t,a),multisample:D9(t,a)}}};d9=["vertices","indices","instances","firstVertex","firstIndex","baseVertex","firstInstance"];U4={depthWriteEnabled:!0,depthCompare:"less-equal"},G4=["never","less","equal","less-equal","greater","not-equal","greater-equal","always"],D4=-2147483648,R4=2147483647;E9=["keep","zero","replace","invert","increment-clamp","decrement-clamp","increment-wrap","decrement-wrap"]});function J4(e){if(typeof e!="object"||e===null||Object.isFrozen(e))return e;for(let a of Object.values(e))J4(a);return Object.freeze(e)}var Z4,Y4,eS=w(()=>{Z4=`
struct VgpuFullscreenVertexOut {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};
@vertex fn vgpu_fullscreen_vs(@builtin(vertex_index) vi: u32) -> VgpuFullscreenVertexOut {
  var pos = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  var uv = array<vec2f, 3>(vec2f(0.0, 1.0), vec2f(2.0, 1.0), vec2f(0.0, -1.0));
  var out: VgpuFullscreenVertexOut;
  out.position = vec4f(pos[vi], 0.0, 1.0);
  out.uv = uv[vi];
  return out;
}
`,Y4=J4({name:"vgpu_fullscreen_vs",mangledName:"vgpu_fullscreen_vs",stage:"vertex",bindings:[],samplingPairs:[],inputs:[]})});function Ue(e,a,t={}){if("geometry"in t)throw ke("effect","effect() never accepts vertex buffers; use draw(gpu, { shader, geometry: geometry(gpu, descriptor) }).");let n=Be(e,"effect"),r=So(n);return new bs(n.device,Oc(a),t,r.binds,void 0,r.pipelines,r.shaderModules,r.pipelineLayouts,i=>n.reportError(i),i=>{n.trackDelivery(i)})}function tS(e){let a=vn(e);return a.assertUsable("draw"),a}function vn(e){let a=aS.get(e);if(!a)throw new TypeError("Invalid Effect instance");return a}var aS,bs,k0=w(()=>{Vc();oi();bt();Rc();w0();te();eS();aS=new WeakMap,bs=class{get gpu(){return vn(this).gpu}dispose(){vn(this).dispose()}constructor(a,t,n={},r,i,o,l,s,u,d){let c=n.entry;if(c&&typeof c=="object"&&"vertex"in c)throw ar(n.label??"effect","effect does not support vertex entry overrides.","effect");let f=t.reflection.entryPoints.some(h=>h.stage==="vertex")?void 0:{source:Z4,entry:Y4},p=new ys(a,t,{entry:c,set:n.set,label:n.label??"effect",blend:n.blend,writeMask:n.writeMask},r,i,o,l,s,u,d,f);aS.set(this,p)}set(a){return vn(this).set(a),this}draw(a={}){vn(this).draw(a)}compile(a){return vn(this).compile(a).then(()=>this)}compileSync(a){return vn(this).compileSync(a),this}encode(a,t,n={},r){qc(vn(this),a,t,n,r)}get[wo](){return vn(this)[wo]}}});function xs(e,a,t){return $9(Be(e,"bundle").device,a,t)}function $9(e,a,t){let n=a.label??`bundle${H9++}`,r=rS(a.target),i=new P0(e,n,r);return i.record(t),i}function W9(e){for(let a of e)a.dispose();e.clear()}function rS(e){let a=Cc(e);return Pc(a,"bundle"),a}function j9(e,a,t){return`bundle '${e}' is stale: the replay target signature does not match the recorded signature. Bundles freeze format/depth/sampleCount and bind groups.
  Recorded signature: ${a}
  Actual signature: ${t}
  Fix: re-record the bundle for this target \u2192 ${e} = bundle(gpu, { target: scene }, ...)
  (re-recording is always your responsibility; the library only detects this).`}function nS(e,a){return a.kind==="draw-disposed"?`Bundle '${e}' is stale: draw '${a.drawLabel}' was disposed. Create a new draw/effect and re-record the bundle.`:a.kind==="group-claim"?`bundle '${e}' is stale: group ${a.group} of draw
  '${a.drawLabel}' changed bind group after recording. Bundles freeze commands and bind groups.
  Fix: re-record it \u2192 ${e} = bundle(gpu, { target: scene }, ...)
  (re-recording is always your responsibility; the library only detects this).`:`bundle '${e}' is stale: binding \`${a.bindingName}\` (@group(${a.group}) @binding(${a.binding})) of draw
  '${a.drawLabel}' changed resource after recording. Bundles freeze commands and bind groups.
  Fix: re-record it \u2192 ${e} = bundle(gpu, { target: scene }, ...)
  (re-recording is always your responsibility; the library only detects this).`}function C0(e,a){return new k({code:"VGPU-R3-BUNDLE-STALE",message:a,where:`bundle '${e}' replay`})}var H9,P0,I0,M0,iS=w(()=>{o3();Vc();k0();Ec();te();oi();bt();Jr();Yr();H9=1;P0=class{device;id;signature;#e;#a=!1;#t=!1;#n;#i;#o=new Set;#s=new Set;#u=new Set;#r=new Map;constructor(a,t,n){this.device=a,this.id=t,this.signature=n,this.#i=bo(n)}get gpu(){if(this.#a)throw dh(this.id);return this.#e}record(a){try{this.#e=i3(this.device,{label:this.id,colorFormats:this.signature.colors,depthStencilFormat:this.signature.depth,sampleCount:this.signature.sampleCount??1,record:t=>this.#c(a,t.gpu)})}catch(t){throw this.#l(),t}}get[d0](){return this}dispose(){this.#a||(this.#a=!0,this.#e=void 0,this.#l())}markStale(a){this.#t&&a.kind!=="draw-disposed"&&!(a.kind==="binding-identity"&&a.newIdentity.startsWith("destroyed:"))||this.#n||(this.#n=a,this.#l())}assertReplayable(a){if(this.#a)throw dh(this.id);let t=rS(a),n=bo(t);if(this.#i!==n)throw C0(this.id,j9(this.id,this.#i,n));if(this.#n)throw C0(this.id,nS(this.id,this.#n));for(let r of this.#u)r.assertCurrent();if(this.#n)throw C0(this.id,nS(this.id,this.#n));for(let r of this.#s)r[Ot](`bundle '${this.id}' replay geometry`)}remember(a){if(this.#n||this.#a)return;let t=$4(a);this.#o.has(t)||(this.#o.add(t),t.recordedIn.add(this));let n=W4(a);n&&this.#s.add(n);let r=this.#r.get(t);r||this.#r.set(t,r=new Map);for(let i of H4(a)){let o=r.get(i.lifetime);o||r.set(i.lifetime,o=new Set);let l=`${i.group}:${i.binding}:${i.capturedIdentity}`;o.has(l)||(o.add(l),this.#u.add(new I0(this,t.label,i)))}}#l(){for(let a of this.#o)a.recordedIn.delete(this);this.#o.clear(),this.#s.clear(),W9(this.#u),this.#r.clear()}#c(a,t){this.#t=!0;try{a(new M0(this,t))}finally{this.#t=!1}}};I0=class{drawLabel;captured;#e;#a;#t=!1;constructor(a,t,n){this.drawLabel=t,this.captured=n,this.#e=new WeakRef(a),this.#a=n.lifetime.register(this,n.markers.map(r=>r.dependency))}invalidateLifetime(){this.#t||(this.#e.deref()?.markStale(this.#n(`destroyed:${this.captured.capturedIdentity}`)),this.dispose())}assertCurrent(){if(this.#t)return;if(this.captured.markers.some(r=>r.destroyed)){this.#e.deref()?.markStale(this.#n(`destroyed:${this.captured.capturedIdentity}`));return}let a=this.captured.followedTarget;if(!a)return;let t=a.depth?a.target.depth:a.target.color;if(!t){this.#e.deref()?.markStale(this.#n(`destroyed:${this.captured.capturedIdentity}`));return}let n=hn(t.resourceIdentity);n!==this.captured.capturedIdentity&&this.#e.deref()?.markStale(this.#n(n))}dispose(){this.#t||(this.#t=!0,this.captured.lifetime.unregister(this.#a),this.#a=void 0)}#n(a){return{kind:"binding-identity",drawLabel:this.drawLabel,group:this.captured.group,binding:this.captured.binding,bindingName:this.captured.bindingName,bindingKind:this.captured.bindingKind,previousIdentity:this.captured.capturedIdentity,newIdentity:a}}},M0=class{bundle;encoder;constructor(a,t){this.bundle=a,this.encoder=t}draw(a,t={}){let n=a instanceof bs?tS(a):a;if(j4(n,"draw"),X4(n))throw pw(this.bundle.id,n.label);if(Q4(n))throw vw(this.bundle.id,n.label);this.bundle.remember(n),qc(n,this.encoder,this.bundle.signature,t)}}});function E0(e){return Q9(Be(e,"clock"))}function Q9(e){return e.service(X9,a=>{let t=xo(a),n=r=>{if(a.disposed)throw Mh(r);ce(a.device,r)};return{get time(){return n("clock.time"),t.time},get deltaTime(){return n("clock.deltaTime"),t.deltaTime},get frameCount(){return n("clock.frameCount"),t.frameCount},advance(r){if(n("clock.advance"),typeof r!="number"||!Number.isFinite(r)||r<0)throw Uw(r);t.advanceBy(r)}}})}var X9,oS=w(()=>{Tc();pn();bt();te();lr();X9=Ft("clock")});function lS(e){return{kind:lc,id:e.id}}function sS(e){for(let a of e.caches)a.evictIdentity(lS(e));e.caches.clear(),e.buffer.destroy()}function uS(e){T0.add(e);for(let a of _s.get(e)?.pages??[])sS(a);_s.delete(e)}var K9,Z9,_s,T0,Y9,Hc,dS=w(()=>{Jr();K9=256,Z9=16*1024*1024,_s=new WeakMap,T0=new WeakSet,Y9=1,Hc=class{device;#e=[];#a=new Map;#t=!1;constructor(a){this.device=a}capture(a,t){let n=this.#a.get(a.owner);return n?.revision!==a.revision&&(n=this.#n(a),this.#a.set(a.owner,n)),n.page.caches.add(t),n}flush(){for(let a of this.#e)this.device.gpu.queue.writeBuffer(a.buffer,0,a.bytes.buffer,0,Math.ceil(a.used/4)*4)}release(){if(this.#t)return;this.#t=!0;let a=T0.has(this.device)?void 0:_s.get(this.device);for(let t of this.#e)if(a&&a.pages.length<K9&&a.bytes+t.bytes.byteLength<=Z9){for(let n of t.caches)n.evictIdentity(lS(t),t.taken);a.pages.push(t),a.bytes+=t.bytes.byteLength}else sS(t);this.#e.length=0,this.#a.clear()}#n(a){let t=this.device.limits.minUniformBufferOffsetAlignment||256,n=a.bytes.byteLength,r=this.#e.at(-1),i=Math.ceil((r?.used??0)/t)*t;(!r||i+n>r.bytes.byteLength)&&(r=this.#i(n),this.#e.push(r),i=0),r.bytes.set(a.bytes,i),r.used=i+n;let o=r.ranges.get(i);return o?.identity.size!==n&&(o={resource:{buffer:r.buffer,offset:i,size:n},identity:{kind:lc,id:r.id,offset:i,size:n}},r.ranges.set(i,o)),{revision:a.revision,page:r,resource:o.resource,identity:o.identity}}#i(a){let t=_s.get(this.device);!t&&!T0.has(this.device)&&_s.set(this.device,t={pages:[],bytes:0});let n=t?.pages.findIndex(i=>i.bytes.byteLength>=a)??-1,r=n>=0?t.pages.splice(n,1)[0]:this.#o(a);return n>=0&&(t.bytes-=r.bytes.byteLength),r.used=0,r.taken=f3(),r}#o(a){let t=Math.min(this.device.limits.maxBufferSize,Math.max(65536,Math.ceil(a/4)*4)),n=this.device.gpu.createBuffer({label:"vgpu.frame.uniforms",size:t,usage:72});return{id:Y9++,buffer:n,bytes:new Uint8Array(t),used:0,taken:0,caches:new Set,ranges:new Map}}}});function ws(e,a){return fS(Be(e,"frame")).frame(a)}function z0(e,a,t={}){return fS(Be(e,"frameLoop")).loop(a,t)}function fS(e){return e.service(J9,a=>{let t=xo(a);return a.own("service",()=>uS(a.device)),new R0(()=>{let n=()=>{},r=new A0(a.device,void 0,i=>a.reportError(i),i=>{a.trackDelivery(i)},()=>n());return n=a.own("scheduler",()=>r.cancel()),r},()=>t.tick(),n=>{let r=a.own("scheduler",()=>n.stop()),i=a.stopOnLoss(()=>n.stop());return()=>{r(),i()}},n=>ce(a.device,n))})}function eE(e,a){if(e.writesDepth())throw nr(`pass cannot encode draw '${e.label}': its depth state writes depth (the default is write: true). Give the draw depth: { write: false } (or depth: false to disable depth testing).`,"Use depth: { write: false } on the draw, or open the pass without depthReadOnly.","FramePass.draw");if(ni(a.depth?.format)){let t=e.stencilWritingOps();if(t.length)throw nr(`pass cannot encode draw '${e.label}': its stencil ops can write (${t.join(", ")}), and the pass's stencil aspect is read-only too.`,'Use "keep" for those ops or stencil writeMask: 0, or open the pass without depthReadOnly.',"FramePass.draw")}}function aE(e){let a=c4(e);if(!a)throw new TypeError("Invalid Effect instance: pass.draw() expects a Draw or an Effect created by this library.");return a}function tE(){throw new k({code:"VGPU-R3-BUNDLE-INVALID",message:"p.bundles() expected bundles created by bundle(gpu, { target }, cb).",where:"FramePass.bundles"})}function nE(e){return rr(`FramePassOptions.timer received ${mr(e)}; expected a TimerSpan from timer.span(name).`,'Create const passTimer = timer(gpu) once, then pass passTimer.span("name") per pass.',"Frame.pass")}function rE(e){return Sw(`FramePassOptions.visibility received ${mr(e)}; expected a Visibility from visibility(gpu).`,"Create const vis = visibility(gpu) once, then pass { target, visibility: vis } per pass.","Frame.pass")}function iE(e,a,t){if(e===void 0)return;if(typeof e!="object"||e===null||Array.isArray(e))throw zt(`received ${mr(e)}; expected { x?, y?, width, height, minDepth?, maxDepth? }.`);let{x:n=0,y:r=0,width:i,height:o,minDepth:l=0,maxDepth:s=1}=e;for(let[f,p]of[["x",n],["y",r],["width",i],["height",o],["minDepth",l],["maxDepth",s]])if(typeof p!="number"||!Number.isFinite(p))throw zt(`${f} received ${mr(p)}; expected a finite number.`);let u=a.maxTextureDimension2D,d=u*2,c=`target is ${t[0]}x${t[1]}px, device maxTextureDimension2D is ${u}`;if(!(i>=0&&i<=u))throw zt(`width ${i} is outside [0, ${u}] (${c}).`);if(!(o>=0&&o<=u))throw zt(`height ${o} is outside [0, ${u}] (${c}).`);if(!(n>=-d&&n+i<=d-1))throw zt(`x ${n} with width ${i} is outside [${-d}, ${d-1}] (${c}).`);if(!(r>=-d&&r+o<=d-1))throw zt(`y ${r} with height ${o} is outside [${-d}, ${d-1}] (${c}).`);if(!(l>=0&&l<=1))throw zt(`minDepth ${l} is outside [0, 1].`);if(!(s>=0&&s<=1))throw zt(`maxDepth ${s} is outside [0, 1].`);if(!(l<=s))throw zt(`minDepth ${l} exceeds maxDepth ${s}.`);return{x:n,y:r,width:i,height:o,minDepth:l,maxDepth:s}}function oE(e,a){if(e===void 0)return;if(!Array.isArray(e)||e.length!==4)throw Zd(`received ${mr(e)}; expected [x, y, width, height].`);let[t,n,r,i]=e;for(let[s,u]of[["x",t],["y",n],["width",r],["height",i]])if(typeof u!="number"||!Number.isInteger(u)||u<0)throw Zd(`${s} received ${mr(u)}; expected a non-negative integer.`);let[o,l]=a;if(t+r>o||n+i>l)throw Zd(`[${t}, ${n}, ${r}, ${i}] exceeds the target's current size ${o}x${l}px (x + width <= ${o}, y + height <= ${l}).`);return[t,n,r,i]}function mr(e){return typeof e=="string"?`'${e}'`:Array.isArray(e)?`[${e.map(a=>mr(a)).join(", ")}]`:typeof e=="object"&&e!==null?"an object":String(e)}function lE(e){return e!==null&&(typeof e=="object"||typeof e=="function")&&typeof e.then=="function"}function uE(e,a,t){return a===void 0||t<=0?!0:e-a>=t-sE}var cS,J9,A0,D0,R0,sE,mS=w(()=>{dS();ss();oi();mc();Uh();pn();te();Dc();yo();oi();Tc();bt();lr();J9=Ft("frame-runner");A0=class{device;defaultTarget;errorSink;trackSettled;releaseLifecycle;done=Promise.resolve();#e;#a=[];#t=[];#n;#i={capture:(a,t)=>(this.#n??=new Hc(this.device)).capture(a,t)};#o=new Set;#s=new Set;#u=!1;#r=!1;#l=!1;static{cS=a=>!(#u in a)||!a.#u&&!a.#r}constructor(a,t,n,r,i){this.device=a,this.defaultTarget=t,this.errorSink=n,this.trackSettled=r,this.releaseLifecycle=i,ce(a,"Frame.constructor"),this.#e=a.gpu.createCommandEncoder({label:"vgpu.frame"})}computePass(a,t){this.#c("Frame.computePass");let n=typeof a=="function"?a:t;if(typeof n!="function")throw new k({code:"VGPU-COMPUTE-PASS-INVALID",message:"computePass requires a synchronous callback.",where:"Frame.computePass"});let r=typeof a=="function"?"vgpu.computePass":a.label??"vgpu.computePass",i=ls(this.device,this.#t,`${r}.begin`,()=>this.#e.beginComputePass({label:r}));this.#l=!0;let o=!0,l={dispatch:(u,d,c,f)=>{if(!o)throw new k({code:"VGPU-COMPUTE-PASS-CLOSED",message:"The compute pass callback has ended.",where:`${r}.dispatch`});ce(this.device,`${r}.dispatch`);let p=p4(u);if(!p||p.device.gpu!==this.device.gpu)throw new k({code:"VGPU-COMPUTE-DEVICE-MISMATCH",message:"Expected a compute pipeline created for this frame's GPU device.",where:`${r}.dispatch`});p.encode(i,d,c,f,this.#t,this.#i)}},s=!1;try{let u=n(l);if(u&&typeof u.then=="function")throw Promise.resolve(u).catch(()=>{}),new k({code:"VGPU-COMPUTE-PASS-ASYNC",message:"computePass callbacks must be synchronous; await preparation before opening the frame.",where:"Frame.computePass"})}catch(u){throw s=!0,u}finally{o=!1,this.#l=!1;try{ls(this.device,this.#t,`${r}.end`,()=>i.end())}catch(u){if(!s)throw u}}}#c(a){if(this.#r)throw ec(a);if(this.#u)throw ac(a);if(ce(this.device,a),this.#l)throw mo(a)}pass(a,t){if(this.#r)throw ec("Frame.pass");if(ce(this.device,"Frame.pass"),this.#l)throw mo("Frame.pass");if(this.#u&&!gs(dr(a)?a:a.target))throw ac("Frame.pass");let n=dr(a),r=typeof t=="function"?t:y=>y.draw(t),i=n?a:a.target??this.defaultTarget;if(!i)throw Kl("Frame.pass");if(gs(i)&&this.#u)throw Yd("Frame.pass");let o=n?void 0:a.clear,l=o===!1;if(l&&i.sampleCount===4)throw yw();let s=n?void 0:a.clearDepth;if(s!==void 0){if(typeof s!="number"||!(s>=0&&s<=1))throw ph(s);if(l)throw bw();if(!i.depth)throw ph(s,"but the target has no depth attachment, so clearDepth would have no effect.","Create the target with depth: true (or a depth format), or drop clearDepth.")}let u=n?void 0:a.clearStencil;if(u!==void 0){if(typeof u!="number"||!Number.isInteger(u)||u<0||u>4294967295)throw gh(`received ${String(u)}; expected an integer in [0, 0xFFFFFFFF] (WebGPU GPUStencilValue).`);if(l)throw xw();let y=i.depth?.format;if(!ni(y))throw gh(`received ${String(u)}, but the target's depth format ${y?`"${y}"`:"(none)"} has no stencil aspect, so clearStencil would have no effect.`)}let d=n?void 0:a.depthReadOnly;if(d!==void 0&&typeof d!="boolean")throw nr(`received ${mr(d)}; expected a boolean.`,"Pass depthReadOnly: true to open the pass with a read-only depth attachment, or omit it.");if(d){if(!i.depth)throw nr("is set, but the target has no depth attachment, so there is nothing to make read-only.","Create the target with depth: true (or a depth format), or drop depthReadOnly.");if(i.sampleCount===4)throw _w();if(s!==void 0)throw nr("cannot be combined with clearDepth; a read-only depth aspect omits its load/store ops and is never cleared.","Remove clearDepth, or drop depthReadOnly.");if(u!==void 0)throw nr("cannot be combined with clearStencil; a read-only stencil aspect omits its load/store ops and is never cleared.","Remove clearStencil, or drop depthReadOnly.")}let c=n?void 0:iE(a.viewport,this.device.gpu.limits,i.size),f=n?void 0:oE(a.scissor,i.size),p=[],h;try{let y=n||a.timer===void 0?void 0:this.#g(a.timer,i,p,nE),m=(n||a.visibility===void 0?void 0:this.#g(a.visibility,i,p,rE))?.occlusion,g=i.renderPassDescriptor({clear:o===void 0||o===!0||o===!1?i.clearColor??ho:o,preserve:l,clearDepth:s,clearStencil:u,depthReadOnly:d});y?.timestampWrites&&(g={...g,timestampWrites:y.timestampWrites}),m&&(g={...g,occlusionQuerySet:m.querySet}),h=this.#e.beginRenderPass(g),c&&h.setViewport(c.x,c.y,c.width,c.height,c.minDepth,c.maxDepth),f&&h.setScissorRect(f[0],f[1],f[2],f[3]),this.#l=!0;try{r(new D0(h,i,this.#a,d===!0,m,this,v=>{if(ce(this.device,v),this.#r)throw ec(v);if(!this.#l)throw mo(v)},this.#i))}finally{this.#l=!1}}catch(y){this.#p(p),fa(this.#a),this.#a.length=0,cc(this.device);try{h?.end()}catch{}throw y}pc(this.device,h,this.#a)}submit(){if(this.#u||this.#r)return;if(ce(this.device,"Frame.submit"),this.#l)throw mo("Frame.submit");this.#u=!0,this.releaseLifecycle?.();try{for(let r of this.#h())r.finalizeFrame(this,this.#e)}catch(r){throw this.#n?.release(),this.#d(this.#f()),r}try{this.#n?.flush()}catch(r){throw this.#n?.release(),this.#d(this.#f()),r}let a,t=this.#a[0]?.context;t&&ai(this.device,t);try{a=this.#t.length?ls(this.device,this.#t,"Frame.finish",()=>this.#e.finish()):this.#e.finish()}catch(r){this.#d(this.#f());let i=t?Ta(this.device):void 0;fa(this.#a),i&&fa([i]);let o=i?.context??t;if(!o)throw this.#n?.release(),r;this.done=this.#v(this.#m(o.label,o.group,r));return}if(t){let r=Ta(this.device);r&&(this.#a[0]=this.#a[0]?po(r,this.#a[0]):r)}let n=this.#a[0]?.context;n&&ai(this.device,n);try{this.#t.length?ls(this.device,this.#t,"Frame.submit",()=>this.device.gpu.queue.submit([a])):this.device.gpu.queue.submit([a])}catch(r){this.#d(this.#f());let i=n?Ta(this.device):void 0;fa(this.#a),i&&fa([i]);let o=i?.context??n;if(!o)throw this.#n?.release(),r;this.done=this.#v(this.#m(o.label,o.group,r));return}if(n){let r=Ta(this.device);r&&(this.#a[0]=this.#a[0]?po(r,this.#a[0]):r)}for(let r of this.#h())r.frameSubmitted(this);this.#d(this.#s),this.done=this.#v(Promise.all([fc(this.device,this.#a,{errorSink:this.errorSink}),D3(this.#t,this.errorSink??(r=>console.error(r)))]).then(()=>{}))}cancel(){if(!this.#r){if(this.#u)throw ac("Frame.cancel");if(this.#l)throw mo("Frame.cancel");this.#r=!0,this.#n?.release(),this.#t.length=0,this.releaseLifecycle?.(),this.#d(this.#f()),this.#o.clear(),this.#s.clear(),fa(this.#a),this.#a.length=0}}#d(a){for(let t of[...a])t.frameAbandoned(this)}#f(){return[...this.#o,...this.#s]}#p(a){for(let t of[...a])this.#o.delete(t),this.#s.add(t)}#h(){return[...this.#o].filter(a=>!this.#s.has(a))}#g(a,t,n,r){let i=m4(a);if(!i)throw r(a);let o;try{o=i[hs]({frame:this,device:this.device,target:t})}catch(l){throw this.#p(this.#o),l}return this.#o.add(o.owner),n.push(o.owner),o}async#m(a,t,n){await or(this.device),ce(this.device,"Frame.validation");let r=Dt(a,t,n);this.errorSink?await this.errorSink(r):console.error(r)}#v(a){let t=a.catch(n=>{let r=n instanceof k?n:new k({code:"VGPU-FRAME-COMPLETION",message:"GPU frame completion failed.",where:"Frame.done",cause:n});return this.errorSink?this.errorSink(r):console.error(r)}).finally(()=>this.#n?.release());return this.trackSettled?.(t),t}},D0=class{encoder;target;validations;depthReadOnly;occlusionSource;frame;assertFrameOpen;capture;#e=!1;constructor(a,t,n,r=!1,i,o,l,s){this.encoder=a,this.target=t,this.validations=n,this.depthReadOnly=r,this.occlusionSource=i,this.frame=o,this.assertFrameOpen=l,this.capture=s}draw(a,t={}){this.assertFrameOpen?.("FramePass.draw");let n=aE(a);this.depthReadOnly&&eE(n,this.target),n.encode(this.encoder,this.target,t,r=>this.validations.push(r),this.capture)}occlusion(a,t){if(this.assertFrameOpen?.("FramePass.occlusion"),!this.occlusionSource)throw Lw();if(this.#e)throw kw();let n=this.occlusionSource.beginQuery(a,this.frame);this.encoder.beginOcclusionQuery(n),this.#e=!0;try{typeof t=="function"?t():this.draw(t)}finally{this.#e=!1,this.encoder.endOcclusionQuery()}}bundles(...a){if(this.assertFrameOpen?.("FramePass.bundles"),this.depthReadOnly)throw nr("pass cannot replay bundles: bundle records bundles with writable depth/stencil, and WebGPU only executes read-only-recorded bundles in a read-only pass.","Encode the draws directly with pass.draw(...) inside the depthReadOnly pass.","FramePass.bundles");let t=a.map(n=>f4(n)??tE());for(let n of t)n.assertReplayable(this.target);this.encoder.executeBundles(t.map(n=>n.gpu))}};R0=class{createFrame;advance;trackLoop;assertActive;#e=!1;constructor(a,t,n,r){this.createFrame=a,this.advance=t,this.trackLoop=n,this.assertActive=r}frame(a){return this.#a(a,"frame")}#a(a,t){if(this.#e||t4())throw Jd();this.assertActive?.(t),this.#e=!0,r4();try{this.advance();let n=this.createFrame();if(a){try{let r=a(n);if(lE(r))throw Promise.resolve(r).catch(()=>{}),Gw(t)}catch(r){if(cS(n))try{n.cancel()}catch{}throw r}n.submit()}return n}finally{i4(),this.#e=!1}}loop(a,t={}){let n=!1,r=globalThis.requestAnimationFrame??(p=>setTimeout(()=>p(performance.now()),16)),i=globalThis.cancelAnimationFrame??(p=>clearTimeout(p)),o=t.fps&&t.fps>0?1e3/t.fps:0,l,s=0,u,d=()=>{n=!0,i(s),u?.(),u=void 0},c=p=>{if(!n){if(uE(p,l,o)){l=p;try{this.#a(a,"frameLoop")}catch(h){throw d(),h}}n||(s=r(c))}};s=r(c);let f={stop:d};return u=this.trackLoop?.(f),f}},sE=1});function N0(e){let a=[];for(let t of e)try{t.destroy()}catch(n){a.push(n)}if(a.length)throw a[0]}function $a(e,a){return new B0(Be(e,"target").device,a)}var B0,pS=w(()=>{yt();yo();bt();te();pn();B0=class{device;resourceIdentity=mn("render-target");#e=new vt;#a=new Set;#t;#n;#i;#o=!1;#s=!1;options;constructor(a,t){this.device=a,t0(t,a),this.options=Object.freeze({...t,size:Object.freeze([...t.size]),...t.colors?{colors:Object.freeze(t.colors.map(n=>Object.freeze({...n})))}:{}}),this.#i=t.clearColor===void 0?ho:vo(t.clearColor,"target.clearColor"),this.#t=this.options.size,this.#n=this.#l(this.#t)}get gpu(){return this.color.gpu}get size(){return this.#t}get texelSize(){return[1/this.#t[0],1/this.#t[1]]}get color(){return this.#n.colors[0]}get colors(){return this.#n.colors}get depth(){return this.#n.depth}get format(){return cs(this.options)[0]?.format??"rgba8unorm"}get clearColor(){return ds(this.#i)}set clearColor(a){this.#i=vo(a,"target.clearColor")}get sampleCount(){return a0(this.options)}resize(a){if(this.#u("Target.resize"),this.#s)throw new k({code:"VGPU-TARGET-RESIZE-REENTRANT",message:"Cannot resize a target from its replacement callbacks.",where:"Target.resize"});if(t0({...this.options,size:a},this.device),!ri(this.#t,a)){this.#s=!0;try{let t=Object.freeze([...a]),n=this.#l(t),r=this.#n;this.#t=t,this.#n=n;try{this.#r()}finally{N0(r.all)}}finally{this.#s=!1}}}onDestroy(a){return this.#e.onDestroy(this,a)}onTexturesRecreated(a){return this.#u("Target.onTexturesRecreated"),this.#a.add(a),()=>{this.#a.delete(a)}}destroy(){if(!this.#o){this.#o=!0;try{this.#e.emit(this)}finally{this.#a.clear(),N0(this.#n.all)}}}renderPassDescriptor(a={}){this.#u("Target.renderPassDescriptor");let{clear:t=[0,0,0,1],preserve:n,clearDepth:r,clearStencil:i,depthReadOnly:o}=a;return{colorAttachments:this.colors.map((l,s)=>Lc(l,this.#n.msaaColors?.[s],t,n)),depthStencilAttachment:this.depth?kc(this.depth,n,r,i,o):void 0}}#u(a){if(this.#o)throw new k({code:"VGPU-TARGET-DESTROYED",message:`Target '${this.options.label??"target"}' is destroyed.`,where:a,fix:"Create a new target; destroyed targets cannot be resized or rendered."});ce(this.device,a)}#r(){let a=[];for(let t of[...this.#a])try{t()}catch(n){a.push(n)}if(a.length)throw a[0]}#l(a){let t=[],n=r=>{let i=this.device.createTexture(r);return t.push(i),i};try{let r=this.#c(a,n),i=this.sampleCount===4?this.#d(a,n):void 0,o=this.#f(a,n);return{colors:Object.freeze(r),msaaColors:i&&Object.freeze(i),depth:o,all:t}}catch(r){try{N0(t)}catch{}throw r}}#c(a,t){return cs(this.options).map((n,r)=>t({kind:"2d",size:a,format:n.format,usage:["render_attachment","texture_binding","copy_src"],sampleCount:1,label:this.options.label?`${this.options.label}.color${r}.resolve`:void 0}))}#d(a,t){return cs(this.options).map((n,r)=>t({kind:"2d",size:a,format:n.format,usage:["render_attachment"],sampleCount:4,label:this.options.label?`${this.options.label}.color${r}`:void 0}))}#f(a,t){let n=e0(this.options);return n?t({kind:"2d",size:a,format:n,usage:["render_attachment","texture_binding"],sampleCount:this.sampleCount,label:this.options.label?`${this.options.label}.depth`:void 0}):void 0}}});function gS(e,a){return new O0(e,a)}var F0,dE,O0,hS=w(()=>{te();F0=8,dE=globalThis.GPUMapMode?.READ??1;O0=class{querySet;capacity;#e;#a;#t;#n;#i;#o=0;#s=0;#u=-1;#r;#l=0;#c=0;#d=!1;#f=!1;constructor(a,t){this.capacity=t.capacity;let n=t.label??"vgpu.query-ring";this.#e=n;let r=t.capacity*F0;this.querySet=a.gpu.createQuerySet({type:t.type,count:t.capacity,label:n}),this.#a=a.createBuffer({size:r,usage:["query_resolve","copy_src"],label:`${n}.resolve`}),this.#t=Array.from({length:t.depth??3},(i,o)=>({buffer:a.createBuffer({size:r,usage:["map_read","copy_dst"],label:`${n}.staging${o}`}),mapPending:!1,retired:!1})),this.#n=t.trackSettled,this.#i=t.errorSink}encodeResolve(a,t){if(this.#r=void 0,this.#d||t<=0)return!1;let n=this.#p();if(!n)return!1;let r=Math.min(t,this.capacity);return a.resolveQuerySet(this.querySet,0,r,this.#a.gpu,0),a.copyBufferToBuffer(this.#a.gpu,0,n.buffer.gpu,0,r*F0),this.#r={staging:n,usedCount:r,seq:this.#s},this.#s+=1,this.#o+=1,!0}onSubmitted(a){let t=this.#r;if(this.#r=void 0,!t)return;t.staging.mapPending=!0,this.#l+=1;let n=t.staging.buffer.gpu.mapAsync(dE).then(()=>{let r=this.#h(t);t.seq<=this.#u||(this.#u=t.seq,a(r))}).catch(r=>{this.#v(r)}).finally(()=>{t.staging.mapPending=!1,this.#l-=1,this.#m()});this.#n?.(n)}#p(){for(let a=0;a<this.#t.length;a+=1){let t=this.#t[this.#o%this.#t.length];if(!t.retired)return t.mapPending?void 0:t;this.#o+=1}}#h(a){let t;try{t=new BigUint64Array(a.staging.buffer.gpu.getMappedRange().slice(0,a.usedCount*F0))}catch(n){throw this.#g(a.staging),n}try{a.staging.buffer.gpu.unmap()}catch(n){throw a.staging.retired=!0,n}return t}#g(a){try{a.buffer.gpu.unmap()}catch{a.retired=!0}}retain(){this.#c+=1}release(){this.#c>0&&(this.#c-=1),this.#m()}dispose(){this.#d||(this.#d=!0,this.#r=void 0,this.#m())}#m(){if(!(!this.#d||this.#f||this.#l>0||this.#c>0)){this.#f=!0,this.querySet.destroy(),this.#a.dispose();for(let a of this.#t)a.buffer.dispose()}}#v(a){let t=qw(this.#e,a),n=this.#i;if(!n){console.error(t);return}try{Promise.resolve(n(t)).catch(r=>{console.error(r)})}catch(r){console.error(r)}}}});function V0(e){let a=Be(e,"timer");return Zw(a,t=>new q0(a.device,t))}function fE(e){let a=1;for(;a<e;)a*=2;return a}function mE(e){return typeof e=="string"?`'${e}'`:String(e)}var vS,U0,yS,cE,G0,q0,bS=w(()=>{te();oi();bt();hS();vS=32,U0=4096,yS=U0/2,cE=1/1e6,G0=class{name;owner;constructor(a,t){this.name=a,this.owner=t}[hs](a){return{owner:this.owner,timestampWrites:this.owner.attachSpan(this,a.frame,a.device)}}};q0=class{#e;#a;#t=new Map;#n=new Set;#i;#o=vS*2;#s=vS*2;#u;#r=[];#l=new Set;#c=0;#d;#f=0;#p=-1;#h=new Map;#g=!1;constructor(a,t={}){if(!a.features.has("timestamp-query"))throw rr('timer(gpu) needs the "timestamp-query" device feature \u2014 request it at init: init({ requiredFeatures: ["timestamp-query"] }).','Pass init({ requiredFeatures: ["timestamp-query"] }) on an adapter that supports it; gate optional timing on gpu.device.features.has("timestamp-query").');this.#e=a,this.#a=t,this.#i=this.#x()}span(a){if(this.#y("Timer.span"),typeof a!="string"||a.length===0)throw rr(`span name received ${mE(a)}; expected a non-empty string.`,'Name each timed pass, e.g. timer.span("shadows").',"Timer.span");let t=this.#t.get(a);return t||(t=new G0(a,this),this.#t.set(a,t)),t}onResults(a){return this.#y("Timer.onResults"),this.#n.add(a),()=>{this.#n.delete(a)}}dispose(){this.#g||(this.#g=!0,this.#n.clear(),this.#t.clear(),this.#l.clear(),this.#r=[],this.#d=void 0,this.#i.dispose(),this.#a.onDispose?.())}attachSpan(a,t,n){if(this.#y("Frame.pass"),n!==this.#e)throw rr(`span '${a.name}' belongs to a timer created on a different gpu; timestamp queries cannot cross devices.`,"Create one timer(gpu) per gpu and use its spans only with that gpu's frames.","Frame.pass");if(t!==this.#u&&this.#m(t),this.#l.has(a.name))throw rr(`duplicate span '${a.name}' in one frame; each result key holds a single begin/end pair per frame.`,`Use one timer.span(name) per pass per frame, e.g. timer.span("${a.name}-2") for the second pass.`,"Frame.pass");if(this.#l.size>=yS)throw ww(yS,U0);this.#l.add(a.name);let r=this.#l.size*2-2;if(this.#s<r+2&&(this.#s=r+2),!(r+2>this.#i.capacity))return this.#c=r+2,this.#r.push({name:a.name,begin:r}),this.#_(t),{querySet:this.#i.querySet,beginningOfPassWriteIndex:r,endOfPassWriteIndex:r+1}}finalizeFrame(a,t){this.#d=void 0,!(this.#g||a!==this.#u||this.#c===0)&&this.#i.encodeResolve(t,this.#c)&&(this.#d=[...this.#r])}frameSubmitted(a){if(this.#b(a),a!==this.#u||this.#g)return;let t=this.#d;if(this.#d=void 0,!t||t.length===0)return;let n=this.#f;this.#f+=1,this.#i.onSubmitted(r=>{n<=this.#p||(this.#p=n,this.#v(t,r))})}frameAbandoned(a){a===this.#u&&(this.#d=void 0),this.#b(a)}#m(a){this.#s>this.#i.capacity&&(this.#i.dispose(),this.#o=Math.min(U0,fE(this.#s)),this.#i=this.#x()),this.#s=this.#o,this.#u=a,this.#r=[],this.#l.clear(),this.#c=0}#v(a,t){let n={};for(let{name:i,begin:o}of a){let l=t[o]??0n,s=t[o+1]??0n;n[i]=s>l?Number(s-l)*cE:0}let r=Object.freeze(n);for(let i of[...this.#n])try{i(r)}catch(o){console.error(o)}}#_(a){this.#h.has(a)||(this.#h.set(a,this.#i),this.#i.retain())}#b(a){let t=this.#h.get(a);t&&(this.#h.delete(a),t.release())}#x(){return gS(this.#e,{type:"timestamp",capacity:this.#o,label:"vgpu.timer",trackSettled:this.#a.trackSettled,errorSink:this.#a.errorSink})}#y(a){if(this.#g)throw rr("the timer is disposed.","Create a new timer with timer(gpu).",a)}}});function H0(e){return Lh("browser",e)}var ma=w(()=>{Qw();iS();oS();Vc();k0();mS();f0();Dc();pS();bS();r3()});function xS(e,a=24){let t=Math.min(a,Math.max(1,Math.floor(e))),n=t/3,r=Array.from({length:a},(o,l)=>l<t?Math.exp(-.5*l*l/(n*n)):0),i=r[0]+2*r.slice(1,t).reduce((o,l)=>o+l,0);return r.map(o=>o/i)}function _S(e,a,t){return!Number.isFinite(e)||!(t>a)?0:Math.min(1,Math.max(0,(e-a)/(t-a)))}var Co,pF,$0,W0,pr=w(()=>{Co=[6,10,14,18],pF=Co.at(-1),$0=[2,4,8,16],W0=[1,.8,.55]});function wS(e,a){if(!e)return[];let t=[];return e.has(Ss)&&t.push(Ss),a&&e.has("timestamp-query")&&t.push("timestamp-query"),t}function Ls(e,a){return a<3&&e.has(Ss)?pE:gE}var Ss,pE,gE,$c=w(()=>{pr();Ss="rg11b10ufloat-renderable",pE="rg11b10ufloat",gE="rgba16float"});function CS(e,a){if(!(e.width>0)||!(e.height>0))return;let t=Wc(a.left-e.left,0,e.width),n=Wc(a.top-e.top,0,e.height),r=Wc(a.left+a.width-e.left,0,e.width),i=Wc(a.top+a.height-e.top,0,e.height);if(!(r-t<1||i-n<1))return{left:t/e.width,top:n/e.height,right:r/e.width,bottom:i/e.height}}function PS(e,a){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let o of e)for(let[l,s,u]of a){let d=o[0]*l+o[4]*s+o[8]*u+o[12],c=o[1]*l+o[5]*s+o[9]*u+o[13],f=o[3]*l+o[7]*s+o[11]*u+o[15];if(!Number.isFinite(f)||Math.abs(f)<1e-6)continue;let p=d/f,h=c/f;t=Math.min(t,p),n=Math.min(n,h),r=Math.max(r,p),i=Math.max(i,h)}return[t,n,r,i].every(Number.isFinite)?{x0:t,y0:n,x1:r,y1:i}:{x0:-1,y0:-1,x1:1,y1:1}}function hE(e,a){return{scale:1,offset:[a.left+a.right-1-(e.x0+e.x1)/2,1-a.top-a.bottom-(e.y0+e.y1)/2]}}function IS(e,a,t,n,r=36){let i=Math.max(1e-4,t),o=Math.max(i,n),l=a(o);for(let s=0;s<8&&!kS(l,e);s++)o*=2,l=a(o);for(let s=0;s<r;s++){let u=(i+o)/2,d=a(u);kS(d,e)?(o=u,l=d):i=u}return{distance:o,bounds:l,framing:hE(l,e)}}function MS(e,a){if(a.scale===si.scale&&a.offset[0]===0&&a.offset[1]===0)return e;let t=new Float32Array(e);for(let n=0;n<4;n++){let r=n*4,i=e[r+3];t[r]=e[r]*a.scale+i*a.offset[0],t[r+1]=e[r+1]*a.scale+i*a.offset[1]}return t}function ES(e){let a=Math.max(e.scale,1e-4);return[Math.max(1,(1+Math.abs(e.offset[0]))/a),Math.max(1,(1+Math.abs(e.offset[1]))/a)]}function Wc(e,a,t){return Math.min(t,Math.max(a,e))}function kS(e,a){let t=(a.right-a.left)*2,n=(a.bottom-a.top)*2;return e.x1-e.x0<=t&&e.y1-e.y0<=n}var si,jc=w(()=>{si=Object.freeze({scale:1,offset:Object.freeze([0,0])})});function TS(e,a){if(e.buffer!==a.buffer||e.byteLength===0||a.byteLength===0)return!1;let t=e.byteOffset+e.byteLength,n=a.byteOffset+a.byteLength;return e.byteOffset<n&&a.byteOffset<t}function ui(e){return Number.isFinite(e)&&Number.isFinite(Math.fround(e))}function pa(e,a,t,n,r){return new k({code:e,message:`${a} received invalid ${t}: ${n}.`,fix:r,where:`${a}.${t}`})}function AS(e,a,t,n,r="values"){return new k({code:"VGPU-SPATIAL-SIZE",message:`${e} received ${a} with ${t} ${r}; exactly ${n} are required.`,fix:`Allocate ${a} with exactly ${n} ${r}.`,where:`${e}.${a}`})}function Wa(e,a,t,n,r){if(e.length!==a)throw pa(r,t,n,`length is ${e.length}, expected ${a}`,`Pass exactly ${a} finite number${a===1?"":"s"} for ${n}.`);let i=new Array(a);for(let o=0;o<a;o++){let l=e[o];if(!Number.isFinite(l))throw pa(r,t,`${n}[${o}]`,`${String(l)} is not finite`,`Pass finite numbers for every ${n} component.`);i[o]=l}return i}var Xc=w(()=>{te()});function Qc(e,a){Po(a,"composeMatrix","out");let t=e.position===void 0?[0,0,0]:Wa(e.position,3,"composeMatrix","position","VGPU-SCENE-VALUE"),n;if(e.quaternion!==void 0)n=vE(Wa(e.quaternion,4,"composeMatrix","quaternion","VGPU-SCENE-VALUE"),"composeMatrix","quaternion");else if(e.rotation!==void 0){let o=Wa(e.rotation,3,"composeMatrix","rotation","VGPU-SCENE-VALUE");n=yE(o[0],o[1],o[2])}else n=[0,0,0,1];let r;if(e.scale===void 0)r=[1,1,1];else if(typeof e.scale=="number"){if(!Number.isFinite(e.scale))throw pa("VGPU-SCENE-VALUE","composeMatrix","scale",`${String(e.scale)} is not finite`,"Pass one finite scale or exactly three finite scale components.");r=[e.scale,e.scale,e.scale]}else r=Wa(e.scale,3,"composeMatrix","scale","VGPU-SCENE-VALUE");let i=bE(t,n,r);return Q0(i,a,"composeMatrix"),a}function DS(e,a,t){Po(e,"multiplyMatrices","a"),Po(a,"multiplyMatrices","b"),Po(t,"multiplyMatrices","out");let n=X0(e,"multiplyMatrices","a"),r=X0(a,"multiplyMatrices","b"),i=xE(n,r);return Q0(i,t,"multiplyMatrices"),t}function RS(e,a){Po(e,"invertAffine","matrix"),Po(a,"invertAffine","out");let t=X0(e,"invertAffine","matrix");wE(t,"invertAffine","matrix");let n=_E(t,"invertAffine");return Q0(n,a,"invertAffine",zS("invertAffine")),a}function Po(e,a,t){if(e.length!==16)throw AS(a,t,e.length,16)}function X0(e,a,t){return Wa(e,16,a,t,"VGPU-SCENE-VALUE")}function vE(e,a,t){let n=Math.hypot(e[0],e[1],e[2],e[3]);if(n===0||!Number.isFinite(n))throw pa("VGPU-SCENE-VALUE",a,t,"the quaternion has zero or non-finite length","Pass a finite, nonzero XYZW quaternion.");return[e[0]/n,e[1]/n,e[2]/n,e[3]/n]}function yE(e,a,t){let n=Math.cos(e/2),r=Math.sin(e/2),i=Math.cos(a/2),o=Math.sin(a/2),l=Math.cos(t/2),s=Math.sin(t/2);return[r*i*l+n*o*s,n*o*l-r*i*s,n*i*s+r*o*l,n*i*l-r*o*s]}function bE(e,a,t){let n=a[0],r=a[1],i=a[2],o=a[3],l=n+n,s=r+r,u=i+i,d=n*l,c=n*s,f=n*u,p=r*s,h=r*u,y=i*u,_=o*l,m=o*s,g=o*u,v=t[0],b=t[1],S=t[2];return[(1-(p+y))*v,(c+g)*v,(f-m)*v,0,(c-g)*b,(1-(d+y))*b,(h+_)*b,0,(f+m)*S,(h-_)*S,(1-(d+p))*S,0,e[0],e[1],e[2],1]}function xE(e,a){let t=new Array(16);for(let n=0;n<4;n++){let r=n*4,i=a[r],o=a[r+1],l=a[r+2],s=a[r+3];t[r]=e[0]*i+e[4]*o+e[8]*l+e[12]*s,t[r+1]=e[1]*i+e[5]*o+e[9]*l+e[13]*s,t[r+2]=e[2]*i+e[6]*o+e[10]*l+e[14]*s,t[r+3]=e[3]*i+e[7]*o+e[11]*l+e[15]*s}return t}function _E(e,a){let t=e[0],n=e[1],r=e[2],i=e[4],o=e[5],l=e[6],s=e[8],u=e[9],d=e[10],c=o*d-l*u,f=l*s-i*d,p=i*u-o*s,h=t*c+n*f+r*p;if(h===0||!Number.isFinite(h))throw zS(a);let y=1/h,_=c*y,m=f*y,g=p*y,v=(r*u-n*d)*y,b=(t*d-r*s)*y,S=(n*s-t*u)*y,M=(n*l-r*o)*y,P=(r*i-t*l)*y,D=(t*o-n*i)*y,N=e[12],R=e[13],B=e[14];return[_,v,M,0,m,b,P,0,g,S,D,0,-(_*N+m*R+g*B),-(v*N+b*R+S*B),-(M*N+P*R+D*B),1]}function wE(e,a,t){if(e[3]!==0||e[7]!==0||e[11]!==0||e[15]!==1)throw pa("VGPU-SCENE-VALUE",a,t,"the matrix is not affine (indices 3, 7, 11, 15 must be 0, 0, 0, 1)","Pass a finite affine matrix with an exact [0, 0, 0, 1] bottom row.")}function Q0(e,a,t,n){SE(e,t,n);for(let r=0;r<16;r++)a[r]=e[r]}function SE(e,a,t){for(let n=0;n<16;n++)if(!ui(e[n]))throw t??pa("VGPU-SCENE-VALUE",a,`result[${n}]`,"the result is not representable as finite float32","Use finite inputs whose composed or multiplied result fits in float32.")}function zS(e){return new k({code:"VGPU-SPATIAL-SINGULAR",message:`${e} cannot invert a matrix with a zero or non-finite determinant, or an inverse outside finite float32 range.`,fix:"Restore an invertible finite affine matrix and use scales whose inverse is representable as finite float32; the output was left unchanged.",where:e})}var NS=w(()=>{te();Xc()});function K0(e={}){return new Kc("group",e)}function BS(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Cs(e,a,t,n=!0){let r=Wa(e,3,a,t,"VGPU-SCENE-VALUE");if(n)for(let i=0;i<3;i++)Z0(r[i],a,`${t}[${i}]`);return r}function Z0(e,a,t){if(!ui(e))throw pa("VGPU-SCENE-VALUE",a,t,`${String(e)} is not representable as finite float32`,`Pass a finite float32-representable value for ${t}.`)}function kE(e,a){let t=Wa(e,4,a,"quaternion","VGPU-SCENE-VALUE"),n=Math.hypot(t[0],t[1],t[2],t[3]);if(n===0||!Number.isFinite(n))throw pa("VGPU-SCENE-VALUE",a,"quaternion","the quaternion has zero or non-finite length","Pass a finite, nonzero XYZW quaternion.");let r=t.map(i=>i/n);for(let i=0;i<4;i++)Z0(r[i],a,`quaternion[${i}]`);return r}function CE(e,a,t){let n=Math.cos(e/2),r=Math.sin(e/2),i=Math.cos(a/2),o=Math.sin(a/2),l=Math.cos(t/2),s=Math.sin(t/2);return[r*i*l+n*o*s,n*o*l-r*i*s,n*i*s+r*o*l,n*i*l-r*o*s]}function PE(e,a,t){let n=e[0]-a[0],r=e[1]-a[1],i=e[2]-a[2],o=Math.hypot(n,r,i);if(o===0)return[0,0,0,1];n/=o,r/=o,i/=o;let l=t[1]*i-t[2]*r,s=t[2]*n-t[0]*i,u=t[0]*r-t[1]*n,d=Math.hypot(l,s,u);d===0&&(l=i,s=0,u=-n,d=Math.hypot(l,s,u),d===0&&(l=1,s=0,u=0,d=1)),l/=d,s/=d,u/=d;let c=r*u-i*s,f=i*l-n*u,p=n*s-r*l;return IE(l,s,u,c,f,p,n,r,i)}function IE(e,a,t,n,r,i,o,l,s){let u,d=e+r+s;if(d>0){let f=.5/Math.sqrt(d+1);u=[(i-l)*f,(o-t)*f,(a-n)*f,.25/f]}else if(e>r&&e>s){let f=2*Math.sqrt(1+e-r-s);u=[.25*f,(n+a)/f,(o+t)/f,(i-l)/f]}else if(r>s){let f=2*Math.sqrt(1+r-e-s);u=[(n+a)/f,.25*f,(l+i)/f,(o-t)/f]}else{let f=2*Math.sqrt(1+s-e-r);u=[(o+t)/f,(l+i)/f,.25*f,(a-n)/f]}let c=Math.hypot(u[0],u[1],u[2],u[3]);return u.map(f=>f/c)}function ME(e,a,t){let n=t[0],r=t[1],i=t[2];e[0]=a[0]*n+a[4]*r+a[8]*i+a[12],e[1]=a[1]*n+a[5]*r+a[9]*i+a[13],e[2]=a[2]*n+a[6]*r+a[10]*i+a[14]}function EE(e,a,t){let n=t[0],r=t[1],i=t[2];e[0]=a[0]*n+a[4]*r+a[8]*i,e[1]=a[1]*n+a[5]*r+a[9]*i,e[2]=a[2]*n+a[6]*r+a[10]*i}function TE(e,a){return new k({code:"VGPU-SCENE-CYCLE",message:`add() would make '${a}' an ancestor of itself.`,fix:"Remove the ancestor link first, or attach a different node.",where:e})}var LE,Kc,FS=w(()=>{te();NS();Xc();LE=new Float32Array([0,1,0]),Kc=class e{kind;label;visible=!0;#e=new Float32Array(3);#a=new Float32Array([0,0,0,1]);#t=new Float32Array([1,1,1]);#n=BS();#i=BS();#o=new Float32Array(3);#s=!1;#u=!1;#r=null;#l=[];constructor(a,t={}){if(this.kind=a,this.label=void 0,this.#c(t),t.children!==void 0){for(let n=0;n<t.children.length;n++)if(!(t.children[n]instanceof e))throw pa("VGPU-SCENE-VALUE","SceneNode",`children[${n}]`,"the value is not a SceneNode","Pass only SceneNode values in children.");this.add(...t.children)}}set(a){return this.#c(a),this}lookAt(a,t=LE){let n=`${this.label??this.kind}.lookAt`,r=Array.from(new Float32Array(Cs(a,n,"target"))),i=Array.from(new Float32Array(Cs(t,n,"up"))),o=this.worldPosition,l=r[0]===o[0]&&r[1]===o[1]&&r[2]===o[2],s=Array.from(this.#e);if(this.#r!==null){let c=new Float32Array(16);try{RS(this.#r.worldMatrix,c)}catch(f){throw f.code!=="VGPU-SPATIAL-SINGULAR"?f:new k({code:"VGPU-SPATIAL-SINGULAR",message:`${n} cannot compensate a parent with a singular or non-representable world inverse.`,fix:"Restore an invertible finite affine parent with representable scales before calling lookAt(); the quaternion was left unchanged.",where:n,cause:f})}if(l)return this.#a.set([0,0,0,1]),this.#d(),this;ME(r,c,r),EE(i,c,i)}else if(l)return this.#a.set([0,0,0,1]),this.#d(),this;let u=PE(s,r,i),d=new Float32Array(16);return Qc({position:this.#e,quaternion:u,scale:this.#t},d),this.#a.set(u),this.#d(),this}add(...a){let t=`${this.label??this.kind}.add`;for(let n=0;n<a.length;n++){let r=a[n];if(!(r instanceof e))throw pa("VGPU-SCENE-VALUE",t,`nodes[${n}]`,"the value is not a SceneNode","Pass only SceneNode values to add().");for(let i=this;i!==null;i=i.#r)if(i===r)throw TE(t,r.label??r.kind)}for(let n of a)n.#r!==null&&n.#r.#p(n),n.#r=this,this.#l.push(n),n.#f();return this}remove(...a){for(let t of a)t.#r===this&&this.#p(t);return this}removeFromParent(){return this.#r!==null&&this.#r.#p(this),this}traverse(a){let t=[this];for(;t.length>0;){let n=t.pop();a(n);for(let r=n.#l.length-1;r>=0;r--)t.push(n.#l[r])}}get parent(){return this.#r}get children(){return this.#l}get position(){return this.#e}get quaternion(){return this.#a}get scale(){return this.#t}get localMatrix(){return this.#s&&(Qc({position:this.#e,quaternion:this.#a,scale:this.#t},this.#n),this.#s=!1),this.#n}get worldMatrix(){let a=[];for(let t=this;t!==null;t=t.#r)a.push(t);for(let t=a.length-1;t>=0;t--){let n=a[t];if(!n.#u&&!n.#s)continue;let r=n.localMatrix;n.#r===null?n.#i.set(r):DS(n.#r.#i,r,n.#i),n.#u=!1}return this.#i}get worldPosition(){let a=this.worldMatrix;return this.#o[0]=a[12],this.#o[1]=a[13],this.#o[2]=a[14],this.#o}#c(a){let t=`${this.label??this.kind}.set`,n=a.position===void 0?Array.from(this.#e):Cs(a.position,t,"position"),r=Array.from(this.#a);if(a.quaternion!==void 0)r=kE(a.quaternion,t);else if(a.rotation!==void 0){let p=Cs(a.rotation,t,"rotation",!1);r=CE(p[0],p[1],p[2])}let i=Array.from(this.#t);a.scale!==void 0&&(typeof a.scale=="number"?(Z0(a.scale,t,"scale"),i=[a.scale,a.scale,a.scale]):i=Cs(a.scale,t,"scale"));let o=a.visible===void 0?this.visible:a.visible;if(typeof o!="boolean")throw pa("VGPU-SCENE-VALUE",t,"visible","the value is not a boolean","Pass true or false for visible.");let l=a.label===void 0?this.label:a.label;if(l!==void 0&&typeof l!="string")throw pa("VGPU-SCENE-VALUE",t,"label","the value is not a string","Pass a string for label.");let s=new Float32Array(n),u=new Float32Array(r),d=new Float32Array(i),c=new Float32Array(16);Qc({position:s,quaternion:u,scale:d},c);let f=a.position!==void 0||a.rotation!==void 0||a.quaternion!==void 0||a.scale!==void 0;f&&(this.#e.set(s),this.#a.set(u),this.#t.set(d)),this.visible=o,this.label=l,f&&this.#d()}#d(){this.#s=!0,this.#f()}#f(){let a=[this];for(;a.length>0;){let t=a.pop();if(!t.#u){t.#u=!0;for(let n of t.#l)a.push(n)}}}#p(a){let t=this.#l.indexOf(a);t>=0&&this.#l.splice(t,1),a.#r=null,a.#f()}}});function J0(e,a,t){AE(e,"perspective"),BE(a,"perspective","aspect"),Ps(t,16,"perspective","out");let n=1/Math.tan(e.fov*Math.PI/360),r=1/(e.near-e.far),i=Y0([n/a,0,0,0,0,n,0,0,0,0,e.far*r,-1,0,0,e.far*e.near*r,0],"perspective","out");return t.set(i),t}function ev(e,a,t){let n=NE(e.position,"viewMatrices","pose.position"),r=DE(e.quaternion,"viewMatrices","pose.quaternion");Ps(a,16,"viewMatrices","projection");let i=Wa(a,16,"viewMatrices","projection","VGPU-CAMERA-VALUE");if(Ps(t.view,16,"viewMatrices","out.view"),Ps(t.viewProjection,16,"viewMatrices","out.viewProjection"),TS(t.view,t.viewProjection))throw zE("viewMatrices","out.view","out.view and out.viewProjection overlap","Allocate disjoint view and viewProjection output matrices.");let o=r[0],l=r[1],s=r[2],u=r[3],d=o*o,c=o*l,f=o*s,p=l*l,h=l*s,y=s*s,_=u*o,m=u*l,g=u*s,v=1-2*(p+y),b=2*(c+g),S=2*(f-m),M=2*(c-g),P=1-2*(d+y),D=2*(h+_),N=2*(f+m),R=2*(h-_),B=1-2*(d+p),F=n[0],G=n[1],X=n[2],De=Y0([v,M,N,0,b,P,R,0,S,D,B,0,-(v*F+b*G+S*X),-(M*F+P*G+D*X),-(N*F+R*G+B*X),1],"viewMatrices","out.view"),be=Y0(RE(i,De),"viewMatrices","out.viewProjection");t.view.set(De),t.viewProjection.set(be)}function AE(e,a){if(!Number.isFinite(e.fov)||e.fov<=0||e.fov>=180)throw di(a,"lens.fov",`${String(e.fov)} is outside the open interval (0, 180) degrees`,"Pass a finite vertical field of view strictly between 0 and 180 degrees.");if(!Number.isFinite(e.near)||e.near<=0)throw di(a,"lens.near",`${String(e.near)} is not finite and positive`,"Pass a finite positive near plane.");if(!Number.isFinite(e.far)||e.far<=e.near)throw di(a,"lens.far",`${String(e.far)} is not finite and greater than near`,"Pass a finite far plane greater than near.")}function Y0(e,a,t){for(let n=0;n<e.length;n++)if(!ui(e[n]))throw di(a,`${t}[${n}]`,"the result is not representable as finite float32","Use finite camera values whose result fits in float32.");return new Float32Array(e)}function DE(e,a,t){Ps(e,4,a,t);let n=Wa(e,4,a,t,"VGPU-CAMERA-VALUE"),r=Math.hypot(n[0],n[1],n[2],n[3]);if(r===0||!Number.isFinite(r))throw di(a,t,"the quaternion has zero or non-finite length","Pass a finite nonzero XYZW quaternion.");return n.map(i=>i/r)}function RE(e,a){let t=new Array(16);for(let n=0;n<4;n++){let r=n*4,i=a[r],o=a[r+1],l=a[r+2],s=a[r+3];t[r]=e[0]*i+e[4]*o+e[8]*l+e[12]*s,t[r+1]=e[1]*i+e[5]*o+e[9]*l+e[13]*s,t[r+2]=e[2]*i+e[6]*o+e[10]*l+e[14]*s,t[r+3]=e[3]*i+e[7]*o+e[11]*l+e[15]*s}return t}function Ps(e,a,t,n){if(e.length!==a)throw OS(t,n,e.length,a)}function zE(e,a,t,n){return new k({code:"VGPU-CAMERA-ALIAS",message:`${e} cannot use overlapping camera storage: ${t}.`,fix:n,where:`${e}.${a}`})}function NE(e,a,t){if(e.length!==3)throw OS(a,t,e.length,3);let n=Wa(e,3,a,t,"VGPU-CAMERA-VALUE");for(let r=0;r<n.length;r++)if(!ui(n[r]))throw di(a,`${t}[${r}]`,"the value is outside finite float32 range",`Pass ${t} components representable as finite float32 values.`);return n}function BE(e,a,t){if(!Number.isFinite(e)||e<=0)throw di(a,t,`${String(e)} is not finite and positive`,`Pass a finite positive ${t}.`)}function di(e,a,t,n){return pa("VGPU-CAMERA-VALUE",e,a,t,n)}function OS(e,a,t,n){return new k({code:"VGPU-CAMERA-SIZE",message:`${e} received ${a} with ${t} values; exactly ${n} are required.`,fix:`Allocate ${a} with exactly ${n} values.`,where:`${e}.${a}`})}var TF,AF,US=w(()=>{te();Xc();TF=Math.PI/2,AF=180-1e-4});var GS=w(()=>{FS();US()});function qS(e){let a={position:av(e.position),quaternion:new Float32Array(4),target:av(e.target),up:av(e.up??[0,1,0]),lens:{fov:e.fov,near:e.near,far:e.far},aspect:e.aspect,projection:new Float32Array(16),view:new Float32Array(16),viewProjection:new Float32Array(16)};return FE(a),a}function FE(e){let a=K0({position:e.position}).lookAt(e.target,e.up);e.quaternion.set(a.quaternion),J0(e.lens,e.aspect,e.projection),ev(e,e.projection,e)}function av(e){return new Float32Array([e[0],e[1],e[2]])}var VS=w(()=>{GS()});function Jc(e){return Number.isFinite(e)?Math.min(HS.max,Math.max(HS.min,e)):Zc}function QS(e){return Number.isFinite(e)?Math.min($S.fov.max,Math.max($S.fov.min,e)):Io}function KS(e,a){let t=Math.cos(a),n=Math.sin(a);return[e[0]*t-e[1]*n,e[0]*n+e[1]*t]}function VE(e){let a=Math.min(1,Math.max(0,e));return[J.a[0]+(J.c[0]-J.a[0])*a,J.a[1]+(J.c[1]-J.a[1])*a]}function HE(e,a,t=Zc){let n=[a[0]-e[0],a[1]-e[1]],r=Math.hypot(n[0],n[1]);if(!Number.isFinite(r)||r<=1e-8)throw new Error("A collimated light needs distinct finite center and target points.");return{center:e,direction:[n[0]/r,n[1]/r],beamHalfWidth:Jc(t)*.5}}function ov(e,a=Zc,t=.5){let n=[J.a[0]-J.c[0],J.a[1]-J.c[1]],r=Math.hypot(n[0],n[1]),i=[-n[1]/r,n[0]/r],o=KS(i,nv(-e)),l=Jc(a),s=Math.min(.45,l/(2*r*Math.max(.05,Math.abs(Math.cos(nv(e)))))+1e-4),u=VE(Math.min(1-s,Math.max(s,t)));return HE([u[0]-o[0]*WS,u[1]-o[1]*WS],u,l)}var gr,Zc,HS,tv,Is,rv,yn,ye,jS,Yc,OE,Io,ut,$S,Ms,UE,XS,iv,GE,dt,nv,ja,qE,ci,J,XF,WS,ZS,QF,ef,KF,fi,hr,af,tf,YS,nf,$E,JS,Mo,Gt,rf,eL,aL,tL,nL,rL,iL,ga=w(()=>{gr={stylized:{base:1.245,strength:.06},crown:{base:1.5046,strength:.0042},flint:{base:1.664,strength:.0105}},Zc=.025,HS={min:.01,max:.2,step:.005},tv={top:-35,bottom:75},Is={top:{min:-85,max:85,step:1},bottom:{min:-85,max:85,step:1}},rv={beamOpacity:1,edgeFalloff:16,rainbowFalloffRate:3.8,rainbowFalloffPower:3.7},yn={beamOpacity:{min:0,max:1,step:.01},edgeFalloff:{min:0,max:16,step:.1},rainbowFalloffRate:{min:0,max:40,step:.1},rainbowFalloffPower:{min:.25,max:8,step:.05}},ye={wall:{normalStrength:{min:0,max:3,step:.05},lightmapGamma:{min:.5,max:4,step:.05},shadowContrast:{min:.25,max:8,step:.05},shadowPivot:{min:.05,max:.95,step:.01},shadowFloor:{min:0,max:1.2,step:.01},highlightExposure:{min:.25,max:8,step:.01},ambientFill:{min:0,max:2.5,step:.01}},caustic:{strength:{min:0,max:4,step:.01},coverage:{min:0,max:1,step:.01},normalInfluence:{min:0,max:1,step:.01},normalElevation:{min:5,max:85,step:1}},output:{exposure:{min:.25,max:2,step:.01}}},jS=["aces","neutral","reinhard","clamp"],Yc={aces:0,neutral:1,reinhard:2,clamp:3},OE={wall:{normalStrength:.6,lightmapGamma:.65,shadowContrast:6.85,shadowPivot:.9,shadowFloor:.87,highlightExposure:3.31,ambientFill:.42},caustic:{strength:1.9,coverage:.86,normalInfluence:1,normalElevation:35},output:{exposure:1,toneMapping:"aces"}},Io=48,ut=1.25,$S={fov:{min:20,max:70,step:1}},Ms={base:{min:1.2,max:2.1,step:.001},strength:{min:0,max:.2,step:5e-4}},UE={dark:{ior:1.645,absorption:[1,1,.54]},light:{ior:1.645,absorption:[0,0,0]}},XS={transmission:UE,reflection:{dark:{reflectionStrength:2.14,environmentExposure:2.3},light:{reflectionStrength:3,environmentExposure:4}}},iv={bloomStrength:{min:0,max:3,step:.05},bloomThreshold:{min:0,max:4,step:.05},bloomRadius:{min:.25,max:3,step:.05}},GE={bloomStrength:.7,bloomThreshold:.1,bloomRadius:.25};dt={dispersion:"stylized",spectralDispersion:{base:1.2,strength:.1},view:"glass",cameraFov:Io,beamWidth:Zc,beamMouseY:tv,lightFade:rv,lightMode:OE,wallColor:"#000000",wireframe:!1,lightWireframe:!1,environmentDebug:!1,glass:XS,postprocess:GE},nv=e=>e*Math.PI/180;ja=.57,qE=0,ci=[0,0],J=(()=>{let e=ja/Math.sqrt(3),a=t=>{let n=KS([e,0],nv(t+qE));return[ci[0]+n[0],ci[1]+n[1]]};return{a:a(90),b:a(210),c:a(330)}})(),XF=[(J.a[0]+J.c[0])/2,(J.a[1]+J.c[1])/2];WS=6.5,ZS=60,QF={min:tv.top,max:tv.bottom},ef=ZS;KF=ov(ZS),fi=.5,hr={min:400,max:700},af=128,tf=24,YS=88,nf=3,$E=.3,JS=.015,Mo=JS,Gt=JS+$E,rf=(Mo+Gt)*.5,eL={...XS,environmentRotation:[0,0,0]},aL=0,tL=0,nL=3.5,rL=.08,iL=.12});function Eo(e,a=0,t=0,n=ut,r=Io){let i=nL,o=of(aL+uL(a,-1,1)*i),l=of(tL-uL(t,-1,1)*i),s=Math.cos(l),u=[Math.sin(o)*s*n,Math.sin(l)*n,Math.cos(o)*s*n],d=cL([-u[0],-u[1],-u[2]]),c=cL(dL(d,[0,1,0])),f=qS({fov:r,aspect:e,near:.05,far:4*n,position:u,target:[0,0,0]});return{camera:f,viewProjection:f.viewProjection,position:u,forward:d,right:c,up:dL(c,d)}}function fL(e,a=ut,t=Io){if(e===oL&&a===lL&&t===sL)return lv;let n=0;for(let r of[-1,0,1])for(let i of[-1,0,1])n=Math.max(n,jE(e,r,i,a,t));return oL=e,lL=a,sL=t,lv=n*WE,lv}function jE(e,a=0,t=0,n=ut,r=Io){let i=Eo(e,a,t,n,r),o=Math.tan(of(r)/2),l=0;for(let s of[-1,1])for(let u of[-1,1]){let d=[0,1,2].map(h=>i.forward[h]+i.right[h]*s*o*e+i.up[h]*u*o);if(d[2]>=0)return 1/0;let c=-i.position[2]/d[2],f=i.position[0]+d[0]*c,p=i.position[1]+d[1]*c;l=Math.max(l,Math.abs(f)/e,Math.abs(p))}return l}function mL(e){let[a,t,n]=e.map(of),[r,i]=[Math.sin(a),Math.cos(a)],[o,l]=[Math.sin(t),Math.cos(t)],[s,u]=[Math.sin(n),Math.cos(n)];return new Float32Array([l*u,l*s,-o,0,r*o*u-i*s,r*o*s+i*u,r*l,0,i*o*u+r*s,i*o*s-r*u,i*l,0,0,0,0,1])}function of(e){return e*Math.PI/180}function uL(e,a,t){return Math.min(t,Math.max(a,e))}function dL(e,a){return[e[1]*a[2]-e[2]*a[1],e[2]*a[0]-e[0]*a[2],e[0]*a[1]-e[1]*a[0]]}function cL(e){let a=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/a,e[1]/a,e[2]/a]}var WE,oL,lL,sL,lv,lf=w(()=>{VS();ga();WE=1.02,oL=0,lL=0,sL=0,lv=0});function fv(e,a,t){let n=e*.001;return a+t/(n*n)}function uf(e,a,t,n){let r=[e.a,e.b,e.c],i;for(let o=0;o<3;o++){let l=r[o],s=r[(o+1)%3],u=cv(s,l),d=sv(t,u);if(d===0)continue;let c=cv(l,a),f=sv(c,u)/d,p=sv(c,t)/d;f<=n||p<0||p>1||i&&i.t<=f||(i={t:f,normal:yL([u[1],-u[0]]),edge:o})}return i}function gL(e,a,t){let n=-df(e,a),r=t*t*(1-n*n);if(r>1)return;let i=Math.sqrt(1-r);return dv(vr(e,t),vr(a,t*n-i))}function QE(e,a){return cv(e,vr(a,2*df(e,a)))}function hL(e,a,t,n){let r=Math.min(1,Math.max(0,-df(e,a))),i=t/n,o=i*i*(1-r*r);if(o>=1)return 0;let l=Math.sqrt(1-o),s=t*r-n*l,u=t*r+n*l,d=t*l-n*r,c=t*l+n*r;return 1-.5*((s/u)**2+(d/c)**2)}function cf(e,a,t,n,r=nf){let i=uf(e,a,t,pL);if(!i||df(t,i.normal)>=0)return;let o=dv(a,vr(t,i.t)),l=gL(t,i.normal,1/n);if(!l)return;let s=[o],u=[i.edge],d=hL(t,i.normal,1,n),c=d;for(let f=0;f<=r;f++){let p=uf(e,o,l,pL);if(!p)return;o=dv(o,vr(l,p.t)),s.push(o),u.push(p.edge);let h=gL(l,vr(p.normal,-1),n);if(h)return c*=hL(l,vr(p.normal,-1),n,1),{origin:o,direction:yL(h),bounces:f,points:s,edges:u,transmission:c,entryTransmission:d};l=QE(l,p.normal)}}function KE(e){let a=(e-442)*(e<442?.0624:.0374),t=(e-599.8)*(e<599.8?.0264:.0323),n=(e-501.1)*(e<501.1?.049:.0382);return .362*Math.exp(-.5*a*a)+1.056*Math.exp(-.5*t*t)-.065*Math.exp(-.5*n*n)}function ZE(e){let a=(e-568.8)*(e<568.8?.0213:.0247),t=(e-530.9)*(e<530.9?.0613:.0322);return .821*Math.exp(-.5*a*a)+.286*Math.exp(-.5*t*t)}function YE(e){let a=(e-437)*(e<437?.0845:.0278),t=(e-459)*(e<459?.0385:.0725);return 1.217*Math.exp(-.5*a*a)+.681*Math.exp(-.5*t*t)}function eT(e){let a=Math.min(sf.length-1,Math.max(0,(e-hr.min)/10)),t=Math.min(sf.length-2,Math.floor(a)),n=a-t;return(sf[t]*(1-n)+sf[t+1]*n)/100}function ff(e){let a=Math.min(hr.max,Math.max(hr.min,e)),t=KE(a),n=ZE(a),r=YE(a),i=[3.2406*t-1.5372*n-.4986*r,-.9689*t+1.8758*n+.0415*r,.0557*t-.204*n+1.057*r],o=Math.min(0,...i),l=[i[0]-o,i[1]-o,i[2]-o],s=Math.max(...l,Number.EPSILON),u=eT(a)*n/JE,d=(1-Math.exp(-vL*u))/(1-Math.exp(-vL));return[l[0]/s*d*uv[0],l[1]/s*d*uv[1],l[2]/s*d*uv[2]]}var pL,dv,cv,vr,df,XE,yL,sv,sf,JE,vL,uv,mv=w(()=>{ga();pL=1e-4,dv=(e,a)=>[e[0]+a[0],e[1]+a[1]],cv=(e,a)=>[e[0]-a[0],e[1]-a[1]],vr=(e,a)=>[e[0]*a,e[1]*a],df=(e,a)=>e[0]*a[0]+e[1]*a[1],XE=e=>Math.hypot(e[0],e[1]),yL=e=>vr(e,1/XE(e)),sv=(e,a)=>e[0]*a[1]-e[1]*a[0];sf=[82.7549,91.486,93.4318,86.6823,104.865,117.008,117.812,114.861,115.923,108.811,109.354,107.802,104.79,107.689,104.405,104.046,100,96.3342,95.788,88.6856,90.0062,89.5991,87.6987,83.2886,83.6992,80.0268,80.2146,82.2778,78.2842,69.7213,71.6091],JE=1.0347,vL=4.5,uv=[1.1868,1,2.2495]});function hv(e=af,a=tf){let t=Math.max(2,Math.floor(e)),n=Math.max(1,Math.floor(a)),r=_L(n),i=wL(t,n),o=r*gf,l=i*gf,s=(t-1)*n*gf;return Object.freeze({samples:t,beamSlices:n,whiteQuads:r,internalQuads:i,whiteVertices:o,internalFirstVertex:o,internalVertices:l,outgoingFirstVertex:o+l,outgoingVertices:s,vertexCount:o+l+s})}function tT(e=af,a=tf){let t=Math.max(1,e-1);return(_L(a)+wL(e,a)+t*a)*gf}function As(e,a){let t=[-e.direction[1],e.direction[0]];return yr(e.center,To(t,e.beamHalfWidth*Math.min(1,Math.max(-1,a))))}function rT(e){return[As(e,-1),As(e,1)]}function mf(e,a,t){let n=Number.POSITIVE_INFINITY;for(let r=0;r<2;r++){let i=a[r];if(!(Math.abs(i)<1e-8))for(let o of[-t[r],t[r]]){let l=(o-e[r])/i;if(l<=0||l>=n)continue;let s=1-r,u=e[s]+a[s]*l;Math.abs(u)<=t[s]+1e-6&&(n=l)}}return Number.isFinite(n)?yr(e,To(a,n)):e}function iT(e,a,t){let n=Number.NEGATIVE_INFINITY,r=Number.POSITIVE_INFINITY;for(let i=0;i<2;i++){let o=a[i],l=e[i],s=t[i];if(Math.abs(o)<1e-8){if(Math.abs(l)>s)return;continue}let u=(-s-l)/o,d=(s-l)/o;if(n=Math.max(n,Math.min(u,d)),r=Math.min(r,Math.max(u,d)),n>r)return}if(n=Math.max(0,n),!(!Number.isFinite(n)||!Number.isFinite(r)||r<n))return[yr(e,To(a,n)),yr(e,To(a,r))]}function oT(e,a){let t=[-a.direction[1],a.direction[0]],n=[e.a,e.b,e.c].map(i=>{let o=vv(i,a.center);return[o[0]*a.direction[0]+o[1]*a.direction[1],o[0]*t[0]+o[1]*t[1]]}),r=i=>{let o=n;n=[];for(let l=0;l<o.length;l++){let s=o[l],u=o[(l+1)%o.length],d=i(s),c=i(u),f=d>=0,p=c>=0;if(f&&n.push(s),f===p)continue;let h=d/(d-c);n.push([s[0]+(u[0]-s[0])*h,s[1]+(u[1]-s[1])*h])}};return r(i=>i[0]),n.length===0||(r(i=>i[1]+a.beamHalfWidth),n.length===0)?!1:(r(i=>a.beamHalfWidth-i[1]),n.length>0)}function vf(e,a){return e.edges.length===a.edges.length&&e.edges.every((t,n)=>t===a.edges[n])}function lT(e,a,t,n){let r=fv(n,t.base,t.strength),[i,o]=rT(a),l=cf(e,i,a.direction,r),s=cf(e,o,a.direction,r);if(!l||!s||!vf(l,s))return;let u=LL(yr(l.direction,s.direction)),d=Math.abs(SL(vv(s.origin,l.origin),u));if(!(d<=1e-5))return{wavelength:n,lower:l,upper:s,outputWidth:d,transmission:(l.transmission+s.transmission)*.5}}function bL(e,a,t,n,r){return cf(e,As(a,r),a.direction,fv(n,t.base,t.strength))}function ct(e,a,t){e.push(a[0],a[1],t)}function hf(e,a,t,n,r,i,o=i){ct(e,a,i),ct(e,t,i),ct(e,r,o),ct(e,a,i),ct(e,r,o),ct(e,n,o)}function sT(e,a,t,n,r,i,o){ct(e,a,i),ct(e,t,o),ct(e,r,o),ct(e,a,i),ct(e,r,o),ct(e,n,i)}function pf(e){hf(e,[0,0],[0,0],[0,0],[0,0],-1)}function uT(e){return Array.from({length:e},(a,t)=>-1+2*(t+.5)/e)}function dT(e,a){let t=e.map(r=>{let i=Math.min(1,Math.max(0,(Math.abs(r)-.55)/.45)),o=i*i*(3-2*i);return Math.exp(-a*r*r)*(1-o)}),n=t.reduce((r,i)=>r+i,0)||1;return t.map(r=>r/n)}function cT(e,a,t){let n=e?.paths[t],r=a?.paths[t];return!!(n&&r&&vf(n,r))}function xL(e){return yr(e.origin,To(e.direction,aT))}function fT(e,a,t,n,r,i){let l=e[a]?.paths[t];if(!l)return 0;let s=a-1;for(;s>=0&&!e[s]?.paths[t];)s--;let u=a+1;for(;u<e.length&&!e[u]?.paths[t];)u++;if(s<0&&(s=a),u>=e.length&&(u=a),s===u)return 0;let d=e[s].paths[t],c=e[u].paths[t];if(!vf(d,c))return 0;let f=LL(yr(d.direction,c.direction)),p=Math.abs(SL(vv(xL(c),xL(d)),f)),h=(u-s)/(e.length-1),y=p/h;return n*r*i*l.transmission/Math.max(y,1e-4)}function yf(e,a,t){let n=e.triangle??J,r=Math.max(2,Math.floor(e.samples??af)),i=Math.max(1,Math.floor(e.beamSlices??tf)),o=e.exposure??YS,l=Math.max(0,e.edgeFalloff??rv.edgeFalloff),s=tT(r,i),u=s*Es;if(a&&a.length!==u)throw new RangeError(`Light mesh target has ${a.length} floats; expected ${u}.`);let d=t??[];d.length=0;let c=e.light.beamHalfWidth*2,f=uT(i),p=dT(f,l),h=Array.from({length:i+1},(B,F)=>-1+2*F/i),y=h.map(B=>{let F=As(e.light,B),G=uf(n,F,e.light.direction,1e-4),X=G&&nT(e.light.direction,G.normal)<0?yr(F,To(e.light.direction,G.t)):void 0;return{profile:B,origin:F,entry:X,wall:iT(F,e.light.direction,e.wallHalfExtent)}}),_=[-e.light.direction[0],-e.light.direction[1]];for(let B=0;B<i;B++){let F=y[B],G=y[B+1];if(F.entry&&G.entry)hf(d,mf(F.entry,_,e.wallHalfExtent),mf(G.entry,_,e.wallHalfExtent),F.entry,G.entry,0,pv);else{let X=(F.profile+G.profile)*.5,De={center:As(e.light,X),direction:e.light.direction,beamHalfWidth:e.light.beamHalfWidth*(G.profile-F.profile)*.5};!oT(n,De)&&F.wall&&G.wall?hf(d,F.wall[0],G.wall[0],F.wall[1],G.wall[1],pv):pf(d)}}let m=[],g=Number.POSITIVE_INFINITY,v=0;for(let B=0;B<r;B++){let F=hr.min+(hr.max-hr.min)*(B/(r-1)),G=lT(n,e.light,e.dispersion,F),X=f.map(be=>bL(n,e.light,e.dispersion,F,be)),De=h.map(be=>bL(n,e.light,e.dispersion,F,be));if(X.every(be=>!be)&&De.every(be=>!be)){m.push(void 0);continue}G&&(g=Math.min(g,G.outputWidth),v=Math.max(v,G.outputWidth)),m.push({wavelength:F,paths:X,boundaryPaths:De})}let b=m.map((B,F)=>f.map((G,X)=>B?fT(m,F,X,o,c,p[X]):0)),S=m.reduce((B,F)=>{if(!F)return B;let G=ff(F.wavelength);return[B[0]+G[0],B[1]+G[1],B[2]+G[2]]},[0,0,0]),M=pv/Math.max(S[0],S[1],S[2],1);for(let B of m){if(!B){for(let F=0;F<i*Ts;F++)pf(d);continue}for(let F=0;F<i;F++){let G=B.boundaryPaths[F],X=B.boundaryPaths[F+1],De=!!(G&&X&&vf(G,X)),be=De?M*(G.entryTransmission+X.entryTransmission)*.5:0;for(let Re=0;Re<Ts;Re++){let Aa=G?.points[Re],Ze=G?.points[Re+1],Qa=X?.points[Re],ft=X?.points[Re+1];De&&Aa&&Ze&&Qa&&ft?hf(d,Aa,Qa,Ze,ft,be):pf(d)}}}let P=0;for(let B=0;B<r-1;B++){let F=m[B],G=m[B+1];for(let X=0;X<i;X++){if(!cT(F,G,X)){pf(d);continue}let be=F.paths[X],Re=G.paths[X],Aa=b[B][X],Ze=b[B+1][X];P+=o*c*p[X]*(be.transmission+Re.transmission)*.5/(r-1),sT(d,be.origin,Re.origin,mf(be.origin,be.direction,e.wallHalfExtent),mf(Re.origin,Re.direction,e.wallHalfExtent),Aa,Ze)}}let D=d.length/Es;if(d.length!==u||D!==s)throw new Error(`Light mesh wrote ${D} vertices; expected ${s}.`);let N=a??new Float32Array(u);N.set(d);let R=m.filter(Boolean).length;return{vertices:N,vertexCount:D,stats:{samples:r,beamSlices:i,validBands:R,rejectedTopology:r-R,minOutputWidth:Number.isFinite(g)?g:0,maxOutputWidth:v,totalFlux:P}}}var Es,gv,gf,Ts,_L,wL,wa,iO,oO,lO,sO,uO,dO,cO,aT,pv,yr,vv,To,SL,nT,LL,Ao=w(()=>{mv();ga();Es=3,gv=Es*Float32Array.BYTES_PER_ELEMENT,gf=6,Ts=nf+1,_L=e=>e,wL=(e,a)=>e*a*Ts;wa=hv(),iO=wa.whiteQuads,oO=wa.internalQuads,lO=wa.whiteVertices,sO=wa.internalVertices,uO=wa.internalFirstVertex,dO=wa.outgoingFirstVertex,cO=wa.outgoingVertices,aT=1,pv=6;yr=(e,a)=>[e[0]+a[0],e[1]+a[1]],vv=(e,a)=>[e[0]-a[0],e[1]-a[1]],To=(e,a)=>[e[0]*a,e[1]*a],SL=(e,a)=>e[0]*a[1]-e[1]*a[0],nT=(e,a)=>e[0]*a[0]+e[1]*a[1],LL=e=>{let a=Math.hypot(e[0],e[1])||1;return[e[0]/a,e[1]/a]}});function xf(e=J,a=Mo,t=Gt){let n=Math.max(0,t-a),r=Math.min(pT,n*.45),i=hT(e,r),o=[],l=[],s=[],u=(h,y)=>{let _=o.length/6;return o.push(...h,...y),_},d=(h,y,_)=>{let m=r*(1-Math.cos(h)),g=Math.cos(h),v=i.map(({position:b,normal:S})=>u([b[0]-S[0]*m,b[1]-S[1]*m,y],[S[0]*g,S[1]*g,_]));return s.push(v),v},c=Math.PI/2-.06,f=Math.sin(c);for(let h=bf;h>=0;h--){let y=c*h/bf;d(y,a+r-r*Math.sin(y)/f,-Math.sin(y))}for(let h=0;h<=bf;h++){let y=c*h/bf;d(y,t-r+r*Math.sin(y)/f,Math.sin(y))}for(let h=0;h<s.length-1;h++){let y=s[h],_=s[h+1];for(let m=0;m<i.length;m++){let g=(m+1)%i.length;l.push(y[m],y[g],_[g],y[m],_[g],_[m])}}return p(s[0],[0,0,-1],!0),p(s[s.length-1],[0,0,1],!1),{vertices:new Float32Array(o),indices:new Uint16Array(l)};function p(h,y,_){let m=h.map(b=>{let S=b*6;return u([o[S],o[S+1],o[S+2]],y)}),g=[m.reduce((b,S)=>b+o[S*6],0)/m.length,m.reduce((b,S)=>b+o[S*6+1],0)/m.length,m.reduce((b,S)=>b+o[S*6+2],0)/m.length],v=u(g,y);for(let b=0;b<m.length;b++){let S=(b+1)%m.length;_?l.push(v,m[S],m[b]):l.push(v,m[b],m[S])}}}function gT(e){let a=new Set,t=[];for(let r=0;r<e.length;r+=3)n(e[r],e[r+1]),n(e[r+1],e[r+2]),n(e[r+2],e[r]);return new Uint16Array(t);function n(r,i){let o=Math.min(r,i),l=Math.max(r,i),s=o*65536+l;a.has(s)||(a.add(s),t.push(o,l))}}function PL(e=J,a=Mo,t=Gt){let n=[e.a,e.b,e.c];return[...n.map((i,o)=>{let[l,s]=TL(i,n[(o+1)%3]);return[l,s,0,l*i[0]+s*i[1]]}),[0,0,1,t],[0,0,-1,-a]]}function IL(e,a){let{vertices:t,indices:n}=xf();return EL(e,a,t,n)}function ML(e,a){let{vertices:t,indices:n}=xf();return EL(e,a,t,gT(n),!0)}function EL(e,a,t,n,r=!1){return Jl(e,{label:a,...r?{topology:"line-list"}:{},buffers:[{data:t,stride:mT,attributes:{position:"float32x3",normal:"float32x3"}}],indices:n})}function hT(e,a){let t=[e.a,e.b,e.c],n=t.map((r,i)=>{let o=t[(i+t.length-1)%t.length],l=t[(i+1)%t.length],s=yv([o[0]-r[0],o[1]-r[1]]),u=yv([l[0]-r[0],l[1]-r[1]]),d=Math.acos(yT(vT(s,u),-1,1))/2,c=a/Math.max(Math.tan(d),1e-6),f=a/Math.max(Math.sin(d),1e-6),p=yv([s[0]+u[0],s[1]+u[1]]),h=[r[0]+p[0]*f,r[1]+p[1]*f],y=[r[0]+s[0]*c,r[1]+s[1]*c],_=[r[0]+u[0]*c,r[1]+u[1]*c],m=Math.atan2(y[1]-h[1],y[0]-h[0]),g=Math.atan2(_[1]-h[1],_[0]-h[0]);for(;g<=m;)g+=Math.PI*2;return Array.from({length:kL+1},(v,b)=>{let S=m+(g-m)*b/kL,M=[Math.cos(S),Math.sin(S)];return{position:[h[0]+M[0]*a,h[1]+M[1]*a],normal:M}})});return n.flatMap((r,i)=>{let o=r[r.length-1],s=n[(i+1)%n.length][0],u=TL(t[i],t[(i+1)%t.length]),d=Array.from({length:CL-1},(c,f)=>{let p=(f+1)/CL;return{position:[o.position[0]+(s.position[0]-o.position[0])*p,o.position[1]+(s.position[1]-o.position[1])*p],normal:u}});return[...r,...d]})}function yv(e){let a=Math.hypot(...e)||1;return[e[0]/a,e[1]/a]}function vT(e,a){return e[0]*a[0]+e[1]*a[1]}function yT(e,a,t){return Math.min(t,Math.max(a,e))}function TL(e,a){let t=[a[0]-e[0],a[1]-e[1]],n=Math.hypot(...t)||1;return[t[1]/n,-t[0]/n]}var mT,pT,kL,bf,CL,_f=w(()=>{ma();ga();mT=24,pT=.008,kL=4,bf=4,CL=16});function AL(e,a,t){let n=e.transmission?.[a],r=a==="dark"?e.ior:void 0,i=a==="dark"?e.absorption:void 0,o=n?.absorption??i??t.absorption;return{ior:oe(n?.ior??r,t.ior),absorption:[oe(o[0],t.absorption[0]),oe(o[1],t.absorption[1]),oe(o[2],t.absorption[2])]}}function DL(e,a,t){let n=e.reflection?.[a],r=a==="dark"?e.reflectionStrength:void 0,i=a==="dark"?e.environmentExposure:void 0;return{reflectionStrength:oe(n?.reflectionStrength??r,t.reflectionStrength),environmentExposure:oe(n?.environmentExposure??i,t.environmentExposure)}}function wf(e){let a=dt,t=e.glass??a.glass,n=e.postprocess??a.postprocess,r=e.lightFade??a.lightFade,i=e.lightMode??a.lightMode,o=e.beamMouseY??a.beamMouseY,l=r,s=e.spectralDispersion??gr[e.dispersion??a.dispersion];return{...e,cameraFov:QS(e.cameraFov??a.cameraFov),beamWidth:Jc(e.beamWidth??a.beamWidth),beamMouseY:{top:$e(oe(o.top,a.beamMouseY.top),Is.top.min,Is.top.max),bottom:$e(oe(o.bottom,a.beamMouseY.bottom),Is.bottom.min,Is.bottom.max)},spectralDispersion:{base:$e(oe(s.base,gr[a.dispersion].base),Ms.base.min,Ms.base.max),strength:$e(oe(s.strength,gr[a.dispersion].strength),Ms.strength.min,Ms.strength.max)},lightFade:{beamOpacity:$e(oe(r.beamOpacity,a.lightFade.beamOpacity),yn.beamOpacity.min,yn.beamOpacity.max),edgeFalloff:$e(oe(r.edgeFalloff,a.lightFade.edgeFalloff),yn.edgeFalloff.min,yn.edgeFalloff.max),rainbowFalloffRate:$e(oe(r.rainbowFalloffRate??l.rainbowFalloff,a.lightFade.rainbowFalloffRate),yn.rainbowFalloffRate.min,yn.rainbowFalloffRate.max),rainbowFalloffPower:$e(oe(r.rainbowFalloffPower,a.lightFade.rainbowFalloffPower),yn.rainbowFalloffPower.min,yn.rainbowFalloffPower.max)},lightMode:{wall:{normalStrength:$e(oe(i.wall?.normalStrength,a.lightMode.wall.normalStrength),ye.wall.normalStrength.min,ye.wall.normalStrength.max),lightmapGamma:$e(oe(i.wall?.lightmapGamma,a.lightMode.wall.lightmapGamma),ye.wall.lightmapGamma.min,ye.wall.lightmapGamma.max),shadowContrast:$e(oe(i.wall?.shadowContrast,a.lightMode.wall.shadowContrast),ye.wall.shadowContrast.min,ye.wall.shadowContrast.max),shadowPivot:$e(oe(i.wall?.shadowPivot,a.lightMode.wall.shadowPivot),ye.wall.shadowPivot.min,ye.wall.shadowPivot.max),shadowFloor:$e(oe(i.wall?.shadowFloor,a.lightMode.wall.shadowFloor),ye.wall.shadowFloor.min,ye.wall.shadowFloor.max),highlightExposure:$e(oe(i.wall?.highlightExposure,a.lightMode.wall.highlightExposure),ye.wall.highlightExposure.min,ye.wall.highlightExposure.max),ambientFill:$e(oe(i.wall?.ambientFill,a.lightMode.wall.ambientFill),ye.wall.ambientFill.min,ye.wall.ambientFill.max)},caustic:{strength:$e(oe(i.caustic?.strength,a.lightMode.caustic.strength),ye.caustic.strength.min,ye.caustic.strength.max),coverage:$e(oe(i.caustic?.coverage,a.lightMode.caustic.coverage),ye.caustic.coverage.min,ye.caustic.coverage.max),normalInfluence:$e(oe(i.caustic?.normalInfluence,a.lightMode.caustic.normalInfluence),ye.caustic.normalInfluence.min,ye.caustic.normalInfluence.max),normalElevation:$e(oe(i.caustic?.normalElevation,a.lightMode.caustic.normalElevation),ye.caustic.normalElevation.min,ye.caustic.normalElevation.max)},output:{exposure:$e(oe(i.output?.exposure,a.lightMode.output.exposure),ye.output.exposure.min,ye.output.exposure.max),toneMapping:bT(i.output?.toneMapping)?i.output.toneMapping:a.lightMode.output.toneMapping}},wireframe:e.wireframe??a.wireframe,lightWireframe:e.lightWireframe??a.lightWireframe,environmentDebug:e.environmentDebug??a.environmentDebug,glass:{transmission:{dark:AL(t,"dark",a.glass.transmission.dark),light:AL(t,"light",a.glass.transmission.light)},reflection:{dark:DL(t,"dark",a.glass.reflection.dark),light:DL(t,"light",a.glass.reflection.light)}},postprocess:{bloomStrength:oe(n.bloomStrength,a.postprocess.bloomStrength),bloomThreshold:oe(n.bloomThreshold,a.postprocess.bloomThreshold),bloomRadius:oe(n.bloomRadius,a.postprocess.bloomRadius)}}}var oe,$e,bT,bv=w(()=>{ga();oe=(e,a)=>typeof e=="number"&&Number.isFinite(e)?e:a,$e=(e,a,t)=>Math.min(t,Math.max(a,e)),bT=e=>jS.some(a=>a===e)});function RL(e){BL(e),_v(e),kf(e)}function xv(e,a){let t=wf(a),n=t.dispersion!==e.controls.dispersion||t.spectralDispersion?.base!==e.controls.spectralDispersion?.base||t.spectralDispersion?.strength!==e.controls.spectralDispersion?.strength||t.beamWidth!==e.controls.beamWidth||t.beamMouseY.top!==e.controls.beamMouseY.top||t.beamMouseY.bottom!==e.controls.beamMouseY.bottom||t.lightFade.edgeFalloff!==e.controls.lightFade.edgeFalloff,r=t.cameraFov!==e.controls.cameraFov;e.controls=t,r&&(BL(e),_v(e)),(n||r)&&kf(e)}function Sf(e,a,t){let n=Math.min(1,Math.max(0,a)),r=Math.min(1,Math.max(0,t));n===e.lampArc&&r===e.lampTarget||(e.lampArc=n,e.lampTarget=r,kf(e))}function Lf(e,a,t){e.orbit=[Math.min(1,Math.max(-1,a)),Math.min(1,Math.max(-1,t))],_v(e)}function zL(e,a){CT(e.framingViewport,a)||(e.framingViewport=a,RL(e))}function Do(e,a){e.outputSize[0]===a[0]&&e.outputSize[1]===a[1]||(e.outputSize=a,e.aspect=a[0]/Math.max(1,a[1]),RL(e))}function NL(e,a){e.lightMeshLayout.samples===a.samples&&e.lightMeshLayout.beamSlices===a.beamSlices||(e.lightVertices=new Float32Array(a.vertexCount*Es),e.lightMeshLayout=a,kf(e))}function ST(e,a=dt.beamMouseY){let t=Math.min(1,Math.max(0,e));return t<=.5?a.top+(ef-a.top)*t*2:ef+(a.bottom-ef)*(t-.5)*2}function Ds(e=fi,a=dt.beamWidth,t=.5,n=dt.beamMouseY){return ov(ST(e,n),a,t)}function Rs(e,a=ut,t=dt.cameraFov,n=si){let r=fL(e,a,t),i=ES(n);return[r*e*i[0],r*i[1]]}function LT(e,a=ut,t=dt.cameraFov,n=si){let r=Rs(e,a,t,n),i=Math.min(2.5,Math.max(1,1/Math.max(e,.001)));return[r[0]*i,r[1]*i]}function _v(e){let a=Eo(e.aspect,e.orbit[0],e.orbit[1],e.cameraDistance,e.controls.cameraFov);e.view={...a,viewProjection:MS(a.viewProjection,e.framing)}}function BL(e){let a=e.framingViewport;if(!a){e.cameraDistance=ut,e.framing=si;return}let t=IS(a,n=>PS(kT(e.aspect,n,e.controls.cameraFov),wT),xT,_T);e.cameraDistance=t.distance,e.framing=t.framing}function kf(e){let a=e.measurementSink,t=a?.now(),n=yf({light:Ds(e.lampArc,e.controls.beamWidth,e.lampTarget,e.controls.beamMouseY),dispersion:e.controls.spectralDispersion??gr[e.controls.dispersion],edgeFalloff:e.controls.lightFade.edgeFalloff,samples:e.lightMeshLayout.samples,beamSlices:e.lightMeshLayout.beamSlices,wallHalfExtent:LT(e.aspect,e.cameraDistance,e.controls.cameraFov,e.framing)},e.lightVertices,e.lightVertexScratch),r=a?.now();e.lightBuffer.write(e.lightVertices),a&&t!==void 0&&r!==void 0&&a.recordLightMesh({buildMs:r-t,uploadMs:a.now()-r,bytes:n.vertices.byteLength}),e.lightStats=n.stats}function kT(e,a,t){let n=[];for(let r of[-1,0,1])for(let i of[-1,0,1])n.push(Eo(e,r,i,a,t).viewProjection);return n}function CT(e,a){return!e||!a?e===a:Math.abs(e.left-a.left)<1e-5&&Math.abs(e.top-a.top)<1e-5&&Math.abs(e.right-a.right)<1e-5&&Math.abs(e.bottom-a.bottom)<1e-5}var xT,_T,wT,br=w(()=>{lf();jc();Ao();_f();ga();bv();xT=Gt+.1,_T=32,wT=(()=>{let e=xf().vertices,a=[];for(let t=0;t<e.length;t+=6)a.push([e[t],e[t+1],e[t+2]]);return a})()});var FL,OL,UL=w(()=>{FL=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(FL),e),OL=FL({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\assets\\bake.wgsl
@group(0) @binding(0) var outputTexture: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(1) var wallMask: texture_2d<f32>;
@group(0) @binding(2) var wallMaskSampler: sampler;

fn _vgsl_6dabaa62__hash2(point: vec2f) -> f32 {
  return fract(sin(dot(point, vec2f(127.1, 311.7))) * 43758.5453123);
}

fn _vgsl_6dabaa62__valueNoise(point: vec2f) -> f32 {
  let cell = floor(point);
  let local = fract(point);
  let blend = local * local * (3.0 - 2.0 * local);
  let top = mix(_vgsl_6dabaa62__hash2(cell), _vgsl_6dabaa62__hash2(cell + vec2f(1.0, 0.0)), blend.x);
  let bottom = mix(
    _vgsl_6dabaa62__hash2(cell + vec2f(0.0, 1.0)),
    _vgsl_6dabaa62__hash2(cell + vec2f(1.0, 1.0)),
    blend.x,
  );
  return mix(top, bottom, blend.y);
}

fn _vgsl_6dabaa62__fbm(point: vec2f, octaves: u32) -> f32 {
  var value = 0.0;
  var amplitude = 0.5;
  var frequency = 1.0;
  var weight = 0.0;
  for (var octave = 0u; octave < octaves; octave++) {
    value += _vgsl_6dabaa62__valueNoise(point * frequency) * amplitude;
    weight += amplitude;
    amplitude *= 0.5;
    frequency *= 2.07;
  }
  return value / weight;
}

fn _vgsl_6dabaa62__plasterHeight(uv: vec2f) -> f32 {
  return _vgsl_6dabaa62__fbm(uv * 34.0, 5u) * 0.65 + _vgsl_6dabaa62__fbm(uv * 117.0, 2u) * 0.35;
}

fn _vgsl_6dabaa62__inBounds(pixel: vec2u) -> bool {
  return all(pixel < textureDimensions(outputTexture));
}

@compute @workgroup_size(8, 8)
fn wall_material(@builtin(global_invocation_id) id: vec3u) {
  if (!_vgsl_6dabaa62__inBounds(id.xy)) { return; }
  let size = vec2f(textureDimensions(outputTexture));
  let uv = (vec2f(id.xy) + 0.5) / size;
  let epsilon = 1.0 / max(size.x, size.y);
  let heightX = _vgsl_6dabaa62__plasterHeight(uv + vec2f(epsilon, 0.0))
    - _vgsl_6dabaa62__plasterHeight(uv - vec2f(epsilon, 0.0));
  let heightY = _vgsl_6dabaa62__plasterHeight(uv + vec2f(0.0, epsilon))
    - _vgsl_6dabaa62__plasterHeight(uv - vec2f(0.0, epsilon));
  let variation = _vgsl_6dabaa62__plasterHeight(uv) - 0.5;
  textureStore(outputTexture, id.xy, vec4f(
    0.8 + variation * 0.06,
    0.5 - heightX * 1.8,
    0.5 - heightY * 1.8,
    0.86 + variation * 0.12,
  ));
}

fn _vgsl_6dabaa62__segmentDistance(point: vec2f, start: vec2f, end: vec2f) -> f32 {
  let edge = end - start;
  let t = clamp(dot(point - start, edge) / max(dot(edge, edge), 1e-8), 0.0, 1.0);
  return distance(point, start + edge * t);
}

fn _vgsl_6dabaa62__cross2(a: vec2f, b: vec2f) -> f32 {
  return a.x * b.y - a.y * b.x;
}

fn _vgsl_6dabaa62__triangleContains(point: vec2f, a: vec2f, b: vec2f, c: vec2f) -> bool {
  let ab = _vgsl_6dabaa62__cross2(b - a, point - a);
  let bc = _vgsl_6dabaa62__cross2(c - b, point - b);
  let ca = _vgsl_6dabaa62__cross2(a - c, point - c);
  return (ab >= 0.0 && bc >= 0.0 && ca >= 0.0)
    || (ab <= 0.0 && bc <= 0.0 && ca <= 0.0);
}

fn _vgsl_6dabaa62__grounding(point: vec2f) -> vec2f {
  let apex = vec2f(0.0, -0.5773502692);
  let left = vec2f(-0.5, 0.2886751346);
  let right = vec2f(0.5, 0.2886751346);
  let base = _vgsl_6dabaa62__segmentDistance(point, left, right);
  let baseContact = exp(-(base * base) / 0.00135);
  let edge = min(
    _vgsl_6dabaa62__segmentDistance(point, apex, left),
    min(_vgsl_6dabaa62__segmentDistance(point, left, right), _vgsl_6dabaa62__segmentDistance(point, right, apex)),
  );
  let spread = select(0.014, 0.0015, _vgsl_6dabaa62__triangleContains(point, apex, left, right));
  let edgeOcclusion = exp(-(edge * edge) / spread);
  return vec2f(
    clamp(1.0 - baseContact * 0.15, 0.0, 1.0),
    clamp(1.0 - edgeOcclusion * 0.075 - baseContact * 0.25, 0.0, 1.0),
  );
}

fn _vgsl_6dabaa62__overheadLight(uv: vec2f) -> f32 {
  let upperLeft = exp(-dot((uv - vec2f(-0.08)) / vec2f(0.58, 0.64), (uv - vec2f(-0.08)) / vec2f(0.58, 0.64)) * 1.8) * 0.75;
  let center = exp(-dot((uv - vec2f(0.42, 0.22)) / vec2f(0.15, 0.17), (uv - vec2f(0.42, 0.22)) / vec2f(0.15, 0.17)) * 1.8) * 0.7;
  let right = exp(-dot((uv - vec2f(0.83, 0.3)) / vec2f(0.16, 0.18), (uv - vec2f(0.83, 0.3)) / vec2f(0.16, 0.18)) * 1.8) * 0.6;
  return clamp(upperLeft + center + right, 0.0, 1.0);
}

fn _vgsl_6dabaa62__storeWallLighting(pixel: vec2u, globalLight: f32) {
  let size = vec2f(textureDimensions(outputTexture));
  let uv = (vec2f(pixel) + 0.5) / size;
  let local = uv * 2.0 - 1.0;
  let contact = _vgsl_6dabaa62__grounding(local);
  let edgeDistance = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
  let edgeFade = smoothstep(0.0, 0.06, edgeDistance);
  textureStore(outputTexture, pixel, vec4f(globalLight * edgeFade, contact, 1.0));
}

@compute @workgroup_size(8, 8)
fn wall_lighting(@builtin(global_invocation_id) id: vec3u) {
  if (!_vgsl_6dabaa62__inBounds(id.xy)) { return; }
  let uv = (vec2f(id.xy) + 0.5) / vec2f(textureDimensions(outputTexture));
  _vgsl_6dabaa62__storeWallLighting(id.xy, textureSampleLevel(wallMask, wallMaskSampler, uv, 0.0).r);
}

@compute @workgroup_size(8, 8)
fn wall_lighting_fallback(@builtin(global_invocation_id) id: vec3u) {
  if (!_vgsl_6dabaa62__inBounds(id.xy)) { return; }
  let uv = (vec2f(id.xy) + 0.5) / vec2f(textureDimensions(outputTexture));
  _vgsl_6dabaa62__storeWallLighting(id.xy, _vgsl_6dabaa62__overheadLight(uv));
}

fn _vgsl_6dabaa62__beamColor(wavelength: f32) -> vec3f {
  let coordinate = clamp((wavelength - 400.0) / 300.0 * 127.0, 0.0, 127.0);
  let lower = min(u32(floor(coordinate)), 126u);
  return mix(_vgsl_f306c6c0__spectralSample(lower).rgb, _vgsl_f306c6c0__spectralSample(lower + 1u).rgb, fract(coordinate));
}

@compute @workgroup_size(8, 8)
fn caustic_profile(@builtin(global_invocation_id) id: vec3u) {
  if (!_vgsl_6dabaa62__inBounds(id.xy)) { return; }
  let size = vec2f(textureDimensions(outputTexture));
  let travel = f32(id.x) / max(size.x - 1.0, 1.0);
  let wavelength = 700.0 - f32(id.y) / max(size.y - 1.0, 1.0) * 300.0;
  let coarse = _vgsl_6dabaa62__fbm(vec2f(travel * 18.0, wavelength * 0.018), 4u);
  let filament = 0.5 + 0.5 * sin(travel * 104.0 + wavelength * 0.071);
  let focus = 0.72 + coarse * 0.24 + filament * 0.04;
  let tail = 1.0 - smoothstep(0.58, 1.08, travel) * 0.44;
  let farNeutral = smoothstep(0.2, 0.88, travel) * 0.36;
  let spectral = _vgsl_6dabaa62__beamColor(wavelength);
  let hue = spectral / max(max(spectral.r, spectral.g), max(spectral.b, 1e-5));
  let rgb = clamp(mix(hue, vec3f(1.0), farNeutral) * focus * tail, vec3f(0.0), vec3f(1.0));
  textureStore(outputTexture, id.xy, vec4f(rgb, focus * tail));
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\spectral\\spectral.wgsl
// Generated Float32 checkpoint of \`wavelengthToBeamRgb\` for the fixed
// 128-sample light mesh. Alpha retains the exact uploaded wavelength so the
// projected caustic preserves its former interpolation and profile lookup.
const _vgsl_f306c6c0__SPECTRAL_LUT = array<vec4f, 128>(
  vec4f(0.0009276652708649635, 0.0, 0.01045608427375555, 400.0),
  vec4f(0.001637425273656845, 0.0, 0.012818877585232258, 402.3622131347656),
  vec4f(0.002453181426972151, 0.0, 0.015664873644709587, 404.7243957519531),
  vec4f(0.0033296814654022455, 0.0, 0.01908119209110737, 407.08660888671875),
  vec4f(0.004219147376716137, 0.0, 0.023167869076132774, 409.4488220214844),
  vec4f(0.005016450770199299, 0.0, 0.02767137996852398, 411.81103515625),
  vec4f(0.005726693198084831, 0.0, 0.03282611444592476, 414.1732177734375),
  vec4f(0.0063720447942614555, 0.0, 0.038834281265735626, 416.5354309082031),
  vec4f(0.00697797816246748, 0.0, 0.045814741402864456, 418.89764404296875),
  vec4f(0.007500954903662205, 0.0, 0.05327555537223816, 421.2598571777344),
  vec4f(0.007993110455572605, 0.0, 0.06114164739847183, 423.6220397949219),
  vec4f(0.008597604930400848, 0.0, 0.06995505839586258, 425.9842529296875),
  vec4f(0.00939855445176363, 0.0, 0.07979211956262589, 428.3464660644531),
  vec4f(0.010702796280384064, 0.0, 0.09255003929138184, 430.7086486816406),
  vec4f(0.013043251819908619, 0.0, 0.11191345751285553, 433.07086181640625),
  vec4f(0.016207652166485786, 0.0, 0.13458603620529175, 435.4330749511719),
  vec4f(0.02036980912089348, 0.0, 0.16097605228424072, 437.7952880859375),
  vec4f(0.02453680895268917, 0.0, 0.19133983552455902, 440.157470703125),
  vec4f(0.02762519381940365, 0.0, 0.223611980676651, 442.5196838378906),
  vec4f(0.030124200507998466, 0.0, 0.2601846754550934, 444.88189697265625),
  vec4f(0.03208434209227562, 0.0, 0.30138635635375977, 447.24407958984375),
  vec4f(0.03319524973630905, 0.0, 0.34751778841018677, 449.6062927246094),
  vec4f(0.032500505447387695, 0.0, 0.39206168055534363, 451.968505859375),
  vec4f(0.030062656849622726, 0.0, 0.43913084268569946, 454.3307189941406),
  vec4f(0.02549462579190731, 0.0, 0.4899933636188507, 456.6929016113281),
  vec4f(0.01816663332283497, 0.0, 0.5446479916572571, 459.05511474609375),
  vec4f(0.007985850796103477, 0.0, 0.6007148623466492, 461.4173278808594),
  vec4f(0.0, 0.004250565078109503, 0.6583616137504578, 463.779541015625),
  vec4f(0.0, 0.01778329908847809, 0.7188571095466614, 466.1417236328125),
  vec4f(0.0, 0.03469391539692879, 0.7820181250572205, 468.5039367675781),
  vec4f(0.0, 0.056442294269800186, 0.8496572971343994, 470.86614990234375),
  vec4f(0.0, 0.08500456809997559, 0.9234520792961121, 473.22833251953125),
  vec4f(0.0, 0.12223964929580688, 0.9998624920845032, 475.5905456542969),
  vec4f(0.0, 0.17022110521793365, 1.0786155462265015, 477.9527587890625),
  vec4f(0.0, 0.23043279349803925, 1.1576675176620483, 480.3149719238281),
  vec4f(0.0, 0.3013739287853241, 1.2265548706054688, 482.6771545410156),
  vec4f(0.0, 0.3849429190158844, 1.2962673902511597, 485.03936767578125),
  vec4f(0.0, 0.48050656914711, 1.3667092323303223, 487.4015808105469),
  vec4f(0.0, 0.5868926048278809, 1.4377244710922241, 489.7637939453125),
  vec4f(0.0, 0.6764097213745117, 1.4525021314620972, 492.1259765625),
  vec4f(0.0, 0.7141680717468262, 1.364959478378296, 494.4881896972656),
  vec4f(0.0, 0.7513074278831482, 1.2944350242614746, 496.85040283203125),
  vec4f(0.0, 0.7872423529624939, 1.235427737236023, 499.21258544921875),
  vec4f(0.0, 0.820360541343689, 1.182457685470581, 501.5747985839844),
  vec4f(0.0, 0.8506588339805603, 1.1340235471725464, 503.93701171875),
  vec4f(0.0, 0.8781104683876038, 1.0891823768615723, 506.2992248535156),
  vec4f(0.0, 0.9023182392120361, 1.0468008518218994, 508.6614074707031),
  vec4f(0.0, 0.9227785468101501, 1.0058692693710327, 511.02362060546875),
  vec4f(0.0, 0.9395197033882141, 0.9660518169403076, 513.3858032226562),
  vec4f(0.0, 0.9531605243682861, 0.9274855852127075, 515.748046875),
  vec4f(0.0, 0.9640098214149475, 0.889782726764679, 518.1102294921875),
  vec4f(0.0, 0.972785234451294, 0.8527419567108154, 520.472412109375),
  vec4f(0.0, 0.9806240200996399, 0.8162780404090881, 522.8346557617188),
  vec4f(0.0, 0.9864705204963684, 0.7782756686210632, 525.1968383789062),
  vec4f(0.0, 0.9907678961753845, 0.7377868294715881, 527.55908203125),
  vec4f(0.0, 0.9938809871673584, 0.6935604810714722, 529.9212646484375),
  vec4f(0.0, 0.9953005313873291, 0.6437165141105652, 532.283447265625),
  vec4f(0.0, 0.9963739514350891, 0.5885664820671082, 534.6456909179688),
  vec4f(0.0, 0.9972034096717834, 0.5267602801322937, 537.0078735351562),
  vec4f(0.0, 0.9978204369544983, 0.45638740062713623, 539.3700561523438),
  vec4f(0.0, 0.9985225200653076, 0.3750465512275696, 541.7322998046875),
  vec4f(0.0, 0.9991394281387329, 0.27924177050590515, 544.094482421875),
  vec4f(0.0, 0.9995918869972229, 0.16423428058624268, 546.4566650390625),
  vec4f(0.0, 0.9998977184295654, 0.023272335529327393, 548.8189086914062),
  vec4f(0.07590825855731964, 0.9998574256896973, 0.0, 551.1810913085938),
  vec4f(0.172451451420784, 0.999469518661499, 0.0, 553.5433349609375),
  vec4f(0.2783505618572235, 0.9989391565322876, 0.0, 555.905517578125),
  vec4f(0.3948717415332794, 0.9982571601867676, 0.0, 558.2677001953125),
  vec4f(0.5234453082084656, 0.9974250197410583, 0.0, 560.6299438476562),
  vec4f(0.6656978130340576, 0.996455729007721, 0.0, 562.9921264648438),
  vec4f(0.8234602808952332, 0.9952938556671143, 0.0, 565.3543090820312),
  vec4f(0.9988605976104736, 0.9939171075820923, 0.0, 567.716552734375),
  vec4f(1.177673578262329, 0.9781429767608643, 0.0, 570.0787353515625),
  vec4f(1.1760860681533813, 0.8224363327026367, 0.0, 572.44091796875),
  vec4f(1.1741501092910767, 0.6952834129333496, 0.0, 574.8031616210938),
  vec4f(1.171817421913147, 0.5896721482276917, 0.0, 577.1653442382812),
  vec4f(1.169029712677002, 0.50070720911026, 0.0, 579.527587890625),
  vec4f(1.1640989780426025, 0.4242915213108063, 0.0, 581.8897705078125),
  vec4f(1.157752513885498, 0.35835379362106323, 0.0, 584.251953125),
  vec4f(1.1501755714416504, 0.3011019229888916, 0.0, 586.6141967773438),
  vec4f(1.1411696672439575, 0.2510553002357483, 0.0, 588.9763793945312),
  vec4f(1.1330195665359497, 0.20752595365047455, 0.0, 591.3385620117188),
  vec4f(1.125596284866333, 0.16939160227775574, 0.0, 593.7008056640625),
  vec4f(1.1170347929000854, 0.13555681705474854, 0.0, 596.06298828125),
  vec4f(1.1071977615356445, 0.10544843226671219, 0.0, 598.4251708984375),
  vec4f(1.0955544710159302, 0.07866207510232925, 0.0, 600.7874145507812),
  vec4f(1.081459641456604, 0.05545935034751892, 0.0, 603.1495971679688),
  vec4f(1.0654693841934204, 0.03556278720498085, 0.0, 605.5118408203125),
  vec4f(1.047431468963623, 0.018554607406258583, 0.0, 607.8740234375),
  vec4f(1.0270756483078003, 0.004095226991921663, 0.0, 610.2362060546875),
  vec4f(1.003137469291687, 0.0, 0.018001360818743706, 612.5984497070312),
  vec4f(0.9766530394554138, 0.0, 0.0400092750787735, 614.9606323242188),
  vec4f(0.9475923776626587, 0.0, 0.05749110132455826, 617.3228149414062),
  vec4f(0.9159792065620422, 0.0, 0.07103116810321808, 619.68505859375),
  vec4f(0.8794039487838745, 0.0, 0.08088549971580505, 622.0472412109375),
  vec4f(0.8399484753608704, 0.0, 0.08758203685283661, 624.409423828125),
  vec4f(0.7982639074325562, 0.0, 0.09153829514980316, 626.7716674804688),
  vec4f(0.7547056078910828, 0.0, 0.09311319887638092, 629.1338500976562),
  vec4f(0.7135004997253418, 0.0, 0.09314297139644623, 631.4960327148438),
  vec4f(0.6734148263931274, 0.0, 0.09178439527750015, 633.8582763671875),
  vec4f(0.6325734257698059, 0.0, 0.08902440220117569, 636.220458984375),
  vec4f(0.5913266539573669, 0.0, 0.08510835468769073, 638.5827026367188),
  vec4f(0.5482004880905151, 0.0, 0.08000007271766663, 640.9448852539062),
  vec4f(0.5029013156890869, 0.0, 0.07381634414196014, 643.3070678710938),
  vec4f(0.45871591567993164, 0.0, 0.06719779968261719, 645.6693115234375),
  vec4f(0.41603878140449524, 0.0, 0.06035161763429642, 648.031494140625),
  vec4f(0.3757951259613037, 0.0, 0.05354269593954086, 650.3936767578125),
  vec4f(0.3403148949146271, 0.0, 0.04720335081219673, 652.7559204101562),
  vec4f(0.30665019154548645, 0.0, 0.04099609702825546, 655.1181030273438),
  vec4f(0.27495285868644714, 0.0, 0.03501851484179497, 657.4802856445312),
  vec4f(0.2453300952911377, 0.0, 0.029347775503993034, 659.842529296875),
  vec4f(0.21886122226715088, 0.0, 0.024153901264071465, 662.2047119140625),
  vec4f(0.19440701603889465, 0.0, 0.01932777278125286, 664.5669555664062),
  vec4f(0.17189663648605347, 0.0, 0.014888244681060314, 666.9291381835938),
  vec4f(0.1513083279132843, 0.0, 0.01084998156875372, 669.2913208007812),
  vec4f(0.1310787945985794, 0.0, 0.007133417297154665, 671.653564453125),
  vec4f(0.11246760934591293, 0.0, 0.0038684343453496695, 674.0157470703125),
  vec4f(0.09605303406715393, 0.0, 0.001074651489034295, 676.3779296875),
  vec4f(0.08166374266147614, 0.0005675656720995903, 0.0, 678.7401733398438),
  vec4f(0.06869003921747208, 0.001405493007041514, 0.0, 681.1023559570312),
  vec4f(0.05708758533000946, 0.0020403882954269648, 0.0, 683.4645385742188),
  vec4f(0.04721240699291229, 0.002504299860447645, 0.0, 685.8267822265625),
  vec4f(0.03885701671242714, 0.0028238212689757347, 0.0, 688.18896484375),
  vec4f(0.032088425010442734, 0.0030484620947390795, 0.0, 690.5512084960938),
  vec4f(0.027107372879981995, 0.0032661701552569866, 0.0, 692.9133911132812),
  vec4f(0.02281401865184307, 0.0034154034219682217, 0.0, 695.2755737304688),
  vec4f(0.019129568710923195, 0.003507711226120591, 0.0, 697.6378173828125),
  vec4f(0.015981433913111687, 0.0035538729280233383, 0.0, 700.0),
);

 fn _vgsl_f306c6c0__spectralSample(index: u32) -> vec4f {
  return _vgsl_f306c6c0__SPECTRAL_LUT[min(index, 127u)];
}

/** Samples the fixed LUT at an arbitrary evenly-spaced mesh density. */
 
`,reflection:{bindings:[{group:0,binding:0,name:"outputTexture",mangledName:"outputTexture",type:{kind:"texture",textureKind:"texture_storage_2d",dimension:"2d",texelFormat:"rgba8unorm",access:"write"},kind:"texture",bindingLayout:{kind:"storageTexture",storageTexture:{access:"write-only",format:"rgba8unorm",viewDimension:"2d"}}},{group:0,binding:1,name:"wallMask",mangledName:"wallMask",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"wallMaskSampler",mangledName:"wallMaskSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}}],entryPoints:[{name:"wall_material",mangledName:"wall_material",stage:"compute",workgroupSize:[8,8,1],bindings:[{group:0,binding:0}],samplingPairs:[]},{name:"wall_lighting",mangledName:"wall_lighting",stage:"compute",workgroupSize:[8,8,1],bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:2},mode:"filtering"}]},{name:"wall_lighting_fallback",mangledName:"wall_lighting_fallback",stage:"compute",workgroupSize:[8,8,1],bindings:[{group:0,binding:0}],samplingPairs:[]},{name:"caustic_profile",mangledName:"caustic_profile",stage:"compute",workgroupSize:[8,8,1],bindings:[{group:0,binding:0}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[],hostShareableLayouts:[]},sourceChecksum:"fnv1a64-utf16le-v1:ac69aecaef4976c8",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"spectralSample",resolvedName:"_vgsl_f306c6c0__spectralSample",parameterNames:["index"]}]})});var GL,qL,VL=w(()=>{GL=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(GL),e),qL=GL({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\assets\\downsample.wgsl
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var outputTexture: texture_storage_2d<rgba8unorm, write>;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let outputSize = textureDimensions(outputTexture);
  if (any(id.xy >= outputSize)) { return; }
  let sourceSize = vec2i(textureDimensions(sourceTexture));
  let origin = vec2i(id.xy * 2u);
  var color = vec4f(0.0);
  for (var y = 0; y < 2; y++) {
    for (var x = 0; x < 2; x++) {
      color += textureLoad(sourceTexture, min(origin + vec2i(x, y), sourceSize - 1), 0);
    }
  }
  textureStore(outputTexture, id.xy, color * 0.25);
}
`,reflection:{bindings:[{group:0,binding:0,name:"sourceTexture",mangledName:"sourceTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"outputTexture",mangledName:"outputTexture",type:{kind:"texture",textureKind:"texture_storage_2d",dimension:"2d",texelFormat:"rgba8unorm",access:"write"},kind:"texture",bindingLayout:{kind:"storageTexture",storageTexture:{access:"write-only",format:"rgba8unorm",viewDimension:"2d"}}}],entryPoints:[{name:"main",mangledName:"main",stage:"compute",workgroupSize:[8,8,1],bindings:[{group:0,binding:0},{group:0,binding:1}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[],hostShareableLayouts:[]},sourceChecksum:"fnv1a64-utf16le-v1:210e511558989807",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});var HL,bn,$L,zs=w(()=>{HL="/hero/prism-light/wall-global-light-mask.webp",bn={"wall-material":{id:"wall-material",size:[512,512]},"wall-lighting":{id:"wall-lighting",size:[512,512]},"caustic-profile":{id:"caustic-profile",size:[1024,256]}},$L=Object.freeze(Object.keys(bn))});async function PT(e){let a=await fetch(e);if(!a.ok)throw new Error(`${a.status} ${a.statusText}`);return a.blob()}function WL(){return Ns||(Ns=PT(HL).catch(e=>{throw Ns=void 0,e}),Ns)}var Ns,jL=w(()=>{zs()});async function XL(e){let a=await ET(e),t=[];try{let n=e.gpu.createShaderModule({code:OL.wgsl,label:"prism.light.bake"}),r=e.gpu.createShaderModule({code:qL.wgsl,label:"prism.light.downsample"}),[i,o,l,s]=await Promise.all([Cf(e.gpu,n,"wall_material"),Cf(e.gpu,n,"caustic_profile"),Cf(e.gpu,r,"main"),Cf(e.gpu,n,a?"wall_lighting":"wall_lighting_fallback")]);t.push(wv(e,bn["wall-material"]),wv(e,bn["wall-lighting"]),wv(e,bn["caustic-profile"]));let u=e.gpu.createCommandEncoder({label:"prism.light.bake"});Sv(e,u,i,t[0].texture),Sv(e,u,s,t[1].texture,a),Sv(e,u,o,t[2].texture);for(let{texture:d}of t)MT(e,u,l,d);return e.gpu.queue.submit([u.finish()]),await e.gpu.queue.onSubmittedWorkDone(),{wallMaterial:t[0].texture,wallLighting:t[1].texture,causticProfile:t[2].texture}}catch(n){for(let{texture:r}of t)r.destroy();throw n}finally{a?.destroy()}}function wv(e,a){return{texture:e.device.createTexture({kind:"2d",size:a.size,format:"rgba8unorm",mipLevelCount:IT(a.size),usage:["texture_binding","storage_binding"],label:`prism.light.${a.id}`})}}function IT(e){return Math.floor(Math.log2(Math.max(...e)))+1}function Sv(e,a,t,n,r){let i=[{binding:0,resource:n.gpu.createView({baseMipLevel:0,mipLevelCount:1})}];r&&i.push({binding:1,resource:r.view},{binding:2,resource:e.gpu.createSampler({minFilter:"linear",magFilter:"linear"})});let o=a.beginComputePass({label:`${n.label}.base`});o.setPipeline(t),o.setBindGroup(0,e.gpu.createBindGroup({layout:t.getBindGroupLayout(0),entries:i})),o.dispatchWorkgroups(Math.ceil(n.size[0]/Pf),Math.ceil((n.size[1]??1)/Pf)),o.end()}function MT(e,a,t,n){for(let r=1;r<n.mipLevelCount;r++){let i=Math.max(1,n.size[0]>>r),o=Math.max(1,(n.size[1]??1)>>r),l=a.beginComputePass({label:`${n.label}.mip${r}`});l.setPipeline(t),l.setBindGroup(0,e.gpu.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:n.gpu.createView({baseMipLevel:r-1,mipLevelCount:1})},{binding:1,resource:n.gpu.createView({baseMipLevel:r,mipLevelCount:1})}]})),l.dispatchWorkgroups(Math.ceil(i/Pf),Math.ceil(o/Pf)),l.end()}}async function Cf(e,a,t){let n={layout:"auto",compute:{module:a,entryPoint:t},label:`prism.light.${t}`};return e.createComputePipelineAsync?e.createComputePipelineAsync(n):e.createComputePipeline(n)}async function ET(e){let a,t;try{let n=await WL();if(typeof createImageBitmap>"u")return;try{a=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{a=await createImageBitmap(n)}if(a.width!==Bs[0]||a.height!==Bs[1])throw new Error(`Wall mask is ${a.width}x${a.height}; expected ${Bs.join("x")}.`);return t=e.device.createTexture({kind:"2d",size:Bs,format:"rgba8unorm",usage:["texture_binding","copy_dst","render_attachment"],label:"prism.light.wall-mask"}),e.gpu.queue.copyExternalImageToTexture({source:a},{texture:t.gpu},[...Bs,1]),t}catch{t?.destroy();return}finally{a?.close()}}var Pf,Bs,QL=w(()=>{UL();VL();zs();jL();Pf=8,Bs=[768,512]});function KL(e){let a=[e],t=e;for(;t.width>1||t.height>1;){let n=Math.max(1,t.width>>1),r=Math.max(1,t.height>>1),i=new Uint8Array(n*r*4);for(let o=0;o<r;o++)for(let l=0;l<n;l++)for(let s=0;s<4;s++){let u=0;for(let d=0;d<2;d++)for(let c=0;c<2;c++){let f=Math.min(t.width-1,l*2+c),p=Math.min(t.height-1,o*2+d);u+=t.pixels[(p*t.width+f)*4+s]}i[(o*n+l)*4+s]=Math.round(u/4)}t={width:n,height:r,pixels:i},a.push(t)}return a}var ZL=w(()=>{});function Fs(e,a,t){let n=xn((t-e)/Math.max(a-e,1e-8));return n*n*(3-2*n)}function If(e,a){return Lv(Math.sin(e*127.1+a*311.7)*43758.5453123)}function TT(e,a){let t=Math.floor(e),n=Math.floor(a),r=Fs(0,1,Lv(e)),i=Fs(0,1,Lv(a)),o=If(t,n)*(1-r)+If(t+1,n)*r,l=If(t,n+1)*(1-r)+If(t+1,n+1)*r;return o*(1-i)+l*i}function Os(e,a,t=4){let n=0,r=.5,i=1,o=0;for(let l=0;l<t;l++)n+=TT(e*i,a*i)*r,o+=r,r*=.5,i*=2.07;return n/o}function kv(e,a,t,n,r,i){let o=r-t,l=i-n,s=o*o+l*l||1,u=xn(((e-t)*o+(a-n)*l)/s);return Math.hypot(e-(t+o*u),a-(n+l*u))}function YL(e,a,t){let n=t.map((r,i)=>{let o=t[(i+1)%t.length];return kv(e,a,r[0],r[1],o[0],o[1])});return Math.min(...n)}function JL(e,a,t){let n=0;for(let r=0;r<t.length;r++){let i=t[r],o=t[(r+1)%t.length],l=(o[0]-i[0])*(a-i[1])-(o[1]-i[1])*(e-i[0]);if(Math.abs(l)<1e-9)continue;let s=Math.sign(l);if(n!==0&&s!==n)return!1;n=s}return!0}function Us(e,a,t){for(let n=0;n<4;n++)e[a+n]=Math.round(xn(t[n])*255)}var Lv,xn,Cv=w(()=>{Lv=e=>e-Math.floor(e),xn=e=>Math.min(1,Math.max(0,e))});function ek(e){let[a,t]=e,n=new Uint8Array(a*t*4);for(let r=0;r<t;r++){let i=700-r/Math.max(1,t-1)*300,o=ff(i);for(let l=0;l<a;l++){let s=l/Math.max(1,a-1),u=Os(s*18,i*.018,4),d=.5+.5*Math.sin(s*104+i*.071),c=.72+u*.24+d*.04,f=1-Fs(.58,1.08,s)*.44,p=Fs(.2,.88,s)*.36,h=Math.max(o[0],o[1],o[2],1e-5),_=o.map(m=>m/h).map(m=>xn((m*(1-p)+p)*c*f));Us(n,(r*a+l)*4,[..._,c*f])}}return{width:a,height:t,pixels:n}}var ak=w(()=>{mv();Cv()});function Pv(e){return[(e[0]-ci[0])/ja,(ci[1]-e[1])/ja]}function Gs(e,a){return Os(e*34,a*34,5)*.65+Os(e*117,a*117,2)*.35}function tk(e){let[a,t]=e,n=new Uint8Array(a*t*4),r=1/Math.max(a,t);for(let i=0;i<t;i++)for(let o=0;o<a;o++){let l=(o+.5)/a,s=(i+.5)/t,u=Gs(l+r,s)-Gs(l-r,s),d=Gs(l,s+r)-Gs(l,s-r),c=Gs(l,s)-.5;Us(n,(i*a+o)*4,[.8+c*.06,.5-u*1.8,.5-d*1.8,.86+c*.12])}return{width:a,height:t,pixels:n}}function Ev(e,a,t,n,r,i){let o=(e-t)/r,l=(a-n)/i;return Math.exp(-(o*o+l*l)*1.8)}function AT(e,a){let t=Ev(e,a,-.08,-.08,.58,.64)*.75,n=Ev(e,a,.42,.22,.15,.17)*.7,r=Ev(e,a,.83,.3,.16,.18)*.6;return xn(t+n+r)}function DT(e,a){let[,t,n]=Iv,r=kv(e,a,t[0],t[1],n[0],n[1]),i=Math.exp(-(r*r)/.00135),o=YL(e,a,Iv),l=JL(e,a,Iv)?Mv.insideSpread:Mv.outsideSpread,s=Math.exp(-(o*o)/l),u=xn(1-i*.15),d=xn(1-s*Mv.opacity-i*.25);return[u,d]}function nk(e){let[a,t]=e,n=new Uint8Array(a*t*4);for(let r=0;r<t;r++)for(let i=0;i<a;i++){let o=(i+.5)/a,l=(r+.5)/t,s=o*2-1,u=l*2-1,[d,c]=DT(s,u);Us(n,(r*a+i)*4,[AT(o,l),d,c,1])}return{width:a,height:t,pixels:n}}var Iv,Mv,rk=w(()=>{Cv();ga();Iv=Object.freeze([Pv(J.a),Pv(J.b),Pv(J.c)]),Mv=Object.freeze({insideSpread:.0015,outsideSpread:.014,opacity:.075})});function ik(e,a,t,n){for(let r=0;r<e.height;r++){let i=(r+.5)/e.height*n-.5,o=Math.max(0,Math.floor(i)),l=Math.min(n-1,o+1),s=i-Math.floor(i);for(let u=0;u<e.width;u++){let d=(u+.5)/e.width*t-.5,c=Math.max(0,Math.floor(d)),f=Math.min(t-1,c+1),p=d-Math.floor(d),h=a[(o*t+c)*4]*(1-p)+a[(o*t+f)*4]*p,y=a[(l*t+c)*4]*(1-p)+a[(l*t+f)*4]*p,_=(u+.5)/e.width,m=(r+.5)/e.height,g=Math.min(_,1-_,m,1-m),v=RT(0,.06,g);e.pixels[(r*e.width+u)*4]=Math.round((h*(1-s)+y*s)*v)}}}function RT(e,a,t){let n=Math.min(1,Math.max(0,(t-e)/(a-e)));return n*n*(3-2*n)}function ok(e,a,t,n){let r=0;for(let i=0;i<t;i++)for(let o=0;o<a;o++)o>=n&&o<a-n&&i>=n&&i<t-n||(r=Math.max(r,e[(i*a+o)*4]));return r}var lk=w(()=>{});var sk={};Sn(sk,{applyGlobalLightMask:()=>ik,generateLightAsset:()=>zT,globalLightMaskEdgeMax:()=>ok});function zT(e){let a=bn[e].size;return e==="wall-material"?tk(a):e==="wall-lighting"?nk(a):ek(a)}var uk=w(()=>{zs();ak();rk();lk()});function NT(e={}){return{async load(a,t){let n=e.fallback?await e.fallback(t.id):(await Promise.resolve().then(()=>(uk(),sk))).generateLightAsset(t.id),r=KL(n);return BT(a,t.id,r)}}}async function Tv(e,a){if(!a)try{return await XL(e)}catch{return Tv(e,NT())}let t=await Promise.allSettled($L.map(i=>a.load(e,bn[i]))),n=t.find(i=>i.status==="rejected");if(n){for(let i of t)i.status==="fulfilled"&&i.value.destroy();throw n.reason}let r=t.map(i=>i.value);return{wallMaterial:r[0],wallLighting:r[1],causticProfile:r[2]}}function BT(e,a,t){let n=t[0],r=e.device.createTexture({kind:"2d",size:[n.width,n.height],format:"rgba8unorm",mipLevelCount:t.length,usage:["texture_binding","copy_dst"],label:`prism.light.${a}`});try{t.forEach((i,o)=>{e.gpu.queue.writeTexture({texture:r.gpu,mipLevel:o},i.pixels,{bytesPerRow:i.width*4,rowsPerImage:i.height},[i.width,i.height,1])})}catch(i){throw r.destroy(),i}return r}function qs(e){e&&(e.wallMaterial.destroy(),e.wallLighting.destroy(),e.causticProfile.destroy())}var dk=w(()=>{QL();zs();ZL()});function Ro(e){return e==="low"?qT:wa}function ck(e){return e==="low"?2:3}function Mf(e){return e==="low"?2:4}function fk(e,a){return e==="low"?Av:a}var UT,GT,Av,qT,mi=w(()=>{Ao();pr();UT=64,GT=12,Av=.15,qT=hv(UT,GT)});function Rv(e={}){let a=e.quality??"high",t=e.lightMeshLayout??wa,n=e.backdrop??VT,r=e.scene??HT;return[V("wall-material","Wall material","asset","srgb",[],[E("Texture","512\xD7512 \xB7 albedo / normal / roughness")]),V("wall-lighting","Wall lighting mask","asset","none",[],[E("Texture","512\xD7512 \xB7 global light / contact AO")]),V("wall-normal","Wall normal \xB7 inspection","view","normal",[z("wall-material","decode GB")]),V("wall-roughness","Wall roughness \xB7 inspection","view","scalar",[z("wall-material","decode A")]),V("global-shadow","Global light \xB7 inspection","view","scalar",[z("wall-lighting","decode R")]),V("prism-ao","Contact AO \xB7 inspection","view","scalar",[z("wall-lighting","decode GB")]),V("raw-caustic","Caustic profile LUT","asset","hdr",[],[E("Texture","1024\xD7256 \xB7 distance \xD7 wavelength")]),V("studio-environment","Studio environment","asset","none",[],[E("Resource","mipmapped equirectangular HDR")]),V("spectral-light-mesh","Spectral light mesh","geometry","none",[],[E("Geometry",`${t.vertexCount.toLocaleString("en-US")} vertices`),E("Sampling",`${t.samples} wavelengths \xD7 ${t.beamSlices} beam slices`)]),V("prism-mesh","Prism mesh","geometry","none",[],[E("Usage","front and back glass faces")]),V("shadow-geometry","Prism shadow mesh","geometry","none",[],[E("Usage","analytic core and penumbra")]),V("composed-wall","Wall draw","draw","hdr",a==="low"?[z("wall-material","sample GB normal"),z("wall-lighting","sample lighting + contact AO")]:[z("wall-material","sample material"),z("wall-lighting","sample lighting mask")],[E("Shader",a==="low"?"pipelines/light/passes/wall/wall-low.wgsl":"pipelines/light/passes/wall/wall.wgsl"),E("Material",a==="low"?"flat albedo + large normal \xB7 no micro-normal / roughness / specular":"albedo + dual-scale normals + roughness + specular"),E("Coverage","full screen")]),V("prism-shadow","Prism shadow draw","draw","scalar",[z("shadow-geometry","rasterize")],[E("Shader","pipelines/light/passes/shadow/shadow.wgsl"),E("Blend","premultiplied")]),V("projected-caustic","Exterior caustic draws","draw","hdr",[z("spectral-light-mesh","white + outgoing spans"),z("raw-caustic","sample profile"),z("wall-material","modulate by wall normal")],[E("Shader","pipelines/light/passes/caustic/caustic.wgsl"),E("Draws","2 \xB7 white beam + outgoing spectrum"),E("Blend","additive")]),V("back-glass","Back glass draw","draw","none",[z("prism-mesh","back faces"),z("studio-environment","reflect")],[E("Shader","pipelines/shared/glass/glass-back.wgsl"),E("Blend","premultiplied")]),V("internal-caustic","Internal caustic draw","draw","none",[z("spectral-light-mesh","internal span"),z("raw-caustic","sample profile"),z("wall-material","modulate by wall normal")],[E("Shader","same caustic pipeline"),E("Draws","1 \xB7 internal spectrum"),E("Blend","additive")]),V("light-backdrop-pass","Backdrop render pass","pass","none",[z("composed-wall","1 \xB7 draw wall"),z("prism-shadow","2 \xB7 draw cast shadow"),z("projected-caustic","3\u20134 \xB7 draw exterior light"),z("back-glass","5 \xB7 draw back faces"),z("internal-caustic","6 \xB7 draw internal light")],[E("GPU pass","light.backdrop"),E("Encoding","1 render bundle \xB7 6 draws"),E("Load","clear [0, 0, 0, 1]")]),V("backdrop-hdr","Backdrop HDR target","target","hdr",[z("light-backdrop-pass",Ef(n))],xr(n,"full render resolution")),V("copy-backdrop","Backdrop copy draw","draw","none",[z("backdrop-hdr","texture read")],[E("Shader","pipelines/shared/presentation/copy-linear.wgsl"),E("Coverage","full screen")]),V("front-glass","Front glass draw","draw","hdr",[z("backdrop-hdr","refract background"),z("prism-mesh","front faces"),z("studio-environment","reflect")],[E("Shader","pipelines/shared/glass/glass.wgsl"),E("Blend","replace")]),V("glass-accent","Glass accent draw","draw","none",[z("prism-mesh","front faces"),z("studio-environment","reflect")],[E("Shader","pipelines/light/passes/glass-accent/glass-accent.wgsl"),E("Blend","premultiplied")]),V("light-scene-pass","Scene render pass","pass","none",[z("copy-backdrop","1 \xB7 copy backdrop"),z("front-glass","2 \xB7 draw front glass"),z("glass-accent","3 \xB7 draw accent")],[E("GPU pass","light.scene"),E("Draws","3"),E("Load","clear [0, 0, 0, 1]")]),V("scene-hdr","Scene HDR target","target","hdr",[z("light-scene-pass",Ef(r))],xr(r,"full render resolution")),V("light-present-pass","Presentation render pass","pass","none",[z("scene-hdr","textureLoad")],[E("GPU pass","light.present"),E("Draws","1 \xB7 tone map + linear\u2192sRGB")]),V("final-output","Canvas output","output","srgb",[z("light-present-pass","store color")],[E("Format",e.outputFormat??"canvas format"),E("Resolution","full canvas resolution"),E("Samples","1\xD7")])]}function zv(e={}){let t=(e.quality??"high")==="low",n=e.lightMeshLayout??wa,r=e.backdrop??$T,i=e.scene??WT,o=e.bloom??(t?pi.slice(0,2):pi),l=e.presentation??{format:e.outputFormat??"canvas format",sampleCount:1};return[V("dark-wall","Backdrop clear color","state","none",[],[E("Operation","render-pass clear \xB7 no wall draw")]),V("dark-studio-environment","Studio environment","asset","none",[],[E("Resource","mipmapped equirectangular HDR")]),V("dark-spectral-light-mesh","Spectral light mesh","geometry","none",[],[E("Geometry",`${n.vertexCount.toLocaleString("en-US")} vertices`),E("Sampling",`${n.samples} wavelengths \xD7 ${n.beamSlices} beam slices`)]),V("dark-prism-mesh","Prism mesh","geometry","none",[],[E("Usage","front and back glass faces")]),V("dark-external-light","Exterior light draws","draw","none",[z("dark-spectral-light-mesh","white + outgoing spans")],[E("Shader","pipelines/dark/passes/light/light.wgsl"),E("Draws","2 \xB7 white beam + outgoing spectrum"),E("Blend","additive")]),V("dark-back-glass","Back glass draw","draw","none",[z("dark-prism-mesh","back faces"),z("dark-studio-environment","reflect")],[E("Shader","pipelines/shared/glass/glass-back.wgsl"),E("Blend","premultiplied")]),V("dark-internal-light","Internal light draw","draw","none",[z("dark-spectral-light-mesh","internal span")],[E("Shader","same light pipeline"),E("Draws","1 \xB7 internal spectrum"),E("Blend","additive")]),V("dark-backdrop-pass","Backdrop render pass","pass","none",[z("dark-wall","clear attachment"),z("dark-external-light","1\u20132 \xB7 draw exterior light"),z("dark-back-glass","3 \xB7 draw back faces"),z("dark-internal-light","4 \xB7 draw internal light")],[E("GPU pass","dark.backdrop"),E("Encoding","1 render bundle \xB7 4 draws")]),V("dark-backdrop-hdr","Backdrop HDR target","target","hdr",[z("dark-backdrop-pass",Ef(r))],xr(r,"full render resolution")),V("dark-copy-backdrop","Backdrop copy draw","draw","none",[z("dark-backdrop-hdr","texture read")],[E("Shader","pipelines/shared/presentation/copy-linear.wgsl"),E("Coverage","full screen")]),V("dark-front-glass","Front glass draw","draw","hdr",[z("dark-backdrop-hdr","refract background"),z("dark-prism-mesh","front faces"),z("dark-studio-environment","reflect")],[E("Shader","pipelines/shared/glass/glass.wgsl"),E("Blend","replace")]),V("dark-scene-pass","Scene render pass","pass","none",[z("dark-copy-backdrop","1 \xB7 copy backdrop"),z("dark-front-glass","2 \xB7 draw front glass")],[E("GPU pass","dark.scene"),E("Draws","2"),E("Load","clear [0, 0, 0, 1]")]),V("dark-scene-hdr","Scene HDR target","target","hdr",[z("dark-scene-pass",Ef(i))],xr(i,"full render resolution")),Dv("dark-bloom-0","Bloom 1/2","dark-scene-hdr","extract + horizontal blur + vertical blur",o[0]??pi[0],"1/2 render resolution"),Dv("dark-bloom-1","Bloom 1/4","dark-bloom-0","horizontal downsample/blur + vertical blur",o[1]??pi[1],"1/4 render resolution"),...t?[]:[Dv("dark-bloom-2","Bloom 1/8","dark-bloom-1","horizontal downsample/blur + vertical blur",o[2]??pi[2],"1/8 render resolution"),V("dark-particle-light","Particle light 1/16","target","hdr",[z("dark-scene-hdr","8\xD78 downsample + H/V blur")],[...xr(o[3]??pi[3],"1/16 render resolution"),E("Storage","2 ping-pong targets"),E("GPU passes","3 \xB7 downsample + H blur + V blur")])],V("dark-bloom-composite","Bloom composite","target","hdr",t?[z("dark-bloom-0","near halo"),z("dark-bloom-1","far halo")]:[z("dark-bloom-0","near halo"),z("dark-bloom-1","medium halo"),z("dark-bloom-2","far halo")],[...xr(o[0]??pi[0],"1/2 render resolution"),E("GPU pass","dark.bloom.composite"),E("Storage","reuses Bloom 1/2 horizontal target")]),V("dark-present-cache-pass","Presentation cache pass","pass","none",[z("dark-scene-hdr","load HDR scene"),z("dark-bloom-composite","add bloom + tone map")],[E("GPU pass","dark.present-cache"),E("Draws","1 \xB7 ACES + linear\u2192sRGB"),E("Bloom strength",t?`${Av} \xB7 low-quality override`:"live postprocess control")]),V("dark-presentation-ldr","Retained presentation target","target","srgb",[z("dark-present-cache-pass","store color")],xr(l,"full render resolution")),V("dark-presentation-copy","Presentation copy draw","draw","none",[z("dark-presentation-ldr","textureLoad")],[E("Shader","pipelines/dark/passes/presentation/copy-presentation.wgsl"),E("Coverage","full screen")]),V("dark-dust","Dust draw","draw","none",[...t?[z("dark-bloom-1","particle color + illumination")]:[z("dark-bloom-1","particle color"),z("dark-particle-light","particle illumination")]],[E("Shader","pipelines/dark/passes/particles/dust.wgsl"),E("Geometry","2,200 instanced quads"),E("Blend","additive")]),V("dark-output-pass","Output render pass","pass","none",[z("dark-presentation-copy","1 \xB7 copy retained base"),z("dark-dust","2 \xB7 draw animated dust")],[E("GPU pass","dark.output"),E("Behavior","runs while scene cache is retained")]),V("dark-final-output","Canvas output","output","none",[z("dark-output-pass","store color")],[E("Format",e.outputFormat??"canvas format"),E("Resolution","full canvas resolution"),E("Samples","1\xD7")])]}function Dv(e,a,t,n,r,i){return V(e,a,"target","hdr",[z(t,n)],[...xr(r,i),E("Storage","2 ping-pong targets"),E("GPU passes",e==="dark-bloom-0"?"3":"2")])}function xr(e,a){return[E("Format",e.format),E("Resolution",a),E("Samples",e.sampleCount>1?`${e.sampleCount}\xD7 MSAA \u2192 resolve`:"1\xD7")]}function Ef(e){return e.sampleCount>1?"MSAA render + resolve":"store color"}function E(e,a){return{label:e,value:a}}function z(e,a){return{source:e,operation:a}}function V(e,a,t,n,r=[],i){return{id:e,label:a,kind:t,inputs:r,visualization:n,details:i}}var VT,HT,$T,WT,pi,mk,pk,Nv=w(()=>{Ao();mi();VT={format:"rgba16float",sampleCount:1},HT={format:"rgba16float",sampleCount:4};$T={format:"rgba16float",sampleCount:1},WT={format:"rgba16float",sampleCount:4},pi=[{format:"device-selected HDR",sampleCount:1},{format:"device-selected HDR",sampleCount:1},{format:"device-selected HDR",sampleCount:1},{format:"rgba16float",sampleCount:1}];mk=Rv(),pk=zv()});var gk,hk,vk=w(()=>{gk=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(gk),e),hk=gk({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment-bake.wgsl
// Bakes either authored analytic environment into the same equirectangular HDR
// texture layout used by the environment-map and transmission examples.

     
     
     

struct _vgsl_7c765f03__BakeParams {
  debug: f32,
}

@group(0) @binding(0) var<uniform> params: _vgsl_7c765f03__BakeParams;

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let direction = _vgsl_ce01ff94__direction_from_equirect(uv);
  if (params.debug > 0.5) {
    return vec4f(_vgsl_77794e3b__sampleDebugEnvironment(direction), 1.0);
  }
  return vec4f(_vgsl_6c9670e1__sampleStudioEnvironment(direction), 1.0);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment-debug-map.wgsl
// Directional environment used to audit reflection and refraction paths.
//
// The six dominant-axis faces deliberately have unrelated colors, matching the
// topology of a cubemap without requiring a texture. Three great-circle ribbons
// cross those face boundaries. Their colors come only from the global direction,
// so the center of every ribbon is continuous even where the face color changes.

const _vgsl_77794e3b__DEBUG_POSITIVE_X = vec3f(1.0, 0.16, 0.11);
const _vgsl_77794e3b__DEBUG_NEGATIVE_X = vec3f(0.05, 0.92, 0.92);
const _vgsl_77794e3b__DEBUG_POSITIVE_Y = vec3f(0.18, 1.0, 0.26);
const _vgsl_77794e3b__DEBUG_NEGATIVE_Y = vec3f(1.0, 0.12, 0.72);
const _vgsl_77794e3b__DEBUG_POSITIVE_Z = vec3f(0.14, 0.32, 1.0);
const _vgsl_77794e3b__DEBUG_NEGATIVE_Z = vec3f(1.0, 0.72, 0.06);

struct _vgsl_77794e3b__DebugFace {
  color: vec3f,
  /** WebGPU cubemap face coordinates: (0, 0) is the authored top-left. */
  uv: vec2f,
}

fn _vgsl_77794e3b__debugFace(direction: vec3f) -> _vgsl_77794e3b__DebugFace {
  let absolute = abs(direction);
  if (absolute.x >= absolute.y && absolute.x >= absolute.z) {
    let positive = direction.x >= 0.0;
    let facePosition = select(
      vec2f(direction.z, -direction.y),
      vec2f(-direction.z, -direction.y),
      positive,
    );
    return _vgsl_77794e3b__DebugFace(
      select(_vgsl_77794e3b__DEBUG_NEGATIVE_X, _vgsl_77794e3b__DEBUG_POSITIVE_X, positive),
      facePosition / absolute.x * 0.5 + 0.5,
    );
  }
  if (absolute.y >= absolute.z) {
    let positive = direction.y >= 0.0;
    let facePosition = select(
      vec2f(direction.x, -direction.z),
      vec2f(direction.x, direction.z),
      positive,
    );
    return _vgsl_77794e3b__DebugFace(
      select(_vgsl_77794e3b__DEBUG_NEGATIVE_Y, _vgsl_77794e3b__DEBUG_POSITIVE_Y, positive),
      facePosition / absolute.y * 0.5 + 0.5,
    );
  }
  let positive = direction.z >= 0.0;
  let facePosition = select(
    vec2f(-direction.x, -direction.y),
    vec2f(direction.x, -direction.y),
    positive,
  );
  return _vgsl_77794e3b__DebugFace(
    select(_vgsl_77794e3b__DEBUG_NEGATIVE_Z, _vgsl_77794e3b__DEBUG_POSITIVE_Z, positive),
    facePosition / absolute.z * 0.5 + 0.5,
  );
}

fn _vgsl_77794e3b__debugRibbonMask(distanceFromPlane: f32) -> f32 {
  return 1.0 - smoothstep(0.018, 0.035, abs(distanceFromPlane));
}

fn _vgsl_77794e3b__debugArrowMask(uv: vec2f) -> f32 {
  let point = vec2f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0);
  let shaft = (1.0 - smoothstep(0.05, 0.075, abs(point.x)))
    * smoothstep(-0.62, -0.54, point.y)
    * (1.0 - smoothstep(0.18, 0.25, point.y));
  let headWidth = max(0.0, (0.68 - point.y) * 0.72);
  let head = (1.0 - smoothstep(headWidth, headWidth + 0.025, abs(point.x)))
    * smoothstep(0.12, 0.18, point.y)
    * (1.0 - smoothstep(0.62, 0.68, point.y));
  return max(shaft, head);
}

/** Diagnostic radiance arriving from \`direction\`, in linear RGB. */
 fn _vgsl_77794e3b__sampleDebugEnvironment(directionInput: vec3f) -> vec3f {
  let direction = normalize(directionInput);
  let face = _vgsl_77794e3b__debugFace(direction);

  // This world-space ramp is independent of face-local UV. Negating direction.y
  // therefore reverses the lighting of all four side faces at once.
  let worldHeight = direction.y * 0.5 + 0.5;
  var color = face.color * (0.42 + worldHeight * 0.44) + vec3f(0.025);

  // Dark seams make the analytically selected cubemap face unambiguous.
  let edgeDistance = min(
    min(face.uv.x, 1.0 - face.uv.x),
    min(face.uv.y, 1.0 - face.uv.y),
  );
  let faceEdge = 1.0 - smoothstep(0.012, 0.026, edgeDistance);
  color = mix(color, vec3f(0.012), faceEdge * 0.78);

  // Each ribbon follows a great circle through both ends of its named axis.
  // Its gradient is derived from that world-space coordinate, not face-local UV,
  // which makes it a continuous reference across every cubemap seam it crosses.
  let xRibbon = _vgsl_77794e3b__debugRibbonMask(direction.y);
  let yRibbon = _vgsl_77794e3b__debugRibbonMask(direction.z);
  let zRibbon = _vgsl_77794e3b__debugRibbonMask(direction.x);
  let xGradient = mix(_vgsl_77794e3b__DEBUG_NEGATIVE_X, _vgsl_77794e3b__DEBUG_POSITIVE_X, direction.x * 0.5 + 0.5);
  let yGradient = mix(_vgsl_77794e3b__DEBUG_NEGATIVE_Y, _vgsl_77794e3b__DEBUG_POSITIVE_Y, direction.y * 0.5 + 0.5);
  let zGradient = mix(_vgsl_77794e3b__DEBUG_NEGATIVE_Z, _vgsl_77794e3b__DEBUG_POSITIVE_Z, direction.z * 0.5 + 0.5);

  color = mix(color, xGradient * 1.35 + vec3f(0.08), xRibbon * 0.92);
  color = mix(color, yGradient * 1.35 + vec3f(0.08), yRibbon * 0.92);
  color = mix(color, zGradient * 1.35 + vec3f(0.08), zRibbon * 0.92);

  // Face-local orientation legend. It is intentionally not symmetric under
  // either U or V inversion:
  //   top = white, bottom = black, left = cyan, right = orange.
  let top = 1.0 - smoothstep(0.035, 0.06, face.uv.y);
  let bottom = smoothstep(0.94, 0.965, face.uv.y);
  let left = 1.0 - smoothstep(0.035, 0.06, face.uv.x);
  let right = smoothstep(0.94, 0.965, face.uv.x);
  color = mix(color, vec3f(1.8), top * 0.96);
  color = mix(color, vec3f(0.004), bottom * 0.98);
  color = mix(color, vec3f(0.0, 1.4, 1.7), left * 0.94);
  color = mix(color, vec3f(1.8, 0.42, 0.02), right * 0.94);

  // A white upward arrow remains readable away from the face boundaries and
  // makes a vertical flip obvious even in a small internal reflection.
  color = mix(color, vec3f(1.8), _vgsl_77794e3b__debugArrowMask(face.uv) * 0.94);
  return color;
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment-map-common.wgsl
const _vgsl_ce01ff94__PI: f32 = 3.141592653589793;

// Copied from the environment-map and transmission examples. Texture v=0 is
// the zenith and v=1 the nadir, so the direction-to-texture Y convention stays
// explicit and shared by every reflection/refraction path.
 

 fn _vgsl_ce01ff94__direction_from_equirect(uv: vec2f) -> vec3f {
  let phi = (uv.x - 0.5) * 2.0 * _vgsl_ce01ff94__PI;
  let theta = uv.y * _vgsl_ce01ff94__PI;
  return vec3f(
    sin(theta) * cos(phi),
    cos(theta),
    sin(theta) * sin(phi),
  );
}

/** Selects the prefiltered level matching the direction's angular footprint. */
 

/**
 * One texture fetch with the examples' smooth reconstruction. \`size\` is level
 * zero's extent and \`lod\` may be fractional for trilinear mip blending.
 */
 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment.wgsl
// The deliberately sparse studio the prism reflects.
//
// It started as \`glass-fractal\`'s nine-panel baked cubemap, but this shot only
// needs three intentional surfaces: a dark back-left wall, a cool right key and
// a neutral strip below the prism. Defining them here keeps the environment editable
// in one WGSL file; \`environment-bake.wgsl\` rasterizes it once into the same 360\xB0 HDR
// texture layout used by the environment-map and transmission examples.
//
// The final line replays the round trip the asset used to perform \u2014 encode to
// gamma 2.2, decode as sRGB \u2014 so the values a reflection reads here are the values
// a reflection reads there, including the small mismatch between those two curves.
//
// The glass has no material roughness cone, but its pixel footprint can still
// select a prefiltered mip when a reflection compresses this map on screen.

     

struct _vgsl_6c9670e1__StudioPanel {
  direction: vec3f,
  /** Half-extents of the panel in tangent space, as a fraction of its distance. */
  size: vec2f,
  feather: f32,
  color: vec3f,
  intensity: f32,
}

/** A back-left wall, soft center fill and dominant right key. */
fn _vgsl_6c9670e1__studioPanels() -> array<_vgsl_6c9670e1__StudioPanel, 3> {
  return array<_vgsl_6c9670e1__StudioPanel, 3>(
    // A broad back-left wall, only a touch brighter than the dark floor.
    _vgsl_6c9670e1__StudioPanel(
      vec3f(-0.82, 0.08, 0.57), // direction
      vec2f(1.35, 1.1), // size
      0.22, // feather
      vec3f(0.82, 0.84, 0.88), // color
      0.011 // intensity
    ),
    // A broad, heavily feathered center fill that barely lifts the bottom edge.
    _vgsl_6c9670e1__StudioPanel(
      vec3f(0.0, -0.707, 0.707), // direction
      vec2f(0.38, 0.62), // size
      0.18, // feather
      vec3f(1.0, 0.97, 0.91), // color
      0.22 // intensity
    ),
    // The cool right panel is the dominant key and keeps a more defined edge.
    _vgsl_6c9670e1__StudioPanel(
      vec3f(0.612, 0.354, 0.707), // direction
      vec2f(0.5, 0.16), // size
      0.035, // feather
      vec3f(0.76, 0.88, 1.0), // color
      20.0 // intensity
    ),
  );
}

/**
 * How much of \`panel\` a ray heading in \`direction\` sees: a rectangle projected
 * onto the sphere, feathered at its border so its edge does not alias in a
 * mirror-smooth reflection.
 */
fn _vgsl_6c9670e1__studioPanelMask(direction: vec3f, panel: _vgsl_6c9670e1__StudioPanel) -> f32 {
  let forward = normalize(panel.direction);
  // Any helper axis works as long as it is not parallel to the panel's own; the
  // overhead panels are the ones that need the fallback.
  let helper = select(vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0), abs(forward.y) > 0.92);
  let right = normalize(cross(helper, forward));
  let up = cross(forward, right);
  let facing = dot(direction, forward);
  if (facing <= 0.01) {
    return 0.0;
  }
  let localX = abs(dot(direction, right) / facing);
  let localY = abs(dot(direction, up) / facing);
  let edgeX = 1.0 - smoothstep(panel.size.x, panel.size.x + panel.feather, localX);
  let edgeY = 1.0 - smoothstep(panel.size.y, panel.size.y + panel.feather, localY);
  return edgeX * edgeY;
}

/** Rotates a reflection into the studio's frame. Copied from \`glass-fractal\`. */
 

/** Radiance arriving from \`direction\`, in linear RGB. */
 fn _vgsl_6c9670e1__sampleStudioEnvironment(directionInput: vec3f) -> vec3f {
  let direction = normalize(directionInput);
  let floorBlend = 1.0 - smoothstep(-0.22, -0.02, direction.y);
  var room = mix(
    vec3f(0.00025, 0.0003, 0.0004),
    vec3f(0.006, 0.007, 0.009),
    floorBlend,
  );

  // The projection wall occupies the upper part of the -Z hemisphere. Keep the
  // floor below it, but drive the wall itself essentially to black so the prism
  // reflects the same dark surface it physically stands in front of.
  let negativeZ = 1.0 - smoothstep(-0.08, 0.08, direction.z);
  let aboveFloor = smoothstep(-0.28, -0.08, direction.y);
  let backWall = negativeZ * aboveFloor;
  room = mix(room, vec3f(0.00002), backWall);

  // A restrained seam is just bright enough to preserve the floor/wall read.
  let horizon = exp(-abs(direction.y + 0.1) * 22.0) * 0.0012;
  var color = room + vec3f(horizon, horizon * 0.96, horizon * 0.9);
  let panels = _vgsl_6c9670e1__studioPanels();
  for (var index = 0u; index < 3u; index = index + 1u) {
    let panel = panels[index];
    color = color + panel.color * (_vgsl_6c9670e1__studioPanelMask(direction, panel) * panel.intensity);
  }
  // Filmic compression, then the asset's gamma-2.2 encode and the sRGB decode a
  // sample of it performs.
  let mapped = color / (vec3f(1.0) + color);
  return _vgsl_05089c1d__srgbToLinear3(pow(max(mapped, vec3f(0.0)), vec3f(1.0 / 2.2)));
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\previews\\y6ryhvw\\vendor\\vgpu-wgsl-std-0.6.0\\package\\src\\color\\index.wgsl


 

 fn _vgsl_05089c1d__srgbToLinear(value: f32) -> f32 {
  if (value <= 0.04045) {
    return value / 12.92;
  }
  return pow((value + 0.055) / 1.055, 2.4);
}

 fn _vgsl_05089c1d__srgbToLinear3(value: vec3f) -> vec3f {
  return vec3f(_vgsl_05089c1d__srgbToLinear(value.r), _vgsl_05089c1d__srgbToLinear(value.g), _vgsl_05089c1d__srgbToLinear(value.b));
}

 

 

 

 

 

 

 
`,reflection:{bindings:[{group:0,binding:0,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_7c765f03__BakeParams",mangledName:"_vgsl_7c765f03___vgsl_7c765f03__BakeParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_7c765f03__BakeParams",mangledName:"_vgsl_7c765f03___vgsl_7c765f03__BakeParams",members:[{name:"debug",type:{kind:"scalar",name:"f32"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_7c765f03__BakeParams",mangledName:"_vgsl_7c765f03___vgsl_7c765f03__BakeParams"},align:4,size:4,members:[{name:"debug",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"debug",mangledName:"debug",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:4}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_7c765f03__BakeParams",mangledName:"_vgsl_7c765f03___vgsl_7c765f03__BakeParams",members:[{name:"debug",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_77794e3b__DebugFace",mangledName:"_vgsl_7c765f03___vgsl_77794e3b__DebugFace",members:[{name:"color",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"uv",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}}]},{name:"_vgsl_6c9670e1__StudioPanel",mangledName:"_vgsl_7c765f03___vgsl_6c9670e1__StudioPanel",members:[{name:"direction",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"feather",type:{kind:"scalar",name:"f32"}},{name:"color",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"intensity",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_7c765f03__BakeParams",mangledName:"_vgsl_7c765f03___vgsl_7c765f03__BakeParams"},align:4,size:4,members:[{name:"debug",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"debug",mangledName:"debug",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:32772bcd34151a69",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"sampleDebugEnvironment",resolvedName:"_vgsl_77794e3b__sampleDebugEnvironment",parameterNames:["directionInput"]},{name:"direction_from_equirect",resolvedName:"_vgsl_ce01ff94__direction_from_equirect",parameterNames:["uv"]},{name:"sampleStudioEnvironment",resolvedName:"_vgsl_6c9670e1__sampleStudioEnvironment",parameterNames:["directionInput"]},{name:"srgbToLinear",resolvedName:"_vgsl_05089c1d__srgbToLinear",parameterNames:["value"]},{name:"srgbToLinear3",resolvedName:"_vgsl_05089c1d__srgbToLinear3",parameterNames:["value"]}]})});var yk,bk,xk=w(()=>{yk=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(yk),e),bk=yk({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment-blur.wgsl
// Copied from the environment-map/transmission environment pyramid. This runs
// only while baking; runtime glass shading still performs one environment fetch.

     

struct _vgsl_f4e9a72e__Blur {
  texel: vec2f,
  direction: vec2f,
  radius: f32,
  equirect_compensation: f32,
}

@group(0) @binding(0) var<uniform> blur: _vgsl_f4e9a72e__Blur;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var src_samp: sampler;

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let sin_theta = max(sin(uv.y * _vgsl_ce01ff94__PI), 0.15);
  let scale = mix(1.0, 1.0 / sin_theta, blur.equirect_compensation);
  let step = blur.direction * blur.texel * blur.radius * scale;

  var offsets = array<f32, 3>(0.0, 1.3846153846, 3.2307692308);
  var weights = array<f32, 3>(0.2270270270, 0.3162162162, 0.0702702703);
  var sum = textureSampleLevel(src, src_samp, uv, 0.0) * weights[0];
  for (var index = 1; index < 3; index = index + 1) {
    sum += textureSampleLevel(
      src,
      src_samp,
      uv + step * offsets[index],
      0.0,
    ) * weights[index];
    sum += textureSampleLevel(
      src,
      src_samp,
      uv - step * offsets[index],
      0.0,
    ) * weights[index];
  }
  return sum;
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment-map-common.wgsl
const _vgsl_ce01ff94__PI: f32 = 3.141592653589793;

// Copied from the environment-map and transmission examples. Texture v=0 is
// the zenith and v=1 the nadir, so the direction-to-texture Y convention stays
// explicit and shared by every reflection/refraction path.
 

 

/** Selects the prefiltered level matching the direction's angular footprint. */
 

/**
 * One texture fetch with the examples' smooth reconstruction. \`size\` is level
 * zero's extent and \`lod\` may be fractional for trilinear mip blending.
 */
 
`,reflection:{bindings:[{group:0,binding:0,name:"blur",mangledName:"blur",type:{kind:"identifier",name:"_vgsl_f4e9a72e__Blur",mangledName:"_vgsl_f4e9a72e___vgsl_f4e9a72e__Blur"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_f4e9a72e__Blur",mangledName:"_vgsl_f4e9a72e___vgsl_f4e9a72e__Blur",members:[{name:"texel",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"direction",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"radius",type:{kind:"scalar",name:"f32"}},{name:"equirect_compensation",type:{kind:"scalar",name:"f32"}}]},layout:{name:"blur",mangledName:"blur",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_f4e9a72e__Blur",mangledName:"_vgsl_f4e9a72e___vgsl_f4e9a72e__Blur"},align:8,size:24,members:[{name:"texel",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"texel",mangledName:"texel",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"direction",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"direction",mangledName:"direction",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"radius",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"radius",mangledName:"radius",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"equirect_compensation",offset:20,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"equirect_compensation",mangledName:"equirect_compensation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:24}}},{group:0,binding:1,name:"src",mangledName:"src",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"src_samp",mangledName:"src_samp",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:2},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_f4e9a72e__Blur",mangledName:"_vgsl_f4e9a72e___vgsl_f4e9a72e__Blur",members:[{name:"texel",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"direction",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"radius",type:{kind:"scalar",name:"f32"}},{name:"equirect_compensation",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"blur",mangledName:"blur",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_f4e9a72e__Blur",mangledName:"_vgsl_f4e9a72e___vgsl_f4e9a72e__Blur"},align:8,size:24,members:[{name:"texel",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"texel",mangledName:"texel",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"direction",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"direction",mangledName:"direction",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"radius",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"radius",mangledName:"radius",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"equirect_compensation",offset:20,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"equirect_compensation",mangledName:"equirect_compensation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:dc41d39ee1dfc6e6",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});function kk(e){return li(e,{minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",addressModeU:"repeat",addressModeV:"clamp-to-edge"})}function Fv(e,a,t){let n=e.device.createTexture({kind:"2d",size:[...gi],format:"rgba16float",mipLevelCount:Sk,usage:["texture_binding","copy_dst"],label:`${a}.texture`}),r=Ue(e,hk,{label:`${a}.bake`}),i=Ue(e,bk,{label:`${a}.blur`});return r.set({params:{debug:t?1:0}}),{texture:n,bake:r,blur:i,prepared:!1}}async function Ck(e,a,t){if(a.prepared)return;let n=$a(e,{size:gi,format:"rgba16float",label:`${a.texture.label}.level0`});await Promise.all([a.bake.compile(n),a.blur.compile(n)]),ws(e,r=>{r.pass({target:n,clear:[0,0,0,1]},i=>i.draw(a.bake))}),wk(e,n,a.texture,0);for(let r=1;r<Sk;r++){let i=[Math.max(1,gi[0]>>r),Math.max(1,gi[1]>>r)],o=$a(e,{size:i,format:"rgba16float",label:`${a.texture.label}.blur-h${r}`}),l=$a(e,{size:i,format:"rgba16float",label:`${a.texture.label}.level${r}`}),s=[1/i[0],1/i[1]];a.blur.set({src:n,src_samp:t,blur:{texel:s,direction:[1,0],radius:_k,equirect_compensation:1}}),ws(e,u=>{u.pass({target:o},d=>d.draw(a.blur))}),a.blur.set({src:o,src_samp:t,blur:{texel:s,direction:[0,1],radius:_k,equirect_compensation:0}}),ws(e,u=>{u.pass({target:l},d=>d.draw(a.blur))}),wk(e,l,a.texture,r),Bv(o),Bv(n),n=l}Bv(n),a.prepared=!0}function wk(e,a,t,n){let r=e.gpu.createCommandEncoder({label:`${t.label}.copy-level${n}`});r.copyTextureToTexture({texture:a.color.gpu},{texture:t.gpu,mipLevel:n},[a.size[0],a.size[1],1]),e.gpu.queue.submit([r.finish()])}function Bv(e){e.destroy?.()}function Ov(e){e?.texture.destroy()}var gi,Sk,Lk,_k,Uv=w(()=>{ma();vk();xk();gi=[1024,512],Sk=8,Lk=2*Math.PI/gi[0],_k=1.15});async function Tf(e){let a,t=!1,n=e.map(r=>Promise.resolve(r).catch(i=>{throw t||(t=!0,a=i),i}));if(await Promise.allSettled(n),t)throw a}var Gv=w(()=>{});function Pk(e,a,t,n={}){let r=wf(dt),i=a[0]/Math.max(1,a[1]),o=[],l=n.lightMeshLayout??wa,s=yf({light:Ds(fi,r.beamWidth,.5,r.beamMouseY),dispersion:r.spectralDispersion??gr[r.dispersion],edgeFalloff:r.lightFade.edgeFalloff,wallHalfExtent:Rs(i,ut,r.cameraFov),samples:l.samples,beamSlices:l.beamSlices},void 0,o),u=e.device.createBuffer({size:wa.vertexCount*gv,usage:["vertex","copy_dst"],label:`${t}.light-vertices`});u.write(s.vertices);let d=IL(e,`${t}.prism`);return{gpu:e,label:t,outputSize:a,lightBuffer:u,lightVertexScratch:o,lightVertices:s.vertices,lightMeshLayout:l,lightGeometry:{vertexBuffers:[u.gpu],vertexBufferLayouts:[{arrayStride:gv,attributes:[{shaderLocation:0,offset:0,format:"float32x2"},{shaderLocation:3,offset:8,format:"float32"}]}],vertexCount:l.vertexCount},prism:d,sceneSampler:li(e,{minFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),environmentSampler:kk(e),debugEnvironmentEnabled:n.debugEnvironment===!0,controls:r,lightStats:s.stats,lampArc:fi,lampTarget:.5,orbit:[0,0],aspect:i,cameraDistance:ut,framing:si,view:Eo(i,0,0,ut,r.cameraFov)}}function Af(e){return e.prismWireframe??=ML(e.gpu,`${e.label}.prism-wireframe`),e.prismWireframe}function Df(e){if(e.environmentReady)return e.environmentReady;e.studioEnvironment??=Fv(e.gpu,`${e.label}.environment-studio`,!1);let a=[e.studioEnvironment];return e.debugEnvironmentEnabled&&(e.debugEnvironment??=Fv(e.gpu,`${e.label}.environment-debug`,!0),a.push(e.debugEnvironment)),e.environmentReady=Tf(a.map(t=>Ck(e.gpu,t,e.environmentSampler))),e.environmentReady}function Ik(e){Ov(e.studioEnvironment),e.studioEnvironment=void 0,Ov(e.debugEnvironment),e.debugEnvironment=void 0,e.environmentReady=void 0,e.lightBuffer.destroy(),e.prism.destroy(),e.prismWireframe?.destroy(),e.prismWireframe=void 0}var zo=w(()=>{ma();lf();Uv();jc();Ao();_f();ga();bv();Gv();br()});function QT(e){let a=Math.fround(e),t=Math.fround(Math.fround(a-1)/Math.fround(a+1));return Math.fround(t*t)}function hi(e,a=1,t=e.lightMeshLayout){let n=Ds(e.lampArc,e.controls.beamWidth,e.lampTarget,e.controls.beamMouseY),r=e.controls.wallColor.match(/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);return{viewProjection:e.view.viewProjection,wallHalfExtent:Hs(e),inputBeamDirection:n.direction,wallColor:r?r.slice(1).map(i=>Number.parseInt(i,16)/255):[0,0,0],causticOnly:e.controls.view==="caustic"?1:0,lightPlaneZ:rf,lightWhiteQuads:t.whiteQuads,lightBeamSlices:t.beamSlices,lightSpectralSamples:t.samples,lightInternalQuads:t.internalQuads,lightInternalSegments:Ts,lightOpacity:e.controls.lightFade.beamOpacity,lightEdgeFalloff:e.controls.lightFade.edgeFalloff,rainbowFalloffRate:e.controls.lightFade.rainbowFalloffRate,rainbowFalloffPower:e.controls.lightFade.rainbowFalloffPower,beamWidthReveal:Math.min(1,Math.max(0,a))}}function Vs(e,a){let t=e.controls.glass,n=t.transmission[a],r=t.reflection[a];return{viewProjection:e.view.viewProjection,environmentRotation:jT,cameraPosition:e.view.position,absorption:n.absorption,prismA:J.a,prismB:J.b,prismC:J.c,environmentSize:gi,frontZ:Gt,backZ:Mo,ior:n.ior,reflectionStrength:r.reflectionStrength,environmentExposure:r.environmentExposure,environmentDebug:e.debugEnvironmentEnabled&&e.controls.environmentDebug?1:0,environmentTexelAngle:Lk,fresnelF0:QT(n.ior),prismPlanes:XT}}function Hs(e){return Rs(e.aspect,e.cameraDistance,e.controls.cameraFov,e.framing)}var jT,XT,$s=w(()=>{lf();Uv();Ao();_f();ga();br();jT=mL(eL.environmentRotation),XT=PL()});var Mk,Rf,qv=w(()=>{Mk=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Mk),e),Rf=Mk({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\presentation\\copy-linear.wgsl
// Raw resolved copy. The scene stays in linear HDR until presentation.

@group(0) @binding(0) var sceneTexture: texture_2d<f32>;

@fragment
fn fs_main(@builtin(position) position: vec4f) -> @location(0) vec4f {
  return textureLoad(sceneTexture, vec2i(position.xy), 0);
}
`,reflection:{bindings:[{group:0,binding:0,name:"sceneTexture",mangledName:"sceneTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[],hostShareableLayouts:[]},sourceChecksum:"fnv1a64-utf16le-v1:1d02d13f6ef89262",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});var Ek,zf,Vv=w(()=>{Ek=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Ek),e),zf=Ek({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\glass\\glass-back.wgsl
// Inner/back interface of the prism.
//
// This is an environment-only background layer: it never reads the scene target.
// Premultiplied Fresnel blending supplies its reflection while the previously
// drawn wall and external light remain the transmitted component. Internal light
// is drawn afterwards. The front interface refracts this resolved composition.

 
  
  
  
  
     
       

@group(0) @binding(0) var<uniform> params: _vgsl_fe71c942__Glass;
@group(0) @binding(1) var studioEnvironment: texture_2d<f32>;
@group(0) @binding(2) var debugEnvironment: texture_2d<f32>;
@group(0) @binding(3) var environmentSampler: sampler;

struct _vgsl_134d3c10__VertexOut {
  @builtin(position) position: vec4f,
  @location(0) worldPosition: vec3f,
  @location(1) worldNormal: vec3f,
};

struct _vgsl_134d3c10__SurfaceHit {
  distance: f32,
  outwardNormal: vec3f,
  planeIndex: u32,
};

struct _vgsl_134d3c10__ExitPath {
  position: vec3f,
  direction: _vgsl_a26b6487__RayDirection,
  incidentDirection: _vgsl_a26b6487__RayDirection,
  inwardNormal: _vgsl_a26b6487__RayDirection,
  escaped: u32,
  planeIndex: u32,
};

const _vgsl_134d3c10__NO_HIT: f32 = 100000.0;
// The rasterized bevel need not lie on any of the five ideal planes.
const _vgsl_134d3c10__NO_PLANE: u32 = 5u;
const _vgsl_134d3c10__MAX_INTERNAL_BOUNCES: u32 = 3u;

fn _vgsl_134d3c10__sampleEnvironment(direction: _vgsl_a26b6487__RayDirection) -> vec3f {
  return _vgsl_fe71c942__glassEnvironment(
    direction.value,
    params,
    studioEnvironment,
    debugEnvironment,
    environmentSampler,
    _vgsl_ce01ff94__env_lod(0.0, direction.dx, direction.dy, params.environmentTexelAngle),
  );
}

@vertex
fn vs_main(@location(0) position: vec3f, @location(1) normal: vec3f) -> _vgsl_134d3c10__VertexOut {
  var out: _vgsl_134d3c10__VertexOut;
  out.position = params.viewProjection * vec4f(position, 1.0);
  out.worldPosition = position;
  out.worldNormal = normal;
  return out;
}

fn _vgsl_134d3c10__planeHitDistance(
  origin: vec3f,
  direction: vec3f,
  plane: vec4f,
  planeIndex: u32,
  departedPlane: u32,
) -> f32 {
  if (planeIndex == departedPlane) { return _vgsl_134d3c10__NO_HIT; }
  let denominator = dot(plane.xyz, direction);
  if (denominator <= 0.00001) { return _vgsl_134d3c10__NO_HIT; }
  let distance = (plane.w - dot(plane.xyz, origin)) / denominator;
  return select(_vgsl_134d3c10__NO_HIT, distance, distance >= 0.0);
}

/** Nearest ideal prism plane reached by a ray already inside the glass. */
fn _vgsl_134d3c10__nextSurface(origin: vec3f, direction: vec3f, departedPlane: u32) -> _vgsl_134d3c10__SurfaceHit {
  // Exclude the interface we just left by identity. Nudging the origin or
  // rejecting short positive distances can skip a different face near a corner.
  // Keep the old front -> back -> side comparison order for exact tie parity.
  let frontPlane = params.prismPlanes[3];
  let backPlane = params.prismPlanes[4];
  var nearest = _vgsl_134d3c10__planeHitDistance(origin, direction, frontPlane, 3u, departedPlane);
  var planeIndex = 3u;
  var normal = frontPlane.xyz;

  let backDistance = _vgsl_134d3c10__planeHitDistance(origin, direction, backPlane, 4u, departedPlane);
  if (backDistance < nearest) {
    nearest = backDistance;
    normal = backPlane.xyz;
    planeIndex = 4u;
  }

  for (var index = 0u; index < 3u; index = index + 1u) {
    let plane = params.prismPlanes[index];
    let distance = _vgsl_134d3c10__planeHitDistance(origin, direction, plane, index, departedPlane);
    if (distance < nearest) {
      nearest = distance;
      normal = plane.xyz;
      planeIndex = index;
    }
  }
  return _vgsl_134d3c10__SurfaceHit(nearest, normal, planeIndex);
}

/**
 * Follow glass -> air transmission, continuing through real TIR bounces.
 *
 * The rasterized back face supplies the first interface normal. Subsequent hits
 * use the same five ideal planes as the outer shader and CPU tracer. Three
 * bounces are enough for this convex prism and match \`PRISM_MAX_INTERNAL_BOUNCES\`.
 */
fn _vgsl_134d3c10__traceExit(
  firstPosition: vec3f,
  firstDirection: _vgsl_a26b6487__RayDirection,
  firstInwardNormal: _vgsl_a26b6487__RayDirection,
  firstPlane: u32,
) -> _vgsl_134d3c10__ExitPath {
  var position = firstPosition;
  var direction = firstDirection;
  var inwardNormal = firstInwardNormal;
  var planeIndex = firstPlane;

  for (var bounce = 0u; bounce <= _vgsl_134d3c10__MAX_INTERNAL_BOUNCES; bounce = bounce + 1u) {
    let transmitted = _vgsl_a26b6487__refractRay(direction, inwardNormal, params.ior);
    if (length(transmitted.value) > 0.00001) {
      return _vgsl_134d3c10__ExitPath(position, transmitted, direction, inwardNormal, 1u, planeIndex);
    }

    direction = _vgsl_a26b6487__reflectRay(direction, inwardNormal);
    let hit = _vgsl_134d3c10__nextSurface(position, direction.value, planeIndex);
    if (hit.distance >= 10.0) { break; }
    position = position + direction.value * hit.distance;
    planeIndex = hit.planeIndex;
    // Subsequent interfaces are ideal planes with constant local normals.
    inwardNormal = _vgsl_a26b6487__RayDirection(-hit.outwardNormal, vec3f(0.0), vec3f(0.0));
  }

  return _vgsl_134d3c10__ExitPath(position, direction, direction, inwardNormal, 0u, planeIndex);
}

/**
 * An inner-face reflection remains inside the solid. Follow it to the next
 * interface (and through any subsequent TIR bounces) before using its direction
 * to sample the exterior studio environment.
 */
fn _vgsl_134d3c10__traceReflectedEnvironmentExit(
  surfacePosition: vec3f,
  incidentDirection: _vgsl_a26b6487__RayDirection,
  inwardNormal: _vgsl_a26b6487__RayDirection,
  departedPlane: u32,
) -> _vgsl_134d3c10__ExitPath {
  let direction = _vgsl_a26b6487__reflectRay(incidentDirection, inwardNormal);
  let hit = _vgsl_134d3c10__nextSurface(surfacePosition, direction.value, departedPlane);
  if (hit.distance >= 10.0) {
    return _vgsl_134d3c10__ExitPath(surfacePosition, direction, direction, inwardNormal, 0u, departedPlane);
  }
  let position = surfacePosition + direction.value * hit.distance;
  return _vgsl_134d3c10__traceExit(
    position,
    direction,
    _vgsl_a26b6487__RayDirection(-hit.outwardNormal, vec3f(0.0), vec3f(0.0)),
    hit.planeIndex,
  );
}

@fragment
fn fs_main(in: _vgsl_134d3c10__VertexOut) -> @location(0) vec4f {
  let view = normalize(params.cameraPosition - in.worldPosition);
  let incident = -view;
  // Back-facing triangles expose their inward normal to the camera ray.
  let inwardNormal = -normalize(in.worldNormal);
  // Capture derivatives before tracing. Adjacent pixels can hit different faces
  // or take different TIR paths; differentiating their final directions would
  // mistake that jump for a broad footprint and paint blurred mip seams.
  let exit = _vgsl_134d3c10__traceExit(
    in.worldPosition,
    _vgsl_a26b6487__RayDirection(incident, dpdx(incident), dpdy(incident)),
    _vgsl_a26b6487__RayDirection(inwardNormal, dpdx(inwardNormal), dpdy(inwardNormal)),
    _vgsl_134d3c10__NO_PLANE,
  );

  let reflectedExit = _vgsl_134d3c10__traceReflectedEnvironmentExit(
    exit.position,
    exit.incidentDirection,
    exit.inwardNormal,
    exit.planeIndex,
  );
  let reflectedFacing = clamp(
    -dot(reflectedExit.incidentDirection.value, reflectedExit.inwardNormal.value),
    0.0,
    1.0,
  );
  let reflectedExitTransmission = select(
    0.0,
    1.0 - _vgsl_fe71c942__dielectricFresnel(params.fresnelF0, reflectedFacing),
    reflectedExit.escaped != 0u,
  );
  let reflectedEnvironment = _vgsl_134d3c10__sampleEnvironment(reflectedExit.direction)
    * params.reflectionStrength
    * reflectedExitTransmission;
  let facing = clamp(-dot(exit.incidentDirection.value, exit.inwardNormal.value), 0.0, 1.0);
  let fresnel = _vgsl_fe71c942__dielectricFresnel(params.fresnelF0, facing);
  let reflectionWeight = select(
    1.0,
    fresnel,
    exit.escaped != 0u,
  );
  return vec4f(reflectedEnvironment * reflectionWeight, reflectionWeight);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\glass\\glass-common.wgsl
// Uniform layout and optical helpers shared by the two glass interfaces.

      
     

 struct _vgsl_fe71c942__Glass {
  viewProjection: mat4x4f,
  environmentRotation: mat4x4f,
  cameraPosition: vec3f,
  /** Beer-Lambert absorption per scene unit, in linear RGB. */
  absorption: vec3f,
  /** The cross-section, wound counter-clockwise, as \`types.ts\` derives it. */
  prismA: vec2f,
  prismB: vec2f,
  prismC: vec2f,
  environmentSize: vec2f,
  frontZ: f32,
  backZ: f32,
  ior: f32,
  reflectionStrength: f32,
  environmentExposure: f32,
  environmentDebug: f32,
  environmentTexelAngle: f32,
  /** Schlick reflectance at normal incidence, derived from \`ior\` on the CPU. */
  fresnelF0: f32,
  /** AB, BC, CA, front and back as \`(normal, offset)\`. */
  prismPlanes: array<vec4f, 5>,
}

 fn _vgsl_fe71c942__glassEnvironment(
  direction: vec3f,
  params: _vgsl_fe71c942__Glass,
  studioEnvironment: texture_2d<f32>,
  debugEnvironment: texture_2d<f32>,
  environmentSampler: sampler,
  lod: f32,
) -> vec3f {
  let rotatedDirection = _vgsl_6c9670e1__rotateEnvironmentDirection(
    direction,
    params.environmentRotation,
  );
  let maxLod = f32(textureNumLevels(studioEnvironment) - 1u);
  let safeLod = clamp(lod, 0.0, maxLod);
  if (params.environmentDebug > 0.5) {
    return _vgsl_ce01ff94__sample_env(
      debugEnvironment,
      environmentSampler,
      rotatedDirection,
      safeLod,
      params.environmentSize,
    ) * params.environmentExposure;
  }
  return _vgsl_ce01ff94__sample_env(
    studioEnvironment,
    environmentSampler,
    rotatedDirection,
    safeLod,
    params.environmentSize,
  ) * params.environmentExposure;
}

 

 fn _vgsl_fe71c942__dielectricFresnel(f0: f32, facing: f32) -> f32 {
  let oneMinusFacing = 1.0 - clamp(facing, 0.0, 1.0);
  let squared = oneMinusFacing * oneMinusFacing;
  let fifth = squared * squared * oneMinusFacing;
  return f0 + (1.0 - f0) * fifth;
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment-map-common.wgsl
const _vgsl_ce01ff94__PI: f32 = 3.141592653589793;

// Copied from the environment-map and transmission examples. Texture v=0 is
// the zenith and v=1 the nadir, so the direction-to-texture Y convention stays
// explicit and shared by every reflection/refraction path.
 fn _vgsl_ce01ff94__equirect_uv(direction: vec3f) -> vec2f {
  let d = normalize(direction);
  return vec2f(
    atan2(d.z, d.x) / (2.0 * _vgsl_ce01ff94__PI) + 0.5,
    acos(clamp(d.y, -1.0, 1.0)) / _vgsl_ce01ff94__PI,
  );
}

 

/** Selects the prefiltered level matching the direction's angular footprint. */
 fn _vgsl_ce01ff94__env_lod(
  cone: f32,
  ddx: vec3f,
  ddy: vec3f,
  texel_angle: f32,
) -> f32 {
  let footprint = max(length(ddx), length(ddy));
  return max(log2(max(cone, footprint) / texel_angle), 0.0);
}

/**
 * One texture fetch with the examples' smooth reconstruction. \`size\` is level
 * zero's extent and \`lod\` may be fractional for trilinear mip blending.
 */
 fn _vgsl_ce01ff94__sample_env(
  env: texture_2d<f32>,
  env_samp: sampler,
  direction: vec3f,
  lod: f32,
  size: vec2f,
) -> vec3f {
  let level_size = max(size / exp2(lod), vec2f(2.0));
  let texel = _vgsl_ce01ff94__equirect_uv(direction) * level_size - 0.5;
  let corner = floor(texel);
  let f = fract(texel);
  let uv = (corner + f * f * (3.0 - 2.0 * f) + 0.5) / level_size;
  return textureSampleLevel(env, env_samp, uv, lod).rgb;
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment.wgsl
// The deliberately sparse studio the prism reflects.
//
// It started as \`glass-fractal\`'s nine-panel baked cubemap, but this shot only
// needs three intentional surfaces: a dark back-left wall, a cool right key and
// a neutral strip below the prism. Defining them here keeps the environment editable
// in one WGSL file; \`environment-bake.wgsl\` rasterizes it once into the same 360\xB0 HDR
// texture layout used by the environment-map and transmission examples.
//
// The final line replays the round trip the asset used to perform \u2014 encode to
// gamma 2.2, decode as sRGB \u2014 so the values a reflection reads here are the values
// a reflection reads there, including the small mismatch between those two curves.
//
// The glass has no material roughness cone, but its pixel footprint can still
// select a prefiltered mip when a reflection compresses this map on screen.

     



/** A back-left wall, soft center fill and dominant right key. */


/**
 * How much of \`panel\` a ray heading in \`direction\` sees: a rectangle projected
 * onto the sphere, feathered at its border so its edge does not alias in a
 * mirror-smooth reflection.
 */


/** Rotates a reflection into the studio's frame. Copied from \`glass-fractal\`. */
 fn _vgsl_6c9670e1__rotateEnvironmentDirection(direction: vec3f, rotation: mat4x4f) -> vec3f {
  return normalize((rotation * vec4f(direction, 0.0)).xyz);
}

/** Radiance arriving from \`direction\`, in linear RGB. */
 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\previews\\y6ryhvw\\vendor\\vgpu-wgsl-std-0.6.0\\package\\src\\color\\index.wgsl


 

 

 

 

 

 

 

 

 

 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\glass\\ray-footprint.wgsl
/** A unit direction and its local change over one screen pixel. */
 struct _vgsl_a26b6487__RayDirection {
  value: vec3f,
  dx: vec3f,
  dy: vec3f,
}

fn _vgsl_a26b6487__normalizedRay(value: vec3f, dx: vec3f, dy: vec3f) -> _vgsl_a26b6487__RayDirection {
  let magnitude = length(value);
  let unit = value / magnitude;
  return _vgsl_a26b6487__RayDirection(
    unit,
    (dx - unit * dot(unit, dx)) / magnitude,
    (dy - unit * dot(unit, dy)) / magnitude,
  );
}

/** Differentiate reflection along this ray's interface, never across hit faces. */
 fn _vgsl_a26b6487__reflectRay(ray: _vgsl_a26b6487__RayDirection, normal: _vgsl_a26b6487__RayDirection) -> _vgsl_a26b6487__RayDirection {
  let facing = dot(ray.value, normal.value);
  let facingDx = dot(ray.dx, normal.value) + dot(ray.value, normal.dx);
  let facingDy = dot(ray.dy, normal.value) + dot(ray.value, normal.dy);
  return _vgsl_a26b6487__normalizedRay(
    reflect(ray.value, normal.value),
    ray.dx - 2.0 * (facingDx * normal.value + facing * normal.dx),
    ray.dy - 2.0 * (facingDy * normal.value + facing * normal.dy),
  );
}

/** Snell's law and its differential; a zero value marks total internal reflection. */
 fn _vgsl_a26b6487__refractRay(ray: _vgsl_a26b6487__RayDirection, normal: _vgsl_a26b6487__RayDirection, eta: f32) -> _vgsl_a26b6487__RayDirection {
  let facing = dot(ray.value, normal.value);
  let k = 1.0 - eta * eta * (1.0 - facing * facing);
  if (k < 0.0) {
    return _vgsl_a26b6487__RayDirection(vec3f(0.0), vec3f(0.0), vec3f(0.0));
  }
  let root = sqrt(k);
  let scale = eta * facing + root;
  // At the critical angle the footprint tends to infinity. Bound the divisor
  // for finite arithmetic; the environment sampler clamps the resulting LOD.
  let slope = eta + eta * eta * facing / max(root, 0.00001);
  let facingDx = dot(ray.dx, normal.value) + dot(ray.value, normal.dx);
  let facingDy = dot(ray.dy, normal.value) + dot(ray.value, normal.dy);
  return _vgsl_a26b6487__normalizedRay(
    eta * ray.value - scale * normal.value,
    eta * ray.dx - slope * facingDx * normal.value - scale * normal.dx,
    eta * ray.dy - slope * facingDy * normal.value - scale * normal.dy,
  );
}
`,reflection:{bindings:[{group:0,binding:0,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_134d3c10___vgsl_fe71c942__Glass"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_134d3c10___vgsl_fe71c942__Glass",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"environmentRotation",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"cameraPosition",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"absorption",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismA",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismB",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismC",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"environmentSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"frontZ",type:{kind:"scalar",name:"f32"}},{name:"backZ",type:{kind:"scalar",name:"f32"}},{name:"ior",type:{kind:"scalar",name:"f32"}},{name:"reflectionStrength",type:{kind:"scalar",name:"f32"}},{name:"environmentExposure",type:{kind:"scalar",name:"f32"}},{name:"environmentDebug",type:{kind:"scalar",name:"f32"}},{name:"environmentTexelAngle",type:{kind:"scalar",name:"f32"}},{name:"fresnelF0",type:{kind:"scalar",name:"f32"}},{name:"prismPlanes",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_134d3c10___vgsl_fe71c942__Glass"},align:16,size:304,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"environmentRotation",offset:64,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentRotation",mangledName:"environmentRotation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"environmentRotation[]",mangledName:"environmentRotation[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"cameraPosition",offset:128,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"cameraPosition",mangledName:"cameraPosition",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"absorption",offset:144,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"absorption",mangledName:"absorption",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismA",offset:160,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismA",mangledName:"prismA",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismB",offset:168,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismB",mangledName:"prismB",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismC",offset:176,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismC",mangledName:"prismC",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"environmentSize",offset:184,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentSize",mangledName:"environmentSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"frontZ",offset:192,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"frontZ",mangledName:"frontZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"backZ",offset:196,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"backZ",mangledName:"backZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ior",offset:200,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ior",mangledName:"ior",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"reflectionStrength",offset:204,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"reflectionStrength",mangledName:"reflectionStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentExposure",offset:208,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentExposure",mangledName:"environmentExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentDebug",offset:212,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentDebug",mangledName:"environmentDebug",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentTexelAngle",offset:216,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentTexelAngle",mangledName:"environmentTexelAngle",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"fresnelF0",offset:220,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"fresnelF0",mangledName:"fresnelF0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismPlanes",offset:224,align:16,size:80,type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},layout:{name:"prismPlanes",mangledName:"prismPlanes",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},align:16,size:80,stride:16,element:{name:"prismPlanes[]",mangledName:"prismPlanes[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16},runtimeSized:!1}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:304}}},{group:0,binding:1,name:"studioEnvironment",mangledName:"studioEnvironment",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"debugEnvironment",mangledName:"debugEnvironment",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:3,name:"environmentSampler",mangledName:"environmentSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}}],entryPoints:[{name:"vs_main",mangledName:"vs_main",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[{name:"position",location:0,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"normal",location:1,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]},{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_134d3c10__VertexOut",mangledName:"_vgsl_134d3c10___vgsl_134d3c10__VertexOut",members:[{name:"position",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"worldPosition",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"worldNormal",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]},{name:"_vgsl_134d3c10__SurfaceHit",mangledName:"_vgsl_134d3c10___vgsl_134d3c10__SurfaceHit",members:[{name:"distance",type:{kind:"scalar",name:"f32"}},{name:"outwardNormal",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"planeIndex",type:{kind:"scalar",name:"u32"}}]},{name:"_vgsl_134d3c10__ExitPath",mangledName:"_vgsl_134d3c10___vgsl_134d3c10__ExitPath",members:[{name:"position",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"direction",type:{kind:"identifier",name:"_vgsl_a26b6487__RayDirection",mangledName:"_vgsl_134d3c10___vgsl_a26b6487__RayDirection"}},{name:"incidentDirection",type:{kind:"identifier",name:"_vgsl_a26b6487__RayDirection",mangledName:"_vgsl_134d3c10___vgsl_a26b6487__RayDirection"}},{name:"inwardNormal",type:{kind:"identifier",name:"_vgsl_a26b6487__RayDirection",mangledName:"_vgsl_134d3c10___vgsl_a26b6487__RayDirection"}},{name:"escaped",type:{kind:"scalar",name:"u32"}},{name:"planeIndex",type:{kind:"scalar",name:"u32"}}]},{name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_134d3c10___vgsl_fe71c942__Glass",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"environmentRotation",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"cameraPosition",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"absorption",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismA",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismB",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismC",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"environmentSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"frontZ",type:{kind:"scalar",name:"f32"}},{name:"backZ",type:{kind:"scalar",name:"f32"}},{name:"ior",type:{kind:"scalar",name:"f32"}},{name:"reflectionStrength",type:{kind:"scalar",name:"f32"}},{name:"environmentExposure",type:{kind:"scalar",name:"f32"}},{name:"environmentDebug",type:{kind:"scalar",name:"f32"}},{name:"environmentTexelAngle",type:{kind:"scalar",name:"f32"}},{name:"fresnelF0",type:{kind:"scalar",name:"f32"}},{name:"prismPlanes",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"}}]},{name:"_vgsl_a26b6487__RayDirection",mangledName:"_vgsl_134d3c10___vgsl_a26b6487__RayDirection",members:[{name:"value",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"dx",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"dy",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_134d3c10___vgsl_fe71c942__Glass"},align:16,size:304,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"environmentRotation",offset:64,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentRotation",mangledName:"environmentRotation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"environmentRotation[]",mangledName:"environmentRotation[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"cameraPosition",offset:128,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"cameraPosition",mangledName:"cameraPosition",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"absorption",offset:144,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"absorption",mangledName:"absorption",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismA",offset:160,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismA",mangledName:"prismA",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismB",offset:168,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismB",mangledName:"prismB",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismC",offset:176,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismC",mangledName:"prismC",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"environmentSize",offset:184,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentSize",mangledName:"environmentSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"frontZ",offset:192,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"frontZ",mangledName:"frontZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"backZ",offset:196,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"backZ",mangledName:"backZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ior",offset:200,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ior",mangledName:"ior",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"reflectionStrength",offset:204,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"reflectionStrength",mangledName:"reflectionStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentExposure",offset:208,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentExposure",mangledName:"environmentExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentDebug",offset:212,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentDebug",mangledName:"environmentDebug",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentTexelAngle",offset:216,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentTexelAngle",mangledName:"environmentTexelAngle",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"fresnelF0",offset:220,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"fresnelF0",mangledName:"fresnelF0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismPlanes",offset:224,align:16,size:80,type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},layout:{name:"prismPlanes",mangledName:"prismPlanes",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},align:16,size:80,stride:16,element:{name:"prismPlanes[]",mangledName:"prismPlanes[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16},runtimeSized:!1}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:c6d58c09ff8779f7",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"glassEnvironment",resolvedName:"_vgsl_fe71c942__glassEnvironment",parameterNames:["direction","params","studioEnvironment","debugEnvironment","environmentSampler","lod"]},{name:"dielectricFresnel",resolvedName:"_vgsl_fe71c942__dielectricFresnel",parameterNames:["f0","facing"]},{name:"equirect_uv",resolvedName:"_vgsl_ce01ff94__equirect_uv",parameterNames:["direction"]},{name:"env_lod",resolvedName:"_vgsl_ce01ff94__env_lod",parameterNames:["cone","ddx","ddy","texel_angle"]},{name:"sample_env",resolvedName:"_vgsl_ce01ff94__sample_env",parameterNames:["env","env_samp","direction","lod","size"]},{name:"rotateEnvironmentDirection",resolvedName:"_vgsl_6c9670e1__rotateEnvironmentDirection",parameterNames:["direction","rotation"]},{name:"reflectRay",resolvedName:"_vgsl_a26b6487__reflectRay",parameterNames:["ray","normal"]},{name:"refractRay",resolvedName:"_vgsl_a26b6487__refractRay",parameterNames:["ray","normal","eta"]}]})});var Tk,Nf,Hv=w(()=>{Tk=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Tk),e),Nf=Tk({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\glass\\glass.wgsl
// Outer/front interface of the prism, based on \`glass-fractal\`'s
// \`hero-glass-transmission.wgsl\`.
//
// The material keeps that shader's dielectric response: one refracted scene
// lookup, one studio reflection, Beer-Lambert absorption over the distance
// travelled inside the solid, a thin-film tint that grows towards grazing
// angles, and an additive HDR highlight so a bright studio panel keeps its shape
// on a low-IOR frontal face. Geometric antialiasing belongs to the 4x MSAA target.
//
// Two things had to change, and both are simplifications. That example's glass is
// a shell around a fractal, so it approximates the interior with a nested
// tetrahedron and samples at the shell gap; this one is solid, so the refracted
// ray is followed to the face it actually leaves through \u2014 the intersection of
// the same three edges the CPU ray bundle refracts through, capped front and back.
// Environment reads use the same equirectangular texture path as the repository's
// environment-map and transmission examples.
//
// \`sceneTexture\` contains external light, the transparent back-side interface
// and internal light. The front shader follows air -> glass only as far as the
// first inner face and samples that resolved background there. The back-side
// material already owns glass -> air and TIR; tracing them again here would bend
// the same image twice.

 
  
  
  
  
  

/**
 * Returned instead of a distance when a plane cannot be the one a ray leaves
 * through. Large enough that \`min\` never picks it and the caller's \`< 10.0\` test
 * \u2014 the prism is under a unit across, so a real exit is always well inside that \u2014
 * reads it as a miss.
 */
const _vgsl_274e6f16__NO_EXIT: f32 = 100000.0;

@group(0) @binding(0) var<uniform> params: _vgsl_fe71c942__Glass;
@group(0) @binding(1) var sceneTexture: texture_2d<f32>;
@group(0) @binding(2) var sceneSampler: sampler;
@group(0) @binding(3) var studioEnvironment: texture_2d<f32>;
@group(0) @binding(4) var debugEnvironment: texture_2d<f32>;
@group(0) @binding(5) var environmentSampler: sampler;

struct _vgsl_274e6f16__VertexOut {
  @builtin(position) position: vec4f,
  @location(0) worldPosition: vec3f,
  @location(1) worldNormal: vec3f,
};

struct _vgsl_274e6f16__SurfaceHit {
  distance: f32,
  outwardNormal: vec3f,
};

struct _vgsl_274e6f16__InteriorHit {
  position: vec3f,
  distance: f32,
  valid: u32,
};

/** The mesh is built in world coordinates, so there is no model matrix to apply. */
@vertex
fn vs_main(@location(0) position: vec3f, @location(1) normal: vec3f) -> _vgsl_274e6f16__VertexOut {
  var out: _vgsl_274e6f16__VertexOut;
  out.position = params.viewProjection * vec4f(position, 1.0);
  out.worldPosition = position;
  out.worldNormal = normal;
  return out;
}

const _vgsl_274e6f16__SURFACE_EPSILON: f32 = 0.0002;

/** Distance to one outward plane \`dot(plane.xyz, p) = plane.w\`, or \`NO_EXIT\`. */
fn _vgsl_274e6f16__planeExitDistance(origin: vec3f, direction: vec3f, plane: vec4f) -> f32 {
  let denominator = dot(plane.xyz, direction);
  if (denominator <= 0.00001) { return _vgsl_274e6f16__NO_EXIT; }
  let distance = (plane.w - dot(plane.xyz, origin)) / denominator;
  return select(_vgsl_274e6f16__NO_EXIT, distance, distance > 0.0001);
}

/**
 * How far a ray inside the glass travels before it leaves.
 *
 * The prism is convex, so this is the nearest of its five bounding planes: three
 * from the cross-section's edges, rotated outward by the same rule \`optics.ts\`
 * uses, and the two caps the extrusion added.
 */
fn _vgsl_274e6f16__nextSurface(origin: vec3f, direction: vec3f) -> _vgsl_274e6f16__SurfaceHit {
  // Keep the old front -> back -> side comparison order. At a geometric tie,
  // strict \`<\` therefore selects the same surface as the previous derivation.
  let frontPlane = params.prismPlanes[3];
  let backPlane = params.prismPlanes[4];
  let frontDistance = _vgsl_274e6f16__planeExitDistance(origin, direction, frontPlane);
  let backDistance = _vgsl_274e6f16__planeExitDistance(origin, direction, backPlane);
  var nearest = frontDistance;
  var outwardNormal = frontPlane.xyz;
  if (backDistance < nearest) {
    nearest = backDistance;
    outwardNormal = backPlane.xyz;
  }
  for (var index = 0u; index < 3u; index = index + 1u) {
    let plane = params.prismPlanes[index];
    let distance = _vgsl_274e6f16__planeExitDistance(origin, direction, plane);
    if (distance < nearest) {
      nearest = distance;
      outwardNormal = plane.xyz;
    }
  }
  return _vgsl_274e6f16__SurfaceHit(nearest, outwardNormal);
}

fn _vgsl_274e6f16__traceInteriorHit(
  entryPosition: vec3f,
  insideDirection: vec3f,
) -> _vgsl_274e6f16__InteriorHit {
  let shiftedPosition = entryPosition + insideDirection * _vgsl_274e6f16__SURFACE_EPSILON;
  let hit = _vgsl_274e6f16__nextSurface(shiftedPosition, insideDirection);
  let valid = hit.distance < 10.0;
  let distance = select(0.0, hit.distance, valid);
  return _vgsl_274e6f16__InteriorHit(
    shiftedPosition + insideDirection * distance,
    distance,
    select(0u, 1u, valid),
  );
}

fn _vgsl_274e6f16__sampleEnvironment(direction: vec3f) -> vec3f {
  return _vgsl_fe71c942__glassEnvironment(
    direction,
    params,
    studioEnvironment,
    debugEnvironment,
    environmentSampler,
    _vgsl_fe71c942__glassEnvironmentLod(direction, params),
  );
}

fn _vgsl_274e6f16__projectToUv(point: vec3f) -> vec2f {
  let clip = params.viewProjection * vec4f(point, 1.0);
  let ndc = clip.xy / max(clip.w, 0.00001);
  return vec2f(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5);
}

fn _vgsl_274e6f16__sampleBackground(uv: vec2f) -> vec3f {
  let resolution = max(vec2f(textureDimensions(sceneTexture)), vec2f(1.0));
  let halfTexel = 0.5 / resolution;
  let safeUv = clamp(uv, halfTexel, vec2f(1.0) - halfTexel);
  return textureSampleLevel(sceneTexture, sceneSampler, safeUv, 0.0).rgb;
}

@fragment
fn fs_main(in: _vgsl_274e6f16__VertexOut) -> @location(0) vec4f {
  let normal = normalize(in.worldNormal);
  let view = normalize(params.cameraPosition - in.worldPosition);
  let incident = -view;
  let facing = clamp(dot(view, normal), 0.0, 1.0);
  let reflectedEnvironment = _vgsl_274e6f16__sampleEnvironment(reflect(incident, normal));
  let fresnel = _vgsl_fe71c942__dielectricFresnel(params.fresnelF0, facing);
  let insideDirection = normalize(refract(incident, normal, 1.0 / params.ior));
  let interiorHit = _vgsl_274e6f16__traceInteriorHit(
    in.worldPosition,
    insideDirection,
  );
  let resolution = max(vec2f(textureDimensions(sceneTexture)), vec2f(1.0));
  let originalUv = in.position.xy / resolution;
  let refractedUv = select(
    originalUv,
    _vgsl_274e6f16__projectToUv(interiorHit.position),
    interiorHit.valid != 0u,
  );
  let background = _vgsl_274e6f16__sampleBackground(refractedUv);
  let transmittance = exp(-params.absorption * interiorHit.distance);
  let transmitted = select(
    vec3f(0.0),
    background * transmittance,
    interiorHit.valid != 0u,
  );
  let reflected = reflectedEnvironment * params.reflectionStrength;
  let grazingWeight = pow(1.0 - facing, 1.5);

  // Bright studio panels need a visible footprint even on a low-IOR frontal
  // face. Reuse the environment sample to isolate them; the darker room stays
  // governed by physical Fresnel.
  let environmentLuminance = dot(reflectedEnvironment, vec3f(0.2126, 0.7152, 0.0722));
  let studioPanelMask = smoothstep(0.5, 0.82, environmentLuminance);
  let physicalGlass = transmitted * (1.0 - fresnel) + reflected * fresnel;

  // An energy-conserving mix alone can make a white panel disappear when the
  // transmitted scene is also bright. Add the isolated panel in linear HDR so
  // its radiance survives until the final ACES pass, without another environment
  // sample or making the whole shell opaque.
  let studioPanelStrength = studioPanelMask
    * clamp(params.reflectionStrength * 0.4, 0.0, 0.7)
    * (0.65 + 0.35 * grazingWeight);
  let studioPanelHighlight = max(reflected * studioPanelStrength, vec3f(0.0));
  let finalGlass = max(physicalGlass, vec3f(0.0)) + studioPanelHighlight;
  return vec4f(finalGlass, 1.0);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\glass\\glass-common.wgsl
// Uniform layout and optical helpers shared by the two glass interfaces.

      
     

 struct _vgsl_fe71c942__Glass {
  viewProjection: mat4x4f,
  environmentRotation: mat4x4f,
  cameraPosition: vec3f,
  /** Beer-Lambert absorption per scene unit, in linear RGB. */
  absorption: vec3f,
  /** The cross-section, wound counter-clockwise, as \`types.ts\` derives it. */
  prismA: vec2f,
  prismB: vec2f,
  prismC: vec2f,
  environmentSize: vec2f,
  frontZ: f32,
  backZ: f32,
  ior: f32,
  reflectionStrength: f32,
  environmentExposure: f32,
  environmentDebug: f32,
  environmentTexelAngle: f32,
  /** Schlick reflectance at normal incidence, derived from \`ior\` on the CPU. */
  fresnelF0: f32,
  /** AB, BC, CA, front and back as \`(normal, offset)\`. */
  prismPlanes: array<vec4f, 5>,
}

 fn _vgsl_fe71c942__glassEnvironment(
  direction: vec3f,
  params: _vgsl_fe71c942__Glass,
  studioEnvironment: texture_2d<f32>,
  debugEnvironment: texture_2d<f32>,
  environmentSampler: sampler,
  lod: f32,
) -> vec3f {
  let rotatedDirection = _vgsl_6c9670e1__rotateEnvironmentDirection(
    direction,
    params.environmentRotation,
  );
  let maxLod = f32(textureNumLevels(studioEnvironment) - 1u);
  let safeLod = clamp(lod, 0.0, maxLod);
  if (params.environmentDebug > 0.5) {
    return _vgsl_ce01ff94__sample_env(
      debugEnvironment,
      environmentSampler,
      rotatedDirection,
      safeLod,
      params.environmentSize,
    ) * params.environmentExposure;
  }
  return _vgsl_ce01ff94__sample_env(
    studioEnvironment,
    environmentSampler,
    rotatedDirection,
    safeLod,
    params.environmentSize,
  ) * params.environmentExposure;
}

 fn _vgsl_fe71c942__glassEnvironmentLod(direction: vec3f, params: _vgsl_fe71c942__Glass) -> f32 {
  return _vgsl_ce01ff94__env_lod(
    0.0,
    dpdx(direction),
    dpdy(direction),
    params.environmentTexelAngle,
  );
}

 fn _vgsl_fe71c942__dielectricFresnel(f0: f32, facing: f32) -> f32 {
  let oneMinusFacing = 1.0 - clamp(facing, 0.0, 1.0);
  let squared = oneMinusFacing * oneMinusFacing;
  let fifth = squared * squared * oneMinusFacing;
  return f0 + (1.0 - f0) * fifth;
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment-map-common.wgsl
const _vgsl_ce01ff94__PI: f32 = 3.141592653589793;

// Copied from the environment-map and transmission examples. Texture v=0 is
// the zenith and v=1 the nadir, so the direction-to-texture Y convention stays
// explicit and shared by every reflection/refraction path.
 fn _vgsl_ce01ff94__equirect_uv(direction: vec3f) -> vec2f {
  let d = normalize(direction);
  return vec2f(
    atan2(d.z, d.x) / (2.0 * _vgsl_ce01ff94__PI) + 0.5,
    acos(clamp(d.y, -1.0, 1.0)) / _vgsl_ce01ff94__PI,
  );
}

 

/** Selects the prefiltered level matching the direction's angular footprint. */
 fn _vgsl_ce01ff94__env_lod(
  cone: f32,
  ddx: vec3f,
  ddy: vec3f,
  texel_angle: f32,
) -> f32 {
  let footprint = max(length(ddx), length(ddy));
  return max(log2(max(cone, footprint) / texel_angle), 0.0);
}

/**
 * One texture fetch with the examples' smooth reconstruction. \`size\` is level
 * zero's extent and \`lod\` may be fractional for trilinear mip blending.
 */
 fn _vgsl_ce01ff94__sample_env(
  env: texture_2d<f32>,
  env_samp: sampler,
  direction: vec3f,
  lod: f32,
  size: vec2f,
) -> vec3f {
  let level_size = max(size / exp2(lod), vec2f(2.0));
  let texel = _vgsl_ce01ff94__equirect_uv(direction) * level_size - 0.5;
  let corner = floor(texel);
  let f = fract(texel);
  let uv = (corner + f * f * (3.0 - 2.0 * f) + 0.5) / level_size;
  return textureSampleLevel(env, env_samp, uv, lod).rgb;
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment.wgsl
// The deliberately sparse studio the prism reflects.
//
// It started as \`glass-fractal\`'s nine-panel baked cubemap, but this shot only
// needs three intentional surfaces: a dark back-left wall, a cool right key and
// a neutral strip below the prism. Defining them here keeps the environment editable
// in one WGSL file; \`environment-bake.wgsl\` rasterizes it once into the same 360\xB0 HDR
// texture layout used by the environment-map and transmission examples.
//
// The final line replays the round trip the asset used to perform \u2014 encode to
// gamma 2.2, decode as sRGB \u2014 so the values a reflection reads here are the values
// a reflection reads there, including the small mismatch between those two curves.
//
// The glass has no material roughness cone, but its pixel footprint can still
// select a prefiltered mip when a reflection compresses this map on screen.

     



/** A back-left wall, soft center fill and dominant right key. */


/**
 * How much of \`panel\` a ray heading in \`direction\` sees: a rectangle projected
 * onto the sphere, feathered at its border so its edge does not alias in a
 * mirror-smooth reflection.
 */


/** Rotates a reflection into the studio's frame. Copied from \`glass-fractal\`. */
 fn _vgsl_6c9670e1__rotateEnvironmentDirection(direction: vec3f, rotation: mat4x4f) -> vec3f {
  return normalize((rotation * vec4f(direction, 0.0)).xyz);
}

/** Radiance arriving from \`direction\`, in linear RGB. */
 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\previews\\y6ryhvw\\vendor\\vgpu-wgsl-std-0.6.0\\package\\src\\color\\index.wgsl


 

 

 

 

 

 

 

 

 

 
`,reflection:{bindings:[{group:0,binding:0,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_274e6f16___vgsl_fe71c942__Glass"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_274e6f16___vgsl_fe71c942__Glass",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"environmentRotation",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"cameraPosition",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"absorption",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismA",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismB",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismC",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"environmentSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"frontZ",type:{kind:"scalar",name:"f32"}},{name:"backZ",type:{kind:"scalar",name:"f32"}},{name:"ior",type:{kind:"scalar",name:"f32"}},{name:"reflectionStrength",type:{kind:"scalar",name:"f32"}},{name:"environmentExposure",type:{kind:"scalar",name:"f32"}},{name:"environmentDebug",type:{kind:"scalar",name:"f32"}},{name:"environmentTexelAngle",type:{kind:"scalar",name:"f32"}},{name:"fresnelF0",type:{kind:"scalar",name:"f32"}},{name:"prismPlanes",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_274e6f16___vgsl_fe71c942__Glass"},align:16,size:304,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"environmentRotation",offset:64,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentRotation",mangledName:"environmentRotation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"environmentRotation[]",mangledName:"environmentRotation[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"cameraPosition",offset:128,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"cameraPosition",mangledName:"cameraPosition",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"absorption",offset:144,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"absorption",mangledName:"absorption",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismA",offset:160,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismA",mangledName:"prismA",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismB",offset:168,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismB",mangledName:"prismB",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismC",offset:176,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismC",mangledName:"prismC",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"environmentSize",offset:184,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentSize",mangledName:"environmentSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"frontZ",offset:192,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"frontZ",mangledName:"frontZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"backZ",offset:196,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"backZ",mangledName:"backZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ior",offset:200,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ior",mangledName:"ior",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"reflectionStrength",offset:204,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"reflectionStrength",mangledName:"reflectionStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentExposure",offset:208,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentExposure",mangledName:"environmentExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentDebug",offset:212,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentDebug",mangledName:"environmentDebug",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentTexelAngle",offset:216,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentTexelAngle",mangledName:"environmentTexelAngle",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"fresnelF0",offset:220,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"fresnelF0",mangledName:"fresnelF0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismPlanes",offset:224,align:16,size:80,type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},layout:{name:"prismPlanes",mangledName:"prismPlanes",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},align:16,size:80,stride:16,element:{name:"prismPlanes[]",mangledName:"prismPlanes[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16},runtimeSized:!1}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:304}}},{group:0,binding:1,name:"sceneTexture",mangledName:"sceneTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"sceneSampler",mangledName:"sceneSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}},{group:0,binding:3,name:"studioEnvironment",mangledName:"studioEnvironment",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:4,name:"debugEnvironment",mangledName:"debugEnvironment",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:5,name:"environmentSampler",mangledName:"environmentSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}}],entryPoints:[{name:"vs_main",mangledName:"vs_main",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[{name:"position",location:0,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"normal",location:1,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]},{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3},{group:0,binding:4},{group:0,binding:5}],samplingPairs:[{texture:{group:0,binding:4},sampler:{group:0,binding:5},mode:"filtering"},{texture:{group:0,binding:3},sampler:{group:0,binding:5},mode:"filtering"},{texture:{group:0,binding:1},sampler:{group:0,binding:2},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_274e6f16__VertexOut",mangledName:"_vgsl_274e6f16___vgsl_274e6f16__VertexOut",members:[{name:"position",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"worldPosition",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"worldNormal",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]},{name:"_vgsl_274e6f16__SurfaceHit",mangledName:"_vgsl_274e6f16___vgsl_274e6f16__SurfaceHit",members:[{name:"distance",type:{kind:"scalar",name:"f32"}},{name:"outwardNormal",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]},{name:"_vgsl_274e6f16__InteriorHit",mangledName:"_vgsl_274e6f16___vgsl_274e6f16__InteriorHit",members:[{name:"position",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"distance",type:{kind:"scalar",name:"f32"}},{name:"valid",type:{kind:"scalar",name:"u32"}}]},{name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_274e6f16___vgsl_fe71c942__Glass",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"environmentRotation",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"cameraPosition",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"absorption",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismA",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismB",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismC",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"environmentSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"frontZ",type:{kind:"scalar",name:"f32"}},{name:"backZ",type:{kind:"scalar",name:"f32"}},{name:"ior",type:{kind:"scalar",name:"f32"}},{name:"reflectionStrength",type:{kind:"scalar",name:"f32"}},{name:"environmentExposure",type:{kind:"scalar",name:"f32"}},{name:"environmentDebug",type:{kind:"scalar",name:"f32"}},{name:"environmentTexelAngle",type:{kind:"scalar",name:"f32"}},{name:"fresnelF0",type:{kind:"scalar",name:"f32"}},{name:"prismPlanes",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_274e6f16___vgsl_fe71c942__Glass"},align:16,size:304,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"environmentRotation",offset:64,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentRotation",mangledName:"environmentRotation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"environmentRotation[]",mangledName:"environmentRotation[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"cameraPosition",offset:128,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"cameraPosition",mangledName:"cameraPosition",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"absorption",offset:144,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"absorption",mangledName:"absorption",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismA",offset:160,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismA",mangledName:"prismA",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismB",offset:168,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismB",mangledName:"prismB",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismC",offset:176,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismC",mangledName:"prismC",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"environmentSize",offset:184,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentSize",mangledName:"environmentSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"frontZ",offset:192,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"frontZ",mangledName:"frontZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"backZ",offset:196,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"backZ",mangledName:"backZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ior",offset:200,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ior",mangledName:"ior",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"reflectionStrength",offset:204,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"reflectionStrength",mangledName:"reflectionStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentExposure",offset:208,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentExposure",mangledName:"environmentExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentDebug",offset:212,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentDebug",mangledName:"environmentDebug",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentTexelAngle",offset:216,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentTexelAngle",mangledName:"environmentTexelAngle",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"fresnelF0",offset:220,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"fresnelF0",mangledName:"fresnelF0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismPlanes",offset:224,align:16,size:80,type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},layout:{name:"prismPlanes",mangledName:"prismPlanes",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},align:16,size:80,stride:16,element:{name:"prismPlanes[]",mangledName:"prismPlanes[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16},runtimeSized:!1}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:d7d27948807d9c3b",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"glassEnvironment",resolvedName:"_vgsl_fe71c942__glassEnvironment",parameterNames:["direction","params","studioEnvironment","debugEnvironment","environmentSampler","lod"]},{name:"glassEnvironmentLod",resolvedName:"_vgsl_fe71c942__glassEnvironmentLod",parameterNames:["direction","params"]},{name:"dielectricFresnel",resolvedName:"_vgsl_fe71c942__dielectricFresnel",parameterNames:["f0","facing"]},{name:"equirect_uv",resolvedName:"_vgsl_ce01ff94__equirect_uv",parameterNames:["direction"]},{name:"env_lod",resolvedName:"_vgsl_ce01ff94__env_lod",parameterNames:["cone","ddx","ddy","texel_angle"]},{name:"sample_env",resolvedName:"_vgsl_ce01ff94__sample_env",parameterNames:["env","env_samp","direction","lod","size"]},{name:"rotateEnvironmentDirection",resolvedName:"_vgsl_6c9670e1__rotateEnvironmentDirection",parameterNames:["direction","rotation"]}]})});var Ak,Bf,$v=w(()=>{Ak=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Ak),e),Bf=Ak({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\spectral\\light-wireframe.wgsl
// Triangle topology of the generated light sheet. Every six vertices are one
// quad split into two triangles, so the diagonal is intentionally visible.

     

@group(0) @binding(0) var<uniform> scene: _vgsl_0beb90f3__Scene;

struct _vgsl_afc4949f__VertexOut {
  @builtin(position) position: vec4f,
  @location(0) barycentric: vec3f,
  @location(1) @interpolate(flat, either) quadIndex: u32,
};

@vertex
fn vs_main(
  @builtin(vertex_index) index: u32,
  @location(0) position: vec2f,
) -> _vgsl_afc4949f__VertexOut {
  var corners = array<vec3f, 3>(
    vec3f(1.0, 0.0, 0.0),
    vec3f(0.0, 1.0, 0.0),
    vec3f(0.0, 0.0, 1.0),
  );
  var out: _vgsl_afc4949f__VertexOut;
  out.position = scene.viewProjection * vec4f(position, scene.lightPlaneZ, 1.0);
  out.barycentric = corners[index % 3u];
  out.quadIndex = index / 6u;
  return out;
}

@fragment
fn fs_main(in: _vgsl_afc4949f__VertexOut) -> @location(0) vec4f {
  if in.quadIndex >= scene.lightWhiteQuads {
    let spectralQuad = in.quadIndex - scene.lightWhiteQuads;
    if spectralQuad < scene.lightInternalQuads {
      let ray = spectralQuad / scene.lightInternalSegments;
      let wavelength = ray / scene.lightBeamSlices;
      let profile = ray % scene.lightBeamSlices;
      let wavelengthStride = max(1u, scene.lightSpectralSamples / 16u);
      let profileStride = max(1u, scene.lightBeamSlices / 4u);
      if wavelength % wavelengthStride != 0u || profile % profileStride != 0u {
        discard;
      }
    } else {
      let outgoingCell = spectralQuad - scene.lightInternalQuads;
      let interval = outgoingCell / scene.lightBeamSlices;
      let profile = outgoingCell % scene.lightBeamSlices;
      let wavelengthStride = max(1u, scene.lightSpectralSamples / 16u);
      let profileStride = max(1u, scene.lightBeamSlices / 4u);
      if interval % wavelengthStride != 0u || profile % profileStride != 0u {
        discard;
      }
    }
  }
  let closest = min(in.barycentric.x, min(in.barycentric.y, in.barycentric.z));
  let pixel = max(fwidth(closest), 1e-5);
  let line = 1.0 - smoothstep(pixel * 0.7, pixel * 1.7, closest);
  let alpha = line * 0.72;
  return vec4f(vec3f(0.08, 0.42, 0.46) * alpha, alpha);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\scene\\scene.wgsl
// Uniforms shared by the wall and deterministic light-ribbon passes.

 struct _vgsl_0beb90f3__Scene {
  viewProjection: mat4x4f,
  wallHalfExtent: vec2f,
  /** XY direction in which the white beam travels toward the prism. */
  inputBeamDirection: vec2f,
  /** User-selected sRGB wall color; the wall pass linearizes it before lighting. */
  wallColor: vec3f,
  /** 1 shows only the generated light over black. */
  causticOnly: u32,
  /** World-space depth of the emissive sheet between the glass interfaces. */
  lightPlaneZ: f32,
  /** Fixed layout metadata used to decimate the debug wireframe. */
  lightWhiteQuads: u32,
  lightBeamSlices: u32,
  lightSpectralSamples: u32,
  lightInternalQuads: u32,
  lightInternalSegments: u32,
  /** User-controlled lateral and outgoing-distance falloff strengths. */
  lightOpacity: f32,
  lightEdgeFalloff: f32,
  rainbowFalloffRate: f32,
  rainbowFalloffPower: f32,
  /** Initial reveal aperture shared by white, internal, and spectral beams. */
  beamWidthReveal: f32,
}

/** Maps top-origin texture coordinates to the wall plane in world space. */
 
`,reflection:{bindings:[{group:0,binding:0,name:"scene",mangledName:"scene",type:{kind:"identifier",name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_afc4949f___vgsl_0beb90f3__Scene"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_afc4949f___vgsl_0beb90f3__Scene",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"inputBeamDirection",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"causticOnly",type:{kind:"scalar",name:"u32"}},{name:"lightPlaneZ",type:{kind:"scalar",name:"f32"}},{name:"lightWhiteQuads",type:{kind:"scalar",name:"u32"}},{name:"lightBeamSlices",type:{kind:"scalar",name:"u32"}},{name:"lightSpectralSamples",type:{kind:"scalar",name:"u32"}},{name:"lightInternalQuads",type:{kind:"scalar",name:"u32"}},{name:"lightInternalSegments",type:{kind:"scalar",name:"u32"}},{name:"lightOpacity",type:{kind:"scalar",name:"f32"}},{name:"lightEdgeFalloff",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffRate",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffPower",type:{kind:"scalar",name:"f32"}},{name:"beamWidthReveal",type:{kind:"scalar",name:"f32"}}]},layout:{name:"scene",mangledName:"scene",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_afc4949f___vgsl_0beb90f3__Scene"},align:16,size:144,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"inputBeamDirection",offset:72,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"inputBeamDirection",mangledName:"inputBeamDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"causticOnly",offset:92,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"causticOnly",mangledName:"causticOnly",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightPlaneZ",offset:96,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightPlaneZ",mangledName:"lightPlaneZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightWhiteQuads",offset:100,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightWhiteQuads",mangledName:"lightWhiteQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightBeamSlices",offset:104,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightBeamSlices",mangledName:"lightBeamSlices",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightSpectralSamples",offset:108,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightSpectralSamples",mangledName:"lightSpectralSamples",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalQuads",offset:112,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalQuads",mangledName:"lightInternalQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalSegments",offset:116,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalSegments",mangledName:"lightInternalSegments",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightOpacity",offset:120,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightOpacity",mangledName:"lightOpacity",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightEdgeFalloff",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightEdgeFalloff",mangledName:"lightEdgeFalloff",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffRate",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffRate",mangledName:"rainbowFalloffRate",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffPower",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffPower",mangledName:"rainbowFalloffPower",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"beamWidthReveal",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"beamWidthReveal",mangledName:"beamWidthReveal",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:144}}}],entryPoints:[{name:"vs_main",mangledName:"vs_main",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[{name:"position",location:0,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}}]},{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_afc4949f__VertexOut",mangledName:"_vgsl_afc4949f___vgsl_afc4949f__VertexOut",members:[{name:"position",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"barycentric",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"quadIndex",type:{kind:"scalar",name:"u32"}}]},{name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_afc4949f___vgsl_0beb90f3__Scene",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"inputBeamDirection",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"causticOnly",type:{kind:"scalar",name:"u32"}},{name:"lightPlaneZ",type:{kind:"scalar",name:"f32"}},{name:"lightWhiteQuads",type:{kind:"scalar",name:"u32"}},{name:"lightBeamSlices",type:{kind:"scalar",name:"u32"}},{name:"lightSpectralSamples",type:{kind:"scalar",name:"u32"}},{name:"lightInternalQuads",type:{kind:"scalar",name:"u32"}},{name:"lightInternalSegments",type:{kind:"scalar",name:"u32"}},{name:"lightOpacity",type:{kind:"scalar",name:"f32"}},{name:"lightEdgeFalloff",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffRate",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffPower",type:{kind:"scalar",name:"f32"}},{name:"beamWidthReveal",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"scene",mangledName:"scene",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_afc4949f___vgsl_0beb90f3__Scene"},align:16,size:144,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"inputBeamDirection",offset:72,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"inputBeamDirection",mangledName:"inputBeamDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"causticOnly",offset:92,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"causticOnly",mangledName:"causticOnly",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightPlaneZ",offset:96,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightPlaneZ",mangledName:"lightPlaneZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightWhiteQuads",offset:100,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightWhiteQuads",mangledName:"lightWhiteQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightBeamSlices",offset:104,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightBeamSlices",mangledName:"lightBeamSlices",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightSpectralSamples",offset:108,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightSpectralSamples",mangledName:"lightSpectralSamples",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalQuads",offset:112,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalQuads",mangledName:"lightInternalQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalSegments",offset:116,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalSegments",mangledName:"lightInternalSegments",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightOpacity",offset:120,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightOpacity",mangledName:"lightOpacity",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightEdgeFalloff",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightEdgeFalloff",mangledName:"lightEdgeFalloff",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffRate",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffRate",mangledName:"rainbowFalloffRate",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffPower",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffPower",mangledName:"rainbowFalloffPower",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"beamWidthReveal",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"beamWidthReveal",mangledName:"beamWidthReveal",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:5017f1581edf3ac1",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});var Dk,Ff,Wv=w(()=>{Dk=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Dk),e),Ff=Dk({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\caustic\\caustic.wgsl
struct _vgsl_b27b1c75__CausticParams {
  strength: f32,
  coverage: f32,
  farDesaturation: f32,
  farBrightness: f32,
  travelScale: f32,
  falloffRateScale: f32,
  falloffPowerScale: f32,
  materialWorldScale: f32,
  normalStrength: f32,
  microNormalFrequency: f32,
  microNormalStrength: f32,
  normalInfluence: f32,
  normalElevation: f32,
}

@group(0) @binding(0) var<uniform> scene: _vgsl_0beb90f3__Scene;
@group(0) @binding(1) var<uniform> caustic: _vgsl_b27b1c75__CausticParams;
@group(0) @binding(2) var causticProfile: texture_2d<f32>;
@group(0) @binding(3) var causticSampler: sampler;
@group(0) @binding(4) var wallMaterial: texture_2d<f32>;

struct _vgsl_b27b1c75__VertexOut {
  @builtin(position) position: vec4f,
  @location(0) color: vec3f,
  @location(1) profile: f32,
  @location(2) intensity: f32,
  @location(3) travel: f32,
  @location(4) wavelength: f32,
  @location(5) worldPosition: vec2f,
  @location(6) revealProfile: f32,
};

@vertex
fn vs_main(
  @builtin(vertex_index) vertexIndex: u32,
  @location(0) position: vec2f,
  @location(3) rawIntensity: f32,
) -> _vgsl_b27b1c75__VertexOut {
  var out: _vgsl_b27b1c75__VertexOut;
  // One continuous physical cross-section must keep one depth. Putting the
  // exterior rays on the wall and the interior rays inside the glass makes the
  // shared entry/exit vertices project to different pixels under perspective.
  out.position = scene.viewProjection * vec4f(position, scene.lightPlaneZ, 1.0);
  let metadata = _vgsl_e29a4fab__decodeLightVertex(
    vertexIndex,
    scene.lightWhiteQuads,
    scene.lightBeamSlices,
    scene.lightInternalQuads,
    scene.lightInternalSegments,
  );
  out.color = vec3f(1.0);
  out.wavelength = -1.0;
  // Empty quads carry a negative intensity sentinel and never fetch the LUT.
  if metadata.white == 0u && rawIntensity >= 0.0 {
    let spectral = _vgsl_f306c6c0__spectralSampleAt(
      metadata.spectralIndex,
      scene.lightSpectralSamples,
    );
    out.color = spectral.rgb;
    out.wavelength = spectral.a;
  }
  out.profile = metadata.profile;
  out.intensity = max(rawIntensity, 0.0);
  out.travel = metadata.travel;
  out.worldPosition = position;
  out.revealProfile = metadata.revealProfile;
  return out;
}

fn _vgsl_b27b1c75__wallNormalResponse(in: _vgsl_b27b1c75__VertexOut) -> f32 {
  // Derivatives must be evaluated uniformly. Explicit-LOD samples below can
  // then stay inside the exterior-only branch without sampling the dense
  // internal spectral mesh.
  let normalLod = _vgsl_a5e8022c__wallNormalTextureLod(
    in.worldPosition,
    caustic.materialWorldScale,
    wallMaterial,
  );
  let travelGradient = vec2f(dpdx(in.travel), dpdy(in.travel));
  let worldPositionDx = dpdx(in.worldPosition);
  let worldPositionDy = dpdy(in.worldPosition);
  let hasTravelGradient = dot(travelGradient, travelGradient) > 0.000000000001;
  // Only the dispersed exterior cells carry both a wavelength and increasing
  // travel. White light has a negative wavelength; internal spectral strips
  // keep travel constant at zero.
  let isExteriorRainbow = in.wavelength >= 0.0 && hasTravelGradient;
  if (!isExteriorRainbow || caustic.normalInfluence <= 0.0) {
    return 1.0;
  }

  let worldTravel = worldPositionDx * travelGradient.x
    + worldPositionDy * travelGradient.y;
  var rayDirection = normalize(scene.inputBeamDirection);
  if (hasTravelGradient && dot(worldTravel, worldTravel) > 0.000000000001) {
    rayDirection = normalize(worldTravel);
  }

  let elevation = clamp(caustic.normalElevation, 1.0, 89.0)
    * 0.01745329252;
  // The baked wall normals use the projected incident-vector convention.
  // Negating this tangent swaps lit ridges and cavities along the beam.
  let incidentLight = normalize(vec3f(
    rayDirection * cos(elevation),
    sin(elevation),
  ));
  let normal = _vgsl_a5e8022c__evaluateWallNormalsLevel(
    in.worldPosition,
    caustic.materialWorldScale,
    caustic.normalStrength,
    caustic.microNormalFrequency,
    caustic.microNormalStrength,
    normalLod,
    wallMaterial,
    causticSampler,
  ).combined;
  let flatResponse = max(incidentLight.z, 0.05);
  let relativeResponse = clamp(
    max(dot(normal, incidentLight), 0.0) / flatResponse,
    0.0,
    2.5,
  );
  return mix(
    1.0,
    relativeResponse,
    clamp(caustic.normalInfluence, 0.0, 1.0),
  );
}

@fragment
fn fs_main(in: _vgsl_b27b1c75__VertexOut) -> @location(0) vec4f {
  let radius = abs(in.profile);
  let radial = exp(-scene.lightEdgeFalloff * radius * radius)
    * (1.0 - smoothstep(0.55, 1.0, radius));
  let widthReveal = _vgsl_541ba042__beamWidthReveal(
    in.revealProfile,
    scene.beamWidthReveal,
  );
  let distance = clamp(in.travel / max(caustic.travelScale, 0.001), 0.0, 1.0);
  let wavelengthUv = clamp((700.0 - max(in.wavelength, 400.0)) / 300.0, 0.0, 1.0);
  let baked = textureSample(causticProfile, causticSampler, vec2f(distance, wavelengthUv));
  let outgoingFalloff = 1.0 / pow(
    1.0
      + max(scene.rainbowFalloffRate, 0.0)
        * max(caustic.falloffRateScale, 0.0)
        * max(in.travel, 0.0),
    max(
      scene.rainbowFalloffPower * max(caustic.falloffPowerScale, 0.0),
      0.0001,
    ),
  );
  let surfaceResponse = _vgsl_b27b1c75__wallNormalResponse(in);
  let energy = max(in.intensity, 0.0) * radial * widthReveal * outgoingFalloff
    * max(scene.lightOpacity, 0.0) * baked.a;
  let bounded = 1.0 - exp(-energy * max(caustic.strength, 0.0));
  let farMix = smoothstep(0.16, 0.92, distance) * caustic.farDesaturation;
  let spectral = in.color * mix(vec3f(1.0), baked.rgb, select(0.34, 0.0, in.wavelength < 0.0));
  let neutral = vec3f(max(max(spectral.r, spectral.g), spectral.b) + caustic.farBrightness * distance);
  let tint = clamp(mix(spectral, neutral, farMix) * (0.62 + bounded * 0.68), vec3f(0.0), vec3f(1.45));
  let coverage = clamp(bounded * caustic.coverage, 0.0, 1.0);
  // The wall has already been shaded. Emit premultiplied radiance with zero
  // alpha into an additive draw so no wavelength can darken the plaster below.
  return vec4f(tint * coverage * surfaceResponse, 0.0);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\scene\\scene.wgsl
// Uniforms shared by the wall and deterministic light-ribbon passes.

 struct _vgsl_0beb90f3__Scene {
  viewProjection: mat4x4f,
  wallHalfExtent: vec2f,
  /** XY direction in which the white beam travels toward the prism. */
  inputBeamDirection: vec2f,
  /** User-selected sRGB wall color; the wall pass linearizes it before lighting. */
  wallColor: vec3f,
  /** 1 shows only the generated light over black. */
  causticOnly: u32,
  /** World-space depth of the emissive sheet between the glass interfaces. */
  lightPlaneZ: f32,
  /** Fixed layout metadata used to decimate the debug wireframe. */
  lightWhiteQuads: u32,
  lightBeamSlices: u32,
  lightSpectralSamples: u32,
  lightInternalQuads: u32,
  lightInternalSegments: u32,
  /** User-controlled lateral and outgoing-distance falloff strengths. */
  lightOpacity: f32,
  lightEdgeFalloff: f32,
  rainbowFalloffRate: f32,
  rainbowFalloffPower: f32,
  /** Initial reveal aperture shared by white, internal, and spectral beams. */
  beamWidthReveal: f32,
}

/** Maps top-origin texture coordinates to the wall plane in world space. */
 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\spectral\\beam-reveal.wgsl
/**
 * Opens a finite-width ray bundle from its center line. The uniform branches
 * keep the settled frame exact and avoid leaving a residual line at zero.
 */
 fn _vgsl_541ba042__beamWidthReveal(profile: f32, progress: f32) -> f32 {
  let reveal = clamp(progress, 0.0, 1.0);
  if reveal <= 0.0 {
    return 0.0;
  }
  if reveal >= 1.0 {
    return 1.0;
  }
  // Outgoing spectral cells carry one flat profile per beam slice, so the
  // minimum feather lets adjacent rainbow slices join without visible steps.
  let antialias = max(fwidth(profile) * 1.5, 0.04);
  return 1.0 - smoothstep(
    max(reveal - antialias, 0.0),
    min(reveal + antialias, 1.0),
    abs(profile),
  );
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\spectral\\light-vertex.wgsl
// Static light-ribbon attributes decoded from the retained global vertex
// index. The CPU uploads only position.xy and intensity; vertex counts and
// first-vertex ranges remain identical to the original interleaved mesh.

const _vgsl_e29a4fab__QUAD_UPPER = array<u32, 6>(0u, 1u, 1u, 0u, 1u, 0u);
const _vgsl_e29a4fab__QUAD_END_TRAVEL = array<f32, 6>(0.0, 0.0, 1.0, 0.0, 1.0, 1.0);

 struct _vgsl_e29a4fab__LightVertexMetadata {
  profile: f32,
  travel: f32,
  spectralIndex: u32,
  white: u32,
  revealProfile: f32,
}

fn _vgsl_e29a4fab__beamBoundaryProfile(boundary: u32, beamSlices: u32) -> f32 {
  return -1.0 + 2.0 * f32(boundary) / f32(max(beamSlices, 1u));
}

 fn _vgsl_e29a4fab__decodeLightVertex(
  vertexIndex: u32,
  whiteQuads: u32,
  beamSlices: u32,
  internalQuads: u32,
  internalSegments: u32,
) -> _vgsl_e29a4fab__LightVertexMetadata {
  let quad = vertexIndex / 6u;
  let corner = vertexIndex % 6u;
  let upper = _vgsl_e29a4fab__QUAD_UPPER[corner];

  if quad < whiteQuads {
    let profile = _vgsl_e29a4fab__beamBoundaryProfile(quad + upper, beamSlices);
    return _vgsl_e29a4fab__LightVertexMetadata(
      profile,
      0.0,
      0u,
      1u,
      profile,
    );
  }

  let spectralQuad = quad - whiteQuads;
  if spectralQuad < internalQuads {
    let quadsPerWavelength = beamSlices * internalSegments;
    let spectralIndex = spectralQuad / quadsPerWavelength;
    let slice = (spectralQuad % quadsPerWavelength) / internalSegments;
    let profile = _vgsl_e29a4fab__beamBoundaryProfile(slice + upper, beamSlices);
    return _vgsl_e29a4fab__LightVertexMetadata(
      profile,
      0.0,
      spectralIndex,
      0u,
      profile,
    );
  }

  let outgoingQuad = spectralQuad - internalQuads;
  let outgoingSlice = outgoingQuad % beamSlices;
  return _vgsl_e29a4fab__LightVertexMetadata(
    0.0,
    _vgsl_e29a4fab__QUAD_END_TRAVEL[corner],
    outgoingQuad / beamSlices + upper,
    0u,
    0.5 * (
      _vgsl_e29a4fab__beamBoundaryProfile(outgoingSlice, beamSlices)
        + _vgsl_e29a4fab__beamBoundaryProfile(outgoingSlice + 1u, beamSlices)
    ),
  );
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\spectral\\spectral.wgsl
// Generated Float32 checkpoint of \`wavelengthToBeamRgb\` for the fixed
// 128-sample light mesh. Alpha retains the exact uploaded wavelength so the
// projected caustic preserves its former interpolation and profile lookup.
const _vgsl_f306c6c0__SPECTRAL_LUT = array<vec4f, 128>(
  vec4f(0.0009276652708649635, 0.0, 0.01045608427375555, 400.0),
  vec4f(0.001637425273656845, 0.0, 0.012818877585232258, 402.3622131347656),
  vec4f(0.002453181426972151, 0.0, 0.015664873644709587, 404.7243957519531),
  vec4f(0.0033296814654022455, 0.0, 0.01908119209110737, 407.08660888671875),
  vec4f(0.004219147376716137, 0.0, 0.023167869076132774, 409.4488220214844),
  vec4f(0.005016450770199299, 0.0, 0.02767137996852398, 411.81103515625),
  vec4f(0.005726693198084831, 0.0, 0.03282611444592476, 414.1732177734375),
  vec4f(0.0063720447942614555, 0.0, 0.038834281265735626, 416.5354309082031),
  vec4f(0.00697797816246748, 0.0, 0.045814741402864456, 418.89764404296875),
  vec4f(0.007500954903662205, 0.0, 0.05327555537223816, 421.2598571777344),
  vec4f(0.007993110455572605, 0.0, 0.06114164739847183, 423.6220397949219),
  vec4f(0.008597604930400848, 0.0, 0.06995505839586258, 425.9842529296875),
  vec4f(0.00939855445176363, 0.0, 0.07979211956262589, 428.3464660644531),
  vec4f(0.010702796280384064, 0.0, 0.09255003929138184, 430.7086486816406),
  vec4f(0.013043251819908619, 0.0, 0.11191345751285553, 433.07086181640625),
  vec4f(0.016207652166485786, 0.0, 0.13458603620529175, 435.4330749511719),
  vec4f(0.02036980912089348, 0.0, 0.16097605228424072, 437.7952880859375),
  vec4f(0.02453680895268917, 0.0, 0.19133983552455902, 440.157470703125),
  vec4f(0.02762519381940365, 0.0, 0.223611980676651, 442.5196838378906),
  vec4f(0.030124200507998466, 0.0, 0.2601846754550934, 444.88189697265625),
  vec4f(0.03208434209227562, 0.0, 0.30138635635375977, 447.24407958984375),
  vec4f(0.03319524973630905, 0.0, 0.34751778841018677, 449.6062927246094),
  vec4f(0.032500505447387695, 0.0, 0.39206168055534363, 451.968505859375),
  vec4f(0.030062656849622726, 0.0, 0.43913084268569946, 454.3307189941406),
  vec4f(0.02549462579190731, 0.0, 0.4899933636188507, 456.6929016113281),
  vec4f(0.01816663332283497, 0.0, 0.5446479916572571, 459.05511474609375),
  vec4f(0.007985850796103477, 0.0, 0.6007148623466492, 461.4173278808594),
  vec4f(0.0, 0.004250565078109503, 0.6583616137504578, 463.779541015625),
  vec4f(0.0, 0.01778329908847809, 0.7188571095466614, 466.1417236328125),
  vec4f(0.0, 0.03469391539692879, 0.7820181250572205, 468.5039367675781),
  vec4f(0.0, 0.056442294269800186, 0.8496572971343994, 470.86614990234375),
  vec4f(0.0, 0.08500456809997559, 0.9234520792961121, 473.22833251953125),
  vec4f(0.0, 0.12223964929580688, 0.9998624920845032, 475.5905456542969),
  vec4f(0.0, 0.17022110521793365, 1.0786155462265015, 477.9527587890625),
  vec4f(0.0, 0.23043279349803925, 1.1576675176620483, 480.3149719238281),
  vec4f(0.0, 0.3013739287853241, 1.2265548706054688, 482.6771545410156),
  vec4f(0.0, 0.3849429190158844, 1.2962673902511597, 485.03936767578125),
  vec4f(0.0, 0.48050656914711, 1.3667092323303223, 487.4015808105469),
  vec4f(0.0, 0.5868926048278809, 1.4377244710922241, 489.7637939453125),
  vec4f(0.0, 0.6764097213745117, 1.4525021314620972, 492.1259765625),
  vec4f(0.0, 0.7141680717468262, 1.364959478378296, 494.4881896972656),
  vec4f(0.0, 0.7513074278831482, 1.2944350242614746, 496.85040283203125),
  vec4f(0.0, 0.7872423529624939, 1.235427737236023, 499.21258544921875),
  vec4f(0.0, 0.820360541343689, 1.182457685470581, 501.5747985839844),
  vec4f(0.0, 0.8506588339805603, 1.1340235471725464, 503.93701171875),
  vec4f(0.0, 0.8781104683876038, 1.0891823768615723, 506.2992248535156),
  vec4f(0.0, 0.9023182392120361, 1.0468008518218994, 508.6614074707031),
  vec4f(0.0, 0.9227785468101501, 1.0058692693710327, 511.02362060546875),
  vec4f(0.0, 0.9395197033882141, 0.9660518169403076, 513.3858032226562),
  vec4f(0.0, 0.9531605243682861, 0.9274855852127075, 515.748046875),
  vec4f(0.0, 0.9640098214149475, 0.889782726764679, 518.1102294921875),
  vec4f(0.0, 0.972785234451294, 0.8527419567108154, 520.472412109375),
  vec4f(0.0, 0.9806240200996399, 0.8162780404090881, 522.8346557617188),
  vec4f(0.0, 0.9864705204963684, 0.7782756686210632, 525.1968383789062),
  vec4f(0.0, 0.9907678961753845, 0.7377868294715881, 527.55908203125),
  vec4f(0.0, 0.9938809871673584, 0.6935604810714722, 529.9212646484375),
  vec4f(0.0, 0.9953005313873291, 0.6437165141105652, 532.283447265625),
  vec4f(0.0, 0.9963739514350891, 0.5885664820671082, 534.6456909179688),
  vec4f(0.0, 0.9972034096717834, 0.5267602801322937, 537.0078735351562),
  vec4f(0.0, 0.9978204369544983, 0.45638740062713623, 539.3700561523438),
  vec4f(0.0, 0.9985225200653076, 0.3750465512275696, 541.7322998046875),
  vec4f(0.0, 0.9991394281387329, 0.27924177050590515, 544.094482421875),
  vec4f(0.0, 0.9995918869972229, 0.16423428058624268, 546.4566650390625),
  vec4f(0.0, 0.9998977184295654, 0.023272335529327393, 548.8189086914062),
  vec4f(0.07590825855731964, 0.9998574256896973, 0.0, 551.1810913085938),
  vec4f(0.172451451420784, 0.999469518661499, 0.0, 553.5433349609375),
  vec4f(0.2783505618572235, 0.9989391565322876, 0.0, 555.905517578125),
  vec4f(0.3948717415332794, 0.9982571601867676, 0.0, 558.2677001953125),
  vec4f(0.5234453082084656, 0.9974250197410583, 0.0, 560.6299438476562),
  vec4f(0.6656978130340576, 0.996455729007721, 0.0, 562.9921264648438),
  vec4f(0.8234602808952332, 0.9952938556671143, 0.0, 565.3543090820312),
  vec4f(0.9988605976104736, 0.9939171075820923, 0.0, 567.716552734375),
  vec4f(1.177673578262329, 0.9781429767608643, 0.0, 570.0787353515625),
  vec4f(1.1760860681533813, 0.8224363327026367, 0.0, 572.44091796875),
  vec4f(1.1741501092910767, 0.6952834129333496, 0.0, 574.8031616210938),
  vec4f(1.171817421913147, 0.5896721482276917, 0.0, 577.1653442382812),
  vec4f(1.169029712677002, 0.50070720911026, 0.0, 579.527587890625),
  vec4f(1.1640989780426025, 0.4242915213108063, 0.0, 581.8897705078125),
  vec4f(1.157752513885498, 0.35835379362106323, 0.0, 584.251953125),
  vec4f(1.1501755714416504, 0.3011019229888916, 0.0, 586.6141967773438),
  vec4f(1.1411696672439575, 0.2510553002357483, 0.0, 588.9763793945312),
  vec4f(1.1330195665359497, 0.20752595365047455, 0.0, 591.3385620117188),
  vec4f(1.125596284866333, 0.16939160227775574, 0.0, 593.7008056640625),
  vec4f(1.1170347929000854, 0.13555681705474854, 0.0, 596.06298828125),
  vec4f(1.1071977615356445, 0.10544843226671219, 0.0, 598.4251708984375),
  vec4f(1.0955544710159302, 0.07866207510232925, 0.0, 600.7874145507812),
  vec4f(1.081459641456604, 0.05545935034751892, 0.0, 603.1495971679688),
  vec4f(1.0654693841934204, 0.03556278720498085, 0.0, 605.5118408203125),
  vec4f(1.047431468963623, 0.018554607406258583, 0.0, 607.8740234375),
  vec4f(1.0270756483078003, 0.004095226991921663, 0.0, 610.2362060546875),
  vec4f(1.003137469291687, 0.0, 0.018001360818743706, 612.5984497070312),
  vec4f(0.9766530394554138, 0.0, 0.0400092750787735, 614.9606323242188),
  vec4f(0.9475923776626587, 0.0, 0.05749110132455826, 617.3228149414062),
  vec4f(0.9159792065620422, 0.0, 0.07103116810321808, 619.68505859375),
  vec4f(0.8794039487838745, 0.0, 0.08088549971580505, 622.0472412109375),
  vec4f(0.8399484753608704, 0.0, 0.08758203685283661, 624.409423828125),
  vec4f(0.7982639074325562, 0.0, 0.09153829514980316, 626.7716674804688),
  vec4f(0.7547056078910828, 0.0, 0.09311319887638092, 629.1338500976562),
  vec4f(0.7135004997253418, 0.0, 0.09314297139644623, 631.4960327148438),
  vec4f(0.6734148263931274, 0.0, 0.09178439527750015, 633.8582763671875),
  vec4f(0.6325734257698059, 0.0, 0.08902440220117569, 636.220458984375),
  vec4f(0.5913266539573669, 0.0, 0.08510835468769073, 638.5827026367188),
  vec4f(0.5482004880905151, 0.0, 0.08000007271766663, 640.9448852539062),
  vec4f(0.5029013156890869, 0.0, 0.07381634414196014, 643.3070678710938),
  vec4f(0.45871591567993164, 0.0, 0.06719779968261719, 645.6693115234375),
  vec4f(0.41603878140449524, 0.0, 0.06035161763429642, 648.031494140625),
  vec4f(0.3757951259613037, 0.0, 0.05354269593954086, 650.3936767578125),
  vec4f(0.3403148949146271, 0.0, 0.04720335081219673, 652.7559204101562),
  vec4f(0.30665019154548645, 0.0, 0.04099609702825546, 655.1181030273438),
  vec4f(0.27495285868644714, 0.0, 0.03501851484179497, 657.4802856445312),
  vec4f(0.2453300952911377, 0.0, 0.029347775503993034, 659.842529296875),
  vec4f(0.21886122226715088, 0.0, 0.024153901264071465, 662.2047119140625),
  vec4f(0.19440701603889465, 0.0, 0.01932777278125286, 664.5669555664062),
  vec4f(0.17189663648605347, 0.0, 0.014888244681060314, 666.9291381835938),
  vec4f(0.1513083279132843, 0.0, 0.01084998156875372, 669.2913208007812),
  vec4f(0.1310787945985794, 0.0, 0.007133417297154665, 671.653564453125),
  vec4f(0.11246760934591293, 0.0, 0.0038684343453496695, 674.0157470703125),
  vec4f(0.09605303406715393, 0.0, 0.001074651489034295, 676.3779296875),
  vec4f(0.08166374266147614, 0.0005675656720995903, 0.0, 678.7401733398438),
  vec4f(0.06869003921747208, 0.001405493007041514, 0.0, 681.1023559570312),
  vec4f(0.05708758533000946, 0.0020403882954269648, 0.0, 683.4645385742188),
  vec4f(0.04721240699291229, 0.002504299860447645, 0.0, 685.8267822265625),
  vec4f(0.03885701671242714, 0.0028238212689757347, 0.0, 688.18896484375),
  vec4f(0.032088425010442734, 0.0030484620947390795, 0.0, 690.5512084960938),
  vec4f(0.027107372879981995, 0.0032661701552569866, 0.0, 692.9133911132812),
  vec4f(0.02281401865184307, 0.0034154034219682217, 0.0, 695.2755737304688),
  vec4f(0.019129568710923195, 0.003507711226120591, 0.0, 697.6378173828125),
  vec4f(0.015981433913111687, 0.0035538729280233383, 0.0, 700.0),
);

 

/** Samples the fixed LUT at an arbitrary evenly-spaced mesh density. */
 fn _vgsl_f306c6c0__spectralSampleAt(index: u32, sampleCount: u32) -> vec4f {
  let coordinate = f32(min(index, sampleCount - 1u))
    * 127.0 / f32(max(sampleCount - 1u, 1u));
  let lower = min(u32(floor(coordinate)), 126u);
  return mix(
    _vgsl_f306c6c0__SPECTRAL_LUT[lower],
    _vgsl_f306c6c0__SPECTRAL_LUT[lower + 1u],
    fract(coordinate),
  );
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\wall\\wall-normal.wgsl
struct _vgsl_a5e8022c__WallNormals {
  large: vec3f,
  micro: vec3f,
  combined: vec3f,
}

fn _vgsl_a5e8022c__wallMaterialUv(worldPosition: vec2f, worldScale: f32) -> vec2f {
  // Repeat in world units so viewport aspect changes reveal more surface
  // instead of stretching the normal field.
  return worldPosition / max(worldScale, 0.001);
}

fn _vgsl_a5e8022c__normalFromXy(normalXy: vec2f) -> vec3f {
  let limitedXy = normalXy / max(length(normalXy), 1.0);
  return normalize(vec3f(
    limitedXy,
    sqrt(max(1.0 - dot(limitedXy, limitedXy), 0.0001)),
  ));
}

fn _vgsl_a5e8022c__wallNormalsFromSamples(
  material: vec4f,
  microMaterial: vec4f,
  normalStrength: f32,
  microNormalStrength: f32,
) -> _vgsl_a5e8022c__WallNormals {
  let largeNormalXy = (material.gb * 2.0 - 1.0) * normalStrength;
  let microNormalXy = (microMaterial.gb * 2.0 - 1.0)
    * microNormalStrength;
  return _vgsl_a5e8022c__WallNormals(
    _vgsl_a5e8022c__normalFromXy(largeNormalXy),
    _vgsl_a5e8022c__normalFromXy(microNormalXy),
    _vgsl_a5e8022c__normalFromXy(largeNormalXy + microNormalXy),
  );
}

 

 

 fn _vgsl_a5e8022c__wallNormalTextureLod(
  worldPosition: vec2f,
  materialWorldScale: f32,
  wallMaterial: texture_2d<f32>,
) -> f32 {
  let uv = _vgsl_a5e8022c__wallMaterialUv(worldPosition, materialWorldScale);
  let dimensions = vec2f(textureDimensions(wallMaterial, 0));
  let footprint = max(
    length(dpdx(uv) * dimensions),
    length(dpdy(uv) * dimensions),
  );
  return max(log2(max(footprint, 1.0)), 0.0);
}

 fn _vgsl_a5e8022c__evaluateWallNormalsLevel(
  worldPosition: vec2f,
  materialWorldScale: f32,
  normalStrength: f32,
  microNormalFrequency: f32,
  microNormalStrength: f32,
  baseLod: f32,
  wallMaterial: texture_2d<f32>,
  materialSampler: sampler,
) -> _vgsl_a5e8022c__WallNormals {
  let material = textureSampleLevel(
    wallMaterial,
    materialSampler,
    _vgsl_a5e8022c__wallMaterialUv(worldPosition, materialWorldScale),
    baseLod,
  );
  let frequency = max(microNormalFrequency, 1.0);
  let microMaterial = textureSampleLevel(
    wallMaterial,
    materialSampler,
    _vgsl_a5e8022c__wallMaterialUv(worldPosition, materialWorldScale / frequency)
      + vec2f(0.371, 0.613),
    max(baseLod + log2(frequency) - 2.0, 0.0),
  );
  return _vgsl_a5e8022c__wallNormalsFromSamples(
    material,
    microMaterial,
    normalStrength,
    microNormalStrength,
  );
}
`,reflection:{bindings:[{group:0,binding:0,name:"scene",mangledName:"scene",type:{kind:"identifier",name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_b27b1c75___vgsl_0beb90f3__Scene"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_b27b1c75___vgsl_0beb90f3__Scene",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"inputBeamDirection",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"causticOnly",type:{kind:"scalar",name:"u32"}},{name:"lightPlaneZ",type:{kind:"scalar",name:"f32"}},{name:"lightWhiteQuads",type:{kind:"scalar",name:"u32"}},{name:"lightBeamSlices",type:{kind:"scalar",name:"u32"}},{name:"lightSpectralSamples",type:{kind:"scalar",name:"u32"}},{name:"lightInternalQuads",type:{kind:"scalar",name:"u32"}},{name:"lightInternalSegments",type:{kind:"scalar",name:"u32"}},{name:"lightOpacity",type:{kind:"scalar",name:"f32"}},{name:"lightEdgeFalloff",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffRate",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffPower",type:{kind:"scalar",name:"f32"}},{name:"beamWidthReveal",type:{kind:"scalar",name:"f32"}}]},layout:{name:"scene",mangledName:"scene",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_b27b1c75___vgsl_0beb90f3__Scene"},align:16,size:144,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"inputBeamDirection",offset:72,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"inputBeamDirection",mangledName:"inputBeamDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"causticOnly",offset:92,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"causticOnly",mangledName:"causticOnly",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightPlaneZ",offset:96,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightPlaneZ",mangledName:"lightPlaneZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightWhiteQuads",offset:100,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightWhiteQuads",mangledName:"lightWhiteQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightBeamSlices",offset:104,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightBeamSlices",mangledName:"lightBeamSlices",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightSpectralSamples",offset:108,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightSpectralSamples",mangledName:"lightSpectralSamples",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalQuads",offset:112,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalQuads",mangledName:"lightInternalQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalSegments",offset:116,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalSegments",mangledName:"lightInternalSegments",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightOpacity",offset:120,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightOpacity",mangledName:"lightOpacity",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightEdgeFalloff",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightEdgeFalloff",mangledName:"lightEdgeFalloff",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffRate",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffRate",mangledName:"rainbowFalloffRate",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffPower",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffPower",mangledName:"rainbowFalloffPower",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"beamWidthReveal",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"beamWidthReveal",mangledName:"beamWidthReveal",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:144}}},{group:0,binding:1,name:"caustic",mangledName:"caustic",type:{kind:"identifier",name:"_vgsl_b27b1c75__CausticParams",mangledName:"_vgsl_b27b1c75___vgsl_b27b1c75__CausticParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_b27b1c75__CausticParams",mangledName:"_vgsl_b27b1c75___vgsl_b27b1c75__CausticParams",members:[{name:"strength",type:{kind:"scalar",name:"f32"}},{name:"coverage",type:{kind:"scalar",name:"f32"}},{name:"farDesaturation",type:{kind:"scalar",name:"f32"}},{name:"farBrightness",type:{kind:"scalar",name:"f32"}},{name:"travelScale",type:{kind:"scalar",name:"f32"}},{name:"falloffRateScale",type:{kind:"scalar",name:"f32"}},{name:"falloffPowerScale",type:{kind:"scalar",name:"f32"}},{name:"materialWorldScale",type:{kind:"scalar",name:"f32"}},{name:"normalStrength",type:{kind:"scalar",name:"f32"}},{name:"microNormalFrequency",type:{kind:"scalar",name:"f32"}},{name:"microNormalStrength",type:{kind:"scalar",name:"f32"}},{name:"normalInfluence",type:{kind:"scalar",name:"f32"}},{name:"normalElevation",type:{kind:"scalar",name:"f32"}}]},layout:{name:"caustic",mangledName:"caustic",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_b27b1c75__CausticParams",mangledName:"_vgsl_b27b1c75___vgsl_b27b1c75__CausticParams"},align:4,size:52,members:[{name:"strength",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"strength",mangledName:"strength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"coverage",offset:4,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"coverage",mangledName:"coverage",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"farDesaturation",offset:8,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"farDesaturation",mangledName:"farDesaturation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"farBrightness",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"farBrightness",mangledName:"farBrightness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"travelScale",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"travelScale",mangledName:"travelScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"falloffRateScale",offset:20,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"falloffRateScale",mangledName:"falloffRateScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"falloffPowerScale",offset:24,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"falloffPowerScale",mangledName:"falloffPowerScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"materialWorldScale",offset:28,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"materialWorldScale",mangledName:"materialWorldScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalStrength",offset:32,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalStrength",mangledName:"normalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalFrequency",offset:36,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalFrequency",mangledName:"microNormalFrequency",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalStrength",offset:40,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalStrength",mangledName:"microNormalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalInfluence",offset:44,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalInfluence",mangledName:"normalInfluence",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalElevation",offset:48,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalElevation",mangledName:"normalElevation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:52}}},{group:0,binding:2,name:"causticProfile",mangledName:"causticProfile",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:3,name:"causticSampler",mangledName:"causticSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}},{group:0,binding:4,name:"wallMaterial",mangledName:"wallMaterial",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}}],entryPoints:[{name:"vs_main",mangledName:"vs_main",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[{name:"position",location:0,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"rawIntensity",location:3,type:{kind:"scalar",name:"f32"}}]},{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3},{group:0,binding:4}],samplingPairs:[{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:4},sampler:{group:0,binding:3},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_b27b1c75__CausticParams",mangledName:"_vgsl_b27b1c75___vgsl_b27b1c75__CausticParams",members:[{name:"strength",type:{kind:"scalar",name:"f32"}},{name:"coverage",type:{kind:"scalar",name:"f32"}},{name:"farDesaturation",type:{kind:"scalar",name:"f32"}},{name:"farBrightness",type:{kind:"scalar",name:"f32"}},{name:"travelScale",type:{kind:"scalar",name:"f32"}},{name:"falloffRateScale",type:{kind:"scalar",name:"f32"}},{name:"falloffPowerScale",type:{kind:"scalar",name:"f32"}},{name:"materialWorldScale",type:{kind:"scalar",name:"f32"}},{name:"normalStrength",type:{kind:"scalar",name:"f32"}},{name:"microNormalFrequency",type:{kind:"scalar",name:"f32"}},{name:"microNormalStrength",type:{kind:"scalar",name:"f32"}},{name:"normalInfluence",type:{kind:"scalar",name:"f32"}},{name:"normalElevation",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_b27b1c75__VertexOut",mangledName:"_vgsl_b27b1c75___vgsl_b27b1c75__VertexOut",members:[{name:"position",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"color",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"profile",type:{kind:"scalar",name:"f32"}},{name:"intensity",type:{kind:"scalar",name:"f32"}},{name:"travel",type:{kind:"scalar",name:"f32"}},{name:"wavelength",type:{kind:"scalar",name:"f32"}},{name:"worldPosition",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"revealProfile",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_b27b1c75___vgsl_0beb90f3__Scene",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"inputBeamDirection",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"causticOnly",type:{kind:"scalar",name:"u32"}},{name:"lightPlaneZ",type:{kind:"scalar",name:"f32"}},{name:"lightWhiteQuads",type:{kind:"scalar",name:"u32"}},{name:"lightBeamSlices",type:{kind:"scalar",name:"u32"}},{name:"lightSpectralSamples",type:{kind:"scalar",name:"u32"}},{name:"lightInternalQuads",type:{kind:"scalar",name:"u32"}},{name:"lightInternalSegments",type:{kind:"scalar",name:"u32"}},{name:"lightOpacity",type:{kind:"scalar",name:"f32"}},{name:"lightEdgeFalloff",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffRate",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffPower",type:{kind:"scalar",name:"f32"}},{name:"beamWidthReveal",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_e29a4fab__LightVertexMetadata",mangledName:"_vgsl_b27b1c75___vgsl_e29a4fab__LightVertexMetadata",members:[{name:"profile",type:{kind:"scalar",name:"f32"}},{name:"travel",type:{kind:"scalar",name:"f32"}},{name:"spectralIndex",type:{kind:"scalar",name:"u32"}},{name:"white",type:{kind:"scalar",name:"u32"}},{name:"revealProfile",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_a5e8022c__WallNormals",mangledName:"_vgsl_b27b1c75___vgsl_a5e8022c__WallNormals",members:[{name:"large",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"micro",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"combined",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]}],hostShareableLayouts:[{name:"scene",mangledName:"scene",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_b27b1c75___vgsl_0beb90f3__Scene"},align:16,size:144,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"inputBeamDirection",offset:72,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"inputBeamDirection",mangledName:"inputBeamDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"causticOnly",offset:92,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"causticOnly",mangledName:"causticOnly",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightPlaneZ",offset:96,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightPlaneZ",mangledName:"lightPlaneZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightWhiteQuads",offset:100,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightWhiteQuads",mangledName:"lightWhiteQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightBeamSlices",offset:104,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightBeamSlices",mangledName:"lightBeamSlices",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightSpectralSamples",offset:108,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightSpectralSamples",mangledName:"lightSpectralSamples",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalQuads",offset:112,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalQuads",mangledName:"lightInternalQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalSegments",offset:116,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalSegments",mangledName:"lightInternalSegments",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightOpacity",offset:120,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightOpacity",mangledName:"lightOpacity",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightEdgeFalloff",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightEdgeFalloff",mangledName:"lightEdgeFalloff",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffRate",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffRate",mangledName:"rainbowFalloffRate",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffPower",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffPower",mangledName:"rainbowFalloffPower",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"beamWidthReveal",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"beamWidthReveal",mangledName:"beamWidthReveal",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},{name:"caustic",mangledName:"caustic",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_b27b1c75__CausticParams",mangledName:"_vgsl_b27b1c75___vgsl_b27b1c75__CausticParams"},align:4,size:52,members:[{name:"strength",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"strength",mangledName:"strength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"coverage",offset:4,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"coverage",mangledName:"coverage",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"farDesaturation",offset:8,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"farDesaturation",mangledName:"farDesaturation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"farBrightness",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"farBrightness",mangledName:"farBrightness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"travelScale",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"travelScale",mangledName:"travelScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"falloffRateScale",offset:20,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"falloffRateScale",mangledName:"falloffRateScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"falloffPowerScale",offset:24,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"falloffPowerScale",mangledName:"falloffPowerScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"materialWorldScale",offset:28,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"materialWorldScale",mangledName:"materialWorldScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalStrength",offset:32,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalStrength",mangledName:"normalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalFrequency",offset:36,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalFrequency",mangledName:"microNormalFrequency",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalStrength",offset:40,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalStrength",mangledName:"microNormalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalInfluence",offset:44,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalInfluence",mangledName:"normalInfluence",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalElevation",offset:48,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalElevation",mangledName:"normalElevation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:d4cedc624d12498b",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"beamWidthReveal",resolvedName:"_vgsl_541ba042__beamWidthReveal",parameterNames:["profile","progress"]},{name:"decodeLightVertex",resolvedName:"_vgsl_e29a4fab__decodeLightVertex",parameterNames:["vertexIndex","whiteQuads","beamSlices","internalQuads","internalSegments"]},{name:"spectralSampleAt",resolvedName:"_vgsl_f306c6c0__spectralSampleAt",parameterNames:["index","sampleCount"]},{name:"wallNormalTextureLod",resolvedName:"_vgsl_a5e8022c__wallNormalTextureLod",parameterNames:["worldPosition","materialWorldScale","wallMaterial"]},{name:"evaluateWallNormalsLevel",resolvedName:"_vgsl_a5e8022c__evaluateWallNormalsLevel",parameterNames:["worldPosition","materialWorldScale","normalStrength","microNormalFrequency","microNormalStrength","baseLod","wallMaterial","materialSampler"]}]})});var Rk,zk,Nk=w(()=>{Rk=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Rk),e),zk=Rk({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\glass-accent\\glass-accent.wgsl
// Light-theme-only reflected layer. The shared physical glass stays untouched;
// this pass restores the broad neutral bands and bevel highlights that disappear
// when that transparent material is viewed against an almost-white wall.

 
  
  
  
  
  

struct _vgsl_34e9ddaa__GlassAccent {
  bandCenter: f32,
  bandWidth: f32,
  bandStrength: f32,
  baseReflection: f32,
  rimStrength: f32,
  baseRimStrength: f32,
  environmentLodBias: f32,
  highlightStrength: f32,
}

@group(0) @binding(0) var<uniform> params: _vgsl_fe71c942__Glass;
@group(0) @binding(1) var<uniform> accent: _vgsl_34e9ddaa__GlassAccent;
@group(0) @binding(2) var studioEnvironment: texture_2d<f32>;
@group(0) @binding(3) var debugEnvironment: texture_2d<f32>;
@group(0) @binding(4) var environmentSampler: sampler;

struct _vgsl_34e9ddaa__VertexOut {
  @builtin(position) position: vec4f,
  @location(0) worldPosition: vec3f,
  @location(1) worldNormal: vec3f,
}

@vertex
fn vs_main(@location(0) position: vec3f, @location(1) normal: vec3f) -> _vgsl_34e9ddaa__VertexOut {
  var out: _vgsl_34e9ddaa__VertexOut;
  out.position = params.viewProjection * vec4f(position, 1.0);
  out.worldPosition = position;
  out.worldNormal = normal;
  return out;
}

fn _vgsl_34e9ddaa__lineDistance(point: vec2f, start: vec2f, end: vec2f) -> f32 {
  let edge = end - start;
  let crossDistance = abs(
    edge.x * (point.y - start.y) - edge.y * (point.x - start.x)
  );
  return crossDistance / max(length(edge), 0.0001);
}

fn _vgsl_34e9ddaa__band(distance: f32, center: f32, width: f32) -> f32 {
  let coordinate = (distance - center) / max(width, 0.0001);
  return exp(-coordinate * coordinate);
}

fn _vgsl_34e9ddaa__rim(distance: f32, width: f32) -> f32 {
  return 1.0 - smoothstep(width * 0.35, width, distance);
}

@fragment
fn fs_main(in: _vgsl_34e9ddaa__VertexOut) -> @location(0) vec4f {
  let normal = normalize(in.worldNormal);
  let view = normalize(params.cameraPosition - in.worldPosition);
  let incident = -view;
  let reflectedDirection = reflect(incident, normal);
  let reflected = _vgsl_fe71c942__glassEnvironment(
    reflectedDirection,
    params,
    studioEnvironment,
    debugEnvironment,
    environmentSampler,
    _vgsl_fe71c942__glassEnvironmentLod(reflectedDirection, params) + accent.environmentLodBias,
  );

  let leftDistance = _vgsl_34e9ddaa__lineDistance(in.worldPosition.xy, params.prismA, params.prismB);
  let rightDistance = _vgsl_34e9ddaa__lineDistance(in.worldPosition.xy, params.prismA, params.prismC);
  let baseDistance = _vgsl_34e9ddaa__lineDistance(in.worldPosition.xy, params.prismB, params.prismC);
  let leftBand = _vgsl_34e9ddaa__band(leftDistance, accent.bandCenter, accent.bandWidth);
  let rightBand = _vgsl_34e9ddaa__band(rightDistance, accent.bandCenter, accent.bandWidth);
  let lowerBand = _vgsl_34e9ddaa__band(baseDistance, accent.bandCenter, accent.bandWidth);
  // The studio key is on the right: the left internal return is broadest and
  // darkest, while the base is dominated by its warm reflected rim.
  let innerBand = max(leftBand, max(rightBand * 0.68, lowerBand * 0.38));
  let frontRim = max(
    _vgsl_34e9ddaa__rim(leftDistance, accent.bandWidth * 0.55),
    max(
      _vgsl_34e9ddaa__rim(rightDistance, accent.bandWidth * 0.55),
      _vgsl_34e9ddaa__rim(baseDistance, accent.bandWidth * 0.55),
    ),
  );
  let baseRim = _vgsl_34e9ddaa__band(baseDistance, 0.0, accent.bandWidth * 0.7);

  let facing = clamp(dot(view, normal), 0.0, 1.0);
  let fresnel = _vgsl_fe71c942__dielectricFresnel(params.fresnelF0, facing);
  let bevel = pow(clamp(1.0 - abs(normal.z), 0.0, 1.0), 2.2);
  let coverage = clamp(
    accent.baseReflection
      + innerBand * accent.bandStrength
      + bevel * (0.18 + fresnel * 0.48),
    0.0,
    0.56,
  );

  let reflectedLuminance = dot(reflected, vec3f(0.2126, 0.7152, 0.0722));
  let panel = smoothstep(0.08, 0.72, reflectedLuminance);
  let neutralBand = vec3f(0.052, 0.057, 0.066);
  let reflectedTone = max(reflected * accent.highlightStrength, vec3f(0.0));
  let tone = mix(neutralBand, reflectedTone, panel);
  let neutralRim = vec3f(0.92, 0.95, 1.0)
    * (bevel + frontRim * 0.72)
    * accent.rimStrength;
  let warmBaseRim = vec3f(1.0, 0.91, 0.78) * baseRim * accent.baseRimStrength;

  return vec4f(tone * coverage + neutralRim + warmBaseRim, coverage);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\glass\\glass-common.wgsl
// Uniform layout and optical helpers shared by the two glass interfaces.

      
     

 struct _vgsl_fe71c942__Glass {
  viewProjection: mat4x4f,
  environmentRotation: mat4x4f,
  cameraPosition: vec3f,
  /** Beer-Lambert absorption per scene unit, in linear RGB. */
  absorption: vec3f,
  /** The cross-section, wound counter-clockwise, as \`types.ts\` derives it. */
  prismA: vec2f,
  prismB: vec2f,
  prismC: vec2f,
  environmentSize: vec2f,
  frontZ: f32,
  backZ: f32,
  ior: f32,
  reflectionStrength: f32,
  environmentExposure: f32,
  environmentDebug: f32,
  environmentTexelAngle: f32,
  /** Schlick reflectance at normal incidence, derived from \`ior\` on the CPU. */
  fresnelF0: f32,
  /** AB, BC, CA, front and back as \`(normal, offset)\`. */
  prismPlanes: array<vec4f, 5>,
}

 fn _vgsl_fe71c942__glassEnvironment(
  direction: vec3f,
  params: _vgsl_fe71c942__Glass,
  studioEnvironment: texture_2d<f32>,
  debugEnvironment: texture_2d<f32>,
  environmentSampler: sampler,
  lod: f32,
) -> vec3f {
  let rotatedDirection = _vgsl_6c9670e1__rotateEnvironmentDirection(
    direction,
    params.environmentRotation,
  );
  let maxLod = f32(textureNumLevels(studioEnvironment) - 1u);
  let safeLod = clamp(lod, 0.0, maxLod);
  if (params.environmentDebug > 0.5) {
    return _vgsl_ce01ff94__sample_env(
      debugEnvironment,
      environmentSampler,
      rotatedDirection,
      safeLod,
      params.environmentSize,
    ) * params.environmentExposure;
  }
  return _vgsl_ce01ff94__sample_env(
    studioEnvironment,
    environmentSampler,
    rotatedDirection,
    safeLod,
    params.environmentSize,
  ) * params.environmentExposure;
}

 fn _vgsl_fe71c942__glassEnvironmentLod(direction: vec3f, params: _vgsl_fe71c942__Glass) -> f32 {
  return _vgsl_ce01ff94__env_lod(
    0.0,
    dpdx(direction),
    dpdy(direction),
    params.environmentTexelAngle,
  );
}

 fn _vgsl_fe71c942__dielectricFresnel(f0: f32, facing: f32) -> f32 {
  let oneMinusFacing = 1.0 - clamp(facing, 0.0, 1.0);
  let squared = oneMinusFacing * oneMinusFacing;
  let fifth = squared * squared * oneMinusFacing;
  return f0 + (1.0 - f0) * fifth;
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment-map-common.wgsl
const _vgsl_ce01ff94__PI: f32 = 3.141592653589793;

// Copied from the environment-map and transmission examples. Texture v=0 is
// the zenith and v=1 the nadir, so the direction-to-texture Y convention stays
// explicit and shared by every reflection/refraction path.
 fn _vgsl_ce01ff94__equirect_uv(direction: vec3f) -> vec2f {
  let d = normalize(direction);
  return vec2f(
    atan2(d.z, d.x) / (2.0 * _vgsl_ce01ff94__PI) + 0.5,
    acos(clamp(d.y, -1.0, 1.0)) / _vgsl_ce01ff94__PI,
  );
}

 

/** Selects the prefiltered level matching the direction's angular footprint. */
 fn _vgsl_ce01ff94__env_lod(
  cone: f32,
  ddx: vec3f,
  ddy: vec3f,
  texel_angle: f32,
) -> f32 {
  let footprint = max(length(ddx), length(ddy));
  return max(log2(max(cone, footprint) / texel_angle), 0.0);
}

/**
 * One texture fetch with the examples' smooth reconstruction. \`size\` is level
 * zero's extent and \`lod\` may be fractional for trilinear mip blending.
 */
 fn _vgsl_ce01ff94__sample_env(
  env: texture_2d<f32>,
  env_samp: sampler,
  direction: vec3f,
  lod: f32,
  size: vec2f,
) -> vec3f {
  let level_size = max(size / exp2(lod), vec2f(2.0));
  let texel = _vgsl_ce01ff94__equirect_uv(direction) * level_size - 0.5;
  let corner = floor(texel);
  let f = fract(texel);
  let uv = (corner + f * f * (3.0 - 2.0 * f) + 0.5) / level_size;
  return textureSampleLevel(env, env_samp, uv, lod).rgb;
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\environment\\environment.wgsl
// The deliberately sparse studio the prism reflects.
//
// It started as \`glass-fractal\`'s nine-panel baked cubemap, but this shot only
// needs three intentional surfaces: a dark back-left wall, a cool right key and
// a neutral strip below the prism. Defining them here keeps the environment editable
// in one WGSL file; \`environment-bake.wgsl\` rasterizes it once into the same 360\xB0 HDR
// texture layout used by the environment-map and transmission examples.
//
// The final line replays the round trip the asset used to perform \u2014 encode to
// gamma 2.2, decode as sRGB \u2014 so the values a reflection reads here are the values
// a reflection reads there, including the small mismatch between those two curves.
//
// The glass has no material roughness cone, but its pixel footprint can still
// select a prefiltered mip when a reflection compresses this map on screen.

     



/** A back-left wall, soft center fill and dominant right key. */


/**
 * How much of \`panel\` a ray heading in \`direction\` sees: a rectangle projected
 * onto the sphere, feathered at its border so its edge does not alias in a
 * mirror-smooth reflection.
 */


/** Rotates a reflection into the studio's frame. Copied from \`glass-fractal\`. */
 fn _vgsl_6c9670e1__rotateEnvironmentDirection(direction: vec3f, rotation: mat4x4f) -> vec3f {
  return normalize((rotation * vec4f(direction, 0.0)).xyz);
}

/** Radiance arriving from \`direction\`, in linear RGB. */
 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\previews\\y6ryhvw\\vendor\\vgpu-wgsl-std-0.6.0\\package\\src\\color\\index.wgsl


 

 

 

 

 

 

 

 

 

 
`,reflection:{bindings:[{group:0,binding:0,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_34e9ddaa___vgsl_fe71c942__Glass"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_34e9ddaa___vgsl_fe71c942__Glass",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"environmentRotation",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"cameraPosition",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"absorption",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismA",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismB",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismC",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"environmentSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"frontZ",type:{kind:"scalar",name:"f32"}},{name:"backZ",type:{kind:"scalar",name:"f32"}},{name:"ior",type:{kind:"scalar",name:"f32"}},{name:"reflectionStrength",type:{kind:"scalar",name:"f32"}},{name:"environmentExposure",type:{kind:"scalar",name:"f32"}},{name:"environmentDebug",type:{kind:"scalar",name:"f32"}},{name:"environmentTexelAngle",type:{kind:"scalar",name:"f32"}},{name:"fresnelF0",type:{kind:"scalar",name:"f32"}},{name:"prismPlanes",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_34e9ddaa___vgsl_fe71c942__Glass"},align:16,size:304,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"environmentRotation",offset:64,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentRotation",mangledName:"environmentRotation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"environmentRotation[]",mangledName:"environmentRotation[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"cameraPosition",offset:128,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"cameraPosition",mangledName:"cameraPosition",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"absorption",offset:144,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"absorption",mangledName:"absorption",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismA",offset:160,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismA",mangledName:"prismA",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismB",offset:168,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismB",mangledName:"prismB",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismC",offset:176,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismC",mangledName:"prismC",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"environmentSize",offset:184,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentSize",mangledName:"environmentSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"frontZ",offset:192,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"frontZ",mangledName:"frontZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"backZ",offset:196,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"backZ",mangledName:"backZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ior",offset:200,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ior",mangledName:"ior",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"reflectionStrength",offset:204,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"reflectionStrength",mangledName:"reflectionStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentExposure",offset:208,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentExposure",mangledName:"environmentExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentDebug",offset:212,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentDebug",mangledName:"environmentDebug",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentTexelAngle",offset:216,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentTexelAngle",mangledName:"environmentTexelAngle",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"fresnelF0",offset:220,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"fresnelF0",mangledName:"fresnelF0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismPlanes",offset:224,align:16,size:80,type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},layout:{name:"prismPlanes",mangledName:"prismPlanes",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},align:16,size:80,stride:16,element:{name:"prismPlanes[]",mangledName:"prismPlanes[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16},runtimeSized:!1}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:304}}},{group:0,binding:1,name:"accent",mangledName:"accent",type:{kind:"identifier",name:"_vgsl_34e9ddaa__GlassAccent",mangledName:"_vgsl_34e9ddaa___vgsl_34e9ddaa__GlassAccent"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_34e9ddaa__GlassAccent",mangledName:"_vgsl_34e9ddaa___vgsl_34e9ddaa__GlassAccent",members:[{name:"bandCenter",type:{kind:"scalar",name:"f32"}},{name:"bandWidth",type:{kind:"scalar",name:"f32"}},{name:"bandStrength",type:{kind:"scalar",name:"f32"}},{name:"baseReflection",type:{kind:"scalar",name:"f32"}},{name:"rimStrength",type:{kind:"scalar",name:"f32"}},{name:"baseRimStrength",type:{kind:"scalar",name:"f32"}},{name:"environmentLodBias",type:{kind:"scalar",name:"f32"}},{name:"highlightStrength",type:{kind:"scalar",name:"f32"}}]},layout:{name:"accent",mangledName:"accent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_34e9ddaa__GlassAccent",mangledName:"_vgsl_34e9ddaa___vgsl_34e9ddaa__GlassAccent"},align:4,size:32,members:[{name:"bandCenter",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"bandCenter",mangledName:"bandCenter",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"bandWidth",offset:4,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"bandWidth",mangledName:"bandWidth",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"bandStrength",offset:8,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"bandStrength",mangledName:"bandStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"baseReflection",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"baseReflection",mangledName:"baseReflection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rimStrength",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rimStrength",mangledName:"rimStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"baseRimStrength",offset:20,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"baseRimStrength",mangledName:"baseRimStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentLodBias",offset:24,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentLodBias",mangledName:"environmentLodBias",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"highlightStrength",offset:28,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"highlightStrength",mangledName:"highlightStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:32}}},{group:0,binding:2,name:"studioEnvironment",mangledName:"studioEnvironment",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:3,name:"debugEnvironment",mangledName:"debugEnvironment",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:4,name:"environmentSampler",mangledName:"environmentSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}}],entryPoints:[{name:"vs_main",mangledName:"vs_main",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[{name:"position",location:0,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"normal",location:1,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]},{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3},{group:0,binding:4}],samplingPairs:[{texture:{group:0,binding:3},sampler:{group:0,binding:4},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:4},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_34e9ddaa__GlassAccent",mangledName:"_vgsl_34e9ddaa___vgsl_34e9ddaa__GlassAccent",members:[{name:"bandCenter",type:{kind:"scalar",name:"f32"}},{name:"bandWidth",type:{kind:"scalar",name:"f32"}},{name:"bandStrength",type:{kind:"scalar",name:"f32"}},{name:"baseReflection",type:{kind:"scalar",name:"f32"}},{name:"rimStrength",type:{kind:"scalar",name:"f32"}},{name:"baseRimStrength",type:{kind:"scalar",name:"f32"}},{name:"environmentLodBias",type:{kind:"scalar",name:"f32"}},{name:"highlightStrength",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_34e9ddaa__VertexOut",mangledName:"_vgsl_34e9ddaa___vgsl_34e9ddaa__VertexOut",members:[{name:"position",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"worldPosition",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"worldNormal",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]},{name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_34e9ddaa___vgsl_fe71c942__Glass",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"environmentRotation",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"cameraPosition",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"absorption",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismA",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismB",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismC",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"environmentSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"frontZ",type:{kind:"scalar",name:"f32"}},{name:"backZ",type:{kind:"scalar",name:"f32"}},{name:"ior",type:{kind:"scalar",name:"f32"}},{name:"reflectionStrength",type:{kind:"scalar",name:"f32"}},{name:"environmentExposure",type:{kind:"scalar",name:"f32"}},{name:"environmentDebug",type:{kind:"scalar",name:"f32"}},{name:"environmentTexelAngle",type:{kind:"scalar",name:"f32"}},{name:"fresnelF0",type:{kind:"scalar",name:"f32"}},{name:"prismPlanes",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_fe71c942__Glass",mangledName:"_vgsl_34e9ddaa___vgsl_fe71c942__Glass"},align:16,size:304,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"environmentRotation",offset:64,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentRotation",mangledName:"environmentRotation",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"environmentRotation[]",mangledName:"environmentRotation[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"cameraPosition",offset:128,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"cameraPosition",mangledName:"cameraPosition",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"absorption",offset:144,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"absorption",mangledName:"absorption",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismA",offset:160,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismA",mangledName:"prismA",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismB",offset:168,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismB",mangledName:"prismB",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismC",offset:176,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismC",mangledName:"prismC",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"environmentSize",offset:184,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"environmentSize",mangledName:"environmentSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"frontZ",offset:192,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"frontZ",mangledName:"frontZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"backZ",offset:196,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"backZ",mangledName:"backZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ior",offset:200,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ior",mangledName:"ior",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"reflectionStrength",offset:204,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"reflectionStrength",mangledName:"reflectionStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentExposure",offset:208,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentExposure",mangledName:"environmentExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentDebug",offset:212,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentDebug",mangledName:"environmentDebug",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentTexelAngle",offset:216,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentTexelAngle",mangledName:"environmentTexelAngle",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"fresnelF0",offset:220,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"fresnelF0",mangledName:"fresnelF0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismPlanes",offset:224,align:16,size:80,type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},layout:{name:"prismPlanes",mangledName:"prismPlanes",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},count:5,countExpression:"5"},align:16,size:80,stride:16,element:{name:"prismPlanes[]",mangledName:"prismPlanes[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16},runtimeSized:!1}}]},{name:"accent",mangledName:"accent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_34e9ddaa__GlassAccent",mangledName:"_vgsl_34e9ddaa___vgsl_34e9ddaa__GlassAccent"},align:4,size:32,members:[{name:"bandCenter",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"bandCenter",mangledName:"bandCenter",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"bandWidth",offset:4,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"bandWidth",mangledName:"bandWidth",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"bandStrength",offset:8,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"bandStrength",mangledName:"bandStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"baseReflection",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"baseReflection",mangledName:"baseReflection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rimStrength",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rimStrength",mangledName:"rimStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"baseRimStrength",offset:20,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"baseRimStrength",mangledName:"baseRimStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"environmentLodBias",offset:24,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"environmentLodBias",mangledName:"environmentLodBias",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"highlightStrength",offset:28,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"highlightStrength",mangledName:"highlightStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:9695e4a2af2f80e1",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"glassEnvironment",resolvedName:"_vgsl_fe71c942__glassEnvironment",parameterNames:["direction","params","studioEnvironment","debugEnvironment","environmentSampler","lod"]},{name:"glassEnvironmentLod",resolvedName:"_vgsl_fe71c942__glassEnvironmentLod",parameterNames:["direction","params"]},{name:"dielectricFresnel",resolvedName:"_vgsl_fe71c942__dielectricFresnel",parameterNames:["f0","facing"]},{name:"equirect_uv",resolvedName:"_vgsl_ce01ff94__equirect_uv",parameterNames:["direction"]},{name:"env_lod",resolvedName:"_vgsl_ce01ff94__env_lod",parameterNames:["cone","ddx","ddy","texel_angle"]},{name:"sample_env",resolvedName:"_vgsl_ce01ff94__sample_env",parameterNames:["env","env_samp","direction","lod","size"]},{name:"rotateEnvironmentDirection",resolvedName:"_vgsl_6c9670e1__rotateEnvironmentDirection",parameterNames:["direction","rotation"]}]})});var Bk,Fk,Ok=w(()=>{Bk=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Bk),e),Fk=Bk({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\presentation\\present.wgsl
@group(0) @binding(0) var sceneTexture: texture_2d<f32>;

struct _vgsl_874506dd__PresentParams {
  backgroundColor: vec3f,
  exposure: f32,
  revealProgress: f32,
  toneMapping: u32,
}

@group(0) @binding(1) var<uniform> params: _vgsl_874506dd__PresentParams;

@fragment
fn fs_main(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let scene = textureLoad(sceneTexture, vec2i(position.xy), 0).rgb
    * max(params.exposure, 0.0);
  let presented = _vgsl_05089c1d__linearToSrgb3(
    _vgsl_7cd521c0__applyPrismToneMapping(scene, params.toneMapping),
  );
  let reveal = clamp(params.revealProgress, 0.0, 1.0);
  if (reveal >= 1.0) { return vec4f(presented, 1.0); }
  return vec4f(mix(params.backgroundColor, presented, reveal), 1.0);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\previews\\y6ryhvw\\vendor\\vgpu-wgsl-std-0.6.0\\package\\src\\color\\index.wgsl
fn _vgsl_05089c1d__luminance(value: vec3f) -> f32 {
  return dot(value, vec3f(0.2126, 0.7152, 0.0722));
}

 

 

 

 

 fn _vgsl_05089c1d__linearToSrgb(value: f32) -> f32 {
  if (value <= 0.0031308) {
    return value * 12.92;
  }
  return 1.055 * pow(value, 1.0 / 2.4) - 0.055;
}

 fn _vgsl_05089c1d__linearToSrgb3(value: vec3f) -> vec3f {
  return vec3f(_vgsl_05089c1d__linearToSrgb(value.r), _vgsl_05089c1d__linearToSrgb(value.g), _vgsl_05089c1d__linearToSrgb(value.b));
}

 

 fn _vgsl_05089c1d__tonemapAces(value: vec3f) -> vec3f {
  let a = 2.51;
  let b = 0.03;
  let c = 2.43;
  let d = 0.59;
  let e = 0.14;
  return clamp((value * (a * value + b)) / (value * (c * value + d) + e), vec3f(0.0), vec3f(1.0));
}

 fn _vgsl_05089c1d__tonemapReinhard(value: vec3f) -> vec3f {
  return value / (1.0 + _vgsl_05089c1d__luminance(value));
}

 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\presentation\\tone-mapping.wgsl
fn _vgsl_7cd521c0__tonemapNeutral(value: vec3f) -> vec3f {
  var color = max(value, vec3f(0.0));
  let startCompression = 0.76;
  let desaturation = 0.15;
  let lowest = min(color.r, min(color.g, color.b));
  let offset = select(0.04, lowest - 6.25 * lowest * lowest, lowest < 0.08);
  color -= vec3f(offset);

  let peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) {
    return color;
  }

  let distance = 1.0 - startCompression;
  let compressedPeak = 1.0 - distance * distance /
    (peak + distance - startCompression);
  color *= compressedPeak / max(peak, 0.0001);
  let amount = 1.0 - 1.0 /
    (desaturation * (peak - compressedPeak) + 1.0);
  return mix(color, vec3f(compressedPeak), amount);
}

 fn _vgsl_7cd521c0__applyPrismToneMapping(value: vec3f, mode: u32) -> vec3f {
  let color = max(value, vec3f(0.0));
  if (mode == 1u) {
    return clamp(_vgsl_7cd521c0__tonemapNeutral(color), vec3f(0.0), vec3f(1.0));
  }
  if (mode == 2u) {
    return clamp(_vgsl_05089c1d__tonemapReinhard(color), vec3f(0.0), vec3f(1.0));
  }
  if (mode == 3u) {
    return clamp(color, vec3f(0.0), vec3f(1.0));
  }
  return _vgsl_05089c1d__tonemapAces(color);
}
`,reflection:{bindings:[{group:0,binding:0,name:"sceneTexture",mangledName:"sceneTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_874506dd__PresentParams",mangledName:"_vgsl_874506dd___vgsl_874506dd__PresentParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_874506dd__PresentParams",mangledName:"_vgsl_874506dd___vgsl_874506dd__PresentParams",members:[{name:"backgroundColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"exposure",type:{kind:"scalar",name:"f32"}},{name:"revealProgress",type:{kind:"scalar",name:"f32"}},{name:"toneMapping",type:{kind:"scalar",name:"u32"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_874506dd__PresentParams",mangledName:"_vgsl_874506dd___vgsl_874506dd__PresentParams"},align:16,size:32,members:[{name:"backgroundColor",offset:0,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"backgroundColor",mangledName:"backgroundColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"exposure",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"exposure",mangledName:"exposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"revealProgress",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"revealProgress",mangledName:"revealProgress",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"toneMapping",offset:20,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"toneMapping",mangledName:"toneMapping",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:32}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_874506dd__PresentParams",mangledName:"_vgsl_874506dd___vgsl_874506dd__PresentParams",members:[{name:"backgroundColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"exposure",type:{kind:"scalar",name:"f32"}},{name:"revealProgress",type:{kind:"scalar",name:"f32"}},{name:"toneMapping",type:{kind:"scalar",name:"u32"}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_874506dd__PresentParams",mangledName:"_vgsl_874506dd___vgsl_874506dd__PresentParams"},align:16,size:32,members:[{name:"backgroundColor",offset:0,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"backgroundColor",mangledName:"backgroundColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"exposure",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"exposure",mangledName:"exposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"revealProgress",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"revealProgress",mangledName:"revealProgress",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"toneMapping",offset:20,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"toneMapping",mangledName:"toneMapping",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:88a0df28efa42004",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"luminance",resolvedName:"_vgsl_05089c1d__luminance",parameterNames:["value"]},{name:"linearToSrgb",resolvedName:"_vgsl_05089c1d__linearToSrgb",parameterNames:["value"]},{name:"linearToSrgb3",resolvedName:"_vgsl_05089c1d__linearToSrgb3",parameterNames:["value"]},{name:"tonemapAces",resolvedName:"_vgsl_05089c1d__tonemapAces",parameterNames:["value"]},{name:"tonemapReinhard",resolvedName:"_vgsl_05089c1d__tonemapReinhard",parameterNames:["value"]},{name:"applyPrismToneMapping",resolvedName:"_vgsl_7cd521c0__applyPrismToneMapping",parameterNames:["value","mode"]}]})});var Uk,Of,jv=w(()=>{Uk=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Uk),e),Of=Uk({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\shadow\\shadow.wgsl
struct _vgsl_08b4821d__PrismShadow {
  viewProjection: mat4x4f,
  color: vec3f,
  opacity: f32,
  farStrength: f32,
}

@group(0) @binding(0) var<uniform> shadow: _vgsl_08b4821d__PrismShadow;

struct _vgsl_08b4821d__VertexOut {
  @builtin(position) position: vec4f,
  @location(0) coverage: f32,
  @location(1) travel: f32,
};

@vertex
fn vs_main(
  @location(0) position: vec2f,
  @location(1) coverage: f32,
  @location(2) travel: f32,
) -> _vgsl_08b4821d__VertexOut {
  var out: _vgsl_08b4821d__VertexOut;
  out.position = shadow.viewProjection * vec4f(position, 0.0, 1.0);
  out.coverage = coverage;
  out.travel = travel;
  return out;
}

fn _vgsl_08b4821d__shadowCoverage(in: _vgsl_08b4821d__VertexOut) -> f32 {
  let longitudinal = mix(1.0, shadow.farStrength, smoothstep(0.0, 1.0, in.travel));
  return clamp(in.coverage * shadow.opacity * longitudinal, 0.0, 0.95);
}

@fragment
fn fs_main(in: _vgsl_08b4821d__VertexOut) -> @location(0) vec4f {
  let alpha = _vgsl_08b4821d__shadowCoverage(in);
  return vec4f(shadow.color * alpha, alpha);
}

@fragment
fn fs_debug(in: _vgsl_08b4821d__VertexOut) -> @location(0) vec4f {
  let coverage = _vgsl_08b4821d__shadowCoverage(in);
  return vec4f(vec3f(coverage), 1.0);
}
`,reflection:{bindings:[{group:0,binding:0,name:"shadow",mangledName:"shadow",type:{kind:"identifier",name:"_vgsl_08b4821d__PrismShadow",mangledName:"_vgsl_08b4821d___vgsl_08b4821d__PrismShadow"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_08b4821d__PrismShadow",mangledName:"_vgsl_08b4821d___vgsl_08b4821d__PrismShadow",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"color",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"opacity",type:{kind:"scalar",name:"f32"}},{name:"farStrength",type:{kind:"scalar",name:"f32"}}]},layout:{name:"shadow",mangledName:"shadow",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_08b4821d__PrismShadow",mangledName:"_vgsl_08b4821d___vgsl_08b4821d__PrismShadow"},align:16,size:96,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"color",offset:64,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"color",mangledName:"color",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"opacity",offset:76,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"opacity",mangledName:"opacity",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"farStrength",offset:80,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"farStrength",mangledName:"farStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:96}}}],entryPoints:[{name:"vs_main",mangledName:"vs_main",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[{name:"position",location:0,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"coverage",location:1,type:{kind:"scalar",name:"f32"}},{name:"travel",location:2,type:{kind:"scalar",name:"f32"}}]},{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0}],samplingPairs:[]},{name:"fs_debug",mangledName:"fs_debug",stage:"fragment",bindings:[{group:0,binding:0}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_08b4821d__PrismShadow",mangledName:"_vgsl_08b4821d___vgsl_08b4821d__PrismShadow",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"color",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"opacity",type:{kind:"scalar",name:"f32"}},{name:"farStrength",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_08b4821d__VertexOut",mangledName:"_vgsl_08b4821d___vgsl_08b4821d__VertexOut",members:[{name:"position",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"coverage",type:{kind:"scalar",name:"f32"}},{name:"travel",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"shadow",mangledName:"shadow",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_08b4821d__PrismShadow",mangledName:"_vgsl_08b4821d___vgsl_08b4821d__PrismShadow"},align:16,size:96,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"color",offset:64,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"color",mangledName:"color",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"opacity",offset:76,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"opacity",mangledName:"opacity",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"farStrength",offset:80,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"farStrength",mangledName:"farStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:1095b3e37a8260d3",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});var Gk,qk,Vk=w(()=>{Gk=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Gk),e),qk=Gk({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\wall\\wall-low.wgsl
const _vgsl_27a81ee2__GLOBAL_LIGHT_MASK_ASPECT = 1.5;

@group(0) @binding(0) var<uniform> params: _vgsl_e75165fc__LightWall;
@group(0) @binding(1) var wallMaterial: texture_2d<f32>;
@group(0) @binding(2) var wallLighting: texture_2d<f32>;
@group(0) @binding(3) var materialSampler: sampler;

struct _vgsl_27a81ee2__VertexOut {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
  @location(1) worldPosition: vec2f,
};

@vertex
fn vs_main(@builtin(vertex_index) index: u32) -> _vgsl_27a81ee2__VertexOut {
  let corners = array<vec2f, 6>(
    vec2f(0.0, 1.0), vec2f(1.0, 1.0), vec2f(1.0, 0.0),
    vec2f(0.0, 1.0), vec2f(1.0, 0.0), vec2f(0.0, 0.0),
  );
  let uv = corners[index];
  let worldPosition = _vgsl_e75165fc__wallPoint(params, uv);
  var out: _vgsl_27a81ee2__VertexOut;
  out.position = params.viewProjection * vec4f(worldPosition, 0.0, 1.0);
  out.uv = uv;
  out.worldPosition = worldPosition;
  return out;
}

fn _vgsl_27a81ee2__globalLightUv(screenUv: vec2f) -> vec2f {
  let wallAspect = params.wallHalfExtent.x / max(params.wallHalfExtent.y, 0.001);
  var uv = screenUv;
  if (wallAspect > _vgsl_27a81ee2__GLOBAL_LIGHT_MASK_ASPECT) {
    uv.y = screenUv.y * _vgsl_27a81ee2__GLOBAL_LIGHT_MASK_ASPECT / wallAspect;
  } else {
    uv.x = (screenUv.x - 0.5) * wallAspect / _vgsl_27a81ee2__GLOBAL_LIGHT_MASK_ASPECT + 0.5;
  }
  return clamp(uv, vec2f(0.001), vec2f(0.999));
}

fn _vgsl_27a81ee2__shadowContrastCurve(value: f32, contrast: f32, pivot: f32) -> f32 {
  let safePivot = clamp(pivot, 0.001, 0.999);
  let safeContrast = max(contrast, 0.001);
  if (value < safePivot) {
    return safePivot * pow(value / safePivot, safeContrast);
  }
  return 1.0 - (1.0 - safePivot) * pow(
    (1.0 - value) / (1.0 - safePivot),
    safeContrast,
  );
}

fn _vgsl_27a81ee2__wallNormal(worldPosition: vec2f) -> vec3f {
  let material = textureSample(
    wallMaterial,
    materialSampler,
    worldPosition / max(params.materialWorldScale, 0.001),
  );
  let normalXy = (material.gb * 2.0 - 1.0) * params.normalStrength;
  let limitedXy = normalXy / max(length(normalXy), 1.0);
  return normalize(vec3f(
    limitedXy,
    sqrt(max(1.0 - dot(limitedXy, limitedXy), 0.0001)),
  ));
}

@fragment
fn fs_main(in: _vgsl_27a81ee2__VertexOut) -> @location(0) vec4f {
  let globalLight = textureSample(
    wallLighting,
    materialSampler,
    _vgsl_27a81ee2__globalLightUv(in.uv),
  ).r;
  let globalLightLinear = pow(
    clamp(globalLight, 0.0, 1.0),
    max(params.globalLightTransfer, 0.001),
  );
  let globalLightShaped = _vgsl_27a81ee2__shadowContrastCurve(
    globalLightLinear,
    params.shadowContrast,
    params.shadowPivot,
  );
  let groundingOffset = vec2f(
    in.worldPosition.x - params.prismCenter.x,
    params.prismCenter.y - in.worldPosition.y,
  );
  let groundingUv = clamp(
    groundingOffset / params.groundingScale + vec2f(0.5),
    vec2f(0.001),
    vec2f(0.999),
  );
  let grounding = textureSample(wallLighting, materialSampler, groundingUv);
  let ao = mix(1.0, grounding.b, params.prismAoStrength);
  let exposure = mix(
    params.shadowFloor,
    params.highlightExposure,
    globalLightShaped,
  );
  let normal = _vgsl_27a81ee2__wallNormal(in.worldPosition);
  let lightFacing = max(dot(normal, normalize(params.lightDirection)), 0.0);
  let diffuse = mix(params.ambient, 1.0, lightFacing);
  let albedo = _vgsl_05089c1d__srgbToLinear3(params.wallColor) * 0.8;
  let direct = albedo * diffuse;
  let globalDiffuse = mix(0.25, 1.0, lightFacing);
  let illumination = vec3f(
    globalLightShaped * params.ambientLightStrength * 0.8 * globalDiffuse,
  );
  return vec4f(max((direct * exposure + illumination) * ao, vec3f(0.0)), 1.0);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\previews\\y6ryhvw\\vendor\\vgpu-wgsl-std-0.6.0\\package\\src\\color\\index.wgsl


 

 fn _vgsl_05089c1d__srgbToLinear(value: f32) -> f32 {
  if (value <= 0.04045) {
    return value / 12.92;
  }
  return pow((value + 0.055) / 1.055, 2.4);
}

 fn _vgsl_05089c1d__srgbToLinear3(value: vec3f) -> vec3f {
  return vec3f(_vgsl_05089c1d__srgbToLinear(value.r), _vgsl_05089c1d__srgbToLinear(value.g), _vgsl_05089c1d__srgbToLinear(value.b));
}

 

 

 

 

 

 

 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\wall\\wall-common.wgsl

// The art-directed PNG is stored in an unorm KTX channel. Decode its visual
// (sRGB-like) luminance before using it as incident light in the linear HDR
// composition. This restores the authored separation between soft shadows.
 struct _vgsl_e75165fc__LightWall {
  viewProjection: mat4x4f,
  wallHalfExtent: vec2f,
  wallColor: vec3f,
  prismCenter: vec2f,
  lightDirection: vec3f,
  materialWorldScale: f32,
  normalStrength: f32,
  microNormalFrequency: f32,
  microNormalStrength: f32,
  ambient: f32,
  ambientLightStrength: f32,
  globalLightTransfer: f32,
  shadowContrast: f32,
  shadowPivot: f32,
  shadowFloor: f32,
  highlightExposure: f32,
  prismShadowStrength: f32,
  prismAoStrength: f32,
  groundingScale: f32,
}

 

 fn _vgsl_e75165fc__wallPoint(params: _vgsl_e75165fc__LightWall, uv: vec2f) -> vec2f {
  return (uv - vec2f(0.5)) * vec2f(2.0, -2.0) * params.wallHalfExtent;
}



 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\shared\\glass-grounding.wgsl
/** Deepens the already-baked glass shadow/AO without another target or draw. */
 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\wall\\wall-normal.wgsl








 

 

 

 
`,reflection:{bindings:[{group:0,binding:0,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_27a81ee2___vgsl_e75165fc__LightWall"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_27a81ee2___vgsl_e75165fc__LightWall",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismCenter",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"lightDirection",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"materialWorldScale",type:{kind:"scalar",name:"f32"}},{name:"normalStrength",type:{kind:"scalar",name:"f32"}},{name:"microNormalFrequency",type:{kind:"scalar",name:"f32"}},{name:"microNormalStrength",type:{kind:"scalar",name:"f32"}},{name:"ambient",type:{kind:"scalar",name:"f32"}},{name:"ambientLightStrength",type:{kind:"scalar",name:"f32"}},{name:"globalLightTransfer",type:{kind:"scalar",name:"f32"}},{name:"shadowContrast",type:{kind:"scalar",name:"f32"}},{name:"shadowPivot",type:{kind:"scalar",name:"f32"}},{name:"shadowFloor",type:{kind:"scalar",name:"f32"}},{name:"highlightExposure",type:{kind:"scalar",name:"f32"}},{name:"prismShadowStrength",type:{kind:"scalar",name:"f32"}},{name:"prismAoStrength",type:{kind:"scalar",name:"f32"}},{name:"groundingScale",type:{kind:"scalar",name:"f32"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_27a81ee2___vgsl_e75165fc__LightWall"},align:16,size:192,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismCenter",offset:96,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismCenter",mangledName:"prismCenter",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"lightDirection",offset:112,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"lightDirection",mangledName:"lightDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"materialWorldScale",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"materialWorldScale",mangledName:"materialWorldScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalStrength",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalStrength",mangledName:"normalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalFrequency",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalFrequency",mangledName:"microNormalFrequency",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalStrength",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalStrength",mangledName:"microNormalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambient",offset:140,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambient",mangledName:"ambient",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambientLightStrength",offset:144,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambientLightStrength",mangledName:"ambientLightStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"globalLightTransfer",offset:148,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"globalLightTransfer",mangledName:"globalLightTransfer",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowContrast",offset:152,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowContrast",mangledName:"shadowContrast",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowPivot",offset:156,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowPivot",mangledName:"shadowPivot",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowFloor",offset:160,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowFloor",mangledName:"shadowFloor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"highlightExposure",offset:164,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"highlightExposure",mangledName:"highlightExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismShadowStrength",offset:168,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismShadowStrength",mangledName:"prismShadowStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismAoStrength",offset:172,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismAoStrength",mangledName:"prismAoStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"groundingScale",offset:176,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"groundingScale",mangledName:"groundingScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:192}}},{group:0,binding:1,name:"wallMaterial",mangledName:"wallMaterial",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"wallLighting",mangledName:"wallLighting",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:3,name:"materialSampler",mangledName:"materialSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}}],entryPoints:[{name:"vs_main",mangledName:"vs_main",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[]},{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_27a81ee2__VertexOut",mangledName:"_vgsl_27a81ee2___vgsl_27a81ee2__VertexOut",members:[{name:"position",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"uv",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"worldPosition",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}}]},{name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_27a81ee2___vgsl_e75165fc__LightWall",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismCenter",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"lightDirection",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"materialWorldScale",type:{kind:"scalar",name:"f32"}},{name:"normalStrength",type:{kind:"scalar",name:"f32"}},{name:"microNormalFrequency",type:{kind:"scalar",name:"f32"}},{name:"microNormalStrength",type:{kind:"scalar",name:"f32"}},{name:"ambient",type:{kind:"scalar",name:"f32"}},{name:"ambientLightStrength",type:{kind:"scalar",name:"f32"}},{name:"globalLightTransfer",type:{kind:"scalar",name:"f32"}},{name:"shadowContrast",type:{kind:"scalar",name:"f32"}},{name:"shadowPivot",type:{kind:"scalar",name:"f32"}},{name:"shadowFloor",type:{kind:"scalar",name:"f32"}},{name:"highlightExposure",type:{kind:"scalar",name:"f32"}},{name:"prismShadowStrength",type:{kind:"scalar",name:"f32"}},{name:"prismAoStrength",type:{kind:"scalar",name:"f32"}},{name:"groundingScale",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_27a81ee2___vgsl_e75165fc__LightWall"},align:16,size:192,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismCenter",offset:96,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismCenter",mangledName:"prismCenter",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"lightDirection",offset:112,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"lightDirection",mangledName:"lightDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"materialWorldScale",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"materialWorldScale",mangledName:"materialWorldScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalStrength",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalStrength",mangledName:"normalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalFrequency",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalFrequency",mangledName:"microNormalFrequency",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalStrength",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalStrength",mangledName:"microNormalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambient",offset:140,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambient",mangledName:"ambient",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambientLightStrength",offset:144,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambientLightStrength",mangledName:"ambientLightStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"globalLightTransfer",offset:148,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"globalLightTransfer",mangledName:"globalLightTransfer",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowContrast",offset:152,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowContrast",mangledName:"shadowContrast",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowPivot",offset:156,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowPivot",mangledName:"shadowPivot",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowFloor",offset:160,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowFloor",mangledName:"shadowFloor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"highlightExposure",offset:164,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"highlightExposure",mangledName:"highlightExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismShadowStrength",offset:168,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismShadowStrength",mangledName:"prismShadowStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismAoStrength",offset:172,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismAoStrength",mangledName:"prismAoStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"groundingScale",offset:176,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"groundingScale",mangledName:"groundingScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:0faa404e2249b473",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"srgbToLinear",resolvedName:"_vgsl_05089c1d__srgbToLinear",parameterNames:["value"]},{name:"srgbToLinear3",resolvedName:"_vgsl_05089c1d__srgbToLinear3",parameterNames:["value"]},{name:"wallPoint",resolvedName:"_vgsl_e75165fc__wallPoint",parameterNames:["params","uv"]}]})});var Hk,$k,Wk=w(()=>{Hk=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Hk),e),$k=Hk({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\wall\\wall.wgsl
@group(0) @binding(0) var<uniform> params: _vgsl_e75165fc__LightWall;
@group(0) @binding(1) var wallMaterial: texture_2d<f32>;
@group(0) @binding(2) var wallLighting: texture_2d<f32>;
@group(0) @binding(3) var materialSampler: sampler;

struct _vgsl_2ce13cb4__VertexOut {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
  @location(1) worldPosition: vec2f,
};

@vertex
fn vs_main(@builtin(vertex_index) index: u32) -> _vgsl_2ce13cb4__VertexOut {
  let corners = array<vec2f, 6>(
    vec2f(0.0, 1.0), vec2f(1.0, 1.0), vec2f(1.0, 0.0),
    vec2f(0.0, 1.0), vec2f(1.0, 0.0), vec2f(0.0, 0.0),
  );
  let uv = corners[index];
  let worldPosition = _vgsl_e75165fc__wallPoint(params, uv);
  var out: _vgsl_2ce13cb4__VertexOut;
  out.position = params.viewProjection * vec4f(worldPosition, 0.0, 1.0);
  out.uv = uv;
  out.worldPosition = worldPosition;
  return out;
}

@fragment
fn fs_main(in: _vgsl_2ce13cb4__VertexOut) -> @location(0) vec4f {
  let wall = _vgsl_e75165fc__evaluateWall(
    in.worldPosition,
    in.uv,
    params,
    wallMaterial,
    wallLighting,
    materialSampler,
  );
  return vec4f(max(wall.composed, vec3f(0.0)), 1.0);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\wall\\wall-common.wgsl
const _vgsl_e75165fc__GLOBAL_LIGHT_MASK_ASPECT = 1.5;
// The art-directed PNG is stored in an unorm KTX channel. Decode its visual
// (sRGB-like) luminance before using it as incident light in the linear HDR
// composition. This restores the authored separation between soft shadows.
 struct _vgsl_e75165fc__LightWall {
  viewProjection: mat4x4f,
  wallHalfExtent: vec2f,
  wallColor: vec3f,
  prismCenter: vec2f,
  lightDirection: vec3f,
  materialWorldScale: f32,
  normalStrength: f32,
  microNormalFrequency: f32,
  microNormalStrength: f32,
  ambient: f32,
  ambientLightStrength: f32,
  globalLightTransfer: f32,
  shadowContrast: f32,
  shadowPivot: f32,
  shadowFloor: f32,
  highlightExposure: f32,
  prismShadowStrength: f32,
  prismAoStrength: f32,
  groundingScale: f32,
}

 struct _vgsl_e75165fc__WallSample {
  albedo: vec3f,
  largeNormal: vec3f,
  microNormal: vec3f,
  normal: vec3f,
  roughness: f32,
  globalLight: f32,
  prismShadow: f32,
  prismAo: f32,
  composed: vec3f,
}

 fn _vgsl_e75165fc__wallPoint(params: _vgsl_e75165fc__LightWall, uv: vec2f) -> vec2f {
  return (uv - vec2f(0.5)) * vec2f(2.0, -2.0) * params.wallHalfExtent;
}

fn _vgsl_e75165fc__shadowContrastCurve(value: f32, contrast: f32, pivot: f32) -> f32 {
  let safePivot = clamp(pivot, 0.001, 0.999);
  let safeContrast = max(contrast, 0.001);
  if (value < safePivot) {
    return safePivot * pow(value / safePivot, safeContrast);
  }
  return 1.0 - (1.0 - safePivot) * pow(
    (1.0 - value) / (1.0 - safePivot),
    safeContrast,
  );
}

 fn _vgsl_e75165fc__evaluateWall(
  worldPosition: vec2f,
  screenUv: vec2f,
  params: _vgsl_e75165fc__LightWall,
  wallMaterial: texture_2d<f32>,
  wallLighting: texture_2d<f32>,
  materialSampler: sampler,
) -> _vgsl_e75165fc__WallSample {
  let material = textureSample(
    wallMaterial,
    materialSampler,
    worldPosition / max(params.materialWorldScale, 0.001),
  );
  let normals = _vgsl_a5e8022c__evaluateWallNormalsFromMaterial(
    worldPosition,
    params.materialWorldScale,
    params.normalStrength,
    params.microNormalFrequency,
    params.microNormalStrength,
    material,
    wallMaterial,
    materialSampler,
  );
  let largeNormal = normals.large;
  let microNormal = normals.micro;
  let normal = normals.combined;
  let groundingOffset = vec2f(
    worldPosition.x - params.prismCenter.x,
    params.prismCenter.y - worldPosition.y,
  );
  let groundingUv = clamp(
    groundingOffset / params.groundingScale + vec2f(0.5),
    vec2f(0.001),
    vec2f(0.999),
  );
  // Full-bleed cover fit: wide canvases crop only the bottom of the authored
  // mask, keeping its top edge anchored; narrow canvases crop both sides.
  let wallAspect = params.wallHalfExtent.x / max(params.wallHalfExtent.y, 0.001);
  var lightingUv = screenUv;
  if (wallAspect > _vgsl_e75165fc__GLOBAL_LIGHT_MASK_ASPECT) {
    lightingUv.y = screenUv.y * _vgsl_e75165fc__GLOBAL_LIGHT_MASK_ASPECT / wallAspect;
  } else {
    lightingUv.x =
      (screenUv.x - 0.5) * wallAspect / _vgsl_e75165fc__GLOBAL_LIGHT_MASK_ASPECT + 0.5;
  }
  lightingUv = clamp(lightingUv, vec2f(0.001), vec2f(0.999));
  let globalLight = textureSample(wallLighting, materialSampler, lightingUv).r;
  let globalLightLinear = pow(
    clamp(globalLight, 0.0, 1.0),
    max(params.globalLightTransfer, 0.001),
  );
  let globalLightShaped = _vgsl_e75165fc__shadowContrastCurve(
    globalLightLinear,
    params.shadowContrast,
    params.shadowPivot,
  );
  let grounding = textureSample(wallLighting, materialSampler, groundingUv);
  let glassGrounding = _vgsl_01348419__evaluateGlassGrounding(grounding.g, grounding.b);
  let prismShadow = mix(1.0, glassGrounding.x, params.prismShadowStrength);
  let prismAo = mix(1.0, glassGrounding.y, params.prismAoStrength);
  let lightFacing = max(dot(normal, normalize(params.lightDirection)), 0.0);
  let diffuse = mix(
    params.ambient,
    1.0,
    lightFacing,
  );
  let halfDirection = normalize(normalize(params.lightDirection) + vec3f(0.0, 0.0, 1.0));
  let specularPower = mix(48.0, 4.0, material.a);
  let specular = pow(max(dot(normal, halfDirection), 0.0), specularPower)
    * mix(0.12, 0.025, material.a);
  let albedo = _vgsl_05089c1d__srgbToLinear3(params.wallColor) * material.r;
  let direct = albedo * diffuse + vec3f(specular);
  // The mask controls both the local wall exposure and the neutral incident
  // radiance. Merely adding it over a uniformly bright wall lifts its shadows,
  // then ACES compresses nearly all of the authored detail into white.
  let globalBaseExposure = mix(
    params.shadowFloor,
    params.highlightExposure,
    globalLightShaped,
  );
  let globalDiffuse = mix(0.25, 1.0, lightFacing);
  let globalSurfaceResponse = material.r * globalDiffuse;
  let globalIllumination = vec3f(
    globalLightShaped * params.ambientLightStrength * globalSurfaceResponse
  );
  let composed = (
    direct * globalBaseExposure + globalIllumination
  ) * prismShadow * prismAo;
  return _vgsl_e75165fc__WallSample(
    albedo,
    largeNormal,
    microNormal,
    normal,
    material.a,
    globalLightShaped,
    glassGrounding.x,
    glassGrounding.y,
    composed,
  );
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\previews\\y6ryhvw\\vendor\\vgpu-wgsl-std-0.6.0\\package\\src\\color\\index.wgsl


 

 fn _vgsl_05089c1d__srgbToLinear(value: f32) -> f32 {
  if (value <= 0.04045) {
    return value / 12.92;
  }
  return pow((value + 0.055) / 1.055, 2.4);
}

 fn _vgsl_05089c1d__srgbToLinear3(value: vec3f) -> vec3f {
  return vec3f(_vgsl_05089c1d__srgbToLinear(value.r), _vgsl_05089c1d__srgbToLinear(value.g), _vgsl_05089c1d__srgbToLinear(value.b));
}

 

 

 

 

 

 

 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\shared\\glass-grounding.wgsl
/** Deepens the already-baked glass shadow/AO without another target or draw. */
 fn _vgsl_01348419__evaluateGlassGrounding(prismShadow: f32, prismAo: f32) -> vec2f {
  return vec2f(
    pow(clamp(prismShadow, 0.0, 1.0), 1.65),
    pow(clamp(prismAo, 0.0, 1.0), 1.45),
  );
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\wall\\wall-normal.wgsl
struct _vgsl_a5e8022c__WallNormals {
  large: vec3f,
  micro: vec3f,
  combined: vec3f,
}

fn _vgsl_a5e8022c__wallMaterialUv(worldPosition: vec2f, worldScale: f32) -> vec2f {
  // Repeat in world units so viewport aspect changes reveal more surface
  // instead of stretching the normal field.
  return worldPosition / max(worldScale, 0.001);
}

fn _vgsl_a5e8022c__normalFromXy(normalXy: vec2f) -> vec3f {
  let limitedXy = normalXy / max(length(normalXy), 1.0);
  return normalize(vec3f(
    limitedXy,
    sqrt(max(1.0 - dot(limitedXy, limitedXy), 0.0001)),
  ));
}

fn _vgsl_a5e8022c__wallNormalsFromSamples(
  material: vec4f,
  microMaterial: vec4f,
  normalStrength: f32,
  microNormalStrength: f32,
) -> _vgsl_a5e8022c__WallNormals {
  let largeNormalXy = (material.gb * 2.0 - 1.0) * normalStrength;
  let microNormalXy = (microMaterial.gb * 2.0 - 1.0)
    * microNormalStrength;
  return _vgsl_a5e8022c__WallNormals(
    _vgsl_a5e8022c__normalFromXy(largeNormalXy),
    _vgsl_a5e8022c__normalFromXy(microNormalXy),
    _vgsl_a5e8022c__normalFromXy(largeNormalXy + microNormalXy),
  );
}

 fn _vgsl_a5e8022c__evaluateWallNormalsFromMaterial(
  worldPosition: vec2f,
  materialWorldScale: f32,
  normalStrength: f32,
  microNormalFrequency: f32,
  microNormalStrength: f32,
  material: vec4f,
  wallMaterial: texture_2d<f32>,
  materialSampler: sampler,
) -> _vgsl_a5e8022c__WallNormals {
  let microUv = _vgsl_a5e8022c__wallMaterialUv(
    worldPosition,
    materialWorldScale / max(microNormalFrequency, 1.0),
  ) + vec2f(0.371, 0.613);
  let microMaterial = textureSampleBias(
    wallMaterial,
    materialSampler,
    microUv,
    -2.0,
  );
  return _vgsl_a5e8022c__wallNormalsFromSamples(
    material,
    microMaterial,
    normalStrength,
    microNormalStrength,
  );
}

 

 

 
`,reflection:{bindings:[{group:0,binding:0,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_2ce13cb4___vgsl_e75165fc__LightWall"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_2ce13cb4___vgsl_e75165fc__LightWall",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismCenter",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"lightDirection",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"materialWorldScale",type:{kind:"scalar",name:"f32"}},{name:"normalStrength",type:{kind:"scalar",name:"f32"}},{name:"microNormalFrequency",type:{kind:"scalar",name:"f32"}},{name:"microNormalStrength",type:{kind:"scalar",name:"f32"}},{name:"ambient",type:{kind:"scalar",name:"f32"}},{name:"ambientLightStrength",type:{kind:"scalar",name:"f32"}},{name:"globalLightTransfer",type:{kind:"scalar",name:"f32"}},{name:"shadowContrast",type:{kind:"scalar",name:"f32"}},{name:"shadowPivot",type:{kind:"scalar",name:"f32"}},{name:"shadowFloor",type:{kind:"scalar",name:"f32"}},{name:"highlightExposure",type:{kind:"scalar",name:"f32"}},{name:"prismShadowStrength",type:{kind:"scalar",name:"f32"}},{name:"prismAoStrength",type:{kind:"scalar",name:"f32"}},{name:"groundingScale",type:{kind:"scalar",name:"f32"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_2ce13cb4___vgsl_e75165fc__LightWall"},align:16,size:192,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismCenter",offset:96,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismCenter",mangledName:"prismCenter",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"lightDirection",offset:112,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"lightDirection",mangledName:"lightDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"materialWorldScale",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"materialWorldScale",mangledName:"materialWorldScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalStrength",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalStrength",mangledName:"normalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalFrequency",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalFrequency",mangledName:"microNormalFrequency",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalStrength",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalStrength",mangledName:"microNormalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambient",offset:140,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambient",mangledName:"ambient",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambientLightStrength",offset:144,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambientLightStrength",mangledName:"ambientLightStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"globalLightTransfer",offset:148,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"globalLightTransfer",mangledName:"globalLightTransfer",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowContrast",offset:152,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowContrast",mangledName:"shadowContrast",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowPivot",offset:156,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowPivot",mangledName:"shadowPivot",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowFloor",offset:160,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowFloor",mangledName:"shadowFloor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"highlightExposure",offset:164,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"highlightExposure",mangledName:"highlightExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismShadowStrength",offset:168,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismShadowStrength",mangledName:"prismShadowStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismAoStrength",offset:172,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismAoStrength",mangledName:"prismAoStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"groundingScale",offset:176,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"groundingScale",mangledName:"groundingScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:192}}},{group:0,binding:1,name:"wallMaterial",mangledName:"wallMaterial",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"wallLighting",mangledName:"wallLighting",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:3,name:"materialSampler",mangledName:"materialSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}}],entryPoints:[{name:"vs_main",mangledName:"vs_main",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[]},{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_2ce13cb4__VertexOut",mangledName:"_vgsl_2ce13cb4___vgsl_2ce13cb4__VertexOut",members:[{name:"position",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"uv",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"worldPosition",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}}]},{name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_2ce13cb4___vgsl_e75165fc__LightWall",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismCenter",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"lightDirection",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"materialWorldScale",type:{kind:"scalar",name:"f32"}},{name:"normalStrength",type:{kind:"scalar",name:"f32"}},{name:"microNormalFrequency",type:{kind:"scalar",name:"f32"}},{name:"microNormalStrength",type:{kind:"scalar",name:"f32"}},{name:"ambient",type:{kind:"scalar",name:"f32"}},{name:"ambientLightStrength",type:{kind:"scalar",name:"f32"}},{name:"globalLightTransfer",type:{kind:"scalar",name:"f32"}},{name:"shadowContrast",type:{kind:"scalar",name:"f32"}},{name:"shadowPivot",type:{kind:"scalar",name:"f32"}},{name:"shadowFloor",type:{kind:"scalar",name:"f32"}},{name:"highlightExposure",type:{kind:"scalar",name:"f32"}},{name:"prismShadowStrength",type:{kind:"scalar",name:"f32"}},{name:"prismAoStrength",type:{kind:"scalar",name:"f32"}},{name:"groundingScale",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_e75165fc__WallSample",mangledName:"_vgsl_2ce13cb4___vgsl_e75165fc__WallSample",members:[{name:"albedo",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"largeNormal",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"microNormal",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"normal",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"roughness",type:{kind:"scalar",name:"f32"}},{name:"globalLight",type:{kind:"scalar",name:"f32"}},{name:"prismShadow",type:{kind:"scalar",name:"f32"}},{name:"prismAo",type:{kind:"scalar",name:"f32"}},{name:"composed",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]},{name:"_vgsl_a5e8022c__WallNormals",mangledName:"_vgsl_2ce13cb4___vgsl_a5e8022c__WallNormals",members:[{name:"large",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"micro",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"combined",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_2ce13cb4___vgsl_e75165fc__LightWall"},align:16,size:192,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismCenter",offset:96,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismCenter",mangledName:"prismCenter",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"lightDirection",offset:112,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"lightDirection",mangledName:"lightDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"materialWorldScale",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"materialWorldScale",mangledName:"materialWorldScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalStrength",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalStrength",mangledName:"normalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalFrequency",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalFrequency",mangledName:"microNormalFrequency",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalStrength",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalStrength",mangledName:"microNormalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambient",offset:140,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambient",mangledName:"ambient",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambientLightStrength",offset:144,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambientLightStrength",mangledName:"ambientLightStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"globalLightTransfer",offset:148,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"globalLightTransfer",mangledName:"globalLightTransfer",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowContrast",offset:152,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowContrast",mangledName:"shadowContrast",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowPivot",offset:156,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowPivot",mangledName:"shadowPivot",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowFloor",offset:160,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowFloor",mangledName:"shadowFloor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"highlightExposure",offset:164,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"highlightExposure",mangledName:"highlightExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismShadowStrength",offset:168,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismShadowStrength",mangledName:"prismShadowStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismAoStrength",offset:172,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismAoStrength",mangledName:"prismAoStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"groundingScale",offset:176,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"groundingScale",mangledName:"groundingScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:2886c8279d47134a",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"wallPoint",resolvedName:"_vgsl_e75165fc__wallPoint",parameterNames:["params","uv"]},{name:"evaluateWall",resolvedName:"_vgsl_e75165fc__evaluateWall",parameterNames:["worldPosition","screenUv","params","wallMaterial","wallLighting","materialSampler"]},{name:"srgbToLinear",resolvedName:"_vgsl_05089c1d__srgbToLinear",parameterNames:["value"]},{name:"srgbToLinear3",resolvedName:"_vgsl_05089c1d__srgbToLinear3",parameterNames:["value"]},{name:"evaluateGlassGrounding",resolvedName:"_vgsl_01348419__evaluateGlassGrounding",parameterNames:["prismShadow","prismAo"]},{name:"evaluateWallNormalsFromMaterial",resolvedName:"_vgsl_a5e8022c__evaluateWallNormalsFromMaterial",parameterNames:["worldPosition","materialWorldScale","normalStrength","microNormalFrequency","microNormalStrength","material","wallMaterial","materialSampler"]}]})});var jk,Uf,Xv=w(()=>{jk=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(jk),e),Uf=jk({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\wireframe\\wireframe.wgsl
struct _vgsl_80b7d823__Params {
  viewProjection: mat4x4f,
}
@group(0) @binding(0) var<uniform> params: _vgsl_80b7d823__Params;

@vertex
fn vs_main(
  @location(0) position: vec3f,
  @location(1) normal: vec3f,
) -> @builtin(position) vec4f {
  _ = normal;
  return params.viewProjection * vec4f(position, 1.0);
}

@fragment
fn fs_main() -> @location(0) vec4f {
  let alpha = 0.72;
  return vec4f(vec3f(0.24, 0.86, 1.0) * alpha, alpha);
}
`,reflection:{bindings:[{group:0,binding:0,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_80b7d823__Params",mangledName:"_vgsl_80b7d823___vgsl_80b7d823__Params"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_80b7d823__Params",mangledName:"_vgsl_80b7d823___vgsl_80b7d823__Params",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_80b7d823__Params",mangledName:"_vgsl_80b7d823___vgsl_80b7d823__Params"},align:16,size:64,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:64}}}],entryPoints:[{name:"vs_main",mangledName:"vs_main",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[{name:"position",location:0,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"normal",location:1,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]},{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_80b7d823__Params",mangledName:"_vgsl_80b7d823___vgsl_80b7d823__Params",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_80b7d823__Params",mangledName:"_vgsl_80b7d823___vgsl_80b7d823__Params"},align:16,size:64,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:dce6c8868f03c8c8",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});function KT(e,a){let n=[e.a,e.b,e.c].flatMap(g=>[{position:g,travel:0},{position:[g[0]+a.projection[0],g[1]+a.projection[1]],travel:1}]),r=ZT(n);if(r.length<3)throw new Error("A cast-shadow hull needs three points.");let i=r.map(({position:g})=>g),o=r.map(({travel:g})=>g),l=o.map(g=>aA(a.nearPenumbra,a.farPenumbra,g)),s=Qk(i,l.map(g=>g*a.midRing)),u=Qk(i,l),d=YT(i),c=o.reduce((g,v)=>g+v,0)/o.length,f=[d[0],d[1],1,c];Qv(f,i,1,o),Qv(f,s,a.midCoverage,o),Qv(f,u,0,o);let p=i.length,h=1,y=h+p,_=y+p,m=[];for(let g=0;g<p;g+=1){let v=(g+1)%p;m.push(0,h+g,h+v),Xk(m,h+g,h+v,y+g,y+v),Xk(m,y+g,y+v,_+g,_+v)}return{vertices:new Float32Array(f),indices:new Uint32Array(m),hull:i,hullTravel:o}}function Kk(e,a,t,n){let r=KT(t,n);return Jl(e,{label:a,buffers:[{data:r.vertices,stride:16,attributes:{position:"float32x2",coverage:"float32",travel:"float32"}}],indices:r.indices})}function Qv(e,a,t,n){a.forEach((r,i)=>{e.push(r[0],r[1],t,n[i])})}function Xk(e,a,t,n,r){e.push(a,n,r,a,r,t)}function ZT(e){let a=[...e].sort((i,o)=>i.position[0]-o.position[0]||i.position[1]-o.position[1]),t=i=>{let o=[];for(let l of i){for(;o.length>=2&&eA(o.at(-2).position,o.at(-1).position,l.position)<=1e-9;)o.pop();o.push(l)}return o},n=t(a),r=t([...a].reverse());return n.pop(),r.pop(),[...n,...r]}function Qk(e,a){return e.map((t,n)=>{let r=e[(n+e.length-1)%e.length],i=e[(n+1)%e.length],o=Kv([t[0]-r[0],t[1]-r[1]]),l=Kv([i[0]-t[0],i[1]-t[1]]),s=[o[1],-o[0]],u=[l[1],-l[0]],d=Kv([s[0]+u[0],s[1]+u[1]]),c=a[n]/Math.max(JT(d,u),.25);return[t[0]+d[0]*c,t[1]+d[1]*c]})}function YT(e){let a=0,t=0,n=0;for(let i=0;i<e.length;i+=1){let o=e[i],l=e[(i+1)%e.length],s=o[0]*l[1]-l[0]*o[1];a+=(o[0]+l[0])*s,t+=(o[1]+l[1])*s,n+=s}let r=3*n;return[a/r,t/r]}function Kv(e){let a=Math.hypot(e[0],e[1]);return a>1e-9?[e[0]/a,e[1]/a]:[0,0]}function JT(e,a){return e[0]*a[0]+e[1]*a[1]}function eA(e,a,t){return(a[0]-e[0])*(t[1]-e[1])-(a[1]-e[1])*(t[0]-e[0])}function aA(e,a,t){return e+(a-e)*t}var Zk=w(()=>{ma()});function Yk(e,a){return Kk(e,a,J,Gf)}function qf(e){return{viewProjection:e,color:Gf.color,opacity:Gf.opacity,farStrength:Gf.farStrength}}var Gf,Vf=w(()=>{ga();Zk();Gf=Object.freeze({projection:[ja*.65,-ja*.78],nearPenumbra:ja*.015,farPenumbra:ja*.1,midRing:.48,midCoverage:.32,opacity:.46,farStrength:.92,color:[.04,.037,.033]})});function Jk(e,a="high"){let{gpu:t,label:n}=e,r=Ro(a),i=Yk(t,`${n}.light.prism-shadow-geometry`);return{quality:a,lightMeshLayout:r,simplifiedWall:a==="low",wall:Oe(t,{shader:a==="low"?qk:$k,vertices:6,cull:"back",depth:!1,label:`${n}.light.wall`}),prismShadowGeometry:i,prismShadow:Oe(t,{shader:Of,geometry:i,blend:"premultiplied",cull:"none",depth:!1,label:`${n}.light.prism-cast-shadow`}),caustic:Oe(t,{shader:Ff,geometry:e.lightGeometry,blend:"additive",cull:"none",depth:!1,label:`${n}.light.projected-caustic`}),glassBack:Oe(t,{shader:zf,geometry:e.prism,cull:"front",depth:!1,blend:"premultiplied",label:`${n}.light.glass-back`}),copyBackdrop:Ue(t,Rf,{label:`${n}.light.copy-backdrop`}),glassFront:Oe(t,{shader:Nf,geometry:e.prism,cull:"back",depth:!1,label:`${n}.light.glass-front`}),glassAccent:Oe(t,{shader:zk,geometry:e.prism,cull:"back",depth:!1,blend:"premultiplied",label:`${n}.light.glass-accent`}),present:Ue(t,Fk,{label:`${n}.light.present`}),materialSampler:li(t,{minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",addressModeU:"repeat",addressModeV:"repeat"})}}function Hf(e,a){let{gpu:t,label:n}=a;a.controls.wireframe&&!e.wireframe&&(e.wireframe=Oe(t,{shader:Uf,geometry:Af(a),cull:"none",depth:!1,blend:"premultiplied",label:`${n}.light.wireframe`})),a.controls.lightWireframe&&!e.lightWireframe&&(e.lightWireframe=Oe(t,{shader:Bf,geometry:a.lightGeometry,cull:"none",depth:!1,blend:"premultiplied",label:`${n}.light.light-wireframe`}))}var Zv=w(()=>{ma();qv();Vv();Hv();$v();Wv();Nk();Ok();jv();Vk();Wk();zo();mi();Xv();Vf()});var e6,a6=w(()=>{e6=Object.freeze({bandCenter:.052,bandWidth:.034,bandStrength:.52,baseReflection:.05,rimStrength:.45,baseRimStrength:.28,environmentLodBias:1.6,highlightStrength:.95})});function t6(){return{...e6}}var n6=w(()=>{a6()});var $f,r6=w(()=>{$f=Object.freeze({wall:{materialScale:2.4,normalStrength:.22,microNormalFrequency:7,microNormalStrength:1.05,ambient:.5,prismShadowStrength:1,prismAoStrength:1,groundingScale:2},caustic:{farDesaturation:.04,farBrightness:.02,travelScale:1,falloffRateScale:.12,falloffPowerScale:.5}})});function Wf(e,a=1){return{backgroundColor:rA[e],revealProgress:Math.min(1,Math.max(0,a))}}function s6(e){let t=1-(1-o6(e/l6))**3,n=o6((e-i6)/(tA-i6));return{opacity:t,beamWidth:1-(1-n)**3}}function o6(e){return Math.min(1,Math.max(0,e))}var Yv,l6,tA,nA,i6,rA,jf=w(()=>{Yv=.9803921568627451,l6=1,tA=2.5,nA=.25,i6=l6*(1-Math.cbrt(1-nA)),rA={dark:[0,0,0],light:[Yv,Yv,Yv]}});function Xf(e){let a=$f.wall,t=e.controls.lightMode.wall,n=e.controls.wallColor.match(/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);return{viewProjection:e.view.viewProjection,wallHalfExtent:Hs(e),wallColor:n?n.slice(1).map(r=>Number.parseInt(r,16)/255):[.87,.87,.87],prismCenter:ci,lightDirection:[-.48,.56,.68],materialWorldScale:ja*a.materialScale,normalStrength:a.normalStrength*t.normalStrength,microNormalFrequency:a.microNormalFrequency,microNormalStrength:a.microNormalStrength*t.normalStrength,ambient:a.ambient,ambientLightStrength:t.ambientFill,globalLightTransfer:t.lightmapGamma,shadowContrast:t.shadowContrast,shadowPivot:t.shadowPivot,shadowFloor:t.shadowFloor,highlightExposure:t.highlightExposure,prismShadowStrength:0,prismAoStrength:a.prismAoStrength,groundingScale:ja*a.groundingScale}}function Qf(e){let a=$f.caustic,t=e.controls.lightMode.caustic,n=$f.wall,r=e.controls.lightMode.wall;return{strength:t.strength,coverage:t.coverage,farDesaturation:a.farDesaturation,farBrightness:a.farBrightness,travelScale:a.travelScale,falloffRateScale:a.falloffRateScale,falloffPowerScale:a.falloffPowerScale,materialWorldScale:ja*n.materialScale,normalStrength:n.normalStrength*r.normalStrength,microNormalFrequency:n.microNormalFrequency,microNormalStrength:n.microNormalStrength*r.normalStrength,normalInfluence:t.normalInfluence,normalElevation:t.normalElevation}}function Jv(e,a=1){let t=e.controls.lightMode.output;return{...Wf("light",a),exposure:t.exposure,toneMapping:Yc[t.toneMapping]}}var ey=w(()=>{r6();$s();ga();jf()});function ay(e,a,t=!0,n=1,r=1){let i=e.backdropHDR,o=e.sceneHDR,l=e.assets,s=a.studioEnvironment;if(!i||!o||!l)throw new Error("prepare() must create light targets and assets before bind().");if(!s)throw new Error("prepare() must create prism environments before bind().");if(!t){e.present.set({sceneTexture:o,params:Jv(a,n)});return}let u=a.debugEnvironment??s;Hf(e,a);let d=Vs(a,"light");e.wall.set({params:Xf(a),wallMaterial:l.wallMaterial,wallLighting:l.wallLighting,materialSampler:e.materialSampler}),e.prismShadow.set({shadow:qf(a.view.viewProjection)}),e.caustic.set({scene:hi(a,r,e.lightMeshLayout),caustic:Qf(a),causticProfile:l.causticProfile,causticSampler:e.materialSampler,wallMaterial:l.wallMaterial}),e.glassBack.set({params:d,studioEnvironment:s.texture,debugEnvironment:u.texture,environmentSampler:a.environmentSampler}),e.copyBackdrop.set({sceneTexture:i}),e.glassFront.set({params:d,sceneTexture:i,sceneSampler:a.sceneSampler,studioEnvironment:s.texture,debugEnvironment:u.texture,environmentSampler:a.environmentSampler}),e.glassAccent.set({params:d,accent:t6(),studioEnvironment:s.texture,debugEnvironment:u.texture,environmentSampler:a.environmentSampler}),e.wireframe?.set({params:{viewProjection:a.view.viewProjection}}),e.lightWireframe?.set({scene:hi(a,r,e.lightMeshLayout)}),e.present.set({sceneTexture:o,params:Jv(a,n)})}var u6=w(()=>{$s();Zv();n6();Vf();ey()});function d6(e,a){if(e.backdropBundle||!e.backdropHDR)return;let t=e.lightMeshLayout;e.backdropBundle=xs(a.gpu,{target:e.backdropHDR,label:`${a.label}.light.backdrop-bundle`},n=>{n.draw(e.wall),n.draw(e.prismShadow),n.draw(e.caustic,{firstVertex:0,vertices:t.whiteVertices}),n.draw(e.caustic,{firstVertex:t.outgoingFirstVertex,vertices:t.outgoingVertices}),n.draw(e.glassBack),n.draw(e.caustic,{firstVertex:t.internalFirstVertex,vertices:t.internalVertices})})}var c6=w(()=>{ma()});function f6(e,a,t,n,r={}){let i=a.backdropHDR,o=a.sceneHDR;if(!i||!o)throw new Error("prepare() must run before rendering the light pipeline.");(r.updateScene??!0)&&(iA(e,a,t,r.profile),e.pass(ty({target:o,clear:[0,0,0,1]},r.profile,"light.scene"),l=>{l.draw(a.copyBackdrop),t.controls.view==="glass"&&(l.draw(a.glassFront),l.draw(a.glassAccent),t.controls.wireframe&&a.wireframe&&l.draw(a.wireframe))})),e.pass(ty({target:n},r.profile,"light.present"),l=>l.draw(a.present))}function iA(e,a,t,n){let r=a.backdropHDR,i=a.lightMeshLayout,o=t.controls.view!=="caustic",l=t.controls.view!=="wall",s=t.controls.view==="glass"||t.controls.view==="back";e.pass(ty({target:r,clear:[0,0,0,1]},n,"light.backdrop"),u=>{if(t.controls.view==="glass"&&!t.controls.lightWireframe&&a.backdropBundle){u.bundles(a.backdropBundle);return}o&&(u.draw(a.wall),u.draw(a.prismShadow)),l&&(u.draw(a.caustic,{firstVertex:0,vertices:i.whiteVertices}),u.draw(a.caustic,{firstVertex:i.outgoingFirstVertex,vertices:i.outgoingVertices})),s&&u.draw(a.glassBack),l&&u.draw(a.caustic,{firstVertex:i.internalFirstVertex,vertices:i.internalVertices}),t.controls.lightWireframe&&a.lightWireframe&&u.draw(a.lightWireframe)})}function ty(e,a,t){let n=a?.pass(t);return n?{...e,timer:n}:e}var m6=w(()=>{});function v6(e,a,t){e.backdropHDR??=p6(a,t,"backdrop-hdr",!1),e.sceneHDR??=p6(a,t,"scene-hdr",!0),ny(e,t)}function p6(e,a,t,n){return $a(e.gpu,{size:a,format:"rgba16float",msaa:n&&!e.gpu.device.isCompatibilityMode?4:void 0,label:`${e.label}.light.${t}`})}function ny(e,a){e.backdropHDR?.resize(a),e.sceneHDR?.resize(a)}function g6(e){e?.destroy?.()}function y6(e){g6(e.backdropHDR),g6(e.sceneHDR),e.backdropHDR=void 0,e.sceneHDR=void 0,e.backdropBundle=void 0}var h6,ry=w(()=>{ma();h6=2});var Kf,Zf,iy=w(()=>{Kf=Object.freeze({"wall-material":"fs_albedo","wall-normal":"fs_normal","wall-roughness":"fs_roughness","global-shadow":"fs_global_shadow","prism-ao":"fs_prism_ao","composed-wall":"fs_composed"}),Zf="fs_raw_caustic"});var b6,x6,_6=w(()=>{b6=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(b6),e),x6=b6({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\caustic\\caustic-debug.wgsl
@group(0) @binding(0) var causticProfile: texture_2d<f32>;
@group(0) @binding(1) var causticSampler: sampler;

@fragment
fn fs_raw_caustic(@location(0) uv: vec2f) -> @location(0) vec4f {
  let sample = textureSampleLevel(causticProfile, causticSampler, uv, 0.0);
  return vec4f(sample.rgb * sample.a, 1.0);
}
`,reflection:{bindings:[{group:0,binding:0,name:"causticProfile",mangledName:"causticProfile",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"causticSampler",mangledName:"causticSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}}],entryPoints:[{name:"fs_raw_caustic",mangledName:"fs_raw_caustic",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1}],samplingPairs:[{texture:{group:0,binding:0},sampler:{group:0,binding:1},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[],hostShareableLayouts:[]},sourceChecksum:"fnv1a64-utf16le-v1:2c2800d44c5334a5",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});var w6,S6,L6=w(()=>{w6=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(w6),e),S6=w6({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\wall\\wall-debug.wgsl
@group(0) @binding(0) var<uniform> params: _vgsl_e75165fc__LightWall;
@group(0) @binding(1) var wallMaterial: texture_2d<f32>;
@group(0) @binding(2) var wallLighting: texture_2d<f32>;
@group(0) @binding(3) var materialSampler: sampler;

struct _vgsl_26df41e1__VertexOut {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
  @location(1) worldPosition: vec2f,
};

@vertex
fn vs_debug(@builtin(vertex_index) index: u32) -> _vgsl_26df41e1__VertexOut {
  let corners = array<vec2f, 6>(
    vec2f(0.0, 1.0), vec2f(1.0, 1.0), vec2f(1.0, 0.0),
    vec2f(0.0, 1.0), vec2f(1.0, 0.0), vec2f(0.0, 0.0),
  );
  let uv = corners[index];
  let worldPosition = _vgsl_e75165fc__wallPoint(params, uv);
  var out: _vgsl_26df41e1__VertexOut;
  out.position = params.viewProjection * vec4f(worldPosition, 0.0, 1.0);
  out.uv = uv;
  out.worldPosition = worldPosition;
  return out;
}

fn _vgsl_26df41e1__sample(in: _vgsl_26df41e1__VertexOut) -> _vgsl_e75165fc__WallSample {
  return _vgsl_e75165fc__evaluateWall(in.worldPosition, in.uv, params, wallMaterial, wallLighting, materialSampler);
}

@fragment fn fs_albedo(in: _vgsl_26df41e1__VertexOut) -> @location(0) vec4f { return vec4f(_vgsl_26df41e1__sample(in).albedo, 1.0); }
@fragment fn fs_large_normal(in: _vgsl_26df41e1__VertexOut) -> @location(0) vec4f { return vec4f(_vgsl_26df41e1__sample(in).largeNormal * 0.5 + 0.5, 1.0); }
@fragment fn fs_micro_normal(in: _vgsl_26df41e1__VertexOut) -> @location(0) vec4f { return vec4f(_vgsl_26df41e1__sample(in).microNormal * 0.5 + 0.5, 1.0); }
@fragment fn fs_normal(in: _vgsl_26df41e1__VertexOut) -> @location(0) vec4f { return vec4f(_vgsl_26df41e1__sample(in).normal * 0.5 + 0.5, 1.0); }
@fragment fn fs_roughness(in: _vgsl_26df41e1__VertexOut) -> @location(0) vec4f { return vec4f(vec3f(_vgsl_26df41e1__sample(in).roughness), 1.0); }
@fragment fn fs_global_shadow(in: _vgsl_26df41e1__VertexOut) -> @location(0) vec4f { return vec4f(vec3f(_vgsl_26df41e1__sample(in).globalLight), 1.0); }
@fragment fn fs_prism_shadow(in: _vgsl_26df41e1__VertexOut) -> @location(0) vec4f { return vec4f(vec3f(_vgsl_26df41e1__sample(in).prismShadow), 1.0); }
@fragment fn fs_prism_ao(in: _vgsl_26df41e1__VertexOut) -> @location(0) vec4f { return vec4f(vec3f(_vgsl_26df41e1__sample(in).prismAo), 1.0); }
@fragment fn fs_composed(in: _vgsl_26df41e1__VertexOut) -> @location(0) vec4f {
  let composed = max(_vgsl_26df41e1__sample(in).composed, vec3f(0.0));
  return vec4f(_vgsl_05089c1d__linearToSrgb3(_vgsl_05089c1d__tonemapAces(composed)), 1.0);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\wall\\wall-common.wgsl
const _vgsl_e75165fc__GLOBAL_LIGHT_MASK_ASPECT = 1.5;
// The art-directed PNG is stored in an unorm KTX channel. Decode its visual
// (sRGB-like) luminance before using it as incident light in the linear HDR
// composition. This restores the authored separation between soft shadows.
 struct _vgsl_e75165fc__LightWall {
  viewProjection: mat4x4f,
  wallHalfExtent: vec2f,
  wallColor: vec3f,
  prismCenter: vec2f,
  lightDirection: vec3f,
  materialWorldScale: f32,
  normalStrength: f32,
  microNormalFrequency: f32,
  microNormalStrength: f32,
  ambient: f32,
  ambientLightStrength: f32,
  globalLightTransfer: f32,
  shadowContrast: f32,
  shadowPivot: f32,
  shadowFloor: f32,
  highlightExposure: f32,
  prismShadowStrength: f32,
  prismAoStrength: f32,
  groundingScale: f32,
}

 struct _vgsl_e75165fc__WallSample {
  albedo: vec3f,
  largeNormal: vec3f,
  microNormal: vec3f,
  normal: vec3f,
  roughness: f32,
  globalLight: f32,
  prismShadow: f32,
  prismAo: f32,
  composed: vec3f,
}

 fn _vgsl_e75165fc__wallPoint(params: _vgsl_e75165fc__LightWall, uv: vec2f) -> vec2f {
  return (uv - vec2f(0.5)) * vec2f(2.0, -2.0) * params.wallHalfExtent;
}

fn _vgsl_e75165fc__shadowContrastCurve(value: f32, contrast: f32, pivot: f32) -> f32 {
  let safePivot = clamp(pivot, 0.001, 0.999);
  let safeContrast = max(contrast, 0.001);
  if (value < safePivot) {
    return safePivot * pow(value / safePivot, safeContrast);
  }
  return 1.0 - (1.0 - safePivot) * pow(
    (1.0 - value) / (1.0 - safePivot),
    safeContrast,
  );
}

 fn _vgsl_e75165fc__evaluateWall(
  worldPosition: vec2f,
  screenUv: vec2f,
  params: _vgsl_e75165fc__LightWall,
  wallMaterial: texture_2d<f32>,
  wallLighting: texture_2d<f32>,
  materialSampler: sampler,
) -> _vgsl_e75165fc__WallSample {
  let material = textureSample(
    wallMaterial,
    materialSampler,
    worldPosition / max(params.materialWorldScale, 0.001),
  );
  let normals = _vgsl_a5e8022c__evaluateWallNormalsFromMaterial(
    worldPosition,
    params.materialWorldScale,
    params.normalStrength,
    params.microNormalFrequency,
    params.microNormalStrength,
    material,
    wallMaterial,
    materialSampler,
  );
  let largeNormal = normals.large;
  let microNormal = normals.micro;
  let normal = normals.combined;
  let groundingOffset = vec2f(
    worldPosition.x - params.prismCenter.x,
    params.prismCenter.y - worldPosition.y,
  );
  let groundingUv = clamp(
    groundingOffset / params.groundingScale + vec2f(0.5),
    vec2f(0.001),
    vec2f(0.999),
  );
  // Full-bleed cover fit: wide canvases crop only the bottom of the authored
  // mask, keeping its top edge anchored; narrow canvases crop both sides.
  let wallAspect = params.wallHalfExtent.x / max(params.wallHalfExtent.y, 0.001);
  var lightingUv = screenUv;
  if (wallAspect > _vgsl_e75165fc__GLOBAL_LIGHT_MASK_ASPECT) {
    lightingUv.y = screenUv.y * _vgsl_e75165fc__GLOBAL_LIGHT_MASK_ASPECT / wallAspect;
  } else {
    lightingUv.x =
      (screenUv.x - 0.5) * wallAspect / _vgsl_e75165fc__GLOBAL_LIGHT_MASK_ASPECT + 0.5;
  }
  lightingUv = clamp(lightingUv, vec2f(0.001), vec2f(0.999));
  let globalLight = textureSample(wallLighting, materialSampler, lightingUv).r;
  let globalLightLinear = pow(
    clamp(globalLight, 0.0, 1.0),
    max(params.globalLightTransfer, 0.001),
  );
  let globalLightShaped = _vgsl_e75165fc__shadowContrastCurve(
    globalLightLinear,
    params.shadowContrast,
    params.shadowPivot,
  );
  let grounding = textureSample(wallLighting, materialSampler, groundingUv);
  let glassGrounding = _vgsl_01348419__evaluateGlassGrounding(grounding.g, grounding.b);
  let prismShadow = mix(1.0, glassGrounding.x, params.prismShadowStrength);
  let prismAo = mix(1.0, glassGrounding.y, params.prismAoStrength);
  let lightFacing = max(dot(normal, normalize(params.lightDirection)), 0.0);
  let diffuse = mix(
    params.ambient,
    1.0,
    lightFacing,
  );
  let halfDirection = normalize(normalize(params.lightDirection) + vec3f(0.0, 0.0, 1.0));
  let specularPower = mix(48.0, 4.0, material.a);
  let specular = pow(max(dot(normal, halfDirection), 0.0), specularPower)
    * mix(0.12, 0.025, material.a);
  let albedo = _vgsl_05089c1d__srgbToLinear3(params.wallColor) * material.r;
  let direct = albedo * diffuse + vec3f(specular);
  // The mask controls both the local wall exposure and the neutral incident
  // radiance. Merely adding it over a uniformly bright wall lifts its shadows,
  // then ACES compresses nearly all of the authored detail into white.
  let globalBaseExposure = mix(
    params.shadowFloor,
    params.highlightExposure,
    globalLightShaped,
  );
  let globalDiffuse = mix(0.25, 1.0, lightFacing);
  let globalSurfaceResponse = material.r * globalDiffuse;
  let globalIllumination = vec3f(
    globalLightShaped * params.ambientLightStrength * globalSurfaceResponse
  );
  let composed = (
    direct * globalBaseExposure + globalIllumination
  ) * prismShadow * prismAo;
  return _vgsl_e75165fc__WallSample(
    albedo,
    largeNormal,
    microNormal,
    normal,
    material.a,
    globalLightShaped,
    glassGrounding.x,
    glassGrounding.y,
    composed,
  );
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\previews\\y6ryhvw\\vendor\\vgpu-wgsl-std-0.6.0\\package\\src\\color\\index.wgsl


 

 fn _vgsl_05089c1d__srgbToLinear(value: f32) -> f32 {
  if (value <= 0.04045) {
    return value / 12.92;
  }
  return pow((value + 0.055) / 1.055, 2.4);
}

 fn _vgsl_05089c1d__srgbToLinear3(value: vec3f) -> vec3f {
  return vec3f(_vgsl_05089c1d__srgbToLinear(value.r), _vgsl_05089c1d__srgbToLinear(value.g), _vgsl_05089c1d__srgbToLinear(value.b));
}

 

 fn _vgsl_05089c1d__linearToSrgb(value: f32) -> f32 {
  if (value <= 0.0031308) {
    return value * 12.92;
  }
  return 1.055 * pow(value, 1.0 / 2.4) - 0.055;
}

 fn _vgsl_05089c1d__linearToSrgb3(value: vec3f) -> vec3f {
  return vec3f(_vgsl_05089c1d__linearToSrgb(value.r), _vgsl_05089c1d__linearToSrgb(value.g), _vgsl_05089c1d__linearToSrgb(value.b));
}

 

 fn _vgsl_05089c1d__tonemapAces(value: vec3f) -> vec3f {
  let a = 2.51;
  let b = 0.03;
  let c = 2.43;
  let d = 0.59;
  let e = 0.14;
  return clamp((value * (a * value + b)) / (value * (c * value + d) + e), vec3f(0.0), vec3f(1.0));
}

 

 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\shared\\glass-grounding.wgsl
/** Deepens the already-baked glass shadow/AO without another target or draw. */
 fn _vgsl_01348419__evaluateGlassGrounding(prismShadow: f32, prismAo: f32) -> vec2f {
  return vec2f(
    pow(clamp(prismShadow, 0.0, 1.0), 1.65),
    pow(clamp(prismAo, 0.0, 1.0), 1.45),
  );
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\light\\passes\\wall\\wall-normal.wgsl
struct _vgsl_a5e8022c__WallNormals {
  large: vec3f,
  micro: vec3f,
  combined: vec3f,
}

fn _vgsl_a5e8022c__wallMaterialUv(worldPosition: vec2f, worldScale: f32) -> vec2f {
  // Repeat in world units so viewport aspect changes reveal more surface
  // instead of stretching the normal field.
  return worldPosition / max(worldScale, 0.001);
}

fn _vgsl_a5e8022c__normalFromXy(normalXy: vec2f) -> vec3f {
  let limitedXy = normalXy / max(length(normalXy), 1.0);
  return normalize(vec3f(
    limitedXy,
    sqrt(max(1.0 - dot(limitedXy, limitedXy), 0.0001)),
  ));
}

fn _vgsl_a5e8022c__wallNormalsFromSamples(
  material: vec4f,
  microMaterial: vec4f,
  normalStrength: f32,
  microNormalStrength: f32,
) -> _vgsl_a5e8022c__WallNormals {
  let largeNormalXy = (material.gb * 2.0 - 1.0) * normalStrength;
  let microNormalXy = (microMaterial.gb * 2.0 - 1.0)
    * microNormalStrength;
  return _vgsl_a5e8022c__WallNormals(
    _vgsl_a5e8022c__normalFromXy(largeNormalXy),
    _vgsl_a5e8022c__normalFromXy(microNormalXy),
    _vgsl_a5e8022c__normalFromXy(largeNormalXy + microNormalXy),
  );
}

 fn _vgsl_a5e8022c__evaluateWallNormalsFromMaterial(
  worldPosition: vec2f,
  materialWorldScale: f32,
  normalStrength: f32,
  microNormalFrequency: f32,
  microNormalStrength: f32,
  material: vec4f,
  wallMaterial: texture_2d<f32>,
  materialSampler: sampler,
) -> _vgsl_a5e8022c__WallNormals {
  let microUv = _vgsl_a5e8022c__wallMaterialUv(
    worldPosition,
    materialWorldScale / max(microNormalFrequency, 1.0),
  ) + vec2f(0.371, 0.613);
  let microMaterial = textureSampleBias(
    wallMaterial,
    materialSampler,
    microUv,
    -2.0,
  );
  return _vgsl_a5e8022c__wallNormalsFromSamples(
    material,
    microMaterial,
    normalStrength,
    microNormalStrength,
  );
}

 

 

 
`,reflection:{bindings:[{group:0,binding:0,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_26df41e1___vgsl_e75165fc__LightWall"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_26df41e1___vgsl_e75165fc__LightWall",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismCenter",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"lightDirection",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"materialWorldScale",type:{kind:"scalar",name:"f32"}},{name:"normalStrength",type:{kind:"scalar",name:"f32"}},{name:"microNormalFrequency",type:{kind:"scalar",name:"f32"}},{name:"microNormalStrength",type:{kind:"scalar",name:"f32"}},{name:"ambient",type:{kind:"scalar",name:"f32"}},{name:"ambientLightStrength",type:{kind:"scalar",name:"f32"}},{name:"globalLightTransfer",type:{kind:"scalar",name:"f32"}},{name:"shadowContrast",type:{kind:"scalar",name:"f32"}},{name:"shadowPivot",type:{kind:"scalar",name:"f32"}},{name:"shadowFloor",type:{kind:"scalar",name:"f32"}},{name:"highlightExposure",type:{kind:"scalar",name:"f32"}},{name:"prismShadowStrength",type:{kind:"scalar",name:"f32"}},{name:"prismAoStrength",type:{kind:"scalar",name:"f32"}},{name:"groundingScale",type:{kind:"scalar",name:"f32"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_26df41e1___vgsl_e75165fc__LightWall"},align:16,size:192,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismCenter",offset:96,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismCenter",mangledName:"prismCenter",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"lightDirection",offset:112,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"lightDirection",mangledName:"lightDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"materialWorldScale",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"materialWorldScale",mangledName:"materialWorldScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalStrength",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalStrength",mangledName:"normalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalFrequency",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalFrequency",mangledName:"microNormalFrequency",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalStrength",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalStrength",mangledName:"microNormalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambient",offset:140,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambient",mangledName:"ambient",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambientLightStrength",offset:144,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambientLightStrength",mangledName:"ambientLightStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"globalLightTransfer",offset:148,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"globalLightTransfer",mangledName:"globalLightTransfer",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowContrast",offset:152,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowContrast",mangledName:"shadowContrast",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowPivot",offset:156,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowPivot",mangledName:"shadowPivot",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowFloor",offset:160,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowFloor",mangledName:"shadowFloor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"highlightExposure",offset:164,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"highlightExposure",mangledName:"highlightExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismShadowStrength",offset:168,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismShadowStrength",mangledName:"prismShadowStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismAoStrength",offset:172,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismAoStrength",mangledName:"prismAoStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"groundingScale",offset:176,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"groundingScale",mangledName:"groundingScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:192}}},{group:0,binding:1,name:"wallMaterial",mangledName:"wallMaterial",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"wallLighting",mangledName:"wallLighting",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:3,name:"materialSampler",mangledName:"materialSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}}],entryPoints:[{name:"vs_debug",mangledName:"vs_debug",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[]},{name:"fs_albedo",mangledName:"fs_albedo",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]},{name:"fs_large_normal",mangledName:"fs_large_normal",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]},{name:"fs_micro_normal",mangledName:"fs_micro_normal",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]},{name:"fs_normal",mangledName:"fs_normal",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]},{name:"fs_roughness",mangledName:"fs_roughness",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]},{name:"fs_global_shadow",mangledName:"fs_global_shadow",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]},{name:"fs_prism_shadow",mangledName:"fs_prism_shadow",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]},{name:"fs_prism_ao",mangledName:"fs_prism_ao",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]},{name:"fs_composed",mangledName:"fs_composed",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_26df41e1__VertexOut",mangledName:"_vgsl_26df41e1___vgsl_26df41e1__VertexOut",members:[{name:"position",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"uv",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"worldPosition",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}}]},{name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_26df41e1___vgsl_e75165fc__LightWall",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"prismCenter",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"lightDirection",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"materialWorldScale",type:{kind:"scalar",name:"f32"}},{name:"normalStrength",type:{kind:"scalar",name:"f32"}},{name:"microNormalFrequency",type:{kind:"scalar",name:"f32"}},{name:"microNormalStrength",type:{kind:"scalar",name:"f32"}},{name:"ambient",type:{kind:"scalar",name:"f32"}},{name:"ambientLightStrength",type:{kind:"scalar",name:"f32"}},{name:"globalLightTransfer",type:{kind:"scalar",name:"f32"}},{name:"shadowContrast",type:{kind:"scalar",name:"f32"}},{name:"shadowPivot",type:{kind:"scalar",name:"f32"}},{name:"shadowFloor",type:{kind:"scalar",name:"f32"}},{name:"highlightExposure",type:{kind:"scalar",name:"f32"}},{name:"prismShadowStrength",type:{kind:"scalar",name:"f32"}},{name:"prismAoStrength",type:{kind:"scalar",name:"f32"}},{name:"groundingScale",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_e75165fc__WallSample",mangledName:"_vgsl_26df41e1___vgsl_e75165fc__WallSample",members:[{name:"albedo",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"largeNormal",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"microNormal",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"normal",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"roughness",type:{kind:"scalar",name:"f32"}},{name:"globalLight",type:{kind:"scalar",name:"f32"}},{name:"prismShadow",type:{kind:"scalar",name:"f32"}},{name:"prismAo",type:{kind:"scalar",name:"f32"}},{name:"composed",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]},{name:"_vgsl_a5e8022c__WallNormals",mangledName:"_vgsl_26df41e1___vgsl_a5e8022c__WallNormals",members:[{name:"large",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"micro",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"combined",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_e75165fc__LightWall",mangledName:"_vgsl_26df41e1___vgsl_e75165fc__LightWall"},align:16,size:192,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"prismCenter",offset:96,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismCenter",mangledName:"prismCenter",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"lightDirection",offset:112,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"lightDirection",mangledName:"lightDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"materialWorldScale",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"materialWorldScale",mangledName:"materialWorldScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"normalStrength",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"normalStrength",mangledName:"normalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalFrequency",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalFrequency",mangledName:"microNormalFrequency",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"microNormalStrength",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"microNormalStrength",mangledName:"microNormalStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambient",offset:140,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambient",mangledName:"ambient",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ambientLightStrength",offset:144,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ambientLightStrength",mangledName:"ambientLightStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"globalLightTransfer",offset:148,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"globalLightTransfer",mangledName:"globalLightTransfer",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowContrast",offset:152,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowContrast",mangledName:"shadowContrast",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowPivot",offset:156,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowPivot",mangledName:"shadowPivot",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"shadowFloor",offset:160,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"shadowFloor",mangledName:"shadowFloor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"highlightExposure",offset:164,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"highlightExposure",mangledName:"highlightExposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismShadowStrength",offset:168,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismShadowStrength",mangledName:"prismShadowStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismAoStrength",offset:172,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismAoStrength",mangledName:"prismAoStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"groundingScale",offset:176,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"groundingScale",mangledName:"groundingScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:157e631c4b93f335",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"wallPoint",resolvedName:"_vgsl_e75165fc__wallPoint",parameterNames:["params","uv"]},{name:"evaluateWall",resolvedName:"_vgsl_e75165fc__evaluateWall",parameterNames:["worldPosition","screenUv","params","wallMaterial","wallLighting","materialSampler"]},{name:"srgbToLinear",resolvedName:"_vgsl_05089c1d__srgbToLinear",parameterNames:["value"]},{name:"srgbToLinear3",resolvedName:"_vgsl_05089c1d__srgbToLinear3",parameterNames:["value"]},{name:"linearToSrgb",resolvedName:"_vgsl_05089c1d__linearToSrgb",parameterNames:["value"]},{name:"linearToSrgb3",resolvedName:"_vgsl_05089c1d__linearToSrgb3",parameterNames:["value"]},{name:"tonemapAces",resolvedName:"_vgsl_05089c1d__tonemapAces",parameterNames:["value"]},{name:"evaluateGlassGrounding",resolvedName:"_vgsl_01348419__evaluateGlassGrounding",parameterNames:["prismShadow","prismAo"]},{name:"evaluateWallNormalsFromMaterial",resolvedName:"_vgsl_a5e8022c__evaluateWallNormalsFromMaterial",parameterNames:["worldPosition","materialWorldScale","normalStrength","microNormalFrequency","microNormalStrength","material","wallMaterial","materialSampler"]}]})});var k6={};Sn(k6,{createLightDebugDraws:()=>oA});function oA(e,a){if(!a.assets)throw new Error("prepare() must load light assets before debug previews.");let t={},n=[];for(let[s,u]of Object.entries(Kf)){let d=Oe(e.gpu,{shader:S6,vertices:6,depth:!1,entry:{vertex:"vs_debug",fragment:u},label:`${e.label}.debug.${s}`});n.push(d),t[s]=d}let r=Ue(e.gpu,x6,{label:`${e.label}.debug.raw-caustic.${Zf}`});r.set({causticProfile:a.assets.causticProfile,causticSampler:a.materialSampler}),t["raw-caustic"]=r;let i=Oe(e.gpu,{shader:Ff,geometry:e.lightGeometry,blend:"additive",depth:!1,cull:"none",label:`${e.label}.debug.projected-caustic`});t["projected-caustic"]=i;let o=Oe(e.gpu,{shader:Of,geometry:a.prismShadowGeometry,depth:!1,cull:"none",entry:{vertex:"vs_main",fragment:"fs_debug"},label:`${e.label}.debug.prism-cast-shadow`});t["prism-shadow"]=o;let l={sources:t,ranges:{"projected-caustic":{firstVertex:a.lightMeshLayout.outgoingFirstVertex,vertices:a.lightMeshLayout.outgoingVertices}},bind(){let s=a.assets;if(!s)return;let u={params:Xf(e),wallMaterial:s.wallMaterial,wallLighting:s.wallLighting,materialSampler:a.materialSampler};for(let d of n)d.set(u);i.set({scene:hi(e,1,a.lightMeshLayout),caustic:Qf(e),causticProfile:s.causticProfile,causticSampler:a.materialSampler,wallMaterial:s.wallMaterial}),o.set({shadow:qf(e.view.viewProjection)})}};return l.bind(),l}var C6=w(()=>{ma();_6();Wv();jv();L6();$s();iy();Vf();ey()});var P6={};Sn(P6,{LIGHT_CAUSTIC_DEBUG_ENTRY:()=>Zf,LIGHT_TARGET_COUNT:()=>h6,LIGHT_WALL_DEBUG_ENTRIES:()=>Kf,createLightPipeline:()=>lA});function lA(e,a={}){let t=a.quality??"high",n=Jk(e,t),r=a.assetLoader,i=!1,o,l,s=mk;return{mode:"light",lightMeshLayout:n.lightMeshLayout,get targets(){return{backdropHDR:n.backdropHDR,sceneHDR:n.sceneHDR}},async prepare(u){if(i)throw new Error("Cannot prepare a destroyed light pipeline.");Do(e,u.size),v6(n,e,u.size),s=Rv({quality:t,lightMeshLayout:n.lightMeshLayout,backdrop:n.backdropHDR,scene:n.sceneHDR,outputFormat:u.format}),Hf(n,e);let d=Df(e),c=n.assets,f=c?Promise.resolve(c):Tv(e.gpu,r),p=Promise.resolve().then(()=>Promise.all(uA(n,u))),[h,y,_]=await Promise.allSettled([f,d,p]),m=h.status==="fulfilled"?h.value:void 0;if(i){c||qs(m);return}if(h.status==="rejected")throw h.reason;if(y.status==="rejected")throw c||qs(m),y.reason;if(_.status==="rejected")throw c||qs(m),_.reason;n.assets=m,ay(n,e),!i&&d6(n,e)},resize(u){i||ny(n,u)},bind(u,d){i||(ay(n,e,d?.updateScene??!0,d?.revealProgress??1,d?.beamWidthReveal??1),o?.bind())},render(u,d,c){f6(u,n,e,d,c)},debugSources:()=>s,debugTarget(u){return sA(n,e,u)},async createDebugDraws(){if(i)throw new Error("Cannot create previews for a destroyed light pipeline.");if(!n.assets)throw new Error("prepare() must load light assets before debug previews.");l??=Promise.resolve().then(()=>(C6(),k6)).then(({createLightDebugDraws:u})=>{if(i)throw new Error("Cannot create previews for a destroyed light pipeline.");return o=u(e,n),o});try{return await l}catch(u){throw l=void 0,u}},destroy(){i||(i=!0,o=void 0,l=void 0,y6(n),n.prismShadowGeometry.destroy(),qs(n.assets),n.assets=void 0)}}}function sA(e,a,t){let n=e.backdropHDR,r=e.sceneHDR;if(t==="backdrop-hdr"&&n)return{primary:n};if(t==="scene-hdr"&&r)return{primary:r};if(t==="final-output"&&r)return{primary:r,exposure:a.controls.lightMode.output.exposure,toneMapping:Yc[a.controls.lightMode.output.toneMapping]};if(t==="front-glass"&&r&&n)return{primary:r,secondary:n,mode:"difference",differenceGain:5}}function uA(e,a){let t=e.backdropHDR,n=e.sceneHDR,r={colors:[a.format]};return[e.wall.compile(t),e.prismShadow.compile(t),e.caustic.compile(t),e.glassBack.compile(t),...e.lightWireframe?[e.lightWireframe.compile(t)]:[],e.copyBackdrop.compile(n),e.glassFront.compile(n),e.glassAccent.compile(n),...e.wireframe?[e.wireframe.compile(n)]:[],e.present.compile(r)]}var I6=w(()=>{dk();Nv();zo();br();ga();u6();c6();Zv();m6();ry();ry();iy()});var M6,oy,E6=w(()=>{M6=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(M6),e),oy=M6({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\dark\\passes\\bloom\\bloom-blur-paired.wgsl
// One axis of the Gaussian blur with adjacent positive/negative taps paired
// through bilinear filtering. CPU-precomputed weights and fractional offsets
// reconstruct the same discrete kernel with fewer texture samples.

const _vgsl_f016ef3b__MAX_PAIR_TAPS: u32 = 11u;

struct _vgsl_f016ef3b__BlurParams {
  direction: vec2f,
  texelSize: vec2f,
  // x = center weight, y = active pair count.
  kernel: vec4f,
  weights0: vec4f,
  weights1: vec4f,
  weights2: vec4f,
  offsets0: vec4f,
  offsets1: vec4f,
  offsets2: vec4f,
}

@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: _vgsl_f016ef3b__BlurParams;

fn _vgsl_f016ef3b__pair_weight(index: u32) -> f32 {
  let values = array<f32, 12>(
    params.weights0.x,
    params.weights0.y,
    params.weights0.z,
    params.weights0.w,
    params.weights1.x,
    params.weights1.y,
    params.weights1.z,
    params.weights1.w,
    params.weights2.x,
    params.weights2.y,
    params.weights2.z,
    params.weights2.w,
  );
  return values[index];
}

fn _vgsl_f016ef3b__pair_offset(index: u32) -> f32 {
  let values = array<f32, 12>(
    params.offsets0.x,
    params.offsets0.y,
    params.offsets0.z,
    params.offsets0.w,
    params.offsets1.x,
    params.offsets1.y,
    params.offsets1.z,
    params.offsets1.w,
    params.offsets2.x,
    params.offsets2.y,
    params.offsets2.z,
    params.offsets2.w,
  );
  return values[index];
}

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  var color = textureSampleLevel(sourceTexture, sourceSampler, uv, 0.0).rgb
    * params.kernel.x;
  let pairCount = min(_vgsl_f016ef3b__MAX_PAIR_TAPS, u32(max(params.kernel.y, 0.0)));
  for (var pair = 0u; pair < _vgsl_f016ef3b__MAX_PAIR_TAPS; pair = pair + 1u) {
    if (pair >= pairCount) { break; }
    let offset = params.direction * params.texelSize * _vgsl_f016ef3b__pair_offset(pair);
    color += (
      textureSampleLevel(sourceTexture, sourceSampler, uv + offset, 0.0).rgb
      + textureSampleLevel(sourceTexture, sourceSampler, uv - offset, 0.0).rgb
    ) * _vgsl_f016ef3b__pair_weight(pair);
  }
  return vec4f(max(color, vec3f(0.0)), 1.0);
}
`,reflection:{bindings:[{group:0,binding:0,name:"sourceTexture",mangledName:"sourceTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"sourceSampler",mangledName:"sourceSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}},{group:0,binding:2,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_f016ef3b__BlurParams",mangledName:"_vgsl_f016ef3b___vgsl_f016ef3b__BlurParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_f016ef3b__BlurParams",mangledName:"_vgsl_f016ef3b___vgsl_f016ef3b__BlurParams",members:[{name:"direction",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"texelSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"kernel",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"weights0",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"weights1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"weights2",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"offsets0",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"offsets1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"offsets2",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_f016ef3b__BlurParams",mangledName:"_vgsl_f016ef3b___vgsl_f016ef3b__BlurParams"},align:16,size:128,members:[{name:"direction",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"direction",mangledName:"direction",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"texelSize",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"texelSize",mangledName:"texelSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"kernel",offset:16,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"kernel",mangledName:"kernel",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"weights0",offset:32,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"weights0",mangledName:"weights0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"weights1",offset:48,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"weights1",mangledName:"weights1",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"weights2",offset:64,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"weights2",mangledName:"weights2",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"offsets0",offset:80,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"offsets0",mangledName:"offsets0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"offsets1",offset:96,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"offsets1",mangledName:"offsets1",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"offsets2",offset:112,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"offsets2",mangledName:"offsets2",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:128}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2}],samplingPairs:[{texture:{group:0,binding:0},sampler:{group:0,binding:1},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_f016ef3b__BlurParams",mangledName:"_vgsl_f016ef3b___vgsl_f016ef3b__BlurParams",members:[{name:"direction",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"texelSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"kernel",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"weights0",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"weights1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"weights2",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"offsets0",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"offsets1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"offsets2",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_f016ef3b__BlurParams",mangledName:"_vgsl_f016ef3b___vgsl_f016ef3b__BlurParams"},align:16,size:128,members:[{name:"direction",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"direction",mangledName:"direction",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"texelSize",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"texelSize",mangledName:"texelSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"kernel",offset:16,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"kernel",mangledName:"kernel",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"weights0",offset:32,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"weights0",mangledName:"weights0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"weights1",offset:48,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"weights1",mangledName:"weights1",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"weights2",offset:64,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"weights2",mangledName:"weights2",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"offsets0",offset:80,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"offsets0",mangledName:"offsets0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"offsets1",offset:96,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"offsets1",mangledName:"offsets1",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"offsets2",offset:112,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"offsets2",mangledName:"offsets2",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:5be96d2f921e5aff",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});var T6,ly,A6=w(()=>{T6=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(T6),e),ly=T6({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\dark\\passes\\bloom\\bloom-blur.wgsl
// One axis of an energy-normalized Gaussian blur. The same shader serves every
// pyramid level; coefficients beyond each level's kernel are zero-padded.

const _vgsl_98206217__MAX_KERNEL_TAPS: u32 = 22u;

struct _vgsl_98206217__BlurParams {
  direction: vec2f,
  texelSize: vec2f,
  tapCount: f32,
  coefficients0: vec4f,
  coefficients1: vec4f,
  coefficients2: vec4f,
  coefficients3: vec4f,
  coefficients4: vec4f,
  coefficients5: vec4f,
}

@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: _vgsl_98206217__BlurParams;

fn _vgsl_98206217__coefficient(index: u32) -> f32 {
  let values = array<f32, 24>(
    params.coefficients0.x,
    params.coefficients0.y,
    params.coefficients0.z,
    params.coefficients0.w,
    params.coefficients1.x,
    params.coefficients1.y,
    params.coefficients1.z,
    params.coefficients1.w,
    params.coefficients2.x,
    params.coefficients2.y,
    params.coefficients2.z,
    params.coefficients2.w,
    params.coefficients3.x,
    params.coefficients3.y,
    params.coefficients3.z,
    params.coefficients3.w,
    params.coefficients4.x,
    params.coefficients4.y,
    params.coefficients4.z,
    params.coefficients4.w,
    params.coefficients5.x,
    params.coefficients5.y,
    params.coefficients5.z,
    params.coefficients5.w,
  );
  return values[index];
}

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  var color = textureSampleLevel(sourceTexture, sourceSampler, uv, 0.0).rgb
    * _vgsl_98206217__coefficient(0u);
  let tapCount = min(_vgsl_98206217__MAX_KERNEL_TAPS, u32(max(params.tapCount, 1.0)));
  for (var tap = 1u; tap < _vgsl_98206217__MAX_KERNEL_TAPS; tap = tap + 1u) {
    if (tap >= tapCount) { break; }
    let offset = params.direction * params.texelSize * f32(tap);
    let weight = _vgsl_98206217__coefficient(tap);
    color += (
      textureSampleLevel(sourceTexture, sourceSampler, uv + offset, 0.0).rgb
      + textureSampleLevel(sourceTexture, sourceSampler, uv - offset, 0.0).rgb
    ) * weight;
  }
  return vec4f(max(color, vec3f(0.0)), 1.0);
}
`,reflection:{bindings:[{group:0,binding:0,name:"sourceTexture",mangledName:"sourceTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"sourceSampler",mangledName:"sourceSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}},{group:0,binding:2,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_98206217__BlurParams",mangledName:"_vgsl_98206217___vgsl_98206217__BlurParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_98206217__BlurParams",mangledName:"_vgsl_98206217___vgsl_98206217__BlurParams",members:[{name:"direction",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"texelSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"tapCount",type:{kind:"scalar",name:"f32"}},{name:"coefficients0",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"coefficients1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"coefficients2",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"coefficients3",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"coefficients4",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"coefficients5",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_98206217__BlurParams",mangledName:"_vgsl_98206217___vgsl_98206217__BlurParams"},align:16,size:128,members:[{name:"direction",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"direction",mangledName:"direction",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"texelSize",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"texelSize",mangledName:"texelSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"tapCount",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"tapCount",mangledName:"tapCount",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"coefficients0",offset:32,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients0",mangledName:"coefficients0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"coefficients1",offset:48,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients1",mangledName:"coefficients1",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"coefficients2",offset:64,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients2",mangledName:"coefficients2",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"coefficients3",offset:80,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients3",mangledName:"coefficients3",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"coefficients4",offset:96,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients4",mangledName:"coefficients4",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"coefficients5",offset:112,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients5",mangledName:"coefficients5",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:128}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2}],samplingPairs:[{texture:{group:0,binding:0},sampler:{group:0,binding:1},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_98206217__BlurParams",mangledName:"_vgsl_98206217___vgsl_98206217__BlurParams",members:[{name:"direction",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"texelSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"tapCount",type:{kind:"scalar",name:"f32"}},{name:"coefficients0",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"coefficients1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"coefficients2",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"coefficients3",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"coefficients4",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"coefficients5",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_98206217__BlurParams",mangledName:"_vgsl_98206217___vgsl_98206217__BlurParams"},align:16,size:128,members:[{name:"direction",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"direction",mangledName:"direction",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"texelSize",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"texelSize",mangledName:"texelSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"tapCount",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"tapCount",mangledName:"tapCount",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"coefficients0",offset:32,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients0",mangledName:"coefficients0",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"coefficients1",offset:48,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients1",mangledName:"coefficients1",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"coefficients2",offset:64,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients2",mangledName:"coefficients2",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"coefficients3",offset:80,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients3",mangledName:"coefficients3",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"coefficients4",offset:96,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients4",mangledName:"coefficients4",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}},{name:"coefficients5",offset:112,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"coefficients5",mangledName:"coefficients5",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:2cd7aea0ac4ed950",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});var D6,R6,z6=w(()=>{D6=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(D6),e),R6=D6({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\dark\\passes\\bloom\\bloom-composite-low.wgsl
// Recombines the two bloom scales retained by the low-quality pipeline.

struct _vgsl_dbe0b9a9__CompositeParams {
  radius: f32,
  factors: vec2f,
}

@group(0) @binding(0) var level0Texture: texture_2d<f32>;
@group(0) @binding(1) var level1Texture: texture_2d<f32>;
@group(0) @binding(2) var levelSampler: sampler;
@group(0) @binding(3) var<uniform> params: _vgsl_dbe0b9a9__CompositeParams;

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let radius = clamp(params.radius, 0.0, 1.0);
  let weight0 = mix(params.factors.x, params.factors.y, radius);
  let weight1 = mix(params.factors.y, params.factors.x, radius);
  let color = (
    textureSampleLevel(level0Texture, levelSampler, uv, 0.0).rgb * weight0
      + textureSampleLevel(level1Texture, levelSampler, uv, 0.0).rgb * weight1
  ) / max(weight0 + weight1, 0.0001);
  return vec4f(max(color, vec3f(0.0)), 1.0);
}
`,reflection:{bindings:[{group:0,binding:0,name:"level0Texture",mangledName:"level0Texture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"level1Texture",mangledName:"level1Texture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"levelSampler",mangledName:"levelSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}},{group:0,binding:3,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_dbe0b9a9__CompositeParams",mangledName:"_vgsl_dbe0b9a9___vgsl_dbe0b9a9__CompositeParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_dbe0b9a9__CompositeParams",mangledName:"_vgsl_dbe0b9a9___vgsl_dbe0b9a9__CompositeParams",members:[{name:"radius",type:{kind:"scalar",name:"f32"}},{name:"factors",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_dbe0b9a9__CompositeParams",mangledName:"_vgsl_dbe0b9a9___vgsl_dbe0b9a9__CompositeParams"},align:8,size:16,members:[{name:"radius",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"radius",mangledName:"radius",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"factors",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"factors",mangledName:"factors",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:16}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:0},sampler:{group:0,binding:2},mode:"filtering"},{texture:{group:0,binding:1},sampler:{group:0,binding:2},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_dbe0b9a9__CompositeParams",mangledName:"_vgsl_dbe0b9a9___vgsl_dbe0b9a9__CompositeParams",members:[{name:"radius",type:{kind:"scalar",name:"f32"}},{name:"factors",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_dbe0b9a9__CompositeParams",mangledName:"_vgsl_dbe0b9a9___vgsl_dbe0b9a9__CompositeParams"},align:8,size:16,members:[{name:"radius",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"radius",mangledName:"radius",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"factors",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"factors",mangledName:"factors",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:392343e901a6538f",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});var N6,B6,F6=w(()=>{N6=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(N6),e),B6=N6({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\dark\\passes\\bloom\\bloom-composite.wgsl
// Recombines the three detailed scales reserved for visible bloom. Increasing
// radius transfers weight toward the broadest of those scales without
// enlarging discrete taps.

struct _vgsl_48d77e9b__CompositeParams {
  radius: f32,
  factors: vec4f,
}

@group(0) @binding(0) var level0Texture: texture_2d<f32>;
@group(0) @binding(1) var level1Texture: texture_2d<f32>;
@group(0) @binding(2) var level2Texture: texture_2d<f32>;
@group(0) @binding(3) var levelSampler: sampler;
@group(0) @binding(4) var<uniform> params: _vgsl_48d77e9b__CompositeParams;

fn _vgsl_48d77e9b__factor(index: u32) -> f32 {
  let nearToFar = array<f32, 4>(
    params.factors.x,
    params.factors.y,
    params.factors.z,
    params.factors.w,
  );
  return mix(
    nearToFar[index],
    nearToFar[2u - index],
    clamp(params.radius, 0.0, 1.0),
  );
}

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let weight0 = _vgsl_48d77e9b__factor(0u);
  let weight1 = _vgsl_48d77e9b__factor(1u);
  let weight2 = _vgsl_48d77e9b__factor(2u);
  let color = (
    textureSampleLevel(level0Texture, levelSampler, uv, 0.0).rgb * weight0
    + textureSampleLevel(level1Texture, levelSampler, uv, 0.0).rgb * weight1
    + textureSampleLevel(level2Texture, levelSampler, uv, 0.0).rgb * weight2
  ) / max(weight0 + weight1 + weight2, 0.0001);
  return vec4f(max(color, vec3f(0.0)), 1.0);
}
`,reflection:{bindings:[{group:0,binding:0,name:"level0Texture",mangledName:"level0Texture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"level1Texture",mangledName:"level1Texture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"level2Texture",mangledName:"level2Texture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:3,name:"levelSampler",mangledName:"levelSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}},{group:0,binding:4,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_48d77e9b__CompositeParams",mangledName:"_vgsl_48d77e9b___vgsl_48d77e9b__CompositeParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_48d77e9b__CompositeParams",mangledName:"_vgsl_48d77e9b___vgsl_48d77e9b__CompositeParams",members:[{name:"radius",type:{kind:"scalar",name:"f32"}},{name:"factors",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_48d77e9b__CompositeParams",mangledName:"_vgsl_48d77e9b___vgsl_48d77e9b__CompositeParams"},align:16,size:32,members:[{name:"radius",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"radius",mangledName:"radius",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"factors",offset:16,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"factors",mangledName:"factors",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:32}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3},{group:0,binding:4}],samplingPairs:[{texture:{group:0,binding:0},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_48d77e9b__CompositeParams",mangledName:"_vgsl_48d77e9b___vgsl_48d77e9b__CompositeParams",members:[{name:"radius",type:{kind:"scalar",name:"f32"}},{name:"factors",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_48d77e9b__CompositeParams",mangledName:"_vgsl_48d77e9b___vgsl_48d77e9b__CompositeParams"},align:16,size:32,members:[{name:"radius",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"radius",mangledName:"radius",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"factors",offset:16,align:16,size:16,type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},layout:{name:"factors",mangledName:"factors",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:c5513e9bddcc0250",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});var O6,U6,G6=w(()=>{O6=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(O6),e),U6=O6({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\dark\\passes\\bloom\\bloom-extract.wgsl
// Softly isolates HDR highlights before the blur pyramid.

struct _vgsl_df53d68e__ExtractParams {
  threshold: f32,
}

@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: _vgsl_df53d68e__ExtractParams;

fn _vgsl_df53d68e__brightContribution(color: vec3f) -> vec3f {
  let brightness = max(max(color.r, color.g), color.b);
  let threshold = max(params.threshold, 0.0);
  let knee = max(threshold * 0.5, 0.0001);
  var soft = clamp(brightness - threshold + knee, 0.0, 2.0 * knee);
  soft = soft * soft / (4.0 * knee + 0.0001);
  let contribution = max(brightness - threshold, soft)
    / max(brightness, 0.0001);
  return color * contribution;
}

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let color = textureSampleLevel(sourceTexture, sourceSampler, uv, 0.0).rgb;
  return vec4f(_vgsl_df53d68e__brightContribution(max(color, vec3f(0.0))), 1.0);
}
`,reflection:{bindings:[{group:0,binding:0,name:"sourceTexture",mangledName:"sourceTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"sourceSampler",mangledName:"sourceSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}},{group:0,binding:2,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_df53d68e__ExtractParams",mangledName:"_vgsl_df53d68e___vgsl_df53d68e__ExtractParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_df53d68e__ExtractParams",mangledName:"_vgsl_df53d68e___vgsl_df53d68e__ExtractParams",members:[{name:"threshold",type:{kind:"scalar",name:"f32"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_df53d68e__ExtractParams",mangledName:"_vgsl_df53d68e___vgsl_df53d68e__ExtractParams"},align:4,size:4,members:[{name:"threshold",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"threshold",mangledName:"threshold",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:4}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2}],samplingPairs:[{texture:{group:0,binding:0},sampler:{group:0,binding:1},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_df53d68e__ExtractParams",mangledName:"_vgsl_df53d68e___vgsl_df53d68e__ExtractParams",members:[{name:"threshold",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_df53d68e__ExtractParams",mangledName:"_vgsl_df53d68e___vgsl_df53d68e__ExtractParams"},align:4,size:4,members:[{name:"threshold",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"threshold",mangledName:"threshold",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:7cff548be29765da",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});function q6(e,a,t=dA){let n=Math.min(e.length,Math.max(1,Math.floor(a))),r=Math.ceil((n-1)/2);if(r>t)throw new RangeError(`Bloom paired kernel needs ${r} slots.`);let i=Array(t).fill(0),o=Array(t).fill(0);for(let l=0;l<r;l++){let s=1+l*2,u=s+1,d=e[s]??0,c=u<n?e[u]??0:0,f=d+c;i[l]=f,o[l]=f>0?(s*d+u*c)/f:s}return{centerWeight:e[0]??0,pairCount:r,weights:i,offsets:o}}var Yf,dA,sy=w(()=>{pr();Yf=[{horizontal:"bilinear-pairs",vertical:"bilinear-pairs"},{horizontal:"raw",vertical:"bilinear-pairs"},{horizontal:"raw",vertical:"bilinear-pairs"},{horizontal:"bilinear-pairs",vertical:"bilinear-pairs"}],dA=12});var V6,H6,$6=w(()=>{V6=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(V6),e),H6=V6({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\dark\\passes\\particles\\dust.wgsl
// Sparse volumetric dust, composited after tone mapping.
//
// Every instance is a screen-facing quad whose deterministic index selects one
// of four physical-looking populations: mostly pinprick grains, some visible
// flakes, rare soft motes and exceptional out-of-focus bokeh. One broad,
// unthresholded light level reveals them independently of visible bloom.

      

struct _vgsl_9e21a066__DustParams {
  viewProjection: mat4x4f,
  fieldHalfExtent: vec2f,
  outputSize: vec2f,
  time: f32,
  cameraDistance: f32,
  lightPlaneZ: f32,
  prismA: vec2f,
  prismB: vec2f,
  prismC: vec2f,
  prismFrontZ: f32,
  revealProgress: f32,
}

@group(0) @binding(0) var<uniform> params: _vgsl_9e21a066__DustParams;
@group(0) @binding(1) var colorTexture: texture_2d<f32>;
@group(0) @binding(2) var lightTexture: texture_2d<f32>;
@group(0) @binding(3) var lightSampler: sampler;

struct _vgsl_9e21a066__VertexOut {
  @builtin(position) position: vec4f,
  @location(0) pointCoord: vec2f,
  @location(1) lightUv: vec2f,
  @location(2) @interpolate(flat, either) sparkle: f32,
  @location(3) @interpolate(flat, either) softness: f32,
  @location(4) @interpolate(flat, either) prismUvA: vec2f,
  @location(5) @interpolate(flat, either) prismUvB: vec2f,
  @location(6) @interpolate(flat, either) prismUvC: vec2f,
  @location(7) @interpolate(flat, either) opacity: f32,
};

const _vgsl_9e21a066__TAU: f32 = 6.28318530718;
const _vgsl_9e21a066__LIGHT_RESPONSE: f32 = 82.0;
const _vgsl_9e21a066__LIGHT_FALLOFF_POWER: f32 = 5.5;
const _vgsl_9e21a066__DUST_EXPOSURE: f32 = 0.72;

fn _vgsl_9e21a066__hash11(value: f32) -> f32 {
  return fract(sin(value * 127.1) * 43758.5453);
}

// Integer hashing keeps respawn positions stable for long-running sessions.
// Growing f32 inputs eventually lose the low bits that distinguish particles,
// especially before a trigonometric hash.
fn _vgsl_9e21a066__hashU32(value: u32) -> f32 {
  var mixed = value;
  mixed = mixed ^ (mixed >> 16u);
  mixed = mixed * 0x7feb352du;
  mixed = mixed ^ (mixed >> 15u);
  mixed = mixed * 0x846ca68bu;
  mixed = mixed ^ (mixed >> 16u);
  return f32(mixed & 0x00ffffffu) / 16777216.0;
}

fn _vgsl_9e21a066__quadCorner(vertexIndex: u32) -> vec2f {
  let cornerIndex = array<u32, 6>(0u, 1u, 2u, 2u, 1u, 3u)[vertexIndex % 6u];
  switch (cornerIndex) {
    case 0u: { return vec2f(-1.0, -1.0); }
    case 1u: { return vec2f( 1.0, -1.0); }
    case 2u: { return vec2f(-1.0,  1.0); }
    default: { return vec2f( 1.0,  1.0); }
  }
}

fn _vgsl_9e21a066__projectUv(point: vec3f) -> vec2f {
  let clip = params.viewProjection * vec4f(point, 1.0);
  let ndc = clip.xy / max(clip.w, 0.00001);
  return vec2f(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5);
}

fn _vgsl_9e21a066__edgeSide(start: vec2f, end: vec2f, point: vec2f) -> f32 {
  let edge = end - start;
  let offset = point - start;
  return edge.x * offset.y - edge.y * offset.x;
}

fn _vgsl_9e21a066__insideTriangle(
  point: vec2f,
  a: vec2f,
  b: vec2f,
  c: vec2f,
) -> bool {
  let sideA = _vgsl_9e21a066__edgeSide(a, b, point);
  let sideB = _vgsl_9e21a066__edgeSide(b, c, point);
  let sideC = _vgsl_9e21a066__edgeSide(c, a, point);
  let hasNegative = sideA < 0.0 || sideB < 0.0 || sideC < 0.0;
  let hasPositive = sideA > 0.0 || sideB > 0.0 || sideC > 0.0;
  return !(hasNegative && hasPositive);
}

/** Diameter and profile softness for one progressively rarer dust population. */
fn _vgsl_9e21a066__dustAppearance(classSeed: f32, sizeSeed: f32) -> vec2f {
  if (classSeed < 0.82) {
    // Most of the field is stable, just-resolved airborne powder.
    return vec2f(mix(1.05, 1.75, sizeSeed * sizeSeed), 0.04);
  }
  if (classSeed < 0.95) {
    // A small number of flakes carry the readable sparkles.
    return vec2f(mix(1.8, 3.8, pow(sizeSeed, 1.4)), 0.18);
  }
  if (classSeed < 0.99) {
    // Rare larger motes are softer and much less energetic.
    return vec2f(mix(4.2, 9.0, pow(sizeSeed, 0.75)), 0.58);
  }
  if (classSeed < 0.996) {
    // Less than one percent becomes visible defocused bokeh.
    return vec2f(mix(12.0, 28.0, pow(sizeSeed, 0.8)), 1.0);
  }
  // Only a handful of instances become very large foreground bokeh. Their
  // opacity is derived from diameter below, so they remain atmospheric rather
  // than turning into opaque blobs.
  return vec2f(mix(32.0, 72.0, pow(sizeSeed, 0.8)), 1.0);
}

@vertex
fn vs_main(
  @builtin(vertex_index) vertexIndex: u32,
  @builtin(instance_index) instanceIndex: u32,
) -> _vgsl_9e21a066__VertexOut {
  let id = f32(instanceIndex) + 1.0;
  let seedLife = _vgsl_9e21a066__hash11(id * 19.127 + 71.0);
  let seedPhase = _vgsl_9e21a066__hash11(id * 23.417 + 83.0);
  let lifeDuration = mix(1.0, 7.0, seedLife);
  let lifeClock = params.time + seedPhase * lifeDuration;
  let lifeGeneration = floor(lifeClock / lifeDuration);
  let lifePhase = fract(lifeClock / lifeDuration);

  // A completed lifecycle creates a new particle rather than reviving the old
  // one. The position changes only at the zero-opacity seam between cycles.
  let spawnKey = (instanceIndex + 1u)
    ^ (u32(lifeGeneration) * 0x9e3779b9u);
  let seedX = _vgsl_9e21a066__hashU32(spawnKey ^ 0xa511e9b3u);
  let seedY = _vgsl_9e21a066__hashU32(spawnKey ^ 0x63d83595u);
  let seedZ = _vgsl_9e21a066__hashU32(spawnKey ^ 0x9e3779b9u);
  let seedDepth = _vgsl_9e21a066__hashU32(spawnKey ^ 0xc2b2ae35u);
  let seedSize = _vgsl_9e21a066__hash11(id * 7.731 + 31.0);
  let seedClass = _vgsl_9e21a066__hash11(id * 9.173 + 37.0);
  let seedEnergy = _vgsl_9e21a066__hash11(id * 11.917 + 43.0);
  let seedShape = _vgsl_9e21a066__hash11(id * 13.531 + 47.0);
  let seedAngle = _vgsl_9e21a066__hash11(id * 17.273 + 59.0);

  // A triangular depth distribution concentrates most motes around the same
  // plane as the light sheet. The small remaining spread still reads as volume,
  // without the strong parallax caused by particles close to the camera.
  let dustZ = params.lightPlaneZ + (seedZ + seedDepth - 1.0) * 0.14;
  var worldPosition = vec3f(
    (seedX * 2.0 - 1.0) * params.fieldHalfExtent.x,
    (seedY * 2.0 - 1.0) * params.fieldHalfExtent.y,
    dustZ,
  );
  // \`fieldHalfExtent\` describes the wall plane. Narrow it towards the camera
  // so every depth slice fills approximately the same visible frustum instead
  // of wasting most of the close particles outside the viewport.
  let depthScale = clamp(
    (params.cameraDistance - worldPosition.z) / max(params.cameraDistance, 0.001),
    0.08,
    1.0,
  );
  worldPosition.x *= depthScale;
  worldPosition.y *= depthScale;
  worldPosition += vec3f(
    sin(params.time * mix(0.09, 0.17, seedY) + seedZ * _vgsl_9e21a066__TAU) * mix(0.008, 0.035, seedSize),
    sin(params.time * mix(0.07, 0.14, seedZ) + seedX * _vgsl_9e21a066__TAU) * mix(0.01, 0.04, seedY),
    sin(params.time * mix(0.05, 0.1, seedX) + seedY * _vgsl_9e21a066__TAU) * mix(0.006, 0.025, seedZ),
  );

  let projected = params.viewProjection * vec4f(worldPosition, 1.0);
  let ndc = projected.xy / max(projected.w, 0.00001);
  let unsnappedUv = vec2f(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5);
  // Anchor every billboard at a physical pixel centre. A one-pixel mote can
  // now move between pixels, but it cannot sit between them and alternate its
  // raster coverage from frame to frame.
  let pixelCenter = floor(
    unsnappedUv * max(params.outputSize, vec2f(1.0)),
  ) + vec2f(0.5);
  let lightUv = pixelCenter / max(params.outputSize, vec2f(1.0));
  let snappedNdc = vec2f(lightUv.x * 2.0 - 1.0, 1.0 - lightUv.y * 2.0);
  let corner = _vgsl_9e21a066__quadCorner(vertexIndex);
  let appearance = _vgsl_9e21a066__dustAppearance(seedClass, seedSize);
  let radiusPixels = appearance.x * 0.5;

  // Powder is not made of perfect discs. Tiny flakes get mild anisotropy and
  // arbitrary orientation; large bokeh stays circular like a defocused lens
  // footprint.
  let rawAspect = mix(0.68, 1.32, seedShape);
  let aspect = mix(rawAspect, 1.0, appearance.y);
  let angle = seedAngle * _vgsl_9e21a066__TAU;
  let axisX = vec2f(cos(angle), sin(angle));
  let axisY = vec2f(-axisX.y, axisX.x);
  let shapedCorner = axisX * corner.x * aspect
    + axisY * corner.y / max(aspect, 0.001);
  let clipOffset = shapedCorner * radiusPixels * 2.0
    / max(params.outputSize, vec2f(1.0));

  // A continuous inverse-size response is the governing rule: every larger
  // mote is dimmer than an equivalently oriented smaller one. Tiny grains keep
  // a useful energy floor so subpixel coverage cannot make them blink out.
  let opacityBySize = min(
    1.0,
    pow(1.5 / max(appearance.x, 1.5), 0.9),
  );
  let energyVariation = 0.3 + 1.1 * pow(seedEnergy, 3.0);
  // Orientation changes are almost imperceptible on the small population and
  // only slightly stronger on soft bokeh; motion, not flicker, carries life.
  let twinkleAmount = mix(0.015, 0.06, appearance.y);
  let twinkle = 1.0 + twinkleAmount * sin(
    params.time * mix(0.12, 0.28, seedShape) + seedAngle * _vgsl_9e21a066__TAU,
  );
  // Each mote has an independent, long visibility cycle. Both ends of the
  // cycle are zero, so wrapping is seamless; the slow smoothsteps make dust
  // materialise and dissolve instead of blinking. Random lifetimes keep the
  // field continuously changing without synchronising its particles.
  let fadeFraction = mix(0.14, 0.24, seedShape);
  let lifecycle = smoothstep(0.0, fadeFraction, lifePhase)
    * (1.0 - smoothstep(1.0 - fadeFraction, 1.0, lifePhase));

  var out: _vgsl_9e21a066__VertexOut;
  out.position = vec4f(
    (snappedNdc + clipOffset) * projected.w,
    projected.z,
    projected.w,
  );
  out.pointCoord = corner;
  out.lightUv = lightUv;
  out.sparkle = opacityBySize * energyVariation * twinkle;
  out.softness = appearance.y;
  out.prismUvA = _vgsl_9e21a066__projectUv(vec3f(params.prismA, params.prismFrontZ));
  out.prismUvB = _vgsl_9e21a066__projectUv(vec3f(params.prismB, params.prismFrontZ));
  out.prismUvC = _vgsl_9e21a066__projectUv(vec3f(params.prismC, params.prismFrontZ));
  out.opacity = lifecycle;
  return out;
}

@fragment
fn fs_main(in: _vgsl_9e21a066__VertexOut) -> @location(0) vec4f {
  let radiusSquared = dot(in.pointCoord, in.pointCoord);
  if (radiusSquared > 1.0) { discard; }
  let fragmentUv = in.position.xy / max(params.outputSize, vec2f(1.0));
  if (_vgsl_9e21a066__insideTriangle(
    fragmentUv,
    in.prismUvA,
    in.prismUvB,
    in.prismUvC,
  )) { discard; }

  let colorLight = max(textureSampleLevel(
    colorTexture,
    lightSampler,
    in.lightUv,
    0.0,
  ).rgb, vec3f(0.0));
  let light = max(textureSampleLevel(
    lightTexture,
    lightSampler,
    in.lightUv,
    0.0,
  ).rgb, vec3f(0.0));
  let brightness = max(max(light.r, light.g), light.b);
  if (all(light == vec3f(0.0))) { discard; }

  // No threshold is used: weak blurred samples fade continuously instead of
  // making a hard particle halo around the light volume.
  let lightResponse = 1.0
    - exp(-brightness * _vgsl_9e21a066__LIGHT_RESPONSE);
  let illumination = pow(
    clamp(lightResponse, 0.0, 1.0),
    _vgsl_9e21a066__LIGHT_FALLOFF_POWER,
  );

  let edgeFade = 1.0 - smoothstep(0.62, 1.0, radiusSquared);
  let core = exp(-radiusSquared * mix(6.5, 1.8, in.softness));
  let halo = exp(-radiusSquared * 1.25) * in.softness * 0.2;
  let radial = (core + halo) * edgeFade;
  let colorBrightness = max(max(colorLight.r, colorLight.g), colorLight.b);
  let hueSource = select(light, colorLight, colorBrightness > 0.0000001);
  let hueBrightness = max(max(hueSource.r, hueSource.g), hueSource.b);
  let normalizedLight = hueSource / max(hueBrightness, 0.000001);
  let lightColor = _vgsl_05089c1d__linearToSrgb3(clamp(normalizedLight, vec3f(0.0), vec3f(1.0)));
  let energy = illumination * radial * in.sparkle * _vgsl_9e21a066__DUST_EXPOSURE;
  let displayEnergy = _vgsl_05089c1d__linearToSrgb3(_vgsl_05089c1d__tonemapAces(vec3f(energy))).r;
  let reveal = clamp(params.revealProgress, 0.0, 1.0);
  if (reveal <= 0.0) { discard; }
  return vec4f(lightColor * displayEnergy * in.opacity * reveal, 0.0);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\previews\\y6ryhvw\\vendor\\vgpu-wgsl-std-0.6.0\\package\\src\\color\\index.wgsl


 

 

 

 

 fn _vgsl_05089c1d__linearToSrgb(value: f32) -> f32 {
  if (value <= 0.0031308) {
    return value * 12.92;
  }
  return 1.055 * pow(value, 1.0 / 2.4) - 0.055;
}

 fn _vgsl_05089c1d__linearToSrgb3(value: vec3f) -> vec3f {
  return vec3f(_vgsl_05089c1d__linearToSrgb(value.r), _vgsl_05089c1d__linearToSrgb(value.g), _vgsl_05089c1d__linearToSrgb(value.b));
}

 

 fn _vgsl_05089c1d__tonemapAces(value: vec3f) -> vec3f {
  let a = 2.51;
  let b = 0.03;
  let c = 2.43;
  let d = 0.59;
  let e = 0.14;
  return clamp((value * (a * value + b)) / (value * (c * value + d) + e), vec3f(0.0), vec3f(1.0));
}

 

 
`,reflection:{bindings:[{group:0,binding:0,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_9e21a066__DustParams",mangledName:"_vgsl_9e21a066___vgsl_9e21a066__DustParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_9e21a066__DustParams",mangledName:"_vgsl_9e21a066___vgsl_9e21a066__DustParams",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"fieldHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"outputSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"time",type:{kind:"scalar",name:"f32"}},{name:"cameraDistance",type:{kind:"scalar",name:"f32"}},{name:"lightPlaneZ",type:{kind:"scalar",name:"f32"}},{name:"prismA",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismB",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismC",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismFrontZ",type:{kind:"scalar",name:"f32"}},{name:"revealProgress",type:{kind:"scalar",name:"f32"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_9e21a066__DustParams",mangledName:"_vgsl_9e21a066___vgsl_9e21a066__DustParams"},align:16,size:128,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"fieldHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"fieldHalfExtent",mangledName:"fieldHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"outputSize",offset:72,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"outputSize",mangledName:"outputSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"time",offset:80,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"time",mangledName:"time",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"cameraDistance",offset:84,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"cameraDistance",mangledName:"cameraDistance",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightPlaneZ",offset:88,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightPlaneZ",mangledName:"lightPlaneZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismA",offset:96,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismA",mangledName:"prismA",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismB",offset:104,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismB",mangledName:"prismB",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismC",offset:112,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismC",mangledName:"prismC",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismFrontZ",offset:120,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismFrontZ",mangledName:"prismFrontZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"revealProgress",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"revealProgress",mangledName:"revealProgress",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:128}}},{group:0,binding:1,name:"colorTexture",mangledName:"colorTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"lightTexture",mangledName:"lightTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:3,name:"lightSampler",mangledName:"lightSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}}],entryPoints:[{name:"vs_main",mangledName:"vs_main",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[]},{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:3},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:3},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_9e21a066__DustParams",mangledName:"_vgsl_9e21a066___vgsl_9e21a066__DustParams",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"fieldHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"outputSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"time",type:{kind:"scalar",name:"f32"}},{name:"cameraDistance",type:{kind:"scalar",name:"f32"}},{name:"lightPlaneZ",type:{kind:"scalar",name:"f32"}},{name:"prismA",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismB",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismC",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismFrontZ",type:{kind:"scalar",name:"f32"}},{name:"revealProgress",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_9e21a066__VertexOut",mangledName:"_vgsl_9e21a066___vgsl_9e21a066__VertexOut",members:[{name:"position",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"pointCoord",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"lightUv",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"sparkle",type:{kind:"scalar",name:"f32"}},{name:"softness",type:{kind:"scalar",name:"f32"}},{name:"prismUvA",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismUvB",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"prismUvC",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"opacity",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_9e21a066__DustParams",mangledName:"_vgsl_9e21a066___vgsl_9e21a066__DustParams"},align:16,size:128,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"fieldHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"fieldHalfExtent",mangledName:"fieldHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"outputSize",offset:72,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"outputSize",mangledName:"outputSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"time",offset:80,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"time",mangledName:"time",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"cameraDistance",offset:84,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"cameraDistance",mangledName:"cameraDistance",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightPlaneZ",offset:88,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightPlaneZ",mangledName:"lightPlaneZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"prismA",offset:96,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismA",mangledName:"prismA",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismB",offset:104,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismB",mangledName:"prismB",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismC",offset:112,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"prismC",mangledName:"prismC",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"prismFrontZ",offset:120,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"prismFrontZ",mangledName:"prismFrontZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"revealProgress",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"revealProgress",mangledName:"revealProgress",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:34d75c643ae6a3a6",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"linearToSrgb",resolvedName:"_vgsl_05089c1d__linearToSrgb",parameterNames:["value"]},{name:"linearToSrgb3",resolvedName:"_vgsl_05089c1d__linearToSrgb3",parameterNames:["value"]},{name:"tonemapAces",resolvedName:"_vgsl_05089c1d__tonemapAces",parameterNames:["value"]}]})});var W6,j6,X6=w(()=>{W6=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(W6),e),j6=W6({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\dark\\passes\\light\\light.wgsl
// Additive rasterization of the deterministic CPU ray bundle as a world-space
// sheet halfway through the prism's depth.
//
// Inside the prism, every sampled wavelength is a finite-width strip spanning
// adjacent beam boundaries, so all colors overlap into white at entry and
// separate continuously as they travel. The outgoing fan connects neighbouring
// wavelengths. The fragment stage only applies intensity and beam falloff.

     
     
     
     

@group(0) @binding(0) var<uniform> scene: _vgsl_0beb90f3__Scene;

struct _vgsl_f73e2f50__VertexOut {
  @builtin(position) position: vec4f,
  @location(0) color: vec3f,
  @location(1) profile: f32,
  @location(2) intensity: f32,
  @location(3) travel: f32,
  @location(4) revealProfile: f32,
};

@vertex
fn vs_main(
  @builtin(vertex_index) vertexIndex: u32,
  @location(0) position: vec2f,
  @location(3) rawIntensity: f32,
) -> _vgsl_f73e2f50__VertexOut {
  var out: _vgsl_f73e2f50__VertexOut;
  out.position = scene.viewProjection * vec4f(position, scene.lightPlaneZ, 1.0);
  let metadata = _vgsl_e29a4fab__decodeLightVertex(
    vertexIndex,
    scene.lightWhiteQuads,
    scene.lightBeamSlices,
    scene.lightInternalQuads,
    scene.lightInternalSegments,
  );
  out.color = vec3f(1.0);
  // Empty quads carry a negative intensity sentinel and never fetch the LUT.
  if metadata.white == 0u && rawIntensity >= 0.0 {
    out.color = _vgsl_f306c6c0__spectralSampleAt(
      metadata.spectralIndex,
      scene.lightSpectralSamples,
    ).rgb;
  }
  out.profile = metadata.profile;
  out.intensity = max(rawIntensity, 0.0);
  out.travel = metadata.travel;
  out.revealProfile = metadata.revealProfile;
  return out;
}

@fragment
fn fs_main(in: _vgsl_f73e2f50__VertexOut) -> @location(0) vec4f {
  let radius = abs(in.profile);
  let radialFalloff = exp(-scene.lightEdgeFalloff * radius * radius)
    * (1.0 - smoothstep(0.55, 1.0, radius));
  let widthReveal = _vgsl_541ba042__beamWidthReveal(
    in.revealProfile,
    scene.beamWidthReveal,
  );
  // Geometric dilution falls quickly near the effective source, then leaves a
  // progressively softer tail. Unlike the previous exponential plus cutoff,
  // this never introduces a second abrupt fade near the wall.
  let attenuationDistance = max(scene.rainbowFalloffRate, 0.0)
    * max(in.travel, 0.0);
  let longitudinalFalloff = 1.0 / pow(
    1.0 + attenuationDistance,
    max(scene.rainbowFalloffPower, 0.0001),
  );
  return vec4f(
    in.color * in.intensity * radialFalloff * widthReveal * longitudinalFalloff
      * max(scene.lightOpacity, 0.0),
    0.0,
  );
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\scene\\scene.wgsl
// Uniforms shared by the wall and deterministic light-ribbon passes.

 struct _vgsl_0beb90f3__Scene {
  viewProjection: mat4x4f,
  wallHalfExtent: vec2f,
  /** XY direction in which the white beam travels toward the prism. */
  inputBeamDirection: vec2f,
  /** User-selected sRGB wall color; the wall pass linearizes it before lighting. */
  wallColor: vec3f,
  /** 1 shows only the generated light over black. */
  causticOnly: u32,
  /** World-space depth of the emissive sheet between the glass interfaces. */
  lightPlaneZ: f32,
  /** Fixed layout metadata used to decimate the debug wireframe. */
  lightWhiteQuads: u32,
  lightBeamSlices: u32,
  lightSpectralSamples: u32,
  lightInternalQuads: u32,
  lightInternalSegments: u32,
  /** User-controlled lateral and outgoing-distance falloff strengths. */
  lightOpacity: f32,
  lightEdgeFalloff: f32,
  rainbowFalloffRate: f32,
  rainbowFalloffPower: f32,
  /** Initial reveal aperture shared by white, internal, and spectral beams. */
  beamWidthReveal: f32,
}

/** Maps top-origin texture coordinates to the wall plane in world space. */
 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\spectral\\beam-reveal.wgsl
/**
 * Opens a finite-width ray bundle from its center line. The uniform branches
 * keep the settled frame exact and avoid leaving a residual line at zero.
 */
 fn _vgsl_541ba042__beamWidthReveal(profile: f32, progress: f32) -> f32 {
  let reveal = clamp(progress, 0.0, 1.0);
  if reveal <= 0.0 {
    return 0.0;
  }
  if reveal >= 1.0 {
    return 1.0;
  }
  // Outgoing spectral cells carry one flat profile per beam slice, so the
  // minimum feather lets adjacent rainbow slices join without visible steps.
  let antialias = max(fwidth(profile) * 1.5, 0.04);
  return 1.0 - smoothstep(
    max(reveal - antialias, 0.0),
    min(reveal + antialias, 1.0),
    abs(profile),
  );
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\spectral\\light-vertex.wgsl
// Static light-ribbon attributes decoded from the retained global vertex
// index. The CPU uploads only position.xy and intensity; vertex counts and
// first-vertex ranges remain identical to the original interleaved mesh.

const _vgsl_e29a4fab__QUAD_UPPER = array<u32, 6>(0u, 1u, 1u, 0u, 1u, 0u);
const _vgsl_e29a4fab__QUAD_END_TRAVEL = array<f32, 6>(0.0, 0.0, 1.0, 0.0, 1.0, 1.0);

 struct _vgsl_e29a4fab__LightVertexMetadata {
  profile: f32,
  travel: f32,
  spectralIndex: u32,
  white: u32,
  revealProfile: f32,
}

fn _vgsl_e29a4fab__beamBoundaryProfile(boundary: u32, beamSlices: u32) -> f32 {
  return -1.0 + 2.0 * f32(boundary) / f32(max(beamSlices, 1u));
}

 fn _vgsl_e29a4fab__decodeLightVertex(
  vertexIndex: u32,
  whiteQuads: u32,
  beamSlices: u32,
  internalQuads: u32,
  internalSegments: u32,
) -> _vgsl_e29a4fab__LightVertexMetadata {
  let quad = vertexIndex / 6u;
  let corner = vertexIndex % 6u;
  let upper = _vgsl_e29a4fab__QUAD_UPPER[corner];

  if quad < whiteQuads {
    let profile = _vgsl_e29a4fab__beamBoundaryProfile(quad + upper, beamSlices);
    return _vgsl_e29a4fab__LightVertexMetadata(
      profile,
      0.0,
      0u,
      1u,
      profile,
    );
  }

  let spectralQuad = quad - whiteQuads;
  if spectralQuad < internalQuads {
    let quadsPerWavelength = beamSlices * internalSegments;
    let spectralIndex = spectralQuad / quadsPerWavelength;
    let slice = (spectralQuad % quadsPerWavelength) / internalSegments;
    let profile = _vgsl_e29a4fab__beamBoundaryProfile(slice + upper, beamSlices);
    return _vgsl_e29a4fab__LightVertexMetadata(
      profile,
      0.0,
      spectralIndex,
      0u,
      profile,
    );
  }

  let outgoingQuad = spectralQuad - internalQuads;
  let outgoingSlice = outgoingQuad % beamSlices;
  return _vgsl_e29a4fab__LightVertexMetadata(
    0.0,
    _vgsl_e29a4fab__QUAD_END_TRAVEL[corner],
    outgoingQuad / beamSlices + upper,
    0u,
    0.5 * (
      _vgsl_e29a4fab__beamBoundaryProfile(outgoingSlice, beamSlices)
        + _vgsl_e29a4fab__beamBoundaryProfile(outgoingSlice + 1u, beamSlices)
    ),
  );
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\spectral\\spectral.wgsl
// Generated Float32 checkpoint of \`wavelengthToBeamRgb\` for the fixed
// 128-sample light mesh. Alpha retains the exact uploaded wavelength so the
// projected caustic preserves its former interpolation and profile lookup.
const _vgsl_f306c6c0__SPECTRAL_LUT = array<vec4f, 128>(
  vec4f(0.0009276652708649635, 0.0, 0.01045608427375555, 400.0),
  vec4f(0.001637425273656845, 0.0, 0.012818877585232258, 402.3622131347656),
  vec4f(0.002453181426972151, 0.0, 0.015664873644709587, 404.7243957519531),
  vec4f(0.0033296814654022455, 0.0, 0.01908119209110737, 407.08660888671875),
  vec4f(0.004219147376716137, 0.0, 0.023167869076132774, 409.4488220214844),
  vec4f(0.005016450770199299, 0.0, 0.02767137996852398, 411.81103515625),
  vec4f(0.005726693198084831, 0.0, 0.03282611444592476, 414.1732177734375),
  vec4f(0.0063720447942614555, 0.0, 0.038834281265735626, 416.5354309082031),
  vec4f(0.00697797816246748, 0.0, 0.045814741402864456, 418.89764404296875),
  vec4f(0.007500954903662205, 0.0, 0.05327555537223816, 421.2598571777344),
  vec4f(0.007993110455572605, 0.0, 0.06114164739847183, 423.6220397949219),
  vec4f(0.008597604930400848, 0.0, 0.06995505839586258, 425.9842529296875),
  vec4f(0.00939855445176363, 0.0, 0.07979211956262589, 428.3464660644531),
  vec4f(0.010702796280384064, 0.0, 0.09255003929138184, 430.7086486816406),
  vec4f(0.013043251819908619, 0.0, 0.11191345751285553, 433.07086181640625),
  vec4f(0.016207652166485786, 0.0, 0.13458603620529175, 435.4330749511719),
  vec4f(0.02036980912089348, 0.0, 0.16097605228424072, 437.7952880859375),
  vec4f(0.02453680895268917, 0.0, 0.19133983552455902, 440.157470703125),
  vec4f(0.02762519381940365, 0.0, 0.223611980676651, 442.5196838378906),
  vec4f(0.030124200507998466, 0.0, 0.2601846754550934, 444.88189697265625),
  vec4f(0.03208434209227562, 0.0, 0.30138635635375977, 447.24407958984375),
  vec4f(0.03319524973630905, 0.0, 0.34751778841018677, 449.6062927246094),
  vec4f(0.032500505447387695, 0.0, 0.39206168055534363, 451.968505859375),
  vec4f(0.030062656849622726, 0.0, 0.43913084268569946, 454.3307189941406),
  vec4f(0.02549462579190731, 0.0, 0.4899933636188507, 456.6929016113281),
  vec4f(0.01816663332283497, 0.0, 0.5446479916572571, 459.05511474609375),
  vec4f(0.007985850796103477, 0.0, 0.6007148623466492, 461.4173278808594),
  vec4f(0.0, 0.004250565078109503, 0.6583616137504578, 463.779541015625),
  vec4f(0.0, 0.01778329908847809, 0.7188571095466614, 466.1417236328125),
  vec4f(0.0, 0.03469391539692879, 0.7820181250572205, 468.5039367675781),
  vec4f(0.0, 0.056442294269800186, 0.8496572971343994, 470.86614990234375),
  vec4f(0.0, 0.08500456809997559, 0.9234520792961121, 473.22833251953125),
  vec4f(0.0, 0.12223964929580688, 0.9998624920845032, 475.5905456542969),
  vec4f(0.0, 0.17022110521793365, 1.0786155462265015, 477.9527587890625),
  vec4f(0.0, 0.23043279349803925, 1.1576675176620483, 480.3149719238281),
  vec4f(0.0, 0.3013739287853241, 1.2265548706054688, 482.6771545410156),
  vec4f(0.0, 0.3849429190158844, 1.2962673902511597, 485.03936767578125),
  vec4f(0.0, 0.48050656914711, 1.3667092323303223, 487.4015808105469),
  vec4f(0.0, 0.5868926048278809, 1.4377244710922241, 489.7637939453125),
  vec4f(0.0, 0.6764097213745117, 1.4525021314620972, 492.1259765625),
  vec4f(0.0, 0.7141680717468262, 1.364959478378296, 494.4881896972656),
  vec4f(0.0, 0.7513074278831482, 1.2944350242614746, 496.85040283203125),
  vec4f(0.0, 0.7872423529624939, 1.235427737236023, 499.21258544921875),
  vec4f(0.0, 0.820360541343689, 1.182457685470581, 501.5747985839844),
  vec4f(0.0, 0.8506588339805603, 1.1340235471725464, 503.93701171875),
  vec4f(0.0, 0.8781104683876038, 1.0891823768615723, 506.2992248535156),
  vec4f(0.0, 0.9023182392120361, 1.0468008518218994, 508.6614074707031),
  vec4f(0.0, 0.9227785468101501, 1.0058692693710327, 511.02362060546875),
  vec4f(0.0, 0.9395197033882141, 0.9660518169403076, 513.3858032226562),
  vec4f(0.0, 0.9531605243682861, 0.9274855852127075, 515.748046875),
  vec4f(0.0, 0.9640098214149475, 0.889782726764679, 518.1102294921875),
  vec4f(0.0, 0.972785234451294, 0.8527419567108154, 520.472412109375),
  vec4f(0.0, 0.9806240200996399, 0.8162780404090881, 522.8346557617188),
  vec4f(0.0, 0.9864705204963684, 0.7782756686210632, 525.1968383789062),
  vec4f(0.0, 0.9907678961753845, 0.7377868294715881, 527.55908203125),
  vec4f(0.0, 0.9938809871673584, 0.6935604810714722, 529.9212646484375),
  vec4f(0.0, 0.9953005313873291, 0.6437165141105652, 532.283447265625),
  vec4f(0.0, 0.9963739514350891, 0.5885664820671082, 534.6456909179688),
  vec4f(0.0, 0.9972034096717834, 0.5267602801322937, 537.0078735351562),
  vec4f(0.0, 0.9978204369544983, 0.45638740062713623, 539.3700561523438),
  vec4f(0.0, 0.9985225200653076, 0.3750465512275696, 541.7322998046875),
  vec4f(0.0, 0.9991394281387329, 0.27924177050590515, 544.094482421875),
  vec4f(0.0, 0.9995918869972229, 0.16423428058624268, 546.4566650390625),
  vec4f(0.0, 0.9998977184295654, 0.023272335529327393, 548.8189086914062),
  vec4f(0.07590825855731964, 0.9998574256896973, 0.0, 551.1810913085938),
  vec4f(0.172451451420784, 0.999469518661499, 0.0, 553.5433349609375),
  vec4f(0.2783505618572235, 0.9989391565322876, 0.0, 555.905517578125),
  vec4f(0.3948717415332794, 0.9982571601867676, 0.0, 558.2677001953125),
  vec4f(0.5234453082084656, 0.9974250197410583, 0.0, 560.6299438476562),
  vec4f(0.6656978130340576, 0.996455729007721, 0.0, 562.9921264648438),
  vec4f(0.8234602808952332, 0.9952938556671143, 0.0, 565.3543090820312),
  vec4f(0.9988605976104736, 0.9939171075820923, 0.0, 567.716552734375),
  vec4f(1.177673578262329, 0.9781429767608643, 0.0, 570.0787353515625),
  vec4f(1.1760860681533813, 0.8224363327026367, 0.0, 572.44091796875),
  vec4f(1.1741501092910767, 0.6952834129333496, 0.0, 574.8031616210938),
  vec4f(1.171817421913147, 0.5896721482276917, 0.0, 577.1653442382812),
  vec4f(1.169029712677002, 0.50070720911026, 0.0, 579.527587890625),
  vec4f(1.1640989780426025, 0.4242915213108063, 0.0, 581.8897705078125),
  vec4f(1.157752513885498, 0.35835379362106323, 0.0, 584.251953125),
  vec4f(1.1501755714416504, 0.3011019229888916, 0.0, 586.6141967773438),
  vec4f(1.1411696672439575, 0.2510553002357483, 0.0, 588.9763793945312),
  vec4f(1.1330195665359497, 0.20752595365047455, 0.0, 591.3385620117188),
  vec4f(1.125596284866333, 0.16939160227775574, 0.0, 593.7008056640625),
  vec4f(1.1170347929000854, 0.13555681705474854, 0.0, 596.06298828125),
  vec4f(1.1071977615356445, 0.10544843226671219, 0.0, 598.4251708984375),
  vec4f(1.0955544710159302, 0.07866207510232925, 0.0, 600.7874145507812),
  vec4f(1.081459641456604, 0.05545935034751892, 0.0, 603.1495971679688),
  vec4f(1.0654693841934204, 0.03556278720498085, 0.0, 605.5118408203125),
  vec4f(1.047431468963623, 0.018554607406258583, 0.0, 607.8740234375),
  vec4f(1.0270756483078003, 0.004095226991921663, 0.0, 610.2362060546875),
  vec4f(1.003137469291687, 0.0, 0.018001360818743706, 612.5984497070312),
  vec4f(0.9766530394554138, 0.0, 0.0400092750787735, 614.9606323242188),
  vec4f(0.9475923776626587, 0.0, 0.05749110132455826, 617.3228149414062),
  vec4f(0.9159792065620422, 0.0, 0.07103116810321808, 619.68505859375),
  vec4f(0.8794039487838745, 0.0, 0.08088549971580505, 622.0472412109375),
  vec4f(0.8399484753608704, 0.0, 0.08758203685283661, 624.409423828125),
  vec4f(0.7982639074325562, 0.0, 0.09153829514980316, 626.7716674804688),
  vec4f(0.7547056078910828, 0.0, 0.09311319887638092, 629.1338500976562),
  vec4f(0.7135004997253418, 0.0, 0.09314297139644623, 631.4960327148438),
  vec4f(0.6734148263931274, 0.0, 0.09178439527750015, 633.8582763671875),
  vec4f(0.6325734257698059, 0.0, 0.08902440220117569, 636.220458984375),
  vec4f(0.5913266539573669, 0.0, 0.08510835468769073, 638.5827026367188),
  vec4f(0.5482004880905151, 0.0, 0.08000007271766663, 640.9448852539062),
  vec4f(0.5029013156890869, 0.0, 0.07381634414196014, 643.3070678710938),
  vec4f(0.45871591567993164, 0.0, 0.06719779968261719, 645.6693115234375),
  vec4f(0.41603878140449524, 0.0, 0.06035161763429642, 648.031494140625),
  vec4f(0.3757951259613037, 0.0, 0.05354269593954086, 650.3936767578125),
  vec4f(0.3403148949146271, 0.0, 0.04720335081219673, 652.7559204101562),
  vec4f(0.30665019154548645, 0.0, 0.04099609702825546, 655.1181030273438),
  vec4f(0.27495285868644714, 0.0, 0.03501851484179497, 657.4802856445312),
  vec4f(0.2453300952911377, 0.0, 0.029347775503993034, 659.842529296875),
  vec4f(0.21886122226715088, 0.0, 0.024153901264071465, 662.2047119140625),
  vec4f(0.19440701603889465, 0.0, 0.01932777278125286, 664.5669555664062),
  vec4f(0.17189663648605347, 0.0, 0.014888244681060314, 666.9291381835938),
  vec4f(0.1513083279132843, 0.0, 0.01084998156875372, 669.2913208007812),
  vec4f(0.1310787945985794, 0.0, 0.007133417297154665, 671.653564453125),
  vec4f(0.11246760934591293, 0.0, 0.0038684343453496695, 674.0157470703125),
  vec4f(0.09605303406715393, 0.0, 0.001074651489034295, 676.3779296875),
  vec4f(0.08166374266147614, 0.0005675656720995903, 0.0, 678.7401733398438),
  vec4f(0.06869003921747208, 0.001405493007041514, 0.0, 681.1023559570312),
  vec4f(0.05708758533000946, 0.0020403882954269648, 0.0, 683.4645385742188),
  vec4f(0.04721240699291229, 0.002504299860447645, 0.0, 685.8267822265625),
  vec4f(0.03885701671242714, 0.0028238212689757347, 0.0, 688.18896484375),
  vec4f(0.032088425010442734, 0.0030484620947390795, 0.0, 690.5512084960938),
  vec4f(0.027107372879981995, 0.0032661701552569866, 0.0, 692.9133911132812),
  vec4f(0.02281401865184307, 0.0034154034219682217, 0.0, 695.2755737304688),
  vec4f(0.019129568710923195, 0.003507711226120591, 0.0, 697.6378173828125),
  vec4f(0.015981433913111687, 0.0035538729280233383, 0.0, 700.0),
);

 

/** Samples the fixed LUT at an arbitrary evenly-spaced mesh density. */
 fn _vgsl_f306c6c0__spectralSampleAt(index: u32, sampleCount: u32) -> vec4f {
  let coordinate = f32(min(index, sampleCount - 1u))
    * 127.0 / f32(max(sampleCount - 1u, 1u));
  let lower = min(u32(floor(coordinate)), 126u);
  return mix(
    _vgsl_f306c6c0__SPECTRAL_LUT[lower],
    _vgsl_f306c6c0__SPECTRAL_LUT[lower + 1u],
    fract(coordinate),
  );
}
`,reflection:{bindings:[{group:0,binding:0,name:"scene",mangledName:"scene",type:{kind:"identifier",name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_f73e2f50___vgsl_0beb90f3__Scene"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_f73e2f50___vgsl_0beb90f3__Scene",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"inputBeamDirection",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"causticOnly",type:{kind:"scalar",name:"u32"}},{name:"lightPlaneZ",type:{kind:"scalar",name:"f32"}},{name:"lightWhiteQuads",type:{kind:"scalar",name:"u32"}},{name:"lightBeamSlices",type:{kind:"scalar",name:"u32"}},{name:"lightSpectralSamples",type:{kind:"scalar",name:"u32"}},{name:"lightInternalQuads",type:{kind:"scalar",name:"u32"}},{name:"lightInternalSegments",type:{kind:"scalar",name:"u32"}},{name:"lightOpacity",type:{kind:"scalar",name:"f32"}},{name:"lightEdgeFalloff",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffRate",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffPower",type:{kind:"scalar",name:"f32"}},{name:"beamWidthReveal",type:{kind:"scalar",name:"f32"}}]},layout:{name:"scene",mangledName:"scene",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_f73e2f50___vgsl_0beb90f3__Scene"},align:16,size:144,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"inputBeamDirection",offset:72,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"inputBeamDirection",mangledName:"inputBeamDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"causticOnly",offset:92,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"causticOnly",mangledName:"causticOnly",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightPlaneZ",offset:96,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightPlaneZ",mangledName:"lightPlaneZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightWhiteQuads",offset:100,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightWhiteQuads",mangledName:"lightWhiteQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightBeamSlices",offset:104,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightBeamSlices",mangledName:"lightBeamSlices",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightSpectralSamples",offset:108,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightSpectralSamples",mangledName:"lightSpectralSamples",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalQuads",offset:112,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalQuads",mangledName:"lightInternalQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalSegments",offset:116,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalSegments",mangledName:"lightInternalSegments",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightOpacity",offset:120,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightOpacity",mangledName:"lightOpacity",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightEdgeFalloff",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightEdgeFalloff",mangledName:"lightEdgeFalloff",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffRate",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffRate",mangledName:"rainbowFalloffRate",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffPower",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffPower",mangledName:"rainbowFalloffPower",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"beamWidthReveal",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"beamWidthReveal",mangledName:"beamWidthReveal",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:144}}}],entryPoints:[{name:"vs_main",mangledName:"vs_main",stage:"vertex",bindings:[{group:0,binding:0}],samplingPairs:[],inputs:[{name:"position",location:0,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"rawIntensity",location:3,type:{kind:"scalar",name:"f32"}}]},{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_f73e2f50__VertexOut",mangledName:"_vgsl_f73e2f50___vgsl_f73e2f50__VertexOut",members:[{name:"position",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}}},{name:"color",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"profile",type:{kind:"scalar",name:"f32"}},{name:"intensity",type:{kind:"scalar",name:"f32"}},{name:"travel",type:{kind:"scalar",name:"f32"}},{name:"revealProfile",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_f73e2f50___vgsl_0beb90f3__Scene",members:[{name:"viewProjection",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}}},{name:"wallHalfExtent",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"inputBeamDirection",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"wallColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"causticOnly",type:{kind:"scalar",name:"u32"}},{name:"lightPlaneZ",type:{kind:"scalar",name:"f32"}},{name:"lightWhiteQuads",type:{kind:"scalar",name:"u32"}},{name:"lightBeamSlices",type:{kind:"scalar",name:"u32"}},{name:"lightSpectralSamples",type:{kind:"scalar",name:"u32"}},{name:"lightInternalQuads",type:{kind:"scalar",name:"u32"}},{name:"lightInternalSegments",type:{kind:"scalar",name:"u32"}},{name:"lightOpacity",type:{kind:"scalar",name:"f32"}},{name:"lightEdgeFalloff",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffRate",type:{kind:"scalar",name:"f32"}},{name:"rainbowFalloffPower",type:{kind:"scalar",name:"f32"}},{name:"beamWidthReveal",type:{kind:"scalar",name:"f32"}}]},{name:"_vgsl_e29a4fab__LightVertexMetadata",mangledName:"_vgsl_f73e2f50___vgsl_e29a4fab__LightVertexMetadata",members:[{name:"profile",type:{kind:"scalar",name:"f32"}},{name:"travel",type:{kind:"scalar",name:"f32"}},{name:"spectralIndex",type:{kind:"scalar",name:"u32"}},{name:"white",type:{kind:"scalar",name:"u32"}},{name:"revealProfile",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"scene",mangledName:"scene",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_0beb90f3__Scene",mangledName:"_vgsl_f73e2f50___vgsl_0beb90f3__Scene"},align:16,size:144,members:[{name:"viewProjection",offset:0,align:16,size:64,type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},layout:{name:"viewProjection",mangledName:"viewProjection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"matrix",columns:4,rows:4,element:{kind:"scalar",name:"f32"}},align:16,size:64,stride:16,element:{name:"viewProjection[]",mangledName:"viewProjection[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:4,element:{kind:"scalar",name:"f32"}},align:16,size:16}}},{name:"wallHalfExtent",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"wallHalfExtent",mangledName:"wallHalfExtent",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"inputBeamDirection",offset:72,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"inputBeamDirection",mangledName:"inputBeamDirection",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"wallColor",offset:80,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"wallColor",mangledName:"wallColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"causticOnly",offset:92,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"causticOnly",mangledName:"causticOnly",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightPlaneZ",offset:96,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightPlaneZ",mangledName:"lightPlaneZ",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightWhiteQuads",offset:100,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightWhiteQuads",mangledName:"lightWhiteQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightBeamSlices",offset:104,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightBeamSlices",mangledName:"lightBeamSlices",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightSpectralSamples",offset:108,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightSpectralSamples",mangledName:"lightSpectralSamples",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalQuads",offset:112,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalQuads",mangledName:"lightInternalQuads",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightInternalSegments",offset:116,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"lightInternalSegments",mangledName:"lightInternalSegments",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"lightOpacity",offset:120,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightOpacity",mangledName:"lightOpacity",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"lightEdgeFalloff",offset:124,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"lightEdgeFalloff",mangledName:"lightEdgeFalloff",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffRate",offset:128,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffRate",mangledName:"rainbowFalloffRate",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"rainbowFalloffPower",offset:132,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"rainbowFalloffPower",mangledName:"rainbowFalloffPower",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"beamWidthReveal",offset:136,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"beamWidthReveal",mangledName:"beamWidthReveal",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:08bb0f9d82ea0eba",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"beamWidthReveal",resolvedName:"_vgsl_541ba042__beamWidthReveal",parameterNames:["profile","progress"]},{name:"decodeLightVertex",resolvedName:"_vgsl_e29a4fab__decodeLightVertex",parameterNames:["vertexIndex","whiteQuads","beamSlices","internalQuads","internalSegments"]},{name:"spectralSampleAt",resolvedName:"_vgsl_f306c6c0__spectralSampleAt",parameterNames:["index","sampleCount"]}]})});var Q6,K6,Z6=w(()=>{Q6=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Q6),e),K6=Q6({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\dark\\passes\\particles\\particle-light-downsample.wgsl
// Builds the low-frequency particle-light field directly from the HDR scene.
// An 8x8 area filter preserves thin rays when reducing straight to 1/16 while
// deliberately avoiding the visible bloom threshold.

struct _vgsl_8b646aaf__DownsampleParams {
  sourceTexelSize: vec2f,
  sourceToTargetScale: vec2f,
}

@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: _vgsl_8b646aaf__DownsampleParams;

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  var color = vec3f(0.0);
  for (var y = 0u; y < 8u; y = y + 1u) {
    for (var x = 0u; x < 8u; x = x + 1u) {
      let grid = vec2f(f32(x), f32(y)) - vec2f(3.5);
      let offset = grid * 0.125
        * params.sourceToTargetScale * params.sourceTexelSize;
      color += textureSampleLevel(
        sourceTexture,
        sourceSampler,
        uv + offset,
        0.0,
      ).rgb;
    }
  }
  return vec4f(max(color / 64.0, vec3f(0.0)), 1.0);
}
`,reflection:{bindings:[{group:0,binding:0,name:"sourceTexture",mangledName:"sourceTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"sourceSampler",mangledName:"sourceSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}},{group:0,binding:2,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_8b646aaf__DownsampleParams",mangledName:"_vgsl_8b646aaf___vgsl_8b646aaf__DownsampleParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_8b646aaf__DownsampleParams",mangledName:"_vgsl_8b646aaf___vgsl_8b646aaf__DownsampleParams",members:[{name:"sourceTexelSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"sourceToTargetScale",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_8b646aaf__DownsampleParams",mangledName:"_vgsl_8b646aaf___vgsl_8b646aaf__DownsampleParams"},align:8,size:16,members:[{name:"sourceTexelSize",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"sourceTexelSize",mangledName:"sourceTexelSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"sourceToTargetScale",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"sourceToTargetScale",mangledName:"sourceToTargetScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:16}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2}],samplingPairs:[{texture:{group:0,binding:0},sampler:{group:0,binding:1},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_8b646aaf__DownsampleParams",mangledName:"_vgsl_8b646aaf___vgsl_8b646aaf__DownsampleParams",members:[{name:"sourceTexelSize",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"sourceToTargetScale",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_8b646aaf__DownsampleParams",mangledName:"_vgsl_8b646aaf___vgsl_8b646aaf__DownsampleParams"},align:8,size:16,members:[{name:"sourceTexelSize",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"sourceTexelSize",mangledName:"sourceTexelSize",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"sourceToTargetScale",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"sourceToTargetScale",mangledName:"sourceToTargetScale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:92608a972f6e43a7",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});var Y6,J6,eC=w(()=>{Y6=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Y6),e),J6=Y6({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\dark\\passes\\presentation\\present.wgsl
// Final linear-HDR presentation. The bloom pyramid has already been combined
// into one energy-normalized half-resolution texture, so this pass adds it to
// the untouched HDR scene and performs the one ACES tone mapping plus sRGB
// conversion. Multisampled geometry was already resolved by its scene target.

      

@group(0) @binding(0) var sceneTexture: texture_2d<f32>;
@group(0) @binding(1) var bloomTexture: texture_2d<f32>;
@group(0) @binding(2) var bloomSampler: sampler;

struct _vgsl_a494b131__PresentParams {
  bloomStrength: f32,
}

@group(0) @binding(3) var<uniform> params: _vgsl_a494b131__PresentParams;

@fragment
fn fs_main(
  @location(0) uv: vec2f,
  @builtin(position) position: vec4f,
) -> @location(0) vec4f {
  let scene = textureLoad(sceneTexture, vec2i(position.xy), 0).rgb;
  let bloom = textureSampleLevel(bloomTexture, bloomSampler, uv, 0.0).rgb;
  let linear = max(scene + bloom * max(params.bloomStrength, 0.0), vec3f(0.0));
  return vec4f(_vgsl_05089c1d__linearToSrgb3(_vgsl_05089c1d__tonemapAces(linear)), 1.0);
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\previews\\y6ryhvw\\vendor\\vgpu-wgsl-std-0.6.0\\package\\src\\color\\index.wgsl


 

 

 

 

 fn _vgsl_05089c1d__linearToSrgb(value: f32) -> f32 {
  if (value <= 0.0031308) {
    return value * 12.92;
  }
  return 1.055 * pow(value, 1.0 / 2.4) - 0.055;
}

 fn _vgsl_05089c1d__linearToSrgb3(value: vec3f) -> vec3f {
  return vec3f(_vgsl_05089c1d__linearToSrgb(value.r), _vgsl_05089c1d__linearToSrgb(value.g), _vgsl_05089c1d__linearToSrgb(value.b));
}

 

 fn _vgsl_05089c1d__tonemapAces(value: vec3f) -> vec3f {
  let a = 2.51;
  let b = 0.03;
  let c = 2.43;
  let d = 0.59;
  let e = 0.14;
  return clamp((value * (a * value + b)) / (value * (c * value + d) + e), vec3f(0.0), vec3f(1.0));
}

 

 
`,reflection:{bindings:[{group:0,binding:0,name:"sceneTexture",mangledName:"sceneTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"bloomTexture",mangledName:"bloomTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"bloomSampler",mangledName:"bloomSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}},{group:0,binding:3,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_a494b131__PresentParams",mangledName:"_vgsl_a494b131___vgsl_a494b131__PresentParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_a494b131__PresentParams",mangledName:"_vgsl_a494b131___vgsl_a494b131__PresentParams",members:[{name:"bloomStrength",type:{kind:"scalar",name:"f32"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_a494b131__PresentParams",mangledName:"_vgsl_a494b131___vgsl_a494b131__PresentParams"},align:4,size:4,members:[{name:"bloomStrength",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"bloomStrength",mangledName:"bloomStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:4}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:2},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_a494b131__PresentParams",mangledName:"_vgsl_a494b131___vgsl_a494b131__PresentParams",members:[{name:"bloomStrength",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_a494b131__PresentParams",mangledName:"_vgsl_a494b131___vgsl_a494b131__PresentParams"},align:4,size:4,members:[{name:"bloomStrength",offset:0,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"bloomStrength",mangledName:"bloomStrength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:7771c8bba148c21d",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"linearToSrgb",resolvedName:"_vgsl_05089c1d__linearToSrgb",parameterNames:["value"]},{name:"linearToSrgb3",resolvedName:"_vgsl_05089c1d__linearToSrgb3",parameterNames:["value"]},{name:"tonemapAces",resolvedName:"_vgsl_05089c1d__tonemapAces",parameterNames:["value"]}]})});var aC,tC,nC=w(()=>{aC=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(aC),e),tC=aC({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\dark\\passes\\presentation\\copy-presentation.wgsl
// Exact copy of the retained, display-encoded dark base. \`textureLoad\` keeps
// pixel centres and encoded values unchanged; dust is added after this draw.

@group(0) @binding(0) var sourceTexture: texture_2d<f32>;

struct _vgsl_4d52026b__PresentParams {
  backgroundColor: vec3f,
  revealProgress: f32,
}

@group(0) @binding(1) var<uniform> params: _vgsl_4d52026b__PresentParams;

@fragment
fn fs_main(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let presented = textureLoad(sourceTexture, vec2i(position.xy), 0);
  let reveal = clamp(params.revealProgress, 0.0, 1.0);
  if (reveal >= 1.0) { return presented; }
  return vec4f(mix(params.backgroundColor, presented.rgb, reveal), 1.0);
}
`,reflection:{bindings:[{group:0,binding:0,name:"sourceTexture",mangledName:"sourceTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_4d52026b__PresentParams",mangledName:"_vgsl_4d52026b___vgsl_4d52026b__PresentParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_4d52026b__PresentParams",mangledName:"_vgsl_4d52026b___vgsl_4d52026b__PresentParams",members:[{name:"backgroundColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"revealProgress",type:{kind:"scalar",name:"f32"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_4d52026b__PresentParams",mangledName:"_vgsl_4d52026b___vgsl_4d52026b__PresentParams"},align:16,size:16,members:[{name:"backgroundColor",offset:0,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"backgroundColor",mangledName:"backgroundColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"revealProgress",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"revealProgress",mangledName:"revealProgress",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:16}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_4d52026b__PresentParams",mangledName:"_vgsl_4d52026b___vgsl_4d52026b__PresentParams",members:[{name:"backgroundColor",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}}},{name:"revealProgress",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_4d52026b__PresentParams",mangledName:"_vgsl_4d52026b___vgsl_4d52026b__PresentParams"},align:16,size:16,members:[{name:"backgroundColor",offset:0,align:16,size:12,type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},layout:{name:"backgroundColor",mangledName:"backgroundColor",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:3,element:{kind:"scalar",name:"f32"}},align:16,size:12}},{name:"revealProgress",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"revealProgress",mangledName:"revealProgress",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:2d9d3a25934df402",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]})});function rC(e,a="high"){let{gpu:t,label:n}=e,r=Mf(a),i=Oe(t,{shader:j6,geometry:e.lightGeometry,blend:"additive",cull:"none",depth:!1,label:`${n}.light`}),o=Ue(t,Rf,{label:`${n}.pass-b-copy-a`}),l=Ue(t,U6,{label:`${n}.bloom-extract`}),s=Array.from({length:r},(_,m)=>{let g=Yf[m];return{horizontal:Ue(t,g.horizontal==="bilinear-pairs"?oy:ly,{label:`${n}.bloom-${m}-horizontal`}),vertical:Ue(t,g.vertical==="bilinear-pairs"?oy:ly,{label:`${n}.bloom-${m}-vertical`})}}),u=Ue(t,a==="low"?R6:B6,{label:`${n}.bloom-composite`}),d=a==="high"?Ue(t,K6,{label:`${n}.particle-light-downsample`}):void 0,c=Ue(t,J6,{label:`${n}.present`}),f=Ue(t,tC,{label:`${n}.copy-presentation`}),p=Oe(t,{shader:zf,geometry:e.prism,cull:"front",depth:!1,blend:"premultiplied",label:`${n}.glass-back`}),h=Oe(t,{shader:Nf,geometry:e.prism,cull:"back",depth:!1,label:`${n}.glass-front`}),y=Oe(t,{shader:H6,vertices:6,instances:uy,cull:"none",depth:!1,blend:"additive",label:`${n}.dust`});return{quality:a,lightMeshLayout:Ro(a),bloomVisibleLevels:ck(a),dedicatedParticleLight:a==="high",light:i,copyBackground:o,bloomExtract:l,bloomBlur:s,bloomComposite:u,particleLightDownsample:d,present:c,copyPresentation:f,glassBack:p,glassFront:h,dust:y}}function iC(e,a){let{gpu:t,label:n}=a;a.controls.wireframe&&!e.wireframe&&(e.wireframe=Oe(t,{shader:Uf,geometry:Af(a),cull:"none",depth:!1,blend:"premultiplied",label:`${n}.wireframe`})),a.controls.lightWireframe&&!e.lightWireframe&&(e.lightWireframe=Oe(t,{shader:Bf,geometry:a.lightGeometry,cull:"none",depth:!1,blend:"premultiplied",label:`${n}.light-wireframe`}))}var uy,Jf=w(()=>{ma();E6();A6();z6();F6();G6();sy();qv();$6();Vv();Hv();X6();$v();Z6();eC();zo();Xv();mi();nC();uy=2200});function dy(e,a,t){let r={direction:a==="horizontal"?[1,0]:[0,1],texelSize:[1/t[0],1/t[1]]};if(Yf[e]?.[a]==="bilinear-pairs"){let o=cA[e];return{...r,kernel:[o.centerWeight,o.pairCount,0,0],weights0:o.weights.slice(0,4),weights1:o.weights.slice(4,8),weights2:o.weights.slice(8,12),offsets0:o.offsets.slice(0,4),offsets1:o.offsets.slice(4,8),offsets2:o.offsets.slice(8,12)}}let i=oC[e];return{...r,tapCount:Co[e],coefficients0:i.slice(0,4),coefficients1:i.slice(4,8),coefficients2:i.slice(8,12),coefficients3:i.slice(12,16),coefficients4:i.slice(16,20),coefficients5:i.slice(20,24)}}var oC,cA,lC=w(()=>{sy();pr();oC=Co.map(e=>xS(e)),cA=oC.map((e,a)=>q6(e,Co[a]))});function cy(e,a,t,n=!0,r=1,i=1,o=!0){let l=e.backgroundTarget,s=e.sceneTarget,u=e.bloomTargets,d=e.presentationTarget,c=a.studioEnvironment;if(!l||!s||!u||!d)throw new Error("prepare() must create dark pipeline targets before bind().");if(!c)throw new Error("prepare() must create prism environments before bind().");let f=a.debugEnvironment??c;iC(e,a);let p=Wf("dark",r);if(!n){o&&e.copyPresentation.set({params:p}),e.dust.set({params:o?{time:t,revealProgress:p.revealProgress}:{time:t}});return}let h=hi(a,i,e.lightMeshLayout);e.light.set({scene:h}),e.lightWireframe?.set({scene:h}),e.copyBackground.set({sceneTexture:l}),e.glassBack.set({params:Vs(a,"dark"),studioEnvironment:c.texture,debugEnvironment:f.texture,environmentSampler:a.environmentSampler}),e.glassFront.set({params:Vs(a,"dark"),sceneTexture:l,sceneSampler:a.sceneSampler,studioEnvironment:c.texture,debugEnvironment:f.texture,environmentSampler:a.environmentSampler}),e.wireframe?.set({params:{viewProjection:a.view.viewProjection}}),e.bloomExtract.set({sourceTexture:s,sourceSampler:a.sceneSampler,params:{threshold:a.controls.postprocess.bloomThreshold}});let y=e.dedicatedParticleLight?u[e.bloomVisibleLevels]:u[e.bloomVisibleLevels-1];e.particleLightDownsample&&e.particleLightDownsample.set({sourceTexture:s,sourceSampler:a.sceneSampler,params:{sourceTexelSize:[1/s.size[0],1/s.size[1]],sourceToTargetScale:[s.size[0]/y.vertical.size[0],s.size[1]/y.vertical.size[1]]}}),e.bloomBlur.forEach((m,g)=>{let v=u[g],b=g===0||e.dedicatedParticleLight&&g===e.bloomVisibleLevels?v.vertical:u[g-1].vertical;m.horizontal.set({sourceTexture:b,sourceSampler:a.sceneSampler,params:dy(g,"horizontal",v.horizontal.size)}),m.vertical.set({sourceTexture:v.horizontal,sourceSampler:a.sceneSampler,params:dy(g,"vertical",v.vertical.size)})});let _=_S(a.controls.postprocess.bloomRadius,iv.bloomRadius.min,iv.bloomRadius.max);e.bloomComposite.set(e.quality==="low"?{level0Texture:u[0].vertical,level1Texture:u[1].vertical,levelSampler:a.sceneSampler,params:{radius:_,factors:W0.slice(0,2)}}:{level0Texture:u[0].vertical,level1Texture:u[1].vertical,level2Texture:u[2].vertical,levelSampler:a.sceneSampler,params:{radius:_,factors:[...W0,0]}}),e.present.set({sceneTexture:s,bloomTexture:u[0].horizontal,bloomSampler:a.sceneSampler,params:{bloomStrength:a.controls.view==="glass"?fk(e.quality,a.controls.postprocess.bloomStrength):0}}),e.copyPresentation.set({sourceTexture:d,params:p}),e.dust.set({params:fA(a,t,p.revealProgress),colorTexture:u[1].vertical,lightTexture:y.vertical,lightSampler:a.sceneSampler})}function fA(e,a,t){return{viewProjection:e.view.viewProjection,fieldHalfExtent:Hs(e),outputSize:e.outputSize,time:a,cameraDistance:e.cameraDistance,lightPlaneZ:rf,prismA:J.a,prismB:J.b,prismC:J.c,prismFrontZ:Gt,revealProgress:t}}var sC=w(()=>{pr();$s();ga();jf();mi();Jf();lC()});function uC(e,a){if(e.backdropBundle||!e.backgroundTarget)return;let t=e.lightMeshLayout;e.backdropBundle=xs(a.gpu,{target:e.backgroundTarget,label:`${a.label}.dark-backdrop`},n=>{n.draw(e.light,{firstVertex:0,vertices:t.whiteVertices}),n.draw(e.light,{firstVertex:t.outgoingFirstVertex,vertices:t.outgoingVertices}),n.draw(e.glassBack),n.draw(e.light,{firstVertex:t.internalFirstVertex,vertices:t.internalVertices})})}var dC=w(()=>{ma()});function fC(e,a){if(a==="caustic")return cC;let t=e.match(mA);return t?[fy(Number.parseInt(t[1],16)/255),fy(Number.parseInt(t[2],16)/255),fy(Number.parseInt(t[3],16)/255),1]:cC}function fy(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}var cC,mA,mC=w(()=>{cC=[0,0,0,1],mA=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i});function pC(e,a,t,n,r={}){let i=a.backgroundTarget,o=a.sceneTarget,l=a.bloomTargets,s=a.presentationTarget;if(!i||!o||!l||!s)throw new Error("prepare() must run before rendering the dark pipeline.");if(r.updateScene??!0){if(pA(e,a,t,r.profile),e.pass(_t({target:o,clear:[0,0,0,1]},r.profile,"dark.scene"),u=>{u.draw(a.copyBackground),t.controls.view==="glass"&&(u.draw(a.glassFront),t.controls.wireframe&&a.wireframe&&u.draw(a.wireframe))}),e.pass(_t({target:l[0].vertical,clear:[0,0,0,1]},r.profile,"dark.bloom.extract"),u=>u.draw(a.bloomExtract)),l.slice(0,a.bloomVisibleLevels).forEach((u,d)=>{e.pass(_t({target:u.horizontal,clear:[0,0,0,1]},r.profile,`dark.bloom.${d}.horizontal`),c=>{c.draw(a.bloomBlur[d].horizontal)}),e.pass(_t({target:u.vertical,clear:[0,0,0,1]},r.profile,`dark.bloom.${d}.vertical`),c=>c.draw(a.bloomBlur[d].vertical))}),a.dedicatedParticleLight&&a.particleLightDownsample){let u=a.bloomVisibleLevels,d=l[u];e.pass(_t({target:d.vertical,clear:[0,0,0,1]},r.profile,"dark.particle-light.downsample"),c=>c.draw(a.particleLightDownsample)),e.pass(_t({target:d.horizontal,clear:[0,0,0,1]},r.profile,`dark.particle-light.${u}.horizontal`),c=>c.draw(a.bloomBlur[u].horizontal)),e.pass(_t({target:d.vertical,clear:[0,0,0,1]},r.profile,`dark.particle-light.${u}.vertical`),c=>c.draw(a.bloomBlur[u].vertical))}e.pass(_t({target:l[0].horizontal,clear:[0,0,0,1]},r.profile,"dark.bloom.composite"),u=>{u.draw(a.bloomComposite)}),e.pass(_t({target:s,clear:[0,0,0,1]},r.profile,"dark.present-cache"),u=>u.draw(a.present))}e.pass(_t({target:n},r.profile,"dark.output"),u=>{u.draw(a.copyPresentation),t.controls.view==="glass"&&u.draw(a.dust,{instances:uy})})}function pA(e,a,t,n){let r=a.backgroundTarget,i=a.lightMeshLayout,o=t.controls.view==="glass"||t.controls.view==="back",l=t.controls.view!=="wall";e.pass(_t({target:r,clear:fC(t.controls.wallColor,t.controls.view)},n,"dark.backdrop"),s=>{if(t.controls.view==="glass"&&!t.controls.lightWireframe&&a.backdropBundle){s.bundles(a.backdropBundle);return}l&&(s.draw(a.light,{firstVertex:0,vertices:i.whiteVertices}),s.draw(a.light,{firstVertex:i.outgoingFirstVertex,vertices:i.outgoingVertices}),t.controls.lightWireframe&&a.lightWireframe&&(s.draw(a.lightWireframe,{firstVertex:0,vertices:i.whiteVertices}),s.draw(a.lightWireframe,{firstVertex:i.outgoingFirstVertex,vertices:i.outgoingVertices}))),o&&s.draw(a.glassBack),l&&(s.draw(a.light,{firstVertex:i.internalFirstVertex,vertices:i.internalVertices}),t.controls.lightWireframe&&a.lightWireframe&&s.draw(a.lightWireframe,{firstVertex:i.internalFirstVertex,vertices:i.internalVertices}))})}function _t(e,a,t){let n=a?.pass(t);return n?{...e,timer:n}:e}var gC=w(()=>{Jf();mC()});function hC(e,a,t,n,r="high"){e.backgroundTarget??=$a(a.gpu,{size:t,format:"rgba16float",label:`${a.label}.pass-a-back-and-light`}),e.sceneTarget??=$a(a.gpu,{size:t,format:"rgba16float",msaa:a.gpu.device.isCompatibilityMode?void 0:!0,label:`${a.label}.pass-b-front-glass`}),e.bloomTargets??=Array.from({length:Mf(r)},(i,o)=>gA(a,t,o)),e.presentationTarget??=$a(a.gpu,{size:t,format:n,label:`${a.label}.retained-dark-presentation`}),py(e,t)}function gA(e,a,t){let n=Ls(e.gpu.device.features,t);return Object.freeze({horizontal:$a(e.gpu,{size:my(a,t),format:n,label:`${e.label}.bloom-${t}-horizontal`}),vertical:$a(e.gpu,{size:my(a,t),format:n,label:`${e.label}.bloom-${t}-vertical`})})}function py(e,a){Ws(e.backgroundTarget,a),Ws(e.sceneTarget,a),Ws(e.presentationTarget,a),e.bloomTargets?.forEach((t,n)=>{let r=my(a,n);Ws(t.horizontal,r),Ws(t.vertical,r)})}function vC(e){js(e.backgroundTarget),e.backgroundTarget=void 0,js(e.sceneTarget),e.sceneTarget=void 0,e.bloomTargets?.forEach(a=>{js(a.horizontal),js(a.vertical)}),e.bloomTargets=void 0,js(e.presentationTarget),e.presentationTarget=void 0}function my(e,a){let t=$0[a]??$0.at(-1);return[Math.max(1,Math.ceil(e[0]/t)),Math.max(1,Math.ceil(e[1]/t))]}function Ws(e,a){!e||e.size[0]===a[0]&&e.size[1]===a[1]||e.resize(a)}function js(e){e?.destroy?.()}var yC=w(()=>{ma();pr();$c();mi()});var bC={};Sn(bC,{createDarkPipeline:()=>hA});function hA(e,a={}){let t=a.quality??"high",n=rC(e,t),r=!1,i=1,o=pk;return{mode:"dark",lightMeshLayout:n.lightMeshLayout,get targets(){return{backdropHDR:n.backgroundTarget,sceneHDR:n.sceneTarget,presentationLDR:n.presentationTarget}},async prepare(l){Do(e,l.size),hC(n,e,l.size,l.format,t),o=zv({quality:t,lightMeshLayout:n.lightMeshLayout,backdrop:n.backgroundTarget,scene:n.sceneTarget,bloom:n.bloomTargets?.map(({vertical:u})=>u),presentation:n.presentationTarget,outputFormat:l.format}),r=!1;let s=Df(e);cy(n,e,0,!0),await Tf([s,...yA(n,l)]),uC(n,e)},resize(l){py(n,l),r=!1},bind(l,s){let u=s?.revealProgress??1,d=u!==i;cy(n,e,l,(s?.updateScene??!0)||!r,u,s?.beamWidthReveal??1,d),i=u},render(l,s,u){let d=(u?.updateScene??!0)||!r;pC(l,n,e,s,{...u,updateScene:d}),r=!0},debugSources:()=>o,debugTarget(l){return vA(n,l)},destroy(){r=!1,vC(n)}}}function vA(e,a){let t=e.backgroundTarget,n=e.sceneTarget,r=e.bloomTargets;if(a==="dark-backdrop-hdr"&&t)return{primary:t};if(a==="dark-scene-hdr"&&n)return{primary:n};if(a==="dark-presentation-ldr"&&e.presentationTarget)return{primary:e.presentationTarget};if(a==="dark-front-glass"&&n&&t)return{primary:n,secondary:t,mode:"difference",differenceGain:5};if(a==="dark-bloom-composite"&&r)return{primary:r[0].horizontal};if(a==="dark-particle-light"&&r&&e.dedicatedParticleLight)return{primary:r[e.bloomVisibleLevels].vertical};let i=/^dark-bloom-(\d+)$/.exec(a)?.[1],o=i===void 0?-1:Number.parseInt(i,10);if(r&&o>=0&&o<e.bloomVisibleLevels)return{primary:r[o].vertical}}function yA(e,a){let t=e.backgroundTarget,n=e.sceneTarget,r=e.bloomTargets,i=e.presentationTarget,o={colors:[a.format]};return[e.light.compile(t),e.glassBack.compile(t),...e.lightWireframe?[e.lightWireframe.compile(t)]:[],e.copyBackground.compile(n),e.glassFront.compile(n),...e.wireframe?[e.wireframe.compile(n)]:[],e.dust.compile(o),e.bloomExtract.compile(r[0].vertical),...e.bloomBlur.flatMap((l,s)=>[l.horizontal.compile(r[s].horizontal),l.vertical.compile(r[s].vertical)]),e.bloomComposite.compile(r[0].horizontal),...e.particleLightDownsample?[e.particleLightDownsample.compile(r[e.bloomVisibleLevels].vertical)]:[],e.present.compile(i),e.copyPresentation.compile(o)]}var xC=w(()=>{Nv();zo();Gv();br();sC();dC();Jf();gC();yC()});function PC(){let e=60,a=[],t=[],n=0,r=0,i,o=!1,l=()=>{t=[],n=0,r=0,i=void 0};return{record:d=>{if(o)return vy(!0,e,i??60,r,n);if(!d.active||!Number.isFinite(d.deltaMs)||d.deltaMs<=0||d.deltaMs>250)return l(),vy(!1,e,CC(d,e),0,0);let c=e;e=SA(e,a,d.deltaMs),a.push(d.deltaMs),a.length>60&&a.shift();let f=CC(d,e);i!==void 0&&(Math.abs(i-f)>.5||Math.abs(c-e)>.5)&&l(),i=f;let p={durationMs:d.deltaMs,rendered:d.rendered};for(t.push(p),n+=p.durationMs,p.rendered&&(r+=1);t.length>1&&n-t[0].durationMs>=2e3;){let y=t.shift();n-=y.durationMs,y.rendered&&(r-=1)}let h=r/(n/1e3);return n>=2e3&&h<f*.8&&(o=!0),vy(o,e,f,r,n)},reset:()=>{e=60,a=[],l()}}}function CC(e,a){return e.mobile||e.workload==="dust"?30:Math.min(a,90)}function SA(e,a,t){if(t<4||t>50)return e;let n=[...a,t].slice(-20);if(n.length<20)return e;let r=[...n].sort((u,d)=>u-d),i=r[Math.floor(r.length/2)],o=r[Math.floor(r.length*.2)];if((r[Math.floor(r.length*.8)]-o)/i>.12)return e;let s=1e3/i;return s>e+4?s:e}function vy(e,a,t,n,r){return{downgrade:e,estimatedRefreshFps:a,targetFps:t,thresholdFps:t*.8,observedFps:r>0?n/(r/1e3):void 0,activeWindowMs:r}}var IC=w(()=>{});var MC={};Sn(MC,{getGPUTier:()=>LA});async function LA(){return{tier:2,type:"FALLBACK",isMobile:window.matchMedia("(pointer:coarse)").matches}}var EC=w(()=>{});var DC={};Sn(DC,{batteryRequestsLow:()=>AC,createPrismAutoQualityController:()=>PA,gpuTierRequestsLow:()=>TC});function PA(e){let a=!1,t=!1,n,r=e.healthMonitor??PC(),i=e.logger??console,o=e.navigator??(typeof navigator>"u"?void 0:navigator),l=c=>{a||t||(t=!0,e.onDowngrade(c))},s=e.loadGpuTier??(async()=>{let{getGPUTier:c}=await Promise.resolve().then(()=>(EC(),MC));return c({benchmarksURL:kA})});Promise.resolve().then(s).then(c=>{if(a)return;let f=TC(c);i.info("[Prism quality] GPU detected.",{type:c.type,tier:c.tier,gpu:c.gpu,fps:c.fps,isMobile:c.isMobile,device:c.device,decision:f?"request-low":"keep-high"}),f&&l("gpu-tier")}).catch(c=>{a||i.info("[Prism quality] GPU detection unavailable.",{error:yy(c),decision:"keep-high"})});let u=c=>{if(!n||a)return;let f=AC(n);i.info("[Prism quality] Battery status.",{source:c?.type??"initial",level:n.level,charging:n.charging,decision:f?"request-low":"keep-high"}),f&&l("battery")},d;if(!o?.getBattery)i.info("[Prism quality] Battery status unavailable.",{reason:"unsupported"});else try{d=o.getBattery()}catch(c){i.info("[Prism quality] Battery status unavailable.",{reason:"rejected",error:yy(c)})}return d&&d.then(c=>{a||(n=c,u(),!t&&(c.addEventListener("levelchange",u),c.addEventListener("chargingchange",u)))}).catch(c=>{a||i.info("[Prism quality] Battery status unavailable.",{reason:"rejected",error:yy(c)})}),{recordFrame(c){if(a||t)return;let f=r.record(c);f.downgrade&&(i.info("[Prism quality] Runtime health below target.",{workload:c.workload,mobile:c.mobile,estimatedRefreshFps:am(f.estimatedRefreshFps),targetFps:am(f.targetFps),thresholdFps:am(f.thresholdFps),observedFps:f.observedFps===void 0?void 0:am(f.observedFps),activeWindowMs:Math.round(f.activeWindowMs),decision:"request-low"}),l("runtime"))},resetHealth(){!a&&!t&&r.reset()},dispose(){a||(a=!0,n?.removeEventListener("levelchange",u),n?.removeEventListener("chargingchange",u),n=void 0)}}}function TC(e){return e.isMobile===!0||e.type==="BLOCKLISTED"||e.type==="BENCHMARK"&&e.tier<=1}function AC(e){return e?.charging===!1&&Number.isFinite(e.level)&&e.level<=CA}function am(e){return Math.round(e*10)/10}function yy(e){return e instanceof Error?e.message:String(e)}var kA,CA,RC=w(()=>{IC();kA="/prism-gpu-benchmarks",CA=.3});function NC(e,a){let t=IA*(e+.25)/Math.max(1,a),n=zC(.5+Math.sin(t)*.44),r=zC(.5+Math.sin(t*2+Math.PI/5)*.44);return{aim:[r,n],orbit:[n*2-1,r*2-1]}}function BC(e){return e/MA}function zC(e){return Math.min(1,Math.max(0,e))}var IA,MA,FC=w(()=>{IA=Math.PI*2,MA=30});function _r(e){if(e.length===0)return{samples:0,min:0,max:0,mean:0,p50:0,p95:0};let a=[...e].sort((t,n)=>t-n);return{samples:a.length,min:a[0],max:a.at(-1),mean:e.reduce((t,n)=>t+n,0)/e.length,p50:OC(a,.5),p95:OC(a,.95)}}function OC(e,a){let t=(e.length-1)*a,n=Math.floor(t),r=Math.ceil(t),i=t-n;return e[n]*(1-i)+e[r]*i}var UC=w(()=>{});var GC=w(()=>{});function qC({gpu:e,runtime:a,now:t=()=>performance.now(),timerFactory:n=V0,drain:r=async()=>{await e.gpu.queue.onSubmittedWorkDone(),await e.settled()},restoreState:i=(o,l)=>{Sf(a,o[0],o[1]),Lf(a,l[0],l[1])}}){let o=!1,l=0,s,u={now:t,recordLightMesh(_){let m=s;m?.currentFrame?.sampled&&(m.meshBuild.push(_.buildMs),m.meshUpload.push(_.uploadMs),m.meshBytes.push(_.bytes))}},d=_=>{if(o)return Promise.reject(new Error("Prism performance sampler has been disposed."));if(s)return Promise.reject(new Error("A prism performance sample is already running."));let m=_.scenario??"pointer";if(m!=="pointer"&&m!=="dark-dust")return Promise.reject(new Error(`Unknown prism performance scenario: ${String(m)}.`));if(m==="dark-dust"&&_.mode!=="dark")return Promise.reject(new Error('The "dark-dust" scenario requires the dark pipeline.'));let g=by(_.frames??120,1,2e3),v=by(_.warmupFrames??16,0,1e3),b=m==="dark-dust"?Math.max(1,v):v,S=by(_.maxMs??AA,500,12e4),M,P,D=new Promise((B,F)=>{M=B,P=F}),N;if(e.device.features.has("timestamp-query"))try{N=n(e)}catch{N=void 0}let R={id:++l,mode:_.mode,scenario:m,resolution:[..._.resolution],frames:g,warmupFrames:b,invalidate:_.invalidate,originalAim:[a.lampArc,a.lampTarget],originalOrbit:[...a.orbit],frameIntervals:[],cpuEncode:[],meshBuild:[],meshUpload:[],meshBytes:[],passCounts:new Map,gpuPasses:new Map,timer:N,resolve:M,reject:P,frameIndex:0,samplingComplete:!1};return R.unsubscribeTimer=N?.onResults(B=>DA(R,B)),R.timeout=setTimeout(()=>{h(new Error(`Prism performance sample stalled after ${S}ms (${R.cpuEncode.length}/${g} frames).`))},S),s=R,a.measurementSink=u,_.invalidate(),D};function c(_){let m=s;if(!m||m.samplingComplete)return;if(_!==m.mode){h(new Error(`Prism mode changed from ${m.mode} to ${_} during sampling.`));return}let g=t(),v=m.frameIndex>=m.warmupFrames;v&&m.lastFrameAt!==void 0&&m.frameIntervals.push(g-m.lastFrameAt),m.lastFrameAt=g;let b=m.scenario==="pointer"?NC(m.frameIndex,m.frames):void 0,S={sampled:v,startedAt:g,scenario:m.scenario,updateScene:m.scenario==="pointer"||m.frameIndex===0,...b??{},...m.scenario==="dark-dust"?{dustTime:BC(m.frameIndex)}:{},profile:{pass(M){return v&&m.passCounts.set(M,(m.passCounts.get(M)??0)+1),v?m.timer?.span(`${m.id}${tm}${m.frameIndex}${tm}${M}`):void 0}}};return m.currentFrame=S,S}function f(_){let m=s;!m||m.currentFrame!==_||(m.currentFrame.sampled&&m.cpuEncode.push(t()-_.startedAt),m.currentFrame=void 0,m.frameIndex+=1,!(m.frameIndex<m.warmupFrames+m.frames)&&(m.samplingComplete=!0,a.measurementSink=void 0,setTimeout(()=>{r().then(()=>p(m),g=>h(g))},0)))}function p(_){if(s!==_)return;let m={},g=new Set([..._.passCounts.keys(),..._.gpuPasses.keys()]);for(let S of[...g].sort()){let M=_.gpuPasses.get(S)??[];m[S]={encodedFrames:_.passCounts.get(S)??0,...M.length>0?{gpu:_r(M)}:{}}}let v=_.meshBuild.map((S,M)=>S+(_.meshUpload[M]??0)),b={version:1,capturedAt:new Date().toISOString(),mode:_.mode,scenario:_.scenario,resolution:_.resolution,requested:{frames:_.frames,warmupFrames:_.warmupFrames},recordedFrames:_.cpuEncode.length,capabilities:{timestampQuery:!!_.timer,rg11b10ufloatRenderable:e.device.features.has(Ss),visibleBloomFormat:Ls(e.device.features,0),particleLightFormat:Ls(e.device.features,3)},timing:{frameInterval:_r(_.frameIntervals),cpuEncode:_r(_.cpuEncode)},lightMesh:{rebuilds:_.meshBuild.length,totalUploadedBytes:_.meshBytes.reduce((S,M)=>S+M,0),bytesPerRebuild:_r(_.meshBytes),build:_r(_.meshBuild),upload:_r(_.meshUpload),total:_r(v)},passes:m};y(_,!0),_.resolve(b)}function h(_){let m=s;m&&(y(m,!o),m.reject(RA(_)))}function y(_,m){_.timeout&&clearTimeout(_.timeout),_.unsubscribeTimer?.(),_.timer?.dispose(),s===_&&(s=void 0),a.measurementSink=void 0,m&&(i(_.originalAim,_.originalOrbit),_.invalidate())}return{get active(){return!!s&&!s.samplingComplete},start:d,beginFrame:c,endFrame:f,fail:h,dispose(){o||(o=!0,h(new Error("Prism performance sampler was disposed.")))}}}function DA(e,a){for(let[t,n]of Object.entries(a)){let[r,i,...o]=t.split(tm);if(Number(r)!==e.id)continue;let l=Number(i);if(l<e.warmupFrames||l>=e.warmupFrames+e.frames)continue;let s=o.join(tm);if(!s)continue;let u=e.gpuPasses.get(s)??[];u.push(n),e.gpuPasses.set(s,u)}}function by(e,a,t){return Math.min(t,Math.max(a,Math.round(e)))}function RA(e){return e instanceof Error?e:new Error(String(e))}var AA,tm,VC=w(()=>{ma();pr();$c();br();FC();UC();GC();AA=2e4,tm="/"});var HC={};Sn(HC,{createPrismPerformanceSampler:()=>qC});var $C=w(()=>{VC()});function WC(e,a){let t=new WeakMap;return{ready(n,r){let i=t.get(n);i||(i=new Map,t.set(n,i));let o=i.get(r.format);return o==="ready"?!0:(o==="pending"||o==="failed"||(i.set(r.format,"pending"),n.compile({colors:[r.format]}).then(()=>{i.set(r.format,"ready"),e()}).catch(l=>{i.set(r.format,"failed"),a(l)})),!1)}}}var jC=w(()=>{});function XC(e,a,t,n,r,i,o){try{let l=a.source.id,s=t.debugTarget(l);if(s)return i(r.drawableFor(s),a.output)?(r.render(e,a.output,s),!0):!1;let u=n?.sources[l];return!u||!i(u,a.output)?!1:(e.pass({target:a.output,clear:[0,0,0,1]},d=>{let c=n?.ranges?.[l];c?d.draw(u,c):d.draw(u)}),!0)}catch(l){return o(l),!0}}function QC(e,a){for(let t of a)t.darkCleared||(e.pass({target:t.output,clear:[0,0,0,0]},()=>{}),t.darkCleared=!0)}function KC(e,a){for(let t of e)if(!a.debugTarget(t.source.id))return!0;return!1}var ZC=w(()=>{});function YC(e){return zA.has(e)}var zA,JC=w(()=>{zA=new Set(["raw-caustic"])});function eP(e,a){let t=new Map,n=!1,r=l=>{let s=t.get(l);s&&(t.delete(l),s.output.dispose())},i=l=>{t.get(l.canvas)===l&&(t.delete(l.canvas),l.output.dispose())};return{bridge:Object.freeze({attachPreview(l){if(n)return()=>{};r(l.canvas);let s=ps(e,l.canvas,{size:[256,144],dpr:1,autoResize:!1,label:`prism.debug.${l.source.id}`}),u={...l,output:s,isStatic:YC(l.source.id),dirty:!0,rendered:!1,darkCleared:!1};t.set(l.canvas,u),a();let d=!0;return()=>{d&&(d=!1,i(u))}}}),values:()=>t.values(),markDynamicDirty(){for(let l of t.values())l.isStatic||(l.dirty=!0)},markAllDirty(){for(let l of t.values())l.dirty=!0,l.darkCleared=!1},dispose(){if(!n){n=!0;for(let l of t.values())l.output.dispose();t.clear()}}}}var aP=w(()=>{ma();JC()});var tP,xy,nP=w(()=>{tP=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(tP),e),xy=tP({version:2,wgsl:`// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\debug\\gpu\\preview.wgsl
struct _vgsl_230684cd__PreviewParams {
  mode: u32,
  toneMapping: u32,
  exposure: f32,
  differenceGain: f32,
};

@group(0) @binding(0) var primaryTexture: texture_2d<f32>;
@group(0) @binding(1) var secondaryTexture: texture_2d<f32>;
@group(0) @binding(2) var previewSampler: sampler;
@group(0) @binding(3) var<uniform> params: _vgsl_230684cd__PreviewParams;

@fragment
fn fs_preview(@location(0) uv: vec2f) -> @location(0) vec4f {
  let primary = textureSampleLevel(primaryTexture, previewSampler, uv, 0.0).rgb;
  let secondary = textureSampleLevel(secondaryTexture, previewSampler, uv, 0.0).rgb;
  var linear = max(primary, vec3f(0.0)) * params.exposure;
  if (params.mode == 1u) {
    linear = abs(primary - secondary) * params.differenceGain;
  }
  return vec4f(
    _vgsl_05089c1d__linearToSrgb3(_vgsl_7cd521c0__applyPrismToneMapping(linear, params.toneMapping)),
    1.0,
  );
}

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\previews\\y6ryhvw\\vendor\\vgpu-wgsl-std-0.6.0\\package\\src\\color\\index.wgsl
fn _vgsl_05089c1d__luminance(value: vec3f) -> f32 {
  return dot(value, vec3f(0.2126, 0.7152, 0.0722));
}

 

 

 

 

 fn _vgsl_05089c1d__linearToSrgb(value: f32) -> f32 {
  if (value <= 0.0031308) {
    return value * 12.92;
  }
  return 1.055 * pow(value, 1.0 / 2.4) - 0.055;
}

 fn _vgsl_05089c1d__linearToSrgb3(value: vec3f) -> vec3f {
  return vec3f(_vgsl_05089c1d__linearToSrgb(value.r), _vgsl_05089c1d__linearToSrgb(value.g), _vgsl_05089c1d__linearToSrgb(value.b));
}

 

 fn _vgsl_05089c1d__tonemapAces(value: vec3f) -> vec3f {
  let a = 2.51;
  let b = 0.03;
  let c = 2.43;
  let d = 0.59;
  let e = 0.14;
  return clamp((value * (a * value + b)) / (value * (c * value + d) + e), vec3f(0.0), vec3f(1.0));
}

 fn _vgsl_05089c1d__tonemapReinhard(value: vec3f) -> vec3f {
  return value / (1.0 + _vgsl_05089c1d__luminance(value));
}

 

// vgsl-module: D:\\Projects\\Eidova\\recent-review\\sources\\y6ryhvw\\apps\\docs\\app\\[lang]\\(home)\\components\\prism-background\\pipelines\\shared\\presentation\\tone-mapping.wgsl
fn _vgsl_7cd521c0__tonemapNeutral(value: vec3f) -> vec3f {
  var color = max(value, vec3f(0.0));
  let startCompression = 0.76;
  let desaturation = 0.15;
  let lowest = min(color.r, min(color.g, color.b));
  let offset = select(0.04, lowest - 6.25 * lowest * lowest, lowest < 0.08);
  color -= vec3f(offset);

  let peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) {
    return color;
  }

  let distance = 1.0 - startCompression;
  let compressedPeak = 1.0 - distance * distance /
    (peak + distance - startCompression);
  color *= compressedPeak / max(peak, 0.0001);
  let amount = 1.0 - 1.0 /
    (desaturation * (peak - compressedPeak) + 1.0);
  return mix(color, vec3f(compressedPeak), amount);
}

 fn _vgsl_7cd521c0__applyPrismToneMapping(value: vec3f, mode: u32) -> vec3f {
  let color = max(value, vec3f(0.0));
  if (mode == 1u) {
    return clamp(_vgsl_7cd521c0__tonemapNeutral(color), vec3f(0.0), vec3f(1.0));
  }
  if (mode == 2u) {
    return clamp(_vgsl_05089c1d__tonemapReinhard(color), vec3f(0.0), vec3f(1.0));
  }
  if (mode == 3u) {
    return clamp(color, vec3f(0.0), vec3f(1.0));
  }
  return _vgsl_05089c1d__tonemapAces(color);
}
`,reflection:{bindings:[{group:0,binding:0,name:"primaryTexture",mangledName:"primaryTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:1,name:"secondaryTexture",mangledName:"secondaryTexture",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"previewSampler",mangledName:"previewSampler",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}},{group:0,binding:3,name:"params",mangledName:"params",type:{kind:"identifier",name:"_vgsl_230684cd__PreviewParams",mangledName:"_vgsl_230684cd___vgsl_230684cd__PreviewParams"},kind:"buffer",addressSpace:"uniform",struct:{name:"_vgsl_230684cd__PreviewParams",mangledName:"_vgsl_230684cd___vgsl_230684cd__PreviewParams",members:[{name:"mode",type:{kind:"scalar",name:"u32"}},{name:"toneMapping",type:{kind:"scalar",name:"u32"}},{name:"exposure",type:{kind:"scalar",name:"f32"}},{name:"differenceGain",type:{kind:"scalar",name:"f32"}}]},layout:{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_230684cd__PreviewParams",mangledName:"_vgsl_230684cd___vgsl_230684cd__PreviewParams"},align:4,size:16,members:[{name:"mode",offset:0,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"mode",mangledName:"mode",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"toneMapping",offset:4,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"toneMapping",mangledName:"toneMapping",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"exposure",offset:8,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"exposure",mangledName:"exposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"differenceGain",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"differenceGain",mangledName:"differenceGain",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:16}}}],entryPoints:[{name:"fs_preview",mangledName:"fs_preview",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[{texture:{group:0,binding:0},sampler:{group:0,binding:2},mode:"filtering"},{texture:{group:0,binding:1},sampler:{group:0,binding:2},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"_vgsl_230684cd__PreviewParams",mangledName:"_vgsl_230684cd___vgsl_230684cd__PreviewParams",members:[{name:"mode",type:{kind:"scalar",name:"u32"}},{name:"toneMapping",type:{kind:"scalar",name:"u32"}},{name:"exposure",type:{kind:"scalar",name:"f32"}},{name:"differenceGain",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"params",mangledName:"params",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"_vgsl_230684cd__PreviewParams",mangledName:"_vgsl_230684cd___vgsl_230684cd__PreviewParams"},align:4,size:16,members:[{name:"mode",offset:0,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"mode",mangledName:"mode",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"toneMapping",offset:4,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"toneMapping",mangledName:"toneMapping",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"exposure",offset:8,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"exposure",mangledName:"exposure",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"differenceGain",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"differenceGain",mangledName:"differenceGain",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]}]},sourceChecksum:"fnv1a64-utf16le-v1:73c0252c03160b74",producer:"@vgpu/wgsl/prepare-v2",functionExports:[{name:"luminance",resolvedName:"_vgsl_05089c1d__luminance",parameterNames:["value"]},{name:"linearToSrgb",resolvedName:"_vgsl_05089c1d__linearToSrgb",parameterNames:["value"]},{name:"linearToSrgb3",resolvedName:"_vgsl_05089c1d__linearToSrgb3",parameterNames:["value"]},{name:"tonemapAces",resolvedName:"_vgsl_05089c1d__tonemapAces",parameterNames:["value"]},{name:"tonemapReinhard",resolvedName:"_vgsl_05089c1d__tonemapReinhard",parameterNames:["value"]},{name:"applyPrismToneMapping",resolvedName:"_vgsl_7cd521c0__applyPrismToneMapping",parameterNames:["value","mode"]}]})});function rP(e,a){let t=Ue(e,xy,{label:"prism.debug.target-preview.tone"}),n=Ue(e,xy,{label:"prism.debug.target-preview.difference"});return{drawableFor(r){return r.mode==="difference"?n:t},render(r,i,o){let l=o.mode==="difference",s=l?n:t;s.set({primaryTexture:o.primary,secondaryTexture:o.secondary??o.primary,previewSampler:a.sceneSampler,params:{mode:l?1:0,toneMapping:o.toneMapping??0,exposure:o.exposure??1,differenceGain:o.differenceGain??(l?5:1)}}),r.pass({target:i,clear:[0,0,0,1]},u=>{u.draw(s)})}}}var iP=w(()=>{ma();nP()});function lP(e){let a=e.invalidate??(()=>{}),t=e.onError??(()=>{}),n=eP(e.gpu,a),r=rP(e.gpu,e.runtime),i=!1,o=WC(()=>{i||a()},S=>{i||t(S)}),l=new WeakMap,s,u,d,c=0,f=0,p=-1,h=Number.NEGATIVE_INFINITY,y;function _(S){S!==s&&(s=S,u=void 0,d=void 0,c+=1,f+=1,p=-1,h=Number.NEGATIVE_INFINITY,b(),n.markAllDirty())}function m(S){if(u||!KC(n.values(),S))return;let M=l.get(S);if(M||(M=S.createDebugDraws(),l.set(S,M)),M===d)return;d=M;let P=c;M.then(D=>{i||s!==S||P!==c||(u=D,p=-1,n.markAllDirty(),a())},D=>{l.delete(S),!(i||s!==S||P!==c)&&(d=void 0,t(D))})}function g(S,M){if(i)return;let P=e.getPipeline();if(_(P),!sP(P)){QC(S,n.values());return}NA(P)&&m(P),u&&p!==f&&(u.bind?.(),p=f);let D=Number.isFinite(M)?M:0,N=D<h||D-h>=oP,R=!1,B=!1;for(let F of n.values()){if(!F.dirty)continue;if(!F.isStatic&&F.rendered&&!N){B=!0;continue}XC(S,F,P,u,r,o.ready,t)&&(F.dirty=!1,F.rendered=!0,F.darkCleared=!1,R||=!F.isStatic)}R&&(h=D),B&&v(D)}function v(S){if(y!==void 0)return;let M=Math.max(0,S-h),P=Math.max(0,(oP-M)*1e3);y=setTimeout(()=>{y=void 0,i||a()},P)}function b(){y!==void 0&&(clearTimeout(y),y=void 0)}return{bridge:n.bridge,render:g,invalidate(){i||(f+=1,n.markDynamicDirty(),a())},dispose(){i||(i=!0,c+=1,b(),u=void 0,d=void 0,n.dispose())}}}function NA(e){return!sP(e)||e.mode!=="light"?!1:typeof e.createDebugDraws=="function"}function sP(e){return typeof e?.debugTarget=="function"}var oP,uP=w(()=>{jC();ZC();aP();iP();oP=.1});var dP={};Sn(dP,{createPrismDebugPreviewHost:()=>lP});var cP=w(()=>{uP()});var hP=me(y_());var Yn=me(mt()),k_=me(ua()),w_=(0,Yn.createContext)(null);function S_({children:e}){let[a,t]=(0,Yn.useState)("Prompt"),n=(0,Yn.useMemo)(()=>({activeTab:a,setActiveTab:t}),[a]);return(0,k_.jsx)(w_.Provider,{value:n,children:e})}function L_(){let e=(0,Yn.useContext)(w_);if(!e)throw new Error("useHeroTab must be used inside HeroTabProvider.");return e}var C_=me(mt()),Xg=me(ua());function Ad({children:e,href:a,prefetch:t,...n}){return(0,Xg.jsx)("a",{href:"https://vgpu.sh"+a.replace("/[lang]",""),target:"_blank",rel:"noreferrer",...n,children:e})}function jg({children:e,asChild:a,size:t,variant:n,...r}){return a?(0,C_.cloneElement)(e,r):(0,Xg.jsx)("button",{...r,children:e})}var Vr=me(ua());function P_(){return(0,Vr.jsxs)("g",{children:[(0,Vr.jsx)("path",{transform:"translate(0 56.799805)",d:"M20.160156-42.398438H-2.398438v.320313l6.957032 3.839844L21.359375 1.199219h3.519531L41.839844-39.039063l6.558594-3.121093v-.238282H29.839844v.320313l7.921875 3.839844L25.039062-7.519531 12.160156-38.238281l8-3.839844Z"}),(0,Vr.jsx)("path",{transform:"translate(43 56.799805)",d:"M22.480469-13.921875c9.839843 0 17.757812-5.757813 17.757812-14.71875 0-5.917969-3.597656-9.917969-7.757812-12h12.71875v-6.238281h-1.519531L29.359375-42.480469c-2.71875-.878906-4.71875-1.121093-6.71875-1.121093-9.679687 0-17.601563 5.839843-17.601563 15.042968 0 4.878906 2.320313 8.796875 6 11.359375-3.757812 2.878906-5.679687 6.480469-5.679687 9.359375 0 3.519531 1.679687 5.679688 5.039063 6.71875C6.238281.398438 3.519531 3.519531 3.519531 7.679688c0 4.878906 5.199219 9.519531 16.160157 9.519531 16.558593 0 24.558593-8.640625 24.558593-15.039063 0-5.679687-4-9.359375-12.238281-9.359375H18.078125c-4.476563 0-7.117187-.878906-7.117187-2.960937 0-1.601563.878906-3.519532 2.480468-5.679688 2.558594 1.199219 5.679688 1.917969 9.039063 1.917969Zm.800781-3.199219c-6.320312 0-10.722656-4.640625-10.722656-12.320312 0-6.957032 3.839844-10.957032 9.441406-10.957032 6.238281 0 10.71875 4.707032 10.71875 12.398438 0 6.878906-3.839844 10.878906-9.4375 10.878906ZM16.238281-.480469H30.800781c4.320313 0 6 1.519531 6 5.039063 0 4.5625-5.441406 9.203125-14.242187 9.203125-7.757813 0-12.636719-2.640625-12.636719-7.839844 0-4.402344 3.277344-6.402344 6.316406-6.402344Z"}),(0,Vr.jsx)("path",{transform:"translate(87.6 56.799805)",d:"M28.558594-43.601562c-6.71875 0-10.636719 2.882812-13.519532 6.480468v-6.480468h-.398437L2.398438-38.558594v.320313l6.242187 2.316406v47.761719L2.160156 15.679688V16H24.800781v-.320312l-9.761719-3.839844V-2.960938C18.238281 0 21.601562 1.199219 26.480469 1.199219c11.199219 0 18.640625-10.480469 18.640625-22.480469 0-14.238281-8.960938-22.320312-16.5625-22.320312ZM15.359375-11.679688V-34c2.960937-2.800781 6.640625-4.480469 9.199219-4.480469 8 0 12.882812 6.960938 12.882812 19.441407C37.441406-6.078125 31.839844-2 26.480469-2c-6.640625 0-9.921875-6-11.121094-9.679688Z"}),(0,Vr.jsx)("path",{transform:"translate(132.2 56.799805)",d:"M33.441406-11.839844c-1.679687 4.398438-6.480468 7.121094-9.839844 7.121094-5.203124 0-8.402343-2.960938-8.402343-10.480469v-27.199219h-.71875L1.441406-37.359375v.320313l7.039063 2.320312v21.199219c0 9.519531 4 14.71875 11.441406 14.71875 6.078125 0 11.359375-3.679688 13.839844-8.878907v9.199219l.160156-.078125L46.398438-1.679688v-.160156L40.160156-5.679688v-36.71875h-.71875L26.398438-37.359375v.320313l7.042968 2.320312Z"})]})}var cn=me(mt());var Dd=me(mt(),1);var I_=e=>e?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();function M_(e,a,t=[]){if(a==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:I_(e),size:24,node:a,...t.length>0?{aliases:t}:{}}}var E_=e=>{let a="",t=!1;for(let n of e){if(n==="-"||n==="_"||n<=" "){t=a.length>0;continue}a.length===0?a+=n.toLowerCase():a+=t?n.toUpperCase():n,t=!1}return a};var T_=e=>{let a=E_(e);return a.charAt(0).toUpperCase()+a.slice(1)};var ql=me(mt(),1);var Gl=(...e)=>e.filter((a,t,n)=>!!a&&a.trim()!==""&&n.indexOf(a)===t).join(" ").trim();var Jn={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Qg(e){return e!=null}function A_(e,a={}){let t=a.attributeNames??{},n=f=>t[f]??f,r=e.size??e.width??Jn.width,i=e.size??e.height??Jn.height,o=e.aliases?.filter(f=>typeof f=="string"&&f.trim()!=="").map(f=>`lucide-${f}`)??[],l=[...e.name?[`lucide-${e.name}`]:[],...o],s=a.className?.split(" ").filter(Boolean)??[],u=a.includeDefaultClasses===!1?Gl(...s):Gl("lucide",...l,...s),d=a.absoluteStrokeWidth?Number(a.strokeWidth??Jn["stroke-width"])*Number(e.size??e.width??Jn.width)/Number(a.size??a.width??Jn.width):a.strokeWidth??Jn["stroke-width"];return["svg",{...Object.entries(Jn).reduce((f,[p,h])=>(f[n(p)]=h,f),{}),..."color"in a&&a.color&&{[n("stroke")]:a.color},..."size"in a&&Qg(a.size)&&{[n("width")]:a.size,[n("height")]:a.size},..."width"in a&&Qg(a.width)&&{[n("width")]:a.width},..."height"in a&&Qg(a.height)&&{[n("height")]:a.height},[n("stroke-width")]:d,...u&&{[n("class")]:u},[n("viewBox")]:`0 0 ${r} ${i}`,...a.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},e.node.map(f=>{let[p,h,y]=f,_=a.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...h}:h;return y?[p,_,y]:[p,_]})]}function D_(e,a={}){return A_(e,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var R_=e=>{for(let a in e)if(a.startsWith("aria-")||a==="role"||a==="title")return!0;return!1};var fo=me(mt(),1);var wI=(0,fo.createContext)({});var z_=()=>(0,fo.useContext)(wI);var N_=(0,ql.forwardRef)(({color:e,size:a,width:t,height:n,strokeWidth:r,absoluteStrokeWidth:i,nonScalingStroke:o,className:l="",children:s,iconNode:u=[],icon:d={node:u,aliases:[],size:24},...c},f)=>{let{size:p=24,strokeWidth:h=2,absoluteStrokeWidth:y=!1,nonScalingStroke:_=!1,color:m="currentColor",className:g=""}=z_()??{},v=!!s||R_(c),[b,S,M=[]]=D_(d,{color:e??m,width:t??a??p,height:n??a??p,strokeWidth:r??h,absoluteStrokeWidth:i??y,nonScalingStroke:o??_,className:Gl(g,l),hasA11yProp:v,attributes:c});return(0,ql.createElement)(b,{ref:f,...S},[...M.map(([P,D])=>(0,ql.createElement)(P,D)),...Array.isArray(s)?s:[s]])});function Rd(e,a=[],t=[]){let n=typeof e=="string"?M_(e,a,t):e,r=(0,Dd.forwardRef)(({className:i,...o},l)=>(0,Dd.createElement)(N_,{ref:l,icon:n,className:i,...o}));return n.name&&(r.displayName=T_(n.name)),r}var B_={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};B_.node;var Vl=Rd(B_);var F_={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};F_.node;var Hl=Rd(F_);var O_=me(mt()),Hr=me(ua());function Kg(e){return e.replace(/`/g,"")}function U_({text:e,mono:a=!0,wrap:t=!1}){return(0,Hr.jsx)(Hr.Fragment,{children:e.split("`").map((n,r)=>r%2===0?(0,Hr.jsx)(O_.Fragment,{children:n},r):a?(0,Hr.jsx)("code",{className:`${t?"whitespace-normal":"whitespace-nowrap"} font-mono text-[0.95em]`,children:n},r):(0,Hr.jsx)("span",{className:t?"whitespace-normal":"whitespace-nowrap",children:n},r))})}var ba=me(ua()),$l={Prompt:{text:"Setup vgpu on my project, run `npx vgpu`",mono:!1,wrap:!1},CLI:{text:"`pnpm add vgpu`",mono:!0,wrap:!1},Skill:{text:"`npx skills add vercel-labs/vgpu`",mono:!0,wrap:!1},MCP:{text:"`npx -y add-mcp https://vgpu.sh/api/mcp -g`",mono:!0,wrap:!0}},G_=Object.keys($l),SI=150;function q_(){let{activeTab:e,setActiveTab:a}=L_(),[t,n]=(0,cn.useState)(null),[r,i]=(0,cn.useState)(!1),o=(0,cn.useRef)(void 0),l=$l[e].text,s=d=>{d!==e&&(n(e),a(d),window.clearTimeout(o.current),o.current=window.setTimeout(()=>n(null),SI))};(0,cn.useEffect)(()=>()=>window.clearTimeout(o.current),[]);let u=async()=>{try{await navigator.clipboard.writeText(Kg(l)),i(!0),window.setTimeout(()=>i(!1),1600)}catch{}};return(0,ba.jsxs)("div",{"data-hero-tabs":!0,className:"flex w-full flex-col",children:[(0,ba.jsx)("div",{"data-hero-tabs-list":!0,role:"tablist","aria-label":"Setup option",className:"flex items-center justify-center text-[15px] leading-none lg:text-[16px]",children:G_.map((d,c)=>(0,ba.jsxs)(cn.Fragment,{children:[c>0&&(0,ba.jsx)("span",{"aria-hidden":!0,className:"px-2",children:"\xB7"}),(0,ba.jsx)("button",{type:"button",role:"tab","aria-selected":e===d,onClick:()=>s(d),className:`text-current transition-opacity ${e===d?"opacity-100":"opacity-50 hover:opacity-80"}`,children:d})]},d))}),(0,ba.jsx)("div",{"data-hero-tabs-rule":!0,"aria-hidden":!0,className:"mb-2 mt-5 h-px w-full"}),(0,ba.jsxs)("button",{"data-hero-tabs-copy":!0,type:"button",onClick:u,"aria-label":r?"Copied":`Copy: ${Kg(l)}`,className:"group relative w-full px-7 text-center text-[15px] leading-relaxed text-current opacity-90 transition-opacity hover:opacity-100 lg:text-[16px]",children:[(0,ba.jsx)("span",{className:"grid",children:G_.map(d=>{let c=d===e?"active":d===t?"leaving":"idle";return(0,ba.jsx)("span",{"aria-hidden":c!=="active",className:`col-start-1 row-start-1 motion-reduce:transition-none ${c==="active"?"translate-y-0 opacity-100 transition duration-200 ease-out":c==="leaving"?"-translate-y-1.5 select-none opacity-0 transition duration-150 ease-out":"translate-y-1.5 select-none opacity-0"}`,children:(0,ba.jsx)(U_,{text:$l[d].text,mono:$l[d].mono,wrap:$l[d].wrap})},d)})}),(0,ba.jsx)("span",{"aria-hidden":!0,className:`absolute right-0 top-1/2 -translate-y-1/2 transition-opacity ${r?"opacity-90":"opacity-0 group-hover:opacity-50"}`,children:r?(0,ba.jsx)(Vl,{className:"h-3.5 w-3.5"}):(0,ba.jsx)(Hl,{className:"h-3.5 w-3.5"})})]})]})}var No=me(mt());ma();$c();var SS=()=>{},ks=Object.freeze({attachPreview:()=>SS});function LS(){let e=new Map,a=ks,t=!1;return{bridge:Object.freeze({attachPreview(r){if(t)return SS;e.get(r.canvas)?.detach();let o={registration:r,detach:a.attachPreview(r)};return e.set(r.canvas,o),()=>{e.get(r.canvas)===o&&(e.delete(r.canvas),o.detach())}}}),setDelegate(r){if(!(t||r===a)){a=r;for(let i of e.values())i.detach(),i.detach=a.attachPreview(i.registration)}},dispose(){if(!t){t=!0;for(let r of e.values())r.detach();e.clear(),a=ks}}}}jc();br();var gy,hy;function bA(){return gy??=Promise.resolve().then(()=>(I6(),P6)).catch(e=>{throw gy=void 0,e}),gy}function xA(){return hy??=Promise.resolve().then(()=>(xC(),bC)).catch(e=>{throw hy=void 0,e}),hy}var _A=(e,a,t)=>e==="light"?bA().then(({createLightPipeline:n})=>n(t,{quality:a})):xA().then(({createDarkPipeline:n})=>n(t,{quality:a}));function _C({runtime:e,output:a,initialMode:t,initialQuality:n="high",createPipeline:r=_A,onActivate:i}){let o=t,l=n,s,u,d,c,f,p=!1,h=async()=>{for(;!p&&(s?.mode!==o||u!==l);){let m=o,g=l,v;try{v=await r(m,g,e)}catch(S){if(p)return;if(m!==o||g!==l)continue;throw S}if(p||m!==o||g!==l){v.destroy();continue}d=v;try{await v.prepare(a)}catch(S){if(v.destroy(),d===v&&(d=void 0),p)return;if(m!==o||g!==l)continue;throw S}if(d===v&&(d=void 0),p||m!==o||g!==l){v.destroy();continue}v.lightMeshLayout&&NL(e,v.lightMeshLayout),v.resize(e.outputSize);let b=s;s=v,u=g,b?.destroy(),i?.(m,g)}},y=()=>{if(c)return c;let m=h();return c=m,m.then(()=>{c===m&&(c=void 0)},()=>{c===m&&(c=void 0)}),m};return{ready:y(),get pipeline(){return s},get quality(){return u},get requestedMode(){return o},get requestedQuality(){return l},setMode(m){return p?Promise.resolve():(o=m,s?.mode===m&&u===l&&!d?Promise.resolve():y())},setQuality(m){return p?Promise.resolve():(l=m,s?.mode===o&&u===m&&!d?Promise.resolve():y())},resize(m){p||(Do(e,m),s?.resize(m),d?.resize(m))},debugSources(){return s?.debugSources?.()??[]},destroy(){if(f)return f;if(!p&&(p=!0,s?.destroy(),s=void 0,u=void 0,!!c))return f=c.then(()=>{},()=>{}),f}}}mi();jf();ga();var wA=18,wC=.34;function LC(e,a){let t=[fi,.5],n=t,r=[0,0],i=r,o=s=>{let u=em(s[0],0,1),d=em(s[1],0,1);t=[d,u],r=[u*2-1,d*2-1]};return{onPointerMove:s=>{if(s.isPrimary===!1)return;let u=e.getBoundingClientRect();if(u.width<=0||u.height<=0)return;let d=em((s.clientX-u.left)/u.width,0,1),c=em((s.clientY-u.top)/u.height,0,1);o([d,c]),a()},setNormalizedPointer:o,onPointerLeave(){r=[0,0]},stepAim(){let s=SC(n,t,iL);return s&&(n=s),s},stepOrbit(){let s=SC(i,r,rL);return s&&(i=s),s}}}function kC(e){let a=(Number.isFinite(e)?e:0)/wA*Math.PI*2;return[.5+Math.cos(a)*wC,.5+Math.sin(a)*wC]}function SC(e,a,t){let n=a[0]-e[0],r=a[1]-e[1];return Math.abs(n)<1e-4&&Math.abs(r)<1e-4?e[0]===a[0]&&e[1]===a[1]?void 0:a:[e[0]+n*t,e[1]+r*t]}function em(e,a,t){return Math.min(t,Math.max(a,e))}zo();br();ga();var fP=30,BA=90,FA=60,OA=30,_y=1,wy=256,UA="prism-perf-dpr",GA="(max-width: 767px)",qA="(prefers-reduced-motion: reduce)";function VA(e){return{async requestDevice(a={}){Wl(e.features,a.requiredFeatures);let t=await e.requestDevice({label:a.label,requiredFeatures:a.requiredFeatures,requiredLimits:a.requiredLimits});return new jr(t,e.info??null)}}}function mP(e){let a=e.performanceSampling?HA(window.location?.search):void 0,t=e.debugPreviews?LS():void 0,n=e.qualityLogger??console,r=!1,i=!1,o=e.initialControls??dt,l,s,u,d,c,f,p,h=e.initialMode,y=e.initialQuality??"auto",_=y==="low"?"low":"high",m=y==="auto"?"initial":"forced",g=_,v=m,b=new Set,S=0,M=0,P=0,D,N=!1,R,B,F,G,X=!e.performanceSampling,De=!e.debugPreviews&&X,be=!1,Re=!0,Aa=!0,Ze=0,Qa,ft,wt=!1,We=!0,x=!1,C=-1,T=0,W=!1,je,Pe,Ka=-1,vi=-1,_n=typeof window.matchMedia=="function"?window.matchMedia(GA):void 0,Qs=typeof window.matchMedia=="function"&&window.matchMedia(qA).matches,St=LC(e.canvas,()=>{We=!0}),Ks=A=>{_n?.matches||St.onPointerMove(A)},Zs=()=>({preference:y,effective:g,reason:v}),Bo=()=>{let A=Zs();for(let j of b)j(A)},qt=(A,j)=>{g===A&&v===j||(g=A,v=j,Bo())},Xe=A=>{if(!r){if(!i){i=!0;try{e.onError?.(A)}catch{}}Iy()}},Lt=A=>{if(!r)try{e.onError?.(A)}catch{}},Vt=()=>{Ze=0;let A=Qa,j=ft,q=wt;if(Qa=void 0,ft=void 0,wt=!1,!(r||!A||!u||!c||!d))try{u.resize([Math.max(1,Math.round(A.width*A.dpr)),Math.max(1,Math.round(A.height*A.dpr))]),c.resize(u.size),q&&zL(d,j),f?.invalidate(),We=!0}catch(Se){Xe(Se)}},Sy=A=>{r||A.width<=0||A.height<=0||(R?.resetHealth(),Qa=A,Ze||(Ze=requestAnimationFrame(Vt)))},Ly=()=>c?.quality??_,Fo=(A,j=!1)=>{let q=e.canvas.getBoundingClientRect();e.framingElement&&(ft=CS(q,e.framingElement.getBoundingClientRect()),wt=!0),Sy({width:q.width,height:q.height,dpr:A==="low"?_y:a??Math.min(2,Math.max(1,window.devicePixelRatio||1))}),j&&Ze&&(cancelAnimationFrame(Ze),Vt())},Oo=()=>Fo(_),ky=()=>{M+=1,R?.dispose(),R=void 0,N=!1,P&&cancelAnimationFrame(P),D!==void 0&&clearTimeout(D),P=0,D=void 0},vP=()=>{if(r||e.performanceSampling||y!=="auto"||g!=="high"||R||N)return;N=!0;let A=M;P=requestAnimationFrame(()=>{P=0,D=setTimeout(()=>{D=void 0,yP(A)},0)})};async function yP(A){try{let j=await(e.loadAutoQuality?.()??Promise.resolve().then(()=>(RC(),DC)));if(r||A!==M||y!=="auto"||g!=="high")return;N=!1,R=j.createPrismAutoQualityController({logger:n,onDowngrade(q){r||A!==M||y!=="auto"||g!=="high"||Cy("low",q,A).catch(()=>{})}})}catch{A===M&&(N=!1)}}async function Cy(A,j,q=M){if(r||q!==M)return;let Se=++S,Ie=_,ue=m;if(_=A,m=j,!c&&(await Ys,r||Se!==S||q!==M))return;let Ye=c;if(Ye){if(Ye.quality===A&&Ye.requestedQuality===A){qt(A,j),We=!0,R?.resetHealth();return}A==="low"&&Fo("low",!0);try{if(await Ye.setQuality(A),r||Se!==S||q!==M)return;A==="high"&&Fo("high",!0),qt(A,j),We=!0,C=-1,f?.invalidate(),A==="low"&&(R?.dispose(),R=void 0,j!=="forced"&&n.info("[Prism quality] Downgraded to Low.",{preference:y,reason:j,from:"high",to:"low",dpr:_y}))}catch(wn){if(r||Se!==S||q!==M)return;throw _=Ie,m=ue,Ye.setQuality(g),A==="low"&&Fo(g,!0),Lt(wn),wn}}}let bP=A=>{let j=c?.pipeline;if(r||!d||!j||!u)return;let q=p?.beginFrame(j.mode);!q&&_n?.matches&&St.setNormalizedPointer(kC(s?.time??0));let Se=q?q.aim:St.stepAim(),Ie=q?q.orbit:St.stepOrbit(),ue=xP(),Ye=ue.opacity,wn=ue.beamWidth,Js=Ye!==Ka,wr=q?q.updateScene:!!Se||!!Ie||We||wn!==vi,rm=q?.dustTime??(s?Math.floor(s.time*fP)/fP:0),im=j.mode==="dark"&&o.view==="glass",om=im&&rm!==C,wP=!q&&(!!q||wr||om||Js||im)&&y==="auto"&&Ly()==="high"&&Re&&Aa,eu=yi=>{R?.recordFrame({deltaMs:(s?.deltaTime??0)*1e3,active:wP,rendered:yi,mobile:_n?.matches===!0,workload:im&&!wr&&!Js?"dust":"interactive"})};if(!q&&!_P()){eu(!1);return}if(!q&&!wr&&!om&&!x&&!Js){eu(!1);return}if(q||wr||om||Js)try{Se&&Sf(d,Se[0],Se[1]),Ie&&Lf(d,Ie[0],Ie[1]),(Se||Ie)&&f?.invalidate(),j.bind(rm,{updateScene:wr,revealProgress:Ye,beamWidthReveal:wn}),j.render(A,u,q?{updateScene:wr,profile:q.profile}:{updateScene:wr}),We=!1,C=rm,Ka=Ye,vi=wn,q?p?.endFrame(q):(eu(!0),vP())}catch(yi){p?.fail(yi),Xe(yi);return}else eu(!1);x=!1;try{f?.render(A,s?.time??0)}catch(yi){Lt(yi)}};function xP(){if(e.performanceSampling||Qs)return{opacity:1,beamWidth:1};let A=s?.time??0;return Pe??=A,s6(A-Pe)}function _P(){if(e.performanceSampling)return!0;if(!W)return W=!0,!0;let A=s?.deltaTime??0;if(!Number.isFinite(A)||A<=0)return!0;let j=Ly()==="low"?FA:BA,q=1/(_n?.matches?OA:j);return T=Math.min(T+A,q*2),T+1e-9<q?!1:(T=Math.max(0,T-q),!0)}function nm(){if(!be||!l)return;let A=!r&&(!De||Re&&Aa);if(A!==!!B){if(!A){B?.stop(),B=void 0,R?.resetHealth();return}Oo(),We=!0,C=-1,T=0,W=!1,B=z0(l,bP)}}let Py=()=>{!X||r||(Re=!document.hidden,Re||St.onPointerLeave(),R?.resetHealth(),De&&nm())};function Iy(){if(r)return;r=!0,be=!1,ky(),b.clear(),B?.stop(),B=void 0,Ze&&cancelAnimationFrame(Ze),Ze=0,Qa=void 0,ft=void 0,wt=!1,F?.disconnect(),F=void 0,G?.disconnect(),G=void 0,window.removeEventListener("pointermove",Ks),window.removeEventListener("blur",St.onPointerLeave),typeof window<"u"&&window.removeEventListener("resize",Oo),X&&typeof document<"u"&&document.removeEventListener("visibilitychange",Py),t?.setDelegate(ks),f?.dispose(),f=void 0,t?.dispose(),p?.dispose(),p=void 0;let A=c,j=d,q=u,Se=l;c=void 0,d=void 0,u=void 0,l=void 0,s=void 0;let Ie=()=>{j&&Ik(j),q?.dispose(),Se?.dispose()},ue=A?.destroy();ue?ue.then(Ie,Ie):Ie()}let Ys=(async()=>{let A=await Promise.resolve().then(()=>navigator.gpu?.requestAdapter()).catch(()=>{});if(r)return;let j=[],q;A&&(j=wS(A.features,e.performanceSampling===!0),q=VA(A));let Se=q?{adapter:q}:void 0,Ie;try{Ie=await H0(j.length>0?{...Se,requiredFeatures:j}:Se)}catch(ue){if(j.length===0)throw ue;Ie=await H0(Se)}if(r){Ie.dispose();return}if(l=Ie,u=ps(l,e.canvas,{autoResize:!1,dpr:_==="low"?_y:a??[1,2]}),d=Pk(l,u.size,"prism-rainbow",{debugEnvironment:e.debugPreviews,lightMeshLayout:Ro(_)}),xv(d,o),e.performanceSampling)try{let{createPrismPerformanceSampler:ue}=await Promise.resolve().then(()=>($C(),HC));if(r||!l||!d)return;p=ue({gpu:l,runtime:d})}catch(ue){Lt(ue)}if(c=_C({runtime:d,output:u,initialMode:h,initialQuality:_,onActivate:(ue,Ye)=>{let wn=je!==void 0&&je!==Ye;je=Ye,We=!0,C=-1,T=0,W=!1,qt(Ye,Ye===_?m:v),R?.resetHealth(),wn&&Fo(Ye),f?.invalidate()}}),e.debugPreviews)try{let{createPrismDebugPreviewHost:ue}=await Promise.resolve().then(()=>(cP(),dP));if(r||!l||!d||!c)return;f=ue({gpu:l,runtime:d,getPipeline:()=>c?.pipeline,invalidate:()=>{x=!0},onError:Lt}),t?.setDelegate(f.bridge)}catch(ue){Lt(ue)}window.addEventListener("pointermove",Ks,{passive:!0}),window.addEventListener("blur",St.onPointerLeave),F=typeof ResizeObserver>"u"?void 0:new ResizeObserver(Oo),F?.observe(e.canvas),e.framingElement&&F?.observe(e.framingElement),window.addEventListener("resize",Oo),Oo(),await c.ready,!r&&(s=E0(l),X&&(Re=typeof document>"u"?!0:!document.hidden,Aa=$A(e.canvas),typeof document<"u"&&document.addEventListener("visibilitychange",Py),typeof IntersectionObserver<"u"&&(G=new IntersectionObserver(ue=>{let Ye=ue[ue.length-1];!Ye||r||(Aa=Ye.isIntersecting,R?.resetHealth(),De&&nm())},{rootMargin:`${wy}px 0px`,threshold:0}),G.observe(e.canvas))),be=!0,nm())})().catch(A=>{if(!r)throw Xe(A),A});return{ready:Ys,debugBridge:t?.bridge??ks,debugSources(){return c?.debugSources()??[]},getQualityState(){return Zs()},subscribeQuality(A){return r?()=>{}:(b.add(A),()=>b.delete(A))},async setMode(A){if(!r){if(h=A,R?.resetHealth(),!c){await Ys;return}try{if(await c.setMode(A),r)return;We=!0,C=-1,R?.resetHealth(),f?.invalidate()}catch(j){if(r)return;throw Lt(j),j}}},async setQualityPreference(A){if(r)return;ky();let j=M;y=A;let q=A==="low"?"low":"high",Se=A==="auto"?"initial":"forced";g===q&&(v=Se),Bo(),await Cy(q,Se,j)},async measurePerformance(A={}){if(r)throw new Error("Cannot sample a disposed prism renderer.");await Ys;let j=p,q=c,Se=u;if(!j||!q?.pipeline||!Se)throw new Error("Prism performance sampling is disabled. Reload with ?prism-perf.");let Ie=q.pipeline.mode,ue=A.mode??Ie;ue!==Ie&&(h=ue,await q.setMode(ue));try{return await j.start({...A,mode:ue,resolution:Se.size,invalidate:()=>{We=!0}})}finally{!r&&ue!==Ie&&c&&(h=Ie,await c.setMode(Ie),We=!0,C=-1)}},setControls(A){r||(o={...A},We=!0,d&&xv(d,o),f?.invalidate())},invalidate(){We=!0,f?.invalidate()},resize:Sy,dispose:Iy}}function HA(e){let a=new URLSearchParams(e).get(UA);if(a==="1")return 1;if(a==="2")return 2}function $A(e){if(typeof window>"u")return!0;let a=e.getBoundingClientRect(),t=window.innerHeight;return!Number.isFinite(t)||!Number.isFinite(a.top)||!Number.isFinite(a.bottom)?!0:a.bottom>=-wy&&a.top<=t+wy}var Xs=me(ua());function pP({enabled:e}){let a=(0,No.useRef)(null),[t,n]=(0,No.useState)(!1);return(0,No.useEffect)(()=>{if(!e||!a.current)return;if(!navigator.gpu){n(!0);return}let r=a.current.closest("[data-hero-theme]"),i=mP({canvas:a.current,framingElement:r?.querySelector("[data-triangle-container]")??void 0,initialMode:"dark",initialQuality:"low",debugPreviews:!1,performanceSampling:!1,onError:()=>n(!0)});return i.ready.catch(()=>n(!0)),()=>{i.dispose()}},[e]),e?(0,Xs.jsxs)("div",{"data-prism-background":!0,className:"absolute inset-0 overflow-hidden",children:[(0,Xs.jsx)("canvas",{ref:a,className:"block h-full w-full touch-none","aria-hidden":"true"}),t&&(0,Xs.jsx)("p",{className:"gpu-fallback",children:"WebGPU is unavailable in this browser. The original scene source is included."})]}):null}var Ae=me(ua());function gP({canvasEnabled:e}){return(0,Ae.jsx)(S_,{children:(0,Ae.jsxs)("section",{"data-hero-theme":!0,className:"relative -mt-16 min-h-svh overflow-hidden min-[768px]:h-svh min-[768px]:max-h-[80em] min-[768px]:min-h-0",children:[(0,Ae.jsx)(pP,{enabled:e}),(0,Ae.jsx)("div",{"data-hero-overlay":!0,"data-hero-foot-fade":!0,"aria-hidden":!0,className:"pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[16%]"}),(0,Ae.jsx)("div",{"data-hero-container":!0,className:"relative z-10 mx-auto min-h-svh w-full max-w-[1448px] overflow-hidden min-[768px]:h-full min-[768px]:min-h-0",children:(0,Ae.jsxs)("div",{"data-hero-overlay":!0,className:"pointer-events-none relative z-10 grid min-h-svh grid-cols-1 grid-rows-[auto_1fr] gap-8 px-6 pb-6 pt-24 min-[768px]:absolute min-[768px]:inset-0 min-[768px]:min-h-0 min-[768px]:grid-rows-1 min-[768px]:gap-0 min-[768px]:py-[clamp(3rem,8svh,6rem)] min-[768px]:justify-items-start min-[1100px]:grid-cols-[minmax(0,26em)_minmax(0,1fr)] min-[1100px]:gap-[clamp(2rem,5vw,5rem)]",children:[(0,Ae.jsxs)("div",{className:"pointer-events-auto relative z-10 col-start-1 row-start-2 flex h-full flex-col items-center self-start justify-self-center min-[768px]:row-start-1 min-[768px]:h-auto min-[768px]:items-start min-[768px]:self-center min-[768px]:justify-self-start min-[1100px]:col-start-1 min-[1100px]:row-start-1",children:[(0,Ae.jsx)("h1",{"aria-label":"vgpu","data-hero-title":!0,className:"mb-7 aspect-[179.2/75] w-[144px] min-[768px]:mb-[1em] min-[768px]:w-[200px]",children:(0,Ae.jsx)("svg",{"aria-hidden":"true",className:"block size-full",fill:"currentColor",viewBox:"0 0 179.2 75",children:(0,Ae.jsx)(P_,{})})}),(0,Ae.jsx)("p",{className:"max-w-[10em] text-3xl text-balance text-center font-light leading-tight min-[768px]:text-left min-[768px]:text-4xl",children:"The WebGPU library, designed for agents."}),(0,Ae.jsx)("div",{className:"mt-auto w-full max-w-[28em] min-[768px]:mt-7",children:(0,Ae.jsx)(q_,{})}),(0,Ae.jsxs)("div",{hidden:!0,className:"mt-8 flex flex-wrap items-center justify-center gap-3 min-[768px]:justify-start",children:[(0,Ae.jsx)(jg,{asChild:!0,size:"lg",className:"bg-white text-black hover:bg-white/90",children:(0,Ae.jsx)(Ad,{href:"/[lang]/docs/get-started",prefetch:!1,children:"Get started"})}),(0,Ae.jsx)(jg,{asChild:!0,size:"lg",variant:"outline",className:"hero-glass-button text-white shadow-none hover:text-white",children:(0,Ae.jsx)(Ad,{href:"/[lang]/examples",prefetch:!1,children:"Explore examples"})})]})]}),(0,Ae.jsx)("div",{className:"pointer-events-none relative col-start-1 row-start-1 aspect-square w-[min(70vw,18rem)] justify-self-center min-[768px]:absolute min-[768px]:inset-0 min-[768px]:aspect-auto min-[768px]:w-auto min-[768px]:p-20 min-[1100px]:static min-[1100px]:col-start-2 min-[1100px]:row-start-1 min-[1100px]:size-full min-[1100px]:min-h-0",children:(0,Ae.jsx)("div",{"data-triangle-container":!0,"aria-hidden":"true",className:"size-full"})})]})})]})})}var Xa=me(ua());(0,hP.createRoot)(document.getElementById("root")).render((0,Xa.jsxs)(Xa.Fragment,{children:[(0,Xa.jsxs)("nav",{className:"preview-nav",children:[(0,Xa.jsxs)("span",{children:["\u25B2 ",(0,Xa.jsx)("i",{children:"/"})," vgpu"]}),(0,Xa.jsxs)("div",{children:[(0,Xa.jsx)("a",{href:"https://vgpu.sh/docs",target:"_blank",rel:"noreferrer",children:"Docs"}),(0,Xa.jsx)("a",{href:"https://vgpu.sh/examples",target:"_blank",rel:"noreferrer",children:"Examples"})]}),(0,Xa.jsx)("a",{className:"github",href:"https://github.com/vercel-labs/vgpu",target:"_blank",rel:"noreferrer",children:"GitHub \u2197"})]}),(0,Xa.jsx)(gP,{canvasEnabled:!0})]}));})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs:
lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs:
lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide-react/dist/esm/context.mjs:
lucide-react/dist/esm/Icon.mjs:
lucide-react/dist/esm/createLucideIcon.mjs:
lucide-react/dist/esm/icons/check.mjs:
lucide-react/dist/esm/icons/copy.mjs:
lucide-react/dist/esm/lucide-react.mjs:
  (**
   * @license lucide-react v1.71.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
