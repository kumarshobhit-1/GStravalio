import { v4 as uuidv4 } from 'uuid';

/**
 * GsTravalio — Review Service
 * Manages customer reviews using static logic
 */

const defaultReviews = [
    { id: '1', name: 'Alex M.', rating: 5, comment: 'Amazing service and very clean cars. Highly recommended in Delhi.', status: 'approved', date: 'Oct 20, 2026', timestamp: Date.now() - 1000 * 60 * 60 * 48 },
    { id: '2', name: 'Pooja J.', rating: 4, comment: 'Good trip but vendor was 10 mins late for delivery.', status: 'pending', date: 'Oct 22, 2026', timestamp: Date.now() - 1000 * 60 * 60 * 24 },
    { id: '3', name: 'Rahul R.', rating: 1, comment: 'Test spam message http://spam-link.com', status: 'rejected', date: 'Oct 24, 2026', timestamp: Date.now() },
];

export const submitReview = (data) => {
    const newReview = {
        id: uuidv4(),
        name: data.name,
        city: data.city,
        rating: Number(data.rating),
        comment: data.comment,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        timestamp: Date.now(),
        status: 'pending' // pending | approved | rejected
    };

    return newReview;
};

export const getReviews = (status = null) => {
    let reviews = [...defaultReviews];
    // Sort by newest first
    reviews.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

    if (status) {
        return reviews.filter(r => r.status === status);
    }
    return reviews;
};
