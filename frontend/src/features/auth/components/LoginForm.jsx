function LoginForm({ form, error, onChange, onSubmit }) {
  return (
    <form className="login-panel login-form" onSubmit={onSubmit}>
      <h2>로그인</h2>

      <label>
        이름
        <input
          name="name"
          type="text"
          placeholder="홍길동"
          value={form.name}
          onChange={onChange}
        />
      </label>

      <label>
        이메일
        <input
          name="email"
          type="email"
          placeholder="study@example.com"
          value={form.email}
          onChange={onChange}
        />
      </label>

      <label>
        비밀번호
        <input
          name="password"
          type="password"
          placeholder="비밀번호 입력"
          value={form.password}
          onChange={onChange}
        />
      </label>

      {error ? (
        <p className="form-error">{error}</p>
      ) : (
        <p className="form-hint">입력 후 로그인 버튼을 누르면 홈으로 이동합니다.</p>
      )}

      <button className="primary-button" type="submit">
        로그인하고 시작하기
      </button>
    </form>
  )
}

export default LoginForm
