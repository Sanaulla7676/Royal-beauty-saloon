"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { ChevronDown } from "lucide-react"

type Entry = { id: string; label: string }

export function PageIndex({children}:{children:ReactNode}) {
  const path = usePathname()
  const [links, setLinks] = useState<Entry[]>([])
  const [current,setCurrent] = useState("")
  const [open,setOpen] = useState(false)
  const page = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const home = !path || path === "/"
  const preview = /^\/(account|checkout|shop|product)(\/|$)/.test(path || "")

  useEffect(() => {
    setOpen(false)
    if (home || !page.current) return
    const root = page.current
    let targets: HTMLElement[] = []
    let frame = 0
    const highlight = () => {
      frame = 0
      let id = targets[0]?.id || ""
      for (const el of targets) if (el.getBoundingClientRect().top <= (window.innerWidth < 1024 ? 138 : 102)) id = el.id
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) id = targets.at(-1)?.id || id
      const selected = targets.find(el => el.id === location.hash.slice(1))
      if (selected && Math.abs(selected.getBoundingClientRect().top - (window.innerWidth < 1024 ? 132 : 96)) < 5) id = selected.id
      setCurrent(id || "")
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(highlight) }
    const collect = () => {
      targets = Array.from(root.querySelectorAll<HTMLElement>("main h1, main h2, main [data-jump], footer")).filter(el => el.getClientRects().length && !el.closest("footer h2"))
      const entries = targets.map((el,i) => {
        const label = el.dataset.jump || (el.tagName === "H1" ? "Overview" : el.tagName === "FOOTER" ? "Contact" : el.textContent?.trim().replace(/\.$/,"") || "Details")
        if (!el.id) el.id = "topic-" + i + "-" + label.toLowerCase().replace(/[^a-z0-9]+/g,"-")
        return {id:el.id,label}
      })
      setLinks(entries)
      schedule()
    }
    collect()
    const initial = location.hash && document.getElementById(location.hash.slice(1))
    if (initial && root.contains(initial)) initial.scrollIntoView({behavior:"instant"})
    const observer = new MutationObserver(collect)
    observer.observe(root,{childList:true,subtree:true})
    window.addEventListener("scroll",schedule,{passive:true})
    window.addEventListener("resize",collect)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("scroll",schedule)
      window.removeEventListener("resize",collect)
    }
  },[path,home])

  if (home) return <>{children}</>
  return <div className="rb-reading">
    <aside className="rb-index" onKeyDown={event => {
      if(event.key==="Escape"){setOpen(false);toggle.current?.focus()}
    }}>
      <nav aria-label="Table of contents" data-lenis-prevent>
        <strong>On this page</strong>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="page-topics" onClick={()=>setOpen(!open)}>
          On this page <ChevronDown size={16}/>
        </button>
        <ol id="page-topics" data-open={open}>
          {links.map(link=><li key={link.id}>
            <a href={"#"+link.id} aria-current={current===link.id?"location":undefined} onClick={e=>{
              const target=document.getElementById(link.id)
              if(!target || e.ctrlKey || e.metaKey || e.shiftKey) return
              e.preventDefault()
              setOpen(false)
              history.pushState(null,"","#"+link.id)
              target.tabIndex=-1
              target.focus({preventScroll:true})
              const offset=window.innerWidth<1024?132:96
              window.scrollTo({top:window.scrollY+target.getBoundingClientRect().top-offset,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})
            }}>{link.label}</a>
          </li>)}
        </ol>
      </nav>
    </aside>
    <div ref={page} className="rb-reading-body">
      {preview && <p className="rb-preview">Demo preview ? Sample information only. Please do not enter personal or payment details.</p>}
      {children}
    </div>
  </div>
}
