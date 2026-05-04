import React, { useState, useEffect } from 'react';
import { Eye, Trash2 } from 'lucide-react';
import { bookingService } from '../services/bookingService';
import { useToast } from '../components/common/ToastContext';

const AdminBookings = () => {
    const { showToast } = useToast();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingBookingId, setUpdatingBookingId] = useState('');

    useEffect(() => {
        bookingService.getAll()
            .then(setBookings)
            .finally(() => setLoading(false));
    }, []);

    const handleStatusChange = async (id, newStatus) => {
        setUpdatingBookingId(id);
        try {
            const result = await bookingService.updateStatus(id, newStatus);
            setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));

            if (newStatus === 'confirmed') {
                if (result?.emailNotification?.failed) {
                    showToast('Ride confirmed, but confirmation email failed to send.', 'error');
                } else if (result?.emailNotification?.skipped) {
                    showToast('Ride confirmed. Email skipped (missing customer email or EmailJS config).', 'error');
                } else {
                    showToast('Ride confirmed and confirmation email sent to customer.', 'success');
                }
            } else if (newStatus === 'cancelled') {
                if (result?.emailNotification?.failed) {
                    showToast('Booking cancelled, but cancellation email failed to send.', 'error');
                } else if (result?.emailNotification?.skipped) {
                    showToast('Booking cancelled. Email skipped (missing customer email or EmailJS config).', 'error');
                } else {
                    showToast('Booking cancelled and email sent to customer.', 'success');
                }
            } else {
                showToast(`Booking marked as ${newStatus}.`, 'success');
            }
        } catch {
            showToast('Unable to update booking status. Please try again.', 'error');
        } finally {
            setUpdatingBookingId('');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this booking?")) {
            await bookingService.delete(id);
            setBookings(prev => prev.filter(b => b.id !== id));
        }
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Bookings Manager</h2>
            </div>

            {loading ? (
                <p style={{ padding: '1rem', color: '#94a3b8' }}>Loading bookings...</p>
            ) : (
                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Booking ID</th>
                                <th>Customer Name</th>
                                <th>Phone</th>
                                <th>Vehicle</th>
                                <th>City</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.length === 0 && (
                                <tr><td colSpan={8} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>No bookings yet.</td></tr>
                            )}
                            {bookings.map((b) => (
                                <tr key={b.id}>
                                    <td><strong>{b.bookingId || b.id?.slice(0, 8)?.toUpperCase() || '—'}</strong></td>
                                    <td>{b.name}</td>
                                    <td>{b.phone}</td>
                                    <td>{b.vehicle}</td>
                                    <td>{b.city}</td>
                                    <td>{b.pickupDate || b.date || '—'}</td>
                                    <td>
                                        <select
                                            className={`badge ${b.status}`}
                                            value={b.status}
                                            onChange={(e) => handleStatusChange(b.id, e.target.value)}
                                            disabled={updatingBookingId === b.id}
                                            style={{ background: 'transparent', border: '1px solid currentColor', outline: 'none', appearance: 'none', paddingRight: '0.5rem', cursor: 'pointer' }}
                                        >
                                            <option value="pending" style={{ color: '#000' }}>Pending</option>
                                            <option value="confirmed" style={{ color: '#000' }}>Confirmed</option>
                                            <option value="cancelled" style={{ color: '#000' }}>Cancelled</option>
                                        </select>
                                    </td>
                                    <td>
                                        <div className="action-icons">
                                            <button className="icon-btn" title="View Details"><Eye size={16} /></button>
                                            <button className="icon-btn" onClick={() => handleDelete(b.id)} title="Delete"><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminBookings;

