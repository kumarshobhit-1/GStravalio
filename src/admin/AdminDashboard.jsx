import React from 'react';
import { Car, Users, CalendarCheck, MapPin, UserPlus } from 'lucide-react';
import { vehicleData } from '../data/vehicleData';
import { allCities } from '../data/seoData';

const AdminDashboard = () => {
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
                        <div className="stat-value">{vehicleData.length}</div>
                    </div>
                </div>
                <div className="admin-stat-card">
                    <div className="stat-icon"><Users size={24} /></div>
                    <div className="stat-info">
                        <h4>Total Vendors</h4>
                        <div className="stat-value">24</div>
                    </div>
                </div>
                <div className="admin-stat-card">
                    <div className="stat-icon"><CalendarCheck size={24} /></div>
                    <div className="stat-info">
                        <h4>Total Bookings</h4>
                        <div className="stat-value">156</div>
                    </div>
                </div>
                <div className="admin-stat-card">
                    <div className="stat-icon"><MapPin size={24} /></div>
                    <div className="stat-info">
                        <h4>Total Cities</h4>
                        <div className="stat-value">{allCities.length}</div>
                    </div>
                </div>
                <div className="admin-stat-card">
                    <div className="stat-icon"><UserPlus size={24} /></div>
                    <div className="stat-info">
                        <h4>Total Leads</h4>
                        <div className="stat-value">89</div>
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
                                <tr>
                                    <td>Hyundai Creta</td>
                                    <td>Rahul S.</td>
                                    <td><span className="badge confirmed">Confirmed</span></td>
                                </tr>
                                <tr>
                                    <td>Royal Enfield</td>
                                    <td>Amit Kumar</td>
                                    <td><span className="badge pending">Pending</span></td>
                                </tr>
                                <tr>
                                    <td>Thar 4x4</td>
                                    <td>Neha Gupta</td>
                                    <td><span className="badge confirmed">Confirmed</span></td>
                                </tr>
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
                                    <th>Type</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Akash T.</td>
                                    <td>+91 9876543210</td>
                                    <td><span className="badge info">Vendor</span></td>
                                </tr>
                                <tr>
                                    <td>Priya Singh</td>
                                    <td>+91 8765432109</td>
                                    <td><span className="badge primary">Enquiry</span></td>
                                </tr>
                                <tr>
                                    <td>Vijay M.</td>
                                    <td>+91 7654321098</td>
                                    <td><span className="badge info">Vendor</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
