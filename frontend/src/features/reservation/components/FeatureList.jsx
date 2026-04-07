const features = [
  {
    title: '원하는 좌석 선택',
    description: '빈 좌석을 한눈에 보고 원하는 자리를 쉽게 고를 수 있어요.',
  },
  {
    title: '빠른 시간 예약',
    description: '이용 시간을 선택하고 바로 예약을 진행할 수 있어요.',
  },
  {
    title: '간편한 이용 확인',
    description: '예약 내역을 확인하고 입실 준비를 빠르게 끝낼 수 있어요.',
  },
]

function FeatureList() {
  return (
    <section id="features" className="features-section">
      {features.map((feature) => (
        <article key={feature.title} className="feature-card">
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </article>
      ))}
    </section>
  )
}

export default FeatureList
