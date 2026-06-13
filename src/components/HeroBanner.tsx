import { useState, useEffect } from 'react';
import './HeroBanner.css';

const slides = [
  {
    title: '科技赋能，专业服务',
    subtitle: '以技术创新驱动产业升级，为客户提供全方位的科技解决方案',
    tag: '北京旭凤高科技有限公司',
    gradient: 'linear-gradient(135deg, #0a1628 0%, #1a3a5c 50%, #0d4fcc 100%)',
  },
  {
    title: '多元业务，协同发展',
    subtitle: '技术研发 · 产品供应链 · 品牌设计 · 健康咨询，四大板块助力企业成长',
    tag: '核心业务',
    gradient: 'linear-gradient(135deg, #0a1628 0%, #1a2a4a 50%, #0066b3 100%)',
  },
  {
    title: '诚信为本，品质为先',
    subtitle: '荣获多项资质认证，与众多知名品牌建立长期战略合作',
    tag: '荣誉资质',
    gradient: 'linear-gradient(135deg, #0a1628 0%, #162d50 50%, #1a5276 100%)',
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setAnimating(false);
      }, 400);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (i: number) => {
    if (i === current) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(i);
      setAnimating(false);
    }, 400);
  };

  return (
    <section className="hero-banner" id="home" style={{ background: slides[current].gradient }}>
      {/* Decorative elements */}
      <div className="hero-particles">
        <div className="particle p1"></div>
        <div className="particle p2"></div>
        <div className="particle p3"></div>
        <div className="particle p4"></div>
        <div className="particle p5"></div>
      </div>

      <div className="hero-grid-overlay"></div>

      <div className="container hero-content">
        <div className={`hero-text${animating ? ' fade-out' : ''}`}>
          <span className="hero-tag">{slides[current].tag}</span>
          <h1 className="hero-title">{slides[current].title}</h1>
          <p className="hero-subtitle">{slides[current].subtitle}</p>
          <div className="hero-buttons">
            <a href="#business" className="btn-primary">
              了解业务
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#contact" className="btn-outline" style={{ borderColor: 'rgba(255,255,255,0.5)', color: '#fff' }}>
              联系我们
            </a>
          </div>
        </div>

        <div className={`hero-visual${animating ? ' fade-out' : ''}`}>
          <div className="hero-card-img-wrapper">
            <img
              src="/images/Modern_tech_company_hero_visua_2026-06-09T12-41-52.png"
              alt="旭凤高科技 - 科技赋能"
              className="hero-card-img"
            />
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot${i === current ? ' active' : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint">
        <span>向下滚动</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M5 7.5L10 12.5L15 7.5" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  );
}
