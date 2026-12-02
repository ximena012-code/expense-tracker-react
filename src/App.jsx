import { useEffect, useMemo, useState } from 'react'

const KEY = 'expense-tracker-react-v1'
const SEED = [
  { id: '1', label: 'Salario freelance', amount: 1800000, type: 'income' },
  { id: '2', label: 'Transporte', amount: 120000, type: 'expense' },
  { id: '3', label: 'Café y snacks', amount: 45000, type: 'expense' },
]

const money = (n) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)

export default function App() {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || SEED } catch { return SEED }
  })
  const [label, setLabel] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [filter, setFilter] = useState('all')

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(items)) }, [items])

  const visible = useMemo(() => filter === 'all' ? items : items.filter(i => i.type === filter), [items, filter])
  const income = items.filter(i => i.type === 'income').reduce((a, b) => a + b.amount, 0)
  const expense = items.filter(i => i.type === 'expense').reduce((a, b) => a + b.amount, 0)
  const balance = income - expense

  function add(e) {
    e.preventDefault()
    const n = Number(amount)
    if (!label.trim() || !n || n <= 0) return
    setItems(prev => [{ id: crypto.randomUUID(), label: label.trim(), amount: n, type }, ...prev])
    setLabel(''); setAmount('')
  }

  return (
    <main className="wrap">
      <header>
        <p className="eyebrow">Frontend portfolio</p>
        <h1>Expense Tracker</h1>
        <p>Controla ingresos y gastos. Ideal para mostrar formularios, estado y UI clara.</p>
      </header>

      <section className="kpis">
        <article><span>Balance</span><strong className={balance >= 0 ? 'ok' : 'bad'}>{money(balance)}</strong></article>
        <article><span>Ingresos</span><strong className="ok">{money(income)}</strong></article>
        <article><span>Gastos</span><strong className="bad">{money(expense)}</strong></article>
      </section>

      <form className="form" onSubmit={add}>
        <input value={label} onChange={e => setLabel(e.target.value)} placeholder="Descripción" />
        <input value={amount} onChange={e => setAmount(e.target.value)} type="number" min="1" placeholder="Monto" />
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="expense">Gasto</option>
          <option value="income">Ingreso</option>
        </select>
        <button type="submit">Agregar</button>
      </form>

      <div className="filters">
        {['all', 'income', 'expense'].map(f => (
          <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>
            {f === 'all' ? 'Todos' : f === 'income' ? 'Ingresos' : 'Gastos'}
          </button>
        ))}
      </div>

      <ul className="list">
        {visible.map(i => (
          <li key={i.id}>
            <div>
              <strong>{i.label}</strong>
              <small>{i.type === 'income' ? 'Ingreso' : 'Gasto'}</small>
            </div>
            <span className={i.type === 'income' ? 'ok' : 'bad'}>
              {i.type === 'income' ? '+' : '-'}{money(i.amount)}
            </span>
            <button onClick={() => setItems(prev => prev.filter(x => x.id !== i.id))}>Eliminar</button>
          </li>
        ))}
      </ul>
    </main>
  )
}