'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'

export default function RankingsSearchForm({ defaultValue, defaultYear }: { defaultValue: string; defaultYear?: number | null }) {
  const router = useRouter()
  const [q, setQ] = useState(defaultValue)
  const currentYear = new Date().getFullYear()
  const START_YEAR = 2026
  const endYear = Math.max(currentYear, START_YEAR)
  const years = Array.from({ length: endYear - START_YEAR + 1 }, (_, i) => endYear - i)

  const [year, setYear] = useState<string>(defaultYear ? String(defaultYear) : '')

  function buildUrl(): string {
    const params = new URLSearchParams()
    if (q.trim()) params.set('q', q.trim())
    if (year) params.set('year', year)
    const qs = params.toString()
    return qs ? `/rankings?${qs}` : '/rankings'
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    router.push(buildUrl())
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
      <input
        name="q"
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="이름 또는 소속으로 검색"
        className="flex-1 min-w-40 glass border border-white/10 rounded-xl px-4 py-2.5 text-sm bg-transparent outline-none focus:border-primary transition-colors"
      />
      <select
        value={year}
        onChange={e => setYear(e.target.value)}
        className="glass border border-white/10 rounded-xl px-3 py-2.5 text-sm bg-background outline-none focus:border-primary transition-colors"
      >
        <option value="">전체 연도</option>
        {years.map(y => (
          <option key={y} value={String(y)}>{y}년</option>
        ))}
      </select>
      <button type="submit" className="px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
        검색
      </button>
      {(defaultValue || year) && (
        <Link href="/rankings" className="px-4 py-2.5 glass border border-white/10 rounded-xl text-sm text-muted-foreground hover:text-foreground transition-colors">
          초기화
        </Link>
      )}
    </form>
  )
}