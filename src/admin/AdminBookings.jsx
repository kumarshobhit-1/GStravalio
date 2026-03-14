import React, { useState, useEffect } from 'react';
import { Eye, Trash2 } from 'lucide-react';

const defaultBookings = [
    { id: 'BKN-1004', name: 'Rahul Sharma', phone: '+91 9123456780', vehicle: 'Hyundai Creta', city: 'Delhi', date: 'Oct 24, 2026', status: 'pending' },
    { id: 'BKN-1005', name: 'Ananya Gupta', phone: '+91 8123456789', vehicle: 'Royal Enfield', city: 'Goa', date: 'Oct 25, 2026', status: 'confirmed' },
    { id: 'BKN-1006', name: 'Vikram Singh', phone: '+91 7123456788', vehicle: 'Thar 4x4', city: 'Jaipur', date: 'Oct 21, 2026', status: 'cancelled' },
    { id: 'BKN-1007', name: 'Priya Patel', phone: '+91 9988776655', vehicle: 'Toyota Innova (Chauffeur)', city: 'Mumbai', date: 'Oct 20, 2026', status: 'confirmed' },
];

const AdminBookings = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        setBookings(defaultBookings);
    }, []);

    const handleStatusChange = (id, newStatus) => {
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this booking?")) {
            setBookings(prev => prev.filter(b => b.id !== id));
        }
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Bookings Manager</h2>
            </div>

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
                        {bookings.map((b) => (
                            <tr key={b.id}>
                                <td><strong>{b.id}</strong></td>
                                <td>{b.name}</td>
                                <td>{b.phone}</td>
                                <td>{b.vehicle}</td>
                                <td>{b.city}</td>
                                <td>{b.date}</td>
                                <td>
                                    <select
                                        className={`badge ${b.status}`}
                                        value={b.status}
                                        onChange={(e) => handleStatusChange(b.id, e.target.value)}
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
        </div>
    );
};

export default AdminBookings;
