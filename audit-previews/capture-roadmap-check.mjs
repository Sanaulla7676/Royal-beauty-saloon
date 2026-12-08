import fs from "node:fs/promises"
const targets=await (await fetch("http://127.0.0.1:9334/json/list")).json()
const target=targets.find(t=>t.type==="page"&&t.url.startsWith("http://localhost:801/"))
const ws=new WebSocket(target.webSocketDebuggerUrl)
await new Promise((r,j)=>{ws.addEventListener("open",r,{once:true});ws.addEventListener("error",j,{once:true})})
let id=0;const pending=new Map()
ws.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(new Error(m.error.message)):p.resolve(m.result)}})
function cdp(method,params={}){const i=++id;return new Promise((resolve,reject)=>{pending.set(i,{resolve,reject});ws.send(JSON.stringify({id:i,method,params}))})}
async function ev(expression){const r=await cdp("Runtime.evaluate",{expression,returnByValue:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails));return r.result.value}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
await cdp("Page.enable");await cdp("Runtime.enable");await cdp("Emulation.setDeviceMetricsOverride",{width:1440,height:1000,deviceScaleFactor:1,mobile:false})
await cdp("Page.navigate",{url:"http://localhost:801/"});await wait(4000)
const top=await ev('document.querySelectorAll("main > section")[6].getBoundingClientRect().top+window.scrollY')
await ev("window.scrollTo(0,"+Math.round(top)+")");await wait(2200)
const result=await cdp("Page.captureScreenshot",{format:"png",fromSurface:true})
await fs.writeFile("C:/Users/user/Desktop/Royal-Beauty-Website-Updated/audit-previews/sections/07-roadmap-after-animation.png",Buffer.from(result.data,"base64"))
console.log("ROADMAP_AFTER_ANIMATION_CAPTURED at="+Math.round(top))
ws.close()
