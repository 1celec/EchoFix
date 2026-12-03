// Vencord d07030c
// Standalone: false
// Platform: win32
// Updater Disabled: false
"use strict";var lt=Object.defineProperty;var mn=Object.getOwnPropertyDescriptor;var vn=Object.getOwnPropertyNames;var gn=Object.prototype.hasOwnProperty;var Ne=(t,e,r)=>()=>{if(r)throw r[0];try{return t&&(e=t(t=0)),e}catch(n){throw r=[n],n}};var W=(t,e)=>{for(var r in e)lt(t,r,{get:e[r],enumerable:!0})},yn=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of vn(e))!gn.call(t,i)&&i!==r&&lt(t,i,{get:()=>e[i],enumerable:!(n=mn(e,i))||n.enumerable});return t};var Sn=t=>yn(lt({},"__esModule",{value:!0}),t);var c=Ne(()=>{"use strict"});var ge=Ne(()=>{"use strict";c()});function Re(t){return async function(){try{return{ok:!0,value:await t(...arguments)}}catch(e){return{ok:!1,error:e instanceof Error?{...e,message:e.message,name:e.name,stack:e.stack}:e}}}}var rr=Ne(()=>{"use strict";c()});var xn={};function ye(...t){let e={cwd:sr};return ft?ut("flatpak-spawn",["--host","git",...t],e):ut("git",t,e)}async function wn(){return(await ye("remote","get-url","origin")).stdout.trim().replace(/git@(.+):/,"https://$1/").replace(/\.git$/,"")}async function En(){await ye("fetch");let t=(await ye("branch","--show-current")).stdout.trim();if(!((await ye("ls-remote","origin",t)).stdout.length>0))return[];let n=(await ye("log",`HEAD...origin/${t}`,"--pretty=format:%an/%h/%s")).stdout.trim();return n?n.split(`
`).map(i=>{let[o,s,...a]=i.split("/");return{hash:s,author:o,message:a.join("/").split(`
`)[0]}}):[]}async function In(){return(await ye("pull")).stdout.includes("Fast-forward")}async function Pn(){return!(await ut(ft?"flatpak-spawn":"node",ft?["--host","node","scripts/build/build.mjs"]:["scripts/build/build.mjs"],{cwd:sr})).stderr.includes("Build failed")}var nr,Me,ir,or,sr,ut,ft,ar=Ne(()=>{"use strict";c();ge();nr=require("child_process"),Me=require("electron"),ir=require("path"),or=require("util");rr();sr=(0,ir.join)(__dirname,".."),ut=(0,or.promisify)(nr.execFile),ft=!1;Me.ipcMain.handle("VencordGetRepo",Re(wn));Me.ipcMain.handle("VencordGetUpdates",Re(En));Me.ipcMain.handle("VencordUpdate",Re(In));Me.ipcMain.handle("VencordBuild",Re(Pn))});c();c();c();ar();c();ge();var Mt=require("electron");c();var pt={};W(pt,{initDevtoolsOpenEagerLoad:()=>Tn});c();function Tn(t){let e=()=>t.sender.executeJavaScript("Vencord.Plugins.plugins.ConsoleShortcuts.eagerLoad(true)");t.sender.isDevToolsOpened()?e():t.sender.once("devtools-opened",()=>e())}var dt={};W(dt,{saveAttachment:()=>Dn});c();var Cn=new Set(["cdn.discordapp.com","media.discordapp.net"]);async function Dn(t,e){let r=new URL(e),{hostname:n,protocol:i}=r;if(!Cn.has(n))throw new Error(`Disallowed host: ${n}`);if(i!=="https:")throw new Error(`Disallowed protocol: ${i}`);t.sender.downloadURL(e)}var hr={};c();c();ge();c();var ht=Symbol("SettingsStore.isProxy"),cr=Symbol("SettingsStore.getRawTarget"),be=class{pathListeners=new Map;prefixListeners=new Map;globalListeners=new Set;proxyContexts=new WeakMap;proxyHandler=(()=>{let e=this;return{get(r,n,i){if(n===ht)return!0;if(n===cr)return r;let o=Reflect.get(r,n,i),s=e.proxyContexts.get(r);if(s==null)return o;let{root:a,path:u}=s;if(!(n in r)&&e.getDefaultValue!=null&&(o=e.getDefaultValue({target:r,key:n,root:a,path:u})),typeof o=="object"&&o!==null&&!o[ht]){let f=`${u}${u&&"."}${n}`;return e.makeProxy(o,a,f)}return o},set(r,n,i){if(i?.[ht]&&(i=i[cr]),r[n]===i)return!0;if(!Reflect.set(r,n,i))return!1;let o=e.proxyContexts.get(r);if(o==null)return!0;let{root:s,path:a}=o,u=`${a}${a&&"."}${n}`;return e.notifyListeners(u,i,s),!0},deleteProperty(r,n){if(!Reflect.deleteProperty(r,n))return!1;let i=e.proxyContexts.get(r);if(i==null)return!0;let{root:o,path:s}=i,a=`${s}${s&&"."}${n}`;return e.notifyListeners(a,void 0,o),!0}}})();constructor(e,r={}){this.plain=e,this.store=this.makeProxy(e),Object.assign(this,r)}makeProxy(e,r=e,n=""){return this.proxyContexts.set(e,{root:r,path:n}),new Proxy(e,this.proxyHandler)}notifyPrefixListeners(e,r,n){for(let i=1;i<=r.length;i++){let o=r.slice(0,i).join(".");this.prefixListeners.get(o)?.forEach(s=>s(n,e))}}notifyListeners(e,r,n){let i=e.split(".");if(i.length>3&&i[0]==="plugins"){let o=i.slice(0,3),s=o.join("."),a=o.reduce((u,f)=>u[f],n);this.globalListeners.forEach(u=>u(n,s)),this.pathListeners.get(s)?.forEach(u=>u(a))}else this.globalListeners.forEach(o=>o(n,e));this.pathListeners.get(e)?.forEach(o=>o(r)),this.notifyPrefixListeners(e,i,r)}setData(e,r){if(this.readOnly)throw new Error("SettingsStore is read-only");if(this.plain=e,this.store=this.makeProxy(e),r){let n=e,i=r.split(".");for(let o of i){if(!n){console.warn(`Settings#setData: Path ${r} does not exist in new data. Not dispatching update`);return}n=n[o]}this.pathListeners.get(r)?.forEach(o=>o(n)),this.notifyPrefixListeners(r,i,n)}this.markAsChanged()}addGlobalChangeListener(e){this.globalListeners.add(e)}addChangeListener(e,r){let n=this.pathListeners.get(e)??new Set;n.add(r),this.pathListeners.set(e,n)}addPrefixChangeListener(e,r){let n=this.prefixListeners.get(e)??new Set;n.add(r),this.prefixListeners.set(e,n)}removeGlobalChangeListener(e){this.globalListeners.delete(e)}removeChangeListener(e,r){let n=this.pathListeners.get(e);n&&(n.delete(r),n.size||this.pathListeners.delete(e))}removePrefixChangeListener(e,r){let n=this.prefixListeners.get(e);n&&(n.delete(r),n.size||this.prefixListeners.delete(e))}markAsChanged(){this.globalListeners.forEach(e=>e(this.plain,""))}};c();function mt(t,e){for(let r in e){let n=e[r];typeof n=="object"&&!Array.isArray(n)?(t[r]??={},mt(t[r],n)):t[r]??=n}return t}var yt=require("electron"),ne=require("fs");c();var lr=require("electron"),K=require("path"),Ve=process.env.VENCORD_USER_DATA_DIR??(process.env.DISCORD_USER_DATA_DIR?(0,K.join)(process.env.DISCORD_USER_DATA_DIR,"..","VencordData"):(0,K.join)(lr.app.getPath("userData"),"..","Vencord")),re=(0,K.join)(Ve,"settings"),Y=(0,K.join)(Ve,"themes"),Se=(0,K.join)(re,"quickCss.css"),vt=(0,K.join)(re,"settings.json"),gt=(0,K.join)(re,"native-settings.json"),ur=["https:","http:","steam:","spotify:","com.epicgames.launcher:","tidal:","itunes:"];(0,ne.mkdirSync)(re,{recursive:!0});function fr(t,e){try{return JSON.parse((0,ne.readFileSync)(e,"utf-8"))}catch(r){return r?.code!=="ENOENT"&&console.error(`Failed to read ${t} settings`,r),{}}}var D=new be(fr("renderer",vt));D.addGlobalChangeListener(()=>{try{(0,ne.writeFileSync)(vt,JSON.stringify(D.plain,null,4))}catch(t){console.error("Failed to write renderer settings",t)}});yt.ipcMain.on("VencordGetSettings",t=>t.returnValue=D.plain);yt.ipcMain.handle("VencordSetSettings",(t,e,r)=>{D.setData(e,r)});var $n={plugins:{},customCspRules:{}},pr=fr("native",gt);mt(pr,$n);var L=new be(pr);L.addGlobalChangeListener(()=>{try{(0,ne.writeFileSync)(gt,JSON.stringify(L.plain,null,4))}catch(t){console.error("Failed to write native settings",t)}});var je=require("electron"),ze=[];function dr(){let t=[];for(let e=ze.length-1;e>=0;e--){let{processId:r,routingId:n}=ze[e],i=je.webFrameMain.fromId(r,n);if(!i){ze.splice(e,1);continue}t.push(i)}return t}je.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{if(n.url.startsWith("https://open.spotify.com/embed/")){dr();let{routingId:i,processId:o}=n;ze.push({routingId:i,processId:o});let s=D.store.plugins?.FixSpotifyEmbeds;if(!s?.enabled)return;n.executeJavaScript(`
                    globalThis._vcVolume = ${s.volume/100};
                    const original = Audio.prototype.play;
                    Audio.prototype.play = function() {
                        this.volume = _vcVolume;
                        return original.apply(this, arguments);
                    }
                `)}})})});D.addChangeListener("plugins.FixSpotifyEmbeds.volume",t=>{try{dr().forEach(e=>e.executeJavaScript(`globalThis._vcVolume = ${t/100}`))}catch(e){console.error("FixSpotifyEmbeds: Failed to update volume",e)}});var vr={};c();var mr=require("electron");mr.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{if(n.url.startsWith("https://www.youtube.com/")){if(!D.store.plugins?.FixYoutubeEmbeds?.enabled)return;n.executeJavaScript(`
                new MutationObserver(() => {
                    if(
                        document.querySelector('div.ytp-error-content-wrap-subreason a[href*="www.youtube.com/watch?v="]')
                    ) location.reload()
                }).observe(document.body, { childList: true, subtree:true });
                `)}})})});var St={};W(St,{resolveRedirect:()=>Rn});c();var gr=require("https"),An=/^https:\/\/(spotify\.link|s\.team)\/.+$/;function yr(t){return new Promise((e,r)=>{let n=(0,gr.request)(new URL(t),{method:"HEAD"},i=>{e(i.headers.location?yr(i.headers.location):t)});n.on("error",r),n.end()})}async function Rn(t,e){return An.test(e)?yr(e):e}var wt={};W(wt,{makeDeeplTranslateRequest:()=>Mn,makeKagiTranslateRequest:()=>bn});c();async function Mn(t,e,r,n){let i=e?"https://api.deepl.com/v2/translate":"https://api-free.deepl.com/v2/translate";try{let o=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`DeepL-Auth-Key ${r}`},body:n}),s=await o.text();return{status:o.status,data:s}}catch(o){return{status:-1,data:String(o)}}}async function bn(t,e,r,n,i){let o="https://translate.kagi.com/api/translate";try{let s=await fetch(o,{method:"POST",headers:{"Content-Type":"application/json",Cookie:`kagi_session=${e}`},body:JSON.stringify({text:r,from:n,to:i,model:"standard"})}),a=await s.json();return{status:s.status,data:a}}catch(s){return{status:-1,data:String(s)}}}var Et={};W(Et,{readRecording:()=>kn});c();var Sr=require("electron"),We=require("fs/promises"),ke=require("path");async function kn(t,e){e=(0,ke.normalize)(e);let r=(0,ke.basename)(e),n=(0,ke.normalize)(Sr.app.getPath("userData")+"/");if(!/^\d*recording\.ogg$/.test(r)||!e.startsWith(n))return null;try{let i=await(0,We.readFile)(e);return(0,We.rm)(e).catch(()=>{}),new Uint8Array(i.buffer)}catch{return null}}var It={};W(It,{closeSocket:()=>_n,sendToOverlay:()=>On});c();var wr=require("dgram"),Be=null;function On(t,e){e.messageType=e.type;let r=JSON.stringify(e);Be??=(0,wr.createSocket)("udp4"),Be.send(r,42069,"127.0.0.1")}function _n(){Be?.close(),Be=null}var Ir={};c();var Er=require("electron");c();var Pt=`"use strict";(()=>{if(window.adguardInjected)return;window.adguardInjected=!0;const c=["#__ffYoutube1","#__ffYoutube2","#__ffYoutube3","#__ffYoutube4","#feed-pyv-container","#feedmodule-PRO","#homepage-chrome-side-promo","#merch-shelf","#offer-module",'#pla-shelf > ytd-pla-shelf-renderer[class="style-scope ytd-watch"]',"#pla-shelf","#premium-yva","#promo-info","#promo-list","#promotion-shelf","#related > ytd-watch-next-secondary-results-renderer > #items > ytd-compact-promoted-video-renderer.ytd-watch-next-secondary-results-renderer","#search-pva","#shelf-pyv-container","#video-masthead","#watch-branded-actions","#watch-buy-urls","#watch-channel-brand-div","#watch7-branded-banner","#YtKevlarVisibilityIdentifier","#YtSparklesVisibilityIdentifier",".carousel-offer-url-container",".companion-ad-container",".GoogleActiveViewElement",'.list-view[style="margin: 7px 0pt;"]',".promoted-sparkles-text-search-root-container",".promoted-videos",".searchView.list-view",".sparkles-light-cta",".watch-extra-info-column",".watch-extra-info-right",".ytd-carousel-ad-renderer",".ytd-compact-promoted-video-renderer",".ytd-companion-slot-renderer",".ytd-merch-shelf-renderer",".ytd-player-legacy-desktop-watch-ads-renderer",".ytd-promoted-sparkles-text-search-renderer",".ytd-promoted-video-renderer",".ytd-search-pyv-renderer",".ytd-video-masthead-ad-v3-renderer",".ytp-ad-action-interstitial-background-container",".ytp-ad-action-interstitial-slot",".ytp-ad-image-overlay",".ytp-ad-overlay-container",".ytp-ad-progress",".ytp-ad-progress-list",'[class*="ytd-display-ad-"]','[layout*="display-ad-"]','a[href^="http://www.youtube.com/cthru?"]','a[href^="https://www.youtube.com/cthru?"]',"ytd-action-companion-ad-renderer","ytd-banner-promo-renderer","ytd-compact-promoted-video-renderer","ytd-companion-slot-renderer","ytd-display-ad-renderer","ytd-promoted-sparkles-text-search-renderer","ytd-promoted-sparkles-web-renderer","ytd-search-pyv-renderer","ytd-single-option-survey-renderer","ytd-video-masthead-ad-advertiser-info-renderer","ytd-video-masthead-ad-v3-renderer","YTM-PROMOTED-VIDEO-RENDERER"],l=()=>{const e=c;if(!e)return;const t=e.join(", ")+" { display: none!important; }",r=document.createElement("style");r.textContent=t,document.head.appendChild(r)},p=e=>{new MutationObserver(r=>{e(r)}).observe(document.documentElement,{childList:!0,subtree:!0})},a=()=>{const e=document.querySelectorAll("#contents > ytd-rich-item-renderer ytd-display-ad-renderer");e.length!==0&&e.forEach(t=>{if(t.parentNode&&t.parentNode.parentNode){const r=t.parentNode.parentNode;r.localName==="ytd-rich-item-renderer"&&(r.style.display="none")}})},s=()=>{if(document.querySelector(".ad-showing")){const e=document.querySelector("video");e&&e.duration&&(e.currentTime=e.duration,setTimeout(()=>{const t=document.querySelector("button.ytp-ad-skip-button");t&&t.click()},100))}},d=(e,t,r)=>{if(!e)return!1;let n=!1;for(const o in e)e.hasOwnProperty(o)&&o===t?(e[o]=r,n=!0):e.hasOwnProperty(o)&&typeof e[o]=="object"&&d(e[o],t,r)&&(n=!0);return n},i=(e,t)=>{const r=JSON.parse;JSON.parse=(...n)=>{const o=r.apply(this,n);return d(o,e,t),o},Response.prototype.json=new Proxy(Response.prototype.json,{async apply(...n){const o=await Reflect.apply(...n);return d(o,e,t),o}})};i("adPlacements",[]),i("playerAds",[]),l(),a(),s(),p(()=>{a(),s()})})();
`;Er.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{D.store.plugins?.YoutubeAdblock?.enabled&&(n.url.includes("youtube.com/embed/")?n.executeJavaScript(Pt):n.parent?.url.includes("youtube.com/embed/")&&n.parent.executeJavaScript(Pt))})})});var Tt={};W(Tt,{openRecordingsFolder:()=>Gn,saveRecording:()=>Ln});c();var qe=require("electron"),Oe=require("fs"),xt=require("path");function Pr(){return(0,xt.join)(qe.app.getPath("appData"),"Vencord","CamRecord")}async function Ln(t,e,r){try{let n=Pr();(0,Oe.mkdirSync)(n,{recursive:!0});let i=String(r||"recording").replace(/[\\/:*?"<>|\u0000-\u001f]/g,"_").trim().slice(0,80);i||(i="recording"),/\.webm$/i.test(i)||(i+=".webm");let o=(0,xt.join)(n,i);return(0,Oe.writeFileSync)(o,Buffer.from(e)),{ok:!0,file:o,size:e.length}}catch(n){return{ok:!1,error:n.message}}}async function Gn(t){let e=Pr();try{return(0,Oe.mkdirSync)(e,{recursive:!0}),await qe.shell.openPath(e),{ok:!0,dir:e}}catch(r){return{ok:!1,error:r.message}}}var Dt={};W(Dt,{dispose:()=>Zn,fix:()=>Jn,ping:()=>qn,restart:()=>Qn,scan:()=>Yn,status:()=>Hn,undo:()=>Kn});c();var xr=require("child_process"),He=require("electron"),Q=require("fs"),_e=require("path");c();var Ct=`# EchoFix bridge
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
`;var Fn="EchoFixBridge.ps1",Tr=4e4,Nn=8e3,G=null,ie="",Un=0,Je=!1,Z=null,F=null,N=null,oe=new Map;function Vn(){return process.env.APPDATA||(0,_e.join)(process.env.USERPROFILE||".","AppData","Roaming")}function zn(){let t=(0,_e.join)(Vn(),"Vencord","EchoFix");try{(0,Q.mkdirSync)(t,{recursive:!0})}catch{}return t}function jn(){let t=zn(),e=(0,_e.join)(t,Fn);try{if((0,Q.readFileSync)(e,"utf8")===Ct)return e}catch{}(0,Q.writeFileSync)(e,Ct,"utf8");try{(0,Q.unlinkSync)((0,_e.join)(t,"EchoFixCore.dll"))}catch{}return e}function Cr(t){for(let[,e]of oe)clearTimeout(e.timer),e.reject(new Error(t));oe.clear(),N&&(N(new Error(t)),N=null,F=null)}function Wn(t){let e=t.trim();if(!e)return;let r;try{r=JSON.parse(e)}catch{return}if(r.event==="ready"){F&&(F(),F=null,N=null);return}let n=oe.get(r.id);n&&(oe.delete(r.id),clearTimeout(n.timer),r.ok?n.resolve(r.data):n.reject(new Error(r.error||"bridge error")))}function Ke(){let t=G;if(G=null,Z=null,Je=!1,ie="",Cr("bridge stopped"),t){try{t.stdin.end()}catch{}try{t.kill()}catch{}}}function Bn(){return G&&!G.killed?Promise.resolve():Z||(Z=new Promise((t,e)=>{F=t,N=e;let r;try{r=(0,xr.spawn)("powershell.exe",["-NoProfile","-ExecutionPolicy","Bypass","-File",jn()],{windowsHide:!0,stdio:["pipe","pipe","pipe"]})}catch(n){Z=null,F=null,N=null,e(n);return}G=r,ie="",r.stdout.setEncoding("utf8"),r.stdout.on("data",n=>{ie+=n;let i;for(;(i=ie.indexOf(`
`))!==-1;){let o=ie.slice(0,i);ie=ie.slice(i+1),Wn(o)}}),r.stderr.setEncoding("utf8"),r.stderr.on("data",()=>{}),r.on("exit",()=>{G===r&&(G=null,Z=null,Je=!1),Cr("bridge exited")}),r.on("error",n=>{G===r&&(G=null,Z=null),N&&(N(n),N=null,F=null)}),setTimeout(()=>{F&&(F(),F=null,N=null)},Tr)}),Z)}async function we(t,e){await Bn();let r=G;if(!r)throw new Error("bridge is not running");let n=++Un,i=JSON.stringify({id:n,cmd:t,cfg:e})+`
`,o=Je?Nn:Tr;return new Promise((s,a)=>{let u=setTimeout(()=>{oe.delete(n),a(new Error("EchoFix bridge timed out")),Ke()},o);oe.set(n,{resolve:s,reject:a,timer:u});try{r.stdin.write(i),Je=!0}catch(f){clearTimeout(u),oe.delete(n),a(f)}})}try{He.app&&typeof He.app.on=="function"&&He.app.on("before-quit",()=>Ke())}catch{}function qn(){return we("ping")}function Hn(t){return we("status",t)}function Jn(t){return we("fix",t)}function Kn(t){return we("undo",t)}function Yn(){return we("scan")}function Zn(){Ke()}function Qn(){return Ke(),we("ping")}var Rt={};W(Rt,{abort:()=>ci,bridgePath:()=>Ze,devices:()=>ii,level:()=>ai,listOrphans:()=>li,openRecording:()=>hi,openReport:()=>di,openSessionsFolder:()=>pi,ping:()=>ni,purgeRecord:()=>vi,readAudio:()=>fi,recoverOrphan:()=>ui,revealRecording:()=>mi,shutdown:()=>gi,start:()=>oi,stop:()=>si});c();var At=require("child_process"),B=require("electron"),g=require("fs"),h=require("path"),Ye="VoiceJournalBridge.exe",ae=null,P=null,Ee="",Xn=0,se=new Map,$t=[];try{B.app&&typeof B.app.on=="function"&&B.app.on("before-quit",()=>{try{P?.stdin.end()}catch{}})}catch{}function O(){return process.env.APPDATA||(0,h.join)(process.env.USERPROFILE||".","AppData","Roaming")}function ei(){let t=[(0,h.join)(O(),"Vencord","VoiceJournal",Ye),(0,h.join)(O(),"VoiceJournal",Ye)];try{t.push((0,h.join)(__dirname,Ye)),t.push((0,h.join)(__dirname,"..",Ye))}catch{}return t}function Ze(){for(let t of ei())try{if((0,g.existsSync)(t))return t}catch{}return null}function Ie(t){$t.push(t),$t.length>200&&$t.shift(),console.log("[VoiceJournal/native]",t)}function Dr(t){for(let[,e]of se)clearTimeout(e.timer),e.reject(new Error(t));se.clear()}function ti(t){if(t=t.trim(),!t)return;let e;try{e=JSON.parse(t)}catch{Ie("stdout: "+t);return}let r=se.get(e.id);r&&(se.delete(e.id),clearTimeout(r.timer),e.ok?r.resolve(e.result):r.reject(new Error(e.error||"bridge error")))}function ri(){if(P&&!P.killed&&P.exitCode===null)return;let t=Ze();if(!t)throw new Error("VoiceJournalBridge.exe \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F. \u0634\u063A\u0651\u0644 build-bridge.bat \u062F\u0627\u062E\u0644 \u0645\u062C\u0644\u062F VoiceJournal\\sys \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.");Ie("spawning "+t),P=(0,At.spawn)(t,[],{stdio:["pipe","pipe","pipe"],windowsHide:!0}),P.stdout.setEncoding("utf8"),P.stdout.on("data",e=>{Ee+=e;let r;for(;(r=Ee.indexOf(`
`))>=0;){let n=Ee.slice(0,r);Ee=Ee.slice(r+1),ti(n)}}),P.stderr.setEncoding("utf8"),P.stderr.on("data",e=>Ie("stderr: "+e.trim())),P.on("exit",e=>{Ie("exited with "+e),Dr("\u0627\u0646\u0642\u0637\u0639 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0635\u0648\u062A (exit "+e+")"),P=null,Ee=""}),P.on("error",e=>{Ie("spawn error: "+e.message),Dr("\u0641\u0634\u0644 \u062A\u0634\u063A\u064A\u0644 \u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0635\u0648\u062A: "+e.message),P=null})}function ce(t,e=null,r=2e4){try{ri()}catch(i){return Promise.reject(i)}let n=++Xn;return new Promise((i,o)=>{let s=setTimeout(()=>{se.delete(n),o(new Error("\u0627\u0646\u062A\u0647\u062A \u0645\u0647\u0644\u0629 \u0627\u0644\u0631\u062F \u0639\u0644\u0649 \u0627\u0644\u0623\u0645\u0631: "+t))},r);se.set(n,{resolve:i,reject:o,timer:s});try{P.stdin.write(JSON.stringify({id:n,cmd:t,args:e})+`
`)}catch(a){se.delete(n),clearTimeout(s),o(new Error("\u062A\u0639\u0630\u0651\u0631 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0623\u0645\u0631 \u0644\u0644\u0645\u0633\u0627\u0639\u062F: "+a.message))}})}async function ni(t){let e=Ze();if(!e)return{ok:!1,error:"bridge-missing",exe:null};try{let r=await ce("ping",null,1e4);return{ok:!0,exe:e,...r}}catch(r){return{ok:!1,error:r.message,exe:e}}}async function ii(t){try{return{ok:!0,...await ce("devices")}}catch(e){return{ok:!1,error:e.message,render:[],capture:[]}}}async function oi(t,e){try{let r=await ce("start",e,3e4);return r&&typeof r.dir=="string"&&(ae=r.dir),{ok:!0,...r}}catch(r){return{ok:!1,error:r.message}}}async function si(t){try{let e=await ce("stop",null,18e4);ae=null;let r=0;try{e&&e.file&&(r=(0,g.statSync)(e.file).size)}catch{}return{ok:!0,...e,size:r}}catch(e){return ae=null,{ok:!1,error:e.message}}}async function ai(t){try{return{ok:!0,...await ce("level",null,8e3)}}catch(e){return{ok:!1,error:e.message}}}async function ci(t){try{let e=await ce("abort",null,8e3);return ae=null,{ok:!0,...e}}catch(e){return ae=null,{ok:!1,error:e.message}}}async function li(t){let e=(0,h.join)(O(),"VoiceJournal","sessions"),r=[];try{if(!(0,g.existsSync)(e))return{ok:!0,items:r};for(let n of(0,g.readdirSync)(e))try{let i=(0,h.join)(e,n);if(!(0,g.statSync)(i).isDirectory()||ae&&(0,h.resolve)(i)===(0,h.resolve)(ae))continue;let o=(0,h.join)(i,"audio.wav"),s=(0,h.join)(i,"audio.mp3"),a=(0,g.existsSync)(o),u=(0,g.existsSync)(s);if(!a&&!u)continue;let f=u&&!a?s:a?o:s,p=0;try{p=(0,g.statSync)(f).size}catch{}if(p<4e3)continue;let l=null;try{l=JSON.parse((0,g.readFileSync)((0,h.join)(i,"meta.json"),"utf8"))}catch{}if(!l)continue;let d=l.partial===!1;if(a&&!d){let I=1/0;try{I=Date.now()-(0,g.statSync)(f).mtimeMs}catch{}if(I<8e3)continue}r.push({sessionId:n,dir:i,file:f,size:p,ready:d,format:f.endsWith(".mp3")?"mp3":"wav",startedAtMs:Number(l?.startedAtMs)||0,durationMs:Number(l?.durationMs)||0,loopDevice:l?.loopDevice||"",micDevice:l?.micDevice||"",mtime:(()=>{try{return(0,g.statSync)(f).mtimeMs}catch{return 0}})()})}catch{}}catch{}return r.sort((n,i)=>(i.startedAtMs||i.mtime)-(n.startedAtMs||n.mtime)),{ok:!0,items:r}}function ui(t,e){return new Promise(r=>{try{let n=(0,h.resolve)((0,h.join)(O(),"VoiceJournal","sessions")),i=(0,h.resolve)((0,h.join)(n,String(e||"")));if(!(d=>d.toLowerCase().startsWith((n+h.sep).toLowerCase()))(i))return r({ok:!1,error:"\u0645\u0633\u0627\u0631 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D"});if(!(0,g.existsSync)(i))return r({ok:!1,error:"\u0627\u0644\u0645\u062C\u0644\u062F \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F"});let s=Ze();if(!s)return r({ok:!1,error:"bridge-missing"});let a=(0,At.spawn)(s,["--finalize",i],{windowsHide:!0}),u="",f=!1,p=d=>{f||(f=!0,r(d))};a.stdout.setEncoding("utf8"),a.stdout.on("data",d=>{u+=d}),a.stderr.setEncoding("utf8"),a.stderr.on("data",d=>Ie("finalize stderr: "+d.trim()));let l=setTimeout(()=>{try{a.kill()}catch{}p({ok:!1,error:"\u0627\u0646\u062A\u0647\u062A \u0627\u0644\u0645\u0647\u0644\u0629"})},3e5);a.on("exit",()=>{clearTimeout(l);let d=u.trim().split(`
`).filter(Boolean).pop()||"";try{let I=JSON.parse(d);p({...I,ok:!!I.ok})}catch{p({ok:!1,error:"\u0631\u062F \u063A\u064A\u0631 \u0645\u0641\u0647\u0648\u0645 \u0645\u0646 \u0627\u0644\u0645\u0633\u0627\u0639\u062F"})}}),a.on("error",d=>{clearTimeout(l),p({ok:!1,error:d.message})})}catch(n){r({ok:!1,error:n.message})}})}async function fi(t,e){try{let r=(0,h.join)(O(),"VoiceJournal","sessions"),n=String(e||"");if(!n.startsWith(r))throw new Error("\u0645\u0633\u0627\u0631 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D");if(!(0,g.existsSync)(n))throw new Error("\u0627\u0644\u0645\u0644\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F: "+n);let i=(0,g.statSync)(n).size;if(i>600*1024*1024)throw new Error("\u0627\u0644\u0645\u0644\u0641 \u0643\u0628\u064A\u0631 \u062C\u062F\u0627\u064B (\u0623\u0643\u062B\u0631 \u0645\u0646 600MB)");let o=(0,g.readFileSync)(n);return{ok:!0,size:i,data:new Uint8Array(o)}}catch(r){return{ok:!1,error:r.message}}}async function pi(t){let e=(0,h.join)(O(),"VoiceJournal","sessions");try{return await B.shell.openPath(e),{ok:!0,dir:e}}catch(r){return{ok:!1,error:r.message}}}async function di(t,e,r){try{let n=(0,h.join)(O(),"VoiceJournal","reports");(0,g.mkdirSync)(n,{recursive:!0});let i=String(r||"report").replace(/[\\/:*?"<>|\u0000-\u001f]/g,"_").trim();i||(i="report"),/\.html?$/i.test(i)||(i+=".html");let o=(0,h.join)(n,i.slice(0,120));(0,g.writeFileSync)(o,String(e||""),"utf8");let s=await B.shell.openPath(o);return s?{ok:!1,error:s,file:o}:{ok:!0,file:o,size:(0,g.statSync)(o).size}}catch(n){return{ok:!1,error:n.message}}}async function hi(t,e){try{let r=(0,h.join)(O(),"VoiceJournal","sessions"),n=String(e||"");if(!n||!n.startsWith(r))throw new Error("\u0645\u0633\u0627\u0631 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D");if(!(0,g.existsSync)(n))throw new Error("\u0627\u0644\u0645\u0644\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F");let i=await B.shell.openPath(n);return i?{ok:!1,error:i}:{ok:!0}}catch(r){return{ok:!1,error:r.message}}}async function mi(t,e){try{let r=(0,h.join)(O(),"VoiceJournal","sessions"),n=String(e||"");if(!n||!n.startsWith(r))throw new Error("\u0645\u0633\u0627\u0631 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D");if(!(0,g.existsSync)(n))throw new Error("\u0627\u0644\u0645\u0644\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F");return B.shell.showItemInFolder(n),{ok:!0}}catch(r){return{ok:!1,error:r.message}}}async function vi(t,e){let r=[],n=[],i=(0,h.resolve)((0,h.join)(O(),"VoiceJournal","sessions")),o=(0,h.resolve)((0,h.join)(O(),"VoiceJournal","reports")),s=f=>(0,h.resolve)(f).startsWith(i+h.sep),a=String(e?.audioPath||"");if(a)try{let f=(0,h.resolve)(a),p=(0,h.dirname)(f);s(p)&&p!==i&&(0,g.existsSync)(p)?((0,g.rmSync)(p,{recursive:!0,force:!0}),r.push(p)):s(f)&&(0,g.existsSync)(f)?((0,g.rmSync)(f,{force:!0}),r.push(f)):n.push(a+" \u2014 \u0645\u0633\u0627\u0631 \u062E\u0627\u0631\u062C \u0645\u062C\u0644\u062F \u0627\u0644\u062A\u0633\u062C\u064A\u0644\u0627\u062A")}catch(f){n.push(a+" \u2014 "+f.message)}let u=String(e?.reportName||"");if(u)try{let f=u.replace(/[\\/:*?"<>|\u0000-\u001f]/g,"_").trim();f&&!/\.html?$/i.test(f)&&(f+=".html");let p=(0,h.join)(o,f.slice(0,120));f&&(0,g.existsSync)(p)&&((0,g.rmSync)(p,{force:!0}),r.push(p))}catch(f){n.push(u+" \u2014 "+f.message)}return{ok:n.length===0,removed:r,failed:n}}async function gi(t){try{await ce("shutdown",null,5e3)}catch{}try{P?.kill()}catch{}return P=null,{ok:!0}}var $r={ConsoleShortcuts:pt,DirectFileDownload:dt,FixSpotifyEmbeds:hr,FixYoutubeEmbeds:vr,OpenInApp:St,Translate:wt,VoiceMessages:Et,XSOverlay:It,YoutubeAdblock:Ir,CamRecord:Tt,EchoFix:Dt,VoiceJournal:Rt};var Ar={};for(let[t,e]of Object.entries($r)){let r=Object.entries(e);if(!r.length)continue;let n=Ar[t]={};for(let[i,o]of r){let s=`VencordPluginNative_${t}_${i}`;Mt.ipcMain.handle(s,o),n[i]=s}}Mt.ipcMain.on("VencordGetPluginIpcMethodMap",t=>{t.returnValue=Ar});c();function bt(t,e=300){let r;return function(...n){clearTimeout(r),r=setTimeout(()=>{t(...n)},e)}}ge();var S=require("electron"),le=require("fs"),ee=require("fs/promises"),Fr=require("os"),Ft=require("path");c();ge();var Pe=require("electron");c();var Ot=require("electron"),_=["connect-src"],M=[..._,"img-src"],Mr=["style-src","font-src"],kt=[...M,"media-src"],w=[...M,...Mr],Rr=[...w,"script-src","worker-src"],_t={"http://localhost:*":w,"http://127.0.0.1:*":w,"localhost:*":w,"127.0.0.1:*":w,"*.github.io":w,"github.com":w,"raw.githubusercontent.com":w,"*.gitlab.io":w,"gitlab.com":w,"*.codeberg.page":w,"codeberg.org":w,"*.githack.com":w,"jsdelivr.net":w,"fonts.googleapis.com":Mr,"i.imgur.com":M,"i.ibb.co":M,"i.pinimg.com":M,"files.catbox.moe":w,"cdn.discordapp.com":w,"media.discordapp.net":M,"cdnjs.cloudflare.com":Rr,"cdn.jsdelivr.net":Rr,"api.github.com":_,"ws.audioscrobbler.com":_,"musicbrainz.org":_,"*.listenbrainz.org":_,"coverartarchive.org":_,"archive.org":_,"*.archive.org":_,"translate-pa.googleapis.com":_,"*.vencord.dev":M,"manti.vendicated.dev":M,"decor.fieryflames.dev":_,"ugc.decor.fieryflames.dev":M,"sponsor.ajay.app":_,"dearrow-thumb.ajay.app":M,"usrbg.is-hardly.online":M,"icons.duckduckgo.com":M,"*.tenor.com":kt,"*.tenor.co":kt,"*.giphy.com":kt},Qe=(t,e)=>Object.keys(t).find(r=>r.toLowerCase()===e),yi=t=>{let e={};return t.split(";").forEach(r=>{let[n,...i]=r.trim().split(/\s+/g);n&&!Object.prototype.hasOwnProperty.call(e,n)&&(e[n]=i)}),e},Si=t=>Object.entries(t).filter(([,e])=>e?.length).map(e=>e.flat().join(" ")).join("; "),wi=t=>{let e=Qe(t,"content-security-policy-report-only");e&&delete t[e];let r=Qe(t,"content-security-policy");if(r){let n=yi(t[r][0]),i=(o,...s)=>{n[o]??=[...n["default-src"]??[]],n[o].push(...s)};i("style-src","'unsafe-inline'"),i("script-src","'unsafe-inline'","'unsafe-eval'");for(let o of["style-src","connect-src","img-src","font-src","media-src","worker-src"])i(o,"blob:","data:","vencord:","vesktop:");for(let[o,s]of Object.entries(L.store.customCspRules))for(let a of s)i(a,o);for(let[o,s]of Object.entries(_t))for(let a of s)i(a,o);t[r]=[Si(n)]}};function br(){Ot.session.defaultSession.webRequest.onHeadersReceived(({responseHeaders:t,resourceType:e,url:r},n)=>{if(t){if(r==="https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html"){let i=Qe(t,"content-type")??"content-type";t[i]=["text/html"]}if(e==="mainFrame"&&wi(t),e==="stylesheet"){let i=Qe(t,"content-type");i&&(t[i]=["text/css"])}}n({cancel:!1,responseHeaders:t})}),Ot.session.defaultSession.webRequest.onHeadersReceived=()=>{}}function kr(){Pe.ipcMain.handle("VencordCspRemoveOverride",xi),Pe.ipcMain.handle("VencordCspRequestAddOverride",Pi),Pe.ipcMain.handle("VencordCspIsDomainAllowed",Ti)}function Ei(t,e){try{let{host:r}=new URL(t);if(/[;'"\\]/.test(r))return!1}catch{return!1}return!(e.length===0||e.some(r=>!w.includes(r)))}function Ii(t,e,r){let n=new URL(t).host,i=`${r} wants to allow connections to ${n}`,o=`Unless you recognise and fully trust ${n}, you should cancel this request!

You will have to fully close and restart Vesktop for the changes to take effect.`;if(e.length===1&&e[0]==="connect-src")return{message:i,detail:o};let s=e.filter(a=>a!=="connect-src").map(a=>{switch(a){case"img-src":return"Images";case"style-src":return"CSS & Themes";case"font-src":return"Fonts";default:throw new Error(`Illegal CSP directive: ${a}`)}}).sort().join(", ");return o=`The following types of content will be allowed to load from ${n}:
${s}

${o}`,{message:i,detail:o}}async function Pi(t,e,r,n){if(!Ei(e,r))return"invalid";let i=new URL(e).host;if(i in L.store.customCspRules)return"conflict";let{checkboxChecked:o,response:s}=await Pe.dialog.showMessageBox({...Ii(e,r,n),type:n?"info":"warning",title:"Vencord Host Permissions",buttons:["Cancel","Allow"],defaultId:0,cancelId:0,checkboxLabel:`I fully trust ${i} and understand the risks of allowing connections to it.`,checkboxChecked:!1});return s!==1?"cancelled":o?(L.store.customCspRules[i]=r,"ok"):"unchecked"}function xi(t,e){return e in L.store.customCspRules?(delete L.store.customCspRules[e],!0):!1}function Ti(t,e,r){try{let n=new URL(e).host,i=_t[n]??L.store.customCspRules[n];return i?r.every(o=>i.includes(o)):!1}catch{return!1}}c();var Ci=/[^\S\r\n]*?\r?(?:\r\n|\n)[^\S\r\n]*?\*[^\S\r\n]?/,Di=/^\\@/;function Lt(t,e={}){return{fileName:t,name:e.name??t.replace(/\.css$/i,""),author:e.author??"Unknown Author",description:e.description??"A Discord Theme.",version:e.version,license:e.license,source:e.source,website:e.website,invite:e.invite}}function Or(t){return t.charCodeAt(0)===65279&&(t=t.slice(1)),t}function _r(t,e){if(!t)return Lt(e);let r=t.split("/**",2)?.[1]?.split("*/",1)?.[0];if(!r)return Lt(e);let n={},i="",o="";for(let s of r.split(Ci))if(s.length!==0)if(s.charAt(0)==="@"&&s.charAt(1)!==" "){n[i]=o.trim();let a=s.indexOf(" ");i=s.substring(1,a),o=s.substring(a+1)}else o+=" "+s.replace("\\n",`
`).replace(Di,"@");return n[i]=o.trim(),delete n[""],Lt(e,n)}c();var xe=require("path");function X(t,e){let r=(0,xe.normalize)(t+"/"),n=(0,xe.join)(t,e),i=(0,xe.normalize)(n);return i===(0,xe.normalize)(t)||i.startsWith(r)?i:null}c();var Lr=require("electron");function Gr(t){t.webContents.setWindowOpenHandler(({url:e})=>{switch(e){case"about:blank":case"https://discord.com/popout":case"https://ptb.discord.com/popout":case"https://canary.discord.com/popout":return{action:"allow"}}try{var{protocol:r}=new URL(e)}catch{return{action:"deny"}}switch(r){case"http:":case"https:":case"mailto:":case"steam:":case"spotify:":Lr.shell.openExternal(e)}return{action:"deny"}})}var $i=(0,Ft.join)(__dirname,"vencordDesktopRenderer.css");(0,le.mkdirSync)(Y,{recursive:!0});kr();function Nr(){return(0,ee.readFile)(Se,"utf-8").catch(()=>"")}async function Ai(){let t=await(0,ee.readdir)(Y).catch(()=>[]),e=[];for(let r of t){if(!r.endsWith(".css"))continue;let n=await Ur(r).then(Or).catch(()=>null);n!=null&&e.push(_r(n,r))}return e}function Ur(t){t=t.replace(/\?v=\d+$/,"");let e=X(Y,t);return e?(0,ee.readFile)(e,"utf-8"):Promise.reject(`Unsafe path ${t}`)}S.ipcMain.handle("VencordOpenQuickCss",()=>S.shell.openPath(Se));S.ipcMain.handle("VencordOpenExternal",(t,e)=>{try{var{protocol:r}=new URL(e)}catch{throw"Malformed URL"}if(!ur.includes(r))throw"Disallowed protocol.";S.shell.openExternal(e).catch(n=>console.error("[Vencord] Failed to open external link",e,n))});S.ipcMain.handle("VencordGetQuickCss",()=>Nr());S.ipcMain.handle("VencordSetQuickCss",(t,e)=>(0,le.writeFileSync)(Se,e));S.ipcMain.handle("VencordGetThemesList",()=>Ai());S.ipcMain.handle("VencordGetThemeData",(t,e)=>Ur(e));S.ipcMain.handle("VencordGetThemeSystemValues",()=>{let t=S.systemPreferences.getAccentColor?.()??"";return t.length&&t[0]!=="#"&&(t=`#${t}`),{"os-accent-color":t}});S.ipcMain.handle("VencordOpenThemesFolder",()=>S.shell.openPath(Y));S.ipcMain.handle("VencordOpenSettingsFolder",()=>S.shell.openPath(re));var Gt=[];S.ipcMain.handle("VencordInitFileWatchers",({sender:t})=>{Gt.forEach(i=>i.close());let e,r;(0,ee.open)(Se,"a+").then(i=>{i.close(),e=(0,le.watch)(Se,{persistent:!1},bt(async()=>{t.postMessage("VencordQuickCssUpdate",await Nr())},50))}).catch(()=>{});let n=(0,le.watch)(Y,{persistent:!1},bt(()=>{t.postMessage("VencordThemeUpdate",void 0)}));Gt=[e,n,r].filter(Boolean),t.once("destroyed",()=>{e?.close(),n.close(),r?.close(),Gt=[]})});S.ipcMain.on("VencordGetMonacoTheme",t=>{t.returnValue=S.nativeTheme.shouldUseDarkColors?"vs-dark":"vs-light"});S.ipcMain.handle("VencordOpenMonacoEditor",async()=>{let t="Vencord QuickCSS Editor",e=S.BrowserWindow.getAllWindows().find(n=>n.title===t);if(e&&!e.isDestroyed()){e.focus();return}let r=new S.BrowserWindow({title:t,autoHideMenuBar:!0,darkTheme:!0,backgroundColor:S.nativeTheme.shouldUseDarkColors?"#1e1e1e":"white",webPreferences:{preload:(0,Ft.join)(__dirname,"vencordDesktopPreload.js"),contextIsolation:!0,nodeIntegration:!1,sandbox:!1}});r.webContents.on("before-input-event",(n,i)=>{if(i.type!=="keyDown")return;let o=i.key.toLowerCase();(i.control&&!i.alt&&!i.shift&&o==="q"||i.alt&&!i.control&&!i.shift&&o==="f4")&&(n.preventDefault(),r.close())}),Gr(r),await r.loadURL("https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html")});S.ipcMain.handle("VencordGetRendererCss",()=>(0,ee.readFile)($i,"utf-8"));S.ipcMain.on("VencordSupportsWindowsMaterial",t=>{t.returnValue=Number((0,Fr.release)().split(".")[2])>=22621});var fe=require("electron"),ln=require("path"),Ht=require("url");c();var ot=require("electron");c();var jr=require("module"),Ri=(0,jr.createRequire)("/"),Te,et,Ut,Mi=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{Te=Ri("worker_threads"),et=Te.Worker,Ut=Te.isMarkedAsUntransferable}catch{}var bi=et?function(t,e,r,n,i){var o=!1,s=new et(t+Mi,{eval:!0}).on("error",function(a){return i(a,null)}).on("message",function(a){return i(null,a)}).on("exit",function(a){a&&!o&&i(new Error("exited with code "+a),null)});return Ut&&(n=n.filter(function(a){return!Ut(a)})),s.postMessage(r,n),s.terminate=function(){return o=!0,et.prototype.terminate.call(s)},s}:function(t,e,r,n,i){setImmediate(function(){return i(new Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)});var o=function(){};return{terminate:o,postMessage:o}},C=Uint8Array,ue=Uint16Array,Wr=Int32Array,zt=new C([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jt=new C([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Br=new C([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),qr=function(t,e){for(var r=new ue(31),n=0;n<31;++n)r[n]=e+=1<<t[n-1];for(var i=new Wr(r[30]),n=1;n<30;++n)for(var o=r[n];o<r[n+1];++o)i[o]=o-r[n]<<5|n;return{b:r,r:i}},Te=qr(zt,2),Wt=Te.b,ki=Te.r;Wt[28]=258,ki[258]=28;var Hr=qr(jt,0),Jr=Hr.b,Cs=Hr.r,nt=new ue(32768);for(y=0;y<32768;++y)q=(y&43690)>>1|(y&21845)<<1,q=(q&52428)>>2|(q&13107)<<2,q=(q&61680)>>4|(q&3855)<<4,nt[y]=((q&65280)>>8|(q&255)<<8)>>1;var q,y,Ce=(function(t,e,r){for(var n=t.length,i=0,o=new ue(e);i<n;++i)t[i]&&++o[t[i]-1];var s=new ue(e);for(i=1;i<e;++i)s[i]=s[i-1]+o[i-1]<<1;var a;if(r){a=new ue(1<<e);var u=15-e;for(i=0;i<n;++i)if(t[i])for(var f=i<<4|t[i],p=e-t[i],l=s[t[i]-1]++<<p,d=l|(1<<p)-1;l<=d;++l)a[nt[l]>>u]=f}else for(a=new ue(n),i=0;i<n;++i)t[i]&&(a[i]=nt[s[t[i]-1]++]>>15-t[i]);return a}),Le=new C(288);for(y=0;y<144;++y)Le[y]=8;var y;for(y=144;y<256;++y)Le[y]=9;var y;for(y=256;y<280;++y)Le[y]=7;var y;for(y=280;y<288;++y)Le[y]=8;var y,Kr=new C(32);for(y=0;y<32;++y)Kr[y]=5;var y;var Yr=Ce(Le,9,1);var Zr=Ce(Kr,5,1),tt=function(t){for(var e=t[0],r=1;r<t.length;++r)t[r]>e&&(e=t[r]);return e},b=function(t,e,r){var n=e/8|0;return(t[n]|t[n+1]<<8)>>(e&7)&r},rt=function(t,e){var r=e/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(e&7)},Qr=function(t){return(t+7)/8|0},it=function(t,e,r){return(e==null||e<0)&&(e=0),(r==null||r>t.length)&&(r=t.length),new C(t.subarray(e,r))};var Xr=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],x=function(t,e,r){var n=new Error(e||Xr[t]);if(n.code=t,Error.captureStackTrace&&Error.captureStackTrace(n,x),!r)throw n;return n},en=function(t,e,r,n){var i=t.length,o=n?n.length:0;if(!i||e.f&&!e.l)return r||new C(0);var s=!r,a=s||e.i!=2,u=e.i;s&&(r=new C(i*3));var f=function(Xt){var er=r.length;if(Xt>er){var tr=new C(Math.max(er*2,Xt));tr.set(r),r=tr}},p=e.f||0,l=e.p||0,d=e.b||0,I=e.l,pe=e.d,z=e.m,$=e.n,A=i*8;do{if(!I){p=b(t,l,1);var H=b(t,l+1,3);if(l+=3,H)if(H==1)I=Yr,pe=Zr,z=9,$=5;else if(H==2){var De=b(t,l,31)+257,Ge=b(t,l+10,15)+4,te=De+b(t,l+5,31)+1;l+=14;for(var R=new C(te),he=new C(19),E=0;E<Ge;++E)he[Br[E]]=b(t,l+E*3,7);l+=Ge*3;for(var $e=tt(he),un=(1<<$e)-1,fn=Ce(he,$e,1),E=0;E<te;){var Jt=fn[b(t,l,un)];l+=Jt&15;var T=Jt>>4;if(T<16)R[E++]=T;else{var me=0,Fe=0;for(T==16?(Fe=3+b(t,l,3),l+=2,me=R[E-1]):T==17?(Fe=3+b(t,l,7),l+=3):T==18&&(Fe=11+b(t,l,127),l+=7);Fe--;)R[E++]=me}}var Kt=R.subarray(0,De),J=R.subarray(De);z=tt(Kt),$=tt(J),I=Ce(Kt,z,1),pe=Ce(J,$,1)}else x(1);else{var T=Qr(l)+4,j=t[T-4]|t[T-3]<<8,de=T+j;if(de>i){u&&x(0);break}a&&f(d+j),r.set(t.subarray(T,de),d),e.b=d+=j,e.p=l=de*8,e.f=p;continue}if(l>A){u&&x(0);break}}a&&f(d+131072);for(var pn=(1<<z)-1,dn=(1<<$)-1,st=l;;st=l){var me=I[rt(t,l)&pn],ve=me>>4;if(l+=me&15,l>A){u&&x(0);break}if(me||x(2),ve<256)r[d++]=ve;else if(ve==256){st=l,I=null;break}else{var Yt=ve-254;if(ve>264){var E=ve-257,Ae=zt[E];Yt=b(t,l,(1<<Ae)-1)+Wt[E],l+=Ae}var at=pe[rt(t,l)&dn],ct=at>>4;at||x(3),l+=at&15;var J=Jr[ct];if(ct>3){var Ae=jt[ct];J+=rt(t,l)&(1<<Ae)-1,l+=Ae}if(l>A){u&&x(0);break}a&&f(d+131072);var Zt=d+Yt;if(d<J){var Qt=o-J,hn=Math.min(J,Zt);for(Qt+d<0&&x(3);d<hn;++d)r[d]=n[Qt+d]}for(;d<Zt;++d)r[d]=r[d-J]}}e.l=I,e.p=st,e.b=d,e.f=p,I&&(p=1,e.m=z,e.d=pe,e.n=$)}while(!p);return d!=r.length&&s?it(r,0,d):r.subarray(0,d)};var Oi=new C(0);var _i=function(t,e){var r={};for(var n in t)r[n]=t[n];for(var n in e)r[n]=e[n];return r},Vr=function(t,e,r){for(var n=t(),i=t.toString(),o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<n.length;++s){var a=n[s],u=o[s];if(typeof a=="function"){e+=";"+u+"=";var f=a.toString();if(a.prototype)if(f.indexOf("[native code]")!=-1){var p=f.indexOf(" ",8)+1;e+=f.slice(p,f.indexOf("(",p))}else{e+=f;for(var l in a.prototype)e+=";"+u+".prototype."+l+"="+a.prototype[l].toString()}else e+=f}else r[u]=a}return e},Xe=[],Li=function(t){var e=[];for(var r in t)t[r].buffer&&e.push((t[r]=new t[r].constructor(t[r])).buffer);return e},Gi=function(t,e,r,n){if(!Xe[r]){for(var i="",o={},s=t.length-1,a=0;a<s;++a)i=Vr(t[a],i,o);Xe[r]={c:Vr(t[s],i,o),e:o}}var u=_i({},Xe[r].e);return bi(Xe[r].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+e.toString()+"}",r,u,Li(u),n)},Fi=function(){return[C,ue,Wr,zt,jt,Br,Wt,Jr,Yr,Zr,nt,Xr,Ce,tt,b,rt,Qr,it,x,en,Bt,tn,rn]};var tn=function(t){return postMessage(t,[t.buffer])},rn=function(t){return t&&{out:t.size&&new C(t.size),dictionary:t.dictionary}},Ni=function(t,e,r,n,i,o){var s=Gi(r,n,i,function(a,u){s.terminate(),o(a,u)});return s.postMessage([t,e],e.consume?[t.buffer]:[]),function(){s.terminate()}};var U=function(t,e){return t[e]|t[e+1]<<8},k=function(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0},Nt=function(t,e){return k(t,e)+k(t,e+4)*4294967296};function Ui(t,e,r){return r||(r=e,e={}),typeof r!="function"&&x(7),Ni(t,e,[Fi],function(n){return tn(Bt(n.data[0],rn(n.data[1])))},1,r)}function Bt(t,e){return en(t,{i:2},e&&e.out,e&&e.dictionary)}var Vt=typeof TextDecoder<"u"&&new TextDecoder,Vi=0;try{Vt.decode(Oi,{stream:!0}),Vi=1}catch{}var zi=function(t){for(var e="",r=0;;){var n=t[r++],i=(n>127)+(n>223)+(n>239);if(r+i>t.length)return{s:e,r:it(t,r-1)};i?i==3?(n=((n&15)<<18|(t[r++]&63)<<12|(t[r++]&63)<<6|t[r++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?e+=String.fromCharCode((n&31)<<6|t[r++]&63):e+=String.fromCharCode((n&15)<<12|(t[r++]&63)<<6|t[r++]&63):e+=String.fromCharCode(n)}};function ji(t,e){if(e){for(var r="",n=0;n<t.length;n+=16384)r+=String.fromCharCode.apply(null,t.subarray(n,n+16384));return r}else{if(Vt)return Vt.decode(t);var i=zi(t),o=i.s,r=i.r;return r.length&&x(8),o}}var Wi=function(t,e){return e+30+U(t,e+26)+U(t,e+28)},Bi=function(t,e,r){var n=U(t,e+28),i=U(t,e+30),o=ji(t.subarray(e+46,e+46+n),!(U(t,e+8)&2048)),s=e+46+n,a=qi(t,s,i,r,k(t,e+20),k(t,e+24),k(t,e+42)),u=a[0],f=a[1],p=a[2];return[U(t,e+10),u,f,o,s+i+U(t,e+32),p]},qi=function(t,e,r,n,i,o,s){var a=i==4294967295,u=o==4294967295,f=s==4294967295,p=e+r,l=a+u+f;if(n&&l){for(;e+4<p;e+=4+U(t,e+2))if(U(t,e)==1)return[a?Nt(t,e+4+8*u):i,u?Nt(t,e+4):o,f?Nt(t,e+4+8*(u+a)):s,1];n<2&&x(13)}return[i,o,s,0]};var zr=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(t){t()};function nn(t,e,r){r||(r=e,e={}),typeof r!="function"&&x(7);var n=[],i=function(){for(var $=0;$<n.length;++$)n[$]()},o={},s=function($,A){zr(function(){r($,A)})};zr(function(){s=r});for(var a=t.length-22;k(t,a)!=101010256;--a)if(!a||t.length-a>65558)return s(x(13,0,1),null),i;var u=U(t,a+8);if(u){var f=u,p=k(t,a+16),l=k(t,a-20)==117853008;if(l){var d=k(t,a-12);l=k(t,d)==101075792,l&&(f=u=k(t,d+32),p=k(t,d+48))}for(var I=e&&e.filter,pe=function($){var A=Bi(t,p,l),H=A[0],T=A[1],j=A[2],de=A[3],De=A[4],Ge=A[5],te=Wi(t,Ge);p=De;var R=function(E,$e){E?(i(),s(E,null)):($e&&(o[de]=$e),--u||s(null,o))};if(!I||I({name:de,size:T,originalSize:j,compression:H}))if(!H)R(null,it(t,te,te+T));else if(H==8){var he=t.subarray(te,te+T);if(j<524288||T>.8*j)try{R(null,Bt(he,{out:new C(j)}))}catch(E){R(E,null)}else n.push(Ui(he,{size:j},R))}else R(x(14,"unknown compression type "+H,1),null);else R(null,null)},z=0;z<f;++z)pe(z)}else s(null,{});return i}var an=require("fs"),V=require("fs/promises"),qt=require("path");c();function on(t){function e(s,a,u,f){let p=0;return p+=s<<0,p+=a<<8,p+=u<<16,p+=f<<24>>>0,p}if(t[0]===80&&t[1]===75&&t[2]===3&&t[3]===4)return t;if(t[0]!==67||t[1]!==114||t[2]!==50||t[3]!==52)throw new Error("Invalid header: Does not start with Cr24");let r=t[4]===3,n=t[4]===2;if(!n&&!r||t[5]||t[6]||t[7])throw new Error("Unexpected crx format version number.");if(n){let s=e(t[8],t[9],t[10],t[11]),a=e(t[12],t[13],t[14],t[15]),u=16+s+a;return t.subarray(u,t.length)}let o=12+e(t[8],t[9],t[10],t[11]);return t.subarray(o,t.length)}c();var Hi=require("original-fs");async function Ji(t,e){try{var r=await fetch(t,e)}catch(i){throw i instanceof Error&&i.cause&&(i=i.cause),new Error(`${e?.method??"GET"} ${t} failed: ${i}`)}if(r.ok)return r;let n=`${e?.method??"GET"} ${t}: ${r.status} ${r.statusText}`;try{let i=await r.text();n+=`
${i}`}catch{}throw new Error(n)}async function sn(t,e){let n=await(await Ji(t,e)).arrayBuffer();return Buffer.from(n)}var Ki=(0,qt.join)(Ve,"ExtensionCache");async function Yi(t,e){return await(0,V.mkdir)(e,{recursive:!0}),new Promise((r,n)=>{nn(t,(i,o)=>{if(i)return void n(i);Promise.all(Object.keys(o).map(async s=>{if(s.startsWith("_metadata/"))return;if(s.includes("\0"))throw new Error(`Invalid filename: "${s}"`);if(s.endsWith("/")){let l=X(e,s);if(!l)throw new Error(`Path traversal detected: "${s}"`);return void await(0,V.mkdir)(l,{recursive:!0})}let u=s.split("/").slice(0,-1).join("/"),f=X(e,u);if(!f)throw new Error(`Path traversal detected: "${s}"`);let p=X(e,s);if(!p)throw new Error(`Path traversal detected: "${s}"`);u&&await(0,V.mkdir)(f,{recursive:!0}),await(0,V.writeFile)(p,o[s])})).then(()=>r()).catch(s=>{(0,V.rm)(e,{recursive:!0,force:!0}),n(s)})})})}async function cn(t){let e=(0,qt.join)(Ki,t);try{await(0,V.access)(e,an.constants.F_OK)}catch{let n=`https://clients2.google.com/service/update2/crx?response=redirect&acceptformat=crx2,crx3&x=id%3D${t}%26uc&prodversion=${process.versions.chrome}`,i=await sn(n,{headers:{"User-Agent":`Electron ${process.versions.electron} ~ Vencord (https://github.com/Vendicated/Vencord)`}});await Yi(on(i),e).catch(o=>console.error(`Failed to extract extension ${t}`,o))}ot.session.defaultSession.extensions?ot.session.defaultSession.extensions.loadExtension(e):ot.session.defaultSession.loadExtension(e)}fe.app.whenReady().then(()=>{fe.protocol.handle("vencord",({url:t})=>{let e=decodeURI(t).slice(10).replace(/\?v=\d+$/,"");if(e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/themes/")){let r=e.slice(8),n=X(Y,r);return n?fe.net.fetch((0,Ht.pathToFileURL)(n).toString()):new Response(null,{status:404})}switch(e){case"renderer.js.map":case"vencordDesktopRenderer.js.map":case"preload.js.map":case"vencordDesktopPreload.js.map":case"patcher.js.map":case"vencordDesktopMain.js.map":return fe.net.fetch((0,Ht.pathToFileURL)((0,ln.join)(__dirname,e)).toString());default:return new Response(null,{status:404})}});try{D.store.enableReactDevtools&&cn("fmkadmapgofadopljbjfkapdkoienihi").then(()=>console.info("[Vencord] Installed React Developer Tools")).catch(t=>console.error("[Vencord] Failed to install React Developer Tools",t))}catch{}br()});
//# sourceURL=file:///VencordDesktopMain
//# sourceMappingURL=vencord://vencordDesktopMain.js.map
/*! For license information please see vencordDesktopMain.js.LEGAL.txt */
