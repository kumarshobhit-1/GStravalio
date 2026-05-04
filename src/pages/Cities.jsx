import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import SEO from '../components/common/SEO'
import { allCities } from '../data/seoData'
import './CityPage.css'

const Cities = () => {
    return (
        <div className="city-page">
            <SEO
                title="Cities We Serve | GsTravalio"
                description="Explore all cities where GsTravalio offers car rental, bike rental, and chauffeur services from verified vendors."
                canonicalUrl="/city"
                keywords="city car rental, bike rental cities, gstravalio cities, self drive cities india"
            />
            <Navbar />

            <section className="city-hero">
                <div className="container city-hero-content">
                    <span className="city-label">India Coverage</span>
                    <h1>Explore <span className="text-saffron">All Cities</span></h1>
                    <p>Choose your city to view real-time available vehicles and local rental options.</p>
                </div>
            </section>

            <section className="all-cities">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Available <span className="text-saffron">Cities</span></h2>
                        <p>Tap a city to view local fleet options, pricing, and services.</p>
                    </div>
                    <div className="cities-grid">
                        {allCities.map((city) => (
                            <Link key={city.slug} to={`/city/${city.slug}`} className="city-link-card">
                                <MapPin size={16} /> {city.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default Cities
