import { motion } from 'framer-motion'
import mapImg from '../assets/map.png'

const regions = [
    { name: "Cultural Triangle", top: '30%', left: '45%' },
    { name: "Hill Country", top: '55%', left: '50%' },
    { name: "Southern Coast", top: '85%', left: '40%' },
    { name: "Wildlife Zones", top: '70%', left: '65%' }
]

const Map3D = () => {
    return (
        <section style={{ padding: '0', background: '#05111D', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ maxWidth: '1000px', width: '100%', position: 'relative' }}>
                <motion.img
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    src={mapImg}
                    alt="Sri Lanka Map"
                    style={{ width: '100%', display: 'block' }}
                />

                {regions.map((r, i) => (
                    <motion.div
                        key={i}
                        style={{
                            position: 'absolute',
                            top: r.top,
                            left: r.left,
                            cursor: 'pointer'
                        }}
                        whileHover={{ scale: 1.2 }}
                    >
                        <div style={{
                            width: '20px',
                            height: '20px',
                            background: 'var(--color-sand-gold)',
                            borderRadius: '50%',
                            boxShadow: '0 0 20px rgba(201, 162, 77, 0.8)'
                        }} />
                        <div style={{
                            position: 'absolute',
                            top: '-30px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            color: 'white',
                            fontSize: '0.8rem',
                            whiteSpace: 'nowrap',
                            textShadow: '0 2px 5px black'
                        }}>
                            {r.name}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div style={{ position: 'absolute', top: '5rem', left: '2rem' }}>
                <h2 style={{ fontSize: '3rem', color: 'var(--color-coconut-white)' }}>Your Journey Awaits</h2>
                <p style={{ color: 'rgba(255,255,255,0.7)' }}>Select a region to explore</p>
            </div>
        </section>
    )
}

export default Map3D
