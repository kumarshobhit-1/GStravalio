import React, { useEffect, useState } from 'react';
import { Check, Eye, Trash2, X, XCircle } from 'lucide-react';
import { reviewService } from '../services/reviewService';
import { useToast } from '../components/common/ToastContext';
import '../components/common/ReviewFormModal.css';

const STATUS_META = {
    pending: { label: 'Pending', badge: 'pending' },
    confirmed: { label: 'Confirmed', badge: 'success' },
    rejected: { label: 'Rejected', badge: 'rejected' },
};

const formatDate = (value) => {
    if (!value) return '—';
    return new Date(value?.toMillis?.() ?? value).toLocaleDateString();
};

const ReviewDetailModal = ({ review, onClose }) => (
    <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content review-modal-content" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={onClose}><X size={24} /></button>
            <div className="modal-header">
                <h2>Review Details</h2>
                <p>Inspect review before moderation.</p>
            </div>
            <div className="review-profile-preview">
                {review.photoURL ? (
                    <img src={review.photoURL} alt={review.name} className="review-profile-photo" />
                ) : (
                    <div className="review-profile-fallback">
                        {(review.name || 'U').split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}
                    </div>
                )}
                <div>
                    <strong>{review.name}</strong>
                    <p>{review.email || 'No email available'}</p>
                </div>
            </div>
            <div style={{ display: 'grid', gap: '0.8rem', color: 'var(--color-charcoal)' }}>
                <div><strong>Place:</strong> {review.place || review.city || '—'}</div>
                <div><strong>Rating:</strong> {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
                <div><strong>Status:</strong> {STATUS_META[review.status]?.label || review.status}</div>
                <div><strong>Submitted:</strong> {formatDate(review.createdAt)}</div>
                <div><strong>Message:</strong></div>
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.9rem', lineHeight: 1.7, color: 'var(--color-charcoal)', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                    {review.message || review.comment || '—'}
                </div>
            </div>
        </div>
    </div>
);

const AdminReviews = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processingId, setProcessingId] = useState(null);
    const [selectedReview, setSelectedReview] = useState(null);
    const { showToast } = useToast();

    useEffect(() => {
        reviewService.getAll()
            .then(setReviews)
            .finally(() => setLoading(false));
    }, []);

    const handleStatusChange = async (review, newStatus) => {
        setProcessingId(review.id);
        try {
            if (newStatus === 'confirmed') {
                await reviewService.confirm(review.id);
            } else {
                await reviewService.reject(review.id);
            }
            setReviews((prev) => prev.map((item) => item.id === review.id ? { ...item, status: newStatus } : item));
            showToast(`Review ${newStatus === 'confirmed' ? 'confirmed' : 'rejected'} successfully.`, 'success');
        } catch (error) {
            showToast(`Failed to update review (${error?.code || error?.message || 'unknown-error'}).`, 'error');
        } finally {
            setProcessingId(null);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this review?')) {
            return;
        }

        setProcessingId(id);
        try {
            await reviewService.delete(id);
            setReviews((prev) => prev.filter((item) => item.id !== id));
            showToast('Review deleted successfully.', 'success');
        } catch (error) {
            showToast(`Failed to delete review (${error?.code || error?.message || 'unknown-error'}).`, 'error');
        } finally {
            setProcessingId(null);
        }
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Reviews Manager</h2>
            </div>

            {loading ? (
                <p style={{ padding: '1rem', color: '#94a3b8' }}>Loading reviews...</p>
            ) : (
                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Place</th>
                                <th>Rating</th>
                                <th>Message</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reviews.length === 0 && (
                                <tr>
                                    <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>No reviews submitted yet.</td>
                                </tr>
                            )}
                            {reviews.map((review) => (
                                <tr key={review.id} style={{ opacity: review.status === 'rejected' ? 0.65 : 1 }}>
                                    <td>
                                        <strong>{review.name}</strong>
                                        <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{review.email || '—'}</div>
                                    </td>
                                    <td>{review.place || review.city || '—'}</td>
                                    <td style={{ color: '#ff9d00' }}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</td>
                                    <td style={{ maxWidth: '320px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        "{review.message || review.comment || '—'}"
                                    </td>
                                    <td>{formatDate(review.createdAt)}</td>
                                    <td>
                                        <span className={`badge ${STATUS_META[review.status]?.badge || 'pending'}`}>
                                            {STATUS_META[review.status]?.label || review.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="action-icons">
                                            <button className="icon-btn" title="View Details" onClick={() => setSelectedReview(review)}>
                                                <Eye size={16} />
                                            </button>
                                            {review.status === 'pending' && (
                                                <>
                                                    <button className="icon-btn success" title="Confirm" disabled={processingId === review.id} onClick={() => handleStatusChange(review, 'confirmed')}><Check size={16} /></button>
                                                    <button className="icon-btn danger" title="Reject" disabled={processingId === review.id} onClick={() => handleStatusChange(review, 'rejected')}><XCircle size={16} /></button>
                                                </>
                                            )}
                                            <button className="icon-btn" title="Delete" disabled={processingId === review.id} onClick={() => handleDelete(review.id)}><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {selectedReview && <ReviewDetailModal review={selectedReview} onClose={() => setSelectedReview(null)} />}
        </div>
    );
};

export default AdminReviews;
