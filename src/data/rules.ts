import type { ChapterMeta, RuleLesson } from '../types'

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 1,
    code: 'CH.01',
    title: '函数、极限与间断点',
    subtitle: '5 条法则 · 8 道原题（定义域 / 等价替换 / 抓大头 / 有界压扁 / 间断点）',
    color: '#2563EB',
    badgeBg: 'bg-blue-50 dark:bg-blue-950/60',
    badgeText: 'text-blue-700 dark:text-blue-300',
    borderAccent: 'border-blue-200 dark:border-blue-800',
    ruleIds: [1, 2, 3, 4, 5],
    questionIds: ['mcq-1', 'mcq-2', 'mcq-3', 'fill-1', 'fill-2', 'fill-3', 'fill-4', 'fill-5'],
  },
  {
    id: 2,
    code: 'CH.02',
    title: '导数与微分',
    subtitle: '5 条法则 · 5 道原题（可导可微 / 链式剥洋葱 / 微分dx / 参数求导 / 高阶导）',
    color: '#0D9488',
    badgeBg: 'bg-teal-50 dark:bg-teal-950/60',
    badgeText: 'text-teal-700 dark:text-teal-300',
    borderAccent: 'border-teal-200 dark:border-teal-800',
    ruleIds: [6, 7, 8, 9, 10],
    questionIds: ['mcq-4', 'mcq-5', 'fill-6', 'fill-7', 'fill-8'],
  },
  {
    id: 3,
    code: 'CH.03',
    title: '中值定理与函数性态',
    subtitle: '3 条法则 · 6 道原题（罗尔与拉格朗日 / 单调与凹凸 / 驻点与极值点）',
    color: '#D97706',
    badgeBg: 'bg-amber-50 dark:bg-amber-950/60',
    badgeText: 'text-amber-700 dark:text-amber-300',
    borderAccent: 'border-amber-200 dark:border-amber-800',
    ruleIds: [11, 12, 13],
    questionIds: ['mcq-6', 'mcq-7', 'mcq-8', 'mcq-9', 'fill-9', 'fill-10'],
  },
  {
    id: 4,
    code: 'CH.04',
    title: '不定积分与原函数',
    subtitle: '1 条大法则（双实验室） · 5 道原题（倒放求导 / 线性凑微分 / 定常数C）',
    color: '#7C3AED',
    badgeBg: 'bg-violet-50 dark:bg-violet-950/60',
    badgeText: 'text-violet-700 dark:text-violet-300',
    borderAccent: 'border-violet-200 dark:border-violet-800',
    ruleIds: [14],
    questionIds: ['mcq-10', 'mcq-11', 'mcq-12', 'fill-11', 'fill-12'],
  },
]

export const RULES: RuleLesson[] = [
  {
    id: 1,
    chapter: 1,
    code: 'R01',
    title: '定义域三道安检门',
    tagline: '根号非负、对数正数、分母不为零，一个门都不能漏！',
    plainAnalogy:
      '把 x 想象成进机场的旅客，必须连续通过三道安检门：偶次根号门（里面 ≥ 0）、对数门（真数 > 0）、分母门（分母 ≠ 0）。最后能同时活下来的区间，就是定义域。',
    coreFormulaTex:
      '\\sqrt{A} \\Rightarrow A \\ge 0,\\quad \\ln B \\Rightarrow B > 0,\\quad \\frac{1}{C} \\Rightarrow C \\ne 0',
    keyPoints: [
      '偶次根号里面可以等于 0，所以带“中括号 [ 或 ]”',
      '对数 ln(...) 里面必须严格大于 0，所以带“小括号 ( 或 )”',
      'ln(1) = 0！当 ln(x+1) 在分母上时，x+1 ≠ 1，也就是必须抠掉 x = 0 这个单点',
    ],
    foolproofSteps: [
      '把题目拆成 3 个独立不等式写在草稿纸左边',
      '画一条数轴，分别标出每个不等式的范围并取公共重叠部分',
      '最后专门检查一次“分母 = 0”有没有把某个孤立点抠干净，写成区间并集',
    ],
    examinerTrap:
      '90% 的错题都死在忘了 ln(1) = 0！算完 (-1, 3] 就直接交卷，漏抠 x = 0，直接 0 分。',
    labId: 'domain-gates',
    relatedQuestions: ['fill-1'],
    microCheck: {
      promptText: '函数 ',
      promptTex: 'f(x) = \\frac{\\sqrt{4 - x}}{\\ln(x + 2)}',
      options: [
        { label: 'A', tex: '(-2, 4]' },
        { label: 'B', tex: '(-2, -1) \\cup (-1, 4]' },
        { label: 'C', tex: '[-2, -1) \\cup (-1, 4]' },
        { label: 'D', tex: '(-2, 0) \\cup (0, 4]' },
      ],
      correctIndex: 1,
      explanation: '三道门：4-x≥0 得 x≤4；x+2>0 得 x>-2；ln(x+2)≠0 即 x+2≠1 得 x≠-1。合并就是 (-2,-1)∪(-1,4]。',
    },
  },
  {
    id: 2,
    chapter: 1,
    code: 'R02',
    title: '等价无穷小「换脸术」',
    tagline: '当括号里的东西 → 0 时，把丑函数瞬间换成简单的多项式！',
    plainAnalogy:
      '在显微镜下把 x=0 附近放大 1000 倍，弯弯曲曲的 sin(u)、ln(1+u)、e^u-1 全都贴在直线 u 上，而 1-cos(u) 贴在抛物线 ½u² 上。只要在乘除法里，直接“换脸”就行！',
    coreFormulaTex:
      'u \\to 0:\\quad \\sin u \\sim u,\\quad \\ln(1+u) \\sim u,\\quad e^u - 1 \\sim u,\\quad 1 - \\cos u \\sim \\frac{1}{2}u^2',
    keyPoints: [
      '口诀里的 u 可以是 2x、ax、bx，只要整体趋近于 0 就能套用',
      '1 - cos(2x) 里的 u 是 2x，平方后是 (2x)² = 4x²，再乘 1/2 得 2x²！',
      '乘除法可以放心替换，加减法不要乱换（这份卷子全是纯乘除，直接秒杀）',
    ],
    foolproofSteps: [
      '先确认趋近方向是不是让括号里的整体 u → 0',
      '对照 4 张“换脸卡片”，把 sin/ln/e/1-cos 直接换成 u 或 ½u²',
      '把 x 约掉，剩下的常数比值就是答案',
    ],
    examinerTrap:
      '算 1 - cos(2x) 时，有人把 2 忘掉平方写成 1/2·2x² = x²，或者忘了乘 1/2 写成 4x²！记住：先整体平方 (2x)²=4x²，再折半得 2x²。',
    labId: 'equiv-microscope',
    relatedQuestions: ['mcq-1', 'fill-2', 'fill-3'],
    microCheck: {
      promptText: '当 x → 0 时，与 1 - cos(3x) 等价的无穷小是：',
      promptTex: '1 - \\cos 3x \\sim \\;?',
      options: [
        { label: 'A', tex: '3x^2' },
        { label: 'B', tex: '\\frac{3}{2}x^2' },
        { label: 'C', tex: '\\frac{9}{2}x^2' },
        { label: 'D', tex: '9x^2' },
      ],
      correctIndex: 2,
      explanation: '把 u = 3x 代入 ½u²，得 ½·(3x)² = ½·9x² = 9/2 x²。',
    },
  },
  {
    id: 3,
    chapter: 1,
    code: 'R03',
    title: '抓大头（无穷比无穷秒杀法）',
    tagline: 'n → ∞ 时，只看最高次项老大，小弟全当空气！',
    plainAnalogy:
      '马云身家几百亿（n²项），兜里多一块钱（n项）或少三毛钱（常数项）对总资产有影响吗？完全没有！n 越大，低次项越像灰尘，直接划掉，只比最高次项的系数。',
    coreFormulaTex:
      '\\lim_{n\\to\\infty}\\frac{a_k n^k + \\cdots + a_0}{b_k n^k + \\cdots + b_0} = \\frac{a_k}{b_k}',
    keyPoints: [
      '分子最高次 = 分母最高次 → 答案 = 最高次项系数之比（别漏掉负号！）',
      '分子最高次 < 分母最高次 → 分母太大，答案 = 0',
      '分子最高次 > 分母最高次 → 分子爆表，答案 = ∞',
    ],
    foolproofSteps: [
      '圈出分子的最高次项（连同它前面的正负号一起圈！）',
      '圈出分母的最高次项（注意出题人常故意把最高次项写在后面）',
      '同次直接拿系数相除，3 秒出答案',
    ],
    examinerTrap:
      '出题人专门把 2n - 5n² 倒着写，让你扫一眼误拿 2/3，或者看漏 -5 前面的负号选成 +5/2！',
    labId: 'dominant-scale',
    relatedQuestions: ['mcq-3'],
    microCheck: {
      promptText: '计算极限：',
      promptTex: '\\lim_{n\\to\\infty}\\frac{4 - 6n^2}{3n^2 + 5n}',
      options: [
        { label: 'A', tex: '2' },
        { label: 'B', tex: '-2' },
        { label: 'C', tex: '\\frac{4}{3}' },
        { label: 'D', tex: '0' },
      ],
      correctIndex: 1,
      explanation: '分子最高次项是 -6n²，分母最高次项是 3n²，系数比 -6/3 = -2。',
    },
  },
  {
    id: 4,
    chapter: 1,
    code: 'R04',
    title: '有界 ÷ 无穷大 = 0',
    tagline: '分子被锁死在有限天花板里，分母无限长大，结果必归零！',
    plainAnalogy:
      '你手里最多只有 3.57 块钱（2 + arctan x 永远冲不破 2 + π/2），却要平均分给全宇宙无限多的人（√x → +∞），每个人分到多少钱？肯定是 0 元！',
    coreFormulaTex:
      '\\left|\\arctan x\\right| < \\frac{\\pi}{2},\\quad \\lim_{x\\to+\\infty}\\frac{\\text{有界函数}}{\\to\\infty} = 0',
    keyPoints: [
      '三大常见“被关在笼子里的有界函数”：sin x ∈ [-1,1]，cos x ∈ [-1,1]，arctan x ∈ (-π/2, π/2)',
      'x → +∞ 时，arctan x 乖乖趋近于常数 π/2 ≈ 1.57，完全不会爆炸',
      '常数（或有界值）除以趋近无穷大的 √x、x、e^x，极限一律是 0',
    ],
    foolproofSteps: [
      '看到 arctan x、sin x、cos x 时，立刻反应“它有上下天花板”',
      '看分母：当 x → +∞ 时 √x → +∞',
      '有界 ÷ ∞ = 0，直接写 0，不需要洛必达',
    ],
    examinerTrap:
      '很多人一看 arctan x 就慌了，以为它也趋近无穷大去乱求导，其实它连 1.6 都超不过！',
    labId: 'bounded-crusher',
    relatedQuestions: ['fill-4'],
    microCheck: {
      promptText: '计算极限：',
      promptTex: '\\lim_{x\\to+\\infty}\\frac{5 + \\sin x}{x}',
      options: [
        { label: 'A', tex: '1' },
        { label: 'B', tex: '5' },
        { label: 'C', tex: '0' },
        { label: 'D', tex: '\\infty' },
      ],
      correctIndex: 2,
      explanation: '分子 5+sin x 永远被困在 [4, 6] 之间，分母 x → +∞，有界除以无穷大 = 0。',
    },
  },
  {
    id: 5,
    chapter: 1,
    code: 'R05',
    title: '两类高频间断点：补洞 vs 火箭',
    tagline: '约分能消掉 → 可去（补个洞就行）；极限冲上天 → 无穷（火箭发射）！',
    plainAnalogy:
      '道路在某个点断了分两种：一种只是路上掉了一颗小石子（可去间断点），左右走过去高度一样，填一颗石子就修好了；另一种是万丈悬崖/火箭冲天（无穷间断点），根本补不上。',
    coreFormulaTex:
      '\\lim_{x\\to x_0} f(x) = A\\text{（有限数）}\\Rightarrow \\text{可去间断点};\\quad \\lim_{x\\to x_0} f(x) = \\infty \\Rightarrow \\text{无穷间断点}',
    keyPoints: [
      '先找“让分母 = 0 的嫌疑点”（定义域里被踢出去的点）',
      '对嫌疑点算极限：如果能因式分解把 0/0 约掉，算出具体数字 → 可去间断点',
      '如果约完还剩 常数/0 → 极限为 ∞ → 无穷间断点（属于第二类间断点）',
    ],
    foolproofSteps: [
      '令分母 = 0，找出所有嫌疑点 x₀',
      '算 lim(x→x₀) f(x)：多项式先因式分解约分，含 sin(u) 先等价替换成 u',
      '极限是具体有限数 → 可去；极限是 ∞ → 无穷间断点',
    ],
    examinerTrap:
      '在 (x²+x)/(x²-1) 里，分母为 0 有 x=1 和 x=-1 两个点。只有能约掉的 x=-1 是可去间断点，x=1 约不掉是无穷间断点，别选反！',
    labId: 'discontinuity-lab',
    relatedQuestions: ['mcq-2', 'fill-5'],
    microCheck: {
      promptText: '函数在 x = 2 处的间断点类型是：',
      promptTex: 'f(x) = \\frac{x^2 - 4}{x - 2}',
      options: [
        { label: 'A', tex: '\\text{可去间断点}' },
        { label: 'B', tex: '\\text{跳跃间断点}' },
        { label: 'C', tex: '\\text{无穷间断点}' },
        { label: 'D', tex: '\\text{连续点}' },
      ],
      correctIndex: 0,
      explanation: 'x=2 处无定义，但 (x-2)(x+2)/(x-2) 约分后极限为 4（有限数），所以是可去间断点。',
    },
  },
  {
    id: 6,
    chapter: 2,
    code: 'R06',
    title: '左右导数 & 可导 ⇔ 可微',
    tagline: '左右斜率必须严丝合缝相等才可导；一元函数里可导和可微是连体婴！',
    plainAnalogy:
      '过山车轨道在接口处不能出现“尖角”：左边斜率 -1（下坡）、右边斜率 +2（陡上坡），车开到这儿会直接撞折！所以不可导；而一元函数里“可导”和“可微”绑在一起，要么全行，要么全不行。',
    coreFormulaTex:
      'f\'(x_0)\\text{存在} \\iff f\'_-(x_0) = f\'_+(x_0) \\iff f(x)\\text{在}x_0\\text{可微}',
    keyPoints: [
      '连续 ≠ 可导！哪怕曲线连在一起（没断），只要有尖角（左右导数不等）就不可导',
      '一元函数铁律：可导 ⇔ 可微，不存在“可导但不可微”或“不可导但可微”',
      '所以选择题只要看到“可导但不可微 / 不可导但可微”，在一元微积分里直接先排雷！',
    ],
    foolproofSteps: [
      '比较左导数 f\'₋(x₀) 与右导数 f\'₊(x₀) 是否相等',
      '相等 → 可导且可微；不相等 → 不可导且不可微',
      '别被题干里的“已知连续”忽悠，连续只保证没断，不保证没尖角',
    ],
    examinerTrap:
      '看到“在 x=0 处连续”就误以为至少能占个“可微”，其实是经典文字陷阱。',
    labId: 'lr-derivative',
    relatedQuestions: ['mcq-5'],
    microCheck: {
      promptText: '若 f(x) 在 x=1 处左导数为 3，右导数为 3，则在该处：',
      promptTex: 'f\'_-(1) = f\'_+(1) = 3',
      options: [
        { label: 'A', tex: '\\text{可导且可微}' },
        { label: 'B', tex: '\\text{可导但不可微}' },
        { label: 'C', tex: '\\text{不可导但可微}' },
        { label: 'D', tex: '\\text{不可导且不可微}' },
      ],
      correctIndex: 0,
      explanation: '左导数 = 右导数 = 3，故可导；一元函数可导必可微，选 A。',
    },
  },
  {
    id: 7,
    chapter: 2,
    code: 'R07',
    title: '基本求导 + 链式剥洋葱',
    tagline: '套娃函数从外往里一层层剥，每剥一层导数乘在后面！',
    plainAnalogy:
      '求 ln(1+x²) 的导数就像剥洋葱：最外层是 ln(●)，剥掉变成 1/●；里面还有一层 ● = 1+x²，必须再剥一次乘上它的导数 2x。只剥外层忘了乘内层，就是最惨的半成品！',
    coreFormulaTex:
      '[f(g(x))]\' = f\'(g(x)) \\cdot g\'(x),\\qquad (uv)\' = u\'v + uv\'',
    keyPoints: [
      '6 个保命基本公式：(xⁿ)\'=nxⁿ⁻¹，(eˣ)\'=eˣ，(ln x)\'=1/x，(sin x)\'=cos x，(cos x)\'=-sin x，(arctan x)\'=1/(1+x²)',
      '乘积求导口诀：“前导后不导 + 前不导后导”，如 (x·ln x)\' = 1·ln x + x·(1/x) = ln x + 1',
      '复合函数每往里进一层，就多乘一个内层导数',
    ],
    foolproofSteps: [
      '先认清结构：是“两个相乘”还是“套娃复合”',
      '套娃函数：把里面当成大黑盒 ● 先求外层导数',
      '再把 ● 拿出来求导乘在末尾，整理化简',
    ],
    examinerTrap:
      '漏乘内层导数！比如把 (e⁻²ˣ)\' 错写成 e⁻²ˣ（漏乘 -2），或把 [ln(1+x²)]\' 错写成 1/(1+x²)（漏乘 2x）。',
    labId: 'chain-onion',
    relatedQuestions: ['mcq-4', 'mcq-12', 'fill-6', 'fill-8'],
    microCheck: {
      promptText: '求复合函数导数：',
      promptTex: '[\\ln(1 + 3x^2)]\' = \\;?',
      options: [
        { label: 'A', tex: '\\frac{1}{1+3x^2}' },
        { label: 'B', tex: '\\frac{3x}{1+3x^2}' },
        { label: 'C', tex: '\\frac{6x}{1+3x^2}' },
        { label: 'D', tex: '\\frac{6}{1+3x^2}' },
      ],
      correctIndex: 2,
      explanation: '外层 ln(●) 导数为 1/(1+3x²)，内层 (1+3x²)\' = 6x，相乘得 6x/(1+3x²)。',
    },
  },
  {
    id: 8,
    chapter: 2,
    code: 'R08',
    title: '微分 dy：求完导数必须挂尾巴 dx',
    tagline: 'dy 和 y\' 就差一个小尾巴 dx，忘写直接变零分！',
    plainAnalogy:
      '导数 y\' 是你的“时速”（公里/小时），微分 dy 是你在极短时间 dx 内开出的“距离”。距离 = 速度 × 时间，也就是 dy = y\'·dx。只写速度不乘时间，答非所问！',
    coreFormulaTex:
      '\\mathrm{d}y = y\'\\,\\mathrm{d}x',
    keyPoints: [
      '求微分没有任何新运算：先老老实实算出导数 y\'',
      '在算出的导数表达式后面稳稳补上 dx（如果 y\' 是加减多项式记得加括号！）',
      '看到题干问“则 dy = ____”，立刻在心里拉响警报：末尾要有 dx！',
    ],
    foolproofSteps: [
      '第一步：按正常规则算出 y\'',
      '第二步：若 y\' 包含加减号，给它套上圆括号',
      '第三步：在最右边贴上 dx，复查一遍再交卷',
    ],
    examinerTrap:
      '填空第 6 题问 dy，无数人算出 2x/(1+x²) 就美滋滋填上去，漏了 dx 直接整题扣光。',
    labId: 'diff-magnifier',
    relatedQuestions: ['fill-6'],
    microCheck: {
      promptText: '设 y = sin(2x)，则微分 dy = ：',
      promptTex: 'y = \\sin(2x) \\implies \\mathrm{d}y = \\;?',
      options: [
        { label: 'A', tex: '2\\cos(2x)' },
        { label: 'B', tex: '\\cos(2x)\\,\\mathrm{d}x' },
        { label: 'C', tex: '2\\cos(2x)\\,\\mathrm{d}x' },
        { label: 'D', tex: '-2\\cos(2x)\\,\\mathrm{d}x' },
      ],
      correctIndex: 2,
      explanation: '先求导 y\' = 2cos(2x)，再补上尾巴 dx，得 2cos(2x)dx。',
    },
  },
  {
    id: 9,
    chapter: 2,
    code: 'R09',
    title: '参数方程求导：上 y 下 x，各自对 t 求导',
    tagline: '把 dt 当中间人约掉：y 对 t 求导放分子，x 对 t 求导放分母！',
    plainAnalogy:
      't 是秒表时间，x(t) 是无人机横向速度，y(t) 是爬升速度。航线的坡度 dy/dx，就是“竖着爬得有多快”除以“横着飞得有多快”——永远是 y\'(t) 在上，x\'(t) 在下！',
    coreFormulaTex:
      '\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{\\mathrm{d}y/\\mathrm{d}t}{\\mathrm{d}x/\\mathrm{d}t} = \\frac{y\'(t)}{x\'(t)}',
    keyPoints: [
      '不要费劲去消掉 t 把 y 写成 x 的函数，直接各自对 t 求导快十倍',
      '分子永远是 y\'(t)，分母永远是 x\'(t)，别按题干书写顺序把 x 放上面！',
      '最后把题干给的 t = t₀ 代入化简成最简分数',
    ],
    foolproofSteps: [
      '算出 y\'(t)（放到分数线上方）',
      '算出 x\'(t)（放到分数线下方）',
      '把题目指定的 t 值代进去算出最终数字',
    ],
    examinerTrap:
      '题目往往先写 x = ... 再写 y = ...，手快的人顺手把 x\'(t) 写成分子，结果直接倒数翻车！',
    labId: 'parametric-motion',
    relatedQuestions: ['fill-7'],
    microCheck: {
      promptText: '设 x = 3t, y = t² + 2t，则 t = 1 时的 dy/dx = ：',
      promptTex: 'x = 3t,\\; y = t^2 + 2t,\\; \\left.\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{t=1}',
      options: [
        { label: 'A', tex: '\\frac{3}{4}' },
        { label: 'B', tex: '\\frac{4}{3}' },
        { label: 'C', tex: '4' },
        { label: 'D', tex: '1' },
      ],
      correctIndex: 1,
      explanation: 'y\'(t)=2t+2，x\'(t)=3。代入 t=1 得 (2+2)/3 = 4/3。',
    },
  },
  {
    id: 10,
    chapter: 2,
    code: 'R10',
    title: '高阶导数：找规律的印钞机',
    tagline: 'e^(kx) 每求导一次就吐出一个 k；二阶导就是耐着性子求两次导！',
    plainAnalogy:
      'e^(kx) 是一台自带印钞功能的机器：你每按一次“求导”按钮，机身 e^(kx) 原封不动，但吐钞口会吐出一个系数 k。按 n 次就吐出 kⁿ，最后把 x=0 代进去，e⁰=1 消失，只剩 kⁿ！',
    coreFormulaTex:
      '(e^{kx})^{(n)} = k^n e^{kx} \\implies \\left.(e^{kx})^{(n)}\\right|_{x=0} = k^n',
    keyPoints: [
      '求 n 阶导数：先手算 1 阶、2 阶、3 阶，一眼就能看出规律',
      '注意负号括号！(-2)ⁿ 和 -2ⁿ 完全不同，n 为偶数时 (-2)ⁿ 是正数',
      '求 f\'\'(a) 必须先求完两阶导得到函数 f\'\'(x)，最后一步再代入 x = a（千万别一阶就代入数字！）',
    ],
    foolproofSteps: [
      '一阶导：正常求导并化简（比如 (x ln x)\' = ln x + 1）',
      '二阶导/找规律：把一阶导当新函数再求导一次（(ln x + 1)\' = 1/x）',
      '最后一步才把具体的 x 值（如 0 或 2）代进去',
    ],
    examinerTrap:
      '两个致命坑：① 把 (-2)ⁿ 选成 -2n；② 求 f\'\'(2) 时，算完 f\'(x) 就把 2 代进去变成常数，再求导直接变成 0！',
    labId: 'higher-order',
    relatedQuestions: ['mcq-4', 'fill-8'],
    microCheck: {
      promptText: '设 f(x) = e^(3x)，则 f^(n)(0) 等于：',
      promptTex: 'f(x) = e^{3x} \\implies f^{(n)}(0) = \\;?',
      options: [
        { label: 'A', tex: '3n' },
        { label: 'B', tex: '3^n' },
        { label: 'C', tex: '(-3)^n' },
        { label: 'D', tex: 'n!' },
      ],
      correctIndex: 1,
      explanation: '每求导一次多乘一个 3，n 次就是 3ⁿ e^(3x)，代入 x=0 得 3ⁿ。',
    },
  },
  {
    id: 11,
    chapter: 3,
    code: 'R11',
    title: '罗尔 & 拉格朗日中值定理「体检表」',
    tagline: '拉格朗日只看两条（闭连、开导）；罗尔多一条（两端一样高）！',
    plainAnalogy:
      '开车从 A 到 B：① 路不能断（闭区间连续）；② 中途不能有急折尖角（开区间可导）→ 路上必有一刻瞬时车速等于平均车速（拉格朗日）。如果起终点海拔还一样高 → 中途必有一刻车头完全水平（罗尔）！',
    coreFormulaTex:
      '\\text{拉格朗日：}[a,b]\\text{连续}+(a,b)\\text{可导};\\quad \\text{罗尔：再加 }f(a)=f(b)',
    keyPoints: [
      '关键细节：可导只要求【开区间 (a, b)】！端点 a、b 处不可导完全不影响！',
      '因此 y = √x 在 [0, 4] 上虽然 x=0 处切线竖直不可导，但 (0, 4) 内处处可导，完全满足拉格朗日！',
      '罗尔体检排除法：有分母为0（断了）×，有绝对值尖角在区间内（不可导）×，f(a)≠f(b)（两端不等高）×',
    ],
    foolproofSteps: [
      '第一查：区间 [a, b] 内有没有定义域断档（负数开根号、分母为 0）',
      '第二查：开区间 (a, b) 内部有没有尖点（如 |x-1| 在 x=1 处），注意端点不可导不算违规！',
      '第三查（仅罗尔）：把两端点代进去算 f(a) 和 f(b) 看不看相等',
    ],
    examinerTrap:
      '选择第 7 题最大陷阱：很多人看到 √x 的导数是 1/(2√x) 在 x=0 没意义，就误以为 [0, 4] 不能用拉格朗日——记住：开区间 (0, 4) 不包含 0！',
    labId: 'mvt-validator',
    relatedQuestions: ['mcq-6', 'mcq-7'],
    microCheck: {
      promptText: '下列哪个函数在 [-1, 1] 上满足罗尔定理？',
      promptTex: '[a, b] = [-1, 1]',
      options: [
        { label: 'A', tex: '|x|' },
        { label: 'B', tex: 'x^2 - 1' },
        { label: 'C', tex: 'x^3' },
        { label: 'D', tex: '\\frac{1}{x}' },
      ],
      correctIndex: 1,
      explanation: 'A在0处不可导；C两端 f(-1)=-1≠f(1)=1；D在0处间断；只有 B 多项式光滑且 f(-1)=f(1)=0。',
    },
  },
  {
    id: 12,
    chapter: 3,
    code: 'R12',
    title: '一阶看爬坡，二阶看盛水（单调与凹凸）',
    tagline: '同济教材标准：y\' 管升降，y\'\' > 0 像碗口朝上能盛水（凹）！',
    plainAnalogy:
      '一阶导 y\' 是路标：大于 0 爬上坡（单增），小于 0 溜下坡（单减）。二阶导 y\'\' 是碗的朝向：大于 0 碗口朝上（像汉字“凹”字，能盛水），小于 0 碗倒扣过来（像伞/拱桥，“凸”起）！',
    coreFormulaTex:
      'y\' > 0 \\nearrow,\\; y\' < 0 \\searrow;\\qquad y\'\' > 0 \\text{ 凹（盛水碗 }\\cup\\text{）},\\; y\'\' < 0 \\text{ 凸（拱桥 }\\cap\\text{）}',
    keyPoints: [
      '国内大学高数（同济版）严格定义：y\'\' > 0 叫【凹】（向上凹），y\'\' < 0 叫【凸】（向上凸）',
      '记住“凹”字长相：中间低两边高，就是 ∪ 盛水碗，对应 y\'\' > 0！',
      '找单调递增区间：解不等式 y\' > 0 即可（注意 e⁻ˣ 永远 > 0，可直接消去不影响正负号！）',
    ],
    foolproofSteps: [
      '求一阶导 y\'，判正负：y\' > 0 单调上升，y\' < 0 单调下降',
      '求二阶导 y\'\'，判正负：y\'\' > 0 凹（∪），y\'\' < 0 凸（∩）',
      '求具体单调区间时，因式分解 y\' 并忽略恒正因子（如 e⁻ˣ），解一次不等式',
    ],
    examinerTrap:
      '千万别和英文教材“concave down”搞混！国内高数期末卷 100% 用同济标准：y\'\' > 0 = 凹，y\'\' < 0 = 凸。',
    labId: 'coaster-bowl',
    relatedQuestions: ['mcq-8', 'fill-9'],
    microCheck: {
      promptText: '曲线 y = eˣ 在实数轴上的性态是：',
      promptTex: 'y = e^x \\implies y\' = e^x > 0,\\; y\'\' = e^x > 0',
      options: [
        { label: 'A', tex: '\\text{单调下降且凹}' },
        { label: 'B', tex: '\\text{单调上升且凹}' },
        { label: 'C', tex: '\\text{单调下降且凸}' },
        { label: 'D', tex: '\\text{单调上升且凸}' },
      ],
      correctIndex: 1,
      explanation: 'y\' = eˣ > 0 单调上升，y\'\' = eˣ > 0 凹（盛水碗），选 B。',
    },
  },
  {
    id: 13,
    chapter: 3,
    code: 'R13',
    title: '驻点 vs 极值点（别把尖谷当平地！）',
    tagline: '驻点必须“平”（f\'=0）；极值点只要“比邻居高或低”，尖角也算数！',
    plainAnalogy:
      '山谷分两种：一种是圆润的草坪谷底（x + 9/x 在 x=3 处），既是平地（驻点）又是谷底（极值点）；另一种是尖锐的 V 字峡谷（|x+2| 在 x=-2 处），根本没有平地（不可导，不是驻点），但它货真价实是最低点（极值点）！',
    coreFormulaTex:
      '\\text{驻点：}f\'(x_0)=0\\text{（必须可导）};\\qquad \\text{极值点：}f\'(x_0)=0\\text{ 或 不可导点，且左右单调变号}',
    keyPoints: [
      '驻点只看一个硬条件：f\'(x₀) = 0。不可导的点（如 |x+2| 在 x=-2）绝不是驻点！',
      '反过来，驻点也不一定是极值点（比如 y=x³ 在 x=0 是平坡但一直往上走，不是极值点）',
      '光滑函数求极值三步：令 f\'(x)=0 解出驻点 → 看左右 f\' 变号（左负右正 = 极小值，左正右负 = 极大值）',
    ],
    foolproofSteps: [
      '概念辨析题：先看该点能不能求导，有绝对值尖角立刻排除“驻点”',
      '再看该点是不是比左右两边都小（或都大），是就一定是“极值点”',
      '计算题（如 x + 9/x）：求导令 f\'(x)=0，按定义域 x>0 舍去负根，检验左负右正确认极小值',
    ],
    examinerTrap:
      '选择第 9 题把 |x+2| 的尖点错选成“二者都是”——记住：驻点要求导数存在且等于 0，尖点连导数都没有！',
    labId: 'extremum-anatomy',
    relatedQuestions: ['mcq-9', 'fill-10'],
    microCheck: {
      promptText: '函数 f(x) = x + 16/x (x > 0) 的极小值点为：',
      promptTex: 'f(x) = x + \\frac{16}{x}\\;(x>0)',
      options: [
        { label: 'A', tex: 'x = 2' },
        { label: 'B', tex: 'x = 4' },
        { label: 'C', tex: 'x = 8' },
        { label: 'D', tex: 'x = 16' },
      ],
      correctIndex: 1,
      explanation: 'f\'(x) = 1 - 16/x² = 0，因 x > 0 解得 x = 4；左侧 f\'<0 右侧 f\'>0，为极小值点。',
    },
  },
  {
    id: 14,
    chapter: 4,
    code: 'R14',
    title: '不定积分全套：倒放求导 + 线性变速 + 定常数 C',
    tagline: '积分就是求导的倒放！遇到 f(ax+b) 乘 1/a，算完必写 +C，给初值就把 C 算出来！',
    plainAnalogy:
      '求导是“按快进键”，积分是“按倒放键”。因为任意常数求导都会蒸发成 0，所以倒放回去会冒出一整族上下平行的曲线（+C 电梯）；如果题目给了坐标点 F(1)=3，就把电梯精准停在 (1,3) 这层楼！',
    coreFormulaTex:
      '\\int f(ax+b)\\,\\mathrm{d}x = \\frac{1}{a}F(ax+b) + C,\\qquad \\left(\\int g(x)\\,\\mathrm{d}x\\right)\' = g(x)',
    keyPoints: [
      '4 个保命基本积分：∫xⁿdx = xⁿ⁺¹/(n+1)+C，∫eˣdx = eˣ+C，∫cos x dx = sin x + C，∫1/(1+x²)dx = arctan x + C',
      '线性凑微分速算公式：看到 f(ax+b)，直接前面乘个 1/a！（如 ∫f(2x-1)dx = ½F(2x-1)+C）',
      '终极作弊技：所有选择题求“原函数 / 不定积分”，直接把 4 个选项逐个求导，谁导回题干就选谁，100% 不错！',
      '填空题求不定积分必须写 +C；若给了 F(x₀)=y₀，代入解出具体数字 C 替换掉！',
    ],
    foolproofSteps: [
      '选择题：直接对选项求导验算（尤其是 arctan(2x) 和 ½F(2x-1)）',
      '基本积分填空：逐项倒推原函数，最后必须写 +C，再默念求导验算一遍正负号',
      '初值求 F(x)：先积分写出带 +C 的通式，再把 x₀ 代入令其等于 y₀ 算出 C',
    ],
    examinerTrap:
      '四大送命点：① 填空漏写 +C；② ∫cos x dx 和 ∫sin x dx 正负号记反（记住：(sin x)\'=+cos x，所以 ∫cos x = +sin x）；③ ∫f(2x-1)dx 错乘 2 而不是 1/2；④ 忘记把 4x² 看成 (2x)²。',
    labId: 'integral-suite',
    relatedQuestions: ['mcq-10', 'mcq-11', 'mcq-12', 'fill-11', 'fill-12'],
    microCheck: {
      promptText: '已知 F\'(x) = f(x)，则 ∫ f(3x + 2) dx 等于：',
      promptTex: '\\int f(3x+2)\\,\\mathrm{d}x = \\;?',
      options: [
        { label: 'A', tex: '3F(3x+2)+C' },
        { label: 'B', tex: 'F(3x+2)+C' },
        { label: 'C', tex: '\\frac{1}{3}F(3x+2)+C' },
        { label: 'D', tex: '\\frac{1}{2}F(3x+2)+C' },
      ],
      correctIndex: 2,
      explanation: 'a = 3，前面乘 1/a 即 1/3。反向求导验证：[⅓F(3x+2)]\' = ⅓·f(3x+2)·3 = f(3x+2)，完全吻合！',
    },
  },
]
