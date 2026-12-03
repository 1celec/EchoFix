// Vencord d07030c
// Standalone: false
// Platform: win32
// Updater Disabled: false
"use strict";var _n=Object.create;var qe=Object.defineProperty;var Ln=Object.getOwnPropertyDescriptor;var Gn=Object.getOwnPropertyNames;var Nn=Object.getPrototypeOf,Fn=Object.prototype.hasOwnProperty;var k=(t,e,r)=>()=>{if(r)throw r[0];try{return t&&(e=t(t=0)),e}catch(n){throw r=[n],n}};var J=(t,e)=>{for(var r in e)qe(t,r,{get:e[r],enumerable:!0})},dr=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Gn(e))!Fn.call(t,i)&&i!==r&&qe(t,i,{get:()=>e[i],enumerable:!(n=Ln(e,i))||n.enumerable});return t};var yt=(t,e,r)=>(r=t!=null?_n(Nn(t)):{},dr(e||!t||!t.__esModule?qe(r,"default",{value:t,enumerable:!0}):r,t)),St=t=>dr(qe({},"__esModule",{value:!0}),t);var c=k(()=>{"use strict"});var Pe=k(()=>{"use strict";c()});function Ge(t){return async function(){try{return{ok:!0,value:await t(...arguments)}}catch(e){return{ok:!1,error:e instanceof Error?{...e,message:e.message,name:e.name,stack:e.stack}:e}}}}var hr=k(()=>{"use strict";c()});var Wn={};function xe(...t){let e={cwd:yr};return Et?wt("flatpak-spawn",["--host","git",...t],e):wt("git",t,e)}async function Un(){return(await xe("remote","get-url","origin")).stdout.trim().replace(/git@(.+):/,"https://$1/").replace(/\.git$/,"")}async function Vn(){await xe("fetch");let t=(await xe("branch","--show-current")).stdout.trim();if(!((await xe("ls-remote","origin",t)).stdout.length>0))return[];let n=(await xe("log",`HEAD...origin/${t}`,"--pretty=format:%an/%h/%s")).stdout.trim();return n?n.split(`
`).map(i=>{let[o,s,...a]=i.split("/");return{hash:s,author:o,message:a.join("/").split(`
`)[0]}}):[]}async function jn(){return(await xe("pull")).stdout.includes("Fast-forward")}async function zn(){return!(await wt(Et?"flatpak-spawn":"node",Et?["--host","node","scripts/build/build.mjs"]:["scripts/build/build.mjs"],{cwd:yr})).stderr.includes("Build failed")}var mr,Ne,vr,gr,yr,wt,Et,Sr=k(()=>{"use strict";c();Pe();mr=require("child_process"),Ne=require("electron"),vr=require("path"),gr=require("util");hr();yr=(0,vr.join)(__dirname,".."),wt=(0,gr.promisify)(mr.execFile),Et=!1;Ne.ipcMain.handle("VencordGetRepo",Ge(Un));Ne.ipcMain.handle("VencordGetUpdates",Ge(Vn));Ne.ipcMain.handle("VencordUpdate",Ge(jn));Ne.ipcMain.handle("VencordBuild",Ge(zn))});var xt,wr,Fe,Er=k(()=>{"use strict";c();xt=Symbol("SettingsStore.isProxy"),wr=Symbol("SettingsStore.getRawTarget"),Fe=class{pathListeners=new Map;prefixListeners=new Map;globalListeners=new Set;proxyContexts=new WeakMap;proxyHandler=(()=>{let e=this;return{get(r,n,i){if(n===xt)return!0;if(n===wr)return r;let o=Reflect.get(r,n,i),s=e.proxyContexts.get(r);if(s==null)return o;let{root:a,path:u}=s;if(!(n in r)&&e.getDefaultValue!=null&&(o=e.getDefaultValue({target:r,key:n,root:a,path:u})),typeof o=="object"&&o!==null&&!o[xt]){let l=`${u}${u&&"."}${n}`;return e.makeProxy(o,a,l)}return o},set(r,n,i){if(i?.[xt]&&(i=i[wr]),r[n]===i)return!0;if(!Reflect.set(r,n,i))return!1;let o=e.proxyContexts.get(r);if(o==null)return!0;let{root:s,path:a}=o,u=`${a}${a&&"."}${n}`;return e.notifyListeners(u,i,s),!0},deleteProperty(r,n){if(!Reflect.deleteProperty(r,n))return!1;let i=e.proxyContexts.get(r);if(i==null)return!0;let{root:o,path:s}=i,a=`${s}${s&&"."}${n}`;return e.notifyListeners(a,void 0,o),!0}}})();constructor(e,r={}){this.plain=e,this.store=this.makeProxy(e),Object.assign(this,r)}makeProxy(e,r=e,n=""){return this.proxyContexts.set(e,{root:r,path:n}),new Proxy(e,this.proxyHandler)}notifyPrefixListeners(e,r,n){for(let i=1;i<=r.length;i++){let o=r.slice(0,i).join(".");this.prefixListeners.get(o)?.forEach(s=>s(n,e))}}notifyListeners(e,r,n){let i=e.split(".");if(i.length>3&&i[0]==="plugins"){let o=i.slice(0,3),s=o.join("."),a=o.reduce((u,l)=>u[l],n);this.globalListeners.forEach(u=>u(n,s)),this.pathListeners.get(s)?.forEach(u=>u(a))}else this.globalListeners.forEach(o=>o(n,e));this.pathListeners.get(e)?.forEach(o=>o(r)),this.notifyPrefixListeners(e,i,r)}setData(e,r){if(this.readOnly)throw new Error("SettingsStore is read-only");if(this.plain=e,this.store=this.makeProxy(e),r){let n=e,i=r.split(".");for(let o of i){if(!n){console.warn(`Settings#setData: Path ${r} does not exist in new data. Not dispatching update`);return}n=n[o]}this.pathListeners.get(r)?.forEach(o=>o(n)),this.notifyPrefixListeners(r,i,n)}this.markAsChanged()}addGlobalChangeListener(e){this.globalListeners.add(e)}addChangeListener(e,r){let n=this.pathListeners.get(e)??new Set;n.add(r),this.pathListeners.set(e,n)}addPrefixChangeListener(e,r){let n=this.prefixListeners.get(e)??new Set;n.add(r),this.prefixListeners.set(e,n)}removeGlobalChangeListener(e){this.globalListeners.delete(e)}removeChangeListener(e,r){let n=this.pathListeners.get(e);n&&(n.delete(r),n.size||this.pathListeners.delete(e))}removePrefixChangeListener(e,r){let n=this.prefixListeners.get(e);n&&(n.delete(r),n.size||this.prefixListeners.delete(e))}markAsChanged(){this.globalListeners.forEach(e=>e(this.plain,""))}}});function Tt(t,e){for(let r in e){let n=e[r];typeof n=="object"&&!Array.isArray(n)?(t[r]??={},Tt(t[r],n)):t[r]??=n}return t}var Ir=k(()=>{"use strict";c()});var Pr,te,Je,le,re,Te,Ct,Dt,xr,Ke,Ce=k(()=>{"use strict";c();Pr=require("electron"),te=require("path"),Je=process.env.VENCORD_USER_DATA_DIR??(process.env.DISCORD_USER_DATA_DIR?(0,te.join)(process.env.DISCORD_USER_DATA_DIR,"..","VencordData"):(0,te.join)(Pr.app.getPath("userData"),"..","Vencord")),le=(0,te.join)(Je,"settings"),re=(0,te.join)(Je,"themes"),Te=(0,te.join)(le,"quickCss.css"),Ct=(0,te.join)(le,"settings.json"),Dt=(0,te.join)(le,"native-settings.json"),xr=["https:","http:","steam:","spotify:","com.epicgames.launcher:","tidal:","itunes:"],Ke=process.argv.includes("--vanilla")});function Tr(t,e){try{return JSON.parse((0,ue.readFileSync)(e,"utf-8"))}catch(r){return r?.code!=="ENOENT"&&console.error(`Failed to read ${t} settings`,r),{}}}var $t,ue,C,Jn,Cr,F,K=k(()=>{"use strict";c();Pe();Er();Ir();$t=require("electron"),ue=require("fs");Ce();(0,ue.mkdirSync)(le,{recursive:!0});C=new Fe(Tr("renderer",Ct));C.addGlobalChangeListener(()=>{try{(0,ue.writeFileSync)(Ct,JSON.stringify(C.plain,null,4))}catch(t){console.error("Failed to write renderer settings",t)}});$t.ipcMain.on("VencordGetSettings",t=>t.returnValue=C.plain);$t.ipcMain.handle("VencordSetSettings",(t,e,r)=>{C.setData(e,r)});Jn={plugins:{},customCspRules:{}},Cr=Tr("native",Dt);Tt(Cr,Jn);F=new Fe(Cr);F.addGlobalChangeListener(()=>{try{(0,ue.writeFileSync)(Dt,JSON.stringify(F.plain,null,4))}catch(t){console.error("Failed to write native settings",t)}})});function Pn(t,e,r){let n=e;if(e in t)return void r(t[n]);Object.defineProperty(t,e,{set(i){delete t[n],t[n]=i,r(i)},configurable:!0,enumerable:!1})}var xn=k(()=>{"use strict";c()});var So={};function yo(t,e){let r=t.slice(4).split(".").map(Number),n=e.slice(4).split(".").map(Number);for(let i=0;i<n.length;i++){if(r[i]>n[i])return!0;if(r[i]<n[i])return!1}return!1}function Tn(){if(!process.env.DISABLE_UPDATER_AUTO_PATCHING)try{let t=(0,G.dirname)(process.execPath),e=(0,G.basename)(t),r=(0,G.join)(t,".."),n=(0,B.readdirSync)(r).reduce((l,p)=>p.startsWith("app-")&&yo(p,l)?p:l,e);if(n===e)return;let i=(0,G.join)(r,e,"resources"),o=(0,G.join)(i,"app.asar"),s=(0,G.join)(r,n,"resources"),a=(0,G.join)(s,"app.asar"),u=(0,G.join)(s,"_app.asar");if(!(0,B.existsSync)(o)||!(0,B.existsSync)(a)||(0,B.existsSync)(u))return;console.info(`[Vencord] Detected Host Update (${e} -> ${n}). Repatching...`),(0,B.renameSync)(a,u),(0,B.copyFileSync)(o,a)}catch(t){console.error("[Vencord] Failed to repatch latest host update",t)}}var Cn,rr,B,G,Dn=k(()=>{"use strict";c();Cn=require("electron"),rr=yt(require("events")),B=require("original-fs"),G=require("path");rr.default.prototype.emit=new Proxy(rr.default.prototype.emit,{apply(t,e,r){return r[0]==="host-updated"&&Tn(),Reflect.apply(t,e,r)}}),Cn.app.on("before-quit",Tn)});var Po={};var N,ae,wo,Eo,nr,Io,$n=k(()=>{"use strict";c();xn();N=yt(require("electron")),ae=require("path");K();Ce();console.log("[Vencord] Starting up...");wo=require.main.filename,Eo=require.main.path.endsWith("app.asar")?"_app.asar":"app.asar",nr=(0,ae.join)((0,ae.dirname)(wo),"..",Eo),Io=require((0,ae.join)(nr,"package.json"));require.main.filename=(0,ae.join)(nr,Io.main);N.app.setAppPath(nr);if(Ke)console.log("[Vencord] Running in vanilla mode. Not loading Vencord");else{let t=C.store;if(Dn(),t.winCtrlQ){let n=N.Menu.buildFromTemplate;N.Menu.buildFromTemplate=function(i){if(i[0]?.label==="&File"){let{submenu:o}=i[0];Array.isArray(o)&&o.push({label:"Quit (Hidden)",visible:!1,acceleratorWorksWhenHidden:!0,accelerator:"Control+Q",click:()=>N.app.quit()})}return n.call(this,i)}}class e extends N.default.BrowserWindow{constructor(i){if(!i?.webPreferences?.preload||!i.title){super(i);return}let{nativeTitleBar:o,disableMinSize:s,transparent:a,macosVibrancyStyle:u,windowsMaterial:l}=t,p=i.webPreferences.preload;i.webPreferences.preload=(0,ae.join)(__dirname,"preload.js"),i.webPreferences.sandbox=!1,o&&delete i.frame,s&&(i.minWidth=0,i.minHeight=0),a&&(i.transparent=!0,i.backgroundColor="#00000000"),l&&l!=="none"&&(i.backgroundMaterial=l,i.backgroundColor="#00000000"),process.env.DISCORD_PRELOAD=p,super(i),s&&(this.setMinimumSize=(f,d)=>{})}}Object.assign(e,N.default.BrowserWindow),Object.defineProperty(e,"name",{value:"BrowserWindow",configurable:!0});let r=require.resolve("electron");delete require.cache[r].exports,require.cache[r].exports={...N.default,BrowserWindow:e},Pn(global,"appSettings",n=>{n.set("DANGEROUS_ENABLE_DEVTOOLS_ONLY_ENABLE_IF_YOU_KNOW_WHAT_YOURE_DOING",!0)}),process.env.DATA_DIR=(0,ae.join)(N.app.getPath("userData"),"..","Vencord")}console.log("[Vencord] Loading original Discord app.asar");require(require.main.filename)});c();c();c();Sr();c();Pe();var Vt=require("electron");c();var It={};J(It,{initDevtoolsOpenEagerLoad:()=>Bn});c();function Bn(t){let e=()=>t.sender.executeJavaScript("Vencord.Plugins.plugins.ConsoleShortcuts.eagerLoad(true)");t.sender.isDevToolsOpened()?e():t.sender.once("devtools-opened",()=>e())}var Pt={};J(Pt,{saveAttachment:()=>Hn});c();var qn=new Set(["cdn.discordapp.com","media.discordapp.net"]);async function Hn(t,e){let r=new URL(e),{hostname:n,protocol:i}=r;if(!qn.has(n))throw new Error(`Disallowed host: ${n}`);if(i!=="https:")throw new Error(`Disallowed protocol: ${i}`);t.sender.downloadURL(e)}var $r={};c();K();var Qe=require("electron"),Ye=[];function Dr(){let t=[];for(let e=Ye.length-1;e>=0;e--){let{processId:r,routingId:n}=Ye[e],i=Qe.webFrameMain.fromId(r,n);if(!i){Ye.splice(e,1);continue}t.push(i)}return t}Qe.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{if(n.url.startsWith("https://open.spotify.com/embed/")){Dr();let{routingId:i,processId:o}=n;Ye.push({routingId:i,processId:o});let s=C.store.plugins?.FixSpotifyEmbeds;if(!s?.enabled)return;n.executeJavaScript(`
                    globalThis._vcVolume = ${s.volume/100};
                    const original = Audio.prototype.play;
                    Audio.prototype.play = function() {
                        this.volume = _vcVolume;
                        return original.apply(this, arguments);
                    }
                `)}})})});C.addChangeListener("plugins.FixSpotifyEmbeds.volume",t=>{try{Dr().forEach(e=>e.executeJavaScript(`globalThis._vcVolume = ${t/100}`))}catch(e){console.error("FixSpotifyEmbeds: Failed to update volume",e)}});var Rr={};c();K();var Ar=require("electron");Ar.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{if(n.url.startsWith("https://www.youtube.com/")){if(!C.store.plugins?.FixYoutubeEmbeds?.enabled)return;n.executeJavaScript(`
                new MutationObserver(() => {
                    if(
                        document.querySelector('div.ytp-error-content-wrap-subreason a[href*="www.youtube.com/watch?v="]')
                    ) location.reload()
                }).observe(document.body, { childList: true, subtree:true });
                `)}})})});var At={};J(At,{resolveRedirect:()=>Yn});c();var br=require("https"),Kn=/^https:\/\/(spotify\.link|s\.team)\/.+$/;function Mr(t){return new Promise((e,r)=>{let n=(0,br.request)(new URL(t),{method:"HEAD"},i=>{e(i.headers.location?Mr(i.headers.location):t)});n.on("error",r),n.end()})}async function Yn(t,e){return Kn.test(e)?Mr(e):e}var Rt={};J(Rt,{makeDeeplTranslateRequest:()=>Qn,makeKagiTranslateRequest:()=>Zn});c();async function Qn(t,e,r,n){let i=e?"https://api.deepl.com/v2/translate":"https://api-free.deepl.com/v2/translate";try{let o=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`DeepL-Auth-Key ${r}`},body:n}),s=await o.text();return{status:o.status,data:s}}catch(o){return{status:-1,data:String(o)}}}async function Zn(t,e,r,n,i){let o="https://translate.kagi.com/api/translate";try{let s=await fetch(o,{method:"POST",headers:{"Content-Type":"application/json",Cookie:`kagi_session=${e}`},body:JSON.stringify({text:r,from:n,to:i,model:"standard"})}),a=await s.json();return{status:s.status,data:a}}catch(s){return{status:-1,data:String(s)}}}var bt={};J(bt,{readRecording:()=>Xn});c();var Or=require("electron"),Ze=require("fs/promises"),Ue=require("path");async function Xn(t,e){e=(0,Ue.normalize)(e);let r=(0,Ue.basename)(e),n=(0,Ue.normalize)(Or.app.getPath("userData")+"/");if(!/^\d*recording\.ogg$/.test(r)||!e.startsWith(n))return null;try{let i=await(0,Ze.readFile)(e);return(0,Ze.rm)(e).catch(()=>{}),new Uint8Array(i.buffer)}catch{return null}}var Mt={};J(Mt,{closeSocket:()=>ti,sendToOverlay:()=>ei});c();var kr=require("dgram"),Xe=null;function ei(t,e){e.messageType=e.type;let r=JSON.stringify(e);Xe??=(0,kr.createSocket)("udp4"),Xe.send(r,42069,"127.0.0.1")}function ti(){Xe?.close(),Xe=null}var Lr={};c();K();var _r=require("electron");c();var Ot=`"use strict";(()=>{if(window.adguardInjected)return;window.adguardInjected=!0;const c=["#__ffYoutube1","#__ffYoutube2","#__ffYoutube3","#__ffYoutube4","#feed-pyv-container","#feedmodule-PRO","#homepage-chrome-side-promo","#merch-shelf","#offer-module",'#pla-shelf > ytd-pla-shelf-renderer[class="style-scope ytd-watch"]',"#pla-shelf","#premium-yva","#promo-info","#promo-list","#promotion-shelf","#related > ytd-watch-next-secondary-results-renderer > #items > ytd-compact-promoted-video-renderer.ytd-watch-next-secondary-results-renderer","#search-pva","#shelf-pyv-container","#video-masthead","#watch-branded-actions","#watch-buy-urls","#watch-channel-brand-div","#watch7-branded-banner","#YtKevlarVisibilityIdentifier","#YtSparklesVisibilityIdentifier",".carousel-offer-url-container",".companion-ad-container",".GoogleActiveViewElement",'.list-view[style="margin: 7px 0pt;"]',".promoted-sparkles-text-search-root-container",".promoted-videos",".searchView.list-view",".sparkles-light-cta",".watch-extra-info-column",".watch-extra-info-right",".ytd-carousel-ad-renderer",".ytd-compact-promoted-video-renderer",".ytd-companion-slot-renderer",".ytd-merch-shelf-renderer",".ytd-player-legacy-desktop-watch-ads-renderer",".ytd-promoted-sparkles-text-search-renderer",".ytd-promoted-video-renderer",".ytd-search-pyv-renderer",".ytd-video-masthead-ad-v3-renderer",".ytp-ad-action-interstitial-background-container",".ytp-ad-action-interstitial-slot",".ytp-ad-image-overlay",".ytp-ad-overlay-container",".ytp-ad-progress",".ytp-ad-progress-list",'[class*="ytd-display-ad-"]','[layout*="display-ad-"]','a[href^="http://www.youtube.com/cthru?"]','a[href^="https://www.youtube.com/cthru?"]',"ytd-action-companion-ad-renderer","ytd-banner-promo-renderer","ytd-compact-promoted-video-renderer","ytd-companion-slot-renderer","ytd-display-ad-renderer","ytd-promoted-sparkles-text-search-renderer","ytd-promoted-sparkles-web-renderer","ytd-search-pyv-renderer","ytd-single-option-survey-renderer","ytd-video-masthead-ad-advertiser-info-renderer","ytd-video-masthead-ad-v3-renderer","YTM-PROMOTED-VIDEO-RENDERER"],l=()=>{const e=c;if(!e)return;const t=e.join(", ")+" { display: none!important; }",r=document.createElement("style");r.textContent=t,document.head.appendChild(r)},p=e=>{new MutationObserver(r=>{e(r)}).observe(document.documentElement,{childList:!0,subtree:!0})},a=()=>{const e=document.querySelectorAll("#contents > ytd-rich-item-renderer ytd-display-ad-renderer");e.length!==0&&e.forEach(t=>{if(t.parentNode&&t.parentNode.parentNode){const r=t.parentNode.parentNode;r.localName==="ytd-rich-item-renderer"&&(r.style.display="none")}})},s=()=>{if(document.querySelector(".ad-showing")){const e=document.querySelector("video");e&&e.duration&&(e.currentTime=e.duration,setTimeout(()=>{const t=document.querySelector("button.ytp-ad-skip-button");t&&t.click()},100))}},d=(e,t,r)=>{if(!e)return!1;let n=!1;for(const o in e)e.hasOwnProperty(o)&&o===t?(e[o]=r,n=!0):e.hasOwnProperty(o)&&typeof e[o]=="object"&&d(e[o],t,r)&&(n=!0);return n},i=(e,t)=>{const r=JSON.parse;JSON.parse=(...n)=>{const o=r.apply(this,n);return d(o,e,t),o},Response.prototype.json=new Proxy(Response.prototype.json,{async apply(...n){const o=await Reflect.apply(...n);return d(o,e,t),o}})};i("adPlacements",[]),i("playerAds",[]),l(),a(),s(),p(()=>{a(),s()})})();
`;_r.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{C.store.plugins?.YoutubeAdblock?.enabled&&(n.url.includes("youtube.com/embed/")?n.executeJavaScript(Ot):n.parent?.url.includes("youtube.com/embed/")&&n.parent.executeJavaScript(Ot))})})});var _t={};J(_t,{openRecordingsFolder:()=>ni,saveRecording:()=>ri});c();var et=require("electron"),Ve=require("fs"),kt=require("path");function Gr(){return(0,kt.join)(et.app.getPath("appData"),"Vencord","CamRecord")}async function ri(t,e,r){try{let n=Gr();(0,Ve.mkdirSync)(n,{recursive:!0});let i=String(r||"recording").replace(/[\\/:*?"<>|\u0000-\u001f]/g,"_").trim().slice(0,80);i||(i="recording"),/\.webm$/i.test(i)||(i+=".webm");let o=(0,kt.join)(n,i);return(0,Ve.writeFileSync)(o,Buffer.from(e)),{ok:!0,file:o,size:e.length}}catch(n){return{ok:!1,error:n.message}}}async function ni(t){let e=Gr();try{return(0,Ve.mkdirSync)(e,{recursive:!0}),await et.shell.openPath(e),{ok:!0,dir:e}}catch(r){return{ok:!1,error:r.message}}}var Gt={};J(Gt,{dispose:()=>gi,fix:()=>hi,ping:()=>pi,restart:()=>yi,scan:()=>vi,status:()=>di,undo:()=>mi});c();var Nr=require("child_process"),tt=require("electron"),ie=require("fs"),je=require("path");c();var Lt=`# EchoFix bridge
$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false) } catch { }

$script:AudioSource = @'
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.InteropServices;

namespace EchoFix
{
    public class EndpointInfo
    {
        public string Id;
        public string Name;
        public bool IsDefault;
    }

    public class SessionInfo
    {
        public uint Pid;
        public string Process = "";
        public string Display = "";
        public bool Muted;
    }

    public static class Audio
    {
        [ComImport, Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")]
        private class MMDeviceEnumeratorComObject { }

        private enum EDataFlow { eRender = 0, eCapture = 1, eAll = 2 }
        private enum ERole { eConsole = 0, eMultimedia = 1, eCommunications = 2 }

        [Flags]
        private enum DEVICE_STATE : uint
        {
            ACTIVE = 0x1, DISABLED = 0x2, NOTPRESENT = 0x4, UNPLUGGED = 0x8, ALL = 0xF
        }

        private const int STGM_READ = 0;
        private const int CLSCTX_ALL = 23;
        private const ushort VT_LPWSTR = 31;

        [StructLayout(LayoutKind.Sequential)]
        private struct PROPERTYKEY
        {
            public Guid fmtid;
            public int pid;
        }

        // PROPVARIANT is 24 bytes on x64 (8 header + 16 union) and 16 on x86.
        // Declaring 24 is exact on x64 and merely oversized on x86, so the native
        // side can never write past our buffer.
        [StructLayout(LayoutKind.Explicit, Size = 24)]
        private struct PROPVARIANT
        {
            [FieldOffset(0)] public ushort vt;
            [FieldOffset(8)] public IntPtr pointer;
        }

        [ComImport, Guid("886d8eeb-8cf2-4446-8d02-cdba1dbdcf99"),
         InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface IPropertyStore
        {
            [PreserveSig] int GetCount(out int cProps);
            [PreserveSig] int GetAt(int iProp, out PROPERTYKEY pkey);
            [PreserveSig] int GetValue(ref PROPERTYKEY key, out PROPVARIANT pv);
            [PreserveSig] int SetValue(ref PROPERTYKEY key, ref PROPVARIANT pv);
            [PreserveSig] int Commit();
        }

        [ComImport, Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"),
         InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface IMMDeviceEnumerator
        {
            [PreserveSig] int EnumAudioEndpoints(EDataFlow dataFlow, DEVICE_STATE stateMask, out IMMDeviceCollection devices);
            [PreserveSig] int GetDefaultAudioEndpoint(EDataFlow dataFlow, ERole role, out IMMDevice endpoint);
            [PreserveSig] int GetDevice([MarshalAs(UnmanagedType.LPWStr)] string id, out IMMDevice device);
            [PreserveSig] int RegisterEndpointNotificationCallback(IntPtr client);
            [PreserveSig] int UnregisterEndpointNotificationCallback(IntPtr client);
        }

        [ComImport, Guid("0BD7A1BE-7A1A-44DB-8397-CC5392387B5E"),
         InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface IMMDeviceCollection
        {
            [PreserveSig] int GetCount(out int devices);
            [PreserveSig] int Item(int nDevice, out IMMDevice device);
        }

        [ComImport, Guid("D666063F-1587-4E43-81F1-B948E807363F"),
         InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface IMMDevice
        {
            [PreserveSig] int Activate(ref Guid iid, int clsCtx, IntPtr activationParams,
                [MarshalAs(UnmanagedType.IUnknown)] out object iface);
            [PreserveSig] int OpenPropertyStore(int stgmAccess, out IPropertyStore properties);
            [PreserveSig] int GetId([MarshalAs(UnmanagedType.LPWStr)] out string id);
            [PreserveSig] int GetState(out DEVICE_STATE state);
        }

        [ComImport, Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"),
         InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface IAudioSessionManager2
        {
            [PreserveSig] int GetAudioSessionControl(IntPtr audioSessionGuid, int streamFlags, out IntPtr sessionControl);
            [PreserveSig] int GetSimpleAudioVolume(IntPtr audioSessionGuid, int streamFlags, out IntPtr audioVolume);
            [PreserveSig] int GetSessionEnumerator(out IAudioSessionEnumerator sessionEnum);
            [PreserveSig] int RegisterSessionNotification(IntPtr sessionNotification);
            [PreserveSig] int UnregisterSessionNotification(IntPtr sessionNotification);
            [PreserveSig] int RegisterDuckNotification(IntPtr sessionId, IntPtr duckNotification);
            [PreserveSig] int UnregisterDuckNotification(IntPtr duckNotification);
        }

        [ComImport, Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"),
         InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface IAudioSessionEnumerator
        {
            [PreserveSig] int GetCount(out int sessionCount);
            [PreserveSig] int GetSession(int index, out IAudioSessionControl2 session);
        }

        [ComImport, Guid("BFB7FF88-7239-4FC9-8FA2-07C950BE9C6D"),
         InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface IAudioSessionControl2
        {
            [PreserveSig] int GetState(out int state);
            [PreserveSig] int GetDisplayName([MarshalAs(UnmanagedType.LPWStr)] out string name);
            [PreserveSig] int SetDisplayName([MarshalAs(UnmanagedType.LPWStr)] string value, IntPtr eventContext);
            [PreserveSig] int GetIconPath([MarshalAs(UnmanagedType.LPWStr)] out string path);
            [PreserveSig] int SetIconPath([MarshalAs(UnmanagedType.LPWStr)] string value, IntPtr eventContext);
            [PreserveSig] int GetGroupingParam(out Guid groupingParam);
            [PreserveSig] int SetGroupingParam(ref Guid groupingParam, IntPtr eventContext);
            [PreserveSig] int RegisterAudioSessionNotification(IntPtr newNotifications);
            [PreserveSig] int UnregisterAudioSessionNotification(IntPtr newNotifications);
            [PreserveSig] int GetSessionIdentifier([MarshalAs(UnmanagedType.LPWStr)] out string retVal);
            [PreserveSig] int GetSessionInstanceIdentifier([MarshalAs(UnmanagedType.LPWStr)] out string retVal);
            [PreserveSig] int GetProcessId(out uint retVal);
            [PreserveSig] int IsSystemSoundsSession();
            [PreserveSig] int SetDuckingPreference(bool optOut);
        }

        [ComImport, Guid("87CE5498-68D6-44E5-9215-6DA47EF883D8"),
         InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
        private interface ISimpleAudioVolume
        {
            [PreserveSig] int SetMasterVolume(float level, IntPtr eventContext);
            [PreserveSig] int GetMasterVolume(out float level);
            [PreserveSig] int SetMute(bool mute, IntPtr eventContext);
            [PreserveSig] int GetMute(out bool mute);
        }

        private static IMMDeviceEnumerator CreateEnumerator()
        {
            return (IMMDeviceEnumerator)(object)new MMDeviceEnumeratorComObject();
        }

        public static string GetDefaultRenderId()
        {
            IMMDeviceEnumerator en = null;
            IMMDevice dev = null;
            try
            {
                en = CreateEnumerator();
                if (en.GetDefaultAudioEndpoint(EDataFlow.eRender, ERole.eMultimedia, out dev) != 0) return "";
                string id;
                dev.GetId(out id);
                return id == null ? "" : id;
            }
            catch { return ""; }
            finally
            {
                if (dev != null) Marshal.ReleaseComObject(dev);
                if (en != null) Marshal.ReleaseComObject(en);
            }
        }

        private static string GetFriendlyName(IMMDevice dev)
        {
            IPropertyStore store = null;
            try
            {
                if (dev.OpenPropertyStore(STGM_READ, out store) != 0 || store == null) return "";
                PROPERTYKEY key = new PROPERTYKEY();
                key.fmtid = new Guid("a45c254e-df1c-4efd-8020-67d146a850e0");
                key.pid = 14;
                PROPVARIANT pv;
                if (store.GetValue(ref key, out pv) != 0) return "";
                if (pv.vt == VT_LPWSTR && pv.pointer != IntPtr.Zero)
                {
                    string s = Marshal.PtrToStringUni(pv.pointer);
                    Marshal.FreeCoTaskMem(pv.pointer);
                    return s == null ? "" : s;
                }
                return "";
            }
            catch { return ""; }
            finally
            {
                if (store != null) Marshal.ReleaseComObject(store);
            }
        }

        public static List<EndpointInfo> GetRenderEndpoints()
        {
            List<EndpointInfo> list = new List<EndpointInfo>();
            string defId = GetDefaultRenderId();
            IMMDeviceEnumerator en = null;
            IMMDeviceCollection col = null;
            try
            {
                en = CreateEnumerator();
                if (en.EnumAudioEndpoints(EDataFlow.eRender, DEVICE_STATE.ACTIVE, out col) != 0) return list;
                int count;
                col.GetCount(out count);
                for (int i = 0; i < count; i++)
                {
                    IMMDevice dev = null;
                    try
                    {
                        if (col.Item(i, out dev) != 0 || dev == null) continue;
                        string id;
                        dev.GetId(out id);
                        EndpointInfo info = new EndpointInfo();
                        info.Id = id == null ? "" : id;
                        info.Name = GetFriendlyName(dev);
                        info.IsDefault = (info.Id == defId);
                        list.Add(info);
                    }
                    finally
                    {
                        if (dev != null) Marshal.ReleaseComObject(dev);
                    }
                }
            }
            catch { }
            finally
            {
                if (col != null) Marshal.ReleaseComObject(col);
                if (en != null) Marshal.ReleaseComObject(en);
            }
            return list;
        }

        private static IAudioSessionManager2 GetSessionManager(string deviceId)
        {
            IMMDeviceEnumerator en = null;
            IMMDevice dev = null;
            try
            {
                en = CreateEnumerator();
                if (en.GetDevice(deviceId, out dev) != 0 || dev == null) return null;
                Guid iid = typeof(IAudioSessionManager2).GUID;
                object iface;
                if (dev.Activate(ref iid, CLSCTX_ALL, IntPtr.Zero, out iface) != 0) return null;
                return (IAudioSessionManager2)iface;
            }
            catch { return null; }
            finally
            {
                if (dev != null) Marshal.ReleaseComObject(dev);
                if (en != null) Marshal.ReleaseComObject(en);
            }
        }

        private static string ProcessNameOf(uint pid)
        {
            try
            {
                if (pid == 0) return "System Sounds";
                return Process.GetProcessById((int)pid).ProcessName;
            }
            catch { return "?"; }
        }

        public static List<SessionInfo> GetSessions(string deviceId)
        {
            List<SessionInfo> list = new List<SessionInfo>();
            IAudioSessionManager2 mgr = null;
            IAudioSessionEnumerator sessions = null;
            try
            {
                mgr = GetSessionManager(deviceId);
                if (mgr == null) return list;
                if (mgr.GetSessionEnumerator(out sessions) != 0 || sessions == null) return list;
                int count;
                sessions.GetCount(out count);
                for (int i = 0; i < count; i++)
                {
                    IAudioSessionControl2 ctl = null;
                    try
                    {
                        if (sessions.GetSession(i, out ctl) != 0 || ctl == null) continue;
                        SessionInfo s = new SessionInfo();
                        ctl.GetProcessId(out s.Pid);
                        try { ctl.GetDisplayName(out s.Display); } catch { s.Display = ""; }
                        if (s.Display == null) s.Display = "";
                        s.Process = ProcessNameOf(s.Pid);
                        ISimpleAudioVolume vol = ctl as ISimpleAudioVolume;
                        if (vol != null)
                        {
                            bool muted;
                            vol.GetMute(out muted);
                            s.Muted = muted;
                        }
                        list.Add(s);
                    }
                    finally
                    {
                        if (ctl != null) Marshal.ReleaseComObject(ctl);
                    }
                }
            }
            catch { }
            finally
            {
                if (sessions != null) Marshal.ReleaseComObject(sessions);
                if (mgr != null) Marshal.ReleaseComObject(mgr);
            }
            return list;
        }

        public static int SetMute(string deviceId, IList<uint> pids, bool mute)
        {
            int changed = 0;
            if (pids == null || pids.Count == 0) return 0;
            IAudioSessionManager2 mgr = null;
            IAudioSessionEnumerator sessions = null;
            try
            {
                mgr = GetSessionManager(deviceId);
                if (mgr == null) return 0;
                if (mgr.GetSessionEnumerator(out sessions) != 0 || sessions == null) return 0;
                int count;
                sessions.GetCount(out count);
                for (int i = 0; i < count; i++)
                {
                    IAudioSessionControl2 ctl = null;
                    try
                    {
                        if (sessions.GetSession(i, out ctl) != 0 || ctl == null) continue;
                        uint pid;
                        ctl.GetProcessId(out pid);
                        bool hit = false;
                        for (int p = 0; p < pids.Count; p++)
                        {
                            if (pids[p] == pid) { hit = true; break; }
                        }
                        if (!hit) continue;
                        ISimpleAudioVolume vol = ctl as ISimpleAudioVolume;
                        if (vol == null) continue;
                        bool current;
                        vol.GetMute(out current);
                        if (current == mute) continue;
                        if (vol.SetMute(mute, IntPtr.Zero) == 0) changed++;
                    }
                    finally
                    {
                        if (ctl != null) Marshal.ReleaseComObject(ctl);
                    }
                }
            }
            catch { }
            finally
            {
                if (sessions != null) Marshal.ReleaseComObject(sessions);
                if (mgr != null) Marshal.ReleaseComObject(mgr);
            }
            return changed;
        }
    }
}
'@

# EchoFix bridge: newline-delimited JSON over stdin/stdout.
# The Core Audio wrapper is prepended to this file at build time.

$script:CoreLoaded = $false
$script:DllPath = Join-Path $PSScriptRoot 'EchoFixCore.dll'
try {
    # first run compiles the C# once and caches it as a dll, so later sessions
    # start in ~0.4s instead of waiting ~2s for the compiler every time
    if (-not ('EchoFix.Audio' -as [type])) {
        if (Test-Path $script:DllPath) {
            try { Add-Type -Path $script:DllPath } catch { }
        }
    }
    if (-not ('EchoFix.Audio' -as [type])) {
        try { Add-Type -TypeDefinition $script:AudioSource -Language CSharp -OutputAssembly $script:DllPath } catch { }
    }
    if (-not ('EchoFix.Audio' -as [type])) {
        Add-Type -TypeDefinition $script:AudioSource -Language CSharp
    }
    $script:CoreLoaded = $true
} catch {
    [Console]::Out.WriteLine('{"id":0,"ok":false,"error":"Add-Type failed: ' + ($_.Exception.Message -replace '"', "'" -replace '[\\r\\n]', ' ') + '"}')
    [Console]::Out.Flush()
    exit 1
}

function New-Cfg($raw) {
    $cfg = @{
        sonarPattern = 'Sonar - Microphone'
        muteSonar    = $true
        mutePhysical = $false
    }
    if ($raw) {
        if ($null -ne $raw.sonarPattern -and "$($raw.sonarPattern)".Trim() -ne '') { $cfg.sonarPattern = "$($raw.sonarPattern)".Trim() }
        if ($null -ne $raw.muteSonar) { $cfg.muteSonar = [bool]$raw.muteSonar }
        if ($null -ne $raw.mutePhysical) { $cfg.mutePhysical = [bool]$raw.mutePhysical }
    }
    return $cfg
}

function Get-DiscordPids([string]$deviceId) {
    $pids = New-Object 'System.Collections.Generic.List[uint32]'
    foreach ($s in [EchoFix.Audio]::GetSessions($deviceId)) {
        if ($s.Process -like 'Discord*' -and -not $pids.Contains($s.Pid)) { $pids.Add($s.Pid) }
    }
    return , $pids
}

function Get-Targets($cfg) {
    $eps = @([EchoFix.Audio]::GetRenderEndpoints())
    $out = New-Object 'System.Collections.Generic.List[object]'
    $seen = @{}

    if ($cfg.muteSonar -and $cfg.sonarPattern) {
        foreach ($e in $eps) {
            if ($e.Name -like "*$($cfg.sonarPattern)*" -and -not $seen.ContainsKey($e.Id)) {
                $seen[$e.Id] = $true
                $out.Add(@{ Id = $e.Id; Name = $e.Name; IsDefault = $e.IsDefault })
            }
        }
    }
    if ($cfg.mutePhysical) {
        foreach ($e in $eps) {
            if ($e.IsDefault -and -not $seen.ContainsKey($e.Id)) {
                $seen[$e.Id] = $true
                $out.Add(@{ Id = $e.Id; Name = $e.Name; IsDefault = $e.IsDefault })
            }
        }
    }
    return $out
}

# Enumerating every endpoint costs a few dozen milliseconds, so the resolved
# target list is reused briefly instead of being rebuilt on every poll.
$script:TargetCacheAt = [datetime]::MinValue
$script:TargetCacheKey = ''
$script:TargetCacheVal = $null

function Get-TargetsCached($cfg) {
    $key = "$($cfg.muteSonar)|$($cfg.mutePhysical)|$($cfg.sonarPattern)"
    if ($script:TargetCacheKey -eq $key -and ((Get-Date) - $script:TargetCacheAt).TotalSeconds -lt 8) {
        return $script:TargetCacheVal
    }
    $value = Get-Targets $cfg
    $script:TargetCacheVal = $value
    $script:TargetCacheKey = $key
    $script:TargetCacheAt = Get-Date
    return $value
}

function Do-Status($cfg) {
    $devices = New-Object 'System.Collections.Generic.List[object]'
    $total = 0
    $muted = 0
    $targets = @(Get-TargetsCached $cfg)
    foreach ($t in $targets) {
        $sessions = New-Object 'System.Collections.Generic.List[object]'
        foreach ($s in [EchoFix.Audio]::GetSessions($t.Id)) {
            if ($s.Process -notlike 'Discord*') { continue }
            $total++
            if ($s.Muted) { $muted++ }
            $sessions.Add(@{ pid = $s.Pid; muted = [bool]$s.Muted })
        }
        $devices.Add(@{ name = $t.Name; isDefault = [bool]$t.IsDefault; sessions = $sessions })
    }
    $fixed = $null
    if ($total -gt 0) { $fixed = ($muted -eq $total) }
    return @{
        fixed       = $fixed
        targets     = $targets.Count
        sessionCount = $total
        mutedCount  = $muted
        devices     = $devices
    }
}

function Do-Fix($cfg) {
    $out = New-Object 'System.Collections.Generic.List[object]'
    $changed = 0
    foreach ($t in (Get-TargetsCached $cfg)) {
        $pids = Get-DiscordPids $t.Id
        $c = 0
        if ($pids.Count -gt 0) { $c = [EchoFix.Audio]::SetMute($t.Id, $pids, $true) }
        $changed += $c
        $out.Add(@{ name = $t.Name; found = $pids.Count; changed = $c })
    }
    return @{ changed = $changed; devices = $out }
}

function Do-Undo($cfg) {
    $out = New-Object 'System.Collections.Generic.List[object]'
    $changed = 0
    foreach ($t in (Get-TargetsCached $cfg)) {
        $pids = Get-DiscordPids $t.Id
        $c = 0
        if ($pids.Count -gt 0) { $c = [EchoFix.Audio]::SetMute($t.Id, $pids, $false) }
        $changed += $c
        $out.Add(@{ name = $t.Name; found = $pids.Count; changed = $c })
    }
    return @{ changed = $changed; devices = $out }
}

function Do-Scan() {
    $out = New-Object 'System.Collections.Generic.List[object]'
    foreach ($e in [EchoFix.Audio]::GetRenderEndpoints()) {
        $apps = New-Object 'System.Collections.Generic.List[object]'
        foreach ($s in [EchoFix.Audio]::GetSessions($e.Id)) {
            $apps.Add(@{ proc = $s.Process; pid = $s.Pid; muted = [bool]$s.Muted })
        }
        $out.Add(@{ name = $e.Name; isDefault = [bool]$e.IsDefault; apps = $apps })
    }
    return , $out
}

function Reply($id, $ok, $data, $err) {
    $o = [ordered]@{ id = $id; ok = $ok }
    if ($null -ne $data) { $o.data = $data }
    if ($err) { $o.error = [string]$err }
    try {
        $json = ConvertTo-Json -InputObject $o -Compress -Depth 12
    } catch {
        $json = '{"id":' + $id + ',"ok":false,"error":"json serialize failed"}'
    }
    [Console]::Out.WriteLine($json)
    [Console]::Out.Flush()
}

[Console]::Out.WriteLine('{"id":0,"ok":true,"event":"ready"}')
[Console]::Out.Flush()

while ($true) {
    $line = [Console]::In.ReadLine()
    if ($null -eq $line) { break }
    if ($line.Trim() -eq '') { continue }

    $id = 0
    try {
        $req = $line | ConvertFrom-Json
        $id = [int]$req.id
        $cfg = New-Cfg $req.cfg
        switch ("$($req.cmd)") {
            'ping' { Reply $id $true @{ pong = $true; pid = $PID } $null }
            'status' { Reply $id $true (Do-Status $cfg) $null }
            'fix' { Reply $id $true (Do-Fix $cfg) $null }
            'undo' { Reply $id $true (Do-Undo $cfg) $null }
            'scan' { Reply $id $true @{ devices = (Do-Scan) } $null }
            default { Reply $id $false $null "unknown cmd: $($req.cmd)" }
        }
    } catch {
        Reply $id $false $null $_.Exception.Message
    }
}
`;var ii="EchoFixBridge.ps1",Fr=4e4,oi=8e3,U=null,fe="",si=0,rt=!1,ne=null,V=null,j=null,pe=new Map;function ai(){return process.env.APPDATA||(0,je.join)(process.env.USERPROFILE||".","AppData","Roaming")}function ci(){let t=(0,je.join)(ai(),"Vencord","EchoFix");try{(0,ie.mkdirSync)(t,{recursive:!0})}catch{}return t}function li(){let t=ci(),e=(0,je.join)(t,ii);try{if((0,ie.readFileSync)(e,"utf8")===Lt)return e}catch{}(0,ie.writeFileSync)(e,Lt,"utf8");try{(0,ie.unlinkSync)((0,je.join)(t,"EchoFixCore.dll"))}catch{}return e}function Ur(t){for(let[,e]of pe)clearTimeout(e.timer),e.reject(new Error(t));pe.clear(),j&&(j(new Error(t)),j=null,V=null)}function ui(t){let e=t.trim();if(!e)return;let r;try{r=JSON.parse(e)}catch{return}if(r.event==="ready"){V&&(V(),V=null,j=null);return}let n=pe.get(r.id);n&&(pe.delete(r.id),clearTimeout(n.timer),r.ok?n.resolve(r.data):n.reject(new Error(r.error||"bridge error")))}function nt(){let t=U;if(U=null,ne=null,rt=!1,fe="",Ur("bridge stopped"),t){try{t.stdin.end()}catch{}try{t.kill()}catch{}}}function fi(){return U&&!U.killed?Promise.resolve():ne||(ne=new Promise((t,e)=>{V=t,j=e;let r;try{r=(0,Nr.spawn)("powershell.exe",["-NoProfile","-ExecutionPolicy","Bypass","-File",li()],{windowsHide:!0,stdio:["pipe","pipe","pipe"]})}catch(n){ne=null,V=null,j=null,e(n);return}U=r,fe="",r.stdout.setEncoding("utf8"),r.stdout.on("data",n=>{fe+=n;let i;for(;(i=fe.indexOf(`
`))!==-1;){let o=fe.slice(0,i);fe=fe.slice(i+1),ui(o)}}),r.stderr.setEncoding("utf8"),r.stderr.on("data",()=>{}),r.on("exit",()=>{U===r&&(U=null,ne=null,rt=!1),Ur("bridge exited")}),r.on("error",n=>{U===r&&(U=null,ne=null),j&&(j(n),j=null,V=null)}),setTimeout(()=>{V&&(V(),V=null,j=null)},Fr)}),ne)}async function De(t,e){await fi();let r=U;if(!r)throw new Error("bridge is not running");let n=++si,i=JSON.stringify({id:n,cmd:t,cfg:e})+`
`,o=rt?oi:Fr;return new Promise((s,a)=>{let u=setTimeout(()=>{pe.delete(n),a(new Error("EchoFix bridge timed out")),nt()},o);pe.set(n,{resolve:s,reject:a,timer:u});try{r.stdin.write(i),rt=!0}catch(l){clearTimeout(u),pe.delete(n),a(l)}})}try{tt.app&&typeof tt.app.on=="function"&&tt.app.on("before-quit",()=>nt())}catch{}function pi(){return De("ping")}function di(t){return De("status",t)}function hi(t){return De("fix",t)}function mi(t){return De("undo",t)}function vi(){return De("scan")}function gi(){nt()}function yi(){return nt(),De("ping")}var Ut={};J(Ut,{abort:()=>$i,bridgePath:()=>ot,devices:()=>xi,level:()=>Di,listOrphans:()=>Ai,openRecording:()=>ki,openReport:()=>Oi,openSessionsFolder:()=>Mi,ping:()=>Pi,purgeRecord:()=>Li,readAudio:()=>bi,recoverOrphan:()=>Ri,revealRecording:()=>_i,shutdown:()=>Gi,start:()=>Ti,stop:()=>Ci});c();var Ft=require("child_process"),Y=require("electron"),g=require("fs"),v=require("path"),it="VoiceJournalBridge.exe",he=null,P=null,$e="",Si=0,de=new Map,Nt=[];try{Y.app&&typeof Y.app.on=="function"&&Y.app.on("before-quit",()=>{try{P?.stdin.end()}catch{}})}catch{}function _(){return process.env.APPDATA||(0,v.join)(process.env.USERPROFILE||".","AppData","Roaming")}function wi(){let t=[(0,v.join)(_(),"Vencord","VoiceJournal",it),(0,v.join)(_(),"VoiceJournal",it)];try{t.push((0,v.join)(__dirname,it)),t.push((0,v.join)(__dirname,"..",it))}catch{}return t}function ot(){for(let t of wi())try{if((0,g.existsSync)(t))return t}catch{}return null}function Ae(t){Nt.push(t),Nt.length>200&&Nt.shift(),console.log("[VoiceJournal/native]",t)}function Vr(t){for(let[,e]of de)clearTimeout(e.timer),e.reject(new Error(t));de.clear()}function Ei(t){if(t=t.trim(),!t)return;let e;try{e=JSON.parse(t)}catch{Ae("stdout: "+t);return}let r=de.get(e.id);r&&(de.delete(e.id),clearTimeout(r.timer),e.ok?r.resolve(e.result):r.reject(new Error(e.error||"bridge error")))}function Ii(){if(P&&!P.killed&&P.exitCode===null)return;let t=ot();if(!t)throw new Error("VoiceJournalBridge.exe \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F. \u0634\u063A\u0651\u0644 build-bridge.bat \u062F\u0627\u062E\u0644 \u0645\u062C\u0644\u062F VoiceJournal\\sys \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.");Ae("spawning "+t),P=(0,Ft.spawn)(t,[],{stdio:["pipe","pipe","pipe"],windowsHide:!0}),P.stdout.setEncoding("utf8"),P.stdout.on("data",e=>{$e+=e;let r;for(;(r=$e.indexOf(`
`))>=0;){let n=$e.slice(0,r);$e=$e.slice(r+1),Ei(n)}}),P.stderr.setEncoding("utf8"),P.stderr.on("data",e=>Ae("stderr: "+e.trim())),P.on("exit",e=>{Ae("exited with "+e),Vr("\u0627\u0646\u0642\u0637\u0639 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0635\u0648\u062A (exit "+e+")"),P=null,$e=""}),P.on("error",e=>{Ae("spawn error: "+e.message),Vr("\u0641\u0634\u0644 \u062A\u0634\u063A\u064A\u0644 \u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0635\u0648\u062A: "+e.message),P=null})}function me(t,e=null,r=2e4){try{Ii()}catch(i){return Promise.reject(i)}let n=++Si;return new Promise((i,o)=>{let s=setTimeout(()=>{de.delete(n),o(new Error("\u0627\u0646\u062A\u0647\u062A \u0645\u0647\u0644\u0629 \u0627\u0644\u0631\u062F \u0639\u0644\u0649 \u0627\u0644\u0623\u0645\u0631: "+t))},r);de.set(n,{resolve:i,reject:o,timer:s});try{P.stdin.write(JSON.stringify({id:n,cmd:t,args:e})+`
`)}catch(a){de.delete(n),clearTimeout(s),o(new Error("\u062A\u0639\u0630\u0651\u0631 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0623\u0645\u0631 \u0644\u0644\u0645\u0633\u0627\u0639\u062F: "+a.message))}})}async function Pi(t){let e=ot();if(!e)return{ok:!1,error:"bridge-missing",exe:null};try{let r=await me("ping",null,1e4);return{ok:!0,exe:e,...r}}catch(r){return{ok:!1,error:r.message,exe:e}}}async function xi(t){try{return{ok:!0,...await me("devices")}}catch(e){return{ok:!1,error:e.message,render:[],capture:[]}}}async function Ti(t,e){try{let r=await me("start",e,3e4);return r&&typeof r.dir=="string"&&(he=r.dir),{ok:!0,...r}}catch(r){return{ok:!1,error:r.message}}}async function Ci(t){try{let e=await me("stop",null,18e4);he=null;let r=0;try{e&&e.file&&(r=(0,g.statSync)(e.file).size)}catch{}return{ok:!0,...e,size:r}}catch(e){return he=null,{ok:!1,error:e.message}}}async function Di(t){try{return{ok:!0,...await me("level",null,8e3)}}catch(e){return{ok:!1,error:e.message}}}async function $i(t){try{let e=await me("abort",null,8e3);return he=null,{ok:!0,...e}}catch(e){return he=null,{ok:!1,error:e.message}}}async function Ai(t){let e=(0,v.join)(_(),"VoiceJournal","sessions"),r=[];try{if(!(0,g.existsSync)(e))return{ok:!0,items:r};for(let n of(0,g.readdirSync)(e))try{let i=(0,v.join)(e,n);if(!(0,g.statSync)(i).isDirectory()||he&&(0,v.resolve)(i)===(0,v.resolve)(he))continue;let o=(0,v.join)(i,"audio.wav"),s=(0,v.join)(i,"audio.mp3"),a=(0,g.existsSync)(o),u=(0,g.existsSync)(s);if(!a&&!u)continue;let l=u&&!a?s:a?o:s,p=0;try{p=(0,g.statSync)(l).size}catch{}if(p<4e3)continue;let f=null;try{f=JSON.parse((0,g.readFileSync)((0,v.join)(i,"meta.json"),"utf8"))}catch{}if(!f)continue;let d=f.partial===!1;if(a&&!d){let I=1/0;try{I=Date.now()-(0,g.statSync)(l).mtimeMs}catch{}if(I<8e3)continue}r.push({sessionId:n,dir:i,file:l,size:p,ready:d,format:l.endsWith(".mp3")?"mp3":"wav",startedAtMs:Number(f?.startedAtMs)||0,durationMs:Number(f?.durationMs)||0,loopDevice:f?.loopDevice||"",micDevice:f?.micDevice||"",mtime:(()=>{try{return(0,g.statSync)(l).mtimeMs}catch{return 0}})()})}catch{}}catch{}return r.sort((n,i)=>(i.startedAtMs||i.mtime)-(n.startedAtMs||n.mtime)),{ok:!0,items:r}}function Ri(t,e){return new Promise(r=>{try{let n=(0,v.resolve)((0,v.join)(_(),"VoiceJournal","sessions")),i=(0,v.resolve)((0,v.join)(n,String(e||"")));if(!(d=>d.toLowerCase().startsWith((n+v.sep).toLowerCase()))(i))return r({ok:!1,error:"\u0645\u0633\u0627\u0631 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D"});if(!(0,g.existsSync)(i))return r({ok:!1,error:"\u0627\u0644\u0645\u062C\u0644\u062F \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F"});let s=ot();if(!s)return r({ok:!1,error:"bridge-missing"});let a=(0,Ft.spawn)(s,["--finalize",i],{windowsHide:!0}),u="",l=!1,p=d=>{l||(l=!0,r(d))};a.stdout.setEncoding("utf8"),a.stdout.on("data",d=>{u+=d}),a.stderr.setEncoding("utf8"),a.stderr.on("data",d=>Ae("finalize stderr: "+d.trim()));let f=setTimeout(()=>{try{a.kill()}catch{}p({ok:!1,error:"\u0627\u0646\u062A\u0647\u062A \u0627\u0644\u0645\u0647\u0644\u0629"})},3e5);a.on("exit",()=>{clearTimeout(f);let d=u.trim().split(`
`).filter(Boolean).pop()||"";try{let I=JSON.parse(d);p({...I,ok:!!I.ok})}catch{p({ok:!1,error:"\u0631\u062F \u063A\u064A\u0631 \u0645\u0641\u0647\u0648\u0645 \u0645\u0646 \u0627\u0644\u0645\u0633\u0627\u0639\u062F"})}}),a.on("error",d=>{clearTimeout(f),p({ok:!1,error:d.message})})}catch(n){r({ok:!1,error:n.message})}})}async function bi(t,e){try{let r=(0,v.join)(_(),"VoiceJournal","sessions"),n=String(e||"");if(!n.startsWith(r))throw new Error("\u0645\u0633\u0627\u0631 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D");if(!(0,g.existsSync)(n))throw new Error("\u0627\u0644\u0645\u0644\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F: "+n);let i=(0,g.statSync)(n).size;if(i>600*1024*1024)throw new Error("\u0627\u0644\u0645\u0644\u0641 \u0643\u0628\u064A\u0631 \u062C\u062F\u0627\u064B (\u0623\u0643\u062B\u0631 \u0645\u0646 600MB)");let o=(0,g.readFileSync)(n);return{ok:!0,size:i,data:new Uint8Array(o)}}catch(r){return{ok:!1,error:r.message}}}async function Mi(t){let e=(0,v.join)(_(),"VoiceJournal","sessions");try{return await Y.shell.openPath(e),{ok:!0,dir:e}}catch(r){return{ok:!1,error:r.message}}}async function Oi(t,e,r){try{let n=(0,v.join)(_(),"VoiceJournal","reports");(0,g.mkdirSync)(n,{recursive:!0});let i=String(r||"report").replace(/[\\/:*?"<>|\u0000-\u001f]/g,"_").trim();i||(i="report"),/\.html?$/i.test(i)||(i+=".html");let o=(0,v.join)(n,i.slice(0,120));(0,g.writeFileSync)(o,String(e||""),"utf8");let s=await Y.shell.openPath(o);return s?{ok:!1,error:s,file:o}:{ok:!0,file:o,size:(0,g.statSync)(o).size}}catch(n){return{ok:!1,error:n.message}}}async function ki(t,e){try{let r=(0,v.join)(_(),"VoiceJournal","sessions"),n=String(e||"");if(!n||!n.startsWith(r))throw new Error("\u0645\u0633\u0627\u0631 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D");if(!(0,g.existsSync)(n))throw new Error("\u0627\u0644\u0645\u0644\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F");let i=await Y.shell.openPath(n);return i?{ok:!1,error:i}:{ok:!0}}catch(r){return{ok:!1,error:r.message}}}async function _i(t,e){try{let r=(0,v.join)(_(),"VoiceJournal","sessions"),n=String(e||"");if(!n||!n.startsWith(r))throw new Error("\u0645\u0633\u0627\u0631 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D");if(!(0,g.existsSync)(n))throw new Error("\u0627\u0644\u0645\u0644\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F");return Y.shell.showItemInFolder(n),{ok:!0}}catch(r){return{ok:!1,error:r.message}}}async function Li(t,e){let r=[],n=[],i=(0,v.resolve)((0,v.join)(_(),"VoiceJournal","sessions")),o=(0,v.resolve)((0,v.join)(_(),"VoiceJournal","reports")),s=l=>(0,v.resolve)(l).startsWith(i+v.sep),a=String(e?.audioPath||"");if(a)try{let l=(0,v.resolve)(a),p=(0,v.dirname)(l);s(p)&&p!==i&&(0,g.existsSync)(p)?((0,g.rmSync)(p,{recursive:!0,force:!0}),r.push(p)):s(l)&&(0,g.existsSync)(l)?((0,g.rmSync)(l,{force:!0}),r.push(l)):n.push(a+" \u2014 \u0645\u0633\u0627\u0631 \u062E\u0627\u0631\u062C \u0645\u062C\u0644\u062F \u0627\u0644\u062A\u0633\u062C\u064A\u0644\u0627\u062A")}catch(l){n.push(a+" \u2014 "+l.message)}let u=String(e?.reportName||"");if(u)try{let l=u.replace(/[\\/:*?"<>|\u0000-\u001f]/g,"_").trim();l&&!/\.html?$/i.test(l)&&(l+=".html");let p=(0,v.join)(o,l.slice(0,120));l&&(0,g.existsSync)(p)&&((0,g.rmSync)(p,{force:!0}),r.push(p))}catch(l){n.push(u+" \u2014 "+l.message)}return{ok:n.length===0,removed:r,failed:n}}async function Gi(t){try{await me("shutdown",null,5e3)}catch{}try{P?.kill()}catch{}return P=null,{ok:!0}}var jr={ConsoleShortcuts:It,DirectFileDownload:Pt,FixSpotifyEmbeds:$r,FixYoutubeEmbeds:Rr,OpenInApp:At,Translate:Rt,VoiceMessages:bt,XSOverlay:Mt,YoutubeAdblock:Lr,CamRecord:_t,EchoFix:Gt,VoiceJournal:Ut};var zr={};for(let[t,e]of Object.entries(jr)){let r=Object.entries(e);if(!r.length)continue;let n=zr[t]={};for(let[i,o]of r){let s=`VencordPluginNative_${t}_${i}`;Vt.ipcMain.handle(s,o),n[i]=s}}Vt.ipcMain.on("VencordGetPluginIpcMethodMap",t=>{t.returnValue=zr});K();c();function jt(t,e=300){let r;return function(...n){clearTimeout(r),r=setTimeout(()=>{t(...n)},e)}}Pe();var S=require("electron"),Q=require("fs"),se=require("fs/promises"),Zr=require("os"),at=require("path");c();K();Pe();var Re=require("electron");c();K();var Wt=require("electron"),L=["connect-src"],b=[...L,"img-src"],Br=["style-src","font-src"],zt=[...b,"media-src"],w=[...b,...Br],Wr=[...w,"script-src","worker-src"],Bt={"http://localhost:*":w,"http://127.0.0.1:*":w,"localhost:*":w,"127.0.0.1:*":w,"*.github.io":w,"github.com":w,"raw.githubusercontent.com":w,"*.gitlab.io":w,"gitlab.com":w,"*.codeberg.page":w,"codeberg.org":w,"*.githack.com":w,"jsdelivr.net":w,"fonts.googleapis.com":Br,"i.imgur.com":b,"i.ibb.co":b,"i.pinimg.com":b,"files.catbox.moe":w,"cdn.discordapp.com":w,"media.discordapp.net":b,"cdnjs.cloudflare.com":Wr,"cdn.jsdelivr.net":Wr,"api.github.com":L,"ws.audioscrobbler.com":L,"musicbrainz.org":L,"*.listenbrainz.org":L,"coverartarchive.org":L,"archive.org":L,"*.archive.org":L,"translate-pa.googleapis.com":L,"*.vencord.dev":b,"manti.vendicated.dev":b,"decor.fieryflames.dev":L,"ugc.decor.fieryflames.dev":b,"sponsor.ajay.app":L,"dearrow-thumb.ajay.app":b,"usrbg.is-hardly.online":b,"icons.duckduckgo.com":b,"*.tenor.com":zt,"*.tenor.co":zt,"*.giphy.com":zt},st=(t,e)=>Object.keys(t).find(r=>r.toLowerCase()===e),Ni=t=>{let e={};return t.split(";").forEach(r=>{let[n,...i]=r.trim().split(/\s+/g);n&&!Object.prototype.hasOwnProperty.call(e,n)&&(e[n]=i)}),e},Fi=t=>Object.entries(t).filter(([,e])=>e?.length).map(e=>e.flat().join(" ")).join("; "),Ui=t=>{let e=st(t,"content-security-policy-report-only");e&&delete t[e];let r=st(t,"content-security-policy");if(r){let n=Ni(t[r][0]),i=(o,...s)=>{n[o]??=[...n["default-src"]??[]],n[o].push(...s)};i("style-src","'unsafe-inline'"),i("script-src","'unsafe-inline'","'unsafe-eval'");for(let o of["style-src","connect-src","img-src","font-src","media-src","worker-src"])i(o,"blob:","data:","vencord:","vesktop:");for(let[o,s]of Object.entries(F.store.customCspRules))for(let a of s)i(a,o);for(let[o,s]of Object.entries(Bt))for(let a of s)i(a,o);t[r]=[Fi(n)]}};function qr(){Wt.session.defaultSession.webRequest.onHeadersReceived(({responseHeaders:t,resourceType:e,url:r},n)=>{if(t){if(r==="https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html"){let i=st(t,"content-type")??"content-type";t[i]=["text/html"]}if(e==="mainFrame"&&Ui(t),e==="stylesheet"){let i=st(t,"content-type");i&&(t[i]=["text/css"])}}n({cancel:!1,responseHeaders:t})}),Wt.session.defaultSession.webRequest.onHeadersReceived=()=>{}}function Hr(){Re.ipcMain.handle("VencordCspRemoveOverride",Wi),Re.ipcMain.handle("VencordCspRequestAddOverride",zi),Re.ipcMain.handle("VencordCspIsDomainAllowed",Bi)}function Vi(t,e){try{let{host:r}=new URL(t);if(/[;'"\\]/.test(r))return!1}catch{return!1}return!(e.length===0||e.some(r=>!w.includes(r)))}function ji(t,e,r){let n=new URL(t).host,i=`${r} wants to allow connections to ${n}`,o=`Unless you recognise and fully trust ${n}, you should cancel this request!

You will have to fully close and restart Discord for the changes to take effect.`;if(e.length===1&&e[0]==="connect-src")return{message:i,detail:o};let s=e.filter(a=>a!=="connect-src").map(a=>{switch(a){case"img-src":return"Images";case"style-src":return"CSS & Themes";case"font-src":return"Fonts";default:throw new Error(`Illegal CSP directive: ${a}`)}}).sort().join(", ");return o=`The following types of content will be allowed to load from ${n}:
${s}

${o}`,{message:i,detail:o}}async function zi(t,e,r,n){if(!Vi(e,r))return"invalid";let i=new URL(e).host;if(i in F.store.customCspRules)return"conflict";let{checkboxChecked:o,response:s}=await Re.dialog.showMessageBox({...ji(e,r,n),type:n?"info":"warning",title:"Vencord Host Permissions",buttons:["Cancel","Allow"],defaultId:0,cancelId:0,checkboxLabel:`I fully trust ${i} and understand the risks of allowing connections to it.`,checkboxChecked:!1});return s!==1?"cancelled":o?(F.store.customCspRules[i]=r,"ok"):"unchecked"}function Wi(t,e){return e in F.store.customCspRules?(delete F.store.customCspRules[e],!0):!1}function Bi(t,e,r){try{let n=new URL(e).host,i=Bt[n]??F.store.customCspRules[n];return i?r.every(o=>i.includes(o)):!1}catch{return!1}}c();var qi=/[^\S\r\n]*?\r?(?:\r\n|\n)[^\S\r\n]*?\*[^\S\r\n]?/,Hi=/^\\@/;function qt(t,e={}){return{fileName:t,name:e.name??t.replace(/\.css$/i,""),author:e.author??"Unknown Author",description:e.description??"A Discord Theme.",version:e.version,license:e.license,source:e.source,website:e.website,invite:e.invite}}function Jr(t){return t.charCodeAt(0)===65279&&(t=t.slice(1)),t}function Kr(t,e){if(!t)return qt(e);let r=t.split("/**",2)?.[1]?.split("*/",1)?.[0];if(!r)return qt(e);let n={},i="",o="";for(let s of r.split(qi))if(s.length!==0)if(s.charAt(0)==="@"&&s.charAt(1)!==" "){n[i]=o.trim();let a=s.indexOf(" ");i=s.substring(1,a),o=s.substring(a+1)}else o+=" "+s.replace("\\n",`
`).replace(Hi,"@");return n[i]=o.trim(),delete n[""],qt(e,n)}Ce();c();var be=require("path");function oe(t,e){let r=(0,be.normalize)(t+"/"),n=(0,be.join)(t,e),i=(0,be.normalize)(n);return i===(0,be.normalize)(t)||i.startsWith(r)?i:null}c();var Yr=require("electron");function Qr(t){t.webContents.setWindowOpenHandler(({url:e})=>{switch(e){case"about:blank":case"https://discord.com/popout":case"https://ptb.discord.com/popout":case"https://canary.discord.com/popout":return{action:"allow"}}try{var{protocol:r}=new URL(e)}catch{return{action:"deny"}}switch(r){case"http:":case"https:":case"mailto:":case"steam:":case"spotify:":Yr.shell.openExternal(e)}return{action:"deny"}})}var Ji=(0,at.join)(__dirname,"renderer.css");(0,Q.mkdirSync)(re,{recursive:!0});Hr();function Xr(){return(0,se.readFile)(Te,"utf-8").catch(()=>"")}async function Ki(){let t=await(0,se.readdir)(re).catch(()=>[]),e=[];for(let r of t){if(!r.endsWith(".css"))continue;let n=await en(r).then(Jr).catch(()=>null);n!=null&&e.push(Kr(n,r))}return e}function en(t){t=t.replace(/\?v=\d+$/,"");let e=oe(re,t);return e?(0,se.readFile)(e,"utf-8"):Promise.reject(`Unsafe path ${t}`)}S.ipcMain.handle("VencordOpenQuickCss",()=>S.shell.openPath(Te));S.ipcMain.handle("VencordOpenExternal",(t,e)=>{try{var{protocol:r}=new URL(e)}catch{throw"Malformed URL"}if(!xr.includes(r))throw"Disallowed protocol.";S.shell.openExternal(e).catch(n=>console.error("[Vencord] Failed to open external link",e,n))});S.ipcMain.handle("VencordGetQuickCss",()=>Xr());S.ipcMain.handle("VencordSetQuickCss",(t,e)=>(0,Q.writeFileSync)(Te,e));S.ipcMain.handle("VencordGetThemesList",()=>Ki());S.ipcMain.handle("VencordGetThemeData",(t,e)=>en(e));S.ipcMain.handle("VencordGetThemeSystemValues",()=>{let t=S.systemPreferences.getAccentColor?.()??"";return t.length&&t[0]!=="#"&&(t=`#${t}`),{"os-accent-color":t}});S.ipcMain.handle("VencordOpenThemesFolder",()=>S.shell.openPath(re));S.ipcMain.handle("VencordOpenSettingsFolder",()=>S.shell.openPath(le));var Ht=[];S.ipcMain.handle("VencordInitFileWatchers",({sender:t})=>{Ht.forEach(i=>i.close());let e,r;(0,se.open)(Te,"a+").then(i=>{i.close(),e=(0,Q.watch)(Te,{persistent:!1},jt(async()=>{t.postMessage("VencordQuickCssUpdate",await Xr())},50))}).catch(()=>{});let n=(0,Q.watch)(re,{persistent:!1},jt(()=>{t.postMessage("VencordThemeUpdate",void 0)}));Ht=[e,n,r].filter(Boolean),t.once("destroyed",()=>{e?.close(),n.close(),r?.close(),Ht=[]})});S.ipcMain.on("VencordGetMonacoTheme",t=>{t.returnValue=S.nativeTheme.shouldUseDarkColors?"vs-dark":"vs-light"});S.ipcMain.handle("VencordOpenMonacoEditor",async()=>{let t="Vencord QuickCSS Editor",e=S.BrowserWindow.getAllWindows().find(n=>n.title===t);if(e&&!e.isDestroyed()){e.focus();return}let r=new S.BrowserWindow({title:t,autoHideMenuBar:!0,darkTheme:!0,backgroundColor:S.nativeTheme.shouldUseDarkColors?"#1e1e1e":"white",webPreferences:{preload:(0,at.join)(__dirname,"preload.js"),contextIsolation:!0,nodeIntegration:!1,sandbox:!1}});r.webContents.on("before-input-event",(n,i)=>{if(i.type!=="keyDown")return;let o=i.key.toLowerCase();(i.control&&!i.alt&&!i.shift&&o==="q"||i.alt&&!i.control&&!i.shift&&o==="f4")&&(n.preventDefault(),r.close())}),Qr(r),await r.loadURL("https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html")});S.ipcMain.handle("VencordGetRendererCss",()=>(0,se.readFile)(Ji,"utf-8"));S.ipcMain.on("VencordPreloadGetRendererJs",t=>{t.returnValue=(0,Q.readFileSync)((0,at.join)(__dirname,"renderer.js"),"utf-8")});S.ipcMain.on("VencordSupportsWindowsMaterial",t=>{t.returnValue=Number((0,Zr.release)().split(".")[2])>=22621});var ge=require("electron"),An=require("path"),ir=require("url");K();Ce();c();var ht=require("electron");c();var nn=require("module"),Yi=(0,nn.createRequire)("/"),Me,lt,Kt,Qi=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{Me=Yi("worker_threads"),lt=Me.Worker,Kt=Me.isMarkedAsUntransferable}catch{}var Zi=lt?function(t,e,r,n,i){var o=!1,s=new lt(t+Qi,{eval:!0}).on("error",function(a){return i(a,null)}).on("message",function(a){return i(null,a)}).on("exit",function(a){a&&!o&&i(new Error("exited with code "+a),null)});return Kt&&(n=n.filter(function(a){return!Kt(a)})),s.postMessage(r,n),s.terminate=function(){return o=!0,lt.prototype.terminate.call(s)},s}:function(t,e,r,n,i){setImmediate(function(){return i(new Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)});var o=function(){};return{terminate:o,postMessage:o}},D=Uint8Array,ve=Uint16Array,on=Int32Array,Qt=new D([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Zt=new D([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),sn=new D([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),an=function(t,e){for(var r=new ve(31),n=0;n<31;++n)r[n]=e+=1<<t[n-1];for(var i=new on(r[30]),n=1;n<30;++n)for(var o=r[n];o<r[n+1];++o)i[o]=o-r[n]<<5|n;return{b:r,r:i}},Me=an(Qt,2),Xt=Me.b,Xi=Me.r;Xt[28]=258,Xi[258]=28;var cn=an(Zt,0),ln=cn.b,Qs=cn.r,pt=new ve(32768);for(y=0;y<32768;++y)Z=(y&43690)>>1|(y&21845)<<1,Z=(Z&52428)>>2|(Z&13107)<<2,Z=(Z&61680)>>4|(Z&3855)<<4,pt[y]=((Z&65280)>>8|(Z&255)<<8)>>1;var Z,y,Oe=(function(t,e,r){for(var n=t.length,i=0,o=new ve(e);i<n;++i)t[i]&&++o[t[i]-1];var s=new ve(e);for(i=1;i<e;++i)s[i]=s[i-1]+o[i-1]<<1;var a;if(r){a=new ve(1<<e);var u=15-e;for(i=0;i<n;++i)if(t[i])for(var l=i<<4|t[i],p=e-t[i],f=s[t[i]-1]++<<p,d=f|(1<<p)-1;f<=d;++f)a[pt[f]>>u]=l}else for(a=new ve(n),i=0;i<n;++i)t[i]&&(a[i]=pt[s[t[i]-1]++]>>15-t[i]);return a}),ze=new D(288);for(y=0;y<144;++y)ze[y]=8;var y;for(y=144;y<256;++y)ze[y]=9;var y;for(y=256;y<280;++y)ze[y]=7;var y;for(y=280;y<288;++y)ze[y]=8;var y,un=new D(32);for(y=0;y<32;++y)un[y]=5;var y;var fn=Oe(ze,9,1);var pn=Oe(un,5,1),ut=function(t){for(var e=t[0],r=1;r<t.length;++r)t[r]>e&&(e=t[r]);return e},M=function(t,e,r){var n=e/8|0;return(t[n]|t[n+1]<<8)>>(e&7)&r},ft=function(t,e){var r=e/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(e&7)},dn=function(t){return(t+7)/8|0},dt=function(t,e,r){return(e==null||e<0)&&(e=0),(r==null||r>t.length)&&(r=t.length),new D(t.subarray(e,r))};var hn=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],x=function(t,e,r){var n=new Error(e||hn[t]);if(n.code=t,Error.captureStackTrace&&Error.captureStackTrace(n,x),!r)throw n;return n},mn=function(t,e,r,n){var i=t.length,o=n?n.length:0;if(!i||e.f&&!e.l)return r||new D(0);var s=!r,a=s||e.i!=2,u=e.i;s&&(r=new D(i*3));var l=function(ur){var fr=r.length;if(ur>fr){var pr=new D(Math.max(fr*2,ur));pr.set(r),r=pr}},p=e.f||0,f=e.p||0,d=e.b||0,I=e.l,ye=e.d,q=e.m,$=e.n,A=i*8;do{if(!I){p=M(t,f,1);var X=M(t,f+1,3);if(f+=3,X)if(X==1)I=fn,ye=pn,q=9,$=5;else if(X==2){var ke=M(t,f,31)+257,We=M(t,f+10,15)+4,ce=ke+M(t,f+5,31)+1;f+=14;for(var R=new D(ce),we=new D(19),E=0;E<We;++E)we[sn[E]]=M(t,f+E*3,7);f+=We*3;for(var _e=ut(we),Rn=(1<<_e)-1,bn=Oe(we,_e,1),E=0;E<ce;){var or=bn[M(t,f,Rn)];f+=or&15;var T=or>>4;if(T<16)R[E++]=T;else{var Ee=0,Be=0;for(T==16?(Be=3+M(t,f,3),f+=2,Ee=R[E-1]):T==17?(Be=3+M(t,f,7),f+=3):T==18&&(Be=11+M(t,f,127),f+=7);Be--;)R[E++]=Ee}}var sr=R.subarray(0,ke),ee=R.subarray(ke);q=ut(sr),$=ut(ee),I=Oe(sr,q,1),ye=Oe(ee,$,1)}else x(1);else{var T=dn(f)+4,H=t[T-4]|t[T-3]<<8,Se=T+H;if(Se>i){u&&x(0);break}a&&l(d+H),r.set(t.subarray(T,Se),d),e.b=d+=H,e.p=f=Se*8,e.f=p;continue}if(f>A){u&&x(0);break}}a&&l(d+131072);for(var Mn=(1<<q)-1,On=(1<<$)-1,mt=f;;mt=f){var Ee=I[ft(t,f)&Mn],Ie=Ee>>4;if(f+=Ee&15,f>A){u&&x(0);break}if(Ee||x(2),Ie<256)r[d++]=Ie;else if(Ie==256){mt=f,I=null;break}else{var ar=Ie-254;if(Ie>264){var E=Ie-257,Le=Qt[E];ar=M(t,f,(1<<Le)-1)+Xt[E],f+=Le}var vt=ye[ft(t,f)&On],gt=vt>>4;vt||x(3),f+=vt&15;var ee=ln[gt];if(gt>3){var Le=Zt[gt];ee+=ft(t,f)&(1<<Le)-1,f+=Le}if(f>A){u&&x(0);break}a&&l(d+131072);var cr=d+ar;if(d<ee){var lr=o-ee,kn=Math.min(ee,cr);for(lr+d<0&&x(3);d<kn;++d)r[d]=n[lr+d]}for(;d<cr;++d)r[d]=r[d-ee]}}e.l=I,e.p=mt,e.b=d,e.f=p,I&&(p=1,e.m=q,e.d=ye,e.n=$)}while(!p);return d!=r.length&&s?dt(r,0,d):r.subarray(0,d)};var eo=new D(0);var to=function(t,e){var r={};for(var n in t)r[n]=t[n];for(var n in e)r[n]=e[n];return r},tn=function(t,e,r){for(var n=t(),i=t.toString(),o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<n.length;++s){var a=n[s],u=o[s];if(typeof a=="function"){e+=";"+u+"=";var l=a.toString();if(a.prototype)if(l.indexOf("[native code]")!=-1){var p=l.indexOf(" ",8)+1;e+=l.slice(p,l.indexOf("(",p))}else{e+=l;for(var f in a.prototype)e+=";"+u+".prototype."+f+"="+a.prototype[f].toString()}else e+=l}else r[u]=a}return e},ct=[],ro=function(t){var e=[];for(var r in t)t[r].buffer&&e.push((t[r]=new t[r].constructor(t[r])).buffer);return e},no=function(t,e,r,n){if(!ct[r]){for(var i="",o={},s=t.length-1,a=0;a<s;++a)i=tn(t[a],i,o);ct[r]={c:tn(t[s],i,o),e:o}}var u=to({},ct[r].e);return Zi(ct[r].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+e.toString()+"}",r,u,ro(u),n)},io=function(){return[D,ve,on,Qt,Zt,sn,Xt,ln,fn,pn,pt,hn,Oe,ut,M,ft,dn,dt,x,mn,er,vn,gn]};var vn=function(t){return postMessage(t,[t.buffer])},gn=function(t){return t&&{out:t.size&&new D(t.size),dictionary:t.dictionary}},oo=function(t,e,r,n,i,o){var s=no(r,n,i,function(a,u){s.terminate(),o(a,u)});return s.postMessage([t,e],e.consume?[t.buffer]:[]),function(){s.terminate()}};var z=function(t,e){return t[e]|t[e+1]<<8},O=function(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0},Jt=function(t,e){return O(t,e)+O(t,e+4)*4294967296};function so(t,e,r){return r||(r=e,e={}),typeof r!="function"&&x(7),oo(t,e,[io],function(n){return vn(er(n.data[0],gn(n.data[1])))},1,r)}function er(t,e){return mn(t,{i:2},e&&e.out,e&&e.dictionary)}var Yt=typeof TextDecoder<"u"&&new TextDecoder,ao=0;try{Yt.decode(eo,{stream:!0}),ao=1}catch{}var co=function(t){for(var e="",r=0;;){var n=t[r++],i=(n>127)+(n>223)+(n>239);if(r+i>t.length)return{s:e,r:dt(t,r-1)};i?i==3?(n=((n&15)<<18|(t[r++]&63)<<12|(t[r++]&63)<<6|t[r++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?e+=String.fromCharCode((n&31)<<6|t[r++]&63):e+=String.fromCharCode((n&15)<<12|(t[r++]&63)<<6|t[r++]&63):e+=String.fromCharCode(n)}};function lo(t,e){if(e){for(var r="",n=0;n<t.length;n+=16384)r+=String.fromCharCode.apply(null,t.subarray(n,n+16384));return r}else{if(Yt)return Yt.decode(t);var i=co(t),o=i.s,r=i.r;return r.length&&x(8),o}}var uo=function(t,e){return e+30+z(t,e+26)+z(t,e+28)},fo=function(t,e,r){var n=z(t,e+28),i=z(t,e+30),o=lo(t.subarray(e+46,e+46+n),!(z(t,e+8)&2048)),s=e+46+n,a=po(t,s,i,r,O(t,e+20),O(t,e+24),O(t,e+42)),u=a[0],l=a[1],p=a[2];return[z(t,e+10),u,l,o,s+i+z(t,e+32),p]},po=function(t,e,r,n,i,o,s){var a=i==4294967295,u=o==4294967295,l=s==4294967295,p=e+r,f=a+u+l;if(n&&f){for(;e+4<p;e+=4+z(t,e+2))if(z(t,e)==1)return[a?Jt(t,e+4+8*u):i,u?Jt(t,e+4):o,l?Jt(t,e+4+8*(u+a)):s,1];n<2&&x(13)}return[i,o,s,0]};var rn=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(t){t()};function yn(t,e,r){r||(r=e,e={}),typeof r!="function"&&x(7);var n=[],i=function(){for(var $=0;$<n.length;++$)n[$]()},o={},s=function($,A){rn(function(){r($,A)})};rn(function(){s=r});for(var a=t.length-22;O(t,a)!=101010256;--a)if(!a||t.length-a>65558)return s(x(13,0,1),null),i;var u=z(t,a+8);if(u){var l=u,p=O(t,a+16),f=O(t,a-20)==117853008;if(f){var d=O(t,a-12);f=O(t,d)==101075792,f&&(l=u=O(t,d+32),p=O(t,d+48))}for(var I=e&&e.filter,ye=function($){var A=fo(t,p,f),X=A[0],T=A[1],H=A[2],Se=A[3],ke=A[4],We=A[5],ce=uo(t,We);p=ke;var R=function(E,_e){E?(i(),s(E,null)):(_e&&(o[Se]=_e),--u||s(null,o))};if(!I||I({name:Se,size:T,originalSize:H,compression:X}))if(!X)R(null,dt(t,ce,ce+T));else if(X==8){var we=t.subarray(ce,ce+T);if(H<524288||T>.8*H)try{R(null,er(we,{out:new D(H)}))}catch(E){R(E,null)}else n.push(so(we,{size:H},R))}else R(x(14,"unknown compression type "+X,1),null);else R(null,null)},q=0;q<l;++q)ye(q)}else s(null,{});return i}var En=require("fs"),W=require("fs/promises"),tr=require("path");Ce();c();function Sn(t){function e(s,a,u,l){let p=0;return p+=s<<0,p+=a<<8,p+=u<<16,p+=l<<24>>>0,p}if(t[0]===80&&t[1]===75&&t[2]===3&&t[3]===4)return t;if(t[0]!==67||t[1]!==114||t[2]!==50||t[3]!==52)throw new Error("Invalid header: Does not start with Cr24");let r=t[4]===3,n=t[4]===2;if(!n&&!r||t[5]||t[6]||t[7])throw new Error("Unexpected crx format version number.");if(n){let s=e(t[8],t[9],t[10],t[11]),a=e(t[12],t[13],t[14],t[15]),u=16+s+a;return t.subarray(u,t.length)}let o=12+e(t[8],t[9],t[10],t[11]);return t.subarray(o,t.length)}c();var ho=require("original-fs");async function mo(t,e){try{var r=await fetch(t,e)}catch(i){throw i instanceof Error&&i.cause&&(i=i.cause),new Error(`${e?.method??"GET"} ${t} failed: ${i}`)}if(r.ok)return r;let n=`${e?.method??"GET"} ${t}: ${r.status} ${r.statusText}`;try{let i=await r.text();n+=`
${i}`}catch{}throw new Error(n)}async function wn(t,e){let n=await(await mo(t,e)).arrayBuffer();return Buffer.from(n)}var vo=(0,tr.join)(Je,"ExtensionCache");async function go(t,e){return await(0,W.mkdir)(e,{recursive:!0}),new Promise((r,n)=>{yn(t,(i,o)=>{if(i)return void n(i);Promise.all(Object.keys(o).map(async s=>{if(s.startsWith("_metadata/"))return;if(s.includes("\0"))throw new Error(`Invalid filename: "${s}"`);if(s.endsWith("/")){let f=oe(e,s);if(!f)throw new Error(`Path traversal detected: "${s}"`);return void await(0,W.mkdir)(f,{recursive:!0})}let u=s.split("/").slice(0,-1).join("/"),l=oe(e,u);if(!l)throw new Error(`Path traversal detected: "${s}"`);let p=oe(e,s);if(!p)throw new Error(`Path traversal detected: "${s}"`);u&&await(0,W.mkdir)(l,{recursive:!0}),await(0,W.writeFile)(p,o[s])})).then(()=>r()).catch(s=>{(0,W.rm)(e,{recursive:!0,force:!0}),n(s)})})})}async function In(t){let e=(0,tr.join)(vo,t);try{await(0,W.access)(e,En.constants.F_OK)}catch{let n=`https://clients2.google.com/service/update2/crx?response=redirect&acceptformat=crx2,crx3&x=id%3D${t}%26uc&prodversion=${process.versions.chrome}`,i=await wn(n,{headers:{"User-Agent":`Electron ${process.versions.electron} ~ Vencord (https://github.com/Vendicated/Vencord)`}});await go(Sn(i),e).catch(o=>console.error(`Failed to extract extension ${t}`,o))}ht.session.defaultSession.extensions?ht.session.defaultSession.extensions.loadExtension(e):ht.session.defaultSession.loadExtension(e)}Ke||ge.app.whenReady().then(()=>{ge.protocol.handle("vencord",({url:t})=>{let e=decodeURI(t).slice(10).replace(/\?v=\d+$/,"");if(e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/themes/")){let r=e.slice(8),n=oe(re,r);return n?ge.net.fetch((0,ir.pathToFileURL)(n).toString()):new Response(null,{status:404})}switch(e){case"renderer.js.map":case"vencordDesktopRenderer.js.map":case"preload.js.map":case"vencordDesktopPreload.js.map":case"patcher.js.map":case"vencordDesktopMain.js.map":return ge.net.fetch((0,ir.pathToFileURL)((0,An.join)(__dirname,e)).toString());default:return new Response(null,{status:404})}});try{C.store.enableReactDevtools&&In("fmkadmapgofadopljbjfkapdkoienihi").then(()=>console.info("[Vencord] Installed React Developer Tools")).catch(t=>console.error("[Vencord] Failed to install React Developer Tools",t))}catch{}qr()});$n();
//# sourceURL=file:///VencordPatcher
//# sourceMappingURL=vencord://patcher.js.map
/*! For license information please see patcher.js.LEGAL.txt */
