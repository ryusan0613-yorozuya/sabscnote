
function Landing({ onStart, onPrivacy, onTerms }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#101010',
      color: '#f5f5f5',
      fontFamily: 'Arial, "Noto Sans JP", sans-serif',
      padding: '40px 20px',
      boxSizing: 'border-box'
    }}>
      <header style={{
        maxWidth: '1100px',
        margin: '0 auto',
        fontSize: '26px',
        fontWeight: 'bold'
      }}>
        SubscNote
      </header>

      <main style={{
        maxWidth: '900px',
        margin: '100px auto 0',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'inline-block',
          background: '#252525',
          color: '#bdbdbd',
          padding: '8px 16px',
          borderRadius: '20px',
          fontSize: '14px'
        }}>
          無料で利用可能
        </div>

        <h1 style={{
          fontSize: 'clamp(32px, 6vw, 58px)',
          lineHeight: 1.4,
          margin: '28px 0 20px'
        }}>
          サブスクの支出を、<br />
          ひと目で管理。
        </h1>

        <p style={{
          color: '#aaa',
          fontSize: '17px',
          lineHeight: 1.9
        }}>
          毎月の支出も、次の支払い日も。<br />
          SubscNoteでまとめて管理しよう。
        </p>

        <button
          onClick={onStart}
          style={{
            marginTop: '35px',
            padding: '16px 36px',
            background: '#f5f5f5',
            color: '#111',
            border: 'none',
            borderRadius: '8px',
            fontSize: '17px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          無料で使ってみる →
        </button>

        <div style={{
          margin: '75px auto 0',
          maxWidth: '650px',
          padding: '30px',
          background: '#1b1b1b',
          border: '1px solid #333',
          borderRadius: '16px'
        }}>
          <p style={{ color: '#999', margin: 0 }}>
            月額支出（表示例）
          </p>
          <p style={{
            fontSize: '42px',
            fontWeight: 'bold',
            margin: '15px 0'
          }}>
            ¥3,000
          </p>
          <p style={{ color: '#888', margin: 0 }}>
            サブスクの支出をまとめて確認
          </p>
        </div>

        <section style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginTop: '70px',
          textAlign: 'left'
        }}>
          <div style={{
            background: '#1b1b1b',
            padding: '25px',
            borderRadius: '12px',
            border: '1px solid #333'
          }}>
            <h2 style={{ fontSize: '20px' }}>支出管理</h2>
            <p style={{ color: '#aaa', lineHeight: 1.8 }}>
              登録したサブスクの月額・年額をまとめて確認できます。
            </p>
          </div>

          <div style={{
            background: '#1b1b1b',
            padding: '25px',
            borderRadius: '12px',
            border: '1px solid #333'
          }}>
            <h2 style={{ fontSize: '20px' }}>支払いカレンダー</h2>
            <p style={{ color: '#aaa', lineHeight: 1.8 }}>
              いつ支払いがあるのか、カレンダーで確認できます。
            </p>
          </div>
        </section>
      </main>

      <footer style={{
        textAlign: 'center',
        color: '#666',
        marginTop: '80px',
        paddingBottom: '20px',
        fontSize: '13px'
      }}>
        <p>© SubscNote</p>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '24px',
          flexWrap: 'wrap',
          marginTop: '12px'
        }}>
          <button
            onClick={onPrivacy}
            style={{
              background: 'none',
              border: 'none',
              color: '#aaa',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: '13px'
            }}
          >
            プライバシーポリシー
          </button>

          <button
            onClick={onTerms}
            style={{
              background: 'none',
              border: 'none',
              color: '#aaa',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: '13px'
            }}
          >
            利用規約
          </button>

          <a
            href="mailto:support.subscnote@gmail.com"
            style={{
              color: '#aaa',
              textDecoration: 'underline',
              fontSize: '13px'
            }}
          >
            お問い合わせ
          </a>
        </div>
      </footer>
    </div>
  )
}

export default Landing
