import React from 'react';
import { Save } from 'lucide-react';

const AdminSEO = () => {
    return (
        <div>
            <div className="admin-header-actions">
                <h2>Global SEO Manager</h2>
                <button className="admin-btn admin-btn-primary">
                    <Save size={18} /> Save Settings
                </button>
            </div>

            <div className="admin-card">
                <h3>Homepage Meta Tags</h3>
                <form className="admin-form">
                    <div className="admin-form-group">
                        <label>Global Meta Title (Default)</label>
                        <input type="text" className="admin-input" defaultValue="GsTravalio — India's Smart Car & Bike Rental Marketplace" />
                    </div>

                    <div className="admin-form-group">
                        <label>Global Meta Description</label>
                        <textarea className="admin-input" defaultValue="GsTravalio is India's most trusted rental marketplace. Rent cars, bikes, and chauffeur services from verified vendors across Delhi, Mumbai, Bangalore, and 50+ cities. Best prices guaranteed."></textarea>
                    </div>

                    <div className="admin-form-group">
                        <label>Meta Keywords</label>
                        <input type="text" className="admin-input" defaultValue="car rental India, bike rental, self-drive car, chauffeur service, GsTravalio" />
                    </div>

                    <hr style={{ borderColor: '#334155', margin: '1rem 0' }} />

                    <h3>Default FAQ Schema (JSON-LD)</h3>
                    <div className="admin-form-group">
                        <label>Homepage FAQ Script Injection</label>
                        <textarea className="admin-input" style={{ fontFamily: 'monospace', minHeight: '200px' }} defaultValue={`{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "How to rent a car?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Choose your location, dates, and vehicle on GsTravalio."
    }
  }]
}`}></textarea>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default AdminSEO;
