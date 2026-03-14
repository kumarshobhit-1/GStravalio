import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Car, Bike, UserCheck, Star, ArrowRight, MapPin, ChevronDown } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import NotFound from './NotFound';
import { vehicleData } from '../data/vehicleData';
import { allCities, serviceTypes, buildCarRentalSchema, buildFAQSchema } from '../data/seoData';
import { generateLocationContent, generateLocationFAQs } from '../utils/seoContentGenerator';
import { generateCityReviews, buildReviewSchema } from '../utils/reviewGenerator';
import ReviewSection from '../components/common/ReviewSection';
import './CityPage.css';

/* Parse slug to support locations, areas, and reverse formats */
function parseLocationSlug(slug) {
    const patterns = ['car-rental', 'bike-rental', 'chauffeur-service', 'driver-service', 'car', 'bike', 'driver'];
    let serviceKey = null;
    let subSlug = slug;

    for (const pattern of patterns) {
        if (slug.includes(pattern)) {
            subSlug = slug.replace(pattern, '').replace(/--+/g, '-').replace(/^-|-$/g, '');
            serviceKey = pattern.includes('driver') || pattern.includes('chauffeur') ? 'chauffeur-service' :
                pattern.includes('bike') ? 'bike-rental' : 'car-rental';
            break;
        }
    }

    if (!serviceKey) return null;

    let citySlug = '';
    let areaSlug = '';

    // Find matching city
    for (const city of allCities) {
        if (subSlug.includes(city.slug)) {
            citySlug = city.slug;
            areaSlug = subSlug.replace(city.slug, '').replace(/--+/g, '-').replace(/^-|-$/g, '');
            break;
        }
    }

    if (!citySlug) return null;

    return { citySlug, serviceKey, areaSlug };
}

const LocationSEOPage = () => {
    const { locationSlug } = useParams();
    const [openFAQ, setOpenFAQ] = useState(null);
    const parsed = parseLocationSlug(locationSlug);

    /* If slug doesn't match any valid location/service pattern, show 404 */
    if (!parsed) return <NotFound />;

    const citySlug = parsed.citySlug;
    const serviceKey = parsed.serviceKey;
    const service = serviceTypes[serviceKey] || serviceTypes['car-rental'];

    const cityMeta = allCities.find(c => c.slug === citySlug);
    const cityName = cityMeta?.name || citySlug.charAt(0).toUpperCase() + citySlug.slice(1);

    /* Filter vehicles by category */
    const vehicles = vehicleData.filter(v => v.category === service.type);
    const serviceType = serviceKey === 'car-rental' ? 'car' : serviceKey === 'bike-rental' ? 'bike' : 'chauffeur';

    const areaName = parsed?.areaSlug ? parsed.areaSlug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : '';
    const displayLocation = areaName ? `${areaName}, ${cityName}` : cityName;

    const titleContext = areaName ? `${service.label} in ${areaName}, ${cityName}` : `${service.label} in ${cityName}`;
    const seoTitle = `${titleContext} — GsTravalio`;
    const seoDesc = `Looking for ${service.label.toLowerCase()} in ${displayLocation}? GsTravalio offers the best ${serviceType}s with verified vendors. Book now for doorstep delivery.`;

    const pageContent = generateLocationContent(cityName, serviceKey, areaName);
    const faqs = generateLocationFAQs(cityName, serviceKey, areaName);
    const locationReviews = generateCityReviews(cityName + (areaName || ''));

    const rankBoostText = `Best ${service.label.toLowerCase()} in ${displayLocation}. Top rated ${serviceType} rental services near me. Cheap ${serviceType} rental ${cityName}.`;

    const jsonLd = [
        buildCarRentalSchema(cityName, areaName),
        buildFAQSchema(faqs),
        buildReviewSchema(titleContext, 'Product', locationReviews)
    ];

    return (
        <div className="city-page">
            <SEO
                title={seoTitle}
                description={seoDesc}
                keywords={`${service.label.toLowerCase()} ${displayLocation}, rent ${serviceType} ${displayLocation}, ${service.label.toLowerCase()} near me, ${cityName} ${serviceType} rental`}
                canonicalUrl={`/${locationSlug}`}
                jsonLd={jsonLd}
            />
            <Navbar />

            {/* Hero */}
            <section className="city-hero">
                <div className="container city-hero-content">
                    <span className="city-label">📍 {displayLocation} • {service.label}</span>
                    <h1>{service.label} in <span className="text-saffron">{displayLocation}</span></h1>
                    <p>{seoDesc}</p>
                    <div className="city-stats">
                        <div className="city-stat">
                            <div className="stat-value">{vehicles.length}+</div>
                            <div className="stat-label">Options Available</div>
                        </div>
                        <div className="city-stat">
                            <div className="stat-value"><Star size={18} style={{ color: '#f59e0b', display: 'inline', marginBottom: '-2px' }} /> 4.8</div>
                            <div className="stat-label">Average Rating</div>
                        </div>
                        <div className="city-stat">
                            <div className="stat-value">24/7</div>
                            <div className="stat-label">Support</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Authority Text & SEO Boost */}
            <section className="city-seo-content" style={{ paddingBottom: '1rem', paddingTop: '3rem' }}>
                <div className="container">
                    <div className="seo-text-block" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                        <p style={{ fontSize: '1.05rem', color: 'var(--color-gray-500)', fontStyle: 'italic' }}>
                            We provide the best {service.label.toLowerCase()} in {displayLocation} through top-rated rental services.
                            If you're looking for affordable {serviceType} rentals in {cityName}, GS Travalio is your trusted partner.
                        </p>

                        <div className="natural-seo-keywords" style={{ borderTop: 'none', marginTop: '1rem' }}>
                            <h4>Related searches</h4>
                            <p>
                                Explore {service.label.toLowerCase()} {displayLocation}, rent {serviceType} {displayLocation}, {service.label.toLowerCase()} near me, and {cityName} {serviceType} rental options.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vehicle List */}
            <section className="city-popular">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Available <span className="text-saffron">{service.label}</span> Options</h2>
                        <p>Browse verified {service.type === 'chauffeur' ? 'chauffeur' : service.type} options in {displayLocation}.</p>
                    </div>
                    <div className="city-popular-grid">
                        {vehicles.length > 0 ? vehicles.map((v) => (
                            <Link to={`/fleet/${v.id}`} key={v.id} className="city-vehicle-card">
                                <div className="card-image">
                                    <img
                                        src={v.image || "/images/car-default.jpg"}
                                        alt={v.name}
                                        onError={(e) => {
                                            e.target.src = "/images/car-default.jpg";
                                            e.target.onerror = null;
                                        }}
                                    />
                                </div>
                                <div className="card-body">
                                    <h4>{v.name}</h4>
                                    <div className="card-meta">
                                        <span className="card-price">₹{v.price}/day</span>
                                        <span className="card-rating"><Star size={14} /> {v.rating}</span>
                                    </div>
                                </div>
                            </Link>
                        )) : (
                            <p style={{ textAlign: 'center', color: 'var(--color-gray-500)' }}>
                                Vehicles coming soon in {displayLocation}. Contact us for availability.
                            </p>
                        )}
                    </div>
                </div>
            </section>

            {/* Auto SEO Content (GMB Style details) */}
            <section className="city-seo-content">
                <div className="container">
                    <div className="seo-text-block">
                        <h2>Top Rated <span className="text-saffron">{service.label}</span> in {displayLocation}</h2>

                        {/* GMB Style Address & Service Area snippet */}
                        <div style={{ background: '#f9fafb', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem', border: '1px solid #e5e7eb' }}>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <MapPin size={18} className="text-saffron" /> Service Area Details
                            </h3>
                            <p style={{ margin: 0, fontSize: '0.95rem' }}>
                                <strong>Primary Location:</strong> {displayLocation}<br />
                                <strong>Service Types provided:</strong> {service.label}, Self-Drive, Corporate Bookings<br />
                                <strong>Availability:</strong> Doorstep delivery available across {cityName} including {areaName ? areaName : 'all major hubs'}.
                            </p>
                            <div style={{ marginTop: '1rem' }}>
                                <Link to={`/city/${citySlug}`}><Button variant="outline" size="sm">Explore all across {cityName}</Button></Link>
                            </div>
                        </div>

                        {pageContent.paragraphs.map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                    </div>
                </div>
            </section>

            {/* Reviews */}
            <ReviewSection reviews={locationReviews} title={<>{service.label} Reviews in <span className="text-saffron">{displayLocation}</span></>} />

            {/* SEO Content (Why Choose) */}
            <section className="city-services">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Why Choose GsTravalio for <span className="text-saffron">{service.label}</span> in {displayLocation}?</h2>
                    </div>
                    <div className="city-services-grid">
                        <div className="city-service-card">
                            <div className="service-icon"><Car size={28} /></div>
                            <h3>Verified Vendors</h3>
                            <p>Every vendor on GsTravalio is background-checked and rated by real customers.</p>
                        </div>
                        <div className="city-service-card">
                            <div className="service-icon"><MapPin size={28} /></div>
                            <h3>Doorstep Delivery</h3>
                            <p>Get your vehicle delivered to your doorstep or any location in {displayLocation}.</p>
                        </div>
                        <div className="city-service-card">
                            <div className="service-icon"><UserCheck size={28} /></div>
                            <h3>24/7 Support</h3>
                            <p>Round-the-clock customer support and roadside assistance included.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="city-cta">
                <div className="container">
                    <h2>Ready for <span className="text-saffron">{service.label}</span> in {displayLocation}?</h2>
                    <p>Browse our full fleet or contact us for custom requirements.</p>
                    <div className="city-cta-actions">
                        <Link to={`/city/${citySlug}`}><Button variant="saffron" size="lg">Explore {cityName} <ArrowRight size={18} /></Button></Link>
                        <Link to="/contact"><Button variant="secondary" size="lg">Contact Us</Button></Link>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="city-faq">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Frequently Asked <span className="text-saffron">Questions</span></h2>
                        <p>Everything you need to know about {pageContent.label} in {displayLocation}.</p>
                    </div>
                    <div className="faq-list">
                        {faqs.map((faq, i) => (
                            <div key={i} className={`faq-item ${openFAQ === i ? 'open' : ''}`} onClick={() => setOpenFAQ(openFAQ === i ? null : i)}>
                                <div className="faq-question">
                                    <h3>{faq.question}</h3>
                                    <ChevronDown size={20} className={`faq-chevron ${openFAQ === i ? 'rotated' : ''}`} />
                                </div>
                                {openFAQ === i && <div className="faq-answer"><p>{faq.answer}</p></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Other Cities */}
            <section className="all-cities">
                <div className="container">
                    <div className="city-section-header">
                        <h2>{service.label} in Other <span className="text-saffron">Cities</span></h2>
                    </div>
                    <div className="cities-grid">
                        {allCities.filter(c => c.slug !== citySlug).slice(0, 12).map(c => (
                            <Link key={c.slug} to={`/${c.slug}-${serviceKey}`} className="city-link-card">
                                <MapPin size={16} /> {c.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default LocationSEOPage;
