import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { packages } from "@/lib/landing-pages"
import { PackageLandingPage } from "@/components/package-landing-page"
export const dynamicParams=false
export function generateStaticParams(){return packages.map(item=>({slug:item.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;const item=packages.find(p=>p.slug===slug);if(!item)return {}
 const title=item.title+" Package | Royal Beauty Salon Bangalore",description=item.title+" in Bengaluru at Royal Beauty, "+item.price+". Check what the quote covers, plan your ready time and ask about availability for your date."
 return {title,description,keywords:[item.title.toLowerCase()+" Bangalore","makeup artist Bangalore","occasion makeup Bangalore","Royal Beauty Salon"],alternates:{canonical:"/pallkhi/packages/"+slug+"/"},openGraph:{type:"website",title,description,images:[{url:"/pallkhi"+item.image,alt:item.alt}]},twitter:{card:"summary_large_image",title,description,images:["/pallkhi"+item.image]},robots:{index:true,follow:true}}
}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!packages.some(p=>p.slug===slug))notFound();return <PackageLandingPage slug={slug}/>}
