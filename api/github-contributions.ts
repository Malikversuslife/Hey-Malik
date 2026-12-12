// Live GitHub contribution calendar for the Toolkit page.
// Browsers cannot read github.com directly (no CORS), so this Vercel function reads the
// public calendar, turns it into JSON and lets Vercel's edge cache keep it for an hour.
// The dev server runs this same file (see vite.config.ts).

export const GITHUB_USER = 'Malikversuslife'

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
export type ContributionData = { user: string; total: number; days: ContributionDay[]; fetchedAt: string }

export async function fetchContributions(user = GITHUB_USER): Promise<ContributionData> {
  const response = await fetch(`https://github.com/users/${encodeURIComponent(user)}/contributions`, {
    headers: { 'User-Agent': 'portfolio-activity', Accept: 'text/html' }
  })
  if (!response.ok) throw new Error(`GitHub responded ${response.status}`)
  const html = await response.text()

  // Each day is a <td data-date data-level id>; its exact count lives in a <tool-tip for=id>.
  const counts = new Map<string, number>()
  for (const match of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const amount = /^(\d[\d,]*)\s+contributions?/.exec(match[2].trim())
    counts.set(match[1], amount ? Number(amount[1].replace(/,/g, '')) : 0)
  }
  const days: ContributionDay[] = []
  for (const match of html.matchAll(/<td\b[^>]*>/g)) {
    const tag = match[0]
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1]
    if (!date) continue
    const level = Number(/data-level="(\d)"/.exec(tag)?.[1] ?? 0) as ContributionDay['level']
    const id = /\bid="([^"]+)"/.exec(tag)?.[1]
    days.push({ date, level, count: (id && counts.get(id)) || 0 })
  }
  if (!days.length) throw new Error('No contribution days found')
  days.sort((a, b) => a.date.localeCompare(b.date))
  return { user, total: days.reduce((sum, day) => sum + day.count, 0), days, fetchedAt: new Date().toISOString() }
}

export async function GET(): Promise<Response> {
  try {
    const data = await fetchContributions()
    return Response.json(data, { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' } })
  } catch {
    return Response.json({ error: 'GitHub activity is unavailable right now.' }, { status: 502, headers: { 'Cache-Control': 'no-store' } })
  }
}
