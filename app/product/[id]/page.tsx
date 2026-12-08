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