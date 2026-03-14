import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { vehicleData as initialVehicles } from '../data/vehicleData';
import { useToast } from '../components/common/ToastContext';

const AdminVehicles = () => {
    const [vehicles, setVehicles] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const { showToast } = useToast();

    const [formData, setFormData] = useState({
        name: '', city: 'Delhi', price: '', image: '', vendor: '', status: 'active'
    });

    useEffect(() => {
        loadVehicles();
    }, []);

    const loadVehicles = () => {
        setVehicles(initialVehicles);
    };

    const addVehicle = (vehicle) => {
        const newVehicle = {
            ...vehicle,
            id: Date.now().toString()
        };
        setVehicles(prev => [newVehicle, ...prev]);
        showToast('Vehicle added successfully!', 'success');
    };

    const updateVehicle = (id, vehicleData) => {
        setVehicles(prev => prev.map(v => v.id === id ? { ...v, ...vehicleData } : v));
        showToast('Vehicle updated successfully!', 'success');
    };

    const deleteVehicle = (id) => {
        if (window.confirm("Are you sure you want to delete this vehicle?")) {
            setVehicles(prev => prev.filter(v => v.id !== id));
            showToast('Vehicle deleted successfully!', 'success');
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleEdit = (vehicle) => {
        setFormData({
            name: vehicle.name,
            city: vehicle.city || 'Delhi',
            price: vehicle.price,
            image: vehicle.image || '',
            vendor: vehicle.vendor || '',
            status: vehicle.status || 'active'
        });
        setEditingId(vehicle.id);
        setShowForm(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingId !== null) {
            updateVehicle(editingId, formData);
        } else {
            addVehicle(formData);
        }

        setShowForm(false);
        setEditingId(null);
        setFormData({ name: '', city: 'Delhi', price: '', image: '', vendor: '', status: 'active' });
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData({ name: '', city: 'Delhi', price: '', image: '', vendor: '', status: 'active' });
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Vehicles Manager</h2>
                <button className="admin-btn admin-btn-primary" onClick={() => { setShowForm(true); setEditingId(null); }}>
                    <Plus size={18} /> Add Vehicle
                </button>
            </div>

            {showForm && (
                <div className="admin-card" style={{ marginBottom: '2rem' }}>
                    <h3>{editingId !== null ? 'Edit Vehicle' : 'Add New Vehicle'}</h3>
                    <form className="admin-form" style={{ gridTemplateColumns: '1fr 1fr' }} onSubmit={handleSubmit}>
                        <div className="admin-form-group">
                            <label>Vehicle Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="admin-input" placeholder="e.g. Hyundai Creta" required />
                        </div>
                        <div className="admin-form-group">
                            <label>City</label>
                            <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="admin-input" placeholder="e.g. Delhi" required />
                        </div>
                        <div className="admin-form-group">
                            <label>Price / Day</label>
                            <input type="number" name="price" value={formData.price} onChange={handleInputChange} className="admin-input" placeholder="e.g. 2500" required />
                        </div>
                        <div className="admin-form-group">
                            <label>Image URL</label>
                            <input type="text" name="image" value={formData.image} onChange={handleInputChange} className="admin-input" placeholder="/images/vehicles/..." />
                        </div>
                        <div className="admin-form-group">
                            <label>Vendor Name</label>
                            <input type="text" name="vendor" value={formData.vendor} onChange={handleInputChange} className="admin-input" placeholder="Vendor Co." />
                        </div>
                        <div className="admin-form-group">
                            <label>Status</label>
                            <select name="status" value={formData.status} onChange={handleInputChange} className="admin-input">
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                        <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                            <button type="submit" className="admin-btn admin-btn-primary" style={{ marginRight: '1rem' }}>
                                {editingId !== null ? 'Update Vehicle' : 'Save Vehicle'}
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
                            <th>Image</th>
                            <th>Name</th>
                            <th>City</th>
                            <th>Price</th>
                            <th>Vendor</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {vehicles.map((v) => (
                            <tr key={v.id}>
                                <td><img src={v.image || '/images/car-default.jpg'} alt={v.name} style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} /></td>
                                <td><strong>{v.name}</strong></td>
                                <td>{v.city || 'Delhi'}</td>
                                <td>₹{v.price}</td>
                                <td>{v.vendor || '-'}</td>
                                <td><span className={`badge ${v.status === 'inactive' ? 'cancelled' : 'active'}`}>{v.status || 'active'}</span></td>
                                <td>
                                    <div className="action-icons">
                                        <button className="icon-btn" onClick={() => handleEdit(v)}><Edit size={16} /></button>
                                        <button className="icon-btn" onClick={() => deleteVehicle(v.id)}><Trash2 size={16} /></button>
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

export default AdminVehicles;
