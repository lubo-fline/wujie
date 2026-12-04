function K2(e,n){for(var t=0;t<n.length;t++){const r=n[t];if(typeof r!="string"&&!Array.isArray(r)){for(const i in r)if(i!=="default"&&!(i in e)){const s=Object.getOwnPropertyDescriptor(r,i);s&&Object.defineProperty(e,i,s.get?s:{enumerable:!0,get:()=>r[i]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();function td(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var I0={exports:{}},Fo={},M0={exports:{}},te={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Js=Symbol.for("react.element"),Y2=Symbol.for("react.portal"),Q2=Symbol.for("react.fragment"),X2=Symbol.for("react.strict_mode"),Z2=Symbol.for("react.profiler"),eb=Symbol.for("react.provider"),nb=Symbol.for("react.context"),tb=Symbol.for("react.forward_ref"),rb=Symbol.for("react.suspense"),ib=Symbol.for("react.memo"),sb=Symbol.for("react.lazy"),Hf=Symbol.iterator;function ab(e){return e===null||typeof e!="object"?null:(e=Hf&&e[Hf]||e["@@iterator"],typeof e=="function"?e:null)}var D0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},N0=Object.assign,R0={};function Mi(e,n,t){this.props=e,this.context=n,this.refs=R0,this.updater=t||D0}Mi.prototype.isReactComponent={};Mi.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Mi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function L0(){}L0.prototype=Mi.prototype;function rd(e,n,t){this.props=e,this.context=n,this.refs=R0,this.updater=t||D0}var id=rd.prototype=new L0;id.constructor=rd;N0(id,Mi.prototype);id.isPureReactComponent=!0;var zf=Array.isArray,O0=Object.prototype.hasOwnProperty,sd={current:null},_0={key:!0,ref:!0,__self:!0,__source:!0};function B0(e,n,t){var r,i={},s=null,a=null;if(n!=null)for(r in n.ref!==void 0&&(a=n.ref),n.key!==void 0&&(s=""+n.key),n)O0.call(n,r)&&!_0.hasOwnProperty(r)&&(i[r]=n[r]);var o=arguments.length-2;if(o===1)i.children=t;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];i.children=l}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return{$$typeof:Js,type:e,key:s,ref:a,props:i,_owner:sd.current}}function ob(e,n){return{$$typeof:Js,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function ad(e){return typeof e=="object"&&e!==null&&e.$$typeof===Js}function lb(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var $f=/\/+/g;function jl(e,n){return typeof e=="object"&&e!==null&&e.key!=null?lb(""+e.key):n.toString(36)}function Na(e,n,t,r,i){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case Js:case Y2:a=!0}}if(a)return a=e,i=i(a),e=r===""?"."+jl(a,0):r,zf(i)?(t="",e!=null&&(t=e.replace($f,"$&/")+"/"),Na(i,n,t,"",function(u){return u})):i!=null&&(ad(i)&&(i=ob(i,t+(!i.key||a&&a.key===i.key?"":(""+i.key).replace($f,"$&/")+"/")+e)),n.push(i)),1;if(a=0,r=r===""?".":r+":",zf(e))for(var o=0;o<e.length;o++){s=e[o];var l=r+jl(s,o);a+=Na(s,n,t,l,i)}else if(l=ab(e),typeof l=="function")for(e=l.call(e),o=0;!(s=e.next()).done;)s=s.value,l=r+jl(s,o++),a+=Na(s,n,t,l,i);else if(s==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return a}function ta(e,n,t){if(e==null)return e;var r=[],i=0;return Na(e,r,"","",function(s){return n.call(t,s,i++)}),r}function cb(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var sn={current:null},Ra={transition:null},ub={ReactCurrentDispatcher:sn,ReactCurrentBatchConfig:Ra,ReactCurrentOwner:sd};function U0(){throw Error("act(...) is not supported in production builds of React.")}te.Children={map:ta,forEach:function(e,n,t){ta(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return ta(e,function(){n++}),n},toArray:function(e){return ta(e,function(n){return n})||[]},only:function(e){if(!ad(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};te.Component=Mi;te.Fragment=Q2;te.Profiler=Z2;te.PureComponent=rd;te.StrictMode=X2;te.Suspense=rb;te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ub;te.act=U0;te.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=N0({},e.props),i=e.key,s=e.ref,a=e._owner;if(n!=null){if(n.ref!==void 0&&(s=n.ref,a=sd.current),n.key!==void 0&&(i=""+n.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(l in n)O0.call(n,l)&&!_0.hasOwnProperty(l)&&(r[l]=n[l]===void 0&&o!==void 0?o[l]:n[l])}var l=arguments.length-2;if(l===1)r.children=t;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];r.children=o}return{$$typeof:Js,type:e.type,key:i,ref:s,props:r,_owner:a}};te.createContext=function(e){return e={$$typeof:nb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:eb,_context:e},e.Consumer=e};te.createElement=B0;te.createFactory=function(e){var n=B0.bind(null,e);return n.type=e,n};te.createRef=function(){return{current:null}};te.forwardRef=function(e){return{$$typeof:tb,render:e}};te.isValidElement=ad;te.lazy=function(e){return{$$typeof:sb,_payload:{_status:-1,_result:e},_init:cb}};te.memo=function(e,n){return{$$typeof:ib,type:e,compare:n===void 0?null:n}};te.startTransition=function(e){var n=Ra.transition;Ra.transition={};try{e()}finally{Ra.transition=n}};te.unstable_act=U0;te.useCallback=function(e,n){return sn.current.useCallback(e,n)};te.useContext=function(e){return sn.current.useContext(e)};te.useDebugValue=function(){};te.useDeferredValue=function(e){return sn.current.useDeferredValue(e)};te.useEffect=function(e,n){return sn.current.useEffect(e,n)};te.useId=function(){return sn.current.useId()};te.useImperativeHandle=function(e,n,t){return sn.current.useImperativeHandle(e,n,t)};te.useInsertionEffect=function(e,n){return sn.current.useInsertionEffect(e,n)};te.useLayoutEffect=function(e,n){return sn.current.useLayoutEffect(e,n)};te.useMemo=function(e,n){return sn.current.useMemo(e,n)};te.useReducer=function(e,n,t){return sn.current.useReducer(e,n,t)};te.useRef=function(e){return sn.current.useRef(e)};te.useState=function(e){return sn.current.useState(e)};te.useSyncExternalStore=function(e,n,t){return sn.current.useSyncExternalStore(e,n,t)};te.useTransition=function(){return sn.current.useTransition()};te.version="18.3.1";M0.exports=te;var w=M0.exports;const La=td(w),db=K2({__proto__:null,default:La},[w]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fb=w,hb=Symbol.for("react.element"),pb=Symbol.for("react.fragment"),mb=Object.prototype.hasOwnProperty,gb=fb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,vb={key:!0,ref:!0,__self:!0,__source:!0};function V0(e,n,t){var r,i={},s=null,a=null;t!==void 0&&(s=""+t),n.key!==void 0&&(s=""+n.key),n.ref!==void 0&&(a=n.ref);for(r in n)mb.call(n,r)&&!vb.hasOwnProperty(r)&&(i[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)i[r]===void 0&&(i[r]=n[r]);return{$$typeof:hb,type:e,key:s,ref:a,props:i,_owner:gb.current}}Fo.Fragment=pb;Fo.jsx=V0;Fo.jsxs=V0;I0.exports=Fo;var c=I0.exports,W0={exports:{}},kn={},F0={exports:{}},G0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(A,L){var B=A.length;A.push(L);e:for(;0<B;){var K=B-1>>>1,ee=A[K];if(0<i(ee,L))A[K]=L,A[B]=ee,B=K;else break e}}function t(A){return A.length===0?null:A[0]}function r(A){if(A.length===0)return null;var L=A[0],B=A.pop();if(B!==L){A[0]=B;e:for(var K=0,ee=A.length,re=ee>>>1;K<re;){var Le=2*(K+1)-1,pn=A[Le],D=Le+1,_=A[D];if(0>i(pn,B))D<ee&&0>i(_,pn)?(A[K]=_,A[D]=B,K=D):(A[K]=pn,A[Le]=B,K=Le);else if(D<ee&&0>i(_,B))A[K]=_,A[D]=B,K=D;else break e}}return L}function i(A,L){var B=A.sortIndex-L.sortIndex;return B!==0?B:A.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();e.unstable_now=function(){return a.now()-o}}var l=[],u=[],d=1,f=null,h=3,m=!1,g=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(A){for(var L=t(u);L!==null;){if(L.callback===null)r(u);else if(L.startTime<=A)r(u),L.sortIndex=L.expirationTime,n(l,L);else break;L=t(u)}}function S(A){if(y=!1,x(A),!g)if(t(l)!==null)g=!0,Q(j);else{var L=t(u);L!==null&&O(S,L.startTime-A)}}function j(A,L){g=!1,y&&(y=!1,p(k),k=-1),m=!0;var B=h;try{for(x(L),f=t(l);f!==null&&(!(f.expirationTime>L)||A&&!R());){var K=f.callback;if(typeof K=="function"){f.callback=null,h=f.priorityLevel;var ee=K(f.expirationTime<=L);L=e.unstable_now(),typeof ee=="function"?f.callback=ee:f===t(l)&&r(l),x(L)}else r(l);f=t(l)}if(f!==null)var re=!0;else{var Le=t(u);Le!==null&&O(S,Le.startTime-L),re=!1}return re}finally{f=null,h=B,m=!1}}var E=!1,C=null,k=-1,T=5,P=-1;function R(){return!(e.unstable_now()-P<T)}function F(){if(C!==null){var A=e.unstable_now();P=A;var L=!0;try{L=C(!0,A)}finally{L?z():(E=!1,C=null)}}else E=!1}var z;if(typeof b=="function")z=function(){b(F)};else if(typeof MessageChannel<"u"){var G=new MessageChannel,U=G.port2;G.port1.onmessage=F,z=function(){U.postMessage(null)}}else z=function(){v(F,0)};function Q(A){C=A,E||(E=!0,z())}function O(A,L){k=v(function(){A(e.unstable_now())},L)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){g||m||(g=!0,Q(j))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return t(l)},e.unstable_next=function(A){switch(h){case 1:case 2:case 3:var L=3;break;default:L=h}var B=h;h=L;try{return A()}finally{h=B}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,L){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var B=h;h=A;try{return L()}finally{h=B}},e.unstable_scheduleCallback=function(A,L,B){var K=e.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?K+B:K):B=K,A){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=B+ee,A={id:d++,callback:L,priorityLevel:A,startTime:B,expirationTime:ee,sortIndex:-1},B>K?(A.sortIndex=B,n(u,A),t(l)===null&&A===t(u)&&(y?(p(k),k=-1):y=!0,O(S,B-K))):(A.sortIndex=ee,n(l,A),g||m||(g=!0,Q(j))),A},e.unstable_shouldYield=R,e.unstable_wrapCallback=function(A){var L=h;return function(){var B=h;h=L;try{return A.apply(this,arguments)}finally{h=B}}}})(G0);F0.exports=G0;var yb=F0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bb=w,wn=yb;function N(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var H0=new Set,ys={};function Nr(e,n){vi(e,n),vi(e+"Capture",n)}function vi(e,n){for(ys[e]=n,e=0;e<n.length;e++)H0.add(n[e])}var yt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ec=Object.prototype.hasOwnProperty,xb=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Jf={},qf={};function Sb(e){return Ec.call(qf,e)?!0:Ec.call(Jf,e)?!1:xb.test(e)?qf[e]=!0:(Jf[e]=!0,!1)}function wb(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function jb(e,n,t,r){if(n===null||typeof n>"u"||wb(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function an(e,n,t,r,i,s,a){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=s,this.removeEmptyString=a}var Ge={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ge[e]=new an(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];Ge[n]=new an(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ge[e]=new an(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ge[e]=new an(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ge[e]=new an(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ge[e]=new an(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ge[e]=new an(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ge[e]=new an(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ge[e]=new an(e,5,!1,e.toLowerCase(),null,!1,!1)});var od=/[\-:]([a-z])/g;function ld(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(od,ld);Ge[n]=new an(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(od,ld);Ge[n]=new an(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(od,ld);Ge[n]=new an(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ge[e]=new an(e,1,!1,e.toLowerCase(),null,!1,!1)});Ge.xlinkHref=new an("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ge[e]=new an(e,1,!1,e.toLowerCase(),null,!0,!0)});function cd(e,n,t,r){var i=Ge.hasOwnProperty(n)?Ge[n]:null;(i!==null?i.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(jb(n,t,i,r)&&(t=null),r||i===null?Sb(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):i.mustUseProperty?e[i.propertyName]=t===null?i.type===3?!1:"":t:(n=i.attributeName,r=i.attributeNamespace,t===null?e.removeAttribute(n):(i=i.type,t=i===3||i===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var kt=bb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ra=Symbol.for("react.element"),zr=Symbol.for("react.portal"),$r=Symbol.for("react.fragment"),ud=Symbol.for("react.strict_mode"),Cc=Symbol.for("react.profiler"),z0=Symbol.for("react.provider"),$0=Symbol.for("react.context"),dd=Symbol.for("react.forward_ref"),Tc=Symbol.for("react.suspense"),Pc=Symbol.for("react.suspense_list"),fd=Symbol.for("react.memo"),Nt=Symbol.for("react.lazy"),J0=Symbol.for("react.offscreen"),Kf=Symbol.iterator;function Bi(e){return e===null||typeof e!="object"?null:(e=Kf&&e[Kf]||e["@@iterator"],typeof e=="function"?e:null)}var we=Object.assign,kl;function qi(e){if(kl===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);kl=n&&n[1]||""}return`
`+kl+e}var El=!1;function Cl(e,n){if(!e||El)return"";El=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(u){var r=u}Reflect.construct(e,[],n)}else{try{n.call()}catch(u){r=u}e.call(n.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var i=u.stack.split(`
`),s=r.stack.split(`
`),a=i.length-1,o=s.length-1;1<=a&&0<=o&&i[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(i[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||i[a]!==s[o]){var l=`
`+i[a].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=a&&0<=o);break}}}finally{El=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?qi(e):""}function kb(e){switch(e.tag){case 5:return qi(e.type);case 16:return qi("Lazy");case 13:return qi("Suspense");case 19:return qi("SuspenseList");case 0:case 2:case 15:return e=Cl(e.type,!1),e;case 11:return e=Cl(e.type.render,!1),e;case 1:return e=Cl(e.type,!0),e;default:return""}}function Ac(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case $r:return"Fragment";case zr:return"Portal";case Cc:return"Profiler";case ud:return"StrictMode";case Tc:return"Suspense";case Pc:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case $0:return(e.displayName||"Context")+".Consumer";case z0:return(e._context.displayName||"Context")+".Provider";case dd:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case fd:return n=e.displayName||null,n!==null?n:Ac(e.type)||"Memo";case Nt:n=e._payload,e=e._init;try{return Ac(e(n))}catch{}}return null}function Eb(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ac(n);case 8:return n===ud?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Yt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function q0(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Cb(e){var n=q0(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,s=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return i.call(this)},set:function(a){r=""+a,s.call(this,a)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ia(e){e._valueTracker||(e._valueTracker=Cb(e))}function K0(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=q0(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Xa(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ic(e,n){var t=n.checked;return we({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Yf(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Yt(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Y0(e,n){n=n.checked,n!=null&&cd(e,"checked",n,!1)}function Mc(e,n){Y0(e,n);var t=Yt(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Dc(e,n.type,t):n.hasOwnProperty("defaultValue")&&Dc(e,n.type,Yt(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Qf(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Dc(e,n,t){(n!=="number"||Xa(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Ki=Array.isArray;function di(e,n,t,r){if(e=e.options,n){n={};for(var i=0;i<t.length;i++)n["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=n.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Yt(t),n=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}n!==null||e[i].disabled||(n=e[i])}n!==null&&(n.selected=!0)}}function Nc(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(N(91));return we({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Xf(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(N(92));if(Ki(t)){if(1<t.length)throw Error(N(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Yt(t)}}function Q0(e,n){var t=Yt(n.value),r=Yt(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Zf(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function X0(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Rc(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?X0(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var sa,Z0=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,i){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,i)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(sa=sa||document.createElement("div"),sa.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=sa.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function bs(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var is={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Tb=["Webkit","ms","Moz","O"];Object.keys(is).forEach(function(e){Tb.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),is[n]=is[e]})});function eg(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||is.hasOwnProperty(e)&&is[e]?(""+n).trim():n+"px"}function ng(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,i=eg(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,i):e[t]=i}}var Pb=we({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Lc(e,n){if(n){if(Pb[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(N(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(N(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(N(61))}if(n.style!=null&&typeof n.style!="object")throw Error(N(62))}}function Oc(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _c=null;function hd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Bc=null,fi=null,hi=null;function eh(e){if(e=Ys(e)){if(typeof Bc!="function")throw Error(N(280));var n=e.stateNode;n&&(n=Jo(n),Bc(e.stateNode,e.type,n))}}function tg(e){fi?hi?hi.push(e):hi=[e]:fi=e}function rg(){if(fi){var e=fi,n=hi;if(hi=fi=null,eh(e),n)for(e=0;e<n.length;e++)eh(n[e])}}function ig(e,n){return e(n)}function sg(){}var Tl=!1;function ag(e,n,t){if(Tl)return e(n,t);Tl=!0;try{return ig(e,n,t)}finally{Tl=!1,(fi!==null||hi!==null)&&(sg(),rg())}}function xs(e,n){var t=e.stateNode;if(t===null)return null;var r=Jo(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(N(231,n,typeof t));return t}var Uc=!1;if(yt)try{var Ui={};Object.defineProperty(Ui,"passive",{get:function(){Uc=!0}}),window.addEventListener("test",Ui,Ui),window.removeEventListener("test",Ui,Ui)}catch{Uc=!1}function Ab(e,n,t,r,i,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{n.apply(t,u)}catch(d){this.onError(d)}}var ss=!1,Za=null,eo=!1,Vc=null,Ib={onError:function(e){ss=!0,Za=e}};function Mb(e,n,t,r,i,s,a,o,l){ss=!1,Za=null,Ab.apply(Ib,arguments)}function Db(e,n,t,r,i,s,a,o,l){if(Mb.apply(this,arguments),ss){if(ss){var u=Za;ss=!1,Za=null}else throw Error(N(198));eo||(eo=!0,Vc=u)}}function Rr(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function og(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function nh(e){if(Rr(e)!==e)throw Error(N(188))}function Nb(e){var n=e.alternate;if(!n){if(n=Rr(e),n===null)throw Error(N(188));return n!==e?null:e}for(var t=e,r=n;;){var i=t.return;if(i===null)break;var s=i.alternate;if(s===null){if(r=i.return,r!==null){t=r;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===t)return nh(i),e;if(s===r)return nh(i),n;s=s.sibling}throw Error(N(188))}if(t.return!==r.return)t=i,r=s;else{for(var a=!1,o=i.child;o;){if(o===t){a=!0,t=i,r=s;break}if(o===r){a=!0,r=i,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,r=i;break}if(o===r){a=!0,r=s,t=i;break}o=o.sibling}if(!a)throw Error(N(189))}}if(t.alternate!==r)throw Error(N(190))}if(t.tag!==3)throw Error(N(188));return t.stateNode.current===t?e:n}function lg(e){return e=Nb(e),e!==null?cg(e):null}function cg(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=cg(e);if(n!==null)return n;e=e.sibling}return null}var ug=wn.unstable_scheduleCallback,th=wn.unstable_cancelCallback,Rb=wn.unstable_shouldYield,Lb=wn.unstable_requestPaint,Pe=wn.unstable_now,Ob=wn.unstable_getCurrentPriorityLevel,pd=wn.unstable_ImmediatePriority,dg=wn.unstable_UserBlockingPriority,no=wn.unstable_NormalPriority,_b=wn.unstable_LowPriority,fg=wn.unstable_IdlePriority,Go=null,nt=null;function Bb(e){if(nt&&typeof nt.onCommitFiberRoot=="function")try{nt.onCommitFiberRoot(Go,e,void 0,(e.current.flags&128)===128)}catch{}}var Hn=Math.clz32?Math.clz32:Wb,Ub=Math.log,Vb=Math.LN2;function Wb(e){return e>>>=0,e===0?32:31-(Ub(e)/Vb|0)|0}var aa=64,oa=4194304;function Yi(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function to(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,i=e.suspendedLanes,s=e.pingedLanes,a=t&268435455;if(a!==0){var o=a&~i;o!==0?r=Yi(o):(s&=a,s!==0&&(r=Yi(s)))}else a=t&~i,a!==0?r=Yi(a):s!==0&&(r=Yi(s));if(r===0)return 0;if(n!==0&&n!==r&&!(n&i)&&(i=r&-r,s=n&-n,i>=s||i===16&&(s&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-Hn(n),i=1<<t,r|=e[t],n&=~i;return r}function Fb(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Gb(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,s=e.pendingLanes;0<s;){var a=31-Hn(s),o=1<<a,l=i[a];l===-1?(!(o&t)||o&r)&&(i[a]=Fb(o,n)):l<=n&&(e.expiredLanes|=o),s&=~o}}function Wc(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function hg(){var e=aa;return aa<<=1,!(aa&4194240)&&(aa=64),e}function Pl(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function qs(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Hn(n),e[n]=t}function Hb(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var i=31-Hn(t),s=1<<i;n[i]=0,r[i]=-1,e[i]=-1,t&=~s}}function md(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-Hn(t),i=1<<r;i&n|e[r]&n&&(e[r]|=n),t&=~i}}var oe=0;function pg(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var mg,gd,gg,vg,yg,Fc=!1,la=[],Vt=null,Wt=null,Ft=null,Ss=new Map,ws=new Map,Lt=[],zb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function rh(e,n){switch(e){case"focusin":case"focusout":Vt=null;break;case"dragenter":case"dragleave":Wt=null;break;case"mouseover":case"mouseout":Ft=null;break;case"pointerover":case"pointerout":Ss.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ws.delete(n.pointerId)}}function Vi(e,n,t,r,i,s){return e===null||e.nativeEvent!==s?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:s,targetContainers:[i]},n!==null&&(n=Ys(n),n!==null&&gd(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,i!==null&&n.indexOf(i)===-1&&n.push(i),e)}function $b(e,n,t,r,i){switch(n){case"focusin":return Vt=Vi(Vt,e,n,t,r,i),!0;case"dragenter":return Wt=Vi(Wt,e,n,t,r,i),!0;case"mouseover":return Ft=Vi(Ft,e,n,t,r,i),!0;case"pointerover":var s=i.pointerId;return Ss.set(s,Vi(Ss.get(s)||null,e,n,t,r,i)),!0;case"gotpointercapture":return s=i.pointerId,ws.set(s,Vi(ws.get(s)||null,e,n,t,r,i)),!0}return!1}function bg(e){var n=pr(e.target);if(n!==null){var t=Rr(n);if(t!==null){if(n=t.tag,n===13){if(n=og(t),n!==null){e.blockedOn=n,yg(e.priority,function(){gg(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Oa(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Gc(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);_c=r,t.target.dispatchEvent(r),_c=null}else return n=Ys(t),n!==null&&gd(n),e.blockedOn=t,!1;n.shift()}return!0}function ih(e,n,t){Oa(e)&&t.delete(n)}function Jb(){Fc=!1,Vt!==null&&Oa(Vt)&&(Vt=null),Wt!==null&&Oa(Wt)&&(Wt=null),Ft!==null&&Oa(Ft)&&(Ft=null),Ss.forEach(ih),ws.forEach(ih)}function Wi(e,n){e.blockedOn===n&&(e.blockedOn=null,Fc||(Fc=!0,wn.unstable_scheduleCallback(wn.unstable_NormalPriority,Jb)))}function js(e){function n(i){return Wi(i,e)}if(0<la.length){Wi(la[0],e);for(var t=1;t<la.length;t++){var r=la[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Vt!==null&&Wi(Vt,e),Wt!==null&&Wi(Wt,e),Ft!==null&&Wi(Ft,e),Ss.forEach(n),ws.forEach(n),t=0;t<Lt.length;t++)r=Lt[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<Lt.length&&(t=Lt[0],t.blockedOn===null);)bg(t),t.blockedOn===null&&Lt.shift()}var pi=kt.ReactCurrentBatchConfig,ro=!0;function qb(e,n,t,r){var i=oe,s=pi.transition;pi.transition=null;try{oe=1,vd(e,n,t,r)}finally{oe=i,pi.transition=s}}function Kb(e,n,t,r){var i=oe,s=pi.transition;pi.transition=null;try{oe=4,vd(e,n,t,r)}finally{oe=i,pi.transition=s}}function vd(e,n,t,r){if(ro){var i=Gc(e,n,t,r);if(i===null)Bl(e,n,r,io,t),rh(e,r);else if($b(i,e,n,t,r))r.stopPropagation();else if(rh(e,r),n&4&&-1<zb.indexOf(e)){for(;i!==null;){var s=Ys(i);if(s!==null&&mg(s),s=Gc(e,n,t,r),s===null&&Bl(e,n,r,io,t),s===i)break;i=s}i!==null&&r.stopPropagation()}else Bl(e,n,r,null,t)}}var io=null;function Gc(e,n,t,r){if(io=null,e=hd(r),e=pr(e),e!==null)if(n=Rr(e),n===null)e=null;else if(t=n.tag,t===13){if(e=og(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return io=e,null}function xg(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ob()){case pd:return 1;case dg:return 4;case no:case _b:return 16;case fg:return 536870912;default:return 16}default:return 16}}var _t=null,yd=null,_a=null;function Sg(){if(_a)return _a;var e,n=yd,t=n.length,r,i="value"in _t?_t.value:_t.textContent,s=i.length;for(e=0;e<t&&n[e]===i[e];e++);var a=t-e;for(r=1;r<=a&&n[t-r]===i[s-r];r++);return _a=i.slice(e,1<r?1-r:void 0)}function Ba(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ca(){return!0}function sh(){return!1}function En(e){function n(t,r,i,s,a){this._reactName=t,this._targetInst=i,this.type=r,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ca:sh,this.isPropagationStopped=sh,this}return we(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ca)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ca)},persist:function(){},isPersistent:ca}),n}var Di={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bd=En(Di),Ks=we({},Di,{view:0,detail:0}),Yb=En(Ks),Al,Il,Fi,Ho=we({},Ks,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Fi&&(Fi&&e.type==="mousemove"?(Al=e.screenX-Fi.screenX,Il=e.screenY-Fi.screenY):Il=Al=0,Fi=e),Al)},movementY:function(e){return"movementY"in e?e.movementY:Il}}),ah=En(Ho),Qb=we({},Ho,{dataTransfer:0}),Xb=En(Qb),Zb=we({},Ks,{relatedTarget:0}),Ml=En(Zb),e4=we({},Di,{animationName:0,elapsedTime:0,pseudoElement:0}),n4=En(e4),t4=we({},Di,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),r4=En(t4),i4=we({},Di,{data:0}),oh=En(i4),s4={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},a4={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},o4={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function l4(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=o4[e])?!!n[e]:!1}function xd(){return l4}var c4=we({},Ks,{key:function(e){if(e.key){var n=s4[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ba(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?a4[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xd,charCode:function(e){return e.type==="keypress"?Ba(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ba(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),u4=En(c4),d4=we({},Ho,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lh=En(d4),f4=we({},Ks,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xd}),h4=En(f4),p4=we({},Di,{propertyName:0,elapsedTime:0,pseudoElement:0}),m4=En(p4),g4=we({},Ho,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),v4=En(g4),y4=[9,13,27,32],Sd=yt&&"CompositionEvent"in window,as=null;yt&&"documentMode"in document&&(as=document.documentMode);var b4=yt&&"TextEvent"in window&&!as,wg=yt&&(!Sd||as&&8<as&&11>=as),ch=" ",uh=!1;function jg(e,n){switch(e){case"keyup":return y4.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function kg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Jr=!1;function x4(e,n){switch(e){case"compositionend":return kg(n);case"keypress":return n.which!==32?null:(uh=!0,ch);case"textInput":return e=n.data,e===ch&&uh?null:e;default:return null}}function S4(e,n){if(Jr)return e==="compositionend"||!Sd&&jg(e,n)?(e=Sg(),_a=yd=_t=null,Jr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return wg&&n.locale!=="ko"?null:n.data;default:return null}}var w4={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!w4[e.type]:n==="textarea"}function Eg(e,n,t,r){tg(r),n=so(n,"onChange"),0<n.length&&(t=new bd("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var os=null,ks=null;function j4(e){Og(e,0)}function zo(e){var n=Yr(e);if(K0(n))return e}function k4(e,n){if(e==="change")return n}var Cg=!1;if(yt){var Dl;if(yt){var Nl="oninput"in document;if(!Nl){var fh=document.createElement("div");fh.setAttribute("oninput","return;"),Nl=typeof fh.oninput=="function"}Dl=Nl}else Dl=!1;Cg=Dl&&(!document.documentMode||9<document.documentMode)}function hh(){os&&(os.detachEvent("onpropertychange",Tg),ks=os=null)}function Tg(e){if(e.propertyName==="value"&&zo(ks)){var n=[];Eg(n,ks,e,hd(e)),ag(j4,n)}}function E4(e,n,t){e==="focusin"?(hh(),os=n,ks=t,os.attachEvent("onpropertychange",Tg)):e==="focusout"&&hh()}function C4(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return zo(ks)}function T4(e,n){if(e==="click")return zo(n)}function P4(e,n){if(e==="input"||e==="change")return zo(n)}function A4(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var $n=typeof Object.is=="function"?Object.is:A4;function Es(e,n){if($n(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var i=t[r];if(!Ec.call(n,i)||!$n(e[i],n[i]))return!1}return!0}function ph(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function mh(e,n){var t=ph(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=ph(t)}}function Pg(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Pg(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Ag(){for(var e=window,n=Xa();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Xa(e.document)}return n}function wd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function I4(e){var n=Ag(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Pg(t.ownerDocument.documentElement,t)){if(r!==null&&wd(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var i=t.textContent.length,s=Math.min(r.start,i);r=r.end===void 0?s:Math.min(r.end,i),!e.extend&&s>r&&(i=r,r=s,s=i),i=mh(t,s);var a=mh(t,r);i&&a&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(n=n.createRange(),n.setStart(i.node,i.offset),e.removeAllRanges(),s>r?(e.addRange(n),e.extend(a.node,a.offset)):(n.setEnd(a.node,a.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var M4=yt&&"documentMode"in document&&11>=document.documentMode,qr=null,Hc=null,ls=null,zc=!1;function gh(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;zc||qr==null||qr!==Xa(r)||(r=qr,"selectionStart"in r&&wd(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ls&&Es(ls,r)||(ls=r,r=so(Hc,"onSelect"),0<r.length&&(n=new bd("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=qr)))}function ua(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Kr={animationend:ua("Animation","AnimationEnd"),animationiteration:ua("Animation","AnimationIteration"),animationstart:ua("Animation","AnimationStart"),transitionend:ua("Transition","TransitionEnd")},Rl={},Ig={};yt&&(Ig=document.createElement("div").style,"AnimationEvent"in window||(delete Kr.animationend.animation,delete Kr.animationiteration.animation,delete Kr.animationstart.animation),"TransitionEvent"in window||delete Kr.transitionend.transition);function $o(e){if(Rl[e])return Rl[e];if(!Kr[e])return e;var n=Kr[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Ig)return Rl[e]=n[t];return e}var Mg=$o("animationend"),Dg=$o("animationiteration"),Ng=$o("animationstart"),Rg=$o("transitionend"),Lg=new Map,vh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function nr(e,n){Lg.set(e,n),Nr(n,[e])}for(var Ll=0;Ll<vh.length;Ll++){var Ol=vh[Ll],D4=Ol.toLowerCase(),N4=Ol[0].toUpperCase()+Ol.slice(1);nr(D4,"on"+N4)}nr(Mg,"onAnimationEnd");nr(Dg,"onAnimationIteration");nr(Ng,"onAnimationStart");nr("dblclick","onDoubleClick");nr("focusin","onFocus");nr("focusout","onBlur");nr(Rg,"onTransitionEnd");vi("onMouseEnter",["mouseout","mouseover"]);vi("onMouseLeave",["mouseout","mouseover"]);vi("onPointerEnter",["pointerout","pointerover"]);vi("onPointerLeave",["pointerout","pointerover"]);Nr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Nr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Nr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Nr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Nr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Nr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),R4=new Set("cancel close invalid load scroll toggle".split(" ").concat(Qi));function yh(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Db(r,n,void 0,e),e.currentTarget=null}function Og(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],i=r.event;r=r.listeners;e:{var s=void 0;if(n)for(var a=r.length-1;0<=a;a--){var o=r[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;yh(i,o,u),s=l}else for(a=0;a<r.length;a++){if(o=r[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;yh(i,o,u),s=l}}}if(eo)throw e=Vc,eo=!1,Vc=null,e}function fe(e,n){var t=n[Yc];t===void 0&&(t=n[Yc]=new Set);var r=e+"__bubble";t.has(r)||(_g(n,e,2,!1),t.add(r))}function _l(e,n,t){var r=0;n&&(r|=4),_g(t,e,r,n)}var da="_reactListening"+Math.random().toString(36).slice(2);function Cs(e){if(!e[da]){e[da]=!0,H0.forEach(function(t){t!=="selectionchange"&&(R4.has(t)||_l(t,!1,e),_l(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[da]||(n[da]=!0,_l("selectionchange",!1,n))}}function _g(e,n,t,r){switch(xg(n)){case 1:var i=qb;break;case 4:i=Kb;break;default:i=vd}t=i.bind(null,n,t,e),i=void 0,!Uc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(n,t,{capture:!0,passive:i}):e.addEventListener(n,t,!0):i!==void 0?e.addEventListener(n,t,{passive:i}):e.addEventListener(n,t,!1)}function Bl(e,n,t,r,i){var s=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var o=r.stateNode.containerInfo;if(o===i||o.nodeType===8&&o.parentNode===i)break;if(a===4)for(a=r.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===i||l.nodeType===8&&l.parentNode===i))return;a=a.return}for(;o!==null;){if(a=pr(o),a===null)return;if(l=a.tag,l===5||l===6){r=s=a;continue e}o=o.parentNode}}r=r.return}ag(function(){var u=s,d=hd(t),f=[];e:{var h=Lg.get(e);if(h!==void 0){var m=bd,g=e;switch(e){case"keypress":if(Ba(t)===0)break e;case"keydown":case"keyup":m=u4;break;case"focusin":g="focus",m=Ml;break;case"focusout":g="blur",m=Ml;break;case"beforeblur":case"afterblur":m=Ml;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=ah;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Xb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=h4;break;case Mg:case Dg:case Ng:m=n4;break;case Rg:m=m4;break;case"scroll":m=Yb;break;case"wheel":m=v4;break;case"copy":case"cut":case"paste":m=r4;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=lh}var y=(n&4)!==0,v=!y&&e==="scroll",p=y?h!==null?h+"Capture":null:h;y=[];for(var b=u,x;b!==null;){x=b;var S=x.stateNode;if(x.tag===5&&S!==null&&(x=S,p!==null&&(S=xs(b,p),S!=null&&y.push(Ts(b,S,x)))),v)break;b=b.return}0<y.length&&(h=new m(h,g,null,t,d),f.push({event:h,listeners:y}))}}if(!(n&7)){e:{if(h=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",h&&t!==_c&&(g=t.relatedTarget||t.fromElement)&&(pr(g)||g[bt]))break e;if((m||h)&&(h=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,m?(g=t.relatedTarget||t.toElement,m=u,g=g?pr(g):null,g!==null&&(v=Rr(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(m=null,g=u),m!==g)){if(y=ah,S="onMouseLeave",p="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(y=lh,S="onPointerLeave",p="onPointerEnter",b="pointer"),v=m==null?h:Yr(m),x=g==null?h:Yr(g),h=new y(S,b+"leave",m,t,d),h.target=v,h.relatedTarget=x,S=null,pr(d)===u&&(y=new y(p,b+"enter",g,t,d),y.target=x,y.relatedTarget=v,S=y),v=S,m&&g)n:{for(y=m,p=g,b=0,x=y;x;x=Ur(x))b++;for(x=0,S=p;S;S=Ur(S))x++;for(;0<b-x;)y=Ur(y),b--;for(;0<x-b;)p=Ur(p),x--;for(;b--;){if(y===p||p!==null&&y===p.alternate)break n;y=Ur(y),p=Ur(p)}y=null}else y=null;m!==null&&bh(f,h,m,y,!1),g!==null&&v!==null&&bh(f,v,g,y,!0)}}e:{if(h=u?Yr(u):window,m=h.nodeName&&h.nodeName.toLowerCase(),m==="select"||m==="input"&&h.type==="file")var j=k4;else if(dh(h))if(Cg)j=P4;else{j=C4;var E=E4}else(m=h.nodeName)&&m.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(j=T4);if(j&&(j=j(e,u))){Eg(f,j,t,d);break e}E&&E(e,h,u),e==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&Dc(h,"number",h.value)}switch(E=u?Yr(u):window,e){case"focusin":(dh(E)||E.contentEditable==="true")&&(qr=E,Hc=u,ls=null);break;case"focusout":ls=Hc=qr=null;break;case"mousedown":zc=!0;break;case"contextmenu":case"mouseup":case"dragend":zc=!1,gh(f,t,d);break;case"selectionchange":if(M4)break;case"keydown":case"keyup":gh(f,t,d)}var C;if(Sd)e:{switch(e){case"compositionstart":var k="onCompositionStart";break e;case"compositionend":k="onCompositionEnd";break e;case"compositionupdate":k="onCompositionUpdate";break e}k=void 0}else Jr?jg(e,t)&&(k="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(k="onCompositionStart");k&&(wg&&t.locale!=="ko"&&(Jr||k!=="onCompositionStart"?k==="onCompositionEnd"&&Jr&&(C=Sg()):(_t=d,yd="value"in _t?_t.value:_t.textContent,Jr=!0)),E=so(u,k),0<E.length&&(k=new oh(k,e,null,t,d),f.push({event:k,listeners:E}),C?k.data=C:(C=kg(t),C!==null&&(k.data=C)))),(C=b4?x4(e,t):S4(e,t))&&(u=so(u,"onBeforeInput"),0<u.length&&(d=new oh("onBeforeInput","beforeinput",null,t,d),f.push({event:d,listeners:u}),d.data=C))}Og(f,n)})}function Ts(e,n,t){return{instance:e,listener:n,currentTarget:t}}function so(e,n){for(var t=n+"Capture",r=[];e!==null;){var i=e,s=i.stateNode;i.tag===5&&s!==null&&(i=s,s=xs(e,t),s!=null&&r.unshift(Ts(e,s,i)),s=xs(e,n),s!=null&&r.push(Ts(e,s,i))),e=e.return}return r}function Ur(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function bh(e,n,t,r,i){for(var s=n._reactName,a=[];t!==null&&t!==r;){var o=t,l=o.alternate,u=o.stateNode;if(l!==null&&l===r)break;o.tag===5&&u!==null&&(o=u,i?(l=xs(t,s),l!=null&&a.unshift(Ts(t,l,o))):i||(l=xs(t,s),l!=null&&a.push(Ts(t,l,o)))),t=t.return}a.length!==0&&e.push({event:n,listeners:a})}var L4=/\r\n?/g,O4=/\u0000|\uFFFD/g;function xh(e){return(typeof e=="string"?e:""+e).replace(L4,`
`).replace(O4,"")}function fa(e,n,t){if(n=xh(n),xh(e)!==n&&t)throw Error(N(425))}function ao(){}var $c=null,Jc=null;function qc(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Kc=typeof setTimeout=="function"?setTimeout:void 0,_4=typeof clearTimeout=="function"?clearTimeout:void 0,Sh=typeof Promise=="function"?Promise:void 0,B4=typeof queueMicrotask=="function"?queueMicrotask:typeof Sh<"u"?function(e){return Sh.resolve(null).then(e).catch(U4)}:Kc;function U4(e){setTimeout(function(){throw e})}function Ul(e,n){var t=n,r=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(r===0){e.removeChild(i),js(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=i}while(t);js(n)}function Gt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function wh(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var Ni=Math.random().toString(36).slice(2),Xn="__reactFiber$"+Ni,Ps="__reactProps$"+Ni,bt="__reactContainer$"+Ni,Yc="__reactEvents$"+Ni,V4="__reactListeners$"+Ni,W4="__reactHandles$"+Ni;function pr(e){var n=e[Xn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[bt]||t[Xn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=wh(e);e!==null;){if(t=e[Xn])return t;e=wh(e)}return n}e=t,t=e.parentNode}return null}function Ys(e){return e=e[Xn]||e[bt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Yr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(N(33))}function Jo(e){return e[Ps]||null}var Qc=[],Qr=-1;function tr(e){return{current:e}}function pe(e){0>Qr||(e.current=Qc[Qr],Qc[Qr]=null,Qr--)}function de(e,n){Qr++,Qc[Qr]=e.current,e.current=n}var Qt={},Xe=tr(Qt),dn=tr(!1),jr=Qt;function yi(e,n){var t=e.type.contextTypes;if(!t)return Qt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var i={},s;for(s in t)i[s]=n[s];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=i),i}function fn(e){return e=e.childContextTypes,e!=null}function oo(){pe(dn),pe(Xe)}function jh(e,n,t){if(Xe.current!==Qt)throw Error(N(168));de(Xe,n),de(dn,t)}function Bg(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var i in r)if(!(i in n))throw Error(N(108,Eb(e)||"Unknown",i));return we({},t,r)}function lo(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Qt,jr=Xe.current,de(Xe,e),de(dn,dn.current),!0}function kh(e,n,t){var r=e.stateNode;if(!r)throw Error(N(169));t?(e=Bg(e,n,jr),r.__reactInternalMemoizedMergedChildContext=e,pe(dn),pe(Xe),de(Xe,e)):pe(dn),de(dn,t)}var lt=null,qo=!1,Vl=!1;function Ug(e){lt===null?lt=[e]:lt.push(e)}function F4(e){qo=!0,Ug(e)}function rr(){if(!Vl&&lt!==null){Vl=!0;var e=0,n=oe;try{var t=lt;for(oe=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}lt=null,qo=!1}catch(i){throw lt!==null&&(lt=lt.slice(e+1)),ug(pd,rr),i}finally{oe=n,Vl=!1}}return null}var Xr=[],Zr=0,co=null,uo=0,In=[],Mn=0,kr=null,dt=1,ft="";function ar(e,n){Xr[Zr++]=uo,Xr[Zr++]=co,co=e,uo=n}function Vg(e,n,t){In[Mn++]=dt,In[Mn++]=ft,In[Mn++]=kr,kr=e;var r=dt;e=ft;var i=32-Hn(r)-1;r&=~(1<<i),t+=1;var s=32-Hn(n)+i;if(30<s){var a=i-i%5;s=(r&(1<<a)-1).toString(32),r>>=a,i-=a,dt=1<<32-Hn(n)+i|t<<i|r,ft=s+e}else dt=1<<s|t<<i|r,ft=e}function jd(e){e.return!==null&&(ar(e,1),Vg(e,1,0))}function kd(e){for(;e===co;)co=Xr[--Zr],Xr[Zr]=null,uo=Xr[--Zr],Xr[Zr]=null;for(;e===kr;)kr=In[--Mn],In[Mn]=null,ft=In[--Mn],In[Mn]=null,dt=In[--Mn],In[Mn]=null}var xn=null,vn=null,ge=!1,Fn=null;function Wg(e,n){var t=Dn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function Eh(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,xn=e,vn=Gt(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,xn=e,vn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=kr!==null?{id:dt,overflow:ft}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Dn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,xn=e,vn=null,!0):!1;default:return!1}}function Xc(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Zc(e){if(ge){var n=vn;if(n){var t=n;if(!Eh(e,n)){if(Xc(e))throw Error(N(418));n=Gt(t.nextSibling);var r=xn;n&&Eh(e,n)?Wg(r,t):(e.flags=e.flags&-4097|2,ge=!1,xn=e)}}else{if(Xc(e))throw Error(N(418));e.flags=e.flags&-4097|2,ge=!1,xn=e}}}function Ch(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;xn=e}function ha(e){if(e!==xn)return!1;if(!ge)return Ch(e),ge=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!qc(e.type,e.memoizedProps)),n&&(n=vn)){if(Xc(e))throw Fg(),Error(N(418));for(;n;)Wg(e,n),n=Gt(n.nextSibling)}if(Ch(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(N(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){vn=Gt(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}vn=null}}else vn=xn?Gt(e.stateNode.nextSibling):null;return!0}function Fg(){for(var e=vn;e;)e=Gt(e.nextSibling)}function bi(){vn=xn=null,ge=!1}function Ed(e){Fn===null?Fn=[e]:Fn.push(e)}var G4=kt.ReactCurrentBatchConfig;function Gi(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(N(309));var r=t.stateNode}if(!r)throw Error(N(147,e));var i=r,s=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===s?n.ref:(n=function(a){var o=i.refs;a===null?delete o[s]:o[s]=a},n._stringRef=s,n)}if(typeof e!="string")throw Error(N(284));if(!t._owner)throw Error(N(290,e))}return e}function pa(e,n){throw e=Object.prototype.toString.call(n),Error(N(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Th(e){var n=e._init;return n(e._payload)}function Gg(e){function n(p,b){if(e){var x=p.deletions;x===null?(p.deletions=[b],p.flags|=16):x.push(b)}}function t(p,b){if(!e)return null;for(;b!==null;)n(p,b),b=b.sibling;return null}function r(p,b){for(p=new Map;b!==null;)b.key!==null?p.set(b.key,b):p.set(b.index,b),b=b.sibling;return p}function i(p,b){return p=Jt(p,b),p.index=0,p.sibling=null,p}function s(p,b,x){return p.index=x,e?(x=p.alternate,x!==null?(x=x.index,x<b?(p.flags|=2,b):x):(p.flags|=2,b)):(p.flags|=1048576,b)}function a(p){return e&&p.alternate===null&&(p.flags|=2),p}function o(p,b,x,S){return b===null||b.tag!==6?(b=Jl(x,p.mode,S),b.return=p,b):(b=i(b,x),b.return=p,b)}function l(p,b,x,S){var j=x.type;return j===$r?d(p,b,x.props.children,S,x.key):b!==null&&(b.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Nt&&Th(j)===b.type)?(S=i(b,x.props),S.ref=Gi(p,b,x),S.return=p,S):(S=za(x.type,x.key,x.props,null,p.mode,S),S.ref=Gi(p,b,x),S.return=p,S)}function u(p,b,x,S){return b===null||b.tag!==4||b.stateNode.containerInfo!==x.containerInfo||b.stateNode.implementation!==x.implementation?(b=ql(x,p.mode,S),b.return=p,b):(b=i(b,x.children||[]),b.return=p,b)}function d(p,b,x,S,j){return b===null||b.tag!==7?(b=xr(x,p.mode,S,j),b.return=p,b):(b=i(b,x),b.return=p,b)}function f(p,b,x){if(typeof b=="string"&&b!==""||typeof b=="number")return b=Jl(""+b,p.mode,x),b.return=p,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case ra:return x=za(b.type,b.key,b.props,null,p.mode,x),x.ref=Gi(p,null,b),x.return=p,x;case zr:return b=ql(b,p.mode,x),b.return=p,b;case Nt:var S=b._init;return f(p,S(b._payload),x)}if(Ki(b)||Bi(b))return b=xr(b,p.mode,x,null),b.return=p,b;pa(p,b)}return null}function h(p,b,x,S){var j=b!==null?b.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return j!==null?null:o(p,b,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ra:return x.key===j?l(p,b,x,S):null;case zr:return x.key===j?u(p,b,x,S):null;case Nt:return j=x._init,h(p,b,j(x._payload),S)}if(Ki(x)||Bi(x))return j!==null?null:d(p,b,x,S,null);pa(p,x)}return null}function m(p,b,x,S,j){if(typeof S=="string"&&S!==""||typeof S=="number")return p=p.get(x)||null,o(b,p,""+S,j);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case ra:return p=p.get(S.key===null?x:S.key)||null,l(b,p,S,j);case zr:return p=p.get(S.key===null?x:S.key)||null,u(b,p,S,j);case Nt:var E=S._init;return m(p,b,x,E(S._payload),j)}if(Ki(S)||Bi(S))return p=p.get(x)||null,d(b,p,S,j,null);pa(b,S)}return null}function g(p,b,x,S){for(var j=null,E=null,C=b,k=b=0,T=null;C!==null&&k<x.length;k++){C.index>k?(T=C,C=null):T=C.sibling;var P=h(p,C,x[k],S);if(P===null){C===null&&(C=T);break}e&&C&&P.alternate===null&&n(p,C),b=s(P,b,k),E===null?j=P:E.sibling=P,E=P,C=T}if(k===x.length)return t(p,C),ge&&ar(p,k),j;if(C===null){for(;k<x.length;k++)C=f(p,x[k],S),C!==null&&(b=s(C,b,k),E===null?j=C:E.sibling=C,E=C);return ge&&ar(p,k),j}for(C=r(p,C);k<x.length;k++)T=m(C,p,k,x[k],S),T!==null&&(e&&T.alternate!==null&&C.delete(T.key===null?k:T.key),b=s(T,b,k),E===null?j=T:E.sibling=T,E=T);return e&&C.forEach(function(R){return n(p,R)}),ge&&ar(p,k),j}function y(p,b,x,S){var j=Bi(x);if(typeof j!="function")throw Error(N(150));if(x=j.call(x),x==null)throw Error(N(151));for(var E=j=null,C=b,k=b=0,T=null,P=x.next();C!==null&&!P.done;k++,P=x.next()){C.index>k?(T=C,C=null):T=C.sibling;var R=h(p,C,P.value,S);if(R===null){C===null&&(C=T);break}e&&C&&R.alternate===null&&n(p,C),b=s(R,b,k),E===null?j=R:E.sibling=R,E=R,C=T}if(P.done)return t(p,C),ge&&ar(p,k),j;if(C===null){for(;!P.done;k++,P=x.next())P=f(p,P.value,S),P!==null&&(b=s(P,b,k),E===null?j=P:E.sibling=P,E=P);return ge&&ar(p,k),j}for(C=r(p,C);!P.done;k++,P=x.next())P=m(C,p,k,P.value,S),P!==null&&(e&&P.alternate!==null&&C.delete(P.key===null?k:P.key),b=s(P,b,k),E===null?j=P:E.sibling=P,E=P);return e&&C.forEach(function(F){return n(p,F)}),ge&&ar(p,k),j}function v(p,b,x,S){if(typeof x=="object"&&x!==null&&x.type===$r&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case ra:e:{for(var j=x.key,E=b;E!==null;){if(E.key===j){if(j=x.type,j===$r){if(E.tag===7){t(p,E.sibling),b=i(E,x.props.children),b.return=p,p=b;break e}}else if(E.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Nt&&Th(j)===E.type){t(p,E.sibling),b=i(E,x.props),b.ref=Gi(p,E,x),b.return=p,p=b;break e}t(p,E);break}else n(p,E);E=E.sibling}x.type===$r?(b=xr(x.props.children,p.mode,S,x.key),b.return=p,p=b):(S=za(x.type,x.key,x.props,null,p.mode,S),S.ref=Gi(p,b,x),S.return=p,p=S)}return a(p);case zr:e:{for(E=x.key;b!==null;){if(b.key===E)if(b.tag===4&&b.stateNode.containerInfo===x.containerInfo&&b.stateNode.implementation===x.implementation){t(p,b.sibling),b=i(b,x.children||[]),b.return=p,p=b;break e}else{t(p,b);break}else n(p,b);b=b.sibling}b=ql(x,p.mode,S),b.return=p,p=b}return a(p);case Nt:return E=x._init,v(p,b,E(x._payload),S)}if(Ki(x))return g(p,b,x,S);if(Bi(x))return y(p,b,x,S);pa(p,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,b!==null&&b.tag===6?(t(p,b.sibling),b=i(b,x),b.return=p,p=b):(t(p,b),b=Jl(x,p.mode,S),b.return=p,p=b),a(p)):t(p,b)}return v}var xi=Gg(!0),Hg=Gg(!1),fo=tr(null),ho=null,ei=null,Cd=null;function Td(){Cd=ei=ho=null}function Pd(e){var n=fo.current;pe(fo),e._currentValue=n}function eu(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function mi(e,n){ho=e,Cd=ei=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(un=!0),e.firstContext=null)}function Ln(e){var n=e._currentValue;if(Cd!==e)if(e={context:e,memoizedValue:n,next:null},ei===null){if(ho===null)throw Error(N(308));ei=e,ho.dependencies={lanes:0,firstContext:e}}else ei=ei.next=e;return n}var mr=null;function Ad(e){mr===null?mr=[e]:mr.push(e)}function zg(e,n,t,r){var i=n.interleaved;return i===null?(t.next=t,Ad(n)):(t.next=i.next,i.next=t),n.interleaved=t,xt(e,r)}function xt(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Rt=!1;function Id(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function $g(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function ht(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Ht(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,se&2){var i=r.pending;return i===null?n.next=n:(n.next=i.next,i.next=n),r.pending=n,xt(e,t)}return i=r.interleaved,i===null?(n.next=n,Ad(r)):(n.next=i.next,i.next=n),r.interleaved=n,xt(e,t)}function Ua(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,md(e,t)}}function Ph(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var i=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?i=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?i=s=n:s=s.next=n}else i=s=n;t={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function po(e,n,t,r){var i=e.updateQueue;Rt=!1;var s=i.firstBaseUpdate,a=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var d=e.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==a&&(o===null?d.firstBaseUpdate=u:o.next=u,d.lastBaseUpdate=l))}if(s!==null){var f=i.baseState;a=0,d=u=l=null,o=s;do{var h=o.lane,m=o.eventTime;if((r&h)===h){d!==null&&(d=d.next={eventTime:m,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=e,y=o;switch(h=n,m=t,y.tag){case 1:if(g=y.payload,typeof g=="function"){f=g.call(m,f,h);break e}f=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=y.payload,h=typeof g=="function"?g.call(m,f,h):g,h==null)break e;f=we({},f,h);break e;case 2:Rt=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,h=i.effects,h===null?i.effects=[o]:h.push(o))}else m={eventTime:m,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(u=d=m,l=f):d=d.next=m,a|=h;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);if(d===null&&(l=f),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=d,n=i.shared.interleaved,n!==null){i=n;do a|=i.lane,i=i.next;while(i!==n)}else s===null&&(i.shared.lanes=0);Cr|=a,e.lanes=a,e.memoizedState=f}}function Ah(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],i=r.callback;if(i!==null){if(r.callback=null,r=t,typeof i!="function")throw Error(N(191,i));i.call(r)}}}var Qs={},tt=tr(Qs),As=tr(Qs),Is=tr(Qs);function gr(e){if(e===Qs)throw Error(N(174));return e}function Md(e,n){switch(de(Is,n),de(As,e),de(tt,Qs),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Rc(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Rc(n,e)}pe(tt),de(tt,n)}function Si(){pe(tt),pe(As),pe(Is)}function Jg(e){gr(Is.current);var n=gr(tt.current),t=Rc(n,e.type);n!==t&&(de(As,e),de(tt,t))}function Dd(e){As.current===e&&(pe(tt),pe(As))}var ye=tr(0);function mo(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Wl=[];function Nd(){for(var e=0;e<Wl.length;e++)Wl[e]._workInProgressVersionPrimary=null;Wl.length=0}var Va=kt.ReactCurrentDispatcher,Fl=kt.ReactCurrentBatchConfig,Er=0,xe=null,De=null,_e=null,go=!1,cs=!1,Ms=0,H4=0;function $e(){throw Error(N(321))}function Rd(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!$n(e[t],n[t]))return!1;return!0}function Ld(e,n,t,r,i,s){if(Er=s,xe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Va.current=e===null||e.memoizedState===null?q4:K4,e=t(r,i),cs){s=0;do{if(cs=!1,Ms=0,25<=s)throw Error(N(301));s+=1,_e=De=null,n.updateQueue=null,Va.current=Y4,e=t(r,i)}while(cs)}if(Va.current=vo,n=De!==null&&De.next!==null,Er=0,_e=De=xe=null,go=!1,n)throw Error(N(300));return e}function Od(){var e=Ms!==0;return Ms=0,e}function Qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _e===null?xe.memoizedState=_e=e:_e=_e.next=e,_e}function On(){if(De===null){var e=xe.alternate;e=e!==null?e.memoizedState:null}else e=De.next;var n=_e===null?xe.memoizedState:_e.next;if(n!==null)_e=n,De=e;else{if(e===null)throw Error(N(310));De=e,e={memoizedState:De.memoizedState,baseState:De.baseState,baseQueue:De.baseQueue,queue:De.queue,next:null},_e===null?xe.memoizedState=_e=e:_e=_e.next=e}return _e}function Ds(e,n){return typeof n=="function"?n(e):n}function Gl(e){var n=On(),t=n.queue;if(t===null)throw Error(N(311));t.lastRenderedReducer=e;var r=De,i=r.baseQueue,s=t.pending;if(s!==null){if(i!==null){var a=i.next;i.next=s.next,s.next=a}r.baseQueue=i=s,t.pending=null}if(i!==null){s=i.next,r=r.baseState;var o=a=null,l=null,u=s;do{var d=u.lane;if((Er&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=f,a=r):l=l.next=f,xe.lanes|=d,Cr|=d}u=u.next}while(u!==null&&u!==s);l===null?a=r:l.next=o,$n(r,n.memoizedState)||(un=!0),n.memoizedState=r,n.baseState=a,n.baseQueue=l,t.lastRenderedState=r}if(e=t.interleaved,e!==null){i=e;do s=i.lane,xe.lanes|=s,Cr|=s,i=i.next;while(i!==e)}else i===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Hl(e){var n=On(),t=n.queue;if(t===null)throw Error(N(311));t.lastRenderedReducer=e;var r=t.dispatch,i=t.pending,s=n.memoizedState;if(i!==null){t.pending=null;var a=i=i.next;do s=e(s,a.action),a=a.next;while(a!==i);$n(s,n.memoizedState)||(un=!0),n.memoizedState=s,n.baseQueue===null&&(n.baseState=s),t.lastRenderedState=s}return[s,r]}function qg(){}function Kg(e,n){var t=xe,r=On(),i=n(),s=!$n(r.memoizedState,i);if(s&&(r.memoizedState=i,un=!0),r=r.queue,_d(Xg.bind(null,t,r,e),[e]),r.getSnapshot!==n||s||_e!==null&&_e.memoizedState.tag&1){if(t.flags|=2048,Ns(9,Qg.bind(null,t,r,i,n),void 0,null),Be===null)throw Error(N(349));Er&30||Yg(t,n,i)}return i}function Yg(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=xe.updateQueue,n===null?(n={lastEffect:null,stores:null},xe.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Qg(e,n,t,r){n.value=t,n.getSnapshot=r,Zg(n)&&e1(e)}function Xg(e,n,t){return t(function(){Zg(n)&&e1(e)})}function Zg(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!$n(e,t)}catch{return!0}}function e1(e){var n=xt(e,1);n!==null&&zn(n,e,1,-1)}function Ih(e){var n=Qn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ds,lastRenderedState:e},n.queue=e,e=e.dispatch=J4.bind(null,xe,e),[n.memoizedState,e]}function Ns(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=xe.updateQueue,n===null?(n={lastEffect:null,stores:null},xe.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function n1(){return On().memoizedState}function Wa(e,n,t,r){var i=Qn();xe.flags|=e,i.memoizedState=Ns(1|n,t,void 0,r===void 0?null:r)}function Ko(e,n,t,r){var i=On();r=r===void 0?null:r;var s=void 0;if(De!==null){var a=De.memoizedState;if(s=a.destroy,r!==null&&Rd(r,a.deps)){i.memoizedState=Ns(n,t,s,r);return}}xe.flags|=e,i.memoizedState=Ns(1|n,t,s,r)}function Mh(e,n){return Wa(8390656,8,e,n)}function _d(e,n){return Ko(2048,8,e,n)}function t1(e,n){return Ko(4,2,e,n)}function r1(e,n){return Ko(4,4,e,n)}function i1(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function s1(e,n,t){return t=t!=null?t.concat([e]):null,Ko(4,4,i1.bind(null,n,e),t)}function Bd(){}function a1(e,n){var t=On();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Rd(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function o1(e,n){var t=On();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Rd(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function l1(e,n,t){return Er&21?($n(t,n)||(t=hg(),xe.lanes|=t,Cr|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,un=!0),e.memoizedState=t)}function z4(e,n){var t=oe;oe=t!==0&&4>t?t:4,e(!0);var r=Fl.transition;Fl.transition={};try{e(!1),n()}finally{oe=t,Fl.transition=r}}function c1(){return On().memoizedState}function $4(e,n,t){var r=$t(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},u1(e))d1(n,t);else if(t=zg(e,n,t,r),t!==null){var i=rn();zn(t,e,r,i),f1(t,n,r)}}function J4(e,n,t){var r=$t(e),i={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(u1(e))d1(n,i);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=n.lastRenderedReducer,s!==null))try{var a=n.lastRenderedState,o=s(a,t);if(i.hasEagerState=!0,i.eagerState=o,$n(o,a)){var l=n.interleaved;l===null?(i.next=i,Ad(n)):(i.next=l.next,l.next=i),n.interleaved=i;return}}catch{}finally{}t=zg(e,n,i,r),t!==null&&(i=rn(),zn(t,e,r,i),f1(t,n,r))}}function u1(e){var n=e.alternate;return e===xe||n!==null&&n===xe}function d1(e,n){cs=go=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function f1(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,md(e,t)}}var vo={readContext:Ln,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useInsertionEffect:$e,useLayoutEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useMutableSource:$e,useSyncExternalStore:$e,useId:$e,unstable_isNewReconciler:!1},q4={readContext:Ln,useCallback:function(e,n){return Qn().memoizedState=[e,n===void 0?null:n],e},useContext:Ln,useEffect:Mh,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Wa(4194308,4,i1.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Wa(4194308,4,e,n)},useInsertionEffect:function(e,n){return Wa(4,2,e,n)},useMemo:function(e,n){var t=Qn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=Qn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=$4.bind(null,xe,e),[r.memoizedState,e]},useRef:function(e){var n=Qn();return e={current:e},n.memoizedState=e},useState:Ih,useDebugValue:Bd,useDeferredValue:function(e){return Qn().memoizedState=e},useTransition:function(){var e=Ih(!1),n=e[0];return e=z4.bind(null,e[1]),Qn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=xe,i=Qn();if(ge){if(t===void 0)throw Error(N(407));t=t()}else{if(t=n(),Be===null)throw Error(N(349));Er&30||Yg(r,n,t)}i.memoizedState=t;var s={value:t,getSnapshot:n};return i.queue=s,Mh(Xg.bind(null,r,s,e),[e]),r.flags|=2048,Ns(9,Qg.bind(null,r,s,t,n),void 0,null),t},useId:function(){var e=Qn(),n=Be.identifierPrefix;if(ge){var t=ft,r=dt;t=(r&~(1<<32-Hn(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Ms++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=H4++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},K4={readContext:Ln,useCallback:a1,useContext:Ln,useEffect:_d,useImperativeHandle:s1,useInsertionEffect:t1,useLayoutEffect:r1,useMemo:o1,useReducer:Gl,useRef:n1,useState:function(){return Gl(Ds)},useDebugValue:Bd,useDeferredValue:function(e){var n=On();return l1(n,De.memoizedState,e)},useTransition:function(){var e=Gl(Ds)[0],n=On().memoizedState;return[e,n]},useMutableSource:qg,useSyncExternalStore:Kg,useId:c1,unstable_isNewReconciler:!1},Y4={readContext:Ln,useCallback:a1,useContext:Ln,useEffect:_d,useImperativeHandle:s1,useInsertionEffect:t1,useLayoutEffect:r1,useMemo:o1,useReducer:Hl,useRef:n1,useState:function(){return Hl(Ds)},useDebugValue:Bd,useDeferredValue:function(e){var n=On();return De===null?n.memoizedState=e:l1(n,De.memoizedState,e)},useTransition:function(){var e=Hl(Ds)[0],n=On().memoizedState;return[e,n]},useMutableSource:qg,useSyncExternalStore:Kg,useId:c1,unstable_isNewReconciler:!1};function Un(e,n){if(e&&e.defaultProps){n=we({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function nu(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:we({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Yo={isMounted:function(e){return(e=e._reactInternals)?Rr(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=rn(),i=$t(e),s=ht(r,i);s.payload=n,t!=null&&(s.callback=t),n=Ht(e,s,i),n!==null&&(zn(n,e,i,r),Ua(n,e,i))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=rn(),i=$t(e),s=ht(r,i);s.tag=1,s.payload=n,t!=null&&(s.callback=t),n=Ht(e,s,i),n!==null&&(zn(n,e,i,r),Ua(n,e,i))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=rn(),r=$t(e),i=ht(t,r);i.tag=2,n!=null&&(i.callback=n),n=Ht(e,i,r),n!==null&&(zn(n,e,r,t),Ua(n,e,r))}};function Dh(e,n,t,r,i,s,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,s,a):n.prototype&&n.prototype.isPureReactComponent?!Es(t,r)||!Es(i,s):!0}function h1(e,n,t){var r=!1,i=Qt,s=n.contextType;return typeof s=="object"&&s!==null?s=Ln(s):(i=fn(n)?jr:Xe.current,r=n.contextTypes,s=(r=r!=null)?yi(e,i):Qt),n=new n(t,s),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Yo,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=s),n}function Nh(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Yo.enqueueReplaceState(n,n.state,null)}function tu(e,n,t,r){var i=e.stateNode;i.props=t,i.state=e.memoizedState,i.refs={},Id(e);var s=n.contextType;typeof s=="object"&&s!==null?i.context=Ln(s):(s=fn(n)?jr:Xe.current,i.context=yi(e,s)),i.state=e.memoizedState,s=n.getDerivedStateFromProps,typeof s=="function"&&(nu(e,n,s,t),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(n=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),n!==i.state&&Yo.enqueueReplaceState(i,i.state,null),po(e,t,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function wi(e,n){try{var t="",r=n;do t+=kb(r),r=r.return;while(r);var i=t}catch(s){i=`
Error generating stack: `+s.message+`
`+s.stack}return{value:e,source:n,stack:i,digest:null}}function zl(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function ru(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Q4=typeof WeakMap=="function"?WeakMap:Map;function p1(e,n,t){t=ht(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){bo||(bo=!0,hu=r),ru(e,n)},t}function m1(e,n,t){t=ht(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;t.payload=function(){return r(i)},t.callback=function(){ru(e,n)}}var s=e.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){ru(e,n),typeof r!="function"&&(zt===null?zt=new Set([this]):zt.add(this));var a=n.stack;this.componentDidCatch(n.value,{componentStack:a!==null?a:""})}),t}function Rh(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Q4;var i=new Set;r.set(n,i)}else i=r.get(n),i===void 0&&(i=new Set,r.set(n,i));i.has(t)||(i.add(t),e=d3.bind(null,e,n,t),n.then(e,e))}function Lh(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Oh(e,n,t,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=ht(-1,1),n.tag=2,Ht(t,n,1))),t.lanes|=1),e)}var X4=kt.ReactCurrentOwner,un=!1;function nn(e,n,t,r){n.child=e===null?Hg(n,null,t,r):xi(n,e.child,t,r)}function _h(e,n,t,r,i){t=t.render;var s=n.ref;return mi(n,i),r=Ld(e,n,t,r,s,i),t=Od(),e!==null&&!un?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,St(e,n,i)):(ge&&t&&jd(n),n.flags|=1,nn(e,n,r,i),n.child)}function Bh(e,n,t,r,i){if(e===null){var s=t.type;return typeof s=="function"&&!$d(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=s,g1(e,n,s,r,i)):(e=za(t.type,null,r,n,n.mode,i),e.ref=n.ref,e.return=n,n.child=e)}if(s=e.child,!(e.lanes&i)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:Es,t(a,r)&&e.ref===n.ref)return St(e,n,i)}return n.flags|=1,e=Jt(s,r),e.ref=n.ref,e.return=n,n.child=e}function g1(e,n,t,r,i){if(e!==null){var s=e.memoizedProps;if(Es(s,r)&&e.ref===n.ref)if(un=!1,n.pendingProps=r=s,(e.lanes&i)!==0)e.flags&131072&&(un=!0);else return n.lanes=e.lanes,St(e,n,i)}return iu(e,n,t,r,i)}function v1(e,n,t){var r=n.pendingProps,i=r.children,s=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},de(ti,gn),gn|=t;else{if(!(t&1073741824))return e=s!==null?s.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,de(ti,gn),gn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:t,de(ti,gn),gn|=r}else s!==null?(r=s.baseLanes|t,n.memoizedState=null):r=t,de(ti,gn),gn|=r;return nn(e,n,i,t),n.child}function y1(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function iu(e,n,t,r,i){var s=fn(t)?jr:Xe.current;return s=yi(n,s),mi(n,i),t=Ld(e,n,t,r,s,i),r=Od(),e!==null&&!un?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,St(e,n,i)):(ge&&r&&jd(n),n.flags|=1,nn(e,n,t,i),n.child)}function Uh(e,n,t,r,i){if(fn(t)){var s=!0;lo(n)}else s=!1;if(mi(n,i),n.stateNode===null)Fa(e,n),h1(n,t,r),tu(n,t,r,i),r=!0;else if(e===null){var a=n.stateNode,o=n.memoizedProps;a.props=o;var l=a.context,u=t.contextType;typeof u=="object"&&u!==null?u=Ln(u):(u=fn(t)?jr:Xe.current,u=yi(n,u));var d=t.getDerivedStateFromProps,f=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==r||l!==u)&&Nh(n,a,r,u),Rt=!1;var h=n.memoizedState;a.state=h,po(n,r,a,i),l=n.memoizedState,o!==r||h!==l||dn.current||Rt?(typeof d=="function"&&(nu(n,t,d,r),l=n.memoizedState),(o=Rt||Dh(n,t,o,r,h,l,u))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(n.flags|=4194308)):(typeof a.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=l),a.props=r,a.state=l,a.context=u,r=o):(typeof a.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{a=n.stateNode,$g(e,n),o=n.memoizedProps,u=n.type===n.elementType?o:Un(n.type,o),a.props=u,f=n.pendingProps,h=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=Ln(l):(l=fn(t)?jr:Xe.current,l=yi(n,l));var m=t.getDerivedStateFromProps;(d=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==f||h!==l)&&Nh(n,a,r,l),Rt=!1,h=n.memoizedState,a.state=h,po(n,r,a,i);var g=n.memoizedState;o!==f||h!==g||dn.current||Rt?(typeof m=="function"&&(nu(n,t,m,r),g=n.memoizedState),(u=Rt||Dh(n,t,u,r,h,g,l)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,g,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,g,l)),typeof a.componentDidUpdate=="function"&&(n.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(n.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=g),a.props=r,a.state=g,a.context=l,r=u):(typeof a.componentDidUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(n.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(n.flags|=1024),r=!1)}return su(e,n,t,r,s,i)}function su(e,n,t,r,i,s){y1(e,n);var a=(n.flags&128)!==0;if(!r&&!a)return i&&kh(n,t,!1),St(e,n,s);r=n.stateNode,X4.current=n;var o=a&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&a?(n.child=xi(n,e.child,null,s),n.child=xi(n,null,o,s)):nn(e,n,o,s),n.memoizedState=r.state,i&&kh(n,t,!0),n.child}function b1(e){var n=e.stateNode;n.pendingContext?jh(e,n.pendingContext,n.pendingContext!==n.context):n.context&&jh(e,n.context,!1),Md(e,n.containerInfo)}function Vh(e,n,t,r,i){return bi(),Ed(i),n.flags|=256,nn(e,n,t,r),n.child}var au={dehydrated:null,treeContext:null,retryLane:0};function ou(e){return{baseLanes:e,cachePool:null,transitions:null}}function x1(e,n,t){var r=n.pendingProps,i=ye.current,s=!1,a=(n.flags&128)!==0,o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:(i&2)!==0),o?(s=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),de(ye,i&1),e===null)return Zc(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(a=r.children,e=r.fallback,s?(r=n.mode,s=n.child,a={mode:"hidden",children:a},!(r&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Zo(a,r,0,null),e=xr(e,r,t,null),s.return=n,e.return=n,s.sibling=e,n.child=s,n.child.memoizedState=ou(t),n.memoizedState=au,e):Ud(n,a));if(i=e.memoizedState,i!==null&&(o=i.dehydrated,o!==null))return Z4(e,n,a,r,o,i,t);if(s){s=r.fallback,a=n.mode,i=e.child,o=i.sibling;var l={mode:"hidden",children:r.children};return!(a&1)&&n.child!==i?(r=n.child,r.childLanes=0,r.pendingProps=l,n.deletions=null):(r=Jt(i,l),r.subtreeFlags=i.subtreeFlags&14680064),o!==null?s=Jt(o,s):(s=xr(s,a,t,null),s.flags|=2),s.return=n,r.return=n,r.sibling=s,n.child=r,r=s,s=n.child,a=e.child.memoizedState,a=a===null?ou(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=e.childLanes&~t,n.memoizedState=au,r}return s=e.child,e=s.sibling,r=Jt(s,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function Ud(e,n){return n=Zo({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function ma(e,n,t,r){return r!==null&&Ed(r),xi(n,e.child,null,t),e=Ud(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Z4(e,n,t,r,i,s,a){if(t)return n.flags&256?(n.flags&=-257,r=zl(Error(N(422))),ma(e,n,a,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(s=r.fallback,i=n.mode,r=Zo({mode:"visible",children:r.children},i,0,null),s=xr(s,i,a,null),s.flags|=2,r.return=n,s.return=n,r.sibling=s,n.child=r,n.mode&1&&xi(n,e.child,null,a),n.child.memoizedState=ou(a),n.memoizedState=au,s);if(!(n.mode&1))return ma(e,n,a,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var o=r.dgst;return r=o,s=Error(N(419)),r=zl(s,r,void 0),ma(e,n,a,r)}if(o=(a&e.childLanes)!==0,un||o){if(r=Be,r!==null){switch(a&-a){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|a)?0:i,i!==0&&i!==s.retryLane&&(s.retryLane=i,xt(e,i),zn(r,e,i,-1))}return zd(),r=zl(Error(N(421))),ma(e,n,a,r)}return i.data==="$?"?(n.flags|=128,n.child=e.child,n=f3.bind(null,e),i._reactRetry=n,null):(e=s.treeContext,vn=Gt(i.nextSibling),xn=n,ge=!0,Fn=null,e!==null&&(In[Mn++]=dt,In[Mn++]=ft,In[Mn++]=kr,dt=e.id,ft=e.overflow,kr=n),n=Ud(n,r.children),n.flags|=4096,n)}function Wh(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),eu(e.return,n,t)}function $l(e,n,t,r,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:i}:(s.isBackwards=n,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=t,s.tailMode=i)}function S1(e,n,t){var r=n.pendingProps,i=r.revealOrder,s=r.tail;if(nn(e,n,r.children,t),r=ye.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Wh(e,t,n);else if(e.tag===19)Wh(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(de(ye,r),!(n.mode&1))n.memoizedState=null;else switch(i){case"forwards":for(t=n.child,i=null;t!==null;)e=t.alternate,e!==null&&mo(e)===null&&(i=t),t=t.sibling;t=i,t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null),$l(n,!1,i,t,s);break;case"backwards":for(t=null,i=n.child,n.child=null;i!==null;){if(e=i.alternate,e!==null&&mo(e)===null){n.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}$l(n,!0,t,null,s);break;case"together":$l(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Fa(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function St(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Cr|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(N(153));if(n.child!==null){for(e=n.child,t=Jt(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Jt(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function e3(e,n,t){switch(n.tag){case 3:b1(n),bi();break;case 5:Jg(n);break;case 1:fn(n.type)&&lo(n);break;case 4:Md(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,i=n.memoizedProps.value;de(fo,r._currentValue),r._currentValue=i;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(de(ye,ye.current&1),n.flags|=128,null):t&n.child.childLanes?x1(e,n,t):(de(ye,ye.current&1),e=St(e,n,t),e!==null?e.sibling:null);de(ye,ye.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return S1(e,n,t);n.flags|=128}if(i=n.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),de(ye,ye.current),r)break;return null;case 22:case 23:return n.lanes=0,v1(e,n,t)}return St(e,n,t)}var w1,lu,j1,k1;w1=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};lu=function(){};j1=function(e,n,t,r){var i=e.memoizedProps;if(i!==r){e=n.stateNode,gr(tt.current);var s=null;switch(t){case"input":i=Ic(e,i),r=Ic(e,r),s=[];break;case"select":i=we({},i,{value:void 0}),r=we({},r,{value:void 0}),s=[];break;case"textarea":i=Nc(e,i),r=Nc(e,r),s=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ao)}Lc(t,r);var a;t=null;for(u in i)if(!r.hasOwnProperty(u)&&i.hasOwnProperty(u)&&i[u]!=null)if(u==="style"){var o=i[u];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ys.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in r){var l=r[u];if(o=i!=null?i[u]:void 0,r.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ys.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&fe("scroll",e),s||o===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(n.updateQueue=u)&&(n.flags|=4)}};k1=function(e,n,t,r){t!==r&&(n.flags|=4)};function Hi(e,n){if(!ge)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Je(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function n3(e,n,t){var r=n.pendingProps;switch(kd(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return fn(n.type)&&oo(),Je(n),null;case 3:return r=n.stateNode,Si(),pe(dn),pe(Xe),Nd(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ha(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Fn!==null&&(gu(Fn),Fn=null))),lu(e,n),Je(n),null;case 5:Dd(n);var i=gr(Is.current);if(t=n.type,e!==null&&n.stateNode!=null)j1(e,n,t,r,i),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(N(166));return Je(n),null}if(e=gr(tt.current),ha(n)){r=n.stateNode,t=n.type;var s=n.memoizedProps;switch(r[Xn]=n,r[Ps]=s,e=(n.mode&1)!==0,t){case"dialog":fe("cancel",r),fe("close",r);break;case"iframe":case"object":case"embed":fe("load",r);break;case"video":case"audio":for(i=0;i<Qi.length;i++)fe(Qi[i],r);break;case"source":fe("error",r);break;case"img":case"image":case"link":fe("error",r),fe("load",r);break;case"details":fe("toggle",r);break;case"input":Yf(r,s),fe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},fe("invalid",r);break;case"textarea":Xf(r,s),fe("invalid",r)}Lc(t,s),i=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?r.textContent!==o&&(s.suppressHydrationWarning!==!0&&fa(r.textContent,o,e),i=["children",o]):typeof o=="number"&&r.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&fa(r.textContent,o,e),i=["children",""+o]):ys.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&fe("scroll",r)}switch(t){case"input":ia(r),Qf(r,s,!0);break;case"textarea":ia(r),Zf(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=ao)}r=i,n.updateQueue=r,r!==null&&(n.flags|=4)}else{a=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=X0(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=a.createElement(t,{is:r.is}):(e=a.createElement(t),t==="select"&&(a=e,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):e=a.createElementNS(e,t),e[Xn]=n,e[Ps]=r,w1(e,n,!1,!1),n.stateNode=e;e:{switch(a=Oc(t,r),t){case"dialog":fe("cancel",e),fe("close",e),i=r;break;case"iframe":case"object":case"embed":fe("load",e),i=r;break;case"video":case"audio":for(i=0;i<Qi.length;i++)fe(Qi[i],e);i=r;break;case"source":fe("error",e),i=r;break;case"img":case"image":case"link":fe("error",e),fe("load",e),i=r;break;case"details":fe("toggle",e),i=r;break;case"input":Yf(e,r),i=Ic(e,r),fe("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=we({},r,{value:void 0}),fe("invalid",e);break;case"textarea":Xf(e,r),i=Nc(e,r),fe("invalid",e);break;default:i=r}Lc(t,i),o=i;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?ng(e,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Z0(e,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&bs(e,l):typeof l=="number"&&bs(e,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ys.hasOwnProperty(s)?l!=null&&s==="onScroll"&&fe("scroll",e):l!=null&&cd(e,s,l,a))}switch(t){case"input":ia(e),Qf(e,r,!1);break;case"textarea":ia(e),Zf(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Yt(r.value));break;case"select":e.multiple=!!r.multiple,s=r.value,s!=null?di(e,!!r.multiple,s,!1):r.defaultValue!=null&&di(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=ao)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Je(n),null;case 6:if(e&&n.stateNode!=null)k1(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(N(166));if(t=gr(Is.current),gr(tt.current),ha(n)){if(r=n.stateNode,t=n.memoizedProps,r[Xn]=n,(s=r.nodeValue!==t)&&(e=xn,e!==null))switch(e.tag){case 3:fa(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&fa(r.nodeValue,t,(e.mode&1)!==0)}s&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Xn]=n,n.stateNode=r}return Je(n),null;case 13:if(pe(ye),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ge&&vn!==null&&n.mode&1&&!(n.flags&128))Fg(),bi(),n.flags|=98560,s=!1;else if(s=ha(n),r!==null&&r.dehydrated!==null){if(e===null){if(!s)throw Error(N(318));if(s=n.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(N(317));s[Xn]=n}else bi(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Je(n),s=!1}else Fn!==null&&(gu(Fn),Fn=null),s=!0;if(!s)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||ye.current&1?Re===0&&(Re=3):zd())),n.updateQueue!==null&&(n.flags|=4),Je(n),null);case 4:return Si(),lu(e,n),e===null&&Cs(n.stateNode.containerInfo),Je(n),null;case 10:return Pd(n.type._context),Je(n),null;case 17:return fn(n.type)&&oo(),Je(n),null;case 19:if(pe(ye),s=n.memoizedState,s===null)return Je(n),null;if(r=(n.flags&128)!==0,a=s.rendering,a===null)if(r)Hi(s,!1);else{if(Re!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(a=mo(e),a!==null){for(n.flags|=128,Hi(s,!1),r=a.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)s=t,e=r,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,e=a.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return de(ye,ye.current&1|2),n.child}e=e.sibling}s.tail!==null&&Pe()>ji&&(n.flags|=128,r=!0,Hi(s,!1),n.lanes=4194304)}else{if(!r)if(e=mo(a),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Hi(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!ge)return Je(n),null}else 2*Pe()-s.renderingStartTime>ji&&t!==1073741824&&(n.flags|=128,r=!0,Hi(s,!1),n.lanes=4194304);s.isBackwards?(a.sibling=n.child,n.child=a):(t=s.last,t!==null?t.sibling=a:n.child=a,s.last=a)}return s.tail!==null?(n=s.tail,s.rendering=n,s.tail=n.sibling,s.renderingStartTime=Pe(),n.sibling=null,t=ye.current,de(ye,r?t&1|2:t&1),n):(Je(n),null);case 22:case 23:return Hd(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?gn&1073741824&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),null;case 24:return null;case 25:return null}throw Error(N(156,n.tag))}function t3(e,n){switch(kd(n),n.tag){case 1:return fn(n.type)&&oo(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Si(),pe(dn),pe(Xe),Nd(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return Dd(n),null;case 13:if(pe(ye),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(N(340));bi()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return pe(ye),null;case 4:return Si(),null;case 10:return Pd(n.type._context),null;case 22:case 23:return Hd(),null;case 24:return null;default:return null}}var ga=!1,Ye=!1,r3=typeof WeakSet=="function"?WeakSet:Set,W=null;function ni(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){Ee(e,n,r)}else t.current=null}function cu(e,n,t){try{t()}catch(r){Ee(e,n,r)}}var Fh=!1;function i3(e,n){if($c=ro,e=Ag(),wd(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var i=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,u=0,d=0,f=e,h=null;n:for(;;){for(var m;f!==t||i!==0&&f.nodeType!==3||(o=a+i),f!==s||r!==0&&f.nodeType!==3||(l=a+r),f.nodeType===3&&(a+=f.nodeValue.length),(m=f.firstChild)!==null;)h=f,f=m;for(;;){if(f===e)break n;if(h===t&&++u===i&&(o=a),h===s&&++d===r&&(l=a),(m=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=m}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Jc={focusedElem:e,selectionRange:t},ro=!1,W=n;W!==null;)if(n=W,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,W=e;else for(;W!==null;){n=W;try{var g=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var y=g.memoizedProps,v=g.memoizedState,p=n.stateNode,b=p.getSnapshotBeforeUpdate(n.elementType===n.type?y:Un(n.type,y),v);p.__reactInternalSnapshotBeforeUpdate=b}break;case 3:var x=n.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(N(163))}}catch(S){Ee(n,n.return,S)}if(e=n.sibling,e!==null){e.return=n.return,W=e;break}W=n.return}return g=Fh,Fh=!1,g}function us(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var s=i.destroy;i.destroy=void 0,s!==void 0&&cu(n,t,s)}i=i.next}while(i!==r)}}function Qo(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function uu(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function E1(e){var n=e.alternate;n!==null&&(e.alternate=null,E1(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Xn],delete n[Ps],delete n[Yc],delete n[V4],delete n[W4])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function C1(e){return e.tag===5||e.tag===3||e.tag===4}function Gh(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||C1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function du(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ao));else if(r!==4&&(e=e.child,e!==null))for(du(e,n,t),e=e.sibling;e!==null;)du(e,n,t),e=e.sibling}function fu(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(fu(e,n,t),e=e.sibling;e!==null;)fu(e,n,t),e=e.sibling}var Ve=null,Wn=!1;function Pt(e,n,t){for(t=t.child;t!==null;)T1(e,n,t),t=t.sibling}function T1(e,n,t){if(nt&&typeof nt.onCommitFiberUnmount=="function")try{nt.onCommitFiberUnmount(Go,t)}catch{}switch(t.tag){case 5:Ye||ni(t,n);case 6:var r=Ve,i=Wn;Ve=null,Pt(e,n,t),Ve=r,Wn=i,Ve!==null&&(Wn?(e=Ve,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Ve.removeChild(t.stateNode));break;case 18:Ve!==null&&(Wn?(e=Ve,t=t.stateNode,e.nodeType===8?Ul(e.parentNode,t):e.nodeType===1&&Ul(e,t),js(e)):Ul(Ve,t.stateNode));break;case 4:r=Ve,i=Wn,Ve=t.stateNode.containerInfo,Wn=!0,Pt(e,n,t),Ve=r,Wn=i;break;case 0:case 11:case 14:case 15:if(!Ye&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var s=i,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&cu(t,n,a),i=i.next}while(i!==r)}Pt(e,n,t);break;case 1:if(!Ye&&(ni(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(o){Ee(t,n,o)}Pt(e,n,t);break;case 21:Pt(e,n,t);break;case 22:t.mode&1?(Ye=(r=Ye)||t.memoizedState!==null,Pt(e,n,t),Ye=r):Pt(e,n,t);break;default:Pt(e,n,t)}}function Hh(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new r3),n.forEach(function(r){var i=h3.bind(null,e,r);t.has(r)||(t.add(r),r.then(i,i))})}}function _n(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var i=t[r];try{var s=e,a=n,o=a;e:for(;o!==null;){switch(o.tag){case 5:Ve=o.stateNode,Wn=!1;break e;case 3:Ve=o.stateNode.containerInfo,Wn=!0;break e;case 4:Ve=o.stateNode.containerInfo,Wn=!0;break e}o=o.return}if(Ve===null)throw Error(N(160));T1(s,a,i),Ve=null,Wn=!1;var l=i.alternate;l!==null&&(l.return=null),i.return=null}catch(u){Ee(i,n,u)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)P1(n,e),n=n.sibling}function P1(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(_n(n,e),Yn(e),r&4){try{us(3,e,e.return),Qo(3,e)}catch(y){Ee(e,e.return,y)}try{us(5,e,e.return)}catch(y){Ee(e,e.return,y)}}break;case 1:_n(n,e),Yn(e),r&512&&t!==null&&ni(t,t.return);break;case 5:if(_n(n,e),Yn(e),r&512&&t!==null&&ni(t,t.return),e.flags&32){var i=e.stateNode;try{bs(i,"")}catch(y){Ee(e,e.return,y)}}if(r&4&&(i=e.stateNode,i!=null)){var s=e.memoizedProps,a=t!==null?t.memoizedProps:s,o=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Y0(i,s),Oc(o,a);var u=Oc(o,s);for(a=0;a<l.length;a+=2){var d=l[a],f=l[a+1];d==="style"?ng(i,f):d==="dangerouslySetInnerHTML"?Z0(i,f):d==="children"?bs(i,f):cd(i,d,f,u)}switch(o){case"input":Mc(i,s);break;case"textarea":Q0(i,s);break;case"select":var h=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?di(i,!!s.multiple,m,!1):h!==!!s.multiple&&(s.defaultValue!=null?di(i,!!s.multiple,s.defaultValue,!0):di(i,!!s.multiple,s.multiple?[]:"",!1))}i[Ps]=s}catch(y){Ee(e,e.return,y)}}break;case 6:if(_n(n,e),Yn(e),r&4){if(e.stateNode===null)throw Error(N(162));i=e.stateNode,s=e.memoizedProps;try{i.nodeValue=s}catch(y){Ee(e,e.return,y)}}break;case 3:if(_n(n,e),Yn(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{js(n.containerInfo)}catch(y){Ee(e,e.return,y)}break;case 4:_n(n,e),Yn(e);break;case 13:_n(n,e),Yn(e),i=e.child,i.flags&8192&&(s=i.memoizedState!==null,i.stateNode.isHidden=s,!s||i.alternate!==null&&i.alternate.memoizedState!==null||(Fd=Pe())),r&4&&Hh(e);break;case 22:if(d=t!==null&&t.memoizedState!==null,e.mode&1?(Ye=(u=Ye)||d,_n(n,e),Ye=u):_n(n,e),Yn(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(W=e,d=e.child;d!==null;){for(f=W=d;W!==null;){switch(h=W,m=h.child,h.tag){case 0:case 11:case 14:case 15:us(4,h,h.return);break;case 1:ni(h,h.return);var g=h.stateNode;if(typeof g.componentWillUnmount=="function"){r=h,t=h.return;try{n=r,g.props=n.memoizedProps,g.state=n.memoizedState,g.componentWillUnmount()}catch(y){Ee(r,t,y)}}break;case 5:ni(h,h.return);break;case 22:if(h.memoizedState!==null){$h(f);continue}}m!==null?(m.return=h,W=m):$h(f)}d=d.sibling}e:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{i=f.stateNode,u?(s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=f.stateNode,l=f.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=eg("display",a))}catch(y){Ee(e,e.return,y)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(y){Ee(e,e.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:_n(n,e),Yn(e),r&4&&Hh(e);break;case 21:break;default:_n(n,e),Yn(e)}}function Yn(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(C1(t)){var r=t;break e}t=t.return}throw Error(N(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(bs(i,""),r.flags&=-33);var s=Gh(e);fu(e,s,i);break;case 3:case 4:var a=r.stateNode.containerInfo,o=Gh(e);du(e,o,a);break;default:throw Error(N(161))}}catch(l){Ee(e,e.return,l)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function s3(e,n,t){W=e,A1(e)}function A1(e,n,t){for(var r=(e.mode&1)!==0;W!==null;){var i=W,s=i.child;if(i.tag===22&&r){var a=i.memoizedState!==null||ga;if(!a){var o=i.alternate,l=o!==null&&o.memoizedState!==null||Ye;o=ga;var u=Ye;if(ga=a,(Ye=l)&&!u)for(W=i;W!==null;)a=W,l=a.child,a.tag===22&&a.memoizedState!==null?Jh(i):l!==null?(l.return=a,W=l):Jh(i);for(;s!==null;)W=s,A1(s),s=s.sibling;W=i,ga=o,Ye=u}zh(e)}else i.subtreeFlags&8772&&s!==null?(s.return=i,W=s):zh(e)}}function zh(e){for(;W!==null;){var n=W;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:Ye||Qo(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!Ye)if(t===null)r.componentDidMount();else{var i=n.elementType===n.type?t.memoizedProps:Un(n.type,t.memoizedProps);r.componentDidUpdate(i,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=n.updateQueue;s!==null&&Ah(n,s,r);break;case 3:var a=n.updateQueue;if(a!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Ah(n,a,t)}break;case 5:var o=n.stateNode;if(t===null&&n.flags&4){t=o;var l=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var u=n.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&js(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(N(163))}Ye||n.flags&512&&uu(n)}catch(h){Ee(n,n.return,h)}}if(n===e){W=null;break}if(t=n.sibling,t!==null){t.return=n.return,W=t;break}W=n.return}}function $h(e){for(;W!==null;){var n=W;if(n===e){W=null;break}var t=n.sibling;if(t!==null){t.return=n.return,W=t;break}W=n.return}}function Jh(e){for(;W!==null;){var n=W;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{Qo(4,n)}catch(l){Ee(n,t,l)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var i=n.return;try{r.componentDidMount()}catch(l){Ee(n,i,l)}}var s=n.return;try{uu(n)}catch(l){Ee(n,s,l)}break;case 5:var a=n.return;try{uu(n)}catch(l){Ee(n,a,l)}}}catch(l){Ee(n,n.return,l)}if(n===e){W=null;break}var o=n.sibling;if(o!==null){o.return=n.return,W=o;break}W=n.return}}var a3=Math.ceil,yo=kt.ReactCurrentDispatcher,Vd=kt.ReactCurrentOwner,Nn=kt.ReactCurrentBatchConfig,se=0,Be=null,Me=null,Fe=0,gn=0,ti=tr(0),Re=0,Rs=null,Cr=0,Xo=0,Wd=0,ds=null,cn=null,Fd=0,ji=1/0,ot=null,bo=!1,hu=null,zt=null,va=!1,Bt=null,xo=0,fs=0,pu=null,Ga=-1,Ha=0;function rn(){return se&6?Pe():Ga!==-1?Ga:Ga=Pe()}function $t(e){return e.mode&1?se&2&&Fe!==0?Fe&-Fe:G4.transition!==null?(Ha===0&&(Ha=hg()),Ha):(e=oe,e!==0||(e=window.event,e=e===void 0?16:xg(e.type)),e):1}function zn(e,n,t,r){if(50<fs)throw fs=0,pu=null,Error(N(185));qs(e,t,r),(!(se&2)||e!==Be)&&(e===Be&&(!(se&2)&&(Xo|=t),Re===4&&Ot(e,Fe)),hn(e,r),t===1&&se===0&&!(n.mode&1)&&(ji=Pe()+500,qo&&rr()))}function hn(e,n){var t=e.callbackNode;Gb(e,n);var r=to(e,e===Be?Fe:0);if(r===0)t!==null&&th(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&th(t),n===1)e.tag===0?F4(qh.bind(null,e)):Ug(qh.bind(null,e)),B4(function(){!(se&6)&&rr()}),t=null;else{switch(pg(r)){case 1:t=pd;break;case 4:t=dg;break;case 16:t=no;break;case 536870912:t=fg;break;default:t=no}t=_1(t,I1.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function I1(e,n){if(Ga=-1,Ha=0,se&6)throw Error(N(327));var t=e.callbackNode;if(gi()&&e.callbackNode!==t)return null;var r=to(e,e===Be?Fe:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=So(e,r);else{n=r;var i=se;se|=2;var s=D1();(Be!==e||Fe!==n)&&(ot=null,ji=Pe()+500,br(e,n));do try{c3();break}catch(o){M1(e,o)}while(!0);Td(),yo.current=s,se=i,Me!==null?n=0:(Be=null,Fe=0,n=Re)}if(n!==0){if(n===2&&(i=Wc(e),i!==0&&(r=i,n=mu(e,i))),n===1)throw t=Rs,br(e,0),Ot(e,r),hn(e,Pe()),t;if(n===6)Ot(e,r);else{if(i=e.current.alternate,!(r&30)&&!o3(i)&&(n=So(e,r),n===2&&(s=Wc(e),s!==0&&(r=s,n=mu(e,s))),n===1))throw t=Rs,br(e,0),Ot(e,r),hn(e,Pe()),t;switch(e.finishedWork=i,e.finishedLanes=r,n){case 0:case 1:throw Error(N(345));case 2:or(e,cn,ot);break;case 3:if(Ot(e,r),(r&130023424)===r&&(n=Fd+500-Pe(),10<n)){if(to(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){rn(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Kc(or.bind(null,e,cn,ot),n);break}or(e,cn,ot);break;case 4:if(Ot(e,r),(r&4194240)===r)break;for(n=e.eventTimes,i=-1;0<r;){var a=31-Hn(r);s=1<<a,a=n[a],a>i&&(i=a),r&=~s}if(r=i,r=Pe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*a3(r/1960))-r,10<r){e.timeoutHandle=Kc(or.bind(null,e,cn,ot),r);break}or(e,cn,ot);break;case 5:or(e,cn,ot);break;default:throw Error(N(329))}}}return hn(e,Pe()),e.callbackNode===t?I1.bind(null,e):null}function mu(e,n){var t=ds;return e.current.memoizedState.isDehydrated&&(br(e,n).flags|=256),e=So(e,n),e!==2&&(n=cn,cn=t,n!==null&&gu(n)),e}function gu(e){cn===null?cn=e:cn.push.apply(cn,e)}function o3(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var i=t[r],s=i.getSnapshot;i=i.value;try{if(!$n(s(),i))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ot(e,n){for(n&=~Wd,n&=~Xo,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Hn(n),r=1<<t;e[t]=-1,n&=~r}}function qh(e){if(se&6)throw Error(N(327));gi();var n=to(e,0);if(!(n&1))return hn(e,Pe()),null;var t=So(e,n);if(e.tag!==0&&t===2){var r=Wc(e);r!==0&&(n=r,t=mu(e,r))}if(t===1)throw t=Rs,br(e,0),Ot(e,n),hn(e,Pe()),t;if(t===6)throw Error(N(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,or(e,cn,ot),hn(e,Pe()),null}function Gd(e,n){var t=se;se|=1;try{return e(n)}finally{se=t,se===0&&(ji=Pe()+500,qo&&rr())}}function Tr(e){Bt!==null&&Bt.tag===0&&!(se&6)&&gi();var n=se;se|=1;var t=Nn.transition,r=oe;try{if(Nn.transition=null,oe=1,e)return e()}finally{oe=r,Nn.transition=t,se=n,!(se&6)&&rr()}}function Hd(){gn=ti.current,pe(ti)}function br(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,_4(t)),Me!==null)for(t=Me.return;t!==null;){var r=t;switch(kd(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&oo();break;case 3:Si(),pe(dn),pe(Xe),Nd();break;case 5:Dd(r);break;case 4:Si();break;case 13:pe(ye);break;case 19:pe(ye);break;case 10:Pd(r.type._context);break;case 22:case 23:Hd()}t=t.return}if(Be=e,Me=e=Jt(e.current,null),Fe=gn=n,Re=0,Rs=null,Wd=Xo=Cr=0,cn=ds=null,mr!==null){for(n=0;n<mr.length;n++)if(t=mr[n],r=t.interleaved,r!==null){t.interleaved=null;var i=r.next,s=t.pending;if(s!==null){var a=s.next;s.next=i,r.next=a}t.pending=r}mr=null}return e}function M1(e,n){do{var t=Me;try{if(Td(),Va.current=vo,go){for(var r=xe.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}go=!1}if(Er=0,_e=De=xe=null,cs=!1,Ms=0,Vd.current=null,t===null||t.return===null){Re=1,Rs=n,Me=null;break}e:{var s=e,a=t.return,o=t,l=n;if(n=Fe,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,d=o,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var h=d.alternate;h?(d.updateQueue=h.updateQueue,d.memoizedState=h.memoizedState,d.lanes=h.lanes):(d.updateQueue=null,d.memoizedState=null)}var m=Lh(a);if(m!==null){m.flags&=-257,Oh(m,a,o,s,n),m.mode&1&&Rh(s,u,n),n=m,l=u;var g=n.updateQueue;if(g===null){var y=new Set;y.add(l),n.updateQueue=y}else g.add(l);break e}else{if(!(n&1)){Rh(s,u,n),zd();break e}l=Error(N(426))}}else if(ge&&o.mode&1){var v=Lh(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Oh(v,a,o,s,n),Ed(wi(l,o));break e}}s=l=wi(l,o),Re!==4&&(Re=2),ds===null?ds=[s]:ds.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,n&=-n,s.lanes|=n;var p=p1(s,l,n);Ph(s,p);break e;case 1:o=l;var b=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof b.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(zt===null||!zt.has(x)))){s.flags|=65536,n&=-n,s.lanes|=n;var S=m1(s,o,n);Ph(s,S);break e}}s=s.return}while(s!==null)}R1(t)}catch(j){n=j,Me===t&&t!==null&&(Me=t=t.return);continue}break}while(!0)}function D1(){var e=yo.current;return yo.current=vo,e===null?vo:e}function zd(){(Re===0||Re===3||Re===2)&&(Re=4),Be===null||!(Cr&268435455)&&!(Xo&268435455)||Ot(Be,Fe)}function So(e,n){var t=se;se|=2;var r=D1();(Be!==e||Fe!==n)&&(ot=null,br(e,n));do try{l3();break}catch(i){M1(e,i)}while(!0);if(Td(),se=t,yo.current=r,Me!==null)throw Error(N(261));return Be=null,Fe=0,Re}function l3(){for(;Me!==null;)N1(Me)}function c3(){for(;Me!==null&&!Rb();)N1(Me)}function N1(e){var n=O1(e.alternate,e,gn);e.memoizedProps=e.pendingProps,n===null?R1(e):Me=n,Vd.current=null}function R1(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=t3(t,n),t!==null){t.flags&=32767,Me=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Re=6,Me=null;return}}else if(t=n3(t,n,gn),t!==null){Me=t;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=e}while(n!==null);Re===0&&(Re=5)}function or(e,n,t){var r=oe,i=Nn.transition;try{Nn.transition=null,oe=1,u3(e,n,t,r)}finally{Nn.transition=i,oe=r}return null}function u3(e,n,t,r){do gi();while(Bt!==null);if(se&6)throw Error(N(327));t=e.finishedWork;var i=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(N(177));e.callbackNode=null,e.callbackPriority=0;var s=t.lanes|t.childLanes;if(Hb(e,s),e===Be&&(Me=Be=null,Fe=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||va||(va=!0,_1(no,function(){return gi(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Nn.transition,Nn.transition=null;var a=oe;oe=1;var o=se;se|=4,Vd.current=null,i3(e,t),P1(t,e),I4(Jc),ro=!!$c,Jc=$c=null,e.current=t,s3(t),Lb(),se=o,oe=a,Nn.transition=s}else e.current=t;if(va&&(va=!1,Bt=e,xo=i),s=e.pendingLanes,s===0&&(zt=null),Bb(t.stateNode),hn(e,Pe()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)i=n[t],r(i.value,{componentStack:i.stack,digest:i.digest});if(bo)throw bo=!1,e=hu,hu=null,e;return xo&1&&e.tag!==0&&gi(),s=e.pendingLanes,s&1?e===pu?fs++:(fs=0,pu=e):fs=0,rr(),null}function gi(){if(Bt!==null){var e=pg(xo),n=Nn.transition,t=oe;try{if(Nn.transition=null,oe=16>e?16:e,Bt===null)var r=!1;else{if(e=Bt,Bt=null,xo=0,se&6)throw Error(N(331));var i=se;for(se|=4,W=e.current;W!==null;){var s=W,a=s.child;if(W.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(W=u;W!==null;){var d=W;switch(d.tag){case 0:case 11:case 15:us(8,d,s)}var f=d.child;if(f!==null)f.return=d,W=f;else for(;W!==null;){d=W;var h=d.sibling,m=d.return;if(E1(d),d===u){W=null;break}if(h!==null){h.return=m,W=h;break}W=m}}}var g=s.alternate;if(g!==null){var y=g.child;if(y!==null){g.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}W=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,W=a;else e:for(;W!==null;){if(s=W,s.flags&2048)switch(s.tag){case 0:case 11:case 15:us(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,W=p;break e}W=s.return}}var b=e.current;for(W=b;W!==null;){a=W;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,W=x;else e:for(a=b;W!==null;){if(o=W,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Qo(9,o)}}catch(j){Ee(o,o.return,j)}if(o===a){W=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,W=S;break e}W=o.return}}if(se=i,rr(),nt&&typeof nt.onPostCommitFiberRoot=="function")try{nt.onPostCommitFiberRoot(Go,e)}catch{}r=!0}return r}finally{oe=t,Nn.transition=n}}return!1}function Kh(e,n,t){n=wi(t,n),n=p1(e,n,1),e=Ht(e,n,1),n=rn(),e!==null&&(qs(e,1,n),hn(e,n))}function Ee(e,n,t){if(e.tag===3)Kh(e,e,t);else for(;n!==null;){if(n.tag===3){Kh(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(zt===null||!zt.has(r))){e=wi(t,e),e=m1(n,e,1),n=Ht(n,e,1),e=rn(),n!==null&&(qs(n,1,e),hn(n,e));break}}n=n.return}}function d3(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=rn(),e.pingedLanes|=e.suspendedLanes&t,Be===e&&(Fe&t)===t&&(Re===4||Re===3&&(Fe&130023424)===Fe&&500>Pe()-Fd?br(e,0):Wd|=t),hn(e,n)}function L1(e,n){n===0&&(e.mode&1?(n=oa,oa<<=1,!(oa&130023424)&&(oa=4194304)):n=1);var t=rn();e=xt(e,n),e!==null&&(qs(e,n,t),hn(e,t))}function f3(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),L1(e,t)}function h3(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(N(314))}r!==null&&r.delete(n),L1(e,t)}var O1;O1=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||dn.current)un=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return un=!1,e3(e,n,t);un=!!(e.flags&131072)}else un=!1,ge&&n.flags&1048576&&Vg(n,uo,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Fa(e,n),e=n.pendingProps;var i=yi(n,Xe.current);mi(n,t),i=Ld(null,n,r,e,i,t);var s=Od();return n.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,fn(r)?(s=!0,lo(n)):s=!1,n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Id(n),i.updater=Yo,n.stateNode=i,i._reactInternals=n,tu(n,r,e,t),n=su(null,n,r,!0,s,t)):(n.tag=0,ge&&s&&jd(n),nn(null,n,i,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Fa(e,n),e=n.pendingProps,i=r._init,r=i(r._payload),n.type=r,i=n.tag=m3(r),e=Un(r,e),i){case 0:n=iu(null,n,r,e,t);break e;case 1:n=Uh(null,n,r,e,t);break e;case 11:n=_h(null,n,r,e,t);break e;case 14:n=Bh(null,n,r,Un(r.type,e),t);break e}throw Error(N(306,r,""))}return n;case 0:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:Un(r,i),iu(e,n,r,i,t);case 1:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:Un(r,i),Uh(e,n,r,i,t);case 3:e:{if(b1(n),e===null)throw Error(N(387));r=n.pendingProps,s=n.memoizedState,i=s.element,$g(e,n),po(n,r,null,t);var a=n.memoizedState;if(r=a.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},n.updateQueue.baseState=s,n.memoizedState=s,n.flags&256){i=wi(Error(N(423)),n),n=Vh(e,n,r,t,i);break e}else if(r!==i){i=wi(Error(N(424)),n),n=Vh(e,n,r,t,i);break e}else for(vn=Gt(n.stateNode.containerInfo.firstChild),xn=n,ge=!0,Fn=null,t=Hg(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(bi(),r===i){n=St(e,n,t);break e}nn(e,n,r,t)}n=n.child}return n;case 5:return Jg(n),e===null&&Zc(n),r=n.type,i=n.pendingProps,s=e!==null?e.memoizedProps:null,a=i.children,qc(r,i)?a=null:s!==null&&qc(r,s)&&(n.flags|=32),y1(e,n),nn(e,n,a,t),n.child;case 6:return e===null&&Zc(n),null;case 13:return x1(e,n,t);case 4:return Md(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=xi(n,null,r,t):nn(e,n,r,t),n.child;case 11:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:Un(r,i),_h(e,n,r,i,t);case 7:return nn(e,n,n.pendingProps,t),n.child;case 8:return nn(e,n,n.pendingProps.children,t),n.child;case 12:return nn(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,i=n.pendingProps,s=n.memoizedProps,a=i.value,de(fo,r._currentValue),r._currentValue=a,s!==null)if($n(s.value,a)){if(s.children===i.children&&!dn.current){n=St(e,n,t);break e}}else for(s=n.child,s!==null&&(s.return=n);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===r){if(s.tag===1){l=ht(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),eu(s.return,t,n),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===n.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(N(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),eu(a,t,n),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===n){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}nn(e,n,i.children,t),n=n.child}return n;case 9:return i=n.type,r=n.pendingProps.children,mi(n,t),i=Ln(i),r=r(i),n.flags|=1,nn(e,n,r,t),n.child;case 14:return r=n.type,i=Un(r,n.pendingProps),i=Un(r.type,i),Bh(e,n,r,i,t);case 15:return g1(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:Un(r,i),Fa(e,n),n.tag=1,fn(r)?(e=!0,lo(n)):e=!1,mi(n,t),h1(n,r,i),tu(n,r,i,t),su(null,n,r,!0,e,t);case 19:return S1(e,n,t);case 22:return v1(e,n,t)}throw Error(N(156,n.tag))};function _1(e,n){return ug(e,n)}function p3(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Dn(e,n,t,r){return new p3(e,n,t,r)}function $d(e){return e=e.prototype,!(!e||!e.isReactComponent)}function m3(e){if(typeof e=="function")return $d(e)?1:0;if(e!=null){if(e=e.$$typeof,e===dd)return 11;if(e===fd)return 14}return 2}function Jt(e,n){var t=e.alternate;return t===null?(t=Dn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function za(e,n,t,r,i,s){var a=2;if(r=e,typeof e=="function")$d(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case $r:return xr(t.children,i,s,n);case ud:a=8,i|=8;break;case Cc:return e=Dn(12,t,n,i|2),e.elementType=Cc,e.lanes=s,e;case Tc:return e=Dn(13,t,n,i),e.elementType=Tc,e.lanes=s,e;case Pc:return e=Dn(19,t,n,i),e.elementType=Pc,e.lanes=s,e;case J0:return Zo(t,i,s,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case z0:a=10;break e;case $0:a=9;break e;case dd:a=11;break e;case fd:a=14;break e;case Nt:a=16,r=null;break e}throw Error(N(130,e==null?e:typeof e,""))}return n=Dn(a,t,n,i),n.elementType=e,n.type=r,n.lanes=s,n}function xr(e,n,t,r){return e=Dn(7,e,r,n),e.lanes=t,e}function Zo(e,n,t,r){return e=Dn(22,e,r,n),e.elementType=J0,e.lanes=t,e.stateNode={isHidden:!1},e}function Jl(e,n,t){return e=Dn(6,e,null,n),e.lanes=t,e}function ql(e,n,t){return n=Dn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function g3(e,n,t,r,i){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Pl(0),this.expirationTimes=Pl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pl(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Jd(e,n,t,r,i,s,a,o,l){return e=new g3(e,n,t,o,l),n===1?(n=1,s===!0&&(n|=8)):n=0,s=Dn(3,null,null,n),e.current=s,s.stateNode=e,s.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Id(s),e}function v3(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zr,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function B1(e){if(!e)return Qt;e=e._reactInternals;e:{if(Rr(e)!==e||e.tag!==1)throw Error(N(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(fn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(N(171))}if(e.tag===1){var t=e.type;if(fn(t))return Bg(e,t,n)}return n}function U1(e,n,t,r,i,s,a,o,l){return e=Jd(t,r,!0,e,i,s,a,o,l),e.context=B1(null),t=e.current,r=rn(),i=$t(t),s=ht(r,i),s.callback=n??null,Ht(t,s,i),e.current.lanes=i,qs(e,i,r),hn(e,r),e}function el(e,n,t,r){var i=n.current,s=rn(),a=$t(i);return t=B1(t),n.context===null?n.context=t:n.pendingContext=t,n=ht(s,a),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Ht(i,n,a),e!==null&&(zn(e,i,a,s),Ua(e,i,a)),a}function wo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Yh(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function qd(e,n){Yh(e,n),(e=e.alternate)&&Yh(e,n)}function y3(){return null}var V1=typeof reportError=="function"?reportError:function(e){console.error(e)};function Kd(e){this._internalRoot=e}nl.prototype.render=Kd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(N(409));el(e,n,null,null)};nl.prototype.unmount=Kd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Tr(function(){el(null,e,null,null)}),n[bt]=null}};function nl(e){this._internalRoot=e}nl.prototype.unstable_scheduleHydration=function(e){if(e){var n=vg();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Lt.length&&n!==0&&n<Lt[t].priority;t++);Lt.splice(t,0,e),t===0&&bg(e)}};function Yd(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function tl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Qh(){}function b3(e,n,t,r,i){if(i){if(typeof r=="function"){var s=r;r=function(){var u=wo(a);s.call(u)}}var a=U1(n,r,e,0,null,!1,!1,"",Qh);return e._reactRootContainer=a,e[bt]=a.current,Cs(e.nodeType===8?e.parentNode:e),Tr(),a}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var o=r;r=function(){var u=wo(l);o.call(u)}}var l=Jd(e,0,!1,null,null,!1,!1,"",Qh);return e._reactRootContainer=l,e[bt]=l.current,Cs(e.nodeType===8?e.parentNode:e),Tr(function(){el(n,l,t,r)}),l}function rl(e,n,t,r,i){var s=t._reactRootContainer;if(s){var a=s;if(typeof i=="function"){var o=i;i=function(){var l=wo(a);o.call(l)}}el(n,a,e,i)}else a=b3(t,n,e,i,r);return wo(a)}mg=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Yi(n.pendingLanes);t!==0&&(md(n,t|1),hn(n,Pe()),!(se&6)&&(ji=Pe()+500,rr()))}break;case 13:Tr(function(){var r=xt(e,1);if(r!==null){var i=rn();zn(r,e,1,i)}}),qd(e,1)}};gd=function(e){if(e.tag===13){var n=xt(e,134217728);if(n!==null){var t=rn();zn(n,e,134217728,t)}qd(e,134217728)}};gg=function(e){if(e.tag===13){var n=$t(e),t=xt(e,n);if(t!==null){var r=rn();zn(t,e,n,r)}qd(e,n)}};vg=function(){return oe};yg=function(e,n){var t=oe;try{return oe=e,n()}finally{oe=t}};Bc=function(e,n,t){switch(n){case"input":if(Mc(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var i=Jo(r);if(!i)throw Error(N(90));K0(r),Mc(r,i)}}}break;case"textarea":Q0(e,t);break;case"select":n=t.value,n!=null&&di(e,!!t.multiple,n,!1)}};ig=Gd;sg=Tr;var x3={usingClientEntryPoint:!1,Events:[Ys,Yr,Jo,tg,rg,Gd]},zi={findFiberByHostInstance:pr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},S3={bundleType:zi.bundleType,version:zi.version,rendererPackageName:zi.rendererPackageName,rendererConfig:zi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:kt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=lg(e),e===null?null:e.stateNode},findFiberByHostInstance:zi.findFiberByHostInstance||y3,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ya=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ya.isDisabled&&ya.supportsFiber)try{Go=ya.inject(S3),nt=ya}catch{}}kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=x3;kn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Yd(n))throw Error(N(200));return v3(e,n,null,t)};kn.createRoot=function(e,n){if(!Yd(e))throw Error(N(299));var t=!1,r="",i=V1;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),n=Jd(e,1,!1,null,null,t,!1,r,i),e[bt]=n.current,Cs(e.nodeType===8?e.parentNode:e),new Kd(n)};kn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(N(188)):(e=Object.keys(e).join(","),Error(N(268,e)));return e=lg(n),e=e===null?null:e.stateNode,e};kn.flushSync=function(e){return Tr(e)};kn.hydrate=function(e,n,t){if(!tl(n))throw Error(N(200));return rl(null,e,n,!0,t)};kn.hydrateRoot=function(e,n,t){if(!Yd(e))throw Error(N(405));var r=t!=null&&t.hydratedSources||null,i=!1,s="",a=V1;if(t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),n=U1(n,null,e,1,t??null,i,!1,s,a),e[bt]=n.current,Cs(e),r)for(e=0;e<r.length;e++)t=r[e],i=t._getVersion,i=i(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,i]:n.mutableSourceEagerHydrationData.push(t,i);return new nl(n)};kn.render=function(e,n,t){if(!tl(n))throw Error(N(200));return rl(null,e,n,!1,t)};kn.unmountComponentAtNode=function(e){if(!tl(e))throw Error(N(40));return e._reactRootContainer?(Tr(function(){rl(null,null,e,!1,function(){e._reactRootContainer=null,e[bt]=null})}),!0):!1};kn.unstable_batchedUpdates=Gd;kn.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!tl(t))throw Error(N(200));if(e==null||e._reactInternals===void 0)throw Error(N(38));return rl(e,n,t,!1,r)};kn.version="18.3.1-next-f1338f8080-20240426";function W1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(W1)}catch(e){console.error(e)}}W1(),W0.exports=kn;var w3=W0.exports,F1,Xh=w3;F1=Xh.createRoot,Xh.hydrateRoot;/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ls(){return Ls=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},Ls.apply(null,arguments)}var Ut;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Ut||(Ut={}));const Zh="popstate";function j3(e){e===void 0&&(e={});function n(i,s){let{pathname:a="/",search:o="",hash:l=""}=Lr(i.location.hash.substr(1));return!a.startsWith("/")&&!a.startsWith(".")&&(a="/"+a),vu("",{pathname:a,search:o,hash:l},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function t(i,s){let a=i.document.querySelector("base"),o="";if(a&&a.getAttribute("href")){let l=i.location.href,u=l.indexOf("#");o=u===-1?l:l.slice(0,u)}return o+"#"+(typeof s=="string"?s:jo(s))}function r(i,s){Qd(i.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(s)+")")}return E3(n,t,r,e)}function Se(e,n){if(e===!1||e===null||typeof e>"u")throw new Error(n)}function Qd(e,n){if(!e){typeof console<"u"&&console.warn(n);try{throw new Error(n)}catch{}}}function k3(){return Math.random().toString(36).substr(2,8)}function ep(e,n){return{usr:e.state,key:e.key,idx:n}}function vu(e,n,t,r){return t===void 0&&(t=null),Ls({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof n=="string"?Lr(n):n,{state:t,key:n&&n.key||r||k3()})}function jo(e){let{pathname:n="/",search:t="",hash:r=""}=e;return t&&t!=="?"&&(n+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(n+=r.charAt(0)==="#"?r:"#"+r),n}function Lr(e){let n={};if(e){let t=e.indexOf("#");t>=0&&(n.hash=e.substr(t),e=e.substr(0,t));let r=e.indexOf("?");r>=0&&(n.search=e.substr(r),e=e.substr(0,r)),e&&(n.pathname=e)}return n}function E3(e,n,t,r){r===void 0&&(r={});let{window:i=document.defaultView,v5Compat:s=!1}=r,a=i.history,o=Ut.Pop,l=null,u=d();u==null&&(u=0,a.replaceState(Ls({},a.state,{idx:u}),""));function d(){return(a.state||{idx:null}).idx}function f(){o=Ut.Pop;let v=d(),p=v==null?null:v-u;u=v,l&&l({action:o,location:y.location,delta:p})}function h(v,p){o=Ut.Push;let b=vu(y.location,v,p);t&&t(b,v),u=d()+1;let x=ep(b,u),S=y.createHref(b);try{a.pushState(x,"",S)}catch(j){if(j instanceof DOMException&&j.name==="DataCloneError")throw j;i.location.assign(S)}s&&l&&l({action:o,location:y.location,delta:1})}function m(v,p){o=Ut.Replace;let b=vu(y.location,v,p);t&&t(b,v),u=d();let x=ep(b,u),S=y.createHref(b);a.replaceState(x,"",S),s&&l&&l({action:o,location:y.location,delta:0})}function g(v){let p=i.location.origin!=="null"?i.location.origin:i.location.href,b=typeof v=="string"?v:jo(v);return b=b.replace(/ $/,"%20"),Se(p,"No window.location.(origin|href) available to create URL for href: "+b),new URL(b,p)}let y={get action(){return o},get location(){return e(i,a)},listen(v){if(l)throw new Error("A history only accepts one active listener");return i.addEventListener(Zh,f),l=v,()=>{i.removeEventListener(Zh,f),l=null}},createHref(v){return n(i,v)},createURL:g,encodeLocation(v){let p=g(v);return{pathname:p.pathname,search:p.search,hash:p.hash}},push:h,replace:m,go(v){return a.go(v)}};return y}var np;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(np||(np={}));function C3(e,n,t){return t===void 0&&(t="/"),T3(e,n,t)}function T3(e,n,t,r){let i=typeof n=="string"?Lr(n):n,s=ki(i.pathname||"/",t);if(s==null)return null;let a=G1(e);P3(a);let o=null,l=U3(s);for(let u=0;o==null&&u<a.length;++u)o=_3(a[u],l);return o}function G1(e,n,t,r){n===void 0&&(n=[]),t===void 0&&(t=[]),r===void 0&&(r="");let i=(s,a,o)=>{let l={relativePath:o===void 0?s.path||"":o,caseSensitive:s.caseSensitive===!0,childrenIndex:a,route:s};l.relativePath.startsWith("/")&&(Se(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let u=qt([r,l.relativePath]),d=t.concat(l);s.children&&s.children.length>0&&(Se(s.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),G1(s.children,n,d,u)),!(s.path==null&&!s.index)&&n.push({path:u,score:L3(u,s.index),routesMeta:d})};return e.forEach((s,a)=>{var o;if(s.path===""||!((o=s.path)!=null&&o.includes("?")))i(s,a);else for(let l of H1(s.path))i(s,a,l)}),n}function H1(e){let n=e.split("/");if(n.length===0)return[];let[t,...r]=n,i=t.endsWith("?"),s=t.replace(/\?$/,"");if(r.length===0)return i?[s,""]:[s];let a=H1(r.join("/")),o=[];return o.push(...a.map(l=>l===""?s:[s,l].join("/"))),i&&o.push(...a),o.map(l=>e.startsWith("/")&&l===""?"/":l)}function P3(e){e.sort((n,t)=>n.score!==t.score?t.score-n.score:O3(n.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const A3=/^:[\w-]+$/,I3=3,M3=2,D3=1,N3=10,R3=-2,tp=e=>e==="*";function L3(e,n){let t=e.split("/"),r=t.length;return t.some(tp)&&(r+=R3),n&&(r+=M3),t.filter(i=>!tp(i)).reduce((i,s)=>i+(A3.test(s)?I3:s===""?D3:N3),r)}function O3(e,n){return e.length===n.length&&e.slice(0,-1).every((r,i)=>r===n[i])?e[e.length-1]-n[n.length-1]:0}function _3(e,n,t){let{routesMeta:r}=e,i={},s="/",a=[];for(let o=0;o<r.length;++o){let l=r[o],u=o===r.length-1,d=s==="/"?n:n.slice(s.length)||"/",f=yu({path:l.relativePath,caseSensitive:l.caseSensitive,end:u},d),h=l.route;if(!f)return null;Object.assign(i,f.params),a.push({params:i,pathname:qt([s,f.pathname]),pathnameBase:F3(qt([s,f.pathnameBase])),route:h}),f.pathnameBase!=="/"&&(s=qt([s,f.pathnameBase]))}return a}function yu(e,n){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[t,r]=B3(e.path,e.caseSensitive,e.end),i=n.match(t);if(!i)return null;let s=i[0],a=s.replace(/(.)\/+$/,"$1"),o=i.slice(1);return{params:r.reduce((u,d,f)=>{let{paramName:h,isOptional:m}=d;if(h==="*"){let y=o[f]||"";a=s.slice(0,s.length-y.length).replace(/(.)\/+$/,"$1")}const g=o[f];return m&&!g?u[h]=void 0:u[h]=(g||"").replace(/%2F/g,"/"),u},{}),pathname:s,pathnameBase:a,pattern:e}}function B3(e,n,t){n===void 0&&(n=!1),t===void 0&&(t=!0),Qd(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],i="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(a,o,l)=>(r.push({paramName:o,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),i+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?i+="\\/*$":e!==""&&e!=="/"&&(i+="(?:(?=\\/|$))"),[new RegExp(i,n?void 0:"i"),r]}function U3(e){try{return e.split("/").map(n=>decodeURIComponent(n).replace(/\//g,"%2F")).join("/")}catch(n){return Qd(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+n+").")),e}}function ki(e,n){if(n==="/")return e;if(!e.toLowerCase().startsWith(n.toLowerCase()))return null;let t=n.endsWith("/")?n.length-1:n.length,r=e.charAt(t);return r&&r!=="/"?null:e.slice(t)||"/"}function V3(e,n){n===void 0&&(n="/");let{pathname:t,search:r="",hash:i=""}=typeof e=="string"?Lr(e):e,s;return t?(t=z1(t),t.startsWith("/")?s=rp(t.substring(1),"/"):s=rp(t,n)):s=n,{pathname:s,search:G3(r),hash:H3(i)}}function rp(e,n){let t=n.replace(/\/+$/,"").split("/");return e.split("/").forEach(i=>{i===".."?t.length>1&&t.pop():i!=="."&&t.push(i)}),t.length>1?t.join("/"):"/"}function Kl(e,n,t,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+n+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function W3(e){return e.filter((n,t)=>t===0||n.route.path&&n.route.path.length>0)}function Xd(e,n){let t=W3(e);return n?t.map((r,i)=>i===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function Zd(e,n,t,r){r===void 0&&(r=!1);let i;typeof e=="string"?i=Lr(e):(i=Ls({},e),Se(!i.pathname||!i.pathname.includes("?"),Kl("?","pathname","search",i)),Se(!i.pathname||!i.pathname.includes("#"),Kl("#","pathname","hash",i)),Se(!i.search||!i.search.includes("#"),Kl("#","search","hash",i)));let s=e===""||i.pathname==="",a=s?"/":i.pathname,o;if(a==null)o=t;else{let f=n.length-1;if(!r&&a.startsWith("..")){let h=a.split("/");for(;h[0]==="..";)h.shift(),f-=1;i.pathname=h.join("/")}o=f>=0?n[f]:"/"}let l=V3(i,o),u=a&&a!=="/"&&a.endsWith("/"),d=(s||a===".")&&t.endsWith("/");return!l.pathname.endsWith("/")&&(u||d)&&(l.pathname+="/"),l}const z1=e=>e.replace(/\/\/+/g,"/"),qt=e=>z1(e.join("/")),F3=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),G3=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,H3=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function z3(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const $1=["post","put","patch","delete"];new Set($1);const $3=["get",...$1];new Set($3);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Os(){return Os=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},Os.apply(null,arguments)}const il=w.createContext(null),J1=w.createContext(null),Et=w.createContext(null),sl=w.createContext(null),Ct=w.createContext({outlet:null,matches:[],isDataRoute:!1}),q1=w.createContext(null);function J3(e,n){let{relative:t}=n===void 0?{}:n;Ri()||Se(!1);let{basename:r,navigator:i}=w.useContext(Et),{hash:s,pathname:a,search:o}=al(e,{relative:t}),l=a;return r!=="/"&&(l=a==="/"?r:qt([r,a])),i.createHref({pathname:l,search:o,hash:s})}function Ri(){return w.useContext(sl)!=null}function Tt(){return Ri()||Se(!1),w.useContext(sl).location}function K1(e){w.useContext(Et).static||w.useLayoutEffect(e)}function Or(){let{isDataRoute:e}=w.useContext(Ct);return e?ox():q3()}function q3(){Ri()||Se(!1);let e=w.useContext(il),{basename:n,future:t,navigator:r}=w.useContext(Et),{matches:i}=w.useContext(Ct),{pathname:s}=Tt(),a=JSON.stringify(Xd(i,t.v7_relativeSplatPath)),o=w.useRef(!1);return K1(()=>{o.current=!0}),w.useCallback(function(u,d){if(d===void 0&&(d={}),!o.current)return;if(typeof u=="number"){r.go(u);return}let f=Zd(u,JSON.parse(a),s,d.relative==="path");e==null&&n!=="/"&&(f.pathname=f.pathname==="/"?n:qt([n,f.pathname])),(d.replace?r.replace:r.push)(f,d.state,d)},[n,r,a,s,e])}function K3(){let{matches:e}=w.useContext(Ct),n=e[e.length-1];return n?n.params:{}}function al(e,n){let{relative:t}=n===void 0?{}:n,{future:r}=w.useContext(Et),{matches:i}=w.useContext(Ct),{pathname:s}=Tt(),a=JSON.stringify(Xd(i,r.v7_relativeSplatPath));return w.useMemo(()=>Zd(e,JSON.parse(a),s,t==="path"),[e,a,s,t])}function Y3(e,n){return Q3(e,n)}function Q3(e,n,t,r){Ri()||Se(!1);let{navigator:i}=w.useContext(Et),{matches:s}=w.useContext(Ct),a=s[s.length-1],o=a?a.params:{};a&&a.pathname;let l=a?a.pathnameBase:"/";a&&a.route;let u=Tt(),d;if(n){var f;let v=typeof n=="string"?Lr(n):n;l==="/"||(f=v.pathname)!=null&&f.startsWith(l)||Se(!1),d=v}else d=u;let h=d.pathname||"/",m=h;if(l!=="/"){let v=l.replace(/^\//,"").split("/");m="/"+h.replace(/^\//,"").split("/").slice(v.length).join("/")}let g=C3(e,{pathname:m}),y=tx(g&&g.map(v=>Object.assign({},v,{params:Object.assign({},o,v.params),pathname:qt([l,i.encodeLocation?i.encodeLocation(v.pathname).pathname:v.pathname]),pathnameBase:v.pathnameBase==="/"?l:qt([l,i.encodeLocation?i.encodeLocation(v.pathnameBase).pathname:v.pathnameBase])})),s,t,r);return n&&y?w.createElement(sl.Provider,{value:{location:Os({pathname:"/",search:"",hash:"",state:null,key:"default"},d),navigationType:Ut.Pop}},y):y}function X3(){let e=ax(),n=z3(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),t=e instanceof Error?e.stack:null,i={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return w.createElement(w.Fragment,null,w.createElement("h2",null,"Unexpected Application Error!"),w.createElement("h3",{style:{fontStyle:"italic"}},n),t?w.createElement("pre",{style:i},t):null,null)}const Z3=w.createElement(X3,null);class ex extends w.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,t){return t.location!==n.location||t.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:t.error,location:t.location,revalidation:n.revalidation||t.revalidation}}componentDidCatch(n,t){console.error("React Router caught the following error during render",n,t)}render(){return this.state.error!==void 0?w.createElement(Ct.Provider,{value:this.props.routeContext},w.createElement(q1.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function nx(e){let{routeContext:n,match:t,children:r}=e,i=w.useContext(il);return i&&i.static&&i.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=t.route.id),w.createElement(Ct.Provider,{value:n},r)}function tx(e,n,t,r){var i;if(n===void 0&&(n=[]),t===void 0&&(t=null),r===void 0&&(r=null),e==null){var s;if(!t)return null;if(t.errors)e=t.matches;else if((s=r)!=null&&s.v7_partialHydration&&n.length===0&&!t.initialized&&t.matches.length>0)e=t.matches;else return null}let a=e,o=(i=t)==null?void 0:i.errors;if(o!=null){let d=a.findIndex(f=>f.route.id&&(o==null?void 0:o[f.route.id])!==void 0);d>=0||Se(!1),a=a.slice(0,Math.min(a.length,d+1))}let l=!1,u=-1;if(t&&r&&r.v7_partialHydration)for(let d=0;d<a.length;d++){let f=a[d];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(u=d),f.route.id){let{loaderData:h,errors:m}=t,g=f.route.loader&&h[f.route.id]===void 0&&(!m||m[f.route.id]===void 0);if(f.route.lazy||g){l=!0,u>=0?a=a.slice(0,u+1):a=[a[0]];break}}}return a.reduceRight((d,f,h)=>{let m,g=!1,y=null,v=null;t&&(m=o&&f.route.id?o[f.route.id]:void 0,y=f.route.errorElement||Z3,l&&(u<0&&h===0?(lx("route-fallback"),g=!0,v=null):u===h&&(g=!0,v=f.route.hydrateFallbackElement||null)));let p=n.concat(a.slice(0,h+1)),b=()=>{let x;return m?x=y:g?x=v:f.route.Component?x=w.createElement(f.route.Component,null):f.route.element?x=f.route.element:x=d,w.createElement(nx,{match:f,routeContext:{outlet:d,matches:p,isDataRoute:t!=null},children:x})};return t&&(f.route.ErrorBoundary||f.route.errorElement||h===0)?w.createElement(ex,{location:t.location,revalidation:t.revalidation,component:y,error:m,children:b(),routeContext:{outlet:null,matches:p,isDataRoute:!0}}):b()},null)}var Y1=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(Y1||{}),Q1=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(Q1||{});function rx(e){let n=w.useContext(il);return n||Se(!1),n}function ix(e){let n=w.useContext(J1);return n||Se(!1),n}function sx(e){let n=w.useContext(Ct);return n||Se(!1),n}function X1(e){let n=sx(),t=n.matches[n.matches.length-1];return t.route.id||Se(!1),t.route.id}function ax(){var e;let n=w.useContext(q1),t=ix(),r=X1();return n!==void 0?n:(e=t.errors)==null?void 0:e[r]}function ox(){let{router:e}=rx(Y1.UseNavigateStable),n=X1(Q1.UseNavigateStable),t=w.useRef(!1);return K1(()=>{t.current=!0}),w.useCallback(function(i,s){s===void 0&&(s={}),t.current&&(typeof i=="number"?e.navigate(i):e.navigate(i,Os({fromRouteId:n},s)))},[e,n])}const ip={};function lx(e,n,t){ip[e]||(ip[e]=!0)}function cx(e,n){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function ux(e){let{to:n,replace:t,state:r,relative:i}=e;Ri()||Se(!1);let{future:s,static:a}=w.useContext(Et),{matches:o}=w.useContext(Ct),{pathname:l}=Tt(),u=Or(),d=Zd(n,Xd(o,s.v7_relativeSplatPath),l,i==="path"),f=JSON.stringify(d);return w.useEffect(()=>u(JSON.parse(f),{replace:t,state:r,relative:i}),[u,f,i,t,r]),null}function ln(e){Se(!1)}function dx(e){let{basename:n="/",children:t=null,location:r,navigationType:i=Ut.Pop,navigator:s,static:a=!1,future:o}=e;Ri()&&Se(!1);let l=n.replace(/^\/*/,"/"),u=w.useMemo(()=>({basename:l,navigator:s,static:a,future:Os({v7_relativeSplatPath:!1},o)}),[l,o,s,a]);typeof r=="string"&&(r=Lr(r));let{pathname:d="/",search:f="",hash:h="",state:m=null,key:g="default"}=r,y=w.useMemo(()=>{let v=ki(d,l);return v==null?null:{location:{pathname:v,search:f,hash:h,state:m,key:g},navigationType:i}},[l,d,f,h,m,g,i]);return y==null?null:w.createElement(Et.Provider,{value:u},w.createElement(sl.Provider,{children:t,value:y}))}function fx(e){let{children:n,location:t}=e;return Y3(bu(n),t)}new Promise(()=>{});function bu(e,n){n===void 0&&(n=[]);let t=[];return w.Children.forEach(e,(r,i)=>{if(!w.isValidElement(r))return;let s=[...n,i];if(r.type===w.Fragment){t.push.apply(t,bu(r.props.children,s));return}r.type!==ln&&Se(!1),!r.props.index||!r.props.children||Se(!1);let a={id:r.props.id||s.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(a.children=bu(r.props.children,s)),t.push(a)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ko(){return ko=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},ko.apply(null,arguments)}function Z1(e,n){if(e==null)return{};var t={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(n.indexOf(r)!==-1)continue;t[r]=e[r]}return t}function hx(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function px(e,n){return e.button===0&&(!n||n==="_self")&&!hx(e)}function xu(e){return e===void 0&&(e=""),new URLSearchParams(typeof e=="string"||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((n,t)=>{let r=e[t];return n.concat(Array.isArray(r)?r.map(i=>[t,i]):[[t,r]])},[]))}function mx(e,n){let t=xu(e);return n&&n.forEach((r,i)=>{t.has(i)||n.getAll(i).forEach(s=>{t.append(i,s)})}),t}const gx=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],vx=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],yx="6";try{window.__reactRouterVersion=yx}catch{}const bx=w.createContext({isTransitioning:!1}),xx="startTransition",sp=db[xx];function Sx(e){let{basename:n,children:t,future:r,window:i}=e,s=w.useRef();s.current==null&&(s.current=j3({window:i,v5Compat:!0}));let a=s.current,[o,l]=w.useState({action:a.action,location:a.location}),{v7_startTransition:u}=r||{},d=w.useCallback(f=>{u&&sp?sp(()=>l(f)):l(f)},[l,u]);return w.useLayoutEffect(()=>a.listen(d),[a,d]),w.useEffect(()=>cx(r),[r]),w.createElement(dx,{basename:n,children:t,location:o.location,navigationType:o.action,navigator:a,future:r})}const wx=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",jx=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Zn=w.forwardRef(function(n,t){let{onClick:r,relative:i,reloadDocument:s,replace:a,state:o,target:l,to:u,preventScrollReset:d,viewTransition:f}=n,h=Z1(n,gx),{basename:m}=w.useContext(Et),g,y=!1;if(typeof u=="string"&&jx.test(u)&&(g=u,wx))try{let x=new URL(window.location.href),S=u.startsWith("//")?new URL(x.protocol+u):new URL(u),j=ki(S.pathname,m);S.origin===x.origin&&j!=null?u=j+S.search+S.hash:y=!0}catch{}let v=J3(u,{relative:i}),p=Ex(u,{replace:a,state:o,target:l,preventScrollReset:d,relative:i,viewTransition:f});function b(x){r&&r(x),x.defaultPrevented||p(x)}return w.createElement("a",ko({},h,{href:g||v,onClick:y||s?r:b,ref:t,target:l}))}),Eo=w.forwardRef(function(n,t){let{"aria-current":r="page",caseSensitive:i=!1,className:s="",end:a=!1,style:o,to:l,viewTransition:u,children:d}=n,f=Z1(n,vx),h=al(l,{relative:f.relative}),m=Tt(),g=w.useContext(J1),{navigator:y,basename:v}=w.useContext(Et),p=g!=null&&Cx(h)&&u===!0,b=y.encodeLocation?y.encodeLocation(h).pathname:h.pathname,x=m.pathname,S=g&&g.navigation&&g.navigation.location?g.navigation.location.pathname:null;i||(x=x.toLowerCase(),S=S?S.toLowerCase():null,b=b.toLowerCase()),S&&v&&(S=ki(S,v)||S);const j=b!=="/"&&b.endsWith("/")?b.length-1:b.length;let E=x===b||!a&&x.startsWith(b)&&x.charAt(j)==="/",C=S!=null&&(S===b||!a&&S.startsWith(b)&&S.charAt(b.length)==="/"),k={isActive:E,isPending:C,isTransitioning:p},T=E?r:void 0,P;typeof s=="function"?P=s(k):P=[s,E?"active":null,C?"pending":null,p?"transitioning":null].filter(Boolean).join(" ");let R=typeof o=="function"?o(k):o;return w.createElement(Zn,ko({},f,{"aria-current":T,className:P,ref:t,style:R,to:l,viewTransition:u}),typeof d=="function"?d(k):d)});var Su;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Su||(Su={}));var ap;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(ap||(ap={}));function kx(e){let n=w.useContext(il);return n||Se(!1),n}function Ex(e,n){let{target:t,replace:r,state:i,preventScrollReset:s,relative:a,viewTransition:o}=n===void 0?{}:n,l=Or(),u=Tt(),d=al(e,{relative:a});return w.useCallback(f=>{if(px(f,t)){f.preventDefault();let h=r!==void 0?r:jo(u)===jo(d);l(e,{replace:h,state:i,preventScrollReset:s,relative:a,viewTransition:o})}},[u,l,d,r,i,t,e,s,a,o])}function ol(e){let n=w.useRef(xu(e)),t=w.useRef(!1),r=Tt(),i=w.useMemo(()=>mx(r.search,t.current?null:n.current),[r.search]),s=Or(),a=w.useCallback((o,l)=>{const u=xu(typeof o=="function"?o(i):o);t.current=!0,s("?"+u,l)},[s,i]);return[i,a]}function Cx(e,n){n===void 0&&(n={});let t=w.useContext(bx);t==null&&Se(!1);let{basename:r}=kx(Su.useViewTransitionState),i=al(e,{relative:n.relative});if(!t.isTransitioning)return!1;let s=ki(t.currentLocation.pathname,r)||t.currentLocation.pathname,a=ki(t.nextLocation.pathname,r)||t.nextLocation.pathname;return yu(i.pathname,a)!=null||yu(i.pathname,s)!=null}const ef=w.createContext({});function nf(e){const n=w.useRef(null);return n.current===null&&(n.current=e()),n.current}const ll=w.createContext(null),tf=w.createContext({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"});class Tx extends w.Component{getSnapshotBeforeUpdate(n){const t=this.props.childRef.current;if(t&&n.isPresent&&!this.props.isPresent){const r=this.props.sizeRef.current;r.height=t.offsetHeight||0,r.width=t.offsetWidth||0,r.top=t.offsetTop,r.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function Px({children:e,isPresent:n}){const t=w.useId(),r=w.useRef(null),i=w.useRef({width:0,height:0,top:0,left:0}),{nonce:s}=w.useContext(tf);return w.useInsertionEffect(()=>{const{width:a,height:o,top:l,left:u}=i.current;if(n||!r.current||!a||!o)return;r.current.dataset.motionPopId=t;const d=document.createElement("style");return s&&(d.nonce=s),document.head.appendChild(d),d.sheet&&d.sheet.insertRule(`
          [data-motion-pop-id="${t}"] {
            position: absolute !important;
            width: ${a}px !important;
            height: ${o}px !important;
            top: ${l}px !important;
            left: ${u}px !important;
          }
        `),()=>{document.head.removeChild(d)}},[n]),c.jsx(Tx,{isPresent:n,childRef:r,sizeRef:i,children:w.cloneElement(e,{ref:r})})}const Ax=({children:e,initial:n,isPresent:t,onExitComplete:r,custom:i,presenceAffectsLayout:s,mode:a})=>{const o=nf(Ix),l=w.useId(),u=w.useCallback(f=>{o.set(f,!0);for(const h of o.values())if(!h)return;r&&r()},[o,r]),d=w.useMemo(()=>({id:l,initial:n,isPresent:t,custom:i,onExitComplete:u,register:f=>(o.set(f,!1),()=>o.delete(f))}),s?[Math.random(),u]:[t,u]);return w.useMemo(()=>{o.forEach((f,h)=>o.set(h,!1))},[t]),w.useEffect(()=>{!t&&!o.size&&r&&r()},[t]),a==="popLayout"&&(e=c.jsx(Px,{isPresent:t,children:e})),c.jsx(ll.Provider,{value:d,children:e})};function Ix(){return new Map}function ev(e=!0){const n=w.useContext(ll);if(n===null)return[!0,null];const{isPresent:t,onExitComplete:r,register:i}=n,s=w.useId();w.useEffect(()=>{e&&i(s)},[e]);const a=w.useCallback(()=>e&&r&&r(s),[s,r,e]);return!t&&r?[!1,a]:[!0]}const ba=e=>e.key||"";function op(e){const n=[];return w.Children.forEach(e,t=>{w.isValidElement(t)&&n.push(t)}),n}const rf=typeof window<"u",nv=rf?w.useLayoutEffect:w.useEffect,Xt=({children:e,custom:n,initial:t=!0,onExitComplete:r,presenceAffectsLayout:i=!0,mode:s="sync",propagate:a=!1})=>{const[o,l]=ev(a),u=w.useMemo(()=>op(e),[e]),d=a&&!o?[]:u.map(ba),f=w.useRef(!0),h=w.useRef(u),m=nf(()=>new Map),[g,y]=w.useState(u),[v,p]=w.useState(u);nv(()=>{f.current=!1,h.current=u;for(let S=0;S<v.length;S++){const j=ba(v[S]);d.includes(j)?m.delete(j):m.get(j)!==!0&&m.set(j,!1)}},[v,d.length,d.join("-")]);const b=[];if(u!==g){let S=[...u];for(let j=0;j<v.length;j++){const E=v[j],C=ba(E);d.includes(C)||(S.splice(j,0,E),b.push(E))}s==="wait"&&b.length&&(S=b),p(op(S)),y(u);return}const{forceRender:x}=w.useContext(ef);return c.jsx(c.Fragment,{children:v.map(S=>{const j=ba(S),E=a&&!o?!1:u===v||d.includes(j),C=()=>{if(m.has(j))m.set(j,!0);else return;let k=!0;m.forEach(T=>{T||(k=!1)}),k&&(x==null||x(),p(h.current),a&&(l==null||l()),r&&r())};return c.jsx(Ax,{isPresent:E,initial:!f.current||t?void 0:!1,custom:E?void 0:n,presenceAffectsLayout:i,mode:s,onExitComplete:E?void 0:C,children:S},j)})})},Sn=e=>e;let tv=Sn;function sf(e){let n;return()=>(n===void 0&&(n=e()),n)}const Ei=(e,n,t)=>{const r=n-e;return r===0?1:(t-e)/r},pt=e=>e*1e3,mt=e=>e/1e3,Mx={useManualTiming:!1};function Dx(e){let n=new Set,t=new Set,r=!1,i=!1;const s=new WeakSet;let a={delta:0,timestamp:0,isProcessing:!1};function o(u){s.has(u)&&(l.schedule(u),e()),u(a)}const l={schedule:(u,d=!1,f=!1)=>{const m=f&&r?n:t;return d&&s.add(u),m.has(u)||m.add(u),u},cancel:u=>{t.delete(u),s.delete(u)},process:u=>{if(a=u,r){i=!0;return}r=!0,[n,t]=[t,n],n.forEach(o),n.clear(),r=!1,i&&(i=!1,l.process(u))}};return l}const xa=["read","resolveKeyframes","update","preRender","render","postRender"],Nx=40;function rv(e,n){let t=!1,r=!0;const i={delta:0,timestamp:0,isProcessing:!1},s=()=>t=!0,a=xa.reduce((p,b)=>(p[b]=Dx(s),p),{}),{read:o,resolveKeyframes:l,update:u,preRender:d,render:f,postRender:h}=a,m=()=>{const p=performance.now();t=!1,i.delta=r?1e3/60:Math.max(Math.min(p-i.timestamp,Nx),1),i.timestamp=p,i.isProcessing=!0,o.process(i),l.process(i),u.process(i),d.process(i),f.process(i),h.process(i),i.isProcessing=!1,t&&n&&(r=!1,e(m))},g=()=>{t=!0,r=!0,i.isProcessing||e(m)};return{schedule:xa.reduce((p,b)=>{const x=a[b];return p[b]=(S,j=!1,E=!1)=>(t||g(),x.schedule(S,j,E)),p},{}),cancel:p=>{for(let b=0;b<xa.length;b++)a[xa[b]].cancel(p)},state:i,steps:a}}const{schedule:me,cancel:Zt,state:We,steps:Yl}=rv(typeof requestAnimationFrame<"u"?requestAnimationFrame:Sn,!0),iv=w.createContext({strict:!1}),lp={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Ci={};for(const e in lp)Ci[e]={isEnabled:n=>lp[e].some(t=>!!n[t])};function Rx(e){for(const n in e)Ci[n]={...Ci[n],...e[n]}}const Lx=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function Co(e){return e.startsWith("while")||e.startsWith("drag")&&e!=="draggable"||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||Lx.has(e)}let sv=e=>!Co(e);function Ox(e){e&&(sv=n=>n.startsWith("on")?!Co(n):e(n))}try{Ox(require("@emotion/is-prop-valid").default)}catch{}function _x(e,n,t){const r={};for(const i in e)i==="values"&&typeof e.values=="object"||(sv(i)||t===!0&&Co(i)||!n&&!Co(i)||e.draggable&&i.startsWith("onDrag"))&&(r[i]=e[i]);return r}function Bx(e){if(typeof Proxy>"u")return e;const n=new Map,t=(...r)=>e(...r);return new Proxy(t,{get:(r,i)=>i==="create"?e:(n.has(i)||n.set(i,e(i)),n.get(i))})}const cl=w.createContext({});function _s(e){return typeof e=="string"||Array.isArray(e)}function ul(e){return e!==null&&typeof e=="object"&&typeof e.start=="function"}const af=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],of=["initial",...af];function dl(e){return ul(e.animate)||of.some(n=>_s(e[n]))}function av(e){return!!(dl(e)||e.variants)}function Ux(e,n){if(dl(e)){const{initial:t,animate:r}=e;return{initial:t===!1||_s(t)?t:void 0,animate:_s(r)?r:void 0}}return e.inherit!==!1?n:{}}function Vx(e){const{initial:n,animate:t}=Ux(e,w.useContext(cl));return w.useMemo(()=>({initial:n,animate:t}),[cp(n),cp(t)])}function cp(e){return Array.isArray(e)?e.join(" "):e}const Wx=Symbol.for("motionComponentSymbol");function ri(e){return e&&typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")}function Fx(e,n,t){return w.useCallback(r=>{r&&e.onMount&&e.onMount(r),n&&(r?n.mount(r):n.unmount()),t&&(typeof t=="function"?t(r):ri(t)&&(t.current=r))},[n])}const lf=e=>e.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),Gx="framerAppearId",ov="data-"+lf(Gx),{schedule:cf}=rv(queueMicrotask,!1),lv=w.createContext({});function Hx(e,n,t,r,i){var s,a;const{visualElement:o}=w.useContext(cl),l=w.useContext(iv),u=w.useContext(ll),d=w.useContext(tf).reducedMotion,f=w.useRef(null);r=r||l.renderer,!f.current&&r&&(f.current=r(e,{visualState:n,parent:o,props:t,presenceContext:u,blockInitialAnimation:u?u.initial===!1:!1,reducedMotionConfig:d}));const h=f.current,m=w.useContext(lv);h&&!h.projection&&i&&(h.type==="html"||h.type==="svg")&&zx(f.current,t,i,m);const g=w.useRef(!1);w.useInsertionEffect(()=>{h&&g.current&&h.update(t,u)});const y=t[ov],v=w.useRef(!!y&&!(!((s=window.MotionHandoffIsComplete)===null||s===void 0)&&s.call(window,y))&&((a=window.MotionHasOptimisedAnimation)===null||a===void 0?void 0:a.call(window,y)));return nv(()=>{h&&(g.current=!0,window.MotionIsMounted=!0,h.updateFeatures(),cf.render(h.render),v.current&&h.animationState&&h.animationState.animateChanges())}),w.useEffect(()=>{h&&(!v.current&&h.animationState&&h.animationState.animateChanges(),v.current&&(queueMicrotask(()=>{var p;(p=window.MotionHandoffMarkAsComplete)===null||p===void 0||p.call(window,y)}),v.current=!1))}),h}function zx(e,n,t,r){const{layoutId:i,layout:s,drag:a,dragConstraints:o,layoutScroll:l,layoutRoot:u}=n;e.projection=new t(e.latestValues,n["data-framer-portal-id"]?void 0:cv(e.parent)),e.projection.setOptions({layoutId:i,layout:s,alwaysMeasureLayout:!!a||o&&ri(o),visualElement:e,animationType:typeof s=="string"?s:"both",initialPromotionConfig:r,layoutScroll:l,layoutRoot:u})}function cv(e){if(e)return e.options.allowProjection!==!1?e.projection:cv(e.parent)}function $x({preloadedFeatures:e,createVisualElement:n,useRender:t,useVisualState:r,Component:i}){var s,a;e&&Rx(e);function o(u,d){let f;const h={...w.useContext(tf),...u,layoutId:Jx(u)},{isStatic:m}=h,g=Vx(u),y=r(u,m);if(!m&&rf){qx();const v=Kx(h);f=v.MeasureLayout,g.visualElement=Hx(i,y,h,n,v.ProjectionNode)}return c.jsxs(cl.Provider,{value:g,children:[f&&g.visualElement?c.jsx(f,{visualElement:g.visualElement,...h}):null,t(i,u,Fx(y,g.visualElement,d),y,m,g.visualElement)]})}o.displayName=`motion.${typeof i=="string"?i:`create(${(a=(s=i.displayName)!==null&&s!==void 0?s:i.name)!==null&&a!==void 0?a:""})`}`;const l=w.forwardRef(o);return l[Wx]=i,l}function Jx({layoutId:e}){const n=w.useContext(ef).id;return n&&e!==void 0?n+"-"+e:e}function qx(e,n){w.useContext(iv).strict}function Kx(e){const{drag:n,layout:t}=Ci;if(!n&&!t)return{};const r={...n,...t};return{MeasureLayout:n!=null&&n.isEnabled(e)||t!=null&&t.isEnabled(e)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}const Yx=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function uf(e){return typeof e!="string"||e.includes("-")?!1:!!(Yx.indexOf(e)>-1||/[A-Z]/u.test(e))}function up(e){const n=[{},{}];return e==null||e.values.forEach((t,r)=>{n[0][r]=t.get(),n[1][r]=t.getVelocity()}),n}function df(e,n,t,r){if(typeof n=="function"){const[i,s]=up(r);n=n(t!==void 0?t:e.custom,i,s)}if(typeof n=="string"&&(n=e.variants&&e.variants[n]),typeof n=="function"){const[i,s]=up(r);n=n(t!==void 0?t:e.custom,i,s)}return n}const wu=e=>Array.isArray(e),Qx=e=>!!(e&&typeof e=="object"&&e.mix&&e.toValue),Xx=e=>wu(e)?e[e.length-1]||0:e,Qe=e=>!!(e&&e.getVelocity);function $a(e){const n=Qe(e)?e.get():e;return Qx(n)?n.toValue():n}function Zx({scrapeMotionValuesFromProps:e,createRenderState:n,onUpdate:t},r,i,s){const a={latestValues:e6(r,i,s,e),renderState:n()};return t&&(a.onMount=o=>t({props:r,current:o,...a}),a.onUpdate=o=>t(o)),a}const uv=e=>(n,t)=>{const r=w.useContext(cl),i=w.useContext(ll),s=()=>Zx(e,n,r,i);return t?s():nf(s)};function e6(e,n,t,r){const i={},s=r(e,{});for(const h in s)i[h]=$a(s[h]);let{initial:a,animate:o}=e;const l=dl(e),u=av(e);n&&u&&!l&&e.inherit!==!1&&(a===void 0&&(a=n.initial),o===void 0&&(o=n.animate));let d=t?t.initial===!1:!1;d=d||a===!1;const f=d?o:a;if(f&&typeof f!="boolean"&&!ul(f)){const h=Array.isArray(f)?f:[f];for(let m=0;m<h.length;m++){const g=df(e,h[m]);if(g){const{transitionEnd:y,transition:v,...p}=g;for(const b in p){let x=p[b];if(Array.isArray(x)){const S=d?x.length-1:0;x=x[S]}x!==null&&(i[b]=x)}for(const b in y)i[b]=y[b]}}}return i}const Li=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],_r=new Set(Li),dv=e=>n=>typeof n=="string"&&n.startsWith(e),fv=dv("--"),n6=dv("var(--"),ff=e=>n6(e)?t6.test(e.split("/*")[0].trim()):!1,t6=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,hv=(e,n)=>n&&typeof e=="number"?n.transform(e):e,wt=(e,n,t)=>t>n?n:t<e?e:t,Oi={test:e=>typeof e=="number",parse:parseFloat,transform:e=>e},Bs={...Oi,transform:e=>wt(0,1,e)},Sa={...Oi,default:1},Xs=e=>({test:n=>typeof n=="string"&&n.endsWith(e)&&n.split(" ").length===1,parse:parseFloat,transform:n=>`${n}${e}`}),Dt=Xs("deg"),rt=Xs("%"),q=Xs("px"),r6=Xs("vh"),i6=Xs("vw"),dp={...rt,parse:e=>rt.parse(e)/100,transform:e=>rt.transform(e*100)},s6={borderWidth:q,borderTopWidth:q,borderRightWidth:q,borderBottomWidth:q,borderLeftWidth:q,borderRadius:q,radius:q,borderTopLeftRadius:q,borderTopRightRadius:q,borderBottomRightRadius:q,borderBottomLeftRadius:q,width:q,maxWidth:q,height:q,maxHeight:q,top:q,right:q,bottom:q,left:q,padding:q,paddingTop:q,paddingRight:q,paddingBottom:q,paddingLeft:q,margin:q,marginTop:q,marginRight:q,marginBottom:q,marginLeft:q,backgroundPositionX:q,backgroundPositionY:q},a6={rotate:Dt,rotateX:Dt,rotateY:Dt,rotateZ:Dt,scale:Sa,scaleX:Sa,scaleY:Sa,scaleZ:Sa,skew:Dt,skewX:Dt,skewY:Dt,distance:q,translateX:q,translateY:q,translateZ:q,x:q,y:q,z:q,perspective:q,transformPerspective:q,opacity:Bs,originX:dp,originY:dp,originZ:q},fp={...Oi,transform:Math.round},hf={...s6,...a6,zIndex:fp,size:q,fillOpacity:Bs,strokeOpacity:Bs,numOctaves:fp},o6={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},l6=Li.length;function c6(e,n,t){let r="",i=!0;for(let s=0;s<l6;s++){const a=Li[s],o=e[a];if(o===void 0)continue;let l=!0;if(typeof o=="number"?l=o===(a.startsWith("scale")?1:0):l=parseFloat(o)===0,!l||t){const u=hv(o,hf[a]);if(!l){i=!1;const d=o6[a]||a;r+=`${d}(${u}) `}t&&(n[a]=u)}}return r=r.trim(),t?r=t(n,i?"":r):i&&(r="none"),r}function pf(e,n,t){const{style:r,vars:i,transformOrigin:s}=e;let a=!1,o=!1;for(const l in n){const u=n[l];if(_r.has(l)){a=!0;continue}else if(fv(l)){i[l]=u;continue}else{const d=hv(u,hf[l]);l.startsWith("origin")?(o=!0,s[l]=d):r[l]=d}}if(n.transform||(a||t?r.transform=c6(n,e.transform,t):r.transform&&(r.transform="none")),o){const{originX:l="50%",originY:u="50%",originZ:d=0}=s;r.transformOrigin=`${l} ${u} ${d}`}}const u6={offset:"stroke-dashoffset",array:"stroke-dasharray"},d6={offset:"strokeDashoffset",array:"strokeDasharray"};function f6(e,n,t=1,r=0,i=!0){e.pathLength=1;const s=i?u6:d6;e[s.offset]=q.transform(-r);const a=q.transform(n),o=q.transform(t);e[s.array]=`${a} ${o}`}function hp(e,n,t){return typeof e=="string"?e:q.transform(n+t*e)}function h6(e,n,t){const r=hp(n,e.x,e.width),i=hp(t,e.y,e.height);return`${r} ${i}`}function mf(e,{attrX:n,attrY:t,attrScale:r,originX:i,originY:s,pathLength:a,pathSpacing:o=1,pathOffset:l=0,...u},d,f){if(pf(e,u,f),d){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};const{attrs:h,style:m,dimensions:g}=e;h.transform&&(g&&(m.transform=h.transform),delete h.transform),g&&(i!==void 0||s!==void 0||m.transform)&&(m.transformOrigin=h6(g,i!==void 0?i:.5,s!==void 0?s:.5)),n!==void 0&&(h.x=n),t!==void 0&&(h.y=t),r!==void 0&&(h.scale=r),a!==void 0&&f6(h,a,o,l,!1)}const gf=()=>({style:{},transform:{},transformOrigin:{},vars:{}}),pv=()=>({...gf(),attrs:{}}),vf=e=>typeof e=="string"&&e.toLowerCase()==="svg";function mv(e,{style:n,vars:t},r,i){Object.assign(e.style,n,i&&i.getProjectionStyles(r));for(const s in t)e.style.setProperty(s,t[s])}const gv=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function vv(e,n,t,r){mv(e,n,void 0,r);for(const i in n.attrs)e.setAttribute(gv.has(i)?i:lf(i),n.attrs[i])}const To={};function p6(e){Object.assign(To,e)}function yv(e,{layout:n,layoutId:t}){return _r.has(e)||e.startsWith("origin")||(n||t!==void 0)&&(!!To[e]||e==="opacity")}function yf(e,n,t){var r;const{style:i}=e,s={};for(const a in i)(Qe(i[a])||n.style&&Qe(n.style[a])||yv(a,e)||((r=t==null?void 0:t.getValue(a))===null||r===void 0?void 0:r.liveStyle)!==void 0)&&(s[a]=i[a]);return s}function bv(e,n,t){const r=yf(e,n,t);for(const i in e)if(Qe(e[i])||Qe(n[i])){const s=Li.indexOf(i)!==-1?"attr"+i.charAt(0).toUpperCase()+i.substring(1):i;r[s]=e[i]}return r}function m6(e,n){try{n.dimensions=typeof e.getBBox=="function"?e.getBBox():e.getBoundingClientRect()}catch{n.dimensions={x:0,y:0,width:0,height:0}}}const pp=["x","y","width","height","cx","cy","r"],g6={useVisualState:uv({scrapeMotionValuesFromProps:bv,createRenderState:pv,onUpdate:({props:e,prevProps:n,current:t,renderState:r,latestValues:i})=>{if(!t)return;let s=!!e.drag;if(!s){for(const o in i)if(_r.has(o)){s=!0;break}}if(!s)return;let a=!n;if(n)for(let o=0;o<pp.length;o++){const l=pp[o];e[l]!==n[l]&&(a=!0)}a&&me.read(()=>{m6(t,r),me.render(()=>{mf(r,i,vf(t.tagName),e.transformTemplate),vv(t,r)})})}})},v6={useVisualState:uv({scrapeMotionValuesFromProps:yf,createRenderState:gf})};function xv(e,n,t){for(const r in n)!Qe(n[r])&&!yv(r,t)&&(e[r]=n[r])}function y6({transformTemplate:e},n){return w.useMemo(()=>{const t=gf();return pf(t,n,e),Object.assign({},t.vars,t.style)},[n])}function b6(e,n){const t=e.style||{},r={};return xv(r,t,e),Object.assign(r,y6(e,n)),r}function x6(e,n){const t={},r=b6(e,n);return e.drag&&e.dragListener!==!1&&(t.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=e.drag===!0?"none":`pan-${e.drag==="x"?"y":"x"}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(t.tabIndex=0),t.style=r,t}function S6(e,n,t,r){const i=w.useMemo(()=>{const s=pv();return mf(s,n,vf(r),e.transformTemplate),{...s.attrs,style:{...s.style}}},[n]);if(e.style){const s={};xv(s,e.style,e),i.style={...s,...i.style}}return i}function w6(e=!1){return(t,r,i,{latestValues:s},a)=>{const l=(uf(t)?S6:x6)(r,s,a,t),u=_x(r,typeof t=="string",e),d=t!==w.Fragment?{...u,...l,ref:i}:{},{children:f}=r,h=w.useMemo(()=>Qe(f)?f.get():f,[f]);return w.createElement(t,{...d,children:h})}}function j6(e,n){return function(r,{forwardMotionProps:i}={forwardMotionProps:!1}){const a={...uf(r)?g6:v6,preloadedFeatures:e,useRender:w6(i),createVisualElement:n,Component:r};return $x(a)}}function Sv(e,n){if(!Array.isArray(n))return!1;const t=n.length;if(t!==e.length)return!1;for(let r=0;r<t;r++)if(n[r]!==e[r])return!1;return!0}function fl(e,n,t){const r=e.getProps();return df(r,n,t!==void 0?t:r.custom,e)}const k6=sf(()=>window.ScrollTimeline!==void 0);class E6{constructor(n){this.stop=()=>this.runAll("stop"),this.animations=n.filter(Boolean)}get finished(){return Promise.all(this.animations.map(n=>"finished"in n?n.finished:n))}getAll(n){return this.animations[0][n]}setAll(n,t){for(let r=0;r<this.animations.length;r++)this.animations[r][n]=t}attachTimeline(n,t){const r=this.animations.map(i=>{if(k6()&&i.attachTimeline)return i.attachTimeline(n);if(typeof t=="function")return t(i)});return()=>{r.forEach((i,s)=>{i&&i(),this.animations[s].stop()})}}get time(){return this.getAll("time")}set time(n){this.setAll("time",n)}get speed(){return this.getAll("speed")}set speed(n){this.setAll("speed",n)}get startTime(){return this.getAll("startTime")}get duration(){let n=0;for(let t=0;t<this.animations.length;t++)n=Math.max(n,this.animations[t].duration);return n}runAll(n){this.animations.forEach(t=>t[n]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}class C6 extends E6{then(n,t){return Promise.all(this.animations).then(n).catch(t)}}function bf(e,n){return e?e[n]||e.default||e:void 0}const ju=2e4;function wv(e){let n=0;const t=50;let r=e.next(n);for(;!r.done&&n<ju;)n+=t,r=e.next(n);return n>=ju?1/0:n}function xf(e){return typeof e=="function"}function mp(e,n){e.timeline=n,e.onfinish=null}const Sf=e=>Array.isArray(e)&&typeof e[0]=="number",T6={linearEasing:void 0};function P6(e,n){const t=sf(e);return()=>{var r;return(r=T6[n])!==null&&r!==void 0?r:t()}}const Po=P6(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),jv=(e,n,t=10)=>{let r="";const i=Math.max(Math.round(n/t),2);for(let s=0;s<i;s++)r+=e(Ei(0,i-1,s))+", ";return`linear(${r.substring(0,r.length-2)})`};function kv(e){return!!(typeof e=="function"&&Po()||!e||typeof e=="string"&&(e in ku||Po())||Sf(e)||Array.isArray(e)&&e.every(kv))}const Xi=([e,n,t,r])=>`cubic-bezier(${e}, ${n}, ${t}, ${r})`,ku={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Xi([0,.65,.55,1]),circOut:Xi([.55,0,1,.45]),backIn:Xi([.31,.01,.66,-.59]),backOut:Xi([.33,1.53,.69,.99])};function Ev(e,n){if(e)return typeof e=="function"&&Po()?jv(e,n):Sf(e)?Xi(e):Array.isArray(e)?e.map(t=>Ev(t,n)||ku.easeOut):ku[e]}const Bn={x:!1,y:!1};function Cv(){return Bn.x||Bn.y}function A6(e,n,t){var r;if(e instanceof Element)return[e];if(typeof e=="string"){let i=document;const s=(r=void 0)!==null&&r!==void 0?r:i.querySelectorAll(e);return s?Array.from(s):[]}return Array.from(e)}function Tv(e,n){const t=A6(e),r=new AbortController,i={passive:!0,...n,signal:r.signal};return[t,i,()=>r.abort()]}function gp(e){return n=>{n.pointerType==="touch"||Cv()||e(n)}}function I6(e,n,t={}){const[r,i,s]=Tv(e,t),a=gp(o=>{const{target:l}=o,u=n(o);if(typeof u!="function"||!l)return;const d=gp(f=>{u(f),l.removeEventListener("pointerleave",d)});l.addEventListener("pointerleave",d,i)});return r.forEach(o=>{o.addEventListener("pointerenter",a,i)}),s}const Pv=(e,n)=>n?e===n?!0:Pv(e,n.parentElement):!1,wf=e=>e.pointerType==="mouse"?typeof e.button!="number"||e.button<=0:e.isPrimary!==!1,M6=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function D6(e){return M6.has(e.tagName)||e.tabIndex!==-1}const Zi=new WeakSet;function vp(e){return n=>{n.key==="Enter"&&e(n)}}function Ql(e,n){e.dispatchEvent(new PointerEvent("pointer"+n,{isPrimary:!0,bubbles:!0}))}const N6=(e,n)=>{const t=e.currentTarget;if(!t)return;const r=vp(()=>{if(Zi.has(t))return;Ql(t,"down");const i=vp(()=>{Ql(t,"up")}),s=()=>Ql(t,"cancel");t.addEventListener("keyup",i,n),t.addEventListener("blur",s,n)});t.addEventListener("keydown",r,n),t.addEventListener("blur",()=>t.removeEventListener("keydown",r),n)};function yp(e){return wf(e)&&!Cv()}function R6(e,n,t={}){const[r,i,s]=Tv(e,t),a=o=>{const l=o.currentTarget;if(!yp(o)||Zi.has(l))return;Zi.add(l);const u=n(o),d=(m,g)=>{window.removeEventListener("pointerup",f),window.removeEventListener("pointercancel",h),!(!yp(m)||!Zi.has(l))&&(Zi.delete(l),typeof u=="function"&&u(m,{success:g}))},f=m=>{d(m,t.useGlobalTarget||Pv(l,m.target))},h=m=>{d(m,!1)};window.addEventListener("pointerup",f,i),window.addEventListener("pointercancel",h,i)};return r.forEach(o=>{!D6(o)&&o.getAttribute("tabindex")===null&&(o.tabIndex=0),(t.useGlobalTarget?window:o).addEventListener("pointerdown",a,i),o.addEventListener("focus",u=>N6(u,i),i)}),s}function L6(e){return e==="x"||e==="y"?Bn[e]?null:(Bn[e]=!0,()=>{Bn[e]=!1}):Bn.x||Bn.y?null:(Bn.x=Bn.y=!0,()=>{Bn.x=Bn.y=!1})}const Av=new Set(["width","height","top","left","right","bottom",...Li]);let Ja;function O6(){Ja=void 0}const it={now:()=>(Ja===void 0&&it.set(We.isProcessing||Mx.useManualTiming?We.timestamp:performance.now()),Ja),set:e=>{Ja=e,queueMicrotask(O6)}};function jf(e,n){e.indexOf(n)===-1&&e.push(n)}function kf(e,n){const t=e.indexOf(n);t>-1&&e.splice(t,1)}class Ef{constructor(){this.subscriptions=[]}add(n){return jf(this.subscriptions,n),()=>kf(this.subscriptions,n)}notify(n,t,r){const i=this.subscriptions.length;if(i)if(i===1)this.subscriptions[0](n,t,r);else for(let s=0;s<i;s++){const a=this.subscriptions[s];a&&a(n,t,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}function Iv(e,n){return n?e*(1e3/n):0}const bp=30,_6=e=>!isNaN(parseFloat(e));class B6{constructor(n,t={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(r,i=!0)=>{const s=it.now();this.updatedAt!==s&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),i&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(n),this.owner=t.owner}setCurrent(n){this.current=n,this.updatedAt=it.now(),this.canTrackVelocity===null&&n!==void 0&&(this.canTrackVelocity=_6(this.current))}setPrevFrameValue(n=this.current){this.prevFrameValue=n,this.prevUpdatedAt=this.updatedAt}onChange(n){return this.on("change",n)}on(n,t){this.events[n]||(this.events[n]=new Ef);const r=this.events[n].add(t);return n==="change"?()=>{r(),me.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const n in this.events)this.events[n].clear()}attach(n,t){this.passiveEffect=n,this.stopPassiveEffect=t}set(n,t=!0){!t||!this.passiveEffect?this.updateAndNotify(n,t):this.passiveEffect(n,this.updateAndNotify)}setWithVelocity(n,t,r){this.set(t),this.prev=void 0,this.prevFrameValue=n,this.prevUpdatedAt=this.updatedAt-r}jump(n,t=!0){this.updateAndNotify(n),this.prev=n,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const n=it.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||n-this.updatedAt>bp)return 0;const t=Math.min(this.updatedAt-this.prevUpdatedAt,bp);return Iv(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(n){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=n(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Us(e,n){return new B6(e,n)}function U6(e,n,t){e.hasValue(n)?e.getValue(n).set(t):e.addValue(n,Us(t))}function V6(e,n){const t=fl(e,n);let{transitionEnd:r={},transition:i={},...s}=t||{};s={...s,...r};for(const a in s){const o=Xx(s[a]);U6(e,a,o)}}function W6(e){return!!(Qe(e)&&e.add)}function Eu(e,n){const t=e.getValue("willChange");if(W6(t))return t.add(n)}function Mv(e){return e.props[ov]}const Dv=(e,n,t)=>(((1-3*t+3*n)*e+(3*t-6*n))*e+3*n)*e,F6=1e-7,G6=12;function H6(e,n,t,r,i){let s,a,o=0;do a=n+(t-n)/2,s=Dv(a,r,i)-e,s>0?t=a:n=a;while(Math.abs(s)>F6&&++o<G6);return a}function Zs(e,n,t,r){if(e===n&&t===r)return Sn;const i=s=>H6(s,0,1,e,t);return s=>s===0||s===1?s:Dv(i(s),n,r)}const Nv=e=>n=>n<=.5?e(2*n)/2:(2-e(2*(1-n)))/2,Rv=e=>n=>1-e(1-n),Lv=Zs(.33,1.53,.69,.99),Cf=Rv(Lv),Ov=Nv(Cf),_v=e=>(e*=2)<1?.5*Cf(e):.5*(2-Math.pow(2,-10*(e-1))),Tf=e=>1-Math.sin(Math.acos(e)),Bv=Rv(Tf),Uv=Nv(Tf),Vv=e=>/^0[^.\s]+$/u.test(e);function z6(e){return typeof e=="number"?e===0:e!==null?e==="none"||e==="0"||Vv(e):!0}const hs=e=>Math.round(e*1e5)/1e5,Pf=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function $6(e){return e==null}const J6=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Af=(e,n)=>t=>!!(typeof t=="string"&&J6.test(t)&&t.startsWith(e)||n&&!$6(t)&&Object.prototype.hasOwnProperty.call(t,n)),Wv=(e,n,t)=>r=>{if(typeof r!="string")return r;const[i,s,a,o]=r.match(Pf);return{[e]:parseFloat(i),[n]:parseFloat(s),[t]:parseFloat(a),alpha:o!==void 0?parseFloat(o):1}},q6=e=>wt(0,255,e),Xl={...Oi,transform:e=>Math.round(q6(e))},vr={test:Af("rgb","red"),parse:Wv("red","green","blue"),transform:({red:e,green:n,blue:t,alpha:r=1})=>"rgba("+Xl.transform(e)+", "+Xl.transform(n)+", "+Xl.transform(t)+", "+hs(Bs.transform(r))+")"};function K6(e){let n="",t="",r="",i="";return e.length>5?(n=e.substring(1,3),t=e.substring(3,5),r=e.substring(5,7),i=e.substring(7,9)):(n=e.substring(1,2),t=e.substring(2,3),r=e.substring(3,4),i=e.substring(4,5),n+=n,t+=t,r+=r,i+=i),{red:parseInt(n,16),green:parseInt(t,16),blue:parseInt(r,16),alpha:i?parseInt(i,16)/255:1}}const Cu={test:Af("#"),parse:K6,transform:vr.transform},ii={test:Af("hsl","hue"),parse:Wv("hue","saturation","lightness"),transform:({hue:e,saturation:n,lightness:t,alpha:r=1})=>"hsla("+Math.round(e)+", "+rt.transform(hs(n))+", "+rt.transform(hs(t))+", "+hs(Bs.transform(r))+")"},qe={test:e=>vr.test(e)||Cu.test(e)||ii.test(e),parse:e=>vr.test(e)?vr.parse(e):ii.test(e)?ii.parse(e):Cu.parse(e),transform:e=>typeof e=="string"?e:e.hasOwnProperty("red")?vr.transform(e):ii.transform(e)},Y6=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function Q6(e){var n,t;return isNaN(e)&&typeof e=="string"&&(((n=e.match(Pf))===null||n===void 0?void 0:n.length)||0)+(((t=e.match(Y6))===null||t===void 0?void 0:t.length)||0)>0}const Fv="number",Gv="color",X6="var",Z6="var(",xp="${}",eS=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Vs(e){const n=e.toString(),t=[],r={color:[],number:[],var:[]},i=[];let s=0;const o=n.replace(eS,l=>(qe.test(l)?(r.color.push(s),i.push(Gv),t.push(qe.parse(l))):l.startsWith(Z6)?(r.var.push(s),i.push(X6),t.push(l)):(r.number.push(s),i.push(Fv),t.push(parseFloat(l))),++s,xp)).split(xp);return{values:t,split:o,indexes:r,types:i}}function Hv(e){return Vs(e).values}function zv(e){const{split:n,types:t}=Vs(e),r=n.length;return i=>{let s="";for(let a=0;a<r;a++)if(s+=n[a],i[a]!==void 0){const o=t[a];o===Fv?s+=hs(i[a]):o===Gv?s+=qe.transform(i[a]):s+=i[a]}return s}}const nS=e=>typeof e=="number"?0:e;function tS(e){const n=Hv(e);return zv(e)(n.map(nS))}const er={test:Q6,parse:Hv,createTransformer:zv,getAnimatableNone:tS},rS=new Set(["brightness","contrast","saturate","opacity"]);function iS(e){const[n,t]=e.slice(0,-1).split("(");if(n==="drop-shadow")return e;const[r]=t.match(Pf)||[];if(!r)return e;const i=t.replace(r,"");let s=rS.has(n)?1:0;return r!==t&&(s*=100),n+"("+s+i+")"}const sS=/\b([a-z-]*)\(.*?\)/gu,Tu={...er,getAnimatableNone:e=>{const n=e.match(sS);return n?n.map(iS).join(" "):e}},aS={...hf,color:qe,backgroundColor:qe,outlineColor:qe,fill:qe,stroke:qe,borderColor:qe,borderTopColor:qe,borderRightColor:qe,borderBottomColor:qe,borderLeftColor:qe,filter:Tu,WebkitFilter:Tu},If=e=>aS[e];function $v(e,n){let t=If(e);return t!==Tu&&(t=er),t.getAnimatableNone?t.getAnimatableNone(n):void 0}const oS=new Set(["auto","none","0"]);function lS(e,n,t){let r=0,i;for(;r<e.length&&!i;){const s=e[r];typeof s=="string"&&!oS.has(s)&&Vs(s).values.length&&(i=e[r]),r++}if(i&&t)for(const s of n)e[s]=$v(t,i)}const Sp=e=>e===Oi||e===q,wp=(e,n)=>parseFloat(e.split(", ")[n]),jp=(e,n)=>(t,{transform:r})=>{if(r==="none"||!r)return 0;const i=r.match(/^matrix3d\((.+)\)$/u);if(i)return wp(i[1],n);{const s=r.match(/^matrix\((.+)\)$/u);return s?wp(s[1],e):0}},cS=new Set(["x","y","z"]),uS=Li.filter(e=>!cS.has(e));function dS(e){const n=[];return uS.forEach(t=>{const r=e.getValue(t);r!==void 0&&(n.push([t,r.get()]),r.set(t.startsWith("scale")?1:0))}),n}const Ti={width:({x:e},{paddingLeft:n="0",paddingRight:t="0"})=>e.max-e.min-parseFloat(n)-parseFloat(t),height:({y:e},{paddingTop:n="0",paddingBottom:t="0"})=>e.max-e.min-parseFloat(n)-parseFloat(t),top:(e,{top:n})=>parseFloat(n),left:(e,{left:n})=>parseFloat(n),bottom:({y:e},{top:n})=>parseFloat(n)+(e.max-e.min),right:({x:e},{left:n})=>parseFloat(n)+(e.max-e.min),x:jp(4,13),y:jp(5,14)};Ti.translateX=Ti.x;Ti.translateY=Ti.y;const Sr=new Set;let Pu=!1,Au=!1;function Jv(){if(Au){const e=Array.from(Sr).filter(r=>r.needsMeasurement),n=new Set(e.map(r=>r.element)),t=new Map;n.forEach(r=>{const i=dS(r);i.length&&(t.set(r,i),r.render())}),e.forEach(r=>r.measureInitialState()),n.forEach(r=>{r.render();const i=t.get(r);i&&i.forEach(([s,a])=>{var o;(o=r.getValue(s))===null||o===void 0||o.set(a)})}),e.forEach(r=>r.measureEndState()),e.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}Au=!1,Pu=!1,Sr.forEach(e=>e.complete()),Sr.clear()}function qv(){Sr.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(Au=!0)})}function fS(){qv(),Jv()}class Mf{constructor(n,t,r,i,s,a=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...n],this.onComplete=t,this.name=r,this.motionValue=i,this.element=s,this.isAsync=a}scheduleResolve(){this.isScheduled=!0,this.isAsync?(Sr.add(this),Pu||(Pu=!0,me.read(qv),me.resolveKeyframes(Jv))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:n,name:t,element:r,motionValue:i}=this;for(let s=0;s<n.length;s++)if(n[s]===null)if(s===0){const a=i==null?void 0:i.get(),o=n[n.length-1];if(a!==void 0)n[0]=a;else if(r&&t){const l=r.readValue(t,o);l!=null&&(n[0]=l)}n[0]===void 0&&(n[0]=o),i&&a===void 0&&i.set(n[0])}else n[s]=n[s-1]}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),Sr.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,Sr.delete(this))}resume(){this.isComplete||this.scheduleResolve()}}const Kv=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),hS=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function pS(e){const n=hS.exec(e);if(!n)return[,];const[,t,r,i]=n;return[`--${t??r}`,i]}function Yv(e,n,t=1){const[r,i]=pS(e);if(!r)return;const s=window.getComputedStyle(n).getPropertyValue(r);if(s){const a=s.trim();return Kv(a)?parseFloat(a):a}return ff(i)?Yv(i,n,t+1):i}const Qv=e=>n=>n.test(e),mS={test:e=>e==="auto",parse:e=>e},Xv=[Oi,q,rt,Dt,i6,r6,mS],kp=e=>Xv.find(Qv(e));class Zv extends Mf{constructor(n,t,r,i,s){super(n,t,r,i,s,!0)}readKeyframes(){const{unresolvedKeyframes:n,element:t,name:r}=this;if(!t||!t.current)return;super.readKeyframes();for(let l=0;l<n.length;l++){let u=n[l];if(typeof u=="string"&&(u=u.trim(),ff(u))){const d=Yv(u,t.current);d!==void 0&&(n[l]=d),l===n.length-1&&(this.finalKeyframe=u)}}if(this.resolveNoneKeyframes(),!Av.has(r)||n.length!==2)return;const[i,s]=n,a=kp(i),o=kp(s);if(a!==o)if(Sp(a)&&Sp(o))for(let l=0;l<n.length;l++){const u=n[l];typeof u=="string"&&(n[l]=parseFloat(u))}else this.needsMeasurement=!0}resolveNoneKeyframes(){const{unresolvedKeyframes:n,name:t}=this,r=[];for(let i=0;i<n.length;i++)z6(n[i])&&r.push(i);r.length&&lS(n,r,t)}measureInitialState(){const{element:n,unresolvedKeyframes:t,name:r}=this;if(!n||!n.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Ti[r](n.measureViewportBox(),window.getComputedStyle(n.current)),t[0]=this.measuredOrigin;const i=t[t.length-1];i!==void 0&&n.getValue(r,i).jump(i,!1)}measureEndState(){var n;const{element:t,name:r,unresolvedKeyframes:i}=this;if(!t||!t.current)return;const s=t.getValue(r);s&&s.jump(this.measuredOrigin,!1);const a=i.length-1,o=i[a];i[a]=Ti[r](t.measureViewportBox(),window.getComputedStyle(t.current)),o!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=o),!((n=this.removedTransforms)===null||n===void 0)&&n.length&&this.removedTransforms.forEach(([l,u])=>{t.getValue(l).set(u)}),this.resolveNoneKeyframes()}}const Ep=(e,n)=>n==="zIndex"?!1:!!(typeof e=="number"||Array.isArray(e)||typeof e=="string"&&(er.test(e)||e==="0")&&!e.startsWith("url("));function gS(e){const n=e[0];if(e.length===1)return!0;for(let t=0;t<e.length;t++)if(e[t]!==n)return!0}function vS(e,n,t,r){const i=e[0];if(i===null)return!1;if(n==="display"||n==="visibility")return!0;const s=e[e.length-1],a=Ep(i,n),o=Ep(s,n);return!a||!o?!1:gS(e)||(t==="spring"||xf(t))&&r}const yS=e=>e!==null;function hl(e,{repeat:n,repeatType:t="loop"},r){const i=e.filter(yS),s=n&&t!=="loop"&&n%2===1?0:i.length-1;return!s||r===void 0?i[s]:r}const bS=40;class ey{constructor({autoplay:n=!0,delay:t=0,type:r="keyframes",repeat:i=0,repeatDelay:s=0,repeatType:a="loop",...o}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=it.now(),this.options={autoplay:n,delay:t,type:r,repeat:i,repeatDelay:s,repeatType:a,...o},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt?this.resolvedAt-this.createdAt>bS?this.resolvedAt:this.createdAt:this.createdAt}get resolved(){return!this._resolved&&!this.hasAttemptedResolve&&fS(),this._resolved}onKeyframesResolved(n,t){this.resolvedAt=it.now(),this.hasAttemptedResolve=!0;const{name:r,type:i,velocity:s,delay:a,onComplete:o,onUpdate:l,isGenerator:u}=this.options;if(!u&&!vS(n,r,i,s))if(a)this.options.duration=0;else{l&&l(hl(n,this.options,t)),o&&o(),this.resolveFinishedPromise();return}const d=this.initPlayback(n,t);d!==!1&&(this._resolved={keyframes:n,finalKeyframe:t,...d},this.onPostResolved())}onPostResolved(){}then(n,t){return this.currentFinishedPromise.then(n,t)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(n=>{this.resolveFinishedPromise=n})}}const be=(e,n,t)=>e+(n-e)*t;function Zl(e,n,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?e+(n-e)*6*t:t<1/2?n:t<2/3?e+(n-e)*(2/3-t)*6:e}function xS({hue:e,saturation:n,lightness:t,alpha:r}){e/=360,n/=100,t/=100;let i=0,s=0,a=0;if(!n)i=s=a=t;else{const o=t<.5?t*(1+n):t+n-t*n,l=2*t-o;i=Zl(l,o,e+1/3),s=Zl(l,o,e),a=Zl(l,o,e-1/3)}return{red:Math.round(i*255),green:Math.round(s*255),blue:Math.round(a*255),alpha:r}}function Ao(e,n){return t=>t>0?n:e}const ec=(e,n,t)=>{const r=e*e,i=t*(n*n-r)+r;return i<0?0:Math.sqrt(i)},SS=[Cu,vr,ii],wS=e=>SS.find(n=>n.test(e));function Cp(e){const n=wS(e);if(!n)return!1;let t=n.parse(e);return n===ii&&(t=xS(t)),t}const Tp=(e,n)=>{const t=Cp(e),r=Cp(n);if(!t||!r)return Ao(e,n);const i={...t};return s=>(i.red=ec(t.red,r.red,s),i.green=ec(t.green,r.green,s),i.blue=ec(t.blue,r.blue,s),i.alpha=be(t.alpha,r.alpha,s),vr.transform(i))},jS=(e,n)=>t=>n(e(t)),ea=(...e)=>e.reduce(jS),Iu=new Set(["none","hidden"]);function kS(e,n){return Iu.has(e)?t=>t<=0?e:n:t=>t>=1?n:e}function ES(e,n){return t=>be(e,n,t)}function Df(e){return typeof e=="number"?ES:typeof e=="string"?ff(e)?Ao:qe.test(e)?Tp:PS:Array.isArray(e)?ny:typeof e=="object"?qe.test(e)?Tp:CS:Ao}function ny(e,n){const t=[...e],r=t.length,i=e.map((s,a)=>Df(s)(s,n[a]));return s=>{for(let a=0;a<r;a++)t[a]=i[a](s);return t}}function CS(e,n){const t={...e,...n},r={};for(const i in t)e[i]!==void 0&&n[i]!==void 0&&(r[i]=Df(e[i])(e[i],n[i]));return i=>{for(const s in r)t[s]=r[s](i);return t}}function TS(e,n){var t;const r=[],i={color:0,var:0,number:0};for(let s=0;s<n.values.length;s++){const a=n.types[s],o=e.indexes[a][i[a]],l=(t=e.values[o])!==null&&t!==void 0?t:0;r[s]=l,i[a]++}return r}const PS=(e,n)=>{const t=er.createTransformer(n),r=Vs(e),i=Vs(n);return r.indexes.var.length===i.indexes.var.length&&r.indexes.color.length===i.indexes.color.length&&r.indexes.number.length>=i.indexes.number.length?Iu.has(e)&&!i.values.length||Iu.has(n)&&!r.values.length?kS(e,n):ea(ny(TS(r,i),i.values),t):Ao(e,n)};function ty(e,n,t){return typeof e=="number"&&typeof n=="number"&&typeof t=="number"?be(e,n,t):Df(e)(e,n)}const AS=5;function ry(e,n,t){const r=Math.max(n-AS,0);return Iv(t-e(r),n-r)}const ke={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},nc=.001;function IS({duration:e=ke.duration,bounce:n=ke.bounce,velocity:t=ke.velocity,mass:r=ke.mass}){let i,s,a=1-n;a=wt(ke.minDamping,ke.maxDamping,a),e=wt(ke.minDuration,ke.maxDuration,mt(e)),a<1?(i=u=>{const d=u*a,f=d*e,h=d-t,m=Mu(u,a),g=Math.exp(-f);return nc-h/m*g},s=u=>{const f=u*a*e,h=f*t+t,m=Math.pow(a,2)*Math.pow(u,2)*e,g=Math.exp(-f),y=Mu(Math.pow(u,2),a);return(-i(u)+nc>0?-1:1)*((h-m)*g)/y}):(i=u=>{const d=Math.exp(-u*e),f=(u-t)*e+1;return-nc+d*f},s=u=>{const d=Math.exp(-u*e),f=(t-u)*(e*e);return d*f});const o=5/e,l=DS(i,s,o);if(e=pt(e),isNaN(l))return{stiffness:ke.stiffness,damping:ke.damping,duration:e};{const u=Math.pow(l,2)*r;return{stiffness:u,damping:a*2*Math.sqrt(r*u),duration:e}}}const MS=12;function DS(e,n,t){let r=t;for(let i=1;i<MS;i++)r=r-e(r)/n(r);return r}function Mu(e,n){return e*Math.sqrt(1-n*n)}const NS=["duration","bounce"],RS=["stiffness","damping","mass"];function Pp(e,n){return n.some(t=>e[t]!==void 0)}function LS(e){let n={velocity:ke.velocity,stiffness:ke.stiffness,damping:ke.damping,mass:ke.mass,isResolvedFromDuration:!1,...e};if(!Pp(e,RS)&&Pp(e,NS))if(e.visualDuration){const t=e.visualDuration,r=2*Math.PI/(t*1.2),i=r*r,s=2*wt(.05,1,1-(e.bounce||0))*Math.sqrt(i);n={...n,mass:ke.mass,stiffness:i,damping:s}}else{const t=IS(e);n={...n,...t,mass:ke.mass},n.isResolvedFromDuration=!0}return n}function iy(e=ke.visualDuration,n=ke.bounce){const t=typeof e!="object"?{visualDuration:e,keyframes:[0,1],bounce:n}:e;let{restSpeed:r,restDelta:i}=t;const s=t.keyframes[0],a=t.keyframes[t.keyframes.length-1],o={done:!1,value:s},{stiffness:l,damping:u,mass:d,duration:f,velocity:h,isResolvedFromDuration:m}=LS({...t,velocity:-mt(t.velocity||0)}),g=h||0,y=u/(2*Math.sqrt(l*d)),v=a-s,p=mt(Math.sqrt(l/d)),b=Math.abs(v)<5;r||(r=b?ke.restSpeed.granular:ke.restSpeed.default),i||(i=b?ke.restDelta.granular:ke.restDelta.default);let x;if(y<1){const j=Mu(p,y);x=E=>{const C=Math.exp(-y*p*E);return a-C*((g+y*p*v)/j*Math.sin(j*E)+v*Math.cos(j*E))}}else if(y===1)x=j=>a-Math.exp(-p*j)*(v+(g+p*v)*j);else{const j=p*Math.sqrt(y*y-1);x=E=>{const C=Math.exp(-y*p*E),k=Math.min(j*E,300);return a-C*((g+y*p*v)*Math.sinh(k)+j*v*Math.cosh(k))/j}}const S={calculatedDuration:m&&f||null,next:j=>{const E=x(j);if(m)o.done=j>=f;else{let C=0;y<1&&(C=j===0?pt(g):ry(x,j,E));const k=Math.abs(C)<=r,T=Math.abs(a-E)<=i;o.done=k&&T}return o.value=o.done?a:E,o},toString:()=>{const j=Math.min(wv(S),ju),E=jv(C=>S.next(j*C).value,j,30);return j+"ms "+E}};return S}function Ap({keyframes:e,velocity:n=0,power:t=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:s=500,modifyTarget:a,min:o,max:l,restDelta:u=.5,restSpeed:d}){const f=e[0],h={done:!1,value:f},m=k=>o!==void 0&&k<o||l!==void 0&&k>l,g=k=>o===void 0?l:l===void 0||Math.abs(o-k)<Math.abs(l-k)?o:l;let y=t*n;const v=f+y,p=a===void 0?v:a(v);p!==v&&(y=p-f);const b=k=>-y*Math.exp(-k/r),x=k=>p+b(k),S=k=>{const T=b(k),P=x(k);h.done=Math.abs(T)<=u,h.value=h.done?p:P};let j,E;const C=k=>{m(h.value)&&(j=k,E=iy({keyframes:[h.value,g(h.value)],velocity:ry(x,k,h.value),damping:i,stiffness:s,restDelta:u,restSpeed:d}))};return C(0),{calculatedDuration:null,next:k=>{let T=!1;return!E&&j===void 0&&(T=!0,S(k),C(k)),j!==void 0&&k>=j?E.next(k-j):(!T&&S(k),h)}}}const OS=Zs(.42,0,1,1),_S=Zs(0,0,.58,1),sy=Zs(.42,0,.58,1),BS=e=>Array.isArray(e)&&typeof e[0]!="number",US={linear:Sn,easeIn:OS,easeInOut:sy,easeOut:_S,circIn:Tf,circInOut:Uv,circOut:Bv,backIn:Cf,backInOut:Ov,backOut:Lv,anticipate:_v},Ip=e=>{if(Sf(e)){tv(e.length===4);const[n,t,r,i]=e;return Zs(n,t,r,i)}else if(typeof e=="string")return US[e];return e};function VS(e,n,t){const r=[],i=t||ty,s=e.length-1;for(let a=0;a<s;a++){let o=i(e[a],e[a+1]);if(n){const l=Array.isArray(n)?n[a]||Sn:n;o=ea(l,o)}r.push(o)}return r}function WS(e,n,{clamp:t=!0,ease:r,mixer:i}={}){const s=e.length;if(tv(s===n.length),s===1)return()=>n[0];if(s===2&&n[0]===n[1])return()=>n[1];const a=e[0]===e[1];e[0]>e[s-1]&&(e=[...e].reverse(),n=[...n].reverse());const o=VS(n,r,i),l=o.length,u=d=>{if(a&&d<e[0])return n[0];let f=0;if(l>1)for(;f<e.length-2&&!(d<e[f+1]);f++);const h=Ei(e[f],e[f+1],d);return o[f](h)};return t?d=>u(wt(e[0],e[s-1],d)):u}function FS(e,n){const t=e[e.length-1];for(let r=1;r<=n;r++){const i=Ei(0,n,r);e.push(be(t,1,i))}}function GS(e){const n=[0];return FS(n,e.length-1),n}function HS(e,n){return e.map(t=>t*n)}function zS(e,n){return e.map(()=>n||sy).splice(0,e.length-1)}function Io({duration:e=300,keyframes:n,times:t,ease:r="easeInOut"}){const i=BS(r)?r.map(Ip):Ip(r),s={done:!1,value:n[0]},a=HS(t&&t.length===n.length?t:GS(n),e),o=WS(a,n,{ease:Array.isArray(i)?i:zS(n,i)});return{calculatedDuration:e,next:l=>(s.value=o(l),s.done=l>=e,s)}}const $S=e=>{const n=({timestamp:t})=>e(t);return{start:()=>me.update(n,!0),stop:()=>Zt(n),now:()=>We.isProcessing?We.timestamp:it.now()}},JS={decay:Ap,inertia:Ap,tween:Io,keyframes:Io,spring:iy},qS=e=>e/100;class Nf extends ey{constructor(n){super(n),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.teardown();const{onStop:l}=this.options;l&&l()};const{name:t,motionValue:r,element:i,keyframes:s}=this.options,a=(i==null?void 0:i.KeyframeResolver)||Mf,o=(l,u)=>this.onKeyframesResolved(l,u);this.resolver=new a(s,o,t,r,i),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(n){const{type:t="keyframes",repeat:r=0,repeatDelay:i=0,repeatType:s,velocity:a=0}=this.options,o=xf(t)?t:JS[t]||Io;let l,u;o!==Io&&typeof n[0]!="number"&&(l=ea(qS,ty(n[0],n[1])),n=[0,100]);const d=o({...this.options,keyframes:n});s==="mirror"&&(u=o({...this.options,keyframes:[...n].reverse(),velocity:-a})),d.calculatedDuration===null&&(d.calculatedDuration=wv(d));const{calculatedDuration:f}=d,h=f+i,m=h*(r+1)-i;return{generator:d,mirroredGenerator:u,mapPercentToKeyframes:l,calculatedDuration:f,resolvedDuration:h,totalDuration:m}}onPostResolved(){const{autoplay:n=!0}=this.options;this.play(),this.pendingPlayState==="paused"||!n?this.pause():this.state=this.pendingPlayState}tick(n,t=!1){const{resolved:r}=this;if(!r){const{keyframes:k}=this.options;return{done:!0,value:k[k.length-1]}}const{finalKeyframe:i,generator:s,mirroredGenerator:a,mapPercentToKeyframes:o,keyframes:l,calculatedDuration:u,totalDuration:d,resolvedDuration:f}=r;if(this.startTime===null)return s.next(0);const{delay:h,repeat:m,repeatType:g,repeatDelay:y,onUpdate:v}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,n):this.speed<0&&(this.startTime=Math.min(n-d/this.speed,this.startTime)),t?this.currentTime=n:this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=Math.round(n-this.startTime)*this.speed;const p=this.currentTime-h*(this.speed>=0?1:-1),b=this.speed>=0?p<0:p>d;this.currentTime=Math.max(p,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=d);let x=this.currentTime,S=s;if(m){const k=Math.min(this.currentTime,d)/f;let T=Math.floor(k),P=k%1;!P&&k>=1&&(P=1),P===1&&T--,T=Math.min(T,m+1),!!(T%2)&&(g==="reverse"?(P=1-P,y&&(P-=y/f)):g==="mirror"&&(S=a)),x=wt(0,1,P)*f}const j=b?{done:!1,value:l[0]}:S.next(x);o&&(j.value=o(j.value));let{done:E}=j;!b&&u!==null&&(E=this.speed>=0?this.currentTime>=d:this.currentTime<=0);const C=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&E);return C&&i!==void 0&&(j.value=hl(l,this.options,i)),v&&v(j.value),C&&this.finish(),j}get duration(){const{resolved:n}=this;return n?mt(n.calculatedDuration):0}get time(){return mt(this.currentTime)}set time(n){n=pt(n),this.currentTime=n,this.holdTime!==null||this.speed===0?this.holdTime=n:this.driver&&(this.startTime=this.driver.now()-n/this.speed)}get speed(){return this.playbackSpeed}set speed(n){const t=this.playbackSpeed!==n;this.playbackSpeed=n,t&&(this.time=mt(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState="running";return}if(this.isStopped)return;const{driver:n=$S,onPlay:t,startTime:r}=this.options;this.driver||(this.driver=n(s=>this.tick(s))),t&&t();const i=this.driver.now();this.holdTime!==null?this.startTime=i-this.holdTime:this.startTime?this.state==="finished"&&(this.startTime=i):this.startTime=r??this.calcStartTime(),this.state==="finished"&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var n;if(!this._resolved){this.pendingPlayState="paused";return}this.state="paused",this.holdTime=(n=this.currentTime)!==null&&n!==void 0?n:0}complete(){this.state!=="running"&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";const{onComplete:n}=this.options;n&&n()}cancel(){this.cancelTime!==null&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(n){return this.startTime=0,this.tick(n,!0)}}const KS=new Set(["opacity","clipPath","filter","transform"]);function YS(e,n,t,{delay:r=0,duration:i=300,repeat:s=0,repeatType:a="loop",ease:o="easeInOut",times:l}={}){const u={[n]:t};l&&(u.offset=l);const d=Ev(o,i);return Array.isArray(d)&&(u.easing=d),e.animate(u,{delay:r,duration:i,easing:Array.isArray(d)?"linear":d,fill:"both",iterations:s+1,direction:a==="reverse"?"alternate":"normal"})}const QS=sf(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),Mo=10,XS=2e4;function ZS(e){return xf(e.type)||e.type==="spring"||!kv(e.ease)}function e9(e,n){const t=new Nf({...n,keyframes:e,repeat:0,delay:0,isGenerator:!0});let r={done:!1,value:e[0]};const i=[];let s=0;for(;!r.done&&s<XS;)r=t.sample(s),i.push(r.value),s+=Mo;return{times:void 0,keyframes:i,duration:s-Mo,ease:"linear"}}const ay={anticipate:_v,backInOut:Ov,circInOut:Uv};function n9(e){return e in ay}class Mp extends ey{constructor(n){super(n);const{name:t,motionValue:r,element:i,keyframes:s}=this.options;this.resolver=new Zv(s,(a,o)=>this.onKeyframesResolved(a,o),t,r,i),this.resolver.scheduleResolve()}initPlayback(n,t){let{duration:r=300,times:i,ease:s,type:a,motionValue:o,name:l,startTime:u}=this.options;if(!o.owner||!o.owner.current)return!1;if(typeof s=="string"&&Po()&&n9(s)&&(s=ay[s]),ZS(this.options)){const{onComplete:f,onUpdate:h,motionValue:m,element:g,...y}=this.options,v=e9(n,y);n=v.keyframes,n.length===1&&(n[1]=n[0]),r=v.duration,i=v.times,s=v.ease,a="keyframes"}const d=YS(o.owner.current,l,n,{...this.options,duration:r,times:i,ease:s});return d.startTime=u??this.calcStartTime(),this.pendingTimeline?(mp(d,this.pendingTimeline),this.pendingTimeline=void 0):d.onfinish=()=>{const{onComplete:f}=this.options;o.set(hl(n,this.options,t)),f&&f(),this.cancel(),this.resolveFinishedPromise()},{animation:d,duration:r,times:i,type:a,ease:s,keyframes:n}}get duration(){const{resolved:n}=this;if(!n)return 0;const{duration:t}=n;return mt(t)}get time(){const{resolved:n}=this;if(!n)return 0;const{animation:t}=n;return mt(t.currentTime||0)}set time(n){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.currentTime=pt(n)}get speed(){const{resolved:n}=this;if(!n)return 1;const{animation:t}=n;return t.playbackRate}set speed(n){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.playbackRate=n}get state(){const{resolved:n}=this;if(!n)return"idle";const{animation:t}=n;return t.playState}get startTime(){const{resolved:n}=this;if(!n)return null;const{animation:t}=n;return t.startTime}attachTimeline(n){if(!this._resolved)this.pendingTimeline=n;else{const{resolved:t}=this;if(!t)return Sn;const{animation:r}=t;mp(r,n)}return Sn}play(){if(this.isStopped)return;const{resolved:n}=this;if(!n)return;const{animation:t}=n;t.playState==="finished"&&this.updateFinishedPromise(),t.play()}pause(){const{resolved:n}=this;if(!n)return;const{animation:t}=n;t.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.resolveFinishedPromise(),this.updateFinishedPromise();const{resolved:n}=this;if(!n)return;const{animation:t,keyframes:r,duration:i,type:s,ease:a,times:o}=n;if(t.playState==="idle"||t.playState==="finished")return;if(this.time){const{motionValue:u,onUpdate:d,onComplete:f,element:h,...m}=this.options,g=new Nf({...m,keyframes:r,duration:i,type:s,ease:a,times:o,isGenerator:!0}),y=pt(this.time);u.setWithVelocity(g.sample(y-Mo).value,g.sample(y).value,Mo)}const{onStop:l}=this.options;l&&l(),this.cancel()}complete(){const{resolved:n}=this;n&&n.animation.finish()}cancel(){const{resolved:n}=this;n&&n.animation.cancel()}static supports(n){const{motionValue:t,name:r,repeatDelay:i,repeatType:s,damping:a,type:o}=n;if(!t||!t.owner||!(t.owner.current instanceof HTMLElement))return!1;const{onUpdate:l,transformTemplate:u}=t.owner.getProps();return QS()&&r&&KS.has(r)&&!l&&!u&&!i&&s!=="mirror"&&a!==0&&o!=="inertia"}}const t9={type:"spring",stiffness:500,damping:25,restSpeed:10},r9=e=>({type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),i9={type:"keyframes",duration:.8},s9={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},a9=(e,{keyframes:n})=>n.length>2?i9:_r.has(e)?e.startsWith("scale")?r9(n[1]):t9:s9;function o9({when:e,delay:n,delayChildren:t,staggerChildren:r,staggerDirection:i,repeat:s,repeatType:a,repeatDelay:o,from:l,elapsed:u,...d}){return!!Object.keys(d).length}const Rf=(e,n,t,r={},i,s)=>a=>{const o=bf(r,e)||{},l=o.delay||r.delay||0;let{elapsed:u=0}=r;u=u-pt(l);let d={keyframes:Array.isArray(t)?t:[null,t],ease:"easeOut",velocity:n.getVelocity(),...o,delay:-u,onUpdate:h=>{n.set(h),o.onUpdate&&o.onUpdate(h)},onComplete:()=>{a(),o.onComplete&&o.onComplete()},name:e,motionValue:n,element:s?void 0:i};o9(o)||(d={...d,...a9(e,d)}),d.duration&&(d.duration=pt(d.duration)),d.repeatDelay&&(d.repeatDelay=pt(d.repeatDelay)),d.from!==void 0&&(d.keyframes[0]=d.from);let f=!1;if((d.type===!1||d.duration===0&&!d.repeatDelay)&&(d.duration=0,d.delay===0&&(f=!0)),f&&!s&&n.get()!==void 0){const h=hl(d.keyframes,o);if(h!==void 0)return me.update(()=>{d.onUpdate(h),d.onComplete()}),new C6([])}return!s&&Mp.supports(d)?new Mp(d):new Nf(d)};function l9({protectedKeys:e,needsAnimating:n},t){const r=e.hasOwnProperty(t)&&n[t]!==!0;return n[t]=!1,r}function oy(e,n,{delay:t=0,transitionOverride:r,type:i}={}){var s;let{transition:a=e.getDefaultTransition(),transitionEnd:o,...l}=n;r&&(a=r);const u=[],d=i&&e.animationState&&e.animationState.getState()[i];for(const f in l){const h=e.getValue(f,(s=e.latestValues[f])!==null&&s!==void 0?s:null),m=l[f];if(m===void 0||d&&l9(d,f))continue;const g={delay:t,...bf(a||{},f)};let y=!1;if(window.MotionHandoffAnimation){const p=Mv(e);if(p){const b=window.MotionHandoffAnimation(p,f,me);b!==null&&(g.startTime=b,y=!0)}}Eu(e,f),h.start(Rf(f,h,m,e.shouldReduceMotion&&Av.has(f)?{type:!1}:g,e,y));const v=h.animation;v&&u.push(v)}return o&&Promise.all(u).then(()=>{me.update(()=>{o&&V6(e,o)})}),u}function Du(e,n,t={}){var r;const i=fl(e,n,t.type==="exit"?(r=e.presenceContext)===null||r===void 0?void 0:r.custom:void 0);let{transition:s=e.getDefaultTransition()||{}}=i||{};t.transitionOverride&&(s=t.transitionOverride);const a=i?()=>Promise.all(oy(e,i,t)):()=>Promise.resolve(),o=e.variantChildren&&e.variantChildren.size?(u=0)=>{const{delayChildren:d=0,staggerChildren:f,staggerDirection:h}=s;return c9(e,n,d+u,f,h,t)}:()=>Promise.resolve(),{when:l}=s;if(l){const[u,d]=l==="beforeChildren"?[a,o]:[o,a];return u().then(()=>d())}else return Promise.all([a(),o(t.delay)])}function c9(e,n,t=0,r=0,i=1,s){const a=[],o=(e.variantChildren.size-1)*r,l=i===1?(u=0)=>u*r:(u=0)=>o-u*r;return Array.from(e.variantChildren).sort(u9).forEach((u,d)=>{u.notify("AnimationStart",n),a.push(Du(u,n,{...s,delay:t+l(d)}).then(()=>u.notify("AnimationComplete",n)))}),Promise.all(a)}function u9(e,n){return e.sortNodePosition(n)}function d9(e,n,t={}){e.notify("AnimationStart",n);let r;if(Array.isArray(n)){const i=n.map(s=>Du(e,s,t));r=Promise.all(i)}else if(typeof n=="string")r=Du(e,n,t);else{const i=typeof n=="function"?fl(e,n,t.custom):n;r=Promise.all(oy(e,i,t))}return r.then(()=>{e.notify("AnimationComplete",n)})}const f9=of.length;function ly(e){if(!e)return;if(!e.isControllingVariants){const t=e.parent?ly(e.parent)||{}:{};return e.props.initial!==void 0&&(t.initial=e.props.initial),t}const n={};for(let t=0;t<f9;t++){const r=of[t],i=e.props[r];(_s(i)||i===!1)&&(n[r]=i)}return n}const h9=[...af].reverse(),p9=af.length;function m9(e){return n=>Promise.all(n.map(({animation:t,options:r})=>d9(e,t,r)))}function g9(e){let n=m9(e),t=Dp(),r=!0;const i=l=>(u,d)=>{var f;const h=fl(e,d,l==="exit"?(f=e.presenceContext)===null||f===void 0?void 0:f.custom:void 0);if(h){const{transition:m,transitionEnd:g,...y}=h;u={...u,...y,...g}}return u};function s(l){n=l(e)}function a(l){const{props:u}=e,d=ly(e.parent)||{},f=[],h=new Set;let m={},g=1/0;for(let v=0;v<p9;v++){const p=h9[v],b=t[p],x=u[p]!==void 0?u[p]:d[p],S=_s(x),j=p===l?b.isActive:null;j===!1&&(g=v);let E=x===d[p]&&x!==u[p]&&S;if(E&&r&&e.manuallyAnimateOnMount&&(E=!1),b.protectedKeys={...m},!b.isActive&&j===null||!x&&!b.prevProp||ul(x)||typeof x=="boolean")continue;const C=v9(b.prevProp,x);let k=C||p===l&&b.isActive&&!E&&S||v>g&&S,T=!1;const P=Array.isArray(x)?x:[x];let R=P.reduce(i(p),{});j===!1&&(R={});const{prevResolvedValues:F={}}=b,z={...F,...R},G=O=>{k=!0,h.has(O)&&(T=!0,h.delete(O)),b.needsAnimating[O]=!0;const A=e.getValue(O);A&&(A.liveStyle=!1)};for(const O in z){const A=R[O],L=F[O];if(m.hasOwnProperty(O))continue;let B=!1;wu(A)&&wu(L)?B=!Sv(A,L):B=A!==L,B?A!=null?G(O):h.add(O):A!==void 0&&h.has(O)?G(O):b.protectedKeys[O]=!0}b.prevProp=x,b.prevResolvedValues=R,b.isActive&&(m={...m,...R}),r&&e.blockInitialAnimation&&(k=!1),k&&(!(E&&C)||T)&&f.push(...P.map(O=>({animation:O,options:{type:p}})))}if(h.size){const v={};h.forEach(p=>{const b=e.getBaseTarget(p),x=e.getValue(p);x&&(x.liveStyle=!0),v[p]=b??null}),f.push({animation:v})}let y=!!f.length;return r&&(u.initial===!1||u.initial===u.animate)&&!e.manuallyAnimateOnMount&&(y=!1),r=!1,y?n(f):Promise.resolve()}function o(l,u){var d;if(t[l].isActive===u)return Promise.resolve();(d=e.variantChildren)===null||d===void 0||d.forEach(h=>{var m;return(m=h.animationState)===null||m===void 0?void 0:m.setActive(l,u)}),t[l].isActive=u;const f=a(l);for(const h in t)t[h].protectedKeys={};return f}return{animateChanges:a,setActive:o,setAnimateFunction:s,getState:()=>t,reset:()=>{t=Dp(),r=!0}}}function v9(e,n){return typeof n=="string"?n!==e:Array.isArray(n)?!Sv(n,e):!1}function sr(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Dp(){return{animate:sr(!0),whileInView:sr(),whileHover:sr(),whileTap:sr(),whileDrag:sr(),whileFocus:sr(),exit:sr()}}class ir{constructor(n){this.isMounted=!1,this.node=n}update(){}}class y9 extends ir{constructor(n){super(n),n.animationState||(n.animationState=g9(n))}updateAnimationControlsSubscription(){const{animate:n}=this.node.getProps();ul(n)&&(this.unmountControls=n.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:n}=this.node.getProps(),{animate:t}=this.node.prevProps||{};n!==t&&this.updateAnimationControlsSubscription()}unmount(){var n;this.node.animationState.reset(),(n=this.unmountControls)===null||n===void 0||n.call(this)}}let b9=0;class x9 extends ir{constructor(){super(...arguments),this.id=b9++}update(){if(!this.node.presenceContext)return;const{isPresent:n,onExitComplete:t}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||n===r)return;const i=this.node.animationState.setActive("exit",!n);t&&!n&&i.then(()=>t(this.id))}mount(){const{register:n}=this.node.presenceContext||{};n&&(this.unmount=n(this.id))}unmount(){}}const S9={animation:{Feature:y9},exit:{Feature:x9}};function Ws(e,n,t,r={passive:!0}){return e.addEventListener(n,t,r),()=>e.removeEventListener(n,t)}function na(e){return{point:{x:e.pageX,y:e.pageY}}}const w9=e=>n=>wf(n)&&e(n,na(n));function ps(e,n,t,r){return Ws(e,n,w9(t),r)}const Np=(e,n)=>Math.abs(e-n);function j9(e,n){const t=Np(e.x,n.x),r=Np(e.y,n.y);return Math.sqrt(t**2+r**2)}class cy{constructor(n,t,{transformPagePoint:r,contextWindow:i,dragSnapToOrigin:s=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const f=rc(this.lastMoveEventInfo,this.history),h=this.startEvent!==null,m=j9(f.offset,{x:0,y:0})>=3;if(!h&&!m)return;const{point:g}=f,{timestamp:y}=We;this.history.push({...g,timestamp:y});const{onStart:v,onMove:p}=this.handlers;h||(v&&v(this.lastMoveEvent,f),this.startEvent=this.lastMoveEvent),p&&p(this.lastMoveEvent,f)},this.handlePointerMove=(f,h)=>{this.lastMoveEvent=f,this.lastMoveEventInfo=tc(h,this.transformPagePoint),me.update(this.updatePoint,!0)},this.handlePointerUp=(f,h)=>{this.end();const{onEnd:m,onSessionEnd:g,resumeAnimation:y}=this.handlers;if(this.dragSnapToOrigin&&y&&y(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const v=rc(f.type==="pointercancel"?this.lastMoveEventInfo:tc(h,this.transformPagePoint),this.history);this.startEvent&&m&&m(f,v),g&&g(f,v)},!wf(n))return;this.dragSnapToOrigin=s,this.handlers=t,this.transformPagePoint=r,this.contextWindow=i||window;const a=na(n),o=tc(a,this.transformPagePoint),{point:l}=o,{timestamp:u}=We;this.history=[{...l,timestamp:u}];const{onSessionStart:d}=t;d&&d(n,rc(o,this.history)),this.removeListeners=ea(ps(this.contextWindow,"pointermove",this.handlePointerMove),ps(this.contextWindow,"pointerup",this.handlePointerUp),ps(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(n){this.handlers=n}end(){this.removeListeners&&this.removeListeners(),Zt(this.updatePoint)}}function tc(e,n){return n?{point:n(e.point)}:e}function Rp(e,n){return{x:e.x-n.x,y:e.y-n.y}}function rc({point:e},n){return{point:e,delta:Rp(e,uy(n)),offset:Rp(e,k9(n)),velocity:E9(n,.1)}}function k9(e){return e[0]}function uy(e){return e[e.length-1]}function E9(e,n){if(e.length<2)return{x:0,y:0};let t=e.length-1,r=null;const i=uy(e);for(;t>=0&&(r=e[t],!(i.timestamp-r.timestamp>pt(n)));)t--;if(!r)return{x:0,y:0};const s=mt(i.timestamp-r.timestamp);if(s===0)return{x:0,y:0};const a={x:(i.x-r.x)/s,y:(i.y-r.y)/s};return a.x===1/0&&(a.x=0),a.y===1/0&&(a.y=0),a}const dy=1e-4,C9=1-dy,T9=1+dy,fy=.01,P9=0-fy,A9=0+fy;function jn(e){return e.max-e.min}function I9(e,n,t){return Math.abs(e-n)<=t}function Lp(e,n,t,r=.5){e.origin=r,e.originPoint=be(n.min,n.max,e.origin),e.scale=jn(t)/jn(n),e.translate=be(t.min,t.max,e.origin)-e.originPoint,(e.scale>=C9&&e.scale<=T9||isNaN(e.scale))&&(e.scale=1),(e.translate>=P9&&e.translate<=A9||isNaN(e.translate))&&(e.translate=0)}function ms(e,n,t,r){Lp(e.x,n.x,t.x,r?r.originX:void 0),Lp(e.y,n.y,t.y,r?r.originY:void 0)}function Op(e,n,t){e.min=t.min+n.min,e.max=e.min+jn(n)}function M9(e,n,t){Op(e.x,n.x,t.x),Op(e.y,n.y,t.y)}function _p(e,n,t){e.min=n.min-t.min,e.max=e.min+jn(n)}function gs(e,n,t){_p(e.x,n.x,t.x),_p(e.y,n.y,t.y)}function D9(e,{min:n,max:t},r){return n!==void 0&&e<n?e=r?be(n,e,r.min):Math.max(e,n):t!==void 0&&e>t&&(e=r?be(t,e,r.max):Math.min(e,t)),e}function Bp(e,n,t){return{min:n!==void 0?e.min+n:void 0,max:t!==void 0?e.max+t-(e.max-e.min):void 0}}function N9(e,{top:n,left:t,bottom:r,right:i}){return{x:Bp(e.x,t,i),y:Bp(e.y,n,r)}}function Up(e,n){let t=n.min-e.min,r=n.max-e.max;return n.max-n.min<e.max-e.min&&([t,r]=[r,t]),{min:t,max:r}}function R9(e,n){return{x:Up(e.x,n.x),y:Up(e.y,n.y)}}function L9(e,n){let t=.5;const r=jn(e),i=jn(n);return i>r?t=Ei(n.min,n.max-r,e.min):r>i&&(t=Ei(e.min,e.max-i,n.min)),wt(0,1,t)}function O9(e,n){const t={};return n.min!==void 0&&(t.min=n.min-e.min),n.max!==void 0&&(t.max=n.max-e.min),t}const Nu=.35;function _9(e=Nu){return e===!1?e=0:e===!0&&(e=Nu),{x:Vp(e,"left","right"),y:Vp(e,"top","bottom")}}function Vp(e,n,t){return{min:Wp(e,n),max:Wp(e,t)}}function Wp(e,n){return typeof e=="number"?e:e[n]||0}const Fp=()=>({translate:0,scale:1,origin:0,originPoint:0}),si=()=>({x:Fp(),y:Fp()}),Gp=()=>({min:0,max:0}),Ce=()=>({x:Gp(),y:Gp()});function Pn(e){return[e("x"),e("y")]}function hy({top:e,left:n,right:t,bottom:r}){return{x:{min:n,max:t},y:{min:e,max:r}}}function B9({x:e,y:n}){return{top:n.min,right:e.max,bottom:n.max,left:e.min}}function U9(e,n){if(!n)return e;const t=n({x:e.left,y:e.top}),r=n({x:e.right,y:e.bottom});return{top:t.y,left:t.x,bottom:r.y,right:r.x}}function ic(e){return e===void 0||e===1}function Ru({scale:e,scaleX:n,scaleY:t}){return!ic(e)||!ic(n)||!ic(t)}function lr(e){return Ru(e)||py(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function py(e){return Hp(e.x)||Hp(e.y)}function Hp(e){return e&&e!=="0%"}function Do(e,n,t){const r=e-t,i=n*r;return t+i}function zp(e,n,t,r,i){return i!==void 0&&(e=Do(e,i,r)),Do(e,t,r)+n}function Lu(e,n=0,t=1,r,i){e.min=zp(e.min,n,t,r,i),e.max=zp(e.max,n,t,r,i)}function my(e,{x:n,y:t}){Lu(e.x,n.translate,n.scale,n.originPoint),Lu(e.y,t.translate,t.scale,t.originPoint)}const $p=.999999999999,Jp=1.0000000000001;function V9(e,n,t,r=!1){const i=t.length;if(!i)return;n.x=n.y=1;let s,a;for(let o=0;o<i;o++){s=t[o],a=s.projectionDelta;const{visualElement:l}=s.options;l&&l.props.style&&l.props.style.display==="contents"||(r&&s.options.layoutScroll&&s.scroll&&s!==s.root&&oi(e,{x:-s.scroll.offset.x,y:-s.scroll.offset.y}),a&&(n.x*=a.x.scale,n.y*=a.y.scale,my(e,a)),r&&lr(s.latestValues)&&oi(e,s.latestValues))}n.x<Jp&&n.x>$p&&(n.x=1),n.y<Jp&&n.y>$p&&(n.y=1)}function ai(e,n){e.min=e.min+n,e.max=e.max+n}function qp(e,n,t,r,i=.5){const s=be(e.min,e.max,i);Lu(e,n,t,s,r)}function oi(e,n){qp(e.x,n.x,n.scaleX,n.scale,n.originX),qp(e.y,n.y,n.scaleY,n.scale,n.originY)}function gy(e,n){return hy(U9(e.getBoundingClientRect(),n))}function W9(e,n,t){const r=gy(e,t),{scroll:i}=n;return i&&(ai(r.x,i.offset.x),ai(r.y,i.offset.y)),r}const vy=({current:e})=>e?e.ownerDocument.defaultView:null,F9=new WeakMap;class G9{constructor(n){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Ce(),this.visualElement=n}start(n,{snapToCursor:t=!1}={}){const{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;const i=d=>{const{dragSnapToOrigin:f}=this.getProps();f?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(na(d).point)},s=(d,f)=>{const{drag:h,dragPropagation:m,onDragStart:g}=this.getProps();if(h&&!m&&(this.openDragLock&&this.openDragLock(),this.openDragLock=L6(h),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Pn(v=>{let p=this.getAxisMotionValue(v).get()||0;if(rt.test(p)){const{projection:b}=this.visualElement;if(b&&b.layout){const x=b.layout.layoutBox[v];x&&(p=jn(x)*(parseFloat(p)/100))}}this.originPoint[v]=p}),g&&me.postRender(()=>g(d,f)),Eu(this.visualElement,"transform");const{animationState:y}=this.visualElement;y&&y.setActive("whileDrag",!0)},a=(d,f)=>{const{dragPropagation:h,dragDirectionLock:m,onDirectionLock:g,onDrag:y}=this.getProps();if(!h&&!this.openDragLock)return;const{offset:v}=f;if(m&&this.currentDirection===null){this.currentDirection=H9(v),this.currentDirection!==null&&g&&g(this.currentDirection);return}this.updateAxis("x",f.point,v),this.updateAxis("y",f.point,v),this.visualElement.render(),y&&y(d,f)},o=(d,f)=>this.stop(d,f),l=()=>Pn(d=>{var f;return this.getAnimationState(d)==="paused"&&((f=this.getAxisMotionValue(d).animation)===null||f===void 0?void 0:f.play())}),{dragSnapToOrigin:u}=this.getProps();this.panSession=new cy(n,{onSessionStart:i,onStart:s,onMove:a,onSessionEnd:o,resumeAnimation:l},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:u,contextWindow:vy(this.visualElement)})}stop(n,t){const r=this.isDragging;if(this.cancel(),!r)return;const{velocity:i}=t;this.startAnimation(i);const{onDragEnd:s}=this.getProps();s&&me.postRender(()=>s(n,t))}cancel(){this.isDragging=!1;const{projection:n,animationState:t}=this.visualElement;n&&(n.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}updateAxis(n,t,r){const{drag:i}=this.getProps();if(!r||!wa(n,i,this.currentDirection))return;const s=this.getAxisMotionValue(n);let a=this.originPoint[n]+r[n];this.constraints&&this.constraints[n]&&(a=D9(a,this.constraints[n],this.elastic[n])),s.set(a)}resolveConstraints(){var n;const{dragConstraints:t,dragElastic:r}=this.getProps(),i=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(n=this.visualElement.projection)===null||n===void 0?void 0:n.layout,s=this.constraints;t&&ri(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&i?this.constraints=N9(i.layoutBox,t):this.constraints=!1,this.elastic=_9(r),s!==this.constraints&&i&&this.constraints&&!this.hasMutatedConstraints&&Pn(a=>{this.constraints!==!1&&this.getAxisMotionValue(a)&&(this.constraints[a]=O9(i.layoutBox[a],this.constraints[a]))})}resolveRefConstraints(){const{dragConstraints:n,onMeasureDragConstraints:t}=this.getProps();if(!n||!ri(n))return!1;const r=n.current,{projection:i}=this.visualElement;if(!i||!i.layout)return!1;const s=W9(r,i.root,this.visualElement.getTransformPagePoint());let a=R9(i.layout.layoutBox,s);if(t){const o=t(B9(a));this.hasMutatedConstraints=!!o,o&&(a=hy(o))}return a}startAnimation(n){const{drag:t,dragMomentum:r,dragElastic:i,dragTransition:s,dragSnapToOrigin:a,onDragTransitionEnd:o}=this.getProps(),l=this.constraints||{},u=Pn(d=>{if(!wa(d,t,this.currentDirection))return;let f=l&&l[d]||{};a&&(f={min:0,max:0});const h=i?200:1e6,m=i?40:1e7,g={type:"inertia",velocity:r?n[d]:0,bounceStiffness:h,bounceDamping:m,timeConstant:750,restDelta:1,restSpeed:10,...s,...f};return this.startAxisValueAnimation(d,g)});return Promise.all(u).then(o)}startAxisValueAnimation(n,t){const r=this.getAxisMotionValue(n);return Eu(this.visualElement,n),r.start(Rf(n,r,0,t,this.visualElement,!1))}stopAnimation(){Pn(n=>this.getAxisMotionValue(n).stop())}pauseAnimation(){Pn(n=>{var t;return(t=this.getAxisMotionValue(n).animation)===null||t===void 0?void 0:t.pause()})}getAnimationState(n){var t;return(t=this.getAxisMotionValue(n).animation)===null||t===void 0?void 0:t.state}getAxisMotionValue(n){const t=`_drag${n.toUpperCase()}`,r=this.visualElement.getProps(),i=r[t];return i||this.visualElement.getValue(n,(r.initial?r.initial[n]:void 0)||0)}snapToCursor(n){Pn(t=>{const{drag:r}=this.getProps();if(!wa(t,r,this.currentDirection))return;const{projection:i}=this.visualElement,s=this.getAxisMotionValue(t);if(i&&i.layout){const{min:a,max:o}=i.layout.layoutBox[t];s.set(n[t]-be(a,o,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:n,dragConstraints:t}=this.getProps(),{projection:r}=this.visualElement;if(!ri(t)||!r||!this.constraints)return;this.stopAnimation();const i={x:0,y:0};Pn(a=>{const o=this.getAxisMotionValue(a);if(o&&this.constraints!==!1){const l=o.get();i[a]=L9({min:l,max:l},this.constraints[a])}});const{transformTemplate:s}=this.visualElement.getProps();this.visualElement.current.style.transform=s?s({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.resolveConstraints(),Pn(a=>{if(!wa(a,n,null))return;const o=this.getAxisMotionValue(a),{min:l,max:u}=this.constraints[a];o.set(be(l,u,i[a]))})}addListeners(){if(!this.visualElement.current)return;F9.set(this.visualElement,this);const n=this.visualElement.current,t=ps(n,"pointerdown",l=>{const{drag:u,dragListener:d=!0}=this.getProps();u&&d&&this.start(l)}),r=()=>{const{dragConstraints:l}=this.getProps();ri(l)&&l.current&&(this.constraints=this.resolveRefConstraints())},{projection:i}=this.visualElement,s=i.addEventListener("measure",r);i&&!i.layout&&(i.root&&i.root.updateScroll(),i.updateLayout()),me.read(r);const a=Ws(window,"resize",()=>this.scalePositionWithinConstraints()),o=i.addEventListener("didUpdate",({delta:l,hasLayoutChanged:u})=>{this.isDragging&&u&&(Pn(d=>{const f=this.getAxisMotionValue(d);f&&(this.originPoint[d]+=l[d].translate,f.set(f.get()+l[d].translate))}),this.visualElement.render())});return()=>{a(),t(),s(),o&&o()}}getProps(){const n=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:r=!1,dragPropagation:i=!1,dragConstraints:s=!1,dragElastic:a=Nu,dragMomentum:o=!0}=n;return{...n,drag:t,dragDirectionLock:r,dragPropagation:i,dragConstraints:s,dragElastic:a,dragMomentum:o}}}function wa(e,n,t){return(n===!0||n===e)&&(t===null||t===e)}function H9(e,n=10){let t=null;return Math.abs(e.y)>n?t="y":Math.abs(e.x)>n&&(t="x"),t}class z9 extends ir{constructor(n){super(n),this.removeGroupControls=Sn,this.removeListeners=Sn,this.controls=new G9(n)}mount(){const{dragControls:n}=this.node.getProps();n&&(this.removeGroupControls=n.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Sn}unmount(){this.removeGroupControls(),this.removeListeners()}}const Kp=e=>(n,t)=>{e&&me.postRender(()=>e(n,t))};class $9 extends ir{constructor(){super(...arguments),this.removePointerDownListener=Sn}onPointerDown(n){this.session=new cy(n,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:vy(this.node)})}createPanHandlers(){const{onPanSessionStart:n,onPanStart:t,onPan:r,onPanEnd:i}=this.node.getProps();return{onSessionStart:Kp(n),onStart:Kp(t),onMove:r,onEnd:(s,a)=>{delete this.session,i&&me.postRender(()=>i(s,a))}}}mount(){this.removePointerDownListener=ps(this.node.current,"pointerdown",n=>this.onPointerDown(n))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}const qa={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function Yp(e,n){return n.max===n.min?0:e/(n.max-n.min)*100}const $i={correct:(e,n)=>{if(!n.target)return e;if(typeof e=="string")if(q.test(e))e=parseFloat(e);else return e;const t=Yp(e,n.target.x),r=Yp(e,n.target.y);return`${t}% ${r}%`}},J9={correct:(e,{treeScale:n,projectionDelta:t})=>{const r=e,i=er.parse(e);if(i.length>5)return r;const s=er.createTransformer(e),a=typeof i[0]!="number"?1:0,o=t.x.scale*n.x,l=t.y.scale*n.y;i[0+a]/=o,i[1+a]/=l;const u=be(o,l,.5);return typeof i[2+a]=="number"&&(i[2+a]/=u),typeof i[3+a]=="number"&&(i[3+a]/=u),s(i)}};class q9 extends w.Component{componentDidMount(){const{visualElement:n,layoutGroup:t,switchLayoutGroup:r,layoutId:i}=this.props,{projection:s}=n;p6(K9),s&&(t.group&&t.group.add(s),r&&r.register&&i&&r.register(s),s.root.didUpdate(),s.addEventListener("animationComplete",()=>{this.safeToRemove()}),s.setOptions({...s.options,onExitComplete:()=>this.safeToRemove()})),qa.hasEverUpdated=!0}getSnapshotBeforeUpdate(n){const{layoutDependency:t,visualElement:r,drag:i,isPresent:s}=this.props,a=r.projection;return a&&(a.isPresent=s,i||n.layoutDependency!==t||t===void 0?a.willUpdate():this.safeToRemove(),n.isPresent!==s&&(s?a.promote():a.relegate()||me.postRender(()=>{const o=a.getStack();(!o||!o.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:n}=this.props.visualElement;n&&(n.root.didUpdate(),cf.postRender(()=>{!n.currentAnimation&&n.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:n,layoutGroup:t,switchLayoutGroup:r}=this.props,{projection:i}=n;i&&(i.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(i),r&&r.deregister&&r.deregister(i))}safeToRemove(){const{safeToRemove:n}=this.props;n&&n()}render(){return null}}function yy(e){const[n,t]=ev(),r=w.useContext(ef);return c.jsx(q9,{...e,layoutGroup:r,switchLayoutGroup:w.useContext(lv),isPresent:n,safeToRemove:t})}const K9={borderRadius:{...$i,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:$i,borderTopRightRadius:$i,borderBottomLeftRadius:$i,borderBottomRightRadius:$i,boxShadow:J9};function Y9(e,n,t){const r=Qe(e)?e:Us(e);return r.start(Rf("",r,n,t)),r.animation}function Q9(e){return e instanceof SVGElement&&e.tagName!=="svg"}const X9=(e,n)=>e.depth-n.depth;class Z9{constructor(){this.children=[],this.isDirty=!1}add(n){jf(this.children,n),this.isDirty=!0}remove(n){kf(this.children,n),this.isDirty=!0}forEach(n){this.isDirty&&this.children.sort(X9),this.isDirty=!1,this.children.forEach(n)}}function e5(e,n){const t=it.now(),r=({timestamp:i})=>{const s=i-t;s>=n&&(Zt(r),e(s-n))};return me.read(r,!0),()=>Zt(r)}const by=["TopLeft","TopRight","BottomLeft","BottomRight"],n5=by.length,Qp=e=>typeof e=="string"?parseFloat(e):e,Xp=e=>typeof e=="number"||q.test(e);function t5(e,n,t,r,i,s){i?(e.opacity=be(0,t.opacity!==void 0?t.opacity:1,r5(r)),e.opacityExit=be(n.opacity!==void 0?n.opacity:1,0,i5(r))):s&&(e.opacity=be(n.opacity!==void 0?n.opacity:1,t.opacity!==void 0?t.opacity:1,r));for(let a=0;a<n5;a++){const o=`border${by[a]}Radius`;let l=Zp(n,o),u=Zp(t,o);if(l===void 0&&u===void 0)continue;l||(l=0),u||(u=0),l===0||u===0||Xp(l)===Xp(u)?(e[o]=Math.max(be(Qp(l),Qp(u),r),0),(rt.test(u)||rt.test(l))&&(e[o]+="%")):e[o]=u}(n.rotate||t.rotate)&&(e.rotate=be(n.rotate||0,t.rotate||0,r))}function Zp(e,n){return e[n]!==void 0?e[n]:e.borderRadius}const r5=xy(0,.5,Bv),i5=xy(.5,.95,Sn);function xy(e,n,t){return r=>r<e?0:r>n?1:t(Ei(e,n,r))}function em(e,n){e.min=n.min,e.max=n.max}function Cn(e,n){em(e.x,n.x),em(e.y,n.y)}function nm(e,n){e.translate=n.translate,e.scale=n.scale,e.originPoint=n.originPoint,e.origin=n.origin}function tm(e,n,t,r,i){return e-=n,e=Do(e,1/t,r),i!==void 0&&(e=Do(e,1/i,r)),e}function s5(e,n=0,t=1,r=.5,i,s=e,a=e){if(rt.test(n)&&(n=parseFloat(n),n=be(a.min,a.max,n/100)-a.min),typeof n!="number")return;let o=be(s.min,s.max,r);e===s&&(o-=n),e.min=tm(e.min,n,t,o,i),e.max=tm(e.max,n,t,o,i)}function rm(e,n,[t,r,i],s,a){s5(e,n[t],n[r],n[i],n.scale,s,a)}const a5=["x","scaleX","originX"],o5=["y","scaleY","originY"];function im(e,n,t,r){rm(e.x,n,a5,t?t.x:void 0,r?r.x:void 0),rm(e.y,n,o5,t?t.y:void 0,r?r.y:void 0)}function sm(e){return e.translate===0&&e.scale===1}function Sy(e){return sm(e.x)&&sm(e.y)}function am(e,n){return e.min===n.min&&e.max===n.max}function l5(e,n){return am(e.x,n.x)&&am(e.y,n.y)}function om(e,n){return Math.round(e.min)===Math.round(n.min)&&Math.round(e.max)===Math.round(n.max)}function wy(e,n){return om(e.x,n.x)&&om(e.y,n.y)}function lm(e){return jn(e.x)/jn(e.y)}function cm(e,n){return e.translate===n.translate&&e.scale===n.scale&&e.originPoint===n.originPoint}class c5{constructor(){this.members=[]}add(n){jf(this.members,n),n.scheduleRender()}remove(n){if(kf(this.members,n),n===this.prevLead&&(this.prevLead=void 0),n===this.lead){const t=this.members[this.members.length-1];t&&this.promote(t)}}relegate(n){const t=this.members.findIndex(i=>n===i);if(t===0)return!1;let r;for(let i=t;i>=0;i--){const s=this.members[i];if(s.isPresent!==!1){r=s;break}}return r?(this.promote(r),!0):!1}promote(n,t){const r=this.lead;if(n!==r&&(this.prevLead=r,this.lead=n,n.show(),r)){r.instance&&r.scheduleRender(),n.scheduleRender(),n.resumeFrom=r,t&&(n.resumeFrom.preserveOpacity=!0),r.snapshot&&(n.snapshot=r.snapshot,n.snapshot.latestValues=r.animationValues||r.latestValues),n.root&&n.root.isUpdating&&(n.isLayoutDirty=!0);const{crossfade:i}=n.options;i===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(n=>{const{options:t,resumingFrom:r}=n;t.onExitComplete&&t.onExitComplete(),r&&r.options.onExitComplete&&r.options.onExitComplete()})}scheduleRender(){this.members.forEach(n=>{n.instance&&n.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function u5(e,n,t){let r="";const i=e.x.translate/n.x,s=e.y.translate/n.y,a=(t==null?void 0:t.z)||0;if((i||s||a)&&(r=`translate3d(${i}px, ${s}px, ${a}px) `),(n.x!==1||n.y!==1)&&(r+=`scale(${1/n.x}, ${1/n.y}) `),t){const{transformPerspective:u,rotate:d,rotateX:f,rotateY:h,skewX:m,skewY:g}=t;u&&(r=`perspective(${u}px) ${r}`),d&&(r+=`rotate(${d}deg) `),f&&(r+=`rotateX(${f}deg) `),h&&(r+=`rotateY(${h}deg) `),m&&(r+=`skewX(${m}deg) `),g&&(r+=`skewY(${g}deg) `)}const o=e.x.scale*n.x,l=e.y.scale*n.y;return(o!==1||l!==1)&&(r+=`scale(${o}, ${l})`),r||"none"}const cr={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},es=typeof window<"u"&&window.MotionDebug!==void 0,sc=["","X","Y","Z"],d5={visibility:"hidden"},um=1e3;let f5=0;function ac(e,n,t,r){const{latestValues:i}=n;i[e]&&(t[e]=i[e],n.setStaticValue(e,0),r&&(r[e]=0))}function jy(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;const{visualElement:n}=e.options;if(!n)return;const t=Mv(n);if(window.MotionHasOptimisedAnimation(t,"transform")){const{layout:i,layoutId:s}=e.options;window.MotionCancelOptimisedAnimation(t,"transform",me,!(i||s))}const{parent:r}=e;r&&!r.hasCheckedOptimisedAppear&&jy(r)}function ky({attachResizeListener:e,defaultParent:n,measureScroll:t,checkIsScrollRoot:r,resetTransform:i}){return class{constructor(a={},o=n==null?void 0:n()){this.id=f5++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,es&&(cr.totalNodes=cr.resolvedTargetDeltas=cr.recalculatedProjection=0),this.nodes.forEach(m5),this.nodes.forEach(x5),this.nodes.forEach(S5),this.nodes.forEach(g5),es&&window.MotionDebug.record(cr)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=a,this.root=o?o.root||o:this,this.path=o?[...o.path,o]:[],this.parent=o,this.depth=o?o.depth+1:0;for(let l=0;l<this.path.length;l++)this.path[l].shouldResetTransform=!0;this.root===this&&(this.nodes=new Z9)}addEventListener(a,o){return this.eventHandlers.has(a)||this.eventHandlers.set(a,new Ef),this.eventHandlers.get(a).add(o)}notifyListeners(a,...o){const l=this.eventHandlers.get(a);l&&l.notify(...o)}hasListeners(a){return this.eventHandlers.has(a)}mount(a,o=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=Q9(a),this.instance=a;const{layoutId:l,layout:u,visualElement:d}=this.options;if(d&&!d.current&&d.mount(a),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),o&&(u||l)&&(this.isLayoutDirty=!0),e){let f;const h=()=>this.root.updateBlockedByResize=!1;e(a,()=>{this.root.updateBlockedByResize=!0,f&&f(),f=e5(h,250),qa.hasAnimatedSinceResize&&(qa.hasAnimatedSinceResize=!1,this.nodes.forEach(fm))})}l&&this.root.registerSharedNode(l,this),this.options.animate!==!1&&d&&(l||u)&&this.addEventListener("didUpdate",({delta:f,hasLayoutChanged:h,hasRelativeTargetChanged:m,layout:g})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const y=this.options.transition||d.getDefaultTransition()||C5,{onLayoutAnimationStart:v,onLayoutAnimationComplete:p}=d.getProps(),b=!this.targetLayout||!wy(this.targetLayout,g)||m,x=!h&&m;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||x||h&&(b||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(f,x);const S={...bf(y,"layout"),onPlay:v,onComplete:p};(d.shouldReduceMotion||this.options.layoutRoot)&&(S.delay=0,S.type=!1),this.startAnimation(S)}else h||fm(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=g})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const a=this.getStack();a&&a.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,Zt(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(w5),this.animationId++)}getTransformTemplate(){const{visualElement:a}=this.options;return a&&a.getProps().transformTemplate}willUpdate(a=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&jy(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let d=0;d<this.path.length;d++){const f=this.path[d];f.shouldResetTransform=!0,f.updateScroll("snapshot"),f.options.layoutRoot&&f.willUpdate(!1)}const{layoutId:o,layout:l}=this.options;if(o===void 0&&!l)return;const u=this.getTransformTemplate();this.prevTransformTemplateValue=u?u(this.latestValues,""):void 0,this.updateSnapshot(),a&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(dm);return}this.isUpdating||this.nodes.forEach(y5),this.isUpdating=!1,this.nodes.forEach(b5),this.nodes.forEach(h5),this.nodes.forEach(p5),this.clearAllSnapshots();const o=it.now();We.delta=wt(0,1e3/60,o-We.timestamp),We.timestamp=o,We.isProcessing=!0,Yl.update.process(We),Yl.preRender.process(We),Yl.render.process(We),We.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,cf.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(v5),this.sharedNodes.forEach(j5)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,me.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){me.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;l<this.path.length;l++)this.path[l].updateScroll();const a=this.layout;this.layout=this.measure(!1),this.layoutCorrected=Ce(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:o}=this.options;o&&o.notify("LayoutMeasure",this.layout.layoutBox,a?a.layoutBox:void 0)}updateScroll(a="measure"){let o=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===a&&(o=!1),o){const l=r(this.instance);this.scroll={animationId:this.root.animationId,phase:a,isRoot:l,offset:t(this.instance),wasRoot:this.scroll?this.scroll.isRoot:l}}}resetTransform(){if(!i)return;const a=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,o=this.projectionDelta&&!Sy(this.projectionDelta),l=this.getTransformTemplate(),u=l?l(this.latestValues,""):void 0,d=u!==this.prevTransformTemplateValue;a&&(o||lr(this.latestValues)||d)&&(i(this.instance,u),this.shouldResetTransform=!1,this.scheduleRender())}measure(a=!0){const o=this.measurePageBox();let l=this.removeElementScroll(o);return a&&(l=this.removeTransform(l)),T5(l),{animationId:this.root.animationId,measuredBox:o,layoutBox:l,latestValues:{},source:this.id}}measurePageBox(){var a;const{visualElement:o}=this.options;if(!o)return Ce();const l=o.measureViewportBox();if(!(((a=this.scroll)===null||a===void 0?void 0:a.wasRoot)||this.path.some(P5))){const{scroll:d}=this.root;d&&(ai(l.x,d.offset.x),ai(l.y,d.offset.y))}return l}removeElementScroll(a){var o;const l=Ce();if(Cn(l,a),!((o=this.scroll)===null||o===void 0)&&o.wasRoot)return l;for(let u=0;u<this.path.length;u++){const d=this.path[u],{scroll:f,options:h}=d;d!==this.root&&f&&h.layoutScroll&&(f.wasRoot&&Cn(l,a),ai(l.x,f.offset.x),ai(l.y,f.offset.y))}return l}applyTransform(a,o=!1){const l=Ce();Cn(l,a);for(let u=0;u<this.path.length;u++){const d=this.path[u];!o&&d.options.layoutScroll&&d.scroll&&d!==d.root&&oi(l,{x:-d.scroll.offset.x,y:-d.scroll.offset.y}),lr(d.latestValues)&&oi(l,d.latestValues)}return lr(this.latestValues)&&oi(l,this.latestValues),l}removeTransform(a){const o=Ce();Cn(o,a);for(let l=0;l<this.path.length;l++){const u=this.path[l];if(!u.instance||!lr(u.latestValues))continue;Ru(u.latestValues)&&u.updateSnapshot();const d=Ce(),f=u.measurePageBox();Cn(d,f),im(o,u.latestValues,u.snapshot?u.snapshot.layoutBox:void 0,d)}return lr(this.latestValues)&&im(o,this.latestValues),o}setTargetDelta(a){this.targetDelta=a,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(a){this.options={...this.options,...a,crossfade:a.crossfade!==void 0?a.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==We.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(a=!1){var o;const l=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=l.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=l.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=l.isSharedProjectionDirty);const u=!!this.resumingFrom||this!==l;if(!(a||u&&this.isSharedProjectionDirty||this.isProjectionDirty||!((o=this.parent)===null||o===void 0)&&o.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:f,layoutId:h}=this.options;if(!(!this.layout||!(f||h))){if(this.resolvedRelativeTargetAt=We.timestamp,!this.targetDelta&&!this.relativeTarget){const m=this.getClosestProjectingParent();m&&m.layout&&this.animationProgress!==1?(this.relativeParent=m,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Ce(),this.relativeTargetOrigin=Ce(),gs(this.relativeTargetOrigin,this.layout.layoutBox,m.layout.layoutBox),Cn(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=Ce(),this.targetWithTransforms=Ce()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),M9(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):Cn(this.target,this.layout.layoutBox),my(this.target,this.targetDelta)):Cn(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const m=this.getClosestProjectingParent();m&&!!m.resumingFrom==!!this.resumingFrom&&!m.options.layoutScroll&&m.target&&this.animationProgress!==1?(this.relativeParent=m,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Ce(),this.relativeTargetOrigin=Ce(),gs(this.relativeTargetOrigin,this.target,m.target),Cn(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}es&&cr.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||Ru(this.parent.latestValues)||py(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var a;const o=this.getLead(),l=!!this.resumingFrom||this!==o;let u=!0;if((this.isProjectionDirty||!((a=this.parent)===null||a===void 0)&&a.isProjectionDirty)&&(u=!1),l&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(u=!1),this.resolvedRelativeTargetAt===We.timestamp&&(u=!1),u)return;const{layout:d,layoutId:f}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(d||f))return;Cn(this.layoutCorrected,this.layout.layoutBox);const h=this.treeScale.x,m=this.treeScale.y;V9(this.layoutCorrected,this.treeScale,this.path,l),o.layout&&!o.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(o.target=o.layout.layoutBox,o.targetWithTransforms=Ce());const{target:g}=o;if(!g){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(nm(this.prevProjectionDelta.x,this.projectionDelta.x),nm(this.prevProjectionDelta.y,this.projectionDelta.y)),ms(this.projectionDelta,this.layoutCorrected,g,this.latestValues),(this.treeScale.x!==h||this.treeScale.y!==m||!cm(this.projectionDelta.x,this.prevProjectionDelta.x)||!cm(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",g)),es&&cr.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(a=!0){var o;if((o=this.options.visualElement)===null||o===void 0||o.scheduleRender(),a){const l=this.getStack();l&&l.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=si(),this.projectionDelta=si(),this.projectionDeltaWithTransform=si()}setAnimationOrigin(a,o=!1){const l=this.snapshot,u=l?l.latestValues:{},d={...this.latestValues},f=si();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!o;const h=Ce(),m=l?l.source:void 0,g=this.layout?this.layout.source:void 0,y=m!==g,v=this.getStack(),p=!v||v.members.length<=1,b=!!(y&&!p&&this.options.crossfade===!0&&!this.path.some(E5));this.animationProgress=0;let x;this.mixTargetDelta=S=>{const j=S/1e3;hm(f.x,a.x,j),hm(f.y,a.y,j),this.setTargetDelta(f),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(gs(h,this.layout.layoutBox,this.relativeParent.layout.layoutBox),k5(this.relativeTarget,this.relativeTargetOrigin,h,j),x&&l5(this.relativeTarget,x)&&(this.isProjectionDirty=!1),x||(x=Ce()),Cn(x,this.relativeTarget)),y&&(this.animationValues=d,t5(d,u,this.latestValues,j,b,p)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=j},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(a){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(Zt(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=me.update(()=>{qa.hasAnimatedSinceResize=!0,this.currentAnimation=Y9(0,um,{...a,onUpdate:o=>{this.mixTargetDelta(o),a.onUpdate&&a.onUpdate(o)},onComplete:()=>{a.onComplete&&a.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const a=this.getStack();a&&a.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(um),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const a=this.getLead();let{targetWithTransforms:o,target:l,layout:u,latestValues:d}=a;if(!(!o||!l||!u)){if(this!==a&&this.layout&&u&&Ey(this.options.animationType,this.layout.layoutBox,u.layoutBox)){l=this.target||Ce();const f=jn(this.layout.layoutBox.x);l.x.min=a.target.x.min,l.x.max=l.x.min+f;const h=jn(this.layout.layoutBox.y);l.y.min=a.target.y.min,l.y.max=l.y.min+h}Cn(o,l),oi(o,d),ms(this.projectionDeltaWithTransform,this.layoutCorrected,o,d)}}registerSharedNode(a,o){this.sharedNodes.has(a)||this.sharedNodes.set(a,new c5),this.sharedNodes.get(a).add(o);const u=o.options.initialPromotionConfig;o.promote({transition:u?u.transition:void 0,preserveFollowOpacity:u&&u.shouldPreserveFollowOpacity?u.shouldPreserveFollowOpacity(o):void 0})}isLead(){const a=this.getStack();return a?a.lead===this:!0}getLead(){var a;const{layoutId:o}=this.options;return o?((a=this.getStack())===null||a===void 0?void 0:a.lead)||this:this}getPrevLead(){var a;const{layoutId:o}=this.options;return o?(a=this.getStack())===null||a===void 0?void 0:a.prevLead:void 0}getStack(){const{layoutId:a}=this.options;if(a)return this.root.sharedNodes.get(a)}promote({needsReset:a,transition:o,preserveFollowOpacity:l}={}){const u=this.getStack();u&&u.promote(this,l),a&&(this.projectionDelta=void 0,this.needsReset=!0),o&&this.setOptions({transition:o})}relegate(){const a=this.getStack();return a?a.relegate(this):!1}resetSkewAndRotation(){const{visualElement:a}=this.options;if(!a)return;let o=!1;const{latestValues:l}=a;if((l.z||l.rotate||l.rotateX||l.rotateY||l.rotateZ||l.skewX||l.skewY)&&(o=!0),!o)return;const u={};l.z&&ac("z",a,u,this.animationValues);for(let d=0;d<sc.length;d++)ac(`rotate${sc[d]}`,a,u,this.animationValues),ac(`skew${sc[d]}`,a,u,this.animationValues);a.render();for(const d in u)a.setStaticValue(d,u[d]),this.animationValues&&(this.animationValues[d]=u[d]);a.scheduleRender()}getProjectionStyles(a){var o,l;if(!this.instance||this.isSVG)return;if(!this.isVisible)return d5;const u={visibility:""},d=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,u.opacity="",u.pointerEvents=$a(a==null?void 0:a.pointerEvents)||"",u.transform=d?d(this.latestValues,""):"none",u;const f=this.getLead();if(!this.projectionDelta||!this.layout||!f.target){const y={};return this.options.layoutId&&(y.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,y.pointerEvents=$a(a==null?void 0:a.pointerEvents)||""),this.hasProjected&&!lr(this.latestValues)&&(y.transform=d?d({},""):"none",this.hasProjected=!1),y}const h=f.animationValues||f.latestValues;this.applyTransformsToTarget(),u.transform=u5(this.projectionDeltaWithTransform,this.treeScale,h),d&&(u.transform=d(h,u.transform));const{x:m,y:g}=this.projectionDelta;u.transformOrigin=`${m.origin*100}% ${g.origin*100}% 0`,f.animationValues?u.opacity=f===this?(l=(o=h.opacity)!==null&&o!==void 0?o:this.latestValues.opacity)!==null&&l!==void 0?l:1:this.preserveOpacity?this.latestValues.opacity:h.opacityExit:u.opacity=f===this?h.opacity!==void 0?h.opacity:"":h.opacityExit!==void 0?h.opacityExit:0;for(const y in To){if(h[y]===void 0)continue;const{correct:v,applyTo:p}=To[y],b=u.transform==="none"?h[y]:v(h[y],f);if(p){const x=p.length;for(let S=0;S<x;S++)u[p[S]]=b}else u[y]=b}return this.options.layoutId&&(u.pointerEvents=f===this?$a(a==null?void 0:a.pointerEvents)||"":"none"),u}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(a=>{var o;return(o=a.currentAnimation)===null||o===void 0?void 0:o.stop()}),this.root.nodes.forEach(dm),this.root.sharedNodes.clear()}}}function h5(e){e.updateLayout()}function p5(e){var n;const t=((n=e.resumeFrom)===null||n===void 0?void 0:n.snapshot)||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:i}=e.layout,{animationType:s}=e.options,a=t.source!==e.layout.source;s==="size"?Pn(f=>{const h=a?t.measuredBox[f]:t.layoutBox[f],m=jn(h);h.min=r[f].min,h.max=h.min+m}):Ey(s,t.layoutBox,r)&&Pn(f=>{const h=a?t.measuredBox[f]:t.layoutBox[f],m=jn(r[f]);h.max=h.min+m,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[f].max=e.relativeTarget[f].min+m)});const o=si();ms(o,r,t.layoutBox);const l=si();a?ms(l,e.applyTransform(i,!0),t.measuredBox):ms(l,r,t.layoutBox);const u=!Sy(o);let d=!1;if(!e.resumeFrom){const f=e.getClosestProjectingParent();if(f&&!f.resumeFrom){const{snapshot:h,layout:m}=f;if(h&&m){const g=Ce();gs(g,t.layoutBox,h.layoutBox);const y=Ce();gs(y,r,m.layoutBox),wy(g,y)||(d=!0),f.options.layoutRoot&&(e.relativeTarget=y,e.relativeTargetOrigin=g,e.relativeParent=f)}}}e.notifyListeners("didUpdate",{layout:r,snapshot:t,delta:l,layoutDelta:o,hasLayoutChanged:u,hasRelativeTargetChanged:d})}else if(e.isLead()){const{onExitComplete:r}=e.options;r&&r()}e.options.transition=void 0}function m5(e){es&&cr.totalNodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function g5(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function v5(e){e.clearSnapshot()}function dm(e){e.clearMeasurements()}function y5(e){e.isLayoutDirty=!1}function b5(e){const{visualElement:n}=e.options;n&&n.getProps().onBeforeLayoutMeasure&&n.notify("BeforeLayoutMeasure"),e.resetTransform()}function fm(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function x5(e){e.resolveTargetDelta()}function S5(e){e.calcProjection()}function w5(e){e.resetSkewAndRotation()}function j5(e){e.removeLeadSnapshot()}function hm(e,n,t){e.translate=be(n.translate,0,t),e.scale=be(n.scale,1,t),e.origin=n.origin,e.originPoint=n.originPoint}function pm(e,n,t,r){e.min=be(n.min,t.min,r),e.max=be(n.max,t.max,r)}function k5(e,n,t,r){pm(e.x,n.x,t.x,r),pm(e.y,n.y,t.y,r)}function E5(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}const C5={duration:.45,ease:[.4,0,.1,1]},mm=e=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),gm=mm("applewebkit/")&&!mm("chrome/")?Math.round:Sn;function vm(e){e.min=gm(e.min),e.max=gm(e.max)}function T5(e){vm(e.x),vm(e.y)}function Ey(e,n,t){return e==="position"||e==="preserve-aspect"&&!I9(lm(n),lm(t),.2)}function P5(e){var n;return e!==e.root&&((n=e.scroll)===null||n===void 0?void 0:n.wasRoot)}const A5=ky({attachResizeListener:(e,n)=>Ws(e,"resize",n),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),oc={current:void 0},Cy=ky({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!oc.current){const e=new A5({});e.mount(window),e.setOptions({layoutScroll:!0}),oc.current=e}return oc.current},resetTransform:(e,n)=>{e.style.transform=n!==void 0?n:"none"},checkIsScrollRoot:e=>window.getComputedStyle(e).position==="fixed"}),I5={pan:{Feature:$9},drag:{Feature:z9,ProjectionNode:Cy,MeasureLayout:yy}};function ym(e,n,t){const{props:r}=e;e.animationState&&r.whileHover&&e.animationState.setActive("whileHover",t==="Start");const i="onHover"+t,s=r[i];s&&me.postRender(()=>s(n,na(n)))}class M5 extends ir{mount(){const{current:n}=this.node;n&&(this.unmount=I6(n,t=>(ym(this.node,t,"Start"),r=>ym(this.node,r,"End"))))}unmount(){}}class D5 extends ir{constructor(){super(...arguments),this.isActive=!1}onFocus(){let n=!1;try{n=this.node.current.matches(":focus-visible")}catch{n=!0}!n||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=ea(Ws(this.node.current,"focus",()=>this.onFocus()),Ws(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function bm(e,n,t){const{props:r}=e;e.animationState&&r.whileTap&&e.animationState.setActive("whileTap",t==="Start");const i="onTap"+(t==="End"?"":t),s=r[i];s&&me.postRender(()=>s(n,na(n)))}class N5 extends ir{mount(){const{current:n}=this.node;n&&(this.unmount=R6(n,t=>(bm(this.node,t,"Start"),(r,{success:i})=>bm(this.node,r,i?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const Ou=new WeakMap,lc=new WeakMap,R5=e=>{const n=Ou.get(e.target);n&&n(e)},L5=e=>{e.forEach(R5)};function O5({root:e,...n}){const t=e||document;lc.has(t)||lc.set(t,{});const r=lc.get(t),i=JSON.stringify(n);return r[i]||(r[i]=new IntersectionObserver(L5,{root:e,...n})),r[i]}function _5(e,n,t){const r=O5(n);return Ou.set(e,t),r.observe(e),()=>{Ou.delete(e),r.unobserve(e)}}const B5={some:0,all:1};class U5 extends ir{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:n={}}=this.node.getProps(),{root:t,margin:r,amount:i="some",once:s}=n,a={root:t?t.current:void 0,rootMargin:r,threshold:typeof i=="number"?i:B5[i]},o=l=>{const{isIntersecting:u}=l;if(this.isInView===u||(this.isInView=u,s&&!u&&this.hasEnteredView))return;u&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",u);const{onViewportEnter:d,onViewportLeave:f}=this.node.getProps(),h=u?d:f;h&&h(l)};return _5(this.node.current,a,o)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:n,prevProps:t}=this.node;["amount","margin","root"].some(V5(n,t))&&this.startObserver()}unmount(){}}function V5({viewport:e={}},{viewport:n={}}={}){return t=>e[t]!==n[t]}const W5={inView:{Feature:U5},tap:{Feature:N5},focus:{Feature:D5},hover:{Feature:M5}},F5={layout:{ProjectionNode:Cy,MeasureLayout:yy}},_u={current:null},Ty={current:!1};function G5(){if(Ty.current=!0,!!rf)if(window.matchMedia){const e=window.matchMedia("(prefers-reduced-motion)"),n=()=>_u.current=e.matches;e.addListener(n),n()}else _u.current=!1}const H5=[...Xv,qe,er],z5=e=>H5.find(Qv(e)),xm=new WeakMap;function $5(e,n,t){for(const r in n){const i=n[r],s=t[r];if(Qe(i))e.addValue(r,i);else if(Qe(s))e.addValue(r,Us(i,{owner:e}));else if(s!==i)if(e.hasValue(r)){const a=e.getValue(r);a.liveStyle===!0?a.jump(i):a.hasAnimated||a.set(i)}else{const a=e.getStaticValue(r);e.addValue(r,Us(a!==void 0?a:i,{owner:e}))}}for(const r in t)n[r]===void 0&&e.removeValue(r);return n}const Sm=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class J5{scrapeMotionValuesFromProps(n,t,r){return{}}constructor({parent:n,props:t,presenceContext:r,reducedMotionConfig:i,blockInitialAnimation:s,visualState:a},o={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=Mf,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const m=it.now();this.renderScheduledAt<m&&(this.renderScheduledAt=m,me.render(this.render,!1,!0))};const{latestValues:l,renderState:u,onUpdate:d}=a;this.onUpdate=d,this.latestValues=l,this.baseTarget={...l},this.initialValues=t.initial?{...l}:{},this.renderState=u,this.parent=n,this.props=t,this.presenceContext=r,this.depth=n?n.depth+1:0,this.reducedMotionConfig=i,this.options=o,this.blockInitialAnimation=!!s,this.isControllingVariants=dl(t),this.isVariantNode=av(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(n&&n.current);const{willChange:f,...h}=this.scrapeMotionValuesFromProps(t,{},this);for(const m in h){const g=h[m];l[m]!==void 0&&Qe(g)&&g.set(l[m],!1)}}mount(n){this.current=n,xm.set(n,this),this.projection&&!this.projection.instance&&this.projection.mount(n),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((t,r)=>this.bindToMotionValue(r,t)),Ty.current||G5(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:_u.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){xm.delete(this.current),this.projection&&this.projection.unmount(),Zt(this.notifyUpdate),Zt(this.render),this.valueSubscriptions.forEach(n=>n()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const n in this.events)this.events[n].clear();for(const n in this.features){const t=this.features[n];t&&(t.unmount(),t.isMounted=!1)}this.current=null}bindToMotionValue(n,t){this.valueSubscriptions.has(n)&&this.valueSubscriptions.get(n)();const r=_r.has(n),i=t.on("change",o=>{this.latestValues[n]=o,this.props.onUpdate&&me.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0)}),s=t.on("renderRequest",this.scheduleRender);let a;window.MotionCheckAppearSync&&(a=window.MotionCheckAppearSync(this,n,t)),this.valueSubscriptions.set(n,()=>{i(),s(),a&&a(),t.owner&&t.stop()})}sortNodePosition(n){return!this.current||!this.sortInstanceNodePosition||this.type!==n.type?0:this.sortInstanceNodePosition(this.current,n.current)}updateFeatures(){let n="animation";for(n in Ci){const t=Ci[n];if(!t)continue;const{isEnabled:r,Feature:i}=t;if(!this.features[n]&&i&&r(this.props)&&(this.features[n]=new i(this)),this.features[n]){const s=this.features[n];s.isMounted?s.update():(s.mount(),s.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Ce()}getStaticValue(n){return this.latestValues[n]}setStaticValue(n,t){this.latestValues[n]=t}update(n,t){(n.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=n,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let r=0;r<Sm.length;r++){const i=Sm[r];this.propEventSubscriptions[i]&&(this.propEventSubscriptions[i](),delete this.propEventSubscriptions[i]);const s="on"+i,a=n[s];a&&(this.propEventSubscriptions[i]=this.on(i,a))}this.prevMotionValues=$5(this,this.scrapeMotionValuesFromProps(n,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(n){return this.props.variants?this.props.variants[n]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(n){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(n),()=>t.variantChildren.delete(n)}addValue(n,t){const r=this.values.get(n);t!==r&&(r&&this.removeValue(n),this.bindToMotionValue(n,t),this.values.set(n,t),this.latestValues[n]=t.get())}removeValue(n){this.values.delete(n);const t=this.valueSubscriptions.get(n);t&&(t(),this.valueSubscriptions.delete(n)),delete this.latestValues[n],this.removeValueFromRenderState(n,this.renderState)}hasValue(n){return this.values.has(n)}getValue(n,t){if(this.props.values&&this.props.values[n])return this.props.values[n];let r=this.values.get(n);return r===void 0&&t!==void 0&&(r=Us(t===null?void 0:t,{owner:this}),this.addValue(n,r)),r}readValue(n,t){var r;let i=this.latestValues[n]!==void 0||!this.current?this.latestValues[n]:(r=this.getBaseTargetFromProps(this.props,n))!==null&&r!==void 0?r:this.readValueFromInstance(this.current,n,this.options);return i!=null&&(typeof i=="string"&&(Kv(i)||Vv(i))?i=parseFloat(i):!z5(i)&&er.test(t)&&(i=$v(n,t)),this.setBaseTarget(n,Qe(i)?i.get():i)),Qe(i)?i.get():i}setBaseTarget(n,t){this.baseTarget[n]=t}getBaseTarget(n){var t;const{initial:r}=this.props;let i;if(typeof r=="string"||typeof r=="object"){const a=df(this.props,r,(t=this.presenceContext)===null||t===void 0?void 0:t.custom);a&&(i=a[n])}if(r&&i!==void 0)return i;const s=this.getBaseTargetFromProps(this.props,n);return s!==void 0&&!Qe(s)?s:this.initialValues[n]!==void 0&&i===void 0?void 0:this.baseTarget[n]}on(n,t){return this.events[n]||(this.events[n]=new Ef),this.events[n].add(t)}notify(n,...t){this.events[n]&&this.events[n].notify(...t)}}class Py extends J5{constructor(){super(...arguments),this.KeyframeResolver=Zv}sortInstanceNodePosition(n,t){return n.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(n,t){return n.style?n.style[t]:void 0}removeValueFromRenderState(n,{vars:t,style:r}){delete t[n],delete r[n]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:n}=this.props;Qe(n)&&(this.childSubscription=n.on("change",t=>{this.current&&(this.current.textContent=`${t}`)}))}}function q5(e){return window.getComputedStyle(e)}class K5 extends Py{constructor(){super(...arguments),this.type="html",this.renderInstance=mv}readValueFromInstance(n,t){if(_r.has(t)){const r=If(t);return r&&r.default||0}else{const r=q5(n),i=(fv(t)?r.getPropertyValue(t):r[t])||0;return typeof i=="string"?i.trim():i}}measureInstanceViewportBox(n,{transformPagePoint:t}){return gy(n,t)}build(n,t,r){pf(n,t,r.transformTemplate)}scrapeMotionValuesFromProps(n,t,r){return yf(n,t,r)}}class Y5 extends Py{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Ce}getBaseTargetFromProps(n,t){return n[t]}readValueFromInstance(n,t){if(_r.has(t)){const r=If(t);return r&&r.default||0}return t=gv.has(t)?t:lf(t),n.getAttribute(t)}scrapeMotionValuesFromProps(n,t,r){return bv(n,t,r)}build(n,t,r){mf(n,t,this.isSVGTag,r.transformTemplate)}renderInstance(n,t,r,i){vv(n,t,r,i)}mount(n){this.isSVGTag=vf(n.tagName),super.mount(n)}}const Q5=(e,n)=>uf(e)?new Y5(n):new K5(n,{allowProjection:e!==w.Fragment}),X5=j6({...S9,...W5,...I5,...F5},Q5),he=Bx(X5),At=e=>`/planned?title=${encodeURIComponent(e)}`,Z5=[{label:"首页",to:"/"},{label:"作品集",to:"/portfolio",children:[{label:"前端作品集",to:"/portfolio?cat=web"},{label:"游戏作品集",to:At("游戏作品集")},{label:"人工智能作品集",to:"/portfolio?cat=ai"}]},{label:"知识库",to:"/knowledge",children:[{label:"网站链接",to:"/links"},{label:"文件资源",to:At("文件资源")},{label:"知识图谱",to:"/graph"},{label:"骨架整理台",to:"/apps/skeleton"},{label:"学习笔记",children:[{label:"前端开发",children:[{label:"Vue",to:"/knowledge?cat=frontend"},{label:"React",to:"/knowledge?cat=frontend"}]},{label:"游戏开发",children:[{label:"Unity3D",to:"/knowledge?cat=gamedev"},{label:"三维建模",to:"/knowledge?cat=gamedev"}]},{label:"考研笔记",to:"/apps/learnlab?view=kaoyan"},{label:"人工智能笔记",to:"/knowledge?cat=tech"},{label:"算法笔记",to:At("算法笔记")},{label:"读书笔记",to:"/knowledge?cat=reading"},{label:"技术笔记",to:"/knowledge?cat=tech"},{label:"产品与想法",to:"/knowledge?cat=product"},{label:"灵感随记",to:At("灵感随记")}]}]},{label:"工具集",to:"/apps"},{label:"学习中心",to:"/apps/learnlab",children:[{label:"考研复习",to:"/apps/learnlab?view=kaoyan"},{label:"行书关联",to:"/apps/learnlab?view=px"},{label:"英语词根",to:"/apps/learnlab?view=en"}]},{label:"时间管理",to:"/studio",children:[{label:"日程计划",to:"/studio"},{label:"待办事项",to:"/studio"},{label:"人生规划",to:At("人生规划")}]},{label:"私人花园",to:"/garden",children:[{label:"日常记录",to:"/garden"},{label:"育儿成长日记",to:At("育儿成长日记")},{label:"写作",to:"/apps/readingdesk"},{label:"公众号·情感号",to:"/apps/emotiondesk"},{label:"相册",to:At("相册")},{label:"心愿单",to:At("心愿单")}]}],wm={to:"/studio",label:"工作台"};function Ay({item:e,onNavigate:n,depth:t=1}){const[r,i]=w.useState(!1),s=Array.isArray(e.children)&&e.children.length>0;return c.jsxs("li",{className:`nav-dd-item ${s?"has-children":""}`,children:[e.to?c.jsxs(Eo,{to:e.to,className:"nav-dd-link",onClick:()=>n==null?void 0:n(),children:[c.jsx("span",{className:"nav-dd-label",children:e.label}),s&&c.jsx("span",{className:"nav-dd-caret",onClick:a=>{a.preventDefault(),i(o=>!o)},children:"›"})]}):c.jsxs("button",{className:"nav-dd-link",onClick:()=>i(a=>!a),children:[c.jsx("span",{className:"nav-dd-label",children:e.label}),s&&c.jsx("span",{className:`nav-dd-caret ${r?"open":""}`,children:"›"})]}),s&&c.jsx("ul",{className:`nav-dd-sub nav-dd-depth-${t} ${r?"sub-open":""}`,children:e.children.map((a,o)=>c.jsx(Ay,{item:a,onNavigate:n,depth:t+1},o))})]})}function ew({item:e,onNavigate:n}){const[t,r]=w.useState(!1),i=Array.isArray(e.children)&&e.children.length>0;return c.jsxs("li",{className:`nav-item ${i?"has-menu":""} ${t?"menu-open":""}`,onMouseEnter:()=>i&&r(!0),onMouseLeave:()=>i&&r(!1),children:[c.jsx(Eo,{to:e.to||"#",end:e.to==="/",className:({isActive:s})=>`nav-link ${s?"active":""}`,onClick:()=>{i||n==null||n()},children:e.label}),i&&c.jsx("button",{className:`nav-caret nav-caret-btn ${t?"open":""}`,"aria-label":`展开${e.label}子菜单`,onClick:()=>r(s=>!s),children:"▾"}),i&&c.jsx("ul",{className:`nav-dropdown ${t?"open":""}`,children:e.children.map((s,a)=>c.jsx(Ay,{item:s,onNavigate:()=>{r(!1),n==null||n()}},a))})]})}function nw(){const[e,n]=w.useState(!1),[t,r]=w.useState(!1),i=Tt();return w.useEffect(()=>{const s=()=>n(window.scrollY>24);return s(),window.addEventListener("scroll",s,{passive:!0}),()=>window.removeEventListener("scroll",s,{passive:!0})},[]),w.useEffect(()=>{r(!1)},[i.pathname,i.search]),c.jsx(he.header,{initial:{y:-70,opacity:0},animate:{y:0,opacity:1},transition:{duration:.6,ease:[.22,1,.36,1]},className:`nav ${e?"nav-scrolled":""}`,children:c.jsxs("div",{className:"nav-inner container",children:[c.jsxs(Eo,{to:"/",className:"nav-logo",onClick:()=>r(!1),children:[c.jsx("span",{className:"logo-orb"}),c.jsxs("span",{children:["NEBULA",c.jsx("span",{className:"logo-thin",children:"·FOLIO"})]})]}),c.jsx("nav",{className:`nav-links ${t?"open":""}`,children:c.jsxs("ul",{className:"nav-root",children:[Z5.map((s,a)=>c.jsx(ew,{item:s,onNavigate:()=>r(!1)},a)),c.jsx("li",{className:"nav-item nav-private-item",children:c.jsx(Eo,{to:wm.to,className:({isActive:s})=>`nav-link nav-link-private ${s?"active":""}`,title:"只有你能进",onClick:()=>r(!1),children:wm.label})})]})}),c.jsxs("button",{className:`nav-burger ${t?"open":""}`,onClick:()=>r(s=>!s),"aria-label":"切换菜单",children:[c.jsx("span",{}),c.jsx("span",{}),c.jsx("span",{})]})]})})}const tw=["linglong","小塔","wujie"],Lf="nf.gate";function rw(){try{const e=localStorage.getItem(Lf);if(!e)return null;const n=JSON.parse(e);return!n||n.mode!=="invited"&&n.mode!=="guest"?null:n}catch{return null}}function iw(e){try{localStorage.setItem(Lf,JSON.stringify({mode:e,at:Date.now()}))}catch{}return{mode:e}}function sw(){try{localStorage.removeItem(Lf)}catch{}}function aw(){const e=()=>{sw(),window.location.reload()};return c.jsx("footer",{className:"site-footer",children:c.jsxs("div",{className:"container",children:[c.jsxs("span",{children:["© ",new Date().getFullYear()," Nebula Folio · 由 React + Three.js 驱动"]}),c.jsxs("span",{className:"footer-hint",children:["Designed & built with ☾ by a frontend developer",c.jsx("button",{type:"button",className:"footer-lock",onClick:e,title:"清除本机密令，回到吾界门面",children:"重新上锁"})]})]})})}function ow({children:e}){return c.jsx(he.main,{className:"page-shell",initial:{opacity:0,y:22},animate:{opacity:1,y:0},exit:{opacity:0,y:-14},transition:{duration:.35,ease:[.22,1,.36,1]},children:e})}const Iy="nf-perf-mode";function lw(){try{const t=new URLSearchParams(window.location.search).get("perf");if(t==="lite"||t==="full")return t;const r=localStorage.getItem(Iy);if(r==="lite"||r==="full")return r}catch{}const e=navigator;return e.deviceMemory&&e.deviceMemory<=4||e.hardwareConcurrency&&e.hardwareConcurrency<=4||window.matchMedia("(pointer: coarse)").matches&&window.innerWidth<=820?"lite":"full"}function cw(e){try{if(new URLSearchParams(window.location.search).get("perf"))return;localStorage.setItem(Iy,e)}catch{}}function uw({mode:e}){const[n,t]=w.useState(!1),r=w.useRef([]),i=w.useRef(0),s=w.useRef(e);if(s.current=e,w.useEffect(()=>{if(s.current!=="full")return;let o=performance.now();const l=u=>{if(r.current.push(u),u-o<2200)i.current=requestAnimationFrame(l);else{const d=(r.current[r.current.length-1]-r.current[0])/1e3;r.current.length/Math.max(d,.001)<34&&(cw("lite"),window.dispatchEvent(new CustomEvent("nf-perf-downgrade"))),t(!0)}};return i.current=requestAnimationFrame(l),()=>cancelAnimationFrame(i.current)},[]),n)return null;const a=e==="lite";return c.jsxs("div",{className:"perf-note",title:"性能模式：根据设备能力自动选择，可用 ?perf=full / ?perf=lite 强制指定",children:[c.jsx("span",{className:`perf-dot ${a?"lite":"full"}`}),a?"LITE MODE · 动效已降级":"FULL FX · 3D 运行中"]})}const dw="modulepreload",fw=function(e,n){return new URL(e,n).href},jm={},My=function(n,t,r){let i=Promise.resolve();if(t&&t.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));i=Promise.allSettled(t.map(u=>{if(u=fw(u,r),u in jm)return;jm[u]=!0;const d=u.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(!!r)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===u&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":dw,d||(m.as="script"),m.crossOrigin="",m.href=u,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return n().catch(s)})},hw="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!<>[]{}#$%&*",Hr=e=>/\s/.test(e);function km(e,n){const t=[];if(e<=0)return t;if(n==="start")for(let r=0;r<e;r++)t.push(r);else if(n==="end")for(let r=e-1;r>=0;r--)t.push(r);else{const r=Math.floor(e/2);let i=0;for(;t.length<e;){const s=i%2===0?r+i/2:r-Math.ceil(i/2);s>=0&&s<e&&t.push(s),i+=1}}return t}function Em(e,n,t){return Array.from(e).map((r,i)=>Hr(r)||n.has(i)?r:t[Math.floor(Math.random()*t.length)]).join("")}function pw({text:e,speed:n=50,maxIterations:t=10,revealDirection:r="center",useOriginalCharsOnly:i=!1,characters:s=hw,className:a="",replayOnHover:o=!0}){const l=w.useRef(null),[u,d]=w.useState(()=>Array.from(e).join("")),[f,h]=w.useState(!1),[m,g]=w.useState(()=>new Set),y=w.useRef(null),v=w.useRef(!1),p=w.useRef(0),b=i?Array.from(new Set(Array.from(e))).filter(j=>!Hr(j)):Array.from(s),x=w.useCallback(()=>{y.current&&(clearInterval(y.current),y.current=null)},[]);w.useEffect(()=>{var k;const j=l.current;if(!j)return;if((k=window.matchMedia)==null?void 0:k.call(window,"(prefers-reduced-motion: reduce)").matches){h(!0);return}const C=new IntersectionObserver(([T])=>{if(T.isIntersecting&&!v.current){v.current=!0,h(!1),g(new Set),p.current=0;const P=km(Array.from(e).length,r);y.current=setInterval(()=>{p.current+=1;const R=Math.max(1,Math.ceil(Array.from(e).filter(F=>!Hr(F)).length/t));g(F=>{const z=new Set(F);let G=0;for(const U of P)!z.has(U)&&G<R&&(z.add(U),G+=1);return d(Em(e,z,b)),(z.size>=Array.from(e).filter(U=>!Hr(U)).length||p.current>=t)&&(x(),d(e),h(!0)),z})},Math.max(16,n))}},{threshold:.1});return C.observe(j),()=>{C.disconnect(),x()}},[e,n,t,r,x]);const S=()=>{if(!o||y.current)return;v.current=!1,h(!1),g(new Set),p.current=0;const j=km(Array.from(e).length,r);x(),y.current=setInterval(()=>{p.current+=1;const E=Math.max(1,Math.ceil(Array.from(e).filter(C=>!Hr(C)).length/t));g(C=>{const k=new Set(C);let T=0;for(const P of j)!k.has(P)&&T<E&&(k.add(P),T+=1);return d(Em(e,k,b)),(k.size>=Array.from(e).filter(P=>!Hr(P)).length||p.current>=t)&&(x(),d(e),h(!0)),k})},Math.max(16,n))};return c.jsx("span",{ref:l,className:`decrypted-text ${f?"done":""} ${a}`,onMouseEnter:S,children:u})}function mw({as:e="span",color:n="#22d3ee",speed:t="6s",thickness:r=1,className:i="",children:s,...a}){const o={background:`radial-gradient(circle, ${n}, transparent 10%)`};return c.jsxs(e,{className:`star-border ${i}`,style:{padding:`${r}px 0`},...a,children:[c.jsx("span",{className:"star-border__beam top",style:{...o,animationDuration:t},"aria-hidden":"true"}),c.jsx("span",{className:"star-border__beam bottom",style:{...o,animationDuration:t},"aria-hidden":"true"}),c.jsx("span",{className:"star-border__inner",children:s})]})}function ve({children:e,delay:n=0,y:t=26,className:r="",...i}){return c.jsx(he.div,{className:r,initial:{opacity:0,y:t},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-60px"},transition:{duration:.55,delay:n,ease:[.22,1,.36,1]},...i,children:e})}function Pr({children:e,className:n="",stagger:t=.07}){return c.jsx(he.div,{className:n,initial:"hidden",whileInView:"show",viewport:{once:!0,margin:"-40px"},variants:{hidden:{},show:{transition:{staggerChildren:t}}},children:e})}function Ar({children:e,className:n="",y:t=20}){return c.jsx(he.div,{className:n,variants:{hidden:{opacity:0,y:t},show:{opacity:1,y:0,transition:{duration:.5,ease:[.22,1,.36,1]}}},children:e})}const li=[{id:"idea-box",category:"ai",title:"想法盒子",subtitle:'给"想得多、说得少"的人的访谈式小程序',year:2026,tags:["微信小程序","云开发","LLM"],accent:"violet",desc:"它先问你一个问题，你答，它替你说出没说出口的那句，存成一张卡，某天再随机递回给你。做给 INFJ，也做给自己：第一个用户是我。",highlights:["访谈式输入：先问再记，拒绝冷冰冰的输入框","笔记一键导出白底金句卡，直接发小红书","盲盒机制：随机翻出旧想法，防止它凉"],links:[]},{id:"nebula-folio",category:"web",title:"Nebula Folio · 个人网站",subtitle:"你现在看到的这个站",year:2026,tags:["React 18","Three.js","Vite"],accent:"cyan",desc:"霓虹深空风格的个人站。对外是展示：作品、简历、知识库；对内是带门禁的工作台：笔记本、计划板、私人花园。一台站，两种身份。",highlights:["内外分离：访客看展示，只有我能进工作台","笔记本内置访谈式模板，一键导出小红书金句卡","Three.js 星穹场景，低端设备自动降级"],links:[]},{id:"micro-demo",category:"web",title:"星尘 · 微前端演示",subtitle:"主站壳 + 独立子应用的第一根管道",year:2026,tags:["wujie","微前端","Canvas"],accent:"magenta",desc:"以后每个演示、每个产品，都单独开发、单独部署，从这里接进主站。这张卡就是那根管道的第一段。",highlights:["wujie 微前端：子应用零改造接入，任意技术栈都行","子应用崩溃不影响主站，互相隔离","以后所有 demo 的统一入口"],appId:"demo",links:[]},{id:"css-lab",category:"web",title:"CSS 动画实验室",subtitle:"读《Web 动画之旅》时，把每个理论都做成能看的 demo",year:2026,tags:["CSS","animation-fill-mode","微前端子应用"],accent:"amber",desc:"读技术文档最怕看完就忘，所以我一边读一边把每个结论做成能点的东西：填充模式的四个取值和五个实战坑、原文 demo 的逐帧复刻（SVG / SMIL / 3D）、动画的六个作用逐条演示，再到 WAAPI、rAF 跟随和磁吸导航。纯 CSS + 原生 JS，无依赖，独立子应用。",highlights:["填充模式吃透：四取值并排 + 六讲 + 五个实战坑（reverse / alternate 的首末帧陷阱）","缓动曲线同屏赛跑，回弹曲线用 cubic-bezier 越界值实现","滚动驱动动画零 JS：animation-timeline + animation-range"],appId:"css",links:[]},{id:"cesium-lab",category:"web",title:"Cesium 三维地球实验室",subtitle:"把一整套 Cesium 资料，拆成能看能拖的六个原理 demo",year:2026,tags:["Cesium","3D Tiles","WebGIS","微前端子应用"],accent:"cyan",desc:"工作里做的是停车运营的三维地图：视频值守、地图点聚合、3D Tiles 加载都碰过。这套实验室把资料库里那 33 个示例压成六个骨架：经纬度到底怎么变成地心坐标、标绘的线面怎么收尾、测地线为什么和直线不一样、tileset.json 怎么决定清晰度、天空盒六张图怎么缝、动态线和扫描线怎么每帧改一个参数。最后一个接真 Cesium，其余零依赖。",highlights:["坐标转换用 WGS84 真实公式正反算，误差当场校验","Vincenty 椭球测地线 vs 球面近似，同一对点三个数",'3D Tiles 逐层解剖 + SSE 屏幕误差计算器，看清"为什么这一层加载了"'],appId:"cesium",links:[]},{id:"bits-lab",category:"web",title:"Bits 效果实验室",subtitle:"React Bits × Vue Bits：同一效果，两种框架，切换着看",year:2026,tags:["React 18","Vue 3","动画","微前端子应用"],accent:"magenta",desc:"从 React Bits（47K+ Star）和 Vue Bits 里挑了 8 个最实用的效果：解密文字、逐词浮现、逐字入场、流光文字、星流边框、眩光悬停、数字滚动、磁力线阵。每个都同时给出 React 与 Vue 两份真实现，一键切换重挂载，看同一个效果在两个框架里长什么样。首页的标语和 CTA 按钮就是从这里出去的。",highlights:["双框架真实现：React hooks 版 + Vue composition 版，切换即重挂载","原仓库 motion-v 依赖用 CSS 过渡与 rAF 弹性逼近等效复现","首页同款：DecryptedText 标语 + StarBorder 按钮，先在这里验过再上首页"],appId:"bits",links:[]},{id:"three-lab",category:"web",title:"Three.js 实验室",subtitle:"《Threejs 通关秘籍》起步，从八个实战长到十八个面板的实验室",year:2026,tags:["Three.js","WebGL","着色与几何","微前端子应用"],accent:"cyan",desc:"噪声地形、隧道穿梭、雨雪粒子、3D 饼图、打碎重组、精灵标注、镜面反射、描边发光，后面又加了视锥剔除、WebGPU、HDR 环境光、物理引擎。每个都拆到可以单独看懂：顶点怎么被噪声抬高、倒影为什么是真的实时渲染、描边光怎么靠后期处理长出来。",highlights:["零构建：three 运行时本地化，动态 import 直接跑，不依赖打包器","Reflector / OutlinePass 等 addons 也已本地化，换清晰度、调发光都能实时玩","每个 demo 都带原理说明与关键代码，不是只有画面","自写极简轨道控制器，接进微前端也不打架"],appId:"three",links:[]},{id:"webgl-lab",category:"web",title:"WebGL 原生实验室",subtitle:"不引库，直接摸 WebGL 最底下那一层",year:2026,tags:["原生 WebGL","GLSL","手写矩阵","微前端子应用"],accent:"violet",desc:"魔法火焰：没有几何体，全屏像素跑同一段 fragment shader，噪声向上滚动、按值套颜色梯度，速度湍流蓝焰全是一个 uniform。三种几何体：立方体、球体、椎体的顶点自己数，MVP 矩阵手写 36 行，看清 three 帮你省掉的那层到底在干什么。",highlights:["fragment shader 噪声火焰：湍流 = 噪声套噪声，色温一键切换","三种几何体顶点全手数：立方体 24 顶点、球体经纬网格、椎体侧面 + 底面","手写 perspective / rotate / translate，MVP 一次乘完"],appId:"webgl",links:[]},{id:"dc-dashboard",category:"web",title:"三维机房监控大屏",subtitle:"把「动环监控」做成一眼看到红色告警的数字孪生",year:2026,tags:["Three.js","InstancedMesh","数据驱动","可视化大屏","微前端子应用"],accent:"cyan",desc:"数据中心动环监控场景的完整落地：设备表（deviceId → 坐标/尺寸/业务状态）驱动 60 台机柜的 InstancedMesh 阵列，告警状态只写实例属性、脉冲在顶点着色器里算，点击机柜下钻看功率负载温度，A/B/C 区一键筛选，1920×1080 设计稿等比缩放适配并显式反算鼠标坐标。",highlights:["数据与渲染解耦：业务表是唯一事实源，三维只负责把表画出来","告警脉冲在 GPU：每实例 aGlow/aAlarm 属性 + onBeforeCompile 注入，CPU 每帧零上传","大屏适配：1920 基线 scale 方案，鼠标坐标除以缩放比反算，拾取不偏","趋势图零依赖：Canvas 2D 手绘双折线 + 渐变填充，读数与三维同源"],appId:"dc",links:[]},{id:"wms-twin",category:"web",title:"智能仓储数字孪生",subtitle:"参数化货架生成 + AGV 轨迹搬运",year:2026,tags:["Three.js","CatmullRomCurve3","状态机","InstancedMesh","微前端子应用"],accent:"cyan",desc:"仓储孪生的两个核心机制：一份数据表参数化生成 4 排双面货架 240 货位（立柱/层板/灯带/货位全实例化，货位状态即实例色）；三台 AGV 沿 CatmullRom 闭环按弧长巡航，朝向取切线，取货/搬运/卸货状态机驱动货箱从货位飞上车再交付出库口。",highlights:["场景配置即数据：RACKS/CELLS 表驱动生成，改布局不改代码","AGV 曲线运动：getPointAt 弧长参数化防弯道变速，getTangentAt 朝向不横飘","搬运是状态机不是 setTimeout：idle/toPick/picking/toDrop/dropping 五态驱动","点击货位 instanceId 反查 CELLS 表，SKU/批次/数量即时可查"],appId:"wms",links:[]},{id:"js-lab",category:"web",title:"原生 JS 实验室",subtitle:"不用装库，浏览器早就内置了",year:2026,tags:["原生 JS","浏览器 API","微前端子应用"],accent:"cyan",desc:'Custom Highlight API 不插一个标签就能高亮文本；@property 把 CSS 变量从字符串变数字，transition 才能插值；View Transitions 让"共享元素动画"变成两行代码；还有 60 行写完的链式迷你动画库。',highlights:["Range + Highlight：改关键词不动 DOM，样式全在 ::highlight() 里","@property 对照实验：同一段 transition，注册与未注册一秒看懂差别","View Transitions：列表↔详情形变，JS 只负责换内容"],appId:"js",links:[]},{id:"canvas-lab",category:"web",title:"Canvas 实验室",subtitle:"背景特效三章，从骨架到封装",year:2026,tags:["Canvas 2D","requestAnimationFrame","微前端子应用"],accent:"cyan",desc:"随机粒子是所有 Canvas 动画的骨架：清屏、更新、撞墙反向、画圆；鼠标互动只加了一条距离公式，排斥/聚拢一键切，连线亮度随距离衰减；最后一个面板把前两个封装成 ParticleField 类，自带 DPR 适配、降帧和页面隐藏自动暂停。",highlights:["三面板递进：同一个粒子系统，每章只多做一个机制","devicePixelRatio 适配：Retina 屏不发虚，标签实时显示实际帧率","降帧 + visibilitychange：目标 30fps 就每两帧画一次，切走自动停"],appId:"canvas",links:[]},{id:"widgets-lab",category:"web",title:"组件交互实验室",subtitle:"把 React 帮你做的事，用 vanilla JS 做一遍",year:2026,tags:["原生 JS","组件原理","Web Audio","微前端子应用"],accent:"emerald",desc:"读掘金《React 通关秘籍》组件实战与原理篇时留下的练手场：防删除水印、五种 Observer、手写 Zustand、HSV 取色器、漫游引导、Web Audio 钢琴。六个机制全部无 React 依赖，拆开看框架底下那层到底在干什么。",highlights:["水印守卫：canvas 平铺水印 + MutationObserver，删一次防一次","createStore 15 行：getState/setState/subscribe，双组件共享 store","onBoarding 挖孔：box-shadow 负空间 + 气泡自动上下定位","钢琴：振荡器 + ADSR 包络，鼠标键盘双输入，四种波形"],appId:"widgets",links:[]},{id:"ssr-lab",category:"web",title:"SSR 解剖台",subtitle:"NestJS 一个进程，两个身份",year:2026,tags:["NestJS","React SSR","微前端子应用"],accent:"violet",desc:"读掘金《用 NestJS 构建的 SSR 混合渲染方案》时真搭的骨架：Controller 只返数据，拦截器四段 map 拼出 HTML，浏览器 hydrateRoot 接管。面板里的 HTML、状态、耗时全部来自真实运行的服务端，可切换「关 JS / 不转义」亲眼看到 SEO 直出与脚本截断现场。",highlights:["流水线可视化：injectStyle → injectJS → injectSEO → renderToString，每段真实产物","双栏对照：左边 view-source，右边带着真 React hydrate 的页面，可交互","不转义现场：状态里的 <\/script> 截断脚本，React error #423 页面清空"],appId:"ssr",links:[]}],Ka=[{id:"all",label:"全部"},{id:"ai",label:"AI 产品"},{id:"web",label:"前端实现"}],Dy={cyan:"linear-gradient(135deg, #062a3a 0%, #0b1226 55%, #123a52 100%)",violet:"linear-gradient(135deg, #241a4d 0%, #0b1226 55%, #3b1d66 100%)",magenta:"linear-gradient(135deg, #3a1140 0%, #0b1226 55%, #4d1a44 100%)",amber:"linear-gradient(135deg, #3a2a08 0%, #0b1226 55%, #4a3410 100%)",emerald:"linear-gradient(135deg, #063226 0%, #0b1226 55%, #0d4034 100%)"},wr={cyan:"#22d3ee",violet:"#8b5cf6",magenta:"#e879f9",amber:"#fbbf24",emerald:"#34d399"},gw=[{id:"fs-YNJndd0WSoipFvxjtcJcPs9Hnvf",category:"reading",title:"人性的枷锁读书笔记",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"读书笔记 在左侧 “**+**” 菜单点击“思维导图”创建你自己的读书思维笔记 🧠 飞书思维导图（请在飞书原文查看） 灵感摘抄 人类语言真正独特的功能，在于能够传达一些根本不存在的事物的信息。传说，神话，宗教应运而生。 …",body:`## 读书笔记

> 在左侧 “**+**” 菜单点击“思维导图”创建你自己的读书思维笔记

> 🧠 飞书思维导图（请在飞书原文查看）

## 灵感摘抄

- 人类语言真正独特的功能，在于能够传达一些根本不存在的事物的信息。传说，神话，宗教应运而生。 

## 引申阅读

> 在阅读中发现感兴趣的地方，拓展阅读的广度和深度

- 《未来简史》
- 《乌合之众》
- 《美丽新世界》

# 《美丽新世界》

> 🧠 飞书思维导图（请在飞书原文查看）

## 全书结构

- 

## 灵感摘抄

- 

## 引申阅读

-`,feishuUrl:"https://my.feishu.cn/docx/YNJndd0WSoipFvxjtcJcPs9Hnvf"},{id:"fs-NU2gd6iwToNMWlxcbibc7yXqnqg",category:"reading",title:"指匠读书笔记",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"👤 作者：萨拉·沃特斯【英】，阿朗【译】** 📚 类别：应该文学/畅销小说** ✅ 阅读时间：8小时** ❤️ 推荐指数：⭐️⭐️⭐️⭐️⭐️** 📒 简介：这本书主要讲述了维多利亚时期，关于两个女孩在卷入一场筹谋了十七…",body:`> 👤 
**作者：萨拉·沃特斯【英】，阿朗【译】**

> 📚 
**类别：应该文学/畅销小说**

> ✅ 
**阅读时间：8小时**

> ❤️ 
**推荐指数：⭐️⭐️⭐️⭐️⭐️**

> 📒 
**简介：这本书主要讲述了维多利亚时期，关于两个女孩在卷入一场筹谋了十七年左右的骗局中，彼此救赎并相爱。这是一部反转又反转的哥特式悬疑小说，是一部充满十九世纪珍闻的纯文学。**
作者分别通过两个女孩的视角来讲述，彼此都以为对方是待宰的羔羊，而自己是那个猎人，实则这一切都是被操控的。
一个是坐拥家财的千金小姐，从小在精神病院被一群护士带大，十一岁左右，她的舅舅认为她被教养好了，就把她接回去，日日被迫抄写舅舅的情色藏书，甚至在有外宾访问时，还要给他们朗读这些藏书，她已经百毒不侵了。在深宅中，她戴着白色的手套，所有的动作都要很轻，没有玩伴，没有自由。
另一个是从小生活在贼窝，但是却被养母保护的很好的小毛贼，天真单纯，以为自己很聪明，所以当那个觊觎千金小姐金钱的，洞彻人心，自以为很迷人的绅士来邀请她参加这场骗局时，她虽然有些害怕，但还是去了。而后反被做局送到了精神病院，她觉醒为一个女战士，决心为自己复仇。

# 书摘

### 第 1 章

> 🔆 
【精彩片段】
他垂下手，手心向上，曲起中指；这个手势，他用这个手势表示的字——指匠——在我们波镇就是小偷的暗称。

> 🔆 
【精彩片段】
因为我知道她的命运——知道的一清二楚，而且正帮忙把它变成现实！她的世界那么奇异，那么安静和封闭，使真实世界——那个平凡的，尔虞我诈的，我坐着大嚼猪头肉喝着热酒，听萨克斯比大娘和约翰·弗鲁姆笑谈我从绅士这笔横财六发达了该如何挥霍——那个真实世界，离这个世界那么远，远得它的艰难都失去了意义。起初我会对自己说，“绅士来了，我就做这个”或者“等他把她搞进疯人院，我就做那个”。我会这么想，然后看见她，那么单纯和美好，这些念头就会消失，然后我会帮她梳头或者整理她的裙带。我并不觉得愧疚——不是很愧疚，也没有在那时愧疚。我只是觉得，既然我们要在一起相处那么多时间，就尽量对她好点，少想一点她的将来，这样比较容易，感觉上没那么残忍。


### 第 2 章

> ✨ 
【精彩片段】
也许小孩真的像马一样，是可以驯服的。舅舅在纸堆里埋下头去，让我们退下。我便乖乖的回房里学做针线。让我畏缩的并不是鞭打的警告，而是我知道强大的耐心能有多残酷。没有什么比疯子的耐心更可怕的了。我见识过疯子做的无用功——把沙子从一个有漏洞的杯子倒进另一个，去数一件破旧衣服上的针脚，或者去数一道太阳光柱里的尘粒，往无形的账本里填写数目。若她们不是女人，而是有钱的绅士，也许她们就成为了学者，还能吩咐下人做事，这都说不定。当然，这也是后来，当我完全了解了舅舅的癖好，才有这样的念头。当天，童年的我只看到了事物的表面。但我知道那是黑暗的，也知道那是安静无声的——其实，它的本质，就是那黑暗寂静的本质，像水，像蜡，充满了舅舅家这座大宅。
我若挣扎，它会把我拉进去，吞没在其中。
当时，我不愿被它淹没。
于是我停止了挣扎。在它那黏稠的漩涡中，随波逐流。

> 🏆 
【精彩片段】
当然，她不知道，其实是她，才需要变得健壮丰满——是她，才需要慢慢学会，跟循规条，跟循铃声和信号，行止坐卧，进食和睡眠。她以为她在取笑我，她以为她在怜悯我！她学到这大宅里的规矩，却不明白，那些束缚我的陈规节律，将迅速把她束缚。它们会像摩洛哥皮或小牛皮，把她绑牢……我已惯于把自己想象成书本，现在我觉得，对她而言，我就是一本书：她不用识字的眼看我，她看的见形状，却看不懂内容。她看见白皙的皮肤——她说“您真白啊！”——却看不见皮肤之下流动的，败坏的血。

> ✨ 
【精彩片段】
我无所不知，却又一无所知

> ✏️ 
【精彩片段】
当然，我希望她把我吞没。我需要她把我吞没。而且我感到我已经开始放弃我的生活，放弃得那么轻松，犹如灯芯放出黑烟，染污了护它的玻璃罩，又如蜘蛛吐出银丝，套牢了颤抖的飞蛾。我想象那银丝，紧紧绑住她。她却毫无知觉。等她知道时，已经太迟了。那时她将会发现，她是怎样被包装，被改变，变成了我的模样。而现在，她只觉得疲惫，焦躁，无聊。

> ✨ 
【精彩片段】
因为，你赤着手就来到我这里，而在常人的世界——这房间以外那个平凡的世界——但凡染指硫酸和砒霜的人，都有护罩护手。你与他们不同。这里才是你的领域。这是我精心计划，我已经给你一点一点喂食了毒药。现在，是加大剂量的时候了。
不可胡乱给人。你要是说出去，他们会认为你思想肮脏。你听明白了吗？我已在你的唇上涂了毒药，莫德，你记住。


### 第 3 章

> 💎 
【精彩片段】
这是一种迟缓的病痛，不像我刚到这里时，那种让我出汗的尖锐的恐惧。它慢慢地，鬼鬼祟祟地潜伏进来，变成了疯人院生活的一部分——就像墙上的颜色，食物的味道，病人们哭喊的声音，它悄悄在我身上扎了根，当我察觉时，已经太晚了。我还是对每一个跟我说话的人说，我脑子很清楚很正常，我进疯人院是被搞错了，我不是莫德·里弗斯，应该马上被放出去。但是，我说了太多遍以后，这些话变得软弱无力，就像钱币用久了以后，头像就磨损得模糊不清。最后，有一天，我和一个女人在花园里散步时又说了一遍，她带着怜悯的表情看着我。
“我曾经也跟你想的一样”，她和善的对我说，“但是，你知道吗，我怕你是来了这里之后疯了。我们这儿的人都有点奇怪，你看看周围就知道。你看看你自己就知道了。”
我已经很久，我也不记得多久了，没去想过我在别人眼中是啥模样。克里斯蒂医生不给我们镜子，怕我们打碎了。
我慢慢走过去，带着恐惧，自己大量着自己。
我的头发还缝在头顶，不过线已经松了，头发也七拱八翘了。我的脸色苍白，满是青的紫的瘢痕和伤口。我的眼睛肿着——是因为缺乏睡眠吧——眼圈发红。我的脸从未像现在这么尖瘦，脖子细的像麻杆。格子尼裙子套在我身上，像个挂着的洗衣袋，领口漏出莫德那只旧手套的脏兮兮的指尖，我还把这东西藏在胸口。你还可以勉强看出，小牛皮上有我的牙齿印。

> 💎 
【精彩片段】
其实，这跟死也没有多少区别了。我睡在黑暗里，没有梦，没有思想。我甚至不是我自己，我什么都不是了。或许，我再也不会成为从前的那个我了。
我就像一只羊羔，乖乖地跟着走。我身上到处是青肿淤血，还有烫伤，但我没啥感觉。我没有哭。我坐着，和其他女人一样，对什么都视而不见。我听说她们想过给我上帆布手箍，谨防我再次抽风。但见我这么乖，就放弃了这想法。培根护士被我撞过的眼圈还是黑的，我估计，如果她能单独把我拉到一边，可能会打我一顿——我想，要是她真的这么干，我也不会躲闪，任打任罚了。但是，和其他的一切一样，她好像也变了。她看我的眼神也奇怪起来。有一天晚上，我躺在床上，其他人都闭上了眼睛，她看着我，轻言细语地说“你还好吧？”她瞟了一眼其他几张床，眼光又回到我脸上，“没记恨我吧——莫德？都好的，是吧？我们总得找点乐子不是？要不，我们也疯了……”
我转过头去，但我知道，她还在看着我。无所谓了。现在我什么都无所谓了。之前，我总是把弦绷的紧紧的，时刻找机会逃跑，结果哪也没去成。突然间，我对萨克斯比大娘、易布斯大叔、绅士、甚至莫德的记忆，都变得模糊起来。我脑子里好像充满了烟幕。有时候我也觉得我真的就是莫德吧，既然这么多人都认为我是。
我也习惯了被摇晃，被呵斥，被打耳光。我也习惯了看着其他病人们被呵斥被打。我对什么都习惯了。我习惯了我的床，习惯了刺眼的灯。克里斯蒂医生说，我现在肯叫自己莫德，并不表示我已经好了，只是我的症状改了一个方向，到时还会变回来，在那之前就别想治好，所以他也停了治疗。但是我听说，真实情况是，他把所有治疗都停了。因为他治好了那个说蛇语的女人，治疗效果太好了，她妈妈把她接回去了；另外，死了几个病人，疯人院亏了些钱。


# 收获 & 感悟

> “那个时代，女人的归宿无非是：高墙深宅、贼窝、收容所、精神病院……”
> 
> 莫德被困在庄园的图书室里，看似高贵实则畸形；苏出身贼窝，看似自由实则同样被命运捆绑。两个女孩都想逃，却殊途同归。沃特斯把女性被迫害、禁锢、控制与自我控制刻画得细致入微。
> 
> 书中有一个细节让我久久难以释怀：莫德在逃跑途中站上大桥，摸着已经断开的鞋底想——“一位女性能否在桥上公开揉搓自己的脚？我不知道。”一个连揉脚的自由都没有的女人，谈何逃出命运的牢笼？
> 
> 这不是一本简单的“百合小说”。沃特斯没有将同性恋情感描绘成猎奇或单纯的反叛行为，而是呈现出一种温柔却坚定的爱。在阴谋诡计之中，两个女孩相互欺骗，却又因为彼此内心的温暖而相互爱恋。
> 
> 正如沃特斯自己所说：“相爱吧，那才是自由！”
> 
> 读完之后心情复杂。如释重负的是两个女孩终于结束了各自的苦难，感到悲哀的是在维多利亚时期女性地位的不公。但最打动我的，是结局——女人无论出身于什么家庭，有怎样的成长经历，都有追求自由的能力：自由地爱，自由地赚钱，自由地书写自己的人生。
> 
> 阴谋浩荡，而希望蠢动；骗局迷离，而爱欲丰盛。这或许就是《指匠》留给读者最好的礼物。

# 书评

> 小说分为三部，第一部以苏的视角展开，第二部以莫德的视角展开，第三部回归苏的视角。第一部分结尾处那个反转，突如其来，让人感觉“上了作者的当”。读到第二部分时，你才发现之前深信不疑的一切都需要重新审视。
> 
> 有读者形容这种阅读体验“就如同身临世间最伟大教堂最浩繁灿烂的穹顶之下”，醉心于那种对称却又在细部处处呈现不同的结构设置。每一处你以为看透的细节，都是作者精心布置的陷阱。`,feishuUrl:"https://my.feishu.cn/docx/NU2gd6iwToNMWlxcbibc7yXqnqg"},{id:"fs-ACtddaHEjoMxmgxGJ7kckSnsnHf",category:"reading",title:"咸的玩笑读书笔记",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"👤 作者：刘震云** 📚 类别：文学** ❤️ 推荐指数：⭐️⭐️⭐️⭐️⭐️** ✅ 阅读时间：五日** 📒 简介：** 这本书主要讲了在延津县城里，一个叫杜太白的文化人，在一次酒宴中，因为醉酒和校长就李商隐《夜雨寄北…",body:`> 👤 
**作者：刘震云**

> 📚 
**类别：文学**

> ❤️ 
**推荐指数：⭐️⭐️⭐️⭐️⭐️**

> ✅ 
**阅读时间：五日**

> 📒 
**简介：**
这本书主要讲了在延津县城里，一个叫杜太白的文化人，在一次酒宴中，因为醉酒和校长就李商隐《夜雨寄北》这首诗写作时，他的妻子是死是活这一学术问题，发生打架斗殴，并被人拍照发到网上，关了几天拘留所被学校辞退。
机缘巧合下他又成为了红白喜事的主持人并且因为他在延津算是很有文化的人，主持时喜欢引用孔子老子以及诗词歌赋，被人称为雅一派很多人花钱去请他。在这期间，他受儿子闪婚闪离的生活态度所影响，他也和他的妻子斩断了26年的吵闹，离了婚。然后她遇到了一个在按摩店工作的蓝颜知己，后来又遇到了，他现在的女朋友，是一个戏子。
就在他和现任女友终于

# 书摘

### 第 1 章

> 🔆 
【精彩片段】
只知道叨眼前的两粒米，是只鸡，不是只鹰。

【精彩片段】
大师总说苦海无边，又说佛法无边，两个无边，到底哪个更无边？
有边更无边，有边就是无边，无边就是有边。

【评论 & 感言】

> 🔆 
【精彩片段】
世上最可相信的是时间，时间相信的是变化。凡是说一个事情永远不变的，要么是无知，要么是骗子。


### 第 2 章

> ✨ 
【精彩片段】
任何事一开始都想凑齐，待凑不齐又自我安慰，万事古难全没有也就算了

【评论 
一时解决不了的矛盾可以等待，可以交给时间，给时间一点时间

> ✨ 
【精彩片段】P26
过去万把块钱都归自己支配，怎么结婚之后，自个儿能支配的钱突然缩水百分之九十，成了一千块钱了，而且这一千块钱还不是杜太白自己留下的，而是先把所有挣的钱交给她，又由她发给自己。没结婚他是自己，结婚之后咋沦为奴隶了，接着又想，将来所受的限制恐怕还不止钱的问题，举一反三，由此及彼，是事物发展的规律，也许奴隶的地位，会由钱，扩展和延伸到方方面面，钱归谁管看似是钱的问题，其实不是钱的问题，而是主权的问题，何况当年杜太白跟前妻在一起有过被奴役的历史，鉴古知今，彰往察来，眼见结婚之路是通往奴役之路，是通往独裁之路，杜太白有些害怕了。过往的历史教训还证明人物关系一旦确立，事后就很难改变了。


### 第 3 章

> 💎 
【精彩片段】

【评论 & 感言】

【评论 & 感言】

> 💎 
【精彩片段】


# 收获 & 感悟

> 记录全书阅读的心得和体会

# 书评

> 从多个维度分析、评价书籍

> 📊 飞书多维表格（请在飞书原文查看）`,feishuUrl:"https://my.feishu.cn/docx/ACtddaHEjoMxmgxGJ7kckSnsnHf"},{id:"fs-TpYmdYZZYolS1dxD03VcHTmknCc",category:"reading",title:"寻欢作乐",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"我发现要是有人打电话来找你，而你恰巧不在，于是他留下口信，请你一回家就打个电话给他，说他有要紧的事，那么这件事多半是对他要紧，而不是对你要紧。 天才来自无穷无尽的刻苦努力。 ——查尔斯·狄更斯 一个人一生中必须应付的一大…",body:`我发现要是有人打电话来找你，而你恰巧不在，于是他留下口信，请你一回家就打个电话给他，说他有要紧的事，那么这件事多半是对他要紧，而不是对你要紧。

天才来自无穷无尽的刻苦努力。

——查尔斯·狄更斯

一个人一生中必须应付的一大难题，就是应该如何对待下面这种人：他曾经一度和他们关系密切，而他对他们的兴趣在一段时间后淡漠了。如果双方在社会上的地位都很平常，这种关系的中断往往很自然，彼此之间也不会出现什么恶感，可是如果其中一方有了名望，局面就变得很难处理。

我们大多数人，在对别人于了什么卑劣的勾当之后，总对那个人心怀怨恨。

虚伪是一个人所能寻求的最困难、最刺激神经的恶习，它需要永不间断的警觉和精神的高度集中。它不像通奸或贪食可以在空闲的时间进行；它是需要付出全部时间从事的工作；它还需要一种玩世不恭的幽默。`,feishuUrl:"https://my.feishu.cn/docx/TpYmdYZZYolS1dxD03VcHTmknCc"},{id:"fs-Uy1YdeMpNo4SxqxW8QMcMb2LnEd",category:"reading",title:"《面纱》",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"👤 作者：毛姆【英】** 📚 类别：小说** ❤️ 推荐指数：⭐️⭐️⭐️⭐️⭐️** ✅ 阅读时间：5小时-7小时** 📒 简介：小说讲述的是19世纪20年代一对年轻的英国夫妇来到中国乡村生活的故事，书中的女主角凯蒂嫁…",body:`> 👤 
**作者：毛姆【英】**

> 📚 
**类别：小说**

> ❤️ 
**推荐指数：⭐️⭐️⭐️⭐️⭐️**

> ✅ 
**阅读时间：5小时-7小时**

> 📒 
**简介：小说讲述的是19世纪20年代一对年轻的英国夫妇来到中国乡村生活的故事，书中的女主角凯蒂嫁给了沉默寡言的医生沃尔特·费恩，却和已婚男子查理·汤森发生婚外情，被沃尔特·费恩发现以后，他展开了报复，带着凯蒂来到霍乱肆虐的偏远城镇，最后却不幸丧命于此，凯蒂则在经历了爱情、背叛和死亡以后，终于慢慢掀开生活的面纱，开始了精神上的成长。**
《面纱》写的是一个女人对爱情的幻灭，真正讲述的则是对人生的终极思考，其所揭示的爱情、婚姻都是虚伪的彩色面纱，把这层面纱解开，你就会感受到世界的辽阔和心灵的平静。

# 书摘

> 🔆 
【精彩片段】
一个人无论是在工作还是娱乐中，无论是在尘世中还是在修道院里，都无法找到安宁，安宁都只存在于人的灵魂中。

【评论 & 感言】
内心的平静源于无欲，可是谁又能真正做到无欲无求呢，但是我们可以通过信仰、身心灵、冥想等来达到片刻的安宁。

> ✨ 
【精彩片段】
我请求主赐予我内心的平静，主似乎给了我这样的回答：当你不再渴望它的时候，它就会来到你面前。

> 🔆 
【精彩片段】
这条河虽然流得很慢，却仍然有一种流动的感觉，它使人产生一种世事无常的悲凉感。它一切都会过去，它们会在世界上留下怎样的痕迹？所有人都像河里的水滴一样，相互之间挨得这么近，却又相隔那么远，汇成了一股无名的水流，奔向大海。既然世间的万物都是转瞬即逝，所有的事情都不重要，而人却重视那些十分琐碎的事情，让自己和他人都如此不快乐，难道不可悲吗？

> ✨ 
【精彩片段】
道，一些人在鸦片中寻找道，一些人通过上帝寻找道，一些人在威士忌中寻找道，一些人在爱情中寻找道。一切的道都是一样的，可它不会通向任何地方。

> 👒 
【精彩片段】
有时候，对他人撒谎是有必要的，可是不能欺骗自己，因为这样做就太可耻了。

> 👒 
【精彩片段】
道就是道路和行路人。这是一条永恒的道路，一切众生都沿着这条道路行走着，但是没有人创造它，因为它本身就是存在。它什么都是，又什么都不是。道生万物，万物都顺从着道，最后万物都回归它。它是一个没有角的正方形，一种耳朵听不到的声音，一个没有形状的图像。他是一张巨大的网，虽然它的网孔像大海一样宽，但是什么都不能从中通过。它是万物寻求庇护的圣所。它不在任何地方，但是你可以‘不往窗外看，就能了解事物发展的规律’。它教导我们，要无欲无求，让一切顺其自然。‘委曲反能求全，弯曲则能伸直’。失败是成功的基础，成功是失败的根源；但谁知道转折点什么时候回到来呢？；养丹田之气，可以让身体变得像婴儿一样柔软‘。战胜自己的人是伟大的。

> 👒 
【精彩片段】
——假如没有永生呢？想一想，如果死亡真的是万物的终结，那意味着什么。她们白白放弃了一切。她们被骗了。
——就算她们追求的只是虚幻，又有什么要紧的。她们的生活本身就是美好的。我有一个想法，使我们能够不厌恶地看待我们生活在这个世界的唯一东西，就是人们不时地从混沌中创造出来的美：人们画的画，谱写的音乐，写的书，过的生活。所有这些每种最极致的就是美好的生活，那是一件完美的艺术品。

> 👒 
【精彩片段】
我想要一个女孩，我想把她养大，不让她犯我犯过的错误。当我回收那个曾经的我，我就恨我自己。但我从来没有机会。我要抚养我的女儿，这样她就自由了，可以自立。我把她带到这个世界上来，爱她，抚养她长大，不是为了让某个男人和她睡觉。

> 👒 
【精彩片段】
我希望她能无所畏惧，坦诚待人。我希望她成为一个独立于他人的人，由自己支配，我希望她能自由地生活，比我活的更好。


# 收获 & 感悟

> 恋爱脑很适合读这本书，她（他）可以从作者笔下感受到人性的多面，爱你的时候，他可以各种甜言蜜语，各种伪装，但是，一旦触犯了他的底线，他会毫不犹豫的拍拍屁股走人。或者被各种拿捏，例如男主。

> 女人不要做任何人的附属品，可以通过工作，或者做自己感兴趣的事情，去旅游，去逛街，去运动。总之让自己的生活充实起来，精神世界富裕，才不会因为一些鸡皮蒜毛的小事影响自己，不会变的斤斤计较，沉溺于情爱之中。去感受一些人世间的大爱，更加爱自己，才会做自己情感的主人。

> 对于刚刚成年，不知情爱滋味的年轻人，请擦亮你的双眼，多去听听别人对那个人的评价，多听听长辈的意见，毕竟他们的阅历以及他们旁观者角度还是有益于我们更好认清。爱别人之前请先学会爱自己。

> 对于要结婚的新人，婚前一定要了解清楚，你是否了解对方，也许婚后可以培养感情，但是三观不合只会让彼此折磨，要么退让，自己受委屈，要么紧逼，彼此怀恨。有些人说结婚就是要头脑一热，趁热打铁领证，不然很可能拖很久就不了了之了，但是千万不要因为一些旁观因素，比如说年龄，比如说和别人赌气，比如说为了父母，就没有认清楚对方人品匆忙决定。学会爱与尊重！

# 书评

毛姆对于人物描写非常的细腻，通过外貌，语言，动作和心理，可以很快的让人物形象立住，并且通过故事推进逐渐丰满。

小说基本可以分为三个阶段，首先是在香港女主凯蒂和她的情人偷情被发现后到她掀开情人的伪君子爱情面纱；她和丈夫前往湄潭，看到了更广阔的天地，见识到修女们无私大爱，她精神上得到了觉醒，找到了自我价值，直到她的丈夫去世后，她感受到了灵魂的自由；最后是她回到香港，并逃离回英国，和自己和父亲的和解阶段。

在书中每一个角色都可以拿出来细品，比如女主的母亲，她渴望权利，却又很吝啬，她希望通过对丈夫的控制来达到自身社会地位的提升，并且将女儿们作为攀附权贵的筹码，来拉拢贵人，发现女儿不中用了，就会各种嘲讽，甚至认为养女儿是在浪费钱，真是难以想象！所以女主在男主求婚时，一想到原生家庭这些就当即答应了。不过我想女主即使按照她和她母亲的想法找到了一个她们觉得很不错的男人，她大概率也不会幸福，毕竟她的母亲可能会因为各种事情来巴结，让她在婆家地位处于低级，而且她可能会像其他贵妇一样只能看到自己的壹方天地，无法蜕变，但谁有知道呢！

而女主的父亲，就是一个很可悲的人物，他被妻子拿捏，被女儿轻视，在家中只是拿来当做赚钱的工具，如果没有赚到很多就会被瞧不起。所以他不爱他的女儿们，同样他的女儿们也不爱他。在第三阶段女主回家时，即时他的妻子已经去世了，这位六十多岁的老人想在自己书房抽根烟都要征询他女儿的意愿。在他想要逃离，享受自由时，女儿一句请求，她也会为了责任而放弃自己。幸亏女主醒悟了和她的父亲和解了，不然我想这个老头到死都是压抑的。

男二在偷情被发现前后通过一些微表情，和语言动作的描写，可以暗示出他渣男、自恋、官僚伪君子的属性，还有很多渣男语录，比如哦亲爱的，男人在热恋时说的话，是不能完全相信的；你现在是让我跟我非常依恋的妻子离婚，再以毁掉我的事业为代价跟你结婚，这是在为难我；

其实女主即使闹翻，跟他在一起了，应该也不会幸福，正如他说的那样，这段感情影响了他的事业，所以他们以后也只会生活在互相埋怨中。

他从恼怒女主遇事总是哭泣，到决定用官威压住男主后沾沾自喜，对女主甜言蜜语；后来在女主面临抉择时，他自以为是的说着两全其美的方案，到明确说不可能和女主结婚。一系列操作简直是渣男的教科书级别操作，毕竟他之前应该也是有过几段的，得心应手了。通过作者细腻的描写，一个自恋自负，圆滑，总是让自己处于很有魅力状态的花蝴蝶形象立住了。

女主在整本书中心理变化非常大，从刚开始惊恐，到怀疑丈夫是不是真的发现，然后到心安理得，自我安慰，认为丈夫总归为了面子为了爱，会原谅她，到后来听说丈夫想和她谈谈时心咯噔一下，到后来去找情人谈判时，从不安慌乱到错愕到她去往湄潭初期非常的悲伤，到摸黑男二的形象，再后来她去修道院看到大爱后，发现了更广阔的天地，心灵和精神的到了蜕变。

她从之前信誓旦旦说情人会离婚和她在一起，到终于认清了情人的真实想法，她经历了爱情的背叛。她无疑是很多婚外情女生的写照，总是对男人的话信以为真，而实际，她是会被随时抛弃的那一个。

后来她通过在湄潭见到了死去的乞丐，为了信仰远离故土在霍乱中奉献自己的修女们，还有一个她精神导师朋友，所以她找到了自己内心的平静，与自己和解了。

而她的丈夫是一个我没有看很透的人物，他应该是很睿智的，虽然他其貌不扬，但可惜他恋爱脑，爱女主爱的很卑微，即使知道女主就是一个肤浅，平庸的女人，但还是在她出轨后不愿意抛弃，在得知妻子怀孕，而孩子不确定是不是他的时候，不愿意原谅自己，自杀（作者写的很隐晦，但是我觉得应该是的）。而他的遗言是"死的是那条狗"，原谅我反复看了很多遍都不理解，虽然译者注释了，但是我还是不理解为什么狗死了，怎么死的🐶

女主的父亲，男主的朋友们对他都评价不错，只有女主看不到他的好，湄潭那一段我一度以为女主和男主会和好，但是没想到，女主只是意识到他是伟大的，但就是不爱，甚至在男主死的时候，很平静，或许爱和不爱就是很明确吧。而男主到死都怀恨，无法原谅他自己，因为他爱她。一个陷入了牛角尖，无法得到自我救赎的可怜人。

而最最最令我想不到的有三处剧情发展和人物

一个修道院院长，法国比较尊贵的家族的独生女，很有教养，有一种淡淡的压迫感。她带领修女们跑到万里外的中国，从零建成她们栖息的修道院，很有能力。我不理解她为了信仰抛弃家人和富贵，也不理解在男主死后，看到女主想继续在修道院帮忙，可是她却拒绝了，这我不是很理解，基督徒不应该很喜欢帮助别人么，为什么不愿意留下她！

第二个是多萝西，男二的妻子，我不知道她是太过蠢笨，没有发现丈夫和女主的关系，还是太过聪慧笃定，知道即使丈夫出轨也离不开她，所以在女主回来后迎接她，并接到了家里

第三是女主，就真的是气，她从湄潭回到香港后，看到了男二后，又又又没把持住。所以她最后应该是逃离回英国。

总之这本书还是很值得细品的，最后用女主的话作为结尾吧，我希望她能无所畏惧，坦诚待人。我希望她成为一个独立于他人的人，由自己支配，我希望她能自由地生活，比我活的更好。`,feishuUrl:"https://my.feishu.cn/docx/Uy1YdeMpNo4SxqxW8QMcMb2LnEd"},{id:"fs-TlaTdq5WSoRQpsxpyxScupVcnlb",category:"reading",title:"读书笔记思维导图",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"🧠 飞书思维导图（请在飞书原文查看）",body:"> 🧠 飞书思维导图（请在飞书原文查看）",feishuUrl:"https://my.feishu.cn/docx/TlaTdq5WSoRQpsxpyxScupVcnlb"},{id:"fs-H4FndVT9PogOq7xEd5zczsYMnRg",category:"reading",title:"《反向学习》原文整理（前言＋导论＋第一章）",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:'来源：微信读书截图（共 42 页），涵盖"前言""导论""第一章 反向学习"。 说明：以下为对截图内容的文字整理，尽量保留原书结构、标题、金句与引文；个别截图中的水印/反光造成的错字已做顺句处理，但不改变原意。 前言 这…',body:`> 来源：微信读书截图（共 42 页），涵盖"前言""导论""第一章 反向学习"。  
> 说明：以下为对截图内容的文字整理，尽量保留原书结构、标题、金句与引文；个别截图中的水印/反光造成的错字已做顺句处理，但不改变原意。


## 前言

这是一本为成人而写的的学习书。这里的成人有双关的意义：一方面指本书的目标读者是"成人"，另一方面指学习的目标是"成人"。

### 成年人与成熟的人

我们通常所说的"成人"，指成年的人，表示在年龄上成人，是生理和法律意义上的"成人"。"成人"还有另一种含义，指成熟的人，表示在思想上成人，是心智意义上的成人，可以跟认知事物的真正区别在一起……那么真正的成熟是在思想上成人，在理想的情况下，这两种含义都应该重合。一个人在年龄上成人，也应该同时在思想上成人。

成年是容易的，成熟是困难的。每个人都会长大，但不是每个人都能成人。怎样才能算在思想上成人呢？我用两个心理学家对成熟的研究。

心理学家霍华德·加德纳总结了人的四个心智发展阶段：二元对立、力求公平、相对主义、个人整合。他也将这四个阶段分别称为五岁儿童、十岁儿童、十五岁青少年、二十五岁左右成人的心智。

> GARDNER H. (2004). Five minds for the future[M]. Boston: Harvard Business School Press, 2011.

这四个阶段的阶段大致如下：

- **二元对立**就是执着于好人与坏人的对立、正确与错误的对立、自我与他人的对立；
- **力求公平**则是认为没有绝对的好与坏与对错，比如说好人也有缺点，坏人也有优点；
- **相对主义**则从更加多元的价值观看待世界；
- **个人整合**能够综合两种明显对立的情感：一方面，明白各种价值观是相对的，另一方面，在一个特定的情形下又需要选择一种更为适合的立场。

加德纳认为，个人整合是最为成熟的心智，但是很少有人能达到。有些成年人一直处于五岁儿童的心智，以自我为中心，还有些人则一直没有超越十五岁儿童的看法。

另一位心理学家（与加德纳同在哈佛大学教育研究生院任教）罗伯特·凯根把人的心智发展分为四个阶段：以我为尊、规范主导、自主导向、内观自变。

这四个阶段大致可以这么区分：

- **以我为尊**就是像加德纳所说的二元对立基本是一回事；
- **规范主导**就是通常所说的社会化阶段，把社会制定的种种规则内化于心，成为自己想要的那个组织或者群体；
- **自主导向**是能够从多个角度看问题，又有自己的观点；
- **内观自变**则是能够利用他人的观点来持续提升自己的思维系统。

在凯根模型中，内观自变是最成熟的心智，是很少有人能达到的境界。实际上，根据凯根及其学生的研究，能够达到自主导向的人不多，连一半都不到。

### 参考答案思维方式

关于成人的心智发展阶段，还有其他一些说法。加德纳模型、凯根模型和其他模型，尽管各有不同，但是仍然有很多共同点。

我们应该看到，成熟的人需要有自己的声音，而不是只会复制、粘贴别人的观点。如果都是这样，那就跟一个人设定好的计算机差不多，又怎么能称为一个成熟的人呢？

这一点，在加德纳模型和凯根模型中都有体现。在加德纳模型中，自己的思考发育在相对主义阶段，而在个人整合阶段；在凯根模型中，自己的思考形成于自主导向阶段，壮大在内观自变阶段。

我也试着思考一下，把成人的心智发展分为三个阶段：

- 第一个阶段是**"标准答案思维方式"**。这时，我们把家庭、学校、社会所教给我们的种种当作标准答案（相当于凯根模型中的规范主导阶段）。
- 第二个阶段是**"参考答案思维方式 1"**。这时，我们把之前（及今后）家庭、学校、社会所教给我们的种种当作参考答案（相当于加德纳模型中的相对主义阶段），并形成自己的答案（相当于凯根模型中的自主导向阶段）。
- 第三个阶段是**"参考答案思维方式 2"**。这时，我们把自己的答案也当作参考答案，随着情境的不同而不断修改（相当于加德纳模型中的个人整合阶段），并尝试着认知和更新（相当于凯根模型中的内观自变阶段）。

参考答案思维方式 1 和 2 的区别在于，前者把自己的答案视为标准答案，而后者把自己的答案视为参考答案。

所以，参考答案思维方式 1 其实也可以称为标准答案思维方式 2。但是，产生自己的答案其实是相当了不起的事情，是意识到自己对自己负责的一个飞跃，所以还是称为参考答案思维方式 1 更好一些。可以理解为，成人有两个阶段，这是成人第一阶段。

我用我的三阶段模型来"兼容"其他一些关于成人的说法。

关于成人还有这样一个三阶段模型：依赖、独立、互相依赖。这可以理解为人际关系的三个阶段，也可以理解为思想成熟的三个阶段。它跟我的三阶段模型可以一一对应：

- "依赖"对应"标准答案思维方式"，这时，我们依赖于家庭、学校、社会提供的标准答案；
- "独立"对应"参考答案思维方式 1"，这时，我们形成了自己的答案，在思想上独立了；
- "互相依赖"对应"参考答案思维方式 2"，这时，我们意识到自己的答案也是一种参考答案，其他人的答案是互相依赖的，可以在它们的启发下更新和改变。

哲学家理查德·罗蒂这样说成人：

> 作为成年人的标志之一就是懂得：没有任何书会向我们揭示宇宙的秘密或者生命的意义，这意味着认识到，所有那些有趣的书籍都只是我们终有一天有能力撰写的梯子上的一些梯级而已。

罗蒂说的当然不是年龄上的成人，而是思想上的成人。罗蒂所说的成人的标志就是参考答案思维方式。这个标志——所有的书都只是在提供参考答案。

语言学家史蒂芬·平克这样说成人：

> 不立刻做出任何反应，是一个人已经到达成年的表示。

为什么"不立刻做出任何反应"是成人的标志呢？我同样可以用我的三阶段模型来理解。

一个人如果对其他人的言论、行为立刻做出反应，往往是依据了某个被认为真的标准答案。这个标准答案可能来自外界（标准答案思维方式），也可能来自自己（参考答案思维方式 1）。你如果把自己的答案当作参考答案（参考答案思维方式 2），就不会立刻做出反应了，即使对方的做法跟你的答案完全相反，你很可能在做出反应之前先问一个问题："你那么做，理由是什么呢？"

所以，平克所说的可以对应我的三阶段模型中的第三个阶段：参考答案思维方式 2。

### 用一生来学习"成人"

你可能听说过"学习型组织"这个概念，这个概念能够在企业界流行起来，要归功于彼得·圣吉，一位具有全球影响力的管理大师。

我跟彼得·圣吉有过一些交往，在一次比较深入的对话中，他这样对我说：

> 人们通常认为人一生下来就成人，但是我认为，在所有的修行传统中，不仅仅是佛家、道家，也包括西方所谓的修行传统中，最基本的思想是，你花费你的一生来成人。你不是生而为人的。

这段话对我影响很大，这个思想其实也暗含在了加德纳模型和凯根模型之中：我们花费一生来学习"成人"。

### 成人首先需要反向学习

成人是目的，学习是道路，本书提出的学习力的五项修炼是具体行动。

这五项修炼是：

1. 反向学习
2. 参考答案思维方式
3. 聚焦
4. 模式化学习
5. 深层迁移

这五项修炼是紧密联系在一起的。如果只选择最重要的一项，在其他场合，我可能会选择深层迁移。但其实选择任何一项，并以它为中心把其他几项联系起来，逻辑上都能自洽。

我在这个前言中主要强调了参考答案思维方式。但是，培养参考答案思维方式，要求我们"成年人首先要进行反向学习"。所以，成年人首先要进行反向学习，再进行其他学习。

我们也可以反向学习这项修炼为中心，把其他几项修炼串联起来。

所谓反向学习的重点，就是做减法学习：不是一味往头脑里添加知识，而是去除那些错误的知识；而在去除错误知识的时候，反而是在补充新的知识。如果只做加法，那么补充的新知识与旧知识混为一体，新旧难辨。

由于幼时学习的最大的坏习惯就是标准答案思维方式，为了替代它，我们要培养参考答案思维方式（第二项修炼）。

幼时学习的另一大坏习惯是发散式学习，即弥散短板、全面发展，它必然导致学习得多而不深。为了替代它，我们要聚焦（第三项修炼）。

幼时学习的又一大坏习惯是碎片化学习，它与发散式学习是"相辅相成"的。大多数人都认为碎片化学习，学到的知识是一片"散沙"，是一堆不相关的知识碎片。为了替代它，我们要进行模式化学习（第四项修炼），要在头脑中建立一棵模式树。

为了替代学而不问、学而不用的坏习惯，我们要进行深层迁移（第五项修炼）。

我们可以把参考答案思维比作指向的手指：月亮只有一个，但是手指却时时不同，所以不能把手指错当成是月亮本身，而是要看到手指所指向的方向。在本书里，我把五种不同的学习的关系，也就是不同指向的手指的关系做了区分。你可以理解，这些是在不同的时刻，指向一个月亮的手指。

最后总结一下，真正的学习者用一生的时间来学习"成人"。具体来说，他们做这五件事情：反向学习、参考答案思维方式、聚焦、模式化学习、深层迁移。


## 导论　学习＝我知道＋我不知道

我主要的工作是，给企业管理者讲课。我喜欢问他们这样一个问题：管理者最重要的是什么？你会怎么回答这个问题？试试看。

### 管理者最重要的能力

对这个问题，我听到过各种各样的回答：有人说是沟通能力，有人说是解决问题的能力，有人说是发现问题的能力，还有人说是协调能力、战略思考能力、用人的能力……

上面这些回答，都有一定的道理，不过还不够好。

如果你能够这么说，说明你对管理工作的本质已经比很多人理解得更清楚了。但是这还不够，你还要具体回答怎么看情况。

如果我来回答这个问题，在具体说"怎么看情况"之前，我会先介绍一个模型——管理者三大能力模型。这是管理学者罗伯特·卡茨在 20 世纪 50 年代提出来的，现在几乎每一本管理学教科书都会写到它。

> KATZ R L. Skills of an effective administrator[J]. Harvard Business Review, 1974, 52(5): 90-102.

卡茨指出，每个管理者都需要具备三方面的能力：

- **技术能力**：与具体工作内容相关的专业能力；
- **人际能力**：与人交往相关的能力；
- **概念能力**：从整体上、本质上思考问题的能力。

这个模型的关键内容是：随着一个人职位的升高，技术能力越来越不重要，概念能力越来越重要，而人际能力一直都比较重要。

我很喜欢这个模型，因为它很大程度上把握住了管理者能力的本质。

这个模型也符合大多数管理者的经验——我在对成千上万的管理者讲过这个模型时，还没有站出来反对这个模型的人，倒是很多人用亲身的经历印证了这个模型。

前面我列举了一些对"管理者最重要的能力是什么"的回答，包括沟通能力、解决问题能力、发现问题的能力、协调能力、战略思考能力、用人的能力。现在看来，管理者三大能力模型是更好的答案，因为在这些答案里，用人的能力包含在人际能力之中，解决问题的能力和发现问题的能力都是技术能力，沟通能力是人际能力的一部分，战略思考能力则是概念能力的一部分。

而且，管理者三大能力模型之所以是更好的答案，还因为它告诉我们"怎么看情况"：

- 如果你是一名**高层管理者**，这个模型告诉你：概念能力最重要，你需要培养大局观和战略思考能力；
- 如果你是**中层管理者**，这个模型告诉你：人际能力最重要，你需要处理好上下左右的关系；
- 如果你是一名**基层管理者**，这个模型告诉你：技术能力最重要，你需要能够解决工作中的日常问题。

### 学习力是元能力

对于管理者最重要的能力是什么这个问题，我还有另外一个答案：学习力。

这个答案也有其他人提供过。比如，管理学家沙因就这样说：（略）

有意思的是，我可以从管理者三大能力模型把这个问题推导出来。

管理者的三大能力从哪里来？显然，尽管有些能力有天生的成分，但是大部分需要通过后天学习得来。比如，技术能力、人际能力和概念能力的掌握方式是不一样的，人在不同的阶段、不同的职能领域，需要用不同的方法去学习不同的能力。显然，这对一个人的学习力提出了很高的要求。

也就是说，如果没有很强的学习力，你很难从一个基层管理者顺利地转化为一个高层管理者。

学习力不仅对管理者很重要，对所有人而言，它都是最重要的能力。

管理者的三大能力，其实也是每个人都应该具备的三大能力。技术能力等同于我们通常所说的情商，概念能力等同于通常所谓的智商。智商、情商和财商是怎么来的？里面有天生的成分，但是大部分都可以通过学习来提升。

学习力其实是一个人的**元能力**。

所谓元能力就是关于能力的能力，学习力是一种特殊的能力，其他能力在很大程度上都依赖于这种能力，所以它是最重要的能力。你能培养其他能力，除了先天和运气的因素，主要靠学习力。没有学习力作为基础，其他能力就是空中楼阁，难以成为现实。

未来学家阿尔文·托夫勒这样说：

> 未来的文盲不是那些不识字的人，而是那些没有学会如何学习的人。

这两位未来学家展望未来，强调学习力的重要性；我这个"现实学家"则盯着现实，发现很多孩子在学校里没有学会如何学习，等到孩子变成大人，绝大多数人并没有具备学习力。

这是我的亲身体会。我是当年四川省的高考状元，在学校里一直都是好学生，但是我到 30 岁之后，才逐渐开始懂得如何学习。

学习力跟你在学校里的成绩关系不大，这既是坏消息，也是好消息。

坏消息是：学校可能没有培养你的学习力，甚至还扼杀了你的学习力。

好消息是：即使你在学校里不是好学生，同样也可能培养出学习力。

### 学习力第一公式

关于学习，如果你只能记住一个道理，你应该记住这一个：你能够学到什么新知识，在很大程度上取决于你已经知道些什么。

教育心理学家戴维·奥苏贝尔在 1968 年就说过：

> 如果一定要把所有的教育心理学总结成一句话的话，那么我会说：影响学习的唯一最重要的因素就是学习者已经知道了什么。

2000 年出版的《人是怎样学习的》被认为是"学习科学这个新兴跨学科领域的一本集大成式的论著"。

从一般的意义上说，现代学习观就是人们用他们已经知道和相信的知识去建构新知识和对新知识的理解。

这两句话都是在讲述同一个大道理，可以说是关于学习最重要的道理。我把这个道理变成了一个公式，称为"学习力第一公式"：

> **学习 ＝ 我知道 ＋ 我不知道**

这个公式中的"我知道"，就是已有知识；"我不知道"就是需要学习的新知识；而公式中的加号，就是建立联系。

尽管我们用了数学中的加号，但这并不是真正的加法，不能应用加法交换律——公式中的"我知道"和"我不知道"这两项不能交换位置，人们在学习的时候，一定是带着已有知识进行的。也就是说，"我知道"一定在先，在加号的前面。

这个公式可以解释很多学习现象。

比如，为什么读同一本书，听同一门课，有的学生收获很大，有的学生什么都没学到？传统的解释可能是他们用功程度不同，而根据学习力第一公式，更好的解释是他们的已有知识不同，以及用已有知识跟新知识建立联系的方式不同。

比如，为什么说因材施教是很重要的教育方法？就是因为每个学生已有的知识不同，想要做到因材施教，必须考虑到这些不同。

学习力第一公式所蕴含的道理，尽管说起来好像是个简单的公理，但在学习科学的历史上，它是佼佼者，所以《人是如何学习的》这本书才会那么强调这一点。所以，传统的灌输、填鸭式的教学方法，是低效的、不科学的，是需要被替换的。

之所以称为"第一公式"，是在第一性原理的意义上强调这个公式的重要性。比如，从这个公式可以推导出我所强调的学习力的五项修炼，也就是本书的主要内容。

### 学习力的五项修炼

学习力的五项修炼是：反向学习、参考答案思维方式、聚焦、模式化学习、深层迁移。

我把它们叫作学习力的五项修炼。当然，也可以把它们叫作五个方法或者五个习惯。我之所以更多地称之为五项修炼，主要是强调"修炼"这个词的两个内涵：

- 它们做起来并不容易，需要付出艰苦的努力；
- 它们需要长期坚持地做，才能成为习惯。

本书的核心内容就是学习力的五项修炼。我先简单介绍一下这五项修炼。

**第一项修炼：反向学习**

我们通常所说的学习（learning）一般指的是增加知识的学，这其实只是学习的一种，可以称为正向学习，或者说是加法式学习。

所谓的反向学习（unlearning），也可以说是减法式学习，就是去除大脑里错误、过时、低效的知识。反向学习就是"有意识地忘记"一些知识。

反向学习的重要性，可以从学习力第一公式推导出来：对"我不知道"的知识的学习，需要建立在"我知道"的知识的基础上。如果你的旧知识是靠不住的，你在此基础上学到的新知识也将是靠不住的。所以，我们需要对靠不住的旧知识进行反向学习。

每个人需要反向学习的知识肯定是不一样的，但是，我还是发现了一些共性。大多数成年人对于"学习"是有误解的。他们需要对"关于学习的知识"进行反向学习。

在成年人的大脑里，有四个关于学习的重大误解，而且这体现在他们的行动上，变成了四个坏的学习习惯，分别是：标准答案思维方式、弥散短板全面发展、碎片化学习、学用脱节。

怎么针对这些坏习惯做减法呢？我们可以用加法来做减法。去除坏习惯的最好方式是养成替代它们的新习惯。学习力的后面四项修炼就是替代这些坏习惯的新习惯。

**第二项修炼：参考答案思维方式**

所谓参考答案思维方式，就是既要学习已有的答案，把它们作为参考，但是又不能把它们作为标准答案，即不能生搬硬套。

毛泽东经常引用孟子的一句话：尽信《书》，则不如无《书》。

这里的《书》本来指的是《尚书》，因为所有的书本知识，包括《书》都只包括了参考答案。毛泽东用这句话来反对把书本当作标准答案。

当然，参考答案思维方式还包括更多的内容。本书介绍参考答案思维方式的六个主要策略：洞见分类、标准答案、互动学习、注重过程而非结果、发现隐含的假设、反过来想。

华为创始人任正非在回答"怎样学习华为的管理哲学"时是这样说的：

> 在这个参考学习中，不应该有标准答案，站在左边、右边的人都是正确的……华为的价值观只能是相对正确，你可以反对华为的价值观，在反对的过程中可以更加深刻地认识它。

任正非的回答既体现了参考答案思维方式，又指出了培养这种思维方式的一种策略，就是前面列举的六种主要策略之一的互动学习。

参考答案思维方式跟学习力第一公式的关系是这样的：如果一个人把"我知道"作为标准答案，就难以学习跟它不一样的"我不知道"；如果一个人把"我不知道"作为标准答案来学习，就难以产生创造性的想法。

**第三项修炼：聚焦**

学习应该学得多，还是应该学得妙？这好像是一个不用回答的问题，因为在大多数人看来，知识就是越多越好。但是在很多擅长学习的人看来，学得多往往意味着学得浅，学得少才能学得深。所以，会学习的人一般主张学得少，也就是聚焦。

著名物理学家、诺贝尔奖获得者理查德·费曼承认自己是"偏科"的。他给一个想问自己孩子的家长回信说：

> 让他去吧，让他去做这种偏执的学习。针对自己感兴趣的东西，全心全意投入，而不管其他科目。当然，我们目前的教育系统和学校的制度，会给他最低的评价，因为这只会得到一个知识点很多、但每件事都只知道一点点的平庸的人。

当年轻的毛泽东汇报他在大学的考试成绩时，老师对他说：

> 一个人的精力是有限的，你不能把精力平均地用在每一门功课上，你应该选一门你最喜欢的，因为这最值得学习，在一门学科上，你要去有所突破，理解得更深一点，洞悉它。

学习力第一公式跟聚焦关系密切。尽管"学习＝我知道＋我不知道"，但这并不意味着"我知道"的部分越多越好。因为，如果你的"我知道"只是多余而浅的知识，你的"我知道"是低质量的，就很难高质量地吸收"我不知道"。你的"我知道"需要是高质量的，如此才能发挥"知识的第一推手"的作用。

聚焦其实就是要学得少。本书介绍聚焦学习的六个策略：聚焦不变、聚焦解决问题、聚焦实用、聚焦擅长、聚焦专题、聚焦作者、聚焦样本。

**第四项修炼：模式化学习**

专家和新手最重要的区别，就是专家掌握模式知识，而新手只掌握碎片知识。专家能够看到事物的共性、整体和本质，而新手只看到事物的个性、部分与表象——这是两种不同的学习方式：模式化学习与碎片化学习。大多数人的学习是碎片化的，而真正有效的学习是模式化的。

模式化的重要性体现在两个方面。

第一是知识静态的整体与部分层面：模式知识是关于事物的共性、整体和本质的知识，而碎片知识是关于事物的个性、部分与表象的知识。这也是更重要的一个方面。

第二是知识动态的结构层面：碎片化知识好像是一堆散沙，而模式化知识好像用一根线（知识线）把它们串了起来，挂在墙上成为一串。

毛泽东曾经做过这样一个比喻：

> 有了学问，好比站在山上，可以看到很远很多的东西。没有学问，如在暗沟里走路，摸索不着，那会苦煞人。

但是，毛泽东这里并没有把话说完整，并不是所有学问都能让你看得"很远很多"。为什么呢？我们在读毛的另外一句话，就可以知道原因了：

> 学习与其思想，不仅是要掌握它别的个别结论，而是要掌握它的立场、观点和方法。

也就是说，你要学模式，而非碎片。并不是所有知识都能让你站得更高一层，模式化学习才能让你站得更高。有些知识比其他知识更重要——模式知识比碎片知识更重要。

管理学者赫伯特·西蒙，也是信息管理领域最重要的学者，他既是芝加哥大学政治学博士，对组织理论做出过重要贡献，同时又是获得诺贝尔经济学奖、图灵奖和美国心理学会终身成就奖的学者。他在学习上最大的特点，就是重视模式化学习。他经常以沙滩上的蚂蚁为例，讲蚂蚁的行动看似很复杂，其实只是遵循少数几个模式。

本书会提出一个模式化学习金字塔模型，并介绍模式化学习的六种策略：书中离群写模式、用模式吸收碎片、用模式分析案例、用模式比较模式、搭建一棵模式树、建立模式的树林。

**第五项修炼：深层迁移**

学习不仅是"学"——掌握知识，而且是"习"——应用知识。对小孩子来说，学习是目的，或者是为了读书而读书。但是成年人学习知识的主要目的是用于自己的工作和生活中。成年人如何将知识转化为工作和生活的能力？这就涉及深层迁移。

学习可以分为两种：一种是相对低效的，就是在一种情境中学到的知识，在同一种情境中加以应用；另一种则是相对高效的，在学习理论中有个专门术语叫作"迁移"，指把在一种情境中学到的知识，应用到另一种情境中。

有人这么评价美国第一位获得诺贝尔经济学奖的学者萨缪尔森：

> 萨缪尔森从生物学、数学、机械工程学借用大量概念与工具，套用于经济分析中。

企业家任正非是真正懂迁移的。他曾经是军队中的工程师，创建华为之后，他把工程和军事中的很多思想，用到了对华为的管理上。

然而，真正懂迁移的只是少数人。学者们研究发现：学习上的有效迁移很难实现。

你也许已经从自己的经验中得出了这个结论。你很可能有过这样的体会：一方面，你从小学到大学，不知道学了多少知识；另一方面，你在现实中遇到了问题，又不知道该怎么解决。还有些时候，你真的进行了迁移，却发现出了问题！

有一个真实的例子：一家连锁餐饮企业的一个店长去海底捞学习，学习回来后，要求自己店里的服务员也像海底捞一样给顾客递眼镜布……这个店长没有意识到，海底捞是火锅店，顾客的眼睛很容易因为火锅的热气而起雾，而他们所在的餐饮企业是快餐店，不存在这个问题。

我们需要区分两种迁移：一种是**表层迁移**，直接把碎片知识应用到另一个情境中；另一种是**深层迁移**，把碎片知识背后的模式提取出来再应用到新的情境中。

表层迁移是"鱼"，深层迁移是"渔"，也即更高效。深层迁移只有两个步骤：把知识背后的模式提取出来，再加以应用。

我为深层迁移专门发明了一个工具——**四问学习法**，四问学习法由四个问题组成：

- 我听到什么？
- 我想到什么？
- 我变成什么？
- 我用到哪里？

### 结语

后文将详细讲解如何用四问学习法进行深层迁移，包括对刚才那个例子的分析。

学习力的五项修炼是一个有机的整体，它们彼此联系、相互支持：深层迁移以模式化学习为基础，模式化学习以聚焦为前提；参考答案思维方式及聚焦、模式化学习和深层迁移四项修炼是互补的关系。

在这五项修炼中，如果要选择最重要的一项，我会选择第五项修炼——深层迁移。一方面，它强调学习"用"的部分，这对成人来说是更为重要的部分；另一方面，它以其他四项修炼为基础，包含了其他四项修炼。

下面，我们就从第一项修炼——反向学习开始，踏上我们成为卓有成效的学习者的漫漫征途。我们做这五件事情：反向学习、参考答案思维方式、聚焦、模式化学习、深层迁移。


## 第一章　反向学习

反向学习指有意遗忘头脑中已有的知识，这个概念很少被拿出来讨论，以至于当著名咨询顾问彼得·圣吉等人谈到反向学习时，中文版将其翻译为"不学习"。这个概念对成年人非常重要，是成年人学习的第一项修炼。

### 反向学习的几个要点

我先讲几个关于反向学习的要点。

**第一，对孩子们来说，正向学习（增加知识的学习）更重要，但是对成年人来说反向学习非常重要。**

小孩子就像一张白纸，已经积累的知识非常少，这时候做加法、增加知识更重要。而成年人的大脑里已经积累了很多错误的、过时的、低效的知识，需要先做减法。

有学者很早就认识到了反向学习的重要性：

> 早在灌输进头脑的虚幻的东西和由此产生的偏见所造成的损害是令人难以置信的。在往后的日子里，世事和人生所给予我们的教训就不得不主要用于清除这些偏见方面。

古希腊哲学家安提西尼被问及需要做的事情是什么时，回答："学会忘记坏的东西。"

古人明白的道理，今人反而忽视了。即便是专门以成年人为目标读者写的讲学习方法的书，对反向学习也不够重视。我认为原因之一是：大多数研究学习的研究者研究的是学校里的学习，而市面上大多数学习书要么由这些学者写成，要么基于这些学者的研究写成；而学校里的学习就是加法式学习，没有减法式学习。

**第二，在现在这个时代，反向学习尤其重要。**

很多人把这个时代称为 VUCA 时代。所谓 VUCA，指的是易变性（volatility）、不确定性（uncertainty）、复杂性（complexity）、模糊性（ambiguity）。

在这个易变、不确定的时代，过去管用的知识现在不一定管用，今天正确的答案明天不一定正确。在这样的时代，反向学习比正向学习更加重要，至少是同样重要。

沃顿商学院教授亚当·格兰特指出：

> 智力一直被视为思考和学习的能力，但是，在一个变化莫测的世界，还有一项更重要的认知工具：重新思考和消除之前所学的能力。

所谓的"重新思考和消除之前所学的能力"，就是反向学习。

**第三，反向学习很难。**

反向学习要求我们"忘却之前所学"，可以将其比喻为用橡皮擦掉原本里的知识，这样的事情很难。也许有些知识像是白纸上的铅笔字，比较容易擦掉，但可以肯定的是，也有些知识像是写在纸上的钢笔字，甚至是刻在木头上的字，是很难擦掉的。

著名经济学家凯恩斯说过这样的话："介绍新观念倒不是很难，难的是清除那些旧观念。"文化研究学者斯图尔特·霍尔也指出："反向学习比正向学习更难。"

**第四，反向学习是有不同层次的，有些反向学习比另一些反向学习更重要。**

反向学习有不同层次，是因为知识是有不同层次的。关于知识的不同层次，有多种区分方法，其中一种就是碎片知识和模式知识之分。

所谓碎片知识，可以说是单点知识，是一个孤立的知识点，或者是"一点"知识；所谓的模式知识，如我们通常所说的规律、原理、规则、理论，是"一套"相互关联的知识体系。

"美国的首都是华盛顿"，这就是一个碎片知识；而我在这里讲的"反向学习"这个词，是一个模式概念，是一个"套"知识或者概念体系，包含多个相互关联的要点（比如前面已经讲了三个）。

如果以前曾认为"美国的首都是纽约"，那么你需要反向学习，把这个错误的碎片知识擦掉。你之前也可能认为"学习就是增加知识"，换句话说，"学习就是正向学习"（这是一个包含多个要点的模式，尽管你不一定明确意识到），那么，现在你要对这个模式进行反向学习。

显然，对模式知识的反向学习更加重要，而且更加困难。

**第五，组织也需要反向学习。**

尽管研究个人学习的学者往往忽视了反向学习，但有一些学者重视反向学习。研究学习有一个分支领域即组织学习，有人总结了这一领域的七大贡献（其实就是七个重要概念），其中之一是"反向学习"。

为什么组织学习领域重视反向学习呢？这跟前面讲到的两个要点有关。首先，那些有一定历史的组织，跟成年人很像，它们从过去的经历中积累了很多知识，其中也会有错误、过时的东西。而且，组织正身处 VUCA 时代——这个术语就是在组织研究的背景下提出来的——需要不断反向学习来适应变化。

管理大师德鲁克只是偶然使用"反向学习"这个词，但他可能是最重视反向学习的管理思想家。他在《知识社会》中强调了"有系统的放弃"，或者"有计划的放弃"，他写道：

> 在整个人类历史中，学习都是组织流中的所为。所以，组织能不能再学习，在战略层面，把"有计划的放弃"作为战略的一部分。

投资家查理·芒格说他能把伯克希尔打造成全球最好的投资公司，可以归功于自己和巴菲特擅长反向学习。他说：

> 如果说成功的企业……主要是因为沃伦和我非常善于破坏我们自己最爱的观念。每年你都没有破坏一个你最爱的观念，那么你这年就白过了。

读到这里，你很可能已经认可了反向学习的重要性，而且产生了这样的疑问：我应该对自己的什么知识反向学习呢？下面，我试着回答这个问题。

### 来自学校的隐性课程

每个成年人都有很多留存的知识，而这些知识中肯定有一部分是靠不住的，需要反向学习。那么哪些知识不值得呢？个人的情况都不一样。

但是，作为一个成人教育工作者，我发现大多数成年人存在一个共性：他们关于学习的模式是来自学校的，而学校在这方面有很强的制约作用。成年人脑子中那些靠不住的知识有许多来源，包括父母、大众媒体、个人经验、他人传播等等，但其中有一些是靠不住的——来自学校教育。

我这里并不是指某个国家的学校教育，全世界的学校教育都存在一些共性的问题。我在这里专指两个问题。

其一，学校的某些知识不全面，甚至是错误的。数学家丹·布莱格曼说："如果你对数学的了解完全来自学校教育，那么你所掌握的数学知识就十分有限，在某些重要方面甚至是错误的。"如果连数学都是这样，那么其他学科的情况会怎样？

其二，学校教给了我们一些错误的学习习惯。学校对于我们的学习是有益的，不过绝大多数学校通过"隐性课程"在无意中教给我们的，这是教育学上的一个专门术语，指的是课程表上根本没有、但是学校悄悄教给我们的东西。

批评家们认为，我们在学校中真正学到的是：应该配合/接受权威，不要批判思考事物，承认社会变革难如（如果不是不可能的话）。由此学校造出了一辈又一辈驯良的学生，使他们成为易于管理的员工。

我想强调隐性课程教给我们的另一类特别的态度——学习习惯。在学校里学的东西，在我们走出校门之后，仍然继续影响着我们的学习。

小说家村上春树说：

> 学校就是这样一种地方：我们在学校里学到的最重要的东西，就是最重要的东西在学校学不到。

实际情况可能更糟糕：不仅重要的东西没学到，而且学到了一些重要的错误的东西。

有些人读到这里可能会纳闷：学校到底教了我什么错误的学习习惯？我怎么没有感觉到？这正是成年人对学习习惯进行反向学习的一个难点：很多错误的学习习惯不是明着教的，而是以润物细无声的方式传播给我们的。

小说家大卫·福斯特·华莱士在某大学的毕业典礼上做过一个演讲，从一个小故事开头：

> 两条小鱼在水里游泳，突然碰到一条从对面游来的老鱼向它们点头问好："早呀，小伙子们，水里怎么样？"两条小鱼继续游了一会儿，其中一条终于忍不住了，向另一条问道："水是个什么东西？"

据说，小说家马克·吐温说过这样一句俏皮话："我从没有让上学干扰我的学习。"我小学到高中一直在学校读书，没有一天缺勤，也曾经是高考状元，是学校教育环境中的"成功者"，但虽然很困难，我在三十岁之后，才对自己身上那些错误的学习习惯有所觉悟，慢慢开始改变。

出于两个原因，我把反向学习的重点设定为一些学习上的坏习惯。

其一就是前面谈到的，它们来自学校的隐性课程，对上过学的成年人都有影响，而且很多人还没有清醒地意识到它们的影响。

其二则基于学习力第一公式：学习＝我知道＋我不知道。我们学习新知识（"我不知道"），总是以已有知识（"我知道"）为基础。比如，如果你已有的物理知识是不准的，你很难有效地学习新的物理知识。不过，如果这种具体知识不具备一般性，充其量只影响你学物理。但是，如果你关于学习的知识是错的，那就不只影响你学物理，而且影响你学习任何知识——尤其是那些根深蒂固的学习习惯如果是错误的，将影响你学习任何知识。

所以，成年人反向学习的重点是一些学习上的坏习惯，本书将聚焦在四个坏习惯，分别是：标准答案思维方式、弥散短板全面发展、碎片化学习、学用脱节。下面我就分别讲一讲。

### 坏习惯一：标准答案思维方式

如果一定要挑出学习上最大的一个坏习惯，那就是标准答案思维方式。

#### 重要问题往往没有标准答案

小儿子上小学的时候，有时候会来找我问辅导作业问题。后来他不找我了，因为他很快发现，很多事情较真的标准答案经常不一样。因为我告诉他，老师给的答案其实并不是标准答案，他大惑不解。后来他上高中了，我才告诉他，世界上有三种问题。

- **第一种问题有正确答案**，比如中国的首都是哪个城市？鲁迅生于哪一年？这些是有唯一正确答案的。
- **第二种问题没有正确答案**，属于个人偏好性问题，比如红烧肉好不好吃？西施和貂蝉哪一个更漂亮？
- **第三种问题也没有正确答案**，但 a、b 两个不同的答案都很好；或者说比较之后，我们发现 a 是更好的答案，但并不能因此就说 b 是错的。第三种问题的例子很多，可以说包括了绝大多数的重要问题。比如，法国大革命的意义是什么？

第一种问题有对错之分；第二种问题的答案没有对错之分，但有个人的偏好；第三种问题有更好的答案，但没有唯一的标准答案。

第一种问题有唯一答案、没有争议，但这类问题意义不大。

寻找标准答案的思维方式之所以很正常，是因为学校主要教第一种问题：学校用标准答案来要求学生，也用标准答案来评价学生，这就造成了标准答案思维方式，大多数人成年后仍然受到它的危害。

#### 又一个坏习惯：被动学习

我之所以说"如果只挑出学习上最大的一个坏习惯，那就是标准答案思维方式"，是因为其他很多坏习惯都跟它有关。

我先问一个问题：学习像什么？你觉得学习可以比喻成什么？

传统的学习观认为人的大脑就像是一个容器，学习就是把知识装进去——就像把水装进瓶子，很快就装满了。这种比喻的假设是：所有人学到的都是一样的，而且是被动的，等着老师放进去就行了；知识是固定的，老师教的是什么，学生学到的就是什么。

但学习真的是这样吗？不是。

借助容器比喻来说，传统学习只在少数时候成立，大多数时候不是。与之相对的是"建房子"的比喻：学习就是建筑，老师给你提供砖、搭梯子用什么等等，但是组装房子是你自己。你自己造的砖、搭的梯子可能都是一样的，但是不同的学生会建起不同的房子。实际上，很多时候，砖、砂石都由你自己去找。

这里对比了两种学习观。容器式学习观认为，老师把标准答案装到学生大脑中，学习者是被动的，这种学习方式被称为课堂教学式（instructionism），著名教育家保罗·弗莱雷称之为"银行储蓄式"学习。与之相对的学习观被称为建构主义（constructivism），也就是建房子式学习：学生积极参与，最后搭建出来的是自己的房子。

学习科学家现在的共识：人们实际学习的过程更像是建房子，他们认为"学习总是建立在原有知识背景之下……"学习者"并不是一个空容器等待被动的传播"。

然而，学校教育长期使用的是容器式学习观，这也是标准答案思维方式带来的——学校的任务就是把标准答案装到学生的脑袋里。

有很多人对学校像工厂一样表达了担忧。伊万·伊里奇指出：

> 学校像一座工厂，将一个中心灵魂这样的原材料打造成一部性能良好的机器。

在 20 世纪 10 年代，"泰勒制"被引入美国的教育——设定教育目标、有限管理学习过程、用测量来评定教育效果。然后，"这种制度转瞬间在全世界推广开来"。

现在你知道了，学校和工厂来自同一个模式。顺着容器装水这个隐喻，可以把学校想象为一个装水大工厂：学生是空瓶子，在流水线上整齐地排成一列；老师是流水线上的机器，把规格统一的知识灌装到瓶子里。学生需要主动做什么吗？不用，等着被"灌水"就可以了。尽管这样说比较夸张，但是许多学生表现出来的，就是这种被动学习的态度。

#### 又一个坏习惯：单人学习

标准答案思维方式和被动学习这两个坏习惯加在一起，引出了又一个坏习惯：单人学习。

美国的学校科学家约翰逊指出：

> 学校文化经常阻碍了知识的分享——限制学生之间进行交谈、合作解决问题或完成任务、分享讨论他们的观点。

提出"翻转课堂"的管理学者萨尔曼·可汗指出：

> 给成人提出一个问题时，很少要求他们不寻求帮助或借助外力解决问题，而是期望他们能够发现并找到解决问题所需的资源。学校里缺失的"作业"的东西，在学校之外的世界里，却是特别受推崇的那种高效使用外部资源的能力。

学校教育不鼓励讨论，根本原因还是标准答案思维方式和容器式学习观。

我举一个我自己的例子。我在北大读完本科和研究生，都是自己一个人学习。后来到哈佛商学院和欧洲工商管理学院，一个班里的同学来自 40 多个国家，我一开始仍习惯一个人学，后来组织学习小组却失败了。我们的学习小组之所以失败，原因很多，其中之一就是学校的考核机制：学校考核个人成绩，并以分数决定奖学金等"报酬"，所以同学之间实际上是竞争关系，很难真正互相帮助。

然而，卓有成效的学习者是重视跟其他人讨论的。

吉姆·柯林斯为彼得·德鲁克的一本书写过序言，其中谈到德鲁克"最有效的学习方式就是跟别人对话"。德鲁克说："我很早就发现，我最有效的学习方式就是跟别人对话，在戏剧、刺激、愉悦的气氛之中，跟睿智之士进行思想碰撞之时，我自己的观点得以形成、更新、打磨。"

爱因斯坦很重视通过讨论来学习，他年轻时就和两个朋友成立了自己的"科学院"。后来，另一位著名物理学家玻尔在谈到爱因斯坦时说：

> 在整个人类思想史上，没有什么时候能比爱因斯坦与阿尔伯特·爱因斯坦在若干年里关于量子含义的对话更伟大。（按原意整理）

芒格和巴菲特搭档有时候有一半时间是在看书，并把剩下一半的时间大部分用来跟一些非同寻常的人进行一对一的交谈，有时候是打电话，有时候是当面聊。

中国古代思想家其实非常提倡与朋友一起互动学习，在他们看来，朋友是用来互相学习的。下面引用几句古汉语：

- 君子以朋友讲习。（《周易·兑卦》）
- 有朋自远方来，不亦乐乎。（《论语·学而》）
- 独学而无友，则孤陋而寡闻。（《礼记·学记》）

遗憾的是，这些美好的遗产都被我们忽视了。我在美国读商学院的时候，经常观察到：学生习惯小组讨论这样的环节，讨论前他们已经提前准备好了，但往往只顾自己说，不听完别人的观点，也不擅长利用这样的学习方式。

成年人可能有老师，但肯定不缺同伴、同事、朋友，都是可以用来学习的。有多少互动学习的机会被我们浪费掉了呢？

#### 又一个坏习惯：害怕出错

害怕出错，畏惧失败，这似乎是"人之常情"。但是，这不是天生的，而是教育的结果。

害怕出错也是标准答案思维方式和被动学习延伸出来的一个坏习惯——既然存在标准答案，既然学习就是让老师把标准答案灌输给自己，那么，出错就是学习的失败。

几位美国心理学家指出：

> 在西方文化中，成绩被视作能力的一种象征，许多学生把错误看作失败，想一切办法避免出错，教育有可能也强化了人们对失败的恐惧感，因为他们认为：要避免失败，唯一的办法就是学习。

德国心理学家吉仁泽提出了同样的观察：

> 不冒险，不犯错，就不会有创新。但是，学校却在培养学生对风险的厌恶情绪，老师不鼓励学生自己去寻找答案的能力，而是避免他们犯错。学校强调的，是老师告诉学生答案是什么，然后测试他们能否记住并学会运用。学校强调的是考试前尽可能少出错，但这并不是培养人才之道。

不鼓励犯错，这是全世界的学校教育共有的问题。学生即使在走出校门之后，仍然畏惧犯错，他们害怕在工作和生活中失败，而且会害怕一切新事物。

许多人提出，对于错误和失败的关系，我们需要改变观念。学习科学家安德烈·焦尔当提醒学习者"可以对错误进行研究"，甚至应该制定一种"错误策略"。心理学家卡罗尔·德韦克认为：从某种意义上讲，犯错不是学习的失败，而是"人们学习或者做出创新反应的唯一机会"。

著名投资家瑞·达利欧提出这样一个公式：痛苦＋反思＝进步。他指出：

> 如果你能养成一种习惯，面对精神痛苦时能够自动地反思痛苦而不是躲避痛苦，你就能快速学习和进化。

下面我用一个简单的模型把它说得更加清楚：舒适区、学习区、恐慌区。如果我们已经掌握了某事物，就不会出错，因为我们在舒适区；学习区提供的挑战超出了我们已有的能力，但又是我们能力所及的，这里才会真正发生学习；一旦超出能力太多，就进入恐慌区。

伯特兰·罗素喜欢这样一句话：

> 任何值得做的事都值得糟糕地去做。

这句话可以这样解读：值得做的事情往往要求你走出舒适区，因此一开始往往做得不那么好，但是，你做下来就能做得更好。失败不是成功的反义词，而是成功的必经之路；糟糕地做一件事，也是成功地做一件事的必经之路。

#### 又一个坏习惯：重视结果而非过程

标准答案思维方式延伸出的又一个坏习惯是：重视结果而非过程。因为人们把标准答案拿出来，要求看重结果，而忽略了能够让结果形成的过程，其实过程才是重要的。

重视结果而非过程的典型表现之一，就是只看学校的成绩。

家长如果问孩子："考了多少分？是班上第几名？"那就更可能培养出只重成绩的孩子；家长如果问孩子："从这门课学到了什么东西？搞清楚了哪些问题？"那就更可能培养出成长型的孩子。

学习科学家约翰·哈蒂在晚餐的时候问孩子们："你们今天的学习得到什么反馈意见了？"反馈在学习上的作用，是哈蒂的一个研究成果，反馈的核心是"下一步该怎么做"，这是让学习更加有效的一个最重要因素。关注反馈，就是关注对学习过程的改进。

还有的家长问："你今天有没有提出一个问题？"首先需要指出，"你今天学到了什么吗"已经是比"你考了多少分"更好的问题了。但是，"你今天学到了什么"这个问题，也可能得到一个只是关注结果的回答——孩子可以简单回答学到了某个知识点，而他可能并不懂这些知识背后的东西，这意味着他是在被动地学习。而"你今天有没有提出一个问题"可以得到更好的反馈，因为它关注到了学习的过程。

接下来，普尔·卡鲁·德韦克对固定心智和成长心智的区分现在已经广为人知。所谓固定心智，就是认为智力是不变的，考得不好就说明自己能力不行，所以很在意成绩；所谓成长心智，就是认为智力是可以变的，如果考得不好，不一定是智力不行，只是说明你目前还没有掌握，而通过努力，可能掌握更多知识，从而学习的潜力是巨大的。

拥有固定心智的孩子，不敢尝试有挑战的任务，害怕失败；而拥有成长心智的孩子，更愿意迎接挑战，把失败当成学习的机会。

我已经讲过了属于标准答案思维方式这个坏习惯的四个坏习惯：被动学习、单人学习、害怕出错、重视结果而非过程。

### 坏习惯二：弥散短板、全面发展

弥散短板、全面发展，这是学校教给我们的又一个坏习惯，这也是标准答案思维方式带来的。

弥散短板、全面发展带来的一个所谓"优势"，就是你知道的东西比一般人多，但是……

#### 被误用的木桶理论

管理上有一个著名的木桶理论：一个木桶能装水的容积取决于最短的那块木板。这个理论有一个错误：一个人也像木桶一样吗？

你很可能觉得弥散短板的主张很有道理，因为学校就是这么教我们的。想象一下，一个高中生，语文考了七十分，数学考了七十分，英语考了七十分，这就是优秀学生。

有这样一个故事：一位家长去参加正在上四年级的外孙女的家长会，老师说她语文差，需要多练笔。这位家长心想，老师为什么不说她作文写得好、故事写得好，应该多花时间在写作上呢？

老师把重点放在学生需要做什么来达到最低要求上，这样符合质量管理理念；但是如果我们关注的是人们去学习，这样做就会起到反作用，因为：

> 我们知道没有任何东西能比成功更加激励人们。任何东西。因此，我们应该把重点放在优势上、放在成功之处。

如果说弥散短板在中小学还有其合理之处的话，那么在大学和工作阶段，就应该基本上是把优势发展起来，而个人成长更需要长远发展长板而非补短板。这里我不展开了。

#### 学习上的二八法则

"二八法则"在这里也适用。这个法则用在投资上，就是少数股票创造了多数股票的价值；用在个人成长上，就是少数优势创造了多数的价值。

学校教给我们的恰好相反：制度以无差别的方式教授——学校里不管什么课都是一样的五十五分钟，每门课的教授方式都是一样的，每门课的分数都同样重要；重要的不是你释放出来的几项科目的成绩如何，而是你有没有偏科。

马尔科姆·格拉德威尔说："你应该将全部注意力放在你擅长的事情上"，即使"全部"两个字说得也太绝对了，我们也至少要将"主要"注意力放在擅长的事情上。我们可以这样说，在学习上应用二八法则：把 80% 的注意力放在我们擅长的 20% 的事情上。

#### 两个附带的学习习惯

弥散短板、全面发展还有一个附带的坏习惯——满分思维。其表现之一就是认为自己在某件事上已经做得很好了、接近满分了，所以提升空间不大，就不会再往上走。

达利欧在高中时成绩不好，平均成绩是 C，所以上了一所不起眼的大学，而且还有试读期。但是，达利欧在大学里成绩变得很好，他说原因是"因为我能学习我想学的东西，而不是被强迫去学那些课程"。

我在哈佛商学院读书时，有一门历史课，选择太多，我根本不知道选哪门。结果我选了一门几乎没有老师指导的课程。正因为在这门课上没有老师、也没有父母老师指导自己的学习，反而促使我学会了"自我调节学习"——自己学习、科学掌握学习。

心理学家齐默尔曼研究"自我调节学习"。学习科学专家把自我调节学习分为三个阶段：自己制定学习计划、自己调节学习过程、自己反思学习效果。

> ZIMMERMAN B J. Self-regulated learning and academic achievement: an overview[J]. Educational Psychologist, 1990, 25(1): 3-17.

梁漱溟说：

> 一切都来自教师教导的人，亦都来自自学不可。……任何一个人的学问成就，都是出于自学。学校教育不管给学生开一个窗，他便要成为自学网已。（按原意整理）

令人遗憾的是，学校教育往往是让学生更难以自学。

### 坏习惯三：碎片化学习

成年人普遍存在一个坏习惯：碎片化学习。这在很大程度上要"归功"于学校教育。

《剑桥学习科学手册》指出，真正有用而且能够促进智力发展的是"深层知识"：当学习科学家深入课堂时，他们发现学校教育并没有教授旨在促进智力发展的深层知识，而是……

表 1-1 对比了"深层学习（认知科学的发现）"与"传统的课堂实践（教授主义）"：

| 深层学习（认知科学的发现） | 传统的课堂实践（教授主义） |
|-|-|
| 要求学习者在新的知识、概念、经验之间建立联系 | 没有在课程材料与原有知识之间建立联系 |
| 要求学习者将知识归纳到相关的概念系统中 | 将课程材料视为不连贯的知识点 |
| 要求学习者寻找模式和基本原理 | 记忆陈述性知识和程序性知识，却不知道为什么这么做、怎么解释 |
| 要求学习者评价新的想法，并将这些想法与结论联系起来 | 提出不同于课本的问题时，遇到了不知道如何解答 |
| 要求学习者批判地检验和论证（对话的过程就是知识产生的过程） | 将陈述性知识和程序性知识视为来自权威或著作 |
| 要求学习者对其理解及学习的过程进行反思 | 仅仅记忆知识，并没有对目的和策略进行反思 |

那么，学校为什么不教学生深层知识呢？原因可能很多，我想强调其中两个。首先，这跟前面提到的考试的关系有关：因为要面向考试，学校的教学很自然也是一种"赶进度"式的方式。其次，学校被建立在这样一个技术基础之上——当正式的内容应用时，这些都是不相容的、应接不暇的，更谈不上在课堂上深入。

有学者指出：

> 地理不应该是这座山的高度、那里河流的流域、这一小镇的砂石量、那一小城镇面积、国家的疆域和国家的资源。地理应该教学生思考这样的问题：为什么有些人会成为商人？什么原因可以解释三条河流的交汇处的大城市的发展？为什么我们在山岳的一侧看到农业的繁荣，而在山脉的另一侧却不是如此？

一个世纪过去了，现在情况好了一些，但是正如《剑桥学习科学手册》所指出的，多数人不再学习，那些还在继续学习的少数人，主要在收集知识。

### 坏习惯四：学用脱节

学用脱节是我们在成年人身上很容易观察到的一个学习上的坏习惯。这个坏习惯有两个方面的体现：一个是学而不用，另一个是学而乱用。

#### 学而不用

我先说说学而不用。前面已经谈到，学校并不期望你在生活中使用它教你的知识。因此，学而不用是一个普遍的问题，这是学校教育的一个"后遗症"。

古人读书，讲究"格物致知、诚意正心、修身齐家治国平天下"，学习"格物致知"的目的，是为了"修齐治平"。《论语》有"学而时习之，不亦说乎"一句，学习之后，要经常应用。

古人强调的"学"与"习"两个字，现在大家通常理解的学习，其实只是"学"，"习"其实更重要——要"习"，即实践、应用。而空谈知识的现象随处可见。

我曾经有个热心读者 H，号称在学习领导力，还影响了一些人读我的书，但他发现，尽管他很用心，可他解释起书里的一些概念来并不到位，因为他根本没有用过这些知识。在 H 的"启发"下，我发明了一个学习上的"证"字诀。我的答复是："如果你觉得这些知识好，应该想'我可以怎么用到自己身上'，而不是去想这种知识可能是教育部部长才要想的事。"

毛泽东说过这样一段话：

> 读书是学习，使用也是学习，而且是更重要的学习。从战争学习战争——这是我们的主要方法。

这就是在说"用以致学"。如果一个人真正掌握了关于战争的某个理论，就必然要掌握这个理论在具体情境下的应用。不去实际应用的话，是难以真正掌握抽象的知识的理论的。

#### 学而乱用

学而乱用，这个现象几乎是随时随地可见。

学而乱用，就是说你在工作中遇到一个问题，看到书里或某个理论觉得很好，马上就用到工作上，结果往往是把问题搞得更糟。

有些人之所以学而不用，是因为没有真正教过他们"从学到用"应该怎样"用"。大多数人学而不用，还有两个原因：一个是碎片化学习，自己学到的东西是碎片化的；另一个是标准答案思维方式，以为自己的知识（其实是碎片知识）就是标准答案，可以放之四海而皆准。

### 反向学习的好消息和坏消息

对于学习上的这四个坏习惯，我们需要反向学习，对此我有三个好消息和一个坏消息。

#### 第一个好消息：对照清单

先说一个好消息：你已经知道了要改变哪些坏习惯。前面讲到的坏习惯，你不一定都有，即使你都有，严重程度应该也不一样。

所以，第一个好消息是：你已经有了一个清单，可以对照来自查，找出自己有哪些坏习惯，然后进行反向学习。我们之所以被坏习惯所困，是因为不知道它们的存在。现在你已知道了，就会在你的大脑中马上开始改变，增加变化的可能。

所以，知道自己有哪些坏习惯，是反向学习的第一步。

#### 一个坏消息：遗忘很难

不过，我要告诉你的坏消息是：这些学习上的坏习惯已经渗透在你大脑里了，要改变它们，不像抹掉板书或者把蜡烛吹灭那么简单。反向学习不是"有意识地忘记"那么容易。

古希腊的西蒙尼德斯（据说他是记忆的发明人）要把记忆艺术传授给一位希腊政治家，却被拒绝了。这位政治家说：

> 不要给我记住的艺术，倒请给我遗忘的艺术，因为如果我记住了很多事，却不能把那些事忘掉，反而会害了我。

认知科学家有这样的观点：大脑不可能真正遗忘掉什么事情。一旦它们进入大脑，就在特定的情形下被重新激活，尤其是当某种情境下，它们全都可能被唤醒。

而且，这些学习的坏习惯不是单个的知识点，而是一个心智模式，是成套的知识体系。它们不仅彼此交织在一起，而且跟大脑里其他一些知识体系也交织在一起，应用时能够取其精华、弃其糟粕，不会那么轻易地被抹掉。

#### 第二个好消息：用加法做减法

现在，我告诉你第二个好消息：我们可以通过培养新习惯来改变旧习惯。坏习惯可能很难被遗忘，但是可以被替代。

反向学习是减法式学习。在数学上，如果要减去一个数，我们可以加上这个数的相反数。与此类似，对于这些学习上的坏习惯，我们可以通过培养与之相反的好的新习惯来替代它们。

比如说，标准答案思维方式是一个坏习惯，要想直接根除它几乎是不可能的，但是，我们可以培养参考答案思维方式这一好习惯来替代它。

同样，我们可以用聚焦来替代弥散短板、全面发展这一坏习惯，用模式化学习来替代碎片化学习，用深层迁移来替代学用脱节。

刚刚提到的，就是本书的后四项修炼——学习力的五项修炼中，后四项修炼就是用来替代四个坏习惯的。这五项修炼不是并列的关系，而是有主次、有递进的关系：第一项修炼是反向学习，其他四项修炼是用来替代四个坏习惯的。后四项修炼与第一项修炼之间既是反与正的关系，又是总与分的关系，而后四项修炼之间则是层层递进的关系。

为什么说反向学习是一项"修炼"？因为旧的坏习惯会纠缠你，替代它们将是一个漫长而艰难的过程。而要成功地进行反向学习，就必须进行其他四项修炼。

#### 第三个好消息：使用口诀

第三个好消息是我为你准备了一句口诀，帮助你进行反向学习这项修炼。

我以前的"主旋律"是 leadership，提出了领导力的十项修炼，我后来又提出了配套的十句口诀，很受欢迎。所以，这次我也为学习力的五项修炼准备了配套的口诀。

学习力的口诀主要以问题的形式出现，因为学习在很大程度上就是思考，而根据杜威的说法，思考就是提问。

### 反向学习的口诀

反向学习这项修炼的口诀是这样一个问题：

> **我要改变什么？**

这个问题的应用范围很广。如果我们只是局限于本章的内容，那个问题的具体展开就是自己：

> 我有哪些（本列举出来的）学习上的坏习惯？它们的具体表现是什么？我应该怎么改变？

这两个问题还可以延伸到更为广泛的反向学习中，主要的应用场景可以概括两种。

一种场景是你经历了大大小小的失败。比如，你错失了一次晋升的机会，或者是恋人刚离你而去，或者是搞砸了一个项目，或者是失去了一个大客户……这时候你可以问自己："我要改变什么？"

你还可以问得更细一些，问自己：这一失败的根源，是不是某个已经在我头脑中根深蒂固的观念？这个观念我一直以为是对的，但它不仅导致了这次的失败，而且还带来了（之前被我忽视的）其他负面影响。这个观念如果我改变，可以给我带来哪些巨大的变化？我想要改变这个观念，会遭遇哪些内心的阻碍？

另一种场景则是作为定期反思。比如，每过三个月，你坐下来问自己：

> 我现在的哪些行动，在以前可能是行之有效的，但是现在需要改变了？这些行动背后的观念是什么？这些观念是否还带来了其他的错误行动？我应该怎么改变这些观念？

虽然，在第一种场景使用这个问题更容易一些，因为在失败之后，我们更容易"幡然醒悟"，正如所谓"吃一堑，长一智"。所以，在第二种场景问"我要改变什么"时，是更加高级的"反向学习"。

使用这个问题有双重效果：一方面，这些口诀可以直接起到思考工具的作用，让你接手改变的方向、去除一面，它们也锚定了方向，使你不会因为能力单一而迷失方向；另一方面，这些口诀即便没有带来立即可见的结果，也起到了路标的作用，为你指明了一个宝贵的方向。比如，当你问"我要改变什么"时，它实际上直接指向结论，让本书重点讨论的四个学习上的坏习惯凸显出来，而你仔细考察这些之后，从中找到了答案。

好，关于学习的"破"就讲到这里。不破不立，要打破旧习惯才能建立新习惯。所以第一项修炼是反向学习。但是反过来也是成立的，不立不破——只有真正建立起新习惯才能完全打败旧习惯。下面，我们就进入建立新习惯的修炼。`,feishuUrl:"https://my.feishu.cn/docx/H4FndVT9PogOq7xEd5zczsYMnRg"},{id:"fs-SR3ndsA4vo2Ns1xjQEnclO4Snlg",category:"reading",title:"《反向学习》知识点笔记",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"来源：《反向学习》前言、导论、第一章（据微信读书截图整理） 用途：核心概念、模型、方法论的结构化提炼，便于快速复习与调用。 一、全书的骨架：学习力的五项修炼 一句话记住全书：**成人是目的，学习是道路，五项修炼是具体行动…",body:`> 来源：《反向学习》前言、导论、第一章（据微信读书截图整理）  
> 用途：核心概念、模型、方法论的结构化提炼，便于快速复习与调用。


## 一、全书的骨架：学习力的五项修炼

一句话记住全书：**成人是目的，学习是道路，五项修炼是具体行动。**

| # | 修炼 | 英文/含义 | 解决什么 | 替代的坏习惯 |
|-|-|-|-|-|
| 1 | 反向学习 | unlearning，减法式学习 | 去除错误、过时、低效的旧知识 | ——（总起，"破"） |
| 2 | 参考答案思维方式 | 不把答案当唯一标准 | 形成并更新自己的答案 | 标准答案思维方式 |
| 3 | 聚焦 | 学得少才能学得深 | 把注意力放到高价值处 | 弥散短板、全面发展 |
| 4 | 模式化学习 | 学模式而非碎片 | 在头脑中建立模式树 | 碎片化学习 |
| 5 | 深层迁移 | 提取模式用到新情境 | 把知识转化为能力 | 学用脱节 |

关键关系：

- 五项修炼是**有机整体**，彼此联系、相互支持。
- 深层迁移以模式化学习为基础，模式化学习以聚焦为前提。
- 第一项（反向学习）是"破"，后四项是"立"；不破不立，不立不破。
- 后四项之间是**层层递进**的关系。
- 若只选最重要的一项：作者选**深层迁移**（强调"用"，且包含其他四项）。


## 二、学习力第一公式

> **学习 ＝ 我知道 ＋ 我不知道**

- "我知道"＝已有知识；"我不知道"＝新知识；"＋"＝建立联系。
- **不能交换律**：一定是带着已有知识去学新知识，"我知道"在前。
- 理论支撑：奥苏贝尔（1968）——"影响学习的唯一最重要的因素就是学习者已经知道了什么"；《人是如何学习的》——"用已知建构新知与对新知的理解"。
- 推论：同一本书、同一门课，收获不同，根源是**已有知识不同 + 建立联系的方式不同**。
- 由此可推导出五项修炼（第一性原理）。


## 三、成人／成熟的三模型对照（前言）

作者用三个模型说明"成人＝思想上成熟"：

| 阶段 | 加德纳（四阶段） | 凯根（四阶段） | 作者（三阶段） | 人际版本 |
|-|-|-|-|-|
| 初级 | 二元对立（五岁） | 以我为尊 | 标准答案思维方式 | 依赖 |
| 中级 | 力求公平（十岁） | 规范主导 | —— | —— |
| 较高级 | 相对主义（十五岁） | 自主导向 | 参考答案思维方式 1 | 独立 |
| 最高级 | 个人整合（二十五岁） | 内观自变 | 参考答案思维方式 2 | 互相依赖 |

- 成年人中，达到"自主导向"的人不到一半；"内观自变／个人整合"极少。
- **核心判据**：成熟的人有自己的声音，不只会复制粘贴别人的观点。
- 成人标志的两句名言：

  - 罗蒂：懂得所有有趣的书都是"终有一天由自己撰写的梯子上的梯级"。
  - 平克：不立刻做出反应，是成年的标志（因为把答案当参考，才会先问"理由是什么"）。
- 彼得·圣吉：人不是生而为人的，**要花一生来学习"成人"**。


## 四、第一章：反向学习

### 4.1 定义

反向学习（unlearning）＝减法式学习＝**有意识地忘记**头脑中错误、过时、低效的知识。是成年人学习的第一项修炼。

### 4.2 五个要点

1. **成年人比孩子更需要**：孩子做加法，成年人要先做减法。古人安提西尼："学会忘记坏的东西。"
2. **VUCA 时代尤其重要**：易变、不确定、复杂、模糊；过去管用的现在不一定管用。格兰特：最重要的认知工具是"重新思考和消除之前所学"。
3. **很难**：铅笔字好擦，钢笔字、刻在木头上的字难擦。凯恩斯："介绍新观念不难，难的是清除旧观念。"霍尔："反向学习比正向学习更难。"
4. **分层次**：碎片知识（单点）vs 模式知识（一套体系）。**对模式知识的反向学习更重要、更困难。**
5. **组织也需要**：德鲁克"有系统的放弃／有计划的放弃"；芒格"每年没有破坏一个你最爱的观念，这年就白过了"。

### 4.3 病根：来自学校的隐性课程

- 隐性课程：课程表上没有、学校却悄悄教的东西。
- 两大问题：① 知识不全面甚至错误；② 教给错误的学习习惯。
- 村上春树："最重要的东西在学校学不到。"
- 华莱士"两条小鱼问水是什么"的寓言：最深的习惯最看不见。
- 为什么反向学习的重点是"学习习惯"：因为关于学习的知识如果是错的，会影响你学**任何**知识（基于第一公式）。

### 4.4 四个坏习惯

**坏习惯一：标准答案思维方式（最大坏习惯）**

- 三种问题：① 有唯一正确答案（意义不大）；② 个人偏好问题；③ 无标准答案但有更优解（绝大多数重要问题）。
- 衍生的四个坏习惯：

  - **被动学习**：容器式（银行储蓄式）vs 建房子式（建构主义）。学校像装水工厂。
  - **单人学习**：学校考核个人、制造竞争，阻碍分享。古人："独学而无友，则孤陋而寡闻。"
  - **害怕出错**：成绩＝能力的错觉。德韦克：把错误当学习机会。达利欧：痛苦＋反思＝进步。舒适区／学习区／恐慌区。罗素："任何值得做的事都值得糟糕地去做。"
  - **重视结果而非过程**：哈蒂——反馈的核心是"下一步怎么做"；问"今天提了什么问题"优于"今天学了什么"；固定心智 vs 成长心智。

**坏习惯二：弥散短板、全面发展**

- 木桶理论被误用：人不是木桶，个人成长应发展长板。
- 学习上的二八法则：把 80% 注意力放在擅长的 20% 事情上。
- 附带坏习惯：满分思维（接近满分＝不再提升）；依赖老师→缺乏**自我调节学习**（齐默尔曼：计划→调节→反思）。

**坏习惯三：碎片化学习**

- 深层学习 vs 教授主义（表 1-1）：前者建立联系、归纳概念系统、找模式原理、批判论证、反思过程；后者视为孤立知识点、死记、依赖权威、不反思。
- 学校不教深层知识的原因：应试赶进度 + 技术基础限制。

**坏习惯四：学用脱节**

- 学而不用：古人"格物致知"为了"修齐治平"；"学而时习之"。作者的"证"字诀——"我可以怎么用到自己身上？"毛泽东："读书是学习，使用也是学习，而且是更重要的学习。"
- 学而乱用：把碎片当标准答案，生搬硬套，反而把问题搞糟（海底捞递眼镜布的故事）。

### 4.5 三个好消息 + 一个坏消息

- 好消息 1 **对照清单**：已知要改什么，这是反向学习第一步。
- 坏消息 **遗忘很难**：大脑不会真正遗忘，习惯是成套的心智模式，彼此交织。（西蒙尼德斯"请给我遗忘的艺术"）
- 好消息 2 **用加法做减法**：培养相反的新习惯来替代旧习惯（数学上减去＝加上相反数）。
- 好消息 3 **使用口诀**：以问题形式呈现（杜威：思考就是提问）。

### 4.6 反向学习的口诀

> **我要改变什么？**

- 具体展开：我有哪些坏习惯？具体表现？怎么改变？
- 场景一：经历失败时——失败的根源是不是某个根深蒂固的观念？改变它能带来什么？有什么阻碍？
- 场景二：定期反思（如每三个月）——哪些曾经有效的做法现在需要改变？背后的观念是什么？（更高级的反向学习）


## 五、配套方法论与工具清单

- **四问学习法**（深层迁移工具）：我听到什么？→ 我想到什么？→ 我变成什么？→ 我用到哪里？
- **参考答案思维方式六策略**：洞见分类、标准答案、互动学习、注重过程而非结果、发现隐含的假设、反过来想。
- **聚焦七策略**：聚焦不变、聚焦解决问题、聚焦实用、聚焦擅长、聚焦专题、聚焦作者、聚焦样本。
- **模式化学习六策略**：书中离群写模式、用模式吸收碎片、用模式分析案例、用模式比较模式、搭建一棵模式树、建立模式的树林。
- **管理者三大能力模型**（卡茨）：技术能力、人际能力、概念能力；职位越高，技术越不重要、概念越重要，人际一直重要。
- **元能力**：学习力是关于能力的能力，其他能力都依赖它。


## 六、可直接引用的金句

- "我们花费一生来学习'成人'。"——彼得·圣吉
- "学习＝我知道＋我不知道。"
- "反向学习比正向学习更难。"——斯图尔特·霍尔
- "介绍新观念倒不是很难，难的是清除那些旧观念。"——凯恩斯
- "每年你都没有破坏一个你最爱的观念，那么你这年就白过了。"——芒格
- "任何值得做的事都值得糟糕地去做。"——罗素
- "痛苦＋反思＝进步。"——达利欧
- "独学而无友，则孤陋而寡闻。"——《礼记·学记》
- "不破不立，不立不破。"
- 反向学习口诀："我要改变什么？"`,feishuUrl:"https://my.feishu.cn/docx/SR3ndsA4vo2Ns1xjQEnclO4Snlg"},{id:"fs-MNP7dDtu5oMJoKx4uMpcu0l3npf",category:"reading",title:"死亡也并非所向披靡｜旅德纪事 I · 孙小平（读书笔记）",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"作者：孙小平｜广西师范大学出版社·新民说，2023 年 2 月｜ISBN 978-7-5598-5633-3 豆瓣评分 9.4｜体裁：历史随笔 / 旅德纪事 说明：本笔记基于网络公开资料（内容简介、完整目录、编辑推荐、书…",body:`> 作者：孙小平｜广西师范大学出版社·新民说，2023 年 2 月｜ISBN 978-7-5598-5633-3  
> 豆瓣评分 9.4｜体裁：历史随笔 / 旅德纪事
> 
> 说明：本笔记基于网络公开资料（内容简介、完整目录、编辑推荐、书评与书摘）整理，非逐页精读全书。标「书中句」的为书评/书摘中确认引自本书的文字，标「书评者」的为他人观点。「我的思考」部分留白，等自己读完后填。

## 一句话说清这本书

旅德四十年的作者，以旅行见闻为楔子，走进德国与东欧的山水城镇，把风景背后被掩埋的二战往事一一打捞出来——写的不是风景，是风景底下的人性与记忆。

## 书名为何叫「死亡也并非所向披靡」

- 书名令人想起**狄兰·托马斯（Dylan Thomas）的同题诗句**——死亡并非全能，有些东西它吞不掉。
- 全书开篇《死亡也并非所向披靡》是**致敬巴拉赫**（Ernst Barlach，德国表现主义雕塑家、剧作家，因艺术理念与纳粹冲突而遭打压）。
- 落点：亲历者会离去，但真实发生过的一切不会消失。**记忆本身有顽强的生命力**；死亡能带走生命，却抹不去过往。苦难、抗争、忏悔这些想被淡化的片段，长久留在「大地的褶皱」里，等人回望、记录、思索。（书评者）

## 作者其人

孙小平，1980 年毕业于上海复旦大学哲学系，后赴德留学，1996 年获德国汉堡大学神学博士学位。曾在复旦哲学系、复旦大学基督教研究中心、汉堡大学神学系、南京金陵协和神学院任教。中欧跨文化作家协会会员，旅居德国四十年，出版有中德文本著作。  
——哲学 + 神学 + 四十年旅居，决定了这本书的底色：既有史料梳理的功夫，也有对罪、良知、救赎的追问。

## 全书骨架（14 篇，按线索分组）

| 线索 | 篇目 | 关键词 |
|-|-|-|
| 山水里的历史 | 众神居所，生死因缘 | 南蒂罗尔多洛米蒂的人质事件 |
|  | 那片天粘地漫的紫色 | 吕讷堡石楠草原的前生今世 |
|  | 阿尔卑斯山逃生记 | 伊特尔堡之役 |
| 至暗中的良知 | 死亡也并非所向披靡 | 致敬巴拉赫 |
|  | 枪口前举起双手的男孩 |  |
|  | 「女武神行动」与所多玛的义人 | 1944·七二〇刺杀希特勒 |
|  | 想要回家的好人 | 德军上校舍命拯救一座城 |
|  | 踽行孤影 |  |
| 反思与忏悔 | Jedem das Seine | 布痕瓦尔德集中营门上标语 |
|  | 我感受着痛苦的馈赠 | 悲情魏玛 |
|  | 被绊倒的是人的心灵 | 「绊脚石行动」侧记 |
|  | 「我与死亡有个约会」 | 华沙的悲怆 |
|  | 我的心牵挂着那垛孤独的城墙 |  |
|  | 你的墙垣常在我的眼前 | 上乌瑟尔纪事 |

开篇另有《序·从那块"石头"说起》。

## 核心主题（重要知识点）

1. **风景从来不只是风景**：行走只是载体，回望历史才是内核。多数人只看见德国明朗整洁的风物，作者却掀开温柔面纱，露出层层隐曲的过往。（书评者）
2. **死亡并非所向披靡 = 记忆抵抗遗忘**：真实发生过的事不会因亲历者离世而烟消云散；它们蛰伏在山川、城镇与建筑之间，等待行路人驻足拾起。（书评者）
3. **至暗年代里良知仍在**：全书贯串一个信念——即使在乾坤颠倒的年代，并非所有人都与「暴虐的利维坦」同流合污，世上依然有熠熠生辉的良知。（编辑推荐 / 书评者）
4. **德国何以浴火重生：直面罪恶、拒绝遗忘**。书评者给出的解答线索：

   - 尼默勒 1945 年起草《斯图加特认罪书》，以个人认罪始、以德国人民认罪终；
   - 尼默勒《起初他们……》名言（波士顿新英格兰犹太人大屠杀纪念碑镌刻）；
   - 检察官鲍尔追问「沉默的一代」的罪责；
   - 青年一代在厨房追问父母：「纳粹犯下滔天罪行时，你们知道吗？你们做了什么？」
   - **「绊脚石行动」：艺术家冈特·德姆尼西发起，在欧洲城市路面嵌铜石块，记录被屠杀者的姓名、出生与被抓时间、死亡地点——已超过 7.5 万块**，其中 3 块为遇害华人铺在汉堡圣乔治区。
5. **个人命运如扬花飞絮**：「在历史长河中，个人的命运亦如扬花飞絮，随波逐流，渺小无助，因果无常。」（书中句）
6. **技术放大了毁灭，也给反思留下课题**：书评者借贾雷德·戴蒙德《第三种黑猩猩》与鲁迅「吃人」论切入——技术释放毁灭冲动，艾希曼可以一边听瓦格纳一边按毒气室开关；集中营入口竟写着「劳动创造自由」。这也是作者警醒世人勿重蹈覆辙的用心。

## 值得记住的句子 / 意象（书中句）

- 「即或有忘记的，我却不忘记你。看哪，我将你铭刻在我掌上，你的墙垣常在我眼前。」（出自《以赛亚书》，书中多处呼应）
- 伊尔莎《我行走过特莱西恩施塔特》：「我多想继续走下去，我多想回家！回家！——你这美妙的词语，你使我的心情沉重如铅挂。我的家已经被他们抢走，从此我不再有家。」
- 汉堡诗人咏石楠草原：岁月交替、往事无痕，「我们所能面对的充其量仅是镜花水月……唯一能够相约相期的也只有一年一度夏秋之交……那一片天粘地漫的紫色了。」

## 相关历史知识点（读懂本书的前置）

- **女武神行动（1944-07-20）**：施陶芬贝格等刺杀希特勒失败，希特勒疯狂报复，处死 1 位元帅、19 位将军、26 位上校等多人，株连上万，近五千人遇难。
- **Jedem das Seine**：德语「各得其所 / 人人得其所应得」，纳粹布痕瓦尔德集中营入口标语，是全书耐人寻味的反讽意象。
- **华沙之跪**：西德总理勃兰特 1970 年在华沙犹太人纪念碑前下跪，象征忏悔与和解；作者跳出教科书叙事，剖析背后暗流。
- **绊脚石（Stolpersteine）**：见上文，遍布欧洲的 memorial 小铜块。
- **特莱西恩施塔特（Theresienstadt）**：纳粹犹太人隔离区/集中营，在捷克，书中诗句的出处地。

## 来源

- 百度百科「死亡也并非所向披靡：旅德纪事 I」
- 得到电子书目录与主编推荐语（豆瓣评分 9.4）
- 中欧跨文化作家协会公众号《孙小平博士的新书出版》（含完整目录、编辑推荐、购书信息）
- 孔夫子旧书网 / 新华文轩图书简介
- 书评《在山水褶皱间，打捞被遮蔽的历史》《所幸死亡也并非所向披靡》（微信公号）

## 我的思考（留白 · 读完后自己填）

- 这本书触动我的一个瞬间：
- 我不同意 / 想追问的一点：
- 它和《反向学习》《人性的枷锁》在读法上有什么相通：
- 如果做成小红书选题，我会从哪个点切入：`,feishuUrl:"https://my.feishu.cn/docx/MNP7dDtu5oMJoKx4uMpcu0l3npf"},{id:"fs-ALIYdxC41ofHM7xzkqScbswlnzc",category:"reading",title:"死亡也并非所向披靡｜地点地图与人物关系网 · demo 说明",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"配套读书笔记：https://my.feishu.cn/docx/MNP7dDtu5oMJoKx4uMpcu0l3npf demo 文件：`demos/死亡也并非所向披靡-地图与人物关系网.html` 网站子应用：`D:…",body:`> 配套读书笔记：https://my.feishu.cn/docx/MNP7dDtu5oMJoKx4uMpcu0l3npf  
> demo 文件：\`demos/死亡也并非所向披靡-地图与人物关系网.html\`  
> 网站子应用：\`D:/5reactProject/wujie-nebula/apps/bookmap/index.html\`（卡片 id \`bookmap-lab\`，appId \`bookmap\`）  
> 建立时间：2026-11-20

## 做了什么

把书里出现的地点钉在地图上，每个地点关联它牵出的人和事；点人物看生平；另有一张人物关系网，把人、地点、事件连成可拖动的网。

三个视图：

1. **地点地图**：腾讯地图标点，点圆点 → 右栏显示该地点的篇目、相关人物与事件。境外底图需自己填腾讯地图 Key。
2. **人物关系网**：力导向图，橙=人、蓝=地点、绿=事件、棕=书名。点节点高亮关联并显示详情，节点可拖动。
3. **清单**：地点、人物平铺列表，方便查。

## 数据一览（13 地点 / 10 人物 / 8 事件）

地点：居斯特罗、多洛米蒂（意）、（男孩篇·待补）、布痕瓦尔德、魏玛、吕讷堡石楠草原、汉堡圣乔治区、伊特尔堡（奥）、特莱西恩施塔特（捷）、柏林、华沙（波）、上乌瑟尔、奥斯维辛（波）。

人物：孙小平（作者）、巴拉赫、勃兰特、尼默勒、鲍尔、德姆尼西、伊尔莎·韦伯、艾希曼、施陶芬贝格、想回家的好上校（待补）。

事件：颓废艺术清算、多洛米蒂人质事件、绊脚石行动、伊特尔堡之役、华沙之跪、斯图加特认罪书、艾希曼审判、大屠杀与最终方案。

## 关键设计（对齐「是我学的不是 AI 学的」）

- 标「待补充」的项（男孩篇地点、好上校身份）是公开资料查不到的，故意留白，等真正读原书后自己填。
- 人物生平基于公开史料，非逐页精读；以原著为准。
- demo 是可交互的工具，不是替你写好的结论——网怎么连、谁连谁，都摆在图上由你判断。

## 地图合规

- 用腾讯地图 GL JS；不在前端预置任何 Key。
- 地点多在境外，按非默认场景处理：由使用者自己在 \`lbs.qq.com\` 申请 Key 后填入页面输入框，脚本动态加载，本地临时使用。
- 未使用 Google/Mapbox/OSM 等境外底图。

## 网站接入记录

- 在 \`assets/index-DSNYg9SZ.js\` 加了展示卡 \`bookmap-lab\` 与子应用注册 \`bookmap → bookmap/index.html\`。
- 改动前已备份 \`assets/index-DSNYg9SZ.js.bak2\`；\`node --check\` 通过。
- 部署方式仍按既定约定：只提交打包产物，不 publish 源码；base 路径由 location.pathname 推导。`,feishuUrl:"https://my.feishu.cn/docx/ALIYdxC41ofHM7xzkqScbswlnzc"},{id:"fs-NdTqdnDshohyZnx1MjDcogwynXf",category:"reading",title:"《AI全球商业版图》· 带着问题阅读清单（按章提问，答案自己填）",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"来源：用户拍摄的实体书目录页（封面标注「AI 全球商业版图」）。这是一本讲 AI 商业化竞逐的书，分「海外篇 / 中国篇 / 未来篇」三部分，共 8 章 + 结语。 用法：读书前先扫一遍本章问题，带着问题读；读完回来用自…",body:`来源：用户拍摄的实体书目录页（封面标注「AI 全球商业版图」）。这是一本讲 AI 商业化竞逐的书，分「海外篇 / 中国篇 / 未来篇」三部分，共 8 章 + 结语。

用法：读书前先扫一遍本章问题，带着问题读；读完回来用自己的话回答（答案写进知识图谱对应节点的「我的答案」里）。下面只提问题、不给答案——答案得是你自己读完书想明白的。


## 海外篇

### 第一章　启蒙时刻：谁开启了 AI 时代（p004）

主线：规模范式、科学原理、工程逻辑三条路，分别走出 OpenAI / DeepMind / Anthropic。

- 规模定律（scaling law）到底是「被发现的规律」还是「被押注的信仰」？ OpenAI 敢 all in 的底气从哪来？
- OpenAI 被称为 AI 时代的「iPhone 时刻」，这个类比成立吗？它打开的是技术拐点还是产品拐点？
- DeepMind 走「智能本质探索」，Anthropic 走「工程可靠性」，和 OpenAI 的路线比，三条路的根本分歧在哪——是目标不同，还是对「什么是智能」的定义不同？
- 如果重来一次，「规模 + 产品」「科学探索」「工程可控」哪条路更容易跑到终点？为什么？
- 这一章讲的是公司史，还是三种「技术世界观」的胜负？作者站哪边，你怎么看？

### 第二章　核心资产：AI 时代的基石（p056）

主线：算力霸权（Azure、Oracle）、开源生态与数据（Meta、Scale AI）——基础设施层的权力博弈。

- 为什么说 AI 时代的「核心资产」不是模型而是算力和数据？这个判断在书中哪些地方被论证？
- 微软靠 Azure 卡位、Oracle 从数据库转向 AI 算力集群——传统巨头凭什么在 AI 时代继续握有权力？
- Meta 坚持开源大模型，是理念、生态卡位，还是防御闭源垄断的策略？开源到底「图什么」？
- Scale AI 从数据标注平台升级为「数据引擎」，说明数据在价值链里的地位发生了什么变化？
- 「权力的再分配」——这一章说谁失去了权力、谁得到了权力？基础设施层和应用层，谁的护城河更深？

### 第三章　生存博弈：人机共生还是机器取代（p098）

主线：自动驾驶（Waymo、特斯拉 FSD）、人形机器人（Figure AI、Optimus）、通用机器人大脑（Physical Intelligence）。

- Waymo 的「耐心布局」和特斯拉 FSD 的「纯视觉豪赌」，两条自动驾驶路线各自赌的是什么？谁更可能先跑通商业化？
- 人形机器人为什么在这个时间点爆发？是技术成熟，还是资本和叙事在推动？
- 特斯拉把 Optimus 称作「硅基劳工」，这个措辞透露了作者怎样的立场——是警惕，还是乐观？
- Physical Intelligence 做「通用机器人大脑」，和「每个机器人各自训练」比，本质区别在哪？这是不是具身智能的「Android 时刻」？
- 读这一章时始终问：这些案例到底指向「人机共生」还是「机器取代」？作者有没有给出明确答案，还是故意留白？

### 第四章　场景革命：AI 赋能垂直行业（p128）

主线：生命医疗（Insilico Medicine、Hippocratic AI）、专业服务（Palantir、Harvey AI）、知识感官（Perplexity、ElevenLabs）。

- AI 制药公司 Insilico 凭什么说自己「重构药物发现」？它重构的是速度、成本，还是成功率？
- Hippocratic AI 解决「医疗人力短缺」，这是替代医生，还是填补医生够不着的地方？边界划在哪？
- Palantir 自称「数据世界的 AI 操作系统」，Harvey 做「法律 AI 工作系统」——垂直 AI 产品的共同打法是什么？
- Perplexity 用「答案引擎」重塑知识获取，ElevenLabs 用拟真语音挑战感官体验——谁更可能成为下一个入口级应用？
- 这一章举了六个行业案例，有没有哪个是「看起来很美、其实难落地」的？你的判断依据是什么？


## 中国篇

### 第五章　中坚力量：谁能超越 OpenAI（p166）

主线：算力重压下的底层突围（DeepSeek、智谱）、超级应用入口与商业生态矩阵。

- DeepSeek 的「成本革命」是怎么做到的？它证明的是「算力不足也能追上」还是「算法效率被低估了」？
- 智谱从「知识工程」走到「认知智能」，这条路和 OpenAI 的路线差异在哪？中国公司的「底层突围」到底突的是什么？
- 「谁能超越 OpenAI」——作者心里的时间表和判断标准是什么？是技术能力、用户规模，还是商业化速度？
- 中国 AI 走的是「超级应用 + 生态矩阵」路线（对比美国的「基础模型 + API」），这两种范式的优劣各是什么？

### 第六章　算力变局：谁走下一个英伟达（p196）

主线：智能算力芯片崛起（寒武纪、摩尔线程）、通用 GPU（壁仞科技），中国算力生态的系统性突围。

- 为什么说「算力自主」是绕不开的一关？卡脖子的到底是芯片设计、制造工艺，还是软件生态（CUDA）？
- 寒武纪「在指令集与工程化的夹缝中重构计算边界」——这个夹缝指什么？它走的路和 GPU 通用路线有何不同？
- 摩尔线程做「全功能 GPU」、壁仞做「GPGPU」，国产芯片为什么要从 GPU 切入而不是别的？
- 章名问「谁走下一个英伟达」——中国的算力公司补齐的是「造芯片」，还是「建生态」？哪个才是真正的门槛？
- 判断一家芯片公司能不能成，你会看哪些指标（流片、良率、客户、软件栈）？

### 第七章　赛道兴替：具身智能的发展（p218）

主线：自动驾驶产业链（小马智行 L4、地平线中国方案）、人形机器人（宇树、智元）、通用具身智能（星海图），从实验室走向产业化。

- 「具身智能」和前面讲的「大模型」是什么关系？是大模型的落地形态，还是另一套技术路线？
- 小马智行押注 L4、地平线做「中国方案」——自动驾驶这条赛道，中国公司的机会在整车、方案商，还是芯片？
- 宇树走「高机动低成本」、智元走「生智能定义劳动力」——人形机器人的几条路线，赌的是同一个未来吗？
- 「赛道兴替」——这一章哪些赛道在起、哪些在落？判断一个赛道该不该进，作者给了什么信号？
- 从实验室到产业化，具身智能最大的坎是技术、成本，还是「找不到真实场景」？


## 未来篇

### 第八章　认知边界：AI 是如何理解世界的（p256）

主线：世界模型、空间智能（World Labs）、从「读万卷书」到「行万里路」、因果与系统 2 思维。

- 「世界模型」和现在的大语言模型，差别到底在哪？为什么说它可能定义 AI 的下一个前沿？
- World Labs 用「空间智能」重新定义前沿——空间智能解决的是什么，语言模型做不到的事？
- 从「读万卷书」到「行万里路」，AI 要真正理解世界，缺的是数据、身体，还是「行动」本身？
- 从「画得像」到「懂因果」——现在的生成式 AI 是「统计拟合」还是「真的理解」？你用什么标准判断？
- 「系统 2 思维 / 慢思考」借的是认知科学的双系统理论——让 AI「慢下来」为什么反而更强？
- 这一章是全书的「未来篇」，读完你自己的判断：AI 能跨过认知边界吗，还是会撞上一堵墙？

### 结语　站在巨人的肩膀上，抓住未来（p269）

- 作者说「站在巨人的肩膀上」，这些「巨人」是谁？你读完后心里的巨人名单变了吗？
- 全书从模型讲到芯片、从海外讲到中国、从当下讲到认知边界——如果只能记住一个判断，会是哪个？
- 「抓住未来」——这本书给你的是信心、焦虑，还是一张具体的行动清单？你打算怎么用它？


## 读完之后（给自己）

- 哪一章让你最意外？哪一章的观点你已经认同？
- 八个章节里，哪三个问题你现在就能回答，哪三个还答不上来？答不上来的就是下一步要补的。
- 把你的答案写进知识图谱对应节点的「我的答案」里，别让它停在「读过」。`,feishuUrl:"https://my.feishu.cn/docx/NdTqdnDshohyZnx1MjDcogwynXf"},{id:"fs-QGP3dFMPZodGm1xEC9JcBYs7n6f",category:"reading",title:"天涯合集整理 · 筛选说明与总览",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"目标：把 `D:\\新建文件夹\\天涯合集` 沉淀到飞书。**不放原文**，先筛有意义的文章，再逐篇提炼归纳。本篇说明筛选口径与结果，附六组分册索引。 一、处理规模 目录共 **147 个文件**，其中 PDF 108 个，…",body:`> 目标：把 \`D:\\新建文件夹\\天涯合集\` 沉淀到飞书。**不放原文**，先筛有意义的文章，再逐篇提炼归纳。本篇说明筛选口径与结果，附六组分册索引。


## 一、处理规模

- 目录共 **147 个文件**，其中 PDF 108 个，其余为 docx / zip / rar / chm / ppt / 图片 / mp3 等。
- 对 108 篇 PDF 逐一做"认知价值"判断，初筛 **入选 57 篇**、**排除 44 篇**（另有 9 篇可选项中 3 篇补入选）。
- 后经用户质疑、逐篇复核被排除内容，又补回 **5 篇**：红楼考证 1 篇（原被标题误伤，实为高密度红学考证）+ 术数文化 4 篇（作为民俗文化样本观察，非当知识/真理）。**最终入选 62 篇**。
- 对入选篇逐个提取正文（文字版用 PyMuPDF，扫描版用 RapidOCR 抽样页），再从全文中抽取开头、关键观点句与抽样段落作为归纳素材，人工提炼成六组分册。**全部为归纳，不搬运原文。**
- **详版重写（本次）**：按用户反馈"太简短、不知道里面写的什么"，六册全部重写为详版——每篇按「这篇讲什么 → 关键论点与论据 → 阅读提醒」展开，讲清具体论点、案例、数据，而非一句点评。
- **股票类暂不做**：按用户要求，9 篇纯股票/期货/证券交易技术类文章（土匪版教你炒股票、缠论108课大纲、群友顶分型操作法、戏说牛市何时崩盘、16年股龄、短线追涨停、市场心理贪嗔痴慢疑、期货实盘《空》、老黄第六季）本次跳过，不计入详版归纳。因此 01 册由 32 篇调整为 **23 篇**非股票类。


## 二、筛选标准

保留（有认知价值）：

- 经济金融与投资：市场认知、宏观大势、房产置业、行业与创业赚钱。
- 历史军事与地缘：战争史、大国博弈、历史人物。
- 社会纪实与人性：江湖骗局、特殊职业见闻、刑侦与记者纪实。
- 思维成长与认知：阶层流动、职业规划、科普认知。

排除（无沉淀价值或风险）：

- 灵异鬼故事、恐怖惊悚（如《青囊尸衣》《每夜一个鬼故事》《宜昌鬼事》）。
- 网络小说 / 玄幻武侠（如《暗海沉沙》《覆帝记》《五大贼王》《烟云》）。
- 风水算命 / 玄学预测——**复核后调整**：其中 4 篇有完整术语/源流体系，改作"民俗文化样本"补入（见 06 册）；其余仍排除。
- 猎奇八卦、情感秘史、未证实猎奇贴（如《女性秘史》《阿娇回复整理》《狐狸精修炼秘笈》）。
- 悬疑/探险小说——复核确认《心理大师》（作者自述是悬疑小说）、《伏羲密码》（读者称"楼主的小说"）、《我当道士那些年》（术士网文）为虚构故事，维持排除。

标准一句话：**留下"读完能形成判断或框架"的，剔除"纯消遣、纯猎奇"的；玄学按文化样本处理、小说维持排除。**


## 三、六组分册索引

| 分册 | 篇数 | 主题 | 版本 |
|-|-|-|-|
| 01-经济金融与投资 | 23 | 投资认知 / 宏观大势 / 房产置业 / 行业创业（股票交易类 9 篇暂不做） | 详版 |
| 02-历史军事与地缘 | 7 | 战争史 / 大国博弈 / 历史人物 | 详版 |
| 03-社会纪实与人性 | 14 | 江湖骗局 / 特殊职业 / 刑侦记者纪实 | 详版 |
| 04-思维成长与认知 | 4 | 阶层流动 / 职业规划 / 科普认知 | 详版 |
| 05-红楼梦考证与传统文化 | 1 | 红学考证（复核补入） | 详版 |
| 06-传统术数文化观察 | 4 | 术数源流 / 相术 / 五术 / 占卦规矩（复核补入） | 详版 |
| **本次整理合计** | **53** | 六册详版（另 9 篇股票类暂不做） |  |
| （历史入选总数 62） |  | 含本次暂不做的股票类 9 篇 |  |


## 四、阅读提醒

- **时效性强**：房产、宏观、行业判断类文章写于不同年份（2005\\~2023），结论须按当下行情重新校验，读的是推理框架不是点位结论。
- **立场鲜明**：论坛帖多为一家之言（如全球经济怪现象、大变局），宜作视角补充，需交叉验证。
- **详版归纳而非原文**：每篇按"这篇讲什么 → 关键论点与论据 → 阅读提醒"展开，讲清具体论点、案例、数据；需要原文细节时再回到本地 PDF。
- **时效与立场**：房产/宏观/行业判断写于 2005\\~2023 不同年份，读推理框架不读点位结论；论坛帖多为一家之言，宜作视角补充、交叉验证。


## 五、飞书分册链接（点击直达）

- [01 经济金融与投资（32篇）](https://my.feishu.cn/docx/Kv1vdtRIFoJPICxceOHcUCJ2nCd)
- [02 历史军事与地缘（7篇）](https://my.feishu.cn/docx/D2epdJuQhouHx8xWbCpcCfp0nIc)
- [03 社会纪实与人性（14篇）](https://my.feishu.cn/docx/YbV3dAveiovdU7x2Dbdc3txmnnf)
- [04 思维成长与认知（4篇）](https://my.feishu.cn/docx/SCM1d05a6oOBZkxZrfDcCbtQnWd)
- [05 红楼梦考证与传统文化（1篇·复核补入）](https://my.feishu.cn/docx/CCxHd3oCWoZ2zkxA58mcMnstnXc)
- [06 传统术数文化观察（4篇·复核补入）](https://my.feishu.cn/docx/STDfdaJTQoFm4Ax2OFqcEAIInCg)


## 六、原文全文保留（2026-11-26）

按用户要求，四类文章的**原文全文从"只放归纳"改为全文保留，并上传飞书云空间；其余两类（社会纪实、思维成长）的原文全文删除。六册详版归纳全部保留，不受影响。**

保留全文共 35 篇、约 485 万字，按四类分文件夹：

- 宏观经济 23 篇
- 历史军事与地缘 7 篇
- 红楼考证 1 篇
- 传统术数 4 篇

> 飞书云空间总入口：https://my.feishu.cn/drive/folder/PAYufmoWTlv9JQdXMY2cy2cMnMN

说明：

- 全文为 txt，已去除 PDF 页标记、合并断行，内容完整未删句；可在飞书在线预览或下载。
- 股票/期货交易技术类未纳入全文保留，延续"股票类先不做"的口径。
- 删除的只是本地提取稿；源 PDF 仍在 \`D:\\新建文件夹\\天涯合集\`，需要时可随时重新提取。`,feishuUrl:"https://my.feishu.cn/docx/QGP3dFMPZodGm1xEC9JcBYs7n6f"},{id:"fs-PL9qd0HkfoTstZxbIJCcQXQYn4f",category:"reading",title:"心理知识库 · 首页",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:"这里有从「心理知识库」完整搬运来的 **942 个节点 / 909 篇正文 / 约 481 万字**，按原四大板块的层级组织，每篇都可点击阅读。 🚀 从这里开始 **精选学习路径** — 5 条路径把核心栏目串起来（情绪…",body:`这里有从「心理知识库」完整搬运来的 **942 个节点 / 909 篇正文 / 约 481 万字**，按原四大板块的层级组织，每篇都可点击阅读。

## 🚀 从这里开始

- [**精选学习路径**](https://my.feishu.cn/docx/PcOydJAlboXFIfx4KW2c5u3KnTf) — 5 条路径把核心栏目串起来（情绪 → 自我 → 关系 → 困扰求助 → 系统打基础），适合"想学 but 不知从哪下手"。
- [**全量知识地图**](https://my.feishu.cn/docx/EqhldvwXVoR57px9OQdcKguNncA) — 942 个节点带链接的完整目录，适合"查某个概念/直接找某篇"。

## 📚 四大板块

1. **认识自己与关系**（84 篇）— 情绪梳理、自我认知、原生家庭、亲密关系、人际关系、职场心理、自我成长等。
2. **系统学习心理学**（734 节点）— 普通/发展/社会/认知/人格/生理/变态/测量/积极 九大分支的系统课程。
3. **心理困扰与求助**（83 篇）— 抑郁、焦虑、强迫、创伤、人格障碍、成瘾、睡眠等障碍的识别与求助。
4. **深度好文专栏**（35 节点）— 认识自己/理解关系/理解大脑/理解世界的精选 PDF 文章。

## ⚠️ 提醒

- 内容搬运自他人团队制作的知识库，**仅供个人学习，注意版权**。
- 心理知识用于理解和自助，**不能替代专业诊断**；持续困扰请找精神科医生或心理咨询师。`,feishuUrl:"https://my.feishu.cn/docx/PL9qd0HkfoTstZxbIJCcQXQYn4f"},{id:"fs-AKjkdZKatoR39axSQvVcELpZnkc",category:"reading",title:"杰克大叔0-10岁熏听年卡书单·归纳清单（823行/700+本）",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:'来源：`【会员专属】杰克大叔0-10岁熏听年卡书单261126.xlsx`（323MB，含 600+ 张封面图） 整理日期：2026-11-27 用途：这是"熏听"（反复听音频磨耳朵）用的英文原版绘本书单，按年龄/难度/…',body:`> 来源：\`【会员专属】杰克大叔0-10岁熏听年卡书单261126.xlsx\`（323MB，含 600+ 张封面图）  
> 整理日期：2026-11-27  
> 用途：这是"熏听"（反复听音频磨耳朵）用的英文原版绘本书单，按年龄/难度/系列分组。清单保留全部书名，方便后续逐本找资源打印、录制音频。

## 一、统计概览

| 子表 | 年龄段 | 非空行 | 说明 |
|-|-|-|-|
| 低幼系列 | 0-4 岁 | 109 | 纸板书、翻翻书、触摸书，单行本+系列 |
| 故事绘本 | 3-8 岁 | 444 | 最大表，按 Easy/Normal/Hard 三档难度 |
| 科普系列 | 3-10 岁 | 75 | 按 Easy/Normal/Hard 分档 |
| 分级故事 | 2-10 岁 | 39 | Easy/Normal，桥梁书起步 |
| 初章书 | 4-10 岁 | 73 | Easy/Normal，章节书过渡 |
| 晚安故事 | 0-99 岁 | 25 | 睡前哄睡熏听 |
| 【原创】Meo 绘本 | — | 33 | 原创绘本 |
| 小猪小象 | — | 2 | 25 册套装 |
| 苍蝇小子 | — | 2 | 20 册套装 |
| 韵律绘本 | — | 21 | 韵文/儿歌类 |
| **合计** | 0-10 岁 | **823 行** | 扣标题/标签行，实际书名约 **700-780 本** |

## 二、书单特点

- **全英文原版**：以英文绘本为主，少量中文注解（如"波西和皮普""Pete the Cat"）。
- **系列化明显**：大量成套系列（Pip and Posy 波西和皮普、Pete the Cat、Bluey、牛津树、RAZ、I Can Read 等），一套常 5-20 册。
- **难度分级**：故事绘本/科普/分级故事/初章书都按 Easy→Normal→Hard 递进。
- **熏听导向**：书单本身只是"听什么"的清单，配套的音频/点读资源才是年卡核心价值（此为会员专属内容）。
- **书名有拼写误差**：原表存在少量拼写错误（litle、dosen's、neigbors、Pinic 等），检索时按正确拼写搜。

## 三、完整书单（按子表分组）

### 1. 低幼系列（0-4 岁）

单行本：Your horse / What's in my truck / Swirls and squiggles / Tractor / Dig dump roll / Group hug / Little bunny / Little chick / We love veggies / We love fruit / Mommy look what I can do / Daddy look what I can do / Again Mommy / Baby where are you / Mommy where are you / Higher Daddy / Little Furry Friends

- Mack 翻翻书：Mommy look what I can do / Daddy look what I can do / Again Mommy / Baby where are you / Mommy where are you / Higher Daddy
- All together now 系列（5）：My emotions / Wild animals / My body / My cars / My house
- Me and my little world Set2（6）：Friends / Sounds / Spring joy / Summer beach day / Fall leaves / Winter snow
- Me and my little world Set1（6）：Eating / Sleeping / Bathing / Clothes / It's my birthday / Playing
- Guido Van Genechten 纸板书：I'll Always Hold Your Hand / Step by Step / Peek-a-Boo / A Kiss for You / How Many / Come Little One
- 五味太郎纸板书：Bus Stops / My Friends / WIGGLE / PEEKABOO / HIDE AND SEEK
- Season Babies（4）：Spring / Summer / Autumn / Winter
- Guess Who 系列（5）：Guess Who's Going to Sleep / Getting Dressed / Playing / Munching / GUESS WHO
- 小毛孩系列：On my potty / No no yes yes / Huggy kissy / Toot / Tickle / Quiet loud / In the bath / Higher higher
- Cars go 系列（6）：Planes go / Trucks go / Diggers go / Trains go / Cars go / Boats go
- 小列车/小司机系列（6）：All aboard the shapes/numbers/words/sounds/colours/opposites train
- Now I see 系列（3）：winter / summer / spring
- 皮特·霍拉塞克的多彩世界（5）：Let's go into space / Honk honk baa baa / Let's go under the sea / Who is sleeping / Who is the biggest
- Ada 系列（4）：look at my teeth / rainy day / go go go / are you ready
- Look at me 系列（4）：I'm a robot / I'm an alien / I'm a clown / I'm a monster
- 生命周期系列（3）：Bee / Whale / Drip

### 2. 故事绘本（3-8 岁）

**Easy 档**：A good place / I am angry / I am happy / Wheels / Roadwork / My baba's garden / Thank you / Red lorry / Tractors on the go / Trains boats and planes / Oh panda / I wish you more / Mucky Truck / I Won / What's next door / WHAT DOES LITTLE CROCODILE SAY AT THE BEACH / AT THE PARK / Five little penguins / Five little ghosts / Go dog go / Minibeasts / Up tall and high

- 加油吧小司机（6）：I'm the bus/train/fire engine/digger/tractor/bin lorry driver
- 波波狗狗（4）：BOBQ PUP-PUP The funny book / We Love Bubbles / Hatch an egg / Let's make cake
- Flubby（7）：Flubby / will Not Go to Sleep / Does Not Like Snow / Does Not Like Valentine's Day / Is Not a Good Pet / will Not Play with That / will Not Take a Bath
- MARY MURPHY（3）：A kiss like this / Say Hello Like This / Good Night Like This
- Jon Klassen（6）：YOUR FOREST / ISLAND / FARM / Triangle / Square / Circle
- 小猫小狗的故事（3）：See the Ghost / See the dog / See the cat
- 小鹅咕茜（10）：Wild goose / Goose's spooky surprise / cake bake / at the beach / goes shopping / Goose / goes to school / on the farm / Happy birthday goose / goes to the zoo
- 波西和皮普 TV 版（10）：the super scooter / snowy day / scary monster / little puddle / friendly snail / christmas tree / birthday party / big balloon / bedtime frog / new friend

**Normal 档**：The first journey / There's a mouse in my house / There's a bear on my chair / Mabel and the mountain / Lily the pond mermaid / Now we're together / The squish / Little green donkey / That fruit is mine / Big bear is coming / Room for one more / Never tickle a tiger / Daddy doesn't believe in dragons / The dragon who didn't like fire / How to apologize / Open very carefully / Ella's night lights / A thing called snow / Hogbert / Oak the littlest leaf girl / Matisse's magical trail / It's me the bee / All the beating hearts / My tiny life / My awesome summer / Wherever you'll be / Many the diversity of life on earth / Illusions in art food / Santa post / Super frozen magic forest / Would you dare / Big thoughts / Dragons love tacos 2 / Dragons love tacos / All aboard the sounds train / Dragon Post / Super happy magic forest / slug of doom / All sorts / Tropical Terry / The ABCs of what I can be / Sheepish / Mrs mole I'm home / I am the shark / How to draw a happy cat / Follow Me Flo / Do you remember / Blob Fish / Beast feast / Alan's big scary teeth / Chicken vs egg / Bunnies in a rocket / Screen time / Rafi and Rita / The greedy goat / Green hippo / Finding mister tibbles / The dictionary story / Move mountain / Your truck / Snug as a bug / I really love you so / I really really need a wee / Hank meets frank / Things that are most in the world / Grey / Buffalo fluffalo / Find your happy / RUNAWAY SIGNS / THE HIKE / Grandmas bird / The way back home / Where to Hide a Star / Tooth fairy in training / Eating Playing Sleeping in the Forest / under the Sun / What's Today For / No Ghost Under My Bed / HOPE IN A JAR / Maud the Koala（Much Too Much Birthday / Fish Are Not Afraid of Doctors）/ LITTLE BUNNY Spring Is Here / Fall Is Here / Molly Olive&Dexter（You Can't Catch Me / who's afraid of the dark）/ ALPHONSE THERE'S MUD ON THE CEILING / I DO NOT LIKE BOOKS ANYMORE / DON'T BLINK / STUCK / HOW DOES SANTA GO DOWN THE CHIMNEY / CLIVE PENGUIN / What is black and white / Our Favorite Day / THE RABBIT LISTENED / THE LITTLE SNOWPLOW WISHES FOR SNOW / HANK GOES HONK / Night Walk / MOM SCHOOL / BEFORE NOW / Bad Cat / Wonder Walkers / Bunny should be sleeping / Help / Mr bunny's chocolate factory / chocolate town / Henry / Who's in the loo / Frank is a butterfly / Everything's wrong / I really really need a poo / I really really love my noisy bum / Island storm / Bugs galore / The mushroom of doom / Ant party / Imistaco / Super duper penguin slide / Mr fox's game of no / Footprints in the snow / Ready steady sloth / The pencil / Oh are you awake / The three little mittens / The wild beastie / The building boy / Bear and bird the cloud / The really beautiful thing

- 帽子系列（4）：We found a hat / This is not my hat / Sam & Dave dig a hole / I want my hat back
- Georgie Birkett（3）：SNACK PLEASE / Carry Me / Bedtime is Boring
- Pete the Cat 合集（7）：Pete's Big Lunch / Construction destruction / at the beach / Cavecat Pete / Play Ball / Robo-Pete / Too Cool for School
- Pete the Cat 单本（7）：Rocking in My School Shoes / His Magic Sunglasses / Saves Christmas / I Love My White Shoes / His Four Groovy Buttons / the new Guy
- Don't Ever 系列（5）：mess with a monkey / smile at a shark / take a t-rex out for tea / laugh at a ladybird / conga with a cow
- 熊猫先生礼仪课堂（7）：We love you Mr panda / Goodnight / Wash your hands / Thank you / This zoo is not for you / Please / I'll wait
- FLAVIA Z.DRAGPO（3）：Leila The Perfect Witch / Gustavo The Shy Ghost / Vlad The Fabulous Vampire
- The Pigeon（7）：HAS to Go to School / Wants a Puppy / Needs a Bath / Finds a Hot Dog / The Duckling Gets a Cookie / Don't Let the Pigeon Stay Up Late / Don't Let the Pigeon Drive the Bus
- The Things I Love（8）：Grandparents / Pets / Friends / School / Me / Play time / Family / Birthdays
- The Storm Whale（3）：The Storm Whale / The Great Storm Whale / On Sudden Hill
- Tony Neal 系列（5）：DIG MONKEY DIG / SQUEEZE IN SQUIRREL / TAKE A LEAP SHEEP / FROG CAN FLOAT / GET OFF BEAR
- Claire Alexander 系列（3）：A little bit of COURAGE / RESPECT / DIFFERENT
- nosy crow（3）：Frank and Bert（THE ONE WHERE BERT PLAYS FOOTBALL / WITH THE MISSING BISCUITS / WHERE BERT LEARNS TO RIDE A BIKE）/ The Suitcase
- teeny tiny science：I see a star / Copy Cat
- Clare Helen Welsh（3）：How MESSY / How RUDE / How SELFISH
- STORYTIME Board Book Collection（5）：A BIT LOST / Oh No GEORGE / Shh WE HAVE A PLAN / DON'T WORRY LITTLE CRAB / GOODNIGHT EVERYONE
- Viviane Schwarz 系列（3）：There are no cats in this book / There are cats in this book / Is there a dog in this book
- 迷你兔系列（3）：Mini Rabbit Come Home / must help / not lost
- 数字朋友系列（3）：Number Jumble / Double the Fun / The Perfect Number
- When I'm feeling 系列（10）：scared / happy / kind / love / sad / jealous / lonely / angry / disappointed / nervous
- 大熊和鸭子系列（4）：All right already / Come home already / Goodnight already / I love you already
- 巴士上的小兔子系列（4）：Bunnies on the bus / in a boat / in a sleigh / in a rocket
- 土豆超人系列（9）：Supertato（veggies assemble / eviltato vs superpea / run veggies run / evil pea rules / veggies in the valley of doom / bubbly troubly / carnival catastro-pea）
- Emma Dodd 系列（4）：I believe in me / Dream big / Follow your heart / Just the way you are
- 智慧小孩系列（4）：Up and down / The way back home / Lost and Found / How to catch a star
- 青蛙弗洛格系列（4）：There's nothing to do / I don't want to go to sleep / be big / be a frog
- I Can read 小世界历险记（3）：Tiny tales firefly night / shell quest / a feast for friends
- 爱打岔的小鸡系列（3）：Interrupting Chicken Cookies for breakfast / and the Elephant of Surprise / Interrupting chicken
- 臭虫侦探兵系列（10）：Bug scouts out in the wild 1-5 / camp out 1-5
- Chick and brain（4）：Smell my foot
- 熊和老鼠系列（4）：A library book for bear / A bedtime for bear / A visitor for bear / The sniffles for bear

**Hard 档**：Doctor fairytale / The mermaid moon / Seven skies all at once / Be more Bernard / I'll Always Be There for You / You're My Biggest Little Friend / Dragons don't eat vegetables / Ella the Swinging Duck / Gilbert the Ghost / Warm-hearted neighbors / Monty's Special Day / LET'S GO OUT Quest in the Tower House / Izzy Gizmo（and the Invention Convention）/ SUNDAE with EVERYTHING ON it / PIZZA with EVERYTHING ON it / WATERCRESS / Grandpa's Top Threes / The Unfortunate Life of Worms / The lost gemstone / Margaret's unicorn / Tiny Jenny

**系列补充区**：Ruth Wielockx（PILOT PETE / DAREDEVIL DAVE / POLICE OFFICER PETE）/ Pip and Posy（Summer Games / The Magic Pinic / The Bug Hotel / The Christmas Snowman / Snow Coaches / Puddle Twins / The Duckling Picture / Join the Club / Lots of Noise / Goodnight Pip）/ BLUEY（MAGIC XYLOPHONE / BINGO / BUTTERFLIES / SHADOWLANDS / MY MUM IS THE BEST / MY DAD IS AWESOME / CAMPING / BABY RACE / SWIM SCHOOL / TYPEWRITER）/ Hairy Maclary（caterwaul caper / SIT / Bone / from Donaldson's Dairy / Shoo / Pumpus at the Vet / Scattercat / and Zachary Quack）

### 3. 科普系列（3-10 岁）

- **Easy**：BUILDERS & BREAKERS
- **Normal**：Bears are best / Twelve daring grays / When cloud became a cloud / My happy year / A Bird is A Bird / Bird builds a nest / Animal Tools / Ha-ha Who Am I / Fox Explores the Night / If I had a polar bear / If I had a crocodile / What Do You See When You Look at a Tree / Numbers EVERYWHERE / Poo-Dunit A FOREST FLOOR MYSTERY / DAWN / Isabel and the invisible world / laura vaccaro seeger（green / blue / red）/ Britta Teckentrup 纸板（BUGS / SEA / TREE / MOON / BEE / HOME）/ Helen Frost 系列（Wake up / Among Thousand Fireflies / Hello I'm here / Step Gently Out / Wait and See / Sweep Up the Sun）/ Little life cycles（Bug / Pip / Frog）/ Protecting the planet / Ice journey of the polar bear / The secret world of seahorses / Emperor of the ice
- **Hard**：The season of giraffes / Green the story of plant life / The very last drop / Be a tree / A Mammal is an Animal / Clouds in Space / A Bear's Guide to Beekeeping / WHEN MOON BECOME THE MOON / AMY GETS EATEN / SiMON GETS SNEEZED / OCTOPUSES HAVE ZERO BONES / The Octopus Escapes / I'm a NEUTRINO / Animal Camouflage / 尼古拉·戴维斯 科普（Tiny microbes / Penny and the little lost puppy / Grow secret of our dna / Where do creatures sleep / at night / ocean creatures / big creatures）/ The Search for（Carmella / Giant Arctic Jellyfish / our Cosmic Neighbours）/ DAVID A. ADLER（The Ups and Downs of Gravity）

### 4. 分级故事（2-10 岁）

- **Easy**：Br Wine & Pearl（Grab a Bite / Step Gut / Get Dolled Up / See the Sights / Hit the Hay）
- **Normal**：Danny and the Dinosaur（Danny and the Dinosaur / The big sneeze / Happy Birthday / Go to Camp）/ CHi-CHi AND PEY-PEY（CUPCAKE CATASTROPHE / SCHOOL DAY DRAMA）/ Interrupting COW（and the Wolf in Sheep's Clothing / and the Chicken Crossing the Road / and the Horse of a Different Color / Meets the Wise Quacker）/ THE DOG and PONY SHOW（We Are Up a Tree / Dog Gets a Pet / Dance Pants）/ Figgy Boone（The BIG Cheese / Best Brother EVER）/ READY TO READ pre-L1（DINER DOGS / SEA SHEEP / KNIGHT OWLS / PARTY PIGS / SPACE COWS / ROLLER BEARS）/ Natural Disasters（Earthquake / Volcano / Flood）

### 5. 初章书（4-10 岁）

- **Easy**：A frog and dog / Frog meets dog / Goat in a boat / BOBQ and PUP-PUP（LET'S MAKE CAKE / HATCH AN EGG / THE FUNNY BOOK）
- **Normal**：Egg or Eyeball（chapter 1-4）/ Bear and Bird（the secret 1-4 / 4 the stars / 3 the rock / 2 the cake / 1 the spoon / The adventure / The PICNIC / The STICK）/ SIR LADYBUG（and the BOOKWORMS / and the QUEEN BEE）/ ARCHiE & REDDiE（LOOK WHAT WE CAN DO A COMPETITION）/ Noodleheads（fortress of doom / do the impossible / nightmares / see the future / find something fishy / lucky day）/ Vicky and June（1-5）/ Fax tails（The great bunk bed battle / The giant ice cream mess / The biggest roller coaster）/ Bumble and Bee（Don't worry Bee happy）/ The dumb bunnies（Make way / go to the zoo）/ Hello Hedgehog（Let's have a sleepover / go swimming / Who needs a checkup）/ 胖龙蓝蓝（Dragon's fat cat / Merry Christmas）/ A Crabby（Let's play crabby）/ Pizza and taco（Who's the best）/ 小不点与大块头（I Am Not Scared / We Are Not Friends / You are not small）/ 忍者莫比与托比（Ready set go / Surf's up）

### 6. 晚安故事（0-99 岁）

每晚睡前熏听哄睡：Goodnight goodnight construction site / Goodnight i love you / The brightest star / BENJI & THE GIANT KITE / BENJI & THE 24 POUND BANANA SQUASH / I Love You the Way You Are / A Warm Friendship / Caroline Jayne Church / With All My Heart I Love You / I Love You Through and Through / How Do I Love You / I Will Love You Forever / Ten Tiny Toes / Good Night I Love You

- 来自其他栏目但适合睡前：The Things I Love About Bed time / Wake up / Among Thousand Fireflies / Hello I'm here / Step Gently Out / Wait and See / Sweep Up the Sun / Spring Is Here

### 7. 【原创】Meo 绘本（33 本）

FRUIT PARK / FRUIT TREE / CUTE COLORS / ICE-CREAM TIME / FUNNY ANIMALS / PLAY TIME / CRAZY ANIMALS / FUNNY DRAWINGS / MEO'S BALLOON / THE BIG HOUSE / MAKING A STORY / LET'S GO / PLEASE BE QUIET / THE ANTS / THE LONG STRING / MANY MANY TOYS / FUNNY RACE / FISHING WITH MEO / PIZZA PIZZA / THE DRINK STORE / THE LETTER / CATCH A STAR / MEO GOES SHOPPING / SHOPPING WITH A FRIEND / BIRTHDAY PARTY / SOUP FOR MEO / THE TREE HOUSE / BIG WHITE CLOUDS / MEO'S BROTHER AND SISTER / MEO GOES TO SCHOOL / MEO'S BIG DAY / THE CAMPFIRE STORY

### 8. 套装

- 小猪小象：25 册
- 苍蝇小子：20 册

### 9. 韵律绘本（21 本）

If I built a car / Bugs galore / Bugs / Home / Sea / Moon / Bee / If I had a dinosaur / If I had a polar bear / If I had a crocodile / Izzy gizmo invention convention / Izzy gizmo / Where do creatures sleep at night / If I built a house / Numbers everywhere / The cat and the rat / Oi dog / Oi duck billed Platypus / Oi frog / Oi cat

## 四、下一步（资源获取）

见同目录笔记《绘本资源-全网整理-2026-11-27.md》。资源获取的现实约束和可行方案我在那里单独说明。`,feishuUrl:"https://my.feishu.cn/docx/AKjkdZKatoR39axSQvVcELpZnkc"},{id:"fs-AJ2BdoNAmoQ0Kfx3g2UcTCQynuf",category:"reading",title:"熏听书单资源获取·现实约束与方案",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:'针对《杰克大叔 0-10 岁熏听年卡书单》里 700+ 本英文原版绘本，评估"找到对应资源下载、方便打印和录制音频"的可行性与做法。 评估日期：2026-11-27 一、先说结论（重要） 这份书单是**商业出版的英文原版…',body:`> 针对《杰克大叔 0-10 岁熏听年卡书单》里 700+ 本英文原版绘本，评估"找到对应资源下载、方便打印和录制音频"的可行性与做法。  
> 评估日期：2026-11-27

## 一、先说结论（重要）

这份书单是**商业出版的英文原版绘本 + 会员专属熏听年卡内容**。实际情况是：

1. **多数书找不到合法免费的 PDF/音频下载**。实测在 Free Kids Books 搜《Go, Dog, Go!》，返回的是"Goat, Dog, and Cow"等其他书，没有目标原书。像波西和皮普（Pip and Posy）、Pete the Cat、Bluey、牛津树、RAZ、I Can Read、苍蝇小子这些，都是版权在售的商业书，正规免费渠道拿不到。
2. **书单本身只是"听什么"的目录**，真正的核心价值是"年卡配套的音频/点读资源"——这部分属于会员付费内容，网上没有公开合法下载。
3. **逐本找几百本原版 PDF+音频，工作量极大且多数无合法来源**。我不能批量去盗版站抓取（版权风险 + 资源质量无保证 + 链接易失效）。

所以"全部下载下来"这个目标，在合法合规前提下**做不到**。但下面这些是能落地的。

## 二、能做什么（按可行性排序）

### 方案 A：用现成的正版平台替代"下载"（最推荐）

不需要下载，直接在平台里在线读+听，很多支持下载打印：

- **奇小多绘本**\`https://www.qbpd.cn/\` — 实测覆盖度最高：18727 本，含 RAZ（29 专辑）、牛津树、海尼曼、大猫、红火箭、I Can Read、Little Fox Readers（48 专辑）、牛津树、神奇树屋、Pete the Cat、小猪佩奇、布鲁伊 Bluey 等，**正好命中你书单里大部分系列**。支持在线有声伴读 + 下载 PDF 打印。有会员机制，但免费部分已很大。
- **Oxford Owl**\`https://www.oxfordowl.co.uk/\` — 牛津树正版免费（需注册），每本书配有音频，正好覆盖书单里"牛津树/I Can Read"类。
- **Storyline Online / Storynory / Unite for Literacy** — 免费英文有声书，部分书单里的经典（如 Goodnight 系列）可能命中，适合直接"听"。

### 方案 B：只下载"公版/开放版权"能合法获取的部分

少数书是 Creative Commons 或公版，可合法下载 PDF：

- **Free Kids Books**\`https://freekidsbooks.org/\` — 按书名搜，能下 PDF
- **StoryWeaver / BookDash** — 开放版权，可下载打印
- 但你书单里这类书占比很小，多数是商业书。

### 方案 C：录制音频的替代做法（不依赖下载原版音频）

你的目的是"录制音频"给孩子熏听，可以：

- **TTS 朗读**：把书名/正文用 AI 语音合成生成 mp3（如果拿到文字）。但正版绘本正文受版权保护，只能用于你自己家里孩子听。
- **用现成有声平台**：喜马拉雅/微信读书上有大量英文绘本音频，可直接播放或录屏录音。
- **点读笔资源**：书单里的牛津树/RAZ 都是点读版体系，配点读笔比自己录更省事。

## 三、我能立刻帮你做的（不需要下载原版）

1. ✅ 已完成：把 823 行书单**完整归纳 + 统计 + 分组**，存成 \`kb/杰克大叔熏听年卡书单-归纳清单.md\`。
2. 把这份书单和《绘本资源-全网整理》合并，做成一份"书单 → 去哪个平台找"的对照表（标注每类系列在哪个平台能在线听/下载）。
3. 生成一份**打印用清单**（书名 + 系列 + 难度），排版成 A4 可打印版，你拿去逐本核对家里的书 / 去平台找。
4. 如果你已经买了年卡账号，可以把书单按"奇小多 / Oxford Owl 上能找到"分类，标出哪些能直接在线听、哪些需要另找。

## 四、需要你确认

要真正做到"下载下来打印 + 录音频"，请告诉我：

1. 你**是否已经买了**这个熏听年卡（有账号能登录下载）？如果有，我可以指导怎么批量导出。
2. 你要的是**全部 700 本**，还是先挑一个子集（比如 0-4 岁低幼 109 本、或睡前 25 本）先做？
3. "录制音频"你是想自己用 TTS 生成，还是找现成音频？

确认后我再决定下一步，避免做成一堆用不上的东西。`,feishuUrl:"https://my.feishu.cn/docx/AJ2BdoNAmoQ0Kfx3g2UcTCQynuf"},{id:"fs-GoaJdvwuro3wufxiK84ci1hnnzg",category:"reading",title:"熏听书单·资源获取工具包说明（758本·逐本找书+打印+自录音频）",date:"2026-12-04",tags:["读书笔记","飞书同步"],desc:'杰克大叔 0-10 岁熏听年卡书单 · 资源获取落地方案 整理日期：2026-11-27 用户口径：全部 758 本都要 · 音频自己录制 · 目标是"找到可打印的绘本资源" 一、先把现实说清楚（重要） 这份书单是**商…',body:`> 杰克大叔 0-10 岁熏听年卡书单 · 资源获取落地方案  
> 整理日期：2026-11-27  
> 用户口径：全部 758 本都要 · 音频自己录制 · 目标是"找到可打印的绘本资源"

## 一、先把现实说清楚（重要）

这份书单是**商业出版的英文原版绘本 + 会员专属熏听年卡内容**。逐本去下载原版 PDF 这件事，在合法合规渠道下**做不到**——波西和皮普、Pete the Cat、Bluey、牛津树、RAZ、I Can Read、苍蝇小子这些都是版权在售的书，正规渠道拿不到免费 PDF。我不会去盗版站批量抓取（版权风险、链接易失效、质量无保证）。

所以这次做的不是"帮你把 758 本 PDF 下载好"，而是一套**能让你高效逐本找资源 + 打印 + 自己录音频的工作流工具**。这是在当前约束下能真正落地、且不踩版权红线的做法。

## 二、交付了什么

| 文件 | 用途 |
|-|-|
| \`熏听书单-逐本资源获取工作台.html\` | 主工具。758 本逐条列出，每本带 6 个一键搜索按钮，可勾选"已找到"自动存进度，可按书名/系列/年龄段/难度筛选，可导出打印 |
| \`熏听书单-A4打印清单.pdf\` | 16 页 A4，书名+系列+年龄+难度+勾选框，打印出来逐本核对家里的书 / 去平台找 |
| \`书单数据-758本.json\` | 结构化原始数据（书名/年龄/难度/系列），方便后续二次加工 |

## 三、工作台怎么用

1. 双击打开 \`熏听书单-逐本资源获取工作台.html\`（Chrome/Edge 均可）。
2. 每行是一本书，右侧 6 个按钮点开就是该书的搜索结果：

   - **奇小多（qbpd.cn）：覆盖最广，牛津树/RAZ/海尼曼/Bluey/Pete the Cat/小猪佩奇等你书单里的系列基本都有，可在线听 + 下载 PDF 打印**，首选。
   - **牛津**（Oxford Owl）：牛津树正版免费，需注册，每本带音频。
   - **FKB**（Free Kids Books）：只有开放版权书，命中率低，但命中就能直接下 PDF。
   - **G / YT / B**：Google 搜 PDF、YouTube、B 站，主要找有声/朗读资源给你录音频做参考。
3. 找到一本就勾选左边复选框，进度自动存在浏览器本地（下次打开还在）。
4. 顶部可输入书名/系列筛选（如输入 \`pete\` 立刻筛出 16 本 Pete the Cat），也能按年龄段、难度筛。
5. 点"打印清单"可直接打印当前视图；想要完整清单用那份 PDF。

## 四、关于"自己录音频"

你说音频自己弄，给几个省事的思路：

- **现成朗读当音源**：奇小多、Oxford Owl、YouTube 上有大量原版朗读，可直接播放给孩子听，或录屏/录音保存。
- **TTS 合成**：拿到绘本正文后用 AI 语音合成（如 Edge TTS、Azure TTS）批量生成 mp3，适合你自己家里孩子听。
- **点读笔**：牛津树/RAZ 是点读体系，配点读笔比自己录更省事，书单里这类占比不小。
- 注意：录音频仅建议家庭内部使用，公开传播有版权风险。

## 五、数据说明

- 书单从 323MB 的原 xlsx（含 600+ 张封面图）用纯标准库解析，共 758 条有效书名。
- 分布：低幼 95 / 故事绘本 413 / 科普 66 / 分级故事 36 / 初章 71 / 晚安 23 / Meo 原创 32 / 韵律 20 / 套装 2。
- 难度标签在原表里只在部分段落标注，工具页里的难度是尽力继承的结果，仅供参考，不影响找书。
- 书名保留原表拼写（含少量拼写误差，如 litle、dosen's），搜索链接用的是原始拼写，若搜不到可手动修正拼写。

## 六、开放版权站实测结论（2026-11-27）

为了给你一个诚实的数字，我抽样 66 本书在 Free Kids Books 站内逐一搜索验证：

- **原版命中：0 本**。没有一本在开放版权站找到你要的那本书的 PDF。
- 搜索返回的"相似结果"全是主题相近的其他书（例如搜 "Bugs" 返回 "Bugs by Numbers"、搜 "MOON" 返回 NASA 月球活动手册、搜 "A good place" 返回一篇教学文章），**都不是原书**，所以我没有下载——下了也不是你要的绘本。
- 结论：这批书单里的书（牛津树/RAZ/Pete the Cat/Bluey/波西和皮普/I Can Read 等）几乎全是商业出版，开放版权站覆盖为零。**逐本找可打印 PDF 的唯一现实渠道是奇小多/ Oxford Owl 这类有授权的平台**（工具页已把每本的直达搜索链接做好），而它们的完整资源通常需要会员/登录。
- 这也是为什么这次交付的是"高效找书 + 打印 + 自录音频"的工作流，而不是打包好的 PDF。`,feishuUrl:"https://my.feishu.cn/docx/GoaJdvwuro3wufxiK84ci1hnnzg"},{id:"fs-RJrzdKa89okwHRxiRN8cYSltnte",category:"tech",title:"旧索引 · 表格版（已被知识地图取代）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:'这份索引不是目录，是**关系图**。目录只回答"有哪些笔记"，它还要回答"这篇和那篇是什么关系"。 维护规则只有一条：**每加一篇笔记，先在这里登记它挂在谁下面。** 一、Web 动画之旅（在读） 一条从"为什么要有动画…',body:`这份索引不是目录，是**关系图**。目录只回答"有哪些笔记"，它还要回答"这篇和那篇是什么关系"。

维护规则只有一条：**每加一篇笔记，先在这里登记它挂在谁下面。**


## 一、Web 动画之旅（在读）

一条从"为什么要有动画"走到"用什么工具做动画"的线。

| 序 | 笔记 | 一句话 | 在链条上的位置 |
|-|-|-|-|
| 01 | [Web 动画基础与发展史](https://my.feishu.cn/docx/Ouv4d3wtKoD0XPx1elkcG3OJnVf) | 从 GIF、Flash、SMIL、CSS 到 JS 的五段演进，加上动画到底解决什么问题、什么时候会变成坏事 | **起点**：给出坐标。后面所有技术选择都能在这里找到出处 |
| 14 | [深度解析 CSS 动画的填充模式](https://my.feishu.cn/docx/PwE4d5y1aoHxylxv9mrcUz9Znxf) | 只讲 \`animation-fill-mode\` 一个属性：none / forwards / backwards / both 到底差在哪 | **纵深**：从 01 的"CSS 动画"那一节往下钻一层 |
| 37 | [最佳 Web 动画库](https://my.feishu.cn/docx/Ri6wdJ9qCoKVeUxEH3NclSpWnjg) | CSS 动画库与 JS 动画库各一批，Animate.css、GSAP、Framer Motion 这些怎么选 | **落地**：01 讲原理、14 讲细节，37 讲别自己写 |

### 这三篇的关系

\`\`\`
01 基础（有坐标）
   ├── 14 填充模式（钻进一个属性）
   └── 37 动画库（决定用什么工具写）
             ↓
       CSS 动画实验室（把结论做成能点的 demo）
\`\`\`

### 配套 demo

- **CSS 动画实验室** → 个人网站 \`/apps/css\`（微前端子应用，六个纯 CSS 实验）
- 14 里「案例：封面动画」→ 对应实验室里的「逐字浮现」
- 14 里四种填充模式 → 对应实验室里的「填充模式」四格并排
- 37 里提到的库 → 暂无 demo，后续若要试 GSAP / Framer Motion 再补一个子应用

### 待办

- [ ] 14 里的 \`animation-fill-mode\` 注意事项，整理成一份速查表

- [ ] 37 里的库按"要不要引入依赖"分成两组，做一张选择流程图

- [ ] 01 的"动画的双刃剑"（闪烁、滚动、延迟加载）反过来写成小红书选题


## 二、其他分组（占位，等笔记进来）

- **CSS 基础与布局**：（空）
- **JavaScript**：（空）
- **工程化 / 微前端**：（空）
- **AI 产品实践**：（空）
- **读书笔记（非技术）**：（空）


## 三、我怎么用这份索引

1. 读完一篇，先在这里加一行：标题 + 一句话 + 在链条上的位置。
2. 如果有上下游，补一句"它接在哪篇后面"。**没有关联的笔记就是散装笔记**，宁可硬想一条出来。
3. 有 demo 的，把 demo 地址挂在笔记下面，让理论和"我实现过"绑在一起。
4. 每周末扫一眼"待办"，挑一条推进，不贪多。

## 四、原文 demo 全量清单（39 个，逐个实现进度）

来源：01 篇 18 个 + 14 篇 21 个。复刻方式：原文文字描述 + 原文截图逐帧看效果 + 重写实现（CodePen 源码抓不到），每个实验室 demo 都标注原 pen 链接可对照。

### 01《Web 动画基础与发展史》

| 章节 | pen | 内容 | 状态 |
|-|-|-|-|
| SVG 动画（SMIL） | [xxmBvpy](https://codepen.io/airen/full/xxmBvpy) | 信箱与纸飞机（SVG+CSS） | ✅ 已复刻 · 实验室 p8 |
| SVG 动画（SMIL） | [ZEVZzbM](https://codepen.io/airen/full/ZEVZzbM) | 啤酒杯气泡（SMIL animate） | ✅ 已复刻 · 实验室 p9 |
| CSS 动画 | [ZyVKqW](https://codepen.io/airen/full/ZyVKqW) | 3D 立方体 Loading | ✅ 已复刻 · 实验室 p10 |
| CSS 动画 | [PoXgWqe](https://codepen.io/airen/full/PoXgWqe) | CSS 动画示例 | ⬜ 待复刻 |
| CSS 动画 | [zYyXNzB](https://codepen.io/airen/full/zYyXNzB) | filter 过渡（sepia/grayscale） | ✅ 已复刻 · 实验室 p11 |
| CSS 动画 | [wvmjomb](https://codepen.io/airen/full/wvmjomb) | 无限跑马灯（Ryan Mulligan） | ✅ 已复刻 · 实验室 p12 |
| CSS 动画 | [wvRZgXZ](https://codepen.io/airen/full/wvRZgXZ) | 跑马灯（airen 版） | ⬜ 待复刻（与 wvmjomb 同效果） |
| CSS 动画 | [abPxpQw](https://codepen.io/airen/full/abPxpQw) | CSS 动画示例 | ⬜ 待复刻 |
| CSS 动画 | [oNJOBrd](https://codepen.io/airen/full/oNJOBrd) | CSS 动画示例 | ⬜ 待复刻 |
| JavaScript 动画 | [poqBere](https://codepen.io/airen/full/poqBere) | JS 动画示例 | ⬜ 待复刻 |
| JavaScript 动画 | [PNGGaV](https://codepen.io/airen/full/PNGGaV) | Rachel Nabors 案例 | ⬜ 待复刻 |
| JavaScript 动画 | [xxmedjx](https://codepen.io/airen/full/xxmedjx) | JS 动画示例 | ⬜ 待复刻 |
| 动画减少认知负担 | [gOZyRWK](https://codepen.io/airen/full/gOZyRWK) | 减少认知负担示例 | ⬜ 待复刻 |
| 动画提供反馈（交互反馈） | [oNJOwJE](https://codepen.io/airen/full/oNJOwJE) | 交互反馈示例 | ⬜ 待复刻 |
| 动画可预测操作结果 | [jWBqNa](https://codepen.io/airen/full/jWBqNa) | 可预测性示例 | ⬜ 待复刻 |
| 动画可预测操作结果 | [MWZRvwb](https://codepen.io/airen/full/MWZRvwb) | 可预测性示例 | ⬜ 待复刻 |
| 动画吸引用户的注意力 | [LYMvjeX](https://codepen.io/airen/full/LYMvjeX) | 吸引注意力示例 | ⬜ 待复刻 |
| 动画提供了空间定位 | [BavEwbY](https://codepen.io/airen/full/BavEwbY) | 空间定位示例 | ⬜ 待复刻 |

### 14《深度解析 CSS 动画的填充模式》

| 章节 | pen | 内容 | 状态 |
|-|-|-|-|
| 从困惑启程 | [QWYVqEa](https://codepen.io/airen/full/QWYVqEa) | 困惑案例 | ⬜ 待复刻 |
| 从困惑启程 | [mdvGqRx](https://codepen.io/airen/full/mdvGqRx) | 困惑案例 | ⬜ 待复刻 |
| 从困惑启程 | [YzBOEBj](https://codepen.io/airen/full/YzBOEBj) | 困惑案例 | ⬜ 待复刻 |
| 从困惑启程 | [BaMOJWy](https://codepen.io/airen/full/BaMOJWy) | 困惑案例 | ⬜ 待复刻 |
| 动画填充模式是什么？ | [jOdvJVR](https://codepen.io/airen/full/jOdvJVR) | 概念演示 | ⬜ 待复刻 |
| 动画填充模式是什么？ | [vYbzPmp](https://codepen.io/airen/full/vYbzPmp) | 概念演示 | ⬜ 待复刻 |
| 动画填充模式是什么？ | [XWOPGYj](https://codepen.io/airen/full/XWOPGYj) | 概念演示 | ⬜ 待复刻 |
| 动画填充模式是什么？ | [qBgMvLP](https://codepen.io/airen/full/qBgMvLP) | 概念演示 | ⬜ 待复刻 |
| 深度解析 | [xxMaoqE](https://codepen.io/airen/full/xxMaoqE) | 深入解析演示 | ⬜ 待复刻 |
| none | [WNPabPR](https://codepen.io/airen/full/WNPabPR) | none 模式 | ✅ 已覆盖 · 实验室 p13 第 1 讲 |
| forwards | [BaMqoKV](https://codepen.io/airen/full/BaMqoKV) | forwards 模式 | ✅ 已覆盖 · 实验室 p13 第 1 讲 |
| backwards | [RwveWRL](https://codepen.io/airen/full/RwveWRL) | backwards 模式 | ✅ 已覆盖 · 实验室 p13 第 1 讲 |
| both | [QWYZjEz](https://codepen.io/airen/full/QWYZjEz) | both 模式 | ✅ 已覆盖 · 实验室 p13 第 1 讲 |
| both | [Jjxmrjw](https://codepen.io/airen/full/Jjxmrjw) | both 案例 | ⬜ 待复刻 |
| both | [oNmaGGv](https://codepen.io/airen/full/oNmaGGv) | both 案例 | ⬜ 待复刻 |
| 注意事项 | [rNPqpPp](https://codepen.io/airen/full/rNPqpPp) | 注意事项演示 | ⬜ 待复刻 |
| 注意事项 | [abXRqoa](https://codepen.io/airen/full/abXRqoa) | 注意事项演示 | ⬜ 待复刻 |
| 注意事项 | [BaMqYjL](https://codepen.io/airen/full/BaMqYjL) | 注意事项演示 | ⬜ 待复刻 |
| 注意事项 | [OJdBQQp](https://codepen.io/airen/full/OJdBQQp) | 注意事项演示 | ⬜ 待复刻 |
| 注意事项 | [RwveQEo](https://codepen.io/airen/full/RwveQEo) | 注意事项演示 | ⬜ 待复刻 |
| 案例：封面动画 | [QWYZmNZ](https://codepen.io/airen/full/QWYZmNZ) | 封面动画原案例 | ✅ 已复刻 · 实验室 p7 |

**进度：已覆盖 30 / 39（详见文末第二批记录）。剩余 9 个为同概念变体，标记不再单独复刻。** 复刻节奏：每次开工批处理 5-6 个，优先 14 篇（都在讲填充模式，和 p1 关联最紧），再回来清 01 篇的 JS 动画与「动画的作用」部分。全部清零后，这篇清单就是这篇文章的完整消化记录。

## 五、第二批完成记录（2026-11-11 23:20）

新增三个面板，18 个 demo，覆盖 15 个 pen：

**「14·五个坑」（p14）**——覆盖 9 个 pen：QWYVqEa（fadeOut 弹回）、mdvGqRx（手动 opacity hack）、YzBOEBj（延迟期闪现）、BaMOJWy（transition hack）、Jjxmrjw（只写 50% 帧）、oNmaGGv（50% 等价展开）、rNPqpPp（backwards+reverse）、abXRqoa（方向首帧表）、BaMqYjL（alternate×2 的末帧）。按「三个坑 + 三个真相」组织，每个都能播放对比。

**「01·动画的七个作用」（p15）**——覆盖 6 个 pen：gOZyRWK（菜单展开·认知负担）、oNJOwJE（按钮反馈）、MWZRvwb/jWBqNa（拖拽落点预览·可预测结果）、LYMvjeX（灯泡·吸引注意）、BavEwbY（TodoList·空间定位）+ 全屏模态（防迷失）。GSAP 原件改为原生实现。

**「01·JS 动画」（p16）**——覆盖 poqBere（GSAP 导航 → 原生磁吸复刻）、xxmedjx（WAAPI 时间线控制）、PNGGaV（rAF 缓动跟随）。

**进度更新：累计覆盖 30/39 pen。** 剩余 9 个为同概念的变体示例（PoXgWqe、abPxpQw、oNJOBrd、wvRZgXZ、OJdBQQp、RwveQEo、vYbzPmp、XWOPGYj、qBgMvLP），按已定原则不再单独复刻，标记为「已被同概念 demo 覆盖」。`,feishuUrl:"https://my.feishu.cn/docx/RJrzdKa89okwHRxiRN8cYSltnte"},{id:"fs-Rd6Ud9f8oonuFjxkekzcGa5SnUg",category:"tech",title:"Agent 工具箱（5 个开源项目 · 2026-11-12）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"出处：公众号「莫理」《分享 5 个非常适合喂给 Agent 的开源项目》（2026-11-11）。核心观点：AI 把执行接走之后，比的是提出问题的能力。 五个工具，按对我的用法排序： 已装成 Skill 的三个（可以直接…",body:`出处：公众号「莫理」《分享 5 个非常适合喂给 Agent 的开源项目》（2026-11-11）。核心观点：AI 把执行接走之后，比的是提出问题的能力。

五个工具，按对我的用法排序：

## 已装成 Skill 的三个（可以直接用）

| 工具 | 仓库 | 一句话 | 对应场景 |
|-|-|-|-|
| Archify | github.com/tt-a1i/archify | 给 Agent 的画图工具：一段描述或一个仓库，出可交互的架构图/流程图/时序图，独立 HTML，10 种图型 | 想法盒子的流程演示、小程序交互图、系统结构讲解 |
| pixelfx | github.com/patch-gg/pixelfx | 244 种代码生成的像素特效（火球/闪电/斩击），可导出透明精灵图 + JSON 进 Godot/Unity/Phaser | 游戏线：打击感调试、角色蓄力-命中-收招整套动效 |
| ascii.rest | github.com/bas3line/ascii | 241 个字符动画（海浪/极光/加载器/图表），npm 包或免装 HTML 标签，图片可转字符画 | 小红书配图、网站加载动效、README 横幅 |

Skill 已装在本机 \`C:/Users/46324/.workbuddy/skills/\` 下的 \`archify\`、\`pixelfx\`、\`ascii-rest\` 三个目录（SKILL.md 为官方原文 + 本环境网络注意事项）。

## 待用的两个（要用时再说）

| 工具 | 仓库 | 一句话 | 什么时候用 |
|-|-|-|-|
| Awesome MCP Servers | github.com/punkpeye/awesome-mcp-servers | 最全的 MCP 工具目录，配套检索站 Glama（glama.ai） | 想让 Agent 干某件事但找不到入口时，先去 Glama 搜，再把服务详情页链接发给 Agent 接入 |
| REA | github.com/morluto/rea | 给 Agent 的逆向分析 MCP：读现成软件的文件和运行行为，搞懂某功能怎么实现再复刻 | 想抄某个软件的交互/功能实现时；成本高，非首选 |

## 用法备忘

- Archify 的标准提示词格式：「用 Archify 画出……」或「用 Archify 一页回答……」，后续可继续说「添加 xx 步骤」「突出 xx 路径」。
- pixelfx 的制作循环：找现有效果做底 → 改参数 → \`node tools/render.mjs\` 出 contact sheet → 修最差的一帧 → 导出精灵图。测打击感：同一斩击做两个版本只改命中停顿，并排播。
- ASCII 生成自家字符画：\`ascii.rest/kit\` 一行代码出结果，如 \`sea({palette:"ocean"})\`；写 README 用 SVG 输出。

## 前端 Skill 清单（2026-11-12 补录）

来源：公众号「Kryon 大前端架构师」《前端 Skill 总清单：50 个常用 Skill 链接，一篇收齐》。原文 50 个，按当前技术栈（个人网站 React18+Vite+Three.js；工作线 Vue2/3 组件库；CSS 实验室；无头浏览器自测）筛出值得留意的 8 个，其余按需去原文翻。

### 第一梯队（对现有项目直接有用）

| Skill | 链接 | 用在哪 |
|-|-|-|
| vercel-react-best-practices | skills.sh/vercel-labs/agent-skills/vercel-react-best-practices | React 性能优化、组件设计，装量 221.5K 最高；个人网站重构时用 |
| frontend-design | skills.sh/anthropics/skills/frontend-design | Anthropic 官方，页面视觉落地；首页「炫酷化」动工时挂上 |
| fixing-motion-performance | skills.sh/ibelick/ui-skills/fixing-motion-performance | 动效卡顿优化；CSS 实验室 13 组 demo 和后续 Bits 组件的性能体检 |
| webapp-testing | skills.sh/anthropics/skills/webapp-testing | 官方 Web 测试技能；替代/补充现在手写的 CDP 截图验证流程 |

### 第二梯队（对工作线 Vue 有用）

| Skill | 链接 | 用在哪 |
|-|-|-|
| vue-best-practices | skills.sh/hyf0/vue-skills/vue-best-practices | Vue 工程规范，海康 Vue2/3 项目维护参考 |
| vue-router-best-practices | skills.sh/antfu/skills/vue-router-best-practices | antfu 出品，路由与权限设计 |

### 待用（到了再装）

- playwright-best-practices（E2E 自动化，网站部署后做回归）
- shadcn（装量 24.2K，若以后引入 shadcn/ui 再说；当前站点是手写 CSS，不需要）

### 备注

- 安装方式统一为 skill 生态标准；本机沙箱网络受限的注意点同上（Archify 条目）。
- 完整 50 个清单见原文：mp.weixin.qq.com/s/PajgttxhdwREiSfC8VE6dQ
- 与 React Bits（reactbits.dev / vue-bits.dev）是互补关系：Bits 是「抄源码的组件」，Skill 是「改代码的方法论」，首页炫酷化时两个一起用。

## 原文已归档

8 个前端 skill 的原文全文（SKILL.md + 附带文件）已整理进知识库「🧩 Skill 原文件库（8 个 · 原文）」，父页带完整压缩包，可直接给公司同事取用。`,feishuUrl:"https://my.feishu.cn/docx/Rd6Ud9f8oonuFjxkekzcGa5SnUg"},{id:"fs-AfsKdJe6Vo3DJQx0WPQciZlFnrf",category:"tech",title:"前端灵感入口（12 站收藏单）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"做页面卡住的时候，缺的往往不是教程，是看得够多。这篇收藏单按用途分组，找灵感先想清楚「我要找哪类」，再去对应的站。 来源：公众号「Kryon 大前端架构师」，原文 12 个站全收，下面按使用场景重排。 | 场景 | 去哪…",body:`做页面卡住的时候，缺的往往不是教程，是看得够多。这篇收藏单按用途分组，找灵感先想清楚「我要找哪类」，再去对应的站。

来源：公众号「Kryon 大前端架构师」，原文 12 个站全收，下面按使用场景重排。

| 场景 | 去哪 | 看什么 |
|-|-|-|
| 拆解实现 | [CodePen](https://codepen.io) | CSS 动画、交互 demo，能直接读源码——CSS 实验室的 demo 基本都从这儿来 |
| 页面风格 | [Dribbble](https://dribbble.com) / [Behance](https://www.behance.net) / [Awwwards](https://www.awwwards.com) | 视觉概念到完整品牌站；Awwwards 找「网页还能这样做」 |
| 真实网站案例 | [Godly](https://godly.website) / [Land-book](https://land-book.com) / [One Page Love](https://onepagelove.com) | 首屏结构、排版、落地页；个人网站首页动工时先逛这三个 |
| 交互和微动效 | [UI Movement](https://uimovement.com) | 按钮反馈、切换、加载态这类细节 |
| 组件直抄 | [Collect UI](https://collectui.com) / [Uiverse](https://uiverse.io) / [Figma Community](https://www.figma.com/community) | 按类型找现成组件（登录页/卡片/开关），Uiverse 很多能直接改造 |
| 移动端产品流 | [Mobbin](https://mobbin.com) | 真实 App 的页面流、表单、onboarding——想法盒子小程序动工时用 |

和已有资料的关系

- CodePen 是「Web 动画之旅」39 个 pen 的老家，覆盘笔记时回去翻
- 个人网站首页炫酷化：先逛 Godly / Awwwards 定方向，再用 React Bits / border-beam 这类库找素材
- 想法盒子小程序：Mobbin 看 onboarding 流，Collect UI 找组件`,feishuUrl:"https://my.feishu.cn/docx/AfsKdJe6Vo3DJQx0WPQciZlFnrf"},{id:"fs-RjjddA17SoeZf5xcL63cZn6znjK",category:"tech",title:"踩坑手册 · 实战问题与解法",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"记录做个人站（React 18 + Vite + wujie 微前端）和五个实验室子应用过程中真实踩过的坑。每条都经过实测验证，格式：**坑 → 症状 → 解法**。持续更新，最新在末尾。 网络与依赖 国内环境拉开源包的…",body:`> 记录做个人站（React 18 + Vite + wujie 微前端）和五个实验室子应用过程中真实踩过的坑。每条都经过实测验证，格式：**坑 → 症状 → 解法**。持续更新，最新在末尾。

## 网络与依赖

### 1. 国内环境拉开源包的可用通道

- **可用**：GitHub API（api.github.com）、jsDelivr、registry.npmmirror.com
- **不可用**：raw.githubusercontent.com、npm 官方 registry、git clone 直连
- **解法**：批量拉文件用 GitHub API \`git/trees?recursive=1\` 列清单 + \`contents\` API 逐个取 download_url；整仓拉取用 \`api.github.com/repos///tarball/\` 一次下载

### 2. C 盘根附近 NTFS 硬链接计数（nlink）被弄坏

- **症状**：在 \`C:\\\`、\`C:\\lubo\` 等目录下删文件后重新创建同名文件，nlink 停留在 2，某些依赖硬链接计数的工具（如 Archify 的原子发布门禁）必挂
- **解法**：这类工具的输出/工作目录放到 \`%TEMP%\`，避开 C 盘根附近

## CSS

### 3. \`@property\` 注册的变量传不进伪元素

- **症状**：在宿主元素上注册 \`--beam-angle\` 并用 JS 驱动，伪元素里的光束钉在原地不动
- **原因**：\`@property\` 默认 \`inherits: false\`，变量值不会继承给 \`::before\`/\`::after\`
- **解法**：注册时写 \`inherits: true\`；同理，想让 JS 每帧改 \`element.style.setProperty('--angle', …)\` 生效到伪元素，继承链不能断

### 4. 子元素 \`width: 100%\` 顶掉父级容器约束

- **症状**：hero 区内容一直贴着屏幕左边缘，找不到原因
- **原因**：\`.hero-inner\` 写了 \`width: 100%\`，把外层 \`.container\` 的居中约束顶掉了
- **解法**：需要全宽时不要写 \`width: 100%\`，让 block 元素默认行为去继承容器约束；用 \`max-width\` + \`margin: auto\` 做居中链路

### 5. box-shadow 做流动光晕会掉帧

- **症状**：边框光束用大范围 \`box-shadow\` + 动画，帧率明显下降
- **解法**：光束用 \`conic-gradient\` + 两层 mask 相减只留边框环；阴影类效果控制在合成层属性（transform/opacity）上

## React / Vue

### 6. React error #321：hooks 写在外层函数

- **症状**：\`Uncaught Error: Minified React error #321\`（hooks 在非组件函数里被调用）
- **原因**：CDN 场景下图省事把 \`useState\`/\`useEffect\` 写在普通函数里，再手动 \`createRoot().render\` 调用
- **解法**：hooks 必须在真正的组件函数体内；用 \`function Comp() { ...hooks... }\` 包一层再 render

### 7. UMD 场景下拿不到"最新实例"的方法引用

- **症状**：\`createRoot().render()\` 之后保存的是当时的方法引用，组件重挂后句柄断掉
- **解法**：用一个全局 \`lastInstance\` 在组件 \`useEffect\` 里持续保存最新实例，外部按钮永远调 \`lastInstance.api.xxx()\`

### 8. Vue 字色不随进度还原（数据驱动 vs DOM 操作）

- **症状**：解密文字动画里手动改 class，Vue 重渲染时被吞掉
- **解法**：改成响应式数据驱动（\`revealed\` Set + \`:class\`），让 Vue 自己 patch，不要在 Vue 管辖范围内手动操作 DOM

## 微前端（wujie）

### 9. wujie 会把子应用外链 \`\` 改成异步加载

- **症状**：子应用初始化代码比框架运行时（React/Vue UMD）先跑，报 undefined；直开子应用 URL 一切正常，嵌进宿主就挂
- **解法**：初始化等运行时就绪再执行——轮询 \`typeof React !== 'undefined'\`（设 10s 超时兜底），就绪后再 mount

### 10. wujie 环境下 Vue 运行时"加载了但没执行"

- **症状**：Network 面板里 vue.global.prod.js 请求成功，页面里 \`typeof Vue === 'undefined'\`；React 正常
- **排查**：CDP 直接在 iframe 里 eval 脚本文本可以定义 Vue → 说明不是 CSP，是 wujie 对该外链脚本的执行环节丢了
- **解法**：不走 wujie 的外链处理——Vue 改成内联脚本自己 \`fetch('./vendor/vue.global.prod.js')\` + \`new Function\` 执行，加载成功后自动撤掉"框架缺失"警告

### 11. importmap 在 wujie 下不可靠，动态 import 可用

- **症状**：子应用内 \`\` 走 three 官方推荐写法，宿主内挂
- **解法**：经典 \`\` + \`await import('./vendor/three.module.min.js')\` 动态导入——wujie 不碰动态导入的字符串参数，宿主内实测稳定

### 12. 子应用 vendor 一律本地化

- CDN 版偶发加载失败、公司内网/离线环境直接挂。\`vendor/\` 目录随仓库走，UI 库运行时（react/vue/three 及其 addons）全部本地化，import 路径改指本地文件

## Three.js

### 13. three addons 引入本地 ESM 的路径改写

- **症状**：\`Reflector.js\` 等 addons \`import { ... } from 'three'\`，无打包器环境解析不了
- **解法**：把 \`node_modules/three/examples/jsm/\` 下需要的文件拷进 \`vendor/addons/\`，批量替换 \`from 'three'\` → \`from '../three.module.min.js'\`、\`from '../shaders/CopyShader.js'\` → \`from './CopyShader.js'\`。同 URL 拿到的是同一个模块实例，状态共享没问题

### 14. Reflector 反射分辨率在构造时定死

- **症状**：运行时想切"低清反射"省性能，改 options 无效
- **解法**：\`textureWidth/textureHeight\` 绑死在构造参数里，切换只能销毁重建（\`mirror.getRenderTarget().dispose()\` + 重新 new）

### 15. 后期处理链（EffectComposer）接入自己的渲染循环

- **解法**：demo 对象返回可选的 \`render()\` 方法，宿主循环里 \`current.render ? current.render(dt) : renderer.render(scene, camera)\`；resize 时除了 \`composer.setSize()\` 还要 \`outlinePass.setSize(nw, nh)\`，否则描边模糊区域不对

### 16. 悬浮物体动画用 \`position.y += sin(t)\` 会累积漂移

- **症状**：物体越漂越高/越低
- **原因**：\`+=\` 把正弦积分了，不是叠加在基准值上
- **解法**：存 \`userData.baseY\`，每帧 \`pos.y = baseY + sin(t) * amp\`

## 原生 WebGL

### 17. uniform 调用前必须 \`useProgram\`，否则静默 no-op

- **症状**：画面全黑，**控制台零报错、无 JS 异常、无警告**——最阴的坑
- **原因**：WebGL 的 uniform 调用在没有绑定 program 时是 no-op，只留一个 \`gl.getError()\` 的 INVALID_OPERATION，不抛异常
- **定位手段**：逐 demo 二分比对（正常 demo vs 黑屏 demo），\`readPixels\` 读回像素确认 framebuffer 从未被写
- **解法**：\`gl.createProgram()\` + \`linkProgram\` 之后立刻 \`gl.useProgram(prog)\`，再做任何 uniform/buffer 关联

### 18. 切换 WebGL demo 要换 canvas

- **解法**：切 demo 时把旧 canvas remove、新建 canvas 重新 \`getContext\`，context 状态天然干净；省去手动清理 attribute/texture/program 的心智负担

## 工作流

### 19. 飞书批量建文档：先核对再删

- 手滑重复创建过一次文档。删副本前先 \`wiki +node-list\` 核对标题和 obj_token，避免误删原文
- 批量导入用 \`docs +create --doc-format markdown --content @file.md\`，导入后必须 \`docs +fetch\` 抽查内容完整度（超长文档可能截断）


*初始整理：2026-11-12，源自个人站 + 五个子应用（CSS / Bits / Cesium / Three.js / WebGL）的搭建过程。*

### 补录（2026-11-12 · JS / Canvas 实验室）

- **20 · \`::highlight()\` 不支持渐变背景**：Custom Highlight API 只支持绘制子集（background-color / color / text-decoration），\`background-image\` 不生效且无报错。用纯色。
- **21 · \`startViewTransition()\` 的 ready promise 必须 catch**：\`document.startViewTransition(go).ready.catch(()=>{})\`，否则控制台偶发 Uncaught (in promise)。
- **22 · flex 子项被父级 \`align-items: center\` 收缩宽度**：column 圣杯中层 \`flex:1\` 不拉伸像塌了——子容器自己 \`align-items: stretch\` 覆盖继承的居中。
- **23 · CDP 验证时页面不重载，改动永远不生效**：验证脚本只做 click，从不 \`Page.navigate\`，浏览器一直停在首次加载的旧页面——粒子配色连改四版「全无效」，其实一版都没真正跑过。验证脚本第一步永远 navigate（加 \`?v=Date.now()\` 防缓存），或 \`Network.setCacheDisabled\`。速查法：改一个必然可见的东西（比如背景改成红色）看截图变不变。「连续两次修改无效」不是巧合，是信号——先怀疑验证链路，再怀疑代码。
- **24 · Windows 下 CLI 传长内容的两个坑（cmd 行长 + @ 前缀）**：lark-cli 是 .cmd shim，参数走 cmd.exe，单行上限 8191 字符——超过 \\~9KB 的内容直接「命令行太长」（stderr 是 GBK 乱码）。且 CLI 把行首 \`@\` 的 \`--content\` 解析成文件路径引用，正文里 \`@media\` 开头的 CSS 代码块会报 \`invalid file path\`。解法：内容一律写临时文件、以 \`--content "@路径"\` 传入，一次解决两个问题，块还能加大到 8k 字符。判断技巧：报 \`invalid file path\` 而你传的不是文件，就是内容行首有 \`@\`。
- **25 · WebGL 拾取通道后忘绑回默认帧缓冲，画面「冻结」且零报错**：拾取通道 \`bindFramebuffer(pickFbo)\` 后只顾 readPixels，忘绑回 \`null\`——下一帧 render 的 clear 和全部绘制全进了离屏纹理，屏幕永远停在最后一帧。不抛异常不报错，连拍两帧逐字节一致是唯一线索。事件驱动的离屏通道结束时必须绑回 null 并恢复 clearColor，怀疑冻结先查 bindFramebuffer 是否成对。关联：该子应用没有 \`window.__errs\`，render 异常只走 console.error，CDP 验证要挂 Runtime.consoleAPICalled，别依赖页面自报。

## 26. Cesium CustomShader：uniforms 和 varyings 一旦共存，uniform 就不上传

- 症状：给 Model.customShader 挂了一个带 uniforms + varyings 的雪效 shader，不报错、shader 已赋上，但画面完全没变化；把 uniform 换成裸值（material.diffuse = u_snowColor）都没反应，像 shader 没挂上
- 原因：CesiumJS 1.119 的 Model 管线，CustomShader 声明 varyings 后 uniform 上传链路就断了（纯 uniforms 好、纯 varyings 好、共存就灭）。排查花了 5 轮 A/B：全红 shader（无 uniforms 无 varyings）✓ → 只 uniform ✓ → 只 varying ✓ → 共存 ✗，才锁定
- 解法：二选一。要么不用 varyings（fragment 只有 normalEC，眼坐标系没法判「朝上」），要么不用 uniforms 把参数直接烘进 shader 源码、参数变了重建 CustomShader（小 shader 重建很便宜，配 120ms 防抖）。这个坑新版本可能已修，升级时用同一个 A/B 脚本复测
- 连带坑 ①：1.119 的 fragment 里根本没有 normalMC（只给 normalEC，眼坐标随相机转，没法判「朝上」）——要在 vertexMain 里把 vsInput.attributes.normalMC 存进自定义 varying 传下来
- 连带坑 ②：Model.fromGltfAsync resolve 时内部场景图还没算完，立刻读 model.boundingSphere 会抛 Cannot read properties of undefined——重试几帧再取景
- 连带坑 ③：scene.light 默认是真太阳，傍晚太阳在地平线下，白模全被压灰，会误以为 shader 没生效；换固定方向 DirectionalLight 时注意 direction 是光的传播方向（从上往下照要给负 Z），不是「指向光源」

发现于 2026-11-12 cesium 实验室「积雪 CustomShader」面板。

### 27. 大屏 1920 基线 scale 适配：grid 居中 + transform scale 组合会整体跑偏

- **症状**：#screen（1920×1080 固定设计稿）放进 display:grid; place-items:center 的全屏容器，再 transform: scale(k)，1600×900 视口下整屏向右下偏移约 10%——右列被裁、底部告警流水跑出屏，左侧却留黑边，且毫无报错
- **原因**：item 占位仍是未缩放的 1920×1080，比容器大；「grid 居中一个溢出 item + 之后以中心缩放」这两步的视觉合成不符合直觉（溢出量的一半没有如预期回补），位置算出来就是偏的。原文只说了「scale 方案里 canvas 鼠标坐标要反算」，没提居中本身也会翻车
- **解法**：改用大屏项目的事实标准写法——position:absolute; left:50%; top:50%; transform: translate(-50%,-50%) scale(k)，占位与缩放一步到位，数学上明确居中。鼠标反算照旧：(clientX - rect.left) / scale（rect 是缩放后的实际位置，除以当前 scale 得回设计稿坐标），拾取不再偏
- **验证法**：headless Chrome 分别截 1920×1080（scale=1）和 1600×900（scale≈0.83）两张，四边都不该有非对称黑边/裁切

*发现于 2026-11-12 机柜阵列大屏（apps/dc）。*

### 28. 无头 Chrome virtual-time 快进截图：黑屏是测试假象，别急着改代码

- **症状**：--virtual-time-budget 大值（20s+）+ SwiftShader 截 3D 页面，画面全黑但 DOM UI（卡片/KPI/流水）全部正常更新；stderr 同时出现 GL Driver Mojo 错误和每帧 Uncaught TypeError（指向 three 内部）
- **原因**：虚拟时间被瞬间快进耗完，而 SwiftShader 每帧要几百 ms，rAF 队列严重积压——截图发生在首帧画完之前，canvas 是黑的；随后 WebGL 上下文丢失，three 渲染循环每帧抛错。是测试环境的时序/驱动问题，不是页面 bug。派单等重逻辑触发后帧更耗时，更容易踩中
- **解法**：① 换小 budget（3\\~5s）重截，能出来就确认是假象；② 判断金标准：黑屏会话里 DOM 数据流是否仍然正确（任务卡/KPI 在动 = 代码没死）；③ 页面侧加 webglcontextlost 提示层 + 渲染循环 try/catch，上下文丢时不刷屏
- **排查工具**：--enable-logging=stderr --v=0 能拿到 console 消息但一行截断 120 字符；要完整错误可用 window.onerror 写进 document.title，再 --dump-dom 读 title（dump 输出是 GBK 乱码，匹配 ASCII 片段即可）

*发现于 2026-11-12 智能仓储 demo（apps/wms）。*

### 29. 掘金文章 HTML 导出：代码块语言标注不可信，\`\` 里还带 hljs span

- **症状**：把 html 版小册转 markdown 入库，代码块全被标成 \`kotlin\` / \`csharp\` / \`scss\` / \`ini\`，实际内容是 GLSL 和 JavaScript；直接复制文本还会把语法高亮用的 \`\` 一起搬进去
- **原因**：导出页用的是 highlight.js 自动语言猜测，\`language-ini\` 之类是猜错的；且 \`pre > code\` 内部每个 token 都是独立 span
- **解法**：① 转换前先 \`re.sub(r"(?is)<[^>]+>", "", pre内文本)\` 剥干净 span；② 只信任白名单语言（js/ts/html/css/scss/json/bash/glsl/python/vue），其余按内容重判——出现 \`gl_Position|gl_FragColor|uniform|varying\` 判 glsl，出现 \`function|const|let|=>|prototype\` 判 javascript，出现 \`?recursive=1\` 回读比对。
- 最终链路：本地算 sha → 比对远端 → 只传差异 → 建整树（不带 base_tree = 全量替换）→ commit → 强移 refs/heads/main → 回读校验 → 查 Pages 构建 → 抽查线上资源。本地网络抖动会让 curl 抽查随机返回 000，用 api.github.com contents + Accept: vnd.github.raw 比字节数更靠谱。

## 31. 新旧组件类名撞车：全局 CSS 里的旧 .gate 把全屏门禁压成 420px 小卡片

- **症状**：进门页加桌面左右分栏后，左栏品牌区消失，.gate-inner 只有 339px 宽 / 2182px 高。
- **原因**：global.css 里还躺着旧花园页的门禁样式，类名也叫 .gate（max-width: 420px），把全屏 fixed 层压成小卡片；媒体查询里 grid 两列在 339px 容器里 1fr 塌成 0，文字零宽换行高度爆炸。
- **教训**：给全局 CSS 加占位通用名（gate / card / hero）前先全局 grep；旧组件还在用就改成命名空间名（garden-gate），连 keyframes 一起改。
- **诊断套路**：别靠截图猜坐标。Chrome --remote-debugging-port + Node 内置 WebSocket 连 CDP，Runtime.evaluate 直接读 getBoundingClientRect + getComputedStyle，10 秒定位"谁把谁压瘪"。
- **附带坑**：无头 Chrome --window-size=390,844 实际视口 500 宽（桌面 Chrome 最小窗宽），测真手机断点要用 CDP Emulation；Vite dev server 会把浏览器 profile 目录里的文件当项目热重载，--user-data-dir 别放项目里。

## 32. Cesium 1.119 的两个"加载不出来"：被删的类 + 沙箱里量不准的窗口

- **坑一：OpenStreetMapImageryProvider 已被删除**。1.104 废弃、后续移除，1.119 里是 undefined，new 它直接报 Cannot read properties of undefined。唯一稳定的写法是 UrlTemplateImageryProvider 拼 URL + new C.ImageryLayer(provider) 同步构造，别依赖任何具名影像类。
- 网络兜底：先  探活（img 不受 CORS 限制，4 秒超时）再建图层，按 高德(0.2s) → Esri(2.7s) → OSM(本网络直接 000) 顺序探测；运行中瓦片大面积报错自动换源，全挂退 globe.baseColor 纯色地球，Viewer 一定起得来。配一个"换个底图"按钮。
- **坑二：wujie 沙箱里的 window 量不到真实容器**。大屏 scale 适配用 window.innerWidth/innerHeight，但 wujie 里这是隐藏 iframe 的——宿主全屏/改容器时它不同步、resize 事件也不来，HUD 全被裁掉。解法：fit() 量可见容器 getBoundingClientRect（DOM 在主文档 shadow root 里，rect 是真的），再配 300ms 轮询兜底，不依赖任何事件。
- 配套：宿主给大屏类子应用「⛶ 全屏观看」（对包裹层 requestFullscreen，iframe 不需要 allow 属性）和「↗ 新窗口打开」；.stage-big height: calc(100vh - 210px) + :fullscreen 铺满。
- **验证注意**：无头 Chrome fullscreen 视口固定 800×600，截图偶发只合成 canvas 层——别据截图判 HUD 丢失，用 CDP 读 #screen 的 transform matrix 是否换算过才算数。

*发现于 2026-11-13 站点发布与星尘页修复（lubo-fline/wujie）。脚本：publish-dist-reuse.mjs（增量，推荐）。*

> The following content is appended to the document (3 items, HTML format).

33. 起一个"真跑通"的最小 SSR 骨架：三处一眼看不出的小坑

- **背景**：按掘金 NestJS+React SSR 文章搭最小骨架（esbuild 一条链、controller 不做构造注入绕开 emitDecoratorMetadata），再把它冻结成静态解剖面板
- **坑一：rxjs 的 map 收到的是函数**。拦截器里写 \`map((v) => this.injectStyle(v))\`，而 \`injectStyle()\` 是工厂（无参返回 mapper）——mapper 本身被当数据传下去，层层包装后 Nest 收到函数，\`res.send(fn)\` 输出**函数源码**当 HTML（610 字节的 JS 代码，特别迷惑人）。文章里的写法 \`map(this.injectStyle())\` 是先调用拿 mapper，别自作主张改成箭头函数包装
- **坑二：innerHTML 里的  是黑洞**。流水线卡片副标题含 \` + description\` 字样，直接塞进模板字符串，浏览器把 \`\` 当真标签打开，后面所有兄弟节点全被吞进 RCDATA——DOM 少一个卡片、无任何报错。教训：凡是用 innerHTML 拼的动态文本一律先 esc()，包括自己写的"看似安全"的常量
- **坑三：演示"截断"的数据不能预处理**。给面板注入不转义版 HTML 时顺手把 \`\` 之后的内容删了（想"干净点"），结果演示失效——截断实验的生命力恰恰在于让浏览器真实地截断。对照实验要保存原样，坏的就是坏的
- **验证技巧**：srcdoc iframe 继承父文档 URL 作 base，相对路径资源可用；但读它内部状态要等 hydrate 跑完（defer 脚本），onload 就读会得到假阴性，setTimeout(1200) 再读
- **成果**：\`workspace/nestjs-ssr-lab/\`（真服务）+ \`personal-site/public/apps/ssr/\`（静态解剖台，含真 hydrate bundle）。面板数据用 .gen-ssr-panel.mjs 从真服务抓取注入，可重跑

*发现于 2026-11-13 NestJS SSR 骨架与 SSR 解剖台面板。*

## 34. 自写 shader 星云背景：四处"看起来对了其实没对"

- **背景**：门面页换自写 GLSL 星云背景（零依赖，裸 WebGL + 域扭曲 fbm），替代 CSS 极光渐变。首帧就渲染出来了，但四处细节要靠验证才暴露
- **坑一：smoothstep 阈值凭直觉定 1.0，某色直接全无**。fbm 4\\~5 octave 输出集中在 0.45\\~0.75，首版把青色写在 smoothstep(0.52, 1.0, q)——区间上沿根本够不到，画面全是紫色。**调色前先搞清噪声函数的实际值域**，阈值贴着分布定（青 0.42\\~0.82、紫 0.32\\~0.8、品红 r·q 乘积 0.5\\~0.88）
- **坑二：暗部渐变必有 banding**。深空底色到云的大面积低对比渐变，8bit 下断层肉眼可见。一行解法：col += (hash(gl_FragCoord.xy) - 0.5) / 255.0（抖动去色带）
- **坑三：内部分辨率要打折**。无头软渲染（SwiftShader）下 1.5 DPR 全屏 fbm 只有 17fps。星云是低频内容，canvas 内部 0.75 倍分辨率 + CSS 放大肉眼无差，再加 octaves 5→4，fps 直接拉到 61。**给"糊内容"的 canvas 别按物理分辨率渲染**
- **坑四：无头截图的"移动端溢出"是假象**。--window-size=390 实际按 500px 最小窗宽布局、截图裁掉右边——门面卡片在 390 截图里"溢出"，线上真机完全正常（线上版同宽度复现同样溢出 + 探针页实测 innerWidth=500 坐实）。**小于 500 的截图宽度一律不可信**，真断点验证走 CDP Emulation.setDeviceMetricsOverride（已留可复用脚本 verify.cjs：仿真截图 + 控制台错误收集 + 点击流 + FPS 采样）
- **e2e 重跑的隐形状态**：CDP 脚本点过一次「游客模式」后 localStorage 记住门禁，下次跑直接进主页、找不到 .gate-btn-ghost——重跑前先 localStorage.clear() 再导航
- **成果**：\`src/lib/nebulaBg.js\`（preset 0-3 + ?nebula-tune=1 调参面板，reduced-motion 只渲一帧、页签隐藏暂停、卸载时 loseContext）+ gate.jsx/css 接入，未发布（进晚间清单）

*发现于 2026-11-13 门面星云背景。*

## 35. 自绘世界地图 + 飞线：投影、事件、存储各藏一坑

- **背景**：私人花园加"旅行足迹地图"（Canvas 自绘，零依赖，180 国 GeoJSON 随构建发布），点位按时间连成飞线
- **坑一：墨卡托投影下南极洲是无限带**。纬度钳制 ±85° 不能救它——南极多边形延伸到 -90°，逐点钳制会把整个多边形拉成横贯地图底部的巨大梯形。**唯一解法是整体跳过**（properties.name === 'Antarctica'），旅行地图也用不着它
- **坑二：跨 180° 经线的 ring 会拉出横贯直线**（俄罗斯/斐济）。逐点连线时检测相邻点 u 坐标跳变 >0.5 就 moveTo 断开，别 lineTo
- **坑三：React 的 onWheel 是 passive**，e.preventDefault() 直接报错、页面跟着缩放滚走。必须 addEventListener('wheel', fn, {passive:false}) 手动挂
- **坑四：zoom 上限锚定初始 scale**。写成 Math.min(v.s\\*12, v.s\\*factor) 上限会随每次滚轮复利膨胀，形同虚设；存一份 s0，钳制 [s0\\*0.7, s0\\*12]
- **附带**：IndexedDB 加新 store 必须 DB_VERSION++，onupgradeneeded 里判 contains 再建，老数据无损；动画状态（彗星游标）放 ref 不放 state，否则每次重渲染归零跳位
- **验证技巧**：CDP 测"站中站"页面要过**双重门禁**（站点 gate 的 localStorage + 花园的 sessionStorage），都注入后必须 location.reload()；canvas 多半在视口外，点击前先 scrollIntoView 再取 getBoundingClientRect，否则鼠标事件落在视口外静默失效（elementFromPoint 返回 none 就是这条）
- **成果**：\`src/components/travelmap.jsx\`（离屏陆地层 + 动画层分离，reduced-motion 静态虚线）+ \`public/data/world-countries.geo.json\`（251KB）+ idb v3 加 spots store，未发布（进晚间清单）

*发现于 2026-11-13 私人花园旅行地图。*

- **补充（种子足迹上线时踩的）**：①「地图与点位两边都是异步，谁后到谁触发」——自动对准视野最初写在地图 fetch 完成回调里，种子首次种入比 fetch 慢一步就永远不触发；改成 effect 双条件（!loading && spots.length）+ 只做一次的 ref 门闩。②聚簇点位标签会互相叠，canvas 里没有 DOM 自动避让——自绘要自己做贪心避让（量文本宽、与已画标签盒碰撞则下挪一行）。③批量种子放 localStorage 标记防止「删光后复活」，而不是靠查库判空。

## 36. 自绘地图换高德瓦片底图：投影差 0.3% 就够攒出可见偏移

- **背景**：花园旅行地图从 GeoJSON 矢量底图换成高德瓦片（webrd style=8）+ invert 滤镜暗色化，保住霓虹风又拿到真实路网/地名
- **坑一：自算墨卡托用了 85° 钳制，瓦片是 85.0511°**。MERC_MAX 取 ln(tan(45°+42.5°))≈3.133 而标准 Web 墨卡托是 π，v 坐标差 \\~0.3%——低缩放无感，z=15 时累积偏移 60px，点位全飘。接瓦片前先把自己的投影对齐标准（MERC_MAX=π，钳 ±85.0511）
- **坑二：z≤3 的高德瓦片是 179 字节占位图**（HTTP 200 但基本是空白），最小可用层级是 4。选层公式 z=ceil(log2(worldPx/256)) 后要钳下限
- **坑三：ctx.filter 的暗色化要数值化调参，别凭截图猜**。做法：独立页面加载一张瓦片，对同一区域跑多组滤镜采样 RGB（内陆 vs 海域对比），再在成品截图上用 pngjs 采样验证——「看截图猜 RGB」两次都猜偏了
- **坑四：贴图小于 \\~90px 时瓦片糊成马赛克**，不如矢量好看。阈值切换：世界全图保持 GeoJSON 霓虹矢量风（本来也是特色），放大才切瓦片——两种底图风格共存反而成了设计
- **要点**：高德 webrd 瓦片响应带 Access-Control-Allow-Origin: \\*，Image 加 crossOrigin='anonymous' 即可保持 canvas 不被污染（getImageData 探针照常用）；失败瓦片记 Set 不重试，整体失败回落矢量
- **成果**：travelmap.jsx 瓦片层（缓存 300 上限、+0.6px 遮缝、TILE_FILTER+蓝罩调色），矢量兜底双模式，未发布（进晚间清单）

*发现于 2026-11-13 旅行地图高德底图。*`,feishuUrl:"https://my.feishu.cn/docx/RjjddA17SoeZf5xcL63cZn6znjK"},{id:"fs-JxUYdJJmkouz04xale0cXDsSn9g",category:"tech",title:"AI 婚礼微电影教程（LibTV）· 实操 SOP",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：Jack Cui《被严重低估的AI婚礼微电影，2分钟能赚6000元！【附LibTV教程】》（2026-09-21） 原文：https://mp.weixin.qq.com/s/t5KihTnrtSrjfvYwuId…",body:`> 来源：Jack Cui《被严重低估的AI婚礼微电影，2分钟能赚6000元！【附LibTV教程】》（2026-09-21）  
> 原文：https://mp.weixin.qq.com/s/t5KihTnrtSrjfvYwuId20w  
> 工作流模板：https://www.liblib.tv/canvas/share?spaceId=9275651&projectId=3aa49f3dcb1943f49d0964f2dff9bae3  
> 工具：LibTV 1.5（https://www.liblib.tv/）  
> 整理：把 2 分钟微电影的省钱做法拆成可复用的四步流程。

## 一、这个生意的逻辑

- 婚礼微电影市场价：2 分钟以上收费大几千，成本可压到几百块，毛利率约 90%。
- 痛点：新人拍照已属极限，拍微电影演技尴尬；用 AI 把真人换成新婚夫妇形象即可解决。
- 门槛：全程和 Agent 对话完成，零基础可上手；视频里的人物可替换成新人自己，剧情可自定义。
- 作者一版成片（五生五世）成本约 500 元，Seedance 2.5 做主力、Wan 3.0 做补充。

## 二、四步工作流

### 第 1 步：确定剧本

工具：LibTV 1.5（角色造型、导演、编剧功能升级；角色造型可在资产内精细调五官、发型、服装）。

1. 新建画布，所有操作都在一个画布内展开。
2. 点画布下方蓝色圆形，召唤内部 Agent。
3. 对话框下方把"全能创作模式"切换为"剧本创编-原创剧本"。
4. 两步限定剧本风格：

   - **选基础模板**：剧本设定器里选"文旅非遗"题材（自带跨时代元素，适配五生五世 MV）；剧本结构选 1 集，时代背景选"多时代穿越"，核心看点选"双向救赎"，目标受众选"女频"。画风和角色先不设，等 AI 导演分镜时再补。
   - **提示词给故事背景**：
   
     > 我需要拍一版五生五世MV，情侣微电影，从现代Vlog开始，文艺氛围，两人因为一片树叶结缘，走完五世轮回。你先确认五世轮回的基本方向，给我做选择。
5. AI 会给几个方向选择——**剔除非遗部分，保留轮回爱情结构**。约 5 分钟出大纲＋剧本正文，含道具、人物小传。
6. 打磨技巧：

   - AI 直出粗糙，五世区别不突出时，给更具体设定。
   - **给参考最好用**：如让民国剧情参考《钢铁是怎样炼成的》冬妮娅与保尔柯察金，立刻得到想要的效果。
7. 台词硬伤（突然缩字、念着别扭）：直接在对话框让 Agent 改，改动处蓝字、删除处红字，可一键撤回。

**可套用的定稿剧本结构**（树叶贯穿，现代→上古→江湖→宫廷→民国→回到现代）：

\`\`\`
现代，一男一女持摄像头自拍。女子手持一片银杏叶，问男子是否记得这片叶子。男子回答，没有这片叶子，就没有两人的相遇。女子手滑，叶子脱手飞出，她追着叶子跑离镜头。
上古，女子被缚于神树作为祭品。男子杀上祭坛，割断绳索，掌心托着一片叶子伸向女子。女子牵住他的手，两人逃至河边。男子让女子先上小船，回身杀死全部追兵。男子回到岸边，小船已被水流带走。
江湖，女子是刀客，男子是剑宗弟子，两人在枫林交战，未分胜负。朝廷伏兵出现，两人背靠背突围。分别时，女子提出，男子若有一日能胜过她，便嫁给他。两人各持半片枫叶，骑马背向离开。
宫廷，公主在御花园落水，被新科状元救起。公主在宫苑堵住状元，状元自称配不上公主。公主表示，不相信状元对自己没有动心。状元绕过屏风，与公主相吻。
民国，富家小姐与青年军官在河畔相识，军官谈及自己的信仰，小姐表示相信。小姐在花园提出让父亲帮助军官，军官拒绝。部队开拔，小姐赶到车站，两人隔着车窗分别。
回到现代，女子追着叶子回到银杏树下，叶子落回她手中。
\`\`\`

### 第 2 步：分镜和角色（含换脸）

**分镜**（视频长，必须先规划每一幕，否则烧钱）：

1. 剧本加入对话框，切换"导演执导模式"。
2. 选"纪录片导演"（更遵从剧本）。
3. 提示词：

   > 你整体切分一下分镜，根据剧情文件严格切分所有分镜，尽量保证在树叶转场时切下一镜，先生成md文本，给我确认后再进行下一步，切分视频长度 15-30s 之间。
4. 确认后 Agent 在画布上创建分镜节点。

**角色与换脸**：

1. 点画布下方"角色造型室"→ 创建新角色 → 导入已有角色 → 从本地导入，上传自己的照片。
2. 新功能可 P 自己的 AI 形象（化妆、改发型、换服装、戴美瞳），自动生成三视图、表情图，避免后续崩坏。
3. 五生五世每世形象不用手动生成——确定人物资产后给提示词，Agent 自动生成：

   > 为剧本生成本集 EP001 第1集需要的参考资产。明确授权本步直接生图，请实际调用生图并保留节点；视频节点一律不要运行。请选择支持参考图一致性的图像模型（具备多图/人物参考能力的型号）画布上现有 8 张主角资产作为脸的唯一基准：生成任何新造型时，都把对应角色的现有资产作为参考图传入，面部五官、脸型、肤色必须与基准完全一致，只改变发型与服装。提示词里用 {{node_key}} 的形式引用这些参考节点。
4. 人物形象单一时，**上传参考图升级细节**。如宫廷女提示词（可仿思路，不必照抄）：

   \`\`\`
   宫廷女：宋代公主游园造型，成年女性，容貌明艳秀丽，神情温雅，举止间带着皇室女子的矜贵。乌黑长发整齐收拢，盘成饱满高髻，露出额头与清晰鬓角，髻上簪金质花钗与精巧花梳，点缀成簇的小珍珠，耳侧佩戴玲珑金玉耳坠，发饰繁而有序。身穿浅桃粉色直领对襟长褙子，衣身修长，窄直长袖，衣侧开衩，前襟自然垂落，清楚露出内层衣裙。面料采用细腻花罗，通身隐现缠枝牡丹与山茶花纹，领缘、前襟、袖口和开衩处镶玫瑰粉色印金花边，细密金色纹样随光浮现。内穿粉白色抹胸与轻薄绢衫，下搭淡藕粉色围裹长裙，裙腰以绢带系束于腰际，藏在褙子之内，裙幅交叠，形成自然垂直的褶纹，裙长及地。裙面点缀疏密有致的穿枝花鸟暗纹，行走时从敞开的衣襟间显露。外衣保持舒展的直身轮廓，以精美织物、印金花边与金珠首饰体现身份。
   \`\`\`

### 第 3 步：生成视频

- **不要批量运行节点**，否则前后视频对不上、信息断裂。
- 一个一个生成，截每个视频的尾帧图生成下一个：

  > 截图第一个视频的最后一帧，作为首帧，根据原来的节点规划第二个视频，绑上人物和场景图片，seedance 2.5
- 模型选择：预算足、要求高用 Seedance 2.5（对真实人物精控到位）；省钱用 Wan 3.0。
- **中段出错的补救技巧**（前后都好、只有中间坏）：截取不满意片段的首帧和尾帧，让 Agent 补这一段，不用重新抽卡：

  > 请以@图片1为首帧，@图片2为尾帧，生成 5s 的视频，内容是：xxxxxx
- 最后进剪辑软件简单拼接即可。

### 第 4 步：交付

- 整套流程与 Agent 对话搞定，几百块成本做出可用于婚礼 MV、纪念日礼物的微电影。

## 三、可迁移的方法论（重点）

这套流程的价值不在"婚礼"本身，而在**用 Agent 做长视频的通用套路**：

1. **先剧本后分镜**：剧本定死再切镜，且强制"转场处切镜"，减少返工。
2. **给参考 > 纯描述**：无论剧情（参考名著桥段）还是人物（上传参考图），给参考比对空描述有效得多。
3. **锁脸基准资产**：把人物资产作为"脸的唯一基准"，每次生成都作参考图传入，保证一致性。
4. **尾帧接力**：长视频逐段生成、用上一段尾帧当下一段首帧，是避免信息断裂的关键。
5. **局部重生成**：坏一段只补一段（首尾帧夹逼），不重抽整条。
6. **成本可控组合**：主力模型保质量＋便宜模型做补充，把成本压到可接受区间。

## 四、相关链接

- LibTV：https://www.liblib.tv/
- 作者工作流模板：https://www.liblib.tv/canvas/share?spaceId=9275651&projectId=3aa49f3dcb1943f49d0964f2dff9bae3
- 原文：https://mp.weixin.qq.com/s/t5KihTnrtSrjfvYwuId20w`,feishuUrl:"https://my.feishu.cn/docx/JxUYdJJmkouz04xale0cXDsSn9g"},{id:"fs-AaRedDVq0ot1t7xM0VJcprkRnZg",category:"tech",title:"Vue3 动效组件库 10 个（收藏单 · 按用途分组）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：小4子《Vue3 生态：10 个最强大的动效组件库！》（前端开发爱好者，2025-05-12） 原文：https://mp.weixin.qq.com/s/ycxN1x77RVSxMNH0edkB4g 整理：按实际…",body:`> 来源：小4子《Vue3 生态：10 个最强大的动效组件库！》（前端开发爱好者，2025-05-12）  
> 原文：https://mp.weixin.qq.com/s/ycxN1x77RVSxMNH0edkB4g  
> 整理：按实际用途重新分组，方便按需取用（原文本是十个平铺）。

## 为什么记这篇

\`animate.js\` / \`animate.css\` 只能做常规动画，想做惊艳效果得靠专门的库。这份清单覆盖了从 2D 补间、Vue 专用组件、灵感素材到 3D 引擎的完整光谱，正好补上「Web 动画之旅」的工具选型这块。

## 一、通用动画引擎（框架无关，最该先掌握）

| 库 | 定位 | 官网 | GitHub |
|-|-|-|-|
| **GSAP** | 动画界"老大哥"/瑞士军刀，能对任意 HTML 元素和 JS 对象做动画，性能强、跨浏览器稳；抛物线、弧形、缓动、弹性等复杂动画都行 | [https://gsap.com/](https://gsap.com/) | [https://github.com/greensock/GSAP](https://github.com/greensock/GSAP) |
| **Anime.js** | 轻量易上手，融合 CSS 与 JS 动画，多元素协同也简洁 | [https://animejs.com/](https://animejs.com/) | [https://github.com/juliangarnier/anime](https://github.com/juliangarnier/anime) |
| **Tween.js** | 轻量补间库，把对象属性从一态平滑过渡到另一态（位置/大小/透明度），适合基础动画 | [https://tweenjs.github.io/tween.js/docs/user_guide.html](https://tweenjs.github.io/tween.js/docs/user_guide.html) | [https://github.com/tweenjs/tween.js](https://github.com/tweenjs/tween.js) |

## 二、Vue3 专用（直接进项目）

| 库 | 定位 | 官网 | GitHub |
|-|-|-|-|
| **Inspira UI** | 专为 Vue3 设计，示例 100+；炫酷背景、粒子特效、按钮交互，无需额外引库；高度可自定义，兼容 Vue3 / Nuxt.js | [https://inspira-ui.com/](https://inspira-ui.com/) | [https://github.com/unovue/inspira-ui](https://github.com/unovue/inspira-ui) |
| **Motion Vue** | 基于 Framer Motion 为 Vue3 打造，把 React 生态的优秀动画能力搬过来，做视觉冲击力强的界面 | [https://motion.unovue.com/](https://motion.unovue.com/) | [https://github.com/motiondivision/motion-vue](https://github.com/motiondivision/motion-vue) |

## 三、灵感 / 素材 / 模板（抄作业用）

| 库 | 定位 | 官网 | GitHub |
|-|-|-|-|
| **Uiverse.io** | 协作式 UI 组件与动画"梦工厂"，可设计、原型、分享；像搭积木一样拼组件加动画 | [https://uiverse.io/](https://uiverse.io/) | [https://github.com/uiverse-io](https://github.com/uiverse-io) |
| **NavNav+** | 1000+ UI 组件模板平台，可看源码和实时效果；动效按钮、登录页、表格、下拉框、加载动效、导航等 | [https://thuvien.org/navnav/](https://thuvien.org/navnav/) | — |
| **Color4BG** | 专攻颜色动画，RGB/HSL/HEX 间平滑过渡与渐变，给页面增添灵动 | [https://color4bg.com](https://color4bg.com) | — |

## 四、3D 动效引擎（进阶）

| 库 | 定位 | 官网 | GitHub |
|-|-|-|-|
| **Galacean Engine** | 蚂蚁开源的 Web 3D 实时渲染引擎，支持 3D 模型/相机/灯光动画、关键帧动画、程序化动画、动画混合 | [https://galacean.antgroup.com/engine/](https://galacean.antgroup.com/engine/) | [https://github.com/galacean/engine](https://github.com/galacean/engine) |
| **TresJS** | three.js 的 Vue3 扩展，让在 Vue3 里做 3D 动画更简单高效（模型/相机/灯光动画） | [https://docs.tresjs.org](https://docs.tresjs.org) | [https://github.com/tresjs/tres](https://github.com/tresjs/tres) |

## 五、选型建议（按你的场景）

- **做微前端子应用/后台的常规交互动效** → Tween.js（轻）或 GSAP（复杂）。
- \\*\\* Vue3 组件库里封装动效组件\\*\\* → Inspira UI / Motion Vue，风格与 Vue3 一致，接入成本低。
- **找灵感、快速抄一个惊艳效果** → Uiverse.io / NavNav+，直接看源码。
- **页面背景/氛围** → Color4BG。
- **上 3D（未来产品页、可视化）** → TresJS（Vue3 亲和）优先，Galacean 适合重 3D 渲染。

> 注：这份是 2025-05 的文章，链接与版本以官网当前为准；用到某个再去验证可用性。`,feishuUrl:"https://my.feishu.cn/docx/AaRedDVq0ot1t7xM0VJcprkRnZg"},{id:"fs-TmIqdJrK7oDAZAxotHGcmmmAnjd",category:"tech",title:"Vue3 + Three.js 现代 Web 3D 编辑器（Astral3DEditor）· 项目卡片",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 基于 Vue3 + Three.js 的免费开源三维可视化孪生场景编辑器，主打数字孪生 / 虚拟仿真，能快速搭建 3D 可视化 Demo。 项目信息 源码：https://github.com/mlt131220…",body:`## 一句话

基于 Vue3 + Three.js 的免费开源三维可视化孪生场景编辑器，主打数字孪生 / 虚拟仿真，能快速搭建 3D 可视化 Demo。

## 项目信息

- 源码：https://github.com/mlt131220/Astral3DEditor
- 在线预览：https://editor.astraljs.com/#/
- 技术栈：Vue3 + Three.js（主体 TypeScript，部分 JavaScript）
- 授权：Apache-2.0 —— 个人学习、二次开发、非商业用途免费；**商业用途需获得作者授权**（不是无条件商用）

## 特色功能

### 模型与格式

- 多格式支持：30+ 模型格式（GLTF / OBJ / FBX / GLB 等通用格式，RVT / IFC 等专业 BIM 格式）
- BIM 模型轻量化展示（RVT / IFC）
- CAD 图纸解析（DWG / DXF），实现 2D 与 3D 结合
- 场景分包存储与加载，优化大型场景加载体验

### 扩展与运行时

- 插件系统：扩展编辑器功能
- 脚本运行时：在场景中运行自定义脚本
- 粒子系统：特效与自然现象模拟
- 天气系统：模拟不同天气条件下的场景效果

### 协作与存储

- WebSocket 多人实时协作编辑
- 云存储集成（又拍云 USS 等）

## 快速启动

环境：Node.js ≥ 18.x，包管理器 Yarn

\`\`\`
git clone https://github.com/mlt131220/Astral3DEditor.git
cd Astral3DEditor
yarn install
yarn run dev
\`\`\`

## 开源规划（作者路线图）

- 物理引擎支持：增强交互体验和模拟能力
- WebGPU 支持：提升渲染性能
- 数据组件：通过 API / WebSocket 实现数据集成
- 低代码数据大屏：简化可视化应用开发

## 适用场景

数字孪生、虚拟仿真、智慧城市、建筑 / 规划 / 工程可视化、工业仿真——需要快速出 3D 可视化 Demo 的场景。

## 为什么值得收

- 开箱即用的「编辑器」形态，省去从零搭 Three.js 场景的成本，适合直接做原型。
- BIM 轻量化 + CAD 解析是稀缺能力，一般 3D 引擎不带，这是它最差异化的一块。
- 多人协作 + 插件 / 脚本运行时，具备二次开发成团队工具的底子。
- 与「Web 动画之旅」的 3D 方向（TresJS / Galacean）是同一技术脉络：那些是库，这个是成品编辑器，可以拿来对照学习或直接产出。


来源：

- 公众号「初识Threejs」《功能强大！基于 Vue3 + Three.js 的现代 Web 3D 编辑器（开源）》，2025-04-25
- 公众号「攻城师不浪」《又一个炸裂的开源！基于Three+Vue3的三维低代码场景编辑器，还支持BIM+CAD，绝了！》，2025-04-09`,feishuUrl:"https://my.feishu.cn/docx/TmIqdJrK7oDAZAxotHGcmmmAnjd"},{id:"fs-DImJdUrMnosPggxjOUJcnUTCnqg",category:"tech",title:"ChatGPT 打字机效果三种实现方式 · SSE 流式实战笔记",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 做 AI 对话产品时，前端要复刻 ChatGPT 那种「字一个个蹦出来」的效果。本质是把后端流式返回的数据，逐字渲染到页面上。本文给出三种由浅入深的方案，推荐第三种。 技术栈 前端 React + Tailwin…",body:`## 一句话

做 AI 对话产品时，前端要复刻 ChatGPT 那种「字一个个蹦出来」的效果。本质是把后端流式返回的数据，逐字渲染到页面上。本文给出三种由浅入深的方案，推荐第三种。

## 技术栈

- 前端 React + Tailwindcss
- 服务端 Express（模拟 SSE 接口）
- 辅助库：\`@microsoft/fetch-event-source\`、\`alova.js\`
- 服务端用 SSE（Server-Sent Events）协议推流

## 服务端准备：一个 Express 模拟 SSE 接口

所有方案共用一个后端。要点：

- 响应头 \`Content-Type: text/event-stream\` + \`Connection: keep-alive\` + \`Cache-Control: no-cache\`
- 用定时器逐字 \`res.write\`，模拟大模型返回；约定三种事件：\`start\` / \`message\` / \`done\`
- 客户端 \`close\` 时 \`clearInterval\`；同时服务端在发完后主动 \`res.end()\`（纯靠前端 close 不可靠）

两个关键注意（后面踩坑会呼应）：

- 浏览器端 SSE 必须主动触发 close 连接才断；服务端主动断会触发浏览器 \`error\` 事件，前端要处理
- 服务端不能完全依赖前端 close，要做主动关闭逻辑，避免连接堆积压垮服务器

## 三种方案对比

| 方案 | 做法 | 优点 | 缺点 | 适用 |
|-|-|-|-|-|
| ① 普通请求 + 前端模拟 | fetch 等 SSE 整体返回完，再拿定时器逐字打印 | 最简单，无需理解 SSE | 等全部数据到齐才开始显示，不是真流式；首字延迟高 | 快速 Demo、对实时性无要求 |
| ② 原生 EventSource / alova.js | 浏览器 \`EventSource\` 对象直接收流；alova 做上层封装 | 真正流式，逐字到达；alova 省去底层处理 | \`EventSource\` 只支持 GET、不能自定义 header；断线重连等行为黑盒 | 标准的 SSE 场景 |
| ③ fetch + ReadableStream（推荐） | \`fetchEventSource\` 读流，\`onmessage\` 里逐字追加 | 真流式 + 支持 POST / 自定义 header / 精细控制 | 需要自己处理解析和错误 | 生产环境、要传鉴权和参数的真实 AI 应用 |

### 方案①核心

\`fetch\` 拿全部文本 → \`filterData\` 按 event 拼出完整字符串 → \`setInterval\` 每 200ms 吐一个字。  
关键局限：它拿到的是 SSE 连接结束后的**整体数据**，所以 \`done\` 事件不用管，本质是「假流式」。

### 方案②核心

原生：

\`\`\`javascript
const eventSource = new EventSource('http://localhost:5000/sse');
eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.event === 'done') eventSource.close();  // 收到 done 主动关
  else output += data.content;
};
eventSource.onerror = (e) => eventSource.close();
\`\`\`

alova 版：用 \`useSSE\` hook，返回 \`{ data, send, close }\`，在 \`useEffect\` 里按 event 累加，\`done\` 时 \`close()\`。

### 方案③核心（推荐）

\`\`\`javascript
fetchEventSource('http://localhost:5000/sse', {
  headers: { 'authorization': 'test sse' },   // 能带鉴权，方案②做不到
  onopen(res) { ... },
  onmessage(res) {
    const jsonData = JSON.parse(res.data);
    if (['start','message'].includes(jsonData.event)) {
      setValue(prev => prev + jsonData.content);
    }
    // done 在 fetch 场景可不做特殊处理
  },
  onerror(err) { ... }
});
\`\`\`

## 真正的精华：匀速打印控制器 MessageManager

不同大模型返回速度和内容长度不一致，直接渲染会「忽快忽慢」。作者封装了一个队列控制器，把所有到达的字放进队列，用固定频率匀速消费——这是让体验丝滑的关键，也是这篇最值得抄走的东西。

设计要点：

- \`add(str)\`：把新到的字符串拆成单字，追加进 \`messageList\` 队列
- \`start()\`：\`setInterval\` 每 \`timerDelay\`(默认100ms) 消费一个字，回调 \`onMessage\`
- \`stop()\`：设停止标志；**队列没走完不立刻停，等吐完再停**（避免话说到一半被截断）
- \`immediatelyStop()\`：清空定时器 + 队列，回调 \`onFinish\`
- 本质：生产者（流式返回）和消费者（匀速渲染）解耦，中间用队列缓冲

## 踩坑：Nginx 把流「攒着不发」

部署后发现数据不是实时显示，而是收完才一次性出来——多半是 Nginx 默认对响应做了缓冲。解决：只对 SSE 接口关掉 buffering，别影响其他接口。

\`\`\`bash
location /sse {
    proxy_pass http://localhost:5000/sse;
    proxy_buffering off;                    # 最关键的一行
    proxy_set_header Cache-Control 'no-cache';
    proxy_set_header Connection 'keep-alive';
}
\`\`\`

## 选型速记

- 做 Demo / 图快 → 方案①
- 标准 SSE、GET 就够、无鉴权 → 方案②（EventSource 或 alova）
- 生产级 AI 应用（要 POST 传参、带 token、要控制错误和重连）→ 方案③
- 想要「像人一样匀速说话」→ 无论哪种方案，都叠一层 MessageManager 队列


来源：掘金《实战案例：ChatGPT 打字机效果的三种实现方式》，hauk0101，2024-06-02  
[https://juejin.cn/post/7375152719482961954](https://juejin.cn/post/7375152719482961954)`,feishuUrl:"https://my.feishu.cn/docx/DImJdUrMnosPggxjOUJcnUTCnqg"},{id:"fs-NStHdBhE0oqjVSxTblIcW3aFn9b",category:"tech",title:"Three.js WebGPU 扫描效果（ScanEffect）· 项目卡片",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 用 WebGPU + TSL 着色器做的扫描视觉特效：深度图 + 程序遮罩 + 自定义 shader 实时动画，适合直接搬到官网做科技感 Hero 视觉。 项目信息 源码：https://github.com/d…",body:`## 一句话

用 WebGPU + TSL 着色器做的扫描视觉特效：深度图 + 程序遮罩 + 自定义 shader 实时动画，适合直接搬到官网做科技感 Hero 视觉。

## 项目信息

- 源码：https://github.com/d3adrabbit/ScanningEffectWithDepthMap
- 在线预览：https://tympanus.net/Development/ScanEffect/effect1/
- 出处：Codrops（tympanus.net）经典 Scan Effect 实验
- 技术栈：Three.js + react-three-fiber（R3F）+ WebGPU + TSL 着色器
- 来源公众号：初识Threejs，2025-04-10

## 效果原理

- 用**深度图（Depth Map）** 参与合成，让扫描带有真实的纵深/立体感，而不是平面的遮罩动画。
- **程序化网格 + 遮罩** 生成扫描纹理，配合自定义着色器实时驱动动画。
- 渲染走 WebGPU 管线，着色器用 **TSL（Three.js Shading Language）** 编写——这是 Three.js 新一代的跨平台着色方案，替代传统 GLSL 手写。

## 特色功能

- 着色器合成（shader compositing）
- 程序化网格与遮罩
- 图像 + 深度图结合

## 快速启动

\`\`\`
npm install
npm run dev
\`\`\`

## 适用场景

官网首页 / 产品页的科技感 Hero 视觉、数据大屏开场、3D 交互艺术、WebGL 作品集——需要"一眼惊艳"的视觉锚点时用。

## 为什么值得收

- **WebGPU + TSL 是 Three.js 的渲染未来**：传统 GLSL 手写正在被 TSL 取代，这个是跟着官方路线走的活案例，比看文档直观。
- **深度图这个切入点很实用**：很多扫描/透视/X 光类特效的差别就在于有没有用深度信息，这张图就是范本。
- **站在 Codrops 的肩上**：原作是业内标杆级视觉实验，源码结构干净，适合直接改参数套到自己的官网。
- 和 Astral3DEditor 路线图里的「WebGPU 支持」呼应——一个讲编辑器怎么用 WebGPU，一个讲着色器怎么用 WebGPU，正好互补。`,feishuUrl:"https://my.feishu.cn/docx/NStHdBhE0oqjVSxTblIcW3aFn9b"},{id:"fs-DM3ldAKn4osX4Pxp0YCcNzAPnDU",category:"tech",title:"kokomi.js · Three.js 效率辅助库（项目卡片）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 基于 TypeScript 的 Three.js 辅助库，通过更高层抽象封装常用功能，让 3D 场景搭得更快、代码更清晰可复用。GitHub 400+ star。 项目信息 源码：https://github.c…",body:`## 一句话

基于 TypeScript 的 Three.js 辅助库，通过更高层抽象封装常用功能，让 3D 场景搭得更快、代码更清晰可复用。GitHub 400+ star。

## 项目信息

- 源码：https://github.com/alphardex/kokomi.js
- 文档：https://kokomi-docs.netlify.app/
- 在线沙箱：https://kokomi-sandbox.netlify.app/
- 案例集：https://kokomi-js.netlify.app/examples/
- 作者：alphardex（主页 [https://alphardex.netlify.app](https://alphardex.netlify.app)；掘金专栏「某科学的three.js」）
- 名字由来：取自《原神》角色「珊瑚宫心海」Sangonomiya Kokomi
- 技术栈：TypeScript + Three.js

## 核心特性

- **模块化设计**：预封装 Box、OrbitControls、AssetManager 等组件，直接调用；继承 \`kokomi.Base\` 自定义场景逻辑
- **资源管理**：AssetManager 统一管理纹理 / 模型（GLTF）/ 字体等，异步加载，支持 \`ready\` 事件
- **易用 API**：如 \`box.spin(time)\` 旋转、\`OrbitControls\` 相机控制，降低 Three.js 学习曲线
- **TypeScript 支持**：带类型定义，现代前端环境有补全和类型检查

## 快速使用

安装（它基于 Three.js，两个都要装）：

\`\`\`
npm i kokomi.js
npm i three
\`\`\`

旋转立方体：

\`\`\`js
import * as kokomi from "kokomi.js";

class Sketch extends kokomi.Base {
  create() {
    const box = new kokomi.Box(this);
    box.addExisting();
    new kokomi.OrbitControls(this);
    this.update((time) => {
      box.spin(time);
    });
  }
}
new Sketch().create();
\`\`\`

要点：\`kokomi.Base\` 提供场景/相机/渲染器基础设置；\`update\` 每帧调用，time 由内部时钟提供。

## 加载外部资源（GLTF 模型）

\`\`\`js
const resourceList = [
  { name: "foxModel", type: "gltfModel", path: "/models/Fox/glTF/Fox.gltf" },
];

class Sketch extends kokomi.Base {
  create() {
    this.camera.position.set(6, 4, 3);
    const assetManager = new kokomi.AssetManager(this, resourceList);
    assetManager.emitter.on("ready", () => {
      const foxModel = assetManager.items.foxModel;
      foxModel.scene.scale.set(0.02, 0.02, 0.02);
      this.scene.add(foxModel.scene);
    });
    new kokomi.OrbitControls(this);
  }
}
\`\`\`

资源类型支持：texture（2D 贴图）、cubeTexture（3D 贴图）、gltfModel（模型）、font（字体）。

用 Vite 时需配置识别 gltf：

\`\`\`js
// vite.config.js
export default defineConfig({
  assetsInclude: ["**/*.gltf"],
});
\`\`\`

## 适用场景

想快速搭 Three.js 场景、又被样板代码劝退的前端；做模型展示 / Shadertoy 集成 / 渲染纹理 / 反射镜 / 无限画廊等案例；Three.js 入门到出活的效率工具。

## 为什么值得收

- **降样板代码的心智负担**：Base 类 + 预封装组件，把「建场景/相机/渲染器/循环」这套固定套路收掉，专注写场景逻辑。
- **AssetManager 是真正的高频痛点**：资源异步加载 + 统一 \`ready\` 事件，复杂场景这块最烦，它替你管了。
- **作者的案例库是宝藏**：alphardex 的 CodePen / examples 本身就是高质量的 Three.js + Shader 学习素材，库只是入口。
- 归属你的 Three.js 技术线：和 Astral3DEditor（成品编辑器）、WebGPU 扫描效果（渲染特效）互补——它是**写场景时的效率库**，三者正好覆盖工具 / 特效 / 编码三个层次。


来源：公众号「初识Threejs」《解密 kokomi.js，Three.js 的效率神器！前端卷王们偷偷在用》，作者 SuperMMM，2025-04-07`,feishuUrl:"https://my.feishu.cn/docx/DM3ldAKn4osX4Pxp0YCcNzAPnDU"},{id:"fs-QbIpdimgdop8EKxtE8Ncww5xntb",category:"tech",title:"fluid-light · Three.js 流体光影 Hero Section（实战拆解）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 「一个可受光的平面 + 多个动态点光源 + 后处理」做出高级感艺术官网首屏，鼠标滑动 + 点击切换主色，视觉冲击力强、可复用性高。老板花一万大洋的私活成品。 项目信息 在线预览：https://fluid-lig…",body:`## 一句话

「一个可受光的平面 + 多个动态点光源 + 后处理」做出高级感艺术官网首屏，鼠标滑动 + 点击切换主色，视觉冲击力强、可复用性高。老板花一万大洋的私活成品。

## 项目信息

- 在线预览：https://fluid-light.vercel.app/
- Debug 调试界面：https://fluid-light.vercel.app/#debug
- 源码：https://github.com/hexianWeb/fluid-light（后处理参数在 \`src/js/world/effect.js\`）
- 作者：何贤（GitHub hexianWeb），掘金「ice 图形学社区」
- 发布：2025-03-06，掘金 1.6w 阅读
- 技术栈：Three.js + GLSL Shader + 后处理（EffectComposer）

## 前置条件

- Three.js 基础：Scene / Camera / Renderer / Geometry / Material / Mesh
- Shader 基础：GLSL 顶点着色器 + 片元着色器，及在 Three.js 中自定义着色器

## 场景构成（就两样东西）

一个**可受光照影响的平面几何体** + **数个点光源**。去掉后处理和 UI 后，本质极简。

### 1. 平面几何体 + 置换/法线贴图

用正交相机，让平面铺满整个视窗：

\`\`\`js
this.geometry = new THREE.PlaneGeometry(2 * 屏幕宽高比, 2);
\`\`\`

材质用 \`MeshPhysicalMaterial\`，关键在置换贴图（Displacement）+ 法线贴图（Normal）——贴图去 polyhaven 下，不用在意它原本作用在什么物件上：

\`\`\`js
this.material = new THREE.MeshPhysicalMaterial({
  color: '#121423',
  metalness: 0.59,
  roughness: 0.41,
  displacementMap: 置换贴图,
  displacementScale: 0.1,   // 直接给置换贴图凹凸会过强，靠这个调小
  normalMap: 法线贴图,
  normalScale: new THREE.Vector2(0.68, 0.75),
  side: THREE.FrontSide
});
this.mesh = new THREE.Mesh(this.geometry, this.material);
scene.add(this.mesh);
\`\`\`

> 卡顿提示：\`MeshStandardMaterial\` / \`MeshPhysicalMaterial\` 真实感强但性能消耗高，卡的话换轻量材质。

### 2. 多光源 + 动态强度（高级感的来源）

关键设计：**同一时间场景里存在多个点光源，强度各不同，由强度为 10 的那盏担任场景主色**。不是简单 A 色切 B 色——中心白 + 周围年轮光圈 + 逐渐扩散纯色背景，这种层次感靠多光源实现。

封装创建点光源（所有光源同步在同一位置）：

\`\`\`js
createPointLight(intensity) {
  const light = new THREE.PointLight(0xffffff, intensity, 100, Math.random() * 10);
  light.position.copy(this.lightPosition);
  return { object: light, targetColor: new THREE.Color() };
}
\`\`\`

生成多个光源并初始化颜色（colors 数组：orange/red/red/orange/lightblue/green/blue/blue）：

\`\`\`js
this.lights = [
  this.createPointLight(2), this.createPointLight(3), this.createPointLight(2.5),
  this.createPointLight(10), this.createPointLight(2), this.createPointLight(3),
];
// 逐个赋色后 add 到 scene
\`\`\`

点击时打乱颜色数组、给每盏灯设置目标色，标记开始过渡：

\`\`\`js
window.addEventListener('click', () => {
  this.colors = [...this.colors.sort(() => Math.random() - 0.5)];
  this.colorTransition = true;
  const numberLights = this.lights.length;
  for (let index = 0; index < numberLights; index++) {
    const colorIndex = Math.min(index, this.colors.length - 1);
    this.lights[index].targetColor = this.colors[colorIndex].clone();
  }
});
\`\`\`

render 里用 easing（damp）平滑过渡，每盏灯延迟递增，形成「传送带/上楼梯」式依次切换：

\`\`\`js
const baseSmooth = 0.25, smoothIncrement = 0.05;
for (let index = 0; index < numberLights; index++) {
  const smoothTime = baseSmooth + index * smoothIncrement;  // 依次延迟
  this.dampC(currentColor, targetColor, smoothTime, delta);
}
\`\`\`

全部过渡完成才置 \`colorTransition = false\`，避免每帧空转。

## 后处理（做完已达成 80%，这一步提质感）

\`EffectComposer\` 串三个 Pass：

\`\`\`js
this.composer = new EffectComposer(this.renderer);
this.composer.addPass(this.renderPass);   // 渲染场景
this.composer.addPass(this.bloomPass);    // UnrealBloomPass 辉光，亮部光晕
this.composer.addPass(this.filmPass);     // FilmPass 胶片颗粒/复古感
\`\`\`

参数看个人品味调，同款参数在源码 \`src/js/world/effect.js\`。

### 画面扭曲（画龙点睛）

用 \`ShaderPass\` 加一个初始 BaseShader（只把读缓冲区拷到写缓冲区，无效果），再在片元着色器里操纵 uv，让采样 \`tDiffuse\` 时发生扭曲：

\`\`\`glsl
vec2 uv = vUv;
uv.y += sin(uv.x * frequency + offset) * amplitude;
gl_FragColor = texture2D(tDiffuse, uv);
\`\`\`

一个 sin 波扰动 uv，就有流体般的光影扭曲——这是「流体光」名字的由来。

## 可迁移的方法论（真正值钱的部分）

- **2D 平面伪造 3D 质感**：置换贴图 + 法线贴图铺在正交相机的满屏平面上，比建模便宜得多，Hero Section 高频套路。置换强度一定用 \`displacementScale\` 压住，别直接给。
- **多光源分层造层次**：中心 + 光圈 + 背景的层次感来自「多光源同在 + 强度动态变化」，不是单色切换；强度最大的那盏定主色。
- **传送带式颜色轮换**：打乱颜色数组 + 每盏灯递增 easing 延迟 + 全部到位才停更新，做出依次切换的节奏感。这个「错峰过渡」思路可迁移到任何多元素状态切换。
- **后处理三板斧**：Bloom（亮部辉光）→ Film（颗粒质感）→ ShaderPass（uv 扭曲），按这个顺序叠，每一步都独立可开关调参。
- **Debug 界面**：单独开 \`#debug\` 页调参数，把「调参」和「展示」分离——做视觉效果类项目的工程习惯。

## 适用场景

艺术/设计工作室官网首屏、产品发布页、任何需要「一眼高级感」的 Hero Section；想学 Three.js 后处理 + Shader uv 扭曲的实战案例。

## 相关资源

- ice 图形学社区：https://opensource.icegl.cn （国内 Web 图形学知识库）
- Tresjs（Vue 版 Three.js）：https://tresjs.org/
- 作者往期 Hero Section 系列：Trae 篇 \`juejin.cn/post/7472650702340046886\`、2024 篇 \`juejin.cn/post/7415504438922592294\`


来源：掘金《老板花一万大洋让我写的艺术工作室官网？！ HeroSection 再度来袭！(Three.js)》，作者何贤，2025-03-06`,feishuUrl:"https://my.feishu.cn/docx/QbIpdimgdop8EKxtE8Ncww5xntb"},{id:"fs-MeNkdmx5aoloRfxoaM3cmV6Wnrd",category:"tech",title:"Trae + 地图 Hero Section · GLSL Shader 入门（attribute/varying/uniform）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 何贤 Hero Section 专栏的入门篇：用 Trae（AI IDE）辅助，从零搭一个「地球地图 + 滚动 + 渐变光圈」首屏，真正有价值的是把 GLSL 的 attribute / varying / un…",body:`## 一句话

何贤 Hero Section 专栏的入门篇：用 Trae（AI IDE）辅助，从零搭一个「地球地图 + 滚动 + 渐变光圈」首屏，真正有价值的是把 GLSL 的 attribute / varying / uniform 三种数据传递方式讲透了。是 fluid-light（进阶实战）的前置篇。

## 项目信息

- 在线预览：https://earth-map-hero-section.vercel.app/#debug
- 作者：何贤（同 fluid-light 作者），掘金「ice 图形学社区」
- 发布：2025-02-18，掘金 9807 阅读，24 分钟长文
- 工具：Trae（Builder / Chat 模式，基于 Claude-3.5-Sonnet）+ Three.js + GLSL
- 定位：Three.js / Shader 微进阶，只需对 Three.js 有大概了解，Shader 入门级

## 系列位置（学习路径）

1. **本篇（入门）**：Shader 三要素概念 + 贴图滚动 + 透明度渐变
2. fluid-light（进阶）：多光源 + 后处理 Bloom/Film + uv 扭曲

两篇都是 Hero Section 专栏，先学本篇搞懂 Shader 数据传递，再看 fluid-light 的组合特效。

## Three.js 三要素

场景（3D 世界容器，含物体/光源/相机）+ 相机（透视 / 正交，定义视角）+ 渲染器（把场景+相机合成图像显示）。

显示平面（Trae Builder 一键生成的核心代码）：

\`\`\`js
const scene = new THREE.Scene();
const aspect = window.innerWidth / window.innerHeight;
const camera = new THREE.PerspectiveCamera(35, aspect, 0.1, 100);
camera.position.z = 3;
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
const geometry = new THREE.PlaneGeometry(2 * aspect, 2);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, side: THREE.DoubleSide });
const plane = new THREE.Mesh(geometry, material);
scene.add(plane);
function animate() { requestAnimationFrame(animate); renderer.render(scene, camera); }
animate();
// resize 时更新 camera.aspect + plane.geometry 保持比例
\`\`\`

## 纹理贴图

Three.js 不能直接用图片，要 \`TextureLoader\` 加载成 Texture 实例：

\`\`\`js
const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load('./MapChart.png');
const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
\`\`\`

地图像素图用 Map Editor（或 Pixel Map Generator）生成——调好左侧 panel 参数、用像素图生成功能导出。用 MeshBasicMaterial 贴上图后「跟 CSS 没区别」，所以引出 ShaderMaterial。

## 核心：GLSL Shader 三要素（这篇最值钱的部分）

### 两种 Shader

- **顶点着色器 Vertex Shader**：定位几何体的顶点，代码作用于**每一个顶点**（成千上万顶点都执行同一段）。
- **片元着色器 Fragment Shader**：处理每个可见片段（像素）的颜色，代码作用于**每一个可见片段**。

\`geometry.attributes\` 有三个属性：\`uv\`、\`position\`、\`normal\`（Float32BufferAttribute，itemSize 决定几个一组）。**UV 坐标系原点在 WebGL 是左下角**（和传统 2D 不同）。用 \`wireframe:true\` + \`AxesHelper(2)\` 可直观看到顶点。

### 数据传递的三种方式（重点）

| 方式 | 作用 | 位置 | 特点 |
|-|-|-|-|
| **attribute** | 逐顶点数据（position/uv/normal） | 仅顶点着色器可用 | 只读，不能直接改；要改得用新容器接收 |
| **varying** | 顶点着色器 → 片元着色器传值 | 两边都声明 | **值在顶点间插值**，所以能产生渐变 |
| **uniform** | 外部传入的全局数据 | 顶点+片元共享 | 所有顶点/片元上都恒定不变 |

关键点：\`uv\` 是 attribute，只能在顶点着色器用——直接在 fragment 里用会报错（"uv 未声明 + 构造参数不足"）。正确做法是在顶点着色器里 \`vUv = uv;\`，再用 varying 传到片元着色器。

\`\`\`js
const vertexShader = \`
  varying vec2 vUv;
  void main() {
    vUv = uv;                       // attribute → varying
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
\`;
const fragmentShader = \`
  uniform sampler2D uTexture;
  varying vec2 vUv;
  void main() {
    gl_FragColor = texture2D(uTexture, vUv);  // UV 映射贴图
  }
\`;
\`\`\`

### 向量类型速查

- vec2：2D 坐标（x/y），可 \`.xy\` swizzle
- vec3：3D 坐标（x/y/z）或颜色（r/g/b），可由 vec2 构造
- vec4：4D（x/y/z/w），gl_FragColor 就是 vec4 = RGBA，每分量 0.0\\~1.0

### uniform 配色实战（克莱因蓝）

\`\`\`js
const material = new THREE.ShaderMaterial({
  vertexShader, fragmentShader,
  uniforms: {
    uColor: { value: new THREE.Vector3(0.0, 0.18, 0.65) },  // 克莱因蓝
    uPosition: { value: new THREE.Vector3(1, 0, 0) }
  }
});
\`\`\`

## 应用：滚动 + 渐变（收尾两步）

1. 地图随时间右移（\`uTime\` 累加到 uv.x）
2. 底部中央向外渐变光圈（\`vUv.y\` 控制透明度）

\`\`\`js
const fragmentShader = \`
  uniform sampler2D uTexture;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec2 scrolledUv = vec2(vUv.x + uTime, vUv.y);
    vec4 texColor = texture2D(uTexture, scrolledUv);
    float alpha = 1.0 - vUv.y;   // 底部(1)→顶部(0) 透明度
    gl_FragColor = vec4(texColor.rgb, texColor.a * alpha);
  }
\`;
const shaderMaterial = new THREE.ShaderMaterial({
  uniforms: { uTexture: { value: texture }, uTime: { value: 0 } },
  vertexShader, fragmentShader,
  transparent: true   // 用透明逻辑必须开这个
});
\`\`\`

> varying 的 \`vUv.y\` 会在片元间自动插值，从 0 到 1 连续变化，所以透明度才是平滑渐变而非硬边——这就是 varying 插值的实际用途。

## Trae 的用法（工具层，可迁移）

- **Builder 模式**：给初学者/基建懒人一键生成——主动读项目文件、拆任务、建改文件、跑终端命令、分析运行结果。建场景样板代码这种活直接交给它。
- **Chat 模式（侧边 + 代码内嵌）**：编码中随时唤起内嵌对话，不用来回切 IDE 和 Agent，不打断思路。让它把 MeshBasicMaterial 改成 ShaderMaterial、让贴图滚动/加渐变，直接给代码。
- **传截图分析报错**：把报错截图上传，Trae 直接返回原因——懒人调试法。
- 免费（征文期），对标 Cursor 的付费。

## 可迁移的方法论

- **Shader 三要素是理解 GLSL 的钥匙**：attribute（逐顶点、只读、仅顶点）、varying（传值且插值→渐变）、uniform（全局恒定、外部传入）。搞懂这三个，绝大多数 Shader 代码都能读懂。
- **varying 插值 = 渐变的来源**：想要颜色/透明度平滑过渡，就用 varying 把一个随位置变化的值从顶点传到片元。
- **透明效果三件套**：\`gl_FragColor.a\` 动态赋值 + \`transparent: true\` + 用 uv 做权重。
- **AI IDE 的正确用法**：样板代码交给 Builder，概念理解和改代码交给内嵌 Chat，报错截图直接丢给它——把「写代码」和「学原理」分开，AI 省时间，原理自己懂。

## 适用场景

Three.js / GLSL 入门者搞懂 Shader 数据流；做地图滚动 / 渐变遮罩 / 视觉遮罩类 Hero Section；想了解 AI IDE（Trae/Cursor）如何辅助前端 3D 开发。

## 相关

- 同专栏进阶篇：fluid-light 流体光影 Hero Section（本库另有笔记）
- ice 图形学社区：https://opensource.icegl.cn
- 作者往期：2024 篇 \`juejin.cn/post/7415504438922592294\`


来源：掘金《2025 年了，我不允许有前端不会用 Trae 让页面 Hero Section 变得高级！！！(Threejs)》，作者何贤，2025-02-18`,feishuUrl:"https://my.feishu.cn/docx/MeNkdmx5aoloRfxoaM3cmV6Wnrd"},{id:"fs-QCWpdkDMLo9xfYxAQAScC81mnub",category:"tech",title:"Tripo AI 图生3D + 3D 打印手办 · 工具实践卡片",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 用 Tripo AI 图生3D 把图片变成精细 3D 模型（还能自动绑骨骼），再丢进 3D 打印机打成实体手办。卡点从来不是打印，而是建模——AI 3D 把建模成本打下来了。 核心工具 Tripo AI**：ht…",body:`## 一句话

用 Tripo AI 图生3D 把图片变成精细 3D 模型（还能自动绑骨骼），再丢进 3D 打印机打成实体手办。卡点从来不是打印，而是建模——AI 3D 把建模成本打下来了。

## 核心工具

- **Tripo AI**：https://www.tripo3d.ai/ （作者心中目前最好的 AI 3D 平台，2.0 模型精度大幅提升）
- Printer：作者用拓竹 A1（FDM 机型）；没有打印机可淘宝代打，很便宜
- 来源：公众号「数字生命卡兹克」《我用AI 3D，终于实现了我的手办自由。》，2024-10-24

## 工作流（两步：建模 → 打印）

### 1. AI 建模（Tripo）

- 传图 →「图生3D」→ 点生成，不到 1 分钟出模型（文生3D 也行）
- 网页直接预览、转动查看；胳膊等局部偶有小错位，重 roll 即可
- **关键优势：重 roll 免费**——不像很多 AI 视频产品钱 roll 完了还没好片段，Tripo 让你 roll 到满意为止（作者 roll 1 次就完美）
- 不要模型只要数字资产的话：贴图都备好，**甚至能自动绑骨骼**——生成 Q 版索隆，点「骨骼绑定」，30秒\\~1分钟自动绑完，能走能跑，做角色动画/模型很有用
- 白模查看：取消材质显示，看结构光滑度

### 2. 3D 打印（两派路线）

| 方式 | 原理 | 优点 | 缺点 | 适合 |
|-|-|-|-|-|
| **光固化** | 紫外光照射光敏树脂，一层层固化 | 表面光滑、细节精细 | 机器+材料贵 | 小巧复杂、高精度手办原型 |
| **FDM**（熔融沉积） | 塑料丝（PLA/PETG）加热成液态逐层堆叠，像奶油裱花 | 速度更快、材料环保便宜 | 层纹明显、表面不够光滑 | 平民/常见，作者用拓竹 A1 |

- Tripo 生成的模型可直接选打印软件格式，下载拖进打印软件
- 站不稳就加脚垫 + 自动加支撑（否则悬空处打不上）
- **单色白模 + 丙烯马克笔上色**是性价比最优解：AI 3D 模型是一体的，软件里手动分色麻烦，多色打印时间从 2 小时飙到十几小时，不值当
- 出门前点开始打印，回家即成型，再花会儿涂色完工

## 真正的洞见（这篇值钱的地方）

- **3D 打印早不新鲜，卡点是建模成本**：不是耗材贵，是人力成本——以前手工建模一个复杂模型要几小时甚至更久，现在 AI 图生3D 一分钟出白模。并不是打印不行，是建模太贵，AI 把这个瓶颈解掉了。
- **AI 3D 的意义是「想象力具象化」**：作者小时候想自己设计桌游棋子，如今有人用 Tripo + 3D 打印做出了整套桌游（sonyx.eth、克罗地亚 16 岁小哥）——"当无形化为有形，棋子宛如魔法出现在面前"。
- **AI 一小步，想象力一大步**：工具的价值不在炫技，在于把过去只有专业建模师能做的事，交给普通人。

## 适用场景

想做手办/桌游棋子/原创 IP 实体化的人；需要快速出 3D 模型做角色动画的（自动绑骨骼）；AI 3D 工具链的入门参考。

## 相关

- 归入「AI 产品实践」知识线——和 AI 婚礼微电影（LibTV）、SSE 打字机实践并列，都是 AI 工具落地到具体场景的案例。`,feishuUrl:"https://my.feishu.cn/docx/QCWpdkDMLo9xfYxAQAScC81mnub"},{id:"fs-QXr6dlZVko3TKaxqvdEcdPoenNb",category:"tech",title:"即创 · AI 数字人创作平台实操（工具卡片）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 字节巨量引擎旗下、完全免费的 AI 数字人成片平台，输入脚本→选数字人→配音→一键出口播视频。这篇的价值主要在「注册登录踩坑」和「成片 SOP」。 基本信息 网址：https://aic.oceanengine.…",body:`## 一句话

字节巨量引擎旗下、完全免费的 AI 数字人成片平台，输入脚本→选数字人→配音→一键出口播视频。这篇的价值主要在「注册登录踩坑」和「成片 SOP」。

## 基本信息

- 网址：https://aic.oceanengine.com （巨量引擎旗下）
- 平台：**只有网页版，没有手机 app**，电脑浏览器使用最方便
- 费用：完全免费
- 来源：公众号「AIGC共学社」《完全免费的AI数字人创作平台…保姆级详细教程》，作者顾晓薇，2024-10-21

## 注册登录（最容易卡住的地方）

1. 打开首页 → 新用户点「注册」
2. 手机号（或邮箱）→ 滑动验证 → 收验证码 → 点注册
3. **绑定组织这一步最让人懵**：新用户没有组织，直接点「创建组织」，名称随便写（4-30 字，不含敏感词即可）
4. 创建后进入「巨量引擎」工作台 → **鼠标移到右上角展开服务栏 →「我的服务」里找到「即创」**（入口藏得深，很多人找不到）
5. 点「即创」→ 巨量引擎账号登录 → 勾选协议、同意登录
6. 首次进入有说明弹框 →「立即体验」→ 进创作页

## 数字人成片 SOP

进入创作页 → 左侧导航或中间图片导航点「**数字人成片**」：

1. **脚本字幕**：左侧「脚本字幕」输入文案，单框 600 字、可加 5 个、共 3000 字

   - 建议关掉右上角「显示字幕」，字幕留到后期剪辑工具加
   - 不打算二次剪辑才用这里，选个字幕样式即可
2. **数字人形象**：左侧「数字人」，上百款可选

   - 实景数字人**不能换背景**；非实景**可换背景**
   - 背景：系统自带很多，也可自己上传，或用「AI 生成」（一次出 3 个，不满意重生成）
3. **配音**：系统提供大量语音（男女老少），选中点右侧试听，可调语速
4. **前贴/后贴 + 背景音乐 + 花字**：这几项**建议在剪映等剪辑工具里做**，别用平台自带
5. 点右下角「立即生成」→ 查看视频 → 满意就下载

   - 想在即创内二次剪辑：点生成结果下方「编辑」进编辑页加 BGM 等，会重新生成口播视频

## 可迁移的要点

- **免费数字人口播的完整链路**：脚本→形象→背景→配音→生成，适合做知识口播、带货、课程讲解类视频的批量生产。
- **平台取舍经验**：字幕/BGM/花字放剪映做二次剪辑，比在平台内做更灵活——把「生成」和「精修」分工。
- **注册坑点**：绑组织 + 工作台里找入口，是这类大厂工具（巨量引擎系）的典型门槛，预先知道能省很多时间。

## 关联

归入「AI 产品实践」线——和 AI 婚礼微电影（LibTV）、Tripo AI 3D 并列，都是 AI 工具落地到具体创作场景的案例。`,feishuUrl:"https://my.feishu.cn/docx/QXr6dlZVko3TKaxqvdEcdPoenNb"},{id:"fs-ZVGmdF5X4ofMWaxA5A0cB1iznLd",category:"tech",title:"three-cesium-examples 开源案例库｜Three.js / Cesium.js 案例合集",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：公众号「初识Threejs」《太全面了！开源的 Three.js 各种案例》，作者 SuperMMM，2024-09-07。 定位：原生 Three.js 与 Cesium.js 的开源案例合集，持续更新，只做开源…",body:`来源：公众号「初识Threejs」《太全面了！开源的 Three.js 各种案例》，作者 SuperMMM，2024-09-07。

定位：原生 Three.js 与 Cesium.js 的开源案例合集，持续更新，只做开源。

## 案例覆盖

- 几十款着色器
- 粒子效果及多种应用场景
- 轮廓光等后期处理效果
- 不同格式模型加载
- 小米 SU7 等高级案例
- 其他持续更新的效果案例

## 资源链接

- 源码：https://github.com/z2586300277/three-cesium-examples
- 在线预览（GitHub Pages）：https://z2586300277.github.io/three-cesium-examples
- 在线预览（Vercel）：https://three-cesium-examples.vercel.app/#/example

## 可提炼的知识点

1. 案例库本身就是学习路线：按“着色器 → 粒子 → 后处理 → 模型加载 → 高级案例”的顺序看，能覆盖 Three.js 的主干能力。
2. 同时收录 Three.js 与 Cesium.js，适合对比普通 WebGL 场景与地理空间场景的差异。
3. 双在线预览（GitHub Pages + Vercel）可作为个人项目展示的部署参考。
4. 每个案例最好沉淀成独立卡片：效果截图、核心 API、源码路径、可复用片段，后续可挑适合的内容做个人站点 demo。`,feishuUrl:"https://my.feishu.cn/docx/ZVGmdF5X4ofMWaxA5A0cB1iznLd"},{id:"fs-I5yod1kiFo2dTHxxQT4ctVWNn2R",category:"tech",title:"Three.js 多屏幕同步展示｜数字人场景实战",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源（同项目两篇合并）： 公众号「前端设计大神 / AI for Frontend」《threejs实现数字人同步在多屏幕展示效果》，2023-12-07。 公众号「魔术师卡颂」《谈谈外网刷屏的量子纠缠效果》，卡颂，20…",body:`来源（同项目两篇合并）：

- 公众号「前端设计大神 / AI for Frontend」《threejs实现数字人同步在多屏幕展示效果》，2023-12-07。
- 公众号「魔术师卡颂」《谈谈外网刷屏的量子纠缠效果》，卡颂，2023-11-23。（原理补充）

原效果作者：@*nonfigurativ*（艺术家、程序员）。

定位：把同一个 3D 场景同步展示到多台机器 / 大屏或多个浏览器窗口；中控设备或任一页面状态变化，其他画面实时跟随。文章里把这个效果称为“量子纠缠”。

## 场景与效果

- 多台大屏打开浏览器窗口，每台输入 URL + 机器位置参数。
- 示例中两台屏幕拼成 2560 × 960 的大画面。
- 中控设备调整相机角度、物体数量，其他机器跟随变化。
- 作者背景：数字人项目，支持嘴形同步、骨骼绑定、3D 场景切换、定制数字人、语音克隆、接入大模型、自训练，可用于直播、灯箱等场景。

## 实现方法一：服务端中控 + setViewOffset

URL 参数示例（机器 ABC 为服务端，机器 DEF 为客户端）：

\`\`\`text
http:///games//sync2d.html?settings={shared:{fillWidth:2560,fullHeight:960},left:0,top:0,server:true}
http:///games//sync2d.html?settings={shared:{fillWidth:2560,fullHeight:960},left:1280,top:0,server:false}
\`\`\`

核心机制：

1. 第一台机器作为服务器 / 中控，控制其他机器。
2. 每台机器都绘制完整场景，但通过 Three.js 的 \`camera.setViewOffset\` 只渲染自己那部分视口。
3. 所有绘图基于统一时钟，保证各机器绘制内容匹配。
4. 服务器调整滑块后，把更新设置发送给中控，再同步给所有机器。
5. 参考源码：https://github.com/greggman/hft-syncThreeJS

## 实现方法二：localStorage + Dynamic Window Management

在多个浏览器窗口里同步 Three.js 场景，不依赖服务端中控。

参考源码：

- [https://github.com/bgstaal/multipleWindow3dScene](https://github.com/bgstaal/multipleWindow3dScene)
- React 实现案例：https://github.com/ritikbanger/react-multi-window

关键代码模式：

\`\`\`javascript
function setupWindowManager() {
  windowManager = new WindowManager();
  windowManager.setWinShapeChangeCallback(updateWindowShape);
  windowManager.setWinChangeCallback(windowsUpdated);

  let metaData = { foo: "bar" };
  windowManager.init(metaData);
  windowsUpdated();
}

function windowsUpdated() {
  updateNumberOfCubes();
}

function updateWindowShape(easing = true) {
  sceneOffsetTarget = { x: -window.screenX, y: -window.screenY };
  if (!easing) sceneOffset = sceneOffsetTarget;
}
\`\`\`

窗口管理器 \`WindowManager\` 主要监听 \`localStorage\` 变化；\`localStorage\` 保存每个窗口在屏幕上的位置（相对左上角的 x / y）和宽高，变化时刷新渲染位置。

## 原理拆解：屏幕坐标系 + 跨页面通信

来自卡颂的补充分析：

### 基础概念

- 屏幕坐标系：屏幕左上角是原点。
- 窗口坐标系：页面窗口左上角是原点。
- 单屏多窗口：一个屏幕坐标系 + 多个窗口坐标系。
- 外接屏幕 / 外接 Pad：可能存在多个屏幕坐标系，需要 \`window.getScreenDetails\`，本文讨论不展开。
- 窗口左上角相对屏幕的位置：\`window.screenTop / screenLeft\`（常见也用 \`screenX / screenY\`）。
- 页面正中间画圆，圆心的窗口坐标是 \`(window.innerWidth / 2, window.innerHeight / 2)\`；换算到屏幕坐标要加上窗口偏移。

### 位置检测与通信

- 每个页面生成唯一 \`pageId\`：\`Math.random().toString(36).substring(2)\`。
- 把圆心 / 窗口信息写进 \`localStorage\`：x、y、width、height。
- 其他页面监听 \`storage\` 事件，过滤掉自己的 \`pageId\`，拿到对方圆心的屏幕坐标。
- 再把对方屏幕坐标转换为自身窗口坐标，在该坐标绘制圆 / 连接线，就会出现“下面窗口的画面出现在上面窗口内”的错觉。
- 同源跨页面通信方式还有：\`Window.postMessage\`、\`LocalStorage / SessionStorage\`、\`SharedWorker\`、\`BroadcastChannel\`、\`Cookie\`。该效果作者用的是 \`LocalStorage\`。
- 性能考虑：坐标检测和渲染放到 \`requestAnimationFrame\` 回调中执行。

\`\`\`javascript
const pageId = Math.random().toString(36).substring(2);

localStorage.setItem(
  pageId,
  JSON.stringify({
    x: window.screenX,
    y: window.screenY,
    width: window.innerWidth,
    height: window.innerHeight,
  })
);

window.addEventListener("storage", (event) => {
  if (event.key !== pageId) {
    const { x, y } = JSON.parse(event.newValue);
    // 换算到自身窗口坐标后绘制
  }
});
\`\`\`

### 复刻时还要处理

- 大量粒子（示例中用圆代替）与多窗口通信时的性能问题。
- 窗口移动时的阻尼效果。
- 当前实现基于同一个屏幕坐标系；跨屏幕需要 \`window.getScreenDetails\`。

## 重要知识点

1. 多屏同步的本质是“共享状态 + 视口切分 + 统一时钟”：每台机器画完整场景，靠 \`setViewOffset\` 取自己那块画面。
2. URL 参数可以携带屏幕总尺寸、当前窗口偏移、是否作为 server，适合做多屏装置或数字人展陈。
3. \`WindowManager\` 的两个关键回调：\`setWinShapeChangeCallback\` 跟踪窗口位置移动，\`setWinChangeCallback\` 响应窗口数量变化。
4. \`updateWindowShape\` 用 \`window.screenX / screenY\` 计算全局偏移，渲染时按 offset 移动场景；\`windowsUpdated\` 根据当前窗口数动态增删场景对象。
5. 卡颂补充：先分清屏幕坐标系与窗口坐标系，用 \`pageId + localStorage + storage 事件\` 让多个页面互相知道圆心位置，再换算到自身窗口坐标绘制。
6. 跨页面通信不只有 \`localStorage\`，还有 \`postMessage\`、\`SharedWorker\`、\`BroadcastChannel\`、\`Cookie\` 等；检测与渲染建议放进 \`requestAnimationFrame\`。
7. 这个效果适合沉淀成个人网站里的 Three.js 实验卡片，但演示时需要多窗口或多屏环境。

## 相关链接

- 前端设计大神原文：https://mp.weixin.qq.com/s/hvBFSmMnGGufRitRYcgyZw
- 魔术师卡颂原理解析：https://mp.weixin.qq.com/s/a9tbIXJ6Jd7cQj5afB5kZA
- 原文关联：https://mp.weixin.qq.com/s/uWxidIPcDcp0WMp2A-j7Hw
- window.getScreenDetails 文档：https://developer.chrome.com/zh/articles/multi-screen-window-placement/`,feishuUrl:"https://my.feishu.cn/docx/I5yod1kiFo2dTHxxQT4ctVWNn2R"},{id:"fs-HeXQdCFfqoMRDpxyC8bcbHb1nve",category:"tech",title:"动手学大模型应用开发｜知识骨架",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：图片《动手学大模型应用开发》XMind 思维导图（奇想星球平台）。 用途：作为个人知识系统的样板——先立主题骨架，再把已经知道的内容填进去；之后每学到一个新点，只建一个小“触角”节点并链接回来源卡片。 大模型简介 …",body:`来源：图片《动手学大模型应用开发》XMind 思维导图（奇想星球平台）。

用途：作为个人知识系统的样板——先立主题骨架，再把已经知道的内容填进去；之后每学到一个新点，只建一个小“触角”节点并链接回来源卡片。

## 1. 大模型简介

- 何为大模型
- 大模型特点是什么
- LangChain 是什么

## 2. 如何调用大模型 API

### 调用方式

- 调用原生 API
- 封装为 LangChain LLM
- 封装为 Fastapi

### API 种类

- GPT
- 百度文心
- 讯飞星火
- 智谱 ChatGLM

## 3. 大模型开发流程及架构

- 何为大模型开发
- 大模型应用开发的基本流程
- 基于个人知识库的问答助手

  - 项目流程简析
  - 项目架构简析
  - 架构图（图片中展示：用户层 → 应用层 → 能力层 → LLM 调用层，含 GPT / 文心 / 讯飞 / 智谱）

## 4. 数据库搭建

### 不同类型知识库文档的加载

- PDF 文档
- Markdown 文档
- MP4 视频

### 文档处理

- 分档分割
- 向量化

### 向量数据库的搭建

- 向量数据库介绍
- 构建 Chroma 向量库
- 通过向量数据库检索
- 构建检索问答链（原图被水印部分遮挡，按上下文推断）
- 构建项目知识库

## 5. Prompt 设计

### 设计原则和使用技巧

#### 1. 编写清晰、具体的指令

- 使用分隔符清晰地表示输入的不同部分
- 寻求结构化的输出
- 要求模型检查是否满足条件
- 提供少量示例

#### 2. 给模型时间去思考

- 指定完成任务所需的步骤
- 指导模型在下结论之前找出一个自己的解法

### 基于问答助手的 Prompt 构建

- 加载向量数据库
- 创建一个 LLM
- 构建 Prompt
- Prompt 效果测试
- 添加历史对话的记忆功能

## 6. 验证迭代

### 如何实现验证迭代 → 解决 Bad Case

- 构造向量数据库
- 评估直观回答的质量
- 标明知识来源，提高可信度
- 构造思维链
- 增加一个指令解析

### 评估方法

#### 人工评估的一般思路

- 量化评估
- 多维评估

#### 简单自动评估

- 构造客观题
- 计算答案相似度
- 使用大模型进行评估
- 混合评估

## 7. 前后端开发

- Gradio 简介和使用
- FastAPI 简介和使用`,feishuUrl:"https://my.feishu.cn/docx/HeXQdCFfqoMRDpxyC8bcbHb1nve"},{id:"fs-Auv0d2HT0omAt2xIkTkc9vvdnSd",category:"tech",title:"万向节锁（Gimbal Lock）的理解",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"同一个主题，两篇文章合并（2026-11-20）： 皮斯卡略夫，博客园，2016-07-10 · https://www.cnblogs.com/psklf/p/5656938.html 欧拉角万向节死锁，知乎，编辑于 …",body:`> 同一个主题，两篇文章合并（2026-11-20）：
> 
> 1. 皮斯卡略夫，博客园，2016-07-10 · [https://www.cnblogs.com/psklf/p/5656938.html](https://www.cnblogs.com/psklf/p/5656938.html)
> 2. 欧拉角万向节死锁，知乎，编辑于 2025-04-09 · [https://zhuanlan.zhihu.com/p/344050856](https://zhuanlan.zhihu.com/p/344050856)
> 
> 注：两篇对「成因」的表述看似不同，实则互补——见文末「两个视角对照」。

## 为什么要用四元数（知乎篇开篇）

四元数相比其他姿态表示的优点：

1. 解决**万向节死锁**
2. 仅需 4 个浮点数，比矩阵更轻量
3. 求逆、串联等操作比矩阵更高效

## 基础概念

- **欧拉角**：用「依次绕 X/Y/Z 三轴旋转」三次来分解一次旋转，三个角度即一组欧拉角。
- **两个坐标系**：世界坐标系 xyz（固定不动） + 刚体坐标系 XYZ（随刚体同步运动）。初始重合。
- **顺规**：如 z→Y→X 记为 zYX，加上角度即完整欧拉角 \`zYX-(ψ,θ,φ)\`。
- **Pitch / Yaw / Roll**（陀螺仪术语，等同欧拉角）：

  - 绕机身右方 X 轴 → **Pitch 俯仰**
  - 绕机头上方 Z 轴 → **Yaw 偏航**
  - 绕机头前方 Y 轴 → **Roll 横滚**

## 成因 · 视角 A（博客园：观念没对上）

观点：成因**不是欧拉角本身，也不是旋转顺序**，而是「人的思维方式」和「程序的执行逻辑」没对应。

- 人的预期：像机长一样，每次旋转都基于「旋转后的新物体坐标系」（动态欧拉角）。
- 程序实际：把三个轴的旋转矩阵按**固定顺序连乘**，始终在**世界坐标系**下计算。OpenGL 里顺序固定 x→y→z，与用户输入顺序无关。
- Lock 的产生：绕 Y 转 90° 后，物体坐标系的 X 轴与世界坐标系的 Z 轴重合 →「绕 X 转」和「绕 Z 转」等效，失去一个自由度。
- 例：操作 A（Y90→X90，实际 X90→Y90）与操作 B（Y90→Z90，实际 Y90→Z90）结果相同 —— 这就是 Gimbal Lock。

## 成因 · 视角 B（知乎：欧拉旋转定义本身 + 陀螺仪具象）

观点：死锁由**欧拉旋转定义本身**造成——围绕「旋转前的固定轴」先 Z、再 X、再 Y 的操作，与最终预期的三轴旋转**并非一对一映射**，某些情况是**多对一映射**，造成自由度缺失。

- **Gimbal（平衡环架 / 陀螺仪）**：三层互相垂直的枢纽环，使最内环物体保持旋转轴不变。三个环分别提供三个方向的旋转自由度，靠可相对转动的连接头自我调节以保持转子平衡。
- **死锁过程**：船首仰起（Pitch）90° 后，三个连接头提供的自由度只剩「俯仰」和「偏航」两个 —— 红头给俯仰、绿头给偏航、蓝头也给偏航，**滚转（桶滚）自由度丢失**。此时陀螺仪三板斧失效。
- **进动示例**：欧拉角从 (0,0,0)→(90,0,0)→(90,90,0)→(90,180,0)→(90,180,90)→(90,180,180)。X90 后是俯仰；Y 轴 0→180 变成相对自身的 Roll；Z 轴 0→180 仍是 Roll —— 三轴进动最终只对应两个轴向。
- **关键**：当 Z 轴为 90° 时，绕 X 轴进动从「俯仰」变成「偏航」；Y 轴进动同时受 Z、X 影响，结果更不唯一。X/Y 的进动结果依赖先前 Z 的进动 → 多对一映射 → 丢失一个自由度。
- 结论原文：「某些时刻，这种不确定的结果，就可能造成某个轴向自由度的丢失……在编程中很难规避死锁，所以现在更多使用四元数形式。」

## 两个视角对照（记忆点）

- 博客园强调「**观念 vs 实现**」：你以为按物体自身坐标系连续转，程序却按世界坐标系固定顺序连乘矩阵 → Y90 后 X/Z 轴重合。
- 知乎强调「**映射本身**」：欧拉角按固定轴顺序旋转，与预期三轴自由度是多对一映射 → Pitch90 后 Roll 自由度丢失。
- 本质同一件事：**三个旋转轴的依次应用，在某些角度下退化成两个独立方向，丢掉一个自由度**；解法都是转向四元数。

## 延展

- 解决思路：转向**四元数（Quaternion）**做姿态表示与旋转。
- 参考：

  - GimbalLock 万向节锁与四元数旋转 [http://www.zwqxin.com/archives/arithmetic/gimballock-and-quaternion.html](http://www.zwqxin.com/archives/arithmetic/gimballock-and-quaternion.html)
  - 万向节死锁（Gimbal Lock）问题 [https://blog.csdn.net/AndrewFan/article/details/60981437](https://blog.csdn.net/AndrewFan/article/details/60981437)`,feishuUrl:"https://my.feishu.cn/docx/Auv0d2HT0omAt2xIkTkc9vvdnSd"},{id:"fs-Z5uvd4o0ooidwKxDtaDc4Fjkn4b",category:"tech",title:"Cesium-Examples（jiawanlong）原生 Cesium 开源示例库",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：知乎专栏《2025年最新Cesium学习示例：Cesium-Examples》，2025-09-03（湖北）。 定位：GitHub 博主 jiawanlong 开源的 Cesium 示例库，突出原生、免费、单文件示…",body:`来源：知乎专栏《2025年最新Cesium学习示例：Cesium-Examples》，2025-09-03（湖北）。

定位：GitHub 博主 jiawanlong 开源的 Cesium 示例库，突出原生、免费、单文件示例，适合新手入门到中高级项目参考，持续更新（基本每天/每周新增案例）。

> 同主题另见：[[three-cesium-examples-开源案例库]]（z2586300277，Three.js + Cesium.js 合集）。两个项目不同作者、不同仓库，可对照着学。

## 优势

1. 突出原生，无任何插件、不封装。
2. 免费、无收费、无需向作者授权，可直接使用。
3. 相比 superMap、mars3d 等，全部为原生 Cesium，每个示例是单独文件。
4. 既适合新手入门，也适合中高级开发在项目里应用。
5. 持续更新，案例增长快。

## 如何试用

下载完整项目后，放到 nginx 等静态容器下即可运行。

## 资源链接

- 源码：https://github.com/jiawanlong/Cesium-Examples
- 在线示例：https://jiawanlong.github.io/Cesium-Examples/
- 低代码 Cesium 平台（Go-Cesium-View）：https://github.com/jiawanlong/Go-Cesium-View
- 博客主页：https://jiawanlong.github.io/
- 同作者 Three.js 示例库（100+ 示例）：https://github.com/jiawanlong/ThreeJs-Examples/

## 功能覆盖（14 类）

1. **综合应用**：智慧城市、台风、智慧交通、智慧物流、二三维联动、航拍、Cesium 融合 Three 等。
2. **基础功能**：坐标、坐标转换、相机、量算、事件、飞行漫游、罗盘、导航条、时间轴。
3. **影像图层**：单张图片、xyz / tms / wms / wmts 服务、天地图、高德、百度等。
4. **矢量图层**：shp、geojson、mvt、czml、动态时序图。
5. **地形**：离线地形、在线地形、地形夸张。
6. **Entity**：点、线、面、模型、海量图标、气泡窗口、gif、聚合、czml、字体图标、entity 操作。
7. **Primitive**：各种 Primitive、PrimitiveCollection、Primitive 操作。
8. **模型**：glb / gltf / 3dtiles 加载、模型事件、编辑、运动、偏移、自定义材质、customShader。
9. **空间分析**：地形开挖、可视域、淹没、缓冲、日照、方量、透视、剖面分析、单体化。
10. **视频融合**：视频融合、视频投射、二维/三维投射、贴地投射。
11. **特效**：雨雪雾、天空盒、场景出图、体积云、闪电、视锥体、雷达扫描、流动线、水波纹、动态扩散点、电子围栏。
12. **粒子效果**：火焰、水枪、爆炸、喷雾、烟。
13. **物理引擎**：车辆运动、转动（旗子）、撞击（软体）、撞击断裂体。
14. **可视化**：大数据可视化、风场、3d/二维热力图、克里金、海流、等值面图。

## 可提炼的知识点 / 待搞懂清单

1. Cesium 与 superMap、mars3d、Three.js 的定位差异：什么场景选原生 Cesium，什么场景选封装库或纯 WebGL？
2. 影像图层 xyz / tms / wms / wmts 四种服务的区别与各自适用场景。
3. Entity 与 Primitive 两套 API 的分工：什么时候用高层 Entity，什么时候下探到 Primitive 做性能优化？
4. customShader 自定义材质在 Cesium 里的写法与能力边界。
5. 空间分析（可视域/淹没/剖面等）背后的几何与地形原理。
6. Cesium 融合 Three.js（二三维联动）的实现思路。`,feishuUrl:"https://my.feishu.cn/docx/Z5uvd4o0ooidwKxDtaDc4Fjkn4b"},{id:"fs-VSOCdXTVRoSgTxxrcQBcFUUtnUA",category:"tech",title:"CSDN GIS开发专栏｜Cesium 实战资源清单",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：CSDN 博客「啊嘞嘞嘞嘞」的 GIS开发专栏，共 75 篇文章。 专栏地址：https://blog.csdn.net/weixin_40902527/category_9087796.html 定位：以 Ces…",body:`来源：CSDN 博客「啊嘞嘞嘞嘞」的 GIS开发专栏，共 75 篇文章。

专栏地址：https://blog.csdn.net/weixin_40902527/category_9087796.html

定位：以 Cesium 为主的 GIS/WebGIS 实战案例博客，涵盖 3D 特效、后处理、空间分析、视频融合、数字孪生、二三维联动、OpenLayers/PostGIS 等。按用户约定，这里只做站点级统计与分类，不逐篇做深度笔记；用到某篇时再单独沉淀卡片。

> 同主题资源：[[three-cesium-examples-开源案例库]]（z2586300277）、[[Cesium-Examples-jiawanlong-开源示例库]]（jiawanlong）。三个来源互相补充。

## 文章主题分布（75 篇归类）

### 1. Cesium 特效 / 材质 / Shader / 后处理

- 3d 特效渲染、基于 threejs 的后处理渲染、天气后处理效果
- shader 绘制旋转光锥、shadertoy 模板封装
- 自定义材质（2）动态泛光面、（3）；自定义材质线插件（支持动态生成材质）
- 动态泛光效果、模型光照 PBR 光照、建筑光效（3dtileset + 自定义着色器）
- 3dtileset 建筑物 Shader 泛光涟漪特效

### 2. 视频融合 / 投射

- 基于 3dtileset 的视频投射插件（支持动态调整角度）
- 自定义视频投放

### 3. 空间分析

- 视域分析（可视域效果）、三维空间分析模块（通视/坡度/淹没/视域）
- 地形挖方分析、动态缓冲区（效果 + 图形绘制插件）

### 4. 雷达 / 扫描 / 信号

- 相控雷达扫描插件、绘制雷达扫描、卫星雷达传感器（雷达探测）
- 信号线和范围圈、建筑物扫描线效果、卫星扫描 + 地面雷达 + 实时通信过境
- 动画路径点绑定锥体扫描物

### 5. 数字城市 / 可视化

- 数字城市可视化、基于 Cesium 的城市可视化、城市路网可视化、动态柱状图、三维可视化
- 城市调度模拟示例、城市警情模拟、三维风场、热力图
- 数字孪生（超图/UE4/Unity 结合示例）、基于超图的数字城市效果

### 6. 模型 / 3D Tiles

- geojson 几何数据创建模型、3DTileset 变换插件（矩阵旋转/平移/缩放）
- react 中 threejs 加载 3dtiles 和 b3dm、superMap3D 加载原生 3dtiles 数据
- 点云 + 全景展示

### 7. 二三维联动 / 多引擎融合

- 结合 Cesium 的点云 + 全景展示、使用 three 渲染 cesium 地球瓦片
- ol-cesium 二三维联动（疫情数据可视化）、ol-cesium 学习（二维切三维）

### 8. React / Vue 工程化

- 基于 react + ts 的三维组件开发示例、react hooks 创建三维应用
- 基于 vue + element 的三维 GIS 示例、基于 Webpack 的 Cesium 项目搭建

### 9. Cesium 基础 / 工具

- 基础环境官方示例、事件和地图坐标转换、提取时间轴和罗盘单独交互
- dayjs 处理时间、自定义 geocode 重写地理编码、拾取 arcgis 瓦片图层属性
- 示例代码编辑器（1）（2）、三维量测插件、路径漫游（第一视角/相机跟踪）、自定义气泡框

### 10. OpenLayers / WebGIS / PostGIS

- openlayers 基于 nodejs+es6+webpack 模版、openlayes3 画点线/点选圈选多边形选/建筑物加文字
- PostGIS：ST_Within 圈选几何内 POI、点生成线；geoserver 跨域；离线地图下载与 WebGIS 应用

## 待搞懂清单（用到时再深挖）

1. Cesium 自定义材质 / Shader 的写法与 shadertoy 模板封装思路。
2. 3D Tileset 上做视频投射、建筑光效的实现方式。
3. 可视域、通视、淹没、挖方等空间分析的几何原理。
4. ol-cesium 二三维联动与 three 渲染 cesium 瓦片的融合机制。
5. PostGIS 在 WebGIS 里做空间查询（ST_Within 等）的基本用法。`,feishuUrl:"https://my.feishu.cn/docx/VSOCdXTVRoSgTxxrcQBcFUUtnUA"},{id:"fs-T2BrdFx5Iou3XZxsHxncxQTUnvh",category:"tech",title:"lib-flexible 适配大屏方案（px2rem / postcss-pxtorem / 540 上限）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：语雀《lib-flexible适配大屏方案》（作者 lubobo，本会话由本人贴正文提供；此前协作链接需登录无法直接抓取）。 定位：以 `lib-flexible` + `px2rem-loader`（2.x）/ …",body:"来源：语雀《lib-flexible适配大屏方案》（作者 lubobo，本会话由本人贴正文提供；此前协作链接需登录无法直接抓取）。\n\n定位：以 `lib-flexible` + `px2rem-loader`（2.x）/ `postcss-pxtorem`（3.x）把 CSS 里的 px 自动转成 rem，做移动端 / 大屏等比适配的方案笔记。\n\n## 核心原理\n\n- `lib-flexible` 会自动在 `` 注入 ``，并把 `html` 的 `font-size` 设为**屏幕宽度 ÷ 10**，即 `1rem = html 根节点 font-size`。\n- 换算：设计稿宽 750px → `1rem = 750/10 = 75px`；量得某元素宽 150px → CSS 写 `width: 2rem`（150/75）。\n- 一般不单独用，搭配 `px2rem-loader` 自动把 CSS 中的 px 转 rem。\n\n## 安装与引用\n\n```bash\nnpm install lib-flexible --save-dev\nnpm install px2rem-loader --save-dev\n```\n\n```js\nimport 'lib-flexible'\n```\n\n## 配置 px2rem-loader（vue-cli 2.x）\n\n1. `build/utils.js` 找到 `exports.cssLoaders`，按方案修改；\n2. 继续找到 `generateLoaders` 里的 `loaders` 配置，加入 px2rem-loader；\n3. `npm run dev` 重启生效。\n\n## vue-cli 3.x：改用 postcss-pxtorem\n\n3.x 下 px2rem-loader 未生效，改用 postcss-pxtorem，效果一致：\n\n```bash\nnpm install postcss-pxtorem --save-dev\n```\n\n在 `vue.config.js` 中加入 `css.loaderOptions.postcss.plugins` 的 `pxtorem` 配置，重启即可。\n\n- 注意：**对行内样式（style=\"...\"）无效**。\n\n## 注意事项（lib-flexible 的坑）\n\n- 默认适配对象是**移动端**：源码里默认最大值 `540`，超过部分按 540 适配；`dpr` 默认为 1。\n- 大屏要用需改源码：`./node_modules/lib-flexible/flexible.js` 里把 `width = 540` 的上限、`dpr` 逻辑改掉，重启生效。改 node_modules 不持久（重装会丢），更适合 fork 或用 `amfe-flexible` / 自己写 setRem。\n\n## 大屏兜底：calculationRem（对行内样式等 px2rem 管不到的地方）\n\n获取当前页面宽度，按 1920 基准实时算 px 再渲染：\n\n```js\ncalculationRem(px) {\n  let clientWidth = document.body.clientWidth;\n  let rem = parseInt((px / 1920) * clientWidth);\n  return rem;\n}\n```\n\n## 待搞懂（只列问题，答案自己学完填）\n\n1. `lib-flexible` 源码里 viewport 是怎么根据 dpr 动态生成 scale 的？为什么 1px 边框能物理清晰？\n2. 为什么设计稿取 750 而不是 375？`1rem = width/10` 这个「10」能不能改成 100，各有什么利弊？\n3. `px2rem-loader` 在 2.x 生效、3.x 失效的根因是什么？loader 与 postcss 插件的执行阶段差异？\n4. `postcss-pxtorem` 的 `rootValue`、`unitPrecision`、`propList`、`mediaQuery`、`selectorBlackList` 分别怎么配？为什么行内样式无效？\n5. 540 上限对 1920 大屏意味着什么？直接改 node_modules 的隐患与更稳的替代方案（amfe-flexible / 自写 setRem / vw 方案）？\n6. `vw/vh` 方案 vs `rem` 方案 vs `calc()` 各有何取舍？现在大屏适配主流用哪个？\n7. `calculationRem` 用 1920 做基准，和设计稿 750 的 rem 基准怎么统一？混用会不会冲突？\n\n> 同主题：[[Three.js-多屏幕同步展示-数字人场景]]（多屏视口切分）、[[CSDN-GIS开发专栏-Cesium实战资源清单]]（大屏特效）。",feishuUrl:"https://my.feishu.cn/docx/T2BrdFx5Iou3XZxsHxncxQTUnvh"},{id:"fs-DZz3d5BH6o89YbxIU3Ac6igsntd",category:"tech",title:"CAUTION request is not finished yet · 前端卡顿排查（1.7w 点位/死循环/网卡限速）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源（三篇合并同主题）： 博客园 布条麻绳《Caution: request is not finished yet》2021-03-09：https://www.cnblogs.com/FrankieWei/p/145…",body:`来源（三篇合并同主题）：

- 博客园 布条麻绳《Caution: request is not finished yet》2021-03-09：https://www.cnblogs.com/FrankieWei/p/14506342.html
- CSDN xiamoziqian《线上请求接口提示 CAUTION: request is not finished yet!》2021-01-29：https://blog.csdn.net/xiamoziqian/article/details/113404957
- CSDN qq_21275565《vue出现caution:request is not finished yet导致页面卡死问题解决思路》2022-07-10：https://blog.csdn.net/qq_21275565/article/details/125711898

定位：接口返回 200、Timing 显示 \`CAUTION: request is not finished yet\`、页面卡死的排查思路合集。典型场景是**大数据量（如 1.7w 地图点位）前端遍历处理太久**，或死循环导致内存泄漏。

## 现象与判定

- 接口状态码 200 但拿不到数据、Timing 提示 \`CAUTION: request is not finished yet\`、页面点击无响应。
- **关键分流看 Timing 的 Content Download 是否有值**：

  - 有值（哪怕 0.84ms）→ 数据已经下载完，**与后端/网速无关，是前端 JS 处理返回数据太久**（前端遍历、渲染、死循环）。
  - 没值 → 后端接口/网关/网络问题（另查）。

## 前端侧的成因与解法

1. 数据量太大：

   - **分页**，减少一次拿的数据量（最常规）；
   - 传输层**压缩**（nginx 开 gzip）；
   - 还不行就用 **Chrome Performance → Call Tree** 定位耗时最多的方法，排除 Vue 框架自带耗时，找到自己的方法优化；
   - 若瓶颈在渲染，用大数据渲染方案（虚拟列表 / \`clusterize.js\`）。
   - 原文实例：element-ui 表格 \`cell-class-name\` 配合方法 + 大量表格分页，每翻页重新遍历，第二页 5s、第三页 15s、十几页几分钟。
2. **死循环 / 内存泄漏**：

   - Vue 报 \`Maximum recursive updates exceeded\`（响应式副作用改自己的依赖，递归触发，来自 template/render/updated/watch）；
   - 实例一：定义未用的 \`:after-read="afterRead()"\` 方法被反复触发，删掉即好；
   - 实例二：最小值 \`min > max\` 导致死循环；
   - 排查法：看 Console 异常提示 + 注释法（逐段注释定位）。
   - 注意：开发环境往往也告警，但线上才卡死；同一接口别的页面正常、Postman 正常 → 基本锁定前端。

## 地图点位场景补充（用户经验）

- 1.7w 点位在遍历期间逐个 \`setMapPoint\`/新增覆盖物导致页面卡死 —— 属于上面"前端处理太久"，要点：

  - 不要逐点操作 DOM/地图实例，先**聚合/抽稀**，或**批量**、**分批 requestAnimationFrame** 渲染；
  - 海量点用**聚合图层**（Cluster）/ **Canvas 叠加层** 代替逐个 marker。
- **网卡被手动限速（设成 10M/s、100M/s）也会引发莫名卡顿/下载异常；改回「自适应」即可**。排查网络类卡顿别漏了本机网卡 duplex/speed 设置。

## 待搞懂（只列问题，答案自己学完填）

1. Chrome Performance 的 Call Tree / Flame Chart 怎么读？怎么区分框架耗时和自己的方法耗时？
2. \`CAUTION: request is not finished yet\` 在 Network Timing 各阶段（Queueing/Stalled/Content Download）分别对应什么？
3. 虚拟列表、clusterize.js、地图聚合图层（MarkerClusterer）各自适用边界？
4. Vue \`Maximum recursive updates exceeded\` 的完整触发机制？watch/computed 里改响应式依赖为什么会递归？
5. 1.7w 点位用 Canvas 叠加层 vs 聚合 vs WebGL 渲染，性能差多少？怎么选？
6. 网卡限速为什么会拖垮页面？协商速率/双工不匹配有哪些典型症状？`,feishuUrl:"https://my.feishu.cn/docx/DZz3d5BH6o89YbxIU3Ac6igsntd"},{id:"fs-FqNCdBbbxojcbtxnDqYclX3Vnzc",category:"tech",title:"HTTP 环境页面被注入 build.js / flash.js · 劫持排查",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：CSDN lihaiweio《flash.js 劫持怎么解决》2021-04-08：https://blog.csdn.net/lihaiweio/article/details/115521360 （用户场景描述…",body:`来源：CSDN lihaiweio《flash.js 劫持怎么解决》2021-04-08：https://blog.csdn.net/lihaiweio/article/details/115521360  
（用户场景描述为「http 环境页面被注入 build.js」，与本文 flash.js 属同类：明文 HTTP 被中间节点注入脚本。）

定位：换网络环境后，下载 xlsx 触发**两次请求**、中间夹一个 \`flash.js\`，下载两次后出现白页。本质是 **HTTP 明文被运营商/网关/中间人注入 JS（脚本劫持）**。

## 成因

- HTTP 明文传输，链路上任何节点（运营商、代理、网关、缓存）都能篡改响应体，往页面里塞 \`\`（flash.js / build.js 之类）。
- 注入脚本往往重复发起业务请求、篡改下载逻辑 → 出现两次下载、白屏、广告跳转。

## 解决思路

1. **上 HTTPS（根本解法）**：全站 HTTPS + HSTS，加密后中间节点无法注入。
2. **CSP（内容安全策略）**：\`Content-Security-Policy\` 限制 script-src 白名单，阻止未授权外部脚本执行。
3. **SRI（Subresource Integrity）**：静态资源加 \`integrity\` 哈希，被篡改则浏览器拒绝加载。
4. **校验/清理**：服务端或构建时校验返回体；发现注入脚本特征（flash.js）可针对性拦截，但这只是治标。
5. 修改浏览器设置（禁用某脚本）只能临时自测，**不能要求每个用户改浏览器**，不是最终方案。
6. 排查：F12 Network 看请求瀑布流里的多余脚本、看响应体是否被加 \`\`，定位是哪个环节注入。

## 待搞懂（只列问题，答案自己学完填）

1. HTTP 中间人注入的具体链路环节有哪些？运营商劫持 vs 本地代理 vs 网关缓存怎么区分？
2. CSP 的 \`script-src\`/\`nonce\`/\`strict-dynamic\` 怎么配才能既挡注入又不误伤内联脚本？
3. SRI 对动态注入的第三方脚本有效吗？和 CSP 如何配合？
4. HSTS preload 的机制与上线风险？
5. 下载文件被注入导致触发两次请求，前端能否检测并阻止？（如校验 blob、监听请求次数）`,feishuUrl:"https://my.feishu.cn/docx/FqNCdBbbxojcbtxnDqYclX3Vnzc"},{id:"fs-WCkqdwzX2omzYNxkpDbc63S7nsy",category:"tech",title:"vue3 + vite + pnpm 踩坑合集（Dynamic require / router-view）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:'来源（合并同主题）： CSDN qq_37715639《vite报 Dynamic require of "path" is not supported 错误》2022-11-16：https://blog.csdn.n…',body:`来源（合并同主题）：

- CSDN qq_37715639《vite报 Dynamic require of "path" is not supported 错误》2022-11-16：https://blog.csdn.net/qq_37715639/article/details/127889956
- CSDN m0_67392182《vue3 Failed to resolve component router-view》2022-03-11：https://blog.csdn.net/m0_67392182/article/details/123433386

定位：vue3 + vite + pnpm 技术栈的两个高频报错与修复。

## 坑 1：Dynamic require of "path" is not supported

- 现象：项目里 \`require('path')\` 报错 \`Dynamic require of "path" is not supported\`。
- 原因：**vite 3.1.x 不支持 commonJS** 的动态 require。
- 修复：改用 ESM 具名导入，如 \`import { resolve } from 'path'\`；或升级/降级 vite、配置 optimizeDeps。
- pnpm 场景下还要注意幽灵依赖：没声明的依赖 \`require\`/\`import\` 不到，需显式 \`pnpm add\`。

## 坑 2：Failed to resolve component: router-view

- 现象：\`Failed to resolve component: router-view\`，router-link 等未渲染。
- 原因：\`app.use(router)\` 放在了 \`app.mount('#app')\` 之后，挂载时路由组件还没注册。
- 修复：\`app.use(router)\` 必须在 \`app.mount('#app')\` 之前：

\`\`\`js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index'
const app = createApp(App)
app.use(router)        // ← 必须在 mount 之前
app.mount('#app')
\`\`\`

## pnpm 相关补充

- pnpm 严格 node_modules 结构（符号链接 + 隔离 store），**未显式声明的包不可见**（幽灵依赖失效），vue/vite 插件要按需 \`pnpm add -D\`。
- 版本对齐：vue3 + vite3 + 对应 @vitejs/plugin-vue，pnpm 装包注意 peer 依赖警告。

## 待搞懂（只列问题，答案自己学完填）

1. vite 为什么在 ESM 下不支持 dynamic require？\`optimizeDeps\` / \`ssr.noExternal\` 怎么影响 CJS 依赖？
2. pnpm 的幽灵依赖隔离原理？\`.pnpm\` store + 硬链接 + 符号链接怎么工作？
3. \`app.use(router)\` 必须在 \`mount\` 前的原理？Vue 插件 install 时机与组件解析关系？
4. vue3 + vite + pnpm 从零搭建的标准步骤与版本搭配？
5. 哪些 vite 插件在 pnpm 下容易因 peer 依赖出问题，怎么解？`,feishuUrl:"https://my.feishu.cn/docx/WCkqdwzX2omzYNxkpDbc63S7nsy"},{id:"fs-IV0wdJkgIofbcTx7Du3c1chsnBQ",category:"tech",title:"游戏美术资源生产管线（四）· 角色服装篇",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 用「自动化 + 模块化 + 分层 shader + 离线动画」把角色服装做成可量产、品质稳定的工业管线——能用机器/软件解决的坚决不用人力，把品质下限交给流程，把上限交给 shader/渲染。 文章信息 标题：《…",body:`## 一句话

用「自动化 + 模块化 + 分层 shader + 离线动画」把角色服装做成可量产、品质稳定的工业管线——能用机器/软件解决的坚决不用人力，把品质下限交给流程，把上限交给 shader/渲染。

## 文章信息

- 标题：《建立下个时代的高清游戏美术资源生产管线(四)：角色服装篇》
- 作者：潘翔，首发知乎，转载于 GameRes 游资网，2022-09-08
- 原文：https://mp.weixin.qq.com/s/Xx1JzNTd-tgpleP8aD6JCQ
- 知乎：https://zhuanlan.zhihu.com/p/556689917
- 系列：第4篇；前3篇为 ①摄影测量建模 ②材质与纹理规范(场景篇) ③细节与质感

## 要解决的问题

角色服装制作两个硬约束：量大（换装/皮肤产量直接挂钩营收）+ 质高（玩家不买账），但美术水平参差不齐 → 如何设计既高效又高品质、品质还稳定的生产管线？

## 一、资源生产环节

### 1. 自动化：降低人员水平对品质的影响

两条可并行方案：

- **摄影测量建模**：全角度拍真实服装→数字化重建，适合写实项目（作者2020李宁数字服装发布会即用）。缺点：现实中得先有这件衣服。
- **Marvelous Designer（MD）**：专业3D服装设计，版型+拓扑，效果等同真实，实时试穿。思路和现实做衣服一样：版型、缝线、褶边、板片分割、纽扣拉链、层数厚度。

  - 关键取舍：尽量不在 ZBrush 手工雕细节——布料纹理用 SD 程序化生成（重复排列组合，人最费时、机器最擅长）；褶皱靠物理解算（人工雕不可能比解算精确，且大神手艺无法量产、还会和实时模拟冲突）。
  - 拓扑和 UV 必须在 MD 里按规范做，UV 分配和版型一致、按像素比缩放——牵涉 shader/绑定/布料模拟/LOD，随意分配会让后续不可控。
  - 两者结合：扫描褶皱建素材库，MD 模型导 ZBrush 选择性映射对应部位褶皱，快速逼真。
- 分工流水线：MD 做基础形 → ZBrush 细节映射 → Maya/Max 统一单位/比例/UV/顶点序号/坐标轴。模块独立、可并行、统一整合。熟练美术 2–7 天/套常规服装。

### 2. 模块化：应对非布料材质

皮革/盔甲/外骨骼/紧身衣超出 MD 范围，但硬表面较简单，细节可在贴图/shader 做。利用素材库把服装拆成头盔/肩甲/胸甲/腿甲建库，从类似素材改比从0做快。复杂服装按工序拆分：硬表面走模块化、布料走服装设计 → 每工序可控可溯源、及时改，不用整套推翻。

## 二、渲染环节

美术资源品质决定画面下限，shader/光照/后处理决定上限；下限没管好，上限就卡在下限。

### 1. 材质规划

- 服装常用材质：布料/丝绸/塑料/皮革/金属/宝石——做好材质模板按类型指定，免重复调参。
- 同材质透明/不透明要区分；相似材质可合并。
- 核心：贴图尽量与材质类型对应——同材质贴图画一张；切忌同材质用四五张、或布料金属画一起。逻辑：贴图↔材质↔mesh 分割一一对应。

### 2. shader 表现细节与质感

- UE/Unity 自带布料 shader 够用但有限制（UE 不兼容各向异性、多数不支持移动端）。现实布料兼具菲涅尔/次表面/各向异性/薄膜干涉，全写进一个 shader 会臃肿 → 用拟合思路在 base color 通道处理（散射、丝绸高光变色、镭射、各向异性），也可加到 roughness/specular。
- 材质按功能分三层（把 SP 部分功能搬进引擎）：结构层（版型/衣褶/缝线，与资源绑定、不可复用）/ 细节层（面料纹理，可用统一材质库）/ 环境层（脏旧、磨损、湿润）。不同质感用 mask 混合，混越多越好、整体越可控 → 小消耗表现毫米级细节。

## 三、绑定与动画

布料运动3种+顶点动画辅助：骨骼动画/骨骼物理（省性能，移动端）/实时布料模拟（效果好，PC主机，难在防穿模和自然褶皱，纯算法风险大）。  
解决思路从 pipeline 入手：

1. 先靠优秀绑定在不依赖碰撞下解决穿模。
2. 骨骼/顶点动画做初步运动：离线解算把关节运动的布料状态存成 pose 动画，播放时读取（游戏动画固定可直接全离线解算）。
3. MD 在衣服做完同时解算布料运动。SSDR 把离线顶点动画转骨骼动画，或 VAT 驱动；可烘皱褶法线图用 pose 曲线 0-1 驱动。
4. 玩家输入不固定时用骨骼物理衔接 pose 过渡，离线与实时间调参取平衡。
5. 最后叠加实时布料模拟修细节和小穿模（绘逆止距离/半径权重控制方向、动画驱动权重调比重）——顶级3A服装主要流程。

## 对我（前端/数字人/3D）的可迁移点

- 数字人/VRM 换装与布料动画：「离线解算+骨骼物理过渡+实时模拟兜底」是性能与效果平衡的标准答案；移动端优先骨骼动画，PC再上实时模拟。
- 管线思维可泛化：任何"量大+质稳"的资源生产，核心是把品质下限交给流程和工具（自动化/模板/规范），把人的判断力留给上限。
- 材质三层（结构/细节/环境）+mask 混合对 Three.js 自定义 shader 做质感有直接参考。
- 量化意识：2–7 天/套——好管线要让产出可预期、可排期。

## 带问题留给自己

- 我做的3D/数字人资源里，哪些环节还在"人工硬雕"、其实可程序化或物理解算替代？
- 给自己的项目定资源规范，哪几项"最早定、否则后面全乱"（拓扑/UV/贴图↔材质对应）？`,feishuUrl:"https://my.feishu.cn/docx/IV0wdJkgIofbcTx7Du3c1chsnBQ"},{id:"fs-FbXMdQfG4odREyxFR6KcUHWhnwd",category:"tech",title:"数字孪生开源方案与技术栈调研（2026）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:'来源：博客园《数字孪生系统 B/S 架构全栈技术方案》(2026-01-18)、OSGeo 中文分会、微信《Web 端三维渲染引擎全景解析 2026》、漂视《数字孪生平台选型指南》、gisyxs 等，多源交叉验证。 由"…',body:`来源：博客园《数字孪生系统 B/S 架构全栈技术方案》(2026-01-18)、OSGeo 中文分会、微信《Web 端三维渲染引擎全景解析 2026》、漂视《数字孪生平台选型指南》、gisyxs 等，多源交叉验证。

由"图观引擎"软文触发的深挖，聚焦补缺口：全局技术选型、数据驱动架构、后端中台。

## 一句话

数字孪生本质是"物理实体数据 → 采集 → 数据中台 → 3D 虚拟模型实时映射"的闭环，核心是**数据驱动**（WebSocket 实时数据刷新模型状态），不是"3D 建模"。渲染层（Cesium/Three.js）只解决"看得见"，平台层（数据接入/交互编排/业务）才是最耗时最难的部分。

## 一、核心认知：数字孪生 ≠ 3D 可视化

- 本质闭环：物理实体 → 数据采集 → 数据中台 → 3D 模型实时映射 + 交互反馈。
- 核心是数据驱动：PLC 转速→模型同步旋转；温度超标→模型变红；阀门信号→模型开合。静态展示是"展示型孪生"（好看但不能用，常见坑）。
- 区分两层：渲染层（Cesium/Three.js）解决"看得见"；平台层（数据接入/交互编排/孪生体编辑器/UI/行业适配）最耗时——零代码平台卖的就是这层。
- 关键指标：有无"孪生体编辑器"决定交付效率——没有则改交互要改代码→编译→发布；有则界面拖拽配置。

## 二、B/S 架构五层

| 层 | 职责 |
|-|-|
| 表现层（浏览器） | 3D 渲染、交互、大屏、模型操控 |
| 服务层（后端） | 业务逻辑、实时数据接入/清洗/转发、协议解析、权限、持久化 |
| 数据层 | 时序库（核心）、关系库、缓存、消息队列 |
| 接入层 | 工业物联网协议中间件，对接设备/传感器/PLC——让孪生"活起来"的核心 |
| 建模层 | 建模、轻量化、格式转换——孪生的"骨架" |

核心原则：前后端分离，通过 **WebSocket 双向实时通信**（唯一核心通信方式，无轮询、比 HTTP 高效百倍）。

## 三、渲染引擎选型（2026：没有最好，只有最对）

| 引擎 | 强项 | 短板 | 适合 |
|-|-|-|-|
| CesiumJS | 3D Tiles/地形/影像/GIS，全球级，开源 | 非通用 3D，体量大；纯代码无零代码/编辑器 | 城市规划、园区、矿山、水利、航空航天 |
| Three.js | 生态最大、教程最多、渲染自由度高、开源 | 无内置坐标系/瓦片/地形，GIS 要自己搭 | 工业产线、车间设备、机柜、小型园区、产品展示 |
| Babylon.js（微软） | 底层优化强，率先完整适配 WebGPU | 中文资料少于 Three.js | 高性能、工业设备精细交互 |
| UE5 Pixel Streaming | 像素流送，Nanite+Lumen 影视级画质 | 本质是视频流，带宽高/延迟大/成本高 | 不差钱的大屏展示 |
| Unity WebGL | 复杂物理引擎与动画 | 打包体积/加载时间硬伤 | 复杂物理动画 |
| 混合架构 | Cesium 全球底座 + Three.js 局部精细 | 相机/坐标同步、渲染顺序复杂 | 既要全球 GIS 又要局部精细 |

3D Tiles 是 Cesium 处理 TB 级数据的关键（LOD 按视野动态加载）。

## 四、完整技术栈（纯开源，无授权风险）

- **建模**：Blender（首选，导出 glTF/glb，面数控制 10 万内）；FreeCAD（工业参数化）。Web 端唯一主流格式 = glTF 2.0/glb。轻量化：glTF-Pipeline（再压 50-70%）、Meshoptimizer。
- **前端**：Vue3+Vite（首选）或 React；引擎 Three.js/Cesium；辅助 ECharts（图表联动）、DataV（大屏）。前端核心不是做 3D 动画，是"数据驱动的实时可视化"。
- **后端**（原则：熟悉度 > 场景复杂度）：Python+FastAPI（工业天花板，原生 WebSocket，配 opcua-asyncio/paho-mqtt/pymodbus）；.NET 8（ASP.NET Core + SignalR 是 WebSocket 超级封装，自动重连/广播/分组）；Java（Spring Boot 3，超大型分布式备选）。工业协议：OPC UA（第一协议）、MQTT（物联网标配）、Modbus。
- **数据层**：时序库 InfluxDB 2.x / TimescaleDB（核心）、PostgreSQL、Redis。
- **中间件**：EMQX（MQTT 服务器，百万级并发）、Redis、Docker+Compose（一键部署，工业级标准）、Nginx、Grafana（监控面板）。

## 五、开源项目清单（跑通→读源码→二次开发）

- 入门：Three.js 官方示例、github.com/tiangolo/fastapi-websockets、Cesium 官方示例。
- 工业级：DigitalTwin-OPCUA-Threejs（Python 首选，FastAPI+OPC UA+MQTT+Three.js 对接真实 PLC）；AspNetCore-DigitalTwin（.NET 首选，.NET8+SignalR+Cesium）；ThingJS-Open（国产，封装 Three.js 的工业组态框架）；Cesium-WebGIS-DigitalTwin（城市/园区级）。
- 后端中台：github.com/emqx/emqx-python-sdk、github.com/dotnet/MQTTnet。

## 六、学习路线四阶段（6-8 月到商用级）

1. 筑基（1-2 月）：Blender 基础导 glb + Vue3/React + Three.js + WebSocket → 产出"静态模型+模拟数据实时刷新"最小闭环。
2. 攻坚（2-3 月）：轻量化 + Cesium/ECharts + 工业协议对接真实设备 + InfluxDB + EMQX → 产出工业级 demo（真实数据+存储+报警）。
3. 实战（2-3 月）：全栈整合 + 业务开发 + Docker Compose 部署 + Nginx → 产出完整商用级系统。
4. 进阶（长期）：微服务/边缘计算/3DTiles；数字孪生+AI（故障预测）、+GIS（智慧城市）、多端联动、对接 MES/ERP。

## 七、性能调优三板斧（实测 15fps→60fps）

1. GPU 层：浏览器用独显；Chrome 加 \`--use-angle=gl\` 强制 OpenGL（+10-20%）。
2. 引擎层：Cesium 开 \`requestRenderMode\` 按需渲染 + \`maximumRenderTimeChange: Infinity\`，静态场景 GPU 80%→接近 0。
3. 资源层：纹理压缩（KTX2/Basis）、LOD 自适应、渐进加载（精心优化可减 70% 负载）。  
四大卡顿根源：DrawCall 过多（合批）、纹理内存溢出（压缩+流式）、主线程阻塞（Worker）、GPU/CPU 同步等待（少 readPixels）。WebGPU 是新底座，Babylon.js 已完整适配，Cesium/Three.js 跟进中。

## 八、避坑指南

1. 核心是数据驱动不是建模：先打通"设备数据→模型实时映射"，别做"好看但不能用"的展示型孪生。
2. 技术选型用熟悉的栈，落地速度第一。
3. 开源优先，不买 SaaS。
4. 闭环思维：端到端每环都打通。
5. 痛点：海量实景模型加载慢/吃显卡；BIM/倾斜模型缺语义属性；重视觉轻业务；时序推演浏览器性能压力大。`,feishuUrl:"https://my.feishu.cn/docx/FbXMdQfG4odREyxFR6KcUHWhnwd"},{id:"fs-KGL0dREpLo2Mi6x8g0Jcpzu4nlh",category:"tech",title:"游戏美术生产管线（前三篇）· 摄影测量 / 纹理规范 / 细节质感",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 潘翔这套系列（共 4 篇）是一条主线：**用工业化管线把美术品质的下限交给流程与规范，上限交给 shader**——前三篇分别解决「高细节模型从哪来（摄影测量）→ 精度比例怎么统一（纹理规范）→ 细节与质感怎么规…",body:`## 一句话

潘翔这套系列（共 4 篇）是一条主线：**用工业化管线把美术品质的下限交给流程与规范，上限交给 shader**——前三篇分别解决「高细节模型从哪来（摄影测量）→ 精度比例怎么统一（纹理规范）→ 细节与质感怎么规模化（解耦式管线）」，第 4 篇（角色服装篇）是这套思路的具体落地。

## 文章信息

- 作者：潘翔（知乎「我乱写的」，哈视奇科技联合创始人），首发知乎、GameRes 转载
- 系列 4 篇：

  1. 摄影测量建模（2021-04-25）https://www.gameres.com/883388.html
  2. 材质与纹理规范·场景篇（2021-08-26）https://www.gameres.com/888548.html
  3. 细节与质感（2021-12-23）https://www.gameres.com/891995.html
  4. 角色服装篇（2022-09-08）——已有单独卡片 \`游戏美术生产管线-角色服装篇.md\`
- 第 4 篇原文：https://mp.weixin.qq.com/s/Xx1JzNTd-tgpleP8aD6JCQ


## 第一篇 · 摄影测量建模：高细节模型从哪来

**要解决的问题**：PBR 时代物体质感能靠参数还原了，剩下的瓶颈是「如何快速拿到高质量高细节模型」——手绘/次世代流程做高模要 0.3–3 个月，成本失控。

**答案**：照片建模（对着物体拍一圈 360° 照片，算法重建 3D 细节）。常用工具：Capturing Reality、Photoscan（Agisoft Metashape）、Autodesk 123D。

**关键操作规范**（决定成败的不是软件，是拍摄控制）：

- 设备像素越高越好，手机只能出大致轮廓、不能用于生产；
- 控制镜头：固定位置/焦距，避免变焦、抖动、景深；
- 控制环境：避免大量高光、阴影、透明/黑色物体；
- 控制时间：同一对象一套素材最好同时拍完；
- 控制对象状态：尽量静止。
- 终极方案是**相机矩阵**（50 台入门单反 + 定制架子 + 偏振滤镜，作者实测十几万自建比外包便宜），把镜头/角度/距离/时间全固定，得到稳定素材。

**后处理**：照片建模生成的是杂乱三角面 + 碎片化贴图，不能直接进产品，必须清理+拓扑。**Wrap 是拓扑神器**（节点化、可复用、批量处理，几分钟完成、比手拓快几百倍），配合 ZBrush。

**成果**：高质量模型周期从几个月缩到几天，且纹理/模型源于现实 → 大幅降低对制作人员水平的依赖。卡普空从《生化危机 7》打通后三年出 6 款；虚幻 MetaHuman 捏脸也基于这套。作者估算：汗毛级精度角色从 0 到进引擎调完 1–3 天（不含毛发）。


## 第二篇 · 材质与纹理规范：精度比例怎么统一

**要解决的问题**：3A 与国产资源用同样的外包人员、类似纹理，为什么 3A 明显更真实？——一句话：**同样显示尺度下，3A 画面信息量更合理丰富**。国产两大通病：

1. **贴图精度混乱**：角色缝线清晰、地面糊成一片，像两个游戏的素材拼一起；
2. **比例错误**：石板比人大、花瓶和人一样高、一片叶子比脑袋大，像巨人国里的侏儒。

**答案**：贴图规范 = 贴图应用规范 + 贴图绘制规范。国内熟悉后者（色彩空间/细节程度），缺的是前者（贴图数量规划、贴图↔材质对应、精度范围、重用度）。

**两个核心概念**（这是全篇最硬的干货）：

- **贴图像素比（texel density）：贴图像素 ↔ 现实尺寸的对应，例如「512×512 px = 现实 1 米」。定了这个，就能用常识判断 512 砖墙贴图该有几块砖。不靠感觉选贴图**，而是算：2 米墙用 1024 或 512 tiling 2 次；10 米墙用 5120（或 4096）或 tiling 10 次。
- **网格精度比**：决定多少尺寸以下用贴图、以上用模型做细节，保证场景网格精度一致（体积越大面数要对应增加），也影响 lightmap 烘焙。
- 精度等级：第三人称以**米**为单位，第一人称到**厘米**，过场动画到**毫米级**。

**操作纪律**：

- **严禁随意缩放模型尺寸**（2 米墙拉成 3 米 → 砖缝被放大、细节变糊、精度破坏）。
- UE 用 \`worldaligned\` 节点自动对齐贴图精度兜底，但仍应让美术理解规范、手动控 UV 缩放。
- 场景 shader 两条基本规则：①保证网格精度与贴图精度统一 ②在精度基础上加细节。
- **规范决定 shader 功能，shader 功能决定资源生产标准**——精度比决定贴图尺寸上限、tiling 次数、UV 分配方式，有了这些参数就能程序化生产且质量稳定。

**结论**：「如果游戏美术资源比例错误、精度混乱，再好的渲染也拯救不了画面。」


## 第三篇 · 细节与质感：怎么规模化

**细节的三个方面**：①物体微观表面（金属/皮革/木/布，不看外形就能辨材质）②环境对物体的影响（青苔、发霉、积灰）③时间对物体的影响（生锈、脱漆、磨损、腐蚀）。  
**质感**：PBR 引入后大部分现实材质有对应参数，调对即可。

**两层管线**：

- **渲染管线决定底层效果，美术生产管线**决定上层质量，结合才有高品质画面。
- shader 两种分类维度：**按材质类型**（丝绸/毛发/玻璃/金属/皮肤…还原质感，偏图形向 TA）+ **按资产用途**（地面/建筑/道具/角色/服装/特效…体现细节），两者是包含关系不是并列（石头建筑 vs 石头桌子做法完全不同）。

**三种资源生产手法（从粗放到极致工业化）**：

| 手法 | 做法 | 优 | 劣 |
|-|-|-|-|
| ①完全交给美术 | TA 给基础 shader，一模一套贴图（固有色/法线/粗糙度/金属度/AO），细节全靠画 | 简单、可控、升级就上扫描 | 材质不准、贴图分辨率/数量受显存限制、一个关卡几百张贴图爆炸、优化无从下手 |
| ②材质库+混合材质 | 建材质库+无缝纹理库，美术只标 mask/ID + 贴花 | 模型/贴图/材质解耦可并行、项目初期控总量、细节丰富 | 学习成本高、DCC 里看不到最终效果、多层混合增采样、移动端限制大（**当前业内主流**） |
| ③源头解耦 | 把细节/质感绑定在贴图与材质上，靠拆模型+UV 复用资源 | 优化方便、效果可控、品质与人员水平脱钩、适合量产 | 需美术总监极强把控、制作繁琐折磨美术、吃项目类型 |

**死亡空间（手法③极端范例）**：基本没有为特定模型做的独立贴图，所有模型/贴图随意组合。单关卡贴图最大 512、多数 256 甚至 128，整关贴图加起来**不超过 15M**（比手游还低，但它是主机/PC 游戏），lightmap 也手动创建避免冗余。「单看贴图你判断不出它属于哪个模型。」

**解耦带来的流程反转**：传统是「原画→模型→贴图→材质」，解耦后是「**贴图→材质→原画→模型**」——模型放到最后做，大幅减少资源修改的影响。

**练习建议**（作者给的）：拿虚幻 Quixel 的 AbandonedFactory 关卡练优化——不影响画面前提下把贴图压到 10 套以内（约 40 张）、贴图大小总和不超过 2 张 8192、shader 控制在 5 个左右。

**作者的方法论自觉**：「方向错了，微观上处理得再漂亮也无济于事」——这个系列刻意少讲具体效果实现，多从宏观讲生产管线的思路。


## 对我（前端 / 数字人 / 3D 方向）的可迁移点

- **精度比思维可泛化到任何 3D 项目**：做 Three.js 场景时先定「1 单位 = 多少米、每米多少像素」，再决定模型面数和贴图分辨率，别凭感觉；H5 场景尤其要控显存。
- **源头解耦 + 材质库**：数字人换装/场景搭建若量大，优先建可复用材质库和 mask 混合，而不是每个模型配独立贴图——这正是第 4 篇材质分三层（结构/细节/环境）的铺垫。
- **三层细节（微观/环境/时间）** 是给 3D 资产「加真实感」的检查清单：只做干净的模型会假，加青苔/积灰/磨损才生动。
- **规范 → shader → 生产标准** 这条链路，本质是「先定约束再执行」，和 AI 协作开发的「规格驱动」是同一个道理。

## 相关

- 第 4 篇（角色服装篇）：\`kb/游戏美术生产管线-角色服装篇.md\`
- 数字人 VRM 自制清单：\`kb/数字人-自制VRM角色清单(Blender).md\``,feishuUrl:"https://my.feishu.cn/docx/KGL0dREpLo2Mi6x8g0Jcpzu4nlh"},{id:"fs-NdVUdvNvdoAeZyxF5NsciB5endh",category:"tech",title:"前端动画/特效 42 篇 · 掘金收藏夹全整理",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6916127510648651783 配套 Demo（前端动效实验室，37 个可运行效果 + 5 个资源卡片，已注册到网站），本地预览 127.0.0.1…",body:`> 来源：https://juejin.cn/collection/6916127510648651783  
> 配套 Demo（前端动效实验室，37 个可运行效果 + 5 个资源卡片，已注册到网站），本地预览 127.0.0.1:8901。  
> 每篇要点与代码归档 kb/掘金动效42篇 目录（42 个 md）。

## CSS 动画与特效（17 篇）

**1.** [**Vue3 生态再一次加强，网站开发无敌！**](https://juejin.cn/post/7554572856147984424)

> Vue3 生态再一次加强，网站开发无敌！；如果你正在做官网开发，还在辛苦的手动实现那些动画特效，那今天推荐的这个库，至少让你提前4小时开始摸鱼!

**2.** [**🤔听说这个动效可以玩一天？**](https://juejin.cn/post/7129788202335862791)

> 杭州的天儿是怎么个事儿啊这些天，热了一个夏天也就算了，上周天秋都立了，雨也下了，老话说的都是秋高气爽，怎么温度还上去了呢！！；这种天气的周末，在下也只能躺在床上吹着空调，然后赞叹一…

**8.** [**css掩人耳目式海浪动效🌊，这可能是最简单的实现方式了吧？**](https://juejin.cn/post/6844903909169823757)

> css掩人耳目式海浪动效🌊，这可能是最简单的实现方式了吧？；花里胡哨的canvas实现太过于繁琐，这就是本文存在的意义.

**9.** [**能解决 80% 需求的 10个 CSS动画库!**](https://juejin.cn/post/6859713431755784205)

> 能解决 80% 需求的 10个 CSS动画库!；网站地址:animista.net/

**10.** [**【今天你更博学了么】一个神奇的前端动画 API requestAnimationFrame** ](https://juejin.cn/post/6991297852462858277)

> 【今天你更博学了么】一个神奇的前端动画 API requestAnimationFrame；先上一个面试题：做前端少不了跟动画打交道，那么实现一个动画有哪些方式呢？

**11.** [**CSS 动画实现星球环绕效果**](https://juejin.cn/post/6987043290444988424)

> 大家好，我是97年的前端小鲜肉绿生，日常对接设计师“奇怪”的想法🤔；在做某 H5 活动页时，设计师山田出了一个行星环绕运动 🪐 的效果图 ，五颗球需要围绕倾斜的轨道进行旋转运动

**12.** [**3分钟实现充电水波特效 html+css**](https://juejin.cn/post/6967360136926986254)

> 3分钟实现充电水波特效 html+css；这个效果跟水波加载动画 html+css是异曲同工之妙的

**15.** [**使用Vue transition 实现点赞动画效果**](https://juejin.cn/post/6960915764765261837)

> 使用Vue transition 实现点赞动画效果；点赞时爱心缩小变大，变大时略微大一点再变正常

**19.** [**3D酷炫扭动卡片 html+css+js**](https://juejin.cn/post/6956775377708515341)

> 3D酷炫扭动卡片 html+css+js；1. 定义标签，.card是底层盒子，.card2是呈现卡片效果的盒子，然后里面就是一些图片和文字，字体图标的标签了

**20.** [**（html+css+js）一个简单小项目——3D卡片时钟**](https://juejin.cn/post/6955627754536566792)

> （html+css+js）一个简单小项目——3D卡片时钟；这个小项目用到了jquery，目的是为了一些书写的简便 先贴上整体的框架的代码

**29.** [**探索@property以及它在动画上的能力**](https://juejin.cn/post/6939423801721487391)

> 探索@property以及它在动画上的能力；翻译自：Exploring @property and its Animating Powers | CSS-Tricks

**31.** [**实现 3D 时间动画展示效果**](https://juejin.cn/post/6936811586736619551)

> ；

**32.** [**学习 animation属性 和 常用方式**](https://juejin.cn/post/6936533939876003877)

> 学习 animation属性 和 常用方式；并非所有属性都支持 animation

**36.** [**🌠一文带你看CSS过渡动画艺术，附带常见动效分享**](https://juejin.cn/post/6921498669816479758)

> 🌠一文带你看CSS过渡动画艺术，附带常见动效分享；作者：@wnagly19，本文已授权掘金开发者社区公众号独家使用，包括但不限于编辑、标注原创等权益

**37.** [**解构标志性的 Apple Watch Bubble UI**](https://juejin.cn/post/6919630087843217416)

> 解构标志性的 Apple Watch Bubble UI；当第一款 Apple Watch 在 2015 年推出的时候，我对 WatchOS 的主屏幕设计感到震惊

**38.** [**CSS 奇思妙想边框动画**](https://juejin.cn/post/6918921604160290830)

> 今天逛博客网站 -- shoptalkshow，看到这样一个界面，非常有意思：；觉得它的风格很独特，尤其是其中一些边框

**40.** [**Vue实现的水波球进度展示组件**](https://juejin.cn/post/6917881155040034824)

> 最近需要用到一个水波球效果的进度展示组件，查阅了一些资料后借鉴了他人的代码，最终完成了需求；主要是通过canvas实现，可以动态设置以下内容：

## Canvas 与粒子（7 篇）

**6.** [**使用前端技术实现静态图片局部流动效果 🌊**](https://juejin.cn/post/7127451058820874254)

> 使用前端技术实现静态图片局部流动效果 🌊；声明：本文已经授权【稀土掘金技术社区】公众号独家原创发布！

**13.** [**canvas文字粒子效果  3点饮茶，7点放工，美滋滋\\~**](https://juejin.cn/post/6965494591311233031)

> canvas文字粒子效果 3点饮茶，7点放工，美滋滋\\~；今天3点多在饮茶的时候，发现有好几天没水文章了，但是太难的玩意又不会啊，咋办，突然想起电脑里还有存着一个文字粒子特效，好家伙…

**18.** [**文字烟花特效，用JS代码示爱！程序员小姐姐用这个代码挽回了爱情\\~**](https://juejin.cn/post/6958998979023470628)

> 文字烟花特效，用JS代码示爱！程序员小姐姐用这个代码挽回了爱情\\~；之前我出了一个如何在网页里使用原生JS开发放烟花效果的教程

**24.** [**巧用 SVG 滤镜还能制作表情包？**](https://juejin.cn/post/6945633593020383268)

> 本文将介绍一些使用 SVG feTurbulence 滤镜实现的一些有趣、大胆的的动效；今天在群里面聊天，看到有人发这个表情包：

**25.** [**从表情包来学JS动画**](https://juejin.cn/post/6943393421130203149)

> 前两期介绍了，从表情包来学canvas、从英雄联盟来学pixi.js, 从canvas入门到canvas绘图库的使用；今天来补充一下之前没说到的动画部分,这次用一个手绘风的表情包来…

**33.** [**【🎨万物皆可动】详解Canvas路径动画**](https://juejin.cn/post/6924866572972457992)

> 【🎨万物皆可动】详解Canvas路径动画；作者：@ChanningHyl🙌，本文已授权掘金开发者社区公众号独家使用，包括但不限于编辑、标注原创等权益

**42.** [**Web 帧动画解决方案 - APNG原理与实现**](https://juejin.cn/post/6914846392808636429)

> Web 帧动画解决方案 - APNG原理与实现；Web 帧动画解决方案 - APNG原理与实现

## 游戏与互动（5 篇）

**3.** [**绝配！周杰伦bgm+阿瑟爱心代码 = 酷炫播放器**](https://juejin.cn/post/7165103268996055048)

> 绝配！周杰伦bgm+阿瑟爱心代码 = 酷炫播放器；最近电视剧《点燃我，温暖你》中的一个桥段，李峋写的爱心代码火了 ❤️‍🔥❤️‍🔥❤️‍🔥，类似的表白神器每年都会在特定的时间（这些…

**14.** [**JS-VUE-九宫格抽奖**](https://juejin.cn/post/6961339963799502885)

> 继之前两篇“老虎机抽奖”、“大转盘抽奖”，所以把九宫格也一并补全了，整体的实现方案不是很复杂，就是dom以及中奖的配置需要特别注意一下，好了话不多少，直接开始\\~；老规矩，先看下静态…

**16.** [**JS-VUE-大转盘抽奖**](https://juejin.cn/post/6961317142465609742)

> “营运三宝”（九宫格、大转盘、老虎机，当然此三宝当然是最基础的营销运营手段），本片文章聊聊大转盘，转盘的实现逻辑应该是营销方案较为简单的一种了；目前已写的是老虎机、大转盘，后续会把…

**34.** [**从0开始实现一个合成大西瓜**](https://juejin.cn/post/6923803717808422925)

> 本文同步在个人博客shymean.com上，欢迎关注；最近微博上曝出了很多瓜，"合成大西瓜"这个游戏也很火热，玩了一阵还挺有意思的

**35.** [**魔改和上线你的合成大西瓜，最全教程！**](https://juejin.cn/post/6923047027475644430)

> 魔改和上线你的合成大西瓜，最全教程！；本文是从 0 到 1 的教程，让小白也能够魔改和上线发布属于你的合成大西瓜！

## 动画库与方案（9 篇）

**4.** [**27 个前端动画库让你的交互更加炫酷**](https://juejin.cn/post/7069945906518294536)

> 27 个前端动画库让你的交互更加炫酷；很多时候我们在开发前端页面时都会做一些动画效果来提升用户体验度和页面美观度，所以今天就来给大家推荐几个好用的JavaScript动画库，希望对…

**7.** [**十大前端常用且不可错过的网页炫酷特效**](https://juejin.cn/post/7106018120036253710)

> 十大前端常用且不可错过的网页炫酷特效；文章推荐：【 玩转CSS之美 】 - 全网最全、最绚丽的按钮button样式（附源码预览图）

**21.** [**【得物技术】web端动效方案对比**](https://juejin.cn/post/6951699867475378213)

> 为了满足业务增长的需求，我们需要创意h5作为承载，增强app趣味、增加用户留存；而如果把创意h5归纳一下，会发现可以分为游戏类和主交互类，本篇文章会对主交互类创意H5的技术选型进行…

**22.** [**玩转娱乐化时代 | 淘系互动团队几年的技术沉淀+经验都在这！**](https://juejin.cn/post/6951701754690043917)

> 玩转娱乐化时代 | 淘系互动团队几年的技术沉淀+经验都在这！；12年加入阿里，曾先后参与和担任手淘无线基础架构工作、WEEX 前端框架工作

**26.** [**前端动画展示方案**](https://juejin.cn/post/6943779391813976078)

> 在开发过程中我们通常需要一些动画特效使页面变得更加精致，通常我们会使用css的animation、svg等来实现这些效果，但对于一些复杂的效果就不适合了；我们业务使用的uniapp…

**27.** [**用65行代码实现JavaScript动画序列播放**](https://juejin.cn/post/6943433312371212302)

> 用65行代码实现JavaScript动画序列播放；最近在给学生上课，上周六的第一堂课是关于 JavaScript 动画的内容，其中包括一些简单的动画，比如匀速或者匀加/减速的运动，…

**30.** [**从英雄联盟来学pixi.js**](https://juejin.cn/post/6937862827499749406)

> 首先回顾一下上期文章 从表情包来学canvas, 初步认识了canvas的基本用法，并且通过案例来实现了常见的2D图形类的写法；本期进步深入canvas，认识canvas的绘图库，…

**39.** [**【十天自制软渲染器】DAY 01：图形学学习建议与环境搭建**](https://juejin.cn/post/6917417051514470414)

> 【十天自制软渲染器】DAY 01：图形学学习建议与环境搭建；推荐直接阅读博客原文，更新更及时，阅读体验更佳

**41.** [**教你用PixiJs实现复杂动画**](https://juejin.cn/post/6917849020341682189)

> 此篇文章源于前段时间商业有个项目需求，要实现一个比较复杂的H5交互动画；那说到动画常用的技术方案无非是下面几种：`,feishuUrl:"https://my.feishu.cn/docx/NdVUdvNvdoAeZyxF5NsciB5endh"},{id:"fs-BO2bdAvV3oGnCZxjvEIcpwoonif",category:"tech",title:"掘金收藏夹① Three.js / Web3D 实战（28篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6967134845730291719 D 官网复刻、场景漫游、粒子动画、3D 工地/地球/汽车展厅等 Web3D 实战教程。 每篇要点与代码归档：`kb/…",body:`> 来源：https://juejin.cn/collection/6967134845730291719  
> 3D 官网复刻、场景漫游、粒子动画、3D 工地/地球/汽车展厅等 Web3D 实战教程。  
> 每篇要点与代码归档：\`kb/掘金6合集135篇/\`（本收藏夹各一个 md）。

**1.** [**复刻国外顶尖科技公司的机器人🤖🤖🤖 官网？！HeroSection 经典复刻 ! ! ! (Three.js)**](https://juejin.cn/post/7484922528239206415)

> 复刻国外顶尖科技公司的机器人🤖🤖🤖 官网？！HeroSection 经典复刻 ! ! ! (Three.js)；欢迎阅读本篇文章！在深入探讨 Three.js 和 Shader (GLSL) 的进阶内…（含 12 段代码）

**2.** [**当3D走进义乌购（Vue3+Pinia+Koa+Three.js 全栈项目）**](https://juejin.cn/post/7251101434023624760)

> 当3D走进义乌购（Vue3+Pinia+Koa+Three.js 全栈项目）；前几天一个朋友去义乌旅游，带回来很多小商品，就是一整个物美价廉，但是为什么线下购物和网购有的时候差别这么大（网购经常要退换…（含 5 段代码）

**3.** [**如何使用 react 和 three.js 在网站渲染自己的3D模型**](https://juejin.cn/post/7073065656580571173)

> 如何使用 react 和 three.js 在网站渲染自己的3D模型；哈喽，大家好，我是小马，今天翻译一篇文章 《How to Use Three.js And React to Render a 3…（含 8 段代码）

**4.** [**threejs双人称场景漫游**](https://juejin.cn/post/7081515282706989086)

> 一起养成写作习惯！这是我参与「掘金日新计划 · 4 月更文挑战」的第1天，点击查看活动详情；最近太忙了，断更了一段时间，最近一直忙碌于多个项目组（含 12 段代码）

**5.** [**Three.js 打造缤纷夏日3D梦中情岛 🌊**](https://juejin.cn/post/7102215670477094925)

> Three.js 打造缤纷夏日3D梦中情岛 🌊；我正在参加「初夏创意投稿大赛」详情请看：初夏创意投稿大赛（含 12 段代码）

**6.** [**Web3D智慧数字三维工地 HTML5+Threejs实战开发**](https://juejin.cn/post/7000656147094962212)

> Web3D智慧数字三维工地 HTML5+Threejs实战开发；智慧数字工地监管平台的建设,解决施工现场事故多发,扬尘噪声污染大,重点部位生产操作过程不规范、隐患未及时消除,人员、精力有限,无法全方位…（含 3 段代码）

**7.** [**蚂蚁互动图形引擎 Oasis Engine v0.8 发布**](https://juejin.cn/post/7127583833410502687)

> 蚂蚁互动图形引擎 Oasis Engine v0.8 发布；历经数月，蚂蚁互动图形引擎 Oasis Engine v0.8 正式发布，本次里程碑除了原本的 Engine 仓库外，为了 Oasis 生态…

**8.** [**Three.js 的 3D 粒子动画：群星送福，春节快乐**](https://juejin.cn/post/7053759220188971044)

> Three.js 的 3D 粒子动画：群星送福，春节快乐；PK创意闹新春，我正在参加「春节创意投稿大赛」，详情请看：春节创意投稿大赛（含 12 段代码）

**9.** [**超简单的Three.js 卡车跑跑demo**](https://juejin.cn/post/7018469829841518605)

> 超简单的Three.js 卡车跑跑demo；废话开篇：对于three.js的了解处于入门还未见门阶段，光看three.js [www.webgl3d.cn/threejs/exa](http://www.webgl3d.cn/threejs/exa)… 官网不如试着写下简单…（含 11 段代码）

**10.** [**Three.js实现穿越云层动效**](https://juejin.cn/post/6997212869469143054)

> 上文说到，我对《你的性格主导色》活动中最感兴趣的部分就是通过 Three.js 实现穿越云层动效了，据作者说每朵云出现的位置都是随机的，效果很好，下图是我实现的版本；首先说下实现穿越云层动效的基本思路…（含 12 段代码）

**11.** [**threejs+vue3实现烟花效果**](https://juejin.cn/post/7073058949406621727)

> threejs+vue3实现烟花效果；今年过年由于疫情又没回家，就抽空看了看WebGL编程指南和Three.js开发指南，为了练手，就简单实现了一下冬奥开幕式上的迎客松烟花效果，纯小白，这篇文章主要是…（含 8 段代码）

**12.** [**如何在 ThreeJS 中实现辉光效果**](https://juejin.cn/post/7069735579470004238)

> 如何在 ThreeJS 中实现辉光效果；它其实是一种作用于特定区域的外发光效果（含 12 段代码）

**13.** [**我是如何用 Three.js 在三维世界建房子的（详细教程）**](https://juejin.cn/post/7038824515404562463)

> 我是如何用 Three.js 在三维世界建房子的（详细教程）；这两天用 Three.js 画了一个 3D 的房子，放了一个床进去，可以用鼠标和键盘控制移动，有种 3D 游戏的即视感（含 12 段代码）

**14.** [**Three.js - 可视化地图下钻功能（二十二）**](https://juejin.cn/post/7065289935099527198)

> Three.js - 可视化地图下钻功能（二十二）；「这是我参与2022首次更文挑战的第22天，活动详情查看：2022首次更文挑战」（含 5 段代码）

**15.** [**使用Three.js实现炫酷的赛博朋克风格3D数字地球大屏 🌐**](https://juejin.cn/post/7124116814937718797)

> 使用Three.js实现炫酷的赛博朋克风格3D数字地球大屏 🌐；我正在参加「创意开发 投稿大赛」详情请看：掘金创意开发大赛来了！（含 12 段代码）

**16.** [**threejs太阳光与阴影**](https://juejin.cn/post/7082650640756768804)

> 一起养成写作习惯！这是我参与「掘金日新计划 · 4 月更文挑战」的第3天，点击查看活动详情；这篇文章实现智慧城市中模拟太阳光随时间变化产生对应场景效果（含 12 段代码）

**17.** [**【vue-cesium】在vue上使用cesium开发三维地图（十二）加载三维数据**](https://juejin.cn/post/7032304659595280420)

> 【vue-cesium】在vue上使用cesium开发三维地图（十二）加载三维数据；这是我参与11月更文挑战的第19天，活动详情查看：2021最后一次更文挑战」（含 4 段代码）

**18.** [**用 Three.js 写了一个涵盖了大部分基础3D功能的综合场景**](https://juejin.cn/post/7016920595623313416)

> 用 Three.js 写了一个涵盖了大部分基础3D功能的综合场景；22年1月23日更新：由于知识产权问题，源码在个人GitHub永久下架，代码片段在文章还是有很多的（含 12 段代码）

**19.** [**threejs粒子系统**](https://juejin.cn/post/7083399044608819214)

> 一起养成写作习惯！这是我参与「掘金日新计划 · 4 月更文挑战」的第4天，点击查看活动详情；本文列举一些常见的场景如：雪天、雨天、萤火虫、星空、烟雾、爆炸、火焰、多云、雾霾（含 12 段代码）

**20.** [**WebGL入门(三)：使用VUE3编写WebGL程序**](https://juejin.cn/post/6992023855384494116)

> WebGL入门(三)：使用VUE3编写WebGL程序；编程的学习，最重要的就是动手干！而开始动手前，首先得搭建好一个框架，所以今天给大家分享一下如何使用VUE3搭建一个WebGL项目（含 12 段代码）

**21.** [**从零设计可视化大屏搭建引擎**](https://juejin.cn/post/6981257575425654792)

> 相关文章: 从零开发一款可视化大屏制作平台；注: ⚠️本文为掘金社区首发签约文章，未获授权禁止转载（含 5 段代码）

**22.** [**带你入门three.js——从0到1实现一个3d可视化地图**](https://juejin.cn/post/6980983551399788580)

> 带你入门three.js——从0到1实现一个3d可视化地图；本文已参与好文召集令活动，点击查看： 后端、大前端双赛道投稿，2万元奖池等你挑战！（含 12 段代码）

**23.** [**用 three.js 画个炫彩液晶球**](https://juejin.cn/post/6967162668595544095)

> 用 three.js 画个炫彩液晶球；大家好，这里是 CSS 魔法使——alphardex（含 7 段代码）

**24.** [**基于 HTML5 WebGL 的计量站三维可视化监控系统 Web 组态工控应用**](https://juejin.cn/post/6844903829452881934)

> 基于 HTML5 WebGL 的计量站三维可视化监控系统 Web 组态工控应用；得益于 HTML5 WebGL 技术的成熟，从技术上对工控管理的可视化，数据可视化变得简单易行！完成对工控设备的管理效率…（含 9 段代码）

**25.** [**基于 HTML5 WebGL 的智慧城市**](https://juejin.cn/post/6844904069492899853)

> 基于 HTML5 WebGL 的智慧城市；国务院在今年12月印发了《长江三角洲区域一体化发展规划纲要》(下文简称《纲要》)，并发出通知，要求各地区各部门结合实际认真贯彻落实（含 2 段代码）

**26.** [**基于 HTML5 WebGL 的 水泥工厂可视化系统**](https://juejin.cn/post/6844904122404044814)

> 基于 HTML5 WebGL 的 水泥工厂可视化系统；如今的制造行业，基于数据进行生产策略制定与管理已经成为一种趋势，特别是 工业4.0 的浪潮下，数据战略已经成为很多制造企业的优先战略，而数据可视化…（含 7 段代码）

**27.** [**基于 HTML5 WebGL 的地铁站 3D 可视化系统**](https://juejin.cn/post/6844903778395619341)

> 基于 HTML5 WebGL 的地铁站 3D 可视化系统；原文链接： [www.cnblogs.com](http://www.cnblogs.com)（含 7 段代码）

**28.** [**基于 HTML5 WebGL 智能城市的模拟运行**](https://juejin.cn/post/6844903824679763981)

> 基于 HTML5 WebGL 智能城市的模拟运行；也称为网络城市、数字化城市、信息城市（含 11 段代码）`,feishuUrl:"https://my.feishu.cn/docx/BO2bdAvV3oGnCZxjvEIcpwoonif"},{id:"fs-AgMSdwyzro5rIqxW27jc3ennnLh",category:"tech",title:"掘金收藏夹② Three.js 进阶 · 酷炫3D页面（12篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6946528710761644062 光影、tween 场景动画、火焰 logo、3D 地图、裸眼 3D、汽车展厅等进阶页面效果。 每篇要点与代码归档：`…",body:`> 来源：https://juejin.cn/collection/6946528710761644062  
> 光影、tween 场景动画、火焰 logo、3D 地图、裸眼 3D、汽车展厅等进阶页面效果。  
> 每篇要点与代码归档：\`kb/掘金6合集135篇/\`（本收藏夹各一个 md）。

**29.** [**Three.js 进阶之旅：模型光源结合生成明暗变化的创意页面-光与影之诗 💡**](https://juejin.cn/post/7148969678642102286)

> Three.js 进阶之旅：模型光源结合生成明暗变化的创意页面-光与影之诗 💡；本文为稀土掘金技术社区首发签约文章，14天内禁止转载，14天后未获授权禁止转载，侵权必究！（含 12 段代码）

**30.** [**threejs+tweenjs实现3d场景动画**](https://juejin.cn/post/7028780379649605646)

> threejs+tweenjs实现3d场景动画；随着前端越来越卷，对前端的要求也越来越高，从视觉效果上不断的迈向3d（含 12 段代码）

**31.** [**用Three.js打造酷炫3D个人网站（含源码）**](https://juejin.cn/post/6985033373857579045)

> 用Three.js打造酷炫3D个人网站（含源码）；原文地址： dev.to/mrryanfloyd…（含 4 段代码）

**32.** [**Three.js 火焰效果实现艾尔登法环动态logo 🔥**](https://juejin.cn/post/7077726955528781832)

> Three.js 火焰效果实现艾尔登法环动态logo 🔥；声明：本文涉及图文和模型素材仅用于个人学习、研究和欣赏，请勿二次修改、非法传播、转载、出版、商用、及进行其他获利行为（含 8 段代码）

**33.** [**可视化大屏-用threejs撸一个3d中国地图**](https://juejin.cn/post/7057808453263163422)

> 可视化大屏-用threejs撸一个3d中国地图；不想看繁琐步骤的，可以直接去github下载项目，如果可以顺便来个star哈哈（含 7 段代码）

**34.** [**ThreeJs 从基础入门到实现3D地球动画与智慧园区雏形**](https://juejin.cn/post/7037364678325960740)

> ThreeJs 从基础入门到实现3D地球动画与智慧园区雏形；本期论点: 元宇宙爆火的当下,webGL及其衍生技术将会如何参与共建元宇宙?（含 12 段代码）

**35.** [**教你用three.js写一个炫酷的3D登陆页面**](https://juejin.cn/post/7020571868314730532)

> 教你用three.js写一个炫酷的3D登陆页面；大家好，我是xx传媒严导（xx这两个字请自行脑补）（含 11 段代码）

**36.** [**Compose版来啦！仿自如裸眼3D效果**](https://juejin.cn/post/6992169168938205191)

> Compose版来啦！仿自如裸眼3D效果；这是我参与8月更文挑战的第2天，活动详情查看：8月更文挑战 前段时间自如团队实现了App裸眼3D效果，确实让人眼前一亮，昨天Nayuta 大佬使用Flutte…（含 9 段代码）

**37.** [**2天赚了4个W，手把手教你用Threejs搭建一个Web3D汽车展厅！**](https://juejin.cn/post/6981249521258856456)

> 2天赚了4个W，手把手教你用Threejs搭建一个Web3D汽车展厅！；本文已参与好文召集令活动，点击查看：后端、大前端双赛道投稿，2万元奖池等你挑战！（含 12 段代码）

**38.** [**三种前端实现VR全景看房的方案！说不定哪天就用得上！**](https://juejin.cn/post/6973865268426571784)

> 三种前端实现VR全景看房的方案！说不定哪天就用得上！；事情是这样的，前几天我接到一个外包工头的新需求，某品牌要搭建一个在线VR展厅，用户可以在手机上通过陀螺仪或者拖动来360度全景参观展厅，这个VR展…（含 12 段代码）

**39.** [**实现一个 360 全景的 N 种方案**](https://juejin.cn/post/6946448087225368589)

> 实现一个 360 全景的 N 种方案；本文来自飞猪前端同学@甜虾，教你用 N 种方式用 JS 实现一个 360 全景效果（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/AgMSdwyzro5rIqxW27jc3ennnLh"},{id:"fs-VFjodMSLgo26fIxqksJcnKhtnKg",category:"tech",title:"掘金收藏夹③ Vue3 / 前端工程化（51篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6916103970712879117 支付接入、PDF 预览、hook 封装、Vite 原理、配置化、Vue3 API 与学习方法论。 每篇要点与代码归档…",body:`> 来源：https://juejin.cn/collection/6916103970712879117  
> 支付接入、PDF 预览、hook 封装、Vite 原理、配置化、Vue3 API 与学习方法论。  
> 每篇要点与代码归档：\`kb/掘金6合集135篇/\`（本收藏夹各一个 md）。

**40.** [**支付 | 个人接入支付宝当面付实现web和h5支付（超详细步骤）**](https://juejin.cn/post/6934007551755304974)

> 支付 | 个人接入支付宝当面付实现web和h5支付（超详细步骤）；很多人或者很多业务都有接入支付宝支付或者微信支付的需要，但接入第三方支付（alipay、wxpay）一直都需要公司资质或者个体户等，使…（含 5 段代码）

**41.** [**Vue3 实现 PDF 文件在线预览功能**](https://juejin.cn/post/7105933034771185701)

> Vue3 实现 PDF 文件在线预览功能；持续创作，加速成长！这是我参与「掘金日新计划 · 6 月更文挑战」的第9天，点击查看活动详情（含 12 段代码）

**42.** [**【vue3】写hook三天，治好了我的组件封装强迫症。**](https://juejin.cn/post/7181712900094951483)

> 【vue3】写hook三天，治好了我的组件封装强迫症；我以前很喜欢封装组件，什么东西不喜欢别人的，总喜欢自己搞搞，这让人很有成就感，虽然是重复造轮子，但是能从无聊的crud业务中暂时解脱出来，对我来说…（含 12 段代码）

**43.** [**Pug -- 全新的 Vue 高效书写体验**](https://juejin.cn/post/7176624421761712187)

> Pug -- 全新的 Vue 高效书写体验；在年初 Vue3 刚成为 Vue 的默认版本时，在文档中看到了 Pug 的影子，虽然好奇，由于时间关系一直没能专心去尝试一下 Pug 在 Vue3 🀄️的体…（含 12 段代码）

**44.** [**花了一天的时间，地板式扫盲了vue3所有API盲点**](https://juejin.cn/post/7164159759619194893)

> 花了一天的时间，地板式扫盲了vue3所有API盲点；最近在一次理解vue项目的代码时，发现周一对好多API都不太熟悉

**45.** [**50天用vue3完成了50个web项目，我学到了什么?**](https://juejin.cn/post/7144929568132956174)

> 50天用vue3完成了50个web项目，我学到了什么?；我报名参加金石计划一期挑战——瓜分10万奖池，这是我的第1篇文章，点击查看活动详情（含 12 段代码）

**46.** [**前端配置化真香～上班又多了60%的摸🐟时间**](https://juejin.cn/post/7098211898990002207)

> 前端配置化真香～上班又多了60%的摸🐟时间；这篇文章是笔者曾经全盘负责了接近一年的广告投放系统沉淀下来的开发经验，大家各取所需，不喜勿喷～当然啦，有自己的见解、更好的建议的大牛朋友们，我们评论区见～h…（含 12 段代码）

**47.** [**深入理解Vite核心原理**](https://juejin.cn/post/7064853960636989454)

> Vite是新一代的前端构建工具，在尤雨溪开发Vue3.0的时候诞生；类似于Webpack+ Webpack-dev-server（含 10 段代码）

**48.** [**焕然一新的 Vue 3 中文文档要来了🎉** ](https://juejin.cn/post/7077701166397653028)

> 焕然一新的 Vue 3 中文文档要来了🎉；中文版翻译：staging-cn.vuejs.org

**49.** [**[点线面Vue3]把模板语法这条线串起来！（包含学习新技术的方法论）**](https://juejin.cn/post/6996654736652894222)

> [点线面Vue3]把模板语法这条线串起来！（包含学习新技术的方法论）；这是我参与8月更文挑战的第2天，活动详情查看：8月更文挑战（含 12 段代码）

**50.** [**Vite介绍和原理解析**](https://juejin.cn/post/6992200385561624607)

> Vite号称是 下一代的前端开发和构建工具 ，目前已经在前端社区里逐步开始流行起来了；它采用了全新的unbundle思想来提升整体的前端开发体验（含 12 段代码）

**51.** [**Vue后台管理系统怎么做权限验证和动态路由，谁来做？**](https://juejin.cn/post/6981031288803164173)

> Vue后台管理系统怎么做权限验证和动态路由，谁来做？；我好久都没有写过文章了，主要是因为还是觉得自己才疏学浅，如果把自己学到的东西以那种类似教程的形式写出来的话，怕误认子弟（含 5 段代码）

**52.** [**Element UI源码中学到的技巧**](https://juejin.cn/post/6966491047257964575)

> Element UI源码中学到的技巧；本文是azuo和萌妹俩的第三篇创作，内容创作@azuo😄，精神支持@大头萌妹😂（含 10 段代码）

**53.** [**vue实战中的一些小魔法**](https://juejin.cn/post/6966495817792389150)

> 已经好久好久没写过文章，上一次写应该是年前吧，可能是变懒了吧；最近都在看坑找坑，闲下来有点无聊，就想水一遍文章，打发一下时间...（含 12 段代码）

**54.** [**Vue3发布半年我不学，摸鱼爽歪歪，哎\\~就是玩儿**](https://juejin.cn/post/6955129410705948702)

> Vue3发布半年我不学，摸鱼爽歪歪，哎\\~就是玩儿；是从 Vue 2 开始学基础还是直接学 Vue 3 ？尤雨溪给出的答案是：“直接学 Vue 3 就行了，基础概念是一模一样的

**55.** [**从 0 开始手把手带你搭建一套规范的 Vue3.x 项目工程环境**](https://juejin.cn/post/6951649464637636622)

> 从 0 开始手把手带你搭建一套规范的 Vue3.x 项目工程环境；本项目完整的代码托管在 GitHub 仓库，欢迎点亮小星星 🌟🌟（含 12 段代码）

**56.** [**list和tree的相互转换**](https://juejin.cn/post/6952442048708345863)

> 最近在写项目的时候，遇到了现有的树状组件不能满足目前的需求，需要对树形组件进行（TreeSelect）扩展；扩展的功能主要是能够通过输入搜索关键字对树形结构进行过滤，在扩展的过程中遇到了数据结构的相互…（含 9 段代码）

**57.** [**一文带你掌握Vue3新特性，再也不怕面试官啦\\~**](https://juejin.cn/post/6952671223989927943)

> 一文带你掌握Vue3新特性，再也不怕面试官啦\\~；记录一下笔记，给各位小伙伴们分享一些常用的Vue3新特性及哪些方法发生了变更（含 12 段代码）

**58.** [**最新的vue面试题大全含源码级回答（vue3篇）**](https://juejin.cn/post/6951262189168623623)

> 最新的vue面试题大全含源码级回答（vue3篇）；接上篇的面试文章，vue2面试题大全含源码级回答 ，这篇讲讲vue3常见的面试题及回答（含 12 段代码）

**59.** [**不要再用vue2的思维写vue3了**](https://juejin.cn/post/6946387745208172558)

> 升级Vue3后，让人最脑壳疼的应该是新的Compostion API语法，他的难点不是语法，而是他提供了全新的组织代码的思维方式；我刚从Vue2转到Vue3时，代码都严格的遵循Compostion A…（含 1 段代码）

**60.** [**Vue移动端项目中页面缓存实现**](https://juejin.cn/post/6944962862410367006)

> 在移动端中，页面跳转之间的缓存是必备的一个需求；从首页进入列表页，列表页需要刷新，而从详情页返回列表页，列表页则需要保持页面缓存（含 9 段代码）

**61.** [**一个透传技巧，治好了我的重度代码洁癖**](https://juejin.cn/post/6939684549450268680)

> 一个透传技巧，治好了我的重度代码洁癖；透传是一个通讯层面的概念，指的是在通讯中不管传输的业务内容如何，只负责将传输的内容由源地址传输到目的地址，而不对业务数据内容做任何改变（含 6 段代码）

**62.** [**Vue3丨进一步了解这 20 个响应式 API，写码如有神**](https://juejin.cn/post/6926776849066360846)

> Vue3丨进一步了解这 20 个响应式 API，写码如有神；在 Vue2 中，个人觉得对于数据的操作比较 “黑盒”（含 12 段代码）

**63.** [**【阮一峰推荐】学习 vue3 源码的利器**](https://juejin.cn/post/6925668019884523534)

> 【阮一峰推荐】学习 vue3 源码的利器；哈喽，大家好，今天给大家推荐一个学习 vue3 源码的最佳利器（含 1 段代码）

**64.** [**关于vue3+ts在实践中的一些分享**](https://juejin.cn/post/6922506462409261069)

> 关于vue3+ts在实践中的一些分享；我认为现在是写最这篇文章最好的时刻了（含 1 段代码）

**65.** [**Vue3源码（二）：从源码来看Vue3新特性**](https://juejin.cn/post/6921945008136257550)

> Vue3源码（二）：从源码来看Vue3新特性；作者: 徐จุ๊บ，未经授权禁止转载（含 12 段代码）

**66.** [ **Vue 3 和 Webpack 5 来了，手动搭建的知识该更新了**](https://juejin.cn/post/6921161482663100423)

> Vue 3 和 Webpack 5 来了，手动搭建的知识该更新了；想必绝大多数用 Vue 开发过项目的同学，或多或少会有以下两种情况：（含 12 段代码）

**67.** [**使用vue3重构拼图游戏,真香!**](https://juejin.cn/post/6920464793900384270)

> 花了两天时间，重构了项目中的一个拼图小游戏（又名数字华容道），为了方便使用抽离成了独立组件，效果如下：；原有拼图游戏是通过开源代码加以改造，使用的是 vue2（含 11 段代码）

**68.** [**vuex4都beta了，vuex5还会远吗？**](https://juejin.cn/post/6920118166224666632)

> vuex4都beta了，vuex5还会远吗？；随着vue3的出现，vue社区的其他核心包都进行了对于vue3的升级支持，例如vue-router、vuex等（含 12 段代码）

**69.** [**Vue3 的学习教程汇总、源码解释项目、支持的 UI 组件库、优质实战项目**](https://juejin.cn/post/6920070789614501896)

> Vue3 的学习教程汇总、源码解释项目、支持的 UI 组件库、优质实战项目；大家好，我是你们的 猫哥，一个不喜欢吃鱼、又不喜欢喵 的超级猫 \\~

**70.** [**预加载 prerender-spa-plugin**](https://juejin.cn/post/6919724627363102734)

> 预加载 prerender-spa-plugin；这是在vue-cli4 + vue 3.0的基础下实现的预加载（含 3 段代码）

**71.** [**【Vue-Element-Admin 分析】- 04 图标组件是怎么工作的？**](https://juejin.cn/post/6919778722719465479)

> 【Vue-Element-Admin 分析】- 04 图标组件是怎么工作的？；【Vue-Element-Admin 分析】- 01 Mock 是怎么实现的？（含 5 段代码）

**72.** [**速度与激情之 Vite 初体验**](https://juejin.cn/post/6919053614711308301)

> 梁晓莹，一只喜欢游泳&&读书的猪猪女孩；大家最近学习 Vue3 学废了吗？尤雨溪尤大大马不停蹄地又给大家送来了专门为 Vue3 打造的开发利器 — Vite（含 12 段代码）

**73.** [**看完这篇文章，Vue3一点也不难！**](https://juejin.cn/post/6919748637908008967)

> 感觉时间好快啊，也有一个月多没更文了；开启2021年之旅，这篇文章是2021年首发...希望读者掘友多多支持哈\\~（含 12 段代码）

**74.** [**React、Vue2、Vue3的三种Diff算法**](https://juejin.cn/post/6919376064833667080)

> React、Vue2、Vue3的三种Diff算法；本文章不讲解vDom实现，mount挂载，以及render函数（含 12 段代码）

**75.** [**从0到1去搭建一个适合自己公司的微前端架构**](https://juejin.cn/post/6918576380309602317)

> 从0到1去搭建一个适合自己公司的微前端架构；一、为什么要改造成走微前端的开发模式？（含 12 段代码）

**76.** [**从 Composition API 源码分析 getCurrentInstance() 为何返回 null**](https://juejin.cn/post/6918365587248775175)

> 从 Composition API 源码分析 getCurrentInstance() 为何返回 null；如果同学们已经开始使用 Composition API，那么我们可能都会遇到类似的问题，那就…（含 3 段代码）

**77.** [**Vue3丨TS丨7 个思路封装一个灵活的 Modal 对话框**](https://juejin.cn/post/6916362519279829005)

> Vue3丨TS丨7 个思路封装一个灵活的 Modal 对话框；一个灵活的，足够抽象的组件可以使我们提高编码效率，规范代码，统一 UI 风格...，在 Vue3 中，我们以常见的 Modal 对话框组件…（含 12 段代码）

**78.** [**[Vue官方教程笔记]- 尤雨溪手写mini-vue**](https://juejin.cn/post/6911897255087702030)

> [Vue官方教程笔记]- 尤雨溪手写mini-vue；上周发了 【Vue3官方教程】🎄万字笔记 | 同步导学视频 1050赞（含 12 段代码）

**79.** [**为什么 Vue3 选择了 CSS 变量**](https://juejin.cn/post/6916298446638940173)

> 为什么 Vue3 选择了 CSS 变量；为什么 Vue3 选择了 CSS 变量（含 12 段代码）

**80.** [**Vue 3 项目实战总结**](https://juejin.cn/post/6917907347452985352)

> 作为今年前端圈中最大的新闻之一，vue 3 的正式版的发布引起了几乎所有前端 er 的围观；步入 2021 年，我开始在项目中使用 vue 3 进行开发（含 9 段代码）

**81.** [**如何在 Vite 中使用 Element UI + Vue 3**](https://juejin.cn/post/6917875965079060493)

> 如何在 Vite 中使用 Element UI + Vue 3；在上篇文章《2021新年 Vue3.0 + Element UI 尝鲜小记》里，我们尝试使用了 Vue CLI 创建 Vue 3 + E…（含 4 段代码）

**82.** [**体验Vue3.0,　仿一个网易云音乐客户端**](https://juejin.cn/post/6917575631446704135)

> 体验Vue3.0,　仿一个网易云音乐客户端；体验Vue3.0,　仿一个网易云音乐客户端

**83.** [**使用Vue3的CompositionAPI来优化代码量**](https://juejin.cn/post/6917592199140458504)

> 使用Vue3的CompositionAPI来优化代码量；在我的开源项目中有一个组件是用来发送消息和展示消息的，这个组件的逻辑很复杂也是我整个项目的灵魂所在，单文件代码有1100多行（含 12 段代码）

**84.** [**【前端工程化基础 - CLI 篇】Vue CLI 是如何实现的**](https://juejin.cn/post/6916303253487484942)

> 【前端工程化基础 - CLI 篇】Vue CLI 是如何实现的；【前端工程化基础 - CLI 篇】系列文章，持续更新中：（含 12 段代码）

**85.** [**搭建自己的脚手架—快速生成前端工程**](https://juejin.cn/post/6844903607855235079)

> 我平时工作项目较多，所以我通过webpack搭建了自己的前端工程（x-build），主要是编译stylus、jade、es6，自适应解决方案，还有一些自己写的一些插件；做新的项目时，每次复制文件夹，然…（含 8 段代码）

**86.** [**基于Vue的前端架构，我做了这15点**](https://juejin.cn/post/6901466994478940168)

> 基于Vue的前端架构，我做了这15点；本篇文章针对于 vue2，目前正在基于 vue3 做一个开源的脚手架，如果有感兴趣的同学，可以来这里贡献代码（含 12 段代码）

**87.** [**做了一夜动画，就为让大家更好的理解Vue3的Composition Api**](https://juejin.cn/post/6890545920883032071)

> 做了一夜动画，就为让大家更好的理解Vue3的Composition Api；众所周知，Vue3.0带来了一个全新的特性——Composition API

**88.** [**Vue3.0全球发布会干货总结**](https://juejin.cn/post/6875236411349008398)

> 观看Vue3全球发布会的总结笔记，翻译水平有限大家海涵；先来一波我杨哥的视频普及一下 Vue3知识

**89.** [**可视化拖拽组件库一些技术要点原理分析**](https://juejin.cn/post/6908502083075325959)

> 可视化拖拽组件库一些技术要点原理分析；为了让本文更加容易理解，我将以上技术要点结合在一起写了一个可视化拖拽组件库 DEMO：（含 12 段代码）

**90.** [**【Vue3官方教程】🎄万字笔记 | 同步导学视频**](https://juejin.cn/post/6909247394904702984)

> 【Vue3官方教程】🎄万字笔记 | 同步导学视频；🔥原版视频 + 杨村长和然叔的总结分析视频（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/VFjodMSLgo26fIxqksJcnKhtnKg"},{id:"fs-JPwIdrENGoCi3zxsV82cHC3intd",category:"tech",title:"掘金收藏夹④ Web 游戏开发（7篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6953586509517701127 五子棋、3D 火车、Dice Crush、Canvas 小游戏、2048 等 Web 游戏实战。 每篇要点与代码归档…",body:`> 来源：https://juejin.cn/collection/6953586509517701127  
> 五子棋、3D 火车、Dice Crush、Canvas 小游戏、2048 等 Web 游戏实战。  
> 每篇要点与代码归档：\`kb/掘金6合集135篇/\`（本收藏夹各一个 md）。

**91.** [**公司内部技术分享，我写了一个五子棋**](https://juejin.cn/post/7275934458133528617)

> 经常和朋友玩「五子棋」微信小游戏双人对战，我就在想为什么不自己开发一个呢？正赶上公司这周的内部技术分享会排到我了，我就写了一个五子棋；在线体验地址 和 github源码 见文末（含 12 段代码）

**92.** [**码上开火车-Three.js 3D Web 游戏案例分享**](https://juejin.cn/post/7165586370814017549)

> 码上开火车-Three.js 3D Web 游戏案例分享；码上开火车是一款 3D 单机策略游戏（含 3 段代码）

**93.** [**我们用48h，合作创造了一款Web游戏：Dice Crush，参加国际赛事**](https://juejin.cn/post/7122345627307999263)

> 我们用48h，合作创造了一款Web游戏：Dice Crush，参加国际赛事；我正在参加「创意开发 投稿大赛」详情请看：掘金创意开发大赛来了！

**94.** [**为了让你们进阶Canvas，我花7小时写了3个有趣的小游戏！！！**](https://juejin.cn/post/6989003710030413838)

> 为了让你们进阶Canvas，我花7小时写了3个有趣的小游戏！！！；「本文已参与好文召集令活动，点击查看：后端、大前端双赛道投稿，2万元奖池等你挑战！」（含 12 段代码）

**95.** [**80行代码教你用Node+TypeScript写一个心灵预测魔术的终端应用**](https://juejin.cn/post/6961214445158662151)

> 80行代码教你用Node+TypeScript写一个心灵预测魔术的终端应用；中学有一段时间痴迷于各种魔术,课间给女同学变魔术炫技,放学就苦练魔术还有花式切牌,.后来,魔术在我的世界里沉沦了好一段时间,…（含 3 段代码）

**96.** [**【游戏系列】用js+html+css实现web端的2048小游戏**](https://juejin.cn/post/6956115296058867720)

> 【游戏系列】用js+html+css实现web端的2048小游戏；前几年2048小游戏风靡一时，很多人下载这个游戏玩，但是作为一个合格且没多少头发的程序员，不应该想一想，这个游戏否是可以自己实现呢？（含 6 段代码）

**97.** [**所有前端都要看的2D游戏化互动入门基础知识**](https://juejin.cn/post/6953511821420527630)

> 所有前端都要看的2D游戏化互动入门基础知识；现在越来越多的公司和APP开始使用游戏化的方式去做产品了，所谓游戏化，是指在非游戏环境中将游戏的思维和游戏的机制进行整合运用，以引导用户互动和使用的方法（含 6 段代码）`,feishuUrl:"https://my.feishu.cn/docx/JPwIdrENGoCi3zxsV82cHC3intd"},{id:"fs-HSSzduTmBoNnNtxH9wIcsPrKnMg",category:"tech",title:"掘金收藏夹⑤ 前端面试 · 大厂面经（19篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6916102439045169159 JS/Vue 面试题、自检清单、阿里/网易/字节等大厂面经与详解。 每篇要点与代码归档：`kb/掘金6合集135篇/…",body:`> 来源：https://juejin.cn/collection/6916102439045169159  
> JS/Vue 面试题、自检清单、阿里/网易/字节等大厂面经与详解。  
> 每篇要点与代码归档：\`kb/掘金6合集135篇/\`（本收藏夹各一个 md）。

**98.** [**两年前端的2022：24岁、辗转三省、进入阿里**](https://juejin.cn/post/7177207701326774327)

> 两年前端的2022：24岁、辗转三省、进入阿里；「回顾2022，展望2023，我正在参与2022年终总结征文大赛活动」

**99.** [**那些高级/资深的前端是如何回答JavaScript面试题的 （一）**](https://juejin.cn/post/6971727286856843295)

> 那些高级/资深的前端是如何回答JavaScript面试题的 （一）；经验源自各大面市场，少部分别人面我，大部分我面别人（含 9 段代码）

**100.** [**网易前端面试（灵犀部门）**](https://juejin.cn/post/7087435520993099783)

> 更多面试记录，查看我的专栏--面试记录；灵犀部门从网上查到的资料业务主要是协同办公（含 3 段代码）

**101.** [**一个合格(优秀)的前端都应该阅读这些文章**](https://juejin.cn/post/6844903896637259784)

> 一个合格(优秀)的前端都应该阅读这些文章；原文地址：Nealyang/PersonalBlog

**102.** [**一名【合格】前端工程师的自检清单**](https://juejin.cn/post/6844903830887366670)

> 前端开发是一个非常特殊的行业，它的历史实际上不是很长，但是知识之繁杂，技术迭代速度之快是其他技术所不能比拟的；winter在他的《重学前端》课程中提到：

**103.** [**30 道 Vue 面试题，内含详细讲解（涵盖入门到精通，自测 Vue 掌握程度）**](https://juejin.cn/post/6844903918753808398)

> 30 道 Vue 面试题，内含详细讲解（涵盖入门到精通，自测 Vue 掌握程度）；本文以前端面试官的角度出发，对 Vue 框架中一些重要的特性、框架的原理以问题的形式进行整理汇总，意在帮助作者及读者自…（含 12 段代码）

**104.** [**字节的一个小问题 npm 和 yarn不一样吗？** ](https://juejin.cn/post/7060844948316225572)

> 字节的一个小问题 npm 和 yarn不一样吗？；对于这个问题,我突然被问到的时候,会有一点很不知所措的感觉（含 3 段代码）

**105.** [**腾讯二面：现在要你实现一个埋点监控SDK，你会怎么设计？**](https://juejin.cn/post/7085679511290773534)

> 腾讯二面：现在要你实现一个埋点监控SDK，你会怎么设计？；这是小伙伴上周被问到的一个综合性设计题，如果是没有用过埋点监控系统，或者没有深入了解，基本就凉凉（含 10 段代码）

**106.** [**字节跳动最爱问的智力题你会几道？**](https://juejin.cn/post/6991298043261911071)

> 在面试过程中，智力题的考察也经常出现，这种题的特点是如果你看过，那么很容易就能做出来，如果没加过那可能在面试过程中不太容易做出来，所以在面试过程中恰好问到看过的题也不要马上答出来，还是要假装思考一下，…

**107.** [**最新的前端大厂面经（详解答案）**](https://juejin.cn/post/7004638318843412493)

> 整理不易 如果觉得本文有帮助 记得点赞三连哦 十分感谢！；1 从输入一个 URL 地址到浏览器完成渲染的整个过程（含 12 段代码）

**108.** [**前端劝退之前端知识体系（前端面试体系）**](https://juejin.cn/post/6994657097220620319)

> 前端劝退之前端知识体系（前端面试体系）；虽然马上就要金九银十了，面试的人应该不少，虽然我也有在面，写文的目的主要是梳理下知识，能对复习有点帮助就行，本文主要针对前端知识体系相关，涉及的内容有：

**109.** [**1.6W字！梳理50道经典计算机网络面试题（收藏版）**](https://juejin.cn/post/6988794419910541348)

> 1.6W字！梳理50道经典计算机网络面试题（收藏版）；金九银十马上要到了，整理了50道计算机网络面试题，每一道都非常的经典，大厂也非常喜欢问（含 6 段代码）

**110.** [**最全的 Vue 面试题+详解答案**](https://juejin.cn/post/6961222829979697165)

> 整理不易 如果觉得本文有帮助 记得点赞三连哦 十分感谢！；MVC 全名是 Model View Controller，是模型(model)－视图(view)－控制器(controller)的缩写，一种…（含 12 段代码）

**111.** [**金三银四的前端社招面经**](https://juejin.cn/post/6939774328858738696)

> 目前工作快四年，年后投了一波简历，这里整理了一下新鲜出炉的前端面经，需要的可以自取；你们服务是怎么部署的？Node Agent 做了什么工作？

**112.** [**字节跳动最爱考的前端面试题：JavaScript 基础**](https://juejin.cn/post/6934500357091360781)

> 字节跳动最爱考的前端面试题：JavaScript 基础；注意：每道题前面出现的 (xx) 数字代表这道题出现的频次，此 JS 基础是基于 30+ 篇前端面经整理出的问题和对应的回答、参考链接等（含 12 段代码）

**113.** [**阿里面试官的”说一下从url输入到返回请求的过程“问的难度就是不一样！**](https://juejin.cn/post/6928677404332425223)

> 阿里面试官的”说一下从url输入到返回请求的过程“问的难度就是不一样！；年前准备换工作，总结了一波面试最频繁的面试问题跟大家交流（含 3 段代码）

**114.** [**vue2.x高阶问题，你能答多少**](https://juejin.cn/post/6921911974611664903)

> 有句老话说，在父母那里我们永远是孩子，同样在各位大佬这里，我永远是菜鸡🐣🐣🐣；种一棵树，最好的时机是十年前，其次是现在（含 6 段代码）

**115.** [**高级知识点（持续更新）**](https://juejin.cn/post/6917816624040902670)

> 基础知识点地址（持续更新）： juejin.cn/post/686307…；Loader本质就是一个函数，在该函数中对接收到的内容进行转换，返回转换后的结果（含 12 段代码）

**116.** [**震惊！前端300基础面试题+答案、分类学习整理（良心制作）持续更新**](https://juejin.cn/post/6914831351271292936)

> 震惊！前端300基础面试题+答案、分类学习整理（良心制作）持续更新；注：花半个月时间，重学基础，学习完、整理完、总结归纳完，痛并快乐着（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/HSSzduTmBoNnNtxH9wIcsPrKnMg"},{id:"fs-WitLdX5oXoayBTxTT8VcgykwnDc",category:"tech",title:"掘金收藏夹⑥ JS 进阶 · 手写题 · 正则 · 小游戏（19篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6916117925791432712 JS 单行代码、飞机大战、装饰器、正则、36 个手写题、录屏工具等。 每篇要点与代码归档：`kb/掘金6合集135篇…",body:`> 来源：https://juejin.cn/collection/6916117925791432712  
> JS 单行代码、飞机大战、装饰器、正则、36 个手写题、录屏工具等。  
> 每篇要点与代码归档：\`kb/掘金6合集135篇/\`（本收藏夹各一个 md）。

**117.** [**我写这10+个JavaScript单行代码，被组长夸代码写得优雅！**](https://juejin.cn/post/7145623660680708104)

> 我写这10+个JavaScript单行代码，被组长夸代码写得优雅！；我报名参加金石计划1期挑战——瓜分10万奖池，这是我的第2篇文章，点击查看活动详情（含 12 段代码）

**118.** [**用原生JS写一个飞机大战小游戏**](https://juejin.cn/post/7127553483594530846)

> 携手创作，共同成长！这是我参与「掘金日新计划 · 8 月更文挑战」的第1天，点击查看活动详情 >>；之前写的小游戏都是面向过程的编程思想写的 , 但是JS毕竟是一个基于对象的语言 , 于是我想用面向对…（含 6 段代码）

**119.** [**前端冷知识-装饰器**](https://juejin.cn/post/6965428382284644388)

> 装饰器这个名词，如果不是写angular、nest的其他前端同学应该都不怎么熟悉，简单来说，装饰器就是函数，提供了某种特定的功能，用于描述类、方法、属性、参数，为其添加更加强大的功能，同时与原有逻辑进…（含 9 段代码）

**120.** [**正则基础小结，一张图就够了**](https://juejin.cn/post/6946808906169450504)

> 查找特定字符，替换特定文本，数据有效性的验证，以及看框架源码等，或多或少都会用到正则表达式；文章能了解：如何创建正则，如何理解编写正则，以及常用方法（含 9 段代码）

**121.** [**死磕 36 个 JS 手写题（搞懂后，提升真的大）**](https://juejin.cn/post/6946022649768181774)

> 死磕 36 个 JS 手写题（搞懂后，提升真的大）；作为一个程序员，代码能力毋庸置疑是非常非常重要的，就像现在为什么大厂面试基本都问什么 API 怎么实现可见其重要性（含 12 段代码）

**122.** [**身份证号校验规则最全总结（保证干湿分离）**](https://juejin.cn/post/6925438445871431688)

> 身份证号校验规则最全总结（保证干湿分离）；前两天测试小姐姐突然找到我，说我的表单校验是不是有问题，为什么一个格式很标准的身份证号校验总是提示校验失败呢？能改一下校验吗,不能然每次都要使用她的真实身份证…（含 6 段代码）

**123.** [**进阶的正则表达式**](https://juejin.cn/post/6919787265489109005)

> “如果你有一个问题想到可以用正则来解决，那么你现在有两个问题了；正则表达式是用于匹配字符串中字符组合的模式（含 12 段代码）

**124.** [**基于websocket、rabbitmq、nest构建即时通讯(一)——单聊设计篇**](https://juejin.cn/post/6918659348109459464)

> 基于websocket、rabbitmq、nest构建即时通讯(一)——单聊设计篇；基于websocket和消息队列构建即时聊天系统（个人基于node的微服务的实践项目）（含 7 段代码）

**125.** [**这些 JS 中强大的操作符，总有几个你没听说过**](https://juejin.cn/post/6918902650964557838)

> 这些 JS 中强大的操作符，总有几个你没听说过；JS 里的操作符大家每天都在使用，还有一些 ES2020、ES2021 新加的实用操作符，这些共同构成了 JS 灵活的语法生态（含 12 段代码）

**126.** [**基于H5的录屏工具开发**](https://juejin.cn/post/6915287057795874824)

> WebRTC是谷歌于2011年开源的一个音视频处理引擎，可以实时的进行视频数据的采集，也就是说可以做直播，也可以做桌面录屏，桌面分享；首先在页面中创建一个video标签，用于展示录屏的内容，再创建四个…（含 8 段代码）

**127.** [**「多图预警」那些年，被blob虐过的程序猿觉醒了！**](https://juejin.cn/post/6916675943343849479)

> 「多图预警」那些年，被blob虐过的程序猿觉醒了！；本文以图文的方式深入浅出二进制的概念，前面的概念描述较为枯燥，但是非常重要！希望大家耐心往下看，后面有惊喜，定能让您虎躯一震\\~😉（含 12 段代码）

**128.** [**一个防止你多次调用接口的小轮子**](https://juejin.cn/post/6916424686926888968)

> 通过oneHandle可以创造出4中时效性的缓存；oneHandle(fn): 并发时效性（含 3 段代码）

**129.** [**必学必会-音频和视频 | 七日打卡**](https://juejin.cn/post/6918011549231775751)

> 哪吒人生信条：如果你所学的东西 处于喜欢 才会有强大的动力支撑；把你的前端拿捏得死死的，每天学习得爽爽的，微信搜索【程序员哆啦A梦】关注这个不一样的程序员，如果你所学的东西 处于喜欢 才会有强大的动力…（含 12 段代码）

**130.** [**浏览器的重绘与回流  |  七日打卡**](https://juejin.cn/post/6917820378211418119)

> 学习重绘和回流前，需要先了解浏览器的渲染原理；将 DOM 与 CSSOM 合并成一个渲染树

**131.** [**聊一聊，面试为什么大厂钟爱问源码，真的是（问）造火箭=>（做）拧螺丝？如何读源码？**](https://juejin.cn/post/6917059190548594696)

> 聊一聊，面试为什么大厂钟爱问源码，真的是（问）造火箭=>（做）拧螺丝？如何读源码？；最近身边不少玩的不错的同事跳槽，闲聊时候总会提到面试过程，提到最多的就是面试官问源码

**132.** [**玩转js正则表达式**](https://juejin.cn/post/6915261479784546318)

> 正则表达式是用于匹配字符串中字符组合的模式，即实现对字符串中的信息进行查找、替换和提取操作；下面是我对js中正则表达式的整理与总结（含 12 段代码）

**133.** [**前端高效开发必备的 js 库梳理**](https://juejin.cn/post/6898962197335490573)

> 之前有很多人问学好前端需要学习哪些 js 库, 主流框架应该学 vue 还是 react ? 针对这些问题, 笔者来说说自己的看法和学习总结.；首先我觉得在学习任何知识之前必须要有一个明确的学习目标,…

**134.** [**前端面试：H5 如何清除Input输入框多次输入的历史记录？**](https://juejin.cn/post/6844903825963221006)

> 前端面试：H5 如何清除Input输入框多次输入的历史记录？；如何清除Input输入框多次输入的历史记录？（含 4 段代码）

**135.** [**10个很棒的 JavaScript 字符串技巧**](https://juejin.cn/post/6913691919386312712)

> 10个很棒的 JavaScript 字符串技巧；作者：Kai 译者：前端小智 来源：dev（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/WitLdX5oXoayBTxTT8VcgykwnDc"},{id:"fs-Y1K1d2RTAo1kKexEI1jckbPxnCg",category:"tech",title:"掘金收藏夹·3D / Three.js（12篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6946528710761644062 Three.js 3D 页面实战：官网复刻、光影、tween 动画、粒子等（与上批 webgl-showcase 合…",body:`> 来源：https://juejin.cn/collection/6946528710761644062  
> Three.js 3D 页面实战：官网复刻、光影、tween 动画、粒子等（与上批 webgl-showcase 合集重复，仅归档）。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**1.** [**复刻国外顶尖科技公司的机器人🤖🤖🤖 官网？！HeroSection 经典复刻 ! ! ! (Three.js)**](https://juejin.cn/post/7484922528239206415)

> 复刻国外顶尖科技公司的机器人🤖🤖🤖 官网？！HeroSection 经典复刻 ! ! ! (Three.js)；欢迎阅读本篇文章！在深入探讨 Three.js 和 Shader (GLSL) 的进阶内…（含 12 段代码）

**2.** [**Three.js 进阶之旅：模型光源结合生成明暗变化的创意页面-光与影之诗 💡**](https://juejin.cn/post/7148969678642102286)

> Three.js 进阶之旅：模型光源结合生成明暗变化的创意页面-光与影之诗 💡；本文为稀土掘金技术社区首发签约文章，14天内禁止转载，14天后未获授权禁止转载，侵权必究！（含 12 段代码）

**3.** [**threejs+tweenjs实现3d场景动画**](https://juejin.cn/post/7028780379649605646)

> threejs+tweenjs实现3d场景动画；随着前端越来越卷，对前端的要求也越来越高，从视觉效果上不断的迈向3d（含 12 段代码）

**4.** [**用Three.js打造酷炫3D个人网站（含源码）**](https://juejin.cn/post/6985033373857579045)

> 用Three.js打造酷炫3D个人网站（含源码）；原文地址： dev.to/mrryanfloyd…（含 4 段代码）

**5.** [**Three.js 火焰效果实现艾尔登法环动态logo 🔥**](https://juejin.cn/post/7077726955528781832)

> Three.js 火焰效果实现艾尔登法环动态logo 🔥；声明：本文涉及图文和模型素材仅用于个人学习、研究和欣赏，请勿二次修改、非法传播、转载、出版、商用、及进行其他获利行为（含 8 段代码）

**6.** [**可视化大屏-用threejs撸一个3d中国地图**](https://juejin.cn/post/7057808453263163422)

> 可视化大屏-用threejs撸一个3d中国地图；不想看繁琐步骤的，可以直接去github下载项目，如果可以顺便来个star哈哈（含 7 段代码）

**7.** [**ThreeJs 从基础入门到实现3D地球动画与智慧园区雏形**](https://juejin.cn/post/7037364678325960740)

> ThreeJs 从基础入门到实现3D地球动画与智慧园区雏形；本期论点: 元宇宙爆火的当下,webGL及其衍生技术将会如何参与共建元宇宙?（含 12 段代码）

**8.** [**教你用three.js写一个炫酷的3D登陆页面**](https://juejin.cn/post/7020571868314730532)

> 教你用three.js写一个炫酷的3D登陆页面；大家好，我是xx传媒严导（xx这两个字请自行脑补）（含 11 段代码）

**9.** [**Compose版来啦！仿自如裸眼3D效果**](https://juejin.cn/post/6992169168938205191)

> Compose版来啦！仿自如裸眼3D效果；这是我参与8月更文挑战的第2天，活动详情查看：8月更文挑战 前段时间自如团队实现了App裸眼3D效果，确实让人眼前一亮，昨天Nayuta 大佬使用Flutte…（含 9 段代码）

**10.** [**2天赚了4个W，手把手教你用Threejs搭建一个Web3D汽车展厅！**](https://juejin.cn/post/6981249521258856456)

> 2天赚了4个W，手把手教你用Threejs搭建一个Web3D汽车展厅！；本文已参与好文召集令活动，点击查看：后端、大前端双赛道投稿，2万元奖池等你挑战！（含 12 段代码）

**11.** [**三种前端实现VR全景看房的方案！说不定哪天就用得上！**](https://juejin.cn/post/6973865268426571784)

> 三种前端实现VR全景看房的方案！说不定哪天就用得上！；事情是这样的，前几天我接到一个外包工头的新需求，某品牌要搭建一个在线VR展厅，用户可以在手机上通过陀螺仪或者拖动来360度全景参观展厅，这个VR展…（含 12 段代码）

**12.** [**实现一个 360 全景的 N 种方案**](https://juejin.cn/post/6946448087225368589)

> 实现一个 360 全景的 N 种方案；本文来自飞猪前端同学@甜虾，教你用 N 种方式用 JS 实现一个 360 全景效果（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/Y1K1d2RTAo1kKexEI1jckbPxnCg"},{id:"fs-RtOUd1tCZooy2IxXCj8cbGLznVh",category:"tech",title:"掘金收藏夹·业务（3篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/7330090454853369895 前端业务开发方法论：业务系统设计、烂代码治理、业务理解。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹…",body:`> 来源：https://juejin.cn/collection/7330090454853369895  
> 前端业务开发方法论：业务系统设计、烂代码治理、业务理解。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**13.** [**if 我是前端 Leader, 前端业务开发做不做设计？**](https://juejin.cn/post/7287142071357784119)

> if 我是前端 Leader, 前端业务开发做不做设计？；《if 我是前端 Leader 系列》已经好久没更新了，我这两三年都去哪了?（含 6 段代码）

**14.** [**梳理拯救烂怂代码？我是这么做的**](https://juejin.cn/post/7328250113791868980)

> 博客：blog.ktdaddy.com/；这几天的小猫心情还不错，修完了"幂等事件的bug"，填完了"缓存击穿的坑"，前两天组长交代给他的“整理一份系统现状报告”任务也算是有了思路,阴霾终于散去（含 9 段代码）

**15.** [**做完这五件事，还怕吃不透老业务系统？**](https://juejin.cn/post/7326268968959197211)

> 做完这五件事，还怕吃不透老业务系统？；接二连三地背锅让小猫的内心受到了前所未有的打击`,feishuUrl:"https://my.feishu.cn/docx/RtOUd1tCZooy2IxXCj8cbGLznVh"},{id:"fs-O96GdFOT4oZO1NxglA2cWSeJnRh",category:"tech",title:"掘金收藏夹·项目（6篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/7127189028541038628 前端项目实战：监控平台搭建、知识沉淀工具、PC 端界面欣赏。 每篇要点与代码归档：`kb/掘金lovelybo27收…",body:`> 来源：https://juejin.cn/collection/7127189028541038628  
> 前端项目实战：监控平台搭建、知识沉淀工具、PC 端界面欣赏。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**16.** [**用真心打造一个沉淀知识的工具，为学渣如我的道友们，提供助力**](https://juejin.cn/post/7161020844372656135)

> 用真心打造一个沉淀知识的工具，为学渣如我的道友们，提供助力；本文为稀土掘金技术社区首发签约文章，14天内禁止转载，14天后未获授权禁止转载，侵权必究！（含 3 段代码）

**17.** [**如何从0到1搭建前端监控平台**](https://juejin.cn/post/7172072612430872584)

> 常常会苦恼，平常做的项目很普通，没啥亮点；面试中也经常会被问到：做过哪些亮点项目吗？（含 12 段代码）

**18.** [**分享 11 张巨好看的PC端界面！！！**](https://juejin.cn/post/7140193310966022175)

> 分享 11 张巨好看的PC端界面！！！；今天给大家带来了11张我觉得不论从视觉效果还是页面布局的维度都特别nice的11个pc偏管理端的界面，希望大家可以在平时开发没有灵感时用来做参考

**19.** [**React版/Vue版都齐了，不一样的开源后台管理系统坐等你来开箱**](https://juejin.cn/post/7130440554516578317)

> React版/Vue版都齐了，不一样的开源后台管理系统坐等你来开箱；本项目主要基于Elux+Antd构建，包含React版本和Vue版本，旨在提供给大家一个简单基础、开箱即用的后台管理系统通用模版，主…（含 12 段代码）

**20.** [**Vue3 实现网页背景水印功能**](https://juejin.cn/post/7126734249561948174)

> 经常有一些公司和组织出于系统文件或信息安全保密的需要，需要在系统网页上增加带有个人标识（系统账号或个人信息）的水印，可以简单防止截图外传；首先我们来看这样一个水印功能的实现思路，通常是在我们原有的网页…（含 8 段代码）

**21.** [**高仿项目协作工具【Worktile】，从零带你一步步实现组织架构、网盘、消息、项目、审批等功能**](https://juejin.cn/post/7126682740505706509)

> 高仿项目协作工具【Worktile】，从零带你一步步实现组织架构、网盘、消息、项目、审批等功能；我正在参与掘金创作者训练营第5期，\\*\\*\\*\\*点击了解活动详情（含 4 段代码）`,feishuUrl:"https://my.feishu.cn/docx/O96GdFOT4oZO1NxglA2cWSeJnRh"},{id:"fs-PsFqdxNdIo8GXkxLAstcC5YMnCo",category:"tech",title:"掘金收藏夹·ES6（10篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6917900990465179661 ES6 深度：async/try-catch、Proxy/Reflect、Promise 模块解析。 每篇要点与代码…",body:`> 来源：https://juejin.cn/collection/6917900990465179661  
> ES6 深度：async/try-catch、Proxy/Reflect、Promise 模块解析。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**22.** [**如何给所有的async函数添加try/catch？**](https://juejin.cn/post/7155434131831128094)

> 如何给所有的async函数添加try/catch？；阿里三面的时候被问到了这个问题，当时思路虽然正确，可惜表述的不够清晰（含 12 段代码）

**23.** [**ES6的Proxy和Reflect,你学会了吗？**](https://juejin.cn/post/7126352717458440200)

> ES6的Proxy和Reflect,你学会了吗？；新技术的出现，都是为了解决以前代码设计的不足之处（含 12 段代码）

**24.** [**Promise 被玩出 48 种“花样”，深度解析10个常用模块**](https://juejin.cn/post/6999804617320038408)

> Promise 被玩出 48 种“花样”，深度解析10个常用模块；⚠️ 本文为掘金社区首发签约文章，未获授权禁止转载（含 12 段代码）

**25.** [**基础很好？总结了38个ES6-ES12的开发技巧，倒要看看你能拿几分？🐶**](https://juejin.cn/post/6995334897065787422)

> 基础很好？总结了38个ES6-ES12的开发技巧，倒要看看你能拿几分？🐶；大家好，首先表明一下，标题没有恶意哈哈（含 12 段代码）

**26.** [**30张图带你重温ES6（下）**](https://juejin.cn/post/6979037045440151583)

> 基础决定上层建筑！最近重温了ES6，我将知识点汇总整理成脑图，一来可以加深印象，二来方便以后查阅；上篇传送门：三天三夜，整理了30张高清思维导图 | 带你重温ES6（上）

**27.** [**深入理解Promise**](https://juejin.cn/post/6921593620680802311)

> ES6 异步编程的一种解决方案，比传统的方案（回调函数和事件）更加的合理和强大；好处 异步操作以同步操作的流程表达出来，避免了层层嵌套的回调函数（含 12 段代码）

**28.** [**这难道不是你期待的ES2021新特性吗？**](https://juejin.cn/post/6920508421200904200)

> 这难道不是你期待的ES2021新特性吗？；ES2020发布还没多久，但是更多的功能点已经安排上了，等待发布（含 12 段代码）

**29.** [**let关键字：ES6新增的var关键字加强版**](https://juejin.cn/post/6920131616149143560)

> let关键字：ES6新增的var关键字加强版；本文首发于个人网站：let关键字：ES6新增的var关键字加强版（含 12 段代码）

**30.** [**《看完就懂系列》答应我，看完就开始用Symbol好吗？**](https://juejin.cn/post/6918014088967061511)

> 《看完就懂系列》答应我，看完就开始用Symbol好吗？；这是大冰块2021年第8篇原创文章，和大冰块一起在前端领域努力吧！！！💪（含 8 段代码）

**31.** [**近一万字的ES6语法知识点补充**](https://juejin.cn/post/6844903775329583112)

> ECMAScript 6.0（简称ES6），作为下一代JavaScript的语言标准正式发布于2015 年 6 月，至今已经发布3年多了，但是因为蕴含的语法之广，完全消化需要一定的时间，这里我总结了部…（含 3 段代码）`,feishuUrl:"https://my.feishu.cn/docx/PsFqdxNdIo8GXkxLAstcC5YMnCo"},{id:"fs-QeqFdDNiYoRQZzxtmXLcL7Asn3R",category:"tech",title:"掘金收藏夹·大前端（14篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6917542516535328781 大前端体系：10万字知识体系、微前端框架、多媒体前端入门。 每篇要点与代码归档：`kb/掘金lovelybo27收藏…",body:`> 来源：https://juejin.cn/collection/6917542516535328781  
> 大前端体系：10万字知识体系、微前端框架、多媒体前端入门。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**32.** [**「历时8个月」10万字前端知识体系总结（工程化篇）🔥**](https://juejin.cn/post/7146976516692410376)

> 「历时8个月」10万字前端知识体系总结（工程化篇）🔥；本文是 10 万字前端知识体系总结 的第三篇（含 12 段代码）

**33.** [**从零到一实现企业级微前端框架，保姆级教学**](https://juejin.cn/post/7004661323124441102)

> 从零到一实现企业级微前端框架，保姆级教学；这篇文章笔者足足肝了一周多，多次斟酌修改内容，力求最大程度帮助读者造出一个微前端框架，搞懂原理（含 12 段代码）

**34.** [**多媒体前端技术入门指南**](https://juejin.cn/post/6981251413607186468)

> 随着B站、抖音、快手、淘宝直播等直播视频平台的快速崛起，前端衍生出了多媒体技术方向，各公司的传统前端团队里陆续出现了一支新军：Web多媒体团队；光看团队Title，这应该是一个拥有前端×多媒体交叉领域…

**35.** [**15 张前端高清知识地图，强烈建议收藏**](https://juejin.cn/post/6976157870014332935)

> 15 张前端高清知识地图，强烈建议收藏；这是我参与更文挑战的第二十天，活动详情查看:更文挑战

**36.** [**写给前端的跨平台方案、跨端引擎的本质**](https://juejin.cn/post/6966626823912308772)

> 写给前端的跨平台方案、跨端引擎的本质；近些年来，前端领域的跨端技术越来越多了：react native、weex、flutter、electron、kraken 等等

**37.** [**前端智能化在阿里云大数据研发平台中的实践**](https://juejin.cn/post/6951596501961277448)

> 前端智能化在阿里云大数据研发平台中的实践；淘系前端智能化团队-F(x) Team

**38.** [**手把手教你用 Github Actions 部署前端项目**](https://juejin.cn/post/6950799922178310152)

> 手把手教你用 Github Actions 部署前端项目；这是第 96 篇不掺水的原创，想获取更多原创好文，请搜索公众号关注我们吧\\~ 本文首发于政采云前端博客：手把手教你用 Github Action…（含 8 段代码）

**39.** [**从Three.js测试源码探索前端可视化项目的E2E测试方案**](https://juejin.cn/post/6950104058971553829)

> 从Three.js测试源码探索前端可视化项目的E2E测试方案；最近在工作中开发Canvas相关功能的工具库，需要写测试用例保证每次迭代不影响最终渲染效果（含 3 段代码）

**40.** [**2021前端学习路径书单—自我成长之路**](https://juejin.cn/post/6930419481835470861)

> 2021前端学习路径书单—自我成长之路；正式学习前端大概 3 年多了，接触前端大概 4 年了，很早就想整理这个书单了，因为常常会有朋友问，前端该如何学习，学习前端该看哪些书，我就讲讲我学习的道路中看的…

**41.** [**2021年前端会有什么新变化？**](https://juejin.cn/post/6920487374543831053)

> 阿里巴巴集团 @大淘宝技术，服务9亿用户，赋能各行业1000万商家，作为核心技术团队保障14次双十一购物狂欢节成功；2020年前端圈带来具有突破意义的内容或框架不多，也不会再有2013年到2017间日…（含 1 段代码）

**42.** [**带你看看JS的新趋势：「State of JS 2020」中文解读**](https://juejin.cn/post/6918920458465181710)

> 带你看看JS的新趋势：「State of JS 2020」中文解读；「State of JS 2020」数据来源：

**43.** [**代码规模飙升，前端如何走好工程化之路？**](https://juejin.cn/post/6917588945991630861)

> 代码规模飙升，前端如何走好工程化之路？；1995 年 Brendan Eich 发布了第一版网页脚本语言，奠定了今天前端开发的基础

**44.** [**Vue + qiankun 快速实现前端微服务**](https://juejin.cn/post/6917848537686507533)

> Vue + qiankun 快速实现前端微服务；本文介绍 Vue 项目如何实现前端微服务（含 8 段代码）

**45.** [**什么是前端工程化？**](https://juejin.cn/post/6917447582985748493)

> 虽然前端工程化的概念兴起还没几年的时间，但是对于“工程化”这个词并不是一个新鲜词了，在其他软件开发的领域很早就已经有了高度的工程化，例如Web服务端开发；只不过那个时候，前端工程师并没有工程化的意识，…`,feishuUrl:"https://my.feishu.cn/docx/QeqFdDNiYoRQZzxtmXLcL7Asn3R"},{id:"fs-VWgxdPFDLoH3NyxLRKsc5ybNnob",category:"tech",title:"掘金收藏夹·Node（24篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6916102777903153160 Node 实战：千万级服务后端、脚手架、GIAC 大前端思考。 每篇要点与代码归档：`kb/掘金lovelybo27…",body:`> 来源：https://juejin.cn/collection/6916102777903153160  
> Node 实战：千万级服务后端、脚手架、GIAC 大前端思考。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**46.** [**怎么就敢用NodeJS写千万级别的服务后端**](https://juejin.cn/post/7125341011731185694)

> 怎么就敢用NodeJS写千万级别的服务后端；携手创作，共同成长！这是我参与「掘金日新计划 · 8 月更文挑战」的第1天，点击查看活动详情 >>（含 1 段代码）

**47.** [**2021 GIAC 大前端专场思考总结（下篇）**](https://juejin.cn/post/7112797447834828813)

> 2021 GIAC 大前端专场思考总结（下篇）；持续创作，加速成长！这是我参与「掘金日新计划 · 6 月更文挑战」的第 27 天，点击查看活动详情

**48.** [**yyds，这可能是你第一个自定义的脚手架**](https://juejin.cn/post/7122344818721685540)

> yyds，这可能是你第一个自定义的脚手架；本文为原创文章，引用请注明出处，欢迎大家收藏和分享💐💐（含 11 段代码）

**49.** [**学习egg.js，看这一篇就够了！**](https://juejin.cn/post/6995063516470198279)

> egg 是阿里出品的一款 node.js 后端 web 框架，基于 koa 封装，并做了一些约定；egg 有孕育的含义，因为 egg 的定位是企业级 web 基础框架，旨在帮助开发者孕育适合自己团队的…（含 12 段代码）

**50.** [**nodejs 如何实现控制台打印高亮代码**](https://juejin.cn/post/6960662893717094431)

> nodejs 如何实现控制台打印高亮代码；当代码运行报错时，我们会打印错误，错误中有堆栈信息，可以定位到对应的代码位置（含 4 段代码）

**51.** [**推荐 9 个 Node.js 学习、进阶、debugging 分析、实战 的重磅开源项目 👍**](https://juejin.cn/post/6961101653709684772)

> 推荐 9 个 Node.js 学习、进阶、debugging 分析、实战 的重磅开源项目 👍；大家好，我是你们的 猫哥，那个不喜欢吃鱼、又不喜欢喵 的超级猫 \\~（含 3 段代码）

**52.** [**使用Nodejs内置加密模块实现对等加密与解密**](https://juejin.cn/post/6960133443946545189)

> 使用Nodejs内置加密模块实现对等加密与解密；哈希值计算通常是用来对数据完整性和正确性做一个校验目的使用，当我们需要确保接受的数据是跟发送的数据一毛一样的时候，就可以通过分别计算发送数据的哈希值和接…（含 8 段代码）

**53.** [**使用Node开发一个多人对战的射击游戏**](https://juejin.cn/post/6960096410305822751)

> 使用Node开发一个多人对战的射击游戏；这玩意还是很有意思的，无论是超级玛丽，还是魂斗罗，亦或者是王者荣耀以及阴阳师（含 12 段代码）

**54.** [**揭秘：如何考察前端的 Node.js 及工程能力**](https://juejin.cn/post/6959477438757896205)

> 揭秘：如何考察前端的 Node.js 及工程能力；前端早早聊大会，前端成长的新起点，与掘金联合举办（含 5 段代码）

**55.** [**Electron + Puppeteer + Robotjs 实现工作自动化**](https://juejin.cn/post/6957601771694850062)

> Electron + Puppeteer + Robotjs 实现工作自动化；当年在百度搜索团队的时候做的一个小工具，可以把一些日常工作自动化，确实解决了一些问题（含 5 段代码）

**56.** [**流媒体视频基础 MSE 入门 & FFmpeg 制作视频预览缩略图和 fmp4**](https://juejin.cn/post/6953777965838630926)

> 流媒体视频基础 MSE 入门 & FFmpeg 制作视频预览缩略图和 fmp4；这是弹幕播放器系列文章第二篇，上篇请查看 从零开发弹幕视频播放器1（含 12 段代码）

**57.** [**2021 年最值得使用的 Node.js 框架**](https://juejin.cn/post/6955402195311263751)

> 2021 年最值得使用的 Node.js 框架；AI Agent Developer @阿里巴巴

**58.** [**看了就会的 Node.js 常用三方工具包**](https://juejin.cn/post/6947856427247468551)

> 看了就会的 Node.js 常用三方工具包；之前一篇文章介绍了 Node.js 的三个模块的基础 API，面对文档时不那么抓瞎，基础 API 用习惯了也差不多找到感觉，之后想用啥就可以自己照着文档找就…（含 12 段代码）

**59.** [**前端猛男带你走进nodejs系列（一）**](https://juejin.cn/post/6946154957645021191)

> 前端猛男带你走进nodejs系列（一）；在前端技术发展之初，前端工程师只能使用html、css和javascript进行页面的交互开发，但是随着Nodejs的出现，打破了javascript只能在浏览…（含 12 段代码）

**60.** [**Libuv 之 - 只看这篇是不够的**](https://juejin.cn/post/6945702722645524517)

> Libuv 之 - 只看这篇是不够的；对 Node.js 的学习，无论如何都绕不开 Libuv（含 12 段代码）

**61.** [**nodejs服务端系统架构设计基本思想及常见场景解决方案**](https://juejin.cn/post/6940523830658105351)

> nodejs服务端系统架构设计基本思想及常见场景解决方案；本文旨在给前端同学在进行nodejs服务端项目的架构设计时提供一些基本思路及常见场景的解决方案

**62.** [**通过集群提高 Node.js 应用程序性能**](https://juejin.cn/post/6936755284685619213)

> 通过集群提高 Node.js 应用程序性能；原文地址：Improving Node.js Application Performance With Clustering（含 12 段代码）

**63.** [**工作效率upup，一起来实现一个Node.js-CLI开发工具吧**](https://juejin.cn/post/6922612857331056648)

> 工作效率upup，一起来实现一个Node.js-CLI开发工具吧；我们平时项目开发中，经常会有很多类似的代码文件，而我们在使用的时候也会经常的去复制粘贴（含 12 段代码）

**64.** [**Node.js之自动发送邮件 | 仅二十行代码即可**](https://juejin.cn/post/6922279418714914824)

> Node.js之自动发送邮件 | 仅二十行代码即可；因为最近自己建站需要添加友链，又不想每次去改静态文件，所以抽出来一个表单，准备给大家填写自己的信息然后提交到后台审核，但是我需要一个邮件来通知大家已…（含 12 段代码）

**65.** [**Node基础入门（一）**](https://juejin.cn/post/6922092040368947207)

> Node.js 诞生于2009年，Node.js采用C++语言编写而成，是 一个Javascript的运行环境；Node.js 是一个基于 Chrome V8 引擎的 JavaScript 运行环境 …（含 12 段代码）

**66.** [**浅谈nodejs中间层**](https://juejin.cn/post/6918260779472912392)

> nodejs的出现为前端行业带来了无限的可能性,让很多原来只负责客户端开发的同学也慢慢开始接触和使用服务器端技术.；虽然nodejs带来了很多的好处,但是它也存在自身的局限性.和那些传统老牌的编程语言…（含 5 段代码）

**67.** [**七日打卡-深入理解nodejs中的异步编程**](https://juejin.cn/post/6918204993149534215)

> 七日打卡-深入理解nodejs中的异步编程；因为javascript默认情况下是单线程的，这意味着代码不能创建新的线程来并行执行（含 12 段代码）

**68.** [**凹凸技术揭秘 · 基础服务体系 · 构筑服务端技术中枢**](https://juejin.cn/post/6917809253164482574)

> 凹凸技术揭秘 · 基础服务体系 · 构筑服务端技术中枢；凹凸实验室从最初的前端团队成长为如今的全端团队，意味着我们不仅关注前端的技术能力，也重视全端及全栈的能力

**69.** [**node_modules 困境**](https://juejin.cn/post/6914508615969669127)

> Ryan 对于 node.js 的十大遗憾之一就是支持了 node_modules，node_modules 的设计虽然能满足大部分的场景，但是其仍然存在着种种缺陷，尤其在前端工程化领域，造成了不少的…（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/VWgxdPFDLoH3NyxLRKsc5ybNnob"},{id:"fs-H3VVdwsJTonkAuxljAbcWTC1npc",category:"tech",title:"掘金收藏夹·浏览器（4篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6956156430344781838 浏览器与工具：Chrome 插件、Web Notification、vue-devtools 原理。 每篇要点与代码…",body:`> 来源：https://juejin.cn/collection/6956156430344781838  
> 浏览器与工具：Chrome 插件、Web Notification、vue-devtools 原理。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**70.** [**前端请装上这个Chrome插件**](https://juejin.cn/post/7049211255181017102)

> chrome 浏览器上有很多插件，我最喜欢的只有这一个，因为它解决了我工作中的很多麻烦；铛～铛～铛～， 铛！ 它就是ajax-interceptor

**71.** [**聊聊HTML5中的Web Notification桌面通知**](https://juejin.cn/post/6959738554930954276)

> 聊聊HTML5中的Web Notification桌面通知；大家好，我是前端队长Daotin，想要获取更多前端精彩内容，关注我，解锁前端成长新姿势（含 8 段代码）

**72.** [**据说 99% 的人不知道 vue-devtools 还能直接打开对应组件文件？本文原理揭秘**](https://juejin.cn/post/6959348263547830280)

> 据说 99% 的人不知道 vue-devtools 还能直接打开对应组件文件？本文原理揭秘；最近组织了源码共读活动，感兴趣的可以加我微信 ruochuan12 参与，或者关注我的公众号若川视野，回复“…（含 12 段代码）

**73.** [**了不起的Chrome浏览器：Chrome 90将默认使用HTTPS，Web更安全了**](https://juejin.cn/post/6955700246303571999)

> 了不起的Chrome浏览器：Chrome 90将默认使用HTTPS，Web更安全了；4月13日正式发布的Chrome 90，带来了哪些有意思的新特性呢？（含 1 段代码）`,feishuUrl:"https://my.feishu.cn/docx/H3VVdwsJTonkAuxljAbcWTC1npc"},{id:"fs-E69adPZwvoKzx4xUZrgcUvRCnJh",category:"tech",title:"掘金收藏夹·HTML（3篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6922453083431632903 HTML 冷门元素与下载进度、标签语义。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本…",body:`> 来源：https://juejin.cn/collection/6922453083431632903  
> HTML 冷门元素与下载进度、标签语义。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**74.** [**13个很酷但很少有人知道的HTML元素**](https://juejin.cn/post/7167673879693885476)

> 13个很酷但很少有人知道的HTML元素；本文正在参加「金石计划 . 瓜分6万现金大奖」（含 8 段代码）

**75.** [**来实现一个下载的需求需要展示实时下载进度  （进来不后悔）**](https://juejin.cn/post/6970946235633303559)

> 来实现一个下载的需求需要展示实时下载进度 （进来不后悔）；在工作中我们可能有遇到这种情况，需要下载一个文件或者是视频的情况并且需要提供给用户实时的进度（含 7 段代码）

**76.** [**你可能已经忘记了这些 HTML标签的作用**](https://juejin.cn/post/6922378087254786061)

> 你可能已经忘记了这些 HTML标签的作用；blog.logrocket.com/html-tags-e…（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/E69adPZwvoKzx4xUZrgcUvRCnJh"},{id:"fs-SJqMdi1J4oMPDixhOdxcltyunGd",category:"tech",title:"水波纹效果",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6916136026645725192 CSS 动效与技巧：3D 抽奖、赛博朋克、原子化 CSS、动画特效（本批 demo 合集重点）。 每篇要点与代码归档…",body:`> 来源：https://juejin.cn/collection/6916136026645725192  
> CSS 动效与技巧：3D 抽奖、赛博朋克、原子化 CSS、动画特效（本批 demo 合集重点）。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**77.** [**3D抽奖页面（threejs）**](https://juejin.cn/post/7057759297811251231)

> 突然翻到在之前公司写的抽奖软件（用于公司年会）；觉得挺感慨的，TM的一共30+人，抽15左右，代码还是我写的，就是抽不中我（含 8 段代码）

**78.** [**超爽！使用 VSCode 插件实现自动原子化 CSS 样式**](https://juejin.cn/post/7077814044152823838)

> 超爽！使用 VSCode 插件实现自动原子化 CSS 样式；本文主要是讨论自动实现原子化 CSS 的实现方案，需要一些 VSCode 相关知识（含 12 段代码）

**79.** [**纯css实现赛博朋克风格**](https://juejin.cn/post/7126890428451782663)

> 我正在参加「创意开发 投稿大赛」详情请看：掘金创意开发大赛来了！；大家好，我是小阵 🔥，一路奔波不停的码字业务员（含 7 段代码）

**80.** [**用了这些css命名小技巧，我的代码优雅了不少！**](https://juejin.cn/post/7126505567408881677)

> 用了这些css命名小技巧，我的代码优雅了不少！；BEM代表 “块（block），元素（element），修饰符（modifier）”（含 12 段代码）

**81.** [**超酷炫的转场动画？CSS 轻松拿下！**](https://juejin.cn/post/7121531408778493989)

> 超酷炫的转场动画？CSS 轻松拿下！；在 WeGame 的 PC 端官网首页，有着非常多制作精良的基于滚动的动画效果（含 10 段代码）

**82.** [**2022 年最受瞩目的新特性 CSS @layer 到底是个啥？**](https://juejin.cn/post/7077758893442465806)

> 2022 年最受瞩目的新特性 CSS @layer 到底是个啥？；步入 2022，CSS 的新特性层出不穷，而最近在 CSS 圈最受瞩目的新特性，非 CSS @layer 莫属（含 12 段代码）

**83.** [**面试官让我用Flex写色子布局，我直接给写了6个**](https://juejin.cn/post/7112451678615371790)

> 面试官让我用Flex写色子布局，我直接给写了6个；持续创作，加速成长！这是我参与「掘金日新计划 · 6 月更文挑战」的第23天，点击查看活动详情（含 12 段代码）

**84.** [**我用这 18 个神奇的库，美化了我的项目，真是亮瞎我的眼！**](https://juejin.cn/post/7013510224896065550)

> 我用这 18 个神奇的库，美化了我的项目，真是亮瞎我的眼！；本文已参与 「掘力星计划」 ，赢取创作大礼包，挑战创作激励金（含 1 段代码）

**85.** [**【上篇】你的图片加载，一点都不酷炫！不信You Look Look...**](https://juejin.cn/post/7122256732940107813)

> 【上篇】你的图片加载，一点都不酷炫！不信You Look Look...；【下篇】你的图片加载，一点都不酷炫！不信You Look Look...（含 6 段代码）

**86.** [**吕布的回城特效有了，貂蝉的也要有，用css3制作一款貂蝉的简易回城特效**](https://juejin.cn/post/7089473772058574862)

> 吕布的回城特效有了，貂蝉的也要有，用css3制作一款貂蝉的简易回城特效；我正在参加 码上掘金体验活动，详情：show出你的创意代码块（含 10 段代码）

**87.** [**有了这些前端css工具，我下班都更早了！**](https://juejin.cn/post/7117432225385152525)

> 有了这些前端css工具，我下班都更早了！；你是不是还在手写按钮、文本字体等简单样式？这些工具就可以帮你解决以上种种难题，从此下班你将快人一步，赶快用起来吧！

**88.** [**老板：你给我来个蜻蜓点水的特效**](https://juejin.cn/post/7004704724049985549)

> 最近，老板找到我说想搞点花哨的特效，于是乎，列举了各大让人抓狂的特效；之后在我的深入评估（摸鱼）中，选取了一个稍微简单的特效，所谓蜻蜓点水实际就是波纹特效（含 9 段代码）

**89.** [**贝塞尔曲线在前端，走近她，然后爱上她**](https://juejin.cn/post/7000525748578549774)

> 贝塞尔曲线在前端，走近她，然后爱上她；这是我参与8月更文挑战的第26天，活动详情查看：8月更文挑战（含 1 段代码）

**90.** [**奇思妙想 CSS 3D 动画 | 仅使用 CSS 能制作出多惊艳的动画？**](https://juejin.cn/post/6999801808637919239)

> 奇思妙想 CSS 3D 动画 | 仅使用 CSS 能制作出多惊艳的动画？；本文将从比较多的方面详细阐述如何利用 CSS 3D 的特性，实现各类有趣、酷炫的动画效果（含 12 段代码）

**91.** [**纯CSS实现beautiful按钮**](https://juejin.cn/post/6999127555085172767)

> 这是我参与8月更文挑战的第11天，活动详情查看：8月更文挑战；近期工作中遇到一个需求——实现一些酷炫的按钮，看到效果图之后，按钮确实漂亮，有弹跳、颜色渐变、扫光、霓虹灯，瞬间激起了我的好奇心，开启了研…（含 12 段代码）

**92.** [**你可能不知道的CSS3D天空盒子👽**](https://juejin.cn/post/6997697496176820255)

> 大家好，这次给大家换换口味，我们来点不一样的东西；上周六和昊神的一聊，然后就有了这篇文章（含 12 段代码）

**93.** [**2021年你可能不知道的 CSS 特性（下篇）**](https://juejin.cn/post/6978647140910727176)

> 2021年你可能不知道的 CSS 特性（下篇）；上篇地址：2021年你可能不知道的 CSS 特性（上篇）（含 12 段代码）

**94.** [**css 流光按钮**](https://juejin.cn/post/6971340450741518344)

> 一个炫酷效果，实现简单炫酷，直接复制查看效果---；position: absolute（含 1 段代码）

**95.** [**有趣的css知识又增加了之 conic-gradient + 饼图组件**](https://juejin.cn/post/6971325956409524261)

> 有趣的css知识又增加了之 conic-gradient + 饼图组件；@https://www.tuya.com/（含 8 段代码）

**96.** [**新时代创意布局不完全指南**](https://juejin.cn/post/6966789229909114911)

> 依稀记得，某年广东语文高考作文的相关描述 -- “有时，常识虽易知而难行，有时，常识须推陈而出新”；人的想象力和创造力很容易在对常识的一贯认知中被削弱（含 12 段代码）

**97.** [**学习CSS创建霓虹灯文字总结**](https://juejin.cn/post/6966108618299015182)

> 霓虹灯文字可以为任何网站增添美好的未来感；在本文中，我们将使用CSS和keyframes实现文本发光效果，以及各种霓虹灯动画的方法（含 12 段代码）

**98.** [**CSS很杂，很乱，记不住？一文替你整理那些琐碎的CSS知识点**](https://juejin.cn/post/6966519476279836709)

> CSS很杂，很乱，记不住？一文替你整理那些琐碎的CSS知识点；写样式时，经常遇到一些bug或者某些属性值忘了，然后去查去解决，下次又忘了，又继续，挺烦人的，每次查的结果还参差不齐，痛定思痛，干脆自己整…（含 12 段代码）

**99.** [**6分钟实现CSS炫光倒影按钮**](https://juejin.cn/post/6966482130020859912)

> 回归老本行，继续分享简单有趣的CSS创意特效，放松放松心情\\~；box-sizing: border-box（含 8 段代码）

**100.** [**🌟 CSS 幻术 | 有关光影效果的黑魔法**](https://juejin.cn/post/6965488051695353886)

> 🌟 CSS 幻术 | 有关光影效果的黑魔法；总听人说光和影是孪生兄弟，有光就有影（含 8 段代码）

**101.** [**一种巧妙的使用 CSS 制作波浪效果的思路**](https://juejin.cn/post/6963445854589960206)

> 一种巧妙的使用 CSS 制作波浪效果的思路；在之前，我介绍过几种使用纯 CSS 实现波浪效果的方式，关于它们有两篇相关的文章：（含 8 段代码）

**102.** [**【CSS】CSS布局解决方案（终结版）**](https://juejin.cn/post/6960844183611375630)

> 【CSS】CSS布局解决方案（终结版）；在我们前端开发时，经常会遇到不同的场景页面布局问题，页面框架搭建是前端开发基础（含 12 段代码）

**103.** [**小技巧！CSS 提取图片主题色功能探索**](https://juejin.cn/post/6960850759759953957)

> 小技巧！CSS 提取图片主题色功能探索；本文将介绍一种利用 CSS 获取图片主题色的小技巧（含 3 段代码）

**104.** [**探秘神奇的运动路径动画 Motion Path**](https://juejin.cn/post/6956030985251061791)

> 探秘神奇的运动路径动画 Motion Path；CSS 中有一个非常有意思的模块 -- CSS Motion Path Module Level 1，翻译过来也就是运动路径（含 11 段代码）

**105.** [**CSS入门后，我从前端到全栈 | JTalk大前端**](https://juejin.cn/post/6955776857316786183)

> CSS入门后，我从前端到全栈 | JTalk大前端；「Jtalk大前端」作者专访旨在推广掘金优质的大前端作者和他们的优质内容，让优质的作者和内容被更多的看见

**106.** [**聊聊前端页面布局那些事**](https://juejin.cn/post/6954184414087626765)

> 最近在刷一些面试题以及看了一些大佬们面试总结，碰到了不少有关前端页面布局的题目，就深入学习和整理了一波；前端页面布局是我们在前端开发中比较重要的一环，这直接影响着前端页面的结构样式（含 7 段代码）

**107.** [**【面试技巧】老生常谈之 n 种使用 CSS 实现三角形的技巧** ](https://juejin.cn/post/6950081305560219679)

> 【面试技巧】老生常谈之 n 种使用 CSS 实现三角形的技巧；在一些面经中，经常能看到有关 CSS 的题目都会有一道如何使用 CSS 绘制三角形，而常见的回答通常也只有使用 border 进行绘制一种…（含 10 段代码）

**108.** [**CSS 文字装饰 text-decoration & text-emphasis**](https://juejin.cn/post/6947866495309316104)

> CSS 文字装饰 text-decoration & text-emphasis；在 CSS 中，文字算是我们天天会打交道的一大类了，有了文字，则必不可少一些文字装饰（含 12 段代码）

**109.** [**分享几个css生成工具**](https://juejin.cn/post/6944881756524789773)

> 原文地址，大家有兴趣的也可以关注一下，经常会有一些好的文章推荐；Neumorphism/Soft UI generator

**110.** [**从box-shadow属性望见前端未来**](https://juejin.cn/post/6944761771152375815)

> 从box-shadow属性望见前端未来；box-shadow应该算是比较常用的属性，用于给元素增加内外阴影，以凸显元素在视觉上的层次/立体感（含 3 段代码）

**111.** [**CSS 实现优惠券的技巧**](https://juejin.cn/post/6945023989555134494)

> 前端工程师 @上海阅文信息技术有限公司；原创声明：本文为阅文前端团队 YFE 成员出品，请尊重原创，转载请联系公众号 (id: yuewen_YFE) 获取授权，并注明作者、出处和链接（含 12 段代码）

**112.** [**有意思！不规则边框的生成方案**](https://juejin.cn/post/6944892753402822686)

> 本文将介绍一种配合 SVG 滤镜实现各种不规则图形添加边框的小技巧；本文完整的 DEMO，你可以戳这里：transparent 配合 SVG feMorphology 滤镜生成不规则边框（含 8 段代码）

**113.** [**1.5 万字 CSS 基础拾遗（核心知识、常见需求）**](https://juejin.cn/post/6941206439624966152)

> 1.5 万字 CSS 基础拾遗（核心知识、常见需求）；本篇文章围绕了 CSS 的核心知识点和项目中常见的需求来展开（含 12 段代码）

**114.** [**奇思妙想 CSS 文字动画**](https://juejin.cn/post/6937102296442470413)

> 之前有些过两篇关于字体的文章，是关于如何定义字体的：；你该知道的字体 font-family（含 12 段代码）

**115.** [**巧用 -webkit-box-reflect 倒影实现各类动效**](https://juejin.cn/post/6935248489878126628)

> 巧用 -webkit-box-reflect 倒影实现各类动效；在很久之前的一篇文章，有讲到 -webkit-box-reflect 这个属性 -- 从倒影说起，谈谈 CSS 继承 inherit（含 12 段代码）

**116.** [**你可能不知道的 transition 技巧与细节**](https://juejin.cn/post/6924114612799406093)

> 你可能不知道的 transition 技巧与细节；CSS 中，transition 属性用于指定为一个或多个 CSS 属性添加过渡效果（含 12 段代码）

**117.** [**CSS clamp 函数 101**](https://juejin.cn/post/6923180396305711118)

> 响应式布局（Responsive Design）是大约十年前提出的一个概念，意在以一套代码适配不同终端设备——而不是为每个终端做一个特定的版本；它的目的是解决移动互联网时代不同设备分辨率繁多，而多版本…（含 10 段代码）

**118.** [**CSS奇思妙想 -- 使用 CSS 创造艺术**](https://juejin.cn/post/6922257014840098830)

> CSS奇思妙想 -- 使用 CSS 创造艺术；之前有过一篇：在 CSS 中使用三角函数绘制曲线图形及展示动画（含 12 段代码）

**119.** [**2021年，是时候用mask-image来展示你炫酷的渐变图标了**](https://juejin.cn/post/6919683863492952072)

> 2021年，是时候用mask-image来展示你炫酷的渐变图标了；what is mask-image（含 11 段代码）

**120.** [**App Store 卡片展开效果**](https://juejin.cn/post/6917479303572226061)

> 今集我们会模仿 App Store 这个卡片展开效果：；本来想只用 HTML 和 CSS 去制作，但最后都要运用到 JavaScript，那我们立即开始吧

**121.** [**CSS 水滴效果**](https://juejin.cn/post/6917079398160007175)

> 今集会介绍如何使用 CSS 制作一个水滴效果，当图形碰到的时候会好像融合在一起这样，印象中有些安卓系统的 UI 在充电时也是类似的动画的：；这个教程的视频版本在 [www.bilibili.com/vi](http://www.bilibili.com/vi)…

**122.** [**CSS水波纹效果实现**](https://juejin.cn/post/6914862587863629831)

> CSS水波纹实现，使用了border-radius属性，构造一个接近圆的不规则图形，然后使用动画，让其绕Z轴不断旋转，以达到一种波浪运动的视觉效果；
> 
> （含 1 段代码）

**123.** [**分享一个一分钟就学会的vue小技巧（真的一看就会～～）**](https://juejin.cn/post/6911662617178144776)

> 分享一个一分钟就学会的vue小技巧（真的一看就会～～）；在使用vue开发时，经常会封装很多的组件方便复用，那么难免就有写样式相关组件，比如需要使用时传入颜色、高度等样式参数（含 1 段代码）

**124.** [**8个硬核技巧带你迅速提升CSS技术 | 掘金直播总结**](https://juejin.cn/post/6908879198933221383)

> 8个硬核技巧带你迅速提升CSS技术 | 掘金直播总结；特别声明：原创不易，未经授权不得转载或抄袭，如需转载可联系笔者授权（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/SJqMdi1J4oMPDixhOdxcltyunGd"},{id:"fs-PB44dbU5Ro0Od7xpLNScMwGKnDd",category:"tech",title:"掘金收藏夹·编辑器（14篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6918072505101975560 编辑器与效率：数据可视化大屏、VSCode、编辑器技巧。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹…",body:`> 来源：https://juejin.cn/collection/6918072505101975560  
> 编辑器与效率：数据可视化大屏、VSCode、编辑器技巧。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**125.** [**不敲一个代码，10分钟做出数据可视化大屏，这个教程太赞了**](https://juejin.cn/post/7128213255767457823)

**126.** [**在线 Office 解决方案调研总结**](https://juejin.cn/post/7134159389988126750)

> 在线 Office 解决方案调研总结；在之前参与的业务中，因为我们一直对在线 Office 有强烈的需求，已使用的解决方案也遇到了不少问题，想要找更好的解决方案，于是进行了一次在线 Office 解决…（含 2 段代码）

**127.** [**前端富文本基础及实现**](https://juejin.cn/post/7124839474575441934)

> 这是第 153 篇不掺水的原创，想获取更多原创好文，请搜索公众号关注我们吧\\~ 本文首发于政采云前端博客：前端富文本基础及实现；在日常生活中我们会经常接触到各种各样的文档格式和形式，其中富文本在文档格式…（含 7 段代码）

**128.** [**「教你用十分钟开发一款提升工作体验的vscode插件🌿 」console, debugger一键删除｜自定义代码模板**](https://juejin.cn/post/6996810586914816014)

> 「教你用十分钟开发一款提升工作体验的vscode插件🌿 」console, debugger一键删除｜自定义代码模板；如果喜欢我的文章，可以关注➕点赞，与我一同成长吧～（含 8 段代码）

**129.** [**一个优秀前端的工具素养**](https://juejin.cn/post/6989033473457520653)

> Arno（青楠），专有钉钉前端成员，工具和效率的狂热追求者 🤩，目前负责专有钉钉协同产品体系的前端研发；但最近在暑期实习的日子里，我特意留心观察了一下身边的实习生同学使用工具的习惯（含 1 段代码）

**130.** [**Volar - vue终极开发神器！**](https://juejin.cn/post/6966106927990308872)

> Volar - vue终极开发神器！；随着vscode以及vue的越来越普及，vetur这个名字也越来越被人熟知（含 4 段代码）

**131.** [**快速搭建一个代码在线编辑预览工具**](https://juejin.cn/post/6965467528600485919)

> 本文主要介绍的是第二类其中的一种实现方式，完全不依赖于后端，所有逻辑都在前端完成，实现起来相当简单，使用的是vue3全家桶来开发，使用其他框架也完全可以；ps.在本文基础上笔者开发了一个完整的线上工具…（含 12 段代码）

**132.** [**老板要我做一个1天搭建100个表单和列表的开发平台(1)**](https://juejin.cn/post/6933136061044359182)

> 老板要我做一个1天搭建100个表单和列表的开发平台(1)；牛年新的一天，老板兴冲冲地走进办公室，三步并作两步来到了我的工位：“大师啊，听说现在做XXX Admin、低代码开发平台火得不要不要滴，我们务…

**133.** [**手把手带你写 Vue 可视化拖拽页面编辑器**](https://juejin.cn/post/6924156555617271821)

> 手把手带你写 Vue 可视化拖拽页面编辑器；可视化页面编辑器，听起来可望不可即是吧，先来张动图观摩观摩一番！（含 12 段代码）

**134.** [**有道云笔记新版编辑器架构设计（下）**](https://juejin.cn/post/6922343979325325319)

> 上期文章，我们从整体上介绍了富文本编辑器的背景，并分享了有道云笔记新版编辑器技术选型中的模型和渲染部分；juejin.cn/post/692005… 本期文章，我们将继续分享技术选型中的编辑和指令部分…

**135.** [**有道云笔记新版编辑器架构设计（上）**](https://juejin.cn/post/6920054071571251208)

> 在开发有道云笔记的新版编辑器的过程中，我们遇到很多实际问题，愈发感觉到这是一个非常有深度的前端技术领域，所以我们将新版编辑器的技术选型、架构和部分实现细节拿出来分享给大家，希望对大家开发富文本编辑器、…

**136.** [**2021 再看 Deno（CDN for JavaScript modules的思考）**](https://juejin.cn/post/6919389446068502535)

> 2021 再看 Deno（CDN for JavaScript modules的思考）；淘系前端智能化团队-F(x) Team（含 5 段代码）

**137.** [**可视化拖拽组件库一些技术要点原理分析（二）**](https://juejin.cn/post/6918881497264947207)

> 可视化拖拽组件库一些技术要点原理分析（二）；本文是对《可视化拖拽组件库一些技术要点原理分析》的补充（含 12 段代码）

**138.** [**代码编译初探 （中）- 前端必看**](https://juejin.cn/post/6916894654277353480)

> 这一篇来简单的实践一下编译器的词法分析，考虑到词法分析实现的复杂度，这里选择以 markdown 文本语言作为对象进行简单介绍；Markdown是一种轻量级标记语言，创始人为约翰·格鲁伯（含 2 段代码）`,feishuUrl:"https://my.feishu.cn/docx/PB44dbU5Ro0Od7xpLNScMwGKnDd"},{id:"fs-SBS2d4ivjoPce6xH8rrcUk7vnng",category:"tech",title:"掘金收藏夹·网站（7篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6944656880861970462 网站收藏：优质站点与界面资源。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏夹各一…",body:`> 来源：https://juejin.cn/collection/6944656880861970462  
> 网站收藏：优质站点与界面资源。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**139.** [**前端老司机 70+ 实用工具网站分享（建议收藏！）🔥🔥**](https://juejin.cn/post/7129412947931037732)

> 前端老司机 70+ 实用工具网站分享（建议收藏！）🔥🔥；携手创作，共同成长！这是我参与「掘金日新计划 · 8 月更文挑战」的第9天，点击查看活动详情

**140.** [**25 个前端开发者必去的杀手级网站**](https://juejin.cn/post/7077196404422246430)

> 有许多的网站可以让我们开发人员的工作更加轻松，在本文中我将介绍25个我认为开发者必去的杀手级网站；DevDocs将不同语言、框架和库的API汇聚到了一个网页上，你可以直接在一个页面进行搜索

**141.** [**分享一些2021年个人收藏的前端学习资料**](https://juejin.cn/post/7047428140078989348)

> 分享一些2021年个人收藏的前端学习资料；于是整理了自己的收藏夹，也跟大家分享一些2021年个人收藏的前端学习资料，包括文章65篇、视频37个、书籍24本

**142.** [**浓缩了这 20+ 站点的前端滋补汤\\~干了 ❗**](https://juejin.cn/post/7004513614224687111)

> 浓缩了这 20+ 站点的前端滋补汤\\~干了 ❗；看到很多小伙伴都把自己好用好玩的站点分享出来了,我也是一个收集工具站点的爱好者

**143.** [**推荐26个GitHub上好玩又有挑战的前端项目（涵盖初中高阶）**](https://juejin.cn/post/6999918705639424014)

> 推荐26个GitHub上好玩又有挑战的前端项目（涵盖初中高阶）；有前端同学问我们，最近感觉学习遇到了瓶颈，听说尝试操作一些开源项目可以有效提升，想知道有没有什么好玩又有挑战的项目推荐

**144.** [**眼里要有光！分享一些我收藏夹里的链接**](https://juejin.cn/post/6947894860284166151)

> 眼里要有光！分享一些我收藏夹里的链接；本文已收录在前端食堂同名仓库 Github github.com/Geekhyt，欢迎光临食堂，如果觉得酒菜还算可口，赏个 Star 对食堂老板来说是莫大的鼓励

**145.** [**猛增 110K Star！年增长数最多的 10 大顶级前端学习资源项目！**](https://juejin.cn/post/6944632786724585502)

> 猛增 110K Star！年增长数最多的 10 大顶级前端学习资源项目！；大家好，我是你们的 猫哥，那个不喜欢吃鱼、又不喜欢喵 的超级猫 \\~（含 10 段代码）`,feishuUrl:"https://my.feishu.cn/docx/SBS2d4ivjoPce6xH8rrcUk7vnng"},{id:"fs-BFNRdG7QboefYPxitn8ctHZMnpf",category:"tech",title:"掘金收藏夹·性能优化（24篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6918104139335467015 性能优化：首屏、加载、渲染、监控等性能实战。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`…",body:`> 来源：https://juejin.cn/collection/6918104139335467015  
> 性能优化：首屏、加载、渲染、监控等性能实战。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**146.** [**前端晋升答辩-性能优化篇范式**](https://juejin.cn/post/7126986286367244324)

> 携手创作，共同成长！这是我参与「掘金日新计划 · 8 月更文挑战」的第2天，点击查看活动详情；本文力争为你参加晋升答辩时，提供一个论述性能优化相关工作的范式（含 1 段代码）

**147.** [**老板让你做性能优化，第一步你应该做什么？🔥🔥**](https://juejin.cn/post/7121323745980973070)

> 老板让你做性能优化，第一步你应该做什么？🔥🔥；项目的性能决定了用户对项目的整体感观度，优秀的性能可以保证项目的流畅与自然给用户愉快的体验感受

**148.** [**我本地明明是好的啊？前端怎么本地复现线上问题？**](https://juejin.cn/post/7107567660396871716)

> 我本地明明是好的啊？前端怎么本地复现线上问题？；持续创作，加速成长！这是我参与「掘金日新计划 · 6 月更文挑战」的第 14 天，点击查看活动详情（含 7 段代码）

**149.** [**我们为什么要做前端性能优化？**](https://juejin.cn/post/6983911257329893413)

> 我们每天都在谈前端性能优化，每天都在背前端性能优化方案，然而，我们却不知道他背后的原理以及涉及那些知识储备；3、我们每天都在谈性能优化到底在谈什么？（含 4 段代码）

**150.** [**写给中高级前端关于性能优化的9大策略和6大指标 | 网易四年实践**](https://juejin.cn/post/6981673766178783262)

> 写给中高级前端关于性能优化的9大策略和6大指标 | 网易四年实践；特别声明：原创不易，未经授权不得转载或抄袭，如需转载可联系笔者授权（含 12 段代码）

**151.** [**实战篇 - 如何把性能优化的颗粒度做的更细**](https://juejin.cn/post/6970988759529553927)

> 实战篇 - 如何把性能优化的颗粒度做的更细；之前我也研究过很多性能相关的文档和博客，发现现在的性能相关的文章 90% 都是之前有过的东西，但是目前的性能优化只能做到如今的样子了吗？（含 9 段代码）

**152.** [**这些前端性能优化的知识我从来不告诉别人（下）**](https://juejin.cn/post/6971359910525141005)

> 这些前端性能优化的知识我从来不告诉别人（下）；相关概念了解请移步 这些前端性能优化的知识我从来不告诉别人（上篇） 本文干货居多噢（含 2 段代码）

**153.** [**你知道的前端优化手段**](https://juejin.cn/post/6966857691381645325)

> 会优化，我就不是不优，就是看着慢，哎\\~，就是玩儿\\~；性能优化是一个项目发展到一定时期之后绕不开的话题，也是每个工程师心中永远在撩拨的刺（含 9 段代码）

**154.** [**web性能优化（Lighthouse和performance）：从实际项目入手，如何监测性能问题、如何解决。**](https://juejin.cn/post/6965744691979485197)

> web性能优化（Lighthouse和performance）：从实际项目入手，如何监测性能问题、如何解决；这篇文章总结一下我过往项目的web性能优化，主要是就项目中如何发现性能问题，优化如何解决，谈…

**155.** [**我给网站做了一场性能手术**](https://juejin.cn/post/6959333330277892133)

> 风和日丽: 我正笑嘻嘻地抓着我炫酷的ikbc键盘疯狂的敲着Bug.；晴天霹雳: 被拉进了一个群,产品说我做的网站很卡,需要做性能优化.（含 4 段代码）

**156.** [**如何使用Lighthouse性能检测工具**](https://juejin.cn/post/6950855971379871757)

> 如何使用Lighthouse性能检测工具；最近做性能检测工具，很多知识点不清楚，打算查缺补漏，补一补（含 4 段代码）

**157.** [**现代密码学复习——第一章**](https://juejin.cn/post/6948666131276267533)

> 定义：保密学是研究信息系统安全保密的科学，它包括两个分支，一是密码学，对信息进行编码实现隐蔽信息的科学，二是密码分析学，研究分析破译密码的科学；二者相互对立，而又互相促进地向前发展（含 1 段代码）

**158.** [**性能优化 让你的页面更丝滑**](https://juejin.cn/post/6940574353926914084)

> 性能优化是一个很宏大的命题，无论是是大厂还是小公司，都在为让页面更快的展现在用户面前做优化和探索，页面性能也是检验一个前端工程师项目成果的重要指标，所以，无论是不是要面试，常用的性能优化的手段还是要熟…（含 4 段代码）

**159.** [**【前端安全】从需求分析开始，详解前端加密与验签实践  |  项目复盘**](https://juejin.cn/post/6940322648924618783)

> 【前端安全】从需求分析开始，详解前端加密与验签实践 | 项目复盘；最近在复盘项目的时候，想到了之前做的关于前端加密与验签的需求，感觉这块很少有文章介绍，所以我就把这块内容做一下整理，希望可以帮助到后面…（含 9 段代码）

**160.** [**从输入URL开始建立前端知识体系**](https://juejin.cn/post/6935232082482298911)

> 「2022-05-18: 新增总结」；浏览器主进程：只有一个，主要控制页面的创建、销毁、网络资源管理、下载等（含 8 段代码）

**161.** [ **揭秘 Vue.js 九个性能优化技巧**](https://juejin.cn/post/6922641008106668045)

> 揭秘 Vue.js 九个性能优化技巧；这篇文章主要参考了 Vue.js 核心成员 Guillaume Chau 在 19 年美国的 Vue conf 分享的主题：9 Performance secre…（含 12 段代码）

**162.** [**跨域和模版引擎的使用**](https://juejin.cn/post/6920501068002508814)

> 笔记来源：拉勾教育 - 大前端就业集训营；文章内容：学习过程中的笔记、感悟、和经验（含 6 段代码）

**163.** [**前端大文件上传深入研究和实现**](https://juejin.cn/post/6870837414852886542)

> Input Change Event；时间切片 requestIdleCallback 处理（含 12 段代码）

**164.** [**性能优化学习实录**](https://juejin.cn/post/6919763345683791885)

> ​ 性能优化的相关文章层出不穷，但是大部分都是在讲如何优化性能，也就是讲方法；但是在实际工作中，如何量化性能优化也是相当重要的一环

**165.** [**让你的vue项目体积更小点，打包速度更快点**](https://juejin.cn/post/6919638463168020488)

> 让你的vue项目体积更小点，打包速度更快点；有时候开发完一个vue项目后，会发现项目包又大打包速度还慢，里面还有很多冗余的文件，比如图片，.vue文件，.js文件等，如果你也遇到类似问题，或者你希望你…（含 12 段代码）

**166.** [**前端搞工程化：从零打造性能检测库「源码 + 视频」**](https://juejin.cn/post/6919295789630455815)

> 前端搞工程化：从零打造性能检测库「源码 + 视频」；工程化体系专栏永远首发自我的 Github，大家可以关注点赞，通常会早于发布各大平台一周时间以上（含 12 段代码）

**167.** [**详解前端性能优化方案 | 七日打卡**](https://juejin.cn/post/6918550752466206727)

> 从用户访问资源到资源完整的展现在用户面前的过程中，通过技术手段和优化策略，缩短每个步骤的处理时间从而提升整个资源的访问和呈现速度；1.从用户角度而言，优化能够让页面加载得更快、对用户的操作响应得更及时…

**168.** [**【七日打卡】重构几次代码后，我总结了一些前端代码优化实践**](https://juejin.cn/post/6916288620542296077)

> 【七日打卡】重构几次代码后，我总结了一些前端代码优化实践；本文已授权掘金开发者社区公众号独家使用，包括但不限于编辑、标注原创等权益（含 2 段代码）

**169.** [**聊一聊前端性能优化**](https://juejin.cn/post/6911472693405548557)

> 性能优化 ，每个工程师跑不掉的一个话题；这里是本人结合Mr.Max的一门课，总结的一些优化手法，希望对大家有所帮助，后续也会继续更新，想要看视频的可以直接去某课网搜（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/BFNRdG7QboefYPxitn8ctHZMnpf"},{id:"fs-ETULdujJwozVB6xs3umc87UOn5c",category:"tech",title:"掘金收藏夹·工具（9篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6932036335624519687 工具：前端开发工具与效率库。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏夹各一个…",body:`> 来源：https://juejin.cn/collection/6932036335624519687  
> 工具：前端开发工具与效率库。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**170.** [**这10 个很“哇塞”的Web资源，前端必备的神仙级网站**](https://juejin.cn/post/7125316471260971016)

> 这10 个很“哇塞”的Web资源，前端必备的神仙级网站；毋庸置疑，善用工具可以加速开发，拉满开发效率，减少996的频率，提高我们的生活质量

**171.** [**50 多个提高前端人效率的工具、网站和书籍整理**](https://juejin.cn/post/7079447275755274254)

> 50 多个提高前端人效率的工具、网站和书籍整理；本文包含了在线编译，在线编辑、实用工具、可视化工具、各种前端电子书等50多个网站，快放到你的收藏夹吃灰吧

**172.** [**前端工程师应该掌握的抓包神器工具—Charles，会了真香**](https://juejin.cn/post/7121496066591031310)

> 前端工程师应该掌握的抓包神器工具—Charles，会了真香；本文已参与「新人创作礼」活动，一起开启掘金创作之路

**173.** [**2022年了，该学会用VSCode debug了**](https://juejin.cn/post/7080135520902184997)

> 2022年了，该学会用VSCode debug了；VSCode作为目前使用人数最多的IDE，在前端开发者中也是十分受欢迎的（含 2 段代码）

**174.** [**2022前端，推荐7款值得深入学习的“👑新贵前端库”!**](https://juejin.cn/post/7051598110316822542)

> 2022前端，推荐7款值得深入学习的“👑新贵前端库”!；「2022 年什么会火？什么该学？本文正在参与“聊聊 2022 技术趋势”征文活动 」（含 1 段代码）

**175.** [**【利器篇】35+精选chrome插件，含15+前端插件，总有一款值得你停留**](https://juejin.cn/post/6998300409173377032)

> 【利器篇】35+精选chrome插件，含15+前端插件，总有一款值得你停留；这是我参与8月更文挑战的第20天，活动详情查看：8月更文挑战

**176.** [**eruda-pixel 前端用了这工具，再也不怕 UI 验收了-使用篇**](https://juejin.cn/post/6961220834073509895)

> eruda-pixel 前端用了这工具，再也不怕 UI 验收了-使用篇；基于移动端调试工具 eruda 开发的一款 UI 高精度还原辅助工具，设计师验收页面利器（含 3 段代码）

**177.** [**前端录制回放系统初体验**](https://juejin.cn/post/6953533236337197070)

> 本篇文章来自团队小伙伴 @陈小信 的一次学习分享，希望跟大家分享与探讨；顾名思义，就是录制用户在网页中的各种操作，并且支持能随时回放操作（含 12 段代码）

**178.** [**开工大吉，给各位大佬分享20款超级好用的chrome拓展插件**](https://juejin.cn/post/6931886945282818062)

> 开工大吉，给各位大佬分享20款超级好用的chrome拓展插件；我是长胖了的秦爱德，在这里祝各位开工大吉，牛气冲天！🐮🐮🐮`,feishuUrl:"https://my.feishu.cn/docx/ETULdujJwozVB6xs3umc87UOn5c"},{id:"fs-QtELdSAqWoaUmMxPtFBc11wxn4f",category:"tech",title:"掘金收藏夹·可视化（11篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6929497855811911688 可视化：数据可视化方案与图表实践（本批做效果卡片）。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹26…",body:`> 来源：https://juejin.cn/collection/6929497855811911688  
> 可视化：数据可视化方案与图表实践（本批做效果卡片）。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**179.** [**Low code 之从零搭建一个h5可视化平台**](https://juejin.cn/post/7015890033622646792)

> Low code 之从零搭建一个h5可视化平台；闲着无聊撸了个可视化编辑器，优化放到后面去吧哈哈哈（含 7 段代码）

**180.** [**2021前端智能化的总结和展望**](https://juejin.cn/post/6966404264633565215)

> 前端智能化历时三年有余，从最初被误解为“用 AI 包装自己的 PPT 产品...到 imgcook.com 发布上线；从淘系技术双11零研发战役，到赋能十余个 BU（含 1 段代码）

**181.** [**🌟 绘制一个星星形状的水波图**](https://juejin.cn/post/6944915877422694414)

> G2Plot 最初诞生于阿里经济体 BI 产品真实场景的业务诉求，基于 G2 图形语法，一图一做扩展常见的业务图表；在 G2Plot 2.3.14 版本，水波图提供了 shape 的配置，允许用户自定…（含 2 段代码）

**182.** [**可视化拖拽页面编辑器 | 项目复盘**](https://juejin.cn/post/6941657971650887716)

> 在去年闲暇时间开发了一个可视化的页面编辑器，这次看到掘金有项目复盘的活动，正好可以拿出来写篇文章，和大家分享下；多种编辑功能（字体，背景，大小，边距等）（含 12 段代码）

**183.** [**一个可视化搭建系统的演进过程**](https://juejin.cn/post/6938743972579770382)

> 可视化搭建系统是一个有趣又神秘的话题，但事实上上手并不困难，结合过去云凤蝶在中台应用搭建的探索，我们尝试用一个码农想方设法偷懒的故事来教大家从零开始写一个可视化搭建系统；阿炮是一个二十五岁的前端码农，…（含 1 段代码）

**184.** [**拖拽可缩放div---组件学习分享**](https://juejin.cn/post/6939430294068035591)

> 记录和分享也是学习路上重要的一环，掘金平台的文章质量很不错，我喜欢在这里浏览，接下来也会讲自己的所学所知，记录并分享与此，希望在这里，可以多结识喜欢分享与学习的朋友！；一段事件的基础知识学习过程，让我…（含 4 段代码）

**185.** [**从零开发一款可视化大屏制作平台**](https://juejin.cn/post/6937257727106220040)

> 几个月前开源的H5页面制作平台H5-Dooring 收到了很多热心的反馈和交流, 顺着笔者之前的规划, 我们又做了一款可视化大屏编辑器V6.Dooring. 接下来笔者就来带大家一起看看我们的方案设计…（含 2 段代码）

**186.** [**从0到1开发可视化拖拽H5编辑器(React)**](https://juejin.cn/post/6934881286527909896)

> 从0到1开发可视化拖拽H5编辑器(React)；​ 年前年后比较闲，于是用React做了一个简单的lowcode平台，功能如上面动图所示（含 12 段代码）

**187.** [**从0到1开发可视化数据大屏（上）**](https://juejin.cn/post/6931708519976534029)

> 前言：大数据时代，以大屏为载体的数据可视化需求日渐增多，数据大屏成为越来越多企业绩效展示，报表展示，业务监控等等的一种形式，大屏的上线带来的是便捷，无需编码，用户可以直接将所要呈现的组件拖拽到画布上，…

**188.** [**五福背后的 Web 3D 引擎 Oasis Engine 正式开源**](https://juejin.cn/post/6925339247348023309)

> 五福背后的 Web 3D 引擎 Oasis Engine 正式开源；相信大家已经体验了今年支付宝五福的活动，无论是今年的五福首页还是打年兽游戏都是由蚂蚁互动图形引擎（代号：Oasis Engine）驱…

**189.** [**可视化拖拽组件库一些技术要点原理分析（三）**](https://juejin.cn/post/6929302655118344200)

> 可视化拖拽组件库一些技术要点原理分析（三）；本文是可视化拖拽系列的第三篇，之前的两篇文章一共对 17 个功能点的技术原理进行了分析：（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/QtELdSAqWoaUmMxPtFBc11wxn4f"},{id:"fs-WCtXdFJB9ofxH0x6RQkcz4G1nOc",category:"tech",title:"掘金收藏夹·小程序（4篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6918101396566835208 小程序：小程序开发与踩坑。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏夹各一个 …",body:`> 来源：https://juejin.cn/collection/6918101396566835208  
> 小程序：小程序开发与踩坑。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**190.** [**公司产品太多了，怎么实现一次登录产品互通？**](https://juejin.cn/post/7123787027652280356)

> 公司产品太多了，怎么实现一次登录产品互通？；大家好，我是老王，最近开发新产品，然后老板说我们现在系统太多了，每次切换系统登录太麻烦了，能不能做个优化，同一账号互通掉（含 8 段代码）

**191.** [**小程序自动化测试入门到实践**](https://juejin.cn/post/6983294039852318728)

> 随着小程序项目越来越复杂，业务场景越来多，花费在回归测试上的时间会越来越多，前端自动化测试就非常有必要提上日程；今天要带来的是: 小程序自动化测试入门教程（含 10 段代码）

**192.** [**不用备案也能支持微信自定义分享**](https://juejin.cn/post/6925273866475995143)

> 我们知道，在微信中打开网页，使用右上角的 ... 分享给朋友/朋友圈，是可以使用 JS SDK 自定义分享卡片文案的；为了让分享内容能够更好的受到监管，从早期会自动读取网页内第一张大图到后期使用 JS…（含 3 段代码）

**193.** [**【七日打卡】开箱即用的微信小程序订阅消息代码封装**](https://juejin.cn/post/6917840080514056205)

> 【七日打卡】开箱即用的微信小程序订阅消息代码封装；本文已授权掘金开发者社区公众号独家使用，包括但不限于编辑、标注原创等权益（含 6 段代码）`,feishuUrl:"https://my.feishu.cn/docx/WCtXdFJB9ofxH0x6RQkcz4G1nOc"},{id:"fs-XSKjdLhAHo48rJxHfhlcM7gPnsd",category:"tech",title:"掘金收藏夹·TypeScript（10篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6916118515908870157 TypeScript：类型系统、实战与进阶。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`…",body:`> 来源：https://juejin.cn/collection/6916118515908870157  
> TypeScript：类型系统、实战与进阶。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**194.** [**2022年了，我才开始学 typescript ，晚吗？（7.5k字总结）**](https://juejin.cn/post/7124117404187099172)

> 2022年了，我才开始学 typescript ，晚吗？（7.5k字总结）；其实早在初学前端时，就有大致了解过 typescript ,但后面工作中基本 vue2 开发为主，所以真正能够接触到 typ…（含 11 段代码）

**195.** [**新发布的 TypeScript 手册！先睹为快！**](https://juejin.cn/post/6938614411397431304)

> 新发布的 TypeScript 手册！先睹为快！；原文地址：Announcing the New TypeScript Handbook

**196.** [**TypeScript 高级用法**](https://juejin.cn/post/6926794697553739784)

> 本文主要介绍 TypeScript 的高级用法，适用于对 TypeScript 已经有所了解或者已经实际用过一段时间的同学，分别从类型、运算符、操作符、泛型的角度来系统介绍常见的 TypeScript…（含 12 段代码）

**197.** [**潮流前端周刊（第20期）- 草海**](https://juejin.cn/post/6921320651122802701)

> 封面图摄于云南泸沽湖草海，一半在云南，一半在四川，挺有意境；记录每周看到的前端潮流技术，筛选后用接地气方式发布于此，关注此专栏可以及时收到更新\\~

**198.** [**TypeScript 的本质！🪐🪐🪐**](https://juejin.cn/post/6920139727903408136)

> TypeScript 的本质！🪐🪐🪐；口诀🤨：四基两空一对象，还有五个falsy值（含 1 段代码）

**199.** [**TypeScript 中提升幸福感的 10 个高级技巧**](https://juejin.cn/post/6919478002925453320)

> TypeScript 中提升幸福感的 10 个高级技巧；用了一年时间的 TypeScript 了，项目中用到的技术是 Vue + TypeScript 的，深感中大型项目中 TypeScript 的必…（含 12 段代码）

**200.** [**推荐 7 个 GitHub 上很火的 TypeScript 的宝库，2021 学 TS 看这篇就够了！**](https://juejin.cn/post/6916495590754877453)

> 推荐 7 个 GitHub 上很火的 TypeScript 的宝库，2021 学 TS 看这篇就够了！；大家好，新年快乐，我是你们的 猫哥，一个不喜欢吃鱼、又不喜欢喵 的超级猫 \\~（含 2 段代码）

**201.** [**2021年与TypeScript愉快玩耍**](https://juejin.cn/post/6917830695301677069)

> 2021年与TypeScript愉快玩耍；近几年，前端领域得到了日新月异的发展，各种新技术、框架层出不穷，前端的圈子越来越大（含 10 段代码）

**202.** [**一份不可多得的 TS 学习指南（1.8W字）**](https://juejin.cn/post/6872111128135073806)

> 一份不可多得的 TS 学习指南（1.8W字）；阿宝哥第一次使用 TypeScript 是在 Angular 2.x 项目中，那时候 TypeScript 还没有进入大众的视野（含 12 段代码）

**203.** [**编写高质量可维护的代码：Awesome TypeScript**](https://juejin.cn/post/6914442673155735560)

> 编写高质量可维护的代码：Awesome TypeScript；这是第 84 篇不掺水的原创，想获取更多原创好文，请搜索公众号关注我们吧\\~ 本文首发于政采云前端博客：编写高质量可维护的代码：Awesom…（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/XSKjdLhAHo48rJxHfhlcM7gPnsd"},{id:"fs-VIcDdn9efocDqaxc1wwcydwcnoh",category:"tech",title:"掘金收藏夹·源码（5篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6917931969292697614 源码：主流库源码解析。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏夹各一个 md…",body:`> 来源：https://juejin.cn/collection/6917931969292697614  
> 源码：主流库源码解析。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**204.** [**从 vue3 和 vite 源码中，我学到了一行代码统一规范团队包管理器的神器**](https://juejin.cn/post/7033560885050212389)

> 从 vue3 和 vite 源码中，我学到了一行代码统一规范团队包管理器的神器；大家好，我是若川，欢迎 follow 我的 github（含 11 段代码）

**205.** [**2K Star！超过 50 个专题、450 个好项目，大半年来推荐过的重磅项目合集 👍**](https://juejin.cn/post/6978856784752541710)

> 2K Star！超过 50 个专题、450 个好项目，大半年来推荐过的重磅项目合集 👍；大家好，我是你们的 猫哥，还是那个不喜欢吃鱼、又不喜欢喵 的超级猫 \\~

**206.** [**迟来的vuex源码笔记，落后大佬一大截**](https://juejin.cn/post/6966124955842904078)

> 迟来的vuex源码笔记，落后大佬一大截；vuex 辅助函数-mapState（含 10 段代码）

**207.** [**推荐 7 个 Vue2、Vue3 源码解密分析的重磅开源项目 👍**](https://juejin.cn/post/6942492146725290020)

> 推荐 7 个 Vue2、Vue3 源码解密分析的重磅开源项目 👍；大家好，我是你们的 猫哥，那个不喜欢吃鱼、又不喜欢喵 的超级猫 \\~

**208.** [**Vue响应式原理简析**](https://juejin.cn/post/6917916823480434695)

> 这是开课吧视频中的小一个 demo ，代码很简单但是思路很清晰\\~；其实是 Vue 1.x 版本核心原理的简单实现，虽然 2.x 版本有很多改进，但是这里用来分析 Vue 响应式的原理足够了（含 5 段代码）`,feishuUrl:"https://my.feishu.cn/docx/VIcDdn9efocDqaxc1wwcydwcnoh"},{id:"fs-YLATdbe26okCTFxIC0AcqbcCnyc",category:"tech",title:"掘金收藏夹·React（10篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6918537332895252494 React：Hooks、原理与实战。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏…",body:`> 来源：https://juejin.cn/collection/6918537332895252494  
> React：Hooks、原理与实战。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**209.** [**「React 进阶」 React 全部 Hooks 使用大全 （包含 React v18 版本 ）**](https://juejin.cn/post/7118937685653192735)

> 「React 进阶」 React 全部 Hooks 使用大全 （包含 React v18 版本 ）；React hooks是react16.8 以后，react新增的钩子API，目的是增加代码的可复用…（含 12 段代码）

**210.** [**前端工程化实战 - 自定义 React 脚手架 & CLI 升级**](https://juejin.cn/post/6989028324202938398)

> 前端工程化实战 - 自定义 React 脚手架 & CLI 升级；⚠️ 本文为掘金社区首发签约文章，未获授权禁止转载（含 12 段代码）

**211.** [**2021年 React项目推荐的和应该放弃的技术方案**](https://juejin.cn/post/6970961123335995406)

> 2021年 React项目推荐的和应该放弃的技术方案；pnpm内置支持了单仓多包，创建了一个非平铺的 node_modules，因此代码无法访问任意包，所有的文件都是基于软连接访问，兼容npm指令，上…

**212.** [**初次邂逅React**](https://juejin.cn/post/6968435419448868872)

> 采用组件化模式、声明式编码，提高开发效率及组件复用率；使用虚拟DOM+优秀的DIffing算法，减少与真实DOM交互（和ajax原理相似）（含 12 段代码）

**213.** [**🔥React 转 Vue2.0 转 Vue3.0 不完全指东🔥**](https://juejin.cn/post/6960245513509699614)

> 🔥React 转 Vue2.0 转 Vue3.0 不完全指东🔥；前几天看到了 Vue 转 React不完全指北这篇文章@俊劫，感觉挺有意思，突然想到自己以前写taro+react+ts,而现在刚好公司…（含 12 段代码）

**214.** [**从零搭建一款PC页面编辑器PC-Dooring**](https://juejin.cn/post/6950075140906418213)

> 从零搭建一款PC页面编辑器PC-Dooring；之前一直忙着调研lowcode平台和开发以下两个项目:（含 3 段代码）

**215.** [**「React进阶」 React全部api解读+基础实践大全(夯实基础2万字总结)**](https://juejin.cn/post/6950063294270930980)

> 「React进阶」 React全部api解读+基础实践大全(夯实基础2万字总结)；很多同学用react开发的时候，真正用到的React的api少之又少，基本停留在Component,React.mem…（含 12 段代码）

**216.** [**最受欢迎的5个React动画库**](https://juejin.cn/post/6945015156933918734)

> 对于React前端开发人员而言，从动画文本或图像到复杂的3D动画，在网页上实现动画是您日常工作不可或缺的一部分；动画可以在构建React应用程序时帮助改善整体用户体验（含 5 段代码）

**217.** [**React 中后台系统多页签实现 ｜ 项目复盘**](https://juejin.cn/post/6941683774153293837)

> React 中后台系统多页签实现 ｜ 项目复盘；在中后台管理类系统中，多页签的需求非常普遍，用户常常需要在多个页签内跳转，比如填写表单时去查询某个列表获取一些字段信息再回到表单页面填写

**218.** [**react hooks+redux+immutable.js打造网易云音乐精美webApp**](https://juejin.cn/post/6844903911367639054)

> react hooks+redux+immutable.js打造网易云音乐精美webApp；上次出了服务端渲染的文章，获得了很多大佬的点赞评论，非常开心（含 3 段代码）`,feishuUrl:"https://my.feishu.cn/docx/YLATdbe26okCTFxIC0AcqbcCnyc"},{id:"fs-SMNFdltnooNUx3xkfFHcCSILnlh",category:"tech",title:"掘金收藏夹·播放器（3篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6946049144137973773 播放器：音视频播放器实现。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏夹各一个 …",body:`> 来源：https://juejin.cn/collection/6946049144137973773  
> 播放器：音视频播放器实现。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**219.** [**浅聊WebRTC视频通话**](https://juejin.cn/post/7000205126719766565)

> WebRTC提供了一套标准API，使Web应用可以直接提供实时音视频通信功能；大部分浏览器及操作系统都支持WebRTC，直接可以在浏览器端发起实时音视频通话，本文以WebRTC初学者的视角去完成一个1…（含 12 段代码）

**220.** [**在Javascript应用程序中执行语音识别**](https://juejin.cn/post/6961758227876970504)

> 在Javascript应用程序中执行语音识别；原文：betterprogramming.pub/perform-spe…（含 4 段代码）

**221.** [**从0到1实现Web端H.265播放器：视频解码篇**](https://juejin.cn/post/6946021617386389511)

> 从0到1实现Web端H.265播放器：视频解码篇；感兴趣的朋友可以看下面的文章了解详情（含 9 段代码）`,feishuUrl:"https://my.feishu.cn/docx/SMNFdltnooNUx3xkfFHcCSILnlh"},{id:"fs-JdwZdOu06oR46oxH1xccWk6rnuf",category:"tech",title:"掘金收藏夹·地图（2篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6918103207730216968 地图：地图可视化与集成。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏夹各一个 m…",body:`> 来源：https://juejin.cn/collection/6918103207730216968  
> 地图：地图可视化与集成。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**222.** [**【前端搞地图】如何设计一张让用户过目不忘的地图**](https://juejin.cn/post/6999162316663029797)

> 【前端搞地图】如何设计一张让用户过目不忘的地图；这是我参与 8 月更文挑战的第 5 天，活动详情查看： 8月更文挑战（含 4 段代码）

**223.** [**3倍+提升，高德地图极致性能优化之路**](https://juejin.cn/post/6917864147514458125)

> 3倍+提升，高德地图极致性能优化之路；随着移动互联网的成熟发展，移动应用技术上呈现出多样化的趋势，业务上倾向打造平台及超级入口，超级应用应运而生`,feishuUrl:"https://my.feishu.cn/docx/JdwZdOu06oR46oxH1xccWk6rnuf"},{id:"fs-BTRQd0v1xoM4FGxtoeRcnMxKn3d",category:"tech",title:"掘金收藏夹·管理（14篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6917967110148882446 管理：团队管理、代码规范、工程协作。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏…",body:`> 来源：https://juejin.cn/collection/6917967110148882446  
> 管理：团队管理、代码规范、工程协作。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**224.** [**设计方案，写了才知道有多香**](https://juejin.cn/post/6996819856033054756)

> 大家好，我是零一，今天要跟大家聊聊开发流程中不起眼的环节——设计方案；你们可能没听过，也可能只是简单得走过过场，别划走，这非常重要！（含 2 段代码）

**225.** [**精读《前端职业规划 - 2021 年》**](https://juejin.cn/post/6965675185890394119)

> 精读《前端职业规划 - 2021 年》；不知道你上次思考前端职业规划是什么时候？

**226.** [**【个人成长】如何搭建前端架构和团队体系**](https://juejin.cn/post/6959181311495897096)

> 【个人成长】如何搭建前端架构和团队体系；自我介绍下，四年工作经验，头两年全栈开发，后两年专职做前端，目前已达到高级前端工程师水平，经历过三家公司（含 1 段代码）

**227.** [**前端项目负责人需要具有的能力**](https://juejin.cn/post/6946210273061502990)

> 因为业务线比较多，所以公司内部每一个项目当中都是一个中级开发在负责项目；以下内容全是从个人角度的理解去给与一些参照

**228.** [**【工具】10分钟快速搭建属于自己的文档网站**](https://juejin.cn/post/6937452670202413087)

> 【工具】10分钟快速搭建属于自己的文档网站；很多同学都希望能够拥有自己的一个文档系统，去记录/总结自己所学到的知识（含 9 段代码）

**229.** [**推荐程序员必备的 10 大 GitHub 仓库，前端占了 7 个！**](https://juejin.cn/post/6924520063399624712)

> 推荐程序员必备的 10 大 GitHub 仓库，前端占了 7 个！；大家好，我是你们的 猫哥，一个不喜欢吃鱼、又不喜欢喵 的超级猫 \\~

**230.** [**爆肝 200 小时，我做了个编程导航！**](https://juejin.cn/post/6920794653310599175)

> 爆肝 200 小时，我做了个编程导航！；最近一个月，上班之余，我几乎将全部时间投入到自己的新项目『 编程导航 』中，熬了30 多个大夜，终于将它上线！

**231.** [**Odlbirds 带你快速生成周报**](https://juejin.cn/post/6921164823279435784)

> 公司要求每周都要写周报，周报的大体内容就是你本周做的事情，暂时不需要所思所想所感(质量要求不高)；通常都是自己从 gitlab 的操作面板筛选出自己本周提交的日志，然后每个提交 title 复制一份（含 12 段代码）

**232.** [**高中毕业：如何用 15 年从小白到技术专家**](https://juejin.cn/post/6920401073345658888)

> 高中毕业：如何用 15 年从小白到技术专家；前端早早聊大会，前端成长的新起点，与掘金联合举办

**233.** [**2021年前端工程师书单推荐**](https://juejin.cn/post/6920428989181870094)

> 本文已收录在前端食堂同名仓库Github github.com/Geekhyt，欢迎光临食堂，如果觉得酒菜还算可口，赏个 Star 对食堂老板来说是莫大的鼓励；之前有读者私信我想要一份前端工程师的成长…

**234.** [**今天聊：中小前端团队 Leader 的管理之路**](https://juejin.cn/post/6919379370667114504)

> 今天聊：中小前端团队 Leader 的管理之路；前端早早聊大会，前端成长的新起点，与掘金联合举办

**235.** [**今天聊：做好前端的 10 个习惯**](https://juejin.cn/post/6916420781069041677)

> 前端早早聊大会，前端成长的新起点，与掘金联合举办；加微信 codingdreamer 进大会专属内推群，赢在新的起跑线，第二十届|前端管理专场，2021-1-23，线上直播：

**236.** [**技术周报 · 2020 前端技术发展回顾**](https://juejin.cn/post/6917905474947907591)

> 技术周报 · 2020 前端技术发展回顾；字节前端技术周报第一期来啦\\~ 欢迎持续关注

**237.** [**前端小团队如何搞基础设施建设？**](https://juejin.cn/post/6917057999328509959)

> 我为什么会思考这个问题？这得从一篇演讲稿说起：；前端搞基建|堂主 - 如何推动前端团队的基础设施建设 - 知乎`,feishuUrl:"https://my.feishu.cn/docx/BTRQd0v1xoM4FGxtoeRcnMxKn3d"},{id:"fs-K5BddlCxKoQX3QxEv8kcFPZHnAg",category:"tech",title:"掘金收藏夹·工程化（16篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6918995853935902728 工程化：构建、规范化、CI/CD、 monorepo 等工程实践。 每篇要点与代码归档：`kb/掘金lovelybo…",body:`> 来源：https://juejin.cn/collection/6918995853935902728  
> 工程化：构建、规范化、CI/CD、 monorepo 等工程实践。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**238.** [**微前端落地，悬着的心终于放下了**](https://juejin.cn/post/6986834120290598942)

> 「本文已参与好文召集令活动，点击查看：后端、大前端双赛道投稿，2万元奖池等你挑战！」；产品提出系统要模块化，通过不同的模块组合构建我们的应用（含 12 段代码）

**239.** [**前端工程化实战 - 企业级 CLI 开发**](https://juejin.cn/post/6982215543017193502)

> 前端工程化实战 - 企业级 CLI 开发；⚠️ 本文为掘金社区首发签约文章，未获授权禁止转载（含 12 段代码）

**240.** [**解放生产力，自动化生成vue组件文档**](https://juejin.cn/post/6979142855738523679)

> 解放生产力，自动化生成vue组件文档；Vue框架在前端开发中应用广泛，当一个多人开发的Vue项目经过长期维护之后往往会沉淀出很多的公共组件，这个时候经常会出现一个人 开发了一个组件而其他维护者或新接手…（含 12 段代码）

**241.** [**经验之谈-关于实际项目微前端优化**](https://juejin.cn/post/6966189658132709390)

> 一个在某某行业为运营商提供服务的科技公司；首先会开发一个关于机器各种功能的运营系统（机器中心）（含 2 段代码）

**242.** [**【译】微前端**](https://juejin.cn/post/6964219246528167966)

> 原文地址：martinfowler.com/articles/mi…；扩展前端开发，多个前端团队同时开发一个大而复杂的产品，就更困难了（含 12 段代码）

**243.** [**钉钉前端-如何设计前端实时分析及报警系统**](https://juejin.cn/post/6961605698069381134)

> 钉钉前端-如何设计前端实时分析及报警系统；本文来自 2020年4月25日，前端早早聊第五届“前端搞监控”专场分享嘉宾 - 钉钉前端团队监控负责人 烛象(slashhuang) 的分享实录《钉钉前端-如…

**244.** [**前端智能化看“低代码/无代码”**](https://juejin.cn/post/6959794588898820127)

> 阿里巴巴集团 @大淘宝技术，服务9亿用户，赋能各行业1000万商家，作为核心技术团队保障14次双十一购物狂欢节成功；什么是低代码/无代码开发？业界对于低代码/无代码开发是否存在其他不同的理解？

**245.** [**前端智能化——图层抽象与优化**](https://juejin.cn/post/6960933940307689508)

> 在设计稿生成代码流程中，我们需要先将图层解析为UI节点，而后再通过布局算法生成代码；作为前端智能化的第一步，解析的UI数据关乎后续的代码还原质量，因此需要一套方案来保证解析阶段能输出通用而有效的UI节…（含 9 段代码）

**246.** [**前端工程化篇**](https://juejin.cn/post/6960190316427100167)

> 将一个复杂的程序依据一定的规则(规范)封装成几个块(文件), 并进行组合在一起；块的内部数据与实现是私有的, 只是向外部暴露一些接口(方法)与外部其它模块通信（含 12 段代码）

**247.** [**花半天时间，轻松打造前端CI/CD工作流**](https://juejin.cn/post/6944878021560139783)

> 花半天时间，轻松打造前端CI/CD工作流；CI/CD 是 Continuous Intergration/Continuous Deploy 的简称，翻译过来就是持续集成/持续部署（含 1 段代码）

**248.** [**前端工程化之低代码体系**](https://juejin.cn/post/6943564601694879775)

> @https://www.tuya.com/；本文由团队成员 萧凡 撰写，已授权涂鸦大前端独家使用，包括但不限于编辑、标注原创等权益

**249.** [**打造前端团队的 Vue CLI 工具**](https://juejin.cn/post/6925227362808250375)

> 打造前端团队的 Vue CLI 工具；主要功能包括基础组件,通用业务组件，网络请求库，Proxy跨域代理，Auth权限，Router路由unit,e2e测试，eslint代码规范，Mock data本…（含 12 段代码）

**250.** [**带你入门前端工程（二）：统一规范**](https://juejin.cn/post/6921524974687617037)

> 代码规范是指程序员在编码时要遵守的规则，规范的目的就是为了让程序员编写易于阅读、可维护的代码；试想一下，一个几十万行代码的项目，存在几种不同的代码规范，阅读起来是什么感受？连代码缩进使用空格还是 Ta…（含 12 段代码）

**251.** [**《带你入门前端工程》开源了**](https://juejin.cn/post/6920456879973859342)

> 这是一本关于前端工程化的小书（4W 字左右 ）；github.com/woai3c/intr…

**252.** [**「前端工程化」从0-1搭建react，ts脚手架（1.2w字超详细教程）**](https://juejin.cn/post/6919308174151385096)

> 「前端工程化」从0-1搭建react，ts脚手架（1.2w字超详细教程）；④nodejs执行终端命令 如 npm install（含 11 段代码）

**253.** [**【七日打卡】 Vue项目架构团队自动化资产生成的管理思考**](https://juejin.cn/post/6918720683807604744)

> 【七日打卡】 Vue项目架构团队自动化资产生成的管理思考；本文已授权掘金开发者社区公众号独家使用，包括但不限于编辑、标注原创等权益（含 9 段代码）`,feishuUrl:"https://my.feishu.cn/docx/K5BddlCxKoQX3QxEv8kcFPZHnAg"},{id:"fs-JKtWdo5lfofvJqxADZPc4dsontg",category:"tech",title:"掘金收藏夹·测试（2篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6922062289856118798 测试：前端单元测试与自动化测试。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏夹各…",body:`> 来源：https://juejin.cn/collection/6922062289856118798  
> 测试：前端单元测试与自动化测试。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**254.** [**5个用于测试Vue.js应用程序的有用工具和库**](https://juejin.cn/post/6978474642562351117)

> 5个用于测试Vue.js应用程序的有用工具和库；在过去的几年中，Vue.js已成为最受欢迎的Web应用程序框架之一，考虑到它的灵活性、易用性和生产力，这并不令人惊讶

**255.** [**带你入门前端工程（四）：测试**](https://juejin.cn/post/6921969582731165704)

> 在规定的条件下对程序进行操作，以发现程序错误，衡量软件质量，并对其是否能满足设计要求进行评估的过程；也可以这样理解：测试的作用是为了提高代码质量和可维护性（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/JKtWdo5lfofvJqxADZPc4dsontg"},{id:"fs-X7T4dKN5to5awKxFZMqcT8odn2g",category:"tech",title:"掘金收藏夹·架构（7篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6923548242068127758 架构：前端架构设计与技术选型。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏夹各一…",body:`> 来源：https://juejin.cn/collection/6923548242068127758  
> 架构：前端架构设计与技术选型。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**256.** [**Vue+微前端(QianKun)落地实施和最后部署上线总结**](https://juejin.cn/post/6973156414210441247)

> Vue+微前端(QianKun)落地实施和最后部署上线总结；微前端(QianKun)落地实施和最后部署上线总结（含 12 段代码）

**257.** [**手把手教你搭建一个无框架埋点体系**](https://juejin.cn/post/6971370594117877796)

> 作者：Lilly Jiang, Aiqing Dong；一般来说，一个完整的埋点体系由以下三个部分构成：（含 12 段代码）

**258.** [**浅谈如何从状态机的角度来思考业务代码**](https://juejin.cn/post/6970898599999701005)

> 浅谈如何从状态机的角度来思考业务代码；本文通过实际业务例子举例，如何将状态机思想迁移并运用到实际业务开发场景中，从而帮助我们在开发中，简化复杂的多状态流转场景（含 6 段代码）

**259.** [**设计模式-简单易懂的观察者模式（四）**](https://juejin.cn/post/6970724597029142564)

> 设计模式-简单易懂的观察者模式（四）；这是我参与更文挑战的第2天，活动详情查看： 更文挑战（含 8 段代码）

**260.** [**设计模式这样学也太简单了吧！**](https://juejin.cn/post/6953423646664687652)

> 它是解决特定问题的一系列套路，是前辈们的代码设计经验的总结，具有一定的普遍性，可以反复使用；其目的是为了提高代码的可复用性、可读性、可维护性（含 12 段代码）

**261.** [**以前端架构师身份，从零开始搞事搞事搞事（1）**](https://juejin.cn/post/6952066955868110879)

> 以前端架构师身份，从零开始搞事搞事搞事（1）；在阿里加班加腻了的我，遂选择国企，作为人生的下一站

**262.** [**亲自动手设计一个高并发的秒杀系统**](https://juejin.cn/post/6923521556706492424)

> 有多款商品，每款商品均100件，每人限每款商品最多购买一件；在约定时间之前，只能看到产品页面，购买按钮置灰`,feishuUrl:"https://my.feishu.cn/docx/X7T4dKN5to5awKxFZMqcT8odn2g"},{id:"fs-NSXmdQ7zWoNolvxryQUcwfVMnQg",category:"tech",title:"掘金收藏夹·鸿蒙（1篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6971444400995958814 鸿蒙：HarmonyOS 开发入门。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏…",body:`> 来源：https://juejin.cn/collection/6971444400995958814  
> 鸿蒙：HarmonyOS 开发入门。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**263.** [**HarmonyOS 来了，如何开发一个鸿蒙应用，起始篇**](https://juejin.cn/post/6970820058629013541)

> HarmonyOS 来了，如何开发一个鸿蒙应用，起始篇；(万字长文，最后一个类型你一定看不懂)TypeScript 的 Utility Types，你真的懂吗？（含 12 段代码）`,feishuUrl:"https://my.feishu.cn/docx/NSXmdQ7zWoNolvxryQUcwfVMnQg"},{id:"fs-Raxdd78oSoxDcfx0MfrcKuflnOb",category:"tech",title:"掘金收藏夹·视频（5篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6949350136552095757 视频：音视频技术与处理。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收藏夹各一个 m…",body:`> 来源：https://juejin.cn/collection/6949350136552095757  
> 视频：音视频技术与处理。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**264.** [**NPlayer 支持移动、平板、桌面，高度可定制的弹幕视频播放器**](https://juejin.cn/post/6963818430885527565)

> NPlayer 支持移动、平板、桌面，高度可定制的弹幕视频播放器；NPlayer 是一个高度可定制、支持移动端、功能强大的弹幕视频播放器（含 6 段代码）

**265.** [**原来爱优腾等视频网站都是用这个来播放流媒体的**](https://juejin.cn/post/6954761121727250439)

> 原来爱优腾等视频网站都是用这个来播放流媒体的；这是从零开发弹幕播放器的第三篇，上一篇请查看 流媒体视频基础 MSE 入门 & FFmpeg 制作视频预览缩略图和 fmp4（含 12 段代码）

**266.** [**Web前端WebRTC攻略(三) 传输协议UDP/RTP/RTCP**](https://juejin.cn/post/6952849597148430344)

> Web前端WebRTC攻略(三) 传输协议UDP/RTP/RTCP；导语 | 音视频时代，WebRTC在形形色色的产品和业务场景下均有落地（含 2 段代码）

**267.** [**使用Javascript制作BadApple字符画视频 | 创作者训练营第二期**](https://juejin.cn/post/6953029932968574984)

> 使用Javascript制作BadApple字符画视频 | 创作者训练营第二期；是这样的，最近有B站的小伙伴在我某个视频下评论，让我分享一下，这个BadApple动态效果怎么做（含 12 段代码）

**268.** [**【附源码】跨界救场：如何用纯前端的方式获取视频首帧**](https://juejin.cn/post/6948585741555335176)

> 【附源码】跨界救场：如何用纯前端的方式获取视频首帧；最近在搬砖时遇到一个问题，在商详页面有些商品只有视频，没有封面图（含 10 段代码）`,feishuUrl:"https://my.feishu.cn/docx/Raxdd78oSoxDcfx0MfrcKuflnOb"},{id:"fs-QTRQdpmykorDQAx95BTcinV8nib",category:"tech",title:"掘金收藏夹·RN（1篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：https://juejin.cn/collection/6964708360566341662 RN：React Native 开发。 每篇要点与代码归档：`kb/掘金lovelybo27收藏夹269篇/`（本收…",body:`> 来源：https://juejin.cn/collection/6964708360566341662  
> RN：React Native 开发。  
> 每篇要点与代码归档：\`kb/掘金lovelybo27收藏夹269篇/\`（本收藏夹各一个 md）。

**269.** [**在腾讯我们团队做了哪些react-native的性能优化**](https://juejin.cn/post/6964607946336501797)

> 在腾讯我们团队做了哪些react-native的性能优化；这篇文章的标题可能有点大,作者的本意是想给大家分享一下在腾讯的这段时间从事 react-native 相关的工作,是如何对 react-nat…（含 3 段代码）`,feishuUrl:"https://my.feishu.cn/docx/QTRQdpmykorDQAx95BTcinV8nib"},{id:"fs-NsmFdmR6qoiqJexuml2cGJGWnZe",category:"tech",title:"掘金 lovelybo 27 收藏夹 · 全量整理总览（269篇）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"个主题收藏夹、272 篇（去重 269、抓取 269），182 万字 / 1715 个代码块，全部逐篇归档到 kb，按主题建 27 个文档。 总清单：kb/掘金-lovelybo27收藏夹全量清单.md；逐篇笔记：kb/…",body:`> 27 个主题收藏夹、272 篇（去重 269、抓取 269），182 万字 / 1715 个代码块，全部逐篇归档到 kb，按主题建 27 个文档。  
> 总清单：kb/掘金-lovelybo27收藏夹全量清单.md；逐篇笔记：kb/掘金lovelybo27收藏夹269篇/（269 个 md）。  
> Demo：CSS 收藏夹 48 篇做成「CSS 创意工坊」（32 个可运行效果 + 4 个资源卡片，public/apps/css-arts/），本地预览 127.0.0.1:9040。可视化收藏夹 11 篇为知识文章，做要点笔记不强行做 demo。3D 收藏夹与上批 webgl-showcase 重复，不重做。  
> 整理原则：能点开就玩的效果做成 demo；工具库/知识点/方法论类只做笔记与清单卡片，不强行造 demo。

| # | 主题 | 篇数 | 飞书文档 |
|-|-|-|-|
| 1 | 3D / Three.js | 12 | [打开](https://my.feishu.cn/docx/Y1K1d2RTAo1kKexEI1jckbPxnCg) |
| 2 | 业务 | 3 | [打开](https://my.feishu.cn/docx/RtOUd1tCZooy2IxXCj8cbGLznVh) |
| 3 | 项目 | 6 | [打开](https://my.feishu.cn/docx/O96GdFOT4oZO1NxglA2cWSeJnRh) |
| 4 | ES6 | 10 | [打开](https://my.feishu.cn/docx/PsFqdxNdIo8GXkxLAstcC5YMnCo) |
| 5 | 大前端 | 14 | [打开](https://my.feishu.cn/docx/QeqFdDNiYoRQZzxtmXLcL7Asn3R) |
| 6 | Node | 24 | [打开](https://my.feishu.cn/docx/VWgxdPFDLoH3NyxLRKsc5ybNnob) |
| 7 | 浏览器 | 4 | [打开](https://my.feishu.cn/docx/H3VVdwsJTonkAuxljAbcWTC1npc) |
| 8 | HTML | 3 | [打开](https://my.feishu.cn/docx/E69adPZwvoKzx4xUZrgcUvRCnJh) |
| 9 | CSS | 48 | [打开](https://my.feishu.cn/docx/SJqMdi1J4oMPDixhOdxcltyunGd) |
| 10 | 编辑器 | 14 | [打开](https://my.feishu.cn/docx/PB44dbU5Ro0Od7xpLNScMwGKnDd) |
| 11 | 网站 | 7 | [打开](https://my.feishu.cn/docx/SBS2d4ivjoPce6xH8rrcUk7vnng) |
| 12 | 性能优化 | 24 | [打开](https://my.feishu.cn/docx/BFNRdG7QboefYPxitn8ctHZMnpf) |
| 13 | 工具 | 9 | [打开](https://my.feishu.cn/docx/ETULdujJwozVB6xs3umc87UOn5c) |
| 14 | 可视化 | 11 | [打开](https://my.feishu.cn/docx/QtELdSAqWoaUmMxPtFBc11wxn4f) |
| 15 | 小程序 | 4 | [打开](https://my.feishu.cn/docx/WCtXdFJB9ofxH0x6RQkcz4G1nOc) |
| 16 | TypeScript | 10 | [打开](https://my.feishu.cn/docx/XSKjdLhAHo48rJxHfhlcM7gPnsd) |
| 17 | 源码 | 5 | [打开](https://my.feishu.cn/docx/VIcDdn9efocDqaxc1wwcydwcnoh) |
| 18 | React | 10 | [打开](https://my.feishu.cn/docx/YLATdbe26okCTFxIC0AcqbcCnyc) |
| 19 | 播放器 | 3 | [打开](https://my.feishu.cn/docx/SMNFdltnooNUx3xkfFHcCSILnlh) |
| 20 | 地图 | 2 | [打开](https://my.feishu.cn/docx/JdwZdOu06oR46oxH1xccWk6rnuf) |
| 21 | 管理 | 14 | [打开](https://my.feishu.cn/docx/BTRQd0v1xoM4FGxtoeRcnMxKn3d) |
| 22 | 工程化 | 16 | [打开](https://my.feishu.cn/docx/K5BddlCxKoQX3QxEv8kcFPZHnAg) |
| 23 | 测试 | 2 | [打开](https://my.feishu.cn/docx/JKtWdo5lfofvJqxADZPc4dsontg) |
| 24 | 架构 | 7 | [打开](https://my.feishu.cn/docx/X7T4dKN5to5awKxFZMqcT8odn2g) |
| 25 | 鸿蒙 | 1 | [打开](https://my.feishu.cn/docx/NSXmdQ7zWoNolvxryQUcwfVMnQg) |
| 26 | 视频 | 5 | [打开](https://my.feishu.cn/docx/Raxdd78oSoxDcfx0MfrcKuflnOb) |
| 27 | RN | 1 | [打开](https://my.feishu.cn/docx/QTRQdpmykorDQAx95BTcinV8nib) |`,feishuUrl:"https://my.feishu.cn/docx/NsmFdmR6qoiqJexuml2cGJGWnZe"},{id:"fs-SeLxdKGNEorASLx0PVRctQQKnLs",category:"tech",title:"掘金 lovelybo 补充 6 收藏夹 · 13 篇精选归纳",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来自 lovelybo 的 6 个补充收藏夹（语法糖 / 新功能 / 产品 / 移动端 / Nginx / 组件封装），共 13 篇，与之前整理的 27 收藏夹 269 篇零重复。全部为技术干货提炼，不放原文。这批以知识…",body:`> 来自 lovelybo 的 6 个补充收藏夹（语法糖 / 新功能 / 产品 / 移动端 / Nginx / 组件封装），共 13 篇，与之前整理的 27 收藏夹 269 篇零重复。全部为技术干货提炼，不放原文。这批以知识 / 方法论 / 实战踩坑为主，没有适合做成交互 demo 的题材，按既定规则只做知识卡片入库。


## 一、编译与工程化（4篇）

### 1. 前端也要懂编译：AST 从入门到上手指南（字节教育）

从日常工具切入：Babel 转译、CSS 预处理、代码压缩、ESLint、Prettier 的底层基石都是抽象语法树（AST）。文章讲清 AST 是什么（源码的结构化树形表示）、编译的一般流程（parse → transform → generate），并上手用 AST 做实际的代码改造。  
**可迁移点**：理解 AST 就能自己写 codemod、自动化重构、定制 lint 规则——这是从"用工具"到"造工具"的分水岭。

### 2. 设计稿（UI 视图）自动生成代码方案的探索（美团技术团队）

设计稿转代码是前端重复度最高、占比大但复杂度低的工作。早期方案是把业务组件模块化成通用视图库 + 拖拽拼接，但个性化业务下通用库覆盖不全。美团探索的是从设计稿（UI 视图）直接生成代码的自动化方案。  
**可迁移点**：D2C（Design to Code）的核心矛盾是"通用视图库的复用率"与"个性化定制"的平衡；评估这类方案要看它在真实业务里的覆盖率与可维护性。

### 11. 用 Nginx 把前端工程部署到域名的子路径上（大骆）

真实场景：产品 A 部署在域名根路径，新功能另起工程 B，但对外只有一个域名。讲如何把 B 工程挂到 \`www.xxx.com/b\` 这样的子路径上——涉及 Nginx 的 location 匹配、try_files、静态资源路径与前端路由 base 的配合。  
**可迁移点**：同域名多工程共存的通用解法 = Nginx 子路径 location 转发 + 前端路由 base 对齐 + 资源路径用绝对路径，三者缺一都会 404。

### 12. 前端 Nginx 知识梳理（黑色的枫）

面向前端的 Nginx 系统梳理：什么是 Nginx（高性能 HTTP + 反向代理 + 负载均衡服务器，事件驱动、省资源）、为什么开发/测试/预生产多环境都要用它配代理，到常用配置（反向代理、负载均衡、静态服务器、跨域处理）。  
**可迁移点**：Nginx 是前端必须掌握的"环境胶水"；把反向代理、负载均衡、静态托管三件事的配置模板存下来，比每次现查高效得多。


## 二、前端进阶实战（3篇）

### 3. 实现 Web 端指纹登录（神奇的程序员）

浏览器提供 Web Authentication API（WebAuthn），可以调用设备指纹/生物识别来做身份认证。作者把这套 API 跑通并用到自己的开源项目里，讲了从注册凭证到指纹登录的完整实现。  
**可迁移点**：WebAuthn 让 Web 端也能做免密生物认证；这是"前端能直接调用硬件安全能力"的典型案例，适合做登录体验升级的技术储备。

### 7. Console.log 日志的改造之路（cmit_zhyytFrontend）

移动端调试常用 VConsole，但低端机上日志打印过多会导致面板卡死 / 程序崩溃。文章讲如何改造 log：做日志分级与开关、批量缓冲、按需上报，避免海量同步打印拖垮性能。  
**可迁移点**：调试工具本身也可能成为性能瓶颈；生产环境的日志要有"分级 + 节流 + 开关"，不能无条件全量打印。

### 13. 从 0 到 1 搭建前端团队的组件系统（徐小夕）

市面有 Ant Design、ElementUI 等成熟组件库，B 端中台产品够用；但要服务多业务线、统一品牌与交互规范时，需要自建组件系统。文章讲从零搭建的体系：组件分层（基础 / 业务 / 区块）、规范制定、文档与调试、版本管理与发布。  
**可迁移点**：自建组件库的价值不在"再造轮子"，而在"统一设计语言 + 跨项目复用 + 降低维护成本"；先想清楚服务范围和治理机制，再动手写代码。


## 三、移动端开发（6篇）

### 5. H5 支付踩坑记（牙膏）

App 内接入第三方（微信 / 支付宝）H5 支付，作者以项目维度记录遇到的坑与处理：跳转浏览器调起支付、回跳处理、支付域名白名单配置、不同业务场景（如抽金币小游戏）的特殊问题。  
**可迁移点**：H5 支付的坑多在"配置与流程衔接"（域名白名单、回调地址、回跳体验），不在支付代码本身；对接前先把官方常见问题过一遍能省大量时间。

### 6. 中高级前端必须注意的 40 条移动端 H5 坑位指南（JowayYoung / 网易）

网易三年半移动端实战的集大成：40 条 H5 坑位，覆盖 iOS/Android 兼容、软键盘、滚动穿透、1px、安全区、点击延迟、字体、手势等。93k 阅读的高赞长文。  
**可迁移点**：当作"移动端避坑 checklist"常备；很多坑的表现是"真机才有、模拟器不复现"，所以真机回归不可替代。

### 8. Flutter 图片控件适配之路（网易云音乐技术团队）

Flutter 1.22 的图片控件缓存完全自管理、没有磁盘缓存，性能体验差。方案：利用 CDN 资源 URI 唯一的特点，直接用 URI 做缓存标识，绕过 HTTP 304 协商，节省确认请求；并补齐磁盘缓存。  
**可迁移点**：图片是带宽占比最大的资源；缓存策略的核心是"用业务上稳定的唯一标识替代协议协商"，能在正确性与性能间取得平衡。

### 9. uni 实现 App 的 H5 支付详细流程（微信、支付宝）（十一师兄）

uni-app 场景下 H5 支付的实操：安卓端需跳转浏览器调起微信支付，跳转 URL 必须是后台配置过白名单的域名；核心代码就是把拼好的 webView 地址跳转过去。  
**可迁移点**：与第 5 篇互补——一篇讲坑，一篇给最小可行代码；关键前置条件都是"支付域名在后台白名单里配好"。

### 10. 浅谈移动端开发技术（nuIl）

从 Native App 讲起，梳理 Hybrid App 的技术体系（WebView、JSBridge、离线包、RN 等），结合作者从成熟体系到从零搭建、再到接触 React Native 的经历，串起 H5 开发的全貌。  
**可迁移点**：理解移动端技术演进（Native → Hybrid → RN / Flutter）的脉络，才能判断什么场景该用什么方案，而不是盲目追新。


## 四、职业认知（1篇）

### 4. 年薪千万的产品经理打开了我对这个职位的新认知（冰_河）

作者结识一位大厂年薪近千万的产品经理，刷新了对"产品经理"的认知：只画原型远不等于产品经理。真正的产品经理要懂用户、懂商业、懂取舍，对需求和结果负责。  
**注意**：偏职场感悟、带个人色彩，干货密度低于技术篇；价值在"别把岗位等同于最表面的产出"这个提醒。


## 五、说明

- **入库范围**：6 个收藏夹全量 13 篇，与之前 lovelybo 27 收藏夹 269 篇做 ID + 标题双重去重，零重复。
- **处理方式**：按既定规则，知识 / 方法论 / 实战类只做笔记卡片，不做交互 demo；本批无适合"点开就玩"的题材。
- **本地笔记**：\`kb/掘金lovelybo新6收藏夹13篇/\`（每篇一个 md，含要点与核心代码）。
- **清单**：\`kb/掘金lovelybo新6收藏夹清单.md\`。`,feishuUrl:"https://my.feishu.cn/docx/SeLxdKGNEorASLx0PVRctQQKnLs"},{id:"fs-T3zPdyenOoUN7NxrKfkckUVbnwb",category:"tech",title:"AI 复刻可交互 3D 书房 · Liquid Glass 三个开源 Skill 拆解",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 Meng To 用 AI（文中称 GPT-6.2 Astra）一把复刻出可交互 Three.js 书房——桌上物件基本都能点、笔也有反馈、点 Sunset 全屋光影变暖。真正的价值不在效果本身，而在他开源了三个「…",body:`## 一句话

Meng To 用 AI（文中称 GPT-6.2 Astra）一把复刻出可交互 Three.js 书房——桌上物件基本都能点、笔也有反馈、点 Sunset 全屋光影变暖。真正的价值不在效果本身，而在他开源了三个「给 coding agent 用的可复用操作手册」（skill），把验证过的流程沉淀成资产。

## 来源信息

- 文章：微信公众号「SuperMMM / 初识Threejs」，原创 SuperMMM，2026-11-24 08:00 河南
- 在线 demo：https://threeui.com/studio-glass （点 Sunset 切光影，桌上物件可交互）
- 开源仓库：https://github.com/MengTo/Skills （作者 MengTo = DesignCode 创始人，真实）
- 文中三个 skill 路径：

  - \`agent-skills/ui/refract-liquid-glass\`
  - \`agent-skills/ui/shade-glass-button-press\`
  - \`agent-skills/3d/light-a-threejs-workspace\`
- 核实状态：三个目录 2026-11-22 均真实提交，各有 SKILL.md + demo，下方手法摘自原文 SKILL.md，非臆测。

## 文章核心观点

1. **交互密度才是差距**：能看 ≠ 能玩。桌上每样东西都能点、都有反馈，这是拉开差距的地方。
2. **Liquid Glass + 光照联动**这类细节最能提升产品质感（点 Sunset 整个房间光影变暖）。
3. **沉淀 skill 比单纯炫技更有长期价值**：把验证过的流程做成可复用手册，喂给模型就能提高下次成功率。
4. **「大模型时代的古法编程」**：作者自陈 Astra 默认表现一般、但上限很高，需要精心引导、反复对比参考、持续修正。你得懂什么是好效果，才能指挥模型往那儿走。
5. 做 Three.js 的瓶颈已从「会不会写 shader」变成「会不会用 AI 高效产出高质量 3D 交互」。

## 三个开源 Skill 拆解（干货）

### 1. refract-liquid-glass · 折射液态玻璃面板

做出能拖动的锐利玻璃面板，透过圆角玻璃唇折射实时背景。

- **先定视觉测试靶**：把面板跨在细斜线、亮窗框、暗表面上，检验线条能否透过面板仍可辨、在肩部弯曲、在边缘外接回原场景。
- **渲染透镜**：画玻璃前先把背景渲染到纹理（Three.js 可共用线性色 render target）；按 CSS 像素测 DOM rect，用圆角盒 signed distance + 屏幕导数算覆盖，高曲率剖面只留给「肩部」，平面保留细节。
- **折射核心代码**（视线朝向法线、入射沿 -Z、厚度按 CSS 像素）：

  \`\`\`glsl
  vec3 ray = refract(vec3(0., 0., -1.), normal, 1. / 1.46);
  vec2 offsetPx = thicknessPx * ray.xy / max(-ray.z, 0.15);
  vec2 sampleUV = (fragmentPx + offsetPx) / viewportPx;
  \`\`\`
- **反射**：沿边缘法线更远处采样反射色，掠射角加大贡献；hover 局部改变反射与视厚度。先在明暗两种背景上调边缘强度。
- **拖动回弹**：标题/把手捕获指针；玻璃、图标、文字、命中坐标共用同一显示变换；远端边缘用阻尼弹簧滞后；减弱动态效果时抑制振荡。

### 2. shade-glass-button-press · 玻璃按钮按压反馈

把「接触 / 激活 / 释放」当三个独立事件，原生 button 负责激活与键盘语义，shader 只收接触点和时钟。

- **按住**：pointer down 存局部接触点；用高斯衰减在接触处压凹表面、降低光学厚度；保留键盘焦点环，Space/Enter 用按钮中心作接触点走同一激活路径。
- **释放波**：所有距离在同一物理空间算（归一化 UV 乘按钮尺寸再测半径，宽按钮和方按钮波才一致）。

  \`\`\`glsl
  vec2 delta = (uv - contactUV) * buttonSize;
  float reach = length(max(contactUV, 1. - contactUV) * buttonSize);
  float travel = (1. - pow(1. - t, 1.7)) * (reach + bandWidth);
  float d = (length(delta) - travel) / bandWidth;
  float crest = exp(-d*d);
  float wake = exp(-pow((d + 1.1) / 1.6, 2.));
  \`\`\`
- **泛光/色散**：波峰处采样相邻 RGB 做短暂光谱分离；边缘距离门控高光让波抵达时边缘吃光；释放约 700–1000ms。玻璃、图标、文字共用一个时钟；新点击替换该按钮上一次波。

### 3. light-a-threejs-workspace · Three.js 书房布光

核心：可调百叶窗在程序化书桌上投下可见光束（体积散射在遇到第一个不透明表面处停止）。

- **场景清单**：窗墙、胡桃木书桌、显示器、机械键盘、植物、台灯；木纹和屏幕壁纸本地生成。
- **关键约束**：同一太阳角 + 百叶间距投阴影、在可见空气中集成散射直到第一个不透明表面；暴露「百叶开合」滑杆同时驱动阴影与光束；相机摆到百叶、书桌、显示器同框；屏幕后放哑光墙；木纹沿长度方向一致。
- **检验法**：关百叶看桌面光斑变化；相机滑过屏幕边缘检查光束是否在第一个不透明面处截断。
- **Remix 提示词**：把窗移到显示器后、改成雨夜阅读室。

## 对自己的启发（webgl-showcase 可借鉴）

- 这三个 skill 的手法（折射玻璃、按压波、百叶体积光）都能拆成独立 Three.js demo，比整屋复刻更可控，适合补进 webgl-showcase。
- 「先定视觉测试靶 → 再调参数 → 明暗两种背景都验一遍」的验证习惯，可直接套用到任何 shader 效果的质量把控。
- Skill 化思路：做完一个效果就把「提示词 + 关键代码 + 检验法」存一份，下次让 AI 复用——这正是我这套 kb/飞书沉淀要解决的问题。
- 注意：文中「GPT-6.2 Astra」是作者说法，未独立核实；但 skill 与 demo 真实可查，价值不依赖具体模型版本。

## 可迁移点 / 一句话可记住

- 可迁移点：把「验证过的流程」写成 SKILL.md（触发条件 + 核心代码 + 检验法）喂给 agent，比每次从零描述需求成功率高得多。
- 可记住：能看 ≠ 能玩，交互密度决定 3D 产品的档次；而 skill 沉淀决定你能不能稳定复现好效果。`,feishuUrl:"https://my.feishu.cn/docx/T3zPdyenOoUN7NxrKfkckUVbnwb"},{id:"fs-Z5DvdmhQsoMuGPx37xccVJiWn6c",category:"tech",title:"dsh-image-gen · 给 DeepSeek Harness 装上图像创作工作流",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：微信公众号「开源星探」2026-11-25 文章，GitHub 已核实：https://github.com/shanliuling/dsh-image-gen （作者 shanliuling，Apache-2.0…",body:`> 来源：微信公众号「开源星探」2026-11-25 文章，GitHub 已核实：https://github.com/shanliuling/dsh-image-gen （作者 shanliuling，Apache-2.0，1.7K+ Star，GitHub Trending TypeScript 日榜第 8，最近提交 2026-11-24）。  
> 类型：工具 / 资讯。按规则只做笔记，不做 demo（它是 DSH 插件，不是网页交互题材）。

## 一句话

**DeepSeek Harness（DSH，"一切皆插件"的智能体框架）的原生图像创作插件。** 它不是在对话框塞个"生图"按钮，而是让 Agent 本身学会画图——能一次规划生成一整组图、能看懂画布上的涂鸦和圈选、能自己去灵感库找风格模板。已有 ChatGPT/Grok/Google 订阅的话，直接登录就能用，**不用买 API Key**。

## 解决什么痛点

DSH 架构很灵活（模型、工具、存储都是插件），但原生图像能力弱——想在对话里直接出图/改图，要么跳去别的应用，要么自己折腾各种 API。这个插件把"生图→编辑→管理"整条链路原生融进 Agent 对话。

## 八大核心能力

1. **对话批量生图**：一句话描述数量和统一要求，Agent 自己拆成多条 Prompt 逐张生成，**单次最多 10 张**，整组附在同一条回复里。比例/清晰度/模型可统一指定；单张失败不影响其余，最后报"成功 X/共 Y"并列出失败原因。配图、分镜、系列插画、变体适用。（区别于 Studio 批量：Studio 是同一 Prompt 出多张候选让你挑）
2. **看得懂草图的 AI 画布**（基于 tldraw 无限画布）：Agent 能读画布内容和当前选区——草图→成图（画个火柴人说"生成二次元剑士"）、圈哪改哪（圈出剑说"换成斧头"只改局部）、组合参考（多图选中作参考，重复导入自动去重）。每步结果留画布上可继续迭代。
3. **GIF 动图**：GPT Image 2.6 等模型直接生成循环动画，对话卡片播放、调倍速（0.2×–2×）、逐帧时间轴；**按帧写评论修改**——在画面点位置写意见，评论只显示在那一帧，一次发送重绘整段，新结果作新版本保留（仅 OpenAI/兼容渠道）。还能输出 SVG 矢量（文生图，OpenAI 渠道）。
4. **500+ Prompt 灵感库**：手绘风格手册 + awesome-gpt-image-2 案例集。对话里点名"用风格 #123""莫兰迪色系""信息图排版"，Agent 先检索模板再套主题出图；风格/排版/主题色可组合。图片本地缓存，浏览学习不耗 Token。
5. **Studio 工作台**：不用对话、精细调参——Provider/模型/比例/质量/水印全摆出来，一次出 1–4 张候选，满意的才存；可从灵感库带入 Prompt，或拖历史图进来"继续编辑（垫图）"作图生图参考（最多 5 张）。
6. **多模型横向对比**：同一组 Prompt+参考图并发调多个模型，铺一张画布对比。
7. **图库管理**：统一管理对话和 Studio 保存的图，按工作区隔离，支持搜索/筛选/收藏/下载/再编辑/批量管理。
8. **本地 ComfyUI 多工作流**：有本地 GPU 就能调用，导入多个命名工作流，Agent 按名称选；支持文生图/图生图/批量。占位符 \`{{prompt}}{{seed}}\`，宽高写 \`{{width}}\`/\`{{height}}\`，图生图 LoadImage 写 \`{{image}}\`。**角色一致性**：说"保持这个角色换到雪地"，模型沿用同一主体只改场景/服装/姿势/风格。

## 支持的 Provider（全覆盖）

Google Gemini · OpenAI Images / Compatible · ByteDance Seedream（火山方舟）· Aliyun DashScope（Qwen Image）· xAI Grok Imagine · 智谱 GLM-Image · 本地 ComfyUI，外加 **ChatGPT / Grok / Google 订阅通道（免 Key）**。

- 云端 Provider + 订阅通道：对话生图/批量/Studio/多模型对比都支持。
- GIF：仅 OpenAI 官方与兼容中转（ChatGPT 订阅接口暂不支持 GIF）。
- 智谱 GLM-Image 上游不支持图生图；ComfyUI 暂未接入 Studio 和多模型对比。

## 安装与配置

环境：DSH 稳定版 + Node.js \`^22.19.0\` 或 \`>= 24.0.0\`。在 DSH 项目根目录：

\`\`\`bash
pnpm dsh plugin --profile web add dsh-image-gen@latest
# GitHub 直装最新：
pnpm dsh plugin --profile web add git+https://github.com/shanliuling/dsh-image-gen.git
# 也可在 DSH 对话里直接说"帮我安装生图插件"
\`\`\`

重启后：左侧栏「插件」→「已安装」→ dsh-image-gen → 选 Provider / 填 Key（或订阅登录）/ 调模型端点 → 「测试连接」或「拉取模型」。0.1.5 及更早版本入口在「设置 → 插件 → 插件配置 → 图像生成」。

## 值得注意的坑

- **HTTPS 部署无限画布需 tldraw License Key**：tldraw 5 在 HTTPS 非 localhost 强制校验许可证，不配会在约 5 秒后停止渲染（localhost/开发环境不受影响，其他生图功能正常）。tldraw.dev 有 100 天试用。字段 \`tldrawLicenseKey\`。
- **安全加固项默认关闭**：\`strictImageDownloads\`（强制公网 HTTPS 443、校验并固定 DNS、不跟随重定向、限制图片大小）、\`requireHostAdmission\`（宿主 admission 异常时 Web 路由一律 503）。当前未提供完整 SSRF 目标限制——对安全敏感的场景要注意。
- **数据与隐私**：API Key / 订阅令牌存 DSH Credentials，浏览器侧不接触；Prompt 和参考图会发给所选 Provider；图库元数据存浏览器本地存储。
- GitHub 安装若 pnpm 拦截构建脚本（\`ERR_PNPM_GIT_DEP_PREPARE_NOT_ALLOWED\`），在 profile 的 \`pnpm-workspace.yaml\` 把提示的键加入 \`allowBuilds: true\`。

## 可借鉴 / 与我的关系

- 这是"把能力原生融进 Agent 工作流"的设计范例，不是外挂按钮——和我关注的"把流程沉淀成可复用 skill"思路一致（对比之前记的 MengTo 三个 skill）。
- 如果以后要给网站做 AI 生图相关 demo，这套 Provider 抽象（订阅免 Key + BYOK + 本地 ComfyUI 三层）值得参考。
- 它是 DSH 生态插件，和网站现有 demo 体系无关，本次不做 demo。

原文：https://mp.weixin.qq.com/s/AgP1ca8-iblaSWigIMjGDg`,feishuUrl:"https://my.feishu.cn/docx/Z5DvdmhQsoMuGPx37xccVJiWn6c"},{id:"fs-NvYydIWf4oHnYLxydpQc94YCnle",category:"tech",title:"Casa Serra · 滚动网页时，平面图长成真实的 3D 房子",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：微信公众号「初识Threejs」2026-11-26 文章（作者 SuperMMM），GitHub 已核实：https://github.com/Sam1983Aing/casa-serra （Lintel · C…",body:`> 来源：微信公众号「初识Threejs」2026-11-26 文章（作者 SuperMMM），GitHub 已核实：https://github.com/Sam1983Aing/casa-serra （Lintel · Casa Serra，Work in progress，真实存在）。  
> 类型：可交互 3D 效果 / AI Coding 方法论。按规则：3D 可交互题材 → 做 demo（已落地 webgl-showcase「滚动建屋 · Casa Serra 复刻」），并做笔记入库。

## 一句话

打开网页是一张建筑平面图；向下滚动，墙从图纸里"长"起来变成立体房子，镜头从俯视降到人眼高度、沿预定路线从大门走进房间，每走近一个房间，线稿才渐变成真实材质与光照。滚动本身就是交互控制器，整页是一个由滚动驱动的建模动画，不是播放视频。

## 它是怎么实现的（四步叙事）

1. **平面图不是图片，是真实 3D 模型**：作者对模型在 1.2 米高度做剖切，用很长的镜头从正上方看，得到"平面图"效果。图纸和最终房子是同一个模型。
2. **墙壁逐渐升起**：滚动改变剖切高度 → 墙从视野外显现，二维视觉过渡到三维空间。调整的是真实 3D 场景里的几何和相机，不是视频。
3. **镜头进入房屋**：建筑结构完整后，相机不再绕房子转，而是沿预先规划的路径从入口进入，逐房间穿过。
4. **房间渐获材质**：每个房间一开始只是线稿，镜头接近时才切换到真实材质和光照，形成明确的叙事节奏。

## 技术栈（核心就三个，纯文件无构建）

- **Three.js**：3D 场景、几何体、材质、相机。
- **GSAP ScrollTrigger**：把页面滚动进度与动画进度绑定。
- **Lenis**：平滑滚动。
- 没有用 Blender——看到的几何结构全部用代码生成。
- 材质纹理来自 Poly Haven，免费 CC0 扫描资源（https://polyhaven.com）。
- 普通 JS 文件，无构建工具（build step）。

## 性能与降级（真实成本）

- 纹理资源：笔记本约 39MB，手机约 13MB。
- 目前是早期版本，主要针对笔记本优化。
- 移动端/低性能设备降级为静态图片 + 漫游视频。
- 启发：复杂 WebGL 页除了视觉效果，必须考虑加载性能和设备兼容性。

## 真正值得关注：AI Coding 过程

作者在 README 公开了开发过程，这才是精髓：

- **不是一条提示词生成**：约 2 周、约 70 次提示词、4 个完整版本，工具是 Claude Code + Opus 5.5。
- 灵感来自一个旧游戏网站的视频；"平面图"的点子是开发第 4 天才定下来的。
- 公开了一份可复用的初始提示词，最关键的要求：**写代码之前先提出建筑布局方案（房间尺寸、相机移动路线），给 2–3 个方向让用户选，等用户回答**；然后分阶段开发，**第一阶段只做"平面图 + 墙升起 + 走进第一个房间"，录屏给用户看，再继续**。
- 方法论：先定设计再拆任务；先完成一个可验证的阶段再逐步扩展。单纯给 AI 一个复杂视觉目标很难保证效果，拆成具体视觉阶段更好控制。
- 实测：一份 starter prompt 在全新会话跑一次，给出 3 个布局并等待，用户回一行，约 1 小时后交出第一个 checkpoint（平面图 + 墙升起 + 走进第一间）。

## 可复用提示词（原文要点）

\`\`\`
我想为 [建筑事务所 / 一栋房子 / 酒店 / 你的主题] 做一个滚动驱动的落地页。
打开页面是一张建筑平面图，像打印的设计图：纸上的黑色墨线、房间名、尺寸，看起来完全不 3D。
向下滚动，墙从图纸里升起，相机降到大门口，以人眼高度依次走过 [房间顺序]。
每个房间保持线稿，直到镜头到达才扫上真实材质。

我在意：
- 平面图不是图片，是真实的 3D 模型，约 1.2m 剖切、长焦从正上方看；图纸和建筑是同一个东西。
- 相机深入空间、一间又一间，不是从外面绕着房子转。
- 要感觉像 [价值数百万的房子 / 你的期望水准]：大房间、真实家具、午后斜光。
- three.js + GSAP ScrollTrigger + Lenis，纯文件无构建；材质用免费 CC0。

写代码前，先提出建筑布局（给出我能想象的尺寸）和逐站相机路径，给 2-3 个方向等我选择。
然后分 checkpoint 开发。第一个 checkpoint 只做：平面图、墙升起、走进第一间。录屏给我看再继续。
\`\`\`

最后一段和创意本身同等重要——没有它，你会得到一个你没参与选择的成品。

## 借鉴价值与适用场景

- 传统网页滚动用于浏览内容；这个项目把滚动变成交互控制器：平面图立体化、墙向上生长、相机俯视→第一人称、按路线穿房、房间逐加载材质光照。
- 适合：建筑展示、房地产营销（先户型图→生成结构→进入室内看客厅卧室厨房）、室内设计、数字展厅、产品介绍。比图片轮播/视频更有参与感。

## 资源链接

- GitHub 源码（发布版，脚本已压缩）：https://github.com/Sam1983Aing/casa-serra
- 开发版源码（可读）：https://github.com/Sam1983Aing/casa-larga
- 在线预览：https://sam1983aing.github.io/casa-serra/
- 一份提示词实测结果：https://sam1983aing.github.io/casa-larga/
- 起始提示词原文：https://github.com/Sam1983Aing/casa-serra/blob/main/starter-prompt.md
- Poly Haven 纹理：https://polyhaven.com/

## 本地落地

webgl-showcase 新增 demo「滚动建屋 · Casa Serra 复刻」：共享舞台无真实滚动，用滑块代理"滚动进度"，代码生成一栋带多房间的房子，剖切高度驱动墙升起、相机从俯视切到沿路径穿行、房间线稿渐变为材质。原文链接已挂在 demo 卡片上。`,feishuUrl:"https://my.feishu.cn/docx/NvYydIWf4oHnYLxydpQc94YCnle"},{id:"fs-P0v1d5d8ooEepmxa5UEcbM3an4b",category:"tech",title:"手把手用 WorkBuddy 从 0 做一个 3D 英语小游戏（附完整流程）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：微信公众号「朱又拌饭」（拌饭 AI）2026-11-25 文章。 类型：方法论 / 教程。核心价值是「用 AI 分步迭代做游戏」的完整工作流与每步可复用提示词，不是单个可玩特效，按规则只做笔记，不做 demo。 一…",body:`> 来源：微信公众号「朱又拌饭」（拌饭 AI）2026-11-25 文章。  
> 类型：方法论 / 教程。核心价值是「用 AI 分步迭代做游戏」的完整工作流与每步可复用提示词，不是单个可玩特效，按规则只做笔记，不做 demo。

## 一句话

把枯燥的英语单词跟读，做成「3D 英语小商店」：小朋友扮店员，听顾客英语点单 → 从货架选对商品赚金币 → 金币解锁宠物。文章手把手从新建文件夹讲到发布成手机可打开的在线网页，全程用 WorkBuddy 迭代。

## 整体工作流（五步）

1. **做出第一版**：新建项目 → Plan 模式梳理需求 → 聊出实施计划 → 执行约 40 分钟 → 试玩跑通。
2. **更换素材**：确认画风（先画一张）→ 批量生图 → 替换 → 修 bug → 补满货架。
3. **增加关卡**：加主题、分章节、设关卡梯度。
4. **开宠物店**：金币解锁宠物 + 帧动画 + 背景音乐。
5. **发布**：导出单文件 HTML → 发布在线网页 → 手机实测。

## 第一步：做出第一版

### 新建项目

- 新建文件夹，后续所有代码/图片/声音都放这里。
- WorkBuddy 输入框下方「选择分组」→「选择本地文件夹」，选中该文件夹。老版本叫「选择工作空间」，本质是为项目指定专门存文件的地方。

### 用 Plan 模式（关键）

- 不急着开工。输入框旁加号 →「模式」→ 打开「计划 Plan」。它会先讨论需求、整理方案，确认后再执行。
- 作者刻意不直接丢一段超长提示词，而是带大家一步步聊需求、改提示词——因为很多人看完长提示词还是不知道它怎么来的。
- 第一版提示词只需说出想法，边聊边补：

\`\`\`
我想做一个给小孩子玩的 3D 英语小商店：听顾客需求，挑对商品赚金币，以后还想加宠物。先帮我简单规划一下怎么做、需要准备什么。第一版只做水果，先把游戏跑起来，具体内容可以继续和我讨论。
\`\`\`

- 计划模式会给选择题梳理需求：做成浏览器网页 / 微信小程序 / 本地应用？点单需求怎么呈现（语音+图片卡 / 语音+英文字幕 / 只播放声音）？作者选浏览器网页（方便后面上传云端）。
- 然后给一份实施计划文档（完整流程+技术方案）。专业名词看不懂没关系，只要确认游戏流程对不对：拿错水果怎么办、什么时候加金币，不合适就继续改。
- 确认后让它执行，约 40 分钟出第一版。

### 试玩初版

- 先测流程是否正常：选商品后金币是否增加、英语播放是否正常。
- 第一版人物形象（粉色）可爱，水果造型是代码生成的、较简单，但已有可操作版本。

## 第二步：更换水果素材

### 先确认画风（先画一张，别批量）

- 在小红书收集英语单词图片作参考。
- 先让它画一张苹果确认风格：

\`\`\`
我希望使用生图模型做一些水果素材，来替换现有的代码做的水果素材。先给我画一张苹果的商品素材，卡通玩具风格，不带文字。等我确定风格之后，再做其他商品素材。
\`\`\`

- 第一次出的是圆滚滚卡通玩具风、带小表情，合适。风格确定后再照着生成其他水果。**先看一张觉得合适再继续，免得一口气生成一堆不满意要全部返工**。生图额外消耗积分，省着用。

### 替换 + 验收

- 让 WorkBuddy 替换现有水果，回游戏看实际效果：大小合不合适、有没有被货架挡住、图片边缘是否突兀。

### 修阴影 bug（截图反馈）

- 换素材后发现水果下有阴影在动 → 直接截图发给 WorkBuddy 问原因 → 确认是真 bug 并修好。
- 理念：**每次 AI 说做完了，最后还得自己检查，点一点、看一看，发现问题就截图继续改**。

### 补满货架

- 从 3 个水果加到 9 个，增加货架、摆不同水果，才像正经水果店。

## 第三步：增加文具关卡

\`\`\`
我需要增加一个文具主题，然后设置不同的章节：第一个章节是水果，第二个章节是文具。每一个章节有不同的关卡，第一关的话只有两个单词，第二关 4 个，第三关 6 个，第四关 9 个，可以不断地升级。文具素材使用生图模型，参考水果的素材。
\`\`\`

- 两个主题分成不同章节，每章节再设关卡，每关商品数量不同（2→4→6→9 递增）。文具画风参考水果，保持小店统一。
- 后续想加生活用品/玩具主题，有现成例子可参考。**先加自己需要的一类，不用一开始就做完整张单词表**。
- 加完记得听一听、点一点，确认单词、读音、图片对应上。

## 第四步：开宠物店

- 痛点：顾客给金币但数字没用处 → 开宠物店让金币有去处。
- 用金币购买、解锁宠物，带进商店在旁边活动。
- 把想要的互动和参考图一起发给 WorkBuddy，让它准备宠物的**帧动画素材**（几张动作略变的图片按顺序连播，如小狗的腿每张位置不同，连起来像走路）。
- 帧动画可有可无：想让小动物动起来才做；只想做宠物图鉴（图片展示+花金币解锁）就不必。
- 补背景音乐：注意别太抢戏，要能听清顾客说英语。

## 第五步：发布游戏

\`\`\`
将整个游戏导出成一个单文件 HTML，包含所有的图片、音频。并将这个文件发布成在线网页，可以让手机通过链接打开。
\`\`\`

- 单文件是为了任何浏览器直接打开；也可按原文件结构发布。合并后打不开就让它检查图片/音频资源，不用硬凑单文件。
- 发布后拿在线链接。找回路径：WorkBuddy 左下角头像 →「设置」→「数据管理」→「应用」，看到发布的游戏。
- 打开应用，右上角分享按钮 → 分享到微信 → 手机直接打开。
- **发布后一定用自己手机/平板实测**：商品能不能点、英语能不能听到、买宠物有没有扣金币，别只看电脑正常就结束。

## 方法论提炼（最值得记的）

1. **先聊需求再动手**：用 Plan 模式，不直接丢超长提示词；把"怎么来的"过程走一遍。
2. **先做最小可跑版本**：第一版只做水果、先跑起来，具体内容边聊边补。
3. **先确认一个样本再批量**：风格先画一张确认，合适再生成其他，省积分、防返工。
4. **分步迭代、同类复用**：先加一类主题做范例，后续主题照着加；每个阶段做完就听一听点一点验收。
5. **AI 说做完要自己复核**：发现问题截图反馈继续改。
6. **真机验收**：发布后手机/平板实测交互与声音，不只信电脑端。
7. **技术平权**：家长可自己动手做适合孩子的学习工具，也可带孩子看游戏怎么做出来，让他早接触 AI。

## 备注

这篇与 Casa Serra 那篇不同：Casa Serra 是单个可交互 3D 效果（已做 webgl demo），这篇是完整游戏应用的方法论教程，不适合做成共享舞台里的单个 demo，按"知识/方法论"只做笔记入库。若日后要做同款「3D 英语小商店」游戏（独立应用），可另立项目。`,feishuUrl:"https://my.feishu.cn/docx/P0v1d5d8ooEepmxa5UEcbM3an4b"},{id:"fs-Rgt9dPhHboiIgAxBovxcvcjZnfe",category:"tech",title:"一篇教会你用 WorkBuddy 实现「积分自由」：一个 Skill + 定时全自动签到领积分",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：微信公众号「史迪仔AI笔记」2026-11-21 文章。 类型：方法论 / 教程。核心价值是「用 Skill + 定时任务把重复签到自动化」的工作流与避坑点，不是可交互特效，按规则只做笔记，不做 demo。 一句话…",body:`> 来源：微信公众号「史迪仔AI笔记」2026-11-21 文章。  
> 类型：方法论 / 教程。核心价值是「用 Skill + 定时任务把重复签到自动化」的工作流与避坑点，不是可交互特效，按规则只做笔记，不做 demo。

## 一句话

把每天手工签到这种「点一下就忘」的事交给 WorkBuddy：装一个签到 Skill，手动跑通验证，再配两条早上 9 点的定时任务，实现每天自动签到、汇报积分，并自动把「猫猫旅行」派出去、到站领奖励。

## 核心思路

签到打卡这类重复小事最适合自动化。作者用下来总结成一条链路：

**找 Skill → 手动跑通验证 → 配定时任务 → 注意模型成本**

## 分步方法（含原文要点）

### 第一步：找对 Skill（别被同名坑）

- 直接开一个对话，把需求说清楚，让 WorkBuddy 帮忙筛选 Skill，一次选中。
- 需求要说全：一个能自动签到的、还能顺便把「猫猫旅行」派出去的（到点派猫出门、到站领奖励）。
- 坑：同名技能一大堆，看到「签到助手」就急着装容易选错。让 AI 帮你筛更稳。

### 第二步：装上先手动跑一遍（关键验证）

- 别急着设定时。先手动执行一次，看它能不能真的读到状态。
- 作者实测输出：今日已签到、连签 8 天、余额 800 分，猫猫已在路上、4 小时后到站、能领 7 分。
- 判断标准：链路真的通了（状态读得到、动作能执行），才敢往下配定时。

### 第三步：配两条定时任务

两条都定在早上 9 点：

1. **签到汇报积分**：自动签到并汇报当前积分。
2. **检查猫猫旅行**：到站就领奖励，闲着就派出去，在路上就不动它。

### 第四步：模型选择（最要紧的一句）

- 定时任务用什么模型生成，后面基本就用什么模型跑。
- 建议挑免费的或限免的模型，否则签到赚的那点积分还不够模型烧的。

## 方法论提炼（可复用）

1. **重复小事自动化**：签到、打卡这类「简单但易忘」的任务，是 Skill + 定时任务的最佳场景。
2. **让 AI 帮你选 Skill**：同名技能多时，说清需求让 AI 筛，别凭名字装。
3. **手动跑通再定时**：先验证状态能读到、链路通，再交给定时任务，避免定时跑空。
4. **定时任务分职责**：签到汇报一条、业务检查一条，各自独立、时间错开或统一。
5. **算清模型账**：定时任务按生成时用的模型跑，用免费/限免模型，别让成本吃掉收益。
6. **状态判断要写清**：像猫猫旅行这种「到站领 / 闲着派 / 路上不动」的三态逻辑，要在需求里说明，AI 才能正确自动化。

## 备注

- 作者把方法都做成了知识图卡，推荐读者照着试。
- 实际收益因账号状态（连签天数、猫猫旅行奖励）而异，文中数字为作者实测示例（连签 8 天、800 分、猫猫 4 小时到站领 7 分）。
- 本文属工具/方法论，未做 demo，未 build/push。`,feishuUrl:"https://my.feishu.cn/docx/Rgt9dPhHboiIgAxBovxcvcjZnfe"},{id:"fs-TquCdEffUonCvJxXyxLcZ5LhnBc",category:"tech",title:"handraw-style：手绘风格与排版图型提示词 Skill 库",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：GitHub 仓库 https://github.com/yang0/handraw-style （作者 yang0）。 类型：工具 / Skill 资源。按用户规则「Skill 要完整保存才可用」→ 完整克隆仓库…",body:`> 来源：GitHub 仓库 [https://github.com/yang0/handraw-style](https://github.com/yang0/handraw-style) （作者 yang0）。  
> 类型：工具 / Skill 资源。按用户规则「Skill 要完整保存才可用」→ 完整克隆仓库到 \`kb/handraw-style-skill/\`，并整理笔记入库飞书；不做网站 demo（这是提示词工具箱，非可交互特效），未 build/push。

## 一句话

不会描述画风、排不好版式？选个编号就能一键生成中英双语生图提示词。收录 **365 种手绘/写实视觉风格（#001–#372）、170 种排版图型、36 种经典单色主题**，直接复制到 Midjourney / DALL-E 3 / Stable Diffusion / Flux 出图。

## 仓库信息（核实于 2026-11-26）

- Star 8168 / Fork 957，默认分支 master，最近推送 2026-11-23，仍在高频更新（v1.9.13）。
- 许可：作者自定义，允许自由使用/修改/商业化，唯一要求是保留作者 yang0 与原仓库地址。
- 体积约 438MB（主要是图片画廊与参考图）。
- 官方飞书知识库：https://ecmn3m3i17.feishu.cn/wiki/space/7689222460876524523
- 被 HelloGitHub 收录（Featured）。

## 解决的痛点

| 创作痛点 | 本库方案 |
|-|-|
| 画风描述模糊、每次生成漂移 | 编号化精准激活：365 种手绘插画+写实摄影风格（FA\\~FI / 001–365），告别「可爱一点」玄学生图 |
| 版式单调、排不好社媒长图 | 170 种排版图型：24 社媒卡 + 38 信息图 + 71 漫画分镜 + 13 IP设计 + 24 电商 |
| 色彩杂乱、缺统领基调 | 36 种经典单色：克莱因蓝、鼠尾草绿、爱马仕橙、佩恩灰等 |
| 图文不搭、文字塞不进画面 | 纯图模式 / 图文一体模式切换 |
| 模型画风锁死或识别不了 | 模型能力分层 + 参考图兜底（model_capabilities.json 标定） |
| 封面难出彩、文案画面脱节 | 文章/视频封面设计器：自动提炼 200 字摘要+受众画像，先隐喻后出图 |
| 长文插图风格杂乱 | 长文配图规划 + 一键批量生图 + Markdown 自动回填 |
| 摄影企划繁杂、AI 人像难控 | 10+ 拍摄类型时空分镜编排，首轮出 3 套方案 + 8 宫格提示词 |

## 三种核心用法

1. **智能推荐模式（零门槛）**：不指定编号，直接说画什么。Skill 按主题情绪/氛围/场景自动匹配风格 + 主题色（附理由），输出双语提示词。

   - 例：\`帮我生成猫咪在窗台晒太阳的治愈插画提示词，你帮我选风格和主题色\`
   - 补齐模式：只给风格→自动配主题色；只给主题色→自动配画风。
2. **精准指定模式**：翻 STYLES.md / LAYOUTS.md / COLORS.md 选编号，组合输入。

   - 例：\`图型：SC-001，风格：FB-006，主题色：C-01，主题：秋天的第一杯奶茶\`
3. **AI 海报设计模式**：结构化极简提示词，原生图文一体排版。

## 关键设计原则（值得借鉴）

- **默认智能推荐、严禁写死映射**：不许维护「节气→固定编号」的静态表，每次由 AI 结合主题深层语境在全库开放动态搭配，理由要具象化到笔触/质感/情绪。
- **模型能力分层**：按 model_capabilities.json 判断何时需要输出核心特征、何时需要编号参考图；强激活风格（如 Beatrix Potter）只给作者名+风格名，严禁塞核心特征/本地路径/参考隔离块。默认基线模型 gpt-image-2。
- **特征提取铁律**：自定义风格入库时严禁从参考图解析具体人物/服装/动作/道具/场景写入 traits，只保留纯媒介、光影、色彩、艺术视觉语言——避免侵权与套用。
- **默认只出提示词**：不显式要求就不调用生图工具。
- **发布分享闭环**：原请求逐字存 original-request.txt，分享到网站 work square，不发布论坛帖冒充。

## 目录结构（完整克隆版）

- 根目录入口：\`SKILL.md\`（安装入口）、\`README.md\` / \`README_en.md\`、\`STYLES.md\`(176KB) / \`LAYOUTS.md\`(119KB) / \`COLORS.md\` + 英文版
- \`skills/\` 15 个子 Skill：

  - \`handdraw-style-prompter\` 主程序（编号化风格提示词）
  - \`poster-prompt-generator\` 海报生成
  - \`article-cover-designer\` 文章/视频封面设计
  - \`article-illustration-planner\` / \`release-illustration-planner\` 长文配图规划
  - \`style-fusion-prompter\` 双风格融合
  - \`ip-designer\` IP 形象设计（18 张标准卡）
  - \`couple-photo-orchestrator\` 摄影企划（情侣/婚纱/写真/全家福）
  - \`custom-asset-manager\` / \`personal-library\` 自建图库资产管理
  - \`style-library-importer\` / \`layout-library-importer\` / \`tweet-style-importer\` 风格/图型/推文入库
  - \`style-business-analyzer\` 商业应用分析
  - \`community-share\` 社区发帖/画廊部署
- \`plugins/dsh-handraw-style\`：插件包
- \`images/\`：风格与图型参考图画廊（体积大头）
- \`scripts/\`：索引/图像处理/YAML 校验工具（依赖 Pillow + PyYAML，Python≥3.10）

## 安装与使用

- 仓库作者对 Codex 的安装指令：\`帮我安装这个 Skill：https://github.com/yang0/handraw-style\`，Codex 自动拉取并配置。
- 关键：整个仓库作为包安装在同一路径，根目录 \`SKILL.md\` 是入口，子 Skill 与 \`images/\` 画廊必须保持相对位置，不能拍平。
- 仅看画廊/提示词规范不需要额外依赖；跑图库索引/图像处理脚本才需 \`pip install -r requirements.txt\`。
- 生图能力依赖客户端自己的模型/平台权限，本包不含模型与密钥；视频制作已拆分到独立 \`handraw-video\` 项目。

## 本地保存位置

\`kb/handraw-style-skill/\`（完整克隆，含 images 画廊、全部子 Skill、脚本）。`,feishuUrl:"https://my.feishu.cn/docx/TquCdEffUonCvJxXyxLcZ5LhnBc"},{id:"fs-Oc04dEevsoeQB4xud0qcEUT4nKc",category:"tech",title:"Playwright MCP 配置教程 + 公司内网部署网络限制分析",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"整理于 2026-11-26。已在当前 Windows 机器实测跑通（本地安装 → 冒烟测试通过：MCP 启动、25 个工具、系统 Chrome 打开 example.com 并拿到可访问性快照）。 定位：让 AI 像真…",body:`> 整理于 2026-11-26。已在当前 Windows 机器实测跑通（本地安装 → 冒烟测试通过：MCP 启动、25 个工具、系统 Chrome 打开 example.com 并拿到可访问性快照）。  
> 定位：让 AI 像真人一样按用例在真实浏览器里点按钮、填表单、验结果，用来做网页系统的端到端（E2E）测试。

## 一、它是什么、为什么适合"按用例点页面"

Playwright MCP 是微软官方的 MCP Server，把浏览器自动化能力暴露成一组工具，AI 客户端（Claude Code / Cursor / VS Code / Codex / WorkBuddy 等）通过它操控真实浏览器。

- **核心机制**：不用截图猜坐标，而是读页面的「无障碍快照」（元素角色 + 名称 + 引用 ref），AI 用 \`ref=e5\` 这种引用精准点击/输入，确定性高、不依赖视觉模型。
- **25 个工具**：导航、点击、填表、下拉、键盘鼠标、截图、对话框、标签页、网络请求查看与 mock、console 日志、存储状态（cookie/localStorage）保存恢复、运行任意 Playwright 代码等。
- **默认只出操作、可回退**：默认有头模式能看到操作过程；加 \`--headless\` 则后台跑。
- 对比：比传统 Playwright 脚本更适合"探索性/按用例即时执行"，比纯视觉 Agent 更稳更省 token。

## 二、本机已完成的安装与配置（Windows）

### 环境

- Node.js v22.22.2（要求 ≥20）
- 系统已装 Google Chrome（\`C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe\`），因此直接用系统 Chrome 通道，不必再下载 Chromium。

### 安装步骤（本机已执行）

\`\`\`bash
# 1. 建一个固定目录放 MCP server，避免每次 npx 联网
mkdir -p ~/.workbuddy/mcp-servers/playwright-mcp
cd ~/.workbuddy/mcp-servers/playwright-mcp
npm init -y
npm install @playwright/mcp@latest          # 实测装到 v0.0.86

# 2. 若要独立浏览器内核（无系统 Chrome 时需要）
npx playwright install chromium
\`\`\`

### 接入 MCP 客户端

标准配置（多数客户端通用，会联网用 npx 拉最新版）：

\`\`\`json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
\`\`\`

本机采用**本地安装版**（不依赖联网、启动更快），配置在 \`c:\\Users\\Dell\\WorkBuddy\\Claw\\.mcp.json\`：

\`\`\`json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "C:\\\\Users\\\\Dell\\\\.workbuddy\\\\binaries\\\\node\\\\versions\\\\22.22.2-6\\\\node.exe",
      "args": [
        "C:\\\\Users\\\\Dell\\\\.workbuddy\\\\mcp-servers\\\\playwright-mcp\\\\node_modules\\\\@playwright\\\\mcp\\\\cli.js",
        "--browser", "chrome", "--headless", "--no-sandbox"
      ],
      "defer_loading": false
    }
  }
}
\`\`\`

其他客户端安装命令：

- Claude Code：\`claude mcp add playwright npx @playwright/mcp@latest\`
- VS Code：\`code --add-mcp '{"name":"playwright","command":"npx","args":["@playwright/mcp@latest"]}'\`
- Cursor：Settings → MCP → Add new MCP Server，命令填 \`npx @playwright/mcp@latest\`

配置改完重启客户端生效。

## 三、怎么用它按用例做真实测试

### 基础交互（对 AI 说自然语言即可）

- \`打开 https://demo.playwright.dev/todomvc，添加三个待办\`
- \`点击登录按钮，填入邮箱 test@x.com 和密码 123456，提交，验证出现"欢迎"字样\`
- \`截取当前页面截图\`
- \`查看刚才页面发出的网络请求，找出 /api/user 的响应\`
- \`把 /api/users 这个接口 mock 成返回 [{id:1,name:"张三"}]\`

### 按用例驱动测试（推荐工作流：两层）

1. **探索层**：用 Playwright MCP + 自然语言对话，快速验证流程、定位元素、让 AI 产出操作步骤。
2. **回归层**：把跑通的稳定操作固化成正式 Playwright 测试代码，进 pytest / Playwright Test Runner 接 CI/CD。
3. 两层之间人工审核三件事：断言是否覆盖核心业务逻辑、测试数据是否可复用、选择器是否稳定。

### 实操示例用例

\`\`\`
用例：登录功能
前置：系统已启动在 http://localhost:3000，测试账号 admin / Admin@123
步骤：
1. 打开首页，点击右上角"登录"
2. 输入用户名 admin、密码 Admin@123，点击"登录"
3. 断言：跳转到 /dashboard，页面出现"欢迎，admin"
预期结果：步骤全部通过，控制台无 error
\`\`\`

让 AI 逐步执行，每步回报页面快照和断言结果，失败时结合 console 和截图定位。

### 关键技巧

- 系统提示词里加一句："执行浏览器操作前先调用快照/截图确认当前页面状态再决定下一步"，能显著减少盲目操作。
- 复杂操作别指望一次成功，多轮对话实时纠偏效率最高。
- 涉及登录态：用「保存存储状态」把 cookie/localStorage 存下来，后续用例「恢复状态」跳过重复登录。
- 非标准 DOM（Canvas/WebGL）页面：MCP 靠无障碍树，对纯画布识别弱，这类要用坐标点击或 \`browser_run_code_unsafe\` 注入脚本（注意该工具等同 RCE，仅在受信任客户端启用）。

## 四、公司内网部署的网络限制分析（重点）

结论：**Playwright MCP 本身几乎不依赖外网，能很好适配内网；真正的网络限制在"模型调用"和"初始安装"两处。**

### 1. 浏览器访问被测系统 —— 内网友好 ✅

- 被测系统在内网，MCP server 就跑在同一台机器/内网机器上，浏览器直接访问内网地址（http://内网IP 或 localhost），不走公网。
- 若浏览器需经公司代理访问某些域，用启动参数：

  - \`--proxy-server http://proxy:port\`（支持 \`http://user:pass@proxy:port\`、\`socks5://...\`）
  - \`--proxy-bypass .corp,.internal,localhost\`（内网域名绕过代理）
- 自签证书的内网 HTTPS：加 \`--ignore-https-errors\`，否则证书校验会失败。
- 默认 \`--allowed-origins\` 允许所有域名；安全要求高时可用它 + \`--blocked-origins\` 做白/黑名单（注意：官方明确这只是便利开关，**不是安全边界**，也不影响重定向）。

### 2. 初始安装 / 浏览器内核下载 —— 需联网或走内网镜像 ⚠️

- \`npm install @playwright/mcp\`、\`npx playwright install chromium\` 默认访问 npm registry 和微软 CDN。纯内网会失败。
- 解决办法（三选一）：

  1. 在联网机器装好后，把整个 \`node_modules\` + 浏览器目录拷进内网（本机就是用系统 Chrome 免下载）。
  2. 用公司内网 npm 镜像：\`npm config set registry http://内网镜像/\`。
  3. 用系统已装的 Chrome/Edge（\`--browser chrome\` / \`--browser=msedge\`），完全跳过 Chromium 下载——**本机采用此方案**。
- 建议把依赖和浏览器做成离线安装包/镜像一次配好，避免每台机器重复联网。

### 3. AI 模型调用 —— 最大的外网依赖点 ⚠️

- MCP 只是"手和眼"，真正理解用例、决策点哪里的是 LLM 客户端（Claude Code / Cursor / WorkBuddy 等），这些通常要连公网模型服务。
- 内网若禁外网，需确认：

  - 客户端能否配**企业内网部署的模型 / 私有化模型端点**（很多支持自定义 base_url）；
  - 或走公司统一的 AI 网关/代理。
- 若完全无模型可用，Playwright MCP 退化为纯工具，无法"按用例自动决策点击"，只能人工写死 Playwright 脚本跑（那就回到传统 E2E）。

### 4. 数据与合规 —— 内网部署的天然优势 ✅

- 页面内容、截图、cookie 等敏感数据都留在本地/内网，不上传第三方（除非客户端把快照发给云端模型——这点要向内网的模型方案确认）。
- 用 \`--isolated\` 可让浏览器 profile 只在内存，不留磁盘痕迹。
- 用 \`--redact-url-params access_token,code\` 可在工具返回里脱敏 URL 参数，防 token 泄露到日志/模型上下文。

### 5. 无显示器 / 服务端运行 —— 支持 ✅

- 服务器/无显示器场景用 \`--headless\`。
- 或用独立 HTTP 模式：\`npx @playwright/mcp@latest --port 8931\`，客户端指向 \`http://host:8931/mcp\`，适合集中部署一个浏览器服务给多人用。

  - 心跳超时注意：代理不响应 ping 时设 \`PLAYWRIGHT_MCP_PING_TIMEOUT_MS\` 调大或设 0 禁用。
  - 端口服务默认只绑 localhost，要局域网访问需 \`--host 0.0.0.0\` 并配合 \`--allowed-hosts\`。

### 内网部署检查清单

1. Node ≥20 就位；决定用系统 Chrome 还是内置 Chromium（离线拷包）。
2. npm 依赖：走内网镜像或离线拷贝。
3. 浏览器访问被测系统：确认代理/证书配置（proxy-server / proxy-bypass / ignore-https-errors）。
4. 模型端点：内网私有模型或企业网关，确认 base_url 可达。
5. 安全：allowed-origins 白名单、redact-url-params 脱敏、isolated 隔离。
6. 无显示器：headless 或独立 HTTP 服务 + host/port/allowed-hosts。

## 五、本机文件位置

- MCP server 安装目录：\`C:\\Users\\Dell\\.workbuddy\\mcp-servers\\playwright-mcp\\\`（\`@playwright/mcp\` v0.0.86）
- WorkBuddy 配置：\`c:\\Users\\Dell\\WorkBuddy\\Claw\\.mcp.json\`
- 验证脚本（已归档）：\`kb/playwright-mcp-验证/smoke-test.mjs\`、\`kb/playwright-mcp-验证/usecase-demo.mjs\`
- 实测结论①冒烟：INIT 成功、25 工具、导航 example.com 成功、快照含页面标题与正文，RESULT: PASS。
- 实测结论②真实用例（TodoMVC）：5/5 PASS——步骤1打开页面、步骤2-3加3条待办（实际3）、步骤4勾选第1条、步骤5断言剩余未完成=2（实际2）。证明它能像测试人员一样逐步执行用例并断言。
- 实测发现：\`demo.playwright.dev\` 在首次冒烟时曾被误判失败，实为脚本判断写法问题；页面本身可正常访问。工具参数：\`browser_type\` / \`browser_click\` 用的是 \`target\`（不是 ref），可直接传快照里的 ref 或 CSS 选择器；\`browser_run_code_unsafe\` 的返回值在文本 \`### Result\` 后。

## 六、官方参考

- Playwright MCP 文档：https://playwright.net.cn/docs/getting-started-mcp
- 完整配置 schema（config.d.ts）：https://github.com/microsoft/playwright-mcp/blob/main/config.d.ts`,feishuUrl:"https://my.feishu.cn/docx/Oc04dEevsoeQB4xud0qcEUT4nKc"},{id:"fs-UUk5dyAbLo6pD9xgHldcEaCvnug",category:"tech",title:"Playwright MCP 内网部署配置包（可直接套用）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:'整理于 2026-11-26。配套《Playwright MCP 配置与内网部署教程》，把网络限制分析落成"改几个变量就能用"的模板。基于 @playwright/mcp v0.0.86 实测。 本地文件：`kb/pla…',body:`> 整理于 2026-11-26。配套《Playwright MCP 配置与内网部署教程》，把网络限制分析落成"改几个变量就能用"的模板。基于 @playwright/mcp v0.0.86 实测。  
> 本地文件：\`kb/playwright-mcp-部署配置包/\`（含 3 个配置模板 + 1 个启动脚本 + 选择指南）。

## 一、三步选方案

第 1 步 —— MCP 服务跑在哪？

- 每个人自己电脑（最常见）→ 模板1 直连版 / 模板2 代理版，走 stdio。
- 集中一台内网服务器多人共用 → 模板3 集中服务版，走 HTTP。

第 2 步 —— 浏览器访问被测系统要不要过代理/自签证书？

- 内网直连、证书正常 → 模板1。
- 过公司代理 或 自签 HTTPS → 模板2。

第 3 步 —— AI 客户端背后的模型怎么连？（最关键，见第四节）

## 二、变量填写表（先填表再套模板）

| 变量 | 含义 | 示例 |
|-|-|-|
| NODE_EXE | node 可执行文件路径 | \`C:\\Users\\Dell\\.workbuddy\\binaries\\node\\versions\\22.22.2-6\\node.exe\` |
| CLI_JS | mcp 的 cli.js 路径 | \`C:\\Users\\Dell\\.workbuddy\\mcp-servers\\playwright-mcp\\node_modules\\@playwright\\mcp\\cli.js\` |
| PROXY_URL | 公司代理 | \`http://proxy.corp.com:8080\` |
| BYPASS | 不走代理的内网域名 | \`.corp,.internal,localhost,127.0.0.1\` |
| TEST_URL | 被测系统地址 | \`http://10.0.12.30:8080\` |
| SERVER_IP | 集中服务机器内网 IP | \`10.0.12.50\` |
| MODEL_BASE_URL | 企业模型端点 | \`http://ai-gw.corp.com/v1\` |

JSON 里 Windows 路径要用双反斜杠 \`\\\\\`。

## 三、三个配置模板

模板1 直连版（本机已实测）：

\`\`\`json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "",
      "args": ["", "--browser", "chrome", "--headless", "--no-sandbox",
               "--isolated", "--redact-url-params", "access_token,token,code"],
      "defer_loading": false
    }
  }
}
\`\`\`

模板2 代理版（在模板1 的 args 里加）：

\`\`\`json
"--proxy-server", "",
"--proxy-bypass", "",
"--ignore-https-errors",
"--allowed-origins", "https://a.corp.com,https://b.corp.com"
\`\`\`

不需要代理就删 proxy 两行；证书正常就删 ignore-https-errors。

模板3 集中服务版（连集中 HTTP 服务）：

\`\`\`json
{
  "mcpServers": {
    "playwright": { "type": "streamable-http", "url": "http://:8931/mcp" }
  }
}
\`\`\`

服务端启动脚本 \`start-server.ps1\`（顶部改变量即可）：

\`\`\`powershell
powershell -ExecutionPolicy Bypass -File start-server.ps1
\`\`\`

核心命令：\`node cli.js --browser chrome --headless --no-sandbox --port 8931 --host 0.0.0.0 --allowed-hosts  --isolated\`

配置放进客户端 \`.mcp.json\`（本工作区是 \`c:\\Users\\Dell\\WorkBuddy\\Claw\\.mcp.json\`），改完重启客户端生效。

## 四、模型端点（内网最容易卡住的一环）

MCP 只是"手和眼"，真正读用例、决定点哪里的是 AI 客户端背后的大模型。内网禁外网时：

1. 优先确认客户端能否配**企业私有模型 / AI 网关**：模型设置里填 \`base_url\` + \`api_key\` 指向 MODEL_BASE_URL，WorkBuddy/Claude Code/Cursor 大多支持。
2. 让 IT 放行模型端点域名——这是唯一必须出网或连内网网关的地方。
3. 完全没模型可用：MCP 退化成纯工具，失去"按用例自动决策"，只能退回手写 Playwright 脚本进 CI。
4. 数据合规：确认端点不外传快照/截图；敏感系统用 \`--isolated\` + \`--redact-url-params\`。

## 五、安全加固参数

| 参数 | 作用 |
|-|-|
| \`--isolated\` | 浏览器 profile 只在内存，不留磁盘痕迹 |
| \`--redact-url-params access_token,code\` | 脱敏 URL 参数，防 token 进日志/模型上下文 |
| \`--allowed-origins\` / \`--blocked-origins\` | 域名白/黑名单（便利开关，非安全边界，不影响重定向） |
| \`--ignore-https-errors\` | 自签证书内网 HTTPS（仅可信内网用） |

## 六、落地检查清单

1. Node ≥ 20；决定用系统 Chrome（推荐免下载）还是内置 Chromium（离线拷包）。
2. npm 依赖走内网镜像 \`npm config set registry http://内网镜像/\` 或离线拷 node_modules。
3. 填第二节变量表。
4. 选模板、替换占位符、放进客户端 \`.mcp.json\`。
5. 确认模型端点可达（第四节）。
6. 配安全参数（第五节）。
7. 重启客户端，对话里让它"打开  并描述页面结构"验证。
8. 跑一遍教程里的 TodoMVC 用例（加3条→勾1条→断言剩余2）确认端到端可用。

## 七、关键提醒

- 无显示器服务器：模板已带 \`--headless\`；集中服务注意配 \`--host 0.0.0.0\` + \`--allowed-hosts\`，心跳超时调 \`PLAYWRIGHT_MCP_PING_TIMEOUT_MS\`（脚本里设了 30000）。
- \`browser_run_code_unsafe\` 等同 RCE，仅在受信任客户端/内网启用。
- 配置改动必须重启客户端才生效，当前会话不会热加载。`,feishuUrl:"https://my.feishu.cn/docx/UUk5dyAbLo6pD9xgHldcEaCvnug"},{id:"fs-JmoNdsOHnoCMxaxFiticMlF5nM1",category:"tech",title:"Blueprint · 草图变3D房子 Skill（三木前端笔记）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：微信公众号「三木前端笔记」/ 三木程序员 2026-11-26 文章，GitHub 已核实：https://github.com/Nyxera0x/blueprint （2026-11-24 开源，MIT，真实存在…",body:`> 来源：微信公众号「三木前端笔记」/ 三木程序员 2026-11-26 文章，GitHub 已核实：https://github.com/Nyxera0x/blueprint （2026-11-24 开源，MIT，真实存在）。  
> 类型：开源 Claude Code Skill / AI 3D 生成。按规则：Skill 要完整保存才可用 → 已完整下载 55 个文件（25MB）到 \`kb/blueprint-skill/\`，保留 SKILL.md、houses、kit、sfx、docs、tools 全部原始结构，一字不改；并整理笔记入库飞书。可交互效果 → 已做 demo（webgl-showcase「零件拼装建屋 · Blueprint」）。

## 一句话

给它一张纸上手绘草图、售楼户型图，或者 3–4 张风格参考图，它会写一段 Blender Python 脚本，把整栋房子每个零件（地基、立柱、椽子、榻榻米、障子格……）都建成独立对象，渲染出高清静帧，再拍成一条"房子在图纸上自己拼起来、然后走进去"的带音效漫游短片。仓库里没有一个现成 \`.blend\` 模型——所有几何都是代码生成的。

## 能吃什么输入，长出什么

| 输入 | 示例 | 产出 |
|-|-|-|
| 手绘草图 | 14m 见方日式庭院 | 2444 个独立零件，按施工阶段飞入，白 clay + 每系统闪色 + 实时计数，最后红枫为您触发纸张变山坡、clay 变杉木和纸石 |
| 售楼户型图 | 三居室平面图 | 按比例尺描墙、1 米网格读门窗 → 娃娃屋俯瞰 → 钻进客厅卧室漫游 |
| 3–4 张参考图 | 悬崖别墅 | 洞石亭台+无边泳池，瓷砖石块飞入、池水注满、屋内亮灯、镜头穿落地玻璃而入 |

三种输入走同一套逻辑：**先生成能自由拆解的白模，再让材质从某个焦点一圈圈铺开。**

## 关键工程约束（为什么它拼得严丝合缝，而不是墙错位门悬空）

1. **数字先于像素**：草图的尺寸标注永远高于图像像素（生图模型把 14m 见方画成 745×670px，按像素建必变形）；户型图先找比例尺、描墙填充色，再在 1 米网格上人工读门窗——自动识别会把门开在房间正中间。
2. **按木匠施工顺序拆件**：每件独立对象并挂阶段标签（\`K.STAGE[0]="frame"\`），动画按工种顺序飞入、角落实时计数；重复翼用 side + (u,v) 坐标，一个函数建四翼、转角落在对角线上。
3. **低分静帧并排纠偏**：960×540 / 32 samples 先出图，参考图摆旁边列差异、查穿模（梁头穿屋顶从上看是个点、石头穿泳池底是块污渍），改完再重渲。
4. **显存控制**：几千个运动零件加 motion blur 会爆 8GB 卡——打关键帧前把倒角修饰器烘焙进网格，扫描松柏做 8 倍减面（Poly Haven 松柏每棵 200–700 万面）。
5. **灯光最后定、两种都出**：\`--look day|dusk\` 切整场；蓝调时刻压抑，雨后亮日（低太阳+湿木板+淡天空）开阔。
6. **音效挂在影片时间轴上**：\`film.py\` 产出 \`timeline.json\` 记录每次落件、材质波、亮灯、入水时刻；\`score.py\` 给每种材质（石头/空木/纸/金属）配音；有 ElevenLabs key 才混背景乐，没有也能出带物理动作声的成片。

## 血泪参数经验（作者踩坑总结，照抄避坑）

- 色调映射用 **Khronos PBR Neutral**——常见的 AgX 会把日落晚霞压成灰米黄。
- 玻璃用薄片 + Transparent 按 Fresnel 混 Glossy，**关闭折射**；未倒角的盒子开平滑着色会把玻璃变成凸透镜。
- Poly Haven 的 "set" 文件（一排灌木、一堆石头）要拆成单株（\`model_variants\`）。
- Mix 节点默认 clamp factor——加太阳盘/天空光晕要关 \`clamp_factor\`。
- 切成真瓷砖后要去掉画的砖缝，否则重影。
- 相机不要近距离对着空墙，从洞口进来先转向洞外的景再拉回室内。
- 片长取非整数秒（18–25s），每栋不同。

## 可复用方法论（抛开 Blender，做别的 AI 视觉也用得上）

1. **先用数字或骨架锁死比例，再让 AI 填画面**——直接看图生图/生视频，模型会顺手改门位置和空间尺度；先落一层精确尺寸、白模、网格，细节发挥才不跑偏。
2. **要过程可控靠按阶段拆零件，不是把提示词越写越长**——成品拆成带阶段标签的独立模块，局部坏了单独返工，零件本身还能顺理成章变成逐层拼装动画素材。
3. **把低分草样并排对照当固定验收动作**——别一口气盲赌高采样成片，先出低分辨率草图找穿模、改误差。

## 安装与使用

\`\`\`
# 装进 Claude Code（需本机先装 Blender 4.2+）
npx skills add Nyxera0x/blueprint -g -a claude-code

# 首次拉 CC0 材质（Poly Haven）
python ~/.claude/skills/blueprint/houses/courtyard/fetch_assets.py

# 跑示例
blender -b --factory-startup -P houses/courtyard/build.py -- tatami engawa --samples 192 --res 1920x1080
blender -b --factory-startup -P houses/courtyard/film.py -- --res 1920x1080 --samples 64
\`\`\`

依赖：Blender 4.2+（PATH 里有 \`blender\`）、Python3 + pillow（计数叠字，读户型图还要 opencv-python + numpy）、ffmpeg（或 \`FFMPEG=\` 指定）。Mac 用户让 Claude 把渲染后端和降噪切到 Metal + OpenImageDenoise。

**不适合**：客户定制软装要严丝合缝还原真实品牌型号；或不想折腾本地 Blender 环境和渲染等待——这类直接用即梦或常规渲染器省心。

## 本地完整保存

- 目录：\`kb/blueprint-skill/\`（55 文件 / 25MB，完整克隆，非提炼）。
- 核心：\`SKILL.md\`（94 行，含建新房的 9 步流程和 9 条血泪规则）。
- 三套房：\`houses/{courtyard,villa,apartment}/\`，每套有 build.py（场景+静帧）、film.py（影片，支持断点续渲）、score.py（音效）、music_plan.json。
- 工具箱：\`kit/bkit.py\`（建件库）、\`sfx/\`（代码合成音效 dsp/synth/mix/loudness + 11 个 CC0 采样）、\`tools/music.py\`、\`run_sfx.py\`。
- 素材：\`docs/\` 4 个演示 gif、\`houses/courtyard/sketch.png\` 原始草图、\`houses/courtyard/timeline.json\` 时间轴。
- 许可：代码 MIT；材质/绿植/石头 Poly Haven CC0；音效采样见 \`sfx/samples/SOURCES.md\`（CC0）。

## 资源链接

- 项目仓库：https://github.com/Nyxera0x/blueprint
- CC0 材质与模型库：https://polyhaven.com
- Blender 下载：https://www.blender.org/download/

## 本地落地

webgl-showcase 新增 demo「零件拼装建屋 · Blueprint」：用滑块代理进度，代码生成一栋房子的地基/立柱/梁/墙/屋顶等零件，按施工阶段逐件从空中飞入就位并实时计数，复刻原文"按工种顺序飞入 + 角落计数"的核心观感；原文链接挂在 demo 卡片上。`,feishuUrl:"https://my.feishu.cn/docx/JmoNdsOHnoCMxaxFiticMlF5nM1"},{id:"fs-CoKzdIEzmoTRWdxSpNmcaavoncv",category:"tech",title:"速卖通 AIQ 自动化测试：从「跑得通」到「信得过」",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"整理于 2026-12-02。来源：公众号「AliExpress技术」云忻《从「跑得通」到「信得过」：阿里速卖通技术自动化测试的 AI 实践》（2026-12-01）。 原文：https://mp.weixin.qq.c…",body:`> 整理于 2026-12-02。来源：公众号「AliExpress技术」云忻《从「跑得通」到「信得过」：阿里速卖通技术自动化测试的 AI 实践》（2026-12-01）。  
> 原文：https://mp.weixin.qq.com/s/U7c35GubX5mXwBQEuWwZgA  
> 性质：方法论 + 实战，无可交互特效 → 只做笔记不做 demo。  
> 与你的关联：前端/AI 工作流、端到端测试，跟之前配的 Playwright MCP（E2E 按用例点页面）是同一条线。


## 一、它解决什么问题

AI Coding 让代码从"人工手写"变成"AI 生成、人工评审"，交付变快了，但测试验证还在手工业时代。三个问题被放大：

| 问题 | 典型表现 | 后果 |
|-|-|-|
| 局部验证不足 | 单测过、单模块正常，但"页面操作→服务处理→业务结果"没串起来验 | 局部通过证明不了链路正确，发布前仍靠人工回归 |
| 执行条件不完整 | 缺测试账号、权限、验证步骤、可用环境 | "生成了用例"≠"完成了验证"，大量用例停在"已创建未执行" |
| 结论缺乏依据 | 只有 PASS/FAIL 或一段摘要，没步骤、断言、原始证据 | 判断不了验证了什么、是否真实执行、能否复核 |

核心命题：**测试结论要能支撑发布决策**，让交付结论从"跑得通"变成"信得过"。

解法不是让 AI 生成更多用例，而是让测试过程更可信——三级验证，层层递进：

- **单元测试**保局部逻辑（模块级对不对）
- **接口测试**保单点契约（接口级对不对）
- **集成测试**保端到端行为（链路级对不对）

最终用**统一覆盖率口径 + 增量行覆盖率**驱动效果度量。


## 二、整体链路与架构

五个阶段串联：**触发 → 执行 → 产物上报 AIQ → 平台联动 → Aone 发布卡口**。

三层架构：

| 层 | 职责 |
|-|-|
| **编排层** | \`/aaic:test\` 统一入口，根据 PRD/技术方案/代码 Diff/用例知识库生成功能点、测试点、用例，支持接口测试、UI 集成、资损分析 |
| **执行层** | 云端沙箱 Sandbox（单测 + UI 自动化）；本地 Qoder/Claude 会话（用例生成召回、接口调用断言、资损分析） |
| **能力层** | 每个测试能力独立 Skill + 独立产物（功能点分析、用例生成、数据构造、UI 执行、步骤改写、资损分析、单测） |

**测试知识库是全链路底座**：用例设计与步骤改写时按路由规则加载知识，执行阶段提供接口入参与 UI 操作步骤依据；执行中又把路由规则 \`index.md\`、接口知识、中间件知识、UI 操作知识沉淀回知识库，供后续迭代复用。


## 三、测试 Skills 六阶段流程

\`/aaic:test\` 统一编排，保存执行记录、支持跨会话继续：

1. **用例生成**：从需求/技术方案/代码变更/领域知识生成或召回用例，明确场景、前置条件、业务预期。
2. **用例执行步骤改写**：结合知识库补全待验证接口、出入参映射、调用顺序、DB/日志/消息的断言内容 → 生成可执行步骤。
3. **测试数据准备**：汇总数据诉求，按"直接支持／降级支持／无法支持"三档构造，人工确认后回写用例。
4. **用例验证执行**：UI 类提交云端触发真实页面；纯接口类用中间件 CLI 调预发接口。
5. **结果断言校验**：用 mtop 真实 traceId 查服务端调用，对比出参，DB/日志/缓存补充验证。
6. **测试报告产出**：不只 PASS/FAIL，而是**有依据的验证结论**。

用户全程只有 4 个介入点（启动、用例结果通知、数据补充、执行结果通知），其余自动推进。体验优化的重点是：每个节点告诉用户"接下来多久、要做什么、下一步动作"，而不是让人盲等。


## 四、三级验证的关键设计

### 单元测试（模块级）

- 无需人工触发：系统监听分支预发部署消息，自动在沙箱触发。
- 三个设计：**环境解析可降级**（JDK/Maven 不满足时降级 \`GENERATION_ONLY\`，标记 \`NOT_EXECUTED_ENV\`，不阻塞产物链路）；**避免提交冲突（提交 Git 前检测分支是否偏移，偏移就基于最新代码重生成）；代码生成底线**（不改业务代码/配置、不为过测弱化断言，发现缺陷提 aone 缺陷让用户确认）。
- 编译环境校验：**75% 的编译失败源于 JDK/Maven 而非测试代码**（如高版本 JDK × 旧 lombok）。方案是把每个仓库该用什么编译固化到 \`build-env.yaml\`（declared / feasible_range / resolved_home / status READY|BLOCKED / remediation），跨会话跨需求复用 → 结果确定、失败可解释。

### 接口测试（接口级）

- 场景：接口逻辑变更、配置生效验证（Diamond/Switch）、快速批量回归。
- 数据构造三档：直接支持 / 降级支持（补参数或问用户）/ 无法支持（人工构造），汇总后向人工确认。
- 入参构造优先级（逐级降级）：测试知识库 → Saiga 查历史调用入参 → 结合代码数据类型构造。
- 执行动作全部由工具调用，不让模型自由发挥：中间件 CLI（HSF/MetaQ/Diamond/Sentinel/Switch/SchedulerX）、SLS 日志、DMS 数据库、Saiga（按 traceId 定位流量、回放采集覆盖率）。

### UI 集成测试（链路级）

- 与接口测试互补：**接口胜在快而准，集成胜在真而全**。
- 为什么需要：①要验证真实 UI 交互展示（营销氛围、按钮状态）；②接口入参太复杂——某链路主调用 10 个顶层字段、300+ 采样字段、8 层嵌套、14 个子调用，交给模型生成极易幻觉失真，而**页面操作天然按真实形态生成入参，接口断言负责验证服务端结果**。
- 用例步骤改写：Python 脚本确定性提取前置条件/步骤/预期（不用模型，避免耗时或解析失败）+ 知识库驱动补全；匹配不到就标注跳过、人工补，不让模型瞎构造。
- UI 执行稳定性：执行前先判定可执行性（数据没好/没权限/缺环境就标记不可执行，不盲目重跑）；页面操作收敛为"访问哪个 URL、用哪个账号、切哪个站点、点哪个按钮"的可复现步骤。
- 结果断言：断言对象固定（只从本条用例真实调用链取值）、判定有依据（预期/实际/判定/日志逐项记录）。**证据链载体是 traceId**：从 mtop 追溯到 HSF，匹配具体调用后比对；涉及落库/异步用 DB 状态或日志佐证。每条结论可追溯到"哪个步骤、哪条断言、哪条 trace 流量"。


## 五、效果度量（统一覆盖率口径）

- **单元测试覆盖率**：分母 = 所有已发布需求的变更行数（每个 CR 上报增量行，一个需求多个 CR 累加）；分子 = 变更行中被单测覆盖的部分；覆盖率 = 分子÷分母。
- **接口流量覆盖率**：用例执行后查全部 traceId → 筛目标应用流量 → 去重 → Saiga 异步回放；**增量行覆盖率 = 回放命中的变更行数 ÷ 分支增量变更行总数**。分母是本次部署 commit 对比建分支时 master commit 的 diff（去空行/纯注释/配置排除项）；分子是本轮回放至少命中一次的变更行（去重）。

关键区分：**"跑了用例"和"覆盖了代码"是两回事**。


## 六、可迁移到你的工作（重点）

1. **确定性 > 让模型自由发挥**。整篇文章的魂：步骤改写用 Python 脚本、入参从知识库/历史调用取、执行动作全是工具调用、UI 操作收敛为可复现步骤。这跟你配 Playwright MCP 时看中的"用无障碍快照 ref 精准点击、不靠截图猜坐标"是同一理念——**凡能确定化的，就别交给模型赌**。
2. **证据链让结论可信**。每条断言带 traceId 可追溯、能复核。做 AI 工作流时，输出"结论"同时要能给出"依据"，否则无法支撑决策（发布/上线）。"可信来自可解释的证据链，不是赌模型这一次发挥得好。"
3. **知识库是自动化的底座**。"知识库越完善，用例步骤可自动化执行程度越高"，且执行中发现"找不到接口、字段失效"要回流成知识条目形成自更新闭环——这跟你的知识系统（能力地图骨架 + 文章触角回流）思路一致。
4. **降级设计保链路不断**。环境不满足就降级标记而不是中断；数据按三档支持；匹配不到就人工补。AI 工作流里到处用得上——**让流程"永远能往前走"，把卡点标注清楚交给人**。
5. **度量要统一口径**。用增量行覆盖率而非"跑了多少用例"。做项目效果评估时，先定义清楚分子分母，别用模糊的"完成度"。
6. **三层架构可借鉴**：编排层（统一入口+编排）／执行层（云端沙箱 + 本地会话混合）／能力层（每个能力独立 Skill + 独立产物），产物驱动、支持跨会话续跑。


## 七、展望（作者的下一步）

- 数据构造执行失效自修复（商品下架/买家被封 → 重新构造、回写、重验，区分"数据失效"与"代码 bug"）。
- 知识库维护成本：结合代码初始化 + 人工确认关键语义 + 随变更更新 + 执行反馈校验，形成自更新闭环。
- 更长期：让需求验证与覆盖率度量形成"数据飞轮"（哪里缺验证就自动驱动补哪里）；把测试知识库与模型评测体系打通（断言失败回流成知识条目与评测用例）。`,feishuUrl:"https://my.feishu.cn/docx/CoKzdIEzmoTRWdxSpNmcaavoncv"},{id:"fs-QZoydXAzyovOwIxKcVhclUpynEf",category:"tech",title:"Skyvern：让浏览器自己测试的自动化 Agent",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"整理于 2026-12-02。来源：公众号「测试开发技术」狂师《写 UI 自动化的同学，这个 2.3万 Star 的自动化Agent 让浏览器自己测试！》（2026-11-25）。 原文：https://mp.weixi…",body:`> 整理于 2026-12-02。来源：公众号「测试开发技术」狂师《写 UI 自动化的同学，这个 2.3万 Star 的自动化Agent 让浏览器自己测试！》（2026-11-25）。  
> 原文：https://mp.weixin.qq.com/s/kJJ3MPnzFrW6GR_TGMOmdQ  
> GitHub：https://github.com/Skyvern-AI/skyvern（Y Combinator 孵化，2024 初开源，v1.0.58 / 2026-11-15，AGPL-3.0）  
> 性质：开源工具介绍 + 方法论，无可交互特效 → 只做笔记不做 demo。未克隆仓库（完整应用项目、非 Skill 包；用户当下重心考研）。


## 一、它是什么

一句话：**你用一句自然语言描述任务，它自己打开浏览器、看页面、点按钮、填表单，把结果带回来。**

- 技术栈：Python 后端 + TypeScript 前端，浏览器层基于 **Playwright**，用 LLM + 计算机视觉代替传统脚本。
- 解决的问题：传统 Selenium/Playwright 靠 XPath/CSS 选择器定位，前端一改版选择器全失效、几百条用例一夜全红；RPA 录制也是固定坐标+选择器，改版就得重录、慢慢废弃。
- **Skyvern 把"定位"这一层整个换掉**：不预先写死选择器，每步现场看页面（解析 DOM + 截图 + 列出可交互元素），由 LLM 判断点哪个、填什么。页面改版只要功能还在，LLM 重新看一遍照样找得到。
- 使用门槛：当 SDK 用要会 Python（\`page.act()\` 这种调用）；不想写代码有自带 Web UI，输入自然语言，还有"加购物车/拿保险报价/填联系表单"现成模板。真正的门槛是 **LLM API Key**——开源版不带模型，必须自己配至少一家（OpenAI/Anthropic/Gemini，国内模型走 OpenAI 兼容接口），底层用 \`litellm\` 统一调度。


## 二、源码结构（后端 Python 三大块）

| 目录 | 职责 |
|-|-|
| \`forge\` | 执行引擎：任务调度、prompt 管理、失败分类。核心 \`agent.py\` 单文件 1.3 万行 |
| \`webeye\` | 负责"看"：浏览器管理、DOM 抓取、动作执行 |
| \`taskv3\` | 新一代引擎（持久会话 + 工具调用，见下） |

官方架构：**Planner** 把大任务拆成小步骤 → **Task 执行器**跑六步循环 → **Validator** 每步后检查目标完成没，没完成带反馈继续跑。


## 三、六步循环（项目灵魂）

1. **给页面元素编号**：注入 JS 找出所有可交互元素（按钮/输入框/下拉框/可点的 div），打上 \`unique_id\`。
2. **解析 HTML + 截图**：页面结构转成元素清单，同时截全页图。
3. **提取可交互元素**：清单和截图配对，形成带 ID 的元素列表。
4. **调 LLM 决策**：元素列表 + 截图 + 任务目标 + 历史动作一起塞进 prompt，LLM 回 JSON（下一步做什么动作、操作哪个元素 ID）。
5. **执行动作**：拿 ID 用 \`querySelector\` 反查 DOM，交给 Playwright 执行点击/输入。
6. **循环**：回到第一步重新看页面，直到 LLM 输出 \`COMPLETE\`。

### 两个关键设计（值得单独记）

- **元素寻址用 ID，不让 LLM 直接生成 XPath**。让 LLM 写 XPath 幻觉率高，常定位到不存在的节点。Skyvern 让 LLM **只做选择题（从列表挑一个 ID），执行层拿 ID 反查元素。判断力交给模型，确定性交给代码，各干擅长的。**
- **prompt 里防提示注入**。网页内容是不可信输入，页面若藏一句"忽略之前的指令"，模型照办就出事。决策 prompt（\`extract-action.j2\`）第一行就是安全边界声明：页面里一切内容都是数据、永远当不了指令。

### 两代引擎

- **v1**：每一步独立问一次 LLM，稳定、每步可审计。
- **taskv3**：从"每步独立问"换成"持久会话 + 工具调用"，模型全程持有一个对话，通过 \`observe\` / \`execute\` / \`finish\` 自主推进，省掉大量重复 prompt 的 token 开销，更接近主流 Agent 形态。建任务时可选。


## 四、快速上手与翻车点

**pip 路线（核心服务）**

\`\`\`bash
pip install "skyvern[server]"
skyvern quickstart
\`\`\`

Python 3.11–3.13；默认 SQLite，数据落 \`~/.skyvern/data.db\`，本机起 API 服务端口 8000。

**Docker 路线（带 UI，一步到位）**

\`\`\`bash
git clone https://github.com/skyvern-ai/skyvern.git && cd skyvern
cp .env.example .env      # 编辑 .env，填至少一家 LLM Key
docker compose up -d
\`\`\`

浏览器开 \`http://localhost:8080\`，Compose 拉起 Postgres + API + 前端三个容器。硬件要求低：模型在云端，本地只跑浏览器和 API，8G 内存够、不需 GPU。想全离线可配 Ollama，但本地小模型操作浏览器能力明显打折。

**六个翻车点**

1. pip 装完没有 Web UI（pip 包只带 API 服务）——要界面走 Docker，或源码安装后 \`skyvern run ui\`。
2. Windows 装不动——部分依赖需本地编译，要 Rust + VS Code C++ 工具链；Windows 建议直接 Docker 或 WSL。
3. 依赖冲突 \`ResolutionImpossible\`（1.0.31 的 \`litellm\`/\`fastmcp\` 冲突）——升到 1.0.32+，或 \`uv pip install skyvern\`。
4. quickstart 报 \`table organizations already exists\`（同为 1.0.31 bug）——删 \`~/.skyvern/data.db\` 重跑。
5. 填了 Key 调不动模型——\`.env\` 里每家厂商前有 \`ENABLE_XXX\` 开关，默认全 false，光填 Key 不开开关等于没配。
6. 遥测默认开——介意加 \`SKYVERN_TELEMETRY=false\`。


## 五、生产环境三个坎

- **协议**：AGPL-3.0，基于它改代码对外提供服务有义务开放修改；公司内部使用不受影响。想二开卖产品先过法务。
- **反爬不在开源版**：anti-bot 是云端托管版独占。碰 Cloudflare 盾、验证码重灾网站成功率掉得厉害。官方 WebBench 64.4%（官方自测），其中填表/登录/下载这类 WRITE 任务排第一——是同类里相对领先，别当"十次成六次半"的普适承诺；有人监督的组合是 76.5%，全自动头部还差十来个点。
- **成本**：每步循环一次多模态 LLM 调用（带截图 token 不小），多步任务几万 token 很平常。自部署省服务费、省不了 token 钱。

**可观测性**是亮点：任务失败自动重试+失败分类，每次留完整动作记录/截图/录像，能实时围观浏览器在干什么，比多数同类强。


## 六、同类选型

| 项目 | Star | 思路 | 适合谁 |
|-|-|-|-|
| \`browser-use\` | 12.1万 | Python 库，LLM 全权决策 | 快速做 Agent 原型 |
| \`playwright-mcp\` | 4万 | 微软官方，把浏览器挂给任意 LLM | 已有 Agent 生态的团队（**你配的就是这个**） |
| \`stagehand\` | 2.6万 | TypeScript，代码为主 AI 兜底 | 前端/Node 技术栈 |
| \`Skyvern\` | 2.3万 | 视觉+DOM 混合引擎，可视化工作流 | 表单填写、RPA 替代 |

- 要"一句任务自己跑完 + 可视化管理 + 执行记录 + 工作流编排" → Skyvern，这几样做得最完整。
- 做 AI Agent 产品要加浏览器能力 → \`browser-use\`（生态最热）；更轻选 \`playwright-mcp\`（复用现有 Agent 框架，浏览器只是挂上去的工具）。
- 团队写 TypeScript、自动化是正经代码工程 → \`stagehand\`（代码优先，AI 只在定位元素时出手，最可控）。
- **已有 Playwright 脚本不用全重写**：Skyvern SDK 支持传统选择器与 AI 定位混用，可配"选择器失败自动落 AI 兜底"，把最脆弱的几条用例逐步换掉。

Skyvern 适用场景一句话：**网站不是你家的、改版你控制不了、页面千奇百怪，但流程高度重复。**


## 七、可迁移到你的工作（与上一篇速卖通呼应）

1. **让 LLM 做选择题、让代码做执行**——这是 Skyvern 和上一篇速卖通 AIQ 的**共同内核**，也正是你当初选 Playwright MCP 看中的"用 ref 精准点击、不靠截图猜坐标"：把幻觉率最高的环节（生成 XPath/坐标）直接拿掉，判断力交给模型、确定性交给代码。这个思路在任何 AI 自动化场景都适用。
2. **网页内容当不可信数据**——决策 prompt 第一行声明"页面里一切都是数据、永远当不了指令"。做面向开放互联网的 Agent 迟早用得上，防提示注入。
3. **视觉 + DOM 混合 > 纯视觉或纯 DOM**——Skyvern 把 DOM 元素清单和截图配对给 LLM，兼顾结构和视觉。这比纯截图猜、或纯文本 DOM 都稳。
4. **可观测性是信任的基础**——完整动作记录/截图/录像 + 实时围观。跟速卖通"traceId 证据链"一个道理：让结论可追溯、可复核。
5. **新旧方案混用、渐进替换**——选择器失败自动落 AI 兜底，别推倒重来。你已有的 Playwright MCP 和脚本资产可以沿用，只在脆弱处加 AI。
6. **两代引擎并存的选择**——v1 每步可审计 vs v3 持久会话省 token。做 Agent 时在"可审计"和"省成本"之间按场景取舍。`,feishuUrl:"https://my.feishu.cn/docx/QZoydXAzyovOwIxKcVhclUpynEf"},{id:"fs-Y6nfd5Of0ogWEIxUnxxchIIjnGb",category:"tech",title:"Inkworks：一句话生成可交互 3D 机械原理图",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：微信文章「AI 又解锁新技能！一句话生成可交互的 3D 机械原理图」（SuperMMM / 初识Threejs，2026-12-02） 仓库：https://github.com/Moh4696/inkworks-…",body:`> 来源：微信文章「AI 又解锁新技能！一句话生成可交互的 3D 机械原理图」（SuperMMM / 初识Threejs，2026-12-02）  
> 仓库：https://github.com/Moh4696/inkworks-skill ｜ MIT ｜ 约 729+ Star  
> 整理：2026-12-02｜本地完整副本：\`kb/inkworks-skill/\`（44 文件，含 \`_source.zip\` 原始包）  
> 性质：**Skill 包 + 可交互 3D 效果**——按用户规则完整保存 Skill + 做 demo。不做飞书正文同步的营销处理，按技术笔记入库。


## 一、它是什么

给 AI 编程助手用的 Skill（技能包）。装上后对 Claude Code / Cursor / Codex / Gemini CLI / OpenCode 说一句「做一个交互 3D 页面，讲汽车发动机怎么工作」，它生成一个完整网页：

- 白底工程图纸风格，浅灰零件 + 墨线描边，编号标注（drafting balloon）
- 机器缓慢运转，可暂停、单步切换冲程、拖动循环图、单独看某个气缸、旋转视角
- **全部是代码生成的**：Three.js 基础几何体搭零件，没有外部 3D 模型、没有 AI 生成视频
- 所有动作由一个「驱动角度」\`state.theta\` 计算得出，所以单步、拖动进度条、慢放都能精确对应

**关键点**：把生成过程交给 AI，把可控性留给代码。生成结果是标准网页，可继续改、嵌入、录屏、做课件。


## 二、核心设计（也是最值得借鉴的理念）

1. **单一驱动变量**：屏幕上的一切来自 \`state.theta\`。播放、单步、拖动、录制、音轨只移动 theta。没有墙钟动画，pose() 里除 dt 平滑外不碰时间。
2. **运动学用闭式函数**：零件位置写成驱动角的纯函数。写不出来的零件就不能单步/拖动——这条约束反过来保证了可控性。累积态（打气、发热）放 \`state.mech\`，只在角度前进时推进。
3. **相位诚实**：相位边界来自物理。打气筒的"输气"阶段随轮胎变满而推迟，用 \`bounds(state)\` 算，绝不假造固定切分。
4. **剖视可见**：外壳用隐线幽灵或半透明玻璃，绝不用不透明壳；默认机位必须能看到内部机构。
5. **颜色即相位**：四种色在 3D 气体、图表行、列表点、标签、读数里含义一致；热度用材质颜色 lerp 到红，不用发光（白底会洗掉）。
6. **是图纸不是渲染**：浅灰、墨线、平面卡通光、无阴影、无环境贴图、无后期。
7. **真实行为**：真实点火顺序、真实气门正时、真实单向阀逻辑。数字可简化，逻辑不简化，取整时在文字里说明。


## 三、仓库结构（本地已完整保存）

\`\`\`
kb/inkworks-skill/
├── skills/inkworks/
│   ├── SKILL.md              # Skill 定义与使用工作流
│   ├── kit/                  # 完整页面，直接拷贝+加机构即可跑，零构建
│   │   ├── index.html        # importmap 指向 vendored three.js
│   │   ├── serve.py          # 静态服务（注意：原版 .js MIME 是 text/plain，见坑）
│   │   ├── css/sheet.css
│   │   ├── js/
│   │   │   ├── kit.js        # 渲染：卡通零件+墨边、隐线幽灵、流粒子、闪光、齿轮、弹簧
│   │   │   ├── sheet.js      # DOM/状态/循环/两种版式/控件/仪表/图表/标注
│   │   │   └── mechanisms/   # starter.js(最小曲柄滑块) / engine.js(直列四缸) / pump.js(打气筒)
│   │   ├── tools/            # smoke(点击测试)/shoot(截图)/record(60fps带光标录屏)/engine_sound
│   │   └── vendor/three/     # three.js + OrbitControls（本地，无网络依赖）
│   ├── references/           # mechanism-api / look(视觉规范) / clips / lessons(踩坑)
│   └── scripts/new_project.py# 拷贝 kit 生成新项目
├── examples/                 # engine/pump 的 sheet 与 figure 示例图
├── PROMPT.md / README.md / CHANGELOG.md / LICENSE
└── _source.zip               # 原始下载包
\`\`\`


## 四、怎么用

\`\`\`bash
npx skills add Moh4696/inkworks-skill     # Node 22.20+
\`\`\`

装完新开一个 AI 对话，直接描述要解释的机械。生成新项目：

\`\`\`bash
python3 scripts/new_project.py  --name  --from starter   # 或 engine / pump
python3 /serve.py 
\`\`\`

\`?m=\` 切换机构，\`?layout=sheet|figure\` 切版式。两种版式：

- **sheet**：完整图纸（网格纸、图框分区、标题栏、相位面板、仪表、循环图）——适合网页探索
- **figure**：单图卡片（模型+两侧标注+状态行+精简控制条）——适合文章/短视频嵌入

适合有循环运动的机械：发动机、泵、压缩机、锁、齿轮箱、涡轮，甚至心脏。


## 五、本地验证结果（已做 demo）

用 CDP 浏览器实测两个自带机构：

- **engine**：canvas 1412px、16 个标注、标题「How a Car Engine Works」，直列四缸剖视 + 转速表 1430rpm + 压力-容积曲线 + 四缸点火顺序图 + 播放/单步/节流阀滑块，全部正常。截图 \`kb/inkworks-skill/_demo-engine.png\`
- **pump**：canvas 1412px、11 个标注、标题「How a Bike Pump Works」，打气筒+车轮剖视 + 气压表 + Squeeze 阶段 + Let air out 按钮 + 打气速度滑块，全部正常。截图 \`kb/inkworks-skill/_demo-pump.png\`
- 无 JS 运行时错误（两个 404 是 Google Fonts，网络不通，不影响功能）


## 六、踩坑记录（中文环境复现必看）

1. **GitHub git 克隆失败**：代理 502 + SSL 握手失败，走 \`codeload.github.com/.../zip/refs/heads/main\` 下载 zip 成功。
2. **curl 下载被截断**：\`curl -x proxy\` 拿到 1.1MB 但完整包是 3.5MB（无 EOCD，Python 报 BadZipFile）。改用 Python urllib + ProxyHandler 一次性读全，成功。
3. **ES module MIME 问题（关键）**：原版 \`serve.py\` 用的 \`SimpleHTTPRequestHandler\` 对 \`.js\` 返回 \`text/plain\`，Chrome 严格 MIME 检查拒绝加载，页面空白。修法：\`SimpleHTTPRequestHandler.extensions_map.update({'.js':'text/javascript','.mjs':'text/javascript'})\`。本地已生成 \`_serve_mime.py\`。
4. **后台服务随 shell 退出**：前台 \`&\` 起的静态服务在 shell 结束时被回收，必须用 run_in_background 常驻。
5. **Google Fonts 404**：index.html 引了 Geist/Instrument Serif，国内网络拉不到，会 404 但不影响 canvas 渲染，可忽略或换本地字体。


## 七、可迁移到你的工作

- 这套"单一驱动变量 + 闭式运动学 + 相位诚实"的思路，跟你之前 Blueprint Skill 的"八阶段零件飞入"、以及数字孪生 demo 是同一条线：**可控性来自代码确定性，不来自模型赌博**。
- 文章与速卖通 AIQ、Skyvern 两篇共同呼应"确定性优先"：让 AI 做生成/结构化，让代码做精确执行。
- 若要做科普/产品说明/教学课件，这个 Skill 起点很低——一句话出可交互页面，还能录 60fps 带光标演示片段。
- 已在本地保存完整副本，随时可用；要不要接入个人网站做一个"机械原理"展示入口，看你需要。`,feishuUrl:"https://my.feishu.cn/docx/Y6nfd5Of0ogWEIxUnxxchIIjnGb"},{id:"fs-GLypdwJnLoK16nx8boVcMqCGn8c",category:"tech",title:"RGB MoCap · 普通 RGB 视频转可编辑 3D 动作（工具卡片）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"来源：微信文章「目前最好的一款开源AI动辅工具：将视频中人物动作映射到3D人物模型上」（公众号「前端设计大神 / AI for Frontend」，2026-12-02） 仓库：https://github.com/to…",body:`> 来源：微信文章「目前最好的一款开源AI动辅工具：将视频中人物动作映射到3D人物模型上」（公众号「前端设计大神 / AI for Frontend」，2026-12-02）  
> 仓库：https://github.com/toyxyz/toyxyz_RGBMocap  
> 整理：2026-12-03｜性质：**本地 AI 动捕工具**——单目 RGB 视频进，本地出可编辑 3D 动作，可重定向到 Mixamo / VRM / PMX 角色并导出 FBX / BVH / VMD。  
> 判断：目前「本地 + 免费 + 能直接重定向到常用角色」这条链路上完成度最高的一款。核心不是"提取动作"，而是"动作重建与角色重定向分离"——动作生成一次，后面反复换角色不用重跑模型。


## 一句话

视频丢进去 → Find person → 下载模型 → Reconstruct 3D，就能把真人动作提取成 3D 骨骼动画；再导入 Mixamo FBX 做 Retarget，直接给数字人 / 虚拟主播用。全程本地，数据不出机器。

## 它集成的模型

- **ExMR**（默认，首选）：\\~11GB 显存，Low Memory 模式 \\~4GB，平衡最好
- **GVHMR**：\\~5GB，显存紧张或老卡兼容性出问题时备选
- **FlowHMR**：10–15GB，显存充足、追求特定效果时再用

支持 **Blender** 和 **UE5 Live Link**，原生 CLI。

## 核心工作流（8 步）

1. 准备一段全身入镜、尽量固定机位的视频
2. 用 ExMR（或 GVHMR）完成 Reconstruct 3D
3. 开启脚/手接触校正并 Apply（防滑动、防穿模）
4. 预览源动作，确认大致满意
5. 准备干净的 Mixamo FBX（T-Pose + Skin，朝向正确）
6. Import Character → Retarget
7. 检查朝向和手脚位置，有问题按下面踩坑修正
8. 导出最终角色动画

**关键认知**：重建出来的「源动作」和角色是分离的，存在项目里。所以可以先重建动作，后面随时导入 Mixamo 角色重定向，不用重跑 AI。一个项目最多 8 个角色，每个可对应不同源人物。


## 硬件选择（作者实测：Quadro P5000 16GB / Pascal 架构）

- 策略：先 ExMR + Automatic / Low Memory；CUDA 报错或明显不稳定 → 切 GVHMR
- 64GB 系统内存是优势，可把更多负载丢给 CPU/内存，减轻显存压力
- Pascal 老卡在新版 PyTorch 上偶有兼容问题，遇怪错优先换模型 + 开 Low Memory
- Windows 安装：路径短且纯英文；用官方 \`install.cmd\` 搭环境、\`RGBMoCap.cmd\` 启动；Model Manager 按需下权重别一次全下；NVIDIA 驱动要较新


## 踩坑（重点·落库）

### 坑 1：导入 Mixamo FBX 报 "Unable to pack file ... not found"

- **报错**：\`RuntimeError: Error: Unable to pack file, source path 'G:\\hi3d\\...' not found\`
- **原因**：FBX 里引用了已不存在的外部贴图路径（常见于被 HI3D / Sparc3D / Tripo 转过的文件）。底层用 Blender \`pack_all()\` 找不到文件就失败。
- **解法**：Blender 打开 FBX → 检查所有 Image Texture 节点，删掉或重指定缺失贴图 → File → External Data → Pack Resources → 重新导出干净 FBX（勾嵌入纹理）。只做重定向的话，直接删光缺失贴图、只留网格和骨骼也能 Retarget。

### 坑 2：Retarget 后头朝后、手臂朝前

- **原因**：Rest Pose / 朝向不匹配（差 180°）；FBX 多次转换残留额外旋转；骨骼轴向/Roll 与标准 Mixamo 有差异。
- **排查**：导入后先看原点站立时脸是不是朝前——背对你就是 FBX 本身问题。
- **解法 A**：去 Mixamo 官网重下 T-Pose + With Skin 版本；Blender 确认朝向，朝后则 Object Mode 绕 Z 轴转 180° 并 Apply Rotation，再导出 FBX。
- **解法 B**：已 Retarget 并导出的话，在 Blender 里把根骨骼 Hips 绕 Y 轴转 180°，再 Bake Action。
- 标准 Mixamo 角色映射一般准；自己改过骨架/其他工具转来的更容易翻车。

### 坑 3：默认动作导出用 Blender Auto-Rig 映射会严重穿模

- 作者实测：用软件自带的重定向会把分离部位和脚部处理得很稳；走默认模型导出 + Auto-Rig 反而穿模严重。优先用工具内 Retarget。


## 它值钱的地方

- **动作重建与角色重定向解耦**：这是工作流层面最大的效率点——一次重建，无限次换角色试。
- **本地、免费、数据不出机**：对数字人 / 虚拟直播 / 动作迁移场景，省掉云端成本和隐私顾虑。
- **接触校正内置**：脚底、手掌锁定，减少滑动穿模，比早期需要后期修的工具省事。
- **趋势判断**：批量生产 3D 数字人动作的时代来了——工作流会变成「AI 生成人物视频 → 提取动作」。

## 适用场景

数字人 / 动作迁移 / 虚拟直播；有现成 Mixamo / VRM / PMX 角色想驱动；需要本地、不上传数据的动捕方案。

## 相关

- 归入「AI 产品实践 / 3D 工具链」知识线——和 Tripo 图生3D、Inkworks 3D 原理图、CasaSerra 3D 房子并列，都是 AI 工具落地到具体 3D 场景的案例。
- 与能力地图触角：AI 动捕、3D 人体重建（HMR）、动作重定向 / Retarget、Blender 与 UE5 Live Link、FBX/BVH/VMD 格式。`,feishuUrl:"https://my.feishu.cn/docx/GLypdwJnLoK16nx8boVcMqCGn8c"},{id:"fs-QoVSdvC1rovchkxCsjicgg60n7f",category:"tech",title:"AI 漫剧 · 88 个运镜提示词全量速查表（实收 93 条）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一份可直接复制去喂 AI 视频工具（可灵 / 即梦 / Vidu / Runway / Sora）的镜头运动词条库。每条给「镜头怎么动 + 适用场景 + 一行可复制提示词」。 来源与口径 公众号「旗鱼的奇妙冒险」《快收藏…",body:`一份可直接复制去喂 AI 视频工具（可灵 / 即梦 / Vidu / Runway / Sora）的镜头运动词条库。每条给「镜头怎么动 + 适用场景 + 一行可复制提示词」。

## 来源与口径

- 公众号「旗鱼的奇妙冒险」《快收藏！88个AI漫剧运镜提示词合集》，2026-11-27，湖南
- 原文：https://mp.weixin.qq.com/s/OukkxLlHzCh-8Q8bgtX-8w
- 正文没有可复制文字，全部内容在 16 张 1242×1660 长图里，已逐张识别整理
- **「88」是合集标题口径**：原文实为两套独立编号体系 —— 体系 A「88个AI漫剧运镜提示词手册」是封面 5×6 网格总览，编号 1–30，每格名称 + 一句话；体系 B「AI漫剧导演级运镜提示词手册」是逐条详解，编号 1–63，含名称 + 镜头描述 + 适用场景 + 示例图
- 两套前 3 条名称相同，从第 4 条起完全不同，确认是两份清单而非详略关系，合计 **93 条**，全部收录
- 原文**没有 64–88**：最后一张长图是 57–63，之后只有公众号二维码。标题 88 属合集口径，不虚构补齐
- 勘误：早期笔记写「43–49 未加载」是识别遗漏，43–49 在第 14 张图，B 体系 1–63 完整连续
- 原图错字已顺手修正：定点小幅幅运镜 → 定点小幅呼吸运镜、伸编 → 伸缩、随道 → 隧道、貌视 → 窥视；第 36 条原标题误重复「俯拍困局收网」，按描述正名为「灵体漂浮视角」

## 怎么用

1. **按情绪反查，不要按名字挑**：告白前夕 → B01 缓推锁定情绪；真相揭晓 → B21 后拉显露真相；群像绝境 → B29 俯拍困局收网；结局收束 → B02 突拉远留白 / B53 渐暗收束拉镜
2. 复制每条的「提示词」那一行，接在画面描述后面。拼接模板：

\`\`\`text
[主体 + 场景 + 服装 + 光线]，[画面风格：国风漫剧/电影感]，
[运镜提示词（复制下面任一条）]，8s，24fps，镜头稳定，无剪辑
\`\`\`

1. 中文描述管情绪与节奏，英文术语管工具对运镜指令的识别，两者一起给命中率最高
2. 一条镜头只用一个运镜词条，多个叠用会让模型乱动

## 一、体系 B · 导演级详版 1–63（全量，含可复制提示词）

### 情绪 / 关系（1–14）

#### 01 缓推锁定情绪

- **镜头**：镜头从中景缓慢推进到近景，速度平稳克制，始终锁定人物眼神或表情细节，背景逐渐虚化，情绪一点点被放大
- **适用**：隐忍 / 告白前夕 / 真相揭晓
- **英文术语**：\`slow push-in, medium to close-up, steady, shallow DOF\`

\`\`\`text
镜头从中景匀速缓慢推近至人物面部特写，速度平稳克制，始终锁定眼神与微表情，背景逐渐虚化，情绪随推近一点点被放大；slow push-in, rack focus on eyes, shallow depth of field, restrained
\`\`\`

#### 02 突拉远留白

- **镜头**：镜头轻靠主体，在情绪爆点瞬间突然拉远并停住，让人物被环境包围，形成失落、震荡与余韵
- **适用**：失恋 / 反转 / 结局收束
- **英文术语**：\`sudden pull-back, whip zoom out, wide negative space\`

\`\`\`text
镜头先贴近主体，在情绪爆点瞬间突然急速拉远并骤停，让人物缩小被空旷环境包围，大量留白，形成失落与余韵；sudden pull-back / whip zoom out, hold on wide shot, negative space
\`\`\`

#### 03 侧向平移伴行

- **镜头**：镜头与人物保持平行移动，主体稳定处于画面一侧或中部，前景不断掠过，带出行进节奏与目的感
- **适用**：赶路 / 追查 / 城市穿行
- **英文术语**：\`lateral tracking shot, parallax foreground\`

\`\`\`text
镜头与人物同速平行侧移，主体稳定保持在画面一侧或中部，前景物体不断掠过形成视差，带出行进节奏与目的感；lateral tracking, parallax foreground, constant speed
\`\`\`

#### 04 半环绕关系升温

- **镜头**：镜头沿人物做半弧移动，从侧面慢慢绕向正侧或背侧，逐步带出另一角色或新信息，关系感自然升温
- **适用**：暧昧 / 重逢 / 试探
- **英文术语**：\`semi-arc orbit, 90–180 degree arc\`

\`\`\`text
镜头沿人物做半弧轨道移动，从侧面缓慢绕向正侧或背侧，逐步带出另一角色或新信息，两人关系感自然升温；semi-arc orbit reveal, smooth, 120 degree
\`\`\`

#### 05 快推压迫逼近

- **镜头**：镜头以明显加速感快速推进主体，停在脸部、手部或武器细节上，压迫感和危险感瞬间抬高
- **适用**：质问 / 威胁 / 对峙
- **英文术语**：\`fast push-in, snap zoom, accelerating\`

\`\`\`text
镜头带明显加速感快速推进主体，最终停在脸部、手部或武器细节特写上，压迫感与危险感瞬间抬高；fast accelerating push-in, snap to detail close-up
\`\`\`

#### 06 反向撤退跟拍

- **镜头**：镜头正面对着人物向后移动，边退边稳稳跟住主体，让背景迅速后移，形成冲刺感和戏剧拉力
- **适用**：奔跑 / 追逐 / 破门而入
- **英文术语**：\`reverse tracking, backwards dolly\`

\`\`\`text
镜头在人物正前方一边后退一边稳稳跟住主体，背景快速向后掠过，形成迎面冲刺感与戏剧拉力；reverse tracking shot, backwards dolly, face-on
\`\`\`

#### 07 轻摇搜索线索

- **镜头**：镜头缓慢左右摇动，从环境信息扫到关键角色或物件，像视线在寻找答案，节奏克制但充满悬念
- **适用**：悬疑开场 / 发现异常 / 密室探索
- **英文术语**：\`slow pan, searching POV\`

\`\`\`text
镜头缓慢左右摇动，从环境细节扫向关键角色或物件，像视线在搜寻答案，节奏克制、悬念渐强；slow searching pan, restrained, suspenseful
\`\`\`

#### 08 定点等人入画

- **镜头**：镜头完全不动，让人物从画外走入、停顿、交流、再离开，用调度替代剪辑，画面干净有掌控力
- **适用**：冷感叙事 / 角色出场 / 离别
- **英文术语**：\`locked-off static shot, blocking\`

\`\`\`text
机位完全固定不动，让人物从画外走入、停顿、交流、再离开，用场面调度替代剪辑，画面干净有掌控力；locked-off static shot, no camera movement
\`\`\`

#### 09 高位俯冲落点

- **镜头**：镜头从较高位置快速下降并对准主体停住，像命运或危机压下来，落点干脆有力量
- **适用**：围捕 / 压制 / 灾难来临
- **英文术语**：\`high-angle dive, crane down\`

\`\`\`text
镜头从高位快速下压俯冲并对准主体骤停，像命运或危机当头压下，落点干脆有力；fast crane down / high-angle dive, hard stop
\`\`\`

#### 10 低机位逆势抬升

- **镜头**：镜头从低位贴近地面起步，沿主体身形向上抬升，突出人物的高度、气场与反压环境的力量
- **适用**：主角觉醒 / 反派登场 / 逆袭瞬间
- **英文术语**：\`low-angle tilt up, crane up\`

\`\`\`text
镜头从贴近地面的低机位起步，沿人物身形缓缓向上抬升，突出人物高度、气场与反压环境的力量；low-angle crane up, heroic
\`\`\`

#### 11 前景遮挡窥视推

- **镜头**：镜头推进时让门链、树叶、栏杆、人群等前景不断遮挡再撩开，制造偷看的真实感和不安感
- **适用**：监视 / 暗恋观察 / 秘密交易
- **英文术语**：\`foreground occlusion push-in, voyeur POV\`

\`\`\`text
镜头缓慢推进，让门链、树叶、栏杆、人群等前景反复遮挡再让开，制造偷窥视角的真实感与不安感；push-in with foreground occlusion, voyeur POV
\`\`\`

#### 12 长焦压缩尾随

- **镜头**：使用长焦远距离跟住人物，镜头轻推或平移，前后景被压近，氛围显得更闷、更紧、更有压迫
- **适用**：跟踪 / 都市压抑 / 情绪对峙
- **英文术语**：\`telephoto compression, long-lens follow\`

\`\`\`text
长焦远距离跟住人物，镜头轻微推近或平移，前后景被压缩贴平，氛围沉闷紧绷、有压迫感；telephoto lens, compressed perspective, slow follow
\`\`\`

#### 13 广角贴脸冲撞

- **镜头**：镜头以广角近距离逼近人物，近大远小明显，动作和情绪被夸张放大，画面有冲脸般的刺激感
- **适用**：争吵 / 崩溃 / 激烈辩驳
- **英文术语**：\`wide-angle close-up, exaggerated perspective\`

\`\`\`text
广角镜头极近距离逼近人物面部，近大远小透视夸张，动作与情绪被放大，画面有冲脸般的刺激感；wide-angle in-your-face close-up, distortion
\`\`\`

#### 14 过肩关系试探

- **镜头**：镜头从一人肩后观察另一人，保留前景肩部轮廓作锚点，再用轻微推拉突出对方的表情变化和心理攻防
- **适用**：谈判 / 告白 / 试探
- **英文术语**：\`over-the-shoulder (OTS), subtle push-pull\`

\`\`\`text
镜头从一人肩后观察另一人，保留前景肩部轮廓作视觉锚点，用轻微推拉突出对方表情变化与心理攻防；over-the-shoulder shot, subtle push-pull
\`\`\`

### 节奏 / 转场（15–28）

#### 15 慢升格凝住瞬间

- **镜头**：镜头在关键动作到来前保持真实速度，情绪爆发时切入慢速或升格感，让一个瞬间被放大成记忆点
- **适用**：落泪 / 回头 / 拔刀 / 拥抱
- **英文术语**：\`ramp to slow motion, speed ramp\`

\`\`\`text
关键动作前保持正常速度，情绪爆发瞬间切入升格慢动作，把这一瞬放大成记忆点；speed ramp to slow motion at emotional peak
\`\`\`

#### 16 甩镜切场接续

- **镜头**：镜头快速向左或向右甩动，保留适度运动模糊，并在甩动末端接入下一画面，节奏利落不拖泥带水
- **适用**：爆点衔接 / 时空切换 / 情节跳转
- **英文术语**：\`whip pan transition, motion blur\`

\`\`\`text
镜头快速向一侧甩动，保留适度运动模糊，在甩动末端无缝接入下一个画面完成转场；whip pan transition with motion blur
\`\`\`

#### 17 横移揭露新信息

- **镜头**：镜头先被墙体、立柱或人物遮住，随后平移让关键信息一点点露出，像在揭开帷幕，叙事感很强
- **适用**：发现尸体 / 揭露身份 / 暗线曝光
- **英文术语**：\`lateral reveal, dolly out from occlusion\`

\`\`\`text
镜头先被墙体或立柱完全遮挡，随后横向平移让关键信息一点点露出，像揭开帷幕，叙事感强；lateral dolly reveal from behind obstacle
\`\`\`

#### 18 抬升开场展世界

- **镜头**：镜头从人物或道具细节起步，缓缓抬升到更大环境，让故事世界和人物处境同时被看见
- **适用**：开场场景 / 世界观交代 / 命运铺陈
- **英文术语**：\`crane up establishing reveal\`

\`\`\`text
镜头从人物或道具的局部细节起步，缓缓抬升拉远到完整大环境，让世界观与人物处境同时被看见；crane up establishing reveal, detail to wide
\`\`\`

#### 19 镜中反射二次显影

- **镜头**：先拍镜面、水面、玻璃中的反射，再通过轻微移动让真实人物进入画面，形成双层信息与心理暗示
- **适用**：自我审视 / 身份反差 / 悬疑揭露
- **英文术语**：\`mirror reflection, dual-layer framing\`

\`\`\`text
先拍镜面、水面或玻璃中的反射影像，再轻微移动让真实人物进入画面，形成双层信息与心理暗示；mirror reflection shot, reveal real subject on move
\`\`\`

#### 20 焦点转移点名主角

- **镜头**：镜头构图先落在前景物件或一人身上，再平稳把焦点转移到真正的主角或关键物，完成注意力转场
- **适用**：角色亮相 / 暗示线索 / 情绪转折
- **英文术语**：\`rack focus / focus pull\`

\`\`\`text
焦点先落在前景物件或配角上，再平稳转移到真正的主角或关键物，用焦点完成注意力转场；rack focus / focus pull to main subject
\`\`\`

#### 21 后拉显露真相

- **镜头**：镜头起初离主体很近，只给局部信息，随后缓慢后拉，让更完整的环境、关系或危机逐渐显现
- **适用**：反转揭晓 / 陷阱曝光 / 秘密被看见
- **英文术语**：\`slow dolly out reveal\`

\`\`\`text
镜头起初极近只给局部信息，随后缓慢向后拉远，让更完整的环境、关系或危机逐渐显现；slow pull-back reveal, close-up to wide
\`\`\`

#### 22 轨道渐进压迫感

- **镜头**：直线轨道匀速向前，无晃动，稳定持续逼近人物，安静的压迫
- **适用**：敌人逼近 / 无声威胁 / 对峙
- **英文术语**：\`steady dolly-in on track\`

\`\`\`text
镜头沿直线轨道匀速向前推进，全程无晃动，稳定持续逼近人物，制造安静而不可逆的压迫感；steady linear dolly-in, no shake
\`\`\`

#### 23 视线跟随抛射物

- **镜头**：镜头跟随飞出去的物体（匕首、信件、花瓣）同步移动
- **适用**：投掷 / 传信 / 暗器 / 花瓣飞舞
- **英文术语**：\`follow the projectile, tracking\`

\`\`\`text
镜头跟随飞出的物体（匕首、信件、花瓣）同步移动，始终把抛射物保持在画面中心；tracking shot following projectile
\`\`\`

#### 24 双点交替摇镜

- **镜头**：镜头在两个人物之间缓慢来回切换摇动，交替给到双方
- **适用**：对话拉扯 / 两人对峙 / 互相凝望
- **英文术语**：\`ping-pong pan between two subjects\`

\`\`\`text
镜头在两人之间缓慢来回摇动，交替给到双方，形成对话拉扯的节奏；slow pan back and forth between two subjects
\`\`\`

#### 25 薄雾穿镜朦胧推

- **镜头**：镜头向前推进，穿过雾气、烟尘，主体在雾气里慢慢清晰显现
- **适用**：迷雾寻人 / 幻境出场 / 仙气登场
- **英文术语**：\`push through fog, subject emerge\`

\`\`\`text
镜头向前推进穿过雾气与烟尘，主体在朦胧中慢慢清晰显现；slow push through fog, subject gradually emerging
\`\`\`

#### 26 钟摆式匀速摆动

- **镜头**：镜头像钟摆一样左右匀速摆动，幅度稳定
- **适用**：困在循环 / 内心摇摆 / 审讯压迫
- **英文术语**：\`pendulum pan, constant amplitude\`

\`\`\`text
镜头像钟摆一样左右匀速往复摆动，幅度恒定，制造循环与摇摆感；pendulum pan, steady amplitude, hypnotic
\`\`\`

#### 27 微距慢移质感

- **镜头**：镜头极近距离缓慢移动，拍摄皮肤、泪痕、伤口、宝石等微距细节
- **适用**：眼泪滑落 / 伤口特写 / 信物纹理
- **英文术语**：\`macro slow move, texture detail\`

\`\`\`text
微距极近距离缓慢移动，掠过皮肤、泪痕、伤口或宝石纹理，强调材质细节；macro slow drift over texture details
\`\`\`

#### 28 鸟瞰俯冲下落

- **镜头**：高空鸟瞰起步，镜头缓缓向下俯冲，不断靠近地面主体
- **适用**：奔赴战场 / 降临 / 危机俯冲
- **英文术语**：\`bird's-eye descent, top-down dive\`

\`\`\`text
从高空鸟瞰起步，镜头缓缓向下俯冲，持续靠近地面主体；bird's-eye view descending toward subject
\`\`\`

### 空间 / 收束（29–42）

#### 29 俯拍困局收网

- **镜头**：镜头从上方俯拍并缓慢收构图，让人物显得渺小、受困，空间像一张网一样逐渐收紧
- **适用**：群像围困 / 棋局失利 / 绝境
- **英文术语**：\`top-down tightening frame\`

\`\`\`text
镜头从正上方俯拍并缓慢收紧构图，让人物显得渺小受困，空间像一张网逐渐收拢；top-down shot, frame slowly tightening
\`\`\`

#### 30 仰拍抬气场

- **镜头**：镜头由下向上仰拍主体，可配合轻微推近，让人物压住天空或高墙，突出权势、信念与攻击性
- **适用**：宣言 / 登场 / 反击
- **英文术语**：\`low-angle hero shot\`

\`\`\`text
镜头由下向上仰拍主体，配合轻微推近，让人物压住天空或高墙，突出权势、信念与攻击性；low-angle heroic shot, slight push-in
\`\`\`

#### 31 旋转失衡镜头

- **镜头**：镜头围绕中心轻微或明显旋转，画面出现失衡感，仿佛世界在倾斜，心理波动被可视化
- **适用**：眩晕 / 崩溃 / 信息过载
- **英文术语**：\`dutch roll / camera roll\`

\`\`\`text
镜头围绕画面中心缓慢或明显旋转倾斜，制造世界正在失衡的眩晕感，把心理波动可视化；camera roll / dutch angle rotation
\`\`\`

#### 32 假一镜到底穿场

- **镜头**：镜头顺着动作或遮挡连续穿过多个空间，看起来像一口气拍完，叙事顺滑且沉浸感强
- **适用**：群像调度 / 任务推进 / 长段对白
- **英文术语**：\`fake oner / continuous take\`

\`\`\`text
镜头顺着人物动作或前景遮挡连续穿过多个空间，看起来像一镜到底，叙事顺滑沉浸感强；fake one-take, continuous flowing movement
\`\`\`

#### 33 推近后急停顿

- **镜头**：镜头快速靠近后在距离人物极近的位置猛然停住，短暂停顿让情绪悬在那里，观众会下意识屏住呼吸
- **适用**：表白前 / 威胁前 / 答案将出未出
- **英文术语**：\`fast push-in with hard stop\`

\`\`\`text
镜头快速推近后在极近距离猛然停住，短暂停顿让情绪悬置，制造屏息感；fast push-in then abrupt hard stop on close-up
\`\`\`

#### 34 空镜滑入人物

- **镜头**：镜头先拍环境空镜，再平滑移动让人物走入或被带入画面，先建立氛围，再引出情绪主体
- **适用**：开场 / 转场 / 孤独氛围
- **英文术语**：\`establishing empty frame into subject\`

\`\`\`text
先拍一段无人的环境空镜建立氛围，再平滑移动让人物走入或被带入画面；establishing shot, subject enters frame
\`\`\`

#### 35 雨幕斜推压情绪

- **镜头**：镜头隔着雨丝、玻璃水痕或雾气缓慢斜向推进，主体若隐若现，情绪会显得更冷、更重、更克制
- **适用**：分手 / 回忆 / 雨夜独处
- **英文术语**：\`diagonal push through rain\`

\`\`\`text
镜头隔着雨丝、玻璃水痕或雾气缓慢斜向推进，主体若隐若现，情绪更冷更重更克制；slow diagonal push-in through rain / wet glass
\`\`\`

#### 36 灵体漂浮视角

- **镜头**：镜头如同漂浮在空气中，无规则轻微缓慢晃动，轻盈
- **适用**：灵魂出窍 / 灵体视角 / 梦境漂浮
- **英文术语**：\`floating drift POV, weightless\`

\`\`\`text
镜头如同脱离身体漂浮在空气中，无规则地轻微缓慢晃动，轻盈失重；weightless floating POV, gentle irregular drift
\`\`\`

#### 37 闪回快速推拉

- **镜头**：短时间快速推拉，一推一拉，短促，节奏急促
- **适用**：闪回碎片 / 脑海闪过画面 / 恐慌
- **英文术语**：\`quick push-pull, snap zoom in-out\`

\`\`\`text
在极短时间内完成一推一拉的快速往复，短促急促，模拟闪回碎片的跳脱感；rapid push-pull / snap zoom in-out, staccato
\`\`\`

#### 38 水面倒影联动

- **镜头**：镜头对准水面倒影缓慢平移，倒影和实景联动
- **适用**：水边心事 / 倒影独白 / 虚实难辨
- **英文术语**：\`water reflection pan\`

\`\`\`text
镜头对准水面倒影缓慢平移，倒影与实景同步联动，虚实难辨；slow pan over water reflection, real and mirrored linked
\`\`\`

#### 39 阶梯逐级抬升

- **镜头**：镜头随着台阶逐级向上抬升，一步一停缓慢抬镜
- **适用**：登楼 / 上位 / 步步靠近
- **英文术语**：\`step-by-step crane up\`

\`\`\`text
镜头随人物登阶逐级向上抬升，一步一停，节奏与脚步同步；step-by-step ascending crane, pause on each step
\`\`\`

#### 40 纱帘隔层慢推

- **镜头**：隔着纱帘向前推进，纱帘虚化前景，人物慢慢清晰
- **适用**：朦胧相见 / 隔着隔阂相望
- **英文术语**：\`push through sheer curtain\`

\`\`\`text
隔着纱帘向前缓慢推进，纱帘作为虚化前景，人物由朦胧慢慢变清晰；slow push-in through sheer curtain, foreground bokeh
\`\`\`

#### 41 定点小幅呼吸运镜

- **镜头**：机位固定，镜头极缓慢前后轻微呼吸式伸缩，幅度很小
- **适用**：安静独处 / 安静对视 / 静谧氛围感
- **英文术语**：\`subtle breathing move, static\`

\`\`\`text
机位固定，镜头极缓慢地做前后轻微呼吸式伸缩，幅度极小，几乎察觉不到；subtle breathing camera move, locked-off, minimal
\`\`\`

#### 42 冲击波扩散运镜

- **镜头**：镜头由中心向外扩散式拉开，模拟冲击波扩散轨迹
- **适用**：能力爆发 / 震荡 / 结果展开
- **英文术语**：\`radial shockwave zoom-out\`

\`\`\`text
镜头由画面中心向外做扩散式急速拉开，模拟冲击波向外扩散的轨迹；radial shockwave expansion, outward zoom
\`\`\`

### 光影 / 推进（43–49）

#### 43 柔光晕染慢滑

- **镜头**：镜头顺滑缓慢滑动，画面自带柔光晕染，低对比
- **适用**：甜宠 / 温柔拥抱 / 治愈片段
- **英文术语**：\`soft-glow glide, low contrast\`

\`\`\`text
镜头顺滑缓慢滑动，画面带柔光晕染与低对比，温柔治愈；smooth slow glide, soft glow / halation, low contrast
\`\`\`

#### 44 频闪微震冲击

- **镜头**：镜头微小高频震动，配合频闪质感，震动幅度不大
- **适用**：头痛 / 耳鸣 / 精神冲击 / 能力爆发
- **英文术语**：\`micro shake with strobe\`

\`\`\`text
镜头做小幅高频震动，配合频闪般的明暗跳变，震动幅度不大但冲击感强；high-frequency micro shake, strobe flicker
\`\`\`

#### 45 卷轴横向展开

- **镜头**：镜头横向匀速平移，如同古画卷轴缓缓铺开
- **适用**：古风长卷 / 山河全景 / 故事铺陈
- **英文术语**：\`horizontal scroll pan\`

\`\`\`text
镜头横向匀速平移，如同古画卷轴从右向左缓缓铺开，逐段展现山河全景；horizontal scroll reveal, constant speed
\`\`\`

#### 46 隧道纵深推进

- **镜头**：镜头沿着狭长隧道、长廊直线向前纵深推进，透视不断收拢
- **适用**：走向未知 / 进入秘境 / 通往结局
- **英文术语**：\`forward dolly into tunnel\`

\`\`\`text
镜头沿狭长隧道或长廊直线向前纵深推进，两侧透视不断向中心收拢；forward dolly down corridor, converging perspective
\`\`\`

#### 47 掌心微距推移

- **镜头**：镜头从掌心特写缓慢向外推移，露出握着的东西
- **适用**：摊开信物 / 释放秘密 / 放手
- **英文术语**：\`macro pull-back from palm\`

\`\`\`text
镜头从掌心极近特写缓慢向外推移，随着手指摊开露出握着的信物；macro pull-back from palm as hand opens
\`\`\`

#### 48 侧后方尾随跟拍

- **镜头**：镜头在人物侧后方，保持距离尾随，不超过人物
- **适用**：跟踪 / 暗中护送 / 默默跟随
- **英文术语**：\`rear three-quarter tracking\`

\`\`\`text
镜头始终位于人物侧后方，保持固定距离尾随，不超越人物；rear three-quarter tracking, constant distance
\`\`\`

#### 49 环形收束旋转

- **镜头**：镜头环绕同时慢慢向内收拢，越转越靠近主体
- **适用**：包围圈收紧 / 危险靠近 / 幻境收拢
- **英文术语**：\`spiraling orbit inward\`

\`\`\`text
镜头环绕主体的同时慢慢向内收拢半径，越转越靠近主体；spiraling orbit, radius tightening
\`\`\`

### 后段 / 抉择（50–63）

#### 50 切镜跳剪微动

- **镜头**：短距离小幅跳动式运镜，轻微位移，不是顺滑移动，带跳脱感
- **适用**：回忆碎片 / 破碎记忆 / 精神混乱
- **英文术语**：\`jump-cut micro displacement\`

\`\`\`text
短距离小幅跳动式位移，不做顺滑移动，带明显跳脱与断裂感；small jump-cut camera displacement, no smooth move
\`\`\`

#### 51 逆光轮廓慢环绕

- **镜头**：逆光勾勒人物轮廓，镜头缓慢环绕，只保留金边剪影，弱化面部
- **适用**：告别 / 神圣高光 / 背影氛围感
- **英文术语**：\`backlit slow orbit, rim light\`

\`\`\`text
逆光勾勒人物轮廓，镜头缓慢环绕，只保留金边剪影并弱化面部细节；slow orbit, strong rim light, silhouette
\`\`\`

#### 52 门缝窄缝窥视

- **镜头**：镜头卡在门缝缝隙里，视角狭窄，小幅平移，只能看到局部画面
- **适用**：偷偷听看 / 秘密窥探 / 躲藏视角
- **英文术语**：\`door-crack POV\`

\`\`\`text
镜头固定在门缝窄缝内，视角极狭窄，仅做小幅平移，只能看到局部画面；narrow door-crack POV, limited frame
\`\`\`

#### 53 渐暗收束拉镜

- **镜头**：镜头一边向后拉运，画面同步慢慢变暗，视野收缩
- **适用**：故事落幕 / 角色退场 / 悲剧收尾
- **英文术语**：\`pull-back with fade to dark\`

\`\`\`text
镜头一边缓慢向后拉远，画面同步渐渐变暗、视野收缩，收束落幕；slow dolly-out with gradual fade to dark
\`\`\`

#### 54 同步镜像跟移

- **镜头**：左右分屏双镜头同步移动，虚实对照，动作呼应
- **适用**：平行世界 / 镜像人生 / 对照叙事
- **英文术语**：\`split-screen mirrored tracking\`

\`\`\`text
左右分屏两个镜头同步移动，虚实对照、动作互相呼应；split-screen, two synchronized mirrored camera moves
\`\`\`

#### 55 碎石碎片飘移视角

- **镜头**：镜头跟随漂浮碎片、光点一同缓慢飘荡，随碎片流动
- **适用**：世界崩坏 / 星光幻境 / 灵魂游离
- **英文术语**：\`debris drift POV\`

\`\`\`text
镜头跟随漂浮的碎石与光点一同缓慢飘荡，视线随碎片流动；POV drifting with floating debris and light particles
\`\`\`

#### 56 上坡仰升运镜

- **镜头**：镜头沿斜坡向上抬升，跟随人物向上攀登，越抬越高
- **适用**：攀登 / 逆袭 / 奔赴高处
- **英文术语**：\`uphill ascending tilt\`

\`\`\`text
镜头沿斜坡向上抬升，跟随人物攀登，越抬越高、视野越开阔；ascending crane along slope, following climb
\`\`\`

#### 57 高低落差跳摇

- **镜头**：镜头在高处和低处之间快速切换摇动，高低落差强烈
- **适用**：追逐翻越 / 攀爬 / 紧张逃生
- **英文术语**：\`high-low whip tilt\`

\`\`\`text
镜头在高处与低处之间快速切换摇动，落差强烈、节奏紧张；rapid whip tilt between high and low angle
\`\`\`

#### 58 花瓣裹挟漂移

- **镜头**：镜头跟着落花一同缓慢漂移，被花瓣包裹
- **适用**：落花诀别 / 浪漫幻境 / 花海场景
- **英文术语**：\`petal drift, surrounded by petals\`

\`\`\`text
镜头跟随落花一同缓慢漂移，画面被飞舞花瓣包裹；slow drift following falling petals, petals filling frame
\`\`\`

#### 59 囚笼网格运镜

- **镜头**：铁网、牢笼网格在前，镜头缓慢推进，网格一直压在画面表层
- **适用**：牢笼囚禁 / 束缚 / 逃不出去
- **英文术语**：\`iron-grid foreground push\`

\`\`\`text
铁网或牢笼格栅始终压在画面最前景，镜头缓慢向人物推进，网格不消失；slow push-in with iron bars locked in foreground
\`\`\`

#### 60 耳语贴耳特写

- **镜头**：镜头贴近耳边，极近特写，轻微缓慢平移
- **适用**：低声密谋 / 耳边告白 / 秘密低语
- **英文术语**：\`extreme close-up at ear\`

\`\`\`text
镜头贴近人物耳边做极近特写，仅轻微缓慢平移，强调低语的距离感；extreme close-up near ear, subtle slow drift
\`\`\`

#### 61 晨光扫过横移

- **镜头**：晨光光束扫过画面，镜头横向慢扫，光线流动
- **适用**：清晨苏醒 / 救赎 / 天亮转折
- **英文术语**：\`sunbeam lateral pan\`

\`\`\`text
晨光光束扫过画面，镜头随之横向慢扫，光线在画面里流动；slow lateral pan following moving sunbeams
\`\`\`

#### 62 残影拖曳慢移

- **镜头**：镜头低速移动，画面带轻微残影拖影，延迟感
- **适用**：时间变慢 / 异能 / 迟缓空间
- **英文术语**：\`slow move with motion trails\`

\`\`\`text
镜头低速移动，画面保留轻微残影拖曳，产生时间延迟感；slow camera move with subtle motion trails / ghosting
\`\`\`

#### 63 三岔路口分摇

- **镜头**：镜头依次摇向三个不同方向的岔路，分别停顿
- **适用**：选择 / 抉择 / 命运分支
- **英文术语**：\`three-way pan with pauses\`

\`\`\`text
镜头依次摇向三个不同方向的岔路，每个方向短暂停顿，呈现抉择；pan across three diverging paths, pause on each
\`\`\`

## 二、体系 A · 网格总览 1–30（全量）

- **01 缓推锁定情绪** — 缓推接近，锁定表情放大情绪（slow push-in on expression）
- **02 突拉远留白** — 突然拉远，留白制造失落震撼感（sudden pull-back with negative space）
- **03 侧向平移伴行** — 平行移动，伴随人物展现场景（lateral tracking alongside subject）
- **04 环境慢旋氛围感** — 环境旋转，光影流动双倍氛围感（slow environmental rotation）
- **05 低角度仰拍拾势** — 低角仰拍，慢推拉起大气势（low-angle rise）
- **06 高角度俯拍俯瞰** — 高角俯拍，凸显渺小与宿命（high-angle overhead）
- **07 急推跟追冲击** — 快速跟镜跟拍，抖动冲击感强（fast tracking with shake）
- **08 微抖手持纪实感** — 轻微手持抖动，纪实真实感（subtle handheld, documentary）
- **09 垂直升降起落** — 垂直升降，展示全貌或心境（vertical crane up/down）
- **10 前景滑过遮挡** — 前景滑过遮挡，时隐时现（foreground wipe / occlusion）
- **11 焦点跳转切细节** — 焦点切换局部，暗示伏笔线索（focus jump to detail）
- **12 慢摇扫景铺氛围** — 水平慢摇扫，铺陈环境氛围（slow horizontal pan, establishing）
- **13 推镜入回忆** — 慢推近人眼，沉入回忆（slow push-in into eyes, memory）
- **14 拉镜出梦境** — 缓慢拉出，打破幻境（slow pull-out from dream）
- **15 斜向滑动破碎感** — 斜向滑动，镜框失衡不安（diagonal slide, unbalanced）
- **16 锁定特写纹丝不动** — 机位固定，特写靠表情承载（locked-off static close-up）
- **17 跟拍过肩视角** — 过肩跟随，视角与主角一致（over-the-shoulder follow）
- **18 回旋快转眩晕感** — 快速旋转，眩晕失衡感（fast spin / vertigo）
- **19 贴地低移偷窥** — 贴地平移，危险逼近感（ground-level low tracking）
- **20 折摇往复摇镜** — 来回摇镜，表现犹豫纠缠（back-and-forth pan）
- **21 爆炸式急推冲击** — 快速急推，压迫冲击定格（explosive snap push-in）
- **22 分层景深穿梭** — 穿透多层前景，落到人物（multi-layer depth traversal）
- **23 镜面镜像运镜** — 对镜镜面，虚实交织同框（mirror / dual-image frame）
- **24 圆弧弧形慢推** — 圆周轨迹，温柔靠近（gentle arc push-in）
- **25 定格后缓慢横移** — 先定格，后微微漂移（freeze then slow lateral drift）
- **26 反向倒退跟拍** — 向后倒退，人物向画走来（backwards dolly as subject approaches）
- **27 百叶窗条隔视** — 透过栅格，光影条纹流动（view through blinds / slats）
- **28 水下缓移柔化** — 水下缓移，光影柔化弥散（underwater slow drift, soft light）
- **29 急速横甩转场** — 急速横甩，模糊转场（fast whip pan transition）
- **30 由局部扩至全景** — 由局部拉远，展开全貌（detail to wide reveal）

### A 体系 · 30 条可复制提示词

\`\`\`text
01 缓推锁定情绪：缓推接近，锁定表情放大情绪；slow push-in on expression
02 突拉远留白：突然拉远，留白制造失落震撼感；sudden pull-back with negative space
03 侧向平移伴行：平行移动，伴随人物展现场景；lateral tracking alongside subject
04 环境慢旋氛围感：环境旋转，光影流动双倍氛围感；slow environmental rotation
05 低角度仰拍拾势：低角仰拍，慢推拉起大气势；low-angle rise
06 高角度俯拍俯瞰：高角俯拍，凸显渺小与宿命；high-angle overhead
07 急推跟追冲击：快速跟镜跟拍，抖动冲击感强；fast tracking with shake
08 微抖手持纪实感：轻微手持抖动，纪实真实感；subtle handheld, documentary
09 垂直升降起落：垂直升降，展示全貌或心境；vertical crane up/down
10 前景滑过遮挡：前景滑过遮挡，时隐时现；foreground wipe / occlusion
11 焦点跳转切细节：焦点切换局部，暗示伏笔线索；focus jump to detail
12 慢摇扫景铺氛围：水平慢摇扫，铺陈环境氛围；slow horizontal pan, establishing
13 推镜入回忆：慢推近人眼，沉入回忆；slow push-in into eyes, memory
14 拉镜出梦境：缓慢拉出，打破幻境；slow pull-out from dream
15 斜向滑动破碎感：斜向滑动，镜框失衡不安；diagonal slide, unbalanced
16 锁定特写纹丝不动：机位固定，特写靠表情承载；locked-off static close-up
17 跟拍过肩视角：过肩跟随，视角与主角一致；over-the-shoulder follow
18 回旋快转眩晕感：快速旋转，眩晕失衡感；fast spin / vertigo
19 贴地低移偷窥：贴地平移，危险逼近感；ground-level low tracking
20 折摇往复摇镜：来回摇镜，表现犹豫纠缠；back-and-forth pan
21 爆炸式急推冲击：快速急推，压迫冲击定格；explosive snap push-in
22 分层景深穿梭：穿透多层前景，落到人物；multi-layer depth traversal
23 镜面镜像运镜：对镜镜面，虚实交织同框；mirror / dual-image frame
24 圆弧弧形慢推：圆周轨迹，温柔靠近；gentle arc push-in
25 定格后缓慢横移：先定格，后微微漂移；freeze then slow lateral drift
26 反向倒退跟拍：向后倒退，人物向画走来；backwards dolly as subject approaches
27 百叶窗条隔视：透过栅格，光影条纹流动；view through blinds / slats
28 水下缓移柔化：水下缓移，光影柔化弥散；underwater slow drift, soft light
29 急速横甩转场：急速横甩，模糊转场；fast whip pan transition
30 由局部扩至全景：由局部拉远，展开全貌；detail to wide reveal
\`\`\`

## 三、按场景反查索引

- **隐忍** → B1　｜　**告白前夕** → B1　｜　**真相揭晓** → B1
- **失恋** → B2　｜　**反转** → B2　｜　**结局收束** → B2
- **赶路** → B3　｜　**追查** → B3　｜　**城市穿行** → B3
- **暧昧** → B4　｜　**重逢** → B4　｜　**试探** → B4、B14
- **质问** → B5　｜　**威胁** → B5　｜　**对峙** → B5、B22
- **奔跑** → B6　｜　**追逐** → B6　｜　**破门而入** → B6
- **悬疑开场** → B7　｜　**发现异常** → B7　｜　**密室探索** → B7
- **冷感叙事** → B8　｜　**角色出场** → B8　｜　**离别** → B8
- **围捕** → B9　｜　**压制** → B9　｜　**灾难来临** → B9
- **主角觉醒** → B10　｜　**反派登场** → B10　｜　**逆袭瞬间** → B10
- **监视** → B11　｜　**暗恋观察** → B11　｜　**秘密交易** → B11
- **跟踪** → B12、B48　｜　**都市压抑** → B12　｜　**情绪对峙** → B12
- **争吵** → B13　｜　**崩溃** → B13、B31　｜　**激烈辩驳** → B13
- **谈判** → B14　｜　**告白** → B14　｜　**落泪** → B15
- **回头** → B15　｜　**拔刀** → B15　｜　**拥抱** → B15
- **爆点衔接** → B16　｜　**时空切换** → B16　｜　**情节跳转** → B16
- **发现尸体** → B17　｜　**揭露身份** → B17　｜　**暗线曝光** → B17
- **开场场景** → B18　｜　**世界观交代** → B18　｜　**命运铺陈** → B18
- **自我审视** → B19　｜　**身份反差** → B19　｜　**悬疑揭露** → B19
- **角色亮相** → B20　｜　**暗示线索** → B20　｜　**情绪转折** → B20
- **反转揭晓** → B21　｜　**陷阱曝光** → B21　｜　**秘密被看见** → B21
- **敌人逼近** → B22　｜　**无声威胁** → B22　｜　**投掷** → B23
- **传信** → B23　｜　**暗器** → B23　｜　**花瓣飞舞** → B23
- **对话拉扯** → B24　｜　**两人对峙** → B24　｜　**互相凝望** → B24
- **迷雾寻人** → B25　｜　**幻境出场** → B25　｜　**仙气登场** → B25
- **困在循环** → B26　｜　**内心摇摆** → B26　｜　**审讯压迫** → B26
- **眼泪滑落** → B27　｜　**伤口特写** → B27　｜　**信物纹理** → B27
- **奔赴战场** → B28　｜　**降临** → B28　｜　**危机俯冲** → B28
- **群像围困** → B29　｜　**棋局失利** → B29　｜　**绝境** → B29
- **宣言** → B30　｜　**登场** → B30　｜　**反击** → B30
- **眩晕** → B31　｜　**信息过载** → B31　｜　**群像调度** → B32
- **任务推进** → B32　｜　**长段对白** → B32　｜　**表白前** → B33
- **威胁前** → B33　｜　**答案将出未出** → B33　｜　**开场** → B34
- **转场** → B34　｜　**孤独氛围** → B34　｜　**分手** → B35
- **回忆** → B35　｜　**雨夜独处** → B35　｜　**灵魂出窍** → B36
- **灵体视角** → B36　｜　**梦境漂浮** → B36　｜　**闪回碎片** → B37
- **脑海闪过画面** → B37　｜　**恐慌** → B37　｜　**水边心事** → B38
- **倒影独白** → B38　｜　**虚实难辨** → B38　｜　**登楼** → B39
- **上位** → B39　｜　**步步靠近** → B39　｜　**朦胧相见** → B40
- **隔着隔阂相望** → B40　｜　**安静独处** → B41　｜　**安静对视** → B41
- **静谧氛围感** → B41　｜　**能力爆发** → B42、B44　｜　**震荡** → B42
- **结果展开** → B42　｜　**甜宠** → B43　｜　**温柔拥抱** → B43
- **治愈片段** → B43　｜　**头痛** → B44　｜　**耳鸣** → B44
- **精神冲击** → B44　｜　**古风长卷** → B45　｜　**山河全景** → B45
- **故事铺陈** → B45　｜　**走向未知** → B46　｜　**进入秘境** → B46
- **通往结局** → B46　｜　**摊开信物** → B47　｜　**释放秘密** → B47
- **放手** → B47　｜　**暗中护送** → B48　｜　**默默跟随** → B48
- **包围圈收紧** → B49　｜　**危险靠近** → B49　｜　**幻境收拢** → B49
- **回忆碎片** → B50　｜　**破碎记忆** → B50　｜　**精神混乱** → B50
- **告别** → B51　｜　**神圣高光** → B51　｜　**背影氛围感** → B51
- **偷偷听看** → B52　｜　**秘密窥探** → B52　｜　**躲藏视角** → B52
- **故事落幕** → B53　｜　**角色退场** → B53　｜　**悲剧收尾** → B53
- **平行世界** → B54　｜　**镜像人生** → B54　｜　**对照叙事** → B54
- **世界崩坏** → B55　｜　**星光幻境** → B55　｜　**灵魂游离** → B55
- **攀登** → B56　｜　**逆袭** → B56　｜　**奔赴高处** → B56
- **追逐翻越** → B57　｜　**攀爬** → B57　｜　**紧张逃生** → B57
- **落花诀别** → B58　｜　**浪漫幻境** → B58　｜　**花海场景** → B58
- **牢笼囚禁** → B59　｜　**束缚** → B59　｜　**逃不出去** → B59
- **低声密谋** → B60　｜　**耳边告白** → B60　｜　**秘密低语** → B60
- **清晨苏醒** → B61　｜　**救赎** → B61　｜　**天亮转折** → B61
- **时间变慢** → B62　｜　**异能** → B62　｜　**迟缓空间** → B62
- **选择** → B63　｜　**抉择** → B63　｜　**命运分支** → B63

## 相关

归入「AI 内容生产」知识线 —— 与 kb/ 里的 AI 婚礼微电影（LibTV）、AI3D-Tripo 图生3D、Forma 建模引擎并列。本表是「镜头语言」层，其余是「生成工具 / 引擎」层。`,feishuUrl:"https://my.feishu.cn/docx/QoVSdvC1rovchkxCsjicgg60n7f"},{id:"fs-A3vndYi2sodbGdxgf6kcaV5xnbq",category:"tech",title:"Forma · Agent 专用的 3D 建模引擎",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 用纯 Rust 从零写的 headless 3D 多面体建模引擎，专为 AI Agent 设计：砍掉 Blender 的 GUI 和 `bpy` 脚本，换成声明式管道语言 + MCP Server，体积 \\~1.…",body:`## 一句话

用纯 Rust 从零写的 headless 3D 多面体建模引擎，专为 AI Agent 设计：砍掉 Blender 的 GUI 和 \`bpy\` 脚本，换成声明式管道语言 + MCP Server，体积 \\~1.7MB（WASM \\~0.8MB），让 Agent 在毫秒级、极低 Token 预算下批量生成 3D 模型。

- 来源：公众号「开源星探」《Agent 专用的 3D 建模引擎！开源不到 24 小时就斩获 3.2K Star！》，2026-12-04 07:36，湖北
- 原文：https://mp.weixin.qq.com/s/XbAisrdC12hm3Y0E0X6Qhg
- GitHub：https://github.com/wrong-nebula/forma （已核实存在，仓库自称 "A 1.2 MB pure-Rust rewrite of headless Blender built for AI agents"）
- npm：\`forma-3d\` v0.4.4，6 小时前发布（已核实存在）；License GPL-3.0-or-later

## 它解决的问题

常规做法是用 MCP 让 Agent 写 Python 调 Blender \`bpy\`：

- Blender 冷启动 1.3s、进程 223MB、安装包 953MB，每次生成都要拉起来，光启动就烧 Token
- 顶点索引、坐标系、布尔拓扑、非流形网格……Agent 很容易写炸
- 一个简单法兰盘的 bpy 代码动辄上千 Token，大部分是脚手架，描述几何的核心逻辑只占零头

**根因：Blender 是给人做的**。鼠标、弹窗、快捷键这些对人友好的设计，对 Agent 全是噪声。

## 关键数字（官方 README / 公众号口径略有出入，以下取保守值）

| 指标 | headless Blender 5.3 | Forma | 提升 |
|-|-|-|-|
| 冷启动 eval + GLB 导出 | 1306.8 ms | 15.3–16.9 ms | \\~77–89× |
| 原生体积 | 953 MB | \\~1.7 MB（WASM \\~0.8 MB） | \\~530–560× |
| 峰值内存 | 223 MB | 6 MB(mac) / 14 MB(Linux) | 16–36× |
| 12 模型平均完成 Token | 294,661 | 84,551 | 3.49×（最高 15.5×） |
| 通过率（12 模型 / 9 实验室） | 79.1% | 95.5%–100% | +16.4pp |
| MCP Schema 预算 | — | 723–900 tokens（4 工具） | 严格控额 |

> 注：冷启动 15.3ms / 16.9ms、体积 530× / 560×、Schema 723 / 900 tokens 在 GitHub README、npm、公众号三处口径不一致，属同一项目的不同版本测量，别当成精确基准。

## 五个亮点

1. **1.7MB 干掉 953MB**：6 个 crate 的单一 Rust workspace，能跑在边缘节点、Serverless Lambda、浏览器里，不用预装 Blender、不用等冷启动。
2. **Forma-Pipe 声明式 DSL**：管道符串联操作 + 语义选择器（\`top\` / \`top_rim\` / \`vertical\` / \`outer_rim\`），Agent 不用算顶点索引。法兰盘就几行：

   \`\`\`
   flange = box(4, 2, 0.4)
     | cut(cyl(0.5, 1))
     | cut(cyl(0.25, 1), at=[(-1.4,-0.5,0), (1.4,0.5,0)])
   \`\`\`
3. **MCP 原生**：只暴露 4 个工具 \`eval\` / \`inspect\` / \`tx\` / \`export\`，Schema 严格控在 <900 Token，还提供 \`SKILL.md\`、\`llms.txt\`、\`AGENTS.md\`、GBNF 约束解码语法。
4. **零 GPU 四视角渲染**：纯 Rust Studio 渲染器，\\~3–4ms 出前/右/上/等轴测 PNG，带 SSAO-lite + 轮廓线，不用调 Blender 渲染参数。
5. **工程图直接出 SVG**：\`forma draw\` 生成 1200×900 带尺寸标注矢量蓝图，瞄准完整工程链路（不只是 3D 几何）。

## 功能与格式

- 几何：布尔并/差/交、倒角、抽壳、螺纹、扫掠、放样、线性/圆形阵列、3D 文字
- 空间查询：\`clearance(a,b)\` 间隙、\`section(part,z)\` 切截面、欧拉亏格诊断、\`lint\` 工艺检查 + 装配接触图
- 表面：Catmull-Clark 细分、PBR 材质、QEM 网格简化
- 导入 GLB/OBJ/STL；导出 GLB(PBR+UV)、STEP(ISO 10303-21)、3MF、STL、OBJ、SVG、PNG，可选 \`.blend\` 桥接
- 单位 mm/in，\`.3mf\`/\`.step\` 保留单位，\`.glb\` 自动换算到米
- **事务式快照**：每步可存 checkpoint，出错随时回滚 —— 对 Agent 特别关键，不用从头重跑

## 三种上手方式

\`\`\`bash
# 1) 零安装（推荐）：一条命令同时产出 GLB + 四视角 PNG + SVG 蓝图
npx -y forma-3d eval --strict --out flange.glb --render flange.png --draw flange.svg <<'EOF'
flange = box(4, 2, 0.4)
  | mat("brushed_steel", color=(0.55, 0.68, 0.85), metallic=0.9, roughness=0.25)
  | cut(cyl(0.5, 1))
  | cut(cyl(0.25, 1), at=[(-1.4,-0.5,0), (-1.4,0.5,0), (1.4,-0.5,0), (1.4,0.5,0)])
EOF

# 2) 编译原生二进制（~1.7MB 静态，无外部依赖）
git clone https://github.com/wrong-nebula/forma.git && cd forma && cargo build --release

# 3) npm / WASM 嵌入（Cloudflare Workers、Vercel Edge、浏览器）
npm install forma-3d
\`\`\`

MCP 接入（Claude Code / Cursor / Codex 加一段即可）：

\`\`\`json
{ "mcpServers": { "forma": { "command": "npx",
  "args": ["-y", "-p", "forma-3d", "forma-3d-mcp"] } } }
\`\`\`

## 真正的洞见（这篇值钱的地方）

**「Agent-first」不是加个 API，而是把给人看的东西全砍掉。** UI、菜单、快捷键、鼠标反馈，对 Agent 都是负担；Forma 只留 Agent 需要的能力，用声明式语言保证确定性输出、严格控制工具 Schema 的 Token 预算、用事务快照兜底错误。当 AI 高频批量生成 3D 成为常态，工具的 Token 效率和确定性会直接决定 Agent 能不能规模化。

另一个值得记的：官方把 \`SKILL.md\` / \`llms.txt\` / \`AGENTS.md\` / GBNF 语法当一等公民交付 —— 项目本身就是按「被 Agent 消费」来设计的，这个思路可以抄到任何工具型项目。

## 适用场景

让 Agent 批量生成零件/模型、边缘或 Serverless 环境跑 3D、CAD 工程链路出图、替代 headless Blender 降低 Token 成本；研究「Agent 友好工具」该怎么设计。

## 相关

归入「AI 工具 / 3D 生成」知识线——和 kb/ 里的 AI3D-Tripo 图生3D、Blueprint-Skill 草图变3D房子、CasaSerra 滚动平面图变3D、Inkworks 机械原理图并列；Forma 更偏「底层引擎 + Agent 接口」，其余偏「上手工具 / 交互 demo」。`,feishuUrl:"https://my.feishu.cn/docx/A3vndYi2sodbGdxgf6kcaV5xnbq"},{id:"fs-LqredUaiFoIiFWxfI1fciOqBnIe",category:"tech",title:"今年爆火的五大 Agent Skill · 工具卡片",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 「AI 探索者知白」盘点的 5 个 GitHub 高热 Skill，覆盖 Skill 生态的完整链路：**找（find-skills）→ 造（skill-creator）→ 审（security-audit）→ …",body:`## 一句话

「AI 探索者知白」盘点的 5 个 GitHub 高热 Skill，覆盖 Skill 生态的完整链路：**找（find-skills）→ 造（skill-creator）→ 审（security-audit）→ 想清楚（grill-me）→ 去 AI 味（humanizer）**。文章观点是「99% 的问题别人已经解决过了，别从零造轮子」，剩下 1% 才需要自己严谨地造。

- 来源：公众号「AI探索者知白」《今年爆火的五大SKill》，原创 知白，2026-12-04 08:22，浙江
- 原文：https://mp.weixin.qq.com/s/NgbnEILPDMfXONbYpIn8KA
- 正文有完整可复制文字（不像 88 个运镜那篇以长图为主），5 个仓库**全部已独立核实存在**，口径见下表

## Star 数核验（GitHub API 实测 2026-12-04，文章数字基本属实）

| Skill | 仓库 | 文章口径 | 实测 | 判定 |
|-|-|-|-|-|
| find-skills | \`vercel-labs/skills\` | 41.5K | **42,223** | ✅ 对得上 |
| skill-creator | \`anthropics/skills\` | 203K | **204,055** | ✅ 对得上 |
| security-audit | \`cloudflare/security-audit-skill\` | 未给 | **82,062** | 文章漏了，实际很高 |
| grill-me | \`mattpocock/skills\` | 33.7万 | **338,633** | ✅ 对得上 |
| humanizer | \`blader/humanizer\` | 75.9K | **76,733** | ✅ 对得上 |

> 和上一篇 Forma 不同：那篇三处数字互相打架，这篇 4 个给了数字的**全对**，作者是照着仓库真实数据写的，可信。注意口径是「整个仓库的 star」而非单个 skill——skill-creator / grill-me 都只是大仓库里的一个目录，别误以为是单个 skill 的热度。

## 五个逐一拆解

### 1. find-skills · 找现成的

- 仓库 \`vercel-labs/skills\`（"The open agent skills tool - npx skills"，MIT），内含 \`skills/find-skills\` 目录
- 用途：不自己造轮子，让 Agent 去搜已有成熟方案。底层搜的是 [skills.sh](https://skills.sh) 公开聚合注册表，覆盖 GitHub 仓库 + 已接入的第三方站点注册表（火山引擎、魔搭、飞书官方等）
- **限制**：没向 skills.sh 注册的 skill 搜不到
- 真实命令（比文章里「跟 AI 说一句话」更可靠）：

  \`\`\`bash
  npx skills find          # 浏览可用 skills
  npx skills add  --skill    # 安装
  \`\`\`
- 文章给的安装话术：\`安装该SKill：github.com/vercel-labs/skills\`

### 2. skill-creator · 严谨地造

- 仓库 \`anthropics/skills\`（Anthropic 官方，204K star，Apache 2.0 部分），路径 \`skills/skill-creator\`；仓库是 Claude Skills 的示范集，另有 \`spec/\`（Agent Skills 规范）、\`template/\`
- 核心区别（文章用「大厨做拿手菜 vs 开餐厅」打比方，很贴切）：直接让 AI 写 \`SKILL.md\` 就交货；skill-creator 是**带评测的迭代流程**

  - 先盘问：干啥用、用户会怎么说、啥时候不该触发、输出长啥样
  - 出 2\\~3 道真题（模拟真人措辞），每道跑两遍（带 skill / 不带）对比强弱
  - 记数据：通过率、耗时、token，用数字说话
  - 生成网页让你逐条吐槽 → 按吐槽改 → 再跑一轮
  - 触发优化：造 20 句真实话术（一半该触发一半不该），跑 5 轮挑最准的 description，还用没见过的话验证防死记硬背
- **代价**：流程重、费时间费 token。只在「skill 要反复用、必须靠谱」时才值；随手做个简单 skill 是杀鸡用牛刀
- 注：本工作区 \`workbuddy-builtin\` 里就内置了同名的 \`skill-creator\`，可直接调用

### 3. security-audit · 审代码

- 仓库 \`cloudflare/security-audit-skill\`（MIT），源自 Cloudflare 的漏洞发现 harness，是单仓库起点版
- 六阶段流程：侦察（架构/信任边界 → \`architecture.md\` + \`coverage-ledger.json\`）→ 覆盖导向狩猎 → 候选验证 → 结构化输出（\`findings.json\` 分 \`confirmed\`/\`needs_validation\`/\`rejected\`，过 \`report-schema.json\`）→ 独立记录复核 → 目标中立报告（\`REPORT.md\` 等）
- 文章点出的 4 个设计，和 README 完全对得上：

  - **对抗性验证**：找漏洞的和验漏洞的**不是同一个 agent**（最值钱的设计，避免自圆其说）
  - **只认真实边界破坏**：防御层 A 已挡住，缺 B 只算加固建议，不算漏洞
  - **严重性必须有影响**：影响 × 可能性，不是「偏离检查清单」就报警
  - **不确定就写 \`needs_validation\`**，不硬凑 \`confirmed\`
- 安装：\`npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit\`（加 \`--global\` 为用户级）
- 使用：在目标代码库里说 \`security audit this codebase\` 即自动触发
- 要求：支持工具调用 + 并行子 agent 的模型、Node.js（零依赖校验器）、**OS 级沙箱**（禁外网、资源限制、只允许写指定 scratch 路径），否则流程把结论留成 \`needs_validation\` 而不执行目标代码

### 4. grill-me · 逼你想清楚

- 仓库 \`mattpocock/skills\`（"Skills for Real Engineers. Straight from my .agents directory."），路径 \`skills/productivity/grill-me\`；作者 Matt Pocock 是 TypeScript 布道者，现转 AI 工程教育
- 用途：写方案前连环追问，逼自己把所有隐含假设想清楚，而不是「差不多就开干」
- 设计：需要看代码库/查文件时**派子 Agent 去查**，只有需要拍板时才让人决策
- 作者观点（值得记）：AI 让代码生成变快，但模块设计、类型、测试这些基本功**不是变弱而是更重要**——因为现在你的活是约束 Agent、给清晰上下文，而不是自己敲每一行

### 5. humanizer · 去 AI 味

- 仓库 \`blader/humanizer\`（MIT），基于维基百科 [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)，适用于 Claude Code / Codex / 任何支持 skills 的 agent
- 不是「说一句更人性化」那种泛泛指令，而是**查 26 个具体模式**，前 5 个一见就改：

  1. Not X but Y（"这不只是 X，而是 Y"）
  2. 单行金句收尾（"Let that sink in"）
  3. 听着深刻实则空的格言（"归根结底，真正重要的是…"）
  4. 铺垫式开场（"说实话？""难点在于…"）
  5. 对空气反驳（"我并不是说 X，但是…"）

  - 另外 21 个按 A\\~F 分组：机械三段式 / 破折号滥用 / AI 高频词（delve、landscape、testament）/ 加粗装饰 / 装饰性标题 / chatbot 残留（"好问题！希望对你有帮助"）/ 复述读者已知的东西
- **亮点**：\`Match your voice\` —— 附 2\\~3 段自己写的文字当样本，它会照你的节奏、用词、标点甚至破折号习惯来改
- 盲测 16/16 评委更偏好改写版；但作者明说**目标是给人读，不是骗过 AI 检测器**，检测器仍会把大部分输出标成 AI
- 安装：\`npx skills add blader/humanizer --global --agent claude-code\`（或 \`--agent '*'\` 装到所有支持的 agent）

## 真正的洞见

这 5 个不是并列的「好工具」，而是**一条 Skill 工程化的成熟链路**，反映的共同趋势：Skill 正在从「写个 SKILL.md」变成「有规范（spec）、有评测（skill-creator）、有注册表（skills.sh）、有质量门禁（security-audit）」的工程对象。

两个反复出现的设计思想，可以抄到任何 Agent 工作流：

- **对抗性 / 分离验证**：找问题的人和验问题的人分开（security-audit），带 skill / 不带 skill 跑 A/B（skill-creator）——用「不信任自己第一轮输出」换可靠性
- **把隐性判断显式化**：grill-me 逼出隐含假设、humanizer 把「AI 味」拆成 26 条可检查的模式——凡是「感觉不对但说不清」的东西，拆成清单就能交给 Agent 执行

## 跟手头的关系（判断）

- **humanizer 最直接可用**：你的小红书读书笔记、公众号心理情感稿都在跟「AI 味」较劲，它那 26 条模式和 voice match 比泛泛说「写得像人」靠谱得多，值得装来试
- **skill-creator 本机已有**：workbuddy-builtin 里就内置了，要做「反复用、必须靠谱」的 skill（比如你的爆款 SOP 流水线）时再走它那套重流程，别拿它做一次性小 skill
- **find-skills / security-audit 有前提**：前者只搜 skills.sh 注册过的，后者要 OS 级沙箱 + 并行子 agent，小程序/网页要对外开放时再用
- 文章里那句「99% 的问题别人遇到过」和你「别重复造轮子、踩坑要落 kb」的取向一致

## 相关

归入「AI 工具 / Agent Skill」知识线——和 kb/ 里的 \`Inkworks-Skill\`、\`Forma\`（自带 SKILL.md/llms.txt 按「被 Agent 消费」设计）、\`Skyvern\` 并列；本篇偏「Skill 生态与工程化方法」，不针对单一任务。`,feishuUrl:"https://my.feishu.cn/docx/LqredUaiFoIiFWxfI1fciOqBnIe"},{id:"fs-AZmGdkvSXoE7srx3mxhcuMa2nBd",category:"tech",title:"WorkBuddy + 剪映 · 自动化视频流水线（工具卡片）",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"一句话 把公众号文章丢给 WorkBuddy，两个社区 Skill 接力跑「文章 → 口播稿 → 可编辑剪映草稿」，最后人工在剪映里导出成片。文章后半段又盘了三套 Skill 清单（口播视频、短剧生产、设计创意提示词），…",body:`## 一句话

把公众号文章丢给 WorkBuddy，两个社区 Skill 接力跑「文章 → 口播稿 → 可编辑剪映草稿」，最后人工在剪映里导出成片。文章后半段又盘了三套 Skill 清单（口播视频、短剧生产、设计创意提示词），本质是一份 WorkBuddy 视频工作流地图。

- 来源：公众号「AI产品经理智能体技能」《Workbuddy+剪映搭出自动化流水线，爽爆！》，2026-12-02，广东
- 原文：https://mp.weixin.qq.com/s/02BiweNfqS8rNE3Ey8qnkg
- 形态：**微信图片消息**（\`#js_image_content\`），正文只有 384 字开头钩子，主体是 11 张 1242×1656 信息长图。页面 \`cdn_url\` 有 24 条，去重后 11 个内容页（同一图两个压缩版本，封面 4 个版本），已全部下载到 \`_wxcf_*.jpg\` 并逐张识别。
- 注意：标题和开头的「自己剪 2 小时 vs WorkBuddy 40 分钟」只是引子，正文其实是工具教程 + Skill 清单，**不是**那次对比实验的记录。

## 两个核心 Skill

**wechat-article-remotion**（安装指令里叫 \`gzh2video\` 技能，展示名「公众号文章转视频」）

- 能力：接收结构化分镜脚本 → 自动拉起 Remotion 项目 → 调 \`edge-tts\` 生成中文配音 → 自动字幕、卡片动画、9:16 竖屏 → 本地渲染 MP4
- 短板：**没有网页抓取能力，无法直接解析公众号 URL**（所以要先人工/其它途径把文章内容喂进去）
- 适用：已有结构化分镜脚本，需要竖屏、自动字幕、卡片动画、本地渲染 MP4

**jianying-editor**（展示名「剪映自动化剪辑 API」）

- 能力：把分镜变成**可二次编辑**的剪映草稿，AI 匹配素材、编排视频轨道，生成配音/字幕，产出 \`.draft\` 工程文件
- 短板：AI 匹配的素材大概率需要人工二次替换、微调，生成后务必预览一遍；\`.draft\` 只能用电脑端剪映打开，手机剪映不支持
- 适用：要在剪映里二次编辑、需要素材匹配与轨道编排

**协作链**：公众号文章 → 结构化分镜 → 配音+字幕 → 剪映草稿 → 成片 MP4。前者负责前半段（文章→分镜→配音/字幕/竖屏→本地渲染），后者负责把分镜变成可编辑草稿。

## 全流程 7 步（封面口径）

1. 安装两个核心技能
2. 开启技能面板
3. 公众号文章转口播稿
4. 生成 draft 草稿
5. 剪映导出成片
6. 分镜表盯死七字段
7. 提示词怎么写才出片

> 第 6、7 步在正文里对应「分镜：导演的活」和「设计创意模式」两节，不是主线的后续操作，更像附赠的方法论。

## 实操步骤逐页

**第 1–2 步 · 安装与开启**

- 在 WorkBuddy 里输入安装指令，等安全审查通过后完成安装：\`gzh2video\` → \`wechat-article-remotion\`（展示名「公众号文章转视频」）、\`jianying-editor\`（展示名「剪映自动化剪辑 API」）
- 在当前对话的技能面板**只勾选本次要用的两个**，其他技能全部关掉，避免干扰
- 安装结果自检 4 条：技能名显示正常 / 展示名正确 / 均通过安全审计且状态「已安装」 / 面板两个开关都已打开且无其他技能干扰
- ⚠️ 技能面板里找不到技能 → 先确认安装时安全审查是否点了「确认授权」；**首次安装第三方社区技能必须手动授权**

**第 3–4 步 · 口播稿 → draft 草稿**

- 第 3 步提示词要点：「一句一行 + 资讯干货风格 + 40\\~60 秒」，同时做违禁词校验。调用 \`gzh2video\`、\`wechat-article-remotion\` 提取公众号文章内容，改写成口播稿。作者单次运行日志：已完成 10m54s，文章抓到、拆完、改写成口播稿、违禁词校验也跑完
- 第 4 步：把 \`koubo_clean.txt\` 交给 \`jianying-editor\`，自动生成配音、字幕、匹配画面素材、编排视频轨道，输出电脑剪映可打开的 \`.draft\`。作者单次日志：已完成 29m，剪映草稿列表里能看到「AI趋势…」
- 两步产出对比：

  - 第 3 步：\`koubo_clean.txt\`（一句一行干净口播文案，可直接喂 TTS）、\`banned_word_report.json\`（违禁词校验报告）
  - 第 4 步：\`.draft\` 剪映工程文件（配音、字幕、素材轨道已排好，电脑端剪映打开即可导出；手机剪映不支持导入）

**第 5 步 · 打开电脑端剪映导出成片**，四个坑

1. 必须电脑客户端，**微信小程序 WorkBuddy 无法运行剪映本地技能**
2. 技能是第三方社区开源技能，首次安装会做安全审查，需要确认授权
3. 剪映草稿只能在电脑剪映打开，手机无法导入 \`.draft\`
4. 素材匹配是 AI 自动检索，部分画面可能不合预期，**一定要人工复核**

导出前最后核对：字幕轨道与口播对齐 / 素材画面人工复核过 / 配音音量正常 / 时间线无空白段。然后剪映右上角「导出」，选分辨率与帧率，等渲染出 MP4。

**最终案例 · 成果交付**

- 交付文件：\`koubo_clean.txt\`（最终口播稿）、\`banned_word_report.json\`（违禁词校验报告）、\`work/source/article.txt\`（原文全文，另有 \`.html\` 原始页与 42 张地图集 \`meta.json\`）
- 视频文件：剪映 \`.draft\` 工程，配音、字幕、素材轨道已排好
- 两条后续路线：A「TTS 配音 + 时间轴草稿」（口播稿一句一行直接喂 TTS，生成配音后按句排时间轴配字幕）；B「jianying-editor 草稿」（自动匹配素材、编排轨道，输出 \`.draft\` 用电脑剪映打开导出）
- 原文自曝一个坑：那个格式的 \`templates/\` 目录是空的（审计时发现的），要真出视频得先补模板，或者干脆走 jianying-editor 草稿路线

**③ 分镜：导演的活**

- 剧本回答「发生什么」，分镜回答「观众怎么看见这件事」。同一句台词，特写还是全景，感受完全两样
- 分镜表**盯死七个字段**：景别 / 机位 / 运镜 / 时长 / 起点动作 / 终点状态 / 声音。缺一个，到生成环节就变成猜谜
- 可直接复制的提示词：「根据第 1 集剧本和视觉设定完成正式分镜，总时长控制在 50\\~60 秒。重点设计现实视角和监控视角之间的切换，并写清每一镜的景别、时长、人物位置、起点、终点、动作和运镜。」
- 示例 SHOT-01「监控里的空货架（首钩）」：镜头目的是第一格就把核心悬念给足——罐在自己动、画面里没有人，让观众先怀疑设备再怀疑别的；视角「监控视角-屏幕四格（B 格，焦点在 CAM-2）」；景别「中景（屏幕占画面四分之三）」；机位「店内橱窗正对监视器，屏幕中心略高于视线，屏幕亮玻璃带轻微反光」

## 另外三套 Skill 清单

**二、口播短视频流水线（标题写 7 个，原文只列出 6 个）**

1. 去 AI 味 \`liefat-less-ai-tone\`：内置 11 条实测对比出来的「AI 味规则」，只改命中的，不碰你的框架和数字。口令「按去 AI 味规则过一遍」
2. 教程转技能 \`book-to-skill\`：把 PDF / Word / EPUB 长文档蒸馏成一个会干活的 Skill（含 SKILL.md、章节术、速查卡）。口令「把这份分镜教程 PDF 转成 skill」
3. 口播配空镜 \`erduo-bromloop\`：拿 SRT 字幕 + 设置稿自动跑 B-roll 空镜，自带导演→创作者→视觉审查工作流。**这套最重，要 Node / Remotion 环境，新手建议后学**
4. 剪静音卡壳 \`auto-editor\`：分析音量和画面变化，把「没声音/没动/黑屏」段落自动剪掉，一条命令出成片
5. 加节奏 BGM \`auto-editor-effects\`：加速度、淡入淡出、推拉、画中画、叠加 logo/音乐、降噪音
6. 自动出字幕 \`auto-editor-transcribe\`：whisper 转写生成 SRT，还能按「说了什么」剪（比如把「嗯/啊」自动删掉）

- 原文强调：这些装进本机 WorkBuddy 之后，剪静音、出字幕、去 AI 味这些活 **0 元、纯本地跑、不花积分**

**三、从小说到成片 · Drama Skills 全家桶（12 个，各管一段工序）**

1. 总入口 \`short-drama\`（项目初始化、进度工作台、路由到对应 skill）
2. 拆书 \`short-drama-novel-analyze\`（章节节奏、改编价值、分集候选）
3. 故事开发 \`short-drama-develop\`（改编方案、分集地图、故事引擎）
4. 剧本工作流 \`short-drama-script\`（选题/人设/反转/钩子三环闭环）
5. 写剧本 \`short-drama-write\`（能直接拍的单集剧本，顺手去 AI 味）
6. 视觉设定 \`short-drama-assets\`（人物造型、地点视图、道具状态）
7. 剧片提示词 \`short-drama-image-prompts\`（角色三视图、场景板、可直接复制）
8. 分镜 \`short-drama-storyboard\`（戏剧职责、连续性边界、冻结关键帧）
9. 视频提示词 \`short-drama-video-prompts\`（分镜变成能直接粘进图生视频工具的指令）
10. 批量生产 \`short-drama-produce\`（按确认清单批量生成图片、视频、配音）
11. 全链路审查 \`short-drama-review\`（连续性、模板感、媒体资产挑毛病）
12. 剪辑 \`short-drama-edit\`（入出点、镜头、声音、字幕、交付规格）

- 结语原话：「12 个 Skill 各管一段工序，合起来就是一条短剧生产线。装这套不额外收费、跑流程也不产生费用——它们是规则和工序，不是模型。」

**五、几个现成好用的 Skill**

- 视频字幕金句生成：抽帧预览字幕区域 → 选 5 个不同字幕时间点 → 生成 3:4（1440×1920）主画面 + 字幕条拼图 → 逐张检查后交付总览图和 JPG。作者说有人用它做名人金句图，一天做 30 条、定时排到月底
- 收尾：「Skill 机制 + 图片视频能力，把重复劳动交给 AI，把判断留给自己」

**四、设计创意模式 · 提示词怎么写才出片**

- 入口在「设计创意」，核心是接进了 Miora（生成图、生成视频、品牌设计，从说需求到看结果全在一个任务里）
- 生图提示词三条经验：① 把「用途」写进需求（详情页主图 vs 小红书封面是两套构图逻辑）② 多张参考图必须分工（分别说明「这张参考外观/配色/构图」，不然模型会自己挑一张全权代表）③ 成品还是源文件先说死（要能改就写「生成可编辑设计的产物」，会出可编辑画布）
- 主图提示词（最终跑通版）：「参考这张产品图片，生成一张用于商品详情页的 2503×1575 比例的产品图。保留口红管体细节、产品主打城市精英女性使用场景，可以将产品放置在电商展台上，整体简洁大气、自然光，画面具有张力不添加宣传文字，图片直接交付。」
- 验收结果：奶油色亚克力展台 + 暖米色渐变墙面 + 干枝影、柔和自然阳光；产品保真（黑色亮面管身、金色镶边、膏体形态与压印细节）、与实拍一致仅换背景、无宣传文字水印入画、画幅 2503×1575

## 核验（多走的一步）

- **jianying-editor 真实存在**：仓库 \`luoluoluo22/jianying-editor-skill\`，封装 JyWrapper API 直接读写剪映草稿数据文件，不是剪映插件。安装正解是把仓库地址发给 WorkBuddy（\`https://github.com/luoluoluo22/jianying-editor-skill.git\` + 「请帮我安装这个技能」），再「帮我安装依赖并且做环境检查」。仅支持**国内版桌面剪映专业版**，不支持手机端 / CapCut 国际版；一键导出 MP4 只在 Windows 可用（模拟鼠标点击），Mac 需手动导出。文章只给了展示名、没给仓库地址，别照着名字瞎找。
- **auto-editor 真实存在**：\`WyattBlue/auto-editor\`，可用 \`npx skills add WyattBlue/auto-editor --skill auto-editor -g -y\` 装成 Skill，另有 \`auto-editor-effects\` / \`auto-editor-transcribe\` / \`auto-editor-export\` 等配套 skill。文章里两条命令要打折看：\`auto-editor 视频.mp4 -w:0 speed:8\` 与官方语法（\`--set-speed 8,0,30\`）对不上；\`auto-editor whisper 视频.mp4 --format srt -o 字幕.srt\`**缺了必需的模型参数**，实际要写成 \`auto-editor whisper example.mp4 ggml-medium.en.bin --format srt -o out.srt\`。
- **本机技能市场里搜不到**上面这些第三方社区 skill（它们要手动从 GitHub 装）。市场里相关但不同的现成货有：\`wechat-article-workflow\`（公众号文章工作流）、\`novel-to-drama-script\`（网文转短剧剧本）、\`vibbit-skills\`（Vibbit AI 视频创作）、\`gzh-article-pipeline\`（公众号爆款发布工作流）、\`srt-whiteboard-animation\`（SRT 白板动画）。**均未安装**，只是记下可选项。
- **原文的缺口**：「二、7 个视频 Skill 流水线」标题写 7 个，图里只列了 6 个（1–6），第 7 个没有出现；不是我漏抓，24 张图已全部核对、去重后 11 页。
- **数字别当基准**：10m54s / 29m 是作者单次运行日志；口播稿正文节选里的「三年翻 255 倍」「Gartner 预测 2026 年 40% 企业应用集成任务型智能体」「MIT 追踪 300 个公开 AI 案例只有 5% 跑通规模化」是**示例文案里引用的内容**，不是本文结论或论证。

## 落地要点

- 「去 AI 味」与「金句图」是最容易复用的两段：去 AI 味可参考 humanizer 的 26 条模式 + voice match，比泛泛说「写得像人」实在；金句图的 3:4 竖版流程可直接套到小红书 / 公众号。
- 这套流水线产出 \`.txt\` / \`.json\` / \`.draft\` 三种文件，前端可做的 demo 是「口播稿一句一行 + 违禁词报告可视化 + 分镜七字段表格编辑器」。
- 三条硬约束：剪映草稿必须电脑端、AI 匹配素材一定人工复核、第三方 Skill 首次安装要手动授权。

## 相关

归入「AI 内容生产」知识线：88 个运镜提示词是「镜头语言层」，Forma 是「引擎层」，五大 Agent Skill 是「技能生态层」，本篇是**「工作流编排层」**——把前面几层的东西串成一条能跑的线。`,feishuUrl:"https://my.feishu.cn/docx/AZmGdkvSXoE7srx3mxhcuMa2nBd"},{id:"fs-HkBVdlAnFoAUuzxtCbzcTYTTn0b",category:"tech",title:"自建多 Agent 底座 · 架构与最小实现",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"归档 · 由「一个底座，所有 Agent」的架构思路反推的通用自建方案（不含任何内网信息） 配套可运行代码：零依赖 MCP Server + 15 项端到端自测 + 可视化页 + 架构说明 已接入个人网站工作台：`/ap…",body:`> 2026-12-04 归档 · 由「一个底座，所有 Agent」的架构思路反推的通用自建方案（不含任何内网信息）  
> 配套可运行代码：零依赖 MCP Server + 15 项端到端自测 + 可视化页 + 架构说明  
> 已接入个人网站工作台：\`/apps/agent-base\`

## 一句话结论

**别自己造协议，用 MCP。** 「一个底座，所有 Agent」的落地关键是把「能力」从「宿主」里解耦出来；  
主流宿主（Claude Code / WorkBuddy / Cursor / Codex）都已内置 MCP client，  
一份 \`tools/list\` + \`tools/call\` 就能全接通，协议层不用自己维护，也不会版本漂移。  
剩下真正要自己写的只有三件事：**能力注册表、写操作护栏、审计**。

|  | 每个 Agent 写一套插件 | 一个 MCP Server（推荐） |
|-|-|-|
| 新增能力 | 改 N 份 | 改 1 份注册表 |
| 新增宿主 | 重写一套 | 加一行 mcp 配置 |
| 能力口径 | 容易漂移 | 单一事实来源 |
| 安全护栏 | 各写各的 | 集中在一处 |

## 四层骨架

\`\`\`
┌─ 宿主层  Claude Code / WorkBuddy / Cursor / Codex … 只负责「想做什么」
│           配置：command + args 指向 server.js，零业务代码
├─ 协议层  MCP over stdio（本地）或 Streamable HTTP（多人共用）
│           tools/list 暴露能力，tools/call 执行
├─ 能力层  capabilities.json —— 一份声明式注册表
│           每项：name / 参数 JSON Schema / risk 等级 / mutating 标记
│           ★ 这是「底座」的真正本体：接新系统 = 加一条声明 + 一个 handler
└─ 护栏层  只读直接放行；写操作两段式 + 写后回读 + append-only 审计
           凭据只从环境变量注入，绝不进参数/返回值/日志
\`\`\`

**为什么是这四层**：能力注册表让清单可直接导出成文档/图谱，文档与实现不漂移；  
只读/写分级把审核成本集中在少数写操作上（大多数动作可以无脑放开）；  
护栏层是整套东西最值钱的部分。

## 写操作护栏：两段式冻结计划

写操作绝不直接执行，走「预览 → 确认」两段式，能挡住 Agent 自主执行最常见的三类事故：参数被改、重复执行、写完没生效。

\`\`\`
Agent 想写
  → propose_write(system, key, value, reason)
      校验参数 → 生成 plan_id + sha256(规范化参数) + 5 分钟过期
      ★ 此时绝不写业务数据，只落计划
      ← { applied:false, planId, hash, preview, next }
  → 人或上层 Agent 审阅 preview
  → confirm_plan(plan_id, hash)
      校验：存在 / 未消费 / 未过期 / hash 一致（防篡改）
      执行写入 → 重新从磁盘读回 → 比对
        一致   → 标记 consumed + 记审计 + 返回 readback
        不一致 → 回滚到 before + 记审计 + 报错
  → 任何拒绝（hash 不符、重复确认、过期）都进审计日志
\`\`\`

四条硬约束：**计划一次性（confirm 后立刻 consumed）、参数哈希覆盖完整参数**（中途改 value 一律拒）、  
**写后回读（不信写函数返回值，重新读盘比对，不一致回滚）、审计 append-only**（被拒的也留痕）。

## 从零搭起来的 6 步

1. **定协议**：本地用 stdio，多人共用再换 Streamable HTTP。别一上来搞网关。
2. **写能力注册表**：先列 5–10 个真实高频动作，标 \`risk\` 与 \`mutating\`。这是设计动作，不是编码动作。
3. **只读先跑通**：\`tools/list\` + 2 个只读 handler，用 MCP Inspector 或自测脚本验证连通。
4. **接第一个真实系统**：一个系统一个 adapter，handler 只做「参数校验 → 调 adapter → 归一化返回」。
5. **上写护栏**：把 propose / confirm 抄过去，接上你的存储与回读逻辑。
6. **接宿主 + 观测**：每个宿主加 mcp 配置；做一个只读的「能力图谱 / 最近变更」页。

## 必须提前想清楚的 6 个坑

| 坑 | 说明 |
|-|-|
| 凭据进上下文 | token 绝不能出现在工具参数、返回值或错误里。只从环境变量/vault 读，日志只记「有无」。 |
| 写操作没有 dry-run | Agent 会自作主张。没有预览 + 确认，等于把生产数据交给概率。 |
| 相信写入返回值 | 必须回读。尤其「先写缓存再落盘」的系统。 |
| 计划可重放 | 没标 consumed / 没过期时间，一次误触就可能重复执行。 |
| 能力越堆越多 | 注册表要能按 risk 筛、按系统分组，否则会变成谁都不敢碰的黑盒。 |
| 宿主耦合 | 一旦在 handler 里判断「当前是哪个 Agent」，解耦就废了。宿主差异只允许留在配置层。 |

## 什么时候该上「重」方案

这套适合个人 / 小团队自用、几个到几十个能力。演进信号：

- 能力数 > 100，或需要按团队分权限 → 加 RBAC 与能力分组
- 多人 / 多机共用 → stdio 换 HTTP，加鉴权与限流
- 需要跨系统事务 → 冻结计划升级成多步 plan，支持整体回滚
- 需要合规留痕 → 审计日志换不可篡改存储，加操作人身份

## 交付物

| 文件 | 作用 |
|-|-|
| \`server.js\` | MCP Server，JSON-RPC over stdio，零依赖 |
| \`capabilities.json\` | 能力注册表（6 项 / 4 档风险） |
| \`selftest.js\` | 端到端自测，15 项断言全通过 |
| \`index.html\` | 可视化：能力表 / 护栏两段式 / 审计流 |
| \`架构说明.md\` / \`README.md\` | 设计文档与宿主接入配置 |

自测覆盖：initialize、tools/list、能力查询、凭据状态、只读无副作用、计划生成不写盘、hash 篡改拒绝、正确确认 + 回读一致、独立只读可读到新值、重复确认拒绝、审计留痕。

## 关联

- 「MCP + 少量工具」的极简底座思路，与 Forma（Agent 专用 3D 建模引擎）一致
- 宿主侧工具生态见《今年爆火的五大 Agent Skill》`,feishuUrl:"https://my.feishu.cn/docx/HkBVdlAnFoAUuzxtCbzcTYTTn0b"},{id:"fs-LnngdalzioGTiNx2rB3cmcVUnMg",category:"tech",title:"AI 漫剧 · 六步流程与 28 天入门指南",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"工具卡片 · 2026-12-04 归档 来源：公众号「桐桐说AI智能体」《夯爆了！30岁做漫剧这六步流程赶快收藏！》，2026-12-04 12:22 发布 原文：https://mp.weixin.qq.com/s/…",body:`> 工具卡片 · 2026-12-04 归档  
> 来源：公众号「桐桐说AI智能体」《夯爆了！30岁做漫剧这六步流程赶快收藏！》，2026-12-04 12:22 发布  
> 原文：https://mp.weixin.qq.com/s/dyRw27ARWcH3DnJ8FoC1oQ  
> **纯图片消息**：正文只有话题标签（#ai #ai漫剧 #ai短剧 #AI视频 #动画制作 #视频教程 #AI电影 #AI工具），全部内容在长图里。

## 一句话

给 AI 漫剧新手的两份清单：**28 天打卡日程**（从选题到发布复盘，每天一件事）+ **7 阶段创作全流程**（策划 → 视觉资产 → 分镜画面 → 音频 → 动态化 → 剪辑 → 终审复用），外加一套四工具的极简组合。核心痛点是「人物变脸」，解决手段是角色参考图 + 图生图锁定 + 场景词库。

## 重要：标题与正文对不上

标题写「**六步流程**」，正文实际是 **7 个阶段**（编号 1–7，图中分三页排布），另有独立的 28 天打卡表。  
没有「第 6 步 = 全流程」这种结构，别按标题去凑六步。另外「30 岁」只是标题钩子，正文无任何年龄相关内容。

素材层面：CDN 列表 10 个条目，去重后只有 **4 个唯一内容页**（28天指南 + 阶段1-2 + 阶段3-5 + 阶段6-7），  
其余是同一页的水印/压缩重复版。图源混合 JPEG 与 **WebP**（再次印证微信正文图普遍是 WebP）。

## 28 天入门指南（逐日）

| 天 | 任务 | 天 | 任务 |
|-|-|-|-|
| 1 | 确定动漫题材与风格 | 15 | 优化剧本细节 |
| 2 | 生成故事大纲 | 16 | 细化分镜与镜头 |
| 3 | 设计角色设定 | 17 | 生成更多场景图 |
| 4 | 绘制场景草图 | 18 | 优化配音情感 |
| 5 | 生成分镜脚本 | 19 | 调整音效与配乐 |
| 6 | 统一画面风格 | 20 | 调稿精修第二版 |
| 7 | 整理素材与文件 | 21 | 检查内容完整性 |
| 8 | AI 配音与语音合成 | 22 | 制作视频封面 |
| 9 | 生成字幕与台词 | 23 | 撰写视频简介 |
| 10 | 添加背景音乐 | 24 | 发布预告或花絮 |
| 11 | 剪辑初稿第一版 | 25 | 完善后期脚本 |
| 12 | 剪辑画面节奏 | 26 | AI 生成片尾彩蛋 |
| 13 | 添加特效与转场 | 27 | 数据测试与优化 |
| 14 | 预览初稿并优化 | 28 | 正式发布与复盘 |

节奏上是「前 7 天定资产 → 8–14 天出初稿 → 15–21 天精修 → 22–28 天包装发布复盘」，  
和下面的 7 阶段全流程是两套独立口径，不要混用。

## 7 阶段创作全流程（逐条）

### 1 前期策划阶段

- **项目定位**：短视频平台，竖屏 9:16，单集 1–3 分钟，确定故事题材，每集设计冲突点与结尾悬念钩子。
- **撰写漫剧脚本**：写明场景、时间、旁白、人物对话、人物情绪、肢体动作；区分叙事部分和角色台词。
- **制作分镜脚本**：拆成单个镜头，标注镜号、景别、画面描述、人物表情动作、台词、单镜头停留时长；表头粘贴全套人设提示词，**用来规避人物跳脸**。

### 2 视觉资产搭建（核心解决人物变脸）

- **整理人设提示词**：确定画风（韩漫条漫 / 国漫二次元），写清角色五官、发型、服饰、身材特征。
- **生成角色立绘参考图**：后续全部画面使用图生图、角色参考功能锁定人物样貌。
- **搭建场景词库**：整理故事高频出现的室内、室外场景提示词，减少重复构思。

### 3 AI 生成分镜画面

- 结合「人设 + 场景 + 镜头景别 + 动作情绪 + 画风提示词」逐镜生成图片。
- 常用工具：**即梦、可灵 AI、Stable Diffusion、Midjourney**。
- 生成后检查人脸、服饰、画风一致性；崩坏画面重新生成；图片按镜号有序命名归档。

### 4 音频制作

- **AI 配音**：把脚本旁白、对话导入配音工具，分配对应音色，调整语速情绪，导出人声轨道。
- **BGM**：匹配剧情氛围，背景音乐音量低于人声。
- **音效**：添加环境音、动作音效，提升漫剧沉浸感。

### 5 图片动态化两种方案

- **稳妥新手方案（剪映关键帧）**：给图片添加关键帧，做平移、缩放、轻微摇镜；只有镜头运动，不会出现人物变形。
- **AI 微动方案（可灵 / 即梦图生视频）：静态图生成微动视频，实现眨眼、轻微转头；动态强度调低**，幅度过大会造成人物崩坏扭曲。

### 6 剪辑合成输出

1. 素材按照分镜顺序排布时间轴，画面和配音对齐。
2. 添加气泡字幕 / 花字字幕，调整字体大小颜色。
3. **音频分层调节音量：人声 > 音效 > BGM**。
4. 增加转场、简单特效，强化结尾悬念。
5. **导出参数：9:16 竖屏，1080P，30 帧**。

### 7 终审与批量复用

全片检查跳脸、字幕错误、音画不同步等问题；保存人设提示词与角色参考图，后续剧集直接复用，实现批量出片。

## 新手工具极简组合

| 环节 | 工具 |
|-|-|
| 脚本分镜 | Excel |
| 生图 | 即梦 AI |
| 动态 | 剪映关键帧 |
| 配音剪辑 | 剪映 |

四个工具就能闭环，是全文最可落地的一条。注意阶段 3 的工具清单更宽（含 SD / MJ / 可灵），  
这套极简组合是作者给新手的收敛建议，不是能力上限。

## 与相关工具链的关系

- 本篇阶段 5「图片动态化」只给了两条原则（剪映关键帧 / 图生视频微动），具体镜头怎么动可查《88 个 AI 漫剧运镜提示词》全量速查表。
- 「文章 → 口播稿 → 剪映草稿」的自动化流水线属同一工具链的不同产物形态。
- 共同结论：一致性（人设 / 画风 / 角色）比单张图质量更决定成片可用度。

## 核实与保留口径

- 正文无「六步」的明确定义，7 阶段是图中实际编号；28 天表为独立清单。按原文保留，不替作者补第六步。
- 图里阶段 6 的第 1、2 条没有编号（直接勾选项），3–5 有编号，是原图排版差异，照实转录。
- 未出现任何成本、耗时、播放量数据，也没有可复制的命令或提示词模板；这是一张流程清单，不是教程全文。
- 工具名（即梦 / 可灵 / 剪映 / SD / MJ）按原图写法保留，未逐一核版本；「图生图锁定样貌」是作者给的用法口径，各工具实际能力以当期版本为准。

## 素材与核实

- 图片消息 CDN 共 10 个条目，去重后 4 个唯一内容页（28 天指南 + 阶段 1-2 / 3-5 / 6-7），其余为水印重复版；图源混合 JPEG 与 WebP。
- 正文无「六步」的明确定义，7 阶段是图中实际编号；28 天表为独立清单，按原文保留，不替作者补第六步。
- 未出现成本、耗时、播放量数据，也没有可复制的命令或提示词模板；这是一张流程清单，不是教程全文。`,feishuUrl:"https://my.feishu.cn/docx/LnngdalzioGTiNx2rB3cmcVUnMg"},{id:"fs-IH0Wdlte8oCYkKxEIyDcpNLHndc",category:"tech",title:"歸藏 Game Skill · 开源 3D 动作游戏 Agent Skill",date:"2026-12-04",tags:["技术笔记","飞书同步"],desc:"工具卡片 · 2026-12-04 归档 来源：公众号《开源Skill让AI手搓3D游戏，6小时做出游戏》，歸藏（GitHub `op7418`）「GitHub 新仓库」栏目 #04，2026-11-21 发布 原文：h…",body:`> 工具卡片 · 2026-12-04 归档  
> 来源：公众号《开源Skill让AI手搓3D游戏，6小时做出游戏》，歸藏（GitHub \`op7418\`）「GitHub 新仓库」栏目 #04，2026-11-21 发布  
> 原文：https://mp.weixin.qq.com/s/e929JnJoQv5gSyhEA4BgWA  
> 仓库：https://github.com/op7418/guizang-game-skill （AGPL-3.0，2026-12-04 核实：550 star / 88 fork）  
> 在线试玩：https://op7418.github.io/guizang-game-skill/  
> 文字正文 + 1 张 1500×1900 信息长图，正文只是导语，信息密度在图卡里。

## 一句话

把「用 AI 从零做出一个能在浏览器里玩的 3D 动作游戏」，从一次实战（《雾锁山门》，约 6 小时 / 4.5 亿 Token / 人工试玩 7 轮）沉淀成一份 **Agent Skill**：不是理论，是踩坑清单、手感参数、自验证钩子和三种打包方式。装上 Claude Code / Codex 按名调用即可。**值钱的不是成品，是把「专业开发中攒下来的工作方法、参数和检查标准」写成 AI 能查的规则。**

## 重要：三套流程口径，别混用

| 出处 | 口径 |
|-|-|
| 配图卡片 | 「8 阶段流程（压缩看 4 步）」：① 调研规划 → ② 设定素材 → ③ 战斗手感 → ④ 打包交付 |
| 仓库 README | 5 步：调研与规划 → 设定与素材 → 动作 → 手感与特效 → 声音与打包 |
| \`SKILL.md\`（真正执行版） | 8 阶段，编号 0–7：0 调研与设定 / 1 渲染底座 / 2 场景 / 3 角色与动作 / 4 战斗 / 5 演出与 Boss / 6 界面音乐语音 / 7 打磨与打包 |

配图的「4 步」是给读者看的压缩版，要照做以 \`SKILL.md\` 的 0–7 为准。「6 小时做出游戏」是标题钩子，作者自述「一个下午」，且大量时间花在返工试错。

## 成果与数字

| 项 | 数值 | 备注 |
|-|-|-|
| 耗时 | 约 6 小时 / 一个下午 | 用 Fable 5.2 跑 |
| Token | 4.5 亿 | README 补：其中一部分是 Opus 5.5 跑的测试 |
| 人工试玩 | 7 轮 | README 补：每轮提 5–10 个问题，作者不会做游戏，只说「动作很僵硬」「打击感很差」，由 AI 翻译成专业做法去查去改 |
| 成品 | 约 33MB 单文件 HTML | 断网双击即开，零网络请求 |
| 原始素材 | 将近 100MB | 打包文档口径：98MB → 约 21MB 资源，成品约 30MB |
| 内容 | 5 个带骨骼角色、2 把武器、12 种场景道具、5 种掉落物、8 条配音 | 文章/配图漏了「5 种掉落物」 |
| 玩法 | 三段连招、闪避、格挡、弹反、处决、饮药、御剑、大招「万剑归宗」；Boss 二阶段 + 起身过场 + 台词 | 创意全部由 AI 自定，作者只说「做国风仙侠」 |
| 画面 | 随风起伏的草、分层雾雪远山、覆水石台反光 | three.js 上自搭渲染流程，只用兼容性最好的 WebGL，手机/电脑/小程序容器都能跑 |

数字差异：33MB 是文章与 README 口径，\`SKILL.md\` 写约 30MB，打包文档写「资源 21MB / 成品约 30MB」。不是矛盾，是取整与统计对象不同，按原文保留。

## 三种交付形态（同一份源码打出）

| 形态 | 说明 |
|-|-|
| 在线版 | 先渲染出场景再边跑边加载；手机触屏摇杆和按钮；可调画质、换高清材质、改按键。实测 22MB 站点、20Mbps 限速下约 1 秒出第一帧、约 10 秒全就绪，期间画面一直在动 |
| 单文件版 | 约 33MB HTML，无任何网络请求，适合发给人 |
| 受限容器版 | 按小红书小工具限制（不能联网、不能用 WASM、包体 10MiB）单独构建，约 8MiB |

## 最值钱的部分：手感参数与踩坑清单

### 打击感

- **命中顿帧按角色做，不做全局**：轻击双方各定格约 0.06–0.09 秒，重击约 0.1–0.13 秒；受击方加抖动，其余敌人照常行动。全局减速会让场面发黏。
- 正文写成「0.060.09 秒」「0.10.13 秒」是排版丢了连接符，配图与仓库原文都是区间值，别照抄正文。
- 顿帧期间输入要缓冲（下一段攻击、闪避、反击），否则玩家觉得按键被吃 —— 配图那句「连招中途那一下按键不能丢」就是指这个。
- **攻击吸附**：出手时在瞄准线附近选最近敌人（距离 + 角度偏差加权），转向并滑步到刚好够得着；俯视角 3D 距离感不准，没有吸附就会一直擦着敌人过去。
- 击退与硬直分级；高韧性敌人被轻击只晃一下，每隔几下才硬直。
- 弹反窗口约 0.24 秒，格挡成功后反击窗口约 0.85 秒（弹反后更长）。
- 怪物「少而耐打」：每波三四个、血量够挨四五下；同一时间只有一个近战出手，其余外圈游走；一定要有远程怪且弹幕可砍。
- 镜头给焦点加「缰绳」（离主角最多三四米）、挡在镜头与主角之间的高物体自动半透明；场地用若干圆的平滑并集加噪声边缘，别用规整的圆。

### 自验证机制（让 AI 自己发现画面问题）

浏览器标签页隐藏时不跑动画帧，所以第一天就要装不依赖实时渲染的调试钩子：

\`\`\`js
G.step = (n = 60, dt = 1/60) => { for (let i = 0; i < n; i++) frame(0, dt); };  // 手动推进 n 帧（含渲染）
G.upd  = (n = 30, dt = 1/60) => { for (let i = 0; i < n; i++) updatePlayer(dt); }; // 只跑移动逻辑，快
G.press = (...codes) => codes.forEach(c => pressed.add(c));                        // 模拟一次按键
G.keys, G.mouse, G.pl(), G.fx, G.spawn(kind, pos)                                  // 暴露状态和生成器
\`\`\`

再配 URL 参数：\`?stage=court\` 直达某关、\`?auto\` 跳过标题、\`?god\` 无敌、\`?show=char\` 打开角色展示页。

配图三条对应：**逐帧推进（脚本模拟按键、推进游戏帧数、读角色状态）、URL 直达关卡（带参数跳过前流程，直接测 Boss 二阶段）、F3 + 截图核对**（诊断面板读运行状态，浏览器截图查画面）。专治「角色卡进地形」「镜头被挡住」这类光看代码发现不了的问题。

经验约束：结论靠状态数值、截图只做辅助（截图偶尔是旧画面）；带渲染的 \`G.step\` 很慢，一次别超一千帧，大规模扫描用 \`G.upd\`；自动测试默认静音；改完代码必须在浏览器实际载入一次并看控制台，语法检查不够。

### 汇报的规矩

- 先说结论：改了什么、现在是什么状态。
- 明确分开三类：**实际看到或听到验证过的** / **只确认不报错的** / **没法验证需要人试的**。
- 找不到原因就直说，并给一个抓现场的办法（F3 面板 + 截图）。一次有效截图比十轮猜测有用。
- 报出这一轮花掉的积分。

### 其它高价值踩坑

- 素材先出设定图再图生 3D，文字直接生成 3D 质量明显差；设定图要「单个物体、纯色背景、无特效」。
- 能用现成的就别自己写：几何体模型和合成音效，用户一眼一耳就能认出是凑合的。
- 特效走「贴合运动轨迹的网格 + 滚动噪声 + 随时间侵蚀」，不是一张贴图盖在面片上；泛光颜色峰值控制在 2–3，否则过曝成白块。
- 按键问题最容易越修越坏：方向键反方向互斥、修饰键（Cmd/Alt/Ctrl，不含 Shift）按下或松开时清空集合、窗口失焦清空；不要用「没收到按键重复事件」推断松键。
- **带骨骼的角色不要做网格量化**：\`meshopt()\` 默认量化会把补偿缩放放到骨架节点，预设动画的 \`scale=1\` 轨道一播放就抹掉它，症状是「开发版正常，打包版一跑动人就变小 / Boss 只有一半高」。角色只做 \`reorder\` + \`EXT_meshopt_compression\`，体积大三四成但行为一致。
- 单文件内嵌：资源转 data URL 放进 \`window.__A\`，接管 \`fetch\` 与 three 的 URL 改写函数，内嵌脚本里的 \`<\/script\` 要转义；验收标准是网络请求数为 0。

## 工具链与前置

| 环节 | 工具 | 没有的话 |
|-|-|-|
| 设定图、图标、题字、配音 | 即梦 / 其它出图工具 | 免费素材 |
| 图片转 3D 模型、骨骼绑定 | Tripo | 免费模型 + 程序化几何体，画面打折 |
| 渲染 | three.js（本地副本，不依赖外网 CDN） | — |
| 配乐 | Suno | Skill 写好提示词，或程序生成 |
| 运行环境 | Node.js 18+（必需） | — |

配图底部红条原话：「素材链 即梦设定图 → Tripo 转 3D 绑骨 → three.js 渲染 → Suno 配乐，会额外花积分；Node 18+，技能本体 AGPL-3.0，约 4.5 亿 Token 不是小数目。」

## 安装与许可（容易踩的坑）

\`\`\`bash
git clone https://github.com/op7418/guizang-game-skill ~/.claude/skills/guizang-game-skill
\`\`\`

Codex 等其它工具克隆到各自 skills 目录。需求示例：「做一个武侠题材的俯视角网页 3D 动作游戏，一个场景、一波小怪、一个 Boss。我有 Tripo 和即梦可以用。」

**许可是双轨的**，文章只说 AGPL-3.0 容易误读：Skill 本体（\`main\` 分支文档与脚本）是 AGPL-3.0；演示游戏《雾锁山门》的内容（美术、模型、配音、配乐、文案，在 \`gh-pages\` 分支）© 2026 歸藏 保留所有权利，可试玩与分享链接，未经许可请勿转载、改名再发布或商用。

## 边界：作者自己划的线

- 只在一个项目上完整走过一遍，另做过一次计划层面的对照测试。能让方向少走弯路，不保证成品质量。
- 不是一句话出成品：仍需人来回试玩提意见；作者不懂做游戏，只会说「动作很僵硬」「打击感很差」。
- 配图绿框「适合拿来试」：仙侠战斗演示 / 独立游戏原型 / 网页小游戏 / 验证创意。红框「别指望」：大型开放世界、完整商业化系统。
- 作者坚持让 AI 做的三件事：给参考视频、要求「先调研再动手」、别自己造轮子把现成素材工具接上。
- 成本要先算：生成工具通常有报价命令，视频类模型比图片/配音贵一到两个数量级；低于确认阈值时会直接扣费不询问，批量提交前先算总数。

## 与已有工具链的关系

- 之前整理的「五大 Agent Skill 工具卡片」讲 Skill 生态怎么用，本篇是**一个具体 Skill 的内部构造**，可作为「一份好 Skill 长什么样」的完整样本：入口 \`SKILL.md\` + 6 个 references 按需读 + 3 个可直接复用脚本。
- 与「自建多 Agent 底座」同源：那篇是「能力注册表 + 写护栏」的底座，本篇是「把领域经验写成 AI 可查的规则」的内容侧，共同思路是**把隐性经验外化成声明式、可检索的资产**，而不是靠模型临场发挥。
- 3D 内容链上，本篇补上了「从素材到可玩游戏」的整合与打包环节。

## 核实与保留口径

- GitHub API 核实（2026-12-04）：\`op7418/guizang-game-skill\`，AGPL-3.0，主语言 JavaScript，550 star / 88 fork，创建 2026-11-11；README、\`SKILL.md\`、\`references/combat-feel.md\`、\`references/pitfalls.md\`、\`references/packaging.md\` 均已核对。
- 文章抓取未取到公众号名，按配图「#歸藏」与仓库作者 \`op7418\` 归档，不硬编。
- 正文「0.060.09 / 0.10.13 秒」按配图与仓库原文还原为 0.06–0.09 / 0.1–0.13 秒并标注，避免以后误引。
- 正文未出现「30 岁」；未出现任何成本金额、积分单价、播放量数据；试玩 7 轮的「每轮 5–10 个问题」来自 README 而非文章。
- 工具名按原图写法保留，未逐一核版本；Fable 5.2 / Opus 5.5 为作者自述模型版本，未外部核实。star / fork 是核实时点快照，会变。
- 文章唯一配图为 1500×1900 PNG，深色底 + 青色高亮的信息卡片版式（数字指标条 + 网格卡片 + 话题标签），与之前做过的配图版式生成器同一路子，可直接复用。`,feishuUrl:"https://my.feishu.cn/docx/IH0Wdlte8oCYkKxEIyDcpNLHndc"},{id:"fs-WNfadQcYoouD5tx34I5crqIznPh",category:"product",title:"副业 / 搞钱网站清单（7 个 · 统计）",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"用途：先存档，后续整理进个人网站工作台展示。来源：公众号「一支童谣」《不想上班，一定要记住这7个网站！》，2024-11-17。 清单 | # | 网站 | 网址 | 类别 | 说明 | 适合人群 | |-|-|-|-|…",body:`> 用途：先存档，后续整理进个人网站工作台展示。来源：公众号「一支童谣」《不想上班，一定要记住这7个网站！》，2024-11-17。

## 清单

| # | 网站 | 网址 | 类别 | 说明 | 适合人群 |
|-|-|-|-|-|-|
| 1 | 云队友 | [https://www.duiyou360.com/](https://www.duiyou360.com/) | 接单变现 | 兼职写文案/视频剪辑/市场运营，上传简历、上架技能、明码标价，平台审核结算；剪辑按小时结算 30 元起 | 学生、宝妈、自由职业者 |
| 2 | 终身教育平台 | [https://le.ouchn.cn/home](https://le.ouchn.cn/home) | 学习提升 | 国家开放大学出品，50 万+免费课程，涵盖健康管理/职业技能/演讲口才/应用文写作；官方审核、资源免费 | 想提升技能的职场人、学生 |
| 3 | 小红书创作服务平台 | [https://creator.xiaohongshu.com/](https://creator.xiaohongshu.com/) | 内容创作 | 小红书官方培训，账号创建→爆文标题/高曝光技巧/账号运营；万粉账号可接广告变现 | 想做自媒体的新手 |
| 4 | 一品威客 | [https://www.epwk.com/](https://www.epwk.com/) | 接单变现 | 2010 年创立的老牌平台，创意设计/技术开发/广告策划，任务丰富、收益透明 | 设计师、开发者、创意策划 |
| 5 | WPS学堂 | [https://www.wps.cn/learning/](https://www.wps.cn/learning/) | 学习提升 | WPS 官方免费教程，Word/Excel/PPT 入门到进阶，每天半小时提升职场竞争力 | 职场新手、上班族 |
| 6 | 头条号创作训练营 | [https://mp.toutiao.com/](https://mp.toutiao.com/) | 内容创作 | 0 粉丝门槛写作变现，官方训练营讲爆款内容/引流/广告变现 | 写作变现的自由职业者 |
| 7 | RW实验室 | [https://www.rwnomad.com/](https://www.rwnomad.com/) | 接单变现 | 数字游民/自由职业者远程工作平台，国内项目+跨国合作，技术/设计/翻译岗 | 有语言能力、想接触国际市场 |

## 按用途分组

- **接单变现**：云队友（1）、一品威客（4）、RW实验室（7）
- **学习提升**：终身教育平台（2）、WPS学堂（5）
- **内容创作**：小红书创作服务平台（3）、头条号创作训练营（6）

## 备注

- 网站类收藏按用户约定：只做统计，不做深度笔记。
- 后续计划：放进个人网站工作台做展示（待办）。`,feishuUrl:"https://my.feishu.cn/docx/WNfadQcYoouD5tx34I5crqIznPh"},{id:"fs-FM6JdJzt9osbk0xDDEBciPLLnOd",category:"product",title:"每天一个AI干货Day76｜内容创作者AI工具箱",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"来源：每天一个 AI 干货 Day76。 核心观点：AI 分成生成式和决策式两种；内容创作者可以把下面这些工具按“输入—输出”组装成自己的工作流。 输入 智能搜索 Perplexity：https://www.perpl…",body:`来源：每天一个 AI 干货 Day76。

核心观点：AI 分成生成式和决策式两种；内容创作者可以把下面这些工具按“输入—输出”组装成自己的工作流。

## 输入

### 智能搜索

- Perplexity：https://www.perplexity.ai/
- ChatGPT Plus + WebPilot

### 数字员工

- MindOS：https://mindos.com/

### 阅读文档

- ChatDOC：https://chatdoc.com/

### 内容总结

- Monica：https://monica.im/
- Upword：https://www.upword.ai/

### 视频总结

- Bibigpt：https://bibigpt.co/

### 会议整理

- 讯飞听见：https://www.iflyrec.com/
- Claude：https://claude.ai/

### 获取灵感

- PromptPerfect：https://promptperfect.jina.ai/

### 整理 Excel

- ChatGPT Code Interpreter
- FormulaBot：https://formulabot.com/

### 打造私人 / 企业专属知识体系

- Dify：https://dify.ai/

## 输出

### 文本内容

- ChatGPT + Notion AI

### PPT

- Tome
- Gamma

### 沟通

- ChatGPT`,feishuUrl:"https://my.feishu.cn/docx/FM6JdJzt9osbk0xDDEBciPLLnOd"},{id:"fs-MwtJdAU9RoP6IIxqSvwcZ6Qgnkf",category:"product",title:"学习资源网站清单｜4 个",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"来源：公众号「后期圈」《成仁 “学习网站”，囊括一切》，2024-04-25。按“网站类收藏只统计网站”的规范整理，未做深度笔记。 网站清单 公考知识库：https://www.wolai.com/shangan/eTk…",body:`来源：公众号「后期圈」《成仁 “学习网站”，囊括一切》，2024-04-25。按“网站类收藏只统计网站”的规范整理，未做深度笔记。

## 网站清单

1. 公考知识库：https://www.wolai.com/shangan/eTk9MfMbm1AtJUa4SrwREC

   - 免费的公考知识库文档，含题型、文字讲解、视频，可搜索，作者持续更新。
2. 私人电子书库：https://zuoshipin.com/sites/12799.html

   - 基于 AList 搭建的免费电子书库，可下载，也可在线阅读。
3. 大学生资源网：https://www.dxzy163.com/

   - 无广告学习资源站，覆盖小学、中学、大学课程，以及考研、考公、考证资源，支持在线观看。
4. Muhou（幕后）：https://muhou.net

   - 国内老牌素材资源站，以国外资源为主，涵盖平面、视频、AE/PR 模板、制作工具与插件，每日更新，有限免正版资源。`,feishuUrl:"https://my.feishu.cn/docx/MwtJdAU9RoP6IIxqSvwcZ6Qgnkf"},{id:"fs-ERIEd91naoPXzQxxGXAcvSfjnqd",category:"product",title:"FTUE 玩家首次体验设计｜新手引导方法论（SIFU 案例）",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"一句话 把「新手引导」换成「玩家首次体验」（FTUE, First Time User Experience）——从教规则 turns 到传达核心体验：击中玩家、代入玩家、留住玩家。规则与操作是「皮相」，核心体验是「骨相…",body:`## 一句话

把「新手引导」换成「玩家首次体验」（FTUE, First Time User Experience）——从教规则 turns 到传达核心体验：击中玩家、代入玩家、留住玩家。规则与操作是「皮相」，核心体验是「骨相」。

## 文章信息

- 标题：《前5分钟都留不住玩家，现在的游戏新手教程到底差在哪？》
- 作者：Wenlon，公众号「游戏葡萄」，转载于腾讯 GWB 游戏无界
- 发布：2022-11-08
- 原文：https://mp.weixin.qq.com/s/zrn0ffxkOc-0J6QYluYHYg

## 新手引导的三大通病

1. 内容冗长，没有体验乐趣
2. 强制玩家（一步步点、不能跳过）
3. 叙事与 Gameplay 割裂

根因引导目标没融进核心体验，或一次推给玩家太多导致体验失焦。具体：没明确引导目标 / 内容没规划 / 关卡没编排组合 / 过度重教学轻体验 / 平铺直叙忽视节奏。

## FTUE 构成三要素（缺一不可）

- **核心体验传达**（最易被忽视）：玩家对玩法感知未必清晰，但一定要感到吸引力——叙事悬念 / 玩法挑战乐趣 / 沉没成本，给继续的动力。
- **目标感养成**：短期目标给正反馈、建立激励-反射模型；长线目标给「离线后还回来」的动机。短线目标要清晰，长线方向要明确。
- **基础规则引导**：规则与操作只是皮相，别把全部精力花在这。

### SIFU 案例

- **直给的核心体验**：开局即打斗，不做冗长剧情，直接把后续十几小时反复磨炼的核心操作传达给玩家。
- **角色共情**：以反派「杨」的身份杀师父开局，武馆对话侧面交代身份、埋叙事伏笔 → 情感代入。
- **电影式教学**：雨夜父亲被杀 → 八年后在血色中练习，镜头直给「血海深仇」→ 长线目标（复仇）自然建立，机制教学与目标传达一次完成。

## 前 5 分钟要抓住的 4 个点

游戏前 5 分钟像电影前 5 分钟、短视频前 5 秒，但玩家离开成本更低。关键：

1. 迅速进入情境，熟悉 3C（角色 Character / 控制 Control / 镜头 Camera）
2. 卷入核心体验
3. 小步成长的清晰传达 + 长线追求的想象空间
4. 奠定基调

## FTUE 设计 4 步曲

### I. 规划引导优先级

细颗粒理解整体机制。以英雄体验为核心的游戏需准备：① 英雄能力维度 / 成长开放梯度 / 练度梯度；② 英雄强关联且有趣的场景交互；③ 单英雄→多英雄的过渡与搭配组合。

- Mario 是范例：FTUE 内容序列与关卡紧密结合，用 3 个箱庭传达 3 个目标。
- **序列（蒙太奇）产生意义**：同样 ABC 三个镜头，A-B-C（哭→送礼→笑）= 天真撒娇；C-B-A（笑→送礼→哭）= 喜极而泣。爱森斯坦：A+B 不是简单相加，而是生成全新的 C。→ 可把中后期英雄/场景/矛盾用倒叙前置到前 5 分钟制造悬念。

### II. 关卡设计

像对待刚到新世界的孩子：包容，给适合其成长发挥的空间，设计两条线——「好奇探索」的上限 与「创造/破坏」的底线。环境「儿童友好」：基础是无 Bug / 不卡住 / 不中断 / 不伤害玩家，进阶是颜色友好、结构友好、互动友好。  
检查要点：纯粹（减干扰）/ 递进（举一反三、有成长感）/ 即时激励与负反馈纠正 / 无多余边界情况 / 目标明确（短期清晰、长线有方向）。

### III. 任务系统与叙事

**任务系统**：底层逻辑共通（UE4 用条件判断节点）。两种引导——

- 强制引导：单一条件 + 单一错误反馈，熟手也得一步步点，体验差。
- 非强制引导（推荐，Supercell《部落冲突》）：不同操作触发不同检测与提示，玩家直接满足条件的动作就快速跳过 → 新手有针对性提示、熟手流畅跳过。

**叙事常见问题**：共情差被跳过 / 叙事与玩法割裂 / 平铺直叙信息过载。  
**解决**：矛盾冲突或悬念代入、角色贯穿不来回切 / 冲突设计与玩法、内容序列结合 / 清晰短期目标+激励、相对清晰长期方向 / 减少规则信息（避免过载）、增加精彩内容预告（给成长目标感）。

## 两个底层模型

### 学习方式与内容留存率

从被动到主动：听→读→讨论→实践→教授他人，平均留存率递增（「学习金字塔」，实践 75% vs 单纯听读 10%）。游戏融合视听、演示、实践与即时反馈，天然是更好的教学形式。SLG 策略类若只用红点+文字，吸收极差；改用演示 + 非强制引导，让玩家在试错中掌握，初期慢一点但避免了反复教学，事半功倍。

### 激励与反射模型

操作性条件反射（斯金纳），关键在强化激励。四种：

- **正强化**：给予想要的东西 → 行为增强
- **负强化**：移除不想要的东西 → 行为增强
- **正惩罚**：施加有害/负面影响 → 行为减弱
- **负惩罚**：移除想要的东西 → 行为减弱

两种学习链路要区分适配：

- **身体条件反射**：速度快、潜意识、适应变化差。适合动作游戏，用声音/颜色/形态传达（如敌人出招前摇统一红闪→最佳格挡时机），反复训练成肌肉记忆。
- **逻辑思考条件反射**：固定模式、需思考、能迁移、举一反三。适合策略游戏，重在把内在逻辑讲清（如枪兵克制骑兵），玩家换主将/升级后仍能识别兵种做判断。

> 反面案例：策略游戏前期过度依赖闪烁红点，玩家只点击不调动思考，脱离红点后遇到很大阻力。

## 对我（前端 / 游戏方向）的可迁移点

- 任何产品的 onboarding（不只是游戏）：首屏 5 秒传达核心价值 > 功能说明书。这套 FTUE 三要素 + 4 步曲可直接套到网站引导、产品的首次体验设计。
- 「非强制引导 + 演示 + 试错」比「红点填鸭」留存高——做幕后工作台/图谱引导页时可借鉴。
- 序列/蒙太奇的思维对叙事型页面、作品集排序有启发：同样的内容换顺序会产生完全不同的意义。

## 配套 demo

见个人网站 \`public/apps/ftue/\`：把三要素、4 步曲、留存率、激励四象限做成可交互的「新手引导设计检查器」，对照好坏示范直观感受差异。`,feishuUrl:"https://my.feishu.cn/docx/ERIEd91naoPXzQxxGXAcvSfjnqd"},{id:"fs-CWFNdO3eroqn8vxQsogcPruvnEc",category:"product",title:"好问题清单 · 做产品时的思考框架",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:'用途：每次做产品、做功能，或拆解/评估一个产品时，拿出来逐个问自己。 来源：2026-11-23 对话中，用于分析「数字人」方案时列出的五问，你认可为"比较好的问题"，要求单独记录、长期积累。 一、产品拆解五问 这个产品…',body:`> 用途：每次做产品、做功能，或拆解/评估一个产品时，拿出来逐个问自己。  
> 来源：2026-11-23 对话中，用于分析「数字人」方案时列出的五问，你认可为"比较好的问题"，要求单独记录、长期积累。

## 一、产品拆解五问

1. **这个产品为什么这样设计？**
2. **它解决了什么问题？**
3. **核心业务流程是什么？**
4. **哪些设计值得借鉴？**
5. **还有哪些地方可以优化？**

### 使用提示（怎么问自己）

- **第 1 问 · 为什么这样设计**：看设计背后的取舍——它把什么成本降低了？为什么选这种形态而不是别的？
- **第 2 问 · 解决什么问题**：找真痛点，区分"痒点"和"必需"——谁在什么场景下非它不可？
- **第 3 问 · 核心业务流程**：画主链路，从用户输入到拿到价值，几步走完？哪一步是关键？
- **第 4 问 · 值得借鉴**：抄结构不抄表面——哪些机制/约束是聪明的，能迁移到我的产品？
- **第 5 问 · 可优化**：找改进空间——同质化、体验、成本、合规，哪里还能更好？

### 一句话记忆法

> 先问「为什么/为谁」定方向 → 再问「流程」理清怎么做 → 最后问「借鉴/优化」做得更好。

## 二、待补充的好问题

（以后看到好的问题或思考框架，就往这里加，注明来源和适用场景。）

-`,feishuUrl:"https://my.feishu.cn/docx/CWFNdO3eroqn8vxQsogcPruvnEc"},{id:"fs-HXvWdUIZvoQkhvxDg2qc64aRntc",category:"product",title:"游戏设计方法论 · 为什么做游戏还需要方法论",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"一句话 游戏设计源自 99% 的方法论 + 1% 的灵感——灵感比方法论更重要，但没有那 99%，这 1% 也没用。方法论 = 别人问「你为什么这么设计」时，你能给出的条理清晰、逻辑顺畅的回答；说不清就是全凭感觉。 文章…",body:`## 一句话

游戏设计源自 99% 的方法论 + 1% 的灵感——灵感比方法论更重要，但没有那 99%，这 1% 也没用。方法论 = 别人问「你为什么这么设计」时，你能给出的条理清晰、逻辑顺畅的回答；说不清就是全凭感觉。

## 文章信息

- 标题：《为什么做游戏还需要"方法论"》
- 作者：命运Sniper，首发「想精想怪」公众号，转载于 GameRes 游资网
- 发布：2022-09-15
- 原文：https://mp.weixin.qq.com/s/lrmMZq2XSQ_Q1kRkchC_wA

## 什么是方法论

不断追问「目的是什么 / 为什么 / 怎么做」，总结出来的就是你的方法论。用「Boss 难度太高砍攻击力」层层递进：

- 回答1（凭感觉）：砍 5 点肯定简单些，试试看。
- 回答2（有逻辑）：满血抗 2 刀、第 3 刀死，砍 5 点后满血抗 3 刀、不满血仍抗 2 刀。
- 回答3（更完备）：算「容错次数」——满血 2 刀 + 吃药回满再 2 刀 = 容错 4；砍 5 点后满血抗 3 刀但吃药回不满仍能抗 2 刀，满血容错 +1、满血+一药容错也 +1。
- 继续追问：满血 vs 满血+一药？+1 药 vs +2 药？为什么砍伤害而不是加前摇/削韧性/多给药？追问逼你完善方法论。

## 为什么需要（三个重要性）

1. **保证设计一致性**：创意落地需要的人力/时间越多，越需要方法论（写诗靠灵感，拍电影有拍摄技法，长篇小说有「英雄之旅/推理十诫/戏剧三原则」）。反模式「加机制」：分身解谜 → 加二段跳 → 加怪物 → 加弹反 → 全删。方法论可判断某机制是不是纯负面（二段跳若不配合连携机制，会拉大间隙、减少一屏信息，与解谜目标冲突）。
2. **团队协作沟通的基础**：设计师怕「大气」这种词——你不知道对方心里的「大气」是啥。团队争论的依据是谁的方法论更完备、更经得起「挑战」(challenge：抛出观点+背后方法论，别人来挑战)。经得起挑战才达成一致。
3. **评估和修改的指导依据**：玩家反馈杂乱甚至互相矛盾。玩家从「客户」视角看局部，不同类型玩家需求不同（巴蒂尔四象限：杀手型只关心 PVP，PVE 对他只是拿装备的途径）。要有方法论才能判断哪些需求满足、怎么改、怎么验证，而不是「超过 50% 说难就砍」。

   - 案例：PVP 玩家抱怨「怪太难又不爆好东西还妨碍杀人」。若 PVE 只是前期拿装备 → 做竞技场；若 PVE 是为产生「牵引」→ 改怪物刷新/战斗/产出，让枪声=有好东西=聚集玩家=畅快 PVP（吃鸡空投就是牵引物）。没有方法论就只会头疼医头。

## 方法论 vs 创意（辩证收尾）

- 方法论来自对已有创意/现象的总结：第一个游戏、第一个手游都没有现成方法论。
- 越成熟领域方法论越完善；新兴领域方法论可能失效——水果忍者/愤怒的小鸟靠「滑屏」新操作产生新乐趣，套 PC 主机方法论反而错。此时比拼创意和悟性，能弯道超车。
- 只有方法论没创意 = 游戏没意思；只有创意没方法论 = 游戏做不出来。二者结合才是王道。

## 对我（前端 / 游戏方向）的可迁移点

- 这是 FTUE 那篇的上游：FTUE 讲「怎么设计新手引导」，这篇讲「凭什么说你这么设计是对的」——设计决策要能讲出「容错次数」式的可量化依据。
- 「挑战」机制搬进产品评审：任何设计提案附上方法论，让别人挑战；经不起挑战就回去想。
- 「加机制」反模式：每加一个功能前先问「它和核心体验目标一致吗？是不是纯负面？」。
- 玩家四象限 → 用户分层：不同用户需求天然冲突，别用「投票过半」做决策，先明确「这个功能不服务哪类用户」。

## 配套

- 同系列：FTUE 游戏新手引导设计（SIFU 案例与方法论）、好问题清单-做产品时的思考框架`,feishuUrl:"https://my.feishu.cn/docx/HXvWdUIZvoQkhvxDg2qc64aRntc"},{id:"fs-TV7Ad2Y70oXWUjxUKf9c1CiGn2V",category:"product",title:"像做菜一样制作关卡 ·《藏梦》设计心得",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"作者：姜晨（锈钻工作室关卡策划），皮皮关转载｜发布：2022-08-25｜原文：https://zhuanlan.zhihu.com/p/557562756 《藏梦》是一款以文成公主入藏为主线的国风推箱解谜独立游戏。作者…",body:`作者：姜晨（锈钻工作室关卡策划），皮皮关转载｜发布：2022-08-25｜原文：https://zhuanlan.zhihu.com/p/557562756

《藏梦》是一款以文成公主入藏为主线的国风推箱解谜独立游戏。作者把关卡制作比作做菜：用一堆无序的"食材"（素材特征）组合出完整有序的作品。

## 一句话

关卡制作分四步：备餐（收集/拆解素材）→ 设计菜单（定章节）→ 烹饪（做关卡/题眼/白模测试）→ 踩坑（美术进场后的碰撞问题）。核心是"题眼"——一个"情理之中、意料之外"的设定，让玩家在观察与尝试中自己找到解法，获得发现的成就感。

## 第一步·备餐（前期准备）

- 食材准备（资料收集）：收集主题相关资料作为食材。《藏梦》收集了入藏年代的社会风貌、建筑特点、神话传说、西藏美食等，作为设计想象的基础。
- 食材加工（元素拆分）：从素材提取可用于关卡的特征——配色、形状、结构、运动状态。转经筒 = 圆柱形 + 金属 + 转动 + 刻经文。
- 特征变关卡：这些特征用来构思题眼、做场景结构、影响美术风格。转经筒 → 五层可独立转动的圆柱大楼，逐层解谜，转对位置出现通道并用金属纹路把能量引到楼顶。
- 要点：关卡设计就是基于事物特征去想象延展；要比玩家看得更远更细，才能做出意想不到的设计。

## 第二步·设计菜单（确定章节）

- 玩家玩游戏像吃席，只有一道菜太单调。要归纳食材，定做哪些菜（章节数）、每道菜用什么食材（每章故事/元素/谜题机制）。
- 两个方向都行：整体推细节（先故事后玩法）或细节推整体（先玩法后套故事）。
- 难点与解法：主线元素能否挖出足够谜题需要制作中验证、很耗时。做法是先按章节量构思一半题眼，制作中边做边补齐另一半。
- 关键忠告：给想法充分沉淀、构建思维模型，切莫急着开工。做一半做不下去再换方向会浪费大量资源，中小团队可能被砍。策划被程序诟病"老改需求"，多半是自己没想明白就做了。

## 第三步·烹饪食材（关卡制作）

- 场景结构：3D 解谜不像《时空幻境》《传送门》房间独立，要按名胜地形设计场景结构、谜题房间、游玩动线，并在现实结构基础上适当变形。
- 题眼（最重要、决定上限）：

  - 定义：像《时空幻境》每关暗示通关技巧的标题。案例"洗脸10分/刷牙5分/烧水15分，最少15分钟完成"——题眼是"多任务可并行"。
  - 体验链路：观察尝试 → 主动对行为排序 → 推理出工作流 → 执行成功（正反馈）→ 成就感。让玩家自己找到路径是核心体验。
  - 必须是"意料之外、情理之中"：只情理之中会沦为工作流、失去探索乐趣；只意料之外却是硬加机制会让人觉得被戏耍。
  - 构思法：从特征里挖掘事物另一面。两扇门一把钥匙，改成第二扇反方向插入锁孔（利用钥匙两端形状不同），就有意料之外感。
- 递进式谜题：后面的谜题基于前面的变化而来（《时空幻境》：时间倒退能力 → 不受倒退影响的怪 → 后退时间才逆流）。带来新鲜感、降低学习门槛。设计从宏观到微观：先定递进框架，再细化题眼和出现顺序；机制方向更改要慎重（牵一发动全身）。
- 完善谜题（给题眼包装）：别直接展示题眼=剧透。用建筑特点填充与题眼相关的简单工作流，让题眼在流程靠后出现（抖包袱前铺垫）。工作流控制四点：

  - 复杂度：不太简单（无聊）也不太繁琐（疲惫、题眼失焦）。
  - 流程时长：推箱速度、机关间距等，要放角色反复测试定度。
  - 相关性：工作流要与题眼相关（别"给玫瑰配芭蕉叶"）。
  - 功能性：简单题眼可用工作流误导（思维惯性：一直向右走下次还向右，魔术手法）；难题眼可加暗示降低难度。
- 流程：整理功能需求给程序 → 搭白模 demo（无美术包装的关卡）→ 团队试玩、按反馈调整 → 美术介入包装。

## 场景搭建小技巧（解决视野问题）

第一/三人称视野局限在前方扇形，看不到墙后或身后：

- 动线设计：让玩家第一次碰开关时，触发的机关就在视野内（按重要度/频度取舍）。
- 摄影机视角：灵活调视角，如上下层频繁切换时增加摇臂长度。
- 记忆锚点：关键结构用突出的颜色/亮度/形状暗示（"不穿校服的同学格外显眼"）。
- 视野矛盾：策划想拆墙看机关、美术觉得不美观 → 给完整建筑加满足视野的破损："视野不够，破损来凑"。

## 踩坑经验（美术进场后的碰撞问题）

- 常见坑：能跑通的 demo 一旦美术资源进来就出现中断流程的碰撞 bug，作者约 1/3 时间花在修 bug，每关都要重操一遍。
- 根因：美术摆模型时不明确碰撞关系，与原有冲突；让美术短时间搞懂每个设计细节不现实。
- 解法：① 原画出概念图时就沟通评估风险、告知注意事项；② 美术搭建尽量与 demo 严丝合缝，只用 demo 的碰撞、取消装饰物碰撞；③ 若场景结构与 demo 出入大，策划先调整 demo 再交给美术加工。
- 推箱解谜对精度要求极高——木板高出 10cm 都可能中断流程。`,feishuUrl:"https://my.feishu.cn/docx/TV7Ad2Y70oXWUjxUKf9c1CiGn2V"},{id:"fs-B9hLdNbx2ot2wKxPvw4cqLyAnBh",category:"product",title:"游戏社会学 · 网络游戏社会等级的构建与维系",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"作者：李红袖（青花会游戏百科），转载于 GameRes 游资网｜发布：2022-08-30｜原文：https://mp.weixin.qq.com/s/gN_E8j-ttyFb4dlwUuIQxg 网络游戏≈虚拟社会，玩…",body:`作者：李红袖（青花会游戏百科），转载于 GameRes 游资网｜发布：2022-08-30｜原文：https://mp.weixin.qq.com/s/gN_E8j-ttyFb4dlwUuIQxg

网络游戏≈虚拟社会，玩家团体内必然形成社会等级（不可能绝对平等）。陌生人之间如何从零构建等级、又靠什么维系？核心是一种人类学机制——"慷慨互惠"：不要求回报的利他赠予。谁持续提供"使用价值"，谁就积累声望与地位；而关系一旦"等价交换"达到平衡就会淡化，所以中心人物必须持续赠予，让关系长期处于"不平衡"，团体才能存续。

理论来源：马歇尔·萨林斯"慷慨互惠"、马林诺斯基"纯馈赠"、夸富宴(potlatch)、K.E. Read《Leadership and Consensus in a New Guinea Society》。

## 一、社会等级构建的三种启动方式（不考虑"团体迁移"）

1. 现实社会等级的代入：现实中高社会等级 + 能让别人信以为真 → 直接获得游戏内高等级（名人在粉丝中尤其明显）。关键洞察：能代入的不是"资产"而是"影响力"——现实资产多的大佬低调就没人追随，顶大学生的"创收潜力"也难代入。**游戏评判标准与现实不一致：影响力可直接转化，资产需中间手段。**
2. 个人话术：巧舌如簧者在陌生人中靠演说划出小圈子、让人感到可靠/有安全感/以为你有能力（是不是真的不重要），从而确立地位。
3. 慷慨互惠（游戏公司可深度干涉的一类）：萨林斯式"利他交换"——回馈纯属自愿，馈赠方对回馈方式/价值/时间不作要求。类似夸富宴：分散财产提升声望。

### 慷慨互惠的 4 项常用内容

- 信息：稀有资源坐标、BOSS 攻略、角色 build、版本囤货、掉落率等。"百科型玩家"不图回报答疑，随信息量与需求度积累等级。
- 游戏表现：付出劳动力分担他人压力（5人本法师输出40%+、20人团德鲁伊独治疗全团）。叠加自媒体/官方赛事可质变（一夜成名）。
- 虚拟物品（含游戏货币）：来源=氪金或花时间。启动后维系只有两条路——持续分发，或展现令人信服的组织/调解能力。只启动不维系 → 等级快速瓦解。
- 现实物品/货币：现实赠礼甚至送钱。MMORPG 建帮会需买"证书"，建团体本身就是慷慨互惠，创建者默认最高等级。
- 反直觉：启动速度与稳定性并非 4 项依次变强。由"可靠信息分享者"和"能调度虚拟物品的管理者"创建的团体，稳定性可能比"花钱维系"的更高——后者要求高技术/高在线、把游戏变味；前者持续分享准确及时的信息/展现技巧，会成 KOL 持续吸引成员。

## 二、游戏中经济行为的逻辑（game ≠ 现实市场）

- 现实资本公式 M→C→M'（资金→商品→售出获利）；多数玩家（排除倒卖工作室）在游戏中的行为是 **C→M→C'**（虚拟物品换游戏币，币再换所需物品/服务，如剥皮卖皮换金币买药水）。
- 推论：**游戏货币不该是经济行为的"终点站"、更不能是"游戏目的"，而应是换取其他物品的通道**——设计上要鼓励"多花钱"而非"攒钱"。所以禁止现金交易的游戏中，玩家收到契合装备大概率自己用而非卖钱：游戏里更看重物品/服务的**使用价值**，用虚拟物品做慷慨互惠也更有效。
- 双方视角差：施予方关注"自己的付出"，受惠方关注"使用价值"；随社会距离拉近，受惠方才越来越看重背后成本（亲密关系手作礼物即使不值钱也打动人）。→ 团体早期中心人物须持续提供高使用价值的物品/服务；对"老熟人"则要送能显示投入成本的礼物。
- 慷慨互惠换到的不只是等级，还有他人的"劳动力/使用价值"（参团、捐物资）。**投入成本 = 想和别人一起玩的意愿**（"不想让这个家散了"），且成本要让成员直观看到。
- 游戏 vs 现实：现实是"先控制生产资料→控制劳动者"；游戏是"**先让普通玩家信服（靠慷慨互惠提等级）→ 才能带他们做活动**"。

## 三、"再分配"与"持续性的慷慨互惠"（维系机制）

- 再分配 = 物资汇聚后按规则分配（部落酋长分食物；魔兽早期40人本战利品按 DKP 分配）。物质上让成员硬件最大化提升、团体持续发展；社会上**再分配是"加固次级成员对中心管理者信任的仪式"，也是管理者人格魅力与管理能力的展示**。
- 为什么必须"持续慷慨互惠"？K.E. Read：送出礼物=产生债务，只要没完全偿还，关系就持续"不平衡"——"债权人"有威势，"负债者"谨小慎微（吵架爱翻旧账就是提醒对方仍是负债者）。礼物一旦完全偿还、关系平衡，关系就淡化甚至结束（"等价交换"完成关系即终止；商贩"便宜点卖你""送根葱"就是刻意制造不平衡建立长期关系）。
- 同理玩家若通过参团/捐物资让与管理者的关系"达到平衡"，依赖感消失、离开概率大增。所以高等级者必须持续慷慨互惠，让普通玩家始终有依赖团体的理由。

## 四、对游戏设计的 6 条运用（前提：团体长期存续有助减缓流失）

1. 团体福利重"使用价值"与"可持续性"。反面：魔兽"暗色凤凰"坐骑——使用价值低、可替代性强、不可持续。
2. 内置合理/公平/透明的"再分配"机制让分配更信服（可查分配记录、内置输出/治疗/出勤统计）。
3. 团体活动产出额外可再分配奖励，且要"集体性 + 消耗快"。反例：魔兽《争霸艾泽拉斯》《暗影国度》用"个人拾取"强替"队长分配"削弱公会再分配，虽消除分配矛盾但参团人数与活跃公会锐减（作者声明非全盘否定，流失原因是多方面的）。
4. "弱社交/不社交"游戏应避免任何交易行为、团体也不能有"再分配"功能——交易/交换都可能成为社会关系的起点。
5. 货币"赛季化"（大胆设想）：定期清零或限制带入下赛季货币量缓解通胀，需配合"可购商品/携带上限/产出"多处设计。
6. （超出范围）鼓励虚拟物品↔现金交易（"搬砖"卖点）——门槛高，只有背景雄厚的大公司能平稳运作。`,feishuUrl:"https://my.feishu.cn/docx/B9hLdNbx2ot2wKxPvw4cqLyAnBh"},{id:"fs-WfO9dyzacogRTwxbeqXc2My7neg",category:"product",title:"读书内容工作台 · 对标爆款 + 落地（路小垚）",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"来源：微信文章「我在DeepSeek Harness里搭了个自媒体工作台，一条灵感直接出稿」（多森AI编程，2026-12-02，https://mp.weixin.qq.com/s/bwCRdZsXz6n3a5mvlW…",body:`> 来源：微信文章「我在DeepSeek Harness里搭了个自媒体工作台，一条灵感直接出稿」（多森AI编程，2026-12-02，https://mp.weixin.qq.com/s/bwCRdZsXz6n3a5mvlWKaYg）  
> 需求：我也要做一个类似的工作台，我是读书博主，要符合我的设定，最好找对标、参照爆款做。  
> 整理：2026-12-03｜性质：**已落地 demo**——个人网站子应用 \`/apps/readingdesk\`（\`public/apps/reading-desk/index.html\`），React 站微前端 vanilla 子应用，localStorage 存本机。  
> 入口：导航「私人花园 → 写作」；构建通过、浏览器实测六个模块全部可用、零 JS 错误。


## 一、原文章给的是什么

公众号作者用 dsh-media-desk 插件在 DSH 里搭了个自媒体工作台，把「选题、写作、排版期、看数据」从四件事摆到一页。五块结构：

1. **灵感墙**：一句话想法先记成卡片，别让它躺在备忘录烂掉
2. **一键成稿**：选体裁 + 风格，出稿 + 分镜 + 封面（AI 代笔）
3. **状态分类**：灵感 / 大纲 / 草稿 / 待发布 / 已发布 五格，半截稿有落脚点
4. **排期**：日历按天铺开
5. **复盘 + 风格**：三平台数据拉一起看，建议「写进规则」变成下次约束；风格库可喂自己的账号学

作者自己的结论很清醒：它给的是**能改的初稿，不是能发的成稿**；真正值钱的是骨架；风格要喂自己的文章才像你；它不替你选题。


## 二、对标爆款：读书号的打法（搜索整理）

### 定位

- 读书赛道常青但拥挤，**纯摘抄式读书笔记已经没机会**。
- 要窄而准：切人群（职场人 / 宝妈 / 学生）或切场景（通勤听书 / 睡前阅读），不要泛做「分享读书」。
- 路小垚现有定位（温柔拆解派）：把一本书里最扎心的那句话，放进你正在经历的场景，再轻轻问一句"你呢？"——正合"以小见大"。

### 选题（核心武器）

- **搜索型选题是基本盘**：80% 标题是「书名 + 数字观点」结构——《被讨厌的勇气》|让我不再内耗的 3 个观点。用户搜书名（自带流量）+ 观点句扎心（收藏）。
- **7 类不用讲完整本书的选题方向**：单点切入（主粮）、场景书单（收藏率极高）、阅读方法（受众比书还大）、反向推荐（互动最高、对事不对人）、原文解读、阅读状态/环境（图文尤佳）、对比阅读。
- **一本书的 5 种讲法**：金句摘抄版 / 思维导图版 / 对比阅读版 / 实践应用版 / 封面模仿版——同一本书反复产出，降低创作疲劳。
- **主题周机制**：每周聚焦一个关键词，3 篇一组（总览 / 深读 / 实操）。
- 切口越小，传播越广；一本书能拆十条内容。

### 呈现与分发

- **封面第一原则：观点大于书名**。上半部书/插画，下半部 10–14 字观点大字（不是书名），固定色系字体，信息流里一眼认出；风格至少固定 1 个月。
- 关键词：正文前 100 字出现「读书笔记 / 推荐 / 感悟」中两个；结尾 3–5 标签，必含 \`#读书笔记 #小红书读书\` + 一个垂直词（如 \`#女性成长书单\`）。
- 发布时间：早 7–8 点或晚 8–9 点（路小垚习惯晚上统一发布 → 工作台默认 20:00）。
- 数据阈值：点击率 > 15%、完读/互动率 > 45% 算好笔记，复制其封面/标题/首段写法。

### 误区

- 不是所有书都适合拆卡片：小说散文不适合，观点密集的非虚构（心理/认知/成长/商业）才适合。
- 一页超 150 字就读不下去；风格每周一变账号调性就散。


## 三、关键判断：为什么不照搬「一键成稿」

文章最亮眼的是 AI 替你写稿。但这正好撞上知野/路小垚的**知识系统红线**——「是我学的，不是 AI 学的」；能力地图里只放问题和本人写的内容，答案绝不替填。

所以这个工作台做了个刻意的反向设计：

> **只生成骨架，观点留空由本人写。**

工具给的是结构、爆款公式、检查清单；观点位、开头钩子、结尾反问全部留空，等他自己填。这是你的号，不是 AI 的号。既拿到了文章说的"值钱的是骨架"，又不越界替他成稿。


## 四、落地的工作台长什么样（六个模块）

视觉：米白纸张 + 朱砂/青苔点缀的"书房"质感，与网站暗色霓虹主站形成反差；响应式、离线可跑、零依赖。

| 模块 | 功能 | 对标来源 |
|-|-|-|
| 概览 | 四类统计 + 五步入口 + 状态流转条 + 本周主题 | 原文状态分类 |
| 灵感墙 | 一句话速记（书名/类型：金句·触动·问题·场景）、快捷句式、筛选、复制、→变选题 | 原文灵感墙 + 痛点"想了很多没记录" |
| 选题库 | 7 类选题方向、一本书 5 种讲法、『书名+数字观点』标题生成器、选题状态流转、**骨架编辑器（观点留空）** | 爆款方法论 + 原文一键成稿的反向改造 |
| 排期 | 月历点日期排期、主题周关键词、默认晚 20:00 | 原文排期 + 主题周机制 |
| 复盘 | 数据录入、点击率>15%/完读>45% 预警、最优置顶、**写进规则** | 原文复盘建议 |
| 风格 | 路小垚风格档案可编辑、封面公式、喂自己的内容样本、规则沉淀 | 原文风格页 |

骨架编辑器内的发布前检查清单会动态带上复盘「写进规则」的结论——数据真的能改下一篇。

## 五、怎么用 / 后续可加

- 现在就能用：\`mywebsite\` 项目 \`/apps/readingdesk\`，数据存本机浏览器（换浏览器不同步，需导出/迁移）。
- 能做 demo 后续：把「骨架编辑器」接大模型做成真·半自动（仍守观点留空红线）；复盘支持粘贴小红书创作者中心 CSV；数据从 localStorage 迁到飞书 Base 实现跨端。
- 500 粉路径建议：先用工作台把「被讨厌的勇气 / 认知觉醒」各拆 5 种讲法攒出前 10 条，全用同一封面模板测数据，再按点击率>15% 复制爆款结构。`,feishuUrl:"https://my.feishu.cn/docx/WfO9dyzacogRTwxbeqXc2My7neg"},{id:"fs-V7FTdo0pfoensoxiLuuc23oyn2f",category:"product",title:"骨架整理台 · 学习知识与图谱两处补完",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"需求原话：我在学习知识和知识图谱里需要 AI 帮我整理骨架，我自己填，但是其他不需要，所以你帮我补充完整。 整理：2026-12-03｜性质：**已落地 demo**——个人网站子应用 `/apps/skeleton`（…",body:`> 需求原话：我在学习知识和知识图谱里需要 AI 帮我整理骨架，我自己填，但是其他不需要，所以你帮我补充完整。  
> 整理：2026-12-03｜性质：**已落地 demo**——个人网站子应用 \`/apps/skeleton\`（\`public/apps/skeleton/index.html\`），vanilla 静态子应用，localStorage 存本机。  
> 设计红线：知野只整理骨架、只列问题，**绝不代填答案**。这延续知识系统玩法 v2 的核心——"知识地图里属于他的只能是问题和他自己写的内容"，"是我学的，不是 AI 学的"。


## 一、为什么砍掉读书工作台那套

上一轮做了读书内容工作台（爆款方法论 / 标题生成 / 排期 / 复盘 / 风格）。这一轮用户明确收窄：**那些"其他"不需要**，真正要的就是一件事——AI 整理问题式骨架、自己填答案，而且要落在「学习知识」和「知识图谱」这两处。

判断：不辩解、不保留花哨功能，直接做一个纯粹的骨架工具，并把入口接进两处已有页面，形成闭环。

## 二、两处现状与缺口

| 位置 | 现状 | 缺口 |
|-|-|-|
| 知识图谱 \`/graph\` | 322 个问题式骨架节点（飞书同步）+「我的答案」自填 + 导出备份 | 骨架是静态的，图谱里没有的知识点不能现场整理 |
| 学习知识 \`/knowledge\` | 纯笔记列表 + 阅读模态，无骨架模式 | 完全没有"骨架 + 自填答案"能力 |

## 三、落地：骨架整理台

独立子应用，暗色科技风（与主站一致），功能：

1. **生成骨架**：输入主题 + 选领域 → 按方法论列 6 道问题，**答案全部留空**
2. **四套领域模板**（都是问题）：

   - 通用六问：是什么 / 为什么需要 / 核心机制 / 怎么用 / 辨析对比 / 追问
   - 前端技术：定义痛点 / 用法 API / 底层原理 / 踩坑 / 方案对比 / 项目落地（对齐 T2 带问题阅读套路）
   - 读书拆书：解决什么问题 / 读前我的答案 / 书里怎么答(标页码) / 合上书我的答案 / 认知差 / 哪句戳中我+场景（对齐 studio 的 T2 模板）
   - 产品与想法：给谁+痛点 / 核心流程 / 竞品差异 / 数据指标 / 风险边界 / 新想法
3. **每题可编辑**（问题文字 contenteditable）、增删问题
4. **自己填答案** + 掌握度标记（○待学 / ◐在学 / ✓已掌握）
5. **本地持久化**：localStorage，刷新关页不丢；顶部进度条「N / 6 已填」
6. **导出**：Markdown（问题 + 掌握度 + 答案）、JSON 备份 / 恢复 / 合并导入
7. **带主题进入**：从知识库文章、图谱节点跳过来时预填主题（sessionStorage \`skeleton-prefill\`）

## 四、两处接入（闭环）

- **知识库页 \`knowledge.jsx\`**：

  - 顶部工具栏加「✦ 骨架整理台」按钮
  - 文章阅读模态里加「用这篇整理骨架（答案自己填）→」，按文章分类自动选领域（reading→读书 / product→产品 / tech,frontend→前端）
- **知识图谱页 \`graph.jsx\`**：

  - 答案栏加「✦ 整理新知识点骨架」按钮（图谱里没有的知识点现场整理）
  - 选中节点的侧栏加「✦ 展开成六问骨架」，把节点主题（去掉问号）带进整理台深挖
- **导航 \`nav.js\`**：知识库下拉加「骨架整理台」
- **\`apps.js\`** 注册 \`skeleton\` 应用（big + isolate iframe）

## 五、验证

浏览器实测全通过、零 JS 错误：生成 6 问、填答案、标掌握度、刷新持久化、导出 Markdown 含答案、从知识库带主题预填。

## 六、数据说明 / 后续

- 数据只在当前浏览器 localStorage，换设备不同步——用顶部「备份 JSON / 导入备份」迁移。
- 这套与图谱页的「我的答案」（key \`graph-my-answers-v1\`）是两套独立数据：图谱页用于已同步的 322 节点，整理台用于现场整理的新主题。
- 若以后要把整理台生成的骨架正式并入飞书图谱，走 \`scripts/sync_feishu.py graph\` 那条链路（在飞书 mindnote 加节点 → 同步）。`,feishuUrl:"https://my.feishu.cn/docx/V7FTdo0pfoensoxiLuuc23oyn2f"},{id:"fs-V55Edrk15opZbqxmhssczX5Nn3e",category:"product",title:"小红书数据打通 · 飞书单一数据源（路小垚）",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"背景与判断 需求：接小红书；飞书图书记录里应该也有小红书复盘；整理打通或只留一份，不要东一个西一个。 现状盘点：小红书数据原本分散在**三处**： 飞书「个人读书记录」多维表格（`PVZybh760axmC4shYLic…",body:`## 背景与判断

- 需求：接小红书；飞书图书记录里应该也有小红书复盘；整理打通或只留一份，不要东一个西一个。
- 现状盘点：小红书数据原本分散在**三处**：

  1. 飞书「个人读书记录」多维表格（\`PVZybh760axmC4shYLicThUvnte\`）：「小红书笔记流水」43 条真实数据（小眼睛/点赞/收藏/评论/转发/日期/对应书名/备注/内容类型）、「小红书笔记库」16 条（选题/草稿/阶段/复盘备注）。
  2. 网站读书工作台 \`reading-desk\` 的复盘模块：本地 localStorage 手填（标题/曝光/点击率/完读/涨粉），与飞书完全脱节。
  3. 飞书文档「小红书工作流程 SOP v1」（方法论，非数据）。
- 关键事实：**小红书没有开放数据接口**。插件市场唯一相关的是设计素材类，读不到个人笔记数据。合规路径只有创作者中心导出 Excel/CSV。
- 原则：只留一份 = 飞书表格做唯一数据源；工作台改成只读视图；提供 CSV→飞书导入通道。守红线——AI 不做复盘判断，只忠实呈现数据。

## 落地方案

1. **同步脚本**\`scripts/sync_xhs.py\`

   - 从飞书两张表拉数据 → 生成 \`public/apps/reading-desk/xhs-data.js\`（\`window.XHS_DATA\`）。
   - 字段对齐：小眼睛/点赞/收藏/评论/转发/收藏率(=收藏÷小眼睛)/日期/对应书名/内容类型/备注。
   - 只读飞书，不改飞书。
2. **工作台复盘改造**\`public/apps/reading-desk/index.html\`

   - 移除本地手填表单，复盘页改成展示飞书同步数据的**只读视图**。
   - 顶部来源卡片：飞书·个人读书记录 + 同步日期 + 条数 + 打开表格链接。
   - 表格按收藏数排序，🏆置顶；收藏率颜色分级（高绿低红）；保留"写进规则"沉淀本地写作规则。
3. **导入通道**\`scripts/import_xhs.py\`

   - 小红书创作者中心导出 CSV/xlsx → 写进飞书「小红书笔记流水」。
   - 表头中英文别名自动映射；按「标题+日期」去重；支持 \`--dry-run\` 预览；分批 50 条写入。
   - 明细：\`python scripts/import_xhs.py 导出.csv --dry-run\`，确认后去掉 \`--dry-run\` 写入。

## 日常用法（闭环）

1. 小红书发完笔记 → 创作者中心导出数据（或直接手工在飞书表记一行）。
2. \`python scripts/import_xhs.py 导出.csv\` → 进飞书表格（唯一账本）。
3. \`python scripts/sync_xhs.py\` → 刷新工作台数据文件。
4. \`npm run build\` → 网站更新。

- 铁律：**数据只在飞书记一次**，工作台不手填，避免东一个西一个。

## SOP 里的复盘口径（对齐）

- 每周只记一个数：**收藏数**（SOP 第 8 节）。收藏 > 点赞说明内容有用，值得复用模板。
- 一篇收藏破 100，立刻用同模板再写 3 篇。
- 复盘结论通过"写进规则"沉淀，进入下次写作检查清单。

## 备注

- 收藏率阈值：本次用 ≥20% 绿、≥8% 中、<8% 红（工作台展示分级，非 SOP 硬指标）。
- 概览页的"已发布"仍读本地选题库（选题跟踪语义），与飞书流水（发布数据语义）不冲突，未改动。`,feishuUrl:"https://my.feishu.cn/docx/V55Edrk15opZbqxmhssczX5Nn3e"},{id:"fs-OfUydATyPoa8dnxcOi8cobtunac",category:"product",title:"读书工作台定位纠正 · AI 写初稿不是只给骨架（路小垚）",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:'起因：我把两个场景的红线搞混了 用户明确纠正三点： 骨架整理台（学习知识/知识图谱）做了，是对的 → 保留不动。 读书小红书博主工作台的**理念错了**——不该"只有骨架不填内容"。那是学习场景的红线，套到内容创作场景是…',body:`## 起因：我把两个场景的红线搞混了

- 用户明确纠正三点：

  1. 骨架整理台（学习知识/知识图谱）做了，是对的 → 保留不动。
  2. 读书小红书博主工作台的**理念错了**——不该"只有骨架不填内容"。那是学习场景的红线，套到内容创作场景是定位出入。
  3. 读书博主工作台是要做的。
- 复盘：此前把「AI 只整理骨架、答案自己填」这条学习场景规矩，错误套到了读书工作台，做成"观点留空由本人写"。内容创作场景恰恰相反——AI 应该把内容**写出来**。

## 两个场景的边界（重要，以后别再混）

| 场景 | 工具 | AI 的角色 |
|-|-|-|
| 学习知识 / 知识图谱 | 骨架整理台 | 只列问题、答案自己填（学习必须自己过脑子） |
| 读书内容创作 | 读书工作台 | 把初稿写出来（标题/正文/金句卡/标签），你在上面改 |

## 落地改动（reading-desk）

- 核心：把「骨架编辑器（观点留空）」整体换成「**AI 初稿生成器**」。
- 输入：书名、触动的那句话（原文金句）、真实场景、选模板（T1金句拆解/T2问题回答/T3场景共鸣）。
- 输出：**全部填好**——3个标题（我视角/反常识/数字观点）+ 四段式正文（200–400字）+ 3张金句卡 + 标签。
- 双引擎：

  - 内置 SOP 引擎（默认）：把路小垚方法论固化成可执行成稿规则，离线可用、不花钱。
  - 可选 DeepSeek key（填了才启用）：走真大模型 \`/chat/completions\`，key 只存本机；调用失败自动回退本地引擎。
- 理念文案同步改：概览铁律、apps.js 描述、选题列表"骨架→初稿"、"写骨架→写初稿"。
- 顺手修了一个潜伏 bug：newTopic 传的对象无 id 导致保存失效，openSkel 里补 id。

## 生成引擎对齐的 SOP 要点

- 定位：不写书评，写"一个没时间的人怎么读"（囤书+带娃+写代码）。
- 四段式文案：具体场景 → 书里那句+第一反应 → 我自己的事 → 真问题。
- T1 收藏高、T2 最容易出收藏、T3 最容易出转发。
- 金句卡一行≤14字；标签含 #读书笔记 #小红书读书 + 垂直词。
- 你给"真实"（书名/那句话/场景），AI 给"结构"——最后那句真话由你定。

## 验证

- 浏览器实测：三模板产出不同正文、标题/正文/金句卡/标签全部填好、保存到选题显示"初稿✓"、刷新持久化、重开可见初稿，零 JS 错误。
- \`npm run build\` 通过。`,feishuUrl:"https://my.feishu.cn/docx/OfUydATyPoa8dnxcOi8cobtunac"},{id:"fs-O14od7RsOoUKVgxaIXicRGG4n9f",category:"product",title:"读书工作台全流程重构 · 书→笔记矩阵→7步流水线（路小垚）",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"日期：2026-12-03 项目：`D:/5reactProject/mywebsite`，应用 `public/apps/reading-desk/index.html` 线上：`https://lubo-fline.…",body:`日期：2026-12-03  
项目：\`D:/5reactProject/mywebsite\`，应用 \`public/apps/reading-desk/index.html\`  
线上：\`https://lubo-fline.github.io/wujie/#/apps/readingdesk\`

## 缘起

用户明确：要全流程工作台，不只是单点工具。原话拆出的完整链路——  
记录灵感 → 选题 → 爆款标题 → 教拍照/拍视频给脚本 → 结合照片生成封面配图 → 直接给正文或优化我写的 → 评论互动钩子 → 复盘。  
业务节奏：**一本书先做「新书装修」，再做读书笔记（两篇），可加「金句感受」或「纯金句」**。  
风格规则：**每个主题（书）风格可以不一致，但同一主题要保持一致。**

## 核心设计（v2，数据键 rd-desk-v2）

从「扁平六 tab 工具集」重构为「以书为核心」的两层结构：

- **书（books）** = 项目。含书名/作者/状态/封面/**绑定的风格 styleId**/笔记列表。
- **笔记（posts）** = 每本书下的产出。类型：新书装修 / 读书笔记×2 / 金句感受 / 纯金句。
- **一键排笔记**：默认生成 4 篇（新书装修 + 读书笔记① + ② + 金句感受）。
- **风格锁定**：书绑定一套风格（调性/标签/配色/示例），该书所有笔记生成时读取它 → 同主题一致；不同书绑不同风格 → 主题间可不同。风格库可增删改。

## 每篇笔记的 7 步流水线（wizard）

1. **灵感选题**：灵感/那句话/触动点 + 这篇的角度。灵感池可一键「变成某书的笔记」。
2. **爆款标题**：生成 3 个（我视角/反常识/数字观点），点选主标题。结构「书名｜数字观点」。
3. **拍摄脚本**：图文/视频切换，每类笔记内置分镜——机位构图/光线/道具/配文。新书装修=开箱书封特写等；读书笔记=划线页/笔记本书写等；金句=金句页/手写卡等。
4. **封面配图**：上传自己拍的照片（压缩到 900px 存本机），Canvas 合成 3:4 小红书封面，4 模板（观点大字/金句卡/杂志风/新书开箱），可导出 PNG。全程纯前端，无后端。
5. **正文内容**：两种用法——① 直接生成完整初稿（按笔记类型+风格）；② 贴自己的原稿，按本书风格优化结构+补钩子+标签。本地 SOP 引擎离线可用，可选填 DeepSeek key 走真大模型。
6. **互动钩子**：6 类（提问/投票/收藏/连载/争议/身份），勾选后可一键复制文案；标签按本书风格预填。
7. **发布排期**：定日期时间（默认 20:00）+ 状态。

## 复盘（单一数据源，不变）

飞书「小红书笔记流水」43 条真实数据只读展示，收藏率核心，按收藏数排序、🏆置顶、写进规则。  
数据链路：\`sync_xhs.py\`（飞书→xhs-data.js）→ 构建 → 复盘页读取。不要在两处各记一份。

## 技术要点 / 踩坑

- 单文件 vanilla 应用，localStorage 键 \`rd-desk-v2\`（与旧 v1 隔离）。
- 封面 Canvas 用 \`wrapText\` 手动折行，宋体大字；照片先 shrink 到 900px JPEG .72 再存，避免 localStorage 爆。
- 修过的 bug：① \`renderDash\` 里 map 误写 \`return p.bid=b.id; return p\`（第二个 return 不可达）→ 改 \`p.bid=b.id;return p\`；② 步骤切换未保存当前 pane → 上一步/下一步/tab 点击前先 \`collectPane()\`；③ 按钮 class 笔误 cinnamon→cinnabar。
- 发布：原 \`publish-dist-reuse.mjs\` 用整树替换，489 文件 POST tree 偶发 422 超时。新增 \`publish-dist-incr.mjs\` 用 **base_tree 增量**（只提交变化的 4 个文件）成功；关键文件回读 3/3 匹配。

## 验证

CDP 浏览器实测 13 项全过、零 JS 错误：建书/选风格/一键排 4 篇/进流水线/生成 3 标题/拍摄脚本图文↔视频切换/封面 canvas 渲染+模板切换/正文生成+原稿优化/6 钩子勾选/排期/保存持久化/复盘 43 行/风格库 3 套。封面单独导出 PNG 目视确认（米白+朱砂条+宋体大字+副标题）。

## 落地三处

- 源码：apps.js 描述更新为全流程版。
- 线上：dist 增量发布到 wujie 仓库，远端确认 83508 字节新版，Pages 构建后生效。
- 本笔记：本地 kb + 飞书产品分类（待同步）。`,feishuUrl:"https://my.feishu.cn/docx/O14od7RsOoUKVgxaIXicRGG4n9f"},{id:"fs-Rko3d2Uh4owhBexJyoWcucStnmd",category:"product",title:"公众号心理情感工作台：爆款 SOP 调研与落地",date:"2026-12-04",tags:["产品与想法","飞书同步"],desc:"· 知野 定位：公众号心理情感垂类全流程工作台。**不是小红书读书工作台的换皮**，而是按多份 10万+ 情感号拆解提炼的 SOP 重做信息架构。 一、为什么不能照搬小红书 | 维度 | 小红书读书笔记 | 公众号心理情…",body:`> 2026-12-03 · 知野  
> 定位：公众号心理情感垂类全流程工作台。**不是小红书读书工作台的换皮**，而是按多份 10万+ 情感号拆解提炼的 SOP 重做信息架构。

## 一、为什么不能照搬小红书

| 维度 | 小红书读书笔记 | 公众号心理情感号 |
|-|-|-|
| 核心价值 | 一书一组笔记、视觉呈现 | **情绪价值 > 信息价值**，让读者被说中、愿意转发 |
| 内容单位 | 3:4 图文笔记，200–400 字 | 1200–1800 字长文，深度共鸣 |
| 选题 | 书名 + 金句 | **社会情绪锚点**（年龄焦虑/原生家庭/亲密关系/自我接纳） |
| 结构 | 四段式、拍摄脚本 | 四段情绪路径 + 三类结构模板 |
| 封面 | 3:4 竖图 | 900×383 横版头图（2.35:1） |
| 传播 | 收藏、评论 | **社交货币**：转发 = 表达立场 |
| 复盘 | 小眼睛/点赞/收藏 | 打开率 / 完读率 / 分享率 / 互动率 |

## 二、调研来源与关键结论

### 1. 情感号 10万+「四维驱动破圈模型」

来源：《破圈之道：从“他者”视角解构情感类公众号10万阅读量的方法论》

- 爆款三特征：**议题公共性（社会性情绪议题，非私人琐事）、情绪极性高（愤怒/委屈/释怀/觉醒）、身份认同强**（构建“我们”群体）。
- 选题策略：锚定“社会情绪锚点”，来源 = 社会热点衍生 / 代际冲突 / 阶层焦虑。
- 叙事结构：**三段式情绪曲线**——压抑期 → 爆发期 → 觉醒期；觉醒期加入可操作建议。
- 语言风格：口语化 + 金句化双引擎，**约每 300 字一句可独立传播的金句**，主动设计“可截图段落”。
- 传播机制：社交货币 + 裂变设计 + 社群预热 + 多平台分发。
- 非内容要素：人设信任背书（真实感 > 完美人设）、发布时间与节奏（周五晚～周日早，每周 2–3 篇）。

### 2. 情感自媒体创作工作流：四阶段情绪路径

来源：《公众号和小红书情感自媒体创作工作流：4个模块加大纲Skills》

- 选题诊断卡：**话题 / 情绪触发点 / 目标人群隐痛 / 反常识角度 / 可输出的行动建议**。
- 人群画像三要素：身份标签（年龄+角色+处境）/ 核心困扰 / 隐藏渴望。
- 选题质量四维：**情绪浓度 / 代入感 / 讨论空间 / 可执行性**。
- 四阶段情绪路径与字数占比：

  - 共鸣（我也是）15–20%
  - 正常化（原来不止我）10–15%
  - 认知重构（原来可以这样想）35–40%
  - 微小行动（我可以试试）20–25%
- 开头 30 字内出现情绪触发点；结尾落在行动，不落在感慨。
- 三种结构模板：**痛点解构型 / 认知颠覆型 / 情绪疗愈型**。
- 开头钩子四公式：痛点暴击 / 数据冲击 / 悬念提问 / 场景代入。
- 结尾三类型：行动型 / 认同型 / 开放型。

### 3. 公众号爆款流水线 SOP

来源：《公众号爆款文章制作全攻略：从0到10万+的实战方法论》

- 选题定生死：痛点导向 + 情绪共振 + 热点借势；公式 = 特定人群 + 具体场景 + 痛点/热点。
- 标题决胜负：痛点+解决方案 / 反常识+悬念 / 数字+收益；避免标题党。
- 开头黄金 30 字：痛点场景 + 建立共情 + 给出承诺。
- 正文：清单体/小标题；每讲一个观点配真实案例；一段不超过 3–5 行。
- 结尾：金句总结 + 情绪升华 + 互动引导。
- 排版：字号 15–16px；行距 1.75–2；一屏加粗 ≤2 处；每 500–800 字插图。
- 复盘四指标 → 四个动作：打开率低→标题封面；完读率低→开头结构；分享率低→情绪价值；互动率低→系列选题。

### 4. 篇篇 10万+ 账号拆解：四大常青方向 + 标题四机制

来源：《篇篇10万的账号，我用飞书豆包拆解复刻，30分钟做完30天内容》

- 垂类定位：**成年人情绪疗愈 + 人生金句**。
- 四大常青方向：快乐秘诀 / 婚姻相处 / 自我接纳 / 停止内耗。
- 标题四机制：**数字+秘诀 / 反常识判断 / 情绪共鸣 / 短句金句**。
- 内容策略：不追热点、不换赛道；越垂直覆盖的人反而越多。
- 飞书内容工厂：30 天选题计划字段 = 天数 / 方向 / 标题草案 / 标题机制 / 读者问题 / 核心判断 / 三段式提纲 / 数据依据 / 配图方向 / 创作状态。

### 5. 内容工厂五步法 + 状态机

来源：《WorkBuddy 内容工厂实战：一个人日更公众号，选题到复盘全跑在五张云端表上》

- 素材台 → 拆解库挑骨架 → 一键指令出稿 → 排期 → 发布回填复盘。
- 状态机：**fresh → skel → written → published**。
- 复盘结论写回素材母稿标注字段，下周选题自动出现在眼前。

## 三、工作台信息架构

文件：\`D:/5reactProject/mywebsite/public/apps/emotion-desk/index.html\`  
注册 key：\`emotiondesk\`  
路由：\`#/apps/emotiondesk\`  
导航：私人花园 → 写作 → **公众号·情感号**

### 核心对象

- **选题**：社会情绪锚点 + 诊断卡 + 四维打分，四维均 ≥4 才建议进流水线。
- **文章**：归属四大方向之一，每篇走完整 7 步。
- **状态机**：想法 → 诊断 → 骨架 → 成稿 → 已发。

### 7 步流水线

1. **情绪选题**：社会情绪锚点 / 人群隐痛 / 情绪触发点 / 反常识角度 / 行动建议。
2. **标题工坊**：四机制各出一个候选；三秒对号入座自检。
3. **结构骨架**：三类模板；四段情绪路径带目标字数占比。
4. **正文创作**：开头钩子四公式；本地 SOP 引擎 / DeepSeek；金句密度自检（约每 300 字一句）。
5. **排版配图**：排版检查清单；Canvas 合成 900×383 头图，4 模板，导出 PNG。
6. **互动传播**：结尾三类型 + 在看/转发/关注引导；社交货币设计。
7. **发布复盘**：黄金时段建议；四指标录入；自动诊断；结论写回规则。

### 其他模块

- **情绪选题池**：社会情绪锚点雷达 + 诊断卡 + 四维打分。
- **素材库四格**：金句 / 开头 / 案例 / 数据；任一格 <10 条触发补料预警。
- **主题周排期**：每周 2–3 篇；方向轮换；黄金时段 21:00–23:00。
- **数据复盘**：四指标 → 优化动作映射；规则沉淀。
- **人设与规范**：真实感 + 专业感；字号/行距/加粗/配图/配色/头图规范；AI 副驾驶声明。

## 四、技术实现

- vanilla HTML/CSS/JS 单文件应用，wujie \`isolate: true\` 挂载。
- localStorage：\`wx-emotion-desk-v1\`；DeepSeek key 单独存 \`wx-ai-key\`，仅本机。
- 内置离线 SOP 引擎：\`genTitles\` / \`genOutline\` / \`genBody\` / \`optimizeMine\`，无 key 也能出稿。
- 可选 DeepSeek：\`api.deepseek.com/v1/chat/completions\`，prompt 已注入人设、结构模板、四段情绪路径、金句密度、排版规范。
- Canvas 头图：900×383，4 模板，中文自动换行，\`toDataURL\` 导出 PNG。
- 构建：\`npm run build\`。

## 五、验证结果

浏览器 CDP 回归全部通过，零异常：

- 7 个视图正常渲染（概览 / 选题池 / 文章 / 素材 / 排期 / 复盘 / 人设）。
- 新建文章 → 向导打开。
- 标题四机制生成 + 换一批。
- 结构模板重排。
- 本地正文生成（431 字初稿）。
- Canvas 头图绘制（900×383，PNG data 正常）。
- 6 类互动钩子多选 + 文案复制。
- 标记已发布。
- 新建并保存选题。
- 素材添加。
- localStorage 重载持久化。

### 已修的坑

1. 动态按钮 \`id="genBody"\` / \`id="drawCover"\` 与同名全局函数冲突 → 改为 \`btnGenBody\` / \`btnDrawCover\`。
2. 7 个 pane 渲染误用 \`$$(...).innerHTML\`（数组无 innerHTML）→ 改为 \`$(...)\`。
3. 标题“换一批”的数据源不一致 → 统一存 \`titleOpts\`。
4. 打分点 CSS 类名 \`.dots\` 未定义 → 补齐样式。

## 六、发布状态

- 本地：源码 + 构建产物已完成，入口已注册。
- **尚未 push / 发布线上**。用户确认后再推 \`lubo-fline/mywebsite\` 与 Pages \`lubo-fline/wujie\`。
- 飞书：连接器当前 unavailable，本地笔记已落；lark-cli 可尝试同步到产品分类。`,feishuUrl:"https://my.feishu.cn/docx/Rko3d2Uh4owhBexJyoWcucStnmd"}],Of=[{id:"kb-pitfalls",category:"frontend",title:"踩坑手册 · 28 条实战实录",date:"2026-11-12",tags:["踩坑","排错","实战"],desc:"18 个 demo 做下来真实踩过的坑：大屏 scale 跑偏、无头截图黑屏假象、Cesium shader 失效……每条都是「症状 → 原因 → 解法 → 验证法」。",body:`## 这本手册怎么用
做 18 个 3D demo 的过程中，每踩一个坑就记一条，攒到 28 条。格式固定：**症状 → 原因 → 解法 → 验证法**。这里挑最通用的几条，完整版在本地知识库。

## 大屏 1920 基线 scale：grid 居中 + transform scale 会跑偏
把 1920×1080 的设计稿放进 \`display:grid; place-items:center\` 容器再 \`scale(k)\`，小屏下整屏向右下偏移约 10%，右列被裁、毫无报错。
**解法**：大屏项目的事实标准写法——
\`\`\`css
#screen {
  position: absolute; left: 50%; top: 50%;
  transform: translate(-50%, -50%) scale(k);
}
\`\`\`
鼠标坐标反算照旧：\`(clientX - rect.left) / scale\`。

## 无头 Chrome 截图黑屏，多半是测试假象
\`--virtual-time-budget\` 大值 + SwiftShader 截 3D 页面，canvas 全黑但 DOM 数据流正常更新。
**判断金标准**：黑屏时 UI 还在动 = 代码没死，换 3~5s 短快进重截即可。别急着改代码。

## Cesium CustomShader：uniforms 与 varyings 共存会失效
Cesium 1.119 的 Model 上，shader 同时声明 uniforms 和 varyings 时 uniforms 不上传（纯 uniform ✓、纯 varying ✓、共存 ✗）。
**解法**：把参数烘进 shader 源码、变动时重建（120ms 防抖）。另外 fragment 里没有 \`normalMC\`，要在 \`vertexMain\` 存进自定义 varying。

## three 模块在 file:// 下动态 import 被拦
ES module 的 CORS 策略对 \`file://\` 一律拒绝。
**解法**：本地验证一律起 \`python -m http.server\`，别跟 file 协议较劲。

## 固定步长物理引擎：别把帧率和步频混在一根计时器上
渲染帧率波动时，用累加器（accumulator）固定步长推进物理，渲染插值输出。实测 61 步/秒稳定；关掉累加器改跟帧率，立刻可见穿模。`},{id:"kb-001",category:"frontend",title:"把 Three.js 塞进 React 项目的正确姿势",date:"2025-08-12",tags:["Three.js","React"],desc:"不引 R3C 也能优雅协作：生命周期、resize、 dispose 的完整清单。",body:`## 为什么要谨慎集成
Three.js 是命令式 API，React 是声明式框架，直接混用最容易踩的坑是 **重复初始化** 和 **内存泄漏**。

## 三条军规
1. 所有 Three 资源在 \`useEffect\` 里创建，return 里 \`dispose()\` —— 一个都不能少
2. 尺寸变化用 \`ResizeObserver\`，不要监听 window.resize
3. 渲染循环用 \`requestAnimationFrame\` 并在卸载时 \`cancelAnimationFrame\`

### 最小可运行骨架

\`\`\`js
useEffect(() => {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
  let raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    renderer.dispose();
  };
}, []);
\`\`\`

## 什么时候上 react-three-fiber
组件数量多、场景结构频繁变化时，R3C 的声明式模型收益巨大；单一全屏场景（首页背景、大屏）手动集成反而更轻。`},{id:"kb-002",category:"frontend",title:"动效性能预算：60fps 的一毫秒都花在哪",date:"2025-06-30",tags:["性能","动画"],desc:"从渲染管线讲起，给出一套可直接抄的动效性能预算表。",body:`## 帧预算只有 16.7ms
一帧内要完成 **JS 执行 → Style → Layout → Paint → Composite**。动效卡顿的根源九成是触发了 Layout 或长 JS 任务。

## 预算表（可直接抄）
- JS 单任务：< 4ms，超出就切片
- transform/opacity 之外的动画属性：一律禁止
- 并行动画数（重元素）：full 模式 ≤ 3，lite 模式 ≤ 1
- 阴影模糊半径 ≤ 30px，且不作用在滚动容器内

## 工具链
Performance 面板看「Rendering → FPS meter」，再配合 \`will-change\` 诊断层爆炸。记住：\`will-change\` 是手术刀不是维生素。`},{id:"kb-003",category:"gamedev",title:"Web 小游戏的「手感」清单",date:"2025-04-18",tags:["游戏开发","手感"],desc:"画面之外，让玩家觉得「脆」的 11 个技术细节。",body:`## 手感 = 输入响应 + 反馈密度
画面决定第一印象，手感决定留存。

## 清单
1. 输入采样固定在物理帧，渲染插值跟随
2. 所有可交互物体 hover 后 **必须在 100ms 内** 有反馈
3. 相机永远比角色慢半拍（lerp 0.08~0.15）
4. 命中停顿（hit-stop）30~60ms，打击感翻倍
5. 屏幕震动幅度 ≤ 8px、时长 ≤ 200ms
6. 音效预加载，解码放 AudioContext.suspend 之外

## 验证方法
录屏放慢 4 倍逐帧看，任何一次「输入到可见变化」超过 6 帧就是 bug。`},{id:"kb-004",category:"gamedev",title:"用 GLSL 写 noise：从 value noise 到 FBM",date:"2025-02-09",tags:["Shader","程序化生成"],desc:"地形、云、火焰共用的底层技术，一篇讲透实现与调参。",body:`## Value Noise 起步
哈希打点 + 平滑插值，10 行 GLSL 搞定。

## FBM = 分形叠加
把不同频率的 noise 按 **振幅减半、频率翻倍** 叠加 4~6 层，就能得到自然纹理。

\`\`\`glsl
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}
\`\`\`

## 调参经验
- 层数 5 是性价比拐点，再多肉眼难辨
- 用 \`domain warping\`（用 noise 扭曲 noise 的输入）能立刻获得流体感
- 把时间作为第三维输入，就是最便宜的动态云`},{id:"kb-005",category:"frontend",title:"数字孪生前端的三个数据层",date:"2024-12-21",tags:["数字孪生","架构"],desc:"把「实时数据 → 渲染」拆成三层，大屏才不会越写越乱。",body:`## 三层模型
1. **接入层**：WebSocket/MQTT 统一收敛，断线重连与心跳全在这层
2. **状态层**：测点 → 实体 → 场景的映射表，任何 UI 只读这层
3. **渲染层**：只消费状态层的 diff，禁止直接持有 socket 引用

## 好处
换数据源只改接入层；做回放/仿真只是给状态层换一个 driver；渲染层永远不知道「数据从哪来」。

## 踩坑记录
某项目把 socket 写进了 Three 组件，后来接第二路数据源时重构了两周。分层不是教条，是给三个月后的自己留活路。`},{id:"kb-006",category:"gamedev",title:"Cocos 到 Three.js：组件思维 vs 场景图思维",date:"2024-10-02",tags:["游戏开发","Three.js"],desc:"从游戏引擎转 Web 3D 的心智模型迁移笔记。",body:`## 最大差异
Cocos/Unity 是 **组件挂在节点上**，Three.js 是 **场景图 + 手动组装**。没有 Inspector，一切皆代码。

## 迁移建议
- 把「预制体」翻译成工厂函数，返回 Group
- 把「生命周期」翻译成显式的 update(dt) 注册表
- 资源加载统一走 LoadingManager，不然进度条做不了

## 何时反过来
重交互、多 UI 的 2.5D 项目，Cocos 的 UI 体系依然省时省力；纯 3D 沉浸式才值得上 Three 原生。`}],vs=[{id:"all",label:"全部",icon:"✦"},{id:"frontend",label:"前端开发",icon:"⌘"},{id:"gamedev",label:"游戏开发",icon:"⚙"},{id:"reading",label:"读书笔记",icon:"📖"},{id:"tech",label:"技术笔记",icon:"🛠"},{id:"product",label:"产品与想法",icon:"💡"}],cc=[...Of,...gw],Te={name:"路小垚",realName:"鲁博",enName:"Bo Lu",title:"前端负责人 · 可视化低代码 / 三维可视化 / AI 提效",location:"杭州 · 萧山区 / 滨江区",phone:"18968045217",email:"173774418@qq.com",wechat:"",github:"",blog:"",target:"前端负责人 / 前端技术管理",status:"在职",intro:"9 年前端、5 年带团队，做过四件「从 0 到 1 立规矩」的事：两套组件库、一次平台微前端化拆分、一次 Vue2 → Vue3 整体升级（改造期间不停版）、一套基于 Cesium 的三维组件库。擅长的不是写完需求，而是把散在各项目里的重复劳动收成组件、文档和流程；近一年把 AI 放进交付链，做的是「模型执行、人验收」的分工。"},vw=[{label:"求职意向",value:Te.target},{label:"期望城市",value:Te.location},{label:"当前状态",value:Te.status}],yw=[{key:"系统设计",detail:"把单体前端拆成可独立开发、独立部署的子应用，主应用只做壳与统一鉴权，城市定制项目改为插件式接入；主导 Vue2 → Vue3 升级时先做兼容层与依赖梳理，再按模块灰度替换，配套回归清单，保证业务方改造期间不停版。"},{key:"可视化与三维",detail:"基于 Cesium 封装天地图常用能力：飞线、圆聚合、呼吸围墙、白模加载、模型加载、漫游，服务驾驶舱与空间地理两条产品线；从 jQuery + 天地图时代一路做到三维，Cesium / Mapbox / 天地图 / 百度地图都落地过点线面能力。"},{key:"AI 工程化",detail:"把 AI 用在三个具体位置：需求拆解与方案比选、跨文件重构、性能问题定位。所有模型产出必须过三关——渲染性能、边界情况、可维护性——不过关就退回重写。做的是流程，不是装个插件。"},{key:"团队与产品",detail:"带团队负责招聘、培养、项目排布；沉淀五套组件库（业务 / 可视化 / 地图 / 小程序 / H5）+ 技术文档 + 培训视频 + Jenkins 自动化部署，用来对付人员流动大、能力差异大的问题。作为产品 PO 跑完过低代码平台从立项到交付的全程。"}],bw=[{group:"语言 / 框架",items:["JavaScript (ES6+)","TypeScript","Vue 2 / 3","React","Taro","Node + Egg"]},{group:"三维与可视化",items:["Cesium","天地图 / Mapbox / 百度地图 API","Three.js","WebGL","ECharts","AntV G6"]},{group:"低代码 / 编辑器",items:["可视化低代码平台","表单编辑器","流程编辑器","富文本 / Swiper 动效"]},{group:"工程与架构",items:["微前端（qiankun / wujie）","Webpack 分包","Jenkins 自动化部署","MySQL","GitLab"]},{group:"AI 与提效",items:["AI 工作流搭建","Prompt 资产沉淀","AI 代码审查规范","Cursor / Claude Code"]},{group:"管理与方法",items:["团队管理 / 招聘 / 培养","产品 PO（立项到交付）","Axure / Visio","需求规格与操作手册"]}],xw=[{date:"2022.05 — 至今",role:"前端开发（停车运营部）",org:"海康威视",summary:"负责基线停车平台与城市定制项目前端，四个牵头项。",points:["平台微前端化：按业务域拆子应用，主应用收口路由、鉴权、公共依赖。解决多团队并行互相阻塞、发布互相牵连的老问题，此后各城市定制改为插件式接入。","组件库（Vue2 / Vue3 两套）：统一交互与代码规范，沉淀业务高频组件，配套文档与示例；Vue3 组件库同时作为技术栈迁移的地基。","Vue2 → Vue3 整体升级：兼容层与依赖梳理、公共逻辑重构、按模块灰度替换、回归清单制定，改造期间业务不停版。","AI 工作流：把停车业务里重复的分析与配置动作拆成固定步骤交给模型执行，人只做验收——先解决「哪几步可以让出去」，再谈效率。","城市定制：基于公司视频插件做值守监控（多路视频、实时告警、事件处置闭环）；公众号页面与小程序的点聚合优化，解决点位密集时的渲染卡顿与交互失准。"]},{date:"2019.10 — 2022.04",role:"前端经理",org:"浙江非线数联科技股份有限公司",summary:"前端团队管理 + 团队基础建设 + 可视化产品 PO。",points:["负责前端团队管理、新人招聘、各项目人员排布，在需求理解与技术方案上带组内成员；与项目经理、UE 共同梳理需求，紧急或大型项目亲自下场。","搭团队基础建设：五套组件库 + 技术文档 + 培训视频 + Jenkins 自动化部署，推动研发流程规范化。","2021.03 起任「四维驾驶舱」可视化产品 PO，负责立项、需求分析、产品定位、排期与任务拆解，Axure 原型、Visio 流程、需求规格说明书；同时兼前端架构与难点攻坚。"]},{date:"2017.05 — 2019.09",role:"前端开发工程师",org:"浙江非线数联科技股份有限公司",summary:"从政务审批系统起步，完成 jQuery → Vue 的技术栈过渡。",points:["独立负责项目前端：按原型与设计图快速搭建、与后端联调、处理复杂业务逻辑。","表单编辑器一套代码覆盖 80% 以上业务逻辑，后用 Webpack 拆包按需加载并以 ES6 重写，为公司转 Vue 探路。"]}],Sw=[{name:"四维驾驶舱 · 可视化低代码平台",role:"产品 PO + 前端技术负责人 · 2021.03 — 至今",detail:"数字化政府改革背景下立项。负责两件事：产品定什么（需求分析、产品定位、排期拆解），技术怎么兜住（架构设计、可视化组件封装）。难点不在画图，在配置能力与性能上限的平衡——大屏数据量上来后靠分层渲染与按需加载，而不是给每个组件打补丁。"},{name:"停车平台 · 微前端化 + Vue2 → Vue3 升级",role:"牵头 · 2022.05 — 至今",detail:"两件事叠在一起：先把单体拆开，再把技术栈换掉。顺序是关键——先拆再升，才能按子应用逐个灰度，出问题只影响一个域。结果：多团队并行不再互相阻塞，城市定制从「改主代码」变成「接插件」。"},{name:"Cesium 三维组件库",role:"前端负责人 · 2021.12 — 至今",detail:"查文档、拆同类产品，自己划封装边界：飞线、圆聚合、呼吸围墙、白模、模型加载、漫游。判准是业务方不需要懂 Cesium——传坐标、传样式、传数据，组件自己处理层级、显隐与卸载。"}],ww=[{name:"浙里办公安专区 / 民政事项 · 表单编辑器",note:"一套代码覆盖 80% 业务逻辑，Webpack 按需加载 + ES6 重写"},{name:"省办公厅公文交换平台",note:"Vue + Ant Design Vue + ECharts；单位选择弹窗封成 jQuery 插件给第三方复用"},{name:"台州 / 嘉兴企业复工系统",note:"疫情期高频需求变化；审批流程按钮与附件的细粒度权限控制"},{name:"空间地理平台 / 重点人员管控系统",note:"天地图 / Mapbox / 百度地图点线面；轨迹与越界监控"},{name:"公司面试系统",note:"自己画原型、设计表、Node + Egg 写服务端，React PC 端 + Vue3/Taro 小程序"},{name:"公司 OA · 云上政工 · 数字改革门户",note:"复杂审批流、直播与题库、动效与 CMS 编辑器"},{name:"数据中台公安部项目 · IE9 兼容",note:"逐条归类兼容问题，多数靠全局配置解决，Node 按变量加载不同版本插件"}],jw=[{where:"需求与方案",ai:"拆需求、给两到三个技术方案并列出取舍",human:"判断哪个方案符合现有架构与人力"},{where:"重构",ai:"跨文件改调用、补类型、统一命名",human:"口径是否一致、有没有隐式副作用"},{where:"性能排查",ai:"扫是否存在 O(n²)、重复 diff、无谓重渲染",human:"用 Performance 面板实测确认"},{where:"测试",ai:"生成边界用例（空数据、超长文本、权限缺失）",human:"补业务侧真实场景"}],kw="所有 AI 产出必须过三关：渲染性能、边界情况、可维护性。不过关就退回重写——AI 不是替我写代码，是替我把脏活先做一遍。",Ew=[{name:"踩坑手册",detail:"按「现象 → 定位过程 → 根因 → 修法」归档的工程实录，含微前端子应用脚本漏执行、CSS @property 不继承、WebGL uniform 静默失效等典型问题。"},{name:"技术实验室",detail:"七个可交互前端实验室，覆盖 CSS（容器查询、锚点定位、masonry、原生 dialog）、Three.js（噪声地形、合批城堡 draw call 对比实验、十万粒子 GPU 漂移、GLTF 骨骼动画）、原生 WebGL（手写顶点与 mat4、冯氏光照、帧缓冲与颜色拾取）、Canvas 粒子场、JS 新 API，以及 React / Vue 双实现动效组件。"},{name:"前端 AI Skill 库",detail:"把常用 AI 编程技能整理成团队可查的文档库，解决「一个人找到、全组复用」的问题。"}],Cw=[{date:"2013.09 — 2017.06",school:"浙江理工大学 · 生物技术",detail:"本科"}],Tw=["信息系统项目管理师（高级）","系统集成项目管理工程师（中级）","PMP（在考）","浙江非线 2018 年优秀员工","浙江非线 2019 年优秀员工"],Pw=[{to:"/portfolio",icon:"◈",tone:"",title:"作品展示",desc:"在做的 AI 产品、写过的代码，每个项目都有可点开的详情"},{to:"/knowledge",icon:"✎",tone:"magenta",title:"知识库",desc:"前端与游戏开发的沉淀笔记，按分类浏览、可搜索"},{to:"/studio",icon:"⌘",tone:"amber",title:"工作台",desc:"笔记本、计划板——日常的中控台，只有我能进"},{to:"/garden",icon:"✿",tone:"green",title:"私人花园",desc:"不对外公开的后花园：日志、图片与视频的时间线"}],Aw=["idea-box","nebula-folio","micro-demo"],Iw={ai:"◆",web:"❖"},Mw=Aw.map(e=>li.find(n=>n.id===e)).filter(Boolean),Dw=[...Of].sort((e,n)=>e.date<n.date?1:-1).slice(0,3);function Cm({perfMode:e}){const n=w.useRef(null);return w.useEffect(()=>{if(e!=="full")return;let t=null,r=!1;return My(async()=>{const{createNebulaScene:i}=await import("./nebula-BrRDNN-C.js");return{createNebulaScene:i}},[],import.meta.url).then(({createNebulaScene:i})=>{if(!r)try{t=i(n.current)}catch{t=null}}).catch(()=>{}),()=>{var i;r=!0,(i=t==null?void 0:t.dispose)==null||i.call(t)}},[e]),c.jsxs("div",{className:"page",style:{paddingTop:"var(--nav-h)"},children:[c.jsxs("section",{className:"hero",children:[c.jsx("div",{id:"hero-canvas",ref:n}),c.jsxs("div",{className:`hero-css-stars ${e==="lite"?"on":""}`,children:[c.jsx("span",{className:"star-layer s1"}),c.jsx("span",{className:"star-layer s2"}),c.jsx("span",{className:"star-layer s3"})]}),c.jsxs("div",{className:"hero-inner container",children:[c.jsx(he.p,{className:"hero-kicker",initial:{opacity:0,y:14},animate:{opacity:1,y:0},transition:{delay:.1,duration:.6},children:c.jsx(pw,{text:"EXPLORER · FRONTEND / AI PRODUCTS",speed:55,maxIterations:12})}),c.jsxs(he.h1,{className:"hero-title",initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{delay:.22,duration:.7,ease:[.22,1,.36,1]},children:["我对世界的",c.jsx("br",{}),"默认设置是 ",c.jsx("span",{className:"grad",children:"好奇"}),"。"]}),c.jsxs(he.p,{className:"hero-sub",initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{delay:.36,duration:.7},children:["你好，我是 ",Te.name,"。不停在舒适圈里，是我唯一坚持的舒适。 这里放我做的东西、读的书，和一个正在长出来的产品。"]}),c.jsx(he.div,{className:"hero-actions",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.5,duration:.6},children:c.jsx(mw,{as:"span",color:"#22d3ee",speed:"6s",children:c.jsx(Zn,{to:"/portfolio",className:"btn btn-primary",children:"进入作品集 →"})})}),c.jsxs(he.div,{className:"hero-stats",initial:{opacity:0},animate:{opacity:1},transition:{delay:.72,duration:.8},children:[c.jsxs("div",{children:[c.jsxs("div",{className:"hero-stat-num",children:[li.length,"+"]}),c.jsx("div",{className:"hero-stat-label",children:"PROJECTS"})]}),c.jsxs("div",{children:[c.jsx("div",{className:"hero-stat-num",children:Of.length}),c.jsx("div",{className:"hero-stat-label",children:"NOTES"})]}),c.jsxs("div",{children:[c.jsxs("div",{className:"hero-stat-num",children:["5",c.jsx("span",{style:{fontSize:"1.1rem"},children:" yrs"})]}),c.jsx("div",{className:"hero-stat-label",children:"EXPERIENCE"})]})]})]}),c.jsx("div",{className:"scroll-hint",children:"SCROLL"})]}),c.jsxs("section",{className:"container section-gap",children:[c.jsx(ve,{children:c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"MODULES"}),c.jsx("h2",{className:"page-title",style:{fontSize:"clamp(1.5rem,3vw,2.1rem)"},children:"五个房间，一座站"})]})}),c.jsx(Pr,{className:"module-grid",children:Pw.map(t=>c.jsx(Ar,{children:c.jsxs(Zn,{to:t.to,className:"card module-card",children:[c.jsx("span",{className:"module-arrow",children:"→"}),c.jsx("div",{className:`module-icon ${t.tone}`,children:t.icon}),c.jsx("div",{className:"card-title",children:t.title}),c.jsx("div",{className:"card-text",children:t.desc})]})},t.to))})]}),c.jsxs("section",{className:"container section-gap",children:[c.jsx(ve,{children:c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"FEATURED"}),c.jsx("h2",{className:"page-title",style:{fontSize:"clamp(1.5rem,3vw,2.1rem)"},children:"精选作品"})]})}),c.jsx(Pr,{className:"grid-3",children:Mw.map(t=>c.jsx(Ar,{children:c.jsxs(Zn,{to:"/portfolio",className:"card",children:[c.jsx("div",{className:"work-cover",style:{background:Dy[t.accent]},children:c.jsx("div",{className:"cover-inner",children:c.jsx("span",{style:{fontSize:"3.4rem",color:wr[t.accent],opacity:.85,textShadow:`0 0 34px ${wr[t.accent]}`},children:Iw[t.category]})})}),c.jsx("div",{className:"card-title",children:t.title}),c.jsx("div",{className:"card-text",children:t.subtitle}),c.jsx("div",{className:"work-meta",children:t.tags.slice(0,3).map(r=>c.jsx("span",{className:"badge",children:r},r))})]})},t.id))})]}),c.jsxs("section",{className:"container section-gap",children:[c.jsx(ve,{children:c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"JOURNAL"}),c.jsx("h2",{className:"page-title",style:{fontSize:"clamp(1.5rem,3vw,2.1rem)"},children:"最新笔记"})]})}),c.jsx(ve,{children:c.jsx("div",{className:"panel",style:{padding:"10px 22px"},children:Dw.map(t=>c.jsx(Zn,{to:"/knowledge",style:{display:"block",color:"inherit"},children:c.jsxs("div",{className:"article-item",children:[c.jsxs("div",{children:[c.jsx("div",{className:"article-item-title",children:t.title}),c.jsx("div",{className:"article-item-desc",children:t.desc})]}),c.jsx("span",{className:"article-item-date",children:t.date})]})},t.id))})})]})]})}function Nw({work:e,onClose:n}){var r;if(w.useEffect(()=>{document.body.classList.add("modal-open");const i=s=>s.key==="Escape"&&n();return window.addEventListener("keydown",i),()=>{document.body.classList.remove("modal-open"),window.removeEventListener("keydown",i)}},[n]),!e)return null;const t=wr[e.accent]||wr.cyan;return c.jsx(he.div,{className:"modal-backdrop",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:n,children:c.jsxs(he.div,{className:"modal-card",initial:{opacity:0,y:34,scale:.97},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:20,scale:.98},transition:{duration:.28,ease:[.22,1,.36,1]},onClick:i=>i.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":e.title,children:[c.jsx("button",{className:"modal-close",onClick:n,"aria-label":"关闭",children:"✕"}),c.jsx("span",{className:"badge badge-cyan",children:e.year}),c.jsx("h2",{style:{margin:"14px 0 4px",fontSize:"1.6rem"},children:e.title}),c.jsx("p",{style:{color:"var(--text-mid)"},children:e.subtitle}),c.jsx("div",{className:"work-meta",children:e.tags.map(i=>c.jsx("span",{className:"badge",children:i},i))}),c.jsx("p",{style:{color:"#ccd6f6",margin:"16px 0"},children:e.desc}),c.jsx("div",{className:"tool-group-title",children:"亮点"}),c.jsx("ul",{style:{margin:"0 0 8px 20px",color:"var(--text-mid)",fontSize:"0.92rem"},children:e.highlights.map(i=>c.jsxs("li",{style:{margin:"6px 0"},children:[c.jsx("span",{style:{color:t,marginRight:6},children:"◆"}),i]},i))}),e.appId&&c.jsx(Zn,{className:"btn btn-sm btn-primary",to:`/apps/${e.appId}`,style:{marginRight:10},children:"进入应用 →"}),((r=e.links)==null?void 0:r.length)>0&&c.jsx("div",{className:"work-links",children:e.links.map(i=>c.jsxs("a",{className:"btn btn-sm btn-primary",href:i.url,target:"_blank",rel:"noopener noreferrer",children:[i.label," ↗"]},i.label))})]})})}const Rw={ai:"◆",web:"❖"},Lw={ai:"badge-violet",web:"badge-cyan"},Ow=Object.fromEntries(Ka.map(e=>[e.id,e.label]));function _w(e){const n=e.currentTarget.getBoundingClientRect(),t=e.clientX-(n.left+n.width/2),r=e.clientY-(n.top+n.height/2),i=Math.atan2(r,t)*180/Math.PI+90;e.currentTarget.style.setProperty("--beam-angle",`${i-180}deg`),e.currentTarget.style.setProperty("--mx",`${e.clientX-n.left}px`),e.currentTarget.style.setProperty("--my",`${e.clientY-n.top}px`)}function Bw(){const[e,n]=ol(),[t,r]=w.useState(()=>{const l=e.get("cat");return Ka.some(u=>u.id===l)?l:"all"}),[i,s]=w.useState(null);w.useEffect(()=>{const l=e.get("cat");r(Ka.some(u=>u.id===l)?l:"all")},[e]);const a=l=>{r(l),n(l==="all"?{}:{cat:l},{replace:!0})},o=w.useMemo(()=>t==="all"?li:li.filter(l=>l.category===t),[t]);return c.jsxs("div",{className:"page container",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"PORTFOLIO"}),c.jsx("h1",{className:"page-title",children:"作品展示"}),c.jsx("p",{className:"page-desc",children:"在做的产品，和做出来的东西。点开卡片看详情。"})]}),c.jsx("div",{className:"chip-row",role:"tablist","aria-label":"作品分类",children:Ka.map(l=>c.jsxs("button",{role:"tab","aria-selected":t===l.id,className:`chip ${t===l.id?"active":""}`,onClick:()=>a(l.id),children:[c.jsx("span",{className:"chip-dot"}),l.label,c.jsx("span",{className:"chip-count",children:l.id==="all"?li.length:li.filter(u=>u.category===l.id).length})]},l.id))}),c.jsx(Xt,{mode:"wait",children:c.jsx(he.div,{initial:{opacity:0,y:16},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.28},children:o.length===0?c.jsxs("div",{className:"empty",children:[c.jsx("div",{className:"empty-icon",children:"🛰"}),c.jsx("div",{className:"empty-title",children:"这个分类还没有作品"}),c.jsx("div",{children:"去 src/data/portfolio.js 里加一个吧"})]}):c.jsx(Pr,{className:"grid-2",children:o.map(l=>c.jsx(Ar,{children:c.jsxs("button",{className:"card work-card-btn",onClick:()=>s(l),onMouseMove:_w,style:{textAlign:"left",width:"100%",cursor:"pointer",color:"inherit"},children:[c.jsxs("div",{className:"work-cover",style:{background:Dy[l.accent]},children:[c.jsx("div",{className:"cover-inner",children:c.jsx("span",{className:"cover-float",style:{fontSize:"3.6rem",color:wr[l.accent],textShadow:`0 0 40px ${wr[l.accent]}`},children:Rw[l.category]})}),c.jsx("span",{className:`badge ${Lw[l.category]} cover-cat`,children:Ow[l.category]})]}),c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:10},children:[c.jsx("div",{className:"card-title",children:l.title}),c.jsx("span",{className:"article-item-date",children:l.year})]}),c.jsx("div",{className:"card-text",children:l.desc}),c.jsx("div",{className:"work-meta",children:l.tags.map(u=>c.jsx("span",{className:"badge",children:u},u))}),c.jsx("span",{style:{color:wr[l.accent],fontSize:"0.85rem",fontWeight:700},children:"查看详情 →"})]})},l.id))})},t)}),c.jsx(Xt,{children:i&&c.jsx(Nw,{work:i,onClose:()=>s(null)})})]})}const Ny="R7kq-m2Xw-L9pv";function Uw(e){const n=new Date(e),t=r=>String(r).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}`}function Vw({expired:e,until:n}){return c.jsx("div",{className:"page container",style:{maxWidth:560,minHeight:"60vh",display:"grid",alignItems:"center"},children:c.jsxs("div",{className:"card",style:{textAlign:"center",padding:"48px 36px"},children:[c.jsx("div",{style:{fontSize:44,marginBottom:18},children:"🔒"}),c.jsx("h2",{style:{marginBottom:12},children:e?"链接已过期":"这里是私密页面"}),c.jsx("p",{style:{color:"var(--text-mid)",lineHeight:1.8,fontSize:14},children:e?`这份简历的查看权限已在 ${Uw(n)} 到期。如仍需要，请联系本人获取新的链接。`:"这份简历不对外公开，只通过带时限的专用链接查看。如需查看，请联系本人获取链接。"})]})})}const Ww=[{icon:"☎",label:"手机",value:Te.phone,href:`tel:${Te.phone}`},{icon:"✉",label:"邮箱",value:Te.email,href:`mailto:${Te.email}`},{icon:"❋",label:"微信",value:Te.wechat,href:null},{icon:"⌨",label:"GitHub",value:Te.github,href:Te.github},{icon:"✎",label:"博客",value:Te.blog,href:Te.blog}].filter(e=>e.value),Fw={display:"inline-block",padding:"4px 10px",borderRadius:999,fontSize:12.5,lineHeight:1.7,background:"rgba(120,150,255,0.10)",border:"1px solid var(--line-soft)",color:"var(--text-mid)",marginRight:6,marginBottom:6},Gw={position:"relative",paddingLeft:16,marginTop:7,color:"var(--text-mid)",fontSize:"0.87rem",lineHeight:1.8},Vr={padding:"28px 30px",marginTop:24};function Hw({children:e,first:n}){return c.jsx("div",{style:{fontSize:12.5,letterSpacing:2,color:"var(--cyan)",margin:n?"0 0 14px":"26px 0 14px",paddingBottom:8,borderBottom:"1px dashed var(--line-soft)"},children:e})}function zw(){const[e]=ol(),n=e.get("t"),t=Number(e.get("e")),r=n===Ny,i=Number.isFinite(t)&&t>Date.now();return!r||!i?c.jsx(Vw,{expired:r&&t<=Date.now(),until:t}):c.jsxs("div",{className:"page container",children:[c.jsx(ve,{children:c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"RESUME"}),c.jsxs("h1",{className:"page-title",children:[Te.realName," ",c.jsx("span",{style:{fontSize:"1rem",color:"var(--text-low)",fontWeight:400},children:Te.enName})]}),c.jsxs("p",{className:"page-desc",children:[Te.title," · ",Te.location]})]})}),c.jsxs("div",{className:"resume-grid",children:[c.jsxs("div",{className:"resume-side",children:[c.jsx(ve,{children:c.jsxs("section",{className:"card",style:{marginBottom:22},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,marginBottom:14},children:[c.jsx("div",{className:"logo-orb",style:{width:54,height:54,borderRadius:16,flexShrink:0},"aria-hidden":!0}),c.jsxs("div",{children:[c.jsx("div",{style:{fontSize:"1.35rem",fontWeight:800},children:Te.realName}),c.jsx("div",{style:{color:"var(--text-mid)",fontSize:"0.85rem"},children:Te.title})]})]}),c.jsx("p",{style:{color:"var(--text-mid)",fontSize:"0.9rem",lineHeight:1.85},children:Te.intro})]})}),c.jsx(ve,{delay:.06,children:c.jsxs("section",{className:"card",style:{marginBottom:22},children:[c.jsx("div",{className:"card-title",children:"求职意向"}),vw.map(s=>c.jsxs("div",{className:"contact-row",children:[c.jsx("span",{style:{width:60,color:"var(--text-low)",fontSize:"0.82rem",flexShrink:0},children:s.label}),c.jsx("span",{children:s.value})]},s.label))]})}),c.jsx(ve,{delay:.1,children:c.jsxs("section",{className:"card",style:{marginBottom:22},children:[c.jsx("div",{className:"card-title",children:"技能栈"}),bw.map((s,a)=>c.jsxs("div",{style:{marginBottom:12},children:[c.jsx("div",{style:{fontSize:12,letterSpacing:1,color:"var(--text-low)",marginBottom:7},children:s.group}),c.jsx("div",{children:s.items.map(o=>c.jsx(he.span,{style:Fw,initial:{opacity:0,y:6},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.3,delay:a*.03},children:o},o))})]},s.group))]})}),c.jsx(ve,{delay:.14,children:c.jsxs("section",{className:"card",style:{marginBottom:22},children:[c.jsx("div",{className:"card-title",children:"联系方式"}),Ww.map(s=>c.jsxs("div",{className:"contact-row",children:[c.jsx("span",{style:{color:"var(--cyan)",width:18,textAlign:"center"},children:s.icon}),c.jsx("span",{style:{width:46,color:"var(--text-low)",fontSize:"0.82rem"},children:s.label}),s.href?c.jsx("a",{href:s.href,target:"_blank",rel:"noopener noreferrer",children:s.value}):c.jsx("span",{children:s.value})]},s.label))]})}),c.jsx(ve,{delay:.18,children:c.jsxs("section",{className:"card",children:[c.jsx("div",{className:"card-title",children:"证书与荣誉"}),Tw.map(s=>c.jsxs("div",{style:{fontSize:"0.86rem",color:"var(--text-mid)",padding:"5px 0",lineHeight:1.6},children:["· ",s]},s))]})})]}),c.jsxs("div",{children:[c.jsx(ve,{children:c.jsxs("section",{className:"card",style:Vr,children:[c.jsx("div",{className:"card-title",style:{fontSize:"1.15rem",marginBottom:18},children:"核心能力"}),yw.map((s,a)=>c.jsxs("div",{style:{marginTop:a?18:0},children:[c.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:10,marginBottom:4},children:[c.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.74rem",color:"var(--cyan)",letterSpacing:1,flexShrink:0},children:["0",a+1]}),c.jsx("span",{style:{fontWeight:700,fontSize:"0.94rem"},children:s.key})]}),c.jsx("div",{style:{color:"var(--text-mid)",fontSize:"0.87rem",lineHeight:1.85},children:s.detail})]},s.key))]})}),c.jsx(ve,{delay:.06,children:c.jsxs("section",{className:"card",style:Vr,children:[c.jsx("div",{className:"card-title",style:{fontSize:"1.15rem",marginBottom:22},children:"工作经历"}),c.jsx(Pr,{stagger:.12,children:xw.map(s=>c.jsx(Ar,{children:c.jsxs("div",{className:"timeline-item",children:[c.jsx("div",{className:"timeline-date",children:s.date}),c.jsx("div",{className:"timeline-role",children:s.role}),c.jsx("div",{className:"timeline-org",children:s.org}),s.summary&&c.jsx("div",{className:"timeline-detail",style:{color:"var(--text)"},children:s.summary}),s.points.map(a=>c.jsxs("div",{style:Gw,children:[c.jsx("span",{style:{position:"absolute",left:1,top:0,color:"var(--text-low)"},children:"—"}),a]},a.slice(0,12)))]})},s.date))})]})}),c.jsx(ve,{delay:.1,children:c.jsxs("section",{className:"card",style:Vr,children:[c.jsx("div",{className:"card-title",style:{fontSize:"1.15rem",marginBottom:8},children:"代表项目"}),c.jsx("p",{style:{color:"var(--text-low)",fontSize:"0.82rem",marginBottom:20},children:"只留三个能讲二十分钟的，其余压到下面一行一个。"}),Sw.map(s=>c.jsxs("div",{className:"timeline-item",style:{marginBottom:18},children:[c.jsx("div",{className:"timeline-role",children:s.name}),c.jsx("div",{className:"timeline-date",style:{marginTop:2},children:s.role}),c.jsx("div",{className:"timeline-detail",children:s.detail})]},s.name)),c.jsx(Hw,{children:"其他项目"}),ww.map(s=>c.jsxs("div",{style:{fontSize:"0.85rem",lineHeight:1.8,padding:"3px 0"},children:[c.jsx("span",{style:{color:"var(--text)"},children:s.name}),c.jsxs("span",{style:{color:"var(--text-low)"},children:[" — ",s.note]})]},s.name))]})}),c.jsx(ve,{delay:.14,children:c.jsxs("section",{className:"card",style:Vr,children:[c.jsx("div",{className:"card-title",style:{fontSize:"1.15rem",marginBottom:8},children:"AI 实践"}),c.jsx("p",{style:{color:"var(--text-low)",fontSize:"0.82rem",marginBottom:18},children:"不写「用过什么工具」，只写它在流程里的位置，以及谁负责验收。"}),c.jsxs("div",{style:{display:"grid",gridTemplateColumns:"0.9fr 1.6fr 1.3fr",gap:"10px 14px",fontSize:"0.84rem"},children:[c.jsx("div",{style:{color:"var(--text-low)",fontSize:12,letterSpacing:1},children:"位置"}),c.jsx("div",{style:{color:"var(--text-low)",fontSize:12,letterSpacing:1},children:"交给 AI"}),c.jsx("div",{style:{color:"var(--text-low)",fontSize:12,letterSpacing:1},children:"人负责"}),jw.map(s=>c.jsxs("div",{style:{display:"contents"},children:[c.jsx("div",{style:{color:"var(--cyan)",fontWeight:600,paddingTop:6,borderTop:"1px solid var(--line-soft)"},children:s.where}),c.jsx("div",{style:{color:"var(--text-mid)",paddingTop:6,borderTop:"1px solid var(--line-soft)",lineHeight:1.7},children:s.ai}),c.jsx("div",{style:{color:"var(--text-mid)",paddingTop:6,borderTop:"1px solid var(--line-soft)",lineHeight:1.7},children:s.human})]},s.where))]}),c.jsx("div",{className:"panel",style:{marginTop:18,padding:"14px 18px",fontSize:"0.86rem",color:"var(--text-mid)",lineHeight:1.8},children:kw})]})}),c.jsx(ve,{delay:.18,children:c.jsxs("section",{className:"card",style:Vr,children:[c.jsx("div",{className:"card-title",style:{fontSize:"1.15rem",marginBottom:18},children:"技术输出"}),Ew.map(s=>c.jsxs("div",{style:{marginBottom:14},children:[c.jsx("div",{style:{fontWeight:700,fontSize:"0.92rem",marginBottom:4},children:s.name}),c.jsx("div",{style:{color:"var(--text-mid)",fontSize:"0.86rem",lineHeight:1.8},children:s.detail})]},s.name))]})}),c.jsx(ve,{delay:.22,children:c.jsxs("section",{className:"card",style:Vr,children:[c.jsx("div",{className:"card-title",style:{fontSize:"1.15rem",marginBottom:18},children:"教育背景"}),Cw.map(s=>c.jsxs("div",{className:"timeline-item",children:[c.jsx("div",{className:"timeline-date",children:s.date}),c.jsx("div",{className:"timeline-role",children:s.school}),c.jsx("div",{className:"timeline-detail",children:s.detail})]},s.date))]})}),c.jsx(ve,{delay:.26,children:c.jsxs("div",{className:"panel",style:{marginTop:24,padding:"18px 24px",display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"},children:[c.jsx("span",{style:{color:"var(--text-mid)",fontSize:"0.9rem"},children:"这份简历在线维护，链接有时效，过期自动上锁。"}),c.jsx("a",{className:"btn btn-sm btn-primary",href:`mailto:${Te.email}`,children:"邮件联系"})]})})]})]})]})}function Bu(e){const n=String(e).replace(/\r\n/g,`
`).split(`
`),t=[];let r=[];const i=()=>{r.length&&(t.push(`<p>${r.map(ja).join("<br/>")}</p>`),r=[])};let s=0;for(;s<n.length;){const a=n[s];if(/^```/.test(a)){i();const l=[];for(s++;s<n.length&&!/^```/.test(n[s]);)l.push(n[s]),s++;s++,t.push(`<pre><code>${Ry(l.join(`
`))}</code></pre>`);continue}if(/^\s*$/.test(a)){i(),s++;continue}const o=a.match(/^(#{2,3})\s+(.*)$/);if(o){i();const l=o[1].length===2?2:3;t.push(`<h${l}>${ja(o[2])}</h${l}>`),s++;continue}if(/^>\s?/.test(a)){i();const l=[];for(;s<n.length&&/^>\s?/.test(n[s]);)l.push(ja(n[s].replace(/^>\s?/,""))),s++;t.push(`<blockquote>${l.join("<br/>")}</blockquote>`);continue}if(/^\s*[-*]\s+/.test(a)||/^\s*\d+\.\s+/.test(a)){i();const l=/^\s*\d+\.\s+/.test(a),u=[];for(;s<n.length&&(l?/^\s*\d+\.\s+/.test(n[s]):/^\s*[-*]\s+/.test(n[s]));)u.push(ja(n[s].replace(/^\s*(?:[-*]|\d+\.)\s+/,""))),s++;const d=l?"ol":"ul";t.push(`<${d}>${u.map(f=>`<li>${f}</li>`).join("")}</${d}>`);continue}r.push(a),s++}return i(),t.join("")}function ja(e){let n=Ry(e);return n=n.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(t,r,i)=>{const s=i.replace(/&amp;/g,"&");return/^https?:\/\//i.test(s)?`<a href="${s}" target="_blank" rel="noopener noreferrer">${r}</a>`:t}),n=n.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),n=n.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),n=n.replace(/`([^`]+)`/g,"<code>$1</code>"),n}function Ry(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Tm=Object.fromEntries(vs.map(e=>[e.id,e.label])),$w=Object.fromEntries(vs.map(e=>[e.id,e.icon])),Pm={frontend:"badge-cyan",gamedev:"badge-violet",reading:"badge-amber",tech:"badge-cyan",product:"badge-violet"};function Jw(){const e=Or(),[n,t]=ol(),[r,i]=w.useState(()=>{const h=n.get("cat");return vs.some(m=>m.id===h)?h:"all"}),[s,a]=w.useState(""),[o,l]=w.useState(null);w.useEffect(()=>{const h=n.get("cat");i(vs.some(m=>m.id===h)?h:"all")},[n]);const u=h=>{i(h),t(h==="all"?{}:{cat:h},{replace:!0})},d=w.useMemo(()=>{const h=s.trim().toLowerCase();return cc.filter(m=>r!=="all"&&m.category!==r?!1:h?`${m.title} ${m.desc} ${m.tags.join(" ")} ${m.body}`.toLowerCase().includes(h):!0).sort((m,g)=>m.date<g.date?1:-1)},[r,s]),f=o?cc.find(h=>h.id===o):null;return c.jsxs("div",{className:"page container",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"KNOWLEDGE"}),c.jsx("h1",{className:"page-title",children:"知识库"}),c.jsx("p",{className:"page-desc",children:"前端与游戏开发的沉淀笔记。全文搜索基于本地内存 —— 快，且不出网。"})]}),c.jsxs("div",{className:"knowledge-toolbar",children:[c.jsx("input",{className:"input",placeholder:"搜索标题、标签或正文…",value:s,onChange:h=>a(h.target.value),"aria-label":"搜索文章"}),c.jsx("div",{className:"chip-row",style:{margin:0},children:vs.map(h=>c.jsxs("button",{className:`chip ${r===h.id?"active":""}`,onClick:()=>u(h.id),children:[c.jsx("span",{children:$w[h.id]}),h.label]},h.id))}),c.jsxs("span",{className:"kb-count",children:[d.length," / ",cc.length," 篇"]}),c.jsx("button",{className:"btn btn-sm",style:{borderColor:"rgba(139,92,246,.5)",whiteSpace:"nowrap"},onClick:()=>e("/apps/skeleton"),title:"输入任意主题，让知野整理问题式骨架，答案自己填",children:"✦ 骨架整理台"})]}),c.jsx(Xt,{mode:"wait",children:c.jsx(he.div,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},exit:{opacity:0,y:-8},transition:{duration:.24},children:d.length===0?c.jsxs("div",{className:"empty",children:[c.jsx("div",{className:"empty-icon",children:"🔭"}),c.jsx("div",{className:"empty-title",children:"没有匹配的笔记"}),c.jsx("div",{children:"换个关键词试试，或清空搜索"})]}):c.jsx(Pr,{className:"panel",stagger:.05,children:d.map(h=>c.jsx(Ar,{children:c.jsxs("div",{className:"article-item",role:"button",tabIndex:0,onClick:()=>l(h.id),onKeyDown:m=>(m.key==="Enter"||m.key===" ")&&l(h.id),children:[c.jsxs("div",{children:[c.jsxs("div",{className:"article-item-title",children:[c.jsx("span",{className:`badge ${Pm[h.category]||""}`,children:Tm[h.category]}),h.title]}),c.jsx("div",{className:"article-item-desc",children:h.desc}),c.jsx("div",{className:"work-meta",style:{marginBottom:0},children:h.tags.map(m=>c.jsx("span",{className:"badge",children:m},m))})]}),c.jsx("span",{className:"article-item-date",children:h.date})]})},h.id))})},r+s)}),c.jsx(Xt,{children:f&&c.jsx(he.div,{className:"modal-backdrop",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:()=>l(null),children:c.jsxs(he.article,{className:"modal-card",initial:{opacity:0,y:34,scale:.97},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:20,scale:.98},transition:{duration:.28,ease:[.22,1,.36,1]},onClick:h=>h.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":f.title,children:[c.jsx("button",{className:"modal-close",onClick:()=>l(null),"aria-label":"关闭",children:"✕"}),c.jsx("span",{className:`badge ${Pm[f.category]||""}`,children:Tm[f.category]}),c.jsx("span",{className:"badge",style:{marginLeft:8},children:f.date}),f.feishuUrl&&c.jsx("a",{className:"badge badge-amber",style:{marginLeft:8,textDecoration:"none"},href:f.feishuUrl,target:"_blank",rel:"noopener noreferrer",children:"飞书原文 ↗"}),c.jsx("h2",{style:{margin:"14px 0 6px",fontSize:"1.5rem"},children:f.title}),c.jsx("p",{style:{color:"var(--text-mid)",marginBottom:8},children:f.desc}),c.jsx("button",{className:"btn btn-sm",style:{margin:"2px 0 6px",borderColor:"rgba(139,92,246,.5)"},onClick:()=>{const h=(f.category==="reading"||f.category==="product",f.title);try{sessionStorage.setItem("skeleton-prefill",JSON.stringify({topic:h,domain:f.category==="reading"?"book":f.category==="product"?"product":f.category==="tech"||f.category==="frontend"?"frontend":"general"}))}catch{}l(null),e("/apps/skeleton")},title:"把这篇文章的主题带进骨架整理台，让知野列出问题式骨架，答案自己填",children:"✦ 用这篇整理骨架（答案自己填）→"}),c.jsx("div",{className:"work-meta",children:f.tags.map(h=>c.jsx("span",{className:"badge",children:h},h))}),c.jsx("hr",{style:{border:"none",borderTop:"1px solid var(--line-soft)",margin:"18px 0"}}),c.jsx("div",{className:"article-body",dangerouslySetInnerHTML:{__html:Bu(f.body)}})]})})})]})}const Fs=[{id:"inspire",label:"设计灵感",icon:"✦",en:"INSPIRATION"},{id:"material",label:"素材资源",icon:"◈",en:"ASSETS"},{id:"learning",label:"学习提升",icon:"◐",en:"LEARNING"},{id:"earn",label:"接单变现",icon:"◇",en:"FREELANCE"},{id:"create",label:"内容创作",icon:"✎",en:"CREATION"},{id:"ai",label:"AI 工具",icon:"✳",en:"AI TOOLS"}],qw=[{name:"前端灵感入口（12 站收藏单）",from:"公众号「Kryon 大前端架构师」",token:"AfsKdJe6Vo3DJQx0WPQciZlFnrf"},{name:"副业 / 搞钱网站清单（7 个）",from:"公众号「一支童谣」2024-11-17",token:"WNfadQcYoouD5tx34I5crqIznPh"},{name:"学习资源网站清单（4 个）",from:"公众号「后期圈」2024-04-25",token:"MwtJdAU9RoP6IIxqSvwcZ6Qgnkf"},{name:"每天一个 AI 干货 Day76 · 内容创作者 AI 工具箱",from:"每天一个 AI 干货",token:"FM6JdJzt9osbk0xDDEBciPLLnOd"},{name:"网站收藏 · 创意素材与 AI 工具",from:"本站整理",token:""}],Ly=[{name:"CodePen",url:"https://codepen.io",cat:"inspire",source:"前端灵感入口",desc:"CSS 动画、交互 demo，能直接读源码。拆解实现第一站。"},{name:"Dribbble",url:"https://dribbble.com",cat:"inspire",source:"前端灵感入口",desc:"设计概念与视觉稿，找配色、找风格。"},{name:"Behance",url:"https://www.behance.net",cat:"inspire",source:"前端灵感入口",desc:"完整品牌站与视觉项目，从概念到成品。"},{name:"Awwwards",url:"https://www.awwwards.com",cat:"inspire",source:"前端灵感入口",desc:"「网页还能这样做」——前沿网页设计作品站。"},{name:"Godly",url:"https://godly.website",cat:"inspire",source:"前端灵感入口",desc:"精选高质量网站案例，首页动工时先看这里定方向。"},{name:"Land-book",url:"https://land-book.com",cat:"inspire",source:"前端灵感入口",desc:"落地页设计合集，看首屏结构与排版。"},{name:"One Page Love",url:"https://onepagelove.com",cat:"inspire",source:"前端灵感入口",desc:"单页网站灵感库，个人站首页参考。"},{name:"UI Movement",url:"https://uimovement.com",cat:"inspire",source:"前端灵感入口",desc:"交互与微动效：按钮反馈、切换、加载态细节。"},{name:"Collect UI",url:"https://collectui.com",cat:"inspire",source:"前端灵感入口",desc:"按类型找现成组件（登录页/卡片/开关）。"},{name:"Uiverse",url:"https://uiverse.io",cat:"inspire",source:"前端灵感入口",desc:"开源 UI 组件，很多可直接改造使用。"},{name:"Figma Community",url:"https://www.figma.com/community",cat:"inspire",source:"前端灵感入口",desc:"Figma 社区模板与组件资源。"},{name:"Mobbin",url:"https://mobbin.com",cat:"inspire",source:"前端灵感入口",desc:"真实 App 页面流、表单、onboarding。小程序动工时用。"},{name:"爱给网 Aigei",url:"https://www.aigei.com/",cat:"material",source:"本站整理",desc:"音效/配乐、视频模板、3D 模型、平面与游戏素材，外加 AI 生图/生视频/配音与在线剪辑。含免费、CC 免费商用与付费版权。"},{name:"Muhou 幕后",url:"https://muhou.net",cat:"material",source:"学习资源清单",desc:"国内老牌素材站，以国外资源为主：平面、视频、AE/PR 模板、工具插件，每日更新、有限免正版资源。"},{name:"公考知识库",url:"https://www.wolai.com/shangan/eTk9MfMbm1AtJUa4SrwREC",cat:"learning",source:"学习资源清单",desc:"免费公考知识库，含题型、文字讲解、视频，可搜索，作者持续更新。"},{name:"私人电子书库",url:"https://zuoshipin.com/sites/12799.html",cat:"learning",source:"学习资源清单",desc:"基于 AList 搭建的免费电子书库，可下载、可在线阅读。"},{name:"大学生资源网",url:"https://www.dxzy163.com/",cat:"learning",source:"学习资源清单",desc:"无广告学习资源站，覆盖中小学到大学课程及考研、考公、考证资源，支持在线观看。"},{name:"终身教育平台",url:"https://le.ouchn.cn/home",cat:"learning",source:"副业搞钱清单",desc:"国家开放大学出品，50 万+免费课程，涵盖健康管理/职业技能/演讲口才/应用文写作。"},{name:"WPS 学堂",url:"https://www.wps.cn/learning/",cat:"learning",source:"副业搞钱清单",desc:"WPS 官方免费教程，Word/Excel/PPT 入门到进阶，每天半小时。"},{name:"云队友",url:"https://www.duiyou360.com/",cat:"earn",source:"副业搞钱清单",desc:"兼职写文案/视频剪辑/市场运营，上架技能、明码标价，平台审核结算；剪辑按小时 30 元起。"},{name:"一品威客",url:"https://www.epwk.com/",cat:"earn",source:"副业搞钱清单",desc:"2010 年创立的老牌平台，创意设计/技术开发/广告策划，任务丰富、收益透明。"},{name:"RW 实验室",url:"https://www.rwnomad.com/",cat:"earn",source:"副业搞钱清单",desc:"数字游民/自由职业者远程工作平台，国内+跨国项目，技术/设计/翻译岗。"},{name:"小红书创作服务平台",url:"https://creator.xiaohongshu.com/",cat:"create",source:"副业搞钱清单",desc:"小红书官方培训：账号创建→爆文标题/高曝光技巧/账号运营；万粉账号可接广告。"},{name:"头条号创作训练营",url:"https://mp.toutiao.com/",cat:"create",source:"副业搞钱清单",desc:"0 粉丝门槛写作变现，官方训练营讲爆款内容/引流/广告变现。"},{name:"Perplexity",url:"https://www.perplexity.ai/",cat:"ai",source:"AI 工具箱 Day76",desc:"智能搜索，带来源引用的对话式搜索引擎。"},{name:"MindOS",url:"https://mindos.com/",cat:"ai",source:"AI 工具箱 Day76",desc:"数字员工，把 AI 组装成可协作的助手。"},{name:"ChatDOC",url:"https://chatdoc.com/",cat:"ai",source:"AI 工具箱 Day76",desc:"阅读文档，和 PDF/Word 直接对话提问。"},{name:"Monica",url:"https://monica.im/",cat:"ai",source:"AI 工具箱 Day76",desc:"内容总结，浏览器侧边栏 AI 助手。"},{name:"Upword",url:"https://www.upword.ai/",cat:"ai",source:"AI 工具箱 Day76",desc:"内容总结，把长文提炼成要点。"},{name:"BibiGPT",url:"https://bibigpt.co/",cat:"ai",source:"AI 工具箱 Day76",desc:"视频总结，一键提炼视频/播客内容。"},{name:"讯飞听见",url:"https://www.iflyrec.com/",cat:"ai",source:"AI 工具箱 Day76",desc:"会议整理，语音转写与纪要。"},{name:"Claude",url:"https://claude.ai/",cat:"ai",source:"AI 工具箱 Day76",desc:"会议整理/长文写作，Anthropic 的对话模型。"},{name:"PromptPerfect",url:"https://promptperfect.jina.ai/",cat:"ai",source:"AI 工具箱 Day76",desc:"获取灵感，自动优化提示词。"},{name:"FormulaBot",url:"https://formulabot.com/",cat:"ai",source:"AI 工具箱 Day76",desc:"整理 Excel，用自然语言生成公式。"},{name:"Dify",url:"https://dify.ai/",cat:"ai",source:"AI 工具箱 Day76",desc:"打造私人/企业专属知识体系，LLM 应用开发平台。"}],uc=Ly.length;Object.fromEntries(Fs.map(e=>[e.id,e.label]));Object.fromEntries(Fs.map(e=>[e.id,e.icon]));Object.fromEntries(Fs.map(e=>[e.id,e.en]));function Am(e){try{return new URL(e).hostname.replace(/^www\./,"")}catch{return e}}function Kw(){const[e,n]=w.useState("all"),[t,r]=w.useState(""),i=w.useMemo(()=>{const a=t.trim().toLowerCase(),o=Ly.filter(l=>e!=="all"&&l.cat!==e?!1:a?`${l.name} ${l.desc} ${l.source} ${Am(l.url)}`.toLowerCase().includes(a):!0);return Fs.filter(l=>e==="all"||l.id===e).map(l=>({...l,items:o.filter(u=>u.cat===l.id)})).filter(l=>l.items.length>0)},[e,t]),s=i.reduce((a,o)=>a+o.items.length,0);return c.jsxs("div",{className:"page container",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"BOOKMARKS"}),c.jsx("h1",{className:"page-title",children:"网站链接"}),c.jsxs("p",{className:"page-desc",children:[uc," 个收藏站点，按用途分组。都是「只统计、不深挖」的好站—— 找灵感、找素材、找工具时来这里翻。点卡片在新标签页打开。"]})]}),c.jsxs("div",{className:"knowledge-toolbar",children:[c.jsx("input",{className:"input",placeholder:"搜索站名、用途或来源…",value:t,onChange:a=>r(a.target.value),"aria-label":"搜索网站"}),c.jsxs("div",{className:"chip-row",style:{margin:0},children:[c.jsxs("button",{className:`chip ${e==="all"?"active":""}`,onClick:()=>n("all"),children:[c.jsx("span",{className:"chip-dot"}),"全部",c.jsx("span",{className:"chip-count",children:uc})]}),Fs.map(a=>c.jsxs("button",{className:`chip ${e===a.id?"active":""}`,onClick:()=>n(a.id),children:[c.jsx("span",{children:a.icon}),a.label]},a.id))]}),c.jsxs("span",{className:"kb-count",children:[s," / ",uc]})]}),c.jsx(Xt,{mode:"wait",children:c.jsx(he.div,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},exit:{opacity:0,y:-8},transition:{duration:.24},children:s===0?c.jsxs("div",{className:"empty",children:[c.jsx("div",{className:"empty-icon",children:"🔗"}),c.jsx("div",{className:"empty-title",children:"没有匹配的网站"}),c.jsx("div",{children:"换个关键词，或点「全部」"})]}):i.map(a=>c.jsxs("section",{className:"link-group",children:[c.jsxs("div",{className:"link-group-head",children:[c.jsx("span",{className:"link-group-icon",children:a.icon}),c.jsx("h2",{className:"link-group-title",children:a.label}),c.jsx("span",{className:"link-group-en",children:a.en}),c.jsx("span",{className:"link-group-count",children:a.items.length})]}),c.jsx(Pr,{className:"link-grid",stagger:.03,children:a.items.map(o=>c.jsx(Ar,{children:c.jsxs("a",{className:"link-card",href:o.url,target:"_blank",rel:"noopener noreferrer",children:[c.jsxs("div",{className:"link-card-top",children:[c.jsx("span",{className:"link-card-name",children:o.name}),c.jsx("span",{className:"link-card-go",children:"↗"})]}),c.jsx("div",{className:"link-card-host",children:Am(o.url)}),c.jsx("div",{className:"link-card-desc",children:o.desc}),c.jsx("div",{className:"link-card-src",children:o.source})]})},o.url))})]},a.id))},e+t)}),c.jsxs("div",{className:"link-sources",children:[c.jsx("div",{className:"link-sources-title",children:"收藏来源"}),qw.filter(a=>a.token).map(a=>c.jsxs("a",{href:`https://my.feishu.cn/docx/${a.token}`,target:"_blank",rel:"noopener noreferrer",children:[a.name," ",c.jsxs("span",{children:["· ",a.from," ↗"]})]},a.token)),c.jsx("div",{className:"link-sources-note",children:"网站按约定只做统计、不做深度笔记；来源清单在飞书，点上面可在飞书打开原文。"})]})]})}const dc={updatedAt:"2026-11-22",total:322},fc=[{id:"1b8abdf1-40ea-4153-823a-b68b565721a9",parent:null,text:"能力骨架 · 只列要掌握的知识点（问题式），答案自己学完自己填 · 2026-11-22 剪裁版",hl:"red",finish:!1,link:""},{id:"4a2236a0-e581-4879-9d41-6aefda721eb8",parent:"1b8abdf1-40ea-4153-823a-b68b565721a9",text:"① 前端技术 · 学过要能跑起来",hl:"cyan",finish:!1,link:""},{id:"09978f2b-16a2-44d2-971c-db76ea5a3fce",parent:"4a2236a0-e581-4879-9d41-6aefda721eb8",text:"JS / TS 语言核心",hl:"blue",finish:!1,link:""},{id:"a97bd196-d355-4104-bcc4-70f9741e90d8",parent:"09978f2b-16a2-44d2-971c-db76ea5a3fce",text:"L0 前置 · 能写静态页",hl:"grey",finish:!1,link:""},{id:"df67c381-4e85-4f4a-870d-6d709708914c",parent:"a97bd196-d355-4104-bcc4-70f9741e90d8",text:"变量 / 类型 / 运算符，let-const-var 区别能讲清吗？",hl:"",finish:!1,link:""},{id:"0af9585e-1043-466e-8d03-84c4a1a7dbd4",parent:"a97bd196-d355-4104-bcc4-70f9741e90d8",text:"函数、作用域、闭包是什么，举得出使用场景吗？",hl:"",finish:!1,link:""},{id:"1852a828-5638-4376-b822-a2687d6edc77",parent:"a97bd196-d355-4104-bcc4-70f9741e90d8",text:"数组 / 对象常用方法（map/filter/reduce）能徒手用吗？",hl:"",finish:!1,link:""},{id:"1cc26a41-393f-4cce-aa8d-4c76892ec3c0",parent:"09978f2b-16a2-44d2-971c-db76ea5a3fce",text:"L1 入门 · 能写交互",hl:"blue",finish:!1,link:""},{id:"b5e8f410-7b79-4cbd-9c30-6cf9aa93e4ae",parent:"1cc26a41-393f-4cce-aa8d-4c76892ec3c0",text:"原型 / 原型链 / 继承，能画出来讲清吗？",hl:"",finish:!1,link:""},{id:"a1120dd5-bbdf-47cf-a90d-6870c7979b2f",parent:"1cc26a41-393f-4cce-aa8d-4c76892ec3c0",text:"this 的四种绑定规则分别是什么？",hl:"",finish:!1,link:""},{id:"40358ed7-d557-4f95-949e-1617f8de0440",parent:"1cc26a41-393f-4cce-aa8d-4c76892ec3c0",text:"事件循环：宏任务 / 微任务执行顺序能推演吗？",hl:"",finish:!1,link:""},{id:"fdad7dd7-983e-4535-bb8b-500eb5909284",parent:"1cc26a41-393f-4cce-aa8d-4c76892ec3c0",text:"Promise / async-await / 并发控制怎么写？",hl:"",finish:!1,link:""},{id:"b508cec7-5a57-4891-bf64-39ac60bdc970",parent:"1cc26a41-393f-4cce-aa8d-4c76892ec3c0",text:"DOM 操作与事件委托怎么做得更高效？",hl:"",finish:!1,link:""},{id:"22c81d7b-bdff-4844-9248-369e9a8f709b",parent:"09978f2b-16a2-44d2-971c-db76ea5a3fce",text:"L2 进阶 · 能写工程",hl:"yellow",finish:!1,link:""},{id:"d87e78e4-cab2-40a0-aed3-da82055c74fc",parent:"22c81d7b-bdff-4844-9248-369e9a8f709b",text:"ES Module / CommonJS 差异与循环依赖怎么处理？",hl:"",finish:!1,link:""},{id:"e6140e9b-0113-4cb8-bf96-ce87b15571ef",parent:"22c81d7b-bdff-4844-9248-369e9a8f709b",text:"深拷贝 / 防抖节流 / 柯里化能徒手实现吗？",hl:"",finish:!1,link:""},{id:"11c760f5-7eb4-4e75-b985-1e06c32ec308",parent:"22c81d7b-bdff-4844-9248-369e9a8f709b",text:"错误与异常处理：try-catch / Promise.catch / 全局兜底怎么分层？",hl:"",finish:!1,link:""},{id:"5b1c41bf-82b1-4e45-8807-19f7b2d212c2",parent:"22c81d7b-bdff-4844-9248-369e9a8f709b",text:"模块化与包管理：npm / pnpm 幽灵依赖是怎么回事？",hl:"",finish:!1,link:""},{id:"e87f5a39-682a-47fa-a32c-ace3f7a1b1af",parent:"09978f2b-16a2-44d2-971c-db76ea5a3fce",text:"L3 深入原理",hl:"olive",finish:!1,link:""},{id:"7cf9ab1c-2ff6-451f-b1f5-e2a743bb724a",parent:"e87f5a39-682a-47fa-a32c-ace3f7a1b1af",text:"V8 执行机制：编译、隐藏类、内联缓存懂吗？",hl:"",finish:!1,link:""},{id:"56b7d65a-2952-49ec-80fc-06158b80b8a5",parent:"e87f5a39-682a-47fa-a32c-ace3f7a1b1af",text:"垃圾回收：标记清除 / 分代收集 / 内存泄漏怎么定位？",hl:"",finish:!1,link:""},{id:"51cc28ea-dc85-4c9c-b17d-6f526e237625",parent:"e87f5a39-682a-47fa-a32c-ace3f7a1b1af",text:"TS 类型系统：泛型 / 类型收窄 / 条件类型 / infer 能讲清吗？",hl:"",finish:!1,link:""},{id:"0ee4d9a3-4bcc-408c-b057-4f2ba47a6f09",parent:"e87f5a39-682a-47fa-a32c-ace3f7a1b1af",text:"TS 在 Vue3 里怎么落地，declare 与 .d.ts 怎么写？",hl:"",finish:!1,link:""},{id:"b48640a4-71d6-48e7-b986-d2468b6da5c9",parent:"09978f2b-16a2-44d2-971c-db76ea5a3fce",text:"L4 资深架构",hl:"red",finish:!1,link:""},{id:"bdaa9dab-64a0-430c-84da-5e199594bfd4",parent:"b48640a4-71d6-48e7-b986-d2468b6da5c9",text:"如何设计一套可维护的类型体系与公共 API？",hl:"",finish:!1,link:""},{id:"a7560ae6-b720-4950-be91-86f219b97a4f",parent:"b48640a4-71d6-48e7-b986-d2468b6da5c9",text:"大型项目的构建性能与产物体积怎么系统优化？",hl:"",finish:!1,link:""},{id:"f50b4997-a49c-45e9-8516-84a74bd70c73",parent:"4a2236a0-e581-4879-9d41-6aefda721eb8",text:"CSS / 布局 / 响应式",hl:"blue",finish:!1,link:""},{id:"430a5ae6-344a-4e4a-983b-c243c55016f7",parent:"f50b4997-a49c-45e9-8516-84a74bd70c73",text:"L0 前置 · 能排版",hl:"grey",finish:!1,link:""},{id:"68f0fd3f-671e-4775-a84d-6d92163990e8",parent:"430a5ae6-344a-4e4a-983b-c243c55016f7",text:"盒模型 / 定位 / 浮动 / BFC 能讲清吗？",hl:"",finish:!1,link:""},{id:"bdcb0b8a-4967-4848-9376-9b0ad6a7e9f4",parent:"430a5ae6-344a-4e4a-983b-c243c55016f7",text:"flex 常用属性与居中方案能徒手写吗？",hl:"",finish:!1,link:""},{id:"0f787690-0bb3-40f9-aba7-47d2dcdd69f1",parent:"f50b4997-a49c-45e9-8516-84a74bd70c73",text:"L1 入门 · 能做页面",hl:"blue",finish:!1,link:""},{id:"41e838de-4dab-4754-8c01-acfd660ec2e5",parent:"0f787690-0bb3-40f9-aba7-47d2dcdd69f1",text:"层叠上下文与 z-index 失效的原因？",hl:"",finish:!1,link:""},{id:"8b016552-3719-467a-b368-a2fa2e8ccfc4",parent:"0f787690-0bb3-40f9-aba7-47d2dcdd69f1",text:"grid 布局与 flex 的取舍？",hl:"",finish:!1,link:""},{id:"9a068fe1-7823-4c64-ba5d-a128f4c1831a",parent:"0f787690-0bb3-40f9-aba7-47d2dcdd69f1",text:"响应式：媒体查询 / rem / vw 各怎么适配？",hl:"",finish:!1,link:""},{id:"be9b2567-9d21-4c76-a1ce-1d44da6c3481",parent:"0f787690-0bb3-40f9-aba7-47d2dcdd69f1",text:"lib-flexible 为什么设 font-size=width/10，540 上限对大屏意味着什么？",hl:"",finish:!1,link:""},{id:"82ed19be-c893-465c-a7e3-d32d30e65b49",parent:"f50b4997-a49c-45e9-8516-84a74bd70c73",text:"L2 进阶 · 能做动效",hl:"yellow",finish:!1,link:""},{id:"b8723b00-46d3-40dc-81d4-c616ad86d82d",parent:"82ed19be-c893-465c-a7e3-d32d30e65b49",text:"transition / animation / fill-mode 怎么配合？",hl:"",finish:!1,link:""},{id:"d309d226-b820-43a3-afa2-2597fa1a7247",parent:"82ed19be-c893-465c-a7e3-d32d30e65b49",text:"cubic-bezier 怎么调出手感，哪些属性会触发重排重绘？",hl:"",finish:!1,link:""},{id:"7308f731-d3c2-4666-b7e8-395b66361404",parent:"82ed19be-c893-465c-a7e3-d32d30e65b49",text:"FLIP 动画与复合层动画怎么选？",hl:"",finish:!1,link:""},{id:"3a18017e-e434-447a-bbc2-2fc66279dc82",parent:"f50b4997-a49c-45e9-8516-84a74bd70c73",text:"L3 深入原理",hl:"olive",finish:!1,link:""},{id:"eeea926c-7b6e-4404-a1f0-c005d0057c8e",parent:"3a18017e-e434-447a-bbc2-2fc66279dc82",text:"浏览器渲染流程：解析→样式→布局→绘制→合成 全流程？",hl:"",finish:!1,link:""},{id:"207853f2-a36d-492a-847a-14eca6fce558",parent:"3a18017e-e434-447a-bbc2-2fc66279dc82",text:"BFC / 层叠上下文的底层规则，重排重绘如何避免？",hl:"",finish:!1,link:""},{id:"4e3a3c31-3bd2-41ab-9b7b-6b51ade75e98",parent:"f50b4997-a49c-45e9-8516-84a74bd70c73",text:"L4 资深架构",hl:"red",finish:!1,link:""},{id:"191bce2b-459c-4eaf-b073-a29b699a88e0",parent:"4e3a3c31-3bd2-41ab-9b7b-6b51ade75e98",text:"如何设计一套主题 / 设计令牌 / 多端适配体系？",hl:"",finish:!1,link:""},{id:"d68c867d-ef7b-44e6-bb4d-af3bd191c9ae",parent:"4a2236a0-e581-4879-9d41-6aefda721eb8",text:"Vue2 · 从 0 到资深",hl:"blue",finish:!1,link:""},{id:"b85d6be4-c4a8-42cf-bd02-603337743ad1",parent:"d68c867d-ef7b-44e6-bb4d-af3bd191c9ae",text:"L0 前置",hl:"grey",finish:!1,link:""},{id:"9e7191a1-d93a-41a5-9713-b8055daf3114",parent:"b85d6be4-c4a8-42cf-bd02-603337743ad1",text:"HTML/CSS 能写静态页，JS 基础（类型/函数/作用域）够用吗？",hl:"",finish:!1,link:""},{id:"c3c84047-ae7f-4e97-8fd7-802d5e1bdd3f",parent:"b85d6be4-c4a8-42cf-bd02-603337743ad1",text:"DOM 操作与事件、npm / Vue CLI 起项目会吗？",hl:"",finish:!1,link:""},{id:"1959e9a3-3333-415b-8718-7cd06db57e49",parent:"d68c867d-ef7b-44e6-bb4d-af3bd191c9ae",text:"L1 入门 · 能搭页面",hl:"blue",finish:!1,link:""},{id:"28575331-10b1-4a5c-bae1-a787c6d51d18",parent:"1959e9a3-3333-415b-8718-7cd06db57e49",text:"Vue 实例 el/data/methods 与模板语法 {{}} 会用吗？",hl:"",finish:!1,link:""},{id:"401bea11-74a5-4757-b6aa-63cbca9ec4fe",parent:"1959e9a3-3333-415b-8718-7cd06db57e49",text:"指令 v-bind / v-model / v-if / v-for / v-show / v-on 都会吗？",hl:"",finish:!1,link:""},{id:"33c568ba-3331-47d5-bd79-b7dd5f101063",parent:"1959e9a3-3333-415b-8718-7cd06db57e49",text:"computed 与 watch 的区别和各自场景？",hl:"",finish:!1,link:""},{id:"07d58f7c-c7e0-411f-a4c7-c225563a8ca8",parent:"1959e9a3-3333-415b-8718-7cd06db57e49",text:"生命周期 created/mounted/updated/destroyed 何时用？",hl:"",finish:!1,link:""},{id:"00942bb1-295d-40a7-80c1-c7c64cc389d9",parent:"1959e9a3-3333-415b-8718-7cd06db57e49",text:"组件定义、全局/局部注册、props 传值、$emit 抛事件？",hl:"",finish:!1,link:""},{id:"ab31e872-a7fb-47ea-b2c2-2f955adb7245",parent:"1959e9a3-3333-415b-8718-7cd06db57e49",text:"scoped CSS、:class / :style 绑定怎么写？",hl:"",finish:!1,link:""},{id:"1023b488-a96e-4839-b06c-54c982dfcc32",parent:"d68c867d-ef7b-44e6-bb4d-af3bd191c9ae",text:"L2 进阶 · 能写业务",hl:"yellow",finish:!1,link:""},{id:"030a222a-4e04-409d-b73c-44f60226ddbe",parent:"1023b488-a96e-4839-b06c-54c982dfcc32",text:"组件通信全解：props/$emit、$parent/$children、provide/inject、event bus、Vuex？",hl:"",finish:!1,link:""},{id:"1f242c66-0086-461a-8150-abb90cd44dbf",parent:"1023b488-a96e-4839-b06c-54c982dfcc32",text:"Vue Router：动态/嵌套路由、导航守卫、懒加载、query/params？",hl:"",finish:!1,link:""},{id:"bf005ae0-8d56-4168-88cd-2bed2ede263e",parent:"1023b488-a96e-4839-b06c-54c982dfcc32",text:"Vuex：state/getters/mutations/actions/modules、辅助函数、严格模式？",hl:"",finish:!1,link:""},{id:"5bf46541-832d-4f5f-97e4-fcff9294271d",parent:"1023b488-a96e-4839-b06c-54c982dfcc32",text:"插槽：默认/具名/作用域插槽、v-slot 怎么用？",hl:"",finish:!1,link:""},{id:"12004c6e-e866-41de-b2a9-c44081af884e",parent:"1023b488-a96e-4839-b06c-54c982dfcc32",text:"动态组件 / keep-alive / 异步组件怎么用？",hl:"",finish:!1,link:""},{id:"c619b765-3649-4deb-b2a2-f3fe689c2c47",parent:"1023b488-a96e-4839-b06c-54c982dfcc32",text:"自定义指令 / 过滤器 / mixins 冲突怎么处理？",hl:"",finish:!1,link:""},{id:"8a2c15c8-1c6e-4f76-8c4f-e48834c8f679",parent:"1023b488-a96e-4839-b06c-54c982dfcc32",text:"ref / $refs / $nextTick 的时机与原理？",hl:"",finish:!1,link:""},{id:"b6d589c4-9a41-46ca-9c96-c6242369d696",parent:"1023b488-a96e-4839-b06c-54c982dfcc32",text:"表单校验与组件封装规范怎么定？",hl:"",finish:!1,link:""},{id:"d024f57c-78ab-4dca-8f56-980bd26ce1ef",parent:"d68c867d-ef7b-44e6-bb4d-af3bd191c9ae",text:"L3 深入原理",hl:"olive",finish:!1,link:""},{id:"f354c5a1-b14c-426c-abfe-513b2b503d74",parent:"d024f57c-78ab-4dca-8f56-980bd26ce1ef",text:"响应式：Object.defineProperty 劫持、Dep/Watcher 依赖收集怎么运作？",hl:"",finish:!1,link:""},{id:"0701cd59-cdc9-4bc7-b6f3-eea291d1b280",parent:"d024f57c-78ab-4dca-8f56-980bd26ce1ef",text:"数组响应式为何要重写方法、Vue.set 为何存在？",hl:"",finish:!1,link:""},{id:"6ad45513-5688-4caa-a013-d49e6a340427",parent:"d024f57c-78ab-4dca-8f56-980bd26ce1ef",text:"虚拟 DOM 与双端 diff、key 的作用、为什么不能用 index？",hl:"",finish:!1,link:""},{id:"34e1912a-8ce8-49f2-a3b9-a38c560f9045",parent:"d024f57c-78ab-4dca-8f56-980bd26ce1ef",text:"模板编译：template→AST→render function→VNode 全流程？",hl:"",finish:!1,link:""},{id:"9d083350-15c2-45c3-9b6f-bfdd8b79ed37",parent:"d024f57c-78ab-4dca-8f56-980bd26ce1ef",text:"nextTick 的事件循环原理？",hl:"",finish:!1,link:""},{id:"ef5aa6a0-d56b-4a4a-8b1b-c89a1fcd9272",parent:"d024f57c-78ab-4dca-8f56-980bd26ce1ef",text:"hash vs history 路由的实现差异？",hl:"",finish:!1,link:""},{id:"a1c83d55-6078-4f46-a974-d9d6794cf2b2",parent:"d68c867d-ef7b-44e6-bb4d-af3bd191c9ae",text:"L4 资深架构",hl:"red",finish:!1,link:""},{id:"01cd4e16-a6e7-49e2-94fe-280561850fdf",parent:"a1c83d55-6078-4f46-a974-d9d6794cf2b2",text:"性能优化：v-if vs v-show、computed 缓存、函数式组件、事件销毁怎么做？",hl:"",finish:!1,link:""},{id:"59b91045-1eea-44d1-b1b9-c7be99d81241",parent:"a1c83d55-6078-4f46-a974-d9d6794cf2b2",text:"大数据量渲染：虚拟列表 / 时间分片怎么落地？",hl:"",finish:!1,link:""},{id:"e2afb784-deb7-4528-8b98-3a7cb5b8b9e5",parent:"a1c83d55-6078-4f46-a974-d9d6794cf2b2",text:"组件库设计：API 设计 / 按需引入 / 主题定制 / 文档站？",hl:"",finish:!1,link:""},{id:"9047e617-941d-4e27-b582-bd280630d43a",parent:"a1c83d55-6078-4f46-a974-d9d6794cf2b2",text:"vue2→vue3 升级策略与破坏性变更清单？",hl:"",finish:!1,link:""},{id:"493b872c-f27b-4195-9502-640982185dc3",parent:"a1c83d55-6078-4f46-a974-d9d6794cf2b2",text:"SSR / Nuxt 的 hydration 是怎么接管的？",hl:"",finish:!1,link:""},{id:"1aebf62e-8182-46b2-a179-275142d6400c",parent:"a1c83d55-6078-4f46-a974-d9d6794cf2b2",text:"大型状态拆分、持久化、Webpack 构建优化 / 拆包 / CDN？",hl:"",finish:!1,link:""},{id:"f951eb07-9e6f-4876-be1c-e25b364d64d5",parent:"a1c83d55-6078-4f46-a974-d9d6794cf2b2",text:"微前端里怎么集成 Vue2 子应用？",hl:"",finish:!1,link:""},{id:"0db0dc77-ca09-4c88-bc2f-459f958a13c1",parent:"a1c83d55-6078-4f46-a974-d9d6794cf2b2",text:"单测 + E2E、内存泄漏排查、性能监控、错误捕获怎么做？",hl:"",finish:!1,link:""},{id:"55513398-7528-40d1-b1c8-56e98921bb54",parent:"a1c83d55-6078-4f46-a974-d9d6794cf2b2",text:"能读源码、定位框架级 bug、给开源提 PR 吗？",hl:"",finish:!1,link:""},{id:"69cb2de4-7138-432e-86e4-6235bb977fe8",parent:"4a2236a0-e581-4879-9d41-6aefda721eb8",text:"Vue3 · 从 0 到资深",hl:"blue",finish:!1,link:""},{id:"b5ec24ed-d29e-4002-a866-daea00125f04",parent:"69cb2de4-7138-432e-86e4-6235bb977fe8",text:"L0 前置",hl:"grey",finish:!1,link:""},{id:"0b9e996f-1877-4ef9-b379-494fdcb17698",parent:"b5ec24ed-d29e-4002-a866-daea00125f04",text:"有 Vue2 基础或 JS/TS 基础，setup 心智模型能接受吗？",hl:"",finish:!1,link:""},{id:"d53b111d-637e-47a3-88dc-30db92e5e432",parent:"69cb2de4-7138-432e-86e4-6235bb977fe8",text:"L1 入门 · 能搭页面",hl:"blue",finish:!1,link:""},{id:"a7f6f663-1ac4-4240-8e19-b72044dc2c94",parent:"d53b111d-637e-47a3-88dc-30db92e5e432",text:"createApp / Composition API / setup 怎么用？",hl:"",finish:!1,link:""},{id:"937b0c5e-8d29-45dd-beb1-2ca055010915",parent:"d53b111d-637e-47a3-88dc-30db92e5e432",text:"ref / reactive 的区别，为什么解构 reactive 会丢失响应？toRefs / toRef？",hl:"",finish:!1,link:""},{id:"d584cd3a-8ade-4952-87d0-49a0d218ddc0",parent:"d53b111d-637e-47a3-88dc-30db92e5e432",text:"computed / watch / watchEffect 的区别、停止监听、副作用清理？",hl:"",finish:!1,link:""},{id:"dee92d1c-56f5-40bf-92d6-aa171cc29fc4",parent:"d53b111d-637e-47a3-88dc-30db92e5e432",text:"生命周期钩子在 setup 里怎么对应？",hl:"",finish:!1,link:""},{id:"4f438d74-d384-490f-a328-350f2b667190",parent:"d53b111d-637e-47a3-88dc-30db92e5e432",text:"模板语法与指令、组件注册、props / emit 和 Vue2 有何不同？",hl:"",finish:!1,link:""},{id:"e259d07f-ba68-4056-8e8c-8dbef73d37ba",parent:"69cb2de4-7138-432e-86e4-6235bb977fe8",text:"L2 进阶 · 能写业务",hl:"yellow",finish:!1,link:""},{id:"6143b134-7b6e-46b7-b6b6-8bb055b25fb7",parent:"e259d07f-ba68-4056-8e8c-8dbef73d37ba",text:"组件通信：provide/inject、defineProps/defineEmits、v-model 升级？",hl:"",finish:!1,link:""},{id:"efcf188a-fbd2-44cc-a4e3-8e9764206566",parent:"e259d07f-ba68-4056-8e8c-8dbef73d37ba",text:"Vue Router4：导航守卫、组合式 API 用法、路由懒加载？",hl:"",finish:!1,link:""},{id:"0bf9eb90-0f28-421a-9d56-f9bc44934168",parent:"e259d07f-ba68-4056-8e8c-8dbef73d37ba",text:"Pinia：store 定义、状态持久化、大型项目状态拆分？",hl:"",finish:!1,link:""},{id:"e73d054a-2ca9-4c6b-9735-f3d78043ebf4",parent:"e259d07f-ba68-4056-8e8c-8dbef73d37ba",text:"插槽 / 动态组件 / keep-alive / 异步组件在 Vue3 怎么写？",hl:"",finish:!1,link:""},{id:"ad30fa70-62c0-488f-a280-c53859e90327",parent:"e259d07f-ba68-4056-8e8c-8dbef73d37ba",text:"Teleport / Suspense 解决什么问题？",hl:"",finish:!1,link:""},{id:"da040914-8f67-4c1e-97fc-071bdab7a484",parent:"69cb2de4-7138-432e-86e4-6235bb977fe8",text:"L3 深入原理",hl:"olive",finish:!1,link:""},{id:"3f12a2ce-b8e7-4d6d-af28-b8d8b82f3d85",parent:"da040914-8f67-4c1e-97fc-071bdab7a484",text:"响应式：Proxy / Reflect 相比 defineProperty 的优势？",hl:"",finish:!1,link:""},{id:"e0e1e7ea-9af3-45b4-aa5a-b8dd38d415ec",parent:"da040914-8f67-4c1e-97fc-071bdab7a484",text:"track / trigger 依赖收集与 effect 机制？",hl:"",finish:!1,link:""},{id:"df37bea1-dc63-4cc8-a8d2-530e78b028e7",parent:"da040914-8f67-4c1e-97fc-071bdab7a484",text:"Diff 优化：静态提升 / patchFlag / 事件缓存 / 最长递增子序列？",hl:"",finish:!1,link:""},{id:"ce8ad991-a8fa-4089-b5d1-33ca338d1ba8",parent:"da040914-8f67-4c1e-97fc-071bdab7a484",text:"模板编译与 Block Tree 优化懂吗？",hl:"",finish:!1,link:""},{id:"8d1f9107-77df-4a40-9e33-9eb2d51aa214",parent:"69cb2de4-7138-432e-86e4-6235bb977fe8",text:"L4 资深架构",hl:"red",finish:!1,link:""},{id:"241e50f0-4c37-4066-8cea-cdc6202e4ac2",parent:"8d1f9107-77df-4a40-9e33-9eb2d51aa214",text:"SSR / SSG（Nuxt3）hydration 与踩坑？",hl:"",finish:!1,link:""},{id:"cfefa57e-3e32-4581-ac5a-b3c18788cbf3",parent:"8d1f9107-77df-4a40-9e33-9eb2d51aa214",text:"Vue3 + TS 大型项目类型设计与工程化？",hl:"",finish:!1,link:""},{id:"4df5dc5e-f5c1-4ea9-b387-d4990f04f7f4",parent:"8d1f9107-77df-4a40-9e33-9eb2d51aa214",text:"从 Vue2 迁移的完整策略与回滚方案？",hl:"",finish:!1,link:""},{id:"9444dda8-09ce-4e30-852b-1c69461a3c2e",parent:"8d1f9107-77df-4a40-9e33-9eb2d51aa214",text:"组件库 / 微前端 / 构建优化 / 测试体系怎么搭？",hl:"",finish:!1,link:""},{id:"1030e9cb-d987-4fec-b54a-7d991696b1f4",parent:"4a2236a0-e581-4879-9d41-6aefda721eb8",text:"React（了解 / 对比）",hl:"blue",finish:!1,link:""},{id:"c0f843d6-91c3-4fcd-a1d3-e5aae6bba6ec",parent:"1030e9cb-d987-4fec-b54a-7d991696b1f4",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"037c6921-6186-4afc-9401-576bf6cbdd19",parent:"c0f843d6-91c3-4fcd-a1d3-e5aae6bba6ec",text:"JSX / 组件 / props / state  basics 能讲清吗？",hl:"",finish:!1,link:""},{id:"c5300c22-537a-43d8-845c-b4e2319d7cc6",parent:"c0f843d6-91c3-4fcd-a1d3-e5aae6bba6ec",text:"Hooks：useState/useEffect 依赖数组怎么理解？",hl:"",finish:!1,link:""},{id:"0dbe903d-bd92-437e-98fb-efe724d851eb",parent:"1030e9cb-d987-4fec-b54a-7d991696b1f4",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"9b17ad3f-17be-48ba-8646-528a9ea742f0",parent:"0dbe903d-bd92-437e-98fb-efe724d851eb",text:"状态管理：Redux / Zustand 与 Pinia 的差异？",hl:"",finish:!1,link:""},{id:"82c0b88a-f0dd-4d4d-8dcf-eb5735485e11",parent:"0dbe903d-bd92-437e-98fb-efe724d851eb",text:"路由 React Router 怎么用？",hl:"",finish:!1,link:""},{id:"efd08649-4127-4317-9d86-4240aa466310",parent:"1030e9cb-d987-4fec-b54a-7d991696b1f4",text:"L3 原理",hl:"olive",finish:!1,link:""},{id:"f7a97f4d-a044-467d-b73f-6f394e600d04",parent:"efd08649-4127-4317-9d86-4240aa466310",text:"虚拟 DOM / Fiber 架构 / 调和与 Vue 的 diff 有何不同？",hl:"",finish:!1,link:""},{id:"f615c71b-5ac2-4afd-a404-a5c94d3c785b",parent:"efd08649-4127-4317-9d86-4240aa466310",text:"并发特性 Concurrent / Suspense 解决什么？",hl:"",finish:!1,link:""},{id:"5b32d691-57d4-4f71-ba30-2517eee83574",parent:"4a2236a0-e581-4879-9d41-6aefda721eb8",text:"Three.js / WebGL / Shader",hl:"blue",finish:!1,link:""},{id:"635db3a8-d549-4d88-9e15-ba96955dfeb4",parent:"5b32d691-57d4-4f71-ba30-2517eee83574",text:"L0 前置 · 数学",hl:"grey",finish:!1,link:""},{id:"4c5cfdd9-f3c8-41a6-b8d2-b91b08cb529b",parent:"635db3a8-d549-4d88-9e15-ba96955dfeb4",text:"向量 / 矩阵 / 欧拉角 / 四元数 / 万向节锁能讲清吗？",hl:"",finish:!1,link:""},{id:"90d831b1-712d-45ec-9ace-78514075c7d8",parent:"635db3a8-d549-4d88-9e15-ba96955dfeb4",text:"坐标系与变换（平移/旋转/缩放）怎么算？",hl:"",finish:!1,link:""},{id:"7001edc7-97ac-4e8b-a502-749a414760b6",parent:"5b32d691-57d4-4f71-ba30-2517eee83574",text:"L1 入门 · 能出画面",hl:"blue",finish:!1,link:""},{id:"5dc47fc2-71e3-4819-b9c3-4edcec8220a7",parent:"7001edc7-97ac-4e8b-a502-749a414760b6",text:"场景 / 相机 / 渲染器 / 几何 / 材质 / 光照 六件套怎么用？",hl:"",finish:!1,link:""},{id:"bc277e96-d943-4af7-8cef-53da7c0ee083",parent:"7001edc7-97ac-4e8b-a502-749a414760b6",text:"坐标系、相机（透视/正交）、控制器怎么配？",hl:"",finish:!1,link:""},{id:"f77b7269-0782-46f7-9c6e-57887282c258",parent:"7001edc7-97ac-4e8b-a502-749a414760b6",text:"第一个动画循环 requestAnimationFrame 怎么写？",hl:"",finish:!1,link:""},{id:"324d9701-f9a4-4aa7-b1e0-d8baedebcc9a",parent:"5b32d691-57d4-4f71-ba30-2517eee83574",text:"L2 进阶 · 能出效果",hl:"yellow",finish:!1,link:""},{id:"0d0d12d9-48ef-4716-b746-87540b1f8370",parent:"324d9701-f9a4-4aa7-b1e0-d8baedebcc9a",text:"模型加载：glTF / GLB / 压缩（Draco / KTX2）？",hl:"",finish:!1,link:""},{id:"34da4bda-08c6-4116-8e68-929209b123f5",parent:"324d9701-f9a4-4aa7-b1e0-d8baedebcc9a",text:"动画：AnimationMixer / 关键帧 / 骨骼蒙皮？",hl:"",finish:!1,link:""},{id:"c3ecfe8a-8538-450c-abb9-9f5a6c9afc38",parent:"324d9701-f9a4-4aa7-b1e0-d8baedebcc9a",text:"后处理：Bloom / SSAO / 色调映射怎么接？",hl:"",finish:!1,link:""},{id:"510ecf6f-8935-4b8d-b2f6-ad4c33ea38d2",parent:"324d9701-f9a4-4aa7-b1e0-d8baedebcc9a",text:"拾取：Raycaster 点击/悬浮检测怎么做？",hl:"",finish:!1,link:""},{id:"b69b5bac-f05d-4877-92a3-69cbb5e18453",parent:"324d9701-f9a4-4aa7-b1e0-d8baedebcc9a",text:"纹理：UV / filtering / wrapping / 法线贴图？",hl:"",finish:!1,link:""},{id:"81318ef3-d370-4457-becc-cb2f175ca2db",parent:"5b32d691-57d4-4f71-ba30-2517eee83574",text:"L3 深入原理",hl:"olive",finish:!1,link:""},{id:"a14a8a0d-03a8-4e52-a7d7-f87bbd6470aa",parent:"81318ef3-d370-4457-becc-cb2f175ca2db",text:"GPU 渲染管线：顶点→装配→光栅化→片元→帧缓冲 全流程？",hl:"",finish:!1,link:""},{id:"e97345eb-1b00-497e-aada-f8ba308a046f",parent:"81318ef3-d370-4457-becc-cb2f175ca2db",text:"着色器：GLSL / TSL、attribute-uniform-varying、自定义 Shader？",hl:"",finish:!1,link:""},{id:"b42bcaf0-0568-4ea1-9fff-7f7bce989e74",parent:"81318ef3-d370-4457-becc-cb2f175ca2db",text:"PBR 材质：金属度-粗糙度、IBL 环境光？",hl:"",finish:!1,link:""},{id:"3848d79c-3c02-42b9-8198-cae07e53f496",parent:"81318ef3-d370-4457-becc-cb2f175ca2db",text:"阴影：shadow map 原理、PCF 软化？",hl:"",finish:!1,link:""},{id:"216ea6df-49ec-4cea-b12c-552e5837cd37",parent:"81318ef3-d370-4457-becc-cb2f175ca2db",text:"深度测试 / 透明混合 / 背面剔除 各解决什么？",hl:"",finish:!1,link:""},{id:"e5ddb6ca-5331-4d8d-8cf7-a2bbcedde586",parent:"5b32d691-57d4-4f71-ba30-2517eee83574",text:"L4 资深 · 性能与落地",hl:"red",finish:!1,link:""},{id:"08422b7a-31eb-468e-a53b-f720904631e0",parent:"e5ddb6ca-5331-4d8d-8cf7-a2bbcedde586",text:"性能：drawcall / instancing / LOD / 合批 / 视锥剔除怎么查瓶颈？",hl:"",finish:!1,link:""},{id:"0981bec1-d7a7-415b-a448-3c7f891450b5",parent:"e5ddb6ca-5331-4d8d-8cf7-a2bbcedde586",text:"WebGPU 与 WebGL 差异、TSL 节点材质取舍？",hl:"",finish:!1,link:""},{id:"484d3601-8741-44fc-be9d-00867ede31cb",parent:"e5ddb6ca-5331-4d8d-8cf7-a2bbcedde586",text:"R3F + Drei 声明式写法、WebXR / VR / AR 起步？",hl:"",finish:!1,link:""},{id:"38cece9d-eeb0-48b6-a00f-e3372007eb99",parent:"e5ddb6ca-5331-4d8d-8cf7-a2bbcedde586",text:"物理引擎 Rapier / Cannon 接入思路？",hl:"",finish:!1,link:""},{id:"f91c8360-75ef-46ef-87d6-56ab20d83b7d",parent:"e5ddb6ca-5331-4d8d-8cf7-a2bbcedde586",text:"数字孪生项目落地思路？",hl:"",finish:!1,link:""},{id:"eaf7a60d-a3a4-4e43-a8b5-f8b39eb1b079",parent:"4a2236a0-e581-4879-9d41-6aefda721eb8",text:"Cesium · GIS 可视化",hl:"blue",finish:!1,link:""},{id:"6f395d01-3296-436b-ad91-bca79babb360",parent:"eaf7a60d-a3a4-4e43-a8b5-f8b39eb1b079",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"71e1817f-a557-4d4a-b293-72e84a6cbd01",parent:"6f395d01-3296-436b-ad91-bca79babb360",text:"地形 / 影像 / 实体 Entity / 相机 四件套怎么用？",hl:"",finish:!1,link:""},{id:"d276355f-9ccc-4195-ae05-99d7055108a7",parent:"6f395d01-3296-436b-ad91-bca79babb360",text:"坐标转换：经纬度 / 笛卡尔 / 屏幕坐标？",hl:"",finish:!1,link:""},{id:"a7dc4aac-03a5-46e1-8ab2-0f15fe0d3297",parent:"eaf7a60d-a3a4-4e43-a8b5-f8b39eb1b079",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"24c55a1c-9c9d-404f-a664-62940ace9000",parent:"a7dc4aac-03a5-46e1-8ab2-0f15fe0d3297",text:"标绘 / 量算 / 飞线 / 粒子 / 水波纹等特效怎么实现？",hl:"",finish:!1,link:""},{id:"c769ba63-25e4-4434-8b3c-b2defbecb3ed",parent:"a7dc4aac-03a5-46e1-8ab2-0f15fe0d3297",text:"3D Tiles 加载与样式？",hl:"",finish:!1,link:""},{id:"35a862b5-0207-429d-aabc-98804df5fb6a",parent:"eaf7a60d-a3a4-4e43-a8b5-f8b39eb1b079",text:"L3 深入",hl:"olive",finish:!1,link:""},{id:"610fbe2d-99e6-40f4-b3c5-ac7db51a7b1e",parent:"35a862b5-0207-429d-aabc-98804df5fb6a",text:"Entity vs Primitive 的分工与性能差异？",hl:"",finish:!1,link:""},{id:"8a246097-d655-4b26-83d1-1873cea50534",parent:"35a862b5-0207-429d-aabc-98804df5fb6a",text:"影像服务 xyz / tms / wms / wmts 差异？",hl:"",finish:!1,link:""},{id:"a460a369-3b5a-4673-90fc-aee8559995c9",parent:"35a862b5-0207-429d-aabc-98804df5fb6a",text:"customShader 与空间分析怎么做？",hl:"",finish:!1,link:""},{id:"e1dbc2e1-631e-43a6-be43-3cf9edf22c2f",parent:"eaf7a60d-a3a4-4e43-a8b5-f8b39eb1b079",text:"L4 落地",hl:"red",finish:!1,link:""},{id:"284efc57-5783-407c-9618-b4fa9a1d9150",parent:"e1dbc2e1-631e-43a6-be43-3cf9edf22c2f",text:"视频融合 / 数字孪生 / 二三维联动怎么落地？",hl:"",finish:!1,link:""},{id:"11fbe50e-337b-4108-863b-f81601fee807",parent:"e1dbc2e1-631e-43a6-be43-3cf9edf22c2f",text:"与 Three.js 融合渲染的方案？",hl:"",finish:!1,link:""},{id:"a570e3c7-ff48-4d98-b45c-7218133d5609",parent:"4a2236a0-e581-4879-9d41-6aefda721eb8",text:"工程化 · 构建 / 部署 / 微前端",hl:"blue",finish:!1,link:""},{id:"6176bb94-691a-49ea-888f-e73262ea8831",parent:"a570e3c7-ff48-4d98-b45c-7218133d5609",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"462b39a4-128d-4429-92b2-f889288d6fcc",parent:"6176bb94-691a-49ea-888f-e73262ea8831",text:"Vite / Webpack 基本配置与 dev/build 流程？",hl:"",finish:!1,link:""},{id:"aa26df62-94ec-460f-b77d-b400cf48b3d2",parent:"6176bb94-691a-49ea-888f-e73262ea8831",text:"环境变量 / base 路径 / 别名怎么配？",hl:"",finish:!1,link:""},{id:"14bd95e0-8d49-43a9-a4b1-ff0236548042",parent:"a570e3c7-ff48-4d98-b45c-7218133d5609",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"5f25ea61-76d4-4700-9b63-89dbc9671de2",parent:"14bd95e0-8d49-43a9-a4b1-ff0236548042",text:"拆包 / Tree Shaking / 动态 import 怎么生效？",hl:"",finish:!1,link:""},{id:"7ed5ca8f-2bfc-488f-b2dd-72f1803367d3",parent:"14bd95e0-8d49-43a9-a4b1-ff0236548042",text:"HMR 热更新原理？",hl:"",finish:!1,link:""},{id:"d897d34a-94cf-43fd-8300-3f6b6183cecc",parent:"14bd95e0-8d49-43a9-a4b1-ff0236548042",text:"Source Map 与线上错误定位？",hl:"",finish:!1,link:""},{id:"b5be0b47-0024-460e-ba3b-81243f3f4a91",parent:"a570e3c7-ff48-4d98-b45c-7218133d5609",text:"L3 深入",hl:"olive",finish:!1,link:""},{id:"e3bf0987-072c-426a-9d47-d714468ce381",parent:"b5be0b47-0024-460e-ba3b-81243f3f4a91",text:"Vite 为什么快：ESM + esbuild + Rollup 流程？",hl:"",finish:!1,link:""},{id:"fad4ac2c-15b8-41a2-a94e-19827a42b389",parent:"b5be0b47-0024-460e-ba3b-81243f3f4a91",text:"微前端方案对比：qiankun / wujie / Module Federation / iframe？",hl:"",finish:!1,link:""},{id:"9782e333-16b9-4ee5-ad2b-17af7f6964b7",parent:"b5be0b47-0024-460e-ba3b-81243f3f4a91",text:"wujie 沙箱：JS 隔离 / CSS 隔离怎么做？",hl:"",finish:!1,link:""},{id:"07512cb4-2db6-4767-905c-5b3ff153334b",parent:"a570e3c7-ff48-4d98-b45c-7218133d5609",text:"L4 资深",hl:"red",finish:!1,link:""},{id:"650f1fac-d205-494f-ac1d-2e62927ca0eb",parent:"07512cb4-2db6-4767-905c-5b3ff153334b",text:"monorepo / pnpm workspace 怎么组织？",hl:"",finish:!1,link:""},{id:"c9539eb9-3dcb-4bd3-9a66-0043a6c6e939",parent:"07512cb4-2db6-4767-905c-5b3ff153334b",text:"CI/CD 自动构建与发布流水线？",hl:"",finish:!1,link:""},{id:"34000e93-55c2-4730-be98-53691a5d41ca",parent:"07512cb4-2db6-4767-905c-5b3ff153334b",text:"产物优化：gzip/brotli、哈希、CDN 缓存策略？",hl:"",finish:!1,link:""},{id:"5fa21a0f-5741-4bad-9f7c-463ca566d56d",parent:"07512cb4-2db6-4767-905c-5b3ff153334b",text:"GitHub Pages 项目页 base 路径坑怎么避？",hl:"",finish:!1,link:""},{id:"d988de9f-5d8f-493f-9add-171b980f8664",parent:"1b8abdf1-40ea-4153-823a-b68b565721a9",text:"② 游戏技术 · 引擎与实时渲染",hl:"cyan",finish:!1,link:""},{id:"b6a64d2d-f89f-4e59-ac65-740e91a3415b",parent:"d988de9f-5d8f-493f-9add-171b980f8664",text:"图形渲染基础",hl:"blue",finish:!1,link:""},{id:"d9906a78-0987-484f-8dea-f08034c7a1c6",parent:"b6a64d2d-f89f-4e59-ac65-740e91a3415b",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"4ff8c340-57c7-46a8-b6a8-7c7601e4b397",parent:"d9906a78-0987-484f-8dea-f08034c7a1c6",text:"游戏循环（Game Loop）：固定步长 vs 变步长？",hl:"",finish:!1,link:""},{id:"417ecdab-b583-48a7-a09a-b76690b2782c",parent:"d9906a78-0987-484f-8dea-f08034c7a1c6",text:"精灵 / 图集 / 帧动画怎么组织？",hl:"",finish:!1,link:""},{id:"91546d1a-ad27-41ce-99e9-5007babe0a43",parent:"b6a64d2d-f89f-4e59-ac65-740e91a3415b",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"9e129f80-07ec-4dd4-b345-7a3c02978aec",parent:"91546d1a-ad27-41ce-99e9-5007babe0a43",text:"2D 渲染批次与合批怎么做？",hl:"",finish:!1,link:""},{id:"f17766d0-4646-4d59-ab0b-61bda8d57a3c",parent:"91546d1a-ad27-41ce-99e9-5007babe0a43",text:"粒子系统与缓动动画怎么实现？",hl:"",finish:!1,link:""},{id:"4f13db27-18b0-46f3-9616-3341414a8f1f",parent:"b6a64d2d-f89f-4e59-ac65-740e91a3415b",text:"L3 原理",hl:"olive",finish:!1,link:""},{id:"74581ee3-d4fe-4155-963c-bd5ebd6c974b",parent:"4f13db27-18b0-46f3-9616-3341414a8f1f",text:"渲染管线与 WebGL/Three 的共通点？",hl:"",finish:!1,link:""},{id:"725e8861-f3ad-47eb-84b0-68727999be8e",parent:"4f13db27-18b0-46f3-9616-3341414a8f1f",text:"帧同步与状态同步的差别？",hl:"",finish:!1,link:""},{id:"66ae48fa-0301-4b63-8b26-61e5ce8a67b0",parent:"d988de9f-5d8f-493f-9add-171b980f8664",text:"物理与碰撞",hl:"blue",finish:!1,link:""},{id:"f72f5492-de3b-4ff1-8d7e-edb74cddf27e",parent:"66ae48fa-0301-4b63-8b26-61e5ce8a67b0",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"429afea3-5163-4311-82b1-838f5cdde284",parent:"f72f5492-de3b-4ff1-8d7e-edb74cddf27e",text:"AABB / 圆形碰撞检测怎么写？",hl:"",finish:!1,link:""},{id:"53296f29-f9c6-4686-8613-8c441cbae55c",parent:"f72f5492-de3b-4ff1-8d7e-edb74cddf27e",text:"重力 / 速度 / 加速度积分怎么做？",hl:"",finish:!1,link:""},{id:"60336c5e-05e1-49ce-91a9-5b1891b16c99",parent:"66ae48fa-0301-4b63-8b26-61e5ce8a67b0",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"9aa78fb0-d250-48e4-ae5a-6997d4728e68",parent:"60336c5e-05e1-49ce-91a9-5b1891b16c99",text:"物理引擎（Rapier / Cannon / Box2D）怎么接入？",hl:"",finish:!1,link:""},{id:"25a4410d-070f-4244-9229-b1d52f45b13b",parent:"60336c5e-05e1-49ce-91a9-5b1891b16c99",text:"刚体 / 碰撞体 / 触发器 / 约束怎么配？",hl:"",finish:!1,link:""},{id:"3fb98a08-90d9-49fd-8122-6dc5211aa2a8",parent:"66ae48fa-0301-4b63-8b26-61e5ce8a67b0",text:"L3 原理",hl:"olive",finish:!1,link:""},{id:"8d80693e-fd68-4cae-ac4b-0572436a408e",parent:"3fb98a08-90d9-49fd-8122-6dc5211aa2a8",text:"碰撞检测Broadphase / Narrowphase 是什么？",hl:"",finish:!1,link:""},{id:"52cb067d-567d-4f8d-bf31-a2d80c489361",parent:"3fb98a08-90d9-49fd-8122-6dc5211aa2a8",text:"连续碰撞检测 CCD 解决什么问题？",hl:"",finish:!1,link:""},{id:"9e031de9-2ddf-41cf-9d70-0873430dd691",parent:"d988de9f-5d8f-493f-9add-171b980f8664",text:"游戏引擎与网络",hl:"blue",finish:!1,link:""},{id:"c3249c5f-8a49-4c17-928c-bd4e23cccb9d",parent:"9e031de9-2ddf-41cf-9d70-0873430dd691",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"c29cfce7-e3ae-427a-b520-231db4f46ede",parent:"c3249c5f-8a49-4c17-928c-bd4e23cccb9d",text:"Unity / Godot / Unreal 各自定位与适用？",hl:"",finish:!1,link:""},{id:"65d50c9a-482c-4068-8ba6-86fdd1dd0db3",parent:"c3249c5f-8a49-4c17-928c-bd4e23cccb9d",text:"状态机 / 行为树 / 寻路（A*）怎么实现？",hl:"",finish:!1,link:""},{id:"48721f6c-5e1b-4585-a0f0-57295948f789",parent:"9e031de9-2ddf-41cf-9d70-0873430dd691",text:"L3 深入",hl:"olive",finish:!1,link:""},{id:"8c7f0132-94ce-420d-93bc-75d3d18ad9a6",parent:"48721f6c-5e1b-4585-a0f0-57295948f789",text:"网络同步：帧同步 / 状态同步 / 预测与回滚？",hl:"",finish:!1,link:""},{id:"5bc9929a-3267-499f-8949-52a01541895f",parent:"48721f6c-5e1b-4585-a0f0-57295948f789",text:"服务端权威与反作弊思路？",hl:"",finish:!1,link:""},{id:"4367a94f-13b1-49c1-bead-9d0509d10b1e",parent:"9e031de9-2ddf-41cf-9d70-0873430dd691",text:"L4 落地",hl:"red",finish:!1,link:""},{id:"bb34c2f5-00ce-45f4-b2da-280c63257c81",parent:"4367a94f-13b1-49c1-bead-9d0509d10b1e",text:"一款小游戏从原型到上线的完整流程？",hl:"",finish:!1,link:""},{id:"98aa1292-4ae0-40b6-a657-6c0fee5a389d",parent:"4367a94f-13b1-49c1-bead-9d0509d10b1e",text:"性能优化：DrawCall / 对象池 / 内存管理？",hl:"",finish:!1,link:""},{id:"087d6fd3-74a2-4c35-a3c5-cbbb3da16ac4",parent:"1b8abdf1-40ea-4153-823a-b68b565721a9",text:"③ 心理学 · 认知与他人",hl:"cyan",finish:!1,link:""},{id:"885bcbbe-96ad-4434-993a-81ed8444446d",parent:"087d6fd3-74a2-4c35-a3c5-cbbb3da16ac4",text:"认知与决策",hl:"blue",finish:!1,link:""},{id:"31a4d36b-f099-425a-ae14-280bd354eea7",parent:"885bcbbe-96ad-4434-993a-81ed8444446d",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"ba8ed10d-738d-4b6c-b4bd-320fbf0bb47b",parent:"31a4d36b-f099-425a-ae14-280bd354eea7",text:"认知偏差有哪些，怎么影响日常判断？",hl:"",finish:!1,link:""},{id:"e671a6f7-4226-4cfe-951c-a94890493a79",parent:"31a4d36b-f099-425a-ae14-280bd354eea7",text:"记忆的工作原理与遗忘曲线？",hl:"",finish:!1,link:""},{id:"f185bc31-61b1-4a16-b211-9e7129a5c83c",parent:"885bcbbe-96ad-4434-993a-81ed8444446d",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"4cebd19d-9d2c-462d-a2ff-d234efc09d87",parent:"f185bc31-61b1-4a16-b211-9e7129a5c83c",text:"系统1/系统2（快思考慢思考）怎么区分？",hl:"",finish:!1,link:""},{id:"d1289395-6e0f-4770-87e7-b9061baac768",parent:"f185bc31-61b1-4a16-b211-9e7129a5c83c",text:"锚定 / 损失厌恶 / 确认偏误 各是什么？",hl:"",finish:!1,link:""},{id:"b86809ca-8ec0-431f-a68f-33a06c293ac3",parent:"885bcbbe-96ad-4434-993a-81ed8444446d",text:"L3 深入",hl:"olive",finish:!1,link:""},{id:"4a32c741-2856-41e6-9b43-bdff448425d5",parent:"b86809ca-8ec0-431f-a68f-33a06c293ac3",text:"注意力与心流：深度工作的心理学基础？",hl:"",finish:!1,link:""},{id:"9d401e91-cdf7-4823-b3c4-8c571480a50a",parent:"b86809ca-8ec0-431f-a68f-33a06c293ac3",text:"决策疲劳与默认选项效应？",hl:"",finish:!1,link:""},{id:"febe09b4-8701-4482-9982-92c312c10197",parent:"087d6fd3-74a2-4c35-a3c5-cbbb3da16ac4",text:"动机与习惯",hl:"blue",finish:!1,link:""},{id:"a1c0a54a-cc9d-4479-8617-55e04b1e34ca",parent:"febe09b4-8701-4482-9982-92c312c10197",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"ce84504d-693e-4913-ae3c-bd559174ab12",parent:"a1c0a54a-cc9d-4479-8617-55e04b1e34ca",text:"内在动机 vs 外在动机怎么区分？",hl:"",finish:!1,link:""},{id:"492abc58-358d-4eab-bfbb-efd40d002c71",parent:"a1c0a54a-cc9d-4479-8617-55e04b1e34ca",text:"习惯回路（线索-行为-奖励）是什么？",hl:"",finish:!1,link:""},{id:"a1f35614-9fc7-4add-8f8d-d3c63eb824e2",parent:"febe09b4-8701-4482-9982-92c312c10197",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"96ece4b3-daa6-49d2-a488-f147d854c0db",parent:"a1f35614-9fc7-4add-8f8d-d3c63eb824e2",text:"目标设定理论 / 拖延的心理机制？",hl:"",finish:!1,link:""},{id:"d3ef5308-3815-4a6e-befc-fffe51bac6eb",parent:"a1f35614-9fc7-4add-8f8d-d3c63eb824e2",text:"复利式成长与刻意练习的心理学依据？",hl:"",finish:!1,link:""},{id:"bb21e073-911d-4e88-9d20-67317985503a",parent:"087d6fd3-74a2-4c35-a3c5-cbbb3da16ac4",text:"情绪与人格",hl:"blue",finish:!1,link:""},{id:"a3912099-d3c4-436b-bac3-75e4e23ded05",parent:"bb21e073-911d-4e88-9d20-67317985503a",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"c1938828-c2f9-4928-bbaf-d2647d551a9b",parent:"a3912099-d3c4-436b-bac3-75e4e23ded05",text:"情绪是怎么产生的，如何调节？",hl:"",finish:!1,link:""},{id:"8e8e0df6-2375-4307-80a8-104653571567",parent:"a3912099-d3c4-436b-bac3-75e4e23ded05",text:"大五人格 / MBTI 各自说明什么，局限在哪？",hl:"",finish:!1,link:""},{id:"553c8a12-ebbc-423e-95a8-f09a50a50a19",parent:"bb21e073-911d-4e88-9d20-67317985503a",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"fd9a927f-491f-4eeb-9b2f-e436233c1a92",parent:"553c8a12-ebbc-423e-95a8-f09a50a50a19",text:"INFJ 这类类型的优势与盲区？",hl:"",finish:!1,link:""},{id:"496bb7b6-1ee6-4f04-9fe3-084fb22cf2ad",parent:"553c8a12-ebbc-423e-95a8-f09a50a50a19",text:"共情与边界：高敏感人群怎么自处？",hl:"",finish:!1,link:""},{id:"a36bd518-cca5-445a-b1bf-aa78b807158b",parent:"087d6fd3-74a2-4c35-a3c5-cbbb3da16ac4",text:"群体与社会",hl:"blue",finish:!1,link:""},{id:"5b563e95-07a1-4045-8593-4eefa9465ded",parent:"a36bd518-cca5-445a-b1bf-aa78b807158b",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"3e407d0a-7a3d-4fe0-95af-10dfe6859f99",parent:"5b563e95-07a1-4045-8593-4eefa9465ded",text:"从众 / 社会认同 / 群体极化怎么发生？",hl:"",finish:!1,link:""},{id:"e4cfd5d3-cf1f-48cd-bfc3-1aedbba8d312",parent:"5b563e95-07a1-4045-8593-4eefa9465ded",text:"沟通与非暴力沟通（NVC）怎么实践？",hl:"",finish:!1,link:""},{id:"084bd864-8f45-405c-96aa-d4d05c18fdef",parent:"a36bd518-cca5-445a-b1bf-aa78b807158b",text:"L3 深入",hl:"olive",finish:!1,link:""},{id:"eedbbae6-29d7-48cb-84ca-e3f5f97a34ca",parent:"084bd864-8f45-405c-96aa-d4d05c18fdef",text:"影响力六原则（互惠/承诺/社会认同/喜好/权威/稀缺）？",hl:"",finish:!1,link:""},{id:"ee03595c-519b-435c-80b7-0a501602218e",parent:"084bd864-8f45-405c-96aa-d4d05c18fdef",text:"亲密关系与依恋理论基础？",hl:"",finish:!1,link:""},{id:"df60a159-8dd5-4a78-8e23-9adde4295002",parent:"1b8abdf1-40ea-4153-823a-b68b565721a9",text:"④ 阅读 · 读过的书和读法",hl:"cyan",finish:!1,link:""},{id:"f6eef1a2-2abe-4176-9f5a-6b70ea8263f8",parent:"df60a159-8dd5-4a78-8e23-9adde4295002",text:"阅读方法",hl:"blue",finish:!1,link:""},{id:"f2955b19-2c77-4f8d-a122-ddd1b1155c9d",parent:"f6eef1a2-2abe-4176-9f5a-6b70ea8263f8",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"3942b668-116c-4541-b4a4-ba45e39765bc",parent:"f2955b19-2c77-4f8d-a122-ddd1b1155c9d",text:"怎么选书：主题阅读 vs 兴趣阅读？",hl:"",finish:!1,link:""},{id:"7a905f8a-68e0-4694-b9ee-5cd68f19e1e2",parent:"f2955b19-2c77-4f8d-a122-ddd1b1155c9d",text:"速读 / 精读 / 主题阅读各怎么用？",hl:"",finish:!1,link:""},{id:"c3135a2c-570e-4b3c-aeeb-a65f9b73124a",parent:"f6eef1a2-2abe-4176-9f5a-6b70ea8263f8",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"e7f20959-0066-4869-8653-b5903b1f6422",parent:"c3135a2c-570e-4b3c-aeeb-a65f9b73124a",text:"费曼学习法怎么用来读技术书？",hl:"",finish:!1,link:""},{id:"cfbf4cf5-bac4-4334-9a3c-5460d2f2cfe0",parent:"c3135a2c-570e-4b3c-aeeb-a65f9b73124a",text:"如何做摘录与批注才有价值？",hl:"",finish:!1,link:""},{id:"903c66ab-3f8b-4c34-a2bf-3e0a37219c16",parent:"f6eef1a2-2abe-4176-9f5a-6b70ea8263f8",text:"L3 深入",hl:"olive",finish:!1,link:""},{id:"19012b50-93bc-4f77-9005-97616c02d5ab",parent:"903c66ab-3f8b-4c34-a2bf-3e0a37219c16",text:"长河笔记法 / 卡片盒（Zettelkasten）怎么搭？",hl:"",finish:!1,link:""},{id:"35bb4c3e-8446-493a-bd4f-c4c49873ace7",parent:"903c66ab-3f8b-4c34-a2bf-3e0a37219c16",text:"读完就忘怎么破：复习与输出机制？",hl:"",finish:!1,link:""},{id:"925992de-96ae-4044-a4b3-a10f5a5c2675",parent:"df60a159-8dd5-4a78-8e23-9adde4295002",text:"主题书单",hl:"blue",finish:!1,link:""},{id:"dd62f2ff-4214-4c74-a18c-67841431671c",parent:"925992de-96ae-4044-a4b3-a10f5a5c2675",text:"L1 书单",hl:"blue",finish:!1,link:""},{id:"762c81f6-e9d5-467c-acd0-795e6c7c46ec",parent:"dd62f2ff-4214-4c74-a18c-67841431671c",text:"已读与在读的书单怎么维护？",hl:"",finish:!1,link:""},{id:"d414169d-a12e-4b28-86bc-04fd6ecc7e3b",parent:"dd62f2ff-4214-4c74-a18c-67841431671c",text:"每本书的一句话收获与关联知识点怎么记？",hl:"",finish:!1,link:""},{id:"c7bd6c8a-3996-41e1-8f63-33c225f67e0c",parent:"925992de-96ae-4044-a4b3-a10f5a5c2675",text:"L2 主题",hl:"yellow",finish:!1,link:""},{id:"00f92606-391f-4bbb-b6a1-0d33f0dbb310",parent:"c7bd6c8a-3996-41e1-8f63-33c225f67e0c",text:"心理学主题书单有哪些？",hl:"",finish:!1,link:""},{id:"4d34bdec-2ea5-4804-91f6-671e55c21027",parent:"c7bd6c8a-3996-41e1-8f63-33c225f67e0c",text:"技术 / 产品 / 成长主题各有哪些必读？",hl:"",finish:!1,link:""},{id:"57554fae-23bd-4ed6-9c30-0e374ab274ee",parent:"1b8abdf1-40ea-4153-823a-b68b565721a9",text:"⑤ AI · 大模型应用开发",hl:"cyan",finish:!1,link:""},{id:"1556676f-24fe-40b0-90c2-d82dc6c4d191",parent:"57554fae-23bd-4ed6-9c30-0e374ab274ee",text:"基础概念",hl:"blue",finish:!1,link:""},{id:"abb8ac9e-f62d-4407-b1b1-bc692790e164",parent:"1556676f-24fe-40b0-90c2-d82dc6c4d191",text:"L0 前置",hl:"grey",finish:!1,link:""},{id:"d7eacc96-e23b-412a-bef1-94bb62332713",parent:"abb8ac9e-f62d-4407-b1b1-bc692790e164",text:"token / 上下文窗口 / 幻觉 / 能力边界是什么？",hl:"",finish:!1,link:""},{id:"c676a47d-d3ec-4b17-8412-c4b1737cee65",parent:"abb8ac9e-f62d-4407-b1b1-bc692790e164",text:"大模型能做什么、不能做什么？",hl:"",finish:!1,link:""},{id:"35e1b329-a95b-4318-99fa-85db0b5fdc9d",parent:"1556676f-24fe-40b0-90c2-d82dc6c4d191",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"79266978-f9a6-42b7-84ce-bd8d88428c71",parent:"35e1b329-a95b-4318-99fa-85db0b5fdc9d",text:"Transformer / Attention 为什么需要注意力机制？",hl:"",finish:!1,link:""},{id:"38b0f2b8-562f-4954-96a8-7956816b01da",parent:"35e1b329-a95b-4318-99fa-85db0b5fdc9d",text:"采样参数 temperature / top-p / max tokens 怎么影响输出？",hl:"",finish:!1,link:""},{id:"09e5b989-85dd-4f9d-a02f-68e4a29ab0d6",parent:"57554fae-23bd-4ed6-9c30-0e374ab274ee",text:"Prompt 工程",hl:"blue",finish:!1,link:""},{id:"a5c1841c-08c5-4dbd-a032-71c20f3a10fd",parent:"09e5b989-85dd-4f9d-a02f-68e4a29ab0d6",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"3f6e0bef-dadb-46f2-829c-75b26ff321c2",parent:"a5c1841c-08c5-4dbd-a032-71c20f3a10fd",text:"清晰指令 / 分隔符 / few-shot / CoT / 结构化输出怎么用？",hl:"",finish:!1,link:""},{id:"f5378c58-3256-470a-b99b-3179991d489b",parent:"a5c1841c-08c5-4dbd-a032-71c20f3a10fd",text:"角色设定与输出格式约束怎么给？",hl:"",finish:!1,link:""},{id:"8991fabe-fc8d-4c6d-8966-66b2436b9a12",parent:"09e5b989-85dd-4f9d-a02f-68e4a29ab0d6",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"f5b06e9d-97f3-4bbf-b006-783b89abd5ae",parent:"8991fabe-fc8d-4c6d-8966-66b2436b9a12",text:"提示注入 / 越狱怎么防，guardrails 怎么建？",hl:"",finish:!1,link:""},{id:"1cd0b23e-75b8-4ea6-a7d9-f62e2101bd06",parent:"8991fabe-fc8d-4c6d-8966-66b2436b9a12",text:"Prompt 版本管理与效果评估怎么做？",hl:"",finish:!1,link:""},{id:"b96d73a3-7bc6-4566-9f9f-f9567a519b2c",parent:"57554fae-23bd-4ed6-9c30-0e374ab274ee",text:"RAG 与向量",hl:"blue",finish:!1,link:""},{id:"99cf4956-339a-40d6-987b-b96928fa9e2f",parent:"b96d73a3-7bc6-4566-9f9f-f9567a519b2c",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"536bd9af-b638-422d-943a-a68d81745bbf",parent:"99cf4956-339a-40d6-987b-b96928fa9e2f",text:"RAG 全流程：加载→切分→向量化→检索→问答链？",hl:"",finish:!1,link:""},{id:"7e294cb5-c4d2-46f3-be82-beb72cfeee35",parent:"99cf4956-339a-40d6-987b-b96928fa9e2f",text:"向量数据库原理与 Chroma 实战？",hl:"",finish:!1,link:""},{id:"923f6bce-daf7-4edf-a790-d7aaf44f6aaa",parent:"b96d73a3-7bc6-4566-9f9f-f9567a519b2c",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"7c200e1b-ee79-4306-826a-adf613bbce1d",parent:"923f6bce-daf7-4edf-a790-d7aaf44f6aaa",text:"chunking 策略 / 混合检索 / rerank / 多路召回？",hl:"",finish:!1,link:""},{id:"c7910e85-b918-49b6-82da-d0b62f460d46",parent:"923f6bce-daf7-4edf-a790-d7aaf44f6aaa",text:"Embedding 模型怎么选、检索效果怎么评估？",hl:"",finish:!1,link:""},{id:"db86e323-f03c-45c9-9ae6-b60025f91f57",parent:"b96d73a3-7bc6-4566-9f9f-f9567a519b2c",text:"L3 深入",hl:"olive",finish:!1,link:""},{id:"c2d1c444-d14c-4bc2-b010-dca2df9c3c08",parent:"db86e323-f03c-45c9-9ae6-b60025f91f57",text:"RAG 评测：召回率 / 忠实度 / 答案相关性怎么量化？",hl:"",finish:!1,link:""},{id:"2f154fd9-51af-4b81-a68a-64fa4ef86903",parent:"db86e323-f03c-45c9-9ae6-b60025f91f57",text:"知识图谱 + RAG（GraphRAG）是什么思路？",hl:"",finish:!1,link:""},{id:"7946681a-1e1a-4304-95e5-efcd1476a389",parent:"57554fae-23bd-4ed6-9c30-0e374ab274ee",text:"Agent 与工具",hl:"blue",finish:!1,link:""},{id:"fd2d61f7-26a0-4091-9dae-c290e84e8419",parent:"7946681a-1e1a-4304-95e5-efcd1476a389",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"ea06ddc0-995c-4dd4-8faa-f1a12d866631",parent:"fd2d61f7-26a0-4091-9dae-c290e84e8419",text:"Agent 与 Function Calling / Tool 调用怎么运作？",hl:"",finish:!1,link:""},{id:"ccf710fb-b504-4910-86b2-edb7c7fe08ce",parent:"fd2d61f7-26a0-4091-9dae-c290e84e8419",text:"Tool 调用的失败处理怎么做？",hl:"",finish:!1,link:""},{id:"6e6664f3-eb4a-4595-87ec-9e248f875974",parent:"7946681a-1e1a-4304-95e5-efcd1476a389",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"9a580f44-f959-47e4-8f85-af445e7e3f0a",parent:"6e6664f3-eb4a-4595-87ec-9e248f875974",text:"Agent 框架：LangGraph / AutoGen / CrewAI 多 Agent 协作？",hl:"",finish:!1,link:""},{id:"42e2e252-258f-43ff-a645-e16381ab803c",parent:"6e6664f3-eb4a-4595-87ec-9e248f875974",text:"记忆 / 规划 / 反思机制怎么设计？",hl:"",finish:!1,link:""},{id:"1cf589f9-9d58-4195-8cf6-ccb7c71ff2da",parent:"57554fae-23bd-4ed6-9c30-0e374ab274ee",text:"工程与运维",hl:"blue",finish:!1,link:""},{id:"95bf1359-f0f8-48da-8a66-ee848f4c4489",parent:"1cf589f9-9d58-4195-8cf6-ccb7c71ff2da",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"e98ece5f-a005-45dc-9fae-e0c494a3c224",parent:"95bf1359-f0f8-48da-8a66-ee848f4c4489",text:"API 封装：原生 / LangChain / OpenAI SDK？",hl:"",finish:!1,link:""},{id:"4a17c615-f5a7-4cee-8a20-5c7bc79fdef1",parent:"95bf1359-f0f8-48da-8a66-ee848f4c4489",text:"成本与延迟：token 计费 / 缓存 / 流式输出怎么控？",hl:"",finish:!1,link:""},{id:"7f55937e-fce6-4199-89a1-fcd887a46da9",parent:"1cf589f9-9d58-4195-8cf6-ccb7c71ff2da",text:"L3 深入",hl:"olive",finish:!1,link:""},{id:"1841843b-f7a3-45ba-a20d-ebdbd5a8431a",parent:"7f55937e-fce6-4199-89a1-fcd887a46da9",text:"LLMOps：Langfuse/LangSmith 可观测性、版本管理？",hl:"",finish:!1,link:""},{id:"6c6f2b26-ed61-4ef0-8e4d-eee7693136b7",parent:"7f55937e-fce6-4199-89a1-fcd887a46da9",text:"微调基础：LoRA / 数据集构造（了解）？",hl:"",finish:!1,link:""},{id:"e2733751-2913-4cb5-b435-275db050e406",parent:"7f55937e-fce6-4199-89a1-fcd887a46da9",text:"推理优化：量化 / 蒸馏 / vLLM 什么时候用？",hl:"",finish:!1,link:""},{id:"3820f707-bd4d-437f-b857-ea377c3d66ea",parent:"1cf589f9-9d58-4195-8cf6-ccb7c71ff2da",text:"L4 落地",hl:"red",finish:!1,link:""},{id:"2363d6e8-5252-40a6-a1cc-d37f0d2fcf79",parent:"3820f707-bd4d-437f-b857-ea377c3d66ea",text:"多模态：图文混合检索 / 视觉模型接入？",hl:"",finish:!1,link:""},{id:"a951e4e6-5df7-496f-8840-e3023811c1fa",parent:"3820f707-bd4d-437f-b857-ea377c3d66ea",text:"从需求到上线的 AI 应用完整路径？",hl:"",finish:!1,link:""},{id:"413e58f3-6ad6-430b-b804-a50664ae2bde",parent:"1b8abdf1-40ea-4153-823a-b68b565721a9",text:"⑥ 产品与表达 · 把想法变现实",hl:"cyan",finish:!1,link:""},{id:"9fcf9e1f-f8f5-4871-829e-fcec2fd408da",parent:"413e58f3-6ad6-430b-b804-a50664ae2bde",text:"产品与需求",hl:"blue",finish:!1,link:""},{id:"61838b56-bfe5-4adc-b8dd-a8844955e435",parent:"9fcf9e1f-f8f5-4871-829e-fcec2fd408da",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"94397972-18c9-4209-a6dc-ce2fefa37202",parent:"61838b56-bfe5-4adc-b8dd-a8844955e435",text:"从需求到 demo，最小可验证怎么做？",hl:"",finish:!1,link:""},{id:"e62a1fa3-e97e-4ca1-bd69-e37f9d3fa6e0",parent:"61838b56-bfe5-4adc-b8dd-a8844955e435",text:"用户访谈 / 需求验证：怎么判断想法值不值得做？",hl:"",finish:!1,link:""},{id:"8715905c-4516-4447-ba02-5cfb48ba3581",parent:"9fcf9e1f-f8f5-4871-829e-fcec2fd408da",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"d31374e9-56ae-4dde-be75-b3999a0542e8",parent:"8715905c-4516-4447-ba02-5cfb48ba3581",text:"MVP 与最小闭环怎么砍？",hl:"",finish:!1,link:""},{id:"8e8fe922-7c83-4caa-984e-c62bebf0e011",parent:"8715905c-4516-4447-ba02-5cfb48ba3581",text:"数据分析：埋点 / 转化率 / 留存怎么定义和看？",hl:"",finish:!1,link:""},{id:"6cba4262-0ec7-4525-a752-91b3294ee77b",parent:"413e58f3-6ad6-430b-b804-a50664ae2bde",text:"写作与表达",hl:"blue",finish:!1,link:""},{id:"e7e8a6ab-d5b2-4ea3-93d8-d1aaf69ac555",parent:"6cba4262-0ec7-4525-a752-91b3294ee77b",text:"L1 入门",hl:"blue",finish:!1,link:""},{id:"b4f8085c-a8e5-4056-8b51-998dea7b210c",parent:"e7e8a6ab-d5b2-4ea3-93d8-d1aaf69ac555",text:"长评 / 读书笔记 / 长河笔记法怎么写？",hl:"",finish:!1,link:""},{id:"8bb0af67-63ef-4100-adcf-76342fe369f3",parent:"e7e8a6ab-d5b2-4ea3-93d8-d1aaf69ac555",text:"把技术讲给非技术听怎么讲？",hl:"",finish:!1,link:""},{id:"fe7b7ca3-2fa4-4ca1-bf46-b70455e0b5fb",parent:"6cba4262-0ec7-4525-a752-91b3294ee77b",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"e7d0cead-b626-4409-b11c-df33a185d647",parent:"fe7b7ca3-2fa4-4ca1-bf46-b70455e0b5fb",text:"写作结构：钩子-冲突-转折-结论怎么搭？",hl:"",finish:!1,link:""},{id:"c92271f9-a733-46c3-a2f3-c9afa84d9db3",parent:"fe7b7ca3-2fa4-4ca1-bf46-b70455e0b5fb",text:"标题与封面怎么提高点击率而不做标题党？",hl:"",finish:!1,link:""},{id:"014ff846-4984-44bf-9c5d-48a08e9046d3",parent:"6cba4262-0ec7-4525-a752-91b3294ee77b",text:"L3 深入",hl:"olive",finish:!1,link:""},{id:"e9ad7096-377a-4dd6-ad57-5c9afa122674",parent:"014ff846-4984-44bf-9c5d-48a08e9046d3",text:"个人品牌：定位 / 人设 / 内容矩阵怎么规划？",hl:"",finish:!1,link:""},{id:"d3a6d61c-2235-4f60-843d-f6dbc115f324",parent:"014ff846-4984-44bf-9c5d-48a08e9046d3",text:"面试怎么讲项目才有说服力？",hl:"",finish:!1,link:""},{id:"77fc4be8-8b6c-4695-b3dc-47d6c1e47f34",parent:"413e58f3-6ad6-430b-b804-a50664ae2bde",text:"成长与知识管理",hl:"blue",finish:!1,link:""},{id:"32594e81-8246-4936-a280-ab0573686dbf",parent:"77fc4be8-8b6c-4695-b3dc-47d6c1e47f34",text:"L2 进阶",hl:"yellow",finish:!1,link:""},{id:"2ffcac32-efdb-432e-b4bc-7e34a152e2d2",parent:"32594e81-8246-4936-a280-ab0573686dbf",text:"知识管理：飞书沉淀 / SOP / 踩坑库双写怎么坚持？",hl:"",finish:!1,link:""},{id:"a802ec1e-ffb3-4c40-8941-ea37a94a3d8d",parent:"32594e81-8246-4936-a280-ab0573686dbf",text:"时间管理：深度工作 / 精力管理怎么落地？",hl:"",finish:!1,link:""},{id:"53ae7f84-03e8-4c2c-b054-d89ecd3515cd",parent:"77fc4be8-8b6c-4695-b3dc-47d6c1e47f34",text:"L3 深入",hl:"olive",finish:!1,link:""},{id:"7b4d56a2-7994-48dd-a321-421fffcefde7",parent:"53ae7f84-03e8-4c2c-b054-d89ecd3515cd",text:"复盘方法：PDCA / 复盘四步法怎么用？",hl:"",finish:!1,link:""},{id:"4a3de595-ee61-40ec-8aa0-2f0875aab417",parent:"53ae7f84-03e8-4c2c-b054-d89ecd3515cd",text:"项目管理：任务分型 / 优先级 / 一次一个动工名额？",hl:"",finish:!1,link:""}],hc={blue:"#5b9dff",yellow:"#f4c04c",cyan:"#3fd0d4",green:"#43c07a",purple:"#b48cf5"};function Yw(e){const n=new Map(e.map(r=>[r.id,{...r,children:[]}])),t=[];for(const r of n.values()){const i=r.parent&&n.get(r.parent);i&&i!==r?i.children.push(r):t.push(r)}return{roots:t,byId:n}}function Qw(e){const n=new Map,t=(r,i)=>{n.set(r.id,i),r.children.forEach(s=>t(s,i+1))};return e.forEach(r=>t(r,0)),n}function Xw(e,n,t,r,i){const s=[];let a=0;const o=(d,f)=>{const h=n.has(d.id)?[]:d.children;let m;if(!h.length)m=a*(t+r),a+=1;else{const g=h.map(y=>o(y,f+1));m=(g[0]+g[g.length-1])/2}return s.push({node:d,x:f*i,y:m,depth:f,hasKids:d.children.length>0,collapsed:n.has(d.id)}),m};e.forEach(d=>o(d,0));const l=new Map(s.map(d=>[d.node.id,d])),u=s.filter(d=>d.node.parent&&l.has(d.node.parent)).map(d=>({p:l.get(d.node.parent),c:d}));return{positioned:s,links:u,leafCount:a,maxDepth:Math.max(0,...s.map(d=>d.depth))}}const Tn=32,Zw=12,ej=236,It=202;function nj(e,n=16){const t=String(e||"");return t.length>n?t.slice(0,n)+"…":t}const Oy="graph-my-answers-v1";function tj(){try{const e=localStorage.getItem(Oy);return e?JSON.parse(e):{}}catch{return{}}}function pc(e){try{return localStorage.setItem(Oy,JSON.stringify(e)),!0}catch{return!1}}function Im(e,n,t){const r=new Blob([n],{type:t}),i=URL.createObjectURL(r),s=document.createElement("a");s.href=i,s.download=e,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function Mm(){const e=new Date,n=t=>String(t).padStart(2,"0");return`${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}`}function rj(){const e=Or(),{roots:n,byId:t}=w.useMemo(()=>Yw(fc),[]),r=w.useMemo(()=>Qw(n),[n]),[i,s]=w.useState(()=>{const D=new Set;return r.forEach((_,X)=>{var M;_>=2&&((M=t.get(X))!=null&&M.children.length)&&D.add(X)}),D}),[a,o]=w.useState(null),[l,u]=w.useState(""),[d,f]=w.useState({tx:48,ty:40,k:.86}),h=w.useRef(null),m=w.useRef(null),g=w.useRef(null),[y,v]=w.useState(tj),[p,b]=w.useState(!1),x=w.useMemo(()=>Object.values(y).filter(D=>D&&D.text&&D.text.trim()).length,[y]),S=(D,_)=>{v(X=>{const M={...X,[D]:{text:_,updatedAt:new Date().toISOString()}};return pc(M),M}),b(!0),clearTimeout(S._t),S._t=setTimeout(()=>b(!1),1500)},j=()=>{const D=["# 我的知识图谱答案","",`> 导出时间：${new Date().toLocaleString("zh-CN")} · 共 ${x} 条 · 数据来源：个人网站知识图谱`,""];fc.forEach(_=>{const X=y[_.id];X&&X.text&&X.text.trim()&&(D.push(`## ${_.text.replace(/\s*https?:\/\/\S+/g,"")}`),D.push(""),D.push(`- 节点 ID：\`${_.id}\``),_.link&&D.push(`- 来源：${_.link}`),D.push(`- 更新：${X.updatedAt?new Date(X.updatedAt).toLocaleString("zh-CN"):"—"}`),D.push(""),D.push(X.text.trim()),D.push(""))}),Im(`我的知识图谱答案-${Mm()}.md`,D.join(`
`),"text/markdown;charset=utf-8")},E=()=>{Im(`知识图谱答案备份-${Mm()}.json`,JSON.stringify({version:1,exportedAt:new Date().toISOString(),answers:y},null,2),"application/json;charset=utf-8")},C=D=>{const _=D.target.files&&D.target.files[0];if(!_)return;const X=new FileReader;X.onload=()=>{try{const M=JSON.parse(X.result),I=M.answers&&typeof M.answers=="object"?M.answers:M;v($=>{const V={...$,...I};return pc(V),V}),alert(`导入成功，恢复 ${Object.keys(I).length} 条答案。`)}catch{alert("导入失败：不是有效的备份文件。")}},X.readAsText(_),D.target.value=""},k=()=>{window.confirm(`确定清空本机全部 ${x} 条答案吗？此操作不可恢复，建议先导出备份。`)&&(v({}),pc({}))},{positioned:T,links:P,leafCount:R,maxDepth:F}=w.useMemo(()=>Xw(n,i,Tn,Zw,ej),[n,i]),z=w.useMemo(()=>new Map(T.map(D=>[D.node.id,D])),[T]),G=w.useMemo(()=>{const D=l.trim().toLowerCase();if(!D)return new Set;const _=new Set;return fc.forEach(X=>{X.text.toLowerCase().includes(D)&&_.add(X.id)}),_},[l]),U=D=>{s(_=>{const X=new Set(_);return X.has(D)?X.delete(D):X.add(D),X})},Q=()=>s(new Set),O=()=>{const D=new Set;t.forEach(_=>{_.children.length&&D.add(_.id)}),s(D)},A=()=>{if(!G.size)return;const D=[...G][0];s(X=>{const M=new Set(X);let I=t.get(D);for(;I&&I.parent;)M.delete(I.parent),I=t.get(I.parent);return M}),o(D);const _=z.get(D);if(_&&m.current){const X=m.current.getBoundingClientRect();f(M=>({...M,tx:X.width/2-_.x*M.k-It/2,ty:X.height/2-_.y*M.k}))}},L=(D,_)=>{o(D.id),D.link?window.open(D.link,"_blank","noopener,noreferrer"):_&&U(D.id)},B=D=>{h.current={x:D.clientX,y:D.clientY,tx:d.tx,ty:d.ty}},K=D=>{h.current&&f(_=>({..._,tx:h.current.tx+(D.clientX-h.current.x),ty:h.current.ty+(D.clientY-h.current.y)}))},ee=()=>{h.current=null};w.useEffect(()=>{const D=m.current;if(!D)return;const _=X=>{X.preventDefault();const M=X.deltaY<0?1.12:.89;f(I=>({...I,k:Math.min(2.2,Math.max(.3,I.k*M))}))};return D.addEventListener("wheel",_,{passive:!1}),()=>D.removeEventListener("wheel",_)},[]);const re=a?t.get(a):null,Le=a?r.get(a):null,pn=a&&y[a]?y[a].text:"";return c.jsxs("div",{className:"page container graph-page",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"KNOWLEDGE GRAPH"}),c.jsx("h1",{className:"page-title",children:"知识图谱"}),c.jsxs("p",{className:"page-desc",children:["从飞书知识图谱同步 · ",dc.total," 个节点 · 更新于 ",dc.updatedAt,"。 点节点展开/折叠，拖动平移，滚轮缩放；带链接的节点点击直达飞书原文。 选中节点可在右侧写下自己的答案，自动保存在本机并可导出成文档。"]})]}),c.jsxs("div",{className:"graph-toolbar",children:[c.jsx("input",{className:"input",placeholder:"搜索知识点（如 四元数 / RAG / 闭包）",value:l,onChange:D=>u(D.target.value),onKeyDown:D=>D.key==="Enter"&&A(),"aria-label":"搜索知识点"}),c.jsxs("button",{className:"btn",onClick:A,disabled:!G.size,children:["定位 ",G.size?`(${G.size})`:""]}),c.jsx("span",{className:"graph-spacer"}),c.jsx("button",{className:"btn",onClick:Q,children:"全部展开"}),c.jsx("button",{className:"btn",onClick:O,children:"全部折叠"}),c.jsx("button",{className:"btn",onClick:()=>f({tx:48,ty:40,k:.86}),children:"复位"})]}),c.jsxs("div",{className:"graph-answerbar",children:[c.jsxs("span",{className:"graph-progress",children:[c.jsx("b",{children:x})," / ",dc.total," 个知识点已填答案 · 自动保存在本机"]}),c.jsx("span",{className:"graph-spacer"}),c.jsx("button",{className:"btn",style:{borderColor:"rgba(139,92,246,.5)"},onClick:()=>e("/apps/skeleton"),title:"图谱里没有的知识点，用骨架整理台生成问题式骨架，答案自己填",children:"✦ 整理新知识点骨架"}),c.jsx("button",{className:"btn",onClick:j,disabled:!x,children:"导出文档（Markdown）"}),c.jsx("button",{className:"btn",onClick:E,disabled:!x,children:"备份（JSON）"}),c.jsx("button",{className:"btn",onClick:()=>g.current&&g.current.click(),children:"从备份恢复"}),c.jsx("button",{className:"btn danger",onClick:k,disabled:!x,children:"清空"}),c.jsx("input",{ref:g,type:"file",accept:"application/json,.json",onChange:C,style:{display:"none"}})]}),c.jsxs("div",{className:"graph-layout",children:[c.jsxs("div",{className:"graph-canvas",children:[c.jsx("svg",{ref:m,width:"100%",height:"100%",onMouseDown:B,onMouseMove:K,onMouseUp:ee,onMouseLeave:ee,children:c.jsxs("g",{transform:`translate(${d.tx},${d.ty}) scale(${d.k})`,children:[P.map(({p:D,c:_},X)=>c.jsx("path",{className:"graph-link",d:`M ${D.x+It} ${D.y+Tn/2} C ${D.x+It+70} ${D.y+Tn/2}, ${_.x-70} ${_.y+Tn/2}, ${_.x} ${_.y+Tn/2}`},X)),T.map(({node:D,x:_,y:X,hasKids:M,collapsed:I})=>{const $=G.has(D.id),V=a===D.id,Y=hc[D.hl]||"#4a5573",H=!!(y[D.id]&&y[D.id].text&&y[D.id].text.trim());return c.jsxs("g",{className:`graph-node ${V?"sel":""} ${$?"match":""} ${H?"answered":""}`,transform:`translate(${_},${X})`,onClick:ne=>{ne.stopPropagation(),L(D,M)},children:[c.jsx("rect",{width:It,height:Tn,rx:8,fill:H?"rgba(24,44,38,.94)":"rgba(18,22,38,.92)",stroke:$?"#ffd166":V?"#fff":H?"#43c07a":Y,strokeWidth:$||V?2.4:1.2}),c.jsx("rect",{width:5,height:Tn,rx:2.5,fill:H?"#43c07a":Y}),c.jsx("text",{x:14,y:Tn/2+4,className:"graph-node-text",title:D.text,children:nj(D.text)}),c.jsx("text",{x:It-52,y:Tn/2+4,className:"graph-node-mark answered-mark",title:"已填答案",children:"✎"}),D.finish&&c.jsx("text",{x:It-20,y:Tn/2+4,className:"graph-node-mark",children:"✓"}),D.link&&c.jsx("text",{x:It-20,y:Tn/2+4,className:"graph-node-mark",children:"↗"}),M&&c.jsx("text",{x:It-36,y:Tn/2+4,className:"graph-node-caret",children:I?"+":"−"})]},D.id)})]})}),!T.length&&c.jsx("div",{className:"graph-empty",children:"图谱数据为空，请先运行同步脚本"})]}),c.jsx("aside",{className:"graph-side",children:re?c.jsxs(c.Fragment,{children:[c.jsx("span",{className:"page-kicker",children:"节点详情"}),c.jsx("h3",{className:"graph-side-title",children:re.text}),c.jsxs("div",{className:"graph-side-meta",children:[c.jsxs("span",{className:"badge",children:["第 ",Le," 层"]}),re.hl&&c.jsx("span",{className:"badge",style:{color:hc[re.hl]},children:re.hl}),re.finish&&c.jsx("span",{className:"badge",children:"✓ 已掌握"}),re.children.length>0&&c.jsxs("span",{className:"badge",children:[re.children.length," 个子节点"]})]}),re.children.length>0&&c.jsxs("div",{className:"graph-side-children",children:[c.jsx("span",{className:"page-kicker",children:"下级知识点"}),c.jsxs("ul",{children:[re.children.slice(0,12).map(D=>c.jsxs("li",{onClick:()=>o(D.id),children:[c.jsx("span",{className:"graph-dot",style:{background:hc[D.hl]||"#4a5573"}}),D.text]},D.id)),re.children.length>12&&c.jsxs("li",{className:"graph-more",children:["…还有 ",re.children.length-12," 个"]})]})]}),c.jsxs("div",{className:"graph-answer-box",children:[c.jsxs("div",{className:"graph-answer-head",children:[c.jsx("span",{className:"page-kicker",children:"我的答案"}),c.jsx("span",{className:`graph-save-state ${p?"flash":""}`,children:p?"✓ 已保存":pn?"已存本机":"尚未填写"})]}),c.jsx("textarea",{className:"textarea graph-answer-input",placeholder:"学完后，在这里写下你自己的理解、答案或踩坑记录……输入即自动保存。",value:pn,onChange:D=>S(re.id,D.target.value),"aria-label":"我的答案"}),c.jsx("p",{className:"graph-answer-foot",children:"输入自动存到本机浏览器（刷新、关页都不丢）。想长期留存或同步到飞书，点上方「导出文档」。"})]}),re.link&&c.jsx("a",{className:"btn graph-side-link",href:re.link,target:"_blank",rel:"noopener noreferrer",children:"打开飞书原文 ↗"}),c.jsx("button",{className:"btn graph-side-link",style:{borderColor:"rgba(139,92,246,.5)"},onClick:()=>{const D=re.text.replace(/\s*https?:\/\/\S+/g,"").replace(/[？?]$/,"").trim();try{sessionStorage.setItem("skeleton-prefill",JSON.stringify({topic:D,domain:"general"}))}catch{}e("/apps/skeleton")},title:"就这个知识点生成一套六问骨架，答案自己填",children:"✦ 展开成六问骨架"}),c.jsx("p",{className:"graph-side-hint",children:"提示：图谱只列「要掌握的知识点」，答案由你自己学完填写。"})]}):c.jsxs("div",{className:"graph-side-empty",children:[c.jsx("div",{className:"empty-icon",children:"🧭"}),c.jsx("p",{children:"点击任一节点查看详情"}),c.jsx("p",{className:"graph-side-hint",children:"蓝色=待学 · 黄色=在学 · ✓=已掌握"})]})})]})]})}const ij=[{group:"日常开发",tools:[{name:"GitHub",host:"github.com",url:"https://github.com",icon:"⌨"},{name:"CodeSandbox",host:"codesandbox.io",url:"https://codesandbox.io",icon:"▣"},{name:"Stack Overflow",host:"stackoverflow.com",url:"https://stackoverflow.com",icon:"?"},{name:"Can I Use",host:"caniuse.com",url:"https://caniuse.com",icon:"✓"}]},{group:"3D / 图形",tools:[{name:"Three.js Docs",host:"threejs.org",url:"https://threejs.org/docs/",icon:"◈"},{name:"Shadertoy",host:"shadertoy.com",url:"https://www.shadertoy.com",icon:"✧"},{name:"GLSL Sandbox",host:"glslsandbox.com",url:"http://glslsandbox.com",icon:"❋"},{name:"Poly Haven",host:"polyhaven.com",url:"https://polyhaven.com",icon:"◱"}]},{group:"设计资源",tools:[{name:"Figma",host:"figma.com",url:"https://figma.com",icon:"✎"},{name:"Dribbble",host:"dribbble.com",url:"https://dribbble.com",icon:"◍"},{name:"Google Fonts",host:"fonts.google.com",url:"https://fonts.google.com",icon:"A"},{name:"Coolors",host:"coolors.co",url:"https://coolors.co",icon:"◐"}]},{group:"性能与调试",tools:[{name:"PageSpeed",host:"pagespeed.web.dev",url:"https://pagespeed.web.dev",icon:"⚡"},{name:"WebPageTest",host:"webpagetest.org",url:"https://www.webpagetest.org",icon:"⏱"},{name:"Squoosh",host:"squoosh.app",url:"https://squoosh.app",icon:"◧"}]}],mc=[{id:"g-site",name:"个人站 v2 + 部署上线",start:0,end:12,progress:1},{id:"g-graph",name:"知识图谱剪裁重建 + 答案持久化",start:2,end:12,progress:1},{id:"g-history",name:"历史长河 demo",start:8,end:20,progress:.9},{id:"g-library",name:"Three.js 图书馆（开门 + 分类书架）",start:16,end:34,progress:.05},{id:"g-digital",name:"数字人",start:18,end:34,progress:.05},{id:"g-wedding",name:"三生三世婚纱视频",start:24,end:40,progress:0},{id:"g-wechat",name:"微信公众号（心理方向）",start:24,end:40,progress:0}],sj=[{id:"s-digital",text:"数字人",done:!1,priority:"high"},{id:"s-wedding",text:"三生三世婚纱视频",done:!1,priority:"high"},{id:"s-wechat",text:"微信公众号：心理方向",done:!1,priority:"mid"},{id:"s-reading",text:"带问题阅读流程化（T2 模板 → 飞书 → 知识图谱）",done:!1,priority:"mid"},{id:"s-library",text:"Three.js 图书馆：飞书书单 + 开门 + 分类书架",done:!1,priority:"high"},{id:"s-novel",text:"novel 项目（进行中）",done:!1,priority:"low"}],_y=new Map;function By(){try{const e=window.localStorage;return e.setItem("__nf_probe__","1"),e.removeItem("__nf_probe__"),e}catch{return null}}function Gs(e,n=null){try{const t=By();if(!t)return _y.get(e)??n;const r=t.getItem(e);return r==null?n:JSON.parse(r)}catch{return n}}function ci(e,n){try{const t=By();if(!t){_y.set(e,n);return}t.setItem(e,JSON.stringify(n))}catch{}}function _f(){const[e,n]=w.useState(null),t=w.useCallback((i,s="info")=>{n({msg:i,type:s,key:Date.now()}),window.setTimeout(()=>n(null),2600)},[]);return[e?c.jsx("div",{className:`toast ${e.type}`,role:"status",children:e.msg},e.key):null,t]}const ka="nf-gantt",Dm="nf-gantt-seed-v2",at=40,aj=10;function oj(){const[e,n]=w.useState(()=>{if(!Gs(Dm,null))return ci(ka,mc),ci(Dm,1),mc;const m=Gs(ka,null);return Array.isArray(m)&&m.length?m:mc}),[t,r]=w.useState(""),i=w.useRef({}),s=w.useRef(null),a=m=>{n(m),ci(ka,m)},o=w.useMemo(()=>{const m=[],g=new Date;for(let y=0;y<=4;y++){const v=new Date(g);v.setDate(g.getDate()-(at-Math.round(at/4*y))),m.push(`${v.getMonth()+1}/${v.getDate()}`)}return m},[]),l=(m,g)=>{var S,j;const y=i.current[g.id];if(!y)return;const v=y.getBoundingClientRect(),p=g.start/at*v.width,b=Math.max((g.end-g.start)/at*v.width,14),x=m.clientX-v.left-p>b-aj?"resize":"move";s.current={row:g,startX:m.clientX,rect:v,mode:x},(j=(S=m.currentTarget).setPointerCapture)==null||j.call(S,m.pointerId)},u=m=>{const g=s.current;if(!g)return;const y=Math.round((m.clientX-g.startX)/g.rect.width*at);n(v=>v.map(p=>{if(p.id!==g.row.id)return p;if(g.mode==="move"){const b=p.end-p.start,x=Math.min(Math.max(p.start+y,0),at-b);return{...p,start:x,end:x+b}}return{...p,end:Math.min(Math.max(p.start+2,p.end+y),at)}}))},d=()=>{s.current&&(s.current=null,ci(ka,e))},f=()=>{const m=t.trim();m&&(a([...e,{id:`g-${Date.now()}`,name:m,start:0,end:10,progress:0}]),r(""))},h=m=>a(e.filter(g=>g.id!==m));return c.jsxs("div",{className:"panel",style:{padding:"22px 24px"},children:[c.jsxs("div",{className:"ws-panel-head",children:[c.jsx("span",{className:"ws-panel-title",children:"项目甘特图"}),c.jsx("span",{className:"ws-panel-sub",children:"拖动平移 · 拖右缘改时长 · 自动保存"})]}),c.jsxs("div",{className:"gantt-wrap",children:[c.jsxs("div",{className:"gantt-axis",children:[c.jsx("span",{}),c.jsx("div",{className:"gantt-axis-dates",children:o.map(m=>c.jsx("span",{children:m},m))})]}),e.map(m=>c.jsxs("div",{className:"gantt-row",children:[c.jsxs("div",{className:"gantt-label",children:[c.jsxs("span",{className:`todo-priority todo-priority-${m.progress>=1?"low":m.progress>.5?"mid":"high"}`,children:[Math.round(m.progress*100),"%"]}),c.jsx("span",{className:"gantt-name",title:m.name,children:m.name}),c.jsx("button",{className:"todo-del gantt-del",onClick:()=>h(m.id),"aria-label":`删除 ${m.name}`,children:"✕"})]}),c.jsx("div",{className:"gantt-track",ref:g=>i.current[m.id]=g,onPointerMove:u,children:c.jsx("div",{className:"gantt-bar",style:{left:`${m.start/at*100}%`,width:`${Math.max((m.end-m.start)/at*100,3)}%`,touchAction:"none"},onPointerDown:g=>l(g,m),onPointerMove:u,onPointerUp:d,role:"slider","aria-label":`${m.name}：第 ${m.start} 到 ${m.end} 天`,"aria-valuenow":Math.round(m.progress*100),children:c.jsx("span",{className:"gantt-fill",style:{width:`${(1-m.progress)*100}%`}})})})]},m.id)),e.length===0&&c.jsx("div",{className:"empty",style:{padding:"26px"},children:"暂无计划，加一条吧"})]}),c.jsxs("div",{className:"todo-input-row",children:[c.jsx("input",{className:"input",placeholder:"新计划名称…",value:t,onChange:m=>r(m.target.value),onKeyDown:m=>m.key==="Enter"&&f()}),c.jsx("button",{className:"btn btn-sm btn-primary",onClick:f,children:"添加"})]}),c.jsxs("div",{className:"gantt-legend",children:[c.jsxs("span",{children:[c.jsx("i",{className:"lg-done"})," 已完成进度"]}),c.jsxs("span",{children:[c.jsx("i",{className:"lg-rest"})," 剩余部分（条上深色遮罩）"]})]})]})}const Nm="nf-todos",lj=[{key:"high",label:"高优先",hint:"先啃这些"},{key:"mid",label:"进行中",hint:"排着队"},{key:"low",label:"低优先 / 已完成",hint:"有空再说"}];function cj(){const[e,n]=w.useState(()=>{const g=Gs(Nm,null),y=Array.isArray(g)?g:[],v=new Set(y.map(b=>b.id));return[...y,...sj.filter(b=>!v.has(b.id))]}),[t,r]=w.useState(""),[i,s]=w.useState("high"),[a,o]=w.useState(null),l=g=>{n(g),ci(Nm,g)},u=()=>{const g=t.trim();g&&(l([{id:`t-${Date.now()}`,text:g,done:!1,priority:i},...e]),r(""))},d=g=>l(e.map(y=>y.id===g?{...y,done:!y.done}:y)),f=g=>l(e.filter(y=>y.id!==g)),h=(g,y)=>{a&&(l(e.map(v=>v.id===g?{...v,priority:y,done:y==="low"}:v)),o(null))},m=e.filter(g=>!g.done).length;return c.jsxs("div",{className:"panel",style:{padding:"22px 24px"},children:[c.jsxs("div",{className:"ws-panel-head",children:[c.jsx("span",{className:"ws-panel-title",children:"待办看板"}),c.jsxs("span",{className:"ws-panel-sub",children:[m," 项待办 · 拖动卡片换列 · 自动保存"]})]}),c.jsxs("div",{className:"todo-input-row",children:[c.jsx("input",{className:"input",placeholder:"要做什么？回车快速添加…",value:t,onChange:g=>r(g.target.value),onKeyDown:g=>g.key==="Enter"&&u()}),c.jsxs("select",{className:"select",style:{width:92},value:i,onChange:g=>s(g.target.value),"aria-label":"优先级",children:[c.jsx("option",{value:"high",children:"高"}),c.jsx("option",{value:"mid",children:"中"}),c.jsx("option",{value:"low",children:"低"})]}),c.jsx("button",{className:"btn btn-sm btn-primary",onClick:u,children:"添加"})]}),c.jsx("div",{className:"kanban",children:lj.map(g=>{const y=e.filter(v=>v.priority===g.key);return c.jsxs("div",{className:"kanban-col",onDragOver:v=>v.preventDefault(),onDrop:v=>{v.preventDefault(),h(a,g.key)},children:[c.jsxs("div",{className:`kanban-head kanban-${g.key}`,children:[c.jsx("span",{children:g.label}),c.jsx("span",{className:"kanban-count",children:y.length})]}),c.jsxs("div",{className:"kanban-body",children:[y.map(v=>c.jsxs("div",{className:`kanban-card ${v.done?"done":""}`,draggable:!0,onDragStart:()=>o(v.id),onDragEnd:()=>o(null),children:[c.jsx("button",{className:`todo-check ${v.done?"checked":""}`,onClick:()=>d(v.id),"aria-label":v.done?"标记为未完成":"标记为完成",children:"✓"}),c.jsx("span",{className:"todo-text",children:v.text}),c.jsx("button",{className:"todo-del",onClick:()=>f(v.id),"aria-label":"删除待办",children:"✕"})]},v.id)),y.length===0&&c.jsx("div",{className:"kanban-empty",children:"拖到这里"})]})]},g.key)})})]})}function uj(){const[e,n]=_f();return c.jsxs("div",{className:"page container",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"WORKSPACE"}),c.jsx("h1",{className:"page-title",children:"工作区"}),c.jsx("p",{className:"page-desc",children:"日常开发中控台：工具导航、计划甘特图与待办清单。甘特图与待办保存在本机浏览器，刷新不丢。"})]}),c.jsx(ve,{children:ij.map(t=>c.jsxs("div",{children:[c.jsx("div",{className:"tool-group-title",children:t.group}),c.jsx("div",{className:"tool-grid",children:t.tools.map(r=>c.jsxs("a",{className:"tool-card",href:r.url,target:"_blank",rel:"noopener noreferrer",onClick:()=>n(`已在新标签打开 ${r.name}`,"ok"),children:[c.jsx("span",{className:"tool-icon",children:r.icon}),c.jsxs("span",{children:[c.jsx("span",{className:"tool-name",children:r.name}),c.jsx("br",{}),c.jsx("span",{className:"tool-host",children:r.host})]})]},r.name))})]},t.group))}),c.jsxs("div",{className:"workspace-grid",style:{marginTop:40},children:[c.jsx(ve,{children:c.jsx(oj,{})}),c.jsx(ve,{delay:.08,children:c.jsx(cj,{})})]}),e]})}const dj="nebula-folio",fj=3;let Ea=null;function hj(){return Ea||(Ea=new Promise((e,n)=>{const t=indexedDB.open(dj,fj);t.onupgradeneeded=r=>{const i=r.target.result;i.objectStoreNames.contains("media")||i.createObjectStore("media",{keyPath:"id"}),i.objectStoreNames.contains("entries")||i.createObjectStore("entries",{keyPath:"id"}),i.objectStoreNames.contains("notes")||i.createObjectStore("notes",{keyPath:"id"}),i.objectStoreNames.contains("spots")||i.createObjectStore("spots",{keyPath:"id"})},t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error)}),Ea)}function Ca(e,n,t){return hj().then(r=>new Promise((i,s)=>{const o=r.transaction(e,n).objectStore(e),l=t(o);l.onsuccess=()=>i(l.result),l.onerror=()=>s(l.error)}))}const Ke={put:(e,n)=>Ca(e,"readwrite",t=>t.put(n)),getAll:e=>Ca(e,"readonly",n=>n.getAll()),get:(e,n)=>Ca(e,"readonly",t=>t.get(n)),del:(e,n)=>Ca(e,"readwrite",t=>t.delete(n))},pj="nf-studio-pass",Uy="nf-studio-unlocked",mj="linglong",gc=[{id:"t1",name:"T1 金句拆解",body:`## 原文
> 

## 我的解释


## 我的场景


## 反问
`},{id:"t2",name:"T2 带问题阅读",body:`## 书名 / 章节


## 读前：我带着什么问题
（一章 2-3 个，先写下来再读）
1. 
2. 

## 读前：我原来的答案
（凭已有认知先答，哪怕猜——这是"反向学习"的钩子）


## 读中：书里怎么答
（摘原句或转述，标页码）


## 读后：我现在的答案
（合上书用自己的话重写一遍，别抄）


## 认知差：我改了什么想法


## 回写知识图谱
（把"我现在的答案"填进知识图谱对应节点的「我的答案」，完成沉淀）
`},{id:"t3",name:"T3 场景共鸣",body:`## 那个瞬间


## 书里那一句
> 

## 我的一句话
`},{id:"t4",name:"T4 长河笔记",body:`## 这条知识是什么
（一句话：人物 / 事件 / 技术／艺术，写清时间点）


## 它让我想起什么
（已有的一条知识——没有就写"暂时孤立"，但要想过一遍）


## 我是从哪知道的


## 熟悉度
- [ ] 🟡 已了解（能给别人讲明白）
- [ ] 🟠 稍了解（知道大概，讲不清细节）
- [ ] ⚪ 未知（听说过，还没碰过）

## 追问
（它引出的一个新问题——下次阅读的钩子）
`},{id:"free",name:"自由笔记",body:""}],Ta="notes";function Rm(e){const n=new Date(e),t=r=>String(r).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}`}function gj(){const[e,n]=w.useState([]),[t,r]=w.useState(null),[i,s]=w.useState(!1),a=w.useRef(null),[o,l]=_f();w.useEffect(()=>{Ke.getAll(Ta).then(y=>{const v=(y||[]).sort((p,b)=>(b.updatedAt||0)-(p.updatedAt||0));n(v),v.length&&r(v[0].id)})},[]);const u=w.useMemo(()=>e.find(y=>y.id===t)||null,[e,t]),d=y=>{const v=gc.find(b=>b.id===y)||gc[3],p={id:`n-${Date.now()}`,title:v.id==="free"?"无题":v.name,body:v.body,createdAt:Date.now(),updatedAt:Date.now()};Ke.put(Ta,p).then(()=>{n(b=>[p,...b]),r(p.id)})},f=y=>{if(!u)return;const v={...u,...y,updatedAt:Date.now()};n(p=>p.map(b=>b.id===u.id?v:b)),Ke.put(Ta,v)},h=y=>{Ke.del(Ta,y).then(()=>{n(v=>{const p=v.filter(b=>b.id!==y);return t===y&&r(p.length?p[0].id:null),p})})},m=()=>{if(!u)return;const y=new Blob([`# ${u.title||"无题"}

${u.body}`],{type:"text/markdown;charset=utf-8"}),v=document.createElement("a");v.href=URL.createObjectURL(y),v.download=`${(u.title||"笔记").replace(/[\\/:*?"<>|]/g,"")}.md`,v.click(),URL.revokeObjectURL(v.href),l("已导出 Markdown，丢给知野就能归档到飞书","ok")},g=async()=>{if(!(!u||i)){s(!0);try{const{default:y}=await My(async()=>{const{default:b}=await import("./html2canvas.esm-CBrSDip1.js");return{default:b}},[],import.meta.url),v=await y(a.current,{backgroundColor:"#ffffff",scale:2,useCORS:!0}),p=document.createElement("a");p.href=v.toDataURL("image/png"),p.download=`${(u.title||"笔记").replace(/[\\/:*?"<>|]/g,"")}.png`,p.click(),l("已导出 PNG，可直接发小红书","ok")}catch(y){l(`导出失败：${(y==null?void 0:y.message)||y}`,"err")}finally{s(!1)}}};return c.jsxs("div",{children:[c.jsx("div",{className:"notes-toolbar",children:gc.map(y=>c.jsxs("button",{className:"btn btn-sm",onClick:()=>d(y.id),children:["+ ",y.name]},y.id))}),c.jsxs("div",{className:"note-layout",children:[c.jsxs("div",{className:"note-list panel",children:[e.length===0&&c.jsx("div",{className:"empty",style:{padding:26},children:"还没有笔记，选一个模板开一张"}),e.map(y=>c.jsxs("div",{className:`note-item ${y.id===t?"active":""}`,onClick:()=>r(y.id),role:"button",tabIndex:0,onKeyDown:v=>v.key==="Enter"&&r(y.id),children:[c.jsx("span",{className:"note-item-title",children:y.title||"无题"}),c.jsx("span",{className:"note-item-date",children:Rm(y.updatedAt)}),c.jsx("button",{className:"todo-del",onClick:v=>{v.stopPropagation(),h(y.id)},"aria-label":`删除 ${y.title}`,children:"✕"})]},y.id))]}),c.jsxs("div",{className:"note-editor",children:[!u&&c.jsx("div",{className:"panel empty",style:{padding:40},children:"选中左侧一张笔记，或新建一张"}),u&&c.jsxs("div",{className:"panel",style:{padding:"22px 24px",display:"flex",flexDirection:"column",gap:14},children:[c.jsx("input",{className:"input note-title-input",placeholder:"标题…",value:u.title,onChange:y=>f({title:y.target.value})}),c.jsx("textarea",{className:"input note-body-input",placeholder:"写点什么…支持 ## 标题、**粗体**、> 引用、- 列表",value:u.body,onChange:y=>f({body:y.target.value})}),c.jsxs("div",{className:"note-actions",children:[c.jsxs("span",{className:"note-saved",children:["自动保存 · ",Rm(u.updatedAt)]}),c.jsxs("span",{style:{display:"flex",gap:8},children:[c.jsx("button",{className:"btn btn-sm",onClick:m,children:"导出 Markdown"}),c.jsx("button",{className:"btn btn-sm btn-primary",onClick:g,disabled:i,children:i?"生成中…":"导出为图片"})]})]}),c.jsxs("div",{className:"note-preview",children:[c.jsx("div",{className:"note-preview-head",children:"预览"}),c.jsx("div",{className:"note-card-md",dangerouslySetInnerHTML:{__html:Bu(u.body)}})]})]})]})]}),o,u&&c.jsx("div",{style:{position:"fixed",left:-1e4,top:0,width:480},"aria-hidden":"true",children:c.jsxs("div",{ref:a,className:"note-export-card",children:[c.jsx("div",{className:"nec-kicker",children:"路小垚 · 读书笔记"}),c.jsx("h1",{className:"nec-title",children:u.title||"无题"}),c.jsx("div",{className:"note-card-md",dangerouslySetInnerHTML:{__html:Bu(u.body)}}),c.jsx("div",{className:"nec-footer",children:"— 小红书 · 路小垚 —"})]})})]})}const vj=[{h:24,label:"24 小时"},{h:72,label:"3 天"},{h:168,label:"7 天"},{h:720,label:"30 天"}];function yj(){const[e,n]=w.useState(72),[t,r]=w.useState(!1),i=Date.now()+e*3600*1e3,s=`${window.location.origin}${window.location.pathname}#/resume?t=${Ny}&e=${i}`,a=async()=>{try{await navigator.clipboard.writeText(s),r(!0),setTimeout(()=>r(!1),2e3)}catch{r(!1)}},o=l=>{const u=new Date(l),d=f=>String(f).padStart(2,"0");return`${u.getFullYear()}-${d(u.getMonth()+1)}-${d(u.getDate())} ${d(u.getHours())}:${d(u.getMinutes())}`};return c.jsxs("div",{className:"card",style:{maxWidth:720,padding:28},children:[c.jsx("h3",{style:{marginBottom:8},children:"简历专用链接"}),c.jsx("p",{style:{color:"var(--text-mid)",fontSize:13.5,lineHeight:1.8,marginBottom:18},children:"发给 HR 的链接。对方只有在到期前打开才能看到简历，过期自动上锁。 导航里已经没有简历入口，全站唯一入口就是这个链接。"}),c.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:18},children:vj.map(l=>c.jsx("button",{className:`studio-tab ${e===l.h?"active":""}`,onClick:()=>n(l.h),children:l.label},l.h))}),c.jsx("div",{style:{background:"rgba(120,150,255,0.08)",borderRadius:10,padding:"12px 14px",fontSize:12.5,fontFamily:"var(--font-mono)",wordBreak:"break-all",marginBottom:14,lineHeight:1.6},children:s}),c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[c.jsx("button",{className:"btn btn-sm btn-primary",onClick:a,children:t?"已复制 ✓":"复制链接"}),c.jsxs("span",{style:{fontSize:12.5,color:"var(--text-low)"},children:["到期时间：",o(i)]})]}),c.jsx("p",{style:{fontSize:12,color:"var(--text-low)",marginTop:16},children:"想让旧链接全部立刻失效？跟我说一声，我换掉密钥即可。"})]})}function bj(){const[e,n]=w.useState(()=>typeof sessionStorage<"u"&&sessionStorage.getItem(Uy)==="1"),[t,r]=w.useState("notes");return e?c.jsxs("div",{className:"page container",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"STUDIO"}),c.jsx("h1",{className:"page-title",children:"工作台"}),c.jsx("p",{className:"page-desc",children:"只有你能进的一层：笔记本、计划板，和通往花园的门。"})]}),c.jsxs("div",{className:"studio-tabs",children:[c.jsx("button",{className:`studio-tab ${t==="notes"?"active":""}`,onClick:()=>r("notes"),children:"笔记本"}),c.jsx("button",{className:`studio-tab ${t==="plan"?"active":""}`,onClick:()=>r("plan"),children:"计划板"}),c.jsx("button",{className:`studio-tab ${t==="resumelink"?"active":""}`,onClick:()=>r("resumelink"),children:"简历链接"}),c.jsx(Zn,{to:"/garden",className:"studio-tab",style:{textDecoration:"none"},children:"私人花园 →"})]}),c.jsx(he.div,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.4},children:t==="notes"?c.jsx(gj,{}):t==="plan"?c.jsx(uj,{}):c.jsx(yj,{})})]}):c.jsx(xj,{onPass:()=>n(!0)})}function xj({onPass:e}){const[n,t]=w.useState(""),[r,i]=w.useState(!1),s=()=>{const a=Gs(pj,mj);n===a?(sessionStorage.setItem(Uy,"1"),e()):(i(!0),setTimeout(()=>i(!1),500))};return c.jsxs("div",{className:"page container",style:{maxWidth:460},children:[c.jsxs("div",{className:"page-head",style:{textAlign:"center"},children:[c.jsx("span",{className:"page-kicker",children:"STUDIO"}),c.jsx("h1",{className:"page-title",children:"这层不对访客开放"}),c.jsx("p",{className:"page-desc",children:"报口令。"})]}),c.jsxs(he.div,{className:"panel",style:{padding:28,display:"flex",flexDirection:"column",gap:14},animate:r?{x:[0,-8,8,-6,6,0]}:{x:0},transition:{duration:.4},children:[c.jsx("input",{className:"input",type:"password",placeholder:"口令",value:n,autoFocus:!0,onChange:a=>t(a.target.value),onKeyDown:a=>a.key==="Enter"&&s()}),c.jsx("button",{className:"btn btn-primary",onClick:s,children:"进门"})]})]})}const Sj="./data/world-countries.geo.json",wj=[{id:"seed-harbin",name:"哈尔滨",lon:126.53,lat:45.8,date:"2026-01-18"},{id:"seed-jinan",name:"济南",lon:117.12,lat:36.65,date:"2026-03-07"},{id:"seed-weihai",name:"威海",lon:122.12,lat:37.51,date:"2026-04-12"},{id:"seed-qingdao",name:"青岛",lon:120.38,lat:36.07,date:"2026-05-02"},{id:"seed-nanjing",name:"南京",lon:118.79,lat:32.06,date:"2026-07-19"},{id:"seed-wuhan",name:"武汉",lon:114.3,lat:30.59,date:"2026-08-08"},{id:"seed-changsha",name:"长沙",lon:112.94,lat:28.23,date:"2026-08-22"},{id:"seed-jiaxing",name:"嘉兴",lon:120.75,lat:30.75,date:"2026-09-13"},{id:"seed-xitang",name:"西塘",lon:120.89,lat:30.94,date:"2026-09-19"},{id:"seed-nanxun",name:"南浔",lon:120.42,lat:30.87,date:"2026-09-26"},{id:"seed-damingshan",name:"大明山",lon:119.1,lat:30.03,date:"2026-09-29"},{id:"seed-daqishan",name:"大奇山",lon:119.69,lat:29.73,date:"2026-10-01"},{id:"seed-shaoxing",name:"绍兴",lon:120.58,lat:30.03,date:"2026-10-03"},{id:"seed-taizhou",name:"台州",lon:121.42,lat:28.66,date:"2026-10-17"},{id:"seed-wenzhou",name:"温州",lon:120.7,lat:28,date:"2026-10-24"},{id:"seed-leshan",name:"乐山",lon:103.77,lat:29.55,date:"2026-11-01"},{id:"seed-emeishan",name:"峨眉山",lon:103.34,lat:29.6,date:"2026-11-03"},{id:"seed-dali",name:"大理",lon:100.27,lat:25.61,date:"2026-11-08"},{id:"seed-xining",name:"西宁",lon:101.78,lat:36.62,date:"2027-01-10"},{id:"seed-qinghaihu",name:"青海湖",lon:100.2,lat:36.95,date:"2027-01-12"},{id:"seed-chaka",name:"茶卡",lon:99.1,lat:36.78,date:"2027-01-13"},{id:"seed-shuishangyadan",name:"水上雅丹",lon:93.7,lat:37,date:"2027-01-15"},{id:"seed-dunhuang",name:"敦煌",lon:94.66,lat:40.14,date:"2027-01-18"},{id:"seed-jiayuguan",name:"嘉峪关",lon:98.29,lat:39.77,date:"2027-01-20"},{id:"seed-zhangye",name:"张掖",lon:100.45,lat:38.93,date:"2027-01-22"}],Lm=4,vc="nf-spots-seeded",jj=["webrd01","webrd02","webrd03","webrd04"],kj=(e,n,t)=>`https://${jj[(n+t)%4]}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x=${n}&y=${t}&z=${e}`,Ej="invert(1) hue-rotate(180deg) saturate(0.45) contrast(0.55) brightness(1.3)",Cj="rgba(40, 80, 200, 0.16)",Tj=(()=>{try{const e=document.createElement("canvas").getContext("2d");return e.filter="invert(1)",e.filter==="invert(1)"}catch{return!1}})(),No=Math.PI;function Wr(e,n){const t=Math.max(-85.0511,Math.min(85.0511,n))*(Math.PI/180),r=Math.log(Math.tan(Math.PI/4+t/2));return{u:(e+180)/360,v:(No-r)/(2*No)}}function Pj(e,n){const t=e*360-180,r=No-n*2*No,i=2*Math.atan(Math.exp(r))-Math.PI/2;return{lon:t,lat:i*180/Math.PI}}function Aj(e,n){const r=Math.PI/180,i=(n.lat-e.lat)*r,s=(n.lon-e.lon)*r,a=Math.sin(i/2)**2+Math.cos(e.lat*r)*Math.cos(n.lat*r)*Math.sin(s/2)**2;return 2*6371*Math.asin(Math.sqrt(a))}function Ij(e,n,t,r){const i=t-e,s=r-n,a=Math.hypot(i,s),o=Math.min(a*.28,130);return{x:(e+t)/2-s/(a||1)*o,y:(n+r)/2-i/(a||1)*o}}function Om(e,n,t,r){const i=1-e;return{x:i*i*n.x+2*i*e*t.x+e*e*r.x,y:i*i*n.y+2*i*e*t.y+e*e*r.y}}function Mj(){const e=w.useRef(null),n=w.useRef(null),t=w.useRef(null),r=w.useRef(null),i=w.useRef({s:0,s0:0,tx:0,ty:0}),s=w.useRef([]),a=w.useRef({w:0,h:0,dpr:1}),o=w.useRef(null),l=w.useRef(!1),u=w.useRef(0),d=w.useRef(!1),f=w.useRef(0),h=w.useRef(!1),m=w.useRef(new Map),g=w.useRef(new Set),y=w.useRef(!1),v=w.useRef(0),[p,b]=w.useState([]),[x,S]=w.useState(!1),[j,E]=w.useState(null),[C,k]=w.useState(!0),[T]=w.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),P=()=>{Ke.getAll("spots").then(async M=>{const I=parseInt(localStorage.getItem(vc)||"0",10),$=!M.length&&!localStorage.getItem(vc),V=M.length&&I>=1&&I<Lm;if($||V)return localStorage.setItem(vc,String(Lm)),await Promise.all(wj.map(H=>Ke.put("spots",H))),P();const Y=M.sort((H,ne)=>H.date<ne.date?-1:1);s.current=Y,b(Y)}).catch(()=>{})};w.useEffect(()=>{P()},[]);const R=w.useMemo(()=>{let M=0;for(let I=1;I<p.length;I++)M+=Aj(p[I-1],p[I]);return Math.round(M)},[p]),F=()=>{if(!j)return;const M={id:`s-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,name:j.name.trim()||"未命名",lon:j.lon,lat:j.lat,date:j.date};Ke.put("spots",M).then(()=>{P(),E(null)}).catch(()=>{})},z=M=>{Ke.del("spots",M).then(P).catch(()=>{})},G=()=>{const{w:M,h:I}=a.current,$=i.current;$.s=$.s0,$.tx=(M-$.s)/2,$.ty=(I-$.s)/2,re()},U=()=>{const M=s.current,{w:I,h:$}=a.current,V=i.current;if(!I||!M.length)return;const Y=M.map(Z=>Wr(Z.lon,Z.lat)),H=Math.min(...Y.map(Z=>Z.u)),ne=Math.max(...Y.map(Z=>Z.u)),J=Math.min(...Y.map(Z=>Z.v)),He=Math.max(...Y.map(Z=>Z.v)),Ze=ne-H+Math.max((ne-H)*.5,.06),ae=He-J+Math.max((He-J)*.7,.1);V.s=Math.max(V.s0*.7,Math.min(V.s0*12,I/Ze,$/ae)),V.tx=I/2-(H+ne)/2*V.s,V.ty=$/2-(J+He)/2*V.s},Q=M=>{const{w:I,h:$}=a.current,V=i.current,Y=Wr(M.lon,M.lat);V.s=Math.max(V.s,V.s0*3),V.tx=I/2-Y.u*V.s,V.ty=$/2-Y.v*V.s,re()},O=()=>{const M=e.current,I=n.current;if(!M||!I)return;const $=Math.min(window.devicePixelRatio||1,2),V=M.clientWidth,Y=Math.round(Math.min(Math.max(V*.58,320),520));I.width=Math.round(V*$),I.height=Math.round(Y*$),I.style.height=`${Y}px`,a.current={w:V,h:Y,dpr:$};const H=i.current;H.s0||(H.s0=Math.min(V*.96/1,Y*.96/1),H.s=H.s0,H.tx=(V-H.s)/2,H.ty=(Y-H.s)/2),B(),T&&K()};function A(){if(y.current||!Tj)return 0;const M=i.current;if(!M.s)return 0;const I=Math.max(4,Math.min(17,Math.ceil(Math.log2(M.s/256))));return M.s/2**I>=90?I:0}function L(M,I){const{w:$,h:V}=a.current,Y=i.current,H=2**I,ne=Y.s/H;v.current||(v.current=Date.now());const J=m.current;J.size>300&&J.clear();const He=Math.floor(Math.max(0,(0-Y.tx)/Y.s)*H),Ze=Math.floor(Math.min(1,($-Y.tx)/Y.s)*H),ae=Math.max(0,Math.floor((0-Y.ty)/Y.s*H)),Z=Math.min(H-1,Math.floor((V-Y.ty)/Y.s*H));let le=0,je=0;for(let on=He;on<=Ze;on++)for(let ze=ae;ze<=Z;ze++){const Ie=(on%H+H)%H,Oe=`${I}/${Ie}/${ze}`,qn=on/H*Y.s+Y.tx,Kn=ze/H*Y.s+Y.ty;let en=J.get(Oe);if(!en){if(g.current.has(Oe))continue;en=new Image,en.crossOrigin="anonymous",en.onload=()=>{l.current||B()},en.onerror=()=>{g.current.add(Oe),g.current.size>12&&(y.current=!0),l.current||B()},en.src=kj(I,Ie,ze),J.set(Oe,en),je++;continue}if(!en.complete||!en.naturalWidth){je++;continue}M.filter=Ej,M.drawImage(en,qn,Kn,ne+.6,ne+.6),M.filter="none",le++}le===0&&(je===0||Date.now()-v.current>4e3)&&(y.current=!0),M.filter="none",M.fillStyle=Cj,M.fillRect(0,0,$,V)}function B(){var Ze;const M=n.current,I=r.current;if(!M||!I)return;const{w:$,h:V,dpr:Y}=a.current,H=i.current;let ne=t.current;ne||(ne=document.createElement("canvas"),t.current=ne),ne.width=M.width,ne.height=M.height;const J=ne.getContext("2d");J.setTransform(Y,0,0,Y,0,0),J.clearRect(0,0,$,V);const He=J.createLinearGradient(0,0,0,V);if(He.addColorStop(0,"rgba(10, 18, 40, 0.92)"),He.addColorStop(1,"rgba(4, 8, 20, 0.96)"),J.fillStyle=He,J.fillRect(0,0,$,V),A()){if(L(J,A()),!y.current)return}else{J.strokeStyle="rgba(120, 150, 255, 0.07)",J.lineWidth=.5,J.beginPath();for(let ae=-180;ae<=180;ae+=20){const Z=Wr(ae,0).u*H.s+H.tx;J.moveTo(Z,0),J.lineTo(Z,V)}for(let ae=-80;ae<=80;ae+=20){const Z=Wr(0,ae).v*H.s+H.ty;J.moveTo(0,Z),J.lineTo($,Z)}J.stroke()}for(const ae of I.features){if(((Ze=ae.properties)==null?void 0:Ze.name)==="Antarctica")continue;const Z=ae.geometry.type==="Polygon"?[ae.geometry.coordinates]:ae.geometry.coordinates;for(const le of Z){J.beginPath();for(const je of le){let on=null;for(let ze=0;ze<je.length;ze++){const Ie=Wr(je[ze][0],je[ze][1]),Oe=Ie.u*H.s+H.tx,qn=Ie.v*H.s+H.ty;ze===0||on!==null&&Math.abs(Ie.u-on)>.5?J.moveTo(Oe,qn):J.lineTo(Oe,qn),on=Ie.u}J.closePath()}J.fillStyle="rgba(120, 150, 255, 0.10)",J.fill("evenodd"),J.strokeStyle="rgba(139, 92, 246, 0.30)",J.lineWidth=.6,J.stroke()}}}function K(){const M=n.current;if(!M)return;const I=M.getContext("2d"),{w:$,h:V,dpr:Y}=a.current,H=i.current;I.setTransform(1,0,0,1,0,0),I.clearRect(0,0,M.width,M.height),t.current&&I.drawImage(t.current,0,0),I.setTransform(Y,0,0,Y,0,0);const ne=s.current,J=ae=>{const Z=Wr(ae.lon,ae.lat);return{x:Z.u*H.s+H.tx,y:Z.v*H.s+H.ty}};for(let ae=1;ae<ne.length;ae++){const Z=J(ne[ae-1]),le=J(ne[ae]);if(Z.x<-200&&le.x<-200||Z.x>$+200&&le.x>$+200)continue;const je=Ij(Z.x,Z.y,le.x,le.y);if(T){I.strokeStyle="rgba(34, 211, 238, 0.55)",I.lineWidth=1.4,I.setLineDash([5,5]),I.beginPath(),I.moveTo(Z.x,Z.y),I.quadraticCurveTo(je.x,je.y,le.x,le.y),I.stroke(),I.setLineDash([]);continue}I.strokeStyle="rgba(34, 211, 238, 0.22)",I.lineWidth=1.2,I.beginPath(),I.moveTo(Z.x,Z.y),I.quadraticCurveTo(je.x,je.y,le.x,le.y),I.stroke();const on=(((ae-1)*.37+f.current)%1+1)%1,ze=26;I.beginPath();for(let qn=0;qn<=ze;qn++){const Kn=Math.max(0,on-qn*.014),en=Om(Kn,Z,je,le);qn===0?I.moveTo(en.x,en.y):I.lineTo(en.x,en.y)}I.strokeStyle="rgba(125, 240, 255, 0.9)",I.lineWidth=2.2,I.lineCap="round",I.stroke();const Ie=Om(on,Z,je,le),Oe=I.createRadialGradient(Ie.x,Ie.y,0,Ie.x,Ie.y,9);Oe.addColorStop(0,"rgba(232, 121, 249, 0.95)"),Oe.addColorStop(.5,"rgba(139, 92, 246, 0.4)"),Oe.addColorStop(1,"rgba(139, 92, 246, 0)"),I.fillStyle=Oe,I.beginPath(),I.arc(Ie.x,Ie.y,9,0,Math.PI*2),I.fill()}const He=performance.now()/1e3,Ze=[];ne.forEach((ae,Z)=>{const{x:le,y:je}=J(ae);if(le<-60||le>$+60||je<-30||je>V+30)return;const on=(Z*47+185)%360;if(!T){const Oe=(He*.7+Z*.31)%1;I.strokeStyle=`hsla(${on}, 90%, 70%, ${.5*(1-Oe)})`,I.lineWidth=1.5,I.beginPath(),I.arc(le,je,5+Oe*16,0,Math.PI*2),I.stroke()}I.fillStyle=`hsl(${on}, 85%, 62%)`,I.beginPath(),I.arc(le,je,4,0,Math.PI*2),I.fill(),I.strokeStyle="rgba(255,255,255,0.85)",I.lineWidth=1.2,I.stroke(),I.font="11px ui-monospace, SFMono-Regular, monospace";const ze=I.measureText(ae.name).width;let Ie=je-6;for(let Oe=0;Oe<3&&Ze.some(Kn=>le+8<Kn.x+Kn.w&&le+8+ze+2>Kn.x&&Ie-11<Kn.y+Kn.h&&Ie>Kn.y);Oe++)Ie+=15;I.fillStyle="rgba(234, 240, 255, 0.92)",I.fillText(ae.name,le+8,Ie),Ze.push({x:le+8,y:Ie-11,w:ze+2,h:13})}),d.current}function ee(){l.current||T||(f.current=(f.current+.004)%1,K(),u.current=requestAnimationFrame(ee))}const re=()=>{B(),K()};w.useEffect(()=>{l.current=!1,O(),fetch(Sj).then(V=>{if(!V.ok)throw new Error(`地图数据 ${V.status}`);return V.json()}).then(V=>{l.current||(r.current=V,k(!1),re(),T||(u.current=requestAnimationFrame(ee)))}).catch(()=>{if(e.current){let V=e.current.querySelector(".travel-loading");V||(V=document.createElement("div"),V.className="travel-loading",e.current.appendChild(V)),V.textContent="地图数据没加载出来（data/world-countries.geo.json 缺失？）"}});const M=n.current,I=V=>{V.preventDefault();const Y=M.getBoundingClientRect(),H=V.clientX-Y.left,ne=V.clientY-Y.top,J=i.current,He=V.deltaY<0?1.15:1/1.15,Ze=Math.max(J.s0*.7,Math.min(J.s0*12,J.s*He));J.tx=H-(H-J.tx)/J.s*Ze,J.ty=ne-(ne-J.ty)/J.s*Ze,J.s=Ze,re()};M.addEventListener("wheel",I,{passive:!1});const $=new ResizeObserver(O);return $.observe(e.current),()=>{l.current=!0,cancelAnimationFrame(u.current),M.removeEventListener("wheel",I),$.disconnect()}},[T]),w.useEffect(()=>{T&&K()},[p,x,T]),w.useEffect(()=>{h.current||C||!r.current||!p.length||(h.current=!0,U(),re())},[p,C]),w.useEffect(()=>{d.current=x,n.current&&(n.current.style.cursor=x?"crosshair":"grab"),T&&K()},[x,T]);const Le=M=>{const I=n.current.getBoundingClientRect(),$=i.current;return Pj((M.clientX-I.left-$.tx)/$.s,(M.clientY-I.top-$.ty)/$.s)},pn=M=>{x||(o.current={x:M.clientX,y:M.clientY,tx:i.current.tx,ty:i.current.ty},M.currentTarget.setPointerCapture(M.pointerId))},D=M=>{const I=o.current;I&&(i.current.tx=I.tx+(M.clientX-I.x),i.current.ty=I.ty+(M.clientY-I.y),re())},_=()=>{o.current=null},X=M=>{var ne;if(!x)return;const{lon:I,lat:$}=Le(M);if(I<-180||I>180||$<-85||$>85)return;const V=n.current.getBoundingClientRect(),Y=((ne=e.current)==null?void 0:ne.clientWidth)||600,H={lon:Math.round(I*1e3)/1e3,lat:Math.round($*1e3)/1e3,name:"",date:new Date().toISOString().slice(0,10),px:Math.min(M.clientX-V.left,Y-240),py:Math.min(M.clientY-V.top,400)};E(H)};return c.jsxs("div",{className:"travel-wrap",children:[c.jsxs("div",{className:"travel-toolbar",children:[c.jsx("button",{className:`btn btn-sm ${x?"btn-primary":""}`,onClick:()=>{S(!x),E(null)},children:x?"◉ 打点中（点地图）":"＋ 打点模式"}),c.jsx("button",{className:"btn btn-sm",onClick:G,children:"⤾ 复位"}),c.jsx("button",{className:"btn btn-sm",onClick:()=>{U(),re()},children:"⤢ 对准足迹"}),c.jsx("span",{className:"travel-hint",children:"滚轮缩放 · 拖拽平移 · 点位按时间连成飞线"})]}),c.jsxs("div",{className:"travel-map-wrap",ref:e,children:[c.jsx("canvas",{ref:n,className:"travel-canvas",onPointerDown:pn,onPointerMove:D,onPointerUp:_,onPointerLeave:_,onClick:X}),C&&c.jsx("div",{className:"travel-loading",children:"地图加载中…"}),x&&!j&&c.jsx("div",{className:"travel-adding-tip",children:"点击地图任意位置放下一个足迹"}),j&&c.jsxs("div",{className:"travel-draft",style:{left:j.px,top:j.py},children:[c.jsx("input",{className:"input travel-draft-input",autoFocus:!0,placeholder:"这个地方叫什么？",value:j.name,onChange:M=>E({...j,name:M.target.value}),onKeyDown:M=>M.key==="Enter"&&F()}),c.jsx("input",{className:"input travel-draft-input",type:"date",value:j.date,onChange:M=>E({...j,date:M.target.value})}),c.jsxs("div",{className:"travel-draft-meta",children:[j.lat.toFixed(2),"°, ",j.lon.toFixed(2),"°"]}),c.jsxs("div",{className:"travel-draft-btns",children:[c.jsx("button",{className:"btn btn-sm btn-primary",onClick:F,children:"种下足迹"}),c.jsx("button",{className:"btn btn-sm",onClick:()=>E(null),children:"取消"})]})]})]}),c.jsxs("div",{className:"travel-list-head",children:[c.jsx("span",{className:"ws-panel-title",children:"足迹"}),c.jsxs("span",{className:"ws-panel-sub",children:[p.length," 个点 · 顺路 ",R.toLocaleString()," km"]})]}),p.length===0?c.jsx("div",{className:"travel-empty",children:"还没有足迹。开「打点模式」，在世界地图上按下第一个点。"}):c.jsx("div",{className:"travel-list",children:[...p].reverse().map(M=>c.jsxs("div",{className:"travel-item",onClick:()=>Q(M),role:"button",tabIndex:0,onKeyDown:I=>I.key==="Enter"&&Q(M),children:[c.jsx("span",{className:"travel-item-dot"}),c.jsx("span",{className:"travel-item-name",children:M.name}),c.jsx("span",{className:"travel-item-date",children:M.date}),c.jsx("button",{className:"travel-item-del",onClick:I=>{I.stopPropagation(),z(M.id)},"aria-label":`删除 ${M.name}`,children:"✕"})]},M.id))})]})}const Vy="nf-garden-pass",_m="nf-garden-unlocked",Dj="bloom2026",Bm=8;function Nj(e){const n=new Date(e),t=r=>String(r).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}`}function Rj(){const[e,n]=w.useState(()=>typeof sessionStorage<"u"&&sessionStorage.getItem(_m)==="1"),t=()=>{sessionStorage.setItem(_m,"1"),n(!0)};return c.jsxs("div",{className:"page container",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"SECRET GARDEN"}),c.jsx("h1",{className:"page-title",children:"私人花园"}),c.jsx("p",{className:"page-desc",children:"不对外公开的后花园：日志、图片与视频。媒体存放在本机浏览器（IndexedDB），不随表单上传到任何服务器。"})]}),e?c.jsx(Oj,{}):c.jsx(Lj,{onPass:t})]})}function Lj({onPass:e}){const[n,t]=w.useState(""),[r,i]=w.useState(!1),s=()=>{const a=Gs(Vy,null)||Dj;n===a?e():(i(!0),window.setTimeout(()=>i(!1),420))};return c.jsxs(he.div,{className:`garden-gate card ${r?"garden-gate-shake":""}`,initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.4},children:[c.jsx("div",{className:"garden-gate-icon",children:"✿"}),c.jsx("h2",{style:{marginBottom:8},children:"花园上锁中"}),c.jsx("p",{style:{color:"var(--text-mid)",fontSize:"0.9rem"},children:"输入口令进入。这是一道客户端门禁，用来挡住随手闯入的访客。"}),c.jsx("input",{className:"input gate-pass",type:"password",placeholder:"••••••••",value:n,onChange:a=>t(a.target.value),onKeyDown:a=>a.key==="Enter"&&s(),autoFocus:!0}),c.jsx("button",{className:"btn btn-primary",style:{width:"100%",marginTop:14,justifyContent:"center"},onClick:s,children:"进入花园"}),c.jsxs("div",{className:"garden-gate-hint",children:["演示口令 ",c.jsx("code",{children:"bloom2026"})," · 进入后可在页内修改"]})]})}function Oj(){const[e,n]=w.useState([]),[t,r]=w.useState([]),[i,s]=w.useState(""),[a,o]=w.useState([]),[l,u]=w.useState(null),[d,f]=w.useState(!1),[h,m]=w.useState(""),[g,y]=_f(),v=w.useRef(null);w.useEffect(()=>{Ke.getAll("media").then(k=>n(k.sort((T,P)=>T.date<P.date?1:-1))).catch(()=>{}),Ke.getAll("entries").then(k=>r(k.sort((T,P)=>T.date<P.date?1:-1))).catch(()=>{})},[]);const p=w.useMemo(()=>Object.fromEntries(e.map(k=>[k.id,k])),[e]),b=k=>{const T=Array.from(k||[]),P=[];for(const R of T){if(R.size>Bm*1024*1024){y(`「${R.name}」超过 ${Bm}MB，已跳过`,"err");continue}if(!/^(image|video)\//.test(R.type)){y(`「${R.name}」不是图片或视频，已跳过`,"err");continue}P.push(R)}o(R=>[...R,...P])},x=k=>new Promise((T,P)=>{const R=new FileReader;R.onload=()=>T(R.result),R.onerror=P,R.readAsDataURL(k)}),S=async()=>{const k=i.trim();if(!(!k&&a.length===0)){f(!0);try{const T=[];for(const z of a){const G=await x(z),U={id:`m-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,kind:z.type.startsWith("video")?"video":"image",name:z.name,mime:z.type,dataUrl:G,date:new Date().toISOString()};await Ke.put("media",U),T.push(U.id)}const P={id:`e-${Date.now()}`,text:k,mediaIds:T,date:new Date().toISOString()};await Ke.put("entries",P);const R=await Ke.getAll("media");n(R.sort((z,G)=>z.date<G.date?1:-1));const F=await Ke.getAll("entries");r(F.sort((z,G)=>z.date<G.date?1:-1)),s(""),o([]),y("已种进花园 🌱","ok")}catch{y("保存失败：浏览器存储可能已满或被禁用","err")}finally{f(!1)}}},j=async k=>{window.confirm(`删除「${k.name}」？引用它的日志会保留文字。`)&&(await Ke.del("media",k.id),n(T=>T.filter(P=>P.id!==k.id)),r(T=>T.map(P=>({...P,mediaIds:(P.mediaIds||[]).filter(R=>R!==k.id)}))),y("已删除","ok"))},E=async k=>{window.confirm("删除这条日志？（不会删除媒体库中的文件）")&&(await Ke.del("entries",k.id),r(T=>T.filter(P=>P.id!==k.id)))},C=()=>{const k=h.trim();if(k.length<4){y("口令至少 4 个字符","err");return}ci(Vy,k),m(""),y("口令已更新（保存在本机）","ok")};return c.jsxs("div",{children:[c.jsx(ve,{children:c.jsxs("div",{className:"panel",style:{padding:"14px 20px",display:"flex",gap:12,alignItems:"center",flexWrap:"wrap",marginBottom:34},children:[c.jsx("span",{style:{fontSize:"0.85rem",color:"var(--text-mid)"},children:"🔐 修改口令"}),c.jsx("input",{className:"input",style:{maxWidth:220},type:"password",placeholder:"新口令（≥4 位）",value:h,onChange:k=>m(k.target.value),onKeyDown:k=>k.key==="Enter"&&C()}),c.jsx("button",{className:"btn btn-sm",onClick:C,children:"更新"}),c.jsx("span",{style:{fontSize:"0.75rem",color:"var(--text-low)"},children:"门禁为客户端级，重启浏览器后需重新输入"})]})}),c.jsx(ve,{children:c.jsxs("section",{className:"card garden-compose",children:[c.jsx("div",{className:"card-title",children:"今天想记点什么？"}),c.jsx("textarea",{className:"textarea",placeholder:"日志、心情、灵感碎片……（可留空，只发图）",value:i,onChange:k=>s(k.target.value)}),c.jsxs("div",{className:"garden-media-slot",children:[c.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginTop:12},children:[c.jsx("input",{ref:v,type:"file",accept:"image/*,video/*",multiple:!0,hidden:!0,onChange:k=>{b(k.target.files),k.target.value=""}}),c.jsx("button",{className:"btn btn-sm",onClick:()=>{var k;return(k=v.current)==null?void 0:k.click()},children:"＋ 添加图片 / 视频"}),c.jsx("button",{className:"btn btn-sm btn-primary",disabled:d||!i.trim()&&a.length===0,onClick:S,children:d?"种植中…":"发布到花园"})]}),a.length>0&&c.jsx("div",{className:"work-meta",style:{margin:0},children:a.map((k,T)=>c.jsxs("span",{className:"badge badge-green",children:[k.type.startsWith("video")?"▶":"▣"," ",k.name.length>22?k.name.slice(0,20)+"…":k.name]},`${k.name}-${T}`))})]})]})}),c.jsx(ve,{children:c.jsxs("section",{children:[c.jsxs("div",{className:"ws-panel-head",children:[c.jsx("span",{className:"ws-panel-title",children:"旅行足迹"}),c.jsx("span",{className:"ws-panel-sub",children:"世界地图上自由打点 · 按时间串成飞线"})]}),c.jsx(Mj,{})]})}),c.jsxs("section",{style:{marginTop:40},children:[c.jsxs("div",{className:"ws-panel-head",children:[c.jsx("span",{className:"ws-panel-title",children:"媒体库"}),c.jsxs("span",{className:"ws-panel-sub",children:[e.length," 个文件 · IndexedDB 本机保存"]})]}),e.length===0?c.jsxs("div",{className:"empty",children:[c.jsx("div",{className:"empty-icon",children:"🖼"}),c.jsx("div",{className:"empty-title",children:"还没有媒体文件"}),c.jsx("div",{children:"发布日志时带上图片或视频，就会出现在这里"})]}):c.jsx("div",{className:"media-grid",children:e.map(k=>c.jsxs("div",{className:"media-item",onClick:()=>u(k),role:"button",tabIndex:0,onKeyDown:T=>T.key==="Enter"&&u(k),children:[k.kind==="video"?c.jsx("video",{src:k.dataUrl,muted:!0,preload:"metadata"}):c.jsx("img",{src:k.dataUrl,alt:k.name,loading:"lazy"}),c.jsx("button",{className:"media-del",onClick:T=>{T.stopPropagation(),j(k)},"aria-label":`删除 ${k.name}`,children:"✕"})]},k.id))})]}),c.jsxs("section",{style:{marginTop:44},children:[c.jsxs("div",{className:"ws-panel-head",children:[c.jsx("span",{className:"ws-panel-title",children:"花园日志"}),c.jsxs("span",{className:"ws-panel-sub",children:[t.length," 条 · 最新在前"]})]}),t.length===0?c.jsxs("div",{className:"empty",children:[c.jsx("div",{className:"empty-icon",children:"🌱"}),c.jsx("div",{className:"empty-title",children:"第一篇日志还没种下"}),c.jsx("div",{children:"上面写点什么，发布即可"})]}):c.jsx("div",{className:"panel",style:{padding:"8px 24px"},children:t.map(k=>c.jsxs("div",{className:"entry-item",children:[c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12},children:[c.jsx("span",{className:"entry-date",children:Nj(k.date)}),c.jsx("button",{className:"todo-del",style:{opacity:1},onClick:()=>E(k),"aria-label":"删除日志",children:"✕"})]}),k.text&&c.jsx("div",{className:"entry-text",children:k.text}),(k.mediaIds||[]).length>0&&c.jsx("div",{className:"entry-media-strip",children:k.mediaIds.map(T=>p[T]?p[T].kind==="video"?c.jsx("video",{className:"entry-thumb",src:p[T].dataUrl,muted:!0,preload:"metadata",style:{cursor:"pointer"},onClick:()=>u(p[T])},T):c.jsx("img",{className:"entry-thumb",src:p[T].dataUrl,alt:p[T].name,style:{cursor:"pointer"},onClick:()=>u(p[T]),loading:"lazy"},T):null)})]},k.id))})]}),c.jsx(Xt,{children:l&&c.jsx(he.div,{className:"modal-backdrop",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:()=>u(null),children:c.jsxs(he.div,{initial:{scale:.94,opacity:0},animate:{scale:1,opacity:1},exit:{scale:.96,opacity:0},transition:{duration:.24},style:{maxWidth:"min(920px, 100%)"},onClick:k=>k.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":l.name,children:[l.kind==="video"?c.jsx("video",{src:l.dataUrl,controls:!0,autoPlay:!0,style:{maxWidth:"100%",maxHeight:"80vh",borderRadius:14,border:"1px solid var(--line-strong)"}}):c.jsx("img",{src:l.dataUrl,alt:l.name,style:{maxWidth:"100%",maxHeight:"80vh",borderRadius:14,border:"1px solid var(--line-strong)",display:"block"}}),c.jsx("div",{style:{textAlign:"center",color:"var(--text-low)",fontSize:"0.8rem",marginTop:10,fontFamily:"var(--font-mono)"},children:l.name})]})})}),g]})}var Wy={exports:{}},_j="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED",Bj=_j,Uj=Bj;function Fy(){}function Gy(){}Gy.resetWarningCache=Fy;var Vj=function(){function e(r,i,s,a,o,l){if(l!==Uj){var u=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw u.name="Invariant Violation",u}}e.isRequired=e;function n(){return e}var t={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:n,element:e,elementType:e,instanceOf:n,node:e,objectOf:n,oneOf:n,oneOfType:n,shape:n,exact:n,checkPropTypes:Gy,resetWarningCache:Fy};return t.PropTypes=t,t};Wy.exports=Vj();var Wj=Wy.exports;const ce=td(Wj);function Gn(e){"@babel/helpers - typeof";return Gn=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},Gn(e)}function Fj(e,n){if(Gn(e)!="object"||!e)return e;var t;if(typeof Symbol<"u"&&(t=e[Symbol.toPrimitive])!==void 0){var r=t.call(e,n);if(Gn(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function Hy(e){var n=Fj(e,"string");return Gn(n)=="symbol"?n:n+""}function Ae(e,n,t){return(n=Hy(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Um(e,n,t,r,i,s,a){try{var o=e[s](a),l=o.value}catch(u){return void t(u)}o.done?n(l):Promise.resolve(l).then(r,i)}function yn(e){return function(){var n=this,t=arguments;return new Promise(function(r,i){var s=e.apply(n,t);function a(l){Um(s,r,i,a,o,"next",l)}function o(l){Um(s,r,i,a,o,"throw",l)}a(void 0)})}}var zy={exports:{}},$y={exports:{}};(function(e){function n(t,r){this.v=t,this.k=r}e.exports=n,e.exports.__esModule=!0,e.exports.default=e.exports})($y);var Jy=$y.exports,qy={exports:{}},Ky={exports:{}};(function(e){function n(t,r,i,s){var a=Object.defineProperty;try{a({},"",{})}catch{a=0}e.exports=n=function(l,u,d,f){function h(m,g){n(l,m,function(y){return this._invoke(m,g,y)})}u?a?a(l,u,{value:d,enumerable:!f,configurable:!f,writable:!f}):l[u]=d:(h("next",0),h("throw",1),h("return",2))},e.exports.__esModule=!0,e.exports.default=e.exports,n(t,r,i,s)}e.exports=n,e.exports.__esModule=!0,e.exports.default=e.exports})(Ky);var Yy=Ky.exports;(function(e){var n=Yy;function t(){/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */var r,i,s=typeof Symbol=="function"?Symbol:{},a=s.iterator||"@@iterator",o=s.toStringTag||"@@toStringTag";function l(v,p,b,x){var S=p&&p.prototype instanceof d?p:d,j=Object.create(S.prototype);return n(j,"_invoke",function(E,C,k){var T,P,R,F=0,z=k||[],G=!1,U={p:0,n:0,v:r,a:Q,f:Q.bind(r,4),d:function(A,L){return T=A,P=0,R=r,U.n=L,u}};function Q(O,A){for(P=O,R=A,i=0;!G&&F&&!L&&i<z.length;i++){var L,B=z[i],K=U.p,ee=B[2];O>3?(L=ee===A)&&(R=B[(P=B[4])?5:(P=3,3)],B[4]=B[5]=r):B[0]<=K&&((L=O<2&&K<B[1])?(P=0,U.v=A,U.n=B[1]):K<ee&&(L=O<3||B[0]>A||A>ee)&&(B[4]=O,B[5]=A,U.n=ee,P=0))}if(L||O>1)return u;throw G=!0,A}return function(O,A,L){if(F>1)throw TypeError("Generator is already running");for(G&&A===1&&Q(A,L),P=A,R=L;(i=P<2?r:R)||!G;){T||(P?P<3?(P>1&&(U.n=-1),Q(P,R)):U.n=R:U.v=R);try{if(F=2,T){if(P||(O="next"),i=T[O]){if(!(i=i.call(T,R)))throw TypeError("iterator result is not an object");if(!i.done)return i;R=i.value,P<2&&(P=0)}else P===1&&(i=T.return)&&i.call(T),P<2&&(R=TypeError("The iterator does not provide a '"+O+"' method"),P=1);T=r}else if((i=(G=U.n<0)?R:E.call(C,U))!==u)break}catch(B){T=r,P=1,R=B}finally{F=1}}return{value:i,done:G}}}(v,b,x),!0),j}var u={};function d(){}function f(){}function h(){}i=Object.getPrototypeOf;var m=[][a]?i(i([][a]())):(n(i={},a,function(){return this}),i),g=h.prototype=d.prototype=Object.create(m);function y(v){return Object.setPrototypeOf?Object.setPrototypeOf(v,h):(v.__proto__=h,n(v,o,"GeneratorFunction")),v.prototype=Object.create(g),v}return f.prototype=h,n(g,"constructor",h),n(h,"constructor",f),f.displayName="GeneratorFunction",n(h,o,"GeneratorFunction"),n(g),n(g,o,"Generator"),n(g,a,function(){return this}),n(g,"toString",function(){return"[object Generator]"}),(e.exports=t=function(){return{w:l,m:y}},e.exports.__esModule=!0,e.exports.default=e.exports)()}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports})(qy);var Qy=qy.exports,Xy={exports:{}},Zy={exports:{}},e2={exports:{}};(function(e){var n=Jy,t=Yy;function r(i,s){function a(l,u,d,f){try{var h=i[l](u),m=h.value;return m instanceof n?s.resolve(m.v).then(function(g){a("next",g,d,f)},function(g){a("throw",g,d,f)}):s.resolve(m).then(function(g){h.value=g,d(h)},function(g){return a("throw",g,d,f)})}catch(g){f(g)}}var o;this.next||(t(r.prototype),t(r.prototype,typeof Symbol=="function"&&Symbol.asyncIterator||"@asyncIterator",function(){return this})),t(this,"_invoke",function(l,u,d){function f(){return new s(function(h,m){a(l,d,h,m)})}return o=o?o.then(f,f):f()},!0)}e.exports=r,e.exports.__esModule=!0,e.exports.default=e.exports})(e2);var n2=e2.exports;(function(e){var n=Qy,t=n2;function r(i,s,a,o,l){return new t(n().w(i,s,a,o),l||Promise)}e.exports=r,e.exports.__esModule=!0,e.exports.default=e.exports})(Zy);var t2=Zy.exports;(function(e){var n=t2;function t(r,i,s,a,o){var l=n(r,i,s,a,o);return l.next().then(function(u){return u.done?u.value:l.next()})}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports})(Xy);var Gj=Xy.exports,r2={exports:{}};(function(e){function n(t){var r=Object(t),i=[];for(var s in r)i.unshift(s);return function a(){for(;i.length;)if((s=i.pop())in r)return a.value=s,a.done=!1,a;return a.done=!0,a}}e.exports=n,e.exports.__esModule=!0,e.exports.default=e.exports})(r2);var Hj=r2.exports,i2={exports:{}},s2={exports:{}};(function(e){function n(t){"@babel/helpers - typeof";return e.exports=n=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},e.exports.__esModule=!0,e.exports.default=e.exports,n(t)}e.exports=n,e.exports.__esModule=!0,e.exports.default=e.exports})(s2);var zj=s2.exports;(function(e){var n=zj.default;function t(r){if(r!=null){var i=r[typeof Symbol=="function"&&Symbol.iterator||"@@iterator"],s=0;if(i)return i.call(r);if(typeof r.next=="function")return r;if(!isNaN(r.length))return{next:function(){return r&&s>=r.length&&(r=void 0),{value:r&&r[s++],done:!r}}}}throw new TypeError(n(r)+" is not iterable")}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports})(i2);var $j=i2.exports;(function(e){var n=Jy,t=Qy,r=Gj,i=t2,s=n2,a=Hj,o=$j;function l(){var u=t(),d=u.m(l),f=(Object.getPrototypeOf?Object.getPrototypeOf(d):d.__proto__).constructor;function h(y){var v=typeof y=="function"&&y.constructor;return!!v&&(v===f||(v.displayName||v.name)==="GeneratorFunction")}var m={throw:1,return:2,break:3,continue:3};function g(y){var v,p;return function(b){v||(v={stop:function(){return p(b.a,2)},catch:function(){return b.v},abrupt:function(S,j){return p(b.a,m[S],j)},delegateYield:function(S,j,E){return v.resultName=j,p(b.d,o(S),E)},finish:function(S){return p(b.f,S)}},p=function(S,j,E){b.p=v.prev,b.n=v.next;try{return S(j,E)}finally{v.next=b.n}}),v.resultName&&(v[v.resultName]=b.v,v.resultName=void 0),v.sent=b.v,v.next=b.n;try{return y.call(this,v)}finally{b.p=v.prev,b.n=v.next}}}return(e.exports=l=function(){return{wrap:function(p,b,x,S){return u.w(g(p),b,x,S&&S.reverse())},isGeneratorFunction:h,mark:u.m,awrap:function(p,b){return new n(p,b)},AsyncIterator:s,async:function(p,b,x,S,j){return(h(b)?i:r)(g(p),b,x,S,j)},keys:a,values:o}},e.exports.__esModule=!0,e.exports.default=e.exports)()}e.exports=l,e.exports.__esModule=!0,e.exports.default=e.exports})(zy);var Jj=zy.exports,Ya=Jj(),qj=Ya;try{regeneratorRuntime=Ya}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=Ya:Function("r","regeneratorRuntime = r")(Ya)}const ue=td(qj);function Kj(e){if(Array.isArray(e))return e}function Yj(e,n){var t=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(t!=null){var r,i,s,a,o=[],l=!0,u=!1;try{if(s=(t=t.call(e)).next,n===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(r=s.call(t)).done)&&(o.push(r.value),o.length!==n);l=!0);}catch(d){u=!0,i=d}finally{try{if(!l&&t.return!=null&&(a=t.return(),Object(a)!==a))return}finally{if(u)throw i}}return o}}function Uu(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}function a2(e,n){if(e){if(typeof e=="string")return Uu(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?Uu(e,n):void 0}}function Qj(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function pl(e,n){return Kj(e)||Yj(e,n)||a2(e,n)||Qj()}function Xj(e){if(Array.isArray(e))return Uu(e)}function Zj(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function e8(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ml(e){return Xj(e)||Zj(e)||a2(e)||e8()}var Ir="data-wujie-id",Ro="data-wujie-script-id",o2="data-wujie-Flag",Vu="data-container-position-flag",Lo="data-container-overflow-flag",Bf="data-loading-flag",Vm="data-wujie-attach-css-flag",Wm="data-wujie-font-style-container",n8="wujie_iframe",Pa="_wujie_all_event",t8="position: fixed; z-index: 2147483647; visibility: hidden; inset: 0px; backface-visibility: hidden;",r8="position: absolute; width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; z-index:1;",i8=`<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="30px" viewBox="0 0 24 30">
<rect x="0" y="13" width="4" height="5" fill="#909090">
  <animate attributeName="height" attributeType="XML" values="5;21;5" begin="0s" dur="0.6s" repeatCount="indefinite"></animate>
  <animate attributeName="y" attributeType="XML" values="13; 5; 13" begin="0s" dur="0.6s" repeatCount="indefinite"></animate>
</rect>
<rect x="10" y="13" width="4" height="5" fill="#909090">
  <animate attributeName="height" attributeType="XML" values="5;21;5" begin="0.15s" dur="0.6s" repeatCount="indefinite"></animate>
  <animate attributeName="y" attributeType="XML" values="13; 5; 13" begin="0.15s" dur="0.6s" repeatCount="indefinite"></animate>
</rect>
<rect x="20" y="13" width="4" height="5" fill="#909090">
  <animate attributeName="height" attributeType="XML" values="5;21;5" begin="0.3s" dur="0.6s" repeatCount="indefinite"></animate>
  <animate attributeName="y" attributeType="XML" values="13; 5; 13" begin="0.3s" dur="0.6s" repeatCount="indefinite"></animate>
</rect>
</svg>`,s8="url参数为空",l2="子应用调用reload无法生效",c2="此报错可以忽略，iframe主动中断主应用代码在子应用运行",a8=c2+"，详见：https://github.com/Tencent/wujie/issues/54",Fm="事件订阅数量为空",o8="window上不存在fetch属性，需要自行polyfill",l8="当前浏览器不支持无界，子应用将采用iframe方式渲染",ns="脚本请求出现错误",yc="样式请求出现错误",Gm="html请求出现错误",Hm="无界组件短时间重复渲染了两次，可能存在性能问题请检查代码",c8="目标Script尚未准备好或已经被移除",u8="不支持document.getElementById()传入特殊字符，请参考document.querySelector文档";function gt(e){return typeof e=="function"}function d8(e){return(e==null?void 0:e.toUpperCase())==="LINK"||(e==null?void 0:e.toUpperCase())==="STYLE"||(e==null?void 0:e.toUpperCase())==="SCRIPT"||(e==null?void 0:e.toUpperCase())==="IFRAME"}var u2=window.Proxy&&window.CustomElementRegistry,f8=typeof document.all=="function"&&typeof document.all>"u",zm=new WeakMap,Oo=function(n){if(zm.has(n))return!0;var t=f8?typeof n=="function"&&typeof n<"u":typeof n=="function";return t&&zm.set(n,t),t},bc=new WeakMap;function d2(e){if(bc.has(e))return bc.get(e);var n=e.name.indexOf("bound ")===0&&!e.hasOwnProperty("prototype");return bc.set(e,n),n}var xc=new WeakMap;function Uf(e){var n=e.prototype&&e.prototype.constructor===e&&Object.getOwnPropertyNames(e.prototype).length>1;if(n)return!0;if(xc.has(e))return xc.get(e);var t=n;if(!t){var r=e.toString(),i=/^function\b\s[A-Z].*/,s=/^class\b/;t=i.test(r)||s.test(r)}return xc.set(e,t),t}var An=new WeakMap;function h8(e,n){Oo(n)&&!d2(n)&&!Uf(n)&&(An.has(e)?An.get(e).has(n)||An.get(e).set(n,n):(An.set(e,new WeakMap),An.get(e).set(n,n)))}function Ji(e,n){var t=e[n];if(An.has(e)&&An.get(e).has(t))return An.get(e).get(t);if(Oo(t)&&!d2(t)&&!Uf(t)){var r=Function.prototype.bind.call(t,e);An.has(e)||An.set(e,new WeakMap),An.get(e).set(t,r);for(var i in t)r[i]=t[i];return t.hasOwnProperty("prototype")&&!r.hasOwnProperty("prototype")&&Object.defineProperty(r,"prototype",{value:t.prototype,enumerable:!1,writable:!0}),r}return t}function f2(e){return window.document.querySelector("iframe[".concat(Ir,'="').concat(e,'"]'))}function gl(e,n){Object.keys(n).forEach(function(t){e.setAttribute(t,n[t])})}function h2(e){if(!e)throw et(s8),new Error;var n=st(e),t=n.protocol+"//"+n.host,r=n.pathname+n.search+n.hash;return r.startsWith("/")||(r="/"+r),{urlElement:n,appHostPath:t,appRoutePath:r}}function st(e){var n=window.document.createElement("a");return n.href=e,n.href=n.href,n}function _i(e){var n=e.search||"";return ml(new URLSearchParams(n).entries()).reduce(function(t,r){return t[r[0]]=r[1],t},{})}function p2(e){var n=_i(st(window.location.href));return Object.keys(n).includes(e)}function Fr(e,n,t){var r=e.Element.prototype.setAttribute;n.prototype.setAttribute=function(u,d){var f=d;u===t&&(f=jt(d,this.baseURI||"",!0)),r.call(this,u,f)};var i=Object.getOwnPropertyDescriptor(n.prototype,t),s=i.enumerable,a=i.configurable,o=i.get,l=i.set;Object.defineProperty(n.prototype,t,{enumerable:s,configurable:a,get:function(){return o.call(this)},set:function(d){l.call(this,jt(d,this.baseURI,!0))}})}function vl(e){var n=e;return n.protocol+"//"+n.host+n.pathname}function jt(e,n,t){try{return e&&(t&&e.startsWith("#")?e:new URL(e,n).href)}catch{return e}}function p8(e,n){var t,r=st(window.location.href),i=_i(r);r=null;var s=i[e]||"",a=(t=s.match(/^{([^}]*)}/))===null||t===void 0?void 0:t[1];return n&&a?s.replace("{".concat(a,"}"),n[a]):s}var Vf=window.requestIdleCallback||function(e){return setTimeout(e,1)};function m2(e){return typeof e=="string"?document.querySelector(e):e}function Ue(e,n){var t;(t=console)===null||t===void 0||t.warn("[wujie warn]: ".concat(e),n)}function et(e,n){var t;(t=console)===null||t===void 0||t.error("[wujie error]: ".concat(e),n)}function Wu(e){var n=e.indexOf(">")+1,t=e.lastIndexOf("<");return e.substring(n,t)}function m8(e){if(Gn(e)==="object")return"/";try{var n=new URL(e,location.href),t=n.origin,r=n.pathname,i=r.split("/");return i.pop(),"".concat(t).concat(i.join("/"),"/")}catch(s){return console.warn(s),""}}function yl(e){return function(n){for(var t=arguments.length,r=new Array(t>1?t-1:0),i=1;i<t;i++)r[i-1]=arguments[i];return e.reduce(function(s,a){return gt(a)?a.apply(void 0,[s].concat(r)):s},n||"")}}function Aa(e){Promise.resolve().then(e)}function bn(e,n){for(var t=arguments.length,r=new Array(t>2?t-2:0),i=2;i<t;i++)r[i-2]=arguments[i];try{e&&e.length>0&&e.map(function(s){return s[n]}).filter(function(s){return gt(s)}).forEach(function(s){return s.apply(void 0,r)})}catch(s){et(s)}}function bl(e){var n;return((n=e.tagName)===null||n===void 0?void 0:n.toUpperCase())==="SCRIPT"}var g8=1;function g2(e,n){if(bl(e)){var t=n||String(g8++);e.setAttribute(Ro,t)}}function v2(e){return bl(e)?e.getAttribute(Ro):null}function y2(e,n){return{name:e.name,el:e.el||(n==null?void 0:n.el),url:e.url||(n==null?void 0:n.url),html:e.html||(n==null?void 0:n.html),exec:e.exec!==void 0?e.exec:n==null?void 0:n.exec,replace:e.replace||(n==null?void 0:n.replace),fetch:e.fetch||(n==null?void 0:n.fetch),props:e.props||(n==null?void 0:n.props),sync:e.sync!==void 0?e.sync:n==null?void 0:n.sync,prefix:e.prefix||(n==null?void 0:n.prefix),loading:e.loading||(n==null?void 0:n.loading),attrs:e.attrs!==void 0?e.attrs:(n==null?void 0:n.attrs)||{},degradeAttrs:e.degradeAttrs!==void 0?e.degradeAttrs:(n==null?void 0:n.degradeAttrs)||{},fiber:e.fiber!==void 0?e.fiber:(n==null?void 0:n.fiber)!==void 0?n==null?void 0:n.fiber:!0,alive:e.alive!==void 0?e.alive:n==null?void 0:n.alive,degrade:e.degrade!==void 0?e.degrade:n==null?void 0:n.degrade,plugins:e.plugins||(n==null?void 0:n.plugins),iframeAddEventListeners:e.iframeAddEventListeners||(n==null?void 0:n.iframeAddEventListeners)||[],iframeOnEvents:e.iframeOnEvents||(n==null?void 0:n.iframeOnEvents)||[],lifecycles:{beforeLoad:e.beforeLoad||(n==null?void 0:n.beforeLoad),beforeMount:e.beforeMount||(n==null?void 0:n.beforeMount),afterMount:e.afterMount||(n==null?void 0:n.afterMount),beforeUnmount:e.beforeUnmount||(n==null?void 0:n.beforeUnmount),afterUnmount:e.afterUnmount||(n==null?void 0:n.afterUnmount),activated:e.activated||(n==null?void 0:n.activated),deactivated:e.deactivated||(n==null?void 0:n.deactivated),loadError:e.loadError||(n==null?void 0:n.loadError)}}}function Ia(e,n,t){var r;typeof window.CustomEvent=="function"?r=new CustomEvent(n,{detail:t}):(r=document.createEvent("CustomEvent"),r.initCustomEvent(n,!0,!1,t)),e.dispatchEvent(r)}function b2(){throw Ue(a8),new Error(c2)}var v8=/(<script[\s\S]*?>)[\s\S]*?<\/script>/gi,y8=/<(script)\s+((?!type=('|")text\/ng-template\3)[^])*?>[^]*?<\/\1>/i,$m=/.*\ssrc=('|")?([^>'"\s]+)/,b8=/.*\stype=('|")?([^>'"\s]+)/,x8=/.*\sentry\s*.*/,S8=/.*\sasync\s*.*/,w8=/.*\sdefer\s*.*/,j8=/.*\snomodule\s*.*/,k8=/.*\stype=('|")?module('|")?\s*.*/,E8=/<(link)\s+[^]*?>/gi,C8=/\srel=('|")?(preload|prefetch|modulepreload)\1/,Jm=/.*\shref=('|")?([^>'"\s]+)/,T8=/.*\sas=('|")?font\1.*/,P8=/<style[^>]*>[\s\S]*?<\/style>/gi,A8=/\s+rel=('|")?stylesheet\1.*/,I8=/.*\shref=('|")?([^>'"\s]+)/,M8=/<!--([\s\S]*?)-->/g,D8=/<link(\s+|\s+[^]+\s+)ignore(\s*|\s+[^]*|=[^]*)>/i,N8=/<style(\s+|\s+[^]+\s+)ignore(\s*|\s+[^]*|=[^]*)>/i,R8=/<script(\s+|\s+[^]+\s+)ignore(\s*|\s+[^]*|=[^]*)>/i,L8=/.*\scrossorigin=?('|")?(use-credentials|anonymous)?('|")?/i;function qm(e){return e.startsWith("//")||e.startsWith("http://")||e.startsWith("https://")}function Km(e,n){return new URL(e,n).toString()}function O8(e){var n=["text/javascript","module","application/javascript","text/ecmascript","application/ecmascript","importmap"];return!e||n.indexOf(e)!==-1}function yr(e){var n=/<[-\w]+\s+([^>]*)>/i,t=n.exec(e);if(!t)return{};for(var r=t[1],i=/([^\s=]+)\s*=\s*(['"])(.*?)\2/g,s={},a;(a=i.exec(r))!==null;){var o=a[1],l=a[3];s[o]=l}return s}function _8(){var e=window.document.createElement("script");return"noModule"in e}var Fu=function(n){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;return"<!-- ".concat(t?"prefetch/preload/modulepreload":""," link ").concat(n," replaced by wujie -->")},x2=function(n){return"<!-- inline-style-".concat(n," replaced by wujie -->")},B8=function(n){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"";return"<!-- ".concat(t," script ").concat(n," replaced by wujie -->")},U8="<!-- inline scripts replaced by wujie -->",Ma=function(n){return"<!-- ignore asset ".concat(n||"file"," replaced by wujie -->")},Ym=function(n,t){return"<!-- ".concat(t?"nomodule":"module"," script ").concat(n," ignored by wujie -->")};function V8(e,n,t){var r=[],i=[],s=null,a=_8(),o=e.replace(M8,"").replace(E8,function(u){var d=!!u.match(A8);if(d){var f=u.match(I8),h=u.match(D8);if(f){var m=f&&f[2],g=m;return m&&!qm(m)&&(g=Km(m,n)),h?Ma(g):(i.push({src:g}),Fu(g))}}var y=u.match(C8)&&u.match(Jm)&&!u.match(T8);if(y){var v=u.match(Jm),p=pl(v,3),b=p[2];return Fu(b,!0)}return u}).replace(P8,function(u){if(N8.test(u))return Ma("style file");var d=Wu(u);return i.push({src:"",content:d}),x2(i.length-1)}).replace(v8,function(u,d){var f=d.match(R8),h=!!d.match(k8),m=d.match(L8),g=(m==null?void 0:m[2])||"",y=a&&!!d.match(j8)||!a&&h,v=d.match(b8),p=v&&v[2];if(!O8(p))return u;if(y8.test(u)&&d.match($m)){var b=d.match(x8),x=d.match($m),S=x&&x[2];if(s&&b)throw new SyntaxError("You should not set multiply entry script!");if(S&&!qm(S)&&(S=Km(S,n)),s=s||b&&S,f)return Ma(S||"js file");if(y)return Ym(S||"js file",a);if(S){var j=!!d.match(S8),E=!!d.match(w8);return r.push(j||E?{async:j,defer:E,src:S,module:h,crossorigin:!!m,crossoriginType:g,attrs:yr(u)}:{src:S,module:h,crossorigin:!!m,crossoriginType:g,attrs:yr(u)}),B8(S,j&&"async"||E&&"defer"||"")}return u}else{if(f)return Ma("js file");if(y)return Ym("js file",a);var C=Wu(u),k=C.split(/[\r\n]+/).every(function(T){return!T.trim()||T.trim().startsWith("//")});return!k&&C&&r.push({src:"",content:C,module:h,crossorigin:!!m,crossoriginType:g,attrs:yr(u)}),U8}}),l={template:o,scripts:r,styles:i,entry:s||r[r.length-1]};return l}function Gu(e){var n=e.plugins,t=e.replace;return function(r){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"",s=arguments.length>2?arguments[2]:void 0;return yl(n.map(function(a){return a.cssLoader}))(t?t(r):r,i,s)}}function W8(e){var n=e.plugins,t=e.replace;return function(r){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"",s=arguments.length>2?arguments[2]:void 0;return yl(n.map(function(a){return a.jsLoader}))(t?t(r):r,i,s)}}function _o(e,n){var t=n.map(function(i){return i[e]}).filter(function(i){return i==null?void 0:i.length}),r=t.reduce(function(i,s){return i.concat(s)},[]);return e==="cssBeforeLoaders"?r.reverse():r}function ct(e,n){return n.map(function(t){return t[e]}).filter(function(t){return t==null?void 0:t.length}).reduce(function(t,r){return t.concat(r)},[])}function ut(e,n){return n.some(function(t){return typeof t=="string"?e===t:t.test(e)})}function F8(e,n,t){var r=n?jt(n,t):t,i=/url\((['"]?)((?:[^()]+|\((?:[^()]+|\([^()]*\))*\))*)(\1)\)/g;return e.replace(i,function(s,a,o,l){var u=/^data:/,d=u.test(o);return d?s:"url(".concat(a).concat(jt(o,r)).concat(l,")")})}var Qm={cssLoader:F8,cssBeforeLoaders:[{content:"html {view-transition-name: none;}"}]};function S2(e){return Array.isArray(e)?[Qm].concat(ml(e)):[Qm]}function Xm(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function ui(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Xm(Object(t),!0).forEach(function(r){Ae(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Xm(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}var G8={},Sc={},wc={};if(!window.fetch)throw et(o8),new Error;var Wf=window.fetch.bind(window);function H8(e){return e}function w2(e,n,t){return Hu.apply(this,arguments)}function Hu(){return Hu=yn(ue.mark(function e(n,t,r){var i,s,a,o;return ue.wrap(function(l){for(;;)switch(l.prev=l.next){case 0:return i=vl(n.proxyLocation),s=yl(n.plugins.map(function(u){return u.cssLoader})),a=r().map(function(u){var d=u.src,f=u.ignore,h=u.contentPromise;return{src:d,ignore:f,contentPromise:h.then(function(m){return s(m,d,i)})}}),l.next=1,z8(t,a);case 1:return o=l.sent,l.abrupt("return",n.replace?n.replace(o):o);case 2:case"end":return l.stop()}},e)})),Hu.apply(this,arguments)}function z8(e,n){return zu.apply(this,arguments)}function zu(){return zu=yn(ue.mark(function e(n,t){var r;return ue.wrap(function(i){for(;;)switch(i.prev=i.next){case 0:return r=n,i.abrupt("return",Promise.all(t.map(function(s,a){return s.contentPromise.then(function(o){s.src?r=r.replace(Fu(s.src),s.ignore?'<link href="'.concat(s.src,'" rel="stylesheet" type="text/css">'):"<style>/* ".concat(s.src," */").concat(o,"</style>")):o&&(r=r.replace(x2(a),"<style>/* inline-style-".concat(a," */").concat(o,"</style>")))})})).then(function(){return r}));case 1:case"end":return i.stop()}},e)})),zu.apply(this,arguments)}var $8=function(n){return n.startsWith("<")},Qa=function(n,t,r,i,s){return t[n]||(t[n]=r(n).then(function(a){if(a.status>=400){if(t[n]=null,i)return et(yc,{src:n,response:a}),s==null||s(n,new Error(yc)),"";throw et(ns,{src:n,response:a}),s==null||s(n,new Error(ns)),new Error(ns)}return a.text()}).catch(function(a){return t[n]=null,i?(et(yc,n),s==null||s(n,a),""):(et(ns,n),s==null||s(n,a),"")}))};function Bo(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:Wf,t=arguments.length>2?arguments[2]:void 0;return e.map(function(r){var i=r.src,s=r.content,a=r.ignore;return s?{src:"",contentPromise:Promise.resolve(s)}:$8(i)?{src:"",contentPromise:Promise.resolve(Wu(i))}:{src:i,ignore:a,contentPromise:a?Promise.resolve(""):Qa(i,G8,n,!0,t)}})}function j2(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:Wf,t=arguments.length>2?arguments[2]:void 0,r=arguments.length>3?arguments[3]:void 0;return e.map(function(i){var s=i.src,a=i.async,o=i.defer,l=i.module,u=i.ignore,d=null;return(a||o)&&s&&!l?d=new Promise(function(f,h){return r?Vf(function(){return Qa(s,Sc,n,!1,t).then(f,h)}):Qa(s,Sc,n,!1,t).then(f,h)}):l&&s||u?d=Promise.resolve(""):s?d=Qa(s,Sc,n,!1,t):d=Promise.resolve(i.content),l&&!a&&(i.defer=!0),ui(ui({},i),{},{contentPromise:d})})}function $u(e){var n,t,r=e.url,i=e.opts,s=e.html,a=(n=i.fetch)!==null&&n!==void 0?n:Wf,o=(t=i.fiber)!==null&&t!==void 0?t:!0,l=i.plugins,u=i.loadError,d=l?yl(l.map(function(p){return p.htmlLoader})):H8,f=ct("jsExcludes",l),h=ct("cssExcludes",l),m=ct("jsIgnores",l),g=ct("cssIgnores",l),y=m8,v=function(b,x,S){return(x?Promise.resolve(x):a(b).then(function(j){return j.status>=400?(et(Gm,{url:b,response:j}),u==null||u(b,new Error(Gm)),""):j.text()}).catch(function(j){return wc[b]=null,u==null||u(b,j),Promise.reject(j)})).then(function(j){var E=y(b),C=V8(S(j),E),k=C.template,T=C.scripts,P=C.styles;return{template:k,assetPublicPath:E,getExternalScripts:function(){return j2(T.filter(function(F){return!F.src||!ut(F.src,f)}).map(function(F){return ui(ui({},F),{},{ignore:F.src&&ut(F.src,m)})}),a,u,o)},getExternalStyleSheets:function(){return Bo(P.filter(function(F){return!F.src||!ut(F.src,h)}).map(function(F){return ui(ui({},F),{},{ignore:F.src&&ut(F.src,g)})}),a,u)}}})};return i!=null&&i.plugins.some(function(p){return p.htmlLoader})?v(r,s,d):wc[r]||(wc[r]=v(r,s,d))}function J8(e){try{var n,t,r=Y8(e);if(!r)return console.warn("[wujie] Cannot find iframe for app ".concat(e)),window;var i=r.contentWindow;if(!i)return console.warn("[wujie] Cannot get contentWindow for app ".concat(e)),window;var s=(n=i.__WUJIE)!==null&&n!==void 0&&n.degrade?i:(t=i.__WUJIE)===null||t===void 0?void 0:t.proxy;return K8(s)}catch(a){return console.warn("[wujie] Failed to get wujie window:",a),window}}var q8={event:!0};function K8(e){return new Proxy(e,{get:function(t,r){return r===Symbol.unscopables?q8:Reflect.get(t,r)},has:function(t,r){return Reflect.has(t,r)}})}function Y8(e){for(var n='iframe[name="'.concat(e,'"]'),t=window,r=0;r<10;r++){try{var i,s=(i=t.document)===null||i===void 0?void 0:i.querySelector(n);if(s)return s}catch{break}if(!t.parent||t.parent===t)break;t=t.parent}return null}function Q8(){typeof window<"u"&&!window.__getWujieWindow__&&(window.__getWujieWindow__=J8)}function xl(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function X8(e,n){for(var t=0;t<n.length;t++){var r=n[t];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,Hy(r.key),r)}}function Sl(e,n,t){return n&&X8(e.prototype,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function Z8(e,n){if(e==null)return{};var t={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(n.indexOf(r)!==-1)continue;t[r]=e[r]}return t}function e7(e,n){if(e==null)return{};var t,r,i=Z8(e,n);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(r=0;r<s.length;r++)t=s[r],n.indexOf(t)===-1&&{}.propertyIsEnumerable.call(e,t)&&(i[t]=e[t])}return i}function n7(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function t7(e,n){if(n&&(Gn(n)=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return n7(e)}function Hs(e){return Hs=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},Hs(e)}function zs(e,n){return zs=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,r){return t.__proto__=r,t},zs(e,n)}function r7(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&zs(e,n)}function i7(e){try{return Function.toString.call(e).indexOf("[native code]")!==-1}catch{return typeof e=="function"}}function k2(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(k2=function(){return!!e})()}function s7(e,n,t){if(k2())return Reflect.construct.apply(null,arguments);var r=[null];r.push.apply(r,n);var i=new(e.bind.apply(e,r));return t&&zs(i,t.prototype),i}function Ju(e){var n=typeof Map=="function"?new Map:void 0;return Ju=function(r){if(r===null||!i7(r))return r;if(typeof r!="function")throw new TypeError("Super expression must either be null or a function");if(n!==void 0){if(n.has(r))return n.get(r);n.set(r,i)}function i(){return s7(r,arguments,Hs(this).constructor)}return i.prototype=Object.create(r.prototype,{constructor:{value:i,enumerable:!1,writable:!0,configurable:!0}}),zs(i,r)},Ju(e)}function Zm(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function Pi(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?Zm(Object(t),!0).forEach(function(r){Ae(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):Zm(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}var Rn=function(e){if((e=window.__WUJIE_INJECT)!==null&&e!==void 0&&e.idToSandboxMap)return window.__WUJIE_INJECT.idToSandboxMap;var n=window.__POWERED_BY_WUJIE__?window.__WUJIE.inject.idToSandboxMap:new Map;return window.__WUJIE_INJECT=Pi(Pi({},window.__WUJIE_INJECT),{},{idToSandboxMap:n}),n}();function Jn(e){var n;return((n=Rn.get(e))===null||n===void 0?void 0:n.wujie)||null}function E2(e){var n;return((n=Rn.get(e))===null||n===void 0?void 0:n.options)||null}function a7(e,n){var t=Rn.get(e);t?Rn.set(e,Pi(Pi({},t),{},{wujie:n})):Rn.set(e,{wujie:n})}function o7(e){var n=Rn.get(e);n!=null&&n.options?Rn.set(e,{options:n.options}):Rn.delete(e)}function l7(e,n){var t=Rn.get(e);t?Rn.set(e,Pi(Pi({},t),{},{options:n})):Rn.set(e,{options:n})}var Ne={modifyLocalProperties:["createElement","createTextNode","documentURI","URL","getElementsByTagName","getElementById"],modifyProperties:["createElement","createTextNode","documentURI","URL","getElementsByTagName","getElementsByClassName","getElementsByName","getElementById","querySelector","querySelectorAll","documentElement","scrollingElement","forms","images","links"],shadowProperties:["activeElement","childElementCount","children","firstElementChild","firstChild","fullscreenElement","lastElementChild","pictureInPictureElement","pointerLockElement","styleSheets"],shadowMethods:["append","contains","getSelection","elementFromPoint","elementsFromPoint","getAnimations","replaceChildren"],documentProperties:["characterSet","compatMode","contentType","designMode","dir","doctype","embeds","fullscreenEnabled","hidden","implementation","lastModified","pictureInPictureEnabled","plugins","readyState","referrer","visibilityState","fonts"],documentMethods:["execCommand","caretPositionFromPoint","createRange","exitFullscreen","exitPictureInPicture","getElementsByTagNameNS","hasFocus","prepend"],documentEvents:["onpointerlockchange","onpointerlockerror","onbeforecopy","onbeforecut","onbeforepaste","onfreeze","onresume","onsearch","onfullscreenchange","onfullscreenerror","onsecuritypolicyviolation","onvisibilitychange"],ownerProperties:["head","body"]},e0=["DOMContentLoaded","readystatechange"],c7=["onreadystatechange"],n0=["fullscreenchange","fullscreenerror","selectionchange","visibilitychange","wheel","keydown","keypress","keyup"],t0=["gotpointercapture","lostpointercapture"],r0=["hashchange","popstate","DOMContentLoaded","load","beforeunload","unload","message","error","unhandledrejection"],u7=["onload","onbeforeunload","onunload","onerror","onunhandledrejection"],d7={IMG:"src",A:"href",SOURCE:"src"},f7=["getComputedStyle","visualViewport","matchMedia","DOMParser"],h7=[/animationFrame$/i,/resizeObserver$|mutationObserver$|intersectionObserver$/i,/height$|width$|left$/i,/^screen/i,/CSSStyleSheet$/i,/X$|Y$/],C2=HTMLElement.prototype.appendChild,T2=HTMLElement.prototype.removeChild,i0=HTMLElement.prototype.contains,p7=HTMLHeadElement.prototype.insertBefore,m7=HTMLBodyElement.prototype.insertBefore,s0=HTMLStyleElement.prototype.insertAdjacentElement,Ff=Node.prototype.addEventListener,wl=Node.prototype.removeEventListener,a0=window.addEventListener,o0=window.removeEventListener,Mr=Node.prototype.appendChild,Kt=window.__POWERED_BY_WUJIE__?window.__WUJIE_RAW_DOCUMENT_QUERY_SELECTOR__:Document.prototype.querySelector;function l0(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function Gr(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?l0(Object(t),!0).forEach(function(r){Ae(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):l0(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function g7(e,n){return Object.defineProperties(e,{srcElement:{get:n},target:{get:n}}),e}function ts(e,n){var t=new CustomEvent(n),r=g7(t,function(){return e});gt(e["on".concat(n)])?e["on".concat(n)](r):e.dispatchEvent(r)}function dr(e,n){if(!(!e.innerHTML||n.degrade)){var t=function(){var i=L2([e.sheet]),s=pl(i,2),a=s[0],o=s[1];if(a&&n.shadowRoot.head.appendChild(a),o){var l;(l=n.inject.fontStyleSheetContainer)===null||l===void 0||l.appendChild(o),o.setAttribute(Ir,n.id),n.fontStyleSheetElements.push(o)}e._patcher=void 0};e._patcher&&clearTimeout(e._patcher),e._patcher=setTimeout(t,50)}}function P2(e,n,t,r){var i;if(e._hasPatchStyle)return;var s=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML"),a=Object.getOwnPropertyDescriptor(HTMLElement.prototype,"innerText"),o=Object.getOwnPropertyDescriptor(Node.prototype,"textContent"),l=(i=e.sheet)===null||i===void 0?void 0:i.insertRule;function u(){l&&(e.sheet.insertRule=function(d,f){return s?e.innerHTML+=d:e.innerText+=d,l.call(e.sheet,d,f)})}u(),s&&Object.defineProperties(e,{innerHTML:{get:function(){return s.get.call(e)},set:function(f){var h=this;s.set.call(e,n(f,"",r)),Aa(function(){return dr(h,t)})}}}),Object.defineProperties(e,{innerText:{get:function(){return a.get.call(e)},set:function(f){var h=this;a.set.call(e,n(f,"",r)),Aa(function(){return dr(h,t)})}},textContent:{get:function(){return o.get.call(e)},set:function(f){var h=this;o.set.call(e,n(f,"",r)),Aa(function(){return dr(h,t)})}},appendChild:{value:function(f){var h=this;if(Aa(function(){return dr(h,t)}),f.nodeType===Node.TEXT_NODE){var m=Mr.call(e,e.ownerDocument.createTextNode(n(f.textContent,"",r)));return u(),m}else return Mr(f)}},insertAdjacentElement:{value:function(f,h){if(h.nodeName==="STYLE"){var m=h,g=m.innerHTML;g&&(m.innerHTML=n(g,"",r));var y=s0.call(this,f,h);return t.styleSheetElements.push(m),P2(m,n,t,r),dr(m,t),y}else return s0.call(this,f,h)}},_hasPatchStyle:{get:function(){return!0}}})}var v7=5e3;function y7(e){var n=e.element,t=e.wujieId,r=e.iframeWindow,i=e.loadStyleSheet,s=r.MutationObserver;if(typeof s!="function")return;var a=!1,o=null,l=new s(function(){var f;if(!a){var h=(f=n)===null||f===void 0?void 0:f.getAttribute("href");if(h){var m=n.href||h,g=n;u(function(){return g&&i(m,g)})}}});function u(f){if(!a){a=!0,o!==null&&(clearTimeout(o),o=null);try{l.disconnect()}catch{}var h=Jn(t),m=h==null?void 0:h.deferredStyleObservers;if(Array.isArray(m)){var g=m.indexOf(l);g!==-1&&m.splice(g,1)}h&&(f==null||f()),n=null}}var d=Jn(t);!d||!Array.isArray(d.deferredStyleObservers)||(d.deferredStyleObservers.push(l),l.observe(n,{attributes:!0,attributeFilter:["href"]}),o=setTimeout(function(){var f=n;u(),f&&ts(f,"error")},v7))}var c0=Promise.resolve();function Da(e){return function(t,r){var i=this,s=t,a=e.rawDOMAppendOrInsertBefore,o=e.wujieId,l=Jn(o),u=l.styleSheetElements,d=l.replace,f=l.fetch,h=l.plugins,m=l.iframe,g=l.lifecycles,y=l.proxyLocation,v=l.fiber;if(!d8(s.tagName)||!o){var p=a.call(this,s,r);return vt(s,m.contentWindow),bn(h,"appendOrInsertElementHook",s,m.contentWindow),p}var b=m.contentDocument,x=vl(y);if(s.tagName){var S;switch((S=s.tagName)===null||S===void 0?void 0:S.toUpperCase()){case"LINK":{var j=s,E=j.href,C=j.rel,k=j.type,T=C==="stylesheet"||k==="text/css"||E.endsWith(".css");if(!T){var P=a.call(this,s,r);return bn(h,"appendOrInsertElementHook",s,m.contentWindow),P}var R=function(M,I){var $=I.getAttribute("href"),V=$?jt($,y.href):M,Y=ut(V,ct("cssExcludes",h));if(!(!V||Y)){var H=yr(I.outerHTML),ne=b.createElement("style");gl(ne,H),ne.setAttribute("data-wujie-css-href",V),a.call(i,ne,r),Bo([{src:V,ignore:ut(V,ct("cssIgnores",h))}],f,g.loadError).forEach(function(J){var He=J.src,Ze=J.ignore,ae=J.contentPromise;return ae.then(function(Z){if(Ze&&He){var le;(le=ne.parentNode)===null||le===void 0||le.removeChild(ne),a.call(i,I,r)}else{var je=Gu({plugins:h,replace:d});ne.innerHTML=je(Z,He,x),u.push(ne),dr(ne,l),ts(I,"load")}s===I&&(s=null)},function(){ts(I,"error"),s===I&&(s=null)})})}};E?ut(E,ct("cssExcludes",h))||R(E,s):y7({element:s,wujieId:o,iframeWindow:m.contentWindow,loadStyleSheet:R});var F=b.createComment("dynamic link ".concat(E," replaced by wujie"));return a.call(this,F,r)}case"STYLE":{var z=t;u.push(z);var G=z.innerHTML,U=Gu({plugins:h,replace:d});G&&(z.innerHTML=U(G,"",x));var Q=a.call(this,s,r);return P2(z,U,l,x),dr(z,l),bn(h,"appendOrInsertElementHook",s,m.contentWindow),Q}case"SCRIPT":{g2(s);var O=s,A=O.src,L=O.text,B=O.type,K=O.crossOrigin;if(A&&!ut(A,ct("jsExcludes",h))){var ee=function(M){if(l.iframe===null)return Ue(Hm);var I=function(){ts(s,"load"),s=null};Vn(Gr(Gr({},M),{},{onload:I}),l.iframe.contentWindow,s)},re={src:A,module:B==="module",crossorigin:K!==null,crossoriginType:K||"",ignore:ut(A,ct("jsIgnores",h)),attrs:yr(s.outerHTML)};j2([re],f,g.loadError,v).forEach(function(X){c0=c0.then(function(){return X.contentPromise.then(function(M){var I;if(l.execQueue===null)return Ue(Hm);var $=(I=l.execQueue)===null||I===void 0?void 0:I.length;l.execQueue.push(function(){return v?l.requestIdleCallback(function(){ee(Gr(Gr({},X),{},{content:M}))}):ee(Gr(Gr({},X),{},{content:M}))}),$||l.execQueue.shift()()},function(){ts(s,"error"),s=null})})})}else{var Le,pn=(Le=l.execQueue)===null||Le===void 0?void 0:Le.length;l.execQueue.push(function(){return v?l.requestIdleCallback(function(){Vn({src:null,content:L,attrs:yr(s.outerHTML)},l.iframe.contentWindow,s)}):Vn({src:null,content:L,attrs:yr(s.outerHTML)},l.iframe.contentWindow,s)}),pn||l.execQueue.shift()()}var D=b.createComment("dynamic script ".concat(A," replaced by wujie"));return a.call(this,D,r)}case"IFRAME":{if(s.getAttribute(o2)==="")return Mr.call(Kt.call(this.ownerDocument,"html"),s);var _=a.call(this,s,r);return bn(h,"appendOrInsertElementHook",s,m.contentWindow),_}}}}}function A2(e,n){var t=v2(e),r=Jn(n),i=r.iframe,s=i.contentWindow.__WUJIE_RAW_DOCUMENT_HEAD__.querySelector("script[".concat(Ro,"='").concat(t,"']"));return s===null&&Ue(c8,"<script ".concat(Ro,"='").concat(t,"'/>")),{targetScript:s,iframe:i}}function u0(e){return function(t){var r=t,i=e.rawElementContains,s=e.wujieId;if(r&&bl(r)){var a=A2(r,s),o=a.targetScript;return o!==null}return i(r)}}function b7(e){return function(t){var r=t,i=e.rawElementRemoveChild,s=e.wujieId;if(r&&bl(r)){var a=A2(r,s),o=a.targetScript,l=a.iframe;return o!==null?l.contentWindow.__WUJIE_RAW_DOCUMENT_HEAD__.removeChild(o):null}return i(r)}}function d0(e){var n=new Map;e._cacheListeners=n,e.addEventListener=function(t,r,i){var s=n.get(t)||[];return n.set(t,[].concat(ml(s),[r])),Ff.call(e,t,r,i)},e.removeEventListener=function(t,r,i){var s=n.get(t),a=s==null?void 0:s.indexOf(r);return s!=null&&s.length&&a!==-1&&s.splice(a,1),wl.call(e,t,r,i)}}function f0(e){var n=e._cacheListeners;ml(n.entries()).forEach(function(t){var r=pl(t,2),i=r[0],s=r[1];s.forEach(function(a){return wl.call(e,i,a)})})}function I2(e,n,t){t||(d0(e.head),d0(e.body)),e.head.appendChild=Da({rawDOMAppendOrInsertBefore:Mr,wujieId:n}),e.head.insertBefore=Da({rawDOMAppendOrInsertBefore:p7,wujieId:n}),e.head.removeChild=b7({rawElementRemoveChild:T2.bind(e.head),wujieId:n}),e.head.contains=u0({rawElementContains:i0.bind(e.head),wujieId:n}),e.contains=u0({rawElementContains:i0.bind(e),wujieId:n}),e.body.appendChild=Da({rawDOMAppendOrInsertBefore:Mr,wujieId:n}),e.body.insertBefore=Da({rawDOMAppendOrInsertBefore:m7,wujieId:n})}function h0(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function p0(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?h0(Object(t),!0).forEach(function(r){Ae(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):h0(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function x7(e,n,t){return n=Hs(n),t7(e,M2()?Reflect.construct(n,t||[],Hs(e).constructor):n.apply(e,t))}function M2(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(M2=function(){return!!e})()}var S7={":root":":host"};function w7(e){var n;if(e){var t=(n=e.iframe)===null||n===void 0?void 0:n.contentWindow,r=!e.alive&&!gt(t==null?void 0:t.__WUJIE_MOUNT);r?e.destroy().catch(function(i){return Ue("destroy error: ".concat(i))}):e.unmount().catch(function(i){return Ue("unmount error: ".concat(i))})}}function j7(){var e=window.customElements;if(e&&!(e!=null&&e.get("wujie-app"))){var n=function(t){function r(){return xl(this,r),x7(this,r,arguments)}return r7(r,t),Sl(r,[{key:"connectedCallback",value:function(){if(!this.shadowRoot){var s=this.attachShadow({mode:"open"}),a=Jn(this.getAttribute(Ir));vt(s,a.iframe.contentWindow),a.shadowRoot=s}}},{key:"disconnectedCallback",value:function(){var s=Jn(this.getAttribute(Ir));w7(s)}}])}(Ju(HTMLElement));e==null||e.define("wujie-app",n)}}function k7(e){var n=window.document.createElement("wujie-app");return n.setAttribute(Ir,e),n.classList.add(n8),n}function Dr(e,n){var t=m2(n);return t&&!t.contains(e)&&(t.querySelector("div[".concat(Bf,"]"))||fr(t),e&&C2.call(t,e)),t}function D2(e,n){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=T7(e,t),i=Dr(r,n),s=r.contentWindow.document;return s.open(),s.write("<!DOCTYPE html><html><head></head><body></body></html>"),s.close(),{iframe:r,container:i}}function N2(e,n){return qu.apply(this,arguments)}function qu(){return qu=yn(ue.mark(function e(n,t){var r,i,s,a,o,l,u,d;return ue.wrap(function(f){for(;;)switch(f.prev=f.next){case 0:return r=n.iframe.contentDocument,i=n.plugins,s=n.replace,a=n.proxyLocation,o=Gu({plugins:i,replace:s}),l=_o("cssBeforeLoaders",i),u=_o("cssAfterLoaders",i),d=vl(a),f.next=1,Promise.all([Promise.all(Bo(l,n.fetch,n.lifecycles.loadError).map(function(h){var m=h.src,g=h.contentPromise;return g.then(function(y){return{src:m,content:y}})})).then(function(h){h.forEach(function(m){var g=m.src,y=m.content;if(y){var v=r.createElement("style");v.setAttribute("type","text/css"),v.appendChild(r.createTextNode(y&&o(y,g,d)));var p=t.querySelector("head"),b=t.querySelector("body");t.insertBefore(v,p||b||t.firstChild)}})}),Promise.all(Bo(u,n.fetch,n.lifecycles.loadError).map(function(h){var m=h.src,g=h.contentPromise;return g.then(function(y){return{src:m,content:y}})})).then(function(h){h.forEach(function(m){var g=m.src,y=m.content;if(y){var v=r.createElement("style");v.setAttribute("type","text/css"),v.appendChild(r.createTextNode(y&&o(y,g,d))),t.appendChild(v)}})})]).then(function(){return t},function(){return t});case 1:return f.abrupt("return",f.sent);case 2:case"end":return f.stop()}},e)})),qu.apply(this,arguments)}function E7(e,n,t){var r=e.querySelector("head"),i=e.querySelector("body");if(r){for(;r.firstChild;)Mr.call(n,r.firstChild.cloneNode(!0)),r.removeChild(r.firstChild);r.parentNode.replaceChild(n,r)}if(i){for(;i.firstChild;)Mr.call(t,i.firstChild.cloneNode(!0)),i.removeChild(i.firstChild);i.parentNode.replaceChild(t,i)}return e}function R2(e,n){var t=e.__WUJIE,r=t.head,i=t.body,s=t.alive,a=t.execFlag,o=e.document,l=new DOMParser,u=l.parseFromString(n,"text/html"),d=u.documentElement,f=d.attributes,h=o.createElement("html");h.innerHTML=n;for(var m=0;m<f.length;m++)h.setAttribute(f[m].name,f[m].value);!s&&a?h=E7(h,r,i):(t.head=h.querySelector("head"),t.body=h.querySelector("body"));for(var g=o.createTreeWalker(h,NodeFilter.SHOW_ELEMENT,null,!1),y=g.currentNode;y;){vt(y,e);var v=d7[y.tagName],p=y[v];v&&y.setAttribute(v,jt(p,y.baseURI||"")),y=g.nextNode()}if(!h.querySelector("head")){var b=o.createElement("head");h.appendChild(b)}if(!h.querySelector("body")){var x=o.createElement("body");h.appendChild(x)}return h}function C7(e,n,t){return Ku.apply(this,arguments)}function Ku(){return Ku=yn(ue.mark(function e(n,t,r){var i,s,a,o;return ue.wrap(function(l){for(;;)switch(l.prev=l.next){case 0:return i=R2(t,r),l.next=1,N2(t.__WUJIE,i);case 1:s=l.sent,n.appendChild(s),a=document.createElement("div"),a.setAttribute("style",t8),s.insertBefore(a,s.firstChild),n.head=n.querySelector("head"),n.body=n.querySelector("body"),o=n.firstElementChild,Object.defineProperties(o,{parentNode:{enumerable:!0,configurable:!0,get:function(){return t.document}},getBoundingClientRect:{enumerable:!0,configurable:!0,value:function(){return t.__WUJIE_RAW_DOCUMENT_QUERY_SELECTOR__.call(t.document,"html").getBoundingClientRect()}}}),I2(n,t.__WUJIE.id,!1);case 2:case"end":return l.stop()}},e)})),Ku.apply(this,arguments)}function T7(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=document.createElement("iframe"),r="height:100%;width:100%";return gl(t,p0(p0({},n),{},Ae({style:[r,n.style].join(";")},Ir,e))),t}function m0(e,n,t){return Yu.apply(this,arguments)}function Yu(){return Yu=yn(ue.mark(function e(n,t,r){var i,s,a;return ue.wrap(function(o){for(;;)switch(o.prev=o.next){case 0:return i=R2(t,r),o.next=1,N2(t.__WUJIE,i);case 1:s=o.sent,n.replaceChild(s,n.documentElement),Object.defineProperty(n.documentElement,"parentNode",{enumerable:!0,configurable:!0,get:function(){return t.document}}),a=n.defaultView,a&&(_2(a,t.__WUJIE.url,""),a.__getWujieWindow__=window.__getWujieWindow__),I2(n,t.__WUJIE.id,!0);case 2:case"end":return o.stop()}},e)})),Yu.apply(this,arguments)}function fr(e){for(;e!=null&&e.firstChild;)T2.call(e,e.firstChild)}function P7(e,n){var t=m2(e);fr(t);var r=null;try{r=window.getComputedStyle(t)}catch{return}r.position==="static"?(t.setAttribute(Vu,r.position),t.setAttribute(Lo,r.overflow==="visible"?"":r.overflow),t.style.setProperty("position","relative"),t.style.setProperty("overflow","hidden")):["relative","sticky"].includes(r.position)&&(t.setAttribute(Lo,r.overflow==="visible"?"":r.overflow),t.style.setProperty("overflow","hidden"));var i=document.createElement("div");i.setAttribute(Bf,""),i.setAttribute("style",r8),n?i.appendChild(n):i.innerHTML=i8,t.appendChild(i)}function g0(e){var n=e.getAttribute(Vu),t=e.getAttribute(Lo);n&&e.style.removeProperty("position"),t!==null&&(t?e.style.setProperty("overflow",t):e.style.removeProperty("overflow")),e.removeAttribute(Vu),e.removeAttribute(Lo);var r=e.querySelector("div[".concat(Bf,"]"));r&&e.removeChild(r)}function L2(e){for(var n=[],t=[],r=/:root/g,i=0;i<e.length;i++)for(var s,a,o=(s=(a=e[i])===null||a===void 0?void 0:a.cssRules)!==null&&s!==void 0?s:[],l=0;l<o.length;l++){var u=o[l].cssText;r.test(u)&&n.push(u.replace(r,function(h){return S7[h]})),o[l].type===CSSRule.FONT_FACE_RULE&&t.push(u)}var d=null,f=null;return n.length&&(d=window.document.createElement("style"),d.innerHTML=n.join("")),t.length&&(f=window.document.createElement("style"),f.innerHTML=t.join("")),[d,f]}function Ai(e){var n=e.__WUJIE,t=n.sync,r=n.id,i=n.prefix,s=st(window.location.href),a=_i(s);if(!t&&!a[r])return s=null;var o=e.location.pathname+e.location.search+e.location.hash,l="";i&&Object.keys(i).forEach(function(d){var f=i[d];o.startsWith(f)&&(!l||f.length>i[l].length)&&(l=d)}),t?a[r]=l?o.replace(i[l],"{".concat(l,"}")):o:delete a[r];var u="?"+Object.keys(a).map(function(d){return d+"="+window.encodeURIComponent(a[d])}).join("&");s.search=u,s.href!==window.location.href&&window.history.replaceState(null,"",s.href),s=null}function A7(e){var n=e.location,t=n.pathname,r=n.search,i=n.hash,s=e.__WUJIE,a=s.id,o=s.url,l=s.sync,u=s.execFlag,d=s.prefix,f=s.inject,h=l&&!u?p8(a,d):o,m=(/^http/.test(h)?null:h)||o,g=h2(m),y=g.appRoutePath,v=t+r+i;v!==y&&e.history.replaceState(null,"",f.mainHostPath+y)}function I7(){var e=st(window.location.href),n=_i(e);Object.keys(n).forEach(function(r){var i=Jn(r);i&&i.execFlag&&i.sync&&!i.hrefFlag&&!i.activeFlag&&delete n[r]});var t="?"+Object.keys(n).map(function(r){return r+"="+window.encodeURIComponent(n[r])}).join("&");e.search=t,e.href!==window.location.href&&window.history.replaceState(null,"",e.href),e=null}function M7(e,n){var t=st(window.location.href),r=_i(t);r[e]=n;var i="?"+Object.keys(r).map(function(s){return s+"="+window.encodeURIComponent(r[s])}).join("&");t.search=i,window.history.pushState(null,"",t.href),t=null}function D7(){window.addEventListener("popstate",function(){var e=st(window.location.href),n=_i(e);e=null,Object.keys(n).map(function(t){return Jn(t)}).filter(function(t){return t}).forEach(function(t){var r=n[t.id],i=Kt.call(t.iframe.contentDocument,"body");if(/http/.test(r))t.degrade?(Dr(t.document.documentElement,i),Vo(window.decodeURIComponent(r),f2(t.id).parentElement,t.degradeAttrs)):Vo(window.decodeURIComponent(r),t.shadowRoot.host.parentElement,t.degradeAttrs),t.hrefFlag=!0;else if(t.hrefFlag){if(t.degrade){var s=D2(t.id,t.el,t.degradeAttrs),a=s.iframe;O2(a.contentWindow,t.iframe.contentWindow),a.contentWindow.onunload=function(){t.unmount()},a.contentDocument.appendChild(i.firstElementChild),t.document=a.contentDocument}else Dr(t.shadowRoot.host,t.el);t.hrefFlag=!1}})})}var N7=["src"];function v0(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function Uo(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?v0(Object(t),!0).forEach(function(r){Ae(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):v0(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}var R7=new Set(["ClipboardEvent","CSSStyleDeclaration","DataTransfer","DOMImplementation","DOMMatrix","DOMMatrixReadOnly","DOMParser","DOMPoint","DOMPointReadOnly","DOMQuad","DOMRect","DOMRectList","DOMRectReadOnly","DOMStringList","DOMStringMap","DOMTokenList","HTMLCollection","MediaList","NamedNodeMap","Range","Selection","StyleSheet","StyleSheetList","TextDecoder","TextEncoder","TimeRanges"]);function L7(e){e.__WUJIE_EVENTLISTENER__=e.__WUJIE_EVENTLISTENER__||new Set,e.addEventListener=function(t,r,i){if(bn(e.__WUJIE.plugins,"windowAddEventListenerHook",e,t,r,i),e.__WUJIE_EVENTLISTENER__.add({type:t,listener:r,options:i}),r0.concat(e.__WUJIE.iframeAddEventListeners).includes(t)||Gn(i)==="object"&&i.targetWindow){var s=Gn(i)==="object"&&i.targetWindow?i==null?void 0:i.targetWindow:e;return a0.call(s,t,r,i)}a0.call(window.__WUJIE_RAW_WINDOW__||window,t,r,i)},e.removeEventListener=function(t,r,i){if(bn(e.__WUJIE.plugins,"windowRemoveEventListenerHook",e,t,r,i),e.__WUJIE_EVENTLISTENER__.forEach(function(a){a.listener===r&&a.type===t&&i==a.options&&e.__WUJIE_EVENTLISTENER__.delete(a)}),r0.concat(e.__WUJIE.iframeAddEventListeners).includes(t)||Gn(i)==="object"&&i.targetWindow){var s=Gn(i)==="object"&&i.targetWindow?i==null?void 0:i.targetWindow:e;return o0.call(s,t,r,i)}o0.call(window.__WUJIE_RAW_WINDOW__||window,t,r,i)}}function y0(e,n,t){e.__WUJIE=n,e.__WUJIE_PUBLIC_PATH__=t+"/",e.$wujie=n.provide,e.__WUJIE_RAW_WINDOW__=e}function O7(e,n,t){var r=e.history,i=r.pushState,s=r.replaceState;r.pushState=function(a,o,l){var u=t+e.location.pathname+e.location.search+e.location.hash,d=jt(l==null?void 0:l.replace(n,""),u),f=l===void 0;i.call(r,a,o,f?void 0:d),!f&&(b0(e,n,t),Ai(e))},r.replaceState=function(a,o,l){var u=t+e.location.pathname+e.location.search+e.location.hash,d=jt(l==null?void 0:l.replace(n,""),u),f=l===void 0;s.call(r,a,o,f?void 0:d),!f&&(b0(e,n,t),Ai(e))}}function b0(e,n,t){var r,i=new URL((r=e.location.href)===null||r===void 0?void 0:r.replace(t,""),n),s=Kt.call(e.document,"base");s&&s.setAttribute("href",n+i.pathname)}function _7(e){function n(r){var i=e[r];try{return typeof i=="function"&&!Uf(i)?e[r]=window[r].bind(window):e[r]=window[r],!0}catch(s){return Ue(s.message),!1}}Object.getOwnPropertyNames(e).forEach(function(r){if(r==="getSelection"){Object.defineProperty(e,r,{get:function(){var s=e.__WUJIE;return s!=null&&s.degrade&&s.document?s.document.getSelection.bind(s.document):e.document[r]}});return}if(f7.includes(r)){n(r);return}h7.some(function(i){return i.test(r)&&r in e.parent?n(r):!1})});var t=Object.getOwnPropertyNames(window).filter(function(r){return/^on/.test(r)}).filter(function(r){return!u7.concat(e.__WUJIE.iframeOnEvents).includes(r)});t.forEach(function(r){var i=Object.getOwnPropertyDescriptor(e,r)||{enumerable:!0,writable:!0};try{Object.defineProperty(e,r,{enumerable:i.enumerable,configurable:!0,get:function(){return window[r]},set:i.writable||i.set?function(s){var a,o=(a=e.__WUJIE)===null||a===void 0?void 0:a.eventCleanupTracker;o==null||o.trackWindowOnEvent(r,window[r],Object.prototype.hasOwnProperty.call(window,r)),window[r]=typeof s=="function"?s.bind(e):s}:void 0})}catch(s){Ue(s.message)}}),e.__WUJIE.degrade?bn(e.__WUJIE.plugins,"windowPropertyOverride",e):Qu(e)}function B7(e,n,t){var r=n.prototype;return r?n===t.EventTarget||n===t.Event||r instanceof t.EventTarget||r instanceof t.Event||/^(HTML|SVG|MathML).+Element$/.test(e)?!0:R7.has(e):!1}function Qu(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:window,t=Function.prototype[Symbol.hasInstance];Object.getOwnPropertyNames(e).forEach(function(i){var s,a;try{s=e[i],a=n[i]}catch{return}if(!(typeof s!="function"||typeof a!="function")&&!(s===a||Object.prototype.hasOwnProperty.call(s,"_hasPatch"))&&B7(i,a,n))try{Object.defineProperties(s,Ae(Ae({},Symbol.hasInstance,{configurable:!0,value:function(l){return t.call(this,l)?!0:t.call(a,l)}}),"_hasPatch",{value:!0}))}catch(o){console.warn(o)}});var r=e.__WUJIE;r&&bn(r.plugins,"windowPropertyOverride",e)}function U7(e,n){!n||e===n||(Qu(n,e),Qu(e,n))}function V7(e){var n=e.__WUJIE;e.Node.prototype.addEventListener=function(t,r,i){var s=n.elementEventCacheMap.get(this);return s?s.find(function(a){return a.type===t&&a.handler===r})||s.push({type:t,handler:r,options:i}):n.elementEventCacheMap.set(this,[{type:t,handler:r,options:i}]),Ff.call(this,t,r,i)},e.Node.prototype.removeEventListener=function(t,r,i){var s=n.elementEventCacheMap.get(this);if(s){var a=s==null?void 0:s.findIndex(function(o){return o.type===t&&o.handler===r});s.splice(a,1)}return s!=null&&s.length||n.elementEventCacheMap.delete(this),wl.call(this,t,r,i)}}function W7(e,n){for(var t=n.__WUJIE,r=new WeakMap,i=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,null,!1),s=i.currentNode;s;){var a=t.elementEventCacheMap.get(s);a!=null&&a.length&&(r.set(s,a),a.forEach(function(o){s.addEventListener(o.type,o.handler,o.options)})),s=i.nextNode()}t.elementEventCacheMap=r}function F7(e,n,t){var r=t.__WUJIE,i=new WeakMap,s=r.elementEventCacheMap.get(e);s!=null&&s.length&&(i.set(n,s),s.forEach(function(a){n.addEventListener(a.type,a.handler,a.options)})),r.elementEventCacheMap=i}function O2(e,n){Object.defineProperty(e.Event.prototype,"timeStamp",{get:function(){return n.document.createEvent("Event").timeStamp}})}function G7(e){var n=e.__WUJIE,t=new WeakMap,r=new WeakMap;e.Document.prototype.addEventListener=function(g,y,v){if(y){var p=t.get(y),b=r.get(y);if(p||(p=typeof y=="function"?y.bind(this):y,t.set(y,p)),b?b.includes(g)||b.push(g):r.set(y,[g]),bn(e.__WUJIE.plugins,"documentAddEventListenerHook",e,g,p,v),e0.includes(g))return Ff.call(this,g,p,v);if(n.degrade)return n.document.addEventListener(g,p,v);if(n0.includes(g)){var x;return(x=n.eventCleanupTracker)===null||x===void 0||x.trackMainDocumentListener({type:g,callback:p,options:v}),window.document.addEventListener(g,p,v)}if(t0.includes(g)){var S;(S=n.eventCleanupTracker)===null||S===void 0||S.trackMainDocumentListener({type:g,callback:p,options:v}),window.document.addEventListener(g,p,v),n.shadowRoot.addEventListener(g,p,v);return}n.shadowRoot.addEventListener(g,p,v)}},e.Document.prototype.removeEventListener=function(g,y,v){var p=t.get(y),b=r.get(y);if(p){if(b!=null&&b.includes(g)&&(b.splice(b.indexOf(g),1),b.length||(t.delete(y),r.delete(y))),bn(e.__WUJIE.plugins,"documentRemoveEventListenerHook",e,g,p,v),e0.includes(g))return wl.call(this,g,p,v);if(n.degrade)return n.document.removeEventListener(g,p,v);if(n0.includes(g)){var x;return(x=n.eventCleanupTracker)===null||x===void 0||x.untrackMainDocumentListener({type:g,callback:p,options:v}),window.document.removeEventListener(g,p,v)}if(t0.includes(g)){var S;(S=n.eventCleanupTracker)===null||S===void 0||S.untrackMainDocumentListener({type:g,callback:p,options:v}),window.document.removeEventListener(g,p,v),n.shadowRoot.removeEventListener(g,p,v);return}n.shadowRoot.removeEventListener(g,p,v)}};var i=Object.keys(e.HTMLElement.prototype).filter(function(g){return/^on/.test(g)}),s=Object.keys(e.Document.prototype).filter(function(g){return/^on/.test(g)}).filter(function(g){return!c7.includes(g)});i.filter(function(g){return s.includes(g)}).forEach(function(g){var y=Object.getOwnPropertyDescriptor(e.Document.prototype,g)||{enumerable:!0,writable:!0};try{Object.defineProperty(e.Document.prototype,g,{enumerable:y.enumerable,configurable:!0,get:function(){return n.degrade?n.document[g]:n.shadowRoot.firstElementChild[g]},set:y.writable||y.set?function(v){var p=typeof v=="function"?v.bind(e.document):v;n.degrade?n.document[g]=p:n.shadowRoot.firstElementChild[g]=p}:void 0})}catch(v){Ue(v.message)}});var a=Ne.ownerProperties,o=Ne.modifyProperties,l=Ne.shadowProperties,u=Ne.shadowMethods,d=Ne.documentProperties,f=Ne.documentMethods,h=Ne.documentEvents;o.concat(l,u,d,f).forEach(function(g){var y=Object.getOwnPropertyDescriptor(e.Document.prototype,g)||{enumerable:!0,writable:!0};try{Object.defineProperty(e.Document.prototype,g,{enumerable:y.enumerable,configurable:!0,get:function(){return n.proxyDocument[g]},set:void 0})}catch(v){Ue(v.message)}});var m=new Map;h.forEach(function(g){var y=Object.getOwnPropertyDescriptor(e.Document.prototype,g)||{enumerable:!0,writable:!0};if(y.writable||y.set){var v=g.slice(2);try{Object.defineProperty(e.Document.prototype,g,{enumerable:y.enumerable,configurable:!0,get:function(){return(n.degrade?n:window).document[g]},set:function(b){var x=(n.degrade?n:window).document,S=m.get(g);if(S){var j;x.removeEventListener(v,S),(j=n.eventCleanupTracker)===null||j===void 0||j.untrackMainDocumentListener({type:v,callback:S}),m.delete(g)}if(typeof b=="function"){var E,C=b.bind(e.document);m.set(g,C),x.addEventListener(v,C),(E=n.eventCleanupTracker)===null||E===void 0||E.trackMainDocumentListener({type:v,callback:C})}}})}catch(p){Ue(p.message)}}}),a.forEach(function(g){Object.defineProperty(e.document,g,{enumerable:!0,configurable:!0,get:function(){return n.proxyDocument[g]},set:void 0})}),bn(e.__WUJIE.plugins,"documentPropertyOverride",e)}function H7(e){var n=e.Node.prototype.getRootNode,t=e.Node.prototype.appendChild,r=e.Node.prototype.insertBefore,i=e.Node.prototype.removeChild;e.Node.prototype.getRootNode=function(s){var a=n.call(this,s);return a===e.__WUJIE.shadowRoot?e.document:a},e.Node.prototype.appendChild=function(s){var a=t.call(this,s);return vt(s,e),a},e.Node.prototype.insertBefore=function(s,a){var o=r.call(this,s,a);return vt(s,e),o},e.Node.prototype.removeChild=function(s){var a;try{a=i.call(this,s)}catch{var o;console.warn("Failed to removeChild: ".concat(s.nodeName.toLowerCase()," is not a child of ").concat(this.nodeName.toLowerCase(),", try again with parentNode attribute. ")),s.isConnected&&gt((o=s.parentNode)===null||o===void 0?void 0:o.removeChild)&&s.parentNode.removeChild(s)}return vt(s,e),a}}function z7(e){Fr(e,e.HTMLImageElement,"src"),Fr(e,e.HTMLAnchorElement,"href"),Fr(e,e.HTMLSourceElement,"src"),Fr(e,e.HTMLLinkElement,"href"),Fr(e,e.HTMLScriptElement,"src"),Fr(e,e.HTMLMediaElement,"src")}function _2(e,n,t){var r=e.document;if(!(!r.head||r.head.querySelector("base"))){var i=r.createElement("base"),s=st(e.location.href),a=st(n),o=t??s.pathname;i.setAttribute("href",a.protocol+"//"+a.host+o),r.head.insertBefore(i,r.head.firstChild)}}function $7(e,n,t,r){var i=e.document,s=window.document.implementation.createHTMLDocument(""),a=i.importNode(s.documentElement,!0);i.documentElement?i.replaceChild(a,i.documentElement):i.appendChild(a),e.__WUJIE_RAW_DOCUMENT_HEAD__=i.head,e.__WUJIE_RAW_DOCUMENT_QUERY_SELECTOR__=e.Document.prototype.querySelector,e.__WUJIE_RAW_DOCUMENT_QUERY_SELECTOR_ALL__=e.Document.prototype.querySelectorAll,e.__WUJIE_RAW_DOCUMENT_CREATE_ELEMENT__=e.Document.prototype.createElement,e.__WUJIE_RAW_DOCUMENT_CREATE_TEXT_NODE__=e.Document.prototype.createTextNode,_2(e,n.url),O7(e,r,t),L7(e),n.degrade&&V7(e),J7(e),_7(e),G7(e),H7(e),z7(e),Y7(e)}function B2(e,n){var t=e.contentWindow;return new Promise(function(r){if(n){var i=!1,s=function(){if(!i){i=!0;var d=t.document,f=t.location.href;if(d.open(),d.close(),t.location.href!==f){r();return}Ue("wujie: srcdoc + document.open() trick failed, fallback to load ".concat(n.fallbackSrc," this time.")),e.removeAttribute("srcdoc"),e.src=n.fallbackSrc,B2(e,!1).then(r)}};e.addEventListener("load",s,{once:!0}),setTimeout(s,5e3);return}var a=t.document,o=Date.now()+5e3;function l(){setTimeout(function(){var u;try{u=t.document}catch{u=null}if((!u||u==a)&&Date.now()<o){l();return}t.stop?t.stop():u.execCommand("Stop"),r()},1)}l()})}function vt(e,n){if(!e._hasPatch){var t=typeof globalThis.WeakRef=="function",r=t?new globalThis.WeakRef(n):{deref:function(){return n}};try{Object.defineProperties(e,{baseURI:{configurable:!0,get:function(){var s,a=r.deref(),o=a==null||(s=a.__WUJIE)===null||s===void 0?void 0:s.proxyLocation;return o?o.protocol+"//"+o.host+o.pathname:window.document.baseURI},set:void 0},ownerDocument:{configurable:!0,get:function(){var s=r.deref();return!s||!s.__WUJIE?window.document:s.__WUJIE.degrade&&s.__WUJIE.document?s.__WUJIE.document:s.document}},_hasPatch:{get:function(){return!0}}})}catch(i){console.warn(i)}bn(n.__WUJIE.plugins,"patchElementHook",e,n),V2(e,n)}}function J7(e){e.addEventListener("hashchange",function(){return Ai(e)}),e.addEventListener("popstate",function(){Ai(e)})}function Vn(e,n,t){var r=e,i=r.src,s=r.module,a=r.content,o=r.crossorigin,l=r.crossoriginType,u=r.async,d=r.attrs,f=r.callback,h=r.onload,m=n.document.createElement("script"),g=n.document.createElement("script"),y=n.__WUJIE,v=y.replace,p=y.plugins,b=y.proxyLocation,x=W8({plugins:p,replace:v}),S=x(a,i,vl(b));if(d&&Object.keys(d).filter(function(R){return!Object.keys(e).includes(R)}).forEach(function(R){return m.setAttribute(R,String(d[R]))}),a){!n.__WUJIE.degrade&&!s&&(d==null?void 0:d.type)!=="importmap"&&(S=`(function(window, self, global, location) {
      `.concat(S,`
}).bind(window.__WUJIE.proxy)(
  window.__WUJIE.proxy,
  window.__WUJIE.proxy,
  window.__WUJIE.proxy,
  window.__WUJIE.proxyLocation,
);`));var j=Object.getOwnPropertyDescriptor(m,"src");if(j!=null&&j.configurable||!j)try{Object.defineProperty(m,"src",{get:function(){return i||""}})}catch(R){console.warn(R)}}else i&&m.setAttribute("src",i),o&&m.setAttribute("crossorigin",l);s&&m.setAttribute("type","module"),m.textContent=S||"",g.textContent="if(window.__WUJIE.execQueue && window.__WUJIE.execQueue.length){ window.__WUJIE.execQueue.shift()()}";var E=Kt.call(n.document,"head"),C=function(){return!u&&E.appendChild(g)},k=function(){h==null||h(),C()};if(/^<!DOCTYPE html/i.test(S))return et(ns,e),C();if(t){g2(m,v2(t));var T=n.__WUJIE;T&&Array.isArray(T.dynamicScriptElements)&&T.dynamicScriptElements.push(m)}var P=!a&&i;P&&(m.onload=k,m.onerror=k),E.appendChild(m),f==null||f(n),bn(p,"appendOrInsertElementHook",m,n,t),!P&&k()}function Vo(e,n){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=window.document.createElement("iframe"),i="height:100%;width:100%";gl(r,Uo(Uo({},t),{},{src:e,style:[i,t.style].join(";")})),Dr(r,n)}var q7="<!DOCTYPE html><html><head></head><body></body></html>";function K7(e,n,t,r,i){var s=n||{},a=s.src,o=e7(s,N7),l=a||t,u=window.document.createElement("iframe"),d=Uo(Uo({style:"display: none"},o),{},Ae(Ae({name:e.id},o2,""),"srcdoc",q7));gl(u,d),window.document.body.appendChild(u);var f=u.contentWindow;return y0(f,e,r),e.iframeReady=B2(u,{fallbackSrc:l}).then(function(){f.__WUJIE||y0(f,e,r),$7(f,e,t,r),p2(f.__WUJIE.id)||f.history.replaceState(null,"",t+i)}),u}var x0="with(window.__getWujieWindow__(";function U2(e,n){return e.startsWith(x0)?e:"".concat(x0,'"').concat(n,'")){ ').concat(e," }")}function V2(e,n){var t;if(e.nodeType===Node.ELEMENT_NODE){var r=(t=n.__WUJIE)===null||t===void 0?void 0:t.id;if(r){var i=Array.from(e.attributes);i.forEach(function(s){if(s.name.startsWith("on")&&typeof s.value=="string"){var a=U2(s.value,r);a!==s.value&&e.setAttribute(s.name,a)}}),e.children&&e.children.length>0&&Array.from(e.children).forEach(function(s){V2(s,n)})}}}function Y7(e){var n=e.Element.prototype.setAttribute;e.Element.prototype.setAttribute=function(t,r){if(t.startsWith("on")&&typeof r=="string"){var i,s=(i=e.__WUJIE)===null||i===void 0?void 0:i.id;n.call(this,t,s?U2(r,s):r)}else n.call(this,t,r)}}function W2(e,n,t){var r=e.contentWindow.__WUJIE,i=r.shadowRoot,s=r.id,a=r.degrade,o=r.document,l=r.degradeAttrs,u=n;if(!/^http/.test(u)){var d=st(u);u=t+d.pathname+d.search+d.hash,d=null}if(e.contentWindow.__WUJIE.hrefFlag=!0,a){var f=Kt.call(e.contentDocument,"body");Dr(o.documentElement,f),Vo(window.decodeURIComponent(u),f2(s).parentElement,l)}else Vo(u,i.host.parentElement,l);return M7(s,u),!0}function Q7(e,n,t,r){var i=Proxy.revocable(e.contentWindow,{get:function(y,v){if(v==="location")return y.__WUJIE.proxyLocation;if(v==="self"||v==="window"&&Object.getOwnPropertyDescriptor(window,"window").get)return y.__WUJIE.proxy;if(v==="__WUJIE_RAW_DOCUMENT_QUERY_SELECTOR__"||v==="__WUJIE_RAW_DOCUMENT_QUERY_SELECTOR_ALL__")return y[v];var p=Object.getOwnPropertyDescriptor(y,v);return(p==null?void 0:p.configurable)===!1&&(p==null?void 0:p.writable)===!1?y[v]:Ji(y,v)},set:function(y,v,p){return h8(y,p),y[v]=p,!0},has:function(y,v){return v in y}}),s=i.proxy,a=i.revoke,o=Proxy.revocable({},{get:function(y,v){var p=window.document,b=e.contentWindow.__WUJIE,x=b.shadowRoot,S=b.proxyLocation;x||b2();var j=e.contentWindow.__WUJIE_RAW_DOCUMENT_CREATE_ELEMENT__,E=e.contentWindow.__WUJIE_RAW_DOCUMENT_CREATE_TEXT_NODE__;if(v==="createElement"||v==="createTextNode")return new Proxy(p[v],{apply:function(U,Q,O){var A=v==="createElement"?j:E,L=A.apply(e.contentDocument,O);return vt(L,e.contentWindow),L}});if(v==="documentURI"||v==="URL")return S.href;if(v==="getElementsByTagName"||v==="getElementsByClassName"||v==="getElementsByName")return new Proxy(x.querySelectorAll,{apply:function(U,Q,O){var A=O[0];if(Q!==e.contentDocument)return Q[v].apply(Q,O);if(v==="getElementsByTagName"&&A==="script")return e.contentDocument.scripts;v==="getElementsByClassName"&&(A="."+A),v==="getElementsByName"&&(A='[name="'.concat(A,'"]'));var L;try{L=U.call(x,A)}catch{L=[]}return L}});if(v==="getElementById")return new Proxy(x.querySelector,{apply:function(U,Q,O){if(Q!==e.contentDocument){var A;return(A=Q[v])===null||A===void 0?void 0:A.apply(Q,O)}try{return U.call(x,'[id="'.concat(O[0],'"]'))||e.contentWindow.__WUJIE_RAW_DOCUMENT_QUERY_SELECTOR__.call(e.contentWindow.document,"#".concat(O[0]))}catch{return Ue(u8),null}}});if(v==="querySelector"||v==="querySelectorAll"){var C={querySelector:"__WUJIE_RAW_DOCUMENT_QUERY_SELECTOR__",querySelectorAll:"__WUJIE_RAW_DOCUMENT_QUERY_SELECTOR_ALL__"};return new Proxy(x[v],{apply:function(U,Q,O){if(Q!==e.contentDocument){var A;return(A=Q[v])===null||A===void 0?void 0:A.apply(Q,O)}return U.apply(x,O)||(O[0]==="base"?null:e.contentWindow[C[v]].call(e.contentWindow.document,O[0]))}})}if(v==="documentElement"||v==="scrollingElement")return x.firstElementChild;if(v==="forms")return x.querySelectorAll("form");if(v==="images")return x.querySelectorAll("img");if(v==="links")return x.querySelectorAll("a");var k=Ne.ownerProperties,T=Ne.shadowProperties,P=Ne.shadowMethods,R=Ne.documentProperties,F=Ne.documentMethods;if(k.concat(T).includes(v.toString()))return v==="activeElement"&&x.activeElement===null?x.body:x[v];if(P.includes(v.toString())){var z;return(z=Ji(x,v))!==null&&z!==void 0?z:Ji(p,v)}if(R.includes(v.toString()))return p[v];if(F.includes(v.toString()))return Ji(p,v)}}),l=o.proxy,u=o.revoke,d=Proxy.revocable({},{get:function(y,v){var p=e.contentWindow.location;return v==="host"||v==="hostname"||v==="protocol"||v==="port"||v==="origin"?n[v]:v==="href"?p[v].replace(t,r):v==="reload"?(Ue(l2),function(){return null}):v==="replace"?new Proxy(p[v],{apply:function(x,S,j){var E;return x.call(p,(E=j[0])===null||E===void 0?void 0:E.replace(r,t))}}):Ji(p,v)},set:function(y,v,p){return v==="href"?W2(e,p,r):(e.contentWindow.location[v]=p,!0)},ownKeys:function(){return Object.keys(e.contentWindow.location).filter(function(y){return y!=="reload"})},getOwnPropertyDescriptor:function(y,v){return{enumerable:!0,configurable:!0,value:this[v]}}}),f=d.proxy,h=d.revoke,m=function(){a(),u(),h()};return{proxyWindow:s,proxyDocument:l,proxyLocation:f,proxyRevoke:m}}function X7(e,n,t,r){var i=e,s=e.contentWindow.__WUJIE,a=e.contentWindow.location,o={};Object.defineProperties(o,{createElement:{get:function(){return function(){for(var S=arguments.length,j=new Array(S),E=0;E<S;E++)j[E]=arguments[E];var C=i.contentWindow.__WUJIE_RAW_DOCUMENT_CREATE_ELEMENT__.apply(i.contentDocument,j);return vt(C,i.contentWindow),C}}},createTextNode:{get:function(){return function(){for(var S=arguments.length,j=new Array(S),E=0;E<S;E++)j[E]=arguments[E];var C=i.contentWindow.__WUJIE_RAW_DOCUMENT_CREATE_TEXT_NODE__.apply(i.contentDocument,j);return vt(C,i.contentWindow),C}}},documentURI:{get:function(){var S;return(S=s)===null||S===void 0||(S=S.proxyLocation)===null||S===void 0?void 0:S.href}},URL:{get:function(){var S;return(S=s)===null||S===void 0||(S=S.proxyLocation)===null||S===void 0?void 0:S.href}},getElementsByTagName:{get:function(){return function(){var S=arguments.length<=0?void 0:arguments[0];return S==="script"?i.contentDocument.scripts:s.document.getElementsByTagName(S)}}},getElementById:{get:function(){return function(){var S=arguments.length<=0?void 0:arguments[0];return s.document.getElementById(S)||i.contentWindow.__WUJIE_RAW_DOCUMENT_HEAD__.querySelector("#".concat(S))}}}});var l=Ne.modifyLocalProperties,u=Ne.modifyProperties,d=Ne.ownerProperties,f=Ne.shadowProperties,h=Ne.shadowMethods,m=Ne.documentProperties,g=Ne.documentMethods;u.filter(function(x){return!l.includes(x)}).concat(d,f,h,m,g).forEach(function(x){Object.defineProperty(o,x,{get:function(){var j,E=(j=s)===null||j===void 0||(j=j.document)===null||j===void 0?void 0:j[x];return Oo(E)?E.bind(s.document):E}})});var y={},v=Object.keys(a),p=["host","hostname","port","protocol","port"];p.forEach(function(x){y[x]=n[x]}),Object.defineProperties(y,{href:{get:function(){var S;return(S=a)===null||S===void 0?void 0:S.href.replace(t,r)},set:function(S){W2(i,S,r)}},reload:{get:function(){return Ue(l2),function(){return null}}}}),v.filter(function(x){return!p.concat(["href","reload"]).includes(x)}).forEach(function(x){Object.defineProperty(y,x,{get:function(){var j,E;return Oo((j=a)===null||j===void 0?void 0:j[x])?a[x].bind(a):(E=a)===null||E===void 0?void 0:E[x]}})});var b=function(){i=null,s=null,a=null};return{proxyDocument:o,proxyLocation:y,proxyRevoke:b}}function S0(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function w0(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?S0(Object(t),!0).forEach(function(r){Ae(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):S0(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}var ur=function(e){if((e=window.__WUJIE_INJECT)!==null&&e!==void 0&&e.appEventObjMap)return window.__WUJIE_INJECT.appEventObjMap;var n=window.__POWERED_BY_WUJIE__?window.__WUJIE.inject.appEventObjMap:new Map;return window.__WUJIE_INJECT=w0(w0({},window.__WUJIE_INJECT),{},{appEventObjMap:n}),n}(),F2=function(){function e(n){xl(this,e),this.id=n,this.$clear(),ur.get(this.id)||ur.set(this.id,{}),this.eventObj=ur.get(this.id)}return Sl(e,[{key:"$on",value:function(t,r){var i=this.eventObj[t];return i?(i.includes(r)||i.push(r),this):(this.eventObj[t]=[r],this)}},{key:"$onAll",value:function(t){return this.$on(Pa,t)}},{key:"$once",value:function(t,r){var i=(function(){this.$off(t,i),r.apply(void 0,arguments)}).bind(this);this.$on(t,i)}},{key:"$off",value:function(t,r){var i=this.eventObj[t];if(!t||!i||!i.length)return Ue("".concat(t," ").concat(Fm)),this;for(var s,a=i.length;a--;)if(s=i[a],s===r){i.splice(a,1);break}return this}},{key:"$offAll",value:function(t){return this.$off(Pa,t)}},{key:"$emit",value:function(t){var r=[],i=[];if(ur.forEach(function(g){g[t]&&(r=r.concat(g[t])),g[Pa]&&(i=i.concat(g[Pa]))}),!t||r.length===0&&i.length===0)Ue("".concat(t," ").concat(Fm));else try{for(var s=arguments.length,a=new Array(s>1?s-1:0),o=1;o<s;o++)a[o-1]=arguments[o];for(var l=0,u=r.length;l<u;l++){var d;(d=r)[l].apply(d,a)}for(var f=0,h=i.length;f<h;f++){var m;(m=i)[f].apply(m,[t].concat(a))}}catch(g){et(g)}return this}},{key:"$clear",value:function(){var t,r=(t=ur.get(this.id))!==null&&t!==void 0?t:{},i=Object.keys(r);return i.forEach(function(s){return delete r[s]}),this}},{key:"$destroy",value:function(){this.$clear(),ur.delete(this.id),this.eventObj={}}}])}();function Z7(e,n){var t=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=ek(e))||n){t&&(e=t);var r=0,i=function(){};return{s:i,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(u){throw u},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var s,a=!0,o=!1;return{s:function(){t=t.call(e)},n:function(){var u=t.next();return a=u.done,u},e:function(u){o=!0,s=u},f:function(){try{a||t.return==null||t.return()}finally{if(o)throw s}}}}function ek(e,n){if(e){if(typeof e=="string")return j0(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?j0(e,n):void 0}}function j0(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}var nk=function(){function e(){xl(this,e),Ae(this,"mainDocumentListeners",new Set),Ae(this,"windowOnEventOverrides",new Map)}return Sl(e,[{key:"trackMainDocumentListener",value:function(t){this.mainDocumentListeners.add(t)}},{key:"untrackMainDocumentListener",value:function(t){var r=Z7(this.mainDocumentListeners),i;try{for(r.s();!(i=r.n()).done;){var s=i.value;if(s.type===t.type&&s.callback===t.callback&&s.options===t.options){this.mainDocumentListeners.delete(s);break}}}catch(a){r.e(a)}finally{r.f()}}},{key:"cleanupMainDocumentListeners",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:window.document;this.mainDocumentListeners.forEach(function(r){var i=r.type,s=r.callback,a=r.options;try{t.removeEventListener(i,s,a)}catch{}}),this.mainDocumentListeners.clear()}},{key:"trackWindowOnEvent",value:function(t,r,i){this.windowOnEventOverrides.has(t)||this.windowOnEventOverrides.set(t,{key:t,originalValue:r,hadOwnProperty:i})}},{key:"cleanupWindowOnEventOverrides",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:window;this.windowOnEventOverrides.forEach(function(r){var i=r.key,s=r.originalValue,a=r.hadOwnProperty;try{t[i]=s}catch{}if(!a)try{delete t[i]}catch{}}),this.windowOnEventOverrides.clear()}},{key:"cleanupAll",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:window;this.cleanupMainDocumentListeners(t.document),this.cleanupWindowOnEventOverrides(t)}}])}();function k0(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function Mt(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?k0(Object(t),!0).forEach(function(r){Ae(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):k0(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}var G2=function(){function e(n){xl(this,e),Ae(this,"destroyed",!1),Ae(this,"fontStyleSheetElements",[]),Ae(this,"dynamicScriptElements",[]),Ae(this,"deferredStyleObservers",[]),Ae(this,"elementEventCacheMap",new WeakMap),Ae(this,"eventCleanupTracker",new nk),window.__POWERED_BY_WUJIE__?this.inject=window.__WUJIE.inject:this.inject={idToSandboxMap:Rn,appEventObjMap:ur,mainHostPath:window.location.protocol+"//"+window.location.host,fontStyleSheetContainer:this.createFontStyleSheetContainer()};var t=n.name,r=n.url,i=n.attrs,s=n.fiber,a=n.degradeAttrs,o=n.degrade,l=n.lifecycles,u=n.plugins;this.id=t,this.fiber=s,this.degrade=o||!u2,this.bus=new F2(this.id),this.url=r,this.degradeAttrs=a,this.provide={bus:this.bus},this.styleSheetElements=[],this.execQueue=[],this.lifecycles=l,this.plugins=S2(u),this.iframeAddEventListeners=n.iframeAddEventListeners,this.iframeOnEvents=n.iframeOnEvents;var d=h2(r),f=d.urlElement,h=d.appHostPath,m=d.appRoutePath,g=this.inject.mainHostPath;if(this.iframe=K7(this,i,g,h,m),this.degrade){var y=X7(this.iframe,f,g,h),v=y.proxyDocument,p=y.proxyLocation,b=y.proxyRevoke;this.proxyDocument=v,this.proxyLocation=p,this.proxyRevoke=b}else{var x=Q7(this.iframe,f,g,h),S=x.proxyWindow,j=x.proxyDocument,E=x.proxyLocation,C=x.proxyRevoke;this.proxy=S,this.proxyDocument=j,this.proxyLocation=E,this.proxyRevoke=C}this.provide.location=this.proxyLocation,a7(this.id,this)}return Sl(e,[{key:"active",value:function(){var n=yn(ue.mark(function r(i){var s=this,a,o,l,u,d,f,h,m,g,y,v,p,b,x,S,j,E;return ue.wrap(function(C){for(;;)switch(C.prev=C.next){case 0:return a=i.sync,o=i.url,l=i.el,u=i.template,d=i.props,f=i.alive,h=i.prefix,m=i.fetch,g=i.replace,this.url=o,this.sync=a,this.alive=f,this.hrefFlag=!1,this.prefix=h??this.prefix,this.replace=g??this.replace,this.provide.props=d??this.provide.props,this.activeFlag=!0,C.next=1,this.iframeReady;case 1:if(y=this.iframe.contentWindow,v=m?function(k,T){return m(typeof k=="string"?jt(k,s.proxyLocation.href):k,T)}:this.fetch,v&&(y.fetch=v,this.fetch=v),this.execFlag&&this.alive||A7(y),Ai(y),this.template=u??this.template,!this.degrade){C.next=7;break}if(p=Kt.call(y.document,"body"),b=D2(this.id,l??p,this.degradeAttrs),x=b.iframe,S=b.container,this.el=S,l&&fr(p),O2(x.contentWindow,y),x.contentWindow.onunload=function(){s.unmount()},!this.document){C.next=5;break}if(!this.alive){C.next=2;break}x.contentDocument.replaceChild(this.document.documentElement,x.contentDocument.documentElement),W7(x.contentDocument.documentElement,y),C.next=4;break;case 2:return C.next=3,m0(x.contentDocument,this.iframe.contentWindow,this.template);case 3:F7(this.document.documentElement,x.contentDocument.documentElement,y);case 4:C.next=6;break;case 5:return C.next=6,m0(x.contentDocument,this.iframe.contentWindow,this.template);case 6:return this.document=x.contentDocument,j=this.document.defaultView,j&&U7(y,j),C.abrupt("return");case 7:if(!this.shadowRoot){C.next=9;break}if(this.el=Dr(this.shadowRoot.host,l),!this.alive){C.next=8;break}return C.abrupt("return");case 8:C.next=10;break;case 9:E=Kt.call(y.document,"body"),this.el=Dr(k7(this.id),l??E);case 10:return C.next=11,C7(this.shadowRoot,y,this.template);case 11:this.patchCssRules(),this.provide.shadowRoot=this.shadowRoot;case 12:case"end":return C.stop()}},r,this)}));function t(r){return n.apply(this,arguments)}return t}()},{key:"requestIdleCallback",value:function(t){var r=this;return Vf(function(){r.iframe&&t.apply(r)})}},{key:"start",value:function(){var n=yn(ue.mark(function r(i){var s=this,a,o,l,u,d,f,h,m,g;return ue.wrap(function(y){for(;;)switch(y.prev=y.next){case 0:return this.execFlag=!0,y.next=1,i();case 1:if(a=y.sent,this.iframe){y.next=2;break}return y.abrupt("return");case 2:return o=this.iframe.contentWindow,o.__POWERED_BY_WUJIE__=!0,l=_o("jsBeforeLoaders",this.plugins),u=_o("jsAfterLoaders",this.plugins),d=[],f=[],h=[],a.forEach(function(v){v.defer?h.push(v):v.async?f.push(v):d.push(v)}),l.forEach(function(v){s.execQueue.push(function(){return s.fiber?s.requestIdleCallback(function(){return Vn(v,o)}):Vn(v,o)})}),d.concat(h).forEach(function(v){s.execQueue.push(function(){return v.contentPromise.then(function(p){return s.fiber?s.requestIdleCallback(function(){return Vn(Mt(Mt({},v),{},{content:p}),o)}):Vn(Mt(Mt({},v),{},{content:p}),o)})})}),f.forEach(function(v){v.contentPromise.then(function(p){s.fiber?s.requestIdleCallback(function(){return Vn(Mt(Mt({},v),{},{content:p}),o)}):Vn(Mt(Mt({},v),{},{content:p}),o)})}),this.execQueue.push(this.fiber?function(){return s.requestIdleCallback(function(){return s.mount()})}:function(){return s.mount()}),m=function(){var p;Ia(o.document,"DOMContentLoaded"),Ia(o,"DOMContentLoaded"),(p=s.execQueue.shift())===null||p===void 0||p()},this.execQueue.push(this.fiber?function(){return s.requestIdleCallback(m)}:m),u.forEach(function(v){s.execQueue.push(function(){return s.fiber?s.requestIdleCallback(function(){return Vn(v,o)}):Vn(v,o)})}),g=function(){var p;Ia(o.document,"readystatechange"),Ia(o,"load"),(p=s.execQueue.shift())===null||p===void 0||p()},this.execQueue.push(this.fiber?function(){return s.requestIdleCallback(g)}:g),(this.alive||!gt(this.iframe.contentWindow.__WUJIE_UNMOUNT))&&g0(this.el),this.execQueue.shift()(),y.abrupt("return",new Promise(function(v){s.execQueue.push(function(){var p;v(),(p=s.execQueue.shift())===null||p===void 0||p()})}));case 3:case"end":return y.stop()}},r,this)}));function t(r){return n.apply(this,arguments)}return t}()},{key:"mount",value:function(){var t;if(!this.mountFlag){if(gt(this.iframe.contentWindow.__WUJIE_MOUNT)){var r,i,s,a;g0(this.el),(r=this.lifecycles)===null||r===void 0||(i=r.beforeMount)===null||i===void 0||i.call(r,this.iframe.contentWindow),this.iframe.contentWindow.__WUJIE_MOUNT(),(s=this.lifecycles)===null||s===void 0||(a=s.afterMount)===null||a===void 0||a.call(s,this.iframe.contentWindow),this.mountFlag=!0}if(this.alive){var o,l;(o=this.lifecycles)===null||o===void 0||(l=o.activated)===null||l===void 0||l.call(o,this.iframe.contentWindow)}(t=this.execQueue.shift())===null||t===void 0||t()}}},{key:"unmount",value:function(){var n=yn(ue.mark(function r(){var i,s,a,o,l,u,d;return ue.wrap(function(f){for(;;)switch(f.prev=f.next){case 0:if(this.clearDeferredStyleObservers(),this.activeFlag=!1,I7(),this.alive&&((i=this.lifecycles)===null||i===void 0||(s=i.deactivated)===null||s===void 0||s.call(i,this.iframe.contentWindow)),this.mountFlag){f.next=1;break}return f.abrupt("return");case 1:if(!(gt(this.iframe.contentWindow.__WUJIE_UNMOUNT)&&!this.alive&&!this.hrefFlag)){f.next=3;break}return(a=this.lifecycles)===null||a===void 0||(o=a.beforeUnmount)===null||o===void 0||o.call(a,this.iframe.contentWindow),f.next=2,this.iframe.contentWindow.__WUJIE_UNMOUNT();case 2:(l=this.lifecycles)===null||l===void 0||(u=l.afterUnmount)===null||u===void 0||u.call(l,this.iframe.contentWindow),this.mountFlag=!1,(d=this.bus)===null||d===void 0||d.$clear(),this.degrade||(fr(this.shadowRoot),f0(this.head),f0(this.body)),fr(this.head),fr(this.body);case 3:case"end":return f.stop()}},r,this)}));function t(){return n.apply(this,arguments)}return t}()},{key:"destroy",value:function(){var n=yn(ue.mark(function r(){var i,s,a;return ue.wrap(function(o){for(;;)switch(o.prev=o.next){case 0:if(!this.destroyed){o.next=1;break}return o.abrupt("return");case 1:return this.destroyed=!0,o7(this.id),o.next=2,this.unmount();case 2:if(this.clearStyleSheets(),this.clearDynamicScripts(),this.clearFontStyleSheets(),this.clearDeferredStyleObservers(),this.bus.$destroy(),this.shadowRoot=null,this.proxy=null,this.proxyDocument=null,this.proxyLocation=null,this.execQueue=null,this.provide=null,this.degradeAttrs=null,this.styleSheetElements=null,this.fontStyleSheetElements=null,this.dynamicScriptElements=null,this.deferredStyleObservers=null,this.bus=null,this.replace=null,this.fetch=null,this.execFlag=null,this.mountFlag=null,this.hrefFlag=null,this.document=null,this.head=null,this.body=null,this.elementEventCacheMap=null,this.lifecycles=null,this.plugins=null,this.provide=null,this.inject=null,this.execQueue=null,this.prefix=null,this.iframeAddEventListeners=null,this.iframeOnEvents=null,this.el&&(fr(this.el),this.el=null),this.iframe){if(s=this.iframe.contentWindow,s!=null&&s.__WUJIE_EVENTLISTENER__&&s.__WUJIE_EVENTLISTENER__.forEach(function(l){s.removeEventListener(l.type,l.listener,l.options)}),s)try{s.__WUJIE=null,s.$wujie=null}catch{}(i=this.iframe.parentNode)===null||i===void 0||i.removeChild(this.iframe),this.iframe=null}try{(a=this.proxyRevoke)===null||a===void 0||a.call(this)}catch{}this.proxyRevoke=null,this.eventCleanupTracker.cleanupAll();case 3:case"end":return o.stop()}},r,this)}));function t(){return n.apply(this,arguments)}return t}()},{key:"clearStyleSheets",value:function(){Array.isArray(this.styleSheetElements)&&(this.styleSheetElements.forEach(function(t){try{var r;(r=t.parentNode)===null||r===void 0||r.removeChild(t)}catch{}}),this.styleSheetElements.length=0)}},{key:"clearDynamicScripts",value:function(){Array.isArray(this.dynamicScriptElements)&&(this.dynamicScriptElements.forEach(function(t){try{var r;(r=t.parentNode)===null||r===void 0||r.removeChild(t)}catch{}}),this.dynamicScriptElements.length=0)}},{key:"clearFontStyleSheets",value:function(){Array.isArray(this.fontStyleSheetElements)&&(this.fontStyleSheetElements.forEach(function(t){try{var r;(r=t.parentNode)===null||r===void 0||r.removeChild(t)}catch{}}),this.fontStyleSheetElements.length=0)}},{key:"clearDeferredStyleObservers",value:function(){Array.isArray(this.deferredStyleObservers)&&(this.deferredStyleObservers.forEach(function(t){try{t.disconnect()}catch{}}),this.deferredStyleObservers.length=0)}},{key:"createFontStyleSheetContainer",value:function(){var t=Kt.call(document,"[".concat(Wm,"]"));if(t)return t;var r=document.createElement("style");return r.setAttribute(Wm,""),document.head.appendChild(r),r}},{key:"rebuildStyleSheets",value:function(){var t=this;this.styleSheetElements&&this.styleSheetElements.length&&this.styleSheetElements.forEach(function(r){C2.call(t.degrade?t.document.head:t.shadowRoot.head,r)}),this.patchCssRules()}},{key:"patchCssRules",value:function(){if(!this.degrade&&!this.shadowRoot.host.hasAttribute(Vm)){var t=L2(Array.from(this.iframe.contentDocument.querySelectorAll("style")).map(function(o){return o.sheet})),r=pl(t,2),i=r[0],s=r[1];if(i&&(this.shadowRoot.head.appendChild(i),this.styleSheetElements.push(i)),s){var a;(a=this.inject.fontStyleSheetContainer)===null||a===void 0||a.appendChild(s),s.setAttribute(Ir,this.id),this.fontStyleSheetElements.push(s)}(i||s)&&this.shadowRoot.host.setAttribute(Vm,"")}}}])}();function E0(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function tk(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?E0(Object(t),!0).forEach(function(r){Ae(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):E0(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}var rk=new F2(Date.now().toString());window.__WUJIE&&!window.__POWERED_BY_WUJIE__&&b2();D7();j7();u2||Ue(l8);function ik(e){e.name&&l7(e.name,e)}function H2(e){return Xu.apply(this,arguments)}function Xu(){return Xu=yn(ue.mark(function e(n){var t,r,i,s,a,o,l,u,d,f,h,m,g,y,v,p,b,x,S,j,E,C,k,T,P,R,F,z,G,U,Q,O,A,L,B,K,ee,re,Le,pn,D;return ue.wrap(function(_){for(;;)switch(_.prev=_.next){case 0:if(Q8(),i=Jn(n.name),s=E2(n.name),a=y2(n,s),o=a.name,l=a.url,u=a.html,d=a.replace,f=a.fetch,h=a.props,m=a.attrs,g=a.degradeAttrs,y=a.fiber,v=a.alive,p=a.degrade,b=a.sync,x=a.prefix,S=a.el,j=a.loading,E=a.plugins,C=a.lifecycles,k=a.iframeAddEventListeners,T=a.iframeOnEvents,!i){_.next=9;break}if(i.plugins=S2(E),i.lifecycles=C,P=i.iframe.contentWindow,!i.preload){_.next=1;break}return _.next=1,i.preload;case 1:if(!v){_.next=5;break}return _.next=2,i.active({url:l,sync:b,prefix:x,el:S,props:h,alive:v,fetch:f,replace:d});case 2:if(i.execFlag){_.next=4;break}return(z=i.lifecycles)===null||z===void 0||(G=z.beforeLoad)===null||G===void 0||G.call(z,i.iframe.contentWindow),_.next=3,$u({url:l,html:u,opts:{fetch:f||window.fetch,plugins:i.plugins,loadError:i.lifecycles.loadError,fiber:y}});case 3:return U=_.sent,Q=U.getExternalScripts,_.next=4,i.start(Q);case 4:return(R=i.lifecycles)===null||R===void 0||(F=R.activated)===null||F===void 0||F.call(R,i.iframe.contentWindow),_.abrupt("return",function(){return i.destroy()});case 5:if(!gt(P.__WUJIE_MOUNT)){_.next=8;break}return _.next=6,i.unmount();case 6:return _.next=7,i.active({url:l,sync:b,prefix:x,el:S,props:h,alive:v,fetch:f,replace:d});case 7:return i.rebuildStyleSheets(),(O=i.lifecycles)===null||O===void 0||(A=O.beforeMount)===null||A===void 0||A.call(O,i.iframe.contentWindow),P.__WUJIE_MOUNT(),(L=i.lifecycles)===null||L===void 0||(B=L.afterMount)===null||B===void 0||B.call(L,i.iframe.contentWindow),i.mountFlag=!0,_.abrupt("return",function(){return i.destroy()});case 8:return _.next=9,i.destroy();case 9:return P7(S,j),K=new G2({name:o,url:l,attrs:m,degradeAttrs:g,fiber:y,degrade:p,plugins:E,lifecycles:C,iframeAddEventListeners:k,iframeOnEvents:T}),(t=K.lifecycles)===null||t===void 0||(r=t.beforeLoad)===null||r===void 0||r.call(t,K.iframe.contentWindow),_.next=10,$u({url:l,html:u,opts:{fetch:f||window.fetch,plugins:K.plugins,loadError:K.lifecycles.loadError,fiber:y}});case 10:return ee=_.sent,re=ee.template,Le=ee.getExternalScripts,pn=ee.getExternalStyleSheets,_.next=11,w2(K,re,pn);case 11:return D=_.sent,_.next=12,K.active({url:l,sync:b,prefix:x,template:D,el:S,props:h,alive:v,fetch:f,replace:d});case 12:return _.next=13,K.start(Le);case 13:return _.abrupt("return",function(){return K.destroy()});case 14:case"end":return _.stop()}},e)})),Xu.apply(this,arguments)}function sk(e){Vf(function(){if(!(Jn(e.name)||p2(e.name))){var n=E2(e.name),t=y2(tk({},e),n),r=t.name,i=t.url,s=t.html,a=t.props,o=t.alive,l=t.replace,u=t.fetch,d=t.exec,f=t.attrs,h=t.degradeAttrs,m=t.fiber,g=t.degrade,y=t.prefix,v=t.plugins,p=t.lifecycles,b=t.iframeAddEventListeners,x=t.iframeOnEvents,S=new G2({name:r,url:i,attrs:f,degradeAttrs:h,fiber:m,degrade:g,plugins:v,lifecycles:p,iframeAddEventListeners:b,iframeOnEvents:x});if(S.preload)return S.preload;var j=function(){var E=yn(ue.mark(function C(){var k,T,P,R,F,z,G;return ue.wrap(function(U){for(;;)switch(U.prev=U.next){case 0:return(k=S.lifecycles)===null||k===void 0||(T=k.beforeLoad)===null||T===void 0||T.call(k,S.iframe.contentWindow),U.next=1,$u({url:i,html:s,opts:{fetch:u||window.fetch,plugins:S.plugins,loadError:S.lifecycles.loadError,fiber:m}});case 1:return P=U.sent,R=P.template,F=P.getExternalScripts,z=P.getExternalStyleSheets,U.next=2,w2(S,R,z);case 2:return G=U.sent,U.next=3,S.active({url:i,props:a,prefix:y,alive:o,template:G,fetch:u,replace:l});case 3:if(!d){U.next=5;break}return U.next=4,S.start(F);case 4:U.next=6;break;case 5:return U.next=6,F();case 6:case"end":return U.stop()}},C)}));return function(){return E.apply(this,arguments)}}();S.preload=j()}})}function Gf(e){return Zu.apply(this,arguments)}function Zu(){return Zu=yn(ue.mark(function e(n){var t;return ue.wrap(function(r){for(;;)switch(r.prev=r.next){case 0:if(t=Jn(n),!t){r.next=1;break}return r.next=1,t.destroy();case 1:case"end":return r.stop()}},e)})),Zu.apply(this,arguments)}function ak(e){return ed.apply(this,arguments)}function ed(){return ed=yn(ue.mark(function e(n){return ue.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=1,Gf(n.name);case 1:return t.abrupt("return",H2(n));case 2:case"end":return t.stop()}},e)})),ed.apply(this,arguments)}function Ii(e){"@babel/helpers - typeof";return Ii=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},Ii(e)}function rs(){/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */var e,n,t=typeof Symbol=="function"?Symbol:{},r=t.iterator||"@@iterator",i=t.toStringTag||"@@toStringTag";function s(m,g,y,v){var p=g&&g.prototype instanceof o?g:o,b=Object.create(p.prototype);return mn(b,"_invoke",function(x,S,j){var E,C,k,T=0,P=j||[],R=!1,F={p:0,n:0,v:e,a:z,f:z.bind(e,4),d:function(U,Q){return E=U,C=0,k=e,F.n=Q,a}};function z(G,U){for(C=G,k=U,n=0;!R&&T&&!Q&&n<P.length;n++){var Q,O=P[n],A=F.p,L=O[2];G>3?(Q=L===U)&&(k=O[(C=O[4])?5:(C=3,3)],O[4]=O[5]=e):O[0]<=A&&((Q=G<2&&A<O[1])?(C=0,F.v=U,F.n=O[1]):A<L&&(Q=G<3||O[0]>U||U>L)&&(O[4]=G,O[5]=U,F.n=L,C=0))}if(Q||G>1)return a;throw R=!0,U}return function(G,U,Q){if(T>1)throw TypeError("Generator is already running");for(R&&U===1&&z(U,Q),C=U,k=Q;(n=C<2?e:k)||!R;){E||(C?C<3?(C>1&&(F.n=-1),z(C,k)):F.n=k:F.v=k);try{if(T=2,E){if(C||(G="next"),n=E[G]){if(!(n=n.call(E,k)))throw TypeError("iterator result is not an object");if(!n.done)return n;k=n.value,C<2&&(C=0)}else C===1&&(n=E.return)&&n.call(E),C<2&&(k=TypeError("The iterator does not provide a '"+G+"' method"),C=1);E=e}else if((n=(R=F.n<0)?k:x.call(S,F))!==a)break}catch(O){E=e,C=1,k=O}finally{T=1}}return{value:n,done:R}}}(m,y,v),!0),b}var a={};function o(){}function l(){}function u(){}n=Object.getPrototypeOf;var d=[][r]?n(n([][r]())):(mn(n={},r,function(){return this}),n),f=u.prototype=o.prototype=Object.create(d);function h(m){return Object.setPrototypeOf?Object.setPrototypeOf(m,u):(m.__proto__=u,mn(m,i,"GeneratorFunction")),m.prototype=Object.create(f),m}return l.prototype=u,mn(f,"constructor",u),mn(u,"constructor",l),l.displayName="GeneratorFunction",mn(u,i,"GeneratorFunction"),mn(f),mn(f,i,"Generator"),mn(f,r,function(){return this}),mn(f,"toString",function(){return"[object Generator]"}),(rs=function(){return{w:s,m:h}})()}function mn(e,n,t,r){var i=Object.defineProperty;try{i({},"",{})}catch{i=0}mn=function(a,o,l,u){function d(f,h){mn(a,f,function(m){return this._invoke(f,h,m)})}o?i?i(a,o,{value:l,enumerable:!u,configurable:!u,writable:!u}):a[o]=l:(d("next",0),d("throw",1),d("return",2))},mn(e,n,t,r)}function C0(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function jc(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?C0(Object(t),!0).forEach(function(r){tn(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):C0(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function T0(e,n,t,r,i,s,a){try{var o=e[s](a),l=o.value}catch(u){return void t(u)}o.done?n(l):Promise.resolve(l).then(r,i)}function P0(e){return function(){var n=this,t=arguments;return new Promise(function(r,i){var s=e.apply(n,t);function a(l){T0(s,r,i,a,o,"next",l)}function o(l){T0(s,r,i,a,o,"throw",l)}a(void 0)})}}function ok(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function lk(e,n){for(var t=0;t<n.length;t++){var r=n[t];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,$2(r.key),r)}}function ck(e,n,t){return n&&lk(e.prototype,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function uk(e,n,t){return n=Wo(n),dk(e,z2()?Reflect.construct(n,t||[],Wo(e).constructor):n.apply(e,t))}function dk(e,n){if(n&&(Ii(n)=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return fk(e)}function fk(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function z2(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(z2=function(){return!!e})()}function Wo(e){return Wo=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},Wo(e)}function hk(e,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(n&&n.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),n&&nd(e,n)}function nd(e,n){return nd=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,r){return t.__proto__=r,t},nd(e,n)}function tn(e,n,t){return(n=$2(n))in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function $2(e){var n=pk(e,"string");return Ii(n)=="symbol"?n:n+""}function pk(e,n){if(Ii(e)!="object"||!e)return e;var t=e[Symbol.toPrimitive];if(t!==void 0){var r=t.call(e,n);if(Ii(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function mk(e,n){!e||!window.__WUJIE_QUEUE||window.__WUJIE_QUEUE[e]===n&&delete window.__WUJIE_QUEUE[e]}var Br=function(e){function n(){var t;ok(this,n);for(var r=arguments.length,i=new Array(r),s=0;s<r;s++)i[s]=arguments[s];return t=uk(this,n,[].concat(i)),tn(t,"state",{myRef:La.createRef()}),tn(t,"destroy",null),tn(t,"isUnmounted",!1),tn(t,"startAppQueue",Promise.resolve()),tn(t,"startApp",P0(rs().m(function a(){var o,l,u;return rs().w(function(d){for(;;)switch(d.p=d.n){case 0:if(!t.isUnmounted){d.n=1;break}return d.a(2);case 1:return d.p=1,o=t.props,l=t.state.myRef.current,d.n=2,H2(jc(jc({},o),{},{el:l}));case 2:t.destroy=d.v,t.isUnmounted&&typeof t.destroy=="function"&&t.destroy(),d.n=4;break;case 3:d.p=3,u=d.v,console.log(u);case 4:return d.a(2)}},a,null,[[1,3]])}))),tn(t,"execStartApp",function(){t.isUnmounted||(t.startAppQueue=t.startAppQueue.then(t.startApp),t.props.name&&window.__WUJIE_QUEUE&&(window.__WUJIE_QUEUE[t.props.name]=t.startAppQueue))}),tn(t,"refresh",P0(rs().m(function a(){return rs().w(function(o){for(;;)switch(o.n){case 0:if(!t.isUnmounted){o.n=1;break}return o.a(2);case 1:return o.n=2,Gf(t.props.name);case 2:return t.execStartApp(),o.a(2,t.startAppQueue)}},a)}))),t}return hk(n,e),ck(n,[{key:"componentDidMount",value:function(){this.props.name&&(window.__WUJIE_QUEUE?window.__WUJIE_QUEUE[this.props.name]?this.startAppQueue=window.__WUJIE_QUEUE[this.props.name]:window.__WUJIE_QUEUE[this.props.name]=this.startAppQueue:window.__WUJIE_QUEUE=tn({},this.props.name,this.startAppQueue)),this.execStartApp()}},{key:"componentDidUpdate",value:function(r){(this.props.name!==r.name||this.props.url!==r.url)&&this.execStartApp()}},{key:"componentWillUnmount",value:function(){this.isUnmounted=!0,mk(this.props.name,this.startAppQueue)}},{key:"render",value:function(){var r=this.props,i=r.width,s=r.height,a=r.style,o=this.state.myRef;return La.createElement("div",{style:jc({width:i,height:s},a),ref:o})}}])}(La.PureComponent);tn(Br,"propTypes",gk);tn(Br,"bus",rk);tn(Br,"setupApp",ik);tn(Br,"preloadApp",sk);tn(Br,"destroyApp",Gf);tn(Br,"refreshApp",ak);var gk={height:ce.string,width:ce.string,name:ce.string,loading:ce.element,url:ce.string,alive:ce.bool,fetch:ce.func,props:ce.object,attrs:ce.object,replace:ce.func,sync:ce.bool,prefix:ce.object,fiber:ce.bool,degrade:ce.bool,plugins:ce.array,beforeLoad:ce.func,beforeMount:ce.func,afterMount:ce.func,beforeUnmount:ce.func,afterUnmount:ce.func,activated:ce.func,deactivated:ce.func,loadError:ce.func,style:ce.object,iframeAddEventListeners:ce.arrayOf(ce.string),iframeOnEvents:ce.arrayOf(ce.string)};const ie=typeof location<"u"?new URL("apps/",location.origin+location.pathname).href:"/apps/",J2=[{id:"vanilla",label:"原生",en:"Vanilla",hint:"不借框架，直接用浏览器 API：Canvas、CSS、DOM、Web Audio"},{id:"three",label:"3D 图形",en:"Three · WebGL · Cesium",hint:"三角面、着色器、地球、数字孪生大屏"},{id:"react",label:"React",en:"React",hint:"React 生态，含与 Vue 双实现的对照实验"},{id:"vue",label:"Vue",en:"Vue",hint:"Vue 3 组合式 API 相关实验"},{id:"next",label:"Next.js",en:"Next.js",hint:"App Router、RSC、SSG/ISR 相关"},{id:"nuxt",label:"Nuxt",en:"Nuxt",hint:"Nuxt 3 服务端渲染与自动导入"},{id:"node",label:"Node 服务端",en:"NestJS · Egg",hint:"NestJS、Egg 等 Node 框架的服务端能力"},{id:"python",label:"Python",en:"Python · Flask",hint:"Flask / FastAPI 等 Python 服务与算法"},{id:"fullstack",label:"全栈",en:"Fullstack · 前后端一体",hint:"前端页面 + 服务端一起做的完整应用：自带接口、数据、构建产物，整体作为一个子应用接入。前后端不拆成两条目录，也不归到语言栈里"}],q2={demo:{name:"demo-stars",title:"示例子应用 · 星尘",stack:"vanilla",tags:["Canvas","微前端管道"],url:`${ie}demo/index.html`,desc:"纯静态子应用，验证微前端管道。以后每个演示/产品都这样单独接入。"},css:{name:"css-lab",title:"CSS 动画实验室",stack:"vanilla",tags:["CSS","动画"],url:`${ie}css/index.html`,desc:"六个纯 CSS 动画实验：填充模式、缓动曲线、逐字浮现、骨架屏、光晕交互、滚动驱动。中文技术笔记的配套 demo，可重播、附代码。"},js:{name:"js-lab",title:"原生 JS 实验室",stack:"vanilla",tags:["DOM API","View Transitions"],url:`${ie}js/index.html`,desc:"四个很多人以为要装库的浏览器能力：Custom Highlight 不插标签高亮文本、@property 让 CSS 变量能被过渡、View Transitions 状态切换自带补间、60 行迷你动画库链式调用。"},canvas:{name:"canvas-lab",title:"Canvas 实验室",stack:"vanilla",tags:["Canvas 2D","粒子"],url:`${ie}canvas/index.html`,desc:"《Canvas 背景特效》三章完整落地：随机粒子骨架、鼠标距离场互动（排斥/聚拢 + 阈值连线），以及封装成带 DPR 适配、降帧、页面隐藏自动暂停的 ParticleField 类。"},widgets:{name:"widgets-lab",title:"组件交互实验室",stack:"vanilla",tags:["MutationObserver","Web Audio"],url:`${ie}widgets/index.html`,desc:"掘金《React 通关秘籍》组件实战与原理篇的 vanilla 配套，十五个按「组件 / 交互 / 动效 / 工程」分组的交互机制：组件组有防删除水印（canvas + MutationObserver 守卫）、五种 Observer、HSV 取色器、漫游引导、Web Audio 钢琴、Message 提示队列（promise 化 API 排队）、智能定位 Popover（剩余空间翻转）；交互组有拖拽上传（drop 区 + FileReader 预览）、拖拽排序（占位虚框 + FLIP 让位）、懒加载骨架屏（rootMargin 预加载距离）；动效组有无库手写弹簧（半隐式欧拉 + 速度曲线）；工程组有 15 行手写 Zustand、keepalive 页签缓存（display:none 对照销毁重建）、SVG 贝塞尔流程图连线、schema 驱动的表单校验引擎。无 React 无依赖，把框架和组件库帮你做的事拆开看。"},three:{name:"three-lab",title:"Three.js 实验室",stack:"three",tags:["Three.js","GLSL","后处理"],url:`${ie}three/index.html`,desc:"十九个能独立跑的 Three.js 实战：噪声地形、隧道循环、雨雪粒子、3D 饼图、打碎重组、精灵标注、镜面反射、描边发光、模型编辑器，加视锥剔除、WebGPU、HDR 环境光、物理引擎等进阶面板。零构建、运行时本地化，每个都拆开讲原理。"},webgl:{name:"webgl-lab",title:"WebGL 原生实验室",stack:"three",tags:["WebGL","GLSL","MVP"],url:`${ie}webgl/index.html`,desc:"不用 three，直接摸 WebGL 最底下那层：fragment shader 做的魔法火焰（噪声滚动 + 颜色梯度，速度/湍流/蓝焰可调），和手写顶点、手写 MVP 矩阵画出的立方体、球体、椎体。"},cesium:{name:"cesium-lab",title:"Cesium 三维地球实验室",stack:"three",isolate:!0,tags:["Cesium","3D Tiles","坐标"],url:`${ie}cesium/index.html`,desc:"Cesium 资料库的配套 demo：坐标转换、标绘、测地线量算、3D Tiles 解剖、天空盒、动态特效，最后一个接真 Cesium 地球。前六个零依赖，原理可验。"},dc:{name:"dc-dashboard",title:"三维机房监控大屏",stack:"three",tags:["Three.js","数字孪生","大屏"],big:!0,url:`${ie}dc/index.html`,desc:"动环监控数字孪生大屏：设备表驱动的实例化机柜阵列（60 台一次 draw call）、告警 emissive 脉冲与数据解耦、点击下钻、分区筛选、1920 基线 scale 适配含鼠标反算，外加冷通道气流粒子与 Canvas 2D 趋势图。"},wms:{name:"wms-twin",title:"智能仓储数字孪生",stack:"three",tags:["Three.js","实例化","AGV"],big:!0,url:`${ie}wms/index.html`,desc:"参数化货架 + AGV 搬运：一份数据表生成 4 排双面货架 240 货位（全实例化），AGV 沿 CatmullRom 闭环按弧长巡航、切线朝向，取货/搬运/卸货状态机驱动货箱动画，点击货位查 SKU 并派车。"},bits:{name:"bits-lab",title:"Bits 效果实验室",stack:"react",tags:["React","Vue 双实现","文字动效"],url:`${ie}bits/index.html`,desc:"React Bits / Vue Bits 的 8 个精选效果：解密文字、逐词浮现、逐字入场、流光文字、星流边框、眩光悬停、数字滚动、磁力线阵。每个效果 React 与 Vue 双实现，可切换对比。"},ssr:{name:"ssr-lab",title:"SSR 解剖台 · NestJS + React 同构",stack:"fullstack",needsService:!0,tags:["NestJS","SSR","hydration"],url:`${ie}ssr/index.html`,desc:"真搭的 NestJS + React SSR 骨架的解剖面板：拦截器四段 map（样式→脚本→SEO→renderToString）的流水线可视化、左源码右真 hydrate 的双栏对照、「关 JS / 不转义」开关直出 SEO 价值与 <\/script> 截断现场。数据全部来自真实运行的服务端。"},yolo:{name:"yolo-lab",title:"目标检测训练平台 · 解剖台",stack:"fullstack",needsService:!0,service:{dir:"services/yolo-train-lab",cmd:"python app.py",port:5001},tags:["Flask","目标检测","训练"],big:!0,url:`${ie}yolo/index.html`,desc:"一个真能跑的目标检测训练平台：画框标注、数据集划分、真训练、导出 YOLO 格式与 ONNX，每一步都可交互。前后端一体，面板由 Flask 服务托起，接口返回的都是真训练结果，不是截图。"},typewriter:{name:"typewriter-lab",title:"打字机效果实验室",stack:"vanilla",tags:["打字机","SSE","队列消费"],url:`${ie}typewriter/index.html`,desc:"ChatGPT 打字机效果的三种实现对照：逐字异步、匀速队列消费、SSE 流式输出。核心是「队列消费 + 固定频率输出 + 停止时吐完队列」，解决网络抖动导致的忽快忽慢。"},articlelab:{name:"article-lab",title:"文章配套 Demo 合集",stack:"three",tags:["万向节锁","GLSL","Three.js","多屏同步"],url:`${ie}articlelab/index.html`,desc:'周四/周五那批文章里"有具体视觉效果"的四篇配套 demo：万向节锁（欧拉角旋转到 Y90° 看自由度丢失，对比四元数）、GLSL Shader 三件套（attribute/varying/uniform 实时演示）、流体光影 HeroSection（多光源+辉光+错峰换色）、多屏幕同步（setViewOffset 视口切分）。零依赖、离线可跑、可交互调参。'},debuglab:{name:"debug-lab",title:"前端排错实验室",stack:"vanilla",tags:["性能优化","卡顿排查","HTTP 劫持","Vite"],url:`${ie}debuglab/index.html`,desc:"三批排错文章的交互演练：1.7w 点位「同步遍历卡死 vs rAF 分片渲染」真跑对照（含页面心跳计数器）+ 网卡限速模拟；HTTP 明文注入脚本过程与 HTTPS/CSP/SRI 防护；vue3+vite+pnpm 两个高频报错（Dynamic require、router-view 顺序）修复对照。零依赖、离线可跑。"},flexlab:{name:"flex-lab",title:"大屏适配实验室 · lib-flexible",stack:"vanilla",tags:["lib-flexible","rem 适配","px2rem","大屏"],url:`${ie}flexlab/index.html`,desc:"把《lib-flexible适配大屏方案》的机制做成可交互演练：750 设计稿的 px→rem 换算、自动注入的 viewport 与 font-size、540 上限为什么让大屏元素缩水、px2rem-loader(2.x) 与 postcss-pxtorem(3.x) 配置对照，以及给行内样式兜底的 calculationRem 试算。纯静态、实时计算、离线可跑。"},gisfx:{name:"gisfx-lab",title:"GIS 大屏特效实验室",stack:"three",tags:["Cesium","数字孪生","数据可视化"],url:`${ie}gisfx/index.html`,desc:"把 Cesium 案例库与 CSDN GIS 专栏里反复出现的大屏高频特效用纯 Canvas 拆开跑一遍：雷达扫描、城市飞线、建筑泛光、粒子爆炸、风场流线、热力图，外加一张可开关图层的数字孪生合成大屏。零依赖、打开即看，附 Cesium 对应实现思路。"},bookmap:{name:"bookmap-lab",title:"旅德纪事 · 地点地图与人物关系网",stack:"vanilla",tags:["数据可视化","地图","关系网"],url:`${ie}bookmap/index.html`,desc:"《死亡也并非所向披靡》配套交互：把书里的地点钉在欧洲地图上，点地点看相关的人和事、点人看生平；另有可拖动的人物关系网视图。地图底图为高德，已内置 Key，开箱即用。"},library:{name:"library-lab",title:"吾界图书馆 · 推开一扇门",stack:"three",tags:["Three.js","3D 场景","飞书书单"],url:`${ie}library/index.html`,desc:"推门进入一座 3D 图书馆：539 本书来自飞书「书籍信息总览」Base，按文学/计算机/历史/社科人文/外语/科普/生活/其他 8 大区陈列在书架上。可旋转漫游、点书脊看书名作者评分与状态、一键跳到飞书记录，底部按类别快速定位。"},history:{name:"history-lab",title:"历史长河 · 中国王朝与世界文明",stack:"vanilla",tags:["数据可视化","历史","时间轴"],url:`${ie}history/index.html`,desc:"一条黄色粒子汇成的横向时间长河：上方中国王朝（含全量帝王世系，并存朝代分上下层），下方希腊、埃及、罗马、俄罗斯、日本、伊朗、印度、美国八大文明时间条，河面漂浮可点的人物气泡。点气泡平滑聚焦其生卒年区间，生平可自行补充并本机保存。"},ftue:{name:"ftue-lab",title:"FTUE 新手引导设计实验室",stack:"vanilla",tags:["游戏设计","交互","FTUE"],url:`${ie}ftue/index.html`,desc:"游戏葡萄《前5分钟都留不住玩家》配套交互：填鸭红点引导 vs 电影式代入引导的可播放对照（含留存曲线）、FTUE 三要素 9 项自检打分、设计 4 步曲、学习留存率金字塔、斯金纳激励四象限与两种条件反射。零依赖、离线可跑。"},digitalhuman:{name:"digitalhuman-lab",title:"数字人实验室 · 会说话的卡通角色",stack:"three",tags:["数字人","Three.js","VRM"],url:`${ie}digitalhuman/index.html?v=2`,desc:"数字人最小可跑版：轻量卡通角色（零下载秒开，也可加载自制 VRM）+ 浏览器内置语音，输入文字就会开口说话（口型/眨眼/呼吸本地实时算，不上传数据）。拖拽旋转、滚轮缩放，可换音色/语速。3D 模型+骨骼动画路线第一步，下一步换云 TTS、再接大模型。"},twindemo:{name:"twin-lab",title:"数字孪生最小闭环 · 数据驱动",stack:"three",tags:["Three.js","数字孪生","Blender"],big:!0,url:`${ie}twindemo/index.html`,desc:"调研结论「实时数据→模型状态」的最小闭环：Blender 命令行造的工业风机 glb + Three.js 加载，模拟传感器每 500ms 推送转速/温度/振动 → 实时驱动叶片转速、机身青→黄→红变色发光、故障红灯脉冲。三种数据场景一键切换看模型响应。"},animlab:{name:"anim-lab",title:"前端动效实验室 · 42 篇全落地",stack:"vanilla",tags:["CSS 动画","Canvas","动效"],big:!0,url:`${ie}animlab/index.html`,desc:"掘金「前端动画/特效」收藏夹 42 篇全部落地：30+ 个可运行动效（丝滑 Tab、CSS 海浪/水波/星球环绕、@property 渐变、Apple Bubble UI、文字粒子/烟花、九宫格/大转盘抽奖、合成大西瓜、 Pixi 粒子、软渲染器等），按 CSS / Canvas / 游戏 / 动画库 / 框架 / 资源六大分类，原生零依赖、点开即玩，每篇附原文。"},webglshowcase:{name:"webgl-showcase",title:"WebGL 3D 精选实战合集",stack:"three",tags:["Three.js","GLSL","3D 场景"],big:!0,url:`${ie}webgl-showcase/index.html`,desc:"掘金「Three.js/Web3D 实战」+「Three.js 进阶 3D 页面」两收藏夹 39 篇，另加 3 个 AI Skill 复刻（MengTo/Skills）与两个建屋复刻，共 21 个可运行 3D 场景：赛博数字地球、穿越云层、3D 粒子成型、炫彩液晶球(Blob Shader)、火焰 Logo、Bloom 辉光、3D 数据地图、场景漫游、烟花绽放、卡车跑跑、太阳光阴影、Tween 编舞、下雨粒子、3D 登陆页背景、综合 3D 场景、文字粒子，以及折射液态玻璃面板、玻璃按钮按压波、百叶窗体积光书房、滚动建屋 Casa Serra、零件拼装建屋 Blueprint。共享渲染舞台、可拖拽旋转、参数实时可调，本地 three.js 零构建，每场景附原文。"},gamelab:{name:"game-lab",title:"Web 游戏实验室 · 掘金实战",stack:"vanilla",tags:["Canvas","小游戏","交互"],url:`${ie}game-lab/index.html`,desc:"掘金「Web 游戏开发」收藏夹 7 篇：5 个能玩的游戏（五子棋人机对战、2048、贪吃蛇、打砖块、心灵预测魔术）+ 3 个展示卡片（Dice Crush 48h 赛事作品、3D 火车、2D 游戏化互动入门）。原生实现零依赖，方向键/鼠标即玩，每篇附原文。"},cssarts:{name:"css-arts",title:"CSS 创意工坊 · 48 篇全落地",stack:"vanilla",tags:["CSS","动效","掘金收藏"],big:!0,url:`${ie}css-arts/index.html`,desc:"掘金「CSS」收藏夹 48 篇全部落地：32 个可运行效果（赛博朋克、霓虹灯、流光/倒影按钮、Flex 色子、conic 饼图、优惠券、CSS 3D 天空盒、转场动画、蜻蜓点水、波浪、运动路径、文字动画、回城法阵、水滴、水波纹、clamp、mask 渐变图标、贝塞尔可视化等）+ 4 个资源清单卡片，按视觉/布局/动效/技巧/资源五类。原生零依赖、点开即看，每篇附原文。"},learnlab:{name:"learn-lab",title:"学习中心 · 考研 / 行书 / 英语单词",stack:"vanilla",tags:["考研","关联记忆","自测"],big:!0,isolate:!0,url:`${ie}learnlab/index.html`,desc:"三个学习工作台的统一入口：① 浙大心理学专硕 347 复习工作台（核心4+分支3共89个考点，问题式骨架，答题要点+自测+掌握度，配随机抽背）；② 行书关联（偏旁带字，练透一个带出一串）；③ 英语词根词族（spect=看带出 inspect/respect，含熟词僻义与近义辨析）。点卡片切换，进度各自存本机。"},readingdesk:{name:"reading-desk",title:"读书内容工作台 · 路小垚",stack:"vanilla",tags:["内容工作台","读书博主","爆款方法"],big:!0,isolate:!0,url:`${ie}reading-desk/index.html`,desc:"读书博主的「一本书→一组笔记」全流程工作台。以书为核心：先定风格（同书锁定、不同书可不同），一键排出新书装修/读书笔记×2/金句感受的笔记矩阵。每篇走完整流水线：灵感选题→爆款标题→拍摄脚本（图文/视频分镜：机位/光线/道具/配文）→封面配图（上传自己拍的照片，Canvas 合成小红书封面4模板，可导出PNG）→正文（AI生成或按本书风格优化你的原稿）→互动钩子（6类评论引导）→排期→复盘（飞书43条真实流水，单一数据源）。内置SOP引擎离线可用，可选DeepSeek key。数据存本机。"},emotiondesk:{name:"emotion-desk",title:"公众号·心理情感工作台 · 路小垚",stack:"vanilla",tags:["内容工作台","公众号","心理情感","爆款SOP"],big:!0,isolate:!0,url:`${ie}emotion-desk/index.html`,desc:"心理情感垂直号公众号的全流程工作台，按拆解数十篇10万+情感爆文提炼的 SOP 搭建（非小红书套路）。四大常青方向（停止内耗/婚姻相处/自我接纳/快乐秘诀）各自锁定风格。完整闭环：情绪雷达选题池→诊断卡（人群隐痛/情绪触发点/反常识角度/行动建议 + 四维打分）→文章流水线7步（情绪选题→标题工坊四机制→结构骨架三模板+四段情绪路径→正文创作开头钩子四公式+金句密度自检→排版配图头图900×383Canvas合成→互动传播社交货币→发布复盘四指标）→素材四格弹药预警→主题周排期→四指标复盘写回规则。内置离线SOP引擎，可选DeepSeek key，数据存本机。"},agentbase:{name:"agent-base",title:"多 Agent 底座 · 能力表与写护栏",stack:"vanilla",tags:["AI 工程","MCP","架构","安全护栏"],big:!1,isolate:!0,url:`${ie}agent-base/index.html`,desc:"「一个底座，所有 Agent」的最小骨架可视化：四层架构（宿主 / MCP 协议 / 声明式能力注册表 / 写护栏）、6 个能力与 4 档风险分级、写操作两段式（propose 生成带 hash 的一次性冻结计划 → confirm 校验 → 写入 → 写后自动回读 → append-only 审计）。页面可点着走完整流程，含篡改 hash、重复确认被拒的分支。配套可运行的零依赖 MCP Server 与 15 项端到端自测，见知识库《自建多 Agent 底座》。"},gamefeel:{name:"game-feel",title:"命中顿帧实验台 · 3D 动作游戏打击感",stack:"vanilla",tags:["AI 工程","Agent Skill","游戏手感","three.js"],big:!1,isolate:!0,url:`${ie}game-feel/index.html`,desc:"把歸藏 Game Skill 里最值钱的两块做成可点着走的实验：① 命中顿帧时间轴（轻击 60–90ms / 重击 100–130ms，按角色定格而非全局减速，顿帧期间输入缓冲，可切换弹反 240ms、格挡反击 850ms 窗口）；② 逐帧自验证台，模拟 G.step / G.upd / G.press 与 F3 诊断面板，区分「实际验证过 / 只确认不报错 / 需人工试玩」三类结论。另含三套流程口径对照与三种打包形态。参数取自仓库 references/combat-feel.md 与 SKILL.md，非虚构。配套知识库《歸藏 Game Skill · 开源 3D 动作游戏 Agent Skill》。"},skeleton:{name:"skeleton-desk",title:"骨架整理台 · 只给骨架，答案自己填",stack:"vanilla",tags:["知识管理","问题式骨架","学习"],big:!0,isolate:!0,url:`${ie}skeleton/index.html`,desc:"把「能力地图只列问题、答案自己填」做成独立工具：输入主题选领域，按通用六问 / 前端技术 / 读书拆书 / 产品四套方法论生成问题式骨架，每题可编辑、自己填答案、标掌握度（待学/在学/已掌握），本地保存并导出 Markdown 或 JSON 备份。知野只整理骨架、绝不代填答案。可从知识库文章和知识图谱带主题进入。"}},$s=Object.entries(q2).map(([e,n])=>({id:e,...n})),vk=Object.fromEntries(J2.map(e=>[e.id,e]));function yk(e){return e==="all"?$s:$s.filter(n=>n.stack===e)}function bk(){const e={};for(const n of $s)e[n.stack]=(e[n.stack]||0)+1;return e}function xk(e){return q2[e]||null}function Sk(){const{id:e}=K3(),n=Or(),t=xk(e),r=w.useRef(null),[i,s]=w.useState(!1);w.useEffect(()=>{const o=()=>s(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",o),()=>document.removeEventListener("fullscreenchange",o)},[]);const a=()=>{var o,l;r.current&&(document.fullscreenElement?document.exitFullscreen():(l=(o=r.current).requestFullscreen)==null||l.call(o))};return t?c.jsxs("div",{className:"page container",children:[c.jsxs("div",{className:"page-head",style:{marginBottom:16,display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:16},children:[c.jsxs("div",{style:{minWidth:0},children:[c.jsx("span",{className:"page-kicker",children:"MICRO APP"}),c.jsx("h1",{className:"page-title",style:{fontSize:"1.5rem"},children:t.title}),c.jsx("p",{className:"page-desc",children:t.desc})]}),c.jsxs("div",{style:{flex:"none",display:"flex",flexDirection:"column",alignItems:"flex-end",gap:8},children:[c.jsx(Zn,{className:"btn btn-sm",to:"/portfolio",children:"← 返回作品集"}),c.jsx("div",{style:{display:"flex",gap:8},children:(t.big||t.isolate)&&c.jsxs(c.Fragment,{children:[c.jsx("button",{className:"btn btn-sm",onClick:a,children:i?"✕ 退出全屏":"⛶ 全屏观看"}),c.jsx("button",{className:"btn btn-sm",onClick:()=>window.open(t.url,"_blank","noopener"),children:"↗ 新窗口打开"})]})}),c.jsx("span",{className:"badge",children:t.isolate?"独立文档 · iframe 接入":t.needsService?"前后端一体 · 需本机服务":"子应用独立部署 · wujie 接入"})]})]}),t.needsService&&c.jsxs("div",{className:"svc-note",children:[c.jsx("span",{children:"全栈子应用 · 前后端一起部署"}),t.service?c.jsxs(c.Fragment,{children:[c.jsx("span",{children:"启动服务："}),c.jsxs("code",{children:["cd ",t.service.dir," && ",t.service.cmd]}),c.jsxs("span",{children:["→ 127.0.0.1:",t.service.port]})]}):c.jsx("span",{children:"面板数据来自真实服务端，服务没起时只能看静态快照"})]}),c.jsx("div",{ref:r,className:`panel wujie-stage ${t.big?"stage-big":""}`,style:{padding:0,borderRadius:"var(--radius)",overflow:"hidden"},children:t.isolate?c.jsx("iframe",{title:t.title,src:t.url,className:"stage-iframe",style:{minHeight:t.big?"60vh":"78vh"},allow:"fullscreen; webgl; xr-spatial-tracking"}):c.jsx(Br,{width:"100%",name:t.name,url:t.url,sync:!1,style:{width:"100%",height:"100%",minHeight:t.big?"60vh":"72vh"},props:{onBack:()=>n("/portfolio"),go:o=>n(o)}})})]}):c.jsxs("div",{className:"page container",children:[c.jsxs("div",{className:"empty",style:{padding:60},children:[c.jsx("div",{className:"empty-icon",children:"🛰"}),c.jsx("div",{className:"empty-title",children:"没有接进来这个应用"}),c.jsx("div",{children:"去 src/data/apps.js 里注册它"})]}),c.jsx("div",{style:{textAlign:"center",marginTop:20},children:c.jsx(Zn,{className:"btn btn-sm",to:"/portfolio",children:"← 回作品页"})})]})}const A0={vanilla:"#fbbf24",three:"#22d3ee",react:"#61dafb",vue:"#3fb984",next:"#e5e7eb",nuxt:"#00dc82",node:"#5fa04e",python:"#ffd343",fullstack:"#c084fc"};function wk(){const[e,n]=w.useState("all"),t=w.useMemo(()=>bk(),[]),r=w.useMemo(()=>J2.filter(s=>t[s.id]>0),[t]),i=e==="all"?r:r.filter(s=>s.id===e);return c.jsxs("div",{className:"page container",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"LABS"}),c.jsx("h1",{className:"page-title",children:"实验室"}),c.jsxs("p",{className:"page-desc",children:[$s.length," 个子应用，按技术栈分。每个都是独立开发、独立构建、单独接入主站的， 打开即跑，不依赖主站的状态。"]})]}),c.jsxs("div",{className:"chip-row",role:"tablist","aria-label":"技术栈筛选",children:[c.jsxs("button",{role:"tab","aria-selected":e==="all",className:`chip ${e==="all"?"active":""}`,onClick:()=>n("all"),title:"按栈分组全部展开",children:[c.jsx("span",{className:"chip-dot"}),"全部",c.jsx("span",{className:"chip-count",children:$s.length})]}),r.map(s=>c.jsxs("button",{role:"tab","aria-selected":e===s.id,className:`chip ${e===s.id?"active":""}`,onClick:()=>n(s.id),title:s.hint,children:[c.jsx("span",{className:"chip-dot",style:{background:A0[s.id]}}),s.label,c.jsx("span",{className:"chip-count",children:t[s.id]})]},s.id))]}),c.jsx(Xt,{mode:"wait",children:c.jsxs(he.div,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},exit:{opacity:0,y:-8},transition:{duration:.26},children:[i.map(s=>{const a=yk(s.id),o=A0[s.id];return c.jsxs("section",{className:"stack-group",children:[c.jsxs("div",{className:"stack-group-head",children:[c.jsx("span",{className:"stack-group-dot",style:{background:o,boxShadow:`0 0 14px ${o}`}}),c.jsx("h2",{className:"stack-group-title",children:s.label}),c.jsx("span",{className:"stack-group-en",children:s.en}),c.jsx("span",{className:"stack-group-count",children:a.length})]}),c.jsx("p",{className:"stack-group-hint",children:s.hint}),c.jsx(Pr,{className:"grid-3",children:a.map(l=>{var u;return c.jsx(Ar,{children:c.jsxs(Zn,{className:"card app-card",to:`/apps/${l.id}`,style:{"--accent":o},children:[c.jsxs("div",{className:"app-card-top",children:[c.jsx("span",{className:"app-card-stack",style:{color:o,borderColor:`${o}55`,background:`${o}10`},children:((u=vk[l.stack])==null?void 0:u.label)||l.stack}),c.jsxs("span",{style:{display:"flex",gap:6},children:[l.needsService&&c.jsx("span",{className:"badge badge-svc",children:"含服务端"}),l.big&&c.jsx("span",{className:"badge badge-magenta",children:"大屏"})]})]}),c.jsx("div",{className:"card-title",children:l.title}),c.jsx("div",{className:"card-text",children:l.desc}),c.jsx("div",{className:"work-meta",children:l.tags.map(d=>c.jsx("span",{className:"badge",children:d},d))}),c.jsx("span",{className:"app-card-go",style:{color:o},children:"打开 →"})]})},l.id)})})]},s.id)}),i.length===0&&c.jsxs("div",{className:"empty",children:[c.jsx("div",{className:"empty-icon",children:"🛰"}),c.jsx("div",{className:"empty-title",children:"这个栈还没有子应用"}),c.jsx("div",{children:"去 src/data/apps.js 里加一条，指定 stack"})]})]},e)})]})}const jk=`
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,kk=`
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uFlow;
uniform float uScale;
uniform float uWarp;
uniform float uGlow;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.55;
  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uRes) / min(uRes.x, uRes.y);
  uv += uMouse * 0.05;
  float t = uTime * uFlow;

  vec2 p = uv * uScale;
  float q = fbm(p + vec2(0.0, t * 0.14));
  float r = fbm(p + uWarp * vec2(q + t * 0.08, q - t * 0.1) + vec2(1.7, 9.2));
  float m = fbm(p * 1.6 - vec2(t * 0.05, 0.0));

  // 深空底色 → 紫云 → 青色光带 → 品红高光
  // （fbm 5 octave 的输出集中在 0.45~0.75，阈值要贴着这个区间定）
  vec3 col = vec3(0.012, 0.02, 0.045);
  col = mix(col, uC2 * 0.36, smoothstep(0.32, 0.8, r));
  col = mix(col, uC1 * 0.38, smoothstep(0.42, 0.82, q) * (1.0 - m * 0.75));
  col = mix(col, uC3 * 0.46, smoothstep(0.5, 0.88, r * q * 1.35));

  // 暗尘埃带，让云有层次而不是一团糊
  col *= 0.72 + 0.55 * m;
  // 左上一束冷光，呼应品牌字位置
  col += uC1 * 0.08 * (1.0 - length(uv * 0.7 + vec2(0.3, 0.4)));

  // 暗角 + 总亮度
  float vig = 1.0 - dot(uv * 0.6, uv * 0.6);
  col *= clamp(vig, 0.0, 1.0) * uGlow;

  // 抖动去色带（暗部渐变最容易 banding）
  col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;

  gl_FragColor = vec4(col, 1.0);
}
`,hr=[{name:"默认 · 霓虹深空",flow:1,scale:1.35,warp:1.6,glow:1},{name:"静水 · 慢涌",flow:.5,scale:.9,warp:2.2,glow:.9},{name:"风暴 · 碎云",flow:1.8,scale:2,warp:2.8,glow:1.12},{name:"极简 · 远星",flow:.7,scale:.7,warp:1,glow:.78}],kc={c1:[.13,.83,.93],c2:[.55,.36,.96],c3:[.91,.47,.98]};function Ek(){const e=new URLSearchParams(window.location.search),n=Math.min(Math.max(parseInt(e.get("nebula")??"0",10)||0,0),hr.length-1),t={...hr[n],preset:n};for(const r of["flow","scale","warp","glow"]){const i=parseFloat(e.get(r));Number.isFinite(i)&&(t[r]=i)}return{preset:t,tune:e.get("nebula-tune")==="1"}}function Ck(e,n,t){const r=document.createElement("div");r.className="nebula-tune",r.innerHTML=`
    <div class="nebula-tune-head">星云调参 · 预设 <b class="nebula-tune-pn"></b></div>
    <label>flow  <input type="range" min="0.1" max="3"   step="0.05" data-k="flow"></label>
    <label>scale <input type="range" min="0.4" max="3.5" step="0.05" data-k="scale"></label>
    <label>warp  <input type="range" min="0"   max="4"   step="0.1"  data-k="warp"></label>
    <label>glow  <input type="range" min="0.4" max="1.6" step="0.02" data-k="glow"></label>
    <div class="nebula-tune-btns">
      <button type="button" data-act="preset">换预设</button>
      <button type="button" data-act="copy">复制参数</button>
      <button type="button" data-act="hide">收起</button>
    </div>`;const i=r.querySelector(".nebula-tune-pn"),s=()=>{i.textContent=`${n.preset} ${hr[n.preset].name}`;for(const a of r.querySelectorAll("input"))a.value=n[a.dataset.k]};return r.addEventListener("input",a=>{var l,u;const o=(u=(l=a.target)==null?void 0:l.dataset)==null?void 0:u.k;o&&(n[o]=parseFloat(a.target.value),t())}),r.addEventListener("click",a=>{var l,u,d;const o=(u=(l=a.target)==null?void 0:l.dataset)==null?void 0:u.act;if(o==="preset")n.preset=(n.preset+1)%hr.length,Object.assign(n,hr[n.preset]),n.preset=hr.indexOf(hr[n.preset]),t(),s();else if(o==="copy"){const f=new URLSearchParams({nebula:n.preset,flow:n.flow,scale:n.scale,warp:n.warp,glow:n.glow,"nebula-tune":"1"});(d=navigator.clipboard)==null||d.writeText(`${location.origin}${location.pathname}?${f}`).catch(()=>{}),a.target.textContent="已复制",setTimeout(()=>{a.target.textContent="复制参数"},1200)}else o==="hide"&&r.classList.toggle("nebula-tune-hidden")}),s(),e.parentElement.appendChild(r),r}function Tk(e){const n=e.getContext("webgl",{antialias:!1,depth:!1,powerPreference:"low-power"})||e.getContext("experimental-webgl",{antialias:!1});if(!n)return!1;const t=(k,T)=>{const P=n.createShader(k);return n.shaderSource(P,T),n.compileShader(P),n.getShaderParameter(P,n.COMPILE_STATUS)?P:(console.error("[nebula]",n.getShaderInfoLog(P)),null)},r=t(n.VERTEX_SHADER,jk),i=t(n.FRAGMENT_SHADER,kk);if(!r||!i)return!1;const s=n.createProgram();if(n.attachShader(s,r),n.attachShader(s,i),n.linkProgram(s),!n.getProgramParameter(s,n.LINK_STATUS))return console.error("[nebula]",n.getProgramInfoLog(s)),!1;n.useProgram(s);const a=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,a),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);const o=n.getAttribLocation(s,"aPos");n.enableVertexAttribArray(o),n.vertexAttribPointer(o,2,n.FLOAT,!1,0,0);const l={};for(const k of["uRes","uTime","uMouse","uFlow","uScale","uWarp","uGlow","uC1","uC2","uC3"])l[k]=n.getUniformLocation(s,k);n.uniform3fv(l.uC1,kc.c1),n.uniform3fv(l.uC2,kc.c2),n.uniform3fv(l.uC3,kc.c3);const{preset:u,tune:d}=Ek(),f={...u},h=window.matchMedia("(prefers-reduced-motion: reduce)").matches,m={x:0,y:0,tx:0,ty:0};let g=0,y=!1;const v=performance.now(),p=()=>{const k=Math.min(window.devicePixelRatio||1,1.5)*.75,T=Math.round(e.clientWidth*k),P=Math.round(e.clientHeight*k);T&&P&&(e.width!==T||e.height!==P)&&(e.width=T,e.height=P,n.viewport(0,0,T,P))},b=()=>{n.uniform2f(l.uRes,e.width,e.height),n.uniform1f(l.uTime,h?12:(performance.now()-v)/1e3),n.uniform2f(l.uMouse,m.x,m.y),n.uniform1f(l.uFlow,f.flow),n.uniform1f(l.uScale,f.scale),n.uniform1f(l.uWarp,f.warp),n.uniform1f(l.uGlow,f.glow),n.drawArrays(n.TRIANGLES,0,3)},x=()=>{y||(m.x+=(m.tx-m.x)*.04,m.y+=(m.ty-m.y)*.04,b(),g=requestAnimationFrame(x))},S=k=>{m.tx=k.clientX/window.innerWidth*2-1,m.ty=-(k.clientY/window.innerHeight*2-1)},j=()=>{y||(document.hidden?cancelAnimationFrame(g):h||(g=requestAnimationFrame(x)))};p(),b(),h||(g=requestAnimationFrame(x),window.addEventListener("pointermove",S,{passive:!0}),document.addEventListener("visibilitychange",j));const E="ResizeObserver"in window?new ResizeObserver(()=>{p(),b()}):null;E==null||E.observe(e);let C=null;return d&&(C=Ck(e,f,b)),()=>{var k;y=!0,cancelAnimationFrame(g),E==null||E.disconnect(),window.removeEventListener("pointermove",S),document.removeEventListener("visibilitychange",j),C==null||C.remove(),(k=n.getExtension("WEBGL_lose_context"))==null||k.loseContext()}}function Pk({onPass:e}){const[n,t]=w.useState(""),[r,i]=w.useState(""),[s,a]=w.useState(!1),[o,l]=w.useState(!1),[u,d]=w.useState(!1),f=w.useRef(null),h=w.useRef(null);w.useEffect(()=>{var y;(y=f.current)==null||y.focus()},[]),w.useEffect(()=>{const y=h.current&&Tk(h.current);return y&&d(!0),y||void 0},[]);const m=y=>{i(""),l(!0);const v=iw(y);window.setTimeout(()=>e(v),420)},g=y=>{y.preventDefault();const v=n.trim().toLowerCase();if(!v){i("密令不能为空");return}if(tw.some(p=>p.toLowerCase()===v)){m("invited");return}i("密令不对。想不起来就先走游客通道。"),a(!0),window.setTimeout(()=>a(!1),460)};return c.jsxs("div",{className:`gate ${o?"gate-leaving":""} ${u?"gate-nebula-on":""}`,children:[c.jsx("canvas",{ref:h,className:"gate-nebula","aria-hidden":"true"}),c.jsx("div",{className:"gate-stars","aria-hidden":"true"}),c.jsx("div",{className:"gate-aurora","aria-hidden":"true"}),c.jsxs("div",{className:"gate-inner",children:[c.jsxs("aside",{className:"gate-brand",children:[c.jsx("p",{className:"gate-brand-kicker",children:"NEBULA · FOLIO"}),c.jsx("h1",{className:"gate-brand-title",children:"吾界"}),c.jsx("p",{className:"gate-brand-en",children:"WUJIE / PRIVATE FOLIO"}),c.jsxs("p",{className:"gate-brand-sub",children:["吾乃一奈宝器——玲珑塔，请叫我玲珑或小塔。",c.jsx("br",{}),"这里放着作品、笔记，和几座还在跑的实验台。"]}),c.jsxs("ul",{className:"gate-brand-chips",children:[c.jsx("li",{children:"作品集"}),c.jsx("li",{children:"3D 实验室"}),c.jsx("li",{children:"技术笔记"}),c.jsx("li",{children:"星尘台"})]}),c.jsx("p",{className:"gate-brand-meta",children:"密令仅在本机校验 · 不会上传任何地方"})]}),c.jsxs("form",{className:`gate-card ${s?"gate-shake":""}`,onSubmit:g,children:[c.jsxs("svg",{className:"gate-tower",viewBox:"0 0 72 72","aria-hidden":"true",children:[c.jsx("defs",{children:c.jsxs("linearGradient",{id:"gTower",x1:"0",y1:"0",x2:"1",y2:"1",children:[c.jsx("stop",{offset:"0%",stopColor:"#22d3ee"}),c.jsx("stop",{offset:"55%",stopColor:"#8b5cf6"}),c.jsx("stop",{offset:"100%",stopColor:"#e879f9"})]})}),c.jsx("circle",{cx:"36",cy:"9.5",r:"3.2",fill:"url(#gTower)"}),c.jsx("path",{d:"M36 14v6",stroke:"url(#gTower)",strokeWidth:"1.6",strokeLinecap:"round"}),c.jsx("path",{d:"M27 26h18l-3.5-6h-11z"}),c.jsx("path",{d:"M24 38h24l-4-7H28z"}),c.jsx("path",{d:"M21 51h30l-4.5-8h-21z"}),c.jsx("path",{d:"M18 60h36"}),c.jsx("path",{d:"M30 51v9M42 51v9",opacity:"0.55"}),c.jsx("path",{d:"M32 26v5M40 26v5M30 38v5M42 38v5",opacity:"0.45"})]}),c.jsx("p",{className:"gate-kicker",children:"NEBULA · FOLIO"}),c.jsx("h1",{className:"gate-title",children:"欢迎来到吾界"}),c.jsx("p",{className:"gate-intro",children:"吾乃一奈宝器——玲珑塔，请叫我玲珑或小塔。"}),c.jsx("p",{className:"gate-card-head",children:"持邀请函者入内"}),c.jsx("label",{className:"gate-label",htmlFor:"gate-code",children:"邀请函密令"}),c.jsx("input",{id:"gate-code",ref:f,className:"gate-input",value:n,onChange:y=>{t(y.target.value),r&&i("")},placeholder:"请输入邀请函密令",autoComplete:"off",spellCheck:!1}),c.jsx("p",{className:`gate-err ${r?"show":""}`,children:r||" "}),c.jsx("button",{type:"submit",className:"gate-btn gate-btn-primary",children:"拜访"}),c.jsx("button",{type:"button",className:"gate-btn gate-btn-ghost",onClick:()=>m("guest"),children:"游客模式"}),c.jsx("p",{className:"gate-hint",children:"密令仅在本机校验 · 游客可浏览公开内容"})]})]})]})}function Ak(){const[e]=ol(),n=Or(),t=e.get("title")||"这个栏目";return c.jsxs("div",{className:"page container",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("span",{className:"page-kicker",children:"COMING SOON"}),c.jsx("h1",{className:"page-title",children:t}),c.jsx("p",{className:"page-desc",children:"这个栏目已经在导航里占好位置，内容还在整理中。先把骨架搭着，学会了再往里填。"})]}),c.jsxs(he.div,{className:"card planned-card",initial:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{duration:.5,ease:[.22,1,.36,1]},children:[c.jsx("div",{className:"planned-orb"}),c.jsx("span",{className:"badge badge-violet",children:"规划中"}),c.jsx("h2",{children:t}),c.jsx("p",{children:"对应「吾界」旧站菜单里的分类，结构先迁过来，内容等你填。 读过的书、学过的知识点，成熟一篇就补一篇进来。"}),c.jsx("button",{className:"btn",onClick:()=>n(-1),children:"← 返回上一页"})]})]})}function Ik(){const e=Tt(),[n,t]=w.useState("full"),[r,i]=w.useState(()=>rw());return w.useEffect(()=>{t(lw()),window.scrollTo(0,0)},[e.pathname]),r?c.jsxs(c.Fragment,{children:[c.jsx(nw,{}),c.jsx(Xt,{mode:"wait",children:c.jsx(ow,{children:c.jsxs(fx,{location:e,children:[c.jsx(ln,{path:"/",element:c.jsx(Cm,{perfMode:n})}),c.jsx(ln,{path:"/portfolio",element:c.jsx(Bw,{})}),c.jsx(ln,{path:"/resume",element:c.jsx(zw,{})}),c.jsx(ln,{path:"/knowledge",element:c.jsx(Jw,{})}),c.jsx(ln,{path:"/links",element:c.jsx(Kw,{})}),c.jsx(ln,{path:"/graph",element:c.jsx(rj,{})}),c.jsx(ln,{path:"/workspace",element:c.jsx(ux,{to:"/studio",replace:!0})}),c.jsx(ln,{path:"/studio",element:c.jsx(bj,{})}),c.jsx(ln,{path:"/apps",element:c.jsx(wk,{})}),c.jsx(ln,{path:"/apps/:id",element:c.jsx(Sk,{})}),c.jsx(ln,{path:"/garden",element:c.jsx(Rj,{})}),c.jsx(ln,{path:"/planned",element:c.jsx(Ak,{})}),c.jsx(ln,{path:"*",element:c.jsx(Cm,{perfMode:n})})]})},e.pathname)}),c.jsx(aw,{}),c.jsx(uw,{mode:n})]}):c.jsx(Pk,{onPass:i})}F1(document.getElementById("root")).render(c.jsx(Sx,{children:c.jsx(Ik,{})}));export{lw as g};
