import React from 'react';

const News = () => {
    const articles = [
        {
            date: 'Feb 12, 2026',
            tag: 'TECH',
            title: 'Viper Protocol: Next-Gen Networking for competitive VR',
            summary: 'Exploring our proprietary low-latency networking stack for 100+ player VR environments.'
        },
        {
            date: 'Jan 28, 2026',
            tag: 'AWARD',
            title: 'Viper Studios named "Technical Pioneer" at Global Games Summit',
            summary: 'Honoring our commitment to pushing the boundaries of real-time rendering and interactive audio.'
        },
        {
            date: 'Jan 15, 2026',
            tag: 'DEV LOG',
            title: 'Deep Dive: Volumetric Clouds in Unreal Engine 5',
            summary: 'How our technical art team achieved cinematic fidelity with real-time dynamic weather systems.'
        }
    ];

    return (
        <section className="container reveal" style={{ padding: '8rem 2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
                <div>
                    <h2 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '1rem' }}>
                        FIELD <span className="gradient-text">REPORTS</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Latest updates from the studio floor.</p>
                </div>
                <button className="glass glass-hover" style={{
                    padding: '1rem 2rem',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'var(--text-main)',
                    fontWeight: '700',
                    fontSize: '0.8rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    height: 'fit-content'
                }}>
                    All Reports
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
                {articles.map((article, idx) => (
                    <article key={idx} className="glass glass-hover" style={{ cursor: 'pointer' }}>
                        <div style={{ height: '200px', background: 'hsl(250, 25%, 12%)', position: 'relative', overflow: 'hidden' }}>
                            <div style={{
                                position: 'absolute',
                                top: '1rem',
                                left: '1rem',
                                background: 'var(--primary)',
                                color: 'black',
                                fontSize: '0.6rem',
                                padding: '0.3rem 0.8rem',
                                fontWeight: '900',
                                borderRadius: '2px'
                            }}>
                                {article.tag}
                            </div>
                        </div>
                        <div style={{ padding: '2rem' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '1rem' }}>{article.date}</span>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '1rem', lineHeight: '1.3' }}>{article.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>{article.summary}</p>
                        </div>
                    </article>
                ))}
            </div>

            <style>
                {`
          @media (max-width: 768px) {
            section > div:first-child {
              flex-direction: column !important;
              align-items: flex-start !important;
              gap: 2rem;
            }
          }
        `}
            </style>
        </section>
    );
};

export default News;
