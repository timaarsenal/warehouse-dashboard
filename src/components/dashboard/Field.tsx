import type { ReactNode } from 'react'

type Props = {
  label: string
  error?: string
  children: ReactNode
}

// Подпись + поле ввода (через children) + текст ошибки
export function Field({ label, error, children }: Props) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium">{label}</span>
      {children}
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  )
}

export const selectClass =
  'h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'
