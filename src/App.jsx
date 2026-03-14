import React, { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom'
import { ToastProvider } from './components/common/ToastContext'
import { BookingProvider } from './context/BookingContext'
import { AuthProvider } from './context/AuthContext'
import ScrollToTop from './components/common/ScrollToTop'
import WhatsAppWidget from './components/common/WhatsAppWidget'
import BackToTop from './components/common/BackToTop'
import PageLoader from './components/common/PageLoader'
import BookingNotification from './components/common/BookingNotification'
import ProtectedRoute from './components/auth/ProtectedRoute'
import { ADMIN_BASE_PATH } from './constants/routes'
import './index.css'

const Home = lazy(() => import('./pages/Home'))
const BecomeVendor = lazy(() => import('./pages/BecomeVendor'))
const VehicleDetails = lazy(() => import('./pages/VehicleDetails'))
const Contact = lazy(() => import('./pages/Contact'))
const CityPage = lazy(() => import('./pages/CityPage'))
const AboutUs = lazy(() => import('./pages/AboutUs'))
const FAQ = lazy(() => import('./pages/FAQ'))
const ChauffeurServices = lazy(() => import('./pages/ChauffeurServices'))
const CarRental = lazy(() => import('./pages/CarRental'))
const BikeRental = lazy(() => import('./pages/BikeRental'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const Offers = lazy(() => import('./pages/Offers'))
const Safety = lazy(() => import('./pages/Safety'))
const NotFound = lazy(() => import('./pages/NotFound'))
const BookingPage = lazy(() => import('./pages/BookingPage'))
const LocationSEOPage = lazy(() => import('./pages/LocationSEOPage'))
const VehicleSEOPage = lazy(() => import('./pages/VehicleSEOPage'))
const VendorPage = lazy(() => import('./pages/VendorPage'))
const LeadPage = lazy(() => import('./pages/LeadPage'))
const Login = lazy(() => import('./pages/Login'))
const TermsAndConditions = lazy(() => import('./pages/legal/TermsAndConditions'))
const VendorAgreement = lazy(() => import('./pages/legal/VendorAgreement'))
const PrivacyPolicy = lazy(() => import('./pages/legal/PrivacyPolicy'))
const RefundPolicy = lazy(() => import('./pages/legal/RefundPolicy'))
const Disclaimer = lazy(() => import('./pages/legal/Disclaimer'))

// Admin Panel Pages
const AdminLayout = lazy(() => import('./admin/AdminLayout'))
const AdminDashboard = lazy(() => import('./admin/AdminDashboard'))
const AdminVehicles = lazy(() => import('./admin/AdminVehicles'))
const AdminVendors = lazy(() => import('./admin/AdminVendors'))
const AdminCities = lazy(() => import('./admin/AdminCities'))
const AdminBookings = lazy(() => import('./admin/AdminBookings'))
const AdminLeads = lazy(() => import('./admin/AdminLeads'))
const AdminReviews = lazy(() => import('./admin/AdminReviews'))
const AdminBlog = lazy(() => import('./admin/AdminBlog'))
const AdminSEO = lazy(() => import('./admin/AdminSEO'))
const AdminSettings = lazy(() => import('./admin/AdminSettings'))

function App() {
  return (
    <Router>
      <AuthProvider>
        <BookingProvider>
          <ToastProvider>
            <div className="App">
              <ScrollToTop />
              <Suspense fallback={<PageLoader />}>
                <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/fleet/:vehicleId" element={<VehicleDetails />} />
                <Route path="/become-vendor" element={<BecomeVendor />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/chauffeur" element={<ChauffeurServices />} />
                <Route path="/car-rental" element={<CarRental />} />
                <Route path="/bike-rental" element={<BikeRental />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/offers" element={<Offers />} />
                <Route path="/safety" element={<Safety />} />
                <Route path="/city/:citySlug" element={<CityPage />} />
                <Route path="/terms" element={<TermsAndConditions />} />
                <Route path="/vendor-agreement" element={<VendorAgreement />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/refund" element={<RefundPolicy />} />
                <Route path="/disclaimer" element={<Disclaimer />} />
                <Route path="/book/:vehicleId" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
                <Route path="/booking/:vehicleId" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
                <Route path="/rent/:vehicleId" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
                <Route path="/checkout/:vehicleId" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
                <Route path="/trip/:vehicleId" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />

                {/* Admin Panel Routes */}
                <Route path="/admin/*" element={<Navigate to="/" replace />} />
                <Route
                  path={ADMIN_BASE_PATH}
                  element={(
                    <ProtectedRoute requireAdmin>
                      <AdminLayout />
                    </ProtectedRoute>
                  )}
                >
                  <Route index element={<AdminDashboard />} />
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="vehicles" element={<AdminVehicles />} />
                  <Route path="vendors" element={<AdminVendors />} />
                  <Route path="cities" element={<AdminCities />} />
                  <Route path="bookings" element={<AdminBookings />} />
                  <Route path="leads" element={<AdminLeads />} />
                  <Route path="reviews" element={<AdminReviews />} />
                  <Route path="blog" element={<AdminBlog />} />
                  <Route path="seo" element={<AdminSEO />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>

                {/* Dynamic SEO Pages */}
                <Route path="/vehicle/:slug" element={<VehicleSEOPage />} />
                <Route path="/cars/:slug" element={<VehicleSEOPage />} />
                <Route path="/bikes/:slug" element={<VehicleSEOPage />} />
                <Route path="/chauffeur/:slug" element={<VehicleSEOPage />} />
                <Route path="/vendor/:slug" element={<VendorPage />} />
                <Route path="/lead/:keyword" element={<LeadPage />} />
                <Route path="/:locationSlug" element={<LocationSEOPage />} />

                <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
              <BackToTop />
              <WhatsAppWidget />
              <BookingNotification />
            </div>
          </ToastProvider>
        </BookingProvider>
      </AuthProvider>
    </Router>
  )
}

export default App

