import { motion } from 'framer-motion'
import beachImg from '../assets/beach.png'

const stays = [
    { name: "Amanwella", location: "Tangalle", rating: "★★★★★", price: "$800+", img: beachImg },
    { name: "Ceylon Tea Trails", location: "Hatton", rating: "★★★★★", price: "$600+", img: beachImg }, // Placeholder
    { name: "Wild Coast Tented Lodge", location: "Yala", rating: "★★★★★", price: "$1200+", img: beachImg }, // Placeholder
]

const LuxuryStays = () => {
    return (
        <section style={{ padding: '5rem 2rem', background: 'var(--color-coconut-white)' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <h2 style={{ fontSize: '3rem', color: 'var(--color-deep-ocean)', textAlign: 'center', marginBottom: '4rem' }}>Luxury Stays</h2>

                <div style={{ display: 'flex', gap: '2rem', overflowX: 'auto', paddingBottom: '2rem' }}>
                    {stays.map((stay, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -5 }}
                            style={{
                                minWidth: '300px',
                                background: '#fff',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
                            }}
                        >
                            <div style={{ height: '200px', backgroundImage: `url(${stay.img})`, backgroundSize: 'cover' }} />
                            <div style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h3 style={{ fontSize: '1.2rem', color: 'var(--color-deep-ocean)' }}>{stay.name}</h3>
                                    <span style={{ color: 'var(--color-sand-gold)' }}>{stay.rating}</span>
                                </div>
                                <p style={{ color: '#666', fontSize: '0.9rem' }}>{stay.location}</p>
                                <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                                    <button style={{ color: 'var(--color-deep-ocean)', fontWeight: 600, fontSize: '0.9rem' }}>View Details &rarr;</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default LuxuryStays
