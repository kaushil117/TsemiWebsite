import type { Metadata } from "next"
import { brandName } from "@/content/brand"
import { searchSite } from "@/lib/search"

export const metadata: Metadata = { title: "Search", robots: { index: false } }

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const { q } = await searchParams
  const query = typeof q === "string" ? q.trim().slice(0, 150) : ""
  let results: Awaited<ReturnType<typeof searchSite>> = []
  let unavailable = false

  if (query) {
    try {
      results = await searchSite(query)
    } catch {
      unavailable = true
      console.error(`${brandName} search could not query PostgreSQL.`)
    }
  }

  return (
    <main id="main" className="shell index search-page">
      <h1>Search {brandName}</h1>
      <form action="/search" method="get" className="site-form">
        <label htmlFor="query">Search products, software and resources</label>
        <div className="search-input-row">
          <input id="query" type="search" name="q" defaultValue={query} maxLength={150} required />
          <button className="primary">Search</button>
        </div>
      </form>
      {unavailable && <p role="status">Search is temporarily unavailable. Try again later.</p>}
      {query && !unavailable && results.length === 0 && <p>No results for “{query}”.</p>}
      {results.length > 0 && (
        <ul className="search-results">
          {results.map((result) => (
            <li key={result.id}>
              <a href={result.href} className="resource">
                <span>{result.category}</span>
                <strong>{result.title}</strong>
                <span>{result.description}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
