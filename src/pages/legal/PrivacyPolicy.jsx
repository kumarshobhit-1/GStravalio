import React from 'react';
import LegalLayout from './LegalLayout';

const PrivacyPolicy = () => {
    return (
        <LegalLayout title="Privacy Policy" lastUpdated="February 22, 2026">
            <p>At GsTravalio, we take your privacy seriously. This policy explains how we collect, use, and protect your data.</p>

            <h2>1. Information We Collect</h2>
            <p>We collect personal information such as name, email, phone number, and driving license details for booking verification. We also collect payment information through our secure partners.</p>

            <h2>2. Use of Information</h2>
            <p>Your data is used to facilitate bookings, communicate with vendors, provide support, and improve our services across India.</p>

            <h2>3. Data Sharing</h2>
            <p>We share necessary details with the specific Vendor you book with. We do not sell your personal information to third parties.</p>

            <h2>4. Cookies</h2>
            <p>We use cookies to enhance your experience, remember your preferences, and analyze platform traffic.</p>

            <h2>5. Security</h2>
            <p>We implement industry-standard security measures to protect your data from unauthorized access.</p>
        </LegalLayout>
    );
};

export default PrivacyPolicy;
