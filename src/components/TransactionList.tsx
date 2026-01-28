import { Transaction } from '../types'

interface Props {
  transactions: Transaction[]
  onDelete: (id: string) => void
}

export function TransactionList({ transactions, onDelete }: Props) {
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return `${date.getMonth() + 1}/${date.getDate()}`
  }

  const formatAmount = (amount: number) => {
    return amount.toLocaleString()
  }

  if (transactions.length === 0) {
    return <div className="empty-list">取引がありません</div>
  }

  return (
    <div className="transaction-list">
      {sortedTransactions.map((transaction) => (
        <div key={transaction.id} className="transaction-item">
          <div className="transaction-main">
            <span className="transaction-date">
              {formatDate(transaction.date)}
            </span>
            <span className="transaction-category">{transaction.category}</span>
            <span
              className={`transaction-amount ${transaction.type === 'income' ? 'income' : 'expense'}`}
            >
              {transaction.type === 'income' ? '+' : '-'}
              {formatAmount(transaction.amount)}円
            </span>
          </div>
          {transaction.memo && (
            <div className="transaction-memo">{transaction.memo}</div>
          )}
          <button
            className="delete-btn"
            onClick={() => onDelete(transaction.id)}
            aria-label="削除"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}
