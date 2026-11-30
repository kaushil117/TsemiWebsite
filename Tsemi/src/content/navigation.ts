import { companyProfile } from "./company"

export type Resource = { title: string; description: string; href: string }
export type Section = {
  slug: string
  title: string
  description: string
  groups: { title: string; links: Resource[] }[]
}
const link = (title: string, description: string, href: string): Resource => ({ title, description, href })

export const sections: Section[] = [
  {
    slug: "hardware",
    title: "Hardware",
    description: "Custom systems-on-chip and wireless modules for connected products.",
    groups: [{ title: "Silicon and modules", links: [
      link("Custom SoCs", "Discuss the compute and connectivity requirements for your chip.", "/contact?topic=hardware-rf"),
      link("Wireless modules", "Explore how wireless hardware fits into your device design.", "/solutions"),
    ] }],
  },
  {
    slug: "software",
    title: "Software",
    description: "Software requirements for custom chips, modules and connected devices.",
    groups: [{ title: "Project inquiries", links: [
      link("Firmware and integration", "Discuss how the software needs to work with the hardware.", "/contact?topic=software"),
      link("Project preparation", "See what to include in an engineering inquiry.", "/developers"),
    ] }],
  },
  {
    slug: "solutions",
    title: "Solutions",
    description: "Explore custom designs for devices that combine connectivity and local processing.",
    groups: [{ title: "Design focus", links: [
      link("Connected edge devices", "Discuss your workload, interfaces and wireless requirements.", "/contact?topic=hardware-rf"),
      link("System integration", "Discuss your hardware and software integration needs.", "/contact?topic=software"),
    ] }],
  },
  {
    slug: "developers",
    title: "Developers",
    description: "Prepare your technical requirements and find the right contact for your project.",
    groups: [{ title: "Project resources", links: [
      link("Technical inquiry guide", "See what details to share about your project.", "/#technical-support"),
      link("Contact TSEMI", "Submit project requirements or ask about available documentation.", "/contact"),
    ] }],
  },
  {
    slug: "company",
    title: "Company",
    description: "An India-based fabless semiconductor company focused on connectivity and edge computing.",
    groups: [{ title: "Company information", links: [
      link("Leadership", "Meet TSEMI’s executives and board members.", "/company#leadership"),
      link("Official website", "Read TSEMI’s public company profile.", companyProfile.website),
    ] }],
  },
]
