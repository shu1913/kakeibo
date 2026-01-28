import { useState, useEffect } from 'react'
import { Transaction } from './types'
import {
  getTransactions,
  addTransaction,
  deleteTransaction
} from './utils/storage'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { Summary } from './components/Summary'
import './App.css'

type Tab = 'input' | 'list' | 'summary'

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [activeTab, setActiveTab] = useState<Tab>('input')
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  })

  useEffect(() => {
    setTransactions(getTransactions())
  }, [])

  const handleAdd = (transaction: Transaction) => {
    addTransaction(transaction)
    setTransactions(getTransactions())
  }

  const handleDelete = (id: string) => {
    if (confirm('この取引を削除しますか？')) {
      deleteTransaction(id)
      setTransactions(getTransactions())
    }
  }

  const filteredTransactions = transactions.filter((t) =>
    t.date.startsWith(selectedMonth)
  )

  return (
    <div className="app">
      <header className="app-header">
        <h1>家計簿</h1>
      </header>

      <main className="app-main">
        {activeTab === 'input' && <TransactionForm onAdd={handleAdd} />}
        {activeTab === 'list' && (
          <>
            <Summary
              transactions={transactions}
              selectedMonth={selectedMonth}
              onMonthChange={setSelectedMonth}
            />
            <TransactionList
              transactions={filteredTransactions}
              onDelete={handleDelete}
            />
          </>
        )}
        {activeTab === 'summary' && (
          <Summary
            transactions={transactions}
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
          />
        )}
      </main>

      <nav className="app-nav">
        <button
          className={`nav-btn ${activeTab === 'input' ? 'active' : ''}`}
          onClick={() => setActiveTab('input')}
        >
          <span className="nav-icon">+</span>
          <span className="nav-label">入力</span>
        </button>
        <button
          className={`nav-btn ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          <span className="nav-icon">☰</span>
          <span className="nav-label">一覧</span>
        </button>
        <button
          className={`nav-btn ${activeTab === 'summary' ? 'active' : ''}`}
          onClick={() => setActiveTab('summary')}
        >
          <span className="nav-icon">📊</span>
          <span className="nav-label">集計</span>
        </button>
      </nav>
    </div>
  )
}

export default App
