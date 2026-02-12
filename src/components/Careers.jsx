import React from 'react';

const Careers = () => {
    const roles = [
        {
            title: 'Lead Graphics Engineer',
            type: 'Full-Time / Remote',
            location: 'Global',
            specialty: 'C++, HLSL, UE5'
        },
        {
            title: 'Senior Technical Artist',
            type: 'Full-Time',
            location: 'Montreal / London',
            specialty: 'Shaders, Houdini, VFX'
        },
        {
            title: 'Gameplay systems Developer',
            type: 'Contract / Full-Time',
            location: 'Tokyo / Seoul',
            specialty: 'C#, AI, Physics'
        }
    ];

    return (
        <section className="container reveal" style={{ padding: '8rem 2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '1rem' }}>
                    JOIN THE <span className="gradient-text">FRONTLINE</span>
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                    We are looking for digital architects and interactive storytellers. Shape the future of gaming with us.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {roles.map((role, idx) => (
                    <div key={idx} className="glass glass-hover" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div style={{ marginBottom: '2rem' }}>
                            <span style={{ fontSize: '0.7rem', color: 'var(--secondary)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                                {role.location}
                            </span>
                            <h3 style={{ fontSize: '1.6rem', margin: '0.8rem 0', fontWeight: '800' }}>{role.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{role.type}</p>
                        </div>

                        <div style={{ marginTop: 'auto' }}>
                            <div style={{ padding: '0.8rem', background: 'rgba(255,255,255,0.03)', borderRadius: '4px', borderLeft: '2px solid var(--primary)', marginBottom: '1.5rem' }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-main)', fontWeight: '600' }}>Req: {role.specialty}</span>
                            </div>
                            <button style={{
                                width: '100%',
                                padding: '1rem',
                                background: 'transparent',
                                border: '1px solid var(--primary)',
                                color: 'var(--primary)',
                                fontWeight: '700',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                cursor: 'pointer',
                                borderRadius: '4px'
                            }}
                                className="glass-hover"
                            >
                                Apply Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Careers;
