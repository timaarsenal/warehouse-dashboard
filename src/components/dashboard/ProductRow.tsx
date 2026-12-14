import { Button } from '@/components/ui/button'
import { formatMoney, getStatus, type Product } from '@/data/products'
import { StockBadge } from './StockBadge'

type Props = {
  product: Product
  onChangeQty: (id: number, delta: number) => void
  onRemove: (id: number) => void
}

export function ProductRow({ product, onChangeQty, onRemove }: Props) {
  return (
    <tr className="border-b last:border-0">
      <td className="py-2 pr-4 font-medium">{product.name}</td>
      <td className="py-2 pr-4 text-muted-foreground">{product.category}</td>
      <td className="py-2 pr-4">
        <div className="flex items-center gap-2">
          <Button
            size="icon-xs"
            variant="outline"
            disabled={product.qty === 0}
            onClick={() => onChangeQty(product.id, -1)}
            aria-label="Списать 1"
          >
            −
          </Button>
          <span className="w-10 text-center tabular-nums">{product.qty}</span>
          <Button
            size="icon-xs"
            variant="outline"
            onClick={() => onChangeQty(product.id, 1)}
            aria-label="Принять 1"
          >
            +
          </Button>
        </div>
      </td>
      <td className="py-2 pr-4 tabular-nums text-muted-foreground">{product.minQty}</td>
      <td className="py-2 pr-4 tabular-nums">{formatMoney(product.price)}</td>
      <td className="py-2 pr-4">
        <StockBadge status={getStatus(product)} />
      </td>
      <td className="py-2 text-right">
        <Button size="xs" variant="ghost" onClick={() => onRemove(product.id)}>
          Удалить
        </Button>
      </td>
    </tr>
  )
}
