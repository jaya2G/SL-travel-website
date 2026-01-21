import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import sigiriyaImg from '../assets/sigiriya.png'

const Hero = () => {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    })

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

    return (
        <div ref={ref} style={{ height: '100vh', width: '100%', overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div
                style={{
                    y,
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '110%',
                    backgroundImage: `url(${sigiriyaImg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundColor: 'var(--color-deep-ocean)', // Fallback
                    zIndex: -1
                }}
            />
            {/* Overlay for text readability */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(10,31,51,0.3), rgba(10,31,51,0.6))', zIndex: 0 }} />

            <motion.div
                style={{ opacity, zIndex: 1, textAlign: 'center', color: 'var(--color-coconut-white)' }}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                <h2 style={{ fontFamily: 'var(--font-body)', letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '1rem', marginBottom: '1rem' }}>
                    Welcome to Paradise
                </h2>
                <h1 style={{ fontSize: '5rem', lineHeight: 1.1, marginBottom: '2rem' }}>
                    Discover <br /> <span style={{ color: 'var(--color-sand-gold)' }}>Sri Lanka</span>
                </h1>
                <p style={{ fontSize: '1.2rem', fontFamily: 'var(--font-heading)', fontStyle: 'italic', opacity: 0.9 }}>
                    Where Nature Meets Soul
                </p>

                <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: 'var(--color-sand-gold)', color: 'var(--color-deep-ocean)' }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        marginTop: '3rem',
                        padding: '1rem 2.5rem',
                        border: '1px solid var(--color-coconut-white)',
                        color: 'var(--color-coconut-white)',
                        fontSize: '1rem',
                        letterSpacing: '0.1em',
                        transition: 'all 0.3s ease'
                    }}
                >
                    EXPLORE JOURNEYS
                </motion.button>
            </motion.div>
        </div>
    )
}

export default Hero
