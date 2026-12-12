import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'

/*
 * Navigation map: the whole product as a tree that grows to the right, with the
 * main journey drawn in the accent colour and everything else muted.
 * The nested list is the accessible version. It is shown as an indented
 * outline when the column is too narrow for the drawn map.
 */

export type CaseMapNode = { label: string; path?: boolean; children?: CaseMapNode[] }
export type CaseNavMapData = { label: string; root: CaseMapNode }

type Placed = { node: CaseMapNode; depth: number; row: number; id: number; parent?: Placed }

const ROW = 40
const PILL = 30
const GAP = 28
const MIN_COLUMN = 132

function place(root: CaseMapNode) {
  const placed: Placed[] = []
  let nextRow = 0
  const walk = (node: CaseMapNode, depth: number, parent?: Placed): Placed => {
    const item: Placed = { node, depth, row: 0, id: placed.length, parent }
    placed.push(item)
    const children = (node.children ?? []).map(child => walk(child, depth + 1, item))
    item.row = children.length ? (children[0].row + children[children.length - 1].row) / 2 : nextRow++
    return item
  }
  walk(root, 0)
  const depth = Math.max(...placed.map(item => item.depth)) + 1
  return { placed, rows: nextRow, depth }
}

function elbow(x1: number, y1: number, x2: number, y2: number) {
  const mid = x1 + (x2 - x1) / 2
  if (Math.abs(y2 - y1) < 1) return `M${x1} ${y1}H${x2}`
  const r = Math.min(8, Math.abs(y2 - y1) / 2)
  const dir = y2 > y1 ? 1 : -1
  return `M${x1} ${y1}H${mid - r}Q${mid} ${y1} ${mid} ${y1 + r * dir}V${y2 - r * dir}Q${mid} ${y2} ${mid + r} ${y2}H${x2}`
}

function Outline({ node }: { node: CaseMapNode }): ReactNode {
  return <li className={node.path ? 'is-path' : undefined}>
    <span>{node.label}</span>
    {node.children?.length ? <ul>{node.children.map(child => <Outline node={child} key={child.label} />)}</ul> : null}
  </li>
}

export function CaseNavMap({ map }: { map: CaseNavMapData }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const layout = useMemo(() => place(map.root), [map.root])

  useLayoutEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const measure = () => setWidth(frame.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  const column = width / layout.depth
  const drawn = width > 0 && column >= MIN_COLUMN
  const pill = column - GAP
  const height = layout.rows * ROW
  const x = (item: Placed) => item.depth * column
  const y = (item: Placed) => item.row * ROW + ROW / 2
  const edges = layout.placed.filter(item => item.parent)
  const onPath = (item: Placed) => Boolean(item.node.path && item.parent?.node.path)

  return <figure className={`cs-map${drawn ? ' is-drawn' : ''}`}>
    <figcaption className="cs-flow-label">{map.label}</figcaption>
    <div className="cs-map-frame" ref={frameRef}>
      <ul className="cs-map-outline"><Outline node={map.root} /></ul>
      {drawn && <div className="cs-map-canvas" style={{ height }} aria-hidden="true">
        <svg className="cs-map-lines" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          {[false, true].map(highlight => edges.filter(item => onPath(item) === highlight).map(item => {
            const parent = item.parent as Placed
            return <path key={`edge-${item.id}`} className={highlight ? 'is-path' : undefined} d={elbow(x(parent) + pill, y(parent), x(item), y(item))} />
          }))}
          {layout.placed.filter(item => item.node.path && item.node.children?.some(child => child.path)).map(item =>
            <circle key={`dot-${item.id}`} cx={x(item) + pill} cy={y(item)} r={3} />)}
        </svg>
        {layout.placed.map(item => <span
          key={item.id}
          className={`cs-map-node${item.node.path ? ' is-path' : ''}${item.depth === 0 ? ' is-root' : ''}`}
          style={{ left: x(item), top: y(item) - PILL / 2, width: pill, height: PILL }}
        >{item.node.label}</span>)}
      </div>}
    </div>
  </figure>
}
