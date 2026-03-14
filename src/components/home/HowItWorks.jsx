import React from 'react';
import { Search, ShieldCheck, CreditCard, Key } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';
import './HowItWorks.css';

const HowItWorks = () => {
    const headerRef = useScrollReveal();
    const gridRef = useScrollReveal({ threshold: 0.1 });

    const steps = [
        {
            icon: <Search size={32} />,
            title: 'Search in Your City',
            description: 'Find the perfect vehicle from our wide range of cars and bikes across India.'
        },
        {
            icon: <ShieldCheck size={32} />,
            title: 'Compare Verified Vendors',
            description: 'Choose from highly-rated, verified rental partners with transparent pricing.'
        },
        {
            icon: <CreditCard size={32} />,
            title: 'Secure Online Payment',
            description: 'Pay securely through our platform. We hold your payment in escrow for safety.'
        },
        {
            icon: <Key size={32} />,
            title: 'Vendor Delivers Vehicle',
            description: 'Get your vehicle delivered at your doorstep or pick it up from the location.'
        }
    ];

    return (
        <section className="section-padding how-it-works">
            <div className="container">
                <div className="section-header text-center scroll-reveal" ref={headerRef}>
                    <span className="subtitle">Easy Process</span>
                    <h2>How Gs<span className="text-saffron">Travalio</span> Works</h2>
                    <p className="marketplace-statement">
                        GsTravalio is a marketplace platform. Vehicles are provided by verified third-party rental partners.
                    </p>
                </div>

                <div className="steps-grid scroll-reveal scroll-reveal-children" ref={gridRef}>
                    {steps.map((step, index) => (
                        <div key={index} className="step-card">
                            <div className="step-number">{index + 1}</div>
                            <div className="step-icon">{step.icon}</div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
