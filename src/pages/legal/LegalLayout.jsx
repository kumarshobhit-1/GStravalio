import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import './Legal.css';

const LegalLayout = ({ title, lastUpdated, children }) => {
    return (
        <div className="legal-page">
            <Navbar />
            <div className="legal-header bg-deep-blue text-white">
                <div className="container">
                    <h1>{title}</h1>
                    <p>Last Updated: {lastUpdated}</p>
                </div>
            </div>
            <main className="container legal-content section-padding">
                <div className="legal-card shadow-lg">
                    {children}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default LegalLayout;
