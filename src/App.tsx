import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { DashboardView } from './views/DashboardView'
import { useProgress } from './store/useProgress'
import type { NavTab } from './types'

export default function App() {
  const {
    progress,
    variantSolvedCount,
    setSprintMode,
    toggleDarkMode,
    resetAll,
  } = useProgress()

  const [activeTab, setActiveTab] = useState<NavTab>('dashboard')
  const [selectedRuleId, setSelectedRuleId] = useState<number>(1)

  const handleOpenRule = (ruleId: number) => {
    setSelectedRuleId(ruleId)
    setActiveTab('lessons')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        learnedCount={progress.masteredRules.length}
        solvedCount={progress.solvedQuestions.length}
        wrongCount={Object.keys(progress.mistakes).length}
        darkMode={progress.darkMode}
        onToggleDark={toggleDarkMode}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            progress={progress}
            variantSolvedCount={variantSolvedCount}
            onSetSprintMode={setSprintMode}
            onOpenRule={handleOpenRule}
            onChangeTab={setActiveTab}
            onReset={resetAll}
          />
        )}

        {activeTab !== 'dashboard' && (
          <div className="paper-card rounded-2xl p-8 text-center">
            <h2 className="text-xl font-bold">
              模块建设中（{activeTab} · 规则 R{String(selectedRuleId).padStart(2, '0')}）
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              将在接下来的迭代版本中逐步实装。
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
