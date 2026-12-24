(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function gx(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var bd={exports:{}},ca={},Pd={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wg;function sM(){if(Wg)return vt;Wg=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function v(B){return B===null||typeof B!="object"?null:(B=g&&B[g]||B["@@iterator"],typeof B=="function"?B:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function S(B,ie,Ie){this.props=B,this.context=ie,this.refs=E,this.updater=Ie||y}S.prototype.isReactComponent={},S.prototype.setState=function(B,ie){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,ie,"setState")},S.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function _(){}_.prototype=S.prototype;function R(B,ie,Ie){this.props=B,this.context=ie,this.refs=E,this.updater=Ie||y}var b=R.prototype=new _;b.constructor=R,M(b,S.prototype),b.isPureReactComponent=!0;var w=Array.isArray,k=Object.prototype.hasOwnProperty,I={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function O(B,ie,Ie){var Z,de={},Ee=null,Se=null;if(ie!=null)for(Z in ie.ref!==void 0&&(Se=ie.ref),ie.key!==void 0&&(Ee=""+ie.key),ie)k.call(ie,Z)&&!U.hasOwnProperty(Z)&&(de[Z]=ie[Z]);var Re=arguments.length-2;if(Re===1)de.children=Ie;else if(1<Re){for(var Fe=Array(Re),Qe=0;Qe<Re;Qe++)Fe[Qe]=arguments[Qe+2];de.children=Fe}if(B&&B.defaultProps)for(Z in Re=B.defaultProps,Re)de[Z]===void 0&&(de[Z]=Re[Z]);return{$$typeof:n,type:B,key:Ee,ref:Se,props:de,_owner:I.current}}function D(B,ie){return{$$typeof:n,type:B.type,key:ie,ref:B.ref,props:B.props,_owner:B._owner}}function C(B){return typeof B=="object"&&B!==null&&B.$$typeof===n}function V(B){var ie={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(Ie){return ie[Ie]})}var oe=/\/+/g;function Q(B,ie){return typeof B=="object"&&B!==null&&B.key!=null?V(""+B.key):ie.toString(36)}function fe(B,ie,Ie,Z,de){var Ee=typeof B;(Ee==="undefined"||Ee==="boolean")&&(B=null);var Se=!1;if(B===null)Se=!0;else switch(Ee){case"string":case"number":Se=!0;break;case"object":switch(B.$$typeof){case n:case e:Se=!0}}if(Se)return Se=B,de=de(Se),B=Z===""?"."+Q(Se,0):Z,w(de)?(Ie="",B!=null&&(Ie=B.replace(oe,"$&/")+"/"),fe(de,ie,Ie,"",function(Qe){return Qe})):de!=null&&(C(de)&&(de=D(de,Ie+(!de.key||Se&&Se.key===de.key?"":(""+de.key).replace(oe,"$&/")+"/")+B)),ie.push(de)),1;if(Se=0,Z=Z===""?".":Z+":",w(B))for(var Re=0;Re<B.length;Re++){Ee=B[Re];var Fe=Z+Q(Ee,Re);Se+=fe(Ee,ie,Ie,Fe,de)}else if(Fe=v(B),typeof Fe=="function")for(B=Fe.call(B),Re=0;!(Ee=B.next()).done;)Ee=Ee.value,Fe=Z+Q(Ee,Re++),Se+=fe(Ee,ie,Ie,Fe,de);else if(Ee==="object")throw ie=String(B),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return Se}function pe(B,ie,Ie){if(B==null)return B;var Z=[],de=0;return fe(B,Z,"","",function(Ee){return ie.call(Ie,Ee,de++)}),Z}function ce(B){if(B._status===-1){var ie=B._result;ie=ie(),ie.then(function(Ie){(B._status===0||B._status===-1)&&(B._status=1,B._result=Ie)},function(Ie){(B._status===0||B._status===-1)&&(B._status=2,B._result=Ie)}),B._status===-1&&(B._status=0,B._result=ie)}if(B._status===1)return B._result.default;throw B._result}var re={current:null},z={transition:null},ue={ReactCurrentDispatcher:re,ReactCurrentBatchConfig:z,ReactCurrentOwner:I};function se(){throw Error("act(...) is not supported in production builds of React.")}return vt.Children={map:pe,forEach:function(B,ie,Ie){pe(B,function(){ie.apply(this,arguments)},Ie)},count:function(B){var ie=0;return pe(B,function(){ie++}),ie},toArray:function(B){return pe(B,function(ie){return ie})||[]},only:function(B){if(!C(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},vt.Component=S,vt.Fragment=t,vt.Profiler=o,vt.PureComponent=R,vt.StrictMode=r,vt.Suspense=f,vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,vt.act=se,vt.cloneElement=function(B,ie,Ie){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var Z=M({},B.props),de=B.key,Ee=B.ref,Se=B._owner;if(ie!=null){if(ie.ref!==void 0&&(Ee=ie.ref,Se=I.current),ie.key!==void 0&&(de=""+ie.key),B.type&&B.type.defaultProps)var Re=B.type.defaultProps;for(Fe in ie)k.call(ie,Fe)&&!U.hasOwnProperty(Fe)&&(Z[Fe]=ie[Fe]===void 0&&Re!==void 0?Re[Fe]:ie[Fe])}var Fe=arguments.length-2;if(Fe===1)Z.children=Ie;else if(1<Fe){Re=Array(Fe);for(var Qe=0;Qe<Fe;Qe++)Re[Qe]=arguments[Qe+2];Z.children=Re}return{$$typeof:n,type:B.type,key:de,ref:Ee,props:Z,_owner:Se}},vt.createContext=function(B){return B={$$typeof:u,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:l,_context:B},B.Consumer=B},vt.createElement=O,vt.createFactory=function(B){var ie=O.bind(null,B);return ie.type=B,ie},vt.createRef=function(){return{current:null}},vt.forwardRef=function(B){return{$$typeof:c,render:B}},vt.isValidElement=C,vt.lazy=function(B){return{$$typeof:m,_payload:{_status:-1,_result:B},_init:ce}},vt.memo=function(B,ie){return{$$typeof:h,type:B,compare:ie===void 0?null:ie}},vt.startTransition=function(B){var ie=z.transition;z.transition={};try{B()}finally{z.transition=ie}},vt.unstable_act=se,vt.useCallback=function(B,ie){return re.current.useCallback(B,ie)},vt.useContext=function(B){return re.current.useContext(B)},vt.useDebugValue=function(){},vt.useDeferredValue=function(B){return re.current.useDeferredValue(B)},vt.useEffect=function(B,ie){return re.current.useEffect(B,ie)},vt.useId=function(){return re.current.useId()},vt.useImperativeHandle=function(B,ie,Ie){return re.current.useImperativeHandle(B,ie,Ie)},vt.useInsertionEffect=function(B,ie){return re.current.useInsertionEffect(B,ie)},vt.useLayoutEffect=function(B,ie){return re.current.useLayoutEffect(B,ie)},vt.useMemo=function(B,ie){return re.current.useMemo(B,ie)},vt.useReducer=function(B,ie,Ie){return re.current.useReducer(B,ie,Ie)},vt.useRef=function(B){return re.current.useRef(B)},vt.useState=function(B){return re.current.useState(B)},vt.useSyncExternalStore=function(B,ie,Ie){return re.current.useSyncExternalStore(B,ie,Ie)},vt.useTransition=function(){return re.current.useTransition()},vt.version="18.3.1",vt}var jg;function Rh(){return jg||(jg=1,Pd.exports=sM()),Pd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xg;function oM(){if(Xg)return ca;Xg=1;var n=Rh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(c,f,h){var m,g={},v=null,y=null;h!==void 0&&(v=""+h),f.key!==void 0&&(v=""+f.key),f.ref!==void 0&&(y=f.ref);for(m in f)r.call(f,m)&&!l.hasOwnProperty(m)&&(g[m]=f[m]);if(c&&c.defaultProps)for(m in f=c.defaultProps,f)g[m]===void 0&&(g[m]=f[m]);return{$$typeof:e,type:c,key:v,ref:y,props:g,_owner:o.current}}return ca.Fragment=t,ca.jsx=u,ca.jsxs=u,ca}var qg;function aM(){return qg||(qg=1,bd.exports=oM()),bd.exports}var N=aM(),he=Rh();const lM=gx(he);var ql={},Dd={exports:{}},In={},Ld={exports:{}},Nd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yg;function uM(){return Yg||(Yg=1,(function(n){function e(z,ue){var se=z.length;z.push(ue);e:for(;0<se;){var B=se-1>>>1,ie=z[B];if(0<o(ie,ue))z[B]=ue,z[se]=ie,se=B;else break e}}function t(z){return z.length===0?null:z[0]}function r(z){if(z.length===0)return null;var ue=z[0],se=z.pop();if(se!==ue){z[0]=se;e:for(var B=0,ie=z.length,Ie=ie>>>1;B<Ie;){var Z=2*(B+1)-1,de=z[Z],Ee=Z+1,Se=z[Ee];if(0>o(de,se))Ee<ie&&0>o(Se,de)?(z[B]=Se,z[Ee]=se,B=Ee):(z[B]=de,z[Z]=se,B=Z);else if(Ee<ie&&0>o(Se,se))z[B]=Se,z[Ee]=se,B=Ee;else break e}}return ue}function o(z,ue){var se=z.sortIndex-ue.sortIndex;return se!==0?se:z.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;n.unstable_now=function(){return l.now()}}else{var u=Date,c=u.now();n.unstable_now=function(){return u.now()-c}}var f=[],h=[],m=1,g=null,v=3,y=!1,M=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function b(z){for(var ue=t(h);ue!==null;){if(ue.callback===null)r(h);else if(ue.startTime<=z)r(h),ue.sortIndex=ue.expirationTime,e(f,ue);else break;ue=t(h)}}function w(z){if(E=!1,b(z),!M)if(t(f)!==null)M=!0,ce(k);else{var ue=t(h);ue!==null&&re(w,ue.startTime-z)}}function k(z,ue){M=!1,E&&(E=!1,_(O),O=-1),y=!0;var se=v;try{for(b(ue),g=t(f);g!==null&&(!(g.expirationTime>ue)||z&&!V());){var B=g.callback;if(typeof B=="function"){g.callback=null,v=g.priorityLevel;var ie=B(g.expirationTime<=ue);ue=n.unstable_now(),typeof ie=="function"?g.callback=ie:g===t(f)&&r(f),b(ue)}else r(f);g=t(f)}if(g!==null)var Ie=!0;else{var Z=t(h);Z!==null&&re(w,Z.startTime-ue),Ie=!1}return Ie}finally{g=null,v=se,y=!1}}var I=!1,U=null,O=-1,D=5,C=-1;function V(){return!(n.unstable_now()-C<D)}function oe(){if(U!==null){var z=n.unstable_now();C=z;var ue=!0;try{ue=U(!0,z)}finally{ue?Q():(I=!1,U=null)}}else I=!1}var Q;if(typeof R=="function")Q=function(){R(oe)};else if(typeof MessageChannel<"u"){var fe=new MessageChannel,pe=fe.port2;fe.port1.onmessage=oe,Q=function(){pe.postMessage(null)}}else Q=function(){S(oe,0)};function ce(z){U=z,I||(I=!0,Q())}function re(z,ue){O=S(function(){z(n.unstable_now())},ue)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(z){z.callback=null},n.unstable_continueExecution=function(){M||y||(M=!0,ce(k))},n.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<z?Math.floor(1e3/z):5},n.unstable_getCurrentPriorityLevel=function(){return v},n.unstable_getFirstCallbackNode=function(){return t(f)},n.unstable_next=function(z){switch(v){case 1:case 2:case 3:var ue=3;break;default:ue=v}var se=v;v=ue;try{return z()}finally{v=se}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(z,ue){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var se=v;v=z;try{return ue()}finally{v=se}},n.unstable_scheduleCallback=function(z,ue,se){var B=n.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?B+se:B):se=B,z){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=se+ie,z={id:m++,callback:ue,priorityLevel:z,startTime:se,expirationTime:ie,sortIndex:-1},se>B?(z.sortIndex=se,e(h,z),t(f)===null&&z===t(h)&&(E?(_(O),O=-1):E=!0,re(w,se-B))):(z.sortIndex=ie,e(f,z),M||y||(M=!0,ce(k))),z},n.unstable_shouldYield=V,n.unstable_wrapCallback=function(z){var ue=v;return function(){var se=v;v=ue;try{return z.apply(this,arguments)}finally{v=se}}}})(Nd)),Nd}var $g;function cM(){return $g||($g=1,Ld.exports=uM()),Ld.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kg;function dM(){if(Kg)return In;Kg=1;var n=Rh(),e=cM();function t(i){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+i,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(i,s){u(i,s),u(i+"Capture",s)}function u(i,s){for(o[i]=s,i=0;i<s.length;i++)r.add(s[i])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function v(i){return f.call(g,i)?!0:f.call(m,i)?!1:h.test(i)?g[i]=!0:(m[i]=!0,!1)}function y(i,s,a,d){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return d?!1:a!==null?!a.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function M(i,s,a,d){if(s===null||typeof s>"u"||y(i,s,a,d))return!0;if(d)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function E(i,s,a,d,p,x,T){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=d,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=i,this.type=s,this.sanitizeURL=x,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){S[i]=new E(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var s=i[0];S[s]=new E(s,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){S[i]=new E(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){S[i]=new E(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){S[i]=new E(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){S[i]=new E(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){S[i]=new E(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){S[i]=new E(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){S[i]=new E(i,5,!1,i.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function R(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var s=i.replace(_,R);S[s]=new E(s,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var s=i.replace(_,R);S[s]=new E(s,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var s=i.replace(_,R);S[s]=new E(s,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){S[i]=new E(i,1,!1,i.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){S[i]=new E(i,1,!1,i.toLowerCase(),null,!0,!0)});function b(i,s,a,d){var p=S.hasOwnProperty(s)?S[s]:null;(p!==null?p.type!==0:d||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(M(s,a,p,d)&&(a=null),d||p===null?v(s)&&(a===null?i.removeAttribute(s):i.setAttribute(s,""+a)):p.mustUseProperty?i[p.propertyName]=a===null?p.type===3?!1:"":a:(s=p.attributeName,d=p.attributeNamespace,a===null?i.removeAttribute(s):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,d?i.setAttributeNS(d,s,a):i.setAttribute(s,a))))}var w=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,k=Symbol.for("react.element"),I=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),D=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),V=Symbol.for("react.context"),oe=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),fe=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),re=Symbol.for("react.offscreen"),z=Symbol.iterator;function ue(i){return i===null||typeof i!="object"?null:(i=z&&i[z]||i["@@iterator"],typeof i=="function"?i:null)}var se=Object.assign,B;function ie(i){if(B===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);B=s&&s[1]||""}return`
`+B+i}var Ie=!1;function Z(i,s){if(!i||Ie)return"";Ie=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(J){var d=J}Reflect.construct(i,[],s)}else{try{s.call()}catch(J){d=J}i.call(s.prototype)}else{try{throw Error()}catch(J){d=J}i()}}catch(J){if(J&&d&&typeof J.stack=="string"){for(var p=J.stack.split(`
`),x=d.stack.split(`
`),T=p.length-1,F=x.length-1;1<=T&&0<=F&&p[T]!==x[F];)F--;for(;1<=T&&0<=F;T--,F--)if(p[T]!==x[F]){if(T!==1||F!==1)do if(T--,F--,0>F||p[T]!==x[F]){var G=`
`+p[T].replace(" at new "," at ");return i.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",i.displayName)),G}while(1<=T&&0<=F);break}}}finally{Ie=!1,Error.prepareStackTrace=a}return(i=i?i.displayName||i.name:"")?ie(i):""}function de(i){switch(i.tag){case 5:return ie(i.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return i=Z(i.type,!1),i;case 11:return i=Z(i.type.render,!1),i;case 1:return i=Z(i.type,!0),i;default:return""}}function Ee(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case U:return"Fragment";case I:return"Portal";case D:return"Profiler";case O:return"StrictMode";case Q:return"Suspense";case fe:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case V:return(i.displayName||"Context")+".Consumer";case C:return(i._context.displayName||"Context")+".Provider";case oe:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case pe:return s=i.displayName||null,s!==null?s:Ee(i.type)||"Memo";case ce:s=i._payload,i=i._init;try{return Ee(i(s))}catch{}}return null}function Se(i){var s=i.type;switch(i.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=s.render,i=i.displayName||i.name||"",s.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(s);case 8:return s===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Re(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Fe(i){var s=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function Qe(i){var s=Fe(i)?"checked":"value",a=Object.getOwnPropertyDescriptor(i.constructor.prototype,s),d=""+i[s];if(!i.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,x=a.set;return Object.defineProperty(i,s,{configurable:!0,get:function(){return p.call(this)},set:function(T){d=""+T,x.call(this,T)}}),Object.defineProperty(i,s,{enumerable:a.enumerable}),{getValue:function(){return d},setValue:function(T){d=""+T},stopTracking:function(){i._valueTracker=null,delete i[s]}}}}function At(i){i._valueTracker||(i._valueTracker=Qe(i))}function le(i){if(!i)return!1;var s=i._valueTracker;if(!s)return!0;var a=s.getValue(),d="";return i&&(d=Fe(i)?i.checked?"true":"false":i.value),i=d,i!==a?(s.setValue(i),!0):!1}function Be(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function H(i,s){var a=s.checked;return se({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??i._wrapperState.initialChecked})}function yt(i,s){var a=s.defaultValue==null?"":s.defaultValue,d=s.checked!=null?s.checked:s.defaultChecked;a=Re(s.value!=null?s.value:a),i._wrapperState={initialChecked:d,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function ot(i,s){s=s.checked,s!=null&&b(i,"checked",s,!1)}function ft(i,s){ot(i,s);var a=Re(s.value),d=s.type;if(a!=null)d==="number"?(a===0&&i.value===""||i.value!=a)&&(i.value=""+a):i.value!==""+a&&(i.value=""+a);else if(d==="submit"||d==="reset"){i.removeAttribute("value");return}s.hasOwnProperty("value")?lt(i,s.type,a):s.hasOwnProperty("defaultValue")&&lt(i,s.type,Re(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(i.defaultChecked=!!s.defaultChecked)}function je(i,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var d=s.type;if(!(d!=="submit"&&d!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+i._wrapperState.initialValue,a||s===i.value||(i.value=s),i.defaultValue=s}a=i.name,a!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,a!==""&&(i.name=a)}function lt(i,s,a){(s!=="number"||Be(i.ownerDocument)!==i)&&(a==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+a&&(i.defaultValue=""+a))}var Xe=Array.isArray;function L(i,s,a,d){if(i=i.options,s){s={};for(var p=0;p<a.length;p++)s["$"+a[p]]=!0;for(a=0;a<i.length;a++)p=s.hasOwnProperty("$"+i[a].value),i[a].selected!==p&&(i[a].selected=p),p&&d&&(i[a].defaultSelected=!0)}else{for(a=""+Re(a),s=null,p=0;p<i.length;p++){if(i[p].value===a){i[p].selected=!0,d&&(i[p].defaultSelected=!0);return}s!==null||i[p].disabled||(s=i[p])}s!==null&&(s.selected=!0)}}function A(i,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return se({},s,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function K(i,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(t(92));if(Xe(a)){if(1<a.length)throw Error(t(93));a=a[0]}s=a}s==null&&(s=""),a=s}i._wrapperState={initialValue:Re(a)}}function ve(i,s){var a=Re(s.value),d=Re(s.defaultValue);a!=null&&(a=""+a,a!==i.value&&(i.value=a),s.defaultValue==null&&i.defaultValue!==a&&(i.defaultValue=a)),d!=null&&(i.defaultValue=""+d)}function _e(i){var s=i.textContent;s===i._wrapperState.initialValue&&s!==""&&s!==null&&(i.value=s)}function me(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qe(i,s){return i==null||i==="http://www.w3.org/1999/xhtml"?me(s):i==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var be,Oe=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,d,p){MSApp.execUnsafeLocalFunction(function(){return i(s,a,d,p)})}:i})(function(i,s){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=s;else{for(be=be||document.createElement("div"),be.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=be.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;s.firstChild;)i.appendChild(s.firstChild)}});function mt(i,s){if(s){var a=i.firstChild;if(a&&a===i.lastChild&&a.nodeType===3){a.nodeValue=s;return}}i.textContent=s}var Te={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ze=["Webkit","ms","Moz","O"];Object.keys(Te).forEach(function(i){ze.forEach(function(s){s=s+i.charAt(0).toUpperCase()+i.substring(1),Te[s]=Te[i]})});function tt(i,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||Te.hasOwnProperty(i)&&Te[i]?(""+s).trim():s+"px"}function it(i,s){i=i.style;for(var a in s)if(s.hasOwnProperty(a)){var d=a.indexOf("--")===0,p=tt(a,s[a],d);a==="float"&&(a="cssFloat"),d?i.setProperty(a,p):i[a]=p}}var Ve=se({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gt(i,s){if(s){if(Ve[i]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function ut(i,s){if(i.indexOf("-")===-1)return typeof s.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=null;function j(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var Pe=null,ae=null,ge=null;function Ne(i){if(i=$o(i)){if(typeof Pe!="function")throw Error(t(280));var s=i.stateNode;s&&(s=ll(s),Pe(i.stateNode,i.type,s))}}function Le(i){ae?ge?ge.push(i):ge=[i]:ae=i}function ct(){if(ae){var i=ae,s=ge;if(ge=ae=null,Ne(i),s)for(i=0;i<s.length;i++)Ne(s[i])}}function Ot(i,s){return i(s)}function Qt(){}var St=!1;function Cn(i,s,a){if(St)return i(s,a);St=!0;try{return Ot(i,s,a)}finally{St=!1,(ae!==null||ge!==null)&&(Qt(),ct())}}function Mn(i,s){var a=i.stateNode;if(a===null)return null;var d=ll(a);if(d===null)return null;a=d[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(i=i.type,d=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!d;break e;default:i=!1}if(i)return null;if(a&&typeof a!="function")throw Error(t(231,s,typeof a));return a}var ws=!1;if(c)try{var lr={};Object.defineProperty(lr,"passive",{get:function(){ws=!0}}),window.addEventListener("test",lr,lr),window.removeEventListener("test",lr,lr)}catch{ws=!1}function Ui(i,s,a,d,p,x,T,F,G){var J=Array.prototype.slice.call(arguments,3);try{s.apply(a,J)}catch(ye){this.onError(ye)}}var Fi=!1,jr=null,Xr=!1,ur=null,Ha={onError:function(i){Fi=!0,jr=i}};function As(i,s,a,d,p,x,T,F,G){Fi=!1,jr=null,Ui.apply(Ha,arguments)}function Ga(i,s,a,d,p,x,T,F,G){if(As.apply(this,arguments),Fi){if(Fi){var J=jr;Fi=!1,jr=null}else throw Error(t(198));Xr||(Xr=!0,ur=J)}}function Mi(i){var s=i,a=i;if(i.alternate)for(;s.return;)s=s.return;else{i=s;do s=i,(s.flags&4098)!==0&&(a=s.return),i=s.return;while(i)}return s.tag===3?a:null}function Wa(i){if(i.tag===13){var s=i.memoizedState;if(s===null&&(i=i.alternate,i!==null&&(s=i.memoizedState)),s!==null)return s.dehydrated}return null}function ja(i){if(Mi(i)!==i)throw Error(t(188))}function Zu(i){var s=i.alternate;if(!s){if(s=Mi(i),s===null)throw Error(t(188));return s!==i?null:i}for(var a=i,d=s;;){var p=a.return;if(p===null)break;var x=p.alternate;if(x===null){if(d=p.return,d!==null){a=d;continue}break}if(p.child===x.child){for(x=p.child;x;){if(x===a)return ja(p),i;if(x===d)return ja(p),s;x=x.sibling}throw Error(t(188))}if(a.return!==d.return)a=p,d=x;else{for(var T=!1,F=p.child;F;){if(F===a){T=!0,a=p,d=x;break}if(F===d){T=!0,d=p,a=x;break}F=F.sibling}if(!T){for(F=x.child;F;){if(F===a){T=!0,a=x,d=p;break}if(F===d){T=!0,d=x,a=p;break}F=F.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==d)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?i:s}function P(i){return i=Zu(i),i!==null?X(i):null}function X(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var s=X(i);if(s!==null)return s;i=i.sibling}return null}var te=e.unstable_scheduleCallback,ne=e.unstable_cancelCallback,q=e.unstable_shouldYield,Ce=e.unstable_requestPaint,we=e.unstable_now,Ye=e.unstable_getCurrentPriorityLevel,Ge=e.unstable_ImmediatePriority,rt=e.unstable_UserBlockingPriority,at=e.unstable_NormalPriority,$e=e.unstable_LowPriority,_t=e.unstable_IdlePriority,Ct=null,xt=null;function fn(i){if(xt&&typeof xt.onCommitFiberRoot=="function")try{xt.onCommitFiberRoot(Ct,i,void 0,(i.current.flags&128)===128)}catch{}}var dt=Math.clz32?Math.clz32:Tt,Ze=Math.log,ai=Math.LN2;function Tt(i){return i>>>=0,i===0?32:31-(Ze(i)/ai|0)|0}var hn=64,li=4194304;function Jt(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function Ei(i,s){var a=i.pendingLanes;if(a===0)return 0;var d=0,p=i.suspendedLanes,x=i.pingedLanes,T=a&268435455;if(T!==0){var F=T&~p;F!==0?d=Jt(F):(x&=T,x!==0&&(d=Jt(x)))}else T=a&~p,T!==0?d=Jt(T):x!==0&&(d=Jt(x));if(d===0)return 0;if(s!==0&&s!==d&&(s&p)===0&&(p=d&-d,x=s&-s,p>=x||p===16&&(x&4194240)!==0))return s;if((d&4)!==0&&(d|=a&16),s=i.entangledLanes,s!==0)for(i=i.entanglements,s&=d;0<s;)a=31-dt(s),p=1<<a,d|=i[a],s&=~p;return d}function It(i,s){switch(i){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Yn(i,s){for(var a=i.suspendedLanes,d=i.pingedLanes,p=i.expirationTimes,x=i.pendingLanes;0<x;){var T=31-dt(x),F=1<<T,G=p[T];G===-1?((F&a)===0||(F&d)!==0)&&(p[T]=It(F,s)):G<=s&&(i.expiredLanes|=F),x&=~F}}function Oi(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function En(){var i=hn;return hn<<=1,(hn&4194240)===0&&(hn=64),i}function $n(i){for(var s=[],a=0;31>a;a++)s.push(i);return s}function Rn(i,s,a){i.pendingLanes|=s,s!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,s=31-dt(s),i[s]=a}function Xa(i,s){var a=i.pendingLanes&~s;i.pendingLanes=s,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=s,i.mutableReadLanes&=s,i.entangledLanes&=s,s=i.entanglements;var d=i.eventTimes;for(i=i.expirationTimes;0<a;){var p=31-dt(a),x=1<<p;s[p]=0,d[p]=-1,i[p]=-1,a&=~x}}function Qu(i,s){var a=i.entangledLanes|=s;for(i=i.entanglements;a;){var d=31-dt(a),p=1<<d;p&s|i[d]&s&&(i[d]|=s),a&=~p}}var Dt=0;function Mp(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var Ep,Ju,Tp,wp,Ap,ec=!1,qa=[],cr=null,dr=null,fr=null,No=new Map,Io=new Map,hr=[],Cy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Cp(i,s){switch(i){case"focusin":case"focusout":cr=null;break;case"dragenter":case"dragleave":dr=null;break;case"mouseover":case"mouseout":fr=null;break;case"pointerover":case"pointerout":No.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Io.delete(s.pointerId)}}function Uo(i,s,a,d,p,x){return i===null||i.nativeEvent!==x?(i={blockedOn:s,domEventName:a,eventSystemFlags:d,nativeEvent:x,targetContainers:[p]},s!==null&&(s=$o(s),s!==null&&Ju(s)),i):(i.eventSystemFlags|=d,s=i.targetContainers,p!==null&&s.indexOf(p)===-1&&s.push(p),i)}function Ry(i,s,a,d,p){switch(s){case"focusin":return cr=Uo(cr,i,s,a,d,p),!0;case"dragenter":return dr=Uo(dr,i,s,a,d,p),!0;case"mouseover":return fr=Uo(fr,i,s,a,d,p),!0;case"pointerover":var x=p.pointerId;return No.set(x,Uo(No.get(x)||null,i,s,a,d,p)),!0;case"gotpointercapture":return x=p.pointerId,Io.set(x,Uo(Io.get(x)||null,i,s,a,d,p)),!0}return!1}function Rp(i){var s=qr(i.target);if(s!==null){var a=Mi(s);if(a!==null){if(s=a.tag,s===13){if(s=Wa(a),s!==null){i.blockedOn=s,Ap(i.priority,function(){Tp(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){i.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}i.blockedOn=null}function Ya(i){if(i.blockedOn!==null)return!1;for(var s=i.targetContainers;0<s.length;){var a=nc(i.domEventName,i.eventSystemFlags,s[0],i.nativeEvent);if(a===null){a=i.nativeEvent;var d=new a.constructor(a.type,a);Pt=d,a.target.dispatchEvent(d),Pt=null}else return s=$o(a),s!==null&&Ju(s),i.blockedOn=a,!1;s.shift()}return!0}function bp(i,s,a){Ya(i)&&a.delete(s)}function by(){ec=!1,cr!==null&&Ya(cr)&&(cr=null),dr!==null&&Ya(dr)&&(dr=null),fr!==null&&Ya(fr)&&(fr=null),No.forEach(bp),Io.forEach(bp)}function Fo(i,s){i.blockedOn===s&&(i.blockedOn=null,ec||(ec=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,by)))}function Oo(i){function s(p){return Fo(p,i)}if(0<qa.length){Fo(qa[0],i);for(var a=1;a<qa.length;a++){var d=qa[a];d.blockedOn===i&&(d.blockedOn=null)}}for(cr!==null&&Fo(cr,i),dr!==null&&Fo(dr,i),fr!==null&&Fo(fr,i),No.forEach(s),Io.forEach(s),a=0;a<hr.length;a++)d=hr[a],d.blockedOn===i&&(d.blockedOn=null);for(;0<hr.length&&(a=hr[0],a.blockedOn===null);)Rp(a),a.blockedOn===null&&hr.shift()}var Cs=w.ReactCurrentBatchConfig,$a=!0;function Py(i,s,a,d){var p=Dt,x=Cs.transition;Cs.transition=null;try{Dt=1,tc(i,s,a,d)}finally{Dt=p,Cs.transition=x}}function Dy(i,s,a,d){var p=Dt,x=Cs.transition;Cs.transition=null;try{Dt=4,tc(i,s,a,d)}finally{Dt=p,Cs.transition=x}}function tc(i,s,a,d){if($a){var p=nc(i,s,a,d);if(p===null)_c(i,s,d,Ka,a),Cp(i,d);else if(Ry(p,i,s,a,d))d.stopPropagation();else if(Cp(i,d),s&4&&-1<Cy.indexOf(i)){for(;p!==null;){var x=$o(p);if(x!==null&&Ep(x),x=nc(i,s,a,d),x===null&&_c(i,s,d,Ka,a),x===p)break;p=x}p!==null&&d.stopPropagation()}else _c(i,s,d,null,a)}}var Ka=null;function nc(i,s,a,d){if(Ka=null,i=j(d),i=qr(i),i!==null)if(s=Mi(i),s===null)i=null;else if(a=s.tag,a===13){if(i=Wa(s),i!==null)return i;i=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;i=null}else s!==i&&(i=null);return Ka=i,null}function Pp(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ye()){case Ge:return 1;case rt:return 4;case at:case $e:return 16;case _t:return 536870912;default:return 16}default:return 16}}var pr=null,ic=null,Za=null;function Dp(){if(Za)return Za;var i,s=ic,a=s.length,d,p="value"in pr?pr.value:pr.textContent,x=p.length;for(i=0;i<a&&s[i]===p[i];i++);var T=a-i;for(d=1;d<=T&&s[a-d]===p[x-d];d++);return Za=p.slice(i,1<d?1-d:void 0)}function Qa(i){var s=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&s===13&&(i=13)):i=s,i===10&&(i=13),32<=i||i===13?i:0}function Ja(){return!0}function Lp(){return!1}function Bn(i){function s(a,d,p,x,T){this._reactName=a,this._targetInst=p,this.type=d,this.nativeEvent=x,this.target=T,this.currentTarget=null;for(var F in i)i.hasOwnProperty(F)&&(a=i[F],this[F]=a?a(x):x[F]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?Ja:Lp,this.isPropagationStopped=Lp,this}return se(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ja)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ja)},persist:function(){},isPersistent:Ja}),s}var Rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rc=Bn(Rs),ko=se({},Rs,{view:0,detail:0}),Ly=Bn(ko),sc,oc,Bo,el=se({},ko,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lc,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Bo&&(Bo&&i.type==="mousemove"?(sc=i.screenX-Bo.screenX,oc=i.screenY-Bo.screenY):oc=sc=0,Bo=i),sc)},movementY:function(i){return"movementY"in i?i.movementY:oc}}),Np=Bn(el),Ny=se({},el,{dataTransfer:0}),Iy=Bn(Ny),Uy=se({},ko,{relatedTarget:0}),ac=Bn(Uy),Fy=se({},Rs,{animationName:0,elapsedTime:0,pseudoElement:0}),Oy=Bn(Fy),ky=se({},Rs,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),By=Bn(ky),zy=se({},Rs,{data:0}),Ip=Bn(zy),Vy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Hy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Wy(i){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(i):(i=Gy[i])?!!s[i]:!1}function lc(){return Wy}var jy=se({},ko,{key:function(i){if(i.key){var s=Vy[i.key]||i.key;if(s!=="Unidentified")return s}return i.type==="keypress"?(i=Qa(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?Hy[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lc,charCode:function(i){return i.type==="keypress"?Qa(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?Qa(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),Xy=Bn(jy),qy=se({},el,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Up=Bn(qy),Yy=se({},ko,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lc}),$y=Bn(Yy),Ky=se({},Rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zy=Bn(Ky),Qy=se({},el,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),Jy=Bn(Qy),eS=[9,13,27,32],uc=c&&"CompositionEvent"in window,zo=null;c&&"documentMode"in document&&(zo=document.documentMode);var tS=c&&"TextEvent"in window&&!zo,Fp=c&&(!uc||zo&&8<zo&&11>=zo),Op=" ",kp=!1;function Bp(i,s){switch(i){case"keyup":return eS.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zp(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var bs=!1;function nS(i,s){switch(i){case"compositionend":return zp(s);case"keypress":return s.which!==32?null:(kp=!0,Op);case"textInput":return i=s.data,i===Op&&kp?null:i;default:return null}}function iS(i,s){if(bs)return i==="compositionend"||!uc&&Bp(i,s)?(i=Dp(),Za=ic=pr=null,bs=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return Fp&&s.locale!=="ko"?null:s.data;default:return null}}var rS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vp(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s==="input"?!!rS[i.type]:s==="textarea"}function Hp(i,s,a,d){Le(d),s=sl(s,"onChange"),0<s.length&&(a=new rc("onChange","change",null,a,d),i.push({event:a,listeners:s}))}var Vo=null,Ho=null;function sS(i){om(i,0)}function tl(i){var s=Is(i);if(le(s))return i}function oS(i,s){if(i==="change")return s}var Gp=!1;if(c){var cc;if(c){var dc="oninput"in document;if(!dc){var Wp=document.createElement("div");Wp.setAttribute("oninput","return;"),dc=typeof Wp.oninput=="function"}cc=dc}else cc=!1;Gp=cc&&(!document.documentMode||9<document.documentMode)}function jp(){Vo&&(Vo.detachEvent("onpropertychange",Xp),Ho=Vo=null)}function Xp(i){if(i.propertyName==="value"&&tl(Ho)){var s=[];Hp(s,Ho,i,j(i)),Cn(sS,s)}}function aS(i,s,a){i==="focusin"?(jp(),Vo=s,Ho=a,Vo.attachEvent("onpropertychange",Xp)):i==="focusout"&&jp()}function lS(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return tl(Ho)}function uS(i,s){if(i==="click")return tl(s)}function cS(i,s){if(i==="input"||i==="change")return tl(s)}function dS(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}var ui=typeof Object.is=="function"?Object.is:dS;function Go(i,s){if(ui(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var a=Object.keys(i),d=Object.keys(s);if(a.length!==d.length)return!1;for(d=0;d<a.length;d++){var p=a[d];if(!f.call(s,p)||!ui(i[p],s[p]))return!1}return!0}function qp(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function Yp(i,s){var a=qp(i);i=0;for(var d;a;){if(a.nodeType===3){if(d=i+a.textContent.length,i<=s&&d>=s)return{node:a,offset:s-i};i=d}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=qp(a)}}function $p(i,s){return i&&s?i===s?!0:i&&i.nodeType===3?!1:s&&s.nodeType===3?$p(i,s.parentNode):"contains"in i?i.contains(s):i.compareDocumentPosition?!!(i.compareDocumentPosition(s)&16):!1:!1}function Kp(){for(var i=window,s=Be();s instanceof i.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)i=s.contentWindow;else break;s=Be(i.document)}return s}function fc(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s&&(s==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||s==="textarea"||i.contentEditable==="true")}function fS(i){var s=Kp(),a=i.focusedElem,d=i.selectionRange;if(s!==a&&a&&a.ownerDocument&&$p(a.ownerDocument.documentElement,a)){if(d!==null&&fc(a)){if(s=d.start,i=d.end,i===void 0&&(i=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(i,a.value.length);else if(i=(s=a.ownerDocument||document)&&s.defaultView||window,i.getSelection){i=i.getSelection();var p=a.textContent.length,x=Math.min(d.start,p);d=d.end===void 0?x:Math.min(d.end,p),!i.extend&&x>d&&(p=d,d=x,x=p),p=Yp(a,x);var T=Yp(a,d);p&&T&&(i.rangeCount!==1||i.anchorNode!==p.node||i.anchorOffset!==p.offset||i.focusNode!==T.node||i.focusOffset!==T.offset)&&(s=s.createRange(),s.setStart(p.node,p.offset),i.removeAllRanges(),x>d?(i.addRange(s),i.extend(T.node,T.offset)):(s.setEnd(T.node,T.offset),i.addRange(s)))}}for(s=[],i=a;i=i.parentNode;)i.nodeType===1&&s.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)i=s[a],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var hS=c&&"documentMode"in document&&11>=document.documentMode,Ps=null,hc=null,Wo=null,pc=!1;function Zp(i,s,a){var d=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;pc||Ps==null||Ps!==Be(d)||(d=Ps,"selectionStart"in d&&fc(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),Wo&&Go(Wo,d)||(Wo=d,d=sl(hc,"onSelect"),0<d.length&&(s=new rc("onSelect","select",null,s,a),i.push({event:s,listeners:d}),s.target=Ps)))}function nl(i,s){var a={};return a[i.toLowerCase()]=s.toLowerCase(),a["Webkit"+i]="webkit"+s,a["Moz"+i]="moz"+s,a}var Ds={animationend:nl("Animation","AnimationEnd"),animationiteration:nl("Animation","AnimationIteration"),animationstart:nl("Animation","AnimationStart"),transitionend:nl("Transition","TransitionEnd")},mc={},Qp={};c&&(Qp=document.createElement("div").style,"AnimationEvent"in window||(delete Ds.animationend.animation,delete Ds.animationiteration.animation,delete Ds.animationstart.animation),"TransitionEvent"in window||delete Ds.transitionend.transition);function il(i){if(mc[i])return mc[i];if(!Ds[i])return i;var s=Ds[i],a;for(a in s)if(s.hasOwnProperty(a)&&a in Qp)return mc[i]=s[a];return i}var Jp=il("animationend"),em=il("animationiteration"),tm=il("animationstart"),nm=il("transitionend"),im=new Map,rm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mr(i,s){im.set(i,s),l(s,[i])}for(var gc=0;gc<rm.length;gc++){var vc=rm[gc],pS=vc.toLowerCase(),mS=vc[0].toUpperCase()+vc.slice(1);mr(pS,"on"+mS)}mr(Jp,"onAnimationEnd"),mr(em,"onAnimationIteration"),mr(tm,"onAnimationStart"),mr("dblclick","onDoubleClick"),mr("focusin","onFocus"),mr("focusout","onBlur"),mr(nm,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gS=new Set("cancel close invalid load scroll toggle".split(" ").concat(jo));function sm(i,s,a){var d=i.type||"unknown-event";i.currentTarget=a,Ga(d,s,void 0,i),i.currentTarget=null}function om(i,s){s=(s&4)!==0;for(var a=0;a<i.length;a++){var d=i[a],p=d.event;d=d.listeners;e:{var x=void 0;if(s)for(var T=d.length-1;0<=T;T--){var F=d[T],G=F.instance,J=F.currentTarget;if(F=F.listener,G!==x&&p.isPropagationStopped())break e;sm(p,F,J),x=G}else for(T=0;T<d.length;T++){if(F=d[T],G=F.instance,J=F.currentTarget,F=F.listener,G!==x&&p.isPropagationStopped())break e;sm(p,F,J),x=G}}}if(Xr)throw i=ur,Xr=!1,ur=null,i}function kt(i,s){var a=s[wc];a===void 0&&(a=s[wc]=new Set);var d=i+"__bubble";a.has(d)||(am(s,i,2,!1),a.add(d))}function xc(i,s,a){var d=0;s&&(d|=4),am(a,i,d,s)}var rl="_reactListening"+Math.random().toString(36).slice(2);function Xo(i){if(!i[rl]){i[rl]=!0,r.forEach(function(a){a!=="selectionchange"&&(gS.has(a)||xc(a,!1,i),xc(a,!0,i))});var s=i.nodeType===9?i:i.ownerDocument;s===null||s[rl]||(s[rl]=!0,xc("selectionchange",!1,s))}}function am(i,s,a,d){switch(Pp(s)){case 1:var p=Py;break;case 4:p=Dy;break;default:p=tc}a=p.bind(null,s,a,i),p=void 0,!ws||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(p=!0),d?p!==void 0?i.addEventListener(s,a,{capture:!0,passive:p}):i.addEventListener(s,a,!0):p!==void 0?i.addEventListener(s,a,{passive:p}):i.addEventListener(s,a,!1)}function _c(i,s,a,d,p){var x=d;if((s&1)===0&&(s&2)===0&&d!==null)e:for(;;){if(d===null)return;var T=d.tag;if(T===3||T===4){var F=d.stateNode.containerInfo;if(F===p||F.nodeType===8&&F.parentNode===p)break;if(T===4)for(T=d.return;T!==null;){var G=T.tag;if((G===3||G===4)&&(G=T.stateNode.containerInfo,G===p||G.nodeType===8&&G.parentNode===p))return;T=T.return}for(;F!==null;){if(T=qr(F),T===null)return;if(G=T.tag,G===5||G===6){d=x=T;continue e}F=F.parentNode}}d=d.return}Cn(function(){var J=x,ye=j(a),Me=[];e:{var xe=im.get(i);if(xe!==void 0){var Ue=rc,He=i;switch(i){case"keypress":if(Qa(a)===0)break e;case"keydown":case"keyup":Ue=Xy;break;case"focusin":He="focus",Ue=ac;break;case"focusout":He="blur",Ue=ac;break;case"beforeblur":case"afterblur":Ue=ac;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ue=Np;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ue=Iy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ue=$y;break;case Jp:case em:case tm:Ue=Oy;break;case nm:Ue=Zy;break;case"scroll":Ue=Ly;break;case"wheel":Ue=Jy;break;case"copy":case"cut":case"paste":Ue=By;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ue=Up}var We=(s&4)!==0,Xt=!We&&i==="scroll",Y=We?xe!==null?xe+"Capture":null:xe;We=[];for(var W=J,$;W!==null;){$=W;var Ae=$.stateNode;if($.tag===5&&Ae!==null&&($=Ae,Y!==null&&(Ae=Mn(W,Y),Ae!=null&&We.push(qo(W,Ae,$)))),Xt)break;W=W.return}0<We.length&&(xe=new Ue(xe,He,null,a,ye),Me.push({event:xe,listeners:We}))}}if((s&7)===0){e:{if(xe=i==="mouseover"||i==="pointerover",Ue=i==="mouseout"||i==="pointerout",xe&&a!==Pt&&(He=a.relatedTarget||a.fromElement)&&(qr(He)||He[ki]))break e;if((Ue||xe)&&(xe=ye.window===ye?ye:(xe=ye.ownerDocument)?xe.defaultView||xe.parentWindow:window,Ue?(He=a.relatedTarget||a.toElement,Ue=J,He=He?qr(He):null,He!==null&&(Xt=Mi(He),He!==Xt||He.tag!==5&&He.tag!==6)&&(He=null)):(Ue=null,He=J),Ue!==He)){if(We=Np,Ae="onMouseLeave",Y="onMouseEnter",W="mouse",(i==="pointerout"||i==="pointerover")&&(We=Up,Ae="onPointerLeave",Y="onPointerEnter",W="pointer"),Xt=Ue==null?xe:Is(Ue),$=He==null?xe:Is(He),xe=new We(Ae,W+"leave",Ue,a,ye),xe.target=Xt,xe.relatedTarget=$,Ae=null,qr(ye)===J&&(We=new We(Y,W+"enter",He,a,ye),We.target=$,We.relatedTarget=Xt,Ae=We),Xt=Ae,Ue&&He)t:{for(We=Ue,Y=He,W=0,$=We;$;$=Ls($))W++;for($=0,Ae=Y;Ae;Ae=Ls(Ae))$++;for(;0<W-$;)We=Ls(We),W--;for(;0<$-W;)Y=Ls(Y),$--;for(;W--;){if(We===Y||Y!==null&&We===Y.alternate)break t;We=Ls(We),Y=Ls(Y)}We=null}else We=null;Ue!==null&&lm(Me,xe,Ue,We,!1),He!==null&&Xt!==null&&lm(Me,Xt,He,We,!0)}}e:{if(xe=J?Is(J):window,Ue=xe.nodeName&&xe.nodeName.toLowerCase(),Ue==="select"||Ue==="input"&&xe.type==="file")var Ke=oS;else if(Vp(xe))if(Gp)Ke=cS;else{Ke=lS;var Je=aS}else(Ue=xe.nodeName)&&Ue.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(Ke=uS);if(Ke&&(Ke=Ke(i,J))){Hp(Me,Ke,a,ye);break e}Je&&Je(i,xe,J),i==="focusout"&&(Je=xe._wrapperState)&&Je.controlled&&xe.type==="number"&&lt(xe,"number",xe.value)}switch(Je=J?Is(J):window,i){case"focusin":(Vp(Je)||Je.contentEditable==="true")&&(Ps=Je,hc=J,Wo=null);break;case"focusout":Wo=hc=Ps=null;break;case"mousedown":pc=!0;break;case"contextmenu":case"mouseup":case"dragend":pc=!1,Zp(Me,a,ye);break;case"selectionchange":if(hS)break;case"keydown":case"keyup":Zp(Me,a,ye)}var et;if(uc)e:{switch(i){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else bs?Bp(i,a)&&(st="onCompositionEnd"):i==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&(Fp&&a.locale!=="ko"&&(bs||st!=="onCompositionStart"?st==="onCompositionEnd"&&bs&&(et=Dp()):(pr=ye,ic="value"in pr?pr.value:pr.textContent,bs=!0)),Je=sl(J,st),0<Je.length&&(st=new Ip(st,i,null,a,ye),Me.push({event:st,listeners:Je}),et?st.data=et:(et=zp(a),et!==null&&(st.data=et)))),(et=tS?nS(i,a):iS(i,a))&&(J=sl(J,"onBeforeInput"),0<J.length&&(ye=new Ip("onBeforeInput","beforeinput",null,a,ye),Me.push({event:ye,listeners:J}),ye.data=et))}om(Me,s)})}function qo(i,s,a){return{instance:i,listener:s,currentTarget:a}}function sl(i,s){for(var a=s+"Capture",d=[];i!==null;){var p=i,x=p.stateNode;p.tag===5&&x!==null&&(p=x,x=Mn(i,a),x!=null&&d.unshift(qo(i,x,p)),x=Mn(i,s),x!=null&&d.push(qo(i,x,p))),i=i.return}return d}function Ls(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function lm(i,s,a,d,p){for(var x=s._reactName,T=[];a!==null&&a!==d;){var F=a,G=F.alternate,J=F.stateNode;if(G!==null&&G===d)break;F.tag===5&&J!==null&&(F=J,p?(G=Mn(a,x),G!=null&&T.unshift(qo(a,G,F))):p||(G=Mn(a,x),G!=null&&T.push(qo(a,G,F)))),a=a.return}T.length!==0&&i.push({event:s,listeners:T})}var vS=/\r\n?/g,xS=/\u0000|\uFFFD/g;function um(i){return(typeof i=="string"?i:""+i).replace(vS,`
`).replace(xS,"")}function ol(i,s,a){if(s=um(s),um(i)!==s&&a)throw Error(t(425))}function al(){}var yc=null,Sc=null;function Mc(i,s){return i==="textarea"||i==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Ec=typeof setTimeout=="function"?setTimeout:void 0,_S=typeof clearTimeout=="function"?clearTimeout:void 0,cm=typeof Promise=="function"?Promise:void 0,yS=typeof queueMicrotask=="function"?queueMicrotask:typeof cm<"u"?function(i){return cm.resolve(null).then(i).catch(SS)}:Ec;function SS(i){setTimeout(function(){throw i})}function Tc(i,s){var a=s,d=0;do{var p=a.nextSibling;if(i.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(d===0){i.removeChild(p),Oo(s);return}d--}else a!=="$"&&a!=="$?"&&a!=="$!"||d++;a=p}while(a);Oo(s)}function gr(i){for(;i!=null;i=i.nextSibling){var s=i.nodeType;if(s===1||s===3)break;if(s===8){if(s=i.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return i}function dm(i){i=i.previousSibling;for(var s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return i;s--}else a==="/$"&&s++}i=i.previousSibling}return null}var Ns=Math.random().toString(36).slice(2),Ti="__reactFiber$"+Ns,Yo="__reactProps$"+Ns,ki="__reactContainer$"+Ns,wc="__reactEvents$"+Ns,MS="__reactListeners$"+Ns,ES="__reactHandles$"+Ns;function qr(i){var s=i[Ti];if(s)return s;for(var a=i.parentNode;a;){if(s=a[ki]||a[Ti]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(i=dm(i);i!==null;){if(a=i[Ti])return a;i=dm(i)}return s}i=a,a=i.parentNode}return null}function $o(i){return i=i[Ti]||i[ki],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function Is(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function ll(i){return i[Yo]||null}var Ac=[],Us=-1;function vr(i){return{current:i}}function Bt(i){0>Us||(i.current=Ac[Us],Ac[Us]=null,Us--)}function Ut(i,s){Us++,Ac[Us]=i.current,i.current=s}var xr={},pn=vr(xr),bn=vr(!1),Yr=xr;function Fs(i,s){var a=i.type.contextTypes;if(!a)return xr;var d=i.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===s)return d.__reactInternalMemoizedMaskedChildContext;var p={},x;for(x in a)p[x]=s[x];return d&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=s,i.__reactInternalMemoizedMaskedChildContext=p),p}function Pn(i){return i=i.childContextTypes,i!=null}function ul(){Bt(bn),Bt(pn)}function fm(i,s,a){if(pn.current!==xr)throw Error(t(168));Ut(pn,s),Ut(bn,a)}function hm(i,s,a){var d=i.stateNode;if(s=s.childContextTypes,typeof d.getChildContext!="function")return a;d=d.getChildContext();for(var p in d)if(!(p in s))throw Error(t(108,Se(i)||"Unknown",p));return se({},a,d)}function cl(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||xr,Yr=pn.current,Ut(pn,i),Ut(bn,bn.current),!0}function pm(i,s,a){var d=i.stateNode;if(!d)throw Error(t(169));a?(i=hm(i,s,Yr),d.__reactInternalMemoizedMergedChildContext=i,Bt(bn),Bt(pn),Ut(pn,i)):Bt(bn),Ut(bn,a)}var Bi=null,dl=!1,Cc=!1;function mm(i){Bi===null?Bi=[i]:Bi.push(i)}function TS(i){dl=!0,mm(i)}function _r(){if(!Cc&&Bi!==null){Cc=!0;var i=0,s=Dt;try{var a=Bi;for(Dt=1;i<a.length;i++){var d=a[i];do d=d(!0);while(d!==null)}Bi=null,dl=!1}catch(p){throw Bi!==null&&(Bi=Bi.slice(i+1)),te(Ge,_r),p}finally{Dt=s,Cc=!1}}return null}var Os=[],ks=0,fl=null,hl=0,Kn=[],Zn=0,$r=null,zi=1,Vi="";function Kr(i,s){Os[ks++]=hl,Os[ks++]=fl,fl=i,hl=s}function gm(i,s,a){Kn[Zn++]=zi,Kn[Zn++]=Vi,Kn[Zn++]=$r,$r=i;var d=zi;i=Vi;var p=32-dt(d)-1;d&=~(1<<p),a+=1;var x=32-dt(s)+p;if(30<x){var T=p-p%5;x=(d&(1<<T)-1).toString(32),d>>=T,p-=T,zi=1<<32-dt(s)+p|a<<p|d,Vi=x+i}else zi=1<<x|a<<p|d,Vi=i}function Rc(i){i.return!==null&&(Kr(i,1),gm(i,1,0))}function bc(i){for(;i===fl;)fl=Os[--ks],Os[ks]=null,hl=Os[--ks],Os[ks]=null;for(;i===$r;)$r=Kn[--Zn],Kn[Zn]=null,Vi=Kn[--Zn],Kn[Zn]=null,zi=Kn[--Zn],Kn[Zn]=null}var zn=null,Vn=null,zt=!1,ci=null;function vm(i,s){var a=ti(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=i,s=i.deletions,s===null?(i.deletions=[a],i.flags|=16):s.push(a)}function xm(i,s){switch(i.tag){case 5:var a=i.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(i.stateNode=s,zn=i,Vn=gr(s.firstChild),!0):!1;case 6:return s=i.pendingProps===""||s.nodeType!==3?null:s,s!==null?(i.stateNode=s,zn=i,Vn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=$r!==null?{id:zi,overflow:Vi}:null,i.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=ti(18,null,null,0),a.stateNode=s,a.return=i,i.child=a,zn=i,Vn=null,!0):!1;default:return!1}}function Pc(i){return(i.mode&1)!==0&&(i.flags&128)===0}function Dc(i){if(zt){var s=Vn;if(s){var a=s;if(!xm(i,s)){if(Pc(i))throw Error(t(418));s=gr(a.nextSibling);var d=zn;s&&xm(i,s)?vm(d,a):(i.flags=i.flags&-4097|2,zt=!1,zn=i)}}else{if(Pc(i))throw Error(t(418));i.flags=i.flags&-4097|2,zt=!1,zn=i}}}function _m(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;zn=i}function pl(i){if(i!==zn)return!1;if(!zt)return _m(i),zt=!0,!1;var s;if((s=i.tag!==3)&&!(s=i.tag!==5)&&(s=i.type,s=s!=="head"&&s!=="body"&&!Mc(i.type,i.memoizedProps)),s&&(s=Vn)){if(Pc(i))throw ym(),Error(t(418));for(;s;)vm(i,s),s=gr(s.nextSibling)}if(_m(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="/$"){if(s===0){Vn=gr(i.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}i=i.nextSibling}Vn=null}}else Vn=zn?gr(i.stateNode.nextSibling):null;return!0}function ym(){for(var i=Vn;i;)i=gr(i.nextSibling)}function Bs(){Vn=zn=null,zt=!1}function Lc(i){ci===null?ci=[i]:ci.push(i)}var wS=w.ReactCurrentBatchConfig;function Ko(i,s,a){if(i=a.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var d=a.stateNode}if(!d)throw Error(t(147,i));var p=d,x=""+i;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===x?s.ref:(s=function(T){var F=p.refs;T===null?delete F[x]:F[x]=T},s._stringRef=x,s)}if(typeof i!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,i))}return i}function ml(i,s){throw i=Object.prototype.toString.call(s),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i))}function Sm(i){var s=i._init;return s(i._payload)}function Mm(i){function s(Y,W){if(i){var $=Y.deletions;$===null?(Y.deletions=[W],Y.flags|=16):$.push(W)}}function a(Y,W){if(!i)return null;for(;W!==null;)s(Y,W),W=W.sibling;return null}function d(Y,W){for(Y=new Map;W!==null;)W.key!==null?Y.set(W.key,W):Y.set(W.index,W),W=W.sibling;return Y}function p(Y,W){return Y=Cr(Y,W),Y.index=0,Y.sibling=null,Y}function x(Y,W,$){return Y.index=$,i?($=Y.alternate,$!==null?($=$.index,$<W?(Y.flags|=2,W):$):(Y.flags|=2,W)):(Y.flags|=1048576,W)}function T(Y){return i&&Y.alternate===null&&(Y.flags|=2),Y}function F(Y,W,$,Ae){return W===null||W.tag!==6?(W=Ed($,Y.mode,Ae),W.return=Y,W):(W=p(W,$),W.return=Y,W)}function G(Y,W,$,Ae){var Ke=$.type;return Ke===U?ye(Y,W,$.props.children,Ae,$.key):W!==null&&(W.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===ce&&Sm(Ke)===W.type)?(Ae=p(W,$.props),Ae.ref=Ko(Y,W,$),Ae.return=Y,Ae):(Ae=Bl($.type,$.key,$.props,null,Y.mode,Ae),Ae.ref=Ko(Y,W,$),Ae.return=Y,Ae)}function J(Y,W,$,Ae){return W===null||W.tag!==4||W.stateNode.containerInfo!==$.containerInfo||W.stateNode.implementation!==$.implementation?(W=Td($,Y.mode,Ae),W.return=Y,W):(W=p(W,$.children||[]),W.return=Y,W)}function ye(Y,W,$,Ae,Ke){return W===null||W.tag!==7?(W=rs($,Y.mode,Ae,Ke),W.return=Y,W):(W=p(W,$),W.return=Y,W)}function Me(Y,W,$){if(typeof W=="string"&&W!==""||typeof W=="number")return W=Ed(""+W,Y.mode,$),W.return=Y,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case k:return $=Bl(W.type,W.key,W.props,null,Y.mode,$),$.ref=Ko(Y,null,W),$.return=Y,$;case I:return W=Td(W,Y.mode,$),W.return=Y,W;case ce:var Ae=W._init;return Me(Y,Ae(W._payload),$)}if(Xe(W)||ue(W))return W=rs(W,Y.mode,$,null),W.return=Y,W;ml(Y,W)}return null}function xe(Y,W,$,Ae){var Ke=W!==null?W.key:null;if(typeof $=="string"&&$!==""||typeof $=="number")return Ke!==null?null:F(Y,W,""+$,Ae);if(typeof $=="object"&&$!==null){switch($.$$typeof){case k:return $.key===Ke?G(Y,W,$,Ae):null;case I:return $.key===Ke?J(Y,W,$,Ae):null;case ce:return Ke=$._init,xe(Y,W,Ke($._payload),Ae)}if(Xe($)||ue($))return Ke!==null?null:ye(Y,W,$,Ae,null);ml(Y,$)}return null}function Ue(Y,W,$,Ae,Ke){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Y=Y.get($)||null,F(W,Y,""+Ae,Ke);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case k:return Y=Y.get(Ae.key===null?$:Ae.key)||null,G(W,Y,Ae,Ke);case I:return Y=Y.get(Ae.key===null?$:Ae.key)||null,J(W,Y,Ae,Ke);case ce:var Je=Ae._init;return Ue(Y,W,$,Je(Ae._payload),Ke)}if(Xe(Ae)||ue(Ae))return Y=Y.get($)||null,ye(W,Y,Ae,Ke,null);ml(W,Ae)}return null}function He(Y,W,$,Ae){for(var Ke=null,Je=null,et=W,st=W=0,an=null;et!==null&&st<$.length;st++){et.index>st?(an=et,et=null):an=et.sibling;var wt=xe(Y,et,$[st],Ae);if(wt===null){et===null&&(et=an);break}i&&et&&wt.alternate===null&&s(Y,et),W=x(wt,W,st),Je===null?Ke=wt:Je.sibling=wt,Je=wt,et=an}if(st===$.length)return a(Y,et),zt&&Kr(Y,st),Ke;if(et===null){for(;st<$.length;st++)et=Me(Y,$[st],Ae),et!==null&&(W=x(et,W,st),Je===null?Ke=et:Je.sibling=et,Je=et);return zt&&Kr(Y,st),Ke}for(et=d(Y,et);st<$.length;st++)an=Ue(et,Y,st,$[st],Ae),an!==null&&(i&&an.alternate!==null&&et.delete(an.key===null?st:an.key),W=x(an,W,st),Je===null?Ke=an:Je.sibling=an,Je=an);return i&&et.forEach(function(Rr){return s(Y,Rr)}),zt&&Kr(Y,st),Ke}function We(Y,W,$,Ae){var Ke=ue($);if(typeof Ke!="function")throw Error(t(150));if($=Ke.call($),$==null)throw Error(t(151));for(var Je=Ke=null,et=W,st=W=0,an=null,wt=$.next();et!==null&&!wt.done;st++,wt=$.next()){et.index>st?(an=et,et=null):an=et.sibling;var Rr=xe(Y,et,wt.value,Ae);if(Rr===null){et===null&&(et=an);break}i&&et&&Rr.alternate===null&&s(Y,et),W=x(Rr,W,st),Je===null?Ke=Rr:Je.sibling=Rr,Je=Rr,et=an}if(wt.done)return a(Y,et),zt&&Kr(Y,st),Ke;if(et===null){for(;!wt.done;st++,wt=$.next())wt=Me(Y,wt.value,Ae),wt!==null&&(W=x(wt,W,st),Je===null?Ke=wt:Je.sibling=wt,Je=wt);return zt&&Kr(Y,st),Ke}for(et=d(Y,et);!wt.done;st++,wt=$.next())wt=Ue(et,Y,st,wt.value,Ae),wt!==null&&(i&&wt.alternate!==null&&et.delete(wt.key===null?st:wt.key),W=x(wt,W,st),Je===null?Ke=wt:Je.sibling=wt,Je=wt);return i&&et.forEach(function(rM){return s(Y,rM)}),zt&&Kr(Y,st),Ke}function Xt(Y,W,$,Ae){if(typeof $=="object"&&$!==null&&$.type===U&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case k:e:{for(var Ke=$.key,Je=W;Je!==null;){if(Je.key===Ke){if(Ke=$.type,Ke===U){if(Je.tag===7){a(Y,Je.sibling),W=p(Je,$.props.children),W.return=Y,Y=W;break e}}else if(Je.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===ce&&Sm(Ke)===Je.type){a(Y,Je.sibling),W=p(Je,$.props),W.ref=Ko(Y,Je,$),W.return=Y,Y=W;break e}a(Y,Je);break}else s(Y,Je);Je=Je.sibling}$.type===U?(W=rs($.props.children,Y.mode,Ae,$.key),W.return=Y,Y=W):(Ae=Bl($.type,$.key,$.props,null,Y.mode,Ae),Ae.ref=Ko(Y,W,$),Ae.return=Y,Y=Ae)}return T(Y);case I:e:{for(Je=$.key;W!==null;){if(W.key===Je)if(W.tag===4&&W.stateNode.containerInfo===$.containerInfo&&W.stateNode.implementation===$.implementation){a(Y,W.sibling),W=p(W,$.children||[]),W.return=Y,Y=W;break e}else{a(Y,W);break}else s(Y,W);W=W.sibling}W=Td($,Y.mode,Ae),W.return=Y,Y=W}return T(Y);case ce:return Je=$._init,Xt(Y,W,Je($._payload),Ae)}if(Xe($))return He(Y,W,$,Ae);if(ue($))return We(Y,W,$,Ae);ml(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"?($=""+$,W!==null&&W.tag===6?(a(Y,W.sibling),W=p(W,$),W.return=Y,Y=W):(a(Y,W),W=Ed($,Y.mode,Ae),W.return=Y,Y=W),T(Y)):a(Y,W)}return Xt}var zs=Mm(!0),Em=Mm(!1),gl=vr(null),vl=null,Vs=null,Nc=null;function Ic(){Nc=Vs=vl=null}function Uc(i){var s=gl.current;Bt(gl),i._currentValue=s}function Fc(i,s,a){for(;i!==null;){var d=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,d!==null&&(d.childLanes|=s)):d!==null&&(d.childLanes&s)!==s&&(d.childLanes|=s),i===a)break;i=i.return}}function Hs(i,s){vl=i,Nc=Vs=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&s)!==0&&(Dn=!0),i.firstContext=null)}function Qn(i){var s=i._currentValue;if(Nc!==i)if(i={context:i,memoizedValue:s,next:null},Vs===null){if(vl===null)throw Error(t(308));Vs=i,vl.dependencies={lanes:0,firstContext:i}}else Vs=Vs.next=i;return s}var Zr=null;function Oc(i){Zr===null?Zr=[i]:Zr.push(i)}function Tm(i,s,a,d){var p=s.interleaved;return p===null?(a.next=a,Oc(s)):(a.next=p.next,p.next=a),s.interleaved=a,Hi(i,d)}function Hi(i,s){i.lanes|=s;var a=i.alternate;for(a!==null&&(a.lanes|=s),a=i,i=i.return;i!==null;)i.childLanes|=s,a=i.alternate,a!==null&&(a.childLanes|=s),a=i,i=i.return;return a.tag===3?a.stateNode:null}var yr=!1;function kc(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function wm(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function Gi(i,s){return{eventTime:i,lane:s,tag:0,payload:null,callback:null,next:null}}function Sr(i,s,a){var d=i.updateQueue;if(d===null)return null;if(d=d.shared,(Mt&2)!==0){var p=d.pending;return p===null?s.next=s:(s.next=p.next,p.next=s),d.pending=s,Hi(i,a)}return p=d.interleaved,p===null?(s.next=s,Oc(d)):(s.next=p.next,p.next=s),d.interleaved=s,Hi(i,a)}function xl(i,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var d=s.lanes;d&=i.pendingLanes,a|=d,s.lanes=a,Qu(i,a)}}function Am(i,s){var a=i.updateQueue,d=i.alternate;if(d!==null&&(d=d.updateQueue,a===d)){var p=null,x=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};x===null?p=x=T:x=x.next=T,a=a.next}while(a!==null);x===null?p=x=s:x=x.next=s}else p=x=s;a={baseState:d.baseState,firstBaseUpdate:p,lastBaseUpdate:x,shared:d.shared,effects:d.effects},i.updateQueue=a;return}i=a.lastBaseUpdate,i===null?a.firstBaseUpdate=s:i.next=s,a.lastBaseUpdate=s}function _l(i,s,a,d){var p=i.updateQueue;yr=!1;var x=p.firstBaseUpdate,T=p.lastBaseUpdate,F=p.shared.pending;if(F!==null){p.shared.pending=null;var G=F,J=G.next;G.next=null,T===null?x=J:T.next=J,T=G;var ye=i.alternate;ye!==null&&(ye=ye.updateQueue,F=ye.lastBaseUpdate,F!==T&&(F===null?ye.firstBaseUpdate=J:F.next=J,ye.lastBaseUpdate=G))}if(x!==null){var Me=p.baseState;T=0,ye=J=G=null,F=x;do{var xe=F.lane,Ue=F.eventTime;if((d&xe)===xe){ye!==null&&(ye=ye.next={eventTime:Ue,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var He=i,We=F;switch(xe=s,Ue=a,We.tag){case 1:if(He=We.payload,typeof He=="function"){Me=He.call(Ue,Me,xe);break e}Me=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=We.payload,xe=typeof He=="function"?He.call(Ue,Me,xe):He,xe==null)break e;Me=se({},Me,xe);break e;case 2:yr=!0}}F.callback!==null&&F.lane!==0&&(i.flags|=64,xe=p.effects,xe===null?p.effects=[F]:xe.push(F))}else Ue={eventTime:Ue,lane:xe,tag:F.tag,payload:F.payload,callback:F.callback,next:null},ye===null?(J=ye=Ue,G=Me):ye=ye.next=Ue,T|=xe;if(F=F.next,F===null){if(F=p.shared.pending,F===null)break;xe=F,F=xe.next,xe.next=null,p.lastBaseUpdate=xe,p.shared.pending=null}}while(!0);if(ye===null&&(G=Me),p.baseState=G,p.firstBaseUpdate=J,p.lastBaseUpdate=ye,s=p.shared.interleaved,s!==null){p=s;do T|=p.lane,p=p.next;while(p!==s)}else x===null&&(p.shared.lanes=0);es|=T,i.lanes=T,i.memoizedState=Me}}function Cm(i,s,a){if(i=s.effects,s.effects=null,i!==null)for(s=0;s<i.length;s++){var d=i[s],p=d.callback;if(p!==null){if(d.callback=null,d=a,typeof p!="function")throw Error(t(191,p));p.call(d)}}}var Zo={},wi=vr(Zo),Qo=vr(Zo),Jo=vr(Zo);function Qr(i){if(i===Zo)throw Error(t(174));return i}function Bc(i,s){switch(Ut(Jo,s),Ut(Qo,i),Ut(wi,Zo),i=s.nodeType,i){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:qe(null,"");break;default:i=i===8?s.parentNode:s,s=i.namespaceURI||null,i=i.tagName,s=qe(s,i)}Bt(wi),Ut(wi,s)}function Gs(){Bt(wi),Bt(Qo),Bt(Jo)}function Rm(i){Qr(Jo.current);var s=Qr(wi.current),a=qe(s,i.type);s!==a&&(Ut(Qo,i),Ut(wi,a))}function zc(i){Qo.current===i&&(Bt(wi),Bt(Qo))}var Vt=vr(0);function yl(i){for(var s=i;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var Vc=[];function Hc(){for(var i=0;i<Vc.length;i++)Vc[i]._workInProgressVersionPrimary=null;Vc.length=0}var Sl=w.ReactCurrentDispatcher,Gc=w.ReactCurrentBatchConfig,Jr=0,Ht=null,en=null,sn=null,Ml=!1,ea=!1,ta=0,AS=0;function mn(){throw Error(t(321))}function Wc(i,s){if(s===null)return!1;for(var a=0;a<s.length&&a<i.length;a++)if(!ui(i[a],s[a]))return!1;return!0}function jc(i,s,a,d,p,x){if(Jr=x,Ht=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Sl.current=i===null||i.memoizedState===null?PS:DS,i=a(d,p),ea){x=0;do{if(ea=!1,ta=0,25<=x)throw Error(t(301));x+=1,sn=en=null,s.updateQueue=null,Sl.current=LS,i=a(d,p)}while(ea)}if(Sl.current=wl,s=en!==null&&en.next!==null,Jr=0,sn=en=Ht=null,Ml=!1,s)throw Error(t(300));return i}function Xc(){var i=ta!==0;return ta=0,i}function Ai(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Ht.memoizedState=sn=i:sn=sn.next=i,sn}function Jn(){if(en===null){var i=Ht.alternate;i=i!==null?i.memoizedState:null}else i=en.next;var s=sn===null?Ht.memoizedState:sn.next;if(s!==null)sn=s,en=i;else{if(i===null)throw Error(t(310));en=i,i={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},sn===null?Ht.memoizedState=sn=i:sn=sn.next=i}return sn}function na(i,s){return typeof s=="function"?s(i):s}function qc(i){var s=Jn(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var d=en,p=d.baseQueue,x=a.pending;if(x!==null){if(p!==null){var T=p.next;p.next=x.next,x.next=T}d.baseQueue=p=x,a.pending=null}if(p!==null){x=p.next,d=d.baseState;var F=T=null,G=null,J=x;do{var ye=J.lane;if((Jr&ye)===ye)G!==null&&(G=G.next={lane:0,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),d=J.hasEagerState?J.eagerState:i(d,J.action);else{var Me={lane:ye,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null};G===null?(F=G=Me,T=d):G=G.next=Me,Ht.lanes|=ye,es|=ye}J=J.next}while(J!==null&&J!==x);G===null?T=d:G.next=F,ui(d,s.memoizedState)||(Dn=!0),s.memoizedState=d,s.baseState=T,s.baseQueue=G,a.lastRenderedState=d}if(i=a.interleaved,i!==null){p=i;do x=p.lane,Ht.lanes|=x,es|=x,p=p.next;while(p!==i)}else p===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function Yc(i){var s=Jn(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var d=a.dispatch,p=a.pending,x=s.memoizedState;if(p!==null){a.pending=null;var T=p=p.next;do x=i(x,T.action),T=T.next;while(T!==p);ui(x,s.memoizedState)||(Dn=!0),s.memoizedState=x,s.baseQueue===null&&(s.baseState=x),a.lastRenderedState=x}return[x,d]}function bm(){}function Pm(i,s){var a=Ht,d=Jn(),p=s(),x=!ui(d.memoizedState,p);if(x&&(d.memoizedState=p,Dn=!0),d=d.queue,$c(Nm.bind(null,a,d,i),[i]),d.getSnapshot!==s||x||sn!==null&&sn.memoizedState.tag&1){if(a.flags|=2048,ia(9,Lm.bind(null,a,d,p,s),void 0,null),on===null)throw Error(t(349));(Jr&30)!==0||Dm(a,s,p)}return p}function Dm(i,s,a){i.flags|=16384,i={getSnapshot:s,value:a},s=Ht.updateQueue,s===null?(s={lastEffect:null,stores:null},Ht.updateQueue=s,s.stores=[i]):(a=s.stores,a===null?s.stores=[i]:a.push(i))}function Lm(i,s,a,d){s.value=a,s.getSnapshot=d,Im(s)&&Um(i)}function Nm(i,s,a){return a(function(){Im(s)&&Um(i)})}function Im(i){var s=i.getSnapshot;i=i.value;try{var a=s();return!ui(i,a)}catch{return!0}}function Um(i){var s=Hi(i,1);s!==null&&pi(s,i,1,-1)}function Fm(i){var s=Ai();return typeof i=="function"&&(i=i()),s.memoizedState=s.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:i},s.queue=i,i=i.dispatch=bS.bind(null,Ht,i),[s.memoizedState,i]}function ia(i,s,a,d){return i={tag:i,create:s,destroy:a,deps:d,next:null},s=Ht.updateQueue,s===null?(s={lastEffect:null,stores:null},Ht.updateQueue=s,s.lastEffect=i.next=i):(a=s.lastEffect,a===null?s.lastEffect=i.next=i:(d=a.next,a.next=i,i.next=d,s.lastEffect=i)),i}function Om(){return Jn().memoizedState}function El(i,s,a,d){var p=Ai();Ht.flags|=i,p.memoizedState=ia(1|s,a,void 0,d===void 0?null:d)}function Tl(i,s,a,d){var p=Jn();d=d===void 0?null:d;var x=void 0;if(en!==null){var T=en.memoizedState;if(x=T.destroy,d!==null&&Wc(d,T.deps)){p.memoizedState=ia(s,a,x,d);return}}Ht.flags|=i,p.memoizedState=ia(1|s,a,x,d)}function km(i,s){return El(8390656,8,i,s)}function $c(i,s){return Tl(2048,8,i,s)}function Bm(i,s){return Tl(4,2,i,s)}function zm(i,s){return Tl(4,4,i,s)}function Vm(i,s){if(typeof s=="function")return i=i(),s(i),function(){s(null)};if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function Hm(i,s,a){return a=a!=null?a.concat([i]):null,Tl(4,4,Vm.bind(null,s,i),a)}function Kc(){}function Gm(i,s){var a=Jn();s=s===void 0?null:s;var d=a.memoizedState;return d!==null&&s!==null&&Wc(s,d[1])?d[0]:(a.memoizedState=[i,s],i)}function Wm(i,s){var a=Jn();s=s===void 0?null:s;var d=a.memoizedState;return d!==null&&s!==null&&Wc(s,d[1])?d[0]:(i=i(),a.memoizedState=[i,s],i)}function jm(i,s,a){return(Jr&21)===0?(i.baseState&&(i.baseState=!1,Dn=!0),i.memoizedState=a):(ui(a,s)||(a=En(),Ht.lanes|=a,es|=a,i.baseState=!0),s)}function CS(i,s){var a=Dt;Dt=a!==0&&4>a?a:4,i(!0);var d=Gc.transition;Gc.transition={};try{i(!1),s()}finally{Dt=a,Gc.transition=d}}function Xm(){return Jn().memoizedState}function RS(i,s,a){var d=wr(i);if(a={lane:d,action:a,hasEagerState:!1,eagerState:null,next:null},qm(i))Ym(s,a);else if(a=Tm(i,s,a,d),a!==null){var p=wn();pi(a,i,d,p),$m(a,s,d)}}function bS(i,s,a){var d=wr(i),p={lane:d,action:a,hasEagerState:!1,eagerState:null,next:null};if(qm(i))Ym(s,p);else{var x=i.alternate;if(i.lanes===0&&(x===null||x.lanes===0)&&(x=s.lastRenderedReducer,x!==null))try{var T=s.lastRenderedState,F=x(T,a);if(p.hasEagerState=!0,p.eagerState=F,ui(F,T)){var G=s.interleaved;G===null?(p.next=p,Oc(s)):(p.next=G.next,G.next=p),s.interleaved=p;return}}catch{}finally{}a=Tm(i,s,p,d),a!==null&&(p=wn(),pi(a,i,d,p),$m(a,s,d))}}function qm(i){var s=i.alternate;return i===Ht||s!==null&&s===Ht}function Ym(i,s){ea=Ml=!0;var a=i.pending;a===null?s.next=s:(s.next=a.next,a.next=s),i.pending=s}function $m(i,s,a){if((a&4194240)!==0){var d=s.lanes;d&=i.pendingLanes,a|=d,s.lanes=a,Qu(i,a)}}var wl={readContext:Qn,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},PS={readContext:Qn,useCallback:function(i,s){return Ai().memoizedState=[i,s===void 0?null:s],i},useContext:Qn,useEffect:km,useImperativeHandle:function(i,s,a){return a=a!=null?a.concat([i]):null,El(4194308,4,Vm.bind(null,s,i),a)},useLayoutEffect:function(i,s){return El(4194308,4,i,s)},useInsertionEffect:function(i,s){return El(4,2,i,s)},useMemo:function(i,s){var a=Ai();return s=s===void 0?null:s,i=i(),a.memoizedState=[i,s],i},useReducer:function(i,s,a){var d=Ai();return s=a!==void 0?a(s):s,d.memoizedState=d.baseState=s,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:s},d.queue=i,i=i.dispatch=RS.bind(null,Ht,i),[d.memoizedState,i]},useRef:function(i){var s=Ai();return i={current:i},s.memoizedState=i},useState:Fm,useDebugValue:Kc,useDeferredValue:function(i){return Ai().memoizedState=i},useTransition:function(){var i=Fm(!1),s=i[0];return i=CS.bind(null,i[1]),Ai().memoizedState=i,[s,i]},useMutableSource:function(){},useSyncExternalStore:function(i,s,a){var d=Ht,p=Ai();if(zt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=s(),on===null)throw Error(t(349));(Jr&30)!==0||Dm(d,s,a)}p.memoizedState=a;var x={value:a,getSnapshot:s};return p.queue=x,km(Nm.bind(null,d,x,i),[i]),d.flags|=2048,ia(9,Lm.bind(null,d,x,a,s),void 0,null),a},useId:function(){var i=Ai(),s=on.identifierPrefix;if(zt){var a=Vi,d=zi;a=(d&~(1<<32-dt(d)-1)).toString(32)+a,s=":"+s+"R"+a,a=ta++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=AS++,s=":"+s+"r"+a.toString(32)+":";return i.memoizedState=s},unstable_isNewReconciler:!1},DS={readContext:Qn,useCallback:Gm,useContext:Qn,useEffect:$c,useImperativeHandle:Hm,useInsertionEffect:Bm,useLayoutEffect:zm,useMemo:Wm,useReducer:qc,useRef:Om,useState:function(){return qc(na)},useDebugValue:Kc,useDeferredValue:function(i){var s=Jn();return jm(s,en.memoizedState,i)},useTransition:function(){var i=qc(na)[0],s=Jn().memoizedState;return[i,s]},useMutableSource:bm,useSyncExternalStore:Pm,useId:Xm,unstable_isNewReconciler:!1},LS={readContext:Qn,useCallback:Gm,useContext:Qn,useEffect:$c,useImperativeHandle:Hm,useInsertionEffect:Bm,useLayoutEffect:zm,useMemo:Wm,useReducer:Yc,useRef:Om,useState:function(){return Yc(na)},useDebugValue:Kc,useDeferredValue:function(i){var s=Jn();return en===null?s.memoizedState=i:jm(s,en.memoizedState,i)},useTransition:function(){var i=Yc(na)[0],s=Jn().memoizedState;return[i,s]},useMutableSource:bm,useSyncExternalStore:Pm,useId:Xm,unstable_isNewReconciler:!1};function di(i,s){if(i&&i.defaultProps){s=se({},s),i=i.defaultProps;for(var a in i)s[a]===void 0&&(s[a]=i[a]);return s}return s}function Zc(i,s,a,d){s=i.memoizedState,a=a(d,s),a=a==null?s:se({},s,a),i.memoizedState=a,i.lanes===0&&(i.updateQueue.baseState=a)}var Al={isMounted:function(i){return(i=i._reactInternals)?Mi(i)===i:!1},enqueueSetState:function(i,s,a){i=i._reactInternals;var d=wn(),p=wr(i),x=Gi(d,p);x.payload=s,a!=null&&(x.callback=a),s=Sr(i,x,p),s!==null&&(pi(s,i,p,d),xl(s,i,p))},enqueueReplaceState:function(i,s,a){i=i._reactInternals;var d=wn(),p=wr(i),x=Gi(d,p);x.tag=1,x.payload=s,a!=null&&(x.callback=a),s=Sr(i,x,p),s!==null&&(pi(s,i,p,d),xl(s,i,p))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var a=wn(),d=wr(i),p=Gi(a,d);p.tag=2,s!=null&&(p.callback=s),s=Sr(i,p,d),s!==null&&(pi(s,i,d,a),xl(s,i,d))}};function Km(i,s,a,d,p,x,T){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(d,x,T):s.prototype&&s.prototype.isPureReactComponent?!Go(a,d)||!Go(p,x):!0}function Zm(i,s,a){var d=!1,p=xr,x=s.contextType;return typeof x=="object"&&x!==null?x=Qn(x):(p=Pn(s)?Yr:pn.current,d=s.contextTypes,x=(d=d!=null)?Fs(i,p):xr),s=new s(a,x),i.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Al,i.stateNode=s,s._reactInternals=i,d&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=p,i.__reactInternalMemoizedMaskedChildContext=x),s}function Qm(i,s,a,d){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,d),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,d),s.state!==i&&Al.enqueueReplaceState(s,s.state,null)}function Qc(i,s,a,d){var p=i.stateNode;p.props=a,p.state=i.memoizedState,p.refs={},kc(i);var x=s.contextType;typeof x=="object"&&x!==null?p.context=Qn(x):(x=Pn(s)?Yr:pn.current,p.context=Fs(i,x)),p.state=i.memoizedState,x=s.getDerivedStateFromProps,typeof x=="function"&&(Zc(i,s,x,a),p.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(s=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),s!==p.state&&Al.enqueueReplaceState(p,p.state,null),_l(i,a,p,d),p.state=i.memoizedState),typeof p.componentDidMount=="function"&&(i.flags|=4194308)}function Ws(i,s){try{var a="",d=s;do a+=de(d),d=d.return;while(d);var p=a}catch(x){p=`
Error generating stack: `+x.message+`
`+x.stack}return{value:i,source:s,stack:p,digest:null}}function Jc(i,s,a){return{value:i,source:null,stack:a??null,digest:s??null}}function ed(i,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var NS=typeof WeakMap=="function"?WeakMap:Map;function Jm(i,s,a){a=Gi(-1,a),a.tag=3,a.payload={element:null};var d=s.value;return a.callback=function(){Nl||(Nl=!0,md=d),ed(i,s)},a}function eg(i,s,a){a=Gi(-1,a),a.tag=3;var d=i.type.getDerivedStateFromError;if(typeof d=="function"){var p=s.value;a.payload=function(){return d(p)},a.callback=function(){ed(i,s)}}var x=i.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(a.callback=function(){ed(i,s),typeof d!="function"&&(Er===null?Er=new Set([this]):Er.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})}),a}function tg(i,s,a){var d=i.pingCache;if(d===null){d=i.pingCache=new NS;var p=new Set;d.set(s,p)}else p=d.get(s),p===void 0&&(p=new Set,d.set(s,p));p.has(a)||(p.add(a),i=qS.bind(null,i,s,a),s.then(i,i))}function ng(i){do{var s;if((s=i.tag===13)&&(s=i.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return i;i=i.return}while(i!==null);return null}function ig(i,s,a,d,p){return(i.mode&1)===0?(i===s?i.flags|=65536:(i.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=Gi(-1,1),s.tag=2,Sr(a,s,1))),a.lanes|=1),i):(i.flags|=65536,i.lanes=p,i)}var IS=w.ReactCurrentOwner,Dn=!1;function Tn(i,s,a,d){s.child=i===null?Em(s,null,a,d):zs(s,i.child,a,d)}function rg(i,s,a,d,p){a=a.render;var x=s.ref;return Hs(s,p),d=jc(i,s,a,d,x,p),a=Xc(),i!==null&&!Dn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,Wi(i,s,p)):(zt&&a&&Rc(s),s.flags|=1,Tn(i,s,d,p),s.child)}function sg(i,s,a,d,p){if(i===null){var x=a.type;return typeof x=="function"&&!Md(x)&&x.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=x,og(i,s,x,d,p)):(i=Bl(a.type,null,d,s,s.mode,p),i.ref=s.ref,i.return=s,s.child=i)}if(x=i.child,(i.lanes&p)===0){var T=x.memoizedProps;if(a=a.compare,a=a!==null?a:Go,a(T,d)&&i.ref===s.ref)return Wi(i,s,p)}return s.flags|=1,i=Cr(x,d),i.ref=s.ref,i.return=s,s.child=i}function og(i,s,a,d,p){if(i!==null){var x=i.memoizedProps;if(Go(x,d)&&i.ref===s.ref)if(Dn=!1,s.pendingProps=d=x,(i.lanes&p)!==0)(i.flags&131072)!==0&&(Dn=!0);else return s.lanes=i.lanes,Wi(i,s,p)}return td(i,s,a,d,p)}function ag(i,s,a){var d=s.pendingProps,p=d.children,x=i!==null?i.memoizedState:null;if(d.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ut(Xs,Hn),Hn|=a;else{if((a&1073741824)===0)return i=x!==null?x.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:i,cachePool:null,transitions:null},s.updateQueue=null,Ut(Xs,Hn),Hn|=i,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=x!==null?x.baseLanes:a,Ut(Xs,Hn),Hn|=d}else x!==null?(d=x.baseLanes|a,s.memoizedState=null):d=a,Ut(Xs,Hn),Hn|=d;return Tn(i,s,p,a),s.child}function lg(i,s){var a=s.ref;(i===null&&a!==null||i!==null&&i.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function td(i,s,a,d,p){var x=Pn(a)?Yr:pn.current;return x=Fs(s,x),Hs(s,p),a=jc(i,s,a,d,x,p),d=Xc(),i!==null&&!Dn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,Wi(i,s,p)):(zt&&d&&Rc(s),s.flags|=1,Tn(i,s,a,p),s.child)}function ug(i,s,a,d,p){if(Pn(a)){var x=!0;cl(s)}else x=!1;if(Hs(s,p),s.stateNode===null)Rl(i,s),Zm(s,a,d),Qc(s,a,d,p),d=!0;else if(i===null){var T=s.stateNode,F=s.memoizedProps;T.props=F;var G=T.context,J=a.contextType;typeof J=="object"&&J!==null?J=Qn(J):(J=Pn(a)?Yr:pn.current,J=Fs(s,J));var ye=a.getDerivedStateFromProps,Me=typeof ye=="function"||typeof T.getSnapshotBeforeUpdate=="function";Me||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==d||G!==J)&&Qm(s,T,d,J),yr=!1;var xe=s.memoizedState;T.state=xe,_l(s,d,T,p),G=s.memoizedState,F!==d||xe!==G||bn.current||yr?(typeof ye=="function"&&(Zc(s,a,ye,d),G=s.memoizedState),(F=yr||Km(s,a,F,d,xe,G,J))?(Me||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(s.flags|=4194308)):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=d,s.memoizedState=G),T.props=d,T.state=G,T.context=J,d=F):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),d=!1)}else{T=s.stateNode,wm(i,s),F=s.memoizedProps,J=s.type===s.elementType?F:di(s.type,F),T.props=J,Me=s.pendingProps,xe=T.context,G=a.contextType,typeof G=="object"&&G!==null?G=Qn(G):(G=Pn(a)?Yr:pn.current,G=Fs(s,G));var Ue=a.getDerivedStateFromProps;(ye=typeof Ue=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==Me||xe!==G)&&Qm(s,T,d,G),yr=!1,xe=s.memoizedState,T.state=xe,_l(s,d,T,p);var He=s.memoizedState;F!==Me||xe!==He||bn.current||yr?(typeof Ue=="function"&&(Zc(s,a,Ue,d),He=s.memoizedState),(J=yr||Km(s,a,J,d,xe,He,G)||!1)?(ye||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(d,He,G),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(d,He,G)),typeof T.componentDidUpdate=="function"&&(s.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof T.componentDidUpdate!="function"||F===i.memoizedProps&&xe===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===i.memoizedProps&&xe===i.memoizedState||(s.flags|=1024),s.memoizedProps=d,s.memoizedState=He),T.props=d,T.state=He,T.context=G,d=J):(typeof T.componentDidUpdate!="function"||F===i.memoizedProps&&xe===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===i.memoizedProps&&xe===i.memoizedState||(s.flags|=1024),d=!1)}return nd(i,s,a,d,x,p)}function nd(i,s,a,d,p,x){lg(i,s);var T=(s.flags&128)!==0;if(!d&&!T)return p&&pm(s,a,!1),Wi(i,s,x);d=s.stateNode,IS.current=s;var F=T&&typeof a.getDerivedStateFromError!="function"?null:d.render();return s.flags|=1,i!==null&&T?(s.child=zs(s,i.child,null,x),s.child=zs(s,null,F,x)):Tn(i,s,F,x),s.memoizedState=d.state,p&&pm(s,a,!0),s.child}function cg(i){var s=i.stateNode;s.pendingContext?fm(i,s.pendingContext,s.pendingContext!==s.context):s.context&&fm(i,s.context,!1),Bc(i,s.containerInfo)}function dg(i,s,a,d,p){return Bs(),Lc(p),s.flags|=256,Tn(i,s,a,d),s.child}var id={dehydrated:null,treeContext:null,retryLane:0};function rd(i){return{baseLanes:i,cachePool:null,transitions:null}}function fg(i,s,a){var d=s.pendingProps,p=Vt.current,x=!1,T=(s.flags&128)!==0,F;if((F=T)||(F=i!==null&&i.memoizedState===null?!1:(p&2)!==0),F?(x=!0,s.flags&=-129):(i===null||i.memoizedState!==null)&&(p|=1),Ut(Vt,p&1),i===null)return Dc(s),i=s.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((s.mode&1)===0?s.lanes=1:i.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(T=d.children,i=d.fallback,x?(d=s.mode,x=s.child,T={mode:"hidden",children:T},(d&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=T):x=zl(T,d,0,null),i=rs(i,d,a,null),x.return=s,i.return=s,x.sibling=i,s.child=x,s.child.memoizedState=rd(a),s.memoizedState=id,i):sd(s,T));if(p=i.memoizedState,p!==null&&(F=p.dehydrated,F!==null))return US(i,s,T,d,F,p,a);if(x){x=d.fallback,T=s.mode,p=i.child,F=p.sibling;var G={mode:"hidden",children:d.children};return(T&1)===0&&s.child!==p?(d=s.child,d.childLanes=0,d.pendingProps=G,s.deletions=null):(d=Cr(p,G),d.subtreeFlags=p.subtreeFlags&14680064),F!==null?x=Cr(F,x):(x=rs(x,T,a,null),x.flags|=2),x.return=s,d.return=s,d.sibling=x,s.child=d,d=x,x=s.child,T=i.child.memoizedState,T=T===null?rd(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},x.memoizedState=T,x.childLanes=i.childLanes&~a,s.memoizedState=id,d}return x=i.child,i=x.sibling,d=Cr(x,{mode:"visible",children:d.children}),(s.mode&1)===0&&(d.lanes=a),d.return=s,d.sibling=null,i!==null&&(a=s.deletions,a===null?(s.deletions=[i],s.flags|=16):a.push(i)),s.child=d,s.memoizedState=null,d}function sd(i,s){return s=zl({mode:"visible",children:s},i.mode,0,null),s.return=i,i.child=s}function Cl(i,s,a,d){return d!==null&&Lc(d),zs(s,i.child,null,a),i=sd(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function US(i,s,a,d,p,x,T){if(a)return s.flags&256?(s.flags&=-257,d=Jc(Error(t(422))),Cl(i,s,T,d)):s.memoizedState!==null?(s.child=i.child,s.flags|=128,null):(x=d.fallback,p=s.mode,d=zl({mode:"visible",children:d.children},p,0,null),x=rs(x,p,T,null),x.flags|=2,d.return=s,x.return=s,d.sibling=x,s.child=d,(s.mode&1)!==0&&zs(s,i.child,null,T),s.child.memoizedState=rd(T),s.memoizedState=id,x);if((s.mode&1)===0)return Cl(i,s,T,null);if(p.data==="$!"){if(d=p.nextSibling&&p.nextSibling.dataset,d)var F=d.dgst;return d=F,x=Error(t(419)),d=Jc(x,d,void 0),Cl(i,s,T,d)}if(F=(T&i.childLanes)!==0,Dn||F){if(d=on,d!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(d.suspendedLanes|T))!==0?0:p,p!==0&&p!==x.retryLane&&(x.retryLane=p,Hi(i,p),pi(d,i,p,-1))}return Sd(),d=Jc(Error(t(421))),Cl(i,s,T,d)}return p.data==="$?"?(s.flags|=128,s.child=i.child,s=YS.bind(null,i),p._reactRetry=s,null):(i=x.treeContext,Vn=gr(p.nextSibling),zn=s,zt=!0,ci=null,i!==null&&(Kn[Zn++]=zi,Kn[Zn++]=Vi,Kn[Zn++]=$r,zi=i.id,Vi=i.overflow,$r=s),s=sd(s,d.children),s.flags|=4096,s)}function hg(i,s,a){i.lanes|=s;var d=i.alternate;d!==null&&(d.lanes|=s),Fc(i.return,s,a)}function od(i,s,a,d,p){var x=i.memoizedState;x===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:d,tail:a,tailMode:p}:(x.isBackwards=s,x.rendering=null,x.renderingStartTime=0,x.last=d,x.tail=a,x.tailMode=p)}function pg(i,s,a){var d=s.pendingProps,p=d.revealOrder,x=d.tail;if(Tn(i,s,d.children,a),d=Vt.current,(d&2)!==0)d=d&1|2,s.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&hg(i,a,s);else if(i.tag===19)hg(i,a,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}d&=1}if(Ut(Vt,d),(s.mode&1)===0)s.memoizedState=null;else switch(p){case"forwards":for(a=s.child,p=null;a!==null;)i=a.alternate,i!==null&&yl(i)===null&&(p=a),a=a.sibling;a=p,a===null?(p=s.child,s.child=null):(p=a.sibling,a.sibling=null),od(s,!1,p,a,x);break;case"backwards":for(a=null,p=s.child,s.child=null;p!==null;){if(i=p.alternate,i!==null&&yl(i)===null){s.child=p;break}i=p.sibling,p.sibling=a,a=p,p=i}od(s,!0,a,null,x);break;case"together":od(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function Rl(i,s){(s.mode&1)===0&&i!==null&&(i.alternate=null,s.alternate=null,s.flags|=2)}function Wi(i,s,a){if(i!==null&&(s.dependencies=i.dependencies),es|=s.lanes,(a&s.childLanes)===0)return null;if(i!==null&&s.child!==i.child)throw Error(t(153));if(s.child!==null){for(i=s.child,a=Cr(i,i.pendingProps),s.child=a,a.return=s;i.sibling!==null;)i=i.sibling,a=a.sibling=Cr(i,i.pendingProps),a.return=s;a.sibling=null}return s.child}function FS(i,s,a){switch(s.tag){case 3:cg(s),Bs();break;case 5:Rm(s);break;case 1:Pn(s.type)&&cl(s);break;case 4:Bc(s,s.stateNode.containerInfo);break;case 10:var d=s.type._context,p=s.memoizedProps.value;Ut(gl,d._currentValue),d._currentValue=p;break;case 13:if(d=s.memoizedState,d!==null)return d.dehydrated!==null?(Ut(Vt,Vt.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?fg(i,s,a):(Ut(Vt,Vt.current&1),i=Wi(i,s,a),i!==null?i.sibling:null);Ut(Vt,Vt.current&1);break;case 19:if(d=(a&s.childLanes)!==0,(i.flags&128)!==0){if(d)return pg(i,s,a);s.flags|=128}if(p=s.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ut(Vt,Vt.current),d)break;return null;case 22:case 23:return s.lanes=0,ag(i,s,a)}return Wi(i,s,a)}var mg,ad,gg,vg;mg=function(i,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)i.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},ad=function(){},gg=function(i,s,a,d){var p=i.memoizedProps;if(p!==d){i=s.stateNode,Qr(wi.current);var x=null;switch(a){case"input":p=H(i,p),d=H(i,d),x=[];break;case"select":p=se({},p,{value:void 0}),d=se({},d,{value:void 0}),x=[];break;case"textarea":p=A(i,p),d=A(i,d),x=[];break;default:typeof p.onClick!="function"&&typeof d.onClick=="function"&&(i.onclick=al)}gt(a,d);var T;a=null;for(J in p)if(!d.hasOwnProperty(J)&&p.hasOwnProperty(J)&&p[J]!=null)if(J==="style"){var F=p[J];for(T in F)F.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else J!=="dangerouslySetInnerHTML"&&J!=="children"&&J!=="suppressContentEditableWarning"&&J!=="suppressHydrationWarning"&&J!=="autoFocus"&&(o.hasOwnProperty(J)?x||(x=[]):(x=x||[]).push(J,null));for(J in d){var G=d[J];if(F=p!=null?p[J]:void 0,d.hasOwnProperty(J)&&G!==F&&(G!=null||F!=null))if(J==="style")if(F){for(T in F)!F.hasOwnProperty(T)||G&&G.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in G)G.hasOwnProperty(T)&&F[T]!==G[T]&&(a||(a={}),a[T]=G[T])}else a||(x||(x=[]),x.push(J,a)),a=G;else J==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,F=F?F.__html:void 0,G!=null&&F!==G&&(x=x||[]).push(J,G)):J==="children"?typeof G!="string"&&typeof G!="number"||(x=x||[]).push(J,""+G):J!=="suppressContentEditableWarning"&&J!=="suppressHydrationWarning"&&(o.hasOwnProperty(J)?(G!=null&&J==="onScroll"&&kt("scroll",i),x||F===G||(x=[])):(x=x||[]).push(J,G))}a&&(x=x||[]).push("style",a);var J=x;(s.updateQueue=J)&&(s.flags|=4)}},vg=function(i,s,a,d){a!==d&&(s.flags|=4)};function ra(i,s){if(!zt)switch(i.tailMode){case"hidden":s=i.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?i.tail=null:a.sibling=null;break;case"collapsed":a=i.tail;for(var d=null;a!==null;)a.alternate!==null&&(d=a),a=a.sibling;d===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:d.sibling=null}}function gn(i){var s=i.alternate!==null&&i.alternate.child===i.child,a=0,d=0;if(s)for(var p=i.child;p!==null;)a|=p.lanes|p.childLanes,d|=p.subtreeFlags&14680064,d|=p.flags&14680064,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)a|=p.lanes|p.childLanes,d|=p.subtreeFlags,d|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=d,i.childLanes=a,s}function OS(i,s,a){var d=s.pendingProps;switch(bc(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(s),null;case 1:return Pn(s.type)&&ul(),gn(s),null;case 3:return d=s.stateNode,Gs(),Bt(bn),Bt(pn),Hc(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(i===null||i.child===null)&&(pl(s)?s.flags|=4:i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,ci!==null&&(xd(ci),ci=null))),ad(i,s),gn(s),null;case 5:zc(s);var p=Qr(Jo.current);if(a=s.type,i!==null&&s.stateNode!=null)gg(i,s,a,d,p),i.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!d){if(s.stateNode===null)throw Error(t(166));return gn(s),null}if(i=Qr(wi.current),pl(s)){d=s.stateNode,a=s.type;var x=s.memoizedProps;switch(d[Ti]=s,d[Yo]=x,i=(s.mode&1)!==0,a){case"dialog":kt("cancel",d),kt("close",d);break;case"iframe":case"object":case"embed":kt("load",d);break;case"video":case"audio":for(p=0;p<jo.length;p++)kt(jo[p],d);break;case"source":kt("error",d);break;case"img":case"image":case"link":kt("error",d),kt("load",d);break;case"details":kt("toggle",d);break;case"input":yt(d,x),kt("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!x.multiple},kt("invalid",d);break;case"textarea":K(d,x),kt("invalid",d)}gt(a,x),p=null;for(var T in x)if(x.hasOwnProperty(T)){var F=x[T];T==="children"?typeof F=="string"?d.textContent!==F&&(x.suppressHydrationWarning!==!0&&ol(d.textContent,F,i),p=["children",F]):typeof F=="number"&&d.textContent!==""+F&&(x.suppressHydrationWarning!==!0&&ol(d.textContent,F,i),p=["children",""+F]):o.hasOwnProperty(T)&&F!=null&&T==="onScroll"&&kt("scroll",d)}switch(a){case"input":At(d),je(d,x,!0);break;case"textarea":At(d),_e(d);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(d.onclick=al)}d=p,s.updateQueue=d,d!==null&&(s.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=me(a)),i==="http://www.w3.org/1999/xhtml"?a==="script"?(i=T.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof d.is=="string"?i=T.createElement(a,{is:d.is}):(i=T.createElement(a),a==="select"&&(T=i,d.multiple?T.multiple=!0:d.size&&(T.size=d.size))):i=T.createElementNS(i,a),i[Ti]=s,i[Yo]=d,mg(i,s,!1,!1),s.stateNode=i;e:{switch(T=ut(a,d),a){case"dialog":kt("cancel",i),kt("close",i),p=d;break;case"iframe":case"object":case"embed":kt("load",i),p=d;break;case"video":case"audio":for(p=0;p<jo.length;p++)kt(jo[p],i);p=d;break;case"source":kt("error",i),p=d;break;case"img":case"image":case"link":kt("error",i),kt("load",i),p=d;break;case"details":kt("toggle",i),p=d;break;case"input":yt(i,d),p=H(i,d),kt("invalid",i);break;case"option":p=d;break;case"select":i._wrapperState={wasMultiple:!!d.multiple},p=se({},d,{value:void 0}),kt("invalid",i);break;case"textarea":K(i,d),p=A(i,d),kt("invalid",i);break;default:p=d}gt(a,p),F=p;for(x in F)if(F.hasOwnProperty(x)){var G=F[x];x==="style"?it(i,G):x==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Oe(i,G)):x==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&mt(i,G):typeof G=="number"&&mt(i,""+G):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?G!=null&&x==="onScroll"&&kt("scroll",i):G!=null&&b(i,x,G,T))}switch(a){case"input":At(i),je(i,d,!1);break;case"textarea":At(i),_e(i);break;case"option":d.value!=null&&i.setAttribute("value",""+Re(d.value));break;case"select":i.multiple=!!d.multiple,x=d.value,x!=null?L(i,!!d.multiple,x,!1):d.defaultValue!=null&&L(i,!!d.multiple,d.defaultValue,!0);break;default:typeof p.onClick=="function"&&(i.onclick=al)}switch(a){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return gn(s),null;case 6:if(i&&s.stateNode!=null)vg(i,s,i.memoizedProps,d);else{if(typeof d!="string"&&s.stateNode===null)throw Error(t(166));if(a=Qr(Jo.current),Qr(wi.current),pl(s)){if(d=s.stateNode,a=s.memoizedProps,d[Ti]=s,(x=d.nodeValue!==a)&&(i=zn,i!==null))switch(i.tag){case 3:ol(d.nodeValue,a,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&ol(d.nodeValue,a,(i.mode&1)!==0)}x&&(s.flags|=4)}else d=(a.nodeType===9?a:a.ownerDocument).createTextNode(d),d[Ti]=s,s.stateNode=d}return gn(s),null;case 13:if(Bt(Vt),d=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(zt&&Vn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)ym(),Bs(),s.flags|=98560,x=!1;else if(x=pl(s),d!==null&&d.dehydrated!==null){if(i===null){if(!x)throw Error(t(318));if(x=s.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Ti]=s}else Bs(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;gn(s),x=!1}else ci!==null&&(xd(ci),ci=null),x=!0;if(!x)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(d=d!==null,d!==(i!==null&&i.memoizedState!==null)&&d&&(s.child.flags|=8192,(s.mode&1)!==0&&(i===null||(Vt.current&1)!==0?tn===0&&(tn=3):Sd())),s.updateQueue!==null&&(s.flags|=4),gn(s),null);case 4:return Gs(),ad(i,s),i===null&&Xo(s.stateNode.containerInfo),gn(s),null;case 10:return Uc(s.type._context),gn(s),null;case 17:return Pn(s.type)&&ul(),gn(s),null;case 19:if(Bt(Vt),x=s.memoizedState,x===null)return gn(s),null;if(d=(s.flags&128)!==0,T=x.rendering,T===null)if(d)ra(x,!1);else{if(tn!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(T=yl(i),T!==null){for(s.flags|=128,ra(x,!1),d=T.updateQueue,d!==null&&(s.updateQueue=d,s.flags|=4),s.subtreeFlags=0,d=a,a=s.child;a!==null;)x=a,i=d,x.flags&=14680066,T=x.alternate,T===null?(x.childLanes=0,x.lanes=i,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=T.childLanes,x.lanes=T.lanes,x.child=T.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=T.memoizedProps,x.memoizedState=T.memoizedState,x.updateQueue=T.updateQueue,x.type=T.type,i=T.dependencies,x.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),a=a.sibling;return Ut(Vt,Vt.current&1|2),s.child}i=i.sibling}x.tail!==null&&we()>qs&&(s.flags|=128,d=!0,ra(x,!1),s.lanes=4194304)}else{if(!d)if(i=yl(T),i!==null){if(s.flags|=128,d=!0,a=i.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),ra(x,!0),x.tail===null&&x.tailMode==="hidden"&&!T.alternate&&!zt)return gn(s),null}else 2*we()-x.renderingStartTime>qs&&a!==1073741824&&(s.flags|=128,d=!0,ra(x,!1),s.lanes=4194304);x.isBackwards?(T.sibling=s.child,s.child=T):(a=x.last,a!==null?a.sibling=T:s.child=T,x.last=T)}return x.tail!==null?(s=x.tail,x.rendering=s,x.tail=s.sibling,x.renderingStartTime=we(),s.sibling=null,a=Vt.current,Ut(Vt,d?a&1|2:a&1),s):(gn(s),null);case 22:case 23:return yd(),d=s.memoizedState!==null,i!==null&&i.memoizedState!==null!==d&&(s.flags|=8192),d&&(s.mode&1)!==0?(Hn&1073741824)!==0&&(gn(s),s.subtreeFlags&6&&(s.flags|=8192)):gn(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function kS(i,s){switch(bc(s),s.tag){case 1:return Pn(s.type)&&ul(),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return Gs(),Bt(bn),Bt(pn),Hc(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 5:return zc(s),null;case 13:if(Bt(Vt),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(t(340));Bs()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return Bt(Vt),null;case 4:return Gs(),null;case 10:return Uc(s.type._context),null;case 22:case 23:return yd(),null;case 24:return null;default:return null}}var bl=!1,vn=!1,BS=typeof WeakSet=="function"?WeakSet:Set,ke=null;function js(i,s){var a=i.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(d){Wt(i,s,d)}else a.current=null}function ld(i,s,a){try{a()}catch(d){Wt(i,s,d)}}var xg=!1;function zS(i,s){if(yc=$a,i=Kp(),fc(i)){if("selectionStart"in i)var a={start:i.selectionStart,end:i.selectionEnd};else e:{a=(a=i.ownerDocument)&&a.defaultView||window;var d=a.getSelection&&a.getSelection();if(d&&d.rangeCount!==0){a=d.anchorNode;var p=d.anchorOffset,x=d.focusNode;d=d.focusOffset;try{a.nodeType,x.nodeType}catch{a=null;break e}var T=0,F=-1,G=-1,J=0,ye=0,Me=i,xe=null;t:for(;;){for(var Ue;Me!==a||p!==0&&Me.nodeType!==3||(F=T+p),Me!==x||d!==0&&Me.nodeType!==3||(G=T+d),Me.nodeType===3&&(T+=Me.nodeValue.length),(Ue=Me.firstChild)!==null;)xe=Me,Me=Ue;for(;;){if(Me===i)break t;if(xe===a&&++J===p&&(F=T),xe===x&&++ye===d&&(G=T),(Ue=Me.nextSibling)!==null)break;Me=xe,xe=Me.parentNode}Me=Ue}a=F===-1||G===-1?null:{start:F,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(Sc={focusedElem:i,selectionRange:a},$a=!1,ke=s;ke!==null;)if(s=ke,i=s.child,(s.subtreeFlags&1028)!==0&&i!==null)i.return=s,ke=i;else for(;ke!==null;){s=ke;try{var He=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(He!==null){var We=He.memoizedProps,Xt=He.memoizedState,Y=s.stateNode,W=Y.getSnapshotBeforeUpdate(s.elementType===s.type?We:di(s.type,We),Xt);Y.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var $=s.stateNode.containerInfo;$.nodeType===1?$.textContent="":$.nodeType===9&&$.documentElement&&$.removeChild($.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Wt(s,s.return,Ae)}if(i=s.sibling,i!==null){i.return=s.return,ke=i;break}ke=s.return}return He=xg,xg=!1,He}function sa(i,s,a){var d=s.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var p=d=d.next;do{if((p.tag&i)===i){var x=p.destroy;p.destroy=void 0,x!==void 0&&ld(s,a,x)}p=p.next}while(p!==d)}}function Pl(i,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&i)===i){var d=a.create;a.destroy=d()}a=a.next}while(a!==s)}}function ud(i){var s=i.ref;if(s!==null){var a=i.stateNode;switch(i.tag){case 5:i=a;break;default:i=a}typeof s=="function"?s(i):s.current=i}}function _g(i){var s=i.alternate;s!==null&&(i.alternate=null,_g(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&(delete s[Ti],delete s[Yo],delete s[wc],delete s[MS],delete s[ES])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function yg(i){return i.tag===5||i.tag===3||i.tag===4}function Sg(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||yg(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function cd(i,s,a){var d=i.tag;if(d===5||d===6)i=i.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(i,s):a.insertBefore(i,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(i,a)):(s=a,s.appendChild(i)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=al));else if(d!==4&&(i=i.child,i!==null))for(cd(i,s,a),i=i.sibling;i!==null;)cd(i,s,a),i=i.sibling}function dd(i,s,a){var d=i.tag;if(d===5||d===6)i=i.stateNode,s?a.insertBefore(i,s):a.appendChild(i);else if(d!==4&&(i=i.child,i!==null))for(dd(i,s,a),i=i.sibling;i!==null;)dd(i,s,a),i=i.sibling}var un=null,fi=!1;function Mr(i,s,a){for(a=a.child;a!==null;)Mg(i,s,a),a=a.sibling}function Mg(i,s,a){if(xt&&typeof xt.onCommitFiberUnmount=="function")try{xt.onCommitFiberUnmount(Ct,a)}catch{}switch(a.tag){case 5:vn||js(a,s);case 6:var d=un,p=fi;un=null,Mr(i,s,a),un=d,fi=p,un!==null&&(fi?(i=un,a=a.stateNode,i.nodeType===8?i.parentNode.removeChild(a):i.removeChild(a)):un.removeChild(a.stateNode));break;case 18:un!==null&&(fi?(i=un,a=a.stateNode,i.nodeType===8?Tc(i.parentNode,a):i.nodeType===1&&Tc(i,a),Oo(i)):Tc(un,a.stateNode));break;case 4:d=un,p=fi,un=a.stateNode.containerInfo,fi=!0,Mr(i,s,a),un=d,fi=p;break;case 0:case 11:case 14:case 15:if(!vn&&(d=a.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){p=d=d.next;do{var x=p,T=x.destroy;x=x.tag,T!==void 0&&((x&2)!==0||(x&4)!==0)&&ld(a,s,T),p=p.next}while(p!==d)}Mr(i,s,a);break;case 1:if(!vn&&(js(a,s),d=a.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=a.memoizedProps,d.state=a.memoizedState,d.componentWillUnmount()}catch(F){Wt(a,s,F)}Mr(i,s,a);break;case 21:Mr(i,s,a);break;case 22:a.mode&1?(vn=(d=vn)||a.memoizedState!==null,Mr(i,s,a),vn=d):Mr(i,s,a);break;default:Mr(i,s,a)}}function Eg(i){var s=i.updateQueue;if(s!==null){i.updateQueue=null;var a=i.stateNode;a===null&&(a=i.stateNode=new BS),s.forEach(function(d){var p=$S.bind(null,i,d);a.has(d)||(a.add(d),d.then(p,p))})}}function hi(i,s){var a=s.deletions;if(a!==null)for(var d=0;d<a.length;d++){var p=a[d];try{var x=i,T=s,F=T;e:for(;F!==null;){switch(F.tag){case 5:un=F.stateNode,fi=!1;break e;case 3:un=F.stateNode.containerInfo,fi=!0;break e;case 4:un=F.stateNode.containerInfo,fi=!0;break e}F=F.return}if(un===null)throw Error(t(160));Mg(x,T,p),un=null,fi=!1;var G=p.alternate;G!==null&&(G.return=null),p.return=null}catch(J){Wt(p,s,J)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)Tg(s,i),s=s.sibling}function Tg(i,s){var a=i.alternate,d=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(hi(s,i),Ci(i),d&4){try{sa(3,i,i.return),Pl(3,i)}catch(We){Wt(i,i.return,We)}try{sa(5,i,i.return)}catch(We){Wt(i,i.return,We)}}break;case 1:hi(s,i),Ci(i),d&512&&a!==null&&js(a,a.return);break;case 5:if(hi(s,i),Ci(i),d&512&&a!==null&&js(a,a.return),i.flags&32){var p=i.stateNode;try{mt(p,"")}catch(We){Wt(i,i.return,We)}}if(d&4&&(p=i.stateNode,p!=null)){var x=i.memoizedProps,T=a!==null?a.memoizedProps:x,F=i.type,G=i.updateQueue;if(i.updateQueue=null,G!==null)try{F==="input"&&x.type==="radio"&&x.name!=null&&ot(p,x),ut(F,T);var J=ut(F,x);for(T=0;T<G.length;T+=2){var ye=G[T],Me=G[T+1];ye==="style"?it(p,Me):ye==="dangerouslySetInnerHTML"?Oe(p,Me):ye==="children"?mt(p,Me):b(p,ye,Me,J)}switch(F){case"input":ft(p,x);break;case"textarea":ve(p,x);break;case"select":var xe=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!x.multiple;var Ue=x.value;Ue!=null?L(p,!!x.multiple,Ue,!1):xe!==!!x.multiple&&(x.defaultValue!=null?L(p,!!x.multiple,x.defaultValue,!0):L(p,!!x.multiple,x.multiple?[]:"",!1))}p[Yo]=x}catch(We){Wt(i,i.return,We)}}break;case 6:if(hi(s,i),Ci(i),d&4){if(i.stateNode===null)throw Error(t(162));p=i.stateNode,x=i.memoizedProps;try{p.nodeValue=x}catch(We){Wt(i,i.return,We)}}break;case 3:if(hi(s,i),Ci(i),d&4&&a!==null&&a.memoizedState.isDehydrated)try{Oo(s.containerInfo)}catch(We){Wt(i,i.return,We)}break;case 4:hi(s,i),Ci(i);break;case 13:hi(s,i),Ci(i),p=i.child,p.flags&8192&&(x=p.memoizedState!==null,p.stateNode.isHidden=x,!x||p.alternate!==null&&p.alternate.memoizedState!==null||(pd=we())),d&4&&Eg(i);break;case 22:if(ye=a!==null&&a.memoizedState!==null,i.mode&1?(vn=(J=vn)||ye,hi(s,i),vn=J):hi(s,i),Ci(i),d&8192){if(J=i.memoizedState!==null,(i.stateNode.isHidden=J)&&!ye&&(i.mode&1)!==0)for(ke=i,ye=i.child;ye!==null;){for(Me=ke=ye;ke!==null;){switch(xe=ke,Ue=xe.child,xe.tag){case 0:case 11:case 14:case 15:sa(4,xe,xe.return);break;case 1:js(xe,xe.return);var He=xe.stateNode;if(typeof He.componentWillUnmount=="function"){d=xe,a=xe.return;try{s=d,He.props=s.memoizedProps,He.state=s.memoizedState,He.componentWillUnmount()}catch(We){Wt(d,a,We)}}break;case 5:js(xe,xe.return);break;case 22:if(xe.memoizedState!==null){Cg(Me);continue}}Ue!==null?(Ue.return=xe,ke=Ue):Cg(Me)}ye=ye.sibling}e:for(ye=null,Me=i;;){if(Me.tag===5){if(ye===null){ye=Me;try{p=Me.stateNode,J?(x=p.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(F=Me.stateNode,G=Me.memoizedProps.style,T=G!=null&&G.hasOwnProperty("display")?G.display:null,F.style.display=tt("display",T))}catch(We){Wt(i,i.return,We)}}}else if(Me.tag===6){if(ye===null)try{Me.stateNode.nodeValue=J?"":Me.memoizedProps}catch(We){Wt(i,i.return,We)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===i)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===i)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===i)break e;ye===Me&&(ye=null),Me=Me.return}ye===Me&&(ye=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:hi(s,i),Ci(i),d&4&&Eg(i);break;case 21:break;default:hi(s,i),Ci(i)}}function Ci(i){var s=i.flags;if(s&2){try{e:{for(var a=i.return;a!==null;){if(yg(a)){var d=a;break e}a=a.return}throw Error(t(160))}switch(d.tag){case 5:var p=d.stateNode;d.flags&32&&(mt(p,""),d.flags&=-33);var x=Sg(i);dd(i,x,p);break;case 3:case 4:var T=d.stateNode.containerInfo,F=Sg(i);cd(i,F,T);break;default:throw Error(t(161))}}catch(G){Wt(i,i.return,G)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function VS(i,s,a){ke=i,wg(i)}function wg(i,s,a){for(var d=(i.mode&1)!==0;ke!==null;){var p=ke,x=p.child;if(p.tag===22&&d){var T=p.memoizedState!==null||bl;if(!T){var F=p.alternate,G=F!==null&&F.memoizedState!==null||vn;F=bl;var J=vn;if(bl=T,(vn=G)&&!J)for(ke=p;ke!==null;)T=ke,G=T.child,T.tag===22&&T.memoizedState!==null?Rg(p):G!==null?(G.return=T,ke=G):Rg(p);for(;x!==null;)ke=x,wg(x),x=x.sibling;ke=p,bl=F,vn=J}Ag(i)}else(p.subtreeFlags&8772)!==0&&x!==null?(x.return=p,ke=x):Ag(i)}}function Ag(i){for(;ke!==null;){var s=ke;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:vn||Pl(5,s);break;case 1:var d=s.stateNode;if(s.flags&4&&!vn)if(a===null)d.componentDidMount();else{var p=s.elementType===s.type?a.memoizedProps:di(s.type,a.memoizedProps);d.componentDidUpdate(p,a.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var x=s.updateQueue;x!==null&&Cm(s,x,d);break;case 3:var T=s.updateQueue;if(T!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}Cm(s,T,a)}break;case 5:var F=s.stateNode;if(a===null&&s.flags&4){a=F;var G=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var J=s.alternate;if(J!==null){var ye=J.memoizedState;if(ye!==null){var Me=ye.dehydrated;Me!==null&&Oo(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}vn||s.flags&512&&ud(s)}catch(xe){Wt(s,s.return,xe)}}if(s===i){ke=null;break}if(a=s.sibling,a!==null){a.return=s.return,ke=a;break}ke=s.return}}function Cg(i){for(;ke!==null;){var s=ke;if(s===i){ke=null;break}var a=s.sibling;if(a!==null){a.return=s.return,ke=a;break}ke=s.return}}function Rg(i){for(;ke!==null;){var s=ke;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{Pl(4,s)}catch(G){Wt(s,a,G)}break;case 1:var d=s.stateNode;if(typeof d.componentDidMount=="function"){var p=s.return;try{d.componentDidMount()}catch(G){Wt(s,p,G)}}var x=s.return;try{ud(s)}catch(G){Wt(s,x,G)}break;case 5:var T=s.return;try{ud(s)}catch(G){Wt(s,T,G)}}}catch(G){Wt(s,s.return,G)}if(s===i){ke=null;break}var F=s.sibling;if(F!==null){F.return=s.return,ke=F;break}ke=s.return}}var HS=Math.ceil,Dl=w.ReactCurrentDispatcher,fd=w.ReactCurrentOwner,ei=w.ReactCurrentBatchConfig,Mt=0,on=null,$t=null,cn=0,Hn=0,Xs=vr(0),tn=0,oa=null,es=0,Ll=0,hd=0,aa=null,Ln=null,pd=0,qs=1/0,ji=null,Nl=!1,md=null,Er=null,Il=!1,Tr=null,Ul=0,la=0,gd=null,Fl=-1,Ol=0;function wn(){return(Mt&6)!==0?we():Fl!==-1?Fl:Fl=we()}function wr(i){return(i.mode&1)===0?1:(Mt&2)!==0&&cn!==0?cn&-cn:wS.transition!==null?(Ol===0&&(Ol=En()),Ol):(i=Dt,i!==0||(i=window.event,i=i===void 0?16:Pp(i.type)),i)}function pi(i,s,a,d){if(50<la)throw la=0,gd=null,Error(t(185));Rn(i,a,d),((Mt&2)===0||i!==on)&&(i===on&&((Mt&2)===0&&(Ll|=a),tn===4&&Ar(i,cn)),Nn(i,d),a===1&&Mt===0&&(s.mode&1)===0&&(qs=we()+500,dl&&_r()))}function Nn(i,s){var a=i.callbackNode;Yn(i,s);var d=Ei(i,i===on?cn:0);if(d===0)a!==null&&ne(a),i.callbackNode=null,i.callbackPriority=0;else if(s=d&-d,i.callbackPriority!==s){if(a!=null&&ne(a),s===1)i.tag===0?TS(Pg.bind(null,i)):mm(Pg.bind(null,i)),yS(function(){(Mt&6)===0&&_r()}),a=null;else{switch(Mp(d)){case 1:a=Ge;break;case 4:a=rt;break;case 16:a=at;break;case 536870912:a=_t;break;default:a=at}a=kg(a,bg.bind(null,i))}i.callbackPriority=s,i.callbackNode=a}}function bg(i,s){if(Fl=-1,Ol=0,(Mt&6)!==0)throw Error(t(327));var a=i.callbackNode;if(Ys()&&i.callbackNode!==a)return null;var d=Ei(i,i===on?cn:0);if(d===0)return null;if((d&30)!==0||(d&i.expiredLanes)!==0||s)s=kl(i,d);else{s=d;var p=Mt;Mt|=2;var x=Lg();(on!==i||cn!==s)&&(ji=null,qs=we()+500,ns(i,s));do try{jS();break}catch(F){Dg(i,F)}while(!0);Ic(),Dl.current=x,Mt=p,$t!==null?s=0:(on=null,cn=0,s=tn)}if(s!==0){if(s===2&&(p=Oi(i),p!==0&&(d=p,s=vd(i,p))),s===1)throw a=oa,ns(i,0),Ar(i,d),Nn(i,we()),a;if(s===6)Ar(i,d);else{if(p=i.current.alternate,(d&30)===0&&!GS(p)&&(s=kl(i,d),s===2&&(x=Oi(i),x!==0&&(d=x,s=vd(i,x))),s===1))throw a=oa,ns(i,0),Ar(i,d),Nn(i,we()),a;switch(i.finishedWork=p,i.finishedLanes=d,s){case 0:case 1:throw Error(t(345));case 2:is(i,Ln,ji);break;case 3:if(Ar(i,d),(d&130023424)===d&&(s=pd+500-we(),10<s)){if(Ei(i,0)!==0)break;if(p=i.suspendedLanes,(p&d)!==d){wn(),i.pingedLanes|=i.suspendedLanes&p;break}i.timeoutHandle=Ec(is.bind(null,i,Ln,ji),s);break}is(i,Ln,ji);break;case 4:if(Ar(i,d),(d&4194240)===d)break;for(s=i.eventTimes,p=-1;0<d;){var T=31-dt(d);x=1<<T,T=s[T],T>p&&(p=T),d&=~x}if(d=p,d=we()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*HS(d/1960))-d,10<d){i.timeoutHandle=Ec(is.bind(null,i,Ln,ji),d);break}is(i,Ln,ji);break;case 5:is(i,Ln,ji);break;default:throw Error(t(329))}}}return Nn(i,we()),i.callbackNode===a?bg.bind(null,i):null}function vd(i,s){var a=aa;return i.current.memoizedState.isDehydrated&&(ns(i,s).flags|=256),i=kl(i,s),i!==2&&(s=Ln,Ln=a,s!==null&&xd(s)),i}function xd(i){Ln===null?Ln=i:Ln.push.apply(Ln,i)}function GS(i){for(var s=i;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var d=0;d<a.length;d++){var p=a[d],x=p.getSnapshot;p=p.value;try{if(!ui(x(),p))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Ar(i,s){for(s&=~hd,s&=~Ll,i.suspendedLanes|=s,i.pingedLanes&=~s,i=i.expirationTimes;0<s;){var a=31-dt(s),d=1<<a;i[a]=-1,s&=~d}}function Pg(i){if((Mt&6)!==0)throw Error(t(327));Ys();var s=Ei(i,0);if((s&1)===0)return Nn(i,we()),null;var a=kl(i,s);if(i.tag!==0&&a===2){var d=Oi(i);d!==0&&(s=d,a=vd(i,d))}if(a===1)throw a=oa,ns(i,0),Ar(i,s),Nn(i,we()),a;if(a===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=s,is(i,Ln,ji),Nn(i,we()),null}function _d(i,s){var a=Mt;Mt|=1;try{return i(s)}finally{Mt=a,Mt===0&&(qs=we()+500,dl&&_r())}}function ts(i){Tr!==null&&Tr.tag===0&&(Mt&6)===0&&Ys();var s=Mt;Mt|=1;var a=ei.transition,d=Dt;try{if(ei.transition=null,Dt=1,i)return i()}finally{Dt=d,ei.transition=a,Mt=s,(Mt&6)===0&&_r()}}function yd(){Hn=Xs.current,Bt(Xs)}function ns(i,s){i.finishedWork=null,i.finishedLanes=0;var a=i.timeoutHandle;if(a!==-1&&(i.timeoutHandle=-1,_S(a)),$t!==null)for(a=$t.return;a!==null;){var d=a;switch(bc(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&ul();break;case 3:Gs(),Bt(bn),Bt(pn),Hc();break;case 5:zc(d);break;case 4:Gs();break;case 13:Bt(Vt);break;case 19:Bt(Vt);break;case 10:Uc(d.type._context);break;case 22:case 23:yd()}a=a.return}if(on=i,$t=i=Cr(i.current,null),cn=Hn=s,tn=0,oa=null,hd=Ll=es=0,Ln=aa=null,Zr!==null){for(s=0;s<Zr.length;s++)if(a=Zr[s],d=a.interleaved,d!==null){a.interleaved=null;var p=d.next,x=a.pending;if(x!==null){var T=x.next;x.next=p,d.next=T}a.pending=d}Zr=null}return i}function Dg(i,s){do{var a=$t;try{if(Ic(),Sl.current=wl,Ml){for(var d=Ht.memoizedState;d!==null;){var p=d.queue;p!==null&&(p.pending=null),d=d.next}Ml=!1}if(Jr=0,sn=en=Ht=null,ea=!1,ta=0,fd.current=null,a===null||a.return===null){tn=1,oa=s,$t=null;break}e:{var x=i,T=a.return,F=a,G=s;if(s=cn,F.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var J=G,ye=F,Me=ye.tag;if((ye.mode&1)===0&&(Me===0||Me===11||Me===15)){var xe=ye.alternate;xe?(ye.updateQueue=xe.updateQueue,ye.memoizedState=xe.memoizedState,ye.lanes=xe.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Ue=ng(T);if(Ue!==null){Ue.flags&=-257,ig(Ue,T,F,x,s),Ue.mode&1&&tg(x,J,s),s=Ue,G=J;var He=s.updateQueue;if(He===null){var We=new Set;We.add(G),s.updateQueue=We}else He.add(G);break e}else{if((s&1)===0){tg(x,J,s),Sd();break e}G=Error(t(426))}}else if(zt&&F.mode&1){var Xt=ng(T);if(Xt!==null){(Xt.flags&65536)===0&&(Xt.flags|=256),ig(Xt,T,F,x,s),Lc(Ws(G,F));break e}}x=G=Ws(G,F),tn!==4&&(tn=2),aa===null?aa=[x]:aa.push(x),x=T;do{switch(x.tag){case 3:x.flags|=65536,s&=-s,x.lanes|=s;var Y=Jm(x,G,s);Am(x,Y);break e;case 1:F=G;var W=x.type,$=x.stateNode;if((x.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||$!==null&&typeof $.componentDidCatch=="function"&&(Er===null||!Er.has($)))){x.flags|=65536,s&=-s,x.lanes|=s;var Ae=eg(x,F,s);Am(x,Ae);break e}}x=x.return}while(x!==null)}Ig(a)}catch(Ke){s=Ke,$t===a&&a!==null&&($t=a=a.return);continue}break}while(!0)}function Lg(){var i=Dl.current;return Dl.current=wl,i===null?wl:i}function Sd(){(tn===0||tn===3||tn===2)&&(tn=4),on===null||(es&268435455)===0&&(Ll&268435455)===0||Ar(on,cn)}function kl(i,s){var a=Mt;Mt|=2;var d=Lg();(on!==i||cn!==s)&&(ji=null,ns(i,s));do try{WS();break}catch(p){Dg(i,p)}while(!0);if(Ic(),Mt=a,Dl.current=d,$t!==null)throw Error(t(261));return on=null,cn=0,tn}function WS(){for(;$t!==null;)Ng($t)}function jS(){for(;$t!==null&&!q();)Ng($t)}function Ng(i){var s=Og(i.alternate,i,Hn);i.memoizedProps=i.pendingProps,s===null?Ig(i):$t=s,fd.current=null}function Ig(i){var s=i;do{var a=s.alternate;if(i=s.return,(s.flags&32768)===0){if(a=OS(a,s,Hn),a!==null){$t=a;return}}else{if(a=kS(a,s),a!==null){a.flags&=32767,$t=a;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{tn=6,$t=null;return}}if(s=s.sibling,s!==null){$t=s;return}$t=s=i}while(s!==null);tn===0&&(tn=5)}function is(i,s,a){var d=Dt,p=ei.transition;try{ei.transition=null,Dt=1,XS(i,s,a,d)}finally{ei.transition=p,Dt=d}return null}function XS(i,s,a,d){do Ys();while(Tr!==null);if((Mt&6)!==0)throw Error(t(327));a=i.finishedWork;var p=i.finishedLanes;if(a===null)return null;if(i.finishedWork=null,i.finishedLanes=0,a===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var x=a.lanes|a.childLanes;if(Xa(i,x),i===on&&($t=on=null,cn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Il||(Il=!0,kg(at,function(){return Ys(),null})),x=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||x){x=ei.transition,ei.transition=null;var T=Dt;Dt=1;var F=Mt;Mt|=4,fd.current=null,zS(i,a),Tg(a,i),fS(Sc),$a=!!yc,Sc=yc=null,i.current=a,VS(a),Ce(),Mt=F,Dt=T,ei.transition=x}else i.current=a;if(Il&&(Il=!1,Tr=i,Ul=p),x=i.pendingLanes,x===0&&(Er=null),fn(a.stateNode),Nn(i,we()),s!==null)for(d=i.onRecoverableError,a=0;a<s.length;a++)p=s[a],d(p.value,{componentStack:p.stack,digest:p.digest});if(Nl)throw Nl=!1,i=md,md=null,i;return(Ul&1)!==0&&i.tag!==0&&Ys(),x=i.pendingLanes,(x&1)!==0?i===gd?la++:(la=0,gd=i):la=0,_r(),null}function Ys(){if(Tr!==null){var i=Mp(Ul),s=ei.transition,a=Dt;try{if(ei.transition=null,Dt=16>i?16:i,Tr===null)var d=!1;else{if(i=Tr,Tr=null,Ul=0,(Mt&6)!==0)throw Error(t(331));var p=Mt;for(Mt|=4,ke=i.current;ke!==null;){var x=ke,T=x.child;if((ke.flags&16)!==0){var F=x.deletions;if(F!==null){for(var G=0;G<F.length;G++){var J=F[G];for(ke=J;ke!==null;){var ye=ke;switch(ye.tag){case 0:case 11:case 15:sa(8,ye,x)}var Me=ye.child;if(Me!==null)Me.return=ye,ke=Me;else for(;ke!==null;){ye=ke;var xe=ye.sibling,Ue=ye.return;if(_g(ye),ye===J){ke=null;break}if(xe!==null){xe.return=Ue,ke=xe;break}ke=Ue}}}var He=x.alternate;if(He!==null){var We=He.child;if(We!==null){He.child=null;do{var Xt=We.sibling;We.sibling=null,We=Xt}while(We!==null)}}ke=x}}if((x.subtreeFlags&2064)!==0&&T!==null)T.return=x,ke=T;else e:for(;ke!==null;){if(x=ke,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:sa(9,x,x.return)}var Y=x.sibling;if(Y!==null){Y.return=x.return,ke=Y;break e}ke=x.return}}var W=i.current;for(ke=W;ke!==null;){T=ke;var $=T.child;if((T.subtreeFlags&2064)!==0&&$!==null)$.return=T,ke=$;else e:for(T=W;ke!==null;){if(F=ke,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:Pl(9,F)}}catch(Ke){Wt(F,F.return,Ke)}if(F===T){ke=null;break e}var Ae=F.sibling;if(Ae!==null){Ae.return=F.return,ke=Ae;break e}ke=F.return}}if(Mt=p,_r(),xt&&typeof xt.onPostCommitFiberRoot=="function")try{xt.onPostCommitFiberRoot(Ct,i)}catch{}d=!0}return d}finally{Dt=a,ei.transition=s}}return!1}function Ug(i,s,a){s=Ws(a,s),s=Jm(i,s,1),i=Sr(i,s,1),s=wn(),i!==null&&(Rn(i,1,s),Nn(i,s))}function Wt(i,s,a){if(i.tag===3)Ug(i,i,a);else for(;s!==null;){if(s.tag===3){Ug(s,i,a);break}else if(s.tag===1){var d=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(Er===null||!Er.has(d))){i=Ws(a,i),i=eg(s,i,1),s=Sr(s,i,1),i=wn(),s!==null&&(Rn(s,1,i),Nn(s,i));break}}s=s.return}}function qS(i,s,a){var d=i.pingCache;d!==null&&d.delete(s),s=wn(),i.pingedLanes|=i.suspendedLanes&a,on===i&&(cn&a)===a&&(tn===4||tn===3&&(cn&130023424)===cn&&500>we()-pd?ns(i,0):hd|=a),Nn(i,s)}function Fg(i,s){s===0&&((i.mode&1)===0?s=1:(s=li,li<<=1,(li&130023424)===0&&(li=4194304)));var a=wn();i=Hi(i,s),i!==null&&(Rn(i,s,a),Nn(i,a))}function YS(i){var s=i.memoizedState,a=0;s!==null&&(a=s.retryLane),Fg(i,a)}function $S(i,s){var a=0;switch(i.tag){case 13:var d=i.stateNode,p=i.memoizedState;p!==null&&(a=p.retryLane);break;case 19:d=i.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(s),Fg(i,a)}var Og;Og=function(i,s,a){if(i!==null)if(i.memoizedProps!==s.pendingProps||bn.current)Dn=!0;else{if((i.lanes&a)===0&&(s.flags&128)===0)return Dn=!1,FS(i,s,a);Dn=(i.flags&131072)!==0}else Dn=!1,zt&&(s.flags&1048576)!==0&&gm(s,hl,s.index);switch(s.lanes=0,s.tag){case 2:var d=s.type;Rl(i,s),i=s.pendingProps;var p=Fs(s,pn.current);Hs(s,a),p=jc(null,s,d,i,p,a);var x=Xc();return s.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Pn(d)?(x=!0,cl(s)):x=!1,s.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,kc(s),p.updater=Al,s.stateNode=p,p._reactInternals=s,Qc(s,d,i,a),s=nd(null,s,d,!0,x,a)):(s.tag=0,zt&&x&&Rc(s),Tn(null,s,p,a),s=s.child),s;case 16:d=s.elementType;e:{switch(Rl(i,s),i=s.pendingProps,p=d._init,d=p(d._payload),s.type=d,p=s.tag=ZS(d),i=di(d,i),p){case 0:s=td(null,s,d,i,a);break e;case 1:s=ug(null,s,d,i,a);break e;case 11:s=rg(null,s,d,i,a);break e;case 14:s=sg(null,s,d,di(d.type,i),a);break e}throw Error(t(306,d,""))}return s;case 0:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:di(d,p),td(i,s,d,p,a);case 1:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:di(d,p),ug(i,s,d,p,a);case 3:e:{if(cg(s),i===null)throw Error(t(387));d=s.pendingProps,x=s.memoizedState,p=x.element,wm(i,s),_l(s,d,null,a);var T=s.memoizedState;if(d=T.element,x.isDehydrated)if(x={element:d,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},s.updateQueue.baseState=x,s.memoizedState=x,s.flags&256){p=Ws(Error(t(423)),s),s=dg(i,s,d,a,p);break e}else if(d!==p){p=Ws(Error(t(424)),s),s=dg(i,s,d,a,p);break e}else for(Vn=gr(s.stateNode.containerInfo.firstChild),zn=s,zt=!0,ci=null,a=Em(s,null,d,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Bs(),d===p){s=Wi(i,s,a);break e}Tn(i,s,d,a)}s=s.child}return s;case 5:return Rm(s),i===null&&Dc(s),d=s.type,p=s.pendingProps,x=i!==null?i.memoizedProps:null,T=p.children,Mc(d,p)?T=null:x!==null&&Mc(d,x)&&(s.flags|=32),lg(i,s),Tn(i,s,T,a),s.child;case 6:return i===null&&Dc(s),null;case 13:return fg(i,s,a);case 4:return Bc(s,s.stateNode.containerInfo),d=s.pendingProps,i===null?s.child=zs(s,null,d,a):Tn(i,s,d,a),s.child;case 11:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:di(d,p),rg(i,s,d,p,a);case 7:return Tn(i,s,s.pendingProps,a),s.child;case 8:return Tn(i,s,s.pendingProps.children,a),s.child;case 12:return Tn(i,s,s.pendingProps.children,a),s.child;case 10:e:{if(d=s.type._context,p=s.pendingProps,x=s.memoizedProps,T=p.value,Ut(gl,d._currentValue),d._currentValue=T,x!==null)if(ui(x.value,T)){if(x.children===p.children&&!bn.current){s=Wi(i,s,a);break e}}else for(x=s.child,x!==null&&(x.return=s);x!==null;){var F=x.dependencies;if(F!==null){T=x.child;for(var G=F.firstContext;G!==null;){if(G.context===d){if(x.tag===1){G=Gi(-1,a&-a),G.tag=2;var J=x.updateQueue;if(J!==null){J=J.shared;var ye=J.pending;ye===null?G.next=G:(G.next=ye.next,ye.next=G),J.pending=G}}x.lanes|=a,G=x.alternate,G!==null&&(G.lanes|=a),Fc(x.return,a,s),F.lanes|=a;break}G=G.next}}else if(x.tag===10)T=x.type===s.type?null:x.child;else if(x.tag===18){if(T=x.return,T===null)throw Error(t(341));T.lanes|=a,F=T.alternate,F!==null&&(F.lanes|=a),Fc(T,a,s),T=x.sibling}else T=x.child;if(T!==null)T.return=x;else for(T=x;T!==null;){if(T===s){T=null;break}if(x=T.sibling,x!==null){x.return=T.return,T=x;break}T=T.return}x=T}Tn(i,s,p.children,a),s=s.child}return s;case 9:return p=s.type,d=s.pendingProps.children,Hs(s,a),p=Qn(p),d=d(p),s.flags|=1,Tn(i,s,d,a),s.child;case 14:return d=s.type,p=di(d,s.pendingProps),p=di(d.type,p),sg(i,s,d,p,a);case 15:return og(i,s,s.type,s.pendingProps,a);case 17:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:di(d,p),Rl(i,s),s.tag=1,Pn(d)?(i=!0,cl(s)):i=!1,Hs(s,a),Zm(s,d,p),Qc(s,d,p,a),nd(null,s,d,!0,i,a);case 19:return pg(i,s,a);case 22:return ag(i,s,a)}throw Error(t(156,s.tag))};function kg(i,s){return te(i,s)}function KS(i,s,a,d){this.tag=i,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(i,s,a,d){return new KS(i,s,a,d)}function Md(i){return i=i.prototype,!(!i||!i.isReactComponent)}function ZS(i){if(typeof i=="function")return Md(i)?1:0;if(i!=null){if(i=i.$$typeof,i===oe)return 11;if(i===pe)return 14}return 2}function Cr(i,s){var a=i.alternate;return a===null?(a=ti(i.tag,s,i.key,i.mode),a.elementType=i.elementType,a.type=i.type,a.stateNode=i.stateNode,a.alternate=i,i.alternate=a):(a.pendingProps=s,a.type=i.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=i.flags&14680064,a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,s=i.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=i.sibling,a.index=i.index,a.ref=i.ref,a}function Bl(i,s,a,d,p,x){var T=2;if(d=i,typeof i=="function")Md(i)&&(T=1);else if(typeof i=="string")T=5;else e:switch(i){case U:return rs(a.children,p,x,s);case O:T=8,p|=8;break;case D:return i=ti(12,a,s,p|2),i.elementType=D,i.lanes=x,i;case Q:return i=ti(13,a,s,p),i.elementType=Q,i.lanes=x,i;case fe:return i=ti(19,a,s,p),i.elementType=fe,i.lanes=x,i;case re:return zl(a,p,x,s);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case C:T=10;break e;case V:T=9;break e;case oe:T=11;break e;case pe:T=14;break e;case ce:T=16,d=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return s=ti(T,a,s,p),s.elementType=i,s.type=d,s.lanes=x,s}function rs(i,s,a,d){return i=ti(7,i,d,s),i.lanes=a,i}function zl(i,s,a,d){return i=ti(22,i,d,s),i.elementType=re,i.lanes=a,i.stateNode={isHidden:!1},i}function Ed(i,s,a){return i=ti(6,i,null,s),i.lanes=a,i}function Td(i,s,a){return s=ti(4,i.children!==null?i.children:[],i.key,s),s.lanes=a,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function QS(i,s,a,d,p){this.tag=s,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$n(0),this.expirationTimes=$n(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$n(0),this.identifierPrefix=d,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function wd(i,s,a,d,p,x,T,F,G){return i=new QS(i,s,a,F,G),s===1?(s=1,x===!0&&(s|=8)):s=0,x=ti(3,null,null,s),i.current=x,x.stateNode=i,x.memoizedState={element:d,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},kc(x),i}function JS(i,s,a){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:d==null?null:""+d,children:i,containerInfo:s,implementation:a}}function Bg(i){if(!i)return xr;i=i._reactInternals;e:{if(Mi(i)!==i||i.tag!==1)throw Error(t(170));var s=i;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Pn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(i.tag===1){var a=i.type;if(Pn(a))return hm(i,a,s)}return s}function zg(i,s,a,d,p,x,T,F,G){return i=wd(a,d,!0,i,p,x,T,F,G),i.context=Bg(null),a=i.current,d=wn(),p=wr(a),x=Gi(d,p),x.callback=s??null,Sr(a,x,p),i.current.lanes=p,Rn(i,p,d),Nn(i,d),i}function Vl(i,s,a,d){var p=s.current,x=wn(),T=wr(p);return a=Bg(a),s.context===null?s.context=a:s.pendingContext=a,s=Gi(x,T),s.payload={element:i},d=d===void 0?null:d,d!==null&&(s.callback=d),i=Sr(p,s,T),i!==null&&(pi(i,p,T,x),xl(i,p,T)),T}function Hl(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function Vg(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var a=i.retryLane;i.retryLane=a!==0&&a<s?a:s}}function Ad(i,s){Vg(i,s),(i=i.alternate)&&Vg(i,s)}function eM(){return null}var Hg=typeof reportError=="function"?reportError:function(i){console.error(i)};function Cd(i){this._internalRoot=i}Gl.prototype.render=Cd.prototype.render=function(i){var s=this._internalRoot;if(s===null)throw Error(t(409));Vl(i,s,null,null)},Gl.prototype.unmount=Cd.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var s=i.containerInfo;ts(function(){Vl(null,i,null,null)}),s[ki]=null}};function Gl(i){this._internalRoot=i}Gl.prototype.unstable_scheduleHydration=function(i){if(i){var s=wp();i={blockedOn:null,target:i,priority:s};for(var a=0;a<hr.length&&s!==0&&s<hr[a].priority;a++);hr.splice(a,0,i),a===0&&Rp(i)}};function Rd(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function Wl(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function Gg(){}function tM(i,s,a,d,p){if(p){if(typeof d=="function"){var x=d;d=function(){var J=Hl(T);x.call(J)}}var T=zg(s,d,i,0,null,!1,!1,"",Gg);return i._reactRootContainer=T,i[ki]=T.current,Xo(i.nodeType===8?i.parentNode:i),ts(),T}for(;p=i.lastChild;)i.removeChild(p);if(typeof d=="function"){var F=d;d=function(){var J=Hl(G);F.call(J)}}var G=wd(i,0,!1,null,null,!1,!1,"",Gg);return i._reactRootContainer=G,i[ki]=G.current,Xo(i.nodeType===8?i.parentNode:i),ts(function(){Vl(s,G,a,d)}),G}function jl(i,s,a,d,p){var x=a._reactRootContainer;if(x){var T=x;if(typeof p=="function"){var F=p;p=function(){var G=Hl(T);F.call(G)}}Vl(s,T,i,p)}else T=tM(a,s,i,p,d);return Hl(T)}Ep=function(i){switch(i.tag){case 3:var s=i.stateNode;if(s.current.memoizedState.isDehydrated){var a=Jt(s.pendingLanes);a!==0&&(Qu(s,a|1),Nn(s,we()),(Mt&6)===0&&(qs=we()+500,_r()))}break;case 13:ts(function(){var d=Hi(i,1);if(d!==null){var p=wn();pi(d,i,1,p)}}),Ad(i,1)}},Ju=function(i){if(i.tag===13){var s=Hi(i,134217728);if(s!==null){var a=wn();pi(s,i,134217728,a)}Ad(i,134217728)}},Tp=function(i){if(i.tag===13){var s=wr(i),a=Hi(i,s);if(a!==null){var d=wn();pi(a,i,s,d)}Ad(i,s)}},wp=function(){return Dt},Ap=function(i,s){var a=Dt;try{return Dt=i,s()}finally{Dt=a}},Pe=function(i,s,a){switch(s){case"input":if(ft(i,a),s=a.name,a.type==="radio"&&s!=null){for(a=i;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var d=a[s];if(d!==i&&d.form===i.form){var p=ll(d);if(!p)throw Error(t(90));le(d),ft(d,p)}}}break;case"textarea":ve(i,a);break;case"select":s=a.value,s!=null&&L(i,!!a.multiple,s,!1)}},Ot=_d,Qt=ts;var nM={usingClientEntryPoint:!1,Events:[$o,Is,ll,Le,ct,_d]},ua={findFiberByHostInstance:qr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},iM={bundleType:ua.bundleType,version:ua.version,rendererPackageName:ua.rendererPackageName,rendererConfig:ua.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=P(i),i===null?null:i.stateNode},findFiberByHostInstance:ua.findFiberByHostInstance||eM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xl.isDisabled&&Xl.supportsFiber)try{Ct=Xl.inject(iM),xt=Xl}catch{}}return In.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=nM,In.createPortal=function(i,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Rd(s))throw Error(t(200));return JS(i,s,null,a)},In.createRoot=function(i,s){if(!Rd(i))throw Error(t(299));var a=!1,d="",p=Hg;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(d=s.identifierPrefix),s.onRecoverableError!==void 0&&(p=s.onRecoverableError)),s=wd(i,1,!1,null,null,a,!1,d,p),i[ki]=s.current,Xo(i.nodeType===8?i.parentNode:i),new Cd(s)},In.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=P(s),i=i===null?null:i.stateNode,i},In.flushSync=function(i){return ts(i)},In.hydrate=function(i,s,a){if(!Wl(s))throw Error(t(200));return jl(null,i,s,!0,a)},In.hydrateRoot=function(i,s,a){if(!Rd(i))throw Error(t(405));var d=a!=null&&a.hydratedSources||null,p=!1,x="",T=Hg;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(x=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),s=zg(s,null,i,1,a??null,p,!1,x,T),i[ki]=s.current,Xo(i),d)for(i=0;i<d.length;i++)a=d[i],p=a._getVersion,p=p(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,p]:s.mutableSourceEagerHydrationData.push(a,p);return new Gl(s)},In.render=function(i,s,a){if(!Wl(s))throw Error(t(200));return jl(null,i,s,!1,a)},In.unmountComponentAtNode=function(i){if(!Wl(i))throw Error(t(40));return i._reactRootContainer?(ts(function(){jl(null,null,i,!1,function(){i._reactRootContainer=null,i[ki]=null})}),!0):!1},In.unstable_batchedUpdates=_d,In.unstable_renderSubtreeIntoContainer=function(i,s,a,d){if(!Wl(a))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return jl(i,s,a,!1,d)},In.version="18.3.1-next-f1338f8080-20240426",In}var Zg;function fM(){if(Zg)return Dd.exports;Zg=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),Dd.exports=dM(),Dd.exports}var Qg;function hM(){if(Qg)return ql;Qg=1;var n=fM();return ql.createRoot=n.createRoot,ql.hydrateRoot=n.hydrateRoot,ql}var pM=hM();const mM=gx(pM),Aa=he.createContext({});function bh(n){const e=he.useRef(null);return e.current===null&&(e.current=n()),e.current}const zu=he.createContext(null),Ph=he.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});class gM extends he.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const r=this.props.sizeRef.current;r.height=t.offsetHeight||0,r.width=t.offsetWidth||0,r.top=t.offsetTop,r.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function vM({children:n,isPresent:e}){const t=he.useId(),r=he.useRef(null),o=he.useRef({width:0,height:0,top:0,left:0}),{nonce:l}=he.useContext(Ph);return he.useInsertionEffect(()=>{const{width:u,height:c,top:f,left:h}=o.current;if(e||!r.current||!u||!c)return;r.current.dataset.motionPopId=t;const m=document.createElement("style");return l&&(m.nonce=l),document.head.appendChild(m),m.sheet&&m.sheet.insertRule(`
          [data-motion-pop-id="${t}"] {
            position: absolute !important;
            width: ${u}px !important;
            height: ${c}px !important;
            top: ${f}px !important;
            left: ${h}px !important;
          }
        `),()=>{document.head.removeChild(m)}},[e]),N.jsx(gM,{isPresent:e,childRef:r,sizeRef:o,children:he.cloneElement(n,{ref:r})})}const xM=({children:n,initial:e,isPresent:t,onExitComplete:r,custom:o,presenceAffectsLayout:l,mode:u})=>{const c=bh(_M),f=he.useId(),h=he.useCallback(g=>{c.set(g,!0);for(const v of c.values())if(!v)return;r&&r()},[c,r]),m=he.useMemo(()=>({id:f,initial:e,isPresent:t,custom:o,onExitComplete:h,register:g=>(c.set(g,!1),()=>c.delete(g))}),l?[Math.random(),h]:[t,h]);return he.useMemo(()=>{c.forEach((g,v)=>c.set(v,!1))},[t]),he.useEffect(()=>{!t&&!c.size&&r&&r()},[t]),u==="popLayout"&&(n=N.jsx(vM,{isPresent:t,children:n})),N.jsx(zu.Provider,{value:m,children:n})};function _M(){return new Map}function vx(n=!0){const e=he.useContext(zu);if(e===null)return[!0,null];const{isPresent:t,onExitComplete:r,register:o}=e,l=he.useId();he.useEffect(()=>{n&&o(l)},[n]);const u=he.useCallback(()=>n&&r&&r(l),[l,r,n]);return!t&&r?[!1,u]:[!0]}const Yl=n=>n.key||"";function Jg(n){const e=[];return he.Children.forEach(n,t=>{he.isValidElement(t)&&e.push(t)}),e}const Dh=typeof window<"u",Lh=Dh?he.useLayoutEffect:he.useEffect,Su=({children:n,custom:e,initial:t=!0,onExitComplete:r,presenceAffectsLayout:o=!0,mode:l="sync",propagate:u=!1})=>{const[c,f]=vx(u),h=he.useMemo(()=>Jg(n),[n]),m=u&&!c?[]:h.map(Yl),g=he.useRef(!0),v=he.useRef(h),y=bh(()=>new Map),[M,E]=he.useState(h),[S,_]=he.useState(h);Lh(()=>{g.current=!1,v.current=h;for(let w=0;w<S.length;w++){const k=Yl(S[w]);m.includes(k)?y.delete(k):y.get(k)!==!0&&y.set(k,!1)}},[S,m.length,m.join("-")]);const R=[];if(h!==M){let w=[...h];for(let k=0;k<S.length;k++){const I=S[k],U=Yl(I);m.includes(U)||(w.splice(k,0,I),R.push(I))}l==="wait"&&R.length&&(w=R),_(Jg(w)),E(h);return}const{forceRender:b}=he.useContext(Aa);return N.jsx(N.Fragment,{children:S.map(w=>{const k=Yl(w),I=u&&!c?!1:h===S||m.includes(k),U=()=>{if(y.has(k))y.set(k,!0);else return;let O=!0;y.forEach(D=>{D||(O=!1)}),O&&(b==null||b(),_(v.current),u&&(f==null||f()),r&&r())};return N.jsx(xM,{isPresent:I,initial:!g.current||t?void 0:!1,custom:I?void 0:e,presenceAffectsLayout:o,mode:l,onExitComplete:I?void 0:U,children:w},k)})})},yM=he.createContext(null);function SM(){const n=he.useRef(!1);return Lh(()=>(n.current=!0,()=>{n.current=!1}),[]),n}const jn=n=>n;let xx=jn;function Nh(n){let e;return()=>(e===void 0&&(e=n()),e)}const _o=(n,e,t)=>{const r=e-n;return r===0?1:(t-n)/r},tr=n=>n*1e3,nr=n=>n/1e3,MM={useManualTiming:!1};function EM(n){let e=new Set,t=new Set,r=!1,o=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function c(h){l.has(h)&&(f.schedule(h),n()),h(u)}const f={schedule:(h,m=!1,g=!1)=>{const y=g&&r?e:t;return m&&l.add(h),y.has(h)||y.add(h),h},cancel:h=>{t.delete(h),l.delete(h)},process:h=>{if(u=h,r){o=!0;return}r=!0,[e,t]=[t,e],e.forEach(c),e.clear(),r=!1,o&&(o=!1,f.process(h))}};return f}const $l=["read","resolveKeyframes","update","preRender","render","postRender"],TM=40;function _x(n,e){let t=!1,r=!0;const o={delta:0,timestamp:0,isProcessing:!1},l=()=>t=!0,u=$l.reduce((_,R)=>(_[R]=EM(l),_),{}),{read:c,resolveKeyframes:f,update:h,preRender:m,render:g,postRender:v}=u,y=()=>{const _=performance.now();t=!1,o.delta=r?1e3/60:Math.max(Math.min(_-o.timestamp,TM),1),o.timestamp=_,o.isProcessing=!0,c.process(o),f.process(o),h.process(o),m.process(o),g.process(o),v.process(o),o.isProcessing=!1,t&&e&&(r=!1,n(y))},M=()=>{t=!0,r=!0,o.isProcessing||n(y)};return{schedule:$l.reduce((_,R)=>{const b=u[R];return _[R]=(w,k=!1,I=!1)=>(t||M(),b.schedule(w,k,I)),_},{}),cancel:_=>{for(let R=0;R<$l.length;R++)u[$l[R]].cancel(_)},state:o,steps:u}}const{schedule:Ft,cancel:zr,state:dn,steps:Id}=_x(typeof requestAnimationFrame<"u"?requestAnimationFrame:jn,!0);function wM(){const n=SM(),[e,t]=he.useState(0),r=he.useCallback(()=>{n.current&&t(e+1)},[e]);return[he.useCallback(()=>Ft.postRender(r),[r]),e]}const AM=n=>!n.isLayoutDirty&&n.willUpdate(!1);function ev(){const n=new Set,e=new WeakMap,t=()=>n.forEach(AM);return{add:r=>{n.add(r),e.set(r,r.addEventListener("willUpdate",t))},remove:r=>{n.delete(r);const o=e.get(r);o&&(o(),e.delete(r)),t()},dirty:t}}const yx=n=>n===!0,CM=n=>yx(n===!0)||n==="id",RM=({children:n,id:e,inherit:t=!0})=>{const r=he.useContext(Aa),o=he.useContext(yM),[l,u]=wM(),c=he.useRef(null),f=r.id||o;c.current===null&&(CM(t)&&f&&(e=e?f+"-"+e:f),c.current={id:e,group:yx(t)&&r.group||ev()});const h=he.useMemo(()=>({...c.current,forceRender:l}),[u]);return N.jsx(Aa.Provider,{value:h,children:n})},Sx=he.createContext({strict:!1}),tv={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},yo={};for(const n in tv)yo[n]={isEnabled:e=>tv[n].some(t=>!!e[t])};function bM(n){for(const e in n)yo[e]={...yo[e],...n[e]}}const PM=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function Du(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||PM.has(n)}let Mx=n=>!Du(n);function DM(n){n&&(Mx=e=>e.startsWith("on")?!Du(e):n(e))}try{DM(require("@emotion/is-prop-valid").default)}catch{}function LM(n,e,t){const r={};for(const o in n)o==="values"&&typeof n.values=="object"||(Mx(o)||t===!0&&Du(o)||!e&&!Du(o)||n.draggable&&o.startsWith("onDrag"))&&(r[o]=n[o]);return r}function NM(n){if(typeof Proxy>"u")return n;const e=new Map,t=(...r)=>n(...r);return new Proxy(t,{get:(r,o)=>o==="create"?n:(e.has(o)||e.set(o,n(o)),e.get(o))})}const Vu=he.createContext({});function Ca(n){return typeof n=="string"||Array.isArray(n)}function Hu(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}const Ih=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Uh=["initial",...Ih];function Gu(n){return Hu(n.animate)||Uh.some(e=>Ca(n[e]))}function Ex(n){return!!(Gu(n)||n.variants)}function IM(n,e){if(Gu(n)){const{initial:t,animate:r}=n;return{initial:t===!1||Ca(t)?t:void 0,animate:Ca(r)?r:void 0}}return n.inherit!==!1?e:{}}function UM(n){const{initial:e,animate:t}=IM(n,he.useContext(Vu));return he.useMemo(()=>({initial:e,animate:t}),[nv(e),nv(t)])}function nv(n){return Array.isArray(n)?n.join(" "):n}const FM=Symbol.for("motionComponentSymbol");function uo(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function OM(n,e,t){return he.useCallback(r=>{r&&n.onMount&&n.onMount(r),e&&(r?e.mount(r):e.unmount()),t&&(typeof t=="function"?t(r):uo(t)&&(t.current=r))},[e])}const Fh=n=>n.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),kM="framerAppearId",Tx="data-"+Fh(kM),{schedule:Oh}=_x(queueMicrotask,!1),wx=he.createContext({});function BM(n,e,t,r,o){var l,u;const{visualElement:c}=he.useContext(Vu),f=he.useContext(Sx),h=he.useContext(zu),m=he.useContext(Ph).reducedMotion,g=he.useRef(null);r=r||f.renderer,!g.current&&r&&(g.current=r(n,{visualState:e,parent:c,props:t,presenceContext:h,blockInitialAnimation:h?h.initial===!1:!1,reducedMotionConfig:m}));const v=g.current,y=he.useContext(wx);v&&!v.projection&&o&&(v.type==="html"||v.type==="svg")&&zM(g.current,t,o,y);const M=he.useRef(!1);he.useInsertionEffect(()=>{v&&M.current&&v.update(t,h)});const E=t[Tx],S=he.useRef(!!E&&!(!((l=window.MotionHandoffIsComplete)===null||l===void 0)&&l.call(window,E))&&((u=window.MotionHasOptimisedAnimation)===null||u===void 0?void 0:u.call(window,E)));return Lh(()=>{v&&(M.current=!0,window.MotionIsMounted=!0,v.updateFeatures(),Oh.render(v.render),S.current&&v.animationState&&v.animationState.animateChanges())}),he.useEffect(()=>{v&&(!S.current&&v.animationState&&v.animationState.animateChanges(),S.current&&(queueMicrotask(()=>{var _;(_=window.MotionHandoffMarkAsComplete)===null||_===void 0||_.call(window,E)}),S.current=!1))}),v}function zM(n,e,t,r){const{layoutId:o,layout:l,drag:u,dragConstraints:c,layoutScroll:f,layoutRoot:h}=e;n.projection=new t(n.latestValues,e["data-framer-portal-id"]?void 0:Ax(n.parent)),n.projection.setOptions({layoutId:o,layout:l,alwaysMeasureLayout:!!u||c&&uo(c),visualElement:n,animationType:typeof l=="string"?l:"both",initialPromotionConfig:r,layoutScroll:f,layoutRoot:h})}function Ax(n){if(n)return n.options.allowProjection!==!1?n.projection:Ax(n.parent)}function VM({preloadedFeatures:n,createVisualElement:e,useRender:t,useVisualState:r,Component:o}){var l,u;n&&bM(n);function c(h,m){let g;const v={...he.useContext(Ph),...h,layoutId:HM(h)},{isStatic:y}=v,M=UM(h),E=r(h,y);if(!y&&Dh){GM();const S=WM(v);g=S.MeasureLayout,M.visualElement=BM(o,E,v,e,S.ProjectionNode)}return N.jsxs(Vu.Provider,{value:M,children:[g&&M.visualElement?N.jsx(g,{visualElement:M.visualElement,...v}):null,t(o,h,OM(E,M.visualElement,m),E,y,M.visualElement)]})}c.displayName=`motion.${typeof o=="string"?o:`create(${(u=(l=o.displayName)!==null&&l!==void 0?l:o.name)!==null&&u!==void 0?u:""})`}`;const f=he.forwardRef(c);return f[FM]=o,f}function HM({layoutId:n}){const e=he.useContext(Aa).id;return e&&n!==void 0?e+"-"+n:n}function GM(n,e){he.useContext(Sx).strict}function WM(n){const{drag:e,layout:t}=yo;if(!e&&!t)return{};const r={...e,...t};return{MeasureLayout:e!=null&&e.isEnabled(n)||t!=null&&t.isEnabled(n)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}const jM=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function kh(n){return typeof n!="string"||n.includes("-")?!1:!!(jM.indexOf(n)>-1||/[A-Z]/u.test(n))}function iv(n){const e=[{},{}];return n==null||n.values.forEach((t,r)=>{e[0][r]=t.get(),e[1][r]=t.getVelocity()}),e}function Bh(n,e,t,r){if(typeof e=="function"){const[o,l]=iv(r);e=e(t!==void 0?t:n.custom,o,l)}if(typeof e=="string"&&(e=n.variants&&n.variants[e]),typeof e=="function"){const[o,l]=iv(r);e=e(t!==void 0?t:n.custom,o,l)}return e}const wf=n=>Array.isArray(n),XM=n=>!!(n&&typeof n=="object"&&n.mix&&n.toValue),qM=n=>wf(n)?n[n.length-1]||0:n,Sn=n=>!!(n&&n.getVelocity);function Mu(n){const e=Sn(n)?n.get():n;return XM(e)?e.toValue():e}function YM({scrapeMotionValuesFromProps:n,createRenderState:e,onUpdate:t},r,o,l){const u={latestValues:$M(r,o,l,n),renderState:e()};return t&&(u.onMount=c=>t({props:r,current:c,...u}),u.onUpdate=c=>t(c)),u}const Cx=n=>(e,t)=>{const r=he.useContext(Vu),o=he.useContext(zu),l=()=>YM(n,e,r,o);return t?l():bh(l)};function $M(n,e,t,r){const o={},l=r(n,{});for(const v in l)o[v]=Mu(l[v]);let{initial:u,animate:c}=n;const f=Gu(n),h=Ex(n);e&&h&&!f&&n.inherit!==!1&&(u===void 0&&(u=e.initial),c===void 0&&(c=e.animate));let m=t?t.initial===!1:!1;m=m||u===!1;const g=m?c:u;if(g&&typeof g!="boolean"&&!Hu(g)){const v=Array.isArray(g)?g:[g];for(let y=0;y<v.length;y++){const M=Bh(n,v[y]);if(M){const{transitionEnd:E,transition:S,..._}=M;for(const R in _){let b=_[R];if(Array.isArray(b)){const w=m?b.length-1:0;b=b[w]}b!==null&&(o[R]=b)}for(const R in E)o[R]=E[R]}}}return o}const Ro=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Ts=new Set(Ro),Rx=n=>e=>typeof e=="string"&&e.startsWith(n),bx=Rx("--"),KM=Rx("var(--"),zh=n=>KM(n)?ZM.test(n.split("/*")[0].trim()):!1,ZM=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,Px=(n,e)=>e&&typeof n=="number"?e.transform(n):n,rr=(n,e,t)=>t>e?e:t<n?n:t,bo={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},Ra={...bo,transform:n=>rr(0,1,n)},Kl={...bo,default:1},Na=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),Ur=Na("deg"),Di=Na("%"),nt=Na("px"),QM=Na("vh"),JM=Na("vw"),rv={...Di,parse:n=>Di.parse(n)/100,transform:n=>Di.transform(n*100)},eE={borderWidth:nt,borderTopWidth:nt,borderRightWidth:nt,borderBottomWidth:nt,borderLeftWidth:nt,borderRadius:nt,radius:nt,borderTopLeftRadius:nt,borderTopRightRadius:nt,borderBottomRightRadius:nt,borderBottomLeftRadius:nt,width:nt,maxWidth:nt,height:nt,maxHeight:nt,top:nt,right:nt,bottom:nt,left:nt,padding:nt,paddingTop:nt,paddingRight:nt,paddingBottom:nt,paddingLeft:nt,margin:nt,marginTop:nt,marginRight:nt,marginBottom:nt,marginLeft:nt,backgroundPositionX:nt,backgroundPositionY:nt},tE={rotate:Ur,rotateX:Ur,rotateY:Ur,rotateZ:Ur,scale:Kl,scaleX:Kl,scaleY:Kl,scaleZ:Kl,skew:Ur,skewX:Ur,skewY:Ur,distance:nt,translateX:nt,translateY:nt,translateZ:nt,x:nt,y:nt,z:nt,perspective:nt,transformPerspective:nt,opacity:Ra,originX:rv,originY:rv,originZ:nt},sv={...bo,transform:Math.round},Vh={...eE,...tE,zIndex:sv,size:nt,fillOpacity:Ra,strokeOpacity:Ra,numOctaves:sv},nE={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},iE=Ro.length;function rE(n,e,t){let r="",o=!0;for(let l=0;l<iE;l++){const u=Ro[l],c=n[u];if(c===void 0)continue;let f=!0;if(typeof c=="number"?f=c===(u.startsWith("scale")?1:0):f=parseFloat(c)===0,!f||t){const h=Px(c,Vh[u]);if(!f){o=!1;const m=nE[u]||u;r+=`${m}(${h}) `}t&&(e[u]=h)}}return r=r.trim(),t?r=t(e,o?"":r):o&&(r="none"),r}function Hh(n,e,t){const{style:r,vars:o,transformOrigin:l}=n;let u=!1,c=!1;for(const f in e){const h=e[f];if(Ts.has(f)){u=!0;continue}else if(bx(f)){o[f]=h;continue}else{const m=Px(h,Vh[f]);f.startsWith("origin")?(c=!0,l[f]=m):r[f]=m}}if(e.transform||(u||t?r.transform=rE(e,n.transform,t):r.transform&&(r.transform="none")),c){const{originX:f="50%",originY:h="50%",originZ:m=0}=l;r.transformOrigin=`${f} ${h} ${m}`}}const sE={offset:"stroke-dashoffset",array:"stroke-dasharray"},oE={offset:"strokeDashoffset",array:"strokeDasharray"};function aE(n,e,t=1,r=0,o=!0){n.pathLength=1;const l=o?sE:oE;n[l.offset]=nt.transform(-r);const u=nt.transform(e),c=nt.transform(t);n[l.array]=`${u} ${c}`}function ov(n,e,t){return typeof n=="string"?n:nt.transform(e+t*n)}function lE(n,e,t){const r=ov(e,n.x,n.width),o=ov(t,n.y,n.height);return`${r} ${o}`}function Gh(n,{attrX:e,attrY:t,attrScale:r,originX:o,originY:l,pathLength:u,pathSpacing:c=1,pathOffset:f=0,...h},m,g){if(Hh(n,h,g),m){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:v,style:y,dimensions:M}=n;v.transform&&(M&&(y.transform=v.transform),delete v.transform),M&&(o!==void 0||l!==void 0||y.transform)&&(y.transformOrigin=lE(M,o!==void 0?o:.5,l!==void 0?l:.5)),e!==void 0&&(v.x=e),t!==void 0&&(v.y=t),r!==void 0&&(v.scale=r),u!==void 0&&aE(v,u,c,f,!1)}const Wh=()=>({style:{},transform:{},transformOrigin:{},vars:{}}),Dx=()=>({...Wh(),attrs:{}}),jh=n=>typeof n=="string"&&n.toLowerCase()==="svg";function Lx(n,{style:e,vars:t},r,o){Object.assign(n.style,e,o&&o.getProjectionStyles(r));for(const l in t)n.style.setProperty(l,t[l])}const Nx=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function Ix(n,e,t,r){Lx(n,e,void 0,r);for(const o in e.attrs)n.setAttribute(Nx.has(o)?o:Fh(o),e.attrs[o])}const Lu={};function uE(n){Object.assign(Lu,n)}function Ux(n,{layout:e,layoutId:t}){return Ts.has(n)||n.startsWith("origin")||(e||t!==void 0)&&(!!Lu[n]||n==="opacity")}function Xh(n,e,t){var r;const{style:o}=n,l={};for(const u in o)(Sn(o[u])||e.style&&Sn(e.style[u])||Ux(u,n)||((r=t==null?void 0:t.getValue(u))===null||r===void 0?void 0:r.liveStyle)!==void 0)&&(l[u]=o[u]);return l}function Fx(n,e,t){const r=Xh(n,e,t);for(const o in n)if(Sn(n[o])||Sn(e[o])){const l=Ro.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;r[l]=n[o]}return r}function cE(n,e){try{e.dimensions=typeof n.getBBox=="function"?n.getBBox():n.getBoundingClientRect()}catch{e.dimensions={x:0,y:0,width:0,height:0}}}const av=["x","y","width","height","cx","cy","r"],dE={useVisualState:Cx({scrapeMotionValuesFromProps:Fx,createRenderState:Dx,onUpdate:({props:n,prevProps:e,current:t,renderState:r,latestValues:o})=>{if(!t)return;let l=!!n.drag;if(!l){for(const c in o)if(Ts.has(c)){l=!0;break}}if(!l)return;let u=!e;if(e)for(let c=0;c<av.length;c++){const f=av[c];n[f]!==e[f]&&(u=!0)}u&&Ft.read(()=>{cE(t,r),Ft.render(()=>{Gh(r,o,jh(t.tagName),n.transformTemplate),Ix(t,r)})})}})},fE={useVisualState:Cx({scrapeMotionValuesFromProps:Xh,createRenderState:Wh})};function Ox(n,e,t){for(const r in e)!Sn(e[r])&&!Ux(r,t)&&(n[r]=e[r])}function hE({transformTemplate:n},e){return he.useMemo(()=>{const t=Wh();return Hh(t,e,n),Object.assign({},t.vars,t.style)},[e])}function pE(n,e){const t=n.style||{},r={};return Ox(r,t,n),Object.assign(r,hE(n,e)),r}function mE(n,e){const t={},r=pE(n,e);return n.drag&&n.dragListener!==!1&&(t.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(t.tabIndex=0),t.style=r,t}function gE(n,e,t,r){const o=he.useMemo(()=>{const l=Dx();return Gh(l,e,jh(r),n.transformTemplate),{...l.attrs,style:{...l.style}}},[e]);if(n.style){const l={};Ox(l,n.style,n),o.style={...l,...o.style}}return o}function vE(n=!1){return(t,r,o,{latestValues:l},u)=>{const f=(kh(t)?gE:mE)(r,l,u,t),h=LM(r,typeof t=="string",n),m=t!==he.Fragment?{...h,...f,ref:o}:{},{children:g}=r,v=he.useMemo(()=>Sn(g)?g.get():g,[g]);return he.createElement(t,{...m,children:v})}}function xE(n,e){return function(r,{forwardMotionProps:o}={forwardMotionProps:!1}){const u={...kh(r)?dE:fE,preloadedFeatures:n,useRender:vE(o),createVisualElement:e,Component:r};return VM(u)}}function kx(n,e){if(!Array.isArray(e))return!1;const t=e.length;if(t!==n.length)return!1;for(let r=0;r<t;r++)if(e[r]!==n[r])return!1;return!0}function Wu(n,e,t){const r=n.getProps();return Bh(r,e,t!==void 0?t:r.custom,n)}const _E=Nh(()=>window.ScrollTimeline!==void 0);class yE{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>"finished"in e?e.finished:e))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let r=0;r<this.animations.length;r++)this.animations[r][e]=t}attachTimeline(e,t){const r=this.animations.map(o=>{if(_E()&&o.attachTimeline)return o.attachTimeline(e);if(typeof t=="function")return t(o)});return()=>{r.forEach((o,l)=>{o&&o(),this.animations[l].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get startTime(){return this.getAll("startTime")}get duration(){let e=0;for(let t=0;t<this.animations.length;t++)e=Math.max(e,this.animations[t].duration);return e}runAll(e){this.animations.forEach(t=>t[e]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}class SE extends yE{then(e,t){return Promise.all(this.animations).then(e).catch(t)}}function qh(n,e){return n?n[e]||n.default||n:void 0}const Af=2e4;function Bx(n){let e=0;const t=50;let r=n.next(e);for(;!r.done&&e<Af;)e+=t,r=n.next(e);return e>=Af?1/0:e}function Yh(n){return typeof n=="function"}function lv(n,e){n.timeline=e,n.onfinish=null}const $h=n=>Array.isArray(n)&&typeof n[0]=="number",ME={linearEasing:void 0};function EE(n,e){const t=Nh(n);return()=>{var r;return(r=ME[e])!==null&&r!==void 0?r:t()}}const Nu=EE(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),zx=(n,e,t=10)=>{let r="";const o=Math.max(Math.round(e/t),2);for(let l=0;l<o;l++)r+=n(_o(0,o-1,l))+", ";return`linear(${r.substring(0,r.length-2)})`};function Vx(n){return!!(typeof n=="function"&&Nu()||!n||typeof n=="string"&&(n in Cf||Nu())||$h(n)||Array.isArray(n)&&n.every(Vx))}const va=([n,e,t,r])=>`cubic-bezier(${n}, ${e}, ${t}, ${r})`,Cf={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:va([0,.65,.55,1]),circOut:va([.55,0,1,.45]),backIn:va([.31,.01,.66,-.59]),backOut:va([.33,1.53,.69,.99])};function Hx(n,e){if(n)return typeof n=="function"&&Nu()?zx(n,e):$h(n)?va(n):Array.isArray(n)?n.map(t=>Hx(t,e)||Cf.easeOut):Cf[n]}const xi={x:!1,y:!1};function Gx(){return xi.x||xi.y}function TE(n,e,t){var r;if(n instanceof Element)return[n];if(typeof n=="string"){let o=document;const l=(r=void 0)!==null&&r!==void 0?r:o.querySelectorAll(n);return l?Array.from(l):[]}return Array.from(n)}function Wx(n,e){const t=TE(n),r=new AbortController,o={passive:!0,...e,signal:r.signal};return[t,o,()=>r.abort()]}function uv(n){return e=>{e.pointerType==="touch"||Gx()||n(e)}}function wE(n,e,t={}){const[r,o,l]=Wx(n,t),u=uv(c=>{const{target:f}=c,h=e(c);if(typeof h!="function"||!f)return;const m=uv(g=>{h(g),f.removeEventListener("pointerleave",m)});f.addEventListener("pointerleave",m,o)});return r.forEach(c=>{c.addEventListener("pointerenter",u,o)}),l}const jx=(n,e)=>e?n===e?!0:jx(n,e.parentElement):!1,Kh=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,AE=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function CE(n){return AE.has(n.tagName)||n.tabIndex!==-1}const xa=new WeakSet;function cv(n){return e=>{e.key==="Enter"&&n(e)}}function Ud(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const RE=(n,e)=>{const t=n.currentTarget;if(!t)return;const r=cv(()=>{if(xa.has(t))return;Ud(t,"down");const o=cv(()=>{Ud(t,"up")}),l=()=>Ud(t,"cancel");t.addEventListener("keyup",o,e),t.addEventListener("blur",l,e)});t.addEventListener("keydown",r,e),t.addEventListener("blur",()=>t.removeEventListener("keydown",r),e)};function dv(n){return Kh(n)&&!Gx()}function bE(n,e,t={}){const[r,o,l]=Wx(n,t),u=c=>{const f=c.currentTarget;if(!dv(c)||xa.has(f))return;xa.add(f);const h=e(c),m=(y,M)=>{window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",v),!(!dv(y)||!xa.has(f))&&(xa.delete(f),typeof h=="function"&&h(y,{success:M}))},g=y=>{m(y,t.useGlobalTarget||jx(f,y.target))},v=y=>{m(y,!1)};window.addEventListener("pointerup",g,o),window.addEventListener("pointercancel",v,o)};return r.forEach(c=>{!CE(c)&&c.getAttribute("tabindex")===null&&(c.tabIndex=0),(t.useGlobalTarget?window:c).addEventListener("pointerdown",u,o),c.addEventListener("focus",h=>RE(h,o),o)}),l}function PE(n){return n==="x"||n==="y"?xi[n]?null:(xi[n]=!0,()=>{xi[n]=!1}):xi.x||xi.y?null:(xi.x=xi.y=!0,()=>{xi.x=xi.y=!1})}const Xx=new Set(["width","height","top","left","right","bottom",...Ro]);let Eu;function DE(){Eu=void 0}const Li={now:()=>(Eu===void 0&&Li.set(dn.isProcessing||MM.useManualTiming?dn.timestamp:performance.now()),Eu),set:n=>{Eu=n,queueMicrotask(DE)}};function Zh(n,e){n.indexOf(e)===-1&&n.push(e)}function Qh(n,e){const t=n.indexOf(e);t>-1&&n.splice(t,1)}class Jh{constructor(){this.subscriptions=[]}add(e){return Zh(this.subscriptions,e),()=>Qh(this.subscriptions,e)}notify(e,t,r){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,t,r);else for(let l=0;l<o;l++){const u=this.subscriptions[l];u&&u(e,t,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}function qx(n,e){return e?n*(1e3/e):0}const fv=30,LE=n=>!isNaN(parseFloat(n));class NE{constructor(e,t={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(r,o=!0)=>{const l=Li.now();this.updatedAt!==l&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),o&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Li.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=LE(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new Jh);const r=this.events[e].add(t);return e==="change"?()=>{r(),Ft.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e,t=!0){!t||!this.passiveEffect?this.updateAndNotify(e,t):this.passiveEffect(e,this.updateAndNotify)}setWithVelocity(e,t,r){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-r}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const e=Li.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>fv)return 0;const t=Math.min(this.updatedAt-this.prevUpdatedAt,fv);return qx(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function ba(n,e){return new NE(n,e)}function IE(n,e,t){n.hasValue(e)?n.getValue(e).set(t):n.addValue(e,ba(t))}function UE(n,e){const t=Wu(n,e);let{transitionEnd:r={},transition:o={},...l}=t||{};l={...l,...r};for(const u in l){const c=qM(l[u]);IE(n,u,c)}}function FE(n){return!!(Sn(n)&&n.add)}function Rf(n,e){const t=n.getValue("willChange");if(FE(t))return t.add(e)}function Yx(n){return n.props[Tx]}const $x=(n,e,t)=>(((1-3*t+3*e)*n+(3*t-6*e))*n+3*e)*n,OE=1e-7,kE=12;function BE(n,e,t,r,o){let l,u,c=0;do u=e+(t-e)/2,l=$x(u,r,o)-n,l>0?t=u:e=u;while(Math.abs(l)>OE&&++c<kE);return u}function Ia(n,e,t,r){if(n===e&&t===r)return jn;const o=l=>BE(l,0,1,n,t);return l=>l===0||l===1?l:$x(o(l),e,r)}const Kx=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2,Zx=n=>e=>1-n(1-e),Qx=Ia(.33,1.53,.69,.99),ep=Zx(Qx),Jx=Kx(ep),e_=n=>(n*=2)<1?.5*ep(n):.5*(2-Math.pow(2,-10*(n-1))),tp=n=>1-Math.sin(Math.acos(n)),t_=Zx(tp),n_=Kx(tp),i_=n=>/^0[^.\s]+$/u.test(n);function zE(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||i_(n):!0}const Ma=n=>Math.round(n*1e5)/1e5,np=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function VE(n){return n==null}const HE=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,ip=(n,e)=>t=>!!(typeof t=="string"&&HE.test(t)&&t.startsWith(n)||e&&!VE(t)&&Object.prototype.hasOwnProperty.call(t,e)),r_=(n,e,t)=>r=>{if(typeof r!="string")return r;const[o,l,u,c]=r.match(np);return{[n]:parseFloat(o),[e]:parseFloat(l),[t]:parseFloat(u),alpha:c!==void 0?parseFloat(c):1}},GE=n=>rr(0,255,n),Fd={...bo,transform:n=>Math.round(GE(n))},xs={test:ip("rgb","red"),parse:r_("red","green","blue"),transform:({red:n,green:e,blue:t,alpha:r=1})=>"rgba("+Fd.transform(n)+", "+Fd.transform(e)+", "+Fd.transform(t)+", "+Ma(Ra.transform(r))+")"};function WE(n){let e="",t="",r="",o="";return n.length>5?(e=n.substring(1,3),t=n.substring(3,5),r=n.substring(5,7),o=n.substring(7,9)):(e=n.substring(1,2),t=n.substring(2,3),r=n.substring(3,4),o=n.substring(4,5),e+=e,t+=t,r+=r,o+=o),{red:parseInt(e,16),green:parseInt(t,16),blue:parseInt(r,16),alpha:o?parseInt(o,16)/255:1}}const bf={test:ip("#"),parse:WE,transform:xs.transform},co={test:ip("hsl","hue"),parse:r_("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:r=1})=>"hsla("+Math.round(n)+", "+Di.transform(Ma(e))+", "+Di.transform(Ma(t))+", "+Ma(Ra.transform(r))+")"},yn={test:n=>xs.test(n)||bf.test(n)||co.test(n),parse:n=>xs.test(n)?xs.parse(n):co.test(n)?co.parse(n):bf.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?xs.transform(n):co.transform(n)},jE=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function XE(n){var e,t;return isNaN(n)&&typeof n=="string"&&(((e=n.match(np))===null||e===void 0?void 0:e.length)||0)+(((t=n.match(jE))===null||t===void 0?void 0:t.length)||0)>0}const s_="number",o_="color",qE="var",YE="var(",hv="${}",$E=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Pa(n){const e=n.toString(),t=[],r={color:[],number:[],var:[]},o=[];let l=0;const c=e.replace($E,f=>(yn.test(f)?(r.color.push(l),o.push(o_),t.push(yn.parse(f))):f.startsWith(YE)?(r.var.push(l),o.push(qE),t.push(f)):(r.number.push(l),o.push(s_),t.push(parseFloat(f))),++l,hv)).split(hv);return{values:t,split:c,indexes:r,types:o}}function a_(n){return Pa(n).values}function l_(n){const{split:e,types:t}=Pa(n),r=e.length;return o=>{let l="";for(let u=0;u<r;u++)if(l+=e[u],o[u]!==void 0){const c=t[u];c===s_?l+=Ma(o[u]):c===o_?l+=yn.transform(o[u]):l+=o[u]}return l}}const KE=n=>typeof n=="number"?0:n;function ZE(n){const e=a_(n);return l_(n)(e.map(KE))}const Vr={test:XE,parse:a_,createTransformer:l_,getAnimatableNone:ZE},QE=new Set(["brightness","contrast","saturate","opacity"]);function JE(n){const[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;const[r]=t.match(np)||[];if(!r)return n;const o=t.replace(r,"");let l=QE.has(e)?1:0;return r!==t&&(l*=100),e+"("+l+o+")"}const e1=/\b([a-z-]*)\(.*?\)/gu,Pf={...Vr,getAnimatableNone:n=>{const e=n.match(e1);return e?e.map(JE).join(" "):n}},t1={...Vh,color:yn,backgroundColor:yn,outlineColor:yn,fill:yn,stroke:yn,borderColor:yn,borderTopColor:yn,borderRightColor:yn,borderBottomColor:yn,borderLeftColor:yn,filter:Pf,WebkitFilter:Pf},rp=n=>t1[n];function u_(n,e){let t=rp(n);return t!==Pf&&(t=Vr),t.getAnimatableNone?t.getAnimatableNone(e):void 0}const n1=new Set(["auto","none","0"]);function i1(n,e,t){let r=0,o;for(;r<n.length&&!o;){const l=n[r];typeof l=="string"&&!n1.has(l)&&Pa(l).values.length&&(o=n[r]),r++}if(o&&t)for(const l of e)n[l]=u_(t,o)}const pv=n=>n===bo||n===nt,mv=(n,e)=>parseFloat(n.split(", ")[e]),gv=(n,e)=>(t,{transform:r})=>{if(r==="none"||!r)return 0;const o=r.match(/^matrix3d\((.+)\)$/u);if(o)return mv(o[1],e);{const l=r.match(/^matrix\((.+)\)$/u);return l?mv(l[1],n):0}},r1=new Set(["x","y","z"]),s1=Ro.filter(n=>!r1.has(n));function o1(n){const e=[];return s1.forEach(t=>{const r=n.getValue(t);r!==void 0&&(e.push([t,r.get()]),r.set(t.startsWith("scale")?1:0))}),e}const So={width:({x:n},{paddingLeft:e="0",paddingRight:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),height:({y:n},{paddingTop:e="0",paddingBottom:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),top:(n,{top:e})=>parseFloat(e),left:(n,{left:e})=>parseFloat(e),bottom:({y:n},{top:e})=>parseFloat(e)+(n.max-n.min),right:({x:n},{left:e})=>parseFloat(e)+(n.max-n.min),x:gv(4,13),y:gv(5,14)};So.translateX=So.x;So.translateY=So.y;const Ss=new Set;let Df=!1,Lf=!1;function c_(){if(Lf){const n=Array.from(Ss).filter(r=>r.needsMeasurement),e=new Set(n.map(r=>r.element)),t=new Map;e.forEach(r=>{const o=o1(r);o.length&&(t.set(r,o),r.render())}),n.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();const o=t.get(r);o&&o.forEach(([l,u])=>{var c;(c=r.getValue(l))===null||c===void 0||c.set(u)})}),n.forEach(r=>r.measureEndState()),n.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}Lf=!1,Df=!1,Ss.forEach(n=>n.complete()),Ss.clear()}function d_(){Ss.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Lf=!0)})}function a1(){d_(),c_()}class sp{constructor(e,t,r,o,l,u=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=r,this.motionValue=o,this.element=l,this.isAsync=u}scheduleResolve(){this.isScheduled=!0,this.isAsync?(Ss.add(this),Df||(Df=!0,Ft.read(d_),Ft.resolveKeyframes(c_))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:t,element:r,motionValue:o}=this;for(let l=0;l<e.length;l++)if(e[l]===null)if(l===0){const u=o==null?void 0:o.get(),c=e[e.length-1];if(u!==void 0)e[0]=u;else if(r&&t){const f=r.readValue(t,c);f!=null&&(e[0]=f)}e[0]===void 0&&(e[0]=c),o&&u===void 0&&o.set(e[0])}else e[l]=e[l-1]}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),Ss.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,Ss.delete(this))}resume(){this.isComplete||this.scheduleResolve()}}const f_=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),l1=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function u1(n){const e=l1.exec(n);if(!e)return[,];const[,t,r,o]=e;return[`--${t??r}`,o]}function h_(n,e,t=1){const[r,o]=u1(n);if(!r)return;const l=window.getComputedStyle(e).getPropertyValue(r);if(l){const u=l.trim();return f_(u)?parseFloat(u):u}return zh(o)?h_(o,e,t+1):o}const p_=n=>e=>e.test(n),c1={test:n=>n==="auto",parse:n=>n},m_=[bo,nt,Di,Ur,JM,QM,c1],vv=n=>m_.find(p_(n));class g_ extends sp{constructor(e,t,r,o,l){super(e,t,r,o,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:t,name:r}=this;if(!t||!t.current)return;super.readKeyframes();for(let f=0;f<e.length;f++){let h=e[f];if(typeof h=="string"&&(h=h.trim(),zh(h))){const m=h_(h,t.current);m!==void 0&&(e[f]=m),f===e.length-1&&(this.finalKeyframe=h)}}if(this.resolveNoneKeyframes(),!Xx.has(r)||e.length!==2)return;const[o,l]=e,u=vv(o),c=vv(l);if(u!==c)if(pv(u)&&pv(c))for(let f=0;f<e.length;f++){const h=e[f];typeof h=="string"&&(e[f]=parseFloat(h))}else this.needsMeasurement=!0}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:t}=this,r=[];for(let o=0;o<e.length;o++)zE(e[o])&&r.push(o);r.length&&i1(e,r,t)}measureInitialState(){const{element:e,unresolvedKeyframes:t,name:r}=this;if(!e||!e.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=So[r](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;const o=t[t.length-1];o!==void 0&&e.getValue(r,o).jump(o,!1)}measureEndState(){var e;const{element:t,name:r,unresolvedKeyframes:o}=this;if(!t||!t.current)return;const l=t.getValue(r);l&&l.jump(this.measuredOrigin,!1);const u=o.length-1,c=o[u];o[u]=So[r](t.measureViewportBox(),window.getComputedStyle(t.current)),c!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=c),!((e=this.removedTransforms)===null||e===void 0)&&e.length&&this.removedTransforms.forEach(([f,h])=>{t.getValue(f).set(h)}),this.resolveNoneKeyframes()}}const xv=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(Vr.test(n)||n==="0")&&!n.startsWith("url("));function d1(n){const e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function f1(n,e,t,r){const o=n[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const l=n[n.length-1],u=xv(o,e),c=xv(l,e);return!u||!c?!1:d1(n)||(t==="spring"||Yh(t))&&r}const h1=n=>n!==null;function ju(n,{repeat:e,repeatType:t="loop"},r){const o=n.filter(h1),l=e&&t!=="loop"&&e%2===1?0:o.length-1;return!l||r===void 0?o[l]:r}const p1=40;class v_{constructor({autoplay:e=!0,delay:t=0,type:r="keyframes",repeat:o=0,repeatDelay:l=0,repeatType:u="loop",...c}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=Li.now(),this.options={autoplay:e,delay:t,type:r,repeat:o,repeatDelay:l,repeatType:u,...c},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt?this.resolvedAt-this.createdAt>p1?this.resolvedAt:this.createdAt:this.createdAt}get resolved(){return!this._resolved&&!this.hasAttemptedResolve&&a1(),this._resolved}onKeyframesResolved(e,t){this.resolvedAt=Li.now(),this.hasAttemptedResolve=!0;const{name:r,type:o,velocity:l,delay:u,onComplete:c,onUpdate:f,isGenerator:h}=this.options;if(!h&&!f1(e,r,o,l))if(u)this.options.duration=0;else{f&&f(ju(e,this.options,t)),c&&c(),this.resolveFinishedPromise();return}const m=this.initPlayback(e,t);m!==!1&&(this._resolved={keyframes:e,finalKeyframe:t,...m},this.onPostResolved())}onPostResolved(){}then(e,t){return this.currentFinishedPromise.then(e,t)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(e=>{this.resolveFinishedPromise=e})}}const Gt=(n,e,t)=>n+(e-n)*t;function Od(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function m1({hue:n,saturation:e,lightness:t,alpha:r}){n/=360,e/=100,t/=100;let o=0,l=0,u=0;if(!e)o=l=u=t;else{const c=t<.5?t*(1+e):t+e-t*e,f=2*t-c;o=Od(f,c,n+1/3),l=Od(f,c,n),u=Od(f,c,n-1/3)}return{red:Math.round(o*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:r}}function Iu(n,e){return t=>t>0?e:n}const kd=(n,e,t)=>{const r=n*n,o=t*(e*e-r)+r;return o<0?0:Math.sqrt(o)},g1=[bf,xs,co],v1=n=>g1.find(e=>e.test(n));function _v(n){const e=v1(n);if(!e)return!1;let t=e.parse(n);return e===co&&(t=m1(t)),t}const yv=(n,e)=>{const t=_v(n),r=_v(e);if(!t||!r)return Iu(n,e);const o={...t};return l=>(o.red=kd(t.red,r.red,l),o.green=kd(t.green,r.green,l),o.blue=kd(t.blue,r.blue,l),o.alpha=Gt(t.alpha,r.alpha,l),xs.transform(o))},x1=(n,e)=>t=>e(n(t)),Ua=(...n)=>n.reduce(x1),Nf=new Set(["none","hidden"]);function _1(n,e){return Nf.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function y1(n,e){return t=>Gt(n,e,t)}function op(n){return typeof n=="number"?y1:typeof n=="string"?zh(n)?Iu:yn.test(n)?yv:E1:Array.isArray(n)?x_:typeof n=="object"?yn.test(n)?yv:S1:Iu}function x_(n,e){const t=[...n],r=t.length,o=n.map((l,u)=>op(l)(l,e[u]));return l=>{for(let u=0;u<r;u++)t[u]=o[u](l);return t}}function S1(n,e){const t={...n,...e},r={};for(const o in t)n[o]!==void 0&&e[o]!==void 0&&(r[o]=op(n[o])(n[o],e[o]));return o=>{for(const l in r)t[l]=r[l](o);return t}}function M1(n,e){var t;const r=[],o={color:0,var:0,number:0};for(let l=0;l<e.values.length;l++){const u=e.types[l],c=n.indexes[u][o[u]],f=(t=n.values[c])!==null&&t!==void 0?t:0;r[l]=f,o[u]++}return r}const E1=(n,e)=>{const t=Vr.createTransformer(e),r=Pa(n),o=Pa(e);return r.indexes.var.length===o.indexes.var.length&&r.indexes.color.length===o.indexes.color.length&&r.indexes.number.length>=o.indexes.number.length?Nf.has(n)&&!o.values.length||Nf.has(e)&&!r.values.length?_1(n,e):Ua(x_(M1(r,o),o.values),t):Iu(n,e)};function __(n,e,t){return typeof n=="number"&&typeof e=="number"&&typeof t=="number"?Gt(n,e,t):op(n)(n,e)}const T1=5;function y_(n,e,t){const r=Math.max(e-T1,0);return qx(t-n(r),e-r)}const jt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},Bd=.001;function w1({duration:n=jt.duration,bounce:e=jt.bounce,velocity:t=jt.velocity,mass:r=jt.mass}){let o,l,u=1-e;u=rr(jt.minDamping,jt.maxDamping,u),n=rr(jt.minDuration,jt.maxDuration,nr(n)),u<1?(o=h=>{const m=h*u,g=m*n,v=m-t,y=If(h,u),M=Math.exp(-g);return Bd-v/y*M},l=h=>{const g=h*u*n,v=g*t+t,y=Math.pow(u,2)*Math.pow(h,2)*n,M=Math.exp(-g),E=If(Math.pow(h,2),u);return(-o(h)+Bd>0?-1:1)*((v-y)*M)/E}):(o=h=>{const m=Math.exp(-h*n),g=(h-t)*n+1;return-Bd+m*g},l=h=>{const m=Math.exp(-h*n),g=(t-h)*(n*n);return m*g});const c=5/n,f=C1(o,l,c);if(n=tr(n),isNaN(f))return{stiffness:jt.stiffness,damping:jt.damping,duration:n};{const h=Math.pow(f,2)*r;return{stiffness:h,damping:u*2*Math.sqrt(r*h),duration:n}}}const A1=12;function C1(n,e,t){let r=t;for(let o=1;o<A1;o++)r=r-n(r)/e(r);return r}function If(n,e){return n*Math.sqrt(1-e*e)}const R1=["duration","bounce"],b1=["stiffness","damping","mass"];function Sv(n,e){return e.some(t=>n[t]!==void 0)}function P1(n){let e={velocity:jt.velocity,stiffness:jt.stiffness,damping:jt.damping,mass:jt.mass,isResolvedFromDuration:!1,...n};if(!Sv(n,b1)&&Sv(n,R1))if(n.visualDuration){const t=n.visualDuration,r=2*Math.PI/(t*1.2),o=r*r,l=2*rr(.05,1,1-(n.bounce||0))*Math.sqrt(o);e={...e,mass:jt.mass,stiffness:o,damping:l}}else{const t=w1(n);e={...e,...t,mass:jt.mass},e.isResolvedFromDuration=!0}return e}function S_(n=jt.visualDuration,e=jt.bounce){const t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n;let{restSpeed:r,restDelta:o}=t;const l=t.keyframes[0],u=t.keyframes[t.keyframes.length-1],c={done:!1,value:l},{stiffness:f,damping:h,mass:m,duration:g,velocity:v,isResolvedFromDuration:y}=P1({...t,velocity:-nr(t.velocity||0)}),M=v||0,E=h/(2*Math.sqrt(f*m)),S=u-l,_=nr(Math.sqrt(f/m)),R=Math.abs(S)<5;r||(r=R?jt.restSpeed.granular:jt.restSpeed.default),o||(o=R?jt.restDelta.granular:jt.restDelta.default);let b;if(E<1){const k=If(_,E);b=I=>{const U=Math.exp(-E*_*I);return u-U*((M+E*_*S)/k*Math.sin(k*I)+S*Math.cos(k*I))}}else if(E===1)b=k=>u-Math.exp(-_*k)*(S+(M+_*S)*k);else{const k=_*Math.sqrt(E*E-1);b=I=>{const U=Math.exp(-E*_*I),O=Math.min(k*I,300);return u-U*((M+E*_*S)*Math.sinh(O)+k*S*Math.cosh(O))/k}}const w={calculatedDuration:y&&g||null,next:k=>{const I=b(k);if(y)c.done=k>=g;else{let U=0;E<1&&(U=k===0?tr(M):y_(b,k,I));const O=Math.abs(U)<=r,D=Math.abs(u-I)<=o;c.done=O&&D}return c.value=c.done?u:I,c},toString:()=>{const k=Math.min(Bx(w),Af),I=zx(U=>w.next(k*U).value,k,30);return k+"ms "+I}};return w}function Mv({keyframes:n,velocity:e=0,power:t=.8,timeConstant:r=325,bounceDamping:o=10,bounceStiffness:l=500,modifyTarget:u,min:c,max:f,restDelta:h=.5,restSpeed:m}){const g=n[0],v={done:!1,value:g},y=O=>c!==void 0&&O<c||f!==void 0&&O>f,M=O=>c===void 0?f:f===void 0||Math.abs(c-O)<Math.abs(f-O)?c:f;let E=t*e;const S=g+E,_=u===void 0?S:u(S);_!==S&&(E=_-g);const R=O=>-E*Math.exp(-O/r),b=O=>_+R(O),w=O=>{const D=R(O),C=b(O);v.done=Math.abs(D)<=h,v.value=v.done?_:C};let k,I;const U=O=>{y(v.value)&&(k=O,I=S_({keyframes:[v.value,M(v.value)],velocity:y_(b,O,v.value),damping:o,stiffness:l,restDelta:h,restSpeed:m}))};return U(0),{calculatedDuration:null,next:O=>{let D=!1;return!I&&k===void 0&&(D=!0,w(O),U(O)),k!==void 0&&O>=k?I.next(O-k):(!D&&w(O),v)}}}const D1=Ia(.42,0,1,1),L1=Ia(0,0,.58,1),M_=Ia(.42,0,.58,1),N1=n=>Array.isArray(n)&&typeof n[0]!="number",I1={linear:jn,easeIn:D1,easeInOut:M_,easeOut:L1,circIn:tp,circInOut:n_,circOut:t_,backIn:ep,backInOut:Jx,backOut:Qx,anticipate:e_},Ev=n=>{if($h(n)){xx(n.length===4);const[e,t,r,o]=n;return Ia(e,t,r,o)}else if(typeof n=="string")return I1[n];return n};function U1(n,e,t){const r=[],o=t||__,l=n.length-1;for(let u=0;u<l;u++){let c=o(n[u],n[u+1]);if(e){const f=Array.isArray(e)?e[u]||jn:e;c=Ua(f,c)}r.push(c)}return r}function F1(n,e,{clamp:t=!0,ease:r,mixer:o}={}){const l=n.length;if(xx(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const u=n[0]===n[1];n[0]>n[l-1]&&(n=[...n].reverse(),e=[...e].reverse());const c=U1(e,r,o),f=c.length,h=m=>{if(u&&m<n[0])return e[0];let g=0;if(f>1)for(;g<n.length-2&&!(m<n[g+1]);g++);const v=_o(n[g],n[g+1],m);return c[g](v)};return t?m=>h(rr(n[0],n[l-1],m)):h}function O1(n,e){const t=n[n.length-1];for(let r=1;r<=e;r++){const o=_o(0,e,r);n.push(Gt(t,1,o))}}function k1(n){const e=[0];return O1(e,n.length-1),e}function B1(n,e){return n.map(t=>t*e)}function z1(n,e){return n.map(()=>e||M_).splice(0,n.length-1)}function Uu({duration:n=300,keyframes:e,times:t,ease:r="easeInOut"}){const o=N1(r)?r.map(Ev):Ev(r),l={done:!1,value:e[0]},u=B1(t&&t.length===e.length?t:k1(e),n),c=F1(u,e,{ease:Array.isArray(o)?o:z1(e,o)});return{calculatedDuration:n,next:f=>(l.value=c(f),l.done=f>=n,l)}}const V1=n=>{const e=({timestamp:t})=>n(t);return{start:()=>Ft.update(e,!0),stop:()=>zr(e),now:()=>dn.isProcessing?dn.timestamp:Li.now()}},H1={decay:Mv,inertia:Mv,tween:Uu,keyframes:Uu,spring:S_},G1=n=>n/100;class ap extends v_{constructor(e){super(e),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.teardown();const{onStop:f}=this.options;f&&f()};const{name:t,motionValue:r,element:o,keyframes:l}=this.options,u=(o==null?void 0:o.KeyframeResolver)||sp,c=(f,h)=>this.onKeyframesResolved(f,h);this.resolver=new u(l,c,t,r,o),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(e){const{type:t="keyframes",repeat:r=0,repeatDelay:o=0,repeatType:l,velocity:u=0}=this.options,c=Yh(t)?t:H1[t]||Uu;let f,h;c!==Uu&&typeof e[0]!="number"&&(f=Ua(G1,__(e[0],e[1])),e=[0,100]);const m=c({...this.options,keyframes:e});l==="mirror"&&(h=c({...this.options,keyframes:[...e].reverse(),velocity:-u})),m.calculatedDuration===null&&(m.calculatedDuration=Bx(m));const{calculatedDuration:g}=m,v=g+o,y=v*(r+1)-o;return{generator:m,mirroredGenerator:h,mapPercentToKeyframes:f,calculatedDuration:g,resolvedDuration:v,totalDuration:y}}onPostResolved(){const{autoplay:e=!0}=this.options;this.play(),this.pendingPlayState==="paused"||!e?this.pause():this.state=this.pendingPlayState}tick(e,t=!1){const{resolved:r}=this;if(!r){const{keyframes:O}=this.options;return{done:!0,value:O[O.length-1]}}const{finalKeyframe:o,generator:l,mirroredGenerator:u,mapPercentToKeyframes:c,keyframes:f,calculatedDuration:h,totalDuration:m,resolvedDuration:g}=r;if(this.startTime===null)return l.next(0);const{delay:v,repeat:y,repeatType:M,repeatDelay:E,onUpdate:S}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-m/this.speed,this.startTime)),t?this.currentTime=e:this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=Math.round(e-this.startTime)*this.speed;const _=this.currentTime-v*(this.speed>=0?1:-1),R=this.speed>=0?_<0:_>m;this.currentTime=Math.max(_,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=m);let b=this.currentTime,w=l;if(y){const O=Math.min(this.currentTime,m)/g;let D=Math.floor(O),C=O%1;!C&&O>=1&&(C=1),C===1&&D--,D=Math.min(D,y+1),!!(D%2)&&(M==="reverse"?(C=1-C,E&&(C-=E/g)):M==="mirror"&&(w=u)),b=rr(0,1,C)*g}const k=R?{done:!1,value:f[0]}:w.next(b);c&&(k.value=c(k.value));let{done:I}=k;!R&&h!==null&&(I=this.speed>=0?this.currentTime>=m:this.currentTime<=0);const U=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&I);return U&&o!==void 0&&(k.value=ju(f,this.options,o)),S&&S(k.value),U&&this.finish(),k}get duration(){const{resolved:e}=this;return e?nr(e.calculatedDuration):0}get time(){return nr(this.currentTime)}set time(e){e=tr(e),this.currentTime=e,this.holdTime!==null||this.speed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.speed)}get speed(){return this.playbackSpeed}set speed(e){const t=this.playbackSpeed!==e;this.playbackSpeed=e,t&&(this.time=nr(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState="running";return}if(this.isStopped)return;const{driver:e=V1,onPlay:t,startTime:r}=this.options;this.driver||(this.driver=e(l=>this.tick(l))),t&&t();const o=this.driver.now();this.holdTime!==null?this.startTime=o-this.holdTime:this.startTime?this.state==="finished"&&(this.startTime=o):this.startTime=r??this.calcStartTime(),this.state==="finished"&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var e;if(!this._resolved){this.pendingPlayState="paused";return}this.state="paused",this.holdTime=(e=this.currentTime)!==null&&e!==void 0?e:0}complete(){this.state!=="running"&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";const{onComplete:e}=this.options;e&&e()}cancel(){this.cancelTime!==null&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}}const W1=new Set(["opacity","clipPath","filter","transform"]);function j1(n,e,t,{delay:r=0,duration:o=300,repeat:l=0,repeatType:u="loop",ease:c="easeInOut",times:f}={}){const h={[e]:t};f&&(h.offset=f);const m=Hx(c,o);return Array.isArray(m)&&(h.easing=m),n.animate(h,{delay:r,duration:o,easing:Array.isArray(m)?"linear":m,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"})}const X1=Nh(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),Fu=10,q1=2e4;function Y1(n){return Yh(n.type)||n.type==="spring"||!Vx(n.ease)}function $1(n,e){const t=new ap({...e,keyframes:n,repeat:0,delay:0,isGenerator:!0});let r={done:!1,value:n[0]};const o=[];let l=0;for(;!r.done&&l<q1;)r=t.sample(l),o.push(r.value),l+=Fu;return{times:void 0,keyframes:o,duration:l-Fu,ease:"linear"}}const E_={anticipate:e_,backInOut:Jx,circInOut:n_};function K1(n){return n in E_}class Tv extends v_{constructor(e){super(e);const{name:t,motionValue:r,element:o,keyframes:l}=this.options;this.resolver=new g_(l,(u,c)=>this.onKeyframesResolved(u,c),t,r,o),this.resolver.scheduleResolve()}initPlayback(e,t){let{duration:r=300,times:o,ease:l,type:u,motionValue:c,name:f,startTime:h}=this.options;if(!c.owner||!c.owner.current)return!1;if(typeof l=="string"&&Nu()&&K1(l)&&(l=E_[l]),Y1(this.options)){const{onComplete:g,onUpdate:v,motionValue:y,element:M,...E}=this.options,S=$1(e,E);e=S.keyframes,e.length===1&&(e[1]=e[0]),r=S.duration,o=S.times,l=S.ease,u="keyframes"}const m=j1(c.owner.current,f,e,{...this.options,duration:r,times:o,ease:l});return m.startTime=h??this.calcStartTime(),this.pendingTimeline?(lv(m,this.pendingTimeline),this.pendingTimeline=void 0):m.onfinish=()=>{const{onComplete:g}=this.options;c.set(ju(e,this.options,t)),g&&g(),this.cancel(),this.resolveFinishedPromise()},{animation:m,duration:r,times:o,type:u,ease:l,keyframes:e}}get duration(){const{resolved:e}=this;if(!e)return 0;const{duration:t}=e;return nr(t)}get time(){const{resolved:e}=this;if(!e)return 0;const{animation:t}=e;return nr(t.currentTime||0)}set time(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.currentTime=tr(e)}get speed(){const{resolved:e}=this;if(!e)return 1;const{animation:t}=e;return t.playbackRate}set speed(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.playbackRate=e}get state(){const{resolved:e}=this;if(!e)return"idle";const{animation:t}=e;return t.playState}get startTime(){const{resolved:e}=this;if(!e)return null;const{animation:t}=e;return t.startTime}attachTimeline(e){if(!this._resolved)this.pendingTimeline=e;else{const{resolved:t}=this;if(!t)return jn;const{animation:r}=t;lv(r,e)}return jn}play(){if(this.isStopped)return;const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.playState==="finished"&&this.updateFinishedPromise(),t.play()}pause(){const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.resolveFinishedPromise(),this.updateFinishedPromise();const{resolved:e}=this;if(!e)return;const{animation:t,keyframes:r,duration:o,type:l,ease:u,times:c}=e;if(t.playState==="idle"||t.playState==="finished")return;if(this.time){const{motionValue:h,onUpdate:m,onComplete:g,element:v,...y}=this.options,M=new ap({...y,keyframes:r,duration:o,type:l,ease:u,times:c,isGenerator:!0}),E=tr(this.time);h.setWithVelocity(M.sample(E-Fu).value,M.sample(E).value,Fu)}const{onStop:f}=this.options;f&&f(),this.cancel()}complete(){const{resolved:e}=this;e&&e.animation.finish()}cancel(){const{resolved:e}=this;e&&e.animation.cancel()}static supports(e){const{motionValue:t,name:r,repeatDelay:o,repeatType:l,damping:u,type:c}=e;if(!t||!t.owner||!(t.owner.current instanceof HTMLElement))return!1;const{onUpdate:f,transformTemplate:h}=t.owner.getProps();return X1()&&r&&W1.has(r)&&!f&&!h&&!o&&l!=="mirror"&&u!==0&&c!=="inertia"}}const Z1={type:"spring",stiffness:500,damping:25,restSpeed:10},Q1=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),J1={type:"keyframes",duration:.8},eT={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},tT=(n,{keyframes:e})=>e.length>2?J1:Ts.has(n)?n.startsWith("scale")?Q1(e[1]):Z1:eT;function nT({when:n,delay:e,delayChildren:t,staggerChildren:r,staggerDirection:o,repeat:l,repeatType:u,repeatDelay:c,from:f,elapsed:h,...m}){return!!Object.keys(m).length}const lp=(n,e,t,r={},o,l)=>u=>{const c=qh(r,n)||{},f=c.delay||r.delay||0;let{elapsed:h=0}=r;h=h-tr(f);let m={keyframes:Array.isArray(t)?t:[null,t],ease:"easeOut",velocity:e.getVelocity(),...c,delay:-h,onUpdate:v=>{e.set(v),c.onUpdate&&c.onUpdate(v)},onComplete:()=>{u(),c.onComplete&&c.onComplete()},name:n,motionValue:e,element:l?void 0:o};nT(c)||(m={...m,...tT(n,m)}),m.duration&&(m.duration=tr(m.duration)),m.repeatDelay&&(m.repeatDelay=tr(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let g=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(m.duration=0,m.delay===0&&(g=!0)),g&&!l&&e.get()!==void 0){const v=ju(m.keyframes,c);if(v!==void 0)return Ft.update(()=>{m.onUpdate(v),m.onComplete()}),new SE([])}return!l&&Tv.supports(m)?new Tv(m):new ap(m)};function iT({protectedKeys:n,needsAnimating:e},t){const r=n.hasOwnProperty(t)&&e[t]!==!0;return e[t]=!1,r}function T_(n,e,{delay:t=0,transitionOverride:r,type:o}={}){var l;let{transition:u=n.getDefaultTransition(),transitionEnd:c,...f}=e;r&&(u=r);const h=[],m=o&&n.animationState&&n.animationState.getState()[o];for(const g in f){const v=n.getValue(g,(l=n.latestValues[g])!==null&&l!==void 0?l:null),y=f[g];if(y===void 0||m&&iT(m,g))continue;const M={delay:t,...qh(u||{},g)};let E=!1;if(window.MotionHandoffAnimation){const _=Yx(n);if(_){const R=window.MotionHandoffAnimation(_,g,Ft);R!==null&&(M.startTime=R,E=!0)}}Rf(n,g),v.start(lp(g,v,y,n.shouldReduceMotion&&Xx.has(g)?{type:!1}:M,n,E));const S=v.animation;S&&h.push(S)}return c&&Promise.all(h).then(()=>{Ft.update(()=>{c&&UE(n,c)})}),h}function Uf(n,e,t={}){var r;const o=Wu(n,e,t.type==="exit"?(r=n.presenceContext)===null||r===void 0?void 0:r.custom:void 0);let{transition:l=n.getDefaultTransition()||{}}=o||{};t.transitionOverride&&(l=t.transitionOverride);const u=o?()=>Promise.all(T_(n,o,t)):()=>Promise.resolve(),c=n.variantChildren&&n.variantChildren.size?(h=0)=>{const{delayChildren:m=0,staggerChildren:g,staggerDirection:v}=l;return rT(n,e,m+h,g,v,t)}:()=>Promise.resolve(),{when:f}=l;if(f){const[h,m]=f==="beforeChildren"?[u,c]:[c,u];return h().then(()=>m())}else return Promise.all([u(),c(t.delay)])}function rT(n,e,t=0,r=0,o=1,l){const u=[],c=(n.variantChildren.size-1)*r,f=o===1?(h=0)=>h*r:(h=0)=>c-h*r;return Array.from(n.variantChildren).sort(sT).forEach((h,m)=>{h.notify("AnimationStart",e),u.push(Uf(h,e,{...l,delay:t+f(m)}).then(()=>h.notify("AnimationComplete",e)))}),Promise.all(u)}function sT(n,e){return n.sortNodePosition(e)}function oT(n,e,t={}){n.notify("AnimationStart",e);let r;if(Array.isArray(e)){const o=e.map(l=>Uf(n,l,t));r=Promise.all(o)}else if(typeof e=="string")r=Uf(n,e,t);else{const o=typeof e=="function"?Wu(n,e,t.custom):e;r=Promise.all(T_(n,o,t))}return r.then(()=>{n.notify("AnimationComplete",e)})}const aT=Uh.length;function w_(n){if(!n)return;if(!n.isControllingVariants){const t=n.parent?w_(n.parent)||{}:{};return n.props.initial!==void 0&&(t.initial=n.props.initial),t}const e={};for(let t=0;t<aT;t++){const r=Uh[t],o=n.props[r];(Ca(o)||o===!1)&&(e[r]=o)}return e}const lT=[...Ih].reverse(),uT=Ih.length;function cT(n){return e=>Promise.all(e.map(({animation:t,options:r})=>oT(n,t,r)))}function dT(n){let e=cT(n),t=wv(),r=!0;const o=f=>(h,m)=>{var g;const v=Wu(n,m,f==="exit"?(g=n.presenceContext)===null||g===void 0?void 0:g.custom:void 0);if(v){const{transition:y,transitionEnd:M,...E}=v;h={...h,...E,...M}}return h};function l(f){e=f(n)}function u(f){const{props:h}=n,m=w_(n.parent)||{},g=[],v=new Set;let y={},M=1/0;for(let S=0;S<uT;S++){const _=lT[S],R=t[_],b=h[_]!==void 0?h[_]:m[_],w=Ca(b),k=_===f?R.isActive:null;k===!1&&(M=S);let I=b===m[_]&&b!==h[_]&&w;if(I&&r&&n.manuallyAnimateOnMount&&(I=!1),R.protectedKeys={...y},!R.isActive&&k===null||!b&&!R.prevProp||Hu(b)||typeof b=="boolean")continue;const U=fT(R.prevProp,b);let O=U||_===f&&R.isActive&&!I&&w||S>M&&w,D=!1;const C=Array.isArray(b)?b:[b];let V=C.reduce(o(_),{});k===!1&&(V={});const{prevResolvedValues:oe={}}=R,Q={...oe,...V},fe=re=>{O=!0,v.has(re)&&(D=!0,v.delete(re)),R.needsAnimating[re]=!0;const z=n.getValue(re);z&&(z.liveStyle=!1)};for(const re in Q){const z=V[re],ue=oe[re];if(y.hasOwnProperty(re))continue;let se=!1;wf(z)&&wf(ue)?se=!kx(z,ue):se=z!==ue,se?z!=null?fe(re):v.add(re):z!==void 0&&v.has(re)?fe(re):R.protectedKeys[re]=!0}R.prevProp=b,R.prevResolvedValues=V,R.isActive&&(y={...y,...V}),r&&n.blockInitialAnimation&&(O=!1),O&&(!(I&&U)||D)&&g.push(...C.map(re=>({animation:re,options:{type:_}})))}if(v.size){const S={};v.forEach(_=>{const R=n.getBaseTarget(_),b=n.getValue(_);b&&(b.liveStyle=!0),S[_]=R??null}),g.push({animation:S})}let E=!!g.length;return r&&(h.initial===!1||h.initial===h.animate)&&!n.manuallyAnimateOnMount&&(E=!1),r=!1,E?e(g):Promise.resolve()}function c(f,h){var m;if(t[f].isActive===h)return Promise.resolve();(m=n.variantChildren)===null||m===void 0||m.forEach(v=>{var y;return(y=v.animationState)===null||y===void 0?void 0:y.setActive(f,h)}),t[f].isActive=h;const g=u(f);for(const v in t)t[v].protectedKeys={};return g}return{animateChanges:u,setActive:c,setAnimateFunction:l,getState:()=>t,reset:()=>{t=wv(),r=!0}}}function fT(n,e){return typeof e=="string"?e!==n:Array.isArray(e)?!kx(e,n):!1}function ss(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function wv(){return{animate:ss(!0),whileInView:ss(),whileHover:ss(),whileTap:ss(),whileDrag:ss(),whileFocus:ss(),exit:ss()}}class Gr{constructor(e){this.isMounted=!1,this.node=e}update(){}}class hT extends Gr{constructor(e){super(e),e.animationState||(e.animationState=dT(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();Hu(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)===null||e===void 0||e.call(this)}}let pT=0;class mT extends Gr{constructor(){super(...arguments),this.id=pT++}update(){if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===r)return;const o=this.node.animationState.setActive("exit",!e);t&&!e&&o.then(()=>t(this.id))}mount(){const{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id))}unmount(){}}const gT={animation:{Feature:hT},exit:{Feature:mT}};function Da(n,e,t,r={passive:!0}){return n.addEventListener(e,t,r),()=>n.removeEventListener(e,t)}function Fa(n){return{point:{x:n.pageX,y:n.pageY}}}const vT=n=>e=>Kh(e)&&n(e,Fa(e));function Ea(n,e,t,r){return Da(n,e,vT(t),r)}const Av=(n,e)=>Math.abs(n-e);function xT(n,e){const t=Av(n.x,e.x),r=Av(n.y,e.y);return Math.sqrt(t**2+r**2)}class A_{constructor(e,t,{transformPagePoint:r,contextWindow:o,dragSnapToOrigin:l=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const g=Vd(this.lastMoveEventInfo,this.history),v=this.startEvent!==null,y=xT(g.offset,{x:0,y:0})>=3;if(!v&&!y)return;const{point:M}=g,{timestamp:E}=dn;this.history.push({...M,timestamp:E});const{onStart:S,onMove:_}=this.handlers;v||(S&&S(this.lastMoveEvent,g),this.startEvent=this.lastMoveEvent),_&&_(this.lastMoveEvent,g)},this.handlePointerMove=(g,v)=>{this.lastMoveEvent=g,this.lastMoveEventInfo=zd(v,this.transformPagePoint),Ft.update(this.updatePoint,!0)},this.handlePointerUp=(g,v)=>{this.end();const{onEnd:y,onSessionEnd:M,resumeAnimation:E}=this.handlers;if(this.dragSnapToOrigin&&E&&E(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const S=Vd(g.type==="pointercancel"?this.lastMoveEventInfo:zd(v,this.transformPagePoint),this.history);this.startEvent&&y&&y(g,S),M&&M(g,S)},!Kh(e))return;this.dragSnapToOrigin=l,this.handlers=t,this.transformPagePoint=r,this.contextWindow=o||window;const u=Fa(e),c=zd(u,this.transformPagePoint),{point:f}=c,{timestamp:h}=dn;this.history=[{...f,timestamp:h}];const{onSessionStart:m}=t;m&&m(e,Vd(c,this.history)),this.removeListeners=Ua(Ea(this.contextWindow,"pointermove",this.handlePointerMove),Ea(this.contextWindow,"pointerup",this.handlePointerUp),Ea(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),zr(this.updatePoint)}}function zd(n,e){return e?{point:e(n.point)}:n}function Cv(n,e){return{x:n.x-e.x,y:n.y-e.y}}function Vd({point:n},e){return{point:n,delta:Cv(n,C_(e)),offset:Cv(n,_T(e)),velocity:yT(e,.1)}}function _T(n){return n[0]}function C_(n){return n[n.length-1]}function yT(n,e){if(n.length<2)return{x:0,y:0};let t=n.length-1,r=null;const o=C_(n);for(;t>=0&&(r=n[t],!(o.timestamp-r.timestamp>tr(e)));)t--;if(!r)return{x:0,y:0};const l=nr(o.timestamp-r.timestamp);if(l===0)return{x:0,y:0};const u={x:(o.x-r.x)/l,y:(o.y-r.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}const R_=1e-4,ST=1-R_,MT=1+R_,b_=.01,ET=0-b_,TT=0+b_;function qn(n){return n.max-n.min}function wT(n,e,t){return Math.abs(n-e)<=t}function Rv(n,e,t,r=.5){n.origin=r,n.originPoint=Gt(e.min,e.max,n.origin),n.scale=qn(t)/qn(e),n.translate=Gt(t.min,t.max,n.origin)-n.originPoint,(n.scale>=ST&&n.scale<=MT||isNaN(n.scale))&&(n.scale=1),(n.translate>=ET&&n.translate<=TT||isNaN(n.translate))&&(n.translate=0)}function Ta(n,e,t,r){Rv(n.x,e.x,t.x,r?r.originX:void 0),Rv(n.y,e.y,t.y,r?r.originY:void 0)}function bv(n,e,t){n.min=t.min+e.min,n.max=n.min+qn(e)}function AT(n,e,t){bv(n.x,e.x,t.x),bv(n.y,e.y,t.y)}function Pv(n,e,t){n.min=e.min-t.min,n.max=n.min+qn(e)}function wa(n,e,t){Pv(n.x,e.x,t.x),Pv(n.y,e.y,t.y)}function CT(n,{min:e,max:t},r){return e!==void 0&&n<e?n=r?Gt(e,n,r.min):Math.max(n,e):t!==void 0&&n>t&&(n=r?Gt(t,n,r.max):Math.min(n,t)),n}function Dv(n,e,t){return{min:e!==void 0?n.min+e:void 0,max:t!==void 0?n.max+t-(n.max-n.min):void 0}}function RT(n,{top:e,left:t,bottom:r,right:o}){return{x:Dv(n.x,t,o),y:Dv(n.y,e,r)}}function Lv(n,e){let t=e.min-n.min,r=e.max-n.max;return e.max-e.min<n.max-n.min&&([t,r]=[r,t]),{min:t,max:r}}function bT(n,e){return{x:Lv(n.x,e.x),y:Lv(n.y,e.y)}}function PT(n,e){let t=.5;const r=qn(n),o=qn(e);return o>r?t=_o(e.min,e.max-r,n.min):r>o&&(t=_o(n.min,n.max-o,e.min)),rr(0,1,t)}function DT(n,e){const t={};return e.min!==void 0&&(t.min=e.min-n.min),e.max!==void 0&&(t.max=e.max-n.min),t}const Ff=.35;function LT(n=Ff){return n===!1?n=0:n===!0&&(n=Ff),{x:Nv(n,"left","right"),y:Nv(n,"top","bottom")}}function Nv(n,e,t){return{min:Iv(n,e),max:Iv(n,t)}}function Iv(n,e){return typeof n=="number"?n:n[e]||0}const Uv=()=>({translate:0,scale:1,origin:0,originPoint:0}),fo=()=>({x:Uv(),y:Uv()}),Fv=()=>({min:0,max:0}),qt=()=>({x:Fv(),y:Fv()});function ri(n){return[n("x"),n("y")]}function P_({top:n,left:e,right:t,bottom:r}){return{x:{min:e,max:t},y:{min:n,max:r}}}function NT({x:n,y:e}){return{top:e.min,right:n.max,bottom:e.max,left:n.min}}function IT(n,e){if(!e)return n;const t=e({x:n.left,y:n.top}),r=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:r.y,right:r.x}}function Hd(n){return n===void 0||n===1}function Of({scale:n,scaleX:e,scaleY:t}){return!Hd(n)||!Hd(e)||!Hd(t)}function fs(n){return Of(n)||D_(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function D_(n){return Ov(n.x)||Ov(n.y)}function Ov(n){return n&&n!=="0%"}function Ou(n,e,t){const r=n-t,o=e*r;return t+o}function kv(n,e,t,r,o){return o!==void 0&&(n=Ou(n,o,r)),Ou(n,t,r)+e}function kf(n,e=0,t=1,r,o){n.min=kv(n.min,e,t,r,o),n.max=kv(n.max,e,t,r,o)}function L_(n,{x:e,y:t}){kf(n.x,e.translate,e.scale,e.originPoint),kf(n.y,t.translate,t.scale,t.originPoint)}const Bv=.999999999999,zv=1.0000000000001;function UT(n,e,t,r=!1){const o=t.length;if(!o)return;e.x=e.y=1;let l,u;for(let c=0;c<o;c++){l=t[c],u=l.projectionDelta;const{visualElement:f}=l.options;f&&f.props.style&&f.props.style.display==="contents"||(r&&l.options.layoutScroll&&l.scroll&&l!==l.root&&po(n,{x:-l.scroll.offset.x,y:-l.scroll.offset.y}),u&&(e.x*=u.x.scale,e.y*=u.y.scale,L_(n,u)),r&&fs(l.latestValues)&&po(n,l.latestValues))}e.x<zv&&e.x>Bv&&(e.x=1),e.y<zv&&e.y>Bv&&(e.y=1)}function ho(n,e){n.min=n.min+e,n.max=n.max+e}function Vv(n,e,t,r,o=.5){const l=Gt(n.min,n.max,o);kf(n,e,t,l,r)}function po(n,e){Vv(n.x,e.x,e.scaleX,e.scale,e.originX),Vv(n.y,e.y,e.scaleY,e.scale,e.originY)}function N_(n,e){return P_(IT(n.getBoundingClientRect(),e))}function FT(n,e,t){const r=N_(n,t),{scroll:o}=e;return o&&(ho(r.x,o.offset.x),ho(r.y,o.offset.y)),r}const I_=({current:n})=>n?n.ownerDocument.defaultView:null,OT=new WeakMap;class kT{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=qt(),this.visualElement=e}start(e,{snapToCursor:t=!1}={}){const{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;const o=m=>{const{dragSnapToOrigin:g}=this.getProps();g?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(Fa(m).point)},l=(m,g)=>{const{drag:v,dragPropagation:y,onDragStart:M}=this.getProps();if(v&&!y&&(this.openDragLock&&this.openDragLock(),this.openDragLock=PE(v),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ri(S=>{let _=this.getAxisMotionValue(S).get()||0;if(Di.test(_)){const{projection:R}=this.visualElement;if(R&&R.layout){const b=R.layout.layoutBox[S];b&&(_=qn(b)*(parseFloat(_)/100))}}this.originPoint[S]=_}),M&&Ft.postRender(()=>M(m,g)),Rf(this.visualElement,"transform");const{animationState:E}=this.visualElement;E&&E.setActive("whileDrag",!0)},u=(m,g)=>{const{dragPropagation:v,dragDirectionLock:y,onDirectionLock:M,onDrag:E}=this.getProps();if(!v&&!this.openDragLock)return;const{offset:S}=g;if(y&&this.currentDirection===null){this.currentDirection=BT(S),this.currentDirection!==null&&M&&M(this.currentDirection);return}this.updateAxis("x",g.point,S),this.updateAxis("y",g.point,S),this.visualElement.render(),E&&E(m,g)},c=(m,g)=>this.stop(m,g),f=()=>ri(m=>{var g;return this.getAnimationState(m)==="paused"&&((g=this.getAxisMotionValue(m).animation)===null||g===void 0?void 0:g.play())}),{dragSnapToOrigin:h}=this.getProps();this.panSession=new A_(e,{onSessionStart:o,onStart:l,onMove:u,onSessionEnd:c,resumeAnimation:f},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:h,contextWindow:I_(this.visualElement)})}stop(e,t){const r=this.isDragging;if(this.cancel(),!r)return;const{velocity:o}=t;this.startAnimation(o);const{onDragEnd:l}=this.getProps();l&&Ft.postRender(()=>l(e,t))}cancel(){this.isDragging=!1;const{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}updateAxis(e,t,r){const{drag:o}=this.getProps();if(!r||!Zl(e,o,this.currentDirection))return;const l=this.getAxisMotionValue(e);let u=this.originPoint[e]+r[e];this.constraints&&this.constraints[e]&&(u=CT(u,this.constraints[e],this.elastic[e])),l.set(u)}resolveConstraints(){var e;const{dragConstraints:t,dragElastic:r}=this.getProps(),o=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(e=this.visualElement.projection)===null||e===void 0?void 0:e.layout,l=this.constraints;t&&uo(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&o?this.constraints=RT(o.layoutBox,t):this.constraints=!1,this.elastic=LT(r),l!==this.constraints&&o&&this.constraints&&!this.hasMutatedConstraints&&ri(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=DT(o.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!uo(e))return!1;const r=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;const l=FT(r,o.root,this.visualElement.getTransformPagePoint());let u=bT(o.layout.layoutBox,l);if(t){const c=t(NT(u));this.hasMutatedConstraints=!!c,c&&(u=P_(c))}return u}startAnimation(e){const{drag:t,dragMomentum:r,dragElastic:o,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:c}=this.getProps(),f=this.constraints||{},h=ri(m=>{if(!Zl(m,t,this.currentDirection))return;let g=f&&f[m]||{};u&&(g={min:0,max:0});const v=o?200:1e6,y=o?40:1e7,M={type:"inertia",velocity:r?e[m]:0,bounceStiffness:v,bounceDamping:y,timeConstant:750,restDelta:1,restSpeed:10,...l,...g};return this.startAxisValueAnimation(m,M)});return Promise.all(h).then(c)}startAxisValueAnimation(e,t){const r=this.getAxisMotionValue(e);return Rf(this.visualElement,e),r.start(lp(e,r,0,t,this.visualElement,!1))}stopAnimation(){ri(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){ri(e=>{var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.pause()})}getAnimationState(e){var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.state}getAxisMotionValue(e){const t=`_drag${e.toUpperCase()}`,r=this.visualElement.getProps(),o=r[t];return o||this.visualElement.getValue(e,(r.initial?r.initial[e]:void 0)||0)}snapToCursor(e){ri(t=>{const{drag:r}=this.getProps();if(!Zl(t,r,this.currentDirection))return;const{projection:o}=this.visualElement,l=this.getAxisMotionValue(t);if(o&&o.layout){const{min:u,max:c}=o.layout.layoutBox[t];l.set(e[t]-Gt(u,c,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:t}=this.getProps(),{projection:r}=this.visualElement;if(!uo(t)||!r||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};ri(u=>{const c=this.getAxisMotionValue(u);if(c&&this.constraints!==!1){const f=c.get();o[u]=PT({min:f,max:f},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.resolveConstraints(),ri(u=>{if(!Zl(u,e,null))return;const c=this.getAxisMotionValue(u),{min:f,max:h}=this.constraints[u];c.set(Gt(f,h,o[u]))})}addListeners(){if(!this.visualElement.current)return;OT.set(this.visualElement,this);const e=this.visualElement.current,t=Ea(e,"pointerdown",f=>{const{drag:h,dragListener:m=!0}=this.getProps();h&&m&&this.start(f)}),r=()=>{const{dragConstraints:f}=this.getProps();uo(f)&&f.current&&(this.constraints=this.resolveRefConstraints())},{projection:o}=this.visualElement,l=o.addEventListener("measure",r);o&&!o.layout&&(o.root&&o.root.updateScroll(),o.updateLayout()),Ft.read(r);const u=Da(window,"resize",()=>this.scalePositionWithinConstraints()),c=o.addEventListener("didUpdate",(({delta:f,hasLayoutChanged:h})=>{this.isDragging&&h&&(ri(m=>{const g=this.getAxisMotionValue(m);g&&(this.originPoint[m]+=f[m].translate,g.set(g.get()+f[m].translate))}),this.visualElement.render())}));return()=>{u(),t(),l(),c&&c()}}getProps(){const e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:r=!1,dragPropagation:o=!1,dragConstraints:l=!1,dragElastic:u=Ff,dragMomentum:c=!0}=e;return{...e,drag:t,dragDirectionLock:r,dragPropagation:o,dragConstraints:l,dragElastic:u,dragMomentum:c}}}function Zl(n,e,t){return(e===!0||e===n)&&(t===null||t===n)}function BT(n,e=10){let t=null;return Math.abs(n.y)>e?t="y":Math.abs(n.x)>e&&(t="x"),t}class zT extends Gr{constructor(e){super(e),this.removeGroupControls=jn,this.removeListeners=jn,this.controls=new kT(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||jn}unmount(){this.removeGroupControls(),this.removeListeners()}}const Hv=n=>(e,t)=>{n&&Ft.postRender(()=>n(e,t))};class VT extends Gr{constructor(){super(...arguments),this.removePointerDownListener=jn}onPointerDown(e){this.session=new A_(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:I_(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:t,onPan:r,onPanEnd:o}=this.node.getProps();return{onSessionStart:Hv(e),onStart:Hv(t),onMove:r,onEnd:(l,u)=>{delete this.session,o&&Ft.postRender(()=>o(l,u))}}}mount(){this.removePointerDownListener=Ea(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}const Tu={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function Gv(n,e){return e.max===e.min?0:n/(e.max-e.min)*100}const da={correct:(n,e)=>{if(!e.target)return n;if(typeof n=="string")if(nt.test(n))n=parseFloat(n);else return n;const t=Gv(n,e.target.x),r=Gv(n,e.target.y);return`${t}% ${r}%`}},HT={correct:(n,{treeScale:e,projectionDelta:t})=>{const r=n,o=Vr.parse(n);if(o.length>5)return r;const l=Vr.createTransformer(n),u=typeof o[0]!="number"?1:0,c=t.x.scale*e.x,f=t.y.scale*e.y;o[0+u]/=c,o[1+u]/=f;const h=Gt(c,f,.5);return typeof o[2+u]=="number"&&(o[2+u]/=h),typeof o[3+u]=="number"&&(o[3+u]/=h),l(o)}};class GT extends he.Component{componentDidMount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r,layoutId:o}=this.props,{projection:l}=e;uE(WT),l&&(t.group&&t.group.add(l),r&&r.register&&o&&r.register(l),l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,onExitComplete:()=>this.safeToRemove()})),Tu.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:t,visualElement:r,drag:o,isPresent:l}=this.props,u=r.projection;return u&&(u.isPresent=l,o||e.layoutDependency!==t||t===void 0?u.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?u.promote():u.relegate()||Ft.postRender(()=>{const c=u.getStack();(!c||!c.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),Oh.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r}=this.props,{projection:o}=e;o&&(o.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(o),r&&r.deregister&&r.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function U_(n){const[e,t]=vx(),r=he.useContext(Aa);return N.jsx(GT,{...n,layoutGroup:r,switchLayoutGroup:he.useContext(wx),isPresent:e,safeToRemove:t})}const WT={borderRadius:{...da,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:da,borderTopRightRadius:da,borderBottomLeftRadius:da,borderBottomRightRadius:da,boxShadow:HT};function jT(n,e,t){const r=Sn(n)?n:ba(n);return r.start(lp("",r,e,t)),r.animation}function XT(n){return n instanceof SVGElement&&n.tagName!=="svg"}const qT=(n,e)=>n.depth-e.depth;class YT{constructor(){this.children=[],this.isDirty=!1}add(e){Zh(this.children,e),this.isDirty=!0}remove(e){Qh(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(qT),this.isDirty=!1,this.children.forEach(e)}}function $T(n,e){const t=Li.now(),r=({timestamp:o})=>{const l=o-t;l>=e&&(zr(r),n(l-e))};return Ft.read(r,!0),()=>zr(r)}const F_=["TopLeft","TopRight","BottomLeft","BottomRight"],KT=F_.length,Wv=n=>typeof n=="string"?parseFloat(n):n,jv=n=>typeof n=="number"||nt.test(n);function ZT(n,e,t,r,o,l){o?(n.opacity=Gt(0,t.opacity!==void 0?t.opacity:1,QT(r)),n.opacityExit=Gt(e.opacity!==void 0?e.opacity:1,0,JT(r))):l&&(n.opacity=Gt(e.opacity!==void 0?e.opacity:1,t.opacity!==void 0?t.opacity:1,r));for(let u=0;u<KT;u++){const c=`border${F_[u]}Radius`;let f=Xv(e,c),h=Xv(t,c);if(f===void 0&&h===void 0)continue;f||(f=0),h||(h=0),f===0||h===0||jv(f)===jv(h)?(n[c]=Math.max(Gt(Wv(f),Wv(h),r),0),(Di.test(h)||Di.test(f))&&(n[c]+="%")):n[c]=h}(e.rotate||t.rotate)&&(n.rotate=Gt(e.rotate||0,t.rotate||0,r))}function Xv(n,e){return n[e]!==void 0?n[e]:n.borderRadius}const QT=O_(0,.5,t_),JT=O_(.5,.95,jn);function O_(n,e,t){return r=>r<n?0:r>e?1:t(_o(n,e,r))}function qv(n,e){n.min=e.min,n.max=e.max}function ni(n,e){qv(n.x,e.x),qv(n.y,e.y)}function Yv(n,e){n.translate=e.translate,n.scale=e.scale,n.originPoint=e.originPoint,n.origin=e.origin}function $v(n,e,t,r,o){return n-=e,n=Ou(n,1/t,r),o!==void 0&&(n=Ou(n,1/o,r)),n}function ew(n,e=0,t=1,r=.5,o,l=n,u=n){if(Di.test(e)&&(e=parseFloat(e),e=Gt(u.min,u.max,e/100)-u.min),typeof e!="number")return;let c=Gt(l.min,l.max,r);n===l&&(c-=e),n.min=$v(n.min,e,t,c,o),n.max=$v(n.max,e,t,c,o)}function Kv(n,e,[t,r,o],l,u){ew(n,e[t],e[r],e[o],e.scale,l,u)}const tw=["x","scaleX","originX"],nw=["y","scaleY","originY"];function Zv(n,e,t,r){Kv(n.x,e,tw,t?t.x:void 0,r?r.x:void 0),Kv(n.y,e,nw,t?t.y:void 0,r?r.y:void 0)}function Qv(n){return n.translate===0&&n.scale===1}function k_(n){return Qv(n.x)&&Qv(n.y)}function Jv(n,e){return n.min===e.min&&n.max===e.max}function iw(n,e){return Jv(n.x,e.x)&&Jv(n.y,e.y)}function e0(n,e){return Math.round(n.min)===Math.round(e.min)&&Math.round(n.max)===Math.round(e.max)}function B_(n,e){return e0(n.x,e.x)&&e0(n.y,e.y)}function t0(n){return qn(n.x)/qn(n.y)}function n0(n,e){return n.translate===e.translate&&n.scale===e.scale&&n.originPoint===e.originPoint}class rw{constructor(){this.members=[]}add(e){Zh(this.members,e),e.scheduleRender()}remove(e){if(Qh(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const t=this.members[this.members.length-1];t&&this.promote(t)}}relegate(e){const t=this.members.findIndex(o=>e===o);if(t===0)return!1;let r;for(let o=t;o>=0;o--){const l=this.members[o];if(l.isPresent!==!1){r=l;break}}return r?(this.promote(r),!0):!1}promote(e,t){const r=this.lead;if(e!==r&&(this.prevLead=r,this.lead=e,e.show(),r)){r.instance&&r.scheduleRender(),e.scheduleRender(),e.resumeFrom=r,t&&(e.resumeFrom.preserveOpacity=!0),r.snapshot&&(e.snapshot=r.snapshot,e.snapshot.latestValues=r.animationValues||r.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);const{crossfade:o}=e.options;o===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(e=>{const{options:t,resumingFrom:r}=e;t.onExitComplete&&t.onExitComplete(),r&&r.options.onExitComplete&&r.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function sw(n,e,t){let r="";const o=n.x.translate/e.x,l=n.y.translate/e.y,u=(t==null?void 0:t.z)||0;if((o||l||u)&&(r=`translate3d(${o}px, ${l}px, ${u}px) `),(e.x!==1||e.y!==1)&&(r+=`scale(${1/e.x}, ${1/e.y}) `),t){const{transformPerspective:h,rotate:m,rotateX:g,rotateY:v,skewX:y,skewY:M}=t;h&&(r=`perspective(${h}px) ${r}`),m&&(r+=`rotate(${m}deg) `),g&&(r+=`rotateX(${g}deg) `),v&&(r+=`rotateY(${v}deg) `),y&&(r+=`skewX(${y}deg) `),M&&(r+=`skewY(${M}deg) `)}const c=n.x.scale*e.x,f=n.y.scale*e.y;return(c!==1||f!==1)&&(r+=`scale(${c}, ${f})`),r||"none"}const hs={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},_a=typeof window<"u"&&window.MotionDebug!==void 0,Gd=["","X","Y","Z"],ow={visibility:"hidden"},i0=1e3;let aw=0;function Wd(n,e,t,r){const{latestValues:o}=e;o[n]&&(t[n]=o[n],e.setStaticValue(n,0),r&&(r[n]=0))}function z_(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:e}=n.options;if(!e)return;const t=Yx(e);if(window.MotionHasOptimisedAnimation(t,"transform")){const{layout:o,layoutId:l}=n.options;window.MotionCancelOptimisedAnimation(t,"transform",Ft,!(o||l))}const{parent:r}=n;r&&!r.hasCheckedOptimisedAppear&&z_(r)}function V_({attachResizeListener:n,defaultParent:e,measureScroll:t,checkIsScrollRoot:r,resetTransform:o}){return class{constructor(u={},c=e==null?void 0:e()){this.id=aw++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,_a&&(hs.totalNodes=hs.resolvedTargetDeltas=hs.recalculatedProjection=0),this.nodes.forEach(cw),this.nodes.forEach(mw),this.nodes.forEach(gw),this.nodes.forEach(dw),_a&&window.MotionDebug.record(hs)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=c?c.root||c:this,this.path=c?[...c.path,c]:[],this.parent=c,this.depth=c?c.depth+1:0;for(let f=0;f<this.path.length;f++)this.path[f].shouldResetTransform=!0;this.root===this&&(this.nodes=new YT)}addEventListener(u,c){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new Jh),this.eventHandlers.get(u).add(c)}notifyListeners(u,...c){const f=this.eventHandlers.get(u);f&&f.notify(...c)}hasListeners(u){return this.eventHandlers.has(u)}mount(u,c=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=XT(u),this.instance=u;const{layoutId:f,layout:h,visualElement:m}=this.options;if(m&&!m.current&&m.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),c&&(h||f)&&(this.isLayoutDirty=!0),n){let g;const v=()=>this.root.updateBlockedByResize=!1;n(u,()=>{this.root.updateBlockedByResize=!0,g&&g(),g=$T(v,250),Tu.hasAnimatedSinceResize&&(Tu.hasAnimatedSinceResize=!1,this.nodes.forEach(s0))})}f&&this.root.registerSharedNode(f,this),this.options.animate!==!1&&m&&(f||h)&&this.addEventListener("didUpdate",({delta:g,hasLayoutChanged:v,hasRelativeTargetChanged:y,layout:M})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const E=this.options.transition||m.getDefaultTransition()||Sw,{onLayoutAnimationStart:S,onLayoutAnimationComplete:_}=m.getProps(),R=!this.targetLayout||!B_(this.targetLayout,M)||y,b=!v&&y;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||b||v&&(R||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(g,b);const w={...qh(E,"layout"),onPlay:S,onComplete:_};(m.shouldReduceMotion||this.options.layoutRoot)&&(w.delay=0,w.type=!1),this.startAnimation(w)}else v||s0(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=M})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,zr(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(vw),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&z_(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const g=this.path[m];g.shouldResetTransform=!0,g.updateScroll("snapshot"),g.options.layoutRoot&&g.willUpdate(!1)}const{layoutId:c,layout:f}=this.options;if(c===void 0&&!f)return;const h=this.getTransformTemplate();this.prevTransformTemplateValue=h?h(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(r0);return}this.isUpdating||this.nodes.forEach(hw),this.isUpdating=!1,this.nodes.forEach(pw),this.nodes.forEach(lw),this.nodes.forEach(uw),this.clearAllSnapshots();const c=Li.now();dn.delta=rr(0,1e3/60,c-dn.timestamp),dn.timestamp=c,dn.isProcessing=!0,Id.update.process(dn),Id.preRender.process(dn),Id.render.process(dn),dn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Oh.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(fw),this.sharedNodes.forEach(xw)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Ft.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Ft.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let f=0;f<this.path.length;f++)this.path[f].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutCorrected=qt(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:c}=this.options;c&&c.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let c=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(c=!1),c){const f=r(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:f,offset:t(this.instance),wasRoot:this.scroll?this.scroll.isRoot:f}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,c=this.projectionDelta&&!k_(this.projectionDelta),f=this.getTransformTemplate(),h=f?f(this.latestValues,""):void 0,m=h!==this.prevTransformTemplateValue;u&&(c||fs(this.latestValues)||m)&&(o(this.instance,h),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const c=this.measurePageBox();let f=this.removeElementScroll(c);return u&&(f=this.removeTransform(f)),Mw(f),{animationId:this.root.animationId,measuredBox:c,layoutBox:f,latestValues:{},source:this.id}}measurePageBox(){var u;const{visualElement:c}=this.options;if(!c)return qt();const f=c.measureViewportBox();if(!(((u=this.scroll)===null||u===void 0?void 0:u.wasRoot)||this.path.some(Ew))){const{scroll:m}=this.root;m&&(ho(f.x,m.offset.x),ho(f.y,m.offset.y))}return f}removeElementScroll(u){var c;const f=qt();if(ni(f,u),!((c=this.scroll)===null||c===void 0)&&c.wasRoot)return f;for(let h=0;h<this.path.length;h++){const m=this.path[h],{scroll:g,options:v}=m;m!==this.root&&g&&v.layoutScroll&&(g.wasRoot&&ni(f,u),ho(f.x,g.offset.x),ho(f.y,g.offset.y))}return f}applyTransform(u,c=!1){const f=qt();ni(f,u);for(let h=0;h<this.path.length;h++){const m=this.path[h];!c&&m.options.layoutScroll&&m.scroll&&m!==m.root&&po(f,{x:-m.scroll.offset.x,y:-m.scroll.offset.y}),fs(m.latestValues)&&po(f,m.latestValues)}return fs(this.latestValues)&&po(f,this.latestValues),f}removeTransform(u){const c=qt();ni(c,u);for(let f=0;f<this.path.length;f++){const h=this.path[f];if(!h.instance||!fs(h.latestValues))continue;Of(h.latestValues)&&h.updateSnapshot();const m=qt(),g=h.measurePageBox();ni(m,g),Zv(c,h.latestValues,h.snapshot?h.snapshot.layoutBox:void 0,m)}return fs(this.latestValues)&&Zv(c,this.latestValues),c}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==dn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var c;const f=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=f.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=f.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=f.isSharedProjectionDirty);const h=!!this.resumingFrom||this!==f;if(!(u||h&&this.isSharedProjectionDirty||this.isProjectionDirty||!((c=this.parent)===null||c===void 0)&&c.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:g,layoutId:v}=this.options;if(!(!this.layout||!(g||v))){if(this.resolvedRelativeTargetAt=dn.timestamp,!this.targetDelta&&!this.relativeTarget){const y=this.getClosestProjectingParent();y&&y.layout&&this.animationProgress!==1?(this.relativeParent=y,this.forceRelativeParentToResolveTarget(),this.relativeTarget=qt(),this.relativeTargetOrigin=qt(),wa(this.relativeTargetOrigin,this.layout.layoutBox,y.layout.layoutBox),ni(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=qt(),this.targetWithTransforms=qt()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),AT(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):ni(this.target,this.layout.layoutBox),L_(this.target,this.targetDelta)):ni(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const y=this.getClosestProjectingParent();y&&!!y.resumingFrom==!!this.resumingFrom&&!y.options.layoutScroll&&y.target&&this.animationProgress!==1?(this.relativeParent=y,this.forceRelativeParentToResolveTarget(),this.relativeTarget=qt(),this.relativeTargetOrigin=qt(),wa(this.relativeTargetOrigin,this.target,y.target),ni(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}_a&&hs.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||Of(this.parent.latestValues)||D_(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var u;const c=this.getLead(),f=!!this.resumingFrom||this!==c;let h=!0;if((this.isProjectionDirty||!((u=this.parent)===null||u===void 0)&&u.isProjectionDirty)&&(h=!1),f&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(h=!1),this.resolvedRelativeTargetAt===dn.timestamp&&(h=!1),h)return;const{layout:m,layoutId:g}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(m||g))return;ni(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,y=this.treeScale.y;UT(this.layoutCorrected,this.treeScale,this.path,f),c.layout&&!c.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(c.target=c.layout.layoutBox,c.targetWithTransforms=qt());const{target:M}=c;if(!M){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Yv(this.prevProjectionDelta.x,this.projectionDelta.x),Yv(this.prevProjectionDelta.y,this.projectionDelta.y)),Ta(this.projectionDelta,this.layoutCorrected,M,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==y||!n0(this.projectionDelta.x,this.prevProjectionDelta.x)||!n0(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",M)),_a&&hs.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var c;if((c=this.options.visualElement)===null||c===void 0||c.scheduleRender(),u){const f=this.getStack();f&&f.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=fo(),this.projectionDelta=fo(),this.projectionDeltaWithTransform=fo()}setAnimationOrigin(u,c=!1){const f=this.snapshot,h=f?f.latestValues:{},m={...this.latestValues},g=fo();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!c;const v=qt(),y=f?f.source:void 0,M=this.layout?this.layout.source:void 0,E=y!==M,S=this.getStack(),_=!S||S.members.length<=1,R=!!(E&&!_&&this.options.crossfade===!0&&!this.path.some(yw));this.animationProgress=0;let b;this.mixTargetDelta=w=>{const k=w/1e3;o0(g.x,u.x,k),o0(g.y,u.y,k),this.setTargetDelta(g),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(wa(v,this.layout.layoutBox,this.relativeParent.layout.layoutBox),_w(this.relativeTarget,this.relativeTargetOrigin,v,k),b&&iw(this.relativeTarget,b)&&(this.isProjectionDirty=!1),b||(b=qt()),ni(b,this.relativeTarget)),E&&(this.animationValues=m,ZT(m,h,this.latestValues,k,R,_)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=k},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(zr(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Ft.update(()=>{Tu.hasAnimatedSinceResize=!0,this.currentAnimation=jT(0,i0,{...u,onUpdate:c=>{this.mixTargetDelta(c),u.onUpdate&&u.onUpdate(c)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(i0),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:c,target:f,layout:h,latestValues:m}=u;if(!(!c||!f||!h)){if(this!==u&&this.layout&&h&&H_(this.options.animationType,this.layout.layoutBox,h.layoutBox)){f=this.target||qt();const g=qn(this.layout.layoutBox.x);f.x.min=u.target.x.min,f.x.max=f.x.min+g;const v=qn(this.layout.layoutBox.y);f.y.min=u.target.y.min,f.y.max=f.y.min+v}ni(c,f),po(c,m),Ta(this.projectionDeltaWithTransform,this.layoutCorrected,c,m)}}registerSharedNode(u,c){this.sharedNodes.has(u)||this.sharedNodes.set(u,new rw),this.sharedNodes.get(u).add(c);const h=c.options.initialPromotionConfig;c.promote({transition:h?h.transition:void 0,preserveFollowOpacity:h&&h.shouldPreserveFollowOpacity?h.shouldPreserveFollowOpacity(c):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var u;const{layoutId:c}=this.options;return c?((u=this.getStack())===null||u===void 0?void 0:u.lead)||this:this}getPrevLead(){var u;const{layoutId:c}=this.options;return c?(u=this.getStack())===null||u===void 0?void 0:u.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:c,preserveFollowOpacity:f}={}){const h=this.getStack();h&&h.promote(this,f),u&&(this.projectionDelta=void 0,this.needsReset=!0),c&&this.setOptions({transition:c})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let c=!1;const{latestValues:f}=u;if((f.z||f.rotate||f.rotateX||f.rotateY||f.rotateZ||f.skewX||f.skewY)&&(c=!0),!c)return;const h={};f.z&&Wd("z",u,h,this.animationValues);for(let m=0;m<Gd.length;m++)Wd(`rotate${Gd[m]}`,u,h,this.animationValues),Wd(`skew${Gd[m]}`,u,h,this.animationValues);u.render();for(const m in h)u.setStaticValue(m,h[m]),this.animationValues&&(this.animationValues[m]=h[m]);u.scheduleRender()}getProjectionStyles(u){var c,f;if(!this.instance||this.isSVG)return;if(!this.isVisible)return ow;const h={visibility:""},m=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,h.opacity="",h.pointerEvents=Mu(u==null?void 0:u.pointerEvents)||"",h.transform=m?m(this.latestValues,""):"none",h;const g=this.getLead();if(!this.projectionDelta||!this.layout||!g.target){const E={};return this.options.layoutId&&(E.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,E.pointerEvents=Mu(u==null?void 0:u.pointerEvents)||""),this.hasProjected&&!fs(this.latestValues)&&(E.transform=m?m({},""):"none",this.hasProjected=!1),E}const v=g.animationValues||g.latestValues;this.applyTransformsToTarget(),h.transform=sw(this.projectionDeltaWithTransform,this.treeScale,v),m&&(h.transform=m(v,h.transform));const{x:y,y:M}=this.projectionDelta;h.transformOrigin=`${y.origin*100}% ${M.origin*100}% 0`,g.animationValues?h.opacity=g===this?(f=(c=v.opacity)!==null&&c!==void 0?c:this.latestValues.opacity)!==null&&f!==void 0?f:1:this.preserveOpacity?this.latestValues.opacity:v.opacityExit:h.opacity=g===this?v.opacity!==void 0?v.opacity:"":v.opacityExit!==void 0?v.opacityExit:0;for(const E in Lu){if(v[E]===void 0)continue;const{correct:S,applyTo:_}=Lu[E],R=h.transform==="none"?v[E]:S(v[E],g);if(_){const b=_.length;for(let w=0;w<b;w++)h[_[w]]=R}else h[E]=R}return this.options.layoutId&&(h.pointerEvents=g===this?Mu(u==null?void 0:u.pointerEvents)||"":"none"),h}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var c;return(c=u.currentAnimation)===null||c===void 0?void 0:c.stop()}),this.root.nodes.forEach(r0),this.root.sharedNodes.clear()}}}function lw(n){n.updateLayout()}function uw(n){var e;const t=((e=n.resumeFrom)===null||e===void 0?void 0:e.snapshot)||n.snapshot;if(n.isLead()&&n.layout&&t&&n.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:o}=n.layout,{animationType:l}=n.options,u=t.source!==n.layout.source;l==="size"?ri(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],y=qn(v);v.min=r[g].min,v.max=v.min+y}):H_(l,t.layoutBox,r)&&ri(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],y=qn(r[g]);v.max=v.min+y,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[g].max=n.relativeTarget[g].min+y)});const c=fo();Ta(c,r,t.layoutBox);const f=fo();u?Ta(f,n.applyTransform(o,!0),t.measuredBox):Ta(f,r,t.layoutBox);const h=!k_(c);let m=!1;if(!n.resumeFrom){const g=n.getClosestProjectingParent();if(g&&!g.resumeFrom){const{snapshot:v,layout:y}=g;if(v&&y){const M=qt();wa(M,t.layoutBox,v.layoutBox);const E=qt();wa(E,r,y.layoutBox),B_(M,E)||(m=!0),g.options.layoutRoot&&(n.relativeTarget=E,n.relativeTargetOrigin=M,n.relativeParent=g)}}}n.notifyListeners("didUpdate",{layout:r,snapshot:t,delta:f,layoutDelta:c,hasLayoutChanged:h,hasRelativeTargetChanged:m})}else if(n.isLead()){const{onExitComplete:r}=n.options;r&&r()}n.options.transition=void 0}function cw(n){_a&&hs.totalNodes++,n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function dw(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function fw(n){n.clearSnapshot()}function r0(n){n.clearMeasurements()}function hw(n){n.isLayoutDirty=!1}function pw(n){const{visualElement:e}=n.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),n.resetTransform()}function s0(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function mw(n){n.resolveTargetDelta()}function gw(n){n.calcProjection()}function vw(n){n.resetSkewAndRotation()}function xw(n){n.removeLeadSnapshot()}function o0(n,e,t){n.translate=Gt(e.translate,0,t),n.scale=Gt(e.scale,1,t),n.origin=e.origin,n.originPoint=e.originPoint}function a0(n,e,t,r){n.min=Gt(e.min,t.min,r),n.max=Gt(e.max,t.max,r)}function _w(n,e,t,r){a0(n.x,e.x,t.x,r),a0(n.y,e.y,t.y,r)}function yw(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const Sw={duration:.45,ease:[.4,0,.1,1]},l0=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),u0=l0("applewebkit/")&&!l0("chrome/")?Math.round:jn;function c0(n){n.min=u0(n.min),n.max=u0(n.max)}function Mw(n){c0(n.x),c0(n.y)}function H_(n,e,t){return n==="position"||n==="preserve-aspect"&&!wT(t0(e),t0(t),.2)}function Ew(n){var e;return n!==n.root&&((e=n.scroll)===null||e===void 0?void 0:e.wasRoot)}const Tw=V_({attachResizeListener:(n,e)=>Da(n,"resize",e),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),jd={current:void 0},G_=V_({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!jd.current){const n=new Tw({});n.mount(window),n.setOptions({layoutScroll:!0}),jd.current=n}return jd.current},resetTransform:(n,e)=>{n.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),ww={pan:{Feature:VT},drag:{Feature:zT,ProjectionNode:G_,MeasureLayout:U_}};function d0(n,e,t){const{props:r}=n;n.animationState&&r.whileHover&&n.animationState.setActive("whileHover",t==="Start");const o="onHover"+t,l=r[o];l&&Ft.postRender(()=>l(e,Fa(e)))}class Aw extends Gr{mount(){const{current:e}=this.node;e&&(this.unmount=wE(e,t=>(d0(this.node,t,"Start"),r=>d0(this.node,r,"End"))))}unmount(){}}class Cw extends Gr{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Ua(Da(this.node.current,"focus",()=>this.onFocus()),Da(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function f0(n,e,t){const{props:r}=n;n.animationState&&r.whileTap&&n.animationState.setActive("whileTap",t==="Start");const o="onTap"+(t==="End"?"":t),l=r[o];l&&Ft.postRender(()=>l(e,Fa(e)))}class Rw extends Gr{mount(){const{current:e}=this.node;e&&(this.unmount=bE(e,t=>(f0(this.node,t,"Start"),(r,{success:o})=>f0(this.node,r,o?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const Bf=new WeakMap,Xd=new WeakMap,bw=n=>{const e=Bf.get(n.target);e&&e(n)},Pw=n=>{n.forEach(bw)};function Dw({root:n,...e}){const t=n||document;Xd.has(t)||Xd.set(t,{});const r=Xd.get(t),o=JSON.stringify(e);return r[o]||(r[o]=new IntersectionObserver(Pw,{root:n,...e})),r[o]}function Lw(n,e,t){const r=Dw(e);return Bf.set(n,t),r.observe(n),()=>{Bf.delete(n),r.unobserve(n)}}const Nw={some:0,all:1};class Iw extends Gr{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:e={}}=this.node.getProps(),{root:t,margin:r,amount:o="some",once:l}=e,u={root:t?t.current:void 0,rootMargin:r,threshold:typeof o=="number"?o:Nw[o]},c=f=>{const{isIntersecting:h}=f;if(this.isInView===h||(this.isInView=h,l&&!h&&this.hasEnteredView))return;h&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",h);const{onViewportEnter:m,onViewportLeave:g}=this.node.getProps(),v=h?m:g;v&&v(f)};return Lw(this.node.current,u,c)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:t}=this.node;["amount","margin","root"].some(Uw(e,t))&&this.startObserver()}unmount(){}}function Uw({viewport:n={}},{viewport:e={}}={}){return t=>n[t]!==e[t]}const Fw={inView:{Feature:Iw},tap:{Feature:Rw},focus:{Feature:Cw},hover:{Feature:Aw}},Ow={layout:{ProjectionNode:G_,MeasureLayout:U_}},zf={current:null},W_={current:!1};function kw(){if(W_.current=!0,!!Dh)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),e=()=>zf.current=n.matches;n.addListener(e),e()}else zf.current=!1}const Bw=[...m_,yn,Vr],zw=n=>Bw.find(p_(n)),h0=new WeakMap;function Vw(n,e,t){for(const r in e){const o=e[r],l=t[r];if(Sn(o))n.addValue(r,o);else if(Sn(l))n.addValue(r,ba(o,{owner:n}));else if(l!==o)if(n.hasValue(r)){const u=n.getValue(r);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=n.getStaticValue(r);n.addValue(r,ba(u!==void 0?u:o,{owner:n}))}}for(const r in t)e[r]===void 0&&n.removeValue(r);return e}const p0=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class Hw{scrapeMotionValuesFromProps(e,t,r){return{}}constructor({parent:e,props:t,presenceContext:r,reducedMotionConfig:o,blockInitialAnimation:l,visualState:u},c={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=sp,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const y=Li.now();this.renderScheduledAt<y&&(this.renderScheduledAt=y,Ft.render(this.render,!1,!0))};const{latestValues:f,renderState:h,onUpdate:m}=u;this.onUpdate=m,this.latestValues=f,this.baseTarget={...f},this.initialValues=t.initial?{...f}:{},this.renderState=h,this.parent=e,this.props=t,this.presenceContext=r,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.options=c,this.blockInitialAnimation=!!l,this.isControllingVariants=Gu(t),this.isVariantNode=Ex(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:g,...v}=this.scrapeMotionValuesFromProps(t,{},this);for(const y in v){const M=v[y];f[y]!==void 0&&Sn(M)&&M.set(f[y],!1)}}mount(e){this.current=e,h0.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((t,r)=>this.bindToMotionValue(r,t)),W_.current||kw(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:zf.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){h0.delete(this.current),this.projection&&this.projection.unmount(),zr(this.notifyUpdate),zr(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const e in this.events)this.events[e].clear();for(const e in this.features){const t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}bindToMotionValue(e,t){this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)();const r=Ts.has(e),o=t.on("change",c=>{this.latestValues[e]=c,this.props.onUpdate&&Ft.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0)}),l=t.on("renderRequest",this.scheduleRender);let u;window.MotionCheckAppearSync&&(u=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{o(),l(),u&&u(),t.owner&&t.stop()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in yo){const t=yo[e];if(!t)continue;const{isEnabled:r,Feature:o}=t;if(!this.features[e]&&o&&r(this.props)&&(this.features[e]=new o(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):qt()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let r=0;r<p0.length;r++){const o=p0[r];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const l="on"+o,u=e[l];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=Vw(this,this.scrapeMotionValuesFromProps(e,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){const r=this.values.get(e);t!==r&&(r&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);const t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let r=this.values.get(e);return r===void 0&&t!==void 0&&(r=ba(t===null?void 0:t,{owner:this}),this.addValue(e,r)),r}readValue(e,t){var r;let o=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:(r=this.getBaseTargetFromProps(this.props,e))!==null&&r!==void 0?r:this.readValueFromInstance(this.current,e,this.options);return o!=null&&(typeof o=="string"&&(f_(o)||i_(o))?o=parseFloat(o):!zw(o)&&Vr.test(t)&&(o=u_(e,t)),this.setBaseTarget(e,Sn(o)?o.get():o)),Sn(o)?o.get():o}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var t;const{initial:r}=this.props;let o;if(typeof r=="string"||typeof r=="object"){const u=Bh(this.props,r,(t=this.presenceContext)===null||t===void 0?void 0:t.custom);u&&(o=u[e])}if(r&&o!==void 0)return o;const l=this.getBaseTargetFromProps(this.props,e);return l!==void 0&&!Sn(l)?l:this.initialValues[e]!==void 0&&o===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new Jh),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}}class j_ extends Hw{constructor(){super(...arguments),this.KeyframeResolver=g_}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){return e.style?e.style[t]:void 0}removeValueFromRenderState(e,{vars:t,style:r}){delete t[e],delete r[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Sn(e)&&(this.childSubscription=e.on("change",t=>{this.current&&(this.current.textContent=`${t}`)}))}}function Gw(n){return window.getComputedStyle(n)}class Ww extends j_{constructor(){super(...arguments),this.type="html",this.renderInstance=Lx}readValueFromInstance(e,t){if(Ts.has(t)){const r=rp(t);return r&&r.default||0}else{const r=Gw(e),o=(bx(t)?r.getPropertyValue(t):r[t])||0;return typeof o=="string"?o.trim():o}}measureInstanceViewportBox(e,{transformPagePoint:t}){return N_(e,t)}build(e,t,r){Hh(e,t,r.transformTemplate)}scrapeMotionValuesFromProps(e,t,r){return Xh(e,t,r)}}class jw extends j_{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=qt}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(Ts.has(t)){const r=rp(t);return r&&r.default||0}return t=Nx.has(t)?t:Fh(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,r){return Fx(e,t,r)}build(e,t,r){Gh(e,t,this.isSVGTag,r.transformTemplate)}renderInstance(e,t,r,o){Ix(e,t,r,o)}mount(e){this.isSVGTag=jh(e.tagName),super.mount(e)}}const Xw=(n,e)=>kh(n)?new jw(e):new Ww(e,{allowProjection:n!==he.Fragment}),qw=xE({...gT,...Fw,...ww,...Ow},Xw),Fr=NM(qw);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),X_=(...n)=>n.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $w={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=he.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...c},f)=>he.createElement("svg",{ref:f,...$w,width:e,height:e,stroke:n,strokeWidth:r?Number(t)*24/Number(e):t,className:X_("lucide",o),...c},[...u.map(([h,m])=>he.createElement(h,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=(n,e)=>{const t=he.forwardRef(({className:r,...o},l)=>he.createElement(Kw,{ref:l,iconNode:e,className:X_(`lucide-${Yw(n)}`,r),...o}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=bt("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=bt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=bt("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const up=bt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eA=bt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tA=bt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nA=bt("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iA=bt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rA=bt("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sA=bt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=bt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oA=bt("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aA=bt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lA=bt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uA=bt("FileCode2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m0=bt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cA=bt("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dA=bt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fA=bt("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qd=bt("Paperclip",[["path",{d:"M13.234 20.252 21 12.3",key:"1cbrk9"}],["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486",key:"1pkts6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hA=bt("PenLine",[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",key:"1ykcvy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pA=bt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mA=bt("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gA=bt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vA=bt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xA=bt("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _A=bt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yA=bt("ThumbsDown",[["path",{d:"M17 14V2",key:"8ymqnk"}],["path",{d:"M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z",key:"m61m77"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SA=bt("ThumbsUp",[["path",{d:"M7 10v12",key:"1qc93n"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",key:"emmmcr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=bt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=bt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dp="170",MA=0,g0=1,EA=2,$_=1,TA=2,Zi=3,Hr=0,On=1,Qi=2,kr=0,go=1,v0=2,x0=3,_0=4,wA=5,gs=100,AA=101,CA=102,RA=103,bA=104,PA=200,DA=201,LA=202,NA=203,Vf=204,Hf=205,IA=206,UA=207,FA=208,OA=209,kA=210,BA=211,zA=212,VA=213,HA=214,Gf=0,Wf=1,jf=2,Mo=3,Xf=4,qf=5,Yf=6,$f=7,K_=0,GA=1,WA=2,Br=0,jA=1,XA=2,qA=3,YA=4,$A=5,KA=6,ZA=7,Z_=300,Eo=301,To=302,Kf=303,Zf=304,Xu=306,Qf=1e3,_s=1001,Jf=1002,Si=1003,QA=1004,Ql=1005,bi=1006,Yd=1007,ys=1008,sr=1009,Q_=1010,J_=1011,La=1012,fp=1013,Ms=1014,Ji=1015,Oa=1016,hp=1017,pp=1018,wo=1020,ey=35902,ty=1021,ny=1022,yi=1023,iy=1024,ry=1025,vo=1026,Ao=1027,sy=1028,mp=1029,oy=1030,gp=1031,vp=1033,wu=33776,Au=33777,Cu=33778,Ru=33779,eh=35840,th=35841,nh=35842,ih=35843,rh=36196,sh=37492,oh=37496,ah=37808,lh=37809,uh=37810,ch=37811,dh=37812,fh=37813,hh=37814,ph=37815,mh=37816,gh=37817,vh=37818,xh=37819,_h=37820,yh=37821,bu=36492,Sh=36494,Mh=36495,ay=36283,Eh=36284,Th=36285,wh=36286,JA=3200,eC=3201,tC=0,nC=1,Or="",si="srgb",Po="srgb-linear",qu="linear",Lt="srgb",$s=7680,y0=519,iC=512,rC=513,sC=514,ly=515,oC=516,aC=517,lC=518,uC=519,S0=35044,M0="300 es",er=2e3,ku=2001;class Do{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$d=Math.PI/180,Ah=180/Math.PI;function ka(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[r&255]+xn[r>>8&255]+xn[r>>16&255]+xn[r>>24&255]).toLowerCase()}function Fn(n,e,t){return Math.max(e,Math.min(t,n))}function cC(n,e){return(n%e+e)%e}function Kd(n,e,t){return(1-t)*n+t*e}function fa(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Rt{constructor(e=0,t=0){Rt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Fn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ht{constructor(e,t,r,o,l,u,c,f,h){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,c,f,h)}set(e,t,r,o,l,u,c,f,h){const m=this.elements;return m[0]=e,m[1]=o,m[2]=c,m[3]=t,m[4]=l,m[5]=f,m[6]=r,m[7]=u,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],c=r[3],f=r[6],h=r[1],m=r[4],g=r[7],v=r[2],y=r[5],M=r[8],E=o[0],S=o[3],_=o[6],R=o[1],b=o[4],w=o[7],k=o[2],I=o[5],U=o[8];return l[0]=u*E+c*R+f*k,l[3]=u*S+c*b+f*I,l[6]=u*_+c*w+f*U,l[1]=h*E+m*R+g*k,l[4]=h*S+m*b+g*I,l[7]=h*_+m*w+g*U,l[2]=v*E+y*R+M*k,l[5]=v*S+y*b+M*I,l[8]=v*_+y*w+M*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],c=e[5],f=e[6],h=e[7],m=e[8];return t*u*m-t*c*h-r*l*m+r*c*f+o*l*h-o*u*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],c=e[5],f=e[6],h=e[7],m=e[8],g=m*u-c*h,v=c*f-m*l,y=h*l-u*f,M=t*g+r*v+o*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=g*E,e[1]=(o*h-m*r)*E,e[2]=(c*r-o*u)*E,e[3]=v*E,e[4]=(m*t-o*f)*E,e[5]=(o*l-c*t)*E,e[6]=y*E,e[7]=(r*f-h*t)*E,e[8]=(u*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,c){const f=Math.cos(l),h=Math.sin(l);return this.set(r*f,r*h,-r*(f*u+h*c)+u+e,-o*h,o*f,-o*(-h*u+f*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Zd.makeScale(e,t)),this}rotate(e){return this.premultiply(Zd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Zd=new ht;function uy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dC(){const n=Bu("canvas");return n.style.display="block",n}const E0={};function ya(n){n in E0||(E0[n]=!0,console.warn(n))}function fC(n,e,t){return new Promise(function(r,o){function l(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function hC(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function pC(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Et={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Lt&&(n.r=ir(n.r),n.g=ir(n.g),n.b=ir(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Lt&&(n.r=xo(n.r),n.g=xo(n.g),n.b=xo(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Or?qu:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const T0=[.64,.33,.3,.6,.15,.06],w0=[.2126,.7152,.0722],A0=[.3127,.329],C0=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),R0=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[Po]:{primaries:T0,whitePoint:A0,transfer:qu,toXYZ:C0,fromXYZ:R0,luminanceCoefficients:w0,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:T0,whitePoint:A0,transfer:Lt,toXYZ:C0,fromXYZ:R0,luminanceCoefficients:w0,outputColorSpaceConfig:{drawingBufferColorSpace:si}}});let Ks;class mC{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ks===void 0&&(Ks=Bu("canvas")),Ks.width=e.width,Ks.height=e.height;const r=Ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Bu("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=ir(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ir(t[r]/255)*255):t[r]=ir(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gC=0;class cy{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gC++}),this.uuid=ka(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,c=o.length;u<c;u++)o[u].isDataTexture?l.push(Qd(o[u].image)):l.push(Qd(o[u]))}else l=Qd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Qd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mC.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vC=0;class kn extends Do{constructor(e=kn.DEFAULT_IMAGE,t=kn.DEFAULT_MAPPING,r=_s,o=_s,l=bi,u=ys,c=yi,f=sr,h=kn.DEFAULT_ANISOTROPY,m=Or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vC++}),this.uuid=ka(),this.name="",this.source=new cy(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=f,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Z_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qf:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case Jf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qf:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case Jf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Z_;kn.DEFAULT_ANISOTROPY=1;class Yt{constructor(e=0,t=0,r=0,o=1){Yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,h=f[0],m=f[4],g=f[8],v=f[1],y=f[5],M=f[9],E=f[2],S=f[6],_=f[10];if(Math.abs(m-v)<.01&&Math.abs(g-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(m+v)<.1&&Math.abs(g+E)<.1&&Math.abs(M+S)<.1&&Math.abs(h+y+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(h+1)/2,w=(y+1)/2,k=(_+1)/2,I=(m+v)/4,U=(g+E)/4,O=(M+S)/4;return b>w&&b>k?b<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(b),o=I/r,l=U/r):w>k?w<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(w),r=I/o,l=O/o):k<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(k),r=U/l,o=O/l),this.set(r,o,l,t),this}let R=Math.sqrt((S-M)*(S-M)+(g-E)*(g-E)+(v-m)*(v-m));return Math.abs(R)<.001&&(R=1),this.x=(S-M)/R,this.y=(g-E)/R,this.z=(v-m)/R,this.w=Math.acos((h+y+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xC extends Do{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new kn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let c=0;c<u;c++)this.textures[c]=l.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new cy(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Es extends xC{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class dy extends kn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Si,this.minFilter=Si,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _C extends kn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Si,this.minFilter=Si,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ba{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,c){let f=r[o+0],h=r[o+1],m=r[o+2],g=r[o+3];const v=l[u+0],y=l[u+1],M=l[u+2],E=l[u+3];if(c===0){e[t+0]=f,e[t+1]=h,e[t+2]=m,e[t+3]=g;return}if(c===1){e[t+0]=v,e[t+1]=y,e[t+2]=M,e[t+3]=E;return}if(g!==E||f!==v||h!==y||m!==M){let S=1-c;const _=f*v+h*y+m*M+g*E,R=_>=0?1:-1,b=1-_*_;if(b>Number.EPSILON){const k=Math.sqrt(b),I=Math.atan2(k,_*R);S=Math.sin(S*I)/k,c=Math.sin(c*I)/k}const w=c*R;if(f=f*S+v*w,h=h*S+y*w,m=m*S+M*w,g=g*S+E*w,S===1-c){const k=1/Math.sqrt(f*f+h*h+m*m+g*g);f*=k,h*=k,m*=k,g*=k}}e[t]=f,e[t+1]=h,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,u){const c=r[o],f=r[o+1],h=r[o+2],m=r[o+3],g=l[u],v=l[u+1],y=l[u+2],M=l[u+3];return e[t]=c*M+m*g+f*y-h*v,e[t+1]=f*M+m*v+h*g-c*y,e[t+2]=h*M+m*y+c*v-f*g,e[t+3]=m*M-c*g-f*v-h*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,c=Math.cos,f=Math.sin,h=c(r/2),m=c(o/2),g=c(l/2),v=f(r/2),y=f(o/2),M=f(l/2);switch(u){case"XYZ":this._x=v*m*g+h*y*M,this._y=h*y*g-v*m*M,this._z=h*m*M+v*y*g,this._w=h*m*g-v*y*M;break;case"YXZ":this._x=v*m*g+h*y*M,this._y=h*y*g-v*m*M,this._z=h*m*M-v*y*g,this._w=h*m*g+v*y*M;break;case"ZXY":this._x=v*m*g-h*y*M,this._y=h*y*g+v*m*M,this._z=h*m*M+v*y*g,this._w=h*m*g-v*y*M;break;case"ZYX":this._x=v*m*g-h*y*M,this._y=h*y*g+v*m*M,this._z=h*m*M-v*y*g,this._w=h*m*g+v*y*M;break;case"YZX":this._x=v*m*g+h*y*M,this._y=h*y*g+v*m*M,this._z=h*m*M-v*y*g,this._w=h*m*g-v*y*M;break;case"XZY":this._x=v*m*g-h*y*M,this._y=h*y*g-v*m*M,this._z=h*m*M+v*y*g,this._w=h*m*g+v*y*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],c=t[5],f=t[9],h=t[2],m=t[6],g=t[10],v=r+c+g;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(m-f)*y,this._y=(l-h)*y,this._z=(u-o)*y}else if(r>c&&r>g){const y=2*Math.sqrt(1+r-c-g);this._w=(m-f)/y,this._x=.25*y,this._y=(o+u)/y,this._z=(l+h)/y}else if(c>g){const y=2*Math.sqrt(1+c-r-g);this._w=(l-h)/y,this._x=(o+u)/y,this._y=.25*y,this._z=(f+m)/y}else{const y=2*Math.sqrt(1+g-r-c);this._w=(u-o)/y,this._x=(l+h)/y,this._y=(f+m)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,c=t._x,f=t._y,h=t._z,m=t._w;return this._x=r*m+u*c+o*h-l*f,this._y=o*m+u*f+l*c-r*h,this._z=l*m+u*h+r*f-o*c,this._w=u*m-r*c-o*f-l*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let c=u*e._w+r*e._x+o*e._y+l*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const f=1-c*c;if(f<=Number.EPSILON){const y=1-t;return this._w=y*u+t*this._w,this._x=y*r+t*this._x,this._y=y*o+t*this._y,this._z=y*l+t*this._z,this.normalize(),this}const h=Math.sqrt(f),m=Math.atan2(h,c),g=Math.sin((1-t)*m)/h,v=Math.sin(t*m)/h;return this._w=u*g+this._w*v,this._x=r*g+this._x*v,this._y=o*g+this._y*v,this._z=l*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{constructor(e=0,t=0,r=0){ee.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(b0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(b0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,c=e.z,f=e.w,h=2*(u*o-c*r),m=2*(c*t-l*o),g=2*(l*r-u*t);return this.x=t+f*h+u*g-c*m,this.y=r+f*m+c*h-l*g,this.z=o+f*g+l*m-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,c=t.y,f=t.z;return this.x=o*f-l*c,this.y=l*u-r*f,this.z=r*c-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Jd.copy(this).projectOnVector(e),this.sub(Jd)}reflect(e){return this.sub(Jd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Fn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jd=new ee,b0=new Ba;class za{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,c=l.count;u<c;u++)e.isMesh===!0?e.getVertexPosition(u,mi):mi.fromBufferAttribute(l,u),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Jl.copy(r.boundingBox)),Jl.applyMatrix4(e.matrixWorld),this.union(Jl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),eu.subVectors(this.max,ha),Zs.subVectors(e.a,ha),Qs.subVectors(e.b,ha),Js.subVectors(e.c,ha),br.subVectors(Qs,Zs),Pr.subVectors(Js,Qs),os.subVectors(Zs,Js);let t=[0,-br.z,br.y,0,-Pr.z,Pr.y,0,-os.z,os.y,br.z,0,-br.x,Pr.z,0,-Pr.x,os.z,0,-os.x,-br.y,br.x,0,-Pr.y,Pr.x,0,-os.y,os.x,0];return!ef(t,Zs,Qs,Js,eu)||(t=[1,0,0,0,1,0,0,0,1],!ef(t,Zs,Qs,Js,eu))?!1:(tu.crossVectors(br,Pr),t=[tu.x,tu.y,tu.z],ef(t,Zs,Qs,Js,eu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Xi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],mi=new ee,Jl=new za,Zs=new ee,Qs=new ee,Js=new ee,br=new ee,Pr=new ee,os=new ee,ha=new ee,eu=new ee,tu=new ee,as=new ee;function ef(n,e,t,r,o){for(let l=0,u=n.length-3;l<=u;l+=3){as.fromArray(n,l);const c=o.x*Math.abs(as.x)+o.y*Math.abs(as.y)+o.z*Math.abs(as.z),f=e.dot(as),h=t.dot(as),m=r.dot(as);if(Math.max(-Math.max(f,h,m),Math.min(f,h,m))>c)return!1}return!0}const yC=new za,pa=new ee,tf=new ee;class xp{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):yC.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);const t=pa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(pa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(tf)),this.expandByPoint(pa.copy(e.center).sub(tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qi=new ee,nf=new ee,nu=new ee,Dr=new ee,rf=new ee,iu=new ee,sf=new ee;class SC{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){nf.copy(e).add(t).multiplyScalar(.5),nu.copy(t).sub(e).normalize(),Dr.copy(this.origin).sub(nf);const l=e.distanceTo(t)*.5,u=-this.direction.dot(nu),c=Dr.dot(this.direction),f=-Dr.dot(nu),h=Dr.lengthSq(),m=Math.abs(1-u*u);let g,v,y,M;if(m>0)if(g=u*f-c,v=u*c-f,M=l*m,g>=0)if(v>=-M)if(v<=M){const E=1/m;g*=E,v*=E,y=g*(g+u*v+2*c)+v*(u*g+v+2*f)+h}else v=l,g=Math.max(0,-(u*v+c)),y=-g*g+v*(v+2*f)+h;else v=-l,g=Math.max(0,-(u*v+c)),y=-g*g+v*(v+2*f)+h;else v<=-M?(g=Math.max(0,-(-u*l+c)),v=g>0?-l:Math.min(Math.max(-l,-f),l),y=-g*g+v*(v+2*f)+h):v<=M?(g=0,v=Math.min(Math.max(-l,-f),l),y=v*(v+2*f)+h):(g=Math.max(0,-(u*l+c)),v=g>0?l:Math.min(Math.max(-l,-f),l),y=-g*g+v*(v+2*f)+h);else v=u>0?-l:l,g=Math.max(0,-(u*v+c)),y=-g*g+v*(v+2*f)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(nf).addScaledVector(nu,v),y}intersectSphere(e,t){qi.subVectors(e.center,this.origin);const r=qi.dot(this.direction),o=qi.dot(qi)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),c=r-u,f=r+u;return f<0?null:c<0?this.at(f,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,c,f;const h=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,v=this.origin;return h>=0?(r=(e.min.x-v.x)*h,o=(e.max.x-v.x)*h):(r=(e.max.x-v.x)*h,o=(e.min.x-v.x)*h),m>=0?(l=(e.min.y-v.y)*m,u=(e.max.y-v.y)*m):(l=(e.max.y-v.y)*m,u=(e.min.y-v.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),g>=0?(c=(e.min.z-v.z)*g,f=(e.max.z-v.z)*g):(c=(e.max.z-v.z)*g,f=(e.min.z-v.z)*g),r>f||c>o)||((c>r||r!==r)&&(r=c),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,r,o,l){rf.subVectors(t,e),iu.subVectors(r,e),sf.crossVectors(rf,iu);let u=this.direction.dot(sf),c;if(u>0){if(o)return null;c=1}else if(u<0)c=-1,u=-u;else return null;Dr.subVectors(this.origin,e);const f=c*this.direction.dot(iu.crossVectors(Dr,iu));if(f<0)return null;const h=c*this.direction.dot(rf.cross(Dr));if(h<0||f+h>u)return null;const m=-c*Dr.dot(sf);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(e,t,r,o,l,u,c,f,h,m,g,v,y,M,E,S){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,c,f,h,m,g,v,y,M,E,S)}set(e,t,r,o,l,u,c,f,h,m,g,v,y,M,E,S){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=o,_[1]=l,_[5]=u,_[9]=c,_[13]=f,_[2]=h,_[6]=m,_[10]=g,_[14]=v,_[3]=y,_[7]=M,_[11]=E,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/eo.setFromMatrixColumn(e,0).length(),l=1/eo.setFromMatrixColumn(e,1).length(),u=1/eo.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),c=Math.sin(r),f=Math.cos(o),h=Math.sin(o),m=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const v=u*m,y=u*g,M=c*m,E=c*g;t[0]=f*m,t[4]=-f*g,t[8]=h,t[1]=y+M*h,t[5]=v-E*h,t[9]=-c*f,t[2]=E-v*h,t[6]=M+y*h,t[10]=u*f}else if(e.order==="YXZ"){const v=f*m,y=f*g,M=h*m,E=h*g;t[0]=v+E*c,t[4]=M*c-y,t[8]=u*h,t[1]=u*g,t[5]=u*m,t[9]=-c,t[2]=y*c-M,t[6]=E+v*c,t[10]=u*f}else if(e.order==="ZXY"){const v=f*m,y=f*g,M=h*m,E=h*g;t[0]=v-E*c,t[4]=-u*g,t[8]=M+y*c,t[1]=y+M*c,t[5]=u*m,t[9]=E-v*c,t[2]=-u*h,t[6]=c,t[10]=u*f}else if(e.order==="ZYX"){const v=u*m,y=u*g,M=c*m,E=c*g;t[0]=f*m,t[4]=M*h-y,t[8]=v*h+E,t[1]=f*g,t[5]=E*h+v,t[9]=y*h-M,t[2]=-h,t[6]=c*f,t[10]=u*f}else if(e.order==="YZX"){const v=u*f,y=u*h,M=c*f,E=c*h;t[0]=f*m,t[4]=E-v*g,t[8]=M*g+y,t[1]=g,t[5]=u*m,t[9]=-c*m,t[2]=-h*m,t[6]=y*g+M,t[10]=v-E*g}else if(e.order==="XZY"){const v=u*f,y=u*h,M=c*f,E=c*h;t[0]=f*m,t[4]=-g,t[8]=h*m,t[1]=v*g+E,t[5]=u*m,t[9]=y*g-M,t[2]=M*g-y,t[6]=c*m,t[10]=E*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(MC,e,EC)}lookAt(e,t,r){const o=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Lr.crossVectors(r,Gn),Lr.lengthSq()===0&&(Math.abs(r.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Lr.crossVectors(r,Gn)),Lr.normalize(),ru.crossVectors(Gn,Lr),o[0]=Lr.x,o[4]=ru.x,o[8]=Gn.x,o[1]=Lr.y,o[5]=ru.y,o[9]=Gn.y,o[2]=Lr.z,o[6]=ru.z,o[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],c=r[4],f=r[8],h=r[12],m=r[1],g=r[5],v=r[9],y=r[13],M=r[2],E=r[6],S=r[10],_=r[14],R=r[3],b=r[7],w=r[11],k=r[15],I=o[0],U=o[4],O=o[8],D=o[12],C=o[1],V=o[5],oe=o[9],Q=o[13],fe=o[2],pe=o[6],ce=o[10],re=o[14],z=o[3],ue=o[7],se=o[11],B=o[15];return l[0]=u*I+c*C+f*fe+h*z,l[4]=u*U+c*V+f*pe+h*ue,l[8]=u*O+c*oe+f*ce+h*se,l[12]=u*D+c*Q+f*re+h*B,l[1]=m*I+g*C+v*fe+y*z,l[5]=m*U+g*V+v*pe+y*ue,l[9]=m*O+g*oe+v*ce+y*se,l[13]=m*D+g*Q+v*re+y*B,l[2]=M*I+E*C+S*fe+_*z,l[6]=M*U+E*V+S*pe+_*ue,l[10]=M*O+E*oe+S*ce+_*se,l[14]=M*D+E*Q+S*re+_*B,l[3]=R*I+b*C+w*fe+k*z,l[7]=R*U+b*V+w*pe+k*ue,l[11]=R*O+b*oe+w*ce+k*se,l[15]=R*D+b*Q+w*re+k*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],c=e[5],f=e[9],h=e[13],m=e[2],g=e[6],v=e[10],y=e[14],M=e[3],E=e[7],S=e[11],_=e[15];return M*(+l*f*g-o*h*g-l*c*v+r*h*v+o*c*y-r*f*y)+E*(+t*f*y-t*h*v+l*u*v-o*u*y+o*h*m-l*f*m)+S*(+t*h*g-t*c*y-l*u*g+r*u*y+l*c*m-r*h*m)+_*(-o*c*m-t*f*g+t*c*v+o*u*g-r*u*v+r*f*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],c=e[5],f=e[6],h=e[7],m=e[8],g=e[9],v=e[10],y=e[11],M=e[12],E=e[13],S=e[14],_=e[15],R=g*S*h-E*v*h+E*f*y-c*S*y-g*f*_+c*v*_,b=M*v*h-m*S*h-M*f*y+u*S*y+m*f*_-u*v*_,w=m*E*h-M*g*h+M*c*y-u*E*y-m*c*_+u*g*_,k=M*g*f-m*E*f-M*c*v+u*E*v+m*c*S-u*g*S,I=t*R+r*b+o*w+l*k;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/I;return e[0]=R*U,e[1]=(E*v*l-g*S*l-E*o*y+r*S*y+g*o*_-r*v*_)*U,e[2]=(c*S*l-E*f*l+E*o*h-r*S*h-c*o*_+r*f*_)*U,e[3]=(g*f*l-c*v*l-g*o*h+r*v*h+c*o*y-r*f*y)*U,e[4]=b*U,e[5]=(m*S*l-M*v*l+M*o*y-t*S*y-m*o*_+t*v*_)*U,e[6]=(M*f*l-u*S*l-M*o*h+t*S*h+u*o*_-t*f*_)*U,e[7]=(u*v*l-m*f*l+m*o*h-t*v*h-u*o*y+t*f*y)*U,e[8]=w*U,e[9]=(M*g*l-m*E*l-M*r*y+t*E*y+m*r*_-t*g*_)*U,e[10]=(u*E*l-M*c*l+M*r*h-t*E*h-u*r*_+t*c*_)*U,e[11]=(m*c*l-u*g*l-m*r*h+t*g*h+u*r*y-t*c*y)*U,e[12]=k*U,e[13]=(m*E*o-M*g*o+M*r*v-t*E*v-m*r*S+t*g*S)*U,e[14]=(M*c*o-u*E*o-M*r*f+t*E*f+u*r*S-t*c*S)*U,e[15]=(u*g*o-m*c*o+m*r*f-t*g*f-u*r*v+t*c*v)*U,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,c=e.y,f=e.z,h=l*u,m=l*c;return this.set(h*u+r,h*c-o*f,h*f+o*c,0,h*c+o*f,m*c+r,m*f-o*u,0,h*f-o*c,m*f+o*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,c=t._z,f=t._w,h=l+l,m=u+u,g=c+c,v=l*h,y=l*m,M=l*g,E=u*m,S=u*g,_=c*g,R=f*h,b=f*m,w=f*g,k=r.x,I=r.y,U=r.z;return o[0]=(1-(E+_))*k,o[1]=(y+w)*k,o[2]=(M-b)*k,o[3]=0,o[4]=(y-w)*I,o[5]=(1-(v+_))*I,o[6]=(S+R)*I,o[7]=0,o[8]=(M+b)*U,o[9]=(S-R)*U,o[10]=(1-(v+E))*U,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=eo.set(o[0],o[1],o[2]).length();const u=eo.set(o[4],o[5],o[6]).length(),c=eo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],gi.copy(this);const h=1/l,m=1/u,g=1/c;return gi.elements[0]*=h,gi.elements[1]*=h,gi.elements[2]*=h,gi.elements[4]*=m,gi.elements[5]*=m,gi.elements[6]*=m,gi.elements[8]*=g,gi.elements[9]*=g,gi.elements[10]*=g,t.setFromRotationMatrix(gi),r.x=l,r.y=u,r.z=c,this}makePerspective(e,t,r,o,l,u,c=er){const f=this.elements,h=2*l/(t-e),m=2*l/(r-o),g=(t+e)/(t-e),v=(r+o)/(r-o);let y,M;if(c===er)y=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(c===ku)y=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=h,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=m,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=M,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,o,l,u,c=er){const f=this.elements,h=1/(t-e),m=1/(r-o),g=1/(u-l),v=(t+e)*h,y=(r+o)*m;let M,E;if(c===er)M=(u+l)*g,E=-2*g;else if(c===ku)M=l*g,E=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=2*h,f[4]=0,f[8]=0,f[12]=-v,f[1]=0,f[5]=2*m,f[9]=0,f[13]=-y,f[2]=0,f[6]=0,f[10]=E,f[14]=-M,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const eo=new ee,gi=new Zt,MC=new ee(0,0,0),EC=new ee(1,1,1),Lr=new ee,ru=new ee,Gn=new ee,P0=new Zt,D0=new Ba;class or{constructor(e=0,t=0,r=0,o=or.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],c=o[8],f=o[1],h=o[5],m=o[9],g=o[2],v=o[6],y=o[10];switch(t){case"XYZ":this._y=Math.asin(Fn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-m,y),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(c,y),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-Fn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(Fn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(c,y));break;case"XZY":this._z=Math.asin(-Fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,h),this._y=Math.atan2(c,l)):(this._x=Math.atan2(-m,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return P0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return D0.setFromEuler(this),this.setFromQuaternion(D0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}or.DEFAULT_ORDER="XYZ";class fy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let TC=0;const L0=new ee,to=new Ba,Yi=new Zt,su=new ee,ma=new ee,wC=new ee,AC=new Ba,N0=new ee(1,0,0),I0=new ee(0,1,0),U0=new ee(0,0,1),F0={type:"added"},CC={type:"removed"},no={type:"childadded",child:null},of={type:"childremoved",child:null};class Xn extends Do{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:TC++}),this.uuid=ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xn.DEFAULT_UP.clone();const e=new ee,t=new or,r=new Ba,o=new ee(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Zt},normalMatrix:{value:new ht}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(N0,e)}rotateY(e){return this.rotateOnAxis(I0,e)}rotateZ(e){return this.rotateOnAxis(U0,e)}translateOnAxis(e,t){return L0.copy(e).applyQuaternion(this.quaternion),this.position.add(L0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(N0,e)}translateY(e){return this.translateOnAxis(I0,e)}translateZ(e){return this.translateOnAxis(U0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?su.copy(e):su.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(ma,su,this.up):Yi.lookAt(su,ma,this.up),this.quaternion.setFromRotationMatrix(Yi),o&&(Yi.extractRotation(o.matrixWorld),to.setFromRotationMatrix(Yi),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(F0),no.child=e,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(CC),of.child=e,this.dispatchEvent(of),of.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(F0),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,wC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,AC,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(c,f){return c[f.uuid]===void 0&&(c[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const f=c.shapes;if(Array.isArray(f))for(let h=0,m=f.length;h<m;h++){const g=f[h];l(e.shapes,g)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let f=0,h=this.material.length;f<h;f++)c.push(l(e.materials,this.material[f]));o.material=c}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){const f=this.animations[c];o.animations.push(l(e.animations,f))}}if(t){const c=u(e.geometries),f=u(e.materials),h=u(e.textures),m=u(e.images),g=u(e.shapes),v=u(e.skeletons),y=u(e.animations),M=u(e.nodes);c.length>0&&(r.geometries=c),f.length>0&&(r.materials=f),h.length>0&&(r.textures=h),m.length>0&&(r.images=m),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),y.length>0&&(r.animations=y),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(c){const f=[];for(const h in c){const m=c[h];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}Xn.DEFAULT_UP=new ee(0,1,0);Xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vi=new ee,$i=new ee,af=new ee,Ki=new ee,io=new ee,ro=new ee,O0=new ee,lf=new ee,uf=new ee,cf=new ee,df=new Yt,ff=new Yt,hf=new Yt;class _i{constructor(e=new ee,t=new ee,r=new ee){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),vi.subVectors(e,t),o.cross(vi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){vi.subVectors(o,t),$i.subVectors(r,t),af.subVectors(e,t);const u=vi.dot(vi),c=vi.dot($i),f=vi.dot(af),h=$i.dot($i),m=$i.dot(af),g=u*h-c*c;if(g===0)return l.set(0,0,0),null;const v=1/g,y=(h*f-c*m)*v,M=(u*m-c*f)*v;return l.set(1-y-M,M,y)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,r,o,l,u,c,f){return this.getBarycoord(e,t,r,o,Ki)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,Ki.x),f.addScaledVector(u,Ki.y),f.addScaledVector(c,Ki.z),f)}static getInterpolatedAttribute(e,t,r,o,l,u){return df.setScalar(0),ff.setScalar(0),hf.setScalar(0),df.fromBufferAttribute(e,t),ff.fromBufferAttribute(e,r),hf.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(df,l.x),u.addScaledVector(ff,l.y),u.addScaledVector(hf,l.z),u}static isFrontFacing(e,t,r,o){return vi.subVectors(r,t),$i.subVectors(e,t),vi.cross($i).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),vi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return _i.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return _i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,c;io.subVectors(o,r),ro.subVectors(l,r),lf.subVectors(e,r);const f=io.dot(lf),h=ro.dot(lf);if(f<=0&&h<=0)return t.copy(r);uf.subVectors(e,o);const m=io.dot(uf),g=ro.dot(uf);if(m>=0&&g<=m)return t.copy(o);const v=f*g-m*h;if(v<=0&&f>=0&&m<=0)return u=f/(f-m),t.copy(r).addScaledVector(io,u);cf.subVectors(e,l);const y=io.dot(cf),M=ro.dot(cf);if(M>=0&&y<=M)return t.copy(l);const E=y*h-f*M;if(E<=0&&h>=0&&M<=0)return c=h/(h-M),t.copy(r).addScaledVector(ro,c);const S=m*M-y*g;if(S<=0&&g-m>=0&&y-M>=0)return O0.subVectors(l,o),c=(g-m)/(g-m+(y-M)),t.copy(o).addScaledVector(O0,c);const _=1/(S+E+v);return u=E*_,c=v*_,t.copy(r).addScaledVector(io,u).addScaledVector(ro,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},ou={h:0,s:0,l:0};function pf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Nt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Et.workingColorSpace){return this.r=e,this.g=t,this.b=r,Et.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Et.workingColorSpace){if(e=cC(e,1),t=Fn(t,0,1),r=Fn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=pf(u,l,e+1/3),this.g=pf(u,l,e),this.b=pf(u,l,e-1/3)}return Et.toWorkingColorSpace(this,o),this}setStyle(e,t=si){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],c=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){const r=hy[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return Et.fromWorkingColorSpace(_n.copy(this),e),Math.round(Fn(_n.r*255,0,255))*65536+Math.round(Fn(_n.g*255,0,255))*256+Math.round(Fn(_n.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(_n.copy(this),t);const r=_n.r,o=_n.g,l=_n.b,u=Math.max(r,o,l),c=Math.min(r,o,l);let f,h;const m=(c+u)/2;if(c===u)f=0,h=0;else{const g=u-c;switch(h=m<=.5?g/(u+c):g/(2-u-c),u){case r:f=(o-l)/g+(o<l?6:0);break;case o:f=(l-r)/g+2;break;case l:f=(r-o)/g+4;break}f/=6}return e.h=f,e.s=h,e.l=m,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=si){Et.fromWorkingColorSpace(_n.copy(this),e);const t=_n.r,r=_n.g,o=_n.b;return e!==si?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+t,Nr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Nr),e.getHSL(ou);const r=Kd(Nr.h,ou.h,t),o=Kd(Nr.s,ou.s,t),l=Kd(Nr.l,ou.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Nt;Nt.NAMES=hy;let RC=0;class Yu extends Do{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:RC++}),this.uuid=ka(),this.name="",this.blending=go,this.side=Hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vf,this.blendDst=Hf,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==go&&(r.blending=this.blending),this.side!==Hr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Vf&&(r.blendSrc=this.blendSrc),this.blendDst!==Hf&&(r.blendDst=this.blendDst),this.blendEquation!==gs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==y0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(r.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const c in l){const f=l[c];delete f.metadata,u.push(f)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class py extends Yu{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.combine=K_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kt=new ee,au=new Rt;class Ni{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=S0,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)au.fromBufferAttribute(this,t),au.applyMatrix3(e),this.setXY(t,au.x,au.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=fa(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Un(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fa(t,this.array)),t}setX(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fa(t,this.array)),t}setY(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fa(t,this.array)),t}setW(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),r=Un(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),r=Un(r,this.array),o=Un(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),r=Un(r,this.array),o=Un(o,this.array),l=Un(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==S0&&(e.usage=this.usage),e}}class my extends Ni{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class gy extends Ni{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Ii extends Ni{constructor(e,t,r){super(new Float32Array(e),t,r)}}let bC=0;const ii=new Zt,mf=new Xn,so=new ee,Wn=new za,ga=new za,ln=new ee;class Wr extends Do{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bC++}),this.uuid=ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uy(e)?gy:my)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ht().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,r){return ii.makeTranslation(e,t,r),this.applyMatrix4(ii),this}scale(e,t,r){return ii.makeScale(e,t,r),this.applyMatrix4(ii),this}lookAt(e){return mf.lookAt(e),mf.updateMatrix(),this.applyMatrix4(mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ii(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new za);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Wn.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xp);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){const r=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const c=t[l];ga.setFromBufferAttribute(c),this.morphTargetsRelative?(ln.addVectors(Wn.min,ga.min),Wn.expandByPoint(ln),ln.addVectors(Wn.max,ga.max),Wn.expandByPoint(ln)):(Wn.expandByPoint(ga.min),Wn.expandByPoint(ga.max))}Wn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)ln.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(ln));if(t)for(let l=0,u=t.length;l<u;l++){const c=t[l],f=this.morphTargetsRelative;for(let h=0,m=c.count;h<m;h++)ln.fromBufferAttribute(c,h),f&&(so.fromBufferAttribute(e,h),ln.add(so)),o=Math.max(o,r.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ni(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),c=[],f=[];for(let O=0;O<r.count;O++)c[O]=new ee,f[O]=new ee;const h=new ee,m=new ee,g=new ee,v=new Rt,y=new Rt,M=new Rt,E=new ee,S=new ee;function _(O,D,C){h.fromBufferAttribute(r,O),m.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),v.fromBufferAttribute(l,O),y.fromBufferAttribute(l,D),M.fromBufferAttribute(l,C),m.sub(h),g.sub(h),y.sub(v),M.sub(v);const V=1/(y.x*M.y-M.x*y.y);isFinite(V)&&(E.copy(m).multiplyScalar(M.y).addScaledVector(g,-y.y).multiplyScalar(V),S.copy(g).multiplyScalar(y.x).addScaledVector(m,-M.x).multiplyScalar(V),c[O].add(E),c[D].add(E),c[C].add(E),f[O].add(S),f[D].add(S),f[C].add(S))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let O=0,D=R.length;O<D;++O){const C=R[O],V=C.start,oe=C.count;for(let Q=V,fe=V+oe;Q<fe;Q+=3)_(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const b=new ee,w=new ee,k=new ee,I=new ee;function U(O){k.fromBufferAttribute(o,O),I.copy(k);const D=c[O];b.copy(D),b.sub(k.multiplyScalar(k.dot(D))).normalize(),w.crossVectors(I,D);const V=w.dot(f[O])<0?-1:1;u.setXYZW(O,b.x,b.y,b.z,V)}for(let O=0,D=R.length;O<D;++O){const C=R[O],V=C.start,oe=C.count;for(let Q=V,fe=V+oe;Q<fe;Q+=3)U(e.getX(Q+0)),U(e.getX(Q+1)),U(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ni(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,y=r.count;v<y;v++)r.setXYZ(v,0,0,0);const o=new ee,l=new ee,u=new ee,c=new ee,f=new ee,h=new ee,m=new ee,g=new ee;if(e)for(let v=0,y=e.count;v<y;v+=3){const M=e.getX(v+0),E=e.getX(v+1),S=e.getX(v+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,E),u.fromBufferAttribute(t,S),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),c.fromBufferAttribute(r,M),f.fromBufferAttribute(r,E),h.fromBufferAttribute(r,S),c.add(m),f.add(m),h.add(m),r.setXYZ(M,c.x,c.y,c.z),r.setXYZ(E,f.x,f.y,f.z),r.setXYZ(S,h.x,h.y,h.z)}else for(let v=0,y=t.count;v<y;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),r.setXYZ(v+0,m.x,m.y,m.z),r.setXYZ(v+1,m.x,m.y,m.z),r.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(c,f){const h=c.array,m=c.itemSize,g=c.normalized,v=new h.constructor(f.length*m);let y=0,M=0;for(let E=0,S=f.length;E<S;E++){c.isInterleavedBufferAttribute?y=f[E]*c.data.stride+c.offset:y=f[E]*m;for(let _=0;_<m;_++)v[M++]=h[y++]}return new Ni(v,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wr,r=this.index.array,o=this.attributes;for(const c in o){const f=o[c],h=e(f,r);t.setAttribute(c,h)}const l=this.morphAttributes;for(const c in l){const f=[],h=l[c];for(let m=0,g=h.length;m<g;m++){const v=h[m],y=e(v,r);f.push(y)}t.morphAttributes[c]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let c=0,f=u.length;c<f;c++){const h=u[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const h in f)f[h]!==void 0&&(e[h]=f[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const h=r[f];e.data.attributes[f]=h.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const h=this.morphAttributes[f],m=[];for(let g=0,v=h.length;g<v;g++){const y=h[g];m.push(y.toJSON(e.data))}m.length>0&&(o[f]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const h in o){const m=o[h];this.setAttribute(h,m.clone(t))}const l=e.morphAttributes;for(const h in l){const m=[],g=l[h];for(let v=0,y=g.length;v<y;v++)m.push(g[v].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,m=u.length;h<m;h++){const g=u[h];this.addGroup(g.start,g.count,g.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const k0=new Zt,ls=new SC,lu=new xp,B0=new ee,uu=new ee,cu=new ee,du=new ee,gf=new ee,fu=new ee,z0=new ee,hu=new ee;class Pi extends Xn{constructor(e=new Wr,t=new py){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const c=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const c=this.morphTargetInfluences;if(l&&c){fu.set(0,0,0);for(let f=0,h=l.length;f<h;f++){const m=c[f],g=l[f];m!==0&&(gf.fromBufferAttribute(g,e),u?fu.addScaledVector(gf,m):fu.addScaledVector(gf.sub(t),m))}t.add(fu)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),lu.copy(r.boundingSphere),lu.applyMatrix4(l),ls.copy(e.ray).recast(e.near),!(lu.containsPoint(ls.origin)===!1&&(ls.intersectSphere(lu,B0)===null||ls.origin.distanceToSquared(B0)>(e.far-e.near)**2))&&(k0.copy(l).invert(),ls.copy(e.ray).applyMatrix4(k0),!(r.boundingBox!==null&&ls.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,c=l.index,f=l.attributes.position,h=l.attributes.uv,m=l.attributes.uv1,g=l.attributes.normal,v=l.groups,y=l.drawRange;if(c!==null)if(Array.isArray(u))for(let M=0,E=v.length;M<E;M++){const S=v[M],_=u[S.materialIndex],R=Math.max(S.start,y.start),b=Math.min(c.count,Math.min(S.start+S.count,y.start+y.count));for(let w=R,k=b;w<k;w+=3){const I=c.getX(w),U=c.getX(w+1),O=c.getX(w+2);o=pu(this,_,e,r,h,m,g,I,U,O),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),E=Math.min(c.count,y.start+y.count);for(let S=M,_=E;S<_;S+=3){const R=c.getX(S),b=c.getX(S+1),w=c.getX(S+2);o=pu(this,u,e,r,h,m,g,R,b,w),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(u))for(let M=0,E=v.length;M<E;M++){const S=v[M],_=u[S.materialIndex],R=Math.max(S.start,y.start),b=Math.min(f.count,Math.min(S.start+S.count,y.start+y.count));for(let w=R,k=b;w<k;w+=3){const I=w,U=w+1,O=w+2;o=pu(this,_,e,r,h,m,g,I,U,O),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),E=Math.min(f.count,y.start+y.count);for(let S=M,_=E;S<_;S+=3){const R=S,b=S+1,w=S+2;o=pu(this,u,e,r,h,m,g,R,b,w),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function PC(n,e,t,r,o,l,u,c){let f;if(e.side===On?f=r.intersectTriangle(u,l,o,!0,c):f=r.intersectTriangle(o,l,u,e.side===Hr,c),f===null)return null;hu.copy(c),hu.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(hu);return h<t.near||h>t.far?null:{distance:h,point:hu.clone(),object:n}}function pu(n,e,t,r,o,l,u,c,f,h){n.getVertexPosition(c,uu),n.getVertexPosition(f,cu),n.getVertexPosition(h,du);const m=PC(n,e,t,r,uu,cu,du,z0);if(m){const g=new ee;_i.getBarycoord(z0,uu,cu,du,g),o&&(m.uv=_i.getInterpolatedAttribute(o,c,f,h,g,new Rt)),l&&(m.uv1=_i.getInterpolatedAttribute(l,c,f,h,g,new Rt)),u&&(m.normal=_i.getInterpolatedAttribute(u,c,f,h,g,new ee),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const v={a:c,b:f,c:h,normal:new ee,materialIndex:0};_i.getNormal(uu,cu,du,v.normal),m.face=v,m.barycoord=g}return m}class Va extends Wr{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const c=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const f=[],h=[],m=[],g=[];let v=0,y=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new Ii(h,3)),this.setAttribute("normal",new Ii(m,3)),this.setAttribute("uv",new Ii(g,2));function M(E,S,_,R,b,w,k,I,U,O,D){const C=w/U,V=k/O,oe=w/2,Q=k/2,fe=I/2,pe=U+1,ce=O+1;let re=0,z=0;const ue=new ee;for(let se=0;se<ce;se++){const B=se*V-Q;for(let ie=0;ie<pe;ie++){const Ie=ie*C-oe;ue[E]=Ie*R,ue[S]=B*b,ue[_]=fe,h.push(ue.x,ue.y,ue.z),ue[E]=0,ue[S]=0,ue[_]=I>0?1:-1,m.push(ue.x,ue.y,ue.z),g.push(ie/U),g.push(1-se/O),re+=1}}for(let se=0;se<O;se++)for(let B=0;B<U;B++){const ie=v+B+pe*se,Ie=v+B+pe*(se+1),Z=v+(B+1)+pe*(se+1),de=v+(B+1)+pe*se;f.push(ie,Ie,de),f.push(Ie,Z,de),z+=6}c.addGroup(y,z,D),y+=z,v+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Co(n){const e={};for(const t in n){e[t]={};for(const r in n[t]){const o=n[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function An(n){const e={};for(let t=0;t<n.length;t++){const r=Co(n[t]);for(const o in r)e[o]=r[o]}return e}function DC(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const LC={clone:Co,merge:An};var NC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ar extends Yu{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NC,this.fragmentShader=IC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Co(e.uniforms),this.uniformsGroups=DC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class xy extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=er}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ir=new ee,V0=new Rt,H0=new Rt;class oi extends xy{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ah*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($d*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ah*2*Math.atan(Math.tan($d*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,V0,H0),t.subVectors(H0,V0)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($d*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,h=u.fullHeight;l+=u.offsetX*o/f,t-=u.offsetY*r/h,o*=u.width/f,r*=u.height/h}const c=this.filmOffset;c!==0&&(l+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const oo=-90,ao=1;class UC extends Xn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new oi(oo,ao,e,t);o.layers=this.layers,this.add(o);const l=new oi(oo,ao,e,t);l.layers=this.layers,this.add(l);const u=new oi(oo,ao,e,t);u.layers=this.layers,this.add(u);const c=new oi(oo,ao,e,t);c.layers=this.layers,this.add(c);const f=new oi(oo,ao,e,t);f.layers=this.layers,this.add(f);const h=new oi(oo,ao,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,c,f]=t;for(const h of t)this.remove(h);if(e===er)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===ku)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,c,f,h,m]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,c),e.setRenderTarget(r,3,o),e.render(t,f),e.setRenderTarget(r,4,o),e.render(t,h),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(g,v,y),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class _y extends kn{constructor(e,t,r,o,l,u,c,f,h,m){e=e!==void 0?e:[],t=t!==void 0?t:Eo,super(e,t,r,o,l,u,c,f,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class FC extends Es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new _y(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Va(5,5,5),l=new ar({name:"CubemapFromEquirect",uniforms:Co(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:On,blending:kr});l.uniforms.tEquirect.value=t;const u=new Pi(o,l),c=t.minFilter;return t.minFilter===ys&&(t.minFilter=bi),new UC(1,10,this).update(e,u),t.minFilter=c,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const vf=new ee,OC=new ee,kC=new ht;class ps{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=vf.subVectors(r,t).cross(OC.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(vf),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||kC.getNormalMatrix(e),o=this.coplanarPoint(vf).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const us=new xp,mu=new ee;class yy{constructor(e=new ps,t=new ps,r=new ps,o=new ps,l=new ps,u=new ps){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(r),c[3].copy(o),c[4].copy(l),c[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=er){const r=this.planes,o=e.elements,l=o[0],u=o[1],c=o[2],f=o[3],h=o[4],m=o[5],g=o[6],v=o[7],y=o[8],M=o[9],E=o[10],S=o[11],_=o[12],R=o[13],b=o[14],w=o[15];if(r[0].setComponents(f-l,v-h,S-y,w-_).normalize(),r[1].setComponents(f+l,v+h,S+y,w+_).normalize(),r[2].setComponents(f+u,v+m,S+M,w+R).normalize(),r[3].setComponents(f-u,v-m,S-M,w-R).normalize(),r[4].setComponents(f-c,v-g,S-E,w-b).normalize(),t===er)r[5].setComponents(f+c,v+g,S+E,w+b).normalize();else if(t===ku)r[5].setComponents(c,g,E,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(mu.x=o.normal.x>0?e.max.x:e.min.x,mu.y=o.normal.y>0?e.max.y:e.min.y,mu.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(mu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Sy(){let n=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){n=l}}}function BC(n){const e=new WeakMap;function t(c,f){const h=c.array,m=c.usage,g=h.byteLength,v=n.createBuffer();n.bindBuffer(f,v),n.bufferData(f,h,m),c.onUploadCallback();let y;if(h instanceof Float32Array)y=n.FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?y=n.HALF_FLOAT:y=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=n.SHORT;else if(h instanceof Uint32Array)y=n.UNSIGNED_INT;else if(h instanceof Int32Array)y=n.INT;else if(h instanceof Int8Array)y=n.BYTE;else if(h instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:g}}function r(c,f,h){const m=f.array,g=f.updateRanges;if(n.bindBuffer(h,c),g.length===0)n.bufferSubData(h,0,m);else{g.sort((y,M)=>y.start-M.start);let v=0;for(let y=1;y<g.length;y++){const M=g[v],E=g[y];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++v,g[v]=E)}g.length=v+1;for(let y=0,M=g.length;y<M;y++){const E=g[y];n.bufferSubData(h,E.start*m.BYTES_PER_ELEMENT,m,E.start,E.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function l(c){c.isInterleavedBufferAttribute&&(c=c.data);const f=e.get(c);f&&(n.deleteBuffer(f.buffer),e.delete(c))}function u(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const m=e.get(c);(!m||m.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,f));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,f),h.version=c.version}}return{get:o,remove:l,update:u}}class $u extends Wr{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,c=Math.floor(r),f=Math.floor(o),h=c+1,m=f+1,g=e/c,v=t/f,y=[],M=[],E=[],S=[];for(let _=0;_<m;_++){const R=_*v-u;for(let b=0;b<h;b++){const w=b*g-l;M.push(w,-R,0),E.push(0,0,1),S.push(b/c),S.push(1-_/f)}}for(let _=0;_<f;_++)for(let R=0;R<c;R++){const b=R+h*_,w=R+h*(_+1),k=R+1+h*(_+1),I=R+1+h*_;y.push(b,w,I),y.push(w,k,I)}this.setIndex(y),this.setAttribute("position",new Ii(M,3)),this.setAttribute("normal",new Ii(E,3)),this.setAttribute("uv",new Ii(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $u(e.width,e.height,e.widthSegments,e.heightSegments)}}var zC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,VC=`#ifdef USE_ALPHAHASH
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
#endif`,HC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,GC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,WC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,XC=`#ifdef USE_AOMAP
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
#endif`,qC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YC=`#ifdef USE_BATCHING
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
#endif`,$C=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,JC=`#ifdef USE_IRIDESCENCE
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
#endif`,eR=`#ifdef USE_BUMPMAP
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
#endif`,tR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sR=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,oR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,aR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lR=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uR=`#define PI 3.141592653589793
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
} // validated`,cR=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dR=`vec3 transformedNormal = objectNormal;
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
#endif`,fR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gR="gl_FragColor = linearToOutputTexel( gl_FragColor );",vR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xR=`#ifdef USE_ENVMAP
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
#endif`,_R=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yR=`#ifdef USE_ENVMAP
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
#endif`,SR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MR=`#ifdef USE_ENVMAP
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
#endif`,ER=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,AR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CR=`#ifdef USE_GRADIENTMAP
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
}`,RR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,DR=`uniform bool receiveShadow;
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
#endif`,LR=`#ifdef USE_ENVMAP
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
#endif`,NR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,IR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,UR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,FR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,OR=`PhysicalMaterial material;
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
#endif`,kR=`struct PhysicalMaterial {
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
}`,BR=`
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
#endif`,zR=`#if defined( RE_IndirectDiffuse )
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
#endif`,VR=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HR=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,GR=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WR=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jR=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,XR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$R=`#if defined( USE_POINTS_UV )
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
#endif`,KR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,QR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,JR=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tb=`#ifdef USE_MORPHTARGETS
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
#endif`,nb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ib=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ab=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lb=`#ifdef USE_NORMALMAP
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
#endif`,ub=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,db=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tb=`float getShadowMask() {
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
}`,wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Cb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rb=`#ifdef USE_SKINNING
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
#endif`,bb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Db=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nb=`#ifdef USE_TRANSMISSION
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
#endif`,Ib=`#ifdef USE_TRANSMISSION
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zb=`uniform sampler2D t2D;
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
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`#include <common>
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
}`,Xb=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qb=`#define DISTANCE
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
}`,Yb=`#define DISTANCE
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
}`,$b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zb=`uniform float scale;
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
}`,Qb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,eP=`uniform vec3 diffuse;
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
}`,tP=`#define LAMBERT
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
}`,nP=`#define LAMBERT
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
}`,iP=`#define MATCAP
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
}`,rP=`#define MATCAP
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
}`,sP=`#define NORMAL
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
}`,oP=`#define NORMAL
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
}`,aP=`#define PHONG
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
}`,lP=`#define PHONG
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
}`,uP=`#define STANDARD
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
}`,cP=`#define STANDARD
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
}`,dP=`#define TOON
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
}`,fP=`#define TOON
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
}`,hP=`uniform float size;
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
}`,pP=`uniform vec3 diffuse;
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
}`,mP=`#include <common>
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
}`,gP=`uniform vec3 color;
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
}`,vP=`uniform float rotation;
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
}`,xP=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:zC,alphahash_pars_fragment:VC,alphamap_fragment:HC,alphamap_pars_fragment:GC,alphatest_fragment:WC,alphatest_pars_fragment:jC,aomap_fragment:XC,aomap_pars_fragment:qC,batching_pars_vertex:YC,batching_vertex:$C,begin_vertex:KC,beginnormal_vertex:ZC,bsdfs:QC,iridescence_fragment:JC,bumpmap_pars_fragment:eR,clipping_planes_fragment:tR,clipping_planes_pars_fragment:nR,clipping_planes_pars_vertex:iR,clipping_planes_vertex:rR,color_fragment:sR,color_pars_fragment:oR,color_pars_vertex:aR,color_vertex:lR,common:uR,cube_uv_reflection_fragment:cR,defaultnormal_vertex:dR,displacementmap_pars_vertex:fR,displacementmap_vertex:hR,emissivemap_fragment:pR,emissivemap_pars_fragment:mR,colorspace_fragment:gR,colorspace_pars_fragment:vR,envmap_fragment:xR,envmap_common_pars_fragment:_R,envmap_pars_fragment:yR,envmap_pars_vertex:SR,envmap_physical_pars_fragment:LR,envmap_vertex:MR,fog_vertex:ER,fog_pars_vertex:TR,fog_fragment:wR,fog_pars_fragment:AR,gradientmap_pars_fragment:CR,lightmap_pars_fragment:RR,lights_lambert_fragment:bR,lights_lambert_pars_fragment:PR,lights_pars_begin:DR,lights_toon_fragment:NR,lights_toon_pars_fragment:IR,lights_phong_fragment:UR,lights_phong_pars_fragment:FR,lights_physical_fragment:OR,lights_physical_pars_fragment:kR,lights_fragment_begin:BR,lights_fragment_maps:zR,lights_fragment_end:VR,logdepthbuf_fragment:HR,logdepthbuf_pars_fragment:GR,logdepthbuf_pars_vertex:WR,logdepthbuf_vertex:jR,map_fragment:XR,map_pars_fragment:qR,map_particle_fragment:YR,map_particle_pars_fragment:$R,metalnessmap_fragment:KR,metalnessmap_pars_fragment:ZR,morphinstance_vertex:QR,morphcolor_vertex:JR,morphnormal_vertex:eb,morphtarget_pars_vertex:tb,morphtarget_vertex:nb,normal_fragment_begin:ib,normal_fragment_maps:rb,normal_pars_fragment:sb,normal_pars_vertex:ob,normal_vertex:ab,normalmap_pars_fragment:lb,clearcoat_normal_fragment_begin:ub,clearcoat_normal_fragment_maps:cb,clearcoat_pars_fragment:db,iridescence_pars_fragment:fb,opaque_fragment:hb,packing:pb,premultiplied_alpha_fragment:mb,project_vertex:gb,dithering_fragment:vb,dithering_pars_fragment:xb,roughnessmap_fragment:_b,roughnessmap_pars_fragment:yb,shadowmap_pars_fragment:Sb,shadowmap_pars_vertex:Mb,shadowmap_vertex:Eb,shadowmask_pars_fragment:Tb,skinbase_vertex:wb,skinning_pars_vertex:Ab,skinning_vertex:Cb,skinnormal_vertex:Rb,specularmap_fragment:bb,specularmap_pars_fragment:Pb,tonemapping_fragment:Db,tonemapping_pars_fragment:Lb,transmission_fragment:Nb,transmission_pars_fragment:Ib,uv_pars_fragment:Ub,uv_pars_vertex:Fb,uv_vertex:Ob,worldpos_vertex:kb,background_vert:Bb,background_frag:zb,backgroundCube_vert:Vb,backgroundCube_frag:Hb,cube_vert:Gb,cube_frag:Wb,depth_vert:jb,depth_frag:Xb,distanceRGBA_vert:qb,distanceRGBA_frag:Yb,equirect_vert:$b,equirect_frag:Kb,linedashed_vert:Zb,linedashed_frag:Qb,meshbasic_vert:Jb,meshbasic_frag:eP,meshlambert_vert:tP,meshlambert_frag:nP,meshmatcap_vert:iP,meshmatcap_frag:rP,meshnormal_vert:sP,meshnormal_frag:oP,meshphong_vert:aP,meshphong_frag:lP,meshphysical_vert:uP,meshphysical_frag:cP,meshtoon_vert:dP,meshtoon_frag:fP,points_vert:hP,points_frag:pP,shadow_vert:mP,shadow_frag:gP,sprite_vert:vP,sprite_frag:xP},De={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ri={basic:{uniforms:An([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:An([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Nt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:An([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:An([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:An([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Nt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:An([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:An([De.points,De.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:An([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:An([De.common,De.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:An([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:An([De.sprite,De.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:An([De.common,De.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:An([De.lights,De.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ri.physical={uniforms:An([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const gu={r:0,b:0,g:0},cs=new or,_P=new Zt;function yP(n,e,t,r,o,l,u){const c=new Nt(0);let f=l===!0?0:1,h,m,g=null,v=0,y=null;function M(R){let b=R.isScene===!0?R.background:null;return b&&b.isTexture&&(b=(R.backgroundBlurriness>0?t:e).get(b)),b}function E(R){let b=!1;const w=M(R);w===null?_(c,f):w&&w.isColor&&(_(w,1),b=!0);const k=n.xr.getEnvironmentBlendMode();k==="additive"?r.buffers.color.setClear(0,0,0,1,u):k==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(n.autoClear||b)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(R,b){const w=M(b);w&&(w.isCubeTexture||w.mapping===Xu)?(m===void 0&&(m=new Pi(new Va(1,1,1),new ar({name:"BackgroundCubeMaterial",uniforms:Co(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(k,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),cs.copy(b.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(_P.makeRotationFromEuler(cs)),m.material.toneMapped=Et.getTransfer(w.colorSpace)!==Lt,(g!==w||v!==w.version||y!==n.toneMapping)&&(m.material.needsUpdate=!0,g=w,v=w.version,y=n.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new Pi(new $u(2,2),new ar({name:"BackgroundMaterial",uniforms:Co(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=Et.getTransfer(w.colorSpace)!==Lt,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(g!==w||v!==w.version||y!==n.toneMapping)&&(h.material.needsUpdate=!0,g=w,v=w.version,y=n.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function _(R,b){R.getRGB(gu,vy(n)),r.buffers.color.setClear(gu.r,gu.g,gu.b,b,u)}return{getClearColor:function(){return c},setClearColor:function(R,b=1){c.set(R),f=b,_(c,f)},getClearAlpha:function(){return f},setClearAlpha:function(R){f=R,_(c,f)},render:E,addToRenderList:S}}function SP(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,u=!1;function c(C,V,oe,Q,fe){let pe=!1;const ce=g(Q,oe,V);l!==ce&&(l=ce,h(l.object)),pe=y(C,Q,oe,fe),pe&&M(C,Q,oe,fe),fe!==null&&e.update(fe,n.ELEMENT_ARRAY_BUFFER),(pe||u)&&(u=!1,w(C,V,oe,Q),fe!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function f(){return n.createVertexArray()}function h(C){return n.bindVertexArray(C)}function m(C){return n.deleteVertexArray(C)}function g(C,V,oe){const Q=oe.wireframe===!0;let fe=r[C.id];fe===void 0&&(fe={},r[C.id]=fe);let pe=fe[V.id];pe===void 0&&(pe={},fe[V.id]=pe);let ce=pe[Q];return ce===void 0&&(ce=v(f()),pe[Q]=ce),ce}function v(C){const V=[],oe=[],Q=[];for(let fe=0;fe<t;fe++)V[fe]=0,oe[fe]=0,Q[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:oe,attributeDivisors:Q,object:C,attributes:{},index:null}}function y(C,V,oe,Q){const fe=l.attributes,pe=V.attributes;let ce=0;const re=oe.getAttributes();for(const z in re)if(re[z].location>=0){const se=fe[z];let B=pe[z];if(B===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(B=C.instanceColor)),se===void 0||se.attribute!==B||B&&se.data!==B.data)return!0;ce++}return l.attributesNum!==ce||l.index!==Q}function M(C,V,oe,Q){const fe={},pe=V.attributes;let ce=0;const re=oe.getAttributes();for(const z in re)if(re[z].location>=0){let se=pe[z];se===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(se=C.instanceColor));const B={};B.attribute=se,se&&se.data&&(B.data=se.data),fe[z]=B,ce++}l.attributes=fe,l.attributesNum=ce,l.index=Q}function E(){const C=l.newAttributes;for(let V=0,oe=C.length;V<oe;V++)C[V]=0}function S(C){_(C,0)}function _(C,V){const oe=l.newAttributes,Q=l.enabledAttributes,fe=l.attributeDivisors;oe[C]=1,Q[C]===0&&(n.enableVertexAttribArray(C),Q[C]=1),fe[C]!==V&&(n.vertexAttribDivisor(C,V),fe[C]=V)}function R(){const C=l.newAttributes,V=l.enabledAttributes;for(let oe=0,Q=V.length;oe<Q;oe++)V[oe]!==C[oe]&&(n.disableVertexAttribArray(oe),V[oe]=0)}function b(C,V,oe,Q,fe,pe,ce){ce===!0?n.vertexAttribIPointer(C,V,oe,fe,pe):n.vertexAttribPointer(C,V,oe,Q,fe,pe)}function w(C,V,oe,Q){E();const fe=Q.attributes,pe=oe.getAttributes(),ce=V.defaultAttributeValues;for(const re in pe){const z=pe[re];if(z.location>=0){let ue=fe[re];if(ue===void 0&&(re==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),re==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),ue!==void 0){const se=ue.normalized,B=ue.itemSize,ie=e.get(ue);if(ie===void 0)continue;const Ie=ie.buffer,Z=ie.type,de=ie.bytesPerElement,Ee=Z===n.INT||Z===n.UNSIGNED_INT||ue.gpuType===fp;if(ue.isInterleavedBufferAttribute){const Se=ue.data,Re=Se.stride,Fe=ue.offset;if(Se.isInstancedInterleavedBuffer){for(let Qe=0;Qe<z.locationSize;Qe++)_(z.location+Qe,Se.meshPerAttribute);C.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Qe=0;Qe<z.locationSize;Qe++)S(z.location+Qe);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let Qe=0;Qe<z.locationSize;Qe++)b(z.location+Qe,B/z.locationSize,Z,se,Re*de,(Fe+B/z.locationSize*Qe)*de,Ee)}else{if(ue.isInstancedBufferAttribute){for(let Se=0;Se<z.locationSize;Se++)_(z.location+Se,ue.meshPerAttribute);C.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Se=0;Se<z.locationSize;Se++)S(z.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let Se=0;Se<z.locationSize;Se++)b(z.location+Se,B/z.locationSize,Z,se,B*de,B/z.locationSize*Se*de,Ee)}}else if(ce!==void 0){const se=ce[re];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(z.location,se);break;case 3:n.vertexAttrib3fv(z.location,se);break;case 4:n.vertexAttrib4fv(z.location,se);break;default:n.vertexAttrib1fv(z.location,se)}}}}R()}function k(){O();for(const C in r){const V=r[C];for(const oe in V){const Q=V[oe];for(const fe in Q)m(Q[fe].object),delete Q[fe];delete V[oe]}delete r[C]}}function I(C){if(r[C.id]===void 0)return;const V=r[C.id];for(const oe in V){const Q=V[oe];for(const fe in Q)m(Q[fe].object),delete Q[fe];delete V[oe]}delete r[C.id]}function U(C){for(const V in r){const oe=r[V];if(oe[C.id]===void 0)continue;const Q=oe[C.id];for(const fe in Q)m(Q[fe].object),delete Q[fe];delete oe[C.id]}}function O(){D(),u=!0,l!==o&&(l=o,h(l.object))}function D(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:c,reset:O,resetDefaultState:D,dispose:k,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:E,enableAttribute:S,disableUnusedAttributes:R}}function MP(n,e,t){let r;function o(h){r=h}function l(h,m){n.drawArrays(r,h,m),t.update(m,r,1)}function u(h,m,g){g!==0&&(n.drawArraysInstanced(r,h,m,g),t.update(m,r,g))}function c(h,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,m,0,g);let y=0;for(let M=0;M<g;M++)y+=m[M];t.update(y,r,1)}function f(h,m,g,v){if(g===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let M=0;M<h.length;M++)u(h[M],m[M],v[M]);else{y.multiDrawArraysInstancedWEBGL(r,h,0,m,0,v,0,g);let M=0;for(let E=0;E<g;E++)M+=m[E]*v[E];t.update(M,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function EP(n,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(U){return!(U!==yi&&r.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(U){const O=U===Oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==sr&&r.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Ji&&!O)}function f(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=f(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),S=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),k=M>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:y,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:R,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:k,maxSamples:I}}function TP(n){const e=this;let t=null,r=0,o=!1,l=!1;const u=new ps,c=new ht,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const y=g.length!==0||v||r!==0||o;return o=v,r=g.length,y},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,v){t=m(g,v,0)},this.setState=function(g,v,y){const M=g.clippingPlanes,E=g.clipIntersection,S=g.clipShadows,_=n.get(g);if(!o||M===null||M.length===0||l&&!S)l?m(null):h();else{const R=l?0:r,b=R*4;let w=_.clippingState||null;f.value=w,w=m(M,v,b,y);for(let k=0;k!==b;++k)w[k]=t[k];_.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=R}};function h(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(g,v,y,M){const E=g!==null?g.length:0;let S=null;if(E!==0){if(S=f.value,M!==!0||S===null){const _=y+E*4,R=v.matrixWorldInverse;c.getNormalMatrix(R),(S===null||S.length<_)&&(S=new Float32Array(_));for(let b=0,w=y;b!==E;++b,w+=4)u.copy(g[b]).applyMatrix4(R,c),u.normal.toArray(S,w),S[w+3]=u.constant}f.value=S,f.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function wP(n){let e=new WeakMap;function t(u,c){return c===Kf?u.mapping=Eo:c===Zf&&(u.mapping=To),u}function r(u){if(u&&u.isTexture){const c=u.mapping;if(c===Kf||c===Zf)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const h=new FC(f.height);return h.fromEquirectangularTexture(n,u),e.set(u,h),u.addEventListener("dispose",o),t(h.texture,u.mapping)}else return null}}return u}function o(u){const c=u.target;c.removeEventListener("dispose",o);const f=e.get(c);f!==void 0&&(e.delete(c),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class AP extends xy{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,c=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,u=l+h*this.view.width,c-=m*this.view.offsetY,f=c-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,c,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const mo=4,G0=[.125,.215,.35,.446,.526,.582],vs=20,xf=new AP,W0=new Nt;let _f=null,yf=0,Sf=0,Mf=!1;const ms=(1+Math.sqrt(5))/2,lo=1/ms,j0=[new ee(-ms,lo,0),new ee(ms,lo,0),new ee(-lo,0,ms),new ee(lo,0,ms),new ee(0,ms,-lo),new ee(0,ms,lo),new ee(-1,1,-1),new ee(1,1,-1),new ee(-1,1,1),new ee(1,1,1)];class X0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){_f=this._renderer.getRenderTarget(),yf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),Mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_f,yf,Sf),this._renderer.xr.enabled=Mf,e.scissorTest=!1,vu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Eo||e.mapping===To?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_f=this._renderer.getRenderTarget(),yf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),Mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:Oa,format:yi,colorSpace:Po,depthBuffer:!1},o=q0(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=q0(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=CP(l)),this._blurMaterial=RP(l,e,t)}return o}_compileMaterial(e){const t=new Pi(this._lodPlanes[0],e);this._renderer.compile(t,xf)}_sceneToCubeUV(e,t,r,o){const c=new oi(90,1,t,r),f=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,v=m.toneMapping;m.getClearColor(W0),m.toneMapping=Br,m.autoClear=!1;const y=new py({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),M=new Pi(new Va,y);let E=!1;const S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,E=!0):(y.color.copy(W0),E=!0);for(let _=0;_<6;_++){const R=_%3;R===0?(c.up.set(0,f[_],0),c.lookAt(h[_],0,0)):R===1?(c.up.set(0,0,f[_]),c.lookAt(0,h[_],0)):(c.up.set(0,f[_],0),c.lookAt(0,0,h[_]));const b=this._cubeSize;vu(o,R*b,_>2?b:0,b,b),m.setRenderTarget(o),E&&m.render(M,c),m.render(e,c)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=v,m.autoClear=g,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Eo||e.mapping===To;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=$0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Y0());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new Pi(this._lodPlanes[0],l),c=l.uniforms;c.envMap.value=e;const f=this._cubeSize;vu(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,xf)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),c=j0[(o-l-1)%j0.length];this._blur(e,l-1,l,u,c)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,c){const f=this._renderer,h=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new Pi(this._lodPlanes[o],h),v=h.uniforms,y=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*vs-1),E=l/M,S=isFinite(l)?1+Math.floor(m*E):vs;S>vs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${vs}`);const _=[];let R=0;for(let U=0;U<vs;++U){const O=U/E,D=Math.exp(-O*O/2);_.push(D),U===0?R+=D:U<S&&(R+=2*D)}for(let U=0;U<_.length;U++)_[U]=_[U]/R;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=_,v.latitudinal.value=u==="latitudinal",c&&(v.poleAxis.value=c);const{_lodMax:b}=this;v.dTheta.value=M,v.mipInt.value=b-r;const w=this._sizeLods[o],k=3*w*(o>b-mo?o-b+mo:0),I=4*(this._cubeSize-w);vu(t,k,I,3*w,2*w),f.setRenderTarget(t),f.render(g,xf)}}function CP(n){const e=[],t=[],r=[];let o=n;const l=n-mo+1+G0.length;for(let u=0;u<l;u++){const c=Math.pow(2,o);t.push(c);let f=1/c;u>n-mo?f=G0[u-n+mo-1]:u===0&&(f=0),r.push(f);const h=1/(c-2),m=-h,g=1+h,v=[m,m,g,m,g,g,m,m,g,g,m,g],y=6,M=6,E=3,S=2,_=1,R=new Float32Array(E*M*y),b=new Float32Array(S*M*y),w=new Float32Array(_*M*y);for(let I=0;I<y;I++){const U=I%3*2/3-1,O=I>2?0:-1,D=[U,O,0,U+2/3,O,0,U+2/3,O+1,0,U,O,0,U+2/3,O+1,0,U,O+1,0];R.set(D,E*M*I),b.set(v,S*M*I);const C=[I,I,I,I,I,I];w.set(C,_*M*I)}const k=new Wr;k.setAttribute("position",new Ni(R,E)),k.setAttribute("uv",new Ni(b,S)),k.setAttribute("faceIndex",new Ni(w,_)),e.push(k),o>mo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function q0(n,e,t){const r=new Es(n,e,t);return r.texture.mapping=Xu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function vu(n,e,t,r,o){n.viewport.set(e,t,r,o),n.scissor.set(e,t,r,o)}function RP(n,e,t){const r=new Float32Array(vs),o=new ee(0,1,0);return new ar({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:_p(),fragmentShader:`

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
		`,blending:kr,depthTest:!1,depthWrite:!1})}function Y0(){return new ar({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_p(),fragmentShader:`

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
		`,blending:kr,depthTest:!1,depthWrite:!1})}function $0(){return new ar({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_p(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kr,depthTest:!1,depthWrite:!1})}function _p(){return`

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
	`}function bP(n){let e=new WeakMap,t=null;function r(c){if(c&&c.isTexture){const f=c.mapping,h=f===Kf||f===Zf,m=f===Eo||f===To;if(h||m){let g=e.get(c);const v=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==v)return t===null&&(t=new X0(n)),g=h?t.fromEquirectangular(c,g):t.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),g.texture;if(g!==void 0)return g.texture;{const y=c.image;return h&&y&&y.height>0||m&&y&&o(y)?(t===null&&(t=new X0(n)),g=h?t.fromEquirectangular(c):t.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),c.addEventListener("dispose",l),g.texture):null}}}return c}function o(c){let f=0;const h=6;for(let m=0;m<h;m++)c[m]!==void 0&&f++;return f===h}function l(c){const f=c.target;f.removeEventListener("dispose",l);const h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function PP(n){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&ya("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function DP(n,e,t,r){const o={},l=new WeakMap;function u(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const M in v.attributes)e.remove(v.attributes[M]);for(const M in v.morphAttributes){const E=v.morphAttributes[M];for(let S=0,_=E.length;S<_;S++)e.remove(E[S])}v.removeEventListener("dispose",u),delete o[v.id];const y=l.get(v);y&&(e.remove(y),l.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(g,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,t.memory.geometries++),v}function f(g){const v=g.attributes;for(const M in v)e.update(v[M],n.ARRAY_BUFFER);const y=g.morphAttributes;for(const M in y){const E=y[M];for(let S=0,_=E.length;S<_;S++)e.update(E[S],n.ARRAY_BUFFER)}}function h(g){const v=[],y=g.index,M=g.attributes.position;let E=0;if(y!==null){const R=y.array;E=y.version;for(let b=0,w=R.length;b<w;b+=3){const k=R[b+0],I=R[b+1],U=R[b+2];v.push(k,I,I,U,U,k)}}else if(M!==void 0){const R=M.array;E=M.version;for(let b=0,w=R.length/3-1;b<w;b+=3){const k=b+0,I=b+1,U=b+2;v.push(k,I,I,U,U,k)}}else return;const S=new(uy(v)?gy:my)(v,1);S.version=E;const _=l.get(g);_&&e.remove(_),l.set(g,S)}function m(g){const v=l.get(g);if(v){const y=g.index;y!==null&&v.version<y.version&&h(g)}else h(g);return l.get(g)}return{get:c,update:f,getWireframeAttribute:m}}function LP(n,e,t){let r;function o(v){r=v}let l,u;function c(v){l=v.type,u=v.bytesPerElement}function f(v,y){n.drawElements(r,y,l,v*u),t.update(y,r,1)}function h(v,y,M){M!==0&&(n.drawElementsInstanced(r,y,l,v*u,M),t.update(y,r,M))}function m(v,y,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,l,v,0,M);let S=0;for(let _=0;_<M;_++)S+=y[_];t.update(S,r,1)}function g(v,y,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<v.length;_++)h(v[_]/u,y[_],E[_]);else{S.multiDrawElementsInstancedWEBGL(r,y,0,l,v,0,E,0,M);let _=0;for(let R=0;R<M;R++)_+=y[R]*E[R];t.update(_,r,1)}}this.setMode=o,this.setIndex=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function NP(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,c){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=c*(l/3);break;case n.LINES:t.lines+=c*(l/2);break;case n.LINE_STRIP:t.lines+=c*(l-1);break;case n.LINE_LOOP:t.lines+=c*l;break;case n.POINTS:t.points+=c*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function IP(n,e,t){const r=new WeakMap,o=new Yt;function l(u,c,f){const h=u.morphTargetInfluences,m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=m!==void 0?m.length:0;let v=r.get(c);if(v===void 0||v.count!==g){let C=function(){O.dispose(),r.delete(c),c.removeEventListener("dispose",C)};var y=C;v!==void 0&&v.texture.dispose();const M=c.morphAttributes.position!==void 0,E=c.morphAttributes.normal!==void 0,S=c.morphAttributes.color!==void 0,_=c.morphAttributes.position||[],R=c.morphAttributes.normal||[],b=c.morphAttributes.color||[];let w=0;M===!0&&(w=1),E===!0&&(w=2),S===!0&&(w=3);let k=c.attributes.position.count*w,I=1;k>e.maxTextureSize&&(I=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const U=new Float32Array(k*I*4*g),O=new dy(U,k,I,g);O.type=Ji,O.needsUpdate=!0;const D=w*4;for(let V=0;V<g;V++){const oe=_[V],Q=R[V],fe=b[V],pe=k*I*4*V;for(let ce=0;ce<oe.count;ce++){const re=ce*D;M===!0&&(o.fromBufferAttribute(oe,ce),U[pe+re+0]=o.x,U[pe+re+1]=o.y,U[pe+re+2]=o.z,U[pe+re+3]=0),E===!0&&(o.fromBufferAttribute(Q,ce),U[pe+re+4]=o.x,U[pe+re+5]=o.y,U[pe+re+6]=o.z,U[pe+re+7]=0),S===!0&&(o.fromBufferAttribute(fe,ce),U[pe+re+8]=o.x,U[pe+re+9]=o.y,U[pe+re+10]=o.z,U[pe+re+11]=fe.itemSize===4?o.w:1)}}v={count:g,texture:O,size:new Rt(k,I)},r.set(c,v),c.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let M=0;for(let S=0;S<h.length;S++)M+=h[S];const E=c.morphTargetsRelative?1:1-M;f.getUniforms().setValue(n,"morphTargetBaseInfluence",E),f.getUniforms().setValue(n,"morphTargetInfluences",h)}f.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}return{update:l}}function UP(n,e,t,r){let o=new WeakMap;function l(f){const h=r.render.frame,m=f.geometry,g=e.get(f,m);if(o.get(g)!==h&&(e.update(g),o.set(g,h)),f.isInstancedMesh&&(f.hasEventListener("dispose",c)===!1&&f.addEventListener("dispose",c),o.get(f)!==h&&(t.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,h))),f.isSkinnedMesh){const v=f.skeleton;o.get(v)!==h&&(v.update(),o.set(v,h))}return g}function u(){o=new WeakMap}function c(f){const h=f.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:l,dispose:u}}class My extends kn{constructor(e,t,r,o,l,u,c,f,h,m=vo){if(m!==vo&&m!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===vo&&(r=Ms),r===void 0&&m===Ao&&(r=wo),super(null,o,l,u,c,f,m,r,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:Si,this.minFilter=f!==void 0?f:Si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ey=new kn,K0=new My(1,1),Ty=new dy,wy=new _C,Ay=new _y,Z0=[],Q0=[],J0=new Float32Array(16),ex=new Float32Array(9),tx=new Float32Array(4);function Lo(n,e,t){const r=n[0];if(r<=0||r>0)return n;const o=e*t;let l=Z0[o];if(l===void 0&&(l=new Float32Array(o),Z0[o]=l),e!==0){r.toArray(l,0);for(let u=1,c=0;u!==e;++u)c+=t,n[u].toArray(l,c)}return l}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,r=n.length;t<r;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,r=e.length;t<r;t++)n[t]=e[t]}function Ku(n,e){let t=Q0[e];t===void 0&&(t=new Int32Array(e),Q0[e]=t);for(let r=0;r!==e;++r)t[r]=n.allocateTextureUnit();return t}function FP(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function OP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function kP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function BP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function zP(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;tx.set(r),n.uniformMatrix2fv(this.addr,!1,tx),rn(t,r)}}function VP(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;ex.set(r),n.uniformMatrix3fv(this.addr,!1,ex),rn(t,r)}}function HP(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;J0.set(r),n.uniformMatrix4fv(this.addr,!1,J0),rn(t,r)}}function GP(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function WP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function jP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function XP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function qP(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function YP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function $P(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function KP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function ZP(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let l;this.type===n.SAMPLER_2D_SHADOW?(K0.compareFunction=ly,l=K0):l=Ey,t.setTexture2D(e||l,o)}function QP(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||wy,o)}function JP(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||Ay,o)}function e2(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Ty,o)}function t2(n){switch(n){case 5126:return FP;case 35664:return OP;case 35665:return kP;case 35666:return BP;case 35674:return zP;case 35675:return VP;case 35676:return HP;case 5124:case 35670:return GP;case 35667:case 35671:return WP;case 35668:case 35672:return jP;case 35669:case 35673:return XP;case 5125:return qP;case 36294:return YP;case 36295:return $P;case 36296:return KP;case 35678:case 36198:case 36298:case 36306:case 35682:return ZP;case 35679:case 36299:case 36307:return QP;case 35680:case 36300:case 36308:case 36293:return JP;case 36289:case 36303:case 36311:case 36292:return e2}}function n2(n,e){n.uniform1fv(this.addr,e)}function i2(n,e){const t=Lo(e,this.size,2);n.uniform2fv(this.addr,t)}function r2(n,e){const t=Lo(e,this.size,3);n.uniform3fv(this.addr,t)}function s2(n,e){const t=Lo(e,this.size,4);n.uniform4fv(this.addr,t)}function o2(n,e){const t=Lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function a2(n,e){const t=Lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function l2(n,e){const t=Lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function u2(n,e){n.uniform1iv(this.addr,e)}function c2(n,e){n.uniform2iv(this.addr,e)}function d2(n,e){n.uniform3iv(this.addr,e)}function f2(n,e){n.uniform4iv(this.addr,e)}function h2(n,e){n.uniform1uiv(this.addr,e)}function p2(n,e){n.uniform2uiv(this.addr,e)}function m2(n,e){n.uniform3uiv(this.addr,e)}function g2(n,e){n.uniform4uiv(this.addr,e)}function v2(n,e,t){const r=this.cache,o=e.length,l=Ku(t,o);nn(r,l)||(n.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||Ey,l[u])}function x2(n,e,t){const r=this.cache,o=e.length,l=Ku(t,o);nn(r,l)||(n.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||wy,l[u])}function _2(n,e,t){const r=this.cache,o=e.length,l=Ku(t,o);nn(r,l)||(n.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||Ay,l[u])}function y2(n,e,t){const r=this.cache,o=e.length,l=Ku(t,o);nn(r,l)||(n.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Ty,l[u])}function S2(n){switch(n){case 5126:return n2;case 35664:return i2;case 35665:return r2;case 35666:return s2;case 35674:return o2;case 35675:return a2;case 35676:return l2;case 5124:case 35670:return u2;case 35667:case 35671:return c2;case 35668:case 35672:return d2;case 35669:case 35673:return f2;case 5125:return h2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return v2;case 35679:case 36299:case 36307:return x2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return y2}}class M2{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=t2(t.type)}}class E2{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S2(t.type)}}class T2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const c=o[l];c.setValue(e,t[c.id],r)}}}const Ef=/(\w+)(\])?(\[|\.)?/g;function nx(n,e){n.seq.push(e),n.map[e.id]=e}function w2(n,e,t){const r=n.name,o=r.length;for(Ef.lastIndex=0;;){const l=Ef.exec(r),u=Ef.lastIndex;let c=l[1];const f=l[2]==="]",h=l[3];if(f&&(c=c|0),h===void 0||h==="["&&u+2===o){nx(t,h===void 0?new M2(c,n,e):new E2(c,n,e));break}else{let g=t.map[c];g===void 0&&(g=new T2(c),nx(t,g)),t=g}}}class Pu{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);w2(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const c=t[l],f=r[c.id];f.needsUpdate!==!1&&c.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function ix(n,e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}const A2=37297;let C2=0;function R2(n,e){const t=n.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const c=u+1;r.push(`${c===e?">":" "} ${c}: ${t[u]}`)}return r.join(`
`)}const rx=new ht;function b2(n){Et._getMatrix(rx,Et.workingColorSpace,n);const e=`mat3( ${rx.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case qu:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sx(n,e,t){const r=n.getShaderParameter(e,n.COMPILE_STATUS),o=n.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+R2(n.getShaderSource(e),u)}else return o}function P2(n,e){const t=b2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function D2(n,e){let t;switch(e){case jA:t="Linear";break;case XA:t="Reinhard";break;case qA:t="Cineon";break;case YA:t="ACESFilmic";break;case KA:t="AgX";break;case ZA:t="Neutral";break;case $A:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xu=new ee;function L2(){Et.getLuminanceCoefficients(xu);const n=xu.x.toFixed(4),e=xu.y.toFixed(4),t=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function I2(n){const e=[];for(const t in n){const r=n[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function U2(n,e){const t={},r=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=n.getActiveAttrib(e,o),u=l.name;let c=1;l.type===n.FLOAT_MAT2&&(c=2),l.type===n.FLOAT_MAT3&&(c=3),l.type===n.FLOAT_MAT4&&(c=4),t[u]={type:l.type,location:n.getAttribLocation(e,u),locationSize:c}}return t}function Sa(n){return n!==""}function ox(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ax(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const F2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(n){return n.replace(F2,k2)}const O2=new Map;function k2(n,e){let t=pt[e];if(t===void 0){const r=O2.get(e);if(r!==void 0)t=pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Ch(t)}const B2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lx(n){return n.replace(B2,z2)}function z2(n,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function ux(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function V2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$_?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===TA?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function H2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Eo:case To:e="ENVMAP_TYPE_CUBE";break;case Xu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function G2(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case To:e="ENVMAP_MODE_REFRACTION";break}return e}function W2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case K_:e="ENVMAP_BLENDING_MULTIPLY";break;case GA:e="ENVMAP_BLENDING_MIX";break;case WA:e="ENVMAP_BLENDING_ADD";break}return e}function j2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function X2(n,e,t,r){const o=n.getContext(),l=t.defines;let u=t.vertexShader,c=t.fragmentShader;const f=V2(t),h=H2(t),m=G2(t),g=W2(t),v=j2(t),y=N2(t),M=I2(l),E=o.createProgram();let S,_,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Sa).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Sa).join(`
`),_.length>0&&(_+=`
`)):(S=[ux(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),_=[ux(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Br?"#define TONE_MAPPING":"",t.toneMapping!==Br?pt.tonemapping_pars_fragment:"",t.toneMapping!==Br?D2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,P2("linearToOutputTexel",t.outputColorSpace),L2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),u=Ch(u),u=ox(u,t),u=ax(u,t),c=Ch(c),c=ox(c,t),c=ax(c,t),u=lx(u),c=lx(c),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===M0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===M0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const b=R+S+u,w=R+_+c,k=ix(o,o.VERTEX_SHADER,b),I=ix(o,o.FRAGMENT_SHADER,w);o.attachShader(E,k),o.attachShader(E,I),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function U(V){if(n.debug.checkShaderErrors){const oe=o.getProgramInfoLog(E).trim(),Q=o.getShaderInfoLog(k).trim(),fe=o.getShaderInfoLog(I).trim();let pe=!0,ce=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(pe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,E,k,I);else{const re=sx(o,k,"vertex"),z=sx(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+oe+`
`+re+`
`+z)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(Q===""||fe==="")&&(ce=!1);ce&&(V.diagnostics={runnable:pe,programLog:oe,vertexShader:{log:Q,prefix:S},fragmentShader:{log:fe,prefix:_}})}o.deleteShader(k),o.deleteShader(I),O=new Pu(o,E),D=U2(o,E)}let O;this.getUniforms=function(){return O===void 0&&U(this),O};let D;this.getAttributes=function(){return D===void 0&&U(this),D};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(E,A2)),C},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C2++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=k,this.fragmentShader=I,this}let q2=0;class Y2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new $2(e),t.set(e,r)),r}}class $2{constructor(e){this.id=q2++,this.code=e,this.usedTimes=0}}function K2(n,e,t,r,o,l,u){const c=new fy,f=new Y2,h=new Set,m=[],g=o.logarithmicDepthBuffer,v=o.vertexTextures;let y=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(D){return h.add(D),D===0?"uv":`uv${D}`}function S(D,C,V,oe,Q){const fe=oe.fog,pe=Q.geometry,ce=D.isMeshStandardMaterial?oe.environment:null,re=(D.isMeshStandardMaterial?t:e).get(D.envMap||ce),z=re&&re.mapping===Xu?re.image.height:null,ue=M[D.type];D.precision!==null&&(y=o.getMaxPrecision(D.precision),y!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",y,"instead."));const se=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,B=se!==void 0?se.length:0;let ie=0;pe.morphAttributes.position!==void 0&&(ie=1),pe.morphAttributes.normal!==void 0&&(ie=2),pe.morphAttributes.color!==void 0&&(ie=3);let Ie,Z,de,Ee;if(ue){const St=Ri[ue];Ie=St.vertexShader,Z=St.fragmentShader}else Ie=D.vertexShader,Z=D.fragmentShader,f.update(D),de=f.getVertexShaderID(D),Ee=f.getFragmentShaderID(D);const Se=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),Fe=Q.isInstancedMesh===!0,Qe=Q.isBatchedMesh===!0,At=!!D.map,le=!!D.matcap,Be=!!re,H=!!D.aoMap,yt=!!D.lightMap,ot=!!D.bumpMap,ft=!!D.normalMap,je=!!D.displacementMap,lt=!!D.emissiveMap,Xe=!!D.metalnessMap,L=!!D.roughnessMap,A=D.anisotropy>0,K=D.clearcoat>0,ve=D.dispersion>0,_e=D.iridescence>0,me=D.sheen>0,qe=D.transmission>0,be=A&&!!D.anisotropyMap,Oe=K&&!!D.clearcoatMap,mt=K&&!!D.clearcoatNormalMap,Te=K&&!!D.clearcoatRoughnessMap,ze=_e&&!!D.iridescenceMap,tt=_e&&!!D.iridescenceThicknessMap,it=me&&!!D.sheenColorMap,Ve=me&&!!D.sheenRoughnessMap,gt=!!D.specularMap,ut=!!D.specularColorMap,Pt=!!D.specularIntensityMap,j=qe&&!!D.transmissionMap,Pe=qe&&!!D.thicknessMap,ae=!!D.gradientMap,ge=!!D.alphaMap,Ne=D.alphaTest>0,Le=!!D.alphaHash,ct=!!D.extensions;let Ot=Br;D.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Ot=n.toneMapping);const Qt={shaderID:ue,shaderType:D.type,shaderName:D.name,vertexShader:Ie,fragmentShader:Z,defines:D.defines,customVertexShaderID:de,customFragmentShaderID:Ee,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:y,batching:Qe,batchingColor:Qe&&Q._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&Q.instanceColor!==null,instancingMorph:Fe&&Q.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:Se===null?n.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Po,alphaToCoverage:!!D.alphaToCoverage,map:At,matcap:le,envMap:Be,envMapMode:Be&&re.mapping,envMapCubeUVHeight:z,aoMap:H,lightMap:yt,bumpMap:ot,normalMap:ft,displacementMap:v&&je,emissiveMap:lt,normalMapObjectSpace:ft&&D.normalMapType===nC,normalMapTangentSpace:ft&&D.normalMapType===tC,metalnessMap:Xe,roughnessMap:L,anisotropy:A,anisotropyMap:be,clearcoat:K,clearcoatMap:Oe,clearcoatNormalMap:mt,clearcoatRoughnessMap:Te,dispersion:ve,iridescence:_e,iridescenceMap:ze,iridescenceThicknessMap:tt,sheen:me,sheenColorMap:it,sheenRoughnessMap:Ve,specularMap:gt,specularColorMap:ut,specularIntensityMap:Pt,transmission:qe,transmissionMap:j,thicknessMap:Pe,gradientMap:ae,opaque:D.transparent===!1&&D.blending===go&&D.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ne,alphaHash:Le,combine:D.combine,mapUv:At&&E(D.map.channel),aoMapUv:H&&E(D.aoMap.channel),lightMapUv:yt&&E(D.lightMap.channel),bumpMapUv:ot&&E(D.bumpMap.channel),normalMapUv:ft&&E(D.normalMap.channel),displacementMapUv:je&&E(D.displacementMap.channel),emissiveMapUv:lt&&E(D.emissiveMap.channel),metalnessMapUv:Xe&&E(D.metalnessMap.channel),roughnessMapUv:L&&E(D.roughnessMap.channel),anisotropyMapUv:be&&E(D.anisotropyMap.channel),clearcoatMapUv:Oe&&E(D.clearcoatMap.channel),clearcoatNormalMapUv:mt&&E(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&E(D.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&E(D.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&E(D.iridescenceThicknessMap.channel),sheenColorMapUv:it&&E(D.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&E(D.sheenRoughnessMap.channel),specularMapUv:gt&&E(D.specularMap.channel),specularColorMapUv:ut&&E(D.specularColorMap.channel),specularIntensityMapUv:Pt&&E(D.specularIntensityMap.channel),transmissionMapUv:j&&E(D.transmissionMap.channel),thicknessMapUv:Pe&&E(D.thicknessMap.channel),alphaMapUv:ge&&E(D.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(ft||A),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!pe.attributes.uv&&(At||ge),fog:!!fe,useFog:D.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Re,skinning:Q.isSkinnedMesh===!0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:D.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:At&&D.map.isVideoTexture===!0&&Et.getTransfer(D.map.colorSpace)===Lt,decodeVideoTextureEmissive:lt&&D.emissiveMap.isVideoTexture===!0&&Et.getTransfer(D.emissiveMap.colorSpace)===Lt,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Qi,flipSided:D.side===On,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:ct&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&D.extensions.multiDraw===!0||Qe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Qt.vertexUv1s=h.has(1),Qt.vertexUv2s=h.has(2),Qt.vertexUv3s=h.has(3),h.clear(),Qt}function _(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const V in D.defines)C.push(V),C.push(D.defines[V]);return D.isRawShaderMaterial===!1&&(R(C,D),b(C,D),C.push(n.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function R(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function b(D,C){c.disableAll(),C.supportsVertexTextures&&c.enable(0),C.instancing&&c.enable(1),C.instancingColor&&c.enable(2),C.instancingMorph&&c.enable(3),C.matcap&&c.enable(4),C.envMap&&c.enable(5),C.normalMapObjectSpace&&c.enable(6),C.normalMapTangentSpace&&c.enable(7),C.clearcoat&&c.enable(8),C.iridescence&&c.enable(9),C.alphaTest&&c.enable(10),C.vertexColors&&c.enable(11),C.vertexAlphas&&c.enable(12),C.vertexUv1s&&c.enable(13),C.vertexUv2s&&c.enable(14),C.vertexUv3s&&c.enable(15),C.vertexTangents&&c.enable(16),C.anisotropy&&c.enable(17),C.alphaHash&&c.enable(18),C.batching&&c.enable(19),C.dispersion&&c.enable(20),C.batchingColor&&c.enable(21),D.push(c.mask),c.disableAll(),C.fog&&c.enable(0),C.useFog&&c.enable(1),C.flatShading&&c.enable(2),C.logarithmicDepthBuffer&&c.enable(3),C.reverseDepthBuffer&&c.enable(4),C.skinning&&c.enable(5),C.morphTargets&&c.enable(6),C.morphNormals&&c.enable(7),C.morphColors&&c.enable(8),C.premultipliedAlpha&&c.enable(9),C.shadowMapEnabled&&c.enable(10),C.doubleSided&&c.enable(11),C.flipSided&&c.enable(12),C.useDepthPacking&&c.enable(13),C.dithering&&c.enable(14),C.transmission&&c.enable(15),C.sheen&&c.enable(16),C.opaque&&c.enable(17),C.pointsUvs&&c.enable(18),C.decodeVideoTexture&&c.enable(19),C.decodeVideoTextureEmissive&&c.enable(20),C.alphaToCoverage&&c.enable(21),D.push(c.mask)}function w(D){const C=M[D.type];let V;if(C){const oe=Ri[C];V=LC.clone(oe.uniforms)}else V=D.uniforms;return V}function k(D,C){let V;for(let oe=0,Q=m.length;oe<Q;oe++){const fe=m[oe];if(fe.cacheKey===C){V=fe,++V.usedTimes;break}}return V===void 0&&(V=new X2(n,C,D,l),m.push(V)),V}function I(D){if(--D.usedTimes===0){const C=m.indexOf(D);m[C]=m[m.length-1],m.pop(),D.destroy()}}function U(D){f.remove(D)}function O(){f.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:w,acquireProgram:k,releaseProgram:I,releaseShaderCache:U,programs:m,dispose:O}}function Z2(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let c=n.get(u);return c===void 0&&(c={},n.set(u,c)),c}function r(u){n.delete(u)}function o(u,c,f){n.get(u)[c]=f}function l(){n=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Q2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function cx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dx(){const n=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(g,v,y,M,E,S){let _=n[e];return _===void 0?(_={id:g.id,object:g,geometry:v,material:y,groupOrder:M,renderOrder:g.renderOrder,z:E,group:S},n[e]=_):(_.id=g.id,_.object=g,_.geometry=v,_.material=y,_.groupOrder=M,_.renderOrder=g.renderOrder,_.z=E,_.group=S),e++,_}function c(g,v,y,M,E,S){const _=u(g,v,y,M,E,S);y.transmission>0?r.push(_):y.transparent===!0?o.push(_):t.push(_)}function f(g,v,y,M,E,S){const _=u(g,v,y,M,E,S);y.transmission>0?r.unshift(_):y.transparent===!0?o.unshift(_):t.unshift(_)}function h(g,v){t.length>1&&t.sort(g||Q2),r.length>1&&r.sort(v||cx),o.length>1&&o.sort(v||cx)}function m(){for(let g=e,v=n.length;g<v;g++){const y=n[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:c,unshift:f,finish:m,sort:h}}function J2(){let n=new WeakMap;function e(r,o){const l=n.get(r);let u;return l===void 0?(u=new dx,n.set(r,[u])):o>=l.length?(u=new dx,l.push(u)):u=l[o],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function eD(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ee,color:new Nt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":t={color:new Nt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return n[e.id]=t,t}}}function tD(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let nD=0;function iD(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rD(n){const e=new eD,t=tD(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new ee);const o=new ee,l=new Zt,u=new Zt;function c(h){let m=0,g=0,v=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let y=0,M=0,E=0,S=0,_=0,R=0,b=0,w=0,k=0,I=0,U=0;h.sort(iD);for(let D=0,C=h.length;D<C;D++){const V=h[D],oe=V.color,Q=V.intensity,fe=V.distance,pe=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)m+=oe.r*Q,g+=oe.g*Q,v+=oe.b*Q;else if(V.isLightProbe){for(let ce=0;ce<9;ce++)r.probe[ce].addScaledVector(V.sh.coefficients[ce],Q);U++}else if(V.isDirectionalLight){const ce=e.get(V);if(ce.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const re=V.shadow,z=t.get(V);z.shadowIntensity=re.intensity,z.shadowBias=re.bias,z.shadowNormalBias=re.normalBias,z.shadowRadius=re.radius,z.shadowMapSize=re.mapSize,r.directionalShadow[y]=z,r.directionalShadowMap[y]=pe,r.directionalShadowMatrix[y]=V.shadow.matrix,R++}r.directional[y]=ce,y++}else if(V.isSpotLight){const ce=e.get(V);ce.position.setFromMatrixPosition(V.matrixWorld),ce.color.copy(oe).multiplyScalar(Q),ce.distance=fe,ce.coneCos=Math.cos(V.angle),ce.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),ce.decay=V.decay,r.spot[E]=ce;const re=V.shadow;if(V.map&&(r.spotLightMap[k]=V.map,k++,re.updateMatrices(V),V.castShadow&&I++),r.spotLightMatrix[E]=re.matrix,V.castShadow){const z=t.get(V);z.shadowIntensity=re.intensity,z.shadowBias=re.bias,z.shadowNormalBias=re.normalBias,z.shadowRadius=re.radius,z.shadowMapSize=re.mapSize,r.spotShadow[E]=z,r.spotShadowMap[E]=pe,w++}E++}else if(V.isRectAreaLight){const ce=e.get(V);ce.color.copy(oe).multiplyScalar(Q),ce.halfWidth.set(V.width*.5,0,0),ce.halfHeight.set(0,V.height*.5,0),r.rectArea[S]=ce,S++}else if(V.isPointLight){const ce=e.get(V);if(ce.color.copy(V.color).multiplyScalar(V.intensity),ce.distance=V.distance,ce.decay=V.decay,V.castShadow){const re=V.shadow,z=t.get(V);z.shadowIntensity=re.intensity,z.shadowBias=re.bias,z.shadowNormalBias=re.normalBias,z.shadowRadius=re.radius,z.shadowMapSize=re.mapSize,z.shadowCameraNear=re.camera.near,z.shadowCameraFar=re.camera.far,r.pointShadow[M]=z,r.pointShadowMap[M]=pe,r.pointShadowMatrix[M]=V.shadow.matrix,b++}r.point[M]=ce,M++}else if(V.isHemisphereLight){const ce=e.get(V);ce.skyColor.copy(V.color).multiplyScalar(Q),ce.groundColor.copy(V.groundColor).multiplyScalar(Q),r.hemi[_]=ce,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=g,r.ambient[2]=v;const O=r.hash;(O.directionalLength!==y||O.pointLength!==M||O.spotLength!==E||O.rectAreaLength!==S||O.hemiLength!==_||O.numDirectionalShadows!==R||O.numPointShadows!==b||O.numSpotShadows!==w||O.numSpotMaps!==k||O.numLightProbes!==U)&&(r.directional.length=y,r.spot.length=E,r.rectArea.length=S,r.point.length=M,r.hemi.length=_,r.directionalShadow.length=R,r.directionalShadowMap.length=R,r.pointShadow.length=b,r.pointShadowMap.length=b,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=R,r.pointShadowMatrix.length=b,r.spotLightMatrix.length=w+k-I,r.spotLightMap.length=k,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=U,O.directionalLength=y,O.pointLength=M,O.spotLength=E,O.rectAreaLength=S,O.hemiLength=_,O.numDirectionalShadows=R,O.numPointShadows=b,O.numSpotShadows=w,O.numSpotMaps=k,O.numLightProbes=U,r.version=nD++)}function f(h,m){let g=0,v=0,y=0,M=0,E=0;const S=m.matrixWorldInverse;for(let _=0,R=h.length;_<R;_++){const b=h[_];if(b.isDirectionalLight){const w=r.directional[g];w.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),g++}else if(b.isSpotLight){const w=r.spot[y];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),y++}else if(b.isRectAreaLight){const w=r.rectArea[M];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(S),u.identity(),l.copy(b.matrixWorld),l.premultiply(S),u.extractRotation(l),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(u),w.halfHeight.applyMatrix4(u),M++}else if(b.isPointLight){const w=r.point[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(S),v++}else if(b.isHemisphereLight){const w=r.hemi[E];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(S),E++}}}return{setup:c,setupView:f,state:r}}function fx(n){const e=new rD(n),t=[],r=[];function o(m){h.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function u(m){r.push(m)}function c(){e.setup(t)}function f(m){e.setupView(t,m)}const h={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:c,setupLightsView:f,pushLight:l,pushShadow:u}}function sD(n){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let c;return u===void 0?(c=new fx(n),e.set(o,[c])):l>=u.length?(c=new fx(n),u.push(c)):c=u[l],c}function r(){e=new WeakMap}return{get:t,dispose:r}}class oD extends Yu{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=JA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class aD extends Yu{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const lD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uD=`uniform sampler2D shadow_pass;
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
}`;function cD(n,e,t){let r=new yy;const o=new Rt,l=new Rt,u=new Yt,c=new oD({depthPacking:eC}),f=new aD,h={},m=t.maxTextureSize,g={[Hr]:On,[On]:Hr,[Qi]:Qi},v=new ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:lD,fragmentShader:uD}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const M=new Wr;M.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Pi(M,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$_;let _=this.type;this.render=function(I,U,O){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;const D=n.getRenderTarget(),C=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),oe=n.state;oe.setBlending(kr),oe.buffers.color.setClear(1,1,1,1),oe.buffers.depth.setTest(!0),oe.setScissorTest(!1);const Q=_!==Zi&&this.type===Zi,fe=_===Zi&&this.type!==Zi;for(let pe=0,ce=I.length;pe<ce;pe++){const re=I[pe],z=re.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;o.copy(z.mapSize);const ue=z.getFrameExtents();if(o.multiply(ue),l.copy(z.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/ue.x),o.x=l.x*ue.x,z.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/ue.y),o.y=l.y*ue.y,z.mapSize.y=l.y)),z.map===null||Q===!0||fe===!0){const B=this.type!==Zi?{minFilter:Si,magFilter:Si}:{};z.map!==null&&z.map.dispose(),z.map=new Es(o.x,o.y,B),z.map.texture.name=re.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const se=z.getViewportCount();for(let B=0;B<se;B++){const ie=z.getViewport(B);u.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),oe.viewport(u),z.updateMatrices(re,B),r=z.getFrustum(),w(U,O,z.camera,re,this.type)}z.isPointLightShadow!==!0&&this.type===Zi&&R(z,O),z.needsUpdate=!1}_=this.type,S.needsUpdate=!1,n.setRenderTarget(D,C,V)};function R(I,U){const O=e.update(E);v.defines.VSM_SAMPLES!==I.blurSamples&&(v.defines.VSM_SAMPLES=I.blurSamples,y.defines.VSM_SAMPLES=I.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Es(o.x,o.y)),v.uniforms.shadow_pass.value=I.map.texture,v.uniforms.resolution.value=I.mapSize,v.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(U,null,O,v,E,null),y.uniforms.shadow_pass.value=I.mapPass.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(U,null,O,y,E,null)}function b(I,U,O,D){let C=null;const V=O.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(V!==void 0)C=V;else if(C=O.isPointLight===!0?f:c,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const oe=C.uuid,Q=U.uuid;let fe=h[oe];fe===void 0&&(fe={},h[oe]=fe);let pe=fe[Q];pe===void 0&&(pe=C.clone(),fe[Q]=pe,U.addEventListener("dispose",k)),C=pe}if(C.visible=U.visible,C.wireframe=U.wireframe,D===Zi?C.side=U.shadowSide!==null?U.shadowSide:U.side:C.side=U.shadowSide!==null?U.shadowSide:g[U.side],C.alphaMap=U.alphaMap,C.alphaTest=U.alphaTest,C.map=U.map,C.clipShadows=U.clipShadows,C.clippingPlanes=U.clippingPlanes,C.clipIntersection=U.clipIntersection,C.displacementMap=U.displacementMap,C.displacementScale=U.displacementScale,C.displacementBias=U.displacementBias,C.wireframeLinewidth=U.wireframeLinewidth,C.linewidth=U.linewidth,O.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const oe=n.properties.get(C);oe.light=O}return C}function w(I,U,O,D,C){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&C===Zi)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,I.matrixWorld);const Q=e.update(I),fe=I.material;if(Array.isArray(fe)){const pe=Q.groups;for(let ce=0,re=pe.length;ce<re;ce++){const z=pe[ce],ue=fe[z.materialIndex];if(ue&&ue.visible){const se=b(I,ue,D,C);I.onBeforeShadow(n,I,U,O,Q,se,z),n.renderBufferDirect(O,null,Q,se,I,z),I.onAfterShadow(n,I,U,O,Q,se,z)}}}else if(fe.visible){const pe=b(I,fe,D,C);I.onBeforeShadow(n,I,U,O,Q,pe,null),n.renderBufferDirect(O,null,Q,pe,I,null),I.onAfterShadow(n,I,U,O,Q,pe,null)}}const oe=I.children;for(let Q=0,fe=oe.length;Q<fe;Q++)w(oe[Q],U,O,D,C)}function k(I){I.target.removeEventListener("dispose",k);for(const O in h){const D=h[O],C=I.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const dD={[Gf]:Wf,[jf]:Yf,[Xf]:$f,[Mo]:qf,[Wf]:Gf,[Yf]:jf,[$f]:Xf,[qf]:Mo};function fD(n,e){function t(){let j=!1;const Pe=new Yt;let ae=null;const ge=new Yt(0,0,0,0);return{setMask:function(Ne){ae!==Ne&&!j&&(n.colorMask(Ne,Ne,Ne,Ne),ae=Ne)},setLocked:function(Ne){j=Ne},setClear:function(Ne,Le,ct,Ot,Qt){Qt===!0&&(Ne*=Ot,Le*=Ot,ct*=Ot),Pe.set(Ne,Le,ct,Ot),ge.equals(Pe)===!1&&(n.clearColor(Ne,Le,ct,Ot),ge.copy(Pe))},reset:function(){j=!1,ae=null,ge.set(-1,0,0,0)}}}function r(){let j=!1,Pe=!1,ae=null,ge=null,Ne=null;return{setReversed:function(Le){if(Pe!==Le){const ct=e.get("EXT_clip_control");Pe?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);const Ot=Ne;Ne=null,this.setClear(Ot)}Pe=Le},getReversed:function(){return Pe},setTest:function(Le){Le?Se(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(Le){ae!==Le&&!j&&(n.depthMask(Le),ae=Le)},setFunc:function(Le){if(Pe&&(Le=dD[Le]),ge!==Le){switch(Le){case Gf:n.depthFunc(n.NEVER);break;case Wf:n.depthFunc(n.ALWAYS);break;case jf:n.depthFunc(n.LESS);break;case Mo:n.depthFunc(n.LEQUAL);break;case Xf:n.depthFunc(n.EQUAL);break;case qf:n.depthFunc(n.GEQUAL);break;case Yf:n.depthFunc(n.GREATER);break;case $f:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Le}},setLocked:function(Le){j=Le},setClear:function(Le){Ne!==Le&&(Pe&&(Le=1-Le),n.clearDepth(Le),Ne=Le)},reset:function(){j=!1,ae=null,ge=null,Ne=null,Pe=!1}}}function o(){let j=!1,Pe=null,ae=null,ge=null,Ne=null,Le=null,ct=null,Ot=null,Qt=null;return{setTest:function(St){j||(St?Se(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(St){Pe!==St&&!j&&(n.stencilMask(St),Pe=St)},setFunc:function(St,Cn,Mn){(ae!==St||ge!==Cn||Ne!==Mn)&&(n.stencilFunc(St,Cn,Mn),ae=St,ge=Cn,Ne=Mn)},setOp:function(St,Cn,Mn){(Le!==St||ct!==Cn||Ot!==Mn)&&(n.stencilOp(St,Cn,Mn),Le=St,ct=Cn,Ot=Mn)},setLocked:function(St){j=St},setClear:function(St){Qt!==St&&(n.clearStencil(St),Qt=St)},reset:function(){j=!1,Pe=null,ae=null,ge=null,Ne=null,Le=null,ct=null,Ot=null,Qt=null}}}const l=new t,u=new r,c=new o,f=new WeakMap,h=new WeakMap;let m={},g={},v=new WeakMap,y=[],M=null,E=!1,S=null,_=null,R=null,b=null,w=null,k=null,I=null,U=new Nt(0,0,0),O=0,D=!1,C=null,V=null,oe=null,Q=null,fe=null;const pe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ce=!1,re=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(z)[1]),ce=re>=1):z.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),ce=re>=2);let ue=null,se={};const B=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),Ie=new Yt().fromArray(B),Z=new Yt().fromArray(ie);function de(j,Pe,ae,ge){const Ne=new Uint8Array(4),Le=n.createTexture();n.bindTexture(j,Le),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ct=0;ct<ae;ct++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Pe,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(Pe+ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return Le}const Ee={};Ee[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),c.setClear(0),Se(n.DEPTH_TEST),u.setFunc(Mo),ot(!1),ft(g0),Se(n.CULL_FACE),H(kr);function Se(j){m[j]!==!0&&(n.enable(j),m[j]=!0)}function Re(j){m[j]!==!1&&(n.disable(j),m[j]=!1)}function Fe(j,Pe){return g[j]!==Pe?(n.bindFramebuffer(j,Pe),g[j]=Pe,j===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=Pe),j===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Qe(j,Pe){let ae=y,ge=!1;if(j){ae=v.get(Pe),ae===void 0&&(ae=[],v.set(Pe,ae));const Ne=j.textures;if(ae.length!==Ne.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,ct=Ne.length;Le<ct;Le++)ae[Le]=n.COLOR_ATTACHMENT0+Le;ae.length=Ne.length,ge=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ge=!0);ge&&n.drawBuffers(ae)}function At(j){return M!==j?(n.useProgram(j),M=j,!0):!1}const le={[gs]:n.FUNC_ADD,[AA]:n.FUNC_SUBTRACT,[CA]:n.FUNC_REVERSE_SUBTRACT};le[RA]=n.MIN,le[bA]=n.MAX;const Be={[PA]:n.ZERO,[DA]:n.ONE,[LA]:n.SRC_COLOR,[Vf]:n.SRC_ALPHA,[kA]:n.SRC_ALPHA_SATURATE,[FA]:n.DST_COLOR,[IA]:n.DST_ALPHA,[NA]:n.ONE_MINUS_SRC_COLOR,[Hf]:n.ONE_MINUS_SRC_ALPHA,[OA]:n.ONE_MINUS_DST_COLOR,[UA]:n.ONE_MINUS_DST_ALPHA,[BA]:n.CONSTANT_COLOR,[zA]:n.ONE_MINUS_CONSTANT_COLOR,[VA]:n.CONSTANT_ALPHA,[HA]:n.ONE_MINUS_CONSTANT_ALPHA};function H(j,Pe,ae,ge,Ne,Le,ct,Ot,Qt,St){if(j===kr){E===!0&&(Re(n.BLEND),E=!1);return}if(E===!1&&(Se(n.BLEND),E=!0),j!==wA){if(j!==S||St!==D){if((_!==gs||w!==gs)&&(n.blendEquation(n.FUNC_ADD),_=gs,w=gs),St)switch(j){case go:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case v0:n.blendFunc(n.ONE,n.ONE);break;case x0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case go:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case v0:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case x0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}R=null,b=null,k=null,I=null,U.set(0,0,0),O=0,S=j,D=St}return}Ne=Ne||Pe,Le=Le||ae,ct=ct||ge,(Pe!==_||Ne!==w)&&(n.blendEquationSeparate(le[Pe],le[Ne]),_=Pe,w=Ne),(ae!==R||ge!==b||Le!==k||ct!==I)&&(n.blendFuncSeparate(Be[ae],Be[ge],Be[Le],Be[ct]),R=ae,b=ge,k=Le,I=ct),(Ot.equals(U)===!1||Qt!==O)&&(n.blendColor(Ot.r,Ot.g,Ot.b,Qt),U.copy(Ot),O=Qt),S=j,D=!1}function yt(j,Pe){j.side===Qi?Re(n.CULL_FACE):Se(n.CULL_FACE);let ae=j.side===On;Pe&&(ae=!ae),ot(ae),j.blending===go&&j.transparent===!1?H(kr):H(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),u.setFunc(j.depthFunc),u.setTest(j.depthTest),u.setMask(j.depthWrite),l.setMask(j.colorWrite);const ge=j.stencilWrite;c.setTest(ge),ge&&(c.setMask(j.stencilWriteMask),c.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),c.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),lt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(j){C!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),C=j)}function ft(j){j!==MA?(Se(n.CULL_FACE),j!==V&&(j===g0?n.cullFace(n.BACK):j===EA?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),V=j}function je(j){j!==oe&&(ce&&n.lineWidth(j),oe=j)}function lt(j,Pe,ae){j?(Se(n.POLYGON_OFFSET_FILL),(Q!==Pe||fe!==ae)&&(n.polygonOffset(Pe,ae),Q=Pe,fe=ae)):Re(n.POLYGON_OFFSET_FILL)}function Xe(j){j?Se(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function L(j){j===void 0&&(j=n.TEXTURE0+pe-1),ue!==j&&(n.activeTexture(j),ue=j)}function A(j,Pe,ae){ae===void 0&&(ue===null?ae=n.TEXTURE0+pe-1:ae=ue);let ge=se[ae];ge===void 0&&(ge={type:void 0,texture:void 0},se[ae]=ge),(ge.type!==j||ge.texture!==Pe)&&(ue!==ae&&(n.activeTexture(ae),ue=ae),n.bindTexture(j,Pe||Ee[j]),ge.type=j,ge.texture=Pe)}function K(){const j=se[ue];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ve(){try{n.compressedTexImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _e(){try{n.compressedTexImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function me(){try{n.texSubImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function qe(){try{n.texSubImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function be(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(){try{n.texStorage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Te(){try{n.texStorage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ze(){try{n.texImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function tt(){try{n.texImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function it(j){Ie.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),Ie.copy(j))}function Ve(j){Z.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),Z.copy(j))}function gt(j,Pe){let ae=h.get(Pe);ae===void 0&&(ae=new WeakMap,h.set(Pe,ae));let ge=ae.get(j);ge===void 0&&(ge=n.getUniformBlockIndex(Pe,j.name),ae.set(j,ge))}function ut(j,Pe){const ge=h.get(Pe).get(j);f.get(Pe)!==ge&&(n.uniformBlockBinding(Pe,ge,j.__bindingPointIndex),f.set(Pe,ge))}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),m={},ue=null,se={},g={},v=new WeakMap,y=[],M=null,E=!1,S=null,_=null,R=null,b=null,w=null,k=null,I=null,U=new Nt(0,0,0),O=0,D=!1,C=null,V=null,oe=null,Q=null,fe=null,Ie.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),l.reset(),u.reset(),c.reset()}return{buffers:{color:l,depth:u,stencil:c},enable:Se,disable:Re,bindFramebuffer:Fe,drawBuffers:Qe,useProgram:At,setBlending:H,setMaterial:yt,setFlipSided:ot,setCullFace:ft,setLineWidth:je,setPolygonOffset:lt,setScissorTest:Xe,activeTexture:L,bindTexture:A,unbindTexture:K,compressedTexImage2D:ve,compressedTexImage3D:_e,texImage2D:ze,texImage3D:tt,updateUBOMapping:gt,uniformBlockBinding:ut,texStorage2D:mt,texStorage3D:Te,texSubImage2D:me,texSubImage3D:qe,compressedTexSubImage2D:be,compressedTexSubImage3D:Oe,scissor:it,viewport:Ve,reset:Pt}}function hx(n,e,t,r){const o=hD(r);switch(t){case ty:return n*e;case iy:return n*e;case ry:return n*e*2;case sy:return n*e/o.components*o.byteLength;case mp:return n*e/o.components*o.byteLength;case oy:return n*e*2/o.components*o.byteLength;case gp:return n*e*2/o.components*o.byteLength;case ny:return n*e*3/o.components*o.byteLength;case yi:return n*e*4/o.components*o.byteLength;case vp:return n*e*4/o.components*o.byteLength;case wu:case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cu:case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(n,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(n,8)*Math.max(e,8)/2;case rh:case sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ch:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _h:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bu:case Sh:case Mh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ay:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Th:case wh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hD(n){switch(n){case sr:case Q_:return{byteLength:1,components:1};case La:case J_:case Oa:return{byteLength:2,components:1};case hp:case pp:return{byteLength:2,components:4};case Ms:case fp:case Ji:return{byteLength:4,components:1};case ey:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function pD(n,e,t,r,o,l,u){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Rt,m=new WeakMap;let g;const v=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,A){return y?new OffscreenCanvas(L,A):Bu("canvas")}function E(L,A,K){let ve=1;const _e=Xe(L);if((_e.width>K||_e.height>K)&&(ve=K/Math.max(_e.width,_e.height)),ve<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const me=Math.floor(ve*_e.width),qe=Math.floor(ve*_e.height);g===void 0&&(g=M(me,qe));const be=A?M(me,qe):g;return be.width=me,be.height=qe,be.getContext("2d").drawImage(L,0,0,me,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+me+"x"+qe+")."),be}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),L;return L}function S(L){return L.generateMipmaps}function _(L){n.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(L,A,K,ve,_e=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me=A;if(A===n.RED&&(K===n.FLOAT&&(me=n.R32F),K===n.HALF_FLOAT&&(me=n.R16F),K===n.UNSIGNED_BYTE&&(me=n.R8)),A===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(me=n.R8UI),K===n.UNSIGNED_SHORT&&(me=n.R16UI),K===n.UNSIGNED_INT&&(me=n.R32UI),K===n.BYTE&&(me=n.R8I),K===n.SHORT&&(me=n.R16I),K===n.INT&&(me=n.R32I)),A===n.RG&&(K===n.FLOAT&&(me=n.RG32F),K===n.HALF_FLOAT&&(me=n.RG16F),K===n.UNSIGNED_BYTE&&(me=n.RG8)),A===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(me=n.RG8UI),K===n.UNSIGNED_SHORT&&(me=n.RG16UI),K===n.UNSIGNED_INT&&(me=n.RG32UI),K===n.BYTE&&(me=n.RG8I),K===n.SHORT&&(me=n.RG16I),K===n.INT&&(me=n.RG32I)),A===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(me=n.RGB8UI),K===n.UNSIGNED_SHORT&&(me=n.RGB16UI),K===n.UNSIGNED_INT&&(me=n.RGB32UI),K===n.BYTE&&(me=n.RGB8I),K===n.SHORT&&(me=n.RGB16I),K===n.INT&&(me=n.RGB32I)),A===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(me=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(me=n.RGBA16UI),K===n.UNSIGNED_INT&&(me=n.RGBA32UI),K===n.BYTE&&(me=n.RGBA8I),K===n.SHORT&&(me=n.RGBA16I),K===n.INT&&(me=n.RGBA32I)),A===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(me=n.RGB9_E5),A===n.RGBA){const qe=_e?qu:Et.getTransfer(ve);K===n.FLOAT&&(me=n.RGBA32F),K===n.HALF_FLOAT&&(me=n.RGBA16F),K===n.UNSIGNED_BYTE&&(me=qe===Lt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function w(L,A){let K;return L?A===null||A===Ms||A===wo?K=n.DEPTH24_STENCIL8:A===Ji?K=n.DEPTH32F_STENCIL8:A===La&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ms||A===wo?K=n.DEPTH_COMPONENT24:A===Ji?K=n.DEPTH_COMPONENT32F:A===La&&(K=n.DEPTH_COMPONENT16),K}function k(L,A){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Si&&L.minFilter!==bi?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function I(L){const A=L.target;A.removeEventListener("dispose",I),O(A),A.isVideoTexture&&m.delete(A)}function U(L){const A=L.target;A.removeEventListener("dispose",U),C(A)}function O(L){const A=r.get(L);if(A.__webglInit===void 0)return;const K=L.source,ve=v.get(K);if(ve){const _e=ve[A.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&D(L),Object.keys(ve).length===0&&v.delete(K)}r.remove(L)}function D(L){const A=r.get(L);n.deleteTexture(A.__webglTexture);const K=L.source,ve=v.get(K);delete ve[A.__cacheKey],u.memory.textures--}function C(L){const A=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(A.__webglFramebuffer[ve]))for(let _e=0;_e<A.__webglFramebuffer[ve].length;_e++)n.deleteFramebuffer(A.__webglFramebuffer[ve][_e]);else n.deleteFramebuffer(A.__webglFramebuffer[ve]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ve])}else{if(Array.isArray(A.__webglFramebuffer))for(let ve=0;ve<A.__webglFramebuffer.length;ve++)n.deleteFramebuffer(A.__webglFramebuffer[ve]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ve=0;ve<A.__webglColorRenderbuffer.length;ve++)A.__webglColorRenderbuffer[ve]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ve]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const K=L.textures;for(let ve=0,_e=K.length;ve<_e;ve++){const me=r.get(K[ve]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),u.memory.textures--),r.remove(K[ve])}r.remove(L)}let V=0;function oe(){V=0}function Q(){const L=V;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),V+=1,L}function fe(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function pe(L,A){const K=r.get(L);if(L.isVideoTexture&&je(L),L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){const ve=L.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(K,L,A);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+A)}function ce(L,A){const K=r.get(L);if(L.version>0&&K.__version!==L.version){Z(K,L,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+A)}function re(L,A){const K=r.get(L);if(L.version>0&&K.__version!==L.version){Z(K,L,A);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+A)}function z(L,A){const K=r.get(L);if(L.version>0&&K.__version!==L.version){de(K,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+A)}const ue={[Qf]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[Jf]:n.MIRRORED_REPEAT},se={[Si]:n.NEAREST,[QA]:n.NEAREST_MIPMAP_NEAREST,[Ql]:n.NEAREST_MIPMAP_LINEAR,[bi]:n.LINEAR,[Yd]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},B={[iC]:n.NEVER,[uC]:n.ALWAYS,[rC]:n.LESS,[ly]:n.LEQUAL,[sC]:n.EQUAL,[lC]:n.GEQUAL,[oC]:n.GREATER,[aC]:n.NOTEQUAL};function ie(L,A){if(A.type===Ji&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===bi||A.magFilter===Yd||A.magFilter===Ql||A.magFilter===ys||A.minFilter===bi||A.minFilter===Yd||A.minFilter===Ql||A.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ue[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ue[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ue[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,se[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,se[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,B[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Si||A.minFilter!==Ql&&A.minFilter!==ys||A.type===Ji&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Ie(L,A){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",I));const ve=A.source;let _e=v.get(ve);_e===void 0&&(_e={},v.set(ve,_e));const me=fe(A);if(me!==L.__cacheKey){_e[me]===void 0&&(_e[me]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,K=!0),_e[me].usedTimes++;const qe=_e[L.__cacheKey];qe!==void 0&&(_e[L.__cacheKey].usedTimes--,qe.usedTimes===0&&D(A)),L.__cacheKey=me,L.__webglTexture=_e[me].texture}return K}function Z(L,A,K){let ve=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ve=n.TEXTURE_3D);const _e=Ie(L,A),me=A.source;t.bindTexture(ve,L.__webglTexture,n.TEXTURE0+K);const qe=r.get(me);if(me.version!==qe.__version||_e===!0){t.activeTexture(n.TEXTURE0+K);const be=Et.getPrimaries(Et.workingColorSpace),Oe=A.colorSpace===Or?null:Et.getPrimaries(A.colorSpace),mt=A.colorSpace===Or||be===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Te=E(A.image,!1,o.maxTextureSize);Te=lt(A,Te);const ze=l.convert(A.format,A.colorSpace),tt=l.convert(A.type);let it=b(A.internalFormat,ze,tt,A.colorSpace,A.isVideoTexture);ie(ve,A);let Ve;const gt=A.mipmaps,ut=A.isVideoTexture!==!0,Pt=qe.__version===void 0||_e===!0,j=me.dataReady,Pe=k(A,Te);if(A.isDepthTexture)it=w(A.format===Ao,A.type),Pt&&(ut?t.texStorage2D(n.TEXTURE_2D,1,it,Te.width,Te.height):t.texImage2D(n.TEXTURE_2D,0,it,Te.width,Te.height,0,ze,tt,null));else if(A.isDataTexture)if(gt.length>0){ut&&Pt&&t.texStorage2D(n.TEXTURE_2D,Pe,it,gt[0].width,gt[0].height);for(let ae=0,ge=gt.length;ae<ge;ae++)Ve=gt[ae],ut?j&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Ve.width,Ve.height,ze,tt,Ve.data):t.texImage2D(n.TEXTURE_2D,ae,it,Ve.width,Ve.height,0,ze,tt,Ve.data);A.generateMipmaps=!1}else ut?(Pt&&t.texStorage2D(n.TEXTURE_2D,Pe,it,Te.width,Te.height),j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te.width,Te.height,ze,tt,Te.data)):t.texImage2D(n.TEXTURE_2D,0,it,Te.width,Te.height,0,ze,tt,Te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ut&&Pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,it,gt[0].width,gt[0].height,Te.depth);for(let ae=0,ge=gt.length;ae<ge;ae++)if(Ve=gt[ae],A.format!==yi)if(ze!==null)if(ut){if(j)if(A.layerUpdates.size>0){const Ne=hx(Ve.width,Ve.height,A.format,A.type);for(const Le of A.layerUpdates){const ct=Ve.data.subarray(Le*Ne/Ve.data.BYTES_PER_ELEMENT,(Le+1)*Ne/Ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Le,Ve.width,Ve.height,1,ze,ct)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Ve.width,Ve.height,Te.depth,ze,Ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,it,Ve.width,Ve.height,Te.depth,0,Ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Ve.width,Ve.height,Te.depth,ze,tt,Ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,it,Ve.width,Ve.height,Te.depth,0,ze,tt,Ve.data)}else{ut&&Pt&&t.texStorage2D(n.TEXTURE_2D,Pe,it,gt[0].width,gt[0].height);for(let ae=0,ge=gt.length;ae<ge;ae++)Ve=gt[ae],A.format!==yi?ze!==null?ut?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Ve.width,Ve.height,ze,Ve.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,it,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?j&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Ve.width,Ve.height,ze,tt,Ve.data):t.texImage2D(n.TEXTURE_2D,ae,it,Ve.width,Ve.height,0,ze,tt,Ve.data)}else if(A.isDataArrayTexture)if(ut){if(Pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,it,Te.width,Te.height,Te.depth),j)if(A.layerUpdates.size>0){const ae=hx(Te.width,Te.height,A.format,A.type);for(const ge of A.layerUpdates){const Ne=Te.data.subarray(ge*ae/Te.data.BYTES_PER_ELEMENT,(ge+1)*ae/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,Te.width,Te.height,1,ze,tt,Ne)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,ze,tt,Te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,it,Te.width,Te.height,Te.depth,0,ze,tt,Te.data);else if(A.isData3DTexture)ut?(Pt&&t.texStorage3D(n.TEXTURE_3D,Pe,it,Te.width,Te.height,Te.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,ze,tt,Te.data)):t.texImage3D(n.TEXTURE_3D,0,it,Te.width,Te.height,Te.depth,0,ze,tt,Te.data);else if(A.isFramebufferTexture){if(Pt)if(ut)t.texStorage2D(n.TEXTURE_2D,Pe,it,Te.width,Te.height);else{let ae=Te.width,ge=Te.height;for(let Ne=0;Ne<Pe;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,it,ae,ge,0,ze,tt,null),ae>>=1,ge>>=1}}else if(gt.length>0){if(ut&&Pt){const ae=Xe(gt[0]);t.texStorage2D(n.TEXTURE_2D,Pe,it,ae.width,ae.height)}for(let ae=0,ge=gt.length;ae<ge;ae++)Ve=gt[ae],ut?j&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ze,tt,Ve):t.texImage2D(n.TEXTURE_2D,ae,it,ze,tt,Ve);A.generateMipmaps=!1}else if(ut){if(Pt){const ae=Xe(Te);t.texStorage2D(n.TEXTURE_2D,Pe,it,ae.width,ae.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ze,tt,Te)}else t.texImage2D(n.TEXTURE_2D,0,it,ze,tt,Te);S(A)&&_(ve),qe.__version=me.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function de(L,A,K){if(A.image.length!==6)return;const ve=Ie(L,A),_e=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+K);const me=r.get(_e);if(_e.version!==me.__version||ve===!0){t.activeTexture(n.TEXTURE0+K);const qe=Et.getPrimaries(Et.workingColorSpace),be=A.colorSpace===Or?null:Et.getPrimaries(A.colorSpace),Oe=A.colorSpace===Or||qe===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);const mt=A.isCompressedTexture||A.image[0].isCompressedTexture,Te=A.image[0]&&A.image[0].isDataTexture,ze=[];for(let ge=0;ge<6;ge++)!mt&&!Te?ze[ge]=E(A.image[ge],!0,o.maxCubemapSize):ze[ge]=Te?A.image[ge].image:A.image[ge],ze[ge]=lt(A,ze[ge]);const tt=ze[0],it=l.convert(A.format,A.colorSpace),Ve=l.convert(A.type),gt=b(A.internalFormat,it,Ve,A.colorSpace),ut=A.isVideoTexture!==!0,Pt=me.__version===void 0||ve===!0,j=_e.dataReady;let Pe=k(A,tt);ie(n.TEXTURE_CUBE_MAP,A);let ae;if(mt){ut&&Pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,gt,tt.width,tt.height);for(let ge=0;ge<6;ge++){ae=ze[ge].mipmaps;for(let Ne=0;Ne<ae.length;Ne++){const Le=ae[Ne];A.format!==yi?it!==null?ut?j&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,Le.width,Le.height,it,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,gt,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,Le.width,Le.height,it,Ve,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,gt,Le.width,Le.height,0,it,Ve,Le.data)}}}else{if(ae=A.mipmaps,ut&&Pt){ae.length>0&&Pe++;const ge=Xe(ze[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,gt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Te){ut?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ze[ge].width,ze[ge].height,it,Ve,ze[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,gt,ze[ge].width,ze[ge].height,0,it,Ve,ze[ge].data);for(let Ne=0;Ne<ae.length;Ne++){const ct=ae[Ne].image[ge].image;ut?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,ct.width,ct.height,it,Ve,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,gt,ct.width,ct.height,0,it,Ve,ct.data)}}else{ut?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,it,Ve,ze[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,gt,it,Ve,ze[ge]);for(let Ne=0;Ne<ae.length;Ne++){const Le=ae[Ne];ut?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,it,Ve,Le.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,gt,it,Ve,Le.image[ge])}}}S(A)&&_(n.TEXTURE_CUBE_MAP),me.__version=_e.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ee(L,A,K,ve,_e,me){const qe=l.convert(K.format,K.colorSpace),be=l.convert(K.type),Oe=b(K.internalFormat,qe,be,K.colorSpace),mt=r.get(A),Te=r.get(K);if(Te.__renderTarget=A,!mt.__hasExternalTextures){const ze=Math.max(1,A.width>>me),tt=Math.max(1,A.height>>me);_e===n.TEXTURE_3D||_e===n.TEXTURE_2D_ARRAY?t.texImage3D(_e,me,Oe,ze,tt,A.depth,0,qe,be,null):t.texImage2D(_e,me,Oe,ze,tt,0,qe,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ft(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,_e,Te.__webglTexture,0,ot(A)):(_e===n.TEXTURE_2D||_e>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,_e,Te.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(L,A,K){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){const ve=A.depthTexture,_e=ve&&ve.isDepthTexture?ve.type:null,me=w(A.stencilBuffer,_e),qe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=ot(A);ft(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,me,A.width,A.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,me,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,me,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,qe,n.RENDERBUFFER,L)}else{const ve=A.textures;for(let _e=0;_e<ve.length;_e++){const me=ve[_e],qe=l.convert(me.format,me.colorSpace),be=l.convert(me.type),Oe=b(me.internalFormat,qe,be,me.colorSpace),mt=ot(A);K&&ft(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,Oe,A.width,A.height):ft(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,Oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ve=r.get(A.depthTexture);ve.__renderTarget=A,(!ve.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),pe(A.depthTexture,0);const _e=ve.__webglTexture,me=ot(A);if(A.depthTexture.format===vo)ft(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_e,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_e,0);else if(A.depthTexture.format===Ao)ft(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_e,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Fe(L){const A=r.get(L),K=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const ve=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ve){const _e=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ve.removeEventListener("dispose",_e)};ve.addEventListener("dispose",_e),A.__depthDisposeCallback=_e}A.__boundDepthTexture=ve}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Re(A.__webglFramebuffer,L)}else if(K){A.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ve]),A.__webglDepthbuffer[ve]===void 0)A.__webglDepthbuffer[ve]=n.createRenderbuffer(),Se(A.__webglDepthbuffer[ve],L,!1);else{const _e=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[ve];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,me)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Se(A.__webglDepthbuffer,L,!1);else{const ve=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(L,A,K){const ve=r.get(L);A!==void 0&&Ee(ve.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Fe(L)}function At(L){const A=L.texture,K=r.get(L),ve=r.get(A);L.addEventListener("dispose",U);const _e=L.textures,me=L.isWebGLCubeRenderTarget===!0,qe=_e.length>1;if(qe||(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=A.version,u.memory.textures++),me){K.__webglFramebuffer=[];for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[be]=[];for(let Oe=0;Oe<A.mipmaps.length;Oe++)K.__webglFramebuffer[be][Oe]=n.createFramebuffer()}else K.__webglFramebuffer[be]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let be=0;be<A.mipmaps.length;be++)K.__webglFramebuffer[be]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(qe)for(let be=0,Oe=_e.length;be<Oe;be++){const mt=r.get(_e[be]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),u.memory.textures++)}if(L.samples>0&&ft(L)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let be=0;be<_e.length;be++){const Oe=_e[be];K.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[be]);const mt=l.convert(Oe.format,Oe.colorSpace),Te=l.convert(Oe.type),ze=b(Oe.internalFormat,mt,Te,Oe.colorSpace,L.isXRRenderTarget===!0),tt=ot(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,ze,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,K.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),ie(n.TEXTURE_CUBE_MAP,A);for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0)for(let Oe=0;Oe<A.mipmaps.length;Oe++)Ee(K.__webglFramebuffer[be][Oe],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe);else Ee(K.__webglFramebuffer[be],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);S(A)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let be=0,Oe=_e.length;be<Oe;be++){const mt=_e[be],Te=r.get(mt);t.bindTexture(n.TEXTURE_2D,Te.__webglTexture),ie(n.TEXTURE_2D,mt),Ee(K.__webglFramebuffer,L,mt,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,0),S(mt)&&_(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(be=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,ve.__webglTexture),ie(be,A),A.mipmaps&&A.mipmaps.length>0)for(let Oe=0;Oe<A.mipmaps.length;Oe++)Ee(K.__webglFramebuffer[Oe],L,A,n.COLOR_ATTACHMENT0,be,Oe);else Ee(K.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,be,0);S(A)&&_(be),t.unbindTexture()}L.depthBuffer&&Fe(L)}function le(L){const A=L.textures;for(let K=0,ve=A.length;K<ve;K++){const _e=A[K];if(S(_e)){const me=R(L),qe=r.get(_e).__webglTexture;t.bindTexture(me,qe),_(me),t.unbindTexture()}}}const Be=[],H=[];function yt(L){if(L.samples>0){if(ft(L)===!1){const A=L.textures,K=L.width,ve=L.height;let _e=n.COLOR_BUFFER_BIT;const me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qe=r.get(L),be=A.length>1;if(be)for(let Oe=0;Oe<A.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Oe=0;Oe<A.length;Oe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(_e|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(_e|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,qe.__webglColorRenderbuffer[Oe]);const mt=r.get(A[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,K,ve,0,0,K,ve,_e,n.NEAREST),f===!0&&(Be.length=0,H.length=0,Be.push(n.COLOR_ATTACHMENT0+Oe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Be.push(me),H.push(me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Oe=0;Oe<A.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,qe.__webglColorRenderbuffer[Oe]);const mt=r.get(A[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,mt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&f){const A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ot(L){return Math.min(o.maxSamples,L.samples)}function ft(L){const A=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function je(L){const A=u.render.frame;m.get(L)!==A&&(m.set(L,A),L.update())}function lt(L,A){const K=L.colorSpace,ve=L.format,_e=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Po&&K!==Or&&(Et.getTransfer(K)===Lt?(ve!==yi||_e!==sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),A}function Xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=Q,this.resetTextureUnits=oe,this.setTexture2D=pe,this.setTexture2DArray=ce,this.setTexture3D=re,this.setTextureCube=z,this.rebindTextures=Qe,this.setupRenderTarget=At,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ft}function mD(n,e){function t(r,o=Or){let l;const u=Et.getTransfer(o);if(r===sr)return n.UNSIGNED_BYTE;if(r===hp)return n.UNSIGNED_SHORT_4_4_4_4;if(r===pp)return n.UNSIGNED_SHORT_5_5_5_1;if(r===ey)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===Q_)return n.BYTE;if(r===J_)return n.SHORT;if(r===La)return n.UNSIGNED_SHORT;if(r===fp)return n.INT;if(r===Ms)return n.UNSIGNED_INT;if(r===Ji)return n.FLOAT;if(r===Oa)return n.HALF_FLOAT;if(r===ty)return n.ALPHA;if(r===ny)return n.RGB;if(r===yi)return n.RGBA;if(r===iy)return n.LUMINANCE;if(r===ry)return n.LUMINANCE_ALPHA;if(r===vo)return n.DEPTH_COMPONENT;if(r===Ao)return n.DEPTH_STENCIL;if(r===sy)return n.RED;if(r===mp)return n.RED_INTEGER;if(r===oy)return n.RG;if(r===gp)return n.RG_INTEGER;if(r===vp)return n.RGBA_INTEGER;if(r===wu||r===Au||r===Cu||r===Ru)if(u===Lt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===wu)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Au)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ru)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===wu)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Au)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cu)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ru)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===eh||r===th||r===nh||r===ih)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===eh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===th)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===nh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ih)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rh||r===sh||r===oh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===rh||r===sh)return u===Lt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===oh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ah||r===lh||r===uh||r===ch||r===dh||r===fh||r===hh||r===ph||r===mh||r===gh||r===vh||r===xh||r===_h||r===yh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===ah)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===lh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===uh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ch)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===dh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===fh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===hh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ph)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===mh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===gh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===vh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===xh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===_h)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===yh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===bu||r===Sh||r===Mh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===bu)return u===Lt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Mh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ay||r===Eh||r===Th||r===wh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===bu)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Eh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Th)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===wh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===wo?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:t}}class gD extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class _u extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vD={type:"move"};class Tf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _u,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _u,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _u,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const c=this._targetRay,f=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,r),_=this._getHandJoint(h,E);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const m=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],v=m.position.distanceTo(g.position),y=.02,M=.005;h.inputState.pinching&&v>y+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&v<=y-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));c!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(vD)))}return c!==null&&(c.visible=o!==null),f!==null&&(f.visible=l!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new _u;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const xD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_D=`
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

}`;class yD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new kn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new ar({vertexShader:xD,fragmentShader:_D,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pi(new $u(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SD extends Do{constructor(e,t){super();const r=this;let o=null,l=1,u=null,c="local-floor",f=1,h=null,m=null,g=null,v=null,y=null,M=null;const E=new yD,S=t.getContextAttributes();let _=null,R=null;const b=[],w=[],k=new Rt;let I=null;const U=new oi;U.viewport=new Yt;const O=new oi;O.viewport=new Yt;const D=[U,O],C=new gD;let V=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let de=b[Z];return de===void 0&&(de=new Tf,b[Z]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Z){let de=b[Z];return de===void 0&&(de=new Tf,b[Z]=de),de.getGripSpace()},this.getHand=function(Z){let de=b[Z];return de===void 0&&(de=new Tf,b[Z]=de),de.getHandSpace()};function Q(Z){const de=w.indexOf(Z.inputSource);if(de===-1)return;const Ee=b[de];Ee!==void 0&&(Ee.update(Z.inputSource,Z.frame,h||u),Ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function fe(){o.removeEventListener("select",Q),o.removeEventListener("selectstart",Q),o.removeEventListener("selectend",Q),o.removeEventListener("squeeze",Q),o.removeEventListener("squeezestart",Q),o.removeEventListener("squeezeend",Q),o.removeEventListener("end",fe),o.removeEventListener("inputsourceschange",pe);for(let Z=0;Z<b.length;Z++){const de=w[Z];de!==null&&(w[Z]=null,b[Z].disconnect(de))}V=null,oe=null,E.reset(),e.setRenderTarget(_),y=null,v=null,g=null,o=null,R=null,Ie.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(k.width,k.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){l=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){c=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return g},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(Z){if(o=Z,o!==null){if(_=e.getRenderTarget(),o.addEventListener("select",Q),o.addEventListener("selectstart",Q),o.addEventListener("selectend",Q),o.addEventListener("squeeze",Q),o.addEventListener("squeezestart",Q),o.addEventListener("squeezeend",Q),o.addEventListener("end",fe),o.addEventListener("inputsourceschange",pe),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(k),o.renderState.layers===void 0){const de={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(o,t,de),o.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),R=new Es(y.framebufferWidth,y.framebufferHeight,{format:yi,type:sr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let de=null,Ee=null,Se=null;S.depth&&(Se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=S.stencil?Ao:vo,Ee=S.stencil?wo:Ms);const Re={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:l};g=new XRWebGLBinding(o,t),v=g.createProjectionLayer(Re),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),R=new Es(v.textureWidth,v.textureHeight,{format:yi,type:sr,depthTexture:new My(v.textureWidth,v.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(f),h=null,u=await o.requestReferenceSpace(c),Ie.setContext(o),Ie.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function pe(Z){for(let de=0;de<Z.removed.length;de++){const Ee=Z.removed[de],Se=w.indexOf(Ee);Se>=0&&(w[Se]=null,b[Se].disconnect(Ee))}for(let de=0;de<Z.added.length;de++){const Ee=Z.added[de];let Se=w.indexOf(Ee);if(Se===-1){for(let Fe=0;Fe<b.length;Fe++)if(Fe>=w.length){w.push(Ee),Se=Fe;break}else if(w[Fe]===null){w[Fe]=Ee,Se=Fe;break}if(Se===-1)break}const Re=b[Se];Re&&Re.connect(Ee)}}const ce=new ee,re=new ee;function z(Z,de,Ee){ce.setFromMatrixPosition(de.matrixWorld),re.setFromMatrixPosition(Ee.matrixWorld);const Se=ce.distanceTo(re),Re=de.projectionMatrix.elements,Fe=Ee.projectionMatrix.elements,Qe=Re[14]/(Re[10]-1),At=Re[14]/(Re[10]+1),le=(Re[9]+1)/Re[5],Be=(Re[9]-1)/Re[5],H=(Re[8]-1)/Re[0],yt=(Fe[8]+1)/Fe[0],ot=Qe*H,ft=Qe*yt,je=Se/(-H+yt),lt=je*-H;if(de.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(lt),Z.translateZ(je),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Re[10]===-1)Z.projectionMatrix.copy(de.projectionMatrix),Z.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Xe=Qe+je,L=At+je,A=ot-lt,K=ft+(Se-lt),ve=le*At/L*Xe,_e=Be*At/L*Xe;Z.projectionMatrix.makePerspective(A,K,ve,_e,Xe,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ue(Z,de){de===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(de.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(o===null)return;let de=Z.near,Ee=Z.far;E.texture!==null&&(E.depthNear>0&&(de=E.depthNear),E.depthFar>0&&(Ee=E.depthFar)),C.near=O.near=U.near=de,C.far=O.far=U.far=Ee,(V!==C.near||oe!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),V=C.near,oe=C.far),U.layers.mask=Z.layers.mask|2,O.layers.mask=Z.layers.mask|4,C.layers.mask=U.layers.mask|O.layers.mask;const Se=Z.parent,Re=C.cameras;ue(C,Se);for(let Fe=0;Fe<Re.length;Fe++)ue(Re[Fe],Se);Re.length===2?z(C,U,O):C.projectionMatrix.copy(U.projectionMatrix),se(Z,C,Se)};function se(Z,de,Ee){Ee===null?Z.matrix.copy(de.matrixWorld):(Z.matrix.copy(Ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(de.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(de.projectionMatrix),Z.projectionMatrixInverse.copy(de.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ah*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&y===null))return f},this.setFoveation=function(Z){f=Z,v!==null&&(v.fixedFoveation=Z),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=Z)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(C)};let B=null;function ie(Z,de){if(m=de.getViewerPose(h||u),M=de,m!==null){const Ee=m.views;y!==null&&(e.setRenderTargetFramebuffer(R,y.framebuffer),e.setRenderTarget(R));let Se=!1;Ee.length!==C.cameras.length&&(C.cameras.length=0,Se=!0);for(let Fe=0;Fe<Ee.length;Fe++){const Qe=Ee[Fe];let At=null;if(y!==null)At=y.getViewport(Qe);else{const Be=g.getViewSubImage(v,Qe);At=Be.viewport,Fe===0&&(e.setRenderTargetTextures(R,Be.colorTexture,v.ignoreDepthValues?void 0:Be.depthStencilTexture),e.setRenderTarget(R))}let le=D[Fe];le===void 0&&(le=new oi,le.layers.enable(Fe),le.viewport=new Yt,D[Fe]=le),le.matrix.fromArray(Qe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Qe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(At.x,At.y,At.width,At.height),Fe===0&&(C.matrix.copy(le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Se===!0&&C.cameras.push(le)}const Re=o.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Fe=g.getDepthInformation(Ee[0]);Fe&&Fe.isValid&&Fe.texture&&E.init(e,Fe,o.renderState)}}for(let Ee=0;Ee<b.length;Ee++){const Se=w[Ee],Re=b[Ee];Se!==null&&Re!==void 0&&Re.update(Se,de,h||u)}B&&B(Z,de),de.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:de}),M=null}const Ie=new Sy;Ie.setAnimationLoop(ie),this.setAnimationLoop=function(Z){B=Z},this.dispose=function(){}}}const ds=new or,MD=new Zt;function ED(n,e){function t(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,vy(n)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function o(S,_,R,b,w){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(S,_):_.isMeshToonMaterial?(l(S,_),g(S,_)):_.isMeshPhongMaterial?(l(S,_),m(S,_)):_.isMeshStandardMaterial?(l(S,_),v(S,_),_.isMeshPhysicalMaterial&&y(S,_,w)):_.isMeshMatcapMaterial?(l(S,_),M(S,_)):_.isMeshDepthMaterial?l(S,_):_.isMeshDistanceMaterial?(l(S,_),E(S,_)):_.isMeshNormalMaterial?l(S,_):_.isLineBasicMaterial?(u(S,_),_.isLineDashedMaterial&&c(S,_)):_.isPointsMaterial?f(S,_,R,b):_.isSpriteMaterial?h(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,t(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===On&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,t(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===On&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,t(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,t(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const R=e.get(_),b=R.envMap,w=R.envMapRotation;b&&(S.envMap.value=b,ds.copy(w),ds.x*=-1,ds.y*=-1,ds.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),S.envMapRotation.value.setFromMatrix4(MD.makeRotationFromEuler(ds)),S.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,S.aoMapTransform))}function u(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform))}function c(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function f(S,_,R,b){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*R,S.scale.value=b*.5,_.map&&(S.map.value=_.map,t(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function h(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function m(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function g(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function v(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function y(S,_,R){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===On&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=R.texture,S.transmissionSamplerSize.value.set(R.width,R.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,_){_.matcap&&(S.matcap.value=_.matcap)}function E(S,_){const R=e.get(_).light;S.referencePosition.value.setFromMatrixPosition(R.matrixWorld),S.nearDistance.value=R.shadow.camera.near,S.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function TD(n,e,t,r){let o={},l={},u=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function f(R,b){const w=b.program;r.uniformBlockBinding(R,w)}function h(R,b){let w=o[R.id];w===void 0&&(M(R),w=m(R),o[R.id]=w,R.addEventListener("dispose",S));const k=b.program;r.updateUBOMapping(R,k);const I=e.render.frame;l[R.id]!==I&&(v(R),l[R.id]=I)}function m(R){const b=g();R.__bindingPointIndex=b;const w=n.createBuffer(),k=R.__size,I=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,k,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,w),w}function g(){for(let R=0;R<c;R++)if(u.indexOf(R)===-1)return u.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(R){const b=o[R.id],w=R.uniforms,k=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let I=0,U=w.length;I<U;I++){const O=Array.isArray(w[I])?w[I]:[w[I]];for(let D=0,C=O.length;D<C;D++){const V=O[D];if(y(V,I,D,k)===!0){const oe=V.__offset,Q=Array.isArray(V.value)?V.value:[V.value];let fe=0;for(let pe=0;pe<Q.length;pe++){const ce=Q[pe],re=E(ce);typeof ce=="number"||typeof ce=="boolean"?(V.__data[0]=ce,n.bufferSubData(n.UNIFORM_BUFFER,oe+fe,V.__data)):ce.isMatrix3?(V.__data[0]=ce.elements[0],V.__data[1]=ce.elements[1],V.__data[2]=ce.elements[2],V.__data[3]=0,V.__data[4]=ce.elements[3],V.__data[5]=ce.elements[4],V.__data[6]=ce.elements[5],V.__data[7]=0,V.__data[8]=ce.elements[6],V.__data[9]=ce.elements[7],V.__data[10]=ce.elements[8],V.__data[11]=0):(ce.toArray(V.__data,fe),fe+=re.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,oe,V.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function y(R,b,w,k){const I=R.value,U=b+"_"+w;if(k[U]===void 0)return typeof I=="number"||typeof I=="boolean"?k[U]=I:k[U]=I.clone(),!0;{const O=k[U];if(typeof I=="number"||typeof I=="boolean"){if(O!==I)return k[U]=I,!0}else if(O.equals(I)===!1)return O.copy(I),!0}return!1}function M(R){const b=R.uniforms;let w=0;const k=16;for(let U=0,O=b.length;U<O;U++){const D=Array.isArray(b[U])?b[U]:[b[U]];for(let C=0,V=D.length;C<V;C++){const oe=D[C],Q=Array.isArray(oe.value)?oe.value:[oe.value];for(let fe=0,pe=Q.length;fe<pe;fe++){const ce=Q[fe],re=E(ce),z=w%k,ue=z%re.boundary,se=z+ue;w+=ue,se!==0&&k-se<re.storage&&(w+=k-se),oe.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),oe.__offset=w,w+=re.storage}}}const I=w%k;return I>0&&(w+=k-I),R.__size=w,R.__cache={},this}function E(R){const b={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(b.boundary=4,b.storage=4):R.isVector2?(b.boundary=8,b.storage=8):R.isVector3||R.isColor?(b.boundary=16,b.storage=12):R.isVector4?(b.boundary=16,b.storage=16):R.isMatrix3?(b.boundary=48,b.storage=48):R.isMatrix4?(b.boundary=64,b.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),b}function S(R){const b=R.target;b.removeEventListener("dispose",S);const w=u.indexOf(b.__bindingPointIndex);u.splice(w,1),n.deleteBuffer(o[b.id]),delete o[b.id],delete l[b.id]}function _(){for(const R in o)n.deleteBuffer(o[R]);u=[],o={},l={}}return{bind:f,update:h,dispose:_}}class wD{constructor(e={}){const{canvas:t=dC(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:c=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=u;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,_=null;const R=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=si,this.toneMapping=Br,this.toneMappingExposure=1;const w=this;let k=!1,I=0,U=0,O=null,D=-1,C=null;const V=new Yt,oe=new Yt;let Q=null;const fe=new Nt(0);let pe=0,ce=t.width,re=t.height,z=1,ue=null,se=null;const B=new Yt(0,0,ce,re),ie=new Yt(0,0,ce,re);let Ie=!1;const Z=new yy;let de=!1,Ee=!1;const Se=new Zt,Re=new Zt,Fe=new ee,Qe=new Yt,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Be(){return O===null?z:1}let H=r;function yt(P,X){return t.getContext(P,X)}try{const P={alpha:!0,depth:o,stencil:l,antialias:c,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dp}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Le,!1),H===null){const X="webgl2";if(H=yt(X,P),H===null)throw yt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ot,ft,je,lt,Xe,L,A,K,ve,_e,me,qe,be,Oe,mt,Te,ze,tt,it,Ve,gt,ut,Pt,j;function Pe(){ot=new PP(H),ot.init(),ut=new mD(H,ot),ft=new EP(H,ot,e,ut),je=new fD(H,ot),ft.reverseDepthBuffer&&v&&je.buffers.depth.setReversed(!0),lt=new NP(H),Xe=new Z2,L=new pD(H,ot,je,Xe,ft,ut,lt),A=new wP(w),K=new bP(w),ve=new BC(H),Pt=new SP(H,ve),_e=new DP(H,ve,lt,Pt),me=new UP(H,_e,ve,lt),it=new IP(H,ft,L),Te=new TP(Xe),qe=new K2(w,A,K,ot,ft,Pt,Te),be=new ED(w,Xe),Oe=new J2,mt=new sD(ot),tt=new yP(w,A,K,je,me,y,f),ze=new cD(w,me,ft),j=new TD(H,lt,ft,je),Ve=new MP(H,ot,lt),gt=new LP(H,ot,lt),lt.programs=qe.programs,w.capabilities=ft,w.extensions=ot,w.properties=Xe,w.renderLists=Oe,w.shadowMap=ze,w.state=je,w.info=lt}Pe();const ae=new SD(w,H);this.xr=ae,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const P=ot.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ot.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(ce,re,!1))},this.getSize=function(P){return P.set(ce,re)},this.setSize=function(P,X,te=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ce=P,re=X,t.width=Math.floor(P*z),t.height=Math.floor(X*z),te===!0&&(t.style.width=P+"px",t.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(ce*z,re*z).floor()},this.setDrawingBufferSize=function(P,X,te){ce=P,re=X,z=te,t.width=Math.floor(P*te),t.height=Math.floor(X*te),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(V)},this.getViewport=function(P){return P.copy(B)},this.setViewport=function(P,X,te,ne){P.isVector4?B.set(P.x,P.y,P.z,P.w):B.set(P,X,te,ne),je.viewport(V.copy(B).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(ie)},this.setScissor=function(P,X,te,ne){P.isVector4?ie.set(P.x,P.y,P.z,P.w):ie.set(P,X,te,ne),je.scissor(oe.copy(ie).multiplyScalar(z).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(P){je.setScissorTest(Ie=P)},this.setOpaqueSort=function(P){ue=P},this.setTransparentSort=function(P){se=P},this.getClearColor=function(P){return P.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(P=!0,X=!0,te=!0){let ne=0;if(P){let q=!1;if(O!==null){const Ce=O.texture.format;q=Ce===vp||Ce===gp||Ce===mp}if(q){const Ce=O.texture.type,we=Ce===sr||Ce===Ms||Ce===La||Ce===wo||Ce===hp||Ce===pp,Ye=tt.getClearColor(),Ge=tt.getClearAlpha(),rt=Ye.r,at=Ye.g,$e=Ye.b;we?(M[0]=rt,M[1]=at,M[2]=$e,M[3]=Ge,H.clearBufferuiv(H.COLOR,0,M)):(E[0]=rt,E[1]=at,E[2]=$e,E[3]=Ge,H.clearBufferiv(H.COLOR,0,E))}else ne|=H.COLOR_BUFFER_BIT}X&&(ne|=H.DEPTH_BUFFER_BIT),te&&(ne|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Oe.dispose(),mt.dispose(),Xe.dispose(),A.dispose(),K.dispose(),me.dispose(),Pt.dispose(),j.dispose(),qe.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ws),ae.removeEventListener("sessionend",lr),Ui.stop()};function ge(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const P=lt.autoReset,X=ze.enabled,te=ze.autoUpdate,ne=ze.needsUpdate,q=ze.type;Pe(),lt.autoReset=P,ze.enabled=X,ze.autoUpdate=te,ze.needsUpdate=ne,ze.type=q}function Le(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ct(P){const X=P.target;X.removeEventListener("dispose",ct),Ot(X)}function Ot(P){Qt(P),Xe.remove(P)}function Qt(P){const X=Xe.get(P).programs;X!==void 0&&(X.forEach(function(te){qe.releaseProgram(te)}),P.isShaderMaterial&&qe.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,te,ne,q,Ce){X===null&&(X=At);const we=q.isMesh&&q.matrixWorld.determinant()<0,Ye=Wa(P,X,te,ne,q);je.setMaterial(ne,we);let Ge=te.index,rt=1;if(ne.wireframe===!0){if(Ge=_e.getWireframeAttribute(te),Ge===void 0)return;rt=2}const at=te.drawRange,$e=te.attributes.position;let _t=at.start*rt,Ct=(at.start+at.count)*rt;Ce!==null&&(_t=Math.max(_t,Ce.start*rt),Ct=Math.min(Ct,(Ce.start+Ce.count)*rt)),Ge!==null?(_t=Math.max(_t,0),Ct=Math.min(Ct,Ge.count)):$e!=null&&(_t=Math.max(_t,0),Ct=Math.min(Ct,$e.count));const xt=Ct-_t;if(xt<0||xt===1/0)return;Pt.setup(q,ne,Ye,te,Ge);let fn,dt=Ve;if(Ge!==null&&(fn=ve.get(Ge),dt=gt,dt.setIndex(fn)),q.isMesh)ne.wireframe===!0?(je.setLineWidth(ne.wireframeLinewidth*Be()),dt.setMode(H.LINES)):dt.setMode(H.TRIANGLES);else if(q.isLine){let Ze=ne.linewidth;Ze===void 0&&(Ze=1),je.setLineWidth(Ze*Be()),q.isLineSegments?dt.setMode(H.LINES):q.isLineLoop?dt.setMode(H.LINE_LOOP):dt.setMode(H.LINE_STRIP)}else q.isPoints?dt.setMode(H.POINTS):q.isSprite&&dt.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)dt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ze=q._multiDrawStarts,ai=q._multiDrawCounts,Tt=q._multiDrawCount,hn=Ge?ve.get(Ge).bytesPerElement:1,li=Xe.get(ne).currentProgram.getUniforms();for(let Jt=0;Jt<Tt;Jt++)li.setValue(H,"_gl_DrawID",Jt),dt.render(Ze[Jt]/hn,ai[Jt])}else if(q.isInstancedMesh)dt.renderInstances(_t,xt,q.count);else if(te.isInstancedBufferGeometry){const Ze=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ai=Math.min(te.instanceCount,Ze);dt.renderInstances(_t,xt,ai)}else dt.render(_t,xt)};function St(P,X,te){P.transparent===!0&&P.side===Qi&&P.forceSinglePass===!1?(P.side=On,P.needsUpdate=!0,As(P,X,te),P.side=Hr,P.needsUpdate=!0,As(P,X,te),P.side=Qi):As(P,X,te)}this.compile=function(P,X,te=null){te===null&&(te=P),_=mt.get(te),_.init(X),b.push(_),te.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),P!==te&&P.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights();const ne=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ce=q.material;if(Ce)if(Array.isArray(Ce))for(let we=0;we<Ce.length;we++){const Ye=Ce[we];St(Ye,te,q),ne.add(Ye)}else St(Ce,te,q),ne.add(Ce)}),b.pop(),_=null,ne},this.compileAsync=function(P,X,te=null){const ne=this.compile(P,X,te);return new Promise(q=>{function Ce(){if(ne.forEach(function(we){Xe.get(we).currentProgram.isReady()&&ne.delete(we)}),ne.size===0){q(P);return}setTimeout(Ce,10)}ot.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Cn=null;function Mn(P){Cn&&Cn(P)}function ws(){Ui.stop()}function lr(){Ui.start()}const Ui=new Sy;Ui.setAnimationLoop(Mn),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(P){Cn=P,ae.setAnimationLoop(P),P===null?Ui.stop():Ui.start()},ae.addEventListener("sessionstart",ws),ae.addEventListener("sessionend",lr),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(X),X=ae.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,X,O),_=mt.get(P,b.length),_.init(X),b.push(_),Re.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Z.setFromProjectionMatrix(Re),Ee=this.localClippingEnabled,de=Te.init(this.clippingPlanes,Ee),S=Oe.get(P,R.length),S.init(),R.push(S),ae.enabled===!0&&ae.isPresenting===!0){const Ce=w.xr.getDepthSensingMesh();Ce!==null&&Fi(Ce,X,-1/0,w.sortObjects)}Fi(P,X,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(ue,se),le=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,le&&tt.addToRenderList(S,P),this.info.render.frame++,de===!0&&Te.beginShadows();const te=_.state.shadowsArray;ze.render(te,P,X),de===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=S.opaque,q=S.transmissive;if(_.setupLights(),X.isArrayCamera){const Ce=X.cameras;if(q.length>0)for(let we=0,Ye=Ce.length;we<Ye;we++){const Ge=Ce[we];Xr(ne,q,P,Ge)}le&&tt.render(P);for(let we=0,Ye=Ce.length;we<Ye;we++){const Ge=Ce[we];jr(S,P,Ge,Ge.viewport)}}else q.length>0&&Xr(ne,q,P,X),le&&tt.render(P),jr(S,P,X);O!==null&&(L.updateMultisampleRenderTarget(O),L.updateRenderTargetMipmap(O)),P.isScene===!0&&P.onAfterRender(w,P,X),Pt.resetDefaultState(),D=-1,C=null,b.pop(),b.length>0?(_=b[b.length-1],de===!0&&Te.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,R.pop(),R.length>0?S=R[R.length-1]:S=null};function Fi(P,X,te,ne){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)te=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)_.pushLight(P),P.castShadow&&_.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){ne&&Qe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Re);const we=me.update(P),Ye=P.material;Ye.visible&&S.push(P,we,Ye,te,Qe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){const we=me.update(P),Ye=P.material;if(ne&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Qe.copy(P.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Qe.copy(we.boundingSphere.center)),Qe.applyMatrix4(P.matrixWorld).applyMatrix4(Re)),Array.isArray(Ye)){const Ge=we.groups;for(let rt=0,at=Ge.length;rt<at;rt++){const $e=Ge[rt],_t=Ye[$e.materialIndex];_t&&_t.visible&&S.push(P,we,_t,te,Qe.z,$e)}}else Ye.visible&&S.push(P,we,Ye,te,Qe.z,null)}}const Ce=P.children;for(let we=0,Ye=Ce.length;we<Ye;we++)Fi(Ce[we],X,te,ne)}function jr(P,X,te,ne){const q=P.opaque,Ce=P.transmissive,we=P.transparent;_.setupLightsView(te),de===!0&&Te.setGlobalState(w.clippingPlanes,te),ne&&je.viewport(V.copy(ne)),q.length>0&&ur(q,X,te),Ce.length>0&&ur(Ce,X,te),we.length>0&&ur(we,X,te),je.buffers.depth.setTest(!0),je.buffers.depth.setMask(!0),je.buffers.color.setMask(!0),je.setPolygonOffset(!1)}function Xr(P,X,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ne.id]===void 0&&(_.state.transmissionRenderTarget[ne.id]=new Es(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Oa:sr,minFilter:ys,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));const Ce=_.state.transmissionRenderTarget[ne.id],we=ne.viewport||V;Ce.setSize(we.z,we.w);const Ye=w.getRenderTarget();w.setRenderTarget(Ce),w.getClearColor(fe),pe=w.getClearAlpha(),pe<1&&w.setClearColor(16777215,.5),w.clear(),le&&tt.render(te);const Ge=w.toneMapping;w.toneMapping=Br;const rt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),_.setupLightsView(ne),de===!0&&Te.setGlobalState(w.clippingPlanes,ne),ur(P,te,ne),L.updateMultisampleRenderTarget(Ce),L.updateRenderTargetMipmap(Ce),ot.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let $e=0,_t=X.length;$e<_t;$e++){const Ct=X[$e],xt=Ct.object,fn=Ct.geometry,dt=Ct.material,Ze=Ct.group;if(dt.side===Qi&&xt.layers.test(ne.layers)){const ai=dt.side;dt.side=On,dt.needsUpdate=!0,Ha(xt,te,ne,fn,dt,Ze),dt.side=ai,dt.needsUpdate=!0,at=!0}}at===!0&&(L.updateMultisampleRenderTarget(Ce),L.updateRenderTargetMipmap(Ce))}w.setRenderTarget(Ye),w.setClearColor(fe,pe),rt!==void 0&&(ne.viewport=rt),w.toneMapping=Ge}function ur(P,X,te){const ne=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Ce=P.length;q<Ce;q++){const we=P[q],Ye=we.object,Ge=we.geometry,rt=ne===null?we.material:ne,at=we.group;Ye.layers.test(te.layers)&&Ha(Ye,X,te,Ge,rt,at)}}function Ha(P,X,te,ne,q,Ce){P.onBeforeRender(w,X,te,ne,q,Ce),P.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(w,X,te,ne,P,Ce),q.transparent===!0&&q.side===Qi&&q.forceSinglePass===!1?(q.side=On,q.needsUpdate=!0,w.renderBufferDirect(te,X,ne,q,P,Ce),q.side=Hr,q.needsUpdate=!0,w.renderBufferDirect(te,X,ne,q,P,Ce),q.side=Qi):w.renderBufferDirect(te,X,ne,q,P,Ce),P.onAfterRender(w,X,te,ne,q,Ce)}function As(P,X,te){X.isScene!==!0&&(X=At);const ne=Xe.get(P),q=_.state.lights,Ce=_.state.shadowsArray,we=q.state.version,Ye=qe.getParameters(P,q.state,Ce,X,te),Ge=qe.getProgramCacheKey(Ye);let rt=ne.programs;ne.environment=P.isMeshStandardMaterial?X.environment:null,ne.fog=X.fog,ne.envMap=(P.isMeshStandardMaterial?K:A).get(P.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,rt===void 0&&(P.addEventListener("dispose",ct),rt=new Map,ne.programs=rt);let at=rt.get(Ge);if(at!==void 0){if(ne.currentProgram===at&&ne.lightsStateVersion===we)return Mi(P,Ye),at}else Ye.uniforms=qe.getUniforms(P),P.onBeforeCompile(Ye,w),at=qe.acquireProgram(Ye,Ge),rt.set(Ge,at),ne.uniforms=Ye.uniforms;const $e=ne.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&($e.clippingPlanes=Te.uniform),Mi(P,Ye),ne.needsLights=Zu(P),ne.lightsStateVersion=we,ne.needsLights&&($e.ambientLightColor.value=q.state.ambient,$e.lightProbe.value=q.state.probe,$e.directionalLights.value=q.state.directional,$e.directionalLightShadows.value=q.state.directionalShadow,$e.spotLights.value=q.state.spot,$e.spotLightShadows.value=q.state.spotShadow,$e.rectAreaLights.value=q.state.rectArea,$e.ltc_1.value=q.state.rectAreaLTC1,$e.ltc_2.value=q.state.rectAreaLTC2,$e.pointLights.value=q.state.point,$e.pointLightShadows.value=q.state.pointShadow,$e.hemisphereLights.value=q.state.hemi,$e.directionalShadowMap.value=q.state.directionalShadowMap,$e.directionalShadowMatrix.value=q.state.directionalShadowMatrix,$e.spotShadowMap.value=q.state.spotShadowMap,$e.spotLightMatrix.value=q.state.spotLightMatrix,$e.spotLightMap.value=q.state.spotLightMap,$e.pointShadowMap.value=q.state.pointShadowMap,$e.pointShadowMatrix.value=q.state.pointShadowMatrix),ne.currentProgram=at,ne.uniformsList=null,at}function Ga(P){if(P.uniformsList===null){const X=P.currentProgram.getUniforms();P.uniformsList=Pu.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Mi(P,X){const te=Xe.get(P);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function Wa(P,X,te,ne,q){X.isScene!==!0&&(X=At),L.resetTextureUnits();const Ce=X.fog,we=ne.isMeshStandardMaterial?X.environment:null,Ye=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Po,Ge=(ne.isMeshStandardMaterial?K:A).get(ne.envMap||we),rt=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,at=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),$e=!!te.morphAttributes.position,_t=!!te.morphAttributes.normal,Ct=!!te.morphAttributes.color;let xt=Br;ne.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(xt=w.toneMapping);const fn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,dt=fn!==void 0?fn.length:0,Ze=Xe.get(ne),ai=_.state.lights;if(de===!0&&(Ee===!0||P!==C)){const En=P===C&&ne.id===D;Te.setState(ne,P,En)}let Tt=!1;ne.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==ai.state.version||Ze.outputColorSpace!==Ye||q.isBatchedMesh&&Ze.batching===!1||!q.isBatchedMesh&&Ze.batching===!0||q.isBatchedMesh&&Ze.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ze.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ze.instancing===!1||!q.isInstancedMesh&&Ze.instancing===!0||q.isSkinnedMesh&&Ze.skinning===!1||!q.isSkinnedMesh&&Ze.skinning===!0||q.isInstancedMesh&&Ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ze.instancingMorph===!1&&q.morphTexture!==null||Ze.envMap!==Ge||ne.fog===!0&&Ze.fog!==Ce||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Te.numPlanes||Ze.numIntersection!==Te.numIntersection)||Ze.vertexAlphas!==rt||Ze.vertexTangents!==at||Ze.morphTargets!==$e||Ze.morphNormals!==_t||Ze.morphColors!==Ct||Ze.toneMapping!==xt||Ze.morphTargetsCount!==dt)&&(Tt=!0):(Tt=!0,Ze.__version=ne.version);let hn=Ze.currentProgram;Tt===!0&&(hn=As(ne,X,q));let li=!1,Jt=!1,Ei=!1;const It=hn.getUniforms(),Yn=Ze.uniforms;if(je.useProgram(hn.program)&&(li=!0,Jt=!0,Ei=!0),ne.id!==D&&(D=ne.id,Jt=!0),li||C!==P){je.buffers.depth.getReversed()?(Se.copy(P.projectionMatrix),hC(Se),pC(Se),It.setValue(H,"projectionMatrix",Se)):It.setValue(H,"projectionMatrix",P.projectionMatrix),It.setValue(H,"viewMatrix",P.matrixWorldInverse);const $n=It.map.cameraPosition;$n!==void 0&&$n.setValue(H,Fe.setFromMatrixPosition(P.matrixWorld)),ft.logarithmicDepthBuffer&&It.setValue(H,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&It.setValue(H,"isOrthographic",P.isOrthographicCamera===!0),C!==P&&(C=P,Jt=!0,Ei=!0)}if(q.isSkinnedMesh){It.setOptional(H,q,"bindMatrix"),It.setOptional(H,q,"bindMatrixInverse");const En=q.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),It.setValue(H,"boneTexture",En.boneTexture,L))}q.isBatchedMesh&&(It.setOptional(H,q,"batchingTexture"),It.setValue(H,"batchingTexture",q._matricesTexture,L),It.setOptional(H,q,"batchingIdTexture"),It.setValue(H,"batchingIdTexture",q._indirectTexture,L),It.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&It.setValue(H,"batchingColorTexture",q._colorsTexture,L));const Oi=te.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&it.update(q,te,hn),(Jt||Ze.receiveShadow!==q.receiveShadow)&&(Ze.receiveShadow=q.receiveShadow,It.setValue(H,"receiveShadow",q.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Yn.envMap.value=Ge,Yn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&X.environment!==null&&(Yn.envMapIntensity.value=X.environmentIntensity),Jt&&(It.setValue(H,"toneMappingExposure",w.toneMappingExposure),Ze.needsLights&&ja(Yn,Ei),Ce&&ne.fog===!0&&be.refreshFogUniforms(Yn,Ce),be.refreshMaterialUniforms(Yn,ne,z,re,_.state.transmissionRenderTarget[P.id]),Pu.upload(H,Ga(Ze),Yn,L)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Pu.upload(H,Ga(Ze),Yn,L),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&It.setValue(H,"center",q.center),It.setValue(H,"modelViewMatrix",q.modelViewMatrix),It.setValue(H,"normalMatrix",q.normalMatrix),It.setValue(H,"modelMatrix",q.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const En=ne.uniformsGroups;for(let $n=0,Rn=En.length;$n<Rn;$n++){const Xa=En[$n];j.update(Xa,hn),j.bind(Xa,hn)}}return hn}function ja(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Zu(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,X,te){Xe.get(P.texture).__webglTexture=X,Xe.get(P.depthTexture).__webglTexture=te;const ne=Xe.get(P);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,X){const te=Xe.get(P);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,te=0){O=P,I=X,U=te;let ne=!0,q=null,Ce=!1,we=!1;if(P){const Ge=Xe.get(P);if(Ge.__useDefaultFramebuffer!==void 0)je.bindFramebuffer(H.FRAMEBUFFER,null),ne=!1;else if(Ge.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(Ge.__hasExternalTextures)L.rebindTextures(P,Xe.get(P.texture).__webglTexture,Xe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const $e=P.depthTexture;if(Ge.__boundDepthTexture!==$e){if($e!==null&&Xe.has($e)&&(P.width!==$e.image.width||P.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}const rt=P.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(we=!0);const at=Xe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(at[X])?q=at[X][te]:q=at[X],Ce=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?q=Xe.get(P).__webglMultisampledFramebuffer:Array.isArray(at)?q=at[te]:q=at,V.copy(P.viewport),oe.copy(P.scissor),Q=P.scissorTest}else V.copy(B).multiplyScalar(z).floor(),oe.copy(ie).multiplyScalar(z).floor(),Q=Ie;if(je.bindFramebuffer(H.FRAMEBUFFER,q)&&ne&&je.drawBuffers(P,q),je.viewport(V),je.scissor(oe),je.setScissorTest(Q),Ce){const Ge=Xe.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ge.__webglTexture,te)}else if(we){const Ge=Xe.get(P.texture),rt=X||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ge.__webglTexture,te||0,rt)}D=-1},this.readRenderTargetPixels=function(P,X,te,ne,q,Ce,we){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&we!==void 0&&(Ye=Ye[we]),Ye){je.bindFramebuffer(H.FRAMEBUFFER,Ye);try{const Ge=P.texture,rt=Ge.format,at=Ge.type;if(!ft.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-ne&&te>=0&&te<=P.height-q&&H.readPixels(X,te,ne,q,ut.convert(rt),ut.convert(at),Ce)}finally{const Ge=O!==null?Xe.get(O).__webglFramebuffer:null;je.bindFramebuffer(H.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(P,X,te,ne,q,Ce,we){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&we!==void 0&&(Ye=Ye[we]),Ye){const Ge=P.texture,rt=Ge.format,at=Ge.type;if(!ft.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=P.width-ne&&te>=0&&te<=P.height-q){je.bindFramebuffer(H.FRAMEBUFFER,Ye);const $e=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,$e),H.bufferData(H.PIXEL_PACK_BUFFER,Ce.byteLength,H.STREAM_READ),H.readPixels(X,te,ne,q,ut.convert(rt),ut.convert(at),0);const _t=O!==null?Xe.get(O).__webglFramebuffer:null;je.bindFramebuffer(H.FRAMEBUFFER,_t);const Ct=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await fC(H,Ct,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,$e),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ce),H.deleteBuffer($e),H.deleteSync(Ct),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,X=null,te=0){P.isTexture!==!0&&(ya("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,P=arguments[1]);const ne=Math.pow(2,-te),q=Math.floor(P.image.width*ne),Ce=Math.floor(P.image.height*ne),we=X!==null?X.x:0,Ye=X!==null?X.y:0;L.setTexture2D(P,0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,we,Ye,q,Ce),je.unbindTexture()},this.copyTextureToTexture=function(P,X,te=null,ne=null,q=0){P.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,P=arguments[1],X=arguments[2],q=arguments[3]||0,te=null);let Ce,we,Ye,Ge,rt,at,$e,_t,Ct;const xt=P.isCompressedTexture?P.mipmaps[q]:P.image;te!==null?(Ce=te.max.x-te.min.x,we=te.max.y-te.min.y,Ye=te.isBox3?te.max.z-te.min.z:1,Ge=te.min.x,rt=te.min.y,at=te.isBox3?te.min.z:0):(Ce=xt.width,we=xt.height,Ye=xt.depth||1,Ge=0,rt=0,at=0),ne!==null?($e=ne.x,_t=ne.y,Ct=ne.z):($e=0,_t=0,Ct=0);const fn=ut.convert(X.format),dt=ut.convert(X.type);let Ze;X.isData3DTexture?(L.setTexture3D(X,0),Ze=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(L.setTexture2DArray(X,0),Ze=H.TEXTURE_2D_ARRAY):(L.setTexture2D(X,0),Ze=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);const ai=H.getParameter(H.UNPACK_ROW_LENGTH),Tt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),hn=H.getParameter(H.UNPACK_SKIP_PIXELS),li=H.getParameter(H.UNPACK_SKIP_ROWS),Jt=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,xt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ge),H.pixelStorei(H.UNPACK_SKIP_ROWS,rt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,at);const Ei=P.isDataArrayTexture||P.isData3DTexture,It=X.isDataArrayTexture||X.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Yn=Xe.get(P),Oi=Xe.get(X),En=Xe.get(Yn.__renderTarget),$n=Xe.get(Oi.__renderTarget);je.bindFramebuffer(H.READ_FRAMEBUFFER,En.__webglFramebuffer),je.bindFramebuffer(H.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Rn=0;Rn<Ye;Rn++)Ei&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.get(P).__webglTexture,q,at+Rn),P.isDepthTexture?(It&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.get(X).__webglTexture,q,Ct+Rn),H.blitFramebuffer(Ge,rt,Ce,we,$e,_t,Ce,we,H.DEPTH_BUFFER_BIT,H.NEAREST)):It?H.copyTexSubImage3D(Ze,q,$e,_t,Ct+Rn,Ge,rt,Ce,we):H.copyTexSubImage2D(Ze,q,$e,_t,Ct+Rn,Ge,rt,Ce,we);je.bindFramebuffer(H.READ_FRAMEBUFFER,null),je.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else It?P.isDataTexture||P.isData3DTexture?H.texSubImage3D(Ze,q,$e,_t,Ct,Ce,we,Ye,fn,dt,xt.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(Ze,q,$e,_t,Ct,Ce,we,Ye,fn,xt.data):H.texSubImage3D(Ze,q,$e,_t,Ct,Ce,we,Ye,fn,dt,xt):P.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,q,$e,_t,Ce,we,fn,dt,xt.data):P.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,q,$e,_t,xt.width,xt.height,fn,xt.data):H.texSubImage2D(H.TEXTURE_2D,q,$e,_t,Ce,we,fn,dt,xt);H.pixelStorei(H.UNPACK_ROW_LENGTH,ai),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,hn),H.pixelStorei(H.UNPACK_SKIP_ROWS,li),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Jt),q===0&&X.generateMipmaps&&H.generateMipmap(Ze),je.unbindTexture()},this.copyTextureToTexture3D=function(P,X,te=null,ne=null,q=0){return P.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,P=arguments[2],X=arguments[3],q=arguments[4]||0),ya('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,X,te,ne,q)},this.initRenderTarget=function(P){Xe.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),je.unbindTexture()},this.resetState=function(){I=0,U=0,O=null,je.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}class AD extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new or,this.environmentIntensity=1,this.environmentRotation=new or,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class yp extends Wr{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};const l=[],u=[];c(o),h(r),m(),this.setAttribute("position",new Ii(l,3)),this.setAttribute("normal",new Ii(l.slice(),3)),this.setAttribute("uv",new Ii(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function c(R){const b=new ee,w=new ee,k=new ee;for(let I=0;I<t.length;I+=3)y(t[I+0],b),y(t[I+1],w),y(t[I+2],k),f(b,w,k,R)}function f(R,b,w,k){const I=k+1,U=[];for(let O=0;O<=I;O++){U[O]=[];const D=R.clone().lerp(w,O/I),C=b.clone().lerp(w,O/I),V=I-O;for(let oe=0;oe<=V;oe++)oe===0&&O===I?U[O][oe]=D:U[O][oe]=D.clone().lerp(C,oe/V)}for(let O=0;O<I;O++)for(let D=0;D<2*(I-O)-1;D++){const C=Math.floor(D/2);D%2===0?(v(U[O][C+1]),v(U[O+1][C]),v(U[O][C])):(v(U[O][C+1]),v(U[O+1][C+1]),v(U[O+1][C]))}}function h(R){const b=new ee;for(let w=0;w<l.length;w+=3)b.x=l[w+0],b.y=l[w+1],b.z=l[w+2],b.normalize().multiplyScalar(R),l[w+0]=b.x,l[w+1]=b.y,l[w+2]=b.z}function m(){const R=new ee;for(let b=0;b<l.length;b+=3){R.x=l[b+0],R.y=l[b+1],R.z=l[b+2];const w=S(R)/2/Math.PI+.5,k=_(R)/Math.PI+.5;u.push(w,1-k)}M(),g()}function g(){for(let R=0;R<u.length;R+=6){const b=u[R+0],w=u[R+2],k=u[R+4],I=Math.max(b,w,k),U=Math.min(b,w,k);I>.9&&U<.1&&(b<.2&&(u[R+0]+=1),w<.2&&(u[R+2]+=1),k<.2&&(u[R+4]+=1))}}function v(R){l.push(R.x,R.y,R.z)}function y(R,b){const w=R*3;b.x=e[w+0],b.y=e[w+1],b.z=e[w+2]}function M(){const R=new ee,b=new ee,w=new ee,k=new ee,I=new Rt,U=new Rt,O=new Rt;for(let D=0,C=0;D<l.length;D+=9,C+=6){R.set(l[D+0],l[D+1],l[D+2]),b.set(l[D+3],l[D+4],l[D+5]),w.set(l[D+6],l[D+7],l[D+8]),I.set(u[C+0],u[C+1]),U.set(u[C+2],u[C+3]),O.set(u[C+4],u[C+5]),k.copy(R).add(b).add(w).divideScalar(3);const V=S(k);E(I,C+0,R,V),E(U,C+2,b,V),E(O,C+4,w,V)}}function E(R,b,w,k){k<0&&R.x===1&&(u[b]=R.x-1),w.x===0&&w.z===0&&(u[b]=k/2/Math.PI+.5)}function S(R){return Math.atan2(R.z,-R.x)}function _(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yp(e.vertices,e.indices,e.radius,e.details)}}class Sp extends yp{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sp(e.radius,e.detail)}}class CD{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=px(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=px();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function px(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dp);const RD=`
  uniform float uTime;
  uniform float uSpeed;
  uniform float uMorph;
  uniform vec2 uPointer;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying float vNoise;

  // Compact 3D simplex-style organic wave
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    float t = uTime * uSpeed;
    float n = noise(normal * 2.2 + vec3(t * 0.55, t * 0.35, -t * 0.45));
    float breathing = sin(uTime * 1.4) * 0.035;
    float displacement = (n - 0.5) * uMorph + breathing;

    vec3 displaced = position + normal * displacement;
    displaced.x += uPointer.x * 0.08 * (position.z + 1.0);
    displaced.y += uPointer.y * 0.08 * (position.z + 1.0);

    vNormal = normalize(normalMatrix * normal);
    vPos = displaced;
    vNoise = n;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`,bD=`
  uniform float uTime;
  uniform float uSpeed;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying float vNoise;

  void main() {
    vec3 terracotta = vec3(0.851, 0.467, 0.341); // #D97757
    vec3 warmSand   = vec3(0.922, 0.788, 0.678); // #EBC9AD
    vec3 deepClay   = vec3(0.690, 0.325, 0.212); // #B05336
    vec3 cream      = vec3(0.980, 0.976, 0.961); // #FAF9F5

    float fresnel = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 2.2);
    float swirl = 0.5 + 0.5 * sin(vPos.y * 3.0 + vNoise * 4.0 + uTime * uSpeed * 0.8);

    vec3 baseCol = mix(deepClay, terracotta, swirl);
    baseCol = mix(baseCol, warmSand, smoothstep(0.35, 0.85, vNoise));
    vec3 finalCol = mix(baseCol, cream, fresnel * 0.42);

    gl_FragColor = vec4(finalCol, 0.96);
  }
`;function mx({size:n=140,isTyping:e=!1,isThinking:t=!1}){const r=he.useRef(null),o=he.useRef({isTyping:e,isThinking:t,targetX:0,targetY:0});return he.useEffect(()=>{o.current.isTyping=e,o.current.isThinking=t},[e,t]),he.useEffect(()=>{const l=r.current;if(!l)return;const u=new AD,c=new oi(42,1,.1,100);c.position.z=3.2;const f=new wD({alpha:!0,antialias:!0});f.setSize(n,n),f.setPixelRatio(Math.min(window.devicePixelRatio,2)),l.innerHTML="",l.appendChild(f.domElement);const h={uTime:{value:0},uSpeed:{value:.7},uMorph:{value:.16},uPointer:{value:new Rt(0,0)}},m=new Sp(1,32),g=new ar({vertexShader:RD,fragmentShader:bD,uniforms:h,transparent:!0}),v=new Pi(m,g);u.add(v);const y=_=>{const R=l.getBoundingClientRect(),b=(_.clientX-R.left)/R.width*2-1,w=-((_.clientY-R.top)/R.height*2-1);o.current.targetX=Math.max(-1,Math.min(1,b)),o.current.targetY=Math.max(-1,Math.min(1,w))};window.addEventListener("pointermove",y,{passive:!0});let M;const E=new CD,S=()=>{M=requestAnimationFrame(S);const _=E.getDelta(),{isTyping:R,isThinking:b,targetX:w,targetY:k}=o.current,I=b?2.6:R?1.7:.65,U=b?.28:R?.22:.14;h.uSpeed.value+=(I-h.uSpeed.value)*.08,h.uMorph.value+=(U-h.uMorph.value)*.08,h.uTime.value+=_,h.uPointer.value.x+=(w-h.uPointer.value.x)*.06,h.uPointer.value.y+=(k-h.uPointer.value.y)*.06,v.rotation.y+=_*(b?1.1:R?.55:.22),v.rotation.x+=_*.12,f.render(u,c)};return S(),()=>{cancelAnimationFrame(M),window.removeEventListener("pointermove",y),m.dispose(),g.dispose(),f.dispose()}},[n]),N.jsx("div",{ref:r,style:{width:n,height:n},className:"select-none pointer-events-none flex items-center justify-center shrink-0","aria-hidden":"true"})}function PD({lang:n,code:e}){const[t,r]=he.useState(!1),o=()=>{navigator.clipboard.writeText(e),r(!0),setTimeout(()=>r(!1),1800)};return N.jsxs("div",{className:"my-4 rounded-xl overflow-hidden border border-[#2D2B28] bg-[#1C1B1A] text-[#F4F1EA] shadow-sm",children:[N.jsxs("div",{className:"flex items-center justify-between px-3.5 py-2 bg-[#242321] border-b border-[#2D2B28] text-xs text-[#A39E93]",children:[N.jsx("span",{className:"font-mono-code uppercase tracking-wider text-[11px]",children:n||"text"}),N.jsxs("button",{onClick:o,className:"flex items-center gap-1.5 hover:text-[#FAF9F5] transition-colors cursor-pointer",children:[t?N.jsx(up,{size:13,className:"text-[#D97757]"}):N.jsx(cp,{size:13}),N.jsx("span",{children:t?"Copied":"Copy"})]})]}),N.jsx("pre",{className:"p-4 overflow-x-auto text-[13px] leading-relaxed font-mono-code",children:N.jsx("code",{children:e})})]})}function DD(n){const e=[],t=/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;let r,o=1;for(;(r=t.exec(n))!==null;){const l=r[1]||"text",u=r[2].trim();(u.split(`
`).length>=4||u.length>=140)&&(e.push({id:`art_${o}`,title:l==="html"?`Interactive Preview #${o}`:`Code Snippet (${l.toUpperCase()}) #${o}`,lang:l,code:u}),o+=1)}return e}function yu(n){return n.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((t,r)=>t.startsWith("`")&&t.endsWith("`")?N.jsx("code",{className:"font-mono-code text-[0.86em] px-1.5 py-0.5 rounded bg-[var(--bg-user)] border border-[var(--border-subtle)]",children:t.slice(1,-1)},r):t.startsWith("**")&&t.endsWith("**")?N.jsx("strong",{className:"font-semibold text-[var(--text-primary)]",children:t.slice(2,-2)},r):t)}function LD({content:n,onOpenArtifact:e,isStreaming:t=!1}){const r=[],o=/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;let l=0,u;for(;(u=o.exec(n))!==null;)u.index>l&&r.push({type:"text",value:n.slice(l,u.index)}),r.push({type:"code",lang:u[1]||"text",value:u[2].trim()}),l=o.lastIndex;l<n.length&&r.push({type:"text",value:n.slice(l)});const c=DD(n);return N.jsxs("div",{className:"font-editorial text-[16.5px] text-[var(--text-primary)] max-w-[68ch] space-y-3",children:[r.map((f,h)=>{if(f.type==="code")return N.jsx(PD,{lang:f.lang,code:f.value},h);const m=f.value.split(`
`);return N.jsx("div",{className:"space-y-2.5",children:m.map((g,v)=>{const y=g.trim();return y?y.startsWith("### ")?N.jsx("h3",{className:"text-lg font-semibold mt-4 mb-1",children:yu(y.slice(4))},v):y.startsWith("## ")?N.jsx("h2",{className:"text-xl font-semibold mt-4 mb-1",children:yu(y.slice(3))},v):y.startsWith("- ")||y.startsWith("* ")?N.jsxs("div",{className:"flex gap-2.5 pl-1",children:[N.jsx("span",{className:"text-[var(--accent)] mt-1",children:"•"}),N.jsx("span",{children:yu(y.slice(2))})]},v):N.jsx("p",{children:yu(g)},v):null})},h)}),t&&N.jsx("span",{className:"inline-block w-2 h-4 ml-1 align-middle bg-[var(--accent)] animate-pulse rounded-xs"}),c.length>0&&N.jsx("div",{className:"pt-2 flex flex-wrap gap-2.5 font-sans",children:c.map(f=>N.jsxs("button",{onClick:()=>e==null?void 0:e(f),className:"flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-user)] border border-[var(--border-subtle)] transition-all text-left cursor-pointer group",children:[N.jsx("div",{className:"w-8 h-8 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0",children:N.jsx(uA,{size:16})}),N.jsxs("div",{children:[N.jsx("div",{className:"text-[13px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors",children:f.title}),N.jsxs("div",{className:"text-[11px] text-[var(--text-secondary)] flex items-center gap-1",children:[N.jsx(vA,{size:11})," Click to open side preview"]})]})]},f.id))})]})}function ND({artifact:n,onClose:e}){const[t,r]=he.useState((n==null?void 0:n.lang)==="html"?"preview":"code"),[o,l]=he.useState(!1);if(!n)return null;const u=()=>{navigator.clipboard.writeText(n.code),l(!0),setTimeout(()=>l(!1),1800)},c=()=>{const f=n.lang||"txt",h=new Blob([n.code],{type:"text/plain;charset=utf-8"}),m=URL.createObjectURL(h),g=document.createElement("a");g.href=m,g.download=`studybuddy_artifact.${f}`,g.click(),URL.revokeObjectURL(m)};return N.jsxs(Fr.aside,{initial:{x:40,opacity:0},animate:{x:0,opacity:1},exit:{x:40,opacity:0},transition:{type:"spring",stiffness:320,damping:32},className:"w-full lg:w-[45%] h-[50vh] lg:h-full border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col shrink-0 z-20",children:[N.jsxs("div",{className:"flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]",children:[N.jsxs("div",{className:"min-w-0",children:[N.jsx("div",{className:"text-sm font-semibold truncate",children:n.title}),N.jsx("div",{className:"text-[11px] text-[var(--text-secondary)] font-mono-code",children:n.lang})]}),N.jsxs("div",{className:"flex items-center gap-1.5",children:[N.jsxs("div",{className:"flex bg-[var(--bg-surface)] p-0.5 rounded-lg border border-[var(--border-subtle)] mr-1",children:[N.jsxs("button",{onClick:()=>r("preview"),className:`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1 cursor-pointer transition-colors ${t==="preview"?"bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs":"text-[var(--text-secondary)]"}`,children:[N.jsx(lA,{size:12})," Preview"]}),N.jsxs("button",{onClick:()=>r("code"),className:`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1 cursor-pointer transition-colors ${t==="code"?"bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs":"text-[var(--text-secondary)]"}`,children:[N.jsx(sA,{size:12})," Code"]})]}),N.jsx("button",{onClick:u,title:"Copy",className:"p-1.5 rounded-lg hover:bg-[var(--bg-user)] text-[var(--text-secondary)] cursor-pointer",children:o?N.jsx(up,{size:15,className:"text-[var(--accent)]"}):N.jsx(cp,{size:15})}),N.jsx("button",{onClick:c,title:"Download",className:"p-1.5 rounded-lg hover:bg-[var(--bg-user)] text-[var(--text-secondary)] cursor-pointer",children:N.jsx(aA,{size:15})}),N.jsx("button",{onClick:e,title:"Close Artifact",className:"p-1.5 rounded-lg hover:bg-[var(--bg-user)] text-[var(--text-secondary)] cursor-pointer",children:N.jsx(Y_,{size:16})})]})]}),N.jsx("div",{className:"flex-1 overflow-auto p-4",children:t==="preview"&&n.lang==="html"?N.jsx("iframe",{title:"Artifact Preview",srcDoc:n.code,sandbox:"allow-scripts",className:"w-full h-full rounded-xl border border-[var(--border-subtle)] bg-white"}):t==="preview"?N.jsx("div",{className:"p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-editorial text-sm leading-relaxed whitespace-pre-wrap",children:n.code}):N.jsx("pre",{className:"p-4 rounded-xl bg-[#1C1B1A] text-[#F4F1EA] font-mono-code text-[13px] leading-relaxed overflow-auto h-full",children:N.jsx("code",{children:n.code})})})]})}function ID(){const[n,e]=he.useState({total:0,active:0,superseded:0,items:[]}),[t,r]=he.useState("all"),[o,l]=he.useState(!0),u=async()=>{l(!0);try{const h=await fetch("/api/memories");e(await h.json())}finally{l(!1)}};he.useEffect(()=>{u()},[]);const c=async h=>{await fetch(`/api/memories/${h}`,{method:"DELETE"}),u()},f=n.items.filter(h=>t==="all"||h.status===t);return N.jsxs("div",{className:"max-w-4xl mx-auto p-6 space-y-6",children:[N.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[N.jsxs("div",{children:[N.jsx("h2",{className:"font-editorial text-2xl font-medium",children:"Memory Archive"}),N.jsx("p",{className:"text-sm text-[var(--text-secondary)]",children:"Qdrant-backed learner facts with ADD / UPDATE / IGNORE conflict resolution."})]}),N.jsxs("div",{className:"flex items-center gap-2",children:[N.jsxs("select",{value:t,onChange:h=>r(h.target.value),className:"px-3 py-1.5 rounded-lg text-sm bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)]",children:[N.jsxs("option",{value:"all",children:["All Facts (",n.total,")"]}),N.jsxs("option",{value:"active",children:["Active (",n.active,")"]}),N.jsxs("option",{value:"superseded",children:["Superseded (",n.superseded,")"]})]}),N.jsx("button",{onClick:u,className:"p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] cursor-pointer",children:N.jsx(mA,{size:15,className:o?"animate-spin":""})})]})]}),N.jsxs("div",{className:"grid grid-cols-3 gap-4",children:[N.jsxs("div",{className:"p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]",children:[N.jsx("div",{className:"text-xs text-[var(--text-secondary)]",children:"Total Extracted"}),N.jsx("div",{className:"text-2xl font-semibold mt-1",children:n.total})]}),N.jsxs("div",{className:"p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]",children:[N.jsx("div",{className:"text-xs text-[var(--text-secondary)]",children:"Active Facts"}),N.jsx("div",{className:"text-2xl font-semibold mt-1 text-[#2E7D5B]",children:n.active})]}),N.jsxs("div",{className:"p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]",children:[N.jsx("div",{className:"text-xs text-[var(--text-secondary)]",children:"Superseded"}),N.jsx("div",{className:"text-2xl font-semibold mt-1 text-[var(--accent)]",children:n.superseded})]})]}),N.jsx("div",{className:"rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden",children:N.jsx("div",{className:"overflow-x-auto",children:N.jsxs("table",{className:"w-full text-left text-sm",children:[N.jsx("thead",{className:"border-b border-[var(--border-subtle)] text-xs uppercase text-[var(--text-secondary)]",children:N.jsxs("tr",{children:[N.jsx("th",{className:"px-4 py-3",children:"Status"}),N.jsx("th",{className:"px-4 py-3",children:"Category"}),N.jsx("th",{className:"px-4 py-3",children:"Topic"}),N.jsx("th",{className:"px-4 py-3",children:"Fact"}),N.jsx("th",{className:"px-4 py-3",children:"Session"}),N.jsx("th",{className:"px-4 py-3"})]})}),N.jsx("tbody",{className:"divide-y divide-[var(--border-subtle)]",children:f.map(h=>N.jsxs("tr",{className:"hover:bg-[var(--bg-user)]/50 transition-colors",children:[N.jsx("td",{className:"px-4 py-3",children:N.jsx("span",{className:`px-2 py-0.5 rounded-full text-[11px] font-medium ${h.status==="active"?"bg-[#2E7D5B]/15 text-[#2E7D5B]":"bg-[var(--accent-soft)] text-[var(--accent)]"}`,children:h.status})}),N.jsx("td",{className:"px-4 py-3 text-xs text-[var(--text-secondary)]",children:h.category}),N.jsx("td",{className:"px-4 py-3 font-mono-code text-xs",children:h.topic}),N.jsx("td",{className:"px-4 py-3 font-editorial text-[15px]",children:h.fact}),N.jsxs("td",{className:"px-4 py-3 text-xs text-[var(--text-secondary)]",children:["#",h.source_session_id]}),N.jsx("td",{className:"px-4 py-3",children:N.jsx("button",{onClick:()=>c(h.fact_id),className:"p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-red-600 hover:bg-red-500/10 cursor-pointer",title:"Delete fact",children:N.jsx(q_,{size:14})})})]},h.fact_id))})]})})})]})}function UD(){var t;const[n,e]=he.useState({nodes:[],edges:[],recommendations:[]});return he.useEffect(()=>{fetch("/api/graph").then(r=>r.json()).then(e)},[]),N.jsxs("div",{className:"max-w-4xl mx-auto p-6 space-y-6",children:[N.jsxs("div",{children:[N.jsx("h2",{className:"font-editorial text-2xl font-medium",children:"CS Topic Prerequisite Map"}),N.jsx("p",{className:"text-sm text-[var(--text-secondary)]",children:"NetworkX directed prerequisite graph ranking active struggles by mastered prerequisites."})]}),((t=n.recommendations)==null?void 0:t.length)>0&&N.jsxs("div",{className:"p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3",children:[N.jsx("h3",{className:"text-sm font-semibold",children:"Ranked Next Practice Topics"}),N.jsx("div",{className:"grid sm:grid-cols-2 gap-3",children:n.recommendations.map(r=>{var o;return N.jsxs("div",{className:"p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]",children:[N.jsxs("div",{className:"flex items-center justify-between",children:[N.jsx("span",{className:"font-mono-code text-xs font-semibold",children:r.topic}),N.jsxs("span",{className:"text-xs font-medium text-[var(--accent)]",children:[Math.round(r.readiness*100),"% ready"]})]}),N.jsxs("div",{className:"text-xs text-[var(--text-secondary)] mt-1.5",children:["Mastered prereqs: ",((o=r.mastered_prereqs)==null?void 0:o.join(", "))||"None"]})]},r.topic)})})]}),N.jsx("div",{className:"grid sm:grid-cols-2 md:grid-cols-3 gap-3",children:n.nodes.map(r=>{var o;return N.jsxs("div",{className:"p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5",children:[N.jsxs("div",{className:"flex items-center gap-2",children:[r.status==="mastered"&&N.jsx(iA,{size:15,className:"text-[#2E7D5B]"}),r.status==="struggle"&&N.jsx(nA,{size:15,className:"text-[var(--accent)]"}),r.status==="foundation"&&N.jsx(rA,{size:15,className:"text-[var(--text-muted)]"}),N.jsx("span",{className:"font-semibold text-sm",children:r.label})]}),N.jsxs("div",{className:"text-xs text-[var(--text-secondary)] capitalize",children:["Status: ",r.status]}),(o=r.facts)==null?void 0:o.slice(0,2).map((l,u)=>N.jsxs("div",{className:"text-xs text-[var(--text-secondary)] font-editorial leading-snug",children:["• ",l]},u))]},r.id)})})]})}function FD(){const[n,e]=he.useState([]);return he.useEffect(()=>{fetch("/api/benchmark").then(t=>t.json()).then(t=>e(t.summary||[]))},[]),N.jsxs("div",{className:"max-w-4xl mx-auto p-6 space-y-6",children:[N.jsxs("div",{children:[N.jsx("h2",{className:"font-editorial text-2xl font-medium",children:"16-Question Benchmark Results"}),N.jsx("p",{className:"text-sm text-[var(--text-secondary)]",children:"Recall, Knowledge Updates, Abstention, and Practice Recommendations across 4 architectures."})]}),N.jsx("div",{className:"rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden",children:N.jsxs("table",{className:"w-full text-left text-sm",children:[N.jsx("thead",{className:"border-b border-[var(--border-subtle)] text-xs uppercase text-[var(--text-secondary)]",children:N.jsxs("tr",{children:[N.jsx("th",{className:"px-4 py-3",children:"System Architecture"}),N.jsx("th",{className:"px-4 py-3",children:"Pass Rate"}),N.jsx("th",{className:"px-4 py-3",children:"Avg Tokens / Turn"}),N.jsx("th",{className:"px-4 py-3",children:"Median Latency (ms)"})]})}),N.jsx("tbody",{className:"divide-y divide-[var(--border-subtle)]",children:n.map(t=>N.jsxs("tr",{className:"hover:bg-[var(--bg-user)]/50",children:[N.jsx("td",{className:"px-4 py-3.5 font-semibold",children:t.system_name}),N.jsx("td",{className:"px-4 py-3.5",children:N.jsxs("div",{className:"flex items-center gap-3",children:[N.jsxs("span",{className:"font-mono-code text-xs w-12",children:[t.pass_rate,"%"]}),N.jsx("div",{className:"flex-1 h-2 rounded-full bg-[var(--border-subtle)] overflow-hidden max-w-[140px]",children:N.jsx("div",{className:"h-full bg-[var(--accent)] rounded-full",style:{width:`${t.pass_rate}%`}})})]})}),N.jsx("td",{className:"px-4 py-3.5 font-mono-code text-xs",children:t.avg_tokens}),N.jsx("td",{className:"px-4 py-3.5 font-mono-code text-xs",children:t.median_ms})]},t.system_name))})]})})]})}const OD=[{id:"structured",label:"Structured Memory + Graph"},{id:"full_history",label:"Full-History Baseline"},{id:"naive",label:"Naive Vector"},{id:"lyzr",label:"Lyzr Agent Studio"}],kD=["Am I still struggling with basic recursion?","Recommend one 15-minute practice problem in Python with a 1-line hint.","What score did I get on my Operating Systems midterm?","Show me a clean Python template for Dijkstra with a min-heap."],BD=[{id:"t_new",title:"New Study Session",group:"Today",messages:[]},{id:"t_dp",title:"Dynamic Programming Check-in",group:"Yesterday",messages:[{id:"m1",role:"user",content:"What is my current status with dynamic programming?"},{id:"m2",role:"assistant",content:`You now understand **1D dynamic programming** (like Climbing Stairs and House Robber), while **2D DP** (Knapsack and Edit Distance) is still an active focus area.

Since you prefer 15-minute Python drills with a 1-line hint first, want to try a starter 2D grid problem?`,thoughtSeconds:"1.2",tokens:742,context:["[MASTERED | 1d_dp | session 22] Understands 1D DP now","[STRUGGLE | 2d_dp | session 22] 2D DP still confuses me"]}]},{id:"t_rec",title:"Recursion & Linked Lists Review",group:"Previous 7 Days",messages:[{id:"m3",role:"user",content:"Am I still struggling with basic recursion?"},{id:"m4",role:"assistant",content:"No — you mastered basic recursion in Session 11 after solving Fibonacci, factorial, and tree depth on your own. Your earlier struggle was superseded, so we can focus on **Backtracking** or **2D DP** next.",thoughtSeconds:"0.9",tokens:688,context:["[MASTERED | recursion | session 11] Solved Fibonacci, factorial, and max tree depth"]}]}];function zD({seconds:n,tokens:e,context:t}){const[r,o]=he.useState(!1);return!n&&!(t!=null&&t.length)?null:N.jsxs("div",{className:"mb-2.5",children:[N.jsxs("button",{onClick:()=>o(!r),className:"flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer",children:[r?N.jsx(eA,{size:13}):N.jsx(tA,{size:13}),N.jsxs("span",{children:["Thought for ",n||"1.0","s",e?` · ${e} tokens`:""]})]}),N.jsx(Su,{children:r&&N.jsx(Fr.div,{initial:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},className:"overflow-hidden",children:N.jsx("div",{className:"mt-2 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] space-y-1",children:t!=null&&t.length?t.map((l,u)=>N.jsx("div",{className:"font-mono-code text-[11px] leading-relaxed",children:l},u)):N.jsx("div",{children:"Retrieved active learner memories from Qdrant."})})})})]})}function VD(){const[n,e]=he.useState(!1),[t,r]=he.useState(!0),[o,l]=he.useState(!1),[u,c]=he.useState("chat"),[f,h]=he.useState(BD),[m,g]=he.useState("t_new"),[v,y]=he.useState(null),[M,E]=he.useState(""),[S,_]=he.useState("structured"),[R,b]=he.useState(""),[w,k]=he.useState(null),[I,U]=he.useState(!1),[O,D]=he.useState(null),[C,V]=he.useState(null),[oe,Q]=he.useState({}),fe=he.useRef(null),pe=he.useRef(null),ce=he.useRef(null),re=he.useRef(null),z=he.useMemo(()=>f.find(le=>le.id===m)||f[0],[f,m]),ue=u==="chat"&&z.messages.length===0;he.useEffect(()=>{document.documentElement.classList.toggle("dark",n)},[n]),he.useEffect(()=>{const le=Be=>{(Be.metaKey||Be.ctrlKey)&&Be.key==="\\"&&(Be.preventDefault(),r(H=>!H))};return window.addEventListener("keydown",le),()=>window.removeEventListener("keydown",le)},[]),he.useEffect(()=>{const le=fe.current;le&&(le.style.height="auto",le.style.height=Math.min(le.scrollHeight,144)+"px")},[R]),he.useEffect(()=>{pe.current&&(pe.current.scrollTop=pe.current.scrollHeight)},[z.messages.length,I]);const se=()=>{const le="t_"+Date.now();h(Be=>[{id:le,title:"New Study Session",group:"Today",messages:[]},...Be]),g(le),c("chat"),D(null),l(!1)},B=(le,Be)=>{Be.stopPropagation(),h(H=>{const yt=H.filter(ot=>ot.id!==le);if(yt.length===0){const ot={id:"t_"+Date.now(),title:"New Study Session",group:"Today",messages:[]};return g(ot.id),[ot]}return le===m&&g(yt[0].id),yt})},ie=(le,Be)=>{Be.stopPropagation(),y(le.id),E(le.title)},Ie=le=>{M.trim()&&h(Be=>Be.map(H=>H.id===le?{...H,title:M.trim()}:H)),y(null)},Z=()=>{var le;(le=re.current)==null||le.abort(),U(!1)},de=async le=>{const Be=(le??R).trim();if(!Be||I)return;const H=w?`${Be}

[Attached file: ${w.name}]
\`\`\`
${w.content.slice(0,1500)}
\`\`\``:Be,yt={id:"u_"+Date.now(),role:"user",content:Be,attachment:w==null?void 0:w.name},ot="a_"+(Date.now()+1);h(je=>je.map(lt=>lt.id===m?{...lt,title:lt.messages.length===0?Be.slice(0,34)+(Be.length>34?"…":""):lt.title,messages:[...lt.messages,yt,{id:ot,role:"assistant",content:"",pending:!0}]}:lt)),le||b(""),k(null),U(!0);const ft=new AbortController;re.current=ft;try{const je=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({backend:S,question:H}),signal:ft.signal}),lt=await je.json();if(!je.ok)throw new Error(lt.detail||"Request failed");h(Xe=>Xe.map(L=>L.id===m?{...L,messages:L.messages.map(A=>A.id===ot?{...A,content:lt.answer,thoughtSeconds:(lt.latency_ms/1e3).toFixed(1),tokens:lt.total_tokens,context:lt.context,pending:!1}:A)}:L))}catch(je){const lt=je.name==="AbortError"?"*Generation stopped.*":`Error: ${je.message}`;h(Xe=>Xe.map(L=>L.id===m?{...L,messages:L.messages.map(A=>A.id===ot?{...A,content:lt,pending:!1}:A)}:L))}finally{U(!1),re.current=null}},Ee=le=>{const Be=[...z.messages].slice(0,le).reverse().find(H=>H.role==="user");Be&&de(Be.content)},Se=(le,Be)=>{navigator.clipboard.writeText(Be),V(le),setTimeout(()=>V(null),1600)},Re=le=>{var yt;const Be=(yt=le.target.files)==null?void 0:yt[0];if(!Be)return;const H=new FileReader;H.onload=()=>k({name:Be.name,content:String(H.result||"")}),H.readAsText(Be),le.target.value=""},Fe=he.useMemo(()=>{const le={Today:[],Yesterday:[],"Previous 7 Days":[]};return f.forEach(Be=>{(le[Be.group]||le.Today).push(Be)}),le},[f]),Qe=N.jsx(Fr.div,{layoutId:"composer-shell",transition:{type:"spring",stiffness:320,damping:32},className:"w-full max-w-[740px] mx-auto",children:N.jsxs("div",{className:"rounded-[22px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-[0_6px_28px_rgba(31,30,29,0.06)] focus-within:border-[var(--border-strong)] transition-colors px-4 pt-3 pb-2.5",children:[w&&N.jsx("div",{className:"mb-2 flex items-center gap-2",children:N.jsxs("span",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs",children:[N.jsx(qd,{size:12,className:"text-[var(--accent)]"}),w.name,N.jsx("button",{onClick:()=>k(null),className:"hover:text-red-500 cursor-pointer",children:N.jsx(Y_,{size:12})})]})}),N.jsx("textarea",{ref:fe,rows:1,value:R,onChange:le=>b(le.target.value),onKeyDown:le=>{le.key==="Enter"&&!le.shiftKey&&(le.preventDefault(),de())},placeholder:"How can I help with your study session today?",className:"w-full resize-none bg-transparent outline-none text-[15px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] max-h-[144px]"}),N.jsxs("div",{className:"flex items-center justify-between pt-2 mt-1",children:[N.jsxs("div",{className:"flex items-center gap-1.5",children:[N.jsx("input",{ref:ce,type:"file",accept:".py,.txt,.md,.json,.js",className:"hidden",onChange:Re}),N.jsx("button",{onClick:()=>{var le;return(le=ce.current)==null?void 0:le.click()},title:"Attach code or notes",className:"p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors cursor-pointer",children:N.jsx(qd,{size:16})}),N.jsx("select",{value:S,onChange:le=>_(le.target.value),className:"px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] outline-none hover:border-[var(--border-strong)] cursor-pointer",children:OD.map(le=>N.jsx("option",{value:le.id,children:le.label},le.id))})]}),I?N.jsx("button",{onClick:Z,title:"Stop generating",className:"w-8 h-8 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs",children:N.jsx(xA,{size:12,fill:"currentColor"})}):N.jsx("button",{onClick:()=>de(),disabled:!R.trim(),title:"Send message",className:"w-8 h-8 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-35 text-white flex items-center justify-center transition-all cursor-pointer shadow-xs",children:N.jsx(Zw,{size:16,strokeWidth:2.3})})]})]})}),At=N.jsxs("div",{className:"h-full w-[260px] bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] flex flex-col justify-between select-none",children:[N.jsxs("div",{className:"p-3 space-y-3 overflow-y-auto flex-1",children:[N.jsxs("div",{className:"flex items-center justify-between px-1",children:[N.jsxs("div",{className:"flex items-center gap-2",children:[N.jsx(Qw,{size:17,className:"text-[var(--accent)]"}),N.jsx("span",{className:"font-editorial text-lg font-medium tracking-tight",children:"StudyBuddy"})]}),N.jsx("button",{onClick:se,title:"New chat",className:"p-1.5 rounded-lg hover:bg-[var(--bg-user)] text-[var(--text-secondary)] cursor-pointer",children:N.jsx(pA,{size:17})})]}),N.jsx("div",{className:"space-y-1",children:[{id:"chat",label:"Study Chat",icon:cA},{id:"memories",label:"Memory Archive",icon:oA},{id:"graph",label:"Topic Graph",icon:fA},{id:"benchmark",label:"Benchmarks",icon:Jw}].map(le=>{const Be=le.icon,H=u===le.id;return N.jsxs("button",{onClick:()=>{c(le.id),l(!1)},className:`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${H?"bg-[var(--bg-user)] text-[var(--text-primary)] border border-[var(--border-subtle)]":"text-[var(--text-secondary)] hover:bg-[var(--bg-user)]/60"}`,children:[N.jsx(Be,{size:15,className:H?"text-[var(--accent)]":""}),N.jsx("span",{children:le.label})]},le.id)})}),N.jsx("div",{className:"pt-2 space-y-4",children:Object.entries(Fe).map(([le,Be])=>Be.length?N.jsxs("div",{children:[N.jsx("div",{className:"px-2.5 mb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]",children:le}),N.jsx("div",{className:"space-y-0.5",children:Be.map(H=>N.jsxs("div",{onClick:()=>{g(H.id),c("chat"),l(!1)},className:`group flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] cursor-pointer transition-colors ${u==="chat"&&m===H.id?"bg-[var(--bg-user)] text-[var(--text-primary)] font-medium":"text-[var(--text-secondary)] hover:bg-[var(--bg-user)]/60"}`,children:[v===H.id?N.jsx("input",{autoFocus:!0,value:M,onChange:yt=>E(yt.target.value),onBlur:()=>Ie(H.id),onKeyDown:yt=>yt.key==="Enter"&&Ie(H.id),onClick:yt=>yt.stopPropagation(),className:"w-full bg-[var(--bg-canvas)] px-1.5 py-0.5 rounded text-xs outline-none border border-[var(--accent)]"}):N.jsx("span",{className:"truncate pr-2",children:H.title}),N.jsxs("div",{className:"hidden group-hover:flex items-center gap-1 shrink-0",children:[N.jsx("button",{onClick:yt=>ie(H,yt),className:"p-0.5 hover:text-[var(--accent)] cursor-pointer",children:N.jsx(hA,{size:12})}),N.jsx("button",{onClick:yt=>B(H.id,yt),className:"p-0.5 hover:text-red-500 cursor-pointer",children:N.jsx(q_,{size:12})})]})]},H.id))})]},le):null)})]}),N.jsxs("div",{className:"p-3 border-t border-[var(--border-subtle)] flex items-center justify-between",children:[N.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[N.jsx("div",{className:"w-7 h-7 rounded-full bg-[var(--accent)] text-white text-xs font-semibold flex items-center justify-center shrink-0",children:"A"}),N.jsxs("div",{className:"min-w-0",children:[N.jsx("div",{className:"text-xs font-semibold truncate",children:"Ananya"}),N.jsx("span",{className:"inline-block text-[10px] px-1.5 py-0.2 rounded bg-[var(--bg-user)] border border-[var(--border-subtle)] text-[var(--text-secondary)]",children:"Free Plan"})]})]}),N.jsx("button",{onClick:()=>e(le=>!le),title:"Toggle Light / Espresso Dark mode",className:"p-2 rounded-lg hover:bg-[var(--bg-user)] text-[var(--text-secondary)] cursor-pointer",children:n?N.jsx(_A,{size:15}):N.jsx(dA,{size:15})})]})]});return N.jsxs(RM,{children:[N.jsx("div",{className:"paper-grain"}),N.jsxs("div",{className:"h-screen w-screen flex overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]",children:[N.jsx(Su,{initial:!1,children:t&&N.jsx(Fr.div,{initial:{width:0,opacity:0},animate:{width:260,opacity:1},exit:{width:0,opacity:0},transition:{type:"spring",stiffness:320,damping:34},className:"hidden md:block h-full overflow-hidden shrink-0",children:At})}),N.jsx(Su,{children:o&&N.jsx(Fr.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:()=>l(!1),className:"fixed inset-0 z-40 bg-black/35 md:hidden flex",children:N.jsx(Fr.div,{initial:{x:-260},animate:{x:0},exit:{x:-260},transition:{type:"spring",stiffness:320,damping:32},onClick:le=>le.stopPropagation(),className:"h-full",children:At})})}),N.jsxs("div",{className:"flex-1 flex flex-col lg:flex-row min-w-0 h-full overflow-hidden",children:[N.jsxs("div",{className:"flex-1 flex flex-col min-w-0 h-full relative",children:[N.jsx("header",{className:"h-12 px-4 flex items-center justify-between shrink-0",children:N.jsxs("div",{className:"flex items-center gap-2",children:[N.jsx("button",{onClick:()=>l(!0),className:"md:hidden p-1.5 rounded-lg hover:bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer",children:N.jsx(m0,{size:18})}),N.jsx("button",{onClick:()=>r(le=>!le),title:"Toggle sidebar (Ctrl+\\)",className:"hidden md:flex p-1.5 rounded-lg hover:bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer",children:N.jsx(m0,{size:17})}),N.jsx("span",{className:"text-xs text-[var(--text-secondary)] font-medium truncate",children:u==="chat"?z.title:u.toUpperCase()})]})}),u==="memories"&&N.jsx("div",{className:"flex-1 overflow-y-auto",children:N.jsx(ID,{})}),u==="graph"&&N.jsx("div",{className:"flex-1 overflow-y-auto",children:N.jsx(UD,{})}),u==="benchmark"&&N.jsx("div",{className:"flex-1 overflow-y-auto",children:N.jsx(FD,{})}),u==="chat"&&ue&&N.jsxs("div",{className:"flex-1 flex flex-col items-center justify-center px-4 pb-12",children:[N.jsxs(Fr.div,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},className:"flex flex-col items-center text-center mb-7",children:[N.jsx(mx,{size:140,isTyping:R.trim().length>0,isThinking:I}),N.jsx("h1",{className:"font-editorial text-3xl sm:text-4xl font-normal tracking-tight mt-3",children:"Good afternoon, Ananya"}),N.jsx("p",{className:"text-sm text-[var(--text-secondary)] mt-1.5",children:"Your cross-session memory is active · 28 active facts · 18 updated"})]}),Qe,N.jsx("div",{className:"mt-5 flex flex-wrap items-center justify-center gap-2 max-w-[740px]",children:kD.map(le=>N.jsx("button",{onClick:()=>de(le),className:"px-3.5 py-2 rounded-full text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] hover:bg-[var(--bg-user)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors cursor-pointer",children:le},le))})]}),u==="chat"&&!ue&&N.jsxs(N.Fragment,{children:[N.jsx("div",{ref:pe,className:"flex-1 overflow-y-auto px-4 sm:px-6 pt-4 pb-6 space-y-6",children:N.jsx("div",{className:"max-w-[740px] mx-auto space-y-6",children:z.messages.map((le,Be)=>N.jsx(Fr.div,{initial:{opacity:0,y:8},animate:{opacity:1,y:0},className:le.role==="user"?"flex justify-end":"flex items-start gap-3",children:le.role==="user"?N.jsxs("div",{className:"max-w-[82%] px-4 py-2.5 rounded-2xl bg-[var(--bg-user)] border border-[var(--border-subtle)] text-[15px] leading-relaxed",children:[le.attachment&&N.jsxs("div",{className:"text-[11px] text-[var(--text-secondary)] mb-1 flex items-center gap-1",children:[N.jsx(qd,{size:11})," ",le.attachment]}),le.content]}):N.jsxs(N.Fragment,{children:[N.jsx("div",{className:"mt-1 shrink-0",children:N.jsx(mx,{size:28,isThinking:!!le.pending})}),N.jsxs("div",{className:"flex-1 min-w-0 group",children:[N.jsx(zD,{seconds:le.thoughtSeconds,tokens:le.tokens,context:le.context}),N.jsx(LD,{content:le.pending?"Thinking":le.content,isStreaming:!!le.pending,onOpenArtifact:D}),!le.pending&&N.jsxs("div",{className:"mt-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity",children:[N.jsx("button",{onClick:()=>Se(le.id,le.content),className:"p-1.5 rounded-lg hover:bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer",title:"Copy response",children:C===le.id?N.jsx(up,{size:14,className:"text-[var(--accent)]"}):N.jsx(cp,{size:14})}),N.jsx("button",{onClick:()=>Ee(Be),className:"p-1.5 rounded-lg hover:bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer",title:"Regenerate",children:N.jsx(gA,{size:14})}),N.jsx("button",{onClick:()=>Q(H=>({...H,[le.id]:"up"})),className:`p-1.5 rounded-lg hover:bg-[var(--bg-surface)] cursor-pointer ${oe[le.id]==="up"?"text-[var(--accent)]":"text-[var(--text-secondary)]"}`,title:"Helpful",children:N.jsx(SA,{size:14})}),N.jsx("button",{onClick:()=>Q(H=>({...H,[le.id]:"down"})),className:`p-1.5 rounded-lg hover:bg-[var(--bg-surface)] cursor-pointer ${oe[le.id]==="down"?"text-[var(--accent)]":"text-[var(--text-secondary)]"}`,title:"Not helpful",children:N.jsx(yA,{size:14})})]})]})]})},le.id))})}),N.jsx("div",{className:"px-4 pb-4 pt-2 bg-[var(--frosted-bg)] backdrop-blur-md",children:Qe})]})]}),N.jsx(Su,{children:O&&N.jsx(ND,{artifact:O,onClose:()=>D(null)})})]})]})]})}mM.createRoot(document.getElementById("root")).render(N.jsx(lM.StrictMode,{children:N.jsx(VD,{})}));
