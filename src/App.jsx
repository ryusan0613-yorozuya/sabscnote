
import { useEffect, useState } from 'react'
import './App.css'
import Landing from './Landing'
import Privacy from './Privacy'
import Terms from './Terms'

const initialData = [
  { id: 1, name: 'Netflix', price: 1490, cycle: 'monthly', paymentDay: 15, paymentMonth: 1 },
  { id: 2, name: 'Spotify', price: 980, cycle: 'monthly', paymentDay: 20, paymentMonth: 1 },
  { id: 3, name: 'Amazon Prime', price: 5900, cycle: 'yearly', paymentDay: 1, paymentMonth: 1 },
]

const monthNames = [
  '1月', '2月', '3月', '4月', '5月', '6月',
  '7月', '8月', '9月', '10月', '11月', '12月'
]

function dateKey(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function App() {
  const [showApp, setShowApp] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)
  const [showTerms, setShowTerms] = useState(false)

  const [subscriptions, setSubscriptions] = useState(() => {
    try {
      const saved = localStorage.getItem('subscnote-data')
      const data = saved ? JSON.parse(saved) : initialData

      if (!Array.isArray(data)) return initialData

      return data.map(item => ({
        ...item,
        paymentDay: item.paymentDay || 1,
        paymentMonth: item.paymentMonth || 1,
      }))
    } catch {
      return initialData
    }
  })

  const [activePage, setActivePage] = useState('dashboard')
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [cycle, setCycle] = useState('monthly')
  const [paymentDay, setPaymentDay] = useState('1')
  const [paymentMonth, setPaymentMonth] = useState('1')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [calendarMonth, setCalendarMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  )
  const [selectedDate, setSelectedDate] = useState(dateKey(new Date()))

  useEffect(() => {
    localStorage.setItem('subscnote-data', JSON.stringify(subscriptions))
  }, [subscriptions])

  const monthlyTotal = subscriptions.reduce(
    (sum, item) =>
      sum + (item.cycle === 'yearly' ? item.price / 12 : item.price),
    0
  )

  const yearlyTotal = monthlyTotal * 12

  function resetForm() {
    setName('')
    setPrice('')
    setCycle('monthly')
    setPaymentDay('1')
    setPaymentMonth('1')
    setShowForm(false)
    setEditingId(null)
  }

  function navigate(page) {
    setActivePage(page)
    resetForm()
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
      paymentMonth: Number(paymentMonth),
    }

    setSubscriptions(current => [...current, newItem])
    resetForm()
  }

  function startEdit(item) {
    setName(item.name)
    setPrice(String(item.price))
    setCycle(item.cycle)
    setPaymentDay(String(item.paymentDay || 1))
    setPaymentMonth(String(item.paymentMonth || 1))
    setEditingId(item.id)
    setShowForm(true)
  }

  function updateSubscription(e) {
    e.preventDefault()

    if (!name.trim() || !price || Number(price) <= 0) return

    setSubscriptions(current =>
      current.map(item =>
        item.id === editingId
          ? {
              ...item,
              name: name.trim(),
              price: Number(price),
              cycle,
              paymentDay: Number(paymentDay),
              paymentMonth: Number(paymentMonth),
            }
          : item
      )
    )

    resetForm()
  }

  function deleteSubscription(id) {
    if (!window.confirm('このサービスを削除しますか？')) return

    setSubscriptions(current =>
      current.filter(item => item.id !== id)
    )

    if (editingId === id) resetForm()
  }

  function getPaymentDate(day, year, month) {
    const lastDay = new Date(year, month + 1, 0).getDate()
    return Math.min(Number(day) || 1, lastDay)
  }

  function getPaymentsForDate(date) {
    return subscriptions.filter(item => {
      const year = date.getFullYear()
      const month = date.getMonth() + 1
      const day = date.getDate()

      if (item.cycle === 'yearly') {
        if (Number(item.paymentMonth || 1) !== month) return false
      }

      return getPaymentDate(item.paymentDay, year, date.getMonth()) === day
    })
  }

  function changeMonth(amount) {
    setCalendarMonth(current =>
      new Date(current.getFullYear(), current.getMonth() + amount, 1)
    )
  }

  const calendarCells = (() => {
    const year = calendarMonth.getFullYear()
    const month = calendarMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const startDay = firstDay.getDay()

    return Array.from({ length: 42 }, (_, index) => {
      return new Date(year, month, index - startDay + 1)
    })
  })()

  const selectedPayments = getPaymentsForDate(
    new Date(`${selectedDate}T12:00:00`)
  )

  const selectedTotal = selectedPayments.reduce(
    (sum, item) => sum + item.price,
    0
  )

  const monthPayments = calendarCells
    .filter(date =>
      date.getFullYear() === calendarMonth.getFullYear() &&
      date.getMonth() === calendarMonth.getMonth()
    )
    .reduce((sum, date) => {
      return sum + getPaymentsForDate(date).reduce(
        (daySum, item) => daySum + item.price,
        0
      )
    }, 0)

  if (showPrivacy) {
    return <Privacy onBack={() => setShowPrivacy(false)} />
  }

  if (showTerms) {
    return <Terms onBack={() => setShowTerms(false)} />
  }

  if (!showApp) {
    return (
      <Landing
        onStart={() => setShowApp(true)}
        onPrivacy={() => setShowPrivacy(true)}
        onTerms={() => setShowTerms(true)}
      />
    )
  }

  return (
    <main className="app">
      <aside className="sidebar">
        <h2>SubscNote<span>.</span></h2>
        <p className="menu-label">MENU</p>

        <button
          className={`menu ${activePage === 'dashboard' ? 'active' : ''}`}
          onClick={() => navigate('dashboard')}
        >
          <span>▦</span> ダッシュボード
        </button>

        <button
          className={`menu ${activePage === 'subscriptions' ? 'active' : ''}`}
          onClick={() => navigate('subscriptions')}
        >
          <span>▤</span> サブスク一覧
        </button>

        <button
          className={`menu ${activePage === 'calendar' ? 'active' : ''}`}
          onClick={() => navigate('calendar')}
        >
          <span>▦</span> 支払いカレンダー
        </button>

        <p className="sidebar-bottom">Your money, organized.</p>
      </aside>

      <section className="content">
        <header>
          <div>
            <p className="muted">SUBSCNOTE</p>
            <h1>
              {activePage === 'dashboard'
                ? 'ダッシュボード'
                : activePage === 'subscriptions'
                  ? 'サブスク一覧'
                  : '支払いカレンダー'}
            </h1>
          </div>
          <span className="user-icon">U</span>
        </header>

        {activePage === 'dashboard' && (
          <>
            <section className="summary">
              <div className="summary-card">
                <p>毎月の支出（換算）</p>
                <h2>¥{Math.round(monthlyTotal).toLocaleString('ja-JP')}</h2>
                <span>月額換算の合計</span>
              </div>

              <div className="summary-card">
                <p>年間の支出（換算）</p>
                <h2>¥{Math.round(yearlyTotal).toLocaleString('ja-JP')}</h2>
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
                  <p className="muted">OVERVIEW</p>
                  <h2>登録中のサブスク</h2>
                </div>
                <button onClick={() => navigate('subscriptions')}>
                  一覧を見る
                </button>
              </div>

              {subscriptions.length === 0 ? (
                <p className="empty">登録されたサービスはありません。</p>
              ) : (
                subscriptions.map(item => (
                  <div className="service" key={item.id}>
                    <div className="service-icon">{item.name[0]}</div>
                    <div className="service-info">
                      <strong>{item.name}</strong>
                      <span>
                        {item.cycle === 'yearly' ? '年額' : '月額'}
                        {' ・ '}
                        {item.cycle === 'yearly'
                          ? `${monthNames[(item.paymentMonth || 1) - 1]}`
                          : '毎月'}
                        {getPaymentDate(item.paymentDay, new Date().getFullYear(), new Date().getMonth())}日
                      </span>
                    </div>
                    <strong className="price">
                      ¥{item.price.toLocaleString('ja-JP')}
                    </strong>
                  </div>
                ))
              )}
            </section>
          </>
        )}

        {activePage === 'subscriptions' && (
          <section className="list-section">
            <div className="list-heading">
              <div>
                <p className="muted">YOUR SERVICES</p>
                <h2>登録中のサブスク</h2>
              </div>

              {!showForm && (
                <button
                  onClick={() => {
                    resetForm()
                    setShowForm(true)
                  }}
                >
                  ＋ 新しく追加
                </button>
              )}
            </div>

            {showForm && (
              <form
                className="add-form"
                onSubmit={editingId !== null ? updateSubscription : addSubscription}
              >
                <h3>
                  {editingId !== null ? 'サブスクを編集' : '新しいサブスクを追加'}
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
                <select value={cycle} onChange={e => setCycle(e.target.value)}>
                  <option value="monthly">月額</option>
                  <option value="yearly">年額</option>
                </select>

                {cycle === 'yearly' && (
                  <>
                    <label>支払月</label>
                    <select
                      value={paymentMonth}
                      onChange={e => setPaymentMonth(e.target.value)}
                    >
                      {monthNames.map((month, index) => (
                        <option key={index + 1} value={index + 1}>
                          {month}
                        </option>
                      ))}
                    </select>
                  </>
                )}

                <label>支払日</label>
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
                  {editingId !== null ? '変更を保存' : '登録する'}
                </button>

                <button type="button" onClick={resetForm}>
                  キャンセル
                </button>
              </form>
            )}

            {subscriptions.length === 0 ? (
              <p className="empty">登録されたサービスはありません。</p>
            ) : (
              subscriptions.map(item => (
                <div className="service" key={item.id}>
                  <div className="service-icon">{item.name[0]}</div>
                  <div className="service-info">
                    <strong>{item.name}</strong>
                    <span>
                      {item.cycle === 'yearly'
                        ? `${monthNames[(item.paymentMonth || 1) - 1]}・毎年`
                        : '毎月'}
                      {item.paymentDay}日
                      {item.paymentDay === 31 ? '（月末扱い）' : ''}
                    </span>
                  </div>
                  <strong className="price">
                    ¥{item.price.toLocaleString('ja-JP')}
                  </strong>
                  <button className="delete" onClick={() => startEdit(item)}>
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
        )}

        {activePage === 'calendar' && (
          <section className="list-section calendar-section">
            <div className="calendar-top">
              <div>
                <p className="muted">PAYMENT SCHEDULE</p>
                <h2>支払いカレンダー</h2>
              </div>
              <div className="calendar-month-total">
                <span>この月の支払い予定</span>
                <strong>¥{monthPayments.toLocaleString('ja-JP')}</strong>
              </div>
            </div>

            <div className="calendar-controls">
              <button onClick={() => changeMonth(-1)}>‹</button>
              <h2>
                {calendarMonth.getFullYear()}年
                {calendarMonth.getMonth() + 1}月
              </h2>
              <button onClick={() => changeMonth(1)}>›</button>
              <button
                className="today-button"
                onClick={() => {
                  const today = new Date()
                  setCalendarMonth(new Date(today.getFullYear(), today.getMonth(), 1))
                  setSelectedDate(dateKey(today))
                }}
              >
                今日
              </button>
            </div>

            <div className="calendar-grid">
              {['日', '月', '火', '水', '木', '金', '土'].map((day, index) => (
                <div className={`calendar-weekday weekday-${index}`} key={day}>
                  {day}
                </div>
              ))}

              {calendarCells.map(date => {
                const inMonth =
                  date.getMonth() === calendarMonth.getMonth() &&
                  date.getFullYear() === calendarMonth.getFullYear()

                const key = dateKey(date)
                const payments = getPaymentsForDate(date)
                const selected = selectedDate === key

                return (
                  <button
                    type="button"
                    key={key}
                    className={`calendar-day ${!inMonth ? 'outside' : ''} ${selected ? 'selected' : ''}`}
                    onClick={() => setSelectedDate(key)}
                  >
                    <span className="calendar-date">{date.getDate()}</span>
                    <span className="calendar-events">
                      {payments.slice(0, 2).map(item => (
                        <span className="calendar-event" key={item.id}>
                          {item.name}
                        </span>
                      ))}
                      {payments.length > 2 && (
                        <span className="calendar-more">
                          +{payments.length - 2}件
                        </span>
                      )}
                    </span>
                    {payments.length > 0 && (
                      <span className="calendar-dot" />
                    )}
                  </button>
                )
              })}
            </div>

            <div className="selected-payments">
              <p className="muted">SELECTED DATE</p>
              <h3>
                {new Date(`${selectedDate}T12:00:00`).getFullYear()}年
                {new Date(`${selectedDate}T12:00:00`).getMonth() + 1}月
                {new Date(`${selectedDate}T12:00:00`).getDate()}日の支払い予定
              </h3>

              {selectedPayments.length === 0 ? (
                <p className="empty">この日の支払い予定はありません。</p>
              ) : (
                <>
                  {selectedPayments.map(item => (
                    <div className="service" key={item.id}>
                      <div className="service-icon">{item.name[0]}</div>
                      <div className="service-info">
                        <strong>{item.name}</strong>
                        <span>{item.cycle === 'yearly' ? '年額払い' : '月額払い'}</span>
                      </div>
                      <strong className="price">
                        ¥{item.price.toLocaleString('ja-JP')}
                      </strong>
                    </div>
                  ))}
                  <div className="selected-total">
                    合計 <strong>¥{selectedTotal.toLocaleString('ja-JP')}</strong>
                  </div>
                </>
              )}
            </div>
          </section>
        )}
      </section>

      <nav className="mobile-nav">
        <button
          className={`menu ${activePage === 'dashboard' ? 'active' : ''}`}
          onClick={() => navigate('dashboard')}
        >
          <span>▦</span> ダッシュボード
        </button>

        <button
          className={`menu ${activePage === 'subscriptions' ? 'active' : ''}`}
          onClick={() => navigate('subscriptions')}
        >
          <span>▤</span> サブスク一覧
        </button>

        <button
          className={`menu ${activePage === 'calendar' ? 'active' : ''}`}
          onClick={() => navigate('calendar')}
        >
          <span>▦</span> カレンダー
        </button>
      </nav>
    </main>
  )
}

export default App
