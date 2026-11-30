"use client"
import * as React from "react"
import * as Primitive from "@radix-ui/react-navigation-menu"

export function NavigationMenu(props: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root data-slot="navigation-menu" {...props}/>
}
export function NavigationMenuList(props: React.ComponentProps<typeof Primitive.List>) {
  return <Primitive.List data-slot="navigation-menu-list" className="flex items-center gap-1" {...props}/>
}
export const NavigationMenuItem = Primitive.Item
export const NavigationMenuTrigger = Primitive.Trigger
export const NavigationMenuContent = Primitive.Content
export const NavigationMenuLink = Primitive.Link
