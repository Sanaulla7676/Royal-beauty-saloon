import { products } from "@/lib/products"
import { ProductPageClient } from "@/components/product-page-client"

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }))
}

export const dynamicParams = false

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <ProductPageClient id={id} />
}
export async function generateMetadata({params}:{params:Promise<{id:string}>}){
  const {id}=await params
  const item=products.find(p=>p.id===id)
  if (!item) return {}
  const title=item.name+" | Collection preview"
  const description="Preview the "+item.name+" in the sample collection. Review colours, sizing, material details and care instructions."
  return {title,description,robots:{index:false},alternates:{canonical:null},openGraph:{title,description,url:"/pallkhi/product/"+id+"/"},twitter:{title,description}}
}
