import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { destinationsData } from '../data/destinations'

const categories = ["All", "Beaches", "Hills", "Wildlife"]

const Destinations = () => {
    const [activeCategory, setActiveCategory] = useState("All")

    const filteredDestinations = activeCategory === "All"
        ? destinationsData
        : destinationsData.filter(d => d.category === activeCategory || d.category === undefined && activeCategory === "All")
    // Fallback index logic if needed, but data is categorized now

    return (
        <section style={{ padding: '5rem 2rem', background: 'var(--color-coconut-white)' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ textAlign: 'center', marginBottom: '4rem' }}
            >
                <h3 style={{ color: 'var(--color-sand-gold)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Explore</h3>
                <h2 style={{ fontSize: '3rem', color: 'var(--color-deep-ocean)', marginBottom: '2rem' }}>Iconic Destinations</h2>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            style={{
                                padding: '0.8rem 2rem',
                                borderRadius: '50px',
                                border: `1px solid ${activeCategory === cat ? 'var(--color-deep-ocean)' : '#ddd'}`,
                                background: activeCategory === cat ? 'var(--color-deep-ocean)' : 'transparent',
                                color: activeCategory === cat ? 'white' : '#666',
                                fontWeight: 500,
                                transition: 'all 0.3s'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </motion.div>

            <motion.div
                layout
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}
            >
                <AnimatePresence>
                    {filteredDestinations.map((dest) => (
                        <Link key={dest.id} to={`/destination/${dest.id}`} style={{ textDecoration: 'none' }}>
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                whileHover={{ y: -10 }}
                                style={{
                                    position: 'relative',
                                    height: '350px',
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
                                    padding: '1.5rem'
                                }}>
                                    <div style={{
                                        position: 'absolute',
                                        top: '1rem',
                                        right: '1rem',
                                        background: 'rgba(255,255,255,0.2)',
                                        backdropFilter: 'blur(5px)',
                                        padding: '0.3rem 0.8rem',
                                        borderRadius: '20px',
                                        color: 'white',
                                        fontSize: '0.7rem',
                                        fontWeight: 600
                                    }}>
                                        {dest.category}
                                    </div>
                                    <h3 style={{ color: 'var(--color-coconut-white)', fontSize: '1.3rem', marginBottom: '0.4rem' }}>{dest.title}</h3>
                                    <p style={{ color: 'rgba(250,250,247,0.8)', fontSize: '0.85rem' }}>{dest.desc}</p>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </AnimatePresence>
            </motion.div>
        </section>
    )
}

export default Destinations
