import { useEffect, useRef, useState } from 'react';
import './AboutSection.css';

const stats = [
  { value: 9, suffix: '+', label: '年行业经验' },
  { value: 200, suffix: '+', label: '合作客户' },
  { value: 50, suffix: '+', label: '品牌伙伴' },
  { value: 4, suffix: '', label: '核心业务板块' },
];

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`about-section section${visible ? ' visible' : ''}`} id="about" ref={ref}>
      <div className="container">
        <div className="about-grid">
          <div className="about-text fade-in-up">
            <span className="label">关于旭凤</span>
            <h2>北京旭凤高科技有限公司</h2>
            <p className="about-desc">
              北京旭凤高科技有限公司成立于2026年1月，注册地位于北京大兴国际机场临空经济区，
              是一家专注于技术服务与技术创新的科技企业，法定代表人赵旭东，注册资本50万元。
              公司秉持"专业、创新、诚信、共赢"的经营理念，
              致力于为客户提供软件开发、人工智能、物联网、信息系统集成等多元化技术服务。
            </p>
            <p className="about-desc">
              公司经营范围涵盖：技术服务、技术开发、技术咨询、技术转让、技术推广；
              软件开发；计算机软硬件及辅助设备零售与批发；人工智能硬件销售；通信设备销售；
              安防设备销售；信息技术咨询服务；信息系统运行维护与集成服务；网络技术服务；
              物联网技术研发与服务；数据处理和存储支持服务；互联网销售；智能机器人销售与研发等。
            </p>
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M22 4L12 14.01l-3-3" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4>专业团队</h4>
                  <p>行业资深专家领衔</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4>高效响应</h4>
                  <p>快速响应客户需求</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4>品质保障</h4>
                  <p>严格品控体系</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-stats fade-in-up">
            <div className="stats-grid">
              {stats.map((stat, i) => (
                <div key={i} className="stat-card" style={{ animationDelay: `${i * 0.15}s` }}>
                  <div className="stat-value">
                    {visible ? <CountUp target={stat.value} /> : '0'}
                    <span className="stat-suffix">{stat.suffix}</span>
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="about-image-card">
              <img
                src="/images/Professional_modern_office_bui_2026-06-09T12-41-52.png"
                alt="北京旭凤高科技有限公司 - 企业形象"
                className="about-image-real"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CountUp({ target }: { target: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target === 0) return;
    const duration = 1500;
    const steps = 40;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);

  return <>{count}</>;
}
