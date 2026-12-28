import type { CSSProperties } from 'react'

const W = 44 // half width of the block's top face
const D = 22 // half depth
const H = 17 // block height
const GAP = 3
const TOTAL = 10

function Block({ y, className }: { y: number; className: string }) {
  const p = (...pts: number[][]) => pts.map(([a, b]) => `${a},${b + y}`).join(' ')
  return (
    <g className={className}>
      <polygon className="face-l" points={p([0, D], [W, 2 * D], [W, 2 * D + H], [0, D + H])} />
      <polygon className="face-r" points={p([W, 2 * D], [2 * W, D], [2 * W, D + H], [W, 2 * D + H])} />
      <polygon className="face-t" points={p([W, 0], [2 * W, D], [W, 2 * D], [0, D])} />
    </g>
  )
}

/** Ten blocks, bottom to top. The top `gone` blocks were removed. */
export function Stack({ gone }: { gone: number }) {
  const height = TOTAL * (H + GAP) + 2 * D
  const kept = TOTAL - gone
  return (
    <svg viewBox={`-2 -2 ${2 * W + 4} ${height + 4}`} className="stack" aria-hidden="true">
      {Array.from({ length: TOTAL }, (_, i) => {
        const y = height - 2 * D - H - i * (H + GAP)
        if (i < kept) return <Block key={i} y={y} className="block" />
        return (
          <g key={i}>
            <Block y={y} className="ghost" />
            <g className="lift" style={{ '--i': TOTAL - 1 - i } as CSSProperties}>
              <Block y={y} className="block" />
            </g>
          </g>
        )
      })}
    </svg>
  )
}
