
function Privacy({ onBack }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#101010',
      color: '#f5f5f5',
      padding: '40px 20px',
      fontFamily: 'Arial, "Noto Sans JP", sans-serif',
      boxSizing: 'border-box'
    }}>
      <div style={{ maxWidth: '850px', margin: '0 auto' }}>
        <button
          onClick={onBack}
          style={{
            background: 'transparent',
            color: '#aaa',
            border: '1px solid #444',
            padding: '10px 18px',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          ← 戻る
        </button>

        <h1 style={{ fontSize: '32px', marginTop: '40px' }}>
          プライバシーポリシー
        </h1>

        <p style={{ color: '#aaa', lineHeight: 1.9 }}>
          SubscNote（以下「本サービス」）は、利用者の情報を適切に取り扱うため、
          以下のとおりプライバシーポリシーを定めます。
        </p>

        <h2>1. 取得する情報</h2>
        <p>
          本サービスでは、サブスクリプションの管理に必要なサービス名、
          料金、支払い周期、支払日などの情報を利用者が入力します。
        </p>

        <h2>2. 情報の保存方法</h2>
        <p>
          入力されたサブスクリプション情報は、現在、利用者が使用している
          ブラウザのローカルストレージ（localStorage）に保存されます。
          現在の仕様では、これらの情報を本サービスの運営者が管理する
          サーバーへ送信する機能はありません。
        </p>

        <h2>3. 情報の利用目的</h2>
        <p>
          入力された情報は、月額支出・年間支出の計算、
          サブスクリプション一覧の表示、支払い予定の管理に利用します。
        </p>

        <h2>4. 第三者への提供</h2>
        <p>
          本サービスでは、利用者が入力したサブスクリプション情報を
          第三者へ販売・提供する機能はありません。
        </p>

        <h2>5. 情報の管理について</h2>
        <p>
          利用者は、ブラウザのデータ削除などによって、
          保存された情報が消える可能性があることを理解するものとします。
          重要な情報は別途記録しておくことをおすすめします。
        </p>

        <h2>6. 外部サービスについて</h2>
        <p>
          本サービスの公開・運営には、外部サービスを利用する場合があります。
          それらのサービスでは、各サービスの規約やプライバシーポリシーに
          基づいて情報が取り扱われます。
        </p>

        <h2>7. ポリシーの変更</h2>
        <p>
          本ポリシーは、必要に応じて変更することがあります。
          変更後の内容は、本サービス上に掲載した時点で適用されます。
        </p>

        <h2>8. お問い合わせ</h2>
        <p>
          本ポリシーに関するお問い合わせは、以下のメールアドレスまで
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

        <p style={{ color: '#777', marginTop: '50px' }}>
          制定日：2026年12月16日
        </p>
      </div>
    </div>
  )
}

export default Privacy
