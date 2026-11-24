export type Resource = { title: string; description: string; href: string }
export type Section = { slug: string; title: string; description: string; groups: {title: string; links: Resource[]}[] }
const link = (title: string, description: string, href: string): Resource => ({title, description, href})
export const sections: Section[] = [
  {slug:"hardware",title:"Hardware",description:"Explore silicon, modules and development boards.",groups:[
    {title:"Components",links:[link("Systems on chip","Compare integrated wireless processors.","https://www.espressif.com/en/products/socs"),link("Modules","Explore compact, radio-ready assemblies.","https://www.espressif.com/en/products/modules")]},
    {title:"Prototyping",links:[link("Development kits","Find a board for your first prototype.","https://www.espressif.com/en/products/devkits"),link("Product selector","Filter parts by interface and connectivity.","https://products.espressif.com/")]}]},
  {slug:"software",title:"Software",description:"Find frameworks, development tools and cloud services.",groups:[
    {title:"Development",links:[link("ESP-IDF","Develop firmware for ESP devices with the ESP-IDF SDK.","https://docs.espressif.com/projects/esp-idf/en/stable/esp32/"),link("Component registry","Browse reusable firmware components.","https://components.espressif.com/")]},
    {title:"Cloud",links:[link("RainMaker","Connect and manage devices.","https://rainmaker.espressif.com/"),link("Insights","Monitor deployed devices.","https://insights.espressif.com/")]}]},
  {slug:"solutions",title:"Solutions",description:"Explore implementations for connected devices.",groups:[
    {title:"Connectivity",links:[link("Matter","Build interoperable smart-home devices.","https://github.com/espressif/esp-matter"),link("Mesh networking","Connect devices across a local network.","https://github.com/espressif/esp-mesh-lite")]},
    {title:"Edge processing",links:[link("Speech recognition","Add on-device voice controls.","https://github.com/espressif/esp-sr"),link("Computer vision","Explore embedded vision examples.","https://github.com/espressif/esp-who")]}]},
  {slug:"developers",title:"Developers",description:"Go from a fresh toolchain to a running application.",groups:[
    {title:"Build",links:[link("Getting started","Install the SDK and flash your first board.","https://docs.espressif.com/projects/esp-idf/en/stable/esp32/get-started/"),link("Code examples","Browse working peripheral and network examples.","https://github.com/espressif/esp-idf/tree/master/examples")]},
    {title:"Reference",links:[link("Documentation","Look up APIs, hardware and tooling.","https://docs.espressif.com/"),link("Developer forum","Discuss implementation questions.","https://www.esp32.com/")]}]},
  {slug:"company",title:"Company",description:"Learn about Embeddy and its embedded technology portfolio.",groups:[
    {title:"About",links:[link("About Embeddy","Learn about the company and its focus.","/company#about")]},
    {title:"Portfolio",links:[link("Hardware","Explore chips, modules and development boards.","/hardware"),link("Solutions","Explore applications for connected devices.","/solutions")]}]}
]
