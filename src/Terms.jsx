
function Terms({ onBack }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#101010',
      color: '#f5f5f5',
      fontFamily: 'Arial, "Noto Sans JP", sans-serif',
      padding: '40px 20px',
      boxSizing: 'border-box'
    }}>
      <main style={{
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <button
          onClick={onBack}
          style={{
            background: 'none',
            border: '1px solid #555',
            color: '#ddd',
            padding: '10px 18px',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          ← 戻る
        </button>

        <h1 style={{ marginTop: '40px' }}>
          利用規約
        </h1>

        <p style={{ color: '#999' }}>
          最終更新日：2026年12月16日
        </p>

        <p style={{ lineHeight: 1.9, color: '#ccc' }}>
          この利用規約は、SubscNote（以下「本サービス」）の利用条件を定めるものです。
          利用者は、本規約に同意したうえで本サービスを利用するものとします。
        </p>

        <h2>第1条 サービス内容</h2>
        <p style={{ lineHeight: 1.9, color: '#ccc' }}>
          本サービスは、利用者が登録したサブスクリプションや定期的な支出を
          管理・確認するためのサービスです。
        </p>

        <h2>第2条 利用料金</h2>
        <p style={{ lineHeight: 1.9, color: '#ccc' }}>
          現在、本サービスは無料で提供しています。
          将来、有料機能を追加する場合は、事前に内容や料金を案内します。
        </p>

        <h2>第3条 データの管理</h2>
        <p style={{ lineHeight: 1.9, color: '#ccc' }}>
          登録されたデータは、現在、利用者のブラウザ内に保存されます。
          ブラウザのデータ削除や端末の変更などにより、
          登録情報が失われる場合があります。
        </p>

        <h2>第4条 禁止事項</h2>
        <p style={{ lineHeight: 1.9, color: '#ccc' }}>
          利用者は、以下の行為を行ってはなりません。
        </p>
        <ul style={{ lineHeight: 2, color: '#ccc' }}>
          <li>本サービスの運営を妨害する行為</li>
          <li>不正アクセスやシステムへの攻撃</li>
          <li>他の利用者や第三者に迷惑をかける行為</li>
          <li>法令や公序良俗に反する行為</li>
        </ul>

        <h2>第5条 免責事項</h2>
        <p style={{ lineHeight: 1.9, color: '#ccc' }}>
          本サービスは、支出管理を補助するものであり、
          支払いの実行や解約手続きを行うものではありません。
          登録情報の正確性や、支払い日の通知・管理については、
          利用者自身で確認してください。
        </p>

        <h2>第6条 サービスの変更・停止</h2>
        <p style={{ lineHeight: 1.9, color: '#ccc' }}>
          運営者は、必要に応じて本サービスの内容を変更、停止、
          または終了する場合があります。
        </p>

        <h2>第7条 規約の変更</h2>
        <p style={{ lineHeight: 1.9, color: '#ccc' }}>
          本規約は、必要に応じて変更することがあります。
          変更後の規約は、本ページに掲載した時点から適用されます。
        </p>

        <h2>第8条 お問い合わせ</h2>
        <p style={{ lineHeight: 1.9, color: '#ccc' }}>
          本規約に関するお問い合わせは、以下のメールアドレスまで
          お願いします。
        </p>

        <p>
          <a
            href="mailto:support.subscnote@gmail.com"
            style={{ color: '#aaa', textDecoration: 'underline' }}
          >
            support.subscnote@gmail.com
          </a>
        </p>

        <p style={{
          marginTop: '50px',
          color: '#888',
          fontSize: '13px'
        }}>
          制定日：2026年12月16日
        </p>
      </main>
    </div>
  )
}

export default Terms
