import React, { useState, useEffect } from 'react';
import { Bike, Shield, Clock, Zap, MapPin, Star, ArrowRight, Check, Phone, Gauge, Mountain, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import VehicleGrid from '../components/common/VehicleGrid';
import SEO from '../components/common/SEO';
import { vehicleService } from '../services/vehicleService';
import useScrollReveal from '../hooks/useScrollReveal';
import { useAuthBooking } from '../hooks/useAuthBooking';
import '../components/common/ScrollReveal.css';
import './BikeRental.css';
import { buildCarRentalSchema, buildFAQSchema } from '../data/seoData';
import { generateBikeRentalFAQs } from '../utils/seoContentGenerator';
import './CityPage.css';

const BikeRental = () => {
    const catRef = useScrollReveal({ threshold: 0.1 });
    const featRef = useScrollReveal({ threshold: 0.1 });
    const howRef = useScrollReveal({ threshold: 0.1 });
    const ctaRef = useScrollReveal({ threshold: 0.15 });
    const [openFAQ, setOpenFAQ] = useState(null);
    const [bikeVehicles, setBikeVehicles] = useState([]);
    const faqs = generateBikeRentalFAQs();
    const { requireAuth } = useAuthBooking();

    useEffect(() => {
        vehicleService.getByType('bike').then(setBikeVehicles).catch(() => {});
    }, []);

    return (
        <div className="rental-page">
            <SEO
                title="Bike & Scooty Rental — GsTravalio"
                description="Rent bikes and scooters across India. Royal Enfield, KTM, Splendor, Activa, and more from ₹299/day. Delivery to your doorstep."
                keywords="bike rental India, scooty on rent, Royal Enfield rental, bike hire Delhi, two wheeler rental, electric scooter rent"
                canonicalUrl="/bike-rental"
                jsonLd={[buildCarRentalSchema('India'), buildFAQSchema(faqs)]}
            />
            <Navbar />

            {/* Hero */}
            <section className="rental-hero bike-hero-bg">
                <div className="rental-hero-overlay" />
                <div className="container rental-hero-inner">
                    <span className="rental-hero-tag"><Bike size={14} /> Two-Wheelers</span>
                    <h1>Feel the Freedom.<br /><span className="text-saffron">Ride. Explore. Repeat.</span></h1>
                    <p className="rental-hero-sub">
                        From daily commutes to Ladakh adventures — rent verified bikes and scooters
                        at unbeatable prices. Royal Enfield, KTM, Activa, and more.
                    </p>
                    <div className="rental-hero-actions">
                        <a href="/#booking" onClick={(e) => requireAuth(e)}>
                            <Button variant="saffron" size="lg">Rent a Bike</Button>
                        </a>
                        <a href="#vehicles">
                            <Button variant="outline-white" size="lg">Browse Bikes <ArrowRight size={16} /></Button>
                        </a>
                    </div>
                    <div className="rental-hero-trust">
                        <div><strong>500+</strong> Bikes</div>
                        <div className="trust-dot" />
                        <div><strong>50+</strong> Cities</div>
                        <div className="trust-dot" />
                        <div><strong>₹299</strong> Starting</div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="rental-categories">
                <div className="container">
                    <div className="rental-section-head">
                        <h2>Find Your Perfect <span className="text-saffron">Ride</span></h2>
                        <p>Scooters, sport bikes, tourers, and adventure machines — all in one place.</p>
                    </div>
                    <div className="rental-cat-grid scroll-reveal stagger-children" ref={catRef}>
                        <div className="rental-cat-card rental-cat-wide">
                            <span className="cat-emoji">🛵</span>
                            <h3>Scooter / Scooty</h3>
                            <p>City errands & commutes</p>
                            <span className="cat-price">From ₹299/day</span>
                        </div>
                        <div className="rental-cat-card">
                            <span className="cat-emoji">🏍️</span>
                            <h3>Commuter</h3>
                            <p>Daily reliable rides</p>
                            <span className="cat-price">From ₹499/day</span>
                        </div>
                        <div className="rental-cat-card">
                            <span className="cat-emoji">🏎️</span>
                            <h3>Sport Bikes</h3>
                            <p>Power & performance</p>
                            <span className="cat-price">From ₹999/day</span>
                        </div>
                        <div className="rental-cat-card rental-cat-wide">
                            <span className="cat-emoji">⛰️</span>
                            <h3>Royal Enfield & Touring</h3>
                            <p>Highway cruising & adventures</p>
                            <span className="cat-price">From ₹799/day</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Visual */}
            <section className="rental-features">
                <div className="container">
                    <div className="rental-features-layout scroll-reveal" ref={featRef}>
                        <div className="rental-features-visual">
                            <div className="features-visual-box bike-visual-box">
                                <Bike size={48} />
                                <h3>Your Ride,<br />Your Freedom</h3>
                                <p>Two wheels, endless possibilities</p>
                            </div>
                        </div>
                        <div className="rental-features-list">
                            <h2>Why Rent with <span className="text-saffron">GsTravalio</span>?</h2>
                            <div className="feature-item">
                                <div className="feature-icon"><Shield size={20} /></div>
                                <div>
                                    <h4>Verified & Sanitized</h4>
                                    <p>Every bike is inspected, serviced, and sanitized before delivery. Ride clean, ride safe.</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon"><Star size={20} /></div>
                                <div>
                                    <h4>Helmet Included</h4>
                                    <p>Complimentary ISI-certified helmet with every booking. Additional riding gear on request.</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon"><Clock size={20} /></div>
                                <div>
                                    <h4>Flexible Duration</h4>
                                    <p>Rent by the hour, day, week, or month. No lock-in periods — extend or return anytime.</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon"><Zap size={20} /></div>
                                <div>
                                    <h4>Zero Deposit Options</h4>
                                    <p>Selected bikes available with zero security deposit. Just your ID and you're on the road.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="rental-how">
                <div className="container">
                    <div className="rental-section-head">
                        <h2>How It <span className="text-saffron">Works</span></h2>
                        <p>From search to saddle in minutes.</p>
                    </div>
                    <div className="rental-how-steps scroll-reveal stagger-children" ref={howRef}>
                        <div className="rental-how-step">
                            <div className="step-num">01</div>
                            <h4>Pick Your Ride</h4>
                            <p>Choose from scooters, sport, touring, or adventure bikes.</p>
                        </div>
                        <div className="rental-how-connector" />
                        <div className="rental-how-step">
                            <div className="step-num">02</div>
                            <h4>Set Your Dates</h4>
                            <p>Enter rental dates, city, and preferred pickup point.</p>
                        </div>
                        <div className="rental-how-connector" />
                        <div className="rental-how-step">
                            <div className="step-num">03</div>
                            <h4>Verify & Book</h4>
                            <p>Upload your DL, compare vendors, and confirm your booking.</p>
                        </div>
                        <div className="rental-how-connector" />
                        <div className="rental-how-step">
                            <div className="step-num">04</div>
                            <h4>Ride Away</h4>
                            <p>Helmet on, engine on — let the adventure begin!</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vehicle Listing */}
            <VehicleGrid
                vehicles={bikeVehicles}
                sectionTitle={<>Available <span className="text-saffron">Bikes</span></>}
                sectionSubtitle="Browse verified bikes and scooters from trusted vendors across India."
            />

            {/* CTA Banner */}
            <section className="rental-cta bike-cta-bg">
                <div className="container rental-cta-inner scroll-reveal" ref={ctaRef}>
                    <div>
                        <h2>Ready to <span className="text-saffron">Ride</span>?</h2>
                        <p>Book a bike or scooty in minutes. Verified vendors, best prices, 50+ cities.</p>
                    </div>
                    <div className="rental-cta-btns">
                        <a href="/#booking" onClick={(e) => requireAuth(e)}>
                            <Button variant="saffron" size="lg">Rent a Bike Now</Button>
                        </a>
                        <Link to="/contact">
                            <Button variant="outline-white" size="lg"><Phone size={16} /> Contact Us</Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="city-faq">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Frequently Asked <span className="text-saffron">Questions</span></h2>
                        <p>Common questions about bike rental on GsTravalio.</p>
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

            <Footer />
        </div>
    );
};

export default BikeRental;
