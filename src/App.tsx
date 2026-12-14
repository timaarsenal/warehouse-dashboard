import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Section } from '@/components/layout/Section'
import { StatsGrid } from '@/components/dashboard/StatsGrid'
import { Filters, type FiltersValue } from '@/components/dashboard/Filters'
import { ProductTable } from '@/components/dashboard/ProductTable'
import { ProductRow } from '@/components/dashboard/ProductRow'
import { ProductForm } from '@/components/dashboard/ProductForm'
import { getStatus, initialProducts, type Product } from '@/data/products'

function App() {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [filters, setFilters] = useState<FiltersValue>({
    search: '',
    category: '',
    onlyProblems: false,
  })

  const visible = products.filter((p) => {
    if (filters.search && !p.name.toLowerCase().includes(filters.search.toLowerCase())) return false
    if (filters.category && p.category !== filters.category) return false
    if (filters.onlyProblems && getStatus(p) === 'ok') return false
    return true
  })

  function addProduct(product: Omit<Product, 'id'>) {
    setProducts((prev) => [...prev, { ...product, id: Date.now() }])
  }

  function changeQty(id: number, delta: number) {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, qty: Math.max(0, p.qty + delta) } : p)),
    )
  }

  function removeProduct(id: number) {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <DashboardLayout
      title="Склад магазина"
      subtitle="Остатки, приход и списание товаров"
      actions={<Badge variant="outline">Vite + React + shadcn/ui + Cloudflare</Badge>}
    >
      <StatsGrid products={products} />

      <Section title="Товары на складе" description={`Показано ${visible.length} из ${products.length}`}>
        <div className="space-y-4">
          <Filters value={filters} onChange={setFilters} />
          <ProductTable empty={visible.length === 0}>
            {visible.map((p) => (
              <ProductRow key={p.id} product={p} onChangeQty={changeQty} onRemove={removeProduct} />
            ))}
          </ProductTable>
        </div>
      </Section>

      <Section title="Приход нового товара" description="Все поля формы — контролируемые компоненты">
        <ProductForm onAdd={addProduct} />
      </Section>
    </DashboardLayout>
  )
}

export default App
