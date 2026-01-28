import { useState } from 'react'
import {
  Transaction,
  TransactionType,
  Category,
  incomeCategories,
  expenseCategories
} from '../types'
import { generateId } from '../utils/storage'

interface Props {
  onAdd: (transaction: Transaction) => void
}

export function TransactionForm({ onAdd }: Props) {
  const today = new Date().toISOString().split('T')[0]
  const [type, setType] = useState<TransactionType>('expense')
  const [date, setDate] = useState(today)
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState<Category>('食費')
  const [memo, setMemo] = useState('')

  const categories = type === 'income' ? incomeCategories : expenseCategories

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType)
    setCategory(newType === 'income' ? '給与' : '食費')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || Number(amount) <= 0) return

    const transaction: Transaction = {
      id: generateId(),
      date,
      amount: Number(amount),
      category,
      type,
      memo
    }

    onAdd(transaction)
    setAmount('')
    setMemo('')
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="type-toggle">
        <button
          type="button"
          className={`type-btn ${type === 'expense' ? 'active expense' : ''}`}
          onClick={() => handleTypeChange('expense')}
        >
          支出
        </button>
        <button
          type="button"
          className={`type-btn ${type === 'income' ? 'active income' : ''}`}
          onClick={() => handleTypeChange('income')}
        >
          収入
        </button>
      </div>

      <div className="form-row">
        <label>
          日付
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </label>
      </div>

      <div className="form-row">
        <label>
          金額
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            min="1"
            required
          />
        </label>
      </div>

      <div className="form-row">
        <label>
          カテゴリ
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="form-row">
        <label>
          メモ
          <input
            type="text"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="メモ（任意）"
          />
        </label>
      </div>

      <button type="submit" className="submit-btn">
        登録
      </button>
    </form>
  )
}
