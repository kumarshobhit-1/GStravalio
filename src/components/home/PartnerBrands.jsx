import React from 'react';
import './PartnerBrands.css';

const brands = [
    { name: 'Hyundai', logo: '🚗' },
    { name: 'Maruti Suzuki', logo: '🏎️' },
    { name: 'Mahindra', logo: '🚙' },
    { name: 'Tata Motors', logo: '🚐' },
    { name: 'Royal Enfield', logo: '🏍️' },
    { name: 'Honda', logo: '🛵' },
    { name: 'Toyota', logo: '🚘' },
    { name: 'KIA', logo: '🚕' },
    { name: 'MG Motors', logo: '🚖' },
    { name: 'BMW', logo: '🏁' },
    { name: 'Mercedes-Benz', logo: '✨' },
    { name: 'Audi', logo: '💎' },
];

const PartnerBrands = () => {
    const allBrands = [...brands, ...brands]; // duplicate for infinite scroll

    return (
        <section className="partner-brands">
            <div className="container">
                <p className="section-label">Vehicles From Top Brands</p>
            </div>
            <div className="brands-track-wrapper">
                <div className="brands-track">
                    {allBrands.map((brand, i) => (
                        <div key={i} className="brand-item">
                            <span className="brand-logo">{brand.logo}</span>
                            <span className="brand-name">{brand.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PartnerBrands;
