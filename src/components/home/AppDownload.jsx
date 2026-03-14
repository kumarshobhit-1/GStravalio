import React from 'react';
import { Smartphone, Check, Search } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';
import '../common/ScrollReveal.css';
import './AppDownload.css';

const AppDownload = () => {
    const textRef = useScrollReveal();
    const visualRef = useScrollReveal({ threshold: 0.1 });

    return (
        <section className="app-download-section">
            <div className="container app-download-content">
                <div className="app-download-text scroll-reveal" ref={textRef}>
                    <span className="coming-soon-badge">
                        <Smartphone size={14} /> Coming Soon
                    </span>
                    <h2>Gs<span className="text-saffron">Travalio</span> App<br />At Your Fingertips</h2>
                    <p>Book vehicles, track your rides, manage bookings, and connect with vendors — all from your phone. Our mobile app is launching soon!</p>

                    <div className="app-features-list">
                        <div className="app-feature-item"><Check size={18} /> Instant vehicle booking & tracking</div>
                        <div className="app-feature-item"><Check size={18} /> Real-time vendor communication</div>
                        <div className="app-feature-item"><Check size={18} /> Exclusive app-only discounts</div>
                        <div className="app-feature-item"><Check size={18} /> Push notifications for deals</div>
                    </div>

                    <div className="store-badges">
                        <a href="#" className="store-badge">
                            <span className="store-icon">▶</span>
                            <div>
                                <span className="store-text">GET IT ON</span>
                                <div className="store-name">Google Play</div>
                            </div>
                        </a>
                        <a href="#" className="store-badge">
                            <span className="store-icon">🍎</span>
                            <div>
                                <span className="store-text">Download on the</span>
                                <div className="store-name">App Store</div>
                            </div>
                        </a>
                    </div>
                </div>

                <div className="app-download-visual scroll-reveal" ref={visualRef}>
                    <div className="phone-mockup">
                        <div className="phone-notch"></div>
                        <div className="phone-screen">
                            <div className="phone-header">
                                <div className="phone-logo">Gs<span style={{ color: 'var(--color-saffron)' }}>Travalio</span></div>
                                <div className="phone-search">
                                    <Search size={12} /> Search vehicles in your city...
                                </div>
                            </div>
                            <div className="phone-body">
                                <div className="phone-card">
                                    <div className="phone-card-img"></div>
                                    <div className="phone-card-text">
                                        <h5>Hyundai Creta</h5>
                                        <p>₹2,500/day</p>
                                    </div>
                                </div>
                                <div className="phone-card">
                                    <div className="phone-card-img"></div>
                                    <div className="phone-card-text">
                                        <h5>Royal Enfield 350</h5>
                                        <p>₹800/day</p>
                                    </div>
                                </div>
                                <div className="phone-card">
                                    <div className="phone-card-img"></div>
                                    <div className="phone-card-text">
                                        <h5>Mahindra Thar</h5>
                                        <p>₹4,000/day</p>
                                    </div>
                                </div>
                                <div className="phone-card">
                                    <div className="phone-card-img"></div>
                                    <div className="phone-card-text">
                                        <h5>Honda Activa 6G</h5>
                                        <p>₹400/day</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AppDownload;
