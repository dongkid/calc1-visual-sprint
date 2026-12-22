import {
  Compass,
  BookOpen,
  CheckSquare,
  Shuffle,
  Timer,
  ShieldAlert,
  Stethoscope,
  Layers,
  Moon,
  Sun,
} from 'lucide-react'
import type { NavTab } from '../types'

interface NavbarProps {
  activeTab: NavTab
  onChangeTab: (tab: NavTab) => void
  learnedCount: number
  solvedCount: number
  wrongCount: number
  darkMode: boolean
  onToggleDark: () => void
}

const NAV_ITEMS: Array<{ key: NavTab; label: string; shortLabel: string; icon: typeof Compass }> = [
  { key: 'dashboard', label: '作战总览', shortLabel: '总览', icon: Compass },
  { key: 'diagnostic', label: '摸底诊断', shortLabel: '摸底', icon: Stethoscope },
  { key: 'lessons', label: '14节图解课', shortLabel: '图解课', icon: BookOpen },
  { key: 'practice', label: '24题破译', shortLabel: '24原题', icon: CheckSquare },
  { key: 'variants', label: '无限换数刷', shortLabel: '变式题', icon: Shuffle },
  { key: 'mock', label: '35分模考', shortLabel: '模考', icon: Timer },
  { key: 'flashcards', label: '口诀闪卡', shortLabel: '闪卡', icon: Layers },
  { key: 'cheatsheet', label: '速查&错题', shortLabel: '速查', icon: ShieldAlert },
]

export function Navbar({
  activeTab,
  onChangeTab,
  learnedCount,
  solvedCount,
  wrongCount,
  darkMode,
  onToggleDark,
}: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--border-soft)] bg-[var(--bg-card)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
        <button
          onClick={() => onChangeTab('dashboard')}
          className="flex items-center gap-2 text-left group shrink-0"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#14213D] text-lg font-serif font-bold text-amber-400 shadow-sm group-hover:scale-105 transition-transform">
            ∫
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold tracking-tight">高数Ⅰ 图解通关舱</div>
            <div className="text-[11px] text-[var(--ink-muted)]">14口诀 × 24题全破译</div>
          </div>
        </button>

        <nav className="hidden xl:flex items-center gap-0.5 rounded-xl bg-[var(--bg-subtle)] p-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = activeTab === item.key
            return (
              <button
                key={item.key}
                data-tab={item.key}
                onClick={() => onChangeTab(item.key)}
                className={`relative flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#14213D] text-white shadow-sm'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-card)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
                {item.key === 'cheatsheet' && wrongCount > 0 && (
                  <span className="ml-0.5 rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">
                    {wrongCount}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-2 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium">
            <span className="text-teal-700 dark:text-teal-400 font-semibold">规则 {learnedCount}/14</span>
            <span className="text-slate-300">|</span>
            <span className="text-amber-700 dark:text-amber-400 font-semibold">原题 {solvedCount}/24</span>
          </div>
          <button
            onClick={onToggleDark}
            title={darkMode ? '切换暖纸本模式' : '切换夜间护眼模式'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:border-amber-400 transition-colors"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile scrollable nav */}
      <div className="flex xl:hidden items-center gap-1 overflow-x-auto border-t border-[var(--border-soft)] px-3 py-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = activeTab === item.key
          return (
            <button
              key={item.key}
              data-tab-mobile={item.key}
              onClick={() => onChangeTab(item.key)}
              className={`flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                active
                  ? 'bg-[#14213D] text-white'
                  : 'text-[var(--ink-secondary)] bg-[var(--bg-subtle)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.shortLabel}</span>
              {item.key === 'cheatsheet' && wrongCount > 0 && (
                <span className="rounded-full bg-rose-500 px-1 text-[10px] text-white">
                  {wrongCount}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </header>
  )
}
