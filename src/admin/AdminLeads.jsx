import React, { useState, useEffect } from 'react';
import { Eye, Trash2, CheckSquare } from 'lucide-react';

const defaultLeads = [
    { id: 1, name: 'Suresh Kumar', phone: '+91 9876500001', email: 'suresh@mail.com', message: 'Looking to attach 5 cars in Delhi.', page: 'Become Vendor', date: 'Oct 23, 2026', done: false },
    { id: 2, name: 'Deepak Raj', phone: '+91 9876500002', email: '-', message: 'Need Innova for 5 days outstation.', page: 'Contact Us', date: 'Oct 24, 2026', done: false },
    { id: 3, name: 'Neha V', phone: '+91 9876500003', email: 'neha.v@mail.com', message: 'Enquiring about long term bike rental.', page: 'Bike Rentals', date: 'Oct 25, 2026', done: true },
];

const AdminLeads = () => {
    const [leads, setLeads] = useState([]);

    useEffect(() => {
        setLeads(defaultLeads);
    }, []);

    const handleToggleDone = (id) => {
        setLeads(prev => prev.map(lead => lead.id === id ? { ...lead, done: !lead.done } : lead));
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this lead?")) {
            setLeads(prev => prev.filter(lead => lead.id !== id));
        }
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Leads & Enquiries Manager</h2>
            </div>

            <div className="admin-table-wrapper">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Status</th>
                            <th>Name</th>
                            <th>Contact Details</th>
                            <th>Message</th>
                            <th>Source Page</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leads.map((lead) => (
                            <tr key={lead.id} style={{ opacity: lead.done ? 0.6 : 1 }}>
                                <td>
                                    <span className={`badge ${lead.done ? 'success' : 'pending'}`}>
                                        {lead.done ? 'Done' : 'New'}
                                    </span>
                                </td>
                                <td><strong>{lead.name}</strong></td>
                                <td>
                                    <div>{lead.phone}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{lead.email}</div>
                                </td>
                                <td style={{ maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {lead.message}
                                </td>
                                <td><span className="badge info">{lead.page}</span></td>
                                <td>{lead.date}</td>
                                <td>
                                    <div className="action-icons">
                                        <button className="icon-btn" onClick={() => handleToggleDone(lead.id)} title={lead.done ? "Mark as New" : "Mark as Done"}>
                                            <CheckSquare size={16} />
                                        </button>
                                        <button className="icon-btn" onClick={() => handleDelete(lead.id)} title="Delete Lead"><Trash2 size={16} /></button>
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

export default AdminLeads;
