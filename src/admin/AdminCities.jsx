import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { allCities as initialCities } from '../data/seoData';

const AdminCities = () => {
    const [cities, setCities] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingSlug, setEditingSlug] = useState(null);

    const [formData, setFormData] = useState({
        name: '', slug: '', title: '', description: ''
    });

    useEffect(() => {
        setCities(initialCities);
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
            description: city.description || `Best car and bike rental services in ${city.name}...`
        });
        setEditingSlug(city.slug);
        setShowForm(true);
    };

    const handleDelete = (slug) => {
        if (window.confirm("Are you sure you want to delete this city?")) {
            setCities(prev => prev.filter(c => c.slug !== slug));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingSlug !== null) {
            setCities(prev => prev.map(c => c.slug === editingSlug ? { ...c, ...formData } : c));
        } else {
            setCities(prev => [...prev, { ...formData }]);
        }

        setShowForm(false);
        setEditingSlug(null);
        setFormData({ name: '', slug: '', title: '', description: '' });
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingSlug(null);
        setFormData({ name: '', slug: '', title: '', description: '' });
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Cities Manager</h2>
                <button className="admin-btn admin-btn-primary" onClick={() => { setShowForm(true); setEditingSlug(null); }}>
                    <Plus size={18} /> Add City
                </button>
            </div>

            {showForm && (
                <div className="admin-card" style={{ marginBottom: '2rem' }}>
                    <h3>{editingSlug !== null ? 'Edit City' : 'Add New City'}</h3>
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
                        <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                            <button type="submit" className="admin-btn admin-btn-primary" style={{ marginRight: '1rem' }}>
                                {editingSlug !== null ? 'Update City' : 'Save City'}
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
                            <th>City Name</th>
                            <th>Slug</th>
                            <th>SEO Title</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cities.map((city) => (
                            <tr key={city.slug}>
                                <td><strong>{city.name}</strong></td>
                                <td>/{city.slug}</td>
                                <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {city.title || `Rent Cars & Bikes in ${city.name} | Verified Vendors - GsTravalio`}
                                </td>
                                <td>
                                    <div className="action-icons">
                                        <button className="icon-btn" onClick={() => handleEdit(city)}><Edit size={16} /></button>
                                        <button className="icon-btn" onClick={() => handleDelete(city.slug)}><Trash2 size={16} /></button>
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

export default AdminCities;
