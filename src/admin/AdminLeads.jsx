import React, { useState, useEffect } from 'react';
import { Eye, Trash2, UserCheck, XCircle, X } from 'lucide-react';
import { vendorService } from '../services/vendorService';

const STATUS_CONFIG = {
    new:       { label: 'New',       cls: 'pending'  },
    confirmed: { label: 'Confirmed', cls: 'success'  },
    rejected:  { label: 'Rejected',  cls: 'rejected' },
    done:      { label: 'Done',      cls: 'info'     },
};

const formatDate = (ts) =>
    ts ? new Date(ts?.toMillis?.() ?? ts).toLocaleDateString() : '—';

const DetailModal = ({ lead, onClose }) => (
    <div className="admin-modal-overlay" onClick={onClose}>
        <div className="admin-modal" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
                <h3>Lead Details</h3>
                <button className="icon-btn" onClick={onClose}><X size={18} /></button>
            </div>
            <div className="admin-modal-body" style={{ display: 'grid', gap: '0.75rem' }}>
                {[
                    ['Business Name', lead.businessName || lead.name],
                    ['Contact Person', lead.name],
                    ['Phone', lead.phone],
                    ['Email', lead.email],
                    ['City', lead.city],
                    ['Vehicle Type(s)', lead.vehicleType],
                    ['Fleet Size', lead.fleetSize],
                    ['Message', lead.message],
                    ['Status', lead.status],
                    ['Submitted', formatDate(lead.createdAt)],
                ].map(([label, value]) =>
                    value ? (
                        <div key={label} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '0.5rem' }}>
                            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{label}</span>
                            <span style={{ color: '#e2e8f0', wordBreak: 'break-word' }}>{value}</span>
                        </div>
                    ) : null
                )}
            </div>
        </div>
    </div>
);

const AdminLeads = () => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processingId, setProcessingId] = useState(null);
    const [viewLead, setViewLead] = useState(null);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        vendorService.getAll()
            .then(setLeads)
            .finally(() => setLoading(false));
    }, []);

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    const handleConfirm = async (lead) => {
        if (!window.confirm(`Confirm "${lead.businessName || lead.name}" as a vendor? This will add them to the Vendors list.`)) return;
        setProcessingId(lead.id);
        try {
            await vendorService.confirmLead(lead.id, lead);
            setLeads((prev) => prev.map((l) => l.id === lead.id ? { ...l, status: 'confirmed' } : l));
            showToast('Vendor confirmed and added to Vendors list!');
        } catch (err) {
            console.error(err);
            showToast('Failed to confirm vendor.', 'error');
        } finally {
            setProcessingId(null);
        }
    };

    const handleReject = async (id) => {
        if (!window.confirm('Reject this lead?')) return;
        setProcessingId(id);
        try {
            await vendorService.rejectLead(id);
            setLeads((prev) => prev.map((l) => l.id === id ? { ...l, status: 'rejected' } : l));
            showToast('Lead marked as rejected.');
        } catch (err) {
            console.error(err);
            showToast('Failed to reject lead.', 'error');
        } finally {
            setProcessingId(null);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this lead permanently?')) return;
        setProcessingId(id);
        try {
            await vendorService.delete(id);
            setLeads((prev) => prev.filter((l) => l.id !== id));
            showToast('Lead deleted.');
        } catch (err) {
            console.error(err);
            showToast('Failed to delete lead.', 'error');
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
                <h2>Vendor Requests & Leads</h2>
            </div>

            {loading ? (
                <p style={{ padding: '1rem', color: '#94a3b8' }}>Loading leads...</p>
            ) : (
                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Status</th>
                                <th>Name / Business</th>
                                <th>Contact</th>
                                <th>City</th>
                                <th>Vehicle Type</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leads.length === 0 && (
                                <tr>
                                    <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                                        No leads yet.
                                    </td>
                                </tr>
                            )}
                            {leads.map((lead) => {
                                const cfg = STATUS_CONFIG[lead.status] || STATUS_CONFIG.new;
                                const isProcessing = processingId === lead.id;
                                const isResolved = lead.status === 'confirmed' || lead.status === 'rejected';
                                return (
                                    <tr key={lead.id} style={{ opacity: isResolved ? 0.65 : 1 }}>
                                        <td>
                                            <span className={`badge ${cfg.cls}`}>{cfg.label}</span>
                                        </td>
                                        <td><strong>{lead.businessName || lead.name}</strong></td>
                                        <td>
                                            <div>{lead.phone}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{lead.email || '—'}</div>
                                        </td>
                                        <td>{lead.city || '—'}</td>
                                        <td>{lead.vehicleType || lead.message || '—'}</td>
                                        <td>{formatDate(lead.createdAt)}</td>
                                        <td>
                                            <div className="action-icons">
                                                <button
                                                    className="icon-btn"
                                                    title="View Details"
                                                    onClick={() => setViewLead(lead)}
                                                >
                                                    <Eye size={16} />
                                                </button>
                                                {!isResolved && (
                                                    <>
                                                        <button
                                                            className="icon-btn success"
                                                            title="Confirm as Vendor"
                                                            disabled={isProcessing}
                                                            onClick={() => handleConfirm(lead)}
                                                        >
                                                            <UserCheck size={16} />
                                                        </button>
                                                        <button
                                                            className="icon-btn danger"
                                                            title="Reject Lead"
                                                            disabled={isProcessing}
                                                            onClick={() => handleReject(lead.id)}
                                                        >
                                                            <XCircle size={16} />
                                                        </button>
                                                    </>
                                                )}
                                                <button
                                                    className="icon-btn"
                                                    title="Delete Lead"
                                                    disabled={isProcessing}
                                                    onClick={() => handleDelete(lead.id)}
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

            {viewLead && <DetailModal lead={viewLead} onClose={() => setViewLead(null)} />}
        </div>
    );
};

export default AdminLeads;

