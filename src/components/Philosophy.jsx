import React from 'react';

const Philosophy = () => {
    const pillars = [
        {
            title: 'Next-Gen Core',
            desc: 'Harnessing the raw power of Unreal Engine 5 and custom HLSL shaders to push visual boundaries.',
            icon: '⚡'
        },
        {
            title: 'Neural Fidelity',
            desc: 'Integrating advanced AI to create living, breathing worlds that react to every player decision.',
            icon: '🧠'
        },
        {
            title: 'Tactical Design',
            desc: 'Mechanics precision is our priority. Every frame is optimized for competitive integrity.',
            icon: '🎯'
        }
    ];

    return (
        <section className="container reveal" style={{ padding: '8rem 2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: '900' }}>
                        Our <span className="gradient-text">DNA</span>
                    </h2>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '2.5rem' }}>
                        Viper Studios isn't just a development house; it's a technology collective. We believe in the intersection of cinematic artistry and uncompromising engineering.
                    </p>
                    <div className="glass" style={{ padding: '2rem', borderLeft: '4px solid var(--primary)' }}>
                        <p style={{ fontStyle: 'italic', fontSize: '1.1rem', color: 'var(--text-main)' }}>
                            "We don't just build games; we build the futures we want to play in."
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {pillars.map((pillar, idx) => (
                        <div key={idx} className="glass glass-hover" style={{ padding: '2rem', display: 'flex', gap: '1.5rem' }}>
                            <span style={{ fontSize: '2.5rem' }}>{pillar.icon}</span>
                            <div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>{pillar.title}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{pillar.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>
                {`
          @media (max-width: 968px) {
            section div {
              grid-template-columns: 1fr !important;
              gap: 3rem !important;
            }
          }
        `}
            </style>
        </section>
    );
};

export default Philosophy;
