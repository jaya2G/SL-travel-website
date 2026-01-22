import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'

const Navigation = () => {
    const { scrollY } = useScroll()
    const [scrolled, setScrolled] = useState(false)

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50)
    })

    return (
        <motion.nav
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 100,
                padding: '1.5rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: scrolled ? 'var(--color-deep-ocean)' : 'var(--color-coconut-white)',
                background: scrolled ? 'rgba(250, 250, 247, 0.9)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                transition: 'all 0.3s ease'
            }}
        >
            <div style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)', letterSpacing: '0.05em' }}>
                CEYLON <span style={{ color: 'var(--color-sand-gold)' }}>LUXE</span>
            </div>

            <div style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', fontWeight: 500 }}>
                {[
                    { name: 'Destinations', link: '#destinations' },
                    { name: 'Experiences', link: '#experiences' },
                    { name: 'Stays', link: '#stays' },
                    { name: 'Gallery', link: '#gallery' }
                ].map((item) => (
                    <a key={item.name} href={item.link} style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.name}</a>
                ))}
            </div>

            <button
                onClick={() => document.getElementById('cta').scrollIntoView({ behavior: 'smooth' })}
                style={{
                    padding: '0.8rem 2rem',
                    background: 'var(--color-sand-gold)',
                    color: 'var(--color-deep-ocean)',
                    fontWeight: 600,
                    borderRadius: '50px'
                }}>
                Plan My Trip
            </button>
        </motion.nav>
    )
}

export default Navigation
