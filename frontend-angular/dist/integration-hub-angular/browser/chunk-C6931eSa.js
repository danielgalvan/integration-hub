import{a as Ye,b as wa,f as ka,n as Ca,r as Da,u as gn,y as va}from"./chunk-B3J6s-_B.js";import{A as ze,D as oe,E as j$1,b as Z,c as Je,g as Rt,i as Bi,m as Re,w as gt}from"./main-YR4QWXAF.js";import{$ as La,$n as ko,Br as so,C as E4,Ci as zS,D as Ei,Gn as j$2,Gt as V,Hn as io,In as g$1,Jn as je,Jr as tt,K as Jr,L as HS,M as G,N as GS,O as F$1,Sn as ce,U as Jb,Vr as sp,Wr as tf,Xn as k,Yn as jm,_r as o5,bi as yo,c as Ax,di as wt,en as Yb,er as le,et as Le,f as Bm,ft as O,gn as ay,h as Ci,hi as xa,in as Z$1,ir as mM,jn as ey,jr as r4,k as FS,ln as _,lr as n4,m as C4,rr as m,st as Me,ti as vo,tr as lp,vn as bi,vr as oe$1,xi as yy,yr as of,zn as he,zt as U}from"./chunk-DhJJEWG-.js";var Nt=Math.pow(2,31)-1;var g=class{_overlayRef;instance;containerInstance;_afterDismissed=new V;_afterOpened=new V;_onAction=new V;_durationTimeoutId;_dismissedByAction=!1;constructor(d,t){this._overlayRef=t,this.containerInstance=d,d._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(d){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(d,Nt))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}};var Et=new g$1(`MatSnackBarData`);var h=class{politeness=`polite`;announcementMessage=``;viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition=`center`;verticalPosition=`bottom`};var Pt=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵdir=G({type:e,selectors:[[``,`matSnackBarLabel`,``]],hostAttrs:[1,`mat-mdc-snack-bar-label`,`mdc-snackbar__label`]})}return e})();var jt=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵdir=G({type:e,selectors:[[``,`matSnackBarActions`,``]],hostAttrs:[1,`mat-mdc-snack-bar-actions`,`mdc-snackbar__actions`]})}return e})();var Ft=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵdir=G({type:e,selectors:[[``,`matSnackBarAction`,``]],hostAttrs:[1,`mat-mdc-snack-bar-action`,`mdc-snackbar__action`]})}return e})();var Tt=(()=>{class e{snackBarRef=m(g);data=m(Et);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){function t(n,a){if(n&1){let i=FS();xa(0,`div`,1)(1,`button`,2),io(`click`,function(){jm(i);let o=HS();return Bm(o.action())}),mM(2),tf()()}if(n&2){let i=HS();bi(2),of(` `,i.data.action,` `)}}return Le({type:e,selectors:[[`simple-snack-bar`]],hostAttrs:[1,`mat-mdc-simple-snack-bar`],exportAs:[`matSnackBar`],decls:3,vars:2,consts:[[`matSnackBarLabel`,``],[`matSnackBarActions`,``],[`matButton`,``,`matSnackBarAction`,``,3,`click`]],template:function(a,i){a&1&&(xa(0,`div`,0),mM(1),tf(),Ei(2,t,3,1,`div`,1)),a&2&&(bi(),of(` `,i.data.message,`
`),bi(),Ci(i.hasAction?2:-1))},dependencies:[n4,Pt,jt,Ft],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})})()}return e})();var j=`_mat-snack-bar-enter`;var F=`_mat-snack-bar-exit`;var Lt=(()=>{class e extends oe{_ngZone=m(j$2);_elementRef=m(oe$1);_changeDetectorRef=m(so);_platform=m(Me);_animationsDisabled=yo();snackBarConfig=m(h);_document=m(k);_trackedModals=/* @__PURE__ */ new Set;_enterFallback;_exitFallback;_injector=m(Z$1);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new V;_onExit=new V;_onEnter=new V;_animationState=`void`;_live;_label;_role;_liveElementId=m(lp).getId(`mat-snack-bar-container-live-`);constructor(){super();let t=this.snackBarConfig;t.politeness===`assertive`&&!t.announcementMessage?this._live=`assertive`:t.politeness===`off`?this._live=`off`:this._live=`polite`,this._platform.FIREFOX&&(this._live===`polite`&&(this._role=`status`),this._live===`assertive`&&(this._role=`alert`))}attachComponentPortal(t){this._assertNotAttached();let n=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),n}attachTemplatePortal(t){this._assertNotAttached();let n=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),n}attachDomPortal=t=>{this._assertNotAttached();let n=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),n};onAnimationEnd(t){t===F?this._completeExit():t===j&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState=`visible`,this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?La(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(j)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-snack-bar-fallback-visible`),this.onAnimationEnd(j)},200)))}exit(){return this._destroyed?tt(void 0):(this._ngZone.run(()=>{this._animationState=`hidden`,this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute(`mat-exit`,``),clearTimeout(this._announceTimeoutId),this._animationsDisabled?La(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(F)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(F),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,n=this.snackBarConfig.panelClass;n&&(Array.isArray(n)?n.forEach(r=>t.classList.add(r)):t.classList.add(n)),this._exposeToModals();let a=this._label.nativeElement,i=`mdc-snackbar__label`;a.classList.toggle(i,!a.querySelector(`.${i}`))}_exposeToModals(){let t=this._liveElementId,n=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let a=0;a<n.length;a++){let i=n[a],r=i.getAttribute(`aria-owns`);this._trackedModals.add(i),r?r.indexOf(t)===-1&&i.setAttribute(`aria-owns`,r+` `+t):i.setAttribute(`aria-owns`,t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let n=t.getAttribute(`aria-owns`);if(n){let a=n.replace(this._liveElementId,``).trim();a.length>0?t.setAttribute(`aria-owns`,a):t.removeAttribute(`aria-owns`)}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,n=t.querySelector(`[aria-hidden]`),a=t.querySelector(`[aria-live]`);if(n&&a){let i=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&n.contains(document.activeElement)&&(i=document.activeElement),n.removeAttribute(`aria-hidden`),a.appendChild(n),i?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[`label`];function n(a,i){}return Le({type:e,selectors:[[`mat-snack-bar-container`]],viewQuery:function(i,r){if(i&1&&ay(Bi,7)(t,7),i&2){let o;zS(o=GS())&&(r._portalOutlet=o.first),zS(o=GS())&&(r._label=o.first)}},hostAttrs:[1,`mdc-snackbar`,`mat-mdc-snack-bar-container`],hostVars:6,hostBindings:function(i,r){i&1&&io(`animationend`,function(p){return r.onAnimationEnd(p.animationName)})(`animationcancel`,function(p){return r.onAnimationEnd(p.animationName)}),i&2&&je(`mat-snack-bar-container-enter`,r._animationState===`visible`)(`mat-snack-bar-container-exit`,r._animationState===`hidden`)(`mat-snack-bar-container-animations-enabled`,!r._animationsDisabled)},features:[ce],decls:6,vars:3,consts:[[`label`,``],[1,`mdc-snackbar__surface`,`mat-mdc-snackbar-surface`],[1,`mat-mdc-snack-bar-label`],[`aria-hidden`,`true`],[`cdkPortalOutlet`,``]],template:function(i,r){i&1&&(xa(0,`div`,1)(1,`div`,2,0)(3,`div`,3),Yb(4,n,0,0,`ng-template`,4),tf(),ey(5,`div`),tf()()),i&2&&(bi(5),wt(`aria-live`,r._live)(`role`,r._role)(`id`,r._liveElementId))},dependencies:[Bi],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--%NS%mat-snack-bar-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-snack-bar-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-snack-bar-container-color, var(--%NS%mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--%NS%mat-snack-bar-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-snack-bar-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-snack-bar-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  line-height: var(--%NS%mat-snack-bar-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--%NS%mat-snack-bar-button-color, var(--%NS%mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --%NS%mat-button-text-state-layer-color: currentColor;
  --%NS%mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2,changeDetection:1})})()}return e})();var zt=new g$1(`mat-snack-bar-default-options`,{providedIn:`root`,factory:()=>new h});var Vt=(()=>{class e{_live=m(Ax);_injector=m(Z$1);_breakpointObserver=m(sp);_parentSnackBar=m(e,{optional:!0,skipSelf:!0});_defaultConfig=m(zt);_animationsDisabled=yo();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=Tt;snackBarContainerComponent=Lt;handsetCssClass=`mat-mdc-snack-bar-handset`;get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}openFromComponent(t,n){return this._attach(t,n)}openFromTemplate(t,n){return this._attach(t,n)}open(t,n=``,a){let i=_(_({},this._defaultConfig),a);return i.data={message:t,action:n},i.announcementMessage===t&&(i.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,i)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,n){let a=n&&n.viewContainerRef&&n.viewContainerRef.injector,i=Z$1.create({parent:a||this._injector,providers:[{provide:h,useValue:n}]}),r=new Re(this.snackBarContainerComponent,n.viewContainerRef,i),o=t.attach(r);return o.instance.snackBarConfig=n,o.instance}_attach(t,n){let a=_(_(_({},new h),this._defaultConfig),n),i=this._createOverlay(a),r=this._attachSnackBarContainer(i,a),o=new g(r,i);if(t instanceof Jr){let p=new j$1(t,null,{$implicit:a.data,snackBarRef:o});o.instance=r.attachTemplatePortal(p)}else{let p=this._createInjector(a,o),Rt=new Re(t,void 0,p);o.instance=r.attachComponentPortal(Rt).instance}return this._breakpointObserver.observe(o5.HandsetPortrait).pipe(ko(i.detachments())).subscribe(p=>{i.overlayElement.classList.toggle(this.handsetCssClass,p.matches)}),a.announcementMessage&&r._onAnnounce.subscribe(()=>{this._live.announce(a.announcementMessage,a.politeness)}),this._animateSnackBar(o,a),this._openedSnackBarRef=o,this._openedSnackBarRef}_animateSnackBar(t,n){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),n.announcementMessage&&this._live.clear()}),n.duration&&n.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(n.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let n=new Z;n.direction=t.direction;let a=gt(this._injector),i=t.direction===`rtl`,r=t.horizontalPosition===`left`||t.horizontalPosition===`start`&&!i||t.horizontalPosition===`end`&&i,o=!r&&t.horizontalPosition!==`center`;return r?a.left(`0`):o?a.right(`0`):a.centerHorizontally(),t.verticalPosition===`top`?a.top(`0`):a.bottom(`0`),n.positionStrategy=a,n.disableAnimations=this._animationsDisabled,ze(this._injector,n)}_createInjector(t,n){let a=t&&t.viewContainerRef&&t.viewContainerRef.injector;return Z$1.create({parent:a||this._injector,providers:[{provide:g,useValue:n},{provide:Et,useValue:t.data}]})}static ɵfac=function(n){return new(n||e)};static ɵprov=F$1({token:e,factory:e.ɵfac})}return e})();var ln=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=he({type:e});static ɵinj=le({providers:[Vt],imports:[Rt,Je,r4,Tt,vo]})}return e})();function qt(e,d){e&1&&(xa(0,`mat-icon`,1),mM(1,`warning`),tf())}var M=class e{data=m(gn);static ɵfac=function(t){return new(t||e)};static ɵcmp=Le({type:e,selectors:[[`ng-component`]],decls:11,vars:7,consts:[[`mat-dialog-title`,``,1,`title-row`],[`color`,`warn`],[`align`,`end`],[`mat-button`,``,`mat-dialog-close`,`false`],[`mat-flat-button`,``,3,`color`,`mat-dialog-close`]],template:function(t,n){t&1&&(xa(0,`div`,0),Ei(1,qt,2,0,`mat-icon`,1),xa(2,`span`),mM(3),tf()(),xa(4,`mat-dialog-content`),mM(5),tf(),xa(6,`mat-dialog-actions`,2)(7,`button`,3),mM(8),tf(),xa(9,`button`,4),mM(10),tf()()),t&2&&(bi(),Ci(n.data.destructive?1:-1),bi(2),yy(n.data.title),bi(2),yy(n.data.message),bi(3),yy(n.data.cancelLabel||`Cancelar`),bi(),Jb(`color`,n.data.destructive?`warn`:`primary`)(`mat-dialog-close`,!0),bi(),yy(n.data.confirmLabel||`Confirmar`))},dependencies:[ka,wa,Ca,va,Da,r4,n4,C4,E4],styles:[`.title-row[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px}.title-row[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:var(--%NS%ihub-danger)}`]})};var It=class e{dialog=m(Ye);confirm(d){return this.dialog.open(M,{width:`min(460px, 94vw)`,data:d,autoFocus:`dialog`,restoreFocus:!0}).afterClosed().pipe(U(t=>t===!0))}static ɵfac=function(t){return new(t||e)};static ɵprov=O({token:e,factory:e.ɵfac,providedIn:`root`})};export{Vt as n,ln as r,It as t};