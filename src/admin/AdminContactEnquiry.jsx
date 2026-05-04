import React, { useEffect, useState } from 'react';
import { Eye, Trash2, UserCheck, XCircle, X } from 'lucide-react';
import { leadService } from '../services/leadService';

const STATUS_CONFIG = {
    new: { label: 'New', cls: 'pending' },
    done: { label: 'Done', cls: 'success' },
    rejected: { label: 'Rejected', cls: 'rejected' },
};

const formatDate = (ts) =>
    ts ? new Date(ts?.toMillis?.() ?? ts).toLocaleDateString() : '—';

const DetailModal = ({ enquiry, onClose }) => (
    <div className="admin-modal-overlay" onClick={onClose}>
        <div className="admin-modal" style={{ maxWidth: 540 }} onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
                <h3>Contact Enquiry Details</h3>
                <button className="icon-btn" onClick={onClose}><X size={18} /></button>
            </div>
            <div className="admin-modal-body" style={{ display: 'grid', gap: '0.75rem' }}>
                {[
                    ['Name', enquiry.name],
                    ['Email', enquiry.email],
                    ['Phone', enquiry.phone],
                    ['Subject', enquiry.subject],
                    ['City', enquiry.city],
                    ['Message', enquiry.message],
                    ['Status', enquiry.status],
                    ['Submitted', formatDate(enquiry.createdAt)],
                ].map(([label, value]) =>
                    value ? (
                        <div key={label} style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '0.5rem' }}>
                            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{label}</span>
                            <span style={{ color: '#e2e8f0', wordBreak: 'break-word' }}>{value}</span>
                        </div>
                    ) : null,
                )}
            </div>
        </div>
    </div>
);

const AdminContactEnquiry = () => {
    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processingId, setProcessingId] = useState(null);
    const [viewEnquiry, setViewEnquiry] = useState(null);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        leadService.getAll()
            .then((items) => setEnquiries(items.filter((item) => item.source === 'contacts')))
            .finally(() => setLoading(false));
    }, []);

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    const handleDone = async (id) => {
        if (!window.confirm('Mark this enquiry as done?')) return;
        setProcessingId(id);
        try {
            await leadService.updateStatus(id, 'done');
            setEnquiries((prev) => prev.map((item) => item.id === id ? { ...item, status: 'done' } : item));
            showToast('Contact enquiry marked as done.');
        } catch (err) {
            console.error(err);
            showToast('Failed to update enquiry.', 'error');
        } finally {
            setProcessingId(null);
        }
    };

    const handleReject = async (id) => {
        if (!window.confirm('Reject this enquiry?')) return;
        setProcessingId(id);
        try {
            await leadService.updateStatus(id, 'rejected');
            setEnquiries((prev) => prev.map((item) => item.id === id ? { ...item, status: 'rejected' } : item));
            showToast('Contact enquiry rejected.');
        } catch (err) {
            console.error(err);
            showToast('Failed to reject enquiry.', 'error');
        } finally {
            setProcessingId(null);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this enquiry permanently?')) return;
        setProcessingId(id);
        try {
            await leadService.delete(id);
            setEnquiries((prev) => prev.filter((item) => item.id !== id));
            showToast('Contact enquiry deleted.');
        } catch (err) {
            console.error(err);
            showToast('Failed to delete enquiry.', 'error');
        } finally {
            setProcessingId(null);
        }
    };

    return (
        <div>
            {toast && (
                <div className={`admin-toast ${toast.type === 'error' ? 'error' : ''}`}>
                    {toast.msg}
                </div>
            )}

            <div className="admin-header-actions">
                <h2>Contact Enquiries</h2>
            </div>

            {loading ? (
                <p style={{ padding: '1rem', color: '#94a3b8' }}>Loading contact enquiries...</p>
            ) : (
                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Status</th>
                                <th>Name</th>
                                <th>Contact</th>
                                <th>Subject</th>
                                <th>Message</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {enquiries.length === 0 && (
                                <tr>
                                    <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                                        No contact enquiries yet.
                                    </td>
                                </tr>
                            )}
                            {enquiries.map((enquiry) => {
                                const cfg = STATUS_CONFIG[enquiry.status] || STATUS_CONFIG.new;
                                const isProcessing = processingId === enquiry.id;
                                const isResolved = enquiry.status === 'done' || enquiry.status === 'rejected';

                                return (
                                    <tr key={enquiry.id} style={{ opacity: isResolved ? 0.65 : 1 }}>
                                        <td>
                                            <span className={`badge ${cfg.cls}`}>{cfg.label}</span>
                                        </td>
                                        <td><strong>{enquiry.name || '—'}</strong></td>
                                        <td>
                                            <div>{enquiry.phone || '—'}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{enquiry.email || '—'}</div>
                                        </td>
                                        <td>{enquiry.subject || '—'}</td>
                                        <td>{enquiry.message || '—'}</td>
                                        <td>{formatDate(enquiry.createdAt)}</td>
                                        <td>
                                            <div className="action-icons">
                                                <button
                                                    className="icon-btn"
                                                    title="View Details"
                                                    onClick={() => setViewEnquiry(enquiry)}
                                                >
                                                    <Eye size={16} />
                                                </button>
                                                {!isResolved && (
                                                    <>
                                                        <button
                                                            className="icon-btn success"
                                                            title="Mark Done"
                                                            disabled={isProcessing}
                                                            onClick={() => handleDone(enquiry.id)}
                                                        >
                                                            <UserCheck size={16} />
                                                        </button>
                                                        <button
                                                            className="icon-btn danger"
                                                            title="Reject Enquiry"
                                                            disabled={isProcessing}
                                                            onClick={() => handleReject(enquiry.id)}
                                                        >
                                                            <XCircle size={16} />
                                                        </button>
                                                    </>
                                                )}
                                                <button
                                                    className="icon-btn"
                                                    title="Delete Enquiry"
                                                    disabled={isProcessing}
                                                    onClick={() => handleDelete(enquiry.id)}
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            {viewEnquiry && <DetailModal enquiry={viewEnquiry} onClose={() => setViewEnquiry(null)} />}
        </div>
    );
};

export default AdminContactEnquiry;
