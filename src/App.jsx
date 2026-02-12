import React, { useState, useEffect } from 'react'
import Hero from './components/Hero'
import WorkGrid from './components/WorkGrid'
import Skills from './components/Skills'
import Philosophy from './components/Philosophy'
import Careers from './components/Careers'
import News from './components/News'
import CustomCursor from './components/CustomCursor'

function App() {
  const [scrollWidth, setScrollWidth] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = (winScroll / height) * 100
      setScrollWidth(scrolled)
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const initObserver = () => {
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    };

    // Initial run
    initObserver();
    // Fallback for late-rendering components
    const timeoutId = setTimeout(initObserver, 500);

    window.addEventListener('scroll', handleScroll)
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="app">
      <CustomCursor />
      <div className="scroll-progress" style={{ width: `${scrollWidth}%` }}></div>

      <main>
        <Hero />
        <section className="container" id="work">
          <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }} className="reveal">Selected Works</h2>
          <WorkGrid />
        </section>
        <Skills />
        <Philosophy />
        <News />
        <Careers />

        <section className="container reveal" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Let's Build <span className="gradient-text">Something Grand</span></h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem' }}>
            Open for collaborations and new opportunities.
          </p>
          <a
            href="mailto:contact@example.com"
            className="glass glass-hover"
            style={{
              padding: '1.2rem 3rem',
              borderRadius: '50px',
              color: 'white',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '1.1rem',
              display: 'inline-block'
            }}
          >
            Send an Email
          </a>
        </section>
      </main>

      <footer className="container" style={{ padding: '4rem 0', textAlign: 'center', opacity: 0.6 }}>
        <p>&copy; {new Date().getFullYear()} UI/UX Design Developer Folio. Built with Passion.</p>
      </footer>
    </div>
  )
}

export default App
