import type { StudyQuestion } from '../types'

export interface CheckResult {
  correct: boolean
  feedback: string
  trapTriggered?: string
}

export function normalizeMathInput(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, '')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .replace(/【/g, '[')
    .replace(/】/g, ']')
    .replace(/，/g, ',')
    .replace(/－|—|−/g, '-')
    .replace(/＋/g, '+')
    .replace(/×|\*/g, '')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/⁴/g, '^4')
    .replace(/∞/g, '∞')
    .replace(/\\infty|inf|oo/gi, '∞')
    .replace(/\\cup|∪/g, '∪')
    .replace(/\+\s*c$/i, '+C')
}

function tryEvalNumber(s: string): number | null {
  const cleaned = s.replace(/^\+/, '')
  if (/^-?\d+(\.\d+)?$/.test(cleaned)) {
    return Number(cleaned)
  }
  const frac = cleaned.match(/^(-?\d+)\/(-?\d+)$/)
  if (frac) {
    const den = Number(frac[2])
    if (den !== 0) return Number(frac[1]) / den
  }
  return null
}

export function checkQuestionAnswer(q: StudyQuestion, userRaw: string): CheckResult {
  if (!userRaw.trim()) {
    return { correct: false, feedback: '请先输入或选择一个答案再提交。' }
  }

  if (q.type === 'mcq') {
    const ok = userRaw.trim().toUpperCase() === q.correctAnswer.toUpperCase()
    return ok
      ? { correct: true, feedback: '回答正确！继续保持这个节奏。' }
      : {
          correct: false,
          feedback: `不对哦，正确答案是 ${q.correctAnswer}。看看下面的错因提醒和三步解析。`,
        }
  }

  const normUser = normalizeMathInput(userRaw)
  const normLower = normUser.toLowerCase()

  // Special diagnostic checks before generic mismatch
  if (q.specialCheck === 'missing_dx') {
    const hasDx = /dx$/i.test(normUser) || /dx\//i.test(normUser)
    if (!hasDx) {
      const withDx = normalizeMathInput(userRaw + 'dx').toLowerCase()
      const candidates = [q.correctAnswer, ...(q.acceptedPatterns ?? [])].map((p) =>
        normalizeMathInput(p).toLowerCase(),
      )
      if (candidates.includes(withDx)) {
        return {
          correct: false,
          trapTriggered: '漏写 dx',
          feedback: '⚠️ 你导数算对了，但题目问的是微分 dy，漏写了末尾的 dx！考场会直接判错，请补上 dx 再提交。',
        }
      }
    }
  }

  if (q.specialCheck === 'missing_C') {
    if (!/[+-]c$/i.test(normUser)) {
      const withC = normalizeMathInput(userRaw + '+C').toLowerCase()
      const candidates = [q.correctAnswer, ...(q.acceptedPatterns ?? [])].map((p) =>
        normalizeMathInput(p).toLowerCase(),
      )
      if (candidates.includes(withC)) {
        return {
          correct: false,
          trapTriggered: '漏写 +C',
          feedback: '⚠️ 原函数全算对了，但不定积分漏写了 +C！这是期末最高频扣分点，补上 +C 再试一次。',
        }
      }
    }
  }

  if (q.specialCheck === 'interval_hole') {
    if (normLower === '(-1,3]' || normLower === '(-1,3)') {
      return {
        correct: false,
        trapTriggered: '漏抠分母为0的单点',
        feedback: '⚠️ 踩坑啦！你通过了根号门和对数门，但忘了分母 ln(x+1) ≠ 0 要求 x ≠ 0！需要把 0 抠掉。',
      }
    }
  }

  const allAccepted = [q.correctAnswer, ...(q.acceptedPatterns ?? [])]
  for (const acc of allAccepted) {
    const normAcc = normalizeMathInput(acc)
    if (normLower === normAcc.toLowerCase()) {
      return { correct: true, feedback: '精准命中！细节零失误。' }
    }
    // Numeric equivalence check (e.g. 0.5 == 1/2, 5.5 == 11/2)
    const uNum = tryEvalNumber(normUser)
    const aNum = tryEvalNumber(normAcc)
    if (uNum !== null && aNum !== null && Math.abs(uNum - aNum) < 1e-6) {
      return { correct: true, feedback: '数值等价正确！（考试建议写最简分数更规范）' }
    }
  }

  if (q.specialCheck === 'discontinuity_type' && (normUser.includes('无穷') || normUser.includes('第二类'))) {
    return { correct: true, feedback: '判定正确！规范写法是“无穷间断点”（属于第二类间断点）。' }
  }

  return {
    correct: false,
    feedback: `答案还不匹配。建议先点“看一级提示”，或核对标准答案与步骤。`,
  }
}
