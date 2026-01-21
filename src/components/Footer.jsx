const Footer = () => {
    return (
        <footer style={{ background: 'var(--color-deep-ocean)', color: 'rgba(255,255,255,0.7)', padding: '5rem 2rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4rem' }}>
                <div>
                    <h3 style={{ color: 'var(--color-coconut-white)', fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '1rem' }}>CEYLON LUXE</h3>
                    <p style={{ lineHeight: 1.6 }}>Curating bespoke journeys to the heart of Sri Lanka. Experience the extraordinary.</p>
                </div>
                <div>
                    <h4 style={{ color: 'var(--color-coconut-white)', marginBottom: '1rem' }}>Explore</h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <li>Destinations</li>
                        <li>Experiences</li>
                        <li>Luxury Stays</li>
                        <li>Wellness</li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ color: 'var(--color-coconut-white)', marginBottom: '1rem' }}>Newsletter</h4>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <input type="email" placeholder="Your Email" style={{ padding: '0.8rem', width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
                        <button style={{ padding: '0.8rem 1.5rem', background: 'var(--color-sand-gold)', color: 'var(--color-deep-ocean)', fontWeight: 600 }}>Join</button>
                    </div>
                </div>
            </div>
            <div style={{ maxWidth: '1200px', margin: '4rem auto 0', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <p>&copy; 2026 Ceylon Luxe. All rights reserved.</p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <span>Privacy</span>
                    <span>Terms</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer
