import { motion } from 'framer-motion'
import sigiriyaImg from '../assets/sigiriya.png'
import teaImg from '../assets/tea.png'
import beachImg from '../assets/beach.png'
import whaleImg from '../assets/whale.png'

const experiences = [
    { title: "Wildlife Safaris", img: whaleImg }, // Placeholder
    { title: "Beach Escapes", img: beachImg },
    { title: "Tea Trails", img: teaImg },
    { title: "Cultural Heritage", img: sigiriyaImg },
    { title: "Ayurveda", img: teaImg }, // Reuse tea for nature feel
    { title: "Hiking", img: sigiriyaImg },
]

const Experiences = () => {
    return (
        <section style={{ padding: '5rem 2rem', background: 'var(--color-charcoal-black)', color: 'var(--color-coconut-white)' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '4rem', color: 'var(--color-sand-gold)' }}
                >
                    Curated Experiences
                </motion.h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.02 }}
                            style={{
                                height: '200px',
                                backgroundImage: `url(${exp.img})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '8px',
                                position: 'relative',
                                overflow: 'hidden',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 500, letterSpacing: '0.05em' }}>{exp.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experiences
