import { useMemo } from 'react'
import katex from 'katex'

interface MathTexProps {
  tex: string
  block?: boolean
  className?: string
}

export function MathTex({ tex, block = false, className = '' }: MathTexProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      })
    } catch {
      return tex
    }
  }, [tex, block])

  if (block) {
    return (
      <div
        className={`my-2 overflow-x-auto py-1 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    )
  }

  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

export function RichPrompt({
  parts,
  className = '',
}: {
  parts: Array<{ text?: string; tex?: string }>
  className?: string
}) {
  return (
    <span className={`leading-relaxed ${className}`}>
      {parts.map((part, idx) =>
        part.tex ? (
          <MathTex key={idx} tex={part.tex} className="mx-0.5" />
        ) : (
          <span key={idx}>{part.text}</span>
        ),
      )}
    </span>
  )
}
