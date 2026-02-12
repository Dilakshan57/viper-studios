import React from 'react';

const Hero = () => {
    return (
        <section
            style={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                background: 'radial-gradient(circle at 50% 50%, hsla(280, 100%, 70%, 0.1), transparent 70%)',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <div className="reveal" style={{ zIndex: 2 }}>
                <h1 style={{ fontSize: 'clamp(3rem, 12vw, 8rem)', fontWeight: '900', letterSpacing: '-0.04em', lineHeight: '0.9' }}>
                    VIPER <span className="gradient-text">STUDIOS</span>
                </h1>
                <p style={{ marginTop: '1.5rem', fontSize: '1.5rem', color: 'var(--text-muted)', fontWeight: '500', maxWidth: '700px', margin: '1.5rem auto 0' }}>
                    Defining the future of <span style={{ color: 'var(--secondary)' }}>Next-Gen Interactive Entertainment</span> through high-octane design and engineering.
                </p>
                <div style={{ marginTop: '3.5rem', display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button
                        style={{
                            padding: '1.2rem 3rem',
                            borderRadius: '4px',
                            border: 'none',
                            background: 'var(--primary)',
                            color: 'black',
                            fontWeight: '800',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            cursor: 'pointer',
                            boxShadow: '0 0 30px var(--primary-glow)'
                        }}
                    >
                        Explore Projects
                    </button>
                    <button
                        className="glass glass-hover"
                        style={{
                            padding: '1.2rem 3rem',
                            borderRadius: '4px',
                            color: 'white',
                            fontWeight: '800',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            cursor: 'pointer'
                        }}
                    >
                        Launch Studio
                    </button>
                </div>
            </div>

            {/* Background Decorative Element */}
            <div style={{
                position: 'absolute',
                bottom: '-10%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '120%',
                height: '40%',
                background: 'linear-gradient(to top, var(--primary-glow), transparent)',
                filter: 'blur(100px)',
                zIndex: 1
            }}></div>
        </section>
    );
};

export default Hero;
