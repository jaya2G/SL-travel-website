import { motion } from 'framer-motion'

const testimonials = [
    { text: "Detailed perfection. Every moment felt curated just for us.", author: "Elena & Marc", country: "France" },
    { text: "Sri Lanka has never looked so beautiful. A truly spiritual journey.", author: "Sarah Jenkins", country: "UK" },
    { text: "Luxury amidst nature. The best travel experience of my life.", author: "Akira Tanaka", country: "Japan" },
]

const Testimonials = () => {
    return (
        <section style={{ padding: '5rem 2rem', background: 'var(--color-jungle-green)', color: 'var(--color-coconut-white)' }}>
            <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '4rem' }}>Traveler Stories</h2>
            <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                {testimonials.map((t, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -5 }}
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            backdropFilter: 'blur(10px)',
                            padding: '2rem',
                            borderRadius: '16px',
                            maxWidth: '350px',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}
                    >
                        <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', opacity: 0.9 }}>"{t.text}"</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{ width: '40px', height: '40px', background: 'var(--color-sand-gold)', borderRadius: '50%' }} />
                            <div>
                                <h4 style={{ fontSize: '0.9rem' }}>{t.author}</h4>
                                <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>{t.country}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}

export default Testimonials
