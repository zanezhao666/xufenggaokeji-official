import './Footer.css';

const footerLinks = [
  {
    title: '关于我们',
    links: ['企业简介', '荣誉资质'],
  },
  {
    title: '核心业务',
    links: ['软件开发', '人工智能', '物联网', '信息系统集成'],
  },
  {
    title: '新闻资讯',
    links: ['公司动态', '行业资讯', '展会活动', '合作动态'],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/images/logo-phoenix.png" alt="旭凤高科技 Logo" className="fl-img" />
              <div>
                <span className="fl-name">旭凤高科技</span>
                <span className="fl-sub">XUFENG TECHNOLOGY</span>
              </div>
            </div>
            <p className="footer-desc">
              北京旭凤高科技有限公司成立于2026年1月，法定代表人赵旭东，注册资本50万元。
              专注于技术服务、软件开发、人工智能、物联网、信息系统集成等领域。
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title} className="footer-links-group">
              <h4>{group.title}</h4>
              <ul>
                {group.links.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-contact">
            <h4>联系方式</h4>
            <ul>
              <li>邮箱：xufenggaokeji@xufenggaokeji.com</li>
              <li>地址：北京大兴国际机场临空经济区<br/>礼贤镇元平北路1号自贸创新服务中心E10栋2层A2201号</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright © 2017-2026 北京旭凤高科技有限公司 All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">ICP备案号</a>
            <span className="fb-divider">|</span>
            <a href="#">公安网备号</a>
            <span className="fb-divider">|</span>
            <a href="#">隐私政策</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
