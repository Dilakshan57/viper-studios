import React from 'react';

const projects = [
    {
        id: 1,
        title: 'Neon Odyssey',
        category: 'AAA RPG',
        gradient: 'linear-gradient(135deg, #8A2BE2 0%, #4B0082 100%)',
        description: 'An open-world cyberpunk RPG with groundbreaking visual fidelity and narrative depth.'
    },
    {
        id: 2,
        title: 'Vortex Protocol',
        category: 'Competitive FPS',
        gradient: 'linear-gradient(135deg, #00CED1 0%, #008B8B 100%)',
        description: 'Ultra-fast tactical shooter designed for the next generation of esports.'
    },
    {
        id: 3,
        title: 'Echoes of Aether',
        category: 'Indie Adventure',
        gradient: 'linear-gradient(135deg, #FF1493 0%, #C71585 100%)',
        description: 'A visually poetic journey through a dying world, focused on atmosphere and emotion.'
    },
    {
        id: 4,
        title: 'Stellar Drift',
        category: 'VR Experience',
        gradient: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
        description: 'Zero-gravity space exploration in full immersive virtual reality.'
    },
    {
        id: 5,
        title: 'Strike Force Mobile',
        category: 'Mobile Combat',
        gradient: 'linear-gradient(135deg, #32CD32 0%, #006400 100%)',
        description: 'Consol-quality combat on the go with revolutionary touch controls.'
    },
    {
        id: 6,
        title: 'Neural Link',
        category: 'Cyber Puzzle',
        gradient: 'linear-gradient(135deg, #FF4500 0%, #8B0000 100%)',
        description: 'A mind-bending hacking simulator set in a distopian future.'
    },
];

const WorkGrid = () => {
    return (
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '2rem',
                paddingBottom: '5rem'
            }}
        >
            {projects.map((project) => (
                <div
                    key={project.id}
                    className="glass glass-hover reveal"
                    style={{
                        height: '480px',
                        position: 'relative',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        padding: '2rem',
                        cursor: 'pointer',
                        transition: 'all 0.5s ease',
                        borderRadius: '4px'
                    }}
                >
                    {/* Visual Canvas (Project Preview) */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '0',
                            left: '0',
                            right: '0',
                            height: '280px',
                            background: project.gradient,
                            zIndex: -1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)'
                        }}
                    >
                        <span style={{ fontSize: '1.5rem', color: 'white', fontWeight: '900', letterSpacing: '0.1em', textTransform: 'uppercase', textShadow: '0 0 20px rgba(0,0,0,0.5)' }}>
                            {project.title}
                        </span>
                    </div>

                    <div style={{ marginTop: 'auto' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                            {project.category}
                        </span>
                        <h3 style={{ fontSize: '1.8rem', marginTop: '0.5rem', lineHeight: '1.1', fontWeight: '800' }}>{project.title}</h3>
                        <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                            {project.description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default WorkGrid;
