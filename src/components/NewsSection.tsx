import './NewsSection.css';

const news = [
  {
    title: '旭凤科技乔迁新址，开启发展新篇章',
    date: '2025-12-18',
    summary: '为进一步扩大业务规模、优化办公环境，公司正式搬迁至新办公地址...',
    tag: '公司动态',
  },
  {
    title: '公司与多家知名品牌达成战略合作',
    date: '2025-10-25',
    summary: '近日，旭凤科技与多家行业领先品牌签署战略合作协议，将在产品供应链...',
    tag: '合作动态',
  },
  {
    title: '旭凤科技荣获"2025年度优秀科技企业"称号',
    date: '2025-08-12',
    summary: '在2025年度行业评选中，旭凤科技凭借出色的技术服务和市场表现...',
    tag: '荣誉奖项',
  },
  {
    title: '公司参加2025上海国际化工展览会',
    date: '2025-06-20',
    summary: '旭凤科技携最新产品亮相上海国际化工展览会，展示了在化工产品领域的...',
    tag: '展会活动',
  },
  {
    title: '技术团队完成新一轮产品研发升级',
    date: '2025-04-15',
    summary: '公司技术团队历时三个月，完成了核心产品线的全面升级，进一步提升了...',
    tag: '技术创新',
  },
];

export default function NewsSection() {
  return (
    <section className="news-section section" id="news">
      <div className="container">
        <div className="section-header">
          <span className="label">新闻动态</span>
          <h2>最新资讯，公司动态</h2>
          <p>了解旭凤高科技的最新发展、行业活动与合作进展</p>
        </div>

        <div className="news-layout">
          {/* Featured */}
          <div className="news-featured fade-in-up">
            <div className="news-featured-image">
              <img
                src="/images/Corporate_news_announcement_im_2026-06-09T12-41-53.png"
                alt={news[0].title}
                className="nfi-img"
              />
              <span className="nfi-tag">{news[0].tag}</span>
            </div>
            <div className="news-featured-content">
              <span className="news-date">{news[0].date}</span>
              <h3>{news[0].title}</h3>
              <p>{news[0].summary}</p>
              <a href="#" className="news-read-more">
                阅读全文
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>

          {/* List */}
          <div className="news-list fade-in-up">
            {news.slice(1).map((item, i) => (
              <a key={i} href="#" className="news-item">
                <span className="news-item-tag">{item.tag}</span>
                <div className="news-item-content">
                  <h4>{item.title}</h4>
                  <p>{item.summary}</p>
                </div>
                <span className="news-item-date">{item.date}</span>
              </a>
            ))}
            <a href="#" className="news-view-all">
              查看全部新闻
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
