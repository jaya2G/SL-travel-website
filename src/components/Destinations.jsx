import { motion } from 'framer-motion'
import sigiriyaImg from '../assets/sigiriya.png'
import teaImg from '../assets/tea.png'
import beachImg from '../assets/beach.png'
import whaleImg from '../assets/whale.png'

const destinations = [
    { title: "Sigiriya", desc: "Ancient Fortress in the Sky", img: sigiriyaImg },
    { title: "Ella", desc: "Misty Mountains & Tea Estates", img: teaImg },
    { title: "Mirissa", desc: "Whales & Golden Sunsets", img: whaleImg },
    { title: "Galle", desc: "Colonial Charm & Beaches", img: beachImg },
]

const Destinations = () => {
    return (
        <section style={{ padding: '5rem 2rem', background: 'var(--color-coconut-white)' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ textAlign: 'center', marginBottom: '4rem' }}
            >
                <h3 style={{ color: 'var(--color-sand-gold)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Explore</h3>
                <h2 style={{ fontSize: '3rem', color: 'var(--color-deep-ocean)' }}>Iconic Destinations</h2>
            </motion.div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
                {destinations.map((dest, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -10 }}
                        style={{
                            position: 'relative',
                            height: '400px',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                            cursor: 'pointer'
                        }}
                    >
                        <div style={{
                            backgroundImage: `url(${dest.img})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            height: '100%',
                            width: '100%'
                        }} />
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to top, rgba(10,31,51,0.9), transparent)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'flex-end',
                            padding: '2rem'
                        }}>
                            <h3 style={{ color: 'var(--color-coconut-white)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>{dest.title}</h3>
                            <p style={{ color: 'rgba(250,250,247,0.8)', fontSize: '0.9rem' }}>{dest.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}

export default Destinations
