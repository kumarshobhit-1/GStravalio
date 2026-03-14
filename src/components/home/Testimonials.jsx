import React from 'react';
import { Star } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';
import '../common/ScrollReveal.css';
import './Testimonials.css';

const reviews = [
    { name: 'Rahul Sharma', city: 'Delhi', rating: 5, text: 'Booked a Hyundai Creta for a weekend trip. The vendor was professional, car was spotless. GsTravalio made everything seamless!', initials: 'RS' },
    { name: 'Priya Nair', city: 'Mumbai', rating: 5, text: 'I rent scooties every month for my commute. The prices are unbeatable and the verified vendor badge gives me peace of mind.', initials: 'PN' },
    { name: 'Amit Patel', city: 'Bangalore', rating: 4, text: 'Used the chauffeur service for a corporate event. Driver was punctual, well-dressed, and knew the routes perfectly.', initials: 'AP' },
    { name: 'Sneha Reddy', city: 'Hyderabad', rating: 5, text: 'First time renting a bike online and the process was incredibly smooth. Will definitely use GsTravalio again!', initials: 'SR' },
    { name: 'Vikram Singh', city: 'Jaipur', rating: 5, text: 'Rented a Thar for exploring Jaipur forts. What an experience! The vehicle was in perfect condition. Highly recommend.', initials: 'VS' },
    { name: 'Ananya Das', city: 'Pune', rating: 4, text: 'As a vendor, listing my fleet on GsTravalio has been fantastic. My bookings have increased by 40% in just 2 months!', initials: 'AD' },
];

const Testimonials = () => {
    const headerRef = useScrollReveal();
    // Duplicate for seamless infinite scroll
    const allReviews = [...reviews, ...reviews];

    return (
        <section className="testimonials-section">
            <div className="container">
                <div className="section-header scroll-reveal" ref={headerRef}>
                    <span className="subtitle">Customer Love</span>
                    <h2>What Our Users <span className="text-saffron">Say</span></h2>
                    <p style={{ color: 'var(--color-gray-500)', maxWidth: 500, margin: '0 auto' }}>
                        Thousands of happy customers across India trust GsTravalio for their rental needs.
                    </p>
                </div>
            </div>

            <div className="testimonials-track-wrapper">
                <div className="testimonials-track">
                    {allReviews.map((review, i) => (
                        <div key={i} className="testimonial-card">
                            <div className="testimonial-stars">
                                {[...Array(5)].map((_, j) => (
                                    <Star key={j} size={16} fill={j < review.rating ? 'currentColor' : 'none'} />
                                ))}
                            </div>
                            <p className="testimonial-text">"{review.text}"</p>
                            <div className="testimonial-author">
                                <div className="author-avatar">{review.initials}</div>
                                <div className="author-info">
                                    <h4>{review.name}</h4>
                                    <p>{review.city}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
