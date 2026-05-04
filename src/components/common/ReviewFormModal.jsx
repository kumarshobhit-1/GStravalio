import React, { useEffect, useMemo, useState } from 'react';
import { Star, X } from 'lucide-react';
import Button from './Button';
import { submitReview } from '../../services/reviewService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from './ToastContext';
import './ReviewFormModal.css';

const buildInitialState = (user, defaultCity = '') => ({
    name: user?.displayName || '',
    place: defaultCity,
    rating: 5,
    message: '',
    email: user?.email || '',
    photoURL: user?.photoURL || '',
});

const ReviewFormModal = ({ isOpen, onClose, defaultCity = '', onSubmitted }) => {
    const { user, isAuthenticated } = useAuth();
    const { showToast } = useToast();
    const initialState = useMemo(() => buildInitialState(user, defaultCity), [defaultCity, user]);
    const [formData, setFormData] = useState(initialState);
    const [hoverRating, setHoverRating] = useState(0);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setFormData(buildInitialState(user, defaultCity));
            setIsSubmitted(false);
            setHoverRating(0);
        }
    }, [defaultCity, isOpen, user]);

    if (!isOpen) return null;
    if (!isAuthenticated) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await submitReview({
                name: formData.name,
                place: formData.place,
                city: formData.place,
                rating: formData.rating,
                message: formData.message,
                comment: formData.message,
                email: user?.email || formData.email,
                photoURL: user?.photoURL || formData.photoURL,
                userId: user?.uid || '',
            });
            showToast('Review submitted successfully. It is now pending admin approval.', 'success');
            setIsSubmitted(true);
            setTimeout(() => {
                setIsSubmitted(false);
                setFormData(buildInitialState(user, defaultCity));
                onSubmitted?.();
                onClose();
            }, 2200);
        } catch (error) {
            showToast(`Failed to submit review (${error?.code || error?.message || 'unknown-error'}).`, 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const initials = (formData.name || user?.displayName || 'U')
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();

    return (
        <div className="modal-overlay">
            <div className="modal-content review-modal-content">
                <button className="modal-close" onClick={onClose}><X size={24} /></button>

                {isSubmitted ? (
                    <div className="review-success">
                        <div className="success-icon">✅</div>
                        <h2>Thank You!</h2>
                        <p>Your review has been submitted for approval. It will appear on the website soon.</p>
                    </div>
                ) : (
                    <>
                        <div className="modal-header">
                            <h2>Write a <span className="text-saffron">Review</span></h2>
                            <p>Share your experience with GsTravalio.</p>
                        </div>

                        <div className="review-profile-preview">
                            {user?.photoURL ? (
                                <img src={user.photoURL} alt={formData.name || 'User'} className="review-profile-photo" />
                            ) : (
                                <div className="review-profile-fallback">{initials}</div>
                            )}
                            <div>
                                <strong>{user?.email || 'Signed in user'}</strong>
                                <p>Your profile photo is auto-filled from your signed-in account.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="review-form">
                            <div className="form-group">
                                <label>Your Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter your full name"
                                />
                            </div>

                            <div className="form-group">
                                <label>Place *</label>
                                <input
                                    type="text"
                                    name="place"
                                    value={formData.place}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g., Delhi, Mumbai"
                                />
                            </div>

                            <div className="form-group">
                                <label>Rating *</label>
                                <div className="star-rating-input">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={28}
                                            fill={(hoverRating || formData.rating) >= star ? '#f59e0b' : 'none'}
                                            stroke={(hoverRating || formData.rating) >= star ? '#f59e0b' : '#d1d5db'}
                                            strokeWidth={1.5}
                                            onMouseEnter={() => setHoverRating(star)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            onClick={() => setFormData({ ...formData, rating: star })}
                                            style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Share your experience *</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    placeholder="How was the vehicle condition? Driver behavior? Overall service?"
                                ></textarea>
                            </div>

                            <Button type="submit" variant="saffron" className="w-full" disabled={isSubmitting}>
                                {isSubmitting ? 'Submitting...' : 'Submit Review'}
                            </Button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default ReviewFormModal;
