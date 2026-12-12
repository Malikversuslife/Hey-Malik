import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'

// Live GitHub contribution calendar, served by /api/github-contributions (api/github-contributions.ts).
type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
type Data = { user: string; total: number; days: Day[]; fetchedAt: string }
type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; data: Data }

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const parse = (date: string) => new Date(`${date}T00:00:00`)
const longDate = (date: string) => parse(date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
const plural = (count: number, word: string) => `${count.toLocaleString('en-GB')} ${word}${count === 1 ? '' : 's'}`

export function GitHubActivity() {
  const [state, setState] = useState<State>({ status: 'loading' })
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/github-contributions', { signal: controller.signal })
      .then(response => response.ok ? response.json() as Promise<Data> : Promise.reject(new Error(String(response.status))))
      .then(data => setState(Array.isArray(data.days) && data.days.length ? { status: 'ready', data } : { status: 'error' }))
      .catch(error => { if (error?.name !== 'AbortError') setState({ status: 'error' }) })
    return () => controller.abort()
  }, [])

  const view = useMemo(() => {
    if (state.status !== 'ready') return null
    const { days } = state.data
    // GitHub's calendar starts on a Sunday, so days fall into week columns of seven.
    const weeks: Day[][] = []
    days.forEach((day, index) => { (weeks[Math.floor(index / 7)] ??= []).push(day) })
    const months: { label: string; column: number }[] = []
    weeks.forEach((week, column) => {
      const first = week.find(day => parse(day.date).getDate() <= 7)
      if (!first) return
      const label = MONTHS[parse(first.date).getMonth()]
      if (column < weeks.length - 1 && months[months.length - 1]?.label !== label) months.push({ label, column })
    })
    const active = days.filter(day => day.count > 0)
    const peak = active.reduce<Day | null>((best, day) => !best || day.count > best.count ? day : best, null)
    return { weeks, months, activeDays: active.length, peak }
  }, [state])

  // On narrow screens the calendar scrolls; start at the most recent weeks.
  useLayoutEffect(() => {
    const element = scrollRef.current
    if (!element) return
    const toEnd = () => { element.scrollLeft = element.scrollWidth }
    toEnd()
    const frame = requestAnimationFrame(toEnd)
    const observer = new ResizeObserver(toEnd)
    observer.observe(element)
    return () => { cancelAnimationFrame(frame); observer.disconnect() }
  }, [view])

  return <div className="tk-activity" aria-busy={state.status === 'loading'}>
    <div className="tk-activity-head">
      <p className="tk-activity-summary">
        {state.status === 'ready' && view ? <>{plural(state.data.total, 'contribution')} on GitHub across {plural(view.activeDays, 'day')}</>
          : state.status === 'error' ? 'GitHub activity could not be loaded right now.'
          : 'Loading GitHub activity…'}
      </p>
      {view?.peak && <p className="tk-activity-peak">Peak {longDate(view.peak.date)} · {view.peak.count}</p>}
    </div>

    {view ? <div className="tk-heatmap-scroll" ref={scrollRef}>
      <div className="tk-heatmap" style={{ '--weeks': view.weeks.length } as CSSProperties}
        role="img" aria-label={`GitHub contributions over the last year: ${plural(state.status === 'ready' ? state.data.total : 0, 'contribution')}.`}>
        <div className="tk-heatmap-months" aria-hidden="true">
          {view.months.map(month => <span key={`${month.label}-${month.column}`} style={{ gridColumn: month.column + 1 }}>{month.label}</span>)}
        </div>
        <div className="tk-heatmap-weekdays" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
        <div className="tk-heatmap-grid" aria-hidden="true">
          {view.weeks.map((week, column) => week.map((day, row) => <span key={day.date} className="tk-cell" data-level={day.level}
            style={{ gridColumn: column + 1, gridRow: row + 1 }}
            title={`${day.count ? plural(day.count, 'contribution') : 'No contributions'} on ${longDate(day.date)}`} />))}
        </div>
      </div>
    </div> : <div className="tk-heatmap-placeholder" aria-hidden="true" />}

    <div className="tk-activity-foot">
      <span className="tk-legend" aria-hidden="true">Less{[0, 1, 2, 3, 4].map(level => <span key={level} className="tk-cell" data-level={level} />)}More</span>
    </div>
  </div>
}
