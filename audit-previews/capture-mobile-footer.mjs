import fs from "node:fs/promises"
const dir="C:/Users/user/Desktop/Royal-Beauty-Website-Updated/audit-previews/sections"
const targets=await (await fetch("http://127.0.0.1:9334/json/list")).json()
const target=targets.find(t=>t.type==="page"&&t.url.startsWith("http://localhost:801/"))
const ws=new WebSocket(target.webSocketDebuggerUrl)
await new Promise((resolve,reject)=>{ws.addEventListener("open",resolve,{once:true});ws.addEventListener("error",reject,{once:true})})
let nextId=0;const pending=new Map()
ws.addEventListener("message",event=>{const m=JSON.parse(event.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(new Error(m.error.message)):p.resolve(m.result)}})
function cdp(method,params={}){const id=++nextId;return new Promise((resolve,reject)=>{pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function evaluate(expression){const r=await cdp("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails));return r.result&&r.result.value}
async function snap(name,clip){const r=await cdp("Page.captureScreenshot",{format:"png",fromSurface:true,captureBeyondViewport:true,clip});await fs.writeFile(dir+"/"+name+".png",Buffer.from(r.data,"base64"))}
await cdp("Page.enable");await cdp("Runtime.enable")
await cdp("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:1,mobile:true,screenWidth:390,screenHeight:844})
await cdp("Page.navigate",{url:"http://localhost:801/"})
await wait(3500)
const mobileSections=await evaluate('Array.from(document.querySelectorAll("main > section")).map((el,i)=>{const h=el.querySelector("h1,h2,h3,h4");const r=el.getBoundingClientRect();return {index:i+1,heading:h?h.textContent.trim():"section",id:el.id,top:Math.round(r.top+window.scrollY),height:Math.round(r.height)}})')
await evaluate("window.scrollTo(0,0)");await wait(700)
await snap("mobile-correct-00-header-and-hero",{x:0,y:0,width:390,height:844,scale:1})
for(const s of mobileSections){
 const top=Math.max(0,s.top)
 await evaluate("window.scrollTo(0,"+top+")");await wait(350)
 const safe=s.heading.toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,36)
 const name="mobile-correct-"+String(s.index).padStart(2,"0")+"-"+safe
 await snap(name,{x:0,y:top,width:390,height:Math.max(600,Math.min(1100,s.height)),scale:1})
}
const metrics=await evaluate('({width:innerWidth,height:innerHeight,documentWidth:document.documentElement.scrollWidth,documentHeight:document.documentElement.scrollHeight,horizontalOverflow:document.documentElement.scrollWidth>innerWidth,h1:(()=>{const h=document.querySelector("h1");const r=h.getBoundingClientRect();return {text:h.innerText,width:r.width,height:r.height,scrollWidth:h.scrollWidth,clientWidth:h.clientWidth,right:r.right}})()})')
await fs.writeFile(dir+"/mobile-layout-report-correct.json",JSON.stringify({mobileSections,metrics},null,2))
await cdp("Emulation.setDeviceMetricsOverride",{width:1440,height:1000,deviceScaleFactor:1,mobile:false})
await cdp("Page.navigate",{url:"http://localhost:801/"})
await wait(3000)
const footerInfo=await evaluate('(()=>{const f=document.querySelector("footer");const r=f.getBoundingClientRect();return {top:Math.round(r.top+window.scrollY),height:Math.round(r.height)}})()')
await evaluate("window.scrollTo(0,"+footerInfo.top+")");await wait(500)
await snap("15-premium-footer",{x:0,y:footerInfo.top,width:1440,height:Math.min(1300,footerInfo.height),scale:1})
console.log(JSON.stringify({mobileSections,metrics,footerInfo,folder:dir},null,2))
ws.close()
