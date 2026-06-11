import { siteConfig } from "@/lib/seo/site";

/** Swaps light.svg / dark.svg; Firefox ignores media on <link rel="icon">. */
export function buildFaviconSyncScript() {
  const light = siteConfig.favicon.light;
  const dark = siteConfig.favicon.dark;

  return `(function(){var L=${JSON.stringify(light)};var D=${JSON.stringify(dark)};var mq=window.matchMedia("(prefers-color-scheme: dark)");var scheme=null;function sync(bust){try{var isDark=mq.matches;var href=(isDark?D:L)+(bust?"?t="+Date.now():"");document.querySelectorAll('link[rel="icon"],link[rel="shortcut icon"]').forEach(function(n){if(n.getAttribute("data-favicon")!=="1")n.remove()});var link=document.querySelector('link[rel="icon"][data-favicon="1"]');if(!link){link=document.createElement("link");link.rel="icon";link.type="image/svg+xml";link.setAttribute("data-favicon","1");document.head.appendChild(link)}if(bust||scheme===null||scheme!==isDark){link.href=href;scheme=isDark}}catch(e){}}sync(true);function bind(){sync(true);if(mq.addEventListener)mq.addEventListener("change",function(){sync(true)});else if(mq.addListener)mq.addListener(function(){sync(true)});if(document.head)new MutationObserver(function(){sync(false)}).observe(document.head,{childList:true})}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bind);else bind()})();`;
}
