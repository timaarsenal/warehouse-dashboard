import { Input } from '@/components/ui/input'
import { CATEGORIES } from '@/data/products'
import { Field, selectClass } from './Field'

export type FiltersValue = {
  search: string
  category: string
  onlyProblems: boolean
}

type Props = {
  value: FiltersValue
  onChange: (value: FiltersValue) => void
}

// Контролируемый компонент: своего состояния нет, значение и onChange приходят от App
export function Filters({ value, onChange }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-[2fr_1fr_auto] md:items-end">
      <Field label="Поиск">
        <Input
          placeholder="Название товара"
          value={value.search}
          onChange={(e) => onChange({ ...value, search: e.target.value })}
        />
      </Field>
      <Field label="Категория">
        <select
          className={selectClass}
          value={value.category}
          onChange={(e) => onChange({ ...value, category: e.target.value })}
        >
          <option value="">Все категории</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>
      <label className="flex h-8 items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={value.onlyProblems}
          onChange={(e) => onChange({ ...value, onlyProblems: e.target.checked })}
        />
        Только «мало» и «нет»
      </label>
    </div>
  )
}
