import { Fragment, type CSSProperties } from 'react'
import { Icon } from '../Icon'

/*
 * User-flow diagram for a key decision, drawn from data so it follows the
 * site's theme and reflows: across on wide columns, down on narrow ones.
 *   linear: step → step → step
 *   loop:   the last step returns to the first (loopLabel names the return)
 *   branch: steps, then one decision that splits into outcomes
 */

export type CaseFlowTone = 'ok' | 'warn' | 'danger' | 'muted'
export type CaseFlowStep = { title: string; copy?: string; actor?: string; highlight?: boolean }
export type CaseFlowOutcome = { title: string; copy?: string; tone?: CaseFlowTone; highlight?: boolean }
export type CaseFlow = {
  label: string
  kind: 'linear' | 'loop' | 'branch'
  steps: CaseFlowStep[]
  loopLabel?: string
  outcomes?: CaseFlowOutcome[]
}

const pad = (value: number) => String(value).padStart(2, '0')

function describe(flow: CaseFlow) {
  const path = flow.steps.map(step => step.title).join(', then ')
  if (flow.kind === 'loop') return `${flow.label}: ${path}, then back to ${flow.steps[0]?.title}.`
  if (flow.kind === 'branch' && flow.outcomes?.length) return `${flow.label}: ${path}. Outcomes: ${flow.outcomes.map(outcome => outcome.title).join(', ')}.`
  return `${flow.label}: ${path}.`
}

export function CaseFlowDiagram({ flow }: { flow: CaseFlow }) {
  const isLoop = flow.kind === 'loop'
  const outcomes = flow.kind === 'branch' ? flow.outcomes ?? [] : []
  return <figure className={`cs-flow is-${flow.kind}`} style={{ '--flow-steps': flow.steps.length } as CSSProperties}>
    <figcaption className="cs-flow-label">{flow.label}</figcaption>
    <p className="cs-flow-sr">{describe(flow)}</p>
    <div className="cs-flow-canvas" aria-hidden="true">
      <ol className="cs-flow-track">
        {flow.steps.map((step, index) => <Fragment key={step.title}>
          {index > 0 && <li className="cs-flow-arrow"><Icon name="arrowRight" /></li>}
          <li className={`cs-flow-step${step.highlight ? ' is-highlight' : ''}`}>
            <span className="cs-flow-step-head">
              <span className="cs-flow-index">{pad(index + 1)}</span>
              {step.actor && <span className="cs-flow-actor">{step.actor}</span>}
            </span>
            <b className="cs-flow-title">{step.title}</b>
            {step.copy && <span className="cs-flow-copy">{step.copy}</span>}
          </li>
        </Fragment>)}
      </ol>
      {isLoop && <div className="cs-flow-return">
        <span className="cs-flow-return-line" />
        <span className="cs-flow-return-label"><Icon name="arrowLeft" />{flow.loopLabel ?? `Back to ${flow.steps[0]?.title}`}</span>
      </div>}
      {outcomes.length > 0 && <>
        <div className="cs-flow-split" style={{ '--flow-outcomes': outcomes.length } as CSSProperties} />
        <ul className="cs-flow-outcomes" style={{ '--flow-outcomes': outcomes.length } as CSSProperties}>
          {outcomes.map(outcome => <li className={`cs-flow-outcome is-${outcome.tone ?? 'muted'}${outcome.highlight ? ' is-highlight' : ''}`} key={outcome.title}>
            <b className="cs-flow-title">{outcome.title}</b>
            {outcome.copy && <span className="cs-flow-copy">{outcome.copy}</span>}
          </li>)}
        </ul>
      </>}
    </div>
  </figure>
}
