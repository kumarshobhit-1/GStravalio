import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Car, Bike, UserCheck, Phone, Mail, User, Calendar, MapPin, Send, Loader, CheckCircle, ChevronDown, ArrowRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import AuthRequiredCard from '../components/common/AuthRequiredCard';
import SEO from '../components/common/SEO';
import { useToast } from '../components/common/ToastContext';
import { useAuth } from '../context/AuthContext';
import { submitForm } from '../services/formService';
import { leadKeywords, getLeadBySlug, allCities, leadFAQs, buildTravelAgencySchema, buildCarRentalSchema, buildFAQSchema } from '../data/seoData';
import { generateLeadReviews, buildReviewSchema } from '../utils/reviewGenerator';
import ReviewSection from '../components/common/ReviewSection';
import './CityPage.css';

const LeadPage = () => {
    const { keyword } = useParams();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const { user } = useAuth();
    const [openFAQ, setOpenFAQ] = useState(null);
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [vehicleType, setVehicleType] = useState('Car');
    const getDefaultFormData = () => ({
        name: user?.displayName || '',
        phone: user?.phoneNumber || '',
        email: user?.email || '',
        city: '',
        deliveryLocation: '',
        pickupDate: '',
        dropDate: '',
    });
    const [formData, setFormData] = useState(getDefaultFormData);
    const today = new Date().toISOString().split('T')[0];

    const lead = getLeadBySlug(keyword);
    const formatTitle = (slug) => slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const title = lead?.title || formatTitle(keyword || 'Car Rental');
    const cityName = lead?.city || 'India';
    const description = lead?.description || `Find the best ${title.toLowerCase()} options from verified vendors on GsTravalio. Best prices, transparent booking.`;

    const faqs = leadFAQs(title);
    const leadReviews = generateLeadReviews(keyword || 'car-rental');
    const jsonLd = [
        buildTravelAgencySchema(),
        buildCarRentalSchema(cityName),
        buildFAQSchema(faqs),
        buildReviewSchema(title, 'Product', leadReviews),
    ];

    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

    useEffect(() => {
        if (!user) return;

        setFormData((prev) => ({
            ...prev,
            name: prev.name || user.displayName || '',
            phone: prev.phone || user.phoneNumber || '',
            email: prev.email || user.email || '',
        }));
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            showToast('Please login to book a vehicle', 'error');
            navigate('/login', { state: { from: `/lead/${keyword || ''}` } });
            return;
        }

        setLoading(true);
        try {
            const result = await submitForm('bookings', {
                vehicle_type: vehicleType,
                full_name: formData.name,
                phone_number: formData.phone,
                email: formData.email,
                city: formData.city || cityName,
                delivery_location: formData.deliveryLocation,
                pickup_date: formData.pickupDate,
                drop_date: formData.dropDate,
                source: `Lead: ${keyword}`,
            });
            if (result.success) {
                setSubmitted(true);
                showToast('Booking request submitted successfully!', 'success');
            } else {
                showToast(result.message, 'error');
            }
        } catch {
            showToast('Something went wrong. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="city-page">
            <SEO title={`${title} | GsTravalio`} description={description} canonicalUrl={`/lead/${keyword}`} jsonLd={jsonLd}
                keywords={`${keyword?.replace(/-/g, ' ')}, ${title}, GsTravalio`}
            />
            <Navbar />

            {/* Hero */}
            <section className="city-hero">
                <div className="container city-hero-content">
                    <span className="city-label">📍 {cityName} • Verified Vendors</span>
                    <h1>{title.split(' ').slice(0, -1).join(' ')} <span className="text-saffron">{title.split(' ').slice(-1)}</span></h1>
                    <p>{description}</p>
                </div>
            </section>

            {/* Booking Form */}
            <section className="city-services" style={{ padding: '3rem 0' }}>
                <div className="container">
                    <div className="city-section-header">
                        <h2>Book Your <span className="text-saffron">Ride</span></h2>
                        <p>Fill the form below and our team will contact you shortly.</p>
                    </div>
                    <div style={{ maxWidth: 700, margin: '0 auto', background: '#fff', padding: '2rem', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                        {!user ? (
                            <AuthRequiredCard
                                title="Login Required for Booking"
                                description={`Please login to request ${title.toLowerCase()} bookings on GsTravalio.`}
                                ctaLabel="Login to Continue"
                                fromPath={`/lead/${keyword || ''}`}
                            />
                        ) : submitted ? (
                            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                                <CheckCircle size={56} style={{ color: 'var(--color-deep-blue)', marginBottom: '1rem' }} />
                                <h2>Thank You!</h2>
                                <p style={{ color: 'var(--color-gray-500)', margin: '0.5rem 0 1.5rem' }}>
                                    Booking request submitted successfully. Our team will contact you shortly.
                                </p>
                                <Button variant="saffron" onClick={() => { setSubmitted(false); setFormData(getDefaultFormData()); }}>
                                    Book Another Vehicle
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                {/* Vehicle Type Tabs */}
                                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                                    {[{ t: 'Car', I: Car }, { t: 'Bike', I: Bike }, { t: 'Chauffeur', I: UserCheck }].map(({ t, I }) => (
                                        <button type="button" key={t} onClick={() => setVehicleType(t)}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1rem',
                                                borderRadius: 'var(--border-radius-md)', border: vehicleType === t ? '2px solid var(--color-saffron)' : '1px solid var(--color-gray-200)',
                                                background: vehicleType === t ? 'rgba(255,157,0,0.1)' : '#fff', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
                                                color: vehicleType === t ? 'var(--color-saffron)' : 'var(--color-charcoal)',
                                            }}>
                                            <I size={16} /> {t}
                                        </button>
                                    ))}
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--color-deep-blue)' }}><User size={14} /> Full Name</label>
                                        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" required style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--color-gray-200)', borderRadius: 'var(--border-radius-md)', fontSize: '0.9rem' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--color-deep-blue)' }}><Phone size={14} /> Phone</label>
                                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 00000 00000" required style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--color-gray-200)', borderRadius: 'var(--border-radius-md)', fontSize: '0.9rem' }} />
                                    </div>
                                    <div style={{ gridColumn: 'span 2' }}>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--color-deep-blue)' }}><Mail size={14} /> Email</label>
                                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--color-gray-200)', borderRadius: 'var(--border-radius-md)', fontSize: '0.9rem' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--color-deep-blue)' }}><MapPin size={14} /> City</label>
                                        <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder={cityName} required style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--color-gray-200)', borderRadius: 'var(--border-radius-md)', fontSize: '0.9rem' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--color-deep-blue)' }}><MapPin size={14} /> Delivery Location</label>
                                        <input type="text" name="deliveryLocation" value={formData.deliveryLocation} onChange={handleChange} placeholder="Delivery address" style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--color-gray-200)', borderRadius: 'var(--border-radius-md)', fontSize: '0.9rem' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--color-deep-blue)' }}><Calendar size={14} /> Pickup Date</label>
                                        <input type="date" name="pickupDate" min={today} value={formData.pickupDate} onChange={handleChange} required style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--color-gray-200)', borderRadius: 'var(--border-radius-md)', fontSize: '0.9rem' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--color-deep-blue)' }}><Calendar size={14} /> Drop Date</label>
                                        <input type="date" name="dropDate" min={formData.pickupDate || today} value={formData.dropDate} onChange={handleChange} required style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--color-gray-200)', borderRadius: 'var(--border-radius-md)', fontSize: '0.9rem' }} />
                                    </div>
                                </div>
                                <div style={{ marginTop: '1.5rem' }}>
                                    <Button variant="saffron" type="submit" disabled={loading} style={{ width: '100%' }}>
                                        {loading ? <><Loader size={20} style={{ animation: 'spin 1s linear infinite' }} /> Submitting...</> : <><Send size={20} /> Request Booking</>}
                                    </Button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            {/* SEO Content */}
            <section className="city-services" style={{ background: 'var(--color-gray-100)' }}>
                <div className="container">
                    <div className="city-section-header">
                        <h2>Why Choose <span className="text-saffron">GsTravalio</span>?</h2>
                    </div>
                    <div className="city-services-grid">
                        <div className="city-service-card">
                            <div className="service-icon"><Car size={28} /></div>
                            <h3>Verified Vendors</h3>
                            <p>Every vendor is background-checked. Every vehicle is inspected for safety and quality.</p>
                        </div>
                        <div className="city-service-card">
                            <div className="service-icon"><MapPin size={28} /></div>
                            <h3>Pan-India Coverage</h3>
                            <p>Available in 50+ cities across India. Book from anywhere, drive everywhere.</p>
                        </div>
                        <div className="city-service-card">
                            <div className="service-icon"><UserCheck size={28} /></div>
                            <h3>Best Prices</h3>
                            <p>Compare prices from multiple vendors. Transparent pricing, no hidden fees.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="city-faq">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Frequently Asked <span className="text-saffron">Questions</span></h2>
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

            {/* Reviews */}
            <ReviewSection reviews={leadReviews} title={<>Customer <span className="text-saffron">Reviews</span></>} />

            {/* Related Lead Pages */}
            <section className="all-cities">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Related <span className="text-saffron">Searches</span></h2>
                    </div>
                    <div className="cities-grid">
                        {leadKeywords.filter(l => l.slug !== keyword).slice(0, 8).map(l => (
                            <Link key={l.slug} to={`/lead/${l.slug}`} className="city-link-card">
                                <Car size={16} /> {l.title}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default LeadPage;
