import React, { useState, useEffect } from 'react';
import { Car, Users, CalendarCheck, MapPin, UserPlus, BookOpen, MailCheck } from 'lucide-react';
import { vehicleService } from '../services/vehicleService';
import { bookingService } from '../services/bookingService';
import { vendorService } from '../services/vendorService';
import { blogService } from '../services/blogService';
import { cityService } from '../services/cityService';
import { userProfileService } from '../services/userProfileService';

const formatDateTime = (ts) =>
    ts ? new Date(ts?.toMillis?.() ?? ts).toLocaleString() : '—';

const getWelcomeStatusLabel = (row) => {
    if (row.welcomeEmailSent) return 'Sent'
    if (row.welcomeEmailProcessed) return 'Processed (Not Sent)'
    return 'Pending'
}

const AdminDashboard = () => {
    const [counts, setCounts] = useState({ vehicles: 0, bookings: 0, leads: 0, posts: 0, cities: 0, welcomeEmails: 0 });
    const [recentBookings, setRecentBookings] = useState([]);
    const [recentLeads, setRecentLeads] = useState([]);
    const [welcomeEmailReport, setWelcomeEmailReport] = useState([]);
    const [clearingWelcomeReport, setClearingWelcomeReport] = useState(false);

    useEffect(() => {
        Promise.allSettled([
            vehicleService.getAll(),
            bookingService.getAll(),
            vendorService.getAll(),
            blogService.getAll(),
            cityService.getAll(),
            userProfileService.getWelcomeEmailReport(8),
        ]).then((results) => {
            const [
                vehiclesResult,
                bookingsResult,
                leadsResult,
                postsResult,
                citiesResult,
                welcomeRowsResult,
            ] = results;

            const vehicles = vehiclesResult.status === 'fulfilled' ? vehiclesResult.value : [];
            const bookings = bookingsResult.status === 'fulfilled' ? bookingsResult.value : [];
            const leads = leadsResult.status === 'fulfilled' ? leadsResult.value : [];
            const posts = postsResult.status === 'fulfilled' ? postsResult.value : [];
            const cities = citiesResult.status === 'fulfilled' ? citiesResult.value : [];
            const welcomeRows = welcomeRowsResult.status === 'fulfilled' ? welcomeRowsResult.value : [];

            setCounts({
                vehicles: vehicles.length,
                bookings: bookings.length,
                leads: leads.length,
                posts: posts.length,
                cities: cities.length,
                welcomeEmails: welcomeRows.filter((row) => row.welcomeEmailSent).length,
            });
            setRecentBookings(bookings.slice(0, 5));
            setRecentLeads(leads.slice(0, 5));
            setWelcomeEmailReport(welcomeRows);
        });
    }, []);

    const handleClearWelcomeReport = async () => {
        if (!window.confirm('Clear welcome email report logs? This will remove fallback report records from the database.')) {
            return;
        }

        setClearingWelcomeReport(true);
        try {
            await userProfileService.clearWelcomeEmailReportLogs();
            const rows = await userProfileService.getWelcomeEmailReport(8);
            setWelcomeEmailReport(rows);
        } catch {
            // Keep silent to avoid interrupting dashboard usage; next refresh will retry.
        } finally {
            setClearingWelcomeReport(false);
        }
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Dashboard Overview</h2>
            </div>

            <div className="admin-stats-grid">
                <div className="admin-stat-card">
                    <div className="stat-icon"><Car size={24} /></div>
                    <div className="stat-info">
                        <h4>Total Vehicles</h4>
                        <div className="stat-value">{counts.vehicles}</div>
                    </div>
                </div>
                <div className="admin-stat-card">
                    <div className="stat-icon"><CalendarCheck size={24} /></div>
                    <div className="stat-info">
                        <h4>Total Bookings</h4>
                        <div className="stat-value">{counts.bookings}</div>
                    </div>
                </div>
                <div className="admin-stat-card">
                    <div className="stat-icon"><UserPlus size={24} /></div>
                    <div className="stat-info">
                        <h4>Vendor Leads</h4>
                        <div className="stat-value">{counts.leads}</div>
                    </div>
                </div>
                <div className="admin-stat-card">
                    <div className="stat-icon"><BookOpen size={24} /></div>
                    <div className="stat-info">
                        <h4>Blog Posts</h4>
                        <div className="stat-value">{counts.posts}</div>
                    </div>
                </div>
                <div className="admin-stat-card">
                    <div className="stat-icon"><MapPin size={24} /></div>
                    <div className="stat-info">
                        <h4>Total Cities</h4>
                        <div className="stat-value">{counts.cities}</div>
                    </div>
                </div>
                <div className="admin-stat-card">
                    <div className="stat-icon"><MailCheck size={24} /></div>
                    <div className="stat-info">
                        <h4>Welcome Emails Sent</h4>
                        <div className="stat-value">{counts.welcomeEmails}</div>
                    </div>
                </div>
            </div>

            <div className="admin-grid-2">
                <div className="admin-card">
                    <h3>Recent Bookings</h3>
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Vehicle</th>
                                    <th>Customer</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentBookings.length === 0 && (
                                    <tr><td colSpan={3} style={{ color: '#64748b', padding: '1rem' }}>No bookings yet.</td></tr>
                                )}
                                {recentBookings.map(b => (
                                    <tr key={b.id}>
                                        <td>{b.vehicle || '—'}</td>
                                        <td>{b.name || '—'}</td>
                                        <td><span className={`badge ${b.status || 'pending'}`}>{b.status || 'pending'}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="admin-card">
                    <h3>Recent Leads</h3>
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Phone</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentLeads.length === 0 && (
                                    <tr><td colSpan={3} style={{ color: '#64748b', padding: '1rem' }}>No leads yet.</td></tr>
                                )}
                                {recentLeads.map(lead => (
                                    <tr key={lead.id}>
                                        <td>{lead.businessName || lead.name || '—'}</td>
                                        <td>{lead.phone || '—'}</td>
                                        <td><span className={`badge ${lead.status === 'done' ? 'success' : 'pending'}`}>{lead.status || 'new'}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="admin-card" style={{ marginTop: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                    <h3 style={{ margin: 0 }}>Welcome Email Report</h3>
                    <button
                        type="button"
                        className="admin-btn admin-btn-outline"
                        onClick={handleClearWelcomeReport}
                        disabled={clearingWelcomeReport}
                    >
                        {clearingWelcomeReport ? 'Clearing...' : 'Clear'}
                    </button>
                </div>
                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Status</th>
                                <th>Sent At</th>
                                <th>Last Login</th>
                            </tr>
                        </thead>
                        <tbody>
                            {welcomeEmailReport.length === 0 && (
                                <tr><td colSpan={5} style={{ color: '#64748b', padding: '1rem' }}>No welcome email activity yet.</td></tr>
                            )}
                            {welcomeEmailReport.map((row) => (
                                <tr key={row.id}>
                                    <td>{row.name || '—'}</td>
                                    <td>{row.email || '—'}</td>
                                    <td>{getWelcomeStatusLabel(row)}</td>
                                    <td>{formatDateTime(row.welcomeEmailSentAt)}</td>
                                    <td>{formatDateTime(row.lastLoginAt)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
