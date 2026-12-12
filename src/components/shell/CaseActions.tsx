import { createContext, useContext, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from '../Icon'

// The case shell owns the breadcrumb row; each case fills its right-hand actions through this slot.
export const CaseActionsSlot = createContext<HTMLElement | null>(null)

export function CaseActions({ liveUrl, liveLabel = 'Live site', title, text }: { liveUrl?: string; liveLabel?: string; title: string; text?: string }) {
  const slot = useContext(CaseActionsSlot)
  if (!slot) return null
  const share = async () => {
    try {
      if (navigator.share) { await navigator.share({ title, text, url: window.location.href }); return }
      await navigator.clipboard?.writeText(window.location.href)
    } catch { /* share sheet dismissed */ }
  }
  const actions: ReactNode = <>
    {liveUrl && <a className="app-case-live" href={liveUrl} target="_blank" rel="noreferrer">{liveLabel}<Icon name="arrowUpRight" /></a>}
    <button type="button" className="app-case-share" onClick={() => void share()}><Icon name="send" />Share</button>
  </>
  return createPortal(actions, slot)
}
