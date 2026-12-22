import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Flame,
  Zap,
  Target,
  AlertTriangle,
  Sparkles,
  RotateCcw,
  Stethoscope,
} from 'lucide-react'
import { CHAPTERS, RULES } from '../data/rules'
import { ORIGINAL_QUESTIONS } from '../data/questions'
import type { NavTab, SprintPlanMode, UserProgress } from '../types'
import { MathTex } from '../components/MathTex'

interface DashboardViewProps {
  progress: UserProgress
  variantSolvedCount: number
  onSetSprintMode: (mode: SprintPlanMode) => void
  onOpenRule: (ruleId: number) => void
  onChangeTab: (tab: NavTab) => void
  onReset: () => void
}

interface PlanStage {
  label: string
  duration: string
  focus: string
  ruleIds: number[]
  actionTab: NavTab
  actionText: string
}

const PLAN_CONFIG: Record<
  SprintPlanMode,
  { name: string; tag: string; desc: string; stages: PlanStage[] }
> = {
  '7day': {
    name: '7天稳妥保满分',
    tag: '每天 1.5h',
    desc: '4 天吃透 14 条图解规则 + 2 天换数变式与全真模考 + 1 天速查排雷，零焦虑拿稳。',
    stages: [
      {
        label: 'Day 1',
        duration: '90分钟',
        focus: '第1章 极限与间断点（R01–R05）：定义域安检门、等价换脸、抓大头、补洞 vs 火箭',
        ruleIds: [1, 2, 3, 4, 5],
        actionTab: 'lessons',
        actionText: '学第1章图解',
      },
      {
        label: 'Day 2',
        duration: '90分钟',
        focus: '第2章 导数与微分（R06–R10）：折角掰直、链式剥洋葱、微分补 dx、参数求导',
        ruleIds: [6, 7, 8, 9, 10],
        actionTab: 'lessons',
        actionText: '学第2章图解',
      },
      {
        label: 'Day 3',
        duration: '80分钟',
        focus: '第3章 中值定理与性态（R11–R13）：罗尔体检、盛水碗辨凹凸、尖点极值',
        ruleIds: [11, 12, 13],
        actionTab: 'lessons',
        actionText: '学第3章图解',
      },
      {
        label: 'Day 4',
        duration: '80分钟',
        focus: '第4章 不定积分（R14）：求导倒放、+C 电梯、1/a 齿轮、选项求导验算大招',
        ruleIds: [14],
        actionTab: 'lessons',
        actionText: '学第4章图解',
      },
      {
        label: 'Day 5',
        duration: '90分钟',
        focus: '防背答案！在「无限换数刷」里狂刷 30+ 道换系数不变考点的同型变式题',
        ruleIds: [],
        actionTab: 'variants',
        actionText: '刷换数变式',
      },
      {
        label: 'Day 6',
        duration: '60分钟',
        focus: '开启 35 分钟全真模考，把所有手滑错题自动收入错题本逐个歼灭',
        ruleIds: [],
        actionTab: 'mock',
        actionText: '开启35分模考',
      },
      {
        label: 'Day 7',
        duration: '40分钟',
        focus: '刷一遍闪卡 + 考前一页纸速查表 + 8 大陷阱清单，20 分钟速通原卷收官',
        ruleIds: [],
        actionTab: 'cheatsheet',
        actionText: '考前最后排雷',
      },
    ],
  },
  '3day': {
    name: '3天极限冲刺',
    tag: '每天 3.5h',
    desc: '离考试不到 72 小时：前两天打穿全部 14 个互动图解与 24 原题，第三天变式+模考封顶。',
    stages: [
      {
        label: 'Day 1',
        duration: '3.5小时',
        focus: '上午打穿第1章（R01–R05），下午打穿第2章（R06–R10），当晚过完前 13 道原题',
        ruleIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        actionTab: 'lessons',
        actionText: '开干前两章',
      },
      {
        label: 'Day 2',
        duration: '3.5小时',
        focus: '吃透第3章（R11–R13）与第4章（R14），把 24 道原题刷到绿灯通关',
        ruleIds: [11, 12, 13, 14],
        actionTab: 'practice',
        actionText: '通关24原题',
      },
      {
        label: 'Day 3',
        duration: '3小时',
        focus: '连刷 25 道换数变式 + 2 场 35 分钟模拟考 + 清空错题本与 8 大必死陷阱',
        ruleIds: [],
        actionTab: 'mock',
        actionText: '模考验收',
      },
    ],
  },
  '1day': {
    name: '明早考试急救',
    tag: '4小时抢分',
    desc: '今晚就是死线！先做 3 分钟摸底，直奔高频口诀、互动图解与 24 题红线防错。',
    stages: [
      {
        label: '第1小时',
        duration: '60分钟',
        focus: '速览一页纸速查表 + 重点玩懂 R01、R02、R05、R11、R12、R14 互动图解（占 70% 分）',
        ruleIds: [1, 2, 5, 11, 12, 14],
        actionTab: 'cheatsheet',
        actionText: '先看急救表',
      },
      {
        label: '第2-3小时',
        duration: '120分钟',
        focus: '在「24题破译」里闭卷做一遍，错哪题就点回对应图解课，绝不死记字母答案',
        ruleIds: [],
        actionTab: 'practice',
        actionText: '直刷24原题',
      },
      {
        label: '第4小时',
        duration: '60分钟',
        focus: '打一场 35 分钟换数模拟卷，死盯 dx、+C、抠 x≠0、凹/凸 四大丢分红线',
        ruleIds: [],
        actionTab: 'mock',
        actionText: '考前压哨模考',
      },
    ],
  },
}

const CHAPTER_DAYS: Record<number, string> = {
  1: 'Day 1',
  2: 'Day 2',
  3: 'Day 3',
  4: 'Day 4',
}

export function DashboardView({
  progress,
  variantSolvedCount,
  onSetSprintMode,
  onOpenRule,
  onChangeTab,
  onReset,
}: DashboardViewProps) {
  const learnedCount = progress.masteredRules.length
  const solvedCount = progress.solvedQuestions.length
  const wrongCount = Object.keys(progress.mistakes).length
  const bestMock =
    progress.mockHistory.length > 0
      ? Math.max(...progress.mockHistory.map((m) => Math.round((m.score / m.total) * 100)))
      : null

  const masteryPct = Math.round(
    (learnedCount / RULES.length) * 40 +
      (solvedCount / ORIGINAL_QUESTIONS.length) * 45 +
      (Math.min(variantSolvedCount, 20) / 20) * 15,
  )

  const nextRule = RULES.find((r) => !progress.masteredRules.includes(r.id)) || RULES[0]
  const currentPlan = PLAN_CONFIG[progress.sprintMode]

  const ringRadius = 46
  const ringCircumference = 2 * Math.PI * ringRadius
  const ringOffset = ringCircumference * (1 - masteryPct / 100)

  return (
    <div className="space-y-6">
      {/* Hero Readiness Banner */}
      <section className="paper-card relative overflow-hidden rounded-2xl p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              <Sparkles className="h-3.5 w-3.5" />
              <span>文档全部 24 题 = 仅 14 条傻瓜原子规则，零基础也能看图秒懂</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              别啃 300 页高数教材了，直接看图把这 14 条规矩刻进脑子
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              这份练习题把高数上册最难的洛必达、分部积分、隐函数全砍掉了。你不需要听 10 小时网课，只需要拖动 14 个交互图解看懂“为什么是这样”，再把换数变式刷顺，考场上就能稳稳拿满基础分。
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                onClick={() => onOpenRule(nextRule.id)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1e325c] transition-all"
              >
                <Zap className="h-4 w-4 text-amber-400" />
                <span>
                  {learnedCount === 0
                    ? '立刻开始第 1 课：定义域三道安检门'
                    : learnedCount < RULES.length
                      ? `继续 ${nextRule.code}：${nextRule.title.slice(0, 14)}`
                      : '14 课全通关！去刷换数变式题'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => onChangeTab('diagnostic')}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 hover:bg-amber-100 transition-colors"
              >
                <Stethoscope className="h-4 w-4 text-amber-700" />
                <span>{progress.diagnostic ? '重做 3 分钟摸底体检' : '先做 3 分钟摸底（找出短板）'}</span>
              </button>

              <button
                onClick={() => onChangeTab('practice')}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-4 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:border-teal-600 transition-colors"
              >
                <Target className="h-4 w-4 text-teal-700" />
                <span>原卷 24 题 ({solvedCount}/24)</span>
              </button>
            </div>
          </div>

          {/* Mastery Progress Ring */}
          <div className="flex items-center gap-5 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-4 sm:p-5">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
              <svg className="h-28 w-28 -rotate-90" viewBox="0 0 110 110">
                <circle
                  cx="55"
                  cy="55"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-700"
                  strokeWidth="9"
                />
                <circle
                  cx="55"
                  cy="55"
                  r={ringRadius}
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-teal-700 dark:text-teal-400">
                  {masteryPct}%
                </span>
                <span className="text-[10px] font-medium text-[var(--ink-muted)]">通关把握度</span>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[var(--ink-muted)]">图解规则</span>
                <span className="font-bold">{learnedCount} / 14</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[var(--ink-muted)]">原题通关</span>
                <span className="font-bold">{solvedCount} / 24</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[var(--ink-muted)]">换数变式</span>
                <span className="font-bold">{variantSolvedCount} 题</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[var(--ink-muted)]">待清错题</span>
                <span className={`font-bold ${wrongCount > 0 ? 'text-rose-600' : 'text-teal-700'}`}>
                  {wrongCount} 题
                </span>
              </div>
              {bestMock !== null && (
                <div className="flex items-center justify-between gap-4 pt-1 border-t border-[var(--border-soft)]">
                  <span className="text-[var(--ink-muted)]">模考最高</span>
                  <span className="font-bold text-amber-700">{bestMock} 分</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Diagnostic summary banner if completed */}
      {progress.diagnostic && (
        <section className="rounded-2xl border border-teal-200 bg-teal-50/70 dark:bg-teal-950/30 dark:border-teal-800 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm">
            <span className="font-bold text-teal-900 dark:text-teal-200">
              最近摸底诊断：{progress.diagnostic.score}/{progress.diagnostic.total} 题正确
            </span>
            <span className="ml-2 text-xs text-teal-800 dark:text-teal-300">
              {progress.diagnostic.weakRuleIds.length > 0
                ? `系统建议优先猛攻规则：${progress.diagnostic.weakRuleIds.map((id) => `R${String(id).padStart(2, '0')}`).join('、')}`
                : '四大板块摸底全对！直接去刷换数变式和 35 分钟模考！'}
            </span>
          </div>
          {progress.diagnostic.weakRuleIds.length > 0 && (
            <button
              onClick={() => onOpenRule(progress.diagnostic!.weakRuleIds[0])}
              className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800"
            >
              直达最弱规则 R{String(progress.diagnostic.weakRuleIds[0]).padStart(2, '0')} →
            </button>
          )}
        </section>
      )}

      {/* 4 Chapters Visual Map */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-tight">四大模块通关地图（点击任意规则直达互动图解）</h2>
          <span className="text-xs text-[var(--ink-muted)]">完整覆盖 12 单选 + 12 填空</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {CHAPTERS.map((ch) => {
            const chRules = RULES.filter((r) => r.chapter === ch.id)
            const chQuestions = ORIGINAL_QUESTIONS.filter((q) => q.chapter === ch.id)
            const chLearned = chRules.filter((r) => progress.masteredRules.includes(r.id)).length
            const chSolved = chQuestions.filter((q) => progress.solvedQuestions.includes(q.id)).length

            return (
              <div key={ch.id} className="paper-card rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 text-xs font-bold ${ch.badgeBg} ${ch.badgeText} ${ch.borderAccent}`}
                    >
                      {ch.code} · {CHAPTER_DAYS[ch.id]}
                    </span>
                    <span className="text-xs font-medium text-[var(--ink-muted)]">
                      规则 {chLearned}/{chRules.length} · 原题 {chSolved}/{chQuestions.length}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold">{ch.title}</h3>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">{ch.subtitle}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {chRules.map((rule) => {
                      const done = progress.masteredRules.includes(rule.id)
                      const isWeak = progress.diagnostic?.weakRuleIds.includes(rule.id)
                      return (
                        <button
                          key={rule.id}
                          onClick={() => onOpenRule(rule.id)}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
                            done
                              ? 'border-teal-300 bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300'
                              : isWeak
                                ? 'border-rose-300 bg-rose-50 text-rose-800'
                                : 'border-[var(--border-soft)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] hover:border-amber-400'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                          ) : (
                            <span className="font-mono text-[10px] font-bold text-[var(--ink-muted)]">
                              {rule.code}
                            </span>
                          )}
                          <span>{rule.title.split('（')[0]}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 3-Tier Sprint Planner */}
      <section className="paper-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-amber-600" />
              <h2 className="text-lg font-bold">你的突击作战日程（按剩余时间切换）</h2>
            </div>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">{currentPlan.desc}</p>
          </div>

          <div className="inline-flex rounded-xl bg-[var(--bg-subtle)] p-1 border border-[var(--border-soft)]">
            {(['7day', '3day', '1day'] as SprintPlanMode[]).map((planKey) => {
              const active = progress.sprintMode === planKey
              return (
                <button
                  key={planKey}
                  onClick={() => onSetSprintMode(planKey)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#14213D] text-white shadow-sm'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {PLAN_CONFIG[planKey].name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {currentPlan.stages.map((stage, idx) => {
            const doneRules = stage.ruleIds.filter((id) => progress.masteredRules.includes(id)).length
            const allStageRulesDone = stage.ruleIds.length > 0 && doneRules === stage.ruleIds.length

            return (
              <div
                key={idx}
                className={`rounded-xl border p-4 transition-all ${
                  allStageRulesDone
                    ? 'border-teal-300 bg-teal-50/60 dark:bg-teal-950/20'
                    : 'border-[var(--border-soft)] bg-[var(--bg-subtle)]/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                    {allStageRulesDone ? (
                      <CheckCircle2 className="h-4 w-4 text-teal-600" />
                    ) : (
                      <Flame className="h-4 w-4 text-amber-500" />
                    )}
                    {stage.label}
                  </span>
                  <span className="rounded-md bg-[var(--bg-card)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)] border border-[var(--border-soft)]">
                    {stage.duration}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {stage.focus}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  {stage.ruleIds.length > 0 ? (
                    <span className="text-[11px] font-medium text-teal-700 dark:text-teal-400">
                      已完成 {doneRules}/{stage.ruleIds.length} 条规则
                    </span>
                  ) : (
                    <span className="text-[11px] text-[var(--ink-muted)]">实战强化阶段</span>
                  )}
                  <button
                    onClick={() => {
                      if (stage.ruleIds.length > 0) {
                        const firstTodo =
                          stage.ruleIds.find((id) => !progress.masteredRules.includes(id)) ||
                          stage.ruleIds[0]
                        onOpenRule(firstTodo)
                      } else {
                        onChangeTab(stage.actionTab)
                      }
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#14213D] dark:text-amber-400 hover:text-amber-700"
                  >
                    <span>{stage.actionText}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Bottom Anti-Trap Reminder + Reset */}
      <section className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50/70 dark:bg-rose-950/20 dark:border-rose-900 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <div className="text-xs leading-relaxed text-rose-950 dark:text-rose-200">
            <span className="font-bold">防挂科铁律：</span>
            不要靠背 24 道原题字母骗自己！考场上把 <MathTex tex="1-\cos 2x" /> 改成{' '}
            <MathTex tex="1-\cos 3x" /> 就原形毕露。每学完一章，立刻去「无限换数刷」里连对 5 道变式题才算真学会。
          </div>
        </div>
        <button
          onClick={() => {
            if (window.confirm('确定清空本地学习记录重新开始吗？')) onReset()
          }}
          className="inline-flex shrink-0 items-center gap-1 self-end rounded-lg border border-rose-200 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-100 sm:self-center"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>重置进度</span>
        </button>
      </section>
    </div>
  )
}
