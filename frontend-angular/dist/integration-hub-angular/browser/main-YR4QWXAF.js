import{$ as La,$n as ko$1,$r as ve$1,$t as YW,A as Fn$1,Ar as qx,At as St$2,B as I$1,Br as so$1,C as E4,Ci as zS,Cr as pC,Ct as Re$2,D as Ei$2,Dn as de$2,Dt as Ry,E as Ee$2,Er as q,Et as Rx,F as Gr,Fn as fy,Fr as ro$1,Gn as j$1,Gr as tl,Gt as V$1,Hn as io$1,In as g,J as KD,Jn as je$1,Jr as tt$1,Jt as Vt$1,K as Jr,Kr as tn,L as HS,Ln as gn$1,Lr as sD,Lt as To$1,M as G,Mn as f5,N as GS,Nn as fc,O as F$1,Or as qa,Ot as S$,P as Ga,Pr as rl,Q as LD,Qn as kn$1,Qt as YN,R as HW,Rn as hd,Rt as Tx,Si as z3,Sn as ce$2,T as E_,Tr as pt$3,U as Jb,Un as ip,Ur as sy,Ut as Ut$1,Vn as ht$3,Vr as sp,Vt as Ub,W as Jd,Wn as iy,Wr as tf,Wt as Uy,X as Kc,Xn as k$2,Xr as ur$1,Xt as X8,Y as Kb,Yn as jm,Yr as u5,Z as L,Zn as kM,Zr as ut$3,_ as D$,_n as b$1,_t as Py,a as AM,an as ZC,b as DT,bi as yo$1,bn as bu,br as oo$1,bt as Qi$1,ci as wi$1,ct as N,d as Be$2,di as wt$3,dn as _T,dt as Nt$1,ei as vn$1,er as le$2,et as Le,f as Bm,fi as ww,fn as _e,fr as nl,ft as O$1,g as Co$1,gi as xc,gn as ay,gt as Pn$1,h as Ci$2,hi as xa,hn as ar$1,ht as PD,i as AD,in as Z$1,ir as mM,j as Ft,jn as ey,jr as r4,jt as T,k as FS,kn as el,kt as SE,l as BD,ln as _,lr as n4,m as C4,mi as xM,mn as al,mr as nt$1,n as $_,ni as vt$3,nn as Yi$2,nt as Lr,o as Af,on as ZW,ot as M_,pi as xD,pr as np,pt as OD,qr as tr$1,r as $b,rn as Yt$1,rr as m$1,s as Ao$1,sn as Ze$1,sr as mp,st as Me$2,ti as vo$1,tn as Ye$1,tr as lp,u as B_,ui as wo$1,ut as No$1,v as DD,vi as y_,vn as bi$1,vr as oe$1,vt as QW,wi as zx,wr as pr$1,wt as Rn$1,x as Dn$2,xi as yy,xr as op,xt as RD,y as DG,yi as yn$1,yn as bn$1,yt as Qc,z as He$1,zn as he$2,zr as se$1,zt as U$2}from"./chunk-DhJJEWG-.js";var s=class e{http=m$1(fc);environments(){return this.http.get(`/api/environments`)}login(t,r,a){return this.http.post(`/api/auth/login`,{username:t,password:r,environment:a})}me(){return this.http.get(`/api/auth/me`)}changePassword(t){return this.http.put(`/api/auth/password`,{newPassword:t})}static ɵfac=function(r){return new(r||e)};static ɵprov=O$1({token:e,factory:e.ɵfac,providedIn:`root`})};var f=`primary`;var We=Symbol(`RouteTitle`);var er=class{params;constructor(n){this.params=n||{}}has(n){return Object.hasOwn(this.params,n)}get(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e[0]:e}return null}getAll(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function ce$1(t){return new er(t)}function Qt(t,n,e){for(let r=0;r<t.length;r++){let i=t[r],o=n[r];if(i[0]===`:`)e[i.substring(1)]=o;else if(i!==o.path)return!1}return!0}function pn(t,n,e){let r=e.path.split(`/`),i=r.indexOf(`**`);if(i===-1){if(r.length>t.length||e.pathMatch===`full`&&(n.hasChildren()||r.length<t.length))return null;let s={},c=t.slice(0,r.length);return Qt(r,c,s)?{consumed:c,posParams:s}:null}if(i!==r.lastIndexOf(`**`))return null;let o=r.slice(0,i),a=r.slice(i+1);if(o.length+a.length>t.length||e.pathMatch===`full`&&n.hasChildren()&&e.path!==`**`)return null;let u={};return!Qt(o,t.slice(0,o.length),u)||!Qt(a,t.slice(t.length-a.length),u)?null:{consumed:t,posParams:u}}function ht$2(t){return new Promise((n,e)=>{t.pipe(PD()).subscribe({next:r=>n(r),error:r=>e(r)})})}function ci(t,n){if(t.length!==n.length)return!1;for(let e=0;e<t.length;++e)if(!H$1(t[e],n[e]))return!1;return!0}function H$1(t,n){let e=t?tr(t):void 0,r=n?tr(n):void 0;if(!e||!r||e.length!=r.length)return!1;let i;for(let o=0;o<e.length;o++)if(i=e[o],!gn(t[i],n[i]))return!1;return!0}function tr(t){return[...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function gn(t,n){if(Array.isArray(t)&&Array.isArray(n)){if(t.length!==n.length)return!1;let e=[...t].sort(),r=[...n].sort();return e.every((i,o)=>r[o]===i)}else return t===n}function li(t){return t.length>0?t[t.length-1]:null}function Ke(t){return DD(t)?t:oo$1(t)?Be$2(Promise.resolve(t)):tt$1(t)}function vn(t){return DD(t)?ht$2(t):Promise.resolve(t)}var di={exact:yn,subset:Rn};var mn={exact:hi,subset:fi,ignored:()=>!0};var gr={paths:`exact`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`exact`};var Re$1={paths:`subset`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`subset`};function vr(t,n,e){let r=t instanceof E$1?t:n.parseUrl(t);return Dn$2(()=>ft$2(n.lastSuccessfulNavigation()?.finalUrl??new E$1,r,e))}function ft$2(t,n,e){let r=_(_({},Re$1),e||{});return di[r.paths](t.root,n.root,r.matrixParams)&&mn[r.queryParams](t.queryParams,n.queryParams)&&!(r.fragment===`exact`&&t.fragment!==n.fragment)}function hi(t,n){return H$1(t,n)}function yn(t,n,e){if(!ue$1(t.segments,n.segments)||!ct$2(t.segments,n.segments,e)||t.numberOfChildren!==n.numberOfChildren)return!1;for(let r in n.children)if(!t.children[r]||!yn(t.children[r],n.children[r],e))return!1;return!0}function fi(t,n){return Object.keys(n).length<=Object.keys(t).length&&Object.keys(n).every(e=>gn(t[e],n[e]))}function Rn(t,n,e){return Sn(t,n,n.segments,e)}function Sn(t,n,e,r){if(t.segments.length>e.length){let i=t.segments.slice(0,e.length);return!(!ue$1(i,e)||n.hasChildren()||!ct$2(i,e,r))}else if(t.segments.length===e.length){if(!ue$1(t.segments,e)||!ct$2(t.segments,e,r))return!1;for(let i in n.children)if(!t.children[i]||!Rn(t.children[i],n.children[i],r))return!1;return!0}else{let i=e.slice(0,t.segments.length),o=e.slice(t.segments.length);return!ue$1(t.segments,i)||!ct$2(t.segments,i,r)||!t.children[f]?!1:Sn(t.children[f],n,o,r)}}function ct$2(t,n,e){return n.every((r,i)=>mn[e](t[i].parameters,r.parameters))}var E$1=class{root;queryParams;fragment;_queryParamMap;constructor(n=new m([],{}),e={},r=null){this.root=n,this.queryParams=e,this.fragment=r}get queryParamMap(){return this._queryParamMap??=ce$1(this.queryParams),this._queryParamMap}toString(){return mi.serialize(this)}};var m=class{segments;children;parent=null;constructor(n,e){this.segments=n,this.children=e,Object.values(e).forEach(r=>r.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return lt$3(this)}};var J=class{path;parameters;_parameterMap;constructor(n,e){this.path=n,this.parameters=e}get parameterMap(){return this._parameterMap??=ce$1(this.parameters),this._parameterMap}toString(){return wn(this)}};function pi(t,n){return ue$1(t,n)&&t.every((e,r)=>H$1(e.parameters,n[r].parameters))}function ue$1(t,n){return t.length!==n.length?!1:t.every((e,r)=>e.path===n[r].path)}function gi(t,n){let e=[];return Object.entries(t.children).forEach(([r,i])=>{r===f&&(e=e.concat(n(i,r)))}),Object.entries(t.children).forEach(([r,i])=>{r!==f&&(e=e.concat(n(i,r)))}),e}var he$1=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:()=>new X$2})}return t})();var X$2=class{parse(n){let e=new nr(n);return new E$1(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(n){let e=`/${pe(n.root,!0)}`;vi(e)&&(e=`/`);let r=Ci$1(n.queryParams),i=typeof n.fragment==`string`?`#${Ri$2(n.fragment)}`:``;return`${e}${r}${i}`}};var an=`http://fake`;function vi(t){try{let n=new URL(t,an);return n.origin!==an||n.pathname.startsWith(`//`)}catch{return!0}}var mi=new X$2;function lt$3(t){return t.segments.map(n=>wn(n)).join(`/`)}function pe(t,n){if(!t.hasChildren())return lt$3(t);if(n){let e=t.children[f]?pe(t.children[f],!1):``,r=[];return Object.entries(t.children).forEach(([i,o])=>{i!==f&&r.push(`${i}:${pe(o,!1)}`)}),r.length>0?`${e}(${r.join(`//`)})`:e}else{if(Object.keys(t.children).length===1&&t.children[f]!=null)return`${lt$3(t)}/${pe(t.children[f],!1)}`;let e=gi(t,(r,i)=>i===f?[yi(pe(t.children[f],!1))]:[`${i}:${pe(r,!1)}`]);return`${lt$3(t)}/(${e.join(`//`)})`}}function yi(t){return t.replace(bn,n=>n.replace(/:/g,`%3A`))}function Cn(t){return encodeURIComponent(t).replace(/%40/g,`@`).replace(/%3A/gi,`:`).replace(/%24/g,`$`).replace(/%2C/gi,`,`)}function st$1(t){return Cn(t).replace(/%3B/gi,`;`)}function Ri$2(t){return encodeURI(t)}function rr(t){return Cn(t).replace(/\(/g,`%28`).replace(/\)/g,`%29`).replace(/%26/gi,`&`)}function dt$2(t){return decodeURIComponent(t)}function sn(t){return dt$2(t.replace(/\+/g,`%20`))}function wn(t){return`${rr(t.path)}${Si$1(t.parameters)}`}function Si$1(t){return Object.entries(t).map(([n,e])=>`;${rr(n)}=${rr(e)}`).join(``)}function Ci$1(t){let n=Object.entries(t).map(([e,r])=>Array.isArray(r)?r.map(i=>`${st$1(e)}=${st$1(i)}`).join(`&`):`${st$1(e)}=${st$1(r)}`).filter(e=>e);return n.length?`?${n.join(`&`)}`:``}var Yt=1073741824;function pt$2(t,n,e){Number(n)>=32&&!Object.hasOwn(t,Yt)&&(t[Yt]=e,delete t[Yt]),t[n]=e}var bn=/^[^\/()?;#]+/;function Zt(t){let n=t.match(bn);return n?n[0]:``}var wi=/^[^\/()?;=#]+/;function bi(t){let n=t.match(wi);return n?n[0]:``}var Ii$1=/^[^=?&#]+/;function Mi$1(t){let n=t.match(Ii$1);return n?n[0]:``}var Ei$1=/^[^&#]+/;function Ai$1(t){let n=t.match(Ei$1);return n?n[0]:``}var nr=class{url;remaining;constructor(n){this.url=n,this.remaining=n}parseRootSegment(){for(;this.consumeOptional(`/`););return this.remaining===``||this.peekStartsWith(`?`)||this.peekStartsWith(`#`)?new m([],{}):new m([],this.parseChildren())}parseQueryParams(){let n={};if(this.consumeOptional(`?`))do this.parseQueryParam(n);while(this.consumeOptional(`&`));return n}parseFragment(){return this.consumeOptional(`#`)?decodeURIComponent(this.remaining):null}parseChildren(n=0){if(n>50)throw new b$1(4010,!1);if(this.remaining===``)return{};this.consumeOptional(`/`);let e=[];for(this.peekStartsWith(`(`)||e.push(this.parseSegment());this.peekStartsWith(`/`)&&!this.peekStartsWith(`//`)&&!this.peekStartsWith(`/(`);)this.capture(`/`),e.push(this.parseSegment());let r={};this.peekStartsWith(`/(`)&&(this.capture(`/`),r=this.parseParens(!0,n));let i={};return this.peekStartsWith(`(`)&&(i=this.parseParens(!1,n)),(e.length>0||Object.keys(r).length>0)&&(i[f]=new m(e,r)),i}parseSegment(){let n=Zt(this.remaining);if(n===``&&this.peekStartsWith(`;`))throw new b$1(4009,!1);return this.capture(n),new J(dt$2(n),this.parseMatrixParams())}parseMatrixParams(){let n={};for(;this.consumeOptional(`;`);)this.parseParam(n);return n}parseParam(n){let e=bi(this.remaining);if(!e)return;this.capture(e);let r=``;if(this.consumeOptional(`=`)){let i=Zt(this.remaining);i&&(r=i,this.capture(r))}pt$2(n,dt$2(e),dt$2(r))}parseQueryParam(n){let e=Mi$1(this.remaining);if(!e)return;this.capture(e);let r=``;if(this.consumeOptional(`=`)){let a=Ai$1(this.remaining);a&&(r=a,this.capture(r))}let i=sn(e),o=sn(r);if(Object.hasOwn(n,i)){let a=n[i];Array.isArray(a)||(a=[a],n[i]=a),a.push(o)}else n[i]=o}parseParens(n,e){let r=Object.create(null);for(this.capture(`(`);!this.consumeOptional(`)`)&&this.remaining.length>0;){let i=Zt(this.remaining),o=this.remaining[i.length];if(o!==`/`&&o!==`)`&&o!==`;`)throw new b$1(4010,!1);let a;i.indexOf(`:`)>-1?(a=i.slice(0,i.indexOf(`:`)),this.capture(a),this.capture(`:`)):n&&(a=f);let u=this.parseChildren(e+1),s=Object.keys(u).length===1&&u[f]?u[f]:new m([],u);pt$2(r,a??f,s),this.consumeOptional(`//`)}return r}peekStartsWith(n){return this.remaining.startsWith(n)}consumeOptional(n){return this.peekStartsWith(n)?(this.remaining=this.remaining.substring(n.length),!0):!1}capture(n){if(!this.consumeOptional(n))throw new b$1(4011,!1)}};function In(t){return t.segments.length>0?new m([],{[f]:t}):t}function Mn(t){let n=Object.create(null);for(let[r,i]of Object.entries(t.children)){let o=Mn(i);if(r===f&&o.segments.length===0&&o.hasChildren())for(let[a,u]of Object.entries(o.children))pt$2(n,a,u);else(o.segments.length>0||o.hasChildren())&&pt$2(n,r,o)}return Ni$1(new m(t.segments,n))}function Ni$1(t){if(t.numberOfChildren===1&&t.children[f]){let n=t.children[f];return new m(t.segments.concat(n.segments),n.children)}return t}function ee$1(t){return t instanceof E$1}function En(t,n,e=null,r=null,i=new X$2){return Nn(An(t),n,e,r,i)}function An(t){let n;function e(o){let a={};for(let s of o.children){let c=e(s);a[s.outlet]=c}let u=new m(o.url,a);return o===t&&(n=u),u}let i=In(e(t.root));return n??i}function Nn(t,n,e,r,i){let o=t;for(;o.parent;)o=o.parent;if(n.length===0)return Jt(o,o,o,e,r,i);let a=Di$1(n);if(a.toRoot())return Jt(o,o,new m([],{}),e,r,i);let u=Ti$1(a,o,t),s=u.processChildren?xe$1(u.segmentGroup,u.index,a.commands):Tn(u.segmentGroup,u.index,a.commands);return Jt(o,u.segmentGroup,s,e,r,i)}function gt$1(t){return typeof t==`object`&&t!=null&&!t.outlets&&!t.segmentPath}function qe$1(t){return typeof t==`object`&&t!=null&&t.outlets}function un(t,n,e){t||=`ɵ`;let r=new E$1;return r.queryParams={[t]:n},e.parse(e.serialize(r)).queryParams[t]}function Jt(t,n,e,r,i,o){let a={};for(let[c,l]of Object.entries(r??{}))l!=null&&(a[c]=Array.isArray(l)?l.map(v=>un(c,v,o)):un(c,l,o));let u;t===n?u=e:u=Dn$1(t,n,e);return new E$1(In(Mn(u)),a,i)}function Dn$1(t,n,e){let r=Object.create(null);return Object.entries(t.children).forEach(([i,o])=>{o===n?r[i]=e:r[i]=Dn$1(o,n,e)}),new m(t.segments,r)}var vt$2=class{isAbsolute;numberOfDoubleDots;commands;constructor(n,e,r){if(this.isAbsolute=n,this.numberOfDoubleDots=e,this.commands=r,n&&r.length>0&&gt$1(r[0]))throw new b$1(4003,!1);let i=r.find(qe$1);if(i&&i!==li(r))throw new b$1(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]==`/`}};function Di$1(t){if(typeof t[0]==`string`&&t.length===1&&t[0]===`/`)return new vt$2(!0,0,t);let n=0,e=!1,r=t.reduce((i,o,a)=>{if(typeof o==`object`&&o!=null){if(o.outlets){let u={};return Object.entries(o.outlets).forEach(([s,c])=>{u[s]=typeof c==`string`?c.split(`/`):c}),[...i,{outlets:u}]}if(o.segmentPath)return[...i,o.segmentPath]}return typeof o!=`string`?[...i,o]:a===0?(o.split(`/`).forEach((u,s)=>{s==0&&u===`.`||(s==0&&u===``?e=!0:u===`..`?n++:u!=``&&i.push(u))}),i):[...i,o]},[]);return new vt$2(e,n,r)}var ve=class{segmentGroup;processChildren;index;constructor(n,e,r){this.segmentGroup=n,this.processChildren=e,this.index=r}};function Ti$1(t,n,e){if(t.isAbsolute)return new ve(n,!0,0);if(!e)return new ve(n,!1,NaN);if(e.parent===null)return new ve(e,!0,0);let r=gt$1(t.commands[0])?0:1;return _i(e,e.segments.length-1+r,t.numberOfDoubleDots)}function _i(t,n,e){let r=t,i=n,o=e;for(;o>i;){if(o-=i,r=r.parent,!r)throw new b$1(4005,!1);i=r.segments.length}return new ve(r,!1,i-o)}function Ui(t){return qe$1(t[0])?t[0].outlets:{[f]:t}}function Tn(t,n,e){if(t??=new m([],{}),t.segments.length===0&&t.hasChildren())return xe$1(t,n,e);let r=Oi$1(t,n,e),i=e.slice(r.commandIndex);if(r.match&&r.pathIndex<t.segments.length){let o=new m(t.segments.slice(0,r.pathIndex),{});return o.children[f]=new m(t.segments.slice(r.pathIndex),t.children),xe$1(o,0,i)}else return r.match&&i.length===0?new m(t.segments,{}):r.match&&!t.hasChildren()?ir(t,n,e):r.match?xe$1(t,0,i):ir(t,n,e)}function xe$1(t,n,e){if(e.length===0)return new m(t.segments,{});{let r=Ui(e),i=Object.create(null);if(Object.keys(r).some(o=>o!==f)&&t.children[f]&&t.numberOfChildren===1&&t.children[f].segments.length===0){let o=xe$1(t.children[f],n,e);return new m(t.segments,o.children)}return Object.entries(r).forEach(([o,a])=>{typeof a==`string`&&(a=[a]),a!==null&&(i[o]=Tn(t.children[o],n,a))}),Object.entries(t.children).forEach(([o,a])=>{r[o]===void 0&&(i[o]=a)}),new m(t.segments,i)}}function Oi$1(t,n,e){let r=0,i=n,o={match:!1,pathIndex:0,commandIndex:0};for(;i<t.segments.length;){if(r>=e.length)return o;let a=t.segments[i],u=e[r];if(qe$1(u))break;let s=`${u}`,c=r<e.length-1?e[r+1]:null;if(i>0&&s===void 0)break;if(s&&c&&typeof c==`object`&&c.outlets===void 0){if(!ln(s,c,a))return o;r+=2}else{if(!ln(s,{},a))return o;r++}i++}return{match:!0,pathIndex:i,commandIndex:r}}function ir(t,n,e){let r=t.segments.slice(0,n),i=0;for(;i<e.length;){let o=e[i];if(qe$1(o))return new m(r,Pi$1(o.outlets));if(i===0&&gt$1(e[0])){let s=t.segments[n];r.push(new J(s.path,cn(e[0]))),i++;continue}let a=qe$1(o)?o.outlets[f]:`${o}`,u=i<e.length-1?e[i+1]:null;a&&u&&gt$1(u)?(r.push(new J(a,cn(u))),i+=2):(r.push(new J(a,{})),i++)}return new m(r,{})}function Pi$1(t){let n={};return Object.entries(t).forEach(([e,r])=>{typeof r==`string`&&(r=[r]),r!==null&&(n[e]=ir(new m([],{}),0,r))}),n}function cn(t){let n={};return Object.entries(t).forEach(([e,r])=>n[e]=`${r}`),n}function ln(t,n,e){return t==e.path&&H$1(n,e.parameters)}var mt$2=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(n){this.rootInjector=n,this.children=new le$1(this.rootInjector)}resetChildren(){this.children=new le$1(this.rootInjector)}};var le$1=(()=>{class t{rootInjector;contexts=/* @__PURE__ */ new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,r){let i=this.getOrCreateContext(e);i.outlet=r,this.contexts.set(e,i)}onChildOutletDestroyed(e){let r=this.getContext(e);r&&(r.outlet=null,r.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=/* @__PURE__ */ new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let r=this.getContext(e);return r||(r=new mt$2(this.rootInjector),this.contexts.set(e,r)),r}getContext(e){return this.contexts.get(e)||null}static ɵfac=function(r){return new(r||t)(I$1(ve$1))};static ɵprov=O$1({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var yt$1=class{_root;constructor(n){this._root=n}get root(){return this._root.value}parent(n){let e=this.pathFromRoot(n);return e.length>1?e[e.length-2]:null}children(n){let e=or(n,this._root);return e?e.children.map(r=>r.value):[]}firstChild(n){let e=or(n,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(n){let e=ar(n,this._root);return e.length<2?[]:e[e.length-2].children.map(i=>i.value).filter(i=>i!==n)}pathFromRoot(n){return ar(n,this._root).map(e=>e.value)}};function or(t,n){if(t===n.value)return n;for(let e of n.children){let r=or(t,e);if(r)return r}return null}function ar(t,n){if(t===n.value)return[n];for(let e of n.children){let r=ar(t,e);if(r.length)return r.unshift(n),r}return[]}var M=class{value;children;constructor(n,e){this.value=n,this.children=e}toString(){return`TreeNode(${this.value})`}};function ge(t){let n={};return t&&t.children.forEach(e=>n[e.value.outlet]=e),n}var ze$1=class extends yt$1{snapshot;constructor(n,e){super(n),this.snapshot=e,yr(this,n)}toString(){return this.snapshot.toString()}};function _n(t,n){let e=Li$1(t,n),r=new Rn$1([new J(``,{})]),i=new Rn$1({}),o=new Rn$1({}),s=new K(r,i,new Rn$1({}),new Rn$1(``),o,f,t,e.root);return s.snapshot=e.root,new ze$1(new M(s,[]),e)}function Li$1(t,n){return new Fe$1(``,new M(new Se$1([],{},{},``,{},f,t,null,{},n),[]))}var K=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(n,e,r,i,o,a,u,s){this.urlSubject=n,this.paramsSubject=e,this.queryParamsSubject=r,this.fragmentSubject=i,this.dataSubject=o,this.outlet=a,this.component=u,this._futureSnapshot=s,this.title=this.dataSubject?.pipe(U$2(c=>c[We]))??tt$1(void 0),this.url=n,this.params=e,this.queryParams=r,this.fragment=i,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(U$2(n=>ce$1(n))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(U$2(n=>ce$1(n))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(n){this._futureSnapshot=n,this.pending?.set(!0)}};var ji$1=`always`;function mr(t,n,e){let r,{routeConfig:i}=t;return n!==null&&(e===`always`||i?.path===``||!n.component&&!n.routeConfig?.loadComponent)?r={params:Object.keys(t.params).length===0?n.params:Object.freeze(_(_({},n.params),t.params)),data:Object.freeze(_(_({},n.data),t.data)),resolve:_(_(_(_({},t.data),n.data),i?.data),t._resolvedData)}:r={params:Object.freeze(_({},t.params)),data:Object.freeze(_({},t.data)),resolve:_(_({},t.data),t._resolvedData??{})},i&&On$1(i)&&(r.resolve[We]=i.title),r}var Se$1=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[We]}constructor(n,e,r,i,o,a,u,s,c,l){this.url=n,this.params=e,this.queryParams=r,this.fragment=i,this.data=o,this.outlet=a,this.component=u,this.routeConfig=s,this._resolve=c,this._environmentInjector=l}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=ce$1(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=ce$1(this.queryParams),this._queryParamMap}toString(){return`Route(url:'${this.url.map(r=>r.toString()).join(`/`)}', path:'${this.routeConfig?this.routeConfig.path:``}')`}};var Fe$1=class extends yt$1{url;constructor(n,e){super(e),this.url=n,yr(this,e)}toString(){return Un(this._root)}};function yr(t,n){n.value._routerState=t,n.children.forEach(e=>yr(t,e))}function Un(t){let n=t.children.length>0?` { ${t.children.map(Un).join(`, `)} } `:``;return`${t.value}${n}`}function Xt(t){if(t.snapshot){let n=t.snapshot,e=t._futureSnapshot;t.snapshot=e,H$1(n.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),n.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),H$1(n.params,e.params)||t.paramsSubject.next(e.params),ci(n.url,e.url)||t.urlSubject.next(e.url),H$1(n.data,e.data)||t.dataSubject.next(e.data)}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data)}function sr(t,n){let e=H$1(t.params,n.params)&&pi(t.url,n.url),r=!t.parent!=!n.parent;return e&&!r&&(!t.parent||sr(t.parent,n.parent))}function On$1(t){return typeof t.title==`string`||t.title===null}var Pn=new g(``);var Rr=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=f;activateEvents=new se$1;deactivateEvents=new se$1;attachEvents=new se$1;detachEvents=new se$1;routerOutletData=Ry();parentContexts=m$1(le$1);location=m$1(ro$1);changeDetector=m$1(so$1);inputBinder=m$1(Qe$1,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:r,previousValue:i}=e.name;if(r)return;this.isTrackedInParentContexts(i)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(i)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new b$1(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new b$1(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new b$1(4012,!1);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,r){this.activated=e,this._activatedRoute=r,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){if(this.activated){let e=this.component;this.inputBinder?.unsubscribeFromRouteData(this),this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e)}}activateWith(e,r){if(this.isActivated)throw new b$1(4013,!1);this._activatedRoute=e;let i=this.location,a=e.snapshot.component,u=this.parentContexts.getOrCreateContext(this.name).children,s=new ur(e,u,i.injector,this.routerOutletData);this.activated=i.createComponent(a,{index:i.length,injector:s,environmentInjector:r}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.activateEvents.emit(this.activated.instance)}static ɵfac=function(r){return new(r||t)};static ɵdir=G({type:t,selectors:[[`router-outlet`]],inputs:{name:`name`,routerOutletData:[1,`routerOutletData`]},outputs:{activateEvents:`activate`,deactivateEvents:`deactivate`,attachEvents:`attach`,detachEvents:`detach`},exportAs:[`outlet`],features:[Ut$1]})}return t})();var ur=class{route;childContexts;parent;outletData;constructor(n,e,r,i){this.route=n,this.childContexts=e,this.parent=r,this.outletData=i}get(n,e){return n===K?this.route:n===le$1?this.childContexts:n===Pn?this.outletData:this.parent.get(n,e)}};var Qe$1=new g(``);var Ln=(()=>{class t{options;feature;outletDataSubscriptions=/* @__PURE__ */ new Map;outletSeenKeys=/* @__PURE__ */ new Map;outletEffects=/* @__PURE__ */ new Map;constructor(e,r=null){this.options=e,this.feature=r,this.options.queryParams??=!0}bindActivatedRouteToOutletComponent(e,r){this.unsubscribeFromRouteData(e),this.subscribeToRouteData(e,r)}unsubscribeFromRouteData(e){this.outletDataSubscriptions.get(e)?.unsubscribe(),this.outletDataSubscriptions.delete(e),this.outletSeenKeys.delete(e),this.outletEffects.get(e)?.forEach(r=>r.destroy()),this.outletEffects.delete(e)}subscribeToRouteData(e,r){let{activatedRoute:i}=e,o=[],a=[];if(this.feature?.createResourceOutletBindingEffects&&e.activatedComponentRef){let{handledKeys:s,createdEffects:c}=this.feature.createResourceOutletBindingEffects(e.activatedComponentRef,i);o.push(...c),a=s}o.length>0&&this.outletEffects.set(e,o);let u=tl([this.options.queryParams?i.queryParams:tt$1({}),i.params,i.data]).pipe(Kc(([s,c,l],v)=>(l=_(_(_(_({},s),c),l),i.resources),v===0?tt$1(l):Promise.resolve(l)))).subscribe(s=>{if(!e.isActivated||!e.activatedComponentRef||e.activatedRoute!==i||i.component===null){this.unsubscribeFromRouteData(e);return}let c=S$(i.component);if(!c){this.unsubscribeFromRouteData(e);return}let l=this.outletSeenKeys.get(e);l||(l=/* @__PURE__ */ new Set,this.outletSeenKeys.set(e,l));for(let p of Object.keys(s))l.add(p);let v=this.options.unmatchedInputBehavior??`alwaysUndefined`;for(let{templateName:p}of c.inputs){if(a.includes(p))continue;let S=s[p];(S!==void 0||v===`alwaysUndefined`||l.has(p))&&e.activatedComponentRef.setInput(p,S)}});this.outletDataSubscriptions.set(e,u)}static ɵfac=function(r){ww()};static ɵprov=O$1({token:t,factory:t.ɵfac})}return t})();var Sr=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵcmp=Le({type:t,selectors:[[`ng-component`]],exportAs:[`emptyRouterOutlet`],decls:1,vars:0,template:function(r,i){r&1&&ey(0,`router-outlet`)},dependencies:[Rr],encapsulation:2,changeDetection:1})}return t})();function Cr(t){let n=t.children&&t.children.map(Cr),e=n?L(_({},t),{children:n}):_({},t);return!e.component&&!e.loadComponent&&(n||e.loadChildren)&&e.outlet&&e.outlet!==f&&(e.component=Sr),e}var me=`imperative`;var C=(function(t){return t[t.NavigationStart=0]=`NavigationStart`,t[t.NavigationEnd=1]=`NavigationEnd`,t[t.NavigationCancel=2]=`NavigationCancel`,t[t.NavigationError=3]=`NavigationError`,t[t.RoutesRecognized=4]=`RoutesRecognized`,t[t.ResolveStart=5]=`ResolveStart`,t[t.ResolveEnd=6]=`ResolveEnd`,t[t.GuardsCheckStart=7]=`GuardsCheckStart`,t[t.GuardsCheckEnd=8]=`GuardsCheckEnd`,t[t.RouteConfigLoadStart=9]=`RouteConfigLoadStart`,t[t.RouteConfigLoadEnd=10]=`RouteConfigLoadEnd`,t[t.ChildActivationStart=11]=`ChildActivationStart`,t[t.ChildActivationEnd=12]=`ChildActivationEnd`,t[t.ActivationStart=13]=`ActivationStart`,t[t.ActivationEnd=14]=`ActivationEnd`,t[t.Scroll=15]=`Scroll`,t[t.NavigationSkipped=16]=`NavigationSkipped`,t})(C||{});var U$1=class{id;url;constructor(n,e){this.id=n,this.url=e}};var te$1=class extends U$1{type=C.NavigationStart;navigationTrigger;restoredState;constructor(n,e,r=`imperative`,i=null){super(n,e),this.navigationTrigger=r,this.restoredState=i}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}};var k$1=class extends U$1{urlAfterRedirects;type=C.NavigationEnd;constructor(n,e,r){super(n,e),this.urlAfterRedirects=r}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}};var b=(function(t){return t[t.Redirect=0]=`Redirect`,t[t.SupersededByNewNavigation=1]=`SupersededByNewNavigation`,t[t.NoDataFromResolver=2]=`NoDataFromResolver`,t[t.GuardRejected=3]=`GuardRejected`,t[t.Aborted=4]=`Aborted`,t})(b||{});var Ce=(function(t){return t[t.IgnoredSameUrlNavigation=0]=`IgnoredSameUrlNavigation`,t[t.IgnoredByUrlHandlingStrategy=1]=`IgnoredByUrlHandlingStrategy`,t})(Ce||{});var x=class extends U$1{reason;code;type=C.NavigationCancel;constructor(n,e,r,i){super(n,e),this.reason=r,this.code=i}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function jn(t){return t instanceof x&&(t.code===b.Redirect||t.code===b.SupersededByNewNavigation)}var V=class extends U$1{reason;code;type=C.NavigationSkipped;constructor(n,e,r,i){super(n,e),this.reason=r,this.code=i}};var de$1=class extends U$1{error;target;type=C.NavigationError;constructor(n,e,r,i){super(n,e),this.error=r,this.target=i}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}};var He=class extends U$1{urlAfterRedirects;state;type=C.RoutesRecognized;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Rt$1=class extends U$1{urlAfterRedirects;state;type=C.GuardsCheckStart;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var St$1=class extends U$1{urlAfterRedirects;state;shouldActivate;type=C.GuardsCheckEnd;constructor(n,e,r,i,o){super(n,e),this.urlAfterRedirects=r,this.state=i,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}};var Ct$1=class extends U$1{urlAfterRedirects;state;type=C.ResolveStart;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var wt$2=class extends U$1{urlAfterRedirects;state;type=C.ResolveEnd;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var bt$1=class{route;type=C.RouteConfigLoadStart;constructor(n){this.route=n}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}};var It$1=class{route;type=C.RouteConfigLoadEnd;constructor(n){this.route=n}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}};var Mt$2=class{snapshot;type=C.ChildActivationStart;constructor(n){this.snapshot=n}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var Et$1=class{snapshot;type=C.ChildActivationEnd;constructor(n){this.snapshot=n}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var At$1=class{snapshot;type=C.ActivationStart;constructor(n){this.snapshot=n}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var Nt=class{snapshot;type=C.ActivationEnd;constructor(n){this.snapshot=n}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var we=class{routerEvent;position;anchor;scrollBehavior;type=C.Scroll;constructor(n,e,r,i){this.routerEvent=n,this.position=e,this.anchor=r,this.scrollBehavior=i}toString(){let n=this.position?`${this.position[0]}, ${this.position[1]}`:null;return`Scroll(anchor: '${this.anchor}', position: '${n}')`}};var be=class{};var Be$1=class{};var Ie=class{url;navigationBehaviorOptions;constructor(n,e){this.url=n,this.navigationBehaviorOptions=e}};function xi(t){return!(t instanceof be)&&!(t instanceof Ie)&&!(t instanceof Be$1)}function ki(t,n,e){let r=/* @__PURE__ */ new Set;return{newlyCreatedRoutes:r,state:new ze$1(Ve$1(t,n._root,e?e._root:void 0,r),n)}}function Ve$1(t,n,e,r){if(e&&t.shouldReuseRoute(n.value,e.value.snapshot)){let i=e.value;i._setPending(n.value);return new M(i,$i$1(t,n,e,r))}else{if(t.shouldAttach(n.value)){let a=t.retrieve(n.value);if(a!==null){let u=a.route;return u.value._setPending(n.value),u.children=n.children.map(s=>Ve$1(t,s,void 0,r)),u}}let i=qi(n.value);i._setPending(n.value),r.add(i);return new M(i,n.children.map(a=>Ve$1(t,a,void 0,r)))}}function $i$1(t,n,e,r){return n.children.map(i=>{for(let o of e.children)if(t.shouldReuseRoute(i.value,o.value.snapshot))return Ve$1(t,i,o,r);return Ve$1(t,i,void 0,r)})}function qi(t){return new K(new Rn$1(t.url),new Rn$1(t.params),new Rn$1(t.queryParams),new Rn$1(t.fragment),new Rn$1(t.data),t.outlet,t.component,t)}var re$1=class t extends Error{redirectTo;navigationBehaviorOptions;constructor(n,e){super(),this.redirectTo=n,this.navigationBehaviorOptions=e,Object.setPrototypeOf(this,t.prototype)}};var xn=`ngNavigationCancelingError`;function ke(t,n){let{redirectTo:e,navigationBehaviorOptions:r}=ee$1(n)?{redirectTo:n,navigationBehaviorOptions:void 0}:n,i=kn(!1,b.Redirect);return i.url=e,i.navigationBehaviorOptions=r,i}function kn(t,n){let e=/* @__PURE__ */ new Error(`NavigationCancelingError: ${t||``}`);return e[xn]=!0,e.cancellationCode=n,e}function zi$1(t){return $n(t)&&ee$1(t.url)}function $n(t){return!!t&&t[xn]}var cr=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(n,e,r,i,o){this.routeReuseStrategy=n,this.futureState=e,this.currState=r,this.forwardEvent=i,this.inputBindingEnabled=o}activate(n){let e=this.futureState._root,r=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,r,n),Xt(this.futureState.root),this.activateChildRoutes(e,r,n)}deactivateChildRoutes(n,e,r){let i=ge(e);n.children.forEach(o=>{let a=o.value.outlet;this.deactivateRoutes(o,i[a],r),delete i[a]}),Object.values(i).forEach(o=>{this.deactivateRouteAndItsChildren(o,r)})}deactivateRoutes(n,e,r){let i=n.value,o=e?e.value:null;if(i===o)if(i.component){let a=r.getContext(i.outlet);a&&this.deactivateChildRoutes(n,e,a.children)}else this.deactivateChildRoutes(n,e,r);else o&&this.deactivateRouteAndItsChildren(e,r)}deactivateRouteAndItsChildren(n,e){n.value.component&&this.routeReuseStrategy.shouldDetach(n.value.snapshot)?this.detachAndStoreRouteSubtree(n,e):this.deactivateRouteAndOutlet(n,e)}detachAndStoreRouteSubtree(n,e){let r=e.getContext(n.value.outlet),i=r&&n.value.component?r.children:e,o=ge(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,i);if(r&&r.outlet){let a=r.outlet.detach(),u=r.children.contexts;r.resetChildren(),this.routeReuseStrategy.store(n.value.snapshot,{componentRef:a,route:n,contexts:u})}}deactivateRouteAndOutlet(n,e){let r=e.getContext(n.value.outlet),i=r&&n.value.component?r.children:e,o=ge(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,i);r&&(r.outlet&&(r.outlet.deactivate(),r.children.onOutletDeactivated()),r.attachRef=null,r.route=null),n.value._localInjector?.destroy()}activateChildRoutes(n,e,r){let i=ge(e);n.children.forEach(o=>{this.activateRoutes(o,i[o.value.outlet],r),this.forwardEvent(new Nt(o.value.snapshot))}),n.children.length&&this.forwardEvent(new Et$1(n.value.snapshot))}activateRoutes(n,e,r){let i=n.value,o=e?e.value:null;if(Xt(i),i===o)if(i.component){let a=r.getOrCreateContext(i.outlet);this.activateChildRoutes(n,e,a.children)}else this.activateChildRoutes(n,e,r);else if(i.component){let a=r.getOrCreateContext(i.outlet);if(this.routeReuseStrategy.shouldAttach(i.snapshot)){let u=this.routeReuseStrategy.retrieve(i.snapshot);this.routeReuseStrategy.store(i.snapshot,null),a.children.onOutletReAttached(u.contexts),a.attachRef=u.componentRef,a.route=u.route.value,a.outlet&&a.outlet.attach(u.componentRef,u.route.value),Xt(u.route.value),this.activateChildRoutes(n,null,a.children)}else a.attachRef=null,a.route=i,a.outlet&&a.outlet.activateWith(i,a.injector),this.activateChildRoutes(n,null,a.children)}else this.activateChildRoutes(n,null,r)}};var Dt$1=class{path;route;constructor(n){this.path=n,this.route=this.path[this.path.length-1]}};var ye=class{component;route;constructor(n,e){this.component=n,this.route=e}};function Fi$1(t,n,e){let r=t._root;return je(r,n?n._root:null,e,[r.value])}function Hi(t){let n=t.routeConfig?t.routeConfig.canActivateChild:null;return!n||n.length===0?null:{node:t,guards:n}}function Ee$1(t,n){let e=Symbol(),r=n.get(t,e);return r===e?typeof t==`function`&&!KD(t)?t:n.get(t):r}function je(t,n,e,r,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=ge(n);return t.children.forEach(a=>{Bi$2(a,o[a.value.outlet],e,r.concat([a.value]),i),delete o[a.value.outlet]}),Object.entries(o).forEach(([a,u])=>$e(u,e.getContext(a),e,i)),i}function Bi$2(t,n,e,r,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=t.value,a=n?n.value:null,u=e?e.getContext(t.value.outlet):null;if(a&&o.routeConfig===a.routeConfig){let s=Vi$1(a,o,o.routeConfig.runGuardsAndResolvers);s?i.canActivateChecks.push(new Dt$1(r)):(o.data=a.data,o._resolvedData=a._resolvedData),o.component?je(t,n,u?u.children:null,r,i):je(t,n,e,r,i),s&&u&&u.outlet&&u.outlet.isActivated&&i.canDeactivateChecks.push(new ye(u.outlet.component,a))}else a&&$e(n,u,e,i),i.canActivateChecks.push(new Dt$1(r)),o.component?je(t,null,u?u.children:null,r,i):je(t,null,e,r,i);return i}function Vi$1(t,n,e){if(typeof e==`function`)return Lr(n._environmentInjector,()=>e(t,n));switch(e){case`pathParamsChange`:return!ue$1(t.url,n.url);case`pathParamsOrQueryParamsChange`:return!ue$1(t.url,n.url)||!H$1(t.queryParams,n.queryParams);case`always`:return!0;case`paramsOrQueryParamsChange`:return!sr(t,n)||!H$1(t.queryParams,n.queryParams);default:return!sr(t,n)}}function $e(t,n,e,r){let i=ge(t),o=t.value;Object.entries(i).forEach(([a,u])=>{o.component?n?$e(u,n.children.getContext(a),n.children,r):$e(u,null,null,r):$e(u,e?e.getContext(a):null,e,r)}),o.component?n&&n.outlet&&n.outlet.isActivated?r.canDeactivateChecks.push(new ye(n.outlet.component,o)):r.canDeactivateChecks.push(new ye(null,o)):r.canDeactivateChecks.push(new ye(null,o))}function Ye(t){return typeof t==`function`}function Gi$1(t){return typeof t==`boolean`}function Wi$1(t){return t&&Ye(t.canLoad)}function Ki$1(t){return t&&Ye(t.canActivate)}function Qi(t){return t&&Ye(t.canActivateChild)}function Yi$1(t){return t&&Ye(t.canDeactivate)}function Zi(t){return t&&Ye(t.canMatch)}function qn(t){return t instanceof No$1||t?.name===`EmptyError`}var ut$2=Symbol(`INITIAL_VALUE`);function Me$1(){return Kc(t=>tl(t.map(n=>n.pipe(nt$1(1),Co$1(e=>{if(e instanceof re$1)return tt$1(e);throw e}),al(ut$2)))).pipe(U$2(n=>{for(let e of n)if(e!==!0){if(e===ut$2)return ut$2;if(e===!1||Ji$1(e))return e}return!0}),He$1(n=>n!==ut$2),nt$1(1)))}function Ji$1(t){return ee$1(t)||t instanceof re$1}function zn(t){return new N(n=>{if(t.aborted){n.next(),n.complete();return}let e=()=>{n.next(),n.complete()};return t.addEventListener(`abort`,e),()=>t.removeEventListener(`abort`,e)})}function Fn(t){return ko$1(zn(t))}function Xi$1(t){return Nt$1(n=>{let{targetSnapshot:e,currentSnapshot:r,guards:{canActivateChecks:i,canDeactivateChecks:o}}=n;return o.length===0&&i.length===0?tt$1(L(_({},n),{guardsResult:!0})):eo(o,e,r).pipe(Nt$1(a=>a&&Gi$1(a)?to(e,i,t):tt$1(a)),U$2(a=>L(_({},n),{guardsResult:a})))})}function eo(t,n,e){return Be$2(t).pipe(Nt$1(r=>ao(r.component,r.route,e,n)),PD(r=>r!==!0,!0))}function to(t,n,e){return Be$2(n).pipe(nl(r=>tn(no(r.route.parent,e),ro(r.route,e),oo(t,r.path),io(t,r.route))),PD(r=>r!==!0,!0))}function ro(t,n){return t!==null&&n&&n(new At$1(t)),tt$1(!0)}function no(t,n){return t!==null&&n&&n(new Mt$2(t)),tt$1(!0)}function io(t,n){let e=n.routeConfig?n.routeConfig.canActivate:null;if(!e||e.length===0)return tt$1(!0);let r=e.map(i=>xD(()=>{let o=n._environmentInjector,a=Ee$1(i,o);return Ke(Ki$1(a)?a.canActivate(n,t):Lr(o,()=>a(n,t))).pipe(PD())}));return tt$1(r).pipe(Me$1())}function oo(t,n){let e=n[n.length-1],i=n.slice(0,n.length-1).reverse().map(o=>Hi(o)).filter(o=>o!==null).map(o=>xD(()=>{let a=o.guards.map(u=>{let s=o.node._environmentInjector,c=Ee$1(u,s);return Ke(Qi(c)?c.canActivateChild(e,t):Lr(s,()=>c(e,t))).pipe(PD())});return tt$1(a).pipe(Me$1())}));return tt$1(i).pipe(Me$1())}function ao(t,n,e,r){let i=n&&n.routeConfig?n.routeConfig.canDeactivate:null;if(!i||i.length===0)return tt$1(!0);let o=i.map(a=>{let u=n._environmentInjector,s=Ee$1(a,u);return wr(()=>Yi$1(s)?s.canDeactivate(t,n,e,r):Lr(u,()=>s(t,n,e,r))).pipe(PD())});return tt$1(o).pipe(Me$1())}function so(t,n,e,r,i){let o=n.canLoad;if(o===void 0||o.length===0)return tt$1(!0);let a=o.map(u=>{let s=Ee$1(u,t),c=wr(()=>Wi$1(s)?s.canLoad(n,e):Lr(t,()=>s(n,e)));return i?c.pipe(Fn(i)):c});return tt$1(a).pipe(Me$1(),Hn(r))}function wr(t){try{return Ke(t())}catch(n){return new N(e=>e.error(n))}}function Hn(t){return sD(Pn$1(n=>{if(typeof n!=`boolean`)throw ke(t,n)}),U$2(n=>n===!0))}function uo(t,n,e,r,i,o){let a=n.canMatch;if(!a||a.length===0)return tt$1(!0);let u=a.map(s=>{let c=Ee$1(s,t);return wr(()=>Zi(c)?c.canMatch(n,e,i):Lr(t,()=>c(n,e,i))).pipe(Fn(o))});return tt$1(u).pipe(Me$1(),Hn(r))}var F=class t extends Error{name=`NoMatch`;segmentGroup;constructor(n){super(),this.segmentGroup=n||null,Object.setPrototypeOf(this,t.prototype)}};var Ge=class t extends Error{urlTree;name=`AbsoluteRedirect`;constructor(n){super(),this.urlTree=n,Object.setPrototypeOf(this,t.prototype)}};function co(t){throw new b$1(4e3,!1)}function lo(t){throw kn(!1,b.GuardRejected)}var lr=class{urlSerializer;urlTree;constructor(n,e){this.urlSerializer=n,this.urlTree=e}async lineralizeSegments(n,e){let r=[],i=e.root;for(;;){if(r=r.concat(i.segments),i.numberOfChildren===0)return r;if(i.numberOfChildren>1||!i.children[f])throw co(`${n.redirectTo}`);i=i.children[f]}}async applyRedirectCommands(n,e,r,i,o){let a=await ho(e,i,o);if(a instanceof E$1)throw new Ge(a);let u=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),n,r);if(a[0]===`/`)throw new Ge(u);return u}applyRedirectCreateUrlTree(n,e,r,i){return new E$1(this.createSegmentGroup(n,e.root,r,i),this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(n,e){let r={};return Object.entries(n).forEach(([i,o])=>{if(typeof o==`string`&&o[0]===`:`){let u=o.substring(1);r[i]=e[u]}else r[i]=o}),r}createSegmentGroup(n,e,r,i){let o=this.createSegments(n,e.segments,r,i),a=Object.create(null);return Object.entries(e.children).forEach(([u,s])=>{a[u]=this.createSegmentGroup(n,s,r,i)}),new m(o,a)}createSegments(n,e,r,i){return e.map(o=>o.path[0]===`:`?this.findPosParam(n,o,i):this.findOrReturn(o,r))}findPosParam(n,e,r){let i=r[e.path.substring(1)];if(!i)throw new b$1(4001,!1);return i}findOrReturn(n,e){let r=0;for(let i of e){if(i.path===n.path)return e.splice(r),i;r++}return n}};function ho(t,n,e){if(typeof t==`string`)return Promise.resolve(t);let r=t;return ht$2(Ke(Lr(e,()=>r(n))))}function fo(t,n){return t.providers&&!t._injector&&(t._injector=$b(t.providers,n,`Route: ${t.path}`)),t._injector??n}function B$2(t){return t.outlet||f}function po(t,n){let e=t.filter(r=>B$2(r)===n);return e.push(...t.filter(r=>B$2(r)!==n)),e}var dr={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function Bn(t){return{routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function go(t,n,e,r,i,o,a){let u=Vn(t,n,e);if(!u.matched)return tt$1(u);let s=Bn(o(u));return r=fo(n,r),uo(r,n,e,i,s,a).pipe(U$2(c=>c===!0?u:_({},dr)))}function Vn(t,n,e){if(n.path===``)return n.pathMatch===`full`&&(t.hasChildren()||e.length>0)?_({},dr):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let i=(n.matcher||pn)(e,t,n);if(!i)return _({},dr);let o={};Object.entries(i.posParams??{}).forEach(([u,s])=>{o[u]=s.path});let a=i.consumed.length>0?_(_({},o),i.consumed[i.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:i.consumed,remainingSegments:e.slice(i.consumed.length),parameters:a,positionalParamSegments:i.posParams??{}}}function dn(t,n,e,r){return e.length>0&&yo(t,e,r)?{segmentGroup:new m(n,mo(r,new m(e,t.children))),slicedSegments:[]}:e.length===0&&Ro(t,e,r)?{segmentGroup:new m(t.segments,vo(t,e,r,t.children)),slicedSegments:e}:{segmentGroup:new m(t.segments,t.children),slicedSegments:e}}function vo(t,n,e,r){let i={};for(let o of e)if(_t$2(t,n,o)&&!r[B$2(o)]){let a=new m([],{});i[B$2(o)]=a}return _(_({},r),i)}function mo(t,n){let e={};e[f]=n;for(let r of t)if(r.path===``&&B$2(r)!==f){let i=new m([],{});e[B$2(r)]=i}return e}function yo(t,n,e){return e.some(r=>_t$2(t,n,r)&&B$2(r)!==f)}function Ro(t,n,e){return e.some(r=>_t$2(t,n,r))}function _t$2(t,n,e){return(t.hasChildren()||n.length>0)&&e.pathMatch===`full`?!1:e.path===``}function So(t,n,e){return n.length===0&&!t.hasChildren()}var hr=class{};async function Co(t,n,e,r,i,o,a,u){return new fr(t,n,e,r,i,a,o,u).recognize()}var wo=31;var fr=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;queryParams;constructor(n,e,r,i,o,a,u,s){this.injector=n,this.configLoader=e,this.rootComponentType=r,this.config=i,this.urlTree=o,this.paramsInheritanceStrategy=a,this.urlSerializer=u,this.abortSignal=s,this.applyRedirects=new lr(this.urlSerializer,this.urlTree),this.queryParams=Object.freeze(_({},this.urlTree.queryParams))}noMatchError(n){return new b$1(4002,`'${n.segmentGroup}'`)}async recognize(){let n=dn(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:r}=await this.match(n),o=new Fe$1(``,new M(r,e)),a=En(r,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(a),{state:o,tree:a}}async match(n){let e=new Se$1([],Object.freeze({}),this.queryParams,this.urlTree.fragment,Object.freeze({}),f,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,n,f,e),rootSnapshot:e}}catch(r){if(r instanceof Ge)return this.absoluteRedirectCount++,this.absoluteRedirectCount>wo&&(this.allowRedirects=!1),this.urlTree=r.urlTree,this.queryParams=Object.freeze(_({},this.urlTree.queryParams)),this.match(r.urlTree.root);throw r instanceof F?this.noMatchError(r):r}}async processSegmentGroup(n,e,r,i,o){if(r.segments.length===0&&r.hasChildren())return this.processChildren(n,e,r,o);let a=await this.processSegment(n,e,r,r.segments,i,!0,o);return a instanceof M?[a]:[]}async processChildren(n,e,r,i){let o=[];for(let s of Object.keys(r.children))s===`primary`?o.unshift(s):o.push(s);let a=[];for(let s of o){let c=r.children[s],l=po(e,s),v=await this.processSegment(n,l,c,c.segments,s,!0,i);v instanceof M&&a.push(v)}let u=Gn(a);return bo(u),u}async processSegment(n,e,r,i,o,a,u){for(let s of e)try{return await this.processSegmentAgainstRoute(s._injector??n,e,s,r,i,o,a,u)}catch(c){if(c instanceof F||qn(c))continue;throw c}if(So(r,i))return new hr;throw new F(r)}async processSegmentAgainstRoute(n,e,r,i,o,a,u,s){if(B$2(r)!==a&&(a===f||!_t$2(i,o,r)||!r.children?.length&&!r.loadChildren||o.length===0&&!i.hasChildren()))throw new F(i);if(r.redirectTo===void 0)return this.matchSegmentAgainstRoute(n,i,r,o,a,s);if(this.allowRedirects&&u)return this.expandSegmentAgainstRouteUsingRedirect(n,i,e,r,o,a,s);throw new F(i)}async expandSegmentAgainstRouteUsingRedirect(n,e,r,i,o,a,u){let{matched:s,parameters:c,consumedSegments:l,positionalParamSegments:v,remainingSegments:p}=Vn(e,i,o);if(!s)throw new F(e);let S=this.createSnapshot(n,i,o,c,u);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let $=await this.applyRedirects.applyRedirectCommands(l,i.redirectTo,v,Bn(S),n),G=await this.applyRedirects.lineralizeSegments(i,$);return this.processSegment(n,r,e,G.concat(p),a,!1,u)}createSnapshot(n,e,r,i,o){let a=new Se$1(r,i,this.queryParams,this.urlTree.fragment,Eo(e),B$2(e),e.component??e._loadedComponent??null,e,Ao(e),n),u=mr(a,o,this.paramsInheritanceStrategy);return a.params=u.params,a.data=u.data,a}async matchSegmentAgainstRoute(n,e,r,i,o,a){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let u=ne=>this.createSnapshot(n,r,ne.consumedSegments,ne.parameters,a),s=await ht$2(go(e,r,i,n,this.urlSerializer,u,this.abortSignal));if(r.path===`**`&&(e.children={}),!s?.matched)throw new F(e);n=r._injector??n;let{routes:c}=await this.getChildConfig(n,r,i),l=r._loadedInjector??n,{parameters:v,consumedSegments:p,remainingSegments:S}=s,$=this.createSnapshot(n,r,p,v,a),G=B$2(r)===o,{segmentGroup:Ne,slicedSegments:De}=G?dn(e,p,S,c):{segmentGroup:e,slicedSegments:S};if(G&&De.length===0&&Ne.hasChildren())return new M($,await this.processChildren(l,c,Ne,$));if(G&&c.length===0&&De.length===0)return new M($,[]);let Te=await this.processSegment(l,c,Ne,De,G?f:o,!0,$);if(!G&&!(Te instanceof M))throw new F(e);return new M($,Te instanceof M?[Te]:[])}async getChildConfig(n,e,r){if(e.children)return{routes:e.children,injector:n};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(n).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await ht$2(so(n,e,r,this.urlSerializer,this.abortSignal))){let o=await this.configLoader.loadChildren(n,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw lo(e)}return{routes:[],injector:n}}};function bo(t){t.sort((n,e)=>n.value.outlet===f?-1:e.value.outlet===f?1:n.value.outlet.localeCompare(e.value.outlet))}function Io(t){let n=t.value.routeConfig;return n&&n.path===``}function Gn(t){let n=[],e=/* @__PURE__ */ new Set;for(let i of t){if(!Io(i)){n.push(i);continue}let o=n.find(a=>i.value.routeConfig===a.value.routeConfig);o!==void 0?(o.children.push(...i.children),e.add(o)):n.push(i)}for(let i of e){let o=Gn(i.children);n.push(new M(i.value,o))}let r=n.filter(i=>!e.has(i));return Mo(r),r}function Mo(t){let n=Object.create(null);t.forEach(e=>{let r=n[e.value.outlet];if(r){r.url.map(a=>a.toString()).join(`/`);e.value.url.map(a=>a.toString()).join(`/`);throw new b$1(4006,!1)}n[e.value.outlet]=e.value})}function Eo(t){return t.data||{}}function Ao(t){return t.resolve||{}}function No(t,n,e,r,i,o,a){return Nt$1(async u=>{let{state:s,tree:c}=await Co(t,n,e,r,u.extractedUrl,i,o,a);return L(_({},u),{targetSnapshot:s,urlAfterRedirects:c})})}function Do(t){return Nt$1(n=>{let{targetSnapshot:e,guards:{canActivateChecks:r}}=n;if(!r.length)return tt$1(n);let i=new Set(r.map(u=>u.route)),o=/* @__PURE__ */ new Set;for(let u of i)if(!o.has(u))for(let s of Wn(u))o.add(s);let a=0;return Be$2(o).pipe(nl(u=>i.has(u)?To(u,e,t):(u.data=mr(u,u.parent,t).resolve,tt$1(void 0))),Pn$1(()=>a++),LD(1),Nt$1(u=>a===o.size?tt$1(n):kn$1))})}function Wn(t){return[t,...t.children.map(e=>Wn(e)).flat()]}function To(t,n,e){let r=t.routeConfig,i=t._resolve;return r?.title!==void 0&&!On$1(r)&&(i[We]=r.title),xD(()=>(t.data=mr(t,t.parent,e).resolve,_o(i,t,n).pipe(U$2(o=>(t._resolvedData=o,t.data=_(_({},t.data),o),null)))))}function _o(t,n,e){let r=tr(t);if(r.length===0)return tt$1({});let i={};return Be$2(r).pipe(Nt$1(o=>Uo(t[o],n,e).pipe(PD(),Pn$1(a=>{if(a instanceof re$1)throw ke(new X$2,a);i[o]=a}))),LD(1),U$2(()=>i),Co$1(o=>qn(o)?kn$1:el(o)))}function Uo(t,n,e){let r=n._environmentInjector,i=Ee$1(t,r);return Ke(i.resolve?i.resolve(n,e):Lr(r,()=>i(n,e)))}var br=new g(``);function pr(t){return Kc(n=>{let e=t(n);return e?Be$2(e).pipe(U$2(()=>n)):tt$1(n)})}var Ir=(()=>{class t{buildTitle(e){let r,i=e.root;for(;i!==void 0;)r=this.getResolvedTitleForRoute(i)??r,i=i.children.find(o=>o.outlet===f);return r}getResolvedTitleForRoute(e){return e.data[We]}static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:()=>m$1(Kn)})}return t})();var Kn=(()=>{class t extends Ir{title;constructor(e){super(),this.title=e}updateTitle(e){let r=this.buildTitle(e);r!==void 0&&this.title.setTitle(r)}static ɵfac=function(r){return new(r||t)(I$1(DG))};static ɵprov=O$1({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var Ae$1=new g(``,{factory:()=>({})});var Ze=new g(``);var Qn=(()=>{class t{componentLoaders=/* @__PURE__ */ new WeakMap;childrenLoaders=/* @__PURE__ */ new WeakMap;onLoadStartListener;onLoadEndListener;compiler=m$1(AM);async loadComponent(e,r){if(this.componentLoaders.get(r))return this.componentLoaders.get(r);if(r._loadedComponent)return Promise.resolve(r._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(r);let i=(async()=>{try{let o=await vn(Lr(e,()=>r.loadComponent())),a=await Zn(D$(o));return this.onLoadEndListener&&this.onLoadEndListener(r),r._loadedComponent=a,a}finally{this.componentLoaders.delete(r)}})();return this.componentLoaders.set(r,i),i}loadChildren(e,r){if(this.childrenLoaders.get(r))return this.childrenLoaders.get(r);if(r._loadedRoutes)return Promise.resolve({routes:r._loadedRoutes,injector:r._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(r);let i=(async()=>{try{let o=await Yn(r,this.compiler,e,this.onLoadEndListener);return r._loadedRoutes=o.routes,r._loadedInjector=o.injector,r._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(r)}})();return this.childrenLoaders.set(r,i),i}static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:t.ɵfac})}return t})();async function Yn(t,n,e,r){let i=await vn(Lr(e,()=>t.loadChildren())),o=await Zn(D$(i)),a;o instanceof Ub||Array.isArray(o)?a=o:a=await n.compileModuleAsync(o),r&&r(t);let u,s,l;return Array.isArray(a)?s=a:(u=a.create(e).injector,l=a,s=u.get(Ze,[],{optional:!0,self:!0}).flat()),{routes:s.map(Cr),injector:u,factory:l}}async function Zn(t){return t}var Ut=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:()=>m$1(Oo)})}return t})();var Oo=(()=>{class t{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,r){return e}static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:t.ɵfac})}return t})();var Jn=new g(``);var Po=()=>{};var Xn=new g(``);var Mr=(()=>{class t{currentNavigation=Ee$2(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=Ee$2(null);events=new V$1;transitionAbortWithErrorSubject=new V$1;configLoader=m$1(Qn);environmentInjector=m$1(ve$1);destroyRef=m$1(_e);urlSerializer=m$1(he$1);rootContexts=m$1(le$1);location=m$1(Uy);inputBindingEnabled=m$1(Qe$1,{optional:!0})!==null;titleStrategy=m$1(Ir);options=m$1(Ae$1,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||ji$1;urlHandlingStrategy=m$1(Ut);createViewTransition=m$1(Jn,{optional:!0});navigationErrorHandler=m$1(Xn,{optional:!0});routerResourcesFeature=m$1(br,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>tt$1(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=i=>this.events.next(new bt$1(i)),r=i=>this.events.next(new It$1(i));this.configLoader.onLoadEndListener=r,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(e){let r=++this.navigationId;de$2(()=>{this.transitions?.next(L(_({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:r,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new Rn$1(null),this.transitions.pipe(He$1(r=>r!==null),Kc(r=>{let i=!0,o=!1,a=new AbortController,u=()=>!o&&this.currentTransition?.id===r.id;return tt$1(r).pipe(Kc(s=>{if(this.navigationId>r.id)return this.cancelNavigationTransition(r,``,b.SupersededByNewNavigation),kn$1;this.currentTransition=r;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:s.id,initialUrl:s.rawUrl,extractedUrl:s.extractedUrl,targetBrowserUrl:typeof s.extras.browserUrl==`string`?this.urlSerializer.parse(s.extras.browserUrl):s.extras.browserUrl,trigger:s.source,extras:s.extras,previousNavigation:c?L(_({},c),{previousNavigation:null}):null,abort:()=>a.abort(),routesRecognizeHandler:s.routesRecognizeHandler,beforeActivateHandler:s.beforeActivateHandler});let l=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),v=s.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!l&&v!==`reload`)return this.events.next(new V(s.id,this.urlSerializer.serialize(s.rawUrl),``,Ce.IgnoredSameUrlNavigation)),s.resolve(!1),kn$1;if(this.urlHandlingStrategy.shouldProcessUrl(s.rawUrl))return tt$1(s).pipe(Kc(p=>(this.events.next(new te$1(p.id,this.urlSerializer.serialize(p.extractedUrl),p.source,p.restoredState)),p.id!==this.navigationId?kn$1:Promise.resolve(p))),No(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,a.signal),Pn$1(p=>{r.targetSnapshot=p.targetSnapshot,r.urlAfterRedirects=p.urlAfterRedirects,this.currentNavigation.update(S=>(S.finalUrl=p.urlAfterRedirects,S)),this.events.next(new Be$1)}),Kc(p=>Be$2(r.routesRecognizeHandler.deferredHandle??tt$1(void 0)).pipe(U$2(()=>p))),Pn$1(()=>{let p=new He(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(p)}));if(l&&this.urlHandlingStrategy.shouldProcessUrl(s.currentRawUrl)){let{id:p,extractedUrl:S,source:$,restoredState:G,extras:Ne}=s,De=new te$1(p,this.urlSerializer.serialize(S),$,G);this.events.next(De);let Te=_n(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=r=L(_({},s),{targetSnapshot:Te,urlAfterRedirects:S,extras:L(_({},Ne),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(ne=>(ne.finalUrl=S,ne)),tt$1(r)}else return this.events.next(new V(s.id,this.urlSerializer.serialize(s.extractedUrl),``,Ce.IgnoredByUrlHandlingStrategy)),s.resolve(!1),kn$1}),U$2(s=>{let c=new Rt$1(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);return this.events.next(c),this.currentTransition=r=L(_({},s),{guards:Fi$1(s.targetSnapshot,s.currentSnapshot,this.rootContexts)}),r}),Xi$1(s=>this.events.next(s)),Kc(s=>{if(r.guardsResult=s.guardsResult,s.guardsResult&&typeof s.guardsResult!=`boolean`)throw ke(this.urlSerializer,s.guardsResult);let c=new St$1(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot,!!s.guardsResult);if(this.events.next(c),!u())return kn$1;if(!s.guardsResult)return this.cancelNavigationTransition(s,``,b.GuardRejected),kn$1;if(s.guards.canActivateChecks.length===0)return tt$1(s);let l=new Ct$1(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);if(this.events.next(l),!u())return kn$1;let v=!1;return tt$1(s).pipe(Do(this.paramsInheritanceStrategy),Pn$1({next:()=>{v=!0;let p=new wt$2(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(p)},complete:()=>{v||this.cancelNavigationTransition(s,``,b.NoDataFromResolver)}}))}),pr(s=>{let c=v=>{let p=[];if(v.routeConfig?._loadedComponent)v.component=v.routeConfig?._loadedComponent;else if(v.routeConfig?.loadComponent){let S=v._environmentInjector;p.push(this.configLoader.loadComponent(S,v.routeConfig).then($=>{v.component=$}))}for(let S of v.children)p.push(...c(S));return p},l=c(s.targetSnapshot.root);return l.length===0?tt$1(s):Be$2(Promise.all(l).then(()=>s))}),Kc(s=>{let{newlyCreatedRoutes:c,state:l}=ki(e.routeReuseStrategy,s.targetSnapshot,s.currentRouterState);return this.currentTransition=r=s=L(_({},s),{targetRouterState:l,newlyCreatedRoutes:c}),this.currentNavigation.update(v=>(v.targetRouterState=l,v)),tt$1(s)}),this.routerResourcesFeature?.setupAndRunResources(a.signal)??(s=>s),pr(()=>this.afterPreactivation()),Kc(()=>{let{currentSnapshot:s,targetSnapshot:c}=r,l=this.createViewTransition?.(this.environmentInjector,s.root,c.root,r.hasUAVisualTransition);return l?Be$2(l).pipe(U$2(()=>r)):tt$1(r)}),nt$1(1),Kc(s=>{i=!1,this.events.next(new be);let c=r.beforeActivateHandler.deferredHandle;return c?Be$2(c.then(()=>s)):tt$1(s)}),Pn$1(s=>{new cr(e.routeReuseStrategy,r.targetRouterState,r.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),s.newlyCreatedRoutes?.clear(),u()&&(ei(s.targetRouterState),o=!0,this.currentNavigation.update(c=>(c.abort=Po,c)),this.lastSuccessfulNavigation.set(de$2(this.currentNavigation)),this.events.next(new k$1(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects))),this.titleStrategy?.updateTitle(s.targetRouterState.snapshot),s.resolve(!0))}),ko$1(zn(a.signal).pipe(He$1(()=>!o&&i),Pn$1(()=>{this.cancelNavigationTransition(r,a.signal.reason+``,b.Aborted)}))),Pn$1({complete:()=>{o=!0}}),ko$1(this.transitionAbortWithErrorSubject.pipe(Pn$1(s=>{throw s}))),Ao$1(()=>{a.abort(),o||this.cancelNavigationTransition(r,``,b.SupersededByNewNavigation),this.currentTransition?.id===r.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),Co$1(s=>{if(o=!0,hn(r),this.destroyed)return r.resolve(!1),kn$1;if(s instanceof re$1&&(s=ke(this.urlSerializer,s)),$n(s))this.events.next(new x(r.id,this.urlSerializer.serialize(r.extractedUrl),s.message,s.cancellationCode)),zi$1(s)?this.events.next(new Ie(s.url,s.navigationBehaviorOptions)):r.resolve(!1);else{let c=new de$1(r.id,this.urlSerializer.serialize(r.extractedUrl),s,r.targetSnapshot??void 0);try{let l=Lr(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(l instanceof re$1){let{message:v,cancellationCode:p}=ke(this.urlSerializer,l);this.events.next(new x(r.id,this.urlSerializer.serialize(r.extractedUrl),v,p)),this.events.next(new Ie(l.redirectTo,l.navigationBehaviorOptions))}else throw this.events.next(c),s}catch(l){this.options.resolveNavigationPromiseOnError?r.resolve(!1):r.reject(l)}}return kn$1}))}))}cancelNavigationTransition(e,r,i){hn(e);let o=new x(e.id,this.urlSerializer.serialize(e.extractedUrl),r,i);this.events.next(o),e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),r=de$2(this.currentNavigation),i=r?.targetBrowserUrl??r?.extractedUrl;return e.toString()!==i?.toString()&&!r?.extras.skipLocationChange}static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:t.ɵfac})}return t})();function Lo(t){return t!==me}function hn(t){for(let n of t.newlyCreatedRoutes??[])n._localInjector?.destroy(),n._localInjector=void 0;ei(t.targetRouterState)}function ei(t){if(!t)return;let n=e=>{e.value.pending?.set(!1),e.children.forEach(n)};n(t._root)}var ti=new g(``);var ri=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:()=>m$1(jo)})}return t})();var Tt$1=class{shouldDetach(n){return!1}store(n,e){}shouldAttach(n){return!1}retrieve(n){return null}shouldReuseRoute(n,e){return n.routeConfig===e.routeConfig}shouldDestroyInjector(n){return!0}};var jo=(()=>{class t extends Tt$1{static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:t.ɵfac})}return t})();var Ot$2=(()=>{class t{urlSerializer=m$1(he$1);options=m$1(Ae$1,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||`replace`;location=m$1(Uy);urlHandlingStrategy=m$1(Ut);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;currentUrlTree=new E$1;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:r,targetBrowserUrl:i}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,r):r,a=i??o;return a instanceof E$1?this.urlSerializer.serialize(a):a}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{ɵrouterUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:r,initialUrl:i}){r&&e?(this.currentUrlTree=r,this.rawUrlTree=this.urlHandlingStrategy.merge(r,i),this.routerState=e):this.rawUrlTree=i}routerState=_n(null,m$1(ve$1));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:()=>m$1(xo)})}return t})();var xo=(()=>{class t extends Ot$2{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!==`computed`?this.currentPageId:this.restoredState()?.ɵrouterPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(r=>{r.type===`popstate`&&setTimeout(()=>{e(r.url,r.state,`popstate`,{replaceUrl:!0},r.hasUAVisualTransition)})})}handleRouterEvent(e,r){e instanceof te$1?this.updateStateMemento():e instanceof V?this.commitTransition(r):e instanceof He?this.urlUpdateStrategy===`eager`&&(r.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(r),r)):e instanceof be?(this.commitTransition(r),this.urlUpdateStrategy===`deferred`&&!r.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(r),r)):e instanceof x?jn(e)?e.code===b.Redirect&&this.routerState===r.targetRouterState&&this.resetInternalState(r):this.restoreHistory(r):e instanceof de$1?this.restoreHistory(r,!0):e instanceof k$1&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,r){let{extras:i,id:o}=r,{replaceUrl:a,state:u}=i;if(this.location.isCurrentPathEqualTo(e)||a){let s=this.browserPageId,c=_(_({},u),this.generateNgRouterState(o,s,r));this.location.replaceState(e,``,c)}else{let s=_(_({},u),this.generateNgRouterState(o,this.browserPageId+1,r));this.location.go(e,``,s)}}restoreHistory(e,r=!1){if(this.canceledNavigationResolution===`computed`){let i=this.browserPageId,o=this.currentPageId-i;o!==0&&this.lastSuccessfulId!==-1?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution===`replace`&&(r&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),``,this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,r,i){return this.canceledNavigationResolution===`computed`?_({navigationId:e,ɵrouterPageId:r},this.routerUrlState(i)):_({navigationId:e},this.routerUrlState(i))}static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:t.ɵfac})}return t})();function Er(t,n){t.events.pipe(He$1(e=>e instanceof k$1||e instanceof x||e instanceof de$1||e instanceof V),U$2(e=>e instanceof k$1||e instanceof V?0:(e instanceof x?e.code===b.Redirect||e.code===b.SupersededByNewNavigation:!1)?2:1),He$1(e=>e!==2),nt$1(1)).subscribe(()=>{n()})}var fe=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=m$1(Kb);stateManager=m$1(Ot$2);options=m$1(Ae$1,{optional:!0})||{};pendingTasks=m$1(tr$1);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;navigationTransitions=m$1(Mr);urlSerializer=m$1(he$1);location=m$1(Uy);urlHandlingStrategy=m$1(Ut);injector=m$1(ve$1);_events=new V$1;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=m$1(ri);injectorCleanup=m$1(ti,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||`ignore`;config=m$1(Ze,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!m$1(Qe$1,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new q;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(r=>{try{let i=this.navigationTransitions.currentTransition,o=de$2(this.navigationTransitions.currentNavigation);if(i!==null&&o!==null){if(this.stateManager.handleRouterEvent(r,o),r instanceof x&&r.code!==b.Redirect&&r.code!==b.SupersededByNewNavigation)this.navigated=!0;else if(r instanceof k$1)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(r instanceof Ie){let a=r.navigationBehaviorOptions,u=this.urlHandlingStrategy.merge(r.url,i.currentRawUrl),s=_({scroll:i.extras.scroll,browserUrl:i.extras.browserUrl,info:i.extras.info,skipLocationChange:i.extras.skipLocationChange,replaceUrl:i.extras.replaceUrl||this.urlUpdateStrategy===`eager`||Lo(i.source)},a);this.scheduleNavigation(u,me,null,s,i.hasUAVisualTransition,{resolve:i.resolve,reject:i.reject,promise:i.promise})}}xi(r)&&this._events.next(r)}catch(i){this.navigationTransitions.transitionAbortWithErrorSubject.next(i)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),me,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,r,i,o,a)=>{this.navigateToSyncWithBrowser(e,i,r,o,a)})}navigateToSyncWithBrowser(e,r,i,o,a){let u=i?.navigationId?i:null,s=i?.ɵrouterUrl??e;if(i?.ɵrouterUrl&&(o=L(_({},o),{browserUrl:e})),i){let l=_({},i);delete l.navigationId,delete l.ɵrouterPageId,delete l.ɵrouterUrl,Object.keys(l).length!==0&&(o.state=l)}let c=this.parseUrl(s);this.scheduleNavigation(c,r,u,o,a).catch(l=>{this.disposed||this.injector.get(Vt$1)(l)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return de$2(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(Cr),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,r={}){let{relativeTo:i,queryParams:o,fragment:a,queryParamsHandling:u,preserveFragment:s}=r,c=s?this.currentUrlTree.fragment:a,l=null;switch(u??this.options.defaultQueryParamsHandling){case`merge`:l=_(_({},this.currentUrlTree.queryParams),o);break;case`preserve`:l=this.currentUrlTree.queryParams;break;default:l=o||null}let v;try{v=An(i?i.snapshot:this.routerState.snapshot.root)}catch{(typeof e[0]!=`string`||e[0][0]!==`/`)&&(e=[]),v=this.currentUrlTree.root}return Nn(v,e,l,c??null,this.urlSerializer)}navigateByUrl(e,r={skipLocationChange:!1}){let i=ee$1(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(i,this.rawUrlTree);return this.scheduleNavigation(o,me,null,r)}navigate(e,r={skipLocationChange:!1}){return ko(e),this.navigateByUrl(this.createUrlTree(e,r),r)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch{return this.console.warn(vt$3(4018,!1)),this.urlSerializer.parse(`/`)}}isActive(e,r){let i;if(r===!0?i=_({},gr):r===!1?i=_({},Re$1):i=_(_({},Re$1),r),ee$1(e))return ft$2(this.currentUrlTree,e,i);let o=this.parseUrl(e);return ft$2(this.currentUrlTree,o,i)}scheduleNavigation(e,r,i,o,a,u){if(this.disposed)return Promise.resolve(!1);let s,c,l;u?(s=u.resolve,c=u.reject,l=u.promise):l=new Promise((p,S)=>{s=p,c=S});let v=this.pendingTasks.add();return Er(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(v))}),this.navigationTransitions.handleNavigationRequest({source:r,restoredState:i,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,hasUAVisualTransition:a,resolve:s,reject:c,promise:l,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),l.catch(Promise.reject.bind(Promise))}static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:t.ɵfac})}return t})();function ko(t){for(let n=0;n<t.length;n++)if(t[n]==null)throw new b$1(4008,!1)}var $o=(()=>{class t{router=m$1(fe);stateManager=m$1(Ot$2);fragment=Ee$2(``);queryParams=Ee$2({});path=Ee$2(``);serializer=m$1(he$1);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof k$1&&this.updateState()})}updateState(){let{fragment:e,root:r,queryParams:i}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(i),this.path.set(this.serializer.serialize(new E$1(r)))}static ɵfac=function(r){return new(r||t)};static ɵprov=F$1({token:t,factory:t.ɵfac})}return t})();var Pt=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=m$1(new Ga(`href`),{optional:!0});reactiveHref=kM(()=>{if(!this.isAnchorElement)return this.hrefAttributeValue;this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=r=>r===`preserve`||r===`merge`;return(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams(),this.computeHref(this.createUrlTree())});get href(){return de$2(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return de$2(this._target)}_target=Ee$2(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return de$2(this._queryParams)}_queryParams=Ee$2(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return de$2(this._fragment)}_fragment=Ee$2(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return de$2(this._queryParamsHandling)}_queryParamsHandling=Ee$2(void 0);set state(e){this._state.set(e)}get state(){return de$2(this._state)}_state=Ee$2(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return de$2(this._info)}_info=Ee$2(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return de$2(this._relativeTo)}_relativeTo=Ee$2(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return de$2(this._preserveFragment)}_preserveFragment=Ee$2(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return de$2(this._skipLocationChange)}_skipLocationChange=Ee$2(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return de$2(this._replaceUrl)}_replaceUrl=Ee$2(!1);browserUrl=Ry(void 0);isAnchorElement;onChanges=new V$1;applicationErrorHandler=m$1(Vt$1);options=m$1(Ae$1,{optional:!0});reactiveRouterState=m$1($o);constructor(e,r,i,o,a,u){this.router=e,this.route=r,this.tabIndexAttribute=i,this.renderer=o,this.el=a,this.locationStrategy=u;let s=a.nativeElement.tagName?.toLowerCase();this.isAnchorElement=s===`a`||s===`area`||!!(typeof customElements==`object`&&customElements.get(s)?.observedAttributes?.includes?.(`href`))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue(`tabindex`,e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=Ee$2(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(ee$1(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl(`0`))}onClick(e,r,i,o,a){let u=this.urlTree;if(u===null||this.isAnchorElement&&(e!==0||r||i||o||a||typeof this.target==`string`&&this.target!=`_self`))return!0;let s=this.browserUrl(),c=_({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},s!==void 0&&{browserUrl:s});return this.router.navigateByUrl(u,c)?.catch(l=>{this.applicationErrorHandler(l)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,r){let i=this.renderer,o=this.el.nativeElement;r!==null?i.setAttribute(o,e,r):i.removeAttribute(o,e)}createUrlTree(){let e=this.routerLinkInput();return e===null||!this.router.createUrlTree?null:ee$1(e)?e:this.router.createUrlTree(e,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})}get urlTree(){return de$2(()=>this.createUrlTree())}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??``:null}static ɵfac=function(r){return new(r||t)(T(fe),T(K),hd(`tabindex`),T(Ze$1),T(oe$1),T(qa))};static ɵdir=G({type:t,selectors:[[``,`routerLink`,``]],hostVars:2,hostBindings:function(r,i){r&1&&io$1(`click`,function(a){return i.onClick(a.button,a.ctrlKey,a.shiftKey,a.altKey,a.metaKey)}),r&2&&wt$3(`href`,i.reactiveHref(),ZC)(`target`,i._target())},inputs:{target:`target`,queryParams:`queryParams`,fragment:`fragment`,queryParamsHandling:`queryParamsHandling`,state:`state`,info:`info`,relativeTo:`relativeTo`,preserveFragment:[2,`preserveFragment`,`preserveFragment`,Re$2],skipLocationChange:[2,`skipLocationChange`,`skipLocationChange`,Re$2],replaceUrl:[2,`replaceUrl`,`replaceUrl`,Re$2],browserUrl:[1,`browserUrl`],routerLink:`routerLink`},features:[Ut$1]})}return t})();var qo=(()=>{class t{router;element;renderer;cdr;links;classes=[];routerEventsSubscription;linkInputChangesSubscription;_isActive=!1;get isActive(){return this._isActive}routerLinkActiveOptions={exact:!1};ariaCurrentWhenActive;isActiveChange=new se$1;link=m$1(Pt,{optional:!0});constructor(e,r,i,o){this.router=e,this.element=r,this.renderer=i,this.cdr=o,this.routerEventsSubscription=e.events.subscribe(a=>{a instanceof k$1&&this.update()})}ngAfterContentInit(){tt$1(this.links.changes,tt$1(null)).pipe(To$1()).subscribe(e=>{this.update(),this.subscribeToEachLinkOnChanges()})}subscribeToEachLinkOnChanges(){this.linkInputChangesSubscription?.unsubscribe();let e=[...this.links.toArray(),this.link].filter(r=>!!r).map(r=>r.onChanges);this.linkInputChangesSubscription=Be$2(e).pipe(To$1()).subscribe(r=>{this._isActive!==this.isLinkActive(this.router)(r)&&this.update()})}set routerLinkActive(e){let r=e==null?[]:(Array.isArray(e)?e:e.split(` `)).filter(i=>!!i);for(let i of this.classes)r.includes(i)||this.renderer.removeClass(this.element.nativeElement,i);this.classes=r}ngOnChanges(e){this.update()}ngOnDestroy(){this.routerEventsSubscription.unsubscribe(),this.linkInputChangesSubscription?.unsubscribe()}update(){!this.links||!this.router.navigated||this.routerLinkActiveOptions===null&&!this._isActive||queueMicrotask(()=>{let e=this.hasActiveLinks();this.classes.forEach(r=>{e?this.renderer.addClass(this.element.nativeElement,r):this.renderer.removeClass(this.element.nativeElement,r)}),e&&this.ariaCurrentWhenActive!==void 0?this.renderer.setAttribute(this.element.nativeElement,`aria-current`,this.ariaCurrentWhenActive.toString()):this.renderer.removeAttribute(this.element.nativeElement,`aria-current`),this._isActive!==e&&(this._isActive=e,this.cdr.markForCheck(),this.isActiveChange.emit(e))})}isLinkActive(e){let r=this.routerLinkActiveOptions;if(r===null)return()=>!1;let i;return r===void 0?i=_({},Re$1):zo(r)?i=r:r.exact??!1?i=_({},gr):i=_({},Re$1),o=>{let a=o.urlTree;return a?de$2(vr(a,e,i)):!1}}hasActiveLinks(){let e=this.isLinkActive(this.router);return this.link&&e(this.link)||this.links.some(e)}static ɵfac=function(r){return new(r||t)(T(fe),T(oe$1),T(Ze$1),T(so$1))};static ɵdir=G({type:t,selectors:[[``,`routerLinkActive`,``]],contentQueries:function(r,i,o){if(r&1&&sy(o,Pt,5),r&2){let a;zS(a=GS())&&(i.links=a)}},inputs:{routerLinkActiveOptions:`routerLinkActiveOptions`,ariaCurrentWhenActive:`ariaCurrentWhenActive`,routerLinkActive:`routerLinkActive`},outputs:{isActiveChange:`isActiveChange`},exportAs:[`routerLinkActive`],features:[Ut$1]})}return t})();function zo(t){let n=t;return!!(n.paths||n.matrixParams||n.queryParams||n.fragment)}var ni=new g(``);var Fo=(()=>{class t{options;routerEventsSubscription;scrollEventsSubscription;lastId=0;lastSource=me;restoredId=0;store={};isHydrating=m$1(pC,{optional:!0})??!1;urlSerializer=m$1(he$1);zone=m$1(j$1);viewportScroller=m$1(X8);transitions=m$1(Mr);constructor(e){this.options=e,this.options.scrollPositionRestoration||=`disabled`,this.options.anchorScrolling||=`disabled`,this.isHydrating&&m$1(bn$1).whenStable().then(()=>{this.isHydrating=!1})}init(){this.options.scrollPositionRestoration!==`disabled`&&this.viewportScroller.setHistoryScrollRestoration(`manual`),this.routerEventsSubscription=this.createScrollEvents(),this.scrollEventsSubscription=this.consumeScrollEvents()}createScrollEvents(){return this.transitions.events.subscribe(e=>{e instanceof te$1?(this.store[this.lastId]=this.viewportScroller.getScrollPosition(),this.lastSource=e.navigationTrigger,this.restoredId=e.restoredState?e.restoredState.navigationId:0):e instanceof k$1?(this.lastId=e.id,this.scheduleScrollEvent(e,this.urlSerializer.parse(e.urlAfterRedirects).fragment)):e instanceof V&&e.code===Ce.IgnoredSameUrlNavigation&&(this.lastSource=void 0,this.restoredId=0,this.scheduleScrollEvent(e,this.urlSerializer.parse(e.url).fragment))})}consumeScrollEvents(){return this.transitions.events.subscribe(e=>{if(!(e instanceof we)||e.scrollBehavior===`manual`)return;let r={behavior:`instant`};e.position?this.options.scrollPositionRestoration===`top`?this.viewportScroller.scrollToPosition([0,0],r):this.options.scrollPositionRestoration===`enabled`&&this.viewportScroller.scrollToPosition(e.position,r):e.anchor&&this.options.anchorScrolling===`enabled`?this.viewportScroller.scrollToAnchor(e.anchor):this.options.scrollPositionRestoration!==`disabled`&&this.viewportScroller.scrollToPosition([0,0])})}scheduleScrollEvent(e,r){if(this.isHydrating)return;let i=de$2(this.transitions.currentNavigation)?.extras.scroll;this.zone.runOutsideAngular(async()=>{await new Promise(o=>{setTimeout(o),typeof requestAnimationFrame<`u`&&requestAnimationFrame(o)}),this.zone.run(()=>{this.transitions.events.next(new we(e,this.lastSource===`popstate`?this.store[this.restoredId]:null,r,i))})})}ngOnDestroy(){this.routerEventsSubscription?.unsubscribe(),this.scrollEventsSubscription?.unsubscribe()}static ɵfac=function(r){ww()};static ɵprov=O$1({token:t,factory:t.ɵfac})}return t})();function Ho(t,...n){return Ft([{provide:Ze,multi:!0,useValue:t},{provide:K,useFactory:Bo},{provide:Jd,multi:!0,useFactory:Go},n.map(e=>e.ɵproviders)])}function Bo(){return m$1(fe).routerState.root}function ii(t,n){return{ɵkind:t,ɵproviders:n}}function Vo(t={}){return ii(4,[{provide:ni,useFactory:()=>new Fo(t)}])}function Go(){let t=m$1(Z$1);return n=>{let e=t.get(bn$1);if(n!==e.components[0])return;let r=t.get(fe),i=t.get(Wo);t.get(Ko)===1&&r.initialNavigation(),t.get(Qo,null,{optional:!0})?.setUpPreloading(),t.get(ni,null,{optional:!0})?.init(),r.resetRootComponentType(e.componentTypes[0]),i.closed||(i.next(),i.complete(),i.unsubscribe())}}var Wo=new g(``,{factory:()=>new V$1});var Ko=new g(``,{factory:()=>1});var Qo=new g(``);function Yo(t={}){return ii(8,[{provide:Qe$1,useFactory:()=>new Ln(t,m$1(br,{optional:!0}))}])}var O={token:`ihub_token`,role:`ihub_role`,environment:`ihub_environment`,environmentName:`ihub_environment_name`,passwordChangeRequired:`ihub_password_change_required`};var oi=class t{token=Ee$2(sessionStorage.getItem(O.token));role=Ee$2(sessionStorage.getItem(O.role));environment=Ee$2(sessionStorage.getItem(O.environment));environmentName=Ee$2(sessionStorage.getItem(O.environmentName));user=Ee$2(null);passwordChangeRequired=Ee$2(sessionStorage.getItem(O.passwordChangeRequired)===`true`);validationStatus=Ee$2(sessionStorage.getItem(O.token)?`validating`:`unauthenticated`);validationError=Ee$2(``);authenticated=Dn$2(()=>this.validationStatus()===`authenticated`);canEdit=Dn$2(()=>this.role()===`A`||this.role()===`C`);isAdmin=Dn$2(()=>this.role()===`A`);save(n,e,r){let i=this.readRole(n.token);this.persist(O.token,n.token),this.persist(O.role,i??``),this.persist(O.environment,e),this.persist(O.environmentName,r),this.persist(O.passwordChangeRequired,String(n.passwordChangeRequired)),this.token.set(n.token),this.role.set(i),this.environment.set(e),this.environmentName.set(r),this.passwordChangeRequired.set(n.passwordChangeRequired),this.user.set(null),this.validationError.set(``),this.validationStatus.set(`validating`)}setUser(n){this.user.set(n)}setValidationStatus(n,e=``){this.validationStatus.set(n),this.validationError.set(e)}setPasswordChanged(){this.persist(O.passwordChangeRequired,`false`),this.passwordChangeRequired.set(!1)}clear(){Object.values(O).forEach(n=>sessionStorage.removeItem(n)),this.token.set(null),this.role.set(null),this.environment.set(null),this.environmentName.set(null),this.user.set(null),this.passwordChangeRequired.set(!1),this.validationError.set(``),this.validationStatus.set(`unauthenticated`)}persist(n,e){sessionStorage.setItem(n,e)}readRole(n){try{let e=n.split(`.`)[1].replace(/-/g,`+`).replace(/_/g,`/`),r=e.padEnd(Math.ceil(e.length/4)*4,`=`);return JSON.parse(atob(r)).role}catch{return null}}static ɵfac=function(e){return new(e||t)};static ɵprov=O$1({token:t,factory:t.ɵfac,providedIn:`root`})};function A(t){t||(t=m$1(_e));let e=new N(n=>{if(t.destroyed){n.next();return}return t.onDestroy(n.next.bind(n))});return n=>n.pipe(ko$1(e))}function B$1(t,e){let n=e?.injector??m$1(Z$1),o=new wo$1(1),i=Gr(()=>{let r;try{r=t()}catch(s){de$2(()=>o.error(s));return}de$2(()=>o.next(r))},{injector:n,manualCleanup:!0});return n.get(_e).onDestroy(()=>{i.destroy(),o.complete()}),o.asObservable()}function P(t,e){let o=!e?.manualCleanup?e?.injector?.get(_e)??m$1(_e):null,i=k(e?.equal),r;e?.requireSync?r=Ee$2({kind:0},{equal:i}):r=Ee$2({kind:1,value:e?.initialValue},{equal:i});let s,d=t.subscribe({next:u=>r.set({kind:1,value:u}),error:u=>{r.set({kind:2,error:u}),s?.()},complete:()=>{s?.()}});if(e?.requireSync&&r().kind===0)throw new b$1(601,!1);return s=o?.onDestroy(d.unsubscribe.bind(d)),Dn$2(()=>{let u=r();switch(u.kind){case 1:return u.value;case 2:throw u.error;case 0:throw new b$1(601,!1)}},{equal:e?.equal})}function k(t=Object.is){return(e,n)=>e.kind===1&&n.kind===1&&t(e.value,n.value)}var R=new Af(()=>!1);var X$1=(t,e)=>{let n=m$1(oi),o=m$1(fe),i=n.token();return e(i?t.clone({setHeaders:{Authorization:`Bearer ${i}`}}):t).pipe(Co$1(s=>(s.status===401&&!t.url.endsWith(`/api/auth/login`)&&!t.context.get(R)&&(n.clear(),o.navigateByUrl(`/login`)),el(()=>s))))};var Se=class{_multiple;_emitChanges;compareWith;_selection=/* @__PURE__ */ new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new V$1;bulk={select:t=>this._select(t),deselect:t=>this._deselect(t),setSelection:t=>this._setSelection(t)};constructor(t=!1,e,i=!0,o){this._multiple=t,this._emitChanges=i,this.compareWith=o,e&&e.length&&(t?e.forEach(r=>this._markSelected(r)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...t){return this._select(t)}deselect(...t){return this._deselect(t)}setSelection(...t){return this._setSelection(t)}toggle(t){return this.isSelected(t)?this.deselect(t):this.select(t)}clear(t=!0){this._unmarkAll();let e=this._hasQueuedChanges();return t&&this._emitChangeEvent(),e}isSelected(t){return this._selection.has(this._getConcreteValue(t))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(t){this._multiple&&this.selected&&this._selected.sort(t)}isMultipleSelection(){return this._multiple}_select(t){this._verifyValueAssignment(t),t.forEach(i=>this._markSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(t){this._verifyValueAssignment(t),t.forEach(i=>this._unmarkSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(t){this._verifyValueAssignment(t);let e=this.selected,i=new Set(t.map(r=>this._getConcreteValue(r)));t.forEach(r=>this._markSelected(r)),e.filter(r=>!i.has(this._getConcreteValue(r,i))).forEach(r=>this._unmarkSelected(r));let o=this._hasQueuedChanges();return this._emitChangeEvent(),o}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(t){t=this._getConcreteValue(t),this.isSelected(t)||(this._multiple||this._unmarkAll(),this.isSelected(t)||this._selection.add(t),this._emitChanges&&this._selectedToEmit.push(t))}_unmarkSelected(t){t=this._getConcreteValue(t),this.isSelected(t)&&(this._selection.delete(t),this._emitChanges&&this._deselectedToEmit.push(t))}_unmarkAll(){this.isEmpty()||this._selection.forEach(t=>this._unmarkSelected(t))}_verifyValueAssignment(t){t.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(t,e){if(this.compareWith){e=e??this._selection;for(let i of e)if(this.compareWith(t,i))return i;return t}else return t}};function Mt$1(n){return n&&typeof n.connect==`function`&&!(n instanceof Qc)}var E=(function(n){return n[n.REPLACED=0]=`REPLACED`,n[n.INSERTED=1]=`INSERTED`,n[n.MOVED=2]=`MOVED`,n[n.REMOVED=3]=`REMOVED`,n})(E||{});var qe=class{viewCacheSize=20;_viewCache=[];applyChanges(t,e,i,o,r){t.forEachOperation((s,a,c)=>{let d,l;if(s.previousIndex==null){let u=()=>i(s,a,c);d=this._insertView(u,c,e,o(s)),l=d?E.INSERTED:E.REPLACED}else c==null?(this._detachAndCacheView(a,e),l=E.REMOVED):(d=this._moveView(a,c,e,o(s)),l=E.MOVED);r&&r({context:d?.context,operation:l,record:s})})}detach(){for(let t of this._viewCache)t.destroy();this._viewCache=[]}_insertView(t,e,i,o){let r=this._insertViewFromCache(e,i);if(r){r.context.$implicit=o;return}let s=t();return i.createEmbeddedView(s.templateRef,s.context,s.index)}_detachAndCacheView(t,e){let i=e.detach(t);this._maybeCacheView(i,e)}_moveView(t,e,i,o){let r=i.get(t);return i.move(r,e),r.context.$implicit=o,r}_maybeCacheView(t,e){if(this._viewCache.length<this.viewCacheSize)this._viewCache.push(t);else{let i=e.indexOf(t);i===-1?t.destroy():e.remove(i)}}_insertViewFromCache(t,e){let i=this._viewCache.pop();return i&&e.insert(i,t),i||null}};var Qe=class{applyChanges(t,e,i,o,r){t.forEachOperation((s,a,c)=>{let d,l;if(s.previousIndex==null){let u=i(s,a,c);d=e.createEmbeddedView(u.templateRef,u.context,u.index),l=E.INSERTED}else c==null?(e.remove(a),l=E.REMOVED):(d=e.get(a),e.move(d,c),l=E.MOVED);r&&r({context:d?.context,operation:l,record:s})})}detach(){}};var yt=20;var H=(()=>{class n{_ngZone=m$1(j$1);_platform=m$1(Me$2);_renderer=m$1(ut$3).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new V$1;_scrolledCount=0;scrollContainers=/* @__PURE__ */ new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let i=this.scrollContainers.get(e);i&&(i.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=yt){return this._platform.isBrowser?new N(i=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen(`document`,`scroll`,()=>this._scrolled.next())));let o=e>0?this._scrolled.pipe(RD(e)).subscribe(i):this._scrolled.subscribe(i);return this._scrolledCount++,()=>{o.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):tt$1()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,i)=>this.deregister(i)),this._scrolled.complete()}ancestorScrolled(e,i){let o=this.getAncestorScrollContainers(e);return this.scrolled(i).pipe(He$1(r=>!r||o.indexOf(r)>-1))}getAncestorScrollContainers(e){let i=[];return this.scrollContainers.forEach((o,r)=>{this._targetContainsElement(r,e)&&i.push(r)}),i}_targetContainsElement(e,i){let o=St$2(i),r=e.getElementRef().nativeElement;do if(o==r)return!0;while(o=o.parentElement);return!1}static ɵfac=function(i){return new(i||n)};static ɵprov=F$1({token:n,factory:n.ɵfac})}return n})();var bt=(()=>{class n{elementRef=m$1(oe$1);scrollDispatcher=m$1(H);ngZone=m$1(j$1);dir=m$1(qx,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new V$1;_renderer=m$1(Ze$1);_cleanupScroll;_elementScrolled=new V$1;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,`scroll`,e=>this._elementScrolled.next(e))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(e){let i=this.elementRef.nativeElement,o=this.dir&&this.dir.value==`rtl`;e.left??=o?e.end:e.start,e.right??=o?e.start:e.end,e.bottom!=null&&(e.top=i.scrollHeight-i.clientHeight-e.bottom),o&&YW()!=Yi$2.NORMAL?(e.left!=null&&(e.right=i.scrollWidth-i.clientWidth-e.left),YW()==Yi$2.INVERTED?e.left=e.right:YW()==Yi$2.NEGATED&&(e.left=e.right?-e.right:e.right)):e.right!=null&&(e.left=i.scrollWidth-i.clientWidth-e.right),this._applyScrollToOptions(e)}_applyScrollToOptions(e){let i=this.elementRef.nativeElement;ZW()?i.scrollTo(e):(e.top!=null&&(i.scrollTop=e.top),e.left!=null&&(i.scrollLeft=e.left))}measureScrollOffset(e){let i=`left`,o=`right`,r=this.elementRef.nativeElement;if(e==`top`)return r.scrollTop;if(e==`bottom`)return r.scrollHeight-r.clientHeight-r.scrollTop;let s=this.dir&&this.dir.value==`rtl`;return e==`start`?e=s?o:i:e==`end`&&(e=s?i:o),s&&YW()==Yi$2.INVERTED?e==i?r.scrollWidth-r.clientWidth-r.scrollLeft:r.scrollLeft:s&&YW()==Yi$2.NEGATED?e==i?r.scrollLeft+r.scrollWidth-r.clientWidth:-r.scrollLeft:e==i?r.scrollLeft:r.scrollWidth-r.clientWidth-r.scrollLeft}static ɵfac=function(i){return new(i||n)};static ɵdir=G({type:n,selectors:[[``,`cdk-scrollable`,``],[``,`cdkScrollable`,``]]})}return n})();var kt=20;var I=(()=>{class n{_platform=m$1(Me$2);_listeners;_viewportSize=null;_change=new V$1;_document=m$1(k$2);constructor(){let e=m$1(j$1),i=m$1(ut$3).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let o=r=>this._change.next(r);this._listeners=[i.listen(`window`,`resize`,o),i.listen(`window`,`orientationchange`,o)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:i,height:o}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+o,right:e.left+i,height:o,width:i}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,i=this._getWindow(),o=e.documentElement,r=o.getBoundingClientRect();return{top:-r.top||e.body?.scrollTop||i.scrollY||o.scrollTop||0,left:-r.left||e.body?.scrollLeft||i.scrollX||o.scrollLeft||0}}change(e=kt){return e>0?this._change.pipe(RD(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static ɵfac=function(i){return new(i||n)};static ɵprov=F$1({token:n,factory:n.ɵfac})}return n})();var Ri$1=new g(`CDK_VIRTUAL_SCROLL_VIEWPORT`);var xe=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=he$2({type:n});static ɵinj=le$2({})}return n})();var Oe=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=he$2({type:n});static ɵinj=le$2({imports:[vo$1,xe,vo$1,xe]})}return n})();var X=class{_attachedHost=null;attach(t){return this._attachedHost=t,t.attach(this)}detach(){let t=this._attachedHost;t!=null&&(this._attachedHost=null,t.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(t){this._attachedHost=t}};var Re=class extends X{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(t,e,i,o,r,s){super(),this.component=t,this.viewContainerRef=e,this.injector=i,this.projectableNodes=o,this.bindings=r||null,this.directives=s||null}};var j=class extends X{templateRef;viewContainerRef;context;injector;constructor(t,e,i,o){super(),this.templateRef=t,this.viewContainerRef=e,this.context=i,this.injector=o}get origin(){return this.templateRef.elementRef}attach(t,e=this.context){return this.context=e,super.attach(t)}detach(){return this.context=void 0,super.detach()}};var Ee=class extends X{element;constructor(t){super(),this.element=t instanceof oe$1?t.nativeElement:t}};var oe=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(t){if(t instanceof Re)return this._attachedPortal=t,this.attachComponentPortal(t);if(t instanceof j)return this._attachedPortal=t,this.attachTemplatePortal(t);if(this.attachDomPortal&&t instanceof Ee)return this._attachedPortal=t,this.attachDomPortal(t)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(t){this._disposeFn=t}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var re=class extends oe{outletElement;_appRef;_defaultInjector;constructor(t,e,i){super(),this.outletElement=t,this._appRef=e,this._defaultInjector=i}attachComponentPortal(t){let e;if(t.viewContainerRef){let i=t.injector||t.viewContainerRef.injector,o=i.get(ur$1,null,{optional:!0})||void 0;e=t.viewContainerRef.createComponent(t.component,{index:t.viewContainerRef.length,injector:i,ngModuleRef:o,projectableNodes:t.projectableNodes||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0}),this.setDisposeFn(()=>e.destroy())}else{let i=this._appRef,o=t.injector||this._defaultInjector||Z$1.NULL,r=o.get(ve$1,i.injector);e=Py(t.component,{elementInjector:o,environmentInjector:r,projectableNodes:t.projectableNodes||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0}),i.attachView(e.hostView),this.setDisposeFn(()=>{i.viewCount>0&&i.detachView(e.hostView),e.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=t,e}attachTemplatePortal(t){let e=t.viewContainerRef,i=e.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return i.rootNodes.forEach(o=>this.outletElement.appendChild(o)),i.detectChanges(),this.setDisposeFn(()=>{let o=e.indexOf(i);o!==-1&&e.remove(o)}),this._attachedPortal=t,i}attachDomPortal=t=>{let e=t.element;e.parentNode;let i=this.outletElement.ownerDocument.createComment(`dom-portal`);e.parentNode.insertBefore(i,e),this.outletElement.appendChild(e),this._attachedPortal=t,super.setDisposeFn(()=>{i.parentNode&&i.parentNode.replaceChild(e,i)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(t){return t.hostView.rootNodes[0]}};var Bi$1=(()=>{class n extends oe{_moduleRef=m$1(ur$1,{optional:!0});_document=m$1(k$2);_viewContainerRef=m$1(ro$1);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new se$1;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let i=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,o=i.createComponent(e.component,{index:i.length,injector:e.injector||i.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0});return i!==this._viewContainerRef&&this._insertContent(o.hostView.rootNodes[0]),super.setDisposeFn(()=>o.destroy()),this._attachedPortal=e,this._attachedRef=o,this.attached.emit(o),o}attachTemplatePortal(e){e.setAttachedHost(this);let i=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=i,this.attached.emit(i),i}attachDomPortal=e=>{let i=e.element;i.parentNode;let o=this._document.createComment(`dom-portal`);e.setAttachedHost(this),i.parentNode.insertBefore(o,i),this._insertContent(i),this._attachedPortal=e,super.setDisposeFn(()=>o.parentNode?.replaceChild(i,o))};_insertContent(e){let i=this._viewContainerRef.element.nativeElement;i.nodeType===i.ELEMENT_NODE?i.appendChild(e):i.parentNode?.insertBefore(e,i)}static ɵfac=(()=>{let e;return function(o){return(e||(e=gn$1(n)))(o||n)}})();static ɵdir=G({type:n,selectors:[[``,`cdkPortalOutlet`,``]],inputs:{portal:[0,`cdkPortalOutlet`,`portal`]},outputs:{attached:`attached`},exportAs:[`cdkPortalOutlet`],features:[ce$2]})}return n})();var Je=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=he$2({type:n});static ɵinj=le$2({})}return n})();var et$1=ZW();function at$1(n){return new se(n.get(I),n.get(k$2))}var se=class{_viewportRuler;_previousHTMLStyles={top:``,left:``};_previousScrollPosition;_isEnabled=!1;_document;constructor(t,e){this._viewportRuler=t,this._document=e}attach(){}enable(){if(this._canBeEnabled()){let t=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=t.style.left||``,this._previousHTMLStyles.top=t.style.top||``,t.style.left=u5(-this._previousScrollPosition.left),t.style.top=u5(-this._previousScrollPosition.top),t.classList.add(`cdk-global-scrollblock`),this._isEnabled=!0}}disable(){if(this._isEnabled){let t=this._document.documentElement,e=this._document.body,i=t.style,o=e.style,r=i.scrollBehavior||``,s=o.scrollBehavior||``;this._isEnabled=!1,i.left=this._previousHTMLStyles.left,i.top=this._previousHTMLStyles.top,t.classList.remove(`cdk-global-scrollblock`),et$1&&(i.scrollBehavior=o.scrollBehavior=`auto`),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),et$1&&(i.scrollBehavior=r,o.scrollBehavior=s)}}_canBeEnabled(){if(this._document.documentElement.classList.contains(`cdk-global-scrollblock`)||this._isEnabled)return!1;let e=this._document.documentElement,i=this._viewportRuler.getViewportSize();return e.scrollHeight>i.height||e.scrollWidth>i.width}};function lt$2(n,t){return new ae(n.get(H),n.get(j$1),n.get(I),t)}var ae=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(t,e,i,o){this._scrollDispatcher=t,this._ngZone=e,this._viewportRuler=i,this._config=o}attach(t){this._overlayRef,this._overlayRef=t}enable(){if(this._scrollSubscription)return;let t=this._scrollDispatcher.scrolled(0).pipe(He$1(e=>!e||!this._overlayRef.overlayElement.contains(e.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=t.subscribe(()=>{let e=this._viewportRuler.getViewportScrollPosition().top;Math.abs(e-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=t.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var U=class{enable(){}disable(){}attach(){}};function Pe(n,t){return t.some(e=>{let i=n.bottom<e.top,o=n.top>e.bottom,r=n.right<e.left,s=n.left>e.right;return i||o||r||s})}function tt(n,t){return t.some(e=>{let i=n.top<e.top,o=n.bottom>e.bottom,r=n.left<e.left,s=n.right>e.right;return i||o||r||s})}function Ae(n,t){return new le(n.get(H),n.get(I),n.get(j$1),t)}var le=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(t,e,i,o){this._scrollDispatcher=t,this._viewportRuler=e,this._ngZone=i,this._config=o}attach(t){this._overlayRef,this._overlayRef=t}enable(){if(!this._scrollSubscription){let t=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(t).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let e=this._overlayRef.overlayElement.getBoundingClientRect(),{width:i,height:o}=this._viewportRuler.getViewportSize();Pe(e,[{width:i,height:o,bottom:o,right:i,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}};var ct$1=(()=>{class n{_injector=m$1(Z$1);noop=()=>new U;close=e=>lt$2(this._injector,e);block=()=>at$1(this._injector);reposition=e=>Ae(this._injector,e);static ɵfac=function(i){return new(i||n)};static ɵprov=F$1({token:n,factory:n.ɵfac})}return n})();var Z=class{positionStrategy;scrollStrategy=new U;panelClass=``;hasBackdrop=!1;backdropClass=`cdk-overlay-dark-backdrop`;disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(t){if(t){let e=Object.keys(t);for(let i of e)t[i]!==void 0&&(this[i]=t[i])}}};var ce=class{connectionPair;scrollableViewProperties;constructor(t,e){this.connectionPair=t,this.scrollableViewProperties=e}};var ht$1=(()=>{class n{_attachedOverlays=[];_document=m$1(k$2);_isAttached=!1;ngOnDestroy(){this.detach()}add(e){this.remove(e),this._attachedOverlays.push(e)}remove(e){let i=this._attachedOverlays.indexOf(e);i>-1&&this._attachedOverlays.splice(i,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(e,i,o){return o.observers.length<1?!1:e.eventPredicate?e.eventPredicate(i):!0}static ɵfac=function(i){return new(i||n)};static ɵprov=F$1({token:n,factory:n.ɵfac})}return n})();var dt$1=(()=>{class n extends ht$1{_ngZone=m$1(j$1);_renderer=m$1(ut$3).createRenderer(null,null);_cleanupKeydown;add(e){super.add(e),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen(`body`,`keydown`,this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=e=>{let i=this._attachedOverlays;for(let o=i.length-1;o>-1;o--){let r=i[o];if(this.canReceiveEvent(r,e,r._keydownEvents)){this._ngZone.run(()=>r._keydownEvents.next(e));break}}};static ɵfac=function(i){return new(i||n)};static ɵprov=F$1({token:n,factory:n.ɵfac})}return n})();var ut$1=(()=>{class n extends ht$1{_platform=m$1(Me$2);_ngZone=m$1(j$1);_renderer=m$1(ut$3).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(e){if(super.add(e),!this._isAttached){let i=this._document.body,o={capture:!0},r=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[r.listen(i,`pointerdown`,this._pointerDownListener,o),r.listen(i,`click`,this._clickListener,o),r.listen(i,`auxclick`,this._clickListener,o),r.listen(i,`contextmenu`,this._clickListener,o)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=i.style.cursor,i.style.cursor=`pointer`,this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(e=>e()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=e=>{this._pointerDownEventTarget=ht$3(e)};_clickListener=e=>{let i=ht$3(e),o=e.type===`click`&&this._pointerDownEventTarget?this._pointerDownEventTarget:i;this._pointerDownEventTarget=null;let r=this._attachedOverlays.slice();for(let s=r.length-1;s>-1;s--){let a=r[s],c=a._outsidePointerEvents;if(!(!a.hasAttached()||!this.canReceiveEvent(a,e,c))){if(it$2(a.overlayElement,i)||it$2(a.overlayElement,o))break;this._ngZone?this._ngZone.run(()=>c.next(e)):c.next(e)}}};static ɵfac=function(i){return new(i||n)};static ɵprov=F$1({token:n,factory:n.ɵfac})}return n})();function it$2(n,t){let e=typeof ShadowRoot<`u`&&ShadowRoot,i=t;for(;i;){if(i===n)return!0;i=e&&i instanceof ShadowRoot?i.host:i.parentNode}return!1}var pt$1=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵcmp=Le({type:n,selectors:[[`ng-component`]],hostAttrs:[`cdk-overlay-style-loader`,``],decls:0,vars:0,template:function(i,o){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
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
`],encapsulation:2})}return n})();var ft$1=(()=>{class n{_platform=m$1(Me$2);_containerElement;_document=m$1(k$2);_styleLoader=m$1(Yt$1);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let e=`cdk-overlay-container`;if(this._platform.isBrowser||QW()){let o=this._document.querySelectorAll(`.${e}[platform="server"], .${e}[platform="test"]`);for(let r=0;r<o.length;r++)o[r].remove()}let i=this._document.createElement(`div`);i.classList.add(e),QW()?i.setAttribute(`platform`,`test`):this._platform.isBrowser||i.setAttribute(`platform`,`server`),this._document.body.appendChild(i),this._containerElement=i}_loadStyles(){this._styleLoader.load(pt$1)}static ɵfac=function(i){return new(i||n)};static ɵprov=F$1({token:n,factory:n.ɵfac})}return n})();var Me=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(t,e,i,o){this._renderer=e,this._ngZone=i,this.element=t.createElement(`div`),this.element.classList.add(`cdk-overlay-backdrop`),this._cleanupClick=e.listen(this.element,`click`,o)}detach(){this._ngZone.runOutsideAngular(()=>{let t=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(t,`transitionend`,this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),t.style.pointerEvents=`none`,t.classList.remove(`cdk-overlay-backdrop-showing`)})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Be(n){return n&&n.nodeType===1}var De=Ee$2([]);var he=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new V$1;_attachments=new V$1;_detachments=new V$1;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new V$1;_outsidePointerEvents=new V$1;_afterNextRenderRef;constructor(t,e,i,o,r,s,a,c,d,l=!1,u,f){this._portalOutlet=t,this._host=e,this._pane=i,this._config=o,this._ngZone=r,this._keyboardDispatcher=s,this._document=a,this._location=c,this._outsideClickDispatcher=d,this._animationsDisabled=l,this._injector=u,this._renderer=f,o.scrollStrategy&&(this._scrollStrategy=o.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=o.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(t){if(this._disposed)return null;this._attachHost();let e=this._portalOutlet.attach(t);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),de$2(()=>{De.update(i=>i.includes(this)?i:[...i,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=La(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation===`pop-state`){let i=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>i.unsubscribe()}else this._config.disposeOnNavigation===`url-change`&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof e?.onDestroy==`function`&&e.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),e}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let t=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),de$2(()=>{De.update(e=>e.filter(i=>i!==this))}),t}dispose(){if(this._disposed)return;let t=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,t&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,de$2(()=>{De.update(e=>e.filter(i=>i!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(t){t!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=t,this.hasAttached()&&(t.attach(this),this.updatePosition()))}updateSize(t){this._config=_(_({},this._config),t),this._updateElementSize()}setDirection(t){this._config=L(_({},this._config),{direction:t}),this._updateElementDirection()}addPanelClass(t){this._pane&&this._toggleClasses(this._pane,t,!0)}removePanelClass(t){this._pane&&this._toggleClasses(this._pane,t,!1)}getDirection(){let t=this._config.direction;return t?typeof t==`string`?t:t.value:`ltr`}updateScrollStrategy(t){t!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=t,this.hasAttached()&&(t.attach(this),t.enable()))}_updateElementDirection(){this._host.setAttribute(`dir`,this.getDirection())}_updateElementSize(){if(!this._pane)return;let t=this._pane.style;t.width=u5(this._config.width),t.height=u5(this._config.height),t.minWidth=u5(this._config.minWidth),t.minHeight=u5(this._config.minHeight),t.maxWidth=u5(this._config.maxWidth),t.maxHeight=u5(this._config.maxHeight)}_togglePointerEvents(t){this._pane.style.pointerEvents=t?``:`none`}_attachHost(){if(!this._host.parentElement){let t=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Be(t)?t.after(this._host):t?.type===`parent`?t.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let t=`cdk-overlay-backdrop-showing`;this._backdropRef?.dispose(),this._backdropRef=new Me(this._document,this._renderer,this._ngZone,e=>{this._backdropClick.next(e)}),this._animationsDisabled&&this._backdropRef.element.classList.add(`cdk-overlay-backdrop-noop-animation`),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<`u`?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(t))}):this._backdropRef.element.classList.add(t)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(t,e,i){let o=ip(e||[]).filter(r=>!!r);o.length&&(i?t.classList.add(...o):t.classList.remove(...o))}_detachContentWhenEmpty(){let t=!1;try{this._detachContentAfterRenderRef=La(()=>{t=!0,this._detachContent()},{injector:this._injector})}catch(e){if(t)throw e;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let t=this._scrollStrategy;t?.disable(),t?.detach?.()}};var nt=`cdk-overlay-connected-position-bounding-box`;var wt$1=/([A-Za-z%]+)$/;function Fe(n,t){return new de(t,n.get(I),n.get(k$2),n.get(Me$2),n.get(ft$1))}var de=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new V$1;_resizeSubscription=q.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation=`global`;positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(t,e,i,o,r){this._viewportRuler=e,this._document=i,this._platform=o,this._overlayContainer=r,this.setOrigin(t)}attach(t){this._overlayRef&&this._overlayRef,this._validatePositions(),t.hostElement.classList.add(nt),this._overlayRef=t,this._boundingBox=t.hostElement,this._pane=t.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let t=this._originRect,e=this._overlayRect,i=this._viewportRect,o=this._containerRect,r=[],s;for(let a of this._preferredPositions){let c=this._getOriginPoint(t,o,a),d=this._getOverlayPoint(c,e,a),l=this._getOverlayFit(d,e,i,a);if(l.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(a,c);return}if(this._canFitWithFlexibleDimensions(l,d,i)){r.push({position:a,origin:c,overlayRect:e,boundingBoxRect:this._calculateBoundingBoxRect(c,a)});continue}(!s||s.overlayFit.visibleArea<l.visibleArea)&&(s={overlayFit:l,overlayPoint:d,originPoint:c,position:a,overlayRect:e})}if(r.length){let a=null,c=-1;for(let d of r){let l=d.boundingBoxRect.width*d.boundingBoxRect.height*(d.position.weight||1);l>c&&(c=l,a=d)}this._isPushed=!1,this._applyPosition(a.position,a.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(s.position,s.originPoint);return}this._applyPosition(s.position,s.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&B(this._boundingBox.style,{top:``,left:``,right:``,bottom:``,height:``,width:``,alignItems:``,justifyContent:``}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(nt),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let t=this._lastPosition;t?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(t,this._getOriginPoint(this._originRect,this._containerRect,t))):this.apply()}withScrollableContainers(t){return this._scrollables=t,this}withPositions(t){return this._preferredPositions=t,t.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(t){return this._viewportMargin=t,this}withFlexibleDimensions(t=!0){return this._hasFlexibleDimensions=t,this}withGrowAfterOpen(t=!0){return this._growAfterOpen=t,this}withPush(t=!0){return this._canPush=t,this}withLockedPosition(t=!0){return this._positionLocked=t,this}setOrigin(t){return this._origin=t,this}withDefaultOffsetX(t){return this._offsetX=t,this}withDefaultOffsetY(t){return this._offsetY=t,this}withTransformOriginOn(t){return this._transformOriginSelector=t,this}withPopoverLocation(t){return this._popoverLocation=t,this}getPopoverInsertionPoint(){return this._popoverLocation===`global`?null:this._popoverLocation!==`inline`?this._popoverLocation:this._origin instanceof oe$1?this._origin.nativeElement:Be(this._origin)?this._origin:null}_getOriginPoint(t,e,i){let o;if(i.originX==`center`)o=t.left+t.width/2;else{let s=this._isRtl()?t.right:t.left,a=this._isRtl()?t.left:t.right;o=i.originX==`start`?s:a}e.left<0&&(o-=e.left);let r;return i.originY==`center`?r=t.top+t.height/2:r=i.originY==`top`?t.top:t.bottom,e.top<0&&(r-=e.top),{x:o,y:r}}_getOverlayPoint(t,e,i){let o;i.overlayX==`center`?o=-e.width/2:i.overlayX===`start`?o=this._isRtl()?-e.width:0:o=this._isRtl()?0:-e.width;let r;return i.overlayY==`center`?r=-e.height/2:r=i.overlayY==`top`?0:-e.height,{x:t.x+o,y:t.y+r}}_getOverlayFit(t,e,i,o){let r=rt$1(e),{x:s,y:a}=t,c=this._getOffset(o,`x`),d=this._getOffset(o,`y`);c&&(s+=c),d&&(a+=d);let l=0-s,u=s+r.width-i.width,f=0-a,m=a+r.height-i.height,_=this._subtractOverflows(r.width,l,u),b=this._subtractOverflows(r.height,f,m),Ie=_*b;return{visibleArea:Ie,isCompletelyWithinViewport:r.width*r.height===Ie,fitsInViewportVertically:b===r.height,fitsInViewportHorizontally:_==r.width}}_canFitWithFlexibleDimensions(t,e,i){if(this._hasFlexibleDimensions){let o=i.bottom-e.y,r=i.right-e.x,s=ot(this._overlayRef.getConfig().minHeight),a=ot(this._overlayRef.getConfig().minWidth),c=t.fitsInViewportVertically||s!=null&&s<=o,d=t.fitsInViewportHorizontally||a!=null&&a<=r;return c&&d}return!1}_pushOverlayOnScreen(t,e,i){if(this._previousPushAmount&&this._positionLocked)return{x:t.x+this._previousPushAmount.x,y:t.y+this._previousPushAmount.y};let o=rt$1(e),r=this._viewportRect,s=Math.max(t.x+o.width-r.width,0),a=Math.max(t.y+o.height-r.height,0),c=Math.max(r.top-i.top-t.y,0),d=Math.max(r.left-i.left-t.x,0),l=0,u=0;return o.width<=r.width?l=d||-s:l=t.x<this._getViewportMarginStart()?r.left-i.left-t.x:0,o.height<=r.height?u=c||-a:u=t.y<this._getViewportMarginTop()?r.top-i.top-t.y:0,this._previousPushAmount={x:l,y:u},{x:t.x+l,y:t.y+u}}_applyPosition(t,e){if(this._setTransformOrigin(t),this._setOverlayElementStyles(e,t),this._setBoundingBoxStyles(e,t),t.panelClass&&this._addPanelClasses(t.panelClass),this._positionChanges.observers.length){let i=this._getScrollVisibility();if(t!==this._lastPosition||!this._lastScrollVisibility||!Ct(this._lastScrollVisibility,i)){let o=new ce(t,i);this._positionChanges.next(o)}this._lastScrollVisibility=i}this._lastPosition=t,this._isInitialRender=!1}_setTransformOrigin(t){if(!this._transformOriginSelector)return;let e=this._boundingBox.querySelectorAll(this._transformOriginSelector),i,o=t.overlayY;t.overlayX===`center`?i=`center`:this._isRtl()?i=t.overlayX===`start`?`right`:`left`:i=t.overlayX===`start`?`left`:`right`;for(let r=0;r<e.length;r++)e[r].style.transformOrigin=`${i} ${o}`}_calculateBoundingBoxRect(t,e){let i=this._viewportRect,o=this._isRtl(),r,s,a;if(e.overlayY===`top`)s=t.y,r=i.height-s+this._getViewportMarginBottom();else if(e.overlayY===`bottom`)a=i.height-t.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),r=i.height-a+this._getViewportMarginTop();else{let m=Math.min(i.bottom-t.y+i.top,t.y),_=this._lastBoundingBoxSize.height;r=m*2,s=t.y-m,r>_&&!this._isInitialRender&&!this._growAfterOpen&&(s=t.y-_/2)}let c=e.overlayX===`start`&&!o||e.overlayX===`end`&&o,d=e.overlayX===`end`&&!o||e.overlayX===`start`&&o,l,u,f;if(d)f=i.width-t.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),l=t.x-this._getViewportMarginStart();else if(c)u=t.x,l=i.right-t.x-this._getViewportMarginEnd();else{let m=Math.min(i.right-t.x+i.left,t.x),_=this._lastBoundingBoxSize.width;l=m*2,u=t.x-m,l>_&&!this._isInitialRender&&!this._growAfterOpen&&(u=t.x-_/2)}return{top:s,left:u,bottom:a,right:f,width:l,height:r}}_setBoundingBoxStyles(t,e){let i=this._calculateBoundingBoxRect(t,e);!this._isInitialRender&&!this._growAfterOpen&&(i.height=Math.min(i.height,this._lastBoundingBoxSize.height),i.width=Math.min(i.width,this._lastBoundingBoxSize.width));let o={};if(this._hasExactPosition())o.top=o.left=`0`,o.bottom=o.right=`auto`,o.maxHeight=o.maxWidth=``,o.width=o.height=`100%`;else{let r=this._overlayRef.getConfig().maxHeight,s=this._overlayRef.getConfig().maxWidth;o.width=u5(i.width),o.height=u5(i.height),o.top=u5(i.top)||`auto`,o.bottom=u5(i.bottom)||`auto`,o.left=u5(i.left)||`auto`,o.right=u5(i.right)||`auto`,e.overlayX===`center`?o.alignItems=`center`:o.alignItems=e.overlayX===`end`?`flex-end`:`flex-start`,e.overlayY===`center`?o.justifyContent=`center`:o.justifyContent=e.overlayY===`bottom`?`flex-end`:`flex-start`,r&&(o.maxHeight=u5(r)),s&&(o.maxWidth=u5(s))}this._lastBoundingBoxSize=i,B(this._boundingBox.style,o)}_resetBoundingBoxStyles(){B(this._boundingBox.style,{top:`0`,left:`0`,right:`0`,bottom:`0`,height:``,width:``,alignItems:``,justifyContent:``})}_resetOverlayElementStyles(){B(this._pane.style,{top:``,left:``,bottom:``,right:``,position:``,transform:``})}_setOverlayElementStyles(t,e){let i={},o=this._hasExactPosition(),r=this._hasFlexibleDimensions,s=this._overlayRef.getConfig();if(o){let l=this._viewportRuler.getViewportScrollPosition();B(i,this._getExactOverlayY(e,t,l)),B(i,this._getExactOverlayX(e,t,l))}else i.position=`static`;let a=``,c=this._getOffset(e,`x`),d=this._getOffset(e,`y`);c&&(a+=`translateX(${c}px) `),d&&(a+=`translateY(${d}px)`),i.transform=a.trim(),s.maxHeight&&(o?i.maxHeight=u5(s.maxHeight):r&&(i.maxHeight=``)),s.maxWidth&&(o?i.maxWidth=u5(s.maxWidth):r&&(i.maxWidth=``)),B(this._pane.style,i)}_getExactOverlayY(t,e,i){let o={top:``,bottom:``},r=this._getOverlayPoint(e,this._overlayRect,t);if(this._isPushed&&(r=this._pushOverlayOnScreen(r,this._overlayRect,i)),t.overlayY===`bottom`)o.bottom=`${this._document.documentElement.clientHeight-(r.y+this._overlayRect.height)}px`;else o.top=u5(r.y);return o}_getExactOverlayX(t,e,i){let o={left:``,right:``},r=this._getOverlayPoint(e,this._overlayRect,t);this._isPushed&&(r=this._pushOverlayOnScreen(r,this._overlayRect,i));let s;if(this._isRtl()?s=t.overlayX===`end`?`left`:`right`:s=t.overlayX===`end`?`right`:`left`,s===`right`)o.right=`${this._document.documentElement.clientWidth-(r.x+this._overlayRect.width)}px`;else o.left=u5(r.x);return o}_getScrollVisibility(){let t=this._getOriginRect(),e=this._pane.getBoundingClientRect(),i=this._scrollables.map(o=>o.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:tt(t,i),isOriginOutsideView:Pe(t,i),isOverlayClipped:tt(e,i),isOverlayOutsideView:Pe(e,i)}}_subtractOverflows(t,...e){return e.reduce((i,o)=>i-Math.max(o,0),t)}_getNarrowedViewportRect(){let t=this._document.documentElement.clientWidth,e=this._document.documentElement.clientHeight,i=this._viewportRuler.getViewportScrollPosition();return{top:i.top+this._getViewportMarginTop(),left:i.left+this._getViewportMarginStart(),right:i.left+t-this._getViewportMarginEnd(),bottom:i.top+e-this._getViewportMarginBottom(),width:t-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:e-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()===`rtl`}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(t,e){return e===`x`?t.offsetX==null?this._offsetX:t.offsetX:t.offsetY==null?this._offsetY:t.offsetY}_validatePositions(){}_addPanelClasses(t){this._pane&&ip(t).forEach(e=>{e!==``&&this._appliedPanelClasses.indexOf(e)===-1&&(this._appliedPanelClasses.push(e),this._pane.classList.add(e))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(t=>{this._pane.classList.remove(t)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let t=this._origin;if(t instanceof oe$1)return t.nativeElement.getBoundingClientRect();if(t instanceof Element)return t.getBoundingClientRect();let e=t.width||0,i=t.height||0;return{top:t.y,bottom:t.y+i,left:t.x,right:t.x+e,height:i,width:e}}_getContainerRect(){let t=this._overlayRef.getConfig().usePopover&&this._popoverLocation!==`global`,e=this._overlayContainer.getContainerElement();t&&(e.style.display=`block`);let i=e.getBoundingClientRect();return t&&(e.style.display=``),i}};function B(n,t){for(let e in t)Object.hasOwn(t,e)&&(n[e]=t[e]);return n}function ot(n){if(typeof n!=`number`&&n!=null){let[t,e]=n.split(wt$1);return!e||e===`px`?parseFloat(t):null}return n||null}function rt$1(n){return{top:Math.floor(n.top),right:Math.floor(n.right),bottom:Math.floor(n.bottom),left:Math.floor(n.left),width:Math.floor(n.width),height:Math.floor(n.height)}}function Ct(n,t){return n===t?!0:n.isOriginClipped===t.isOriginClipped&&n.isOriginOutsideView===t.isOriginOutsideView&&n.isOverlayClipped===t.isOverlayClipped&&n.isOverlayOutsideView===t.isOverlayOutsideView}var st=`cdk-global-overlay-wrapper`;function gt(n){return new ue}var ue=class{_overlayRef;_cssPosition=`static`;_topOffset=``;_bottomOffset=``;_alignItems=``;_xPosition=``;_xOffset=``;_width=``;_height=``;_isDisposed=!1;attach(t){let e=t.getConfig();this._overlayRef=t,this._width&&!e.width&&t.updateSize({width:this._width}),this._height&&!e.height&&t.updateSize({height:this._height}),t.hostElement.classList.add(st),this._isDisposed=!1}top(t=``){return this._bottomOffset=``,this._topOffset=t,this._alignItems=`flex-start`,this}left(t=``){return this._xOffset=t,this._xPosition=`left`,this}bottom(t=``){return this._topOffset=``,this._bottomOffset=t,this._alignItems=`flex-end`,this}right(t=``){return this._xOffset=t,this._xPosition=`right`,this}start(t=``){return this._xOffset=t,this._xPosition=`start`,this}end(t=``){return this._xOffset=t,this._xPosition=`end`,this}width(t=``){return this._overlayRef?this._overlayRef.updateSize({width:t}):this._width=t,this}height(t=``){return this._overlayRef?this._overlayRef.updateSize({height:t}):this._height=t,this}centerHorizontally(t=``){return this.left(t),this._xPosition=`center`,this}centerVertically(t=``){return this.top(t),this._alignItems=`center`,this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let t=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement.style,{width:o,height:r,maxWidth:s,maxHeight:a}=this._overlayRef.getConfig(),c=(o===`100%`||o===`100vw`)&&(!s||s===`100%`||s===`100vw`),d=(r===`100%`||r===`100vh`)&&(!a||a===`100%`||a===`100vh`),l=this._xPosition,u=this._xOffset,f=this._overlayRef.getConfig().direction===`rtl`,m=``,_=``,b=``;c?b=`flex-start`:l===`center`?(b=`center`,f?_=u:m=u):f?l===`left`||l===`end`?(b=`flex-end`,m=u):(l===`right`||l===`start`)&&(b=`flex-start`,_=u):l===`left`||l===`start`?(b=`flex-start`,m=u):(l===`right`||l===`end`)&&(b=`flex-end`,_=u),t.position=this._cssPosition,t.marginLeft=c?`0`:m,t.marginTop=d?`0`:this._topOffset,t.marginBottom=this._bottomOffset,t.marginRight=c?`0`:_,e.justifyContent=b,e.alignItems=d?`flex-start`:this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let t=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement,i=e.style;e.classList.remove(st),i.justifyContent=i.alignItems=t.marginTop=t.marginBottom=t.marginLeft=t.marginRight=t.position=``,this._overlayRef=null,this._isDisposed=!0}};var _t$1=(()=>{class n{_injector=m$1(Z$1);global(){return gt()}flexibleConnectedTo(e){return Fe(this._injector,e)}static ɵfac=function(i){return new(i||n)};static ɵprov=F$1({token:n,factory:n.ɵfac})}return n})();var Te=new g(`OVERLAY_DEFAULT_CONFIG`);function ze(n,t){n.get(Yt$1).load(pt$1);let e=n.get(ft$1),i=n.get(k$2),o=n.get(lp),r=n.get(bn$1),s=n.get(qx),a=n.get(Ze$1,null,{optional:!0})||n.get(ut$3).createRenderer(null,null),c=new Z(t),d=n.get(Te,null,{optional:!0})?.usePopover??!0;c.direction=c.direction||s.value,!i.body||!(`showPopover`in i.body)?c.usePopover=!1:c.usePopover=t?.usePopover??d;let l=i.createElement(`div`),u=i.createElement(`div`);l.id=o.getId(`cdk-overlay-`),l.classList.add(`cdk-overlay-pane`),u.appendChild(l),c.usePopover&&(u.setAttribute(`popover`,`manual`),u.classList.add(`cdk-overlay-popover`));let f=c.usePopover?c.positionStrategy?.getPopoverInsertionPoint?.():null;return Be(f)?f.after(u):f?.type===`parent`?f.element.appendChild(u):e.getContainerElement().appendChild(u),new he(new re(l,r,n),u,l,c,n.get(j$1),n.get(dt$1),i,n.get(Uy),n.get(ut$1),t?.disableAnimations??n.get(bu,null,{optional:!0})===`NoopAnimations`,n.get(ve$1),a)}var mt$1=(()=>{class n{scrollStrategies=m$1(ct$1);_positionBuilder=m$1(_t$1);_injector=m$1(Z$1);create(e){return ze(this._injector,e)}position(){return this._positionBuilder}static ɵfac=function(i){return new(i||n)};static ɵprov=F$1({token:n,factory:n.ɵfac})}return n})();var St=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`}];var xt=new g(`cdk-connected-overlay-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=m$1(Z$1);return()=>Ae(n)}});var Ve=(()=>{class n{elementRef=m$1(oe$1);static ɵfac=function(i){return new(i||n)};static ɵdir=G({type:n,selectors:[[``,`cdk-overlay-origin`,``],[``,`overlay-origin`,``],[``,`cdkOverlayOrigin`,``]],exportAs:[`cdkOverlayOrigin`]})}return n})();var vt$1=new g(`cdk-connected-overlay-default-config`);var Ot$1=(()=>{class n{_dir=m$1(qx,{optional:!0});_injector=m$1(Z$1);_overlayRef;_templatePortal;_backdropSubscription=q.EMPTY;_attachSubscription=q.EMPTY;_detachSubscription=q.EMPTY;_positionSubscription=q.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=m$1(xt);_ngZone=m$1(j$1);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(e){this._offsetX=e,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(e){this._offsetY=e,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(e){typeof e!=`string`&&this._assignConfig(e)}backdropClick=new se$1;positionChange=new se$1;attach=new se$1;detach=new se$1;overlayKeydown=new se$1;overlayOutsideClick=new se$1;constructor(){let e=m$1(Jr),i=m$1(ro$1),o=m$1(vt$1,{optional:!0}),r=m$1(Te,{optional:!0});this.usePopover=r?.usePopover===!1?null:`global`,this._templatePortal=new j(e,i),this.scrollStrategy=this._scrollStrategyFactory(),o&&this._assignConfig(o)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:`ltr`}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(e){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),e.origin&&this.open&&this._position.apply()),e.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=St);let e=this._overlayRef=ze(this._injector,this._buildConfig());this._attachSubscription=e.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=e.detachments().subscribe(()=>this.detach.emit()),e.keydownEvents().subscribe(i=>{this.overlayKeydown.next(i),i.keyCode===27&&!this.disableClose&&!M_(i)&&(i.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(i=>{let o=this._getOriginElement(),r=ht$3(i);(!o||o!==r&&!o.contains(r))&&this.overlayOutsideClick.next(i)})}_buildConfig(){let e=this._position=this.positionStrategy||this._createPositionStrategy(),i=new Z({direction:this._dir||`ltr`,positionStrategy:e,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(i.height=this.height),(this.minWidth||this.minWidth===0)&&(i.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(i.minHeight=this.minHeight),this.backdropClass&&(i.backdropClass=this.backdropClass),this.panelClass&&(i.panelClass=this.panelClass),i}_updatePositionStrategy(e){let i=this.positions.map(o=>({originX:o.originX,originY:o.originY,overlayX:o.overlayX,overlayY:o.overlayY,offsetX:o.offsetX||this.offsetX,offsetY:o.offsetY||this.offsetY,panelClass:o.panelClass||void 0}));return e.setOrigin(this._getOrigin()).withPositions(i).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?`global`:this.usePopover)}_createPositionStrategy(){let e=Fe(this._injector,this._getOrigin());return this._updatePositionStrategy(e),e}_getOrigin(){return this.origin instanceof Ve?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof Ve?this.origin.elementRef.nativeElement:this.origin instanceof oe$1?this.origin.nativeElement:typeof Element<`u`&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let e=this._overlayRef;e.getConfig().hasBackdrop=this.hasBackdrop,e.updateSize({width:this._getWidth()}),e.hasAttached()||e.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=e.backdropClick().subscribe(i=>this.backdropClick.emit(i)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(BD(()=>this.positionChange.observers.length>0)).subscribe(i=>{this._ngZone.run(()=>this.positionChange.emit(i)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(e){this.origin=e.origin??this.origin,this.positions=e.positions??this.positions,this.positionStrategy=e.positionStrategy??this.positionStrategy,this.offsetX=e.offsetX??this.offsetX,this.offsetY=e.offsetY??this.offsetY,this.width=e.width??this.width,this.height=e.height??this.height,this.minWidth=e.minWidth??this.minWidth,this.minHeight=e.minHeight??this.minHeight,this.backdropClass=e.backdropClass??this.backdropClass,this.panelClass=e.panelClass??this.panelClass,this.viewportMargin=e.viewportMargin??this.viewportMargin,this.scrollStrategy=e.scrollStrategy??this.scrollStrategy,this.disableClose=e.disableClose??this.disableClose,this.transformOriginSelector=e.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=e.hasBackdrop??this.hasBackdrop,this.lockPosition=e.lockPosition??this.lockPosition,this.flexibleDimensions=e.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=e.growAfterOpen??this.growAfterOpen,this.push=e.push??this.push,this.disposeOnNavigation=e.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=e.usePopover??this.usePopover,this.matchWidth=e.matchWidth??this.matchWidth}static ɵfac=function(i){return new(i||n)};static ɵdir=G({type:n,selectors:[[``,`cdk-connected-overlay`,``],[``,`connected-overlay`,``],[``,`cdkConnectedOverlay`,``]],inputs:{origin:[0,`cdkConnectedOverlayOrigin`,`origin`],positions:[0,`cdkConnectedOverlayPositions`,`positions`],positionStrategy:[0,`cdkConnectedOverlayPositionStrategy`,`positionStrategy`],offsetX:[0,`cdkConnectedOverlayOffsetX`,`offsetX`],offsetY:[0,`cdkConnectedOverlayOffsetY`,`offsetY`],width:[0,`cdkConnectedOverlayWidth`,`width`],height:[0,`cdkConnectedOverlayHeight`,`height`],minWidth:[0,`cdkConnectedOverlayMinWidth`,`minWidth`],minHeight:[0,`cdkConnectedOverlayMinHeight`,`minHeight`],backdropClass:[0,`cdkConnectedOverlayBackdropClass`,`backdropClass`],panelClass:[0,`cdkConnectedOverlayPanelClass`,`panelClass`],viewportMargin:[0,`cdkConnectedOverlayViewportMargin`,`viewportMargin`],scrollStrategy:[0,`cdkConnectedOverlayScrollStrategy`,`scrollStrategy`],open:[0,`cdkConnectedOverlayOpen`,`open`],disableClose:[0,`cdkConnectedOverlayDisableClose`,`disableClose`],transformOriginSelector:[0,`cdkConnectedOverlayTransformOriginOn`,`transformOriginSelector`],hasBackdrop:[2,`cdkConnectedOverlayHasBackdrop`,`hasBackdrop`,Re$2],lockPosition:[2,`cdkConnectedOverlayLockPosition`,`lockPosition`,Re$2],flexibleDimensions:[2,`cdkConnectedOverlayFlexibleDimensions`,`flexibleDimensions`,Re$2],growAfterOpen:[2,`cdkConnectedOverlayGrowAfterOpen`,`growAfterOpen`,Re$2],push:[2,`cdkConnectedOverlayPush`,`push`,Re$2],disposeOnNavigation:[2,`cdkConnectedOverlayDisposeOnNavigation`,`disposeOnNavigation`,e=>e===`url-change`||e===`pop-state`?e:Re$2(e)],usePopover:[0,`cdkConnectedOverlayUsePopover`,`usePopover`],matchWidth:[2,`cdkConnectedOverlayMatchWidth`,`matchWidth`,Re$2],_config:[0,`cdkConnectedOverlay`,`_config`]},outputs:{backdropClick:`backdropClick`,positionChange:`positionChange`,attach:`attach`,detach:`detach`,overlayKeydown:`overlayKeydown`,overlayOutsideClick:`overlayOutsideClick`},exportAs:[`cdkConnectedOverlay`],features:[Ut$1]})}return n})();var Rt=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=he$2({type:n});static ɵinj=le$2({providers:[mt$1],imports:[vo$1,Je,Oe,Oe]})}return n})();var On=(()=>{class n{_animationsDisabled=yo$1();state=`unchecked`;disabled=!1;appearance=`full`;static ɵfac=function(i){return new(i||n)};static ɵcmp=Le({type:n,selectors:[[`mat-pseudo-checkbox`]],hostAttrs:[1,`mat-pseudo-checkbox`],hostVars:12,hostBindings:function(i,o){i&2&&je$1(`mat-pseudo-checkbox-indeterminate`,o.state===`indeterminate`)(`mat-pseudo-checkbox-checked`,o.state===`checked`)(`mat-pseudo-checkbox-disabled`,o.disabled)(`mat-pseudo-checkbox-minimal`,o.appearance===`minimal`)(`mat-pseudo-checkbox-full`,o.appearance===`full`)(`_mat-animation-noopable`,o._animationsDisabled)},inputs:{state:`state`,disabled:`disabled`,appearance:`appearance`},decls:0,vars:0,template:function(i,o){},styles:[`.mat-pseudo-checkbox {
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
`],encapsulation:2})}return n})();var Dn=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=he$2({type:n});static ɵinj=le$2({imports:[vo$1]})}return n})();var at=20;var rt=new g(`mat-tooltip-scroll-strategy`,{providedIn:`root`,factory:()=>{let s=m$1(Z$1);return()=>Ae(s,{scrollThrottle:at})}});var lt$1=new g(`mat-tooltip-default-options`,{providedIn:`root`,factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var et=`tooltip-panel`;var ht={passive:!0};var dt=8;var pt=8;var mt=24;var ct=200;var _t=(()=>{class s{_elementRef=m$1(oe$1);_ngZone=m$1(j$1);_platform=m$1(Me$2);_ariaDescriber=m$1(HW);_focusMonitor=m$1(op);_dir=m$1(qx);_injector=m$1(Z$1);_viewContainerRef=m$1(ro$1);_mediaMatcher=m$1(xc);_document=m$1(k$2);_renderer=m$1(Ze$1);_animationsDisabled=yo$1();_defaultOptions=m$1(lt$1,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position=`below`;_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=it$1;_viewportMargin=8;_currentPosition;_cssClassPrefix=`mat-mdc`;_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(t){t!==this._position&&(this._position=t,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(t){this._positionAtOrigin=f5(t),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(t){let e=f5(t);this._disabled!==e&&(this._disabled=e,e?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(t){this._showDelay=np(t)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(t){this._hideDelay=np(t),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures=`auto`;get message(){return this._message}set message(t){let e=this._message;this._message=t!=null?String(t).trim():``,!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(e)}_message=``;get tooltipClass(){return this._tooltipClass}set tooltipClass(t){this._tooltipClass=t,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new V$1;_isDestroyed=!1;constructor(){let t=this._defaultOptions;t&&(this._showDelay=t.showDelay,this._hideDelay=t.hideDelay,t.position&&(this.position=t.position),t.positionAtOrigin&&(this.positionAtOrigin=t.positionAtOrigin),t.touchGestures&&(this.touchGestures=t.touchGestures),t.tooltipClass&&(this.tooltipClass=t.tooltipClass)),this._viewportMargin=dt}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(ko$1(this._destroyed)).subscribe(t=>{t?t===`keyboard`&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let t=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(e=>e()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(t,this.message,`tooltip`),this._focusMonitor.stopMonitoring(t)}show(t=this.showDelay,e){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let i=this._createOverlay(e);this._detach(),this._portal=this._portal||new Re(this._tooltipComponent,this._viewContainerRef);let o=this._tooltipInstance=i.attach(this._portal).instance;o._triggerElement=this._elementRef.nativeElement,o._mouseLeaveHideDelay=this._hideDelay,o.afterHidden().pipe(ko$1(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),o.show(t)}hide(t=this.hideDelay){let e=this._tooltipInstance;e&&(e.isVisible()?e.hide(t):(e._cancelPendingAnimations(),this._detach()))}toggle(t){this._isTooltipVisible()?this.hide():this.show(void 0,t)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(t){if(this._overlayRef){let n=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!t)&&n._origin instanceof oe$1)return this._overlayRef;this._detach()}let e=this._injector.get(H).getAncestorScrollContainers(this._elementRef),i=`${this._cssClassPrefix}-${et}`,o=Fe(this._injector,this.positionAtOrigin?t||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(e).withPopoverLocation(`global`);return o.positionChanges.pipe(ko$1(this._destroyed)).subscribe(n=>{this._updateCurrentPositionClass(n.connectionPair),this._tooltipInstance&&n.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=ze(this._injector,{direction:this._dir,positionStrategy:o,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,i]:i,scrollStrategy:this._injector.get(rt)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(ko$1(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(ko$1(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(ko$1(this._destroyed)).subscribe(n=>{n.preventDefault(),n.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(ko$1(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(t){let e=t.getConfig().positionStrategy,i=this._getOrigin(),o=this._getOverlayPosition();e.withPositions([this._addOffset(_(_({},i.main),o.main)),this._addOffset(_(_({},i.fallback),o.fallback))])}_addOffset(t){let e=pt,i=!this._dir||this._dir.value==`ltr`;return t.originY===`top`?t.offsetY=-e:t.originY===`bottom`?t.offsetY=e:t.originX===`start`?t.offsetX=i?-e:e:t.originX===`end`&&(t.offsetX=i?e:-e),t}_getOrigin(){let t=!this._dir||this._dir.value==`ltr`,e=this.position,i;e==`above`||e==`below`?i={originX:`center`,originY:e==`above`?`top`:`bottom`}:e==`before`||e==`left`&&t||e==`right`&&!t?i={originX:`start`,originY:`center`}:(e==`after`||e==`right`&&t||e==`left`&&!t)&&(i={originX:`end`,originY:`center`});let{x:o,y:n}=this._invertPosition(i.originX,i.originY);return{main:i,fallback:{originX:o,originY:n}}}_getOverlayPosition(){let t=!this._dir||this._dir.value==`ltr`,e=this.position,i;e==`above`?i={overlayX:`center`,overlayY:`bottom`}:e==`below`?i={overlayX:`center`,overlayY:`top`}:e==`before`||e==`left`&&t||e==`right`&&!t?i={overlayX:`end`,overlayY:`center`}:(e==`after`||e==`right`&&t||e==`left`&&!t)&&(i={overlayX:`start`,overlayY:`center`});let{x:o,y:n}=this._invertPosition(i.overlayX,i.overlayY);return{main:i,fallback:{overlayX:o,overlayY:n}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),La(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(t){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=t instanceof Set?Array.from(t):t,this._tooltipInstance._markForCheck())}_invertPosition(t,e){return this.position===`above`||this.position===`below`?e===`top`?e=`bottom`:e===`bottom`&&(e=`top`):t===`end`?t=`start`:t===`start`&&(t=`end`),{x:t,y:e}}_updateCurrentPositionClass(t){let{overlayY:e,originX:i,originY:o}=t,n;if(e===`center`?this._dir&&this._dir.value===`rtl`?n=i===`end`?`left`:`right`:n=i===`start`?`left`:`right`:n=e===`bottom`&&o===`top`?`above`:`below`,n!==this._currentPosition){let l=this._overlayRef;if(l){let b=`${this._cssClassPrefix}-${et}-`;l.removePanelClass(b+this._currentPosition),l.addPanelClass(b+n)}this._currentPosition=n}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!==`off`&&(this._disableNativeGesturesIfNecessary(),this._addListener(`touchstart`,t=>{let e=t.targetTouches?.[0],i=e?{x:e.clientX,y:e.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let o=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,i)},this._defaultOptions?.touchLongPressShowDelay??o)})):this._addListener(`mouseenter`,t=>{this._setupPointerExitEventsIfNeeded();let e;t.x!==void 0&&t.y!==void 0&&(e=t),this.show(void 0,e)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener(`mouseleave`,t=>{let e=t.relatedTarget;(!e||!this._overlayRef?.overlayElement.contains(e))&&this.hide()}),this._addListener(`wheel`,t=>{if(this._isTooltipVisible()){let e=this._document.elementFromPoint(t.clientX,t.clientY),i=this._elementRef.nativeElement;e!==i&&!i.contains(e)&&this.hide()}});else if(this.touchGestures!==`off`){this._disableNativeGesturesIfNecessary();let t=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener(`touchend`,t),this._addListener(`touchcancel`,t)}}}_addListener(t,e){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,t,e,ht))}_isTouchPlatform(){let t=this._defaultOptions?.detectHoverCapability;return typeof t==`function`?!t():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!t&&this._mediaMatcher.matchMedia(`(any-hover: none)`).matches:!1}_disableNativeGesturesIfNecessary(){let t=this.touchGestures;if(t!==`off`){let e=this._elementRef.nativeElement,i=e.style;(t===`on`||e.nodeName!==`INPUT`&&e.nodeName!==`TEXTAREA`)&&(i.userSelect=i.msUserSelect=i.webkitUserSelect=i.MozUserSelect=`none`),(t===`on`||!e.draggable)&&(i.webkitUserDrag=`none`),i.touchAction=`none`,i.webkitTapHighlightColor=`transparent`}}_syncAriaDescription(t){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,t,`tooltip`),this._isDestroyed||La({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,`tooltip`)}},{injector:this._injector}))}_overlayEventPredicate=t=>t.type===`keydown`?this._isTooltipVisible()&&t.keyCode===27&&!M_(t):!0;static ɵfac=function(e){return new(e||s)};static ɵdir=G({type:s,selectors:[[``,`matTooltip`,``]],hostAttrs:[1,`mat-mdc-tooltip-trigger`],hostVars:2,hostBindings:function(e,i){e&2&&je$1(`mat-mdc-tooltip-disabled`,i.disabled)},inputs:{position:[0,`matTooltipPosition`,`position`],positionAtOrigin:[0,`matTooltipPositionAtOrigin`,`positionAtOrigin`],disabled:[0,`matTooltipDisabled`,`disabled`],showDelay:[0,`matTooltipShowDelay`,`showDelay`],hideDelay:[0,`matTooltipHideDelay`,`hideDelay`],touchGestures:[0,`matTooltipTouchGestures`,`touchGestures`],message:[0,`matTooltip`,`message`],tooltipClass:[0,`matTooltipClass`,`tooltipClass`]},exportAs:[`matTooltip`]})}return s})();var it$1=(()=>{class s{_changeDetectorRef=m$1(so$1);_elementRef=m$1(oe$1);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=yo$1();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new V$1;_showAnimation=`mat-mdc-tooltip-show`;_hideAnimation=`mat-mdc-tooltip-hide`;show(t){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},t)}hide(t){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},t)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:t}){(!t||!this._triggerElement.contains(t))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let t=this._elementRef.nativeElement.getBoundingClientRect();return t.height>mt&&t.width>=ct}_handleAnimationEnd({animationName:t}){(t===this._showAnimation||t===this._hideAnimation)&&this._finalizeAnimation(t===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(t){t?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(t){let e=this._tooltip.nativeElement,i=this._showAnimation,o=this._hideAnimation;if(e.classList.remove(t?o:i),e.classList.add(t?i:o),this._isVisible!==t&&(this._isVisible=t,this._changeDetectorRef.markForCheck()),t&&!this._animationsDisabled&&typeof getComputedStyle==`function`){let n=getComputedStyle(e);(n.getPropertyValue(`animation-duration`)===`0s`||n.getPropertyValue(`animation-name`)===`none`)&&(this._animationsDisabled=!0)}t&&this._onShow(),this._animationsDisabled&&(e.classList.add(`_mat-animation-noopable`),this._finalizeAnimation(t))}static ɵfac=function(e){return new(e||s)};static ɵcmp=(function(){let t=[`tooltip`];return Le({type:s,selectors:[[`mat-tooltip-component`]],viewQuery:function(i,o){if(i&1&&ay(t,7),i&2){let n;zS(n=GS())&&(o._tooltip=n.first)}},hostAttrs:[`aria-hidden`,`true`],hostBindings:function(i,o){i&1&&io$1(`mouseleave`,function(l){return o._handleMouseLeave(l)})},decls:4,vars:5,consts:[[`tooltip`,``],[1,`mdc-tooltip`,`mat-mdc-tooltip`,3,`animationend`],[1,`mat-mdc-tooltip-surface`,`mdc-tooltip__surface`]],template:function(i,o){i&1&&(yn$1(0,`div`,1,0),iy(`animationend`,function(l){return o._handleAnimationEnd(l)}),yn$1(2,`div`,2),mM(3),vn$1()()),i&2&&(wi$1(o.tooltipClass),je$1(`mdc-tooltip--multiline`,o._isMultiline),bi$1(3),yy(o.message))},styles:[`.mat-mdc-tooltip {
  position: relative;
  transform: scale(0);
  display: inline-flex;
}
.mat-mdc-tooltip::before {
  content: "";
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  position: absolute;
}
.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {
  top: -8px;
}
.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {
  bottom: -8px;
}
.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {
  left: -8px;
}
.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {
  right: -8px;
}
.mat-mdc-tooltip._mat-animation-noopable {
  animation: none;
  transform: scale(1);
}

.mat-mdc-tooltip-surface {
  word-break: normal;
  overflow-wrap: anywhere;
  padding: 4px 8px;
  min-width: 40px;
  max-width: 200px;
  min-height: 24px;
  max-height: 40vh;
  box-sizing: border-box;
  overflow: hidden;
  text-align: center;
  will-change: transform, opacity;
  background-color: var(--%NS%mat-tooltip-container-color, var(--%NS%mat-sys-inverse-surface));
  color: var(--%NS%mat-tooltip-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-tooltip-container-shape, var(--%NS%mat-sys-corner-extra-small));
  font-family: var(--%NS%mat-tooltip-supporting-text-font, var(--%NS%mat-sys-body-small-font));
  font-size: var(--%NS%mat-tooltip-supporting-text-size, var(--%NS%mat-sys-body-small-size));
  font-weight: var(--%NS%mat-tooltip-supporting-text-weight, var(--%NS%mat-sys-body-small-weight));
  line-height: var(--%NS%mat-tooltip-supporting-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  letter-spacing: var(--%NS%mat-tooltip-supporting-text-tracking, var(--%NS%mat-sys-body-small-tracking));
}
.mat-mdc-tooltip-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: left;
}
[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: right;
}

.mat-mdc-tooltip-panel {
  line-height: normal;
}
.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {
  pointer-events: none;
}

@keyframes mat-mdc-tooltip-show {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes mat-mdc-tooltip-hide {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}
.mat-mdc-tooltip-show {
  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}

.mat-mdc-tooltip-hide {
  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
`],encapsulation:2})})()}return s})();var Vt=(()=>{class s{static ɵfac=function(e){return new(e||s)};static ɵmod=he$2({type:s});static ɵinj=le$2({imports:[Rx,Rt,vo$1,xe]})}return s})();var ut=i=>{let m=m$1(oi),t=m$1(fe),e=i.routeConfig?.path===`change-password`;return B$1(m.validationStatus).pipe(He$1(n=>n!==`validating`),nt$1(1),U$2(n=>n===`unavailable`?!1:n!==`authenticated`?t.createUrlTree([`/login`]):m.passwordChangeRequired()&&!e?t.createUrlTree([`/change-password`]):!m.passwordChangeRequired()&&e?t.createUrlTree([`/integrations`]):!0))};var Mt=()=>{let i=m$1(oi),m=m$1(fe);return B$1(i.validationStatus).pipe(He$1(t=>t!==`validating`),nt$1(1),U$2(t=>t===`unavailable`?!1:t!==`authenticated`?m.createUrlTree([`/login`]):i.passwordChangeRequired()?m.createUrlTree([`/change-password`]):i.isAdmin()?!0:m.createUrlTree([`/integrations`])))};var Si=[{path:`login`,loadComponent:()=>import(`./chunk-D7ujFlwE.js`).then(i=>i.LoginComponent)},{path:`change-password`,loadComponent:()=>import(`./chunk-BLQen6ey.js`).then(i=>i.ChangePasswordComponent),canActivate:[ut]},{path:`integrations`,loadComponent:()=>import(`./chunk-DZjQvatC.js`).then(i=>i.IntegrationsComponent),canActivate:[ut]},{path:`integrations/:integrationId/endpoints`,loadComponent:()=>import(`./chunk-3sWZfowY.js`).then(i=>i.EndpointsComponent),canActivate:[ut]},{path:`executions`,loadComponent:()=>import(`./chunk-DxnDl9jk.js`).then(i=>i.ExecutionsComponent),canActivate:[Mt]},{path:`users`,loadComponent:()=>import(`./chunk-BJH4lsDj.js`).then(i=>i.UsersComponent),canActivate:[Mt]},{path:``,pathMatch:`full`,redirectTo:`integrations`},{path:`**`,redirectTo:`integrations`}];var Ni={providers:[SE(),xM(),_T(DT([X$1])),Ho(Si,Yo(),Vo({scrollPositionRestoration:`top`}))]};var Ci=`ihub_theme`;var it=class i{dark=Ee$2(localStorage.getItem(Ci)===`dark`);constructor(){Gr(()=>{let m=this.dark();document.documentElement.classList.toggle(`ihub-dark-theme`,m),localStorage.setItem(Ci,m?`dark`:`light`)})}toggle(){this.dark.update(m=>!m)}static ɵfac=function(t){return new(t||i)};static ɵprov=O$1({token:i,factory:i.ɵfac,providedIn:`root`})};var Mi=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=he$2({type:i});static ɵinj=le$2({imports:[vo$1]})}return i})();var Pi=new g(`ListOption`);var Lt=(()=>{class i{_elementRef=m$1(oe$1);static ɵfac=function(e){return new(e||i)};static ɵdir=G({type:i,selectors:[[``,`matListItemTitle`,``]],hostAttrs:[1,`mat-mdc-list-item-title`,`mdc-list-item__primary-text`]})}return i})();var Ri=(()=>{class i{_elementRef=m$1(oe$1);static ɵfac=function(e){return new(e||i)};static ɵdir=G({type:i,selectors:[[``,`matListItemLine`,``]],hostAttrs:[1,`mat-mdc-list-item-line`,`mdc-list-item__secondary-text`]})}return i})();var Bi=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=G({type:i,selectors:[[``,`matListItemMeta`,``]],hostAttrs:[1,`mat-mdc-list-item-meta`,`mdc-list-item__end`]})}return i})();var zi=(()=>{class i{_listOption=m$1(Pi,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()===`after`}static ɵfac=function(e){return new(e||i)};static ɵdir=G({type:i,hostVars:4,hostBindings:function(e,n){e&2&&je$1(`mdc-list-item__start`,n._isAlignedAtStart())(`mdc-list-item__end`,!n._isAlignedAtStart())}})}return i})();var Fi=(()=>{class i extends zi{static ɵfac=(()=>{let t;return function(n){return(t||(t=gn$1(i)))(n||i)}})();static ɵdir=G({type:i,selectors:[[``,`matListItemAvatar`,``]],hostAttrs:[1,`mat-mdc-list-item-avatar`],features:[ce$2]})}return i})();var Dt=(()=>{class i extends zi{static ɵfac=(()=>{let t;return function(n){return(t||(t=gn$1(i)))(n||i)}})();static ɵdir=G({type:i,selectors:[[``,`matListItemIcon`,``]],hostAttrs:[1,`mat-mdc-list-item-icon`],features:[ce$2]})}return i})();var ji=new g(`MAT_LIST_CONFIG`);var It=(()=>{class i{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=f5(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(f5(t))}_disabled=Ee$2(!1);_defaultOptions=m$1(ji,{optional:!0});static ɵfac=function(e){return new(e||i)};static ɵdir=G({type:i,hostVars:1,hostBindings:function(e,n){e&2&&wt$3(`aria-disabled`,n.disabled)},inputs:{disableRipple:`disableRipple`,disabled:`disabled`}})}return i})();var Vi=(()=>{class i{_elementRef=m$1(oe$1);_ngZone=m$1(j$1);_listBase=m$1(It,{optional:!0});_platform=m$1(Me$2);_hostElement;_isButtonElement;_noopAnimations=yo$1();_avatars;_icons;set lines(t){this._explicitLines=np(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=f5(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(f5(t))}_disabled=Ee$2(!1);_subscriptions=new q;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){m$1(Yt$1).load(B_);let t=m$1(mp,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()===`button`,this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute(`type`)&&this._hostElement.setAttribute(`type`,`button`)}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add(`mat-mdc-list-item-interactive`),this._rippleRenderer=new Qi$1(this,this._ngZone,this._hostElement,this._platform,m$1(Z$1)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(AD(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let e=this._explicitLines??this._inferLinesFromContent(),n=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle(`mat-mdc-list-item-single-line`,e<=1),this._hostElement.classList.toggle(`mdc-list-item--with-one-line`,e<=1),this._hostElement.classList.toggle(`mdc-list-item--with-two-lines`,e===2),this._hostElement.classList.toggle(`mdc-list-item--with-three-lines`,e===3),this._hasUnscopedTextContent){let r=this._titles.length===0&&e===1;n.classList.toggle(`mdc-list-item__primary-text`,r),n.classList.toggle(`mdc-list-item__secondary-text`,!r)}else n.classList.remove(`mdc-list-item__primary-text`),n.classList.remove(`mdc-list-item__secondary-text`)}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static ɵfac=function(e){return new(e||i)};static ɵdir=G({type:i,contentQueries:function(e,n,r){if(e&1&&sy(r,Fi,4)(r,Dt,4),e&2){let s;zS(s=GS())&&(n._avatars=s),zS(s=GS())&&(n._icons=s)}},hostVars:4,hostBindings:function(e,n){e&2&&(wt$3(`aria-disabled`,n.disabled)(`disabled`,n._isButtonElement&&n.disabled||null),je$1(`mdc-list-item--disabled`,n.disabled))},inputs:{lines:`lines`,disableRipple:`disableRipple`,disabled:`disabled`}})}return i})();var Ii=(()=>{class i extends Vi{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=f5(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName===`A`&&this._activated?`page`:null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static ɵfac=(()=>{let t;return function(n){return(t||(t=gn$1(i)))(n||i)}})();static ɵcmp=(function(){let t=[`unscopedContent`],e=[`text`],n=[[[``,`matListItemAvatar`,``],[``,`matListItemIcon`,``]],[[``,`matListItemTitle`,``]],[[``,`matListItemLine`,``]],`*`,[[``,`matListItemMeta`,``]],[[`mat-divider`]]];return Le({type:i,selectors:[[`mat-list-item`],[`a`,`mat-list-item`,``],[`button`,`mat-list-item`,``]],contentQueries:function(c,l,g){if(c&1&&sy(g,Ri,5)(g,Lt,5)(g,Bi,5),c&2){let _;zS(_=GS())&&(l._lines=_),zS(_=GS())&&(l._titles=_),zS(_=GS())&&(l._meta=_)}},viewQuery:function(c,l){if(c&1&&ay(t,5)(e,5),c&2){let g;zS(g=GS())&&(l._unscopedContent=g.first),zS(g=GS())&&(l._itemText=g.first)}},hostAttrs:[1,`mat-mdc-list-item`,`mdc-list-item`],hostVars:13,hostBindings:function(c,l){c&2&&(wt$3(`aria-current`,l._getAriaCurrent()),je$1(`mdc-list-item--activated`,l.activated)(`mdc-list-item--with-leading-avatar`,l._avatars.length!==0)(`mdc-list-item--with-leading-icon`,l._icons.length!==0)(`mdc-list-item--with-trailing-meta`,l._meta.length!==0)(`mat-mdc-list-item-both-leading-and-trailing`,l._hasBothLeadingAndTrailing())(`_mat-animation-noopable`,l._noopAnimations))},inputs:{activated:`activated`},exportAs:[`matListItem`],features:[ce$2],ngContentSelectors:[`[matListItemAvatar],[matListItemIcon]`,`[matListItemTitle]`,`[matListItemLine]`,`*`,`[matListItemMeta]`,`mat-divider`],decls:10,vars:0,consts:[[`unscopedContent`,``],[1,`mdc-list-item__content`],[1,`mat-mdc-list-item-unscoped-content`,3,`cdkObserveContent`],[1,`mat-focus-indicator`]],template:function(c,l){c&1&&(pr$1(n),pt$3(0),xa(1,`span`,1),pt$3(2,1),pt$3(3,2),xa(4,`span`,2,0),io$1(`cdkObserveContent`,function(){return l._updateItemLines(!0)}),pt$3(6,3),tf()(),pt$3(7,4),pt$3(8,5),ey(9,`div`,3))},dependencies:[z3],encapsulation:2})})()}return i})();var Li=(()=>{class i extends It{_isNonInteractive=!1;static ɵfac=(()=>{let t;return function(n){return(t||(t=gn$1(i)))(n||i)}})();static ɵcmp=(function(){return Le({type:i,selectors:[[`mat-nav-list`]],hostAttrs:[`role`,`navigation`,1,`mat-mdc-nav-list`,`mat-mdc-list-base`,`mdc-list`],exportAs:[`matNavList`],features:[Ye$1([{provide:It,useExisting:i}]),ce$2],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,r){n&1&&(pr$1(),pt$3(0))},styles:[`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--%NS%mat-list-list-item-container-color, transparent);
  border-radius: var(--%NS%mat-list-list-item-container-shape, var(--%NS%mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--%NS%mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--%NS%mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--%NS%mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--%NS%mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--%NS%selected::before, .mdc-list-item.mdc-list-item--%NS%selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--%NS%with-leading-icon:hover .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  height: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--%NS%mat-list-list-item-trailing-supporting-text-font, var(--%NS%mat-sys-label-small-font));
  line-height: var(--%NS%mat-list-list-item-trailing-supporting-text-line-height, var(--%NS%mat-sys-label-small-line-height));
  font-size: var(--%NS%mat-list-list-item-trailing-supporting-text-size, var(--%NS%mat-sys-label-small-size));
  font-weight: var(--%NS%mat-list-list-item-trailing-supporting-text-weight, var(--%NS%mat-sys-label-small-weight));
  letter-spacing: var(--%NS%mat-list-list-item-trailing-supporting-text-tracking, var(--%NS%mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--%NS%with-trailing-icon:hover .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-selected-trailing-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--%NS%mat-list-list-item-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-list-list-item-label-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-list-list-item-label-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-list-list-item-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-list-list-item-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-list-list-item-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--%NS%mat-list-list-item-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-list-list-item-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-list-list-item-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-list-list-item-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-list-list-item-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-list-list-item-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-disabled-leading-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--%NS%mat-list-list-item-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--%NS%disabled::before {
  background-color: var(--%NS%mat-list-list-item-disabled-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--%NS%mat-list-list-item-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--%NS%mat-list-list-item-leading-avatar-shape, var(--%NS%mat-sys-corner-full));
  background-color: var(--%NS%mat-list-list-item-leading-avatar-color, var(--%NS%mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--%NS%activated::after {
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
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--%NS%mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--%NS%mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--%NS%mat-list-active-indicator-color, var(--%NS%mat-sys-secondary-container));
}
`],encapsulation:2})})()}return i})();var Di=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=he$2({type:i});static ɵinj=le$2({imports:[y_,$_,Dn,vo$1,Mi]})}return i})();var Gi=new g(`MAT_DRAWER_DEFAULT_AUTOSIZE`,{providedIn:`root`,factory:()=>!1});var Tt=new g(`MAT_DRAWER_CONTAINER`);var lt=(()=>{class i extends bt{_platform=m$1(Me$2);_changeDetectorRef=m$1(so$1);_element=m$1(oe$1);_ngZone=m$1(j$1);_isInert=!1;_container=m$1(Et);ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>this._changeDetectorRef.markForCheck())}_drawerToggled(t){t.opened?this._ngZone.runOutsideAngular(()=>{t._animationEnd.pipe(OD(50),nt$1(1)).subscribe(()=>this._updateInert())}):this._updateInert()}_drawerModeChanged(){this._updateInert()}_updateInert(){let t=this._container._isShowingBackdrop();if(t!==this._isInert){let e=this._element.nativeElement;this._isInert=t,t?e.setAttribute(`inert`,`true`):e.removeAttribute(`inert`)}}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:t,end:e}=this._container;return t!=null&&t.mode!==`over`&&t.opened||e!=null&&e.mode!==`over`&&e.opened}static ɵfac=(()=>{let t;return function(n){return(t||(t=gn$1(i)))(n||i)}})();static ɵcmp=(function(){return Le({type:i,selectors:[[`mat-drawer-content`]],hostAttrs:[1,`mat-drawer-content`],hostVars:6,hostBindings:function(n,r){n&2&&(fy(`margin-left`,r._container._contentMargins.left,`px`)(`margin-right`,r._container._contentMargins.right,`px`),je$1(`mat-drawer-content-hidden`,r._shouldBeHidden()))},features:[Ye$1([{provide:bt,useExisting:i}]),ce$2],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,r){n&1&&(pr$1(),pt$3(0))},encapsulation:2})})()}return i})();var At=(()=>{class i{_elementRef=m$1(oe$1);_focusTrapFactory=m$1(Tx);_focusMonitor=m$1(op);_platform=m$1(Me$2);_ngZone=m$1(j$1);_renderer=m$1(Ze$1);_interactivityChecker=m$1(E_);_doc=m$1(k$2);_isAnimating=!1;_container=m$1(Tt,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(t){t=t===`end`?`end`:`start`,t!==this._position&&(this._isAttached&&this._updatePositionInParent(t),this._position=t,this.onPositionChanged.emit())}_position=`start`;get mode(){return this._mode}set mode(t){this._mode=t,this._updateFocusTrapState(),this._modeChanged.next(),this._getContent()?._drawerModeChanged()}_mode=`over`;get disableClose(){return this._disableClose}set disableClose(t){this._disableClose=f5(t)}_disableClose=!1;get autoFocus(){return this._autoFocus??(this.mode===`side`?`dialog`:`first-tabbable`)}set autoFocus(t){(t===`true`||t===`false`||t==null)&&(t=f5(t)),this._autoFocus=t}_autoFocus;get opened(){return this._opened()}set opened(t){this.toggle(f5(t))}_opened=Ee$2(!1);_openedVia=null;_animationStarted=new V$1;_animationEnd=new V$1;openedChange=new se$1(!0);_openedStream=this.openedChange.pipe(He$1(t=>t),U$2(()=>{}));openedStart=this._animationStarted.pipe(He$1(()=>this.opened),rl(void 0));_closedStream=this.openedChange.pipe(He$1(t=>!t),U$2(()=>{}));closedStart=this._animationStarted.pipe(He$1(()=>!this.opened),rl(void 0));_destroyed=new V$1;onPositionChanged=new se$1;_content;_modeChanged=new V$1;_injector=m$1(Z$1);_changeDetectorRef=m$1(so$1);constructor(){this.openedChange.pipe(ko$1(this._destroyed)).subscribe(t=>{t?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||`program`)}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let t=this._renderer,e=this._elementRef.nativeElement;return[t.listen(e,`keydown`,n=>{n.keyCode===27&&!this.disableClose&&!M_(n)&&this._ngZone.run(()=>{this.close(),n.stopPropagation(),n.preventDefault()})}),t.listen(e,`transitionend`,this._handleTransitionEvent),t.listen(e,`transitioncancel`,this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_focusByCssSelector(t,e){let n=this._elementRef.nativeElement.querySelector(t);n&&(this._interactivityChecker.isFocusable(n)||(n.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let r=()=>{s(),c(),n.removeAttribute(`tabindex`)},s=this._renderer.listen(n,`blur`,r),c=this._renderer.listen(n,`mousedown`,r)})),n.focus(e))}_takeFocus(){if(!this._focusTrap)return;let t=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case`dialog`:return;case!0:case`first-tabbable`:La(()=>{let e=this._isAnimating?{preventScroll:!0}:void 0;!this._focusTrap.focusInitialElement(e)&&typeof t.focus==`function`&&t.focus(e)},{injector:this._injector});break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`);break;default:this._focusByCssSelector(this.autoFocus)}}_restoreFocus(t){this.autoFocus!==`dialog`&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,t):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let t=this._doc.activeElement;return!!t&&this._elementRef.nativeElement.contains(t)}ngAfterViewInit(){this._isAttached=!0,this._position===`end`&&this._updatePositionInParent(`end`),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(t){return this.toggle(!0,t)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,`mouse`)}toggle(t=!this.opened,e){t&&e&&(this._openedVia=e);let n=this._setOpen(t,!t&&this._isFocusWithinDrawer(),this._openedVia||`program`);return t||(this._openedVia=null),n}_setOpen(t,e,n){return t===this.opened?Promise.resolve(t?`open`:`close`):(this._opened.set(t),this._getContent()?._drawerToggled(this),this._container?._transitionsEnabled?this._isAnimating?(this._setIsAnimating(!1),this._simulateAnimation()):(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):this._simulateAnimation(),this._elementRef.nativeElement.classList.toggle(`mat-drawer-opened`,t),!t&&e&&this._restoreFocus(n),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(r=>{this.openedChange.pipe(nt$1(1)).subscribe(s=>r(s?`open`:`close`))}))}_getContent(){return this._container?._content||this._container?._userContent}_setIsAnimating(t){t!==this._isAnimating&&(this._isAnimating=t,this._elementRef.nativeElement.classList.toggle(`mat-drawer-animating`,t))}_simulateAnimation(){setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()})}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(t){if(!this._platform.isBrowser)return;let e=this._elementRef.nativeElement,n=e.parentNode;t===`end`?(this._anchor||(this._anchor=this._doc.createComment(`mat-drawer-anchor`),n.insertBefore(this._anchor,e)),n.appendChild(e)):this._anchor&&this._anchor.parentNode.insertBefore(e,this._anchor)}_handleTransitionEvent=t=>{let e=this._elementRef.nativeElement;t.target===e&&this._ngZone.run(()=>{t.type===`transitionend`&&this._setIsAnimating(!1),this._animationEnd.next(t)})};static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[`content`];return Le({type:i,selectors:[[`mat-drawer`]],viewQuery:function(r,s){if(r&1&&ay(t,5),r&2){let c;zS(c=GS())&&(s._content=c.first)}},hostAttrs:[1,`mat-drawer`],hostVars:12,hostBindings:function(r,s){r&2&&(wt$3(`align`,null)(`tabIndex`,s.mode!==`side`?`-1`:null),fy(`visibility`,!s._container&&!s.opened?`hidden`:null),je$1(`mat-drawer-end`,s.position===`end`)(`mat-drawer-over`,s.mode===`over`)(`mat-drawer-push`,s.mode===`push`)(`mat-drawer-side`,s.mode===`side`))},inputs:{position:`position`,mode:`mode`,disableClose:`disableClose`,autoFocus:`autoFocus`,opened:`opened`},outputs:{openedChange:`openedChange`,_openedStream:`opened`,openedStart:`openedStart`,_closedStream:`closed`,closedStart:`closedStart`,onPositionChanged:`positionChanged`},exportAs:[`matDrawer`],ngContentSelectors:[`*`],decls:3,vars:0,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-drawer-inner-container`]],template:function(r,s){r&1&&(pr$1(),xa(0,`div`,1,0),pt$3(2),tf())},dependencies:[bt],encapsulation:2})})()}return i})();var Et=(()=>{class i{_dir=m$1(qx,{optional:!0});_element=m$1(oe$1);_ngZone=m$1(j$1);_changeDetectorRef=m$1(so$1);_animationDisabled=yo$1();_transitionsEnabled=!1;_allDrawers;_drawers=new ar$1;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(t){this._autosize=f5(t)}_autosize=m$1(Gi);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(t){this._backdropOverride=t==null?null:f5(t)}_backdropOverride=null;backdropClick=new se$1;_start=null;_end=null;_left=null;_right=null;_destroyed=new V$1;_doCheckSubject=new V$1;_contentMargins={left:null,right:null};_contentMarginChanges=new V$1;get scrollable(){return this._userContent||this._content}_injector=m$1(Z$1);constructor(){let t=m$1(Me$2),e=m$1(I);this._dir?.change.pipe(ko$1(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),e.change().pipe(ko$1(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&t.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add(`mat-drawer-transition`),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(al(this._allDrawers),ko$1(this._destroyed)).subscribe(t=>{this._drawers.reset(t.filter(e=>!e._container||e._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(al(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(t=>{this._watchDrawerToggle(t),this._watchDrawerPosition(t),this._watchDrawerMode(t)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(Fn$1(10),ko$1(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(t=>t.open())}close(){this._drawers.forEach(t=>t.close())}updateContentMargins(){let t=0,e=0;if(this._left&&this._left.opened){if(this._left.mode==`side`)t+=this._left._getWidth();else if(this._left.mode==`push`){let n=this._left._getWidth();t+=n,e-=n}}if(this._right&&this._right.opened){if(this._right.mode==`side`)e+=this._right._getWidth();else if(this._right.mode==`push`){let n=this._right._getWidth();e+=n,t-=n}}t=t||null,e=e||null,(t!==this._contentMargins.left||e!==this._contentMargins.right)&&(this._contentMargins={left:t,right:e},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(t){t._animationStarted.pipe(ko$1(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),t.mode!==`side`&&t.openedChange.pipe(ko$1(this._drawers.changes)).subscribe(()=>this._setContainerClass(t.opened))}_watchDrawerPosition(t){t.onPositionChanged.pipe(ko$1(this._drawers.changes)).subscribe(()=>{La({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(t){t._modeChanged.pipe(ko$1(AD(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(t){let e=this._element.nativeElement.classList,n=`mat-drawer-container-has-open`;t?e.add(n):e.remove(n)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(t=>{t.position==`end`?(this._end,this._end=t):(this._start,this._start=t)}),this._right=this._left=null,this._dir&&this._dir.value===`rtl`?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!=`over`||this._isDrawerOpen(this._end)&&this._end.mode!=`over`}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(t=>t&&!t.disableClose&&this._drawerHasBackdrop(t)).forEach(t=>t._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(t){return t!=null&&t.opened}_drawerHasBackdrop(t){return this._backdropOverride==null?!!t&&t.mode!==`side`:this._backdropOverride}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[[[`mat-drawer`],[`mat-sidenav`]],[[`mat-drawer-content`],[`mat-sidenav-content`]],`*`],e=[`mat-drawer, mat-sidenav`,`mat-drawer-content, mat-sidenav-content`,`*`];function n(s,c){if(s&1){let l=FS();xa(0,`div`,1),io$1(`click`,function(){jm(l);let _=HS();return Bm(_._onBackdropClicked())}),tf()}if(s&2){let l=HS();je$1(`mat-drawer-shown`,l._isShowingBackdrop())}}function r(s,c){s&1&&(xa(0,`mat-drawer-content`),pt$3(1,2),tf())}return Le({type:i,selectors:[[`mat-drawer-container`]],contentQueries:function(c,l,g){if(c&1&&sy(g,lt,5)(g,At,5),c&2){let _;zS(_=GS())&&(l._content=_.first),zS(_=GS())&&(l._allDrawers=_)}},viewQuery:function(c,l){if(c&1&&ay(lt,5),c&2){let g;zS(g=GS())&&(l._userContent=g.first)}},hostAttrs:[1,`mat-drawer-container`],hostVars:2,hostBindings:function(c,l){c&2&&je$1(`mat-drawer-container-explicit-backdrop`,l._backdropOverride)},inputs:{autosize:`autosize`,hasBackdrop:`hasBackdrop`},outputs:{backdropClick:`backdropClick`},exportAs:[`matDrawerContainer`],features:[Ye$1([{provide:Tt,useExisting:i}])],ngContentSelectors:e,decls:4,vars:2,consts:[[1,`mat-drawer-backdrop`,3,`mat-drawer-shown`],[1,`mat-drawer-backdrop`,3,`click`]],template:function(c,l){c&1&&(pr$1(t),Ei$2(0,n,1,2,`div`,0),pt$3(1),pt$3(2,1),Ei$2(3,r,2,0,`mat-drawer-content`)),c&2&&(Ci$2(l.hasBackdrop?0:-1),bi$1(3),Ci$2(l._content?-1:3))},dependencies:[lt],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})})()}return i})();var vt=(()=>{class i extends lt{static ɵfac=(()=>{let t;return function(n){return(t||(t=gn$1(i)))(n||i)}})();static ɵcmp=(function(){return Le({type:i,selectors:[[`mat-sidenav-content`]],hostAttrs:[1,`mat-drawer-content`,`mat-sidenav-content`],features:[Ye$1([{provide:bt,useExisting:i},{provide:lt,useExisting:i}]),ce$2],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,r){n&1&&(pr$1(),pt$3(0))},encapsulation:2})})()}return i})();var Ot=(()=>{class i extends At{get fixedInViewport(){return this._fixedInViewport}set fixedInViewport(t){this._fixedInViewport=f5(t)}_fixedInViewport=!1;get fixedTopGap(){return this._fixedTopGap}set fixedTopGap(t){this._fixedTopGap=np(t)}_fixedTopGap=0;get fixedBottomGap(){return this._fixedBottomGap}set fixedBottomGap(t){this._fixedBottomGap=np(t)}_fixedBottomGap=0;static ɵfac=(()=>{let t;return function(n){return(t||(t=gn$1(i)))(n||i)}})();static ɵcmp=(function(){return Le({type:i,selectors:[[`mat-sidenav`]],hostAttrs:[1,`mat-drawer`,`mat-sidenav`],hostVars:16,hostBindings:function(n,r){n&2&&(wt$3(`tabIndex`,r.mode!==`side`?`-1`:null)(`align`,null),fy(`top`,r.fixedInViewport?r.fixedTopGap:null,`px`)(`bottom`,r.fixedInViewport?r.fixedBottomGap:null,`px`),je$1(`mat-drawer-end`,r.position===`end`)(`mat-drawer-over`,r.mode===`over`)(`mat-drawer-push`,r.mode===`push`)(`mat-drawer-side`,r.mode===`side`)(`mat-sidenav-fixed`,r.fixedInViewport))},inputs:{fixedInViewport:`fixedInViewport`,fixedTopGap:`fixedTopGap`,fixedBottomGap:`fixedBottomGap`},exportAs:[`matSidenav`],features:[Ye$1([{provide:At,useExisting:i}]),ce$2],ngContentSelectors:[`*`],decls:3,vars:0,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-drawer-inner-container`]],template:function(n,r){n&1&&(pr$1(),xa(0,`div`,1,0),pt$3(2),tf())},dependencies:[bt],encapsulation:2})})()}return i})();var Ai=(()=>{class i extends Et{_allDrawers=void 0;_content=void 0;static ɵfac=(()=>{let t;return function(n){return(t||(t=gn$1(i)))(n||i)}})();static ɵcmp=(function(){let t=[[[`mat-drawer`],[`mat-sidenav`]],[[`mat-drawer-content`],[`mat-sidenav-content`]],`*`],e=[`mat-drawer, mat-sidenav`,`mat-drawer-content, mat-sidenav-content`,`*`];function n(s,c){if(s&1){let l=FS();xa(0,`div`,1),io$1(`click`,function(){jm(l);let _=HS();return Bm(_._onBackdropClicked())}),tf()}if(s&2){let l=HS();je$1(`mat-drawer-shown`,l._isShowingBackdrop())}}function r(s,c){s&1&&(xa(0,`mat-sidenav-content`),pt$3(1,2),tf())}return Le({type:i,selectors:[[`mat-sidenav-container`]],contentQueries:function(c,l,g){if(c&1&&sy(g,vt,5)(g,Ot,5),c&2){let _;zS(_=GS())&&(l._content=_.first),zS(_=GS())&&(l._allDrawers=_)}},hostAttrs:[1,`mat-drawer-container`,`mat-sidenav-container`],hostVars:2,hostBindings:function(c,l){c&2&&je$1(`mat-drawer-container-explicit-backdrop`,l._backdropOverride)},exportAs:[`matSidenavContainer`],features:[Ye$1([{provide:Tt,useExisting:i},{provide:Et,useExisting:i}]),ce$2],ngContentSelectors:e,decls:4,vars:2,consts:[[1,`mat-drawer-backdrop`,3,`mat-drawer-shown`],[1,`mat-drawer-backdrop`,3,`click`]],template:function(c,l){c&1&&(pr$1(t),Ei$2(0,n,1,2,`div`,0),pt$3(1),pt$3(2,1),Ei$2(3,r,2,0,`mat-sidenav-content`)),c&2&&(Ci$2(l.hasBackdrop?0:-1),bi$1(3),Ci$2(l._content?-1:3))},dependencies:[vt],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})})()}return i})();var Ei=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=he$2({type:i});static ɵinj=le$2({imports:[xe,vo$1,xe]})}return i})();var Wi=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵdir=G({type:i,selectors:[[`mat-toolbar-row`]],hostAttrs:[1,`mat-toolbar-row`],exportAs:[`matToolbarRow`]})}return i})();var Ti=(()=>{class i{_elementRef=m$1(oe$1);_platform=m$1(Me$2);_document=m$1(k$2);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[`*`,[[`mat-toolbar-row`]]];return Le({type:i,selectors:[[`mat-toolbar`]],contentQueries:function(r,s,c){if(r&1&&sy(c,Wi,5),r&2){let l;zS(l=GS())&&(s._toolbarRows=l)}},hostAttrs:[1,`mat-toolbar`],hostVars:6,hostBindings:function(r,s){r&2&&(wi$1(s.color?`mat-`+s.color:``),je$1(`mat-toolbar-multiple-rows`,s._toolbarRows.length>0)(`mat-toolbar-single-row`,s._toolbarRows.length===0))},inputs:{color:`color`},exportAs:[`matToolbar`],ngContentSelectors:[`*`,`mat-toolbar-row`],decls:2,vars:0,template:function(r,s){r&1&&(pr$1(t),pt$3(0),pt$3(1,1))},styles:[`.mat-toolbar {
  background: var(--%NS%mat-toolbar-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--%NS%mat-toolbar-title-text-font, var(--%NS%mat-sys-title-large-font));
  font-size: var(--%NS%mat-toolbar-title-text-size, var(--%NS%mat-sys-title-large-size));
  line-height: var(--%NS%mat-toolbar-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-weight: var(--%NS%mat-toolbar-title-text-weight, var(--%NS%mat-sys-title-large-weight));
  letter-spacing: var(--%NS%mat-toolbar-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
  --%NS%mat-button-outlined-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2})})()}return i})();var Oi=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=he$2({type:i});static ɵinj=le$2({imports:[vo$1]})}return i})();var Xi=[`*`];function Yi(i,m){if(i&1){let t=FS();xa(0,`a`,24),io$1(`click`,function(){jm(t);let n=HS();return Bm(n.closeMobileMenu())}),xa(1,`mat-icon`,8),mM(2,`history`),tf(),xa(3,`span`,9),mM(4,`Histórico de execuções`),tf()(),xa(5,`a`,25),io$1(`click`,function(){jm(t);let n=HS();return Bm(n.closeMobileMenu())}),xa(6,`mat-icon`,8),mM(7,`manage_accounts`),tf(),xa(8,`span`,9),mM(9,`Usuários`),tf()()}}function Ki(i,m){if(i&1){let t=FS();xa(0,`button`,26),io$1(`click`,function(){jm(t);let n=HS();return Bm(n.menuOpen.update(r=>!r))}),xa(1,`mat-icon`),mM(2,`menu`),tf()()}}var ft=class i{session=m$1(oi);theme=m$1(it);router=m$1(fe);breakpoints=m$1(sp);menuOpen=Ee$2(!1);mobile=P(this.breakpoints.observe(`(max-width: 800px)`).pipe(U$2(m=>m.matches)),{initialValue:!1});route=P(this.router.events.pipe(He$1(m=>m instanceof k$1),U$2(m=>m.urlAfterRedirects)),{initialValue:this.router.url});roleLabel=Dn$2(()=>({A:`Administrador`,C:`Criador`,U:`Consumidor`})[this.session.role()||`U`]);pageTitle=Dn$2(()=>{let m=this.route();return m.includes(`/endpoints`)?`Endpoints`:m.startsWith(`/executions`)?`Histórico de execuções`:m.startsWith(`/users`)?`Usuários`:`Integrações`});initials=Dn$2(()=>(this.session.user()?.name||this.session.user()?.username||`U`).trim().split(/\s+/).slice(0,2).map(t=>t[0]?.toUpperCase()).join(``));closeMobileMenu(){this.mobile()&&this.menuOpen.set(!1)}logout(){this.session.clear(),this.router.navigateByUrl(`/login`)}static ɵfac=function(t){return new(t||i)};static ɵcmp=Le({type:i,selectors:[[`ihub-shell`]],ngContentSelectors:Xi,decls:49,vars:12,consts:[[`drawer`,``],[1,`shell-container`],[1,`sidebar`,3,`closedStart`,`mode`,`opened`],[`routerLink`,`/integrations`,1,`brand`,3,`click`],[1,`brand-mark`],[1,`brand-copy`],[`aria-label`,`Navegação principal`],[`mat-list-item`,``,`routerLink`,`/integrations`,`routerLinkActive`,`active-link`,3,`click`],[`matListItemIcon`,``],[`matListItemTitle`,``],[1,`sidebar-footer`],[1,`environment-indicator`],[1,`environment-copy`],[1,`workspace`],[1,`topbar`],[`mat-icon-button`,``,`aria-label`,`Abrir navegação`],[1,`page-heading`],[1,`toolbar-spacer`],[`mat-icon-button`,``,3,`click`,`matTooltip`],[1,`user-summary`],[1,`avatar`],[1,`user-copy`],[`mat-stroked-button`,``,`type`,`button`,1,`logout-button`,3,`click`],[1,`page-content`],[`mat-list-item`,``,`routerLink`,`/executions`,`routerLinkActive`,`active-link`,3,`click`],[`mat-list-item`,``,`routerLink`,`/users`,`routerLinkActive`,`active-link`,3,`click`],[`mat-icon-button`,``,`aria-label`,`Abrir navegação`,3,`click`]],template:function(t,e){t&1&&(pr$1(),xa(0,`mat-sidenav-container`,1)(1,`mat-sidenav`,2,0),io$1(`closedStart`,function(){return e.menuOpen.set(!1)}),xa(3,`a`,3),io$1(`click`,function(){return e.closeMobileMenu()}),xa(4,`span`,4),mM(5,`IH`),tf(),xa(6,`span`,5)(7,`strong`),mM(8,`Integration Hub`),tf(),xa(9,`small`),mM(10,`Administração de APIs`),tf()()(),xa(11,`mat-nav-list`,6)(12,`a`,7),io$1(`click`,function(){return e.closeMobileMenu()}),xa(13,`mat-icon`,8),mM(14,`hub`),tf(),xa(15,`span`,9),mM(16,`Integrações`),tf()(),Ei$2(17,Yi,10,0),tf(),xa(18,`div`,10),ey(19,`span`,11),xa(20,`span`,12)(21,`small`),mM(22,`AMBIENTE`),tf(),xa(23,`strong`),mM(24),tf()()()(),xa(25,`mat-sidenav-content`,13)(26,`mat-toolbar`,14),Ei$2(27,Ki,3,0,`button`,15),xa(28,`div`,16)(29,`small`),mM(30,`Integration Hub`),tf(),xa(31,`h1`),mM(32),tf()(),ey(33,`span`,17),xa(34,`button`,18),io$1(`click`,function(){return e.theme.toggle()}),xa(35,`mat-icon`),mM(36),tf()(),xa(37,`div`,19)(38,`span`,20),mM(39),tf(),xa(40,`span`,21)(41,`strong`),mM(42),tf(),xa(43,`small`),mM(44),tf()()(),xa(45,`button`,22),io$1(`click`,function(){return e.logout()}),mM(46,` Sair `),tf()(),xa(47,`main`,23),pt$3(48),tf()()()),t&2&&(bi$1(),Jb(`mode`,e.mobile()?`over`:`side`)(`opened`,!e.mobile()||e.menuOpen()),bi$1(16),Ci$2(e.session.isAdmin()?17:-1),bi$1(7),yy(e.session.environmentName()||`Não selecionado`),bi$1(3),Ci$2(e.mobile()?27:-1),bi$1(5),yy(e.pageTitle()),bi$1(2),Jb(`matTooltip`,e.theme.dark()?`Usar tema claro`:`Usar tema escuro`),wt$3(`aria-label`,e.theme.dark()?`Usar tema claro`:`Usar tema escuro`),bi$1(2),yy(e.theme.dark()?`light_mode`:`dark_mode`),bi$1(3),yy(e.initials()),bi$1(3),yy(e.session.user()?.name||e.session.user()?.username||`Usuário`),bi$1(2),yy(e.roleLabel()))},dependencies:[r4,n4,zx,C4,E4,Di,Li,Ii,Dt,Lt,Ei,Ot,Ai,vt,Oi,Ti,Vt,_t,Pt,qo],styles:[`[_nghost-%COMP%]{display:block;min-height:100vh}.shell-container[_ngcontent-%COMP%]{min-height:100vh;background:var(--%NS%ihub-page)}.sidebar[_ngcontent-%COMP%]{width:260px;border:0;background:#0f172a;color:#f8fafc;--%NS%mat-sys-on-surface: #f8fafc;--%NS%mat-sys-on-surface-variant: #94a3b8;--%NS%mat-list-list-item-label-text-color: #94a3b8;--%NS%mat-list-list-item-leading-icon-color: #94a3b8;--%NS%mat-list-active-indicator-color: #1e293b;--%NS%mat-list-active-indicator-shape: 8px}.brand[_ngcontent-%COMP%]{min-height:92px;padding:20px 24px;display:flex;align-items:center;gap:12px;color:inherit;text-decoration:none}.brand-mark[_ngcontent-%COMP%]{display:grid;place-items:center;width:40px;height:40px;flex:0 0 40px;border-radius:10px;background:#2563eb;color:#fff;font-size:14px;font-weight:700}.brand-copy[_ngcontent-%COMP%], .user-copy[_ngcontent-%COMP%], .environment-copy[_ngcontent-%COMP%]{display:grid;gap:3px}.brand-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#f8fafc;font-size:1rem;font-weight:600;line-height:1.25}.brand-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#94a3b8;font-size:.75rem}.sidebar[_ngcontent-%COMP%]   mat-nav-list[_ngcontent-%COMP%]{padding:0 12px}.sidebar[_ngcontent-%COMP%]   a[mat-list-item][_ngcontent-%COMP%]{margin:4px 0;border-radius:8px;color:#94a3b8;--%NS%mat-list-list-item-label-text-color: #94a3b8;--%NS%mat-list-list-item-leading-icon-color: #94a3b8}.sidebar[_ngcontent-%COMP%]   a[mat-list-item][_ngcontent-%COMP%]:hover{background:#1e293b;color:#f8fafc;--%NS%mat-list-list-item-label-text-color: #f8fafc;--%NS%mat-list-list-item-leading-icon-color: #cbd5e1}.sidebar[_ngcontent-%COMP%]   a.active-link[_ngcontent-%COMP%]{background:#1e293b;color:#fff;--%NS%mat-list-list-item-label-text-color: #fff;--%NS%mat-list-list-item-leading-icon-color: #78e0bb}.sidebar[_ngcontent-%COMP%]   a.active-link[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:#78e0bb}.sidebar-footer[_ngcontent-%COMP%]{position:absolute;right:16px;bottom:18px;left:16px;display:flex;align-items:center;gap:9px;padding:16px 8px 0;border-top:1px solid #1e293b}.environment-indicator[_ngcontent-%COMP%]{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 3px #14532d}.environment-copy[_ngcontent-%COMP%]{flex:1;min-width:0}.environment-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#94a3b8;font-size:.68rem;letter-spacing:.08em}.environment-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{overflow:hidden;color:#f8fafc;font-size:.78rem;text-overflow:ellipsis;white-space:nowrap}.workspace[_ngcontent-%COMP%]{min-width:0}.topbar[_ngcontent-%COMP%]{position:sticky;z-index:3;top:0;min-height:80px;height:80px;gap:12px;padding:0 32px;border-bottom:1px solid var(--%NS%ihub-border);background:color-mix(in srgb,var(--%NS%ihub-surface) 98%,transparent);color:var(--%NS%ihub-text);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}.page-heading[_ngcontent-%COMP%]{display:grid;gap:3px}.page-heading[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--%NS%ihub-muted);font-size:.75rem;font-weight:500;letter-spacing:0}.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:24px;font-weight:700;line-height:1.2}.toolbar-spacer[_ngcontent-%COMP%]{flex:1}.user-summary[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;margin-right:4px}.avatar[_ngcontent-%COMP%]{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#2563eb!important;color:#fff!important;font-size:.75rem;font-weight:700}.user-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{max-width:180px;overflow:hidden;font-size:.8125rem;font-weight:600;text-overflow:ellipsis;white-space:nowrap}.user-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--%NS%ihub-muted);font-size:.6875rem}.logout-button[_ngcontent-%COMP%]{min-width:0;border:1px solid var(--%NS%ihub-border);border-radius:6px;color:var(--%NS%ihub-text-secondary);font-size:.8125rem;font-weight:600}.logout-button[_ngcontent-%COMP%]:hover{background:var(--%NS%ihub-surface-container)}.page-content[_ngcontent-%COMP%]{width:100%;max-width:none;margin:0;padding:28px clamp(24px,3vw,40px) 48px}@media(max-width:800px){.sidebar[_ngcontent-%COMP%]{width:286px}.topbar[_ngcontent-%COMP%]{min-height:68px;height:68px;padding:0 10px}.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:1.1rem}.user-copy[_ngcontent-%COMP%]{display:none}.page-content[_ngcontent-%COMP%]{padding:22px 15px 36px}}`]})};function $i(i,m){i&1&&ey(0,`router-outlet`)}function Ji(i,m){i&1&&(xa(0,`main`,0),ey(1,`span`,2),xa(2,`h1`),mM(3,`Verificando sessão`),tf(),xa(4,`p`),mM(5,`Aguarde enquanto confirmamos sua identidade.`),tf()())}function te(i,m){if(i&1){let t=FS();xa(0,`main`,1)(1,`h1`),mM(2,`Não foi possível validar sua sessão`),tf(),xa(3,`p`),mM(4),tf(),xa(5,`div`,3)(6,`button`,4),io$1(`click`,function(){jm(t);let n=HS();return Bm(n.retrySessionValidation())}),mM(7,`Tentar novamente`),tf(),xa(8,`button`,5),io$1(`click`,function(){jm(t);let n=HS();return Bm(n.endSession())}),mM(9,`Encerrar sessão`),tf()()()}if(i&2){let t=HS();bi$1(4),yy(t.session.validationError())}}function ie(i,m){i&1&&ey(0,`router-outlet`)}function ee(i,m){i&1&&(xa(0,`ihub-shell`),ey(1,`router-outlet`),tf())}var wt=class i{router=m$1(fe);api=m$1(s);session=m$1(oi);currentUrl=Ee$2(this.router.url);validationAttempt=Ee$2(0);isPublic=Dn$2(()=>!this.session.authenticated()||this.session.passwordChangeRequired()||this.currentUrl().startsWith(`/login`)||this.currentUrl().startsWith(`/change-password`));constructor(){m$1(it),this.router.events.pipe(He$1(m=>m instanceof k$1),A()).subscribe(m=>this.currentUrl.set(m.urlAfterRedirects)),Gr(m=>{let t=this.session.token();if(this.validationAttempt(),!t){this.session.setValidationStatus(`unauthenticated`);return}this.session.setValidationStatus(`validating`);let e=this.api.me().subscribe({next:n=>{this.session.setUser(n),this.session.setValidationStatus(`authenticated`)},error:n=>{if(n.status===401){this.session.clear();return}this.session.setValidationStatus(`unavailable`,`O servidor não confirmou a sessão. Verifique a conexão e tente novamente.`)}});m(()=>e.unsubscribe())})}retrySessionValidation(){this.session.setValidationStatus(`validating`),this.validationAttempt.update(m=>m+1)}endSession(){this.session.clear(),this.router.navigateByUrl(`/login`)}static ɵfac=function(t){return new(t||i)};static ɵcmp=Le({type:i,selectors:[[`ihub-root`]],decls:5,vars:1,consts:[[`role`,`status`,`aria-live`,`polite`,1,`session-state`],[`role`,`alert`,1,`session-state`],[`aria-hidden`,`true`,1,`spinner`],[1,`session-actions`],[`type`,`button`,3,`click`],[`type`,`button`,1,`secondary`,3,`click`]],template:function(t,e){t&1&&Ei$2(0,$i,1,0,`router-outlet`)(1,Ji,6,0,`main`,0)(2,te,10,1,`main`,1)(3,ie,1,0,`router-outlet`)(4,ee,2,0,`ihub-shell`),t&2&&Ci$2(e.session.token()?e.session.validationStatus()===`validating`?1:e.session.validationStatus()===`unavailable`?2:e.isPublic()?3:4:0)},dependencies:[Rr,ft],styles:[`.session-state[_ngcontent-%COMP%]{display:grid;justify-items:center;align-content:center;gap:12px;min-height:100vh;padding:24px;text-align:center;color:var(--%NS%ihub-text)}.session-state[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], .session-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0}.session-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{max-width:540px;color:var(--%NS%ihub-muted)}.spinner[_ngcontent-%COMP%]{width:36px;height:36px;border:4px solid var(--%NS%ihub-border);border-top-color:var(--%NS%mat-sys-primary);border-radius:50%;animation:_ngcontent-%COMP%_spin .8s linear infinite}.session-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:8px}.session-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-height:40px;padding:0 16px;border:0;border-radius:8px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary);font:inherit;font-weight:600;cursor:pointer}.session-actions[_ngcontent-%COMP%]   button.secondary[_ngcontent-%COMP%]{border:1px solid var(--%NS%ihub-border);background:transparent;color:inherit}@keyframes _ngcontent-%COMP%_spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.spinner[_ngcontent-%COMP%]{animation-duration:2s}}`]})};YN(wt,Ni).catch(i=>console.error(i));export{ze as A,ft$1 as C,oe as D,j as E,fe as F,oi as I,s as L,R as M,K as N,qe as O,Pt as P,bt as S,he as T,Se as _,Dn as a,Z as b,Je as c,On as d,Ot$1 as f,Rt as g,Ri$1 as h,Bi$1 as i,A as j,xe as k,Mt$1 as l,Re as m,_t as n,E as o,Qe as p,Ae as r,I as s,Vt as t,Oe as u,Te as v,gt as w,at$1 as x,Ve as y};