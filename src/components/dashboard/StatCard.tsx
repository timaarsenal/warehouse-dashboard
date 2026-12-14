import type { ReactNode } from 'react'
import { Card, CardContent } from '@/components/ui/card'

type Props = {
  label: string
  children: ReactNode
}

// Плитка показателя: подпись пропсом, значение — через children
export function StatCard({ label, children }: Props) {
  return (
    <Card size="sm">
      <CardContent className="space-y-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="text-2xl font-semibold">{children}</div>
      </CardContent>
    </Card>
  )
}
