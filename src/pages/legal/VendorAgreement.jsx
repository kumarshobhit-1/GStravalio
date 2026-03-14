import React from 'react';
import LegalLayout from './LegalLayout';

const VendorAgreement = () => {
    return (
        <LegalLayout title="Vendor Agreement" lastUpdated="February 22, 2026">
            <p>This Agreement defines the relationship between GsTravalio and the Rental Partner (Vendor).</p>

            <h2>1. Vendor Eligibility</h2>
            <p>Vendors must be legally registered entities in India with valid GST registration where applicable. All vehicles must have commercial permits and valid insurance.</p>

            <h2>2. Listing Requirements</h2>
            <p>Vendors must provide accurate images, descriptions, and pricing for their fleet. Misleading information may lead to account suspension.</p>

            <h2>3. Commission Model</h2>
            <p>GsTravalio operates on a commission-based model. The platform fee is deducted from the booking amount before payout to the vendor.</p>

            <h2>4. Service Standards</h2>
            <p>Vendors are responsible for vehicle maintenance, cleanliness, and timely delivery to the customer. Chauffeurs provided must be professional and background-verified.</p>

            <h2>5. Payouts</h2>
            <p>Payouts are processed 48-72 hours after completion of the booking, provided no disputes are raised by the customer.</p>
        </LegalLayout>
    );
};

export default VendorAgreement;
