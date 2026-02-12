import React, { useState, useEffect } from 'react';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [hovering, setHovering] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.closest('.glass-hover')) {
                setHovering(true);
            } else {
                setHovering(false);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: hovering ? '80px' : '20px',
                height: hovering ? '80px' : '20px',
                backgroundColor: hovering ? 'hsla(250, 85%, 60%, 0.1)' : 'var(--primary)',
                border: hovering ? '1px solid var(--primary)' : 'none',
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: 9999,
                transform: `translate(${position.x - (hovering ? 40 : 10)}px, ${position.y - (hovering ? 40 : 10)}px)`,
                transition: 'width 0.3s ease, height 0.3s ease, background-color 0.3s ease, border 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            {hovering && <span style={{ color: 'var(--primary)', fontSize: '10px', fontWeight: 'bold' }}>VIEW</span>}
        </div>
    );
};

export default CustomCursor;
