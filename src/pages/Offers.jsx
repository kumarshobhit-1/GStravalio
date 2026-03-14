import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import './Offers.css';

const Offers = () => {
    return (
        <div className="offers-page coming-soon-page">
            <SEO
                title="Offers Coming Soon — GsTravalioDeals"
                description="Our exclusive deals and offers section is coming soon. Stay tuned for the best rental discounts in India."
                canonicalUrl="/offers"
            />
            <Navbar />

            <main className="coming-soon-container">
                <div className="coming-soon-box">
                    <div className="coming-soon-icon">🔥</div>
                    <h1>Coming Soon</h1>
                    <p>This feature will be available soon. We're crafting the best deals for your next journey.</p>
                    <Link to="/">
                        <Button variant="saffron" size="lg" className="back-btn">
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Offers;
