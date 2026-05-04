import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    Calendar, MapPin, User, Mail, Phone, CreditCard, ChevronRight,
    ChevronLeft, Check, Loader, Clock, Car, Shield, Star, AlertCircle,
    Zap, Gift, Navigation
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/common/ToastContext';
import { bookingService } from '../services/bookingService';
import SEO from '../components/common/SEO';
import './BookingPage.css';

import { vehicleService } from '../services/vehicleService';

/* ─── Add-ons ─────────────────────────────────────────────────────────── */
const ADDONS = [
    { id: 'gps', label: 'GPS Navigator', price: 150, icon: '🗺️', desc: 'Turn-by-turn navigation device' },
    { id: 'baby_seat', label: 'Baby Seat', price: 200, icon: '🪑', desc: 'ISOFIX-compatible child seat' },
    { id: 'extra_driver', label: 'Extra Driver', price: 300, icon: '👤', desc: 'Add a second authorised driver' },
    { id: 'full_insurance', label: 'Full Insurance', price: 500, icon: '🛡️', desc: 'Zero-deductible comprehensive cover' },
];

/* ─── Steps config ───────────────────────────────────────────────────── */
const STEPS = [
    { label: 'Trip Details', icon: Calendar },
    { label: 'Your Info', icon: User },
    { label: 'Review', icon: CreditCard },
    { label: 'Confirmed', icon: Check },
];

/* ─── Helpers ────────────────────────────────────────────────────────── */
function daysBetween(d1, d2) {
    if (!d1 || !d2) return 1;
    const diff = (new Date(d2) - new Date(d1)) / 86400000;
    return diff > 0 ? Math.ceil(diff) : 1;
}

function genBookingId() {
    return 'GS-' + Math.floor(1000 + Math.random() * 9000);
}

/* ─── Main Component ─────────────────────────────────────────────────── */
const BookingPage = () => {
    const { vehicleId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showToast } = useToast();
    const { booking, dispatch } = useBooking();

    const [vehicle, setVehicle] = useState(null);

    useEffect(() => {
        vehicleService.getById(vehicleId).then(v => {
            if (!v) {
                showToast('Vehicle not found. Redirecting to fleet.', 'error');
                navigate('/car-rental');
            } else {
                setVehicle(v);
            }
        });
    }, [vehicleId]);

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    /* local form state (mirrors context for two-way binding) */
    const [trip, setTrip] = useState({
        pickupDate: booking.pickupDate || '',
        dropDate: booking.dropDate || '',
        city: booking.city || vehicle?.city || '',
        pickupTime: booking.pickupTime || '10:00',
        rentalType: booking.rentalType || 'self-drive',
    });

    const [personal, setPersonal] = useState({
        name: booking.name || '',
        phone: booking.phone || '',
        email: booking.email || '',
        idProof: booking.idProof || 'aadhaar',
    });

    const [selectedAddOns, setSelectedAddOns] = useState(booking.addOns || []);

    useEffect(() => {
        if (!user) return;

        setPersonal((prev) => ({
            ...prev,
            name: prev.name || user.displayName || '',
            phone: prev.phone || user.phoneNumber || '',
            email: prev.email || user.email || '',
        }));
    }, [user]);

    /* ── Pricing calculation ────────────────────────────────────────────── */
    const days = daysBetween(trip.pickupDate, trip.dropDate);
    const baseFare = (vehicle?.price || 0) * days;
    const addOnTotal = selectedAddOns.reduce((sum, id) => {
        const a = ADDONS.find(a => a.id === id);
        return sum + (a ? a.price * days : 0);
    }, 0);
    const gst = Math.round((baseFare + addOnTotal) * 0.05);
    const grandTotal = baseFare + addOnTotal + gst;

    /* ── Validation ─────────────────────────────────────────────────────── */
    const validateStep1 = () => {
        const e = {};
        if (!personal.name.trim()) e.name = 'Full name is required';
        if (!/^\+?[6-9]\d{9}$/.test(personal.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit Indian mobile number';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personal.email)) e.email = 'Enter a valid email address';
        if (!trip.pickupDate) e.pickupDate = 'Pickup date is required';
        if (!trip.dropDate) e.dropDate = 'Drop date is required';
        if (trip.pickupDate && trip.dropDate && trip.dropDate <= trip.pickupDate) e.dropDate = 'Drop date must be after pickup date';
        if (!trip.city.trim()) e.city = 'Pickup city is required';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const validateStep2 = () => {
        const e = {};
        // personal details validation moved to step 1
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    /* ── Step navigation ─────────────────────────────────────────────────── */
    const goNext = () => {
        if (step === 1 && !validateStep1()) return;
        if (step === 2 && !validateStep2()) return;
        dispatch({ type: 'UPDATE_TRIP', payload: trip });
        dispatch({ type: 'UPDATE_PERSONAL', payload: personal });
        dispatch({ type: 'SET_VEHICLE', payload: vehicle });
        setErrors({});
        setStep(s => s + 1);
    };

    const goBack = () => {
        setErrors({});
        setStep(s => s - 1);
    };

    const toggleAddOn = (id) => {
        setSelectedAddOns(prev =>
            prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
        );
    };

    /* ── Submit ──────────────────────────────────────────────────────────── */
    const handleSubmit = async () => {
        setLoading(true);
        try {
            const bid = genBookingId();
            const result = await bookingService.create({
                bookingId: bid,
                vehicle: vehicle.name,
                vehicleId: vehicle.id,
                vehicleType: vehicle.type,
                vehicleCity: vehicle.city,
                pricePerDay: vehicle.price,
                pickupDate: trip.pickupDate,
                dropDate: trip.dropDate,
                pickupTime: trip.pickupTime,
                city: trip.city,
                rentalType: trip.rentalType,
                addOns: selectedAddOns.join(', '),
                days,
                baseFare,
                addOnTotal,
                gst,
                grandTotal,
                name: personal.name,
                phone: personal.phone,
                email: personal.email,
                idProof: personal.idProof,
            });
            dispatch({ type: 'SET_BOOKING_ID', payload: result?.bookingId || bid });
            setStep(4);
            showToast('Booking confirmed! We will contact you shortly.', 'success');
        } catch {
            showToast('Something went wrong. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    if (!vehicle) return null;

    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="booking-page">
            <SEO
                title={`Book ${vehicle.name} | GsTravalio`}
                description={`Rent the ${vehicle.name} in ${vehicle.city} at ₹${vehicle.price}/day. Verified vendor, insurance included.`}
            />
            <Navbar />

            {/* ── Breadcrumb ─────────────────────────────────────────────────── */}
            <div className="booking-breadcrumb">
                <div className="container">
                    <Link to="/">Home</Link>
                    <ChevronRight size={13} />
                    <Link to="/car-rental">Cars</Link>
                    <ChevronRight size={13} />
                    <Link to={`/fleet/${vehicle.id}`}>{vehicle.name}</Link>
                    <ChevronRight size={13} />
                    <span>Book</span>
                </div>
            </div>

            {/* ── Step Indicator ─────────────────────────────────────────────── */}
            <div className="booking-stepper-wrap">
                <div className="container">
                    <div className="booking-stepper">
                        {STEPS.map((s, i) => {
                            const num = i + 1;
                            const Icon = s.icon;
                            const done = step > num;
                            const active = step === num;
                            return (
                                <React.Fragment key={num}>
                                    <div className={`step-item ${active ? 'active' : ''} ${done ? 'done' : ''}`}>
                                        <div className="step-circle">
                                            {done ? <Check size={16} /> : <Icon size={16} />}
                                        </div>
                                        <span className="step-label">{s.label}</span>
                                    </div>
                                    {i < STEPS.length - 1 && (
                                        <div className={`step-connector ${done ? 'done' : ''}`} />
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* ── Main Layout ─────────────────────────────────────────────────── */}
            <div className="booking-layout container">

                {/* ── LEFT — Form area ─────────────────────────────────────────── */}
                <div className="booking-form-area">
                    <div className="booking-card">

                        {/* ═══ STEP 1 — Trip Details ═══════════════════════════════ */}
                        {step === 1 && (
                            <div className="step-content">
                                <div className="step-header">
                                    <div className="step-icon-badge"><Calendar size={22} /></div>
                                    <div>
                                        <h2>Trip Details</h2>
                                        <p>When and where do you need the vehicle?</p>
                                    </div>
                                </div>

                                <div className="field-row two-col">
                                    <div className={`field-group ${errors.name ? 'has-error' : ''}`}>
                                        <label><User size={14} /> Full Name</label>
                                        <input
                                            id="name"
                                            type="text"
                                            placeholder="John Doe"
                                            value={personal.name}
                                            onChange={e => setPersonal(p => ({ ...p, name: e.target.value }))}
                                        />
                                        {errors.name && <span className="field-error"><AlertCircle size={12} />{errors.name}</span>}
                                    </div>
                                    <div className={`field-group ${errors.phone ? 'has-error' : ''}`}>
                                        <label><Phone size={14} /> Mobile Number</label>
                                        <input
                                            id="phone"
                                            type="tel"
                                            placeholder="+91 9XXXXXXXX0"
                                            value={personal.phone}
                                            onChange={e => setPersonal(p => ({ ...p, phone: e.target.value }))}
                                        />
                                        {errors.phone && <span className="field-error"><AlertCircle size={12} />{errors.phone}</span>}
                                    </div>
                                </div>

                                <div className={`field-group ${errors.email ? 'has-error' : ''}`}>
                                    <label><Mail size={14} /> Email Address</label>
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={personal.email}
                                        onChange={e => setPersonal(p => ({ ...p, email: e.target.value }))}
                                    />
                                    {errors.email && <span className="field-error"><AlertCircle size={12} />{errors.email}</span>}
                                </div>

                                <div className="field-row two-col">
                                    <div className={`field-group ${errors.pickupDate ? 'has-error' : ''}`}>
                                        <label><Calendar size={14} /> Pickup Date</label>
                                        <input
                                            id="pickupDate"
                                            type="date"
                                            min={today}
                                            value={trip.pickupDate}
                                            onChange={e => setTrip(t => ({ ...t, pickupDate: e.target.value }))}
                                        />
                                        {errors.pickupDate && <span className="field-error"><AlertCircle size={12} />{errors.pickupDate}</span>}
                                    </div>
                                    <div className={`field-group ${errors.dropDate ? 'has-error' : ''}`}>
                                        <label><Calendar size={14} /> Drop Date</label>
                                        <input
                                            id="dropDate"
                                            type="date"
                                            min={trip.pickupDate || today}
                                            value={trip.dropDate}
                                            onChange={e => setTrip(t => ({ ...t, dropDate: e.target.value }))}
                                        />
                                        {errors.dropDate && <span className="field-error"><AlertCircle size={12} />{errors.dropDate}</span>}
                                    </div>
                                </div>

                                <div className="field-row two-col">
                                    <div className={`field-group ${errors.city ? 'has-error' : ''}`}>
                                        <label><MapPin size={14} /> Pickup City</label>
                                        <input
                                            id="city"
                                            type="text"
                                            placeholder="e.g. Delhi, Mumbai"
                                            value={trip.city}
                                            onChange={e => setTrip(t => ({ ...t, city: e.target.value }))}
                                        />
                                        {errors.city && <span className="field-error"><AlertCircle size={12} />{errors.city}</span>}
                                    </div>
                                    <div className="field-group">
                                        <label><Clock size={14} /> Pickup Time</label>
                                        <input
                                            id="pickupTime"
                                            type="time"
                                            value={trip.pickupTime}
                                            onChange={e => setTrip(t => ({ ...t, pickupTime: e.target.value }))}
                                        />
                                    </div>
                                </div>

                                <div className="field-group">
                                    <label><Car size={14} /> Rental Type</label>
                                    <div className="rental-type-toggle">
                                        {[
                                            { value: 'self-drive', label: 'Self Drive', emoji: '🚗' },
                                            { value: 'with-driver', label: 'With Driver', emoji: '👨‍✈️' },
                                        ].map(opt => (
                                            <button
                                                key={opt.value}
                                                type="button"
                                                id={`rental-type-${opt.value}`}
                                                className={`toggle-option ${trip.rentalType === opt.value ? 'selected' : ''}`}
                                                onClick={() => setTrip(t => ({ ...t, rentalType: opt.value }))}
                                            >
                                                <span>{opt.emoji}</span> {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button id="step1-next" className="btn-next" onClick={goNext}>
                                    Continue to Your Info <ChevronRight size={18} />
                                </button>
                            </div>
                        )}

                        {/* ═══ STEP 2 — Personal Info ══════════════════════════════ */}
                        {step === 2 && (
                            <div className="step-content">
                                <div className="step-header">
                                    <div className="step-icon-badge"><User size={22} /></div>
                                    <div>
                                        <h2>Your Information</h2>
                                        <p>Enter your contact details for the booking.</p>
                                    </div>
                                </div>

                                {/* Personal basic fields moved to step 1 */}

                                <div className="field-group">
                                    <label><CreditCard size={14} /> ID Proof Type</label>
                                    <select
                                        id="idProof"
                                        value={personal.idProof}
                                        onChange={e => setPersonal(p => ({ ...p, idProof: e.target.value }))}
                                    >
                                        <option value="aadhaar">Aadhaar Card</option>
                                        <option value="dl">Driving Licence</option>
                                        <option value="passport">Passport</option>
                                        <option value="voter">Voter ID</option>
                                    </select>
                                    <p className="field-hint">Original ID required at pickup. Digital copy accepted.</p>
                                </div>

                                <div className="trust-badges-row">
                                    <span><Shield size={13} /> Data encrypted</span>
                                    <span><Zap size={13} /> Instant confirmation</span>
                                    <span><Star size={13} /> Verified vendors</span>
                                </div>

                                <div className="btn-row">
                                    <button className="btn-back" onClick={goBack}><ChevronLeft size={18} /> Back</button>
                                    <button id="step2-next" className="btn-next" onClick={goNext}>
                                        Review Booking <ChevronRight size={18} />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ═══ STEP 3 — Review & Confirm ══════════════════════════ */}
                        {step === 3 && (
                            <div className="step-content">
                                <div className="step-header">
                                    <div className="step-icon-badge"><CreditCard size={22} /></div>
                                    <div>
                                        <h2>Review & Confirm</h2>
                                        <p>Double-check everything before confirming.</p>
                                    </div>
                                </div>

                                {/* Vehicle summary */}
                                <div className="review-vehicle-card">
                                    <img src={vehicle.image} alt={vehicle.name} loading="lazy" />
                                    <div className="review-vehicle-info">
                                        <h3>{vehicle.name}</h3>
                                        <p className="review-type">{vehicle.type}</p>
                                        <div className="review-meta">
                                            <span><MapPin size={13} /> {trip.city || vehicle.city}</span>
                                            <span><Calendar size={13} /> {trip.pickupDate} → {trip.dropDate}</span>
                                            <span><Clock size={13} /> {trip.pickupTime}</span>
                                            <span><Car size={13} /> {trip.rentalType === 'self-drive' ? 'Self Drive' : 'With Driver'}</span>
                                        </div>
                                        <div className="review-booker">
                                            <span><User size={13} /> {personal.name}</span>
                                            <span><Phone size={13} /> {personal.phone}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Add-ons */}
                                <div className="addons-section">
                                    <h3><Gift size={16} /> Optional Add-ons</h3>
                                    <p className="addon-hint">Priced per day · Toggle to add/remove</p>
                                    <div className="addons-grid">
                                        {ADDONS.map(addon => (
                                            <button
                                                key={addon.id}
                                                id={`addon-${addon.id}`}
                                                type="button"
                                                className={`addon-card ${selectedAddOns.includes(addon.id) ? 'selected' : ''}`}
                                                onClick={() => toggleAddOn(addon.id)}
                                            >
                                                <span className="addon-emoji">{addon.icon}</span>
                                                <div className="addon-details">
                                                    <strong>{addon.label}</strong>
                                                    <small>{addon.desc}</small>
                                                </div>
                                                <span className="addon-price">+₹{addon.price}/day</span>
                                                <span className="addon-check"><Check size={14} /></span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Pricing breakdown */}
                                <div className="price-breakdown-card">
                                    <h3>Price Breakdown</h3>
                                    <div className="breakdown-rows">
                                        <div className="breakdown-row">
                                            <span>Base fare ({days} day{days > 1 ? 's' : ''} × ₹{vehicle.price.toLocaleString()})</span>
                                            <span>₹{baseFare.toLocaleString()}</span>
                                        </div>
                                        {selectedAddOns.map(id => {
                                            const a = ADDONS.find(a => a.id === id);
                                            return a ? (
                                                <div className="breakdown-row" key={id}>
                                                    <span>{a.label} ({days} day{days > 1 ? 's' : ''} × ₹{a.price})</span>
                                                    <span>₹{(a.price * days).toLocaleString()}</span>
                                                </div>
                                            ) : null;
                                        })}
                                        <div className="breakdown-row">
                                            <span>GST (5%)</span>
                                            <span>₹{gst.toLocaleString()}</span>
                                        </div>
                                        <div className="breakdown-row total">
                                            <span>Total Payable</span>
                                            <span>₹{grandTotal.toLocaleString()}</span>
                                        </div>
                                    </div>
                                    <p className="payment-note">
                                        <Shield size={12} /> Payment is collected offline by the vendor upon pickup. No advance payment required.
                                    </p>
                                </div>

                                <div className="btn-row">
                                    <button className="btn-back" onClick={goBack}><ChevronLeft size={18} /> Back</button>
                                    <button
                                        id="confirm-booking"
                                        className="btn-confirm"
                                        onClick={handleSubmit}
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <><Loader size={18} className="spin" /> Confirming...</>
                                        ) : (
                                            <><Check size={18} /> Confirm Booking</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ═══ STEP 4 — Success ═══════════════════════════════════ */}
                        {step === 4 && (
                            <div className="step-content success-step">
                                <div className="success-animation">
                                    <div className="success-ring">
                                        <Check size={40} strokeWidth={3} />
                                    </div>
                                    <div className="success-confetti">
                                        {['🎉', '✨', '🚗', '⭐', '🎊'].map((e, i) => (
                                            <span key={i} style={{ animationDelay: `${i * 0.15}s` }}>{e}</span>
                                        ))}
                                    </div>
                                </div>

                                <h2>Booking Request Sent!</h2>
                                <p className="success-sub">Your booking for <strong>{vehicle.name}</strong> has been submitted.</p>

                                <div className="booking-id-chip">
                                    <span>Booking ID</span>
                                    <strong>{booking.bookingId}</strong>
                                </div>

                                <div className="next-steps-card">
                                    <h4>What happens next?</h4>
                                    <div className="next-step-item">
                                        <div className="ns-num">1</div>
                                        <div>
                                            <strong>Vendor Verification</strong>
                                            <p>Our team verifies the vendor and vehicle availability within 2 hours.</p>
                                        </div>
                                    </div>
                                    <div className="next-step-item">
                                        <div className="ns-num">2</div>
                                        <div>
                                            <strong>Confirmation Call</strong>
                                            <p>You'll receive a confirmation call or WhatsApp message on {personal.phone || 'your number'}.</p>
                                        </div>
                                    </div>
                                    <div className="next-step-item">
                                        <div className="ns-num">3</div>
                                        <div>
                                            <strong>Pickup Day</strong>
                                            <p>Carry your {personal.idProof === 'dl' ? 'Driving Licence' : personal.idProof === 'passport' ? 'Passport' : personal.idProof === 'voter' ? 'Voter ID' : 'Aadhaar Card'} and pay the vendor directly.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="success-actions">
                                    <Link to="/car-rental" className="btn-browse">Browse More Vehicles</Link>
                                    <Link to="/" className="btn-home-link">Back to Home</Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* ── RIGHT — Pricing Sidebar ───────────────────────────────────── */}
                {step < 4 && (
                    <aside className="booking-sidebar">
                        <div className="sidebar-vehicle-card">
                            <img src={vehicle.image} alt={vehicle.name} loading="lazy" />
                            <div className="sidebar-vehicle-info">
                                <h4>{vehicle.name}</h4>
                                <span className="sidebar-type">{vehicle.type}</span>
                                <div className="sidebar-rating">
                                    <Star size={13} fill="currentColor" /> {vehicle.rating} ({vehicle.reviews} reviews)
                                </div>
                                <div className="sidebar-location"><MapPin size={13} /> {vehicle.city}</div>
                            </div>
                        </div>

                        <div className="sidebar-pricing">
                            <h4>Price Summary</h4>
                            <div className="sidebar-row">
                                <span>₹{vehicle.price.toLocaleString()} × {days} day{days > 1 ? 's' : ''}</span>
                                <span>₹{baseFare.toLocaleString()}</span>
                            </div>
                            {selectedAddOns.map(id => {
                                const a = ADDONS.find(a => a.id === id);
                                return a ? (
                                    <div className="sidebar-row" key={id}>
                                        <span>{a.label}</span>
                                        <span>₹{(a.price * days).toLocaleString()}</span>
                                    </div>
                                ) : null;
                            })}
                            <div className="sidebar-row">
                                <span>GST (5%)</span>
                                <span>₹{gst.toLocaleString()}</span>
                            </div>
                            <div className="sidebar-row sidebar-total">
                                <span>Total</span>
                                <span>₹{grandTotal.toLocaleString()}</span>
                            </div>
                            <p className="sidebar-note">No advance payment · Pay at pickup</p>
                        </div>

                        <div className="sidebar-trust">
                            <div className="trust-pill"><Shield size={13} /> Insurance Included</div>
                            <div className="trust-pill"><Zap size={13} /> Instant Confirmation</div>
                            <div className="trust-pill"><Navigation size={13} /> Doorstep Delivery</div>
                        </div>
                    </aside>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default BookingPage;
