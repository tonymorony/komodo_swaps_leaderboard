import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react'
import dayjs from 'dayjs'
import UserSummary from '../components/UserSummary'

type Row = {
  address: string
  wins: number
  volumeUsd: number
}

function generateMockRows(count: number): Row[] {
  const rows: Row[] = []
  for (let i = 0; i < count; i++) {
    rows.push({
      address: `0x${Math.random().toString(16).slice(2, 6)}…${Math.random()
        .toString(16)
        .slice(2, 6)}`,
      wins: Math.floor(Math.random() * 12),
      volumeUsd: Math.floor(Math.random() * 5000) + 100,
    })
  }
  return rows
}

function useRealtimeMock(initial: Row[], active: boolean) {
  const [rows, setRows] = useState<Row[]>(initial)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    if (!active) return
    timer.current = window.setInterval(() => {
      setRows((prev) => {
        const next = [...prev]
        const idx = Math.floor(Math.random() * next.length)
        next[idx] = {
          ...next[idx],
          wins: next[idx].wins + (Math.random() > 0.7 ? 1 : 0),
          volumeUsd: next[idx].volumeUsd + Math.floor(Math.random() * 120),
        }
        return next
      })
    }, 1500)
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [active])

  return rows
}

export default function Leaderboard() {
  const initial = useMemo(() => generateMockRows(25), [])
  // Event ends in 72 hours from now
  const eventEnd = useMemo(() => dayjs().add(72, 'hour'), [])
  const [now, setNow] = useState(dayjs())
  const isEnded = now.isAfter(eventEnd)
  useEffect(() => {
    if (isEnded) return
    const id = window.setInterval(() => setNow(dayjs()), 1000)
    return () => window.clearInterval(id)
  }, [isEnded])

  const rows = useRealtimeMock(initial, !isEnded)
  const sorted = [...rows].sort((a, b) => b.volumeUsd - a.volumeUsd || b.wins - a.wins)
  const rankByAddress = useMemo(() => new Map(sorted.map((r, i) => [r.address, i + 1])), [sorted])
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return sorted
    return sorted.filter((r) => r.address.toLowerCase().includes(q))
  }, [sorted, query])
  const prizeForRank = (rank: number): string => {
    const base = 40
    if (rank <= 10) return `$${(base - (rank - 1) * 3).toFixed(0)}`
    return '—'
  }
  const [page, setPage] = useState(1)
  const pageSize = 20
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const startIdx = (page - 1) * pageSize
  const endIdx = Math.min(startIdx + pageSize, filtered.length)
  const pageRows = filtered.slice(startIdx, endIdx)

  useEffect(() => { setPage(1) }, [query])

  const remainingMs = Math.max(0, eventEnd.diff(now))
  const hh = String(Math.floor(remainingMs / 3_600_000)).padStart(2, '0')
  const mm = String(Math.floor((remainingMs % 3_600_000) / 60_000)).padStart(2, '0')
  const ss = String(Math.floor((remainingMs % 60_000) / 1000)).padStart(2, '0')

  return (
    <div className="container">
      <UserSummary />
      <div className="panel glow" style={{marginBottom: 16}}>
        <div className="row banner-wrap" style={{justifyContent: 'space-between'}}>
          <div className="col">
            <h2>Leaderboard</h2>
            {isEnded ? (
              <div className="sub">Competition finished. Stats are frozen.</div>
            ) : (
              <div className="timerText mono">Ends in {hh}:{mm}:{ss} <span className="sub">• {eventEnd.format('MMM D, YYYY HH:mm [UTC]')}</span></div>
            )}
          </div>
          <div className="row" style={{gap: 8}}>
            <div className="pill metric-pill">Total swaps: {rows.reduce((a, r) => a + r.wins, 0)}</div>
            <div className="pill metric-pill">Total volume: ${rows.reduce((a, r) => a + r.volumeUsd, 0).toLocaleString()}</div>
            <div className="pill metric-pill">Users: {rows.length}</div>
          </div>
        </div>
      </div>
      {/* rules block removed */}
      <div className="panel glow">
        <div className="row" style={{justifyContent: 'space-between', marginBottom: 12}}>
          <input
            className="input"
            placeholder="Search pubkey…"
            value={query}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
          />
        </div>
        <table className="table">
          <thead>
            <tr style={{textAlign: 'left', color: 'var(--text-dim)'}}>
              <th style={{padding: '8px 10px'}}>Rank</th>
              <th style={{padding: '8px 10px'}}>Pubkey</th>
              <th style={{padding: '8px 10px'}}>Swaps</th>
              <th style={{padding: '8px 10px'}}>Volume (USD)</th>
              <th style={{padding: '8px 10px'}}>Prize</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((r, i) => {
              const absRank = rankByAddress.get(r.address) ?? (startIdx + i + 1)
              return (
              <tr key={startIdx + i} style={{borderTop: '1px solid rgba(255,255,255,0.06)'}}>
                <td style={{padding: '10px'}}>{absRank}</td>
                <td style={{padding: '10px'}}>{r.address}</td>
                <td style={{padding: '10px'}}>{r.wins}</td>
                <td style={{padding: '10px'}}>${r.volumeUsd.toLocaleString()}</td>
                <td style={{padding: '10px'}}>{prizeForRank(absRank)}</td>
              </tr>
            )})}
          </tbody>
        </table>
        <div className="row" style={{justifyContent: 'space-between', marginTop: 12}}>
          <div className="sub">Showing {filtered.length === 0 ? 0 : startIdx + 1}–{endIdx} of {filtered.length}</div>
          <div className="row" style={{gap: 8}}>
            <button className="secondary" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
            <div className="pill">Page {page} / {totalPages}</div>
            <button className="secondary" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}


