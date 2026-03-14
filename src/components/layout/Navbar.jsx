import React, { useState, useEffect, useRef } from 'react';
import { LayoutDashboard, Menu, X, User, Phone, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../common/ToastContext';
import { ADMIN_BASE_PATH } from '../../constants/routes';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const { showToast } = useToast();

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleAuthAction = async () => {
        setIsProfileOpen(false);
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        try {
            await logout();
            showToast('Logged out successfully.', 'success');
            navigate('/');
        } catch {
            showToast('Logout failed. Please try again.', 'error');
        }
    };

    const userPhoto = user?.photoURL || '';
    const userInitial = (user?.displayName || user?.email || 'U').charAt(0).toUpperCase();

    return (
        <>
            <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
                <div className="container navbar-container">
                    <Link to="/" className="logo-container" onClick={() => setIsMenuOpen(false)}>
                        <img src="/logo.png" className="site-logo" />
                    </Link>

                    <div className="desktop-menu">
                        <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
                        <Link to="/car-rental" className={`nav-link ${isActive('/car-rental') ? 'active' : ''}`}>Cars</Link>
                        <Link to="/bike-rental" className={`nav-link ${isActive('/bike-rental') ? 'active' : ''}`}>Bikes</Link>
                        <Link to="/chauffeur" className={`nav-link ${isActive('/chauffeur') ? 'active' : ''}`}>Chauffeur</Link>
                        <Link to="/city/delhi" className={`nav-link ${isActive('/city') ? 'active' : ''}`}>Cities</Link>
                        <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About</Link>
                        <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>Contact</Link>
                    </div>

                    <div className="navbar-actions">
                        <a href="tel:+919161619059" className="hide-mobile">
                            <Button className="nav-btn btn-call"><Phone size={14} className="icon-left" /> Call Us</Button>
                        </a>
                        <Link to="/become-vendor" className="hide-tablet">
                            <Button className="nav-btn btn-vendor-outline">Become a Vendor</Button>
                        </Link>
                        {isAuthenticated && isAdmin && (
                            <Link to={ADMIN_BASE_PATH} className="hide-mobile hide-admin-compact">
                                <Button className="nav-btn btn-vendor-outline admin-icon-btn" title="Admin Panel" aria-label="Admin Panel">
                                    <LayoutDashboard size={16} />
                                </Button>
                            </Link>
                        )}
                        {!isAuthenticated ? (
                            <Button className="nav-btn btn-login-dark hide-mobile" onClick={handleAuthAction}>
                                <User size={18} className="icon-left" /> Login
                            </Button>
                        ) : (
                            <div className="nav-profile-wrapper hide-mobile" ref={profileRef}>
                                <button className="nav-profile-trigger" onClick={() => setIsProfileOpen(p => !p)}>
                                    {userPhoto ? (
                                        <img src={userPhoto} alt="" className="nav-profile-avatar" referrerPolicy="no-referrer" />
                                    ) : (
                                        <span className="nav-profile-initial">{userInitial}</span>
                                    )}
                                </button>
                                {isProfileOpen && (
                                    <div className="nav-profile-dropdown">
                                        <div className="nav-profile-dropdown-email">{user?.email}</div>
                                        <button className="nav-profile-dropdown-btn" onClick={handleAuthAction}>
                                            <LogOut size={15} /> Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
                    <Link to="/" className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Home</Link>
                    <Link to="/car-rental" className={`mobile-nav-link ${isActive('/car-rental') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Car Rental</Link>
                    <Link to="/bike-rental" className={`mobile-nav-link ${isActive('/bike-rental') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Bike Rental</Link>
                    <Link to="/chauffeur" className={`mobile-nav-link ${isActive('/chauffeur') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Chauffeur</Link>
                    <Link to="/offers" className={`mobile-nav-link ${isActive('/offers') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Offers 🔥</Link>
                    <Link to="/city/delhi" className={`mobile-nav-link ${isActive('/city') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Cities</Link>
                    <Link to="/about" className={`mobile-nav-link ${isActive('/about') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>About</Link>
                    <Link to="/contact" className={`mobile-nav-link ${isActive('/contact') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Contact</Link>
                    <Link to="/blog" className={`mobile-nav-link ${isActive('/blog') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Blog</Link>
                    <Link to="/safety" className={`mobile-nav-link ${isActive('/safety') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Safety</Link>
                    <Link to="/faq" className={`mobile-nav-link ${isActive('/faq') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>FAQ</Link>
                    <div className="mobile-actions">
                        <a href="tel:+919161619059" style={{ width: '100%' }}>
                            <Button className="nav-btn btn-call full-width" style={{ marginBottom: '1rem' }}><Phone size={14} className="icon-left" /> Call Us</Button>
                        </a>
                        <Link to="/become-vendor" onClick={() => setIsMenuOpen(false)} style={{ width: '100%' }}>
                            <Button className="nav-btn btn-vendor-outline full-width" style={{ marginBottom: '1rem' }}>Become a Vendor</Button>
                        </Link>
                        {isAuthenticated && isAdmin && (
                            <Link to={ADMIN_BASE_PATH} onClick={() => setIsMenuOpen(false)} style={{ width: '100%' }}>
                                <Button className="nav-btn btn-vendor-outline full-width" style={{ marginBottom: '1rem' }}>Admin Panel</Button>
                            </Link>
                        )}
                        <Button
                            className="nav-btn btn-login-dark full-width"
                            onClick={() => {
                                handleAuthAction();
                                setIsMenuOpen(false);
                            }}
                        >
                            <User size={18} className="icon-left" /> {isAuthenticated ? 'Logout' : 'Login'}
                        </Button>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
