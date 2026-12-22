import { useEffect, useState, useCallback } from 'react'
import type { ChapterId, DiagnosticResult, FlashcardRating, SprintPlanMode, UserProgress } from '../types'

const STORAGE_KEY = 'calc1_visual_sprint_progress_v2'

const DEFAULT_PROGRESS: UserProgress = {
  masteredRules: [],
  solvedQuestions: [],
  mistakes: {},
  sprintMode: '7day',
  flashcards: {},
  mockHistory: [],
  darkMode: false,
}

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress)
  const [variantSolvedCount, setVariantSolvedCount] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('calc1_variant_solved') || '0')
    } catch {
      return 0
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // ignore
    }
  }, [progress])

  useEffect(() => {
    try {
      localStorage.setItem('calc1_variant_solved', String(variantSolvedCount))
    } catch {
      // ignore
    }
  }, [variantSolvedCount])

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', progress.darkMode)
    document.documentElement.classList.toggle('dark', progress.darkMode)
  }, [progress.darkMode])

  const setSprintMode = useCallback((sprintMode: SprintPlanMode) => {
    setProgress((p) => ({ ...p, sprintMode }))
  }, [])

  const toggleRuleMastered = useCallback((ruleId: number, force?: boolean) => {
    setProgress((p) => {
      const has = p.masteredRules.includes(ruleId)
      const next =
        force === true
          ? has
            ? p.masteredRules
            : [...p.masteredRules, ruleId]
          : force === false
            ? p.masteredRules.filter((id) => id !== ruleId)
            : has
              ? p.masteredRules.filter((id) => id !== ruleId)
              : [...p.masteredRules, ruleId]
      return { ...p, masteredRules: next }
    })
  }, [])

  const markQuestionSolved = useCallback((questionId: string) => {
    setProgress((p) => ({
      ...p,
      solvedQuestions: p.solvedQuestions.includes(questionId)
        ? p.solvedQuestions
        : [...p.solvedQuestions, questionId],
    }))
  }, [])

  const recordMistake = useCallback((questionId: string, lastWrongAnswer: string) => {
    setProgress((p) => {
      const prev = p.mistakes[questionId]
      return {
        ...p,
        mistakes: {
          ...p.mistakes,
          [questionId]: {
            questionId,
            count: (prev?.count || 0) + 1,
            lastWrongAnswer,
            lastTimestamp: Date.now(),
          },
        },
      }
    })
  }, [])

  const clearMistake = useCallback((questionId: string) => {
    setProgress((p) => {
      const next = { ...p.mistakes }
      delete next[questionId]
      return { ...p, mistakes: next }
    })
  }, [])

  const saveDiagnostic = useCallback((result: DiagnosticResult) => {
    setProgress((p) => ({ ...p, diagnostic: result }))
  }, [])

  const rateFlashcard = useCallback((ruleId: number, level: FlashcardRating['level']) => {
    setProgress((p) => ({
      ...p,
      flashcards: {
        ...p.flashcards,
        [ruleId]: { ruleId, level, updatedAt: Date.now() },
      },
    }))
  }, [])

  const addMockHistory = useCallback(
    (entry: { mode: 'original' | 'variant'; score: number; total: number; elapsedSec: number }) => {
      setProgress((p) => ({
        ...p,
        mockHistory: [
          { id: String(Date.now()), date: Date.now(), ...entry },
          ...p.mockHistory,
        ].slice(0, 15),
      }))
    },
    [],
  )

  const incVariantSolved = useCallback(() => {
    setVariantSolvedCount((c) => c + 1)
  }, [])

  const toggleDarkMode = useCallback(() => {
    setProgress((p) => ({ ...p, darkMode: !p.darkMode }))
  }, [])

  const resetAll = useCallback(() => {
    setProgress(DEFAULT_PROGRESS)
    setVariantSolvedCount(0)
  }, [])

  const getWeakChapters = useCallback((): ChapterId[] => {
    if (!progress.diagnostic) return []
    const weak: ChapterId[] = []
    for (const ch of [1, 2, 3, 4] as ChapterId[]) {
      const s = progress.diagnostic.chapterScores[ch]
      if (s && s.correct < s.total) weak.push(ch)
    }
    return weak
  }, [progress.diagnostic])

  return {
    progress,
    variantSolvedCount,
    setSprintMode,
    toggleRuleMastered,
    markQuestionSolved,
    recordMistake,
    clearMistake,
    saveDiagnostic,
    rateFlashcard,
    addMockHistory,
    incVariantSolved,
    toggleDarkMode,
    resetAll,
    getWeakChapters,
  }
}
