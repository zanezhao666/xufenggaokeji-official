import { useState, useEffect } from 'react';
import './Navbar.css';

const NAV_ITEMS = [
  { label: '首页', href: '#home' },
  { label: '企业简介', href: '#about' },
  { label: '核心业务', href: '#business' },
  { label: '荣誉资质', href: '#honors' },
  { label: '新闻动态', href: '#news' },
  { label: '联系我们', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-inner container">
        <a href="#home" className="navbar-logo">
          <img src="/images/logo-phoenix.png" alt="旭凤高科技 Logo" className="logo-img" />
          <div className="logo-text">
            <span className="logo-name">旭凤高科技</span>
            <span className="logo-sub">Xu Feng Gao Ke Ji</span>
          </div>
        </a>

        <div className={`navbar-menu${mobileOpen ? ' open' : ''}`}>
          <ul className="navbar-nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="nav-item">
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar-actions">
          <button className="btn-contact-mobile" onClick={() => setMobileOpen(!mobileOpen)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
