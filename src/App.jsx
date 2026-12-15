
import { useEffect, useState } from 'react'
import './App.css'

const initialData = [
  { id: 1, name: 'Netflix', price: 1490, cycle: 'monthly', paymentDay: 15 },
  { id: 2, name: 'Spotify', price: 980, cycle: 'monthly', paymentDay: 20 },
  { id: 3, name: 'Amazon Prime', price: 5900, cycle: 'yearly', paymentDay: 1 },
]

function App() {
  const [subscriptions, setSubscriptions] = useState(() => {
    try {
      const saved = localStorage.getItem('subscnote-data')
      const data = saved ? JSON.parse(saved) : initialData

      return data.map(item => ({
        ...item,
        paymentDay: item.paymentDay || 1,
      }))
    } catch {
      return initialData
    }
  })

  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [cycle, setCycle] = useState('monthly')
  const [paymentDay, setPaymentDay] = useState('1')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    localStorage.setItem(
      'subscnote-data',
      JSON.stringify(subscriptions)
    )
  }, [subscriptions])

  const monthlyTotal = subscriptions.reduce(
    (sum, item) => sum + (
      item.cycle === 'yearly' ? item.price / 12 : item.price
    ),
    0
  )

  const yearlyTotal = monthlyTotal * 12

  function resetForm() {
    setName('')
    setPrice('')
    setCycle('monthly')
    setPaymentDay('1')
    setShowForm(false)
    setEditingId(null)
  }

  function addSubscription(e) {
    e.preventDefault()

    if (!name.trim() || !price || Number(price) <= 0) return

    const newItem = {
      id: Date.now(),
      name: name.trim(),
      price: Number(price),
      cycle,
      paymentDay: Number(paymentDay),
    }

    setSubscriptions([...subscriptions, newItem])
    resetForm()
  }

  function startEdit(item) {
    setName(item.name)
    setPrice(String(item.price))
    setCycle(item.cycle)
    setPaymentDay(String(item.paymentDay || 1))
    setEditingId(item.id)
    setShowForm(true)
  }

  function updateSubscription(e) {
    e.preventDefault()

    if (!name.trim() || !price || Number(price) <= 0) return

    setSubscriptions(subscriptions.map(item =>
      item.id === editingId
        ? {
            ...item,
            name: name.trim(),
            price: Number(price),
            cycle,
            paymentDay: Number(paymentDay),
          }
        : item
    ))

    resetForm()
  }

  function deleteSubscription(id) {
    if (!window.confirm('このサービスを削除しますか？')) return

    setSubscriptions(subscriptions.filter(item => item.id !== id))

    if (editingId === id) resetForm()
  }

  function getPaymentDate(day) {
    const today = new Date()
    const lastDay = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0
    ).getDate()

    return Math.min(day, lastDay)
  }

  return (
    <main className="app">
      <aside className="sidebar">
        <h2>SubscNote<span>.</span></h2>
        <p className="menu-label">MENU</p>
        <div className="menu active">▦　ダッシュボード</div>
        <div className="menu">▤　サブスク一覧</div>
        <div className="menu">⚙　設定</div>
        <p className="sidebar-bottom">Your money, organized.</p>
      </aside>

      <section className="content">
        <header>
          <div>
            <p className="muted">OVERVIEW</p>
            <h1>ダッシュボード</h1>
          </div>
          <span className="user-icon">U</span>
        </header>

        <section className="summary">
          <div className="summary-card">
            <p>毎月の支出（換算）</p>
            <h2>
              ¥{Math.round(monthlyTotal).toLocaleString('ja-JP')}
            </h2>
            <span>月額換算の合計</span>
          </div>

          <div className="summary-card">
            <p>年間の支出（換算）</p>
            <h2>
              ¥{Math.round(yearlyTotal).toLocaleString('ja-JP')}
            </h2>
            <span>年間の予想支出</span>
          </div>

          <div className="summary-card">
            <p>登録サービス数</p>
            <h2>{subscriptions.length}<small> 件</small></h2>
            <span>現在登録中のサービス</span>
          </div>
        </section>

        <section className="list-section">
          <div className="list-heading">
            <div>
              <p className="muted">YOUR SERVICES</p>
              <h2>登録中のサブスク</h2>
            </div>

            <button onClick={() => {
              resetForm()
              setShowForm(true)
            }}>
              ＋ 新しく追加
            </button>
          </div>

          {showForm && (
            <form
              className="add-form"
              onSubmit={
                editingId !== null
                  ? updateSubscription
                  : addSubscription
              }
            >
              <h3>
                {editingId !== null
                  ? 'サブスクを編集'
                  : '新しいサブスクを追加'}
              </h3>

              <label>サービス名</label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="例：YouTube Premium"
                required
              />

              <label>料金（円）</label>
              <input
                type="number"
                min="1"
                value={price}
                onChange={e => setPrice(e.target.value)}
                placeholder="例：1280"
                required
              />

              <label>支払い周期</label>
              <select
                value={cycle}
                onChange={e => setCycle(e.target.value)}
              >
                <option value="monthly">月額</option>
                <option value="yearly">年額</option>
              </select>

              <label>毎月の支払日</label>
              <select
                value={paymentDay}
                onChange={e => setPaymentDay(e.target.value)}
              >
                {Array.from({ length: 31 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}日
                  </option>
                ))}
              </select>

              <button type="submit">
                {editingId !== null
                  ? '変更を保存'
                  : '登録する'}
              </button>

              <button type="button" onClick={resetForm}>
                キャンセル
              </button>
            </form>
          )}

          {subscriptions.length === 0 ? (
            <p className="empty">
              登録されたサービスはありません。
            </p>
          ) : (
            subscriptions.map(item => (
              <div className="service" key={item.id}>
                <div className="service-icon">
                  {item.name[0]}
                </div>

                <div className="service-info">
                  <strong>{item.name}</strong>
                  <span>
                    {item.cycle === 'yearly' ? '年額' : '月額'}
                    {' ・ '}
                    毎月{getPaymentDate(item.paymentDay || 1)}日払い
                    {item.paymentDay === 31 ? '（31日指定・月末扱い）' : ''}
                  </span>
                </div>

                <strong className="price">
                  ¥{item.price.toLocaleString('ja-JP')}
                </strong>

                <button
                  className="delete"
                  onClick={() => startEdit(item)}
                >
                  編集
                </button>

                <button
                  className="delete"
                  onClick={() => deleteSubscription(item.id)}
                >
                  削除
                </button>
              </div>
            ))
          )}
        </section>
      </section>
    </main>
  )
}

export default App
