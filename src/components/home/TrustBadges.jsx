import React from 'react';
import { CheckCircle, Shield, Headset, FileText, Star } from 'lucide-react';
import './TrustBadges.css';

const TrustBadges = () => {
    const badges = [
        {
            icon: <CheckCircle className="text-saffron" />,
            label: 'Verified Rental Partners'
        },
        {
            icon: <Shield className="text-saffron" />,
            label: 'Secure Payments'
        },
        {
            icon: <Headset className="text-saffron" />,
            label: '24/7 Support'
        },
        {
            icon: <FileText className="text-saffron" />,
            label: 'GST Registered'
        },
        {
            icon: <Star className="text-saffron" />,
            label: '4.8+ Average Rating'
        }
    ];

    return (
        <div className="trust-badges-container">
            <div className="container">
                <div className="badges-flex">
                    {badges.map((badge, index) => (
                        <div key={index} className="badge-item">
                            <div className="badge-icon">{badge.icon}</div>
                            <span className="badge-label">{badge.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TrustBadges;
