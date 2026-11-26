"use strict";(()=>{var ce=["data-testid","data-test-id","data-test","data-cy"];function K(e){return typeof CSS!="undefined"&&typeof CSS.escape=="function"?CSS.escape(e):e.replace(/[^a-zA-Z0-9_\u00a0-\uffff-]/g,n=>`\\${n}`).replace(/^(-?)(\d)/,"$1\\3$2 ")}function le(e){return!(!/^[A-Za-z_][\w-]*$/.test(e)||/^(css|sc|jsx|svelte|astro|emotion)-/.test(e)||/__(?=[\w-]*[A-Z0-9])[\w-]{5,}$/.test(e)||/(^|[-_])(?=[A-Za-z0-9]*\d)(?=[A-Za-z0-9]*[A-Za-z])[A-Za-z0-9]{7,}$/.test(e))}function Y(e){return/^[A-Za-z][\w-]*$/.test(e)&&!/\d{4,}/.test(e)&&!/^(radix|react-aria|headlessui)-/.test(e)}function J(e){return Array.from(e.classList).filter(le).slice(0,2)}function pe(e){return e.localName+J(e).map(n=>`.${K(n)}`).join("")}function Q(e){if(e.id&&Y(e.id))return`${e.localName}#${e.id}`;let n=J(e)[0];return n?`${e.localName}.${n}`:e.localName}function N(e){let n=e.ownerDocument,r=l=>{try{let c=n.querySelectorAll(l);return c.length===1&&c[0]===e}catch{return!1}};if(e===n.documentElement||e===n.body)return e.localName;for(let l of ce){let c=e.getAttribute(l);if(!c)continue;let p=`[${l}="${c.replace(/["\\]/g,"\\$&")}"]`;if(r(p))return p}let i=[],d=e;for(;d&&d!==n.documentElement;){if(d.id&&Y(d.id)){let h=`#${K(d.id)}`;if(n.querySelectorAll(h).length===1)return i.unshift(h),i.join(" > ")}let l=pe(d),c=d.parentElement;if(c){let h=d,m=Array.from(c.children);if(m.some(g=>g!==h&&g.matches(l))){let g=m.filter(L=>L.localName===h.localName);l+=`:nth-of-type(${g.indexOf(h)+1})`}}i.unshift(l);let p=i.join(" > ");if(r(p))return p;d=c}return i.join(" > ")}var ue=20,_=[];function ee(e){var n;if(e instanceof Error)return e.stack||`${e.name}: ${e.message}`;if(typeof e=="string")return e;try{return(n=JSON.stringify(e))!=null?n:String(e)}catch{return String(e)}}function P(e){_.push(e.slice(0,1e3)),_.length>ue&&_.shift()}function ne(){let e=console.error;console.error=(...n)=>{P(n.map(ee).join(" ")),e.apply(console,n)},window.addEventListener("error",n=>{if(!n.message)return;let r=n.filename?` (${n.filename}:${n.lineno}:${n.colno})`:"";P(`Uncaught ${n.message}${r}`)}),window.addEventListener("unhandledrejection",n=>{P(`Unhandled rejection: ${ee(n.reason)}`)})}function fe(e){let n=e.cloneNode(!1).outerHTML,r=n.lastIndexOf("</");return r>0?n.slice(0,r):n}function te(e,n){let r=["Top","Right","Bottom","Left"].map(i=>e.getPropertyValue(`${n}-${i.toLowerCase()}`)||"0px");return r.every(i=>i===r[0])?r[0]:r.join(" ")}var A=e=>Math.round(e*10)/10;function oe(e,n){var l,c;let r=e.getBoundingClientRect(),i=getComputedStyle(e),d=((c=(l=e.innerText)!=null?l:e.textContent)!=null?c:"").replace(/\s+/g," ").trim();return{url:location.href,title:document.title,selector:N(e),tagName:e.localName,text:d.slice(0,200),html:fe(e).slice(0,500),boundingBox:{x:A(r.left),y:A(r.top),width:A(r.width),height:A(r.height)},styles:{color:i.color,backgroundColor:i.backgroundColor,fontFamily:i.fontFamily,fontSize:i.fontSize,fontWeight:i.fontWeight,lineHeight:i.lineHeight,padding:te(i,"padding"),margin:te(i,"margin")},viewport:{width:window.innerWidth,height:window.innerHeight},scroll:{x:A(window.scrollX),y:A(window.scrollY)},devicePixelRatio:window.devicePixelRatio||1,userAgent:navigator.userAgent,consoleErrors:_.slice(),note:n}}var F=`
:host {
  all: initial;
  position: fixed;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  z-index: 2147483647;
}
* {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
[hidden] {
  display: none !important;
}
.ui {
  font: 500 15px/1.35 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
  color: #fff;
  -webkit-font-smoothing: antialiased;
  -webkit-text-size-adjust: 100%;
}
button {
  font: inherit;
  color: inherit;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-appearance: none;
  appearance: none;
}
.fab {
  position: fixed;
  right: calc(16px + env(safe-area-inset-right, 0px));
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #111214;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3), inset 0 0 0 1px rgba(255, 255, 255, 0.16);
  display: grid;
  place-items: center;
  transition: transform 0.12s ease;
}
.fab:active {
  transform: scale(0.93);
}
.fab svg {
  width: 24px;
  height: 24px;
}
.badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 11px;
  background: #34d399;
  color: #04130c;
  font-size: 12px;
  font-weight: 700;
  line-height: 22px;
  text-align: center;
  box-shadow: 0 0 0 2px #111214;
}
.bar {
  position: fixed;
  top: calc(12px + env(safe-area-inset-top, 0px));
  left: calc(12px + env(safe-area-inset-left, 0px));
  right: calc(12px + env(safe-area-inset-right, 0px));
  min-height: 48px;
  padding: 2px 4px 2px 16px;
  border-radius: 14px;
  background: #111214;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3), inset 0 0 0 1px rgba(255, 255, 255, 0.16);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.bar button {
  min-width: 44px;
  min-height: 44px;
  padding: 0 12px;
  color: #b4b8c2;
}
.toast {
  justify-content: flex-start;
  padding: 2px 16px;
  background: #0d2a1d;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3), inset 0 0 0 1px rgba(52, 211, 153, 0.5);
}
.toast svg {
  width: 20px;
  height: 20px;
  flex: none;
  color: #34d399;
}
.highlight {
  position: fixed;
  top: 0;
  left: 0;
  border: 2px solid #3b82f6;
  border-radius: 6px;
  background: rgba(59, 130, 246, 0.14);
  pointer-events: none;
}
.tag {
  position: fixed;
  top: 0;
  left: 0;
  max-width: 70vw;
  padding: 3px 8px;
  border-radius: 6px;
  background: #3b82f6;
  font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
}
.sheet {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 8px calc(16px + env(safe-area-inset-right, 0px)) calc(16px + env(safe-area-inset-bottom, 0px))
    calc(16px + env(safe-area-inset-left, 0px));
  border-radius: 18px 18px 0 0;
  background: #111214;
  box-shadow: 0 -8px 30px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.16);
}
.grabber {
  width: 40px;
  height: 5px;
  margin: 0 auto 10px;
  border-radius: 3px;
  background: #3a3d45;
}
.selected {
  margin-bottom: 8px;
  font-size: 13px;
  color: #9ea3ad;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.selected span {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: #e3e5ea;
}
textarea {
  display: block;
  width: 100%;
  height: 76px;
  margin: 0;
  padding: 12px;
  border: 1px solid #3a3d45;
  border-radius: 12px;
  background: #1b1d22;
  color: #fff;
  font: 400 16px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
  resize: none;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
}
textarea::placeholder {
  color: #7d828d;
}
textarea:focus {
  border-color: #3b82f6;
}
.error {
  margin-top: 8px;
  font-size: 13px;
  color: #ff8f8f;
}
.actions {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}
.actions button {
  flex: 1;
  min-height: 48px;
  border-radius: 12px;
  font-weight: 600;
}
.cancel {
  background: #24262c;
  color: #e3e5ea;
}
.send {
  background: #3b82f6;
}
.send:disabled {
  opacity: 0.45;
}
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}
`;var ie="http://www.w3.org/2000/svg",ge=5e3;function s(e,n,r){let i=document.createElement(e);return i.className=n,r!==void 0&&(i.textContent=r),i}function re(e){let n=document.createElementNS(ie,"svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("fill","none"),n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width","2.4"),n.setAttribute("stroke-linecap","round"),n.setAttribute("stroke-linejoin","round"),n.setAttribute("aria-hidden","true");let r=document.createElementNS(ie,"path");return r.setAttribute("d",e),n.append(r),n}function he(){if(window.__tapnoteLoaded||window.top!==window.self)return;window.__tapnoteLoaded=!0,ne();let e=document.createElement("div");e.setAttribute("data-tapnote-overlay","");let n=e.attachShadow({mode:"closed"});try{let t=new CSSStyleSheet;t.replaceSync(F),n.adoptedStyleSheets=[t]}catch{let t=document.createElement("style");t.textContent=F,n.append(t)}let r=s("div","ui"),i=s("button","fab");i.type="button",i.setAttribute("aria-label","Leave feedback");let d=s("span","badge");d.hidden=!0,i.append(re("M12 5v14M5 12h14"),d);let l=s("div","bar"),c=s("button","","Cancel");c.type="button",l.append(s("span","","Tap an element"),c);let p=s("div","bar toast");p.setAttribute("role","status");let h=s("span","");p.append(re("M5 12.5l4.5 4.5L19 7.5"),h);let m=s("div","highlight"),w=s("div","tag"),g=s("div","sheet"),L=s("div","selected","Selected: "),I=s("span","");L.append(I);let f=s("textarea","");f.placeholder="What is wrong here?",f.setAttribute("aria-label","Feedback note"),f.maxLength=4e3;let v=s("div","error");v.setAttribute("role","alert");let B=s("div","actions"),M=s("button","cancel","Cancel");M.type="button";let C=s("button","send","Send");C.type="button",B.append(M,C),g.append(s("div","grabber"),L,f,v,B),r.append(m,w,i,l,p,g),n.append(r);for(let t of["click","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","keydown","keyup","keypress","input"])r.addEventListener(t,o=>o.stopPropagation());let u="idle",y=null,j=null,b=!1,S=0,O=0,Z=0;function W(){e.isConnected||document.documentElement.append(e)}W(),new MutationObserver(W).observe(document.documentElement,{childList:!0});function E(){i.hidden=u!=="idle",l.hidden=u!=="select",g.hidden=u!=="note",u!=="idle"&&(p.hidden=!0),d.hidden=S===0,d.textContent=String(S),C.disabled=b||f.value.trim()==="",C.textContent=b?"Sending\u2026":"Send",M.disabled=b,U()}function U(){let t=y!=null?y:j;if(u==="idle"||!t||!t.isConnected){m.hidden=!0,w.hidden=!0;return}let o=t.getBoundingClientRect();m.hidden=!1,m.style.transform=`translate(${o.left-2}px, ${o.top-2}px)`,m.style.width=`${o.width+4}px`,m.style.height=`${o.height+4}px`,w.hidden=!1,w.textContent=Q(t);let a=w.offsetHeight||23,$=o.top-a-6,H=$>=4?$:Math.min(o.bottom+6,window.innerHeight-a-4),de=Math.max(4,Math.min(o.left-2,window.innerWidth-w.offsetWidth-4));w.style.transform=`translate(${de}px, ${H}px)`}function V(){cancelAnimationFrame(O),u!=="idle"&&(U(),O=requestAnimationFrame(V))}function k(t){u=t,t!=="note"&&(y=null,v.hidden=!0),t==="idle"&&(j=null),E(),V(),R()}function q(t){h.textContent=t,p.hidden=!1,clearTimeout(Z),Z=window.setTimeout(()=>{p.hidden=!0},2600)}function z(t){return t.composedPath().includes(e)}function D(t){let o=t.composedPath()[0];return o instanceof Element?o:null}function ae(t){y=t,I.textContent=N(t),k("note");let o=t.getBoundingClientRect(),a=o.bottom-(window.innerHeight-g.offsetHeight-16);a>0&&window.scrollBy({top:Math.min(a,o.top-72),behavior:"smooth"}),window.matchMedia("(pointer: fine)").matches&&f.focus({preventScroll:!0})}window.addEventListener("click",t=>{if(u==="idle"||z(t))return;t.preventDefault(),t.stopImmediatePropagation();let o=D(t);o&&!b&&t.isTrusted&&ae(o)},!0);for(let t of["pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","dblclick","auxclick","contextmenu","submit"]){let o=t==="mousedown"||t==="contextmenu"||t==="submit";window.addEventListener(t,a=>{u==="idle"||z(a)||(a.stopImmediatePropagation(),o&&a.preventDefault())},{capture:!0,passive:!o})}window.addEventListener("mousemove",t=>{u==="select"&&(j=z(t)?null:D(t))},!0),window.addEventListener("keydown",t=>{t.key==="Escape"&&u!=="idle"&&!b&&k("idle")},!0);let x=window.visualViewport;function R(){if(!x)return;let t=Math.max(0,window.innerHeight-x.height-x.offsetTop);g.style.bottom=`${t}px`}x==null||x.addEventListener("resize",R),x==null||x.addEventListener("scroll",R);function X(t,o){o&&t<S&&u==="idle"&&q("Resolved by your agent"),S=t,E()}async function G(){try{let t=await fetch("/__tapnote/status",{credentials:"same-origin"});if(!t.ok)return;let o=await t.json();typeof o.pending=="number"&&X(o.pending,!0)}catch{}}async function se(){var o;let t=f.value.trim();if(!(!y||!t||b)){b=!0,v.hidden=!0,E();try{let a=await fetch("/__tapnote/feedback",{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json"},body:JSON.stringify(oe(y,t))});if(!a.ok){let H={403:"this device is no longer paired, scan the QR code again",429:"too much feedback at once, wait a minute"};throw new Error((o=H[a.status])!=null?o:`server replied ${a.status}`)}let $=await a.json();b=!1,f.value="",f.blur(),k("idle"),X(typeof $.pending=="number"?$.pending:S+1,!1),q("Sent to your agent")}catch(a){b=!1,v.textContent=`Could not send: ${a instanceof Error?a.message:"network error"}.`,v.hidden=!1,E()}}}let T=(t,o)=>t.addEventListener("click",a=>{a.isTrusted&&o()});T(i,()=>k("select")),T(c,()=>k("idle")),T(M,()=>{f.blur(),k("idle")}),T(C,()=>{se()}),f.addEventListener("input",E),p.hidden=!0,E(),G(),window.setInterval(()=>{S>0&&document.visibilityState==="visible"&&G()},ge)}he();})();
