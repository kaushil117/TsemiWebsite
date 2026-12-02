import Image from "next/image"
import Link from "next/link"
import { companyName } from "@/content/brand"
import logo from "@/download.svg"
import darkLogo from "@/download-dark.svg"

export function BrandLink() {
  return (
    <Link href="/" className="inline-flex min-h-11 w-fit shrink-0 items-center" aria-label={`${companyName} home`}>
      <Image src={logo} alt="" className="h-auto w-25 sm:w-36" data-brand-logo="light" loading="eager" unoptimized />
      <Image src={darkLogo} alt="" className="hidden h-auto w-25 sm:w-36" data-brand-logo="dark" loading="eager" unoptimized />
    </Link>
  )
}
