import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import AuthRequiredCard from '../components/common/AuthRequiredCard';
import SEO from '../components/common/SEO';
import { useToast } from '../components/common/ToastContext';
import { useAuth } from '../context/AuthContext';
import { submitForm } from '../services/formService';
import { CheckCircle, ArrowRight, Shield, TrendingUp, Globe, Loader } from 'lucide-react';

const BecomeVendor = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [formData, setFormData] = useState({
        businessName: '',
        contactPerson: '',
        email: '',
        phone: '',
        city: '',
        fleetSize: '',
        vehicleTypes: []
    });

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!user) return;

        setFormData((prev) => ({
            ...prev,
            businessName: prev.businessName || user.displayName || '',
            contactPerson: prev.contactPerson || user.displayName || '',
            email: prev.email || user.email || '',
            phone: prev.phone || user.phoneNumber || '',
        }));
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            showToast('Please login to register as a vendor.', 'error');
            navigate('/login', { state: { from: '/become-vendor' } });
            return;
        }

        setLoading(true);
        try {
            const result = await submitForm('vendors', formData);
            if (result.success) {
                setSubmitted(true);
                showToast('Vendor registration submitted successfully!', 'success');
            } else {
                showToast(result.message, 'error');
            }
        } catch {
            showToast('Something went wrong. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckbox = (type) => {
        setFormData(prev => ({
            ...prev,
            vehicleTypes: prev.vehicleTypes.includes(type)
                ? prev.vehicleTypes.filter(t => t !== type)
                : [...prev.vehicleTypes, type]
        }));
    };

    if (submitted) {
        return (
            <div className="become-vendor-success">
                <SEO
                    title="Application Received — GsTravalio Vendor"
                    description="Your vendor registration has been received. Our team will contact you within 24-48 hours."
                    canonicalUrl="/become-vendor"
                />
                <Navbar />
                <main className="container section-padding text-center">
                    <div className="success-card shadow-lg" style={{ padding: '4rem', background: 'white', borderRadius: '12px', maxWidth: '600px', margin: '8rem auto' }}>
                        <CheckCircle size={64} className="text-saffron" style={{ marginBottom: '2rem' }} />
                        <h1 className="text-primary">Application Received!</h1>
                        <p style={{ fontSize: '1.25rem', color: '#666', marginBottom: '2rem' }}>
                            Thank you for applying to be a GsTravalio partner. Our vendor onboarding team will review your application and contact you within 24-48 hours.
                        </p>
                        <Button variant="primary" onClick={() => setSubmitted(false)}>Back to Home</Button>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="become-vendor-page">
            <SEO
                title="Become a Vendor — List Your Vehicles on GsTravalio"
                description="Join India's fastest-growing rental marketplace. List your cars and bikes, get more bookings, and grow your revenue with GsTravalio."
                keywords="become vendor GsTravalio, list vehicle for rent, rental partner India, vehicle listing"
                canonicalUrl="/become-vendor"
            />
            <Navbar />

            {/* Hero Section */}
            <section className="bg-deep-blue text-white" style={{ padding: '10rem 0 6rem' }}>
                <div className="container text-center">
                    <h1 style={{ color: 'white', fontSize: '3.5rem', marginBottom: '1.5rem' }}>
                        Grow Your Rental Business with <span className="text-saffron">GsTravalio</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '800px', margin: '0 auto' }}>
                        Join India's premium rental marketplace. Connect with thousands of customers, manage bookings easily, and scale your business nationwide.
                    </p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
                    {/* Info Side */}
                    <div className="vendor-benefits">
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Why Partner with Us?</h2>

                        <div className="benefit-item" style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
                            <div style={{ background: 'rgba(6, 78, 59, 0.05)', padding: '1rem', borderRadius: '50%', height: 'fit-content' }}>
                                <TrendingUp className="text-primary" />
                            </div>
                            <div>
                                <h3>More Bookings</h3>
                                <p>Access a massive customer base looking for self-drive and chauffeur services across India.</p>
                            </div>
                        </div>

                        <div className="benefit-item" style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
                            <div style={{ background: 'rgba(6, 78, 59, 0.05)', padding: '1rem', borderRadius: '50%', height: 'fit-content' }}>
                                <Shield className="text-primary" />
                            </div>
                            <div>
                                <h3>Secure Payments</h3>
                                <p>Reliable payout system. We handle the payment processing so you can focus on operations.</p>
                            </div>
                        </div>

                        <div className="benefit-item" style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
                            <div style={{ background: 'rgba(6, 78, 59, 0.05)', padding: '1rem', borderRadius: '50%', height: 'fit-content' }}>
                                <Globe className="text-primary" />
                            </div>
                            <div>
                                <h3>Pan India Exposure</h3>
                                <p>Get listed in major cities and airport locations, attracting travelers from all over the country.</p>
                            </div>
                        </div>

                        <div className="commission-box shadow-md" style={{ background: '#F9FAFB', padding: '2rem', borderRadius: '12px', borderLeft: '4px solid #FF9933' }}>
                            <h3>Simple Commission Model</h3>
                            <p>No upfront listing fees. We only earn when you earn. Flexible plans based on your fleet size.</p>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="vendor-form-container shadow-lg" style={{ background: 'white', padding: '3rem', borderRadius: '12px' }}>
                        <h3>Registration Form</h3>
                        <p style={{ marginBottom: '2rem', color: '#666' }}>Fill out the details below to start your journey.</p>

                        {!user ? (
                            <AuthRequiredCard
                                title="Login Required for Vendor Registration"
                                description="Please login first to register your business as a verified vendor on GsTravalio."
                                ctaLabel="Login to Register"
                                fromPath="/become-vendor"
                            />
                        ) : (
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Business/Name</label>
                                <input
                                    type="text"
                                    name="businessName"
                                    value={formData.businessName}
                                    onChange={handleChange}
                                    placeholder="Enter business or your full name"
                                    required
                                    style={{ width: '100%', padding: '0.875rem', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                                />
                            </div>

                            <div className="grid-cols-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="info@yourcompany.com"
                                        required
                                        style={{ width: '100%', padding: '0.875rem', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 00000 00000"
                                        required
                                        style={{ width: '100%', padding: '0.875rem', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>City of Operation</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="e.g. Lucknow, Delhi, Mumbai"
                                    required
                                    style={{ width: '100%', padding: '0.875rem', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                                />
                            </div>

                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Fleet Size</label>
                                <select
                                    name="fleetSize"
                                    value={formData.fleetSize}
                                    onChange={handleChange}
                                    required
                                    style={{ width: '100%', padding: '0.875rem', border: '1px solid #E5E7EB', borderRadius: '8px', background: 'white' }}
                                >
                                    <option value="">Select fleet size</option>
                                    <option value="1-5">1-5 Vehicles</option>
                                    <option value="6-15">6-15 Vehicles</option>
                                    <option value="16-50">16-50 Vehicles</option>
                                    <option value="50+">50+ Vehicles</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 600 }}>Vehicle Types (Select all that apply)</label>
                                <div style={{ display: 'flex', gap: '1.5rem' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <input type="checkbox" checked={formData.vehicleTypes.includes('Cars')} onChange={() => handleCheckbox('Cars')} /> Cars
                                    </label>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <input type="checkbox" checked={formData.vehicleTypes.includes('Bikes')} onChange={() => handleCheckbox('Bikes')} /> Bikes
                                    </label>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <input type="checkbox" checked={formData.vehicleTypes.includes('Chauffeurs')} onChange={() => handleCheckbox('Chauffeurs')} /> Chauffeurs
                                    </label>
                                </div>
                            </div>

                            <Button variant="saffron" className="full-width" size="lg" type="submit" disabled={loading}>
                                {loading ? (
                                    <><Loader size={18} className="spin-icon" style={{ marginRight: '0.5rem', animation: 'spin 1s linear infinite' }} /> Submitting...</>
                                ) : (
                                    <>Register Now <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} /></>
                                )}
                            </Button>

                            <p style={{ fontSize: '0.8rem', color: '#888', textAlign: 'center' }}>
                                By registering, you agree to our <a href="/vendor-agreement" className="text-primary">Vendor Agreement</a>.
                            </p>
                        </form>
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default BecomeVendor;
