import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  empty?: boolean
}

// Таблица-обёртка: строки (ProductRow) приходят через children
export function ProductTable({ children, empty }: Props) {
  if (empty) {
    return <p className="py-6 text-center text-sm text-muted-foreground">Ничего не найдено</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b text-muted-foreground">
          <tr>
            <th className="py-2 pr-4 font-medium">Товар</th>
            <th className="py-2 pr-4 font-medium">Категория</th>
            <th className="py-2 pr-4 font-medium">Остаток</th>
            <th className="py-2 pr-4 font-medium">Мин.</th>
            <th className="py-2 pr-4 font-medium">Цена</th>
            <th className="py-2 pr-4 font-medium">Статус</th>
            <th className="py-2" />
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}
