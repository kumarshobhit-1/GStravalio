import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
    BarChart, Car, Users, MapPin, CalendarCheck,
    UserPlus, Star, FileText, Search, Settings, LogOut,
    Globe, Menu, X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/common/ToastContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { ADMIN_BASE_PATH } from '../constants/routes';
import './Admin.css';

const AdminLayout = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { showToast } = useToast();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [dropPos, setDropPos] = useState({ top: 0, right: 0 });
    const triggerRef = useRef(null);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                triggerRef.current && !triggerRef.current.contains(e.target) &&
                dropdownRef.current && !dropdownRef.current.contains(e.target)
            ) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (!isProfileOpen || !triggerRef.current) return;
        const updatePos = () => {
            const rect = triggerRef.current.getBoundingClientRect();
            setDropPos({ top: rect.bottom + 10, right: Math.max(12, window.innerWidth - rect.right) });
        };
        updatePos();
        window.addEventListener('scroll', updatePos, true);
        window.addEventListener('resize', updatePos);
        return () => {
            window.removeEventListener('scroll', updatePos, true);
            window.removeEventListener('resize', updatePos);
        };
    }, [isProfileOpen]);

    const handleLogout = async () => {
        setIsProfileOpen(false);
        try {
            await logout();
            showToast('Logged out successfully.', 'success');
            navigate('/');
        } catch {
            showToast('Logout failed. Please try again.', 'error');
        }
    };

    const closeSidebar = () => setSidebarOpen(false);

    return (
        <>
            <Navbar />
            <div className="admin-wrapper admin-with-navbar">
                {/* Mobile hamburger */}
                <button className="admin-hamburger" onClick={() => setSidebarOpen(o => !o)} aria-label="Toggle sidebar">
                    {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
                </button>

                {/* Overlay */}
                {sidebarOpen && <div className="admin-sidebar-overlay" onClick={closeSidebar} />}

                {/* Sidebar */}
                <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="admin-sidebar-header">
                    <Car size={24} color="#ff9d00" />
                    <span>Admin Panel</span>
                </div>
                <nav className="admin-sidebar-menu">
                    <NavLink to={ADMIN_BASE_PATH} end className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <BarChart size={18} /> Dashboard
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/vehicles`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <Car size={18} /> Vehicles
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/vendors`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <Users size={18} /> Vendors
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/cities`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <MapPin size={18} /> Cities
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/bookings`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <CalendarCheck size={18} /> Bookings
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/leads`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <UserPlus size={18} /> Leads
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/reviews`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <Star size={18} /> Reviews
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/blog`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <FileText size={18} /> Blog
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/seo`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <Search size={18} /> SEO
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/settings`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <Settings size={18} /> Settings
                    </NavLink>
                    <button onClick={() => { closeSidebar(); handleLogout(); }} className="admin-menu-link" style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                        <LogOut size={18} /> Logout
                    </button>
                </nav>

                <div className="admin-sidebar-stats">
                    <div className="admin-sidebar-stats-title">
                        <Globe size={16} /> Top Locations
                    </div>
                    <div className="admin-stat-item">
                        <span className="admin-stat-flag">🇮🇳</span>
                        <div className="admin-stat-info">
                            <span className="admin-stat-name">Delhi NCR</span>
                            <span className="admin-stat-bar"><span style={{ width: '85%' }}></span></span>
                        </div>
                    </div>
                    <div className="admin-stat-item">
                        <span className="admin-stat-flag">🇮🇳</span>
                        <div className="admin-stat-info">
                            <span className="admin-stat-name">Mumbai</span>
                            <span className="admin-stat-bar"><span style={{ width: '65%' }}></span></span>
                        </div>
                    </div>
                    <div className="admin-stat-item">
                        <span className="admin-stat-flag">🇮🇳</span>
                        <div className="admin-stat-info">
                            <span className="admin-stat-name">Goa</span>
                            <span className="admin-stat-bar"><span style={{ width: '50%' }}></span></span>
                        </div>
                    </div>
                </div>
                </aside>

                {/* Main Content */}
                <main className="admin-main">
                {/* Topbar */}
                {/* <header className="admin-topbar">
                    <div className="admin-topbar-title">GsTravalio Admin</div>
                    <div className="admin-topbar-profile">
                        <button
                            type="button"
                            className="admin-profile-trigger"
                            ref={triggerRef}
                            onClick={() => setIsProfileOpen(p => !p)}
                        >
                            <span className="admin-profile-email">{user?.email || 'Admin User'}</span>
                            <div className="admin-avatar">{(user?.displayName || user?.email || 'A').charAt(0).toUpperCase()}</div>
                        </button>
                    </div>
                </header> */}

                {/* Dynamic Page Content */}
                <section className="admin-content">
                    <Outlet />
                </section>
                </main>
            </div>
            {isProfileOpen && createPortal(
                <div
                    className="admin-profile-dropdown-portal"
                    ref={dropdownRef}
                    style={{ position: 'fixed', top: `${dropPos.top}px`, right: `${dropPos.right}px`, zIndex: 9999 }}
                >
                    <div className="admin-portal-email">{user?.email}</div>
                    <button type="button" className="admin-portal-logout-btn" onClick={handleLogout}>
                        <LogOut size={16} /> Logout
                    </button>
                </div>,
                document.body
            )}
            <Footer />
        </>
    );
};

export default AdminLayout;
