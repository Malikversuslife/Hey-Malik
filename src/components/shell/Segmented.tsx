import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'

// Segmented tab control with a sliding indicator. Styles live in projects.css (.pj-tabs).
export function Segmented<T extends string>({ tabs, value, onChange, label, idPrefix = 'tab' }: {
  tabs: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  label: string
  idPrefix?: string
}) {
  const listRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null)
  useLayoutEffect(() => {
    const place = () => {
      const button = listRef.current?.querySelector<HTMLButtonElement>(`[data-mode="${value}"]`)
      if (button) setIndicator({ x: button.offsetLeft, w: button.offsetWidth })
    }
    place()
    window.addEventListener('resize', place)
    document.fonts?.ready.then(place).catch(() => undefined)
    return () => window.removeEventListener('resize', place)
  }, [value])
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const at = tabs.findIndex(tab => tab.value === value)
    const next = tabs[(at + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]
    onChange(next.value)
    listRef.current?.querySelector<HTMLButtonElement>(`[data-mode="${next.value}"]`)?.focus()
  }
  return <div className="pj-tabs" role="tablist" aria-label={label} ref={listRef} onKeyDown={onKeyDown}>
    {indicator && <span className="pj-tabs-indicator" aria-hidden="true" style={{ width: indicator.w, transform: `translateX(${indicator.x - 4}px)` }} />}
    {tabs.map(tab => <button key={tab.value} type="button" role="tab" id={`${idPrefix}-${tab.value}`} data-mode={tab.value} aria-selected={value === tab.value} aria-controls={`${idPrefix === 'tab' ? 'panel' : idPrefix + '-panel'}-${tab.value}`} tabIndex={value === tab.value ? 0 : -1} className={value === tab.value ? 'is-active' : undefined} onClick={() => onChange(tab.value)}>{tab.label}</button>)}
  </div>
}
