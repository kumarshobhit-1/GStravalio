import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { cityService } from '../services/cityService';
import { useToast } from '../components/common/ToastContext';

const AdminCities = () => {
    const [cities, setCities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const { showToast } = useToast();

    const [formData, setFormData] = useState({
        name: '', slug: '', title: '', description: '', status: 'active'
    });

    useEffect(() => {
        cityService.getAll()
            .then(setCities)
            .finally(() => setLoading(false));
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleEdit = (city) => {
        setFormData({
            name: city.name,
            slug: city.slug,
            title: city.title || `Rent Cars & Bikes in ${city.name} | Verified Vendors - GsTravalio`,
            description: city.description || `Best car and bike rental services in ${city.name}...`,
            status: city.status || 'active',
        });
        setEditingId(city.id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this city?")) {
            await cityService.delete(id);
            setCities(prev => prev.filter(c => c.id !== id));
            showToast('City deleted successfully!', 'success');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const normalizedSlug = formData.slug.trim().toLowerCase().replace(/\s+/g, '-');

        const isDuplicateSlug = cities.some((city) => city.slug === normalizedSlug && city.id !== editingId);
        if (isDuplicateSlug) {
            showToast('Slug already exists. Please use a unique slug.', 'error');
            return;
        }

        setSaving(true);
        try {
            const payload = {
                ...formData,
                slug: normalizedSlug,
            };

            if (editingId !== null) {
                await cityService.update(editingId, payload);
                setCities(prev => prev.map(c => c.id === editingId ? { ...c, ...payload, id: editingId } : c));
                showToast('City updated successfully!', 'success');
            } else {
                const newCity = await cityService.create(payload);
                setCities(prev => [newCity, ...prev]);
                showToast('City added successfully!', 'success');
            }

            setShowForm(false);
            setEditingId(null);
            setFormData({ name: '', slug: '', title: '', description: '', status: 'active' });
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData({ name: '', slug: '', title: '', description: '', status: 'active' });
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Cities Manager</h2>
                <button className="admin-btn admin-btn-primary" onClick={() => { setShowForm(true); setEditingId(null); }}>
                    <Plus size={18} /> Add City
                </button>
            </div>

            {showForm && (
                <div className="admin-card" style={{ marginBottom: '2rem' }}>
                    <h3>{editingId !== null ? 'Edit City' : 'Add New City'}</h3>
                    <form className="admin-form" style={{ gridTemplateColumns: '1fr 1fr' }} onSubmit={handleSubmit}>
                        <div className="admin-form-group">
                            <label>City Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="admin-input" placeholder="e.g. Pune" required />
                        </div>
                        <div className="admin-form-group">
                            <label>Slug</label>
                            <input type="text" name="slug" value={formData.slug} onChange={handleInputChange} className="admin-input" placeholder="e.g. pune" required />
                        </div>
                        <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                            <label>SEO Title</label>
                            <input type="text" name="title" value={formData.title} onChange={handleInputChange} className="admin-input" placeholder="Rent Cars & Bikes in Pune - GsTravalio" />
                        </div>
                        <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                            <label>SEO Description</label>
                            <textarea name="description" value={formData.description} onChange={handleInputChange} className="admin-input" placeholder="Best car and bike rental services in Pune..."></textarea>
                        </div>
                        <div className="admin-form-group">
                            <label>Status</label>
                            <select name="status" value={formData.status} onChange={handleInputChange} className="admin-input">
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                        <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                            <button type="submit" className="admin-btn admin-btn-primary" style={{ marginRight: '1rem' }} disabled={saving}>
                                {saving ? 'Saving...' : (editingId !== null ? 'Update City' : 'Save City')}
                            </button>
                            <button type="button" className="admin-btn admin-btn-outline" onClick={handleCancel}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            {loading ? (
                <p style={{ padding: '1rem', color: '#94a3b8' }}>Loading cities...</p>
            ) : (
            <div className="admin-table-wrapper">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>City Name</th>
                            <th>Slug</th>
                            <th>SEO Title</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cities.length === 0 && (
                            <tr><td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>No cities yet. Add one above.</td></tr>
                        )}
                        {cities.map((city) => (
                            <tr key={city.id}>
                                <td><strong>{city.name}</strong></td>
                                <td>/{city.slug}</td>
                                <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {city.title || `Rent Cars & Bikes in ${city.name} | Verified Vendors - GsTravalio`}
                                </td>
                                <td><span className={`badge ${city.status === 'inactive' ? 'cancelled' : 'active'}`}>{city.status || 'active'}</span></td>
                                <td>
                                    <div className="action-icons">
                                        <button className="icon-btn" onClick={() => handleEdit(city)}><Edit size={16} /></button>
                                        <button className="icon-btn" onClick={() => handleDelete(city.id)}><Trash2 size={16} /></button>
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

export default AdminCities;
