import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CATEGORIES, type Product } from '@/data/products'
import { Field, selectClass } from './Field'

type FormState = {
  name: string
  category: string
  qty: string
  minQty: string
  price: string
}

const EMPTY: FormState = { name: '', category: CATEGORIES[0], qty: '', minQty: '', price: '' }

type Props = {
  onAdd: (product: Omit<Product, 'id'>) => void
}

function validate(form: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {}
  if (form.name.trim().length < 2) errors.name = 'Минимум 2 символа'
  if (form.qty === '' || Number(form.qty) < 0) errors.qty = 'Число от 0'
  if (form.minQty === '' || Number(form.minQty) < 0) errors.minQty = 'Число от 0'
  if (form.price === '' || Number(form.price) <= 0) errors.price = 'Цена больше 0'
  return errors
}

// Все поля — контролируемые: значение каждого input хранится в state формы
export function ProductForm({ onAdd }: Props) {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [submitted, setSubmitted] = useState(false)

  const errors = validate(form)
  const hasErrors = Object.keys(errors).length > 0
  const show = (key: keyof FormState) => (submitted ? errors[key] : undefined)

  function update(key: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    if (hasErrors) return
    onAdd({
      name: form.name.trim(),
      category: form.category,
      qty: Number(form.qty),
      minQty: Number(form.minQty),
      price: Number(form.price),
    })
    setForm(EMPTY)
    setSubmitted(false)
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-6 md:items-start">
      <div className="md:col-span-2">
        <Field label="Название" error={show('name')}>
          <Input
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Например, Сахар 1 кг"
          />
        </Field>
      </div>
      <Field label="Категория">
        <select
          className={selectClass}
          value={form.category}
          onChange={(e) => update('category', e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Остаток, шт" error={show('qty')}>
        <Input type="number" min={0} value={form.qty} onChange={(e) => update('qty', e.target.value)} />
      </Field>
      <Field label="Минимум, шт" error={show('minQty')}>
        <Input
          type="number"
          min={0}
          value={form.minQty}
          onChange={(e) => update('minQty', e.target.value)}
        />
      </Field>
      <Field label="Цена, ₸" error={show('price')}>
        <Input
          type="number"
          min={1}
          value={form.price}
          onChange={(e) => update('price', e.target.value)}
        />
      </Field>
      <div className="md:col-span-6">
        <Button type="submit">Добавить товар</Button>
      </div>
    </form>
  )
}
