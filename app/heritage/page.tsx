import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"
import { assetPath } from "@/lib/asset-path"

const title="About Royal Beauty Salon & Academy | Bengaluru"
const description="Meet the salon and academy in Bengaluru. Find the right contact for beauty services, occasion makeup, beautician courses and saree workshops."
export const metadata={title,description,alternates:{canonical:"/pallkhi/heritage/"},openGraph:{title,description,url:"/pallkhi/heritage/"},twitter:{title,description}}
export default function About() {
 return <main><Navigation/>
  <header className="relative flex items-end overflow-hidden bg-black text-white">
   <Image src={assetPath("/royal-beauty-about.jpg")} alt="" fill priority className="object-cover opacity-60"/>
   <div className="relative w-full bg-gradient-to-t from-black/80 to-transparent px-[7%] pb-16 pt-40">
    <h1 className="font-semibold">Royal Beauty <br/>Salon &amp; Academy</h1>
    <p className="mt-5 max-w-xl leading-relaxed">Beauty appointments and practical training in Bengaluru, from occasion makeup to the finishing folds of a silk saree.</p>
   </div>
  </header>
  <article className="rb-article">
   <Image src={assetPath("/salon-services/bridal-occasion.jpg")} alt="Bridal makeup and styling" width={600} height={750}/>
   <div><h2>Planning a salon visit</h2><p>For a routine visit, choose the service and check its price range. For an event, share your outfit, the venue and the time you need to be dressed. Ask for a quote that separates hair, makeup, travel and saree draping.</p><Link href="/#service-menu">Compare salon services ?</Link></div>
  </article>
  <article className="rb-article">
   <Image src={assetPath("/beautician-students.png")} alt="Students attending a beauty class" width={600} height={750}/>
   <div><h2>Learning at the academy</h2><p>The professional beautician course covers a broader range of skills. For a focused introduction to saree preparation, compare the recorded class and the in-person workshop in Kengeri.</p><Link href="/beautician-course/">View beautician training ?</Link><br/><Link href="/saree-draping-workshop/">Compare saree classes ?</Link></div>
  </article>
  <PremiumFooter/></main>
}