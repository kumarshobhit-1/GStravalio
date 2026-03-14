import React from 'react';
import { Save } from 'lucide-react';

const AdminSettings = () => {
    return (
        <div>
            <div className="admin-header-actions">
                <h2>Platform Settings</h2>
                <button className="admin-btn admin-btn-primary">
                    <Save size={18} /> Save Changes
                </button>
            </div>

            <div className="admin-grid-2">
                <div className="admin-card">
                    <h3>General Settings</h3>
                    <form className="admin-form">
                        <div className="admin-form-group">
                            <label>Site Name</label>
                            <input type="text" className="admin-input" defaultValue="GsTravalio" />
                        </div>
                        <div className="admin-form-group">
                            <label>Logo URL (Header)</label>
                            <input type="text" className="admin-input" defaultValue="/logo.png" />
                        </div>
                        <div className="admin-form-group">
                            <label>Footer Text</label>
                            <textarea className="admin-input" defaultValue="India's trusted car & bike rental marketplace. Verified vendors and premium experiences across 50+ cities."></textarea>
                        </div>
                        <div className="admin-form-group">
                            <label>Copyright Text</label>
                            <input type="text" className="admin-input" defaultValue="Gs Travalio. All rights reserved." />
                        </div>
                    </form>
                </div>

                <div className="admin-card">
                    <h3>Contact & Social Links</h3>
                    <form className="admin-form">
                        <div className="admin-form-group">
                            <label>Primary Phone Number</label>
                            <input type="text" className="admin-input" defaultValue="+91 91616 19059" />
                        </div>
                        <div className="admin-form-group">
                            <label>Support Email</label>
                            <input type="email" className="admin-input" defaultValue="support@gstravalio.com" />
                        </div>
                        <div className="admin-form-group">
                            <label>WhatsApp Number</label>
                            <input type="text" className="admin-input" defaultValue="919161619059" />
                        </div>
                        <div className="admin-form-group">
                            <label>Office Address</label>
                            <textarea className="admin-input" defaultValue="C/O Bipin Singh, S No-640, B.S Market Main, Nalasopara East, Palghar - 401209"></textarea>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
