import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import './NotFound.css';

const NotFound = () => {
    return (
        <div className="not-found-page">
            <SEO
                title="404 — Page Not Found | GsTravalio"
                description="Oops! The page you're looking for doesn't exist. Head back home or browse our fleet."
                canonicalUrl="/404"
            />
            <Navbar />

            <div className="not-found-content">
                {/* Animated scene */}
                <div className="scene-wrapper">
                    <div className="cloud cloud-1">☁️</div>
                    <div className="cloud cloud-2">☁️</div>
                    <div className="cloud cloud-3">☁️</div>

                    <div className="road">
                        <div className="road-line" />
                        <div className="road-line" />
                        <div className="road-line" />
                    </div>

                    <div className="floating-car">🚗</div>
                    <div className="floating-pin"><MapPin size={28} /></div>
                </div>

                <div className="not-found-code">404</div>
                <h1 className="not-found-title">Wrong Turn, Traveller!</h1>
                <p className="not-found-text">
                    Looks like this road doesn't exist on our map.<br />
                    Let's get you back on track.
                </p>

                <div className="not-found-actions">
                    <Link to="/"><Button variant="saffron" size="lg">Go Home</Button></Link>
                    <Link to="/car-rental"><Button variant="secondary" size="lg">Browse Cars</Button></Link>
                </div>

                <div className="not-found-links">
                    <Link to="/contact">Contact Us</Link>
                    <Link to="/faq">FAQ</Link>
                    <Link to="/blog">Blog</Link>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default NotFound;
