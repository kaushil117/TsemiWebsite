import Image from "next/image"
import Link from "next/link"
import { companyName } from "@/content/brand"
import logo from "@/download.svg"

export function BrandLink() {
  return (
    <Link href="/" className="inline-flex min-h-11 w-fit shrink-0 items-center" aria-label={`${companyName} home`}>
      <Image src={logo} alt="" className="h-auto w-25 sm:w-36" loading="eager" unoptimized />
    </Link>
  )
}
