import './HonorsSection.css';

const honors = [
  { title: '营业执照', type: '资质', icon: '📜' },
  { title: 'ISO 质量管理体系', type: '认证', icon: '🏅' },
  { title: '行业优秀企业', type: '荣誉', icon: '🏆' },
  { title: '诚信经营示范单位', type: '荣誉', icon: '⭐' },
  { title: '技术创新奖', type: '荣誉', icon: '💡' },
  { title: '合作伙伴认证', type: '认证', icon: '🤝' },
];

export default function HonorsSection() {
  return (
    <section className="honors-section section" id="honors">
      <div className="container">
        <div className="section-header">
          <span className="label">荣誉资质</span>
          <h2>资质认证，实力见证</h2>
          <p>以专业实力获得行业认可，以优质服务赢得客户信赖</p>
        </div>

        <div className="honors-grid">
          {honors.map((item, i) => (
            <div key={i} className="honor-card fade-in-up">
              <div className="honor-card-inner">
                <span className="honor-icon">{item.icon}</span>
                <h4>{item.title}</h4>
                <span className="honor-type">{item.type}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="honors-bottom">
          <div className="honor-stats-bar">
            <div className="hs-item">
              <span className="hs-value">10+</span>
              <span className="hs-label">资质证书</span>
            </div>
            <div className="hs-divider"></div>
            <div className="hs-item">
              <span className="hs-value">5+</span>
              <span className="hs-label">软件著作权</span>
            </div>
            <div className="hs-divider"></div>
            <div className="hs-item">
              <span className="hs-value">3+</span>
              <span className="hs-label">行业荣誉</span>
            </div>
            <div className="hs-divider"></div>
            <div className="hs-item">
              <span className="hs-value">100%</span>
              <span className="hs-label">客户满意度</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
