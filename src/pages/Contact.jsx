import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Facebook, Instagram, Twitter, Linkedin, Loader } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import AuthRequiredCard from '../components/common/AuthRequiredCard';
import SEO from '../components/common/SEO';
import { useToast } from '../components/common/ToastContext';
import { submitForm } from '../services/formService';
import { useAuth } from '../context/AuthContext';
import useScrollReveal from '../hooks/useScrollReveal';
import '../components/common/ScrollReveal.css';
import './Contact.css';

const Contact = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const formRef = useScrollReveal();
    const infoRef = useScrollReveal({ threshold: 0.1 });
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', subject: 'General Inquiry', message: ''
    });

    useEffect(() => {
        if (!user) return;

        setFormData((prev) => ({
            ...prev,
            name: prev.name || user.displayName || '',
            email: prev.email || user.email || '',
            phone: prev.phone || user.phoneNumber || '',
        }));
    }, [user]);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            showToast('Please login to contact support.', 'error');
            navigate('/login', { state: { from: '/contact' } });
            return;
        }

        setLoading(true);
        try {
            const result = await submitForm('contacts', formData);
            if (result.success) {
                setSubmitted(true);
                showToast('Your message has been sent successfully!', 'success');
            } else {
                showToast(result.message, 'error');
            }
        } catch {
            showToast('Something went wrong. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="contact-page">
            <SEO
                title="Contact Us — GsTravalio Support"
                description="Have a question or need help? Contact GsTravalio's support team for booking help, vendor queries, and more. Available 24/7."
                keywords="contact GsTravalio, customer support, rental help, booking support India"
                canonicalUrl="/contact"
            />
            <Navbar />

            <section className="contact-header">
                <div className="container">
                    <h1>Get in <span className="text-saffron">Touch</span></h1>
                    <p>Have a question or need support? We'd love to hear from you.</p>
                </div>
            </section>

            <div className="container contact-content">
                {/* Contact Form */}
                <div className="contact-form-card scroll-reveal" ref={formRef}>
                    {submitted ? (
                        <div className="form-success">
                            <div className="success-icon"><CheckCircle size={32} /></div>
                            <h3>Message Sent!</h3>
                            <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                            <Button variant="secondary" onClick={() => {
                                setSubmitted(false);
                                setFormData({
                                    name: user?.displayName || '',
                                    email: user?.email || '',
                                    phone: user?.phoneNumber || '',
                                    subject: 'General Inquiry',
                                    message: '',
                                });
                            }}>
                                Send Another Message
                            </Button>
                        </div>
                    ) : (
                        <>
                            <h2>Send us a <span className="text-saffron">Message</span></h2>
                            <p>Fill out the form below and we'll respond as soon as possible.</p>
                            {!user ? (
                                <AuthRequiredCard
                                    title="Login Required for Contact Form"
                                    description="Please login to fill and submit your message to our support team."
                                    fromPath="/contact"
                                    ctaLabel="Login to Contact"
                                />
                            ) : (
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-field">
                                        <label>Full Name</label>
                                        <input type="text" name="name" placeholder="Your full name" value={formData.name} onChange={handleChange} required />
                                    </div>
                                    <div className="form-field">
                                        <label>Email Address</label>
                                        <input type="email" name="email" placeholder="your@email.com" value={formData.email} onChange={handleChange} required />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-field">
                                        <label>Phone Number</label>
                                        <input type="tel" name="phone" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={handleChange} />
                                    </div>
                                    <div className="form-field">
                                        <label>Subject</label>
                                        <select name="subject" value={formData.subject} onChange={handleChange}>
                                            <option>General Inquiry</option>
                                            <option>Booking Support</option>
                                            <option>Vendor Registration</option>
                                            <option>Refund Request</option>
                                            <option>Partnership</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-field">
                                    <label>Message</label>
                                    <textarea name="message" placeholder="Tell us how we can help you..." value={formData.message} onChange={handleChange} required />
                                </div>
                                <Button variant="saffron" size="lg" type="submit" disabled={loading}>
                                    {loading ? (
                                        <><Loader size={18} style={{ marginRight: '0.5rem', animation: 'spin 1s linear infinite' }} /> Sending...</>
                                    ) : (
                                        <><Send size={18} style={{ marginRight: '0.5rem' }} /> Send Message</>
                                    )}
                                </Button>
                            </form>
                            )}
                        </>
                    )}
                </div>

                {/* Contact Info */}
                <div className="contact-info-section scroll-reveal stagger-children" ref={infoRef}>
                    <div className="contact-info-card">
                        <h2>Contact <span className="text-saffron">Info</span></h2>
                        <div className="contact-info-items">
                            <div className="contact-info-item">
                                <div className="info-icon"><MapPin size={22} /></div>
                                <div className="info-text">
                                    <h4>Our Office</h4>
                                    <p>Mo Anand Vatika, Powayan,<br />Shahjahanpur, UP, India</p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <div className="info-icon"><Phone size={22} /></div>
                                <div className="info-text">
                                    <h4>Call Us</h4>
                                    <p>+91 9161619059</p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <div className="info-icon"><Mail size={22} /></div>
                                <div className="info-text">
                                    <h4>Email Us</h4>
                                    <p>info@gstravalio.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-info-card hours-card">
                        <h2>Business Hours</h2>
                        <div className="hours-list">
                            <div className="hours-row">
                                <span className="day">Monday - Friday</span>
                                <span className="time">9:00 AM - 8:00 PM</span>
                            </div>
                            <div className="hours-row">
                                <span className="day">Saturday</span>
                                <span className="time">10:00 AM - 6:00 PM</span>
                            </div>
                            <div className="hours-row">
                                <span className="day">Sunday</span>
                                <span className="time">10:00 AM - 4:00 PM</span>
                            </div>
                            <div className="hours-row" style={{ marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
                                <span className="day">Customer Support</span>
                                <span className="time">24/7</span>
                            </div>
                        </div>
                    </div>

                    <div className="contact-info-card social-card">
                        <h3>Follow Us</h3>
                        <div className="social-links-grid">
                            <a href="#" className="social-link-btn"><Facebook size={20} /></a>
                            <a href="#" className="social-link-btn"><Instagram size={20} /></a>
                            <a href="#" className="social-link-btn"><Twitter size={20} /></a>
                            <a href="#" className="social-link-btn"><Linkedin size={20} /></a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Map Section */}
            <div className="container map-section">
                <div className="map-placeholder">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3548.5!2d80.15!3d27.86!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDUxJzM2LjAiTiA4MMKwMDknMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="GsTravalio Office Location"
                    ></iframe>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Contact;
