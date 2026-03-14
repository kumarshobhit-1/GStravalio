import React, { useState } from 'react';
import { X, Calendar, MapPin, User, Mail, Phone, ChevronRight, Loader } from 'lucide-react';
import Button from './Button';
import { useToast } from './ToastContext';
import { submitForm } from '../../services/formService';
import './RentNowModal.css';

const RentNowModal = ({ isOpen, onClose, vehicleInfo }) => {
    const { showToast } = useToast();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        pickupDate: '',
        dropDate: '',
        city: '',
        requirements: ''
    });

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const result = await submitForm('bookings', {
                ...formData,
                vehicleName: vehicleInfo?.name || 'N/A',
                vehiclePrice: vehicleInfo?.price || 'N/A',
            });
            if (result.success) {
                setStep(3);
                showToast('Booking request submitted successfully!', 'success');
            } else {
                showToast(result.message, 'error');
            }
        } catch {
            showToast('Something went wrong. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleClose = () => {
        setStep(1);
        setFormData({ name: '', email: '', phone: '', pickupDate: '', dropDate: '', city: '', requirements: '' });
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-container shadow-lg">
                <button className="modal-close" onClick={handleClose}><X size={24} /></button>

                {step === 1 && (
                    <div className="modal-content">
                        <h2 className="text-primary">Rent {vehicleInfo?.name || 'Now'}</h2>
                        <p className="modal-subtitle">Complete your booking request in 2 minutes.</p>

                        <div className="vehicle-summary bg-gray-100">
                            <div className="summary-info">
                                <span className="badge">Verified Vendor</span>
                                <h4>{vehicleInfo?.name || 'Selected Vehicle'}</h4>
                                <p>{vehicleInfo?.price || 'Best Price Daily'}</p>
                            </div>
                        </div>

                        <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label><User size={16} /> Full Name</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
                                </div>
                                <div className="form-group">
                                    <label><Phone size={16} /> Phone Number</label>
                                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 00000 00000" required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label><Mail size={16} /> Email Address</label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required />
                            </div>

                            <Button variant="saffron" className="full-width" type="submit">
                                Continue to Booking Details <ChevronRight size={18} />
                            </Button>
                        </form>
                    </div>
                )}

                {step === 2 && (
                    <div className="modal-content">
                        <button className="back-btn" onClick={() => setStep(1)}>Back</button>
                        <h2 className="text-primary">Booking Specifics</h2>

                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label><Calendar size={16} /> Pickup Date</label>
                                    <input type="date" name="pickupDate" value={formData.pickupDate} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label><Calendar size={16} /> Drop Date</label>
                                    <input type="date" name="dropDate" value={formData.dropDate} onChange={handleChange} required />
                                </div>
                            </div>

                            <div className="form-group">
                                <label><MapPin size={16} /> Pickup City</label>
                                <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="e.g. Lucknow" required />
                            </div>

                            <div className="form-group">
                                <label>Special Requirements (Optional)</label>
                                <textarea
                                    name="requirements"
                                    value={formData.requirements}
                                    onChange={handleChange}
                                    placeholder="e.g. Baby seat, Airport delivery"
                                    rows="3"
                                ></textarea>
                            </div>

                            <Button variant="saffron" className="full-width" type="submit" disabled={loading}>
                                {loading ? (
                                    <><Loader size={18} style={{ marginRight: '0.5rem', animation: 'spin 1s linear infinite' }} /> Submitting...</>
                                ) : (
                                    'Confirm Booking Request'
                                )}
                            </Button>
                        </form>
                    </div>
                )}

                {step === 3 && (
                    <div className="modal-content text-center success-view">
                        <div className="success-icon">
                            <Calendar size={48} className="text-saffron" />
                        </div>
                        <h2>Request Submitted!</h2>
                        <p>Your rental request for <strong>{vehicleInfo?.name}</strong> has been sent to the vendor. Our team will verify and contact you for payment release.</p>
                        <Button variant="primary" onClick={handleClose} className="full-width">Close</Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RentNowModal;
