import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import useScrollReveal from '../../hooks/useScrollReveal';
import '../common/ScrollReveal.css';
import './Services.css';

const serviceLinks = ['/car-rental', '/bike-rental', '/chauffeur'];

const Services = () => {
    const headerRef = useScrollReveal();
    const gridRef = useScrollReveal({ threshold: 0.1 });
    const services = [
        {
            title: 'Car Rentals',
            image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            description: 'Choose from a wide range of hatchbacks, sedans, and SUVs. Self-drive or with a professional driver.',
            tags: ['Self Drive', 'With Driver', 'Outstation', 'Monthly']
        },
        {
            title: 'Bike Rentals',
            image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            description: 'Explore the city or hit the open road with our premium bike rental options. From scooties to sport bikes.',
            tags: ['Scooty', 'Commuter', 'Premium', 'Touring']
        },
        {
            title: 'Chauffeur Services',
            image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
            description: 'Professional, uniformed chauffeurs for your corporate needs, weddings, or long-distance travel.',
            tags: ['Corporate', 'Wedding', 'Outstation', 'Events']
        }
    ];

    return (
        <section className="section-padding services-section bg-gray-100">
            <div className="container">
                <div className="section-header text-center scroll-reveal" ref={headerRef}>
                    <span className="subtitle">Our Offerings</span>
                    <h2>Premium Rental <span className="text-saffron">Services</span></h2>
                    <p>We provide a wide range of rental solutions tailored to your needs across India.</p>
                </div>

                <div className="services-grid scroll-reveal stagger-children" ref={gridRef}>
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <div className="service-image">
                                <img src={service.image} alt={service.title} />
                                <div className="service-overlay">
                                    <Link to={serviceLinks[index]}>
                                        <Button variant="saffron">Book Now</Button>
                                    </Link>
                                </div>
                            </div>
                            <div className="service-content">
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                                <div className="service-tags">
                                    {service.tags.map((tag, i) => (
                                        <span key={i} className="service-tag">{tag}</span>
                                    ))}
                                </div>
                                <Link to={serviceLinks[index]} style={{ width: '100%' }}>
                                    <Button variant="secondary" className="full-width">View Details</Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
