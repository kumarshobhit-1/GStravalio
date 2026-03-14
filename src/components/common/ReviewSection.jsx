import React, { useState } from 'react';
import { Star, ChevronDown } from 'lucide-react';
import { getAggregateRating } from '../../utils/reviewGenerator';
import ReviewFormModal from './ReviewFormModal';
import Button from './Button';
import './ReviewSection.css';

/* ─── Star Rating Display ───────────────────────────────── */
const StarRating = ({ rating, size = 16 }) => (
    <div className="star-rating">
        {[1, 2, 3, 4, 5].map(i => (
            <Star
                key={i}
                size={size}
                fill={i <= Math.round(rating) ? '#f59e0b' : 'none'}
                stroke={i <= Math.round(rating) ? '#f59e0b' : '#d1d5db'}
                strokeWidth={1.5}
            />
        ))}
    </div>
);

/* ─── Inline Trust Badges ───────────────────────────────── */
const TrustBadgesInline = () => (
    <div className="review-trust-badges">
        <div className="trust-badge-item">
            <span className="trust-badge-icon">✅</span>
            <span>Verified Vendors</span>
        </div>
        <div className="trust-badge-item">
            <span className="trust-badge-icon">🛡️</span>
            <span>Secure Booking</span>
        </div>
        <div className="trust-badge-item">
            <span className="trust-badge-icon">📞</span>
            <span>24/7 Support</span>
        </div>
        <div className="trust-badge-item">
            <span className="trust-badge-icon">💰</span>
            <span>Best Price</span>
        </div>
    </div>
);

/* ─── Review Section Component ──────────────────────────── */
const ReviewSection = ({ reviews, title, showTrustBadges = true }) => {
    const [showAll, setShowAll] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Default city fallback logic based on first review or generic
    const defaultCity = reviews && reviews.length > 0 && reviews[0].city ? reviews[0].city : '';

    const agg = getAggregateRating(reviews);
    const displayed = showAll ? reviews : reviews.slice(0, 3);

    return (
        <section className="review-section">
            <div className="container">
                {/* Trust Badges */}
                {showTrustBadges && <TrustBadgesInline />}

                {/* Header */}
                <div className="review-header">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                        <h2 style={{ marginBottom: 0 }}>{title || <>Customer <span className="text-saffron">Reviews</span></>}</h2>
                        <Button variant="outline" size="sm" onClick={() => setIsModalOpen(true)}>Write a Review</Button>
                    </div>
                    <div className="review-summary">
                        <div className="review-avg-rating">
                            <span className="review-avg-number">{agg.average}</span>
                            <span className="review-avg-label">/ 5</span>
                        </div>
                        <StarRating rating={agg.average} size={20} />
                        <span className="review-count">Based on {agg.count} reviews</span>
                    </div>
                    <p className="review-seo-line">
                        Customers rated this service <strong>{agg.average}/5</strong> stars — trusted by {agg.count}+ verified users on GsTravalio.
                    </p>
                </div>

                {/* Review Cards */}
                <div className="review-cards">
                    {displayed.map((review, i) => (
                        <div key={i} className="review-card">
                            <div className="review-card-top">
                                <div className="review-avatar">{review.name.split(' ').map(n => n[0]).join('')}</div>
                                <div>
                                    <div className="review-name">{review.name}</div>
                                    <div className="review-date">{review.date}</div>
                                </div>
                                <div className="review-card-stars">
                                    <StarRating rating={review.rating} size={14} />
                                </div>
                            </div>
                            <p className="review-comment">{review.comment}</p>
                        </div>
                    ))}
                </div>

                {reviews.length > 3 && !showAll && (
                    <button className="review-show-more" onClick={() => setShowAll(true)}>
                        Show All Reviews <ChevronDown size={16} />
                    </button>
                )}

                <ReviewFormModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    defaultCity={defaultCity}
                />
            </div>
        </section>
    );
};

export default ReviewSection;
