# CLAUDE.md - AI Assistant Guide for Kakeibo

## Project Overview

**Kakeibo (家計簿)** is a Progressive Web App (PWA) for personal finance tracking, built with React and TypeScript. The app allows users to record income and expenses, view transaction history, and see monthly summaries.

- **Language**: Japanese (日本語) UI
- **Type**: Single-page PWA with offline support
- **Storage**: LocalStorage (no backend/cloud sync)
- **Target**: Mobile-first design (max-width 480px)

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 18.2 |
| Language | TypeScript 4.9 |
| Build Tool | Vite 2.9 |
| PWA | vite-plugin-pwa 0.11 |
| State | React useState (no external library) |
| Styling | Vanilla CSS with CSS custom properties |

## Quick Commands

```bash
npm run dev      # Start development server with HMR
npm run build    # TypeScript check + production build
npm run preview  # Preview production build locally
```

## Project Structure

```
kakeibo/
├── public/
│   └── icons/              # PWA icons (SVG format)
├── src/
│   ├── components/
│   │   ├── TransactionForm.tsx   # Income/expense input form
│   │   ├── TransactionList.tsx   # Transaction history display
│   │   └── Summary.tsx           # Monthly financial summary
│   ├── types/
│   │   └── index.ts              # TypeScript type definitions
│   ├── utils/
│   │   └── storage.ts            # LocalStorage utilities
│   ├── App.tsx                   # Root component, state management
│   ├── App.css                   # All styles (CSS custom properties)
│   ├── main.tsx                  # React entry point
│   └── vite-env.d.ts             # Vite type declarations
├── index.html                    # HTML shell
├── vite.config.ts                # Vite + PWA configuration
├── tsconfig.json                 # TypeScript config
└── package.json                  # Dependencies and scripts
```

## Architecture

### Data Flow

```
App.tsx (State Owner)
    ├── transactions: Transaction[]
    ├── activeTab: 'input' | 'list' | 'summary'
    └── selectedMonth: string (YYYY-MM)
         │
         ├── TransactionForm → onAddTransaction callback
         ├── TransactionList → onDeleteTransaction callback
         └── Summary → month navigation (local state)
```

### Core Types (`src/types/index.ts`)

```typescript
type Transaction = {
  id: string;           // Unique ID (timestamp + random)
  date: string;         // ISO format YYYY-MM-DD
  amount: number;       // Transaction amount
  category: Category;   // Predefined category
  type: 'income' | 'expense';
  memo: string;         // Optional note
}

// Income categories: 給与, 副収入, その他収入
// Expense categories: 食費, 交通費, 光熱費, 通信費, 住居費, 医療費, 娯楽費, 衣服費, 教育費, その他支出
```

### Storage Pattern (`src/utils/storage.ts`)

```typescript
getTransactions(): Transaction[]        // Read from localStorage
saveTransactions(transactions): void    // Write to localStorage
addTransaction(transaction): void       // Add single entry
deleteTransaction(id): void            // Remove by ID
generateId(): string                   // Create unique ID
```

**LocalStorage key**: `kakeibo_transactions`

## Code Conventions

### TypeScript

- Strict mode enabled (`tsconfig.json`)
- No unused locals/parameters allowed
- All components use explicit prop types
- Prefer named exports for types

### React Patterns

- **Functional components only** (no class components)
- **Hooks**: `useState`, `useEffect`
- **Controlled inputs**: All form fields bound to state
- **Immutable updates**: Use `filter()`, `map()`, spread operator
- **Prop callbacks**: Child-to-parent communication via callback props

### Styling Conventions

CSS custom properties are defined in `App.css`:

```css
--primary-color: #4a90d9   /* Blue - brand/active */
--income-color: #4caf50    /* Green - income amounts */
--expense-color: #f44336   /* Red - expense amounts */
--bg-color: #f5f5f5        /* Light gray background */
--card-bg: #ffffff         /* White card backgrounds */
--text-color: #333333      /* Primary text */
--text-secondary: #666666  /* Muted text */
--border-color: #e0e0e0    /* Borders */
```

### Naming Conventions

- **Components**: PascalCase (`TransactionForm.tsx`)
- **Utilities**: camelCase (`storage.ts`)
- **CSS classes**: kebab-case with component prefix (`.transaction-item`, `.summary-card`)
- **State variables**: camelCase (`selectedMonth`, `activeTab`)

## Key Implementation Details

### Date Handling

- Storage format: `YYYY-MM-DD` (ISO 8601)
- Month format: `YYYY-MM` for filtering/grouping
- Display format: `M/D` for list, `YYYY年M月` for summary header
- Use native `Date` API (no external library)

### Form Validation

- Amount must be > 0
- Date is required (defaults to today)
- Category required (defaults to first option)
- Memo is optional
- Form resets after successful submission

### Delete Confirmation

- Uses `window.confirm()` with Japanese message
- Delete button has `aria-label` for accessibility

### PWA Configuration (`vite.config.ts`)

- Base path: `/kakeibo/` (subdirectory deployment)
- Auto-update service worker registration
- Workbox caching for offline support
- Portrait orientation, standalone display mode

## Common Tasks

### Adding a New Category

1. Edit `src/types/index.ts`
2. Add to `incomeCategories` or `expenseCategories` array
3. Type system will automatically include it

### Adding a New Component

1. Create file in `src/components/`
2. Define prop interface
3. Export as named export
4. Import in `App.tsx` or parent component
5. Add styles to `App.css`

### Modifying Storage

1. Update functions in `src/utils/storage.ts`
2. Ensure backward compatibility with existing data
3. Handle migration if data structure changes

### Adding a New Tab/View

1. Update `activeTab` type in `App.tsx`
2. Add tab button in navigation section
3. Add conditional render in main content area
4. Add styles for new tab button and content

## Testing Notes

- No test framework currently configured
- Manual testing recommended via `npm run dev`
- Check PWA functionality via `npm run build && npm run preview`
- Test on mobile viewport (max 480px width)

## Build & Deployment

- Build output: `dist/` directory
- TypeScript errors block build
- Service worker generated automatically
- Icons bundled from `public/icons/`

## Important Constraints

1. **Mobile-first**: All UI must work at 480px width
2. **Japanese UI**: All user-facing text in Japanese
3. **No backend**: Data persists only in browser LocalStorage
4. **Offline support**: App must function without network
5. **Simple state**: Avoid adding external state management libraries

## File-by-File Reference

| File | Purpose | Lines |
|------|---------|-------|
| `App.tsx` | Root component, state management, tab routing | ~100 |
| `TransactionForm.tsx` | Income/expense input form | ~127 |
| `TransactionList.tsx` | Transaction list with delete | ~56 |
| `Summary.tsx` | Monthly summary with navigation | ~90 |
| `types/index.ts` | TypeScript type definitions | ~20 |
| `utils/storage.ts` | LocalStorage CRUD operations | ~30 |
| `App.css` | All application styles | ~400 |

## Potential Improvements (Not Implemented)

- Export/import data functionality
- Recurring transactions
- Budget goals and alerts
- Charts/data visualization
- Category-based filtering
- Search functionality
- Multi-currency support
- Cloud sync/backup
