// Vencord d07030c
// Standalone: false
// Platform: win32
// Updater Disabled: false
"use strict";var Ye=Object.defineProperty;var Hr=Object.getOwnPropertyDescriptor;var Kr=Object.getOwnPropertyNames;var Yr=Object.prototype.hasOwnProperty;var De=(t,e,r)=>()=>{if(r)throw r[0];try{return t&&(e=t(t=0)),e}catch(n){throw r=[n],n}};var J=(t,e)=>{for(var r in e)Ye(t,r,{get:e[r],enumerable:!0})},Jr=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Kr(e))!Yr.call(t,i)&&i!==r&&Ye(t,i,{get:()=>e[i],enumerable:!(n=Hr(e,i))||n.enumerable});return t};var Zr=t=>Jr(Ye({},"__esModule",{value:!0}),t);var c=De(()=>{"use strict"});var le=De(()=>{"use strict";c()});function $e(t){return async function(){try{return{ok:!0,value:await t(...arguments)}}catch(e){return{ok:!1,error:e instanceof Error?{...e,message:e.message,name:e.name,stack:e.stack}:e}}}}var Lt=De(()=>{"use strict";c()});var rn={};function ue(...t){let e={cwd:Vt};return Ze?Je("flatpak-spawn",["--host","git",...t],e):Je("git",t,e)}async function Qr(){return(await ue("remote","get-url","origin")).stdout.trim().replace(/git@(.+):/,"https://$1/").replace(/\.git$/,"")}async function Xr(){await ue("fetch");let t=(await ue("branch","--show-current")).stdout.trim();if(!((await ue("ls-remote","origin",t)).stdout.length>0))return[];let n=(await ue("log",`HEAD...origin/${t}`,"--pretty=format:%an/%h/%s")).stdout.trim();return n?n.split(`
`).map(i=>{let[o,s,...a]=i.split("/");return{hash:s,author:o,message:a.join("/").split(`
`)[0]}}):[]}async function en(){return(await ue("pull")).stdout.includes("Fast-forward")}async function tn(){return!(await Je(Ze?"flatpak-spawn":"node",Ze?["--host","node","scripts/build/build.mjs"]:["scripts/build/build.mjs"],{cwd:Vt})).stderr.includes("Build failed")}var Nt,we,Ft,Ut,Vt,Je,Ze,jt=De(()=>{"use strict";c();le();Nt=require("child_process"),we=require("electron"),Ft=require("path"),Ut=require("util");Lt();Vt=(0,Ft.join)(__dirname,".."),Je=(0,Ut.promisify)(Nt.execFile),Ze=!1;we.ipcMain.handle("VencordGetRepo",$e(Qr));we.ipcMain.handle("VencordGetUpdates",$e(Xr));we.ipcMain.handle("VencordUpdate",$e(en));we.ipcMain.handle("VencordBuild",$e(tn))});c();c();c();jt();c();le();var dt=require("electron");c();var Qe={};J(Qe,{initDevtoolsOpenEagerLoad:()=>nn});c();function nn(t){let e=()=>t.sender.executeJavaScript("Vencord.Plugins.plugins.ConsoleShortcuts.eagerLoad(true)");t.sender.isDevToolsOpened()?e():t.sender.once("devtools-opened",()=>e())}var Xe={};J(Xe,{saveAttachment:()=>sn});c();var on=new Set(["cdn.discordapp.com","media.discordapp.net"]);async function sn(t,e){let r=new URL(e),{hostname:n,protocol:i}=r;if(!on.has(n))throw new Error(`Disallowed host: ${n}`);if(i!=="https:")throw new Error(`Disallowed protocol: ${i}`);t.sender.downloadURL(e)}var Yt={};c();c();le();c();var et=Symbol("SettingsStore.isProxy"),zt=Symbol("SettingsStore.getRawTarget"),Ee=class{pathListeners=new Map;prefixListeners=new Map;globalListeners=new Set;proxyContexts=new WeakMap;proxyHandler=(()=>{let e=this;return{get(r,n,i){if(n===et)return!0;if(n===zt)return r;let o=Reflect.get(r,n,i),s=e.proxyContexts.get(r);if(s==null)return o;let{root:a,path:u}=s;if(!(n in r)&&e.getDefaultValue!=null&&(o=e.getDefaultValue({target:r,key:n,root:a,path:u})),typeof o=="object"&&o!==null&&!o[et]){let p=`${u}${u&&"."}${n}`;return e.makeProxy(o,a,p)}return o},set(r,n,i){if(i?.[et]&&(i=i[zt]),r[n]===i)return!0;if(!Reflect.set(r,n,i))return!1;let o=e.proxyContexts.get(r);if(o==null)return!0;let{root:s,path:a}=o,u=`${a}${a&&"."}${n}`;return e.notifyListeners(u,i,s),!0},deleteProperty(r,n){if(!Reflect.deleteProperty(r,n))return!1;let i=e.proxyContexts.get(r);if(i==null)return!0;let{root:o,path:s}=i,a=`${s}${s&&"."}${n}`;return e.notifyListeners(a,void 0,o),!0}}})();constructor(e,r={}){this.plain=e,this.store=this.makeProxy(e),Object.assign(this,r)}makeProxy(e,r=e,n=""){return this.proxyContexts.set(e,{root:r,path:n}),new Proxy(e,this.proxyHandler)}notifyPrefixListeners(e,r,n){for(let i=1;i<=r.length;i++){let o=r.slice(0,i).join(".");this.prefixListeners.get(o)?.forEach(s=>s(n,e))}}notifyListeners(e,r,n){let i=e.split(".");if(i.length>3&&i[0]==="plugins"){let o=i.slice(0,3),s=o.join("."),a=o.reduce((u,p)=>u[p],n);this.globalListeners.forEach(u=>u(n,s)),this.pathListeners.get(s)?.forEach(u=>u(a))}else this.globalListeners.forEach(o=>o(n,e));this.pathListeners.get(e)?.forEach(o=>o(r)),this.notifyPrefixListeners(e,i,r)}setData(e,r){if(this.readOnly)throw new Error("SettingsStore is read-only");if(this.plain=e,this.store=this.makeProxy(e),r){let n=e,i=r.split(".");for(let o of i){if(!n){console.warn(`Settings#setData: Path ${r} does not exist in new data. Not dispatching update`);return}n=n[o]}this.pathListeners.get(r)?.forEach(o=>o(n)),this.notifyPrefixListeners(r,i,n)}this.markAsChanged()}addGlobalChangeListener(e){this.globalListeners.add(e)}addChangeListener(e,r){let n=this.pathListeners.get(e)??new Set;n.add(r),this.pathListeners.set(e,n)}addPrefixChangeListener(e,r){let n=this.prefixListeners.get(e)??new Set;n.add(r),this.prefixListeners.set(e,n)}removeGlobalChangeListener(e){this.globalListeners.delete(e)}removeChangeListener(e,r){let n=this.pathListeners.get(e);n&&(n.delete(r),n.size||this.pathListeners.delete(e))}removePrefixChangeListener(e,r){let n=this.prefixListeners.get(e);n&&(n.delete(r),n.size||this.prefixListeners.delete(e))}markAsChanged(){this.globalListeners.forEach(e=>e(this.plain,""))}};c();function tt(t,e){for(let r in e){let n=e[r];typeof n=="object"&&!Array.isArray(n)?(t[r]??={},tt(t[r],n)):t[r]??=n}return t}var it=require("electron"),Q=require("fs");c();var Wt=require("electron"),z=require("path"),Re=process.env.VENCORD_USER_DATA_DIR??(process.env.DISCORD_USER_DATA_DIR?(0,z.join)(process.env.DISCORD_USER_DATA_DIR,"..","VencordData"):(0,z.join)(Wt.app.getPath("userData"),"..","Vencord")),Z=(0,z.join)(Re,"settings"),W=(0,z.join)(Re,"themes"),fe=(0,z.join)(Z,"quickCss.css"),rt=(0,z.join)(Z,"settings.json"),nt=(0,z.join)(Z,"native-settings.json"),Bt=["https:","http:","steam:","spotify:","com.epicgames.launcher:","tidal:","itunes:"];(0,Q.mkdirSync)(Z,{recursive:!0});function qt(t,e){try{return JSON.parse((0,Q.readFileSync)(e,"utf-8"))}catch(r){return r?.code!=="ENOENT"&&console.error(`Failed to read ${t} settings`,r),{}}}var I=new Ee(qt("renderer",rt));I.addGlobalChangeListener(()=>{try{(0,Q.writeFileSync)(rt,JSON.stringify(I.plain,null,4))}catch(t){console.error("Failed to write renderer settings",t)}});it.ipcMain.on("VencordGetSettings",t=>t.returnValue=I.plain);it.ipcMain.handle("VencordSetSettings",(t,e,r)=>{I.setData(e,r)});var an={plugins:{},customCspRules:{}},Ht=qt("native",nt);tt(Ht,an);var b=new Ee(Ht);b.addGlobalChangeListener(()=>{try{(0,Q.writeFileSync)(nt,JSON.stringify(b.plain,null,4))}catch(t){console.error("Failed to write native settings",t)}});var be=require("electron"),Me=[];function Kt(){let t=[];for(let e=Me.length-1;e>=0;e--){let{processId:r,routingId:n}=Me[e],i=be.webFrameMain.fromId(r,n);if(!i){Me.splice(e,1);continue}t.push(i)}return t}be.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{if(n.url.startsWith("https://open.spotify.com/embed/")){Kt();let{routingId:i,processId:o}=n;Me.push({routingId:i,processId:o});let s=I.store.plugins?.FixSpotifyEmbeds;if(!s?.enabled)return;n.executeJavaScript(`
                    globalThis._vcVolume = ${s.volume/100};
                    const original = Audio.prototype.play;
                    Audio.prototype.play = function() {
                        this.volume = _vcVolume;
                        return original.apply(this, arguments);
                    }
                `)}})})});I.addChangeListener("plugins.FixSpotifyEmbeds.volume",t=>{try{Kt().forEach(e=>e.executeJavaScript(`globalThis._vcVolume = ${t/100}`))}catch(e){console.error("FixSpotifyEmbeds: Failed to update volume",e)}});var Zt={};c();var Jt=require("electron");Jt.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{if(n.url.startsWith("https://www.youtube.com/")){if(!I.store.plugins?.FixYoutubeEmbeds?.enabled)return;n.executeJavaScript(`
                new MutationObserver(() => {
                    if(
                        document.querySelector('div.ytp-error-content-wrap-subreason a[href*="www.youtube.com/watch?v="]')
                    ) location.reload()
                }).observe(document.body, { childList: true, subtree:true });
                `)}})})});var ot={};J(ot,{resolveRedirect:()=>ln});c();var Qt=require("https"),cn=/^https:\/\/(spotify\.link|s\.team)\/.+$/;function Xt(t){return new Promise((e,r)=>{let n=(0,Qt.request)(new URL(t),{method:"HEAD"},i=>{e(i.headers.location?Xt(i.headers.location):t)});n.on("error",r),n.end()})}async function ln(t,e){return cn.test(e)?Xt(e):e}var st={};J(st,{makeDeeplTranslateRequest:()=>un,makeKagiTranslateRequest:()=>fn});c();async function un(t,e,r,n){let i=e?"https://api.deepl.com/v2/translate":"https://api-free.deepl.com/v2/translate";try{let o=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`DeepL-Auth-Key ${r}`},body:n}),s=await o.text();return{status:o.status,data:s}}catch(o){return{status:-1,data:String(o)}}}async function fn(t,e,r,n,i){let o="https://translate.kagi.com/api/translate";try{let s=await fetch(o,{method:"POST",headers:{"Content-Type":"application/json",Cookie:`kagi_session=${e}`},body:JSON.stringify({text:r,from:n,to:i,model:"standard"})}),a=await s.json();return{status:s.status,data:a}}catch(s){return{status:-1,data:String(s)}}}var at={};J(at,{readRecording:()=>dn});c();var er=require("electron"),Oe=require("fs/promises"),Ie=require("path");async function dn(t,e){e=(0,Ie.normalize)(e);let r=(0,Ie.basename)(e),n=(0,Ie.normalize)(er.app.getPath("userData")+"/");if(!/^\d*recording\.ogg$/.test(r)||!e.startsWith(n))return null;try{let i=await(0,Oe.readFile)(e);return(0,Oe.rm)(e).catch(()=>{}),new Uint8Array(i.buffer)}catch{return null}}var ct={};J(ct,{closeSocket:()=>hn,sendToOverlay:()=>pn});c();var tr=require("dgram"),_e=null;function pn(t,e){e.messageType=e.type;let r=JSON.stringify(e);_e??=(0,tr.createSocket)("udp4"),_e.send(r,42069,"127.0.0.1")}function hn(){_e?.close(),_e=null}var nr={};c();var rr=require("electron");c();var lt=`"use strict";(()=>{if(window.adguardInjected)return;window.adguardInjected=!0;const c=["#__ffYoutube1","#__ffYoutube2","#__ffYoutube3","#__ffYoutube4","#feed-pyv-container","#feedmodule-PRO","#homepage-chrome-side-promo","#merch-shelf","#offer-module",'#pla-shelf > ytd-pla-shelf-renderer[class="style-scope ytd-watch"]',"#pla-shelf","#premium-yva","#promo-info","#promo-list","#promotion-shelf","#related > ytd-watch-next-secondary-results-renderer > #items > ytd-compact-promoted-video-renderer.ytd-watch-next-secondary-results-renderer","#search-pva","#shelf-pyv-container","#video-masthead","#watch-branded-actions","#watch-buy-urls","#watch-channel-brand-div","#watch7-branded-banner","#YtKevlarVisibilityIdentifier","#YtSparklesVisibilityIdentifier",".carousel-offer-url-container",".companion-ad-container",".GoogleActiveViewElement",'.list-view[style="margin: 7px 0pt;"]',".promoted-sparkles-text-search-root-container",".promoted-videos",".searchView.list-view",".sparkles-light-cta",".watch-extra-info-column",".watch-extra-info-right",".ytd-carousel-ad-renderer",".ytd-compact-promoted-video-renderer",".ytd-companion-slot-renderer",".ytd-merch-shelf-renderer",".ytd-player-legacy-desktop-watch-ads-renderer",".ytd-promoted-sparkles-text-search-renderer",".ytd-promoted-video-renderer",".ytd-search-pyv-renderer",".ytd-video-masthead-ad-v3-renderer",".ytp-ad-action-interstitial-background-container",".ytp-ad-action-interstitial-slot",".ytp-ad-image-overlay",".ytp-ad-overlay-container",".ytp-ad-progress",".ytp-ad-progress-list",'[class*="ytd-display-ad-"]','[layout*="display-ad-"]','a[href^="http://www.youtube.com/cthru?"]','a[href^="https://www.youtube.com/cthru?"]',"ytd-action-companion-ad-renderer","ytd-banner-promo-renderer","ytd-compact-promoted-video-renderer","ytd-companion-slot-renderer","ytd-display-ad-renderer","ytd-promoted-sparkles-text-search-renderer","ytd-promoted-sparkles-web-renderer","ytd-search-pyv-renderer","ytd-single-option-survey-renderer","ytd-video-masthead-ad-advertiser-info-renderer","ytd-video-masthead-ad-v3-renderer","YTM-PROMOTED-VIDEO-RENDERER"],l=()=>{const e=c;if(!e)return;const t=e.join(", ")+" { display: none!important; }",r=document.createElement("style");r.textContent=t,document.head.appendChild(r)},p=e=>{new MutationObserver(r=>{e(r)}).observe(document.documentElement,{childList:!0,subtree:!0})},a=()=>{const e=document.querySelectorAll("#contents > ytd-rich-item-renderer ytd-display-ad-renderer");e.length!==0&&e.forEach(t=>{if(t.parentNode&&t.parentNode.parentNode){const r=t.parentNode.parentNode;r.localName==="ytd-rich-item-renderer"&&(r.style.display="none")}})},s=()=>{if(document.querySelector(".ad-showing")){const e=document.querySelector("video");e&&e.duration&&(e.currentTime=e.duration,setTimeout(()=>{const t=document.querySelector("button.ytp-ad-skip-button");t&&t.click()},100))}},d=(e,t,r)=>{if(!e)return!1;let n=!1;for(const o in e)e.hasOwnProperty(o)&&o===t?(e[o]=r,n=!0):e.hasOwnProperty(o)&&typeof e[o]=="object"&&d(e[o],t,r)&&(n=!0);return n},i=(e,t)=>{const r=JSON.parse;JSON.parse=(...n)=>{const o=r.apply(this,n);return d(o,e,t),o},Response.prototype.json=new Proxy(Response.prototype.json,{async apply(...n){const o=await Reflect.apply(...n);return d(o,e,t),o}})};i("adPlacements",[]),i("playerAds",[]),l(),a(),s(),p(()=>{a(),s()})})();
`;rr.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(r,{frame:n})=>{n?.once("dom-ready",()=>{I.store.plugins?.YoutubeAdblock?.enabled&&(n.url.includes("youtube.com/embed/")?n.executeJavaScript(lt):n.parent?.url.includes("youtube.com/embed/")&&n.parent.executeJavaScript(lt))})})});var ft={};J(ft,{dispose:()=>Dn,fix:()=>Tn,ping:()=>In,restart:()=>An,scan:()=>Cn,status:()=>Pn,undo:()=>xn});c();var ir=require("child_process"),ke=require("electron"),q=require("fs"),Pe=require("path");c();var ut=`# EchoFix bridge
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
`;var vn="EchoFixBridge.ps1",or=4e4,mn=8e3,O=null,X="",gn=0,Ge=!1,B=null,_=null,k=null,ee=new Map;function yn(){return process.env.APPDATA||(0,Pe.join)(process.env.USERPROFILE||".","AppData","Roaming")}function Sn(){let t=(0,Pe.join)(yn(),"Vencord","EchoFix");try{(0,q.mkdirSync)(t,{recursive:!0})}catch{}return t}function $n(){let t=Sn(),e=(0,Pe.join)(t,vn);try{if((0,q.readFileSync)(e,"utf8")===ut)return e}catch{}(0,q.writeFileSync)(e,ut,"utf8");try{(0,q.unlinkSync)((0,Pe.join)(t,"EchoFixCore.dll"))}catch{}return e}function sr(t){for(let[,e]of ee)clearTimeout(e.timer),e.reject(new Error(t));ee.clear(),k&&(k(new Error(t)),k=null,_=null)}function wn(t){let e=t.trim();if(!e)return;let r;try{r=JSON.parse(e)}catch{return}if(r.event==="ready"){_&&(_(),_=null,k=null);return}let n=ee.get(r.id);n&&(ee.delete(r.id),clearTimeout(n.timer),r.ok?n.resolve(r.data):n.reject(new Error(r.error||"bridge error")))}function Le(){let t=O;if(O=null,B=null,Ge=!1,X="",sr("bridge stopped"),t){try{t.stdin.end()}catch{}try{t.kill()}catch{}}}function En(){return O&&!O.killed?Promise.resolve():B||(B=new Promise((t,e)=>{_=t,k=e;let r;try{r=(0,ir.spawn)("powershell.exe",["-NoProfile","-ExecutionPolicy","Bypass","-File",$n()],{windowsHide:!0,stdio:["pipe","pipe","pipe"]})}catch(n){B=null,_=null,k=null,e(n);return}O=r,X="",r.stdout.setEncoding("utf8"),r.stdout.on("data",n=>{X+=n;let i;for(;(i=X.indexOf(`
`))!==-1;){let o=X.slice(0,i);X=X.slice(i+1),wn(o)}}),r.stderr.setEncoding("utf8"),r.stderr.on("data",()=>{}),r.on("exit",()=>{O===r&&(O=null,B=null,Ge=!1),sr("bridge exited")}),r.on("error",n=>{O===r&&(O=null,B=null),k&&(k(n),k=null,_=null)}),setTimeout(()=>{_&&(_(),_=null,k=null)},or)}),B)}async function de(t,e){await En();let r=O;if(!r)throw new Error("bridge is not running");let n=++gn,i=JSON.stringify({id:n,cmd:t,cfg:e})+`
`,o=Ge?mn:or;return new Promise((s,a)=>{let u=setTimeout(()=>{ee.delete(n),a(new Error("EchoFix bridge timed out")),Le()},o);ee.set(n,{resolve:s,reject:a,timer:u});try{r.stdin.write(i),Ge=!0}catch(p){clearTimeout(u),ee.delete(n),a(p)}})}try{ke.app&&typeof ke.app.on=="function"&&ke.app.on("before-quit",()=>Le())}catch{}function In(t){return de("ping")}function Pn(t,e){return de("status",e)}function Tn(t,e){return de("fix",e)}function xn(t,e){return de("undo",e)}function Cn(t){return de("scan")}function Dn(t){Le()}function An(t){return Le(),de("ping")}var ar={ConsoleShortcuts:Qe,DirectFileDownload:Xe,FixSpotifyEmbeds:Yt,FixYoutubeEmbeds:Zt,OpenInApp:ot,Translate:st,VoiceMessages:at,XSOverlay:ct,YoutubeAdblock:nr,EchoFix:ft};var cr={};for(let[t,e]of Object.entries(ar)){let r=Object.entries(e);if(!r.length)continue;let n=cr[t]={};for(let[i,o]of r){let s=`VencordPluginNative_${t}_${i}`;dt.ipcMain.handle(s,o),n[i]=s}}dt.ipcMain.on("VencordGetPluginIpcMethodMap",t=>{t.returnValue=cr});c();function pt(t,e=300){let r;return function(...n){clearTimeout(r),r=setTimeout(()=>{t(...n)},e)}}le();var m=require("electron"),te=require("fs"),K=require("fs/promises"),gr=require("os"),St=require("path");c();le();var pe=require("electron");c();var vt=require("electron"),R=["connect-src"],C=[...R,"img-src"],ur=["style-src","font-src"],ht=[...C,"media-src"],y=[...C,...ur],lr=[...y,"script-src","worker-src"],mt={"http://localhost:*":y,"http://127.0.0.1:*":y,"localhost:*":y,"127.0.0.1:*":y,"*.github.io":y,"github.com":y,"raw.githubusercontent.com":y,"*.gitlab.io":y,"gitlab.com":y,"*.codeberg.page":y,"codeberg.org":y,"*.githack.com":y,"jsdelivr.net":y,"fonts.googleapis.com":ur,"i.imgur.com":C,"i.ibb.co":C,"i.pinimg.com":C,"files.catbox.moe":y,"cdn.discordapp.com":y,"media.discordapp.net":C,"cdnjs.cloudflare.com":lr,"cdn.jsdelivr.net":lr,"api.github.com":R,"ws.audioscrobbler.com":R,"musicbrainz.org":R,"*.listenbrainz.org":R,"coverartarchive.org":R,"archive.org":R,"*.archive.org":R,"translate-pa.googleapis.com":R,"*.vencord.dev":C,"manti.vendicated.dev":C,"decor.fieryflames.dev":R,"ugc.decor.fieryflames.dev":C,"sponsor.ajay.app":R,"dearrow-thumb.ajay.app":C,"usrbg.is-hardly.online":C,"icons.duckduckgo.com":C,"*.tenor.com":ht,"*.tenor.co":ht,"*.giphy.com":ht},Ne=(t,e)=>Object.keys(t).find(r=>r.toLowerCase()===e),Rn=t=>{let e={};return t.split(";").forEach(r=>{let[n,...i]=r.trim().split(/\s+/g);n&&!Object.prototype.hasOwnProperty.call(e,n)&&(e[n]=i)}),e},Mn=t=>Object.entries(t).filter(([,e])=>e?.length).map(e=>e.flat().join(" ")).join("; "),bn=t=>{let e=Ne(t,"content-security-policy-report-only");e&&delete t[e];let r=Ne(t,"content-security-policy");if(r){let n=Rn(t[r][0]),i=(o,...s)=>{n[o]??=[...n["default-src"]??[]],n[o].push(...s)};i("style-src","'unsafe-inline'"),i("script-src","'unsafe-inline'","'unsafe-eval'");for(let o of["style-src","connect-src","img-src","font-src","media-src","worker-src"])i(o,"blob:","data:","vencord:","vesktop:");for(let[o,s]of Object.entries(b.store.customCspRules))for(let a of s)i(a,o);for(let[o,s]of Object.entries(mt))for(let a of s)i(a,o);t[r]=[Mn(n)]}};function fr(){vt.session.defaultSession.webRequest.onHeadersReceived(({responseHeaders:t,resourceType:e,url:r},n)=>{if(t){if(r==="https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html"){let i=Ne(t,"content-type")??"content-type";t[i]=["text/html"]}if(e==="mainFrame"&&bn(t),e==="stylesheet"){let i=Ne(t,"content-type");i&&(t[i]=["text/css"])}}n({cancel:!1,responseHeaders:t})}),vt.session.defaultSession.webRequest.onHeadersReceived=()=>{}}function dr(){pe.ipcMain.handle("VencordCspRemoveOverride",Gn),pe.ipcMain.handle("VencordCspRequestAddOverride",kn),pe.ipcMain.handle("VencordCspIsDomainAllowed",Ln)}function On(t,e){try{let{host:r}=new URL(t);if(/[;'"\\]/.test(r))return!1}catch{return!1}return!(e.length===0||e.some(r=>!y.includes(r)))}function _n(t,e,r){let n=new URL(t).host,i=`${r} wants to allow connections to ${n}`,o=`Unless you recognise and fully trust ${n}, you should cancel this request!

You will have to fully close and restart Vesktop for the changes to take effect.`;if(e.length===1&&e[0]==="connect-src")return{message:i,detail:o};let s=e.filter(a=>a!=="connect-src").map(a=>{switch(a){case"img-src":return"Images";case"style-src":return"CSS & Themes";case"font-src":return"Fonts";default:throw new Error(`Illegal CSP directive: ${a}`)}}).sort().join(", ");return o=`The following types of content will be allowed to load from ${n}:
${s}

${o}`,{message:i,detail:o}}async function kn(t,e,r,n){if(!On(e,r))return"invalid";let i=new URL(e).host;if(i in b.store.customCspRules)return"conflict";let{checkboxChecked:o,response:s}=await pe.dialog.showMessageBox({..._n(e,r,n),type:n?"info":"warning",title:"Vencord Host Permissions",buttons:["Cancel","Allow"],defaultId:0,cancelId:0,checkboxLabel:`I fully trust ${i} and understand the risks of allowing connections to it.`,checkboxChecked:!1});return s!==1?"cancelled":o?(b.store.customCspRules[i]=r,"ok"):"unchecked"}function Gn(t,e){return e in b.store.customCspRules?(delete b.store.customCspRules[e],!0):!1}function Ln(t,e,r){try{let n=new URL(e).host,i=mt[n]??b.store.customCspRules[n];return i?r.every(o=>i.includes(o)):!1}catch{return!1}}c();var Nn=/[^\S\r\n]*?\r?(?:\r\n|\n)[^\S\r\n]*?\*[^\S\r\n]?/,Fn=/^\\@/;function gt(t,e={}){return{fileName:t,name:e.name??t.replace(/\.css$/i,""),author:e.author??"Unknown Author",description:e.description??"A Discord Theme.",version:e.version,license:e.license,source:e.source,website:e.website,invite:e.invite}}function pr(t){return t.charCodeAt(0)===65279&&(t=t.slice(1)),t}function hr(t,e){if(!t)return gt(e);let r=t.split("/**",2)?.[1]?.split("*/",1)?.[0];if(!r)return gt(e);let n={},i="",o="";for(let s of r.split(Nn))if(s.length!==0)if(s.charAt(0)==="@"&&s.charAt(1)!==" "){n[i]=o.trim();let a=s.indexOf(" ");i=s.substring(1,a),o=s.substring(a+1)}else o+=" "+s.replace("\\n",`
`).replace(Fn,"@");return n[i]=o.trim(),delete n[""],gt(e,n)}c();var he=require("path");function H(t,e){let r=(0,he.normalize)(t+"/"),n=(0,he.join)(t,e),i=(0,he.normalize)(n);return i===(0,he.normalize)(t)||i.startsWith(r)?i:null}c();var vr=require("electron");function mr(t){t.webContents.setWindowOpenHandler(({url:e})=>{switch(e){case"about:blank":case"https://discord.com/popout":case"https://ptb.discord.com/popout":case"https://canary.discord.com/popout":return{action:"allow"}}try{var{protocol:r}=new URL(e)}catch{return{action:"deny"}}switch(r){case"http:":case"https:":case"mailto:":case"steam:":case"spotify:":vr.shell.openExternal(e)}return{action:"deny"}})}var Un=(0,St.join)(__dirname,"vencordDesktopRenderer.css");(0,te.mkdirSync)(W,{recursive:!0});dr();function yr(){return(0,K.readFile)(fe,"utf-8").catch(()=>"")}async function Vn(){let t=await(0,K.readdir)(W).catch(()=>[]),e=[];for(let r of t){if(!r.endsWith(".css"))continue;let n=await Sr(r).then(pr).catch(()=>null);n!=null&&e.push(hr(n,r))}return e}function Sr(t){t=t.replace(/\?v=\d+$/,"");let e=H(W,t);return e?(0,K.readFile)(e,"utf-8"):Promise.reject(`Unsafe path ${t}`)}m.ipcMain.handle("VencordOpenQuickCss",()=>m.shell.openPath(fe));m.ipcMain.handle("VencordOpenExternal",(t,e)=>{try{var{protocol:r}=new URL(e)}catch{throw"Malformed URL"}if(!Bt.includes(r))throw"Disallowed protocol.";m.shell.openExternal(e).catch(n=>console.error("[Vencord] Failed to open external link",e,n))});m.ipcMain.handle("VencordGetQuickCss",()=>yr());m.ipcMain.handle("VencordSetQuickCss",(t,e)=>(0,te.writeFileSync)(fe,e));m.ipcMain.handle("VencordGetThemesList",()=>Vn());m.ipcMain.handle("VencordGetThemeData",(t,e)=>Sr(e));m.ipcMain.handle("VencordGetThemeSystemValues",()=>{let t=m.systemPreferences.getAccentColor?.()??"";return t.length&&t[0]!=="#"&&(t=`#${t}`),{"os-accent-color":t}});m.ipcMain.handle("VencordOpenThemesFolder",()=>m.shell.openPath(W));m.ipcMain.handle("VencordOpenSettingsFolder",()=>m.shell.openPath(Z));var yt=[];m.ipcMain.handle("VencordInitFileWatchers",({sender:t})=>{yt.forEach(i=>i.close());let e,r;(0,K.open)(fe,"a+").then(i=>{i.close(),e=(0,te.watch)(fe,{persistent:!1},pt(async()=>{t.postMessage("VencordQuickCssUpdate",await yr())},50))}).catch(()=>{});let n=(0,te.watch)(W,{persistent:!1},pt(()=>{t.postMessage("VencordThemeUpdate",void 0)}));yt=[e,n,r].filter(Boolean),t.once("destroyed",()=>{e?.close(),n.close(),r?.close(),yt=[]})});m.ipcMain.on("VencordGetMonacoTheme",t=>{t.returnValue=m.nativeTheme.shouldUseDarkColors?"vs-dark":"vs-light"});m.ipcMain.handle("VencordOpenMonacoEditor",async()=>{let t="Vencord QuickCSS Editor",e=m.BrowserWindow.getAllWindows().find(n=>n.title===t);if(e&&!e.isDestroyed()){e.focus();return}let r=new m.BrowserWindow({title:t,autoHideMenuBar:!0,darkTheme:!0,backgroundColor:m.nativeTheme.shouldUseDarkColors?"#1e1e1e":"white",webPreferences:{preload:(0,St.join)(__dirname,"vencordDesktopPreload.js"),contextIsolation:!0,nodeIntegration:!1,sandbox:!1}});r.webContents.on("before-input-event",(n,i)=>{if(i.type!=="keyDown")return;let o=i.key.toLowerCase();(i.control&&!i.alt&&!i.shift&&o==="q"||i.alt&&!i.control&&!i.shift&&o==="f4")&&(n.preventDefault(),r.close())}),mr(r),await r.loadURL("https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html")});m.ipcMain.handle("VencordGetRendererCss",()=>(0,K.readFile)(Un,"utf-8"));m.ipcMain.on("VencordSupportsWindowsMaterial",t=>{t.returnValue=Number((0,gr.release)().split(".")[2])>=22621});var ne=require("electron"),Vr=require("path"),Dt=require("url");c();var Be=require("electron");c();var Er=require("module"),jn=(0,Er.createRequire)("/"),ve,Ue,wt,zn=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{ve=jn("worker_threads"),Ue=ve.Worker,wt=ve.isMarkedAsUntransferable}catch{}var Wn=Ue?function(t,e,r,n,i){var o=!1,s=new Ue(t+zn,{eval:!0}).on("error",function(a){return i(a,null)}).on("message",function(a){return i(null,a)}).on("exit",function(a){a&&!o&&i(new Error("exited with code "+a),null)});return wt&&(n=n.filter(function(a){return!wt(a)})),s.postMessage(r,n),s.terminate=function(){return o=!0,Ue.prototype.terminate.call(s)},s}:function(t,e,r,n,i){setImmediate(function(){return i(new Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)});var o=function(){};return{terminate:o,postMessage:o}},E=Uint8Array,re=Uint16Array,Ir=Int32Array,It=new E([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Pt=new E([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Pr=new E([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Tr=function(t,e){for(var r=new re(31),n=0;n<31;++n)r[n]=e+=1<<t[n-1];for(var i=new Ir(r[30]),n=1;n<30;++n)for(var o=r[n];o<r[n+1];++o)i[o]=o-r[n]<<5|n;return{b:r,r:i}},ve=Tr(It,2),Tt=ve.b,Bn=ve.r;Tt[28]=258,Bn[258]=28;var xr=Tr(Pt,0),Cr=xr.b,ko=xr.r,ze=new re(32768);for(h=0;h<32768;++h)U=(h&43690)>>1|(h&21845)<<1,U=(U&52428)>>2|(U&13107)<<2,U=(U&61680)>>4|(U&3855)<<4,ze[h]=((U&65280)>>8|(U&255)<<8)>>1;var U,h,me=(function(t,e,r){for(var n=t.length,i=0,o=new re(e);i<n;++i)t[i]&&++o[t[i]-1];var s=new re(e);for(i=1;i<e;++i)s[i]=s[i-1]+o[i-1]<<1;var a;if(r){a=new re(1<<e);var u=15-e;for(i=0;i<n;++i)if(t[i])for(var p=i<<4|t[i],v=e-t[i],l=s[t[i]-1]++<<v,g=l|(1<<v)-1;l<=g;++l)a[ze[l]>>u]=p}else for(a=new re(n),i=0;i<n;++i)t[i]&&(a[i]=ze[s[t[i]-1]++]>>15-t[i]);return a}),Te=new E(288);for(h=0;h<144;++h)Te[h]=8;var h;for(h=144;h<256;++h)Te[h]=9;var h;for(h=256;h<280;++h)Te[h]=7;var h;for(h=280;h<288;++h)Te[h]=8;var h,Dr=new E(32);for(h=0;h<32;++h)Dr[h]=5;var h;var Ar=me(Te,9,1);var Rr=me(Dr,5,1),Ve=function(t){for(var e=t[0],r=1;r<t.length;++r)t[r]>e&&(e=t[r]);return e},D=function(t,e,r){var n=e/8|0;return(t[n]|t[n+1]<<8)>>(e&7)&r},je=function(t,e){var r=e/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(e&7)},Mr=function(t){return(t+7)/8|0},We=function(t,e,r){return(e==null||e<0)&&(e=0),(r==null||r>t.length)&&(r=t.length),new E(t.subarray(e,r))};var br=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],$=function(t,e,r){var n=new Error(e||br[t]);if(n.code=t,Error.captureStackTrace&&Error.captureStackTrace(n,$),!r)throw n;return n},Or=function(t,e,r,n){var i=t.length,o=n?n.length:0;if(!i||e.f&&!e.l)return r||new E(0);var s=!r,a=s||e.i!=2,u=e.i;s&&(r=new E(i*3));var p=function(_t){var kt=r.length;if(_t>kt){var Gt=new E(Math.max(kt*2,_t));Gt.set(r),r=Gt}},v=e.f||0,l=e.p||0,g=e.b||0,M=e.l,ie=e.d,N=e.m,P=e.n,T=i*8;do{if(!M){v=D(t,l,1);var V=D(t,l+1,3);if(l+=3,V)if(V==1)M=Ar,ie=Rr,N=9,P=5;else if(V==2){var ge=D(t,l,31)+257,xe=D(t,l+10,15)+4,Y=ge+D(t,l+5,31)+1;l+=14;for(var x=new E(Y),se=new E(19),S=0;S<xe;++S)se[Pr[S]]=D(t,l+S*3,7);l+=xe*3;for(var ye=Ve(se),jr=(1<<ye)-1,zr=me(se,ye,1),S=0;S<Y;){var At=zr[D(t,l,jr)];l+=At&15;var w=At>>4;if(w<16)x[S++]=w;else{var ae=0,Ce=0;for(w==16?(Ce=3+D(t,l,3),l+=2,ae=x[S-1]):w==17?(Ce=3+D(t,l,7),l+=3):w==18&&(Ce=11+D(t,l,127),l+=7);Ce--;)x[S++]=ae}}var Rt=x.subarray(0,ge),j=x.subarray(ge);N=Ve(Rt),P=Ve(j),M=me(Rt,N,1),ie=me(j,P,1)}else $(1);else{var w=Mr(l)+4,F=t[w-4]|t[w-3]<<8,oe=w+F;if(oe>i){u&&$(0);break}a&&p(g+F),r.set(t.subarray(w,oe),g),e.b=g+=F,e.p=l=oe*8,e.f=v;continue}if(l>T){u&&$(0);break}}a&&p(g+131072);for(var Wr=(1<<N)-1,Br=(1<<P)-1,qe=l;;qe=l){var ae=M[je(t,l)&Wr],ce=ae>>4;if(l+=ae&15,l>T){u&&$(0);break}if(ae||$(2),ce<256)r[g++]=ce;else if(ce==256){qe=l,M=null;break}else{var Mt=ce-254;if(ce>264){var S=ce-257,Se=It[S];Mt=D(t,l,(1<<Se)-1)+Tt[S],l+=Se}var He=ie[je(t,l)&Br],Ke=He>>4;He||$(3),l+=He&15;var j=Cr[Ke];if(Ke>3){var Se=Pt[Ke];j+=je(t,l)&(1<<Se)-1,l+=Se}if(l>T){u&&$(0);break}a&&p(g+131072);var bt=g+Mt;if(g<j){var Ot=o-j,qr=Math.min(j,bt);for(Ot+g<0&&$(3);g<qr;++g)r[g]=n[Ot+g]}for(;g<bt;++g)r[g]=r[g-j]}}e.l=M,e.p=qe,e.b=g,e.f=v,M&&(v=1,e.m=N,e.d=ie,e.n=P)}while(!v);return g!=r.length&&s?We(r,0,g):r.subarray(0,g)};var qn=new E(0);var Hn=function(t,e){var r={};for(var n in t)r[n]=t[n];for(var n in e)r[n]=e[n];return r},$r=function(t,e,r){for(var n=t(),i=t.toString(),o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<n.length;++s){var a=n[s],u=o[s];if(typeof a=="function"){e+=";"+u+"=";var p=a.toString();if(a.prototype)if(p.indexOf("[native code]")!=-1){var v=p.indexOf(" ",8)+1;e+=p.slice(v,p.indexOf("(",v))}else{e+=p;for(var l in a.prototype)e+=";"+u+".prototype."+l+"="+a.prototype[l].toString()}else e+=p}else r[u]=a}return e},Fe=[],Kn=function(t){var e=[];for(var r in t)t[r].buffer&&e.push((t[r]=new t[r].constructor(t[r])).buffer);return e},Yn=function(t,e,r,n){if(!Fe[r]){for(var i="",o={},s=t.length-1,a=0;a<s;++a)i=$r(t[a],i,o);Fe[r]={c:$r(t[s],i,o),e:o}}var u=Hn({},Fe[r].e);return Wn(Fe[r].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+e.toString()+"}",r,u,Kn(u),n)},Jn=function(){return[E,re,Ir,It,Pt,Pr,Tt,Cr,Ar,Rr,ze,br,me,Ve,D,je,Mr,We,$,Or,xt,_r,kr]};var _r=function(t){return postMessage(t,[t.buffer])},kr=function(t){return t&&{out:t.size&&new E(t.size),dictionary:t.dictionary}},Zn=function(t,e,r,n,i,o){var s=Yn(r,n,i,function(a,u){s.terminate(),o(a,u)});return s.postMessage([t,e],e.consume?[t.buffer]:[]),function(){s.terminate()}};var G=function(t,e){return t[e]|t[e+1]<<8},A=function(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0},$t=function(t,e){return A(t,e)+A(t,e+4)*4294967296};function Qn(t,e,r){return r||(r=e,e={}),typeof r!="function"&&$(7),Zn(t,e,[Jn],function(n){return _r(xt(n.data[0],kr(n.data[1])))},1,r)}function xt(t,e){return Or(t,{i:2},e&&e.out,e&&e.dictionary)}var Et=typeof TextDecoder<"u"&&new TextDecoder,Xn=0;try{Et.decode(qn,{stream:!0}),Xn=1}catch{}var ei=function(t){for(var e="",r=0;;){var n=t[r++],i=(n>127)+(n>223)+(n>239);if(r+i>t.length)return{s:e,r:We(t,r-1)};i?i==3?(n=((n&15)<<18|(t[r++]&63)<<12|(t[r++]&63)<<6|t[r++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?e+=String.fromCharCode((n&31)<<6|t[r++]&63):e+=String.fromCharCode((n&15)<<12|(t[r++]&63)<<6|t[r++]&63):e+=String.fromCharCode(n)}};function ti(t,e){if(e){for(var r="",n=0;n<t.length;n+=16384)r+=String.fromCharCode.apply(null,t.subarray(n,n+16384));return r}else{if(Et)return Et.decode(t);var i=ei(t),o=i.s,r=i.r;return r.length&&$(8),o}}var ri=function(t,e){return e+30+G(t,e+26)+G(t,e+28)},ni=function(t,e,r){var n=G(t,e+28),i=G(t,e+30),o=ti(t.subarray(e+46,e+46+n),!(G(t,e+8)&2048)),s=e+46+n,a=ii(t,s,i,r,A(t,e+20),A(t,e+24),A(t,e+42)),u=a[0],p=a[1],v=a[2];return[G(t,e+10),u,p,o,s+i+G(t,e+32),v]},ii=function(t,e,r,n,i,o,s){var a=i==4294967295,u=o==4294967295,p=s==4294967295,v=e+r,l=a+u+p;if(n&&l){for(;e+4<v;e+=4+G(t,e+2))if(G(t,e)==1)return[a?$t(t,e+4+8*u):i,u?$t(t,e+4):o,p?$t(t,e+4+8*(u+a)):s,1];n<2&&$(13)}return[i,o,s,0]};var wr=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(t){t()};function Gr(t,e,r){r||(r=e,e={}),typeof r!="function"&&$(7);var n=[],i=function(){for(var P=0;P<n.length;++P)n[P]()},o={},s=function(P,T){wr(function(){r(P,T)})};wr(function(){s=r});for(var a=t.length-22;A(t,a)!=101010256;--a)if(!a||t.length-a>65558)return s($(13,0,1),null),i;var u=G(t,a+8);if(u){var p=u,v=A(t,a+16),l=A(t,a-20)==117853008;if(l){var g=A(t,a-12);l=A(t,g)==101075792,l&&(p=u=A(t,g+32),v=A(t,g+48))}for(var M=e&&e.filter,ie=function(P){var T=ni(t,v,l),V=T[0],w=T[1],F=T[2],oe=T[3],ge=T[4],xe=T[5],Y=ri(t,xe);v=ge;var x=function(S,ye){S?(i(),s(S,null)):(ye&&(o[oe]=ye),--u||s(null,o))};if(!M||M({name:oe,size:w,originalSize:F,compression:V}))if(!V)x(null,We(t,Y,Y+w));else if(V==8){var se=t.subarray(Y,Y+w);if(F<524288||w>.8*F)try{x(null,xt(se,{out:new E(F)}))}catch(S){x(S,null)}else n.push(Qn(se,{size:F},x))}else x($(14,"unknown compression type "+V,1),null);else x(null,null)},N=0;N<p;++N)ie(N)}else s(null,{});return i}var Fr=require("fs"),L=require("fs/promises"),Ct=require("path");c();function Lr(t){function e(s,a,u,p){let v=0;return v+=s<<0,v+=a<<8,v+=u<<16,v+=p<<24>>>0,v}if(t[0]===80&&t[1]===75&&t[2]===3&&t[3]===4)return t;if(t[0]!==67||t[1]!==114||t[2]!==50||t[3]!==52)throw new Error("Invalid header: Does not start with Cr24");let r=t[4]===3,n=t[4]===2;if(!n&&!r||t[5]||t[6]||t[7])throw new Error("Unexpected crx format version number.");if(n){let s=e(t[8],t[9],t[10],t[11]),a=e(t[12],t[13],t[14],t[15]),u=16+s+a;return t.subarray(u,t.length)}let o=12+e(t[8],t[9],t[10],t[11]);return t.subarray(o,t.length)}c();var oi=require("original-fs");async function si(t,e){try{var r=await fetch(t,e)}catch(i){throw i instanceof Error&&i.cause&&(i=i.cause),new Error(`${e?.method??"GET"} ${t} failed: ${i}`)}if(r.ok)return r;let n=`${e?.method??"GET"} ${t}: ${r.status} ${r.statusText}`;try{let i=await r.text();n+=`
${i}`}catch{}throw new Error(n)}async function Nr(t,e){let n=await(await si(t,e)).arrayBuffer();return Buffer.from(n)}var ai=(0,Ct.join)(Re,"ExtensionCache");async function ci(t,e){return await(0,L.mkdir)(e,{recursive:!0}),new Promise((r,n)=>{Gr(t,(i,o)=>{if(i)return void n(i);Promise.all(Object.keys(o).map(async s=>{if(s.startsWith("_metadata/"))return;if(s.includes("\0"))throw new Error(`Invalid filename: "${s}"`);if(s.endsWith("/")){let l=H(e,s);if(!l)throw new Error(`Path traversal detected: "${s}"`);return void await(0,L.mkdir)(l,{recursive:!0})}let u=s.split("/").slice(0,-1).join("/"),p=H(e,u);if(!p)throw new Error(`Path traversal detected: "${s}"`);let v=H(e,s);if(!v)throw new Error(`Path traversal detected: "${s}"`);u&&await(0,L.mkdir)(p,{recursive:!0}),await(0,L.writeFile)(v,o[s])})).then(()=>r()).catch(s=>{(0,L.rm)(e,{recursive:!0,force:!0}),n(s)})})})}async function Ur(t){let e=(0,Ct.join)(ai,t);try{await(0,L.access)(e,Fr.constants.F_OK)}catch{let n=`https://clients2.google.com/service/update2/crx?response=redirect&acceptformat=crx2,crx3&x=id%3D${t}%26uc&prodversion=${process.versions.chrome}`,i=await Nr(n,{headers:{"User-Agent":`Electron ${process.versions.electron} ~ Vencord (https://github.com/Vendicated/Vencord)`}});await ci(Lr(i),e).catch(o=>console.error(`Failed to extract extension ${t}`,o))}Be.session.defaultSession.extensions?Be.session.defaultSession.extensions.loadExtension(e):Be.session.defaultSession.loadExtension(e)}ne.app.whenReady().then(()=>{ne.protocol.handle("vencord",({url:t})=>{let e=decodeURI(t).slice(10).replace(/\?v=\d+$/,"");if(e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/themes/")){let r=e.slice(8),n=H(W,r);return n?ne.net.fetch((0,Dt.pathToFileURL)(n).toString()):new Response(null,{status:404})}switch(e){case"renderer.js.map":case"vencordDesktopRenderer.js.map":case"preload.js.map":case"vencordDesktopPreload.js.map":case"patcher.js.map":case"vencordDesktopMain.js.map":return ne.net.fetch((0,Dt.pathToFileURL)((0,Vr.join)(__dirname,e)).toString());default:return new Response(null,{status:404})}});try{I.store.enableReactDevtools&&Ur("fmkadmapgofadopljbjfkapdkoienihi").then(()=>console.info("[Vencord] Installed React Developer Tools")).catch(t=>console.error("[Vencord] Failed to install React Developer Tools",t))}catch{}fr()});
//# sourceURL=file:///VencordDesktopMain
//# sourceMappingURL=vencord://vencordDesktopMain.js.map
/*! For license information please see vencordDesktopMain.js.LEGAL.txt */
