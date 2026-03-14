import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Fuel, Users, Settings, ChevronDown, ArrowRight, ChevronRight, MapPin, Check } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import { vehicleData } from '../data/vehicleData';
import { allCities, buildProductSchema, buildFAQSchema } from '../data/seoData';
import { generateVehicleContent, generateVehicleFAQs } from '../utils/seoContentGenerator';
import { generateVehicleReviews, buildReviewSchema } from '../utils/reviewGenerator';
import ReviewSection from '../components/common/ReviewSection';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/common/ToastContext';
import './CityPage.css';

/* Parse slug like "creta-delhi" → { vehicleName: "creta", citySlug: "delhi" } */
function parseVehicleSlug(slug) {
    const parts = slug.split('-');
    if (parts.length < 2) return null;
    const citySlug = parts[parts.length - 1];
    const vehiclePart = parts.slice(0, -1).join('-');
    return { vehiclePart, citySlug };
}

const VehicleSEOPage = () => {
    const { slug } = useParams();
    const [openFAQ, setOpenFAQ] = useState(null);
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const { showToast } = useToast();

    const handleBookClick = (e, bookUrl) => {
        if (!isAuthenticated) {
            e.preventDefault();
            showToast('Please login to book a vehicle.', 'error');
            navigate('/login', { state: { from: { pathname: bookUrl } } });
        }
    };

    const parsed = parseVehicleSlug(slug || '');
    const citySlug = parsed?.citySlug || 'delhi';
    const vehiclePart = parsed?.vehiclePart || '';

    /* Find vehicle by partial name match */
    const vehicle = vehicleData.find(v =>
        v.name.toLowerCase().replace(/\s+/g, '-').includes(vehiclePart)
    ) || vehicleData[0];

    const cityMeta = allCities.find(c => c.slug === citySlug);
    const cityName = cityMeta?.name || citySlug.charAt(0).toUpperCase() + citySlug.slice(1);

    const title = `${vehicle.name} for Rent in ${cityName} — GsTravalio`;
    const description = `Rent ${vehicle.name} in ${cityName} starting ₹${vehicle.price}/day. ${vehicle.fuel}, ${vehicle.transmission}, ${vehicle.seats} seats. Verified vendors, 24/7 support.`;
    const seoContent = generateVehicleContent(vehicle.name, cityName, vehicle);
    const faqs = generateVehicleFAQs(vehicle.name, cityName, vehicle);
    const vehicleReviews = generateVehicleReviews(vehicle.name, cityName);
    const jsonLd = [
        buildProductSchema(vehicle, cityName),
        buildFAQSchema(faqs),
        buildReviewSchema(`${vehicle.name} Rental in ${cityName}`, 'Product', vehicleReviews),
    ];

    /* Similar vehicles fallback logic */
    const typeKey = vehicle.category === 'bike' ? 'bike' : 'car';
    let similar = vehicleData.filter(v => v.id !== vehicle.id && v.category === vehicle.category).slice(0, 4);

    // Fallback if no similar found
    if (similar.length === 0) {
        similar = vehicleData.filter(v => v.id !== vehicle.id).slice(0, 4);
    }

    const typeLabel = vehicle.category === 'bike' ? 'Bike' : vehicle.category === 'chauffeur' ? 'Chauffeur Service' : 'Car';
    const keywordList = [
        `${typeLabel.toLowerCase()} rental in ${cityName}`,
        `self drive ${typeLabel.toLowerCase()} ${cityName}`,
        `best ${typeLabel.toLowerCase()} rental ${cityName}`,
        `book ${typeLabel.toLowerCase()} ${cityName}`,
        `verified ${typeLabel.toLowerCase()} vendors ${cityName}`,
        `luxury ${typeLabel.toLowerCase()} hire ${cityName}`,
        `cheap ${typeLabel.toLowerCase()} rental ${cityName}`
    ].join(', ');

    const [activeTab, setActiveTab] = useState('terms');

    const terms = {
        eligibility: "Minimum age of 21 years with a valid original driving license is required. For international tourists, an International Driving Permit (IDP) along with the original license is mandatory.",
        documents: "Original Aadhaar Card or Passport must be shown at the time of pickup.",
        deposit: "A refundable security deposit of ₹2,000 to ₹10,000 is required at pickup.",
        fuel: "Return with the same fuel level as provided.",
        lateFee: "30-minute grace period, then hourly charges apply."
    };

    return (
        <div className="city-page centered-layout">
            <SEO title={title} description={description} canonicalUrl={`/vehicle/${slug}`} jsonLd={jsonLd}
                keywords={`${vehicle.name} rental ${cityName}, rent ${vehicle.name} ${cityName}, ${vehicle.name} price ${cityName}`}
            />
            <Navbar />

            <div className="container">
                {/* 1. Centered Title & Breadcrumb */}
                <div className="vehicle-header-centered">
                    <div className="breadcrumb-centered">
                        <Link to="/">Home</Link>
                        <ChevronRight size={14} />
                        <span>{cityName}</span>
                        <ChevronRight size={14} />
                        <span>{vehicle.name}</span>
                    </div>
                    <h1>{vehicle.name} – <span className="text-saffron">{typeLabel}</span></h1>
                    <div className="header-meta">
                        <span className="location-badge">📍 {cityName}</span>
                        <div className="header-rating">
                            <Star size={14} fill="var(--color-saffron)" stroke="var(--color-saffron)" />
                            <strong>{vehicle.rating}</strong>
                            <span>({vehicle.reviews} Reviews)</span>
                        </div>
                    </div>
                </div>

                {/* 2. Centered Small Image */}
                <div className="vehicle-image-container-centered">
                    <div className="main-image-wrapper-centered" style={{ maxWidth: 500, margin: '0 auto' }}>
                        <img src={vehicle.image} alt={vehicle.name} className="centered-main-img" style={{ width: '100%', height: 350, objectFit: 'cover' }} />
                    </div>
                </div>

                {/* 3. Icon Row */}
                <div className="spec-icons-row-centered">
                    <div className="spec-icon-item">
                        <div className="icon-circle"><Fuel size={18} /></div>
                        <span>{vehicle.fuel}</span>
                    </div>
                    <div className="spec-icon-item">
                        <div className="icon-circle"><Users size={18} /></div>
                        <span>{vehicle.seats} Seats</span>
                    </div>
                    <div className="spec-icon-item">
                        <div className="icon-circle"><Settings size={18} /></div>
                        <span>{vehicle.transmission}</span>
                    </div>
                    <div className="spec-icon-item">
                        <div className="icon-circle"><Star size={18} /></div>
                        <span>{vehicle.badge === 'popular' ? 'Popular' : 'Verified'}</span>
                    </div>
                    <div className="spec-icon-item">
                        <div className="icon-circle"><MapPin size={18} /></div>
                        <span>{cityName}</span>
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
                        <button className={`tab-btn ${activeTab === 'terms' ? 'active' : ''}`} onClick={() => setActiveTab('terms')}>Terms</button>
                        <button className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`} onClick={() => setActiveTab('specs')}>Specs</button>
                        <button className={`tab-btn ${activeTab === 'features' ? 'active' : ''}`} onClick={() => setActiveTab('features')}>Features</button>
                    </div>

                    <div className="tabs-content-centered">
                        {activeTab === 'terms' && (
                            <div className="tab-pane terms-pane">
                                <div className="terms-grid">
                                    <div className="term-block"><h4>Eligibility</h4><p>{terms.eligibility}</p></div>
                                    <div className="term-block"><h4>Documents</h4><p>{terms.documents}</p></div>
                                    <div className="term-block"><h4>Deposit</h4><p>{terms.deposit}</p></div>
                                    <div className="term-block"><h4>Fuel</h4><p>{terms.fuel}</p></div>
                                </div>
                            </div>
                        )}
                        {activeTab === 'specs' && (
                            <div className="tab-pane specs-pane">
                                <div className="specs-detail-grid">
                                    <div className="sd-item"><span>Model</span><strong>{vehicle.name}</strong></div>
                                    <div className="sd-item"><span>Transmission</span><strong>{vehicle.transmission}</strong></div>
                                    <div className="sd-item"><span>Fuel</span><strong>{vehicle.fuel}</strong></div>
                                    <div className="sd-item"><span>Seats</span><strong>{vehicle.seats}</strong></div>
                                </div>
                            </div>
                        )}
                        {activeTab === 'features' && (
                            <div className="tab-pane features-pane">
                                <div className="features-list-centered">
                                    {['Insurance Included', '24/7 Support', 'Verified Vendor', 'Clean Vehicle'].map((f, i) => (
                                        <div key={i} className="feature-pill"><Check size={14} /> <span>{f}</span></div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* 7. Centered Book Button */}
                <div className="final-book-action">
                    <div className="price-info-bottom">
                        <span className="price-amt">₹{vehicle.price}</span>
                        <span className="price-unit">/per day</span>
                    </div>
                    <Link to={`/book/${vehicle.id}`} className="large-book-btn" onClick={(e) => handleBookClick(e, `/book/${vehicle.id}`)}>
                        Book Your Ride Now
                    </Link>
                </div>
            </div>

            {/* Similar Vehicles Grid (Compact) */}
            <section className="city-popular" style={{ background: '#fcfdfd', borderTop: '1px solid #f0f4f4' }}>
                <div className="container">
                    <div className="city-section-header">
                        <h2>Similar <span className="text-saffron">Vehicles</span></h2>
                        <p>Other popular rental options in {cityName} matching your preference.</p>
                    </div>
                    <div className="similar-grid-small">
                        {similar.map(v => (
                            <Link to={`/vehicle/${v.name.toLowerCase().replace(/\s+/g, '-')}-${citySlug}`} key={v.id} className="small-vehicle-card">
                                <div className="small-card-image">
                                    <img
                                        src={v.image || "/images/car-default.jpg"}
                                        alt={v.name}
                                        onError={(e) => {
                                            e.target.src = "/images/car-default.jpg";
                                            e.target.onerror = null;
                                        }}
                                    />
                                </div>
                                <div className="small-card-body">
                                    <h4>{v.name}</h4>
                                    <div className="small-card-city">
                                        <MapPin size={12} /> {cityName}
                                    </div>
                                    <div className="small-card-footer">
                                        <div className="small-card-price">₹{v.price}/day</div>
                                        <div className="small-card-rating">
                                            <Star size={12} fill="currentColor" /> {v.rating}
                                        </div>
                                    </div>
                                    <span className="small-card-view">View Details</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* SEO Rich Content Section */}
            <section className="vehicle-seo-section">
                <div className="container">
                    <div className="seo-rich-content">
                        <h2>{typeLabel} Rental in <span className="text-saffron">{cityName}</span></h2>
                        <p>
                            Book professional self drive {typeLabel.toLowerCase()} rental, bike rental and chauffeur service in {cityName} with GS Travalio.
                            We bridge the gap between travelers and the best local rental vendors to provide a seamless, transparent experience.
                            Whether you're looking for a short city commute, a family road trip, or a luxury ride for a special event, we have the perfect vehicle for you.
                        </p>
                        <p>
                            GS Travalio ensures that every {vehicle.name} listed on our platform in {cityName} is thoroughly inspected for quality and safety.
                            Our verified vendor network guarantees competitive pricing, instant booking confirmation, and doorstep delivery across all major locations in the city.
                        </p>

                        <div className="natural-seo-keywords">
                            <h4>Explore more rental options</h4>
                            <p>
                                Popular searches in {cityName} include {typeLabel.toLowerCase()} rental in {cityName}, self drive {typeLabel.toLowerCase()} {cityName}, best {typeLabel.toLowerCase()} rental {cityName}, book {typeLabel.toLowerCase()} {cityName}, verified {typeLabel.toLowerCase()} vendors {cityName}, luxury {typeLabel.toLowerCase()} hire {cityName}, and cheap {typeLabel.toLowerCase()} rental {cityName}.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="city-faq" style={{ borderTop: '1px solid #e5e7eb' }}>
                <div className="container">
                    <div className="city-section-header">
                        <h2>Frequently Asked <span className="text-saffron">Questions</span></h2>
                        <p>Got questions about renting a {vehicle.name} in {cityName}? We have answers.</p>
                    </div>
                    <div className="faq-list">
                        <div className={`faq-item ${openFAQ === 0 ? 'open' : ''}`} onClick={() => setOpenFAQ(openFAQ === 0 ? null : 0)}>
                            <div className="faq-question">
                                <h3>Best {typeLabel.toLowerCase()} rental in {cityName}?</h3>
                                <ChevronDown size={20} className={`faq-chevron ${openFAQ === 0 ? 'rotated' : ''}`} />
                            </div>
                            {openFAQ === 0 && <div className="faq-answer"><p>GS Travalio offers the most reliable and verified {typeLabel.toLowerCase()} rental services in {cityName} with the best market prices and doorstep delivery.</p></div>}
                        </div>
                        <div className={`faq-item ${openFAQ === 1 ? 'open' : ''}`} onClick={() => setOpenFAQ(openFAQ === 1 ? null : 1)}>
                            <div className="faq-question">
                                <h3>How to book {vehicle.name} in {cityName}?</h3>
                                <ChevronDown size={20} className={`faq-chevron ${openFAQ === 1 ? 'rotated' : ''}`} />
                            </div>
                            {openFAQ === 1 && <div className="faq-answer"><p>You can book a {vehicle.name} instantly on GS Travalio by selecting your dates, reviewing the vendor details, and clicking on the Rent Now button for real-time confirmation.</p></div>}
                        </div>
                        <div className={`faq-item ${openFAQ === 2 ? 'open' : ''}`} onClick={() => setOpenFAQ(openFAQ === 2 ? null : 2)}>
                            <div className="faq-question">
                                <h3>Are there any hidden charges?</h3>
                                <ChevronDown size={20} className={`faq-chevron ${openFAQ === 2 ? 'rotated' : ''}`} />
                            </div>
                            {openFAQ === 2 && <div className="faq-answer"><p>No, GS Travalio maintains 100% transparency. The price you see is the price you pay, including basic insurance and standard maintenance costs.</p></div>}
                        </div>
                    </div>
                </div>
            </section>

            <ReviewSection reviews={vehicleReviews} title={<>{vehicle.name} <span className="text-saffron">Reviews</span></>} />

            <Footer />
        </div>
    );
};

export default VehicleSEOPage;
