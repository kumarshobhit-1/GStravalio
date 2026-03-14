import React from 'react';
import LegalLayout from './LegalLayout';

const Disclaimer = () => {
    return (
        <LegalLayout title="Marketplace Disclaimer" lastUpdated="February 22, 2026">
            <p>GsTravalio operates strictly as a marketplace platform.</p>

            <h2>1. Mediator Role</h2>
            <p>GsTravalio acts as a bridge between customers and independent rental vendors. We do not own the fleet of vehicles listed on the website.</p>

            <h2>2. Vehicle Warranty</h2>
            <p>We do not provide any warranty regarding the condition, performance, or suitability of the vehicles. Customers should inspect the vehicle at the time of pickup.</p>

            <h2>3. Limitation of Liability</h2>
            <p>GsTravalio shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use of vehicles provided by third-party vendors.</p>

            <h2>4. Third-Party Content</h2>
            <p>The listings and images provided on the platform are uploaded by vendors. GsTravalio makes reasonable efforts to verify this information but does not guarantee its absolute accuracy.</p>
        </LegalLayout>
    );
};

export default Disclaimer;
