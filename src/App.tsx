import { RULES } from './data/rules'
import { QUESTIONS } from './data/questions'
import { RichMath } from './components/MathTex'

export default function App() {
  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight">高数Ⅰ 极速图解通关舱</h1>
      <p className="mt-2 text-slate-600">
        v02 数据底座校验：已加载 {RULES.length} 条傻瓜规则、{QUESTIONS.length} 道原题。
      </p>
      <div className="mt-6 grid gap-3">
        {RULES.slice(0, 3).map((r) => (
          <div key={r.id} className="rounded-xl border border-stone-200 bg-white p-4">
            <div className="font-semibold">{r.index}. {r.title}</div>
            <div className="mt-1 text-sm text-slate-600">
              <RichMath text={r.mantra} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
