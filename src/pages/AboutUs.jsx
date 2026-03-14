import React from 'react';
import { Target, Eye, Heart, Shield, Zap, Users, Globe, Award, Headset, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import useScrollReveal from '../hooks/useScrollReveal';
import './AboutUs.css';

const AboutUs = () => {
    const storyRef = useScrollReveal();
    const mvvRef = useScrollReveal({ threshold: 0.1 });
    const whyRef = useScrollReveal({ threshold: 0.1 });
    const teamRef = useScrollReveal();
    const opsRef = useScrollReveal({ threshold: 0.1 });

    return (
        <div className="about-page">
            <SEO
                title="About GsTravalio — India's Trusted Rental Marketplace"
                description="Learn about GsTravalio's mission to democratize vehicle rentals in India. Connecting travellers with verified vendors in 50+ cities."
                keywords="about GsTravalio, rental marketplace India, vehicle rental company, car bike rental startup"
                canonicalUrl="/about"
            />
            <Navbar />

            {/* Hero */}
            <section className="about-hero">
                <div className="container">
                    <h1>About Gs<span className="text-saffron">Travalio</span></h1>
                    <p>India's most trusted car & bike rental marketplace, connecting travellers with verified vendors nationwide.</p>
                </div>
            </section>

            <section className="about-story scroll-reveal" ref={storyRef}>
                <div className="container about-story-grid">
                    <div className="about-story-text">
                        <h2>Our <span className="text-saffron">Story</span></h2>
                        <p>
                            GsTravalio was born from a simple frustration — renting a vehicle in India was expensive, unreliable, and fragmented. Every city had different vendors with no transparency in pricing or quality.
                        </p>
                        <p>
                            We set out to change that. GsTravalio is a technology-enabled marketplace that connects travellers with verified rental vendors across India. We don't own vehicles — we empower local rental businesses with technology, visibility, and trust.
                        </p>
                        <p>
                            From Shahjahanpur to the metros, our mission is to make personal mobility accessible, affordable, and trustworthy for every Indian.
                        </p>
                    </div>
                    <div className="about-story-visual">
                        <p className="big-quote">"We believe every Indian deserves a smooth, affordable ride — no matter where they are."</p>
                        <p className="quote-author">— Brijesh Kumar, Founder</p>
                    </div>
                </div>
            </section>

            {/* Mission / Vision / Values */}
            <section className="mvv-section">
                <div className="container">
                    <div className="city-section-header" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                        <h2>What Drives <span className="text-saffron">Us</span></h2>
                    </div>
                    <div className="mvv-grid scroll-reveal scroll-reveal-children" ref={mvvRef}>
                        <div className="mvv-card">
                            <div className="mvv-icon"><Target size={28} /></div>
                            <h3>Our Mission</h3>
                            <p>To democratize vehicle rentals in India by building a transparent, tech-enabled marketplace that benefits both customers and vendors.</p>
                        </div>
                        <div className="mvv-card">
                            <div className="mvv-icon"><Eye size={28} /></div>
                            <h3>Our Vision</h3>
                            <p>To become India's #1 rental marketplace, serving 100+ cities and enabling seamless mobility for millions of Indians.</p>
                        </div>
                        <div className="mvv-card">
                            <div className="mvv-icon"><Heart size={28} /></div>
                            <h3>Our Values</h3>
                            <p>Trust, transparency, and technology. We verify every vendor, ensure fair pricing, and build tools that make renting effortless.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why GsTravalio */}
            <section className="why-section">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                        <h2>Why Choose Gs<span className="text-saffron">Travalio</span></h2>
                    </div>
                    <div className="why-grid scroll-reveal scroll-reveal-children" ref={whyRef}>
                        <div className="why-card">
                            <div className="why-icon"><Shield size={22} /></div>
                            <div>
                                <h4>Verified Vendors Only</h4>
                                <p>Every vendor goes through a multi-step verification process including document checks and quality audits.</p>
                            </div>
                        </div>
                        <div className="why-card">
                            <div className="why-icon"><Zap size={22} /></div>
                            <div>
                                <h4>Instant Booking</h4>
                                <p>No more phone calls. Book vehicles instantly through our platform with real-time availability.</p>
                            </div>
                        </div>
                        <div className="why-card">
                            <div className="why-icon"><Globe size={22} /></div>
                            <div>
                                <h4>Pan-India Coverage</h4>
                                <p>Available in 50+ cities and growing. One platform for all your rental needs across India.</p>
                            </div>
                        </div>
                        <div className="why-card">
                            <div className="why-icon"><Award size={22} /></div>
                            <div>
                                <h4>Best Price Guarantee</h4>
                                <p>Compare prices from multiple vendors. We ensure competitive, transparent pricing with no hidden fees.</p>
                            </div>
                        </div>
                        <div className="why-card">
                            <div className="why-icon"><Headset size={22} /></div>
                            <div>
                                <h4>24/7 Support</h4>
                                <p>Our customer support team is available round the clock to assist with bookings and emergencies.</p>
                            </div>
                        </div>
                        <div className="why-card">
                            <div className="why-icon"><TrendingUp size={22} /></div>
                            <div>
                                <h4>Vendor Growth Partner</h4>
                                <p>We help local rental businesses grow with technology, marketing support, and a wider customer base.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Founder */}
            <section className="team-section scroll-reveal" ref={teamRef}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                        <h2>Meet the <span className="text-saffron">Founder</span></h2>
                    </div>
                    <div className="team-card founder-card">
                        <div className="team-avatar founder-avatar">BK</div>
                        <h3>Brijesh Kumar</h3>
                        <p className="team-title">Main Director & Founder</p>
                        <p>
                            A visionary leader and the driving force behind GsTravalio. Brijesh founded the company with a bold mission — to transform India's fragmented rental industry into a transparent, tech-enabled marketplace that benefits both customers and vendors across the nation.
                        </p>
                    </div>
                </div>
            </section>

            {/* Operations Team */}
            <section className="ops-team-section">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                        <h2>Our <span className="text-saffron">Team</span></h2>
                        <p style={{ color: 'var(--color-gray-500)', maxWidth: 550, margin: '0.5rem auto 0' }}>
                            The passionate people powering India's smartest rental marketplace.
                        </p>
                    </div>
                    <div className="ops-team-grid scroll-reveal scroll-reveal-children" ref={opsRef}>
                        <div className="ops-team-card">
                            <div className="team-avatar">GK</div>
                            <h3>Gaurav Kumar</h3>
                            <p className="team-title">Director & Digital Marketing Specialist</p>
                            <p>Committed to revolutionizing the Indian rental marketplace through technological innovation and transparency.</p>
                        </div>
                        <div className="ops-team-card">
                            <div className="team-avatar">AP</div>
                            <h3>Ajay Pal</h3>
                            <p className="team-title">Operations Executive</p>
                            <p>Ensuring every vendor on our platform maintains the highest standards of reliability and vehicle maintenance.</p>
                        </div>
                        <div className="ops-team-card">
                            <div className="team-avatar">VK</div>
                            <h3>Vineet Kumar</h3>
                            <p className="team-title">Legal Compliance</p>
                            <p>Building cross-country strategic partnerships to significantly expand our fleet and city coverage across India.</p>
                        </div>
                        <div className="ops-team-card">
                            <div className="team-avatar">GS</div>
                            <h3>Gyanendra Singh</h3>
                            <p className="team-title">Sales Manager</p>
                            <p>Strong expertise in customer handling, business development, and driving revenue growth. Plays a key role in managing sales operations and building client relationships.</p>
                        </div>
                        <div className="ops-team-card">
                            <div className="team-avatar">VS</div>
                            <h3>Vipin Soni</h3>
                            <p className="team-title">Financer & Investor</p>
                            <p>Brings valuable experience in financial planning and investment management. His support plays a key role in strengthening the company's growth and long-term stability.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="about-cta">
                <div className="container">
                    <h2>Ready to Join the <span className="text-saffron">Journey</span>?</h2>
                    <p>Whether you're a traveller or a vehicle owner, GsTravalio has something for you.</p>
                    <div className="about-cta-actions">
                        <Link to="/car-rental"><Button variant="saffron" size="lg">Explore Cars</Button></Link>
                        <Link to="/become-vendor"><Button variant="secondary" size="lg">Become a Vendor</Button></Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default AboutUs;
