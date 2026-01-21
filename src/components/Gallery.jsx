import { motion } from 'framer-motion'
import sigiriyaImg from '../assets/sigiriya.png'
import teaImg from '../assets/tea.png'
import beachImg from '../assets/beach.png'
import whaleImg from '../assets/whale.png'

const images = [sigiriyaImg, beachImg, teaImg, whaleImg]

const Gallery = () => {
    return (
        <section style={{ padding: '5rem 0', background: 'var(--color-charcoal-black)' }}>
            <h2 style={{ fontSize: '3rem', color: 'var(--color-coconut-white)', textAlign: 'center', marginBottom: '4rem' }}>Captured Moments</h2>
            <div style={{ columns: '3 300px', gap: '1rem', padding: '0 2rem' }}>
                {images.map((img, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                        style={{ marginBottom: '1rem', breakInside: 'avoid', borderRadius: '8px', overflow: 'hidden' }}
                    >
                        <img src={img} alt="Gallery" style={{ width: '100%', display: 'block' }} />
                    </motion.div>
                ))}
                {/* Duplicate for masonry effect */}
                {images.reverse().map((img, i) => (
                    <motion.div
                        key={`rev-${i}`}
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                        style={{ marginBottom: '1rem', breakInside: 'avoid', borderRadius: '8px', overflow: 'hidden' }}
                    >
                        <img src={img} alt="Gallery" style={{ width: '100%', display: 'block' }} />
                    </motion.div>
                ))}
            </div>
        </section>
    )
}

export default Gallery
