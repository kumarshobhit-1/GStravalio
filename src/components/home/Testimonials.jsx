import React, { useEffect, useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';
import Button from '../common/Button';
import AuthRequiredCard from '../common/AuthRequiredCard';
import ReviewFormModal from '../common/ReviewFormModal';
import { reviewService } from '../../services/reviewService';
import { useAuth } from '../../context/AuthContext';
import '../common/ScrollReveal.css';
import './Testimonials.css';

const toInitials = (name = 'User') => name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const formatReview = (review) => ({
    id: review.id,
    name: review.name,
    city: review.place || review.city || 'India',
    rating: review.rating,
    text: review.message || review.comment,
    initials: toInitials(review.name),
    photoURL: review.photoURL || '',
});

const Testimonials = () => {
    const headerRef = useScrollReveal();
    const { isAuthenticated } = useAuth();
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        reviewService.getApproved()
            .then((rows) => setReviews(rows.slice(0, 6).map(formatReview)))
            .finally(() => setLoading(false));
    }, []);

    const shouldLoop = reviews.length >= 3;

    const allReviews = useMemo(() => {
        if (reviews.length === 0) {
            return [];
        }
        return shouldLoop ? [...reviews, ...reviews] : reviews;
    }, [reviews, shouldLoop]);

    return (
        <section className="testimonials-section">
            <div className="container">
                <div className="section-header scroll-reveal" ref={headerRef}>
                    <span className="subtitle">Customer Love</span>
                    <h2>What Our Users <span className="text-saffron">Say</span></h2>
                    <p style={{ color: 'var(--color-gray-500)', maxWidth: 500, margin: '0 auto' }}>
                        Thousands of happy customers across India trust GsTravalio for their rental needs.
                    </p>
                    {isAuthenticated && (
                        <div className="testimonials-action-row">
                            <Button variant="secondary" size="sm" onClick={() => setIsModalOpen(true)}>
                                Write a Review
                            </Button>
                        </div>
                    )}
                    {!isAuthenticated && (
                        <div className="testimonials-action-row" style={{ marginTop: '1rem' }}>
                            <AuthRequiredCard
                                compact
                                title="Login to Write a Review"
                                description="Sign in to submit your experience and rating."
                                ctaLabel="Login"
                                fromPath={window.location.pathname}
                            />
                        </div>
                    )}
                </div>
            </div>

            <div className="testimonials-track-wrapper">
                {loading ? (
                    <div className="testimonials-empty-state">Loading reviews...</div>
                ) : allReviews.length === 0 ? (
                    <div className="testimonials-empty-state">No approved reviews yet.</div>
                ) : (
                    <div className={`testimonials-track ${shouldLoop ? '' : 'testimonials-track-static'}`}>
                        {allReviews.map((review, i) => (
                            <div key={`${review.id}-${i}`} className="testimonial-card">
                                <div className="testimonial-stars">
                                    {[...Array(5)].map((_, j) => (
                                        <Star key={j} size={16} fill={j < review.rating ? 'currentColor' : 'none'} />
                                    ))}
                                </div>
                                <p className="testimonial-text">"{review.text}"</p>
                                <div className="testimonial-author">
                                    <div className="author-avatar">
                                        {review.photoURL ? (
                                            <img src={review.photoURL} alt={review.name} className="author-avatar-image" />
                                        ) : (
                                            review.initials
                                        )}
                                    </div>
                                    <div className="author-info">
                                        <h4>{review.name}</h4>
                                        <p>{review.city}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <ReviewFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmitted={() => setIsModalOpen(false)} />
        </section>
    );
};

export default Testimonials;
