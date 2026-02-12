import React from 'react';

const Skills = () => {
    const categories = [
        { title: 'Engines', items: ['Unreal Engine 5', 'Unity 3D', 'CryEngine', 'Godot'] },
        { title: 'Core Stack', items: ['C++', 'C# / .NET', 'JavaScript (React)', 'HLSL / GLSL'] },
        { title: 'Systems', items: ['Vulkan API', 'DirectX 12', 'Networking (Photon)', 'Physics Simulation'] }
    ];

    return (
        <section className="container reveal" style={{ padding: '8rem 2rem' }}>
            <h2 style={{ fontSize: '3.5rem', marginBottom: '4rem', fontWeight: '900' }}>The <span className="gradient-text">Dev Stack</span></h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem' }}>
                {categories.map((cat, idx) => (
                    <div key={idx} className="glass" style={{ padding: '2.5rem', borderRadius: '4px' }}>
                        <h3 style={{ fontSize: '1.5rem', color: 'var(--secondary)', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                            {cat.title}
                        </h3>
                        <ul style={{ listStyle: 'none' }}>
                            {cat.items.map((item, i) => (
                                <li key={i} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '1.1rem', fontWeight: '600' }}>
                                    <span style={{ width: '4px', height: '12px', background: 'var(--primary)' }}></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
