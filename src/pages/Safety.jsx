import React from 'react';
import { Shield, CheckCircle, FileCheck, UserCheck, Car, Headset, AlertTriangle, Phone, Lock, Eye, ClipboardCheck, BadgeCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import './Safety.css';

const measures = [
    { icon: <Shield size={26} />, title: 'Verified Vendors Only', description: 'Every vendor undergoes a thorough background check including Aadhaar, PAN, business registration, and address verification.' },
    { icon: <Car size={26} />, title: 'Vehicle Quality Checks', description: 'Vehicles must pass a quality audit with up-to-date RC, insurance, PUC certificate, and physical condition review.' },
    { icon: <Lock size={26} />, title: 'Secure Payments', description: 'All payments are encrypted with SSL and processed through PCI-compliant gateways. Escrow system protects your money.' },
    { icon: <Eye size={26} />, title: 'Transparent Pricing', description: 'No hidden fees. All charges including GST, fuel policy, and extra km charges are displayed upfront before booking.' },
    { icon: <Headset size={26} />, title: '24/7 Support', description: 'Our dedicated support team is always available via phone, email, and WhatsApp for any emergencies or queries.' },
    { icon: <AlertTriangle size={26} />, title: 'Incident Response', description: 'In case of any accidents or breakdowns, our rapid response team coordinates with the vendor and provides immediate assistance.' },
];

const vendorChecks = [
    { icon: <FileCheck size={18} />, title: 'Document Verification', desc: 'Aadhaar, PAN, business license, and RC of all vehicles verified by our team.' },
    { icon: <BadgeCheck size={18} />, title: 'Insurance Validation', desc: 'Every listed vehicle must have valid, comprehensive insurance coverage.' },
    { icon: <ClipboardCheck size={18} />, title: 'Quality Inspection', desc: 'Vehicles must meet our condition standards for cleanliness, maintenance, and safety.' },
    { icon: <UserCheck size={18} />, title: 'Driver Background Check', desc: 'Chauffeurs undergo police verification, license validation, and driving skills assessment.' },
    { icon: <CheckCircle size={18} />, title: 'Customer Rating System', desc: 'Vendors with ratings below 3.5 are flagged, reviewed, and may be removed from the platform.' },
];

const Safety = () => {
    return (
        <div className="safety-page">
            <SEO
                title="Safety & Trust — GsTravalio Verified Rentals"
                description="Learn how GsTravalio ensures safe, verified vehicle rentals with vendor checks, secure payments, transparent pricing, and 24/7 support."
                keywords="safe car rental India, verified vendors, secure payment rental, GsTravalio safety"
                canonicalUrl="/safety"
            />
            <Navbar />

            <section className="safety-hero">
                <div className="container">
                    <h1>Safety & <span className="text-saffron">Trust</span></h1>
                    <p>Your safety is our top priority. Here's how we ensure every ride is secure and trustworthy.</p>
                </div>
            </section>

            <section className="safety-intro">
                <div className="container">
                    <p>
                        At GsTravalio, we've built our platform on trust. Every vendor, vehicle, and transaction goes through multiple layers of verification.
                        We believe that a safe marketplace is a successful marketplace — for both customers and vendors.
                    </p>
                </div>
            </section>

            <section className="safety-measures">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                        <h2>Our Safety <span className="text-saffron">Standards</span></h2>
                    </div>
                    <div className="measures-grid">
                        {measures.map((m, i) => (
                            <div key={i} className="measure-card">
                                <div className="measure-icon">{m.icon}</div>
                                <h3>{m.title}</h3>
                                <p>{m.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="vendor-checks">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                        <h2>Vendor Verification <span className="text-saffron">Process</span></h2>
                    </div>
                    <div className="checks-list">
                        {vendorChecks.map((c, i) => (
                            <div key={i} className="check-item">
                                <div className="check-icon">{c.icon}</div>
                                <div>
                                    <h4>{c.title}</h4>
                                    <p>{c.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="safety-emergency">
                <div className="container">
                    <h2>🚨 Emergency Support</h2>
                    <p>If you face any issue during your ride, reach out immediately. We're here to help 24/7.</p>
                    <div className="emergency-numbers">
                        <div className="emergency-item"><Phone size={16} /> +91 9161619059</div>
                        <div className="emergency-item"><Phone size={16} /> Emergency: 112</div>
                        <div className="emergency-item"><Headset size={16} /> support@gstravalio.com</div>
                    </div>
                </div>
            </section>

            <section className="safety-cta">
                <div className="container">
                    <h2>Ready to Book with <span className="text-saffron">Confidence</span>?</h2>
                    <p>Every ride on GsTravalio is backed by our safety guarantee.</p>
                    <Link to="/car-rental"><Button variant="saffron" size="lg">Browse Verified Vehicles</Button></Link>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Safety;
