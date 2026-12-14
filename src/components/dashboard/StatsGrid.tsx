import { formatMoney, getStatus, type Product } from '@/data/products'
import { StatCard } from './StatCard'

type Props = { products: Product[] }

export function StatsGrid({ products }: Props) {
  const totalUnits = products.reduce((sum, p) => sum + p.qty, 0)
  const totalValue = products.reduce((sum, p) => sum + p.qty * p.price, 0)
  const low = products.filter((p) => getStatus(p) === 'low').length
  const out = products.filter((p) => getStatus(p) === 'out').length

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <StatCard label="Позиций на складе">{products.length}</StatCard>
      <StatCard label="Единиц товара">{totalUnits}</StatCard>
      <StatCard label="Стоимость остатков">{formatMoney(totalValue)}</StatCard>
      <StatCard label="Мало / нет в наличии">
        <span className="text-amber-600">{low}</span>
        {' / '}
        <span className="text-destructive">{out}</span>
      </StatCard>
    </div>
  )
}
