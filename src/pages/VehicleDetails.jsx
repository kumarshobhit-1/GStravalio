import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Star, Fuel, Users, Settings, Shield, Clock, Gauge, ChevronRight, Check, Calendar, Zap } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/common/ToastContext';
import { vehicleService } from '../services/vehicleService'
import './VehicleDetails.css';

const VehicleDetails = () => {
    const { vehicleId } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const { showToast } = useToast();
    const [vehicle, setVehicle] = useState(null);
    const [allVehicles, setAllVehicles] = useState([]);
    const [loadingVehicle, setLoadingVehicle] = useState(true);
    const [activeImage, setActiveImage] = useState(0);
    const [days, setDays] = useState(1);
    const [activeTab, setActiveTab] = useState('terms');

    useEffect(() => {
        Promise.all([
            vehicleService.getById(vehicleId),
            vehicleService.getAll(),
        ]).then(([v, all]) => {
            setVehicle(v);
            setAllVehicles(all);
        }).finally(() => setLoadingVehicle(false));
    }, [vehicleId]);

    const handleBookClick = (e, bookUrl) => {
        if (!isAuthenticated) {
            e.preventDefault();
            showToast('Please login to book a vehicle.', 'error');
            navigate('/login', { state: { from: { pathname: bookUrl } } });
        }
    };

    if (loadingVehicle) {
        return (
            <div className="vehicle-details-page">
                <Navbar />
                <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center' }}>
                    <p style={{ color: '#94a3b8' }}>Loading vehicle...</p>
                </div>
                <Footer />
            </div>
        );
    }

    if (!vehicle) {
        return (
            <div className="vehicle-details-page">
                <Navbar />
                <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center' }}>
                    <h2>Vehicle not found</h2>
                    <p style={{ margin: '1rem 0' }}>The vehicle you're looking for doesn't exist.</p>
                    <Link to="/car-rental"><Button variant="primary">Back to Cars</Button></Link>
                </div>
                <Footer />
            </div>
        );
    }

    const images = vehicle.images || [vehicle.image];
    const features = vehicle.features || ['Insurance Included', 'Verified Vendor', '24/7 Support'];
    const isBike = String(vehicle.type || '').toLowerCase() === 'bike';
    const currentCity = String(vehicle.city || '').trim().toLowerCase();

    const similarVehicles = allVehicles
        .filter((v) => v.id !== vehicle.id)
        .filter((v) => String(v.city || '').trim().toLowerCase() === currentCity)
        .slice(0, 3);

    const terms = {
        eligibility: "Minimum age of 21 years with a valid original driving license is required. For international tourists, an International Driving Permit (IDP) along with the original license is mandatory.",
        documents: "Original Aadhaar Card or Passport must be shown at the time of pickup. A digital copy will be kept for records.",
        deposit: "A refundable security deposit of ₹2,000 to ₹10,000 (depending on vehicle type) is required at pickup. This is fully refunded upon safe return of the vehicle.",
        fuel: "The vehicle is provided with a certain fuel level; it must be returned with the same level. If returned with less, charges will apply as per vendor policy.",
        lateFee: "A grace period of 30 minutes is allowed. Beyond that, late fees equivalent to 1/4th of the daily rental will be charged per hour."
    };

    return (
        <div className="vehicle-details-page centered-layout">
            <Navbar />

            <div className="container">
                {/* 1. Centered Title & Breadcrumb */}
                <div className="vehicle-header-centered">
                    <div className="breadcrumb-centered">
                        <Link to="/">Home</Link>
                        <ChevronRight size={14} />
                        <Link to="/car-rental">Fleet</Link>
                        <ChevronRight size={14} />
                        <span>{vehicle.name}</span>
                    </div>
                    <h1>{vehicle.name} – <span className="text-saffron">{vehicle.type}</span></h1>
                    <div className="header-meta">
                        <span className="location-badge"><MapPin size={14} /> {vehicle.city}</span>
                        <div className="header-rating">
                            <Star size={14} fill="var(--color-saffron)" stroke="var(--color-saffron)" />
                            <strong>{vehicle.rating}</strong>
                            <span>({vehicle.reviews} Reviews)</span>
                        </div>
                    </div>
                </div>

                {/* 2. Centered Small Image */}
                <div className="vehicle-image-container-centered">
                    <div className="main-image-wrapper-centered">
                        <img src={images[activeImage]} alt={vehicle.name} className="centered-main-img" />
                    </div>
                    {images.length > 1 && (
                        <div className="thumbnails-centered">
                            {images.map((img, i) => (
                                <div
                                    key={i}
                                    className={`thumb-centered ${activeImage === i ? 'active' : ''}`}
                                    onClick={() => setActiveImage(i)}
                                >
                                    <img src={img} alt={`${vehicle.name} ${i + 1}`} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* 3. Icon Row */}
                <div className="spec-icons-row-centered">
                    <div className="spec-icon-item">
                        <div className="icon-circle"><Gauge size={18} /></div>
                        <span>{vehicle.mileage || '15 km/l'}</span>
                    </div>
                    <div className="spec-icon-item">
                        <div className="icon-circle"><Zap size={18} /></div>
                        <span>{vehicle.engine || '1.2L'}</span>
                    </div>
                    {!isBike && (
                        <div className="spec-icon-item">
                            <div className="icon-circle"><Users size={18} /></div>
                            <span>{vehicle.seats} Seats</span>
                        </div>
                    )}
                    <div className="spec-icon-item">
                        <div className="icon-circle"><Fuel size={18} /></div>
                        <span>{vehicle.fuel}</span>
                    </div>
                    <div className="spec-icon-item">
                        <div className="icon-circle"><MapPin size={18} /></div>
                        <span>Delivery</span>
                    </div>
                </div>

                {/* 4. Date Select Bar */}
                <div className="date-bar-centered">
                    <div className="date-input-wrap">
                        <label>From Date</label>
                        <input type="date" defaultValue={new Date().toISOString().split('T')[0]} />
                    </div>
                    <div className="date-divider" />
                    <div className="date-input-wrap">
                        <label>To Date</label>
                        <input type="date" defaultValue={new Date(Date.now() + 86400000).toISOString().split('T')[0]} />
                    </div>
                    <Link to={`/book/${vehicle.id}`} className="check-availability-btn" onClick={(e) => handleBookClick(e, `/book/${vehicle.id}`)}>
                        Check Availability
                    </Link>
                </div>

                {/* 5. Tab Section */}
                <div className="tabs-container-centered">
                    <div className="tabs-header-centered">
                        <button
                            className={`tab-btn ${activeTab === 'terms' ? 'active' : ''}`}
                            onClick={() => setActiveTab('terms')}
                        >
                            Terms & Conditions
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
                            onClick={() => setActiveTab('specs')}
                        >
                            Specifications
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'features' ? 'active' : ''}`}
                            onClick={() => setActiveTab('features')}
                        >
                            Features
                        </button>
                    </div>

                    <div className="tabs-content-centered">
                        {activeTab === 'terms' && (
                            <div className="tab-pane terms-pane">
                                <div className="terms-grid">
                                    <div className="term-block">
                                        <h4>Eligibility</h4>
                                        <p>{terms.eligibility}</p>
                                    </div>
                                    <div className="term-block">
                                        <h4>Documents</h4>
                                        <p>{terms.documents}</p>
                                    </div>
                                    <div className="term-block">
                                        <h4>Deposit</h4>
                                        <p>{terms.deposit}</p>
                                    </div>
                                    <div className="term-block">
                                        <h4>Fuel Policy</h4>
                                        <p>{terms.fuel}</p>
                                    </div>
                                    <div className="term-block">
                                        <h4>Late Fee</h4>
                                        <p>{terms.lateFee}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'specs' && (
                            <div className="tab-pane specs-pane">
                                <div className="specs-detail-grid">
                                    <div className="sd-item"><span>Brand</span><strong>{vehicle.name.split(' ')[0]}</strong></div>
                                    <div className="sd-item"><span>Model</span><strong>{vehicle.name}</strong></div>
                                    <div className="sd-item"><span>Category</span><strong>{vehicle.type}</strong></div>
                                    <div className="sd-item"><span>Transmission</span><strong>{vehicle.transmission}</strong></div>
                                    <div className="sd-item"><span>Fuel Type</span><strong>{vehicle.fuel}</strong></div>
                                    <div className="sd-item"><span>Engine</span><strong>{vehicle.engine || 'N/A'}</strong></div>
                                    <div className="sd-item"><span>Mileage</span><strong>{vehicle.mileage || 'N/A'}</strong></div>
                                    {!isBike && <div className="sd-item"><span>Seats</span><strong>{vehicle.seats} Seater</strong></div>}
                                </div>
                            </div>
                        )}

                        {activeTab === 'features' && (
                            <div className="tab-pane features-pane">
                                <div className="features-list-centered">
                                    {features.map((f, i) => (
                                        <div key={i} className="feature-pill">
                                            <Check size={14} /> <span>{f}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* 7. Centered Book Button */}
                <div className="final-book-action">
                    <div className="price-info-bottom">
                        <span className="price-amt">₹{(vehicle.price || 0).toLocaleString()}</span>
                        <span className="price-unit">/per day</span>
                    </div>
                    <Link to={`/book/${vehicle.id}`} className="large-book-btn" onClick={(e) => handleBookClick(e, `/book/${vehicle.id}`)}>
                        Book Your Ride Now
                    </Link>
                    <p className="secure-p">Secure booking • No hidden charges • 24/7 Support</p>
                </div>
            </div>

            {/* Similar Vehicles Grid (Compact) */}
            <section className="city-popular" style={{ background: '#fcfdfd', borderTop: '1px solid #f0f4f4', marginTop: '4rem' }}>
                <div className="container">
                    <div className="city-section-header">
                        <h2>Similar <span className="text-saffron">Vehicles</span></h2>
                        <p>Other popular rental options in {vehicle.city} matching your preference.</p>
                    </div>
                    <div className="similar-grid-small">
                        {similarVehicles.map(sv => (
                            <Link to={`/fleet/${sv.id}`} key={sv.id} className="small-vehicle-card">
                                <div className="small-card-image">
                                    <img
                                        src={sv.image || "/images/car-default.jpg"}
                                        alt={sv.name}
                                        onError={(e) => {
                                            e.target.src = "/images/car-default.jpg";
                                            e.target.onerror = null;
                                        }}
                                    />
                                </div>
                                <div className="small-card-body">
                                    <h4>{sv.name}</h4>
                                    <div className="small-card-city">
                                        <MapPin size={12} /> {sv.city}
                                    </div>
                                    <div className="small-card-footer">
                                        <div className="small-card-price">₹{(sv.price || 0).toLocaleString()}/day</div>
                                        <div className="small-card-rating">
                                            <Star size={12} fill="currentColor" /> {sv.rating}
                                        </div>
                                    </div>
                                    <span className="small-card-view">View Details</span>
                                </div>
                            </Link>
                        ))}
                        {similarVehicles.length === 0 && (
                            <p style={{ color: '#64748b', textAlign: 'center', gridColumn: '1 / -1' }}>
                                No similar vehicles available in {vehicle.city} right now.
                            </p>
                        )}
                    </div>
                </div>
            </section>

            {/* SEO Rich Content Section */}
            <section className="vehicle-seo-section">
                <div className="container">
                    <div className="seo-rich-content">
                        <h2>{vehicle.type} Rental in <span className="text-saffron">{vehicle.city}</span></h2>
                        <p>
                            Book professional self drive {vehicle.type.toLowerCase()} rental, bike rental and chauffeur service in {vehicle.city} with GS Travalio.
                            We bridge the gap between travelers and the best local rental vendors to provide a seamless, transparent experience.
                            Whether you're looking for a luxury car for a wedding, a reliable hatchback for city travel, or a premium bike for a solo trip,
                            our platform offers the most competitive rates and verified vehicles.
                        </p>
                        <div className="natural-seo-keywords">
                            <h4>Explore more rental options</h4>
                            <p>
                                Popular rental searches in {vehicle.city} include {vehicle.type.toLowerCase()} rental in {vehicle.city}, self drive {vehicle.name} {vehicle.city}, bike rental {vehicle.city}, chauffeur service {vehicle.city}, cheap car hire {vehicle.city}, and luxury rentals {vehicle.city}.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="city-faq">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Rental <span className="text-saffron">FAQs</span></h2>
                        <p>Everything you need to know about renting a {vehicle.name} in {vehicle.city}.</p>
                    </div>
                    <div className="faq-list">
                        {[
                            { q: `Best ${vehicle.type.toLowerCase()} rental in ${vehicle.city}?`, a: `GS Travalio is the trusted platform for verified ${vehicle.type.toLowerCase()} rentals in ${vehicle.city}, offering best prices and insurance.` },
                            { q: "What documents are required?", a: "You need a valid original Driving License and an Aadhaar Card or Passport for verification at the time of pickup." },
                            { q: "Is there a security deposit?", a: "Yes, a refundable security deposit is required. The amount varies based on the vehicle type and is returned immediately after the trip." }
                        ].map((faq, i) => (
                            <div key={i} className="faq-item">
                                <div className="faq-question">
                                    <h3>{faq.q}</h3>
                                    <ChevronRight size={18} />
                                </div>
                                <div className="faq-answer">
                                    <p>{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default VehicleDetails;
