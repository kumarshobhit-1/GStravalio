import React from 'react';
import LegalLayout from './LegalLayout';

const RefundPolicy = () => {
    return (
        <LegalLayout title="Refund & Cancellation" lastUpdated="February 22, 2026">
            <p>Our cancellation policy is designed to be fair to both customers and our rental partners.</p>

            <h2>1. Customer Cancellations</h2>
            <ul>
                <li><strong>More than 48 hours before pickup:</strong> Full refund minus a small processing fee.</li>
                <li><strong>24-48 hours before pickup:</strong> 50% refund.</li>
                <li><strong>Less than 24 hours before pickup:</strong> No refund.</li>
            </ul>

            <h2>2. Vendor Cancellations</h2>
            <p>In the rare event that a vendor cancels a booking, GsTravalio will provide a 100% refund or offer an alternative vehicle of similar or higher category.</p>

            <h2>3. Refund Processing</h2>
            <p>Approved refunds are processed to the original payment method within 5-7 business days.</p>

            <h2>4. No-Show Policy</h2>
            <p>Failure to arrive at the pickup location within the stipulated time without prior notice will be treated as a cancellation with no refund.</p>
        </LegalLayout>
    );
};

export default RefundPolicy;
