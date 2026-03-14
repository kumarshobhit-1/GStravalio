import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content-grid">
                {/* 1. Branding */}
                <div className="footer-col footer-col-brand">
                    <img src="/logo.png" alt="GsTravalio" className="footer-image-logo" />
                    <p className="footer-description-left">
                        India's trusted car & bike rental marketplace. Verified vendors and premium experiences across 50+ cities.
                    </p>
                    <div className="footer-social-left">
                        <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
                        <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
                        <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
                        <a href="#" aria-label="Linkedin"><Linkedin size={18} /></a>
                    </div>
                </div>

                {/* 2. Marketplace */}
                <div className="footer-col">
                    <h3>Marketplace</h3>
                    <ul className="footer-links-list">
                        <li><Link to="/car-rental">Car Rentals</Link></li>
                        <li><Link to="/bike-rental">Bike Rentals</Link></li>
                        <li><Link to="/chauffeur">Chauffeur Services</Link></li>
                        <li><Link to="/offers">Latest Offers 🔥</Link></li>
                        <li><Link to="/city/delhi">Top Cities</Link></li>
                    </ul>
                </div>

                {/* 3. Company */}
                <div className="footer-col">
                    <h3>Company</h3>
                    <ul className="footer-links-list">
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                        <li><Link to="/blog">Our Blog</Link></li>
                        <li><Link to="/become-vendor">Become a Vendor</Link></li>
                        <li><Link to="/safety">Safety & Trust</Link></li>
                        <li><Link to="/faq">Help & FAQ</Link></li>
                    </ul>
                </div>

                {/* 4. Support & Legal */}
                <div className="footer-col">
                    <h3>Legal</h3>
                    <ul className="footer-links-list">
                        <li><Link to="/terms">Terms & Conditions</Link></li>
                        <li><Link to="/privacy">Privacy Policy</Link></li>
                        <li><Link to="/refund">Refund Policy</Link></li>
                        <li><Link to="/vendor-agreement">Vendor Agreement</Link></li>
                        <li><Link to="/disclaimer">Disclaimer</Link></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom-line">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} GS Travalio. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
