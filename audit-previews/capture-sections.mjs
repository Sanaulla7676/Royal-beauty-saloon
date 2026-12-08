import fs from "node:fs/promises"
const outDir = "C:/Users/user/Desktop/Royal-Beauty-Website-Updated/audit-previews/sections"
await fs.mkdir(outDir, { recursive: true })
const base = "http://127.0.0.1:9334"
const targets = await (await fetch(base + "/json/list")).json()
let target = targets.find(t => t.type === "page" && t.url.startsWith("http://localhost:801/"))
if (!target) target = await (await fetch(base + "/json/new?" + encodeURIComponent("http://localhost:801/"), { method: "PUT" })).json()
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((resolve, reject) => {
  ws.addEventListener("open", resolve, { once: true })
  ws.addEventListener("error", reject, { once: true })
})
let nextId = 0
const pending = new Map()
ws.addEventListener("message", event => {
  const msg = JSON.parse(event.data)
  if (msg.id && pending.has(msg.id)) {
    const item = pending.get(msg.id)
    pending.delete(msg.id)
    if (msg.error) item.reject(new Error(msg.error.message))
    else item.resolve(msg.result)
  }
})
function cdp(method, params = {}) {
  const id = ++nextId
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })
}
async function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)) }
async function evaluate(expression) {
  const result = await cdp("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text)
  return result.result && result.result.value
}
async function capture(name, clip) {
  const result = await cdp("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: true, clip })
  await fs.writeFile(outDir + "/" + name + ".png", Buffer.from(result.data, "base64"))
}
await cdp("Page.enable")
await cdp("Runtime.enable")
await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false })
await cdp("Page.navigate", { url: "http://localhost:801/" })
await wait(4500)
await wait(800)
await wait(1000)

const pageExpression = [
'(() => {',
' const main = document.querySelector("main") || document.body',
' const nodes = Array.from(main.querySelectorAll(":scope > section"))',
' const sections = nodes.map((el, i) => {',
'  const r = el.getBoundingClientRect()',
'  const h = el.querySelector("h1,h2,h3,h4")',
'  return { index:i+1, id:el.id||"", heading:h?h.innerText.replace(/\\s+/g," ").trim():"(no heading)", top:Math.max(0,r.top+window.scrollY), height:Math.max(1,r.height), width:r.width, images:Array.from(el.querySelectorAll("img")).map(img=>({src:img.getAttribute("src")||"",alt:img.alt||"",width:img.naturalWidth,height:img.naturalHeight})) }',
' })',
' const nav = document.querySelector("header")',
' const headings = Array.from(main.querySelectorAll("h1,h2,h3,h4")).map(h=>({tag:h.tagName.toLowerCase(),text:h.innerText.replace(/\\s+/g," ").trim(),fontSize:getComputedStyle(h).fontSize,fontFamily:getComputedStyle(h).fontFamily,color:getComputedStyle(h).color,top:Math.round(h.getBoundingClientRect().top+window.scrollY)}))',
' return { title:document.title, viewport:{width:innerWidth,height:innerHeight}, headerHeight:nav?nav.getBoundingClientRect().height:0, sections, headings }',
'})()'
].join("\n")
const pageInfo = await evaluate(pageExpression)
await fs.writeFile(outDir + "/sections-manifest.json", JSON.stringify(pageInfo, null, 2))
await evaluate("window.scrollTo(0, 0)")
await wait(900)
await capture("00-header-and-hero", { x:0, y:0, width:1440, height:1000, scale:1 })

for (const section of pageInfo.sections) {
  const top = Math.max(0, section.top)
  const height = Math.max(600, Math.min(1500, Math.ceil(section.height)))
  await evaluate("window.scrollTo(0, " + top + ")")
  await wait(650)
  const name = String(section.index).padStart(2,"0") + "-" + (section.heading||"section").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)
  await capture(name, { x:0, y:top, width:1440, height, scale:1 })
}
const assetExpression = [
'Promise.all(Array.from(document.images).map(async img => {',
' try { if(!img.complete) await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;setTimeout(rej,5000)}) } catch {}',
' return {src:img.getAttribute("src"),alt:img.alt,loaded:img.complete&&img.naturalWidth>0,naturalWidth:img.naturalWidth,naturalHeight:img.naturalHeight}',
'}))'
].join("\n")
const assetReport = await evaluate(assetExpression)
await fs.writeFile(outDir + "/image-load-report.json", JSON.stringify(assetReport, null, 2))

await cdp("Emulation.setDeviceMetricsOverride", { width:390, height:844, deviceScaleFactor:1, mobile:true, screenWidth:390, screenHeight:844 })
await evaluate("window.scrollTo(0, 0)")
await wait(1000)
await capture("mobile-00-header-and-hero", { x:0, y:0, width:390, height:844, scale:1 })
for (const section of pageInfo.sections) {
  const top = Math.max(0, section.top)
  await evaluate("window.scrollTo(0, " + top + ")")
  await wait(450)
  const name = "mobile-" + String(section.index).padStart(2,"0") + "-" + (section.heading||"section").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,42)
  await capture(name, { x:0, y:top, width:390, height:Math.max(600,Math.min(1100,Math.ceil(section.height))), scale:1 })
}
const mobileExpression = [
'({',
' viewport:{width:innerWidth,height:innerHeight},',
' documentWidth:document.documentElement.scrollWidth,',
' documentHeight:document.documentElement.scrollHeight,',
' horizontalOverflow:document.documentElement.scrollWidth>innerWidth,',
' overflows:Array.from(document.querySelectorAll("body *")).filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&(r.left < -1 || r.right > innerWidth+1)}).slice(0,30).map(el=>({tag:el.tagName.toLowerCase(),className:typeof el.className==="string"?el.className:"",text:(el.innerText||"").slice(0,80),left:Math.round(el.getBoundingClientRect().left),right:Math.round(el.getBoundingClientRect().right),width:Math.round(el.getBoundingClientRect().width)}))',
'})'
].join("\n")
const mobileMetrics = await evaluate(mobileExpression)
await fs.writeFile(outDir + "/mobile-layout-report.json", JSON.stringify(mobileMetrics, null, 2))
console.log(JSON.stringify({
  title:pageInfo.title,
  sectionCount:pageInfo.sections.length,
  sections:pageInfo.sections.map(s=>({index:s.index,id:s.id,heading:s.heading,height:Math.round(s.height),images:s.images.length})),
  mobileMetrics,
  loadedImageCount:assetReport.filter(x=>x.loaded).length,
  totalImages:assetReport.length,
  outDir
}, null, 2))
ws.close()
