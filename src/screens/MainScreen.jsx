export default function MainScreen({ onStart }) {
  return (
    <div className="main-page">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      <section className="hero-section">
        <p className="hero-eyebrow">competitive programming · ranked mode</p>
        <h1 className="hero-title">
          <div className="line1">CODE.</div>
          <div className="line2">COMPETE.</div>
        </h1>
        <p className="hero-subtitle">
          실력이 같은 상대와 실시간으로 매칭되어 문제를 풀고,<br />
          진짜 내 실력을 증명하세요.
        </p>
        <div className="cta-area">
          <button className="btn-start-game" onClick={onStart}>
            플레이
          </button>
          <div className="online-count">
            <span className="online-dot" />
            <span>현재 <strong style={{ color: 'var(--accent-green)' }}>1,284</strong>명 접속 중</span>
          </div>
        </div>
      </section>
    </div>
  );
}
