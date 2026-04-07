function HeroSection({ onMoveToReservation }) {
  return (
    <section className="hero-section">
      <div className="hero-text">
        <p className="badge">React 첫 홈 화면</p>
        <h1>조용한 자리를 빠르게 예약해보세요.</h1>
        <p className="description">
          처음 만드는 독서실 예약 서비스의 시작 화면입니다. 사용자가 바로 예약을
          시작할 수 있도록 핵심 버튼을 가장 먼저 보여줍니다.
        </p>

        <div className="button-group">
          <button className="primary-button" onClick={onMoveToReservation}>
            독서실 예약하기
          </button>
          <a className="secondary-button" href="#features">
            화면 둘러보기
          </a>
        </div>
      </div>

      <div className="hero-card">
        <p className="card-label">오늘의 추천</p>
        <h2>집중석 A-12</h2>
        <p>조용한 구역 · 콘센트 제공 · 2시간 이용 가능</p>
        <span>지금 예약 가능</span>
      </div>
    </section>
  )
}

export default HeroSection
