import type { MetadataRoute } from "next"
import { servicePages, packages } from "@/lib/landing-pages"
export const dynamic="force-static"
const siteUrl="https://sanaulla7676.github.io/pallkhi"
export default function sitemap():MetadataRoute.Sitemap{
 const now=new Date()
 const fixed=["/","/heritage/","/beautician-course/","/saree-draping-workshop/","/privacy/","/terms/"]
 const services=servicePages.map(p=>"/services/"+p.slug+"/")
 const packageRoutes=packages.map(p=>"/packages/"+p.slug+"/")
 return [...fixed.map(path=>({url:siteUrl+path,lastModified:now,changeFrequency:"monthly" as const,priority:path==="/" ? 1 : path==="/privacy/"||path==="/terms/" ? .2 : .85})),...services.map(path=>({url:siteUrl+path,lastModified:now,changeFrequency:"monthly" as const,priority:.85})),...packageRoutes.map(path=>({url:siteUrl+path,lastModified:now,changeFrequency:"monthly" as const,priority:.75}))]
}
