import React from 'react';
import LegalLayout from './LegalLayout';

const TermsAndConditions = () => {
    return (
        <LegalLayout title="Terms & Conditions" lastUpdated="February 22, 2026">
            <p>Welcome to GsTravalio. These Terms and Conditions govern your use of our platform and services.</p>

            <h2>1. Introduction</h2>
            <p>GsTravalio is a mediator platform (marketplace) that connects customers with verified third-party rental vendors across India. We do not own, operate, or control the vehicles listed on our platform.</p>

            <h2>2. Marketplace Model</h2>
            <p>By using GsTravalio, you acknowledge that:</p>
            <ul>
                <li>The rental contract is between the Customer and the Vendor.</li>
                <li>GsTravalio is responsible only for platform operations, booking management, and payment facilitation.</li>
                <li>Vehicle availability, quality, and delivery are the sole responsibility of the respective Vendor.</li>
            </ul>

            <h2>3. User Responsibilities</h2>
            <p>Users must provide accurate information during booking. Customers must possess a valid driving license (for self-drive) and adhere to all traffic laws of India.</p>

            <h2>4. Booking and Payments</h2>
            <p>Payments are processed through secure gateways (Razorpay/UPI). GsTravalio holds payments in escrow and releases them to vendors upon successful fulfillment of the service.</p>

            <h2>5. Dispute Resolution</h2>
            <p>Any disputes regarding vehicle condition or service quality should be raised within 24 hours of pickup. GsTravalio will mediate between the customer and vendor to reach a resolution.</p>
        </LegalLayout>
    );
};

export default TermsAndConditions;
