import React, { useState } from 'react';
import { Star, X } from 'lucide-react';
import Button from './Button';
import { submitReview } from '../../services/reviewService';
import './ReviewFormModal.css';

const ReviewFormModal = ({ isOpen, onClose, defaultCity = '' }) => {
    const [formData, setFormData] = useState({
        name: '',
        city: defaultCity,
        rating: 5,
        comment: ''
    });
    const [hoverRating, setHoverRating] = useState(0);
    const [isSubmitted, setIsSubmitted] = useState(false);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        submitReview(formData);
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', city: defaultCity, rating: 5, comment: '' });
            onClose();
        }, 3000);
    };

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
                                <label>City *</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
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
                                    name="comment"
                                    value={formData.comment}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    placeholder="How was the vehicle condition? Driver behavior? Overall service?"
                                ></textarea>
                            </div>

                            <Button type="submit" variant="saffron" className="w-full">Submit Review</Button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default ReviewFormModal;
