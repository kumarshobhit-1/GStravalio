import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';

const defaultVendors = [
    { id: 1, name: 'Delhi Car Rentals', phone: '+91 9876543210', city: 'Delhi', status: 'active' },
    { id: 2, name: 'Mumbai Riders', phone: '+91 8765432109', city: 'Mumbai', status: 'active' },
    { id: 3, name: 'Goa Bikes Co', phone: '+91 7654321098', city: 'Goa', status: 'pending' },
];

const AdminVendors = () => {
    const [vendors, setVendors] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: '', phone: '', city: '', status: 'active'
    });

    useEffect(() => {
        setVendors(defaultVendors);
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleEdit = (vendor) => {
        setFormData({
            name: vendor.name,
            phone: vendor.phone,
            city: vendor.city,
            status: vendor.status
        });
        setEditingId(vendor.id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this vendor?")) {
            setVendors(prev => prev.filter(v => v.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId !== null) {
            setVendors(prev => prev.map(v => v.id === editingId ? { ...v, ...formData, id: editingId } : v));
        } else {
            const newVendor = {
                ...formData,
                id: Date.now()
            };
            setVendors(prev => [newVendor, ...prev]);
        }

        setShowForm(false);
        setEditingId(null);
        setFormData({ name: '', phone: '', city: '', status: 'active' });
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData({ name: '', phone: '', city: '', status: 'active' });
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Vendors Manager</h2>
                <button className="admin-btn admin-btn-primary" onClick={() => { setShowForm(true); setEditingId(null); }}>
                    <Plus size={18} /> Add Vendor
                </button>
            </div>

            {showForm && (
                <div className="admin-card" style={{ marginBottom: '2rem' }}>
                    <h3>{editingId !== null ? 'Edit Vendor' : 'Add New Vendor'}</h3>
                    <form className="admin-form" style={{ gridTemplateColumns: '1fr 1fr' }} onSubmit={handleSubmit}>
                        <div className="admin-form-group">
                            <label>Agency Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="admin-input" placeholder="Vendor Agency Ltd." required />
                        </div>
                        <div className="admin-form-group">
                            <label>Phone Number</label>
                            <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} className="admin-input" placeholder="+91 XXXXX XXXXX" required />
                        </div>
                        <div className="admin-form-group">
                            <label>City</label>
                            <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="admin-input" placeholder="e.g. Bangalore" required />
                        </div>
                        <div className="admin-form-group">
                            <label>Status</label>
                            <select name="status" value={formData.status} onChange={handleInputChange} className="admin-input">
                                <option value="active">Active</option>
                                <option value="pending">Pending</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                        <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                            <button type="submit" className="admin-btn admin-btn-primary" style={{ marginRight: '1rem' }}>
                                {editingId !== null ? 'Update Vendor' : 'Save Vendor'}
                            </button>
                            <button type="button" className="admin-btn admin-btn-outline" onClick={handleCancel}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="admin-table-wrapper">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Agency Name</th>
                            <th>Phone</th>
                            <th>City</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {vendors.map((v) => (
                            <tr key={v.id}>
                                <td>#{v.id}</td>
                                <td><strong>{v.name}</strong></td>
                                <td>{v.phone}</td>
                                <td>{v.city}</td>
                                <td>
                                    <span className={`badge ${v.status === 'inactive' ? 'cancelled' : v.status}`}>{v.status}</span>
                                </td>
                                <td>
                                    <div className="action-icons">
                                        <button className="icon-btn" onClick={() => handleEdit(v)}><Edit size={16} /></button>
                                        <button className="icon-btn" onClick={() => handleDelete(v.id)}><Trash2 size={16} /></button>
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

export default AdminVendors;
