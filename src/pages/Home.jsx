import Hero from '../components/Hero'
import Destinations from '../components/Destinations'
import Experiences from '../components/Experiences'
import LuxuryStays from '../components/LuxuryStays'
import Gallery from '../components/Gallery'
import Map3D from '../components/Map3D'
import Testimonials from '../components/Testimonials'
import CallToAction from '../components/CallToAction'

const Home = () => {
    return (
        <div className="home-container">
            <Hero />
            <div id="destinations">
                <Map3D />
                <Destinations />
            </div>
            <div id="experiences">
                <Experiences />
            </div>
            <div id="stays">
                <LuxuryStays />
            </div>
            <div id="gallery">
                <Gallery />
            </div>
            <div id="testimonials">
                <Testimonials />
            </div>
            <div id="cta">
                <CallToAction />
            </div>
        </div>
    )
}

export default Home
