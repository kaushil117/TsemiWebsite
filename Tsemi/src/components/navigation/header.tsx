"use client"
import {useState} from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "./theme-toggle"
import { BrandLink } from "@/components/brand-link"
import * as Sheet from "@radix-ui/react-dialog"
import {ChevronDown, Menu, X, BookOpen, Search} from "lucide-react"
import {motion,useReducedMotion} from "framer-motion"
import {sections,type Section} from "@/content/navigation"
import {NavigationMenu,NavigationMenuList,NavigationMenuItem,NavigationMenuTrigger,NavigationMenuContent,NavigationMenuLink} from "@/components/ui/navigation-menu"

function Groups({section,desktop=false}:{section:Section;desktop?:boolean}){
  return section.groups.map(group=><div key={group.title}><h3 className="eyebrow">{group.title}</h3>{group.links.map(link=>{
    const anchor=<a className="resource" href={link.href}><strong>{link.title}</strong><span>{link.description}</span></a>
    return desktop?<NavigationMenuLink key={link.href} asChild>{anchor}</NavigationMenuLink>:<div key={link.href}>{anchor}</div>
  })}</div>)
}
export function Header(){
  const pathname = usePathname()
  const animatedMenu = pathname === "/interactive"
  const [active,setActive]=useState(""), [mobile,setMobile]=useState(false)
  const reduced=useReducedMotion()
  return <header className="site-header"><div className="shell header-inner">
    <BrandLink />
    <NavigationMenu className="desktop" value={active} onValueChange={setActive} aria-label="Main navigation"><NavigationMenuList>{sections.map(s=><NavigationMenuItem key={s.slug} value={s.slug}>
      <NavigationMenuTrigger className="trigger">{s.title}<motion.span aria-hidden animate={{rotate:active===s.slug?180:0}} transition={{duration:reduced?0:.14}}><ChevronDown size={14}/></motion.span></NavigationMenuTrigger>
      <NavigationMenuContent className={animatedMenu ? "mega preview-mega" : "mega"}><motion.div className="shell mega-inner" initial={animatedMenu ? false : {opacity:reduced?1:0,y:reduced?0:-6}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.2}}>
        <div><p className="eyebrow">Explore</p><h2>{s.title}</h2><p>{s.description}</p><NavigationMenuLink asChild><Link href={'/'+s.slug} className="section-link">Browse {s.title.toLowerCase()}</Link></NavigationMenuLink></div>
        <Groups section={s} desktop/>
      </motion.div></NavigationMenuContent></NavigationMenuItem>)}</NavigationMenuList></NavigationMenu>
    <div className="header-utilities">
      <Link className="docs external-docs" href="/#technical-support" aria-label="Technical support" title="Technical support"><BookOpen size={17} aria-hidden="true"/><span>Technical support</span></Link>
      <Link className="docs" href="/contact">Contact</Link>
      <Link className="docs min-w-11" href="/search" aria-label="Search"><Search size={20} aria-hidden="true"/></Link>
      <ThemeToggle />
    </div>
    <Sheet.Root open={mobile} onOpenChange={setMobile}><Sheet.Trigger className="hamb" aria-label="Open navigation"><Menu/></Sheet.Trigger>
    <Sheet.Portal><Sheet.Overlay className="shade"/><Sheet.Content className="drawer" aria-describedby={undefined}><div className="drawer-top"><Sheet.Title>Main navigation</Sheet.Title><Sheet.Close aria-label="Close navigation"><X/></Sheet.Close></div>
    <nav aria-label="Mobile navigation" onClick={e=>{if((e.target as HTMLElement).closest("a"))setMobile(false)}}>{sections.map(s=><details key={s.slug}><summary>{s.title}</summary><Link className="section-link" href={'/'+s.slug}>Browse {s.title.toLowerCase()}</Link><Groups section={s}/></details>)}</nav></Sheet.Content></Sheet.Portal></Sheet.Root>
  </div></header>
}
