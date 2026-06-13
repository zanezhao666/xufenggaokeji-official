import './BusinessSection.css';

const businesses = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="2" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="2"/>
        <rect x="18" y="2" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="2"/>
        <rect x="2" y="18" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="2"/>
        <rect x="18" y="18" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="2"/>
        <circle cx="8" cy="8" r="2" fill="currentColor"/>
        <circle cx="24" cy="8" r="2" fill="currentColor"/>
        <circle cx="8" cy="24" r="2" fill="currentColor"/>
        <path d="M22 22l6 6M25 22l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: '技术研发与服务',
    desc: '提供技术服务、技术开发、技术咨询、技术交流、技术转让、技术推广等全方位技术支持，助力企业数字化转型。',
    color: '#1A6CFF',
    image: '/images/Technology_research_and_develo_2026-06-09T12-42-35.png',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M2 10h28M2 22h28M8 10v12M16 10v12M24 10v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M6 6h20a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    title: '产品供应链',
    desc: '橡胶制品、塑料制品、化工产品、仪器仪表、电子产品销售，构建高效稳定的产品供应体系。',
    color: '#00C9A7',
    image: '/images/Supply_chain_logistics_warehou_2026-06-09T12-42-36.png',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2"/>
        <path d="M10 16c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 22c-3.3 0-6-2.7-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="3" fill="currentColor"/>
      </svg>
    ),
    title: '品牌包装与设计',
    desc: '提供专业设计服务、包装服务、广告设计制作代理发布、图文设计制作，助力品牌形象升级。',
    color: '#F59E0B',
    image: '/images/Creative_design_studio_workspa_2026-06-09T12-42-38.png',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 28c6.627 0 12-5.373 12-12S22.627 4 16 4 4 9.373 4 16s5.373 12 12 12z" stroke="currentColor" strokeWidth="2"/>
        <path d="M16 20a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" strokeWidth="2"/>
        <path d="M8.93 8.93l3.14 3.14M19.93 19.93l3.14 3.14M8.93 23.07l3.14-3.14M19.93 12.07l3.14-3.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: '健康咨询与管理',
    desc: '提供健康咨询服务（不含诊疗服务）、信息咨询服务、市场营销策划，关注大健康产业发展。',
    color: '#8B5CF6',
    image: '/images/Healthcare_consultation_scene__2026-06-09T12-43-14.png',
  },
];

export default function BusinessSection() {
  return (
    <section className="business-section section" id="business">
      <div className="container">
        <div className="section-header">
          <span className="label">核心业务</span>
          <h2>核心技术业务</h2>
          <p>以技术服务为核心，聚焦软件开发、人工智能、物联网、信息系统集成四大领域</p>
        </div>

        <div className="business-grid">
          {businesses.map((biz, i) => (
            <div key={i} className="business-card fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="business-card-img">
                <img src={biz.image} alt={biz.title} />
              </div>
              <div className="business-card-body">
              <div className="business-icon" style={{ color: biz.color, background: `${biz.color}12` }}>
                {biz.icon}
              </div>
              <h3>{biz.title}</h3>
              <p>{biz.desc}</p>
              <a href="#contact" className="business-link" style={{ color: biz.color }}>
                了解更多
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
