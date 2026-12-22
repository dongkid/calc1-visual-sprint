# 接力交接说明（HANDOFF）

## 项目定位
为《高等数学Ⅰ期末复习练习题》（12 道单选 + 12 道填空，共 24 题，严格收敛为 14 条原子规则）打造的**图文并茂、极度直观、零基础一看就懂**的交互式短期冲刺学习网页。

核心要求：
- 持续迭代至少 **20+ 个版本**，每版记录于 `ITERATION_LOG.md`（目标 → 实装 → 构建与 Playwright 验证 → 自我反思）并独立 git commit。
- 完全离线可运行（本地 KaTeX 字体，无外网 CDN 依赖）。
- 图文并茂：每条规则配有可拖动/可动画的交互式 SVG 图解实验室，拒绝干巴巴的文字堆砌。

---

## 当前已完成进度（v01 – v03）

| 版本 | 完成内容 | 状态 |
| :--- | :--- | :--- |
| **v01** | Vite + React 19 + TS + Tailwind v4 + 离线 KaTeX + Playwright (`scripts/verify.py`) 质检脚本 | 已验证提交 |
| **v02** | `src/types.ts`、`src/data/rules.ts`（14 条规则含大白话类比/口诀/3步法/坑点/随堂秒测）、`src/data/questions.ts`（全部 24 道原题含 3 级渐进提示/分步解析/防错标注）、`src/components/MathTex.tsx`、`src/utils/answerChecker.ts`（智能识别漏写 `dx`、漏写 `+C`、漏抠 `x=0`、小数/分数等价） | 已验证提交 |
| **v03** | 暖纸本美学视觉体系 + 深色模式变量、`src/components/Navbar.tsx`（8 个导航模块）、`src/store/useProgress.ts`（LocalStorage 持久化）、`src/views/DashboardView.tsx`（通关把握度环形图 + 4 大模块地图 + 7天/3天/1天三档日程） | 已验证提交 |

---

## 剩余待开发路线（建议按 v04 – v23 持续迭代）

1. **v04 – v07：14 个交互式 SVG 图解实验室**（对应 `rules.ts` 中 14 个 `labId`）
   - Ch1 (`domain-gates`, `equiv-microscope`, `dominant-scale`, `bounded-crusher`, `discontinuity-lab`)
   - Ch2 (`lr-derivative`, `chain-onion`, `diff-magnifier`, `parametric-motion`, `higher-order`)
   - Ch3 (`mvt-validator`, `coaster-bowl`, `extremum-anatomy`)
   - Ch4 (`integral-suite`)
2. **v08**：`LessonsView` — 14 节图解傻瓜课完整页面（左侧目录 + 说人话类比 + 交互实验室 + 三步法 + 考官坑点 + 随堂秒测 + 标记已掌握）。
3. **v09**：`PracticeView` — 24 道原题交互破译（按章/题型/未做筛选、3 级渐进提示、智能陷阱诊断、自动收错题、一键跳回对应规则图解课）。
4. **v10**：`src/utils/variantGenerator.ts` + `VariantsView` — 无限换数变式生成引擎（覆盖全部 14 类题型，防止背原题字母答案）。
5. **v11**：`MockExamView` — 35 分钟全真限时模考（原题模式 / 换数变式模式，交卷自动出诊断报告与薄弱项）。
6. **v12**：`DiagnosticView` — 3 分钟摸底体检（抽 8 题精准定位薄弱规则，回写看板高亮）。
7. **v13**：`FlashcardsView` — 14 张口诀翻转闪卡（会 / 模糊 / 忘了 三档自评）。
8. **v14**：`CheatsheetView` — 一页纸考前打印速查表 + 8 大必死陷阱博物馆 + 错题本清零台。
9. **v15 – v23**：持续反思与体验打磨（动画自动播放演示、数学符号大白话悬浮翻译、键盘快捷键、移动端适配巡检、Playwright 全 Tab 自动化点击 + 100+ 变式题数学正确性单测、一键启动脚本 `启动高数冲刺网页.bat`）。

---

## 常用验证命令
```powershell
npm run build
python scripts/verify.py
```
