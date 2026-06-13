import './ContactSection.css';

export default function ContactSection() {
  return (
    <section className="contact-section section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="label">联系我们</span>
          <h2>期待与您合作</h2>
          <p>如有业务需求或合作意向，欢迎随时与我们联系</p>
        </div>

        <div className="contact-grid">
          <div className="contact-qr-wrapper fade-in-up">
            <div className="contact-qr-card">
              <img
                src="/images/wechat-qrcode.jpg"
                alt="关注微信公众号"
                className="qr-img"
              />
              <span>关注微信公众号</span>
            </div>
          </div>

          <div className="contact-info fade-in-up">
            <div className="contact-info-card">
              <h3>联系方式</h3>
              <div className="contact-info-list">
                <div className="ci-item">
                  <div className="ci-icon">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M3 5l7 5 7-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <span className="ci-label">邮箱</span>
                    <span className="ci-value">xufenggaokeji@xufenggaokeji.com</span>
                  </div>
                </div>
                <div className="ci-item">
                  <div className="ci-icon">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 11a3 3 0 100-6 3 3 0 000 6z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M16 8c0 5.33-6 10-6 10S4 13.33 4 8a6 6 0 1112 0z" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <div>
                    <span className="ci-label">地址</span>
                    <span className="ci-value">北京大兴国际机场临空经济区礼贤镇元平北路1号自贸创新服务中心E10栋2层A2201号</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
