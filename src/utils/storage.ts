import { Transaction } from '../types'

const STORAGE_KEY = 'kakeibo_transactions'

export function getTransactions(): Transaction[] {
  const data = localStorage.getItem(STORAGE_KEY)
  if (!data) return []
  try {
    return JSON.parse(data)
  } catch {
    return []
  }
}

export function saveTransactions(transactions: Transaction[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
}

export function addTransaction(transaction: Transaction): void {
  const transactions = getTransactions()
  transactions.push(transaction)
  saveTransactions(transactions)
}

export function deleteTransaction(id: string): void {
  const transactions = getTransactions()
  const filtered = transactions.filter((t) => t.id !== id)
  saveTransactions(filtered)
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}
