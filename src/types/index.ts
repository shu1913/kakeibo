export type TransactionType = 'income' | 'expense'

export type Category =
  | '給与'
  | '副収入'
  | 'その他収入'
  | '食費'
  | '交通費'
  | '光熱費'
  | '通信費'
  | '住居費'
  | '医療費'
  | '娯楽費'
  | '衣服費'
  | '教育費'
  | 'その他支出'

export interface Transaction {
  id: string
  date: string
  amount: number
  category: Category
  type: TransactionType
  memo: string
}

export const incomeCategories: Category[] = ['給与', '副収入', 'その他収入']
export const expenseCategories: Category[] = [
  '食費',
  '交通費',
  '光熱費',
  '通信費',
  '住居費',
  '医療費',
  '娯楽費',
  '衣服費',
  '教育費',
  'その他支出'
]
