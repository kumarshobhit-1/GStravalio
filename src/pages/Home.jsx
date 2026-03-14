import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import HowItWorks from '../components/home/HowItWorks';
import Services from '../components/home/Services';
import TrustBadges from '../components/home/TrustBadges';
import StatsCounter from '../components/home/StatsCounter';
import Testimonials from '../components/home/Testimonials';
import AppDownload from '../components/home/AppDownload';
import PartnerBrands from '../components/home/PartnerBrands';
import PopularCities from '../components/home/PopularCities';
import SEO from '../components/common/SEO';
import { buildFAQSchema, buildCarRentalSchema, buildLocalBusinessSchema } from '../data/seoData';

import { ChevronDown } from 'lucide-react';
import './CityPage.css';

const Home = () => {
    const [openFAQ, setOpenFAQ] = useState(null);
    const faqs = [
        {
            question: "How do I book a car or bike on GsTravalio?",
            answer: "Simply browse our fleet, select your vehicle and city, and click 'Rent Now'. Your request will be sent to the local vendor who will contact you for confirmation."
        },
        {
            question: "Is insurance included in the rental price?",
            answer: "Yes, all vehicles listed on GsTravalio come with comprehensive insurance coverage for your peace of mind."
        },
        {
            question: "What documents are required for renting?",
            answer: "You will need a valid Driving License, Aadhaar Card, or Passport. Original documents must be shown at the time of pickup."
        },
        {
            question: "Can I get the vehicle delivered to my location?",
            answer: "Yes, most of our vendors provide doorstep delivery and pickup services. You can coordinate the location directly with the vendor after booking."
        }
    ];
    return (
        <div className="home-page">
            <SEO
                title="GsTravalio — India's Smart Car & Bike Rental Marketplace"
                description="Rent cars, bikes, and chauffeur services from verified vendors across Delhi, Mumbai, Bangalore, and 50+ cities. Best prices guaranteed."
                keywords="car rental India, bike rental, self-drive car, chauffeur service, GsTravalio, rental marketplace"
                canonicalUrl="/"
                jsonLd={[
                    {
                        "@context": "https://schema.org",
                        "@type": "Organization",
                        "name": "GsTravalio",
                        "url": "https://gstravalio.com",
                        "logo": "https://gstravalio.com/gs-logo.png",
                        "description": "India's smart car & bike rental marketplace connecting travellers with verified vendors across 50+ cities.",
                        "contactPoint": {
                            "@type": "ContactPoint",
                            "telephone": "+91-9161619059",
                            "contactType": "customer service",
                            "areaServed": "IN",
                            "availableLanguage": ["English", "Hindi"]
                        },
                        "sameAs": [
                            "https://www.facebook.com/gstravalio",
                            "https://www.instagram.com/gstravalio",
                            "https://twitter.com/gstravalio",
                            "https://www.linkedin.com/company/gstravalio"
                        ]
                    },
                    {
                        "@context": "https://schema.org",
                        "@type": "WebSite",
                        "name": "GsTravalio",
                        "url": "https://gstravalio.com",
                        "potentialAction": {
                            "@type": "SearchAction",
                            "target": "https://gstravalio.com/car-rental?q={search_term_string}",
                            "query-input": "required name=search_term_string"
                        }
                    },
                    buildCarRentalSchema('India'),
                    buildLocalBusinessSchema('India'),
                    buildFAQSchema(faqs),
                ]}
            />
            <Navbar />
            <main>
                <Hero />
                <TrustBadges />
                <PartnerBrands />
                <div id="services">
                    <Services />
                </div>
                <PopularCities />
                <StatsCounter />
                <Testimonials />
                <AppDownload />

                {/* Authority SEO Block */}
                <section style={{ padding: '4rem 0', background: '#f8fafc', borderBottom: '1px solid #e2e8f0', borderTop: '1px solid #e2e8f0' }}>
                    <div className="container">
                        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                            <h2 style={{ fontSize: '1.75rem', color: 'var(--color-charcoal)', marginBottom: '1rem' }}>India's Trusted Vehicle Rental Marketplace</h2>
                            <p style={{ color: 'var(--color-gray-500)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                                GS Travalio is the most trusted rental marketplace in India. We provide premium car rental, bike rental, and chauffeur services across all major cities with doorstep delivery. Our verified vendor network ensures secure bookings, 24/7 support, and the best prices in the market. Whether you need a self-drive car in Delhi, a scooty in Goa, or a professional driver in Mumbai, GS Travalio delivers unmatched reliability and comfort.
                            </p>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="city-faq" style={{ background: '#fff' }}>
                    <div className="container">
                        <div className="city-section-header">
                            <h2>Frequently Asked <span className="text-saffron">Questions</span></h2>
                            <p>Everything you need to know about renting with GsTravalio.</p>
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
            </main>

            <Footer />
        </div>
    );
};

export default Home;
