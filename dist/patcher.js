// Vencord d07030c
// Standalone: false
// Platform: win32
// Updater Disabled: false
"use strict";var hn=Object.create;var ke=Object.defineProperty;var mn=Object.getOwnPropertyDescriptor;var vn=Object.getOwnPropertyNames;var gn=Object.getPrototypeOf,yn=Object.prototype.hasOwnProperty;var R=(t,e,r)=>()=>{if(r)throw r[0];try{return t&&(e=t(t=0)),e}catch(n){throw r=[n],n}};var ne=(t,e)=>{for(var r in e)ke(t,r,{get:e[r],enumerable:!0})},Kt=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of vn(e))!yn.call(t,i)&&i!==r&&ke(t,i,{get:()=>e[i],enumerable:!(n=mn(e,i))||n.enumerable});return t};var it=(t,e,r)=>(r=t!=null?hn(gn(t)):{},Kt(e||!t||!t.__esModule?ke(r,"default",{value:t,enumerable:!0}):r,t)),ot=t=>Kt(ke({},"__esModule",{value:!0}),t);var c=R(()=>{"use strict"});var me=R(()=>{"use strict";c()});function Ce(t){return async function(){try{return{ok:!0,value:await t(...arguments)}}catch(e){return{ok:!1,error:e instanceof Error?{...e,message:e.message,name:e.name,stack:e.stack}:e}}}}var Yt=R(()=>{"use strict";c()});var In={};function ve(...t){let e={cwd:Xt};return at?st("flatpak-spawn",["--host","git",...t],e):st("git",t,e)}async function Sn(){return(await ve("remote","get-url","origin")).stdout.trim().replace(/git@(.+):/,"https://$1/").replace(/\.git$/,"")}async function wn(){await ve("fetch");let t=(await ve("branch","--show-current")).stdout.trim();if(!((await ve("ls-remote","origin",t)).stdout.length>0))return[];let n=(await ve("log",`HEAD...origin/${t}`,"--pretty=format:%an/%h/%s")).stdout.trim();return n?n.split(`
`).map(i=>{let[o,s,...a]=i.split("/");return{hash:s,author:o,message:a.join("/").split(`
`)[0]}}):[]}async function $n(){return(await ve("pull")).stdout.includes("Fast-forward")}async function En(){return!(await st(at?"flatpak-spawn":"node",at?["--host","node","scripts/build/build.mjs"]:["scripts/build/build.mjs"],{cwd:Xt})).stderr.includes("Build failed")}var Jt,De,Qt,Zt,Xt,st,at,er=R(()=>{"use strict";c();me();Jt=require("child_process"),De=require("electron"),Qt=require("path"),Zt=require("util");Yt();Xt=(0,Qt.join)(__dirname,".."),st=(0,Zt.promisify)(Jt.execFile),at=!1;De.ipcMain.handle("VencordGetRepo",Ce(Sn));De.ipcMain.handle("VencordGetUpdates",Ce(wn));De.ipcMain.handle("VencordUpdate",Ce($n));De.ipcMain.handle("VencordBuild",Ce(En))});var ut,tr,Ae,rr=R(()=>{"use strict";c();ut=Symbol("SettingsStore.isProxy"),tr=Symbol("SettingsStore.getRawTarget"),Ae=class{pathListeners=new Map;prefixListeners=new Map;globalListeners=new Set;proxyContexts=new WeakMap;proxyHandler=(()=>{let e=this;return{get(r,n,i){if(n===ut)return!0;if(n===tr)return r;let o=Reflect.get(r,n,i),s=e.proxyContexts.get(r);if(s==null)return o;let{root:a,path:l}=s;if(!(n in r)&&e.getDefaultValue!=null&&(o=e.getDefaultValue({target:r,key:n,root:a,path:l})),typeof o=="object"&&o!==null&&!o[ut]){let f=`${l}${l&&"."}${n}`;return e.makeProxy(o,a,f)}return o},set(r,n,i){if(i?.[ut]&&(i=i[tr]),r[n]===i)return!0;if(!Reflect.set(r,n,i))return!1;let o=e.proxyContexts.get(r);if(o==null)return!0;let{root:s,path:a}=o,l=`${a}${a&&"."}${n}`;return e.notifyListeners(l,i,s),!0},deleteProperty(r,n){if(!Reflect.deleteProperty(r,n))return!1;let i=e.proxyContexts.get(r);if(i==null)return!0;let{root:o,path:s}=i,a=`${s}${s&&"."}${n}`;return e.notifyListeners(a,void 0,o),!0}}})();constructor(e,r={}){this.plain=e,this.store=this.makeProxy(e),Object.assign(this,r)}makeProxy(e,r=e,n=""){return this.proxyContexts.set(e,{root:r,path:n}),new Proxy(e,this.proxyHandler)}notifyPrefixListeners(e,r,n){for(let i=1;i<=r.length;i++){let o=r.slice(0,i).join(".");this.prefixListeners.get(o)?.forEach(s=>s(n,e))}}notifyListeners(e,r,n){let i=e.split(".");if(i.length>3&&i[0]==="plugins"){let o=i.slice(0,3),s=o.join("."),a=o.reduce((l,f)=>l[f],n);this.globalListeners.forEach(l=>l(n,s)),this.pathListeners.get(s)?.forEach(l=>l(a))}else this.globalListeners.forEach(o=>o(n,e));this.pathListeners.get(e)?.forEach(o=>o(r)),this.notifyPrefixListeners(e,i,r)}setData(e,r){if(this.readOnly)throw new Error("SettingsStore is read-only");if(this.plain=e,this.store=this.makeProxy(e),r){let n=e,i=r.split(".");for(let o of i){if(!n){console.warn(`Settings#setData: Path ${r} does not exist in new data. Not dispatching update`);return}n=n[o]}this.pathListeners.get(r)?.forEach(o=>o(n)),this.notifyPrefixListeners(r,i,n)}this.markAsChanged()}addGlobalChangeListener(e){this.globalListeners.add(e)}addChangeListener(e,r){let n=this.pathListeners.get(e)??new Set;n.add(r),this.pathListeners.set(e,n)}addPrefixChangeListener(e,r){let n=this.prefixListeners.get(e)??new Set;n.add(r),this.prefixListeners.set(e,n)}removeGlobalChangeListener(e){this.globalListeners.delete(e)}removeChangeListener(e,r){let n=this.pathListeners.get(e);n&&(n.delete(r),n.size||this.pathListeners.delete(e))}removePrefixChangeListener(e,r){let n=this.prefixListeners.get(e);n&&(n.delete(r),n.size||this.prefixListeners.delete(e))}markAsChanged(){this.globalListeners.forEach(e=>e(this.plain,""))}}});function ft(t,e){for(let r in e){let n=e[r];typeof n=="object"&&!Array.isArray(n)?(t[r]??={},ft(t[r],n)):t[r]??=n}return t}var nr=R(()=>{"use strict";c()});var ir,Y,Le,ie,J,ge,dt,pt,or,Ne,ye=R(()=>{"use strict";c();ir=require("electron"),Y=require("path"),Le=process.env.VENCORD_USER_DATA_DIR??(process.env.DISCORD_USER_DATA_DIR?(0,Y.join)(process.env.DISCORD_USER_DATA_DIR,"..","VencordData"):(0,Y.join)(ir.app.getPath("userData"),"..","Vencord")),ie=(0,Y.join)(Le,"settings"),J=(0,Y.join)(Le,"themes"),ge=(0,Y.join)(ie,"quickCss.css"),dt=(0,Y.join)(ie,"settings.json"),pt=(0,Y.join)(ie,"native-settings.json"),or=["https:","http:","steam:","spotify:","com.epicgames.launcher:","tidal:","itunes:"],Ne=process.argv.includes("--vanilla")});function sr(t,e){try{return JSON.parse((0,oe.readFileSync)(e,"utf-8"))}catch(r){return r?.code!=="ENOENT"&&console.error(`Failed to read ${t} settings`,r),{}}}var ht,oe,E,Cn,ar,k,W=R(()=>{"use strict";c();me();rr();nr();ht=require("electron"),oe=require("fs");ye();(0,oe.mkdirSync)(ie,{recursive:!0});E=new Ae(sr("renderer",dt));E.addGlobalChangeListener(()=>{try{(0,oe.writeFileSync)(dt,JSON.stringify(E.plain,null,4))}catch(t){console.error("Failed to write renderer settings",t)}});ht.ipcMain.on("VencordGetSettings",t=>t.returnValue=E.plain);ht.ipcMain.handle("VencordSetSettings",(t,e,r)=>{E.setData(e,r)});Cn={plugins:{},customCspRules:{}},ar=sr("native",pt);ft(ar,Cn);k=new Ae(ar);k.addGlobalChangeListener(()=>{try{(0,oe.writeFileSync)(pt,JSON.stringify(k.plain,null,4))}catch(t){console.error("Failed to write native settings",t)}})});function tn(t,e,r){let n=e;if(e in t)return void r(t[n]);Object.defineProperty(t,e,{set(i){delete t[n],t[n]=i,r(i)},configurable:!0,enumerable:!1})}var rn=R(()=>{"use strict";c()});var Ri={};function Ai(t,e){let r=t.slice(4).split(".").map(Number),n=e.slice(4).split(".").map(Number);for(let i=0;i<n.length;i++){if(r[i]>n[i])return!0;if(r[i]<n[i])return!1}return!1}function nn(){if(!process.env.DISABLE_UPDATER_AUTO_PATCHING)try{let t=(0,M.dirname)(process.execPath),e=(0,M.basename)(t),r=(0,M.join)(t,".."),n=(0,V.readdirSync)(r).reduce((f,h)=>h.startsWith("app-")&&Ai(h,f)?h:f,e);if(n===e)return;let i=(0,M.join)(r,e,"resources"),o=(0,M.join)(i,"app.asar"),s=(0,M.join)(r,n,"resources"),a=(0,M.join)(s,"app.asar"),l=(0,M.join)(s,"_app.asar");if(!(0,V.existsSync)(o)||!(0,V.existsSync)(a)||(0,V.existsSync)(l))return;console.info(`[Vencord] Detected Host Update (${e} -> ${n}). Repatching...`),(0,V.renameSync)(a,l),(0,V.copyFileSync)(o,a)}catch(t){console.error("[Vencord] Failed to repatch latest host update",t)}}var on,Lt,V,M,sn=R(()=>{"use strict";c();on=require("electron"),Lt=it(require("events")),V=require("original-fs"),M=require("path");Lt.default.prototype.emit=new Proxy(Lt.default.prototype.emit,{apply(t,e,r){return r[0]==="host-updated"&&nn(),Reflect.apply(t,e,r)}}),on.app.on("before-quit",nn)});var _i={};var O,te,bi,Mi,Nt,Oi,an=R(()=>{"use strict";c();rn();O=it(require("electron")),te=require("path");W();ye();console.log("[Vencord] Starting up...");bi=require.main.filename,Mi=require.main.path.endsWith("app.asar")?"_app.asar":"app.asar",Nt=(0,te.join)((0,te.dirname)(bi),"..",Mi),Oi=require((0,te.join)(Nt,"package.json"));require.main.filename=(0,te.join)(Nt,Oi.main);O.app.setAppPath(Nt);if(Ne)console.log("[Vencord] Running in vanilla mode. Not loading Vencord");else{let t=E.store;if(sn(),t.winCtrlQ){let n=O.Menu.buildFromTemplate;O.Menu.buildFromTemplate=function(i){if(i[0]?.label==="&File"){let{submenu:o}=i[0];Array.isArray(o)&&o.push({label:"Quit (Hidden)",visible:!1,acceleratorWorksWhenHidden:!0,accelerator:"Control+Q",click:()=>O.app.quit()})}return n.call(this,i)}}class e extends O.default.BrowserWindow{constructor(i){if(!i?.webPreferences?.preload||!i.title){super(i);return}let{nativeTitleBar:o,disableMinSize:s,transparent:a,macosVibrancyStyle:l,windowsMaterial:f}=t,h=i.webPreferences.preload;i.webPreferences.preload=(0,te.join)(__dirname,"preload.js"),i.webPreferences.sandbox=!1,o&&delete i.frame,s&&(i.minWidth=0,i.minHeight=0),a&&(i.transparent=!0,i.backgroundColor="#00000000"),f&&f!=="none"&&(i.backgroundMaterial=f,i.backgroundColor="#00000000"),process.env.DISCORD_PRELOAD=h,super(i),s&&(this.setMinimumSize=(u,g)=>{})}}Object.assign(e,O.default.BrowserWindow),Object.defineProperty(e,"name",{value:"BrowserWindow",configurable:!0});let r=require.resolve("electron");delete require.cache[r].exports,require.cache[r].exports={...O.default,BrowserWindow:e},tn(global,"appSettings",n=>{n.set("DANGEROUS_ENABLE_DEVTOOLS_ONLY_ENABLE_IF_YOU_KNOW_WHAT_YOURE_DOING",!0)}),process.env.DATA_DIR=(0,te.join)(O.app.getPath("userData"),"..","Vencord")}console.log("[Vencord] Loading original Discord app.asar");require(require.main.filename)});c();c();c();er();c();me();var Et=require("electron");c();var ct={};ne(ct,{initDevtoolsOpenEagerLoad:()=>Pn});c();function Pn(t){let e=()=>t.sender.executeJavaScript("Vencord.Plugins.plugins.ConsoleShortcuts.eagerLoad(true)");t.sender.isDevToolsOpened()?e():t.sender.once("devtools-opened",()=>e())}var lt={};ne(lt,{saveAttachment:()=>xn});c();var Tn=new Set(["cdn.discordapp.com","media.discordapp.net"]);async function xn(t,e){let r=new URL(e),{hostname:n,protocol:i}=r;if(!Tn.has(n))throw new Error(`Disallowed host: ${n}`);if(i!=="https:")throw new Error(`Disallowed protocol: ${i}`);t.sender.downloadURL(e)}var lr={};c();W();var Ue=require("electron"),Fe=[];function cr(){let t=[];for(let e=Fe.length-1;e>=0;e--){let{processId:r,routingId:n}=Fe[e],i=Ue.webFrameMain.fromId(r,n);if(!i){Fe.splice(e,1);continue}t.push(i)}return t}Ue.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{if(n.url.startsWith("https://open.spotify.com/embed/")){cr();let{routingId:i,processId:o}=n;Fe.push({routingId:i,processId:o});let s=E.store.plugins?.FixSpotifyEmbeds;if(!s?.enabled)return;n.executeJavaScript(`
                    globalThis._vcVolume = ${s.volume/100};
                    const original = Audio.prototype.play;
                    Audio.prototype.play = function() {
                        this.volume = _vcVolume;
                        return original.apply(this, arguments);
                    }
                `)}})})});E.addChangeListener("plugins.FixSpotifyEmbeds.volume",t=>{try{cr().forEach(e=>e.executeJavaScript(`globalThis._vcVolume = ${t/100}`))}catch(e){console.error("FixSpotifyEmbeds: Failed to update volume",e)}});var fr={};c();W();var ur=require("electron");ur.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{if(n.url.startsWith("https://www.youtube.com/")){if(!E.store.plugins?.FixYoutubeEmbeds?.enabled)return;n.executeJavaScript(`
                new MutationObserver(() => {
                    if(
                        document.querySelector('div.ytp-error-content-wrap-subreason a[href*="www.youtube.com/watch?v="]')
                    ) location.reload()
                }).observe(document.body, { childList: true, subtree:true });
                `)}})})});var mt={};ne(mt,{resolveRedirect:()=>An});c();var dr=require("https"),Dn=/^https:\/\/(spotify\.link|s\.team)\/.+$/;function pr(t){return new Promise((e,r)=>{let n=(0,dr.request)(new URL(t),{method:"HEAD"},i=>{e(i.headers.location?pr(i.headers.location):t)});n.on("error",r),n.end()})}async function An(t,e){return Dn.test(e)?pr(e):e}var vt={};ne(vt,{makeDeeplTranslateRequest:()=>Rn,makeKagiTranslateRequest:()=>bn});c();async function Rn(t,e,r,n){let i=e?"https://api.deepl.com/v2/translate":"https://api-free.deepl.com/v2/translate";try{let o=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`DeepL-Auth-Key ${r}`},body:n}),s=await o.text();return{status:o.status,data:s}}catch(o){return{status:-1,data:String(o)}}}async function bn(t,e,r,n,i){let o="https://translate.kagi.com/api/translate";try{let s=await fetch(o,{method:"POST",headers:{"Content-Type":"application/json",Cookie:`kagi_session=${e}`},body:JSON.stringify({text:r,from:n,to:i,model:"standard"})}),a=await s.json();return{status:s.status,data:a}}catch(s){return{status:-1,data:String(s)}}}var gt={};ne(gt,{readRecording:()=>Mn});c();var hr=require("electron"),Ve=require("fs/promises"),Re=require("path");async function Mn(t,e){e=(0,Re.normalize)(e);let r=(0,Re.basename)(e),n=(0,Re.normalize)(hr.app.getPath("userData")+"/");if(!/^\d*recording\.ogg$/.test(r)||!e.startsWith(n))return null;try{let i=await(0,Ve.readFile)(e);return(0,Ve.rm)(e).catch(()=>{}),new Uint8Array(i.buffer)}catch{return null}}var yt={};ne(yt,{closeSocket:()=>_n,sendToOverlay:()=>On});c();var mr=require("dgram"),je=null;function On(t,e){e.messageType=e.type;let r=JSON.stringify(e);je??=(0,mr.createSocket)("udp4"),je.send(r,42069,"127.0.0.1")}function _n(){je?.close(),je=null}var gr={};c();W();var vr=require("electron");c();var St=`"use strict";(()=>{if(window.adguardInjected)return;window.adguardInjected=!0;const c=["#__ffYoutube1","#__ffYoutube2","#__ffYoutube3","#__ffYoutube4","#feed-pyv-container","#feedmodule-PRO","#homepage-chrome-side-promo","#merch-shelf","#offer-module",'#pla-shelf > ytd-pla-shelf-renderer[class="style-scope ytd-watch"]',"#pla-shelf","#premium-yva","#promo-info","#promo-list","#promotion-shelf","#related > ytd-watch-next-secondary-results-renderer > #items > ytd-compact-promoted-video-renderer.ytd-watch-next-secondary-results-renderer","#search-pva","#shelf-pyv-container","#video-masthead","#watch-branded-actions","#watch-buy-urls","#watch-channel-brand-div","#watch7-branded-banner","#YtKevlarVisibilityIdentifier","#YtSparklesVisibilityIdentifier",".carousel-offer-url-container",".companion-ad-container",".GoogleActiveViewElement",'.list-view[style="margin: 7px 0pt;"]',".promoted-sparkles-text-search-root-container",".promoted-videos",".searchView.list-view",".sparkles-light-cta",".watch-extra-info-column",".watch-extra-info-right",".ytd-carousel-ad-renderer",".ytd-compact-promoted-video-renderer",".ytd-companion-slot-renderer",".ytd-merch-shelf-renderer",".ytd-player-legacy-desktop-watch-ads-renderer",".ytd-promoted-sparkles-text-search-renderer",".ytd-promoted-video-renderer",".ytd-search-pyv-renderer",".ytd-video-masthead-ad-v3-renderer",".ytp-ad-action-interstitial-background-container",".ytp-ad-action-interstitial-slot",".ytp-ad-image-overlay",".ytp-ad-overlay-container",".ytp-ad-progress",".ytp-ad-progress-list",'[class*="ytd-display-ad-"]','[layout*="display-ad-"]','a[href^="http://www.youtube.com/cthru?"]','a[href^="https://www.youtube.com/cthru?"]',"ytd-action-companion-ad-renderer","ytd-banner-promo-renderer","ytd-compact-promoted-video-renderer","ytd-companion-slot-renderer","ytd-display-ad-renderer","ytd-promoted-sparkles-text-search-renderer","ytd-promoted-sparkles-web-renderer","ytd-search-pyv-renderer","ytd-single-option-survey-renderer","ytd-video-masthead-ad-advertiser-info-renderer","ytd-video-masthead-ad-v3-renderer","YTM-PROMOTED-VIDEO-RENDERER"],l=()=>{const e=c;if(!e)return;const t=e.join(", ")+" { display: none!important; }",r=document.createElement("style");r.textContent=t,document.head.appendChild(r)},p=e=>{new MutationObserver(r=>{e(r)}).observe(document.documentElement,{childList:!0,subtree:!0})},a=()=>{const e=document.querySelectorAll("#contents > ytd-rich-item-renderer ytd-display-ad-renderer");e.length!==0&&e.forEach(t=>{if(t.parentNode&&t.parentNode.parentNode){const r=t.parentNode.parentNode;r.localName==="ytd-rich-item-renderer"&&(r.style.display="none")}})},s=()=>{if(document.querySelector(".ad-showing")){const e=document.querySelector("video");e&&e.duration&&(e.currentTime=e.duration,setTimeout(()=>{const t=document.querySelector("button.ytp-ad-skip-button");t&&t.click()},100))}},d=(e,t,r)=>{if(!e)return!1;let n=!1;for(const o in e)e.hasOwnProperty(o)&&o===t?(e[o]=r,n=!0):e.hasOwnProperty(o)&&typeof e[o]=="object"&&d(e[o],t,r)&&(n=!0);return n},i=(e,t)=>{const r=JSON.parse;JSON.parse=(...n)=>{const o=r.apply(this,n);return d(o,e,t),o},Response.prototype.json=new Proxy(Response.prototype.json,{async apply(...n){const o=await Reflect.apply(...n);return d(o,e,t),o}})};i("adPlacements",[]),i("playerAds",[]),l(),a(),s(),p(()=>{a(),s()})})();
`;vr.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{E.store.plugins?.YoutubeAdblock?.enabled&&(n.url.includes("youtube.com/embed/")?n.executeJavaScript(St):n.parent?.url.includes("youtube.com/embed/")&&n.parent.executeJavaScript(St))})})});var $t={};ne($t,{dispose:()=>Kn,fix:()=>Bn,ping:()=>zn,restart:()=>Yn,scan:()=>Hn,status:()=>Wn,undo:()=>qn});c();var yr=require("child_process"),ze=require("electron"),Z=require("fs"),be=require("path");c();var wt=`# EchoFix bridge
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
$script:Version = '1.6'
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
        deviceId     = ''
        sonarPattern = 'Sonar - Microphone'
        muteSonar    = $true
        mutePhysical = $false
    }
    if ($raw) {
        if ($null -ne $raw.deviceId) { $cfg.deviceId = "$($raw.deviceId)".Trim() }
        if ($null -ne $raw.sonarPattern -and "$($raw.sonarPattern)".Trim() -ne '') { $cfg.sonarPattern = "$($raw.sonarPattern)".Trim() }
        if ($null -ne $raw.muteSonar) { $cfg.muteSonar = [bool]$raw.muteSonar }
        if ($null -ne $raw.mutePhysical) { $cfg.mutePhysical = [bool]$raw.mutePhysical }
    }
    return $cfg
}

# Windows decorates endpoint names differently from one machine to the next
# ("SteelSeries Sonar - Microphone" vs "1- Sonar - Microphone (SteelSeries
# Sonar Virtual Audio Device)"), so a saved choice is compared on a normalised
# form instead of a literal string.
function Normalize-Name([string]$s) {
    if (-not $s) { return '' }
    $t = $s.ToLowerInvariant()
    $t = $t -replace '^\\s*\\d+\\s*[-\\u2013.)]\\s*', ''
    $t = $t -replace '[^a-z0-9]+', ' '
    return ($t -replace '\\s+', ' ').Trim()
}

function Get-NameTokens([string]$s) {
    $n = Normalize-Name $s
    $out = New-Object 'System.Collections.Generic.List[string]'
    if (-not $n) { return , $out }
    $stop = @('the', 'and', 'for', 'with', 'device', 'devices', 'audio', 'output',
        'input', 'render', 'default', 'communications', 'virtual', 'driver', 'primary')
    foreach ($t in $n.Split(' ')) {
        if ($t.Length -lt 2) { continue }
        if ($stop -contains $t) { continue }
        if (-not $out.Contains($t)) { $out.Add($t) }
    }
    return , $out
}

function Test-NameMatch([string]$actual, [string]$wanted) {
    if (-not $actual -or -not $wanted) { return $false }
    if ($actual -eq $wanted) { return $true }

    $a = Normalize-Name $actual
    $w = Normalize-Name $wanted
    if (-not $a -or -not $w) { return $false }
    if ($a -eq $w) { return $true }

    $at = Get-NameTokens $actual
    $wt = Get-NameTokens $wanted
    if ($at.Count -eq 0 -or $wt.Count -eq 0) { return $false }

    # every meaningful word of the saved name appears on the endpoint
    $miss = 0
    foreach ($t in $wt) { if (-not $at.Contains($t)) { $miss++ } }
    if ($miss -eq 0) { return $true }

    # otherwise tolerate one extra qualifier that only one side carries, as
    # long as most of the words still line up and there are at least two of them
    $hit = 0
    foreach ($t in $wt) { if ($at.Contains($t)) { $hit++ } }
    $long = [math]::Max($at.Count, $wt.Count)
    return ($hit -ge 2 -and ($hit / $long) -ge 0.6)
}

function Get-DiscordPids([string]$deviceId) {
    $pids = New-Object 'System.Collections.Generic.List[uint32]'
    foreach ($s in [EchoFix.Audio]::GetSessions($deviceId)) {
        if ($s.Process -match '(?i)discord|vesktop|legcord' -and -not $pids.Contains($s.Pid)) { $pids.Add($s.Pid) }
    }
    return , $pids
}

# every process that currently renders audio on this endpoint - used to explain
# a "nothing to mute" result instead of leaving the user guessing
function Get-DeviceProcs([string]$deviceId) {
    $names = New-Object 'System.Collections.Generic.List[string]'
    foreach ($s in [EchoFix.Audio]::GetSessions($deviceId)) {
        $p = '?'
        if ($s.Process) { $p = "$($s.Process)" }
        if (-not $names.Contains($p)) { $names.Add($p) }
    }
    return , $names
}

function Get-Targets($cfg) {
    $eps = @([EchoFix.Audio]::GetRenderEndpoints())
    $out = New-Object 'System.Collections.Generic.List[object]'
    $seen = @{}

    if ($cfg.muteSonar) {
        # the endpoint id survives a rename but not a driver reinstall, so it is
        # tried first and the name is only the fallback
        $picked = $null
        if ($cfg.deviceId) {
            foreach ($e in $eps) {
                if ($e.Id -eq $cfg.deviceId) { $picked = $e; break }
            }
        }
        if ($picked) {
            $seen[$picked.Id] = $true
            $out.Add(@{ Id = $picked.Id; Name = $picked.Name; IsDefault = $picked.IsDefault })
        } elseif ($cfg.sonarPattern) {
            foreach ($e in $eps) {
                if ($seen.ContainsKey($e.Id)) { continue }
                if (Test-NameMatch $e.Name $cfg.sonarPattern) {
                    $seen[$e.Id] = $true
                    $out.Add(@{ Id = $e.Id; Name = $e.Name; IsDefault = $e.IsDefault })
                }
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
    return , $out
}

# endpoints that were not targeted but do carry Discord audio right now - this
# is what turns a dead end into a one-click answer for the user
function Get-DiscordElsewhere($skip) {
    $out = New-Object 'System.Collections.Generic.List[object]'
    foreach ($e in [EchoFix.Audio]::GetRenderEndpoints()) {
        if ($skip.ContainsKey($e.Id)) { continue }
        $pids = Get-DiscordPids $e.Id
        if ($pids.Count -gt 0) {
            $out.Add(@{ id = $e.Id; name = $e.Name; pids = @($pids) })
        }
    }
    return , $out
}

# Enumerating every endpoint costs a few dozen milliseconds, so the resolved
# target list is reused briefly instead of being rebuilt on every poll.
$script:TargetCacheAt = [datetime]::MinValue
$script:TargetCacheKey = ''
$script:TargetCacheVal = $null

function Get-TargetsCached($cfg) {
    $key = "$($cfg.muteSonar)|$($cfg.mutePhysical)|$($cfg.deviceId)|$($cfg.sonarPattern)"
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
            if ($s.Process -notmatch '(?i)discord|vesktop|legcord') { continue }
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
    $targets = @(Get-TargetsCached $cfg)
    $out = New-Object 'System.Collections.Generic.List[object]'
    $ids = @{}
    $changed = 0
    foreach ($t in $targets) {
        $ids[$t.Id] = $true
        $pids = Get-DiscordPids $t.Id
        $c = 0
        if ($pids.Count -gt 0) { $c = [EchoFix.Audio]::SetMute($t.Id, $pids, $true) }
        $changed += $c
        $out.Add(@{ name = $t.Name; found = $pids.Count; changed = $c; procs = @(Get-DeviceProcs $t.Id) })
    }
    $res = @{ changed = $changed; targets = $out.Count; devices = $out }
    if ($changed -eq 0) {
        $res.elsewhere = @(Get-DiscordElsewhere $ids)
        $res.available = @([EchoFix.Audio]::GetRenderEndpoints() | ForEach-Object { $_.Name })
    }
    return $res
}

function Do-Undo($cfg) {
    $targets = @(Get-TargetsCached $cfg)
    $out = New-Object 'System.Collections.Generic.List[object]'
    $changed = 0
    foreach ($t in $targets) {
        $pids = Get-DiscordPids $t.Id
        $c = 0
        if ($pids.Count -gt 0) { $c = [EchoFix.Audio]::SetMute($t.Id, $pids, $false) }
        $changed += $c
        $out.Add(@{ name = $t.Name; found = $pids.Count; changed = $c; procs = @(Get-DeviceProcs $t.Id) })
    }
    return @{ changed = $changed; targets = $out.Count; devices = $out }
}

function Do-Scan() {
    $out = New-Object 'System.Collections.Generic.List[object]'
    foreach ($e in [EchoFix.Audio]::GetRenderEndpoints()) {
        $apps = New-Object 'System.Collections.Generic.List[object]'
        foreach ($s in [EchoFix.Audio]::GetSessions($e.Id)) {
            $apps.Add(@{ proc = $s.Process; pid = $s.Pid; muted = [bool]$s.Muted })
        }
        $out.Add(@{ id = $e.Id; name = $e.Name; isDefault = [bool]$e.IsDefault; apps = $apps })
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
            'ping' { Reply $id $true @{ pong = $true; pid = $PID; ver = $script:Version } $null }
            'status' { Reply $id $true (Do-Status $cfg) $null }
            'fix' { Reply $id $true (Do-Fix $cfg) $null }
            'undo' { Reply $id $true (Do-Undo $cfg) $null }
            'scan' { Reply $id $true @{ ver = $script:Version; devices = (Do-Scan) } $null }
            default { Reply $id $false $null "unknown cmd: $($req.cmd)" }
        }
    } catch {
        Reply $id $false $null $_.Exception.Message
    }
}
`;var kn="EchoFixBridge.ps1",Sr=4e4,Gn=8e3,G=null,se="",Ln=0,We=!1,Q=null,L=null,N=null,ae=new Map;function Nn(){return process.env.APPDATA||(0,be.join)(process.env.USERPROFILE||".","AppData","Roaming")}function Fn(){let t=(0,be.join)(Nn(),"Vencord","EchoFix");try{(0,Z.mkdirSync)(t,{recursive:!0})}catch{}return t}function Un(){let t=Fn(),e=(0,be.join)(t,kn);try{if((0,Z.readFileSync)(e,"utf8")===wt)return e}catch{}(0,Z.writeFileSync)(e,wt,"utf8");try{(0,Z.unlinkSync)((0,be.join)(t,"EchoFixCore.dll"))}catch{}return e}function wr(t){for(let[,e]of ae)clearTimeout(e.timer),e.reject(new Error(t));ae.clear(),N&&(N(new Error(t)),N=null,L=null)}function Vn(t){let e=t.trim();if(!e)return;let r;try{r=JSON.parse(e)}catch{return}if(r.event==="ready"){L&&(L(),L=null,N=null);return}let n=ae.get(r.id);n&&(ae.delete(r.id),clearTimeout(n.timer),r.ok?n.resolve(r.data):n.reject(new Error(r.error||"bridge error")))}function Be(){let t=G;if(G=null,Q=null,We=!1,se="",wr("bridge stopped"),t){try{t.stdin.end()}catch{}try{t.kill()}catch{}}}function jn(){return G&&!G.killed?Promise.resolve():Q||(Q=new Promise((t,e)=>{L=t,N=e;let r;try{r=(0,yr.spawn)("powershell.exe",["-NoProfile","-ExecutionPolicy","Bypass","-File",Un()],{windowsHide:!0,stdio:["pipe","pipe","pipe"]})}catch(n){Q=null,L=null,N=null,e(n);return}G=r,se="",r.stdout.setEncoding("utf8"),r.stdout.on("data",n=>{se+=n;let i;for(;(i=se.indexOf(`
`))!==-1;){let o=se.slice(0,i);se=se.slice(i+1),Vn(o)}}),r.stderr.setEncoding("utf8"),r.stderr.on("data",()=>{}),r.on("exit",()=>{G===r&&(G=null,Q=null,We=!1),wr("bridge exited")}),r.on("error",n=>{G===r&&(G=null,Q=null),N&&(N(n),N=null,L=null)}),setTimeout(()=>{L&&(L(),L=null,N=null)},Sr)}),Q)}async function Se(t,e){await jn();let r=G;if(!r)throw new Error("bridge is not running");let n=++Ln,i=JSON.stringify({id:n,cmd:t,cfg:e})+`
`,o=We?Gn:Sr;return new Promise((s,a)=>{let l=setTimeout(()=>{ae.delete(n),a(new Error("EchoFix bridge timed out")),Be()},o);ae.set(n,{resolve:s,reject:a,timer:l});try{r.stdin.write(i),We=!0}catch(f){clearTimeout(l),ae.delete(n),a(f)}})}try{ze.app&&typeof ze.app.on=="function"&&ze.app.on("before-quit",()=>Be())}catch{}function zn(t){return Se("ping")}function Wn(t,e){return Se("status",e)}function Bn(t,e){return Se("fix",e)}function qn(t,e){return Se("undo",e)}function Hn(t){return Se("scan")}function Kn(t){Be()}function Yn(t){return Be(),Se("ping")}var $r={ConsoleShortcuts:ct,DirectFileDownload:lt,FixSpotifyEmbeds:lr,FixYoutubeEmbeds:fr,OpenInApp:mt,Translate:vt,VoiceMessages:gt,XSOverlay:yt,YoutubeAdblock:gr,EchoFix:$t};var Er={};for(let[t,e]of Object.entries($r)){let r=Object.entries(e);if(!r.length)continue;let n=Er[t]={};for(let[i,o]of r){let s=`VencordPluginNative_${t}_${i}`;Et.ipcMain.handle(s,o),n[i]=s}}Et.ipcMain.on("VencordGetPluginIpcMethodMap",t=>{t.returnValue=Er});W();c();function It(t,e=300){let r;return function(...n){clearTimeout(r),r=setTimeout(()=>{t(...n)},e)}}me();var v=require("electron"),B=require("fs"),ee=require("fs/promises"),br=require("os"),He=require("path");c();W();me();var we=require("electron");c();W();var Tt=require("electron"),b=["connect-src"],C=[...b,"img-src"],Pr=["style-src","font-src"],Pt=[...C,"media-src"],y=[...C,...Pr],Ir=[...y,"script-src","worker-src"],xt={"http://localhost:*":y,"http://127.0.0.1:*":y,"localhost:*":y,"127.0.0.1:*":y,"*.github.io":y,"github.com":y,"raw.githubusercontent.com":y,"*.gitlab.io":y,"gitlab.com":y,"*.codeberg.page":y,"codeberg.org":y,"*.githack.com":y,"jsdelivr.net":y,"fonts.googleapis.com":Pr,"i.imgur.com":C,"i.ibb.co":C,"i.pinimg.com":C,"files.catbox.moe":y,"cdn.discordapp.com":y,"media.discordapp.net":C,"cdnjs.cloudflare.com":Ir,"cdn.jsdelivr.net":Ir,"api.github.com":b,"ws.audioscrobbler.com":b,"musicbrainz.org":b,"*.listenbrainz.org":b,"coverartarchive.org":b,"archive.org":b,"*.archive.org":b,"translate-pa.googleapis.com":b,"*.vencord.dev":C,"manti.vendicated.dev":C,"decor.fieryflames.dev":b,"ugc.decor.fieryflames.dev":C,"sponsor.ajay.app":b,"dearrow-thumb.ajay.app":C,"usrbg.is-hardly.online":C,"icons.duckduckgo.com":C,"*.tenor.com":Pt,"*.tenor.co":Pt,"*.giphy.com":Pt},qe=(t,e)=>Object.keys(t).find(r=>r.toLowerCase()===e),Jn=t=>{let e={};return t.split(";").forEach(r=>{let[n,...i]=r.trim().split(/\s+/g);n&&!Object.prototype.hasOwnProperty.call(e,n)&&(e[n]=i)}),e},Qn=t=>Object.entries(t).filter(([,e])=>e?.length).map(e=>e.flat().join(" ")).join("; "),Zn=t=>{let e=qe(t,"content-security-policy-report-only");e&&delete t[e];let r=qe(t,"content-security-policy");if(r){let n=Jn(t[r][0]),i=(o,...s)=>{n[o]??=[...n["default-src"]??[]],n[o].push(...s)};i("style-src","'unsafe-inline'"),i("script-src","'unsafe-inline'","'unsafe-eval'");for(let o of["style-src","connect-src","img-src","font-src","media-src","worker-src"])i(o,"blob:","data:","vencord:","vesktop:");for(let[o,s]of Object.entries(k.store.customCspRules))for(let a of s)i(a,o);for(let[o,s]of Object.entries(xt))for(let a of s)i(a,o);t[r]=[Qn(n)]}};function Tr(){Tt.session.defaultSession.webRequest.onHeadersReceived(({responseHeaders:t,resourceType:e,url:r},n)=>{if(t){if(r==="https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html"){let i=qe(t,"content-type")??"content-type";t[i]=["text/html"]}if(e==="mainFrame"&&Zn(t),e==="stylesheet"){let i=qe(t,"content-type");i&&(t[i]=["text/css"])}}n({cancel:!1,responseHeaders:t})}),Tt.session.defaultSession.webRequest.onHeadersReceived=()=>{}}function xr(){we.ipcMain.handle("VencordCspRemoveOverride",ri),we.ipcMain.handle("VencordCspRequestAddOverride",ti),we.ipcMain.handle("VencordCspIsDomainAllowed",ni)}function Xn(t,e){try{let{host:r}=new URL(t);if(/[;'"\\]/.test(r))return!1}catch{return!1}return!(e.length===0||e.some(r=>!y.includes(r)))}function ei(t,e,r){let n=new URL(t).host,i=`${r} wants to allow connections to ${n}`,o=`Unless you recognise and fully trust ${n}, you should cancel this request!

You will have to fully close and restart Discord for the changes to take effect.`;if(e.length===1&&e[0]==="connect-src")return{message:i,detail:o};let s=e.filter(a=>a!=="connect-src").map(a=>{switch(a){case"img-src":return"Images";case"style-src":return"CSS & Themes";case"font-src":return"Fonts";default:throw new Error(`Illegal CSP directive: ${a}`)}}).sort().join(", ");return o=`The following types of content will be allowed to load from ${n}:
${s}

${o}`,{message:i,detail:o}}async function ti(t,e,r,n){if(!Xn(e,r))return"invalid";let i=new URL(e).host;if(i in k.store.customCspRules)return"conflict";let{checkboxChecked:o,response:s}=await we.dialog.showMessageBox({...ei(e,r,n),type:n?"info":"warning",title:"Vencord Host Permissions",buttons:["Cancel","Allow"],defaultId:0,cancelId:0,checkboxLabel:`I fully trust ${i} and understand the risks of allowing connections to it.`,checkboxChecked:!1});return s!==1?"cancelled":o?(k.store.customCspRules[i]=r,"ok"):"unchecked"}function ri(t,e){return e in k.store.customCspRules?(delete k.store.customCspRules[e],!0):!1}function ni(t,e,r){try{let n=new URL(e).host,i=xt[n]??k.store.customCspRules[n];return i?r.every(o=>i.includes(o)):!1}catch{return!1}}c();var ii=/[^\S\r\n]*?\r?(?:\r\n|\n)[^\S\r\n]*?\*[^\S\r\n]?/,oi=/^\\@/;function Ct(t,e={}){return{fileName:t,name:e.name??t.replace(/\.css$/i,""),author:e.author??"Unknown Author",description:e.description??"A Discord Theme.",version:e.version,license:e.license,source:e.source,website:e.website,invite:e.invite}}function Cr(t){return t.charCodeAt(0)===65279&&(t=t.slice(1)),t}function Dr(t,e){if(!t)return Ct(e);let r=t.split("/**",2)?.[1]?.split("*/",1)?.[0];if(!r)return Ct(e);let n={},i="",o="";for(let s of r.split(ii))if(s.length!==0)if(s.charAt(0)==="@"&&s.charAt(1)!==" "){n[i]=o.trim();let a=s.indexOf(" ");i=s.substring(1,a),o=s.substring(a+1)}else o+=" "+s.replace("\\n",`
`).replace(oi,"@");return n[i]=o.trim(),delete n[""],Ct(e,n)}ye();c();var $e=require("path");function X(t,e){let r=(0,$e.normalize)(t+"/"),n=(0,$e.join)(t,e),i=(0,$e.normalize)(n);return i===(0,$e.normalize)(t)||i.startsWith(r)?i:null}c();var Ar=require("electron");function Rr(t){t.webContents.setWindowOpenHandler(({url:e})=>{switch(e){case"about:blank":case"https://discord.com/popout":case"https://ptb.discord.com/popout":case"https://canary.discord.com/popout":return{action:"allow"}}try{var{protocol:r}=new URL(e)}catch{return{action:"deny"}}switch(r){case"http:":case"https:":case"mailto:":case"steam:":case"spotify:":Ar.shell.openExternal(e)}return{action:"deny"}})}var si=(0,He.join)(__dirname,"renderer.css");(0,B.mkdirSync)(J,{recursive:!0});xr();function Mr(){return(0,ee.readFile)(ge,"utf-8").catch(()=>"")}async function ai(){let t=await(0,ee.readdir)(J).catch(()=>[]),e=[];for(let r of t){if(!r.endsWith(".css"))continue;let n=await Or(r).then(Cr).catch(()=>null);n!=null&&e.push(Dr(n,r))}return e}function Or(t){t=t.replace(/\?v=\d+$/,"");let e=X(J,t);return e?(0,ee.readFile)(e,"utf-8"):Promise.reject(`Unsafe path ${t}`)}v.ipcMain.handle("VencordOpenQuickCss",()=>v.shell.openPath(ge));v.ipcMain.handle("VencordOpenExternal",(t,e)=>{try{var{protocol:r}=new URL(e)}catch{throw"Malformed URL"}if(!or.includes(r))throw"Disallowed protocol.";v.shell.openExternal(e).catch(n=>console.error("[Vencord] Failed to open external link",e,n))});v.ipcMain.handle("VencordGetQuickCss",()=>Mr());v.ipcMain.handle("VencordSetQuickCss",(t,e)=>(0,B.writeFileSync)(ge,e));v.ipcMain.handle("VencordGetThemesList",()=>ai());v.ipcMain.handle("VencordGetThemeData",(t,e)=>Or(e));v.ipcMain.handle("VencordGetThemeSystemValues",()=>{let t=v.systemPreferences.getAccentColor?.()??"";return t.length&&t[0]!=="#"&&(t=`#${t}`),{"os-accent-color":t}});v.ipcMain.handle("VencordOpenThemesFolder",()=>v.shell.openPath(J));v.ipcMain.handle("VencordOpenSettingsFolder",()=>v.shell.openPath(ie));var Dt=[];v.ipcMain.handle("VencordInitFileWatchers",({sender:t})=>{Dt.forEach(i=>i.close());let e,r;(0,ee.open)(ge,"a+").then(i=>{i.close(),e=(0,B.watch)(ge,{persistent:!1},It(async()=>{t.postMessage("VencordQuickCssUpdate",await Mr())},50))}).catch(()=>{});let n=(0,B.watch)(J,{persistent:!1},It(()=>{t.postMessage("VencordThemeUpdate",void 0)}));Dt=[e,n,r].filter(Boolean),t.once("destroyed",()=>{e?.close(),n.close(),r?.close(),Dt=[]})});v.ipcMain.on("VencordGetMonacoTheme",t=>{t.returnValue=v.nativeTheme.shouldUseDarkColors?"vs-dark":"vs-light"});v.ipcMain.handle("VencordOpenMonacoEditor",async()=>{let t="Vencord QuickCSS Editor",e=v.BrowserWindow.getAllWindows().find(n=>n.title===t);if(e&&!e.isDestroyed()){e.focus();return}let r=new v.BrowserWindow({title:t,autoHideMenuBar:!0,darkTheme:!0,backgroundColor:v.nativeTheme.shouldUseDarkColors?"#1e1e1e":"white",webPreferences:{preload:(0,He.join)(__dirname,"preload.js"),contextIsolation:!0,nodeIntegration:!1,sandbox:!1}});r.webContents.on("before-input-event",(n,i)=>{if(i.type!=="keyDown")return;let o=i.key.toLowerCase();(i.control&&!i.alt&&!i.shift&&o==="q"||i.alt&&!i.control&&!i.shift&&o==="f4")&&(n.preventDefault(),r.close())}),Rr(r),await r.loadURL("https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html")});v.ipcMain.handle("VencordGetRendererCss",()=>(0,ee.readFile)(si,"utf-8"));v.ipcMain.on("VencordPreloadGetRendererJs",t=>{t.returnValue=(0,B.readFileSync)((0,He.join)(__dirname,"renderer.js"),"utf-8")});v.ipcMain.on("VencordSupportsWindowsMaterial",t=>{t.returnValue=Number((0,br.release)().split(".")[2])>=22621});var le=require("electron"),cn=require("path"),Ft=require("url");W();ye();c();var et=require("electron");c();var Gr=require("module"),ci=(0,Gr.createRequire)("/"),Ee,Ye,Rt,li=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{Ee=ci("worker_threads"),Ye=Ee.Worker,Rt=Ee.isMarkedAsUntransferable}catch{}var ui=Ye?function(t,e,r,n,i){var o=!1,s=new Ye(t+li,{eval:!0}).on("error",function(a){return i(a,null)}).on("message",function(a){return i(null,a)}).on("exit",function(a){a&&!o&&i(new Error("exited with code "+a),null)});return Rt&&(n=n.filter(function(a){return!Rt(a)})),s.postMessage(r,n),s.terminate=function(){return o=!0,Ye.prototype.terminate.call(s)},s}:function(t,e,r,n,i){setImmediate(function(){return i(new Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)});var o=function(){};return{terminate:o,postMessage:o}},I=Uint8Array,ce=Uint16Array,Lr=Int32Array,Mt=new I([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ot=new I([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Nr=new I([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Fr=function(t,e){for(var r=new ce(31),n=0;n<31;++n)r[n]=e+=1<<t[n-1];for(var i=new Lr(r[30]),n=1;n<30;++n)for(var o=r[n];o<r[n+1];++o)i[o]=o-r[n]<<5|n;return{b:r,r:i}},Ee=Fr(Mt,2),_t=Ee.b,fi=Ee.r;_t[28]=258,fi[258]=28;var Ur=Fr(Ot,0),Vr=Ur.b,ss=Ur.r,Ze=new ce(32768);for(m=0;m<32768;++m)q=(m&43690)>>1|(m&21845)<<1,q=(q&52428)>>2|(q&13107)<<2,q=(q&61680)>>4|(q&3855)<<4,Ze[m]=((q&65280)>>8|(q&255)<<8)>>1;var q,m,Ie=(function(t,e,r){for(var n=t.length,i=0,o=new ce(e);i<n;++i)t[i]&&++o[t[i]-1];var s=new ce(e);for(i=1;i<e;++i)s[i]=s[i-1]+o[i-1]<<1;var a;if(r){a=new ce(1<<e);var l=15-e;for(i=0;i<n;++i)if(t[i])for(var f=i<<4|t[i],h=e-t[i],u=s[t[i]-1]++<<h,g=u|(1<<h)-1;u<=g;++u)a[Ze[u]>>l]=f}else for(a=new ce(n),i=0;i<n;++i)t[i]&&(a[i]=Ze[s[t[i]-1]++]>>15-t[i]);return a}),Me=new I(288);for(m=0;m<144;++m)Me[m]=8;var m;for(m=144;m<256;++m)Me[m]=9;var m;for(m=256;m<280;++m)Me[m]=7;var m;for(m=280;m<288;++m)Me[m]=8;var m,jr=new I(32);for(m=0;m<32;++m)jr[m]=5;var m;var zr=Ie(Me,9,1);var Wr=Ie(jr,5,1),Je=function(t){for(var e=t[0],r=1;r<t.length;++r)t[r]>e&&(e=t[r]);return e},D=function(t,e,r){var n=e/8|0;return(t[n]|t[n+1]<<8)>>(e&7)&r},Qe=function(t,e){var r=e/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(e&7)},Br=function(t){return(t+7)/8|0},Xe=function(t,e,r){return(e==null||e<0)&&(e=0),(r==null||r>t.length)&&(r=t.length),new I(t.subarray(e,r))};var qr=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],w=function(t,e,r){var n=new Error(e||qr[t]);if(n.code=t,Error.captureStackTrace&&Error.captureStackTrace(n,w),!r)throw n;return n},Hr=function(t,e,r,n){var i=t.length,o=n?n.length:0;if(!i||e.f&&!e.l)return r||new I(0);var s=!r,a=s||e.i!=2,l=e.i;s&&(r=new I(i*3));var f=function(Bt){var qt=r.length;if(Bt>qt){var Ht=new I(Math.max(qt*2,Bt));Ht.set(r),r=Ht}},h=e.f||0,u=e.p||0,g=e.b||0,_=e.l,ue=e.d,j=e.m,P=e.n,T=i*8;do{if(!_){h=D(t,u,1);var H=D(t,u+1,3);if(u+=3,H)if(H==1)_=zr,ue=Wr,j=9,P=5;else if(H==2){var Pe=D(t,u,31)+257,Oe=D(t,u+10,15)+4,re=Pe+D(t,u+5,31)+1;u+=14;for(var x=new I(re),de=new I(19),S=0;S<Oe;++S)de[Nr[S]]=D(t,u+S*3,7);u+=Oe*3;for(var Te=Je(de),ln=(1<<Te)-1,un=Ie(de,Te,1),S=0;S<re;){var Ut=un[D(t,u,ln)];u+=Ut&15;var $=Ut>>4;if($<16)x[S++]=$;else{var pe=0,_e=0;for($==16?(_e=3+D(t,u,3),u+=2,pe=x[S-1]):$==17?(_e=3+D(t,u,7),u+=3):$==18&&(_e=11+D(t,u,127),u+=7);_e--;)x[S++]=pe}}var Vt=x.subarray(0,Pe),K=x.subarray(Pe);j=Je(Vt),P=Je(K),_=Ie(Vt,j,1),ue=Ie(K,P,1)}else w(1);else{var $=Br(u)+4,z=t[$-4]|t[$-3]<<8,fe=$+z;if(fe>i){l&&w(0);break}a&&f(g+z),r.set(t.subarray($,fe),g),e.b=g+=z,e.p=u=fe*8,e.f=h;continue}if(u>T){l&&w(0);break}}a&&f(g+131072);for(var fn=(1<<j)-1,dn=(1<<P)-1,tt=u;;tt=u){var pe=_[Qe(t,u)&fn],he=pe>>4;if(u+=pe&15,u>T){l&&w(0);break}if(pe||w(2),he<256)r[g++]=he;else if(he==256){tt=u,_=null;break}else{var jt=he-254;if(he>264){var S=he-257,xe=Mt[S];jt=D(t,u,(1<<xe)-1)+_t[S],u+=xe}var rt=ue[Qe(t,u)&dn],nt=rt>>4;rt||w(3),u+=rt&15;var K=Vr[nt];if(nt>3){var xe=Ot[nt];K+=Qe(t,u)&(1<<xe)-1,u+=xe}if(u>T){l&&w(0);break}a&&f(g+131072);var zt=g+jt;if(g<K){var Wt=o-K,pn=Math.min(K,zt);for(Wt+g<0&&w(3);g<pn;++g)r[g]=n[Wt+g]}for(;g<zt;++g)r[g]=r[g-K]}}e.l=_,e.p=tt,e.b=g,e.f=h,_&&(h=1,e.m=j,e.d=ue,e.n=P)}while(!h);return g!=r.length&&s?Xe(r,0,g):r.subarray(0,g)};var di=new I(0);var pi=function(t,e){var r={};for(var n in t)r[n]=t[n];for(var n in e)r[n]=e[n];return r},_r=function(t,e,r){for(var n=t(),i=t.toString(),o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<n.length;++s){var a=n[s],l=o[s];if(typeof a=="function"){e+=";"+l+"=";var f=a.toString();if(a.prototype)if(f.indexOf("[native code]")!=-1){var h=f.indexOf(" ",8)+1;e+=f.slice(h,f.indexOf("(",h))}else{e+=f;for(var u in a.prototype)e+=";"+l+".prototype."+u+"="+a.prototype[u].toString()}else e+=f}else r[l]=a}return e},Ke=[],hi=function(t){var e=[];for(var r in t)t[r].buffer&&e.push((t[r]=new t[r].constructor(t[r])).buffer);return e},mi=function(t,e,r,n){if(!Ke[r]){for(var i="",o={},s=t.length-1,a=0;a<s;++a)i=_r(t[a],i,o);Ke[r]={c:_r(t[s],i,o),e:o}}var l=pi({},Ke[r].e);return ui(Ke[r].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+e.toString()+"}",r,l,hi(l),n)},vi=function(){return[I,ce,Lr,Mt,Ot,Nr,_t,Vr,zr,Wr,Ze,qr,Ie,Je,D,Qe,Br,Xe,w,Hr,kt,Kr,Yr]};var Kr=function(t){return postMessage(t,[t.buffer])},Yr=function(t){return t&&{out:t.size&&new I(t.size),dictionary:t.dictionary}},gi=function(t,e,r,n,i,o){var s=mi(r,n,i,function(a,l){s.terminate(),o(a,l)});return s.postMessage([t,e],e.consume?[t.buffer]:[]),function(){s.terminate()}};var F=function(t,e){return t[e]|t[e+1]<<8},A=function(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0},At=function(t,e){return A(t,e)+A(t,e+4)*4294967296};function yi(t,e,r){return r||(r=e,e={}),typeof r!="function"&&w(7),gi(t,e,[vi],function(n){return Kr(kt(n.data[0],Yr(n.data[1])))},1,r)}function kt(t,e){return Hr(t,{i:2},e&&e.out,e&&e.dictionary)}var bt=typeof TextDecoder<"u"&&new TextDecoder,Si=0;try{bt.decode(di,{stream:!0}),Si=1}catch{}var wi=function(t){for(var e="",r=0;;){var n=t[r++],i=(n>127)+(n>223)+(n>239);if(r+i>t.length)return{s:e,r:Xe(t,r-1)};i?i==3?(n=((n&15)<<18|(t[r++]&63)<<12|(t[r++]&63)<<6|t[r++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?e+=String.fromCharCode((n&31)<<6|t[r++]&63):e+=String.fromCharCode((n&15)<<12|(t[r++]&63)<<6|t[r++]&63):e+=String.fromCharCode(n)}};function $i(t,e){if(e){for(var r="",n=0;n<t.length;n+=16384)r+=String.fromCharCode.apply(null,t.subarray(n,n+16384));return r}else{if(bt)return bt.decode(t);var i=wi(t),o=i.s,r=i.r;return r.length&&w(8),o}}var Ei=function(t,e){return e+30+F(t,e+26)+F(t,e+28)},Ii=function(t,e,r){var n=F(t,e+28),i=F(t,e+30),o=$i(t.subarray(e+46,e+46+n),!(F(t,e+8)&2048)),s=e+46+n,a=Pi(t,s,i,r,A(t,e+20),A(t,e+24),A(t,e+42)),l=a[0],f=a[1],h=a[2];return[F(t,e+10),l,f,o,s+i+F(t,e+32),h]},Pi=function(t,e,r,n,i,o,s){var a=i==4294967295,l=o==4294967295,f=s==4294967295,h=e+r,u=a+l+f;if(n&&u){for(;e+4<h;e+=4+F(t,e+2))if(F(t,e)==1)return[a?At(t,e+4+8*l):i,l?At(t,e+4):o,f?At(t,e+4+8*(l+a)):s,1];n<2&&w(13)}return[i,o,s,0]};var kr=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(t){t()};function Jr(t,e,r){r||(r=e,e={}),typeof r!="function"&&w(7);var n=[],i=function(){for(var P=0;P<n.length;++P)n[P]()},o={},s=function(P,T){kr(function(){r(P,T)})};kr(function(){s=r});for(var a=t.length-22;A(t,a)!=101010256;--a)if(!a||t.length-a>65558)return s(w(13,0,1),null),i;var l=F(t,a+8);if(l){var f=l,h=A(t,a+16),u=A(t,a-20)==117853008;if(u){var g=A(t,a-12);u=A(t,g)==101075792,u&&(f=l=A(t,g+32),h=A(t,g+48))}for(var _=e&&e.filter,ue=function(P){var T=Ii(t,h,u),H=T[0],$=T[1],z=T[2],fe=T[3],Pe=T[4],Oe=T[5],re=Ei(t,Oe);h=Pe;var x=function(S,Te){S?(i(),s(S,null)):(Te&&(o[fe]=Te),--l||s(null,o))};if(!_||_({name:fe,size:$,originalSize:z,compression:H}))if(!H)x(null,Xe(t,re,re+$));else if(H==8){var de=t.subarray(re,re+$);if(z<524288||$>.8*z)try{x(null,kt(de,{out:new I(z)}))}catch(S){x(S,null)}else n.push(yi(de,{size:z},x))}else x(w(14,"unknown compression type "+H,1),null);else x(null,null)},j=0;j<f;++j)ue(j)}else s(null,{});return i}var Xr=require("fs"),U=require("fs/promises"),Gt=require("path");ye();c();function Qr(t){function e(s,a,l,f){let h=0;return h+=s<<0,h+=a<<8,h+=l<<16,h+=f<<24>>>0,h}if(t[0]===80&&t[1]===75&&t[2]===3&&t[3]===4)return t;if(t[0]!==67||t[1]!==114||t[2]!==50||t[3]!==52)throw new Error("Invalid header: Does not start with Cr24");let r=t[4]===3,n=t[4]===2;if(!n&&!r||t[5]||t[6]||t[7])throw new Error("Unexpected crx format version number.");if(n){let s=e(t[8],t[9],t[10],t[11]),a=e(t[12],t[13],t[14],t[15]),l=16+s+a;return t.subarray(l,t.length)}let o=12+e(t[8],t[9],t[10],t[11]);return t.subarray(o,t.length)}c();var Ti=require("original-fs");async function xi(t,e){try{var r=await fetch(t,e)}catch(i){throw i instanceof Error&&i.cause&&(i=i.cause),new Error(`${e?.method??"GET"} ${t} failed: ${i}`)}if(r.ok)return r;let n=`${e?.method??"GET"} ${t}: ${r.status} ${r.statusText}`;try{let i=await r.text();n+=`
${i}`}catch{}throw new Error(n)}async function Zr(t,e){let n=await(await xi(t,e)).arrayBuffer();return Buffer.from(n)}var Ci=(0,Gt.join)(Le,"ExtensionCache");async function Di(t,e){return await(0,U.mkdir)(e,{recursive:!0}),new Promise((r,n)=>{Jr(t,(i,o)=>{if(i)return void n(i);Promise.all(Object.keys(o).map(async s=>{if(s.startsWith("_metadata/"))return;if(s.includes("\0"))throw new Error(`Invalid filename: "${s}"`);if(s.endsWith("/")){let u=X(e,s);if(!u)throw new Error(`Path traversal detected: "${s}"`);return void await(0,U.mkdir)(u,{recursive:!0})}let l=s.split("/").slice(0,-1).join("/"),f=X(e,l);if(!f)throw new Error(`Path traversal detected: "${s}"`);let h=X(e,s);if(!h)throw new Error(`Path traversal detected: "${s}"`);l&&await(0,U.mkdir)(f,{recursive:!0}),await(0,U.writeFile)(h,o[s])})).then(()=>r()).catch(s=>{(0,U.rm)(e,{recursive:!0,force:!0}),n(s)})})})}async function en(t){let e=(0,Gt.join)(Ci,t);try{await(0,U.access)(e,Xr.constants.F_OK)}catch{let n=`https://clients2.google.com/service/update2/crx?response=redirect&acceptformat=crx2,crx3&x=id%3D${t}%26uc&prodversion=${process.versions.chrome}`,i=await Zr(n,{headers:{"User-Agent":`Electron ${process.versions.electron} ~ Vencord (https://github.com/Vendicated/Vencord)`}});await Di(Qr(i),e).catch(o=>console.error(`Failed to extract extension ${t}`,o))}et.session.defaultSession.extensions?et.session.defaultSession.extensions.loadExtension(e):et.session.defaultSession.loadExtension(e)}Ne||le.app.whenReady().then(()=>{le.protocol.handle("vencord",({url:t})=>{let e=decodeURI(t).slice(10).replace(/\?v=\d+$/,"");if(e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/themes/")){let r=e.slice(8),n=X(J,r);return n?le.net.fetch((0,Ft.pathToFileURL)(n).toString()):new Response(null,{status:404})}switch(e){case"renderer.js.map":case"vencordDesktopRenderer.js.map":case"preload.js.map":case"vencordDesktopPreload.js.map":case"patcher.js.map":case"vencordDesktopMain.js.map":return le.net.fetch((0,Ft.pathToFileURL)((0,cn.join)(__dirname,e)).toString());default:return new Response(null,{status:404})}});try{E.store.enableReactDevtools&&en("fmkadmapgofadopljbjfkapdkoienihi").then(()=>console.info("[Vencord] Installed React Developer Tools")).catch(t=>console.error("[Vencord] Failed to install React Developer Tools",t))}catch{}Tr()});an();
//# sourceURL=file:///VencordPatcher
//# sourceMappingURL=vencord://patcher.js.map
/*! For license information please see patcher.js.LEGAL.txt */
