import { useParams, Link } from 'react-router-dom'
import { destinationsData } from '../data/destinations'
import { motion } from 'framer-motion'
import { MapPin, ArrowLeft, ExternalLink } from 'lucide-react'
import { useEffect } from 'react'

const DestinationDetail = () => {
    const { id } = useParams()
    const destination = destinationsData.find(d => d.id === id)

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [id])

    if (!destination) {
        return <div style={{ padding: '5rem', textAlign: 'center' }}>Destination not found</div>
    }

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--color-coconut-white)' }}>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                    height: '60vh',
                    backgroundImage: `url(${destination.img})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(10,31,51,0.4)' }} />
                <h1 style={{ position: 'relative', color: 'white', fontSize: '5rem', zIndex: 1, textShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>{destination.title}</h1>
            </motion.div>

            <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '4rem 2rem' }}>
                <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--color-deep-ocean)', fontWeight: 600 }}>
                    <ArrowLeft size={20} /> Back to Home
                </Link>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '4rem' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--color-deep-ocean)' }}>About the Destination</h2>
                        <p style={{ lineHeight: 1.8, fontSize: '1.1rem', color: '#444' }}>
                            {destination.fullDesc}
                        </p>
                        <a
                            href={destination.mapLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.8rem',
                                marginTop: '2rem',
                                padding: '1rem 2rem',
                                background: 'var(--color-deep-ocean)',
                                color: 'white',
                                borderRadius: '50px',
                                fontWeight: 500
                            }}
                        >
                            <MapPin size={20} /> View on Google Maps
                        </a>
                    </div>
                    <div style={{ background: '#f5f5f0', padding: '2rem', borderRadius: '20px' }}>
                        <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: 'var(--color-jungle-green)' }}>Nearby Luxury Stays</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {destination.hotels.map((hotel, i) => (
                                <a
                                    key={i}
                                    href={hotel.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '1rem',
                                        background: 'white',
                                        borderRadius: '12px',
                                        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                                        transition: 'transform 0.2s'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                                    onMouseOut={(e) => e.currentTarget.style.transform = 'none'}
                                >
                                    <span style={{ fontWeight: 600, color: '#333' }}>{hotel.name}</span>
                                    <ExternalLink size={16} color="#999" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DestinationDetail
