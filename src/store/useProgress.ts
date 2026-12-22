import { useEffect, useState, useCallback } from 'react'

export type SprintPlan = '7day' | '3day' | 'tonight'

export interface WrongRecord {
  questionId: string
  count: number
  lastWrongAt: number
  lastTrap?: string
}

export interface ProgressState {
  plan: SprintPlan
  learnedRules: string[]
  solvedQuestions: string[]
  wrongRecords: Record<string, WrongRecord>
  variantSolvedCount: number
  bestExamScore: number | null
  darkMode: boolean
  diagnosticDone: boolean
  weakChapters: number[]
}

const STORAGE_KEY = 'calc1_visual_sprint_state_v1'

const DEFAULT_STATE: ProgressState = {
  plan: '7day',
  learnedRules: [],
  solvedQuestions: [],
  wrongRecords: {},
  variantSolvedCount: 0,
  bestExamScore: null,
  darkMode: false,
  diagnosticDone: false,
  weakChapters: [],
}

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    return { ...DEFAULT_STATE, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_STATE
  }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore storage quota issues
    }
  }, [state])

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', state.darkMode)
  }, [state.darkMode])

  const setPlan = useCallback((plan: SprintPlan) => {
    setState((s) => ({ ...s, plan }))
  }, [])

  const toggleRuleLearned = useCallback((ruleId: string, force?: boolean) => {
    setState((s) => {
      const exists = s.learnedRules.includes(ruleId)
      const next =
        force === true
          ? exists
            ? s.learnedRules
            : [...s.learnedRules, ruleId]
          : force === false
            ? s.learnedRules.filter((id) => id !== ruleId)
            : exists
              ? s.learnedRules.filter((id) => id !== ruleId)
              : [...s.learnedRules, ruleId]
      return { ...s, learnedRules: next }
    })
  }, [])

  const markQuestionSolved = useCallback((questionId: string) => {
    setState((s) => ({
      ...s,
      solvedQuestions: s.solvedQuestions.includes(questionId)
        ? s.solvedQuestions
        : [...s.solvedQuestions, questionId],
    }))
  }, [])

  const recordWrong = useCallback((questionId: string, trap?: string) => {
    setState((s) => {
      const prev = s.wrongRecords[questionId]
      return {
        ...s,
        wrongRecords: {
          ...s.wrongRecords,
          [questionId]: {
            questionId,
            count: (prev?.count || 0) + 1,
            lastWrongAt: Date.now(),
            lastTrap: trap || prev?.lastTrap,
          },
        },
      }
    })
  }, [])

  const removeWrong = useCallback((questionId: string) => {
    setState((s) => {
      const copy = { ...s.wrongRecords }
      delete copy[questionId]
      return { ...s, wrongRecords: copy }
    })
  }, [])

  const incVariantSolved = useCallback(() => {
    setState((s) => ({ ...s, variantSolvedCount: s.variantSolvedCount + 1 }))
  }, [])

  const recordExamScore = useCallback((score: number) => {
    setState((s) => ({
      ...s,
      bestExamScore: s.bestExamScore === null ? score : Math.max(s.bestExamScore, score),
    }))
  }, [])

  const toggleDarkMode = useCallback(() => {
    setState((s) => ({ ...s, darkMode: !s.darkMode }))
  }, [])

  const saveDiagnostic = useCallback((weakChapters: number[]) => {
    setState((s) => ({ ...s, diagnosticDone: true, weakChapters }))
  }, [])

  const resetAll = useCallback(() => {
    setState(DEFAULT_STATE)
  }, [])

  return {
    state,
    setPlan,
    toggleRuleLearned,
    markQuestionSolved,
    recordWrong,
    removeWrong,
    incVariantSolved,
    recordExamScore,
    toggleDarkMode,
    saveDiagnostic,
    resetAll,
  }
}
