import './PartnersSection.css';

const partners = [
  '合作伙伴 A', '合作伙伴 B', '合作伙伴 C', '合作伙伴 D',
  '合作伙伴 E', '合作伙伴 F', '合作伙伴 G', '合作伙伴 H',
];

export default function PartnersSection() {
  return (
    <section className="partners-section section">
      <div className="container">
        <div className="section-header">
          <span className="label">合作伙伴</span>
          <h2>携手共赢，信赖之选</h2>
          <p>与众多行业优秀企业建立长期战略合作关系</p>
        </div>

        <div className="partners-scroll">
          <div className="partners-track">
            {[...partners, ...partners].map((name, i) => (
              <div key={i} className="partner-item">
                <div className="partner-logo-placeholder">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect x="2" y="2" width="28" height="28" rx="6" stroke="var(--text-light)" strokeWidth="1.5" strokeOpacity="0.3"/>
                    <path d="M10 22V12l4 8 4-8v10" stroke="var(--text-light)" strokeWidth="1.5" strokeOpacity="0.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="partner-name">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
