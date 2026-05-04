import React, { useState, useEffect, useRef } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { vehicleService } from '../services/vehicleService';
import { vendorService } from '../services/vendorService';
import { useToast } from '../components/common/ToastContext';

const EMPTY_FORM = { name: '', city: 'Delhi', price: '', seats: '', type: 'car', image: '', vendor: '', vendorId: '', status: 'active' };
const MAX_FALLBACK_IMAGE_SIZE_BYTES = 700 * 1024;

const fileToDataUrl = (file) =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });

const fileToCompressedDataUrl = async (file, maxBytes = MAX_FALLBACK_IMAGE_SIZE_BYTES) => {
    const originalDataUrl = await fileToDataUrl(file);

    const image = await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = originalDataUrl;
    });

    const canvas = document.createElement('canvas');
    const maxSide = 1280;
    const ratio = Math.min(1, maxSide / Math.max(image.width, image.height));
    canvas.width = Math.max(1, Math.round(image.width * ratio));
    canvas.height = Math.max(1, Math.round(image.height * ratio));

    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

    let quality = 0.85;
    let result = canvas.toDataURL('image/jpeg', quality);
    while (result.length > maxBytes * 1.37 && quality > 0.35) {
        quality -= 0.1;
        result = canvas.toDataURL('image/jpeg', quality);
    }

    if (result.length > maxBytes * 1.37) {
        throw new Error('fallback-image-too-large');
    }

    return result;
};

const AdminVehicles = () => {
    const [vehicles, setVehicles] = useState([]);
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const fileInputRef = useRef(null);
    const { showToast } = useToast();

    useEffect(() => {
        Promise.all([
            vehicleService.getAll(),
            vendorService.getVendors(),
        ]).then(([vehicleRows, vendorRows]) => {
            setVehicles(vehicleRows);
            setVendors(vendorRows);
        }).finally(() => setLoading(false));
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const handleEdit = (vehicle) => {
        const matchedVendor = vendors.find((v) => v.id === vehicle.vendorId || v.name === vehicle.vendor);
        setFormData({
            name: vehicle.name,
            city: vehicle.city || 'Delhi',
            price: vehicle.price,
            seats: vehicle.seats || '',
            type: vehicle.type || 'car',
            image: vehicle.image || '',
            vendor: matchedVendor?.name || vehicle.vendor || '',
            vendorId: matchedVendor?.id || vehicle.vendorId || '',
            status: vehicle.status || 'active',
        });
        setImageFile(null);
        setImagePreview(vehicle.image || '');
        setEditingId(vehicle.id);
        setShowForm(true);
    };

    const handleVendorSelect = (e) => {
        const selectedId = e.target.value;
        const selectedVendor = vendors.find((v) => v.id === selectedId);
        setFormData((prev) => ({
            ...prev,
            vendorId: selectedId,
            vendor: selectedVendor?.name || '',
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            let resolvedImage = (formData.image || '').trim();

            if (imageFile) {
                // Save image directly in Firestore-compatible format to avoid Storage CORS issues.
                resolvedImage = await fileToCompressedDataUrl(imageFile);
            }

            if (!resolvedImage) {
                showToast('Image is required. Upload a file or provide image URL.', 'error');
                return;
            }

            const payload = {
                ...formData,
                price: Number(formData.price),
                ...(formData.type !== 'bike' && { seats: Number(formData.seats) || 4 }),
                image: resolvedImage,
                images: [resolvedImage],
            };

            if (editingId !== null) {
                await vehicleService.update(editingId, payload);
                setVehicles(prev => prev.map(v => v.id === editingId ? { ...v, ...payload, id: editingId } : v));
                showToast('Vehicle updated successfully!', 'success');
            } else {
                const newVehicle = await vehicleService.create(payload);
                setVehicles(prev => [newVehicle, ...prev]);
                showToast('Vehicle added successfully!', 'success');
            }

            setShowForm(false);
            setEditingId(null);
            setFormData(EMPTY_FORM);
            setImageFile(null);
            setImagePreview('');
        } catch (err) {
            const detail = err?.code || err?.message || 'unknown-error';
            showToast(`Failed to save vehicle (${detail}).`, 'error');
        } finally {
            setSaving(false);
        }
    };

    const deleteVehicle = async (id) => {
        if (window.confirm("Are you sure you want to delete this vehicle?")) {
            await vehicleService.delete(id);
            setVehicles(prev => prev.filter(v => v.id !== id));
            showToast('Vehicle deleted successfully!', 'success');
        }
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData(EMPTY_FORM);
        setImageFile(null);
        setImagePreview('');
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Vehicles Manager</h2>
                <button className="admin-btn admin-btn-primary" onClick={() => { setShowForm(true); setEditingId(null); setFormData(EMPTY_FORM); setImagePreview(''); }}>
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
                            <label>Type</label>
                            <select name="type" value={formData.type} onChange={handleInputChange} className="admin-input">
                                <option value="car">Car</option>
                                <option value="bike">Bike</option>
                                <option value="chauffeur">Chauffeur</option>
                                <option value="bus">Bus / Tempo</option>
                            </select>
                        </div>
                        <div className="admin-form-group">
                            <label>City</label>
                            <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="admin-input" placeholder="e.g. Delhi" required />
                        </div>
                        <div className="admin-form-group">
                            <label>Price / Day (₹)</label>
                            <input type="number" name="price" value={formData.price} onChange={handleInputChange} className="admin-input" placeholder="e.g. 2500" required />
                        </div>
                        {formData.type !== 'bike' && (
                        <div className="admin-form-group">
                            <label>Seats</label>
                            <input type="number" name="seats" value={formData.seats} onChange={handleInputChange} className="admin-input" placeholder="e.g. 5" min="1" max="50" required />
                        </div>
                        )}
                        <div className="admin-form-group">
                            <label>Upload Image</label>
                            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageFileChange} className="admin-input" style={{ padding: '0.4rem' }} />
                            {imagePreview && <img src={imagePreview} alt="preview" style={{ marginTop: '0.5rem', width: '100px', height: '65px', objectFit: 'cover', borderRadius: '4px' }} />}
                        </div>
                        <div className="admin-form-group">
                            <label>Image URL (optional if uploaded)</label>
                            <input type="text" name="image" value={formData.image} onChange={handleInputChange} className="admin-input" placeholder="https://... or /images/..." />
                        </div>
                        <div className="admin-form-group">
                            <label>Vendor (optional)</label>
                            <select name="vendorId" value={formData.vendorId} onChange={handleVendorSelect} className="admin-input">
                                <option value="">Select Vendor</option>
                                {vendors.map((vendor) => (
                                    <option key={vendor.id} value={vendor.id}>{vendor.name} - {vendor.city}</option>
                                ))}
                            </select>
                            {vendors.length === 0 && (
                                <small style={{ color: '#f59e0b', marginTop: '0.4rem' }}>No vendors found. Add vendor first in Vendors tab.</small>
                            )}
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
                                {saving ? 'Saving...' : (editingId !== null ? 'Update Vehicle' : 'Save Vehicle')}
                            </button>
                            <button type="button" className="admin-btn admin-btn-outline" onClick={handleCancel}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            {loading ? (
                <p style={{ padding: '1rem', color: '#94a3b8' }}>Loading vehicles...</p>
            ) : (
                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Type</th>
                                <th>City</th>
                                <th>Price</th>
                                <th>Vendor</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {vehicles.length === 0 && (
                                <tr><td colSpan={8} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>No vehicles yet. Add one above.</td></tr>
                            )}
                            {vehicles.map((v) => (
                                <tr key={v.id}>
                                    <td>
                                        {v.image ? (
                                            <img
                                                src={v.image}
                                                alt={v.name}
                                                style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }}
                                            />
                                        ) : (
                                            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>No image</span>
                                        )}
                                    </td>
                                    <td><strong>{v.name}</strong></td>
                                    <td><span className="badge info">{v.type || 'car'}</span></td>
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
            )}
        </div>
    );
};

export default AdminVehicles;

