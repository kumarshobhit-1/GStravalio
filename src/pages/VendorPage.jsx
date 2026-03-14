import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, Car, ArrowRight, ChevronDown } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import { vehicleData } from '../data/vehicleData';
import { vendorData, getVendorBySlug, buildLocalBusinessSchema, buildFAQSchema, allCities } from '../data/seoData';
import { generateVendorContent, generateVendorFAQs } from '../utils/seoContentGenerator';
import { generateVendorReviews, buildReviewSchema } from '../utils/reviewGenerator';
import ReviewSection from '../components/common/ReviewSection';
import './CityPage.css';

const VendorPage = () => {
    const { slug } = useParams();
    const [openFAQ, setOpenFAQ] = useState(null);
    const vendor = getVendorBySlug(slug);

    /* Fallback for unknown vendor */
    const defaultVendor = {
        name: (slug || 'vendor').split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        city: 'Delhi',
        rating: 4.5,
        vehicles: 15,
        description: 'Trusted vehicle rental vendor on GsTravalio. Verified, rated, and ready to serve.',
        services: ['Car Rental', 'Bike Rental'],
    };
    const v = vendor || defaultVendor;
    const citySlug = v.city.toLowerCase().replace(/\s+/g, '-');

    /* Get some vehicles to show */
    const cityVehicles = vehicleData.filter(veh => veh.city.toLowerCase() === v.city.toLowerCase()).slice(0, 3);
    const displayVehicles = cityVehicles.length > 0 ? cityVehicles : vehicleData.slice(0, 3);

    const title = `${v.name} — Car Rental in ${v.city} | GsTravalio`;
    const description = `${v.description} ${v.vehicles}+ vehicles available. Rating: ${v.rating}/5.`;
    const seoContent = generateVendorContent(v.name, v.city, v);
    const faqs = generateVendorFAQs(v.name, v.city);
    const vendorReviews = generateVendorReviews(v.name, v.city);
    const jsonLd = [buildLocalBusinessSchema(v.city), buildFAQSchema(faqs), buildReviewSchema(v.name, 'LocalBusiness', vendorReviews)];

    return (
        <div className="city-page">
            <SEO title={title} description={description} canonicalUrl={`/vendor/${slug}`} jsonLd={jsonLd}
                keywords={`${v.name}, car rental ${v.city}, vendor ${v.city}, ${v.name} reviews`}
            />
            <Navbar />

            {/* Hero */}
            <section className="city-hero">
                <div className="container city-hero-content">
                    <span className="city-label">📍 {v.city} • Verified Vendor</span>
                    <h1>{v.name} <span className="text-saffron">— {v.city}</span></h1>
                    <p>{v.description}</p>
                    <div className="city-stats">
                        <div className="city-stat">
                            <div className="stat-value">{v.rating}/5</div>
                            <div className="stat-label">Customer Rating</div>
                        </div>
                        <div className="city-stat">
                            <div className="stat-value">{v.vehicles}+</div>
                            <div className="stat-label">Vehicles</div>
                        </div>
                        <div className="city-stat">
                            <div className="stat-value">{v.services.length}</div>
                            <div className="stat-label">Services</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="city-services">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Services by <span className="text-saffron">{v.name}</span></h2>
                    </div>
                    <div className="city-services-grid">
                        {v.services.map((s, i) => (
                            <div key={i} className="city-service-card">
                                <div className="service-icon"><Car size={28} /></div>
                                <h3>{s}</h3>
                                <p>Available through {v.name} in {v.city}. Verified by GsTravalio.</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vehicles */}
            <section className="city-popular">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Vehicles from <span className="text-saffron">{v.name}</span></h2>
                        <p>Browse available vehicles from this vendor.</p>
                    </div>
                    <div className="city-popular-grid">
                        {displayVehicles.map(veh => (
                            <Link to={`/fleet/${veh.id}`} key={veh.id} className="city-vehicle-card">
                                <div className="card-image">
                                    <img
                                        src={veh.image || "/images/car-default.jpg"}
                                        alt={veh.name}
                                        onError={(e) => {
                                            e.target.src = "/images/car-default.jpg";
                                            e.target.onerror = null;
                                        }}
                                    />
                                </div>
                                <div className="card-body">
                                    <h4>{veh.name}</h4>
                                    <div className="card-meta">
                                        <span className="card-price">₹{veh.price}/day</span>
                                        <span className="card-rating"><Star size={14} /> {veh.rating}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="city-cta">
                <div className="container">
                    <h2>Book with <span className="text-saffron">{v.name}</span></h2>
                    <p>Contact this vendor or browse all vendors in {v.city}.</p>
                    <div className="city-cta-actions">
                        <Link to={`/city/${citySlug}`}><Button variant="saffron" size="lg">Explore {v.city} <ArrowRight size={18} /></Button></Link>
                        <Link to="/contact"><Button variant="secondary" size="lg">Contact Us</Button></Link>
                    </div>
                </div>
            </section>

            {/* Auto SEO Content */}
            <section className="city-seo-content">
                <div className="container">
                    <div className="seo-text-block">
                        <h2>About <span className="text-saffron">{v.name}</span></h2>
                        {seoContent.paragraphs.map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="city-faq">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Frequently Asked <span className="text-saffron">Questions</span></h2>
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

            {/* Reviews */}
            <ReviewSection reviews={vendorReviews} title={<>{v.name} <span className="text-saffron">Reviews</span></>} />

            {/* Other Vendors */}
            <section className="all-cities">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Other <span className="text-saffron">Vendors</span></h2>
                    </div>
                    <div className="cities-grid">
                        {vendorData.filter(vd => vd.slug !== slug).slice(0, 8).map(vd => (
                            <Link key={vd.slug} to={`/vendor/${vd.slug}`} className="city-link-card">
                                <MapPin size={16} /> {vd.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default VendorPage;
