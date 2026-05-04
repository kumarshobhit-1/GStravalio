import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
    BarChart, Car, Users, MapPin, CalendarCheck,
    UserPlus, Mail, Star, FileText, Search, Settings, LogOut,
    Menu, X, ChevronLeft, ChevronRight, RefreshCw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/common/ToastContext';
import { ADMIN_BASE_PATH } from '../constants/routes';
import './Admin.css';

const AdminLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();
    const { showToast } = useToast();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
        try {
            return localStorage.getItem('admin.sidebar.collapsed') === '1';
        } catch {
            return false;
        }
    });
    const [isCompactScreen, setIsCompactScreen] = useState(() => window.matchMedia('(max-width: 1100px)').matches);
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

    useEffect(() => {
        setSidebarOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        const isSmallScreen = window.matchMedia('(max-width: 1100px)').matches;
        if (!isSmallScreen) return undefined;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = sidebarOpen ? 'hidden' : previousOverflow;

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [sidebarOpen]);

    useEffect(() => {
        const mq = window.matchMedia('(max-width: 1100px)');
        const onChange = () => setIsCompactScreen(mq.matches);
        onChange();

        if (mq.addEventListener) {
            mq.addEventListener('change', onChange);
            return () => mq.removeEventListener('change', onChange);
        }

        mq.addListener(onChange);
        return () => mq.removeListener(onChange);
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem('admin.sidebar.collapsed', isSidebarCollapsed ? '1' : '0');
        } catch {
            // ignore storage issues
        }
    }, [isSidebarCollapsed]);

    return (
        <>
            <div className={`admin-wrapper admin-shell ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
                {/* Mobile hamburger */}
                <button className="admin-hamburger" onClick={() => setSidebarOpen(o => !o)} aria-label="Toggle sidebar">
                    {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
                </button>

                {/* Overlay */}
                {sidebarOpen && <div className="admin-sidebar-overlay" onClick={closeSidebar} />}

                {/* Sidebar */}
                <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''} ${isSidebarCollapsed ? 'collapsed' : ''}`} aria-hidden={!sidebarOpen}>
                <div className="admin-sidebar-header">
                    <Car size={24} color="#ff9d00" />
                    <span className="admin-sidebar-header-text">Admin Panel</span>
                </div>
                <nav className="admin-sidebar-menu">
                    <NavLink to={ADMIN_BASE_PATH} end className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <BarChart size={18} /> <span className="admin-menu-text">Dashboard</span>
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/vehicles`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <Car size={18} /> <span className="admin-menu-text">Vehicles</span>
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/vendors`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <Users size={18} /> <span className="admin-menu-text">Vendors</span>
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/cities`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <MapPin size={18} /> <span className="admin-menu-text">Cities</span>
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/bookings`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <CalendarCheck size={18} /> <span className="admin-menu-text">Bookings</span>
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/leads`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <UserPlus size={18} /> <span className="admin-menu-text">Vendor Leads</span>
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/contactenquiry`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <Mail size={18} /> <span className="admin-menu-text">Contact Enquiry</span>
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/reviews`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <Star size={18} /> <span className="admin-menu-text">Reviews</span>
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/blog`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <FileText size={18} /> <span className="admin-menu-text">Blog</span>
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/seo`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <Search size={18} /> <span className="admin-menu-text">SEO</span>
                    </NavLink>
                    <NavLink to={`${ADMIN_BASE_PATH}/settings`} className={({ isActive }) => `admin-menu-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
                        <Settings size={18} /> <span className="admin-menu-text">Settings</span>
                    </NavLink>
                    <button onClick={() => { closeSidebar(); handleLogout(); }} className="admin-menu-link" style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                        <LogOut size={18} /> <span className="admin-menu-text">Logout</span>
                    </button>
                </nav>

                </aside>

                {/* Main Content */}
                <main className="admin-main">
                {/* Topbar */}
                <header className="admin-topbar">
                    <div className="admin-topbar-left">
                        {!isCompactScreen && (
                            <button
                                type="button"
                                className="admin-sidebar-toggle"
                                onClick={() => setIsSidebarCollapsed((prev) => !prev)}
                                aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                            >
                                {isSidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                            </button>
                        )}
                        <div className="admin-topbar-title">GsTravalio Admin</div>
                    </div>
                    <div className="admin-topbar-profile">
                        <button
                            type="button"
                            className="admin-refresh-btn"
                            onClick={() => window.location.reload()}
                            title="Refresh data"
                            aria-label="Refresh data"
                        >
                            <RefreshCw size={16} /> Refresh
                        </button>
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
                </header>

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
        </>
    );
};

export default AdminLayout;
