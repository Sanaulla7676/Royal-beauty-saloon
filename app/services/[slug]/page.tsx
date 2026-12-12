import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { servicePages } from "@/lib/landing-pages"
import { ServiceLandingPage } from "@/components/service-landing-page"
export const dynamicParams=false
export function generateStaticParams(){return servicePages.map(page=>({slug:page.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;const page=servicePages.find(item=>item.slug===slug);if(!page)return {}
 const title=page.title+" | Royal Beauty Salon & Academy",description=page.description
 const keywordMap:Record<string,string[]>={"facial-and-skin":["facial services in Bangalore","skin care salon Bangalore","facial treatment prices","clean up services Bangalore","Royal Beauty Salon"],"hair-styling-and-makeup":["hair styling Bangalore","bridal makeup Bangalore","party makeup Bangalore","hair spa Bangalore","keratin treatment Bangalore","Royal Beauty Salon"],"waxing-and-body-care":["Rica waxing Bangalore","full body waxing Bangalore","threading services Bangalore","waxing price list Bangalore","Royal Beauty Salon"],"pedicure-and-massage":["pedicure Bangalore","manicure Bangalore","head massage Bangalore","foot massage salon Bangalore","Royal Beauty Salon"]}
 return {title,description,keywords:keywordMap[slug]||["beauty salon Bangalore","Royal Beauty Salon"],alternates:{canonical:"/pallkhi/services/"+slug+"/"},openGraph:{type:"website",title,description,images:[{url:"/pallkhi"+page.image,alt:page.imageAlt}]},twitter:{card:"summary_large_image",title,description,images:["/pallkhi"+page.image]},robots:{index:true,follow:true}}
}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!servicePages.some(item=>item.slug===slug))notFound();return <ServiceLandingPage slug={slug}/>}
