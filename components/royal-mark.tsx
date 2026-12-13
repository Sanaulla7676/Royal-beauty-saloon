import Image from "next/image"
import { assetPath } from "@/lib/asset-path"
export function RoyalMark({large=false}:{large?:boolean}) {
  return <Image src={assetPath("/royal-mark.webp")} alt="" width={large?108:66} height={large?72:44} className={large?"royal-logo royal-logo-lg":"royal-logo"} priority={!large} />
}
