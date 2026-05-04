import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../../hooks/useScrollReveal';
import { cityService } from '../../services/cityService';
import { allCities as staticCities } from '../../data/seoData';
import '../common/ScrollReveal.css';
import './PopularCities.css';

const CITY_EMOJIS = ['🏙️', '🏛️', '🌊', '⛰️', '🌴', '🚗', '🛵', '🗺️', '🌟', '🏰', '🕌', '🌆'];

const PopularCities = () => {
    const [cities, setCities] = useState([]);
    const headerRef = useScrollReveal();
    const gridRef = useScrollReveal({ threshold: 0.1 });

    useEffect(() => {
        cityService.getAll()
            .then((rows) => {
                const activeCities = rows
                    .filter((city) => city.status !== 'inactive')
                    .map((city, index) => ({
                        ...city,
                        emoji: CITY_EMOJIS[index % CITY_EMOJIS.length],
                        tagline: city.description || city.tagline || `${city.name} rental services`,
                    }));

                if (activeCities.length > 0) {
                    setCities(activeCities.slice(0, 12));
                } else {
                    // Fallback to static data when DB is empty
                    setCities(
                        staticCities.slice(0, 12).map((city, index) => ({
                            ...city,
                            emoji: CITY_EMOJIS[index % CITY_EMOJIS.length],
                        }))
                    );
                }
            })
            .catch(() => {
                // Fallback to static data on any error
                setCities(
                    staticCities.slice(0, 12).map((city, index) => ({
                        ...city,
                        emoji: CITY_EMOJIS[index % CITY_EMOJIS.length],
                    }))
                );
            });
    }, []);

    return (
        <section className="popular-cities-section">
            <div className="container">
                <div className="section-header scroll-reveal" ref={headerRef}>
                    <span className="subtitle">Explore India</span>
                    <h2>Popular <span className="text-saffron">Cities</span></h2>
                    <p>Rent vehicles in India's top destinations</p>
                </div>

                <div className="cities-grid scroll-reveal stagger-children" ref={gridRef}>
                    {cities.length === 0 && (
                        <div style={{ color: '#94a3b8', padding: '0.5rem 0.2rem' }}>No cities available right now.</div>
                    )}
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
