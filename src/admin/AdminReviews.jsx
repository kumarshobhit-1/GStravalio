import React, { useState, useEffect } from 'react';
import { Check, X, Trash2 } from 'lucide-react';

const defaultReviews = [
    { id: 1, name: 'Alex M.', rating: 5, comment: 'Amazing service and very clean cars. Highly recommended in Delhi.', status: 'approved', date: 'Oct 20, 2026' },
    { id: 2, name: 'Pooja J.', rating: 4, comment: 'Good trip but vendor was 10 mins late for delivery.', status: 'pending', date: 'Oct 22, 2026' },
    { id: 3, name: 'Rahul R.', rating: 1, comment: 'Test spam message http://spam-link.com', status: 'rejected', date: 'Oct 24, 2026' },
];

const AdminReviews = () => {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        setReviews(defaultReviews);
    }, []);

    const handleStatusChange = (id, newStatus) => {
        setReviews(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this review?")) {
            setReviews(prev => prev.filter(r => r.id !== id));
        }
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Reviews Manager</h2>
            </div>

            <div className="admin-table-wrapper">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Rating</th>
                            <th>Comment</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reviews.map((r) => (
                            <tr key={r.id}>
                                <td><strong>{r.name}</strong></td>
                                <td style={{ color: '#ff9d00' }}>
                                    {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                                </td>
                                <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    "{r.comment}"
                                </td>
                                <td>{r.date}</td>
                                <td>
                                    <span className={`badge ${r.status}`}>{r.status}</span>
                                </td>
                                <td>
                                    <div className="action-icons">
                                        {r.status === 'pending' && (
                                            <>
                                                <button className="icon-btn" style={{ color: '#4ade80' }} title="Approve" onClick={() => handleStatusChange(r.id, 'approved')}><Check size={16} /></button>
                                                <button className="icon-btn" style={{ color: '#f87171' }} title="Reject" onClick={() => handleStatusChange(r.id, 'rejected')}><X size={16} /></button>
                                            </>
                                        )}
                                        <button className="icon-btn" title="Delete" onClick={() => handleDelete(r.id)}><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminReviews;
