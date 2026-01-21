import { motion } from 'framer-motion'

const CallToAction = () => {
    return (
        <section style={{ padding: '8rem 2rem', background: 'var(--color-deep-ocean)', textAlign: 'center', color: 'var(--color-coconut-white)' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
            >
                <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem' }}>Start Your Journey Today</h2>
                <p style={{ maxWidth: '600px', margin: '0 auto 3rem', fontSize: '1.2rem', opacity: 0.8 }}>
                    Let us craft a bespoke itinerary that transcends the ordinary. Sri Lanka awaits.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <button style={{ padding: '1rem 3rem', background: 'var(--color-sand-gold)', color: 'var(--color-deep-ocean)', fontSize: '1.1rem', fontWeight: 700 }}>Plan My Trip</button>
                    <button style={{ padding: '1rem 3rem', border: '1px solid white', color: 'white', fontSize: '1.1rem' }}>Contact Expert</button>
                </div>
            </motion.div>
        </section>
    )
}

export default CallToAction
