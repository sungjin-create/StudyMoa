function AppHeader({ userName, onLogout }) {
  return (
    <header className="topbar">
      <div>
        <p className="brand">📚 StudyMoa</p>
        <p className="brand-subtitle">{userName}님, 오늘도 집중해볼까요?</p>
      </div>

      <div className="topbar-actions">
        <nav>
          <a href="#features">서비스 소개</a>
        </nav>
        <button className="text-button" onClick={onLogout}>
          로그아웃
        </button>
      </div>
    </header>
  )
}

export default AppHeader
