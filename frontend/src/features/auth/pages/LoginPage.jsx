import LoginForm from '../components/LoginForm'

function LoginPage({ form, error, onChange, onSubmit }) {
  return (
    <div className="login-page">
      <section className="login-panel intro-panel">
        <p className="brand">📚 StudyMoa</p>
        <p className="badge">독서실 예약 프로그램</p>
        <h1>로그인 후 편하게 좌석을 예약해보세요.</h1>
        <p className="description">
          메인 화면으로 들어가기 전에 간단한 로그인 화면을 먼저 보여주도록
          구성했습니다. 지금은 연습용이므로 아무 값이나 입력해도 됩니다.
        </p>

        <ul className="intro-list">
          <li>실시간 좌석 확인</li>
          <li>빠른 예약 진행</li>
          <li>간편한 예약 내역 확인</li>
        </ul>
      </section>

      <LoginForm
        form={form}
        error={error}
        onChange={onChange}
        onSubmit={onSubmit}
      />
    </div>
  )
}

export default LoginPage
