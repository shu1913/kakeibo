import { Transaction } from '../types'

interface Props {
  transactions: Transaction[]
  selectedMonth: string
  onMonthChange: (month: string) => void
}

export function Summary({ transactions, selectedMonth, onMonthChange }: Props) {
  const filteredTransactions = transactions.filter((t) =>
    t.date.startsWith(selectedMonth)
  )

  const income = filteredTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const expense = filteredTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = income - expense

  const formatAmount = (amount: number) => {
    return amount.toLocaleString()
  }

  const formatMonth = (monthStr: string) => {
    const [year, month] = monthStr.split('-')
    return `${year}年${Number(month)}月`
  }

  const changeMonth = (delta: number) => {
    const [year, month] = selectedMonth.split('-').map(Number)
    const date = new Date(year, month - 1 + delta, 1)
    const newMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    onMonthChange(newMonth)
  }

  const goToCurrentMonth = () => {
    const now = new Date()
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
    onMonthChange(currentMonth)
  }

  const getCurrentMonth = () => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  }

  const isCurrentMonth = selectedMonth === getCurrentMonth()

  return (
    <div className="summary">
      <div className="month-selector">
        <button onClick={() => changeMonth(-1)} className="month-btn">
          ◀
        </button>
        <span className="current-month">{formatMonth(selectedMonth)}</span>
        <button onClick={() => changeMonth(1)} className="month-btn">
          ▶
        </button>
        {!isCurrentMonth && (
          <button onClick={goToCurrentMonth} className="today-btn">
            今月
          </button>
        )}
      </div>

      <div className="summary-cards">
        <div className="summary-card income">
          <span className="label">収入</span>
          <span className="value">+{formatAmount(income)}円</span>
        </div>
        <div className="summary-card expense">
          <span className="label">支出</span>
          <span className="value">-{formatAmount(expense)}円</span>
        </div>
        <div className={`summary-card balance ${balance >= 0 ? 'positive' : 'negative'}`}>
          <span className="label">残高</span>
          <span className="value">
            {balance >= 0 ? '+' : ''}
            {formatAmount(balance)}円
          </span>
        </div>
      </div>
    </div>
  )
}
