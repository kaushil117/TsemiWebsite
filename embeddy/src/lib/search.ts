import { Prisma, type SearchDocument } from "../generated/prisma/client"
import { getDatabase } from "./db"

const searchVector = Prisma.sql`
  setweight(to_tsvector('english', "title"), 'A') ||
  setweight(to_tsvector('english', "category"), 'B') ||
  setweight(to_tsvector('english', "description"), 'C')
`

export function searchSite(query: string) {
  return getDatabase().$queryRaw<SearchDocument[]>`
    SELECT "id", "title", "description", "category", "href"
    FROM "SearchDocument",
      websearch_to_tsquery('english', ${query}) AS term
    WHERE (${searchVector}) @@ term
    ORDER BY ts_rank_cd((${searchVector}), term) DESC, "title", "id"
    LIMIT 25
  `
}
