import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Calendar, Car, Bike, UserCheck, User, Phone, Mail, Loader, CheckCircle, Send } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import AuthRequiredCard from '../common/AuthRequiredCard';
import { useToast } from '../common/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { submitForm } from '../../services/formService';
import './Hero.css';



/* ── Hero Component ──────────────────────────────────────────── */
const Hero = () => {
    const { showToast } = useToast();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [vehicleType, setVehicleType] = useState('Car');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const bookingFormRef = useRef(null);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        city: '',
        deliveryLocation: '',
        pickupDate: '',
        dropDate: '',
    });
    const today = new Date().toISOString().split('T')[0];

    useEffect(() => {
        if (!user) return;

        setFormData((prev) => ({
            ...prev,
            name: prev.name || user.displayName || '',
            phone: prev.phone || user.phoneNumber || '',
            email: prev.email || user.email || '',
        }));
    }, [user]);



    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => {
            const next = { ...prev, [name]: value };
            // If pickup moves ahead of selected drop, clear drop to avoid invalid range.
            if (name === 'pickupDate' && next.dropDate && next.dropDate < value) {
                next.dropDate = '';
            }
            return next;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.pickupDate < today) {
            showToast('Pickup date cannot be in the past.', 'error');
            return;
        }
        if (formData.dropDate < formData.pickupDate) {
            showToast('Drop date cannot be before pickup date.', 'error');
            return;
        }

        if (!user) {
            showToast('Please login to book a vehicle', 'error');
            navigate('/login', { state: { from: '/#booking' } });
            return;
        }
        setLoading(true);
        try {
            const result = await submitForm('bookings', {
                vehicle_type: vehicleType,
                full_name: formData.name,
                phone_number: formData.phone,
                email: formData.email,
                city: formData.city,
                delivery_location: formData.deliveryLocation,
                pickup_date: formData.pickupDate,
                drop_date: formData.dropDate,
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

    const handleReset = () => {
        setSubmitted(false);
        setFormData({
            name: user?.displayName || '',
            phone: user?.phoneNumber || '',
            email: user?.email || '',
            city: '',
            deliveryLocation: '',
            pickupDate: '',
            dropDate: '',
        });
    };

    const openBookingForm = () => {
        if (!user) {
            showToast('Please login to book a vehicle', 'error');
            navigate('/login', { state: { from: '/#booking' } });
            return;
        }

        setIsFormOpen(true);
        requestAnimationFrame(() => {
            bookingFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    };

    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <div className="hero-text">
                    <h1>India's Smart Car & Bike <span className="text-saffron">Rental Marketplace</span></h1>
                    <p>Book Anywhere in India. Travel Without Limits. Verified Vendors, Best Prices.</p>
                    <div className="hero-ctas">
                        <Button type="button" variant="saffron" size="lg" onClick={openBookingForm}>Rent Now</Button>
                        <Link to="/become-vendor">
                            <Button variant="outline-white" size="lg">Become a Vendor</Button>
                        </Link>
                    </div>
                </div>

                <form className="booking-engine" id="booking" onSubmit={handleSubmit} ref={bookingFormRef}>
                    {!user ? (
                        <div className="booking-engine-collapsed">
                            <h3>Need a quick booking?</h3>
                            <p>Login once to unlock instant booking requests across all pages.</p>
                            <AuthRequiredCard
                                title="Login Required for Booking"
                                description="Please login to submit booking requests from GsTravalio."
                                ctaLabel="Login to Book"
                                fromPath="/#booking"
                            />
                            <div className="booking-collapsed-actions" style={{ marginTop: '0.9rem' }}>
                                <Link to="/car-rental" className="booking-collapsed-link">Browse Fleet First</Link>
                            </div>
                        </div>
                    ) : !isFormOpen ? (
                        <div className="booking-engine-collapsed">
                            <h3>Need a quick booking?</h3>
                            <p>Share your trip details in 30 seconds and our team will connect with you.</p>
                            <div className="booking-collapsed-actions">
                                <Button type="button" variant="saffron" onClick={openBookingForm}>
                                    Open Request Form
                                </Button>
                                <Link to="/car-rental" className="booking-collapsed-link">Browse Fleet First</Link>
                            </div>
                        </div>
                    ) : submitted ? (
                        <div className="engine-form booking-success-view">
                            <div className="success-icon-hero">
                                <CheckCircle size={56} />
                            </div>
                            <h2>Thank You!</h2>
                            <p>Your booking request has been received. Our team will contact you shortly.</p>
                            <div className="success-action-group">
                                <Button variant="saffron" onClick={handleReset}>Book Another Vehicle</Button>
                                <Button type="button" variant="secondary" onClick={() => setIsFormOpen(false)}>Close</Button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="engine-tabs">
                                <button
                                    type="button"
                                    className={vehicleType === 'Car' ? 'active' : ''}
                                    onClick={() => setVehicleType('Car')}
                                >
                                    <Car size={20} /> Car Rental
                                </button>
                                <button
                                    type="button"
                                    className={vehicleType === 'Bike' ? 'active' : ''}
                                    onClick={() => setVehicleType('Bike')}
                                >
                                    <Bike size={20} /> Bike Rental
                                </button>
                                <button
                                    type="button"
                                    className={vehicleType === 'Chauffeur' ? 'active' : ''}
                                    onClick={() => setVehicleType('Chauffeur')}
                                >
                                    <UserCheck size={20} /> Chauffeur
                                </button>
                            </div>

                            <div className="engine-form">
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label><User size={16} /> Full Name</label>
                                        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" required />
                                    </div>
                                    <div className="form-group">
                                        <label><Phone size={16} /> Phone Number</label>
                                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 00000 00000" required />
                                    </div>
                                    <div className="form-group form-full-width">
                                        <label><Mail size={16} /> Email Address</label>
                                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
                                    </div>

                                    <div className="form-group">
                                        <label><MapPin size={16} /> City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleChange}
                                            placeholder="Enter your city"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label><MapPin size={16} /> Delivery Location</label>
                                        <input
                                            type="text"
                                            name="deliveryLocation"
                                            value={formData.deliveryLocation}
                                            onChange={handleChange}
                                            placeholder="Enter delivery address"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label><Calendar size={16} /> Pickup Date</label>
                                        <input type="date" name="pickupDate" min={today} value={formData.pickupDate} onChange={handleChange} required />
                                    </div>
                                    <div className="form-group">
                                        <label><Calendar size={16} /> Drop Date</label>
                                        <input type="date" name="dropDate" min={formData.pickupDate || today} value={formData.dropDate} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="engine-action-group">
                                    <Button variant="saffron" className="search-btn" type="submit" disabled={loading}>
                                        {loading ? (
                                            <><Loader size={20} style={{ animation: 'spin 1s linear infinite' }} /> Submitting...</>
                                        ) : (
                                            <><Send size={20} /> Request Booking</>
                                        )}
                                    </Button>
                                    <Button type="button" variant="secondary" className="search-btn" onClick={() => setIsFormOpen(false)}>
                                        Hide Form
                                    </Button>
                                </div>
                            </div>
                        </>
                    )}
                </form>
            </div>
        </section>
    );
};

export default Hero;
