import React, { useState, useEffect } from 'react';
import { Car, Shield, Clock, Fuel, MapPin, Star, ArrowRight, Check, Phone, ChevronDown } from 'lucide-react';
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
import './CarRental.css';
import { buildCarRentalSchema, buildFAQSchema } from '../data/seoData';
import { generateCarRentalFAQs } from '../utils/seoContentGenerator';
import './CityPage.css';

const CarRental = () => {
    const catRef = useScrollReveal({ threshold: 0.1 });
    const featRef = useScrollReveal({ threshold: 0.1 });
    const howRef = useScrollReveal({ threshold: 0.1 });
    const ctaRef = useScrollReveal({ threshold: 0.15 });
    const [openFAQ, setOpenFAQ] = useState(null);
    const [carVehicles, setCarVehicles] = useState([]);
    const faqs = generateCarRentalFAQs();
    const { requireAuth } = useAuthBooking();

    useEffect(() => {
        vehicleService.getByType('car').then(setCarVehicles).catch(() => {});
    }, []);

    return (
        <div className="rental-page">
            <SEO
                title="Self-Drive Car Rental — GsTravalio"
                description="Rent verified self-drive cars across India. Hatchbacks, sedans, SUVs, and luxury cars from ₹999/day. Doorstep delivery in 50+ cities."
                keywords="self drive car rental India, car hire, rent car Delhi, sedan rental, SUV rental, luxury car hire"
                canonicalUrl="/car-rental"
                jsonLd={[buildCarRentalSchema('India'), buildFAQSchema(faqs)]}
            />
            <Navbar />

            {/* Hero */}
            <section className="rental-hero car-hero-bg">
                <div className="rental-hero-overlay" />
                <div className="container rental-hero-inner">
                    <span className="rental-hero-tag"><Car size={14} /> Self-Drive Cars</span>
                    <h1>Drive Your Way.<br /><span className="text-saffron">Anytime. Anywhere.</span></h1>
                    <p className="rental-hero-sub">
                        Rent verified, well-maintained cars from trusted vendors across 50+ Indian cities.
                        From city commutes to epic road trips — your journey starts here.
                    </p>
                    <div className="rental-hero-actions">
                        <a href="/#booking" onClick={(e) => requireAuth(e)}>
                            <Button variant="saffron" size="lg">Rent a Car</Button>
                        </a>
                        <a href="#vehicles">
                            <Button variant="outline-white" size="lg">Browse Cars <ArrowRight size={16} /></Button>
                        </a>
                    </div>
                    <div className="rental-hero-trust">
                        <div><strong>300+</strong> Cars</div>
                        <div className="trust-dot" />
                        <div><strong>50+</strong> Cities</div>
                        <div className="trust-dot" />
                        <div><strong>4.8★</strong> Rated</div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="rental-categories">
                <div className="container">
                    <div className="rental-section-head">
                        <h2>Find the Perfect <span className="text-saffron">Car</span></h2>
                        <p>Whatever your trip, we have the right ride for you.</p>
                    </div>
                    <div className="rental-cat-grid scroll-reveal stagger-children" ref={catRef}>
                        <div className="rental-cat-card rental-cat-wide">
                            <span className="cat-emoji">🚗</span>
                            <h3>Hatchback</h3>
                            <p>For city commutes</p>
                            <span className="cat-price">From ₹999/day</span>
                        </div>
                        <div className="rental-cat-card">
                            <span className="cat-emoji">🚙</span>
                            <h3>Sedan</h3>
                            <p>Comfort & style</p>
                            <span className="cat-price">From ₹1,499/day</span>
                        </div>
                        <div className="rental-cat-card">
                            <span className="cat-emoji">🏎️</span>
                            <h3>SUV</h3>
                            <p>Power & space</p>
                            <span className="cat-price">From ₹2,499/day</span>
                        </div>
                        <div className="rental-cat-card rental-cat-wide">
                            <span className="cat-emoji">✨</span>
                            <h3>Luxury</h3>
                            <p>Premium experience</p>
                            <span className="cat-price">From ₹5,999/day</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Visual */}
            <section className="rental-features">
                <div className="container">
                    <div className="rental-features-layout scroll-reveal" ref={featRef}>
                        <div className="rental-features-visual">
                            <div className="features-visual-box">
                                <Car size={48} />
                                <h3>Your Car,<br />Your Rules</h3>
                                <p>Self-drive freedom across India</p>
                            </div>
                        </div>
                        <div className="rental-features-list">
                            <h2>Why Rent with <span className="text-saffron">GsTravalio</span>?</h2>
                            <div className="feature-item">
                                <div className="feature-icon"><Shield size={20} /></div>
                                <div>
                                    <h4>Verified & Insured</h4>
                                    <p>Every car is inspected, well-maintained, and fully insured. Drive with complete peace of mind.</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon"><MapPin size={20} /></div>
                                <div>
                                    <h4>Doorstep Delivery</h4>
                                    <p>Get the car delivered to your location or pick it up from the vendor. Your convenience, your choice.</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon"><Clock size={20} /></div>
                                <div>
                                    <h4>Flexible Rentals</h4>
                                    <p>Rent by the day, week, or month. No lock-in periods, easy extensions, and hassle-free returns.</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon"><Star size={20} /></div>
                                <div>
                                    <h4>Best Price Guarantee</h4>
                                    <p>Compare prices across multiple vendors. Transparent pricing — no hidden fees or surprise charges.</p>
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
                        <p>From search to steering wheel in minutes.</p>
                    </div>
                    <div className="rental-how-steps scroll-reveal stagger-children" ref={howRef}>
                        <div className="rental-how-step">
                            <div className="step-num">01</div>
                            <h4>Choose Your Car</h4>
                            <p>Pick from hatchbacks, sedans, SUVs, or luxury.</p>
                        </div>
                        <div className="rental-how-connector" />
                        <div className="rental-how-step">
                            <div className="step-num">02</div>
                            <h4>Set Your Dates</h4>
                            <p>Enter pickup/drop location, cities, and travel dates.</p>
                        </div>
                        <div className="rental-how-connector" />
                        <div className="rental-how-step">
                            <div className="step-num">03</div>
                            <h4>Book & Pay</h4>
                            <p>Compare vendors, ratings, and confirm your booking.</p>
                        </div>
                        <div className="rental-how-connector" />
                        <div className="rental-how-step">
                            <div className="step-num">04</div>
                            <h4>Drive Away</h4>
                            <p>Pick up the keys and hit the open road!</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vehicle Listing */}
            <VehicleGrid
                vehicles={carVehicles}
                sectionTitle={<>Available <span className="text-saffron">Cars</span></>}
                sectionSubtitle="Browse verified self-drive cars from trusted vendors across India."
            />

            {/* CTA Banner */}
            <section className="rental-cta">
                <div className="container rental-cta-inner scroll-reveal" ref={ctaRef}>
                    <div>
                        <h2>Ready to Hit the <span className="text-saffron">Road</span>?</h2>
                        <p>Book a self-drive car in minutes. Verified vendors, best prices, 50+ cities.</p>
                    </div>
                    <div className="rental-cta-btns">
                        <a href="/#booking" onClick={(e) => requireAuth(e)}>
                            <Button variant="saffron" size="lg">Rent a Car Now</Button>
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
                        <p>Common questions about car rental on GsTravalio.</p>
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

export default CarRental;
