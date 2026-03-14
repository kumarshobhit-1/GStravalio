import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import useScrollReveal from '../hooks/useScrollReveal';
import '../components/common/ScrollReveal.css';
import './FAQ.css';

const faqData = {
    General: [
        { q: 'What is GsTravalio?', a: 'GsTravalio is a rental marketplace platform that connects travellers with verified vehicle rental vendors across India. We don\'t own vehicles — we provide the technology to help you find, compare, and book from trusted local rental partners.' },
        { q: 'Where is GsTravalio available?', a: 'We currently operate in 50+ cities across India including Delhi, Mumbai, Bangalore, Hyderabad, Chennai, Jaipur, Pune, Lucknow, and more. We are rapidly expanding to cover all major Tier 1 and Tier 2 cities.' },
        { q: 'Is GsTravalio a cab service like Uber or Ola?', a: 'No. GsTravalio is a marketplace, not a cab aggregator. We connect you with rental vendors for self-drive cars, bikes, and chauffeur-driven vehicles for longer durations — perfect for trips, daily commutes, and events.' },
    ],
    Booking: [
        { q: 'How do I book a vehicle?', a: 'Simply search for your city, pick a vehicle, select your dates, and click "Rent Now." You\'ll be connected to the vendor through our platform. You can also use the booking engine on our homepage for a quick search.' },
        { q: 'Can I cancel my booking?', a: 'Yes, you can cancel your booking. Please refer to our Refund Policy for details on cancellation timelines and refund eligibility. Most bookings can be cancelled 24 hours before pickup for a full refund.' },
        { q: 'Do I need a driving license?', a: 'Yes, a valid driving license is mandatory for self-drive rentals. For bikes, a two-wheeler license is required. Chauffeur-driven services do not require a license from the customer.' },
    ],
    Vendors: [
        { q: 'How do I list my vehicles on GsTravalio?', a: 'Visit our "Become a Vendor" page and fill out the registration form. Our team will verify your documents and approve your listing within 48 hours. Once approved, you can list vehicles and start receiving bookings.' },
        { q: 'Is there a fee to list vehicles?', a: 'Listing is free. GsTravalio charges a small commission on each completed booking. This ensures you only pay when you earn. No upfront costs, no hidden fees.' },
        { q: 'What documents are needed for vendor registration?', a: 'You\'ll need a valid business ID (Aadhaar/PAN), vehicle registration certificates (RC), insurance papers, and a bank account for payouts. GST registration is recommended but not mandatory.' },
    ],
    Payments: [
        { q: 'What payment methods are accepted?', a: 'We accept UPI, debit/credit cards, net banking, and popular wallets. All payments are processed through secure, PCI-compliant gateways.' },
        { q: 'Is my payment secure?', a: 'Absolutely. All payments are processed through SSL-encrypted, PCI-compliant payment gateways. We also offer escrow protection — your payment is released to the vendor only after successful vehicle delivery.' },
        { q: 'When do I get my refund?', a: 'Refunds are typically processed within 5-7 business days. The exact timeline depends on your bank and payment method. You\'ll receive a confirmation email once the refund is initiated.' },
    ],
};

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="faq-item">
            <button className={`faq-question ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
                {question}
                <ChevronDown size={20} />
            </button>
            <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
                <div className="faq-answer-inner">{answer}</div>
            </div>
        </div>
    );
};

const FAQ = () => {
    const contentRef = useScrollReveal({ threshold: 0.05 });

    // Build FAQ JSON-LD from data
    const faqJsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": Object.values(faqData).flat().map(item => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.a
            }
        }))
    };

    return (
        <div className="faq-page">
            <SEO
                title="FAQ — GsTravalio Frequently Asked Questions"
                description="Find answers to common questions about GsTravalio's rental marketplace — booking, vendor registration, payments, cancellation, and more."
                keywords="GsTravalio FAQ, rental questions, booking help, vendor registration FAQ, payment questions"
                canonicalUrl="/faq"
                jsonLd={faqJsonLd}
            />
            <Navbar />

            <section className="faq-hero">
                <div className="container">
                    <h1>Frequently Asked <span className="text-saffron">Questions</span></h1>
                    <p>Everything you need to know about GsTravalio</p>
                </div>
            </section>

            <div className="container faq-content scroll-reveal" ref={contentRef}>
                {Object.entries(faqData).map(([category, questions]) => (
                    <div key={category}>
                        <h3 className="faq-category-title">{category}</h3>
                        {questions.map((item, i) => (
                            <FAQItem key={i} question={item.q} answer={item.a} />
                        ))}
                    </div>
                ))}

                <div className="faq-cta">
                    <h3>Still Have Questions?</h3>
                    <p>Our support team is happy to help you with anything.</p>
                    <Link to="/contact">
                        <Button variant="saffron" size="lg">Contact Us</Button>
                    </Link>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default FAQ;
