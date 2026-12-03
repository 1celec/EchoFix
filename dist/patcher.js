// Vencord d07030c
// Standalone: false
// Platform: win32
// Updater Disabled: false
"use strict";var hn=Object.create;var Le=Object.defineProperty;var mn=Object.getOwnPropertyDescriptor;var vn=Object.getOwnPropertyNames;var gn=Object.getPrototypeOf,yn=Object.prototype.hasOwnProperty;var R=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}};var ne=(e,t)=>{for(var r in t)Le(e,r,{get:t[r],enumerable:!0})},Kt=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of vn(t))!yn.call(e,i)&&i!==r&&Le(e,i,{get:()=>t[i],enumerable:!(n=mn(t,i))||n.enumerable});return e};var it=(e,t,r)=>(r=e!=null?hn(gn(e)):{},Kt(t||!e||!e.__esModule?Le(r,"default",{value:e,enumerable:!0}):r,e)),ot=e=>Kt(Le({},"__esModule",{value:!0}),e);var c=R(()=>{"use strict"});var me=R(()=>{"use strict";c()});function $e(e){return async function(){try{return{ok:!0,value:await e(...arguments)}}catch(t){return{ok:!1,error:t instanceof Error?{...t,message:t.message,name:t.name,stack:t.stack}:t}}}}var Yt=R(()=>{"use strict";c()});var Pn={};function ve(...e){let t={cwd:Xt};return at?st("flatpak-spawn",["--host","git",...e],t):st("git",e,t)}async function Sn(){return(await ve("remote","get-url","origin")).stdout.trim().replace(/git@(.+):/,"https://$1/").replace(/\.git$/,"")}async function wn(){await ve("fetch");let e=(await ve("branch","--show-current")).stdout.trim();if(!((await ve("ls-remote","origin",e)).stdout.length>0))return[];let n=(await ve("log",`HEAD...origin/${e}`,"--pretty=format:%an/%h/%s")).stdout.trim();return n?n.split(`
`).map(i=>{let[o,s,...a]=i.split("/");return{hash:s,author:o,message:a.join("/").split(`
`)[0]}}):[]}async function En(){return(await ve("pull")).stdout.includes("Fast-forward")}async function In(){return!(await st(at?"flatpak-spawn":"node",at?["--host","node","scripts/build/build.mjs"]:["scripts/build/build.mjs"],{cwd:Xt})).stderr.includes("Build failed")}var Jt,De,Qt,Zt,Xt,st,at,er=R(()=>{"use strict";c();me();Jt=require("child_process"),De=require("electron"),Qt=require("path"),Zt=require("util");Yt();Xt=(0,Qt.join)(__dirname,".."),st=(0,Zt.promisify)(Jt.execFile),at=!1;De.ipcMain.handle("VencordGetRepo",$e(Sn));De.ipcMain.handle("VencordGetUpdates",$e(wn));De.ipcMain.handle("VencordUpdate",$e(En));De.ipcMain.handle("VencordBuild",$e(In))});var ut,tr,Ae,rr=R(()=>{"use strict";c();ut=Symbol("SettingsStore.isProxy"),tr=Symbol("SettingsStore.getRawTarget"),Ae=class{pathListeners=new Map;prefixListeners=new Map;globalListeners=new Set;proxyContexts=new WeakMap;proxyHandler=(()=>{let t=this;return{get(r,n,i){if(n===ut)return!0;if(n===tr)return r;let o=Reflect.get(r,n,i),s=t.proxyContexts.get(r);if(s==null)return o;let{root:a,path:l}=s;if(!(n in r)&&t.getDefaultValue!=null&&(o=t.getDefaultValue({target:r,key:n,root:a,path:l})),typeof o=="object"&&o!==null&&!o[ut]){let f=`${l}${l&&"."}${n}`;return t.makeProxy(o,a,f)}return o},set(r,n,i){if(i?.[ut]&&(i=i[tr]),r[n]===i)return!0;if(!Reflect.set(r,n,i))return!1;let o=t.proxyContexts.get(r);if(o==null)return!0;let{root:s,path:a}=o,l=`${a}${a&&"."}${n}`;return t.notifyListeners(l,i,s),!0},deleteProperty(r,n){if(!Reflect.deleteProperty(r,n))return!1;let i=t.proxyContexts.get(r);if(i==null)return!0;let{root:o,path:s}=i,a=`${s}${s&&"."}${n}`;return t.notifyListeners(a,void 0,o),!0}}})();constructor(t,r={}){this.plain=t,this.store=this.makeProxy(t),Object.assign(this,r)}makeProxy(t,r=t,n=""){return this.proxyContexts.set(t,{root:r,path:n}),new Proxy(t,this.proxyHandler)}notifyPrefixListeners(t,r,n){for(let i=1;i<=r.length;i++){let o=r.slice(0,i).join(".");this.prefixListeners.get(o)?.forEach(s=>s(n,t))}}notifyListeners(t,r,n){let i=t.split(".");if(i.length>3&&i[0]==="plugins"){let o=i.slice(0,3),s=o.join("."),a=o.reduce((l,f)=>l[f],n);this.globalListeners.forEach(l=>l(n,s)),this.pathListeners.get(s)?.forEach(l=>l(a))}else this.globalListeners.forEach(o=>o(n,t));this.pathListeners.get(t)?.forEach(o=>o(r)),this.notifyPrefixListeners(t,i,r)}setData(t,r){if(this.readOnly)throw new Error("SettingsStore is read-only");if(this.plain=t,this.store=this.makeProxy(t),r){let n=t,i=r.split(".");for(let o of i){if(!n){console.warn(`Settings#setData: Path ${r} does not exist in new data. Not dispatching update`);return}n=n[o]}this.pathListeners.get(r)?.forEach(o=>o(n)),this.notifyPrefixListeners(r,i,n)}this.markAsChanged()}addGlobalChangeListener(t){this.globalListeners.add(t)}addChangeListener(t,r){let n=this.pathListeners.get(t)??new Set;n.add(r),this.pathListeners.set(t,n)}addPrefixChangeListener(t,r){let n=this.prefixListeners.get(t)??new Set;n.add(r),this.prefixListeners.set(t,n)}removeGlobalChangeListener(t){this.globalListeners.delete(t)}removeChangeListener(t,r){let n=this.pathListeners.get(t);n&&(n.delete(r),n.size||this.pathListeners.delete(t))}removePrefixChangeListener(t,r){let n=this.prefixListeners.get(t);n&&(n.delete(r),n.size||this.prefixListeners.delete(t))}markAsChanged(){this.globalListeners.forEach(t=>t(this.plain,""))}}});function ft(e,t){for(let r in t){let n=t[r];typeof n=="object"&&!Array.isArray(n)?(e[r]??={},ft(e[r],n)):e[r]??=n}return e}var nr=R(()=>{"use strict";c()});var ir,Y,ke,ie,J,ge,pt,dt,or,Ne,ye=R(()=>{"use strict";c();ir=require("electron"),Y=require("path"),ke=process.env.VENCORD_USER_DATA_DIR??(process.env.DISCORD_USER_DATA_DIR?(0,Y.join)(process.env.DISCORD_USER_DATA_DIR,"..","VencordData"):(0,Y.join)(ir.app.getPath("userData"),"..","Vencord")),ie=(0,Y.join)(ke,"settings"),J=(0,Y.join)(ke,"themes"),ge=(0,Y.join)(ie,"quickCss.css"),pt=(0,Y.join)(ie,"settings.json"),dt=(0,Y.join)(ie,"native-settings.json"),or=["https:","http:","steam:","spotify:","com.epicgames.launcher:","tidal:","itunes:"],Ne=process.argv.includes("--vanilla")});function sr(e,t){try{return JSON.parse((0,oe.readFileSync)(t,"utf-8"))}catch(r){return r?.code!=="ENOENT"&&console.error(`Failed to read ${e} settings`,r),{}}}var ht,oe,I,$n,ar,L,W=R(()=>{"use strict";c();me();rr();nr();ht=require("electron"),oe=require("fs");ye();(0,oe.mkdirSync)(ie,{recursive:!0});I=new Ae(sr("renderer",pt));I.addGlobalChangeListener(()=>{try{(0,oe.writeFileSync)(pt,JSON.stringify(I.plain,null,4))}catch(e){console.error("Failed to write renderer settings",e)}});ht.ipcMain.on("VencordGetSettings",e=>e.returnValue=I.plain);ht.ipcMain.handle("VencordSetSettings",(e,t,r)=>{I.setData(t,r)});$n={plugins:{},customCspRules:{}},ar=sr("native",dt);ft(ar,$n);L=new Ae(ar);L.addGlobalChangeListener(()=>{try{(0,oe.writeFileSync)(dt,JSON.stringify(L.plain,null,4))}catch(e){console.error("Failed to write native settings",e)}})});function tn(e,t,r){let n=t;if(t in e)return void r(e[n]);Object.defineProperty(e,t,{set(i){delete e[n],e[n]=i,r(i)},configurable:!0,enumerable:!1})}var rn=R(()=>{"use strict";c()});var Ri={};function Ai(e,t){let r=e.slice(4).split(".").map(Number),n=t.slice(4).split(".").map(Number);for(let i=0;i<n.length;i++){if(r[i]>n[i])return!0;if(r[i]<n[i])return!1}return!1}function nn(){if(!process.env.DISABLE_UPDATER_AUTO_PATCHING)try{let e=(0,M.dirname)(process.execPath),t=(0,M.basename)(e),r=(0,M.join)(e,".."),n=(0,V.readdirSync)(r).reduce((f,h)=>h.startsWith("app-")&&Ai(h,f)?h:f,t);if(n===t)return;let i=(0,M.join)(r,t,"resources"),o=(0,M.join)(i,"app.asar"),s=(0,M.join)(r,n,"resources"),a=(0,M.join)(s,"app.asar"),l=(0,M.join)(s,"_app.asar");if(!(0,V.existsSync)(o)||!(0,V.existsSync)(a)||(0,V.existsSync)(l))return;console.info(`[Vencord] Detected Host Update (${t} -> ${n}). Repatching...`),(0,V.renameSync)(a,l),(0,V.copyFileSync)(o,a)}catch(e){console.error("[Vencord] Failed to repatch latest host update",e)}}var on,kt,V,M,sn=R(()=>{"use strict";c();on=require("electron"),kt=it(require("events")),V=require("original-fs"),M=require("path");kt.default.prototype.emit=new Proxy(kt.default.prototype.emit,{apply(e,t,r){return r[0]==="host-updated"&&nn(),Reflect.apply(e,t,r)}}),on.app.on("before-quit",nn)});var _i={};var O,te,bi,Mi,Nt,Oi,an=R(()=>{"use strict";c();rn();O=it(require("electron")),te=require("path");W();ye();console.log("[Vencord] Starting up...");bi=require.main.filename,Mi=require.main.path.endsWith("app.asar")?"_app.asar":"app.asar",Nt=(0,te.join)((0,te.dirname)(bi),"..",Mi),Oi=require((0,te.join)(Nt,"package.json"));require.main.filename=(0,te.join)(Nt,Oi.main);O.app.setAppPath(Nt);if(Ne)console.log("[Vencord] Running in vanilla mode. Not loading Vencord");else{let e=I.store;if(sn(),e.winCtrlQ){let n=O.Menu.buildFromTemplate;O.Menu.buildFromTemplate=function(i){if(i[0]?.label==="&File"){let{submenu:o}=i[0];Array.isArray(o)&&o.push({label:"Quit (Hidden)",visible:!1,acceleratorWorksWhenHidden:!0,accelerator:"Control+Q",click:()=>O.app.quit()})}return n.call(this,i)}}class t extends O.default.BrowserWindow{constructor(i){if(!i?.webPreferences?.preload||!i.title){super(i);return}let{nativeTitleBar:o,disableMinSize:s,transparent:a,macosVibrancyStyle:l,windowsMaterial:f}=e,h=i.webPreferences.preload;i.webPreferences.preload=(0,te.join)(__dirname,"preload.js"),i.webPreferences.sandbox=!1,o&&delete i.frame,s&&(i.minWidth=0,i.minHeight=0),a&&(i.transparent=!0,i.backgroundColor="#00000000"),f&&f!=="none"&&(i.backgroundMaterial=f,i.backgroundColor="#00000000"),process.env.DISCORD_PRELOAD=h,super(i),s&&(this.setMinimumSize=(u,g)=>{})}}Object.assign(t,O.default.BrowserWindow),Object.defineProperty(t,"name",{value:"BrowserWindow",configurable:!0});let r=require.resolve("electron");delete require.cache[r].exports,require.cache[r].exports={...O.default,BrowserWindow:t},tn(global,"appSettings",n=>{n.set("DANGEROUS_ENABLE_DEVTOOLS_ONLY_ENABLE_IF_YOU_KNOW_WHAT_YOURE_DOING",!0)}),process.env.DATA_DIR=(0,te.join)(O.app.getPath("userData"),"..","Vencord")}console.log("[Vencord] Loading original Discord app.asar");require(require.main.filename)});c();c();c();er();c();me();var It=require("electron");c();var ct={};ne(ct,{initDevtoolsOpenEagerLoad:()=>Tn});c();function Tn(e){let t=()=>e.sender.executeJavaScript("Vencord.Plugins.plugins.ConsoleShortcuts.eagerLoad(true)");e.sender.isDevToolsOpened()?t():e.sender.once("devtools-opened",()=>t())}var lt={};ne(lt,{saveAttachment:()=>Cn});c();var xn=new Set(["cdn.discordapp.com","media.discordapp.net"]);async function Cn(e,t){let r=new URL(t),{hostname:n,protocol:i}=r;if(!xn.has(n))throw new Error(`Disallowed host: ${n}`);if(i!=="https:")throw new Error(`Disallowed protocol: ${i}`);e.sender.downloadURL(t)}var lr={};c();W();var Ue=require("electron"),Fe=[];function cr(){let e=[];for(let t=Fe.length-1;t>=0;t--){let{processId:r,routingId:n}=Fe[t],i=Ue.webFrameMain.fromId(r,n);if(!i){Fe.splice(t,1);continue}e.push(i)}return e}Ue.app.on("browser-window-created",(e,t)=>{t.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{if(n.url.startsWith("https://open.spotify.com/embed/")){cr();let{routingId:i,processId:o}=n;Fe.push({routingId:i,processId:o});let s=I.store.plugins?.FixSpotifyEmbeds;if(!s?.enabled)return;n.executeJavaScript(`
                    globalThis._vcVolume = ${s.volume/100};
                    const original = Audio.prototype.play;
                    Audio.prototype.play = function() {
                        this.volume = _vcVolume;
                        return original.apply(this, arguments);
                    }
                `)}})})});I.addChangeListener("plugins.FixSpotifyEmbeds.volume",e=>{try{cr().forEach(t=>t.executeJavaScript(`globalThis._vcVolume = ${e/100}`))}catch(t){console.error("FixSpotifyEmbeds: Failed to update volume",t)}});var fr={};c();W();var ur=require("electron");ur.app.on("browser-window-created",(e,t)=>{t.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{if(n.url.startsWith("https://www.youtube.com/")){if(!I.store.plugins?.FixYoutubeEmbeds?.enabled)return;n.executeJavaScript(`
                new MutationObserver(() => {
                    if(
                        document.querySelector('div.ytp-error-content-wrap-subreason a[href*="www.youtube.com/watch?v="]')
                    ) location.reload()
                }).observe(document.body, { childList: true, subtree:true });
                `)}})})});var mt={};ne(mt,{resolveRedirect:()=>An});c();var pr=require("https"),Dn=/^https:\/\/(spotify\.link|s\.team)\/.+$/;function dr(e){return new Promise((t,r)=>{let n=(0,pr.request)(new URL(e),{method:"HEAD"},i=>{t(i.headers.location?dr(i.headers.location):e)});n.on("error",r),n.end()})}async function An(e,t){return Dn.test(t)?dr(t):t}var vt={};ne(vt,{makeDeeplTranslateRequest:()=>Rn,makeKagiTranslateRequest:()=>bn});c();async function Rn(e,t,r,n){let i=t?"https://api.deepl.com/v2/translate":"https://api-free.deepl.com/v2/translate";try{let o=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`DeepL-Auth-Key ${r}`},body:n}),s=await o.text();return{status:o.status,data:s}}catch(o){return{status:-1,data:String(o)}}}async function bn(e,t,r,n,i){let o="https://translate.kagi.com/api/translate";try{let s=await fetch(o,{method:"POST",headers:{"Content-Type":"application/json",Cookie:`kagi_session=${t}`},body:JSON.stringify({text:r,from:n,to:i,model:"standard"})}),a=await s.json();return{status:s.status,data:a}}catch(s){return{status:-1,data:String(s)}}}var gt={};ne(gt,{readRecording:()=>Mn});c();var hr=require("electron"),Ve=require("fs/promises"),Re=require("path");async function Mn(e,t){t=(0,Re.normalize)(t);let r=(0,Re.basename)(t),n=(0,Re.normalize)(hr.app.getPath("userData")+"/");if(!/^\d*recording\.ogg$/.test(r)||!t.startsWith(n))return null;try{let i=await(0,Ve.readFile)(t);return(0,Ve.rm)(t).catch(()=>{}),new Uint8Array(i.buffer)}catch{return null}}var yt={};ne(yt,{closeSocket:()=>_n,sendToOverlay:()=>On});c();var mr=require("dgram"),je=null;function On(e,t){t.messageType=t.type;let r=JSON.stringify(t);je??=(0,mr.createSocket)("udp4"),je.send(r,42069,"127.0.0.1")}function _n(){je?.close(),je=null}var gr={};c();W();var vr=require("electron");c();var St=`"use strict";(()=>{if(window.adguardInjected)return;window.adguardInjected=!0;const c=["#__ffYoutube1","#__ffYoutube2","#__ffYoutube3","#__ffYoutube4","#feed-pyv-container","#feedmodule-PRO","#homepage-chrome-side-promo","#merch-shelf","#offer-module",'#pla-shelf > ytd-pla-shelf-renderer[class="style-scope ytd-watch"]',"#pla-shelf","#premium-yva","#promo-info","#promo-list","#promotion-shelf","#related > ytd-watch-next-secondary-results-renderer > #items > ytd-compact-promoted-video-renderer.ytd-watch-next-secondary-results-renderer","#search-pva","#shelf-pyv-container","#video-masthead","#watch-branded-actions","#watch-buy-urls","#watch-channel-brand-div","#watch7-branded-banner","#YtKevlarVisibilityIdentifier","#YtSparklesVisibilityIdentifier",".carousel-offer-url-container",".companion-ad-container",".GoogleActiveViewElement",'.list-view[style="margin: 7px 0pt;"]',".promoted-sparkles-text-search-root-container",".promoted-videos",".searchView.list-view",".sparkles-light-cta",".watch-extra-info-column",".watch-extra-info-right",".ytd-carousel-ad-renderer",".ytd-compact-promoted-video-renderer",".ytd-companion-slot-renderer",".ytd-merch-shelf-renderer",".ytd-player-legacy-desktop-watch-ads-renderer",".ytd-promoted-sparkles-text-search-renderer",".ytd-promoted-video-renderer",".ytd-search-pyv-renderer",".ytd-video-masthead-ad-v3-renderer",".ytp-ad-action-interstitial-background-container",".ytp-ad-action-interstitial-slot",".ytp-ad-image-overlay",".ytp-ad-overlay-container",".ytp-ad-progress",".ytp-ad-progress-list",'[class*="ytd-display-ad-"]','[layout*="display-ad-"]','a[href^="http://www.youtube.com/cthru?"]','a[href^="https://www.youtube.com/cthru?"]',"ytd-action-companion-ad-renderer","ytd-banner-promo-renderer","ytd-compact-promoted-video-renderer","ytd-companion-slot-renderer","ytd-display-ad-renderer","ytd-promoted-sparkles-text-search-renderer","ytd-promoted-sparkles-web-renderer","ytd-search-pyv-renderer","ytd-single-option-survey-renderer","ytd-video-masthead-ad-advertiser-info-renderer","ytd-video-masthead-ad-v3-renderer","YTM-PROMOTED-VIDEO-RENDERER"],l=()=>{const e=c;if(!e)return;const t=e.join(", ")+" { display: none!important; }",r=document.createElement("style");r.textContent=t,document.head.appendChild(r)},p=e=>{new MutationObserver(r=>{e(r)}).observe(document.documentElement,{childList:!0,subtree:!0})},a=()=>{const e=document.querySelectorAll("#contents > ytd-rich-item-renderer ytd-display-ad-renderer");e.length!==0&&e.forEach(t=>{if(t.parentNode&&t.parentNode.parentNode){const r=t.parentNode.parentNode;r.localName==="ytd-rich-item-renderer"&&(r.style.display="none")}})},s=()=>{if(document.querySelector(".ad-showing")){const e=document.querySelector("video");e&&e.duration&&(e.currentTime=e.duration,setTimeout(()=>{const t=document.querySelector("button.ytp-ad-skip-button");t&&t.click()},100))}},d=(e,t,r)=>{if(!e)return!1;let n=!1;for(const o in e)e.hasOwnProperty(o)&&o===t?(e[o]=r,n=!0):e.hasOwnProperty(o)&&typeof e[o]=="object"&&d(e[o],t,r)&&(n=!0);return n},i=(e,t)=>{const r=JSON.parse;JSON.parse=(...n)=>{const o=r.apply(this,n);return d(o,e,t),o},Response.prototype.json=new Proxy(Response.prototype.json,{async apply(...n){const o=await Reflect.apply(...n);return d(o,e,t),o}})};i("adPlacements",[]),i("playerAds",[]),l(),a(),s(),p(()=>{a(),s()})})();
`;vr.app.on("browser-window-created",(e,t)=>{t.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{I.store.plugins?.YoutubeAdblock?.enabled&&(n.url.includes("youtube.com/embed/")?n.executeJavaScript(St):n.parent?.url.includes("youtube.com/embed/")&&n.parent.executeJavaScript(St))})})});var Et={};ne(Et,{dispose:()=>Kn,fix:()=>Bn,ping:()=>zn,restart:()=>Yn,scan:()=>Hn,status:()=>Wn,undo:()=>qn});c();var yr=require("child_process"),ze=require("electron"),Z=require("fs"),be=require("path");c();var wt=`# EchoFix bridge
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
    $out = New-Object 'System.Collections.Generic.List[object]'
    $changed = 0
    foreach ($t in (Get-TargetsCached $cfg)) {
        $pids = Get-DiscordPids $t.Id
        $c = 0
        if ($pids.Count -gt 0) { $c = [EchoFix.Audio]::SetMute($t.Id, $pids, $true) }
        $changed += $c
        $out.Add(@{ name = $t.Name; found = $pids.Count; changed = $c; procs = @(Get-DeviceProcs $t.Id) })
    }
    return @{ changed = $changed; targets = @($out.Count); devices = $out }
}

function Do-Undo($cfg) {
    $out = New-Object 'System.Collections.Generic.List[object]'
    $changed = 0
    foreach ($t in (Get-TargetsCached $cfg)) {
        $pids = Get-DiscordPids $t.Id
        $c = 0
        if ($pids.Count -gt 0) { $c = [EchoFix.Audio]::SetMute($t.Id, $pids, $false) }
        $changed += $c
        $out.Add(@{ name = $t.Name; found = $pids.Count; changed = $c; procs = @(Get-DeviceProcs $t.Id) })
    }
    return @{ changed = $changed; targets = @($out.Count); devices = $out }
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
`;var Ln="EchoFixBridge.ps1",Sr=4e4,Gn=8e3,G=null,se="",kn=0,We=!1,Q=null,k=null,N=null,ae=new Map;function Nn(){return process.env.APPDATA||(0,be.join)(process.env.USERPROFILE||".","AppData","Roaming")}function Fn(){let e=(0,be.join)(Nn(),"Vencord","EchoFix");try{(0,Z.mkdirSync)(e,{recursive:!0})}catch{}return e}function Un(){let e=Fn(),t=(0,be.join)(e,Ln);try{if((0,Z.readFileSync)(t,"utf8")===wt)return t}catch{}(0,Z.writeFileSync)(t,wt,"utf8");try{(0,Z.unlinkSync)((0,be.join)(e,"EchoFixCore.dll"))}catch{}return t}function wr(e){for(let[,t]of ae)clearTimeout(t.timer),t.reject(new Error(e));ae.clear(),N&&(N(new Error(e)),N=null,k=null)}function Vn(e){let t=e.trim();if(!t)return;let r;try{r=JSON.parse(t)}catch{return}if(r.event==="ready"){k&&(k(),k=null,N=null);return}let n=ae.get(r.id);n&&(ae.delete(r.id),clearTimeout(n.timer),r.ok?n.resolve(r.data):n.reject(new Error(r.error||"bridge error")))}function Be(){let e=G;if(G=null,Q=null,We=!1,se="",wr("bridge stopped"),e){try{e.stdin.end()}catch{}try{e.kill()}catch{}}}function jn(){return G&&!G.killed?Promise.resolve():Q||(Q=new Promise((e,t)=>{k=e,N=t;let r;try{r=(0,yr.spawn)("powershell.exe",["-NoProfile","-ExecutionPolicy","Bypass","-File",Un()],{windowsHide:!0,stdio:["pipe","pipe","pipe"]})}catch(n){Q=null,k=null,N=null,t(n);return}G=r,se="",r.stdout.setEncoding("utf8"),r.stdout.on("data",n=>{se+=n;let i;for(;(i=se.indexOf(`
`))!==-1;){let o=se.slice(0,i);se=se.slice(i+1),Vn(o)}}),r.stderr.setEncoding("utf8"),r.stderr.on("data",()=>{}),r.on("exit",()=>{G===r&&(G=null,Q=null,We=!1),wr("bridge exited")}),r.on("error",n=>{G===r&&(G=null,Q=null),N&&(N(n),N=null,k=null)}),setTimeout(()=>{k&&(k(),k=null,N=null)},Sr)}),Q)}async function Se(e,t){await jn();let r=G;if(!r)throw new Error("bridge is not running");let n=++kn,i=JSON.stringify({id:n,cmd:e,cfg:t})+`
`,o=We?Gn:Sr;return new Promise((s,a)=>{let l=setTimeout(()=>{ae.delete(n),a(new Error("EchoFix bridge timed out")),Be()},o);ae.set(n,{resolve:s,reject:a,timer:l});try{r.stdin.write(i),We=!0}catch(f){clearTimeout(l),ae.delete(n),a(f)}})}try{ze.app&&typeof ze.app.on=="function"&&ze.app.on("before-quit",()=>Be())}catch{}function zn(){return Se("ping")}function Wn(e){return Se("status",e)}function Bn(e){return Se("fix",e)}function qn(e){return Se("undo",e)}function Hn(){return Se("scan")}function Kn(){Be()}function Yn(){return Be(),Se("ping")}var Er={ConsoleShortcuts:ct,DirectFileDownload:lt,FixSpotifyEmbeds:lr,FixYoutubeEmbeds:fr,OpenInApp:mt,Translate:vt,VoiceMessages:gt,XSOverlay:yt,YoutubeAdblock:gr,EchoFix:Et};var Ir={};for(let[e,t]of Object.entries(Er)){let r=Object.entries(t);if(!r.length)continue;let n=Ir[e]={};for(let[i,o]of r){let s=`VencordPluginNative_${e}_${i}`;It.ipcMain.handle(s,o),n[i]=s}}It.ipcMain.on("VencordGetPluginIpcMethodMap",e=>{e.returnValue=Ir});W();c();function Pt(e,t=300){let r;return function(...n){clearTimeout(r),r=setTimeout(()=>{e(...n)},t)}}me();var v=require("electron"),B=require("fs"),ee=require("fs/promises"),br=require("os"),He=require("path");c();W();me();var we=require("electron");c();W();var xt=require("electron"),b=["connect-src"],$=[...b,"img-src"],Tr=["style-src","font-src"],Tt=[...$,"media-src"],y=[...$,...Tr],Pr=[...y,"script-src","worker-src"],Ct={"http://localhost:*":y,"http://127.0.0.1:*":y,"localhost:*":y,"127.0.0.1:*":y,"*.github.io":y,"github.com":y,"raw.githubusercontent.com":y,"*.gitlab.io":y,"gitlab.com":y,"*.codeberg.page":y,"codeberg.org":y,"*.githack.com":y,"jsdelivr.net":y,"fonts.googleapis.com":Tr,"i.imgur.com":$,"i.ibb.co":$,"i.pinimg.com":$,"files.catbox.moe":y,"cdn.discordapp.com":y,"media.discordapp.net":$,"cdnjs.cloudflare.com":Pr,"cdn.jsdelivr.net":Pr,"api.github.com":b,"ws.audioscrobbler.com":b,"musicbrainz.org":b,"*.listenbrainz.org":b,"coverartarchive.org":b,"archive.org":b,"*.archive.org":b,"translate-pa.googleapis.com":b,"*.vencord.dev":$,"manti.vendicated.dev":$,"decor.fieryflames.dev":b,"ugc.decor.fieryflames.dev":$,"sponsor.ajay.app":b,"dearrow-thumb.ajay.app":$,"usrbg.is-hardly.online":$,"icons.duckduckgo.com":$,"*.tenor.com":Tt,"*.tenor.co":Tt,"*.giphy.com":Tt},qe=(e,t)=>Object.keys(e).find(r=>r.toLowerCase()===t),Jn=e=>{let t={};return e.split(";").forEach(r=>{let[n,...i]=r.trim().split(/\s+/g);n&&!Object.prototype.hasOwnProperty.call(t,n)&&(t[n]=i)}),t},Qn=e=>Object.entries(e).filter(([,t])=>t?.length).map(t=>t.flat().join(" ")).join("; "),Zn=e=>{let t=qe(e,"content-security-policy-report-only");t&&delete e[t];let r=qe(e,"content-security-policy");if(r){let n=Jn(e[r][0]),i=(o,...s)=>{n[o]??=[...n["default-src"]??[]],n[o].push(...s)};i("style-src","'unsafe-inline'"),i("script-src","'unsafe-inline'","'unsafe-eval'");for(let o of["style-src","connect-src","img-src","font-src","media-src","worker-src"])i(o,"blob:","data:","vencord:","vesktop:");for(let[o,s]of Object.entries(L.store.customCspRules))for(let a of s)i(a,o);for(let[o,s]of Object.entries(Ct))for(let a of s)i(a,o);e[r]=[Qn(n)]}};function xr(){xt.session.defaultSession.webRequest.onHeadersReceived(({responseHeaders:e,resourceType:t,url:r},n)=>{if(e){if(r==="https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html"){let i=qe(e,"content-type")??"content-type";e[i]=["text/html"]}if(t==="mainFrame"&&Zn(e),t==="stylesheet"){let i=qe(e,"content-type");i&&(e[i]=["text/css"])}}n({cancel:!1,responseHeaders:e})}),xt.session.defaultSession.webRequest.onHeadersReceived=()=>{}}function Cr(){we.ipcMain.handle("VencordCspRemoveOverride",ri),we.ipcMain.handle("VencordCspRequestAddOverride",ti),we.ipcMain.handle("VencordCspIsDomainAllowed",ni)}function Xn(e,t){try{let{host:r}=new URL(e);if(/[;'"\\]/.test(r))return!1}catch{return!1}return!(t.length===0||t.some(r=>!y.includes(r)))}function ei(e,t,r){let n=new URL(e).host,i=`${r} wants to allow connections to ${n}`,o=`Unless you recognise and fully trust ${n}, you should cancel this request!

You will have to fully close and restart Discord for the changes to take effect.`;if(t.length===1&&t[0]==="connect-src")return{message:i,detail:o};let s=t.filter(a=>a!=="connect-src").map(a=>{switch(a){case"img-src":return"Images";case"style-src":return"CSS & Themes";case"font-src":return"Fonts";default:throw new Error(`Illegal CSP directive: ${a}`)}}).sort().join(", ");return o=`The following types of content will be allowed to load from ${n}:
${s}

${o}`,{message:i,detail:o}}async function ti(e,t,r,n){if(!Xn(t,r))return"invalid";let i=new URL(t).host;if(i in L.store.customCspRules)return"conflict";let{checkboxChecked:o,response:s}=await we.dialog.showMessageBox({...ei(t,r,n),type:n?"info":"warning",title:"Vencord Host Permissions",buttons:["Cancel","Allow"],defaultId:0,cancelId:0,checkboxLabel:`I fully trust ${i} and understand the risks of allowing connections to it.`,checkboxChecked:!1});return s!==1?"cancelled":o?(L.store.customCspRules[i]=r,"ok"):"unchecked"}function ri(e,t){return t in L.store.customCspRules?(delete L.store.customCspRules[t],!0):!1}function ni(e,t,r){try{let n=new URL(t).host,i=Ct[n]??L.store.customCspRules[n];return i?r.every(o=>i.includes(o)):!1}catch{return!1}}c();var ii=/[^\S\r\n]*?\r?(?:\r\n|\n)[^\S\r\n]*?\*[^\S\r\n]?/,oi=/^\\@/;function $t(e,t={}){return{fileName:e,name:t.name??e.replace(/\.css$/i,""),author:t.author??"Unknown Author",description:t.description??"A Discord Theme.",version:t.version,license:t.license,source:t.source,website:t.website,invite:t.invite}}function $r(e){return e.charCodeAt(0)===65279&&(e=e.slice(1)),e}function Dr(e,t){if(!e)return $t(t);let r=e.split("/**",2)?.[1]?.split("*/",1)?.[0];if(!r)return $t(t);let n={},i="",o="";for(let s of r.split(ii))if(s.length!==0)if(s.charAt(0)==="@"&&s.charAt(1)!==" "){n[i]=o.trim();let a=s.indexOf(" ");i=s.substring(1,a),o=s.substring(a+1)}else o+=" "+s.replace("\\n",`
`).replace(oi,"@");return n[i]=o.trim(),delete n[""],$t(t,n)}ye();c();var Ee=require("path");function X(e,t){let r=(0,Ee.normalize)(e+"/"),n=(0,Ee.join)(e,t),i=(0,Ee.normalize)(n);return i===(0,Ee.normalize)(e)||i.startsWith(r)?i:null}c();var Ar=require("electron");function Rr(e){e.webContents.setWindowOpenHandler(({url:t})=>{switch(t){case"about:blank":case"https://discord.com/popout":case"https://ptb.discord.com/popout":case"https://canary.discord.com/popout":return{action:"allow"}}try{var{protocol:r}=new URL(t)}catch{return{action:"deny"}}switch(r){case"http:":case"https:":case"mailto:":case"steam:":case"spotify:":Ar.shell.openExternal(t)}return{action:"deny"}})}var si=(0,He.join)(__dirname,"renderer.css");(0,B.mkdirSync)(J,{recursive:!0});Cr();function Mr(){return(0,ee.readFile)(ge,"utf-8").catch(()=>"")}async function ai(){let e=await(0,ee.readdir)(J).catch(()=>[]),t=[];for(let r of e){if(!r.endsWith(".css"))continue;let n=await Or(r).then($r).catch(()=>null);n!=null&&t.push(Dr(n,r))}return t}function Or(e){e=e.replace(/\?v=\d+$/,"");let t=X(J,e);return t?(0,ee.readFile)(t,"utf-8"):Promise.reject(`Unsafe path ${e}`)}v.ipcMain.handle("VencordOpenQuickCss",()=>v.shell.openPath(ge));v.ipcMain.handle("VencordOpenExternal",(e,t)=>{try{var{protocol:r}=new URL(t)}catch{throw"Malformed URL"}if(!or.includes(r))throw"Disallowed protocol.";v.shell.openExternal(t).catch(n=>console.error("[Vencord] Failed to open external link",t,n))});v.ipcMain.handle("VencordGetQuickCss",()=>Mr());v.ipcMain.handle("VencordSetQuickCss",(e,t)=>(0,B.writeFileSync)(ge,t));v.ipcMain.handle("VencordGetThemesList",()=>ai());v.ipcMain.handle("VencordGetThemeData",(e,t)=>Or(t));v.ipcMain.handle("VencordGetThemeSystemValues",()=>{let e=v.systemPreferences.getAccentColor?.()??"";return e.length&&e[0]!=="#"&&(e=`#${e}`),{"os-accent-color":e}});v.ipcMain.handle("VencordOpenThemesFolder",()=>v.shell.openPath(J));v.ipcMain.handle("VencordOpenSettingsFolder",()=>v.shell.openPath(ie));var Dt=[];v.ipcMain.handle("VencordInitFileWatchers",({sender:e})=>{Dt.forEach(i=>i.close());let t,r;(0,ee.open)(ge,"a+").then(i=>{i.close(),t=(0,B.watch)(ge,{persistent:!1},Pt(async()=>{e.postMessage("VencordQuickCssUpdate",await Mr())},50))}).catch(()=>{});let n=(0,B.watch)(J,{persistent:!1},Pt(()=>{e.postMessage("VencordThemeUpdate",void 0)}));Dt=[t,n,r].filter(Boolean),e.once("destroyed",()=>{t?.close(),n.close(),r?.close(),Dt=[]})});v.ipcMain.on("VencordGetMonacoTheme",e=>{e.returnValue=v.nativeTheme.shouldUseDarkColors?"vs-dark":"vs-light"});v.ipcMain.handle("VencordOpenMonacoEditor",async()=>{let e="Vencord QuickCSS Editor",t=v.BrowserWindow.getAllWindows().find(n=>n.title===e);if(t&&!t.isDestroyed()){t.focus();return}let r=new v.BrowserWindow({title:e,autoHideMenuBar:!0,darkTheme:!0,backgroundColor:v.nativeTheme.shouldUseDarkColors?"#1e1e1e":"white",webPreferences:{preload:(0,He.join)(__dirname,"preload.js"),contextIsolation:!0,nodeIntegration:!1,sandbox:!1}});r.webContents.on("before-input-event",(n,i)=>{if(i.type!=="keyDown")return;let o=i.key.toLowerCase();(i.control&&!i.alt&&!i.shift&&o==="q"||i.alt&&!i.control&&!i.shift&&o==="f4")&&(n.preventDefault(),r.close())}),Rr(r),await r.loadURL("https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html")});v.ipcMain.handle("VencordGetRendererCss",()=>(0,ee.readFile)(si,"utf-8"));v.ipcMain.on("VencordPreloadGetRendererJs",e=>{e.returnValue=(0,B.readFileSync)((0,He.join)(__dirname,"renderer.js"),"utf-8")});v.ipcMain.on("VencordSupportsWindowsMaterial",e=>{e.returnValue=Number((0,br.release)().split(".")[2])>=22621});var le=require("electron"),cn=require("path"),Ft=require("url");W();ye();c();var et=require("electron");c();var Gr=require("module"),ci=(0,Gr.createRequire)("/"),Ie,Ye,Rt,li=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{Ie=ci("worker_threads"),Ye=Ie.Worker,Rt=Ie.isMarkedAsUntransferable}catch{}var ui=Ye?function(e,t,r,n,i){var o=!1,s=new Ye(e+li,{eval:!0}).on("error",function(a){return i(a,null)}).on("message",function(a){return i(null,a)}).on("exit",function(a){a&&!o&&i(new Error("exited with code "+a),null)});return Rt&&(n=n.filter(function(a){return!Rt(a)})),s.postMessage(r,n),s.terminate=function(){return o=!0,Ye.prototype.terminate.call(s)},s}:function(e,t,r,n,i){setImmediate(function(){return i(new Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)});var o=function(){};return{terminate:o,postMessage:o}},P=Uint8Array,ce=Uint16Array,kr=Int32Array,Mt=new P([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ot=new P([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Nr=new P([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Fr=function(e,t){for(var r=new ce(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new kr(r[30]),n=1;n<30;++n)for(var o=r[n];o<r[n+1];++o)i[o]=o-r[n]<<5|n;return{b:r,r:i}},Ie=Fr(Mt,2),_t=Ie.b,fi=Ie.r;_t[28]=258,fi[258]=28;var Ur=Fr(Ot,0),Vr=Ur.b,ss=Ur.r,Ze=new ce(32768);for(m=0;m<32768;++m)q=(m&43690)>>1|(m&21845)<<1,q=(q&52428)>>2|(q&13107)<<2,q=(q&61680)>>4|(q&3855)<<4,Ze[m]=((q&65280)>>8|(q&255)<<8)>>1;var q,m,Pe=(function(e,t,r){for(var n=e.length,i=0,o=new ce(t);i<n;++i)e[i]&&++o[e[i]-1];var s=new ce(t);for(i=1;i<t;++i)s[i]=s[i-1]+o[i-1]<<1;var a;if(r){a=new ce(1<<t);var l=15-t;for(i=0;i<n;++i)if(e[i])for(var f=i<<4|e[i],h=t-e[i],u=s[e[i]-1]++<<h,g=u|(1<<h)-1;u<=g;++u)a[Ze[u]>>l]=f}else for(a=new ce(n),i=0;i<n;++i)e[i]&&(a[i]=Ze[s[e[i]-1]++]>>15-e[i]);return a}),Me=new P(288);for(m=0;m<144;++m)Me[m]=8;var m;for(m=144;m<256;++m)Me[m]=9;var m;for(m=256;m<280;++m)Me[m]=7;var m;for(m=280;m<288;++m)Me[m]=8;var m,jr=new P(32);for(m=0;m<32;++m)jr[m]=5;var m;var zr=Pe(Me,9,1);var Wr=Pe(jr,5,1),Je=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},D=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},Qe=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},Br=function(e){return(e+7)/8|0},Xe=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new P(e.subarray(t,r))};var qr=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],w=function(e,t,r){var n=new Error(t||qr[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,w),!r)throw n;return n},Hr=function(e,t,r,n){var i=e.length,o=n?n.length:0;if(!i||t.f&&!t.l)return r||new P(0);var s=!r,a=s||t.i!=2,l=t.i;s&&(r=new P(i*3));var f=function(Bt){var qt=r.length;if(Bt>qt){var Ht=new P(Math.max(qt*2,Bt));Ht.set(r),r=Ht}},h=t.f||0,u=t.p||0,g=t.b||0,_=t.l,ue=t.d,j=t.m,T=t.n,x=i*8;do{if(!_){h=D(e,u,1);var H=D(e,u+1,3);if(u+=3,H)if(H==1)_=zr,ue=Wr,j=9,T=5;else if(H==2){var Te=D(e,u,31)+257,Oe=D(e,u+10,15)+4,re=Te+D(e,u+5,31)+1;u+=14;for(var C=new P(re),pe=new P(19),S=0;S<Oe;++S)pe[Nr[S]]=D(e,u+S*3,7);u+=Oe*3;for(var xe=Je(pe),ln=(1<<xe)-1,un=Pe(pe,xe,1),S=0;S<re;){var Ut=un[D(e,u,ln)];u+=Ut&15;var E=Ut>>4;if(E<16)C[S++]=E;else{var de=0,_e=0;for(E==16?(_e=3+D(e,u,3),u+=2,de=C[S-1]):E==17?(_e=3+D(e,u,7),u+=3):E==18&&(_e=11+D(e,u,127),u+=7);_e--;)C[S++]=de}}var Vt=C.subarray(0,Te),K=C.subarray(Te);j=Je(Vt),T=Je(K),_=Pe(Vt,j,1),ue=Pe(K,T,1)}else w(1);else{var E=Br(u)+4,z=e[E-4]|e[E-3]<<8,fe=E+z;if(fe>i){l&&w(0);break}a&&f(g+z),r.set(e.subarray(E,fe),g),t.b=g+=z,t.p=u=fe*8,t.f=h;continue}if(u>x){l&&w(0);break}}a&&f(g+131072);for(var fn=(1<<j)-1,pn=(1<<T)-1,tt=u;;tt=u){var de=_[Qe(e,u)&fn],he=de>>4;if(u+=de&15,u>x){l&&w(0);break}if(de||w(2),he<256)r[g++]=he;else if(he==256){tt=u,_=null;break}else{var jt=he-254;if(he>264){var S=he-257,Ce=Mt[S];jt=D(e,u,(1<<Ce)-1)+_t[S],u+=Ce}var rt=ue[Qe(e,u)&pn],nt=rt>>4;rt||w(3),u+=rt&15;var K=Vr[nt];if(nt>3){var Ce=Ot[nt];K+=Qe(e,u)&(1<<Ce)-1,u+=Ce}if(u>x){l&&w(0);break}a&&f(g+131072);var zt=g+jt;if(g<K){var Wt=o-K,dn=Math.min(K,zt);for(Wt+g<0&&w(3);g<dn;++g)r[g]=n[Wt+g]}for(;g<zt;++g)r[g]=r[g-K]}}t.l=_,t.p=tt,t.b=g,t.f=h,_&&(h=1,t.m=j,t.d=ue,t.n=T)}while(!h);return g!=r.length&&s?Xe(r,0,g):r.subarray(0,g)};var pi=new P(0);var di=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r},_r=function(e,t,r){for(var n=e(),i=e.toString(),o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<n.length;++s){var a=n[s],l=o[s];if(typeof a=="function"){t+=";"+l+"=";var f=a.toString();if(a.prototype)if(f.indexOf("[native code]")!=-1){var h=f.indexOf(" ",8)+1;t+=f.slice(h,f.indexOf("(",h))}else{t+=f;for(var u in a.prototype)t+=";"+l+".prototype."+u+"="+a.prototype[u].toString()}else t+=f}else r[l]=a}return t},Ke=[],hi=function(e){var t=[];for(var r in e)e[r].buffer&&t.push((e[r]=new e[r].constructor(e[r])).buffer);return t},mi=function(e,t,r,n){if(!Ke[r]){for(var i="",o={},s=e.length-1,a=0;a<s;++a)i=_r(e[a],i,o);Ke[r]={c:_r(e[s],i,o),e:o}}var l=di({},Ke[r].e);return ui(Ke[r].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+t.toString()+"}",r,l,hi(l),n)},vi=function(){return[P,ce,kr,Mt,Ot,Nr,_t,Vr,zr,Wr,Ze,qr,Pe,Je,D,Qe,Br,Xe,w,Hr,Lt,Kr,Yr]};var Kr=function(e){return postMessage(e,[e.buffer])},Yr=function(e){return e&&{out:e.size&&new P(e.size),dictionary:e.dictionary}},gi=function(e,t,r,n,i,o){var s=mi(r,n,i,function(a,l){s.terminate(),o(a,l)});return s.postMessage([e,t],t.consume?[e.buffer]:[]),function(){s.terminate()}};var F=function(e,t){return e[t]|e[t+1]<<8},A=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},At=function(e,t){return A(e,t)+A(e,t+4)*4294967296};function yi(e,t,r){return r||(r=t,t={}),typeof r!="function"&&w(7),gi(e,t,[vi],function(n){return Kr(Lt(n.data[0],Yr(n.data[1])))},1,r)}function Lt(e,t){return Hr(e,{i:2},t&&t.out,t&&t.dictionary)}var bt=typeof TextDecoder<"u"&&new TextDecoder,Si=0;try{bt.decode(pi,{stream:!0}),Si=1}catch{}var wi=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:Xe(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function Ei(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(bt)return bt.decode(e);var i=wi(e),o=i.s,r=i.r;return r.length&&w(8),o}}var Ii=function(e,t){return t+30+F(e,t+26)+F(e,t+28)},Pi=function(e,t,r){var n=F(e,t+28),i=F(e,t+30),o=Ei(e.subarray(t+46,t+46+n),!(F(e,t+8)&2048)),s=t+46+n,a=Ti(e,s,i,r,A(e,t+20),A(e,t+24),A(e,t+42)),l=a[0],f=a[1],h=a[2];return[F(e,t+10),l,f,o,s+i+F(e,t+32),h]},Ti=function(e,t,r,n,i,o,s){var a=i==4294967295,l=o==4294967295,f=s==4294967295,h=t+r,u=a+l+f;if(n&&u){for(;t+4<h;t+=4+F(e,t+2))if(F(e,t)==1)return[a?At(e,t+4+8*l):i,l?At(e,t+4):o,f?At(e,t+4+8*(l+a)):s,1];n<2&&w(13)}return[i,o,s,0]};var Lr=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(e){e()};function Jr(e,t,r){r||(r=t,t={}),typeof r!="function"&&w(7);var n=[],i=function(){for(var T=0;T<n.length;++T)n[T]()},o={},s=function(T,x){Lr(function(){r(T,x)})};Lr(function(){s=r});for(var a=e.length-22;A(e,a)!=101010256;--a)if(!a||e.length-a>65558)return s(w(13,0,1),null),i;var l=F(e,a+8);if(l){var f=l,h=A(e,a+16),u=A(e,a-20)==117853008;if(u){var g=A(e,a-12);u=A(e,g)==101075792,u&&(f=l=A(e,g+32),h=A(e,g+48))}for(var _=t&&t.filter,ue=function(T){var x=Pi(e,h,u),H=x[0],E=x[1],z=x[2],fe=x[3],Te=x[4],Oe=x[5],re=Ii(e,Oe);h=Te;var C=function(S,xe){S?(i(),s(S,null)):(xe&&(o[fe]=xe),--l||s(null,o))};if(!_||_({name:fe,size:E,originalSize:z,compression:H}))if(!H)C(null,Xe(e,re,re+E));else if(H==8){var pe=e.subarray(re,re+E);if(z<524288||E>.8*z)try{C(null,Lt(pe,{out:new P(z)}))}catch(S){C(S,null)}else n.push(yi(pe,{size:z},C))}else C(w(14,"unknown compression type "+H,1),null);else C(null,null)},j=0;j<f;++j)ue(j)}else s(null,{});return i}var Xr=require("fs"),U=require("fs/promises"),Gt=require("path");ye();c();function Qr(e){function t(s,a,l,f){let h=0;return h+=s<<0,h+=a<<8,h+=l<<16,h+=f<<24>>>0,h}if(e[0]===80&&e[1]===75&&e[2]===3&&e[3]===4)return e;if(e[0]!==67||e[1]!==114||e[2]!==50||e[3]!==52)throw new Error("Invalid header: Does not start with Cr24");let r=e[4]===3,n=e[4]===2;if(!n&&!r||e[5]||e[6]||e[7])throw new Error("Unexpected crx format version number.");if(n){let s=t(e[8],e[9],e[10],e[11]),a=t(e[12],e[13],e[14],e[15]),l=16+s+a;return e.subarray(l,e.length)}let o=12+t(e[8],e[9],e[10],e[11]);return e.subarray(o,e.length)}c();var xi=require("original-fs");async function Ci(e,t){try{var r=await fetch(e,t)}catch(i){throw i instanceof Error&&i.cause&&(i=i.cause),new Error(`${t?.method??"GET"} ${e} failed: ${i}`)}if(r.ok)return r;let n=`${t?.method??"GET"} ${e}: ${r.status} ${r.statusText}`;try{let i=await r.text();n+=`
${i}`}catch{}throw new Error(n)}async function Zr(e,t){let n=await(await Ci(e,t)).arrayBuffer();return Buffer.from(n)}var $i=(0,Gt.join)(ke,"ExtensionCache");async function Di(e,t){return await(0,U.mkdir)(t,{recursive:!0}),new Promise((r,n)=>{Jr(e,(i,o)=>{if(i)return void n(i);Promise.all(Object.keys(o).map(async s=>{if(s.startsWith("_metadata/"))return;if(s.includes("\0"))throw new Error(`Invalid filename: "${s}"`);if(s.endsWith("/")){let u=X(t,s);if(!u)throw new Error(`Path traversal detected: "${s}"`);return void await(0,U.mkdir)(u,{recursive:!0})}let l=s.split("/").slice(0,-1).join("/"),f=X(t,l);if(!f)throw new Error(`Path traversal detected: "${s}"`);let h=X(t,s);if(!h)throw new Error(`Path traversal detected: "${s}"`);l&&await(0,U.mkdir)(f,{recursive:!0}),await(0,U.writeFile)(h,o[s])})).then(()=>r()).catch(s=>{(0,U.rm)(t,{recursive:!0,force:!0}),n(s)})})})}async function en(e){let t=(0,Gt.join)($i,e);try{await(0,U.access)(t,Xr.constants.F_OK)}catch{let n=`https://clients2.google.com/service/update2/crx?response=redirect&acceptformat=crx2,crx3&x=id%3D${e}%26uc&prodversion=${process.versions.chrome}`,i=await Zr(n,{headers:{"User-Agent":`Electron ${process.versions.electron} ~ Vencord (https://github.com/Vendicated/Vencord)`}});await Di(Qr(i),t).catch(o=>console.error(`Failed to extract extension ${e}`,o))}et.session.defaultSession.extensions?et.session.defaultSession.extensions.loadExtension(t):et.session.defaultSession.loadExtension(t)}Ne||le.app.whenReady().then(()=>{le.protocol.handle("vencord",({url:e})=>{let t=decodeURI(e).slice(10).replace(/\?v=\d+$/,"");if(t.endsWith("/")&&(t=t.slice(0,-1)),t.startsWith("/themes/")){let r=t.slice(8),n=X(J,r);return n?le.net.fetch((0,Ft.pathToFileURL)(n).toString()):new Response(null,{status:404})}switch(t){case"renderer.js.map":case"vencordDesktopRenderer.js.map":case"preload.js.map":case"vencordDesktopPreload.js.map":case"patcher.js.map":case"vencordDesktopMain.js.map":return le.net.fetch((0,Ft.pathToFileURL)((0,cn.join)(__dirname,t)).toString());default:return new Response(null,{status:404})}});try{I.store.enableReactDevtools&&en("fmkadmapgofadopljbjfkapdkoienihi").then(()=>console.info("[Vencord] Installed React Developer Tools")).catch(e=>console.error("[Vencord] Failed to install React Developer Tools",e))}catch{}xr()});an();
//# sourceURL=file:///VencordPatcher
//# sourceMappingURL=vencord://patcher.js.map
/*! For license information please see patcher.js.LEGAL.txt */
