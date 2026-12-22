export type ChapterId = 1 | 2 | 3 | 4

export type NavTab =
  | 'dashboard'
  | 'diagnostic'
  | 'lessons'
  | 'practice'
  | 'variants'
  | 'mock'
  | 'flashcards'
  | 'cheatsheet'

export type SprintPlanMode = '7day' | '3day' | '1day'

export interface ChapterMeta {
  id: ChapterId
  code: string
  title: string
  subtitle: string
  color: string
  badgeBg: string
  badgeText: string
  borderAccent: string
  ruleIds: number[]
  questionIds: string[]
}

export interface MicroCheck {
  promptTex: string
  promptText: string
  options: { label: string; tex: string; text?: string }[]
  correctIndex: number
  explanation: string
}

export interface RuleLesson {
  id: number
  chapter: ChapterId
  code: string
  title: string
  tagline: string
  plainAnalogy: string
  coreFormulaTex: string
  keyPoints: string[]
  foolproofSteps: string[]
  examinerTrap: string
  labId: string
  relatedQuestions: string[]
  microCheck: MicroCheck
}

export interface QuestionOption {
  key: 'A' | 'B' | 'C' | 'D'
  tex?: string
  text?: string
}

export interface StudyQuestion {
  id: string
  number: number
  type: 'mcq' | 'fill'
  chapter: ChapterId
  ruleId: number
  title: string
  promptParts: Array<{ text?: string; tex?: string }>
  options?: QuestionOption[]
  correctAnswer: string
  correctAnswerTex: string
  acceptedPatterns?: string[]
  placeholder?: string
  hints: [string, string, string]
  steps: Array<{ label: string; detail: string; tex?: string }>
  trapNote: string
  specialCheck?: 'missing_dx' | 'missing_C' | 'interval_hole' | 'discontinuity_type'
  isVariant?: boolean
}

export interface MistakeRecord {
  questionId: string
  count: number
  lastWrongAnswer: string
  lastTimestamp: number
}

export interface DiagnosticResult {
  completedAt: number
  score: number
  total: number
  weakRuleIds: number[]
  chapterScores: Record<ChapterId, { correct: number; total: number }>
}

export interface FlashcardRating {
  ruleId: number
  level: 'know' | 'fuzzy' | 'forgot'
  updatedAt: number
}

export interface UserProgress {
  masteredRules: number[]
  solvedQuestions: string[]
  mistakes: Record<string, MistakeRecord>
  sprintMode: SprintPlanMode
  diagnostic?: DiagnosticResult
  flashcards: Record<number, FlashcardRating>
  mockHistory: Array<{
    id: string
    date: number
    mode: 'original' | 'variant'
    score: number
    total: number
    elapsedSec: number
  }>
  darkMode: boolean
}
