import "dotenv/config"
import { sections } from "../src/content/navigation"
import { getDatabase } from "../src/lib/db"

const documents = sections.flatMap((section) => [
  {
    id: `section:${section.slug}`,
    title: section.title,
    description: section.description,
    category: section.title,
    href: `/${section.slug}`,
  },
  ...section.groups.flatMap((group) =>
    group.links.map((link) => ({
      id: `resource:${section.slug}:${link.href}`,
      category: `${section.title} / ${group.title}`,
      ...link,
    })),
  ),
])

async function seed() {
  const db = getDatabase()
  try {
    await db.$transaction([
      db.searchDocument.deleteMany({ where: { id: { notIn: documents.map(({ id }) => id) } } }),
      ...documents.map((doc) =>
        db.searchDocument.upsert({ where: { id: doc.id }, create: doc, update: doc }),
      ),
    ])
    console.log(`Indexed ${documents.length} search documents.`)
  } finally {
    await db.$disconnect()
  }
}

seed().catch(() => {
  console.error("Could not index site content. Check the database connection and migration status.")
  process.exitCode = 1
})
