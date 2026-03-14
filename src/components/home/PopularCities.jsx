import React from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../../hooks/useScrollReveal';
import '../common/ScrollReveal.css';
import './PopularCities.css';

const cities = [
    { name: 'Delhi', slug: 'delhi', emoji: '🏛️', tagline: 'Capital rides' },
    { name: 'Chandigarh', slug: 'chandigarh', emoji: '🌳', tagline: 'City beautiful drives' },
    { name: 'Amritsar', slug: 'amritsar', emoji: '🛕', tagline: 'Golden temple journeys' },
    { name: 'Goa', slug: 'goa', emoji: '🏖️', tagline: 'Beach road trips' },
    { name: 'Kolkata', slug: 'kolkata', emoji: '🎭', tagline: 'Cultural city rides' },
    { name: 'Mumbai', slug: 'mumbai', emoji: '🌊', tagline: 'City of dreams' },
    { name: 'Bangalore', slug: 'bangalore', emoji: '💻', tagline: 'Tech hub cruising' },
    { name: 'Hyderabad', slug: 'hyderabad', emoji: '🕌', tagline: 'Pearl city vibes' },
    { name: 'Jaipur', slug: 'jaipur', emoji: '🏰', tagline: 'Royal road trips' },
    { name: 'Pune', slug: 'pune', emoji: '⛰️', tagline: 'Hill & highway' },
    { name: 'Chennai', slug: 'chennai', emoji: '🏖️', tagline: 'Coastal cruises' },
    { name: 'Lucknow', slug: 'lucknow', emoji: '🌹', tagline: 'Nawabi drives' },
];

const PopularCities = () => {
    const headerRef = useScrollReveal();
    const gridRef = useScrollReveal({ threshold: 0.1 });

    return (
        <section className="popular-cities-section">
            <div className="container">
                <div className="section-header scroll-reveal" ref={headerRef}>
                    <span className="subtitle">Explore India</span>
                    <h2>Popular <span className="text-saffron">Cities</span></h2>
                    <p>Rent vehicles in India's top destinations</p>
                </div>

                <div className="cities-grid scroll-reveal stagger-children" ref={gridRef}>
                    {cities.map((city) => (
                        <Link to={`/city/${city.slug}`} key={city.slug} className="city-card">
                            <span className="city-emoji">{city.emoji}</span>
                            <div className="city-info">
                                <h4>{city.name}</h4>
                                <p>{city.tagline}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularCities;
