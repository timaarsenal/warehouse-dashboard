import { Badge } from '@/components/ui/badge'
import type { StockStatus } from '@/data/products'

const LABELS: Record<StockStatus, string> = {
  ok: 'В наличии',
  low: 'Мало',
  out: 'Нет',
}

export function StockBadge({ status }: { status: StockStatus }) {
  if (status === 'out') return <Badge variant="destructive">{LABELS.out}</Badge>
  if (status === 'low') return <Badge variant="secondary">{LABELS.low}</Badge>
  return <Badge variant="outline">{LABELS.ok}</Badge>
}
