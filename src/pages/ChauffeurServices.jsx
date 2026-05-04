import React, { useEffect, useState } from 'react';
import { UserCheck, Plane, Briefcase, Heart, MapPin, Clock, Shield, Star, Car, Phone, Check, Award, Headset, Navigation, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import VehicleGrid from '../components/common/VehicleGrid';
import SEO from '../components/common/SEO';
import './ChauffeurServices.css';
import { buildLocalBusinessSchema, buildFAQSchema } from '../data/seoData';
import { generateChauffeurFAQs } from '../utils/seoContentGenerator';
import { useAuthBooking } from '../hooks/useAuthBooking';
import { vehicleService } from '../services/vehicleService';
import './CityPage.css';

const serviceTypes = [
    {
        icon: <Plane size={24} />,
        iconClass: 'blue',
        title: 'Airport Transfers',
        description: 'Reliable pickup & drop to all major airports. Flight tracking included so your driver is always on time.',
        price: '₹1,499',
        priceLabel: 'starting',
    },
    {
        icon: <Briefcase size={24} />,
        iconClass: 'saffron',
        title: 'Corporate Travel',
        description: 'Professional chauffeurs for executives. Suited drivers, premium sedans, and punctual service for meetings & events.',
        price: '₹2,999',
        priceLabel: '/day',
    },
    {
        icon: <Heart size={24} />,
        iconClass: 'teal',
        title: 'Wedding Rentals',
        description: 'Make your special day memorable with decorated luxury cars and experienced chauffeurs for the bride, groom & guests.',
        price: '₹4,999',
        priceLabel: '/event',
    },
    {
        icon: <Navigation size={24} />,
        iconClass: 'blue',
        title: 'Outstation Trips',
        description: 'Comfortable long-distance journeys with experienced drivers who know the routes. One-way & round-trip available.',
        price: '₹12',
        priceLabel: '/km',
    },
    {
        icon: <MapPin size={24} />,
        iconClass: 'saffron',
        title: 'City Tours',
        description: 'Explore popular landmarks and hidden gems with a knowledgeable local driver as your personal guide.',
        price: '₹1,999',
        priceLabel: '/half day',
    },
    {
        icon: <Clock size={24} />,
        iconClass: 'teal',
        title: 'Hourly Packages',
        description: 'Flexible hourly rentals for shopping, errands, or multi-stop business meetings. Minimum 4 hours.',
        price: '₹499',
        priceLabel: '/hr',
    },
];

const benefits = [
    { icon: <Shield size={20} />, title: 'Verified & Trained Drivers', desc: 'Background-checked, licensed, and professionally trained chauffeurs.' },
    { icon: <Star size={20} />, title: 'Premium Vehicles', desc: 'Well-maintained sedans, SUVs, and luxury cars from verified vendors.' },
    { icon: <Clock size={20} />, title: 'On-Time Guarantee', desc: 'Punctual pickup every time. Real-time tracking and flight monitoring.' },
    { icon: <Award size={20} />, title: 'Transparent Pricing', desc: 'No hidden charges. Upfront pricing with GST included in all quotes.' },
    { icon: <Headset size={20} />, title: '24/7 Support', desc: 'Dedicated support line for chauffeur bookings. We\'re always a call away.' },
    { icon: <Car size={20} />, title: 'Multi-City Coverage', desc: 'Available across 50+ cities. Same quality service, wherever you go.' },
];

const ChauffeurServices = () => {
    const [openFAQ, setOpenFAQ] = useState(null);
    const [chauffeurVehicles, setChauffeurVehicles] = useState([]);
    const [loadingVehicles, setLoadingVehicles] = useState(true);
    const faqs = generateChauffeurFAQs();
    const { requireAuth } = useAuthBooking();

    useEffect(() => {
        let isMounted = true;

        vehicleService.getAll()
            .then((rows) => {
                if (!isMounted) return;

                // Prioritize dedicated chauffeur-tagged rows; fallback to active non-bike fleet.
                const activeRows = rows.filter((row) => String(row.status || 'active').toLowerCase() === 'active');
                const chauffeurTagged = activeRows.filter((row) => {
                    const type = String(row.type || '').toLowerCase();
                    const category = String(row.category || '').toLowerCase();
                    return type === 'chauffeur' || category === 'chauffeur';
                });

                const fallbackRows = activeRows.filter((row) => String(row.type || '').toLowerCase() !== 'bike');
                setChauffeurVehicles((chauffeurTagged.length > 0 ? chauffeurTagged : fallbackRows).slice(0, 12));
            })
            .catch(() => {
                if (isMounted) setChauffeurVehicles([]);
            })
            .finally(() => {
                if (isMounted) setLoadingVehicles(false);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <div className="chauffeur-page">
            <SEO
                title="Professional Chauffeur Services — GsTravalio"
                description="Book verified, professional chauffeur services across India. Airport transfers, corporate travel, weddings, and outstation trips."
                keywords="chauffeur service India, airport transfer, corporate driver, wedding car hire, outstation chauffeur"
                canonicalUrl="/chauffeur-services"
                jsonLd={[buildLocalBusinessSchema('India'), buildFAQSchema(faqs)]}
            />
            <Navbar />

            {/* Hero */}
            <section className="chauffeur-hero">
                <div className="container chauffeur-hero-content">
                    <div className="chauffeur-hero-text">
                        <span className="chauffeur-badge"><UserCheck size={14} /> Premium Service</span>
                        <h1>Professional <span className="text-saffron">Chauffeur</span> Services</h1>
                        <p>
                            Sit back and relax while our verified, professionally trained drivers take you wherever you need to go.
                            Airport transfers, corporate travel, weddings, and more — across India.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <a href="/#booking" onClick={(e) => requireAuth(e)}>
                                <Button variant="saffron" size="lg">Book a Chauffeur</Button>
                            </a>
                            <Link to="/contact">
                                <Button variant="outline-white" size="lg"><Phone size={18} style={{ marginRight: 6 }} /> Contact Us</Button>
                            </Link>
                        </div>
                        <div className="chauffeur-hero-stats">
                            <div className="chauffeur-stat">
                                <h3>500+</h3>
                                <p>Trained Chauffeurs</p>
                            </div>
                            <div className="chauffeur-stat">
                                <h3>50+</h3>
                                <p>Cities Covered</p>
                            </div>
                            <div className="chauffeur-stat">
                                <h3>4.9★</h3>
                                <p>Average Rating</p>
                            </div>
                        </div>
                    </div>

                    <div className="chauffeur-hero-visual">
                        <div className="chauffeur-visual-content">
                            <div className="chauffeur-visual-icon">
                                <UserCheck size={36} color="#fff" />
                            </div>
                            <h3>Your Driver is Ready</h3>
                            <p>Professional. Punctual. Premium.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Types */}
            <section className="chauffeur-services">
                <div className="container">
                    <div className="section-title">
                        <span className="label">Our Services</span>
                        <h2>Chauffeur for Every <span className="text-saffron">Occasion</span></h2>
                        <p>From airport pickups to wedding convoys, we have the right service for you.</p>
                    </div>
                    <div className="service-types-grid">
                        {serviceTypes.map((svc, i) => (
                            <div key={i} className="service-type-card">
                                <div className={`service-type-icon ${svc.iconClass}`}>{svc.icon}</div>
                                <h3>{svc.title}</h3>
                                <p>{svc.description}</p>
                                <div className="service-price">
                                    {svc.price} <span>{svc.priceLabel}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="chauffeur-benefits">
                <div className="container">
                    <div className="section-title">
                        <span className="label">Why Choose Us</span>
                        <h2>The GsTravalio <span className="text-saffron">Difference</span></h2>
                    </div>
                    <div className="benefits-grid">
                        {benefits.map((b, i) => (
                            <div key={i} className="benefit-card">
                                <div className="benefit-icon">{b.icon}</div>
                                <div>
                                    <h4>{b.title}</h4>
                                    <p>{b.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="chauffeur-process">
                <div className="container">
                    <div className="section-title">
                        <span className="label">Easy Booking</span>
                        <h2>Book in <span className="text-saffron">4 Simple Steps</span></h2>
                    </div>
                    <div className="process-steps">
                        <div className="process-step">
                            <div className="process-number">1</div>
                            <h4>Choose Service</h4>
                            <p>Select the type — airport, corporate, wedding, or hourly.</p>
                        </div>
                        <div className="process-step">
                            <div className="process-number">2</div>
                            <h4>Set Details</h4>
                            <p>Enter pickup location, date, time, and any preferences.</p>
                        </div>
                        <div className="process-step">
                            <div className="process-number">3</div>
                            <h4>Get Matched</h4>
                            <p>We assign a verified chauffeur with the right vehicle.</p>
                        </div>
                        <div className="process-step">
                            <div className="process-number">4</div>
                            <h4>Enjoy the Ride</h4>
                            <p>Your chauffeur arrives on time. Sit back and relax!</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Tiers */}
            <section className="chauffeur-pricing">
                <div className="container">
                    <div className="section-title">
                        <span className="label">Pricing</span>
                        <h2>Transparent <span className="text-saffron">Pricing</span></h2>
                        <p>Pick a package that fits your needs. No hidden charges.</p>
                    </div>
                    <div className="pricing-grid">
                        <div className="pricing-card">
                            <h3>City Rides</h3>
                            <div className="pricing-amount">₹499</div>
                            <div className="pricing-period">per hour (min 4 hrs)</div>
                            <div className="pricing-features">
                                <div className="pricing-feature"><Check size={16} /> Sedan or Hatchback</div>
                                <div className="pricing-feature"><Check size={16} /> Trained driver</div>
                                <div className="pricing-feature"><Check size={16} /> 40 km included</div>
                                <div className="pricing-feature"><Check size={16} /> Fuel included</div>
                            </div>
                            <a href="/#booking" onClick={(e) => requireAuth(e)}><Button variant="outline-white">Book Now</Button></a>
                        </div>

                        <div className="pricing-card featured">
                            <h3>Full Day Package</h3>
                            <div className="pricing-amount">₹2,999</div>
                            <div className="pricing-period">per day (8 hrs / 80 km)</div>
                            <div className="pricing-features">
                                <div className="pricing-feature"><Check size={16} /> Sedan or SUV</div>
                                <div className="pricing-feature"><Check size={16} /> Professional chauffeur</div>
                                <div className="pricing-feature"><Check size={16} /> 80 km included</div>
                                <div className="pricing-feature"><Check size={16} /> Fuel & tolls included</div>
                                <div className="pricing-feature"><Check size={16} /> Multi-stop allowed</div>
                            </div>
                            <a href="/#booking" onClick={(e) => requireAuth(e)}><Button variant="saffron">Book Now</Button></a>
                        </div>

                        <div className="pricing-card">
                            <h3>Outstation</h3>
                            <div className="pricing-amount">₹12</div>
                            <div className="pricing-period">per km (min 250 km/day)</div>
                            <div className="pricing-features">
                                <div className="pricing-feature"><Check size={16} /> Sedan, SUV, or Luxury</div>
                                <div className="pricing-feature"><Check size={16} /> Experienced long-route driver</div>
                                <div className="pricing-feature"><Check size={16} /> Driver allowance incl.</div>
                                <div className="pricing-feature"><Check size={16} /> One-way & round-trip</div>
                            </div>
                            <a href="/#booking" onClick={(e) => requireAuth(e)}><Button variant="outline-white">Book Now</Button></a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vehicle Listing */}
            <VehicleGrid
                vehicles={chauffeurVehicles}
                sectionTitle={<>Chauffeur <span className="text-saffron">Vehicles</span></>}
                sectionSubtitle={loadingVehicles ? 'Loading available vehicles...' : 'Premium vehicles available with professional chauffeurs across India.'}
            />

            {/* CTA */}
            <section className="chauffeur-cta">
                <div className="container">
                    <h2>Ready to Ride in <span className="text-saffron">Style</span>?</h2>
                    <p>Book a professional chauffeur in minutes. Available across 50+ cities in India.</p>
                    <div className="chauffeur-cta-actions">
                        <a href="/#booking" onClick={(e) => requireAuth(e)}>
                            <Button variant="saffron" size="lg">Book a Chauffeur Now</Button>
                        </a>
                        <Link to="/car-rental">
                            <Button variant="secondary" size="lg">Or Browse Self-Drive</Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="city-faq">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Frequently Asked <span className="text-saffron">Questions</span></h2>
                        <p>Common questions about chauffeur service on GsTravalio.</p>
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

export default ChauffeurServices;
