var lh={exports:{}},ul={};var J_;function By(){if(J_)return ul;J_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return ul.Fragment=e,ul.jsx=i,ul.jsxs=i,ul}var j_;function Hy(){return j_||(j_=1,lh.exports=By()),lh.exports}var Lt=Hy(),uh={exports:{}},le={};var $_;function Gy(){if($_)return le;$_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),E=Symbol.iterator;function T(N){return N===null||typeof N!="object"?null:(N=E&&N[E]||N["@@iterator"],typeof N=="function"?N:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,x={};function C(N,Q,vt){this.props=N,this.context=Q,this.refs=x,this.updater=vt||U}C.prototype.isReactComponent={},C.prototype.setState=function(N,Q){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,Q,"setState")},C.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function I(){}I.prototype=C.prototype;function D(N,Q,vt){this.props=N,this.context=Q,this.refs=x,this.updater=vt||U}var L=D.prototype=new I;L.constructor=D,y(L,C.prototype),L.isPureReactComponent=!0;var O=Array.isArray;function M(){}var w={H:null,A:null,T:null,S:null},J=Object.prototype.hasOwnProperty;function B(N,Q,vt){var yt=vt.ref;return{$$typeof:o,type:N,key:Q,ref:yt!==void 0?yt:null,props:vt}}function W(N,Q){return B(N.type,Q,N.props)}function j(N){return typeof N=="object"&&N!==null&&N.$$typeof===o}function dt(N){var Q={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(vt){return Q[vt]})}var X=/\/+/g;function it(N,Q){return typeof N=="object"&&N!==null&&N.key!=null?dt(""+N.key):Q.toString(36)}function k(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(M,M):(N.status="pending",N.then(function(Q){N.status==="pending"&&(N.status="fulfilled",N.value=Q)},function(Q){N.status==="pending"&&(N.status="rejected",N.reason=Q)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function H(N,Q,vt,yt,Et){var Bt=typeof N;(Bt==="undefined"||Bt==="boolean")&&(N=null);var te=!1;if(N===null)te=!0;else switch(Bt){case"bigint":case"string":case"number":te=!0;break;case"object":switch(N.$$typeof){case o:case e:te=!0;break;case S:return te=N._init,H(te(N._payload),Q,vt,yt,Et)}}if(te)return Et=Et(N),te=yt===""?"."+it(N,0):yt,O(Et)?(vt="",te!=null&&(vt=te.replace(X,"$&/")+"/"),H(Et,Q,vt,"",function(Se){return Se})):Et!=null&&(j(Et)&&(Et=W(Et,vt+(Et.key==null||N&&N.key===Et.key?"":(""+Et.key).replace(X,"$&/")+"/")+te)),Q.push(Et)),1;te=0;var Mt=yt===""?".":yt+":";if(O(N))for(var Gt=0;Gt<N.length;Gt++)yt=N[Gt],Bt=Mt+it(yt,Gt),te+=H(yt,Q,vt,Bt,Et);else if(Gt=T(N),typeof Gt=="function")for(N=Gt.call(N),Gt=0;!(yt=N.next()).done;)yt=yt.value,Bt=Mt+it(yt,Gt++),te+=H(yt,Q,vt,Bt,Et);else if(Bt==="object"){if(typeof N.then=="function")return H(k(N),Q,vt,yt,Et);throw Q=String(N),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return te}function ot(N,Q,vt){if(N==null)return N;var yt=[],Et=0;return H(N,yt,"","",function(Bt){return Q.call(vt,Bt,Et++)}),yt}function $(N){if(N._status===-1){var Q=N._result,vt=Q();vt.then(function(yt){(N._status===0||N._status===-1)&&(N._status=1,N._result=yt,vt.status===void 0&&(vt.status="fulfilled",vt.value=yt))},function(yt){(N._status===0||N._status===-1)&&(N._status=2,N._result=yt,vt.status===void 0&&(vt.status="rejected",vt.reason=yt))}),N._status===-1&&(N._status=0,N._result=vt)}if(N._status===1)return N._result.default;throw N._result}var lt=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function xt(N){var Q=w.T,vt={};vt.types=Q!==null?Q.types:null,w.T=vt;try{var yt=N(),Et=w.S;Et!==null&&Et(vt,yt),typeof yt=="object"&&yt!==null&&typeof yt.then=="function"&&yt.then(M,lt)}catch(Bt){lt(Bt)}finally{Q!==null&&vt.types!==null&&(Q.types=vt.types),w.T=Q}}function Vt(N){var Q=w.T;if(Q!==null){var vt=Q.types;vt===null?Q.types=[N]:vt.indexOf(N)===-1&&vt.push(N)}else xt(Vt.bind(null,N))}var $t={map:ot,forEach:function(N,Q,vt){ot(N,function(){Q.apply(this,arguments)},vt)},count:function(N){var Q=0;return ot(N,function(){Q++}),Q},toArray:function(N){return ot(N,function(Q){return Q})||[]},only:function(N){if(!j(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return le.Activity=g,le.Children=$t,le.Component=C,le.Fragment=i,le.Profiler=u,le.PureComponent=D,le.StrictMode=s,le.Suspense=_,le.ViewTransition=v,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,le.__COMPILER_RUNTIME={__proto__:null,c:function(N){return w.H.useMemoCache(N)}},le.addTransitionType=Vt,le.cache=function(N){return function(){return N.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(N,Q,vt){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var yt=y({},N.props),Et=N.key;if(Q!=null)for(Bt in Q.key!==void 0&&(Et=""+Q.key),Q)!J.call(Q,Bt)||Bt==="key"||Bt==="__self"||Bt==="__source"||Bt==="ref"&&Q.ref===void 0||(yt[Bt]=Q[Bt]);var Bt=arguments.length-2;if(Bt===1)yt.children=vt;else if(1<Bt){for(var te=Array(Bt),Mt=0;Mt<Bt;Mt++)te[Mt]=arguments[Mt+2];yt.children=te}return B(N.type,Et,yt)},le.createContext=function(N){return N={$$typeof:d,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:f,_context:N},N},le.createElement=function(N,Q,vt){var yt,Et={},Bt=null;if(Q!=null)for(yt in Q.key!==void 0&&(Bt=""+Q.key),Q)J.call(Q,yt)&&yt!=="key"&&yt!=="__self"&&yt!=="__source"&&(Et[yt]=Q[yt]);var te=arguments.length-2;if(te===1)Et.children=vt;else if(1<te){for(var Mt=Array(te),Gt=0;Gt<te;Gt++)Mt[Gt]=arguments[Gt+2];Et.children=Mt}if(N&&N.defaultProps)for(yt in te=N.defaultProps,te)Et[yt]===void 0&&(Et[yt]=te[yt]);return B(N,Bt,Et)},le.createRef=function(){return{current:null}},le.forwardRef=function(N){return{$$typeof:h,render:N}},le.isValidElement=j,le.lazy=function(N){return{$$typeof:S,_payload:{_status:-1,_result:N},_init:$}},le.memo=function(N,Q){return{$$typeof:p,type:N,compare:Q===void 0?null:Q}},le.startTransition=xt,le.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},le.use=function(N){return w.H.use(N)},le.useActionState=function(N,Q,vt){return w.H.useActionState(N,Q,vt)},le.useCallback=function(N,Q){return w.H.useCallback(N,Q)},le.useContext=function(N){return w.H.useContext(N)},le.useDebugValue=function(){},le.useDeferredValue=function(N,Q){return w.H.useDeferredValue(N,Q)},le.useEffect=function(N,Q){return w.H.useEffect(N,Q)},le.useEffectEvent=function(N){return w.H.useEffectEvent(N)},le.useId=function(){return w.H.useId()},le.useImperativeHandle=function(N,Q,vt){return w.H.useImperativeHandle(N,Q,vt)},le.useInsertionEffect=function(N,Q){return w.H.useInsertionEffect(N,Q)},le.useLayoutEffect=function(N,Q){return w.H.useLayoutEffect(N,Q)},le.useMemo=function(N,Q){return w.H.useMemo(N,Q)},le.useOptimistic=function(N,Q){return w.H.useOptimistic(N,Q)},le.useReducer=function(N,Q,vt){return w.H.useReducer(N,Q,vt)},le.useRef=function(N){return w.H.useRef(N)},le.useState=function(N){return w.H.useState(N)},le.useSyncExternalStore=function(N,Q,vt){return w.H.useSyncExternalStore(N,Q,vt)},le.useTransition=function(){return w.H.useTransition()},le.version="19.3.1",le}var tv;function wp(){return tv||(tv=1,uh.exports=Gy()),uh.exports}var ke=wp(),ch={exports:{}},cl={},fh={exports:{}},dh={};var ev;function Vy(){return ev||(ev=1,(function(o){function e(k,H){var ot=k.length;k.push(H);t:for(;0<ot;){var $=ot-1>>>1,lt=k[$];if(0<u(lt,H))k[$]=H,k[ot]=lt,ot=$;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var H=k[0],ot=k.pop();if(ot!==H){k[0]=ot;t:for(var $=0,lt=k.length,xt=lt>>>1;$<xt;){var Vt=2*($+1)-1,$t=k[Vt],N=Vt+1,Q=k[N];if(0>u($t,ot))N<lt&&0>u(Q,$t)?(k[$]=Q,k[N]=ot,$=N):(k[$]=$t,k[Vt]=ot,$=Vt);else if(N<lt&&0>u(Q,ot))k[$]=Q,k[N]=ot,$=N;else break t}}return H}function u(k,H){var ot=k.sortIndex-H.sortIndex;return ot!==0?ot:k.id-H.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var _=[],p=[],S=1,g=null,v=3,E=!1,T=!1,U=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function D(k){for(var H=i(p);H!==null;){if(H.callback===null)s(p);else if(H.startTime<=k)s(p),H.sortIndex=H.expirationTime,e(_,H);else break;H=i(p)}}function L(k){if(U=!1,D(k),!T)if(i(_)!==null)T=!0,O||(O=!0,j());else{var H=i(p);H!==null&&it(L,H.startTime-k)}}var O=!1,M=-1,w=5,J=-1;function B(){return y?!0:!(o.unstable_now()-J<w)}function W(){if(y=!1,O){var k=o.unstable_now();J=k;var H=!0;try{t:{T=!1,U&&(U=!1,C(M),M=-1),E=!0;var ot=v;try{e:{for(D(k),g=i(_);g!==null&&!(g.expirationTime>k&&B());){var $=g.callback;if(typeof $=="function"){g.callback=null,v=g.priorityLevel;var lt=$(g.expirationTime<=k);if(k=o.unstable_now(),typeof lt=="function"){g.callback=lt,D(k),H=!0;break e}g===i(_)&&s(_),D(k)}else s(_);g=i(_)}if(g!==null)H=!0;else{var xt=i(p);xt!==null&&it(L,xt.startTime-k),H=!1}}break t}finally{g=null,v=ot,E=!1}H=void 0}}finally{H?j():O=!1}}}var j;if(typeof I=="function")j=function(){I(W)};else if(typeof MessageChannel<"u"){var dt=new MessageChannel,X=dt.port2;dt.port1.onmessage=W,j=function(){X.postMessage(null)}}else j=function(){x(W,0)};function it(k,H){M=x(function(){k(o.unstable_now())},H)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(k){switch(v){case 1:case 2:case 3:var H=3;break;default:H=v}var ot=v;v=H;try{return k()}finally{v=ot}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(k,H){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var ot=v;v=k;try{return H()}finally{v=ot}},o.unstable_scheduleCallback=function(k,H,ot){var $=o.unstable_now();switch(typeof ot=="object"&&ot!==null?(ot=ot.delay,ot=typeof ot=="number"&&0<ot?$+ot:$):ot=$,k){case 1:var lt=-1;break;case 2:lt=250;break;case 5:lt=1073741823;break;case 4:lt=1e4;break;default:lt=5e3}return lt=ot+lt,k={id:S++,callback:H,priorityLevel:k,startTime:ot,expirationTime:lt,sortIndex:-1},ot>$?(k.sortIndex=ot,e(p,k),i(_)===null&&k===i(p)&&(U?(C(M),M=-1):U=!0,it(L,ot-$))):(k.sortIndex=lt,e(_,k),T||E||(T=!0,O||(O=!0,j()))),k},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(k){var H=v;return function(){var ot=v;v=H;try{return k.apply(this,arguments)}finally{v=ot}}}})(dh)),dh}var nv;function Xy(){return nv||(nv=1,fh.exports=Vy()),fh.exports}var hh={exports:{}},In={};var iv;function ky(){if(iv)return In;iv=1;var o=wp();function e(S){var g="https://react.dev/errors/"+S;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+S+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(S,g,v){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:E==null?null:E===d?d:""+E,children:S,containerInfo:g,implementation:v}}var _=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(S,g){if(S==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return In.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,In.browser=function(S){return{$$typeof:f,_reason:S}},In.createPortal=function(S,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return h(S,g,null,v)},In.flushSync=function(S){var g=_.T,v=s.p;try{if(_.T=null,s.p=2,S)return S()}finally{_.T=g,s.p=v,s.d.f()}},In.preconnect=function(S,g){typeof S=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(S,g))},In.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},In.preinit=function(S,g){if(typeof S=="string"&&g&&typeof g.as=="string"){var v=g.as,E=p(v,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,U=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?s.d.S(S,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:E,integrity:T,fetchPriority:U}):v==="script"&&s.d.X(S,{crossOrigin:E,integrity:T,fetchPriority:U,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},In.preinitModule=function(S,g){if(typeof S=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=p(g.as,g.crossOrigin);s.d.M(S,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(S)},In.preload=function(S,g){if(typeof S=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,E=p(v,g.crossOrigin);s.d.L(S,v,{crossOrigin:E,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},In.preloadModule=function(S,g){if(typeof S=="string")if(g){var v=p(g.as,g.crossOrigin);s.d.m(S,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(S)},In.requestFormReset=function(S){s.d.r(S)},In.unstable_batchedUpdates=function(S,g){return S(g)},In.useFormState=function(S,g,v){return _.H.useFormState(S,g,v)},In.useFormStatus=function(){return _.H.useHostTransitionStatus()},In.version="19.3.1",In}var av;function Wy(){if(av)return hh.exports;av=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),hh.exports=ky(),hh.exports}var rv;function qy(){if(rv)return cl;rv=1;var o=Xy(),e=wp(),i=Wy();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function _(t){if(f(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){a=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return _(l),t;if(c===r)return _(l),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=l,r=c;else{for(var m=!1,A=l.child;A;){if(A===a){m=!0,a=l,r=c;break}if(A===r){m=!0,r=l,a=c;break}A=A.sibling}if(!m){for(A=c.child;A;){if(A===a){m=!0,a=c,r=l;break}if(A===r){m=!0,r=c,a=l;break}A=A.sibling}if(!m)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function S(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=S(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,l,c))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=v(t);return a===null||U(n,t,a.child,{foundSelf:!1}),n}function U(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&U(t,n,a.child,r))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,C=null;function I(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function D(t,n,a){return t===a?(C=t,!1):t===n?(C!==null&&(x=t),!0):!1}function L(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var r=0,l=t;l;l=a(l))r++;l=0;for(var c=n;c;c=a(c))l++;for(;0<r-l;)t=a(t),r--;for(;0<l-r;)n=a(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var M=Object.assign,w=Symbol.for("react.element"),J=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),W=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),dt=Symbol.for("react.profiler"),X=Symbol.for("react.consumer"),it=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),ot=Symbol.for("react.suspense_list"),$=Symbol.for("react.memo"),lt=Symbol.for("react.lazy"),xt=Symbol.for("react.activity"),Vt=Symbol.for("react.legacy_hidden"),$t=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),Q=Symbol.for("react.recoverable"),vt=Symbol.iterator;function yt(t){return t===null||typeof t!="object"?null:(t=vt&&t[vt]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function Bt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case W:return"Fragment";case dt:return"Profiler";case j:return"StrictMode";case H:return"Suspense";case ot:return"SuspenseList";case xt:return"Activity";case N:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case B:return"Portal";case it:return t.displayName||"Context";case X:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case $:return n=t.displayName||null,n!==null?n:Bt(t.type)||"Memo";case lt:n=t._payload,t=t._init;try{return Bt(t(n))}catch{}}return null}var te=Array.isArray,Mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Se={pending:!1,data:null,method:null,action:null},me=[],je=-1;function Pe(t){return{current:t}}function we(t){0>je||(t.current=me[je],me[je]=null,je--)}function ne(t,n){je++,me[je]=t.current,t.current=n}var cn=Pe(null),$e=Pe(null),fn=Pe(null),Cn=Pe(null);function wn(t,n){switch(ne(fn,n),ne($e,t),ne(cn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?s_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=s_(n),t=o_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}we(cn),ne(cn,t)}function q(){we(cn),we($e),we(fn)}function Fn(t){var n=t.memoizedState;n!==null&&(Xs._currentValue=n.memoizedState,ne(Cn,t)),n=cn.current;var a=o_(n,t.type);n!==a&&(ne($e,t),ne(cn,a))}function Fe(t){$e.current===t&&(we(cn),we($e)),Cn.current===t&&(we(Cn),Xs._currentValue=Se)}var We,It;function qe(t){if(We===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);We=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+We+t+It}var jt=!1;function re(t,n){if(!t||jt)return"";jt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Ft){var Y=Ft}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(Ft){Y=Ft}_t=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ft){Y=Ft}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Ft){if(Ft&&Y&&typeof Ft.stack=="string")return[Ft.stack,Y.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),m=c[0],A=c[1];if(m&&A){var z=m.split(`
`),K=A.split(`
`);for(l=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;l<K.length&&!K[l].includes("DetermineComponentFrameRoot");)l++;if(r===z.length||l===K.length)for(r=z.length-1,l=K.length-1;1<=r&&0<=l&&z[r]!==K[l];)l--;for(;1<=r&&0<=l;r--,l--)if(z[r]!==K[l]){if(r!==1||l!==1)do if(r--,l--,0>l||z[r]!==K[l]){var st=`
`+z[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=l);break}}}finally{jt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?qe(a):""}function P(t,n){switch(t.tag){case 26:case 27:case 5:return qe(t.type);case 16:return qe("Lazy");case 13:return t.child!==n&&n!==null?qe("Suspense Fallback"):qe("Suspense");case 19:return qe("SuspenseList");case 0:case 15:return re(t.type,!1);case 11:return re(t.type.render,!1);case 1:return re(t.type,!0);case 31:return qe("Activity");case 30:return qe("ViewTransition");default:return""}}function b(t){try{var n="",a=null;do n+=P(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var et=Object.prototype.hasOwnProperty,bt=o.unstable_scheduleCallback,St=o.unstable_cancelCallback,wt=o.unstable_shouldYield,Ot=o.unstable_requestPaint,ft=o.unstable_now,mt=o.unstable_getCurrentPriorityLevel,Dt=o.unstable_ImmediatePriority,F=o.unstable_UserBlockingPriority,pt=o.unstable_NormalPriority,ht=o.unstable_LowPriority,Nt=o.unstable_IdlePriority,At=o.log,Ut=o.unstable_setDisableYieldValue,Qt=null,ee=null;function Tt(t){if(typeof At=="function"&&Ut(t),ee&&typeof ee.setStrictMode=="function")try{ee.setStrictMode(Qt,t)}catch{}}var Wt=Math.clz32?Math.clz32:De,ce=Math.log,Ht=Math.LN2;function De(t){return t>>>=0,t===0?32:31-(ce(t)/Ht|0)|0}var en=256,ni=262144,Tr=4194304;function Di(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ns(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var A=r&134217727;return A!==0?(r=A&~c,r!==0?l=Di(r):(m&=A,m!==0?l=Di(m):a||(a=A&~t,a!==0&&(l=Di(a))))):(A=r&~c,A!==0?l=Di(A):m!==0?l=Di(m):a||(a=r&~t,a!==0&&(l=Di(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Ia(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function go(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Wt(a),l=1<<r;n|=t[r],a&=~l}return n}function fa(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function is(){var t=Tr;return Tr<<=1,(Tr&62914560)===0&&(Tr=4194304),t}function as(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function za(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function rs(t,n,a,r,l,c){var m=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,z=t.expirationTimes,K=t.hiddenUpdates;for(a=m&~a;0<a;){var st=31-Wt(a),_t=1<<st;A[st]=0,z[st]=-1;var Y=K[st];if(Y!==null)for(K[st]=null,st=0;st<Y.length;st++){var rt=Y[st];rt!==null&&(rt.lane&=-536870913)}a&=~_t}r!==0&&_o(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~n))}function _o(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Wt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function vo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Wt(a),l=1<<r;l&n|t[r]&n&&(t[r]|=n),a&=~l}}function Fa(t,n){var a=n&-n;return a=(a&42)!==0?1:So(a),(a&(t.suspendedLanes|n))!==0?0:a}function So(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ss(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function xo(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:k_(t.type))}function wl(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Ni=Math.random().toString(36).slice(2),Sn="__reactFiber$"+Ni,Dn="__reactProps$"+Ni,R="__reactContainer$"+Ni,G="__reactEvents$"+Ni,ut="__reactListeners$"+Ni,nt="__reactHandles$"+Ni,at="__reactResources$"+Ni,Rt="__reactMarker$"+Ni,kt="__reactLoad$"+Ni;function Ct(t){delete t[Sn],delete t[Dn],delete t[ut],delete t[nt]}function zt(t){var n;if(n=t[Sn])return n;for(var a=t.parentNode;a;){if(n=a[R]||a[Sn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=T_(t);t!==null;){if(a=t[Sn])return a;t=T_(t)}return n}t=a,a=t.parentNode}return null}function Yt(t){if(t=t[Sn]||t[R]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ie(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function fe(t){var n=t[at];return n||(n=t[at]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Pt(t){t[Rt]=!0}function _e(t){t[kt]=void 0}var nn=new Set,Be={};function be(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Be[t]=n,t=0;t<n.length;t++)nn.add(n[t])}var Zt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),En={},Re={};function da(t){return et.call(Re,t)?!0:et.call(En,t)?!1:Zt.test(t)?Re[t]=!0:(En[t]=!0,!1)}var se=!1;function br(){var t=se;return se=!1,t}function ii(t,n,a){if(da(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function mi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function de(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Ne(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Zn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Je(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(m){a=""+m,c.call(this,m)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function sn(t){if(!t._valueTracker){var n=Zn(t)?"checked":"value";t._valueTracker=Je(t,n,""+t[n])}}function gi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Zn(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Dl=/[\n"\\]/g;function _i(t){return t.replace(Dl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Fc(t,n,a,r,l,c,m,A){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Ne(n)):t.value!==""+Ne(n)&&(t.value=""+Ne(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?Bc(t,Ne(t.value)):Bc(t,Ne(n)):a!=null?Bc(t,Ne(a)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+Ne(A):t.removeAttribute("name")}function Kp(t,n,a,r,l,c,m,A){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){sn(t);return}a=a!=null?""+Ne(a):"",n=n!=null?""+Ne(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=A?t.checked:!!r,t.defaultChecked=!!r,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),sn(t)}function Bc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function os(t,n,a,r){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Ne(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Qp(t,n,a){if(n!=null&&(n=""+Ne(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Ne(a):""}function Jp(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(te(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Ne(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),sn(t)}function ls(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var ox=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function jp(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||ox.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function $p(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",se=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&a[l]!==r&&(jp(t,l,r),se=!0)}else for(var c in n)n.hasOwnProperty(c)&&jp(t,c,n[c])}function Hc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ux=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Nl(t){return ux.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function qi(){}var Gc=null;function Vc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var us=null,cs=null;function tm(t){var n=Yt(t);if(n&&(t=n.stateNode)){var a=t[Dn]||null;t:switch(t=n.stateNode,n.type){case"input":if(Fc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_i(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var l=r[Dn]||null;if(!l)throw Error(s(90));Fc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&gi(r)}break t;case"textarea":Qp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&os(t,!!a.multiple,n,!1)}}}var Xc=!1;function em(t,n,a){if(Xc)return t(n,a);Xc=!0;try{var r=t(n);return r}finally{if(Xc=!1,(us!==null||cs!==null)&&(Nu(),us&&(n=us,t=cs,cs=us=null,tm(n),t)))for(n=0;n<t.length;n++)tm(t[n])}}function Mo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Dn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),kc=!1;if(ha)try{var yo={};Object.defineProperty(yo,"passive",{get:function(){kc=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{kc=!1}var Ba=null,Wc=null,Ul=null;function nm(){if(Ul)return Ul;var t,n=Wc,a=n.length,r,l="value"in Ba?Ba.value:Ba.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var m=a-t;for(r=1;r<=m&&n[a-r]===l[c-r];r++);return Ul=l.slice(t,1<r?1-r:void 0)}function Ll(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ol(){return!0}function im(){return!1}function Xn(t){function n(a,r,l,c,m){this._reactName=a,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(c):c[A]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Ol:im,this.isPropagationStopped=im,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ol)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ol)},persist:function(){},isPersistent:Ol}),n}var Ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pl=Xn(Ha),Eo=M({},Ha,{view:0,detail:0}),cx=Xn(Eo),qc,Yc,To,Il=M({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==To&&(To&&t.type==="mousemove"?(qc=t.screenX-To.screenX,Yc=t.screenY-To.screenY):Yc=qc=0,To=t),qc)},movementY:function(t){return"movementY"in t?t.movementY:Yc}}),am=Xn(Il),fx=M({},Il,{dataTransfer:0}),dx=Xn(fx),hx=M({},Eo,{relatedTarget:0}),Zc=Xn(hx),px=M({},Ha,{animationName:0,elapsedTime:0,pseudoElement:0}),mx=Xn(px),gx=M({},Ha,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),_x=Xn(gx),vx=M({},Ha,{data:0}),rm=Xn(vx),Sx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Mx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Mx[t])?!!n[t]:!1}function Kc(){return yx}var Ex=M({},Eo,{key:function(t){if(t.key){var n=Sx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ll(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?xx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kc,charCode:function(t){return t.type==="keypress"?Ll(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ll(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Tx=Xn(Ex),bx=M({},Il,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sm=Xn(bx),Ax=M({},Ha,{submitter:0}),Rx=Xn(Ax),Cx=M({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kc}),wx=Xn(Cx),Dx=M({},Ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),Nx=Xn(Dx),Ux=M({},Il,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Lx=Xn(Ux),Ox=M({},Ha,{newState:0,oldState:0,source:0}),Px=Xn(Ox),Ix=[9,13,27,32],Qc=ha&&"CompositionEvent"in window,bo=null;ha&&"documentMode"in document&&(bo=document.documentMode);var zx=ha&&"TextEvent"in window&&!bo,om=ha&&(!Qc||bo&&8<bo&&11>=bo),lm=" ",um=!1;function cm(t,n){switch(t){case"keyup":return Ix.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var fs=!1;function Fx(t,n){switch(t){case"compositionend":return fm(n);case"keypress":return n.which!==32?null:(um=!0,lm);case"textInput":return t=n.data,t===lm&&um?null:t;default:return null}}function Bx(t,n){if(fs)return t==="compositionend"||!Qc&&cm(t,n)?(t=nm(),Ul=Wc=Ba=null,fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return om&&n.locale!=="ko"?null:n.data;default:return null}}var Hx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Hx[t.type]:n==="textarea"}function hm(t,n,a,r){us?cs?cs.push(r):cs=[r]:us=r,n=zu(n,"onChange"),0<n.length&&(a=new Pl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Ao=null,Ro=null;function Gx(t){t_(t,0)}function zl(t){var n=ie(t);if(gi(n))return t}function pm(t,n){if(t==="change")return n}var mm=!1;if(ha){var Jc;if(ha){var jc="oninput"in document;if(!jc){var gm=document.createElement("div");gm.setAttribute("oninput","return;"),jc=typeof gm.oninput=="function"}Jc=jc}else Jc=!1;mm=Jc&&(!document.documentMode||9<document.documentMode)}function _m(){Ao&&(Ao.detachEvent("onpropertychange",vm),Ro=Ao=null)}function vm(t){if(t.propertyName==="value"&&zl(Ro)){var n=[];hm(n,Ro,t,Vc(t)),em(Gx,n)}}function Vx(t,n,a){t==="focusin"?(_m(),Ao=n,Ro=a,Ao.attachEvent("onpropertychange",vm)):t==="focusout"&&_m()}function Xx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return zl(Ro)}function kx(t,n){if(t==="click")return zl(n)}function Wx(t,n){if(t==="input"||t==="change")return zl(n)}function qx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ai=typeof Object.is=="function"?Object.is:qx;function Co(t,n){if(ai(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var l=a[r];if(!et.call(n,l)||!ai(t[l],n[l]))return!1}return!0}function $c(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Sm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function xm(t,n){var a=Sm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Sm(a)}}function Mm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Mm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ym(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=$c(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=$c(t.document)}return n}function tf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Yx=ha&&"documentMode"in document&&11>=document.documentMode,ds=null,ef=null,wo=null,nf=!1;function Em(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;nf||ds==null||ds!==$c(r)||(r=ds,"selectionStart"in r&&tf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),wo&&Co(wo,r)||(wo=r,r=zu(ef,"onSelect"),0<r.length&&(n=new Pl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=ds)))}function Ar(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var hs={animationend:Ar("Animation","AnimationEnd"),animationiteration:Ar("Animation","AnimationIteration"),animationstart:Ar("Animation","AnimationStart"),transitionrun:Ar("Transition","TransitionRun"),transitionstart:Ar("Transition","TransitionStart"),transitioncancel:Ar("Transition","TransitionCancel"),transitionend:Ar("Transition","TransitionEnd")},af={},Tm={};ha&&(Tm=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function Rr(t){if(af[t])return af[t];if(!hs[t])return t;var n=hs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Tm)return af[t]=n[a];return t}var bm=Rr("animationend"),Am=Rr("animationiteration"),Rm=Rr("animationstart"),Zx=Rr("transitionrun"),Kx=Rr("transitionstart"),Qx=Rr("transitioncancel"),Cm=Rr("transitionend"),wm=new Map,rf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rf.push("scrollEnd");function Ui(t,n){wm.set(t,n),be(n,[t])}var Jx=0;function pa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ii.identifierPrefix;var a=Jx++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Dm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ls;if(a!==null)for(var r=0;r<a.length;r++){var l=t[a[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ma(t,n){return t=Dm(t),n=Dm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Fl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},vi=[],ps=0,sf=0;function Bl(){for(var t=ps,n=sf=ps=0;n<t;){var a=vi[n];vi[n++]=null;var r=vi[n];vi[n++]=null;var l=vi[n];vi[n++]=null;var c=vi[n];if(vi[n++]=null,r!==null&&l!==null){var m=r.pending;m===null?l.next=l:(l.next=m.next,m.next=l),r.pending=l}c!==0&&Nm(a,l,c)}}function Hl(t,n,a,r){vi[ps++]=t,vi[ps++]=n,vi[ps++]=a,vi[ps++]=r,sf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function of(t,n,a,r){return Hl(t,n,a,r),Gl(t)}function Cr(t,n){return Hl(t,null,null,n),Gl(t)}function Nm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Wt(a),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=a|536870912),c):null}function Gl(t){if(50<Jo)throw Jo=0,Du=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ms={};function jx(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,n,a,r){return new jx(t,n,a,r)}function lf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ga(t,n){var a=t.alternate;return a===null?(a=Kn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Um(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Vl(t,n,a,r,l,c){var m=0;if(r=t,typeof r=="function")lf(r)&&(m=1);else if(typeof r=="string")m=Ay(t,a,cn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case xt:return t=Kn(31,a,n,l),t.elementType=xt,t.lanes=c,t;case W:return wr(a.children,l,c,n);case j:m=8,l|=24;break;case dt:return t=Kn(12,a,n,l|2),t.elementType=dt,t.lanes=c,t;case H:return t=Kn(13,a,n,l),t.elementType=H,t.lanes=c,t;case ot:return t=Kn(19,a,n,l),t.elementType=ot,t.lanes=c,t;case Vt:case N:return t=l|32,t=Kn(30,a,n,t),t.elementType=N,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case it:m=10;break t;case X:m=9;break t;case k:m=11;break t;case $:m=14;break t;case lt:m=16,r=null;break t}m=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Kn(m,a,n,l),n.elementType=t,n.type=r,n.lanes=c,n}function wr(t,n,a,r){return t=Kn(7,t,r,n),t.lanes=a,t}function uf(t,n,a){return t=Kn(6,t,null,n),t.lanes=a,t}function Lm(t){var n=Kn(18,null,null,0);return n.stateNode=t,n}function cf(t,n,a){return n=Kn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Om=new WeakMap;function Si(t,n){if(typeof t=="object"&&t!==null){var a=Om.get(t);return a!==void 0?a:(n={value:t,source:n,stack:b(n)},Om.set(t,n),n)}return{value:t,source:n,stack:b(n)}}var gs=[],_s=0,Xl=null,Do=0,xi=[],Mi=0,Ga=null,Yi=1,Zi="";function _a(t,n){gs[_s++]=Do,gs[_s++]=Xl,Xl=t,Do=n}function Pm(t,n,a){xi[Mi++]=Yi,xi[Mi++]=Zi,xi[Mi++]=Ga,Ga=t;var r=Yi;t=Zi;var l=32-Wt(r)-1;r&=~(1<<l),a+=1;var c=32-Wt(n)+l;if(30<c){var m=l-l%5;c=(r&(1<<m)-1).toString(32),r>>=m,l-=m,Yi=1<<32-Wt(n)+l|a<<l|r,Zi=c+t}else Yi=1<<c|a<<l|r,Zi=t}function kl(t){t.return!==null&&(_a(t,1),Pm(t,1,0))}function ff(t){for(;t===Xl;)Xl=gs[--_s],gs[_s]=null,Do=gs[--_s],gs[_s]=null;for(;t===Ga;)Ga=xi[--Mi],xi[Mi]=null,Zi=xi[--Mi],xi[Mi]=null,Yi=xi[--Mi],xi[Mi]=null}function Im(t,n){xi[Mi++]=Yi,xi[Mi++]=Zi,xi[Mi++]=Ga,Yi=n.id,Zi=n.overflow,Ga=t}var Tn=null,Ke=null,ve=!1,Va=null,yi=!1,df=Error(s(519));function Xa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw No(Si(n,t)),df}function zm(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Sn]=t,n[Dn]=r,a){case"dialog":Me("cancel",n),Me("close",n);break;case"iframe":case"object":case"embed":Me("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)Me($o[a],n);break;case"source":Me("error",n);break;case"img":case"image":case"link":Me("error",n),Me("load",n);break;case"details":Me("toggle",n);break;case"input":Me("invalid",n),Kp(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Me("invalid",n);break;case"textarea":Me("invalid",n),Jp(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||a_(n.textContent,a)?(r.popover!=null&&(Me("beforetoggle",n),Me("toggle",n)),r.onScroll!=null&&Me("scroll",n),r.onScrollEnd!=null&&Me("scrollend",n),r.onClick!=null&&(n.onclick=qi),n=!0):n=!1,n||Xa(t,!0)}function Wl(t){for(Tn=t.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:Tn=Tn.return}}function vs(t){if(t!==Tn)return!1;if(!ve)return Wl(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Vd(t.type,t.memoizedProps)),a=!a),a&&Ke&&Xa(t),Wl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=E_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=E_(t)}else n===27?(n=Ke,rr(t.type)?(t=Jd,Jd=null,Ke=t):Ke=n):Ke=Tn?Ti(t.stateNode.nextSibling):null;return!0}function Dr(){Ke=Tn=null,ve=!1}function hf(){var t=Va;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),Va=null),t}function No(t){Va===null?Va=[t]:Va.push(t)}var pf=Pe(null),Nr=null,va=null;function ka(t,n,a){ne(pf,n._currentValue),n._currentValue=a}function Sa(t){t._currentValue=pf.current,we(pf)}function ql(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function mf(t,n,a,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var A=c;c=l;for(var z=0;z<n.length;z++)if(A.context===n[z]){c.lanes|=a,A=c.alternate,A!==null&&(A.lanes|=a),ql(c.return,a,t),r||(m=null);break t}c=A.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(s(341));m.lanes|=a,c=m.alternate,c!==null&&(c.lanes|=a),ql(m,a,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,m=l.alternate,m!==null&&(m.lanes|=a),ql(l.return,a,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function Ur(t,n,a,r){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(s(387));if(m=m.memoizedProps,m!==null){var A=l.type;ai(l.pendingProps.value,m.value)||(t!==null?t.push(A):t=[A])}}else if(l===Cn.current){if(m=l.alternate,m===null)throw Error(s(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Xs):t=[Xs])}l=l.return}return t!==null&&mf(n,t,a,r),n.flags|=262144,t!==null}function Yl(t){for(t=t.firstContext;t!==null;){if(!ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Lr(t){Nr=t,va=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Nn(t){return Fm(Nr,t)}function Zl(t,n){return Nr===null&&Lr(t),Fm(t,n)}function Fm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},va===null){if(t===null)throw Error(s(308));va=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else va=va.next=n;return a}var $x=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},tM=o.unstable_scheduleCallback,eM=o.unstable_NormalPriority,pn={$$typeof:it,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function gf(){return{controller:new $x,data:new Map,refCount:0}}function Uo(t){t.refCount--,t.refCount===0&&tM(eM,function(){t.controller.abort()})}function Bm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Lo=null;function nM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Oo=null,_f=0,Or=0,Ss=null;function iM(t,n){if(Oo===null){var a=Oo=[];_f=0,Or=Ld(),Ss={status:"pending",value:void 0,then:function(r){a.push(r)}}}return _f++,n.then(Hm,Hm),n}function Hm(){if(--_f===0&&(Lo=null,Oo!==null)){Ss!==null&&(Ss.status="fulfilled");var t=Oo;Oo=null,Or=0,Ss=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function aM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),r}var Gm=Mt.S;Mt.S=function(t,n){if(L0=ft(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&iM(t,n),Lo!==null)for(var a=zs;a!==null;)Bm(a,Lo),a=a.next;if(a=t.types,a!==null){for(var r=zs;r!==null;)Bm(r,a),r=r.next;if(Or!==0){r=Lo,r===null&&(r=Lo=[]);for(var l=0;l<a.length;l++){var c=a[l];r.indexOf(c)===-1&&r.push(c)}}}Gm!==null&&Gm(t,n)};var Pr=Pe(null);function vf(){var t=Pr.current;return t!==null?t:Ze.pooledCache}function Kl(t,n){n===null?ne(Pr,Pr.current):ne(Pr,n.pool)}function Vm(){var t=vf();return t===null?null:{parent:pn._currentValue,pool:t}}var xs=Error(s(460)),Sf=Error(s(474)),Ql=Error(s(542)),Jl={then:function(){}};function Xm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function km(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(qi,qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,qm(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(qi,qi);else{if(t=Ze,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,qm(t),t}throw zr=n,xs}}function Ir(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(zr=a,xs):a}}var zr=null;function Wm(){if(zr===null)throw Error(s(459));var t=zr;return zr=null,t}function qm(t){if(t===xs||t===Ql)throw Error(s(483))}var Ms=null,Po=0;function jl(t){var n=Po;return Po+=1,Ms===null&&(Ms=[]),km(Ms,t,n)}function Wa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function $l(t,n){throw n.$$typeof===w?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Ym(t){function n(Z,V){if(t){var tt=Z.deletions;tt===null?(Z.deletions=[V],Z.flags|=16):tt.push(V)}}function a(Z,V){if(!t)return null;for(;V!==null;)n(Z,V),V=V.sibling;return null}function r(Z){for(var V=new Map;Z!==null;)Z.key===null?V.set(Z.index,Z):V.set(Z.key,Z),Z=Z.sibling;return V}function l(Z,V){return Z=ga(Z,V),Z.index=0,Z.sibling=null,Z}function c(Z,V,tt){return Z.index=tt,t?(tt=Z.alternate,tt!==null?(tt=tt.index,tt<V?(Z.flags|=2,V):tt):(Z.flags|=134217730,V)):(Z.flags|=1048576,V)}function m(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function A(Z,V,tt,gt){return V===null||V.tag!==6?(V=uf(tt,Z.mode,gt),V.return=Z,V):(V=l(V,tt),V.return=Z,V)}function z(Z,V,tt,gt){var qt=tt.type;return qt===W?(Z=st(Z,V,tt.props.children,gt,tt.key),Wa(Z,tt),Z):V!==null&&(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===lt&&Ir(qt)===V.type)?(V=l(V,tt.props),Wa(V,tt),V.return=Z,V):(V=Vl(tt.type,tt.key,tt.props,null,Z.mode,gt),Wa(V,tt),V.return=Z,V)}function K(Z,V,tt,gt){return V===null||V.tag!==4||V.stateNode.containerInfo!==tt.containerInfo||V.stateNode.implementation!==tt.implementation?(V=cf(tt,Z.mode,gt),V.return=Z,V):(V=l(V,tt.children||[]),V.return=Z,V)}function st(Z,V,tt,gt,qt){return V===null||V.tag!==7?(V=wr(tt,Z.mode,gt,qt),V.return=Z,V):(V=l(V,tt),V.return=Z,V)}function _t(Z,V,tt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=uf(""+V,Z.mode,tt),V.return=Z,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case J:return tt=Vl(V.type,V.key,V.props,null,Z.mode,tt),Wa(tt,V),tt.return=Z,tt;case B:return V=cf(V,Z.mode,tt),V.return=Z,V;case lt:return V=Ir(V),_t(Z,V,tt)}if(te(V)||yt(V))return V=wr(V,Z.mode,tt,null),V.return=Z,V;if(typeof V.then=="function")return _t(Z,jl(V),tt);if(V.$$typeof===it)return _t(Z,Zl(Z,V),tt);$l(Z,V)}return null}function Y(Z,V,tt,gt){var qt=V!==null?V.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return qt!==null?null:A(Z,V,""+tt,gt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case J:return tt.key===qt?z(Z,V,tt,gt):null;case B:return tt.key===qt?K(Z,V,tt,gt):null;case lt:return tt=Ir(tt),Y(Z,V,tt,gt)}if(te(tt)||yt(tt))return qt!==null?null:st(Z,V,tt,gt,null);if(typeof tt.then=="function")return Y(Z,V,jl(tt),gt);if(tt.$$typeof===it)return Y(Z,V,Zl(Z,tt),gt);$l(Z,tt)}return null}function rt(Z,V,tt,gt,qt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return Z=Z.get(tt)||null,A(V,Z,""+gt,qt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case J:return Z=Z.get(gt.key===null?tt:gt.key)||null,z(V,Z,gt,qt);case B:return Z=Z.get(gt.key===null?tt:gt.key)||null,K(V,Z,gt,qt);case lt:return gt=Ir(gt),rt(Z,V,tt,gt,qt)}if(te(gt)||yt(gt))return Z=Z.get(tt)||null,st(V,Z,gt,qt,null);if(typeof gt.then=="function")return rt(Z,V,tt,jl(gt),qt);if(gt.$$typeof===it)return rt(Z,V,tt,Zl(V,gt),qt);$l(V,gt)}return null}function Ft(Z,V,tt,gt){for(var qt=null,Ee=null,Jt=V,ae=V=0,_n=null;Jt!==null&&ae<tt.length;ae++){Jt.index>ae?(_n=Jt,Jt=null):_n=Jt.sibling;var Ce=Y(Z,Jt,tt[ae],gt);if(Ce===null){Jt===null&&(Jt=_n);break}t&&Jt&&Ce.alternate===null&&n(Z,Jt),V=c(Ce,V,ae),Ee===null?qt=Ce:Ee.sibling=Ce,Ee=Ce,Jt=_n}if(ae===tt.length)return a(Z,Jt),ve&&_a(Z,ae),qt;if(Jt===null){for(;ae<tt.length;ae++)Jt=_t(Z,tt[ae],gt),Jt!==null&&(V=c(Jt,V,ae),Ee===null?qt=Jt:Ee.sibling=Jt,Ee=Jt);return ve&&_a(Z,ae),qt}for(Jt=r(Jt);ae<tt.length;ae++)_n=rt(Jt,Z,ae,tt[ae],gt),_n!==null&&(t&&(Ce=_n.alternate,Ce!==null&&Jt.delete(Ce.key===null?ae:Ce.key)),V=c(_n,V,ae),Ee===null?qt=_n:Ee.sibling=_n,Ee=_n);return t&&Jt.forEach(function(cr){return n(Z,cr)}),ve&&_a(Z,ae),qt}function Kt(Z,V,tt,gt){if(tt==null)throw Error(s(151));for(var qt=null,Ee=null,Jt=V,ae=V=0,_n=null,Ce=tt.next();Jt!==null&&!Ce.done;ae++,Ce=tt.next()){Jt.index>ae?(_n=Jt,Jt=null):_n=Jt.sibling;var cr=Y(Z,Jt,Ce.value,gt);if(cr===null){Jt===null&&(Jt=_n);break}t&&Jt&&cr.alternate===null&&n(Z,Jt),V=c(cr,V,ae),Ee===null?qt=cr:Ee.sibling=cr,Ee=cr,Jt=_n}if(Ce.done)return a(Z,Jt),ve&&_a(Z,ae),qt;if(Jt===null){for(;!Ce.done;ae++,Ce=tt.next())Ce=_t(Z,Ce.value,gt),Ce!==null&&(V=c(Ce,V,ae),Ee===null?qt=Ce:Ee.sibling=Ce,Ee=Ce);return ve&&_a(Z,ae),qt}for(Jt=r(Jt);!Ce.done;ae++,Ce=tt.next())Ce=rt(Jt,Z,ae,Ce.value,gt),Ce!==null&&(t&&(_n=Ce.alternate,_n!==null&&Jt.delete(_n.key===null?ae:_n.key)),V=c(Ce,V,ae),Ee===null?qt=Ce:Ee.sibling=Ce,Ee=Ce);return t&&Jt.forEach(function(Fy){return n(Z,Fy)}),ve&&_a(Z,ae),qt}function pe(Z,V,tt,gt){if(typeof tt=="object"&&tt!==null&&tt.type===W&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case J:t:{for(var qt=tt.key;V!==null;){if(V.key===qt){if(qt=tt.type,qt===W){if(V.tag===7){a(Z,V.sibling),gt=l(V,tt.props.children),Wa(gt,tt),gt.return=Z,Z=gt;break t}}else if(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===lt&&Ir(qt)===V.type){a(Z,V.sibling),gt=l(V,tt.props),Wa(gt,tt),gt.return=Z,Z=gt;break t}a(Z,V);break}else n(Z,V);V=V.sibling}tt.type===W?(gt=wr(tt.props.children,Z.mode,gt,tt.key),Wa(gt,tt),gt.return=Z,Z=gt):(gt=Vl(tt.type,tt.key,tt.props,null,Z.mode,gt),Wa(gt,tt),gt.return=Z,Z=gt)}return m(Z);case B:t:{for(qt=tt.key;V!==null;){if(V.key===qt)if(V.tag===4&&V.stateNode.containerInfo===tt.containerInfo&&V.stateNode.implementation===tt.implementation){a(Z,V.sibling),gt=l(V,tt.children||[]),gt.return=Z,Z=gt;break t}else{a(Z,V);break}else n(Z,V);V=V.sibling}gt=cf(tt,Z.mode,gt),gt.return=Z,Z=gt}return m(Z);case lt:return tt=Ir(tt),pe(Z,V,tt,gt)}if(te(tt))return Ft(Z,V,tt,gt);if(yt(tt)){if(qt=yt(tt),typeof qt!="function")throw Error(s(150));return tt=qt.call(tt),Kt(Z,V,tt,gt)}if(typeof tt.then=="function")return pe(Z,V,jl(tt),gt);if(tt.$$typeof===it)return pe(Z,V,Zl(Z,tt),gt);$l(Z,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,V!==null&&V.tag===6?(a(Z,V.sibling),gt=l(V,tt),gt.return=Z,Z=gt):(a(Z,V),gt=uf(tt,Z.mode,gt),gt.return=Z,Z=gt),m(Z)):a(Z,V)}return function(Z,V,tt,gt){try{Po=0;var qt=pe(Z,V,tt,gt);return Ms=null,qt}catch(Jt){if(Jt===xs||Jt===Ql)throw Jt;var Ee=Kn(29,Jt,null,Z.mode);return Ee.lanes=gt,Ee.return=Z,Ee}}}var Fr=Ym(!0),Zm=Ym(!1),qa=!1;function xf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Mf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ya(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Za(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ue&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Gl(t),Nm(t,null,a),n}return Hl(t,r,n,a),Gl(t)}function Io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,vo(t,a)}}function yf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var m={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Ef=!1;function zo(){if(Ef){var t=Ss;if(t!==null)throw t}}function Fo(t,n,a,r){Ef=!1;var l=t.updateQueue;qa=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,A=l.shared.pending;if(A!==null){l.shared.pending=null;var z=A,K=z.next;z.next=null,m===null?c=K:m.next=K,m=z;var st=t.alternate;st!==null&&(st=st.updateQueue,A=st.lastBaseUpdate,A!==m&&(A===null?st.firstBaseUpdate=K:A.next=K,st.lastBaseUpdate=z))}if(c!==null){var _t=l.baseState;m=0,st=K=z=null,A=c;do{var Y=A.lane&-536870913,rt=Y!==A.lane;if(rt?(ye&Y)===Y:(r&Y)===Y){Y!==0&&Y===Or&&(Ef=!0),st!==null&&(st=st.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Ft=t,Kt=A;Y=n;var pe=a;switch(Kt.tag){case 1:if(Ft=Kt.payload,typeof Ft=="function"){_t=Ft.call(pe,_t,Y);break t}_t=Ft;break t;case 3:Ft.flags=Ft.flags&-65537|128;case 0:if(Ft=Kt.payload,Y=typeof Ft=="function"?Ft.call(pe,_t,Y):Ft,Y==null)break t;_t=M({},_t,Y);break t;case 2:qa=!0}}Y=A.callback,Y!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=l.callbacks,rt===null?l.callbacks=[Y]:rt.push(Y))}else rt={lane:Y,tag:A.tag,payload:A.payload,callback:A.callback,next:null},st===null?(K=st=rt,z=_t):st=st.next=rt,m|=Y;if(A=A.next,A===null){if(A=l.shared.pending,A===null)break;rt=A,A=rt.next,rt.next=null,l.lastBaseUpdate=rt,l.shared.pending=null}}while(!0);st===null&&(z=_t),l.baseState=z,l.firstBaseUpdate=K,l.lastBaseUpdate=st,c===null&&(l.shared.lanes=0),er|=m,t.lanes=m,t.memoizedState=_t}}function Km(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Qm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Km(a[t],n)}var Ka=Pe(null),tu=Pe(0);function Jm(t,n){t=Ta,ne(tu,t),ne(Ka,n),Ta=t|n.baseLanes}function Tf(){ne(tu,Ta),ne(Ka,Ka.current)}function bf(){Ta=tu.current,we(Ka),we(tu)}var Un=Pe(null),Bn=null;function Qa(t){var n=t.alternate;ne(Ln,Ln.current&1),ne(Un,t),Bn===null&&(n===null||Ka.current!==null||n.memoizedState!==null)&&(Bn=t)}function Af(t){ne(Ln,Ln.current),ne(Un,t),Bn===null&&(Bn=t)}function jm(t){t.tag===22?(ne(Ln,Ln.current),ne(Un,t),Bn===null&&(Bn=t)):Ja()}function Ja(){ne(Ln,Ln.current),ne(Un,Un.current)}function ri(t){we(Un),Bn===t&&(Bn=null),we(Ln)}var Ln=Pe(0);function Bo(t,n){ne(Un,Un.current),ne(Ln,n)}function Rf(t){we(Ln),we(Un),Bn===t&&(Bn=null)}function eu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Kd(a)||Qd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var xa=0,he=null,Ye=null,mn=null,nu=!1,ys=!1,Br=!1,iu=0,Ho=0,Es=null,rM=0;function on(){throw Error(s(321))}function Cf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ai(t[a],n[a]))return!1;return!0}function wf(t,n,a,r,l,c){return xa=c,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Mt.H=t===null||t.memoizedState===null?Pg:Ig,Br=!1,c=a(r,l),Br=!1,ys&&(c=tg(n,a,r,l)),$m(t),c}function $m(t){Mt.H=cu;var n=Ye!==null&&Ye.next!==null;if(xa=0,mn=Ye=he=null,nu=!1,Ho=0,Es=null,n)throw Error(s(300));t===null||gn||(t=t.dependencies,t!==null&&Yl(t)&&(gn=!0))}function tg(t,n,a,r){he=t;var l=0;do{if(ys&&(Es=null),Ho=0,ys=!1,25<=l)throw Error(s(301));if(l+=1,mn=Ye=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=hM,c=n(a,r)}while(ys);return c}function sM(){var t=Mt.H,n=t.useState()[0];return n=typeof n.then=="function"?Go(n):n,t=t.useState()[0],(Ye!==null?Ye.memoizedState:null)!==t&&(he.flags|=1024),n}function Df(){var t=iu!==0;return iu=0,t}function Nf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Uf(t){if(nu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}nu=!1}xa=0,mn=Ye=he=null,ys=!1,Ho=iu=0,Es=null}function kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?he.memoizedState=mn=t:mn=mn.next=t,mn}function dn(){if(Ye===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=Ye.next;var n=mn===null?he.memoizedState:mn.next;if(n!==null)mn=n,Ye=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));Ye=t,t={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},mn===null?he.memoizedState=mn=t:mn=mn.next=t}return mn}function au(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(t){var n=Ho;return Ho+=1,Es===null&&(Es=[]),t=km(Es,t,n),n=he,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,Mt.H=n===null||n.memoizedState===null?Pg:Ig),t}function ru(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Go(t);if(t.$$typeof===Q)return;if(t.$$typeof===it)return Nn(t)}throw Error(s(438,String(t)))}function Lf(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=he.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=au(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=$t;return n.index++,a}function Ma(t,n){return typeof n=="function"?n(t):n}function su(t){var n=dn();return Of(n,Ye,t)}function Of(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}n.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var A=m=null,z=null,K=n,st=!1;do{var _t=K.lane&-536870913;if(_t!==K.lane?(ye&_t)===_t:(xa&_t)===_t){var Y=K.revertLane;if(Y===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),_t===Or&&(st=!0);else if((xa&Y)===Y){K=K.next,Y===Or&&(st=!0);continue}else _t={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},z===null?(A=z=_t,m=c):z=z.next=_t,he.lanes|=Y,er|=Y;_t=K.action,Br&&a(c,_t),c=K.hasEagerState?K.eagerState:a(c,_t)}else Y={lane:_t,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},z===null?(A=z=Y,m=c):z=z.next=Y,he.lanes|=_t,er|=_t;K=K.next}while(K!==null&&K!==n);if(z===null?m=c:z.next=A,!ai(c,t.memoizedState)&&(gn=!0,st&&(a=Ss,a!==null)))throw a;t.memoizedState=c,t.baseState=m,t.baseQueue=z,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Pf(t){var n=dn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);ai(c,n.memoizedState)||(gn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function eg(t,n,a){var r=he,l=dn(),c=ve;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var m=!ai((Ye||l).memoizedState,a);if(m&&(l.memoizedState=a,gn=!0),l=l.queue,Ff(ag.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||m||mn!==null&&(mn.memoizedState.tag&1)!==0,Ts(t?9:8,{destroy:void 0},ig.bind(null,r,l,a,n),null),t){if(r.flags|=2048,Ze===null)throw Error(s(349));c||(xa&127)!==0||ng(r,n,a)}return a}function ng(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=au(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function ig(t,n,a,r){n.value=a,n.getSnapshot=r,rg(n)&&sg(t)}function ag(t,n,a){return a(function(){rg(n)&&sg(t)})}function rg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ai(t,a)}catch{return!0}}function sg(t){var n=Cr(t,2);n!==null&&$n(n,t,2)}function If(t){var n=kn();if(typeof t=="function"){var a=t;if(t=a(),Br){Tt(!0);try{a()}finally{Tt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:t},n}function og(t,n,a,r){return t.baseState=a,Of(t,Ye,typeof r=="function"?r:Ma)}function oM(t,n,a,r,l){if(uu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};Mt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,lg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function lg(t,n){var a=n.action,r=n.payload,l=t.state;if(n.isTransition){var c=Mt.T,m={};m.types=c!==null?c.types:null,Mt.T=m;try{var A=a(l,r),z=Mt.S;z!==null&&z(m,A),ug(t,n,A)}catch(K){zf(t,n,K)}finally{c!==null&&m.types!==null&&(c.types=m.types),Mt.T=c}}else try{c=a(l,r),ug(t,n,c)}catch(K){zf(t,n,K)}}function ug(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){cg(t,n,r)},function(r){return zf(t,n,r)}):cg(t,n,a)}function cg(t,n,a){n.status="fulfilled",n.value=a,fg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,lg(t,a)))}function zf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,fg(n),n=n.next;while(n!==r)}t.action=null}function fg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function dg(t,n){return n}function hg(t,n){if(ve){var a=Ze.formState;if(a!==null){t:{var r=he;if(ve){if(Ke){e:{for(var l=Ke,c=yi;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ti(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ke=Ti(l.nextSibling),r=l.data==="F!";break t}}Xa(r)}r=!1}r&&(n=a[0])}}return a=kn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dg,lastRenderedState:n},a.queue=r,a=Ug.bind(null,he,r),r.dispatch=a,r=If(!1),c=Xf.bind(null,he,!1,r.queue),r=kn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,a=oM.bind(null,he,l,c,a),l.dispatch=a,r.memoizedState=t,[n,a,!1]}function pg(t){var n=dn();return mg(n,Ye,t)}function mg(t,n,a){if(n=Of(t,n,dg)[0],t=su(Ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Go(n)}catch(m){throw m===xs?Ql:m}else r=n;n=dn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(he.flags|=2048,Ts(9,{destroy:void 0},lM.bind(null,l,a),null)),[r,c,t]}function lM(t,n){t.action=n}function gg(t){var n=dn(),a=Ye;if(a!==null)return mg(n,a,t);dn(),n=n.memoizedState,a=dn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Ts(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=he.updateQueue,n===null&&(n=au(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function _g(){return dn().memoizedState}function ou(t,n,a,r){var l=kn();he.flags|=t,l.memoizedState=Ts(1|n,{destroy:void 0},a,r===void 0?null:r)}function lu(t,n,a,r){var l=dn();r=r===void 0?null:r;var c=l.memoizedState.inst;Ye!==null&&r!==null&&Cf(r,Ye.memoizedState.deps)?l.memoizedState=Ts(n,c,a,r):(he.flags|=t,l.memoizedState=Ts(1|n,c,a,r))}function vg(t,n){ou(8390656,8,t,n)}function Ff(t,n){lu(2048,8,t,n)}function uM(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=au(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Sg(t){var n=dn().memoizedState;return uM({ref:n,nextImpl:t}),function(){if((Ue&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function xg(t,n){return lu(4,2,t,n)}function Mg(t,n){return lu(4,4,t,n)}function yg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Eg(t,n,a){a=a!=null?a.concat([t]):null,lu(4,4,yg.bind(null,n,t),a)}function Bf(){}function Tg(t,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Cf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function bg(t,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Cf(n,r[1]))return r[0];if(r=t(),Br){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[r,n],r}function Hf(t,n,a){return a===void 0||(xa&1073741824)!==0&&(ye&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=P0(),he.lanes|=t,er|=t,a)}function Ag(t,n,a,r){return ai(a,n)?a:Ka.current!==null?(t=Hf(t,a,r),ai(t,n)||(gn=!0),t):(xa&106)===0||(xa&1073741824)!==0&&(ye&261930)===0?(gn=!0,t.memoizedState=a):(t=P0(),he.lanes|=t,er|=t,n)}function Rg(t,n,a,r,l){var c=Gt.p;Gt.p=c!==0&&8>c?c:8;var m=Mt.T,A={};A.types=m!==null?m.types:null,Mt.T=A,Xf(t,!1,n,a);try{var z=l(),K=Mt.S;if(K!==null&&K(A,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var st=aM(z,r);Vo(t,n,st,ui(t))}else Vo(t,n,r,ui(t))}catch(_t){Vo(t,n,{then:function(){},status:"rejected",reason:_t},ui())}finally{Gt.p=c,m!==null&&A.types!==null&&(m.types=A.types),Mt.T=m}}function cM(){}function Gf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var l=Cg(t).queue;Rg(t,l,n,Se,a===null?cM:function(){return wg(t),a(r)})}function Cg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Se,baseState:Se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:Se},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function wg(t){var n=Cg(t);n.next===null&&(n=t.alternate.memoizedState),Vo(t,n.next.queue,{},ui())}function Vf(){return Nn(Xs)}function Dg(){return dn().memoizedState}function Ng(){return dn().memoizedState}function fM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ui();t=Ya(a);var r=Za(n,t,a);r!==null&&($n(r,n,a),Io(r,n,a)),n={cache:gf()},t.payload=n;return}n=n.return}}function dM(t,n,a){var r=ui();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},uu(t)?Lg(n,a):(a=of(t,n,a,r),a!==null&&($n(a,t,r),Og(a,n,r)))}function Ug(t,n,a){var r=ui();Vo(t,n,a,r)}function Vo(t,n,a,r){var l={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(uu(t))Lg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var m=n.lastRenderedState,A=c(m,a);if(l.hasEagerState=!0,l.eagerState=A,ai(A,m))return Hl(t,n,l,0),Ze===null&&Bl(),!1}catch{}if(a=of(t,n,l,r),a!==null)return $n(a,t,r),Og(a,n,r),!0}return!1}function Xf(t,n,a,r){if(r={lane:2,revertLane:Ld(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uu(t)){if(n)throw Error(s(479))}else n=of(t,a,r,2),n!==null&&$n(n,t,2)}function uu(t){var n=t.alternate;return t===he||n!==null&&n===he}function Lg(t,n){ys=nu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Og(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,vo(t,a)}}var cu={readContext:Nn,use:ru,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useLayoutEffect:on,useInsertionEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useSyncExternalStore:on,useId:on,useHostTransitionStatus:on,useFormState:on,useActionState:on,useOptimistic:on,useMemoCache:on,useCacheRefresh:on,useEffectEvent:on},Pg={readContext:Nn,use:ru,useCallback:function(t,n){return kn().memoizedState=[t,n===void 0?null:n],t},useContext:Nn,useEffect:vg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ou(4194308,4,yg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ou(4194308,4,t,n)},useInsertionEffect:function(t,n){ou(4,2,t,n)},useMemo:function(t,n){var a=kn();n=n===void 0?null:n;var r=t();if(Br){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=kn();if(a!==void 0){var l=a(n);if(Br){Tt(!0);try{a(n)}finally{Tt(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=dM.bind(null,he,t),[r.memoizedState,t]},useRef:function(t){var n=kn();return t={current:t},n.memoizedState=t},useState:function(t){t=If(t);var n=t.queue,a=Ug.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Bf,useDeferredValue:function(t,n){var a=kn();return Hf(a,t,n)},useTransition:function(){var t=If(!1);return t=Rg.bind(null,he,t.queue,!0,!1),kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=he,l=kn();if(ve){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ze===null)throw Error(s(349));(ye&127)!==0||ng(r,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,vg(ag.bind(null,r,c,t),[t]),r.flags|=2048,Ts(9,{destroy:void 0},ig.bind(null,r,c,a,n),null),a},useId:function(){var t=kn(),n=Ze.identifierPrefix;if(ve){var a=Zi,r=Yi;a=(r&~(1<<32-Wt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=iu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=rM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Vf,useFormState:hg,useActionState:hg,useOptimistic:function(t){var n=kn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Xf.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:Lf,useCacheRefresh:function(){return kn().memoizedState=fM.bind(null,he)},useEffectEvent:function(t){var n=kn(),a={impl:t};return n.memoizedState=a,function(){if((Ue&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Ig={readContext:Nn,use:ru,useCallback:Tg,useContext:Nn,useEffect:Ff,useImperativeHandle:Eg,useInsertionEffect:xg,useLayoutEffect:Mg,useMemo:bg,useReducer:su,useRef:_g,useState:function(){return su(Ma)},useDebugValue:Bf,useDeferredValue:function(t,n){var a=dn();return Ag(a,Ye.memoizedState,t,n)},useTransition:function(){var t=su(Ma)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:eg,useId:Dg,useHostTransitionStatus:Vf,useFormState:pg,useActionState:pg,useOptimistic:function(t,n){var a=dn();return og(a,Ye,t,n)},useMemoCache:Lf,useCacheRefresh:Ng,useEffectEvent:Sg},hM={readContext:Nn,use:ru,useCallback:Tg,useContext:Nn,useEffect:Ff,useImperativeHandle:Eg,useInsertionEffect:xg,useLayoutEffect:Mg,useMemo:bg,useReducer:Pf,useRef:_g,useState:function(){return Pf(Ma)},useDebugValue:Bf,useDeferredValue:function(t,n){var a=dn();return Ye===null?Hf(a,t,n):Ag(a,Ye.memoizedState,t,n)},useTransition:function(){var t=Pf(Ma)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:eg,useId:Dg,useHostTransitionStatus:Vf,useFormState:gg,useActionState:gg,useOptimistic:function(t,n){var a=dn();return Ye!==null?og(a,Ye,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Lf,useCacheRefresh:Ng,useEffectEvent:Sg};function kf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:M({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Wf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ui(),l=Ya(r);l.payload=n,a!=null&&(l.callback=a),n=Za(t,l,r),n!==null&&($n(n,t,r),Io(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ui(),l=Ya(r);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Za(t,l,r),n!==null&&($n(n,t,r),Io(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ui(),r=Ya(a);r.tag=2,n!=null&&(r.callback=n),n=Za(t,r,a),n!==null&&($n(n,t,a),Io(n,t,a))}};function zg(t,n,a,r,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,m):n.prototype&&n.prototype.isPureReactComponent?!Co(a,r)||!Co(l,c):!0}function Fg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Wf.enqueueReplaceState(n,n.state,null)}function Hr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=M({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Bg(t){Fl(t)}function Hg(t){console.error(t)}function Gg(t){Fl(t)}function fu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Vg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function qf(t,n,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){fu(t,n)},a}function Xg(t){return t=Ya(t),t.tag=3,t}function kg(t,n,a,r){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Vg(n,a,r)}}var m=a.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){Vg(n,a,r),typeof l!="function"&&(nr===null?nr=new Set([this]):nr.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function pM(t,n,a,r,l){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ur(n,a,l,!0),a=Un.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Uu():a.alternate===null&&ln===0&&(ln=3),a.flags&=-257,a.flags|=65536,a.lanes=l,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Dd(t,r,l)),!1;case 22:return a.flags|=65536,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Dd(t,r,l)),!1}throw Error(s(435,a.tag))}return Dd(t,r,l),Uu(),!1}if(ve)return n=Un.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==df&&(t=Error(s(422),{cause:r}),No(Si(t,a)))):(r!==df&&(n=Error(s(423),{cause:r}),No(Si(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=Si(r,a),l=qf(t.stateNode,r,l),yf(t,l),ln!==4&&(ln=2)),!1;var c=Error(s(520),{cause:r});if(c=Si(c,a),Qo===null?Qo=[c]:Qo.push(c),ln!==4&&(ln=2),n===null)return!0;r=Si(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=qf(a.stateNode,r,t),yf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(nr===null||!nr.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Xg(l),kg(l,t,a,r),yf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Yf=Error(s(461)),gn=!1;function xn(t,n,a,r){n.child=t===null?Zm(n,null,a,r):Fr(n,t.child,a,r)}function Wg(t,n,a,r,l){a=a.render;var c=n.ref;if("ref"in r){var m={};for(var A in r)A!=="ref"&&(m[A]=r[A])}else m=r;return Lr(n),r=wf(t,n,a,m,c,l),A=Df(),t!==null&&!gn?(Nf(t,n,l),ya(t,n,l)):(ve&&A&&kl(n),n.flags|=1,xn(t,n,r,l),n.child)}function qg(t,n,a,r,l){if(t===null){var c=a.type;return typeof c=="function"&&!lf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Yg(t,n,c,r,l)):(t=Vl(a.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!ed(t,l)){var m=c.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(m,r)&&t.ref===n.ref)return ya(t,n,l)}return n.flags|=1,t=ga(c,r),t.ref=n.ref,t.return=n,n.child=t}function Yg(t,n,a,r,l){if(t!==null){var c=t.memoizedProps;if(Co(c,r)&&t.ref===n.ref)if(gn=!1,n.pendingProps=r=c,ed(t,l))(t.flags&131072)!==0&&(gn=!0);else return n.lanes=t.lanes,ya(t,n,l)}return Zf(t,n,a,r,l)}function Zg(t,n,a,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,n.child=null;return Kg(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Kl(n,c!==null?c.cachePool:null),c!==null?Jm(n,c):Tf(),jm(n);else return r=n.lanes=536870912,Kg(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(Kl(n,c.cachePool),Jm(n,c),Ja(),n.memoizedState=null):(t!==null&&Kl(n,null),Tf(),Ja());return xn(t,n,l,a),n.child}function Xo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Kg(t,n,a,r,l){var c=vf();return c=c===null?null:{parent:pn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&Kl(n,null),Tf(),jm(n),t!==null&&Ur(t,n,r,!0),n.childLanes=l,null}function du(t,n){return n=hu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Qg(t,n,a){return Fr(n,t.child,null,a),t=du(n,n.pendingProps),t.flags|=2,ri(n),n.memoizedState=null,t}function mM(t,n,a){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(r.mode==="hidden")return t=du(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Xo(null,t);if(Af(n),(t=Ke)?(t=y_(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=Lm(t),a.return=n,n.child=a,Tn=n,Ke=null)):t=null,t===null)throw Xa(n);return n.lanes=536870912,null}return du(n,r)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(Af(n),l)if(n.flags&256)n.flags&=-257,n=Qg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(gn||Ur(t,n,a,!1),l=(a&t.childLanes)!==0,gn||l){if(Ka.current===null){if(r=Ze,r!==null&&(m=Fa(r,a),m!==0&&m!==c.retryLane))throw c.retryLane=m,Cr(t,m),$n(r,t,m),Yf;Uu()}n=Qg(t,n,a)}else t=c.treeContext,Ke=Ti(m.nextSibling),Tn=n,ve=!0,Va=null,yi=!1,t!==null&&Im(n,t),n=du(n,r),n.flags|=134221824;return n}return t=ga(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function bs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Zf(t,n,a,r,l){return Lr(n),a=wf(t,n,a,r,void 0,l),r=Df(),t!==null&&!gn?(Nf(t,n,l),ya(t,n,l)):(ve&&r&&kl(n),n.flags|=1,xn(t,n,a,l),n.child)}function Jg(t,n,a,r,l,c){return Lr(n),n.updateQueue=null,a=tg(n,r,a,l),$m(t),r=Df(),t!==null&&!gn?(Nf(t,n,c),ya(t,n,c)):(ve&&r&&kl(n),n.flags|=1,xn(t,n,a,c),n.child)}function jg(t,n,a,r,l){if(Lr(n),n.stateNode===null){var c=ms,m=a.contextType;typeof m=="object"&&m!==null&&(c=Nn(m)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Wf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},xf(n),m=a.contextType,c.context=typeof m=="object"&&m!==null?Nn(m):ms,c.state=n.memoizedState,m=a.getDerivedStateFromProps,typeof m=="function"&&(kf(n,a,m,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&Wf.enqueueReplaceState(c,c.state,null),Fo(n,r,c,l),zo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var A=n.memoizedProps,z=Hr(a,A);c.props=z;var K=c.context,st=a.contextType;m=ms,typeof st=="object"&&st!==null&&(m=Nn(st));var _t=a.getDerivedStateFromProps;st=typeof _t=="function"||typeof c.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,st||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(A||K!==m)&&Fg(n,c,r,m),qa=!1;var Y=n.memoizedState;c.state=Y,Fo(n,r,c,l),zo(),K=n.memoizedState,A||Y!==K||qa?(typeof _t=="function"&&(kf(n,a,_t,r),K=n.memoizedState),(z=qa||zg(n,a,z,r,Y,K,m))?(st||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=K),c.props=r,c.state=K,c.context=m,r=z):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Mf(t,n),m=n.memoizedProps,st=Hr(a,m),c.props=st,_t=n.pendingProps,Y=c.context,K=a.contextType,z=ms,typeof K=="object"&&K!==null&&(z=Nn(K)),A=a.getDerivedStateFromProps,(K=typeof A=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==_t||Y!==z)&&Fg(n,c,r,z),qa=!1,Y=n.memoizedState,c.state=Y,Fo(n,r,c,l),zo();var rt=n.memoizedState;m!==_t||Y!==rt||qa||t!==null&&t.dependencies!==null&&Yl(t.dependencies)?(typeof A=="function"&&(kf(n,a,A,r),rt=n.memoizedState),(st=qa||zg(n,a,st,r,Y,rt,z)||t!==null&&t.dependencies!==null&&Yl(t.dependencies))?(K||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,rt,z),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,rt,z)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=rt),c.props=r,c.state=rt,c.context=z,r=st):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,bs(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Fr(n,t.child,null,l),n.child=Fr(n,null,a,l)):xn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=ya(t,n,l),t}function $g(t,n,a,r){return Dr(),n.flags|=256,xn(t,n,a,r),n.child}var Kf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qf(t){return{baseLanes:t,cachePool:Vm()}}function Jf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=li),t}function t0(t,n,a){var r=n.pendingProps,l=!1,c=(n.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(Ln.current&2)!==0),m&&(l=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(l?Qa(n):Ja(),(t=Ke)?(t=y_(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=Lm(t),a.return=n,n.child=a,Tn=n,Ke=null)):t=null,t===null)throw Xa(n);return Qd(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Ja(),l=n.mode,c=hu({mode:"hidden",children:c},l),r=wr(r,l,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=Qf(a),r.childLanes=Jf(t,m,a),n.memoizedState=Kf,Xo(null,r)):(Qa(n),jf(n,c))}var A=t.memoizedState;if(A!==null){var z=A.dehydrated;if(z!==null)return gM(t,n,c,m,r,z,A,a)}return l?(Ja(),l=r.fallback,c=n.mode,A=t.child,z=A.sibling,r=ga(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,z!==null?l=ga(z,l):(l=wr(l,c,a,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Xo(null,r),r=n.child,l=t.child.memoizedState,l===null?l=Qf(a):(c=l.cachePool,c!==null?(A=pn._currentValue,c=c.parent!==A?{parent:A,pool:A}:c):c=Vm(),l={baseLanes:l.baseLanes|a,cachePool:c}),r.memoizedState=l,r.childLanes=Jf(t,m,a),n.memoizedState=Kf,Xo(t.child,r)):(Qa(n),a=t.child,t=a.sibling,a=ga(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=a,n.memoizedState=null,a)}function jf(t,n){return n=hu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function hu(t,n){return t=Kn(22,t,null,n),t.lanes=0,t}function pu(t,n,a){return Fr(n,t.child,null,a),t=jf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function gM(t,n,a,r,l,c,m,A){if(a)return n.flags&256?(Qa(n),n.flags&=-257,pu(t,n,A)):n.memoizedState!==null?(Ja(),n.child=t.child,n.flags|=128,null):(Ja(),c=l.fallback,m=n.mode,l=hu({mode:"visible",children:l.children},m),c=wr(c,m,A,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Fr(n,t.child,null,A),l=n.child,l.memoizedState=Qf(A),l.childLanes=Jf(t,r,A),n.memoizedState=Kf,Xo(null,l));if(Qa(n),Qd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,No({value:l,source:null,stack:null})),pu(t,n,A)}if(gn||Ur(t,n,A,!1),r=(A&t.childLanes)!==0,gn||r){if(Ka.current!==null)return pu(t,n,A);if(r=Ze,r!==null&&(l=Fa(r,A),l!==0&&l!==m.retryLane))throw m.retryLane=l,Cr(t,l),$n(r,t,l),Yf;return Kd(c)||Uu(),pu(t,n,A)}return Kd(c)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,Ke=Ti(c.nextSibling),Tn=n,ve=!0,Va=null,yi=!1,t!==null&&Im(n,t),n=jf(n,l.children),n.flags|=134221824,n)}function e0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),ql(t.return,n,a)}function n0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&eu(a)===null&&(n=t),t=t.sibling}return n}function mu(t,n,a,r,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:l,treeForkCount:c}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=r,m.tail=a,m.tailMode=l,m.treeForkCount=c)}function $f(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function td(t,n,a){var r=n.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var m=Ln.current;if(n.flags&128)return Bo(n,m),null;var A=(m&2)!==0;if(A?(m=m&1|2,n.flags|=128):m&=1,Bo(n,m),l==="backwards"&&t!==null?($f(t),xn(t,n,r,a),$f(t)):xn(t,n,r,a),r=ve?Do:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&e0(t,a,n);else if(t.tag===19)e0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=n0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,$f(n)),mu(n,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&eu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}mu(n,!0,a,null,c,r);break;case"together":mu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=n0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),mu(n,!1,l,a,c,r)}return n.child}function i0(t,n,a){var r=n.pendingProps;return ka(n,n.type,r.value),xn(t,n,r.children,a),n.child}function ya(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),er|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ur(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ga(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ga(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ed(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Yl(t)))}function _M(t,n,a){switch(n.tag){case 3:wn(n,n.stateNode.containerInfo),ka(n,pn,t.memoizedState.cache),Dr();break;case 27:case 5:Fn(n);break;case 4:wn(n,n.stateNode.containerInfo);break;case 10:ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Af(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Qa(n),n.flags|=128,null;r=Ur(t,n,a,!1);var l=n.child.childLanes;return r||(a&l)!==0?t0(t,n,a):(Qa(n),t=ya(t,n,a),t!==null?t.sibling:null)}Qa(n);break;case 19:if(n.flags&128)return td(t,n,a);if(l=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ur(t,n,a,!1),r=(a&n.childLanes)!==0),l){if(r)return td(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Bo(n,Ln.current),r)break;return null;case 22:return n.lanes=0,Zg(t,n,a,n.pendingProps);case 24:ka(n,pn,t.memoizedState.cache)}return ya(t,n,a)}function a0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)gn=!0;else{if(!ed(t,a)&&(n.flags&128)===0)return gn=!1,_M(t,n,a);gn=(t.flags&131072)!==0}else gn=!1,ve&&(n.flags&1048576)!==0&&Pm(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ir(n.elementType),n.type=t,typeof t=="function")lf(t)?(r=Hr(t,r),n.tag=1,n=jg(null,n,t,r,a)):(n.tag=0,n=Zf(null,n,t,r,a));else{if(t!=null){var l=t.$$typeof;if(l===k){n.tag=11,n=Wg(null,n,t,r,a);break t}else if(l===$){n.tag=14,n=qg(null,n,t,r,a);break t}else if(l===it){n.tag=10,n.type=t,n=i0(null,n,a);break t}}throw n=Bt(t)||t,Error(s(306,n,""))}}return n;case 0:return Zf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,l=Hr(r,n.pendingProps),jg(t,n,r,l,a);case 3:t:{if(wn(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;l=c.element,Mf(t,n),Fo(n,r,null,a);var m=n.memoizedState;if(r=m.cache,ka(n,pn,r),r!==c.cache&&mf(n,[pn],a,!0),zo(),r=m.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=$g(t,n,r,a);break t}else if(r!==l){l=Si(Error(s(424)),n),No(l),n=$g(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=Ti(t.firstChild),Tn=n,ve=!0,Va=null,yi=!0,a=Zm(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Dr(),r===l){n=ya(t,n,a);break t}xn(t,n,r,a)}n=n.child}return n;case 26:return bs(t,n),t===null?(a=w_(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(n.stateNode=l_(n.type,n.pendingProps,fn.current,n)):n.memoizedState=w_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Fn(n),t===null&&ve&&(r=n.stateNode=b_(n.type,n.pendingProps,fn.current),Tn=n,yi=!0,l=Ke,rr(n.type)?(Jd=l,Ke=Ti(r.firstChild)):Ke=l),xn(t,n,n.pendingProps.children,a),bs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((l=r=Ke)&&(r=fy(r,n.type,n.pendingProps,yi),r!==null?(n.stateNode=r,Tn=n,Ke=Ti(r.firstChild),yi=!1,l=!0):l=!1),l||Xa(n)),Fn(n),l=n.type,c=n.pendingProps,m=t!==null?t.memoizedProps:null,r=c.children,Vd(l,c)?r=null:m!==null&&Vd(l,m)&&(n.flags|=32),n.memoizedState!==null&&(l=wf(t,n,sM,null,null,a),Xs._currentValue=l),bs(t,n),xn(t,n,r,a),n.child;case 6:return t===null&&ve&&((t=a=Ke)&&(a=dy(a,n.pendingProps,yi),a!==null?(n.stateNode=a,Tn=n,Ke=null,t=!0):t=!1),t||Xa(n)),null;case 13:return t0(t,n,a);case 4:return wn(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Fr(n,null,r,a):xn(t,n,r,a),n.child;case 11:return Wg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,bs(t,n),xn(t,n,r,a),n.child;case 8:return xn(t,n,n.pendingProps.children,a),n.child;case 12:return xn(t,n,n.pendingProps.children,a),n.child;case 10:return i0(t,n,a);case 9:return l=n.type._context,r=n.pendingProps.children,Lr(n),l=Nn(l),r=r(l),n.flags|=1,xn(t,n,r,a),n.child;case 14:return qg(t,n,n.type,n.pendingProps,a);case 15:return Yg(t,n,n.type,n.pendingProps,a);case 19:return td(t,n,a);case 31:return mM(t,n,a);case 22:return Zg(t,n,a,n.pendingProps);case 24:return Lr(n),r=Nn(pn),t===null?(l=vf(),l===null&&(l=Ze,c=gf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:r,cache:l},xf(n),ka(n,pn,l)):((t.lanes&a)!==0&&(Mf(t,n),Fo(n,null,null,a),zo()),l=t.memoizedState,c=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),ka(n,pn,r)):(r=c.cache,ka(n,pn,r),r!==l.cache&&mf(n,[pn],a,!0))),xn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:bs(t,n),xn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ea(t){t.flags|=4}function nd(t,n,a,r,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?L_(n,r):L_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(B0())t.flags|=8192;else throw zr=Jl,Sf}else t.flags&=-16777217}function r0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!O_(n))if(B0())t.flags|=8192;else throw zr=Jl,Sf}function gu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?is():536870912,t.lanes|=n,Ds|=n)}function ko(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function vM(t,n,a){var r=n.pendingProps;switch(ff(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Sa(pn),q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(vs(n)?Ea(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,hf())),Qe(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(Ea(n),c!==null?(Qe(n),r0(n,c)):(Qe(n),nd(n,l,null,r,a))):c?c!==t.memoizedState?(Ea(n),Qe(n),r0(n,c)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ea(n),Qe(n),nd(n,l,t,r,a)),null;case 27:if(Fe(n),a=fn.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ea(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=cn.current,vs(n)?zm(n):(t=b_(l,r,a),n.stateNode=t,Ea(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(Fe(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ea(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(c=cn.current,vs(n))zm(n);else{var m=el(fn.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?m.createElement("select",{is:r.is}):m.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?m.createElement(l,{is:r.is}):m.createElement(l)}}c[Sn]=n,c[Dn]=r;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=c;t:switch(Pn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ea(n)}}return Qe(n),n.subtreeFlags&=-33554433,nd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ea(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=fn.current,vs(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,l=Tn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Sn]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||a_(t.nodeValue,a)),t||Xa(n,!0)}else t=el(t).createTextNode(r),t[Sn]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=vs(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Sn]=n}else Dr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ri(n),n):(ri(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=vs(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Sn]=n}else Dr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),l=!1}else l=hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ri(n),n):(ri(n),null)}return ri(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),gu(n,n.updateQueue),Qe(n),null);case 4:return q(),t===null&&zd(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return Sa(n.type),Qe(n),null;case 19:if(Rf(n),r=n.memoizedState,r===null)return Qe(n),null;if(l=(n.flags&128)!==0,c=r.rendering,c===null)if(l)ko(r,!1);else{if(ln!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=eu(t),c!==null){for(n.flags|=128,ko(r,!1),t=c.updateQueue,n.updateQueue=t,gu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Um(a,t),a=a.sibling;return Bo(n,Ln.current&1|2),ve&&_a(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&ft()>Cu&&(n.flags|=128,l=!0,ko(r,!1),n.lanes=4194304)}else{if(!l)if(t=eu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,gu(n,t),ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!ve)return Qe(n),null}else 2*ft()-r.renderingStartTime>Cu&&a!==536870912&&(n.flags|=128,l=!0,ko(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=ft(),t.sibling=null,c=Ln.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ve?Bo(n,c):(a=c,ne(Un,n),ne(Ln,a),Bn===null&&(Bn=n)),ve&&_a(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return ri(n),bf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&gu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&we(Pr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Sa(pn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function SM(t,n){switch(ff(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Sa(pn),q(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Fe(n),null;case 31:if(n.memoizedState!==null){if(ri(n),n.alternate===null)throw Error(s(340));Dr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ri(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Dr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Rf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return q(),null;case 10:return Sa(n.type),null;case 22:case 23:return ri(n),bf(),t!==null&&we(Pr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Sa(pn),null;case 25:return null;default:return null}}function s0(t,n){switch(ff(n),n.tag){case 3:Sa(pn),q();break;case 26:case 27:case 5:Fe(n);break;case 4:q();break;case 31:n.memoizedState!==null&&ri(n);break;case 13:ri(n);break;case 19:Rf(n);break;case 10:Sa(n.type);break;case 22:case 23:ri(n),bf(),t!==null&&we(Pr);break;case 24:Sa(pn)}}function Wo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&t)===t){r=void 0;var c=a.create,m=a.inst;r=c(),m.destroy=r}a=a.next}while(a!==l)}}catch(A){Ge(n,n.return,A)}}function ja(t,n,a){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var m=r.inst,A=m.destroy;if(A!==void 0){m.destroy=void 0,l=n;var z=a,K=A;try{K()}catch(st){Ge(l,z,st)}}}r=r.next}while(r!==c)}}catch(st){Ge(n,n.return,st)}}function o0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Qm(n,a)}catch(r){Ge(t,t.return,r)}}}function l0(t,n,a){a.props=Hr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ge(t,n,r)}}function Ki(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=pa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=m_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var m=new ci(t);g(t.child,!1,uy,m,void 0,void 0),t.stateNode=m}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(A){Ge(t,n,A)}}function On(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(l){Ge(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ge(t,n,l)}else a.current=null}function _u(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)M_(t.stateNode,n[a])}function u0(t){for(var n=t.return;n!==null&&(ad(n)&&M_(t.stateNode,n.stateNode),!id(n));)n=n.return}function qo(t){for(var n=t.return;n!==null&&(ad(n)&&cy(t.stateNode,n.stateNode),!id(n));)n=n.return}function id(t){return t.tag===5||t.tag===3||t.tag===27}function ad(t){return t&&t.tag===7&&t.stateNode!==null}function rd(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(l){Ge(t,t.return,l)}}function sd(t,n,a){try{var r=t.stateNode;WM(r,t.type,a,n),r[Dn]=n}catch(l){Ge(t,t.return,l)}}function c0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&rr(t.type)||t.tag===4}function od(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||c0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&rr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ld(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=qi)),_u(t,r),se=!0;else if(l!==4&&(l===27&&(_u(t,r),r=null,rr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(ld(t,n,a,r),t=t.sibling;t!==null;)ld(t,n,a,r),t=t.sibling}function vu(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),_u(t,r),se=!0;else if(l!==4&&(l===27&&(_u(t,r),r=null,rr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(vu(t,n,a,r),t=t.sibling;t!==null;)vu(t,n,a,r),t=t.sibling}function f0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Pn(n,r,a),n[Sn]=t,n[Dn]=a}catch(c){Ge(t,t.return,c)}}var Su=!1,si=null;function d0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Su=!0)}var Qi=null;function h0(){var t=Qi;return Qi=null,t}var Qn=0;function As(t,n,a,r,l){return Qn=0,p0(t.child,n,a,r,l)}function p0(t,n,a,r,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(r!==null){var A=Wd(m);r.push(A),A.view&&(c=!0)}else c||Wd(m).view&&(c=!0);Su=!0,h_(m,Qn===0?n:n+"_"+Qn,a),Qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||p0(t.child,n,a,r,l)&&(c=!0));t=t.sibling}return c}function Ji(t,n){for(;t!==null;)t.tag===5?p_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Ji(t.child,n)),t=t.sibling}function xu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(xu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ma(n.default,n.share),n!=="none"&&(As(t,a,n,null,!1)||Ji(t.child,!1))}t=t.sibling}}function ud(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,l=pa(r,a),c=ma(r.default,a.paired?r.share:r.enter);c!=="none"?As(t,l,c,null,!1)?(xu(t),a.paired||n||Os(t,r.onEnter)):Ji(t.child,!1):xu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ud(t,n),t=t.sibling;else xu(t)}function cd(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var c=ma(a.default,a.share);if(c!=="none"&&(As(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Os(t,a.onShare)):Ji(t.child,!1)),n.delete(r),n.size===0)break}}}cd(t)}t=t.sibling}}}function fd(t){if(t.tag===30){var n=t.memoizedProps,a=pa(n,t.stateNode),r=si!==null?si.get(a):void 0,l=ma(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(As(t,a,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,si.delete(a),Os(t,n.onShare)):Os(t,n.onExit):Ji(t.child,!1)),si!==null&&cd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)fd(t),t=t.sibling;else si!==null&&cd(t)}function m0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=pa(n,t.stateNode);n=ma(n.default,n.update),t.flags&=-5,n!=="none"&&As(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&m0(t);t=t.sibling}}function dd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Ji(t.child,!1))}dd(t)}t=t.sibling}}function Mu(t){if(t.tag===30)t.stateNode.paired=null,Ji(t.child,!1),dd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mu(t),t=t.sibling;else dd(t)}function g0(t){for(t=t.child;t!==null;)t.tag===30?Ji(t.child,!1):(t.subtreeFlags&33554432)!==0&&g0(t),t=t.sibling}function hd(t,n,a,r,l,c,m){for(var A=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(c!==null&&Qn<c.length){var K=c[Qn],st=Wd(z);(K.view||st.view)&&(A=!0);var _t;if(_t=(t.flags&4)===0)if(st.clip)_t=!0;else{_t=K.rect;var Y=st.rect;_t=_t.y!==Y.y||_t.x!==Y.x||_t.height!==Y.height||_t.width!==Y.width}_t&&(t.flags|=4),st.abs?st=!K.abs:(K=K.rect,st=st.rect,st=K.height!==st.height||K.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&h_(z,Qn===0?a:a+"_"+Qn,l),A&&(t.flags&4)!==0||(Qi===null&&(Qi=[]),Qi.push(z,Qn===0?r:r+"_"+Qn,n.memoizedProps)),Qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:hd(t,n.child,a,r,l,c,m)&&(A=!0));n=n.sibling}return A}function _0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,l=pa(a,r),c=ma(a.default,a.update),m;m=t.memoizedState,t.memoizedState=null,r=t;var A=t.child;Qn=0,l=hd(r,A,l,l,c,m,!1),(t.flags&4)!==0&&l&&Os(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&_0(t);t=t.sibling}}var bn=!1,Ie=!1,ji=!1,pd=!1,v0=typeof WeakSet=="function"?WeakSet:Set,An=null,$i=!1,Yo=!1,yu=!1,md=!1;function xM(t,n,a){if(t=t.containerInfo,Hd=ks,t=ym(t),tf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var A=0,z=-1,K=-1,st=0,_t=0,Y=t,rt=null;e:for(;;){for(var Ft;Y!==r||c!==0&&Y.nodeType!==3||(z=A+c),Y!==m||l!==0&&Y.nodeType!==3||(K=A+l),Y.nodeType===3&&(A+=Y.nodeValue.length),(Ft=Y.firstChild)!==null;)rt=Y,Y=Ft;for(;;){if(Y===t)break e;if(rt===r&&++st===c&&(z=A),rt===m&&++_t===l&&(K=A),(Ft=Y.nextSibling)!==null)break;Y=rt,rt=Y.parentNode}Y=Ft}r=z===-1||K===-1?null:{start:z,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(Gd={focusedElem:t,selectionRange:r},ks=!1,a=(a&335544064)===a,An=n,n=a?9270:1024;An!==null;){if(t=An,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&fd(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&d0(t),Eu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&fd(r),Eu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&d0(t),Eu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,An=r):(a&&m0(t),Eu(a))}}si=null}function Eu(t){for(;An!==null;){var n=An,a=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){a=void 0,l=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var m=Hr(n.type,l);a=c.getSnapshotBeforeUpdate(m,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(A){Ge(n,n.return,A)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Zd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Zd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=pa(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=ma(l.default,l.update),l!=="none"&&As(r,a,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,An=r;break}An=n.return}}function S0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ta(t,a),r&4&&Wo(5,a);break;case 1:if(ta(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(m){Ge(a,a.return,m)}else{var l=Hr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){Ge(a,a.return,m)}}r&64&&o0(a),r&512&&Ki(a,a.return);break;case 3:if(ta(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Qm(t,n)}catch(m){Ge(a,a.return,m)}}break;case 27:n===null&&r&4&&f0(a);case 26:case 5:ta(t,a),n===null&&r&4&&rd(a),r&512&&Ki(a,a.return);break;case 12:ta(t,a);break;case 31:ta(t,a),r&4&&E0(t,a);break;case 13:ta(t,a),r&4&&T0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=UM.bind(null,a),hy(t,a))));break;case 22:if(r=a.memoizedState!==null||bn,!r){var c=n!==null&&n.memoizedState!==null||Ie;n=bn,l=Ie,bn=r,(Ie=c)&&!l?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Pi(t,a,r)):ta(t,a),bn=n,Ie=l}break;case 30:ta(t,a),r&512&&Ki(a,a.return);break;case 7:r&512&&Ki(a,a.return);default:ta(t,a)}}function gd(t,n){for(t=t.child;t!==null;)x0(t,n),t=t.sibling}function x0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(z){Ge(t,t.return,z)}_d(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,se=!0}catch(z){Ge(t,t.return,z)}break;case 18:try{var A=t.stateNode;n?d_(A,!0):d_(t.stateNode,!1)}catch(z){Ge(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&gd(t,n);break;default:gd(t,n)}}function _d(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:x0(a,r);break t;case 22:a.memoizedState===null&&_d(a,r);break t;default:_d(a,r)}}t=t.sibling}}function M0(t){var n=t.alternate;n!==null&&(t.alternate=null,M0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ct(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Jn=!1;function Li(t,n,a){for(a=a.child;a!==null;)y0(t,n,a),a=a.sibling}function y0(t,n,a){if(ee&&typeof ee.onCommitFiberUnmount=="function")try{ee.onCommitFiberUnmount(Qt,a)}catch{}switch(a.tag){case 26:Ie||On(a,n),Li(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||On(a,n),qo(a);var r=tn,l=Jn;rr(a.type)&&(tn=a.stateNode,Jn=!1),Li(t,n,a),A_(a.stateNode,a.type,a.memoizedProps),tn=r,Jn=l;break;case 5:Ie||On(a,n),qo(a);case 6:if(a.tag===6&&qo(a),r=tn,l=Jn,tn=null,Li(t,n,a),tn=r,Jn=l,tn!==null)if(Jn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),se=!0}catch(c){Ge(a,n,c)}else try{tn.removeChild(a.stateNode),se=!0}catch(c){Ge(a,n,c)}break;case 18:tn!==null&&(Jn?(t=tn,f_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ws(t)):f_(tn,a.stateNode));break;case 4:r=tn,l=Jn,tn=a.stateNode.containerInfo,Jn=!0,Li(t,n,a),tn=r,Jn=l;break;case 0:case 11:case 14:case 15:ja(2,a,n),Ie||ja(4,a,n),Li(t,n,a);break;case 1:Ie||(On(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&l0(a,n,r)),Li(t,n,a);break;case 21:Li(t,n,a);break;case 22:Ie=(r=Ie)||a.memoizedState!==null,Li(t,n,a),Ie=r;break;case 30:On(a,n),Li(t,n,a);break;case 7:Ie||On(a,n),Li(t,n,a);break;default:Li(t,n,a)}}function E0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ws(t)}catch(a){Ge(n,n.return,a)}}}function T0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ws(t)}catch(a){Ge(n,n.return,a)}}function MM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new v0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new v0),n;default:throw Error(s(435,t.tag))}}function Tu(t,n){var a=MM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var l=LM.bind(null,t,r);r.then(l,l)}})}function Wn(t,n,a){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],m=t,A=n,z=A;t:for(;z!==null;){switch(z.tag){case 27:if(rr(z.type)){tn=z.stateNode,Jn=!1;break t}break;case 5:tn=z.stateNode,Jn=!1;break t;case 3:case 4:tn=z.stateNode.containerInfo,Jn=!0;break t}z=z.return}if(tn===null)throw Error(s(160));y0(m,A,c),tn=null,Jn=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)b0(n,t,a),n=n.sibling}var Oi=null;function b0(t,n,a){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var m=r[c];m.ref.impl=m.nextImpl}Wn(n,t,a),qn(t),l&4&&(ja(3,t,t.return),Wo(3,t),ja(5,t,t.return));break;case 1:Wn(n,t,a),qn(t),l&512&&(Ie||r===null||On(r,r.return)),l&64&&bn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Oi,Wn(n,t,a),qn(t),l&512&&(Ie||r===null||On(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(bn)t.stateNode=l_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Rt]||r[Sn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Pn(r,n,a),r[Sn]=t,Pt(r),n=r;break t;case"link":if(c=U_("link","href",l).get(n+(a.href||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(m,1);break e}}r=l.createElement(n),Pn(r,n,a),l.head.appendChild(r);break;case"meta":if(c=U_("meta","content",l).get(n+(a.content||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(m,1);break e}}r=l.createElement(n),Pn(r,n,a),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Sn]=t,Pt(r),n=r}t.stateNode=n}else bn||eh(c,t.type,t.stateNode);else t.stateNode=N_(c,a,t.memoizedProps);else l!==a?(l===null?(n=r.stateNode,n===null||Ie||n.parentNode.removeChild(n)):l.count--,a===null?bn||eh(c,t.type,t.stateNode):N_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&sd(t,t.memoizedProps,r.memoizedProps);break;case 27:Wn(n,t,a),qn(t),l&512&&(Ie||r===null||On(r,r.return)),r!==null&&l&4&&sd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ji,ji=!1,Wn(n,t,a),ji=c,qn(t),l&512&&(Ie||r===null||On(r,r.return)),t.flags&32){n=t.stateNode;try{ls(n,""),se=!0}catch(st){Ge(t,t.return,st)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,sd(t,n,r!==null?r.memoizedProps:n)),l&1024&&(pd=!0);break;case 6:if(Wn(n,t,a),qn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,se=!0}catch(st){Ge(t,t.return,st)}}break;case 3:if(se=!1,Bu=null,c=Oi,Oi=nl(n.containerInfo),Wn(n,t,a),Oi=c,qn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Ws(n.containerInfo)}catch(st){Ge(t,t.return,st)}pd&&(pd=!1,A0(t)),se=!1;break;case 4:l=ji,ji=bn,r=br(),c=Oi,Oi=nl(t.stateNode.containerInfo),Wn(n,t,a),qn(t),Oi=c,se&&Yo&&(yu=!0),se=r,ji=l;break;case 12:Wn(n,t,a),qn(t);break;case 31:Wn(n,t,a),qn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tu(t,n)));break;case 13:Wn(n,t,a),qn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Ru=ft()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tu(t,n)));break;case 22:c=t.memoizedState!==null,m=r!==null&&r.memoizedState!==null;var A=bn,z=Ie,K=ji;bn=A||c,ji=K||c,Ie=z||m,Wn(n,t,a),Ie=z,ji=K,bn=A,qn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||m||bn||Ie||(n=m||Ie,a=bn,r=Ie,bn=c||bn,Ie=n,$a(t,2),bn=a,Ie=r),!c&&ji||gd(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Tu(t,a))));break;case 19:Wn(n,t,a),qn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tu(t,n)));break;case 30:l&512&&(Ie||r===null||On(r,r.return)),l=br(),c=Yo,m=(a&335544064)===a,A=t.memoizedProps,Yo=m&&ma(A.default,A.update)!=="none",Wn(n,t,a),qn(t),m&&r!==null&&se&&(t.flags|=4),Yo=c,se=l;break;case 21:break;case 7:l&512&&(Ie||r===null||On(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Wn(n,t,a),qn(t)}}function qn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(c0(r)){a=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(ad(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(id(l))break;l=l.return}var m=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,z=od(t);vu(t,z,A,m);break;case 5:var K=a.stateNode;a.flags&32&&(ls(K,""),a.flags&=-33);var st=od(t);vu(t,st,K,m);break;case 3:case 4:var _t=a.stateNode.containerInfo,Y=od(t);ld(t,Y,_t,m);break;default:throw Error(s(161))}}catch(rt){Ge(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function A0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;A0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ks=!0,n.reset(),ks=!1),t=t.sibling}}function Rs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)R0(n,t),n=n.sibling;else _0(n)}function R0(t,n){var a=t.alternate;if(a===null)ud(t,!1);else switch(t.tag){case 3:if(md=$i=!1,h0(),Rs(n,t),!$i&&!yu){if(t=Qi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var l=t[r+1];p_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),md=!0}Qi=null;break;case 5:Rs(n,t);break;case 4:r=$i,$i=!1,Rs(n,t),$i&&(yu=!0),$i=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ud(t,!1):Rs(n,t));break;case 30:r=$i,l=h0(),$i=!1,Rs(n,t),$i&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;n=pa(c,m),m=pa(a.memoizedProps,m);var A=ma(c.default,c.update);A==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Qn=0,n=hd(t,a,n,m,A,c,!0),Qn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Os(t,t.memoizedProps.onUpdate),Qi=l):l!==null&&(l.push.apply(l,Qi),Qi=l),$i=(t.flags&32)!==0?!0:r;break;default:Rs(n,t)}}function ta(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)S0(t,n.alternate,n),n=n.sibling}function $a(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ja(4,a,a.return),$a(a,r);break;case 1:On(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&l0(a,a.return,l),$a(a,r);break;case 27:(r&2)!==0&&A_(a.stateNode,a.type,a.memoizedProps);case 5:On(a,a.return),a.tag!==5&&a.tag!==27||qo(a),$a(a,r);break;case 6:qo(a);break;case 26:On(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Ie||l.parentNode.removeChild(l),$a(a,r);break;case 22:a.memoizedState===null&&$a(a,r);break;case 30:On(a,a.return),$a(a,r);break;case 7:On(a,a.return);default:$a(a,r)}t=t.sibling}}function Pi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,l=t,c=n,m=c.flags,A=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Pi(l,c,a),Wo(4,c);break;case 1:if(Pi(l,c,a),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ge(r,r.return,st)}if(r=c,l=r.updateQueue,l!==null){var z=r.stateNode;try{var K=l.shared.hiddenCallbacks;if(K!==null)for(l.shared.hiddenCallbacks=null,l=0;l<K.length;l++)Km(K[l],z)}catch(st){Ge(r,r.return,st)}}A&&m&64&&o0(c),Ki(c,c.return);break;case 27:(a&2)!==0&&f0(c);case 5:c.tag!==5&&c.tag!==27||u0(c),Pi(l,c,a),A&&r===null&&m&4&&rd(c),Ki(c,c.return);break;case 6:u0(c);break;case 26:z=c.stateNode,c.memoizedState!==null||z===null||bn||eh(nl(z.ownerDocument),c.type,z),Pi(l,c,a),A&&r===null&&m&4&&rd(c),Ki(c,c.return);break;case 12:Pi(l,c,a);break;case 31:Pi(l,c,a),A&&m&4&&E0(l,c);break;case 13:Pi(l,c,a),A&&m&4&&T0(l,c);break;case 22:c.memoizedState===null&&Pi(l,c,a),Ki(c,c.return);break;case 30:Pi(l,c,a),Ki(c,c.return);break;case 7:Ki(c,c.return);default:Pi(l,c,a)}n=n.sibling}}function vd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Uo(a))}function Sd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Uo(t))}function Ei(t,n,a,r){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)C0(t,n,a,r),n=n.sibling;else l&&g0(n)}function C0(t,n,a,r){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Mu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(t,n,a,r),c&2048&&Wo(9,n);break;case 1:Ei(t,n,a,r);break;case 3:Ei(t,n,a,r),l&&md&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Uo(c)));break;case 12:if(c&2048){Ei(t,n,a,r),c=n.stateNode;try{var m=n.memoizedProps,A=m.id,z=m.onPostCommit;typeof z=="function"&&z(A,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(K){Ge(n,n.return,K)}}else Ei(t,n,a,r);break;case 31:Ei(t,n,a,r);break;case 13:Ei(t,n,a,r);break;case 23:break;case 22:m=n.stateNode,A=n.alternate,n.memoizedState!==null?(l&&A!==null&&A.memoizedState===null&&Mu(A),m._visibility&2?Ei(t,n,a,r):Zo(t,n)):(l&&A!==null&&A.memoizedState!==null&&Mu(n),m._visibility&2?Ei(t,n,a,r):(m._visibility|=2,Cs(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&vd(A,n);break;case 24:Ei(t,n,a,r),c&2048&&Sd(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Ji(c.child,!0),Ji(n.child,!0))),Ei(t,n,a,r);break;default:Ei(t,n,a,r)}}function Cs(t,n,a,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,m=n,A=a,z=r,K=m.flags;switch(m.tag){case 0:case 11:case 15:Cs(c,m,A,z,l),Wo(8,m);break;case 23:break;case 22:var st=m.stateNode;m.memoizedState!==null?st._visibility&2?Cs(c,m,A,z,l):Zo(c,m):(st._visibility|=2,Cs(c,m,A,z,l)),l&&K&2048&&vd(m.alternate,m);break;case 24:Cs(c,m,A,z,l),l&&K&2048&&Sd(m.alternate,m);break;default:Cs(c,m,A,z,l)}n=n.sibling}}function Zo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,l=r.flags;switch(r.tag){case 22:Zo(a,r),l&2048&&vd(r.alternate,r);break;case 24:Zo(a,r),l&2048&&Sd(r.alternate,r);break;default:Zo(a,r)}n=n.sibling}}var Gr=8192;function Vr(t,n,a){if(t.subtreeFlags&Gr)for(t=t.child;t!==null;)w0(t,n,a),t=t.sibling}function w0(t,n,a){switch(t.tag){case 26:Vr(t,n,a),t.flags&Gr&&(t.memoizedState!==null?Ry(a,Oi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&I_(a,t)));break;case 5:Vr(t,n,a),t.flags&Gr&&(t=t.stateNode,(n&335544128)===n&&I_(a,t));break;case 3:case 4:var r=Oi;Oi=nl(t.stateNode.containerInfo),Vr(t,n,a),Oi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Gr,Gr=16777216,Vr(t,n,a),Gr=r):Vr(t,n,a));break;case 30:if((t.flags&Gr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,si===null&&(si=new Map),si.set(r,l)}Vr(t,n,a);break;default:Vr(t,n,a)}}function D0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];An=r,U0(r,t)}D0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)N0(t),t=t.sibling}function N0(t){switch(t.tag){case 0:case 11:case 15:Ko(t),t.flags&2048&&ja(9,t,t.return);break;case 3:Ko(t);break;case 12:Ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,bu(t)):Ko(t);break;default:Ko(t)}}function bu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];An=r,U0(r,t)}D0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ja(8,n,n.return),bu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,bu(n));break;default:bu(n)}t=t.sibling}}function U0(t,n){for(;An!==null;){var a=An;switch(a.tag){case 0:case 11:case 15:ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Uo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,An=r;else t:for(a=t;An!==null;){r=An;var l=r.sibling,c=r.return;if(M0(r),r===a){An=null;break t}if(l!==null){l.return=c,An=l;break t}An=c}}}var yM={getCacheForType:function(t){var n=Nn(pn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Nn(pn).controller.signal}},EM=typeof WeakMap=="function"?WeakMap:Map,Ue=0,Ze=null,xe=null,ye=0,He=0,oi=null,tr=!1,ws=!1,xd=!1,Ta=0,ln=0,er=0,Xr=0,Au=0,li=0,Ds=0,Qo=null,jn=null,Md=!1,Ru=0,L0=0,Cu=1/0,wu=null,nr=null,rn=0,Ii=null,kr=null,ea=0,yd=0,Ed=null,O0=null,Ns=null,Us=null,Ls=null,Jo=0,Du=null;function ui(){return(Ue&2)!==0&&ye!==0?ye&-ye:Mt.T!==null?Ld():xo()}function P0(){if(li===0)if((ye&536870912)===0||ve){var t=ni;ni<<=1,(ni&3932160)===0&&(ni=262144),li=t}else li=536870912;return t=Un.current,t!==null&&(t.flags|=32),li}function Os(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=m_(pa(t.memoizedProps,a))),Us===null&&(Us=[]),Us.push(n.bind(null,r))}}function $n(t,n,a){(t===Ze&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Ps(t,0),ir(t,ye,li,!1)),za(t,a),((Ue&2)===0||t!==Ze)&&(t===Ze&&((Ue&2)===0&&(Xr|=a),ln===4&&ir(t,ye,li,!1)),na(t))}function I0(t,n,a){if((Ue&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ia(t,n),l=r?AM(t,n):bd(t,n,!0),c=r;do{if(l===0){ws&&!r&&ir(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!TM(a)){l=bd(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var A=t;l=Qo;var z=A.current.memoizedState.isDehydrated;if(z&&(Ps(A,m).flags|=256),m=bd(A,m,!1),m!==2&&m!==6){if(xd&&!z){A.errorRecoveryDisabledLanes|=c,Xr|=c,l=4;break t}c=jn,jn=l,c!==null&&(jn===null?jn=c:jn.push.apply(jn,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){Ps(t,0),ir(t,n,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ir(r,n,li,!tr);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=Ru+300-ft(),10<l)){if(ir(r,n,li,!tr),ns(r,0,!0)!==0)break t;ea=n,r.timeoutHandle=kd(z0.bind(null,r,a,jn,wu,Md,n,li,Xr,Ds,tr,c,"Throttled",-0,0),l);break t}z0(r,a,jn,wu,Md,n,li,Xr,Ds,tr,c,null,-0,0)}}break}while(!0);na(t)}function z0(t,n,a,r,l,c,m,A,z,K,st,_t,Y,rt){t.timeoutHandle=-1;var Ft=n.subtreeFlags,Kt=(c&335544064)===c;if(_t=null,(Kt||Ft&8192||(Ft&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},si=null,w0(n,c,_t),Kt&&(Ft=_t,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Ft.count++,Ft.waitingForViewTransition=!0,Ft=rl.bind(Ft),Kt.finished.then(Ft,Ft))),Ft=(c&62914560)===c?Ru-ft():(c&4194048)===c?L0-ft():0,Ft=Cy(_t,Ft),Ft!==null)){ea=c,t.cancelPendingCommit=Ft(W0.bind(null,t,n,c,a,r,l,m,A,z,K,st,_t,null,Y,rt)),ir(t,c,m,!K);return}W0(t,n,c,a,r,l,m,A,z,K,st,_t)}function TM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var l=a[r],c=l.getSnapshot;l=l.value;try{if(!ai(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ir(t,n,a,r){n=go(t,n),n&=~Au,n&=~Xr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var c=31-Wt(l),m=1<<c;r[c]=-1,l&=~m}a!==0&&_o(t,a,n)}function Nu(){return(Ue&6)===0?(jo(0),!1):!0}function Td(){if(xe!==null){if(He===0)var t=xe.return;else t=xe,va=Nr=null,Uf(t),Ms=null,Po=0,t=xe;for(;t!==null;)s0(t.alternate,t),t=t.return;xe=null}}function Ps(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,ZM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ea=0,Td(),Ze=t,xe=a=ga(t.current,null),ye=n,He=0,oi=null,tr=!1,ws=Ia(t,n),xd=!1,Ds=li=Au=Xr=er=ln=0,jn=Qo=null,Md=!1,Ta=go(t,n),Bl(),a}function F0(t,n){he=null,Mt.H=cu,n===xs||n===Ql?(n=Wm(),He=3):n===Sf?(n=Wm(),He=4):He=n===Yf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,oi=n,xe===null&&(ln=1,fu(t,Si(n,t.current)))}function B0(){var t=Un.current;return t===null?!0:(ye&4194048)===ye?Bn===null:(ye&62914560)===ye||(ye&536870912)!==0?t===Bn:!1}function H0(){var t=Mt.H;return Mt.H=cu,t===null?cu:t}function G0(){var t=Mt.A;return Mt.A=yM,t}function Uu(){ln=4,tr||(ye&4194048)!==ye&&Un.current!==null||(ws=!0),(er&134217727)===0&&(Xr&134217727)===0||Ze===null||ir(Ze,ye,li,!1)}function bd(t,n,a){var r=Ue;Ue|=2;var l=H0(),c=G0();(Ze!==t||ye!==n)&&(wu=null,Ps(t,n)),n=!1;var m=ln;t:do try{if(He!==0&&xe!==null){var A=xe,z=oi;switch(He){case 8:Td(),m=6;break t;case 3:case 2:case 9:case 6:Un.current===null&&(n=!0);var K=He;if(He=0,oi=null,Is(t,A,z,K),a&&ws){m=0;break t}break;default:K=He,He=0,oi=null,Is(t,A,z,K)}}bM(),m=ln;break}catch(st){F0(t,st)}while(!0);return n&&t.shellSuspendCounter++,va=Nr=null,Ue=r,Mt.H=l,Mt.A=c,xe===null&&(Ze=null,ye=0,Bl()),m}function bM(){for(;xe!==null;)V0(xe)}function AM(t,n){var a=Ue;Ue|=2;var r=H0(),l=G0();Ze!==t||ye!==n?(wu=null,Cu=ft()+500,Ps(t,n)):ws=Ia(t,n);t:do try{if(He!==0&&xe!==null){n=xe;var c=oi;e:switch(He){case 1:He=0,oi=null,Is(t,n,c,1);break;case 2:case 9:if(Xm(c)){He=0,oi=null,X0(n);break}n=function(){He!==2&&He!==9||Ze!==t||(He=7),na(t)},c.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:Xm(c)?(He=0,oi=null,X0(n)):(He=0,oi=null,Is(t,n,c,7));break;case 5:var m=null;switch(xe.tag){case 26:m=xe.memoizedState;case 5:case 27:var A=xe;if(m?O_(m):A.stateNode.complete){He=0,oi=null;var z=A.sibling;if(z!==null)xe=z;else{var K=A.return;K!==null?(xe=K,Lu(K)):xe=null}break e}}He=0,oi=null,Is(t,n,c,5);break;case 6:He=0,oi=null,Is(t,n,c,6);break;case 8:Td(),ln=6;break t;default:throw Error(s(462))}}RM();break}catch(st){F0(t,st)}while(!0);return va=Nr=null,Mt.H=r,Mt.A=l,Ue=a,xe!==null?0:(Ze=null,ye=0,Bl(),ln)}function RM(){for(;xe!==null&&!wt();)V0(xe)}function V0(t){var n=a0(t.alternate,t,Ta);t.memoizedProps=t.pendingProps,n===null?Lu(t):xe=n}function X0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Jg(a,n,n.pendingProps,n.type,void 0,ye);break;case 11:n=Jg(a,n,n.pendingProps,n.type.render,n.ref,ye);break;case 5:Uf(n);var r=n;r===Tn&&(ve?(Wl(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(Wl(r),ve=!0));default:s0(a,n),n=xe=Um(n,Ta),n=a0(a,n,Ta)}t.memoizedProps=t.pendingProps,n===null?Lu(t):xe=n}function Is(t,n,a,r){va=Nr=null,Uf(n),Ms=null,Po=0;var l=n.return;try{if(pM(t,l,n,a,ye)){ln=1,fu(t,Si(a,t.current)),xe=null;return}}catch(c){if(l!==null)throw xe=l,c;ln=1,fu(t,Si(a,t.current)),xe=null;return}n.flags&32768?(ve||r===1?t=!0:ws||(ye&536870912)!==0?t=!1:(tr=t=!0,(r===2||r===9||r===3||r===6)&&(r=Un.current,r!==null&&r.tag===13&&(r.flags|=16384))),k0(n,t)):Lu(n)}function Lu(t){var n=t;do{if((n.flags&32768)!==0){k0(n,tr);return}t=n.return;var a=vM(n.alternate,n,Ta);if(a!==null){xe=a;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=t}while(n!==null);ln===0&&(ln=5)}function k0(t,n){do{var a=SM(t.alternate,t);if(a!==null){a.flags&=32767,xe=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){xe=t;return}xe=t=a}while(t!==null);ln=6,xe=null}function W0(t,n,a,r,l,c,m,A,z,K,st,_t){t.cancelPendingCommit=null;do Ou();while(rn!==0);if((Ue&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ze&&(xe=Ze=null,ye=0),kr=n,Ii=t,ea=a,Ed=l,O0=r,CM(t,n,a,m,A,z,_t)}}function CM(t,n,a,r,l,c,m){var A=n.lanes|n.childLanes;if(yd=A,A|=sf,rs(t,a,A,r,l,c),Us=null,(a&335544064)===a?(Ls=nM(t),r=10262):(Ls=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,OM(pt,function(){return wd(),null})):(t.callbackNode=null,t.callbackPriority=0),Su=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null,l=Gt.p,Gt.p=2,c=Ue,Ue|=4;try{xM(t,n,a)}finally{Ue=c,Gt.p=l,Mt.T=r}}rn=1,Su?Ns=ty(m,t.containerInfo,Ls,Ad,Rd,DM,Cd,wd,wM):(Ad(),Rd(),Cd())}function wM(t){if(rn!==0){var n=Ii.onRecoverableError;n(t,{componentStack:null})}}function DM(){rn===3&&(rn=0,R0(kr,Ii),rn=4)}function Ad(){if(rn===1){rn=0;var t=Ii,n=kr,a=ea,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null;var l=Gt.p;Gt.p=2;var c=Ue;Ue|=4;try{Yo=yu=!1,b0(n,t,a),a=Gd;var m=ym(t.containerInfo),A=a.focusedElem,z=a.selectionRange;if(m!==A&&A&&A.ownerDocument&&Mm(A.ownerDocument.documentElement,A)){if(z!==null&&tf(A)){var K=z.start,st=z.end;if(st===void 0&&(st=K),"selectionStart"in A)A.selectionStart=K,A.selectionEnd=Math.min(st,A.value.length);else{var _t=A.ownerDocument||document,Y=_t&&_t.defaultView||window;if(Y.getSelection){var rt=Y.getSelection(),Ft=A.textContent.length,Kt=Math.min(z.start,Ft),pe=z.end===void 0?Kt:Math.min(z.end,Ft);!rt.extend&&Kt>pe&&(m=pe,pe=Kt,Kt=m);var Z=xm(A,Kt),V=xm(A,pe);if(Z&&V&&(rt.rangeCount!==1||rt.anchorNode!==Z.node||rt.anchorOffset!==Z.offset||rt.focusNode!==V.node||rt.focusOffset!==V.offset)){var tt=_t.createRange();tt.setStart(Z.node,Z.offset),rt.removeAllRanges(),Kt>pe?(rt.addRange(tt),rt.extend(V.node,V.offset)):(tt.setEnd(V.node,V.offset),rt.addRange(tt))}}}}for(_t=[],rt=A;rt=rt.parentNode;)rt.nodeType===1&&_t.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_t.length;A++){var gt=_t[A];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}ks=!!Hd,Gd=Hd=null}finally{Ue=c,Gt.p=l,Mt.T=r}}t.current=n,rn=2}}function Rd(){if(rn===2){rn=0;var t=Ii,n=kr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Mt.T,Mt.T=null;var r=Gt.p;Gt.p=2;var l=Ue;Ue|=4;try{S0(t,n.alternate,n)}finally{Ue=l,Gt.p=r,Mt.T=a}}rn=3}}function Cd(){if(rn===4||rn===3){rn=0;var t=Ns;Ns=null,Ot();var n=Ii,a=kr,r=ea,l=O0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?rn=5:(rn=0,kr=Ii=null,q0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(nr=null),ss(r),a=a.stateNode,ee&&typeof ee.onCommitFiberRoot=="function")try{ee.onCommitFiberRoot(Qt,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Mt.T,c=Gt.p,Gt.p=2,Mt.T=null;try{for(var m=n.onRecoverableError,A=0;A<l.length;A++){var z=l[A];m(z.value,{componentStack:z.stack})}}finally{Mt.T=a,Gt.p=c}}if(l=Us,m=Ls,Ls=null,l!==null&&(Us=null,m===null&&(m=[]),t!==null))for(z=0;z<l.length;z++)a=(0,l[z])(m),a!==void 0&&t.finished.finally(a);(ea&3)!==0&&Ou(),na(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Du?Jo++:(Jo=0,Du=n):(Jo=0,Du=null),jo(0)}}function q0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Uo(n)))}function Ou(){return Ns!==null&&(Ns.skipTransition(),Ns=null),Ad(),Rd(),Cd(),wd()}function wd(){if(rn!==5)return!1;var t=Ii,n=yd;yd=0;var a=ss(ea),r=Mt.T,l=Gt.p;try{Gt.p=32>a?32:a,Mt.T=null,a=Ed,Ed=null;var c=Ii,m=ea;if(rn=0,kr=Ii=null,ea=0,(Ue&6)!==0)throw Error(s(331));var A=Ue;if(Ue|=4,N0(c.current),C0(c,c.current,m,a),Ue=A,jo(0,!1),ee&&typeof ee.onPostCommitFiberRoot=="function")try{ee.onPostCommitFiberRoot(Qt,c)}catch{}return!0}finally{Gt.p=l,Mt.T=r,q0(t,n)}}function Y0(t,n,a){n=Si(a,n),n=qf(t.stateNode,n,2),t=Za(t,n,2),t!==null&&(za(t,2),na(t))}function Ge(t,n,a){if(t.tag===3)Y0(t,t,a);else for(;n!==null;){if(n.tag===3){Y0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(nr===null||!nr.has(r))){t=Si(a,t),a=Xg(2),r=Za(n,a,2),r!==null&&(kg(a,r,n,t),za(r,2),na(r));break}}n=n.return}}function Dd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new EM;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(a)||(xd=!0,l.add(a),t=NM.bind(null,t,n,a),n.then(t,t))}function NM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ze===t&&(ye&a)===a&&((ln===4||ln===3&&(ye&62914560)===ye&&300>ft()-Ru)&&(Ue&2)===0?Ps(t,0):Au|=a,Ds===ye&&(Ds=0)),na(t)}function Z0(t,n){n===0&&(n=is()),t=Cr(t,n),t!==null&&(za(t,n),na(t))}function UM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Z0(t,a)}function LM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Z0(t,a)}function OM(t,n){return bt(t,n)}var zs=null,Fs=null,Nd=!1,Pu=!1,Ud=!1,ar=0;function na(t){t!==Fs&&t.next===null&&(Fs===null?zs=Fs=t:Fs=Fs.next=t),Pu=!0,Nd||(Nd=!0,IM())}function jo(t,n){if(!Ud&&Pu){Ud=!0;do for(var a=!1,r=zs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var m=r.suspendedLanes,A=r.pingedLanes;c=(1<<31-Wt(42|t)+1)-1,c&=l&~(m&~A),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,j0(r,c))}else c=ye,c=ns(r,r===Ze?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ia(r,c)||(a=!0,j0(r,c));r=r.next}while(a);Ud=!1}}function PM(){K0()}function K0(){Pu=Nd=!1;var t=0;ar!==0&&YM()&&(t=ar);for(var n=ft(),a=null,r=zs;r!==null;){var l=r.next,c=Q0(r,n);c===0?(r.next=null,a===null?zs=l:a.next=l,l===null&&(Fs=a)):(a=r,(t!==0||(c&3)!==0)&&(Pu=!0)),r=l}rn!==0&&rn!==5||jo(t),ar!==0&&(ar=0)}function Q0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-Wt(c),A=1<<m,z=l[m];z===-1?((A&a)===0||(A&r)!==0)&&(l[m]=fa(A,n)):z<=n&&(t.expiredLanes|=A),c&=~A}if(n=Ze,a=ye,a=ns(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&St(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ia(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&St(r),ss(a)){case 2:case 8:a=F;break;case 32:a=pt;break;case 268435456:a=Nt;break;default:a=pt}return r=J0.bind(null,t),a=bt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&St(r),t.callbackPriority=2,t.callbackNode=null,2}function J0(t,n){if(rn!==0&&rn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ou()&&t.callbackNode!==a)return null;var r=ye;return r=ns(t,t===Ze?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(I0(t,r,n),Q0(t,ft()),t.callbackNode!=null&&t.callbackNode===a?J0.bind(null,t):null)}function j0(t,n){if(Ou())return null;I0(t,n,!0)}function IM(){KM(function(){(Ue&6)!==0?bt(Dt,PM):K0()})}function Ld(){if(ar===0){var t=Or;t===0&&(t=en,en<<=1,(en&261888)===0&&(en=256)),ar=t}return ar}function $0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Nl(t)}function zM(t,n,a,r,l){if(n==="submit"&&a&&a.stateNode===l){var c=$0((l[Dn]||null).action),m=r.submitter;m&&(n=(n=m[Dn]||null)?$0(n.formAction):m.getAttribute("formAction"),n!==null&&(c=n,m=null));var A=new Pl("action","action",null,r,l);t.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ar!==0){var z=new FormData(l,m);Gf(a,{pending:!0,data:z,method:l.method,action:c},null,z)}}else typeof c=="function"&&(A.preventDefault(),z=new FormData(l,m),Gf(a,{pending:!0,data:z,method:l.method,action:c},c,z))},currentTarget:l}]})}}for(var Od=0;Od<rf.length;Od++){var Pd=rf[Od],FM=Pd.toLowerCase(),BM=Pd[0].toUpperCase()+Pd.slice(1);Ui(FM,"on"+BM)}Ui(bm,"onAnimationEnd"),Ui(Am,"onAnimationIteration"),Ui(Rm,"onAnimationStart"),Ui("dblclick","onDoubleClick"),Ui("focusin","onFocus"),Ui("focusout","onBlur"),Ui(Zx,"onTransitionRun"),Ui(Kx,"onTransitionStart"),Ui(Qx,"onTransitionCancel"),Ui(Cm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),be("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),be("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),be("onBeforeInput",["compositionend","keypress","textInput","paste"]),be("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),be("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),be("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),HM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function t_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],l=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var m=r.length-1;0<=m;m--){var A=r[m],z=A.instance,K=A.currentTarget;if(A=A.listener,z!==c&&l.isPropagationStopped())break t;c=A,l.currentTarget=K;try{c(l)}catch(st){Fl(st)}l.currentTarget=null,c=z}else for(m=0;m<r.length;m++){if(A=r[m],z=A.instance,K=A.currentTarget,A=A.listener,z!==c&&l.isPropagationStopped())break t;c=A,l.currentTarget=K;try{c(l)}catch(st){Fl(st)}l.currentTarget=null,c=z}}}}function Me(t,n){var a=n[G];a===void 0&&(a=n[G]=new Set);var r=t+"__bubble";a.has(r)||(e_(n,t,2,!1),a.add(r))}function Id(t,n,a){var r=0;n&&(r|=4),e_(a,t,r,n)}var Iu="_reactListening"+Math.random().toString(36).slice(2);function zd(t){if(!t[Iu]){t[Iu]=!0,nn.forEach(function(a){a!=="selectionchange"&&(HM.has(a)||Id(a,!1,t),Id(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Iu]||(n[Iu]=!0,Id("selectionchange",!1,n))}}function e_(t,n,a,r){switch(k_(n)){case 2:var l=Uy;break;case 8:l=Ly;break;default:l=ih}a=l.bind(null,n,a,t),l=void 0,!kc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Fd(t,n,a,r,l){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var m=r.tag;if(m===3||m===4){var A=r.stateNode.containerInfo;if(A===l)break;if(m===4)for(m=r.return;m!==null;){var z=m.tag;if((z===3||z===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;A!==null;){if(m=zt(A),m===null)return;if(z=m.tag,z===5||z===6||z===26||z===27){r=c=m;continue t}A=A.parentNode}}r=r.return}em(function(){var K=c,st=Vc(a),_t=[];t:{var Y=wm.get(t);if(Y!==void 0){var rt=Pl,Ft=t;switch(t){case"keypress":if(Ll(a)===0)break t;case"keydown":case"keyup":rt=Tx;break;case"focusin":Ft="focus",rt=Zc;break;case"focusout":Ft="blur",rt=Zc;break;case"beforeblur":case"afterblur":rt=Zc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=dx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=wx;break;case bm:case Am:case Rm:rt=mx;break;case Cm:rt=Nx;break;case"scroll":case"scrollend":rt=cx;break;case"wheel":rt=Lx;break;case"copy":case"cut":case"paste":rt=_x;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=sm;break;case"submit":rt=Rx;break;case"toggle":case"beforetoggle":rt=Px}var Kt=(n&4)!==0,pe=!Kt&&(t==="scroll"||t==="scrollend"),Z=Kt?Y!==null?Y+"Capture":null:Y;Kt=[];for(var V=K,tt;V!==null;){var gt=V;if(tt=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||tt===null||Z===null||(gt=Mo(V,Z),gt!=null&&Kt.push(tl(V,gt,tt))),pe)break;V=V.return}0<Kt.length&&(Y=new rt(Y,Ft,null,a,st),_t.push({event:Y,listeners:Kt}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",rt&&a!==Gc&&(Ft=a.relatedTarget||a.fromElement)&&(zt(Ft)||Ft[R]))break t;(Y||rt)&&(Ft=st.window===st?st:(rt=st.ownerDocument)?rt.defaultView||rt.parentWindow:window,Y?(rt=a.relatedTarget||a.toElement,Y=K,rt=rt?zt(rt):null,rt!==null&&(pe=f(rt),Kt=rt.tag,rt!==pe||Kt!==5&&Kt!==27&&Kt!==6)&&(rt=null)):(Y=null,rt=K),Y!==rt&&(Kt=am,gt="onMouseLeave",Z="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=sm,gt="onPointerLeave",Z="onPointerEnter",V="pointer"),pe=Y==null?Ft:ie(Y),tt=rt==null?Ft:ie(rt),Ft=new Kt(gt,V+"leave",Y,a,st),Ft.target=pe,Ft.relatedTarget=tt,gt=null,zt(st)===K&&(Kt=new Kt(Z,V+"enter",rt,a,st),Kt.target=tt,Kt.relatedTarget=pe,gt=Kt),pe=gt,Kt=Y&&rt?O(Y,rt,GM):null,Y!==null&&n_(_t,Ft,Y,Kt,!1),rt!==null&&pe!==null&&n_(_t,pe,rt,Kt,!0)))}t:{if(Y=K?ie(K):window,rt=Y.nodeName&&Y.nodeName.toLowerCase(),rt==="select"||rt==="input"&&Y.type==="file")var qt=pm;else if(dm(Y))if(mm)qt=Wx;else{qt=Xx;var Ee=Vx}else rt=Y.nodeName,!rt||rt.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?K&&Hc(K.elementType)&&(qt=pm):qt=kx;if(qt&&(qt=qt(t,K))){hm(_t,qt,a,st);break t}Ee&&Ee(t,Y,K)}switch(Ee=K?ie(K):window,t){case"focusin":(dm(Ee)||Ee.contentEditable==="true")&&(ds=Ee,ef=K,wo=null);break;case"focusout":wo=ef=ds=null;break;case"mousedown":nf=!0;break;case"contextmenu":case"mouseup":case"dragend":nf=!1,Em(_t,a,st);break;case"selectionchange":if(Yx)break;case"keydown":case"keyup":Em(_t,a,st)}var Jt;if(Qc)t:{switch(t){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else fs?cm(t,a)&&(ae="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ae="onCompositionStart");ae&&(om&&a.locale!=="ko"&&(fs||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&fs&&(Jt=nm()):(Ba=st,Wc="value"in Ba?Ba.value:Ba.textContent,fs=!0)),Ee=zu(K,ae),0<Ee.length&&(ae=new rm(ae,t,null,a,st),_t.push({event:ae,listeners:Ee}),Jt?ae.data=Jt:(Jt=fm(a),Jt!==null&&(ae.data=Jt)))),(Jt=zx?Fx(t,a):Bx(t,a))&&(ae=zu(K,"onBeforeInput"),0<ae.length&&(Ee=new rm("onBeforeInput","beforeinput",null,a,st),_t.push({event:Ee,listeners:ae}),Ee.data=Jt)),zM(_t,t,K,a,st)}t_(_t,n)})}function tl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function zu(t,n){for(var a=n+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Mo(t,a),l!=null&&r.unshift(tl(t,l,c)),l=Mo(t,n),l!=null&&r.push(tl(t,l,c))),t.tag===3)return r;t=t.return}return[]}function GM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function n_(t,n,a,r,l){for(var c=n._reactName,m=[];a!==null&&a!==r;){var A=a,z=A.alternate,K=A.stateNode;if(A=A.tag,z!==null&&z===r)break;A!==5&&A!==26&&A!==27||K===null||(z=K,l?(K=Mo(a,c),K!=null&&m.unshift(tl(a,K,z))):l||(K=Mo(a,c),K!=null&&m.push(tl(a,K,z)))),a=a.return}m.length!==0&&t.push({event:n,listeners:m})}var VM=/\r\n?/g,XM=/\u0000|\uFFFD/g;function i_(t){return(typeof t=="string"?t:""+t).replace(VM,`
`).replace(XM,"")}function a_(t,n){return n=i_(n),i_(t)===n}function Ve(t,n,a,r,l,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ls(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ls(t,""+r);else return;break;case"className":mi(t,"class",r);break;case"tabIndex":mi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":mi(t,a,r);break;case"style":$p(t,r,c);return;case"data":if(n!=="object"){mi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Nl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ve(t,n,"name",l.name,l,null),Ve(t,n,"formEncType",l.formEncType,l,null),Ve(t,n,"formMethod",l.formMethod,l,null),Ve(t,n,"formTarget",l.formTarget,l,null)):(Ve(t,n,"encType",l.encType,l,null),Ve(t,n,"method",l.method,l,null),Ve(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Nl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=qi);return;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Nl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Me("beforetoggle",t),Me("toggle",t),ii(t,"popover",r);break;case"xlinkActuate":de(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":de(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":de(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":de(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":de(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":de(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":de(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":de(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":de(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ii(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=lx.get(a)||a,ii(t,a,r);else return}se=!0}function Bd(t,n,a,r,l,c){switch(a){case"style":$p(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ls(t,r);else if(typeof r=="number"||typeof r=="bigint")ls(t,""+r);else return;break;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"onClick":r!=null&&(t.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Be.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Dn]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,l);break t}se=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):ii(t,a,r)}return}se=!0}function Pn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",t),Me("load",t);var r=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var m=a[c];if(m!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(t,n,c,m,a,null)}}l&&Ve(t,n,"srcSet",a.srcSet,a,null),r&&Ve(t,n,"src",a.src,a,null);return;case"input":Me("invalid",t);var A=c=m=l=null,z=null,K=null;for(r in a)if(a.hasOwnProperty(r)){var st=a[r];if(st!=null)switch(r){case"name":l=st;break;case"type":m=st;break;case"checked":z=st;break;case"defaultChecked":K=st;break;case"value":c=st;break;case"defaultValue":A=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:Ve(t,n,r,st,a,null)}}Kp(t,c,A,z,K,m,l,!1);return;case"select":Me("invalid",t),r=m=c=null;for(l in a)if(a.hasOwnProperty(l)&&(A=a[l],A!=null))switch(l){case"value":c=A;break;case"defaultValue":m=A;break;case"multiple":r=A;default:Ve(t,n,l,A,a,null)}n=c,a=m,t.multiple=!!r,n!=null?os(t,!!r,n,!1):a!=null&&os(t,!!r,a,!0);return;case"textarea":Me("invalid",t),c=l=r=null;for(m in a)if(a.hasOwnProperty(m)&&(A=a[m],A!=null))switch(m){case"value":r=A;break;case"defaultValue":l=A;break;case"children":c=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Ve(t,n,m,A,a,null)}Jp(t,r,l,c);return;case"option":for(z in a)a.hasOwnProperty(z)&&(r=a[z],r!=null)&&(z==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ve(t,n,z,r,a,null));return;case"dialog":Me("beforetoggle",t),Me("toggle",t),Me("cancel",t),Me("close",t);break;case"iframe":case"object":Me("load",t);break;case"video":case"audio":for(r=0;r<$o.length;r++)Me($o[r],t);break;case"image":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"embed":case"source":case"link":Me("error",t),Me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(r=a[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(t,n,K,r,a,null)}return;default:if(Hc(n)){for(st in a)a.hasOwnProperty(st)&&(r=a[st],r!==void 0&&Bd(t,n,st,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Ve(t,n,A,r,a,null))}var kM={};function WM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,A=null,z=null,K=null,st=null;for(rt in a){var _t=a[rt];if(a.hasOwnProperty(rt)&&_t!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":z=_t;default:r.hasOwnProperty(rt)||Ve(t,n,rt,null,r,_t)}}for(var Y in r){var rt=r[Y];if(_t=a[Y],r.hasOwnProperty(Y)&&(rt!=null||_t!=null))switch(Y){case"type":rt!==_t&&(se=!0),c=rt;break;case"name":rt!==_t&&(se=!0),l=rt;break;case"checked":rt!==_t&&(se=!0),K=rt;break;case"defaultChecked":rt!==_t&&(se=!0),st=rt;break;case"value":rt!==_t&&(se=!0),m=rt;break;case"defaultValue":rt!==_t&&(se=!0),A=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==_t&&Ve(t,n,Y,rt,r,_t)}}Fc(t,m,A,z,K,st,c,l);return;case"select":rt=m=A=Y=null;for(c in a)if(z=a[c],a.hasOwnProperty(c)&&z!=null)switch(c){case"value":break;case"multiple":rt=z;default:r.hasOwnProperty(c)||Ve(t,n,c,null,r,z)}for(l in r)if(c=r[l],z=a[l],r.hasOwnProperty(l)&&(c!=null||z!=null))switch(l){case"value":c!==z&&(se=!0),Y=c;break;case"defaultValue":c!==z&&(se=!0),A=c;break;case"multiple":c!==z&&(se=!0),m=c;default:c!==z&&Ve(t,n,l,c,r,z)}n=A,a=m,r=rt,Y!=null?os(t,!!a,Y,!1):!!r!=!!a&&(n!=null?os(t,!!a,n,!0):os(t,!!a,a?[]:"",!1));return;case"textarea":rt=Y=null;for(A in a)if(l=a[A],a.hasOwnProperty(A)&&l!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Ve(t,n,A,null,r,l)}for(m in r)if(l=r[m],c=a[m],r.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(se=!0),Y=l;break;case"defaultValue":l!==c&&(se=!0),rt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ve(t,n,m,l,r,c)}Qp(t,Y,rt);return;case"option":for(var Ft in a)Y=a[Ft],a.hasOwnProperty(Ft)&&Y!=null&&!r.hasOwnProperty(Ft)&&(Ft==="selected"?t.selected=!1:Ve(t,n,Ft,null,r,Y));for(z in r)Y=r[z],rt=a[z],r.hasOwnProperty(z)&&Y!==rt&&(Y!=null||rt!=null)&&(z==="selected"?(Y!==rt&&(se=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol"):Ve(t,n,z,Y,r,rt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)Y=a[Kt],a.hasOwnProperty(Kt)&&Y!=null&&!r.hasOwnProperty(Kt)&&Ve(t,n,Kt,null,r,Y);for(K in r)if(Y=r[K],rt=a[K],r.hasOwnProperty(K)&&Y!==rt&&(Y!=null||rt!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,n));break;default:Ve(t,n,K,Y,r,rt)}return;default:if(Hc(n)){for(var pe in a)Y=a[pe],a.hasOwnProperty(pe)&&Y!==void 0&&!r.hasOwnProperty(pe)&&Bd(t,n,pe,void 0,r,Y);for(st in r)Y=r[st],rt=a[st],!r.hasOwnProperty(st)||Y===rt||Y===void 0&&rt===void 0||Bd(t,n,st,Y,r,rt);return}}for(var Z in a)Y=a[Z],a.hasOwnProperty(Z)&&Y!=null&&!r.hasOwnProperty(Z)&&Ve(t,n,Z,null,r,Y);for(_t in r)Y=r[_t],rt=a[_t],!r.hasOwnProperty(_t)||Y===rt||Y==null&&rt==null||Ve(t,n,_t,Y,r,rt)}function r_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function qM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var l=a[r],c=l.transferSize,m=l.initiatorType,A=l.duration;if(c&&A&&r_(m)){for(m=0,A=l.responseEnd,r+=1;r<a.length;r++){var z=a[r],K=z.startTime;if(K>A)break;var st=z.transferSize,_t=z.initiatorType;st&&r_(_t)&&(z=z.responseEnd,m+=st*(z<A?1:(A-K)/(z-K)))}if(--r,n+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Hd=null,Gd=null;function el(t){return t.nodeType===9?t:t.ownerDocument}function s_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function o_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function l_(t,n,a,r){return a=el(a).createElement(t),a[Sn]=r,a[Dn]=n,Pn(a,t,n),Pt(a),a}function Vd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Xd=null;function YM(){var t=window.event;return t&&t.type==="popstate"?t===Xd?!1:(Xd=t,!0):(Xd=null,!1)}var kd=typeof setTimeout=="function"?setTimeout:void 0,ZM=typeof clearTimeout=="function"?clearTimeout:void 0,u_=typeof Promise=="function"?Promise:void 0,c_=typeof requestAnimationFrame=="function"?requestAnimationFrame:kd,KM=typeof queueMicrotask=="function"?queueMicrotask:typeof u_<"u"?function(t){return u_.resolve(null).then(t).catch(QM)}:kd;function QM(t){setTimeout(function(){throw t})}function rr(t){return t==="head"}function f_(t,n){var a=n,r=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(l),Ws(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")jd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,jd(a);for(var c=a.firstChild;c;){var m=c.nextSibling,A=c.nodeName;c[Rt]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=m}}else a==="body"&&jd(t.ownerDocument.body);a=l}while(a);Ws(n)}function d_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function h_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function p_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function JM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Wd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return JM(n,a,t)}function jM(t){return t.documentElement.clientHeight}function $M(t){this.addEventListener("load",t),this.addEventListener("error",t)}function ty(t,n,a,r,l,c,m,A,z){var K=n.nodeType===9?n:n.ownerDocument;try{var st=K.startViewTransition({update:function(){var Y=K.defaultView,rt=Y.navigation&&Y.navigation.transition,Ft=K.fonts.status;r();var Kt=[];if(Ft==="loaded"&&(jM(K),K.fonts.status==="loading"&&Kt.push(K.fonts.ready)),Ft=Kt.length,t!==null)for(var pe=t.suspenseyImages,Z=0,V=0;V<pe.length;V++){var tt=pe[V];if(!tt.complete){var gt=tt.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<Y.innerHeight&&gt.left<Y.innerWidth){if(Z+=P_(tt),Z>Hu){Kt.length=Ft;break}tt=new Promise($M.bind(tt)),Kt.push(tt)}}}if(0<Kt.length)return Y=Promise.race([Promise.all(Kt),new Promise(function(qt){return setTimeout(qt,500)})]).then(l,l),(rt?Promise.allSettled([rt.finished,Y]):Y).then(c,c);if(l(),rt)return rt.finished.then(c,c);c()},types:a});K.__reactViewTransition=st;var _t=[];return st.ready.then(function(){for(var Y=K.documentElement.getAnimations({subtree:!0}),rt=0;rt<Y.length;rt++){var Ft=Y[rt],Kt=Ft.effect,pe=Kt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){_t.push(Ft),Ft=Kt.getKeyframes();for(var Z=pe=void 0,V=!0,tt=0;tt<Ft.length;tt++){var gt=Ft[tt],qt=gt.width;if(pe===void 0)pe=qt;else if(pe!==qt){V=!1;break}if(qt=gt.height,Z===void 0)Z=qt;else if(Z!==qt){V=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}V&&pe!==void 0&&Z!==void 0&&(Kt.setKeyframes(Ft),V=getComputedStyle(Kt.target,Kt.pseudoElement),V.width!==pe||V.height!==Z)&&(V=Ft[0],V.width=pe,V.height=Z,V=Ft[Ft.length-1],V.width=pe,V.height=Z,Kt.setKeyframes(Ft))}}m()},function(Y){K.__reactViewTransition===st&&(K.__reactViewTransition=null);try{typeof Y=="object"&&Y!==null&&Y.name==="InvalidStateError"&&(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null),Y!==null&&z(Y)}finally{r(),l(),m()}}),st.finished.finally(function(){for(var Y=0;Y<_t.length;Y++)_t[Y].cancel();K.__reactViewTransition===st&&(K.__reactViewTransition=null),A()}),st}catch{return r(),l(),m(),null}}function Wr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Wr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:M({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Wr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[l])}return r},Wr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function m_(t){return{name:t,group:new Wr("group",t),imagePair:new Wr("image-pair",t),old:new Wr("old",t),new:new Wr("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var r=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(__(c,t,n,a)===-1){var m=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(z){m.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(l=m.removeEventListener.bind(m,t,n,a),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Bs(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:l}),g(this._fragmentFiber.child,!1,ey,t,A,r)}this._eventListeners=c}};function ey(t,n,a,r){return y(t).addEventListener(n,a,r),!1}ci.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=__(r,t,n,a),n!==-1)){var l=r[n];a=l.attachedListener;var c=l.cleanup;l=Bs(l.optionsOrUseCapture),g(this._fragmentFiber.child,!1,ny,t,a,l),r.splice(n,1),c!==null&&c()}};function ny(t,n,a,r){return y(t).removeEventListener(n,a,r),!1}function Bs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function g_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function __(t,n,a,r){if(t.length===0)return-1;r=g_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&g_(c.optionsOrUseCapture)===r)return l}return-1}ci.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];r.addEventListener(c.type,c.attachedListener,Bs(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],r.removeEventListener(c.type,c.attachedListener,Bs(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){g(this._fragmentFiber.child,!0,v_,t,void 0,void 0)};function v_(t,n){return t.tag===6?!1:(t=y(t),py(t,n))}ci.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,qd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!v_(n[a],t);a--);};function qd(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=y(t),t=el(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,iy,t,void 0,void 0))};function iy(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,ay,t,void 0,void 0)};function ay(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,ry,t,void 0,void 0);for(var a=n=0;a<zi.length;a++){var r=zi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):zi[n++]=r}zi.length=n}};function ry(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var zi=[],Yd=!1;function sy(t,n,a){zi.push({fragmentInstance:t,observer:n,instance:a}),Yd||(Yd=!0,my(function(){Yd=!1;var r=zi;zi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,oy,t,void 0,void 0),t};function oy(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,qd,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=r=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var c=E(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),A=l.compareDocumentPosition(t),z=m&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&l===t||z||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ly(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ly(t,n,a,r,l){var c=zt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=v(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=O(a,c,L),n===null?n=!1:(g(n,!0,I,c,a),c=x,x=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=O(r,c,L),n===null?n=!1:(g(n,!0,D,c,r),c=x,C=x=null,n=c!==null)),n):!1}function S_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,qd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),S_(t,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var l=n[r];l.tag===6?(l=y(l),S_(l,a)):y(l).scrollIntoView(t),r+=a?-1:1}};function uy(t,n){return t=y(t),x_(t,n),!1}function x_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function M_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.addEventListener(l.type,l.attachedListener,Bs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var m=0,A=0;A<zi.length;A++){var z=zi[A];(z.fragmentInstance!==n||z.observer!==c||z.instance!==t)&&(zi[m++]=z)}zi.length=m,c.observe(t)}),x_(t,n))}function cy(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.removeEventListener(l.type,l.attachedListener,Bs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?sy(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Zd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Zd(a),Ct(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function fy(t,n,a,r){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Rt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ti(t.nextSibling),t===null)break}return null}function dy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ti(t.nextSibling),t===null))return null;return t}function y_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ti(t.nextSibling),t===null))return null;return t}function Kd(t){return t.data==="$?"||t.data==="$~"}function Qd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function hy(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ti(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Jd=null;function E_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ti(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function T_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function py(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function my(t){c_(function(){c_(function(n){return t(n)})})}function b_(t,n,a){switch(n=el(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function A_(t,n,a){for(var r in a){var l=a[r];a.hasOwnProperty(r)&&l!=null&&Ve(t,n,r,null,kM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===qi&&(t.onclick=null),Ct(t)}function jd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ct(t)}var bi=new Map,R_=new Set;function nl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ba=Gt.d;Gt.d={f:gy,r:_y,D:vy,C:Sy,L:xy,m:My,X:Ey,S:yy,M:Ty};function gy(){var t=ba.f(),n=Nu();return t||n}function _y(t){var n=Yt(t);n!==null&&n.tag===5&&n.type==="form"?wg(n):ba.r(t)}var Hs=typeof document>"u"?null:document;function C_(t,n,a){var r=Hs;if(r&&typeof n=="string"&&n){var l=_i(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),R_.has(l)||(R_.add(l),t={rel:t,crossOrigin:a,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Pn(n,"link",t),Pt(n),r.head.appendChild(n)))}}function vy(t){ba.D(t),C_("dns-prefetch",t,null)}function Sy(t,n){ba.C(t,n),C_("preconnect",t,n)}function xy(t,n,a){ba.L(t,n,a);var r=Hs;if(r&&t&&n){var l='link[rel="preload"][as="'+_i(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+_i(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+_i(a.imageSizes)+'"]')):l+='[href="'+_i(t)+'"]';var c=l;switch(n){case"style":c=Gs(t);break;case"script":c=Vs(t)}if(!(bi.has(c)||(t=M({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),bi.set(c,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(il(c))||n==="script"&&r.querySelector(al(c))))){var m=r.createElement("link");Pn(m,"link",t),n==="style"&&(m[kt]=!0,m.onload=m.onerror=function(){_e(m)}),Pt(m),r.head.appendChild(m)}}}function My(t,n){ba.m(t,n);var a=Hs;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+_i(r)+'"][href="'+_i(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Vs(t)}if(!bi.has(c)&&(t=M({rel:"modulepreload",href:t},n),bi.set(c,t),a.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(c)))return}r=a.createElement("link"),Pn(r,"link",t),Pt(r),a.head.appendChild(r)}}}function yy(t,n,a){ba.S(t,n,a);var r=Hs;if(r&&t){var l=fe(r).hoistableStyles,c=Gs(t);n=n||"default";var m=l.get(c);if(!m){var A={loading:0,preload:null};if(m=r.querySelector(il(c)))A.loading=5;else{t=M({rel:"stylesheet",href:t,"data-precedence":n},a),(a=bi.get(c))&&$d(t,a);var z=m=r.createElement("link");Pt(z),Pn(z,"link",t),z._p=new Promise(function(K,st){z.onload=K,z.onerror=st}),z.addEventListener("load",function(){A.loading|=1}),z.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Fu(m,n,r)}m={type:"stylesheet",instance:m,count:1,state:A},l.set(c,m)}}}function Ey(t,n){ba.X(t,n);var a=Hs;if(a&&t){var r=fe(a).hoistableScripts,l=Vs(t),c=r.get(l);c||(c=a.querySelector(al(l)),c||(t=M({src:t,async:!0},n),(n=bi.get(l))&&th(t,n),c=a.createElement("script"),Pt(c),Pn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Ty(t,n){ba.M(t,n);var a=Hs;if(a&&t){var r=fe(a).hoistableScripts,l=Vs(t),c=r.get(l);c||(c=a.querySelector(al(l)),c||(t=M({src:t,async:!0,type:"module"},n),(n=bi.get(l))&&th(t,n),c=a.createElement("script"),Pt(c),Pn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function w_(t,n,a,r){var l=(l=fn.current)?nl(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Gs(a.href),n=fe(l).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Gs(a.href);var c=fe(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector(il(t)))?c._p||(m.instance=c,m.state.loading=5):(c=bi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},bi.set(t,c)),by(l,t,c,m.state))),n&&r===null)throw Error(s(528,""));return m}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Vs(a),n=fe(l).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Gs(t){return'href="'+_i(t)+'"'}function il(t){return'link[rel="stylesheet"]['+t+"]"}function D_(t){return M({},t,{"data-precedence":t.precedence,precedence:null})}function by(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[kt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[kt]=!0,n.onload=n.onerror=_e.bind(null,n),Pn(n,"link",a),Pt(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Vs(t){return'[src="'+_i(t)+'"]'}function al(t){return"script[async]"+t}function N_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+_i(a.href)+'"]');if(r)return n.instance=r,Pt(r),r;var l=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Pt(r),Pn(r,"style",l),Fu(r,a.precedence,t),n.instance=r;case"stylesheet":l=Gs(a.href);var c=t.querySelector(il(l));if(c)return n.state.loading|=4,n.instance=c,Pt(c),c;r=D_(a),(l=bi.get(l))&&$d(r,l),c=(t.ownerDocument||t).createElement("link"),Pt(c);var m=c;return m._p=new Promise(function(A,z){m.onload=A,m.onerror=z}),Pn(c,"link",r),n.state.loading|=4,Fu(c,a.precedence,t),n.instance=c;case"script":return c=Vs(a.src),(l=t.querySelector(al(c)))?(n.instance=l,Pt(l),l):(r=a,(l=bi.get(c))&&(r=M({},a),th(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Pt(l),Pn(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Fu(r,a.precedence,t));return n.instance}function Fu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,m=0;m<r.length;m++){var A=r[m];if(A.dataset.precedence===n)c=A;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function $d(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function th(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Bu=null;function U_(t,n,a){if(Bu===null){var r=new Map,l=Bu=new Map;l.set(a,r)}else l=Bu,r=l.get(a),r||(r=new Map,l.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Rt]||c[Sn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(n)||"";m=t+m;var A=r.get(m);A?A.push(c):r.set(m,[c])}}return r}function eh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Ay(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function L_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function O_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function P_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function I_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=P_(n),t.suspenseyImages.push(n)),t=wy.bind(t),n.decode().then(t,t))}function Ry(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Gs(r.href),c=n.querySelector(il(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=rl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Pt(c);return}c=n.ownerDocument||n,r=D_(r),(l=bi.get(l))&&$d(r,l),c=c.createElement("link"),Pt(c);var m=c;m._p=new Promise(function(A,z){m.onload=A,m.onerror=z}),Pn(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=rl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Hu=0;function Cy(t,n){return t.stylesheets&&t.count===0&&Vu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Vu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Hu===0&&(Hu=62500*qM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Vu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Hu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function z_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Vu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function rl(){this.count--,z_(this)}function wy(){this.imgCount--,z_(this)}var Gu=null;function Vu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gu=new Map,n.forEach(Dy,t),Gu=null,rl.call(t))}function Dy(t,n){if(!(n.state.loading&4)){var a=Gu.get(t);if(a)var r=a.get(null);else{a=new Map,Gu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(a.set(m.dataset.precedence,m),r=m)}r&&a.set(null,r)}l=n.instance,m=l.getAttribute("data-precedence"),c=a.get(m)||r,c===r&&a.set(null,l),a.set(m,l),this.count++,r=rl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Xs={$$typeof:it,Provider:null,Consumer:null,_currentValue:Se,_currentValue2:Se,_threadCount:0};function Ny(t,n,a,r,l,c,m,A,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=as(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=as(0),this.hiddenUpdates=as(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function F_(t,n,a,r,l,c,m,A,z,K,st,_t){return t=new Ny(t,n,a,m,z,K,st,_t,A),n=1,c===!0&&(n|=24),c=Kn(3,null,null,n),t.current=c,c.stateNode=t,n=gf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},xf(c),t}function B_(t){return t?(t=ms,t):ms}function H_(t,n,a,r,l,c){l=B_(l),r.context===null?r.context=l:r.pendingContext=l,r=Ya(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Za(t,r,n),a!==null&&($n(a,t,n),Io(a,t,n))}function G_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function nh(t,n){G_(t,n),(t=t.alternate)&&G_(t,n)}function V_(t){if(t.tag===13||t.tag===31){var n=Cr(t,67108864);n!==null&&$n(n,t,67108864),nh(t,67108864)}}function X_(t){if(t.tag===13||t.tag===31){var n=ui();n=So(n);var a=Cr(t,n);a!==null&&$n(a,t,n),nh(t,n)}}var ks=!0;function Uy(t,n,a,r){var l=Mt.T;Mt.T=null;var c=Gt.p;try{Gt.p=2,ih(t,n,a,r)}finally{Gt.p=c,Mt.T=l}}function Ly(t,n,a,r){var l=Mt.T;Mt.T=null;var c=Gt.p;try{Gt.p=8,ih(t,n,a,r)}finally{Gt.p=c,Mt.T=l}}function ih(t,n,a,r){if(ks){var l=ah(r);if(l===null)Fd(t,n,r,Xu,a),W_(t,r);else if(Py(l,t,n,a,r))r.stopPropagation();else if(W_(t,r),n&4&&-1<Oy.indexOf(t)){for(;l!==null;){var c=Yt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Di(c.pendingLanes);if(m!==0){var A=c;for(A.pendingLanes|=2,A.entangledLanes|=2;m;){var z=1<<31-Wt(m);A.entanglements[1]|=z,m&=~z}na(c),(Ue&6)===0&&(Cu=ft()+500,jo(0))}}break;case 31:case 13:A=Cr(c,2),A!==null&&$n(A,c,2),Nu(),nh(c,2)}if(c=ah(r),c===null&&Fd(t,n,r,Xu,a),c===l)break;l=c}l!==null&&r.stopPropagation()}else Fd(t,n,r,null,a)}}function ah(t){return t=Vc(t),rh(t)}var Xu=null;function rh(t){if(Xu=null,t=zt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Xu=t,null}function k_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(mt()){case Dt:return 2;case F:return 8;case pt:case ht:return 32;case Nt:return 268435456;default:return 32}default:return 32}}var sh=!1,sr=null,or=null,lr=null,sl=new Map,ol=new Map,ur=[],Oy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function W_(t,n){switch(t){case"focusin":case"focusout":sr=null;break;case"dragenter":case"dragleave":or=null;break;case"mouseover":case"mouseout":lr=null;break;case"pointerover":case"pointerout":sl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(t,n,a,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},n!==null&&(n=Yt(n),n!==null&&V_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function Py(t,n,a,r,l){switch(n){case"focusin":return sr=ll(sr,t,n,a,r,l),!0;case"dragenter":return or=ll(or,t,n,a,r,l),!0;case"mouseover":return lr=ll(lr,t,n,a,r,l),!0;case"pointerover":var c=l.pointerId;return sl.set(c,ll(sl.get(c)||null,t,n,a,r,l)),!0;case"gotpointercapture":return c=l.pointerId,ol.set(c,ll(ol.get(c)||null,t,n,a,r,l)),!0}return!1}function q_(t){var n=zt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,wl(t.priority,function(){X_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,wl(t.priority,function(){X_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ku(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ah(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Gc=r,a.target.dispatchEvent(r),Gc=null}else return n=Yt(a),n!==null&&V_(n),t.blockedOn=a,!1;n.shift()}return!0}function Y_(t,n,a){ku(t)&&a.delete(n)}function Iy(){sh=!1,sr!==null&&ku(sr)&&(sr=null),or!==null&&ku(or)&&(or=null),lr!==null&&ku(lr)&&(lr=null),sl.forEach(Y_),ol.forEach(Y_)}function Wu(t,n){t.blockedOn===n&&(t.blockedOn=null,sh||(sh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Iy)))}var qu=null;function Z_(t){qu!==t&&(qu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){qu===t&&(qu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(rh(r||a)===null)continue;break}var c=Yt(a);c!==null&&(t.splice(n,3),n-=3,Gf(c,{pending:!0,data:l,method:a.method,action:r},r,l))}}))}function Ws(t){function n(z){return Wu(z,t)}sr!==null&&Wu(sr,t),or!==null&&Wu(or,t),lr!==null&&Wu(lr,t),sl.forEach(n),ol.forEach(n);for(var a=0;a<ur.length;a++){var r=ur[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ur.length&&(a=ur[0],a.blockedOn===null);)q_(a),a.blockedOn===null&&ur.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var l=a[r],c=a[r+1],m=l[Dn]||null;if(typeof c=="function")m||Z_(a);else if(m){var A=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[Dn]||null)A=m.formAction;else if(rh(l)!==null)continue}else A=m.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),Z_(a)}}}function K_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function oh(t){this._internalRoot=t}Yu.prototype.render=oh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ui();H_(a,r,t,n,null,null)},Yu.prototype.unmount=oh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;H_(t.current,2,null,t,null,null),Nu(),n[R]=null}};function Yu(t){this._internalRoot=t}Yu.prototype.unstable_scheduleHydration=function(t){if(t){var n=xo();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ur.length&&n!==0&&n<ur[a].priority;a++);ur.splice(a,0,t),a===0&&q_(t)}};var Q_=e.version;if(Q_!=="19.3.1")throw Error(s(527,Q_,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?S(t):null,t=t===null?null:t.stateNode,t};var zy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zu.isDisabled&&Zu.supportsFiber)try{Qt=Zu.inject(zy),ee=Zu}catch{}}return cl.createRoot=function(t,n){if(!u(t))throw Error(s(299));var a=!1,r="",l=Bg,c=Hg,m=Gg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=F_(t,1,!1,null,null,a,r,null,l,c,m,K_),t[R]=n.current,zd(t),new oh(n)},cl.hydrateRoot=function(t,n,a){if(!u(t))throw Error(s(299));var r=!1,l="",c=Bg,m=Hg,A=Gg,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=F_(t,1,!0,n,a??null,r,l,z,c,m,A,K_),n.context=B_(null),a=n.current,r=ui(),r=So(r),l=Ya(r),l.callback=null,Za(a,l,r),a=r,n.current.lanes=a,za(n,a),na(n),t[R]=n.current,zd(t),new Yu(n)},cl.version="19.3.1",cl}var sv;function Yy(){if(sv)return ch.exports;sv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),ch.exports=qy(),ch.exports}var Zy=Yy();const Ky="./ice-CErEmqlY.webp",Qy="./night-DYVD6cJ8.webp",Jy="./orbit-zo5nBUk0.webp",jy="./wave-Cw-Nm9sD.webp",$y="./city-T0jUavAE.webp",tE="./ice-640-B9xjAYDl.webp",eE="./night-640-DgTIsHPe.webp",nE="./orbit-640-CLgjXjhL.webp",iE="./wave-640-cJHZD9lg.webp",aE="./city-640-CcDbTG0l.webp",rE="./panorama-city-DksjHuST.webp",sE="./panorama-ice-WLG6FF0h.webp",oE="./panorama-night-DPYW-z8v.webp",lE="./panorama-orbit-DhEadXgz.webp",uE="./panorama-wave-MwIooSO1.webp",gr=[{image:Qy,panorama:oE,smallImage:eE,haloOpacity:.06,id:"night",title:"تا آخر جاده",description:"ماشین رالی در جادهٔ بیابانی",englishTitle:"End of the Road",englishDescription:"Rally car on a desert road",designNote:{fa:"هدف این قاب انتقال حس سرعت بود. زاویهٔ مورب ماشین و خط جاده نگاه را به سمت جلوی ماشین می‌برند.",en:"The goal was to convey speed. The diagonal angle of the car and the line of the road draw the eye toward its nose."}},{image:Jy,panorama:lE,smallImage:nE,haloOpacity:.11,id:"orbit",title:"خارج از مدار",description:"فضانوردی کنار یک سیارهٔ بنفش",englishTitle:"Out of Orbit",englishDescription:"Astronaut beside a purple planet",designNote:{fa:"هدف این بود که تنهایی فضانورد در فضای وسیع حس شود. تفاوت اندازهٔ فضانورد و سیاره، مقیاس صحنه را نشان می‌دهد.",en:"The goal was to make the astronaut feel alone in a vast space. The difference in scale between the astronaut and the planet gives the scene its depth."}},{image:Ky,panorama:sE,smallImage:tE,haloOpacity:.07,id:"ice",title:"در مرز یخ",description:"کوهنوردی مقابل دیوارهٔ یخی",englishTitle:"At the Ice Line",englishDescription:"Climber facing a wall of ice"},{image:jy,panorama:uE,smallImage:iE,haloOpacity:.09,id:"wave",title:"دل موج",description:"موج‌سواری درون موج بلند اقیانوس",englishTitle:"Inside the Wave",englishDescription:"Surfer inside a breaking ocean wave"},{image:$y,panorama:rE,smallImage:aE,haloOpacity:.1,id:"city",title:"شهر بارانی",description:"فردی با چتر کهربایی در کوچه‌ای بارانی",englishTitle:"Rainy City",englishDescription:"Person with an amber umbrella in a rainy alley",designNote:{fa:"هدف این بود که آدمِ توی کوچه در یک نگاه پیدا شود. چتر کهربایی کنار رنگ‌های سرد خیابان، نگاه را به سمت سوژه می‌کشد.",en:"The goal was to make the person in the alley easy to spot. The amber umbrella draws the eye against the cool tones of the street."}}];const Dp="187",cE=0,ov=1,fE=2,Sc=1,dE=2,gl=3,Jr=0,ei=1,Ua=2,so=0,vl=1,lv=2,uv=3,cv=4,hE=5,ro=100,pE=101,mE=102,gE=103,_E=104,vE=200,SE=201,xE=202,ME=203,fS=204,dS=205,yE=206,EE=207,TE=208,bE=209,AE=210,RE=211,CE=212,wE=213,DE=214,Vh=0,Xh=1,kh=2,Ml=3,Wh=4,qh=5,Yh=6,Zh=7,hS=0,NE=1,UE=2,Oa=0,pS=1,mS=2,gS=3,_S=4,vS=5,SS=6,xS=7,MS=300,lo=301,yl=302,ph=303,mh=304,Kh=1e3,La=1001,Qh=1002,zn=1003,LE=1004,Ku=1005,ti=1006,gh=1007,Sr=1008,Ci=1009,yS=1010,ES=1011,El=1012,Np=1013,ua=1014,sa=1015,ca=1016,Up=1017,Lp=1018,uo=1020,TS=35902,bS=35899,AS=1021,RS=1022,oa=1023,Mr=1026,xr=1027,CS=1028,Op=1029,jr=1030,Pp=1031,Ip=1033,xc=33776,Mc=33777,yc=33778,Ec=33779,Jh=35840,jh=35841,$h=35842,tp=35843,ep=36196,np=37492,ip=37496,ap=37488,rp=37489,Ac=37490,sp=37491,op=37808,lp=37809,up=37810,cp=37811,fp=37812,dp=37813,hp=37814,pp=37815,mp=37816,gp=37817,_p=37818,vp=37819,Sp=37820,xp=37821,Mp=36492,yp=36494,Ep=36495,Tp=36283,bp=36284,Rc=36285,Ap=36286,OE=3200,fv=0,PE=1,vr="",hi="srgb",Cc="srgb-linear",wc="linear",Xe="srgb",_h=7680,IE=519,zE=512,FE=513,BE=514,wS=515,HE=516,GE=517,DS=518,NS=519,VE=35044,dv="300 es",Wi=2e3,Dc=2001;function XE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Tl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function kE(){const o=Tl("canvas");return o.style.display="block",o}const hv={};function pv(...o){const e="THREE."+o.shift();console.log(e,...o)}function US(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function oe(...o){o=US(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Le(...o){o=US(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function Tc(...o){const e=o.join(" ");e in hv||(hv[e]=!0,oe(...o))}function WE(o,e,i){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const qE={[Vh]:Vh,[kh]:Yh,[Wh]:Wh,[Ml]:qh,[Xh]:Xh,[Yh]:kh,[Zh]:Zh,[qh]:Ml};class es{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const u=s[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mv=1234567;const Sl=Math.PI/180,bl=180/Math.PI;function ho(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Hn[o&255]+Hn[o>>8&255]+Hn[o>>16&255]+Hn[o>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[i&63|128]+Hn[i>>8&255]+"-"+Hn[i>>16&255]+Hn[i>>24&255]+Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]).toLowerCase()}function Te(o,e,i){return Math.max(e,Math.min(i,o))}function zp(o,e){return(o%e+e)%e}function YE(o,e,i,s,u){return s+(o-e)*(u-s)/(i-e)}function ZE(o,e,i){return o!==e?(i-o)/(e-o):0}function xl(o,e,i){return(1-i)*o+i*e}function KE(o,e,i,s){return xl(o,e,1-Math.exp(-i*s))}function QE(o,e=1){return e-Math.abs(zp(o,e*2)-e)}function JE(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function jE(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function $E(o,e){return o+Math.floor(Math.random()*(e-o+1))}function tT(o,e){return o+Math.random()*(e-o)}function eT(o){return o*(.5-Math.random())}function nT(o){o!==void 0&&(mv=o);let e=mv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function iT(o){return o*Sl}function aT(o){return o*bl}function rT(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function sT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function LS(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function oT(o,e,i,s,u){const f=Math.cos,d=Math.sin,h=f(i/2),_=d(i/2),p=f((e+s)/2),S=d((e+s)/2),g=f((e-s)/2),v=d((e-s)/2),E=f((s-e)/2),T=d((s-e)/2);switch(u){case"XYX":o.set(h*S,_*g,_*v,h*p);break;case"YZY":o.set(_*v,h*S,_*g,h*p);break;case"ZXZ":o.set(_*g,_*v,h*S,h*p);break;case"XZX":o.set(h*S,_*T,_*E,h*p);break;case"YXY":o.set(_*E,h*S,_*T,h*p);break;case"ZYZ":o.set(_*T,_*E,h*S,h*p);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function Fp(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function OS(o,e){if(e.constructor===Float32Array)return o;const i=Fp(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function PS(o,e){if(e.constructor===Float32Array)return o;const i=Fp(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Fi={DEG2RAD:Sl,RAD2DEG:bl,generateUUID:ho,clamp:Te,euclideanModulo:zp,mapLinear:YE,inverseLerp:ZE,lerp:xl,damp:KE,pingpong:QE,smoothstep:JE,smootherstep:jE,randInt:$E,randFloat:tT,randFloatSpread:eT,seededRandom:nT,degToRad:iT,radToDeg:aT,isPowerOfTwo:rT,ceilPowerOfTwo:sT,floorPowerOfTwo:LS,setQuaternionFromProperEuler:oT,normalize:PS,denormalize:OS},Wp=class Wp{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6],this.y=u[1]*i+u[4]*s+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Te(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),u=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*u+e.x,this.y=f*u+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wp.prototype.isVector2=!0;let Oe=Wp;class po{constructor(e=0,i=0,s=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=u}static slerpFlat(e,i,s,u,f,d,h){let _=s[u+0],p=s[u+1],S=s[u+2],g=s[u+3],v=f[d+0],E=f[d+1],T=f[d+2],U=f[d+3];if(g!==U||_!==v||p!==E||S!==T){let y=_*v+p*E+S*T+g*U;y<0&&(v=-v,E=-E,T=-T,U=-U,y=-y);let x=1-h;if(y<.9995){const C=Math.acos(y),I=Math.sin(C);x=Math.sin(x*C)/I,h=Math.sin(h*C)/I,_=_*x+v*h,p=p*x+E*h,S=S*x+T*h,g=g*x+U*h}else{_=_*x+v*h,p=p*x+E*h,S=S*x+T*h,g=g*x+U*h;const C=1/Math.sqrt(_*_+p*p+S*S+g*g);_*=C,p*=C,S*=C,g*=C}}e[i]=_,e[i+1]=p,e[i+2]=S,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,u,f,d){const h=s[u],_=s[u+1],p=s[u+2],S=s[u+3],g=f[d],v=f[d+1],E=f[d+2],T=f[d+3];return e[i]=h*T+S*g+_*E-p*v,e[i+1]=_*T+S*v+p*g-h*E,e[i+2]=p*T+S*E+h*v-_*g,e[i+3]=S*T-h*g-_*v-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,u){return this._x=e,this._y=i,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,u=e._y,f=e._z,d=e._order,h=Math.cos,_=Math.sin,p=h(s/2),S=h(u/2),g=h(f/2),v=_(s/2),E=_(u/2),T=_(f/2);switch(d){case"XYZ":this._x=v*S*g+p*E*T,this._y=p*E*g-v*S*T,this._z=p*S*T+v*E*g,this._w=p*S*g-v*E*T;break;case"YXZ":this._x=v*S*g+p*E*T,this._y=p*E*g-v*S*T,this._z=p*S*T-v*E*g,this._w=p*S*g+v*E*T;break;case"ZXY":this._x=v*S*g-p*E*T,this._y=p*E*g+v*S*T,this._z=p*S*T+v*E*g,this._w=p*S*g-v*E*T;break;case"ZYX":this._x=v*S*g-p*E*T,this._y=p*E*g+v*S*T,this._z=p*S*T-v*E*g,this._w=p*S*g+v*E*T;break;case"YZX":this._x=v*S*g+p*E*T,this._y=p*E*g+v*S*T,this._z=p*S*T-v*E*g,this._w=p*S*g-v*E*T;break;case"XZY":this._x=v*S*g-p*E*T,this._y=p*E*g-v*S*T,this._z=p*S*T+v*E*g,this._w=p*S*g+v*E*T;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,u=Math.sin(s);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],u=i[4],f=i[8],d=i[1],h=i[5],_=i[9],p=i[2],S=i[6],g=i[10],v=s+h+g;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(S-_)*E,this._y=(f-p)*E,this._z=(d-u)*E}else if(s>h&&s>g){const E=2*Math.sqrt(1+s-h-g);this._w=(S-_)/E,this._x=.25*E,this._y=(u+d)/E,this._z=(f+p)/E}else if(h>g){const E=2*Math.sqrt(1+h-s-g);this._w=(f-p)/E,this._x=(u+d)/E,this._y=.25*E,this._z=(_+S)/E}else{const E=2*Math.sqrt(1+g-s-h);this._w=(d-u)/E,this._x=(f+p)/E,this._y=(_+S)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Te(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const u=Math.min(1,i/s);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,u=e._y,f=e._z,d=e._w,h=i._x,_=i._y,p=i._z,S=i._w;return this._x=s*S+d*h+u*p-f*_,this._y=u*S+d*_+f*h-s*p,this._z=f*S+d*p+s*_-u*h,this._w=d*S-s*h-u*_-f*p,this._onChangeCallback(),this}slerp(e,i){let s=e._x,u=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,u=-u,f=-f,d=-d,h=-h);let _=1-i;if(h<.9995){const p=Math.acos(h),S=Math.sin(p);_=Math.sin(_*p)/S,i=Math.sin(i*p)/S,this._x=this._x*_+s*i,this._y=this._y*_+u*i,this._z=this._z*_+f*i,this._w=this._w*_+d*i,this._onChangeCallback()}else this._x=this._x*_+s*i,this._y=this._y*_+u*i,this._z=this._z*_+f*i,this._w=this._w*_+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qp=class qp{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(gv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(gv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*u,this.y=f[1]*i+f[4]*s+f[7]*u,this.z=f[2]*i+f[5]*s+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,u=this.z,f=e.x,d=e.y,h=e.z,_=e.w,p=2*(d*u-h*s),S=2*(h*i-f*u),g=2*(f*s-d*i);return this.x=i+_*p+d*g-h*S,this.y=s+_*S+h*p-f*g,this.z=u+_*g+f*S-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*u,this.y=f[1]*i+f[5]*s+f[9]*u,this.z=f[2]*i+f[6]*s+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,u=e.y,f=e.z,d=i.x,h=i.y,_=i.z;return this.x=u*_-f*h,this.y=f*d-s*_,this.z=s*h-u*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return vh.copy(this).projectOnVector(e),this.sub(vh)}reflect(e){return this.sub(vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Te(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,u=this.z-e.z;return i*i+s*s+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const u=Math.sin(i)*e;return this.x=u*Math.sin(s),this.y=Math.cos(i)*e,this.z=u*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qp.prototype.isVector3=!0;let ct=qp;const vh=new ct,gv=new po,Yp=class Yp{constructor(e,i,s,u,f,d,h,_,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,d,h,_,p)}set(e,i,s,u,f,d,h,_,p){const S=this.elements;return S[0]=e,S[1]=u,S[2]=h,S[3]=i,S[4]=f,S[5]=_,S[6]=s,S[7]=d,S[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,d=s[0],h=s[3],_=s[6],p=s[1],S=s[4],g=s[7],v=s[2],E=s[5],T=s[8],U=u[0],y=u[3],x=u[6],C=u[1],I=u[4],D=u[7],L=u[2],O=u[5],M=u[8];return f[0]=d*U+h*C+_*L,f[3]=d*y+h*I+_*O,f[6]=d*x+h*D+_*M,f[1]=p*U+S*C+g*L,f[4]=p*y+S*I+g*O,f[7]=p*x+S*D+g*M,f[2]=v*U+E*C+T*L,f[5]=v*y+E*I+T*O,f[8]=v*x+E*D+T*M,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],_=e[6],p=e[7],S=e[8];return i*d*S-i*h*p-s*f*S+s*h*_+u*f*p-u*d*_}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],_=e[6],p=e[7],S=e[8],g=S*d-h*p,v=h*_-S*f,E=p*f-d*_,T=i*g+s*v+u*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const U=1/T;return e[0]=g*U,e[1]=(u*p-S*s)*U,e[2]=(h*s-u*d)*U,e[3]=v*U,e[4]=(S*i-u*_)*U,e[5]=(u*f-h*i)*U,e[6]=E*U,e[7]=(s*_-p*i)*U,e[8]=(d*i-s*f)*U,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,u,f,d,h){const _=Math.cos(f),p=Math.sin(f);return this.set(s*_,s*p,-s*(_*d+p*h)+d+e,-u*p,u*_,-u*(-p*d+_*h)+h+i,0,0,1),this}scale(e,i){return Tc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(e,i)),this}rotate(e){return Tc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-e)),this}translate(e,i){return Tc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<9;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yp.prototype.isMatrix3=!0;let ue=Yp;const Sh=new ue,_v=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vv=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lT(){const o={enabled:!0,workingColorSpace:Cc,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Xe&&(u.r=Pa(u.r),u.g=Pa(u.g),u.b=Pa(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Xe&&(u.r=oo(u.r),u.g=oo(u.g),u.b=oo(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===vr?wc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Cc]:{primaries:e,whitePoint:s,transfer:wc,toXYZ:_v,fromXYZ:vv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:s,transfer:Xe,toXYZ:_v,fromXYZ:vv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),o}const Ae=lT();function Pa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let qs;class uT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{qs===void 0&&(qs=Tl("canvas")),qs.width=e.width,qs.height=e.height;const u=qs.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),s=qs}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Tl("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const u=s.getImageData(0,0,e.width,e.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Pa(f[d]/255)*255;return s.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Pa(i[s]/255)*255):i[s]=Pa(i[s]);return{data:i,width:e.width,height:e.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cT=0;class Bp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cT++}),this.uuid=ho(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(xh(u[d].image)):f.push(xh(u[d]))}else f=xh(u);s.url=f}return i||(e.images[this.uuid]=s),s}}function xh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?uT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}let fT=0;const Mh=new ct;class Vn extends es{constructor(e=Vn.DEFAULT_IMAGE,i=Vn.DEFAULT_MAPPING,s=La,u=La,f=ti,d=Sr,h=oa,_=Ci,p=Vn.DEFAULT_ANISOTROPY,S=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fT++}),this.uuid=ho(),this.name="",this.source=new Bp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=_,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){oe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){oe(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==MS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kh:e.x=e.x-Math.floor(e.x);break;case La:e.x=e.x<0?0:1;break;case Qh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kh:e.y=e.y-Math.floor(e.y);break;case La:e.y=e.y<0?0:1;break;case Qh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=MS;Vn.DEFAULT_ANISOTROPY=1;const Zp=class Zp{constructor(e=0,i=0,s=0,u=1){this.x=e,this.y=i,this.z=s,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,u){return this.x=e,this.y=i,this.z=s,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*u+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,u,f;const _=e.elements,p=_[0],S=_[4],g=_[8],v=_[1],E=_[5],T=_[9],U=_[2],y=_[6],x=_[10];if(Math.abs(S-v)<.01&&Math.abs(g-U)<.01&&Math.abs(T-y)<.01){if(Math.abs(S+v)<.1&&Math.abs(g+U)<.1&&Math.abs(T+y)<.1&&Math.abs(p+E+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const I=(p+1)/2,D=(E+1)/2,L=(x+1)/2,O=(S+v)/4,M=(g+U)/4,w=(T+y)/4;return I>D&&I>L?I<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(I),u=O/s,f=M/s):D>L?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=O/u,f=w/u):L<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(L),s=M/f,u=w/f),this.set(s,u,f,i),this}let C=Math.sqrt((y-T)*(y-T)+(g-U)*(g-U)+(v-S)*(v-S));return Math.abs(C)<.001&&(C=1),this.x=(y-T)/C,this.y=(g-U)/C,this.z=(v-S)/C,this.w=Math.acos((p+E+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this.w=Te(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this.w=Te(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zp.prototype.isVector4=!0;let un=Zp;class dT extends es{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new un(0,0,e,i),this.scissorTest=!1,this.viewport=new un(0,0,e,i),this.textures=[];const u=s.count;for(let f=0;f<u;f++)this.textures[f]=new Vn({width:e,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=s,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new Bp(u)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class la extends dT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class IS extends Vn{constructor(e=null,i=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=zn,this.minFilter=zn,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hT extends Vn{constructor(e=null,i=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=zn,this.minFilter=zn,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Lc=class Lc{constructor(e,i,s,u,f,d,h,_,p,S,g,v,E,T,U,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,d,h,_,p,S,g,v,E,T,U,y)}set(e,i,s,u,f,d,h,_,p,S,g,v,E,T,U,y){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=u,x[1]=f,x[5]=d,x[9]=h,x[13]=_,x[2]=p,x[6]=S,x[10]=g,x[14]=v,x[3]=E,x[7]=T,x[11]=U,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lc().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,u=1/Ys.setFromMatrixColumn(e,0).length(),f=1/Ys.setFromMatrixColumn(e,1).length(),d=1/Ys.setFromMatrixColumn(e,2).length();return i[0]=s[0]*u,i[1]=s[1]*u,i[2]=s[2]*u,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,u=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),_=Math.cos(u),p=Math.sin(u),S=Math.cos(f),g=Math.sin(f);if(e.order==="XYZ"){const v=d*S,E=d*g,T=h*S,U=h*g;i[0]=_*S,i[4]=-_*g,i[8]=p,i[1]=E+T*p,i[5]=v-U*p,i[9]=-h*_,i[2]=U-v*p,i[6]=T+E*p,i[10]=d*_}else if(e.order==="YXZ"){const v=_*S,E=_*g,T=p*S,U=p*g;i[0]=v+U*h,i[4]=T*h-E,i[8]=d*p,i[1]=d*g,i[5]=d*S,i[9]=-h,i[2]=E*h-T,i[6]=U+v*h,i[10]=d*_}else if(e.order==="ZXY"){const v=_*S,E=_*g,T=p*S,U=p*g;i[0]=v-U*h,i[4]=-d*g,i[8]=T+E*h,i[1]=E+T*h,i[5]=d*S,i[9]=U-v*h,i[2]=-d*p,i[6]=h,i[10]=d*_}else if(e.order==="ZYX"){const v=d*S,E=d*g,T=h*S,U=h*g;i[0]=_*S,i[4]=T*p-E,i[8]=v*p+U,i[1]=_*g,i[5]=U*p+v,i[9]=E*p-T,i[2]=-p,i[6]=h*_,i[10]=d*_}else if(e.order==="YZX"){const v=d*_,E=d*p,T=h*_,U=h*p;i[0]=_*S,i[4]=U-v*g,i[8]=T*g+E,i[1]=g,i[5]=d*S,i[9]=-h*S,i[2]=-p*S,i[6]=E*g+T,i[10]=v-U*g}else if(e.order==="XZY"){const v=d*_,E=d*p,T=h*_,U=h*p;i[0]=_*S,i[4]=-g,i[8]=p*S,i[1]=v*g+U,i[5]=d*S,i[9]=E*g-T,i[2]=T*g-E,i[6]=h*S,i[10]=U*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pT,e,mT)}lookAt(e,i,s){const u=this.elements;return fi.subVectors(e,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),fr.crossVectors(s,fi),fr.lengthSq()===0&&(Math.abs(s.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),fr.crossVectors(s,fi)),fr.normalize(),Qu.crossVectors(fi,fr),u[0]=fr.x,u[4]=Qu.x,u[8]=fi.x,u[1]=fr.y,u[5]=Qu.y,u[9]=fi.y,u[2]=fr.z,u[6]=Qu.z,u[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,d=s[0],h=s[4],_=s[8],p=s[12],S=s[1],g=s[5],v=s[9],E=s[13],T=s[2],U=s[6],y=s[10],x=s[14],C=s[3],I=s[7],D=s[11],L=s[15],O=u[0],M=u[4],w=u[8],J=u[12],B=u[1],W=u[5],j=u[9],dt=u[13],X=u[2],it=u[6],k=u[10],H=u[14],ot=u[3],$=u[7],lt=u[11],xt=u[15];return f[0]=d*O+h*B+_*X+p*ot,f[4]=d*M+h*W+_*it+p*$,f[8]=d*w+h*j+_*k+p*lt,f[12]=d*J+h*dt+_*H+p*xt,f[1]=S*O+g*B+v*X+E*ot,f[5]=S*M+g*W+v*it+E*$,f[9]=S*w+g*j+v*k+E*lt,f[13]=S*J+g*dt+v*H+E*xt,f[2]=T*O+U*B+y*X+x*ot,f[6]=T*M+U*W+y*it+x*$,f[10]=T*w+U*j+y*k+x*lt,f[14]=T*J+U*dt+y*H+x*xt,f[3]=C*O+I*B+D*X+L*ot,f[7]=C*M+I*W+D*it+L*$,f[11]=C*w+I*j+D*k+L*lt,f[15]=C*J+I*dt+D*H+L*xt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],u=e[8],f=e[12],d=e[1],h=e[5],_=e[9],p=e[13],S=e[2],g=e[6],v=e[10],E=e[14],T=e[3],U=e[7],y=e[11],x=e[15],C=_*E-p*v,I=h*E-p*g,D=h*v-_*g,L=d*E-p*S,O=d*v-_*S,M=d*g-h*S;return i*(U*C-y*I+x*D)-s*(T*C-y*L+x*O)+u*(T*I-U*L+x*M)-f*(T*D-U*O+y*M)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],u=e[8],f=e[1],d=e[5],h=e[9],_=e[2],p=e[6],S=e[10];return i*(d*S-h*p)-s*(f*S-h*_)+u*(f*p-d*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],_=e[6],p=e[7],S=e[8],g=e[9],v=e[10],E=e[11],T=e[12],U=e[13],y=e[14],x=e[15],C=i*h-s*d,I=i*_-u*d,D=i*p-f*d,L=s*_-u*h,O=s*p-f*h,M=u*p-f*_,w=S*U-g*T,J=S*y-v*T,B=S*x-E*T,W=g*y-v*U,j=g*x-E*U,dt=v*x-E*y,X=C*dt-I*j+D*W+L*B-O*J+M*w;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const it=1/X;return e[0]=(h*dt-_*j+p*W)*it,e[1]=(u*j-s*dt-f*W)*it,e[2]=(U*M-y*O+x*L)*it,e[3]=(v*O-g*M-E*L)*it,e[4]=(_*B-d*dt-p*J)*it,e[5]=(i*dt-u*B+f*J)*it,e[6]=(y*D-T*M-x*I)*it,e[7]=(S*M-v*D+E*I)*it,e[8]=(d*j-h*B+p*w)*it,e[9]=(s*B-i*j-f*w)*it,e[10]=(T*O-U*D+x*C)*it,e[11]=(g*D-S*O-E*C)*it,e[12]=(h*J-d*W-_*w)*it,e[13]=(i*W-s*J+u*w)*it,e[14]=(U*I-T*L-y*C)*it,e[15]=(S*L-g*I+v*C)*it,this}scale(e){const i=this.elements,s=e.x,u=e.y,f=e.z;return i[0]*=s,i[4]*=u,i[8]*=f,i[1]*=s,i[5]*=u,i[9]*=f,i[2]*=s,i[6]*=u,i[10]*=f,i[3]*=s,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,u))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),u=Math.sin(i),f=1-s,d=e.x,h=e.y,_=e.z,p=f*d,S=f*h;return this.set(p*d+s,p*h-u*_,p*_+u*h,0,p*h+u*_,S*h+s,S*_-u*d,0,p*_-u*h,S*_+u*d,f*_*_+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,u,f,d){return this.set(1,s,f,0,e,1,d,0,i,u,1,0,0,0,0,1),this}compose(e,i,s){const u=this.elements,f=i._x,d=i._y,h=i._z,_=i._w,p=f+f,S=d+d,g=h+h,v=f*p,E=f*S,T=f*g,U=d*S,y=d*g,x=h*g,C=_*p,I=_*S,D=_*g,L=s.x,O=s.y,M=s.z;return u[0]=(1-(U+x))*L,u[1]=(E+D)*L,u[2]=(T-I)*L,u[3]=0,u[4]=(E-D)*O,u[5]=(1-(v+x))*O,u[6]=(y+C)*O,u[7]=0,u[8]=(T+I)*M,u[9]=(y-C)*M,u[10]=(1-(v+U))*M,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,s){const u=this.elements;e.x=u[12],e.y=u[13],e.z=u[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let d=Ys.set(u[0],u[1],u[2]).length();const h=Ys.set(u[4],u[5],u[6]).length(),_=Ys.set(u[8],u[9],u[10]).length();f<0&&(d=-d),Bi.copy(this);const p=1/d,S=1/h,g=1/_;return Bi.elements[0]*=p,Bi.elements[1]*=p,Bi.elements[2]*=p,Bi.elements[4]*=S,Bi.elements[5]*=S,Bi.elements[6]*=S,Bi.elements[8]*=g,Bi.elements[9]*=g,Bi.elements[10]*=g,i.setFromRotationMatrix(Bi),s.x=d,s.y=h,s.z=_,this}makePerspective(e,i,s,u,f,d,h=Wi,_=!1){const p=this.elements,S=2*f/(i-e),g=2*f/(s-u),v=(i+e)/(i-e),E=(s+u)/(s-u);let T,U;if(_)T=f/(d-f),U=d*f/(d-f);else if(h===Wi)T=-(d+f)/(d-f),U=-2*d*f/(d-f);else if(h===Dc)T=-d/(d-f),U=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=S,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=g,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=U,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,u,f,d,h=Wi,_=!1){const p=this.elements,S=2/(i-e),g=2/(s-u),v=-(i+e)/(i-e),E=-(s+u)/(s-u);let T,U;if(_)T=1/(d-f),U=d/(d-f);else if(h===Wi)T=-2/(d-f),U=-(d+f)/(d-f);else if(h===Dc)T=-1/(d-f),U=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=S,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=g,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=T,p[14]=U,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<16;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};Lc.prototype.isMatrix4=!0;let hn=Lc;const Ys=new ct,Bi=new hn,pT=new ct(0,0,0),mT=new ct(1,1,1),fr=new ct,Qu=new ct,fi=new ct,Sv=new hn,xv=new po;class $r{constructor(e=0,i=0,s=0,u=$r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,u=this._order){return this._x=e,this._y=i,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const u=e.elements,f=u[0],d=u[4],h=u[8],_=u[1],p=u[5],S=u[9],g=u[2],v=u[6],E=u[10];switch(i){case"XYZ":this._y=Math.asin(Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,E),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(_,p)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(Te(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,E),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(_,f));break;case"ZYX":this._y=Math.asin(-Te(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(_,f)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Te(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(-S,p),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-S,E),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Sv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return xv.setFromEuler(this),this.setFromQuaternion(xv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$r.DEFAULT_ORDER="XYZ";class zS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gT=0;const Mv=new ct,Zs=new po,Aa=new hn,Ju=new ct,fl=new ct,_T=new ct,vT=new po,yv=new ct(1,0,0),Ev=new ct(0,1,0),Tv=new ct(0,0,1),bv={type:"added"},ST={type:"removed"},Ks={type:"childadded",child:null},yh={type:"childremoved",child:null};class pi extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gT++}),this.uuid=ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pi.DEFAULT_UP.clone();const e=new ct,i=new $r,s=new po,u=new ct(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new hn},normalMatrix:{value:new ue}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=pi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zs.setFromAxisAngle(e,i),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,i){return Zs.setFromAxisAngle(e,i),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(yv,e)}rotateY(e){return this.rotateOnAxis(Ev,e)}rotateZ(e){return this.rotateOnAxis(Tv,e)}translateOnAxis(e,i){return Mv.copy(e).applyQuaternion(this.quaternion),this.position.add(Mv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(yv,e)}translateY(e){return this.translateOnAxis(Ev,e)}translateZ(e){return this.translateOnAxis(Tv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Aa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Ju.copy(e):Ju.set(e,i,s);const u=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Aa.lookAt(fl,Ju,this.up):Aa.lookAt(Ju,fl,this.up),this.quaternion.setFromRotationMatrix(Aa),u&&(Aa.extractRotation(u.matrixWorld),Zs.setFromRotationMatrix(Aa),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Le("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bv),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(ST),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Aa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Aa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Aa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bv),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,e,_T),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,vT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,u=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*u,f[13]+=s-f[1]*i-f[5]*s-f[9]*u,f[14]+=u-f[2]*i-f[6]*s-f[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const u=this.parent;if(e===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,_){return h[_.uuid]===void 0&&(h[_.uuid]=_.toJSON(e)),_.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const _=h.shapes;if(Array.isArray(_))for(let p=0,S=_.length;p<S;p++){const g=_[p];f(e.shapes,g)}else f(e.shapes,_)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let _=0,p=this.material.length;_<p;_++)h.push(f(e.materials,this.material[_]));u.material=h}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const _=this.animations[h];u.animations.push(f(e.animations,_))}}if(i){const h=d(e.geometries),_=d(e.materials),p=d(e.textures),S=d(e.images),g=d(e.shapes),v=d(e.skeletons),E=d(e.animations),T=d(e.nodes);h.length>0&&(s.geometries=h),_.length>0&&(s.materials=_),p.length>0&&(s.textures=p),S.length>0&&(s.images=S),g.length>0&&(s.shapes=g),v.length>0&&(s.skeletons=v),E.length>0&&(s.animations=E),T.length>0&&(s.nodes=T)}return s.object=u,s;function d(h){const _=[];for(const p in h){const S=h[p];delete S.metadata,_.push(S)}return _}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const u=e.children[s];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}pi.DEFAULT_UP=new ct(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ju extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xT={type:"move"};class Eh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ju,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ju,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ju,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let u=null,f=null,d=null;const h=this._targetRay,_=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const U of e.hand.values()){const y=i.getJointPose(U,s),x=this._getHandJoint(p,U);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const S=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],v=S.position.distanceTo(g.position),E=.02,T=.005;p.inputState.pinching&&v>E+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&v<=E-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else _!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,f.linearVelocity?(_.hasLinearVelocity=!0,_.linearVelocity.copy(f.linearVelocity)):_.hasLinearVelocity=!1,f.angularVelocity?(_.hasAngularVelocity=!0,_.angularVelocity.copy(f.angularVelocity)):_.hasAngularVelocity=!1,_.eventsEnabled&&_.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(u=i.getPose(e.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(xT)))}return h!==null&&(h.visible=u!==null),_!==null&&(_.visible=f!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new ju;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const FS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},$u={h:0,s:0,l:0};function Th(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ze{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ae.colorSpaceToWorking(this,i),this}setRGB(e,i,s,u=Ae.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ae.colorSpaceToWorking(this,u),this}setHSL(e,i,s,u=Ae.workingColorSpace){if(e=zp(e,1),i=Te(i,0,1),s=Te(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Th(d,f,e+1/3),this.g=Th(d,f,e),this.b=Th(d,f,e-1/3)}return Ae.colorSpaceToWorking(this,u),this}setStyle(e,i=hi){function s(f){f!==void 0&&parseFloat(f)<1&&oe("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:oe("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=hi){const s=FS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return Ae.workingToColorSpace(Gn.copy(this),e),Math.round(Te(Gn.r*255,0,255))*65536+Math.round(Te(Gn.g*255,0,255))*256+Math.round(Te(Gn.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ae.workingColorSpace){Ae.workingToColorSpace(Gn.copy(this),i);const s=Gn.r,u=Gn.g,f=Gn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let _,p;const S=(h+d)/2;if(h===d)_=0,p=0;else{const g=d-h;switch(p=S<=.5?g/(d+h):g/(2-d-h),d){case s:_=(u-f)/g+(u<f?6:0);break;case u:_=(f-s)/g+2;break;case f:_=(s-u)/g+4;break}_/=6}return e.h=_,e.s=p,e.l=S,e}getRGB(e,i=Ae.workingColorSpace){return Ae.workingToColorSpace(Gn.copy(this),i),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=hi){Ae.workingToColorSpace(Gn.copy(this),e);const i=Gn.r,s=Gn.g,u=Gn.b;return e!==hi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(e,i,s){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+i,dr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(dr),e.getHSL($u);const s=xl(dr.h,$u.h,i),u=xl(dr.s,$u.s,i),f=xl(dr.l,$u.l,i);return this.setHSL(s,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*u,this.g=f[1]*i+f[4]*s+f[7]*u,this.b=f[2]*i+f[5]*s+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new ze;ze.NAMES=FS;class MT extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $r,this.environmentIntensity=1,this.environmentRotation=new $r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Hi=new ct,Ra=new ct,bh=new ct,Ca=new ct,Qs=new ct,Js=new ct,Av=new ct,Ah=new ct,Rh=new ct,Ch=new ct,wh=new un,Dh=new un,Nh=new un;class ki{constructor(e=new ct,i=new ct,s=new ct){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,u){u.subVectors(s,i),Hi.subVectors(e,i),u.cross(Hi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,s,u,f){Hi.subVectors(u,i),Ra.subVectors(s,i),bh.subVectors(e,i);const d=Hi.dot(Hi),h=Hi.dot(Ra),_=Hi.dot(bh),p=Ra.dot(Ra),S=Ra.dot(bh),g=d*p-h*h;if(g===0)return f.set(0,0,0),null;const v=1/g,E=(p*_-h*S)*v,T=(d*S-h*_)*v;return f.set(1-E-T,T,E)}static containsPoint(e,i,s,u){return this.getBarycoord(e,i,s,u,Ca)===null?!1:Ca.x>=0&&Ca.y>=0&&Ca.x+Ca.y<=1}static getInterpolation(e,i,s,u,f,d,h,_){return this.getBarycoord(e,i,s,u,Ca)===null?(_.x=0,_.y=0,"z"in _&&(_.z=0),"w"in _&&(_.w=0),null):(_.setScalar(0),_.addScaledVector(f,Ca.x),_.addScaledVector(d,Ca.y),_.addScaledVector(h,Ca.z),_)}static getInterpolatedAttribute(e,i,s,u,f,d){return wh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),wh.fromBufferAttribute(e,i),Dh.fromBufferAttribute(e,s),Nh.fromBufferAttribute(e,u),d.setScalar(0),d.addScaledVector(wh,f.x),d.addScaledVector(Dh,f.y),d.addScaledVector(Nh,f.z),d}static isFrontFacing(e,i,s,u){return Hi.subVectors(s,i),Ra.subVectors(e,i),Hi.cross(Ra).dot(u)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,u){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,s,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Ra.subVectors(this.a,this.b),Hi.cross(Ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ki.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ki.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,u,f){return ki.getInterpolation(e,this.a,this.b,this.c,i,s,u,f)}containsPoint(e){return ki.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ki.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,u=this.b,f=this.c;let d,h;Qs.subVectors(u,s),Js.subVectors(f,s),Ah.subVectors(e,s);const _=Qs.dot(Ah),p=Js.dot(Ah);if(_<=0&&p<=0)return i.copy(s);Rh.subVectors(e,u);const S=Qs.dot(Rh),g=Js.dot(Rh);if(S>=0&&g<=S)return i.copy(u);const v=_*g-S*p;if(v<=0&&_>=0&&S<=0&&_-S>0)return d=_/(_-S),i.copy(s).addScaledVector(Qs,d);Ch.subVectors(e,f);const E=Qs.dot(Ch),T=Js.dot(Ch);if(T>=0&&E<=T)return i.copy(f);const U=E*p-_*T;if(U<=0&&p>=0&&T<=0)return h=p/(p-T),i.copy(s).addScaledVector(Js,h);const y=S*T-E*g;if(y<=0&&g-S>=0&&E-T>=0)return Av.subVectors(f,u),h=(g-S)/(g-S+(E-T)),i.copy(u).addScaledVector(Av,h);const x=1/(y+U+v);return d=U*x,h=v*x,i.copy(s).addScaledVector(Qs,d).addScaledVector(Js,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Al{constructor(e=new ct(1/0,1/0,1/0),i=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Gi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Gi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Gi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Gi):Gi.fromBufferAttribute(f,d),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),tc.copy(s.boundingBox)),tc.applyMatrix4(e.matrixWorld),this.union(tc)}const u=e.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dl),ec.subVectors(this.max,dl),js.subVectors(e.a,dl),$s.subVectors(e.b,dl),to.subVectors(e.c,dl),hr.subVectors($s,js),pr.subVectors(to,$s),qr.subVectors(js,to);let i=[0,-hr.z,hr.y,0,-pr.z,pr.y,0,-qr.z,qr.y,hr.z,0,-hr.x,pr.z,0,-pr.x,qr.z,0,-qr.x,-hr.y,hr.x,0,-pr.y,pr.x,0,-qr.y,qr.x,0];return!Uh(i,js,$s,to,ec)||(i=[1,0,0,0,1,0,0,0,1],!Uh(i,js,$s,to,ec))?!1:(nc.crossVectors(hr,pr),i=[nc.x,nc.y,nc.z],Uh(i,js,$s,to,ec))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wa=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Gi=new ct,tc=new Al,js=new ct,$s=new ct,to=new ct,hr=new ct,pr=new ct,qr=new ct,dl=new ct,ec=new ct,nc=new ct,Yr=new ct;function Uh(o,e,i,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Yr.fromArray(o,f);const h=u.x*Math.abs(Yr.x)+u.y*Math.abs(Yr.y)+u.z*Math.abs(Yr.z),_=e.dot(Yr),p=i.dot(Yr),S=s.dot(Yr);if(Math.max(-Math.max(_,p,S),Math.min(_,p,S))>h)return!1}return!0}const vn=new ct,ic=new Oe;let yT=0;class Qr extends es{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=VE,this.updateRanges=[],this.gpuType=sa,this.version=0,this._normalizationScale=e!==void 0?Fp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[s+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ic.fromBufferAttribute(this,i),ic.applyMatrix3(e),this.setXY(i,ic.x,ic.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix3(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix4(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyNormalMatrix(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.transformDirection(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this}setXYZW(e,i,s,u,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),u=this._normalize(u),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):OS(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):PS(e,this.array)}}class BS extends Qr{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class HS extends Qr{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class wi extends Qr{constructor(e,i,s){super(new Float32Array(e),i,s)}}const ET=new Al,hl=new ct,Lh=new ct;class Hp{constructor(e=new ct,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):ET.setFromPoints(e).getCenter(s);let u=0;for(let f=0,d=e.length;f<d;f++)u=Math.max(u,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);const i=hl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),u=(s-this.radius)*.5;this.center.addScaledVector(hl,u/s),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(Lh)),this.expandByPoint(hl.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let TT=0;const Ai=new hn,Oh=new pi,eo=new ct,di=new Al,pl=new Al,Rn=new ct;class Er extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TT++}),this.uuid=ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(XE(e)?HS:BS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ue().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,i,s){return Ai.makeTranslation(e,i,s),this.applyMatrix4(Ai),this}scale(e,i,s){return Ai.makeScale(e,i,s),this.applyMatrix4(Ai),this}lookAt(e){return Oh.lookAt(e),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let u=0,f=e.length;u<f;u++){const d=e[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new wi(s,3))}else{const s=Math.min(e.length,i.count);for(let u=0;u<s;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Al);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,u=i.length;s<u;s++){const f=i[s];di.setFromBufferAttribute(f),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(e){const s=this.boundingSphere.center;if(di.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];pl.setFromBufferAttribute(h),this.morphTargetsRelative?(Rn.addVectors(di.min,pl.min),di.expandByPoint(Rn),Rn.addVectors(di.max,pl.max),di.expandByPoint(Rn)):(di.expandByPoint(pl.min),di.expandByPoint(pl.max))}di.getCenter(s);let u=0;for(let f=0,d=e.count;f<d;f++)Rn.fromBufferAttribute(e,f),u=Math.max(u,s.distanceToSquared(Rn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],_=this.morphTargetsRelative;for(let p=0,S=h.count;p<S;p++)Rn.fromBufferAttribute(h,p),_&&(eo.fromBufferAttribute(e,p),Rn.add(eo)),u=Math.max(u,s.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,u=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new Qr(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],_=[],p=new Uint8Array(s.count);for(let J=0;J<s.count;J++)h[J]=new ct,_[J]=new ct;const S=new ct,g=new ct,v=new ct,E=new Oe,T=new Oe,U=new Oe,y=new ct,x=new ct;function C(J,B,W){p[J]=p[B]=p[W]=1,S.fromBufferAttribute(s,J),g.fromBufferAttribute(s,B),v.fromBufferAttribute(s,W),E.fromBufferAttribute(f,J),T.fromBufferAttribute(f,B),U.fromBufferAttribute(f,W),g.sub(S),v.sub(S),T.sub(E),U.sub(E);const j=1/(T.x*U.y-U.x*T.y);isFinite(j)&&(y.copy(g).multiplyScalar(U.y).addScaledVector(v,-T.y).multiplyScalar(j),x.copy(v).multiplyScalar(T.x).addScaledVector(g,-U.x).multiplyScalar(j),h[J].add(y),h[B].add(y),h[W].add(y),_[J].add(x),_[B].add(x),_[W].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let J=0,B=I.length;J<B;++J){const W=I[J],j=W.start,dt=W.count;for(let X=j,it=j+dt;X<it;X+=3)C(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const D=new ct,L=new ct,O=new ct,M=new ct;function w(J){O.fromBufferAttribute(u,J),M.copy(O);const B=h[J];D.copy(B),D.sub(O.multiplyScalar(O.dot(B))).normalize(),L.crossVectors(M,B);const j=L.dot(_[J])<0?-1:1;d.setXYZW(J,D.x,D.y,D.z,j)}for(let J=0,B=s.count;J<B;++J)p[J]&&w(J);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Qr(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,E=s.count;v<E;v++)s.setXYZ(v,0,0,0);const u=new ct,f=new ct,d=new ct,h=new ct,_=new ct,p=new ct,S=new ct,g=new ct;if(e)for(let v=0,E=e.count;v<E;v+=3){const T=e.getX(v+0),U=e.getX(v+1),y=e.getX(v+2);u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,U),d.fromBufferAttribute(i,y),S.subVectors(d,f),g.subVectors(u,f),S.cross(g),h.fromBufferAttribute(s,T),_.fromBufferAttribute(s,U),p.fromBufferAttribute(s,y),h.add(S),_.add(S),p.add(S),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(U,_.x,_.y,_.z),s.setXYZ(y,p.x,p.y,p.z)}else for(let v=0,E=i.count;v<E;v+=3)u.fromBufferAttribute(i,v+0),f.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),S.subVectors(d,f),g.subVectors(u,f),S.cross(g),s.setXYZ(v+0,S.x,S.y,S.z),s.setXYZ(v+1,S.x,S.y,S.z),s.setXYZ(v+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Rn.fromBufferAttribute(e,i),Rn.normalize(),e.setXYZ(i,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(h,_){const p=h.array,S=h.itemSize,g=h.normalized,v=new p.constructor(_.length*S);let E=0,T=0;for(let U=0,y=_.length;U<y;U++){h.isInterleavedBufferAttribute?E=_[U]*h.data.stride+h.offset:E=_[U]*S;for(let x=0;x<S;x++)v[T++]=p[E++]}return new Qr(v,S,g)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Er,s=this.index.array,u=this.attributes;for(const h in u){const _=u[h],p=e(_,s);i.setAttribute(h,p)}const f=this.morphAttributes;for(const h in f){const _=[],p=f[h];for(let S=0,g=p.length;S<g;S++){const v=p[S],E=e(v,s);_.push(E)}i.morphAttributes[h]=_}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,_=d.length;h<_;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const _=this.parameters;for(const p in _)_[p]!==void 0&&(e[p]=_[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const _ in s){const p=s[_];e.data.attributes[_]=p.toJSON(e.data)}const u={};let f=!1;for(const _ in this.morphAttributes){const p=this.morphAttributes[_],S=[];for(let g=0,v=p.length;g<v;g++){const E=p[g];S.push(E.toJSON(e.data))}S.length>0&&(u[_]=S,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const u=e.attributes;for(const p in u){const S=u[p];this.setAttribute(p,S.clone(i))}const f=e.morphAttributes;for(const p in f){const S=[],g=f[p];for(let v=0,E=g.length;v<E;v++)S.push(g[v].clone(i));this.morphAttributes[p]=S}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,S=d.length;p<S;p++){const g=d[p];this.addGroup(g.start,g.count,g.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const _=e.boundingSphere;return _!==null&&(this.boundingSphere=_.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ph=new ct,bT=new ct,AT=new ue;class _r{constructor(e=new ct(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,u){return this.normal.set(e,i,s),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const u=Ph.subVectors(s,i).cross(bT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const u=e.delta(Ph),f=this.normal.dot(u);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/f;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(u,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||AT.getNormalMatrix(e),u=this.coplanarPoint(Ph).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let RT=0;class Oc extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=ho(),this.name="",this.type="Material",this.blending=vl,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fS,this.blendDst=dS,this.blendEquation=ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ml,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=IE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_h,this.stencilZFail=_h,this.stencilZPass=_h,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){oe(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){oe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector2&&s&&s.isVector2||u&&u.isEuler&&s&&s.isEuler||u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const _=f[h];delete _.metadata,d.push(_)}return d}if(i){const f=u(e.textures),d=u(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new _r().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Oe().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const u=i.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Da=new ct,Ih=new ct,ac=new ct,rc=new ct;class CT{constructor(e=new ct,i=new ct(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Da)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Da.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Da.copy(this.origin).addScaledVector(this.direction,i),Da.distanceToSquared(e))}distanceSqToSegment(e,i,s,u){Ih.copy(e).add(i).multiplyScalar(.5),ac.copy(i).sub(e).normalize(),rc.copy(this.origin).sub(Ih);const f=e.distanceTo(i)*.5,d=-this.direction.dot(ac),h=rc.dot(this.direction),_=-rc.dot(ac),p=rc.lengthSq(),S=Math.abs(1-d*d);let g,v,E,T;if(S>0)if(g=d*_-h,v=d*h-_,T=f*S,g>=0)if(v>=-T)if(v<=T){const U=1/S;g*=U,v*=U,E=g*(g+d*v+2*h)+v*(d*g+v+2*_)+p}else v=f,g=Math.max(0,-(d*v+h)),E=-g*g+v*(v+2*_)+p;else v=-f,g=Math.max(0,-(d*v+h)),E=-g*g+v*(v+2*_)+p;else v<=-T?(g=Math.max(0,-(-d*f+h)),v=g>0?-f:Math.min(Math.max(-f,-_),f),E=-g*g+v*(v+2*_)+p):v<=T?(g=0,v=Math.min(Math.max(-f,-_),f),E=v*(v+2*_)+p):(g=Math.max(0,-(d*f+h)),v=g>0?f:Math.min(Math.max(-f,-_),f),E=-g*g+v*(v+2*_)+p);else v=d>0?-f:f,g=Math.max(0,-(d*v+h)),E=-g*g+v*(v+2*_)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,g),u&&u.copy(Ih).addScaledVector(ac,v),E}intersectSphere(e,i){if(e.radius<0)return null;Da.subVectors(e.center,this.origin);const s=Da.dot(this.direction),u=Da.dot(Da)-s*s,f=e.radius*e.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,_=s+d;return _<0?null:h<0?this.at(_,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,u,f,d,h,_;const p=1/this.direction.x,S=1/this.direction.y,g=1/this.direction.z,v=this.origin;return p>=0?(s=(e.min.x-v.x)*p,u=(e.max.x-v.x)*p):(s=(e.max.x-v.x)*p,u=(e.min.x-v.x)*p),S>=0?(f=(e.min.y-v.y)*S,d=(e.max.y-v.y)*S):(f=(e.max.y-v.y)*S,d=(e.min.y-v.y)*S),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),g>=0?(h=(e.min.z-v.z)*g,_=(e.max.z-v.z)*g):(h=(e.max.z-v.z)*g,_=(e.min.z-v.z)*g),s>_||h>u)||((h>s||s!==s)&&(s=h),(_<u||u!==u)&&(u=_),u<0)?null:this.at(s>=0?s:u,i)}intersectsBox(e){return this.intersectBox(e,Da)!==null}intersectTriangle(e,i,s,u,f){const d=this.origin,h=this.direction,_=h.x,p=h.y,S=h.z,g=e.x-d.x,v=e.y-d.y,E=e.z-d.z,T=i.x-d.x,U=i.y-d.y,y=i.z-d.z,x=s.x-d.x,C=s.y-d.y,I=s.z-d.z,D=Math.abs(_),L=Math.abs(p),O=Math.abs(S);let M,w,J,B,W,j,dt,X,it,k,H,ot;if(D>=L&&D>=O?(J=_,j=g,it=T,ot=x,_>=0?(M=p,w=S,B=v,W=E,dt=U,X=y,k=C,H=I):(M=S,w=p,B=E,W=v,dt=y,X=U,k=I,H=C)):L>=O?(J=p,j=v,it=U,ot=C,p>=0?(M=S,w=_,B=E,W=g,dt=y,X=T,k=I,H=x):(M=_,w=S,B=g,W=E,dt=T,X=y,k=x,H=I)):(J=S,j=E,it=y,ot=I,S>=0?(M=_,w=p,B=g,W=v,dt=T,X=U,k=x,H=C):(M=p,w=_,B=v,W=g,dt=U,X=T,k=C,H=x)),J===0)return null;const $=M/J,lt=w/J,xt=1/J,Vt=B-$*j,$t=W-lt*j,N=dt-$*it,Q=X-lt*it,vt=k-$*ot,yt=H-lt*ot,Et=vt*Q-yt*N,Bt=Vt*yt-$t*vt,te=N*$t-Q*Vt;if(u){if(Et<0||Bt<0||te<0)return null}else if((Et<0||Bt<0||te<0)&&(Et>0||Bt>0||te>0))return null;const Mt=Et+Bt+te;if(Mt===0)return null;const Gt=xt*(Et*j+Bt*it+te*ot);return(Mt>0?Gt<0:Gt>0)?null:this.at(Gt/Mt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class GS extends Oc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.combine=hS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rv=new hn,Zr=new CT,sc=new Hp,Cv=new ct,oc=new ct,lc=new ct,uc=new ct,zh=new ct,cc=new ct,wv=new ct,fc=new ct;class yr extends pi{constructor(e=new Er,i=new GS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(u,e);const h=this.morphTargetInfluences;if(f&&h){cc.set(0,0,0);for(let _=0,p=f.length;_<p;_++){const S=h[_],g=f[_];S!==0&&(zh.fromBufferAttribute(g,e),d?cc.addScaledVector(zh,S):cc.addScaledVector(zh.sub(i),S))}i.add(cc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),sc.copy(s.boundingSphere),sc.applyMatrix4(f),Zr.copy(e.ray).recast(e.near),!(sc.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(sc,Cv)===null||Zr.origin.distanceToSquared(Cv)>(e.far-e.near)**2))&&(Rv.copy(f).invert(),Zr.copy(e.ray).applyMatrix4(Rv),!(s.boundingBox!==null&&Zr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Zr)))}_computeIntersections(e,i,s){let u;const f=this.geometry,d=this.material,h=f.index,_=f.attributes.position,p=f.attributes.uv,S=f.attributes.uv1,g=f.attributes.normal,v=f.groups,E=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,U=v.length;T<U;T++){const y=v[T],x=d[y.materialIndex],C=Math.max(y.start,E.start),I=Math.min(h.count,Math.min(y.start+y.count,E.start+E.count));for(let D=C,L=I;D<L;D+=3){const O=h.getX(D),M=h.getX(D+1),w=h.getX(D+2);u=dc(this,x,e,s,p,S,g,O,M,w),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const T=Math.max(0,E.start),U=Math.min(h.count,E.start+E.count);for(let y=T,x=U;y<x;y+=3){const C=h.getX(y),I=h.getX(y+1),D=h.getX(y+2);u=dc(this,d,e,s,p,S,g,C,I,D),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}else if(_!==void 0)if(Array.isArray(d))for(let T=0,U=v.length;T<U;T++){const y=v[T],x=d[y.materialIndex],C=Math.max(y.start,E.start),I=Math.min(_.count,Math.min(y.start+y.count,E.start+E.count));for(let D=C,L=I;D<L;D+=3){const O=D,M=D+1,w=D+2;u=dc(this,x,e,s,p,S,g,O,M,w),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const T=Math.max(0,E.start),U=Math.min(_.count,E.start+E.count);for(let y=T,x=U;y<x;y+=3){const C=y,I=y+1,D=y+2;u=dc(this,d,e,s,p,S,g,C,I,D),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}}}function wT(o,e,i,s,u,f,d,h){let _;if(e.side===ei?_=s.intersectTriangle(d,f,u,!0,h):_=s.intersectTriangle(u,f,d,e.side===Jr,h),_===null)return null;fc.copy(h),fc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(fc);return p<i.near||p>i.far?null:{distance:p,point:fc.clone(),object:o}}function dc(o,e,i,s,u,f,d,h,_,p){o.getVertexPosition(h,oc),o.getVertexPosition(_,lc),o.getVertexPosition(p,uc);const S=wT(o,e,i,s,oc,lc,uc,wv);if(S){const g=new ct;ki.getBarycoord(wv,oc,lc,uc,g),u&&(S.uv=ki.getInterpolatedAttribute(u,h,_,p,g,new Oe)),f&&(S.uv1=ki.getInterpolatedAttribute(f,h,_,p,g,new Oe)),d&&(S.normal=ki.getInterpolatedAttribute(d,h,_,p,g,new ct),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const v={a:h,b:_,c:p,normal:new ct,materialIndex:0};ki.getNormal(oc,lc,uc,v.normal),S.face=v,S.barycoord=g}return S}class DT extends Vn{constructor(e=null,i=1,s=1,u,f,d,h,_,p=zn,S=zn,g,v){super(null,d,h,_,p,S,u,f,g,v),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Kr=new Hp,NT=new Oe(.5,.5),hc=new ct;class Nc{constructor(e=new _r,i=new _r,s=new _r,u=new _r,f=new _r,d=new _r){this.planes=[e,i,s,u,f,d]}set(e,i,s,u,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Wi,s=!1){const u=this.planes,f=e.elements,d=f[0],h=f[1],_=f[2],p=f[3],S=f[4],g=f[5],v=f[6],E=f[7],T=f[8],U=f[9],y=f[10],x=f[11],C=f[12],I=f[13],D=f[14],L=f[15];if(u[0].setComponents(p-d,E-S,x-T,L-C).normalize(),u[1].setComponents(p+d,E+S,x+T,L+C).normalize(),u[2].setComponents(p+h,E+g,x+U,L+I).normalize(),u[3].setComponents(p-h,E-g,x-U,L-I).normalize(),s)u[4].setComponents(_,v,y,D).normalize(),u[5].setComponents(p-_,E-v,x-y,L-D).normalize();else if(u[4].setComponents(p-_,E-v,x-y,L-D).normalize(),i===Wi)u[5].setComponents(p+_,E+v,x+y,L+D).normalize();else if(i===Dc)u[5].setComponents(_,v,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){Kr.center.set(0,0,0);const i=NT.distanceTo(e.center);return Kr.radius=.7071067811865476+i,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){const i=this.planes,s=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const u=i[s];if(hc.x=u.normal.x>0?e.max.x:e.min.x,hc.y=u.normal.y>0?e.max.y:e.min.y,hc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Dv=new hn;class Gp{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let u=0;u<i.length;u++){const f=i[u];Dv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[u]===void 0&&(s[u]=new Nc),s[u].setFromProjectionMatrix(Dv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let u=0;u<e._count;u++)i[u]===void 0&&(i[u]=new Nc),i[u].copy(s[u]);return this._count=e._count,this}clone(){return new Gp().copy(this)}}class VS extends Vn{constructor(e=[],i=lo,s,u,f,d,h,_,p,S){super(e,i,s,u,f,d,h,_,p,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class co extends Vn{constructor(e,i,s=ua,u,f,d,h=zn,_=zn,p,S=Mr,g=1){if(S!==Mr&&S!==xr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:g};super(v,u,f,d,h,_,S,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class XS extends co{constructor(e,i=ua,s=lo,u,f,d=zn,h=zn,_,p=Mr){const S={width:e,height:e,depth:1},g=[S,S,S,S,S,S];super(e,e,i,s,u,f,d,h,_,p),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class kS extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Rl extends Er{constructor(e=1,i=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const _=[],p=[],S=[],g=[];let v=0,E=0;T("z","y","x",-1,-1,s,i,e,d,f,0),T("z","y","x",1,-1,s,i,-e,d,f,1),T("x","z","y",1,1,e,s,i,u,d,2),T("x","z","y",1,-1,e,s,-i,u,d,3),T("x","y","z",1,-1,e,i,s,u,f,4),T("x","y","z",-1,-1,e,i,-s,u,f,5),this.setIndex(_),this.setAttribute("position",new wi(p,3)),this.setAttribute("normal",new wi(S,3)),this.setAttribute("uv",new wi(g,2));function T(U,y,x,C,I,D,L,O,M,w,J){const B=D/M,W=L/w,j=D/2,dt=L/2,X=O/2,it=M+1,k=w+1;let H=0,ot=0;const $=new ct;for(let lt=0;lt<k;lt++){const xt=lt*W-dt;for(let Vt=0;Vt<it;Vt++){const $t=Vt*B-j;$[U]=$t*C,$[y]=xt*I,$[x]=X,p.push($.x,$.y,$.z),$[U]=0,$[y]=0,$[x]=O>0?1:-1,S.push($.x,$.y,$.z),g.push(Vt/M),g.push(1-lt/w),H+=1}}for(let lt=0;lt<w;lt++)for(let xt=0;xt<M;xt++){const Vt=v+xt+it*lt,$t=v+xt+it*(lt+1),N=v+(xt+1)+it*(lt+1),Q=v+(xt+1)+it*lt;_.push(Vt,$t,Q),_.push($t,N,Q),ot+=6}h.addGroup(E,ot,J),E+=ot,v+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Pc extends Er{constructor(e=1,i=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:u};const f=e/2,d=i/2,h=Math.floor(s),_=Math.floor(u),p=h+1,S=_+1,g=e/h,v=i/_,E=[],T=[],U=[],y=[];for(let x=0;x<S;x++){const C=x*v-d;for(let I=0;I<p;I++){const D=I*g-f;T.push(D,-C,0),U.push(0,0,1),y.push(I/h),y.push(1-x/_)}}for(let x=0;x<_;x++)for(let C=0;C<h;C++){const I=C+p*x,D=C+p*(x+1),L=C+1+p*(x+1),O=C+1+p*x;E.push(I,D,O),E.push(D,L,O)}this.setIndex(E),this.setAttribute("position",new wi(T,3)),this.setAttribute("normal",new wi(U,3)),this.setAttribute("uv",new wi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vp extends Er{constructor(e=1,i=32,s=16,u=0,f=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:u,phiLength:f,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const _=Math.min(d+h,Math.PI);let p=0;const S=[],g=new ct,v=new ct,E=[],T=[],U=[],y=[];for(let x=0;x<=s;x++){const C=[],I=x/s,D=d+I*h,L=e*Math.cos(D),O=Math.sqrt(e*e-L*L);let M=0;x===0&&d===0?M=.5/i:x===s&&_===Math.PI&&(M=-.5/i);for(let w=0;w<=i;w++){const J=w/i,B=u+J*f;g.x=-O*Math.cos(B),g.y=L,g.z=O*Math.sin(B),T.push(g.x,g.y,g.z),v.copy(g).normalize(),U.push(v.x,v.y,v.z),y.push(J+M,1-I),C.push(p++)}S.push(C)}for(let x=0;x<s;x++)for(let C=0;C<i;C++){const I=S[x][C+1],D=S[x][C],L=S[x+1][C],O=S[x+1][C+1];(x!==0||d>0)&&E.push(I,D,O),(x!==s-1||_<Math.PI)&&E.push(D,L,O)}this.setIndex(E),this.setAttribute("position",new wi(T,3)),this.setAttribute("normal",new wi(U,3)),this.setAttribute("uv",new wi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function fo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const u=o[i][s];if(Nv(u))u.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=u.clone();else if(Array.isArray(u))if(Nv(u[0])){const f=[];for(let d=0,h=u.length;d<h;d++)f[d]=u[d].clone();e[i][s]=f}else e[i][s]=u.slice();else e[i][s]=u}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const s=fo(o[i]);for(const u in s)e[u]=s[u]}return e}function Nv(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function UT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function WS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ae.workingColorSpace}const LT={clone:fo,merge:Yn};var OT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ts extends Oc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OT,this.fragmentShader=PT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fo(e.uniforms),this.uniformsGroups=UT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?i.uniforms[u]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[u]={type:"m4",value:d.toArray()}:i.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const u=e.uniforms[s];switch(this.uniforms[s]={},u.type){case"t":this.uniforms[s].value=i[u.value]||null;break;case"c":this.uniforms[s].value=new ze().setHex(u.value);break;case"v2":this.uniforms[s].value=new Oe().fromArray(u.value);break;case"v3":this.uniforms[s].value=new ct().fromArray(u.value);break;case"v4":this.uniforms[s].value=new un().fromArray(u.value);break;case"m3":this.uniforms[s].value=new ue().fromArray(u.value);break;case"m4":this.uniforms[s].value=new hn().fromArray(u.value);break;default:this.uniforms[s].value=u.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class IT extends ts{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zT extends Oc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=OE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class FT extends Oc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Fh={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(Uv(o)||(this.files[o]=e))},get:function(o){if(this.enabled!==!1&&!Uv(o))return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};function Uv(o){try{const e=o.slice(o.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class BT{constructor(e,i,s){const u=this;let f=!1,d=0,h=0,_;const p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this._abortController=null,this.itemStart=function(S){h++,f===!1&&u.onStart!==void 0&&u.onStart(S,d,h),f=!0},this.itemEnd=function(S){d++,u.onProgress!==void 0&&u.onProgress(S,d,h),d===h&&(f=!1,u.onLoad!==void 0&&u.onLoad())},this.itemError=function(S){u.onError!==void 0&&u.onError(S)},this.resolveURL=function(S){return S=S.normalize("NFC"),_?_(S):S},this.setURLModifier=function(S){return _=S,this},this.addHandler=function(S,g){return p.push(S,g),this},this.removeHandler=function(S){const g=p.indexOf(S);return g!==-1&&p.splice(g,2),this},this.getHandler=function(S){for(let g=0,v=p.length;g<v;g+=2){const E=p[g],T=p[g+1];if(E.global&&(E.lastIndex=0),E.test(S))return T}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const HT=new BT;class Xp{constructor(e){this.manager=e!==void 0?e:HT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,i){const s=this;return new Promise(function(u,f){s.load(e,u,i,f)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Xp.DEFAULT_MATERIAL_NAME="__DEFAULT";const no=new WeakMap;class GT extends Xp{constructor(e){super(e)}load(e,i,s,u){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const f=this,d=Fh.get(`image:${e}`);if(d!==void 0){if(d.complete===!0)f.manager.itemStart(e),setTimeout(function(){i&&i(d),f.manager.itemEnd(e)},0);else{let g=no.get(d);g===void 0&&(g=[],no.set(d,g)),g.push({onLoad:i,onError:u})}return d}const h=Tl("img");function _(){S(),i&&i(this);const g=no.get(this)||[];for(let v=0;v<g.length;v++){const E=g[v];E.onLoad&&E.onLoad(this)}no.delete(this),f.manager.itemEnd(e)}function p(g){S(),u&&u(g),Fh.remove(`image:${e}`);const v=no.get(this)||[];for(let E=0;E<v.length;E++){const T=v[E];T.onError&&T.onError(g)}no.delete(this),f.manager.itemError(e),f.manager.itemEnd(e)}function S(){h.removeEventListener("load",_,!1),h.removeEventListener("error",p,!1)}return h.addEventListener("load",_,!1),h.addEventListener("error",p,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),Fh.add(`image:${e}`,h),f.manager.itemStart(e),h.fetchPriority=this.priority,h.src=e,h}}class VT extends Xp{constructor(e){super(e)}load(e,i,s,u){const f=new Vn,d=new GT(this.manager);return d.setPriority(this.priority),d.setCache(this.cache),d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){f.image=h,f.needsUpdate=!0,i!==void 0&&i(f)},s,u),f}}const pc=new ct,mc=new po,ia=new ct;class qS extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pc,mc,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,ia.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(pc,mc,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,ia.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const mr=new ct,Lv=new Oe,Ov=new Oe;class Xi extends qS{constructor(e=50,i=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=bl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bl*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,i){return this.getViewBounds(e,Lv,Ov),i.subVectors(Ov,Lv)}setViewOffset(e,i,s,u,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Sl*.5*this.fov)/this.zoom,s=2*i,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const _=d.fullWidth,p=d.fullHeight;f+=d.offsetX*u/_,i-=d.offsetY*s/p,u*=d.width/_,s*=d.height/p}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class XT extends qS{constructor(e=-1,i=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=u+i,_=u-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,d=f+p*this.view.width,h-=S*this.view.offsetY,_=h-S*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,_,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const io=-90,ao=1;class Rp extends pi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Xi(io,ao,e,i);u.layers=this.layers,this.add(u);const f=new Xi(io,ao,e,i);f.layers=this.layers,this.add(f);const d=new Xi(io,ao,e,i);d.layers=this.layers,this.add(d);const h=new Xi(io,ao,e,i);h.layers=this.layers,this.add(h);const _=new Xi(io,ao,e,i);_.layers=this.layers,this.add(_);const p=new Xi(io,ao,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,u,f,d,h,_]=i;for(const p of i)this.remove(p);if(e===Wi)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),_.up.set(0,1,0),_.lookAt(0,0,-1);else if(e===Dc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),_.up.set(0,-1,0),_.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,_,p,S]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const U=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(s,0,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(s,1,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,_),e.setRenderTarget(s,4,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),s.texture.mipmapsAutoUpdate=U,e.setRenderTarget(s,5,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,S),e.setRenderTarget(g,v,E),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class kT extends Xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Pv(o,e,i,s){const u=WT(s);switch(i){case AS:return o*e;case CS:return o*e/u.components*u.byteLength;case Op:return o*e/u.components*u.byteLength;case jr:return o*e*2/u.components*u.byteLength;case Pp:return o*e*2/u.components*u.byteLength;case RS:return o*e*3/u.components*u.byteLength;case oa:return o*e*4/u.components*u.byteLength;case Ip:return o*e*4/u.components*u.byteLength;case xc:case Mc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case yc:case Ec:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case jh:case tp:return Math.max(o,16)*Math.max(e,8)/4;case Jh:case $h:return Math.max(o,8)*Math.max(e,8)/2;case ep:case np:case ap:case rp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ip:case Ac:case sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case op:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case lp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case up:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case cp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case fp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case dp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case hp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case pp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case mp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case gp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case _p:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case vp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Sp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case xp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Mp:case yp:case Ep:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Tp:case bp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Rc:case Ap:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function WT(o){switch(o){case Ci:case yS:return{byteLength:1,components:1};case El:case ES:case ca:return{byteLength:2,components:1};case Up:case Lp:return{byteLength:2,components:4};case ua:case Np:case sa:return{byteLength:4,components:1};case TS:case bS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dp}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dp);function YS(){let o=null,e=!1,i=null,s=null;function u(f,d){s=o.requestAnimationFrame(u),i(f,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(u),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function qT(o){const e=new WeakMap;function i(h,_){const p=h.array,S=h.usage,g=p.byteLength,v=o.createBuffer();o.bindBuffer(_,v),o.bufferData(_,p,S),h.onUploadCallback();let E;if(p instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=o.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=o.SHORT;else if(p instanceof Uint32Array)E=o.UNSIGNED_INT;else if(p instanceof Int32Array)E=o.INT;else if(p instanceof Int8Array)E=o.BYTE;else if(p instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:g}}function s(h,_,p){const S=_.array,g=_.updateRanges;if(o.bindBuffer(p,h),g.length===0)o.bufferSubData(p,0,S);else{g.sort((E,T)=>E.start-T.start);let v=0;for(let E=1;E<g.length;E++){const T=g[v],U=g[E];U.start<=T.start+T.count+1?T.count=Math.max(T.count,U.start+U.count-T.start):(++v,g[v]=U)}g.length=v+1;for(let E=0,T=g.length;E<T;E++){const U=g[E];o.bufferSubData(p,U.start*S.BYTES_PER_ELEMENT,S,U.start,U.count)}_.clearUpdateRanges()}_.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const _=e.get(h);_&&(o.deleteBuffer(_.buffer),e.delete(h))}function d(h,_){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=e.get(h);(!S||S.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,_));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,h,_),p.version=h.version}}return{get:u,remove:f,update:d}}var YT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZT=`#ifdef USE_ALPHAHASH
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
#endif`,KT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$T=`#ifdef USE_AOMAP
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
#endif`,tb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eb=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,nb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ib=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ab=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sb=`#ifdef USE_IRIDESCENCE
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
#endif`,ob=`#ifdef USE_BUMPMAP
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
#endif`,lb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,gb=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,_b=`vec3 transformedNormal = objectNormal;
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
#endif`,vb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ab=`#ifdef USE_ENVMAP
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
#endif`,Rb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Db=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ub=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lb=`#ifdef USE_GRADIENTMAP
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
}`,Ob=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zb=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Fb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Bb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,kb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wb=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Kb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$b=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nA=`#if defined( USE_POINTS_UV )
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
#endif`,iA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sA=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lA=`#ifdef USE_MORPHTARGETS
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
#endif`,uA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mA=`#ifdef USE_NORMALMAP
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
#endif`,gA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_A=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,SA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,yA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,EA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,DA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,NA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,UA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LA=`#ifdef USE_SKINNING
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
#endif`,OA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PA=`#ifdef USE_SKINNING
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
#endif`,IA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HA=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,GA=`#ifdef USE_TRANSMISSION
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,XA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,kA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,WA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YA=`uniform sampler2D t2D;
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
}`,ZA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jA=`#include <common>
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
}`,$A=`#if DEPTH_PACKING == 3200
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
}`,t1=`#define DISTANCE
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
}`,e1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`uniform float scale;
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
}`,r1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#define LAMBERT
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
}`,u1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,c1=`#define MATCAP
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
}`,f1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,h1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,p1=`#define PHONG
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
}`,m1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,g1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,v1=`#define TOON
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
}`,S1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,x1=`uniform float size;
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
}`,M1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,E1=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,T1=`uniform float rotation;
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
}`,b1=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:YT,alphahash_pars_fragment:ZT,alphamap_fragment:KT,alphamap_pars_fragment:QT,alphatest_fragment:JT,alphatest_pars_fragment:jT,aomap_fragment:$T,aomap_pars_fragment:tb,batching_pars_vertex:eb,batching_vertex:nb,begin_vertex:ib,beginnormal_vertex:ab,bsdfs:rb,iridescence_fragment:sb,bumpmap_pars_fragment:ob,clipping_planes_fragment:lb,clipping_planes_pars_fragment:ub,clipping_planes_pars_vertex:cb,clipping_planes_vertex:fb,color_fragment:db,color_pars_fragment:hb,color_pars_vertex:pb,color_vertex:mb,common:gb,defaultnormal_vertex:_b,displacementmap_pars_vertex:vb,displacementmap_vertex:Sb,emissivemap_fragment:xb,emissivemap_pars_fragment:Mb,colorspace_fragment:yb,colorspace_pars_fragment:Eb,envmap_fragment:Tb,envmap_common_pars_fragment:bb,envmap_pars_fragment:Ab,envmap_pars_vertex:Rb,envmap_physical_pars_fragment:Fb,envmap_vertex:Cb,fog_vertex:wb,fog_pars_vertex:Db,fog_fragment:Nb,fog_pars_fragment:Ub,gradientmap_pars_fragment:Lb,lightmap_pars_fragment:Ob,lights_lambert_fragment:Pb,lights_lambert_pars_fragment:Ib,lights_pars_begin:zb,lights_toon_fragment:Bb,lights_toon_pars_fragment:Hb,lights_phong_fragment:Gb,lights_phong_pars_fragment:Vb,lights_physical_fragment:Xb,lights_physical_pars_fragment:kb,lights_fragment_begin:Wb,lights_fragment_maps:qb,lights_fragment_end:Yb,lightprobes_pars_fragment:Zb,logdepthbuf_fragment:Kb,logdepthbuf_pars_fragment:Qb,logdepthbuf_pars_vertex:Jb,logdepthbuf_vertex:jb,map_fragment:$b,map_pars_fragment:tA,map_particle_fragment:eA,map_particle_pars_fragment:nA,metalnessmap_fragment:iA,metalnessmap_pars_fragment:aA,morphinstance_vertex:rA,morphcolor_vertex:sA,morphnormal_vertex:oA,morphtarget_pars_vertex:lA,morphtarget_vertex:uA,normal_fragment_begin:cA,normal_fragment_maps:fA,normal_pars_fragment:dA,normal_pars_vertex:hA,normal_vertex:pA,normalmap_pars_fragment:mA,clearcoat_normal_fragment_begin:gA,clearcoat_normal_fragment_maps:_A,clearcoat_pars_fragment:vA,iridescence_pars_fragment:SA,opaque_fragment:xA,packing:MA,premultiplied_alpha_fragment:yA,project_vertex:EA,dithering_fragment:TA,dithering_pars_fragment:bA,roughnessmap_fragment:AA,roughnessmap_pars_fragment:RA,shadowmap_pars_fragment:CA,shadowmap_pars_vertex:wA,shadowmap_vertex:DA,shadowmask_pars_fragment:NA,skinbase_vertex:UA,skinning_pars_vertex:LA,skinning_vertex:OA,skinnormal_vertex:PA,specularmap_fragment:IA,specularmap_pars_fragment:zA,tonemapping_fragment:FA,tonemapping_pars_fragment:BA,transmission_fragment:HA,transmission_pars_fragment:GA,uv_pars_fragment:VA,uv_pars_vertex:XA,uv_vertex:kA,worldpos_vertex:WA,background_vert:qA,background_frag:YA,backgroundCube_vert:ZA,backgroundCube_frag:KA,cube_vert:QA,cube_frag:JA,depth_vert:jA,depth_frag:$A,distance_vert:t1,distance_frag:e1,equirect_vert:n1,equirect_frag:i1,linedashed_vert:a1,linedashed_frag:r1,meshbasic_vert:s1,meshbasic_frag:o1,meshlambert_vert:l1,meshlambert_frag:u1,meshmatcap_vert:c1,meshmatcap_frag:f1,meshnormal_vert:d1,meshnormal_frag:h1,meshphong_vert:p1,meshphong_frag:m1,meshphysical_vert:g1,meshphysical_frag:_1,meshtoon_vert:v1,meshtoon_frag:S1,points_vert:x1,points_frag:M1,shadow_vert:y1,shadow_frag:E1,sprite_vert:T1,sprite_frag:b1},Xt={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ra={basic:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Yn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Yn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new ze(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Yn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Yn([Xt.points,Xt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Yn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Yn([Xt.common,Xt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Yn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Yn([Xt.sprite,Xt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:Yn([Xt.common,Xt.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:Yn([Xt.lights,Xt.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ra.physical={uniforms:Yn([ra.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const gc={r:0,b:0,g:0},A1=new hn,ZS=new ue;ZS.set(-1,0,0,0,1,0,0,0,1);function R1(o,e,i,s,u,f){const d=new ze(0);let h=u===!0?0:1,_,p,S=null,g=0,v=null;function E(C){let I=C.isScene===!0?C.background:null;if(I&&I.isTexture){const D=C.backgroundBlurriness>0;I=e.get(I,D)}return I}function T(C){let I=!1;const D=E(C);D===null?y(d,h):D&&D.isColor&&(y(D,1),I=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,f):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||I)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function U(C,I){const D=E(I);D&&D.isCubeTexture?(p===void 0&&(p=new yr(new Rl(1,1,1),new ts({name:"BackgroundCubeMaterial",uniforms:fo(ra.backgroundCube.uniforms),vertexShader:ra.backgroundCube.vertexShader,fragmentShader:ra.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(L,O,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=D,p.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler(I.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(ZS),p.material.toneMapped=Ae.getTransfer(D.colorSpace)!==Xe,(S!==D||g!==D.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,S=D,g=D.version,v=o.toneMapping),p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null)):D&&D.isTexture&&(_===void 0&&(_=new yr(new Pc(2,2),new ts({name:"BackgroundMaterial",uniforms:fo(ra.background.uniforms),vertexShader:ra.background.vertexShader,fragmentShader:ra.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(_)),_.material.uniforms.t2D.value=D,_.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,_.material.toneMapped=Ae.getTransfer(D.colorSpace)!==Xe,D.matrixAutoUpdate===!0&&D.updateMatrix(),_.material.uniforms.uvTransform.value.copy(D.matrix),(S!==D||g!==D.version||v!==o.toneMapping)&&(_.material.needsUpdate=!0,S=D,g=D.version,v=o.toneMapping),_.layers.enableAll(),C.unshift(_,_.geometry,_.material,0,0,null))}function y(C,I){C.getRGB(gc,WS(o)),i.buffers.color.setClear(gc.r,gc.g,gc.b,I,f)}function x(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0)}return{getClearColor:function(){return d},setClearColor:function(C,I=1){d.set(C),h=I,y(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(C){h=C,y(d,h)},render:T,addToRenderList:U,dispose:x}}function C1(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=v(null);let f=u,d=!1;function h(W,j,dt,X,it){let k=!1;const H=g(W,X,dt,j);f!==H&&(f=H,p(f.object)),k=E(W,X,dt,it),k&&T(W,X,dt,it),it!==null&&e.update(it,o.ELEMENT_ARRAY_BUFFER),(k||d)&&(d=!1,D(W,j,dt,X),it!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function _(){return o.createVertexArray()}function p(W){return o.bindVertexArray(W)}function S(W){return o.deleteVertexArray(W)}function g(W,j,dt,X){const it=X.wireframe===!0;let k=s[j.id];k===void 0&&(k={},s[j.id]=k);const H=W.isInstancedMesh===!0?W.id:0;let ot=k[H];ot===void 0&&(ot={},k[H]=ot);let $=ot[dt.id];$===void 0&&($={},ot[dt.id]=$);let lt=$[it];return lt===void 0&&(lt=v(_()),$[it]=lt),lt}function v(W){const j=[],dt=[],X=[];for(let it=0;it<i;it++)j[it]=0,dt[it]=0,X[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:dt,attributeDivisors:X,object:W,attributes:{},index:null}}function E(W,j,dt,X){const it=f.attributes,k=j.attributes;let H=0;const ot=dt.getAttributes();for(const $ in ot)if(ot[$].location>=0){const xt=it[$];let Vt=k[$];if(Vt===void 0&&($==="instanceMatrix"&&W.instanceMatrix&&(Vt=W.instanceMatrix),$==="instanceColor"&&W.instanceColor&&(Vt=W.instanceColor)),xt===void 0||xt.attribute!==Vt||Vt&&xt.data!==Vt.data)return!0;H++}return f.attributesNum!==H||f.index!==X}function T(W,j,dt,X){const it={},k=j.attributes;let H=0;const ot=dt.getAttributes();for(const $ in ot)if(ot[$].location>=0){let xt=k[$];xt===void 0&&($==="instanceMatrix"&&W.instanceMatrix&&(xt=W.instanceMatrix),$==="instanceColor"&&W.instanceColor&&(xt=W.instanceColor));const Vt={};Vt.attribute=xt,xt&&xt.data&&(Vt.data=xt.data),it[$]=Vt,H++}f.attributes=it,f.attributesNum=H,f.index=X}function U(){const W=f.newAttributes;for(let j=0,dt=W.length;j<dt;j++)W[j]=0}function y(W){x(W,0)}function x(W,j){const dt=f.newAttributes,X=f.enabledAttributes,it=f.attributeDivisors;dt[W]=1,X[W]===0&&(o.enableVertexAttribArray(W),X[W]=1),it[W]!==j&&(o.vertexAttribDivisor(W,j),it[W]=j)}function C(){const W=f.newAttributes,j=f.enabledAttributes;for(let dt=0,X=j.length;dt<X;dt++)j[dt]!==W[dt]&&(o.disableVertexAttribArray(dt),j[dt]=0)}function I(W,j,dt,X,it,k,H){H===!0?o.vertexAttribIPointer(W,j,dt,it,k):o.vertexAttribPointer(W,j,dt,X,it,k)}function D(W,j,dt,X){U();const it=X.attributes,k=dt.getAttributes(),H=j.defaultAttributeValues;for(const ot in k){const $=k[ot];if($.location>=0){let lt=it[ot];if(lt===void 0&&(ot==="instanceMatrix"&&W.instanceMatrix&&(lt=W.instanceMatrix),ot==="instanceColor"&&W.instanceColor&&(lt=W.instanceColor)),lt!==void 0){const xt=lt.normalized,Vt=lt.itemSize,$t=e.get(lt);if($t===void 0)continue;const N=$t.buffer,Q=$t.type,vt=$t.bytesPerElement,yt=Q===o.INT||Q===o.UNSIGNED_INT||lt.gpuType===Np;if(lt.isInterleavedBufferAttribute){const Et=lt.data,Bt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,te=lt.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Mt=0;Mt<$.locationSize;Mt++)x($.location+Mt,Et.meshPerAttribute);W.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Mt=0;Mt<$.locationSize;Mt++)y($.location+Mt);o.bindBuffer(o.ARRAY_BUFFER,N);for(let Mt=0;Mt<$.locationSize;Mt++)I($.location+Mt,Vt/$.locationSize,Q,xt,Bt*vt,(te+Vt/$.locationSize*Mt)*vt,yt)}else{if(lt.isInstancedBufferAttribute){for(let Et=0;Et<$.locationSize;Et++)x($.location+Et,lt.meshPerAttribute);W.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Et=0;Et<$.locationSize;Et++)y($.location+Et);o.bindBuffer(o.ARRAY_BUFFER,N);for(let Et=0;Et<$.locationSize;Et++)I($.location+Et,Vt/$.locationSize,Q,xt,Vt*vt,Vt/$.locationSize*Et*vt,yt)}}else if(H!==void 0){const xt=H[ot];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv($.location,xt);break;case 3:o.vertexAttrib3fv($.location,xt);break;case 4:o.vertexAttrib4fv($.location,xt);break;default:o.vertexAttrib1fv($.location,xt)}}}}C()}function L(){J();for(const W in s){const j=s[W];for(const dt in j){const X=j[dt];for(const it in X){const k=X[it];for(const H in k)S(k[H].object),delete k[H];delete X[it]}}delete s[W]}}function O(W){if(s[W.id]===void 0)return;const j=s[W.id];for(const dt in j){const X=j[dt];for(const it in X){const k=X[it];for(const H in k)S(k[H].object),delete k[H];delete X[it]}}delete s[W.id]}function M(W){for(const j in s){const dt=s[j];for(const X in dt){const it=dt[X];if(it[W.id]===void 0)continue;const k=it[W.id];for(const H in k)S(k[H].object),delete k[H];delete it[W.id]}}}function w(W){for(const j in s){const dt=s[j],X=W.isInstancedMesh===!0?W.id:0,it=dt[X];if(it!==void 0){for(const k in it){const H=it[k];for(const ot in H)S(H[ot].object),delete H[ot];delete it[k]}delete dt[X],Object.keys(dt).length===0&&delete s[j]}}}function J(){B(),d=!0,f!==u&&(f=u,p(f.object))}function B(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:J,resetDefaultState:B,dispose:L,releaseStatesOfGeometry:O,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:U,enableAttribute:y,disableUnusedAttributes:C}}function w1(o,e,i){let s;function u(_){s=_}function f(_,p){o.drawArrays(s,_,p),i.update(p,s,1)}function d(_,p,S){S!==0&&(o.drawArraysInstanced(s,_,p,S),i.update(p,s,S))}function h(_,p,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,p,0,S);let v=0;for(let E=0;E<S;E++)v+=p[E];i.update(v,s,1)}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function D1(o,e,i,s){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(M){return!(M!==oa&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){const w=M===ca&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Ci&&M!==sa&&!w&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function _(M){if(M==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const S=_(p);S!==p&&(oe("WebGLRenderer:",p,"not supported, using",S,"instead."),p=S);const g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),C=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),L=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:_,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:E,maxVertexTextures:T,maxTextureSize:U,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:C,maxVaryings:I,maxFragmentUniforms:D,maxSamples:L,samples:O}}function N1(o){const e=this;let i=null,s=0,u=!1,f=!1;const d=new _r,h=new ue,_={value:null,needsUpdate:!1};this.uniform=_,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const E=g.length!==0||v||s!==0||u;return u=v,s=g.length,E},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,v){i=S(g,v,0)},this.setState=function(g,v,E){const T=g.clippingPlanes,U=g.clipIntersection,y=g.clipShadows,x=o.get(g);if(!u||T===null||T.length===0||f&&!y)f?S(null):p();else{const C=f?0:s,I=C*4;let D=x.clippingState||null;_.value=D,D=S(T,v,I,E);for(let L=0;L!==I;++L)D[L]=i[L];x.clippingState=D,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=C}};function p(){_.value!==i&&(_.value=i,_.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function S(g,v,E,T){const U=g!==null?g.length:0;let y=null;if(U!==0){if(y=_.value,T!==!0||y===null){const x=E+U*4,C=v.matrixWorldInverse;h.getNormalMatrix(C),(y===null||y.length<x)&&(y=new Float32Array(x));for(let I=0,D=E;I!==U;++I,D+=4)d.copy(g[I]).applyMatrix4(C,h),d.normal.toArray(y,D),y[D+3]=d.constant}_.value=y,_.needsUpdate=!0}return e.numPlanes=U,e.numIntersection=0,y}}class kp extends la{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},u=[s,s,s,s,s,s];this.texture=new VS(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Rl(5,5,5),f=new ts({name:"CubemapFromEquirect",uniforms:fo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:so});f.uniforms.tEquirect.value=i;const d=new yr(u,f),h=i.minFilter;return i.minFilter===Sr&&(i.minFilter=ti),new Rp(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,u=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,u);e.setRenderTarget(f)}}const Iv=256,U1=3,L1=20,KS=256,QS=16,O1=3,P1=new ct,I1=new ze;class Uc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rp(1,10,null),this._boxMesh=new yr(new Rl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,u=100,f={}){const{size:d=256,position:h=P1}=f,_=this._renderer;this._setSize(d);const p=this._allocateTarget(),S=this._getSourceTarget(!0);i>0&&(S.texture.mipmapsAutoUpdate=!1);const g=_.autoClear,v=_.autoClearColor,E=_.autoClearDepth,T=_.autoClearStencil,U=e.background;_.autoClear=!0,_.autoClearColor=!0,_.autoClearDepth=!0,_.autoClearStencil=!0,U===null&&(e.background=_.getClearColor(I1));const y=new Rp(s,u,S);return y.position.copy(h),y.update(_,e),_.autoClear=g,_.autoClearColor=v,_.autoClearDepth=E,_.autoClearStencil=T,e.background=U,i>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(Iv,LS(e))}_fromTexture(e,i){e.mapping===lo||e.mapping===yl?this._setSize(e.image.length===0?Iv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=zv(e,!1,!1),s=Math.log2(e)-U1;for(let u=0;u<=s;u++)i.texture.mipmaps.push({width:e>>u,height:e>>u});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=zv(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const u=this._boxMesh,f=this._cubeCamera;u.material=s,f.renderTarget=e,f.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),f.update(this._renderer,u),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===lo||e.mapping===yl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bv()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fv()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=z1(),this._integrationMaterial=F1());const i=this._cubeSize,s=e.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/QS);for(let d=0;d<=s;d++){const h=Uc.lodToRoughness(d,s);if(d>s-O1)f.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const _=h>0?Math.log2(i)+.5*Math.log2(6/(KS*Math.pow(h,4)))+.5:0;u.roughness.value=h,u.lodBias.value=_,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=B1());const s=this._blurMaterial,u=s.uniforms,f=this._sourceTarget;u.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,u.envMap.value=f.texture,this._renderCube(e,0,s),u.envMap.value=e.texture,this._renderCube(f,0,s)}}function zv(o,e,i){return new kp(o,{minFilter:Sr,generateMipmaps:e,type:ca,colorSpace:Cc,depthBuffer:i})}function Cl(o,e,i){return new ts({name:o,uniforms:e,vertexShader:ge.cube_vert,fragmentShader:i,side:ei,blending:so,depthTest:!1,depthWrite:!1})}function z1(){return Cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${KS}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function F1(){return Cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:QS}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function B1(){return Cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fv(){return Cl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Bv(){return Cl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H1(o){let e=new WeakMap,i=new WeakMap,s=null;function u(v,E=!1){return v==null?null:E?d(v):f(v)}function f(v){if(v&&v.isTexture){const E=v.mapping;if(E===ph||E===mh)if(e.has(v)){const T=e.get(v).texture;return h(T,v.mapping)}else{const T=v.image;if(T&&T.height>0){const U=new kp(T.height);return U.fromEquirectangularTexture(o,v),e.set(v,U),v.addEventListener("dispose",p),h(U.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const E=v.mapping,T=E===ph||E===mh,U=E===lo||E===yl;if(T||U){let y=i.get(v);const x=y!==void 0?y.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==x)return s===null&&(s=new Uc(o)),y=T?s.fromEquirectangular(v,y):s.fromCubemap(v,y),y.texture.pmremVersion=v.pmremVersion,i.set(v,y),y.texture;if(y!==void 0)return y.texture;{const C=v.image;return T&&C&&C.height>0||U&&C&&_(C)?(s===null&&(s=new Uc(o)),y=T?s.fromEquirectangular(v):s.fromCubemap(v),y.texture.pmremVersion=v.pmremVersion,i.set(v,y),v.addEventListener("dispose",S),y.texture):null}}}return v}function h(v,E){return E===ph?v.mapping=lo:E===mh&&(v.mapping=yl),v}function _(v){let E=0;const T=6;for(let U=0;U<T;U++)v[U]!==void 0&&E++;return E===T}function p(v){const E=v.target;E.removeEventListener("dispose",p);const T=e.get(E);T!==void 0&&(e.delete(E),T.dispose())}function S(v){const E=v.target;E.removeEventListener("dispose",S);const T=i.get(E);T!==void 0&&(i.delete(E),T.dispose())}function g(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:u,dispose:g}}function G1(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const u=o.getExtension(s);return e[s]=u,u}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const u=i(s);return u===null&&Tc("WebGLRenderer: "+s+" extension not supported."),u}}}function V1(o,e,i,s){const u={},f=new WeakMap,d=new FinalizationRegistry(T=>delete u[T]);function h(T){_(T.target)}function _(T){T.index!==null&&e.remove(T.index);for(const y in T.attributes)e.remove(T.attributes[y]);T.removeEventListener("dispose",h),delete u[T.id],d.unregister(T);const U=f.get(T);U&&(e.remove(U),f.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function p(T,U){return u[U.id]!==void 0||(U.addEventListener("dispose",h),u[U.id]=new WeakRef(U),d.register(U,U.id,U),i.memory.geometries++),U}function S(T){const U=T.attributes;for(const y in U)e.update(U[y],o.ARRAY_BUFFER)}function g(T){const U=T.index,y=T.attributes.position;let x=0;if(y===void 0)return;const C=U!==null?U.array.length:y.array.length/3-1,I=y.count>=65535?HS:BS,D=new I(Math.ceil(C/3)*6,1),L=D.array;if(U!==null){const M=U.array;x=U.version;for(let w=0,J=0;w<C;w+=3){const B=M[w+0],W=M[w+1],j=M[w+2];L[J++]=B,L[J++]=W,L[J++]=W,L[J++]=j,L[J++]=j,L[J++]=B}}else{x=y.version;for(let M=0,w=0;M<C;M+=3){const J=M+0,B=M+1,W=M+2;L[w++]=J,L[w++]=B,L[w++]=B,L[w++]=W,L[w++]=W,L[w++]=J}}D.version=x;const O=f.get(T);O&&e.remove(O),f.set(T,D)}function v(T){const U=f.get(T);if(U){const y=T.index;y!==null&&U.version<y.version&&g(T)}else g(T);return f.get(T)}function E(){for(const T in u){const U=u[T].deref();U!==void 0&&_(U)}}return{get:p,update:S,getWireframeAttribute:v,dispose:E}}function X1(o,e,i){let s;function u(g){s=g}let f,d;function h(g){f=g.type,d=g.bytesPerElement}function _(g,v){o.drawElements(s,v,f,g*d),i.update(v,s,1)}function p(g,v,E){E!==0&&(o.drawElementsInstanced(s,v,f,g*d,E),i.update(v,s,E))}function S(g,v,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,f,g,0,E);let U=0;for(let y=0;y<E;y++)U+=v[y];i.update(U,s,1)}this.setMode=u,this.setIndex=h,this.render=_,this.renderInstances=p,this.renderMultiDraw=S}function k1(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:Le("WebGLInfo: Unknown draw mode:",d);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:s}}function W1(o,e,i){const s=new WeakMap,u=new un;function f(d,h,_){const p=d.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=S!==void 0?S.length:0;let v=s.get(h);if(v===void 0||v.count!==g){let B=function(){w.dispose(),s.delete(h),h.removeEventListener("dispose",B)};var E=B;v!==void 0&&v.texture.dispose();const T=h.morphAttributes.position!==void 0,U=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],I=h.morphAttributes.color||[];let D=0;T===!0&&(D=1),U===!0&&(D=2),y===!0&&(D=3);let L=h.attributes.position.count*D,O=1;L>e.maxTextureSize&&(O=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const M=new Float32Array(L*O*4*g),w=new IS(M,L,O,g);w.type=sa,w.needsUpdate=!0;const J=D*4;for(let W=0;W<g;W++){const j=x[W],dt=C[W],X=I[W],it=L*O*4*W;for(let k=0;k<j.count;k++){const H=k*J;T===!0&&(u.fromBufferAttribute(j,k),M[it+H+0]=u.x,M[it+H+1]=u.y,M[it+H+2]=u.z,M[it+H+3]=0),U===!0&&(u.fromBufferAttribute(dt,k),M[it+H+4]=u.x,M[it+H+5]=u.y,M[it+H+6]=u.z,M[it+H+7]=0),y===!0&&(u.fromBufferAttribute(X,k),M[it+H+8]=u.x,M[it+H+9]=u.y,M[it+H+10]=u.z,M[it+H+11]=X.itemSize===4?u.w:1)}}v={count:g,texture:w,size:new Oe(L,O)},s.set(h,v),h.addEventListener("dispose",B)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)_.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let y=0;y<p.length;y++)T+=p[y];const U=h.morphTargetsRelative?1:1-T;_.getUniforms().setValue(o,"morphTargetBaseInfluence",U),_.getUniforms().setValue(o,"morphTargetInfluences",p)}_.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),_.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function q1(o,e,i,s,u){let f=new WeakMap;function d(p){const S=u.render.frame,g=p.geometry,v=e.get(p,g);if(f.get(v)!==S&&(e.update(v),f.set(v,S)),p.isInstancedMesh&&(p.hasEventListener("dispose",_)===!1&&p.addEventListener("dispose",_),f.get(p)!==S&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),f.set(p,S))),p.isSkinnedMesh){const E=p.skeleton;f.get(E)!==S&&(E.update(),f.set(E,S))}return v}function h(){f=new WeakMap}function _(p){const S=p.target;S.removeEventListener("dispose",_),s.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:d,dispose:h}}const Y1={[pS]:"LINEAR_TONE_MAPPING",[mS]:"REINHARD_TONE_MAPPING",[gS]:"CINEON_TONE_MAPPING",[_S]:"ACES_FILMIC_TONE_MAPPING",[SS]:"AGX_TONE_MAPPING",[xS]:"NEUTRAL_TONE_MAPPING",[vS]:"CUSTOM_TONE_MAPPING"};function Z1(o,e,i,s,u,f){const d=new la(e,i,{type:o,depthBuffer:u,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,_=null,p=null;const S=new Er;S.setAttribute("position",new wi([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new wi([0,2,0,0,2,0],2));const g=new IT({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new yr(S,g),E=new XT(-1,1,1,-1,0,1);let T=null,U=null,y=!1,x,C=null,I=[],D=!1;this.setSize=function(L,O){d.setSize(L,O),h!==null&&h.setSize(L,O),_!==null&&_.setSize(L,O);for(let M=0;M<I.length;M++){const w=I[M];w.setSize&&w.setSize(L,O)}},this.setEffects=function(L){I=L,D=I.length>0&&I[0].isRenderPass===!0;const O=d.width,M=d.height;I.length>0&&h===null&&(h=new la(O,M,{type:ca,depthBuffer:!1,stencilBuffer:!1}),_=new la(O,M,{type:ca,depthBuffer:!1,stencilBuffer:!1}));const w=u===!0&&I.some(J=>J.needsDepthTexture===!0);w!==(d.depthTexture!==null)&&(w===!0&&p===null&&(p=new co(O,M),f===!0&&(p.format=xr,p.type=uo)),d.dispose(),d.depthTexture=w?p:null,d.resolveDepthBuffer=w,d.storeMultisampledDepthBuffer=w);for(let J=0;J<I.length;J++){const B=I[J];B.setSize&&B.setSize(O,M),w&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(p)}},this.begin=function(L,O){if(y||L.toneMapping===Oa&&I.length===0)return!1;if(C=O,O!==null){const M=O.width,w=O.height;(d.width!==M||d.height!==w)&&this.setSize(M,w)}return D===!1&&L.setRenderTarget(d),x=L.toneMapping,L.toneMapping=Oa,!0},this.hasRenderPass=function(){return D},this.end=function(L,O){L.toneMapping=x,y=!0;let M=d,w=h;for(let J=0;J<I.length;J++){const B=I[J];B.enabled!==!1&&(B.render(L,w,M,O),B.needsSwap!==!1&&(M=w,w=w===h?_:h))}if(T!==L.outputColorSpace||U!==L.toneMapping){T=L.outputColorSpace,U=L.toneMapping,g.defines={},Ae.getTransfer(T)===Xe&&(g.defines.SRGB_TRANSFER="");const J=Y1[U];J&&(g.defines[J]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=M.texture,L.setRenderTarget(C),L.render(v,E),C=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),_!==null&&_.dispose(),S.dispose(),g.dispose()}}const JS=new Vn,jS=new co(1,1),$S=new XS(1),tx=new IS,ex=new hT,nx=new VS,Hv=[],Gv=[],Vv=new Float32Array(16),Xv=new Float32Array(9),kv=new Float32Array(4);function mo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const u=e*i;let f=Hv[u];if(f===void 0&&(f=new Float32Array(u),Hv[u]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function Mn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Ic(o,e){let i=Gv[e];i===void 0&&(i=new Int32Array(e),Gv[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function K1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function Q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function J1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Mn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function j1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function $1(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(Mn(i,s))return;kv.set(s),o.uniformMatrix2fv(this.addr,!1,kv),yn(i,s)}}function tR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(Mn(i,s))return;Xv.set(s),o.uniformMatrix3fv(this.addr,!1,Xv),yn(i,s)}}function eR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(Mn(i,s))return;Vv.set(s),o.uniformMatrix4fv(this.addr,!1,Vv),yn(i,s)}}function nR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function iR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function aR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function rR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function sR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function oR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function lR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function uR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function zc(o){return o.version===0&&(o.compareFunction=NS,o.needsUpdate=!0),o}function cR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?f=zc(jS):f=JS,i.setTexture2D(e||f,u)}function fR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture3D(e||ex,u)}function dR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=zc($S):f=nx,i.setTextureCube(e||f,u)}function hR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture2DArray(e||tx,u)}function pR(o){switch(o){case 5126:return K1;case 35664:return Q1;case 35665:return J1;case 35666:return j1;case 35674:return $1;case 35675:return tR;case 35676:return eR;case 5124:case 35670:return nR;case 35667:case 35671:return iR;case 35668:case 35672:return aR;case 35669:case 35673:return rR;case 5125:return sR;case 36294:return oR;case 36295:return lR;case 36296:return uR;case 35678:case 36198:case 36298:case 36306:case 35682:return cR;case 35679:case 36299:case 36307:return fR;case 35680:case 36300:case 36308:case 36293:return dR;case 36289:case 36303:case 36311:case 36292:return hR}}function mR(o,e){o.uniform1fv(this.addr,e)}function gR(o,e){const i=mo(e,this.size,2);o.uniform2fv(this.addr,i)}function _R(o,e){const i=mo(e,this.size,3);o.uniform3fv(this.addr,i)}function vR(o,e){const i=mo(e,this.size,4);o.uniform4fv(this.addr,i)}function SR(o,e){const i=mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function xR(o,e){const i=mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function MR(o,e){const i=mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function yR(o,e){o.uniform1iv(this.addr,e)}function ER(o,e){o.uniform2iv(this.addr,e)}function TR(o,e){o.uniform3iv(this.addr,e)}function bR(o,e){o.uniform4iv(this.addr,e)}function AR(o,e){o.uniform1uiv(this.addr,e)}function RR(o,e){o.uniform2uiv(this.addr,e)}function CR(o,e){o.uniform3uiv(this.addr,e)}function wR(o,e){o.uniform4uiv(this.addr,e)}function DR(o,e,i){const s=this.cache,u=e.length,f=Ic(i,u);Mn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=zc(jS):d=JS;for(let h=0;h!==u;++h)i.setTexture2D(e[h]||d,f[h])}function NR(o,e,i){const s=this.cache,u=e.length,f=Ic(i,u);Mn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));for(let d=0;d!==u;++d)i.setTexture3D(e[d]||ex,f[d])}function UR(o,e,i){const s=this.cache,u=e.length,f=Ic(i,u);Mn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=zc($S):d=nx;for(let h=0;h!==u;++h)i.setTextureCube(e[h]||d,f[h])}function LR(o,e,i){const s=this.cache,u=e.length,f=Ic(i,u);Mn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));for(let d=0;d!==u;++d)i.setTexture2DArray(e[d]||tx,f[d])}function OR(o){switch(o){case 5126:return mR;case 35664:return gR;case 35665:return _R;case 35666:return vR;case 35674:return SR;case 35675:return xR;case 35676:return MR;case 5124:case 35670:return yR;case 35667:case 35671:return ER;case 35668:case 35672:return TR;case 35669:case 35673:return bR;case 5125:return AR;case 36294:return RR;case 36295:return CR;case 36296:return wR;case 35678:case 36198:case 36298:case 36306:case 35682:return DR;case 35679:case 36299:case 36307:return NR;case 35680:case 36300:case 36308:case 36293:return UR;case 36289:case 36303:case 36311:case 36292:return LR}}class PR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=pR(i.type)}}class IR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=OR(i.type)}}class zR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(e,i[h.id],s)}}}const Bh=/(\w+)(\])?(\[|\.)?/g;function Wv(o,e){o.seq.push(e),o.map[e.id]=e}function FR(o,e,i){const s=o.name,u=s.length;for(Bh.lastIndex=0;;){const f=Bh.exec(s),d=Bh.lastIndex;let h=f[1];const _=f[2]==="]",p=f[3];if(_&&(h=h|0),p===void 0||p==="["&&d+2===u){Wv(i,p===void 0?new PR(h,o,e):new IR(h,o,e));break}else{let g=i.map[h];g===void 0&&(g=new zR(h),Wv(i,g)),i=g}}}class bc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=e.getActiveUniform(i,d),_=e.getUniformLocation(i,h.name);FR(h,_,this)}const u=[],f=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?u.push(d):f.push(d);u.length>0&&(this.seq=u.concat(f))}setValue(e,i,s,u){const f=this.map[i];f!==void 0&&f.setValue(e,s,u)}setOptional(e,i,s){const u=i[s];u!==void 0&&this.setValue(e,s,u)}static upload(e,i,s,u){for(let f=0,d=i.length;f!==d;++f){const h=i[f],_=s[h.id];_.needsUpdate!==!1&&h.setValue(e,_.value,u)}}static seqWithValue(e,i){const s=[];for(let u=0,f=e.length;u!==f;++u){const d=e[u];d.id in i&&s.push(d)}return s}}function qv(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const BR=37297;let HR=0;function GR(o,e){const i=o.split(`
`),s=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const Yv=new ue;function VR(o){Ae._getMatrix(Yv,Ae.workingColorSpace,o);const e=`mat3( ${Yv.elements.map(i=>i.toFixed(4))} )`;switch(Ae.getTransfer(o)){case wc:return[e,"LinearTransferOETF"];case Xe:return[e,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Zv(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+GR(o.getShaderSource(e),h)}else return f}function XR(o,e){const i=VR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const kR={[pS]:"Linear",[mS]:"Reinhard",[gS]:"Cineon",[_S]:"ACESFilmic",[SS]:"AgX",[xS]:"Neutral",[vS]:"Custom"};function WR(o,e){const i=kR[e];return i===void 0?(oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const _c=new ct;function qR(){Ae.getLuminanceCoefficients(_c);const o=_c.x.toFixed(4),e=_c.y.toFixed(4),i=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function ZR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function KR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(e,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function _l(o){return o!==""}function Kv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cp(o){return o.replace(QR,JR)}function JR(o,e){const i=ge[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cp(i)}const jR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jv(o){return o.replace(jR,$R)}function $R(o,e,i,s){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function jv(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const t3={[Sc]:"SHADOWMAP_TYPE_PCF",[gl]:"SHADOWMAP_TYPE_VSM"};function e3(o){return t3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const n3={[yl]:"ENVMAP_MODE_REFRACTION"};function i3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":n3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const a3={[hS]:"ENVMAP_BLENDING_MULTIPLY",[NE]:"ENVMAP_BLENDING_MIX",[UE]:"ENVMAP_BLENDING_ADD"};function r3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":a3[o.combine]||"ENVMAP_BLENDING_NONE"}function s3(o,e,i,s){const u=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const _=e3(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=i3(i),g=r3(i),v=YR(i),E=ZR(f),T=u.createProgram();let U,y,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(U=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(_l).join(`
`),U.length>0&&(U+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(_l).join(`
`),y.length>0&&(y+=`
`)):(U=[jv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+_:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),y=[jv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+S:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+_:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Oa?"#define TONE_MAPPING":"",i.toneMapping!==Oa?ge.tonemapping_pars_fragment:"",i.toneMapping!==Oa?WR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,XR("linearToOutputTexel",i.outputColorSpace),qR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(_l).join(`
`)),d=Cp(d),d=Kv(d,i),d=Qv(d,i),h=Cp(h),h=Kv(h,i),h=Qv(h,i),d=Jv(d),h=Jv(h),i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,U=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,y=["#define varying in",i.glslVersion===dv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===dv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const C=x+U+d,I=x+y+h,D=qv(u,u.VERTEX_SHADER,C),L=qv(u,u.FRAGMENT_SHADER,I);u.attachShader(T,D),u.attachShader(T,L),i.index0AttributeName!==void 0?u.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&u.bindAttribLocation(T,0,"position"),u.linkProgram(T);function O(B){if(o.debug.checkShaderErrors){const W=u.getProgramInfoLog(T)||"",j=u.getShaderInfoLog(D)||"",dt=u.getShaderInfoLog(L)||"",X=W.trim(),it=j.trim(),k=dt.trim();let H=!0,ot=!0;if(u.getProgramParameter(T,u.LINK_STATUS)===!1)if(H=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,T,D,L);else{const $=Zv(u,D,"vertex"),lt=Zv(u,L,"fragment");Le("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(T,u.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+X+`
`+$+`
`+lt)}else X!==""?oe("WebGLProgram: Program Info Log:",X):(it===""||k==="")&&(ot=!1);ot&&(B.diagnostics={runnable:H,programLog:X,vertexShader:{log:it,prefix:U},fragmentShader:{log:k,prefix:y}})}u.deleteShader(D),u.deleteShader(L),M=new bc(u,T),w=KR(u,T)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let J=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return J===!1&&(J=u.getProgramParameter(T,BR)),J},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=HR++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=D,this.fragmentShader=L,this}let o3=0;class l3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const u=this._getShaderCacheForMaterial(e);return u.has(i)===!1&&(u.add(i),i.usedTimes++),u.has(s)===!1&&(u.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new u3(e),i.set(e,s)),s}}class u3{constructor(e){this.id=o3++,this.code=e,this.usedTimes=0}}function c3(o){return o===jr||o===Ac||o===Rc}function f3(o,e,i,s,u,f){const d=new zS,h=new l3,_=new Set,p=[],S=new Map,g=s.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(M){return _.add(M),M===0?"uv":`uv${M}`}function T(M,w,J,B,W,j){const dt=B.fog,X=W.geometry,it=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?B.environment:null,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,H=e.get(M.envMap||it,k),ot=v[M.type];let $=s.precision;M.precision!==null&&($=s.getMaxPrecision(M.precision),$!==M.precision&&oe("WebGLProgram.getParameters:",M.precision,"not supported, using",$,"instead."));const lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xt=lt!==void 0?lt.length:0;let Vt=0;X.morphAttributes.position!==void 0&&(Vt=1),X.morphAttributes.normal!==void 0&&(Vt=2),X.morphAttributes.color!==void 0&&(Vt=3);let $t,N,Q,vt;if(ot){const Ht=ra[ot];$t=Ht.vertexShader,N=Ht.fragmentShader}else{$t=M.vertexShader,N=M.fragmentShader;const Ht=h.getVertexShaderStage(M),De=h.getFragmentShaderStage(M);h.update(M,Ht,De),Q=Ht.id,vt=De.id}const yt=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Bt=W.isInstancedMesh===!0,te=W.isBatchedMesh===!0,Mt=!!M.map,Gt=!!M.matcap,Se=!!H,me=Se&&H.isPMREMTexture===!0,je=!!M.aoMap,Pe=!!M.lightMap,we=!!M.bumpMap&&M.wireframe===!1,ne=!!M.normalMap,cn=!!M.displacementMap,$e=!!M.emissiveMap,fn=!!M.metalnessMap,Cn=!!M.roughnessMap,wn=M.anisotropy>0,q=M.clearcoat>0,Fn=M.diffuseRoughness>0,Fe=M.dispersion>0,We=M.retroreflectivity>0,It=M.iridescence>0,qe=M.sheen>0,jt=M.transmission>0,re=wn&&!!M.anisotropyMap,P=q&&!!M.clearcoatMap,b=q&&!!M.clearcoatNormalMap,et=q&&!!M.clearcoatRoughnessMap,bt=Fn&&!!M.diffuseRoughnessMap,St=It&&!!M.iridescenceMap,wt=It&&!!M.iridescenceThicknessMap,Ot=qe&&!!M.sheenColorMap,ft=qe&&!!M.sheenRoughnessMap,mt=!!M.specularMap,Dt=!!M.specularColorMap,F=!!M.specularIntensityMap,pt=jt&&!!M.transmissionMap,ht=jt&&!!M.thicknessMap,Nt=!!M.gradientMap,At=!!M.alphaMap,Ut=M.alphaTest>0,Qt=!!M.alphaHash,ee=!!M.extensions;let Tt=Oa;M.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Tt=o.toneMapping);const Wt=me?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ce={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:$t,fragmentShader:N,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:vt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:$,batching:te,batchingColor:te&&W._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&W.instanceColor!==null,instancingMorph:Bt&&W.morphTexture!==null,outputColorSpace:yt===null?o.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Mt,matcap:Gt,envMap:Se,envMapMode:Se&&H.mapping,envMapPMREM:me,envMapMaxLod:me?Wt.length-1:null,envMapSize:me?Wt[0].width:null,aoMap:je,lightMap:Pe,bumpMap:we,normalMap:ne,displacementMap:cn,emissiveMap:$e,normalMapObjectSpace:ne&&M.normalMapType===PE,normalMapTangentSpace:ne&&M.normalMapType===fv,packedNormalMap:ne&&M.normalMapType===fv&&c3(M.normalMap.format),metalnessMap:fn,roughnessMap:Cn,anisotropy:wn,anisotropyMap:re,clearcoat:q,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:et,diffuseRoughness:Fn,diffuseRoughnessMap:bt,dispersion:Fe,retroreflection:We,iridescence:It,iridescenceMap:St,iridescenceThicknessMap:wt,sheen:qe,sheenColorMap:Ot,sheenRoughnessMap:ft,specularMap:mt,specularColorMap:Dt,specularIntensityMap:F,transmission:jt,transmissionMap:pt,thicknessMap:ht,gradientMap:Nt,opaque:M.transparent===!1&&M.blending===vl&&M.alphaToCoverage===!1,alphaMap:At,alphaTest:Ut,alphaHash:Qt,combine:M.combine,mapUv:Mt&&E(M.map.channel),aoMapUv:je&&E(M.aoMap.channel),lightMapUv:Pe&&E(M.lightMap.channel),bumpMapUv:we&&E(M.bumpMap.channel),normalMapUv:ne&&E(M.normalMap.channel),displacementMapUv:cn&&E(M.displacementMap.channel),emissiveMapUv:$e&&E(M.emissiveMap.channel),metalnessMapUv:fn&&E(M.metalnessMap.channel),roughnessMapUv:Cn&&E(M.roughnessMap.channel),anisotropyMapUv:re&&E(M.anisotropyMap.channel),clearcoatMapUv:P&&E(M.clearcoatMap.channel),clearcoatNormalMapUv:b&&E(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&E(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&E(M.diffuseRoughnessMap.channel),iridescenceMapUv:St&&E(M.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&E(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&E(M.sheenColorMap.channel),sheenRoughnessMapUv:ft&&E(M.sheenRoughnessMap.channel),specularMapUv:mt&&E(M.specularMap.channel),specularColorMapUv:Dt&&E(M.specularColorMap.channel),specularIntensityMapUv:F&&E(M.specularIntensityMap.channel),transmissionMapUv:pt&&E(M.transmissionMap.channel),thicknessMapUv:ht&&E(M.thicknessMap.channel),alphaMapUv:At&&E(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ne||wn),vertexNormals:!!X.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!X.attributes.uv&&(Mt||At),fog:!!dt,useFog:M.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||X.attributes.normal===void 0&&ne===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Et,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Vt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:j.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&J.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Mt&&M.map.isVideoTexture===!0&&Ae.getTransfer(M.map.colorSpace)===Xe,decodeVideoTextureEmissive:$e&&M.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(M.emissiveMap.colorSpace)===Xe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ua,flipSided:M.side===ei,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ee&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&M.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ce.vertexUv1s=_.has(1),ce.vertexUv2s=_.has(2),ce.vertexUv3s=_.has(3),_.clear(),ce}function U(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const J in M.defines)w.push(J),w.push(M.defines[J]);return M.isRawShaderMaterial===!1&&(y(w,M),x(w,M),w.push(o.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function y(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){d.disableAll(),w.instancing&&d.enable(0),w.instancingColor&&d.enable(1),w.instancingMorph&&d.enable(2),w.matcap&&d.enable(3),w.envMap&&d.enable(4),w.normalMapObjectSpace&&d.enable(5),w.normalMapTangentSpace&&d.enable(6),w.clearcoat&&d.enable(7),w.iridescence&&d.enable(8),w.alphaTest&&d.enable(9),w.vertexColors&&d.enable(10),w.vertexAlphas&&d.enable(11),w.vertexUv1s&&d.enable(12),w.vertexUv2s&&d.enable(13),w.vertexUv3s&&d.enable(14),w.vertexTangents&&d.enable(15),w.anisotropy&&d.enable(16),w.alphaHash&&d.enable(17),w.batching&&d.enable(18),w.dispersion&&d.enable(19),w.retroreflection&&d.enable(24),w.diffuseRoughness&&d.enable(25),w.batchingColor&&d.enable(20),w.gradientMap&&d.enable(21),w.packedNormalMap&&d.enable(22),w.vertexNormals&&d.enable(23),M.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),w.numLightProbeGrids>0&&d.enable(22),w.hasPositionAttribute&&d.enable(23),M.push(d.mask)}function C(M){const w=v[M.type];let J;if(w){const B=ra[w];J=LT.clone(B.uniforms)}else J=M.uniforms;return J}function I(M,w){let J=S.get(w);return J!==void 0?++J.usedTimes:(J=new s3(o,w,M,u),p.push(J),S.set(w,J)),J}function D(M){if(--M.usedTimes===0){const w=p.indexOf(M);p[w]=p[p.length-1],p.pop(),S.delete(M.cacheKey),M.destroy()}}function L(M){h.remove(M)}function O(){h.dispose()}return{getParameters:T,getProgramCacheKey:U,getUniforms:C,acquireProgram:I,releaseProgram:D,releaseShaderCache:L,programs:p,dispose:O}}function d3(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,_){o.get(d)[h]=_}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:u,dispose:f}}function h3(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function $v(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function tS(){const o=[];let e=0;const i=[],s=[],u=[];function f(){e=0,i.length=0,s.length=0,u.length=0}function d(v){let E=0;return v.isInstancedMesh&&(E+=2),v.isSkinnedMesh&&(E+=1),E}function h(v,E,T,U,y,x){let C=o[e];return C===void 0?(C={id:v.id,object:v,geometry:E,material:T,materialVariant:d(v),groupOrder:U,renderOrder:v.renderOrder,z:y,group:x},o[e]=C):(C.id=v.id,C.object=v,C.geometry=E,C.material=T,C.materialVariant=d(v),C.groupOrder=U,C.renderOrder=v.renderOrder,C.z=y,C.group=x),e++,C}function _(v,E,T,U,y,x,C){C.reversedDepth===!0&&(y=-y);const I=h(v,E,T,U,y,x);T.transmission>0?s.push(I):T.transparent===!0?u.push(I):i.push(I)}function p(v,E,T,U,y,x){const C=h(v,E,T,U,y,x);T.transmission>0?s.unshift(C):T.transparent===!0?u.unshift(C):i.unshift(C)}function S(v,E){i.length>1&&i.sort(v||h3),s.length>1&&s.sort(E||$v),u.length>1&&u.sort(E||$v)}function g(){for(let v=e,E=o.length;v<E;v++){const T=o[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:u,init:f,push:_,unshift:p,finish:g,sort:S}}function p3(){let o=new WeakMap;function e(s,u){const f=o.get(s);let d;return f===void 0?(d=new tS,o.set(s,[d])):u>=f.length?(d=new tS,f.push(d)):d=f[u],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function m3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new ct,color:new ze};break;case"SpotLight":i={position:new ct,direction:new ct,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ct,color:new ze,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ct,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":i={color:new ze,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return o[e.id]=i,i}}}function g3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let _3=0;function v3(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function S3(o){const e=new m3,i=g3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new ct);const u=new ct,f=new hn,d=new hn;function h(p){let S=0,g=0,v=0;for(let j=0;j<9;j++)s.probe[j].set(0,0,0);let E=0,T=0,U=0,y=0,x=0,C=0,I=0,D=0,L=0,O=0,M=0,w=0,J=0,B=0;p.sort(v3);for(let j=0,dt=p.length;j<dt;j++){const X=p[j],it=X.color,k=X.intensity,H=X.distance;let ot=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===jr?ot=X.shadow.map.texture:ot=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)S+=it.r*k,g+=it.g*k,v+=it.b*k;else if(X.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(X.sh.coefficients[$],k);B++}else if(X.isSunLight){const $=e.get(X);if($.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const lt=X.shadow,xt=i.get(X);xt.shadowIntensity=lt.intensity,xt.shadowBias=lt.bias,xt.shadowNormalBias=lt.normalBias,xt.shadowRadius=lt.radius,xt.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),s.sunShadow[T]=xt,s.sunShadowMap[T]=ot;const Vt=lt.getViewportCount();for(let $t=0;$t<Vt;$t++)s.sunShadowMatrix[U+$t]=lt.getMatrix($t),s.sunShadowCascade[U+$t]=lt._cascadeData[$t];U+=Vt,T++}s.sun[E]=$,E++}else if(X.isDirectionalLight){const $=e.get(X);if($.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const lt=X.shadow,xt=i.get(X);xt.shadowIntensity=lt.intensity,xt.shadowBias=lt.bias,xt.shadowNormalBias=lt.normalBias,xt.shadowRadius=lt.radius,xt.shadowMapSize=lt.mapSize,s.directionalShadow[y]=xt,s.directionalShadowMap[y]=ot,s.directionalShadowMatrix[y]=X.shadow.matrix,L++}s.directional[y]=$,y++}else if(X.isSpotLight){const $=e.get(X);$.position.setFromMatrixPosition(X.matrixWorld),$.color.copy(it).multiplyScalar(k),$.distance=H,$.coneCos=Math.cos(X.angle),$.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),$.decay=X.decay,s.spot[C]=$;const lt=X.shadow;if(X.map&&(s.spotLightMap[w]=X.map,w++,lt.updateMatrices(X),X.castShadow&&J++),s.spotLightMatrix[C]=lt.matrix,X.castShadow){const xt=i.get(X);xt.shadowIntensity=lt.intensity,xt.shadowBias=lt.bias,xt.shadowNormalBias=lt.normalBias,xt.shadowRadius=lt.radius,xt.shadowMapSize=lt.mapSize,s.spotShadow[C]=xt,s.spotShadowMap[C]=ot,M++}C++}else if(X.isRectAreaLight){const $=e.get(X);$.color.copy(it).multiplyScalar(k),$.halfWidth.set(X.width*.5,0,0),$.halfHeight.set(0,X.height*.5,0),s.rectArea[I]=$,I++}else if(X.isPointLight){const $=e.get(X);if($.color.copy(X.color).multiplyScalar(X.intensity),$.distance=X.distance,$.decay=X.decay,X.castShadow){const lt=X.shadow,xt=i.get(X);xt.shadowIntensity=lt.intensity,xt.shadowBias=lt.bias,xt.shadowNormalBias=lt.normalBias,xt.shadowRadius=lt.radius,xt.shadowMapSize=lt.mapSize,xt.shadowCameraNear=lt.camera.near,xt.shadowCameraFar=lt.camera.far,s.pointShadow[x]=xt,s.pointShadowMap[x]=ot,s.pointShadowMatrix[x]=X.shadow.matrix,O++}s.point[x]=$,x++}else if(X.isHemisphereLight){const $=e.get(X);$.skyColor.copy(X.color).multiplyScalar(k),$.groundColor.copy(X.groundColor).multiplyScalar(k),s.hemi[D]=$,D++}}I>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Xt.LTC_FLOAT_1,s.rectAreaLTC2=Xt.LTC_FLOAT_2):(s.rectAreaLTC1=Xt.LTC_HALF_1,s.rectAreaLTC2=Xt.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=g,s.ambient[2]=v;const W=s.hash;(W.sunLength!==E||W.directionalLength!==y||W.pointLength!==x||W.spotLength!==C||W.rectAreaLength!==I||W.hemiLength!==D||W.numSunShadows!==T||W.numDirectionalShadows!==L||W.numPointShadows!==O||W.numSpotShadows!==M||W.numSpotMaps!==w||W.numLightProbes!==B)&&(s.sun.length=E,s.directional.length=y,s.spot.length=C,s.rectArea.length=I,s.point.length=x,s.hemi.length=D,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=U,s.sunShadowCascade.length=U,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.directionalShadowMatrix.length=L,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=M,s.spotShadowMap.length=M,s.spotLightMatrix.length=M+w-J,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=J,s.numLightProbes=B,W.sunLength=E,W.directionalLength=y,W.pointLength=x,W.spotLength=C,W.rectAreaLength=I,W.hemiLength=D,W.numSunShadows=T,W.numDirectionalShadows=L,W.numPointShadows=O,W.numSpotShadows=M,W.numSpotMaps=w,W.numLightProbes=B,s.version=_3++)}function _(p,S){let g=0,v=0,E=0,T=0,U=0,y=0;const x=S.matrixWorldInverse;for(let C=0,I=p.length;C<I;C++){const D=p[C];if(D.isSunLight){const L=s.sun[g];L.direction.setFromMatrixPosition(D.matrixWorld),L.direction.transformDirection(x),g++}else if(D.isDirectionalLight){const L=s.directional[v];L.direction.setFromMatrixPosition(D.matrixWorld),u.setFromMatrixPosition(D.target.matrixWorld),L.direction.sub(u),L.direction.transformDirection(x),v++}else if(D.isSpotLight){const L=s.spot[T];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(x),L.direction.setFromMatrixPosition(D.matrixWorld),u.setFromMatrixPosition(D.target.matrixWorld),L.direction.sub(u),L.direction.transformDirection(x),T++}else if(D.isRectAreaLight){const L=s.rectArea[U];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(x),d.identity(),f.copy(D.matrixWorld),f.premultiply(x),d.extractRotation(f),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),L.halfWidth.applyMatrix4(d),L.halfHeight.applyMatrix4(d),U++}else if(D.isPointLight){const L=s.point[E];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(x),E++}else if(D.isHemisphereLight){const L=s.hemi[y];L.direction.setFromMatrixPosition(D.matrixWorld),L.direction.transformDirection(x),y++}}}return{setup:h,setupView:_,state:s}}function eS(o){const e=new S3(o),i=[],s=[],u=[];function f(g){S.camera=g,i.length=0,s.length=0,u.length=0}function d(g){g.isLightProbeGrid?u.push(g):i.push(g)}function h(g){s.push(g)}function _(){e.setup(i),u.sort((g,v)=>g.priority-v.priority||g.id-v.id)}function p(g){e.setupView(i,g)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:u,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:S,setupLights:_,setupLightsView:p,pushLight:d,pushShadow:h}}function x3(o){let e=new WeakMap;function i(u,f=0){const d=e.get(u);let h;return d===void 0?(h=new eS(o),e.set(u,[h])):f>=d.length?(h=new eS(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const M3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,E3=[new ct(1,0,0),new ct(-1,0,0),new ct(0,1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1)],T3=[new ct(0,-1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1),new ct(0,-1,0),new ct(0,-1,0)],nS=new hn,ml=new ct,Hh=new ct;function b3(o,e,i){let s=new Nc;const u=new Oe,f=new Oe,d=new un,h=new zT,_=new FT,p={},S=i.maxTextureSize,g={[Jr]:ei,[ei]:Jr,[Ua]:Ua},v=new ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:M3,fragmentShader:y3}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const T=new Er;T.setAttribute("position",new Qr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const U=new yr(T,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let x=this.type;this.render=function(O,M,w){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||O.length===0)return;this.type===dE&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sc);const J=o.getRenderTarget(),B=o.getActiveCubeFace(),W=o.getActiveMipmapLevel(),j=o.state;j.setBlending(so),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const dt=x!==this.type;dt&&M.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(it=>it.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,it=O.length;X<it;X++){const k=O[X],H=k.shadow;if(H===void 0){oe("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;u.copy(H.mapSize);const ot=H.getFrameExtents();u.multiply(ot),f.copy(H.mapSize),(u.x>S||u.y>S)&&(u.x>S&&(f.x=Math.floor(S/ot.x),u.x=f.x*ot.x,H.mapSize.x=f.x),u.y>S&&(f.y=Math.floor(S/ot.y),u.y=f.y*ot.y,H.mapSize.y=f.y));const $=o.state.buffers.depth.getReversed();if(H.camera._reversedDepth=$,H.map===null||dt===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===gl){if(k.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new la(u.x,u.y,{format:jr,type:ca,minFilter:ti,magFilter:ti,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new co(u.x,u.y,sa),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=Mr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zn,H.map.depthTexture.magFilter=zn}else k.isPointLight?(H.map=new kp(u.x),H.map.depthTexture=new XS(u.x,ua)):(H.map=new la(u.x,u.y),H.map.depthTexture=new co(u.x,u.y,ua)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=Mr,this.type===Sc?(H.map.depthTexture.compareFunction=$?DS:wS,H.map.depthTexture.minFilter=ti,H.map.depthTexture.magFilter=ti):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zn,H.map.depthTexture.magFilter=zn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==u.x||H.map.height!==u.y)&&H.map.setSize(u.x,u.y);const lt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();k.isPointLight!==!0&&H.updateMatrices(k,w);const xt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let Vt=0;Vt<lt;Vt++){const $t=H.getCamera(Vt);if(k.isPointLight){const N=H.camera,Q=H.matrix,vt=k.distance||N.far;vt!==N.far&&(N.far=vt,N.updateProjectionMatrix()),ml.setFromMatrixPosition(k.matrixWorld),N.position.copy(ml),Hh.copy(N.position),Hh.add(E3[Vt]),N.up.copy(T3[Vt]),N.lookAt(Hh),N.updateMatrixWorld(),Q.makeTranslation(-ml.x,-ml.y,-ml.z),nS.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),H._frustum.setFromProjectionMatrix(nS,N.coordinateSystem,N.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)o.setRenderTarget(H.map,Vt),o.clear();else{Vt===0&&(o.setRenderTarget(H.map),o.clear());const N=H.getViewport(Vt);d.set(f.x*N.x,f.y*N.y,f.x*N.z,f.y*N.w),j.viewport(d)}s=H.getFrustum(Vt),D(M,w,$t,k,xt,this.type)}H.isPointLightShadow!==!0&&this.type===gl&&C(H,w),H.needsUpdate=!1}x=this.type,y.needsUpdate=!1,o.setRenderTarget(J,B,W)};function C(O,M){const w=e.update(U);v.defines.VSM_SAMPLES!==O.blurSamples&&(v.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null?O.mapPass=new la(u.x,u.y,{format:jr,type:ca}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),v.uniforms.shadow_pass.value=O.map.depthTexture,v.uniforms.resolution.value.set(O.map.width,O.map.height),v.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(M,null,w,v,U,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value.set(O.map.width,O.map.height),E.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(M,null,w,E,U,null)}function I(O,M,w,J){let B=null;const W=w.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(W!==void 0)B=W;else if(B=w.isPointLight===!0?_:h,o.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const j=B.uuid,dt=M.uuid;let X=p[j];X===void 0&&(X={},p[j]=X);let it=X[dt];it===void 0&&(it=B.clone(),X[dt]=it,M.addEventListener("dispose",L)),B=it}if(B.visible=M.visible,B.wireframe=M.wireframe,J===gl?B.side=M.shadowSide!==null?M.shadowSide:M.side:B.side=M.shadowSide!==null?M.shadowSide:g[M.side],B.alphaMap=M.alphaMap,B.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,B.map=M.map,B.clipShadows=M.clipShadows,B.clippingPlanes=M.clippingPlanes,B.clipIntersection=M.clipIntersection,B.displacementMap=M.displacementMap,B.displacementScale=M.displacementScale,B.displacementBias=M.displacementBias,B.wireframeLinewidth=M.wireframeLinewidth,B.linewidth=M.linewidth,w.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const j=o.properties.get(B);j.light=w}return B}function D(O,M,w,J,B,W){if(O.visible===!1)return;if(O.layers.test(B)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&W===gl)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,O.matrixWorld);const X=e.update(O),it=O.material;if(Array.isArray(it)){const k=X.groups;for(let H=0,ot=k.length;H<ot;H++){const $=k[H],lt=it[$.materialIndex];if(lt&&lt.visible){const xt=I(O,lt,J,W);O.onBeforeShadow(o,O,M,w,X,xt,$),o.renderBufferDirect(w,null,X,xt,O,$),O.onAfterShadow(o,O,M,w,X,xt,$)}}}else if(it.visible){const k=I(O,it,J,W);O.onBeforeShadow(o,O,M,w,X,k,null),o.renderBufferDirect(w,null,X,k,O,null),O.onAfterShadow(o,O,M,w,X,k,null)}}const dt=O.children;for(let X=0,it=dt.length;X<it;X++)D(dt[X],M,w,J,B,W)}function L(O){O.target.removeEventListener("dispose",L);for(const w in p){const J=p[w],B=O.target.uuid;B in J&&(J[B].dispose(),delete J[B])}}}function A3(o,e){function i(){let F=!1;const pt=new un;let ht=null;const Nt=new un(0,0,0,0);return{setMask:function(At){ht!==At&&!F&&(o.colorMask(At,At,At,At),ht=At)},setLocked:function(At){F=At},setClear:function(At,Ut,Qt,ee,Tt){Tt===!0&&(At*=ee,Ut*=ee,Qt*=ee),pt.set(At,Ut,Qt,ee),Nt.equals(pt)===!1&&(o.clearColor(At,Ut,Qt,ee),Nt.copy(pt))},reset:function(){F=!1,ht=null,Nt.set(-1,0,0,0)}}}function s(){let F=!1,pt=!1,ht=null,Nt=null,At=null;return{setReversed:function(Ut){if(pt!==Ut){const Qt=e.get("EXT_clip_control");Ut?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),pt=Ut;const ee=At;At=null,this.setClear(ee)}},getReversed:function(){return pt},setTest:function(Ut){Ut?Et(o.DEPTH_TEST):Bt(o.DEPTH_TEST)},setMask:function(Ut){ht!==Ut&&!F&&(o.depthMask(Ut),ht=Ut)},setFunc:function(Ut){if(pt&&(Ut=qE[Ut]),Nt!==Ut){switch(Ut){case Vh:o.depthFunc(o.NEVER);break;case Xh:o.depthFunc(o.ALWAYS);break;case kh:o.depthFunc(o.LESS);break;case Ml:o.depthFunc(o.LEQUAL);break;case Wh:o.depthFunc(o.EQUAL);break;case qh:o.depthFunc(o.GEQUAL);break;case Yh:o.depthFunc(o.GREATER);break;case Zh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Nt=Ut}},setLocked:function(Ut){F=Ut},setClear:function(Ut){At!==Ut&&(At=Ut,pt&&(Ut=1-Ut),o.clearDepth(Ut))},reset:function(){F=!1,ht=null,Nt=null,At=null,pt=!1}}}function u(){let F=!1,pt=null,ht=null,Nt=null,At=null,Ut=null,Qt=null,ee=null,Tt=null;return{setTest:function(Wt){F||(Wt?Et(o.STENCIL_TEST):Bt(o.STENCIL_TEST))},setMask:function(Wt){pt!==Wt&&!F&&(o.stencilMask(Wt),pt=Wt)},setFunc:function(Wt,ce,Ht){(ht!==Wt||Nt!==ce||At!==Ht)&&(o.stencilFunc(Wt,ce,Ht),ht=Wt,Nt=ce,At=Ht)},setOp:function(Wt,ce,Ht){(Ut!==Wt||Qt!==ce||ee!==Ht)&&(o.stencilOp(Wt,ce,Ht),Ut=Wt,Qt=ce,ee=Ht)},setLocked:function(Wt){F=Wt},setClear:function(Wt){Tt!==Wt&&(o.clearStencil(Wt),Tt=Wt)},reset:function(){F=!1,pt=null,ht=null,Nt=null,At=null,Ut=null,Qt=null,ee=null,Tt=null}}}const f=new i,d=new s,h=new u;let _={};const p=new WeakMap;let S={},g={},v={},E=new WeakMap,T=[],U=null,y=!1,x=null,C=null,I=null,D=null,L=null,O=null,M=null,w=new ze(0,0,0),J=0,B=!1,W=null,j=null,dt=null,X=null,it=null;const k=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ot=0;const $=o.getParameter(o.VERSION);$.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec($)[1]),H=ot>=1):$.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=ot>=2);let lt=null,xt={};const Vt=o.getParameter(o.SCISSOR_BOX),$t=o.getParameter(o.VIEWPORT),N=new un().fromArray(Vt),Q=new un().fromArray($t);function vt(F,pt,ht,Nt){const At=new Uint8Array(4),Ut=o.createTexture();o.bindTexture(F,Ut),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<ht;Qt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(pt,0,o.RGBA,1,1,Nt,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(pt+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return Ut}const yt={};yt[o.TEXTURE_2D]=vt(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=vt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=vt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=vt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Et(o.DEPTH_TEST),d.setFunc(Ml),we(!1),ne(ov),Et(o.CULL_FACE),je(so);function Et(F){S[F]!==!0&&(o.enable(F),S[F]=!0)}function Bt(F){S[F]!==!1&&(o.disable(F),S[F]=!1)}function te(F,pt){return v[F]!==pt?(o.bindFramebuffer(F,pt),v[F]=pt,F===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=pt),F===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=pt),!0):!1}function Mt(F,pt){let ht=T,Nt=!1;if(F){ht=E.get(pt),ht===void 0&&(ht=[],E.set(pt,ht));const At=F.textures;if(ht.length!==At.length||ht[0]!==o.COLOR_ATTACHMENT0){for(let Ut=0,Qt=At.length;Ut<Qt;Ut++)ht[Ut]=o.COLOR_ATTACHMENT0+Ut;ht.length=At.length,Nt=!0}}else ht[0]!==o.BACK&&(ht[0]=o.BACK,Nt=!0);Nt&&o.drawBuffers(ht)}function Gt(F){return U!==F?(o.useProgram(F),U=F,!0):!1}const Se={[ro]:o.FUNC_ADD,[pE]:o.FUNC_SUBTRACT,[mE]:o.FUNC_REVERSE_SUBTRACT};Se[gE]=o.MIN,Se[_E]=o.MAX;const me={[vE]:o.ZERO,[SE]:o.ONE,[xE]:o.SRC_COLOR,[fS]:o.SRC_ALPHA,[AE]:o.SRC_ALPHA_SATURATE,[TE]:o.DST_COLOR,[yE]:o.DST_ALPHA,[ME]:o.ONE_MINUS_SRC_COLOR,[dS]:o.ONE_MINUS_SRC_ALPHA,[bE]:o.ONE_MINUS_DST_COLOR,[EE]:o.ONE_MINUS_DST_ALPHA,[RE]:o.CONSTANT_COLOR,[CE]:o.ONE_MINUS_CONSTANT_COLOR,[wE]:o.CONSTANT_ALPHA,[DE]:o.ONE_MINUS_CONSTANT_ALPHA};function je(F,pt,ht,Nt,At,Ut,Qt,ee,Tt,Wt){if(F===so){y===!0&&(Bt(o.BLEND),y=!1);return}if(y===!1&&(Et(o.BLEND),y=!0),F!==hE){if(F!==x||Wt!==B){if((C!==ro||L!==ro)&&(o.blendEquation(o.FUNC_ADD),C=ro,L=ro),Wt)switch(F){case vl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case lv:o.blendFunc(o.ONE,o.ONE);break;case uv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case cv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Le("WebGLState: Invalid blending: ",F);break}else switch(F){case vl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case lv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case uv:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cv:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",F);break}I=null,D=null,O=null,M=null,w.set(0,0,0),J=0,x=F,B=Wt}return}At=At||pt,Ut=Ut||ht,Qt=Qt||Nt,(pt!==C||At!==L)&&(o.blendEquationSeparate(Se[pt],Se[At]),C=pt,L=At),(ht!==I||Nt!==D||Ut!==O||Qt!==M)&&(o.blendFuncSeparate(me[ht],me[Nt],me[Ut],me[Qt]),I=ht,D=Nt,O=Ut,M=Qt),(ee.equals(w)===!1||Tt!==J)&&(o.blendColor(ee.r,ee.g,ee.b,Tt),w.copy(ee),J=Tt),x=F,B=!1}function Pe(F,pt){F.side===Ua?Bt(o.CULL_FACE):Et(o.CULL_FACE);let ht=F.side===ei;pt&&(ht=!ht),we(ht),F.blending===vl&&F.transparent===!1?je(so):je(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),f.setMask(F.colorWrite);const Nt=F.stencilWrite;h.setTest(Nt),Nt&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$e(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Et(o.SAMPLE_ALPHA_TO_COVERAGE):Bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function we(F){W!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),W=F)}function ne(F){F!==cE?(Et(o.CULL_FACE),F!==j&&(F===ov?o.cullFace(o.BACK):F===fE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Bt(o.CULL_FACE),j=F}function cn(F){F!==dt&&(H&&o.lineWidth(F),dt=F)}function $e(F,pt,ht){F?(Et(o.POLYGON_OFFSET_FILL),(X!==pt||it!==ht)&&(X=pt,it=ht,d.getReversed()&&(pt=-pt,ht=-ht),o.polygonOffset(pt,ht))):Bt(o.POLYGON_OFFSET_FILL)}function fn(F){F?Et(o.SCISSOR_TEST):Bt(o.SCISSOR_TEST)}function Cn(F){F===void 0&&(F=o.TEXTURE0+k-1),lt!==F&&(o.activeTexture(F),lt=F)}function wn(F,pt,ht){ht===void 0&&(lt===null?ht=o.TEXTURE0+k-1:ht=lt);let Nt=xt[ht];Nt===void 0&&(Nt={type:void 0,texture:void 0},xt[ht]=Nt),(Nt.type!==F||Nt.texture!==pt)&&(lt!==ht&&(o.activeTexture(ht),lt=ht),o.bindTexture(F,pt||yt[F]),Nt.type=F,Nt.texture=pt)}function q(){const F=xt[lt];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Fn(){try{o.compressedTexImage2D(...arguments)}catch(F){Le("WebGLState:",F)}}function Fe(){try{o.compressedTexImage3D(...arguments)}catch(F){Le("WebGLState:",F)}}function We(){try{o.texSubImage2D(...arguments)}catch(F){Le("WebGLState:",F)}}function It(){try{o.texSubImage3D(...arguments)}catch(F){Le("WebGLState:",F)}}function qe(){try{o.compressedTexSubImage2D(...arguments)}catch(F){Le("WebGLState:",F)}}function jt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){Le("WebGLState:",F)}}function re(){try{o.texStorage2D(...arguments)}catch(F){Le("WebGLState:",F)}}function P(){try{o.texStorage3D(...arguments)}catch(F){Le("WebGLState:",F)}}function b(){try{o.texImage2D(...arguments)}catch(F){Le("WebGLState:",F)}}function et(){try{o.texImage3D(...arguments)}catch(F){Le("WebGLState:",F)}}function bt(F){return g[F]!==void 0?g[F]:o.getParameter(F)}function St(F,pt){g[F]!==pt&&(o.pixelStorei(F,pt),g[F]=pt)}function wt(F){N.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),N.copy(F))}function Ot(F){Q.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),Q.copy(F))}function ft(F,pt){let ht=p.get(pt);ht===void 0&&(ht=new WeakMap,p.set(pt,ht));let Nt=ht.get(F);Nt===void 0&&(Nt=o.getUniformBlockIndex(pt,F.name),o.uniformBlockBinding(pt,Nt,Nt),ht.set(F,Nt))}function mt(F,pt,ht){const At=p.get(pt).get(F);_[At]!==ht&&(o.bindBufferBase(o.UNIFORM_BUFFER,At,ht),_[At]=ht)}function Dt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},g={},lt=null,xt={},v={},_={},E=new WeakMap,T=[],U=null,y=!1,x=null,C=null,I=null,D=null,L=null,O=null,M=null,w=new ze(0,0,0),J=0,B=!1,W=null,j=null,dt=null,X=null,it=null,N.set(0,0,o.canvas.width,o.canvas.height),Q.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:Et,disable:Bt,bindFramebuffer:te,drawBuffers:Mt,useProgram:Gt,setBlending:je,setMaterial:Pe,setFlipSided:we,setCullFace:ne,setLineWidth:cn,setPolygonOffset:$e,setScissorTest:fn,activeTexture:Cn,bindTexture:wn,unbindTexture:q,compressedTexImage2D:Fn,compressedTexImage3D:Fe,texImage2D:b,texImage3D:et,pixelStorei:St,getParameter:bt,updateUBOMapping:ft,uniformBlockBinding:mt,texStorage2D:re,texStorage3D:P,texSubImage2D:We,texSubImage3D:It,compressedTexSubImage2D:qe,compressedTexSubImage3D:jt,scissor:wt,viewport:Ot,reset:Dt}}function R3(o,e,i,s,u,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Oe,S=new WeakMap,g=new Set;let v;const E=new WeakMap,T=new Set,U=new FinalizationRegistry(P=>T.delete(P));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,b){return y?new OffscreenCanvas(P,b):Tl("canvas")}function C(P,b,et){let bt=1;const St=re(P);if((St.width>et||St.height>et)&&(bt=et/Math.max(St.width,St.height)),bt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const wt=Math.floor(bt*St.width),Ot=Math.floor(bt*St.height);v===void 0&&(v=x(wt,Ot));const ft=b?x(wt,Ot):v;return ft.width=wt,ft.height=Ot,ft.getContext("2d").drawImage(P,0,0,wt,Ot),oe("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+wt+"x"+Ot+")."),ft}else return"data"in P&&oe("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),P;return P}function I(P){return P.generateMipmaps}function D(P){o.generateMipmap(P)}function L(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(P,b,et,bt,St,wt=!1){if(P!==null){if(o[P]!==void 0)return o[P];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ot;bt&&(Ot=e.get("EXT_texture_norm16"),Ot||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=b;if(b===o.RED&&(et===o.FLOAT&&(ft=o.R32F),et===o.HALF_FLOAT&&(ft=o.R16F),et===o.UNSIGNED_BYTE&&(ft=o.R8),et===o.UNSIGNED_SHORT&&Ot&&(ft=Ot.R16_EXT),et===o.SHORT&&Ot&&(ft=Ot.R16_SNORM_EXT)),b===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.R8UI),et===o.UNSIGNED_SHORT&&(ft=o.R16UI),et===o.UNSIGNED_INT&&(ft=o.R32UI),et===o.BYTE&&(ft=o.R8I),et===o.SHORT&&(ft=o.R16I),et===o.INT&&(ft=o.R32I)),b===o.RG&&(et===o.FLOAT&&(ft=o.RG32F),et===o.HALF_FLOAT&&(ft=o.RG16F),et===o.UNSIGNED_BYTE&&(ft=o.RG8),et===o.UNSIGNED_SHORT&&Ot&&(ft=Ot.RG16_EXT),et===o.SHORT&&Ot&&(ft=Ot.RG16_SNORM_EXT)),b===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RG8UI),et===o.UNSIGNED_SHORT&&(ft=o.RG16UI),et===o.UNSIGNED_INT&&(ft=o.RG32UI),et===o.BYTE&&(ft=o.RG8I),et===o.SHORT&&(ft=o.RG16I),et===o.INT&&(ft=o.RG32I)),b===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),et===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),et===o.UNSIGNED_INT&&(ft=o.RGB32UI),et===o.BYTE&&(ft=o.RGB8I),et===o.SHORT&&(ft=o.RGB16I),et===o.INT&&(ft=o.RGB32I)),b===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),et===o.UNSIGNED_INT&&(ft=o.RGBA32UI),et===o.BYTE&&(ft=o.RGBA8I),et===o.SHORT&&(ft=o.RGBA16I),et===o.INT&&(ft=o.RGBA32I)),b===o.RGB&&(et===o.UNSIGNED_SHORT&&Ot&&(ft=Ot.RGB16_EXT),et===o.SHORT&&Ot&&(ft=Ot.RGB16_SNORM_EXT),et===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(ft=o.R11F_G11F_B10F)),b===o.RGBA){const mt=wt?wc:Ae.getTransfer(St);et===o.FLOAT&&(ft=o.RGBA32F),et===o.HALF_FLOAT&&(ft=o.RGBA16F),et===o.UNSIGNED_BYTE&&(ft=mt===Xe?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT&&Ot&&(ft=Ot.RGBA16_EXT),et===o.SHORT&&Ot&&(ft=Ot.RGBA16_SNORM_EXT),et===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ft}function M(P,b){let et;return P?b===null||b===ua||b===uo?et=o.DEPTH24_STENCIL8:b===sa?et=o.DEPTH32F_STENCIL8:b===El&&(et=o.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ua||b===uo?et=o.DEPTH_COMPONENT24:b===sa?et=o.DEPTH_COMPONENT32F:b===El&&(et=o.DEPTH_COMPONENT16),et}function w(P,b){return I(P)===!0||P.isFramebufferTexture&&P.minFilter!==zn&&P.minFilter!==ti?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function J(P){const b=new WeakRef(P);s.get(P).__ref=b,T.add(b),U.register(P,b,b)}function B(P){const b=s.get(P).__ref;b!==void 0&&(T.delete(b),U.unregister(b))}function W(P){dt(P.target)}function j(P){X(P.target)}function dt(P){P.removeEventListener("dispose",W),B(P),k(P),P.isVideoTexture&&S.delete(P),P.isHTMLTexture&&g.delete(P)}function X(P){P.removeEventListener("dispose",j),B(P),ot(P)}function it(){for(const P of T){const b=P.deref();b!==void 0&&(b.isRenderTarget===!0?X(b):dt(b))}T.clear(),g.clear()}function k(P){const b=s.get(P);if(b.__webglInit===void 0)return;const et=P.source,bt=E.get(et);if(bt){const St=bt[b.__cacheKey];St.usedTimes--,St.usedTimes===0&&H(P),Object.keys(bt).length===0&&E.delete(et)}s.remove(P)}function H(P){const b=s.get(P);o.deleteTexture(b.__webglTexture);const et=P.source,bt=E.get(et);delete bt[b.__cacheKey],d.memory.textures--}function ot(P){const b=s.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();const et=P.depthTexture;if(et&&et.renderTarget===P&&dt(et),P.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(b.__webglFramebuffer[St]))for(let wt=0;wt<b.__webglFramebuffer[St].length;wt++)o.deleteFramebuffer(b.__webglFramebuffer[St][wt]);else o.deleteFramebuffer(b.__webglFramebuffer[St]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[St])}else{if(Array.isArray(b.__webglFramebuffer))for(let St=0;St<b.__webglFramebuffer.length;St++)o.deleteFramebuffer(b.__webglFramebuffer[St]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let St=0;St<b.__webglColorRenderbuffer.length;St++)b.__webglColorRenderbuffer[St]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[St]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const bt=P.textures;for(let St=0,wt=bt.length;St<wt;St++){const Ot=s.get(bt[St]);Ot.__webglTexture&&(o.deleteTexture(Ot.__webglTexture),d.memory.textures--),s.remove(bt[St])}s.remove(P)}let $=0;function lt(){$=0}function xt(){return $}function Vt(P){$=P}function $t(){const P=$;return P>=u.maxTextures&&oe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+u.maxTextures),$+=1,P}function N(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function Q(P,b){const et=s.get(P);if(P.isVideoTexture&&qe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&et.__version!==P.version){const bt=P.image;if(bt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(et,P,b);return}}else P.isExternalTexture&&(et.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+b)}function vt(P,b){const et=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&et.__version!==P.version){Pe(et,P,b);return}else P.isExternalTexture&&(et.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+b)}function yt(P,b){const et=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&et.__version!==P.version){Pe(et,P,b);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+b)}function Et(P,b){const et=s.get(P);if(P.version>0&&et.__version!==P.version){we(et,P,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+b)}const Bt={[Kh]:o.REPEAT,[La]:o.CLAMP_TO_EDGE,[Qh]:o.MIRRORED_REPEAT},te={[zn]:o.NEAREST,[LE]:o.NEAREST_MIPMAP_NEAREST,[Ku]:o.NEAREST_MIPMAP_LINEAR,[ti]:o.LINEAR,[gh]:o.LINEAR_MIPMAP_NEAREST,[Sr]:o.LINEAR_MIPMAP_LINEAR},Mt={[zE]:o.NEVER,[NS]:o.ALWAYS,[FE]:o.LESS,[wS]:o.LEQUAL,[BE]:o.EQUAL,[DS]:o.GEQUAL,[HE]:o.GREATER,[GE]:o.NOTEQUAL};function Gt(P,b){if(b.type===sa&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ti||b.magFilter===gh||b.magFilter===Ku||b.magFilter===Sr||b.minFilter===ti||b.minFilter===gh||b.minFilter===Ku||b.minFilter===Sr)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,Bt[b.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,Bt[b.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,Bt[b.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,te[b.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,te[b.minFilter]),b.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Mt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zn||b.minFilter!==Ku&&b.minFilter!==Sr||b.type===sa&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,u.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function Se(P,b){let et=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",W),J(b));const bt=b.source;let St=E.get(bt);St===void 0&&(St={},E.set(bt,St));const wt=N(b);if(wt!==P.__cacheKey){St[wt]===void 0&&(St[wt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,et=!0),St[wt].usedTimes++;const Ot=St[P.__cacheKey];Ot!==void 0&&(St[P.__cacheKey].usedTimes--,Ot.usedTimes===0&&H(b)),P.__cacheKey=wt,P.__webglTexture=St[wt].texture}return et}function me(P,b,et){return Math.floor(Math.floor(P/et)/b)}function je(P,b,et,bt){const wt=P.updateRanges;if(wt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,et,bt,b.data);else{wt.sort((F,pt)=>F.start-pt.start);let Ot=0;for(let F=1;F<wt.length;F++){const pt=wt[Ot],ht=wt[F],Nt=pt.start+pt.count,At=me(ht.start,b.width,4),Ut=me(pt.start,b.width,4);ht.start<=Nt+1&&At===Ut&&me(ht.start+ht.count-1,b.width,4)===At?pt.count=Math.max(pt.count,ht.start+ht.count-pt.start):(++Ot,wt[Ot]=ht)}wt.length=Ot+1;const ft=i.getParameter(o.UNPACK_ROW_LENGTH),mt=i.getParameter(o.UNPACK_SKIP_PIXELS),Dt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let F=0,pt=wt.length;F<pt;F++){const ht=wt[F],Nt=Math.floor(ht.start/4),At=Math.ceil(ht.count/4),Ut=Nt%b.width,Qt=Math.floor(Nt/b.width),ee=At,Tt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(o.UNPACK_SKIP_ROWS,Qt),i.texSubImage2D(o.TEXTURE_2D,0,Ut,Qt,ee,Tt,et,bt,b.data)}P.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ft),i.pixelStorei(o.UNPACK_SKIP_PIXELS,mt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Dt)}}function Pe(P,b,et){let bt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(bt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(bt=o.TEXTURE_3D);const St=Se(P,b),wt=b.source;i.bindTexture(bt,P.__webglTexture,o.TEXTURE0+et);const Ot=s.get(wt);if(wt.version!==Ot.__version||St===!0){if(i.activeTexture(o.TEXTURE0+et),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const Tt=Ae.getPrimaries(Ae.workingColorSpace),Wt=b.colorSpace===vr?null:Ae.getPrimaries(b.colorSpace),ce=b.colorSpace===vr||Tt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment);let mt=C(b.image,!1,u.maxTextureSize);mt=jt(b,mt);const Dt=f.convert(b.format,b.colorSpace),F=f.convert(b.type);let pt=O(b.internalFormat,Dt,F,b.normalized,b.colorSpace,b.isVideoTexture);Gt(bt,b);let ht;const Nt=b.mipmaps,At=b.isVideoTexture!==!0,Ut=Ot.__version===void 0||St===!0,Qt=wt.dataReady,ee=w(b,mt);if(b.isDepthTexture)pt=M(b.format===xr,b.type),Ut&&(At?i.texStorage2D(o.TEXTURE_2D,1,pt,mt.width,mt.height):i.texImage2D(o.TEXTURE_2D,0,pt,mt.width,mt.height,0,Dt,F,null));else if(b.isDataTexture)if(Nt.length>0){At&&Ut&&i.texStorage2D(o.TEXTURE_2D,ee,pt,Nt[0].width,Nt[0].height);for(let Tt=0,Wt=Nt.length;Tt<Wt;Tt++)ht=Nt[Tt],At?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,ht.width,ht.height,Dt,F,ht.data):i.texImage2D(o.TEXTURE_2D,Tt,pt,ht.width,ht.height,0,Dt,F,ht.data);b.generateMipmaps=!1}else At?(Ut&&i.texStorage2D(o.TEXTURE_2D,ee,pt,mt.width,mt.height),Qt&&je(b,mt,Dt,F)):i.texImage2D(o.TEXTURE_2D,0,pt,mt.width,mt.height,0,Dt,F,mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){At&&Ut&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ee,pt,Nt[0].width,Nt[0].height,mt.depth);for(let Tt=0,Wt=Nt.length;Tt<Wt;Tt++)if(ht=Nt[Tt],b.format!==oa)if(Dt!==null)if(At){if(Qt)if(b.layerUpdates.size>0){const ce=Pv(ht.width,ht.height,b.format,b.type);for(const Ht of b.layerUpdates){const De=ht.data.subarray(Ht*ce/ht.data.BYTES_PER_ELEMENT,(Ht+1)*ce/ht.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,Ht,ht.width,ht.height,1,Dt,De)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,ht.width,ht.height,mt.depth,Dt,ht.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,ht.width,ht.height,mt.depth,0,ht.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Qt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,ht.width,ht.height,mt.depth,Dt,F,ht.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,ht.width,ht.height,mt.depth,0,Dt,F,ht.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{At&&Ut&&i.texStorage2D(o.TEXTURE_2D,ee,pt,Nt[0].width,Nt[0].height);for(let Tt=0,Wt=Nt.length;Tt<Wt;Tt++)ht=Nt[Tt],b.format!==oa?Dt!==null?At?Qt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,ht.width,ht.height,Dt,ht.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,pt,ht.width,ht.height,0,ht.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,ht.width,ht.height,Dt,F,ht.data):i.texImage2D(o.TEXTURE_2D,Tt,pt,ht.width,ht.height,0,Dt,F,ht.data)}else if(b.isDataArrayTexture)if(At){if(Ut&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ee,pt,mt.width,mt.height,mt.depth),Qt)if(b.layerUpdates.size>0){const Tt=Pv(mt.width,mt.height,b.format,b.type);for(const Wt of b.layerUpdates){const ce=mt.data.subarray(Wt*Tt/mt.data.BYTES_PER_ELEMENT,(Wt+1)*Tt/mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Wt,mt.width,mt.height,1,Dt,F,ce)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Dt,F,mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,pt,mt.width,mt.height,mt.depth,0,Dt,F,mt.data);else if(b.isData3DTexture)At?(Ut&&i.texStorage3D(o.TEXTURE_3D,ee,pt,mt.width,mt.height,mt.depth),Qt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Dt,F,mt.data)):i.texImage3D(o.TEXTURE_3D,0,pt,mt.width,mt.height,mt.depth,0,Dt,F,mt.data);else if(b.isFramebufferTexture){if(Ut)if(At)i.texStorage2D(o.TEXTURE_2D,ee,pt,mt.width,mt.height);else{let Tt=mt.width,Wt=mt.height;for(let ce=0;ce<ee;ce++)i.texImage2D(o.TEXTURE_2D,ce,pt,Tt,Wt,0,Dt,F,null),Tt>>=1,Wt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in o){const Tt=o.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),mt.parentNode!==Tt){Tt.appendChild(mt),g.add(b),Tt.onpaint=Wt=>{const ce=Wt.changedElements;for(const Ht of g)ce.includes(Ht.image)&&(Ht.needsUpdate=!0)},Tt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,mt);else{const ce=o.RGBA,Ht=o.RGBA,De=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ce,Ht,De,mt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(At&&Ut){const Tt=re(Nt[0]);i.texStorage2D(o.TEXTURE_2D,ee,pt,Tt.width,Tt.height)}for(let Tt=0,Wt=Nt.length;Tt<Wt;Tt++)ht=Nt[Tt],At?Qt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Dt,F,ht):i.texImage2D(o.TEXTURE_2D,Tt,pt,Dt,F,ht);b.generateMipmaps=!1}else if(At){if(Ut){const Tt=re(mt);i.texStorage2D(o.TEXTURE_2D,ee,pt,Tt.width,Tt.height)}Qt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Dt,F,mt)}else i.texImage2D(o.TEXTURE_2D,0,pt,Dt,F,mt);I(b)&&b.mipmapsAutoUpdate===!0&&D(bt),Ot.__version=wt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function we(P,b,et){if(b.image.length!==6)return;const bt=Se(P,b),St=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+et);const wt=s.get(St);if(St.version!==wt.__version||bt===!0){i.activeTexture(o.TEXTURE0+et);const Ot=Ae.getPrimaries(Ae.workingColorSpace),ft=b.colorSpace===vr?null:Ae.getPrimaries(b.colorSpace),mt=b.colorSpace===vr||Ot===ft?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,F=b.image[0]&&b.image[0].isDataTexture,pt=[];for(let Ht=0;Ht<6;Ht++)!Dt&&!F?pt[Ht]=C(b.image[Ht],!0,u.maxCubemapSize):pt[Ht]=F?b.image[Ht].image:b.image[Ht],pt[Ht]=jt(b,pt[Ht]);const ht=pt[0],Nt=f.convert(b.format,b.colorSpace),At=f.convert(b.type);let Ut=O(b.internalFormat,Nt,At,b.normalized,b.colorSpace);const Qt=b.isVideoTexture!==!0,ee=wt.__version===void 0||bt===!0,Tt=St.dataReady;let Wt=w(b,ht);Gt(o.TEXTURE_CUBE_MAP,b);let ce;if(b.isDepthTexture){if(Ut=M(b.format===xr,b.type),ee)if(Qt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ut,ht.width,ht.height);else for(let Ht=0;Ht<6;Ht++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ut,ht.width,ht.height,0,Nt,At,null)}else if(Dt){Qt&&ee&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,Ut,ht.width,ht.height);for(let Ht=0;Ht<6;Ht++){ce=pt[Ht].mipmaps;for(let De=0;De<ce.length;De++){const en=ce[De];b.format!==oa?Nt!==null?Qt?Tt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De,0,0,en.width,en.height,Nt,en.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De,Ut,en.width,en.height,0,en.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De,0,0,en.width,en.height,Nt,At,en.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De,Ut,en.width,en.height,0,Nt,At,en.data)}}}else{if(ce=b.mipmaps,Qt&&ee){ce.length>0&&Wt++;const Ht=re(pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,Ut,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(F){Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,pt[Ht].width,pt[Ht].height,Nt,At,pt[Ht].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ut,pt[Ht].width,pt[Ht].height,0,Nt,At,pt[Ht].data);for(let De=0;De<ce.length;De++){const ni=ce[De].image[Ht].image;Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De+1,0,0,ni.width,ni.height,Nt,At,ni.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De+1,Ut,ni.width,ni.height,0,Nt,At,ni.data)}}else{Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,Nt,At,pt[Ht]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ut,Nt,At,pt[Ht]);for(let De=0;De<ce.length;De++){const en=ce[De];Qt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De+1,0,0,Nt,At,en.image[Ht]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De+1,Ut,Nt,At,en.image[Ht])}}}I(b)&&b.mipmapsAutoUpdate===!0&&D(o.TEXTURE_CUBE_MAP),wt.__version=St.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ne(P,b,et,bt,St,wt){const Ot=f.convert(et.format,et.colorSpace),ft=f.convert(et.type),mt=O(et.internalFormat,Ot,ft,et.normalized,et.colorSpace),Dt=s.get(b),F=s.get(et);if(F.__renderTarget=b,!Dt.__hasExternalTextures){const pt=Math.max(1,b.width>>wt),ht=Math.max(1,b.height>>wt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,wt,mt,pt,ht,b.depth,0,Ot,ft,null):i.texImage2D(St,wt,mt,pt,ht,0,Ot,ft,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),It(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,bt,St,F.__webglTexture,0,We(b)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,bt,St,F.__webglTexture,wt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function cn(P,b,et){if(o.bindRenderbuffer(o.RENDERBUFFER,P),b.depthBuffer){const bt=b.depthTexture,St=bt&&bt.isDepthTexture?bt.type:null,wt=M(b.stencilBuffer,St),Ot=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;It(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,We(b),wt,b.width,b.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,We(b),wt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,wt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ot,o.RENDERBUFFER,P)}else{const bt=b.textures;for(let St=0;St<bt.length;St++){const wt=bt[St],Ot=f.convert(wt.format,wt.colorSpace),ft=f.convert(wt.type),mt=O(wt.internalFormat,Ot,ft,wt.normalized,wt.colorSpace);It(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,We(b),mt,b.width,b.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,We(b),mt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,mt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function $e(P,b,et){const bt=b.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const St=s.get(b.depthTexture);St.__renderTarget=b;const wt=bt?b.depthTexture.image[0]:b.depthTexture.image;(!St.__webglTexture||wt.width!==b.width||wt.height!==b.height)&&(wt.width=b.width,wt.height=b.height,b.depthTexture.needsUpdate=!0),bt?Et(b.depthTexture,0):Q(b.depthTexture,0);const Ot=St.__webglTexture,ft=We(b),mt=bt?o.TEXTURE_CUBE_MAP_POSITIVE_X+et:o.TEXTURE_2D,Dt=b.depthTexture.format===xr?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(b.depthTexture.format===Mr)It(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Dt,mt,Ot,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,Dt,mt,Ot,0);else if(b.depthTexture.format===xr)It(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Dt,mt,Ot,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,Dt,mt,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(P){const b=s.get(P),et=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const bt=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),bt){const St=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,bt.removeEventListener("dispose",St)};bt.addEventListener("dispose",St),b.__depthDisposeCallback=St}b.__boundDepthTexture=bt}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(et)for(let bt=0;bt<6;bt++)$e(b.__webglFramebuffer[bt],P,bt);else P.texture.mipmaps.length>0?$e(b.__webglFramebuffer[0],P,0):$e(b.__webglFramebuffer,P,0);else if(et){b.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[bt]),b.__webglDepthbuffer[bt]===void 0)b.__webglDepthbuffer[bt]=o.createRenderbuffer(),cn(b.__webglDepthbuffer[bt],P,!1);else{const St=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer[bt];o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,wt)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),cn(b.__webglDepthbuffer,P,!1);else{const St=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,wt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Cn(P,b,et){const bt=s.get(P);b!==void 0&&ne(bt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&fn(P)}function wn(P){const b=P.texture,et=s.get(P),bt=s.get(b);P.addEventListener("dispose",j),J(P);const St=P.textures,wt=P.isWebGLCubeRenderTarget===!0,Ot=St.length>1;if(Ot||(bt.__webglTexture===void 0&&(bt.__webglTexture=o.createTexture()),bt.__version=b.version,d.memory.textures++),wt){et.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(b.mipmaps.length>0){et.__webglFramebuffer[ft]=[];for(let mt=0;mt<b.mipmaps.length;mt++)et.__webglFramebuffer[ft][mt]=o.createFramebuffer()}else et.__webglFramebuffer[ft]=o.createFramebuffer()}else{if(b.mipmaps.length>0){et.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)et.__webglFramebuffer[ft]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Ot)for(let ft=0,mt=St.length;ft<mt;ft++){const Dt=s.get(St[ft]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=o.createTexture(),d.memory.textures++)}if(P.samples>0&&It(P)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ft=0;ft<St.length;ft++){const mt=St[ft];et.__webglColorRenderbuffer[ft]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[ft]);const Dt=f.convert(mt.format,mt.colorSpace),F=f.convert(mt.type),pt=O(mt.internalFormat,Dt,F,mt.normalized,mt.colorSpace,P.isXRRenderTarget===!0),ht=We(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,ht,pt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ft,o.RENDERBUFFER,et.__webglColorRenderbuffer[ft])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),cn(et.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(wt){i.bindTexture(o.TEXTURE_CUBE_MAP,bt.__webglTexture),Gt(o.TEXTURE_CUBE_MAP,b);for(let ft=0;ft<6;ft++)if(b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)ne(et.__webglFramebuffer[ft][mt],P,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,mt);else ne(et.__webglFramebuffer[ft],P,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);I(b)?D(o.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}else if(Ot){for(let ft=0,mt=St.length;ft<mt;ft++){const Dt=St[ft],F=s.get(Dt);let pt=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(pt,F.__webglTexture),Gt(pt,Dt),ne(et.__webglFramebuffer,P,Dt,o.COLOR_ATTACHMENT0+ft,pt,0),I(Dt)&&D(pt)}i.unbindTexture()}else{let ft=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ft,bt.__webglTexture),Gt(ft,b),b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)ne(et.__webglFramebuffer[mt],P,b,o.COLOR_ATTACHMENT0,ft,mt);else ne(et.__webglFramebuffer,P,b,o.COLOR_ATTACHMENT0,ft,0);I(b)?D(ft):b.mipmaps.length>0&&o.texParameteri(ft,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&fn(P)}function q(P){const b=P.textures;for(let et=0,bt=b.length;et<bt;et++){const St=b[et];if(I(St)&&St.mipmapsAutoUpdate===!0){const wt=L(P),Ot=s.get(St).__webglTexture;i.bindTexture(wt,Ot),D(wt),i.unbindTexture()}}}const Fn=[];function Fe(P){if(P.samples>0){if(It(P)===!1){const b=P.textures,et=P.width,bt=P.height;let St=o.COLOR_BUFFER_BIT;const wt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=s.get(P),ft=b.length>1;if(ft)for(let Dt=0;Dt<b.length;Dt++)i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Dt=0;Dt<b.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),ft){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const F=s.get(b[Dt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,F,0)}o.blitFramebuffer(0,0,et,bt,0,0,et,bt,St,o.NEAREST),_===!0&&(Fn.length=0,Fn.push(o.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Fn.push(wt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Fn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ft)for(let Dt=0;Dt<b.length;Dt++){i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const F=s.get(b[Dt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,F,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&_){const b=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function We(P){return Math.min(u.maxSamples,P.samples)}function It(P){const b=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function qe(P){const b=d.render.frame;S.get(P)!==b&&(S.set(P,b),P.update())}function jt(P,b){const et=P.colorSpace,bt=P.format,St=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||et!==Cc&&et!==vr&&(Ae.getTransfer(et)===Xe?(bt!==oa||St!==Ci)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",et)),b}function re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=$t,this.resetTextureUnits=lt,this.getTextureUnits=xt,this.setTextureUnits=Vt,this.setTexture2D=Q,this.setTexture2DArray=vt,this.setTexture3D=yt,this.setTextureCube=Et,this.rebindTextures=Cn,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=It,this.dispose=it}function C3(o,e){function i(s,u=vr){let f;const d=Ae.getTransfer(u);if(s===Ci)return o.UNSIGNED_BYTE;if(s===Up)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Lp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===TS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===bS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===yS)return o.BYTE;if(s===ES)return o.SHORT;if(s===El)return o.UNSIGNED_SHORT;if(s===Np)return o.INT;if(s===ua)return o.UNSIGNED_INT;if(s===sa)return o.FLOAT;if(s===ca)return o.HALF_FLOAT;if(s===AS)return o.ALPHA;if(s===RS)return o.RGB;if(s===oa)return o.RGBA;if(s===Mr)return o.DEPTH_COMPONENT;if(s===xr)return o.DEPTH_STENCIL;if(s===CS)return o.RED;if(s===Op)return o.RED_INTEGER;if(s===jr)return o.RG;if(s===Pp)return o.RG_INTEGER;if(s===Ip)return o.RGBA_INTEGER;if(s===xc||s===Mc||s===yc||s===Ec)if(d===Xe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===xc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Mc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===yc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ec)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===xc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Mc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===yc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ec)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Jh||s===jh||s===$h||s===tp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Jh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===jh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===$h)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===tp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===ep||s===np||s===ip||s===ap||s===rp||s===Ac||s===sp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===ep||s===np)return d===Xe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===ip)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===ap)return f.COMPRESSED_R11_EAC;if(s===rp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===Ac)return f.COMPRESSED_RG11_EAC;if(s===sp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===op||s===lp||s===up||s===cp||s===fp||s===dp||s===hp||s===pp||s===mp||s===gp||s===_p||s===vp||s===Sp||s===xp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===op)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===lp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===up)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===cp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===fp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===dp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===hp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===pp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===mp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===gp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===_p)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===vp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Sp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===xp)return d===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Mp||s===yp||s===Ep)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Mp)return d===Xe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===yp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ep)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Tp||s===bp||s===Rc||s===Ap)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Tp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===bp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Rc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ap)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===uo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const w3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D3=`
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

}`;class N3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new kS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ts({vertexShader:w3,fragmentShader:D3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new yr(new Pc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class U3 extends es{constructor(e,i){super();const s=this;let u=null,f=1,d=null,h="local-floor",_=1,p=null,S=null,g=null,v=null,E=null,T=null;const U=typeof XRWebGLBinding<"u",y=new N3,x={},C=i.getContextAttributes();let I=null,D=null;const L=[],O=[],M=new Oe;let w=null,J=null;const B=new Xi;B.viewport=new un;const W=new Xi;W.viewport=new un;const j=[B,W],dt=new kT;let X=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let Q=L[N];return Q===void 0&&(Q=new Eh,L[N]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(N){let Q=L[N];return Q===void 0&&(Q=new Eh,L[N]=Q),Q.getGripSpace()},this.getHand=function(N){let Q=L[N];return Q===void 0&&(Q=new Eh,L[N]=Q),Q.getHandSpace()};function k(N){const Q=O.indexOf(N.inputSource);if(Q===-1)return;const vt=L[Q];vt!==void 0&&(vt.update(N.inputSource,N.frame,p||d),vt.dispatchEvent({type:N.type,data:N.inputSource}))}function H(){u.removeEventListener("select",k),u.removeEventListener("selectstart",k),u.removeEventListener("selectend",k),u.removeEventListener("squeeze",k),u.removeEventListener("squeezestart",k),u.removeEventListener("squeezeend",k),u.removeEventListener("end",H),u.removeEventListener("inputsourceschange",ot);for(let N=0;N<L.length;N++){const Q=O[N];Q!==null&&(O[N]=null,L[N].disconnect(Q))}X=null,it=null,y.reset();for(const N in x)delete x[N];if(e.setRenderTarget(I),E=null,v=null,g=null,u=null,D=null,$t.stop(),s.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),J!==null){const N=J.camera;N.fov=J.fov,N.zoom=J.zoom,N.updateProjectionMatrix(),J=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){f=N,s.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){h=N,s.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(N){p=N},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return g===null&&U&&(g=new XRWebGLBinding(u,i)),g},this.getFrame=function(){return T},this.getSession=function(){return u},this.setSession=async function(N){if(u=N,u!==null){if(I=e.getRenderTarget(),u.addEventListener("select",k),u.addEventListener("selectstart",k),u.addEventListener("selectend",k),u.addEventListener("squeeze",k),u.addEventListener("squeezestart",k),u.addEventListener("squeezeend",k),u.addEventListener("end",H),u.addEventListener("inputsourceschange",ot),C.xrCompatible!==!0&&await i.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,yt=null,Et=null;C.depth&&(Et=C.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,vt=C.stencil?xr:Mr,yt=C.stencil?uo:ua);const Bt={colorFormat:i.RGBA8,depthFormat:Et,scaleFactor:f};g=this.getBinding(),v=g.createProjectionLayer(Bt),u.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),D=new la(v.textureWidth,v.textureHeight,{format:oa,type:Ci,depthTexture:new co(v.textureWidth,v.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const vt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(u,i,vt),u.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),D=new la(E.framebufferWidth,E.framebufferHeight,{format:oa,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(_),p=null,d=await u.requestReferenceSpace(h),$t.setContext(u),$t.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot(N){for(let Q=0;Q<N.removed.length;Q++){const vt=N.removed[Q],yt=O.indexOf(vt);yt>=0&&(O[yt]=null,L[yt].disconnect(vt))}for(let Q=0;Q<N.added.length;Q++){const vt=N.added[Q];let yt=O.indexOf(vt);if(yt===-1){for(let Bt=0;Bt<L.length;Bt++)if(Bt>=O.length){O.push(vt),yt=Bt;break}else if(O[Bt]===null){O[Bt]=vt,yt=Bt;break}if(yt===-1)break}const Et=L[yt];Et&&Et.connect(vt)}}function $(N,Q){Q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(Q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(u===null)return;let Q=N.near,vt=N.far;y.texture!==null&&(y.depthNear>0&&(Q=y.depthNear),y.depthFar>0&&(vt=y.depthFar)),dt.near=W.near=B.near=Q,dt.far=W.far=B.far=vt,(X!==dt.near||it!==dt.far)&&(u.updateRenderState({depthNear:dt.near,depthFar:dt.far}),X=dt.near,it=dt.far),dt.layers.mask=N.layers.mask|6,B.layers.mask=dt.layers.mask&-5,W.layers.mask=dt.layers.mask&-3;const yt=N.parent,Et=dt.cameras;$(dt,yt);for(let Bt=0;Bt<Et.length;Bt++)$(Et[Bt],yt);dt.projectionMatrix.copy(B.projectionMatrix),dt.projectionMatrixInverse.copy(B.projectionMatrixInverse),J===null&&N.isPerspectiveCamera&&(J={camera:N,fov:N.fov,zoom:N.zoom}),lt(N,dt,yt)};function lt(N,Q,vt){vt===null?N.matrix.copy(Q.matrixWorld):(N.matrix.copy(vt.matrixWorld),N.matrix.invert(),N.matrix.multiply(Q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(Q.projectionMatrix),N.projectionMatrixInverse.copy(Q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=bl*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return dt},this.getFoveation=function(){if(!(v===null&&E===null))return _},this.setFoveation=function(N){_=N,v!==null&&(v.fixedFoveation=N),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=N)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(dt)},this.getCameraTexture=function(N){return x[N]};let xt=null;function Vt(N,Q){if(S=Q.getViewerPose(p||d),T=Q,S!==null){const vt=S.views;E!==null&&(e.setRenderTargetFramebuffer(D,E.framebuffer),e.setRenderTarget(D));let yt=!1;vt.length!==dt.cameras.length&&(dt.cameras.length=0,yt=!0);for(let Mt=0;Mt<vt.length;Mt++){const Gt=vt[Mt];let Se=null;if(E!==null)Se=E.getViewport(Gt);else{const je=g.getViewSubImage(v,Gt);Se=je.viewport,Mt===0&&(e.setRenderTargetTextures(D,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(D))}let me=j[Mt];me===void 0&&(me=new Xi,me.layers.enable(Mt),me.viewport=new un,j[Mt]=me),me.matrix.fromArray(Gt.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Gt.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Se.x,Se.y,Se.width,Se.height),Mt===0&&(dt.matrix.copy(me.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale)),yt===!0&&dt.cameras.push(me)}const Et=u.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&U){g=s.getBinding();const Mt=g.getDepthInformation(vt[0]);Mt&&Mt.isValid&&Mt.texture&&y.init(Mt,u.renderState)}if(Et&&Et.includes("camera-access")&&U){e.state.unbindTexture(),g=s.getBinding();for(let Mt=0;Mt<vt.length;Mt++){const Gt=vt[Mt].camera;if(Gt){let Se=x[Gt];Se||(Se=new kS,x[Gt]=Se);const me=g.getCameraImage(Gt);Se.sourceTexture=me}}}}for(let vt=0;vt<L.length;vt++){const yt=O[vt],Et=L[vt];yt!==null&&Et!==void 0&&Et.update(yt,Q,p||d)}xt&&xt(N,Q),Q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Q}),T=null}const $t=new YS;$t.setAnimationLoop(Vt),this.setAnimationLoop=function(N){xt=N},this.dispose=function(){}}}const L3=new hn,ix=new ue;ix.set(-1,0,0,0,1,0,0,0,1);function O3(o,e){function i(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function s(y,x){x.color.getRGB(y.fogColor.value,WS(o)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function u(y,x,C,I,D){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?f(y,x):x.isMeshLambertMaterial?(f(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(f(y,x),g(y,x)):x.isMeshPhongMaterial?(f(y,x),S(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(f(y,x),v(y,x),x.isMeshPhysicalMaterial&&E(y,x,D)):x.isMeshMatcapMaterial?(f(y,x),T(y,x)):x.isMeshDepthMaterial?f(y,x):x.isMeshDistanceMaterial?(f(y,x),U(y,x)):x.isMeshNormalMaterial?f(y,x):x.isLineBasicMaterial?(d(y,x),x.isLineDashedMaterial&&h(y,x)):x.isPointsMaterial?_(y,x,C,I):x.isSpriteMaterial?p(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,i(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===ei&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,i(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===ei&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,i(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,i(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const C=e.get(x),I=C.envMap,D=C.envMapRotation;I&&(y.envMap.value=I,y.envMapRotation.value.setFromMatrix4(L3.makeRotationFromEuler(D)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(ix),y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,y.aoMapTransform))}function d(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform))}function h(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function _(y,x,C,I){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*C,y.scale.value=I*.5,x.map&&(y.map.value=x.map,i(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function p(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function S(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function g(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function v(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function E(y,x,C){y.ior.value=x.ior,x.diffuseRoughness>0&&(y.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=x.diffuseRoughnessMap,i(x.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ei&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.retroreflectivity>0&&(y.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=C.texture,y.transmissionSamplerSize.value.set(C.width,C.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,x){x.matcap&&(y.matcap.value=x.matcap)}function U(y,x){const C=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(C.matrixWorld),y.nearDistance.value=C.shadow.camera.near,y.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function P3(o,e,i,s){let u={},f={};function d(C,I){const D=I.program;s.uniformBlockBinding(C,D,u[C.id])}function h(C,I){let D=u[C.id];D===void 0&&(T(C),D=_(C),u[C.id]=D,C.addEventListener("dispose",y));const L=I.program;s.updateUBOMapping(C,L);const O=e.render.frame;f[C.id]!==O&&(p(C),f[C.id]=O)}function _(C){const I=o.createBuffer(),D=C.__size,L=C.usage;return o.bindBuffer(o.UNIFORM_BUFFER,I),o.bufferData(o.UNIFORM_BUFFER,D,L),o.bindBuffer(o.UNIFORM_BUFFER,null),I}function p(C){const I=u[C.id],D=C.uniforms,L=C.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let O=0,M=D.length;O<M;O++){const w=D[O];if(Array.isArray(w))for(let J=0,B=w.length;J<B;J++)S(w[J],O,J,L);else S(w,O,0,L)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(C,I,D,L){if(v(C,I,D,L)===!0){const O=C.__offset,M=C.value;if(Array.isArray(M)){let w=0;for(let J=0;J<M.length;J++){const B=M[J],W=U(B,!0);g(B,C.__data,w),w+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else g(M,C.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,C.__data)}}function g(C,I,D){typeof C=="number"||typeof C=="boolean"?I[D]=C:C.isMatrix3?(I[D]=C.elements[0],I[D+1]=C.elements[1],I[D+2]=C.elements[2],I[D+3]=0,I[D+4]=C.elements[3],I[D+5]=C.elements[4],I[D+6]=C.elements[5],I[D+7]=0,I[D+8]=C.elements[6],I[D+9]=C.elements[7],I[D+10]=C.elements[8],I[D+11]=0):ArrayBuffer.isView(C)?I.set(C.subarray(0,I.length-D),D):C.toArray(I,D)}function v(C,I,D,L){const O=C.value,M=I+"_"+D;if(Array.isArray(O)){L[M]===void 0&&(L[M]=[]);const w=L[M];let J=!1;for(let B=0;B<O.length;B++)E(O[B],w,B)===!0&&(J=!0);return J}return E(O,L,M)}function E(C,I,D){if(I[D]===void 0)return typeof C=="number"||typeof C=="boolean"?I[D]=C:ArrayBuffer.isView(C)?I[D]=C.slice():I[D]=C.clone(),!0;{const L=I[D];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return I[D]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(L.equals(C)===!1)return L.copy(C),!0}}return!1}function T(C){const I=C.uniforms;let D=0;const L=16;for(let M=0,w=I.length;M<w;M++){const J=Array.isArray(I[M])?I[M]:[I[M]];for(let B=0,W=J.length;B<W;B++){const j=J[B],dt=Array.isArray(j.value)?j.value:[j.value],X=Array.isArray(I[M])||Array.isArray(j.value);let it=D;for(let H=0,ot=dt.length;H<ot;H++){const $=dt[H],lt=U($,X),xt=D%L,Vt=xt%lt.boundary,$t=xt+Vt;D+=Vt,$t!==0&&L-$t<lt.storage&&(D+=L-$t),H===0&&(it=D),D+=lt.storage}const k=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new k((D-it)/Float32Array.BYTES_PER_ELEMENT),j.__offset=it}}const O=D%L;return O>0&&(D+=L-O),C.__size=D,C.__cache={},this}function U(C,I){const D={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(D.boundary=4,D.storage=4):C.isVector2?(D.boundary=8,D.storage=8):C.isVector3||C.isColor?(D.boundary=16,D.storage=12):C.isVector4?(D.boundary=16,D.storage=16):C.isMatrix3?(D.boundary=16,D.storage=48):C.isMatrix4?(D.boundary=16,D.storage=64):C.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(D.boundary=16,D.storage=C.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",C),I===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function y(C){const I=C.target;I.removeEventListener("dispose",y),o.deleteBuffer(u[I.id]),delete u[I.id],delete f[I.id]}function x(){for(const C in u)o.deleteBuffer(u[C]);u={},f={}}return{bind:d,update:h,dispose:x}}const I3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let aa=null;function z3(){return aa===null&&(aa=new DT(I3,16,16,jr,ca),aa.name="DFG_LUT",aa.minFilter=ti,aa.magFilter=ti,aa.wrapS=La,aa.wrapT=La,aa.generateMipmaps=!1,aa.needsUpdate=!0),aa}class F3{constructor(e={}){const{canvas:i=kE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:_=!0,preserveDrawingBuffer:p=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:E=Ci}=e;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=d;const U=E,y=new Set([Ip,Pp,Op]),x=new Set([Ci,ua,El,uo,Up,Lp]),C=new Uint32Array(4),I=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]};let L=null,O=null;const M=[],w=[];let J=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let W=!1,j=null,dt=null,X=null,it=null;this._outputColorSpace=hi;let k=0,H=0,ot=null,$=-1,lt=null;const xt=new un,Vt=new un;let $t=null;const N=new ze(0);let Q=0,vt=i.width,yt=i.height,Et=1,Bt=null,te=null;const Mt=new un(0,0,vt,yt),Gt=new un(0,0,vt,yt);let Se=!1;const me=new Nc,je=new Gp;let Pe=!1,we=!1;const ne=new hn,cn=new ct,$e=new un,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Cn=!1;function wn(){return ot===null?Et:1}let q=s;function Fn(R,G){return i.getContext(R,G)}let Fe,We,It,qe,jt,re,P,b,et,bt,St,wt,Ot,ft,mt,Dt,F,pt,ht,Nt,At,Ut,Qt;try{const R={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:_,preserveDrawingBuffer:p,powerPreference:S,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Dp}`),i.addEventListener("webglcontextlost",Wt,!1),i.addEventListener("webglcontextrestored",ce,!1),i.addEventListener("webglcontextcreationerror",Ht,!1),q===null){const G="webgl2";if(q=Fn(G,R),q===null)throw Fn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(R){throw i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",ce,!1),i.removeEventListener("webglcontextcreationerror",Ht,!1),Le("WebGLRenderer: "+R.message),R}function ee(){Fe=new G1(q),Fe.init(),At=new C3(q,Fe),We=new D1(q,Fe,e,At),It=new A3(q,Fe),We.reversedDepthBuffer&&v&&It.buffers.depth.setReversed(!0),dt=q.createFramebuffer(),X=q.createFramebuffer(),it=q.createFramebuffer(),qe=new k1(q),jt=new d3,re=new R3(q,Fe,It,jt,We,At,qe),P=new H1(B),b=new qT(q),Ut=new C1(q,b),et=new V1(q,b,qe,Ut),bt=new q1(q,et,b,Ut,qe),pt=new W1(q,We,re),mt=new N1(jt),St=new f3(B,P,Fe,We,Ut,mt),wt=new O3(B,jt),Ot=new p3,ft=new x3(Fe),F=new R1(B,P,It,bt,T,_),Dt=new b3(B,bt,We),Qt=new P3(q,qe,We,It),ht=new w1(q,Fe,qe),Nt=new X1(q,Fe,qe),qe.programs=St.programs,B.capabilities=We,B.extensions=Fe,B.properties=jt,B.renderLists=Ot,B.shadowMap=Dt,B.state=It,B.info=qe}U!==Ci&&(J=new Z1(U,i.width,i.height,h,u,f));const Tt=new U3(B,q);this.xr=Tt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const R=Fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(R){R!==void 0&&(Et=R,this.setSize(vt,yt,!1))},this.getSize=function(R){return R.set(vt,yt)},this.setSize=function(R,G,ut=!0){if(Tt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=R,yt=G,i.width=Math.floor(R*Et),i.height=Math.floor(G*Et),ut===!0&&(i.style.width=R+"px",i.style.height=G+"px"),J!==null&&J.setSize(i.width,i.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(vt*Et,yt*Et).floor()},this.setDrawingBufferSize=function(R,G,ut){vt=R,yt=G,Et=ut,i.width=Math.floor(R*ut),i.height=Math.floor(G*ut),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(U===Ci){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}J.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(xt)},this.getViewport=function(R){return R.copy(Mt)},this.setViewport=function(R,G,ut,nt){R.isVector4?Mt.set(R.x,R.y,R.z,R.w):Mt.set(R,G,ut,nt),It.viewport(xt.copy(Mt).multiplyScalar(wn()).round())},this.getScissor=function(R){return R.copy(Gt)},this.setScissor=function(R,G,ut,nt){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,G,ut,nt),It.scissor(Vt.copy(Gt).multiplyScalar(wn()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(R){It.setScissorTest(Se=R)},this.setOpaqueSort=function(R){Bt=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,ut=!0){let nt=0;if(R){let at=!1;if(ot!==null){const Rt=ot.texture.format;at=y.has(Rt)}if(at){const Rt=ot.texture.type,kt=x.has(Rt),Ct=F.getClearColor(),zt=F.getClearAlpha(),Yt=Ct.r,ie=Ct.g,fe=Ct.b;kt?(C[0]=Yt,C[1]=ie,C[2]=fe,C[3]=zt,q.clearBufferuiv(q.COLOR,0,C)):(I[0]=Yt,I[1]=ie,I[2]=fe,I[3]=zt,q.clearBufferiv(q.COLOR,0,I))}else nt|=q.COLOR_BUFFER_BIT}G&&(nt|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(nt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&q.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),j=R},this.dispose=function(){i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",ce,!1),i.removeEventListener("webglcontextcreationerror",Ht,!1),F.dispose(),Ot.dispose(),ft.dispose(),re.dispose(),jt.dispose(),P.dispose(),bt.dispose(),et.dispose(),Ut.dispose(),Qt.dispose(),St.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Ia),Tt.removeEventListener("sessionend",go),fa.stop()};function Wt(R){R.preventDefault(),pv("WebGLRenderer: Context Lost."),W=!0}function ce(){pv("WebGLRenderer: Context Restored."),W=!1;const R=qe.autoReset,G=Dt.enabled,ut=Dt.autoUpdate,nt=Dt.needsUpdate,at=Dt.type;ee(),qe.autoReset=R,Dt.enabled=G,Dt.autoUpdate=ut,Dt.needsUpdate=nt,Dt.type=at}function Ht(R){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function De(R){const G=R.target;G.removeEventListener("dispose",De),en(G)}function en(R){ni(R),jt.remove(R)}function ni(R){const G=jt.get(R).programs;G!==void 0&&(G.forEach(function(ut){St.releaseProgram(ut)}),R.isShaderMaterial&&St.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,ut,nt,at,Rt){G===null&&(G=fn);const kt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Ct=wl(R,G,ut,nt,at);It.setMaterial(nt,kt);let zt=ut.index,Yt=1;if(nt.wireframe===!0){if(zt=et.getWireframeAttribute(ut),zt===void 0)return;Yt=2}const ie=ut.drawRange,fe=ut.attributes.position;let Pt=ie.start*Yt,_e=(ie.start+ie.count)*Yt;Rt!==null&&(Pt=Math.max(Pt,Rt.start*Yt),_e=Math.min(_e,(Rt.start+Rt.count)*Yt)),zt!==null?(Pt=Math.max(Pt,0),_e=Math.min(_e,zt.count)):fe!=null&&(Pt=Math.max(Pt,0),_e=Math.min(_e,fe.count));const nn=_e-Pt;if(nn<0||nn===1/0)return;Ut.setup(at,nt,Ct,ut,zt);let Be,be=ht;if(zt!==null&&(Be=b.get(zt),be=Nt,be.setIndex(Be)),at.isMesh)nt.wireframe===!0?(It.setLineWidth(nt.wireframeLinewidth*wn()),be.setMode(q.LINES)):be.setMode(q.TRIANGLES);else if(at.isLine){let an=nt.linewidth;an===void 0&&(an=1),It.setLineWidth(an*wn()),at.isLineSegments?be.setMode(q.LINES):at.isLineLoop?be.setMode(q.LINE_LOOP):be.setMode(q.LINE_STRIP)}else at.isPoints?be.setMode(q.POINTS):at.isSprite&&be.setMode(q.TRIANGLES);if(at.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))be.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const an=at._multiDrawStarts,Zt=at._multiDrawCounts,En=at._multiDrawCount,Re=zt?b.get(zt).bytesPerElement:1,da=jt.get(nt).currentProgram.getUniforms();for(let se=0;se<En;se++)da.setValue(q,"_gl_DrawID",se),be.render(an[se]/Re,Zt[se])}else if(at.isInstancedMesh)be.renderInstances(Pt,nn,at.count);else if(ut.isInstancedBufferGeometry){const an=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Zt=Math.min(ut.instanceCount,an);be.renderInstances(Pt,nn,Zt)}else be.render(Pt,nn)};function Tr(R,G,ut,nt){j!==null&&R.isNodeMaterial&&j.setObject(nt,R),Pe===!0&&mt.setState(R,ut,!1),R.transparent===!0&&R.side===Ua&&R.forceSinglePass===!1?(R.side=ei,R.needsUpdate=!0,Fa(R,G,nt),R.side=Jr,R.needsUpdate=!0,Fa(R,G,nt),R.side=Ua):Fa(R,G,nt)}this.compile=function(R,G,ut=null){ut===null&&(ut=R),j!==null&&j.renderStart(R,G,ut),O=ft.get(ut),O.init(G),w.push(O),ut.traverseVisible(function(at){at.isLight&&at.layers.test(G.layers)&&(O.pushLight(at),at.castShadow&&O.pushShadow(at))}),R!==ut&&R.traverseVisible(function(at){at.isLight&&at.layers.test(G.layers)&&(O.pushLight(at),at.castShadow&&O.pushShadow(at))}),O.setupLights(),j!==null&&j.updateLights(O.state.lightsArray),we=this.localClippingEnabled,Pe=mt.init(this.clippingPlanes,we),Pe===!0&&mt.setGlobalState(this.clippingPlanes,G),j!==null&&Dt.render(O.state.shadowsArray,ut,G);const nt=new Set;return R.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const Rt=at.material;if(Rt)if(Array.isArray(Rt))for(let kt=0;kt<Rt.length;kt++){const Ct=Rt[kt];Tr(Ct,ut,G,at),nt.add(Ct)}else Tr(Rt,ut,G,at),nt.add(Rt)}),O=w.pop(),j!==null&&j.renderEnd(),nt},this.compileAsync=function(R,G,ut=null){const nt=this.compile(R,G,ut);return new Promise(at=>{function Rt(){if(nt.forEach(function(kt){const zt=jt.get(kt).currentProgram;(zt===void 0||zt.isReady())&&nt.delete(kt)}),nt.size===0){at(R);return}setTimeout(Rt,10)}Fe.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Di=null;function ns(R){Di&&Di(R)}function Ia(){fa.stop()}function go(){fa.start()}const fa=new YS;fa.setAnimationLoop(ns),typeof self<"u"&&fa.setContext(self),this.setAnimationLoop=function(R){Di=R,Tt.setAnimationLoop(R),R===null?fa.stop():fa.start()},Tt.addEventListener("sessionstart",Ia),Tt.addEventListener("sessionend",go),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;j!==null&&j.renderStart(R,G);const ut=Tt.enabled===!0&&Tt.isPresenting===!0,nt=J!==null&&(ot===null||ut)&&J.begin(B,ot);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(J===null||J.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(G),G=Tt.getCamera()),R.isScene===!0&&R.onBeforeRender(B,R,G,ot),O=ft.get(R,w.length),O.init(G),O.state.textureUnits=re.getTextureUnits(),w.push(O),ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?je.setFromArrayCamera(G):me.setFromProjectionMatrix(ne,Wi,G.reversedDepth),we=this.localClippingEnabled,Pe=mt.init(this.clippingPlanes,we),L=Ot.get(R,M.length),L.init(),M.push(L),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){const kt=B.xr.getDepthSensingMesh();kt!==null&&is(kt,G,-1/0,B.sortObjects)}is(R,G,0,B.sortObjects),L.finish(),j!==null&&j.updateLights(O.state.lightsArray),B.sortObjects===!0&&L.sort(Bt,te),Cn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Cn&&F.addToRenderList(L,R),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&mt.beginShadows();const at=O.state.shadowsArray;if(Dt.render(at,R,G),Pe===!0&&mt.endShadows(),(nt&&J.hasRenderPass())===!1){const kt=L.opaque,Ct=L.transmissive;if(O.setupLights(),G.isArrayCamera){const zt=G.cameras;if(Ct.length>0)for(let Yt=0,ie=zt.length;Yt<ie;Yt++){const fe=zt[Yt];za(kt,Ct,R,fe)}Cn&&F.render(R);for(let Yt=0,ie=zt.length;Yt<ie;Yt++){const fe=zt[Yt];as(L,R,fe,fe.viewport)}}else Ct.length>0&&za(kt,Ct,R,G),Cn&&F.render(R),as(L,R,G)}ot!==null&&H===0&&(re.updateMultisampleRenderTarget(ot),re.updateRenderTargetMipmap(ot)),nt&&J.end(B),R.isScene===!0&&R.onAfterRender(B,R,G),Ut.resetDefaultState(),$=-1,lt=null,w.pop(),w.length>0?(O=w[w.length-1],re.setTextureUnits(O.state.textureUnits),Pe===!0&&mt.setGlobalState(B.clippingPlanes,O.state.camera)):O=null,M.pop(),M.length>0?L=M[M.length-1]:L=null,j!==null&&j.renderEnd()};function is(R,G,ut,nt){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)ut=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)O.pushLight(R),R.castShadow&&O.pushShadow(R);else if(R.isSprite){const kt=G.isArrayCamera?je:me;if(!R.frustumCulled||R.intersectsFrustum(kt)){nt&&$e.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);const Ct=bt.update(R),zt=R.material;zt.visible&&L.push(R,Ct,zt,ut,$e.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){const kt=G.isArrayCamera?je:me;if(!R.frustumCulled||R.intersectsFrustum(kt)){const Ct=bt.update(R),zt=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),$e.copy(R.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),$e.copy(Ct.boundingSphere.center)),$e.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(zt)){const Yt=Ct.groups;for(let ie=0,fe=Yt.length;ie<fe;ie++){const Pt=Yt[ie],_e=zt[Pt.materialIndex];_e&&_e.visible&&L.push(R,Ct,_e,ut,$e.z,Pt,G)}}else zt.visible&&L.push(R,Ct,zt,ut,$e.z,null,G)}}}const Rt=R.children;for(let kt=0,Ct=Rt.length;kt<Ct;kt++)is(Rt[kt],G,ut,nt)}function as(R,G,ut,nt){const{opaque:at,transmissive:Rt,transparent:kt}=R;O.setupLightsView(ut),Pe===!0&&mt.setGlobalState(B.clippingPlanes,ut),nt&&It.viewport(xt.copy(nt)),at.length>0&&rs(at,G,ut),Rt.length>0&&rs(Rt,G,ut),kt.length>0&&rs(kt,G,ut),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function za(R,G,ut,nt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[nt.id]===void 0){const Pt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[nt.id]=new la(1,1,{generateMipmaps:!0,type:Pt?ca:Ci,minFilter:Sr,samples:Math.max(4,We.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}const Rt=O.state.transmissionRenderTarget[nt.id],kt=nt.viewport||xt;Rt.setSize(kt.z*B.transmissionResolutionScale,kt.w*B.transmissionResolutionScale);const Ct=B.getRenderTarget(),zt=B.getActiveCubeFace(),Yt=B.getActiveMipmapLevel();B.setRenderTarget(Rt),B.getClearColor(N),Q=B.getClearAlpha(),Q<1&&B.setClearColor(16777215,.5),B.clear(),Cn&&F.render(ut);const ie=B.toneMapping;B.toneMapping=Oa;const fe=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),O.setupLightsView(nt),Pe===!0&&mt.setGlobalState(B.clippingPlanes,nt),rs(R,ut,nt),re.updateMultisampleRenderTarget(Rt),re.updateRenderTargetMipmap(Rt),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let _e=0,nn=G.length;_e<nn;_e++){const Be=G[_e],{object:be,geometry:an,material:Zt,group:En}=Be;if(Zt.side===Ua&&be.layers.test(nt.layers)){const Re=Zt.side;Zt.side=ei,Zt.needsUpdate=!0,_o(be,ut,nt,an,Zt,En),Zt.side=Re,Zt.needsUpdate=!0,Pt=!0}}Pt===!0&&(re.updateMultisampleRenderTarget(Rt),re.updateRenderTargetMipmap(Rt))}B.setRenderTarget(Ct,zt,Yt),B.setClearColor(N,Q),fe!==void 0&&(nt.viewport=fe),B.toneMapping=ie}function rs(R,G,ut){const nt=G.isScene===!0?G.overrideMaterial:null;for(let at=0,Rt=R.length;at<Rt;at++){const kt=R[at],{object:Ct,geometry:zt,group:Yt}=kt;let ie=kt.material;ie.allowOverride===!0&&nt!==null&&(ie=nt),Ct.layers.test(ut.layers)&&_o(Ct,G,ut,zt,ie,Yt)}}function _o(R,G,ut,nt,at,Rt){j!==null&&at.isNodeMaterial&&j.setObject(R,at),R.onBeforeRender(B,G,ut,nt,at,Rt),R.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),at.onBeforeRender(B,G,ut,nt,R,Rt),at.transparent===!0&&at.side===Ua&&at.forceSinglePass===!1?(at.side=ei,at.needsUpdate=!0,B.renderBufferDirect(ut,G,nt,at,R,Rt),at.side=Jr,at.needsUpdate=!0,B.renderBufferDirect(ut,G,nt,at,R,Rt),at.side=Ua):B.renderBufferDirect(ut,G,nt,at,R,Rt),R.onAfterRender(B,G,ut,nt,at,Rt)}function vo(R){let G=0;for(const ut of R)ut.texture!==null&&G++;return G}function Fa(R,G,ut){G.isScene!==!0&&(G=fn);const nt=jt.get(R),at=O.state.lights,Rt=O.state.shadowsArray,kt=at.state.version,Ct=St.getParameters(R,at.state,Rt,G,ut,O.state.lightProbeGridArray),zt=St.getProgramCacheKey(Ct);let Yt=nt.programs;nt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,nt.fog=G.fog;const ie=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;nt.envMap=P.get(R.envMap||nt.environment,ie),nt.envMapRotation=nt.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",De),Yt=new Map,nt.programs=Yt,nt.programVariants=new Map);let fe=Yt.get(zt);if(fe!==void 0){if(nt.currentProgram===fe&&nt.lightsStateVersion===kt)return xo(R,Ct),fe}else Ct.uniforms=St.getUniforms(R),j!==null&&R.isNodeMaterial&&j.build(R,ut,Ct),R.onBeforeCompile(Ct,B),fe=St.acquireProgram(Ct,zt),Yt.set(zt,fe),nt.uniforms=Ct.uniforms;const Pt=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pt.clippingPlanes=mt.uniform),xo(R,Ct),nt.needsLights=Sn(R),nt.lightsStateVersion=kt,nt.needsLights&&(Pt.ambientLightColor.value=at.state.ambient,Pt.lightProbe.value=at.state.probe,Pt.sunLights.value=at.state.sun,Pt.sunLightShadows.value=at.state.sunShadow,Pt.directionalLights.value=at.state.directional,Pt.directionalLightShadows.value=at.state.directionalShadow,Pt.spotLights.value=at.state.spot,Pt.spotLightShadows.value=at.state.spotShadow,Pt.rectAreaLights.value=at.state.rectArea,Pt.ltc_1.value=at.state.rectAreaLTC1,Pt.ltc_2.value=at.state.rectAreaLTC2,Pt.pointLights.value=at.state.point,Pt.pointLightShadows.value=at.state.pointShadow,Pt.hemisphereLights.value=at.state.hemi,Pt.sunShadowMatrix.value=at.state.sunShadowMatrix,Pt.sunShadowCascade.value=at.state.sunShadowCascade,Pt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Pt.spotLightMatrix.value=at.state.spotLightMatrix,Pt.spotLightMap.value=at.state.spotLightMap,Pt.pointShadowMatrix.value=at.state.pointShadowMatrix),nt.numLightProbeGrids=vo(O.state.lightProbeGridArray),nt.currentProgram=fe,nt.uniformsList=null,fe}function So(R,G,ut,nt,at){const Rt=jt.get(R),kt=Rt.currentProgram.id+","+nt+","+at;let Ct=Rt.programVariants.get(kt);return Ct===void 0?(Ct=Fa(R,G,ut),Rt.programVariants.set(kt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=nt,Rt.toneMapping=at),Ct}function ss(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=bc.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function xo(R,G){const ut=jt.get(R);ut.outputColorSpace=G.outputColorSpace,ut.batching=G.batching,ut.batchingColor=G.batchingColor,ut.instancing=G.instancing,ut.instancingColor=G.instancingColor,ut.instancingMorph=G.instancingMorph,ut.skinning=G.skinning,ut.morphTargets=G.morphTargets,ut.morphNormals=G.morphNormals,ut.morphColors=G.morphColors,ut.morphTargetsCount=G.morphTargetsCount,ut.numClippingPlanes=G.numClippingPlanes,ut.numIntersection=G.numClipIntersection,ut.vertexAlphas=G.vertexAlphas,ut.vertexTangents=G.vertexTangents,ut.toneMapping=G.toneMapping}function wl(R,G,ut,nt,at){G.isScene!==!0&&(G=fn),re.resetTextureUnits();const Rt=G.fog,kt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?G.environment:null,Ct=ot===null?B.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ae.workingColorSpace,zt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Yt=P.get(nt.envMap||kt,zt),ie=nt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,fe=!!ut.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Pt=!!ut.morphAttributes.position,_e=!!ut.morphAttributes.normal,nn=!!ut.morphAttributes.color;let Be=Oa;nt.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Be=B.toneMapping);const be=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,an=be!==void 0?be.length:0,Zt=jt.get(nt),En=O.state.lights;if(Pe===!0&&(we===!0||R!==lt)){const Je=R===lt&&nt.id===$;mt.setState(nt,R,Je)}let Re=!1,da=!1;nt.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==En.state.version||at.isBatchedMesh&&Zt.batching===!1||!at.isBatchedMesh&&Zt.batching===!0||at.isBatchedMesh&&Zt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Zt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Zt.instancing===!1||!at.isInstancedMesh&&Zt.instancing===!0||at.isSkinnedMesh&&Zt.skinning===!1||!at.isSkinnedMesh&&Zt.skinning===!0||at.isInstancedMesh&&Zt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Zt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Zt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Zt.instancingMorph===!1&&at.morphTexture!==null||Zt.envMap!==Yt||nt.fog===!0&&Zt.fog!==Rt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==mt.numPlanes||Zt.numIntersection!==mt.numIntersection)||Zt.vertexAlphas!==ie||Zt.vertexTangents!==fe||Zt.morphTargets!==Pt||Zt.morphNormals!==_e||Zt.morphColors!==nn||Zt.morphTargetsCount!==an||Zt.numLightProbeGrids!==vo(O.state.lightProbeGridArray)?Re=!0:(Zt.outputColorSpace!==Ct||Zt.toneMapping!==Be)&&(da=!0):(Re=!0,Zt.__version=nt.version);let se=Zt.currentProgram;(Re===!0||da===!0)&&(se=da===!0?So(nt,G,at,Ct,Be):Fa(nt,G,at),j&&nt.isNodeMaterial&&j.onUpdateProgram(nt,se,Zt));let br=!1,ii=!1,mi=!1;const de=se.getUniforms(),Ne=Zt.uniforms;if(It.useProgram(se.program)&&(br=!0,ii=!0,mi=!0),nt.id!==$&&($=nt.id,ii=!0),br||lt!==R){It.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),de.setValue(q,"projectionMatrix",R.projectionMatrix),de.setValue(q,"viewMatrix",R.matrixWorldInverse);const sn=de.map.cameraPosition;sn!==void 0&&sn.setValue(q,cn.setFromMatrixPosition(R.matrixWorld)),We.logarithmicDepthBuffer&&de.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&de.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),lt!==R&&(lt=R,ii=!0,mi=!0)}if(Zt.needsLights&&(En.state.sunShadowMap.length>0&&de.setValue(q,"sunShadowMap",En.state.sunShadowMap,re),En.state.directionalShadowMap.length>0&&de.setValue(q,"directionalShadowMap",En.state.directionalShadowMap,re),En.state.spotShadowMap.length>0&&de.setValue(q,"spotShadowMap",En.state.spotShadowMap,re),En.state.pointShadowMap.length>0&&de.setValue(q,"pointShadowMap",En.state.pointShadowMap,re)),at.isSkinnedMesh){de.setOptional(q,at,"bindMatrix"),de.setOptional(q,at,"bindMatrixInverse");const Je=at.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),de.setValue(q,"boneTexture",Je.boneTexture,re))}at.isBatchedMesh&&(de.setOptional(q,at,"batchingTexture"),de.setValue(q,"batchingTexture",at._matricesTexture,re),de.setOptional(q,at,"batchingIdTexture"),de.setValue(q,"batchingIdTexture",at._indirectTexture,re),de.setOptional(q,at,"batchingColorTexture"),at._colorsTexture!==null&&de.setValue(q,"batchingColorTexture",at._colorsTexture,re));const Zn=ut.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&pt.update(at,ut,se),(ii||Zt.receiveShadow!==at.receiveShadow)&&(Zt.receiveShadow=at.receiveShadow,de.setValue(q,"receiveShadow",at.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&G.environment!==null&&(Ne.envMapIntensity.value=G.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=z3()),ii){if(de.setValue(q,"toneMappingExposure",B.toneMappingExposure),Zt.needsLights&&Ni(Ne,mi),Rt&&nt.fog===!0&&wt.refreshFogUniforms(Ne,Rt),wt.refreshMaterialUniforms(Ne,nt,Et,yt,O.state.transmissionRenderTarget[R.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){const Je=D;let sn=0;for(const gi of O.state.lightProbeGridArray)gi.texture!==null&&(Je.textures[sn]=gi.texture,Je.min[sn]=gi.boundingBox.min,Je.max[sn]=gi.boundingBox.max,Je.resolution[sn]=gi.resolution,sn++);for(const gi in Je)Je[gi].length=sn;Ne.probesSH.value=Je.textures,Ne.probesMin.value=Je.min,Ne.probesMax.value=Je.max,Ne.probesResolution.value=Je.resolution}bc.upload(q,ss(Zt),Ne,re)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(bc.upload(q,ss(Zt),Ne,re),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&de.setValue(q,"center",at.center),de.setValue(q,"modelViewMatrix",at.modelViewMatrix),de.setValue(q,"normalMatrix",at.normalMatrix),de.setValue(q,"modelMatrix",at.matrixWorld),nt.uniformsGroups!==void 0){const Je=nt.uniformsGroups;for(let sn=0,gi=Je.length;sn<gi;sn++){const Dl=Je[sn];Qt.update(Dl,se),Qt.bind(Dl,se)}}return se}function Ni(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Sn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(R,G,ut){const nt=jt.get(R);nt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),jt.get(R.texture).__webglTexture=G,jt.get(R.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:ut,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const ut=jt.get(R);ut.__webglFramebuffer=G,ut.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,ut=0){ot=R,k=G,H=ut;let nt=null,at=!1,Rt=!1;if(R){const Ct=jt.get(R);if(Ct.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(q.FRAMEBUFFER,Ct.__webglFramebuffer),xt.copy(R.viewport),Vt.copy(R.scissor),$t=R.scissorTest,It.viewport(xt),It.scissor(Vt),It.setScissorTest($t),$=-1;return}else if(Ct.__webglFramebuffer===void 0)re.setupRenderTarget(R);else if(Ct.__hasExternalTextures)re.rebindTextures(R,jt.get(R.texture).__webglTexture,jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ie=R.depthTexture;if(Ct.__boundDepthTexture!==ie){if(ie!==null&&jt.has(ie)&&(R.width!==ie.image.width||R.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(R)}}const zt=R.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Rt=!0);const Yt=jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[G])?nt=Yt[G][ut]:nt=Yt[G],at=!0):R.samples>0&&re.useMultisampledRTT(R)===!1?nt=jt.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?nt=Yt[ut]:nt=Yt,xt.copy(R.viewport),Vt.copy(R.scissor),$t=R.scissorTest}else xt.copy(Mt).multiplyScalar(Et).floor(),Vt.copy(Gt).multiplyScalar(Et).floor(),$t=Se;if(ut!==0&&(nt=dt),It.bindFramebuffer(q.FRAMEBUFFER,nt)&&It.drawBuffers(R,nt),It.viewport(xt),It.scissor(Vt),It.setScissorTest($t),at){const Ct=jt.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ct.__webglTexture,ut)}else if(Rt){const Ct=G;for(let zt=0;zt<R.textures.length;zt++){const Yt=jt.get(R.textures[zt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+zt,Yt.__webglTexture,ut,Ct)}}else if(R!==null&&ut!==0){const Ct=jt.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ct.__webglTexture,ut)}$=-1};function Dn(R){const G=jt.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=We.textureFormatReadable(R.format),G.__typeReadable=We.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,ut,nt,at,Rt,kt,Ct=0){if(!(R&&R.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt],Array.isArray(zt)&&(zt=zt[0])),zt){It.bindFramebuffer(q.FRAMEBUFFER,zt);try{const Yt=R.textures[Ct],ie=Yt.format,fe=Yt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);const Pt=Dn(Yt);if(Pt.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-nt&&ut>=0&&ut<=R.height-at&&q.readPixels(G,ut,nt,at,At.convert(ie),At.convert(fe),Rt)}finally{const Yt=ot!==null?jt.get(ot).__webglFramebuffer:null;It.bindFramebuffer(q.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(R,G,ut,nt,at,Rt,kt,Ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt],Array.isArray(zt)&&(zt=zt[0])),zt)if(G>=0&&G<=R.width-nt&&ut>=0&&ut<=R.height-at){It.bindFramebuffer(q.FRAMEBUFFER,zt);const Yt=R.textures[Ct],ie=Yt.format,fe=Yt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);const Pt=Dn(Yt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,_e),q.bufferData(q.PIXEL_PACK_BUFFER,Rt.byteLength,q.STREAM_READ),q.readPixels(G,ut,nt,at,At.convert(ie),At.convert(fe),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const nn=ot!==null?jt.get(ot).__webglFramebuffer:null;It.bindFramebuffer(q.FRAMEBUFFER,nn);const Be=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await WE(q,Be,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,_e),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Rt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(_e),q.deleteSync(Be),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,ut=0){const nt=Math.pow(2,-ut),at=Math.floor(R.image.width*nt),Rt=Math.floor(R.image.height*nt),kt=G!==null?G.x:0,Ct=G!==null?G.y:0;re.setTexture2D(R,0),q.copyTexSubImage2D(q.TEXTURE_2D,ut,0,0,kt,Ct,at,Rt),It.unbindTexture()},this.copyTextureToTexture=function(R,G,ut=null,nt=null,at=0,Rt=0){let kt,Ct,zt,Yt,ie,fe,Pt,_e,nn;const Be=R.isCompressedTexture?R.mipmaps[Rt]:R.image;if(ut!==null)kt=ut.max.x-ut.min.x,Ct=ut.max.y-ut.min.y,zt=ut.isBox3?ut.max.z-ut.min.z:1,Yt=ut.min.x,ie=ut.min.y,fe=ut.isBox3?ut.min.z:0;else{const de=Math.pow(2,-at);kt=Math.floor(Be.width*de),Ct=Math.floor(Be.height*de),R.isDataArrayTexture?zt=Be.depth:R.isData3DTexture?zt=Math.floor(Be.depth*de):zt=1,Yt=0,ie=0,fe=0}nt!==null?(Pt=nt.x,_e=nt.y,nn=nt.z):(Pt=0,_e=0,nn=0);const be=At.convert(G.format),an=At.convert(G.type);let Zt;G.isData3DTexture?(re.setTexture3D(G,0),Zt=q.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(re.setTexture2DArray(G,0),Zt=q.TEXTURE_2D_ARRAY):(re.setTexture2D(G,0),Zt=q.TEXTURE_2D),It.activeTexture(q.TEXTURE0),It.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,G.flipY),It.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),It.pixelStorei(q.UNPACK_ALIGNMENT,G.unpackAlignment);const En=It.getParameter(q.UNPACK_ROW_LENGTH),Re=It.getParameter(q.UNPACK_IMAGE_HEIGHT),da=It.getParameter(q.UNPACK_SKIP_PIXELS),se=It.getParameter(q.UNPACK_SKIP_ROWS),br=It.getParameter(q.UNPACK_SKIP_IMAGES);It.pixelStorei(q.UNPACK_ROW_LENGTH,Be.width),It.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Be.height),It.pixelStorei(q.UNPACK_SKIP_PIXELS,Yt),It.pixelStorei(q.UNPACK_SKIP_ROWS,ie),It.pixelStorei(q.UNPACK_SKIP_IMAGES,fe);const ii=R.isDataArrayTexture||R.isData3DTexture,mi=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const de=jt.get(R),Ne=jt.get(G),Zn=jt.get(de.__renderTarget),Je=jt.get(Ne.__renderTarget);It.bindFramebuffer(q.READ_FRAMEBUFFER,Zn.__webglFramebuffer),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let sn=0;sn<zt;sn++)ii&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(R).__webglTexture,at,fe+sn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(G).__webglTexture,Rt,nn+sn)),q.blitFramebuffer(Yt,ie,Yt+kt,ie+Ct,Pt,_e,Pt+kt,_e+Ct,q.DEPTH_BUFFER_BIT,q.NEAREST);It.bindFramebuffer(q.READ_FRAMEBUFFER,null),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(at!==0||R.isRenderTargetTexture||jt.has(R)){const de=jt.get(R),Ne=jt.get(G);It.bindFramebuffer(q.READ_FRAMEBUFFER,X),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,it);for(let Zn=0;Zn<zt;Zn++)ii?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,de.__webglTexture,at,fe+Zn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,de.__webglTexture,at),mi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ne.__webglTexture,Rt,nn+Zn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ne.__webglTexture,Rt),at!==0?q.blitFramebuffer(Yt,ie,Yt+kt,ie+Ct,Pt,_e,Pt+kt,_e+Ct,q.COLOR_BUFFER_BIT,q.NEAREST):mi?q.copyTexSubImage3D(Zt,Rt,Pt,_e,nn+Zn,Yt,ie,kt,Ct):q.copyTexSubImage2D(Zt,Rt,Pt,_e,Yt,ie,kt,Ct);It.bindFramebuffer(q.READ_FRAMEBUFFER,null),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else mi?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(Zt,Rt,Pt,_e,nn,kt,Ct,zt,be,an,Be.data):G.isCompressedArrayTexture?q.compressedTexSubImage3D(Zt,Rt,Pt,_e,nn,kt,Ct,zt,be,Be.data):q.texSubImage3D(Zt,Rt,Pt,_e,nn,kt,Ct,zt,be,an,Be):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Rt,Pt,_e,kt,Ct,be,an,Be.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Rt,Pt,_e,Be.width,Be.height,be,Be.data):q.texSubImage2D(q.TEXTURE_2D,Rt,Pt,_e,kt,Ct,be,an,Be);It.pixelStorei(q.UNPACK_ROW_LENGTH,En),It.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Re),It.pixelStorei(q.UNPACK_SKIP_PIXELS,da),It.pixelStorei(q.UNPACK_SKIP_ROWS,se),It.pixelStorei(q.UNPACK_SKIP_IMAGES,br),Rt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&q.generateMipmap(Zt),It.unbindTexture()},this.initRenderTarget=function(R){jt.get(R).__webglFramebuffer===void 0&&re.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?re.setTextureCube(R,0):R.isData3DTexture?re.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?re.setTexture2DArray(R,0):re.setTexture2D(R,0),It.unbindTexture()},this.resetState=function(){k=0,H=0,ot=null,It.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ae._getUnpackColorSpace()}}function B3(o){const e=new GS({map:o});return e.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        vec2 texel = 1.0 / vec2(textureSize(map, 0));
        vec4 center = texture2D(map, vMapUv);
        vec3 nearby = (
          texture2D(map, vMapUv + vec2(texel.x, 0.0)).rgb +
          texture2D(map, vMapUv - vec2(texel.x, 0.0)).rgb +
          texture2D(map, vMapUv + vec2(0.0, texel.y)).rgb +
          texture2D(map, vMapUv - vec2(0.0, texel.y)).rgb
        ) * 0.25;
        vec3 detail = clamp((center.rgb - nearby) * 0.7, -0.07, 0.07);
        diffuseColor *= vec4(clamp(center.rgb + detail, 0.0, 1.0), center.a);
      #endif
    `)},e}const H3=Math.PI/4,iS=.003;function G3(o,e,i,s,u){const f=new F3({canvas:o,antialias:!0});f.setPixelRatio(Math.min(window.devicePixelRatio||1,2.5));const d=new MT,h=new Xi(55,1,.1,20),_=new Vp(10,96,48,0,Math.PI,Math.PI/4,Math.PI/2);_.scale(-1,1,1);let p=!1,S=!1,g={yaw:0,pitch:0},v=Fi.degToRad(h.fov/2),E=null;function T({yaw:L,pitch:O}){const M=H3-v-iS,w=Fi.clamp(Fi.degToRad(O),-M,M),J=Math.tan(v),B=Math.cos(w)-J*Math.abs(Math.sin(w)),W=Math.atan2(J*h.aspect,B),j=Fi.radToDeg(Math.PI/2-W-iS);return{yaw:Fi.clamp(L,-j,j),pitch:Fi.radToDeg(w)}}function U(){if(E=null,!S||p)return;const L=Fi.degToRad(g.yaw),O=Fi.degToRad(g.pitch);h.lookAt(-Math.sin(L)*Math.cos(O),Math.sin(O),Math.cos(L)*Math.cos(O)),f.render(d,h)}function y(){E===null&&(E=requestAnimationFrame(U))}const x=new VT().load(e,()=>{p||(S=!0,i(),y())},void 0,()=>{p||s()});x.colorSpace=hi,x.anisotropy=Math.min(f.capabilities.getMaxAnisotropy(),8);const C=B3(x);d.add(new yr(_,C));const I=new ResizeObserver(()=>{const{clientWidth:L,clientHeight:O}=o;!L||!O||(h.aspect=L/O,v=Math.min(Fi.degToRad(30),Math.atan(Math.tan(Fi.degToRad(49))/h.aspect)),g=T(g),u(g),h.fov=Fi.radToDeg(v*2),h.updateProjectionMatrix(),f.setSize(L,O,!1),y())});I.observe(o);function D(L){L.preventDefault(),s()}return o.addEventListener("webglcontextlost",D),{aim(L){return g=T(L),y(),g},dispose(){p=!0,I.disconnect(),o.removeEventListener("webglcontextlost",D),E!==null&&cancelAnimationFrame(E),x.dispose(),C.dispose(),_.dispose(),f.dispose()}}}function V3({source:o,title:e,designNote:i,language:s,onBack:u}){const f=ke.useRef(null),d=ke.useRef(null),h=ke.useRef(null),_=ke.useRef(null),p=ke.useRef({yaw:0,pitch:0}),[S,g]=ke.useState("loading"),v=s==="fa";ke.useEffect(()=>{const C=f.current;if(C)return C.showModal(),()=>C.close()},[]),ke.useEffect(()=>{const C=d.current;if(C)try{const I=G3(C,o,()=>g("ready"),()=>{h.current=null,g("fallback")},D=>{h.current&&(p.current=D)});return h.current=I,()=>{h.current=null,I.dispose()}}catch{g("fallback")}},[o]);function E(C,I){const D=h.current?.aim(C)??{yaw:Math.max(-65,Math.min(65,C.yaw)),pitch:Math.max(-30,Math.min(30,C.pitch))};p.current=D,I.style.setProperty("--pan-offset",`${D.yaw/3}%`),I.style.setProperty("--tilt-offset",`${D.pitch/4}%`)}function T(C){!C.isPrimary||C.button!==0||(_.current={id:C.pointerId,x:C.clientX,y:C.clientY},C.currentTarget.focus({preventScroll:!0}),C.currentTarget.setPointerCapture(C.pointerId))}function U(C){const I=_.current;if(!I||I.id!==C.pointerId)return;const D=C.currentTarget;E({yaw:p.current.yaw+(I.x-C.clientX)*100/D.clientWidth,pitch:p.current.pitch+(C.clientY-I.y)*70/D.clientHeight},D),I.x=C.clientX,I.y=C.clientY}function y(C){_.current?.id===C.pointerId&&(_.current=null)}function x(C){const D={ArrowLeft:{yaw:-10,pitch:0},ArrowRight:{yaw:10,pitch:0},ArrowUp:{yaw:0,pitch:8},ArrowDown:{yaw:0,pitch:-8}}[C.key];!D&&C.key!=="Home"||(C.preventDefault(),E(D?{yaw:p.current.yaw+D.yaw,pitch:p.current.pitch+D.pitch}:{yaw:0,pitch:0},C.currentTarget))}return Lt.jsxs("dialog",{className:"panorama",ref:f,dir:v?"rtl":"ltr","aria-labelledby":"panorama-title",onCancel:C=>{C.preventDefault(),u()},children:[Lt.jsxs("div",{className:"panorama-surface",tabIndex:0,"aria-label":v?"نمای ۱۸۰ درجه. با کلیدهای جهت‌دار نگاه کن":"180-degree view. Look with the arrow keys",onPointerDown:T,onPointerMove:U,onPointerUp:y,onPointerCancel:y,onLostPointerCapture:y,onKeyDown:x,children:[Lt.jsx("canvas",{ref:d,"aria-hidden":"true"}),S==="fallback"&&Lt.jsx("img",{className:"panorama-preview",src:o,alt:e})]}),Lt.jsxs("header",{className:"panorama-toolbar",children:[Lt.jsx("button",{type:"button",autoFocus:!0,onClick:u,children:v?"بازگشت به گالری":"Back to gallery"}),Lt.jsx("h2",{id:"panorama-title",children:e}),Lt.jsx("span",{className:"panorama-angle",children:"180°"})]}),S==="loading"&&Lt.jsx("p",{className:"panorama-status",role:"status",children:v?"در حال آماده‌سازی نما":"Loading the view"}),i&&Lt.jsxs("details",{className:"panorama-design-note",children:[Lt.jsx("summary",{children:v?"ایدهٔ طراحی":"Design notes"}),Lt.jsx("p",{children:i})]}),Lt.jsx("p",{className:"panorama-guide",children:S==="fallback"?v?"پیش‌نمایش تخت · برای دیدن اطراف بکش":"Flat preview · drag to look around":v?"برای نگاه کردن به بالا، پایین و اطراف بکش":"Drag to look up, down, and around"})]})}const X3="./taha-portrait-BZgSv7fG.png",k3=Array.from({length:28},(o,e)=>{const i=14+e*7%11;return{"--snow-x":4+e*29%93+"%","--snow-size":1.4+e*3%8*.32+"px","--snow-opacity":.28+e*5%9*.065,"--snow-drift":(e%2?1:-1)*(18+e*7%38)+"px","--snow-duration":i+"s","--snow-delay":-(e*53%101)/101*i+"s"}});function W3({language:o}){return Lt.jsxs("figure",{className:"orbit-portrait",children:[Lt.jsx("img",{src:X3,alt:o==="fa"?"طاها":"Taha",draggable:!1}),Lt.jsxs("figcaption",{className:"portrait-caption",dir:o==="fa"?"rtl":"ltr",children:[Lt.jsx("h1",{children:o==="fa"?"طاها":"Taha"}),Lt.jsx("p",{children:o==="fa"?"تامبنیل دیزاینر · ۱۶ ساله":"Thumbnail designer · 16 years old"}),Lt.jsx("p",{className:"portrait-contact",children:o==="fa"?"برای طراحی تامبنیل پیام بده":"Message me for thumbnail design"})]})]})}function q3(){return Lt.jsx("div",{className:"portrait-snow","aria-hidden":"true",children:k3.map((o,e)=>Lt.jsx("span",{style:o},e))})}const ax=[{name:"Instagram",url:"",icon:"M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.4a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z"},{name:"Telegram",url:"https://t.me/TahaDesigne8",icon:"M21.8 4.2c.2-.9-.7-1.4-1.5-1.1L2.6 10c-1 .4-1 1.2-.2 1.5l4.6 1.4L17.6 6.4c.5-.3.8-.1.4.3l-8.6 7.8-.3 4.5c.5 0 .7-.2 1-.5l2.2-2.1 4.6 3.4c.8.4 1.4.2 1.6-.7l3.3-14.9Z"}],Y3=ax.length;function Z3({language:o}){return Lt.jsx("ul",{className:"orbit-socials","aria-label":o==="fa"?"شبکه‌های اجتماعی":"Social profiles",children:ax.map(({name:e,url:i,icon:s})=>{const u=o==="en"?e:e==="Instagram"?"اینستاگرام":"تلگرام",f=Lt.jsxs(Lt.Fragment,{children:[Lt.jsx("span",{className:"social-icon",children:Lt.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:Lt.jsx("path",{d:s})})}),Lt.jsx("span",{className:"social-label",children:u})]});return Lt.jsx("li",{className:"orbit-social",children:i?Lt.jsx("a",{href:i,className:"social-item",children:f}):Lt.jsx("span",{className:"social-item",children:f})},e)})})}const aS=Math.PI/3,rS=-Math.PI*4.5;function Vi(o){return Math.min(1,Math.max(0,o))}function Na(o){return o*o*(3-2*o)}function Ri(o,e,i){return o+(e-o)*i}function sS(o,e,i,s,u){const f=1-u,d=h=>f**3*o[h]+3*f**2*u*e[h]+3*f*u**2*i[h]+u**3*s[h];return{x:d("x"),y:d("y"),z:d("z")}}function K3(o,e){const i=o<=620,s=Math.min(o*(i?.34:.285),420),u=Math.min(e*.07,68),f=e*.105,d=Math.min(o*(i?.25:.18),260),h=d*1.16;function _(x){return{x:Math.sin(x)*s,y:f+Math.cos(x)*u,z:Math.cos(x)*s}}const p=_(aS),S=_(rS),g=[{x:0,y:0,z:0,distance:0}];function v(x,C){for(let I=1;I<=C;I++){const D=x(I/C),L=g[g.length-1];g.push({...D,distance:L.distance+Math.hypot(D.x-L.x,D.y-L.y,D.z-L.z)})}return g[g.length-1].distance}const E=v(x=>sS(g[0],{x:o*.18,y:0,z:0},{x:p.x+s*.25,y:p.y-u*.43,z:p.z-s*.43},p,x),72),T=v(x=>_(Ri(aS,rS,x)),320),U=v(x=>sS(S,{x:S.x,y:S.y-u*.7,z:S.z-s*.26},{x:-o*.53,y:e*.39,z:-s*.13},{x:-o*.78,y:e*.64,z:s*.08},x),72);function y(x){const C=Math.min(Math.max(0,x),U);let I=0,D=g.length-1;for(;D-I>1;){const w=Math.floor((I+D)/2);g[w].distance<C?I=w:D=w}const L=g[I],O=g[D],M=(C-L.distance)/(O.distance-L.distance);return{x:Ri(L.x,O.x,M),y:Ri(L.y,O.y,M),z:Ri(L.z,O.z,M)}}return{locate:y,cardWidth:d,gap:h,entryEnd:E,exitStart:T,end:U,radius:s}}const Gh=16,oS=190,vc=510,lS=160;function Q3(o,e,i){const s=ke.useRef(null);return ke.useLayoutEffect(()=>{const u=s.current,f=i.current,d=f?.parentElement;if(!o||!u||!f||!d)return;const h=[...f.querySelectorAll(".card")].reverse(),_=[...d.querySelectorAll(".orbit-social")],p=window.matchMedia("(prefers-reduced-motion: reduce)");let S=0,g=0,v=!1,E=-1,T=0,U=0,y=0,x=0,C;function I(){cancelAnimationFrame(g),g=0,v=!1;for(const B of _)B.style.removeProperty("visibility"),B.style.removeProperty("transform")}function D(){if(v)return;v=!0;const B=performance.now();function W(j){const dt=j-B;_.forEach((X,it)=>{const k=dt-it*lS;if(k<0)return;const H=Vi(k/vc),ot=Vi((k-vc)/oS),$=it===0?-1:1,lt=Ri($*Math.min(T*.045,32),0,Na(H)),xt=k<vc?-U*.64*(1-H**2):-44*ot*(1-ot),Vt=14*$*(1-H)-3*$*Math.sin(Math.PI*ot);X.style.visibility="visible",X.style.transform="translate3d("+lt+"px,"+xt+"px,0) rotate("+Vt+"deg)"}),dt<vc+oS+(e-1)*lS&&(g=requestAnimationFrame(W))}g=requestAnimationFrame(W)}function L(){for(const B of h)B.inert=!1,B.style.removeProperty("--orbit-transform"),B.style.removeProperty("--orbit-opacity"),B.style.removeProperty("--orbit-blur"),B.style.removeProperty("--orbit-brightness")}function O(){if(S=0,!u||!d||!C)return;const B=u.getBoundingClientRect(),W=B.height-d.offsetHeight,j=p.matches||W<=Gh?0:Vi((-B.top-Gh)/(W-Gh-.5));if(j===E)return;E=j;const dt=j>0;if(d.dataset.orbitRunning=String(dt),!dt){L(),I(),d.style.removeProperty("--portrait-entrance"),d.style.removeProperty("--caption-entrance");return}const X=Na(j)*(C.end+C.gap*(h.length-1));d.style.setProperty("--portrait-entrance",String(Na(Vi((j-.025)/.16)))),d.style.setProperty("--caption-entrance",String(Na(Vi((j-.89)/.11))));for(const[it,k]of h.entries()){const H=Number(k.style.getPropertyValue("--offset")),ot=X-it*C.gap,$=C.locate(ot),lt=it===0?1:Na(Vi((ot+C.gap*.7)/(C.gap*1.4))),xt=Na(Vi(ot/C.entryEnd)),Vt=Na(Vi((ot-C.exitStart)/(C.end-C.exitStart))),$t=Math.abs(H)<=1&&(H===0||d.dataset.spotlight!=="true"),N=H*y*x,Q=Ri(N,$.x,lt),vt=Ri(H===0?0:y*.005625,$.y,lt),yt=Ri(H===0?0:-75,$.z,lt),Et=Ri(-18*$.x/C.radius,14,Vt),Bt=Ri(-9*H,Et,xt),te=Ri(H===0?1:.87,C.cardWidth/y,Math.max(xt,it===0?0:lt*Na(Vi(ot/(C.gap*.7))))),Mt=($t?1:Na(Vi(ot/(C.gap*.8))))*(1-Vt);k.inert=!0,k.style.setProperty("--orbit-transform","translate3d("+Q+"px,"+vt+"px,"+yt+"px) rotateY("+Bt+"deg) scale("+te+")"),k.style.setProperty("--orbit-opacity",String(Mt)),k.style.setProperty("--orbit-blur",(H===0?0:1.7*(1-xt))+"px"),k.style.setProperty("--orbit-brightness",String(Ri(1,.8+Vi(($.z+C.radius)/(2*C.radius))*.17,xt)))}j===1?D():v&&I()}function M(){S||(S=requestAnimationFrame(O))}function w(){!f||!d||(T=d.clientWidth,U=d.clientHeight,y=h[0]?.offsetWidth||1,x=parseFloat(getComputedStyle(f).getPropertyValue("--rail-spacing"))/100||.74,C=T>0&&U>0?K3(T,U):void 0,E=-1,M())}const J=new ResizeObserver(w);return J.observe(d),w(),window.addEventListener("scroll",M,{passive:!0}),p.addEventListener("change",w),()=>{J.disconnect(),cancelAnimationFrame(S),I(),L(),delete d.dataset.orbitRunning,d.style.removeProperty("--portrait-entrance"),d.style.removeProperty("--caption-entrance"),window.removeEventListener("scroll",M),p.removeEventListener("change",w)}},[o,e,i]),s}function J3({language:o,spotlight:e,onLanguageChange:i,onSpotlightChange:s}){return Lt.jsxs("header",{className:"gallery-toolbar",children:[Lt.jsx("span",{className:"designer-logo",role:"img","aria-label":o==="fa"?"نشان طاها":"Taha logo"}),Lt.jsxs("button",{className:"language-toggle",type:"button","aria-label":o==="fa"?"تغییر زبان به انگلیسی":"Switch to Persian",onClick:i,children:[Lt.jsx("span",{"data-selected":o==="en",children:"EN"}),Lt.jsx("span",{"data-selected":o==="fa",children:"FA"})]}),Lt.jsx("button",{className:"spotlight-toggle",type:"button","aria-label":o==="fa"?"روشنایی":"Lighting power","aria-pressed":e,onClick:s,children:Lt.jsx("span",{"aria-hidden":"true",children:"⏻"})})]})}function j3(o){const[e,i]=ke.useState(!1),[s,u]=ke.useState(!1);return ke.useEffect(()=>{const f=window.matchMedia("(prefers-reduced-motion: reduce)").matches,d=window.setTimeout(()=>i(!0),f?0:460),h=window.setTimeout(()=>u(!0),2200);return()=>{window.clearTimeout(d),window.clearTimeout(h)}},[]),!s&&!(e&&o)}function $3({loading:o,language:e}){return Lt.jsxs("div",{className:"gallery-intro","data-loading":o,"aria-hidden":!o,children:[Lt.jsxs("div",{className:"intro-reel","aria-hidden":"true",children:[Lt.jsx("span",{}),Lt.jsx("span",{}),Lt.jsx("span",{})]}),Lt.jsx("p",{role:"status",children:e==="fa"?"در حال آماده‌سازی گالری":"Getting the gallery ready"})]})}function uS(o){if(o.pointerType!=="mouse")return;const e=o.currentTarget,i=e.getBoundingClientRect(),s=(o.clientX-i.left)/i.width*2-1,u=(o.clientY-i.top)/i.height*2-1;e.style.setProperty("--pointer-x",String(s)),e.style.setProperty("--pointer-y",String(u))}function tC(o){const{style:e}=o.currentTarget;e.removeProperty("--pointer-x"),e.removeProperty("--pointer-y")}function eC({image:o,smallImage:e,description:i,title:s,direction:u,offset:f,onImageReady:d,onSelect:h,onOpen:_}){const p=f===0,S=p?"center":Math.abs(f)===1?"side":"offstage";return Lt.jsxs("figure",{className:"card","data-position":S,style:{"--offset":f},onPointerEnter:p?uS:void 0,onPointerMove:p?uS:void 0,onPointerLeave:tC,children:[Lt.jsxs("div",{className:"card-artwork",children:[Lt.jsx("img",{src:o,srcSet:`${e} 640w, ${o} 1280w`,sizes:"(max-width: 620px) 68vw, (max-width: 1649px) 57vw, 940px",alt:i,width:"1280",height:"720",draggable:!1,onLoad:d,onError:d}),S==="side"&&Lt.jsx("button",{className:"card-select",type:"button","aria-label":s,onClick:h}),Lt.jsx("button",{className:"card-open",type:"button","aria-haspopup":"dialog","aria-label":u==="rtl"?`ورود به نمای ۱۸۰ درجهٔ ${s}`:`Open the 180-degree view of ${s}`,onClick:_,children:Lt.jsxs("span",{className:"card-open-label","aria-hidden":"true",children:[u==="rtl"?"دیدن پروژه":"View project",Lt.jsx("bdi",{children:"180°"})]})})]}),Lt.jsx("figcaption",{dir:u,children:s})]})}const nC="./pendant-reference-C5IQaTni.png";function iC(){return Lt.jsxs("div",{className:"pendant-lamp",children:[Lt.jsx("div",{className:"pendant-cable"}),Lt.jsx("div",{className:"pendant-shade",children:Lt.jsx("img",{src:nC,alt:"",draggable:!1,width:"1024",height:"1536"})})]})}function aC(){return Lt.jsxs("div",{className:"pendant-lighting","aria-hidden":"true",children:[Lt.jsx("div",{className:"pendant-vignette"}),Lt.jsx("div",{className:"pendant-beam"}),Lt.jsx(iC,{})]})}const rx=640,rC=160,sC=8,oC=22;function lC(o){const e=ke.useRef(null),[i,s]=ke.useState(0),u=ke.useRef(0),f=ke.useRef(0);function d(h,_=!1){h<0||h>=o||u.current===h||!_&&performance.now()<f.current||(u.current=h,f.current=performance.now()+rx,s(h))}return ke.useEffect(()=>{const h=e.current;if(!h)return;const _=()=>window.scrollY<=1&&Math.abs(h.getBoundingClientRect().top)<=1,p=window.matchMedia("(prefers-reduced-motion: reduce)");let S=-1/0,g=!1,v=!1,E=0,T=null;function U(D){const L=u.current+D;return L>=0&&L<o}function y(D){if(e.current?.dataset.loading==="true"||D.ctrlKey||p.matches||Math.abs(D.deltaX)>=Math.abs(D.deltaY))return;const L=performance.now();if(L-S>rC&&(g=_()&&U(Math.sign(D.deltaY)),v=!1,E=0),S=L,!g||(D.preventDefault(),v))return;const O=D.deltaMode===WheelEvent.DOM_DELTA_LINE?16:D.deltaMode===WheelEvent.DOM_DELTA_PAGE?window.innerHeight:1;if(E+=D.deltaY*O,Math.abs(E)<sC)return;v=!0;const M=Math.sign(E);U(M)&&d(u.current+M,!0)}function x(D){const L=D.touches[0];T=D.touches.length===1&&!p.matches&&_()&&e.current?.dataset.loading!=="true"?{x:L.clientX,y:L.clientY,moved:!1}:null}function C(D){if(!T||D.touches.length!==1)return;const L=D.touches[0],O=T.y-L.clientY,M=Math.sign(O);if(T.captures===void 0){if(Math.abs(O)<3)return;const w=L.clientX-T.x;T.captures=Math.abs(O)>Math.abs(w)&&U(M)}!T.captures||!D.cancelable||(D.preventDefault(),!(T.moved||Math.abs(O)<oC)&&(T.moved=!0,U(M)&&d(u.current+M,!0)))}function I(){T=null}return h.addEventListener("wheel",y,{passive:!1}),h.addEventListener("touchstart",x,{passive:!0}),h.addEventListener("touchmove",C,{passive:!1}),h.addEventListener("touchend",I),h.addEventListener("touchcancel",I),()=>{h.removeEventListener("wheel",y),h.removeEventListener("touchstart",x),h.removeEventListener("touchmove",C),h.removeEventListener("touchend",I),h.removeEventListener("touchcancel",I)}},[o]),{galleryRef:e,activeIndex:i,selectSlide:d}}function uC(o,e){const i=gr.length,s=Math.floor(i/2);return(o-e+i+s)%i-s}function cS(){const o=window.history.state?.thumbnailPanorama;return gr.find(e=>e.id===o)??null}function cC(){const{galleryRef:o,activeIndex:e,selectSlide:i}=lC(gr.length),[s,u]=ke.useState("fa"),[f,d]=ke.useState(!1),[h,_]=ke.useState(!1),[p,S]=ke.useState(!1),g=ke.useRef(null),v=ke.useRef(null),[E,T]=ke.useState(cS),U=j3(h),y=gr.length-1,x=Q3(e===y,Y3,g),C=s==="fa"?"rtl":"ltr";ke.useEffect(()=>{document.documentElement.lang=s},[s]),ke.useEffect(()=>{e!==0&&S(!0)},[e]),ke.useEffect(()=>{function L(){const O=cS();T(O),O||requestAnimationFrame(()=>v.current?.focus({preventScroll:!0}))}return window.addEventListener("popstate",L),()=>window.removeEventListener("popstate",L)},[]);function I(L){const O=gr[L];v.current=document.activeElement instanceof HTMLElement?document.activeElement:null,window.history.pushState({...window.history.state,thumbnailPanorama:O.id},""),T(O)}function D(L){const M={ArrowDown:1,ArrowRight:1,PageDown:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[L.key];!M||window.scrollY>1||M>0&&e===y||(L.preventDefault(),L.repeat||i(e+M))}return Lt.jsxs("main",{children:[Lt.jsx("div",{className:"gallery-runway",ref:x,"data-ready":e===y,children:Lt.jsxs("section",{className:"gallery",ref:o,"data-loading":U,"aria-label":s==="fa"?"گالری تامبنیل":"Thumbnail gallery",style:{"--active-index":e,"--scene-duration":`${rx}ms`},children:[Lt.jsx($3,{loading:U,language:s}),Lt.jsxs("div",{className:"screen","data-spotlight":f,inert:U,children:[Lt.jsx("div",{className:"backdrop","aria-hidden":"true",children:gr.map(({id:L,smallImage:O},M)=>Lt.jsx("img",{src:O,alt:"","data-active":M===e},L))}),Lt.jsx("div",{className:"gallery-halos","aria-hidden":"true",children:gr.map(({id:L,haloOpacity:O},M)=>Lt.jsx("span",{"data-active":M===e,style:{"--halo-opacity":O}},L))}),Lt.jsx(q3,{}),Lt.jsx(aC,{}),Lt.jsx(J3,{language:s,spotlight:f,onLanguageChange:()=>u(s==="fa"?"en":"fa"),onSpotlightChange:()=>d(L=>!L)}),Lt.jsxs("div",{className:"stage",ref:g,tabIndex:0,onKeyDown:D,children:[gr.map((L,O)=>Lt.jsx(eC,{image:L.image,smallImage:L.smallImage,description:s==="fa"?L.description:L.englishDescription,title:s==="fa"?L.title:L.englishTitle,direction:C,offset:uC(O,e),onImageReady:O===0?()=>_(!0):void 0,onOpen:()=>I(O),onSelect:()=>{i(O,!0),g.current?.focus({preventScroll:!0})}},L.id)),Lt.jsx(W3,{language:s})]}),Lt.jsx("div",{className:"gallery-guide",children:Lt.jsx("p",{className:"gallery-hint","data-visible":!p||e===y,dir:C,children:e===y?s==="fa"?"برای ادامه به پایین برو":"Scroll down to continue":Lt.jsxs(Lt.Fragment,{children:[Lt.jsx("span",{className:"hint-wheel",children:s==="fa"?"برای دیدن تصویر بعدی اسکرول کن":"Scroll to see the next image"}),Lt.jsx("span",{className:"hint-touch",children:s==="fa"?"برای دیدن تصویر بعدی به بالا بکش":"Swipe up to see the next image"})]})})}),Lt.jsx(Z3,{language:s})]})]})}),E&&Lt.jsx(V3,{source:E.panorama,designNote:E.designNote?.[s],title:s==="fa"?E.title:E.englishTitle,language:s,onBack:()=>window.history.back()},E.id)]})}const sx=document.getElementById("root");if(!sx)throw new Error("Missing gallery mount element");Zy.createRoot(sx).render(Lt.jsx(ke.StrictMode,{children:Lt.jsx(cC,{})}));
