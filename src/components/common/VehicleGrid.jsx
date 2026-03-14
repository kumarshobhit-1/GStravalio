import React, { useState } from 'react';
import { MapPin, Star, Fuel, Users, Settings, Heart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Button from './Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from './ToastContext';
import './VehicleGrid.css';

const VehicleGrid = ({ vehicles, sectionTitle, sectionSubtitle }) => {
    const [favorites, setFavorites] = useState([]);
    const [sortBy, setSortBy] = useState('popular');
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const { showToast } = useToast();

    const handleRentClick = (e) => {
        if (!isAuthenticated) {
            e.preventDefault();
            showToast('Please login to rent a vehicle.', 'error');
            navigate('/login');
        }
    };

    const toggleFavorite = (id) => {
        setFavorites(prev =>
            prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
        );
    };

    let sorted = [...vehicles];
    if (sortBy === 'price-low') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'popular') sorted.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));

    return (
        <section className="vehicle-listing-section" id="vehicles">
            <div className="container">
                {sectionTitle && (
                    <div className="rental-section-head">
                        <h2>{sectionTitle}</h2>
                        {sectionSubtitle && <p>{sectionSubtitle}</p>}
                    </div>
                )}

                <div className="vehicle-grid-header">
                    <p>Showing <strong>{sorted.length}</strong> vehicles</p>
                    <select
                        className="sort-select"
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value)}
                    >
                        <option value="popular">Most Popular</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Highest Rated</option>
                    </select>
                </div>

                <div className="vehicles-grid">
                    {sorted.map(vehicle => (
                        <div className="vehicle-card" key={vehicle.id}>
                            <div className="vehicle-card-image">
                                <img
                                    src={vehicle.image || "/images/car-default.jpg"}
                                    alt={vehicle.name}
                                    loading="lazy"
                                    onError={(e) => {
                                        e.target.src = "/images/car-default.jpg";
                                        e.target.onerror = null;
                                    }}
                                />
                                <span className={`vehicle-badge ${vehicle.badge === 'popular' ? 'badge-popular' : 'badge-verified'}`}>
                                    {vehicle.badge === 'popular' ? '🔥 Popular' : '✓ Verified'}
                                </span>
                                <button
                                    className={`vehicle-favorite ${favorites.includes(vehicle.id) ? 'active' : ''}`}
                                    onClick={() => toggleFavorite(vehicle.id)}
                                >
                                    <Heart size={18} />
                                </button>
                            </div>

                            <div className="vehicle-card-content">
                                <h3>{vehicle.name}</h3>
                                <div className="vehicle-location">
                                    <MapPin size={14} />
                                    <span>{vehicle.city}</span>
                                </div>

                                <div className="vehicle-specs">
                                    <span className="spec-item"><Fuel size={13} /> {vehicle.fuel}</span>
                                    <span className="spec-item"><Users size={13} /> {vehicle.seats} seats</span>
                                    <span className="spec-item"><Settings size={13} /> {vehicle.transmission}</span>
                                </div>

                                <div className="vehicle-card-footer">
                                    <div className="vehicle-price">
                                        <span className="price">₹{vehicle.price.toLocaleString()}</span>
                                        <span className="price-unit">per day</span>
                                    </div>
                                    <div className="vehicle-rating">
                                        <Star size={16} />
                                        <span>{vehicle.rating}</span>
                                        <span style={{ color: 'var(--color-gray-500)', fontWeight: 400, fontSize: '0.8rem' }}>
                                            ({vehicle.reviews})
                                        </span>
                                    </div>
                                </div>

                                <div className="vehicle-card-actions">
                                    <Link to={`/fleet/${vehicle.id}`} style={{ flex: 1 }}>
                                        <Button variant="secondary" className="full-width" size="sm">Details</Button>
                                    </Link>
                                    <a href="/#booking" style={{ flex: 1 }} onClick={handleRentClick}>
                                        <Button variant="saffron" size="sm" className="full-width">
                                            Rent Now
                                        </Button>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default VehicleGrid;
