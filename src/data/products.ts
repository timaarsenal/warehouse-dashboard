export type Product = {
  id: number
  name: string
  category: string
  qty: number
  minQty: number
  price: number
}

export const CATEGORIES = ['Напитки', 'Молочные', 'Бакалея', 'Хлеб', 'Бытовая химия']

export const initialProducts: Product[] = [
  { id: 1, name: 'Вода 1.5 л', category: 'Напитки', qty: 120, minQty: 40, price: 250 },
  { id: 2, name: 'Сок яблочный 1 л', category: 'Напитки', qty: 18, minQty: 20, price: 690 },
  { id: 3, name: 'Молоко 2.5% 1 л', category: 'Молочные', qty: 45, minQty: 30, price: 520 },
  { id: 4, name: 'Кефир 1 л', category: 'Молочные', qty: 0, minQty: 15, price: 560 },
  { id: 5, name: 'Рис 1 кг', category: 'Бакалея', qty: 60, minQty: 20, price: 890 },
  { id: 6, name: 'Гречка 1 кг', category: 'Бакалея', qty: 12, minQty: 15, price: 750 },
  { id: 7, name: 'Хлеб белый', category: 'Хлеб', qty: 35, minQty: 25, price: 200 },
  { id: 8, name: 'Средство для посуды', category: 'Бытовая химия', qty: 22, minQty: 10, price: 1100 },
]

export type StockStatus = 'ok' | 'low' | 'out'

export function getStatus(p: Product): StockStatus {
  if (p.qty === 0) return 'out'
  if (p.qty < p.minQty) return 'low'
  return 'ok'
}

export const formatMoney = (value: number) =>
  new Intl.NumberFormat('ru-RU').format(value) + ' ₸'
